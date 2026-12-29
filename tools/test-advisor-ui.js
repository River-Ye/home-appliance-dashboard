// Exercise the same static files as Pages, including the optional local model.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const mime = { ".css":"text/css", ".html":"text/html", ".js":"text/javascript", ".mjs":"text/javascript",
  ".json":"application/json", ".wasm":"application/wasm", ".svg":"image/svg+xml" };
// Exercise live listings without assuming today's offers stay in stock forever.
const { products } = require("./read-dashboard-products").readDashboardProducts();
const available = new Set(require("../catalog_maintenance_latest.json").sourceAudit.verifiedAvailableIds);
const laundry = products.filter(p => {
  const cap = p.specs.find(s => s.startsWith("洗/乾容量："))?.match(/([\d.]+)kg \/ ([\d.]+)kg/);
  return p.category === "washerdryer" && available.has(p.id) && p.channel === "tw" && cap &&
    +cap[1] >= 12 && +cap[2] >= 8 && p.price.currency === "TWD" &&
    p.price.basis === "retailer_current" && !p.price.retained && !p.price.preorder;
});
const depth = p => Number(p.specs.find(s => s.startsWith("尺寸："))?.match(/深 ([\d.]+)/)?.[1]);
const enough = rows => new Set(rows.map(p => p.brand)).size > 1;
const defaults = laundry.filter(p => depth(p) <= 62 && p.price.amount <= 20000);
const depthLimit = enough(defaults) ? 62 : 100;
const budget = enough(defaults) ? 20000 : Math.max(...laundry.map(p => p.price.amount));
const candidates = laundry.filter(p => depth(p) <= depthLimit && p.price.amount <= budget);
assert.ok(enough(candidates), "Need two eligible brands for the comparison journey");
const excluded = candidates.find(p => p.brand === "Xiaomi")?.brand || candidates[0].brand;
const retained = candidates.filter(p => p.brand !== excluded);
const shown = rows => Math.min(rows.length, 3);
const query = "洗脫烘，預算" + budget + "元，洗至少12公斤、烘至少8公斤，機身深度不超過" + depthLimit + "公分";
const minDepth = Math.min(...candidates.map(depth));

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  const file = path.resolve(root, "." + (pathname === "/" ? "/index.html" : pathname));
  if (!file.startsWith(root + path.sep)) return res.writeHead(404).end();
  try {
    const bytes = await readFile(file);
    res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
    res.end(bytes);
  } catch { res.writeHead(404).end(); }
});

