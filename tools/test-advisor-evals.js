const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readDashboardProducts } = require("./read-dashboard-products");

globalThis.applianceDashboard = readDashboardProducts();
require("../assets/js/advisor/intent");
require("../assets/js/advisor/engine");
const { products, categories, advisor } = globalThis.applianceDashboard;
const verified = new Set(require("../catalog_maintenance_latest.json").sourceAudit.verifiedAvailableIds);
const byId = new Map(products.map(p => [p.id, p]));

// The oracle for simple price queries reads the current catalog, independently of the engine.
// Derive a realistic buyer budget so routine price refreshes don't invalidate the labels.
function available(p, category) {
  return p.category === category && verified.has(p.id) && p.channel === "tw" &&
    p.price.currency === "TWD" && p.price.amount > 0 && p.price.basis === "retailer_current" &&
    !p.price.retained && !p.price.preorder;
}

function evaluate(input, expected) {
  let state = {};
  for (const text of [input].flat()) {
    const turn = advisor.parse(text, state);
    assert.ok(turn.recognized, text);
    state = turn.state;
  }
  assert.deepEqual(state, expected);
  const { matches } = advisor.recommend(products, state, {}, verified);
  const ids = Array.from(matches, row => row.product.id);
  assert.equal(ids.length, new Set(ids).size, "同一商品重複推薦");
  for (const { product } of matches) {
    const p = byId.get(product.id);
    assert.ok(p && available(p, expected.category), product.id);
    assert.equal(product.price.amount, p.price.amount);
    assert.equal(product.model, p.model);
    assert.ok(p.price.amount >= (expected.minPrice ?? 0) && p.price.amount <= (expected.maxPrice ?? Infinity));
    if (expected.brand) assert.equal(p.brand, expected.brand);
    assert.ok(!expected.excludeBrands?.includes(p.brand));
    if (expected.installation === "required") assert.equal(p.installation?.status, "included_basic");
    if (expected.coffeeType) assert.ok(p.specs.includes("類型：" + expected.coffeeType));
    if (expected.minWash || expected.minDry) {
      const cap = p.specs.join("；").match(/洗\/乾容量：([\d.]+)kg \/ ([\d.]+)kg/);
      assert.ok(cap && +cap[1] >= (expected.minWash || 0) && +cap[2] >= (expected.minDry || 0), p.id);
    }
    for (const [key, axis] of [["maxDepth", "深"], ["maxWidth", "寬"], ["maxHeight", "高"]]) {
      if (expected[key] === undefined) continue;
      const size = p.specs.find(s => s.startsWith("尺寸："));
      assert.ok(size && Number.parseFloat(size.split(axis)[1]) <= expected[key], p.id);
    }
    if (expected.minInch || expected.maxInch) {
      const inches = [...p.specs, p.name].join(" ").match(/([\d.]+)\s*吋/);
      assert.ok(inches && +inches[1] >= (expected.minInch || 0) && +inches[1] <= (expected.maxInch || Infinity), p.id);
    }
  }
  return ids;
}

for (const { id: category, label } of categories) {
  const eligible = Array.from(products).filter(p => available(p, category)).sort((a, b) => a.price.amount - b.price.amount);
  const maxPrice = Math.ceil(eligible[Math.floor(eligible.length / 2)].price.amount / 100) * 100;
  const selected = eligible.filter(p => p.price.amount <= maxPrice).map(p => p.id);
  test(label + " · 台灣預算內找全候選", () => {
    const ids = evaluate("想買" + label + "，只看台灣通路，預算 NT$" + maxPrice.toLocaleString("en-US"), { category, channel: "tw", maxPrice });
    assert.ok(ids.length);
    assert.deepEqual(ids.sort(), [...selected].sort());
  });
  test(label + " · 追加價格偏好且不改預算", () => {
    const ids = evaluate(["幫我挑" + label + "，" + maxPrice + "元以內", "便宜的優先"], { category, maxPrice, preferences: ["低價"] });
    assert.deepEqual(ids.map(id => byId.get(id).price.amount), selected.map(id => byId.get(id).price.amount));
  });
}

