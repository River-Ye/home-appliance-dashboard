(() => {
  "use strict";

  const dashboard = globalThis.applianceDashboard;
  const advisor = dashboard.advisor ||= {};
  const labels = new Map((dashboard.categories || []).map(c => [c.id, c.label]));
  const fold = text => String(text || "").normalize("NFKC").toLowerCase();
  const keyword = text => fold(text).replace(/wi[- ]fi/g, "wifi").replace(/usb[- ]c/g, "usbc").replace(/mini led/g, "miniled").replace(/\s+/g, "");
  const number = token => token === undefined ? undefined : Number(token);
  const money = value => "NT$" + value.toLocaleString("zh-TW");
  const priceOf = p => p.channel === "global" ? p.price.converted : p.price.amount;

  // Keep these anchored to the catalog's labeled fields. A shipping carton, a hose
  // clearance or an external subwoofer must never masquerade as a body dimension.
  function dimensions(specs) {
    const raw = specs.find(s => s.startsWith("尺寸：")) || "";
    const body = raw.match(/^尺寸：(含水管 )?寬 ([\d.]+) x 深 ([\d.]+) x 高 ([\d.]+) cm$/);
    if (body) return { width: +body[2], depth: +body[3], height: +body[4], hose: !!body[1] };
    return {};
  }

  function liters(category, specs) {
    if (category === "refrigerator") {
      const prefix = /(?:^(?:容量：總?)?|總(?:有效)?容量[： ]*)\s*(\d+(?:\.\d+)?)\s*(?:L|公升)/i;
      return number(specs.find(s => prefix.test(s))?.match(prefix)[1]);
    }
    if (category === "dehumidifier" || category === "oven") {
      const prefix = category === "oven" ? /^(?:容量：)?([\d.]+)\s*(?:L|公升)/i
        : /^(?:(?:額定|日)?除濕[^；，]{0,9}?[， ]?)?([\d.]+)\s*(?:L|公升)(?!\/kWh)/i;
      return number(specs.find(s => prefix.test(s))?.match(prefix)[1]);
    }
    return undefined;
  }

  const traits = [
    ["安靜", /靜音|低噪|低音量|低運轉音|低分貝|安靜/],
    ["好清潔", /可拆洗|自動清潔|自動清洗|自清潔|易清洗|好清洗|好清潔|易清潔|可水洗/],
    ["省電", /節能標章|(?:一|1)級(?:能效|節能)|(?:能效|能源效率)(?:第)?[一1]級|省電模式/],
    ["智慧控制", /Wi-?Fi|遠端操控|遠端控制|[Aa]pp\s*(?:控制|操作|遙控)|語音控制/],
    ["寵物", /寵物|犬毛|貓毛|毛孩/],
    ["省空間", /窄身|超薄|輕巧|小巧|省空間|節省空間|小體積/],
  ];

  function normalize(product) {
    const { category, model, brand, name, specs = [], bestFor, pros = [] } = product;
    const dual = specs.find(s => s.startsWith("洗/乾容量："))?.match(/^洗\/乾容量：([\d.]+)kg \/ ([\d.]+)kg$/);
    const single = specs.find(s => !/重量|淨重|外箱/.test(s) && /[\d.]+\s*(?:kg|公斤)/i.test(s))
      ?.match(/([\d.]+)\s*(?:kg|公斤)/i);
    const size = category === "monitor" || category === "tv" || category === "fan"
      ? [...specs, name || ""].find(s => /[\d.]+\s*吋/.test(s))?.match(/([\d.]+)\s*吋/) : null;
    const milkSpec = specs.find(s => s.startsWith("奶泡：")) || "";
    const milk = /自動奶|一鍵式奶/.test(milkSpec) || (/奶泡盒/.test(milkSpec) && /一鍵.*奶咖/.test(bestFor))
      ? "auto" : /手動|手作|蒸氣奶泡管/.test(milkSpec) ? "manual" : undefined;
    const areaText = specs.find(s => s.includes("坪")) || "";
    const area = areaText.match(/([\d.]+)\s*[-~～–至]\s*([\d.]+)\s*坪/) || areaText.match(/([\d.]+)\s*坪/);
    const uncertain = /未(?:標示|確認|提供|見|明?列|在.{0,12}明列)|資訊不一致|查不到|依商品頁|另購|選配|另確認|藍牙或\s*Wi[- ]?Fi/i;
    const absent = /不(?:支援|含|適用|提供|能把|具備)|非內建|沒有|無(?:法|內建|ThinQ|Wi[- ]?Fi|此功能|獨立|腿托|\s*\d+(?:\.\d+)?\s*GHz)|：無$/i;
    // A dosing field can qualify its label after a comma. Read it before splitting.
    const terms = specs.flatMap(line => {
      if (/^自動投入[：:]/.test(line) && (uncertain.test(line) || absent.test(line) || /列無|[：:]\s*無/.test(line))) return [];
      const value = line.replace(/^蒸氣[／/]除菌[：:]/, "");
      return value.split(/[；。，、]/).filter(term => !uncertain.test(term) && !absent.test(term));
    });
    const features = traits.filter(([, pattern]) => terms.some(s => pattern.test(s))).map(([tag]) => tag);
    if (product.installation?.status === "included_basic") features.push("基本安裝");
    if (milk === "auto") features.push("自動奶泡");
    const tags = [...new Set([...features, ...(product.tags || [])])];
    // Put model-specific, sourced use cases inside the encoder's 128-character
    // input. Generic category copy and claims in prose are not hard specs.
    const introduction = product.descriptionSources?.length ? product.description : "";
    const text = [labels.get(category), brand, model, introduction, name, ...tags, bestFor, ...specs.slice(0, 5), ...pros]
      .filter(Boolean).join(" ").replace(/\s+/g, " ").slice(0, 320);
    return {
      text, tags, features, ...dimensions(specs),
      wash: number(category === "washer" ? single?.[1] : dual?.[1]),
      dry: number(category === "dryer" ? single?.[1] : dual?.[2]),
      capacity: liters(category, specs),
      inch: number(size?.[1]),
      coffeeType: category === "coffee" ? specs.find(s => /^類型：[全半]自動$/.test(s))?.slice(3) : undefined,
      milk,
      roomMax: product.roomSizeUpperPing ?? number(area?.[2] ?? area?.[1]),
      roomMin: area?.[2] ? Number(area[1]) : undefined,
      searchable: [brand, model, (name || "").replace(/不含安裝/g, ""), ...terms].map(keyword).join(" "),
    };
  }

  // No semantic score, ranking, or user preference may override these predicates.
  const limits = [
    ["maxPrice", "amount", "預算上限", "元", 1],
    ["minPrice", "amount", "預算下限", "元", -1],
    ["maxDepth", "depth", "機深上限", "cm", 1],
    ["maxWidth", "width", "機寬上限", "cm", 1],
    ["maxHeight", "height", "機高上限", "cm", 1],
    ["minWash", "wash", "洗衣下限", "kg", -1],
    ["minDry", "dry", "烘衣下限", "kg", -1],
    ["minCapacity", "capacity", "容量下限", "L", -1],
    ["minInch", "inch", "尺寸下限", "吋", -1],
    ["maxInch", "inch", "尺寸上限", "吋", 1],
  ];

  function eligible(product, state, verifiedIds) {
    const price = product?.price;
    if (!price || price.basis !== "retailer_current" || price.retained || price.preorder) return false;
    if (verifiedIds && !verifiedIds.has(product.id)) return false;
    if (product.channel !== (state.channel || "tw") || (product.channel === "tw" && price.currency !== "TWD")) return false;
    if (!Number.isFinite(priceOf(product)) || priceOf(product) <= 0) return false;
    return !state.category || state.category === "all" || product.category === state.category;
  }

  function passes({ product: p, profile: f }, state) {
    if (state.brand && fold(p.brand) !== fold(state.brand)) return false;
    if (state.excludeBrands?.some(b => fold(b) === fold(p.brand))) return false;
    if (state.installation === "required" && p.installation?.status !== "included_basic") return false;
    if (state.coffeeType && state.coffeeType !== f.coffeeType) return false;
    if (state.milk && state.milk !== f.milk) return false;
    if (state.terms?.some(term => !f.searchable.includes(keyword(term)))) return false;
    // Body dimensions cannot establish fit for the entire installation.
    if (state.spaceDepth != null || state.spaceWidth != null) return false;
    return limits.every(([field, key, , , direction]) => state[field] == null ||
      (Number.isFinite(f[key]) && direction * f[key] <= direction * state[field]));
  }

  function roomMatch(f, roomPing) {
    return roomPing > 0 && f.roomMax >= roomPing && !(f.roomMin > roomPing);
  }

  function assess(row, state, scores) {
    const { profile: f, product: p } = row;
    const preferences = new Set(state.preferences);
    if (state.installation === "preferred") preferences.add("基本安裝");
    const reasons = [];
    const cautions = [];
    const similarity = scores?.[p.id];
    const semantic = Number.isFinite(similarity) ? Math.max(0, Math.min(1, similarity)) : 0;
    let score = (p.score || 0) / 100 + semantic;
    const facts = [];
    if (f.wash) facts.push("洗 " + f.wash + " kg");
    if (f.dry) facts.push("烘 " + f.dry + " kg");
    if (f.capacity) facts.push(f.capacity + (p.category === "dehumidifier" ? " L 級" : " L"));
    if (f.coffeeType) facts.push(f.coffeeType);
    if (f.milk) facts.push(f.milk === "auto" ? "自動奶泡" : "手動奶泡");
    if (f.inch) facts.push(f.inch + " 吋");
    if (f.width) facts.push((f.hose ? "含水管 " : "") + "寬 " + f.width + " × 深 " + f.depth + " × 高 " + f.height + " cm");
    if (facts.length) reasons.push(facts.join(" · "));
    const matched = f.features.filter(tag => preferences.has(tag));
    if (matched.length) {
      reasons.push("符合偏好「" + matched.join("、") + "」");
      score += matched.length * 2;
    }
    if (preferences.has("容量")) score += Math.log1p(f.capacity || f.wash || f.dry || 0);
    if (roomMatch(f, state.roomPing)) {
      reasons.push("目錄標示" + (f.roomMin ? " " + f.roomMin + "–" : " ") + f.roomMax + " 坪");
      score += 2;
    } else if (state.roomPing) {
      cautions.push(f.roomMax ? "坪數與標示範圍不符，請另核對適用面積。" : "尚無明確的適用坪數資料。");
      score -= f.roomMax ? 2 : 1;
    }
    if (p.installation?.status === "included_basic") reasons.push("通路標示含基本安裝，額外施工需另計。");
    else if (state.installation || ["washerdryer", "washer", "dryer", "refrigerator", "aircon"].includes(p.category)) {
      cautions.push(p.installation?.status === "excluded" ? "通路未含基本安裝。" : "基本安裝範圍及費用待確認。");
    }
    if (p.channel === "global") cautions.push("海外報價按匯率換算，請另核對稅運、電壓與保固。");
    if (p.issueResearch?.status === "common_issue") {
      cautions.push("有集中負評紀錄，請核對商品卡的回報內容。");
      score -= preferences.has("少負評") ? 3 : 0.1;
    } else if (preferences.has("少負評") && p.issueResearch?.status === "no_common_issue") {
      reasons.push("截至查核日，查無達門檻的集中負評／災情");
      score += 1;
    }
    if (state.maxDepth != null || state.maxWidth != null || state.maxHeight != null) {
      const clearance = p.specs?.find(s => /後方|預留|開門參考深度/.test(s));
      cautions.push(clearance || "機身尺寸不代表安裝空間，請另核對散熱、開門與配線需求。");
    }
    if (!reasons.length) reasons.push(p.specs?.[0] || p.name || p.model);
    return { ...row, score, reasons, cautions };
  }

  function comparePair(first, second) {
    if (!first || !second) return "";
    const [a, b] = first.profile.amount <= second.profile.amount ? [first, second] : [second, first];
    const delta = b.profile.amount - a.profile.amount;
    const message = !delta ? a.product.model + " 與 " + b.product.model + " 報價相同。"
      : a.product.model + " 比 " + b.product.model + " 便宜 " + money(delta) + "。";
    if (a.product.category !== b.product.category) return message;
    const differences = [];
    for (const [key, label, unit] of [["depth", "深度", "cm"], ["width", "寬度", "cm"], ["wash", "洗衣", "kg"],
      ["dry", "烘衣", "kg"], ["capacity", "容量", "L"], ["inch", "尺寸", "吋"]]) {
      const x = a.profile[key];
      const y = b.profile[key];
      if (x && y && x !== y && a.profile.hose === b.profile.hose) {
        differences.push(label + "分別為 " + x + " 和 " + y + " " + unit);
      }
    }
    const installed = [a, b].filter(m => m.product.installation?.status === "included_basic");
    if (installed.length === 1) differences.unshift(installed[0].product.model + " 明列含基本安裝");
    return message + (differences.length ? differences.slice(0, 2).join("，") + "。" : "");
  }

  // Each proposed patch is evaluated independently. Never change the submitted criteria.
  function alternatives(rows, state) {
    const suggestions = [];
    function offer(label, patch) {
      const count = rows.filter(r => passes(r, { ...state, ...patch })).length;
      if (count) suggestions.push({ label: label + "（" + count + " 款）", patch });
    }
    if (state.spaceDepth != null || state.spaceWidth != null) {
      const patch = { spaceDepth: undefined, spaceWidth: undefined };
      if (state.spaceDepth != null) patch.maxDepth = Math.min(state.maxDepth ?? Infinity, state.spaceDepth);
      if (state.spaceWidth != null) patch.maxWidth = Math.min(state.maxWidth ?? Infinity, state.spaceWidth);
      offer("僅比對機身尺寸", patch);
      return suggestions;
    }
    for (const [field, key, label, unit, direction] of limits) {
      if (state[field] == null) continue;
      const relaxed = { ...state, [field]: undefined };
      const possible = rows.filter(r => Number.isFinite(r.profile[key]) && passes(r, relaxed));
      const values = possible.map(r => r.profile[key]);
      if (values.length) {
        const nearest = direction > 0 ? Math.min(...values) : Math.max(...values);
        offer(label + "改為 " + nearest.toLocaleString("zh-TW") + " " + unit, { [field]: nearest });
      }
    }
    if (state.installation === "required") offer("基本安裝改為優先", { installation: "preferred" });
    if (state.brand) offer("不限指定品牌", { brand: undefined });
    return suggestions.slice(0, 3);
  }

  function ask(state, count) {
    if (state.spaceDepth != null || state.spaceWidth != null) {
      return "目前資料無法確認含配線、管路與散熱的安裝空間。要先按機身尺寸篩選嗎？";
    }
    if (!count) return "沒有足夠資料確認符合全部條件的商品。要修改哪一項條件？";
    if (!state.category || state.category === "all") return "想先比較哪一類商品？";
    if (state.category === "coffee" && !state.milk) return "製作拿鐵時，想自動打奶泡，還是接受手動打奶？";
    if (state.category === "washerdryer" && state.minDry == null) return "每次至少需要烘幾公斤衣物？";
    if (["washerdryer", "refrigerator", "coffee"].includes(state.category) && state.maxDepth == null) return "機身深度最多幾公分？請先扣除散熱、配線及管路空間。";
    if (state.category === "washerdryer" && !state.installation) return "需要通路明列含基本安裝嗎？";
    if (["purifier", "aircon", "dehumidifier"].includes(state.category) && !state.roomPing) return "預計使用的房間約幾坪？";
    if (state.maxPrice == null) return "希望預算控制在多少元以內？";
    return "還想調整預算、指定品牌或加入其他條件嗎？";
  }

  function recommend(products, state, scores = {}, verifiedIds = null) {
    state ||= {};
    const rows = (Array.isArray(products) ? products : [])
      .filter(p => eligible(p, state, verifiedIds))
      .map(product => ({ product, profile: { ...normalize(product), amount: priceOf(product) } }));
    const matches = rows.filter(r => passes(r, state)).map(r => assess(r, state, scores));
    const lowPrice = state.preferences?.includes("低價");
    matches.sort((a, b) => (lowPrice && a.profile.amount - b.profile.amount) ||
      b.score - a.score || a.product.rank - b.product.rank || a.product.id.localeCompare(b.product.id));
    return {
      matches, eligibleCount: rows.length,
      comparison: comparePair(matches[0], matches[1]),
      question: ask(state, matches.length),
      suggestions: matches.length ? [] : alternatives(rows, state),
    };
  }

  Object.assign(advisor, { normalize, recommend, comparePair });
})();
