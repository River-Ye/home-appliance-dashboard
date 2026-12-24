const fs = require("node:fs");
const path = require("node:path");
const { setTimeout: sleep } = require("node:timers/promises");
const { SITE_URL, GOOGLE_VERIFICATION_FILE, publicUrls } = require("./geo-config");
const { readDashboardProducts } = require("./read-dashboard-products");

const contentTypes = {
  ".css": ["text/css"],
  ".html": ["text/html"],
  ".js": ["application/javascript", "text/javascript"],
  ".txt": ["text/plain"],
  ".xml": ["application/xml", "text/xml"],
};

async function assertPublished(url, response, expected) {
  if (response.status !== 200) throw new Error(`HTTP ${response.status}`);
  if (response.redirected) throw new Error("Unexpected redirect");
  const type = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  const types = contentTypes[url.endsWith("/") ? ".html" : path.extname(new URL(url).pathname)];
  if (!types.includes(type)) throw new Error(`Unexpected Content-Type: ${type}`);
  const robots = response.headers.get("x-robots-tag") || "";
  if (/\b(noindex|none|nofollow|unavailable_after)\b/i.test(robots)) throw new Error(`X-Robots-Tag: ${robots}`);
  if (!Buffer.from(await response.arrayBuffer()).equals(Buffer.from(expected))) {
    throw new Error("Published content differs from checkout");
  }
}

async function main() {
  const { categories, meta } = readDashboardProducts();
  const pages = publicUrls(categories);
  const scripts = [
    ...fs.readdirSync(path.join(__dirname, "../assets/js")).filter((file) => file.endsWith(".js")).map((file) => `assets/js/${file}`),
    ...categories.map(({ id }) => `products/${id}.js`),
  ];
  const styles = ["assets/css/app.css", "assets/css/tokens.css", "assets/css/editorial.css"];
  let pending = [
    ...pages, `${SITE_URL}index.html`, `${SITE_URL}robots.txt`, `${SITE_URL}sitemap.xml`,
    `${SITE_URL}${GOOGLE_VERIFICATION_FILE}`,
    ...[...scripts, ...styles].map((file) => `${SITE_URL}${file}?v=${encodeURIComponent(meta.cacheVersion)}`),
  ];
  // Retry only failed URLs across the 600-second Pages cache lifetime.
  for (const delay of [0, 5, 15, 30, 60, 120, 180, 210]) {
    await sleep(delay * 1000);
    const failed = [];
    for (let i = 0; i < pending.length; i += 5) {
      await Promise.all(pending.slice(i, i + 5).map(async (url) => {
        const { origin, pathname } = new URL(url);
        if (origin !== new URL(SITE_URL).origin) throw new Error(`Unexpected origin: ${origin}`);
        const file = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
        const expected = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
        try {
          const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(10000) });
          await assertPublished(url, response, expected);
        } catch (error) {
          console.error(`${url}: ${error.message}`);
          failed.push(url);
        }
      }));
    }
    if (!failed.length) {
      console.log(`Verified ${pages.length} canonical pages, index.html, robots.txt, sitemap.xml, Google verification file, ${scripts.length} scripts and ${styles.length} stylesheets against checkout`);
      return;
    }
    pending = failed;
  }
  throw new Error(`Deployment check failed for ${pending.length} URLs after retries`);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { assertPublished };
