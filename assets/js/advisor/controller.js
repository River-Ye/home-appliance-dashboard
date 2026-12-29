(() => {
  "use strict";

  const dashboard = globalThis.applianceDashboard;
  const { advisor, templates, utils, ui, products, categories, categoryById, advisorCatalog, meta } = dashboard;
  const $ = id => document.getElementById(id);
  const panel = $("advisor");
  const input = $("advisorInput");
  const response = $("advisorResponse");
  const ai = $("advisorAI");
  const defaultPlaceholder = input.placeholder;
  const examples = [
    "洗脫烘兩萬元內，洗至少 12 公斤、烘至少 8 公斤，機身深度不能超過 62 公分",
    "每天喝拿鐵，找全自動咖啡機，機寬 25 公分以內，預算兩萬五",
    "冰箱 400L 以上，機身寬 70 公分內",
  ];
  const verified = new Set(advisorCatalog?.verified);
  const history = [];
  let turn = null;
  let result = null;
  let limit = 3;
  let search = null;
  let modelGeneration = 0;
  let revision = 0;
  let loading = false;

  function element(tag, text, style) {
    const node = document.createElement(tag);
    if (style) node.className = style;
    if (text) node.textContent = text;
    return node;
  }

  function button(label, action, style) {
    const node = element("button", label, style);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  }

  function link(label, url) {
    const node = element("a", label);
    node.href = url;
    node.target = "_blank";
    node.rel = "noopener noreferrer";
    return node;
  }

  function description(key, value) {
    const labels = {
      category: categoryById.get(value)?.label,
      maxPrice: "預算 ≤ " + utils.formatTwd(value), minPrice: "預算 ≥ " + utils.formatTwd(value),
      maxWidth: "機寬 ≤ " + value + " cm", maxDepth: "機深 ≤ " + value + " cm",
      maxHeight: "機高 ≤ " + value + " cm", spaceDepth: "空間深 " + value + " cm",
      spaceWidth: "空間寬 " + value + " cm", minInch: "至少 " + value + " 吋",
      maxInch: "最大 " + value + " 吋", minCapacity: "至少 " + value + " L",
      minWash: "洗 ≥ " + value + " kg", minDry: "烘 ≥ " + value + " kg",
      excludeBrands: "排除 " + value, channel: value === "global" ? "海外通路" : "台灣通路",
      installation: { required: "須含基本安裝", preferred: "優先含基本安裝", any: "安裝不限" }[value],
      milk: value === "auto" ? "自動奶泡" : "手動奶泡",
      roomPing: value + " 坪（偏好）", preferences: "優先 " + value,
    };
    return labels[key] || value;
  }

  function edit(patch, label) {
    const state = { ...turn.state, ...patch };
    for (const [key, value] of Object.entries(state)) {
      if (value == null || (Array.isArray(value) && !value.length)) delete state[key];
    }
    // Keep the user's scenario while rebuilding constraints. A removed budget,
    // brand or feature should no longer influence semantic matches.
    const context = turn.context.split(/[，,。；;！？!?\n]/).filter(part => {
      if (!part.trim()) return false;
      const fields = advisor.parse(part, { category: state.category }).state;
      return Object.keys(fields).every(key => key === "category");
    }).join("，");
    const conditions = Object.entries(state).filter(([key]) => key !== "excludeBrands")
      .flatMap(([key, value]) => [value].flat().map(v => description(key, v))).join(" ");
    const query = [context, conditions].filter(Boolean).join(" ").slice(-320);
    advance({ state, context, query, label, notices: [] });
  }

  function chipList(state) {
    const row = element("div", "", "adv-chips advisor-group");
    for (const [key, values] of Object.entries(state)) {
      for (const value of [values].flat()) {
        const label = description(key, value);
        const btn = button(label + " ×", () => {
          const remaining = Array.isArray(values) ? values.filter(v => v !== value) : undefined;
          if (key === "category") reset();
          else edit({ [key]: remaining }, "移除「" + label + "」");
        });
        btn.setAttribute("aria-label", key === "category" ? "清除分類與選購條件" : "移除" + label);
        row.append(btn);
      }
    }
    return row;
  }

  function categoryPicker(scores) {
    const row = element("div", "", "advisor-actions");
    const select = element("select");
    select.setAttribute("aria-label", "選擇顧問的商品分類");
    select.append(new Option("選擇商品分類", ""));
    for (const { id, label } of categories) select.append(new Option(label, id));
    const pick = id => advance({ ...turn, state: { ...turn.state, category: id },
      label: categoryById.get(id).label, notices: [] });
    select.addEventListener("change", () => { if (select.value) pick(select.value); });
    row.append(select);
    if (scores) {
      const ranked = products.filter(p => verified.has(p.id) && Number.isFinite(scores[p.id]))
        .sort((a, b) => scores[b.id] - scores[a.id]);
      for (const id of [...new Set(ranked.map(p => p.category))].slice(0, 3)) {
        row.append(button(categoryById.get(id).label, () => pick(id)));
      }
    }
    return row;
  }

  function followUp(state, matches, suggestions) {
    const row = element("div", "", "advisor-actions");
    const offer = (label, patch) => row.append(button(label, () => edit(patch, label)));
    if (!matches.length) {
      for (const { label, patch } of suggestions) offer(label, patch);
    } else if (state.category === "coffee" && !state.milk) {
      offer("要自動奶泡", { milk: "auto" });
      offer("想手動打奶", { milk: "manual" });
    } else if (state.category === "washerdryer" && !state.minDry) {
      for (const kg of [6, 8, 10]) offer("至少烘 " + kg + " kg", { minDry: kg });
    } else if (["washerdryer", "coffee", "refrigerator"].includes(state.category) && !state.maxDepth) {
      row.append(button("輸入深度", () => draft("機身深度最多 ")));
    } else if (state.category === "washerdryer" && !state.installation) {
      offer("必須含基本安裝", { installation: "required" });
      offer("有含更好", { installation: "preferred" });
      offer("不用", { installation: "any" });
    } else if (["dehumidifier", "purifier", "aircon"].includes(state.category) && !state.roomPing) {
      for (const n of [6, 10, 15]) offer(n + " 坪", { roomPing: n });
    } else if (!state.maxPrice) {
      row.append(button("輸入預算", () => draft("預算 ")));
    } else {
      if (!state.preferences?.includes("低價")) offer("價格低的優先", { preferences: [...(state.preferences || []), "低價"] });
      row.append(button("調整預算", () => draft("預算改成 ")));
    }
    return row;
  }

  function draft(text) {
    input.value = text;
    input.focus();
    input.setSelectionRange(text.length, text.length);
  }

  function addToComparison(rows) {
    for (const { product } of rows) dashboard.state.compare.add(product.id);
    ui.render();
    const heading = document.querySelector("#comparePanel h2");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: "start", behavior: "instant" });
  }

  function productCard(row) {
    const { product: p, reasons, cautions, profile } = row;
    const card = element("article", "", "adv-product");
    card.dataset.advisorId = p.id;
    const head = element("header");
    if (p.image) {
      const image = element("img");
      image.alt = "";
      image.referrerPolicy = "no-referrer";
      image.loading = "lazy";
      image.addEventListener("error", () => image.remove(), { once: true });
      image.src = p.image;
      head.append(image);
    }
    const title = element("div");
    title.append(element("h4", p.brand + " " + p.model),
      element("strong", (p.channel === "global" ? "約 " : "") + utils.formatTwd(profile.amount), "adv-price"),
      element("div", p.buyLabel, "adv-caption"));
    head.append(title);
    const list = element("ul");
    for (const reason of reasons) list.append(element("li", reason));
    card.append(head, list);
    for (const caution of cautions) card.append(element("p", caution, "adv-caution"));
    const details = element("details");
    details.append(element("summary", "規格與推薦依據"));
    if (p.descriptionSources?.length) {
      details.append(element("p", p.description));
      const sources = element("p", "");
      for (const { url, host, label, accessibleLabel } of utils.descriptionLinks(p)) {
        const reference = link(label, url);
        reference.title = host;
        reference.setAttribute("aria-label", accessibleLabel);
        sources.append(reference, " ");
      }
      if (sources.childElementCount) details.append(sources);
    }
    const position = advisorCatalog.pricePosition[p.id];
    if (position) {
      const [rank, count] = position;
      details.append(element("p", "同組 " + count + " 款台灣通路報價，價格由低到高排第 " + rank +
        "。依分類、機型與報價基準分組，未計額外安裝費。"));
    }
    const historyInfo = templates.historicalLowInfo(p);
    for (const fact of [p.bestFor, p.specs.join(" · "), p.cons?.join("、"), p.installation?.note,
      p.price.note || p.price.confidence, historyInfo.lowText + " · " + historyInfo.detail, templates.issueResearchText(p)]) {
      if (fact) details.append(element("p", fact));
    }
    if (/^https?:\/\//.test(historyInfo.sourceUrl)) details.append(link("查看歷史價格來源", historyInfo.sourceUrl));
    const foot = element("footer");
    foot.append(link("查看通路 ↗", p.buyUrl), button("加入比較", () => addToComparison([row])));
    card.append(details, foot);
    return card;
  }

  function drawResults() {
    const { matches, comparison } = result;
    const shown = matches.slice(0, limit);
    const group = element("div", "", "adv-list");
    for (const row of shown) group.append(productCard(row));
    const actions = element("div", "", "adv-result-actions");
    if (comparison) response.append(element("p", comparison, "adv-comparison"));
    if (shown.length) {
      const compare = button("比較前 " + Math.min(3, shown.length) + " 款", () => addToComparison(shown.slice(0, 3)), "adv-primary");
      compare.id = "advisorCompare";
      if (shown.length > 1) actions.append(compare);
      if (matches.length > limit) actions.append(button("再看 " + Math.min(matches.length - limit, 3) + " 款", () => {
        limit += 3;
        render();
        const next = response.querySelectorAll(".adv-product")[limit - 3];
        next.tabIndex = -1;
        next.focus();
      }));
      response.append(group, actions);
    }
  }

  function render() {
    response.replaceChildren();
    response.hidden = !turn;
    $("advisorHistory").hidden = !turn;
    $("advisorIdeas").hidden = !!turn;
    input.placeholder = turn ? "追加條件，例如「不要小米」或「預算改成三萬」…" : defaultPlaceholder;
    $("advisorSend").firstChild.textContent = turn ? "更新 " : "幫我挑 ";
    if (!turn) return;
    const { state, label, notices } = turn;
    const summary = element("div", "", "adv-row");
    const count = result?.matches.length || 0;
    const message = !state.category ? "想找哪一類商品？" :
      count ? "符合已套用條件 " + count + " 款" : "沒有可確認符合的商品";
    summary.append(element("h3", message), element("span", label, "adv-caption"));
    response.append(summary, chipList(state));
    for (const notice of notices) response.append(element("p", notice, "adv-notice"));
    $("advisorStatus").textContent = message + (result?.question || "");
    if (!state.category) {
      response.append(categoryPicker(turn.scores));
      return;
    }
    const { question, suggestions, matches } = result;
    const previous = history.at(-1)?.state;
    const { maxPrice, ...rest } = state;
    if (previous?.maxPrice && maxPrice && previous.maxPrice !== maxPrice &&
        previous.category === state.category) {
      const before = advisor.recommend(products, { ...rest, maxPrice: previous.maxPrice }, {}, verified).matches.length;
      const delta = count - before;
      const change = delta === 0 ? "可選款數不變" : (delta > 0 ? "增加 " : "減少 ") + Math.abs(delta) + " 款";
      response.append(element("p", "其他條件相同時，預算從 " + utils.formatTwd(previous.maxPrice) +
        " 改為 " + utils.formatTwd(maxPrice) + "，" + change + "。"));
    }
    response.append(element("p", question, "adv-question"), followUp(state, matches, suggestions));
    const mode = turn.scores ? "AI 語意輔助排序" : "條件篩選";
    response.append(element("p", mode + " · " + meta.dataDate + " 目錄 · " +
      (state.channel === "global" ? "海外折合價，未計稅運" : "台灣通路參考價") +
      "。依上方條件比對，偏好用於排序。實際供貨與安裝請向通路確認。", "adv-caption"));
    drawResults();
  }

  function aiStatus(message) {
    $("advisorAIStatus").textContent = message;
    $("advisorAIStatus").hidden = !message;
  }

  function stopModel(message = "") {
    modelGeneration++;
    advisor.unloadSemantic?.();
    search = null;
    loading = false;
    ai.setAttribute("aria-pressed", "false");
    $("advisorAILabel").textContent = "AI 語意搜尋";
    $("advisorAIHint").textContent = "首次約 41 MB・本機運算";
    aiStatus(message);
  }

  async function evaluate() {
    const current = ++revision;
    limit = 3;
    const restoreFocus = response.contains(document.activeElement);
    response.inert = true;
    panel.setAttribute("aria-busy", "true");
    const active = turn;
    if (active) {
      active.scores = null;
      if (search && active.query) {
        $("advisorStatus").textContent = "在本機比對商品";
        try {
          const scores = await search(active.query);
          if (current !== revision) return;
          active.scores = scores;
        } catch {
          if (current !== revision) return;
          stopModel("語意比對暫時無法使用，已保留條件並改用一般選購。");
        }
      }
    }
    result = active?.state.category ? advisor.recommend(products, active.state, active.scores, verified) : null;
    render();
    response.inert = false;
    if (restoreFocus && active && document.activeElement === document.body) {
      const heading = response.querySelector("h3");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    panel.setAttribute("aria-busy", "false");
  }

  function advance(next) {
    if (history.length >= 12) history.shift();
    if (turn) history.push({ ...turn, scores: null });
    turn = next;
    input.value = "";
    return evaluate();
  }

  function submit(text) {
    if (!text.trim()) return;
    const previous = turn?.state;
    if (previous?.category === "washerdryer" && previous.minDry && previous.maxDepth &&
        !previous.installation && result?.matches.length) {
      if (/^(要|需要|是|好|一定要)[。！!]?$/.test(text)) return edit({ installation: "required" }, "須含基本安裝");
      if (/^(不要|不用|不需要|不用安裝|否|不必|都可以)[。！!]?$/.test(text)) return edit({ installation: "any" }, "安裝不限");
    }
    const { state, notices, recognized } = advisor.parse(text, previous);
    const sameCategory = turn && state.category === turn.state.category;
    const query = (sameCategory ? turn.query + " " : "") + text;
    const context = (sameCategory ? turn.context + "，" : "") + text;
    const label = recognized || search ? text : "這句話尚未套用為篩選條件";
    advance({ state, notices, context: context.slice(-320), query: query.slice(-320), label });
  }

  function reset() {
    history.length = 0;
    turn = null;
    input.value = "";
    $("advisorStatus").textContent = "已清除選購條件。";
    evaluate();
    input.focus();
  }

  async function toggleModel() {
    if (search || loading) {
      stopModel();
      return evaluate();
    }
    const current = ++modelGeneration;
    loading = true;
    $("advisorAILabel").textContent = "取消載入";
    $("advisorAIHint").textContent = "0%";
    aiStatus("正在載入本機模型，仍可先按條件選購。");
    try {
      const ready = await advisor.loadSemantic(progress => {
        if (current === modelGeneration) $("advisorAIHint").textContent = progress + "%";
      });
      if (current !== modelGeneration) return;
      search = ready;
      loading = false;
      ai.setAttribute("aria-pressed", "true");
      $("advisorAILabel").textContent = "AI 語意搜尋";
      $("advisorAIHint").textContent = "已啟用・本機運算";
      aiStatus("需求只在本機比對。可以試試「臥室淺眠，想要風聲小一點」。");
      await evaluate();
    } catch {
      if (current === modelGeneration) stopModel("裝置無法載入模型，仍可用分類、預算與規格選購。");
    }
  }

  function initialize() {
    if (!advisor?.parse || !advisor.recommend || advisorCatalog?.version !== meta.cacheVersion || !verified.size) {
      panel.hidden = true;
      return;
    }
    input.disabled = false;
    $("advisorSend").disabled = false;
    ai.disabled = typeof advisor.loadSemantic !== "function";
    $("advisorForm").addEventListener("submit", event => {
      event.preventDefault();
      submit(input.value.trim());
    });
    $("advisorIdeas").addEventListener("click", event => {
      const node = event.target.closest("button[data-example]");
      if (node) submit(examples[node.dataset.example]);
    });
    $("advisorReset").addEventListener("click", reset);
    $("advisorUndo").addEventListener("click", () => {
      if (!history.length) return reset();
      turn = history.pop();
      input.value = "";
      evaluate();
    });
    ai.addEventListener("click", toggleModel);
  }

  window.addEventListener("appliance:ready", initialize, { once: true });
})();
