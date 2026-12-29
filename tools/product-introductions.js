const { exactProductModelMatch } = require("./catalog-maintenance-policy");
const { sameCatalogIdentity } = require("./japanese-brand-audit");

function isSearchDiscoveryUrl(value) {
  try {
    const parsed = new URL(value);
    const hostname = parsed.hostname.replace(/^www\./, "");
    return /(^|\.)google\.[a-z.]+$/i.test(hostname)
      || hostname === "bing.com"
      || hostname.endsWith(".bing.com")
      || hostname === "search.yahoo.com"
      || hostname.endsWith(".search.yahoo.com")
      || hostname === "duckduckgo.com"
      || hostname.endsWith(".duckduckgo.com");
  } catch (_error) {
    return false;
  }
}

function isDescriptionSource(value) {
  if (typeof value !== "string" || !/^https:\/\//.test(value) || /[<>"\\\s]/.test(value)) return false;
  try {
    const url = new URL(value);
    return !url.username && !url.password && !isSearchDiscoveryUrl(value)
      && !url.hostname.startsWith("search.") && !/\/search(?:[/.]|$)/i.test(url.pathname)
      && !/[?&](?:q|keyword|query|search)=/i.test(url.search)
      && (url.pathname !== "/" || Boolean(url.search));
  } catch (_error) {
    return false;
  }
}

const taipeiDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" });
const utcInstant = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/;
const clean = value => typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";

function reviewedSource(product, report, record) {
  if (!record || !product.descriptionSources.includes(record.sourceUrl)) return false;
  if (!utcInstant.test(record.checkedAt) || !utcInstant.test(report.checkedAt)) return false;
  if (record.exactModel === false || record.exactModelConfirmed === false
      || (record.productId != null && record.productId !== product.id)) return false;
  const time = Date.parse(record.checkedAt);
  return Number.isFinite(time) && time <= Date.parse(report.checkedAt)
    && taipeiDate.format(time) === report.dataDate
    && (record.httpStatus == null || (record.httpStatus >= 200 && record.httpStatus < 300))
    && clean(record.title) && clean(record.observation)
    && exactProductModelMatch(record.observation, product);
}

// The scheduled agent opens the pages. Offline checks bind its dated observation
// to a cited URL and the exact SKU, without relying on external sites in CI.
function introductionFailures(products, report, baselineById) {
  const failures = [];
  const introductions = new Set();
  const added = new Set([
    ...(report.summary.newProductsAdded || []),
    ...(report.summary.catalogEntriesReplaced || []).map(row => row.afterId),
  ]);
  const mismatches = new Set(report.sourceAudit.exceptions
    .filter(row => row.status === "product_id_mismatch").map(row => row.id));
  const reviews = new Map(report.categoryScan.map(row => [row.category, row.reviewEvidence || []]));
  for (const product of products) {
    const { id, descriptionSources: sources } = product;
    const description = clean(product.description);
    if (!/\p{Script=Han}/u.test(description) || /^(待補|待查|無資料|待確認)[。！]?$/.test(description)
        || /https?:\/\//i.test(description) || introductions.has(description)) {
      failures.push(id + " needs a distinct Chinese product description");
    }
    introductions.add(description);
    if (!Array.isArray(sources) || !sources.length || !sources.every(isDescriptionSource)
        || (mismatches.has(id) && sources.includes(product.buyUrl))) {
      failures.push(id + " must cite matching HTTPS product pages in descriptionSources");
      continue;
    }
    // A missing summary entry must not hide an addition or a replacement from CI.
    if (baselineById?.has(id) && !sameCatalogIdentity(product, baselineById.get(id))) {
      failures.push(id + " cannot be reused for a different model");
    }
    if (baselineById && !baselineById.has(id) && !added.has(id)) {
      failures.push(id + " missing from maintenance additions or replacements");
    }
    if (!added.has(id)) continue;
    // Additions-only batches cannot modify the immutable category review rows.
    const evidence = report.auditScope === "added_products_only"
      ? report.descriptionReviews : reviews.get(product.category);
    if (!Array.isArray(evidence) || !evidence.some(row => reviewedSource(product, report, row))) {
      failures.push(id + " needs a same-day exact-model review of a cited description source");
    }
  }
  return failures;
}

function requireIntroductions(products, report, baselineById) {
  const failures = introductionFailures(products, report, baselineById);
  if (failures.length) throw new Error(failures.join("\n"));
}

module.exports = { isSearchDiscoveryUrl, introductionFailures, requireIntroductions };
