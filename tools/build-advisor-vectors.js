// Local maintenance only. Reuse Playwright and the vendored browser encoder; no server or inference API.
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const assert = require("node:assert/strict");
const { isDeepStrictEqual } = require("node:util");
const { readDashboardProducts } = require("./read-dashboard-products");

const root = path.resolve(__dirname, "..");
const model = path.join(root, "assets/advisor-model");
const profilesPath = path.join(root, "assets/advisor/profiles.json");
const indexPath = path.join(model, "index.json");
const vectorsPath = path.join(model, "vectors.bin");
const dimensions = 512;
const hash = value => createHash("sha256").update(value).digest("hex");

async function localBrowser(callback) {
  const browser = await require("playwright").chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ serviceWorkers: "block" });
    const requested = [];
    const violations = [];
    const types = { ".js": "text/javascript", ".mjs": "text/javascript", ".wasm": "application/wasm", ".json": "application/json" };
    await page.context().route("**/*", route => {
      const url = new URL(route.request().url());
      requested.push(url.href);
      if (url.origin === "http://localhost") {
        if (url.pathname === "/") return route.fulfill({ contentType: "text/html", body: "<!doctype html>" });
        if (url.pathname.startsWith("/assets/")) {
          const file = path.join(root, url.pathname);
          if (fs.existsSync(file)) return route.fulfill({ path: file, contentType: types[path.extname(file)] || "application/octet-stream" });
        }
      }
      violations.push(url.href);
      return route.abort();
    });
    page.on("console", message => {
      if (message.type() === "error") console.error(message.text());
    });
    await page.goto("http://localhost/");
    const result = await callback(page, requested);
    assert.deepEqual(violations, [], "all semantic requests must be local and present");
    return result;
  } finally {
    await browser.close();
  }
}

function readCatalog() {
  const { version, profiles } = JSON.parse(fs.readFileSync(profilesPath, "utf8"));
  const { meta, products } = readDashboardProducts();
  const ids = profiles.map(p => p.id);
  assert.equal(version, meta.cacheVersion, "Refresh advisor profiles first");
  assert.deepEqual([...ids].sort(), Array.from(products, p => p.id).sort());
  assert.ok(profiles.every(p => typeof p.text === "string" && p.text.trim()));
  const texts = profiles.map(p => p.text.slice(0, 128));
  const dependencies = fs.readFileSync(path.join(model, "digests.json"), "utf8");
  for (const [file, checksum] of Object.entries(JSON.parse(dependencies))) {
    assert.equal(hash(fs.readFileSync(path.join(model, file))), checksum, "Unexpected semantic asset " + file);
  }
  const encoder = hash(fs.readFileSync(path.join(model, "encoder.mjs"), "utf8") + dependencies);
  const manifest = { version, dimensions, encoder, ids, inputs: texts.map(hash) };
  return { manifest, texts };
}

function readIndex() {
  const index = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  const binary = fs.readFileSync(vectorsPath);
  assert.equal(index.dimensions, dimensions, "Unexpected semantic index dimensions");
  assert.equal(index.inputs.length, index.ids.length, "Missing semantic input hashes");
  assert.equal(new Set(index.ids).size, index.ids.length, "Duplicate semantic product IDs");
  assert.equal(binary.length, index.ids.length * dimensions * 2);
  assert.equal(index.sha256, hash(binary), "Corrupt semantic vectors");
  return { index, binary };
}

function verifyIndex() {
  const { manifest } = readCatalog();
  const { index, binary } = readIndex();
  assert.ok(isDeepStrictEqual(index, { ...manifest, sha256: hash(binary) }),
    "Refresh the semantic vectors with npm run generate:advisor");
  return index;
}

async function encodeRows({ manifest, texts }, old) {
  const binary = Buffer.alloc(dimensions * 2 * texts.length);
  const reuse = new Map();
  if (old?.index.encoder === manifest.encoder) {
    old.index.inputs.forEach((digest, i) => reuse.set(digest,
      old.binary.subarray(i * dimensions * 2, (i + 1) * dimensions * 2)));
  }
  const pending = [];
  manifest.inputs.forEach((digest, i) => {
    const row = reuse.get(digest);
    if (row) row.copy(binary, i * dimensions * 2);
    else pending.push(i);
  });
  const encodedCount = pending.length;
  const jobs = Math.min(3, Math.ceil(pending.length / 100));
  await Promise.all(Array.from({ length: jobs }, () => localBrowser(async page => {
    await page.evaluate(async () => {
      const { createEncoder } = await import("/assets/advisor-model/encoder.mjs");
      globalThis.encode = await createEncoder();
    });
    while (pending.length) {
      const rows = pending.splice(0, 8);
      const encoded = await page.evaluate(async words => {
        // Encode one document per call. Dynamic quantization depends on batch composition.
        const data = [];
        for (const word of words) {
          const embedding = await globalThis.encode([word]);
          for (const value of embedding) data.push(Math.round(value * 32767));
        }
        return data;
      }, rows.map(i => texts[i]));
      assert.equal(encoded.length, rows.length * dimensions);
      rows.forEach((i, row) => {
        for (let j = 0; j < dimensions; j++) {
          binary.writeInt16LE(encoded[row * dimensions + j], (i * dimensions + j) * 2);
        }
      });
      if (pending.length % 128 < 8) console.log("Remaining:", pending.length);
    }
  })));
  const ids = new Set(manifest.ids);
  const removed = old ? old.index.ids.filter(id => !ids.has(id)).length : 0;
  return { binary, encodedCount, removed };
}

async function build() {
  assert.equal(fs.existsSync(indexPath), fs.existsSync(vectorsPath),
    "Incomplete semantic index. Restore the matching index.json and vectors.bin before rebuilding.");
  const catalog = readCatalog();
  const old = fs.existsSync(indexPath) ? readIndex() : null;
  const { binary, encodedCount, removed } = await encodeRows(catalog, old);
  const { manifest } = catalog;
  fs.writeFileSync(vectorsPath, binary);
  fs.writeFileSync(indexPath, JSON.stringify({ ...manifest, sha256: hash(binary) }) + "\n");
  verifyIndex();
  const total = manifest.ids.length;
  console.log("BGE index %s: total=%d reused=%d encoded=%d removed=%d", manifest.version,
    total, total - encodedCount, encodedCount, removed);
}

if (require.main === module) {
  const operation = process.argv.includes("--check") ? verifyIndex : build;
  Promise.resolve().then(operation).then(() => console.log("Advisor vectors validated")).catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
module.exports = { localBrowser, verifyIndex, encodeRows };
