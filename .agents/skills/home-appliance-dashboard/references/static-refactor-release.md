# Static Refactor And Release

Use this reference for frontend refactors, validation-tool changes, docs drift prevention, and GitHub Pages releases.

## Static App Constraints

- Keep the project dependency-light and buildless. `index.html` must remain directly openable and GitHub Pages must serve static files.
- Preserve app script order: `config.js`, utility/logic modules, `product-loader.js`, then `main.js`. The independent `ads.js` loader must remain production-hostname gated and must not run on `file://` or localhost.
- Maintain homepage styles in the modular CSS sources. `assets/css/app.css` is a generated, concatenated performance bundle; regenerate it and never hand-edit it.
- Keep product data in `products/*.js`; do not move bulk product data into `assets/js/*.js`.
- `product-loader.js` should load `products/<category>.js?v=<meta.cacheVersion>` from `categories`, so adding a category should not require editing `index.html` product script tags.

## Generated GEO Surfaces

- Generate exactly one static guide per configured category (currently 37) at `/categories/<id>/` from `assets/js/config.js`, `products/*.js`, and the manually maintained editorial source `tools/category-guides.js`. Each guide keeps five detailed recommendations and a compact initial-HTML index covering every exact model in that category, so discovery does not depend on homepage JavaScript.
- After changing products, categories, category guides, or homepage CSS sources, run `npm run generate:categories`. The generated outputs are `assets/css/app.css`, `categories/<id>/index.html`, `sitemap.xml`, `llms.txt`, and the `geo-structured-data` / `geo-category-links` blocks in `index.html`; never hand-edit them.
- Keep the shared site name, homepage title, description, H1, and AI disclosure contract in `tools/geo-config.js` so visible copy, metadata, JSON-LD, generated guides, and `llms.txt` remain aligned.
- Keep category-guide links back to the dashboard on `/#category=<id>` fragment state. Do not emit crawlable `index.html?category=...` links; preserve that fragment before asynchronous product loading and keep existing query-based shared URLs working in `assets/js/url-state.js`.
- Run `npm run check:geo` to catch missing or extra category pages, output drift, metadata and structured-data errors, unsafe links, unauthorized tracking, Pages artifact omissions, and IndexNow contract failures.
- Keep counts out of hand-written guides. Derive price comparisons from confirmed Taiwan TWD retailer quotes only, excluding retained, preorder and suggested prices. Preserve model links through interactive rendering and test back/forward navigation.
- Keep the generated `geo-top-picks` links usable without JavaScript. Generate with the catalog's immutable `baselineRef` available so unchanged category pages retain their previous sitemap and JSON-LD modification dates.
- `llms.txt` is supplemental context for crawlers and AI systems. It is not a ranking standard and does not guarantee indexing, ranking, or citation.
- Publish all six evidence files with Pages: `release_date_research.json`, `historical_price_research.json`, `dimension_research.json`, `product_issue_research.json`, `product_issue_report_evidence.json`, and `product_issue_review_manifest.json`.
- Do not add per-product thin pages or new analytics, conversion tracking, or other tracking as part of GEO work.

## Refactor Safety

- Before refactoring UI behavior, run `npm run check` for a clean baseline.
- Prefer pure logic tests in `tools/check-logic.js` for sorting, filtering, formatting, and loader URL behavior.
- Keep browser journeys in `tools/dashboard-ui-journeys.js` and shared layout/assertion helpers in `tools/dashboard-ui-assertions.js`.
- Keep data-contract constants in `tools/dashboard-contract.js`; update `assets/js/config.js` `meta` and docs together.
- Keep recurring audit policy in pure, tested helpers under `tools/catalog-maintenance-policy.js`; the network runner should assemble evidence and refuse unsafe writes rather than duplicating policy in workflow YAML.
- For CSS changes, preserve selectors and visual behavior unless the user asks for a redesign.

## Release Verification

For a PR-only request, run the local checks and PR CI below, then stop with the PR ready for review. Do not merge or deploy Pages; the post-merge checks apply only after a separate authorized release.

After product, category, or guide changes, regenerate before the full checks:

```bash
npm run generate:categories
npm run check:geo
```

Run:

```bash
npm run check
npm run check:ui:full
npm run check:quality
git diff --check
```

After merging to `main` and pushing, verify the GitHub Actions Pages workflow and public assets:

```bash
gh run list --workflow "Deploy GitHub Pages" --branch main --limit 5
gh run watch <run-id> --exit-status
curl -I https://appliance.riverye.com/
curl -I https://appliance.riverye.com/assets/js/config.js
curl -I https://appliance.riverye.com/products/tv.js
curl -I https://appliance.riverye.com/categories/tv/
curl -I https://appliance.riverye.com/robots.txt
curl -I https://appliance.riverye.com/sitemap.xml
curl -I https://appliance.riverye.com/llms.txt
curl -I https://appliance.riverye.com/release_date_research.json
curl -I https://appliance.riverye.com/product_issue_review_manifest.json
curl -I https://river-ye.github.io/home-appliance-dashboard/
```

After deployment, verify the required `npm run check:deployed-search` step against the production pages, robots.txt, sitemap.xml and the root HTML file named by `GOOGLE_VERIFICATION_FILE`. Keep this public ownership proof in every Pages artifact. Check Google indexing separately in Search Console. The workflow also submits the homepage and every configured category URL to IndexNow (currently 38 canonical URLs total). This notification is non-blocking, so inspect the `Notify IndexNow` log even when the workflow is green and report any rejection or network failure.

Check the required `Submit and verify Google sitemap` log for a fresh `lastSubmitted`, `isPending` and errors. A receipt confirms submission only. Report it with the public page URL, commit hash, checks run, Pages result, representative generated assets and evidence-file checks, and the IndexNow log result.

Review the nonblocking `Inspect Google index coverage` step and the Actions summary. Separate missing results, technical problems, and unindexed pages. The URL Inspection API reads Google’s stored snapshot, which can predate deployment. Keep the public site free of raw Search Console responses.
