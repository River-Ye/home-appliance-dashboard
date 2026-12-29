const path = require("path");
const os = require("os");
const {
  EXPECTED_CATEGORY_COUNT,
  EXPECTED_PRODUCT_COUNT,
  EXPECTED_CATEGORY_PRODUCT_COUNTS,
  CATEGORY_TEXT_MATCH_COUNTS,
  COFFEE_TYPE_COUNTS,
  PERIPHERAL_TYPES,
  BEDDING_TYPES,
  GARMENTCARE_CHANNEL_COUNTS,
} = require("./dashboard-contract");
const { readDashboardProducts } = require("./read-dashboard-products");
const { attachRuntimeIssueCollector: collectRuntimeIssues } = require("./ui-runtime-issues");
const {
  waitForImages,
  visibleText,
  waitForProductCards,
  loadAllVisibleProducts,
  assertProductImagesStayInsideWrap,
  assertHistoricalLowLayout,
  assertHistoricalLowCompareLayout,
  assertIssueResearchCards,
  assertIssueResearchCompareRow,
  assertSingleCompareFitsViewport,
  assertProductDetailsDisclosure,
  assertMobileDockClearance,
  assertMobileFloatingControlsDoNotOverlap,
  assertAccessibleStructure,
  assertOptimizationContracts,
  assertProjectSourceLink,
  assertManualAdPlacements,
  assertPremiumBadgeContrast,
  assertCompareRowHeaders,
  assertNoHorizontalOverflow,
  resetFilters,
  selectComboboxOption,
} = require("./dashboard-ui-assertions");

const EXPECTED_CATEGORY_COUNT_TEXT = String(EXPECTED_CATEGORY_COUNT);
const EXPECTED_PRODUCT_COUNT_TEXT = String(EXPECTED_PRODUCT_COUNT);
const fileUrl = `file://${path.resolve(__dirname, "../index.html")}`;
const firstPartyPrefix = fileUrl.replace(/index\.html$/, "");
const screenshotDir = process.env.DASHBOARD_SCREENSHOT_DIR || os.tmpdir();
const DASHBOARD_PRODUCTS = readDashboardProducts(path.resolve(__dirname, "..")).products;
const EXPECTED_POIEMA_COUNT = DASHBOARD_PRODUCTS
  .filter((product) => JSON.stringify(product).toUpperCase().includes("POIEMA")).length;
const EXPECTED_PURIFIER_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("purifier");
const EXPECTED_SOUNDBAR_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("soundbar");
const EXPECTED_COOKWARE_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("cookware");
const EXPECTED_STANDING_DESK_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("standingdesk");
const EXPECTED_CHAIR_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("chair");
const EXPECTED_MONITOR_ARM_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("monitorarm");
const EXPECTED_FAN_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("fan");
const EXPECTED_ROBOT_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("robot");
const EXPECTED_SMARTLOCK_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("smartlock");
const EXPECTED_WIFI_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("wifi");
const EXPECTED_NETWORK_SWITCH_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("network-switch");
const EXPECTED_KNIFE_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("knife");
const EXPECTED_WATER_DISPENSER_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("waterdispenser");
const EXPECTED_DISHWASHER_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("dishwasher");
const EXPECTED_MONITOR_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("monitor");
const EXPECTED_TV_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("tv");
const EXPECTED_BIDET_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("bidet");
const EXPECTED_COFFEE_COUNT = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("coffee");
const EXPECTED_AIRCON_HEAT_COOL_COUNT = DASHBOARD_PRODUCTS
  .filter((product) => product.category === "aircon" && product.type === "heat_cool").length;
const OFFICIAL_SUGGESTED_PRODUCT = DASHBOARD_PRODUCTS.find((product) => (
  ["aircon", "waterheater"].includes(product.category)
    && product.price?.basis === "official_suggested"
));
const COFFEE_PRODUCTS = DASHBOARD_PRODUCTS.filter((product) => product.category === "coffee");
const COFFEE_BRANDS = [...new Set(COFFEE_PRODUCTS.map((product) => product.brand))].sort();
const COFFEE_TOP_PICK = COFFEE_PRODUCTS.find((product) => product.topPick);
const NETWORK_SWITCH_PRODUCTS = DASHBOARD_PRODUCTS.filter((product) => product.category === "network-switch");
const NETWORK_SWITCH_TOP_PICK = NETWORK_SWITCH_PRODUCTS.find((product) => product.topPick);
const EXPECTED_NETWORK_SWITCH_1G_COUNT = NETWORK_SWITCH_PRODUCTS.filter((product) => product.type === "1g").length;
const EXPECTED_NETWORK_SWITCH_25G_COUNT = NETWORK_SWITCH_PRODUCTS.filter((product) => product.type === "2_5g").length;
const EXPECTED_NETWORK_SWITCH_10G_COUNT = NETWORK_SWITCH_PRODUCTS.filter((product) => product.type === "10g").length;

async function removeOnlyComparison(page) {
  const button = page.locator("#compareTable [data-compare-remove]");
  // Keep the click clear of the sticky filters and fixed comparison tray.
  await button.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }));
  await button.click();
  await page.waitForFunction(() => document.querySelector("#compareCount")?.textContent?.trim() === "0");
}

function attachRuntimeIssueCollector(page) {
  page.__dashboardRuntime = collectRuntimeIssues(page, { firstPartyPrefix, consoleTypes: ["error", "warning"] });
}

function runtimeSnapshot(page, name) {
  const runtime = page.__dashboardRuntime.snapshot();
  if (runtime.externalImageFailures.length) {
    console.log(`${name}: external image request failures ${JSON.stringify(runtime.externalImageFailures)}`);
  }
  return runtime;
}

function assertNoRuntimeIssues(page, name) {
  const { issues, adRequests } = runtimeSnapshot(page, name);
  if (issues.length) throw new Error(`${name}: runtime errors ${JSON.stringify(issues.slice(0, 10))}`);
  if (adRequests.length) throw new Error(`${name}: local UI unexpectedly requested ad services ${JSON.stringify(adRequests.slice(0, 5))}`);
}

async function waitForVisibleCount(page, expectedCount) {
  await page.waitForFunction((expectedText) => {
    return document.querySelector("#visibleCount")?.textContent?.trim() === expectedText;
  }, String(expectedCount));
}

async function runProductLoadSchedulingJourney(browser) {
  const name = "dashboard-product-loader";
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  attachRuntimeIssueCollector(page);
  try {
    await page.addInitScript(() => {
      window.__productLoadProbe = [];
      document.addEventListener("DOMContentLoaded", () => {
        window.__staticPicks = Array.from(document.querySelectorAll("#topPicks a.pick-card"));
      }, { once: true });
      window.__executingScheduledTask = false;
      window.__productRenderAfterLoadTask = null;
      const originalSetTimeout = window.setTimeout.bind(window);
      window.setTimeout = (callback, delay, ...args) => originalSetTimeout(() => {
        const previousScheduledTaskState = window.__executingScheduledTask;
        window.__executingScheduledTask = true;
        try {
          callback(...args);
        } finally {
          window.__executingScheduledTask = previousScheduledTaskState;
        }
      }, delay);
      const innerHtmlDescriptor = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
      Object.defineProperty(Element.prototype, "innerHTML", {
        configurable: innerHtmlDescriptor.configurable,
        enumerable: innerHtmlDescriptor.enumerable,
        get: innerHtmlDescriptor.get,
        set(value) {
          if (this.id === "productGrid" && typeof value === "string" && value.includes("product-card")) {
            window.__productRenderAfterLoadTask = window.__executingScheduledTask;
          }
          innerHtmlDescriptor.set.call(this, value);
        },
      });
      const originalAppend = HTMLHeadElement.prototype.append;
      HTMLHeadElement.prototype.append = function appendWithProductLoadProbe(...nodes) {
        nodes.forEach((node) => {
          if (!(node instanceof HTMLScriptElement) || !node.src.includes("/products/")) return;

          const record = {
            src: node.src,
            appendedAt: performance.now(),
            loadedAt: null,
            errorAt: null,
          };
          window.__productLoadProbe.push(record);
          node.addEventListener("load", () => {
            record.loadedAt = performance.now();
          }, { once: true });
          node.addEventListener("error", () => {
            record.errorAt = performance.now();
          }, { once: true });
        });
        return originalAppend.apply(this, nodes);
      };
    });

    await page.goto(fileUrl, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".product-card");
    await waitForProductCards(page, 12);

    const records = await page.evaluate(() => window.__productLoadProbe.map((record) => ({ ...record })));
    if (records.length !== EXPECTED_CATEGORY_COUNT) {
      throw new Error(`${name}: expected ${EXPECTED_CATEGORY_COUNT} product scripts, got ${records.length}`);
    }
    if (records.some((record) => record.errorAt !== null)) {
      throw new Error(`${name}: one or more product scripts failed to load`);
    }
    if (records.some((record) => record.loadedAt === null)) {
      throw new Error(`${name}: app initialized before every product script finished`);
    }
    const renderedAfterLoadTask = await page.evaluate(() => window.__productRenderAfterLoadTask);
    if (renderedAfterLoadTask !== true) {
      throw new Error(`${name}: app initialization should start in a new task after product scripts load`);
    }

    const lastAppend = Math.max(...records.map((record) => record.appendedAt));
    const firstLoad = Math.min(...records.map((record) => record.loadedAt));
    if (lastAppend > firstLoad) {
      throw new Error(`${name}: product scripts were still being appended after the first script loaded`);
    }

    const total = await visibleText(page, "#productCount");
    if (total.trim() !== EXPECTED_PRODUCT_COUNT_TEXT) {
      throw new Error(`${name}: expected ${EXPECTED_PRODUCT_COUNT_TEXT} products, got ${total}`);
    }
    const categoryTotal = await visibleText(page, "#categoryCount");
    if (categoryTotal.trim() !== EXPECTED_CATEGORY_COUNT_TEXT) {
      throw new Error(`${name}: expected ${EXPECTED_CATEGORY_COUNT_TEXT} categories, got ${categoryTotal}`);
    }
    const topPickCount = await page.locator("#topPicks .pick-card").count();
    if (topPickCount !== EXPECTED_CATEGORY_COUNT) {
      throw new Error(`${name}: expected ${EXPECTED_CATEGORY_COUNT} top picks, got ${topPickCount}`);
    }
    const preserved = await page.locator("#topPicks a.pick-card").evaluateAll(links =>
      links.every((link, index) => link === window.__staticPicks[index]));
    if (!preserved) throw new Error(`${name}: initial render replaced existing top picks`);
    const renderedPicks = await page.locator("#topPicks a.pick-card").evaluateAll((links) =>
      links.map((link) => [link.dataset.focusProduct, link.getAttribute("href")]));
    if (renderedPicks.length !== EXPECTED_CATEGORY_COUNT || renderedPicks.some(([id, href]) =>
      !href.startsWith("./categories/") || !href.endsWith(`/#catalog-product-${id}`))) {
      throw new Error(`${name}: product initialization must preserve the category guide links`);
    }
    await page.locator('.ai-disclosure a[href="#categoryGuides"]').click();
    await page.waitForFunction(() => {
      const heading = document.querySelector("#categoryGuideHeading").getBoundingClientRect();
      return location.hash === "#categoryGuides" && heading.top >= 0 && heading.bottom <= innerHeight;
    }, undefined, { timeout: 5000 });
    if (await page.locator(".product-card").count() !== 12
      || await page.locator('#categoryGuides a[href^="./categories/"]').count() !== EXPECTED_CATEGORY_COUNT) {
      throw new Error(`${name}: jumping to the guides should preserve the initial product count and all directory links`);
    }
    assertNoRuntimeIssues(page, name);
  } finally {
    await page.close();
  }
}

