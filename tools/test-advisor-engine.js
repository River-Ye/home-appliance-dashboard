const test = require("node:test");
const assert = require("node:assert/strict");
const { readDashboardProducts } = require("./read-dashboard-products");

const { products, categories } = structuredClone(readDashboardProducts());
globalThis.applianceDashboard = { categories };
require("../assets/js/advisor/engine");
const { normalize, recommend, comparePair } = globalThis.applianceDashboard.advisor;
const verified = new Set(require("../catalog_maintenance_latest.json").sourceAudit.verifiedAvailableIds);
const laundry = { category: "washerdryer", maxPrice: 20000, minWash: 12, minDry: 8 };
const slim = { ...laundry, maxDepth: 62 };
const coffee = { category: "coffee", coffeeType: "全自動", maxPrice: 25000, maxWidth: 25 };
const query = (state, scores) => recommend(products, state, scores, verified);
// Freeze only the unit-test offers. Live prices/availability are exercised independently
// by the all-category evals and browser tests; a price refresh must not break arithmetic.
function offer(model, amount, installation) {
  const product = products.find(p => p.model === model);
  assert.ok(product, "Update fixture if this model retires: " + model);
  return { ...product, installation: { status: installation },
    price: { currency: "TWD", basis: "retailer_current", amount, converted: amount } };
}
const xiaomi = offer("WD125MJA12TW", 16999, "not_stated");
const toshiba = offer("TWD-T33B135UWTA(WS)", 19900, "included_basic");
const sample = [xiaomi, toshiba, offer("EP3326/94", 14900), offer("NC-EA802", 21755)];
const scenario = (state, scores) => recommend(sample, state, scores);
const models = result => result.matches.map(m => m.product.model);

test("reviewed introductions reach BGE before long names and stay separate from required specs", () => {
  const row = { ...xiaomi, name: "家用洗衣機".repeat(40), description: "少量衣物快洗，未提供熱泵烘乾。",
    descriptionSources: ["https://example.com/manual"] };
  const { text, searchable } = normalize(row);
  assert.ok(text.slice(0, 128).includes(row.description));
  assert.ok(!text.includes("example.com"));
  assert.ok(!searchable.includes("熱泵"));
  assert.ok(!normalize({ ...row, descriptionSources: [] }).text.includes("少量衣物快洗"));
});

test("a different lock or an optional module cannot satisfy a Wi-Fi requirement", () => {
  const lock = products.find(p => p.model === "FB70K");
  const confirmed = { ...lock, id: "connected", model: "Connected", specs: ["連線：藍牙＋Wi-Fi"] };
  const uncertain = { ...lock, id: "uncertain", model: "Uncertain", specs: ["藍牙或 Wi-Fi"] };
  const state = { category: "smartlock", terms: ["Wi-Fi"] };
  assert.deepEqual(models(recommend([lock, uncertain, confirmed], state, { [lock.id]: 1 })), ["Connected"]);
  assert.ok(!normalize(lock).features.includes("智慧控制"));
});

test("all category profiles have searchable content and are independent of current prices", () => {
  for (const product of products) {
    const profile = normalize(product);
    assert.ok(profile.text.includes(product.model), product.model);
    if (product.descriptionSources?.length) {
      const introduction = product.description.trim().replace(/\s+/g, " ");
      assert.ok(profile.text.slice(0, 128).includes(introduction), product.id + " introduction truncated in model input");
    }
    assert.ok(profile.text.length <= 500);
    assert.equal(new Set(profile.tags).size, profile.tags.length);
    assert.equal(profile.text, normalize({ ...product, price: { amount: 42 } }).text);
  }
  for (const category of categories) {
    const list = query({ category: category.id }).matches;
    assert.ok(list.length, category.label);
    for (const row of list) {
      assert.equal(row.product.category, category.id);
      assert.equal(row.product.channel, "tw");
      assert.ok(row.reasons.length);
    }
  }
});

