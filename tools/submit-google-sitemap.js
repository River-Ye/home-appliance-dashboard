const { setTimeout: sleep } = require("node:timers/promises");
const { SITE_URL } = require("./geo-config");

const sitemap = `${SITE_URL}sitemap.xml`;
const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/sitemaps/${encodeURIComponent(sitemap)}`;

async function submitGoogleSitemap(token, request = fetch, wait = sleep) {
  if (!token?.trim()) throw new Error("GOOGLE_ACCESS_TOKEN is required");
  async function call(method) {
    const response = await request(endpoint, {
      method,
      headers: { Authorization: `Bearer ${token}` },
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    }).catch(() => { throw new Error(`Google Search Console ${method} request failed`); });
    if (!response.ok) throw new Error(`Google Search Console ${method} failed (HTTP ${response.status})`);
    return response;
  }

  // Search Console may only report whole seconds.
  const started = Math.floor(Date.now() / 1000) * 1000;
  const put = await call("PUT");
  for (const delay of [0, 2000, 5000, 10000, 20000]) {
    if (delay) await wait(delay);
    const response = await call("GET");
    const receipt = await response.json().catch(() => { throw new Error("Invalid Google sitemap response"); });
    if (receipt?.path !== sitemap) throw new Error("Unexpected Google sitemap path");
    const submitted = Date.parse(receipt.lastSubmitted);
    if (!Number.isFinite(submitted) || submitted < started || submitted > Date.now() + 5000) continue;
    if (receipt.errors != null && ![0, "0"].includes(receipt.errors)) throw new Error("Google Search Console reported sitemap errors");
    const pending = typeof receipt.isPending === "boolean" ? receipt.isPending : "unknown";
    const web = receipt.contents?.find((item) => item.type === "web")?.submitted;
    return `Google Search Console confirmed ${sitemap} (PUT ${put.status}, GET ${response.status})`
      + ` lastSubmitted=${new Date(submitted).toISOString()} isPending=${pending}`
      + ` errors=${receipt.errors ?? "unknown"} web=${web == null ? "unknown" : Number(web)}`;
  }
  throw new Error("Google Search Console did not confirm a fresh lastSubmitted timestamp");
}

if (require.main === module) {
  submitGoogleSitemap(process.env.GOOGLE_ACCESS_TOKEN).then(console.log).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { submitGoogleSitemap };
