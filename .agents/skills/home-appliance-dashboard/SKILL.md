---
name: home-appliance-dashboard
description: Maintain the home-appliance-dashboard static GitHub Pages app. Use when working in this repo on product catalog data, pricing/exchange-rate/link/image audits, release-date or historical-low evidence, static frontend refactors, validation tools, GitHub Pages deployment checks, or repo-local AI maintenance rules.
---

# Home Appliance Dashboard

## Core Workflow

Start by reading `AGENTS.md`, then inspect `package.json`, `assets/js/config.js`, and `tools/dashboard-contract.js` before editing. Keep the app a pure static GitHub Pages site with no build step, backend, login, cart, or checkout.

Use a dedicated git worktree and short-lived `codex/` branch for repo changes unless the user explicitly says otherwise. After implementation, run the repo checks, merge back to `main`, push, verify GitHub Pages, and remove the temporary worktree.

For an explicit PR-only request, stop after pushing the feature branch, opening the PR, and verifying CI. Do not merge `main`, deploy Pages, or remove the pending-review branch/worktree without a further request.

## Local shopping advisor

- For every new or replacement SKU, open the exact model's source pages and record the dated evidence before finalization. Follow [the introduction checklist](../appliance-semantic-index/SKILL.md#新增與替換商品) for `description`, `descriptionSources` and `reviewEvidence`. Keep unverifiable candidates pending and report the gap.

- For every finalized catalog run, additions-only batch or model update, follow [appliance-semantic-index](../appliance-semantic-index/SKILL.md). Preserve the previous index and report first-pass reuse, encoding and removal counts. Draft audits leave the published index intact.
- Keep each reviewed product’s specs, use cases, pros, cons, tags and exact-model evidence current. The existing `npm run generate:categories` step also refreshes the advisor catalog and incremental offline embeddings. Run after maintenance metadata sync. Treat `assets/advisor/`, `assets/advisor-model/index.json` and `assets/advisor-model/vectors.bin` as generated files.
- Run `npm run check:advisor` and the existing checks. Keep the semantic model opt-in, local, and independent of the ordinary dashboard. Never forward user needs to inference APIs or page URLs. Review provenance and licenses before updating model/runtime assets.

## Task Routing

- For product data, prices, links, images, exchange rates, discontinued decisions, release dates, historical lows, or source evidence, read `references/product-maintenance.md`.
- For static frontend refactors, product loading, validation tools, docs drift checks, or Pages release verification, read `references/static-refactor-release.md`.

## GEO And AI Search Workflow

- The site has one generated static guide for every configured category (currently 37) at `/categories/<id>/`; do not create one thin page per product or add tracking for GEO work.
- Keep every product discoverable without JavaScript: each generated category guide must include its top-five detailed recommendations plus a compact initial-HTML index of every exact model in that category.
- Maintain category-level intros, three buying criteria, and three FAQs in `tools/category-guides.js`. Product facts continue to come from `assets/js/config.js` and `products/*.js`.
- Keep the shared site name, homepage title, description, H1, and visible AI disclosure in `tools/geo-config.js`; metadata, JSON-LD, generated guides, and `llms.txt` must use the same contract.
- After any product, category, guide, or homepage CSS source change, run `npm run generate:categories`, then `npm run check:geo`. Do not hand-edit `assets/css/app.css`, `categories/<id>/index.html`, `sitemap.xml`, `llms.txt`, or the generated GEO blocks in `index.html`.
- Category guides must return to the interactive dashboard with `/#category=<id>` fragment state, not crawlable `index.html?category=...` links. Capture that fragment before asynchronous product loading so in-page anchors cannot discard it, and keep existing query-based shared URLs backward-compatible in `assets/js/url-state.js`.
- Treat `llms.txt` as supplemental discovery context only; it does not guarantee indexing, ranking, or AI citation.
- Keep all six evidence files in the Pages artifact: `release_date_research.json`, `historical_price_research.json`, `dimension_research.json`, `product_issue_research.json`, `product_issue_report_evidence.json`, and `product_issue_review_manifest.json`.
- Keep the complete 37-category × 9-brand `japaneseBrandReview` matrix in `catalog_maintenance_latest.json`; full maintenance requires same-date review, while an explicit `added_products_only` batch retains unchanged baseline category rows and their real dates. For the original +90 bedding batch, only 27 reviewed cells were appended and the baseline 306 retained; this historical scope does not replace a later explicitly requested full review. Defaults for unknown categories are not research evidence. Do not create a seventh public evidence file or relabel carried evidence as newly reviewed.
- IndexNow runs only after a successful Pages deployment and is non-blocking. Always inspect its workflow log and report failures accurately.