const laundry = { category: "washerdryer", minWash: 12, minDry: 8 };
const coffee = { category: "coffee", coffeeType: "全自動" };
const fridge = { category: "refrigerator" };
const screen = { category: "monitor" };
const labeled = [
  ["想找洗脫烘，洗至少12公斤、烘至少8公斤", laundry],
  ["洗衣機洗脫烘，洗12烘8，預算兩萬元", { ...laundry, maxPrice: 20000 }],
  [["洗烘衣機，洗衣12公斤", "8kg", "62公分"], { ...laundry, maxDepth: 62 }],
  [["洗脫烘洗12烘8", "深度放寬到 65 公分"], { ...laundry, maxDepth: 65 }],
  [["洗脫烘洗12烘8", "不要小米"], { ...laundry, excludeBrands: ["Xiaomi"] }],
  [["洗脫烘洗12烘8", "只看東芝"], { ...laundry, brand: "Toshiba" }],
  ["洗脫烘洗12烘8，必須含基本安裝", { ...laundry, installation: "required" }],
  ["洗脫烘，機身寬 600mm，機高 85cm", { category: "washerdryer", maxWidth: 60, maxHeight: 85 }],
  ["每天喝拿鐵，找全自動咖啡機", coffee],
  ["全自動咖啡機，機寬 25 公分、預算兩萬五", { ...coffee, maxWidth: 25, maxPrice: 25000 }],
  [["全自動咖啡機", "不能接受手動打奶泡"], { ...coffee, milk: "auto" }],
  [["全自動咖啡機", "手動"], { ...coffee, milk: "manual" }],
  [["半自動咖啡機", "改看全自動"], coffee],
  ["全自動咖啡機，想找好清潔的機種", { ...coffee, preferences: ["好清潔"] }],
  ["冰箱 400L 以上，機身寬 70 公分內", { ...fridge, minCapacity: 400, maxWidth: 70 }],
  ["三萬元的國際牌冰箱", { ...fridge, brand: "Panasonic", maxPrice: 30000 }],
  [["冰箱兩萬以內", "預算再加五千元"], { ...fridge, maxPrice: 25000 }],
  [["冰箱，預算四萬", "調整到三萬五"], { ...fridge, maxPrice: 35000 }],
  [["洗脫烘洗12烘8", "改看冰箱"], fridge],
  ["冰箱，限一萬五到四萬", { ...fridge, minPrice: 15000, maxPrice: 40000 }],
  ["27吋 2K 螢幕", { ...screen, minInch: 27, maxInch: 27, terms: ["2K"] }],
  ["只看32吋以上的螢幕", { ...screen, minInch: 32 }],
  [["電腦螢幕 27吋", "改成32吋"], { ...screen, minInch: 32, maxInch: 32 }],
  ["55到65吋電視", { category: "tv", minInch: 55, maxInch: 65 }],
  ["電視不要三星和LG", { category: "tv", excludeBrands: ["Samsung", "LG"] }],
  ["電視不小於55吋", { category: "tv", minInch: 55 }],
  ["房間有貓，十二坪，想找空氣清淨機", { category: "purifier", roomPing: 12, preferences: ["寵物"] }],
  ["睡眠很淺，想找晚上不吵的風扇", { category: "fan", preferences: ["安靜"] }],
  ["台灣通路的掃地機器人，想要好清洗", { category: "robot", channel: "tw", preferences: ["好清潔"] }],
  ["辦公椅要平價，預算 1 萬 5 千元", { category: "chair", maxPrice: 15000, preferences: ["低價"] }],
  ["螢幕支架 5000元以內", { category: "monitorarm", maxPrice: 5000 }],
  ["滑鼠墊，預算兩千五", { category: "mousepad", maxPrice: 2500 }],
];
for (const [input, expected] of labeled) {
  test([input].flat().join(" → "), () => evaluate(input, expected));
}

for (const [text, expected] of [
  ["洗脫烘預算0元", { category: "washerdryer", maxPrice: 0 }],
  ["冰箱，空間寬 70 公分", { ...fridge, spaceWidth: 70 }],
  ["咖啡機不能超過1元", { category: "coffee", maxPrice: 1 }],
  ["洗脫烘，洗 500 公斤", { category: "washerdryer", minWash: 500 }],
]) {
  test("不放寬條件 · " + text, () => assert.deepEqual(evaluate(text, expected), []));
}

for (const text of ["", "冰箱和洗衣機", "螢幕跟鍵盤", "洗脫烘以及烘衣機", "不確定", "<b>？</b>"]) {
  test("先釐清 · " + JSON.stringify(text), () => {
    const { recognized, state, notices } = advisor.parse(text);
    assert.equal(recognized, false);
    assert.ok(notices.length);
    assert.deepEqual(state, {});
  });
}
