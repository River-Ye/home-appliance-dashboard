(() => {
  "use strict";
  const dashboard = globalThis.applianceDashboard;
  const advisor = dashboard.advisor ||= {};

  // 僅把目錄中的分類、品牌與明確的白名單條件帶入推薦；自由文字留給語意搜尋。
  const categoryAliases = {
    tv: ["電視機"], soundbar: ["聲霸", "單件式劇院"], fan: ["風扇", "立扇", "塔扇"],
    purifier: ["空氣清淨", "空氣淨化器", "清淨機"], dehumidifier: ["除濕"],
    aircon: ["空調", "冷暖氣"], robot: ["掃地機器人", "掃拖", "掃地機"],
    vacuum: ["手持吸塵", "無線吸塵"], washerdryer: ["洗衣機洗脫烘", "洗脫烘洗衣機", "洗烘衣機", "洗脫烘衣機", "洗脫烘", "洗脫乾", "洗烘", "洗乾一體"],
    dryer: ["乾衣機"], garmentcare: ["衣物護理機"], refrigerator: ["電冰箱"],
    comforter: ["羽絨被", "涼被"], pillow: ["枕芯"],
    cookware: ["平底鍋", "不沾鍋", "炒鍋"], knife: ["菜刀", "主廚刀"],
    blender: ["果汁機", "調理機"], coffee: ["義式咖啡", "咖啡機"], oven: ["氣炸鍋", "烤箱", "微波爐"],
    waterdispenser: ["飲水機"], bidet: ["免治"], smartlock: ["智慧門鎖", "智能鎖"],
    wifi: ["路由器", "分享器", "router"], "network-switch": ["交換器"],
    standingdesk: ["升降桌"], chair: ["辦公椅", "人體工學椅"], monitor: ["螢幕", "顯示器"],
    monitorarm: ["螢幕支架", "螢幕架", "螢幕懸臂", "螢幕懸臂支架"], mousepad: ["桌墊"],
  };
  const brandAliases = {
    panasonic: ["國際牌", "松下"], xiaomi: ["小米", "米家"], samsung: ["三星"], lg: ["樂金"],
    hitachi: ["日立"], sharp: ["夏普"], toshiba: ["東芝"], philips: ["飛利浦"], bosch: ["博世"],
    sanlux: ["台灣三洋", "三洋"], electrolux: ["伊萊克斯"], whirlpool: ["惠而浦"],
    teco: ["東元"], sampo: ["聲寶"], tatung: ["大同"], delonghi: ["迪朗奇", "德龍"],
    dyson: ["戴森"], daikin: ["大金"], asus: ["華碩"], acer: ["宏碁"], logitech: ["羅技"],
    roborock: ["石頭科技"], dreame: ["追覓"], sony: ["索尼"], rinnai: ["林內"],
    "mitsubishi electric": ["三菱電機"], sakura: ["櫻花牌"], muji: ["無印良品"],
  };
  const preferenceRules = {
    安靜: /安靜|靜音|低噪|睡眠淺|睡眠很淺|淺眠|不.{0,7}吵|怕吵|夜間|晚上|噪音小|聲音小/,
    省電: /省電|節電|節能|低耗電|電費|一級能效/,
    好清潔: /好清洗|好清潔|易清潔|好洗|容易清|方便清|自動清潔|好打理|易打理/,
    寵物: /寵物|毛孩|貓|狗|毛小孩/,
    省空間: /省空間|不佔|不占|小空間|空間小|小坪數|小巧|窄版|小台/,
    低價: /便宜|低價|最省|划算|省錢|平價|高cp|cp值|性價比/,
    容量: /大容量|容量大|容量優先|多人口|大家庭/,
    智慧控制: /智慧控制|手機控制|遠端控制|app控制|手機操控|智慧家庭/,
    少負評: /少負評|負評少|少災情|災情少|口碑好|故障率低/,
  };
  const keywords = ["2K", "4K", "8K", "OLED", "QLED", "Mini LED", "USB-C", "HEPA", "Wi-Fi", "HDMI 2.1", "熱泵", "變頻", "冷暖", "冷專", "自動投入", "左開", "右開", "雙門", "三門", "四門", "五門", "六門"];
  const normalize = (s) => String(s || "").normalize("NFKC").toLowerCase().replace(/臺/g, "台").replace(/内/g, "內").replace(/\s+/g, "");
  const excluded = (s) => /(?:不要|不想要?|不考慮|排除|不買|不選|不接受|拒絕|不含|避開|除了|非)(?:買|看|選|用)?$/.test(s);
  const distinct = (list) => [...new Set(list)];

  function keywordK(match, amount, index, source) {
    if (/^[248]$/.test(amount) && !/(?:預算|價格|最多|上限|台幣|NT\$|\$)$/i.test(source.slice(0, index))) return match;
    return Number(amount) * 1000 + "元";
  }

  function numberOf(term) {
    const digits = term.replace(/[零〇一二兩三四五六七八九]/g, (c) => String("零一二三四五六七八九".indexOf(c === "〇" ? "零" : c === "兩" ? "二" : c)));
    let total = 0;
    let last = 1;
    // 「二萬五」與「兩萬零五」分別代表 25,000 與 20,005。
    const tail = digits.replace(/([0-9.]*)(萬|千|百|十)/g, (_, value, unit) => {
      last = { 萬: 10000, 千: 1000, 百: 100, 十: 10 }[unit];
      total += Number(value || 1) * last;
      return "";
    });
    return total + Number(tail) * (last > 10 && tail.length === 1 ? last / 10 : 1);
  }

  function numericText(text) {
    return text.replace(/(\d),(?=\d{3}(?!\d))/g, "$1")
      .replace(/英?寸/g, "吋")
      .replace(/(\d+(?:\.\d+)?)k(?![a-z])/g, keywordK)
      // 保留品牌「三星」「三洋」的「三」，避免「兩萬三星」被判成兩萬三。
      .replace(/三(?=星|洋|菱)/g, " ")
      .replace(/[0-9零〇一二兩三四五六七八九十百千萬]+(?:[.點]\d+[萬千]?)?/g, (term, index, source) => {
        const value = numberOf(term.replace("點", "."));
        if (!Number.isFinite(value) || term.length > 14) return term;
        const after = source.slice(index + term.length);
        if (/[萬千]/.test(term) && !/^(元|塊|公斤|公升|毫米|公分|mm|cm|kg|l|分貝|坪|吋|瓦|w)/.test(after)) return value + "元";
        return String(value);
      });
  }

  function budget(text, state, set, notices) {
    if (/美元|美金|日圓|日幣|歐元|人民幣|usd|us\$|jpy|eur|cny/.test(text)) {
      notices.push("預算以新台幣計，外幣金額尚未套用。");
      return;
    }
    if (/(預算|價[格錢])(不限|沒上限|都可)|不限(預算|價[格錢])|取消預算/.test(text)) {
      set("maxPrice");
      set("minPrice");
      return;
    }
    const range = text.match(/(\d{3,8})(?:元)?(?:~|至|到|-)(\d{3,8})(?:元|塊|$|[,。])/);
    if (range) {
      set("minPrice", Number(range[1]));
      set("maxPrice", Number(range[2]));
      return;
    }
    for (const m of text.matchAll(/\d{1,8}(?:\.\d+)?/g)) {
      const before = text.slice(0, m.index);
      const after = text.slice(m.index + m[0].length);
      if (/^(?:mm|cm|kg|l|公分|坪|公升|吋|公斤|毫米|厘米|hz|w|分貝|db|%|門|隻|個|人)/.test(after)) continue;
      const value = Number(m[0]);
      const delta = before.match(/(?:^|預算|再|[,、])(?:再)?(多|少|加|減|增加|減少|提高|降低)$/);
      if (delta && (value >= 100 || /^(元|塊)/.test(after))) {
        const change = /少|減|降低/.test(delta[1]) ? -value : value;
        if (state.maxPrice + change > 0) set("maxPrice", state.maxPrice + change);
        else notices.push("請直接指定調整後的預算。");
        continue;
      }
      if (/^(元|塊)/.test(after) || /(?:預算|價格|價錢|售價|台幣|nt\$?|twd|\$)(?:最多|至少|上限|下限|抓|有|改|大約|約|是|在|為|[:]|提高|增加|降|減少|調整|到|成|至|不超過|不能超過)*$/.test(before)
        || /^\d{3,8}$/.test(text) || (value >= 1000 && !/[a-z0-9-]$/.test(before) && /^(?:以[上內下]|內|左右|[,。]|$)/.test(after))) {
        set(/^(?:以上|起)/.test(after) || /(?:至少|下限|最低預算)$/.test(before) ? "minPrice" : "maxPrice", value);
      }
    }
  }

  function measurements(text, state, set, notices, followup) {
    const washing = state.category === "washerdryer";
    const clearDimension = /(?:取消|移除|不再限制|不用限制|不要限制|不限)(?:機身|機|空間)?([寬深高])度?|([寬深高])度?(?:不限制|不限|沒有限制)/g;
    for (const match of text.matchAll(clearDimension)) {
      const key = { 寬: "Width", 深: "Depth", 高: "Height" }[match[1] || match[2]];
      set("max" + key);
      set("space" + key);
    }
    const withUnits = text
      .replace(/([深寬高]度?(?:不能超過|不超過|最多|上限|至多|改成|改為|放寬到|為|:)?\d{1,3}(?:\.\d+)?)(?=$|[,、。寬深高]|以[內下])/g, "$1cm")
      .replace(/([洗烘乾](?:衣|滌|乾)?(?:容量)?(?:至少|最少|改成|改為|:)?\d{1,2}(?:\.\d+)?)(?=$|[,、。/烘乾深寬高機]|以上|預算|價[格錢]|不要|最好|希望)/g, "$1kg");
    if (withUnits !== text) notices.push("未寫單位的機身尺寸以公分、洗烘容量以公斤計，請核對條件。");
    text = withUnits.replace(/(\d+(?:\.\d+)?)吋?[-~至到](\d+(?:\.\d+)?)吋/g, (_, min, max) => {
      set("minInch", Number(min));
      set("maxInch", Number(max));
      return "";
    });
    for (const m of text.matchAll(/(\d+(?:\.\d+)?)(公斤|kg|公升|l(?![a-z])|公分|厘米|cm|毫米|mm|坪|吋|英寸)/g)) {
      const before = text.slice(0, m.index);
      const after = text.slice(m.index + m[0].length);
      const v = Number(m[1]);
      const unit = m[2];
      const floor = /(?:最少|最低|至少|不(?:小|低)於|不得低於)$/.test(before);
      const ceiling = !floor && /(?:最多|至多|最高|不(?:要|能)?超過|小於|低於|不得超過|上限(?:是|為)?)$/.test(before)
        || /^(以下|以內|內)/.test(after);
      const range = /\d(?:kg|公斤|l|公升)?[-~至到]$/.test(before) || /^[-~至到]\d/.test(after);
      if (unit === "坪") {
        set("roomPing", v);
        notices.push("坪數僅供選購參考，實際適用面積仍需核對。");
      } else if (/^(吋|英寸)$/.test(unit)) {
        const min = floor || /^(?:以上|起)/.test(after);
        set("minInch", ceiling ? undefined : v);
        set("maxInch", min ? undefined : v);
      } else if (/^(公升|l)$/.test(unit)) {
        if (state.category === "refrigerator" && !ceiling && !range) set("minCapacity", v);
        else notices.push("目前僅支援冰箱的最低容量，其他公升數請再核對。");
      } else if (/^(公斤|kg)$/.test(unit)) {
        const label = before.replace(/洗脫烘|洗烘衣機|洗烘/g, "").match(/([洗烘乾])(?:衣|滌|乾)?(?:量|容量|重)?(?:至少|最少|要|能|達|改成|改為|:){0,3}$/)?.[1];
        if (ceiling || range) notices.push("目前只支援最低洗衣與烘衣容量。");
        else if (followup && washing && /^\d+(?:\.\d+)?(?:公斤|kg)$/.test(text)) set("minDry", v);
        else if (label || ["washer", "dryer"].includes(state.category)) set(label === "洗" || (!label && state.category === "washer") ? "minWash" : "minDry", v);
        else notices.push("請標明洗衣或烘衣容量，例如「洗 12 公斤、烘 8 公斤」。");
      } else {
        const cm = v / (/mm|毫米/.test(unit) ? 10 : 1);
        if (/(?:至少|不小於|大於|不低於)$/.test(before) || /^以上/.test(after)) {
          notices.push("寬深高僅支援尺寸上限，下限尚未套用。");
          continue;
        }
        const context = before.split(/[。!?]/).at(-1);
        const total = /(?:空間|含水管|含管線|櫃內|預留)(?:(?!機身|機體).)*$/.test(context)
          || /^(?:是|為|指|含)*(?:總空間|安裝空間|含水管|含管線|空間)/.test(after);
        const depthAnswer = followup && ["washerdryer", "coffee", "refrigerator"].includes(state.category)
          && /^\d+(?:\.\d+)?(?:公分|厘米|cm|毫米|mm)$/.test(text);
        const axis = context.replace(/放寬/g, "調整").match(/([深寬高])[^\d,、]{0,10}$/)?.[1]
          || after.match(/^(?:的)?([深寬高])/)?.[1] || (total || depthAnswer ? "深" : "");
        if (!axis || (total && axis === "高")) {
          notices.push("請分別標示機身寬、深、高，安裝空間需另外確認。");
          continue;
        }
        const dimension = { 深: "Depth", 寬: "Width", 高: "Height" }[axis];
        set((total ? "space" : "max") + dimension, cm);
        if (total && (/^(是|為|指)/.test(after) || /不是機/.test(context))) set("max" + dimension);
      }
    }
    if (/\d+(?:分貝|db|hz)/.test(text)) notices.push("分貝、更新率等條件尚未套用，請核對商品規格。");
  }

  function categoryFor(text, categories, notices) {
    const catalog = categories.flatMap(({ id, label }) =>
      [label, ...(categoryAliases[id] || [])].map((name) => ({ id, term: normalize(name) })));
    catalog.sort((a, b) => b.term.length - a.term.length);
    const found = new Set();
    // Air conditioning can describe the room or the air a fan should move.
    let rest = /風扇|循環扇|立扇|塔扇/.test(text)
      ? text.replace(/冷氣房|((?:把|將)[^,。！？]{0,8}?)冷氣(?=送到|吹到|帶到|送往|吹往)/g, "$1 ")
      : text;
    for (const { id, term } of catalog) {
      if (!rest.includes(term)) continue;
      if (!excluded(rest.slice(0, rest.indexOf(term)))) found.add(id);
      rest = rest.replaceAll(term, " ");
    }
    if (found.size > 1) notices.push("一次比較一種家電，請指定要先看的分類。");
    if (found.size === 1) return [...found][0];
    return undefined;
  }

  function brands(text, products, state, set, notices) {
    if (/不限品牌|品牌不限|不挑品牌|取消品牌/.test(text)) {
      set("brand");
      set("excludeBrands");
      return;
    }
    const names = distinct(products.map(p => p.brand).filter(Boolean));
    const entries = names.flatMap((brand) => [normalize(brand), ...(brandAliases[normalize(brand)] || [])]
      .map(alias => ({ brand, alias, index: text.indexOf(alias) })))
      .filter(({ alias, index }) => index >= 0 && (!/^[a-z]/.test(alias) || !/[a-z]/.test(text[index - 1] || ""))
        && (!/[a-z]$/.test(alias) || !/[a-z]/.test(text[index + alias.length] || "")))
      .sort((a, b) => a.index - b.index || b.alias.length - a.alias.length);
    let end = 0;
    let negative = false;
    const wanted = [];
    const rejected = new Set(state.excludeBrands || []);
    for (const { brand, alias, index } of entries) {
      if (index < end) continue;
      const prefix = text.slice(end, index);
      negative = excluded(prefix) || (negative && /^[,、和跟及與或]+$/.test(prefix));
      end = index + alias.length;
      if (negative) {
        rejected.add(brand);
        if (brand === state.brand) set("brand");
      } else {
        rejected.delete(brand);
        wanted.push(brand);
      }
    }
    if (wanted.length > 1) notices.push("品牌限定一次選一個，多個品牌請分開查詢。");
    else if (wanted.length) set("brand", wanted[0]);
    if (entries.length) set("excludeBrands", rejected.size ? [...rejected] : undefined);
  }

  function features(text, state, set, notices) {
    if (/不要海外|排除海外|不買海外|只看台灣|台灣通路|台灣公司貨|台灣販售|台灣限定|台灣有賣|台灣現貨|國內通路/.test(text)) set("channel", "tw");
    else if (/海外|國外通路|海淘/.test(text)) set("channel", "global");
    if (/不限通路|通路不限/.test(text)) set("channel");
    if (/安裝/.test(text)) {
      if (/(?:不需要|不用|不要求|不一定要|不必|取消|不要)(?:含|包含|基本)*安裝|安裝(?:不限|不需要|無所謂)/.test(text)) set("installation");
      else if (/基本安裝|包含安裝|含安裝|包安裝|附安裝|需[要]?安裝/.test(text)) {
        const clause = text.split(/[,、。]/).find(s => s.includes("安裝"));
        const optional = /最好|優先|希望|偏好|加分|更好|有的話/.test(clause) && !/必須|一定|必要|務必/.test(clause);
        set("installation", optional ? "preferred" : "required");
      }
    }
    if (state.category === "coffee") {
      const type = text.match(/全自動|半自動/)?.[0];
      if (type) set("coffeeType", excluded(text.slice(0, text.indexOf(type))) ? (type === "全自動" ? "半自動" : "全自動") : type);
      if (text === "自動" || text === "手動") set("milk", text === "自動" ? "auto" : "manual");
      else if (/不需要自動奶泡|奶泡不限|可(?:以)?接受手動|手動(?:也)?可以/.test(text)) set("milk");
      else if (/不要自動奶泡|手動打奶|手打奶泡|手動奶泡/.test(text) && !/不.{0,4}手/.test(text)) set("milk", "manual");
      else if (/自動(?:打)?奶泡(?:更好|優先|加分)|奶泡自動|(?:希望|最好|偏好).{0,3}自動奶泡/.test(text)) {
        set("preferences", distinct([...(state.preferences || []), "自動奶泡"]));
      }
      else if (/不能接受手動|不(?:想|要|能|接受|能接受|用)(?:自己|手動|手打)|不要手打|自動(?:打)?奶|奶泡盒|一鍵拿鐵/.test(text)) set("milk", "auto");
    }
    for (const [preference, rule] of Object.entries(preferenceRules)) {
      const hit = text.match(rule);
      if (!hit) continue;
      const prefs = new Set(state.preferences);
      if (excluded(text.slice(0, hit.index))) prefs.delete(preference);
      else prefs.add(preference);
      set("preferences", prefs.size ? [...prefs] : undefined);
    }
    for (const term of keywords) {
      const spelling = normalize(term);
      const i = text.indexOf(spelling);
      if (i < 0) continue;
      const resolution = /^[248]K$/.test(term);
      if (resolution && (/[\d.]/.test(text[i - 1] || "") || text[i + 2] === "g"
        || keywordK(spelling, term[0], i, text) !== spelling)) continue;
      if (excluded(text.slice(0, i))) notices.push("目前僅支援排除品牌，排除規格尚未套用。");
      else {
        const retained = (state.terms || []).filter(t => !resolution || !/^[248]K$/.test(t));
        set("terms", distinct([...retained, term]));
      }
    }
  }

  function parse(input, previous = {}, products = dashboard.products, categories = dashboard.categories) {
    const text = typeof input === "string" ? normalize(input) : "";
    let state = { ...previous };
    const notices = [];
    let recognized = false;
    function set(key, value) {
      if (value == null) delete state[key];
      else state[key] = value;
      recognized = true;
    }
    if (!text || text.length > 500) return { state, notices: ["請輸入 1 到 500 字的選購需求。"], recognized };
    const category = categoryFor(text, categories, notices);
    if (notices.length) return { state, notices, recognized };
    const model = products.filter(p => p.model?.length >= 4 && /\d/.test(p.model) && !/^\d+$/.test(p.model)
      && (!category || category === p.category) && text.includes(normalize(p.model)))
      .sort((a, b) => b.model.length - a.model.length)[0];
    const next = category || model?.category || (/拿鐵|義式濃縮|卡布奇諾/.test(text) ? "coffee" : undefined);
    if (next) {
      if (state.category && next !== state.category) {
        notices.push("已切換品類，重新選擇這一類的條件。");
        state = {};
      }
      set("category", next);
    }
    if (model) set("terms", [model.model]);
    const numeric = numericText(text);
    budget(numeric, state, set, notices);
    measurements(numeric, state, set, notices, previous?.category === state.category);
    brands(text, products, state, set, notices);
    features(text, state, set, notices);
    if (!recognized && !notices.length) notices.push("還無法辨識需求，請提供商品分類、預算或明確規格。");
    return { state, notices: distinct(notices), recognized };
  }

  advisor.parse = parse;
})();
