const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");
const { rejects } = require("node:assert/strict");
const { assertPublished } = require("./check-deployed-search");
const { readDashboardProducts } = require("./read-dashboard-products");
const { CATEGORY_GUIDES } = require("./category-guides");
const {
  collectOutputDrift,
  collectUnexpectedCategoryEntries,
  escapeHtml,
  jsonLdStringify,
  renderCategoryPage,
  priceSummary,
  categoryModifiedDate,
} = require("./generate-category-pages");
const { submitIndexNow } = require("./submit-indexnow");
const { submitGoogleSitemap } = require("./submit-google-sitemap");
const {
  EXPECTED_CATEGORY_COUNT,
  EXPECTED_PRODUCT_COUNT,
  MEASUREMENT_PRIORITY_CATEGORIES,
} = require("./dashboard-contract");
const {
  SITE_URL,
  SITE_NAME,
  REPO_URL,
  EDITORIAL_TEAM,
  HOME_PAGE_TITLE,
  HOME_H1,
  AI_DISCLOSURE,
  GOOGLE_VERIFICATION_FILE,
  PUBLIC_EVIDENCE_FILES,
  PUBLIC_EVIDENCE_RESOURCES,
  homePageDescription,
  categoryPageHeading,
} = require("./geo-config");

const root = path.resolve(__dirname, "..");
const siteUrl = SITE_URL;
const editorialTeam = EDITORIAL_TEAM;
const generatorFile = "tools/generate-category-pages.js";
const indexNowTool = "tools/submit-indexnow.js";
const expectedEvidenceFiles = PUBLIC_EVIDENCE_FILES;
const unauthorizedTrackingPatterns = [
  [/google-analytics\.com/i, "Google Analytics loader"],
  [/googletagmanager\.com/i, "Google Tag Manager loader"],
  [/\bgtag\s*\(/i, "gtag tracking call"],
  [/googleadservices\.com\/pagead\/conversion/i, "Google Ads conversion endpoint"],
  [/\bAW-\d{5,}\b/, "Google Ads conversion ID"],
];

const failures = [];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function check(name, callback) {
  try {
    callback();
    console.log(`ok - ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.error(`not ok - ${name}: ${error.message}`);
  }
}

async function checkAsync(name, callback) {
  try {
    await callback();
    console.log(`ok - ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.error(`not ok - ${name}: ${error.message}`);
  }
}

function filePath(file) {
  return path.join(root, file);
}

function read(file) {
  return fs.readFileSync(filePath(file), "utf8");
}

function assertFileExists(file) {
  assert(fs.existsSync(filePath(file)), `${file} is missing`);
}

function attributeValue(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(["'])([\\s\\S]*?)\\1`, "i"));
  return match?.[2] || "";
}

function elements(markup, tagName) {
  return markup.match(new RegExp(`<${tagName}\\b[^>]*>`, "gi")) || [];
}

function metaContent(markup, attributeName, attributeValue) {
  const tag = elements(markup, "meta").find((candidate) => (
    attributeValueOf(candidate, attributeName) === attributeValue
  ));
  return tag ? attributeValueOf(tag, "content") : "";
}

function attributeValueOf(tag, name) {
  return attributeValue(tag, name);
}

function canonicalHref(markup) {
  const canonicals = elements(markup, "link").filter((tag) => /\bcanonical\b/i.test(attributeValue(tag, "rel")));
  assert(canonicals.length === 1, "expected a single canonical link");
  const robots = elements(markup, "meta").filter((tag) => /^(robots|googlebot)$/i.test(attributeValue(tag, "name")));
  assert(robots.length === 1 && attributeValue(robots[0], "name") === "robots"
    && attributeValue(robots[0], "content") === "index, follow, max-image-preview:large",
    "expected a single permissive robots directive");
  return attributeValue(canonicals[0], "href");
}

function decodeEntities(value) {
  const named = new Map([
    ["amp", "&"],
    ["lt", "<"],
    ["gt", ">"],
    ["quot", "\""],
    ["apos", "'"],
    ["#39", "'"],
    ["nbsp", " "],
  ]);
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, token) => {
    if (token.toLowerCase().startsWith("#x")) {
      return String.fromCodePoint(Number.parseInt(token.slice(2), 16));
    }
    if (token.startsWith("#")) {
      return String.fromCodePoint(Number.parseInt(token.slice(1), 10));
    }
    return named.get(token.toLowerCase()) || entity;
  });
}

function visibleText(markup) {
  return decodeEntities(markup
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function formatTwd(value) {
  return `NT$${new Intl.NumberFormat("zh-TW", { maximumFractionDigits: 0 }).format(Math.round(value))}`;
}

function jsonLdDocuments(markup) {
  return elements(markup, "script")
    .filter((tag) => attributeValueOf(tag, "type") === "application/ld+json")
    .map((openTag) => {
      const start = markup.indexOf(openTag) + openTag.length;
      const end = markup.indexOf("</script>", start);
      assert(end >= start, "JSON-LD script is not closed");
      return JSON.parse(markup.slice(start, end));
    });
}

function typeIncludes(node, expectedType) {
  const types = Array.isArray(node?.["@type"]) ? node["@type"] : [node?.["@type"]];
  return types.includes(expectedType);
}

function treeContainsType(value, expectedType) {
  if (Array.isArray(value)) return value.some((item) => treeContainsType(item, expectedType));
  if (!value || typeof value !== "object") return false;
  if (typeIncludes(value, expectedType)) return true;
  return Object.values(value).some((item) => treeContainsType(item, expectedType));
}

function graphNodes(documents) {
  return documents.flatMap((document) => (
    Array.isArray(document?.["@graph"]) ? document["@graph"] : [document]
  ));
}

function categoryPageFile(categoryId) {
  return `categories/${categoryId}/index.html`;
}

function parseMeta() {
  const config = read("assets/js/config.js");
  const match = config.match(/const meta = ({[\s\S]*?});/);
  assert(match, "config meta block is missing");
  return Function(`"use strict"; return (${match[1]});`)();
}

function expectedUrls(categories) {
  return [
    siteUrl,
    ...categories.map((category) => `${siteUrl}categories/${category.id}/`),
  ];
}

function runNode(file, args = []) {
  return spawnSync(process.execPath, [filePath(file), ...args], {
    cwd: root,
    encoding: "utf8",
  });
}

function commandOutput(result) {
  return [result.stdout, result.stderr].filter(Boolean).join("\n").trim();
}

function findIndexNowProof() {
  const candidates = fs.readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => /^([A-Za-z0-9-]{8,128})\.txt$/.test(name))
    .filter((name) => {
      const key = name.slice(0, -4);
      return read(name).trim() === key;
    });
  assert(candidates.length === 1, `expected exactly one standard IndexNow key proof file, got ${candidates.length}`);
  const filename = candidates[0];
  return { filename, key: filename.slice(0, -4) };
}

function assertSafePublicMarkup(markup, file) {
  for (const [pattern, label] of unauthorizedTrackingPatterns) {
    assert(!pattern.test(markup), `${file} contains unauthorized ${label}`);
  }
  const urlAttributes = [
    ...elements(markup, "a").map((tag) => attributeValueOf(tag, "href")),
    ...elements(markup, "img").map((tag) => attributeValueOf(tag, "src")),
  ].filter(Boolean);
  for (const value of urlAttributes) {
    assert(!/^\s*(?:javascript|data):/i.test(value), `${file} contains unsafe URL: ${value.slice(0, 80)}`);
  }
}

function assertGuideAndEscapingContracts(categories, products, meta) {
  const expectedIds = categories.map((category) => category.id).sort();
  const guideIds = Object.keys(CATEGORY_GUIDES).sort();
  assert(JSON.stringify(guideIds) === JSON.stringify(expectedIds), "category guide ids should exactly match config categories");
  for (const category of categories) {
    const guide = CATEGORY_GUIDES[category.id];
    assert(guide?.intro?.trim(), `${category.id} guide intro is missing`);
    assert(!/(?:本次|本批|收錄|共|比較)\s*\d+\s*(?:款|筆)/.test(guide.intro),
      `${category.id} guide intro must leave changing catalog totals to the generator`);
    assert(guide.criteria?.length === 3, `${category.id} should have exactly three buying criteria`);
    assert(guide.faqs?.length === 3, `${category.id} should have exactly three FAQs`);
    for (const criterion of guide.criteria) {
      assert(criterion.title?.trim() && criterion.detail?.trim(), `${category.id} has an incomplete buying criterion`);
    }
    for (const faq of guide.faqs) {
      assert(faq.question?.trim() && faq.answer?.trim(), `${category.id} has an incomplete FAQ`);
    }
  }

  const malicious = `"><script>alert("geo")</script>&`;
  const escapedMarkup = escapeHtml(malicious);
  assert(!escapedMarkup.includes("<script>"), "HTML escaping must neutralize script markup");
  assert(escapedMarkup.includes("&lt;script&gt;"), "HTML escaping should preserve malicious text safely");
  const escapedJson = jsonLdStringify({ value: malicious });
  assert(!escapedJson.includes("</script>"), "JSON-LD escaping must neutralize closing script tags");
  assert(JSON.parse(escapedJson).value === malicious, "JSON-LD escaping should preserve the source value after parsing");
  const category = categories[0];
  const note = "保留參考價 <來源待確認>";
  const categoryProducts = products.filter((product) => product.category === category.id);
  const first = categoryProducts[0];
  const unsafe = ["javascript:alert(1)", "https://user:pass@example.org/", "http://example.org/unsafe"];
  const withNote = categoryProducts.map((product, index) => index < unsafe.length ? {
    ...product,
    price: product.id === first.id ? { ...product.price, note } : product.price,
    historicalLow: { ...product.historicalLow, status: "found", sourceUrl: unsafe[index] },
  } : product);
  const markup = renderCategoryPage(category, withNote, CATEGORY_GUIDES[category.id], meta, categories);
  assert(markup.split(escapeHtml(note)).length - 1 === 2, "both the shortlist and full model index must expose escaped price notes");
  for (const url of unsafe) assert(!markup.includes(url), "an unsafe historical price source must not be published");
}

function assertPriceSummary() {
  const item = (amount, extra = {}) => ({
    channel: "tw", price: { currency: "TWD", basis: "retailer_current", amount, ...extra },
  });
  const excluded = [
    item(1, { retained: true }), item(2, { preorder: true }), item(3, { basis: "official_suggested" }),
    item(4, { currency: "USD" }), { ...item(5), channel: "global" }, item(6, { basis: undefined }),
  ];
  assert(priceSummary(excluded).length === 0, "do not present a range without confirmed Taiwan prices");
  const samples = [item(1200), item(400), item(800), item(1001), ...excluded,
    { ...item(700), priceGroup: "另一類型" }];
  const [many, one] = priceSummary(samples);
  assert(many.count === 4 && many.low === samples[1] && many.high === samples[0]
    && many.median === 900.5, "price summary must use sorted, eligible samples only");
  assert(one.count === 1 && one.low === one.high && one.median === null, "one offer is not a price distribution");
}

function assertGeoConfigContract(categories, products) {
  assert(SITE_NAME === "家電推薦比較工作台", "SITE_NAME must preserve the public brand name");
  assert(HOME_PAGE_TITLE.startsWith(SITE_NAME) && HOME_H1 === SITE_NAME, "title and H1 should identify the site by name");
  assert(AI_DISCLOSURE === "本站內容與網站由 AI 協助研究、整理與製作；依公開規則查核，仍可能有錯漏。", "AI disclosure copy mismatch");
  assert(
    homePageDescription(categories.length, products.length)
      === `由 AI 協作整理 ${EXPECTED_CATEGORY_COUNT} 類、${EXPECTED_PRODUCT_COUNT} 款可信新品，提供價格、規格、歷史最低價與負評查核，並公開查核方法與原始碼。`,
    "homepage description should derive the catalog counts from source data",
  );
  assert(PUBLIC_EVIDENCE_RESOURCES.length === 6, "GEO contract should expose exactly six evidence resources");
  assert(
    JSON.stringify(PUBLIC_EVIDENCE_RESOURCES.map((resource) => resource.file)) === JSON.stringify(PUBLIC_EVIDENCE_FILES),
    "evidence resource filenames should match the public artifact contract",
  );
  for (const resource of PUBLIC_EVIDENCE_RESOURCES) {
    assert(resource.label?.trim() && resource.label !== resource.file, `${resource.file} should have a human-readable label`);
  }
}

function assertGeneratorDriftContract(categories) {
  assertFileExists(generatorFile);
  const packageJson = JSON.parse(read("package.json"));
  assert(packageJson.scripts?.["generate:categories"]?.includes(generatorFile), "package.json should expose generate:categories");

  const clean = runNode(generatorFile, ["--check"]);
  assert(clean.status === 0, `generator --check should pass for committed output: ${commandOutput(clean)}`);

  const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), "dashboard-geo-drift-"));
  try {
    const temporaryPage = path.join(temporaryRoot, "generated.html");
    const expected = "expected generated content\n";
    const drifted = "unexpected hand edit\n";
    fs.writeFileSync(temporaryPage, drifted);
    const drift = collectOutputDrift(new Map([[temporaryPage, expected]]));
    assert(drift.length === 1 && drift[0].includes("out of date"), "drift comparison should reject modified generated content");
    assert(fs.readFileSync(temporaryPage, "utf8") === drifted, "drift comparison must not rewrite checked output");
    fs.writeFileSync(temporaryPage, expected);
    assert(collectOutputDrift(new Map([[temporaryPage, expected]])).length === 0, "drift comparison should accept matching output");

    const temporaryCategories = path.join(temporaryRoot, "categories");
    fs.mkdirSync(path.join(temporaryCategories, "tv"), { recursive: true });
    fs.writeFileSync(path.join(temporaryCategories, "tv", "index.html"), "expected");
    fs.writeFileSync(path.join(temporaryCategories, "tv", "extra.html"), "thin page");
    const unexpected = collectUnexpectedCategoryEntries(temporaryCategories, [{ id: "tv" }]);
    assert(unexpected.includes("tv/extra.html"), "category tree comparison should reject extra HTML pages");
  } finally {
    fs.rmSync(temporaryRoot, { recursive: true, force: true });
  }
}

