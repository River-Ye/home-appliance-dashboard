(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("knife", [
  {
    "id": "knife-tojiro-dp-f-808-210mm",
    "rank": 1,
    "topPick": true,
    "brand": "TOJIRO",
    "model": "DP F-808 210mm",
    "name": "TOJIRO DP F-808 210mm",
    "image": "https://cs-a.ecimg.tw/items/DSBE0MA900JD4AE/000001_1761016746.jpg",
    "price": {
      "currency": "TWD",
      "amount": 2890,
      "converted": 2890,
      "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
      "note": "2026-12-03 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡NT$2,890保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "channel": "tw",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBE0M-A900JD4AE",
    "specs": [
      "刀具：日本製 藤次郎 DP 牛刀 210mm F-808 VG10 主廚刀",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "本類 Top Pick：藤次郎 DP F-808 是口碑穩定的 VG10 主力牛刀，價格、鋒利度與耐用度都很均衡。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 94,
    "budget": "mid",
    "tags": [
      "VG10",
      "牛刀",
      "日系",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2400,
      "currency": "TWD",
      "converted": 2400,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1257556301&cgp=3100",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)藤次郎 TOJIRO(藤次郎 F-808 日本製 牛刀 210mm DP 本職用 牛刀 主廚刀 料理刀 水果刀)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)藤次郎 TOJIRO(藤次郎 F-808 日本製 牛刀 210mm DP 本職用 牛刀 主廚刀 料理刀 水果刀)」最低價為 NT$2,400，最低點日期 2026-01-09。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TOJIRO DP F-808 210mm\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOJIRO%20DP%20F-808%20210mm%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOJIRO DP F-808 210mm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOJIRO%20DP%20F-808%20210mm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOJIRO DP F-808 210mm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOJIRO%20DP%20F-808%20210mm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOJIRO DP F-808 210mm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOJIRO%20DP%20F-808%20210mm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOJIRO DP F-808 210mm\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOJIRO%20DP%20F-808%20210mm%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-global-g-4-180mm",
    "rank": 2,
    "topPick": false,
    "brand": "GLOBAL",
    "model": "G-4 180mm",
    "name": "GLOBAL G-4 180mm",
    "image": "https://cs-a.ecimg.tw/items/DSBE0MA900JDX8H/000001_1761705213.jpg",
    "price": {
      "currency": "TWD",
      "amount": 2580,
      "converted": 2580,
      "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
      "note": "2026-12-03 原刊登已無同一SKU主商品可購區；頁面其他商品與促銷不採用，保留先前參考價。 本卡NT$2,580保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "channel": "tw",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBE0M-A900JDX8H",
    "specs": [
      "刀具：Global 具良治 G-4 劍型 三德刀 180mm 文化型",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 2 推薦：GLOBAL G-4 180mm 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 93,
    "budget": "mid",
    "tags": [
      "三德刀",
      "一體成型",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2580,
      "currency": "TWD",
      "converted": 2580,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1263105682&cgp=2580",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Global 具良治 G-4 劍型 三德刀 180mm 文化型",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / Global 具良治 G-4 劍型 三德刀 180mm 文化型」最低價為 NT$2,580，最低點日期 2026-07-09。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"GLOBAL G-4 180mm\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GLOBAL%20G-4%20180mm%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GLOBAL G-4 180mm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GLOBAL%20G-4%20180mm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GLOBAL G-4 180mm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GLOBAL%20G-4%20180mm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GLOBAL G-4 180mm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GLOBAL%20G-4%20180mm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GLOBAL G-4 180mm\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GLOBAL%20G-4%20180mm%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-victorinox-swiss-classic",
    "rank": 3,
    "topPick": false,
    "brand": "Victorinox",
    "model": "Swiss Classic 三德刀",
    "name": "Victorinox Swiss Classic 三德刀",
    "image": "https://cs-a.ecimg.tw/items/DEAGRWA900K5G3N/000001_1782380398.jpg",
    "price": {
      "currency": "TWD",
      "amount": 1510,
      "converted": 1510,
      "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-03 原刊登已無同一SKU主商品可購區；頁面其他商品與促銷不採用，保留先前參考價。 本卡NT$1,510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "channel": "tw",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEAGRW-A900K5G3N",
    "specs": [
      "刀具：VICTORINOX 瑞士維氏 Swiss Classic 三德刀/寬版刀身 黑 6.8503.17B",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 3 推薦：Victorinox Swiss Classic 三德刀 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 92,
    "budget": "value",
    "tags": [
      "瑞士",
      "入門主力",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1294,
      "currency": "TWD",
      "converted": 1294,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1268259556&cgp=1344",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：VICTORINOX 瑞士維氏 Swiss Classic 三德刀 黑/綠/桃/黃/橘",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / VICTORINOX 瑞士維氏 Swiss Classic 三德刀 黑/綠/桃/黃/橘」最低價為 NT$1,294，最低點日期 2026-02-10。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Victorinox Swiss Classic 三德刀\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Victorinox%20Swiss%20Classic%20%E4%B8%89%E5%BE%B7%E5%88%80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Victorinox Swiss Classic 三德刀\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Victorinox%20Swiss%20Classic%20%E4%B8%89%E5%BE%B7%E5%88%80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Victorinox Swiss Classic 三德刀\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Victorinox%20Swiss%20Classic%20%E4%B8%89%E5%BE%B7%E5%88%80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Victorinox Swiss Classic 三德刀\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Victorinox%20Swiss%20Classic%20%E4%B8%89%E5%BE%B7%E5%88%80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Victorinox Swiss Classic 三德刀\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Victorinox%20Swiss%20Classic%20%E4%B8%89%E5%BE%B7%E5%88%80%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-kai-16-5cm",
    "rank": 4,
    "topPick": false,
    "brand": "Kai",
    "model": "關孫六若竹 16.5cm",
    "name": "Kai 關孫六若竹 16.5cm",
    "image": "https://cs-a.ecimg.tw/items/DEAGRWA900JUUQL/000001_1774596210.jpg",
    "price": {
      "currency": "TWD",
      "amount": 729,
      "converted": 729,
      "confidence": "2026-12-02 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-02 PChome 同關孫六若竹 16.5cm公開價NT$729，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-15T23:59:59+08:00。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEAGRW-A900JUUQL",
    "specs": [
      "刀具：【日本貝印KAI】日本製 若竹名刀 關孫六 料理刀 廚房刀 不鏽鋼刀-16.5cm(三德刀)",
      "●日本製 日本家庭用廚刀",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 4 推薦：Kai 關孫六若竹 16.5cm 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 91,
    "budget": "value",
    "tags": [
      "三德刀",
      "日系",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 729,
      "currency": "TWD",
      "converted": 729,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DEAGRW-A900JUUQL",
      "sourceTitle": "PChome 24h 購物：【日本貝印KAI】日本製 若竹名刀 關孫六 料理刀 廚房刀 不鏽鋼刀-16.5cm(三德刀)",
      "evidenceSnippet": "PChome 24h 購物於 2026-10-31 顯示同型號可信新品公開價 NT$729，低於既有史低 NT$779。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-31",
      "note": "採用 PChome 24h 購物當日可購商品的同型號新品公開價；不含會員券、點數、信用卡回饋、二手、福利、展示、拆封或整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Kai 關孫六若竹 16.5cm\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%E8%8B%A5%E7%AB%B9%2016.5cm%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Kai 關孫六若竹 16.5cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%E8%8B%A5%E7%AB%B9%2016.5cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Kai 關孫六若竹 16.5cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%E8%8B%A5%E7%AB%B9%2016.5cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Kai 關孫六若竹 16.5cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%E8%8B%A5%E7%AB%B9%2016.5cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Kai 關孫六若竹 16.5cm\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%E8%8B%A5%E7%AB%B9%2016.5cm%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-kyocera-deagy1-a900jbvod",
    "rank": 5,
    "topPick": false,
    "brand": "Kyocera",
    "model": "陶瓷刀具廚房三件組",
    "name": "Kyocera 陶瓷刀具廚房三件組",
    "image": "https://cs-a.ecimg.tw/items/DEAGY1A900JBVOD/000001_1759990405.jpg",
    "price": {
      "currency": "TWD",
      "amount": 2166,
      "converted": 2166,
      "confidence": "2026-12-02 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-02 PChome 同陶瓷刀具廚房三件組公開價NT$2,166，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-15T23:59:59+08:00。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEAGY1-A900JBVOD",
    "specs": [
      "刀具：KYOCERA 陶瓷刀具廚房三件組",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 5 推薦：Kyocera 陶瓷刀具廚房三件組 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 90,
    "budget": "mid",
    "tags": [
      "陶瓷刀",
      "套組",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1911,
      "currency": "TWD",
      "converted": 1911,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1262708561&cgp=2280",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：KYOCERA 京瓷 陶瓷刀具廚房三件組",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / KYOCERA 京瓷 陶瓷刀具廚房三件組」最低價為 NT$1,911，最低點日期 2026-04-09。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Kyocera 陶瓷刀具廚房三件組\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Kyocera%20%E9%99%B6%E7%93%B7%E5%88%80%E5%85%B7%E5%BB%9A%E6%88%BF%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Kyocera 陶瓷刀具廚房三件組\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Kyocera%20%E9%99%B6%E7%93%B7%E5%88%80%E5%85%B7%E5%BB%9A%E6%88%BF%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Kyocera 陶瓷刀具廚房三件組\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Kyocera%20%E9%99%B6%E7%93%B7%E5%88%80%E5%85%B7%E5%BB%9A%E6%88%BF%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Kyocera 陶瓷刀具廚房三件組\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Kyocera%20%E9%99%B6%E7%93%B7%E5%88%80%E5%85%B7%E5%BB%9A%E6%88%BF%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Kyocera 陶瓷刀具廚房三件組\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Kyocera%20%E9%99%B6%E7%93%B7%E5%88%80%E5%85%B7%E5%BB%9A%E6%88%BF%E4%B8%89%E4%BB%B6%E7%B5%84%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-wmf-18cm",
    "rank": 6,
    "topPick": false,
    "brand": "WMF",
    "model": "卓越三德刀 18cm",
    "name": "WMF 卓越三德刀 18cm",
    "image": "https://cs-a.ecimg.tw/items/DEAWRUA900HDL2T/000001_1712729313.jpg",
    "price": {
      "currency": "TWD",
      "amount": 3559,
      "converted": 3559,
      "confidence": "2026-12-02 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-02 PChome 同卓越三德刀 18cm公開價NT$3,559，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-15T23:59:59+08:00。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEAWRU-A900HDL2T",
    "specs": [
      "刀具：德國 WMF 卓越系列 三德刀 18cm",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 6 推薦：WMF 卓越三德刀 18cm 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 89,
    "budget": "mid",
    "tags": [
      "德系",
      "三德刀",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2627,
      "currency": "TWD",
      "converted": 2627,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1269540057&cgp=3328",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：WMF 卓越系列 三德刀 18cm",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / WMF 卓越系列 三德刀 18cm」最低價為 NT$2,627，最低點日期 2026-01-30。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"WMF 卓越三德刀 18cm\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22WMF%20%E5%8D%93%E8%B6%8A%E4%B8%89%E5%BE%B7%E5%88%80%2018cm%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"WMF 卓越三德刀 18cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22WMF%20%E5%8D%93%E8%B6%8A%E4%B8%89%E5%BE%B7%E5%88%80%2018cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"WMF 卓越三德刀 18cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22WMF%20%E5%8D%93%E8%B6%8A%E4%B8%89%E5%BE%B7%E5%88%80%2018cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"WMF 卓越三德刀 18cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22WMF%20%E5%8D%93%E8%B6%8A%E4%B8%89%E5%BE%B7%E5%88%80%2018cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"WMF 卓越三德刀 18cm\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22WMF%20%E5%8D%93%E8%B6%8A%E4%B8%89%E5%BE%B7%E5%88%80%2018cm%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-wusthof-gourmet-17cm",
    "rank": 7,
    "topPick": false,
    "brand": "Wusthof",
    "model": "Gourmet 17cm",
    "name": "Wusthof Gourmet 17cm",
    "image": "https://cs-a.ecimg.tw/items/DEAGY2A900G9G4W/000001_1682409496.jpg",
    "price": {
      "currency": "TWD",
      "amount": 3080,
      "converted": 3080,
      "confidence": "2026-09-06 人工覆核同型號原購買頁：促銷價3,080 元；市售價3,850；數量1；庫存低於1組；直接購買、加入購物車可用；預計2026/09/07出貨；平行輸入新品。 不需會員券或結帳折扣；保留既有平輸規格，非配件/福利品。",
      "note": "2026-11-04 Chrome逐筆查核：Chrome原來源頁明示「商品目前無展售／網頁不存在」或「查無商品資料，商品不存在或已下架」；沒有可購主商品價格；不是原廠停產證據。 保留既有參考價，另查可信現售連結。"
    },
    "channel": "tw",
    "buyLabel": "momo（原來源無展售，查看供貨）",
    "buyUrl": "https://www.momoshop.com.tw/TP/TP0002057/goodsDetail/TP00020570002377",
    "specs": [
      "刀具：《WUSTHOF》德國三叉牌GOURMET 17cm三德刀",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 7 推薦：Wusthof Gourmet 17cm 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 88,
    "budget": "premium",
    "tags": [
      "德系",
      "三德刀",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "not_found",
      "amount": null,
      "currency": "TWD",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "checkedAt": "2026-07-11",
      "note": "既有史低證據是 3 件組，目標商品是單品，套裝條件不一致。 已撤銷錯誤史低；本輪重新查核仍找不到同型號、同尺寸／容量／規格且可公開驗證的可信新品整機史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Wusthof Gourmet 17cm\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Wusthof%20Gourmet%2017cm%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Wusthof Gourmet 17cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Wusthof%20Gourmet%2017cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Wusthof Gourmet 17cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Wusthof%20Gourmet%2017cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Wusthof Gourmet 17cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Wusthof%20Gourmet%2017cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Wusthof Gourmet 17cm\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Wusthof%20Gourmet%2017cm%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-tefal-ice-force-15cm",
    "rank": 8,
    "topPick": false,
    "brand": "Tefal",
    "model": "Ice Force 15cm",
    "name": "Tefal Ice Force 15cm",
    "image": "https://cs-a.ecimg.tw/items/DEES09A900HK440/000001_1718174769.jpg",
    "price": {
      "currency": "TWD",
      "amount": 655,
      "converted": 655,
      "confidence": "2026-12-02 核對原商品主區公開價與供貨條件",
      "note": "2026-12-02 PChome 同Ice Force 15cm公開價NT$655，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-15T23:59:59+08:00。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome 24h購物",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEES09-A900HK440",
    "specs": [
      "刀具：Tefal法國特福 冰鑄不鏽鋼系列主廚刀15CM",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 8 推薦：Tefal Ice Force 15cm 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 87,
    "budget": "value",
    "tags": [
      "主廚刀",
      "入門",
      "刀具",
      "廚房"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 621,
      "currency": "TWD",
      "converted": 621,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DEES09-A900HK440",
      "sourceTitle": "Lowcast：Tefal Ice Force15cm主廚刀同一PChome SKU日期價格",
      "evidenceSnippet": "Lowcast同一PChome刊登DEES09-A900HK440於2026-11-17收盤價NT$621；當日原頁明示Tefal冰鑄系列15cm主廚刀、11/16–11/19任選1件9折及折扣價NT$621，可購買，API Qty 3。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-21",
      "note": "同一新品刊登與指定尺寸／組合的可驗證過往公開單件折扣，未扣個人券、點數、信用卡回饋或贈品。本輪讀取歷史價並以既有當日原通路完整主區佐證；原活動已結束，不是今日現價，亦不代表所有通路全歷史均完整。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Tefal Ice Force 15cm\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Tefal%20Ice%20Force%2015cm%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Tefal Ice Force 15cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Tefal%20Ice%20Force%2015cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Tefal Ice Force 15cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Tefal%20Ice%20Force%2015cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Tefal Ice Force 15cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Tefal%20Ice%20Force%2015cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Tefal Ice Force 15cm\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Tefal%20Ice%20Force%2015cm%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-global-g-1-210mm",
    "rank": 9,
    "topPick": false,
    "brand": "GLOBAL",
    "model": "G-1 210mm",
    "name": "GLOBAL G-1 210mm",
    "image": "https://cs-a.ecimg.tw/items/DSBE0MA900JDNTT/000001_1761539645.jpg",
    "price": {
      "currency": "TWD",
      "amount": 2480,
      "converted": 2480,
      "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
      "note": "2026-12-03 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$2,480保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "channel": "tw",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBE0M-A900JDNTT",
    "specs": [
      "刀具：Global 具良治 G-1 萬用 蔬果刀 主廚刀 210mm",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 9 推薦：GLOBAL G-1 210mm 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 86,
    "budget": "mid",
    "tags": [
      "主廚刀",
      "一體成型",
      "刀具",
      "廚房"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2480,
      "currency": "TWD",
      "converted": 2480,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1262950129&cgp=2480",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Global 具良治 G-1 萬用 蔬果刀 主廚刀 210mm",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / Global 具良治 G-1 萬用 蔬果刀 主廚刀 210mm」最低價為 NT$2,480，最低點日期 2026-07-09。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"GLOBAL G-1 210mm\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GLOBAL%20G-1%20210mm%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GLOBAL G-1 210mm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GLOBAL%20G-1%20210mm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GLOBAL G-1 210mm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GLOBAL%20G-1%20210mm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GLOBAL G-1 210mm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GLOBAL%20G-1%20210mm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GLOBAL G-1 210mm\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GLOBAL%20G-1%20210mm%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-kai-18cm",
    "rank": 10,
    "topPick": false,
    "brand": "Kai",
    "model": "關孫六槌目紋 18cm",
    "name": "Kai 關孫六槌目紋 18cm",
    "image": "https://cs-a.ecimg.tw/items/DEAGRWA900GMT17/000001_1714111453.jpg",
    "price": {
      "currency": "TWD",
      "amount": 1539,
      "converted": 1539,
      "confidence": "2026-12-02 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-02 PChome 同關孫六槌目紋 18cm公開價NT$1,539，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-15T23:59:59+08:00。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEAGRW-A900GMT17",
    "specs": [
      "刀具：【日本貝印KAI】日本製-匠創名刀關孫六 職人精工槌目紋 不鏽鋼牛刀-18cm(牛刀)",
      "經典暢銷✦居家必備【日本貝印KAI】日本製-匠創名刀關孫六 職人精工槌目紋 不鏽鋼牛刀-18cm(牛刀)",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 10 推薦：Kai 關孫六槌目紋 18cm 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 85,
    "budget": "value",
    "tags": [
      "牛刀",
      "日系",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1318,
      "currency": "TWD",
      "converted": 1318,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1202444199&cgp=1718",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【日本貝印KAI】日本製-匠創名刀關孫六 職人精工槌目紋 不鏽鋼牛刀-18cm(牛刀)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / 【日本貝印KAI】日本製-匠創名刀關孫六 職人精工槌目紋 不鏽鋼牛刀-18cm(牛刀)」最低價為 NT$1,318，最低點日期 2023-11-10。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Kai 關孫六槌目紋 18cm\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%E6%A7%8C%E7%9B%AE%E7%B4%8B%2018cm%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Kai 關孫六槌目紋 18cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%E6%A7%8C%E7%9B%AE%E7%B4%8B%2018cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Kai 關孫六槌目紋 18cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%E6%A7%8C%E7%9B%AE%E7%B4%8B%2018cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Kai 關孫六槌目紋 18cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%E6%A7%8C%E7%9B%AE%E7%B4%8B%2018cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Kai 關孫六槌目紋 18cm\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%E6%A7%8C%E7%9B%AE%E7%B4%8B%2018cm%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-kyocera-16cm",
    "rank": 11,
    "topPick": false,
    "brand": "Kyocera",
    "model": "ZK-160BK",
    "name": "Kyocera ZK-160BK 黑刃精密陶瓷刀 16cm",
    "image": "https://b2eimg.pxec.com.tw/00210605/8265d7d9ec45437b8526e81713d90d8f.jpg",
    "price": {
      "currency": "TWD",
      "amount": 2089,
      "converted": 2089,
      "confidence": "2026-11-04 Chrome人工核對原商品exact型號及公開主價，購買CTA可用。",
      "note": "2026-11-04 Chrome核全電商189587日本京瓷黑刃16cm／通路料號ZK-160BK，公開滿1件95折後2089元（原2199），加入購物車及立即結帳可用、預計5工作天出貨；未再扣100元券或回饋。"
    },
    "channel": "tw",
    "buyLabel": "全聯全電商",
    "buyUrl": "https://pxbox.es.pxmart.com.tw/product/189587",
    "specs": [
      "商品料號：ZK-160BK",
      "刀刃：16cm 精密陶瓷（二氧化鋯）",
      "刀柄：聚丙烯 / ABS 樹脂",
      "陶瓷刀刃日本製；整體產地依通路頁標示為中國",
      "原廠台灣代理商商品"
    ],
    "description": "ZK-160BK 是 16cm 黑刃精密陶瓷刀，刀身輕、不生鏽且不易把金屬味帶入食材，適合蔬果與去骨肉類的日常切片。",
    "pros": [
      "16cm 尺寸可作為日常蔬果與去骨肉類主力刀",
      "精密陶瓷不生鏽、不易殘留金屬味",
      "全聯全電商 exact-model 頁可直接購買"
    ],
    "cons": [
      "不可切冷凍食品、骨頭、玉米等硬食材",
      "避免剁、撬、摔落與硬質砧板，否則可能崩刃或斷裂",
      "不能使用一般鋼刀磨刀器"
    ],
    "bestFor": "想要輕量、抗鏽且主要處理蔬果與去骨肉類的日常備餐使用者。",
    "recommendation": "刀具第 11 推薦：ZK-160BK 適合偏好輕量陶瓷刀與低金屬味的人；若常切骨、冷凍食材或需要拍蒜，應改選韌性較高的鋼刀。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依全聯全電商與原廠台灣代理商頁面標示；陶瓷刀屬易耗品，崩刃與不當使用通常不在保固範圍",
    "score": 84,
    "budget": "mid",
    "tags": [
      "陶瓷刀",
      "ZK-160BK",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "not_found",
      "amount": null,
      "currency": "TWD",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "checkedAt": "2026-07-26",
      "note": "已查全聯全電商、PChome、momo、HOTAI購與比價索引；排除首購價、會員券、點數與無法重現的快取價格後，找不到 ZK-160BK 可公開驗證的可信新品歷史最低價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Kyocera ZK-160BK\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Kyocera%20ZK-160BK%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Kyocera ZK-160BK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Kyocera%20ZK-160BK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Kyocera ZK-160BK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Kyocera%20ZK-160BK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Kyocera ZK-160BK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Kyocera%20ZK-160BK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Kyocera ZK-160BK\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Kyocera%20ZK-160BK%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-victorinox-5-2000-15",
    "rank": 12,
    "topPick": false,
    "brand": "Victorinox",
    "model": "5.2000.15",
    "name": "Victorinox 5.2000.15",
    "image": "https://cs-a.ecimg.tw/items/DEAGRUA900K5DX6/000001_1782358818.jpg",
    "price": {
      "currency": "TWD",
      "amount": 1104,
      "converted": 1104,
      "confidence": "2026-12-02 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-02 PChome 同5.2000.15公開價NT$1,104，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-15T23:59:59+08:00。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEAGRU-A900K5DX6",
    "specs": [
      "刀具：VICTORINOX 瑞士維氏 主廚刀/切肉刀 楓木 5.2000.15",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 12 推薦：Victorinox 5.2000.15 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 83,
    "budget": "value",
    "tags": [
      "瑞士",
      "木柄",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1104,
      "currency": "TWD",
      "converted": 1104,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DEAGRU-A900K5DX6",
      "sourceTitle": "PChome 24h 購物：VICTORINOX 瑞士維氏 主廚刀/切肉刀 楓木 5.2000.15",
      "evidenceSnippet": "PChome 24h 購物於 2026-10-31 顯示同型號可信新品公開價 NT$1,104，低於既有史低 NT$1,163。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-31",
      "note": "採用 PChome 24h 購物當日可購商品的同型號新品公開價；不含會員券、點數、信用卡回饋、二手、福利、展示、拆封或整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Victorinox 5.2000.15\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Victorinox%205.2000.15%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Victorinox 5.2000.15\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Victorinox%205.2000.15%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Victorinox 5.2000.15\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Victorinox%205.2000.15%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Victorinox 5.2000.15\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Victorinox%205.2000.15%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Victorinox 5.2000.15\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Victorinox%205.2000.15%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-tefal-ice-force",
    "rank": 13,
    "topPick": false,
    "brand": "Tefal",
    "model": "Ice Force 三件組",
    "name": "Tefal Ice Force 三件組",
    "image": "https://cs-a.ecimg.tw/items/DEES09A900IWZUQ/000001_1749456278.jpg",
    "price": {
      "currency": "TWD",
      "amount": 1519,
      "converted": 1519,
      "confidence": "2026-12-02 核對原商品主區公開價與供貨條件",
      "note": "2026-12-02 PChome 同Ice Force 三件組公開價NT$1,519，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-15T23:59:59+08:00。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEES09-A900IWZUQ",
    "specs": [
      "刀具：Tefal法國特福 冰鑄不鏽鋼系列刀具三件組(11CM萬用刀+18CM日式主廚刀+20CM主廚刀)",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 13 推薦：Tefal Ice Force 三件組 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 81,
    "budget": "value",
    "tags": [
      "刀具組",
      "入門",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1439,
      "currency": "TWD",
      "converted": 1439,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DEES09-A900IWZUQ",
      "sourceTitle": "Lowcast：Tefal Ice Force11cm萬用刀＋18cm日式主廚刀＋20cm主廚刀三件組同一PChome SKU日期價格",
      "evidenceSnippet": "Lowcast同一PChome刊登DEES09-A900IWZUQ於2026-11-17收盤價NT$1,439；當日原頁明示Tefal冰鑄系列11cm萬用刀＋18cm日式主廚刀＋20cm主廚刀三件組、11/16–11/19任選1件9折及折扣價NT$1,439，可購買，API Qty 4。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-21",
      "note": "同一新品刊登與指定尺寸／組合的可驗證過往公開單件折扣，未扣個人券、點數、信用卡回饋或贈品。本輪讀取歷史價並以既有當日原通路完整主區佐證；原活動已結束，不是今日現價，亦不代表所有通路全歷史均完整。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Tefal Ice Force 三件組\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Tefal%20Ice%20Force%20%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Tefal Ice Force 三件組\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Tefal%20Ice%20Force%20%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Tefal Ice Force 三件組\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Tefal%20Ice%20Force%20%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Tefal Ice Force 三件組\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Tefal%20Ice%20Force%20%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Tefal Ice Force 三件組\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Tefal%20Ice%20Force%20%E4%B8%89%E4%BB%B6%E7%B5%84%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-wusthof-gourmet",
    "rank": 14,
    "topPick": false,
    "brand": "Wusthof",
    "model": "Gourmet 三件組",
    "name": "Wusthof Gourmet 三件組",
    "image": "https://cs-a.ecimg.tw/items/DEAGY2A900G9EBC/000001_1682391092.jpg",
    "price": {
      "currency": "TWD",
      "amount": 3453,
      "converted": 3453,
      "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
      "note": "2026-12-03 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$3,453保留為先前參考價，實際金額、選定版本與交期請向原通路確認。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEAGY2-A900G9EBC",
    "specs": [
      "刀具：《WUSTHOF》德國三叉GOURMET 17cm三德刀3件組(含鋸齒刀+水果刀)",
      "《WUSTHOF》德國三叉GOURMET 長 17c三德刀、鋸齒刀",
      "刀型/刃長依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除刮鬍刀/刀架/配件"
    ],
    "description": "以主廚刀、三德刀、牛刀與陶瓷刀為主，兼顧鋼材口碑、好磨好養、握持舒適與台灣通路可得性。",
    "pros": [
      "涵蓋日系、德系、瑞士與陶瓷刀品牌",
      "多數為廚房主力刀型",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "鋼刀需定期磨刀與擦乾",
      "陶瓷刀不適合砍骨與硬食材",
      "握把手感仍建議實際確認"
    ],
    "bestFor": "想從一把主力刀或一組入門刀具開始升級備餐效率的人。",
    "recommendation": "刀具第 14 推薦：Wusthof Gourmet 三件組 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "無電壓需求；需注意刀刃材質、磨刀方式與收納安全",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示",
    "score": 80,
    "budget": "premium",
    "tags": [
      "德系",
      "刀具組",
      "刀具",
      "廚房",
      "主廚刀"
    ],
    "category": "knife",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "not_found",
      "amount": null,
      "currency": "TWD",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "checkedAt": "2026-07-09",
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Wusthof Gourmet 三件組: Yahoo拍賣 - Formosa巧匠工坊 台南刀 (2955個評價) G德國 三叉牌 Wusthof Gourmet 主廚刀 萬用刀 蔬果刀 三件組 德國製 台南市 非採用通路或含排除條件；BigGo DEAGY2-A900G9EBC: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/DEAGY2-A900G9EBC/product?p=1；BigGo Wusthof Gourmet 三件組: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/Wusthof%20Gourmet%20%E4%B8%89%E4%BB%B6%E7%B5%84/product?p=1。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Wusthof Gourmet 三件組\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Wusthof%20Gourmet%20%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Wusthof Gourmet 三件組\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Wusthof%20Gourmet%20%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Wusthof Gourmet 三件組\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Wusthof%20Gourmet%20%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Wusthof Gourmet 三件組\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Wusthof%20Gourmet%20%E4%B8%89%E4%BB%B6%E7%B5%84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Wusthof Gourmet 三件組\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Wusthof%20Gourmet%20%E4%B8%89%E4%BB%B6%E7%B5%84%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-extra-16-dsbe0ma900jd4ad",
    "category": "knife",
    "rank": 15,
    "budget": "mid",
    "channel": "tw",
    "brand": "TOJIRO",
    "model": "F-809",
    "name": "DP 牛刀 240mm",
    "price": {
      "currency": "TWD",
      "amount": 3360,
      "converted": 3360,
      "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
      "note": "2026-12-03 原刊登已無同一SKU主商品可購區；頁面其他商品與促銷不採用，保留先前參考價。 本卡NT$3,360保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBE0MA900JD4AD/000001_1761016741.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBE0M-A900JD4AD",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "240mm",
      "VG10",
      "主廚刀",
      "日本製"
    ],
    "description": "TOJIRO F-809 補進本分類比較池，重點是240mm、VG10、主廚刀，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "刀長適合大量備料",
      "藤次郎 DP 口碑穩"
    ],
    "cons": [
      "240mm 對小砧板偏長",
      "需要定期保養磨刀"
    ],
    "bestFor": "想從入門小刀到主廚刀逐步補齊廚房刀具的人。",
    "recommendation": "補充推薦：DP 牛刀 240mm 的優勢在刀長適合大量備料，但仍建議把240mm 對小砧板偏長納入取捨。",
    "score": 86,
    "voltage": "無需用電",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "主廚刀",
      "日本製",
      "VG10"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3000,
      "currency": "TWD",
      "converted": 3000,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1257555617&cgp=3660",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)藤次郎 TOJIRO(藤次郎 F-809 日本製 牛刀 240mm DP 本職用 牛刀 主廚刀 料理刀 水果刀)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)藤次郎 TOJIRO(藤次郎 F-809 日本製 牛刀 240mm DP 本職用 牛刀 主廚刀 料理刀 水果刀)」最低價為 NT$3,000，最低點日期 2026-01-09。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TOJIRO F-809\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOJIRO%20F-809%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOJIRO F-809\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOJIRO%20F-809%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOJIRO F-809\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOJIRO%20F-809%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOJIRO F-809\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOJIRO%20F-809%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOJIRO F-809\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOJIRO%20F-809%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-extra-17-debm2ca900j9cyp",
    "category": "knife",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "brand": "WMF",
    "model": "Ultimate 12cm",
    "name": "萬用刀 12cm",
    "price": {
      "currency": "TWD",
      "amount": 13440,
      "converted": 13440,
      "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
      "note": "2026-12-03 原刊登已無同一SKU主商品可購區；頁面其他商品與促銷不採用，保留先前參考價。 本卡NT$13,440保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "image": "https://cs-a.ecimg.tw/items/DEBM2CA900J9CYP/000001_1758097012.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEBM2C-A900J9CYP",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "12cm",
      "萬用刀",
      "不鏽鋼",
      "德系"
    ],
    "description": "WMF Ultimate 12cm 補進本分類比較池，重點是12cm、萬用刀、不鏽鋼，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "尺寸靈活",
      "適合水果與小型備料"
    ],
    "cons": [
      "不適合大量切肉",
      "單刀價格較高"
    ],
    "bestFor": "想從入門小刀到主廚刀逐步補齊廚房刀具的人。",
    "recommendation": "補充推薦：萬用刀 12cm 的優勢在尺寸靈活，但仍建議把不適合大量切肉納入取捨。",
    "score": 85,
    "voltage": "無需用電",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "萬用刀",
      "德系",
      "小刀"
    ],
    "releaseDate": "2022",
    "historicalLow": {
      "status": "found",
      "amount": 12768,
      "currency": "TWD",
      "converted": 12768,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DEBM2C-A900J9CYP",
      "sourceTitle": "PChome 24h 購物：WMF Ultimate 萬用刀 12cm",
      "evidenceSnippet": "PChome 24h 購物於 2026-07-26 顯示同型號可信新品公開價 NT$12,768，低於既有史低 NT$13,272。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-07-26",
      "note": "採用 PChome 24h 購物當日可購商品的同型號新品公開價；不含會員券、點數、信用卡回饋、二手、福利、展示、拆封或整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"WMF Ultimate 12cm\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22WMF%20Ultimate%2012cm%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"WMF Ultimate 12cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22WMF%20Ultimate%2012cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"WMF Ultimate 12cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22WMF%20Ultimate%2012cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"WMF Ultimate 12cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22WMF%20Ultimate%2012cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"WMF Ultimate 12cm\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22WMF%20Ultimate%2012cm%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-extra-18-deag16a900iji66",
    "category": "knife",
    "rank": 17,
    "budget": "value",
    "channel": "tw",
    "brand": "Kai",
    "model": "關孫六 12cm",
    "name": "日本製水果刀附刀套",
    "price": {
      "currency": "TWD",
      "amount": 599,
      "converted": 599,
      "confidence": "momo購物 2026-07-11 頁面查核價"
    },
    "image": "https://cs-a.ecimg.tw/items/DEAG16A900IJI66/000001_1744270563.jpg",
    "buyUrl": "https://www.momoshop.com.tw/TP/TP0000709/goodsDetail/TP00007090001024",
    "buyLabel": "momo購物",
    "specs": [
      "12cm",
      "水果刀",
      "附刀套",
      "日本製"
    ],
    "description": "Kai 關孫六 12cm 補進本分類比較池，重點是12cm、水果刀、附刀套，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "好收納",
      "日常水果與小物備料方便"
    ],
    "cons": [
      "用途較窄",
      "不是主廚刀替代"
    ],
    "bestFor": "想從入門小刀到主廚刀逐步補齊廚房刀具的人。",
    "recommendation": "補充推薦：日本製水果刀附刀套 的優勢在好收納，但仍建議把用途較窄納入取捨。",
    "score": 84,
    "voltage": "無需用電",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "水果刀",
      "日本製",
      "收納"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 599,
      "currency": "TWD",
      "converted": 599,
      "sourceUrl": "https://www.momoshop.com.tw/TP/TP0000709/goodsDetail/TP00007090001024",
      "sourceTitle": "momo購物 商品頁：【KAI 貝印】關孫六 攜帶式不鏽鋼刀｜隨身刀具/12cm（附刀殼）｜收納便利/旅行",
      "evidenceSnippet": "momo購物 原始商品頁／API 於 2026-07-11 顯示同型號新品公開價 599 TWD，低於既有可驗證史低。",
      "sourceKind": "retailer_page",
      "confidence": "high",
      "checkedAt": "2026-07-11",
      "note": "採用同型號、同尺寸／容量／規格的可信新品公開價；排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Kai 關孫六 12cm\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%2012cm%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Kai 關孫六 12cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%2012cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Kai 關孫六 12cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%2012cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Kai 關孫六 12cm\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%2012cm%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Kai 關孫六 12cm\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Kai%20%E9%97%9C%E5%AD%AB%E5%85%AD%2012cm%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-extra-19-deagyea900bcet2",
    "category": "knife",
    "rank": 18,
    "budget": "value",
    "channel": "tw",
    "brand": "Victorinox",
    "model": "6.8003.19B",
    "name": "切肉刀 19cm",
    "price": {
      "currency": "TWD",
      "amount": 1185,
      "converted": 1185,
      "confidence": "Momo 2026-08-19 exact-model 公開現貨價"
    },
    "image": "https://i1.momoshop.com.tw/1726895174/goodsimg/0007/379/268/7379268_R_m.webp",
    "buyUrl": "https://www.momoshop.com.tw/product/7379268",
    "buyLabel": "Momo",
    "specs": [
      "19cm",
      "切肉刀",
      "瑞士品牌",
      "黑柄"
    ],
    "description": "Victorinox 6.8003.19B 補進本分類比較池，重點是19cm、切肉刀、瑞士品牌，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "商用餐廚常見品牌",
      "切肉用途明確"
    ],
    "cons": [
      "外型偏專業廚房",
      "不如三德刀泛用"
    ],
    "bestFor": "想從入門小刀到主廚刀逐步補齊廚房刀具的人。",
    "recommendation": "補充推薦：切肉刀 19cm 的優勢在商用餐廚常見品牌，但仍建議把外型偏專業廚房納入取捨。",
    "score": 83,
    "voltage": "無需用電",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "切肉刀",
      "瑞士",
      "專業"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "not_found",
      "amount": null,
      "currency": "TWD",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "checkedAt": "2026-07-09",
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Victorinox 6.8003.19B: Yahoo購物中心 VICTORINOX 瑞士維氏 Swiss Classic 主廚刀/切肉刀 黑 6.8003.19B 型號/規格不相符；LBJ Victorinox 6.8003.19B: 蝦皮商城 - 保華名品有限公司 VICTORINOX 瑞士維氏 切肉刀 黑 6.8003.19B 型號/規格不相符；LBJ Victorinox 6.8003.19B: Momo富邦購物 【VICTORINOX 瑞士維氏】切肉刀 黑(6.8003.19B) 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Victorinox 6.8003.19B\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Victorinox%206.8003.19B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Victorinox 6.8003.19B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Victorinox%206.8003.19B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Victorinox 6.8003.19B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Victorinox%206.8003.19B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Victorinox 6.8003.19B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Victorinox%206.8003.19B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Victorinox 6.8003.19B\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Victorinox%206.8003.19B%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-extra-20-deawrua900hdkxq",
    "category": "knife",
    "rank": 19,
    "budget": "value",
    "channel": "tw",
    "brand": "WMF",
    "model": "輕巧萬用小刀",
    "name": "料理刀水果刀含刀套",
    "price": {
      "currency": "TWD",
      "amount": 697,
      "converted": 697,
      "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
      "note": "2026-12-03 原刊登已無同一SKU主商品可購區；頁面其他商品與促銷不採用，保留先前參考價。 本卡NT$697保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "image": "https://cs-a.ecimg.tw/items/DEAWRUA900HDKXQ/000001_1712727942.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEAWRU-A900HDKXQ",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "萬用小刀",
      "含刀套",
      "料理/水果",
      "不鏽鋼"
    ],
    "description": "WMF 輕巧萬用小刀 補進本分類比較池，重點是萬用小刀、含刀套、料理/水果，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "便宜好入手",
      "有刀套適合收納"
    ],
    "cons": [
      "不是重度料理主刀",
      "刀刃長度較短"
    ],
    "bestFor": "想從入門小刀到主廚刀逐步補齊廚房刀具的人。",
    "recommendation": "補充推薦：料理刀水果刀含刀套 的優勢在便宜好入手，但仍建議把不是重度料理主刀納入取捨。",
    "score": 82,
    "voltage": "無需用電",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "小刀",
      "收納",
      "入門"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "not_found",
      "amount": null,
      "currency": "TWD",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "checkedAt": "2026-07-09",
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ WMF 輕巧萬用小刀: Yahoo購物中心 WMF 輕巧萬用小刀 紅色 型號/規格不相符；LBJ WMF 輕巧萬用小刀: Momo富邦購物 (店+)WMF 輕巧萬用小刀紅色入厝禮 平輸品 型號/規格不相符；LBJ WMF 輕巧萬用小刀: Momo富邦購物 WMF 輕巧萬用小刀 紅色(平輸品) 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"WMF 輕巧萬用小刀\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22WMF%20%E8%BC%95%E5%B7%A7%E8%90%AC%E7%94%A8%E5%B0%8F%E5%88%80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"WMF 輕巧萬用小刀\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22WMF%20%E8%BC%95%E5%B7%A7%E8%90%AC%E7%94%A8%E5%B0%8F%E5%88%80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"WMF 輕巧萬用小刀\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22WMF%20%E8%BC%95%E5%B7%A7%E8%90%AC%E7%94%A8%E5%B0%8F%E5%88%80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"WMF 輕巧萬用小刀\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22WMF%20%E8%BC%95%E5%B7%A7%E8%90%AC%E7%94%A8%E5%B0%8F%E5%88%80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"WMF 輕巧萬用小刀\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22WMF%20%E8%BC%95%E5%B7%A7%E8%90%AC%E7%94%A8%E5%B0%8F%E5%88%80%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-costco-tefal-titanium-3pc",
    "category": "knife",
    "rank": 20,
    "budget": "value",
    "channel": "tw",
    "brand": "Tefal",
    "model": "Titanium Non-Stick Knives 3-Piece Set",
    "name": "鈦金系列不沾刀具 3件組",
    "price": {
      "currency": "TWD",
      "amount": 749,
      "converted": 749,
      "confidence": "2026-12-03 原刊登價格／供貨待確認，保留先前參考價",
      "note": "2026-12-03 Costco好市多Titanium Non-Stick Knives 3-Piece Set 原同SKU主form明示缺貨／到貨通知，未採頁尾推薦商品的加入購物車；本卡NT$749保留為先前參考價，實際同版本價格及供貨請向通路確認，不推定整型停產。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h71/h7a/368495609872414.jpg",
    "buyUrl": "https://www.costco.com.tw/p/665347",
    "buyLabel": "Costco 好市多（缺貨／到貨通知）",
    "specs": [
      "廚房刀具 3 件組",
      "鈦金不沾塗層",
      "非刀架/非磨刀配件",
      "Costco 評價 5.0 / 9 則"
    ],
    "description": "Tefal 鈦金系列刀具是 Costco 上明確屬於廚房刀具的低價三件組，避免把砧板或剪刀誤列為刀具。",
    "pros": [
      "價格低、入門友善",
      "Costco 目前評價 5.0"
    ],
    "cons": [
      "評論數仍少",
      "塗層刀需避免硬物與不當磨刀"
    ],
    "bestFor": "租屋、小家庭或需要低價補齊基本廚刀的人。",
    "recommendation": "好市多補充推薦：這筆是 Costco 分類中少數明確的廚房刀具新品，不是砧板、剪刀或磨刀器。",
    "score": 82,
    "voltage": "刀具無電壓需求",
    "warranty": "依 Costco 好市多商品頁、品牌保固與退貨政策",
    "tags": [
      "Costco",
      "刀具",
      "入門"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 749,
      "currency": "TWD",
      "converted": 749,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1259394942&cgp=749",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】Tefal 法國特福 鈦金系列不沾刀具 3件組 Tefal Titanium Non-Stick Knives 3-Piece Set",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】Tefal 法國特福 鈦金系列不沾刀具 3件組 Tefal Titanium Non-Stick Knives 3-Piece Set」最低價為 NT$749，最低點日期 2026-07-09。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Tefal Titanium Non-Stick Knives 3-Piece Set\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Tefal%20Titanium%20Non-Stick%20Knives%203-Piece%20Set%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Tefal Titanium Non-Stick Knives 3-Piece Set\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Tefal%20Titanium%20Non-Stick%20Knives%203-Piece%20Set%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Tefal Titanium Non-Stick Knives 3-Piece Set\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Tefal%20Titanium%20Non-Stick%20Knives%203-Piece%20Set%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Tefal Titanium Non-Stick Knives 3-Piece Set\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Tefal%20Titanium%20Non-Stick%20Knives%203-Piece%20Set%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Tefal Titanium Non-Stick Knives 3-Piece Set\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Tefal%20Titanium%20Non-Stick%20Knives%203-Piece%20Set%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-costco-3m-scotch-kitchen-scissors-2pc",
    "category": "knife",
    "rank": 21,
    "budget": "value",
    "channel": "tw",
    "brand": "3M Scotch",
    "model": "Titanium Kitchen Scissors 2-Piece",
    "name": "鈦金屬舒適寬柄可拆式料理剪刀 2 入組",
    "price": {
      "currency": "TWD",
      "amount": 559,
      "converted": 559,
      "confidence": "2026-12-03 原刊登價格／供貨待確認，保留先前參考價",
      "note": "2026-12-03 Costco好市多Titanium Kitchen Scissors 2-Piece 原刊登重試回傳404／頁面不存在，官方/p/SKU入口亦未回到同商品；本卡NT$559保留為先前參考價，實際同版本價格及供貨請向通路確認，不推定整型停產。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hc6/had/255946337517598.jpg",
    "buyUrl": "https://www.costco.com.tw/Furniture-Kitchen/Kitchen-Dining/Cookware-Cutlery-Cutting-Boards/3M-Scotch-Titanium-Wide-Handle-Kitchen-Scissors-2-Piece-Set/p/144921",
    "buyLabel": "Costco 好市多（原刊登／供貨待確認）",
    "specs": [
      "料理剪刀 2 入",
      "鈦金屬刀刃",
      "可拆式清潔",
      "單把約 292 公克",
      "Costco 評價 4.9 / 39 則"
    ],
    "description": "Costco 評價不錯的廚房刀剪候選，排除辦公刀具與配件。",
    "pros": [
      "評論數達標",
      "廚房用途明確"
    ],
    "cons": [
      "料理剪刀不能取代主廚刀",
      "需注意清潔與收納安全"
    ],
    "bestFor": "想補廚房剪刀、分用生熟食處理的人",
    "recommendation": "好市多補充推薦：鈦金屬舒適寬柄可拆式料理剪刀 2 入組 評價不錯，補進刀具分類作為 Costco 候選比較。",
    "score": 85,
    "voltage": "不適用；廚房刀剪需注意清潔、防鏽與收納安全",
    "warranty": "依 Costco 好市多商品頁與品牌保固標示",
    "tags": [
      "Costco",
      "好市多",
      "料理剪刀",
      "鈦金屬",
      "兩入"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 439,
      "currency": "TWD",
      "converted": 439,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1234238416&cgp=559",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】3M Scotch 鈦金屬舒適寬柄可拆式料理剪刀 2入組 3M Scotch Titanium Wide Handle Kitchen Scissors 2-Piece Set",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】3M Scotch 鈦金屬舒適寬柄可拆式料理剪刀 2入組 3M Scotch Titanium Wide Handle Kitchen Scissors 2-Piece Set」最低價為 NT$439，最低點日期 2025-08-13。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"3M Scotch Titanium Kitchen Scissors 2-Piece\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%223M%20Scotch%20Titanium%20Kitchen%20Scissors%202-Piece%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"3M Scotch Titanium Kitchen Scissors 2-Piece\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%223M%20Scotch%20Titanium%20Kitchen%20Scissors%202-Piece%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"3M Scotch Titanium Kitchen Scissors 2-Piece\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%223M%20Scotch%20Titanium%20Kitchen%20Scissors%202-Piece%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"3M Scotch Titanium Kitchen Scissors 2-Piece\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%223M%20Scotch%20Titanium%20Kitchen%20Scissors%202-Piece%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"3M Scotch Titanium Kitchen Scissors 2-Piece\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%223M%20Scotch%20Titanium%20Kitchen%20Scissors%202-Piece%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-ikea-fjallroding-00631466",
    "category": "knife",
    "rank": 22,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "IKEA",
    "model": "FJÄLLRÖDING 006.314.66",
    "name": "FJÄLLRÖDING 67 層大馬士革主廚刀 22cm",
    "price": {
      "currency": "TWD",
      "amount": 1499,
      "converted": 1499,
      "confidence": "IKEA 台灣官方 2026-07-30 exact-article 公開價；線上庫存 4",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。"
    },
    "image": "https://www.ikea.com.tw/dairyfarm/tw/images/125/1512561_PE1010446_S4.jpg",
    "buyUrl": "https://www.ikea.com.tw/zh/products/kitchen-tools/knives/fjallroding-art-00631466",
    "buyLabel": "IKEA 台灣官方（來源待確認）",
    "specs": [
      "全長 36 cm；刀刃長 22 cm",
      "淨重 0.22 kg",
      "67 層大馬士革鋼，10Cr15MoVCo 芯材",
      "刀身／鉚釘：不鏽鋼；把手：Pakkawood 高壓實木貼皮、油",
      "只能手洗",
      "15 年品質保證"
    ],
    "description": "日本刀型靈感的 22cm 主廚刀，以 67 層大馬士革鋼與 10Cr15MoVCo 芯材提供切片、切丁與大量備料用途，台灣官方售價 NT$1,499。",
    "pros": [
      "67 層大馬士革鋼與可核對的芯材規格",
      "22cm 刃長適合肉類、根莖與大量蔬菜備料",
      "台灣官方有貨並提供 15 年品質保證"
    ],
    "cons": [
      "只能手洗，使用後需立即清潔擦乾",
      "22cm 對小砧板或手型較小者可能偏長",
      "線上庫存僅 4 件，供貨需持續追蹤"
    ],
    "bestFor": "想以約 NT$1,500 入手長刃大馬士革鋼主廚刀，且願意手洗保養與安全收納的使用者。",
    "recommendation": "大馬士革鋼平價補強；材質、刃長與 15 年保固有明確差異，但應先確認 22cm 操控與收納空間。",
    "score": 87,
    "voltage": "不適用（非電器；需注意刀刃保養、磨刀方式與安全收納）",
    "warranty": "IKEA 官方 15 年品質保證",
    "tags": [
      "新品",
      "22cm主廚刀",
      "67層大馬士革鋼",
      "10Cr15MoVCo",
      "Pakkawood",
      "15年保固"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "not_found",
      "amount": null,
      "currency": "TWD",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "checkedAt": "2026-07-30",
      "note": "已查 IKEA 台灣官方 exact-article 頁、BigGo、FindPrice 與 LBJ；商品為新上架款，只取得官方現價與比價快照，未找到可公開重現的可信新品歷史最低價與最低點日期，現價不得推定為史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"IKEA FJÄLLRÖDING 006.314.66\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22IKEA%20FJ%C3%84LLR%C3%96DING%20006.314.66%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"IKEA FJÄLLRÖDING 006.314.66\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22IKEA%20FJ%C3%84LLR%C3%96DING%20006.314.66%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"IKEA FJÄLLRÖDING 006.314.66\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22IKEA%20FJ%C3%84LLR%C3%96DING%20006.314.66%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"IKEA FJÄLLRÖDING 006.314.66\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22IKEA%20FJ%C3%84LLR%C3%96DING%20006.314.66%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"IKEA FJÄLLRÖDING 006.314.66\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22IKEA%20FJ%C3%84LLR%C3%96DING%20006.314.66%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "knife-zwilling-pro-38401-201",
    "category": "knife",
    "rank": 23,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "ZWILLING",
    "model": "38401-201",
    "name": "PRO 西式主廚刀 20cm",
    "price": {
      "currency": "TWD",
      "amount": 9023,
      "converted": 9023,
      "confidence": "2026-10-24 人工核對 www.zwilling.com.tw 同型號與所選版本公開價 TWD 9023，可下單；未扣會員、信用卡或點數。",
      "basis": "retailer_current"
    },
    "image": "https://cdn-general.cybassets.com/media/W1siZiIsIjI5NjAzL3Byb2R1Y3RzLzUzMTI2MDA1LzE3MzcwMTg5MTdfNmRjNmM5NDFjMGZiZDVjNTkwOTUuanBlZyJdLFsicCIsInRodW1iIiwiNDgweDQ4MCJdXQ.jpeg?sha=0cd518c4a2d18c0d",
    "buyUrl": "https://www.zwilling.com.tw/products/38401-201",
    "buyLabel": "ZWILLING 台灣官方",
    "installation": {
      "status": "not_stated",
      "note": "廚刀不需到府安裝；需搭配穩固砧板、正確磨刀方式與防護刀鞘／刀座安全收納。"
    },
    "specs": [
      "西式主廚刀；刀刃長 20cm、全長 33cm",
      "刀柄長 13cm、刀柄寬 2cm；產品高 5cm",
      "重量 0.25kg",
      "德國特殊配方鋼、冷鍛製程與弧形刀枕",
      "德國製；三鉚釘人體工學刀柄"
    ],
    "description": "ZWILLING PRO 38401-201 是德製 20cm 西式主廚刀，以弧形刀枕和三鉚釘握柄補足高階經典廚刀帶。",
    "pros": [
      "20cm 刃長兼顧多數家庭砧板與備料用途",
      "弧形刀枕利於捏握，三鉚釘刀柄穩定",
      "台灣官方 exact-model 頁可核對尺寸、重量與德國製"
    ],
    "cons": [
      "優惠價仍高於多數入門主廚刀",
      "需定期磨刀並避免洗碗機、硬骨與冷凍食材",
      "0.25kg 手感需實際試握，偏好輕刀者可能覺得厚重"
    ],
    "bestFor": "重視德國製、經典西式主廚刀手感與售後，願意正確手洗及磨刀的人。",
    "recommendation": "ZWILLING 品牌補強：20cm 規格通用且做工成熟；價格之外應把握持、刀枕偏好與後續磨刀納入比較。",
    "score": 90,
    "voltage": "不適用（非電器；需注意刃口保養、磨刀方式與安全收納）",
    "warranty": "依 ZWILLING 台灣官方產品保證與使用條款",
    "tags": [
      "20cm主廚刀",
      "德國製",
      "冷鍛",
      "弧形刀枕",
      "三鉚釘"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "not_found",
      "amount": null,
      "currency": "TWD",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "checkedAt": "2026-08-20",
      "note": "已查 ZWILLING 台灣官方與 exact-model 價格搜尋；NT$8,183 是本輪優惠現價，沒有可重現日期歷程，故不把目前折扣推定為歷史最低價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ZWILLING PRO 38401-201\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ZWILLING%20PRO%2038401-201%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ZWILLING PRO 38401-201\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ZWILLING%20PRO%2038401-201%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  }
]);
})();
