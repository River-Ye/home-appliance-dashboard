const fs = require("fs");
const path = require("path");
const { readDashboardProducts } = require("./read-dashboard-products");
const { DIMENSION_CATEGORY_COUNTS, WEIGHT_CATEGORY_COUNTS } = require("./dashboard-contract");
const { renderMaintenanceSummary, replaceMarkerBlock, updateIndexMetadata } = require("./update-maintenance-metadata");
const { ADDED_PRODUCTS_SCOPE, loadIncrementalBaseline } = require("./incremental-catalog-audit");
const {
  SITE_URL,
  SITE_NAME,
  REPO_URL,
  EDITORIAL_TEAM,
  HOME_PAGE_TITLE,
  HOME_H1,
  AI_DISCLOSURE,
  homePageDescription,
} = require("./geo-config");

const root = path.resolve(__dirname, "..");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function assertFileExists(file) {
  assert(fs.existsSync(path.join(root, file)), `${file} is missing`);
}

function attributeValue(markup, name) {
  return markup.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1] || "";
}

function main() {
  const siteUrl = SITE_URL;
  const oldSiteUrl = "https://river-ye.github.io/home-appliance-dashboard/";
  const repoUrl = REPO_URL;
  const privacyUrl = "https://riverye.com/privacy.html";
  const publisherId = "ca-pub-4799252410303973";
  const adsLoaderBaseUrl = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=";
  const { categories, exchange, products } = readDashboardProducts(root);
  const seoTitle = HOME_PAGE_TITLE;
  const seoDescription = homePageDescription(categories.length, products.length);
  const config = read("assets/js/config.js");
  const index = read("index.html");
  const readme = read("README.md");
  const agents = read("AGENTS.md");
  const repoSkill = read(".agents/skills/home-appliance-dashboard/SKILL.md");
  assert(readme.includes("螢幕燈精選 20 款桌機掛燈"), "README monitor-light scope is missing");
  assert(agents.includes("### 螢幕燈"), "AGENTS monitor-light scope is missing");
  assert(repoSkill.includes("added_products_only"), "repo skill incremental maintenance scope is missing");
  for (const phrase of ["variantFamily", "6／12／12", "滑鼠 / 鍵盤 / 滑鼠墊"]) {
    assert(agents.includes(phrase), `AGENTS peripheral contract missing: ${phrase}`);
  }
  assert(repoSkill.includes("PERIPHERAL_SPEC_PREFIXES"), "repo skill peripheral specification contract missing");
  for (const phrase of ["variantFamily", "6／12／12", "床包 / 棉被 / 枕頭"]) {
    assert(agents.includes(phrase), `AGENTS bedding contract missing: ${phrase}`);
  }
  assert(repoSkill.includes("BEDDING_SPEC_PREFIXES"), "repo skill bedding specification contract missing");
  const packageJson = JSON.parse(read("package.json"));
  const skillPath = ".agents/skills/appliance-semantic-index/SKILL.md";
  assertFileExists(skillPath);
  assert(agents.includes(skillPath) && repoSkill.includes("appliance-semantic-index"),
    "Catalog maintenance must reference the semantic index skill");
  const indexSkill = read(skillPath);
  for (const field of ["descriptionSources", "reviewEvidence", "descriptionReviews"]) {
    assert(indexSkill.includes(field), "Daily product introduction instructions missing " + field);
  }
  // Keep this check outside the advisor suite so removing that suite is visible in CI.
  for (const [script, command] of [
    ["check", "npm run check:logic"],
    ["check", "npm run check:data"],
    ["check:data", "node tools/verify-data.js"],
    ["check:logic", "npm run check:advisor"],
    ["check:advisor", "npm run check:advisor:incremental"],
    ["check:advisor:incremental", "node --test tools/test-advisor-incremental.js"],
  ]) {
    assert(packageJson.scripts[script]?.split("&&").some(step => step.trim() === command),
      `npm run ${script} must run ${command} for daily semantic index verification`);
  }
  const maintenance = read(".github/workflows/catalog-maintenance-runner.yml");
  assert(/^[ \t]*npm run sync:maintenance-metadata[ \t]*\r?\n[ \t]+npm run generate:categories[ \t]*$/m.test(maintenance),
    "Finalized catalog maintenance must refresh advisor vectors after syncing metadata");
  assertFileExists("CNAME");
  assertFileExists("robots.txt");
  assertFileExists("sitemap.xml");
  assertFileExists("social-preview.png");
  assertFileExists("favicon.ico");
  const favicon = fs.readFileSync(path.join(root, "favicon.ico"));
  assert(
    favicon.length > 4 && favicon.subarray(0, 4).equals(Buffer.from([0x00, 0x00, 0x01, 0x00])),
    "favicon.ico should be a valid ICO resource",
  );
  assertFileExists("assets/js/ads.js");
  assertFileExists("assets/css/app.css");
  const cname = read("CNAME");
  const robots = read("robots.txt");
  const sitemap = read("sitemap.xml");
  const adsScript = read("assets/js/ads.js");
  const publicJavaScript = fs.readdirSync(path.join(root, "assets/js"))
    .filter((file) => file.endsWith(".js"))
    .map((file) => read(`assets/js/${file}`))
    .join("\n");
  const pagesWorkflow = read(".github/workflows/pages.yml");
  const metaMatch = config.match(/const meta = ({[\s\S]*?});/);
  assert(metaMatch, "config meta block is missing");

  const meta = Function(`return ${metaMatch[1]}`)();
  assert(meta.expectedCategoryCount === categories.length, "meta expectedCategoryCount mismatch");
  assert(meta.expectedProductCount === products.length, "meta expectedProductCount mismatch");
  const maintenanceReport = JSON.parse(read("catalog_maintenance_latest.json"));
  const baselineReport = maintenanceReport.auditScope === ADDED_PRODUCTS_SCOPE
    ? loadIncrementalBaseline(root, maintenanceReport.baselineRef).report
    : null;
  const maintenanceSummary = renderMaintenanceSummary(maintenanceReport, baselineReport);
  assert(updateIndexMetadata(index, meta, maintenanceReport) === index, "homepage audit scope or metadata is stale");

  for (const file of ["README.md", "AGENTS.md"]) {
    const text = file === "README.md" ? readme : agents;
    assert(text.includes(`共 ${meta.expectedCategoryCount} 類`), `${file} category count is stale`);
    assert(text.includes(`${meta.expectedProductCount} 筆`), `${file} product count is stale`);
    assert(text.includes(meta.dataDate), `${file} data date is stale`);
    assert(text.includes(exchange.date), `${file} exchange date is stale`);
    assert(replaceMarkerBlock(text, "catalog-maintenance-summary", maintenanceSummary) === text, `${file} maintenance summary does not match its audit scope and baseline`);
  }

  assert(
    readme.includes(`- 共 ${categories.length} 類商品，每種商品至少 20 個，共 ${products.length} 筆。`),
    "README catalog scale line is stale",
  );
  assert(
    readme.includes(`不為 ${products.length} 筆商品建立重複、薄內容的獨立頁面。`),
    "README thin-page policy product count is stale",
  );
  assert(
    readme.includes(`檢查 ${categories.length} 類、${products.length} 筆、必要欄位`),
    "README check:data contract count is stale",
  );
  assert(readme.includes(`${DIMENSION_CATEGORY_COUNTS.size} 類尺寸與 ${WEIGHT_CATEGORY_COUNTS.size} 類新增重量規格／證據對齊`), "README dimension/weight coverage is stale");
  assert(index.includes("家電尺寸／重量查核證據"), "homepage dimension/weight evidence label is stale");
  assert(
    agents.includes(`\`dimension_research.json\` 同步保存 ${DIMENSION_CATEGORY_COUNTS.size} 類商品的機身／組件尺寸證據`),
    "AGENTS dimension evidence coverage is stale",
  );
  assert(agents.includes("主機、重低音與後環繞需依官方明確資料分列"), "AGENTS soundbar component rule is missing");
  assert(
    agents.includes(`不建立 ${products.length} 個重複商品事實的薄內容頁。`),
    "AGENTS thin-page policy product count is stale",
  );
  assert(
    agents.includes(`- 共 ${categories.length} 類、${products.length} 筆商品。`),
    "AGENTS catalog scale line is stale",
  );

  const documentedCategoryCounts = [
    ["tv", "電視"],
    ["soundbar", "Soundbar"],
    ["robot", "掃拖機器人"],
    ["wifi", "無線路由器"],
    ["network-switch", "網路交換器"],
    ["monitor", "電腦螢幕"],
    ["monitor-light", "螢幕燈"],
    ["monitorarm", "懸臂支架"],
    ["mouse", "滑鼠"],
    ["keyboard", "鍵盤"],
    ["mousepad", "滑鼠墊"],
    ["smartlock", "電子鎖"],
    ["cookware", "鍋具"],
    ["knife", "刀具"],
    ["coffee", "咖啡機"],
    ["waterdispenser", "櫥下飲水機"],
    ["dishwasher", "洗碗機"],
    ["refrigerator", "冰箱"],
    ["washer", "洗衣機"],
    ["dryer", "烘衣機"],
    ["washerdryer", "洗烘衣機(多功能型)"],
    ["garmentcare", "電子衣櫥（衣物護理機）"],
    ["purifier", "空氣清淨機"],
    ["fan", "電風扇"],
    ["circulator", "循環扇"],
    ["aircon", "冷氣"],
    ["waterheater", "熱水器"],
  ];
  for (const [categoryId, label] of documentedCategoryCounts) {
    const count = products.filter((product) => product.category === categoryId).length;
    assert(agents.includes(`\`${label}\`：${count} 筆`), `AGENTS ${label} count is stale`);
  }

  assert(
    readme.includes(`整理 ${meta.dataDate} 查核的家電推薦清單`),
    "README overview data date is stale",
  );
  assert(index.includes(`id="dataDate">${meta.dataDate}</strong>`), "index data date fallback is stale");
  assert(index.includes(`資料更新日為 ${meta.dataDate}。`), "index footer data date is stale");
  assert(index.includes(`id="exchangeSummary">${meta.exchangeSummary}</span>`), "index exchange fallback is stale");
  assert(
    index.includes(`由 AI 協作整理 ${categories.length} 類、${products.length} 款可信新品，快速比較價格、規格、入手時機與同型號負評。`),
    "index visible catalog summary count is stale",
  );
  assert(index.includes(`正在載入 ${categories.length} 類商品資料。`), "index loading status category count is stale");
  assert(index.includes(`${categories.length} 類快速答案`), "index quick-answer category count is stale");
  assert(index.includes(`${categories.length} 類可獨立閱讀指南`), "index category-guide count is stale");
  assert(!index.includes("<script src=\"./products/"), "index should not list product scripts manually");
  assert(index.includes("assets/js/product-loader.js"), "index should load product-loader.js");
  const homepageStylesheets = [...index.matchAll(/<link rel="stylesheet" href="\.\/assets\/css\/([^?\"]+)\?v=[^\"]+">/g)]
    .map((match) => match[1]);
  assert(JSON.stringify(homepageStylesheets) === JSON.stringify(["app.css"]), "index should load only the generated app.css homepage bundle");
  assert(packageJson.scripts?.["check:quality"] === "node tools/check-quality.js", "package scripts should expose the Lighthouse quality gate");
  assert(readme.includes(siteUrl), "README should link to the canonical custom domain");
  assert(!readme.includes(oldSiteUrl), "README should not retain the old public Pages URL");
  assert(cname.trim() === "appliance.riverye.com", "CNAME should contain only the custom hostname");

  for (const snippet of [
    `<title>${seoTitle}</title>`,
    `<meta name="description" content="${seoDescription}">`,
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    `<link rel="canonical" href="${siteUrl}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="zh_TW">',
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:title" content="${seoTitle}">`,
    `<meta property="og:description" content="${seoDescription}">`,
    `<meta property="og:url" content="${siteUrl}">`,
    `<meta property="og:image" content="${siteUrl}social-preview.png">`,
    '<meta property="og:image:type" content="image/png">',
    '<meta property="og:image:width" content="1730">',
    '<meta property="og:image:height" content="909">',
    `<meta property="og:image:alt" content="${SITE_NAME}：家電與比較表插圖">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${seoTitle}">`,
    `<meta name="twitter:description" content="${seoDescription}">`,
    `<meta name="twitter:image" content="${siteUrl}social-preview.png">`,
    `<meta name="twitter:image:alt" content="${SITE_NAME}：家電與比較表插圖">`,
    `<h1>${HOME_H1}</h1>`,
    AI_DISCLOSURE,
    `<meta name="google-adsense-account" content="${publisherId}">`,
    '<p class="project-source">專案原始碼：',
    `<a href="${repoUrl}" target="_blank" rel="noopener noreferrer">GitHub Repo</a>`,
    `<a href="${privacyUrl}">隱私權政策</a>`,
  ]) {
    assert(index.includes(snippet), `index SEO contract is missing: ${snippet}`);
  }

  const localAdsScripts = [...index.matchAll(/<script\b[^>]*src="\.\/assets\/js\/ads\.js\?v=[^"]+"[^>]*><\/script>/g)];
  assert(localAdsScripts.length === 1, "index should load assets/js/ads.js exactly once");
  assert(!index.includes("pagead2.googlesyndication.com"), "index should not load AdSense directly outside the production hostname gate");
  assert(adsScript.split(adsLoaderBaseUrl).length - 1 === 1, "ads.js should contain the official AdSense loader base URL exactly once");
  assert(adsScript.split(publisherId).length - 1 === 1, "ads.js should define the publisher ID exactly once");

  const adUnits = [...index.matchAll(/<ins\b[^>]*class="adsbygoogle"[^>]*>/g)].map((match) => match[0]);
  assert(adUnits.length === 2, `index should contain exactly two manual AdSense units, got ${adUnits.length}`);
  const adSlots = adUnits.map((unit, index) => {
    assert(attributeValue(unit, "data-ad-client") === publisherId, `ad unit ${index + 1} publisher mismatch`);
    assert(attributeValue(unit, "data-ad-format") === "auto", `ad unit ${index + 1} should use auto format`);
    assert(attributeValue(unit, "data-full-width-responsive") === "true", `ad unit ${index + 1} should be responsive`);
    const slot = attributeValue(unit, "data-ad-slot");
    assert(/^\d+$/.test(slot), `ad unit ${index + 1} should use a numeric AdSense slot ID`);
    return slot;
  });
  assert(new Set(adSlots).size === 2, "manual AdSense units should use two unique slot IDs");

  const topPicksIndex = index.indexOf('id="topPicks"');
  const afterPicksAdIndex = index.indexOf('id="ad-after-picks"');
  const resultToolbarIndex = index.indexOf('class="result-toolbar"');
  assert(topPicksIndex < afterPicksAdIndex && afterPicksAdIndex < resultToolbarIndex, "after-picks ad should sit between top picks and the result toolbar");
  const comparePanelIndex = index.indexOf('id="comparePanel"');
  const beforeFooterAdIndex = index.indexOf('id="ad-before-footer"');
  const mainEndIndex = index.indexOf("</main>");
  assert(comparePanelIndex < beforeFooterAdIndex && beforeFooterAdIndex < mainEndIndex, "before-footer ad should sit after comparison and inside main");

  const structuredDataMatch = index.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
  assert(structuredDataMatch, "index WebSite structured data is missing");
  const structuredData = JSON.parse(structuredDataMatch[1]);
  assert(structuredData["@context"] === "https://schema.org", "structured data context mismatch");
  assert(Array.isArray(structuredData["@graph"]), "structured data should use an @graph");
  const graph = structuredData["@graph"];
  const typeNode = (type) => graph.find((node) => {
    const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
    return types.includes(type);
  });
  const website = typeNode("WebSite");
  const webpage = typeNode("WebPage");
  const organization = typeNode("Organization");
  const categoryList = typeNode("ItemList");
  assert(website?.name === SITE_NAME, "structured data WebSite name mismatch");
  assert(website?.url === siteUrl, "structured data WebSite URL mismatch");
  assert(website?.description === seoDescription, "structured data WebSite description mismatch");
  assert(website?.inLanguage === "zh-Hant-TW", "structured data WebSite language mismatch");
  assert(webpage?.url === siteUrl && webpage?.dateModified === meta.dataDate, "structured data WebPage freshness mismatch");
  assert(webpage?.name === HOME_PAGE_TITLE, "structured data WebPage title mismatch");
  assert(webpage?.description === seoDescription, "structured data WebPage description mismatch");
  assert(organization?.name === EDITORIAL_TEAM, "structured data editorial team mismatch");
  assert(organization?.description === AI_DISCLOSURE, "structured data should use the visible AI disclosure copy");
  assert(Array.isArray(organization?.sameAs) && organization.sameAs.includes(repoUrl), "structured data GitHub sameAs is missing");
  assert(categoryList?.itemListElement?.length === categories.length, "structured data category ItemList mismatch");

  assert(robots.includes("User-agent: *"), "robots.txt should address all crawlers");
  assert(robots.includes("Allow: /"), "robots.txt should allow crawling");
  assert(!/^Disallow:\s*\/$/m.test(robots), "robots.txt should not block the entire site");
  assert(robots.includes(`Sitemap: ${siteUrl}sitemap.xml`), "robots.txt sitemap URL mismatch");
  assert(sitemap.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'), "sitemap namespace mismatch");
  const sitemapLocations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expectedSitemapLocations = [
    siteUrl,
    ...categories.map((category) => `${siteUrl}categories/${category.id}/`),
  ];
  assert(JSON.stringify(sitemapLocations) === JSON.stringify(expectedSitemapLocations), "sitemap canonical URL set mismatch");
  const sitemapLastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((match) => match[1]);
  assert(sitemapLastmods.length === expectedSitemapLocations.length, "sitemap should include one lastmod per canonical URL");
  assert(sitemapLastmods[0] === meta.dataDate && sitemapLastmods.every((value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && value <= meta.dataDate),
    "sitemap dates must not exceed the homepage data date");
  const artifactStepMatch = pagesWorkflow.match(/- name: Prepare Pages artifact([\s\S]*?)(?=\n\s+- name:)/);
  assert(artifactStepMatch, "Pages artifact preparation step is missing");
  assert(pagesWorkflow.includes("npm run check:quality"), "Pages workflow should run the Lighthouse quality gate");
  assert(artifactStepMatch[1].includes("robots.txt"), "Pages artifact should include robots.txt");
  assert(artifactStepMatch[1].includes("sitemap.xml"), "Pages artifact should include sitemap.xml");
  assert(artifactStepMatch[1].includes("social-preview.png"), "Pages artifact should include the social preview image");
  assert(artifactStepMatch[1].includes("favicon.ico"), "Pages artifact should include the browser fallback favicon");
  assert(artifactStepMatch[1].includes("CNAME"), "Pages artifact should include CNAME");
  assert(artifactStepMatch[1].includes("categories"), "Pages artifact should include generated category pages");
  assert(artifactStepMatch[1].includes("llms.txt"), "Pages artifact should include llms.txt");
  for (const evidenceFile of [
    "release_date_research.json",
    "historical_price_research.json",
    "dimension_research.json",
    "product_issue_research.json",
    "product_issue_report_evidence.json",
    "product_issue_review_manifest.json",
  ]) {
    assert(artifactStepMatch[1].includes(evidenceFile), `Pages artifact should include ${evidenceFile}`);
  }

  const cacheVersions = [...index.matchAll(/\?v=([^"']+)/g)].map((match) => match[1]);
  assert(cacheVersions.length > 0, "index should include cache-busting query strings");
  assert(cacheVersions.every((version) => version === meta.cacheVersion), "index cache versions should match config meta");

  assert(!agents.includes("outputs/products/*.js"), "AGENTS should reference products/*.js, not outputs/products/*.js");
  for (const [name, text] of [["AGENTS.md", agents], ["repo-local skill", repoSkill]]) {
    assert(text.includes("只允許本次核准的 Google AdSense 手動廣告與 Google CMP"), `${name} should document the approved AdSense and CMP exception`);
    assert(text.includes("`https://appliance.riverye.com/` 必須維持 AdSense 全站 Auto ads page exclusion"), `${name} should preserve the custom-domain Auto ads exclusion rule`);
    assert(text.includes("禁止加入 Google Analytics、Google Ads 轉換追蹤或其他未授權追蹤"), `${name} should keep unauthorized tracking prohibited`);
  }

  const publicTrackingSurface = `${index}\n${publicJavaScript}`;
  for (const [pattern, label] of [
    [/google-analytics\.com/i, "Google Analytics loader"],
    [/googletagmanager\.com/i, "Google Tag Manager loader"],
    [/\bgtag\s*\(/i, "gtag tracking call"],
    [/googleadservices\.com\/pagead\/conversion/i, "Google Ads conversion endpoint"],
    [/\bAW-\d{5,}\b/, "Google Ads conversion ID"],
  ]) {
    assert(!pattern.test(publicTrackingSurface), `public app should not include ${label}`);
  }

  console.log("docs check passed");
}

try {
  main();
} catch (error) {
  console.error(error);
  process.exit(1);
}
