const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { SITE_URL, publicUrls } = require("./geo-config");
const { classify, inspectGoogleIndex } = require("./inspect-google-index");
const { readDashboardProducts } = require("./read-dashboard-products");

const token = "test-token";
const urls = [SITE_URL, `${SITE_URL}categories/tv/`];
const pass = {
  verdict: "PASS",
  robotsTxtState: "ALLOWED",
  indexingState: "INDEXING_ALLOWED",
  pageFetchState: "SUCCESSFUL",
  lastCrawlTime: "2026-12-01T23:42:00.123456789Z",
};
const answer = (indexStatusResult) => Response.json({ inspectionResult: { indexStatusResult } });
const wait = async () => {};

test("inspect only the canonical homepage and category URLs with the existing property", async () => {
  const seen = [];
  const result = await inspectGoogleIndex(token, { request: async (url, options) => {
    assert.equal(url, "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect");
    assert.equal(options.method, "POST");
    assert.equal(options.headers.Authorization, `Bearer ${token}`);
    assert.equal(options.redirect, "error");
    assert.ok(options.signal instanceof AbortSignal);
    const payload = JSON.parse(options.body);
    assert.equal(payload.languageCode, "en-US");
    assert.equal(payload.siteUrl, "https://appliance.riverye.com/");
    seen.push(payload.inspectionUrl);
    return answer({ ...pass, googleCanonical: payload.inspectionUrl });
  }, wait });
  assert.deepEqual(seen, publicUrls(readDashboardProducts().categories));
  assert.equal(seen.length, 38);
  assert.equal(result.warning, false);
  assert.match(result.summary, /38\/38 · indexed 38/);
  assert.match(result.markdown, /\/categories\/tv\/.*indexed.*2026-12-01.*allowed.*allowed.*OK.*same/);
});

test("an indexed verdict must not hide a crawl, noindex, fetch or canonical issue", async () => {
  for (const [key, value] of [
    ["robotsTxtState", "DISALLOWED"], ["indexingState", "BLOCKED_BY_HTTP_HEADER"],
    ["indexingState", "BLOCKED_BY_META_TAG"], ["pageFetchState", "SOFT_404"],
    ["pageFetchState", "REDIRECT_ERROR"], ["pageFetchState", "SERVER_ERROR"],
    ["googleCanonical", "https://example.org/"], ["userCanonical", urls[1]],
  ]) {
    const row = classify(SITE_URL, { ...pass, [key]: value });
    assert.equal(row.status, "indexed");
    assert.equal(row.technical, true);
  }
  const result = await inspectGoogleIndex(token, { urls, request: async () => answer({ ...pass, pageFetchState: "SOFT_404" }) });
  assert.ok(result.warning);
  assert.match(result.summary, /indexed 2 .*technical issues 2/);
  assert.match(result.markdown, /soft 404/);
});

test("distinguish exclusions from missing crawl data and never include arbitrary API strings", async () => {
  assert.equal(classify(SITE_URL, { verdict: "NEUTRAL", coverageState: "URL is unknown to Google" }).status, "unknown");
  assert.equal(classify(SITE_URL, { verdict: "FAIL" }).status, "other not indexed");
  assert.equal(classify(SITE_URL, { verdict: "NEUTRAL", coverageState: "Discovered - currently not indexed" }).status, "discovered not indexed");
  const unsafe = "secret\n::error::untrusted | [link](https://example.org/)";
  const result = await inspectGoogleIndex(token, { urls, request: async (_url, { body }) =>
    answer(JSON.parse(body).inspectionUrl === SITE_URL ? {
      ...pass, verdict: "NEUTRAL", coverageState: "Crawled - currently not indexed",
    } : {
      verdict: "VERDICT_UNSPECIFIED", googleCanonical: unsafe, userCanonical: unsafe,
      coverageState: unsafe, referringUrls: [unsafe], sitemap: [unsafe],
      lastCrawlTime: unsafe, pageFetchState: unsafe, indexingState: unsafe, robotsTxtState: unsafe,
    }) });
  assert.ok(result.warning);
  assert.match(result.summary, /crawled not indexed 1 .*unknown 1 .*technical issues 1/);
  assert.match(result.markdown, /crawled not indexed.*allowed.*allowed.*OK/);
  assert.match(result.markdown, /unknown.*—.*unknown.*unknown.*unknown.*Google differs, declared differs/);
  assert.doesNotMatch(JSON.stringify(result), /untrusted|secret|example.org|test-token/);
});