test("washerdryer follows capacity, price and exact body dimensions", () => {
  assert.deepEqual([normalize(xiaomi).wash, normalize(xiaomi).dry], [12.5, 8]);
  assert.ok(models(scenario(laundry)).includes(xiaomi.model));
  assert.deepEqual(new Set(models(scenario(slim))), new Set([xiaomi.model, toshiba.model]));
  assert.deepEqual(models(scenario({ ...slim, maxWidth: 59.5, maxHeight: 85 })), [toshiba.model]);
  assert.deepEqual(models(scenario({ ...slim, maxHeight: 84 })), []);
  assert.deepEqual(models(scenario({ ...slim, minDry: 9 })), []);
  assert.deepEqual(models(scenario({ ...slim, installation: "required" })), [toshiba.model]);
  assert.equal(models(scenario({ ...slim, installation: "preferred" }))[0], toshiba.model);
  assert.deepEqual(models(scenario({ ...slim, minPrice: 19900 })), [toshiba.model]);
  assert.deepEqual(models(scenario({ ...slim, excludeBrands: ["Xiaomi"] })), [toshiba.model]);
  assert.deepEqual(models(scenario({ ...slim, brand: "xiaomi" })), [xiaomi.model]);
  assert.deepEqual(models(scenario({ ...slim, terms: [xiaomi.model.toLowerCase()] })), [xiaomi.model]);
});

test("empty results only propose explicit adjustments that actually help", () => {
  const state = { ...slim, maxDepth: 60 };
  const result = scenario(state);
  assert.deepEqual(result.matches, []);
  assert.match(result.question, /[？?]/);
  assert.ok(result.suggestions.some(s => s.patch.maxDepth === 61));
  for (const s of result.suggestions) assert.ok(scenario({ ...state, ...s.patch }).matches.length);
  assert.equal(state.maxDepth, 60);
  assert.equal(scenario({ ...slim, spaceDepth: 62 }).matches.length, 0);
  assert.equal(scenario({ ...slim, spaceWidth: 60 }).matches.length, 0);
  assert.match(scenario({ ...slim, spaceDepth: 62 }).question, /安裝|空間/);
  assert.match(scenario(slim).comparison, /2,901/);
  assert.equal(comparePair(null, null), "");
});

test("coffee separates automatic machine from automatic frothing", () => {
  const coffeeModels = models(scenario(coffee));
  assert.ok(coffeeModels.includes("EP3326/94"));
  assert.ok(coffeeModels.includes("NC-EA802"));
  assert.deepEqual(models(scenario({ ...coffee, milk: "auto" })), ["NC-EA802"]);
  assert.deepEqual(models(scenario({ ...coffee, maxPrice: 20000, milk: "auto" })), []);
  assert.ok(!models(scenario({ ...coffee, milk: "manual" })).includes("NC-EA802"));
  assert.deepEqual(scenario({ ...coffee, coffeeType: "半自動" }).matches.map(m => m.profile.coffeeType).filter(t => t !== "半自動"), []);
});

test("evidence only, no guessing from unrelated dimensions or capacities", () => {
  assert.equal(normalize({ category: "refrigerator", specs: ["容量：冷藏 340L，水箱1L"] }).capacity, undefined);
  assert.equal(normalize({ category: "refrigerator", specs: ["容量：總543L；冷藏294L"] }).capacity, 543);
  assert.equal(normalize({ category: "refrigerator", specs: ["尺寸：外箱 寬 55 x 深 55 x 高 66 cm"] }).depth, undefined);
  assert.equal(normalize({ category: "washerdryer", specs: ["重量：88kg"] }).wash, undefined);
  const fridges = query({ category: "refrigerator", minCapacity: 400, maxWidth: 70 }).matches;
  assert.ok(fridges.length);
  assert.ok(fridges.every(m => m.profile.capacity >= 400 && m.profile.width <= 70));
  const monitors = query({ category: "monitor", minInch: 27, maxInch: 27 }).matches;
  assert.ok(monitors.length && monitors.every(m => m.profile.inch === 27));
  const washer = query({ category: "washer", minWash: 15 }).matches;
  assert.ok(washer.length && washer.every(m => m.profile.wash >= 15));
  const dryer = query({ category: "dryer", minDry: 8 }).matches;
  assert.ok(dryer.length && dryer.every(m => m.profile.dry >= 8));
});

test("rejects unavailable/unsupported quotes, and semantic scores cannot override requirements", () => {
  const copies = [
    { basis: "official_suggested" }, { basis: undefined }, { retained: true }, { preorder: true },
    { amount: NaN }, { amount: 0 }, { currency: "USD" }
  ].map(price => ({ ...xiaomi, price: { ...xiaomi.price, ...price } }));
  assert.equal(recommend(copies, slim).matches.length, 0);
  assert.equal(recommend([xiaomi], slim, {}, new Set()).matches.length, 0);
  assert.equal(recommend([null, {}, undefined], slim).matches.length, 0);
  assert.equal(recommend(null, null).matches.length, 0);
  assert.deepEqual(models(scenario({ ...slim, maxDepth: 61 }, { [toshiba.id]: 1 })), [xiaomi.model]);
  const foreign = query({ category: "soundbar", channel: "global" }).matches;
  assert.ok(foreign.length && foreign.every(m => m.cautions.some(c => c.includes("海外"))));
});

