const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");
const { introductionFailures } = require("./product-introductions");

test("daily additions and replacements must have a dated review of the exact model at a cited page", () => {
  const sourceUrl = "https://example.com/fans/FC-103";
  const product = {
    id: "new-fan", category: "fan", model: "FC-103", buyUrl: sourceUrl,
    description: "想保留地面空間，可以選擇這款天花板安裝的吊扇。", descriptionSources: [sourceUrl],
  };
  const review = {
    title: "吊扇規格", sourceUrl, observation: "FC-103 安裝在天花板。",
    checkedAt: "2026-01-01T23:45:00Z", httpStatus: 200,
  };
  const report = {
    dataDate: "2026-01-02", checkedAt: "2026-01-02T01:00:00Z",
    summary: { newProductsAdded: [product.id] }, sourceAudit: { exceptions: [] },
    categoryScan: [{ category: product.category, reviewEvidence: [review] }],
  };
  const check = (batch, item = product) => introductionFailures([item], batch, new Map());
  assert.deepEqual(check(report), []);
  assert.match(check({ ...report, summary: {} }).join(), /new-fan.*missing/);
  const replacement = { ...report, summary: { catalogEntriesReplaced: [{ afterId: product.id }] } };
  assert.deepEqual(check(replacement), []);
  for (const change of [
    { observation: "FC-103X 外觀相同。" }, { observation: "" }, { title: "" },
    { exactModel: false }, { exactModelConfirmed: false }, { productId: "another-fan" },
    { checkedAt: "2026-01-02" }, { checkedAt: "2026-01-02T00:01:00" },
    { checkedAt: "2026-01-01T15:59:00Z" }, { checkedAt: "2026-01-02T01:00:01Z" },
    { sourceUrl: "https://example.com/fans/FC-102" }, { httpStatus: 404 },
  ]) {
    const batch = structuredClone(replacement);
    Object.assign(batch.categoryScan[0].reviewEvidence[0], change);
    assert.match(check(batch).join(), /new-fan.*exact-model/, JSON.stringify(change));
  }
  const exceptions = [{ id: product.id, status: "product_id_mismatch" }];
  assert.match(check({ ...report, sourceAudit: { exceptions } }).join(), /new-fan.*descriptionSources/);
  for (const url of ["http://example.com/detail", "https://example.com/search?q=FC-103",
    "https://user@example.com/detail", "https://example.com/"]) {
    assert.match(check(report, { ...product, descriptionSources: [url] }).join(), /new-fan.*descriptionSources/);
  }
  const additions = { ...report, auditScope: "added_products_only", categoryScan: [] };
  assert.match(check(additions).join(), /new-fan.*exact-model/);
  assert.deepEqual(check({ ...additions, descriptionReviews: [review] }), []);
  const unchanged = { ...report, summary: {}, categoryScan: [] };
  assert.deepEqual(introductionFailures([product], unchanged, new Map([[product.id, product]])), []);
  const old = new Map([[product.id, { ...product, model: "FC-101" }]]);
  assert.match(introductionFailures([product], unchanged, old).join(), /new-fan.*different model/);
});