## Guardrails

- Preserve `products/*.js` as the product data boundary and keep `registerProducts(categoryId, items)` compatible.
- Keep `assets/js/config.js` `meta`, `tools/dashboard-contract.js`, README, AGENTS, and visible page dates/counts in sync.
- For requested additions only, use the existing compact report with `auditScope: "added_products_only"`, an immutable full-SHA `baselineRef`, and `summary.newProductsAdded` as the exact catalog ID difference. Preserve every baseline product and per-item evidence row; keep cumulative audit coverage distinct from the current addition batch. Never run full catalog maintenance or refresh old prices/exchange rates under this scope.
- Original fixed rosters and quotas may grow when the user explicitly requests eligible successor additions. Retain eligible current old models, update the exact catalog/type/budget counts in `tools/dashboard-contract.js` and config, and synchronize evidence and documentation. Keep exact-count validation; do not relax power, variant identity, historical-low, or manual cross-site issue-evidence gates.
- Preserve the current exact counts of 30 one-to-one Taiwan residential split air-conditioner sets and 49 Taiwan-market water heaters (18 gas, 16 electric, 15 heat-pump; electric remains 9 storage/7 instant). Enforce the cold-only/heat-cool and capacity-band quotas for air conditioners, plus gas/electric/heat-pump and storage/instant quotas for water heaters.
- For newly researched products, preserve `price.basis` (`retailer_current` or `official_suggested`) and `installation.status` (`included_basic`, `excluded`, or `not_stated`). Never present official suggested prices as retailer current prices or historical lows.
- Start a new data date with `npm run maintain:catalog -- --draft --date=YYYY-MM-DD --baseline-ref=origin/main`; finalize with `--write` only after the same-date category and discontinuation reviews are explicit. Keep reviewed summary/exception evidence in `catalog_maintenance_latest.json`; keep `.maintenance-audit.json` and `.maintenance-draft.json` untracked or as short-lived CI artifacts.
- After maintenance, run `npm run sync:maintenance-metadata` and `npm run generate:categories` before the checks. Never bypass pending category or official-discontinuation review gates.
- Keep the Lighthouse budgets enforced by `npm run check:quality`: browser-throttled Performance ≥ 90, LCP ≤ 2.5s, CLS ≤ 0.1, Accessibility = 100, SEO ≥ 95, plus runner-independent Lantern TBT ≤ 200ms.
- Do not delete products from weak signals such as one stale image URL, one transient page error, or PChome `Qty: 0`.
- Keep `coffee` at exactly 26 Taiwan-channel, TWD-priced espresso machines: 13 fully automatic at value/mid/premium 4/5/4 and 13 semi-automatic at 4/4/5, with six semi-automatic models using built-in grinders and seven requiring external grinders. Enforce the exact per-type budget counts in `COFFEE_TYPE_BUDGET_COUNTS`. Preserve 6+ brands, at most 6 products per brand, all 12 coffee spec prefixes, dimension/weight evidence, Taiwan-market 110V or 120V/60Hz power, and exactly one Taiwan-serviceable 110V/60Hz Top Pick.
- Keep `monitor-light` at exactly 20 desktop monitor-mounted lamps, next to `monitor`, with Taiwan channels first and eligible overseas references only. Preserve all 13 spec prefixes, explicit clamp-thickness and curved-screen limits, USB power requirements, included accessories, body dimensions/net weight, and exactly one evidence-backed Taiwan Top Pick; exclude desk lamps, laptop lights, ambient-only lights, accessories, and color/bundle duplicates.
- Keep `mouse`, `keyboard`, and `mousepad` after `monitorarm` in 工作網路, with both office/gaming recommendations. Their initial 30-product, `value/mid/premium` 6/12/12 rosters may grow for explicitly requested successor additions; current mouse/keyboard/mousepad totals are 47/38/35 with budgets 6/17/24, 6/14/18, and 6/12/17. Retain eligible old models and enforce the exact category totals and category-specific `PERIPHERAL_BUDGET_COUNTS` in `tools/dashboard-contract.js`. Extend existing type filters only: mouse `standard/vertical/trackball`, keyboard `membrane/scissor/mechanical/magnetic/optical`, pad `cloth/hard/glass`. Require one Taiwan-warranty Top Pick per category; disclose no-warranty products honestly and do not count them as Taiwan-warranty Japanese representatives.
- For keyboards/pads, require `variantFamily`, at most three independently verified switch/planar-size variants per family, official full model/SKU, and a restorable exact-variant buy URL. Color, language, backlight, thickness, or bundles alone do not add variants. Exclude barebones, keycaps/switches, numpads, touchpads, replacement parts, and non-new goods; do not introduce a generic variant framework.
- In keyboard `軸體：` specs, put the full official switch identity before the first semicolon and all descriptive notes after it; duplicate-variant checks ignore those notes.
- Peripheral dimensions/net weights use mm/g and source-labeled axis order, with the same validator for product specs and evidence rows; legacy appliances retain cm/kg. Record pad thickness separately and require two explicitly sourced planar dimensions for size variants. Unknown fields use 查不到 with actual checked sources/reasons; do not transfer launch, historical-low, or issue evidence across variants. Follow the ordered spec prefixes in `PERIPHERAL_SPEC_PREFIXES`.
- Keep `bedsheet`, `comforter`, and `pillow` in the standalone 臥室寢具 group after 洗衣家務. Their initial 30-product, `value/mid/premium` 6/12/12 rosters may grow for explicitly requested successor additions; bedsheets currently retain 30 at 6/12/12, while comforters have 32 at 6/12/14 and pillows have 35 at 6/14/15. Retain eligible old models and enforce exact category totals and category-specific `BEDDING_BUDGET_COUNTS`. Keep exactly one Taiwan-channel Top Pick with a concrete local official/retailer after-sales route per category. Use only the approved material/fill `BEDDING_TYPES` and ordered `BEDDING_SPEC_PREFIXES`; do not add another filter dimension.
- Bedding products require `variantFamily` and at most three independently verified variants per family. Bedsheets/comforters may vary only by official size SKU; pillows may vary only by official height/firmness SKU. Colors, patterns, pack counts, gifts, and bundles alone do not add variants. Preserve exact centimeter dimensions and kilogram net weight evidence; comforter fill weight is separate from whole-product net weight, and bedsheet pocket height is separate from planar size.
- Bedsheets may be standalone fitted sheets or fitted-sheet-plus-pillowcase sets, but exclude duvet-cover sets. Comforters include cotton, down, synthetic, wool, and silk finished inserts/products while excluding covers, blankets, electric blankets, and cooling throws. Pillows are adult sleep pillows only; exclude cushions, bolsters, travel/infant pillows, cases, and replacement fill.
- Do not rewrite the app into a framework or add a build pipeline unless the user explicitly asks for that architectural change.
- 只允許本次核准的 Google AdSense 手動廣告與 Google CMP；保留兩個 responsive manual slots 與正式 hostname gate；`https://appliance.riverye.com/` 必須維持 AdSense 全站 Auto ads page exclusion，不得擴充為其他追蹤。
- 禁止加入 Google Analytics、Google Ads 轉換追蹤或其他未授權追蹤；本機與 `file://` 驗證不得送出廣告請求，公開驗收不得點擊自己的廣告。