async function runDelayedInitializationCategoryJourney(browser) {
  const name = "dashboard-delayed-category-initialization";
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  attachRuntimeIssueCollector(page);
  try {
    await page.addInitScript(() => {
      const originalAppend = HTMLHeadElement.prototype.append;
      HTMLHeadElement.prototype.append = function appendAfterDelay(...nodes) {
        const includesProductScript = nodes.some((node) => (
          node instanceof HTMLScriptElement && node.src.includes("/products/")
        ));
        if (!includesProductScript) {
          return originalAppend.apply(this, nodes);
        }
        const head = this;
        window.setTimeout(() => originalAppend.apply(head, nodes), 700);
        return undefined;
      };
    });

    await page.goto(`${fileUrl}#category=bidet`, { waitUntil: "domcontentloaded" });
    if (await page.locator(".product-card").count()) {
      throw new Error(`${name}: product loading was not delayed before the early anchor click`);
    }
    await page.locator('.ai-disclosure a[href="#researchMethod"]').click();
    await page.waitForSelector(".product-card");
    await page.waitForFunction(() => document.querySelector("#categoryInput")?.value === "免治馬桶");
    await waitForVisibleCount(page, EXPECTED_BIDET_COUNT);
    if (!page.url().includes("?category=bidet#researchMethod")) {
      throw new Error(`${name}: early anchor click discarded the bootstrapped category`);
    }
    assertNoRuntimeIssues(page, name);
  } finally {
    await page.close();
  }
}

async function runCoffeeFragmentJourney(browser) {
  const name = "dashboard-coffee-fragment";
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  attachRuntimeIssueCollector(page);
  try {
    await page.goto(`${fileUrl}#category=coffee`, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".product-card");
    await page.waitForFunction(() => document.querySelector("#categoryInput")?.value === "咖啡機");
    await waitForVisibleCount(page, EXPECTED_COFFEE_COUNT);
    if (!page.url().endsWith("#category=coffee")) {
      throw new Error(`${name}: initial coffee category fragment was not preserved`);
    }
    if (await page.locator('.product-card[data-product-id^="coffee-"]').count() !== 12) {
      throw new Error(`${name}: coffee fragment must start with the 12-card lazy-loading batch`);
    }
    await page.goto(`${fileUrl}#category=bidet`);
    await page.waitForFunction(() => document.querySelector("#categoryInput").value === "免治馬桶");
    await page.fill("#searchInput", "TOTO");
    await page.goBack();
    await waitForVisibleCount(page, EXPECTED_COFFEE_COUNT);
    if (!page.url().endsWith("#category=coffee") || await page.locator("#categoryInput").inputValue() !== "咖啡機") {
      throw new Error(`${name}: back navigation must restore the category from the new fragment`);
    }
    await page.goForward();
    await page.waitForFunction(() => document.querySelector("#categoryInput").value === "免治馬桶"
      && document.querySelector("#searchInput").value === "TOTO");
    assertNoRuntimeIssues(page, name);
  } finally {
    await page.close();
  }
}

async function runInitializationFailureJourney(browser) {
  const name = "dashboard-initialization-failure";
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  attachRuntimeIssueCollector(page);
  try {
    await page.addInitScript(() => {
      window.__forcedInitializationErrorObserved = false;
      window.addEventListener("error", () => {
        window.__forcedInitializationErrorObserved = true;
      });
      const innerHtmlDescriptor = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
      Object.defineProperty(Element.prototype, "innerHTML", {
        configurable: innerHtmlDescriptor.configurable,
        enumerable: innerHtmlDescriptor.enumerable,
        get: innerHtmlDescriptor.get,
        set(value) {
          if (this.id === "productGrid" && typeof value === "string" && value.includes("product-card")) {
            throw new Error("forced initialization failure");
          }
          innerHtmlDescriptor.set.call(this, value);
        },
      });
    });

    await page.goto(fileUrl, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => (
      document.querySelector("#productGrid")?.textContent?.includes("商品資料載入失敗")
      || window.__forcedInitializationErrorObserved
    ));
    const result = await page.evaluate(() => ({
      busy: document.querySelector("#mainContent")?.getAttribute("aria-busy"),
      errorVisible: document.querySelector("#productGrid")?.textContent?.includes("商品資料載入失敗"),
      status: document.querySelector("#dashboardStatus")?.textContent || "",
    }));
    if (!result.errorVisible || result.busy !== "false" || !result.status.includes("商品資料載入失敗")) {
      throw new Error(`${name}: initialization error was not rendered safely ${JSON.stringify(result)}`);
    }
    const unexpectedIssues = runtimeSnapshot(page, name).issues.filter((issue) => (
      !(issue.startsWith("console error:") && issue.includes("forced initialization failure"))
    ));
    if (unexpectedIssues.length) {
      throw new Error(`${name}: unexpected runtime errors ${JSON.stringify(unexpectedIssues.slice(0, 10))}`);
    }
  } finally {
    await page.close();
  }
}

async function assertCommonIssueJourney(page, name) {
  await page.fill("#searchInput", "隨機爆音");
  await waitForVisibleCount(page, 1);
  await waitForProductCards(page, 1);
  const warning = page.locator('.product-card [data-issue-status="common_issue"]');
  if (await warning.count() !== 1) throw new Error(`${name}: exact-model warning card did not render`);
  const warningText = await warning.innerText();
  if (!warningText.includes("12 位獨立使用者反映")) throw new Error(`${name}: warning card missing verified report count`);
  if (await warning.locator("a[href]").count() < 2) throw new Error(`${name}: warning card missing original source links`);
  await assertIssueResearchCards(page, `${name} common issue`);
  await page.fill("#searchInput", "");
  await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);
  await waitForProductCards(page, 12);
}

async function assertGarmentCareJourney(page, name) {
  const productCount = EXPECTED_CATEGORY_PRODUCT_COUNTS.get("garmentcare");
  const taiwanCount = GARMENTCARE_CHANNEL_COUNTS.get("tw");
  const overseasCount = GARMENTCARE_CHANNEL_COUNTS.get("global");
  await selectComboboxOption(
    page,
    "#categoryInput",
    '#categoryOptions [data-value="garmentcare"]',
    "電子衣櫥",
  );
  await waitForVisibleCount(page, productCount);
  await page.locator("#brandInput").click();
  const brands = await page.$$eval(
    "#brandOptions [data-value]",
    (options) => options.map((option) => option.dataset.value).filter((value) => value !== "all").sort(),
  );
  const expectedBrands = ["LG", "Panasonic", "Samsung"].sort();
  if (JSON.stringify(brands) !== JSON.stringify(expectedBrands)) {
    throw new Error(`${name}: garmentcare brand options mismatch ${JSON.stringify(brands)}`);
  }

  await selectComboboxOption(page, "#channelInput", '#channelOptions [data-value="tw"]', "台灣");
  await waitForVisibleCount(page, taiwanCount);
  await waitForProductCards(page, taiwanCount);
  await selectComboboxOption(page, "#channelInput", '#channelOptions [data-value="global"]', "海外");
  await waitForVisibleCount(page, overseasCount);
  await loadAllVisibleProducts(page);
  const overseasCards = await page.$$eval(".product-card", (cards) => cards.map((card) => card.textContent || ""));
  if (overseasCards.length !== overseasCount) throw new Error(`${name}: garmentcare overseas count should be ${overseasCount}`);
  for (const [index, text] of overseasCards.entries()) {
    for (const warning of ["國際運費", "進口稅", "台灣保固"]) {
      if (!text.includes(warning)) throw new Error(`${name}: garmentcare overseas card ${index + 1} missing ${warning}`);
    }
    if (!/插頭|電壓/.test(text)) throw new Error(`${name}: garmentcare overseas card ${index + 1} missing plug/voltage warning`);
  }

  await resetFilters(page);
  await selectComboboxOption(
    page,
    "#categoryInput",
    '#categoryOptions [data-value="garmentcare"]',
    "電子衣櫥",
  );
  await waitForVisibleCount(page, productCount);
  await waitForProductCards(page, 12);
  if (!await page.locator('.product-card[data-product-id="garmentcare-lg-e523mw"]', { hasText: "入門推薦" }).count()) {
    throw new Error(`${name}: garmentcare E523MW entry recommendation is missing`);
  }
  if (!await page.locator('.product-card[data-product-id="garmentcare-lg-r723mb"]', { hasText: "高階／手持蒸氣掛燙整合推薦" }).count()) {
    throw new Error(`${name}: garmentcare R723MB advanced recommendation is missing`);
  }

  const topPick = page.locator('#topPicks [data-focus-product="garmentcare-lg-r723wg"]');
  if (await topPick.count() !== 1) throw new Error(`${name}: garmentcare R723WG Top Pick is missing`);
  await topPick.click();
  const targetedCard = page.locator('.product-card.is-targeted[data-product-id="garmentcare-lg-r723wg"]');
  await targetedCard.waitFor({ state: "visible" });
  const keySpecs = await targetedCard.locator(".spec-list--key").innerText();
  if (!keySpecs.includes("尺寸：寬 60 x 深 62 x 高 196.5 cm")) {
    throw new Error(`${name}: garmentcare body dimensions should be visible in key specs`);
  }
  if (!keySpecs.includes("重量：87 kg")) {
    throw new Error(`${name}: garmentcare body weight should remain visible in key specs`);
  }
  await targetedCard.locator(".compare-button").click();
  await page.waitForFunction(() => document.querySelector("#compareCount")?.textContent?.trim() === "1");
  await assertIssueResearchCompareRow(page, `${name} garmentcare`);
  await assertHistoricalLowCompareLayout(page, `${name} garmentcare`);
  await removeOnlyComparison(page);
  await resetFilters(page);
}

