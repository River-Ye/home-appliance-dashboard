# Product Maintenance

Use this reference for recurring catalog work: new products, price/link/image updates, exchange-rate refreshes, discontinued checks, release dates, historical lows, issue/complaint research, and category backfills.

## Baseline

- For every new or replacement SKU, search by brand and full model, open the original page and check the exact variant. Write a distinct Traditional Chinese `description` with practical uses and verified limits. Keep HTTPS source pages in `descriptionSources` and same-day evidence in `categoryScan[].reviewEvidence` as specified in the [introduction checklist](../../appliance-semantic-index/SKILL.md#新增與替換商品). Keep unverifiable candidates pending. Preserve these fields on offer updates, recheck revised claims and sources, and run `npm run check:data`.

- Read `AGENTS.md`, `README.md`, `assets/js/config.js`, `tools/dashboard-contract.js`, and `tools/read-dashboard-products.js`.
- Treat `assets/js/config.js` `meta` and `tools/dashboard-contract.js` as the code-side source for product/category counts and dates.
- Keep every category at 20+ products, preserve required brand/category coverage, and update research JSON files whenever evidence-backed fields change.
- On every full catalog review, map each existing exact model or family to the brand's current Taiwan lineup and look for a direct successor. Add an eligible successor without removing the old model. `covered_existing` proves brand coverage only; it never proves that the generation check is complete. Record the per-category successor decision or concrete rejection reason in `categoryScan`, including when nothing is added.
- Original fixed rosters and quotas may expand when the user explicitly requests eligible successor additions. Preserve eligible current old models and update the exact category/type/budget counts in `tools/dashboard-contract.js`, config, evidence, and documentation. Keep strict exact-count checks and all power, variant, historical-low, and manual cross-site issue-evidence gates; do not replace quotas with minimums or delete current models to recover original counts.
- Current peripheral totals are mouse 47 (value/mid/premium 6/17/24), keyboard 39 (6/14/19), and mousepad 34 (6/12/16), enforced through category totals and `PERIPHERAL_BUDGET_COUNTS`. Their original 30 and 6/12/12 rosters remain historical baselines.
- Start a new data date with `npm run maintain:catalog -- --draft --date=YYYY-MM-DD --baseline-ref=origin/main`. Review `.maintenance-draft.json`, record every category as `manually_reviewed`, then rerun with `--write`; the daily workflow uploads a draft instead of failing or mutating data when same-date decisions do not yet exist.

## Price, Link, And Image Audits

- Prefer official brand pages and trusted retailers. Do not use unknown shops, personal auction pages, used/refurbished/display/open-box/damaged-box pages, accessories, or consumables.
- For PChome products, use the product API before trusting bulk HTML fetch results:

```text
https://ecapi-cdn.pchome.com.tw/ecshop/prodapi/v2/prod?id=<PID>&fields=Id,Name,Nick,Pic,Price,Qty,PreOrdDate
```

- Require positive PChome stock and check `PreOrdDate` plus the listing title. Check Yahoo preorder and shipping information for the selected SKU. Mark retained retailer amounts with `price.retained` and actual preorder offers with `price.preorder`. Explain either in `price.note` and withhold purchase timing until the exact current offer is confirmed.
- For `retailerRating`, record the exact listing URL, score, count and check date. Clear the rating when changing links. Store ratings are separate from editorial scores and cross-site issue reports.
- PChome `Price.Low` is the public discount price rendered as `折扣價` when it is a positive number; prefer it over `Price.P` (`網路價`). Use `Price.P` only when `Price.Low` is absent or non-positive. The full runner enforces the product-ID binding and tracks `Qty: 0` without writing it; use `npm run audit:pchome-prices` only for a focused read-only PChome audit.
- When the original page contradicts the API, manually record the page's preorder status or expired/unreproducible discount conditions before finalizing. Do not apply an expired promotion or label a preorder as current stock. Yahoo promotions expire at their actual `endTs` instant, not at midnight on the same calendar date.
- Automatic non-PChome price writes are restricted to a single exact-model, same-currency structured price from the explicitly trusted Yahoo Taiwan or Costco Taiwan host. Costco availability must belong to the main product SKU and offer URL; unrelated recommendations or hidden page templates cannot establish stock. Out-of-stock, ambiguous prices, blocked pages, and model-unverified pages stay as report exceptions.
- New researched products use `price.basis: retailer_current | official_suggested` and `installation: { status, note }`, where status is `included_basic | excluded | not_stated`. An official suggested price is allowed only when the exact Taiwan model has a public numeric price; it must remain labeled as suggested price and must not become a retailer-current or historical-low claim.
- Treat PChome `Qty: 0` as no-stock tracking, not discontinuation by itself.
- For Yahoo image failures on old `img.yec.tw/zp/MerchandiseImages/...` URLs, inspect the product page schema and prefer the current `cl/api/res/.../https://img.yec.tw/fy/...jpg` image when available.
- HTTP 200 and an image MIME type do not prove browser embedding works. Verify representative live cards and every changed image with native desktop/mobile image loading (`naturalWidth > 0`). If Chrome ORB or hotlink protection blocks a host, audit sibling images on that host and use a trusted exact-model alternative; do not disable browser security or deploy a proxy/local copy to bypass it.
- Do not remove a product unless the brand's official page or announcement explicitly establishes discontinuation for the exact model. A missing page, retailer no-stock signal, fetch block, stale image, or repeated network failure is not sufficient.

## Exchange Rates And Foreign Prices

- When updating exchange rates, update `assets/js/config.js` exchange values and date, recompute only foreign-currency `price.converted` values, and sync README/AGENTS/page text.
- Keep every supported catalog currency in the same exchange contract; Korean AirDresser entries require `KRW_TWD` in config, maintenance parsing, historical summaries, and conversion tests.
- Foreign products must keep notes about shipping, import tax, voltage/plug, and Taiwan warranty risk.

## Electronic Closet Scope

- `garmentcare` is strictly for rigid, enclosed cabinets centered on hanging garments and providing deodorizing, wrinkle reduction, sanitizing, or gentle drying. Exclude tumble dryers, washer-dryers, dehumidifiers, handheld steamers, fabric-cover drying closets, accessories, and discontinued stock.
- Keep the approved exact-model roster, brand/channel counts, one dimension record per product, and the full garment-care spec-prefix contract synchronized with `tools/dashboard-contract.js`.
- Overseas LG, Samsung, and Panasonic variants remain comparison references only; they must retain original currency plus TWD conversion and explicit international shipping, import tax, plug/voltage, and Taiwan warranty warnings.

## Coffee Machine Scope

- `coffee` contains exactly 26 Taiwan-market espresso machines: 13 fully automatic and 13 semi-automatic. Exclude capsule, drip, commercial, and built-in machines, as well as standalone grinders, milk frothers, consumables, accessories, color duplicates, and bundles used only to inflate the roster.
- Fully automatic keeps value/mid/premium 4/5/4 and semi-automatic keeps 4/4/5, enforced by `COFFEE_TYPE_BUDGET_COUNTS`. Exactly 6 semi-automatic products have built-in grinders and 7 require an external grinder. Keep at least 6 brands and no more than 6 products from one brand.
- Every coffee product must use the Taiwan channel and TWD price, use a Taiwan-market 110V or 120V/60Hz rating, state Taiwan warranty, and include exactly one each of these prefixes: `類型：`, `使用原料：`, `研磨系統：`, `萃取／沖煮：`, `奶泡：`, `容量：`, `尺寸：`, `重量：`, `電壓／頻率：`, `功率：`, `清潔維護：`, `耗材／配件相容性：`.
- Keep exactly one dynamic Top Pick rather than pinning a model in validation. It must have Taiwan warranty and explicitly available Taiwan service plus consumables or parts. Preserve `全自動推薦`, `半自動推薦`, and `入門推薦` tags across the roster.

## Air Conditioner And Water Heater Scope

- `aircon` stays at exactly 30 complete Taiwan residential one-to-one split indoor/outdoor pairs. Exclude window, portable, multi-split, commercial, and single-component listings. Keep at least 12 `cooling_only`, at least 12 `heat_cool`, and at least 6 products in each official-upper-bound band: ≤5, >5–7, >7–10, and >10 ping.
- `waterheater` currently contains exactly 49: 18 gas, 16 electric, and 15 heat-pump products, reflecting the explicitly requested eligible successor additions. Electric is exactly 9 storage plus 7 instant. Record gas type/installation/exhaust, electric circuit and safety conditions, and complete heat-pump unit/tank pairs and prices.
- Both categories require public numeric Taiwan prices, Taiwan warranty, voltage/frequency, installation boundaries, exact model identity, ordered component dimensions, and net weight or an evidence-backed `查不到`. Never use quote-only status, packaging dimensions, gross weight, guessed dimension order, or incomplete-system prices.

## Network Switch Scope

- `network-switch` contains exactly 20 Taiwan-company-goods, TWD-priced, non-PoE switches with metal enclosures and exactly 8 primary copper RJ45 ports; dedicated SFP+ or combo uplinks are recorded separately.
- Keep at least 4 products in each `1g`, `2_5g`, and `10g` tier. Require official evidence for common primary-port speeds, cooling, maximum power, operating-temperature maximum of at least 40°C, dimensions, and enclosure material.
- Rank a sealed, unventilated weak-current cabinet conservatively: lower power, higher temperature ceiling, longer Taiwan warranty, and lower fan-maintenance risk first. Every 10G model must warn that cabinet ventilation needs improvement; D-Link DMS-108 remains the only Top Pick.

## Japanese Brand Review

- The generated matrix records catalog coverage and existing classification rules. Its metadata date and reason do not prove a fresh source review; use each category's same-date `japaneseReviewNotes` and `reviewEvidence` for current findings and limits. Preserve pre-2026-10-21 matrix wording so immutable baseline and carried-review checks remain compatible.
- Review Sony, Panasonic, HITACHI, Mitsubishi Electric, Daikin, GENERAL (Fujitsu General), Rinnai, Noritz, and TOTO across all 37 categories on every finalized full-maintenance date.
- Run `npm run review:japanese-brands -- --date=YYYY-MM-DD --baseline-ref=origin/main` after the full-maintenance draft. Every one of the 333 cells needs status, checked date, official sources, existing/added IDs, and a concrete reason. Under `added_products_only`, preserve unchanged baseline category rows and their original dates; the original bedding addition appended 27 reviewed cells while retaining 306. A later full-maintenance request requires a new review and explicit per-category limits for inaccessible sources or unconfirmed successor mappings. Never let a fallback regenerate all categories or treat a missing-map default as a reviewed decision. Keep this matrix in the committed maintenance report rather than a seventh public JSON.
- Canonicalize `Hitachi` to `HITACHI`; accept bare Mitsubishi only after confirming Mitsubishi Electric, never Mitsubishi Heavy; accept GENERAL/Fujitsu General aliases; never conflate TOTO with TOTOLINK.
- Existing eligible products count toward representative coverage. Add one exact Taiwan model only when coverage is zero and the brand has an eligible line; supplement to 2–3 only for a genuinely distinct type, capacity band, or price tier. Do not delete valid products merely because a brand already has more than three.

## Dimension And Weight Evidence

- Keep `dimension_research.json` aligned with the 21 dimension categories, including the existing appliance categories plus mouse, keyboard, mousepad, bedsheet, comforter, and pillow. The same file carries researched weight evidence for 13 categories: the existing seven weight categories plus those six peripheral and bedding categories.
- Treat `generatedAt` as the latest evidence-batch date while preserving each row's actual `checkedAt` / `weightCheckedAt`; incremental category additions must not pretend older evidence was rechecked.
- Prefer exact-model official product/specification pages and official PDFs, then trusted retailer pages. Record product/body dimensions and net weight only; never substitute packaging dimensions, carton dimensions, or gross weight.
- Preserve component-level values where the product has separate pieces: TV with/without stand, and soundbar main unit/subwoofer/rear speakers. Do not collapse them into an invented total.
- For cylindrical bodies, preserve explicitly sourced diameter and height as `直徑 x 高`; do not infer width/depth or accept packaging dimensions.
- Never infer width/depth/height order from three unlabeled numbers. For the newly researched TV, soundbar, coffee machine, oven, dishwasher, bidet, and monitor-light fields, use the literal `尺寸：查不到` or `重量：查不到` after credible sources are exhausted, and retain the checked page plus the specific reason in the evidence row.
- Mouse, keyboard, and mousepad dimensions/net weights use mm/g; preserve explicit source axis order rather than relabeling axes by appearance. Pad thickness is separate; multiple size variants need two explicitly confirmed planar measurements. Use 查不到 for missing body dimensions, net weight, or pad thickness, with real checked sources and reasons. The dimension summary derives category counts from the actual catalog; legacy cm/kg evidence stays unchanged.
- Bedsheets, comforters, and pillows use source-labeled cm/kg measurements. Bedsheets also record pocket height, comforters keep fill weight separate from whole-product net weight, and pillows record the selected official height/firmness SKU. Missing values use 查不到 with actual checked sources and reasons; never use packaging measurements or gross weight.

## Bedding Scope

- `bedsheet` currently contains exactly 30 products at value/mid/premium 6/12/12; `comforter` has exactly 32 at 6/12/14 and `pillow` has 33 at 6/12/15. Keep their exact category totals and `BEDDING_BUDGET_COUNTS` synchronized when explicitly requested eligible successors extend the original 30-product rosters. All three belong in the 臥室寢具 group after 洗衣家務. Keep one Taiwan Top Pick in each category and scenario tags for cooling/skin comfort, four-season/winter warmth, and back/side sleeping.
- Bedsheets cover cotton, lyocell, linen, synthetic, and other natural fibers; allow a fitted sheet alone or a fitted-sheet-plus-pillowcase set, but exclude duvet-cover sets. Comforters cover cotton, down, synthetic, wool, and silk finished inserts/products, excluding covers, blankets, electric blankets, and cooling throws. Pillows cover latex, memory foam, down/feather, fiber, and hybrid adult sleep pillows, excluding cushions, bolsters, travel/infant pillows, cases, and replacement fill.
- Require `variantFamily` and at most three independently verified variants per family. Bedsheet/comforter variants require distinct official size SKUs; pillow variants require distinct official height/firmness SKUs. Colors, patterns, pack counts, gifts, and bundles alone do not create variants. Keep exact-variant buy URLs and independent price, image, release, historical-low, dimension/weight, and issue evidence.

## Release Dates And Historical Lows

- Release dates must come from official launch/release pages first, then trusted media with explicit launch/release wording. Do not use generative search summaries, support-page firmware/manual dates, article publish dates, listing dates, or model years as release dates.
- If no trustworthy release date exists, use `找不到` and keep `release_date_research.json` aligned.
- Historical lows must be same model and same size/capacity/spec where relevant. Exclude member-only personal discounts, card rebates, points, used/refurbished/display/open-box/damaged-box items, accessories, and consumables.
- Keep `historical_price_research.json` exactly aligned with product `historicalLow` objects.
- Coffee historical-low rows must also retain structured `priceChecks` with an exact-model query, price-source purpose, and explicit accepted/rejected outcome. Require at least two websites and a real price-comparison, price-history, or exact-model price-search record; specification, warranty, cleaning, video, and brand-category pages do not count toward the price-check minimum.
- The runner may lower an existing `found` historical low when the same trusted exact-model public price is lower. It must never manufacture a historical low for an existing `not_found` row or invalidate retained evidence from a blocked/model-unverified source automatically.

## Audit Artifacts And Documentation

- `catalog_maintenance_latest.json` is the committed compact contract: counts, category decisions, changes, exact checked ID sets, exceptions, exchange rates, and manually reviewed discontinuation candidates.
- `.maintenance-audit.json` is the verbose per-request evidence and `.maintenance-draft.json` is the pending compact decision surface. Keep both out of git and upload them only as short-lived CI artifacts when useful.
- After the report is final, run `npm run sync:maintenance-metadata` followed by `npm run generate:categories`. Follow [appliance-semantic-index](../../appliance-semantic-index/SKILL.md) for incremental vectors and first-pass counts, including additions-only or price-only updates. Keep dated README and AGENTS summaries generated.

## Additions-Only Batches

- Use `auditScope: "added_products_only"` only for explicitly scoped additions. Keep schema version 3, pin `baselineRef` to the complete pre-addition commit SHA, and require `summary.newProductsAdded` to equal the catalog ID difference. Missing scope retains the existing full-maintenance behavior.
- Preserve all baseline product objects, per-item research, category review rows, and verified/exception audit states. Append evidence for new IDs to the existing complete audit sets; those sets represent cumulative coverage, not a fresh full-catalog check. Reject baseline changes, removals, replacements, unreadable baseline commits, or incomplete new evidence.
- Set the aggregate data date to the completed new batch, retaining every carried row's true checked/reviewed date. The historical summary's `researchedThisRun` is the number of additions, while totals and found/missing counts cover the full catalog. Update issue aggregate dates together without restamping old reports.
- Do not run `maintain:catalog`, refresh exchange rates, or reprice existing products in this mode. Use the retained, disclosed exchange batch for new foreign prices. Summaries must state current-batch additions separately from carried evidence and must not claim the final catalog was fully rechecked.

## Monitor Light Scope

- `monitor-light` contains exactly 20 desktop monitor-mounted lamps. Prefer trusted Taiwan new-product channels and use eligible overseas listings only as comparison references. Exclude ordinary desk lamps, laptop lights, ambient-only lights, light strips, accessories, discontinued models, and duplicate colors/bundles.
- Use the 13 ordered `MONITOR_LIGHT_SPEC_PREFIXES`: type, light distribution, illuminance, color temperature, color rendering, dimming/control, automatic sensing, backlight, mounting compatibility, power, dimensions, weight, and included accessories. Dimming/control includes smart connectivity; mounting compatibility includes clamp thickness and curved-screen limits, with unknowns explicitly marked rather than inferred.
- Preserve illuminance measurement conditions and exact-model power requirements. Verify supplied cables, adapter, and controller separately; USB connector shape alone does not prove adequate power or mains compatibility. Body dimensions/net weight belong in the existing dimension evidence file.
- Keep exactly one Taiwan Top Pick with evidence-backed mounting compatibility, suitable power, a trusted new-product channel, and Taiwan service. Overseas references must disclose original currency, TWD conversion date, shipping, import tax, plug/power, and Taiwan warranty risks.

## Product Issue And Complaint Research

- Keep `product_issue_research.json` exactly aligned with every product `issueResearch` object, the explicit per-reporter original-page ledger in `product_issue_report_evidence.json`, and the per-product manual completion gate in `product_issue_review_manifest.json`.
- Search exact brand/model identities across at least two target platforms. Search engines may discover candidates but are not evidence and never count as a reporting platform.
- Mark `common_issue` only when the same exact-model problem has at least 6 distinct first-person reporters across at least 2 original websites. Deduplicate accounts and cross-posts; never count reactions, star totals, summaries, media retellings, or related-series reports.
- Store source-level excerpts separately from every counted reporter. Each reporter must be explicitly present in `product_issue_report_evidence.json` and research evidence `reports[]` with author, permalink, a reproducible page locator, a non-template per-person `evidenceExcerpt`, manual audit note, `exactModel: true`, `firstPerson: true`, `reviewBasis: manual_original_page`, and an optional shared `crossPostKey`; never synthesize these confirmations from a compact author array or reuse an aggregate source excerpt as proof for every author.
- Otherwise use `no_common_issue` with the exact summary `截至查核日，查無達門檻的集中負評／災情`, preserve checked search links, and avoid claiming that no negative review exists. Never infer this decision from an empty automated search.
- Excluded candidate reviews must explicitly record a boolean `exactModel`; use `false` when the original page proves a different version and preserve the specific reason. Do not force this to `true` to pass validation. Counted first-person reports still require both `exactModel: true` and `firstPerson: true`. A batch without a confirmed common issue has an explicit empty `reports: []` ledger.
- After completing exact-model review, prepare an explicit audit batch containing each product identity, decision, actual checked platforms, at least two queries containing the canonical model, reproducible query URLs, each query's actual `targetHost`, candidate disposition, representative sources, and reviewer note. Count independent websites by canonical target/source domain, so alternate Reddit hosts remain one site. Use `manual_original_pages_reviewed` only when candidate/source pages were actually opened; when both recorded cross-site queries have no exact-model candidate, use `manual_cross_site_search_reviewed_no_candidate`. Every model-boundary-sanitized search candidate must have one `candidateReviews[]` row with its URL/title, original-page excerpt, independent-author count, and specific exclusion reason. Merge decisions only with `node tools/mark-product-issue-review.js --input=<audit-batch.json> --write`; category/ID auto-attestation is intentionally unsupported, and the research tool must never generate candidate rejection reasons. Human-verified threshold summaries belong in `tools/verified-product-issues.js`, with per-reporter rows in `product_issue_report_evidence.json`, before marking the batch.
- Use `node tools/research-product-issues.js --resume --rebuild-decisions --write --apply` only after the manual manifest covers the complete catalog; `--apply` must fail while any product remains pending. Use `--resume`, `--category=<id>`, `--ids=<id,...>`, or `--limit=<n>` for controlled discovery batches.

## Validation

Run at least:

```bash
npm run check:syntax
npm run check:logic
npm run check:data
npm run check:docs
npm run check:ui
```

Use `npm run check:ui:full` for broad UI-affecting changes.
