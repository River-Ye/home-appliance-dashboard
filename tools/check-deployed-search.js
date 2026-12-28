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

function attributes(text) {
  const pairs = text.matchAll(/[\s;]([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s;"'<>]+))/g);
  return Object.fromEntries(Array.from(pairs, ([, key, double, single, token]) => (
    [key.toLowerCase(), double ?? single ?? token]
  )));
}

function restrictsIndexing(value) {
  return /\b(noindex|none|nofollow|unavailable_after)\b/i.test(value.replace(/max-image-preview\s*:\s*none\b/gi, ""));
}

function assertPageIndexability(page, canonical, html, linkHeader) {
  const isCanonical = (rel) => rel?.toLowerCase().split(/\s+/).includes("canonical");
  const links = [];
  for (const [tag, name] of html.matchAll(/<(meta|link)\b[^>]*>/gi)) {
    const attrs = attributes(tag);
    if (name.toLowerCase() === "link") {
      if (isCanonical(attrs.rel)) links.push(attrs.href);
    } else if (/^(robots|googlebot)$/i.test(attrs.name) && restrictsIndexing(attrs.content || "")) {
      throw new Error("Restrictive " + attrs.name + " meta tag: " + attrs.content);
    }
  }
  if (links.length !== 1 || links[0] !== canonical) throw new Error("Expected a single HTML canonical: " + canonical);

  // A Link header can contain multiple targets and commas inside URLs or quoted values.
  for (const [, target, params] of linkHeader.matchAll(/<([^>]*)>((?:[^",]|"(?:\\.|[^"\\])*")*)/g)) {
    if (isCanonical(attributes(params).rel) && new URL(target, page).href !== canonical) {
      throw new Error("Conflicting HTTP canonical: " + target);
    }
  }
}

async function assertPublished(url, response, expected) {
  const page = new URL(url);
  const alias = page.pathname.endsWith("/index.html");
  const canonical = new URL("./", page).href;
  // The directory URL is independently checked and must itself serve the full page.
  if (alias && [301, 302, 303, 307, 308].includes(response.status)) {
    const location = response.headers.get("location");
    if (location && new URL(location, page).href === canonical) return;
  }
  if (response.status !== 200) throw new Error(`HTTP ${response.status}`);
  if (response.redirected) throw new Error("Unexpected redirect");
  const type = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  const types = contentTypes[page.pathname.endsWith("/") ? ".html" : path.extname(page.pathname)];
  if (!types.includes(type)) throw new Error(`Unexpected Content-Type: ${type}`);
  const robots = response.headers.get("x-robots-tag") || "";
  if (restrictsIndexing(robots)) throw new Error(`X-Robots-Tag: ${robots}`);
  const body = Buffer.from(await response.arrayBuffer());
  if (!body.equals(Buffer.from(expected))) {
    throw new Error("Published content differs from checkout");
  }
  if (alias || page.pathname.endsWith("/")) {
    assertPageIndexability(page, canonical, body.toString(), response.headers.get("link") || "");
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
