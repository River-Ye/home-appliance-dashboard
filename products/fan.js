(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("fan", [
  {
    "id": "fan-panasonic-fh16",
    "category": "fan",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "F-H16GND",
    "name": "16 吋 DC 微電腦定時電風扇",
    "price": {
      "currency": "TWD",
      "amount": 4590,
      "converted": 4590,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 東隆電器 F-H16GND 科技灰 16 吋 DC 立扇，單件售價 4,590 元，可加入購物車。未採不同色號或分期月付金額。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAB30A900EOQ24/000001_1753338098.png",
    "buyUrl": "https://www.panashop.com.tw/prod/F-H16GND",
    "buyLabel": "東隆電器",
    "specs": [
      "16 吋",
      "DC 變頻",
      "負離子",
      "ECO 溫控"
    ],
    "description": "睡到半夜容易覺得冷，可以用遙控器設定 1 至 7 小時後關機。這台 16 吋 DC 立扇也能預約開機，白天可切換自然風。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/air-conditioner/electric-fan/f-h16gnd.html"],
    "pros": [
      "穩定耐用",
      "風量與靜音平衡"
    ],
    "cons": [
      "造型保守",
      "價格比入門 DC 扇高"
    ],
    "bestFor": "客廳、臥室日常長時間使用。",
    "recommendation": "綜合推薦：適合需要 16 吋風量、遙控與溫度感應，並重視台灣售後服務的人。",
    "score": 92,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "DC",
      "靜音",
      "溫控"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3149,
      "currency": "TWD",
      "converted": 3149,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAB30-A900EOQ24",
      "sourceTitle": "PChome 24h 購物：Panasonic國際牌16吋DC變頻旗艦型負離子溫感立扇F-H16GND",
      "evidenceSnippet": "PChome 24h 購物於 2026-08-11 顯示同型號可信新品公開價 NT$3,149，低於既有史低 NT$3,272。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-08-11",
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
          "query": "site:reddit.com \"Panasonic F-H16GND\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20F-H16GND%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic F-H16GND\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20F-H16GND%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic F-H16GND\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20F-H16GND%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic F-H16GND\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20F-H16GND%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic F-H16GND\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20F-H16GND%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-sharp-pv16",
    "category": "fan",
    "rank": 2,
    "budget": "mid",
    "channel": "tw",
    "brand": "SHARP",
    "model": "PJ-PV16AT-W",
    "name": "16 吋自動除菌離子 DC 電風扇",
    "price": {
      "currency": "TWD",
      "amount": 3290,
      "converted": 3290,
      "basis": "retailer_current",
      "confidence": "PChome 2026-10-19 exact-model 公開價；有正值 Price.Low 時優先於 Price.P"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABPEA900JYOWP/000001_1779868844.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMABPM-A900K2ITT",
    "buyLabel": "PChome",
    "specs": [
      "16 吋",
      "DC 馬達",
      "Plasmacluster",
      "遙控"
    ],
    "description": "睡覺怕亮，可以關閉指示燈，切換睡眠風，再設定 1 至 12 小時後定時關機。白天可用 ECO 模式隨室溫自動調整風速，也能在標準模式下手動選擇 12 段風速。",
    "descriptionSources": [
      "https://www.tw.sharp/products/pj-pv16at-w"
    ],
    "pros": [
      "附加空氣淨化概念",
      "價格合理"
    ],
    "cons": [
      "除菌離子效果不等於空氣清淨機",
      "風感偏傳統"
    ],
    "bestFor": "臥室、書房與有 SHARP 偏好的使用者。",
    "recommendation": "比入門扇多一些空氣循環附加功能，價差仍可接受。",
    "score": 88,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "DC",
      "除菌離子",
      "中價位"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3125,
      "currency": "TWD",
      "converted": 3125,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1281898456&cgp=3125",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【SHARP 夏普】16吋 自動除菌離子變頻DC電風扇(PJ-PV16AT-W)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【SHARP 夏普】16吋 自動除菌離子變頻DC電風扇(PJ-PV16AT-W)」最低價為 NT$3,125，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"SHARP PJ-PV16AT-W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20PJ-PV16AT-W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP PJ-PV16AT-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20PJ-PV16AT-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP PJ-PV16AT-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20PJ-PV16AT-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP PJ-PV16AT-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20PJ-PV16AT-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP PJ-PV16AT-W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20PJ-PV16AT-W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMABPM-A900K2ITT",
      "value": 4.8,
      "count": 8,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "fan-dyson-am12",
    "category": "fan",
    "rank": 3,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dyson",
    "model": "AM12",
    "name": "Cool CF1 智能涼風扇",
    "price": {
      "currency": "TWD",
      "amount": 9900,
      "converted": 9900,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "全國電子 Cool CF1 AM12 單機價，頁面標示 3 個工作日出貨，可選宅配或門市取貨。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU3CA900J971J/000001_1767758265.jpg",
    "buyUrl": "https://www.elifemall.com.tw/product/2158381",
    "buyLabel": "全國電子",
    "specs": [
      "無葉片",
      "智慧控制",
      "擺頭",
      "易清潔"
    ],
    "description": "不想拆洗扇網和扇葉，可以選這台無葉片涼風扇。環形出風口方便擦拭，兩個人坐在沙發上時，也能開啟擺頭輪流吹風。",
    "descriptionSources": ["https://www.elifemall.com.tw/product/2158381"],
    "pros": [
      "安全好清潔",
      "外型俐落"
    ],
    "cons": [
      "價格高",
      "同價位風量 CP 不如傳統扇"
    ],
    "bestFor": "重視安全、設計與清潔便利。",
    "recommendation": "若風量不是唯一優先，Dyson 的設計與易清潔值得考慮。",
    "score": 84,
    "voltage": "110V 台灣公司貨",
    "warranty": "購買前請向全國電子確認台灣保固期限及送修方式。",
    "tags": [
      "無葉片",
      "設計",
      "安全"
    ],
    "releaseDate": "2025-05-28",
    "historicalLow": {
      "status": "found",
      "amount": 8900,
      "currency": "TWD",
      "converted": 8900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1283250660&cgp=8900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Dyson Cool™ CF1 智能涼風扇 AM12 (銀白色)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「7-ELEVEN線上購物 / Dyson Cool™ CF1 智能涼風扇 AM12 (銀白色)」最低價為 NT$8,900，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"Dyson AM12\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20AM12%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson AM12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20AM12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson AM12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20AM12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson AM12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20AM12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson AM12\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20AM12%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-nwt-wpf16",
    "category": "fan",
    "rank": 4,
    "budget": "value",
    "channel": "tw",
    "brand": "NWT",
    "model": "WPF-16S7",
    "name": "16 吋 DC 變頻直流電風扇",
    "price": {
      "currency": "TWD",
      "amount": 1299,
      "converted": 1299,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "PChome 24h WPF-16S7 單件 NT$1,299。16 吋 DC 直流電風扇。未扣點數、個人券或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABP5A900HDZSK/000001_1760322125.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMABP5-A900HDZSK",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "16 吋",
      "DC 馬達",
      "多段風量",
      "基本遙控"
    ],
    "description": "睡前用遙控器從 7 段風速裡挑一段，再把 LED 指示燈關掉。這台 16 吋七葉 DC 立扇還能設定開機和關機時間。",
    "descriptionSources": ["https://pxbox.es.pxmart.com.tw/product/670044"],
    "pros": [
      "便宜",
      "基本功能齊"
    ],
    "cons": [
      "品牌與售後能見度較低",
      "質感普通"
    ],
    "bestFor": "預算極限、備用扇或短期租屋。",
    "recommendation": "若只想要便宜 DC 立扇，這台很有價格優勢。",
    "score": 78,
    "voltage": "110V 台灣通路",
    "warranty": "PChome 賣場列全機原廠保固 1 年，保留發票供送修查驗。",
    "tags": [
      "低價",
      "DC",
      "備用"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1288,
      "currency": "TWD",
      "converted": 1288,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1218910755&cgp=1290",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：NWT 威技 NWT 16吋DC變頻直流電風扇WPF-16S7",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / NWT 威技 NWT 16吋DC變頻直流電風扇WPF-16S7」最低價為 NT$1,288，最低點日期 2026-05-14。",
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
          "query": "site:reddit.com \"NWT WPF-16S7\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22NWT%20WPF-16S7%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"NWT WPF-16S7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22NWT%20WPF-16S7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"NWT WPF-16S7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22NWT%20WPF-16S7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"NWT WPF-16S7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22NWT%20WPF-16S7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"NWT WPF-16S7\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22NWT%20WPF-16S7%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMABP5-A900HDZSK",
      "value": 4.9,
      "count": 970,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "fan-extra-6-dmablm-a900eorov",
    "category": "fan",
    "rank": 5,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "F-S16LMD",
    "name": "16 吋 DC 變頻電風扇",
    "price": {
      "currency": "TWD",
      "amount": 3051,
      "converted": 3051,
      "confidence": "2026-12-30 核對主商品版本、單件售價與供貨條件",
      "note": "Yahoo 購物中心 F-S16LMD 單件 NT$3,051。已按單件 9 折計算，活動至 2027/12/31 23:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABLMA900EOROV/000001_1757038312.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=9935801",
    "buyLabel": "Yahoo 自營｜F-S16LMD",
    "specs": [
      "16 吋",
      "DC 變頻",
      "立扇",
      "節能"
    ],
    "description": "換季時家裡沒有地方收整支立扇，這款 16 吋五葉風扇可以拆開收納。平常坐在客廳用遙控器就能操作，也有忽強忽弱的自然風。",
    "descriptionSources": [
      "https://www.panasonic.com/tw/consumer/air-conditioner/electric-fan/f-s16lmd.html"
    ],
    "pros": [
      "DC 機種普遍省電",
      "台灣夏季替代冷氣循環很實用"
    ],
    "cons": [
      "平價款塑料感較明顯",
      "部分功能款清潔拆裝較麻煩"
    ],
    "bestFor": "在臥室、客廳或租屋處找省電、安靜直流扇的人。",
    "recommendation": "同類推薦：用不同尺寸、DC 馬達與遙控/溫控功能做價格帶比較。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營此賣場列 1 年保固，範圍依原廠條款，請保留購買證明。",
    "tags": [
      "DC",
      "16 吋",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2111,
      "currency": "TWD",
      "converted": 2111,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=531595480&cgp=2911",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Panasonic 國際 F-S16LMD 16吋 DC 直流 經典型 電風扇 神腦生活",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「蝦皮商城 - 神腦生活 Senaonline / Panasonic 國際 F-S16LMD 16吋 DC 直流 經典型 電風扇 神腦生活」最低價為 NT$2,111，最低點日期 2026-02-25。",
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
          "query": "site:reddit.com \"Panasonic F-S16LMD\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20F-S16LMD%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic F-S16LMD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20F-S16LMD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic F-S16LMD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20F-S16LMD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic F-S16LMD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20F-S16LMD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic F-S16LMD\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20F-S16LMD%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-extra-7-dmablm-a900eoq12",
    "category": "fan",
    "rank": 6,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "F-H14GND-K",
    "name": "14 吋 DC 微電腦定時電風扇",
    "price": {
      "currency": "TWD",
      "amount": 3580,
      "converted": 3580,
      "confidence": "2026-12-07 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-07 PChome 同F-H14GND-K公開價NT$3,580，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABLMA900EOQ12/000001_1695005225.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/QBAF5V-A9009ZZPS",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "14 吋",
      "DC 馬達",
      "負離子",
      "ECO 溫控"
    ],
    "description": "想讓臥室在起床前就有風吹，可先設定這台 14 吋 DC 立扇在 1 至 7 小時後開機。除了自然風，還能搭配負離子功能。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/air-conditioner/electric-fan/f-h14gnd-k.html"],
    "pros": [
      "DC 機種普遍省電",
      "台灣夏季替代冷氣循環很實用"
    ],
    "cons": [
      "平價款塑料感較明顯",
      "部分功能款清潔拆裝較麻煩"
    ],
    "bestFor": "在臥室、客廳或租屋處找省電、安靜直流扇的人。",
    "recommendation": "同類推薦：用不同尺寸、DC 馬達與遙控/溫控功能做價格帶比較。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "DC",
      "負離子",
      "臥室"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2611,
      "currency": "TWD",
      "converted": 2611,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMABLM-A900EOQ12",
      "sourceTitle": "PChome 24h 購物：Panasonic國際牌14吋DC微電腦定時立扇(負離子/ECO溫控)F-H14GND-K",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-12 顯示同型號可信新品公開價 NT$2,611，低於既有史低 NT$2,699。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-12",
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
          "query": "site:reddit.com \"Panasonic F-H14GND-K\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20F-H14GND-K%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic F-H14GND-K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20F-H14GND-K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic F-H14GND-K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20F-H14GND-K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic F-H14GND-K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20F-H14GND-K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic F-H14GND-K\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20F-H14GND-K%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/QBAF5V-A9009ZZPS",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "fan-extra-8-dmablm-a900eorp0",
    "category": "fan",
    "rank": 7,
    "budget": "premium",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "F-H14LXD-K",
    "name": "14 吋 DC 微電腦定時電風扇",
    "price": {
      "currency": "TWD",
      "amount": 4780,
      "converted": 4780,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "note": "PChome 新商品編號 DMABIP-A900EV59K 原頁明示「14吋奈米水離子DC直流遙控立扇 F-H14LXD-K」，網路價 4780元，可加入購物車，API 庫存 9。金額未扣會員券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABLMA900EORP0/000001_1697161466.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMABIP-A900EV59K",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "14 吋",
      "DC 馬達",
      "定時",
      "遙控"
    ],
    "description": "喜歡風量有變化，坐在書桌前可以開自然風。這台晶鑽棕的 14 吋七葉立扇搭載 nanoe X，附無線遙控器，換季能拆開收納。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/air-conditioner/electric-fan/f-h14lxd-k.html"],
    "pros": [
      "DC 機種普遍省電",
      "台灣夏季替代冷氣循環很實用"
    ],
    "cons": [
      "平價款塑料感較明顯",
      "部分功能款清潔拆裝較麻煩"
    ],
    "bestFor": "在臥室、客廳或租屋處找省電、安靜直流扇的人。",
    "recommendation": "同類推薦：用不同尺寸、DC 馬達與遙控/溫控功能做價格帶比較。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "DC",
      "高階",
      "臥室"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3896,
      "currency": "TWD",
      "converted": 3896,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMABLM-A900EORP0",
      "sourceTitle": "PChome 24h 購物：Panasonic國際牌14吋DC微電腦定時立扇F-H14LXD-K",
      "evidenceSnippet": "PChome 24h 購物於 2026-09-01 顯示同型號可信新品公開價 NT$3,896，低於既有史低 NT$3,920。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-09-01",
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
          "query": "site:reddit.com \"Panasonic F-H14LXD-K\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20F-H14LXD-K%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic F-H14LXD-K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20F-H14LXD-K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic F-H14LXD-K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20F-H14LXD-K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic F-H14LXD-K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20F-H14LXD-K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic F-H14LXD-K\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20F-H14LXD-K%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMABIP-A900EV59K",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "fan-extra-9-dmab1f-a900b4sp0",
    "category": "fan",
    "rank": 8,
    "budget": "value",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "F-S14KM",
    "name": "14 吋微電腦 DC 直流電風扇",
    "price": {
      "currency": "TWD",
      "amount": 1480,
      "converted": 1480,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "note": "PChome 新商品編號 DMAB1F-A900IMD5C 原頁明示「14吋微電腦DC直流電風扇 F-S14KM」，網路價 1480元，可加入購物車，API 庫存 2。金額未扣會員券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAB1FA900EZLVB/000001_1685607577.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAB1F-A900IMD5C",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "14 吋",
      "DC 直流",
      "微電腦",
      "台灣製造"
    ],
    "description": "午睡只想吹一小時，直接在機身面板設定就好。這台 14 吋 DC 風扇可定時 1 至 7 小時關機，也能開啟自然風，讓風量自動變換。",
    "descriptionSources": ["https://pmst.panasonic.com.tw/PSMIOUT/DL/DLFiles/2667/0_H_26550.pdf#page=7"],
    "pros": [
      "DC 機種普遍省電",
      "台灣夏季替代冷氣循環很實用"
    ],
    "cons": [
      "平價款塑料感較明顯",
      "部分功能款清潔拆裝較麻煩"
    ],
    "bestFor": "在臥室、客廳或租屋處找省電、安靜直流扇的人。",
    "recommendation": "同類推薦：用不同尺寸、DC 馬達與遙控/溫控功能做價格帶比較。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "DC",
      "低價",
      "租屋"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1480,
      "currency": "TWD",
      "converted": 1480,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAB1F-A900IMD5C",
      "sourceTitle": "Lowcast 比價趨勢：PChome Panasonic 國際牌 14吋微電腦DC直流電風扇 F-S14KM",
      "evidenceSnippet": "Lowcast 同刊登 DMAB1F-A900IMD5C 逐日價格於 2026-11-14 收在 NT$1,480。同日 PChome 同 SKU 原商品公開價格相同，API Qty 14。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-15",
      "note": "依同型號台灣新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic F-S14KM\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20F-S14KM%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic F-S14KM\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20F-S14KM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic F-S14KM\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20F-S14KM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic F-S14KM\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20F-S14KM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic F-S14KM\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20F-S14KM%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAB1F-A900IMD5C",
      "value": 5,
      "count": 26,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "fan-extra-10-dmab30-a900eoq5x",
    "category": "fan",
    "rank": 9,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "F-L16GMD",
    "name": "16 吋 DC 變頻高級型溫感遙控電風扇",
    "price": {
      "currency": "TWD",
      "amount": 3231,
      "converted": 3231,
      "confidence": "2026-12-02 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-02 PChome 同F-L16GMD公開價NT$3,231，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-31T23:59:59+08:00。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAB30A900EOQ5X/000001_1693793932.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAB30-A900EOQ5X",
    "buyLabel": "PChome",
    "specs": [
      "16 吋",
      "DC 變頻",
      "溫感",
      "遙控"
    ],
    "description": "客廳開冷氣後慢慢降溫，這台 16 吋七葉立扇能用 ECO 溫度感知調整風量。想自己控制，也能拿遙控器切換自然風或定時關機。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/air-conditioner/electric-fan/f-l16gmd.html"],
    "pros": [
      "DC 機種普遍省電",
      "台灣夏季替代冷氣循環很實用"
    ],
    "cons": [
      "平價款塑料感較明顯",
      "部分功能款清潔拆裝較麻煩"
    ],
    "bestFor": "在臥室、客廳或租屋處找省電、安靜直流扇的人。",
    "recommendation": "同類推薦：用不同尺寸、DC 馬達與遙控/溫控功能做價格帶比較。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "DC",
      "溫控",
      "客廳"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2411,
      "currency": "TWD",
      "converted": 2411,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAB30-A900EOQ5X",
      "sourceTitle": "PChome 24h 購物：Panasonic國際牌 16吋DC變頻高級型溫感遙控立扇F-L16GMD",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-12 顯示同型號可信新品公開價 NT$2,411，低於既有史低 NT$2,911。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-12",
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
          "query": "site:reddit.com \"Panasonic F-L16GMD\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20F-L16GMD%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic F-L16GMD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20F-L16GMD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic F-L16GMD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20F-L16GMD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic F-L16GMD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20F-L16GMD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic F-L16GMD\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20F-L16GMD%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAB30-A900EOQ5X",
      "value": 4.8,
      "count": 88,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "fan-extra-11-dmab1f-a900jxknn",
    "category": "fan",
    "rank": 10,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "F-S14QT",
    "name": "14 吋五片扇葉 ECO 溫度感知 DC 馬達電風扇",
    "price": {
      "currency": "TWD",
      "amount": 2256,
      "converted": 2256,
      "confidence": "2026-12-28 核對主商品版本、單件報價及供貨狀態",
      "note": "2026-12-28 Yahoo 購物中心 F-S14QT 單件 NT$2,256，單件享 87 折，活動至 2027/12/31 23:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAB1FA900JXKNN/000001_1776674767.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12111948",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "14 吋",
      "五片扇葉",
      "ECO 溫度感知",
      "附遙控器"
    ],
    "description": "白天當立扇吹向沙發，晚上換成座扇配合低床架。這台 14 吋五葉 DC 扇有 ECO 溫控，磁吸式遙控器用完就能吸回機身。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/air-conditioner/electric-fan/f-s14qt.html"],
    "pros": [
      "DC 機種普遍省電",
      "台灣夏季替代冷氣循環很實用"
    ],
    "cons": [
      "平價款塑料感較明顯",
      "部分功能款清潔拆裝較麻煩"
    ],
    "bestFor": "在臥室、客廳或租屋處找省電、安靜直流扇的人。",
    "recommendation": "同類推薦：用不同尺寸、DC 馬達與遙控/溫控功能做價格帶比較。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依 Yahoo 自營頁與品牌保固條款，請保留購買憑證。",
    "tags": [
      "DC",
      "溫控",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2070,
      "currency": "TWD",
      "converted": 2070,
      "sourceUrl": "https://biggo.com.tw/s/Panasonic%20F-S14QT/",
      "sourceTitle": "BigGo 歷史價格：Panasonic F-S14QT 14 吋 DC 立扇",
      "evidenceSnippet": "BigGo 歷史價格顯示 Yahoo購物中心同型號新品最低價為 NT$2,070。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-07-18",
      "note": "採用 BigGo 可公開查核的價格歷史；同型號／規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。原商品頁：https://tw.buy.yahoo.com/gdsale/Panasonic國際牌-14吋DC直流微電腦遙控立扇-F-S14QT-12059920.html"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic F-S14QT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20F-S14QT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic F-S14QT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20F-S14QT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic F-S14QT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20F-S14QT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic F-S14QT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20F-S14QT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic F-S14QT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20F-S14QT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-extra-12-dmab1f-a900jx6mj",
    "category": "fan",
    "rank": 11,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "F-S12QT",
    "name": "12 吋五片扇葉 ECO 溫度感知 DC 馬達電風扇",
    "price": {
      "currency": "TWD",
      "amount": 2069,
      "converted": 2069,
      "confidence": "2026-12-28 核對主商品版本、單件報價及供貨狀態",
      "note": "2026-12-28 Yahoo 購物中心 F-S12QT 單件 NT$2,069，單件享 87 折，活動至 2027/12/31 23:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAB1FA900JX6MJ/000001_1776674604.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12111950",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "12 吋",
      "五片扇葉",
      "ECO 溫控",
      "附遙控器"
    ],
    "description": "床邊空間有限，可先量量能否放下寬、深各 35.3 公分的機身。這款 12 吋小風扇能當座扇或立扇，附磁吸遙控器，也支援溫控。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/air-conditioner/electric-fan/f-s12qt.html"],
    "pros": [
      "DC 機種普遍省電",
      "台灣夏季替代冷氣循環很實用"
    ],
    "cons": [
      "平價款塑料感較明顯",
      "部分功能款清潔拆裝較麻煩"
    ],
    "bestFor": "在臥室、客廳或租屋處找省電、安靜直流扇的人。",
    "recommendation": "同類推薦：用不同尺寸、DC 馬達與遙控/溫控功能做價格帶比較。",
    "score": 81,
    "voltage": "110V 台灣通路",
    "warranty": "依 Yahoo 自營頁與品牌保固條款，請保留購買憑證。",
    "tags": [
      "小空間",
      "DC",
      "臥室"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1280,
      "currency": "TWD",
      "converted": 1280,
      "sourceUrl": "https://biggo.com.tw/s/Panasonic%20F-S12QT/",
      "sourceTitle": "BigGo 歷史價格：Panasonic F-S12QT 12 吋 DC 立扇",
      "evidenceSnippet": "BigGo 歷史價格顯示 Yahoo購物中心同型號新品最低價為 NT$1,280。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-07-18",
      "note": "採用 BigGo 可公開查核的價格歷史；同型號／規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。原商品頁：https://tw.buy.yahoo.com/gdsale/Panasonic國際牌-12吋-DC變頻經典型立扇-F-S12QT-12163704.html"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic F-S12QT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20F-S12QT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic F-S12QT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20F-S12QT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic F-S12QT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20F-S12QT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic F-S12QT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20F-S12QT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic F-S12QT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20F-S12QT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-extra-13-dmabpe-a900jzz0q",
    "category": "fan",
    "rank": 12,
    "budget": "mid",
    "channel": "tw",
    "brand": "SHARP",
    "model": "PJ-DC16VT-W",
    "name": "16 吋 DC 節能直流馬達立扇",
    "price": {
      "currency": "TWD",
      "amount": 3027,
      "converted": 3027,
      "confidence": "2026-12-30 核對主商品版本、單件售價與供貨條件",
      "note": "Yahoo 購物中心 PJ-DC16VT-W 單件 NT$3,027。已按單件 92 折計算，活動至 2027/12/31 23:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABPEA900JZZ0Q/000001_1778477239.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12184704",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "16 吋",
      "DC 馬達",
      "節能",
      "立扇"
    ],
    "description": "一家人坐在客廳看電視，可以用遙控器開啟擺頭。這款 16 吋七葉 DC 立扇在標準模式下有 8 段風速，最長能定時 8 小時關機。",
    "descriptionSources": [
      "https://tw.sharp/products/pj-dc16vt-w"
    ],
    "pros": [
      "DC 機種普遍省電",
      "台灣夏季替代冷氣循環很實用"
    ],
    "cons": [
      "平價款塑料感較明顯",
      "部分功能款清潔拆裝較麻煩"
    ],
    "bestFor": "在臥室、客廳或租屋處找省電、安靜直流扇的人。",
    "recommendation": "同類推薦：用不同尺寸、DC 馬達與遙控/溫控功能做價格帶比較。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "依 Yahoo 自營頁與品牌保固條款，請保留購買憑證。",
    "tags": [
      "SHARP",
      "DC",
      "客廳"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2961,
      "currency": "TWD",
      "converted": 2961,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1274027962&cgp=2961",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【SHARP 夏普】16吋 高級型變頻 DC 立扇 電風扇 PJ-DC16VT-W",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【SHARP 夏普】16吋 高級型變頻 DC 立扇 電風扇 PJ-DC16VT-W」最低價為 NT$2,961，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"SHARP PJ-DC16VT-W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20PJ-DC16VT-W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP PJ-DC16VT-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20PJ-DC16VT-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP PJ-DC16VT-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20PJ-DC16VT-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP PJ-DC16VT-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20PJ-DC16VT-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP PJ-DC16VT-W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20PJ-DC16VT-W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-extra-14-dmabpm-a900k2j9e",
    "category": "fan",
    "rank": 13,
    "budget": "value",
    "channel": "tw",
    "brand": "SHARP",
    "model": "PJ-V14A-W",
    "name": "14 吋 DC 直流馬達伸縮立扇",
    "price": {
      "currency": "TWD",
      "amount": 1990,
      "converted": 1990,
      "confidence": "PChome 2026-08-06 exact-model 公開價；有正值 Price.Low 時優先於 Price.P"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABPMA900K2J9E/000001_1780381094.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMABPM-A900K2J9E",
    "buyLabel": "PChome",
    "specs": [
      "14 吋",
      "DC 直流",
      "伸縮立扇",
      "入門價位"
    ],
    "description": "坐沙發或躺床時，這台 14 吋伸縮立扇能配合家具高度，在 78 到 100 公分之間調整。夜裡可以調暗指示燈，讓 ECO 模式隨室溫調速。",
    "descriptionSources": ["https://www.tw.sharp/products/pj-v14a-w"],
    "pros": [
      "DC 機種普遍省電",
      "台灣夏季替代冷氣循環很實用"
    ],
    "cons": [
      "平價款塑料感較明顯",
      "部分功能款清潔拆裝較麻煩"
    ],
    "bestFor": "在臥室、客廳或租屋處找省電、安靜直流扇的人。",
    "recommendation": "同類推薦：用不同尺寸、DC 馬達與遙控/溫控功能做價格帶比較。",
    "score": 79,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "SHARP",
      "低價",
      "小空間"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1861,
      "currency": "TWD",
      "converted": 1861,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1282083446&cgp=1861",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【SHARP 夏普】14吋 DC直流馬達伸縮立扇(PJ-V14A-W)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【SHARP 夏普】14吋 DC直流馬達伸縮立扇(PJ-V14A-W)」最低價為 NT$1,861，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"SHARP PJ-V14A-W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20PJ-V14A-W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP PJ-V14A-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20PJ-V14A-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP PJ-V14A-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20PJ-V14A-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP PJ-V14A-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20PJ-V14A-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP PJ-V14A-W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20PJ-V14A-W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-extra-15-dmabpm-a900j334p",
    "category": "fan",
    "rank": 14,
    "budget": "value",
    "channel": "tw",
    "brand": "SHARP",
    "model": "PJ-E14GE",
    "name": "14 吋 DC 直流馬達遙控立扇",
    "price": {
      "currency": "TWD",
      "amount": 1499,
      "converted": 1499,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "PChome 24h PJ-E14GE 單件 NT$1,499。14 吋 DC 直流立扇。未扣點數、個人券或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABPMA900J334P/000001_1753932662.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAB30-A900J2MUE",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "14 吋",
      "DC 馬達",
      "遙控",
      "立扇"
    ],
    "description": "常找不到遙控器，可以把它吸在前後風罩上。這台 14 吋立扇有 6 段正常風，另有隨室溫變化的節能風，適合睡前搭配定時關機。",
    "descriptionSources": ["https://www.tw.sharp/products/pj-e14ge?v=1800"],
    "pros": [
      "DC 機種普遍省電",
      "台灣夏季替代冷氣循環很實用"
    ],
    "cons": [
      "平價款塑料感較明顯",
      "部分功能款清潔拆裝較麻煩"
    ],
    "bestFor": "在臥室、客廳或租屋處找省電、安靜直流扇的人。",
    "recommendation": "同類推薦：用不同尺寸、DC 馬達與遙控/溫控功能做價格帶比較。",
    "score": 78,
    "voltage": "110V 台灣通路",
    "warranty": "PChome 賣場列原廠保固 1 年，實際範圍依夏普台灣保證書。",
    "tags": [
      "SHARP",
      "低價",
      "遙控"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1320,
      "currency": "TWD",
      "converted": 1320,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1248767794&cgp=1510",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【SHARP 夏普】14吋 DC直流馬達遙控立扇(PJ-E14GE)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【SHARP 夏普】14吋 DC直流馬達遙控立扇(PJ-E14GE)」最低價為 NT$1,320，最低點日期 2026-04-17。",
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
          "query": "site:reddit.com \"SHARP PJ-E14GE\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20PJ-E14GE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP PJ-E14GE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20PJ-E14GE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP PJ-E14GE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20PJ-E14GE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP PJ-E14GE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20PJ-E14GE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP PJ-E14GE\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20PJ-E14GE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAB30-A900J2MUE",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "fan-extra-16-dmacaka900g4vtv",
    "category": "fan",
    "rank": 15,
    "budget": "value",
    "channel": "tw",
    "brand": "Philips",
    "model": "ACR2142SF",
    "name": "窄邊框時尚美型風扇",
    "price": {
      "currency": "TWD",
      "amount": 1490,
      "converted": 1490,
      "confidence": "2026-12-20 核對原商品主區公開價與供貨條件",
      "note": "2026-12-20 Yahoo 購物中心自營 ACR2142SF 單件 NT$1,490，未扣點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMACAKA900G4VTV/000001_1779763282.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10476581",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "時尚外型",
      "窄邊框",
      "家用風扇",
      "110V"
    ],
    "description": "書房有時想把風扇放桌上，有時又想移到地面，這款窄邊框風扇的支架能拆下來。坐在桌前看書或站著整理東西時，都可以從 3 段風速中挑選。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10476581"],
    "pros": [
      "Philips 品牌與外型加分",
      "價格親民"
    ],
    "cons": [
      "規格不如 DC 高階立扇明確",
      "風量需看實際空間"
    ],
    "bestFor": "想補進 Philips 風扇，並比較傳統立扇、塔扇、循環扇與無葉片的人。",
    "recommendation": "補充推薦：窄邊框時尚美型風扇 的優勢在Philips 品牌與外型加分，但仍建議把規格不如 DC 高階立扇明確納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "Philips",
      "美型",
      "預算"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 918,
      "currency": "TWD",
      "converted": 918,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1274112757&cgp=980",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Philips ACR2142SF 12 吋七葉風扇",
      "evidenceSnippet": "momo 購物網 Philips ACR2142SF 12 吋七葉風扇（品號 14086832）。LBJ 價格歷史顯示，2026-07-24 的最低價為 NT$918。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-19",
      "note": "只計同型號 12 吋單台，排除多件組及配件。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips ACR2142SF\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20ACR2142SF%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips ACR2142SF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20ACR2142SF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips ACR2142SF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20ACR2142SF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips ACR2142SF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20ACR2142SF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips ACR2142SF\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20ACR2142SF%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10476581",
      "value": 4.8,
      "count": 5,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "fan-extra-18-dmacbua900iudv9",
    "category": "fan",
    "rank": 17,
    "budget": "mid",
    "channel": "tw",
    "brand": "Philips",
    "model": "ACR3342CFD",
    "name": "全方位渦輪 DC 循環扇",
    "price": {
      "currency": "TWD",
      "amount": 3290,
      "converted": 3290,
      "confidence": "2026-12-20 核對原商品主區公開價與供貨條件",
      "note": "2026-12-20 Yahoo 購物中心自營 ACR3342CFD 單件 NT$3,290，未扣點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABOWA900IUZ7V/000001_1780022324.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11627832",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "DC",
      "渦輪循環",
      "全方位",
      "遙控"
    ],
    "description": "開冷氣時想讓風送到房間另一頭，這台渦輪循環扇可選 4 段風量。室溫逐漸下降時，也能交給溫度感應器自動調速。",
    "descriptionSources": ["https://www.hamimall.com.tw/product.php?id=504784"],
    "pros": [
      "風道集中、循環效率好",
      "適合搭配冷氣"
    ],
    "cons": [
      "不一定有傳統立扇的柔風感",
      "價格較高"
    ],
    "bestFor": "想補進 Philips 風扇，並比較傳統立扇、塔扇、循環扇與無葉片的人。",
    "recommendation": "補充推薦：全方位渦輪 DC 循環扇 的優勢在風道集中、循環效率好，但仍建議把不一定有傳統立扇的柔風感納入取捨。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "Philips",
      "DC",
      "冷氣搭配"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2106,
      "currency": "TWD",
      "converted": 2106,
      "sourceUrl": "https://biggo.com.tw/s/Philips%20ACR3342CFD/",
      "sourceTitle": "BigGo 歷史價格：Philips ACR3342CFD 全方位渦輪循環扇",
      "evidenceSnippet": "BigGo 歷史價格顯示 Yahoo購物中心同型號新品最低價為 NT$2,106。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-18",
      "note": "採用 BigGo 可公開查核的價格歷史；同型號／規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。原商品頁：https://tw.buy.yahoo.com/gdsale/PHILIPS-飛利浦-全方位渦輪循環扇ACR3342CFD-11627832.html"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips ACR3342CFD\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20ACR3342CFD%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips ACR3342CFD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20ACR3342CFD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips ACR3342CFD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20ACR3342CFD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips ACR3342CFD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20ACR3342CFD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips ACR3342CFD\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20ACR3342CFD%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-costco-airmate-ft89r",
    "category": "fan",
    "rank": 20,
    "budget": "value",
    "channel": "tw",
    "brand": "Airmate",
    "model": "FT89R",
    "name": "DC 遙控大廈扇",
    "price": {
      "currency": "TWD",
      "amount": 2999,
      "converted": 2999,
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-12 Costco好市多同FT89R公開單品價NT$2,999（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/ha1/h9a/361109992439838.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Cooling-Heating-Air-Treatment/Heating-Cooling/Airmate-DC-Remote-Control-Tower-Fan-FT89R/p/150625",
    "buyLabel": "Costco 好市多",
    "specs": [
      "DC 直流馬達",
      "遙控塔扇",
      "直立窄身",
      "Costco 評價 4.6 / 93 則"
    ],
    "description": "沙發和櫃子之間只有一小段空位，直立窄身的大廈扇比較好安排。這台塔扇採用 DC 馬達，坐著看電視就能用遙控器操作。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/Cooling-Heating-Air-Treatment/Heating-Cooling/Airmate-DC-Remote-Control-Tower-Fan-FT89R/p/150625"],
    "pros": [
      "塔扇形式省空間",
      "Costco 93 則評論、4.6 分"
    ],
    "cons": [
      "送風距離通常不如大扇葉循環扇",
      "需定期清理進風口灰塵"
    ],
    "bestFor": "臥室、書房或走道旁需要窄身直立風扇的人。",
    "recommendation": "好市多補充推薦：FT89R 評價穩且價格中等，是 Costco 可買的塔扇型代表。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依 Costco 好市多商品頁、品牌保固與退貨政策",
    "tags": [
      "Costco",
      "塔扇",
      "DC"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2389,
      "currency": "TWD",
      "converted": 2389,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1253336034&cgp=2999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】艾美特 DC 遙控大廈扇 FT89R Airmate DC Remote Control Tower Fan FT89R",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】艾美特 DC 遙控大廈扇 FT89R Airmate DC Remote Control Tower Fan FT89R」最低價為 NT$2,389，最低點日期 2026-04-13。",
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
          "query": "site:reddit.com \"Airmate FT89R\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Airmate%20FT89R%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Airmate FT89R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Airmate%20FT89R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Airmate FT89R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Airmate%20FT89R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Airmate FT89R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Airmate%20FT89R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Airmate FT89R\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Airmate%20FT89R%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-costco-dewalt-dxf1645a",
    "category": "fan",
    "rank": 21,
    "budget": "value",
    "channel": "tw",
    "brand": "DeWALT",
    "model": "DXF1645A",
    "name": "40 公分鼓風扇",
    "price": {
      "currency": "TWD",
      "amount": 2999,
      "converted": 2999,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hc9/h49/348867521806366.webp",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Cooling-Heating-Air-Treatment/Heating-Cooling/DeWALT-40-cm-Drum-Fan/p/9631000",
    "buyLabel": "Costco 好市多（當日價格／供貨待確認）",
    "specs": [
      "40 公分鼓風扇",
      "重量：約7.05公斤",
      "工業風格金屬/PP 結構",
      "適合車庫、工作間或大空間循環",
      "Costco 評價 4.8 / 71 則"
    ],
    "description": "車庫地面放滿工具，這台 40 公分鼓風扇也能掛起來或固定在牆上。扇頭可在 360 度範圍內調整角度，配合 3 段風速把風送向工作區。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/Cooling-Heating-Air-Treatment/Heating-Cooling/DeWALT-40-cm-Drum-Fan/p/9631000"],
    "pros": [
      "好市多正常新品頁",
      "價格與評價具參考性"
    ],
    "cons": [
      "需依擺放空間選尺寸",
      "低價款功能較單純"
    ],
    "bestFor": "想在好市多買風扇並重視退貨保障的人",
    "recommendation": "好市多補充推薦：40 公分鼓風扇 評價不錯，補進電風扇分類作為 Costco 候選比較。",
    "score": 88,
    "voltage": "通路頁未標示；購買前確認台灣 110V/60Hz 適用性",
    "warranty": "依 Costco 好市多商品頁與品牌保固標示",
    "tags": [
      "Costco",
      "好市多",
      "鼓風扇",
      "強風量",
      "工作間"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2399,
      "currency": "TWD",
      "converted": 2399,
      "sourceUrl": "https://radar.8890.tw/p/9631000",
      "sourceTitle": "好市價雷達｜好市多 #9631000 DeWALT DXF1645A 40 公分黑黃鼓風扇 價格走勢",
      "evidenceSnippet": "好市價雷達記錄好市多台灣 #9631000（DeWALT DXF1645A 40 公分黑黃鼓風扇）的官網最低價為 NT$2,399，日期為 2026-10-05。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "以同貨號、同色單件的歷史網購紀錄為準，當前供貨另查。好市多需會員資格，未計個人優惠、聯名卡及黑鑽會員回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"DeWALT DXF1645A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22DeWALT%20DXF1645A%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"DeWALT DXF1645A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22DeWALT%20DXF1645A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"DeWALT DXF1645A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22DeWALT%20DXF1645A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"DeWALT DXF1645A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22DeWALT%20DXF1645A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"DeWALT DXF1645A\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22DeWALT%20DXF1645A%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-costco-airmate-fs35150r",
    "category": "fan",
    "rank": 22,
    "budget": "value",
    "channel": "tw",
    "brand": "Airmate",
    "model": "FS35150R",
    "name": "14 吋 DC 直流遙控立扇",
    "price": {
      "currency": "TWD",
      "amount": 2099,
      "converted": 2099,
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-12 Costco好市多同FS35150R公開單品價NT$2,099（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h33/h32/333377590099998.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Cooling-Heating-Air-Treatment/Heating-Cooling/Airmate-14-inch-DC-Inverter-Stand-Fan-FS35150R/p/149335",
    "buyLabel": "Costco 好市多",
    "specs": [
      "14 吋 DC 立扇",
      "110V / 60Hz",
      "32W",
      "重量：約5.32公斤",
      "Costco 評價 4.6 / 43 則"
    ],
    "description": "臥室想找有遙控器的傳統立扇，這款是 14 吋 DC 直流馬達，額定功率 32 瓦。機身約 5.3 公斤，偶爾搬到客廳也能共用。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/Cooling-Heating-Air-Treatment/Heating-Cooling/Airmate-14-inch-DC-Inverter-Stand-Fan-FS35150R/p/149335"],
    "pros": [
      "好市多正常新品頁",
      "價格與評價具參考性"
    ],
    "cons": [
      "需依擺放空間選尺寸",
      "低價款功能較單純"
    ],
    "bestFor": "想在好市多買風扇並重視退貨保障的人",
    "recommendation": "好市多補充推薦：14 吋 DC 直流遙控立扇 評價不錯，補進電風扇分類作為 Costco 候選比較。",
    "score": 87,
    "voltage": "110V / 60Hz",
    "warranty": "依 Costco 好市多商品頁與品牌 1 年保固標示",
    "tags": [
      "Costco",
      "好市多",
      "DC",
      "立扇",
      "遙控"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1679,
      "currency": "TWD",
      "converted": 1679,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1250880568&cgp=2099",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】艾美特 14吋DC 直流遙控立扇 FS35150R Airmate 14 inch DC Inverter Stand Fan FS35150R",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】艾美特 14吋DC 直流遙控立扇 FS35150R Airmate 14 inch DC Inverter Stand Fan FS35150R」最低價為 NT$1,679，最低點日期 2025-07-21。",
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
          "query": "site:reddit.com \"Airmate FS35150R\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Airmate%20FS35150R%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Airmate FS35150R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Airmate%20FS35150R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Airmate FS35150R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Airmate%20FS35150R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Airmate FS35150R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Airmate%20FS35150R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Airmate FS35150R\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Airmate%20FS35150R%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-mitsubishi-r12a-da",
    "category": "fan",
    "rank": 23,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Mitsubishi Electric",
    "model": "R12A-DA",
    "name": "12 吋 3D 擺頭 DC 兩用扇",
    "price": {
      "currency": "TWD",
      "amount": 10499,
      "converted": 10499,
      "confidence": "Yahoo 購物中心 2026-08-14 exact canonical model 頁公開售價，IV 象牙白／MR 褐紅皆可加入購物車",
      "basis": "retailer_current"
    },
    "image": "https://img.yec.tw/cl/api/res/1.2/B_q0Phl5t4Acg.FQem2uPA--/YXBwaWQ9eXR3bWFsbDtoPTYwMDtxPTEwMDt3PTYwMA--/https://img.yec.tw/fy/1510/item/p0713236680756-item-c826xf4x1000x1000-m.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=p0713236680756",
    "buyLabel": "Yahoo 購物中心",
    "installation": {
      "status": "not_stated",
      "note": "Yahoo 現售頁未列到府組裝；本品為立扇／循環扇，使用者需依說明書完成底座與立柱組裝。"
    },
    "specs": [
      "官方 canonical 型號 R12A-DA；IV 象牙白／MR 褐紅為顏色變體",
      "12 吋七片扇葉、DC 直流馬達、5 段風速",
      "3D 上下左右擺頭、最遠約 10m 集中送風",
      "強力運轉約 30dB；立扇／循環扇兩用",
      "尺寸：寬 37 x 深 37 x 高 58–102 cm；重量 5.8kg"
    ],
    "description": "白天當立扇，晚上把高度降到 58 公分，搭配冷氣當循環扇。這款 12 吋七葉扇有 5 段風速，能上下左右擺頭，最高可拉到 102 公分。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=p0713236680756"],
    "pros": [
      "3D 擺頭與可變高度可兼作循環扇",
      "官方強力運轉約 30dB，適合怕噪音空間",
      "Yahoo 台灣新品頁可選 IV／MR 顏色並直接購買"
    ],
    "cons": [
      "價格明顯高於一般 12 吋 DC 立扇",
      "只有 5 段風速，細緻度不如多段機種",
      "12 吋風量定位偏舒適循環，不適合追求大風量者"
    ],
    "bestFor": "重視安靜、外觀與 3D 循環，想讓一台風扇全年搭配冷暖氣使用的人。",
    "recommendation": "三菱電機日系電扇補強：canonical model 固定 R12A-DA，IV／MR 僅作顏色，不以顏色後綴重複列款。",
    "score": 86,
    "voltage": "110V／60Hz；台灣公司貨",
    "warranty": "三菱電機台灣公司貨；依原廠與 Yahoo 購物頁條款",
    "tags": [
      "12吋",
      "DC",
      "3D擺頭",
      "立扇循環扇兩用",
      "IV象牙白",
      "MR褐紅"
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
      "checkedAt": "2026-08-14",
      "note": "已查三菱電機台灣官方、Yahoo、甫佳與 exact-model 價格搜尋；PTT NT$8,500 候選為個人轉售且明確排除，本輪未找到可採用的具日期可信新品史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Mitsubishi Electric R12A-DA\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Mitsubishi%20Electric%20R12A-DA%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Mitsubishi Electric R12A-DA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Mitsubishi%20Electric%20R12A-DA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Mitsubishi Electric R12A-DA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Mitsubishi%20Electric%20R12A-DA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Mitsubishi Electric R12A-DA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Mitsubishi%20Electric%20R12A-DA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Mitsubishi Electric R12A-DA\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Mitsubishi%20Electric%20R12A-DA%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "fan-tatung-tf-l14d7t",
    "category": "fan",
    "rank": 24,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "TATUNG",
    "model": "TF-L14D7T",
    "name": "14 吋 7 葉片 DC 遙控立扇",
    "price": {
      "currency": "TWD",
      "amount": 2690,
      "converted": 2690,
      "confidence": "PChome 2026-11-12 exact-model 公開價；有正值 Price.Low 時優先於 Price.P",
      "basis": "retailer_current",
      "note": "2026-11-12 PChome 原 SKU 公開價 NT$2690，API Qty 20；個人券、點數、信用卡回饋及配送安裝費另計。"
    },
    "installation": {
      "status": "not_stated",
      "note": "通路頁為箱裝立扇商品價，未標示含到府組裝；消費者需依說明書自行組裝底座與扇葉護網。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABHZA900IH4WH/000001_1742354251.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMABHZ-A900IH4WH",
    "buyLabel": "PChome 24h exact-model 台灣公司貨新品",
    "specs": [
      "14 吋 7 葉片；DC 馬達",
      "24 段風速；水平自動擺頭、垂直手動調整",
      "最長 15 小時預約開機／關機",
      "尺寸：寬 38.5 x 深 35.4 x 高 90–105 cm",
      "淨重：3.5 kg；額定消耗功率 30W",
      "BSMI：R63999"
    ],
    "description": "覺得一檔太弱、二檔又太強，可以試試這台有 24 段風速的 14 吋七葉立扇。左右能自動擺頭，仰角用手調，開關機最長可預約 15 小時。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMABHZ-A900IH4WH"],
    "pros": [
      "24 段風速比同價位常見三至十二段更細",
      "30W DC 馬達適合長時間使用",
      "exact-model 台灣官方與即時有庫存新品通路可交叉核對"
    ],
    "cons": [
      "垂直角度需手動調整，不是完整 3D 自動擺頭",
      "通路未標示含組裝服務",
      "不同通路的配送費可能影響總價"
    ],
    "bestFor": "想在三千元內選台灣品牌、需要細緻風速與遙控定時的臥室或小客廳。",
    "recommendation": "台灣品牌入門推薦：不是以造型取勝，而是用 24 段 DC 風速、低功耗與較容易取得的在地售後補足比較帶。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2241,
      "currency": "TWD",
      "converted": 2241,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1251608527&cgp=2365",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 大同 TF-L14D7T 14 吋直流立扇",
      "evidenceSnippet": "momo 購物網 大同 TF-L14D7T 14 吋直流立扇（品號 14107614）。LBJ 價格歷史顯示，2025-06-22 的最低價為 NT$2,241。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "比對 14 吋單機，排除雙入組。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。momo 原頁存取受限，採 LBJ 同品號歷史，未確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TATUNG TF-L14D7T\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TATUNG%20TF-L14D7T%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TATUNG TF-L14D7T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TATUNG%20TF-L14D7T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TATUNG TF-L14D7T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TATUNG%20TF-L14D7T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TATUNG TF-L14D7T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TATUNG%20TF-L14D7T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TATUNG TF-L14D7T\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TATUNG%20TF-L14D7T%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 86,
    "voltage": "110V／60Hz 台灣公司貨；額定消耗功率 30W",
    "warranty": "TATUNG 台灣公司貨；PChome exact-model 新品頁標示原廠 1 年保固",
    "tags": [
      "14吋",
      "DC",
      "24段風速",
      "遙控",
      "台灣品牌"
    ],
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMABHZ-A900IH4WH",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
{
  "id": "fan-xiaomi-bplds12dm",
  "category": "fan",
  "brand": "Xiaomi",
  "model": "BPLDS12DM",
  "name": "米家智慧 DC 超薄電風扇 Pro（台灣公司貨）",
  "rank": 25,
  "budget": "value",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 2899,
    "converted": 2899,
    "basis": "retailer_current",
    "confidence": "2026-12-28 核對主商品版本、單件報價及供貨狀態",
    "note": "2026-12-28 PChome 小米官方旗艦館 BPLDS12DM 單件 NT$2,899，未扣個人券或回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "自行組裝隨附支柱、底座與M8螺栓；通路未明示免費到府組裝，需依手冊鎖緊、確認站穩並預留擺頭空間。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMABMHA900JY5XB/000001_1782359515.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMABMH-A900JY5XB",
  "buyLabel": "PChome｜台灣小米官方旗艦館",
  "specs": [
    "類型：DC直流桌立兩用電風扇；7片翼型扇葉，非主動冷氣",
    "風速／送風：米家App直吹100段、機身4段；8種自然風、左右90°擺頭，官方最大風量25m³/min/最遠14m為指定測試條件",
    "控制：機身觸控、磁吸藍牙遙控器、米家App；Wi-Fi IEEE802.11b/g/n 2.4GHz",
    "供電／功率：本體12V DC/15W，隨附18W供應器100–240V AC/50–60Hz/0.6A，線長1.8m",
    "行動供電：無內建電池；相容QC/PD行動電源需9V或12V且至少18W，低電壓/低功率可能限制功能或無法運作",
    "噪音：最低26.8dB(A)為最低檔測試，規格表噪音等級≤63dB(A)，不混成全速同值",
    "高度／收納：以支柱拆裝切換桌上/落地；非無段伸縮，扇頭厚8.7cm，隨附EPP收納盒",
    "尺寸：31 x 33.7 x 100 cm（官方原值310 x 337 x 1000mm，未標示軸序，不推定寬深高）",
    "重量：淨重3.3kg",
    "隨附配件：風扇頭、上/下支柱、基座與接頭、電源供應器、六角扳手、M8螺栓、磁吸遙控器（電池另購）、收納盒與手冊"
  ],
  "description": "租屋處收納空間少，拆下支柱就能把立扇改成桌扇，換季還有收納盒可裝。米家 App 可細調 100 段直吹風速，外接行動電源時要留意供電規格。",
  "descriptionSources": ["https://www.mi.com/tw/product/mijia-smart-standing-fan-pro-slim/specs/"],
  "pros": [
    "台灣官方明列本型供電、1年保固與本地維修",
    "薄型扇頭、可拆支柱與EPP盒便於季節收納",
    "App細調風速、磁吸遙控與相容Type-C外接電源較便利"
  ],
  "cons": [
    "無內建電池；行動電源需符合QC/PD、9V或12V及18W條件",
    "90°擺頭與兩段組裝高度有取捨，不能當大空間強風工業扇",
    "已見原始使用者對最大風量、搬動輕震及活動贈品的抱怨；未達跨兩站六人同問題門檻"
  ],
  "bestFor": "換季需要收納、想在桌上/地板兩用，並接受近距離自然風與外接行動電源條件的小宅或租屋族。",
  "recommendation": "收納導向補充款；優先確認風量與90°擺頭是否足夠，購前備妥合適供電，保留既有Philips等用途不同候選。",
  "releaseDate": "2026-05-05",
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
    "checkedAt": "2026-12-03",
    "note": "已查FindPrice、Feebee、PChome與Yahoo同型；2599酷澎與2899/2999均為當期報價，沒有可核過往日期與原交易條件。Yahoo2699同型已售完，海外韓國/香港額定版及附帶會員/點數條件不套台灣新品史低，不以現價建立史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-03",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"BPLDS12DM\" site:ptt.cc",
        "queryUrl": "https://www.google.com/search?q=%22BPLDS12DM%22%20site%3Aptt.cc"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"BPLDS12DM\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22BPLDS12DM%22%20site%3Amobile01.com"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"BPLDS12DM\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%22BPLDS12DM%22%20site%3Areddit.com"
      }
    ]
  },
  "score": 84,
  "voltage": "台灣官方BPLDS12DM本體12V DC/15W，隨附供應器100–240V AC、50/60Hz、0.6A；使用18W相容供應器，台灣110V/60Hz適用。無內建電池，行動電源須QC/PD、9V或12V、輸出≥18W。",
  "warranty": "台灣小米公司貨；官方電風扇售後政策明列米家智慧DC超薄電風扇Pro保固1年/維修，客服02-7725-5376。PChome本型明列1年原廠保固；遙控器/耗材與人為損壞依原廠條款。",
  "tags": [
    "收納推薦",
    "台灣公司貨",
    "Type-C供電",
    "桌立兩用",
    "DC直流",
    "米家App"
  ]
},
{
  "id": "fan-dyson-am15",
  "category": "fan",
  "brand": "Dyson",
  "model": "AM15",
  "name": "Hot+Cool HF1 智能涼暖風扇（銀白色）",
  "rank": 26,
  "budget": "premium",
  "specs": [
    "類型：無葉片涼暖風扇，陶瓷加熱，無空氣過濾功能",
    "風量：最高 214 L/s，可左右擺動並手動調整傾角",
    "控制：遙控器、MyDyson App 排程、睡眠模式，15 分鐘至 9 小時定時關機",
    "暖風：恆溫設定 12 至 32°C，附兒童鎖與傾倒斷電",
    "尺寸：原廠列 58.5 x 20.4 x 15.2 cm，底座直徑 20.4 cm",
    "重量：2.59 kg，電源線長 1.8 m"
  ],
  "description": "書房夏天用涼風，冬天可開陶瓷暖風，恆溫能設在 12 到 32°C。這款無葉片涼暖扇能用手機排程，沒有空氣過濾功能。",
  "descriptionSources": ["https://shop.dyson.tw/fans-and-heaters/fan-heaters/dyson-am15-hf1-hot-cool-fan-white-silver-586352-01"],
  "pros": [
    "一台兼顧涼風和恆溫暖房",
    "附遙控器，調整風向與定時不必拿手機"
  ],
  "cons": [
    "涼風靠空氣流動，無法像冷氣降低室溫",
    "沒有過濾空氣的功能，與 HP11 用途不同",
    "Yahoo 標示的機寬與官網尺寸不同，擺放至少要容納直徑 20.4 cm 的底座並預留擺動空間"
  ],
  "bestFor": "希望小房間減少換季收納，且不需要額外空氣清淨功能的人。",
  "recommendation": "只要夏天送風可先比較 AM12。常需在兩季之間切換、重視遙控與排程，可考慮 AM15。比價請確認銀白色新品和兩年保固。",
  "score": 85,
  "voltage": "台灣 110V／60Hz，Yahoo 標示涼風 30W、暖風 1200W。",
  "warranty": "台灣 Yahoo 自營列原廠保固 2 年，保固範圍為產品故障，請保留購買證明。",
  "tags": [
    "無葉片",
    "涼暖風扇",
    "智慧排程",
    "遙控器"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 15900,
    "converted": 15900,
    "basis": "retailer_current",
    "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
    "note": "2026-12-16 Yahoo購物中心同AM15公開價NT$15,900，未另扣個人券、點數與信用卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "獨立放置使用，通路未列到府安裝。如需額外施工或定位服務，費用另詢。"
  },
  "image": "https://img.yec.tw/zp/MerchandiseImages/f43b7fae6a-Gd-11843588.jpg",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11843588",
  "buyLabel": "Yahoo 自營｜AM15",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 9999,
    "currency": "TWD",
    "converted": 9999,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU3C-A900JNN3E",
    "sourceTitle": "Lowcast｜Dyson Hot+Cool HF1 AM15 銀白色 DMAU3C-A900JNN3E",
    "evidenceSnippet": "Lowcast 的 87 天紀錄最低 9,999 元，12 月 1 日起再見此價。12 月 15 日同貨號單件活動、PChome 庫存及 price-compass 東森逐日紀錄皆可核對。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-15",
    "note": "僅計同款台灣銀白色新品的公開報價，未計入福利品、領券與刷卡回饋。資料限可查期間。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-15",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com Dyson \"AM15\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20Dyson%20%22AM15%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Dyson \"AM15\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20Dyson%20%22AM15%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com Dyson \"AM15\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20Dyson%20%22AM15%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Dyson \"AM15\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20Dyson%20%22AM15%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11843588",
    "value": 5,
    "count": 1,
    "checkedAt": "2026-12-26"
  }
}
]);
})();
