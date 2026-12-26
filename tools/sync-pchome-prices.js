const fs = require("fs");
const path = require("path");
const { readDashboardProducts } = require("./read-dashboard-products");
const { auditPchome, pchomeProductId } = require("./run-daily-catalog-maintenance");

const root = path.resolve(__dirname, "..");
const write = process.argv.includes("--write");
const dateArgument = process.argv.find((argument) => argument.startsWith("--date="));
const checkedAt = dateArgument?.slice("--date=".length);
const concurrency = Number(process.env.PCHOME_AUDIT_CONCURRENCY || 16);

if (write && !/^\d{4}-\d{2}-\d{2}$/.test(checkedAt || "")) {
  throw new Error("--write requires --date=YYYY-MM-DD");
}

async function auditPrice(product) {
  // Only carry forward current pricing. Historical lows require the full catalog audit.
  const candidate = { ...product, price: { ...product.price }, historicalLow: null };
  const raw = { sourceRows: [], historicalLowChanges: [] };
  if (!await auditPchome(candidate, raw)) return null;
  const [row] = raw.sourceRows;
  let status = row.status;
  if (status === "verified_available") {
    if (!(row.quantity > 0)) status = "stock_unverified";
    else if (product.price.currency !== "TWD" || product.price.basis === "official_suggested") status = "price_protected";
    else if (candidate.price.amount !== product.price.amount) status = "price_changed";
    else if (JSON.stringify(candidate.price) !== JSON.stringify(product.price)) status = "price_refreshed";
    else status = "unchanged";
  }
  return {
    id: product.id,
    category: product.category,
    status,
    before: product.price.amount,
    after: row.observedPrice,
    quantity: row.quantity,
    networkPrice: row.networkPrice,
    discountPrice: row.discountPrice,
    apiUrl: row.apiUrl,
    httpStatus: row.httpStatus,
    error: row.error,
    ...(["price_changed", "price_refreshed"].includes(status) ? { price: candidate.price } : {}),
  };
}

function replacePrice(source, product, price) {
  // Some bedding files apply successive Object.assign overrides to a product.
  const id = JSON.stringify(product.id);
  const start = Math.max(source.indexOf(`"id": ${id}`), source.lastIndexOf(`id === ${id}`));
  const block = source.slice(start).split(/\n[ \t]*(?:"id":|const product = products\.find)/, 1)[0];
  const match = block.match(/^([ \t]*)"price": \{/m);
  if (start < 0 || !match) throw new Error(`Unable to locate ${product.id} price block`);
  const format = (value) => JSON.stringify(value, null, 2).replaceAll("\n", `\n${match[1]}`);
  const offset = start + match.index + match[0].length - 1;
  const before = format(product.price);
  if (!source.startsWith(before, offset)) throw new Error(`${product.id} price block changed during audit`);
  return source.slice(0, offset) + format(price) + source.slice(offset + before.length);
}

async function main() {
  const { products } = readDashboardProducts(root);
  const pchomeProducts = products.filter((product) => pchomeProductId(product.buyUrl));
  const results = [];
  let cursor = 0;

  async function worker() {
    while (cursor < pchomeProducts.length) {
      const product = pchomeProducts[cursor++];
      try {
        results.push(await auditPrice(product));
      } catch (error) {
        results.push({ id: product.id, category: product.category, status: "request_failed", error: error.message });
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));
  results.sort((left, right) => left.id.localeCompare(right.id));
  const changes = results.filter((result) => result.price);
  const skipped = results.filter((result) => [
    "model_unverified", "product_id_mismatch", "excluded_listing", "stock_unverified", "price_protected",
  ].includes(result.status));
  const unsafeResults = results.filter((result) => ["invalid_price", "request_failed", "blocked"].includes(result.status));
  if (write) {
    if (unsafeResults.length > 0) {
      throw new Error(`Refusing to write with ${unsafeResults.length} unsafe PChome audit result(s)`);
    }
    const current = new Map(readDashboardProducts(root).products.map((product) => [product.id, product]));
    const files = new Map();
    for (const change of changes) {
      const product = products.find((candidate) => candidate.id === change.id);
      if (JSON.stringify(product) !== JSON.stringify(current.get(change.id))) {
        throw new Error(`${change.id} changed during audit`);
      }
      const file = path.join(root, "products", `${product.category}.js`);
      const source = files.get(file) ?? fs.readFileSync(file, "utf8");
      files.set(file, replacePrice(source, product, change.price));
    }
    for (const [file, source] of files) fs.writeFileSync(file, source);
  }

  console.log(JSON.stringify({
    checkedAt: new Date().toISOString(),
    write,
    audited: results.length,
    changed: changes.length,
    refreshed: changes.filter((change) => change.status === "price_refreshed").length,
    decreases: changes.filter((change) => change.after < change.before).length,
    increases: changes.filter((change) => change.after > change.before).length,
    outOfStockTracked: results.filter((result) => result.status === "tracking_out_of_stock").length,
    outOfStock: results.filter((result) => result.status === "tracking_out_of_stock"),
    invalidPrices: results.filter((result) => result.status === "invalid_price").length,
    requestFailures: unsafeResults.filter((result) => result.status !== "invalid_price").length,
    skipped,
    unsafeResults,
    changes,
  }, null, 2));
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

module.exports = { auditPrice, replacePrice };