test("preferences and relevance affect ordering without manufacturing evidence", () => {
  assert.equal(models(scenario({ ...slim, preferences: ["低價"] }))[0], xiaomi.model);
  const candidates = scenario(slim).matches;
  const next = candidates[1].product;
  const result = scenario(slim, { [next.id]: 0.99, [candidates[0].product.id]: 0.2 });
  assert.equal(result.matches[0].product.id, next.id);
  const air = query({ category: "aircon", roomPing: 8 }).matches;
  assert.ok(air.some(m => m.reasons.some(s => s.includes("坪"))));
  assert.ok(query({ category: "purifier", preferences: ["安靜"] }).matches.some(m => m.profile.tags.includes("安靜")));
  const issue = products.find(p => p.issueResearch.status === "common_issue" && p.channel === "tw" && p.price.basis === "retailer_current" && !p.price.retained && !p.price.preorder);
  assert.ok(recommend([issue], {}).matches[0].cautions.some(c => c.includes("負評")));
});

test("negative and unknown specification lines cannot satisfy a required keyword", () => {
  for (const [term, raw] of [["自動投入", "自動投入：依商品頁標示"], ["自動投入", "未確認有洗劑自動投入"],
    ["Wi-Fi", "無內建 Wi-Fi"], ["Wi-Fi", "Wi-Fi 遠端控制需另購"], ["USB-C", "未提供 USB-C"],
    ["獨立烘乾", "以餘熱蒸發水氣，無獨立烘乾功能"], ["6GHz", "雙頻 Wi-Fi 7，無 6 GHz 頻段"],
    ["腿托", "標準款無腿托"], ["感應卡", "賣場標題與規格的感應卡資訊不一致，購前須確認"]]) {
    assert.equal(recommend([{ ...xiaomi, specs: [raw] }], { terms: [term] }).matches.length, 0);
  }
  assert.ok(recommend([{ ...xiaomi, specs: ["WiFi 6", "MiniLED"] }], { terms: ["Wi-Fi", "Mini LED"] }).matches.length);
  const excluded = { ...xiaomi, name: "雙層洗碗機（美型白，不含安裝）", specs: [] };
  assert.equal(recommend([excluded], { terms: ["含安裝"] }).matches.length, 0);
  assert.equal(recommend([excluded], { terms: ["美型白"] }).matches.length, 1);
  const air = query({ category: "purifier", roomPing: 18 }).matches.find(m => m.product.model === "F-P75MH");
  if (air) assert.ok(air.reasons.some(s => s.includes("9–19")));
});

test("automatic dosing requires positive evidence, even when the field label names it", () => {
  const state = { category: "washerdryer", terms: ["自動投入"] };
  const cases = [
    "自動投入：依商品頁標示",
    "自動投入：無 ezDispense 自動洗劑投入",
    "自動投入：原廠規格列無智慧洗劑添加功能",
    "自動投入：所查規格未明列洗劑自動投入",
    "自動投入：按洗劑量顯示添加洗劑，未確認自動計量投放",
    "自動投入：說明書指示將洗劑放入洗劑盒，未明列自動計量",
  ];
  const unknown = cases.map((line, i) => ({ ...xiaomi, id: "unknown-" + i, model: "unknown-" + i, specs: [line] }));
  const confirmed = { ...xiaomi, specs: ["自動投入：Load & Go 洗劑智慧投放，使用 HE 高效能洗劑"] };
  assert.deepEqual(models(recommend([...unknown, confirmed], state)), [confirmed.model]);
});

test("washer headings do not imply steam and uncertain drying types stay out of filters", () => {
  const row = { ...xiaomi, specs: ["蒸氣/除菌：有溫水洗，未確認蒸氣洗功能",
    "烘乾方式：循環溫風，未見熱泵或冷凝方式說明", "原廠未在所查規格頁明列熱泵或冷凝方式"] };
  for (const term of ["蒸氣", "除菌", "熱泵", "冷凝"]) {
    assert.equal(recommend([row], { terms: [term] }).matches.length, 0, term);
  }
  assert.equal(recommend([row], { terms: ["溫水洗", "循環溫風"] }).matches.length, 1);
  const confirmed = { ...xiaomi, specs: ["蒸氣/除菌：支援蒸氣洗", "烘乾方式：熱泵"] };
  assert.equal(recommend([confirmed], { terms: ["蒸氣", "熱泵"] }).matches.length, 1);
});
