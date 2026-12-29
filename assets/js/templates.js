(() => {
  const dashboard = globalThis.applianceDashboard;
  const {
    categoryById,
    meta,
    state,
    utils,
  } = dashboard;
  const measurementPriorityCategories = new Set([
    "tv",
    "soundbar",
    "garmentcare",
    "coffee",
    "oven",
    "dishwasher",
    "bidet",
    "aircon",
    "waterheater",
  ]);

  function prioritizedSpecs(product) {
    if (!measurementPriorityCategories.has(product.category)) return product.specs;
    const measurements = product.specs.filter((spec) => /^(尺寸|重量)：/.test(spec));
    const others = product.specs.filter((spec) => !/^(尺寸|重量)：/.test(spec));
    return [...measurements, ...others];
  }

  function releaseDateText(product) {
    return product.releaseDate || "找不到";
  }

  function pendingPriceLabel(price) {
    if (price?.basis !== "retailer_current") return "";
    if (price.retained) return "先前參考價";
    return price.preorder ? "預購報價" : "";
  }

  function historicalLowInfo(product) {
    const low = product.historicalLow || {};
    if (product.price?.basis === "official_suggested") {
      const hasLow = low.status === "found" && typeof low.converted === "number" && low.converted > 0;
      return {
        className: "unknown",
        label: "待比價",
        lowText: hasLow
          ? `歷史最低價：${utils.formatTwd(low.converted)}`
          : "歷史最低價：找不到",
        detail: "目前為官方建議售價，不與通路史低計算差額",
        sourceUrl: hasLow ? (low.sourceUrl || "") : "",
      };
    }
    const pending = pendingPriceLabel(product.price);
    if (pending || product.price?.basis !== "retailer_current") {
      const hasLow = low.status === "found" && typeof low.converted === "number" && low.converted > 0;
      return {
        className: "unknown",
        label: pending ? "待確認" : "待覆核",
        lowText: hasLow
          ? `歷史最低價：${utils.formatTwd(low.converted)}`
          : "歷史最低價：找不到",
        detail: pending
          ? "請確認目前售價及供貨，不判斷入手時機"
          : "目前價格基準未標示，不計算與通路史低的差額",
        sourceUrl: hasLow ? (low.sourceUrl || "") : "",
      };
    }
    if (low.status !== "found" || typeof low.converted !== "number" || low.converted <= 0) {
      return {
        className: "unknown",
        label: "無法判定",
        lowText: "歷史最低價：找不到",
        detail: "尚無可公開驗證的同型號新品史低來源",
        sourceUrl: "",
      };
    }

    const diffRatio = (product.price.converted - low.converted) / low.converted;
    const diffPercent = Math.abs(diffRatio * 100).toFixed(diffRatio < 0.01 ? 1 : 0);
    let className = "high";
    let label = "偏高";
    if (diffRatio <= 0) {
      className = "buy";
      label = "史低可入手";
    } else if (diffRatio <= 0.05) {
      className = "near";
      label = "接近史低";
    } else if (diffRatio <= 0.10) {
      className = "watch";
      label = "可觀望";
    }

    const originalLow = low.currency === "TWD"
      ? ""
      : `（${utils.formatCurrencyAmount(low.currency, low.amount)}）`;
    const detail = diffRatio <= 0
      ? "現價等於或低於可驗證史低"
      : `現價高出史低約 ${diffPercent}%`;

    return {
      className,
      label,
      lowText: `歷史最低價：${utils.formatTwd(low.converted)}${originalLow}`,
      detail,
      sourceUrl: low.sourceUrl || "",
    };
  }

  function historicalLowText(product) {
    const info = historicalLowInfo(product);
    return `${info.label}；${info.lowText}；${info.detail}`;
  }

  function imageMarkup(product, options = {}) {
    const brand = utils.escapeHtml(product.brand);
    const model = utils.escapeHtml(product.model);
    const width = options.width || 320;
    const height = options.height || 180;
    const fallback = `
      <div class="fallback-art">
        <div>
          <strong>${brand}</strong>
          <span>${model}</span>
        </div>
      </div>`;
    if (!product.image) {
      return `
        <div class="fallback-art" style="display:grid">
          <div>
            <strong>${brand}</strong>
            <span>${model}</span>
          </div>
        </div>`;
    }
    return `<img class="product-image" data-src="${utils.escapeHtml(product.image)}" alt="${brand} ${model}" width="${width}" height="${height}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';">${fallback}`;
  }

  function specItemMarkup(label, value) {
    return `
      <div class="spec-item">
        <b>${utils.escapeHtml(label)}</b>
        <span>${utils.escapeHtml(value)}</span>
      </div>
    `;
  }

  function historicalLowMarkup(product) {
    const info = historicalLowInfo(product);
    return `
      <div class="price-insight price-insight--${utils.escapeHtml(info.className)}">
        <span class="field-label">歷史最低價 / 入手時機</span>
        <strong>${utils.escapeHtml(info.label)}</strong>
        <small>${utils.escapeHtml(info.lowText)} · ${utils.escapeHtml(info.detail)}</small>
        ${info.sourceUrl ? `<a href="${utils.escapeHtml(info.sourceUrl)}" target="_blank" rel="noreferrer">史低出處</a>` : ""}
      </div>
    `;
  }

  function issueSourceLink(source, urlField = "url") {
    const safeUrl = utils.safeHttpUrl(source?.[urlField]);
    if (!safeUrl) return "";
    const label = source.title
      ? `${source.platform}：${source.title}`
      : source.platform;
    return `<a href="${utils.escapeHtml(safeUrl)}" target="_blank" rel="noreferrer">${utils.escapeHtml(label)}</a>`;
  }

  function retailerRatingText(product) {
    const rating = product.retailerRating;
    if (!rating || rating.sourceUrl !== product.buyUrl) return "";
    const store = rating.sourceUrl.startsWith("https://24h.pchome.com.tw/") ? "PChome"
      : rating.sourceUrl.startsWith("https://tw.buy.yahoo.com/") ? "Yahoo 購物中心" : "";
    if (!store) return "";
    return `${store} ${rating.value.toFixed(1)} / 5（${rating.count} 則，${rating.checkedAt}）`;
  }

  function issueResearchText(product) {
    const research = product.issueResearch || {};
    if (research.status !== "common_issue") {
      return `${research.summary || "截至查核日，查無達門檻的集中負評／災情"}（查核日：${research.checkedAt || "未標示"}）`;
    }
    const issues = (research.issues || []).map((issue) => (
      `${issue.title}：${issue.detail}（${issue.reportCount} 位獨立使用者）`
    ));
    return `${research.summary}；${issues.join("；")}（查核日：${research.checkedAt || "未標示"}）`;
  }

  function issueResearchMarkup(product) {
    const research = product.issueResearch || {};
    const isWarning = research.status === "common_issue";
    const status = isWarning ? "common_issue" : "no_common_issue";
    const sources = isWarning
      ? (research.issues || []).flatMap((issue) => issue.sources || [])
      : research.checkedSources || [];
    const sourceLinks = sources
      .map((source) => issueSourceLink(source, isWarning ? "url" : "queryUrl"))
      .filter(Boolean)
      .join("");

    if (!isWarning) {
      return `
      <details class="issue-research issue-research--clear" data-issue-status="${status}">
        <summary>
          <span class="issue-research-icon" aria-hidden="true">✓</span>
          <span><b>負評／災情查核</b><strong>查無達門檻的集中反映</strong></span>
          <small>查核日 ${utils.escapeHtml(research.checkedAt || "未標示")}</small>
        </summary>
        <div class="issue-research-details">
          <p>${utils.escapeHtml(research.summary || "截至查核日，查無達門檻的集中負評／災情")}</p>
          ${sourceLinks ? `<span class="issue-source-links"><b>查核紀錄</b>${sourceLinks}</span>` : ""}
        </div>
      </details>`;
    }

    return `
      <section class="issue-research issue-research--warning" data-issue-status="${status}" aria-label="負評／災情查核">
        <div class="issue-research-heading">
          <span class="issue-research-icon" aria-hidden="true">!</span>
          <div>
            <span class="field-label">負評／災情查核</span>
            <strong>多人反映，購買前請注意</strong>
          </div>
        </div>
        <p>${utils.escapeHtml(research.summary || "截至查核日，查無達門檻的集中負評／災情")}</p>
        ${(research.issues || []).map((issue) => `
          <div class="issue-research-item">
            <strong>${utils.escapeHtml(issue.title)}</strong>
            <span class="issue-report-count">${utils.escapeHtml(issue.reportCount)} 位獨立使用者反映</span>
            <p>${utils.escapeHtml(issue.detail)}</p>
          </div>
        `).join("")}
        <div class="issue-research-meta">
          <span>查核日 ${utils.escapeHtml(research.checkedAt || "未標示")}</span>
          ${sourceLinks ? `<span class="issue-source-links"><b>原文出處</b>${sourceLinks}</span>` : ""}
        </div>
      </section>
    `;
  }

  function topPickContent(product) {
    const category = categoryById.get(product.category);
    return `<span class="pick-mark" aria-hidden="true">
          <strong>${utils.escapeHtml(product.brand)}</strong>
          <small>${utils.escapeHtml(category.label)}</small>
        </span>
        <div>
          <p class="eyebrow">${utils.escapeHtml(category.label)} 綜合推薦</p>
          <h3>${utils.escapeHtml(product.brand)} ${utils.escapeHtml(product.model)}</h3>
          <p>${utils.escapeHtml(product.recommendation)}</p>
        </div>`;
  }

  function topPickMarkup(product) {
    const target = `./categories/${product.category}/#catalog-product-${product.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    return `<a class="pick-card" href="${utils.escapeHtml(target)}" data-focus-product="${utils.escapeHtml(product.id)}">
      ${topPickContent(product)}
    </a>`;
  }

  function cardMarkup(product) {
    const rating = retailerRatingText(product);
    const references = utils.descriptionLinks(product).map(({ url, host, label, accessibleLabel }) =>
      `<a href="${utils.escapeHtml(url)}" title="${utils.escapeHtml(host)}" aria-label="${utils.escapeHtml(accessibleLabel)}" target="_blank" rel="noopener noreferrer">${utils.escapeHtml(label)}</a>`
    ).join(" ");
    const category = categoryById.get(product.category);
    const isCompared = state.compare.has(product.id);
    const officialSuggested = product.price.basis === "official_suggested";
    const retailerCurrent = product.price.basis === "retailer_current";
    const pending = pendingPriceLabel(product.price);
    const priceNote = pending ? "售價及交期請向賣場確認" : officialSuggested
      ? "台灣官方公開建議售價，非通路成交價"
      : retailerCurrent && product.price.currency === "TWD"
        ? product.channel === "global" ? "海外通路新台幣報價；未含國際運費/進口稅" : "台灣通路報價"
        : retailerCurrent
          ? `${product.price.confidence}，匯率 ${product.price.currency} 轉 TWD；未含國際運費/進口稅`
          : "價格基準未標示，請開啟來源確認";
    const priceLabel = officialSuggested
      ? "官方建議售價"
      : retailerCurrent
        ? pending || "查核時價格"
        : "公開售價";
    const installationText = product.installation
      ? `${({ included_basic: "含基本安裝", excluded: "不含安裝", not_stated: "安裝未標示" })[product.installation.status] || "安裝未標示"}；${product.installation.note}`
      : "依商品頁與現場條件確認";
    const actionText = officialSuggested ? "查看官方資料" : `前往 ${product.buyLabel}`;
    const sourceDate = /costco|好市多/i.test(`${product.buyLabel} ${product.buyUrl}`)
      ? meta.costcoDate
      : meta.dataDate;
    const specs = prioritizedSpecs(product);
    const keySpecs = specs.slice(0, 3);
    const detailSpecs = specs.slice(3);

    return `
      <article class="product-card" data-product-id="${utils.escapeHtml(product.id)}">
        <div class="image-wrap">
          <div class="badge-row">
            <span class="badge ${utils.escapeHtml(product.budget)}">${utils.escapeHtml(utils.budgetLabel(product.budget))}</span>
            <span class="badge ${product.channel === "global" ? "risk" : ""}">${utils.escapeHtml(utils.channelLabel(product.channel))}</span>
            ${product.topPick ? `<span class="badge value">綜合推薦</span>` : ""}
          </div>
          ${imageMarkup(product)}
        </div>
        <div class="card-body">
          <div>
            <div class="meta-row">
              <span>${utils.escapeHtml(category.label)}</span>
              <span>${utils.escapeHtml(product.brand)}</span>
              <span class="model">${utils.escapeHtml(product.model)}</span>
            </div>
            <h3 tabindex="-1">${utils.escapeHtml(product.name)}</h3>
          </div>
          <div class="price-row decision-strip">
            <div>
              <span class="field-label">${utils.escapeHtml(priceLabel)}</span>
              <strong>${utils.escapeHtml(utils.formatTwd(product.price.converted))}</strong>
              <small>${utils.escapeHtml(utils.formatOriginal(product.price))} · ${utils.escapeHtml(priceNote)}</small>
              ${product.price.note ? `<small>${utils.escapeHtml(product.price.note)}</small>` : ""}
            </div>
            ${historicalLowMarkup(product)}
            <div class="score" title="綜合評估分數">${utils.escapeHtml(product.score)}</div>
            <div class="channel-risk ${product.channel === "global" ? "channel-risk--global" : ""}">
              <span class="field-label">通路風險</span>
              <strong>${utils.escapeHtml(utils.channelLabel(product.channel))}</strong>
              <small>${utils.escapeHtml(product.channel === "global" ? "需自行確認運費、關稅、電壓與保固" : "台灣可信新品通路")}</small>
              ${rating ? `<small>賣場評分 ${utils.escapeHtml(rating)}</small>` : ""}
            </div>
          </div>
          ${issueResearchMarkup(product)}
          <div class="spec-list spec-list--key">
            ${keySpecs.map((spec, index) => specItemMarkup(`重點 ${index + 1}`, spec)).join("")}
          </div>
          <details class="card-details">
            <summary>完整規格與評估</summary>
            <div class="card-details-body">
              ${detailSpecs.length ? `
                <div class="spec-list">
                  ${detailSpecs.map((spec, index) => specItemMarkup(`規格 ${index + 4}`, spec)).join("")}
                </div>
              ` : ""}
              <p class="description">${utils.escapeHtml(product.description)}</p>
              ${references ? `<p class="fineprint issue-source-links">${references}</p>` : ""}
              <p class="recommendation">${utils.escapeHtml(product.recommendation)}</p>
              <div class="pros-cons">
                <div>
                  <span class="field-label">優勢</span>
                  <ul>${product.pros.map((item) => `<li>${utils.escapeHtml(item)}</li>`).join("")}</ul>
                </div>
                <div>
                  <span class="field-label">留意</span>
                  <ul>${product.cons.map((item) => `<li>${utils.escapeHtml(item)}</li>`).join("")}</ul>
                </div>
              </div>
              ${specItemMarkup("適合對象", product.bestFor)}
              ${specItemMarkup("電壓 / 保固", `${product.voltage}；${product.warranty}`)}
              ${specItemMarkup("安裝", installationText)}
              ${specItemMarkup("上市 / 發售日期", releaseDateText(product))}
              <div class="tag-row">${product.tags.map((tag) => `<span class="tag">${utils.escapeHtml(tag)}</span>`).join("")}</div>
              <p class="fineprint">資料來源：${utils.escapeHtml(product.buyLabel)}，資料批次 ${sourceDate}。${utils.escapeHtml(product.price.confidence || "")}</p>
            </div>
          </details>
        </div>
        <div class="card-actions">
          <a class="buy-link" href="${utils.escapeHtml(product.buyUrl)}" target="_blank" rel="noreferrer" aria-label="${officialSuggested ? "查看" : "前往"} ${utils.escapeHtml(product.buyLabel)} ${utils.escapeHtml(product.brand)} ${utils.escapeHtml(product.model)}">${utils.escapeHtml(actionText)}</a>
          <button class="compare-button ${isCompared ? "active" : ""}" type="button" data-compare="${utils.escapeHtml(product.id)}" aria-pressed="${isCompared}">
            ${isCompared ? "已加入比較" : "加入比較"}
          </button>
        </div>
      </article>
    `;
  }

  function compareTableMarkup(selected) {
    const rows = [
      {
        label: "操作",
        html: true,
        get: (product) => `
          <button
            class="compare-remove-button"
            type="button"
            data-compare-remove="${utils.escapeHtml(product.id)}"
            aria-label="從比較清單移除 ${utils.escapeHtml(product.brand)} ${utils.escapeHtml(product.model)}"
          >移除</button>
        `,
      },
      { label: "分類", get: (product) => categoryById.get(product.category).label },
      { label: "品牌/型號", get: (product) => `${product.brand} ${product.model}` },
      { label: "TWD 價格", get: (product) => utils.formatTwd(product.price.converted) },
      { label: "原幣價格", get: (product) => utils.formatOriginal(product.price) },
      { label: "價格註記", get: (product) => product.price.note || "以來源為準" },
      { label: "價格基準", get: (product) => product.price.basis === "official_suggested"
        ? "官方建議售價"
        : product.price.basis === "retailer_current"
          ? pendingPriceLabel(product.price) || "通路報價"
          : "未標示" },
      { label: "歷史最低價 / 入手時機", get: historicalLowText },
      { label: "賣場評分", get: (product) => retailerRatingText(product) || "未確認" },
      { label: "負評／災情", get: issueResearchText },
      { label: "上市/發售", get: releaseDateText },
      { label: "規格", get: (product) => product.specs.join(" / ") },
      { label: "優勢", get: (product) => product.pros.join(" / ") },
      { label: "留意", get: (product) => product.cons.join(" / ") },
      { label: "適合", get: (product) => product.bestFor },
      { label: "電壓保固", get: (product) => `${product.voltage}；${product.warranty}` },
      { label: "安裝", get: (product) => product.installation
        ? `${({ included_basic: "含基本安裝", excluded: "不含安裝", not_stated: "安裝未標示" })[product.installation.status] || "安裝未標示"}；${product.installation.note}`
        : "依商品頁與現場條件確認" },
    ];

    return `
      <table class="compare-table">
        <caption class="visually-hidden">已選商品橫向比較表</caption>
        <thead>
          <tr>
            <th scope="col">比較項目</th>
            ${selected.map((product) => `<th scope="col">${utils.escapeHtml(`${product.brand} ${product.model}`)}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${rows.map((row) => `
            <tr>
              <th scope="row">${utils.escapeHtml(row.label)}</th>
              ${selected.map((product) => `<td>${row.html ? row.get(product) : utils.escapeHtml(row.get(product))}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  }

  dashboard.templates = {
    retailerRatingText,
    pendingPriceLabel,
    releaseDateText,
    historicalLowInfo,
    historicalLowText,
    issueResearchText,
    issueResearchMarkup,
    imageMarkup,
    specItemMarkup,
    topPickContent,
    topPickMarkup,
    cardMarkup,
    compareTableMarkup,
  };
})();
