const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");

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
  function build(day, items, expected) {
    const ids = items.map(p => p.id);
    const dataDate = "2026-01-0" + day;
    const meta = { dataDate, cacheVersion: "version-" + day, expectedProductCount: items.length };
    write("assets/js/config.js", "globalThis.applianceDashboard = " + JSON.stringify({
      meta, categories: [{ id: "fan", label: "電風扇" }], products: [],
    }));
    write("products/fan.js", "globalThis.applianceDashboard.products.push(..." + JSON.stringify(items) + ")");
    write("catalog_maintenance_latest.json", JSON.stringify({
      dataDate, sourceAudit: { verifiedAvailableIds: ids, exceptions: [] },
    }));
    const result = run();
    assert.equal(result.status, 0, result.error?.message || result.stderr || result.stdout);
    const actual = [...result.stderr.matchAll(/^BGE_INPUT (.+)$/gm)].map(m => JSON.parse(m[1]));
    assert.deepEqual(actual.sort(), expected.map(p => "電風扇 " + p.name).sort(), "unexpected model calls on day " + day);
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

  const [a, b, c, d] = ["靜音扇", "桌扇", "循環扇", "吊扇"].map((name, id) =>
    ({ id: "fan-" + id, category: "fan", name, price: { amount: 1000 } }));
  const first = build(1, [a, b, c], [a, b, c]);
  a.price.amount += 250;
  assert.deepEqual(build(2, [c, a, b], []), first, "price and order changes preserve rows by ID");
  const changed = { ...b, name: "節能立扇" };
  const current = [changed, d, a];
  const rows = build(3, current, [changed, d]);
  assert.deepEqual(rows[a.id], first[a.id]);
  assert.notDeepEqual(rows[b.id], first[b.id]);
  assert.deepEqual(build(3, current, []), rows, "second run must reuse every row");
  fs.appendFileSync(file(model + "encoder.mjs"), "\n// encoder v2\n");
  build(4, current, current);

  fs.unlinkSync(file(model + "vectors.bin"));
  const broken = run();
  assert.equal(broken.status, 1, "a partial cache must not silently trigger a full build");
  assert.match(broken.stderr, /incomplete.*index/i);
});