async function assertCoffeeImagesDecode(page, name) {
  const cards = page.locator(".product-card");
  for (let index = 0; index < EXPECTED_COFFEE_COUNT; index += 1) {
    const card = cards.nth(index);
    const image = card.locator("img.product-image");
    await card.scrollIntoViewIfNeeded();
    await image.waitFor({ state: "attached" });
    try {
      await page.waitForFunction((productIndex) => {
        const productImage = document.querySelectorAll(".product-card img.product-image")[productIndex];
        return productImage && !productImage.dataset.src;
      }, index, { timeout: 20000 });
      await image.evaluate((node) => new Promise((resolve, reject) => {
        const timeout = window.setTimeout(
          () => reject(new Error("image decode timed out after 30 seconds")),
          30000,
        );
        node.decode().then(
          () => {
            window.clearTimeout(timeout);
            resolve();
          },
          (error) => {
            window.clearTimeout(timeout);
            reject(error);
          },
        );
      }));
    } catch (error) {
      const state = await image.evaluate((node) => ({
        src: node.currentSrc || node.src,
        pendingSrc: node.dataset.src || "",
        complete: node.complete,
        naturalWidth: node.naturalWidth,
        naturalHeight: node.naturalHeight,
      }));
      throw new Error(`${name}: coffee image ${index + 1} timed out ${JSON.stringify(state)} (${error.message})`);
    }
    const decoded = await image.evaluate((node) => (
      node.complete && node.naturalWidth > 0 && node.naturalHeight > 0
    ));
    if (!decoded) throw new Error(`${name}: coffee image ${index + 1} did not decode`);
  }
}

async function assertCoffeeJourney(page, name, { verifyAllImages = false } = {}) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForFunction(() => window.scrollY === 0);
  await selectComboboxOption(
    page,
    "#categoryInput",
    '#categoryOptions [data-value="coffee"]',
    "咖啡機",
  );
  await waitForVisibleCount(page, EXPECTED_COFFEE_COUNT);
  await waitForProductCards(page, 12);
  await page.waitForFunction(() => new URL(window.location.href).searchParams.get("category") === "coffee");

  await page.locator("#brandInput").click();
  const brands = await page.$$eval(
    "#brandOptions [data-value]",
    (options) => options.map((option) => option.dataset.value).filter((value) => value !== "all").sort(),
  );
  if (JSON.stringify(brands) !== JSON.stringify(COFFEE_BRANDS)) {
    throw new Error(`${name}: coffee brand options mismatch ${JSON.stringify(brands)}`);
  }

  const sampleBrand = COFFEE_BRANDS[0];
  const sampleBrandCount = COFFEE_PRODUCTS.filter((product) => product.brand === sampleBrand).length;
  await page.fill("#brandInput", sampleBrand);
  await page.getByRole("option", { name: sampleBrand, exact: true }).click();
  await waitForVisibleCount(page, sampleBrandCount);
  await resetFilters(page);
  await selectComboboxOption(
    page,
    "#categoryInput",
    '#categoryOptions [data-value="coffee"]',
    "咖啡機",
  );
  await waitForVisibleCount(page, EXPECTED_COFFEE_COUNT);
  await loadAllVisibleProducts(page);

  const typeCounts = await page.$$eval(".product-card", (cards) => ({
    fullyAutomatic: cards.filter((card) => (card.textContent || "").includes("類型：全自動")).length,
    semiAutomatic: cards.filter((card) => (card.textContent || "").includes("類型：半自動")).length,
  }));
  if (typeCounts.fullyAutomatic !== COFFEE_TYPE_COUNTS.get("全自動") || typeCounts.semiAutomatic !== COFFEE_TYPE_COUNTS.get("半自動")) {
    throw new Error(`${name}: coffee type split mismatch ${JSON.stringify(typeCounts)}`);
  }

  if (verifyAllImages) await assertCoffeeImagesDecode(page, name);
  await assertProductImagesStayInsideWrap(page, `${name} coffee`);
  if (!COFFEE_TOP_PICK) throw new Error(`${name}: coffee Top Pick data is missing`);
  const topPick = page.locator(`#topPicks [data-focus-product="${COFFEE_TOP_PICK.id}"]`);
  if (await topPick.count() !== 1) throw new Error(`${name}: coffee Top Pick card is missing`);
  await topPick.click();
  const targetedCard = page.locator(`.product-card.is-targeted[data-product-id="${COFFEE_TOP_PICK.id}"]`);
  await targetedCard.waitFor({ state: "visible" });
  const productCard = page.locator(`.product-card[data-product-id="${COFFEE_TOP_PICK.id}"]`);
  await page.waitForFunction((productId) => {
    const image = document.querySelector(`.product-card[data-product-id="${productId}"] img.product-image`);
    return image && !image.dataset.src && image.complete && image.naturalWidth > 0;
  }, COFFEE_TOP_PICK.id, { timeout: 10000 });

  const details = productCard.locator("details.card-details");
  if (!await details.evaluate((node) => node.open)) await details.locator("summary").click();
  const dimensionSpec = COFFEE_TOP_PICK.specs.find((spec) => spec.startsWith("尺寸："));
  const weightSpec = COFFEE_TOP_PICK.specs.find((spec) => spec.startsWith("重量："));
  for (const spec of [dimensionSpec, weightSpec]) {
    if (!spec || !await productCard.locator(".spec-item span", { hasText: spec }).filter({ hasText: spec }).first().isVisible()) {
      throw new Error(`${name}: coffee Top Pick must visibly expose ${spec || "measurement"}`);
    }
  }

  await productCard.locator(".compare-button").click();
  await page.waitForFunction(() => document.querySelector("#compareCount")?.textContent?.trim() === "1");
  await assertIssueResearchCompareRow(page, `${name} coffee`);
  await assertHistoricalLowCompareLayout(page, `${name} coffee`);
  await assertSingleCompareFitsViewport(page, `${name} coffee`);
  await removeOnlyComparison(page);
  await resetFilters(page);
}

