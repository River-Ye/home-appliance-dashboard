const test = require("node:test");
const assert = require("node:assert/strict");
const { readDashboardProducts } = require("./read-dashboard-products");
const { localBrowser, verifyIndex, encodeRows } = require("./build-advisor-vectors");

test("vector index is complete and tied to the current advisor profiles", () => {
  const index = verifyIndex();
  assert.equal(index.version, readDashboardProducts().meta.cacheVersion);
  assert.equal(index.ids.length, readDashboardProducts().products.length);
});

test("incremental encoding reuses matching rows and invalidates the old encoder", async () => {
  const rowBytes = 512 * 2;
  const prior = { index: { encoder: "v1", ids: ["a", "b"], inputs: ["old", "match"] }, binary: Buffer.alloc(2 * rowBytes) };
  prior.binary.fill(17, rowBytes);
  const same = { manifest: { encoder: "v1", ids: ["b"], inputs: ["match"] }, texts: ["重用"] };
  assert.deepEqual(await encodeRows(same, prior), { binary: prior.binary.subarray(rowBytes), encodedCount: 0, removed: 1 });
  const updated = { manifest: { encoder: "v2", ids: ["b"], inputs: ["match"] }, texts: ["新產品"] };
  const { binary: fresh, encodedCount } = await encodeRows(updated, prior);
  assert.equal(encodedCount, 1);
  assert.notDeepEqual(fresh, prior.binary.subarray(rowBytes));
  let norm = 0;
  for (let j = 0; j < fresh.length; j += 2) norm += (fresh.readInt16LE(j) / 32767) ** 2;
  assert.ok(Math.abs(norm - 1) < 0.001);
});

test("opt-in loads only local files, queries in a worker, then releases it", { timeout: 60000 }, async () => {
  const { meta, products } = readDashboardProducts();
  await localBrowser(async (page, requests) => {
    await page.addScriptTag({ url: "/assets/js/config.js" });
    await page.addScriptTag({ url: "/assets/js/advisor/semantic.js" });
    assert.equal(requests.filter(path => path.includes("advisor-model")).length, 0);
    const result = await page.evaluate(async () => {
      const { advisor } = globalThis.applianceDashboard;
      const progress = [];
      const search = await advisor.loadSemantic(p => progress.push(p));
      const scores = await search("臥室需要不會太吵的電風扇");
      const [coffee, laundry] = await Promise.all([search("想找會自動打奶泡的咖啡機"), search("衣服可以洗完直接烘乾")]);
      const best = values => Object.keys(values).sort((a, b) => values[b] - values[a])[0];
      const ordered = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
      const min = scores[ordered.at(-1)];
      const max = scores[ordered[0]];
      advisor.unloadSemantic();
      try {
        await search("關閉之後");
        throw new Error("model was not released");
      } catch (error) {
        return { ordered, coffee: best(coffee), laundry: best(laundry), min, max, progress, error: error.message };
      }
    });
    assert.deepEqual([...result.ordered].sort(), Array.from(products, p => p.id).sort());
    assert.ok(result.max > result.min && result.max <= 1 && result.min >= -1);
    assert.equal(result.progress.at(-1), 100);
    assert.notEqual(result.error, "model was not released");
    const category = id => products.find(product => product.id === id).category;
    assert.equal(category(result.ordered[0]), "fan");
    assert.equal(category(result.coffee), "coffee");
    assert.equal(category(result.laundry), "washerdryer");
    assert.equal(requests.filter(url => url.includes("model_int8.onnx")).length, 1);
    assert.ok(requests.some(url => url.includes(".wasm")));
    assert.ok(requests.some(url => url.includes(meta.cacheVersion)));
    console.log("Top 5 for quiet bedroom fan:", result.ordered.slice(0, 5));
  });
});

test("version mismatch and explicit cancellation fail safely", async () => {
  await localBrowser(async (page, requests) => {
    await page.addScriptTag({ url: "/assets/js/config.js" });
    await page.addScriptTag({ url: "/assets/js/advisor/semantic.js" });
    const statuses = await page.evaluate(async () => {
      const { advisor, meta } = globalThis.applianceDashboard;
      meta.cacheVersion = "outdated";
      const first = await advisor.loadSemantic().then(() => "ok", () => "stale");
      const second = advisor.loadSemantic().then(() => "ok", () => "cancelled");
      advisor.unloadSemantic();
      return [first, await second];
    });
    assert.deepEqual(statuses, ["stale", "cancelled"]);
    assert.ok(!requests.some(url => url.includes(".onnx")));
  });
});
