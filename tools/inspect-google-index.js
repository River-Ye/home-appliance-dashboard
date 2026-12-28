const { appendFileSync } = require("node:fs");
const { setTimeout: sleep } = require("node:timers/promises");
const { SITE_URL } = require("./geo-config");
const { readSitemapUrls } = require("./submit-indexnow");

const endpoint = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect";
const fetchIssues = new Map([
  ["SOFT_404", "soft 404"], ["NOT_FOUND", "404"], ["ACCESS_DENIED", "401"],
  ["ACCESS_FORBIDDEN", "403"], ["BLOCKED_4XX", "4xx"], ["SERVER_ERROR", "5xx"],
  ["REDIRECT_ERROR", "redirect error"], ["BLOCKED_ROBOTS_TXT", "robots block"],
  ["INTERNAL_CRAWL_ERROR", "crawl error"], ["INVALID_URL", "invalid URL"],
]);
const indexBlocks = new Map([
  ["BLOCKED_BY_META_TAG", "meta noindex"],
  ["BLOCKED_BY_HTTP_HEADER", "header noindex"],
  ["BLOCKED_BY_ROBOTS_TXT", "robots block"],
]);

// Google's indexed snapshot can predate this deployment. Keep the verdict
// separate from fetch, directives and canonical problems even when it passes.
function classify(url, result) {
  const { verdict, coverageState, lastCrawlTime, robotsTxtState, indexingState,
    pageFetchState, googleCanonical, userCanonical } = result;
  let status = "unknown";
  if (verdict === "PASS") status = "indexed";
  else if (/^crawled\s*[-–—]\s*currently not indexed$/i.test(coverageState)) status = "crawled not indexed";
  else if (/^discovered\s*[-–—]\s*currently not indexed$/i.test(coverageState)) status = "discovered not indexed";
  else if (!/^url is unknown to google$/i.test(coverageState) && ["FAIL", "NEUTRAL"].includes(verdict)) status = "other not indexed";

  const robots = robotsTxtState === "DISALLOWED" ? "blocked" : robotsTxtState === "ALLOWED" ? "allowed" : "unknown";
  const indexing = indexBlocks.get(indexingState) || (indexingState === "INDEXING_ALLOWED" ? "allowed" : "unknown");
  const fetched = fetchIssues.get(pageFetchState) || (pageFetchState === "SUCCESSFUL" ? "OK" : "unknown");
  const canonical = [googleCanonical && googleCanonical !== url && "Google differs",
    userCanonical && userCanonical !== url && "declared differs"].filter(Boolean).join(", ");
  const technical = robots === "blocked" || indexBlocks.has(indexingState) || fetchIssues.has(pageFetchState) || !!canonical;
  const date = typeof lastCrawlTime === "string" && /^\d{4}-\d{2}-\d{2}T\d\d:\d\d:\d\d(?:\.\d{1,9})?Z$/.test(lastCrawlTime)
    && Number.isFinite(Date.parse(lastCrawlTime)) ? lastCrawlTime.slice(0, 10) : "—";
  return { path: new URL(url).pathname, status, date, robots, indexing, fetched, technical,
    canonical: canonical || (googleCanonical === url ? "same" : "unknown") };
}