async function runExhaustiveViewport(browser, name, viewport) {
  const page = await browser.newPage({ viewport });
  attachRuntimeIssueCollector(page);
  await page.goto(fileUrl, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".product-card");
  await waitForImages(page).catch(() => undefined);

  const total = await visibleText(page, "#productCount");
  if (total.trim() !== EXPECTED_PRODUCT_COUNT_TEXT) throw new Error(`${name}: expected ${EXPECTED_PRODUCT_COUNT_TEXT} products, got ${total}`);
  const categoryTotal = await visibleText(page, "#categoryCount");
  if (categoryTotal.trim() !== EXPECTED_CATEGORY_COUNT_TEXT) throw new Error(`${name}: expected ${EXPECTED_CATEGORY_COUNT_TEXT} categories, got ${categoryTotal}`);
  const firstReleaseLabel = await page.locator(".product-card .spec-item", { hasText: "上市 / 發售日期" }).first().count();
  if (!firstReleaseLabel) throw new Error(`${name}: product cards missing release date field`);
  const firstHistoricalLow = await page.locator(".product-card .price-insight", { hasText: "歷史最低價 / 入手時機" }).first().count();
  if (!firstHistoricalLow) throw new Error(`${name}: product cards missing historical low insight`);
  const historicalLowSourceLink = await page.locator(".product-card .price-insight a", { hasText: "史低出處" }).first().count();
  if (!historicalLowSourceLink) throw new Error(`${name}: rendered found historical low cards are missing source links`);
  await waitForProductCards(page, 12);
  await assertHistoricalLowLayout(page, name);
  await assertIssueResearchCards(page, name);
  await assertProductDetailsDisclosure(page, name);
  await assertAccessibleStructure(page, name);
  await assertOptimizationContracts(page, name, viewport);
  await assertProjectSourceLink(page, name);
  await assertManualAdPlacements(page, name);
  await assertPremiumBadgeContrast(page, name);
  const initialRenderedText = await visibleText(page, "#renderedCount");
  if (!initialRenderedText.includes(`12 / ${EXPECTED_PRODUCT_COUNT_TEXT}`)) {
    throw new Error(`${name}: expected initial lazy render 12 / ${EXPECTED_PRODUCT_COUNT_TEXT}, got ${initialRenderedText}`);
  }

  await assertCommonIssueJourney(page, name);

  await page.fill("#searchInput", "POIEMA");
  await waitForVisibleCount(page, EXPECTED_POIEMA_COUNT);
  await waitForProductCards(page, EXPECTED_POIEMA_COUNT);
  await page.locator('#activeFilterChips [data-clear-filter="search"]').click();
  await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);
  await waitForProductCards(page, 12);

  await page.getByRole("button", { name: "再載入 40 筆" }).click();
  await waitForProductCards(page, 52);
  await page.getByRole("button", { name: "載入全部" }).click();
  await waitForProductCards(page, EXPECTED_PRODUCT_COUNT);
  if (await page.locator("#loadAllProducts").isVisible()) {
    throw new Error(`${name}: load all button should hide after all products render`);
  }
  const unknownHistoricalLow = await page.locator(".product-card .price-insight", { hasText: "無法判定" }).first().count();
  if (!unknownHistoricalLow) throw new Error(`${name}: missing not-found historical low state`);
  await page.fill("#searchInput", "不存在的商品關鍵字");
  await page.waitForFunction(() => document.querySelector("#visibleCount")?.textContent?.trim() === "0");
  await page.fill("#searchInput", "");
  await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);
  await waitForProductCards(page, 12);

  if (viewport.width >= 700) {
    const headerOffset = await page.evaluate(() => {
      const header = document.querySelector(".topbar-inner")?.getBoundingClientRect();
      const main = document.querySelector("main")?.getBoundingClientRect();
      return Math.abs((header?.left || 0) - (main?.left || 0));
    });
    if (headerOffset > 1) throw new Error(`${name}: header is misaligned by ${headerOffset}px`);
  }

  if (viewport.width < 700) {
    await page.getByRole("button", { name: /^篩選/ }).click();
    await page.waitForFunction(() => document.querySelector("#advancedFilters") && !document.querySelector("#advancedFilters").hidden);
  }

  await page.fill("#categoryInput", "電子");
  await page.locator('#categoryOptions [data-value="smartlock"]').click();
  await waitForVisibleCount(page, EXPECTED_SMARTLOCK_COUNT);
  await page.locator("#brandInput").click();
  const smartLockBrandOptions = await page.$$eval("#brandOptions [data-value]", (options) => options.map((option) => option.dataset.value));
  if (!smartLockBrandOptions.includes("Yale")) throw new Error(`${name}: smart lock brands missing Yale`);
  if (smartLockBrandOptions.includes("ASUS")) throw new Error(`${name}: smart lock brands should not include ASUS`);
  await page.fill("#brandInput", "Yale");
  await page.locator('#brandOptions [data-value="Yale"]').click();
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) > 0);
  await page.fill("#budgetInput", "均衡");
  await page.locator('#budgetOptions [data-value="mid"]').click();
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) > 0);
  await page.fill("#channelInput", "台灣");
  await page.locator('#channelOptions [data-value="tw"]').click();
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) > 0);
  await page.fill("#sortInput", "價格低");
  await page.locator('#sortOptions [data-value="priceAsc"]').click();
  const sortValue = await page.locator("#sortInput").inputValue();
  if (sortValue !== "價格低到高") throw new Error(`${name}: searchable sort did not select priceAsc`);
  if (viewport.width < 700 && await page.locator("#advancedFilters").evaluate((panel) => panel.hidden)) {
    await page.getByRole("button", { name: /^篩選/ }).click();
    await page.waitForFunction(() => document.querySelector("#advancedFilters") && !document.querySelector("#advancedFilters").hidden);
  }
  await page.getByRole("button", { name: "重設篩選" }).click();
  await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);

  await page.fill("#categoryInput", "無線");
  await page.locator('#categoryOptions [data-value="wifi"]').click();
  await waitForVisibleCount(page, EXPECTED_WIFI_COUNT);
  await page.locator("#brandInput").click();
  const routerBrandOptions = await page.$$eval("#brandOptions [data-value]", (options) => options.map((option) => option.dataset.value));
  for (const expected of ["ASUS", "TP-Link", "Aruba", "UniFi"]) {
    if (!routerBrandOptions.includes(expected)) throw new Error(`${name}: router brands missing ${expected}`);
  }
  if (routerBrandOptions.includes("Yale")) throw new Error(`${name}: router brands should not include Yale`);
  await page.locator("#searchInput").click();
  await page.waitForFunction(() => document.querySelector("#brandOptions")?.hidden);
  await page.getByRole("button", { name: "重設篩選" }).click();
  await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);

  const soundbarTab = page.getByRole("button", { name: `Soundbar ${EXPECTED_SOUNDBAR_COUNT}` });
  await soundbarTab.click();
  await waitForVisibleCount(page, EXPECTED_SOUNDBAR_COUNT);
  await page.locator("#brandInput").click();
  const soundbarBrandOptions = await page.$$eval("#brandOptions [data-value]", (options) => options.map((option) => option.dataset.value));
  if (!soundbarBrandOptions.includes("Marshall")) throw new Error(`${name}: soundbar brands missing Marshall`);
  await page.fill("#brandInput", "Marshall");
  await page.locator('#brandOptions [data-value="Marshall"]').click();
  await page.waitForFunction(() => document.querySelector("#visibleCount")?.textContent?.trim() === "2");
  await waitForProductCards(page, 2);
  const marshallSoundbarCount = await page.locator(".product-card", { hasText: "Marshall" }).count();
  if (marshallSoundbarCount !== 2) throw new Error(`${name}: expected 2 Marshall soundbars, got ${marshallSoundbarCount}`);
  const marshallCompareButton = page.locator(".compare-button").first();
  await marshallCompareButton.scrollIntoViewIfNeeded();
  await marshallCompareButton.click();
  await page.waitForFunction(() => document.querySelector("#compareCount")?.textContent?.trim() === "1");
  await page.locator("#clearCompare").click();
  await page.waitForFunction(() => document.querySelector("#compareCount")?.textContent?.trim() === "0");
  await page.getByRole("button", { name: "重設篩選" }).click();
  await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);

  if (viewport.width < 700) {
    await page.getByRole("button", { name: /^篩選/ }).click();
    await page.waitForFunction(() => document.querySelector("#advancedFilters")?.hidden);
  }

  const fanTab = page.getByRole("button", { name: `電風扇 ${EXPECTED_FAN_COUNT}` });
  await fanTab.click();
  await waitForVisibleCount(page, EXPECTED_FAN_COUNT);
  await loadAllVisibleProducts(page);
  const philipsFanCount = await page.locator(".product-card", { hasText: "Philips" }).count();
  const minimumPhilipsFans = CATEGORY_TEXT_MATCH_COUNTS.find((rule) => rule.category === "fan" && rule.term === "Philips").min;
  if (philipsFanCount < minimumPhilipsFans) throw new Error(`${name}: expected at least ${minimumPhilipsFans} Philips fan products, got ${philipsFanCount}`);

  const purifierTab = page.getByRole("button", { name: `空氣清淨機 ${EXPECTED_PURIFIER_COUNT}` });
  await purifierTab.click();
  await waitForVisibleCount(page, EXPECTED_PURIFIER_COUNT);
  await loadAllVisibleProducts(page);
  const poiemaCount = await page.locator(".product-card", { hasText: "POIEMA" }).count();
  if (poiemaCount < 2) throw new Error(`${name}: expected POIEMA purifier products, got ${poiemaCount}`);

  const robotTab = page.getByRole("button", { name: `掃拖機器人 ${EXPECTED_ROBOT_COUNT}` });
  await robotTab.click();
  await waitForVisibleCount(page, EXPECTED_ROBOT_COUNT);
  await loadAllVisibleProducts(page);

  const robotBrands = await page.$$eval(".product-card", (cards) => {
    return [...new Set(cards.map((card) => card.querySelector("h3")?.textContent?.trim()).filter(Boolean))];
  });
  for (const expected of ["Roborock", "Ecovacs", "Dreame", "Narwal", "iRobot", "eufy", "MOVA", "LG", "Shark", "Dyson"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing robot brand ${expected}`);
  }

  const smartLockTab = page.getByRole("button", { name: `電子鎖 ${EXPECTED_SMARTLOCK_COUNT}` });
  await smartLockTab.click();
  await waitForVisibleCount(page, EXPECTED_SMARTLOCK_COUNT);
  await loadAllVisibleProducts(page);
  for (const expected of ["Yale", "Philips", "Kaadas", "Aqara", "Lockin", "dormakaba", "HITACHI", "WAFERLOCK"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing smart lock brand ${expected}`);
  }

  const routerTab = page.getByRole("button", { name: `無線路由器 ${EXPECTED_WIFI_COUNT}` });
  await routerTab.click();
  await waitForVisibleCount(page, EXPECTED_WIFI_COUNT);
  await loadAllVisibleProducts(page);
  for (const expected of ["ASUS", "TP-Link", "D-Link", "NETGEAR", "Linksys", "Synology", "Aruba", "UniFi", "Zyxel", "Mercusys", "Acer", "QNAP"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing router brand ${expected}`);
  }
  const nonWifi6Plus = await page.$$eval(".product-card", (cards) => cards.filter((card) => !/Wi-Fi (6|6E|7|8)/.test(card.textContent || "")).length);
  if (nonWifi6Plus) throw new Error(`${name}: ${nonWifi6Plus} router cards missing Wi-Fi 6+ standard`);
  await page.fill("#searchInput", "Mesh");
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 20);
  const meshVisible = Number((await visibleText(page, "#visibleCount")).trim());
  if (meshVisible < 20) throw new Error(`${name}: Mesh search returned ${meshVisible}`);

  if (viewport.width < 700) {
    await page.getByRole("button", { name: /^篩選/ }).click();
    await page.waitForFunction(() => document.querySelector("#advancedFilters") && !document.querySelector("#advancedFilters").hidden);
  }
  await page.fill("#searchInput", "");
  await page.fill("#categoryInput", "螢幕");
  await page.locator('#categoryOptions [data-value="monitor"]').click();
  await waitForVisibleCount(page, EXPECTED_MONITOR_COUNT);
  await page.locator("#brandInput").click();
  const monitorBrandOptions = await page.$$eval("#brandOptions [data-value]", (options) => options.map((option) => option.dataset.value));
  for (const expected of ["ASUS", "BenQ", "Dell", "LG", "Samsung", "EIZO"]) {
    if (!monitorBrandOptions.includes(expected)) throw new Error(`${name}: monitor brands missing ${expected}`);
  }
  if (monitorBrandOptions.includes("Yale")) throw new Error(`${name}: monitor brands should not include Yale`);
  await page.fill("#brandInput", "ASUS");
  await page.locator('#brandOptions [data-value="ASUS"]').click();
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 4);
  await page.getByRole("button", { name: "重設篩選" }).click();
  await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);

  const cookwareTab = page.getByRole("button", { name: `鍋具 ${EXPECTED_COOKWARE_COUNT}` });
  await cookwareTab.click();
  await waitForVisibleCount(page, EXPECTED_COOKWARE_COUNT);
  await loadAllVisibleProducts(page);
  for (const expected of ["Tefal", "Buffalo", "WMF", "Fissler", "Le Creuset", "Staub"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing cookware brand ${expected}`);
  }

  const knifeTab = page.getByRole("button", { name: `刀具 ${EXPECTED_KNIFE_COUNT}` });
  await knifeTab.click();
  await waitForVisibleCount(page, EXPECTED_KNIFE_COUNT);
  await loadAllVisibleProducts(page);
  for (const expected of ["TOJIRO", "GLOBAL", "Victorinox", "Kai", "Kyocera", "Wusthof"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing knife brand ${expected}`);
  }

  const waterDispenserTab = page.getByRole("button", { name: `櫥下飲水機 ${EXPECTED_WATER_DISPENSER_COUNT}` });
  await waterDispenserTab.click();
  await waitForVisibleCount(page, EXPECTED_WATER_DISPENSER_COUNT);
  await loadAllVisibleProducts(page);
  for (const expected of ["3M", "EVERPURE", "Coway", "Panasonic", "BWT", "BRITA", "賀眾牌"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing water dispenser brand ${expected}`);
  }

  const dishwasherTab = page.getByRole("button", { name: `洗碗機 ${EXPECTED_DISHWASHER_COUNT}` });
  await dishwasherTab.click();
  await waitForVisibleCount(page, EXPECTED_DISHWASHER_COUNT);
  await loadAllVisibleProducts(page);
  for (const expected of ["Panasonic", "TECO", "Toshiba", "Bosch", "Electrolux", "LG", "Miele"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing dishwasher brand ${expected}`);
  }

  const standingDeskTab = page.getByRole("button", { name: `升降桌 ${EXPECTED_STANDING_DESK_COUNT}` });
  await standingDeskTab.click();
  await waitForVisibleCount(page, EXPECTED_STANDING_DESK_COUNT);
  await loadAllVisibleProducts(page);
  for (const expected of ["Loctek", "iRocks", "NITORI", "COUGAR"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing standing desk brand ${expected}`);
  }

  const chairTab = page.getByRole("button", { name: `電腦椅 ${EXPECTED_CHAIR_COUNT}` });
  await chairTab.click();
  await waitForVisibleCount(page, EXPECTED_CHAIR_COUNT);
  await loadAllVisibleProducts(page);
  for (const expected of ["iRocks", "Ergohuman", "Razer", "Herman Miller", "Steelcase"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing chair brand ${expected}`);
  }

  const monitorTab = page.getByRole("button", { name: `電腦螢幕 ${EXPECTED_MONITOR_COUNT}` });
  await monitorTab.click();
  await waitForVisibleCount(page, EXPECTED_MONITOR_COUNT);
  await loadAllVisibleProducts(page);
  for (const expected of ["ASUS", "Acer", "BenQ", "LG", "Dell", "Samsung", "MSI", "GIGABYTE", "ViewSonic", "AOC", "Philips", "EIZO", "Xiaomi"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing monitor brand ${expected}`);
  }
  await page.fill("#searchInput", "OLED");
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 8);
  const oledVisible = Number((await visibleText(page, "#visibleCount")).trim());
  if (oledVisible < 8) throw new Error(`${name}: OLED search returned ${oledVisible}`);

  await page.fill("#searchInput", "寬螢幕");
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 15);
  const ultrawideVisible = Number((await visibleText(page, "#visibleCount")).trim());
  if (ultrawideVisible < 15) throw new Error(`${name}: ultrawide search returned ${ultrawideVisible}`);

  await page.fill("#searchInput", "");
  const monitorArmTab = page.getByRole("button", { name: `懸臂支架 ${EXPECTED_MONITOR_ARM_COUNT}` });
  await monitorArmTab.click();
  await waitForVisibleCount(page, EXPECTED_MONITOR_ARM_COUNT);
  await loadAllVisibleProducts(page);
  for (const expected of ["Raymii", "Happy Tech", "Loctek", "Ergotron", "j5create"]) {
    const found = await page.locator(".product-card", { hasText: expected }).count();
    if (!found) throw new Error(`${name}: missing monitor arm brand ${expected}`);
  }
  await page.fill("#searchInput", "57吋");
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 5);
  const arm57Visible = Number((await visibleText(page, "#visibleCount")).trim());
  if (arm57Visible < 5) throw new Error(`${name}: 57 inch arm search returned ${arm57Visible}`);
  await page.fill("#searchInput", "30kg");
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 1);
  const arm30kgVisible = Number((await visibleText(page, "#visibleCount")).trim());
  if (arm30kgVisible < 1) throw new Error(`${name}: 30kg arm search returned ${arm30kgVisible}`);

  await page.fill("#searchInput", "");
  await page.getByRole("button", { name: `電視 ${EXPECTED_TV_COUNT}` }).click();
  await waitForVisibleCount(page, EXPECTED_TV_COUNT);
  await loadAllVisibleProducts(page);
  const tvCastingMissing = await page.$$eval(".product-card", (cards) => cards.filter((card) => !card.textContent.includes("手機投影：")).length);
  if (tvCastingMissing) throw new Error(`${name}: ${tvCastingMissing} TV cards missing mobile casting spec`);
  await page.fill("#searchInput", "Chromecast");
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 10);

  await page.fill("#searchInput", "");
  await monitorTab.click();
  await waitForVisibleCount(page, EXPECTED_MONITOR_COUNT);
  await loadAllVisibleProducts(page);
  const monitorWeightMissing = await page.$$eval(".product-card", (cards) => cards.filter((card) => !card.textContent.includes("重量：")).length);
  if (monitorWeightMissing) throw new Error(`${name}: ${monitorWeightMissing} monitor cards missing weight spec`);
  await page.fill("#searchInput", "3.93 kg");
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 1);

  await page.fill("#searchInput", "");
  await standingDeskTab.click();
  await waitForVisibleCount(page, EXPECTED_STANDING_DESK_COUNT);
  await loadAllVisibleProducts(page);
  const deskThicknessMissing = await page.$$eval(".product-card", (cards) => cards.filter((card) => !card.textContent.includes("桌板厚度：")).length);
  if (deskThicknessMissing) throw new Error(`${name}: ${deskThicknessMissing} standing desk cards missing desktop thickness spec`);
  await page.fill("#searchInput", "2.5cm");
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 3);

  await page.fill("#searchInput", "");
  await robotTab.click();
  await waitForVisibleCount(page, EXPECTED_ROBOT_COUNT);
  await loadAllVisibleProducts(page);
  await page.fill("#searchInput", "Saros");
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 3);
  const sarosVisible = Number((await visibleText(page, "#visibleCount")).trim());
  if (sarosVisible < 3) throw new Error(`${name}: Saros search returned ${sarosVisible}`);
  await waitForProductCards(page, sarosVisible);

  const firstCompareButton = page.locator(".compare-button").first();
  await firstCompareButton.scrollIntoViewIfNeeded();
  await firstCompareButton.click();
  await page.waitForFunction(() => document.querySelector("#compareCount")?.textContent?.trim() === "1");
  const compareRows = await page.locator("#compareTable table tr").count();
  if (compareRows < 3) throw new Error(`${name}: compare table did not render`);
  const releaseCompareRows = await page.locator("#compareTable tr", { hasText: "上市/發售" }).count();
  if (releaseCompareRows !== 1) throw new Error(`${name}: compare table missing release date row`);
  const historicalCompareRows = await page.locator("#compareTable tr", { hasText: "歷史最低價 / 入手時機" }).count();
  if (historicalCompareRows !== 1) throw new Error(`${name}: compare table missing historical low row`);
  await assertIssueResearchCompareRow(page, name);
  await assertHistoricalLowCompareLayout(page, name);
  await assertSingleCompareFitsViewport(page, name);
  await assertCompareRowHeaders(page, name);
  await removeOnlyComparison(page);

  await page.getByRole("button", { name: "重設篩選" }).click();
  await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);
  await waitForProductCards(page, 12);
  await page.locator("#topPicks [data-focus-product]").nth(14).focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.querySelectorAll(".product-card").length >= 15);
  await page.waitForFunction(() => document.querySelector(".product-card.is-targeted"));
  const targetedCardVisible = await page.locator(".product-card.is-targeted").isVisible();
  if (!targetedCardVisible) throw new Error(`${name}: top pick target card is not visible`);

  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - window.innerWidth;
  });
  if (overflow > 2) throw new Error(`${name}: horizontal overflow ${overflow}px`);
  await assertProductImagesStayInsideWrap(page, name);
  await assertHistoricalLowLayout(page, name);

  if (viewport.width < 700) {
    const clearCompareButton = page.locator("#clearCompare");
    if (await clearCompareButton.isEnabled()) {
      await clearCompareButton.click();
      await page.waitForFunction(() => document.querySelector("#compareCount")?.textContent?.trim() === "0");
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "auto" }));
    await page.fill("#searchInput", "WWEB10701BS");
    await page.waitForFunction(() => document.querySelector("#visibleCount")?.textContent?.trim() === "1");
    await waitForProductCards(page, 1);
    await page.locator(".product-card").first().evaluate((card) => {
      const rect = card.getBoundingClientRect();
      window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 64), behavior: "auto" });
    });
    await page.waitForFunction(() => {
      const card = document.querySelector(".product-card");
      if (!card) return false;
      const top = card.getBoundingClientRect().top;
      return top >= 48 && top <= 96;
    });
    await waitForImages(page).catch(() => undefined);
    await assertProductImagesStayInsideWrap(page, `${name} WWEB10701BS`);
    await page.screenshot({ path: path.resolve(screenshotDir, `${name}-wweb10701bs.png`), fullPage: false });
    await page.fill("#searchInput", "");
    await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);
    await waitForProductCards(page, 12);
  }

  if (viewport.width < 700) {
    await assertMobileFloatingControlsDoNotOverlap(page, name);
    await assertMobileDockClearance(page, name);
  }
  await page.getByLabel("滑動到最下面").click();
  await page.waitForFunction(() => window.scrollY > 200);
  await page.getByLabel("滑動到最上面").click();
  await page.waitForFunction(() => window.scrollY < 20);

  if (viewport.width < 700) {
    await page.fill("#searchInput", "");
    const filterToggle = page.getByRole("button", { name: /^篩選/ });
    if (await filterToggle.getAttribute("aria-expanded") === "true") {
      await filterToggle.click();
      await page.waitForFunction(() => document.querySelector("#advancedFilters")?.hidden);
    }
    await filterToggle.click();
    const expanded = await filterToggle.getAttribute("aria-expanded");
    if (expanded !== "true") throw new Error(`${name}: mobile filter did not expand`);
    const panelVisible = await page.locator("#advancedFilters").isVisible();
    if (!panelVisible) throw new Error(`${name}: mobile filter panel hidden after expand`);
    await filterToggle.click();
    const collapsed = await filterToggle.getAttribute("aria-expanded");
    if (collapsed !== "false") throw new Error(`${name}: mobile filter did not collapse`);
  }

  assertNoRuntimeIssues(page, name);
  await page.screenshot({ path: path.resolve(screenshotDir, `${name}.png`), fullPage: false });
  await page.close();
}