function assertGeneratedPageSet(categories) {
  const categoriesRoot = filePath("categories");
  assert(fs.existsSync(categoriesRoot), "categories directory is missing");
  const actualIds = fs.readdirSync(categoriesRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  const expectedIds = categories.map((category) => category.id).sort();
  assert(JSON.stringify(actualIds) === JSON.stringify(expectedIds), `generated category directories mismatch: expected ${expectedIds.length}, got ${actualIds.length}`);
  const missing = categories
    .map((category) => categoryPageFile(category.id))
    .filter((file) => !fs.existsSync(filePath(file)));
  assert(missing.length === 0, `missing category pages: ${missing.join(", ")}`);
  const unexpected = collectUnexpectedCategoryEntries(categoriesRoot, categories);
  assert(unexpected.length === 0, `unexpected generated category entries: ${unexpected.join(", ")}`);
}

function assertCategoryPageContracts(categories, products, meta) {
  const titles = new Set();
  const descriptions = new Set();
  const canonicals = new Set();

  for (const category of categories) {
    const file = categoryPageFile(category.id);
    assertFileExists(file);
    const markup = read(file);
    const text = visibleText(markup);
    const title = decodeEntities(markup.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || "");
    const description = metaContent(markup, "name", "description");
    const canonical = canonicalHref(markup);
    const categoryProducts = products
      .filter((product) => product.category === category.id)
      .sort((left, right) => left.rank - right.rank || left.id.localeCompare(right.id));
    const topFive = categoryProducts.slice(0, 5);
    const pick = categoryProducts.find((product) => product.topPick);
    const samples = categoryProducts.filter(({ price, channel }) => channel === "tw" && price.currency === "TWD"
      && price.basis === "retailer_current" && !price.retained && !price.preorder);
    const summary = markup.match(/<section [^>]*aria-labelledby="priceHeading"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert(summary && visibleText(summary).includes(`${samples.length} 款台灣通路報價`), `${file} Taiwan price sample count mismatch`);
    const links = elements(summary, "a").map((tag) => attributeValueOf(tag, "href"));
    assert(!samples.length || links.length > 0, `${file} must link the sample models`);
    for (const link of links) {
      assert(samples.some((p) => link === `#catalog-product-${p.id}`), `${file} price links must target eligible models`);
    }
    const pickLinks = [...markup.matchAll(/<a class="editorial-pick-link"[^>]*>([\s\S]*?)<\/a>/g)];
    assert(pick && pickLinks.length === 1, `${file} should link one catalog recommendation`);
    const pickAnchor = `catalog-product-${pick.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    const pickName = `${pick.brand} ${pick.model}`;
    assert(attributeValue(pickLinks[0][0], "href") === `#${pickAnchor}`
      && visibleText(pickLinks[0][1]) === pickName,
      `${file} should feature the actual top pick ${pick.id} regardless of rank`);
    const expectedHeading = categoryPageHeading(meta.dataDate.slice(0, 4), category.label);
    const h1 = visibleText(markup.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/i)?.[0] || "");
    const hrefs = elements(markup, "a").map((tag) => attributeValueOf(tag, "href")).filter(Boolean);

    assert(title === expectedHeading, `${file} title should be ${expectedHeading}`);
    for (const value of [category.label, `${categoryProducts.length} 款`, pickName, CATEGORY_GUIDES[category.id].intro.split("。")[0]]) {
      assert(decodeEntities(description).includes(value), `${file} description should include ${value}`);
    }
    assert(canonical === `${siteUrl}categories/${category.id}/`, `${file} canonical mismatch`);
    assert(metaContent(markup, "property", "og:title") === title, `${file} og:title should match title`);
    assert(metaContent(markup, "property", "og:description") === description, `${file} og:description should match description`);
    assert(metaContent(markup, "name", "twitter:description") === description, `${file} Twitter description mismatch`);
    assert(metaContent(markup, "property", "og:url") === canonical, `${file} og:url should match canonical`);
    assert(h1 === expectedHeading, `${file} H1 should match its title and preserve label spacing`);
    assert(text.includes(category.label), `${file} visible H1/content should identify ${category.label}`);
    assert(text.includes(meta.dataDate), `${file} should show data date ${meta.dataDate}`);
    assert(text.includes(editorialTeam), `${file} editorial team byline is missing`);
    assert(text.includes("AI 協作製作"), `${file} hero AI badge is missing`);
    assert(text.includes(AI_DISCLOSURE), `${file} exact AI disclosure is missing`);
    assert(text.includes(`比較全部 ${categoryProducts.length} 款 ${category.label}`), `${file} complete comparison CTA mismatch`);
    assert(text.includes("選購重點"), `${file} buying criteria are missing`);
    assert(text.includes("常見問題"), `${file} FAQ heading is missing`);
    assert(text.includes("資料限制"), `${file} data limitations are missing`);
    assert(/研究方法|查核方法/.test(text), `${file} research method is missing`);
    assert((text.match(/[？?]/g) || []).length >= 2, `${file} should contain at least two non-empty FAQ questions`);
    assert(new RegExp(`${categoryProducts.length}\\s*筆`).test(text), `${file} should show ${categoryProducts.length} products in the category`);
    for (const anchor of ["#priceHeading", "#shortlistHeading", "#catalogHeading", "#buyingGuideHeading", "#faqHeading", "#methodHeading"]) {
      assert(hrefs.includes(anchor), `${file} page navigation is missing ${anchor}`);
    }
    assert(hrefs.includes(REPO_URL), `${file} hero/footer should link to the GitHub source`);

    const relatedCategories = categories.filter((candidate) => (
      candidate.group === category.group && candidate.id !== category.id
    ));
    const relatedGuideHrefs = hrefs.filter((href) => {
      if (href.startsWith("#")) return false;
      const relatedUrl = new URL(href, canonical);
      return relatedUrl.origin === new URL(siteUrl).origin
        && /^\/categories\/[a-z0-9-]+\/$/.test(relatedUrl.pathname);
    });
    assert(relatedGuideHrefs.length === relatedCategories.length, `${file} should link only to the other ${category.group} guides`);
    for (const related of relatedCategories) {
      const relatedUrl = `${siteUrl}categories/${related.id}/`;
      assert(relatedGuideHrefs.some((href) => new URL(href, canonical).href === relatedUrl), `${file} is missing related guide ${related.label}`);
    }

    for (const resource of PUBLIC_EVIDENCE_RESOURCES) {
      assert(text.includes(resource.label), `${file} evidence link should describe ${resource.file} in Chinese`);
      assert(hrefs.includes(`../../${resource.file}`), `${file} is missing evidence link ${resource.file}`);
    }
    for (const [attributeName, attribute, expected] of [
      ["property", "og:image", `${siteUrl}social-preview.png`],
      ["property", "og:image:type", "image/png"],
      ["property", "og:image:width", "1730"],
      ["property", "og:image:height", "909"],
      ["property", "og:image:alt", `${SITE_NAME}：家電與比較表插圖`],
      ["name", "twitter:image", `${siteUrl}social-preview.png`],
      ["name", "twitter:image:type", "image/png"],
      ["name", "twitter:image:width", "1730"],
      ["name", "twitter:image:height", "909"],
      ["name", "twitter:image:alt", `${SITE_NAME}：家電與比較表插圖`],
    ]) {
      assert(metaContent(markup, attributeName, attribute) === expected, `${file} ${attribute} mismatch`);
    }
    for (const label of ["適合對象", "優點", "缺點", "推薦理由", "歷史最低價", "負評／災情查核"]) {
      assert(text.includes(label), `${file} recommended product summaries are missing ${label}`);
    }
    assert(topFive.length === 5, `${file} cannot derive five recommendations from source products`);
    for (const product of topFive) {
      const productAnchorId = `product-${String(product.id).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
      const productArticle = markup.match(new RegExp(`<article id="${productAnchorId}"[\\s\\S]*?</article>`, "i"))?.[0] || "";
      const productArticleText = visibleText(productArticle);
      const normalizedProductArticleText = productArticleText.replace(/[,，]/g, "");
      assert(productArticleText, `${file} is missing the editorial card for ${product.id}`);
      const historyLinks = elements(productArticle, "a").filter((tag) => attributeValue(tag, "class") === "editorial-history-link");
      const low = product.historicalLow;
      const hasSource = low.status === "found" && /^https?:\/\//i.test(low.sourceUrl);
      assert(historyLinks.length === Number(hasSource), `${file} historical source count mismatch for ${product.id}`);
      if (hasSource) {
        const link = historyLinks[0];
        assert(decodeEntities(attributeValue(link, "href")) === new URL(low.sourceUrl).href
          && attributeValue(link, "target") === "_blank"
          && productArticleText.includes(`查看史低來源 （查核日 ${low.checkedAt}`)
          && (new URL(low.sourceUrl).href !== new URL(product.buyUrl).href || productArticleText.includes("商品頁價格可能已變動"))
          && ["noopener", "noreferrer", "nofollow"].every((rel) => attributeValue(link, "rel").split(/\s+/).includes(rel)),
          `${file} historical source mismatch for ${product.id}`);
      }
      for (const value of [product.brand, product.model, product.bestFor, product.recommendation, product.pros[0], product.cons[0]]) {
        assert(normalizedProductArticleText.includes(String(value).replace(/[,，]/g, "")), `${file} is missing source-backed content for ${product.id}: ${value}`);
      }
      assert(normalizedProductArticleText.includes(String(product.price.amount)), `${file} is missing the source price for ${product.id}`);
      if (product.price?.basis === "official_suggested") {
        assert(productArticleText.includes("官方建議售價"), `${file} must label ${product.id} as an official suggested price`);
        assert(productArticleText.includes("非通路成交價"), `${file} must disclose that ${product.id} is not a retailer transaction price`);
        assert(productArticleText.includes("查看官方資料"), `${file} must link ${product.id} as official data`);
        assert(!productArticleText.includes("查核時價格"), `${file} must not call ${product.id} a checked retailer price`);
      } else if (product.price?.basis === "retailer_current" && (product.price.retained || product.price.preorder)) {
        assert(productArticleText.includes(product.price.retained ? "先前參考價" : "預購報價")
          && !productArticleText.includes("查核時價格") && productArticleText.includes("不判斷入手時機"),
          `${file} must disclose the pending price for ${product.id}`);
      } else if (product.price?.basis === "retailer_current") {
        assert(productArticleText.includes("查核時價格") && productArticleText.includes("通路報價"), `${file} must label ${product.id} as a retailer-current price`);
      } else {
        assert(productArticleText.includes("公開售價") && productArticleText.includes("價格基準未標示"), `${file} must disclose the unknown price basis for ${product.id}`);
        assert(!productArticleText.includes("通路報價"), `${file} must not infer retailer-current pricing for ${product.id}`);
      }
      if (product.installation) {
        assert(productArticleText.includes("安裝"), `${file} must expose the installation boundary for ${product.id}`);
        assert(productArticleText.includes(product.installation.note), `${file} is missing the installation note for ${product.id}`);
      }
      if (MEASUREMENT_PRIORITY_CATEGORIES.has(category.id)) {
        const measurementSpecs = product.specs.filter((spec) => /^(尺寸|重量)：/.test(spec));
        assert(measurementSpecs.some((spec) => spec.startsWith("尺寸：")), `${file} source product ${product.id} is missing its dimension spec`);
        for (const measurementSpec of measurementSpecs) {
          assert(normalizedProductArticleText.includes(measurementSpec.replace(/[,，]/g, "")), `${file} should expose ${measurementSpec} for ${product.id}`);
        }
      }
    }

    assert(text.includes(`完整型號索引：${categoryProducts.length} 款 ${category.label}`), `${file} complete model index heading mismatch`);
    assert(text.includes("不需執行 JavaScript"), `${file} should explain that the complete model index is in the initial HTML`);
    const catalogItems = [...markup.matchAll(/<li id="(catalog-product-[^"]+)" class="editorial-catalog-item">/g)];
    assert(catalogItems.length === categoryProducts.length, `${file} should contain one static catalog item per product`);
    assert(new Set(catalogItems.map((match) => match[1])).size === categoryProducts.length, `${file} static catalog item anchors should be unique`);
    for (const [index, product] of categoryProducts.entries()) {
      const catalogAnchorId = `catalog-product-${String(product.id).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
      assert(catalogItems[index]?.[1] === catalogAnchorId, `${file} static catalog order should identify ${product.id} at position ${index + 1}`);
      const start = catalogItems[index].index;
      const end = catalogItems[index + 1]?.index || markup.indexOf("\n        </ol>", start);
      assert(end > start, `${file} cannot isolate the static catalog item for ${product.id}`);
      const catalogItem = markup.slice(start, end);
      const catalogItemText = visibleText(catalogItem);
      const hasBadge = catalogItem.includes('class="editorial-pick-badge">綜合推薦<');
      assert(hasBadge === Boolean(product.topPick), `${file} recommendation badge mismatch for ${product.id}`);
      const specList = catalogItem.match(/<ul class="editorial-catalog-specs"[^>]*>([\s\S]*?)<\/ul>/)?.[1] || "";
      const specs = [...specList.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((match) => match[1]);
      assert(specs.length >= 2 && specs.length <= 3 && new Set(specs).size === specs.length
        && specs.every((spec) => product.specs.some((source) => escapeHtml(source) === spec)),
        `${file} catalog item ${product.id} must contain two or three distinct source specifications`);
      const requiredDetails = {
        tv: ["手機投影：", "尺寸：", "重量："],
        keyboard: ["配列：", "鍵帽語言／材質：", "軸體："],
        mouse: ["握型／慣用手：", "連線：", "重量："],
      }[product.category] || [];
      for (const label of requiredDetails) {
        assert(specs.some((spec) => spec.includes(label)), `${file} ${product.id} missing comparison detail ${label}`);
      }
      if (product.category === "cookware") {
        assert(!/依商品頁標示|可信(?:台灣新品)?通路|非配件|Costco 評價/.test(specList), `${file} ${product.id} shows a sourcing note as a specification`);
      }
      for (const value of [product.brand, product.model, product.name, product.description, product.releaseDate]) {
        assert(catalogItemText.includes(String(value)), `${file} catalog item ${product.id} is missing source-backed content: ${value}`);
      }
      const priceBasis = product.price?.basis === "official_suggested"
        ? "官方建議售價"
        : product.price?.basis === "retailer_current"
          ? product.price.retained ? "先前參考價" : product.price.preorder ? "預購報價" : "通路報價"
          : "價格基準未標示";
      assert(catalogItemText.includes(formatTwd(product.price.converted)), `${file} catalog item ${product.id} reference price mismatch`);
      assert(catalogItemText.includes(priceBasis), `${file} catalog item ${product.id} price basis mismatch`);
      if (product.price.currency !== "TWD") {
        const originalPrice = `${product.price.currency} ${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(product.price.amount)}`;
        assert(catalogItemText.includes(`${originalPrice} 換算`), `${file} catalog item ${product.id} must label its source-currency conversion`);
      }
    }

    const categoryStateLinks = hrefs.filter((href) => {
      const url = new URL(href, canonical);
      const hashParams = new URLSearchParams(url.hash.replace(/^#/, ""));
      return url.origin === new URL(siteUrl).origin
        && url.pathname === "/"
        && !url.search
        && hashParams.get("category") === category.id;
    });
    assert(
      categoryStateLinks.length === topFive.length + 1,
      `${file} should use one non-crawlable category fragment for its main CTA and each top-five action`,
    );
    assert(
      !hrefs.some((href) => {
        const url = new URL(href, canonical);
        return url.origin === new URL(siteUrl).origin && url.searchParams.has("category");
      }),
      `${file} must not expose crawlable category query URLs`,
    );
    assert(
      !hrefs.some((href) => {
        const url = new URL(href, canonical);
        return url.origin === new URL(siteUrl).origin && url.pathname === "/index.html";
      }),
      `${file} should link directly to the canonical homepage path`,
    );

    const documents = jsonLdDocuments(markup);
    const scriptTags = elements(markup, "script");
    assert(scriptTags.length === 1, `${file} should contain only its JSON-LD script`);
    assert(attributeValueOf(scriptTags[0], "type") === "application/ld+json", `${file} must not load executable JavaScript`);
    assert(documents.some((document) => document["@context"] === "https://schema.org" && Array.isArray(document["@graph"])), `${file} should expose schema.org JSON-LD with @graph`);
    const nodes = graphNodes(documents);
    for (const type of ["CollectionPage", "BreadcrumbList", "ItemList"]) {
      assert(nodes.some((node) => typeIncludes(node, type)), `${file} JSON-LD is missing ${type}`);
    }
    const itemList = nodes.find((node) => typeIncludes(node, "ItemList"));
    assert(itemList.itemListElement?.length === categoryProducts.length, `${file} ItemList should contain the complete category catalog`);
    assert(itemList.numberOfItems === categoryProducts.length, `${file} ItemList numberOfItems should match the complete category catalog`);
    itemList.itemListElement.forEach((item, index) => {
      const product = categoryProducts[index];
      assert(item.position === index + 1, `${file} ItemList positions should follow the complete recommendation order`);
      assert(JSON.stringify(item).includes(product.model), `${file} ItemList position ${index + 1} should identify ${product.model}`);
      assert(item.item?.["@type"] === "Thing", `${file} ${product.id} should remain a generic list item on a multi-product guide`);
      assert(item.item?.identifier === product.model, `${file} ItemList should expose the exact model identifier for ${product.id}`);
      assert(item.item?.url === `${canonical}#catalog-product-${String(product.id).replace(/[^a-zA-Z0-9_-]/g, "-")}`, `${file} ItemList URL should target the visible catalog item for ${product.id}`);
    });
    for (const forbiddenType of ["Product", "Offer", "Review", "AggregateRating"]) {
      assert(!documents.some((document) => treeContainsType(document, forbiddenType)), `${file} must not add unverifiable ${forbiddenType} structured data`);
    }
    const collectionPage = nodes.find((node) => typeIncludes(node, "CollectionPage"));
    assert(collectionPage?.name === expectedHeading, `${file} CollectionPage name should match visible H1`);
    assert(collectionPage.description === decodeEntities(description), `${file} CollectionPage description mismatch`);
    assert(collectionPage?.mainEntity?.["@id"] === itemList["@id"], `${file} CollectionPage mainEntity should target the complete catalog ItemList`);
    assertSafePublicMarkup(markup, file);

    assert(!titles.has(title), `${file} title duplicates another category page`);
    assert(!descriptions.has(description), `${file} description duplicates another category page`);
    assert(!canonicals.has(canonical), `${file} canonical duplicates another category page`);
    titles.add(title);
    descriptions.add(description);
    canonicals.add(canonical);
  }

  assert(titles.size === categories.length, "category page titles should all be unique");
  assert(descriptions.size === categories.length, "category page descriptions should all be unique");
  assert(canonicals.size === categories.length, "category page canonicals should all be unique");
}

function assertHomepageGeoContract(categories, products) {
  const markup = read("index.html");
  assert(canonicalHref(markup) === siteUrl, "homepage canonical mismatch");
  assert(markup.includes(`id="categoryCount">${categories.length}</strong>`)
    && markup.includes(`id="productCount">${products.length}</strong>`), "initial HTML should show real catalog totals");
  const picks = markup.split("<!-- geo-top-picks:start -->")[1]?.split("<!-- geo-top-picks:end -->")[0] || "";
  const pickText = visibleText(picks);
  assert(elements(picks, "a").length === categories.length, "initial HTML should link every top pick");
  for (const product of products.filter((item) => item.topPick)) {
    const anchor = `catalog-product-${product.id}`;
    assert(picks.includes(`href="./categories/${product.category}/#${anchor}"`)
      && read(categoryPageFile(product.category)).includes(`id="${anchor}"`)
      && pickText.includes(`${product.brand} ${product.model}`.replace(/\s+/g, " "))
      && pickText.includes(product.recommendation.replace(/\s+/g, " ")), `missing static recommendation or target for ${product.id}`);
  }
  for (const marker of [
    "geo-home-metadata:start",
    "geo-home-metadata:end",
    "geo-home-h1:start",
    "geo-home-h1:end",
    "geo-home-ai-disclosure:start",
    "geo-home-ai-disclosure:end",
    "geo-top-picks:start",
    "geo-top-picks:end",
  ]) {
    assert(markup.split(`<!-- ${marker} -->`).length === 2, `index should contain exactly one ${marker} generated marker`);
  }
  const text = visibleText(markup);
  for (const label of ["如何選", "如何查核", "資料限制", editorialTeam]) {
    assert(text.includes(label), `index visible trust content is missing ${label}`);
  }

  const hrefs = elements(markup, "a").map((tag) => attributeValueOf(tag, "href")).filter(Boolean);
  const disclosure = markup.split("<!-- geo-home-ai-disclosure:start -->")[1].split("<!-- geo-home-ai-disclosure:end -->")[0];
  assert(disclosure.includes('href="#categoryGuides"') && markup.includes('id="categoryGuides"'), "homepage header should link to the directory");
  for (const category of categories) {
    const expected = `${siteUrl}categories/${category.id}/`;
    assert(hrefs.some((href) => new URL(href, siteUrl).href === expected), `index is missing a crawlable link to ${expected}`);
    const entry = markup.split(`href="./categories/${category.id}/"`)[1]?.split("</li>")[0];
    const quotes = products.filter((p) => p.category === category.id && p.channel === "tw"
      && p.price.currency === "TWD" && p.price.basis === "retailer_current" && !p.price.preorder && !p.price.retained);
    const lows = quotes.filter((p) => p.historicalLow.status === "found" && p.historicalLow.currency === "TWD");
    assert(entry?.includes(`台灣報價 ${quotes.length} 款，其中 ${lows.length} 款可比史低`),
      `homepage should report Taiwan quote and price history coverage for ${category.id}`);
    assert(CATEGORY_GUIDES[category.id].criteria.every(({ title }) => entry?.includes(escapeHtml(title))),
      `index is missing the selection criteria for ${category.id}`);
  }
  const categoryHrefs = hrefs.filter((href) => {
    const url = new URL(href, siteUrl);
    return !url.hash && url.origin === new URL(siteUrl).origin && /^\/categories\/[a-z0-9-]+\/$/.test(url.pathname);
  });
  assert(categoryHrefs.length === categories.length, `index should contain exactly ${categories.length} crawlable category guide links`);

  const documents = jsonLdDocuments(markup);
  assert(documents.some((document) => document["@context"] === "https://schema.org" && Array.isArray(document["@graph"])), "index JSON-LD should use @graph");
  const nodes = graphNodes(documents);
  for (const type of ["WebSite", "WebPage", "Organization", "ItemList"]) {
    assert(nodes.some((node) => typeIncludes(node, type)), `index JSON-LD is missing ${type}`);
  }
  const organization = nodes.find((node) => typeIncludes(node, "Organization"));
  assert(organization.name === editorialTeam, "index JSON-LD should identify the project editorial team");
  const categoryList = nodes.find((node) => typeIncludes(node, "ItemList"));
  assert(categoryList.itemListElement?.length === categories.length, `index category ItemList should contain ${categories.length} entries`);
}

function sitemapEntries(markup) {
  return [...markup.matchAll(/<url>\s*([\s\S]*?)\s*<\/url>/g)].map((match) => ({
    location: decodeEntities(match[1].match(/<loc>([^<]+)<\/loc>/)?.[1] || ""),
    lastmod: match[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] || "",
  }));
}

function assertDiscoveryFiles(categories, meta) {
  assertFileExists("robots.txt");
  assertFileExists("sitemap.xml");
  assertFileExists("llms.txt");
  const robots = read("robots.txt");
  const sitemap = read("sitemap.xml");
  const llms = read("llms.txt");
  const urls = expectedUrls(categories);

  assert(robots.includes("User-agent: *"), "robots.txt should address all crawlers");
  assert(robots.includes("Allow: /"), "robots.txt should allow crawling");
  assert(!/^\s*Disallow\s*:\s*\S/im.test(robots), "robots.txt should not block any paths or crawlers");
  assert(robots.includes(`Sitemap: ${siteUrl}sitemap.xml`), "robots.txt sitemap URL mismatch");

  const entries = sitemapEntries(sitemap);
  assert(entries.length === urls.length, `sitemap should contain exactly ${urls.length} URLs, got ${entries.length}`);
  assert(new Set(entries.map((entry) => entry.location)).size === entries.length, "sitemap URLs should be unique");
  const actualUrls = new Set(entries.map((entry) => entry.location));
  for (const url of urls) assert(actualUrls.has(url), `sitemap is missing ${url}`);
  for (const entry of entries) {
    const page = read(new URL(entry.location).pathname.slice(1) + "index.html");
    const modified = graphNodes(jsonLdDocuments(page)).find((node) => node.dateModified)?.dateModified;
    assert(entry.lastmod === modified && entry.lastmod <= meta.dataDate, `sitemap lastmod mismatch for ${entry.location}`);
  }

  for (const phrase of [SITE_NAME, HOME_H1, AI_DISCLOSURE, "查核方法", "資料限制", "補充", "不保證"]) {
    assert(llms.includes(phrase), `llms.txt should explain ${phrase}`);
  }
  for (const resource of PUBLIC_EVIDENCE_RESOURCES) {
    assert(llms.includes(resource.file), `llms.txt should identify evidence file ${resource.file}`);
    assert(llms.includes(resource.label), `llms.txt should describe ${resource.file} with a human-readable label`);
  }
  for (const category of categories) {
    const url = `${siteUrl}categories/${category.id}/`;
    assert(llms.includes(url), `llms.txt is missing category page ${url}`);
  }
}

function assertCategoryDates() {
  const old = '"dateModified": "2026-07-01" <span>資料更新 2026-07-01</span> <link href="../../assets/css/editorial.css?v=old"> NT$300';
  const next = old.replaceAll("2026-07-01", "2026-07-02").replace("?v=old", "?v=new");
  assert(categoryModifiedDate(old, next, "2026-07-02") === "2026-07-01", "cache and batch stamps must not advance lastmod");
  assert(categoryModifiedDate(old, next.replace("300", "280"), "2026-07-02") === "2026-07-02", "price change must advance lastmod");
}

async function assertLiveChecks() {
  const headers = { "Content-Type": "text/html; charset=utf-8" };
  const page = (url) => `<head><link rel="canonical" href="${url}"><meta name="robots" content="index, follow"></head>`;
  const home = page(siteUrl);
  const category = `${siteUrl}categories/tv/`;
  const alias = `${siteUrl}index.html`;
  await assertPublished(siteUrl, new Response(home, { headers }), home);
  await assertPublished(alias, new Response(home, { headers }), home);
  await assertPublished(alias, new Response(null, { status: 301, headers: { Location: "/" } }), home);
  await rejects(assertPublished(alias, new Response(null, { status: 302, headers: { Location: category } }), home));
  await rejects(assertPublished(siteUrl, new Response(null, { status: 301, headers: { Location: alias } }), home));
  await assertPublished(category, new Response(page(category), { headers: {
    ...headers, Link: '</app.css>; rel=preload; as=style; title="CSS, default", </categories/tv/>; rel="canonical"',
    "X-Robots-Tag": "index, follow, max-image-preview:none",
  } }), page(category));
  await rejects(assertPublished(category, new Response(home, { headers }), home), /HTML canonical/i);
  for (const link of [
    '</>; rel=canonical',
    '</categories/tv/>; rel="canonical", <https://example.org/a,b>; type="text/html"; REL="alternate CANONICAL"',
  ]) {
    await rejects(assertPublished(category, new Response(page(category), {
      headers: { ...headers, Link: link },
    }), page(category)), /canonical/i);
  }
  // Check restrictive metadata even if it was also present in the uploaded artifact.
  for (const tag of ['<meta name="robots" content="noindex">', "<META content='none' name='Googlebot'>"]) {
    const blocked = home.replace("</head>", `${tag}</head>`);
    await rejects(assertPublished(siteUrl, new Response(blocked, { headers }), blocked), /robots|googlebot/i);
  }
  await assertPublished(`${siteUrl}${GOOGLE_VERIFICATION_FILE}`, new Response("proof", { headers }), "proof");
  await assertPublished(`${siteUrl}products/vacuum.js?v=test`,
    new Response("新版", { headers: { "Content-Type": "application/javascript" } }), "新版");
  await assertPublished(`${siteUrl}assets/css/app.css?v=test`,
    new Response("新版", { headers: { "Content-Type": "text/css" } }), "新版");
  for (const response of [
    new Response(home, { status: 503, headers }),
    new Response(home, { headers: { ...headers, "X-Robots-Tag": "googlebot: noindex" } }),
    new Response(home, { headers: { ...headers, "X-Robots-Tag": "index, Googlebot: NONE" } }),
    new Response(home, { headers: { "Content-Type": "text/plain" } }),
    new Response("舊版", { headers }),
  ]) await rejects(assertPublished(siteUrl, response, home));
}

function assertIndexNowContract(categories) {
  const proof = findIndexNowProof();
  assertFileExists(indexNowTool);
  const dryRun = runNode(indexNowTool, ["--dry-run"]);
  assert(dryRun.status === 0, `IndexNow --dry-run should succeed: ${commandOutput(dryRun)}`);
  const lines = dryRun.stdout.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  assert(lines.length > 0, "IndexNow --dry-run should print its JSON payload");
  let payload;
  try {
    payload = JSON.parse(lines.at(-1));
  } catch (error) {
    throw new Error(`IndexNow --dry-run final line should be JSON: ${error.message}`);
  }

  const urls = expectedUrls(categories);
  assert(payload.host === "appliance.riverye.com", "IndexNow payload host mismatch");
  assert(payload.key === proof.key, "IndexNow payload key mismatch");
  assert(payload.keyLocation === `${siteUrl}${proof.filename}`, "IndexNow payload keyLocation mismatch");
  assert(Array.isArray(payload.urlList) && payload.urlList.length === urls.length, `IndexNow payload should contain ${urls.length} URLs`);
  assert(new Set(payload.urlList).size === payload.urlList.length, "IndexNow payload URLs should be unique");
  for (const url of urls) assert(payload.urlList.includes(url), `IndexNow payload is missing ${url}`);
}

async function assertGoogleSitemapSubmission() {
  const token = "test-only-token";
  const path = `${siteUrl}sitemap.xml`;
  const endpoint = "https://www.googleapis.com/webmasters/v3/sites/https%3A%2F%2Fappliance.riverye.com%2F/sitemaps/https%3A%2F%2Fappliance.riverye.com%2Fsitemap.xml";
  const current = { path, lastSubmitted: new Date().toISOString(), errors: "0", isPending: false, contents: [{ type: "web", submitted: "38" }] };
  const old = { ...current, lastSubmitted: new Date(Date.now() - 4000).toISOString() };
  const calls = [];
  const run = (read, status = 204) => submitGoogleSitemap(token, async (url, options) => {
    calls.push({ url, ...options });
    if (options.method === "PUT") return new Response(status === 204 ? null : token, { status });
    return read();
  }, async () => {});
  const log = await run(() => Response.json(calls.length === 2 ? old : { ...current, lastSubmitted: new Date().toISOString() }));
  assert(calls.map((call) => call.method).join() === "PUT,GET,GET", "retry stale Google reads without resubmitting");
  assert(calls.every((call) => call.url === endpoint && !call.body && call.redirect === "error"
    && call.signal instanceof AbortSignal && call.headers.Authorization === `Bearer ${token}`), "Google API request mismatch");
  assert(log.includes("lastSubmitted=") && log.includes("web=38") && !log.includes(token), "Google receipt must identify the fresh submission safely");
  const pending = await run(() => Response.json({ path, lastSubmitted: new Date().toISOString(), isPending: true }));
  assert(pending.includes("isPending=true") && !pending.includes("web=38"), "pending submission must stay distinct from processing");
  assert(pending.includes("errors=unknown"), "do not claim zero errors when Google omitted the count");
  await rejects(submitGoogleSitemap(""), /GOOGLE_ACCESS_TOKEN/);
  await rejects(run(null, 403), { message: "Google Search Console PUT failed (HTTP 403)" });
  await rejects(run(() => new Response(token, { status: 401 })), { message: "Google Search Console GET failed (HTTP 401)" });
  await rejects(run(() => Response.json(old)), /lastSubmitted/);
  await rejects(run(() => Response.json({ ...current, path: token })), /path/);
  await rejects(run(() => Response.json({ ...current, lastSubmitted: new Date().toISOString(), errors: "1" })), /errors/);
}

async function assertIndexNowResponseHandling(expectedCanonicalCount) {
  for (const status of [200, 202]) {
    let request;
    const result = await submitIndexNow(async (url, options) => {
      request = { url, options };
      return { status, text: async () => "" };
    }, { log() {} });
    assert(result.status === status, `IndexNow should accept HTTP ${status}`);
    assert(request.url === "https://api.indexnow.org/indexnow", "IndexNow endpoint mismatch");
    assert(request.options.method === "POST", "IndexNow should use POST");
    const payload = JSON.parse(request.options.body);
    assert(payload.urlList.length === expectedCanonicalCount, `IndexNow POST payload should contain ${expectedCanonicalCount} canonical URLs`);
  }

  let rejected = false;
  try {
    await submitIndexNow(async () => ({ status: 429, text: async () => "rate limited" }), { log() {} });
  } catch (error) {
    rejected = error.message.includes("429") && error.message.includes("rate limited");
  }
  assert(rejected, "IndexNow non-success responses should reject with status and response text");

  let bodyTimedOut = false;
  try {
    await submitIndexNow(async (_url, options) => ({
      status: 200,
      text: () => new Promise((_resolve, reject) => {
        options.signal.addEventListener("abort", () => reject(new Error("response body aborted")), { once: true });
      }),
    }), { log() {} }, 10);
  } catch (error) {
    bodyTimedOut = error.message.includes("response body aborted");
  }
  assert(bodyTimedOut, "IndexNow timeout should remain active while reading the response body");
}

function assertPagesWorkflow(categories) {
  const workflow = read(".github/workflows/pages.yml");
  const [buildJob, deployJob = "", googleJob = ""] = workflow.split(/\n  (?:deploy|google-sitemap):\n/);
  assert(workflow.includes("cancel-in-progress: false"), "a later push must not interrupt a published version's Google submission");
  assert(/^  build:$/m.test(buildJob) && buildJob.includes("uses: actions/upload-pages-artifact@"), "Pages artifact upload must finish in the build job");
  assert(/^    needs: build$/m.test(deployJob), "Pages deployment must depend on the completed build job");
  const artifactStep = workflow.match(/- name: Prepare Pages artifact([\s\S]*?)(?=\n\s+- name:)/)?.[1] || "";
  assert(artifactStep, "Pages artifact preparation step is missing");
  assert(/\bcategories\b/.test(artifactStep), "Pages artifact should include categories/");
  assert(artifactStep.includes("llms.txt"), "Pages artifact should include llms.txt");
  assert(artifactStep.includes("favicon.ico"), "Pages artifact should include the browser fallback favicon");
  const proof = findIndexNowProof();
  assert(artifactStep.includes(proof.filename) || artifactStep.includes("*.txt"), `Pages artifact should include ${proof.filename}`);
  assert(/^google[0-9a-f]{16}\.html$/.test(GOOGLE_VERIFICATION_FILE), "invalid Google verification filename");
  assert(read(GOOGLE_VERIFICATION_FILE).trim() === `google-site-verification: ${GOOGLE_VERIFICATION_FILE}`,
    "Google verification file content mismatch");
  assert(artifactStep.includes(GOOGLE_VERIFICATION_FILE), "Pages artifact must include the Google verification file");
  for (const evidenceFile of expectedEvidenceFiles) {
    assert(artifactStep.includes(evidenceFile), `Pages artifact should include ${evidenceFile}`);
  }
  assert(workflow.includes("npm run check:geo"), "Pages workflow should run the GEO contract check");

  const deploymentIndex = workflow.indexOf("uses: actions/deploy-pages@");
  const indexNowNameIndex = workflow.search(/- name:.*IndexNow/i);
  assert(deploymentIndex >= 0, "Pages deployment step is missing");
  const verified = deployJob.indexOf("run: npm run check:deployed-search");
  const auth = googleJob.indexOf("uses: google-github-actions/auth@");
  const submit = googleJob.indexOf("run: node tools/submit-google-sitemap.js");
  assert(verified > deployJob.indexOf("uses: actions/deploy-pages@") && /^    needs: deploy$/m.test(googleJob)
    && auth >= 0 && submit > auth, "Google must submit the sitemap after a verified deployment");
  assert(!buildJob.includes("id-token: write") && !googleJob.includes("pages: write"),
    "build must not request OIDC tokens and Google must not deploy Pages");
  for (const setting of ["deployment: false", "name: github-pages", "id-token: write",
    "token_format: access_token", "access_token_scopes: https://www.googleapis.com/auth/webmasters",
    "create_credentials_file: false", "GOOGLE_ACCESS_TOKEN: ${{ steps.google.outputs.access_token }}"]) {
    assert(googleJob.includes(setting), `missing Google submission setting: ${setting}`);
  }
  assert(!googleJob.includes("continue-on-error: true"), "a Google submission failure must fail the job");
  assert(indexNowNameIndex > deploymentIndex, "IndexNow notification should run after Pages deployment");
  const indexNowStep = workflow.slice(indexNowNameIndex).split(/\n\s+- name:/, 1)[0];
  assert(indexNowStep.includes("continue-on-error: true"), "IndexNow submission failure must not fail the deployed Pages job");
  assert(/timeout-minutes:\s*1\b/.test(indexNowStep), "IndexNow workflow step should have a one-minute hard timeout");
  assert(indexNowStep.includes(indexNowTool), `IndexNow workflow step should call ${indexNowTool}`);

  const urls = expectedUrls(categories);
  assert(urls.length === categories.length + 1, "public artifact contract should include one homepage plus every category page");
}

async function main() {
  const { categories, products } = readDashboardProducts(root);
  const meta = parseMeta();
  assert(categories.length === EXPECTED_CATEGORY_COUNT, `GEO contract expects ${EXPECTED_CATEGORY_COUNT} categories, got ${categories.length}`);
  assert(products.length === EXPECTED_PRODUCT_COUNT, `GEO contract expects ${EXPECTED_PRODUCT_COUNT} products, got ${products.length}`);

  check("price summaries exclude non-comparable offers and split types", assertPriceSummary);
  check("central GEO copy and evidence resource contract is complete", () => assertGeoConfigContract(categories, products));
  check("category guides and serializer escaping are complete", () => assertGuideAndEscapingContracts(categories, products, meta));
  check("category generator detects committed-output drift", () => assertGeneratorDriftContract(categories));
  check(`generated output is exactly ${categories.length} category pages`, () => assertGeneratedPageSet(categories));
  check("category pages expose unique, source-backed, static GEO content", () => assertCategoryPageContracts(categories, products, meta));
  check("homepage exposes static recommendations, trust signals, category links, and JSON-LD graph", () => assertHomepageGeoContract(categories, products));
  check("category lastmod follows substantive changes", assertCategoryDates);
  await checkAsync("deployment checks reject blocked, stale or unavailable pages", assertLiveChecks);
  check("robots, sitemap, and llms discovery files match the catalog", () => assertDiscoveryFiles(categories, meta));
  check("IndexNow proof and dry-run payload cover all canonical URLs", () => assertIndexNowContract(categories));
  await checkAsync("Google sitemap submission requires a fresh Search Console receipt", assertGoogleSitemapSubmission);
  await checkAsync(
    "IndexNow accepts 200/202 and rejects other responses",
    () => assertIndexNowResponseHandling(expectedUrls(categories).length),
  );
  check("Pages artifact, IndexNow and Google sitemap workflow are complete", () => assertPagesWorkflow(categories));

  if (failures.length) {
    console.error(`\nGEO contract check failed (${failures.length}):`);
    failures.forEach((failure) => console.error(`- ${failure}`));
    process.exitCode = 1;
  } else {
    console.log("GEO contract check passed");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