test("retry a transient failure once per URL, preserve results and count unreadable responses separately", async () => {
  let calls = 0;
  const result = await inspectGoogleIndex(token, { urls, wait, request: async () => {
    calls++;
    if (calls === 1) return new Response(token, { status: 503 });
    if (calls === 2) return answer(pass);
    if (calls === 3) throw new Error(token);
    return answer({});
  } });
  assert.equal(calls, 4);
  assert.match(result.markdown, /Inspection unavailable for \/categories\/tv\//);
  assert.match(result.summary, /1\/2 · indexed 1 .*unknown 0 .*unverified 1/);
  assert.ok(result.warning);
  assert.doesNotMatch(JSON.stringify(result), /test-token/);
});

test("stop on denied credentials, quota or budget exhaustion", async () => {
  for (const status of [401, 403, 429]) {
    let calls = 0;
    const result = await inspectGoogleIndex(token, { urls, wait, request: async () => {
      calls++;
      return new Response(token, { status });
    } });
    assert.equal(calls, 1);
    assert.match(result.summary, /unverified 2 · (unauthorized|access or quota|quota)/);
    assert.doesNotMatch(JSON.stringify(result), /test-token/);
  }
  let calls = 0;
  const request = async () => { calls++; throw new Error(token); };
  await inspectGoogleIndex("", { urls, wait, request });
  await inspectGoogleIndex(token, { urls, wait, request, deadline: AbortSignal.abort() });
  for (const invalid of ["https://example.org/", `${SITE_URL}categories/tv/?private`, `${SITE_URL}categories/../`, SITE_URL]) {
    await assert.rejects(inspectGoogleIndex(token, { urls: [SITE_URL, invalid], wait, request }), /Invalid canonical/);
  }
  assert.equal(calls, 0);
  const failed = await inspectGoogleIndex(token, { wait, request });
  assert.equal(calls, 6);
  assert.match(failed.summary, /unverified 38 · inspection unavailable/);
});

test("probe once before bounded parallel reads, maintain sitemap order and stop scheduling after quota", async () => {
  const list = publicUrls(readDashboardProducts().categories);
  let pending = 0, peak = 0, calls = 0;
  const result = await inspectGoogleIndex(token, { urls: list, wait, request: async (_url, { body }) => {
    const i = calls++;
    peak = Math.max(peak, ++pending);
    await new Promise((resolve) => setImmediate(resolve));
    if (i === 0) assert.equal(calls, 1);
    pending--;
    if (i === 3) return new Response("", { status: 503 }); // Do not retry after the concurrent 429.
    return i === 2 ? new Response("", { status: 429 }) : answer({ ...pass, googleCanonical: JSON.parse(body).inspectionUrl });
  } });
  assert.equal(peak, 5);
  assert.equal(calls, 6);
  assert.match(result.summary, /4\/38 .*quota/);
  assert.ok(result.markdown.indexOf("/categories/tv/") < result.markdown.indexOf("/categories/circulator/"));
});

test("report safe failure reasons without disclosing exception text", async () => {
  for (const [error, label] of [[new DOMException(token, "TimeoutError"), "timeout"], [new Error(token), "network"]]) {
    const result = await inspectGoogleIndex(token, { urls, wait, request: async () => { throw error; } });
    assert.ok(result.summary.includes(label));
    assert.doesNotMatch(JSON.stringify(result), /test-token/);
  }
});

test("only the inspection after sitemap submission can fail without blocking deployment", () => {
  const workflow = readFileSync(`${__dirname}/../.github/workflows/pages.yml`, "utf8");
  const submit = "run: node tools/submit-google-sitemap.js";
  const inspect = "run: timeout 180s node tools/inspect-google-index.js || echo";
  assert.ok(workflow.indexOf(submit) >= 0 && workflow.indexOf(inspect) > workflow.indexOf(submit));
  const between = workflow.slice(workflow.indexOf(submit), workflow.indexOf(inspect));
  assert.equal(between.split("\n")[0].trim(), submit);
  assert.ok(between.includes("GOOGLE_ACCESS_TOKEN: ${{ steps.google.outputs.access_token }}"));
  assert.doesNotMatch(between, /always\(\)|continue-on-error/);
});