async function openDashboardPage(browser, name, viewport) {
  const page = await browser.newPage({ viewport });
  attachRuntimeIssueCollector(page);
  await page.goto(fileUrl, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".product-card");
  await waitForImages(page).catch(() => undefined);
  await assertBaselineState(page, name, viewport);
  return page;
}

async function assertBaselineState(page, name, viewport) {
  const total = await visibleText(page, "#productCount");
  if (total.trim() !== EXPECTED_PRODUCT_COUNT_TEXT) throw new Error(`${name}: expected ${EXPECTED_PRODUCT_COUNT_TEXT} products, got ${total}`);
  const categoryTotal = await visibleText(page, "#categoryCount");
  if (categoryTotal.trim() !== EXPECTED_CATEGORY_COUNT_TEXT) throw new Error(`${name}: expected ${EXPECTED_CATEGORY_COUNT_TEXT} categories, got ${categoryTotal}`);
  const firstReleaseLabel = await page.locator(".product-card .spec-item", { hasText: "上市 / 發售日期" }).first().count();
  if (!firstReleaseLabel) throw new Error(`${name}: product cards missing release date field`);
  const firstHistoricalLow = await page.locator(".product-card .price-insight", { hasText: "歷史最低價 / 入手時機" }).first().count();
  if (!firstHistoricalLow) throw new Error(`${name}: product cards missing historical low insight`);
  const historicalLowSourceLink = await page.locator(".product-card .price-insight a", { hasText: "史低出處" }).first().count();
  if (!historicalLowSourceLink) throw new Error(`${name}: rendered found historical low cards are missing source links`);
  await waitForProductCards(page, 12);
  await assertHistoricalLowLayout(page, name);
  await assertIssueResearchCards(page, name);
  await assertProductDetailsDisclosure(page, name);
  await assertAccessibleStructure(page, name);
  await assertProjectSourceLink(page, name);
  await assertManualAdPlacements(page, name);
  await assertPremiumBadgeContrast(page, name);
  const initialRenderedText = await visibleText(page, "#renderedCount");
  if (!initialRenderedText.includes(`12 / ${EXPECTED_PRODUCT_COUNT_TEXT}`)) {
    throw new Error(`${name}: expected initial lazy render 12 / ${EXPECTED_PRODUCT_COUNT_TEXT}, got ${initialRenderedText}`);
  }

  if (viewport.width >= 700) {
    const headerOffset = await page.evaluate(() => {
      const header = document.querySelector(".topbar-inner")?.getBoundingClientRect();
      const main = document.querySelector("main")?.getBoundingClientRect();
      return Math.abs((header?.left || 0) - (main?.left || 0));
    });
    if (headerOffset > 1) throw new Error(`${name}: header is misaligned by ${headerOffset}px`);
  }

  await assertNoHorizontalOverflow(page, name);
  await assertProductImagesStayInsideWrap(page, name);
}