async function inspect(url, token, request, wait, deadline, stopReason) {
  let failure;
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt) await wait(500);
    if (stopReason()) return { stop: stopReason() };
    if (deadline.aborted) return { stop: "time limit" };
    try {
      const response = await request(endpoint, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        redirect: "error",
        signal: AbortSignal.any([deadline, AbortSignal.timeout(25000)]),
        body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE_URL, languageCode: "en-US" }),
      });
      if (response.ok) {
        const result = (await response.json())?.inspectionResult?.indexStatusResult;
        if ([result?.verdict, result?.coverageState, result?.pageFetchState].some((value) =>
          typeof value === "string" && value.trim())) return { row: classify(url, result) };
        failure = "empty response";
      } else {
        if (response.status === 429) return { stop: "quota" };
        if (response.status === 401) return { stop: "unauthorized" };
        if (response.status === 403) return { stop: "access or quota" };
        if (response.status < 500 && response.status !== 408) return { stop: "request rejected" };
        failure = response.status === 408 ? "timeout" : "server error";
      }
    } catch (error) {
      // Network errors, aborted bodies and malformed JSON must never reach the log.
      if (deadline.aborted) return { stop: "time limit" };
      if (error?.name === "TimeoutError" || error?.cause?.code === "UND_ERR_CONNECT_TIMEOUT") failure = "timeout";
      else failure = error instanceof SyntaxError ? "invalid JSON" : "network";
    }
  }
  return { failure };
}

async function inspectGoogleIndex(token, {
  urls = readSitemapUrls(), request = fetch, wait = sleep, deadline = AbortSignal.timeout(165000),
} = {}) {
  if (!urls.length || new Set(urls).size !== urls.length || !urls.every((url) =>
    url === SITE_URL || (url.startsWith(SITE_URL) && /^categories\/[a-z0-9-]+\/$/.test(url.slice(SITE_URL.length))))) {
    throw new Error("Invalid canonical URL list");
  }
  const rows = [];
  const failedPaths = [];
  const failures = new Set();
  let stop = token?.trim() ? "" : "no token";
  let consecutiveFailures = 0;
  // Check access on a single URL before parallel reads. Finish only the in-flight
  // batch if Google reports a quota or permission problem.
  for (let i = 0; !stop && i < urls.length;) {
    const batch = urls.slice(i, i + (rows.length ? 5 : 1));
    const results = await Promise.all(batch.map(async (url) => {
      const result = await inspect(url, token, request, wait, deadline, () => stop);
      if (result.stop && !stop) stop = result.stop;
      return result;
    }));
    for (const [index, result] of results.entries()) {
      if (result.row) {
        rows.push(result.row);
        consecutiveFailures = 0;
      } else if (!result.stop) {
        failures.add(result.failure);
        failedPaths.push(new URL(batch[index]).pathname);
        if (++consecutiveFailures >= 3 && !stop) stop = "inspection unavailable";
      }
    }
    i += batch.length;
  }

  const counts = ["indexed", "crawled not indexed", "discovered not indexed", "other not indexed", "unknown"]
    .map((status) => `${status} ${rows.filter((row) => row.status === status).length}`);
  const issues = rows.filter((row) => row.technical).length;
  const summary = [`Google index snapshot ${rows.length}/${urls.length}`, ...counts, `technical issues ${issues}`,
    `unverified ${urls.length - rows.length}`, stop, ...failures].filter(Boolean).join(" · ");
  const markdown = [
    "### Google Search Console URL Inspection", "", summary, "",
    ...(failedPaths.length ? [`Inspection unavailable for ${failedPaths.join(", ")}`, ""] : []),
    "| Path | Index status | Last crawl (UTC) | Robots | Indexing rule | Fetch | Canonical |",
    "| --- | --- | --- | --- | --- | --- | --- |",
    ...rows.map((r) => `| \`${r.path}\` | ${r.status} | ${r.date} | ${r.robots} | ${r.indexing} | ${r.fetched} | ${r.canonical} |`),
    "",
  ].join("\n");
  return { markdown, summary, warning: rows.length !== urls.length || issues > 0 || rows.some((r) => r.status !== "indexed") };
}

if (require.main === module) {
  inspectGoogleIndex(process.env.GOOGLE_ACCESS_TOKEN).then(({ markdown, summary, warning }) => {
    if (process.env.GITHUB_STEP_SUMMARY) {
      console.log(`${warning ? "::warning::" : ""}${summary}`);
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown);
    } else {
      console.log(markdown);
    }
  }).catch(() => console.log("::warning::Google index inspection unavailable"));
}

module.exports = { classify, inspectGoogleIndex };