async function journey(browser, width, colorScheme, model) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme, reducedMotion: "reduce" });
  const errors = [], heavy = [], sent = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
  const local = "http://127.0.0.1:" + server.address().port;
  await page.route("**/*", route => {
    const url = route.request().url();
    if (url.startsWith(local + "/")) {
      if (/advisor-model|\.wasm|\.onnx|vectors|profiles\.json/.test(url)) heavy.push(url);
      return route.continue();
    }
    if (route.request().resourceType() !== "image") sent.push(url);
    return route.fulfill({ status: 200, contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg"/>' });
  });
  await page.goto(local + "/?category=coffee");
  page.setDefaultTimeout(6000);
  const panel = page.locator("#advisor");
  const input = page.locator("#advisorInput");
  const cards = panel.locator("[data-advisor-id]");
  const submit = async text => {
    await input.fill(text);
    await input.press("Enter");
    await page.waitForFunction(() => document.querySelector("#advisorInput").value === "" &&
      document.querySelector("#advisor").getAttribute("aria-busy") !== "true");
  };
  const checkWidth = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  await panel.waitFor();
  await page.waitForSelector(".product-card");
  const checkIntroduction = async (card, id) => {
    const product = products.find(p => p.id === id);
    if (!product.descriptionSources?.length) return;
    const links = await card.locator('a[aria-label*="商品介紹來源"]').evaluateAll(nodes => nodes.map(n => n.href));
    assert.deepEqual(links, Array.from(product.descriptionSources, source => new URL(source).href));
    assert((await card.textContent()).includes(product.description));
  };
  const first = page.locator(".product-card").first();
  await checkIntroduction(first, await first.getAttribute("data-product-id"));
  await page.locator(".product-card [data-compare]").first().click();
  const original = await page.evaluate(() => [...applianceDashboard.state.compare]);
  assert.equal(original.length, 1);
  await submit(query);
  assert.equal(await cards.count(), shown(candidates));
  const displayed = await cards.evaluateAll(nodes => nodes.map(n => n.dataset.advisorId));
  assert(displayed.every(id => candidates.some(p => p.id === id)));
  assert.equal(await checkWidth(), true);
  assert.deepEqual(heavy, []);
  await cards.first().locator("summary").click();
  await checkIntroduction(cards.first(), displayed[0]);
  assert.match(await cards.first().locator("details").innerText(), /同組.*報價|報價.*同組/);
  assert.match(await cards.first().locator("details").innerText(), /歷史最低價/);
  await panel.locator("#advisorCompare").click();
  const selected = await page.evaluate(() => [...applianceDashboard.state.compare]);
  assert.equal(selected.length, 1 + shown(candidates));
  assert(displayed.every(id => selected.includes(id)));
  assert(selected.includes(original[0]));
  assert.equal(new URL(page.url()).search, "?category=coffee");
  await submit("不要" + excluded);
  assert.equal(await cards.count(), shown(retained));
  await submit("深度改成1公分");
  assert.equal(await cards.count(), 0);
  assert.match(await panel.innerText(), /沒有|找不到|查無/);
  await panel.locator("#advisorUndo").click();
  assert.equal(await cards.count(), shown(retained));
  await panel.locator("#advisorReset").click();
  assert.equal(await cards.count(), 0);
  assert.equal(await page.evaluate(() => applianceDashboard.state.compare.size), selected.length);
  await submit("全自動咖啡機，機寬25公分，預算兩萬五");
  assert((await cards.count()) > 0);
  assert.equal(await checkWidth(), true);
  await panel.locator("#advisorReset").click();
  await submit("冰箱 400L 以上，寬 70 公分內");
  assert((await cards.count()) > 0);
  assert.equal(await checkWidth(), true);
  await panel.locator("#advisorReset").click();
  await panel.locator("[data-example='0']").click();
  assert.equal(await cards.count(), shown(defaults));
  if (!enough(defaults)) await submit(query);
  assert.equal(await cards.count(), shown(candidates));
  await submit("要");
  assert.equal(await cards.count(), shown(candidates.filter(p => p.installation?.status === "included_basic")));
  assert.match(await panel.innerText(), /須含基本安裝/);
  await panel.locator("#advisorUndo").click();
  assert.equal(await cards.count(), shown(candidates));
  await submit("深度改成1公分");
  const suggestion = panel.locator(".advisor-actions button").filter({hasText: minDepth + " cm"});
  await suggestion.click();
  assert.equal(await cards.count(), shown(candidates.filter(p => depth(p) === minDepth)));
  await submit("只有62公分是總空間");
  assert.equal(await cards.count(), 0);
  await panel.locator("#advisorReset").click();
  await submit("希望晚上不會太吵");
  assert.equal(await cards.count(), 0);
  await panel.locator("select").selectOption("fan");
  assert((await cards.count()) > 0);
  await panel.locator("#advisorReset").click();
  assert.deepEqual(heavy, []);
  if (model) {
    await page.evaluate(() => {
      const advisor = applianceDashboard.advisor;
      const load = advisor.loadSemantic;
      advisor.loadSemantic = async (...args) => {
        const search = await load(...args);
        return text => {
          window.lastSemanticInput = text;
          return search(text);
        };
      };
    });
    await page.locator("#advisorAI").click();
    await page.waitForSelector('#advisorAI[aria-pressed="true"]', { timeout: 90000 });
    await submit("抱著孩子回家，想找一款電子鎖，預算四萬元");
    await panel.getByRole("button", { name: /^移除預算/ }).click();
    await page.waitForFunction(() => document.querySelector("#advisor").getAttribute("aria-busy") !== "true");
    const edited = await page.evaluate(() => window.lastSemanticInput);
    assert.match(edited, /抱著孩子回家/);
    assert.doesNotMatch(edited, /預算|四萬/);
    await panel.locator("#advisorReset").click();
    await submit("我睡眠很淺，找安靜的電風扇");
    assert((await cards.count()) > 0);
    assert(heavy.some(s => s.includes("onnx")));
    assert.equal(await checkWidth(), true);
    await submit(query);
    assert.equal(await cards.count(), shown(candidates));
    await submit("不要" + excluded);
    assert.equal(await cards.count(), shown(retained));
    const ids = await cards.evaluateAll(nodes => nodes.map(n => n.dataset.advisorId));
    assert(ids.every(id => retained.some(p => p.id === id)));
    await page.locator("#advisorAI").click();
    assert.equal(await page.locator("#advisorAI").getAttribute("aria-pressed"), "false");
    await page.route("**/advisor-model/index.json*", route => route.fulfill({json:{ version:"outdated" }}));
    await page.locator("#advisorAI").click();
    await page.locator("#advisorAIStatus").filter({hasText:/無法載入/}).waitFor();
    assert.equal(await cards.count(), shown(retained));
    await submit("深度改成1公分");
    assert.equal(await cards.count(), 0);
  }
  assert.deepEqual(sent, []);
  assert.deepEqual(errors, []);
  await page.close();
  console.log("ok - advisor", width, colorScheme, model ? "local model" : "basic");
}

(async () => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const browser = await chromium.launch();
  try {
    await journey(browser, 1440, "light", !process.argv.includes("--basic"));
    await journey(browser, 390, "dark", !process.argv.includes("--basic"));
    await journey(browser, 320, "light", false);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; })
  .finally(() => server.close());