async function assertUrlQueryRestore(page, name) {
  await page.goto(`${fileUrl}?q=OLED&category=monitor&sort=priceAsc`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".product-card");
  await page.waitForFunction(() => document.querySelector("#searchInput")?.value === "OLED");
  const categoryValue = await page.locator("#categoryInput").inputValue();
  if (categoryValue !== "電腦螢幕") throw new Error(`${name}: query did not restore monitor category`);
  const sortValue = await page.locator("#sortInput").inputValue();
  if (sortValue !== "價格低到高") throw new Error(`${name}: query did not restore priceAsc sort`);
  await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) >= 8);

  const activeChips = await page.locator("#activeFilterChips [data-clear-filter]").count();
  if (activeChips !== 3) throw new Error(`${name}: expected 3 active chips from query, got ${activeChips}`);

  await page.locator('#activeFilterChips [data-clear-filter="sort"]').click();
  const resetSortValue = await page.locator("#sortInput").inputValue();
  if (resetSortValue !== "推薦排序") throw new Error(`${name}: sort chip did not clear sort`);
  if (page.url().includes("sort=")) throw new Error(`${name}: cleared sort remained in URL`);

  await page.locator('#activeFilterChips [data-clear-filter="search"]').click();
  await waitForVisibleCount(page, EXPECTED_MONITOR_COUNT);
  if (page.url().includes("q=")) throw new Error(`${name}: cleared search remained in URL`);

  await resetFilters(page);
}

async function assertUrlHashRestore(page, name) {
  await page.goto(`${fileUrl}#category=bidet`, { waitUntil: "domcontentloaded" });
  // The real guide-to-dashboard transition loads a new document; reload here because
  // this journey is already on index.html and a hash-only goto is same-document navigation.
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector(".product-card");
  await page.waitForFunction(() => document.querySelector("#categoryInput")?.value === "免治馬桶");
  await waitForVisibleCount(page, EXPECTED_BIDET_COUNT);
  if (!page.url().endsWith("#category=bidet")) {
    throw new Error(`${name}: guide fragment was not preserved during initial category restore`);
  }

  await page.locator('.ai-disclosure a[href="#researchMethod"]').click();
  await page.waitForFunction(
    () => location.search.includes("category=bidet") && location.hash === "#researchMethod",
    undefined,
    { timeout: 5000 },
  );
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector(".product-card");
  await page.waitForFunction(() => document.querySelector("#categoryInput")?.value === "免治馬桶");
  await waitForVisibleCount(page, EXPECTED_BIDET_COUNT);
  if (!page.url().includes("?category=bidet#researchMethod")) {
    throw new Error(`${name}: in-page anchor did not preserve the restored category in query state`);
  }

  await resetFilters(page);
}

async function assertProductTypeFilters(page, name, mobile = false) {
  for (const [category, types] of Object.entries({ ...PERIPHERAL_TYPES, ...BEDDING_TYPES })) {
    const products = DASHBOARD_PRODUCTS.filter((product) => product.category === category);
    for (const type of mobile ? types.slice(0, 1) : types) {
      const count = products.filter((product) => product.type === type).length;
      if (!count) throw new Error(`${name}: missing ${category}/${type} fixture`);
      await page.goto(`${fileUrl}?category=${category}&type=${type}`, { waitUntil: "domcontentloaded" });
      await waitForVisibleCount(page, count);
      await page.waitForFunction(() => document.querySelector("#activeFilterCount")?.textContent.trim() === "2");
      if (mobile) await page.getByRole("button", { name: /^篩選/ }).click();
      if (!await page.locator("#typeInput").isVisible()) throw new Error(`${name}: ${category} type filter not visible`);
      if (!await page.locator('#activeFilterChips [data-clear-filter="type"]').count()) throw new Error(`${name}: ${category} type chip missing`);
      if (new URL(page.url()).searchParams.get("type") !== type) throw new Error(`${name}: ${type} missing from share URL`);
      await assertNoHorizontalOverflow(page, `${name}-${category}-${type}`);
      await page.locator("#brandInput").click();
      const actualBrands = await page.locator('#brandOptions [data-value]:not([data-value="all"])').evaluateAll((nodes) => nodes.map((node) => node.dataset.value).sort());
      const expectedBrands = [...new Set(products.map((product) => product.brand))].sort();
      if (JSON.stringify(actualBrands) !== JSON.stringify(expectedBrands)) throw new Error(`${name}: ${category} leaked unrelated brands`);
      await page.locator("#searchInput").click();
    }
    await selectComboboxOption(page, "#categoryInput", '#categoryOptions [data-value="monitor"]', "電腦螢幕");
    if (new URL(page.url()).searchParams.has("type")) throw new Error(`${name}: ${category} type survived category switch`);
    await page.goto(`${fileUrl}?category=${category}&type=gas`, { waitUntil: "domcontentloaded" });
    await waitForVisibleCount(page, EXPECTED_CATEGORY_PRODUCT_COUNTS.get(category));
    if (new URL(page.url()).searchParams.has("type")) throw new Error(`${name}: ${category} invalid type survived`);
    const topPick = products.find((product) => product.topPick);
    if (!topPick) throw new Error(`${name}: ${category} Top Pick missing`);
    await page.locator(`#topPicks [data-focus-product="${topPick.id}"]`).click();
    const target = page.locator(`.product-card[data-product-id="${topPick.id}"]`);
    await page.waitForSelector(".product-card.is-targeted");
    await target.locator(".compare-button").click();
    if (!await page.locator("#compareTable").getByText(topPick.model, { exact: false }).count()) throw new Error(`${name}: ${category} comparison missing selected SKU`);
    // Full-text search also matches related model names in descriptions; the selected version name is unique.
    await page.fill("#searchInput", topPick.name);
    await waitForVisibleCount(page, 1);
    await resetFilters(page);
    if (new URL(page.url()).searchParams.has("type")) throw new Error(`${name}: reset retained type`);
  }
}