// Exercise the real npm chain and on-disk reuse, including build() loading the
// previous index. A byte-identical rebuild alone cannot prove inference was skipped.
test("daily catalog rebuild encodes only missing BGE inputs", { timeout: 120000 }, t => {
  const root = path.resolve(__dirname, "..");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "advisor-incremental-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = name => path.join(dir, name);
  const write = (name, value) => fs.writeFileSync(file(name), value);
  const model = "assets/advisor-model/";
  for (const name of ["package.json", "tools/build-advisor-profiles.js", "tools/build-advisor-vectors.js",
    "tools/product-introductions.js", "tools/catalog-maintenance-policy.js", "tools/dashboard-contract.js",
    "tools/japanese-brand-audit.js",
    "tools/read-dashboard-products.js", "assets/js/advisor/engine.js", model + "digests.json", model + "encoder.mjs"]) {
    fs.mkdirSync(path.dirname(file(name)), { recursive: true });
    fs.copyFileSync(path.join(root, name), file(name));
  }
  for (const name of ["bge", "runtime"]) {
    fs.symlinkSync(path.join(root, model, name), file(model + name), "dir");
  }
  fs.mkdirSync(file("products"));
  // Only the unrelated GEO renderer needs a full Git history and all category guides.
  write("tools/generate-category-pages.js", "");
  fs.renameSync(file(model + "encoder.mjs"), file(model + "original.mjs"));
  // localBrowser forwards browser console errors to the parent. Observe actual
  // calls here, independently of the generator's own counters and cache logic.
  write(model + "encoder.mjs", `
    import { createEncoder as original } from "./original.mjs";
    export async function createEncoder() {
      const encode = await original();
      return texts => {
        for (const text of texts) console.error("BGE_INPUT " + JSON.stringify(text));
        return encode(texts);
      };
    }
  `);

  function run() {
    return spawnSync("npm", ["run", "generate:categories"], {
      cwd: dir, encoding: "utf8", timeout: 45000,
      env: { ...process.env, NODE_PATH: path.join(root, "node_modules") },
    });
  }

  let previousIds = [];
  function prepare(day, items, revise = () => {}) {
    const ids = items.map(p => p.id);
    const dataDate = "2026-01-0" + day;
    const meta = { dataDate, cacheVersion: "version-" + day, expectedProductCount: items.length };
    write("assets/js/config.js", "globalThis.applianceDashboard = " + JSON.stringify({
      meta, categories: [{ id: "fan", label: "電風扇" }], products: [],
    }));
    write("products/fan.js", "globalThis.applianceDashboard.products.push(..." + JSON.stringify(items) + ")");
    const added = items.filter(p => !previousIds.includes(p.id));
    const report = {
      dataDate, checkedAt: dataDate + "T02:00:00Z",
      summary: { newProductsAdded: added.map(p => p.id) },
      categoryScan: [{ category: "fan", reviewEvidence: added.map(p => ({
        sourceUrl: p.descriptionSources?.[0], title: p.model + " 商品說明",
        observation: p.model + " " + p.description, checkedAt: dataDate + "T01:00:00Z", httpStatus: 200,
      })) }],
      sourceAudit: { verifiedAvailableIds: ids, exceptions: [] },
    };
    revise(report);
    write("catalog_maintenance_latest.json", JSON.stringify(report));
    return { ids, meta };
  }

  function build(day, items, expected) {
    const { ids, meta } = prepare(day, items);
    const result = run();
    assert.equal(result.status, 0, result.error?.message || result.stderr || result.stdout);
    const actual = [...result.stderr.matchAll(/^BGE_INPUT (.+)$/gm)].map(m => JSON.parse(m[1]));
    const inputs = expected.map(p => ["電風扇", p.model, p.description, p.name].join(" "));
    assert.deepEqual(actual.sort(), inputs.sort(), "unexpected model calls on day " + day);
    const removed = previousIds.filter(id => !ids.includes(id)).length;
    const counts = `total=${ids.length} reused=${ids.length - actual.length} encoded=${actual.length} removed=${removed}`;
    assert.ok(result.stdout.includes(`BGE index ${meta.cacheVersion}: ${counts}`), result.stdout);
    previousIds = ids;
    const index = JSON.parse(fs.readFileSync(file(model + "index.json")));
    const binary = fs.readFileSync(file(model + "vectors.bin"));
    assert.equal(index.version, meta.cacheVersion);
    assert.deepEqual(index.ids, ids);
    assert.equal(binary.length, ids.length * 512 * 2);
    const size = index.dimensions * 2;
    return Object.fromEntries(ids.map((id, i) => [id, binary.subarray(i * size, (i + 1) * size)]));
  }

  const [a, b, c, d] = ["靜音扇", "桌扇", "循環扇", "吊扇"].map((name, id) => ({
    id: "fan-" + id, category: "fan", name, model: "FC-10" + id, price: { amount: 1000 },
    description: ["睡眠時能以微風吹拂。", "底座小巧，能放在窄桌。", "斜向上送風可攪動室內空氣。", "天花板安裝，保留地面空間。"][id],
    descriptionSources: ["https://example.com/fans/" + id],
  }));
  const first = build(1, [a, b, c], [a, b, c]);
  // Invalid newcomers must not partially change the last good snapshot.
  const snapshot = () => ["assets/advisor/profiles.json", "assets/advisor/availability.js",
    model + "index.json", model + "vectors.bin"].map(name => fs.readFileSync(file(name)));
  const original = snapshot();
  for (const [edits, revise] of [
    [{ description: " " }], [{ description: a.description }], [{ descriptionSources: [] }],
    [{ descriptionSources: ["https://www.google.com/search?q=FC-103"] }],
    [{ description: "天花板安裝".repeat(32) }],
    [{}, report => { report.categoryScan[0].reviewEvidence = []; }],
  ]) {
    prepare(2, [a, b, c, { ...d, ...edits }], revise);
    const invalid = run();
    assert.equal(invalid.status, 1, "missing or unverified introduction must stop generation");
    assert.match(invalid.stderr, /fan-3/);
    assert.doesNotMatch(invalid.stderr, /^BGE_INPUT /m);
    assert.deepEqual(snapshot(), original);
  }
  a.price.amount += 250;
  assert.deepEqual(build(2, [c, a, b], []), first, "price and order changes preserve rows by ID");
  const expanded = build(3, [c, a, b, d], [d]);
  for (const p of [a, b, c]) assert.deepEqual(expanded[p.id], first[p.id]);
  const relinked = { ...d, descriptionSources: ["https://example.com/fans/ceiling"] };
  assert.deepEqual(build(4, [c, a, b, relinked], []), expanded, "source URLs stay outside BGE");
  const changed = { ...b, description: "窄桌也可放，俯仰可調整風向。" };
  const current = [changed, relinked, a];
  const rows = build(5, current, [changed]);
  assert.deepEqual(rows[a.id], first[a.id]);
  assert.deepEqual(rows[d.id], expanded[d.id]);
  assert.notDeepEqual(rows[b.id], first[b.id]);
  assert.deepEqual(build(5, current, []), rows, "second run must reuse every row");
  const renamed = { ...b, name: "節能立扇" };
  const mixed = [renamed, c, a];
  const mixedRows = build(6, mixed, [renamed, c]);
  assert.deepEqual(mixedRows[a.id], first[a.id]);
  fs.appendFileSync(file(model + "encoder.mjs"), "\n// encoder v2\n");
  build(7, mixed, mixed);

  fs.unlinkSync(file(model + "vectors.bin"));
  const broken = run();
  assert.equal(broken.status, 1, "a partial cache must not silently trigger a full build");
  assert.match(broken.stderr, /incomplete.*index/i);
});