async function runTypeFilterJourney(browser) {
  const name = "dashboard-type-filter";
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
  attachRuntimeIssueCollector(page);
  try {
    await page.goto(`${fileUrl}?category=aircon&type=heat_cool`, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".product-card");
    await page.waitForFunction(() => document.querySelector("#typeInput")?.value === "冷暖");
    if (await page.locator("#typeFilterField").isHidden()) throw new Error(`${name}: aircon type filter is hidden`);
    await waitForVisibleCount(page, EXPECTED_AIRCON_HEAT_COOL_COUNT);
    if (!page.url().includes("type=heat_cool")) throw new Error(`${name}: compatible type query was not retained`);
    if (!await page.locator('#activeFilterChips [data-clear-filter="type"]', { hasText: "型態：冷暖" }).count()) {
      throw new Error(`${name}: type active chip is missing`);
    }
    await assertNoHorizontalOverflow(page, `${name}-1100px`);

    for (const { type, label, count } of [
      { type: "1g", label: "1G（8 埠）", count: EXPECTED_NETWORK_SWITCH_1G_COUNT },
      { type: "2_5g", label: "2.5G（8 埠）", count: EXPECTED_NETWORK_SWITCH_25G_COUNT },
      { type: "10g", label: "10G（8 埠）", count: EXPECTED_NETWORK_SWITCH_10G_COUNT },
    ]) {
      await page.goto(`${fileUrl}?category=network-switch&type=${type}`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector(".product-card");
      await page.waitForFunction((expected) => document.querySelector("#typeInput")?.value === expected, label);
      await waitForVisibleCount(page, count);
      if (!page.url().includes(`type=${type}`)) throw new Error(`${name}: switch speed query ${type} was not retained`);
      if (!await page.locator('#activeFilterChips [data-clear-filter="type"]', { hasText: `型態：${label}` }).count()) {
        throw new Error(`${name}: switch speed active chip ${type} is missing`);
      }
    }
    await page.goto(`${fileUrl}?category=aircon&type=heat_cool`, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".product-card");
    await page.goto(`${fileUrl}?category=network-switch&type=2_5g`, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".product-card");
    await page.waitForFunction(() => document.querySelector("#typeInput")?.value === "2.5G（8 埠）");
    await waitForVisibleCount(page, EXPECTED_NETWORK_SWITCH_25G_COUNT);
    if (!NETWORK_SWITCH_TOP_PICK || !await page.locator(`#topPicks [data-focus-product="${NETWORK_SWITCH_TOP_PICK.id}"]`).count()) {
      throw new Error(`${name}: network-switch Top Pick is missing`);
    }
    await page.locator(".product-card .compare-button").first().click();
    const comparison = page.locator("#compareTable .compare-table");
    if (!await comparison.count() || !await comparison.getByText(NETWORK_SWITCH_TOP_PICK.model, { exact: false }).count()) {
      throw new Error(`${name}: network-switch comparison did not render the selected model`);
    }
    await assertNoHorizontalOverflow(page, `${name}-switch-1100px`);

    await page.goto(`${fileUrl}?category=monitor&type=gas`, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".product-card");
    await page.waitForFunction(() => document.querySelector("#categoryInput")?.value === "電腦螢幕");
    if (!await page.locator("#typeFilterField").isHidden()) throw new Error(`${name}: incompatible category displayed type filter`);
    if (page.url().includes("type=")) throw new Error(`${name}: invalid direct type value remained in URL`);

    await page.goBack({ waitUntil: "domcontentloaded" });
    await page.waitForSelector(".product-card");
    await page.waitForFunction(() => document.querySelector("#typeInput")?.value === "2.5G（8 埠）");
    await waitForVisibleCount(page, EXPECTED_NETWORK_SWITCH_25G_COUNT);

    await page.goBack({ waitUntil: "domcontentloaded" });
    await page.waitForSelector(".product-card");
    await page.waitForFunction(() => document.querySelector("#typeInput")?.value === "冷暖");
    await waitForVisibleCount(page, EXPECTED_AIRCON_HEAT_COOL_COUNT);

    await selectComboboxOption(page, "#categoryInput", '#categoryOptions [data-value="waterheater"]', "熱水器");
    await page.waitForFunction(() => document.querySelector("#typeInput")?.value === "全部型態");
    if (page.url().includes("type=")) throw new Error(`${name}: switching category did not clear incompatible type`);
    await selectComboboxOption(page, "#typeInput", '#typeOptions [data-value="gas"]', "瓦斯");
    if (!page.url().includes("type=gas")) throw new Error(`${name}: waterheater type was not synchronized to URL`);
    await page.getByRole("button", { name: "重設篩選" }).click();
    await page.waitForFunction(() => document.querySelector("#typeFilterField")?.hidden === true);

    if (!OFFICIAL_SUGGESTED_PRODUCT) {
      throw new Error(`${name}: fixture requires at least one official_suggested aircon or waterheater product`);
    }
    const officialQuery = new URLSearchParams({
      q: OFFICIAL_SUGGESTED_PRODUCT.model,
      category: OFFICIAL_SUGGESTED_PRODUCT.category,
    });
    await page.goto(`${fileUrl}?${officialQuery}`, { waitUntil: "domcontentloaded" });
    await waitForVisibleCount(page, 1);
    await waitForProductCards(page, 1);
    const card = page.locator(".product-card").first();
    if (!await card.getByText("建議售價", { exact: false }).count()) throw new Error(`${name}: official price label is missing`);
    if (!await card.locator(".buy-link", { hasText: "查看官方資料" }).count()) throw new Error(`${name}: official price CTA is not disclosed`);
    await card.locator(".compare-button").click();
    const basisRow = page.locator("#compareTable tr", { has: page.getByRole("rowheader", { name: "價格基準" }) });
    if (!await basisRow.getByText("官方建議售價", { exact: true }).count()) throw new Error(`${name}: comparison price basis is missing`);
    const installationRow = page.locator("#compareTable tr", { has: page.getByRole("rowheader", { name: "安裝" }) });
    if (!await installationRow.locator("td").count()) throw new Error(`${name}: comparison installation disclosure is missing`);
    await assertProductTypeFilters(page, name);
    assertNoRuntimeIssues(page, name);
  } finally {
    await page.close();
  }

  const mobileName = `${name}-mobile`;
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  attachRuntimeIssueCollector(mobile);
  try {
    await mobile.goto(`${fileUrl}?category=aircon&type=heat_cool`, { waitUntil: "domcontentloaded" });
    await mobile.waitForSelector(".product-card");
    await mobile.waitForFunction(() => document.querySelector("#activeFilterCount")?.textContent?.trim() === "2");
    const toggle = mobile.getByRole("button", { name: /^篩選/ });
    await toggle.click();
    await mobile.waitForFunction(() => document.querySelector("#typeFilterField")?.hidden === false);
    if (await mobile.locator("#typeInput").inputValue() !== "冷暖") throw new Error(`${mobileName}: mobile type value is stale`);
    await assertNoHorizontalOverflow(mobile, mobileName);

    await mobile.goto(`${fileUrl}?category=network-switch&type=10g`, { waitUntil: "domcontentloaded" });
    await mobile.waitForSelector(".product-card");
    await mobile.waitForFunction(() => document.querySelector("#typeInput")?.value === "10G（8 埠）");
    await waitForVisibleCount(mobile, EXPECTED_NETWORK_SWITCH_10G_COUNT);
    if (await mobile.locator("#typeInput").inputValue() !== "10G（8 埠）") throw new Error(`${mobileName}: mobile switch speed is stale`);
    if (EXPECTED_NETWORK_SWITCH_COUNT !== 20) throw new Error(`${mobileName}: network-switch fixture count is stale`);
    await assertNoHorizontalOverflow(mobile, `${mobileName}-switch`);
    await assertProductTypeFilters(mobile, mobileName, true);
    assertNoRuntimeIssues(mobile, mobileName);
  } finally {
    await mobile.close();
  }
}

async function runSmokeViewport(browser, name, viewport) {
  const page = await openDashboardPage(browser, name, viewport);
  try {
    await page.fill("#searchInput", "POIEMA");
    await waitForVisibleCount(page, EXPECTED_POIEMA_COUNT);
    await waitForProductCards(page, EXPECTED_POIEMA_COUNT);
    const searchChip = page.locator('#activeFilterChips [data-clear-filter="search"]', { hasText: "POIEMA" });
    if (!await searchChip.count()) throw new Error(`${name}: missing search active filter chip`);
    await searchChip.click();
    await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);
    await waitForProductCards(page, 12);
    await assertNoHorizontalOverflow(page, name);
    assertNoRuntimeIssues(page, name);
    await page.screenshot({ path: path.resolve(screenshotDir, `${name}.png`), fullPage: false });
  } finally {
    await page.close();
  }
}

async function runGarmentCareJourney(browser, name, viewport) {
  const page = await openDashboardPage(browser, name, viewport);
  try {
    if (viewport.width < 700) {
      const filterToggle = page.getByRole("button", { name: /^篩選/ });
      await filterToggle.click();
      await page.waitForFunction(() => (
        document.querySelector("#advancedFilters")
        && !document.querySelector("#advancedFilters").hidden
      ));
    }

    await assertGarmentCareJourney(page, name);
    await assertCoffeeJourney(page, name, { verifyAllImages: viewport.width >= 700 });
    await assertNoHorizontalOverflow(page, name);
    assertNoRuntimeIssues(page, name);
  } finally {
    await page.close();
  }
}

async function runDesktopJourney(browser) {
  const name = "dashboard-desktop";
  const page = await openDashboardPage(browser, name, { width: 1440, height: 1100 });
  try {
    await assertUrlQueryRestore(page, name);
    await assertUrlHashRestore(page, name);

    await page.fill("#searchInput", "POIEMA");
    await waitForVisibleCount(page, EXPECTED_POIEMA_COUNT);
    await waitForProductCards(page, EXPECTED_POIEMA_COUNT);
    await page.fill("#searchInput", "");
    await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);
    await waitForProductCards(page, 12);

    await page.locator("#searchInput").focus();
    await page.locator("#lazySentinel").scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelectorAll(".product-card").length > 12);
    if (!await page.locator("#searchInput").evaluate((node) => document.activeElement === node)) {
      throw new Error(`${name}: automatic lazy loading moved keyboard focus`);
    }
    await page.evaluate(() => new Promise((resolve) => {
      const previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      document.scrollingElement.scrollTop = 0;
      requestAnimationFrame(() => {
        document.documentElement.style.scrollBehavior = previousScrollBehavior;
        resolve();
      });
    }));
    await page.waitForFunction(() => window.scrollY < 2);
    await resetFilters(page);

    await page.getByRole("button", { name: "再載入 40 筆" }).click();
    await waitForProductCards(page, 52);
    await page.waitForFunction(() => document.activeElement === document.querySelector("#loadMoreProducts"));
    await page.getByRole("button", { name: "載入全部" }).click();
    await waitForProductCards(page, EXPECTED_PRODUCT_COUNT);
    if (await page.locator("#loadAllProducts").isVisible()) {
      throw new Error(`${name}: load all button should hide after all products render`);
    }
    const unknownHistoricalLow = await page.locator(".product-card .price-insight", { hasText: "無法判定" }).first().count();
    if (!unknownHistoricalLow) throw new Error(`${name}: missing not-found historical low state`);
    await assertHistoricalLowLayout(page, name);

    await page.fill("#searchInput", "不存在的商品關鍵字");
    await page.waitForFunction(() => document.querySelector("#visibleCount")?.textContent?.trim() === "0");
    const emptyState = page.locator("#productGrid .empty-state");
    if (!await emptyState.getByText("不存在的商品關鍵字", { exact: false }).count()) {
      throw new Error(`${name}: empty state does not echo the search query`);
    }
    if (!await emptyState.getByRole("button", { name: "清除搜尋" }).count()) {
      throw new Error(`${name}: empty state is missing clear-search action`);
    }
    await emptyState.getByRole("button", { name: "重設全部條件" }).click();
    await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);
    await waitForProductCards(page, 12);
    await page.waitForFunction(() => document.activeElement === document.querySelector("#resetFilters"));

    await selectComboboxOption(page, "#categoryInput", '#categoryOptions [data-value="smartlock"]', "電子");
    await waitForVisibleCount(page, EXPECTED_SMARTLOCK_COUNT);
    await page.locator("#brandInput").click();
    const smartLockBrandOptions = await page.$$eval("#brandOptions [data-value]", (options) => options.map((option) => option.dataset.value));
    if (!smartLockBrandOptions.includes("Yale")) throw new Error(`${name}: smart lock brands missing Yale`);
    if (smartLockBrandOptions.includes("ASUS")) throw new Error(`${name}: smart lock brands should not include ASUS`);
    await selectComboboxOption(page, "#brandInput", '#brandOptions [data-value="Yale"]', "Yale");
    await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) > 0);
    await selectComboboxOption(page, "#budgetInput", '#budgetOptions [data-value="mid"]', "均衡");
    await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) > 0);
    await selectComboboxOption(page, "#channelInput", '#channelOptions [data-value="tw"]', "台灣");
    await page.waitForFunction(() => Number(document.querySelector("#visibleCount")?.textContent || 0) > 0);
    await selectComboboxOption(page, "#sortInput", '#sortOptions [data-value="priceAsc"]', "價格低");
    const sortValue = await page.locator("#sortInput").inputValue();
    if (sortValue !== "價格低到高") throw new Error(`${name}: searchable sort did not select priceAsc`);
    await resetFilters(page);

    await selectComboboxOption(page, "#categoryInput", '#categoryOptions [data-value="wifi"]', "無線");
    await waitForVisibleCount(page, EXPECTED_WIFI_COUNT);
    await page.locator("#brandInput").click();
    const routerBrandOptions = await page.$$eval("#brandOptions [data-value]", (options) => options.map((option) => option.dataset.value));
    for (const expected of ["ASUS", "TP-Link", "Aruba", "UniFi"]) {
      if (!routerBrandOptions.includes(expected)) throw new Error(`${name}: router brands missing ${expected}`);
    }
    if (routerBrandOptions.includes("Yale")) throw new Error(`${name}: router brands should not include Yale`);
    await page.locator("#searchInput").click();
    await page.waitForFunction(() => document.querySelector("#brandOptions")?.hidden);
    await resetFilters(page);

    await page.getByRole("button", { name: `Soundbar ${EXPECTED_SOUNDBAR_COUNT}` }).click();
    await waitForVisibleCount(page, EXPECTED_SOUNDBAR_COUNT);
    await page.getByRole("button", { name: "再載入 40 筆" }).click();
    await waitForProductCards(page, EXPECTED_SOUNDBAR_COUNT);
    if (await page.locator("#loadMoreProducts").isVisible()) {
      throw new Error(`${name}: final manual batch should hide the load-more button`);
    }
    await page.waitForFunction(() => document.activeElement === document.querySelector("#productListHeading"));
    await page.locator("#brandInput").click();
    const soundbarBrandOptions = await page.$$eval("#brandOptions [data-value]", (options) => options.map((option) => option.dataset.value));
    if (!soundbarBrandOptions.includes("Marshall")) throw new Error(`${name}: soundbar brands missing Marshall`);
    await selectComboboxOption(page, "#brandInput", '#brandOptions [data-value="Marshall"]', "Marshall");
    await page.waitForFunction(() => document.querySelector("#visibleCount")?.textContent?.trim() === "2");
    await waitForProductCards(page, 2);
    const marshallSoundbarCount = await page.locator(".product-card", { hasText: "Marshall" }).count();
    if (marshallSoundbarCount !== 2) throw new Error(`${name}: expected 2 Marshall soundbars, got ${marshallSoundbarCount}`);
    const marshallCompareButton = page.locator(".compare-button").first();
    const marshallDetails = page.locator(".product-card details.card-details").first();
    await marshallDetails.locator("summary").click();
    if (!await marshallDetails.evaluate((node) => node.open)) throw new Error(`${name}: compare target details did not open`);
    await marshallCompareButton.scrollIntoViewIfNeeded();
    await marshallCompareButton.click();
    await page.waitForFunction(() => document.querySelector("#compareCount")?.textContent?.trim() === "1");
    await page.waitForFunction(() => document.activeElement === document.querySelector(".compare-button"));
    if (!await page.locator("#compareTray").isVisible()) throw new Error(`${name}: desktop compare tray is not visible`);
    if (!await page.locator(".product-card details.card-details").first().evaluate((node) => node.open)) {
      throw new Error(`${name}: product details closed after compare render`);
    }
    const compareRows = await page.locator("#compareTable table tr").count();
    if (compareRows < 3) throw new Error(`${name}: compare table did not render`);
    const releaseCompareRows = await page.locator("#compareTable tr", { hasText: "上市/發售" }).count();
    if (releaseCompareRows !== 1) throw new Error(`${name}: compare table missing release date row`);
    const historicalCompareRows = await page.locator("#compareTable tr", { hasText: "歷史最低價 / 入手時機" }).count();
    if (historicalCompareRows !== 1) throw new Error(`${name}: compare table missing historical low row`);
    await assertIssueResearchCompareRow(page, name);
    await assertHistoricalLowCompareLayout(page, name);
    await assertSingleCompareFitsViewport(page, name);
    await assertCompareRowHeaders(page, name);
    await page.fill("#searchInput", "不存在的比較商品");
    await page.waitForFunction(() => document.querySelector("#visibleCount")?.textContent?.trim() === "0");
    await removeOnlyComparison(page);
    await page.waitForFunction(() => document.activeElement === document.querySelector("#comparePanel h2"));
    await resetFilters(page);

    await page.locator("#topPicks [data-focus-product]").nth(14).focus();
    await page.keyboard.press("Space");
    await page.waitForFunction(() => document.querySelectorAll(".product-card").length >= 15);
    await page.waitForFunction(() => document.querySelector(".product-card.is-targeted"));
    const targetedCardVisible = await page.locator(".product-card.is-targeted").isVisible();
    if (!targetedCardVisible) throw new Error(`${name}: top pick target card is not visible`);
    const targetedHeadingFocused = await page.locator(".product-card.is-targeted h3").evaluate((node) => document.activeElement === node);
    if (!targetedHeadingFocused) throw new Error(`${name}: top pick target heading did not receive focus`);

    await page.getByLabel("滑動到最下面").click();
    await page.waitForFunction(() => window.scrollY > 200);
    await page.getByLabel("滑動到最上面").click();
    await page.waitForFunction(() => window.scrollY < 20);
    await assertNoHorizontalOverflow(page, name);
    await assertProductImagesStayInsideWrap(page, name);
    assertNoRuntimeIssues(page, name);
    await page.screenshot({ path: path.resolve(screenshotDir, `${name}.png`), fullPage: false });
  } finally {
    await page.close();
  }
}

async function runMobileJourney(browser) {
  const name = "dashboard-mobile";
  const page = await openDashboardPage(browser, name, { width: 390, height: 844 });
  try {
    const filterToggle = page.getByRole("button", { name: /^篩選/ });
    await page.fill("#searchInput", "不存在的行動版商品");
    await page.waitForFunction(() => document.querySelector("#visibleCount")?.textContent?.trim() === "0");
    await page.getByRole("button", { name: "重設全部條件" }).click();
    await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);
    await page.waitForFunction(() => document.activeElement === document.querySelector("#filterToggle"));
    await filterToggle.click();
    let expanded = await filterToggle.getAttribute("aria-expanded");
    if (expanded !== "true") throw new Error(`${name}: mobile filter did not expand`);
    if (!await page.locator("#advancedFilters").isVisible()) {
      throw new Error(`${name}: mobile filter panel hidden after expand`);
    }

    await selectComboboxOption(page, "#categoryInput", '#categoryOptions [data-value="soundbar"]', "Soundbar");
    await waitForVisibleCount(page, EXPECTED_SOUNDBAR_COUNT);
    await selectComboboxOption(page, "#brandInput", '#brandOptions [data-value="Marshall"]', "Marshall");
    await page.waitForFunction(() => document.querySelector("#visibleCount")?.textContent?.trim() === "2");
    await waitForProductCards(page, 2);
    const activeChipCount = await page.locator("#activeFilterChips [data-clear-filter]").count();
    if (activeChipCount < 2) throw new Error(`${name}: mobile active filter chips missing selected filters`);
    await filterToggle.click();
    await page.waitForFunction(() => document.querySelector("#advancedFilters")?.hidden);
    const collapsedFilterCount = Number(await page.locator("#activeFilterCount").innerText());
    if (collapsedFilterCount < 2) throw new Error(`${name}: collapsed filter count did not reflect active chips`);
    await page.locator('#activeFilterChips [data-clear-filter="brand"]').click();
    await waitForVisibleCount(page, EXPECTED_SOUNDBAR_COUNT);
    await page.waitForFunction(() => document.activeElement === document.querySelector("#filterToggle"));
    await filterToggle.click();
    await page.waitForFunction(() => document.querySelector("#advancedFilters") && !document.querySelector("#advancedFilters").hidden);
    await selectComboboxOption(page, "#brandInput", '#brandOptions [data-value="Marshall"]', "Marshall");
    await page.waitForFunction(() => document.querySelector("#visibleCount")?.textContent?.trim() === "2");
    const compareButton = page.locator(".compare-button").first();
    await compareButton.scrollIntoViewIfNeeded();
    await compareButton.click();
    await page.waitForFunction(() => document.querySelector("#compareCount")?.textContent?.trim() === "1");
    await assertIssueResearchCompareRow(page, name);
    await assertHistoricalLowCompareLayout(page, name);
    await assertSingleCompareFitsViewport(page, name);
    await assertCompareRowHeaders(page, name);
    await removeOnlyComparison(page);
    await resetFilters(page);

    await assertCommonIssueJourney(page, name);

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "auto" }));
    await page.fill("#searchInput", "WWEB10701BS");
    await page.waitForFunction(() => document.querySelector("#visibleCount")?.textContent?.trim() === "1");
    await waitForProductCards(page, 1);
    await page.locator(".product-card").first().evaluate((card) => {
      const rect = card.getBoundingClientRect();
      window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - 64), behavior: "auto" });
    });
    await page.waitForFunction(() => {
      const card = document.querySelector(".product-card");
      if (!card) return false;
      const top = card.getBoundingClientRect().top;
      return top >= 48 && top <= 96;
    });
    await waitForImages(page).catch(() => undefined);
    await assertProductImagesStayInsideWrap(page, `${name} WWEB10701BS`);
    await page.screenshot({ path: path.resolve(screenshotDir, `${name}-wweb10701bs.png`), fullPage: false });
    await page.fill("#searchInput", "");
    await waitForVisibleCount(page, EXPECTED_PRODUCT_COUNT);
    await waitForProductCards(page, 12);

    await assertMobileFloatingControlsDoNotOverlap(page, name);
    await assertMobileDockClearance(page, name);
    await page.getByLabel("滑動到最下面").click();
    await page.waitForFunction(() => window.scrollY > 200);
    await page.getByLabel("滑動到最上面").click();
    await page.waitForFunction(() => window.scrollY < 20);

    if (await filterToggle.getAttribute("aria-expanded") === "true") {
      await filterToggle.click();
      await page.waitForFunction(() => document.querySelector("#advancedFilters")?.hidden);
    }
    await filterToggle.click();
    expanded = await filterToggle.getAttribute("aria-expanded");
    if (expanded !== "true") throw new Error(`${name}: mobile filter did not expand after reset`);
    await filterToggle.click();
    const collapsed = await filterToggle.getAttribute("aria-expanded");
    if (collapsed !== "false") throw new Error(`${name}: mobile filter did not collapse`);

    await assertNoHorizontalOverflow(page, name);
    await assertHistoricalLowLayout(page, name);
    assertNoRuntimeIssues(page, name);
    await page.screenshot({ path: path.resolve(screenshotDir, `${name}.png`), fullPage: false });
  } finally {
    await page.close();
  }
}


module.exports = {
  runProductLoadSchedulingJourney,
  runDelayedInitializationCategoryJourney,
  runCoffeeFragmentJourney,
  runInitializationFailureJourney,
  runExhaustiveViewport,
  runSmokeViewport,
  runGarmentCareJourney,
  runTypeFilterJourney,
  runDesktopJourney,
  runMobileJourney,
};
