(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("vacuum", [
  {
    "id": "vac-dyson-v12",
    "category": "vacuum",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "brand": "Dyson",
    "model": "V12 Detect Slim Fluffy SV46",
    "name": "輕量智能無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 19900,
      "converted": 19900,
      "confidence": "2026-12-22 預購價，交期待確認",
      "note": "萬家福銀灰 HEPA 版預購價 NT$19,900，採客訂交貨，配送日期由專人另行聯繫。未扣除結帳優惠。",
      "basis": "retailer_current",
      "preorder": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMAX001900JVQDR/000001_1775552057.jpg",
    "buyUrl": "https://online.uni-prosperity.com.tw/zh/dyson%E6%88%B4%E6%A3%AE/4110007400101.html",
    "buyLabel": "萬家福線上購物（預購）",
    "specs": [
      "輕量無線",
      "雷射顯塵",
      "HEPA 過濾",
      "多吸頭",
      "版本／套裝：銀灰HEPA版；Fluffy Optic主吸頭、防纏結毛髮螺旋吸頭、軟質除塵毛刷、延長軟管、隙縫吸頭、充電器與壁掛架；實際隨附配件以原廠出貨為準"
    ],
    "description": "淺色地板上的細灰很難看清，銀灰 HEPA 版附的光學吸頭會照出塵粒。清完地板還能換上防纏結螺旋吸頭，吸走布沙發上的長髮。",
    "descriptionSources": ["https://www.myfone.com.tw/mbuy/main.php?action=product_notice&key=detail&pid=3544145", "https://online.uni-prosperity.com.tw/zh/dyson%E6%88%B4%E6%A3%AE/4110007400101.html"],
    "pros": [
      "輕巧好拿",
      "顯塵很實用"
    ],
    "cons": [
      "目前通路採預購，交貨日期須另行確認",
      "集塵筒容量較小"
    ],
    "bestFor": "日常灰塵、毛髮、地板與床墊快速清潔。",
    "recommendation": "銀灰 HEPA 版適合常做局部清潔、重視輕量手感的人。萬家福這組為預購，先確認交期、無痕軟毛塵刷及伸縮軟管是否隨附。",
    "score": 93,
    "voltage": "110V 台灣公司貨",
    "warranty": "萬家福台灣商品頁標示銀灰 SV46 保固兩年，請留存購買憑證，實際範圍依保證書。",
    "tags": [
      "輕量",
      "顯塵",
      "乾吸"
    ],
    "releaseDate": "2024-04-10",
    "historicalLow": {
      "status": "found",
      "amount": 15900,
      "currency": "TWD",
      "converted": 15900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1272732921&cgp=17900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【dyson 戴森】V12 Detect Slim Fluffy SV46 強勁輕量智慧無線吸塵器 光學偵測(升級HEPA過濾)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【dyson 戴森】V12 Detect Slim Fluffy SV46 強勁輕量智慧無線吸塵器 光學偵測(升級HEPA過濾)」最低價為 NT$15,900，最低點日期 2026-03-28。",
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
          "query": "site:reddit.com \"Dyson V12 Detect Slim Fluffy SV46\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20V12%20Detect%20Slim%20Fluffy%20SV46%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson V12 Detect Slim Fluffy SV46\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20V12%20Detect%20Slim%20Fluffy%20SV46%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson V12 Detect Slim Fluffy SV46\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20V12%20Detect%20Slim%20Fluffy%20SV46%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson V12 Detect Slim Fluffy SV46\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20V12%20Detect%20Slim%20Fluffy%20SV46%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson V12 Detect Slim Fluffy SV46\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20V12%20Detect%20Slim%20Fluffy%20SV46%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vac-lg-a9x",
    "category": "vacuum",
    "rank": 2,
    "budget": "mid",
    "channel": "tw",
    "brand": "LG",
    "model": "CordZero A9X-AUTO",
    "name": "自動集塵無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 17111,
      "converted": 17111,
      "confidence": "2027-01-01 仍標示預購，保留原報價",
      "basis": "retailer_current",
      "note": "PChome 永夜灰 A9X-AUTO 預計 2027/01/15 出貨。保留先前 NT$17,111 參考價，實際交期和售價請向通路確認。",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMAX8KA900HLX9W/000001_1744871467.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAX8K-A900HLX9W",
    "buyLabel": "PChome（預購）",
    "specs": [
      "280W 吸力",
      "自動集塵",
      "LCD 螢幕",
      "除蟎吸頭"
    ],
    "description": "從客廳一路吸到臥室，換上除蟎吸頭就能順手清理床墊。機身螢幕方便查看運作狀態，吸完放回座上會自動集塵，少一次手動倒灰。",
    "descriptionSources": [
      "https://www.lg.com/tw/vacuum-cleaners/cordless-vacuums/a9x-auto/"
    ],
    "pros": [
      "自動集塵方便",
      "配件收納完整"
    ],
    "cons": [
      "基站占空間",
      "手持重量感比輕量機明顯"
    ],
    "bestFor": "過敏家庭、重視倒灰便利的人。",
    "recommendation": "若討厭倒灰，LG 的自動集塵比單純高吸力更有感。",
    "score": 90,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "自動集塵",
      "除蟎",
      "乾吸"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 15280,
      "currency": "TWD",
      "converted": 15280,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAX8K-A900HLX9W",
      "sourceTitle": "PChome｜LG CordZero A9X-AUTO 自動集塵無線吸塵器（永夜灰）",
      "evidenceSnippet": "2026-11-04，PChome DMAX8K-A900HLX9W 的 A9X-AUTO 永夜灰公開下單折扣價 NT$15,280。當日原頁商品資訊與同貨號 API 皆列此價，庫存 13 件，非預購。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "同一刊登的 Lowcast 96 天最低金額相符。折扣日期以原賣場及當日 API 紀錄為準，走勢圖的每日標價另計。未扣個人券、點數或刷卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG CordZero A9X-AUTO\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20CordZero%20A9X-AUTO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG CordZero A9X-AUTO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20CordZero%20A9X-AUTO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG CordZero A9X-AUTO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20CordZero%20A9X-AUTO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG CordZero A9X-AUTO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20CordZero%20A9X-AUTO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG CordZero A9X-AUTO\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20CordZero%20A9X-AUTO%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAX8K-A900HLX9W",
      "value": 4.9,
      "count": 76,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "vac-lg-a9k",
    "category": "vacuum",
    "rank": 3,
    "budget": "value",
    "channel": "tw",
    "brand": "LG",
    "model": "CordZero A9K-MOP3",
    "name": "寵物家庭濕拖無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 12900,
      "converted": 12900,
      "confidence": "2026-12-30 核對主商品型號、配色、配件、單件優惠及出貨",
      "note": "Yahoo 自營永夜灰 A9K-MOP3 單件 NT$12,900，已按 9 折計算。活動至 2027/03/31 23:59:59（台灣時間），此賣場刊登期限較早，至 2027/01/09 10:43:59。未扣點數或個人回饋，出貨日依結帳頁確認。",
      "basis": "retailer_current"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/FF5F0D6DCC-SP-21858348.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/LG%E6%A8%82%E9%87%91-CordZero-A9K-%E6%BF%95%E6%8B%96%E7%84%A1%E7%B7%9A%E5%90%B8%E5%A1%B5%E5%99%A8-%E6%B0%B8%E5%A4%9C%E7%81%B0-A9K-MOP3-11942940.html",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "無線吸塵",
      "濕拖吸頭",
      "寵物家庭",
      "多配件"
    ],
    "description": "貓砂盆四周散落砂粒，走道又常有腳印，可以先用無線吸塵器清掉乾燥碎屑，再換上濕拖吸頭擦地，省去另外拿拖把的工夫。",
    "descriptionSources": [
      "https://www.lg.com/tw/vacuum-cleaners/cordless-vacuums/a9k-mop3/"
    ],
    "pros": [
      "價格合理",
      "可吸可拖"
    ],
    "cons": [
      "無自動集塵",
      "濕拖不是洗地機等級"
    ],
    "bestFor": "小家庭、寵物毛與輕度濕拖。",
    "recommendation": "想要 LG 品牌但預算有限，A9K 系列比旗艦更實際。",
    "score": 86,
    "voltage": "110V 台灣公司貨",
    "warranty": "Yahoo 自營賣場標示原廠 1 年保固，範圍列新品瑕疵，請留存購買憑證並向 LG 確認電池與配件條款。",
    "tags": [
      "CP 值",
      "寵物",
      "濕拖"
    ],
    "releaseDate": "2020-11-27",
    "historicalLow": {
      "status": "found",
      "amount": 10790,
      "currency": "TWD",
      "converted": 10790,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1272634381&cgp=12740",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【LG 樂金】CordZero A9K+ 濕拖無線吸塵器 | 永夜灰｜A9K-MOP3",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【LG 樂金】CordZero A9K+ 濕拖無線吸塵器 | 永夜灰｜A9K-MOP3」最低價為 NT$10,790，最低點日期 2026-04-15。",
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
          "query": "site:reddit.com \"LG CordZero A9K-MOP3\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20CordZero%20A9K-MOP3%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG CordZero A9K-MOP3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20CordZero%20A9K-MOP3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG CordZero A9K-MOP3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20CordZero%20A9K-MOP3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG CordZero A9K-MOP3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20CordZero%20A9K-MOP3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG CordZero A9K-MOP3\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20CordZero%20A9K-MOP3%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "未列到府安裝，請預留收納立架及充電空間。"
    }
  },
  {
    "id": "vac-tineco-s7",
    "category": "vacuum",
    "rank": 4,
    "budget": "premium",
    "channel": "tw",
    "brand": "Tineco",
    "model": "Switch S7 Stretch",
    "name": "無線多工平躺速乾洗地吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 15999,
      "converted": 15999,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-25 PChome 24h 購物 NT$15,999。Tineco Switch S7 Stretch 一機五用版。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAXB5A900JFCJP/000001_1762402803.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAXB5-A900JFCJP",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "22000Pa",
      "平躺洗地",
      "85 度熱水洗",
      "5 分鐘速乾"
    ],
    "description": "低腳沙發底下也想用水洗，這款洗地吸塵器能平躺著推進去。收工後放回底座，可用熱水洗滾刷並選擇五分鐘速乾，方便每天使用。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAXB5-A900JFCJP"],
    "pros": [
      "洗地能力強",
      "自清潔便利"
    ],
    "cons": [
      "不適合取代輕量乾吸",
      "機身與基站較大"
    ],
    "bestFor": "硬地板、廚房、寵物腳印與濕污。",
    "recommendation": "若你痛點是拖地不是吸灰，Tineco 比 Dyson 類乾吸更對題。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依通路",
    "tags": [
      "洗地",
      "熱水洗",
      "寵物"
    ],
    "releaseDate": "2025",
    "historicalLow": {
      "status": "found",
      "amount": 14079,
      "currency": "TWD",
      "converted": 14079,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAXB5-A900JFCJP",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Tineco Switch S7 Stretch",
      "evidenceSnippet": "PChome DMAXB5-A900JFCJP 的 Tineco Switch S7 Stretch，Lowcast 共記錄 95 天，2026-12-12 的公開價為期間最低 NT$14,079。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限 22,000 Pa 一機五用版，排除蒸氣版。僅採追蹤期間公開價，未扣個人券、點數及刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Tineco Switch S7 Stretch\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Tineco%20Switch%20S7%20Stretch%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Tineco Switch S7 Stretch\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Tineco%20Switch%20S7%20Stretch%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Tineco Switch S7 Stretch\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Tineco%20Switch%20S7%20Stretch%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Tineco Switch S7 Stretch\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Tineco%20Switch%20S7%20Stretch%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Tineco Switch S7 Stretch\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Tineco%20Switch%20S7%20Stretch%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAXB5-A900JFCJP",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "vac-dyson-submarine",
    "category": "vacuum",
    "rank": 5,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dyson",
    "model": "V12s Detect Slim Submarine",
    "name": "乾濕全能洗地吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 22700,
      "converted": 22700,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 V12s Detect Slim Submarine 單件 NT$22,700。單件折 NT$200，活動至 2027/01/04 07:59:59（台灣時間）。SV46，贈品不折抵價格。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBF05A900GCL8W/000001_1780460543.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12162271",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "乾吸 + 濕拖",
      "Submarine 洗地頭",
      "顯塵",
      "雙主吸頭"
    ],
    "description": "想把看不見的細灰和廚房裡的黏腳油點分開處理，這組配有兩種主吸頭。光學顯塵吸頭用來乾吸，換上洗地滾筒就能擦洗硬地板。",
    "descriptionSources": [
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12162271"
    ],
    "pros": [
      "乾吸能力強",
      "一套配件完整"
    ],
    "cons": [
      "價格高",
      "洗地便利性不如專門洗地機"
    ],
    "bestFor": "已鎖定 Dyson 生態、想補濕拖功能。",
    "recommendation": "若乾吸仍是主需求，Submarine 比純洗地機更通用。",
    "score": 85,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "乾濕",
      "顯塵",
      "旗艦"
    ],
    "releaseDate": "2023-06-28",
    "historicalLow": {
      "status": "found",
      "amount": 19437,
      "currency": "TWD",
      "converted": 19437,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1272397485&cgp=20900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【dyson 戴森】V12s Detect Slim Submarine SV46 乾溼全能洗地吸塵器(雙主吸頭 全新升級版 洗地機)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【dyson 戴森】V12s Detect Slim Submarine SV46 乾溼全能洗地吸塵器(雙主吸頭 全新升級版 洗地機)」最低價為 NT$19,437，最低點日期 2026-07-02。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson V12s Detect Slim Submarine\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20V12s%20Detect%20Slim%20Submarine%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson V12s Detect Slim Submarine\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20V12s%20Detect%20Slim%20Submarine%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson V12s Detect Slim Submarine\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20V12s%20Detect%20Slim%20Submarine%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson V12s Detect Slim Submarine\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20V12s%20Detect%20Slim%20Submarine%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson V12s Detect Slim Submarine\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20V12s%20Detect%20Slim%20Submarine%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-extra-6-dmax00-1900i2dsh",
    "category": "vacuum",
    "rank": 6,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dyson",
    "model": "V12 Fluffy SV46",
    "name": "V12 Fluffy 智慧輕量吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 18900,
      "converted": 18900,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMAX001900I2DSH/000001_1780465775.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAX00-1900I2DSH",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "輕量無線",
      "智慧感測",
      "Fluffy 吸頭",
      "SV46"
    ],
    "description": "書桌周圍散落橡皮擦屑，或走廊累積棉絮時，拿起輕量無線機身就能就地清理。搭配 Fluffy 軟質滾筒吸頭，適合日常硬地板除塵。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11912410"],
    "pros": [
      "從手持到洗地機價差清楚",
      "可依重量與吸頭配置挑選"
    ],
    "cons": [
      "電池衰退與耗材需留意",
      "濕拖/洗地款維護時間較高"
    ],
    "bestFor": "重視毛髮、除螨、洗地或輕量日常清潔的人。",
    "recommendation": "同類推薦：補齊旗艦、洗地、除螨與入門無線吸塵器價格帶。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Dyson",
      "輕量",
      "無線"
    ],
    "releaseDate": "2024-04-10",
    "historicalLow": {
      "status": "found",
      "amount": 16044,
      "currency": "TWD",
      "converted": 16044,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1274420256&cgp=16382",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Dyson V12 Fluffy SV46 輕量智慧無線吸塵器 贈副廠架+自動摺疊傘",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / Dyson V12 Fluffy SV46 輕量智慧無線吸塵器 贈副廠架+自動摺疊傘」最低價為 NT$16,044，最低點日期 2026-06-18。",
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
          "query": "site:reddit.com \"Dyson V12 Fluffy SV46\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20V12%20Fluffy%20SV46%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson V12 Fluffy SV46\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20V12%20Fluffy%20SV46%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson V12 Fluffy SV46\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20V12%20Fluffy%20SV46%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson V12 Fluffy SV46\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20V12%20Fluffy%20SV46%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson V12 Fluffy SV46\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20V12%20Fluffy%20SV46%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-extra-7-dmax00-1900jra9w",
    "category": "vacuum",
    "rank": 7,
    "budget": "mid",
    "channel": "tw",
    "brand": "Dyson",
    "model": "V12s Origin Submarine SV49",
    "name": "V12s Origin Submarine 乾濕全能洗地吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 16888,
      "converted": 16888,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 16,888，購前請先確認供貨與實際金額。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMAX001900JRA9W/000001_1780465600.jpg",
    "buyUrl": "https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=11954009",
    "buyLabel": "momo購物（價格與供貨待確認）",
    "specs": [
      "乾濕全能",
      "Submarine 洗地",
      "雙主吸頭",
      "SV49"
    ],
    "description": "這組配有軟質碳纖維滾筒和洗地滾筒，早餐後可先吸掉吐司屑，再換洗地頭擦拭牛奶留下的痕跡。兩種工作各用專屬吸頭。",
    "descriptionSources": ["https://antingshop.tw/products/dyson-v12s-origin-submarine-sv49", "https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=11954009"],
    "pros": [
      "從手持到洗地機價差清楚",
      "可依重量與吸頭配置挑選"
    ],
    "cons": [
      "電池衰退與耗材需留意",
      "濕拖/洗地款維護時間較高"
    ],
    "bestFor": "重視毛髮、除螨、洗地或輕量日常清潔的人。",
    "recommendation": "同類推薦：補齊旗艦、洗地、除螨與入門無線吸塵器價格帶。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "洗地",
      "Dyson",
      "寵物"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 15888,
      "currency": "TWD",
      "converted": 15888,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=530872976&cgp=16900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Dyson SV49 V12s Origin Submarine 乾濕洗地吸塵器/洗地/除蟎機 三機一體 公司貨 2年保",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「蝦皮商城 - dyson戴森｜恆隆行官方旗艦館 / Dyson SV49 V12s Origin Submarine 乾濕洗地吸塵器/洗地/除蟎機 三機一體 公司貨 2年保」最低價為 NT$15,888，最低點日期 2026-04-29。",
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
          "query": "site:reddit.com \"Dyson V12s Origin Submarine SV49\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20V12s%20Origin%20Submarine%20SV49%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson V12s Origin Submarine SV49\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20V12s%20Origin%20Submarine%20SV49%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson V12s Origin Submarine SV49\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20V12s%20Origin%20Submarine%20SV49%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson V12s Origin Submarine SV49\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20V12s%20Origin%20Submarine%20SV49%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson V12s Origin Submarine SV49\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20V12s%20Origin%20Submarine%20SV49%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-extra-8-dmax00-a900hc7b6",
    "category": "vacuum",
    "rank": 8,
    "budget": "mid",
    "channel": "tw",
    "brand": "Dyson",
    "model": "V15 Detect Fluffy SV47",
    "name": "V15 Detect Fluffy 智慧無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 17900,
      "converted": 17900,
      "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-16 PChome 同V15 Detect Fluffy SV47公開價NT$17,900，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAX00A900HC7B6/000001_1782183523.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAX00-A900HC7B6",
    "buyLabel": "PChome",
    "specs": [
      "無線吸塵",
      "Detect 顯塵",
      "除螨",
      "SV47"
    ],
    "description": "日光照不到的牆邊容易漏吸，顯塵吸頭能照出貼在地板上的細灰。換床單時也可以拿來清理床墊表面的皮屑和灰塵，一機兼顧寢具與地面。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAX00-A900HC7B6"],
    "pros": [
      "從手持到洗地機價差清楚",
      "可依重量與吸頭配置挑選"
    ],
    "cons": [
      "電池衰退與耗材需留意",
      "濕拖/洗地款維護時間較高"
    ],
    "bestFor": "重視毛髮、除螨、洗地或輕量日常清潔的人。",
    "recommendation": "同類推薦：補齊旗艦、洗地、除螨與入門無線吸塵器價格帶。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "顯塵",
      "Dyson",
      "高吸力"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16688,
      "currency": "TWD",
      "converted": 16688,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAX00-A900HC7B6",
      "sourceTitle": "Dyson V15 Detect Fluffy SV47 原商品頁",
      "evidenceSnippet": "2026-12-12 原商品主標題：V15 Detect Fluffy SV47 智慧無線吸塵器(大容量0.77L/除螨機/寵物家庭/原廠公司貨)；PChome DMAX00-A900HC7B6 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 20；採公開價 NT$16,688。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-12",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson V15 Detect Fluffy SV47\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20V15%20Detect%20Fluffy%20SV47%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson V15 Detect Fluffy SV47\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20V15%20Detect%20Fluffy%20SV47%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson V15 Detect Fluffy SV47\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20V15%20Detect%20Fluffy%20SV47%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson V15 Detect Fluffy SV47\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20V15%20Detect%20Fluffy%20SV47%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson V15 Detect Fluffy SV47\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20V15%20Detect%20Fluffy%20SV47%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAX00-A900HC7B6",
      "value": 4.9,
      "count": 88,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "vacuum-extra-9-dmax00-a900hc5bz",
    "category": "vacuum",
    "rank": 9,
    "budget": "value",
    "channel": "tw",
    "brand": "Dyson",
    "model": "V8 Focus Mattress HH15",
    "name": "V8 Focus Mattress origin 強勁無線除塵螨機",
    "price": {
      "currency": "TWD",
      "amount": 6999,
      "converted": 6999,
      "confidence": "2026-12-18 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-18 PChome 同V8 Focus Mattress HH15公開價NT$6,999，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAX00A900HC5BZ/000001_1780458569.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAX00-A900HC5BZ",
    "buyLabel": "PChome",
    "specs": [
      "除塵螨",
      "手持無線",
      "床墊清潔",
      "HH15"
    ],
    "description": "換洗床單時想順便吸除床墊表面的塵蟎和皮屑，這台專用手持除蟎機不受電線長度限制，從床頭到床尾、枕頭和布沙發都方便清理。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAX00-A900HC5BZ"],
    "pros": [
      "從手持到洗地機價差清楚",
      "可依重量與吸頭配置挑選"
    ],
    "cons": [
      "電池衰退與耗材需留意",
      "濕拖/洗地款維護時間較高"
    ],
    "bestFor": "重視毛髮、除螨、洗地或輕量日常清潔的人。",
    "recommendation": "同類推薦：補齊旗艦、洗地、除螨與入門無線吸塵器價格帶。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "除螨",
      "手持",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4618,
      "currency": "TWD",
      "converted": 4618,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=554664694&cgp=4618",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Dyson V8 Focus Mattress HH15 除塵蟎手持吸塵器 神腦生活",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「蝦皮商城 - 神腦生活 Senaonline / Dyson V8 Focus Mattress HH15 除塵蟎手持吸塵器 神腦生活」最低價為 NT$4,618，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"Dyson V8 Focus Mattress HH15\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20V8%20Focus%20Mattress%20HH15%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson V8 Focus Mattress HH15\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20V8%20Focus%20Mattress%20HH15%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson V8 Focus Mattress HH15\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20V8%20Focus%20Mattress%20HH15%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson V8 Focus Mattress HH15\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20V8%20Focus%20Mattress%20HH15%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson V8 Focus Mattress HH15\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20V8%20Focus%20Mattress%20HH15%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAX00-A900HC5BZ",
      "value": 4.9,
      "count": 141,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "vacuum-extra-10-dmax8k-a900hlxaq",
    "category": "vacuum",
    "rank": 10,
    "budget": "premium",
    "channel": "tw",
    "brand": "LG",
    "model": "CordZero A9X-STEAM",
    "name": "CordZero A9X 蒸氣濕拖自動集塵無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 30900,
      "converted": 30900,
      "confidence": "2027-01-01 核對Yahoo 購物中心同款商品及購買選項",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 CordZero A9X-STEAM 單件 NT$30,900。翠亨家電雪霧白款，含蒸氣濕拖吸頭與自動集塵座，未扣回饋或優惠碼。"
    },
    "image": "https://img.yec.tw/cl/api/res/1.2/sOTC7L4Hk.bDVyUvIhRUCA--/YXBwaWQ9eXR3bWFsbDtoPTYwMDtxPTEwMDt3PTYwMA--/https://img.yec.tw/fy/99b4/item/p0713264596669-item-3910xf4x1000x1000-m.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=p0713264596669",
    "buyLabel": "Yahoo 購物中心",
    "specs": [
      "280W 吸力",
      "蒸氣濕拖",
      "自動集塵",
      "LCD 螢幕"
    ],
    "description": "廚房地板常有乾掉的油漬，先吸走乾燥碎屑，再換蒸氣濕拖吸頭擦洗適用的硬地板。用完放回集塵座就能清空塵盒，省去手動倒灰。",
    "descriptionSources": [
      "https://www.lg.com/tw/vacuum-cleaners/cordless-vacuums/a9x-steam/lgsubscribe-buy/",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=p0713264596669"
    ],
    "pros": [
      "從手持到洗地機價差清楚",
      "可依重量與吸頭配置挑選"
    ],
    "cons": [
      "電池衰退與耗材需留意",
      "濕拖/洗地款維護時間較高"
    ],
    "bestFor": "重視毛髮、除螨、洗地或輕量日常清潔的人。",
    "recommendation": "同類推薦：補齊旗艦、洗地、除螨與入門無線吸塵器價格帶。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 購物中心翠亨家電標示保固 1 年，範圍依購買憑證與供應商條款。",
    "tags": [
      "自動集塵",
      "蒸氣",
      "LG"
    ],
    "releaseDate": "2024-06-11",
    "historicalLow": {
      "status": "found",
      "amount": 23000,
      "currency": "TWD",
      "converted": 23000,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAX8K-A900HLXAQ",
      "sourceTitle": "Lowcast 比價趨勢｜PChome LG CordZero A9X-STEAM 雪霧白蒸氣濕拖吸塵器",
      "evidenceSnippet": "PChome DMAX8K-A900HLXAQ 的LG CordZero A9X-STEAM 雪霧白蒸氣濕拖吸塵器，Lowcast 共記錄 89 天，2026-11-13 的價格為期間最低 NT$23,000。當日同品號 API 公開價相同，庫存 18 件。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限蒸氣濕拖集塵版，排除 A9X-AUTO 與拆封機。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG CordZero A9X-STEAM\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20CordZero%20A9X-STEAM%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG CordZero A9X-STEAM\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20CordZero%20A9X-STEAM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG CordZero A9X-STEAM\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20CordZero%20A9X-STEAM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG CordZero A9X-STEAM\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20CordZero%20A9X-STEAM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG CordZero A9X-STEAM\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20CordZero%20A9X-STEAM%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-extra-11-dmbm2z-a900iukmi",
    "category": "vacuum",
    "rank": 11,
    "budget": "value",
    "channel": "tw",
    "brand": "LG",
    "model": "CordZero A9 Air A7-LITE",
    "name": "CordZero A9 Air 快清式無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 7381,
      "converted": 7381,
      "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
      "note": "Yahoo 購物中心自營，CordZero A9 Air A7-LITE 單件公開價 NT$7,381。滿1件享95折，活動至 2027-03-31T23:59:59+08:00。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM2ZA900IUKMI/000001_1768459978.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11970968",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "無線吸塵",
      "輕量",
      "快清式",
      "A7-LITE"
    ],
    "description": "早上梳完頭、晚上吃完宵夜，都可以隨手拿起輕量無線吸塵器，清掉梳妝台前的落髮和餐椅下的碎屑，換房間時不用重新找插座。",
    "descriptionSources": ["https://www.lg.com/tw/vacuum-cleaners/cordless-vacuums/a7-lite/"],
    "pros": [
      "從手持到洗地機價差清楚",
      "可依重量與吸頭配置挑選"
    ],
    "cons": [
      "電池衰退與耗材需留意",
      "濕拖/洗地款維護時間較高"
    ],
    "bestFor": "重視毛髮、除螨、洗地或輕量日常清潔的人。",
    "recommendation": "同類推薦：補齊旗艦、洗地、除螨與入門無線吸塵器價格帶。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場標示 2 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "LG",
      "輕量",
      "低價"
    ],
    "releaseDate": "2024-06-11",
    "historicalLow": {
      "status": "found",
      "amount": 7381,
      "currency": "TWD",
      "converted": 7381,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11970968",
      "sourceTitle": "LG CordZero A9 Air A7-LITE 原商品頁",
      "evidenceSnippet": "2026-12-16 原商品主標題：LG 樂金 CordZero A9 Air 快清式無線吸塵器 A7-LITE；PChome 原商品無可用下單按鈕。Yahoo 自營 11970968 原頁已確認同型號新品、單件售價、庫存及可購買狀態。Yahoo 購物中心自營，CordZero A9 Air A7-LITE 單件公開價 NT$7,381。滿1件享95折，活動至 2027-03-31T23:59:59+08:00。未另扣個人券、點數或信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-16",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG CordZero A9 Air A7-LITE\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20CordZero%20A9%20Air%20A7-LITE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG CordZero A9 Air A7-LITE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20CordZero%20A9%20Air%20A7-LITE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG CordZero A9 Air A7-LITE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20CordZero%20A9%20Air%20A7-LITE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG CordZero A9 Air A7-LITE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20CordZero%20A9%20Air%20A7-LITE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG CordZero A9 Air A7-LITE\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20CordZero%20A9%20Air%20A7-LITE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-lg-a7-litemop",
    "category": "vacuum",
    "brand": "LG",
    "model": "A7-LITEMOP",
    "name": "CordZero A9 Air 濕拖無線吸塵器｜雲朵白",
    "rank": 12,
    "budget": "value",
    "channel": "tw",
    "topPick": false,
    "price": {
      "currency": "TWD",
      "amount": 6111,
      "converted": 6111,
      "basis": "retailer_current",
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 6,111，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "單機含收納立架，未明示到府安裝；擺位、充電插座與組裝依說明書。"
    },
    "image": "https://i3.momoshop.com.tw/1794985107/goodsimg/0009/861/645/9861645_O_m.webp",
    "buyUrl": "https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=9861645",
    "buyLabel": "momo（A7-LITEMOP 雲朵白）（價格與供貨待確認）",
    "specs": [
      "類型：無線棒式／手持乾吸＋雙旋濕拖；不可吸入液體",
      "吸力：官方最大150W；標準／強／超強三段",
      "集塵盒：0.25L；五道過濾與可水洗三效濾網",
      "續航：一般模式無吸頭40分鐘／含電動吸頭30分鐘；強力無吸頭7分鐘／含電動吸頭6分鐘",
      "電池：可拆式鋰電池1顆；充電240分鐘",
      "配件：強勁輕薄地板吸頭、智慧雙旋濕拖吸頭、二合一毛刷、縫隙吸頭、抹布墊2片、收納立架",
      "尺寸：寬 25.1 x 深 24.2 x 高 102.6 cm",
      "重量：含電池主機1.1kg；含管與乾式地板吸頭1.97kg；濕拖組裝重未標示",
      "供電：momo exact型號規格明示110V／60Hz",
      "特色：非智慧變頻馬達；無ThinQ／Wi-Fi、無集塵壓縮、無伸縮管",
      "相容性：A7-LITEMOP特殊型號，吸頭／配件依原廠相容表確認"
    ],
    "description": "雲朵白這款可以拆成手持機吸沙發縫，再換雙旋濕拖吸頭擦地。若打翻一整杯水，記得先把積水擦掉，吸塵器本身只能乾吸。",
    "descriptionSources": ["https://www.lg.com/tw/vacuum-cleaners/cordless-vacuums/a7-litemop/"],
    "pros": [
      "含電池主機1.1kg，乾式組合1.97kg，適合頻繁拿取",
      "雙旋濕拖吸頭可選單獨濕拖或吸塵加濕拖",
      "台灣110V／60Hz與官方維修、替換濾網相容資料可核對"
    ],
    "cons": [
      "濕拖頭不可吸液體，不是污水回收洗地機",
      "0.25L集塵盒較小，無集塵壓縮或自動清空",
      "非變頻馬達，無ThinQ／Wi-Fi；MOP與LITE配件配置不可混用",
      "momo保固摘要寫2年，但詳細規格與官方政策為全機／馬達1年、電池2年"
    ],
    "bestFor": "希望輕量乾吸、偶爾雙旋濕拖，且願意自行清洗拖布與濾網的小宅家庭。",
    "recommendation": "輕量吸拖參考：用6111元限時單件公開價比較，確認截止日與不可吸液體限制；沒有把A7-LITE或generic A9 Air的日期、史低與負評搬到MOP版。",
    "score": 81,
    "voltage": "110V／60Hz（momo9861645 A7-LITEMOP原商品規格）；可拆電池式無線使用",
    "warranty": "LG台灣官方非變頻A7-LITEMOP：全機1年、一般馬達1年、電池2年；依保證書，momo摘要2年不代表全機2年",
    "tags": [
      "LG",
      "輕量",
      "雙旋濕拖",
      "台灣公司貨"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6111,
      "currency": "TWD",
      "converted": 6111,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1265574756&cgp=6112",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 LG A7-LITEMOP 雲朵白乾吸濕拖無線吸塵器",
      "evidenceSnippet": "momo 購物網 LG A7-LITEMOP 雲朵白乾吸濕拖無線吸塵器（品號 9861645）。LBJ 價格歷史顯示，2026-10-22 的最低價為 NT$6,111。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "同一 momo 品號，Lowcast 於 2026-11-22 也有同額紀錄。排除沒有濕拖頭的 A7-LITE。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。採 momo 同品號價格歷史，未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-11-04",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"A7-LITEMOP\" 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22A7-LITEMOP%22%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"A7-LITEMOP\" 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22A7-LITEMOP%22%20%E6%95%85%E9%9A%9C"
        }
      ]
    }
  },
  {
    "id": "vacuum-extra-13-dsbe1a-a900jj4lu",
    "category": "vacuum",
    "rank": 13,
    "budget": "value",
    "channel": "tw",
    "brand": "Siroca",
    "model": "SV-SP3710",
    "name": "超輕量無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 3280,
      "converted": 3280,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-25 PChome 24h 購物 NT$3,280。Siroca SV-SP3710 直立手持兩用機。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBE1AA900JJ4LU/000001_1765270758.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBE1A-A900JJ4LU",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "超輕量",
      "無線吸塵",
      "小空間",
      "入門價位"
    ],
    "description": "套房裡床邊和書桌的距離很近，輕巧的無線機身方便繞過椅腳，隨手吸走拖鞋帶進來的細砂，打掃時也不用把充電線拉過走道。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DSBE1A-A900JJ4LU"],
    "pros": [
      "從手持到洗地機價差清楚",
      "可依重量與吸頭配置挑選"
    ],
    "cons": [
      "電池衰退與耗材需留意",
      "濕拖/洗地款維護時間較高"
    ],
    "bestFor": "重視毛髮、除螨、洗地或輕量日常清潔的人。",
    "recommendation": "同類推薦：補齊旗艦、洗地、除螨與入門無線吸塵器價格帶。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "輕量",
      "低價",
      "小宅"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2781,
      "currency": "TWD",
      "converted": 2781,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1258565140&cgp=2841",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 siroca SV-SP3710 超輕量無線吸塵器",
      "evidenceSnippet": "Yahoo 購物中心 siroca SV-SP3710 超輕量無線吸塵器（品號 11742436）。LBJ 價格歷史顯示，2026-06-18 的最低價為 NT$2,781。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-19",
      "note": "僅計同型號整機，排除單獨濾網或吸頭。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Siroca SV-SP3710\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Siroca%20SV-SP3710%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Siroca SV-SP3710\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Siroca%20SV-SP3710%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Siroca SV-SP3710\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Siroca%20SV-SP3710%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Siroca SV-SP3710\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Siroca%20SV-SP3710%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Siroca SV-SP3710\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Siroca%20SV-SP3710%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-extra-14-dsbe1a-a900j8h81",
    "category": "vacuum",
    "rank": 14,
    "budget": "value",
    "channel": "tw",
    "brand": "Plus Minus Zero",
    "model": "XJC-Y011",
    "name": "正負零 XJC-Y011 無線手持吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 4990,
      "converted": 4990,
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "正負零官網白色 XJC-Y011 單機 NT$4,990，可選數量。粉色款缺貨，先前 12 月優惠已結束。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBE1AA900J8H81/000001_1757576197.jpg",
    "buyUrl": "https://plusminuszero.com.tw/shop-d.php?Key=1&W=Index",
    "buyLabel": "正負零台灣官方（白色可購）",
    "specs": [
      "無線手持",
      "輕量",
      "簡約設計",
      "入門價格"
    ],
    "description": "喜歡把清潔工具放在伸手可及的地方，這台線條簡潔的無線吸塵器可單手操作。兩種充電方式讓書房或玄關都能按插座位置安排收納。",
    "descriptionSources": [
      "https://plusminuszero.com.tw/shop-d.php?Key=1&W=Index"
    ],
    "pros": [
      "從手持到洗地機價差清楚",
      "可依重量與吸頭配置挑選"
    ],
    "cons": [
      "電池衰退與耗材需留意",
      "濕拖/洗地款維護時間較高"
    ],
    "bestFor": "重視毛髮、除螨、洗地或輕量日常清潔的人。",
    "recommendation": "同類推薦：補齊旗艦、洗地、除螨與入門無線吸塵器價格帶。",
    "score": 79,
    "voltage": "110V 台灣通路",
    "warranty": "請向正負零台灣確認主機、電池的保固年限及耗材除外條款。",
    "tags": [
      "低價",
      "手持",
      "設計"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2511,
      "currency": "TWD",
      "converted": 2511,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1265953165&cgp=3280",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 正負零 XJC-Y011 無線吸塵器",
      "evidenceSnippet": "momo 購物網 正負零 XJC-Y011 無線吸塵器（品號 14743780）。LBJ 價格歷史顯示，2026-12-12 的最低價為 NT$2,511。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "採 momo 官方直營單機，不計備用電池與替換濾網。Lowcast 亦記錄同品號當日價格。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。採 momo 同品號價格歷史，未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Plus Minus Zero XJC-Y011\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Plus%20Minus%20Zero%20XJC-Y011%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Plus Minus Zero XJC-Y011\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Plus%20Minus%20Zero%20XJC-Y011%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Plus Minus Zero XJC-Y011\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Plus%20Minus%20Zero%20XJC-Y011%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Plus Minus Zero XJC-Y011\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Plus%20Minus%20Zero%20XJC-Y011%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Plus Minus Zero XJC-Y011\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Plus%20Minus%20Zero%20XJC-Y011%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-extra-15-dsbe1a-a900ha30v",
    "category": "vacuum",
    "rank": 15,
    "budget": "value",
    "channel": "tw",
    "brand": "HERAN",
    "model": "HVC-35SC050",
    "name": "旗艦吸力智能感應高效率吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 3490,
      "converted": 3490,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DSBE1AA900HA30V/000001_1709535798.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAX3T-A900GYQP6",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "智能感應",
      "高效率吸塵",
      "無線",
      "入門價位"
    ],
    "description": "想從樓下拿到樓上吸樓梯踏面，這款手持吸塵器機體約重 1.5 公斤，搭配智慧感應和無線設計，沿途清理轉角的砂塵也不用接延長線。",
    "descriptionSources": ["https://pxbox.es.pxmart.com.tw/product/192328"],
    "pros": [
      "從手持到洗地機價差清楚",
      "可依重量與吸頭配置挑選"
    ],
    "cons": [
      "電池衰退與耗材需留意",
      "濕拖/洗地款維護時間較高"
    ],
    "bestFor": "重視毛髮、除螨、洗地或輕量日常清潔的人。",
    "recommendation": "同類推薦：補齊旗艦、洗地、除螨與入門無線吸塵器價格帶。",
    "score": 78,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "HERAN",
      "低價",
      "家用"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3490,
      "currency": "TWD",
      "converted": 3490,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAX3T-A900GYQP6",
      "sourceTitle": "PChome 商品頁：【HERAN 禾聯】旗艦吸力 智能感應高效率吸塵器 (HVC-35SC050) / 【HERAN 禾聯】旗艦吸力 智能感應高效率吸塵器 (HVC-35SC050)",
      "evidenceSnippet": "PChome 原始商品頁／API 於 2026-07-11 顯示同型號新品公開價 3490 TWD，低於既有可驗證史低。",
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
          "query": "site:reddit.com \"HERAN HVC-35SC050\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HERAN%20HVC-35SC050%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HERAN HVC-35SC050\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HERAN%20HVC-35SC050%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HERAN HVC-35SC050\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HERAN%20HVC-35SC050%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HERAN HVC-35SC050\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HERAN%20HVC-35SC050%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HERAN HVC-35SC050\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HERAN%20HVC-35SC050%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-extra-16-dmaxb5a900jp6tz",
    "category": "vacuum",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "brand": "Tineco",
    "model": "S7 Stretch Steam",
    "name": "蒸氣旗艦洗地機",
    "price": {
      "currency": "TWD",
      "amount": 13999,
      "converted": 13999,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome S7 Stretch Steam 品號公開報價 NT$13,999。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAXB5A900JP6TZ/000001_1770084365.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAXB5-A900JP6TZ",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "160度蒸氣",
      "80min 續航",
      "5分鐘速烘",
      "洗地機"
    ],
    "description": "餐廳磁磚上的醬汁已經乾硬，可以用蒸氣協助軟化，再推動滾刷洗掉痕跡。清完地板還能啟動五分鐘速烘，讓滾刷少一些潮濕時間。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMAXB5-A900JP6TZ"
    ],
    "pros": [
      "硬污與地板清潔能力強",
      "自清潔與速烘完整"
    ],
    "cons": [
      "比一般吸塵器重",
      "主要適合硬地板"
    ],
    "bestFor": "想依照吸塵、洗地、自動集塵與輕量需求比較的人。",
    "recommendation": "補充推薦：蒸氣旗艦洗地機 的優勢在硬污與地板清潔能力強，但仍建議把比一般吸塵器重納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "洗地機",
      "蒸氣",
      "旗艦"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 13199,
      "currency": "TWD",
      "converted": 13199,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAXB5-A900JP6TZ",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Tineco S7 Stretch Steam",
      "evidenceSnippet": "PChome DMAXB5-A900JP6TZ 的 Tineco S7 Stretch Steam，Lowcast 共記錄 90 天，2026-12-12 的公開價為期間最低 NT$13,199。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限 160 度蒸氣洗地機，排除 Switch 組合。僅採追蹤期間公開價，未扣個人券、點數及刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Tineco S7 Stretch Steam\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Tineco%20S7%20Stretch%20Steam%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Tineco S7 Stretch Steam\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Tineco%20S7%20Stretch%20Steam%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Tineco S7 Stretch Steam\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Tineco%20S7%20Stretch%20Steam%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Tineco S7 Stretch Steam\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Tineco%20S7%20Stretch%20Steam%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Tineco S7 Stretch Steam\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Tineco%20S7%20Stretch%20Steam%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAXB5-A900JP6TZ",
      "value": 5,
      "count": 5,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "vacuum-extra-17-dmax00a900jpj7h",
    "category": "vacuum",
    "rank": 17,
    "budget": "mid",
    "channel": "tw",
    "brand": "Dyson",
    "model": "SV50",
    "name": "PencilVac Fluffycones 筆型吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 19900,
      "converted": 19900,
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "note": "2026-12-24 PChome 單件 NT$19,900。PencilVac Fluffycones 黑色單機，排除雙電池方案與整新品。未扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAX00A900JPJ7H/000001_1777291832.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAX00-A900JB7FR",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "筆型",
      "Fluffycones",
      "輕量",
      "無線"
    ],
    "description": "筆型無線機身適合在狹窄走道、床邊和餐椅之間來回移動。錐形滾筒吸頭能處理硬地板上的頭髮，長髮家庭每天局部清掃也方便。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAX00-A900JB7FR"],
    "pros": [
      "極輕巧、日常隨手吸很方便",
      "Dyson 售後與耗材成熟"
    ],
    "cons": [
      "集塵容量較小",
      "不適合一次清大坪數"
    ],
    "bestFor": "想依照吸塵、洗地、自動集塵與輕量需求比較的人。",
    "recommendation": "補充推薦：PencilVac Fluffycones 筆型吸塵器 的優勢在極輕巧、日常隨手吸很方便，但仍建議把集塵容量較小納入取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "台灣公司貨，PChome 商品頁列兩年保固。",
    "tags": [
      "Dyson",
      "輕量",
      "筆型"
    ],
    "releaseDate": "2025",
    "historicalLow": {
      "status": "found",
      "amount": 19900,
      "currency": "TWD",
      "converted": 19900,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAX00-A900JB7FR",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Dyson PencilVac Fluffycones SV50 黑色筆型吸塵器",
      "evidenceSnippet": "PChome DMAX00-A900JB7FR 的Dyson PencilVac Fluffycones SV50 黑色筆型吸塵器，Lowcast 共記錄 96 天，2026-12-23 的價格為期間最低 NT$19,900。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限黑色單機，不採耗材或雙電池組。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson SV50\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20SV50%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson SV50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20SV50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson SV50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20SV50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson SV50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20SV50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson SV50\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20SV50%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAX00-A900JB7FR",
      "value": 5,
      "count": 80,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "vacuum-extra-18-dmaxb5a900jcn6g",
    "category": "vacuum",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "brand": "Tineco",
    "model": "S9 Artist Pro",
    "name": "AI 美型長續航平躺速乾洗地機",
    "price": {
      "currency": "TWD",
      "amount": 11999,
      "converted": 11999,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome S9 Artist Pro 品號公開報價 NT$11,999。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAXB5A900JCN6G/000001_1760586651.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAXB5-A900JCN6G",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "22000Pa",
      "AI 助航",
      "平躺",
      "5分鐘速乾"
    ],
    "description": "餐椅多、轉彎頻繁的空間，全向助力能協助推拉洗地機。遇到低矮家具還能把機身放平伸入底下，清完後可用熱水洗刷並快速烘乾。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMAXB5-A900JCN6G"
    ],
    "pros": [
      "規格高、平躺清潔方便",
      "外型與自清潔完整"
    ],
    "cons": [
      "價格高",
      "水箱維護比吸塵器麻煩"
    ],
    "bestFor": "想依照吸塵、洗地、自動集塵與輕量需求比較的人。",
    "recommendation": "補充推薦：AI 美型長續航平躺速乾洗地機 的優勢在規格高、平躺清潔方便，但仍建議把價格高納入取捨。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "洗地機",
      "AI",
      "平躺"
    ],
    "releaseDate": "2025-07-17",
    "historicalLow": {
      "status": "found",
      "amount": 11999,
      "currency": "TWD",
      "converted": 11999,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAXB5-A900JCN6G",
      "sourceTitle": "Lowcast｜PChome Tineco 添可 AI 平躺洗地機 S9 Artist Pro",
      "evidenceSnippet": "Lowcast 記錄 102 天，S9 Artist Pro 於 2027-01-01 的低點為 NT$11,999。同日 PChome DMAXB5-A900JCN6G 也報此價，庫存 2 件，無預購日期。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2027-01-02",
      "note": "核對 22,000 Pa、AI 全向助航與五分鐘速乾的 Pro 版本，排除其他 S9。未扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Tineco S9 Artist Pro\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Tineco%20S9%20Artist%20Pro%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Tineco S9 Artist Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Tineco%20S9%20Artist%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Tineco S9 Artist Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Tineco%20S9%20Artist%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Tineco S9 Artist Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Tineco%20S9%20Artist%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Tineco S9 Artist Pro\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Tineco%20S9%20Artist%20Pro%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAXB5-A900JCN6G",
      "value": 5,
      "count": 19,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "vacuum-extra-19-dmax0za900higmz",
    "category": "vacuum",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "MC-KC1W",
    "name": "One Box 自動集塵吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 9595,
      "converted": 9595,
      "confidence": "2026-12-20 核對原商品主區公開價與供貨條件",
      "note": "2026-12-20 Yahoo 購物中心自營 MC-KC1W 單件 NT$9,595，未扣點數或信用卡回饋。公開活動至2027-03-31T23:59:59+08:00。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAX0ZA900HIGMZ/000001_1716798929.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11096187",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "自動集塵",
      "無線",
      "One Box",
      "Panasonic"
    ],
    "description": "吸完一輪灰塵常忘了倒集塵盒，這台無線吸塵器放回 One Box 就能自動收集灰塵。平常把機身和集塵座放在一起，拿取收納都方便。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/house/vacuum-cleaner/mc-kc1w.html"],
    "pros": [
      "自動集塵降低倒塵頻率",
      "日系品牌售後穩"
    ],
    "cons": [
      "主機與集塵座占空間",
      "價格高於一般手持吸塵器"
    ],
    "bestFor": "想依照吸塵、洗地、自動集塵與輕量需求比較的人。",
    "recommendation": "補充推薦：One Box 自動集塵吸塵器 的優勢在自動集塵降低倒塵頻率，但仍建議把主機與集塵座占空間納入取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "自動集塵",
      "Panasonic",
      "無線"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8988,
      "currency": "TWD",
      "converted": 8988,
      "sourceUrl": "https://www.momoshop.com.tw/TP/TP0005634/goodsDetail/TP00056340005189",
      "sourceTitle": "momo購物 商品頁：【Panasonic 國際牌】MC-KC1W 自動集塵One Box吸塵器",
      "evidenceSnippet": "momo購物 原始商品頁／API 於 2026-07-11 顯示同型號新品公開價 8988 TWD，低於既有可驗證史低。",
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
          "query": "site:reddit.com \"Panasonic MC-KC1W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20MC-KC1W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic MC-KC1W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20MC-KC1W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic MC-KC1W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20MC-KC1W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic MC-KC1W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20MC-KC1W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic MC-KC1W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20MC-KC1W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-extra-20-dmax0za900k4iqz",
    "category": "vacuum",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "MC-SBR70",
    "name": "微塵感知極淨光無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 11815,
      "converted": 11815,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心自營 MC-SBR70-K 單件 NT$11,815。微塵感知極淨光吸塵器，含雙電池。活動至2027-03-31T23:59:59+08:00。未扣個人券、點數及信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAX0ZA900K4IQZ/000001_1781668428.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12115271",
    "buyLabel": "Yahoo 購物中心",
    "specs": [
      "無線直立/手持",
      "微塵感知",
      "極淨光",
      "Panasonic"
    ],
    "description": "家人總覺得地板看起來很乾淨，極淨光搭配微塵感知能幫忙找出漏掉的細灰。附兩顆電池，大掃除時可輪替使用，減少中途等充電。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/house/vacuum-cleaner/mc-sbr70.html"],
    "pros": [
      "偵測灰塵讓清潔更有感",
      "品牌維修較安心"
    ],
    "cons": [
      "沒有自動集塵",
      "同價位需比較 Dyson/LG"
    ],
    "bestFor": "想依照吸塵、洗地、自動集塵與輕量需求比較的人。",
    "recommendation": "補充推薦：微塵感知極淨光無線吸塵器 的優勢在偵測灰塵讓清潔更有感，但仍建議把沒有自動集塵納入取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 購物中心標示原廠保固 1 年，範圍依保證書及賣場說明。",
    "tags": [
      "微塵感知",
      "無線",
      "Panasonic"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10769,
      "currency": "TWD",
      "converted": 10769,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1295402828&cgp=11054",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Panasonic MC-SBR70-K 極淨光吸塵器",
      "evidenceSnippet": "momo 購物網 Panasonic MC-SBR70-K 極淨光吸塵器（品號 15318467）。LBJ 價格歷史顯示，2026-12-13 的最低價為 NT$10,769。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "比對 Yahoo 與 momo 同為黑色雙電池版本，排除配件。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。採 momo 同品號價格歷史，未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic MC-SBR70\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20MC-SBR70%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic MC-SBR70\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20MC-SBR70%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic MC-SBR70\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20MC-SBR70%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic MC-SBR70\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20MC-SBR70%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic MC-SBR70\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20MC-SBR70%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-costco-electrolux-wq71-2bswf",
    "category": "vacuum",
    "rank": 21,
    "budget": "mid",
    "channel": "tw",
    "brand": "Electrolux",
    "model": "WQ71-2BSWF",
    "name": "無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 6999,
      "converted": 6999,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-25 Costco 好市多 NT$6,999。好市多商品編號 153289，網頁公開含運價，購買須符合會員資格。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h52/h5d/351316137377822.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Small-Appliances/Vacuums-Floor-Care/Electrolux-Cordless-Vacuum-Cleaner-WQ71-2BSWF/p/153289",
    "buyLabel": "Costco 好市多",
    "specs": [
      "無線吸塵器",
      "直立／手持使用",
      "Power Pro 拋光滾刷",
      "冰雪白，110V"
    ],
    "description": "冰雪白機身可以直立推著清理走道，拋光滾刷適合硬質地面。看到沙發坐墊間有零食碎屑時，拆下手持機就能接著吸，不必搬整台上去。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/Small-Appliances/Vacuums-Floor-Care/Electrolux-Cordless-Vacuum-Cleaner-WQ71-2BSWF/p/153289"],
    "pros": [
      "可依清潔位置切換手持模式",
      "附 Power Pro 拋光滾刷"
    ],
    "cons": [
      "續航與吸力需依實際模式取捨",
      "不一定適合大量濕污或粗重清潔"
    ],
    "bestFor": "一般家庭日常地板、毛髮與局部清潔。",
    "recommendation": "如果需要同時清理地板和家具縫隙，可比較這款的手持操作和續航時間。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "好市多台灣同型號列保固 2 年，範圍依品牌保固條款。",
    "tags": [
      "無線",
      "中階",
      "手持"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5299,
      "currency": "TWD",
      "converted": 5299,
      "sourceUrl": "https://bijia.tw/p/f9246d06-dc8e-4f3b-888f-38bef5034e71",
      "sourceTitle": "price-compass 比價｜Costco 伊萊克斯 WQ71-2BSWF",
      "evidenceSnippet": "Costco 商品 153289，price-compass 記錄 2026-11-22 為 NT$5,299，隔日回到 NT$6,999。熱門連鎖比價同一品號在 2026-10-02 至 12-26 的 73 天紀錄最低也為 NT$5,299。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限 Costco 線上會員公開單件報價，不採聯名卡、黑鑽回饋或門市限定價。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Electrolux WQ71-2BSWF\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Electrolux%20WQ71-2BSWF%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Electrolux WQ71-2BSWF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Electrolux%20WQ71-2BSWF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Electrolux WQ71-2BSWF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Electrolux%20WQ71-2BSWF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Electrolux WQ71-2BSWF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Electrolux%20WQ71-2BSWF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Electrolux WQ71-2BSWF\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Electrolux%20WQ71-2BSWF%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-dyson-v8-cyclone-sv55",
    "category": "vacuum",
    "rank": 22,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "Dyson",
    "model": "V8 Cyclone SV55",
    "name": "V8 Cyclone 無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 9900,
      "converted": 9900,
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-24 Dyson 台灣商城 單件 NT$9,900。630933-01 單機含 Fluffy 軟絨毛滾筒，活動贈置物架，不計贈品折價。未扣個人券、點數或刷卡回饋。"
    },
    "image": "https://dysonshop.blob.core.windows.net/products/dyson-v8-cyclone-sv55-vacuum-sale/hero-1787682803-480x480.jpg",
    "buyUrl": "https://shop.dyson.tw/vacuums/cordless-vacuums/dyson-v8-cyclone-vacuum-sv55-630933-01",
    "buyLabel": "Dyson 台灣官方商城",
    "installation": {
      "status": "not_stated",
      "note": "官方商城未列到府安裝；本品為無線直立／手持吸塵器，使用者需依說明書裝妥吸頭、壁掛充電座並定期清潔集塵筒與濾網。"
    },
    "specs": [
      "類型：乾式無線直立／手持吸塵器；台灣 exact model SV55、Dyson 商品 SKU 630933-01",
      "最大吸力 150AW；節能／中／強效三段吸力；單鍵電源控制",
      "最長約 60 分鐘續航；充電最長約 4 小時；電池可拆換",
      "全機密封過濾系統可捕捉 99.99% 小至 0.3 微米微塵；15 個雙層多圓錐氣旋",
      "集塵筒 0.54L；機身尺寸 1,150 x 250 x 210mm；淨重 2.37kg",
      "包裝含 Fluffy 軟絨毛滾筒吸頭、迷你電動吸頭、隙縫清潔吸頭、壁掛架與充電器。活動贈品依原廠當期公告"
    ],
    "description": "清掃樓梯時想空出一隻手扶欄杆，單鍵電源可省去一直扣住扳機的動作。這款乾式無線吸塵器能切換三段吸力，也能拆換電池。",
    "descriptionSources": ["https://shop.dyson.tw/vacuums/cordless-vacuums/dyson-v8-cyclone-vacuum-sv55-630933-01"],
    "pros": [
      "150AW、最長 60 分鐘與三段模式，比舊 V8 更適合完整居家乾吸",
      "2.37kg 機身、單鍵啟動與可換電池兼顧操作負擔和續航彈性",
      "Fluffy 主吸頭與迷你電動吸頭可分別處理硬地板、床墊與寵物毛髮",
      "台灣官方現貨、110–220V 電力標示、BSMI 與原廠 2 年保固證據完整"
    ],
    "cons": [
      "沒有雷射顯塵、灰塵數量顯示或自動吸力調節等 V12／V15 智慧功能",
      "此單機方案只有 Fluffy 主吸頭，沒有電動碳纖維地毯主吸頭",
      "0.54L 集塵筒仍需手動倒塵，壁掛座也沒有自動集塵",
      "強效模式續航遠短於 60 分鐘標稱值，實際時間會隨吸頭與地面類型變動",
      "官網贈品與組合內容可能隨檔期變動，購買前需重新核對"
    ],
    "bestFor": "預算約一萬元、以硬地板乾式清潔為主，想要 Dyson 吸力、可換電池與床墊用迷你電動吸頭，但不需要雷射顯塵或自動集塵的家庭。",
    "recommendation": "萬元內乾吸補強：SV55 以 150AW、最長 60 分鐘和 Fluffy 組補上舊 V8 與 V12 之間的價位帶；沒有地毯主吸頭、智慧偵測與自動集塵，因此不取代目前綜合 Top Pick。",
    "score": 88,
    "voltage": "Yahoo購物中心 exact-model SV55 台灣新品頁明示 110–220V、BSMI R31692；以台灣公司貨隨附充電器銘牌為準",
    "warranty": "Dyson 台灣原廠 2 年保固，官方商城明示包含零件與人工；Yahoo exact-model 新品頁亦標示原廠 2 年保固",
    "tags": [
      "150AW",
      "60 分鐘",
      "可換電池",
      "Fluffy 吸頭",
      "台灣公司貨"
    ],
    "releaseDate": "2025-09-05",
    "historicalLow": {
      "status": "found",
      "amount": 8999,
      "currency": "TWD",
      "converted": 8999,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAX00-A900J52LH",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Dyson V8 Cyclone SV55 黑色無線吸塵器",
      "evidenceSnippet": "PChome DMAX00-A900J52LH 的Dyson V8 Cyclone SV55 黑色無線吸塵器，Lowcast 共記錄 96 天，2026-12-14 的價格為期間最低 NT$8,999。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "同為黑色單機，附軟絨毛滾筒、迷你電動與隙縫吸頭。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson V8 Cyclone SV55\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20V8%20Cyclone%20SV55%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson V8 Cyclone SV55\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20V8%20Cyclone%20SV55%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-costco-iris-hcd-22mw",
    "category": "vacuum",
    "rank": 23,
    "budget": "value",
    "channel": "tw",
    "brand": "IRIS OHYAMA",
    "model": "HCD-22MW",
    "name": "手持式充電吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 2359,
      "converted": 2359,
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-11 Costco好市多同HCD-22MW公開單品價NT$2,359（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hdb/h8a/363834870693918.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Small-Appliances/Vacuums-Floor-Care/IRIS-OHYAMA-Handy-Rechargeable-Cleaner-HCD-22MW/p/151572",
    "buyLabel": "Costco 好市多",
    "specs": [
      "手持充電式",
      "可接延長管",
      "110V / 60Hz",
      "重量：約800公克",
      "Costco 評價 4.4 / 28 則"
    ],
    "description": "書桌、窗台和鍵盤旁常有灰塵，約 800 公克的充電式手持機方便拿起來吸。接上延長管，又能站著清理書桌底下和床邊的地板。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/Small-Appliances/Vacuums-Floor-Care/IRIS-OHYAMA-Handy-Rechargeable-Cleaner-HCD-22MW/p/151572"],
    "pros": [
      "價格親民",
      "小空間與局部清潔方便"
    ],
    "cons": [
      "不適合作為大坪數主力機",
      "續航與吸力需依小型機期待"
    ],
    "bestFor": "租屋、車內、桌面或局部快速清潔的人",
    "recommendation": "好市多補充推薦：手持式充電吸塵器 評價不錯，補進吸塵器分類作為 Costco 候選比較。",
    "score": 84,
    "voltage": "110V / 60Hz",
    "warranty": "依 Costco 好市多商品頁與品牌 1 年保固標示",
    "tags": [
      "Costco",
      "好市多",
      "手持",
      "延長管",
      "輕量"
    ],
    "releaseDate": "2023-09-29",
    "historicalLow": {
      "status": "found",
      "amount": 2359,
      "currency": "TWD",
      "converted": 2359,
      "sourceUrl": "https://shop.penguindriver.com/p/costco-151572",
      "sourceTitle": "熱門連鎖比價｜好市多 IRIS OHYAMA 手持式充電吸塵器 HCD-22MW",
      "evidenceSnippet": "好市多品號 151572 的 HCD-22MW 截至 2026-12-22 共記錄 82 天，最低 NT$2,359。2026-12-22 同品號有貨，含運單台價亦為 NT$2,359。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "限好市多台灣線上公開會員價。僅代表追蹤期間，不含點數、信用卡和個人折扣。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"IRIS OHYAMA HCD-22MW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22IRIS%20OHYAMA%20HCD-22MW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"IRIS OHYAMA HCD-22MW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22IRIS%20OHYAMA%20HCD-22MW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"IRIS OHYAMA HCD-22MW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22IRIS%20OHYAMA%20HCD-22MW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"IRIS OHYAMA HCD-22MW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22IRIS%20OHYAMA%20HCD-22MW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"IRIS OHYAMA HCD-22MW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22IRIS%20OHYAMA%20HCD-22MW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-dreame-aero-ultra-steam",
    "category": "vacuum",
    "rank": 24,
    "budget": "premium",
    "channel": "global",
    "brand": "Dreame",
    "model": "HHR32F",
    "name": "Aero Ultra Steam 蒸氣濕乾洗地機",
    "price": {
      "currency": "USD",
      "amount": 799.99,
      "converted": 26535,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-15 美國官網僅提供外部購買連結，Aero Ultra Steam 規格資料顯示無貨。 保留先前參考價 USD 799.99，購前請先確認供貨與實際金額。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://m.media-amazon.com/images/I/61Yuy5vtWFL._AC_SL1500_.jpg",
    "buyUrl": "https://vacuummop.dreametech.com/products/aero-ultra-steam-wet-dry-vacuum",
    "buyLabel": "Dreame 美國（供貨待確認）",
    "specs": [
      "蒸氣／熱水／Smart／Eco／吸水／FoamWash 濕乾洗地模式",
      "30,000Pa 吸力；主機額定功率 400W",
      "392°F 蒸氣清潔／194°F 熱水除油／203°F 熱風烘乾",
      "Eco 最長 100 分鐘；蒸氣／熱水模式最長 30 分鐘",
      "180° 躺平、最低 3.88 吋；主機 6.5kg",
      "尺寸：275 x 265 x 1,180 mm；充電約 4 小時",
      "官方型號 HHR32F；充電座 HCBBT，120V / 60Hz、350W"
    ],
    "description": "美規洗地機可用蒸氣處理乾硬污漬、熱水清理油點，也能切到吸水模式收走積水。蒸氣與熱水模式最長約半小時，充電座需使用 120V 電源。",
    "descriptionSources": [
      "https://vacuummop.dreametech.com/products/aero-ultra-steam-wet-dry-vacuum"
    ],
    "pros": [
      "蒸氣、熱水與泡沫三種深層清潔整合於單機",
      "30,000Pa 吸力、180° 躺平與最長 100 分鐘 Eco 續航"
    ],
    "cons": [
      "充電座為美規 120V / 60Hz，台灣使用仍須確認插頭、供電與原廠支援",
      "海外直購未含國際運費、進口稅，且沒有台灣原廠保固"
    ],
    "bestFor": "願意承擔海外採購與售後風險，並需要硬地板蒸氣、熱水與寵物氣味清潔的人。",
    "recommendation": "海外新品參考：功能差異明確，但 120V / 60Hz 與台灣保固風險使它不適合列為 Top Pick。",
    "score": 86,
    "voltage": "充電座 120V / 60Hz（美規）；主機 21.6V，台灣使用前仍需確認插頭與供電條件",
    "warranty": "Dreame 美國原廠頁標示 2 年保固；海外購買通常不等同台灣保固",
    "tags": [
      "蒸氣洗地",
      "濕乾兩用",
      "30,000Pa",
      "海外參考"
    ],
    "releaseDate": "2026-04-28",
    "historicalLow": {
      "status": "found",
      "amount": 679.99,
      "currency": "USD",
      "converted": 22555,
      "sourceUrl": "https://vacuummop.dreametech.com/products/aero-ultra-steam-wet-dry-vacuum",
      "sourceTitle": "Dreame Aero Ultra Steam Wet Dry Vacuum – Dreame Vacuum Mop",
      "evidenceSnippet": "Dreame 原廠美國商品頁於 2026-07-16 公開顯示特價 US$679.99、原價 US$799.99，且可 Add to Cart / Buy It Now。",
      "sourceKind": "official_sale",
      "confidence": "high",
      "checkedAt": "2026-07-16",
      "note": "新上市商品目前可公開驗證的最低售價；未套用會員碼、信用卡、點數或個人化折扣，且未含國際運費、進口稅、插頭／供電與台灣保固風險；依 2027-01-01 USD/TWD 匯率換算。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dreame HHR32F\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dreame%20HHR32F%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dreame HHR32F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dreame%20HHR32F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dreame HHR32F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dreame%20HHR32F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dreame HHR32F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dreame%20HHR32F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dreame HHR32F\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dreame%20HHR32F%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-dyson-v16-sv53-a",
    "category": "vacuum",
    "rank": 25,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dyson",
    "model": "SV53-A",
    "name": "V16 Piston Animal 強勁雙錐吸塵器（雙主吸頭組）",
    "price": {
      "currency": "TWD",
      "amount": 30900,
      "converted": 30900,
      "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-16 PChome 同SV53-A公開價NT$30,900，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://dysonshop.blob.core.windows.net/products/dyson-v16-piston-animal-black-copper/hero-1781626080-480x480.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAX00-A900K78B0",
    "buyLabel": "PChome",
    "specs": [
      "315AW Hyperdymium 900W 馬達",
      "最長 70 分鐘續航",
      "All Floor Cones 雙錐無纏結＋Fluffy Optic 雙主吸頭",
      "CleanCompaktor 壓縮式集塵筒 1.89L／最高 30 天免傾倒",
      "全機密封 HEPA 過濾",
      "重量 3.50kg；尺寸：25.9 x 25 x 129.8 cm",
      "充電最長 4.5 小時；BSMI R31692／NCC CCAM25LP0960T8"
    ],
    "description": "養長毛犬又鋪了地毯，雙錐吸頭能減少纏毛，換到硬地板還有光學顯塵吸頭可用。這組附兩款主吸頭，集塵筒也可壓縮吸進來的毛絮。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAX00-A900K78B0"],
    "pros": [
      "315AW 與地板／灰塵偵測，硬地板與地毯可自動調整",
      "雙錐防纏結＋壓縮集塵筒，長髮／寵物家庭維護較省事"
    ],
    "cons": [
      "3.5kg 且 NT$30,900，長時間手持與價格負擔明顯",
      "新吸頭／配件相容性有限，且新品長期可靠度仍需觀察"
    ],
    "bestFor": "長髮或寵物家庭、需一次完成硬地板／地毯深度清潔且接受旗艦預算者。",
    "recommendation": "值得納入但不列高 CP Top Pick；315AW、防纏結與壓縮集塵差異化強，應與 V15／V12 的重量與價格一起比較。",
    "score": 89,
    "voltage": "110V 台灣公司貨；品牌頁未公開充電器輸入細節",
    "warranty": "Dyson 台灣無線手持吸塵器原廠保固 2 年",
    "tags": [
      "Dyson",
      "SV53-A",
      "315AW",
      "雙錐無纏結",
      "Fluffy Optic",
      "寵物家庭"
    ],
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 29688,
      "currency": "TWD",
      "converted": 29688,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAX00-A900K78B0",
      "sourceTitle": "Dyson SV53-A 原商品頁",
      "evidenceSnippet": "2026-12-12 原商品主標題：V16 Piston Animal SV53-A 強勁雙錐吸塵器 (長達70分鐘續航力/雙錐無纏結吸頭/智慧光學吸頭/寵物家庭)；PChome DMAX00-A900K78B0 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 19；採公開價 NT$29,688。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-12",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson SV53-A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20SV53-A%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson SV53-A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20SV53-A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson SV53-A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20SV53-A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson SV53-A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20SV53-A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson SV53-A\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20SV53-A%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAX00-A900K78B0",
      "value": 4.9,
      "count": 7,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "vacuum-roborock-h60-h10a3a",
    "category": "vacuum",
    "rank": 26,
    "budget": "value",
    "channel": "tw",
    "brand": "Roborock",
    "model": "H10A3A",
    "name": "H60 掃震地刷無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 4199,
      "converted": 4199,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-13 Roborock H10A3A 同規格原購買頁公開價 TWD 4,199，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。"
    },
    "image": "https://i2.momoshop.com.tw/1781023801/goodsimg/0014/440/294/14440294_R_m.webp",
    "buyUrl": "https://taiwan.roborock.com/products/roborock-h60",
    "buyLabel": "Roborock 台灣官網",
    "specs": [
      "115AW 最大吸力；9 錐氣旋除塵",
      "90° 活動式彎折握桿；可深入 5.6cm 家具底部",
      "JawScrapers 防纏地板／地毯兩用主刷；7,200 次／分鐘拍打",
      "140° 綠光顯塵；五重過濾可捕捉 0.3μm 微塵 99.95%",
      "地刷續航：約 45／25／8 分鐘（持久／強力／超強）；縫隙刷最長 60 分鐘",
      "可拆電池 21.6V／2500mAh；約 3.5 小時充電",
      "集塵桶 0.5L；尺寸：29.3 x 25 x 116.2 cm；淨重 3.0kg",
      "BSMI R38795；附二合一縫隙刷、壁掛架與轉接器"
    ],
    "description": "不想趴著吸床底，可以把握桿彎折到直角，讓地刷往家具下方伸。綠光能照出暗處灰塵，同一支防纏繞地刷也能用在地毯上。",
    "descriptionSources": ["https://taiwan.roborock.com/products/roborock-h60"],
    "pros": [
      "115 AW 吸力，搭配彎折握桿與綠光顯塵",
      "台灣官網可購原廠替換電池與濾網，並有手持品項售後維修中心"
    ],
    "cons": [
      "基本款沒有自動集塵座與電動迷你刷，床墊／布面清潔配件較少",
      "搭地刷持久檔約 45 分鐘、超強檔約 8 分鐘，且原廠保固僅 1 年"
    ],
    "bestFor": "預算四千元左右、以硬地板與短毛地毯為主，重視家具底部與毛髮清潔的小宅或寵物家庭。",
    "recommendation": "值得納入但不列 Top Pick；H60 以入門價補上彎折、綠光顯塵與防纏組合，需接受基本配件與一年保固。",
    "score": 89,
    "voltage": "H10A3A 主機 21.6V DC／15.3A；轉接器輸入 100-240V~ 50-60Hz 0.8A，台灣官網公司貨",
    "warranty": "Roborock 台灣原廠保固 1 年；手持品項售後維修中心 (02) 2610-0806",
    "tags": [
      "CP 值",
      "彎折",
      "綠光顯塵",
      "防纏",
      "可拆電池"
    ],
    "releaseDate": "2025-09-04",
    "historicalLow": {
      "status": "found",
      "amount": 3598,
      "currency": "TWD",
      "converted": 3598,
      "sourceUrl": "https://price.shhwa.cc/product/momo/14440294",
      "sourceTitle": "Lowcast｜momo 14440294 Roborock H60 H10A3A 掃震地刷無線吸塵器",
      "evidenceSnippet": "Lowcast 記錄 momo 品號 14440294（Roborock H60 H10A3A 掃震地刷無線吸塵器）在 2026-11-11 的公開低點為 NT$3,598，與該商品累計最低價相同。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "核對 momo 主商品規格的 H10A3A、115 AW 及 0.5 L 集塵桶，排除 H60 Hub Pro、集塵袋與折價券。價格紀錄未載明當天剩餘庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Roborock H10A3A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Roborock%20H10A3A%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roborock H10A3A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Roborock%20H10A3A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Roborock H10A3A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Roborock%20H10A3A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Roborock H10A3A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Roborock%20H10A3A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Roborock H10A3A\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Roborock%20H10A3A%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-hitachi-pv-xh4p",
    "category": "vacuum",
    "rank": 27,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "HITACHI",
    "model": "PV-XH4P",
    "name": "225AW 輕量無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 9990,
      "converted": 9990,
      "confidence": "2026-12-26 賈維斯 PV-XH4P 商品頁標示現貨與單件售價",
      "basis": "retailer_current"
    },
    "image": "https://www.jarvis.com.tw/images/detailed/15/pvxh4p-main.jpg",
    "buyUrl": "https://www.jarvis.com.tw/appliances/hitachi/vacuum-hitachi/hitachi-pvxh4p/",
    "buyLabel": "Jarvis 家電",
    "installation": {
      "status": "not_stated",
      "note": "通路頁未列到府安裝；本品為手持／直立無線吸塵器，充電座擺放與配件收納由使用者依說明書完成。"
    },
    "specs": [
      "最大吸力 225AW；HEPA H13 過濾",
      "整機約 1.95kg、手持約 1.5kg；集塵盒 0.4L",
      "尺寸：寬 25 x 深 23 x 高 122.2 cm",
      "續航：約 60 分鐘（手持）／低速 45／中速 20／強力 8 分鐘",
      "充電約 3 小時、可拆式電池、自走式 LED 吸頭、毛髮防纏"
    ],
    "description": "每天推著吸塵器走過長廊，自走式吸頭能協助向前，前方照明也方便看清櫃底。整機約 1.95 公斤，拆成手持後還能清理樓梯轉角。",
    "descriptionSources": ["https://www.hitachi-homeappliances.com.tw/products/products_03.php?pid=PVXH4P"],
    "pros": [
      "225AW 與 HEPA H13 規格完整",
      "1.95kg 整機兼顧吸力與操作負擔",
      "可拆電池、LED 自走吸頭及防纏功能實用"
    ],
    "cons": [
      "強力模式續航約 8 分鐘",
      "0.4L 集塵盒需較頻繁倒塵",
      "替換電池與濾網成本需另查"
    ],
    "bestFor": "重視日系售後、高吸力與輕量操控，家中有毛髮清潔需求的人。",
    "recommendation": "HITACHI 日系吸塵器補強：吸力與重量亮眼，但應用實際常用檔位續航而非最大標稱時間比較。",
    "score": 89,
    "voltage": "充電器輸入 AC 100–240V、50/60Hz、1.0A；輸出 DC 29.9V、0.9A；台灣公司貨",
    "warranty": "HITACHI 台灣公司貨；依原廠與通路保固條款",
    "tags": [
      "225AW",
      "1.95kg",
      "HEPA H13",
      "可拆電池",
      "防纏"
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
      "note": "已查 HITACHI 台灣官方 exact-model 頁、Jarvis 現售頁及 exact-model 價格搜尋；無具日期且可重現的可信新品史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HITACHI PV-XH4P\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HITACHI%20PV-XH4P%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HITACHI PV-XH4P\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HITACHI%20PV-XH4P%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HITACHI PV-XH4P\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HITACHI%20PV-XH4P%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HITACHI PV-XH4P\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HITACHI%20PV-XH4P%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HITACHI PV-XH4P\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HITACHI%20PV-XH4P%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-samsung-vs70h18gzg-tw",
    "category": "vacuum",
    "rank": 28,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "Samsung",
    "model": "VS70H18GZG/TW",
    "name": "Jet Fit 180W 輕量無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 13900,
      "converted": 13900,
      "confidence": "新光三越 skm online 2026-08-20 exact-model 台灣新品頁公開售價",
      "basis": "retailer_current",
      "note": "2026-11-04 原來源本輪顯示無庫存／售完，尚未確認其他可信通路可購現價；金額保留為先前參考價，通路缺貨不等同原廠停產。 2026-10-31 原新光三越頁404，改連三星台灣exact型號官方產品／購買地點頁；本次原頁未顯示可購價格，保留舊13900元參考價，並非本次確認現價或庫存。",
      "retained": true
    },
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/vs70h18gzg-tw/gallery/tw-jet-fit-stick-vs70h18gzg-tw-550961394?$624_468_PNG$",
    "buyUrl": "https://www.samsung.com/tw/vacuum-cleaners/stick/vs70h-stick-vc-with-super-lightweight-powerful-jet-fit-180w-satin-greige-vs70h18gzg-tw/",
    "buyLabel": "Samsung 官方（通路與現價待確認）",
    "installation": {
      "status": "not_stated",
      "note": "通路未列到府安裝；本品為無線直立／手持吸塵器，充電座、配件與充電位置由使用者依原廠說明完成。"
    },
    "specs": [
      "最大吸力 180W；HexaJet Motor",
      "最長約 50 分鐘（最低功率搭配非電動工具）；Jet 模式約 6 分鐘",
      "整機 1.96kg、手持 1.18kg；集塵容量 0.35L",
      "尺寸：本體寬 25 x 深 18.1 x 高 104 cm；含集塵筒寬 28.2 x 深 26.9 x 高 108.5 cm",
      "18V、2400mAh 可拆電池；充電約 210 分鐘",
      "99.999% 多層過濾、可水洗集塵筒、LCD 顯示與智慧待機"
    ],
    "description": "想吸窗簾下緣或書櫃層板，可以拆成約 1.18 公斤的手持機。晨霧白這款採可拆式電池，打掃時若切到最強吸力，續航約六分鐘。",
    "descriptionSources": ["https://www.samsung.com/tw/vacuum-cleaners/stick/vs70h-stick-vc-with-super-lightweight-powerful-jet-fit-180w-satin-greige-vs70h18gzg-tw/"],
    "pros": [
      "1.96kg 整機與 1.18kg 手持重量適合樓梯及高處清潔",
      "180W 吸力、99.999% 多層過濾與可水洗集塵筒規格完整",
      "可拆式電池、LCD 與智慧待機便於日常管理"
    ],
    "cons": [
      "Jet 模式續航約 6 分鐘，50 分鐘是最低功率條件",
      "0.35L 集塵筒清理頻率較高",
      "替換電池、濾網與電動吸頭價格需另查"
    ],
    "bestFor": "重視輕量操控、韓系售後與可拆電池，主要清潔中小坪數硬地板的家庭。",
    "recommendation": "Samsung 品牌補強：重量、吸力與台灣公司貨平衡，但續航比較要使用相同檔位與吸頭條件。",
    "score": 88,
    "voltage": "18V 電池系統；原廠充電設備供台灣公司貨使用",
    "warranty": "Samsung 台灣公司貨；電池依原廠條款 2 年，HexaJet Motor 零件依條款 10 年（不含工資）",
    "tags": [
      "180W",
      "1.96kg",
      "可拆電池",
      "多層過濾",
      "LCD"
    ],
    "releaseDate": "2026-01",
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
      "note": "已查 Samsung 台灣官方、skm online 與 exact-model 價格搜尋；只能確認本輪 NT$13,900 新品現價，未找到具日期且可重現的可信新品史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Samsung VS70H18GZG/TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20VS70H18GZG%2FTW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung VS70H18GZG/TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20VS70H18GZG%2FTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-roborock-f25-ace-pro-wd5m14a",
    "category": "vacuum",
    "rank": 29,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Roborock",
    "model": "WD5M14A",
    "name": "F25 ACE Pro 石沫吸泡沫洗地機",
    "price": {
      "currency": "TWD",
      "amount": 12499,
      "converted": 12499,
      "confidence": "2026-12-19 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-19 原賣場缺貨或僅提供到貨通知。保留先前參考價，實際售價及交期請向通路確認。",
      "retained": true
    },
    "image": "https://taiwan.roborock.com/cdn/shop/files/Roborock_F25_ACE_Pro_ID.png?v=1766373303&width=600",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Small-Appliances/Vacuums-Floor-Care/Roborock-Floor-Scrubber-F25-ACE-Pro-WD5M14A/p/163011",
    "buyLabel": "Costco 好市多（當日價格／供貨待確認）",
    "installation": {
      "status": "not_stated",
      "note": "Costco所選頁明示含運、廠商原箱配送且不送離島，未列到府安裝；需自行依原廠說明放置充電座、注水並清潔污水箱。"
    },
    "specs": [
      "JetFoaming 超微能量泡沫洗；1ml 清潔液可產生 1.67 億個微米級泡沫",
      "25,000Pa 吸力、30N 對地壓力、430RPM 滾刷；三側 0mm 貼邊",
      "180° FlatReach 2.0 平躺；平躺機身高度 12.5cm；SlideTech 2.0 雙輪助力",
      "95°C 滾刷高溫自清潔；95°C 熱風 5 分鐘速烘或 30 分鐘靜音烘乾",
      "Eco 模式最長約 60 分鐘；4000mAh 電池；清水箱 1,000ml、污水箱 720ml",
      "尺寸：主機寬 26.5 x 深 25 x 高 110cm；含充電座寬 31.6 x 深 35.3 x 高 116.5cm；淨重 5.1kg",
      "Roborock App、語音提示、自動清潔液投放；配件含充電座、滾刷、濾網與泡沫清潔液"
    ],
    "description": "炒菜後的油點可以先用泡沫覆蓋，再讓加壓滾刷擦洗。雙輪助力方便沿著櫥櫃推拉，晚上洗完地還能改用較安靜的半小時烘乾模式。",
    "descriptionSources": ["https://taiwan.roborock.com/pages/roborock-f25-ace-pro"],
    "pros": [
      "泡沫可先包覆油污與食物殘渣，和蒸氣／單純清水洗地形成明確差異",
      "25,000Pa、三側貼邊、180° 平躺與雙輪助力兼顧吸洗效率和低處操控",
      "1L 清水箱、最長 60 分鐘續航與 95°C 洗烘，適合較大硬地板空間"
    ],
    "cons": [
      "5.1kg 機身與含座 116.5cm 高度需要固定收納空間，搬樓層不算輕巧",
      "泡沫清潔液與滾刷屬持續耗材，使用後仍需倒污水並清理固液分離件",
      "台灣通路標 110V／60Hz，原廠 FCC 手冊的 MDS29LRR 座充標 120V／60Hz；到貨後應核對銘牌"
    ],
    "bestFor": "硬地板油污、寵物或幼兒食物污漬較多，重視泡沫去污、平躺貼邊與高溫洗烘的家庭。",
    "recommendation": "值得納入但不取代乾式吸塵器；差異化在泡沫去污與 95°C 自清潔／烘乾，購買前要確認 5.1kg 重量、耗材與座充銘牌。",
    "score": 91,
    "voltage": "台灣燦坤 exact-model WD5M14A 頁標 110V／60Hz、400W；Roborock FCC 手冊將 WD5M14A 配對 MDS29LRR 並標座充 120V／60Hz，實際以台灣公司貨銘牌為準",
    "warranty": "Costco台灣所選商品頁明示保固期限1年；Roborock台灣原廠既有保固為1年。電池及清潔液、滾刷等耗材細則需依原廠與通路條款確認。",
    "tags": [
      "JetFoaming",
      "25,000Pa",
      "95°C 洗烘",
      "180° 平躺",
      "三側貼邊"
    ],
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 12499,
      "currency": "TWD",
      "converted": 12499,
      "sourceUrl": "https://shop.penguindriver.com/p/costco-163011",
      "sourceTitle": "熱門連鎖比價｜好市多 Roborock 石頭科技 洗地機 F25 ACE Pro WD5M14A",
      "evidenceSnippet": "好市多品號 163011 的 WD5M14A 截至 2026-12-18 共記錄 32 天，最低 NT$12,499。2026-12-18 同品號有貨，含運單台價亦為 NT$12,499。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "限好市多台灣線上公開會員價。僅代表追蹤期間，不含點數、信用卡和個人折扣。此紀錄不代表目前有貨。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Roborock WD5M14A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Roborock%20WD5M14A%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roborock WD5M14A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Roborock%20WD5M14A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-xiaomi-mijia-wet-dry-vacuum-5-pro-f302hw",
    "category": "vacuum",
    "rank": 30,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "F302HW",
    "name": "米家無線洗地機 5 Pro",
    "price": {
      "currency": "TWD",
      "amount": 11499,
      "converted": 11499,
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對同款主商品售價及購買條件",
      "note": "彩虹 3C 台灣公司貨，含 F302HW-JZ 清潔基座，單組 NT$11,499。可宅配或自取，未承諾出貨日。指定商品折扣未確認適用，未扣抵。"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/6aa22ebc8777af20363ee978/original.jpg?1789013691=&owner_id=620aff1212db5a001539c89a",
    "buyUrl": "https://www.rainbow3c.com/products/xiaomi-5-pro",
    "buyLabel": "彩虹 3C 購物網",
    "installation": {
      "status": "not_stated",
      "note": "官方與通路未列到府安裝；本品為手持洗地機，使用者需依原廠說明放置 F302HW-JZ 清潔基座、注水，並於每次使用後清理污水箱與固液分離件。"
    },
    "specs": [
      "類型：無線乾濕兩用蒸氣洗地機",
      "26,000Pa 吸力、400RPM 滾刷；鍋爐出口蒸氣最高 160°C",
      "標準／蒸氣／吸水／強勁四模式；吸水模式最長約 40 分鐘",
      "100°C 熱水自清潔；5 分鐘快速高溫烘乾；標準烘乾噪音不高於 45dB(A)",
      "清水箱 1,000mL、污水箱 700mL；固液分離、雙側貼邊與 PPA 防纏繞",
      "180° 平躺；機身尺寸 292 x 265 x 1,140mm；淨重 6.1kg",
      "主機 F302HW 額定功率 400W；清潔基座 F302HW-JZ 輸入 110–120V、50/60Hz，額定功率 1,000W"
    ],
    "description": "打翻飲料先用吸水模式清掉積水，遇到乾硬污漬再切換蒸氣模式。這款台灣版可平躺伸入家具底部，洗完地還能回座用熱水自清潔。",
    "descriptionSources": [
      "https://www.mi.com/tw/buy/product/mijia-wireless-wet-dry-vacuum-5-pro",
      "https://www.momoshop.com.tw/product/15540464"
    ],
    "pros": [
      "具備 26,000 Pa 吸力、蒸氣、100°C 熱水自清潔及快速烘乾",
      "1L 清水箱、最長 40 分鐘、雙側貼邊與防纏設計適合較大硬地板空間",
      "台灣官方規格明示 110–120V／50–60Hz，並有台灣售後保固"
    ],
    "cons": [
      "主機 6.1kg、基座 2.3kg，搬樓層與固定收納負擔明顯",
      "官方 FAQ 說明蒸氣約需 40 秒預熱且輸出會逐步減少，較適合局部頑垢而非全屋連續蒸氣",
      "污水箱、固液分離件與滾刷仍需每次清理；滾刷、濾網屬持續耗材",
      "台灣主機／清潔基座保固僅 1 年，且新品尚缺長期價格與使用者口碑"
    ],
    "bestFor": "硬地板比例高、家有寵物或幼兒、常處理油污與黏性污漬，且能接受較重機身與每次清潔維護的家庭。",
    "recommendation": "重視蒸氣洗地、熱水自清潔與快速烘乾時可考慮。機身重 6.1 kg、保固 1 年，長期使用評價仍有限。購前請先確認庫存和實際售價。",
    "score": 88,
    "voltage": "清潔基座 F302HW-JZ 輸入 110–120V、50/60Hz；台灣官方規格與公司貨通路均可核對",
    "warranty": "台灣公司貨。小米無線洗地機政策列主機及清潔基座 1 年、電源線 6 個月，毛刷、濾芯等耗材不保。請保留購買憑證。",
    "tags": [
      "26,000Pa",
      "160°C 蒸氣",
      "100°C 熱洗",
      "快速烘乾",
      "180° 平躺"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10119,
      "currency": "TWD",
      "converted": 10119,
      "sourceUrl": "https://price.shhwa.cc/product/momo/15540464",
      "sourceTitle": "Lowcast 價格歷史｜momo 小米官方旗艦館 米家無線洗地機 5 Pro（F302HW）",
      "evidenceSnippet": "momo 品號 15540464 的米家無線洗地機 5 Pro，Lowcast 66 天價格紀錄最低為 NT$10,119，2026-12-13 當日最低價與收盤價皆為此金額。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "小米台灣規格頁列主機型號 F302HW，與官方旗艦館 5 Pro 的 160°C 蒸氣、26,000 Pa 吸力版本相符。僅採同品號新品價格紀錄，未回溯確認當日庫存，未扣個人券、點數或刷卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Xiaomi F302HW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Xiaomi%20F302HW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Xiaomi F302HW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Xiaomi%20F302HW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-dyson-pencilwash-wr04-a",
    "category": "vacuum",
    "rank": 31,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "Dyson",
    "model": "WR04-A",
    "name": "PencilWash 鉛筆洗地機",
    "price": {
      "currency": "TWD",
      "amount": 12900,
      "converted": 12900,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "note": "Dyson 台灣官方原商品 637244-01 恢復為 PencilWash WR04-A 產品頁。主商品單購 NT$12,900、加入購物車可用，與套組及領券活動分列。"
    },
    "image": "https://dysonshop.blob.core.windows.net/products/dyson-pencilwash/hero-1780482874-480x480.jpg",
    "buyUrl": "https://shop.dyson.tw/vacuums/wet-and-dry-vacuums/dyson-pencilwash-637244-01",
    "buyLabel": "Dyson 台灣官方商城",
    "installation": {
      "status": "not_stated",
      "note": "官方商城未列到府安裝；本品為手持硬地板洗地機，使用者需依說明書組裝握把、放置充電座，並於每次使用後清洗水箱、吸頭與滾筒。"
    },
    "specs": [
      "類型：硬質地板乾濕洗地機；以滾筒帶走髒污，不是乾式真空吸塵器",
      "每平方公分 64,000 根高密度纖維滾筒；自動／強效兩種供水模式",
      "最長約 30 分鐘；清水箱 300mL、污水箱 340mL；單箱約可清潔 100m²（約 30 坪）",
      "38mm 窄握把、可 170° 平躺；手持負重約 380g",
      "機身尺寸 267 x 198 x 1,155mm；淨重 2.2kg；充電約 3.5 小時",
      "台灣 exact model WR04-A（通路完整標示 WR04-A 970A TW/PH Co）；110V、BSMI R31692"
    ],
    "description": "想用輕巧洗地機擦拭餐桌下的湯汁和碎屑，細握把方便轉向，機身也能大角度放低。它靠濕滾筒帶走髒污，沒有乾式真空吸塵功能。",
    "descriptionSources": ["https://shop.dyson.tw/vacuums/wet-and-dry-vacuums/dyson-pencilwash-637244-01"],
    "pros": [
      "2.2kg 機身、約 380g 手持負重，和現有 5–6kg 洗地機形成明確差異",
      "38mm 窄握把與 170° 平躺適合小宅、低矮家具與窄小收納",
      "台灣官方現貨、110V exact model 與 2 年原廠服務資料完整",
      "清水持續供應滾筒，可同時處理硬地板上的輕量乾濕髒污"
    ],
    "cons": [
      "不是有真空吸力的乾式吸塵器，僅適用硬質地板，不能取代家中乾吸主力機",
      "未提供自清潔或熱風烘乾行程，使用後需拆洗吸頭、滾筒並充分風乾",
      "300／340mL 水箱與 30 分鐘續航較適合日常小範圍清潔，不是大坪數深度清潔首選"
    ],
    "bestFor": "已擁有乾式吸塵器、硬地板為主的小宅，重視低手持負擔與窄小收納，並願意每次手動清洗滾筒的人。",
    "recommendation": "輕量專用洗地推薦：適合已有乾式吸塵器、把低手持負擔與窄小收納擺第一順位的家庭；它不是有吸力的全能洗地吸塵器，也沒有自清潔烘乾，因此不列 Top Pick。",
    "score": 83,
    "voltage": "110V 台灣公司貨；中華電信 exact-model 頁明示 WR04-A 970A TW/PH Co、110V 與 BSMI R31692",
    "warranty": "Dyson 台灣原廠 2 年服務保固，官方條款明示包含零件與人工",
    "tags": [
      "2.2kg",
      "380g 手持負重",
      "170° 平躺",
      "硬地板洗地",
      "小宅收納"
    ],
    "releaseDate": "2026-02-19",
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
      "checkedAt": "2026-08-29",
      "note": "已查 Dyson 台灣官方商城、momo exact product/SKU、LBJ exact-model 與 FindPrice；Dyson、momo 與可信比價只證明本輪 NT$12,900 現價，沒有可重現的最低點日期。排除一般個人賣場 NT$9,800 與中華電信綁約方案價，現價不得推定為史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson WR04-A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20WR04-A%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson WR04-A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20WR04-A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-hitachi-pv-xh4q",
    "category": "vacuum",
    "rank": 32,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "HITACHI",
    "model": "PV-XH4Q",
    "name": "160AW 防纏零貼邊無線吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 8270,
      "converted": 8270,
      "confidence": "PChome 2026-09-02 exact-model API Price.P；Qty 19，原頁可加入購物車",
      "basis": "retailer_current"
    },
    "installation": {
      "status": "not_stated",
      "note": "通路未列到府安裝；本品為無線直立／手持吸塵器，由使用者依說明書組裝延長管、吸頭與充電／收納底座。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAX03A900K8PLW/000001_1784629885.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAX03-A900K8PLW",
    "buyLabel": "PChome exact-model 新品",
    "specs": [
      "類型：無線直立／手持兩用乾式吸塵器；金屬藍 MBATW；泰國製",
      "清潔：最大 160AW；450W 旋風馬達；3 向集塵、0mm 貼壁",
      "主吸頭：防纏結拋光絨毛滾刷、順吸齒梳、綠光 LED、電動自走",
      "過濾／集塵：HEPA H13 四重過濾；最大刻度 0.4L、總容量 0.5L；可水洗、一鍵倒塵",
      "電池／續航：Li-ion 25.2V、可拆；手持低／中／高約 60／25／8 分，直立約 45／20／8 分；充電約 3 小時",
      "尺寸：直立 長 354 x 寬 253 x 高 1150 mm；手持 長 181 x 寬 90 x 高 470 mm",
      "重量：直立 2.15 kg；手持 1.45 kg",
      "電力：台灣通路標示 110V；BSMI R31270",
      "配件：AC 變壓器、主吸頭、延長管、立式底座／壁掛件、多角度微塵毛刷、迷你電動毛刷、二合一隙縫刷、手持毛刷、集塵盒撥塵毛刷"
    ],
    "description": "地板和牆面交界常卡著一排落髮，三向吸塵的貼邊地刷能順著牆走。綠光照出細灰，滾刷上的梳齒則能減少毛髮纏繞，適合長髮家庭。",
    "descriptionSources": ["https://www.hitachi-homeappliances.com.tw/products/products_03.php?pid=PVXH4Q"],
    "pros": [
      "0mm 三向貼壁與防纏絨毛滾刷適合牆邊與毛髮清潔",
      "HEPA H13 四重過濾、綠光 LED 與完整吸頭配件",
      "台灣 exact model 現售、110V 與一年原廠保固證據完整"
    ],
    "cons": [
      "160AW 低於舊款 PV-XH4P 的 225AW，不能視為吸力全面升級",
      "直立 2.15kg 重於舊款 1.95kg",
      "強力檔續航約 8 分鐘"
    ],
    "bestFor": "木地板／磁磚與毛髮家庭，重視貼邊、防纏與配件完整度的人。",
    "recommendation": "新世代貼邊清潔補充推薦：0mm 貼壁、防纏與 HEPA H13 是實質差異；若優先追求吸力或低重量，仍應比較保留的 PV-XH4P。",
    "score": 84,
    "voltage": "台灣公司貨；通路標示 110V；內建 25.2V Li-ion 電池",
    "warranty": "HITACHI 台灣公司貨；PChome 標示原廠保固 1 年",
    "tags": [
      "2026 新世代",
      "160AW",
      "0mm 貼壁",
      "防纏滾刷",
      "HEPA H13"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8270,
      "currency": "TWD",
      "converted": 8270,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAX03-A900K8PLW",
      "sourceTitle": "Lowcast 比價趨勢：PChome HITACHI 日立 多合一全能吸塵器PVXH4Q",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DMAX03-A900K8PLW 的 63 天價格記錄最低為 NT$8,270，2026-11-23 歷史點同額；當日原頁同款主商品公開價、可購動作及配送可重現，API Qty 15。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-24",
      "note": "同型號同規格新品、同一PChome SKU過往公開單件價，未扣個人券、點數、刷卡回饋或贈品；屬可驗證記錄最低，非保證全網或上市以來最低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-02",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HITACHI PV-XH4Q\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HITACHI%20PV-XH4Q%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HITACHI PV-XH4Q\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HITACHI%20PV-XH4Q%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "YouTube",
          "query": "\"HITACHI PV-XH4Q\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HITACHI%20PV-XH4Q%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAX03-A900K8PLW",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "vacuum-dyson-v10-konical-sv55-a",
    "category": "vacuum",
    "rank": 33,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Dyson",
    "model": "V10 Konical SV55-A",
    "name": "V10 Konical 雙錐無纏結吸塵器",
    "price": {
      "currency": "TWD",
      "amount": 15900,
      "converted": 15900,
      "basis": "retailer_current",
      "confidence": "2026-10-23直接讀Dyson台灣官方商城SKU 419635-01，單購NT$15,900且可加入購物車；未扣贈品、點數或未來折價券。"
    },
    "image": "https://dysonshop.blob.core.windows.net/products/dyson-v10-konical-black-copper/hero-1781107409-480x480.jpg",
    "buyUrl": "https://shop.dyson.tw/vacuums/cordless-vacuums/dyson-v10-konical-black-copper-419635-01",
    "buyLabel": "Dyson 台灣官方商城",
    "installation": {
      "status": "not_stated",
      "note": "無線直立／手持吸塵器需自行組裝吸頭及充電壁掛架；官方未列到府安裝，壁掛施工需另依牆體條件處理。"
    },
    "specs": [
      "類型：乾式無線直立／手持吸塵器；台灣SV55-A，官方SKU 419635-01",
      "最大吸力170AW；110,000rpm；節能／中／強效三段吸力與單鍵電源",
      "All Floor Cones雙錐無纏結吸頭；90°光學顯塵，支援地毯及硬質地板",
      "全機密封HEPA過濾；官方標示捕捉99.99%小至0.1微米微塵；15個雙層氣旋",
      "最長60分鐘續航為節能模式搭配隙縫吸頭；強效模式低至6分鐘；充電最長4小時",
      "集塵筒0.50L；機身2.73kg；來源原列尺寸1160 × 250 × 210mm，未自行推定軸序",
      "隨附雙錐吸頭、迷你電動吸頭、隙縫吸頭、壁掛架及充電器；台灣此SKU未附自動集塵座",
      "濾網及雙滾刷可水洗，重裝前至少晾乾24小時；不可僅按舊V10名稱購買濾網"
    ],
    "description": "從房間地毯一路吸到客廳硬地板，不用中途換吸頭。雙錐滾刷能減少長髮纏繞，光學顯塵也方便找出木地板上肉眼難察覺的細灰。",
    "descriptionSources": ["https://shop.dyson.tw/vacuums/cordless-vacuums/dyson-v10-konical-black-copper-419635-01"],
    "pros": [
      "雙錐滾刷與光學顯塵適合長髮、寵物毛及硬地板日常乾吸",
      "170AW、可換電池與三段模式兼顧清潔力及使用彈性",
      "官方台灣新品通路公開價與2年保固，配件內容可查"
    ],
    "cons": [
      "2.73kg含鋁管機身比既有V8 Cyclone較重，集塵筒也僅0.50L",
      "台灣本組未附自動集塵座，不移用海外Auto-empty Dok廣告承諾",
      "強效模式低至6分鐘，60分鐘為隙縫吸頭節能測試，不能當全屋最高吸力續航",
      "官方原頁未列充電器額定輸入電壓與頻率，購前需核對台灣隨附充電器銘牌",
      "需要定期倒塵與清洗，非洗地或蒸氣機"
    ],
    "bestFor": "需要長髮防纏、硬地板顯塵並兼顧地毯及床墊乾吸，預算約1.6萬元且可接受手動倒塵的家庭。",
    "recommendation": "新版中價位乾吸補充：比V8 Cyclone多雙錐吸頭、光學顯塵及170AW，但較重且沒有台灣自動集塵座，不直接取代輕量V12或濕洗機。",
    "score": 88,
    "voltage": "機身使用可充電電池；Dyson台灣exact SV55-A頁明列七芯電池、可替換電池與最長4小時充電。台灣官方SKU 419635-01隨附充電器；已讀原頁未標額定輸入電壓／頻率，購買前依台灣隨附充電器銘牌核對，未以海外版本推定。",
    "warranty": "Dyson台灣官方商城exact-model SV55-A頁面meta明示2年保固；東森台灣SKU SV55-A 285O PH/TW亦列保證期二年。",
    "tags": [
      "170AW",
      "雙錐防纏",
      "光學顯塵",
      "台灣公司貨"
    ],
    "releaseDate": "2026-06-11",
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
      "checkedAt": "2026-10-23",
      "note": "已讀Dyson台灣官方現行SKU頁與FindPrice exact名稱比價，並查LBJ與史低搜尋。官方搜尋快取曾見9/9限定14900，現行原頁已是15900，無可重現歷史日期曲線；不以快取、現價或海外不同150AW/車用套組推台灣419635-01史低。LBJ查詢原頁工具無法讀取。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson V10 Konical SV55-A\" 災情",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Dyson%20V10%20Konical%20SV55-A%22%20%E7%81%BD%E6%83%85",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson V10 Konical SV55-A\" problems",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Dyson%20V10%20Konical%20SV55-A%22%20problems",
          "targetHost": "reddit.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-roborock-f25-ultra-steam-gen2-wd6y8a",
    "category": "vacuum",
    "rank": 34,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Roborock",
    "model": "WD6Y8A",
    "name": "F25 Ultra Steam Gen2 臂蒸之帝蒸氣洗地機（預購）",
    "price": {
      "currency": "TWD",
      "amount": 17388,
      "converted": 17388,
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對同款預購報價及交期",
      "note": "Roborock 台灣官網預購單台 NT$17,388，預計 1 月下旬依訂單陸續出貨。未扣新會員首單及 LINE 折扣碼。",
      "preorder": true
    },
    "image": "https://taiwan.roborock.com/cdn/shop/files/F25_Ultra_Steam_Gen_2_1_1200x1200.png?v=1790784065",
    "buyUrl": "https://taiwan.roborock.com/products/roborock-f25-ultra-steam-gen2",
    "buyLabel": "Roborock 台灣官方（預購／1月下旬交期待確認）",
    "installation": {
      "status": "not_stated",
      "note": "需自行依說明書組裝及放置充電自清潔底座，官方未列到府安裝；需預留污水箱拆裝、清水補充及熱風排散空間。"
    },
    "specs": [
      "類型：直立吸拖洗地機，F25 Ultra Steam Gen2；全國電子exact硬體型號WD6Y8A",
      "VaporFlow2.0最高180°C蒸氣與超能增壓模式；蒸氣量最高5000mg/min、覆蓋500cm²",
      "WaveFlow最高90°C熱活水；25,000Pa吸力、33N下壓、每分鐘450次洗地",
      "SensEdge AI瞬降速刮臂：前推抬升、後拉下壓，三側0貼邊；180°平躺",
      "6300mAh軟包電池；一般模式最長100分鐘，不能當蒸氣模式續航",
      "180°C蒸氣/95°C高溫自清潔；95°C熱風5分鐘快烘或30分鐘靜烘",
      "5+2種模式與語音提示；需依地板材質確認可否蒸氣/熱水使用",
      "本輪已讀台灣官方文字未列機身尺寸、淨重與充電器額定電壓/頻率，購前核對銘牌及底座空間",
      "官方預購預計 1 月下旬起依訂單陸續出貨；原廠一年保固"
    ],
    "description": "廚房磁磚有油漬和乾掉的醬汁，可以依髒污選熱水或蒸氣洗地。往前推時刮臂會抬起，往回拉時再壓下，幫忙收走地面殘留的水痕。",
    "descriptionSources": [
      "https://taiwan.roborock.com/products/roborock-f25-ultra-steam-gen2"
    ],
    "pros": [
      "高壓蒸氣與熱水雙模式，適合可承受高溫的硬地乾固油污",
      "速刮機械臂及三側貼邊改善回拉水痕與邊緣清潔",
      "6300mAh與多種洗烘模式，台灣官方1年保固"
    ],
    "cons": [
      "台灣官網仍為預購，預計 1 月下旬起依訂單出貨",
      "100分鐘為一般模式上限，蒸氣加熱會縮短續航",
      "高溫蒸氣/熱水需先確認地板與塗層耐受性，不能對所有木地板泛稱安全",
      "本輪未核到台灣完整機身尺寸淨重與額定輸入，購前需確認搬運負擔和充電底座空間",
      "污水箱、滾刷及刮條仍需定期保養，非自清潔後完全免維護"
    ],
    "bestFor": "常處理廚房油污、乾固髒污，地板可使用高溫蒸氣且可等待預購交期的家庭。",
    "recommendation": "新版蒸熱雙洗參考：VaporFlow2.0、25000Pa與SensEdge刮臂有具體新設計；保留原有ACE Pro讓泡沫與蒸氣清潔路線依地板用途選擇。",
    "score": 89,
    "voltage": "機身內建可充電6300mAh軟包電池；台灣官方本型頁明列電池容量與疾速蓄熱。台灣官方販售版本；已讀官方與全國電子文字未列充電器額定輸入電壓/頻率，依台灣公司貨隨附銘牌確認，未套用海外版本。",
    "warranty": "Roborock台灣官方exact產品頁明示原廠一年保固；消耗品及非保固範圍依台灣售後條款。",
    "tags": [
      "2026新機",
      "蒸氣熱水雙洗",
      "25,000Pa",
      "AI速刮臂",
      "預購"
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
      "checkedAt": "2026-10-23",
      "note": "查台灣官方、全國電子、FindPrice F25 Ultra比較及完整型號歷史價；現價17999與預購/不同F25 Ultra WD6Y3A/耗材混列，未取得台灣WD6Y8A可重現歷史最低點，未以現價當史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"WD6Y8A\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22WD6Y8A%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"WD6Y8A\" problems",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22WD6Y8A%22%20problems",
          "targetHost": "reddit.com"
        }
      ]
    }
  },
  {
    "id": "vacuum-plusminuszero-xjc-g040",
    "category": "vacuum",
    "brand": "Plus Minus Zero",
    "model": "XJC-G040",
    "name": "輕量無線吸塵器（台灣公司貨）",
    "rank": 35,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 5216,
      "converted": 5216,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "note": "Yahoo 購物中心自營 XJC-G040 白色款單件 95 折，NT$5,216，活動至 2027/03/31 23:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不需固定安裝；使用隨附原廠AC適配器充電，依原廠說明選擇平穩乾燥位置收納。未列到府安裝服務。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAX3NA900JT0RG/000001_1773215570.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/正負零-0-XJC-G040-無線吸塵器-12101553.html",
    "buyLabel": "Yahoo 購物中心自營",
    "specs": [
      "類型：充電式無線乾式吸塵器，可組合直立／手持；台灣公司貨XJC-G040",
      "馬達／吸頭：無刷直流馬達；地板吸頭可水平伸入家具下並轉向，並非濕拖或洗地機",
      "續航：充飽標準模式約57分鐘、強力約16分鐘、超強力約11分鐘；不同檔位與使用條件不能混比",
      "集塵：0.45L集塵杯；G040專用濾網與耗材需依型號選購",
      "充電：約2.5小時；鋰離子電池，原廠AC適配器輸入100–240V／50–60Hz／0.6A，輸出DC15V／1.0A",
      "尺寸：手提組件高40.7 × 寬10 × 深13.4 cm；裝長吸頭＋地板吸頭高96.5 × 寬22 × 深13.4 cm，依官方明示軸序",
      "重量：手提組件約0.8 kg，裝長吸頭＋地板吸頭約1.2 kg；含收納架組重量約2.3 kg，不當整機操作重量",
      "使用環境：原廠規格5–35°C；電源線約1.8m",
      "配件：請向賣場確認變壓器、立架、電池、刷頭與保固卡的隨附範圍。",
      "售後：台灣總代理群光電子，所選通路1年保固；官方維修客服0800-066-006，耗材及備品可向官方客服查詢"
    ],
    "description": "清理茶几下方時，地板吸頭可以水平伸進去再轉向，繞開桌腳吸走棉絮。拆成手持機還能清理坐墊縫，標準模式充飽電約能用 57 分鐘。",
    "descriptionSources": [
      "https://plusminuszero.com.tw/shop-d.php?Key=11&W=Shop"
    ],
    "pros": [
      "長管與地板吸頭組約1.2kg，手提組件約0.8kg，重量邊界明確",
      "約2.5小時充電，標準57／強力16／超強力11分鐘可按用途比較",
      "台灣官網可查完整規格與在地維修資訊"
    ],
    "cons": [
      "0.45L集塵杯較小，大面積清潔需更頻繁清空",
      "57分鐘是標準模式，超強力模式約11分鐘",
      "乾式清掃無濕拖／自動集塵；地毯與重污需求宜先現場試用吸頭阻力與清潔效率"
    ],
    "bestFor": "需要輕量拿取、上下樓搬動或小空間日常乾式清掃，並願意手動清理集塵杯與濾網的人。",
    "recommendation": "作為輕量乾式清掃的補充比較；保留較低價的XJC-Y011，按整機重量、強力檔續航與集塵容量選擇，不以日系品牌或外觀代替吸力與地毯實測。",
    "releaseDate": "2023",
    "historicalLow": {
      "status": "found",
      "amount": 4512,
      "currency": "TWD",
      "converted": 4512,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1265876192&cgp=5490",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 正負零 XJC-G040 無線吸塵器",
      "evidenceSnippet": "momo 購物網 正負零 XJC-G040 無線吸塵器（品號 14743779）。LBJ 價格歷史顯示，2025-12-13 的最低價為 NT$4,512。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "採台灣官方直營單機，不計私人轉售與單獨電池。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。採 momo 同品號價格歷史，未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-30",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"XJC-G040\" site:mobile01.com/topicdetail.php",
          "queryUrl": "https://www.google.com/search?q=%22XJC-G040%22%20site%3Amobile01.com/topicdetail.php"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"XJC-G040\" site:ptt.cc/bbs/E-appliance/",
          "queryUrl": "https://www.google.com/search?q=%22XJC-G040%22%20site%3Aptt.cc/bbs/E-appliance/"
        }
      ]
    },
    "score": 80,
    "voltage": "台灣官方XJC-G040原廠AC適配器輸入100–240V、50/60Hz、0.6A；輸出DC15V、1.0A。使用所附台灣公司貨充電器。",
    "warranty": "台灣公司貨白色版，保固依隨附保固卡及台灣總代理群光電子條款。",
    "tags": [
      "輕量乾式",
      "手持／直立",
      "1.2kg整機",
      "0.45L",
      "台灣公司貨",
      "非洗地機"
    ]
  },
  {
    "id": "vacuum-xiaomi-f204",
    "category": "vacuum",
    "brand": "Xiaomi",
    "model": "F204",
    "name": "米家無線吸塵器 4 Pro",
    "rank": 36,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "basis": "retailer_current",
      "currency": "TWD",
      "amount": 6999,
      "converted": 6999,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome F204 品號公開報價 NT$6,999。未另扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "excluded",
      "note": "通路商品頁為吸塵器出貨，未含掛架安裝服務。附壁掛充電座與固定套件，需自行確認牆面材質與孔位。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAXAZA900KCKGP/000001_1787816254.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAXAZ-A900KCKGP",
    "buyLabel": "PChome",
    "specs": [
      "乾式無線直立／手持式，內建智慧塵量偵測與 LCD 顯示",
      "最高吸力 280 AW、最大真空壓力 27,000 Pa，依原廠測試條件",
      "180° 藍光顯塵主刷、迷你電動刷、沙發刷、寵物浮毛刷、縫隙刷與彎管",
      "3750 mAh 電池可拆換，隨附一顆。經濟模式搭縫隙刷最長 90 分鐘、地刷約 60 分鐘，地刷高功率約 12 分鐘",
      "五段過濾、H14 過濾元件，指定配件水洗後須完全乾燥",
      "重量：原廠同型號 FAQ 主機含電池 2.15 kg，裝延長桿與主地刷約 3.2 kg"
    ],
    "description": "家裡有貓狗，這組附寵物浮毛刷和沙發刷，可以分頭處理毛孩身上的浮毛與家具表面。換上藍光地刷，還能從螢幕查看地面塵量。",
    "descriptionSources": [
      "https://www.mi.com/tw/product/mijia-vacuum-cleaner-4-pro/specs/"
    ],
    "pros": [
      "藍光顯塵、智慧吸力與右側貼邊清掃",
      "電池可自行拆換，台灣官方商城有電池與濾芯",
      "彎管可深入低矮家具下，具地板、織物及寵物刷頭"
    ],
    "cons": [
      "整機接主地刷約 3.2 kg，樓層多或常手持者宜留意",
      "無自動集塵站，附壁掛式充電架需自行固定"
    ],
    "bestFor": "想用同一台乾式無線機打掃地板、沙發與寵物毛的家庭。",
    "recommendation": "約七千元乾式多刷頭選擇。比較實際拿起的重量、主刷續航及壁掛條件。",
    "score": 83,
    "voltage": "主機 DC 25.9V／800W，隨附電源供應器 AC 100–240V／50–60Hz／1.2A，可用台灣市電。",
    "warranty": "台灣小米主機 2 年維修保固，電源線 1 年，耗材與其他配件依官方條款。",
    "tags": [
      "乾式吸塵",
      "無線直立",
      "藍光顯塵",
      "可拆電池",
      "寵物浮毛"
    ],
    "releaseDate": "2026-08-28",
    "historicalLow": {
      "status": "found",
      "amount": 6159,
      "currency": "TWD",
      "converted": 6159,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAXAZ-A900KCKGP",
      "sourceTitle": "Lowcast 比價趨勢：PChome 米家無線吸塵器 4 Pro F204",
      "evidenceSnippet": "2026-12-04 重取同PChome SKU DMAXAZ-A900KCKGP，71天價格記錄最低NT$6,159，2026-12-03日點同額；12/03原頁公開單件主價、可用購買按鈕、倉庫出貨與宅配及API Qty 20互證。12/03原頁單機無線吸塵器4 Pro、280AW與隨附配件，非旁列4或4 C；小米台灣官方規格當日明示同名型號F204。主區任選1件88折6,159。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-04",
      "note": "同型號同規格新品、同一PChome SKU可驗證記錄最低。來源摘要明示71天；初始30日視窗有27筆日期（2026-11-05至2026-12-03），部分日期可能缺記錄。不保證全網或上市以來最低，不扣個人券、會員個人化折扣、點數、信用卡回饋或贈品價值。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-11-19",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com (\"F204\" OR \"米家無線吸塵器 4 Pro\") 小米",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20(%22F204%22%20OR%20%22%E7%B1%B3%E5%AE%B6%E7%84%A1%E7%B7%9A%E5%90%B8%E5%A1%B5%E5%99%A8%204%20Pro%22)%20%E5%B0%8F%E7%B1%B3"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com (\"F204\" OR \"Mijia Vacuum Cleaner 4 Pro\") Xiaomi",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20(%22F204%22%20OR%20%22Mijia%20Vacuum%20Cleaner%204%20Pro%22)%20Xiaomi"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"F204\" \"米家無線吸塵器 4 Pro\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22F204%22%20%22%E7%B1%B3%E5%AE%B6%E7%84%A1%E7%B7%9A%E5%90%B8%E5%A1%B5%E5%99%A8%204%20Pro%22"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"F204\" \"米家無線吸塵器 4 Pro\"",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22F204%22%20%22%E7%B1%B3%E5%AE%B6%E7%84%A1%E7%B7%9A%E5%90%B8%E5%A1%B5%E5%99%A8%204%20Pro%22"
        }
      ]
    }
  },
  {
    "id": "vacuum-roborock-f25-gen2-wd5m21a",
    "category": "vacuum",
    "rank": 37,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Roborock",
    "model": "WD5M21A",
    "name": "F25 GEN2 乾濕分離前驅助力洗地機（台灣110V版）",
    "price": {
      "currency": "TWD",
      "amount": 10999,
      "converted": 10999,
      "basis": "retailer_current",
      "confidence": "2026-12-03 核對原商品主區公開價與供貨條件",
      "note": "2026-12-03 Costco好市多同WD5M21A公開單品價NT$10,999（含運），已核對同SKU主商品編號、數量1與可見啟用的type=submit加入購物車；需好市多會員，未扣個人券、黑鑽、聯名卡或滿額輸碼回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "未列到府安裝；自行組裝把手及設置充電洗烘底座，預留補水、污水箱拆裝與散熱空間。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h04/h27/483940575150110.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Small-Appliances/Vacuums-Floor-Care/Roborock-Floor-Scrubber-F25-GEN2-WD5M21A/p/161292",
    "buyLabel": "Costco 好市多",
    "specs": [
      "類型：直立乾濕洗地機；台灣WD5M21A，專用多功能充電座MDS48LRR",
      "清潔：原廠標示20,000Pa、20N拖地下壓力；AI髒污檢測",
      "移動／貼地：前驅助力、大輔助輪、70°轉向；180°平躺高度12.5cm",
      "滾刷／集污：鯊齒防纏、污水箱乾濕分離；長髮防纏為實驗條件標示，仍需日常清理",
      "自清潔／烘乾：原廠標示90°C高溫清洗、90°C熱風5分鐘快烘；不是90°C熱水洗地",
      "電池：21.6V／4000mAh鋰離子；主機額定21.6V DC、18.52A",
      "尺寸：主機置於底座 長 35.2 x 寬 31.6 x 高 116.2 cm；非外箱尺寸",
      "重量：通路標示商品4.2 kg；未將含水重量或包裝重量補入",
      "電力：MDS48LRR底座110V／50–60Hz；充電0.55A、烘乾5.75A，輸出30V DC／1A",
      "隨附配件：主機、基座、濾網2個（1個已裝）、清潔毛刷；清潔液未列入此套裝",
      "保養：每次清空並沖洗污水箱、乾濕分離件，濾網依說明晾乾；只用原廠允許清潔液"
    ],
    "description": "飯粒和湯汁一起落地時，乾濕分離污水箱方便把固體殘渣另外倒掉。前驅助力讓推行省力，回座後可高溫清洗滾刷，接著用熱風快烘。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/Small-Appliances/Vacuums-Floor-Care/Roborock-Floor-Scrubber-F25-GEN2-WD5M21A/p/161292"],
    "pros": [
      "乾濕分離可分開處理固體殘渣與污水",
      "前驅助力、平躺與靈活轉向方便家具下硬地清潔",
      "台灣exact硬體與110V底座可核對，完整新品套裝含一年保固"
    ],
    "cons": [
      "Costco一位使用者反映重量與清潔感受不佳；僅單人單站，未達集中負評門檻",
      "污水箱與乾濕分離件仍需每次清理，熱洗烘不等於免維護",
      "4.2kg機身搬樓梯需考慮負擔，不能代替地毯乾吸工具",
      "前驅助力與ACE系列全向助力、泡沫／蒸氣功能不同，不能把GEN2名稱當全面升級"
    ],
    "bestFor": "以硬地為主，常清理毛髮與餐後乾濕碎屑，想將固體垃圾分離的家庭。",
    "recommendation": "先比較乾濕分離、回拉手感與污水箱維護，再決定是否需要ACE Pro泡沫或Ultra蒸氣；熱洗溫度屬底座自清潔，不可當熱水洗地能力。購前確認會員資格及底座空間。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10999,
      "currency": "TWD",
      "converted": 10999,
      "sourceUrl": "https://cost.twgoodie.com/product/161292",
      "sourceTitle": "好市多必買推薦｜Roborock F25 GEN2 WD5M21A 台灣版洗地機 #161292 網購歷史價格",
      "evidenceSnippet": "2026-10-25 的好市多 #161292 Roborock F25 GEN2 WD5M21A 台灣版洗地機 網購最低紀錄為 NT$10,999。2026-11-23 至 2026-12-28 間另有 34 天的好市多原頁顯示同價、有庫存且可加入購物車。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "以同貨號公開網購價格為準。好市多購買需會員資格，不含聯名卡、黑鑽會員回饋或個人優惠。"
    },
    "score": 84,
    "voltage": "台灣WD5M21A主機21.6V DC／4000mAh；Costco連結台灣說明書明示僅用MDS48LRR底座，額定110V AC／50–60Hz，充電0.55A、烘乾5.75A；不可套用海外MDS48HRR 220–240V版本。",
    "warranty": "Costco台灣161292 exact WD5M21A新品頁列一年保固；耗材、使用不當及維修範圍依台灣售後條款。",
    "tags": [
      "台灣公司貨",
      "乾濕分離",
      "前驅助力",
      "20,000Pa",
      "110V底座"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-11-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"F25 GEN2\" \"WD5M21A\" (問題 OR 故障 OR 心得)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22F25%20GEN2%22%20%22WD5M21A%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97%29"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"F25 GEN2\" \"WD5M21A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22F25%20GEN2%22%20%22WD5M21A%22%20%28problem%20OR%20issue%20OR%20defect%20OR%20failure%29"
        }
      ]
    }
  },
  {
    "id": "vacuum-roborock-h60-hub-plus-h9a4a",
    "category": "vacuum",
    "rank": 38,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Roborock",
    "model": "H9A4A",
    "name": "H60 Hub Plus 自動集塵半基座無線吸塵器（台灣110V版）",
    "price": {
      "currency": "TWD",
      "amount": 10099,
      "converted": 10099,
      "basis": "retailer_current",
      "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
      "note": "好市多商品 #162023，H9A4A 單件含運 NT$10,099，需具好市多會員資格。未計聯名卡及黑鑽會員回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "未列到府安裝；依說明自行組裝伸縮管、吸頭及集塵底座，需在插座旁保留取放與配件收納空間。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hd7/h19/486580192968734.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Small-Appliances/Vacuums-Floor-Care/Roborock-Cordless-Vacuum-H60-Hub-Plus/p/162023",
    "buyLabel": "Costco 好市多",
    "specs": [
      "類型：無線直立／手持乾式吸塵器＋自動集塵半基座；H60 Hub Plus主機H9A4A、底座MDS34LRR",
      "清潔：台灣官方標示最大170AW；三檔手動模式，不可吸液體",
      "主吸頭：防纏地板／地毯兩用刷、140°綠光顯塵；防纏與過濾率為原廠測試條件",
      "集塵／過濾：手動／自動集塵、2L塵袋、約10秒集塵；9錐氣旋與H13濾網，塵袋／濾網需更換維護",
      "電池／續航：可拆28.8V／2500mAh PF082ULK電池；原廠最高80分鐘為低功率條件，非強力／電動地刷實用續航",
      "尺寸：通路帶樁組合 長 35.8 x 寬 26.2 x 高 106 cm；非外箱尺寸，取放需額外空間",
      "重量：查不到明確主機淨重；通路商品重量7.3kg未分主機與基座，不當成手持重量",
      "電力：MDS34LRR底座110V／50–60Hz；充電0.6A、集塵＋充電5A，輸出34.5V DC／1A",
      "隨附配件：主機、二合一刷頭、除蟎刷、塵袋、基站、配件支架；寵物刷／軟管等未列附件另購",
      "保養：定期更換集塵袋、清理滾刷與濾網；可水洗件須依說明完全晾乾後安裝"
    ],
    "description": "吸完地毯和木地板後，放回半高基座就能把乾灰塵收進 2 公升集塵袋。防纏刷頭配有綠光，適合常要沿著沙發底下找寵物毛的家庭。",
    "descriptionSources": ["https://taiwan.roborock.com/products/roborock-h60-hub-plus"],
    "pros": [
      "放回底座後可自動集塵與充電，減少日常倒塵接觸",
      "170AW、綠光顯塵與地板／地毯兩用吸頭",
      "台灣完整新品套裝、110V自集塵底座與原廠一年保固"
    ],
    "cons": [
      "需持續購買2L集塵袋，集塵短時運作有馬達聲",
      "集塵底座佔用固定地面與插座，官方不同配置尺寸與通路帶樁量法不可混算",
      "乾式吸塵不可吸水；主機淨重未明，購前試拿床刷／高處手持負擔"
    ],
    "bestFor": "希望減少倒塵揚塵與收尾動作，同時清潔硬地、地毯及床墊的家庭。",
    "recommendation": "與保留的H60相比，重點是自集塵與170AW；仍需比較手持負擔、耗材成本和底座位置。官方不同頁面標示最高60／90天，條件與實際更袋頻率依垃圾量，不視為免維護保證。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10099,
      "currency": "TWD",
      "converted": 10099,
      "sourceUrl": "https://www.costco.com.tw/Televisions-Appliances/Small-Appliances/Vacuums-Floor-Care/Roborock-Cordless-Vacuum-H60-Hub-Plus/p/162023",
      "sourceTitle": "Costco 好市多｜Roborock H9A4A",
      "evidenceSnippet": "2026-11-29 查核 Costco 好市多 商品 162023（Roborock H9A4A），當時可下單，公開單件價 NT$10,099。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限台灣 H9A4A 與 MDS34LRR 110V 充電座組合。線上價含運，購買需會員資格。採本站歷次查核中可驗證的同款新品低點，未另扣個人券、點數或信用卡回饋。原頁售價會隨活動變動。"
    },
    "score": 84,
    "voltage": "H60 Hub Plus台灣說明書主機H9A4A額定28.8V DC／16.6A、2500mAh；專用MDS34LRR自動集塵充電座輸入110V AC／50–60Hz，充電0.6A、集塵＋充電5A，輸出34.5V DC／1A。",
    "warranty": "好市多商品頁載明原廠 1 年保固，保留台灣購買憑證，耗材另計。",
    "tags": [
      "台灣公司貨",
      "自動集塵",
      "2L塵袋",
      "170AW",
      "110V底座"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-11-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"H60 Hub Plus\" \"H9A4A\" (問題 OR 故障 OR 心得)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22H60%20Hub%20Plus%22%20%22H9A4A%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97%29"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"H60 Hub Plus\" \"H9A4A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22H60%20Hub%20Plus%22%20%22H9A4A%22%20%28problem%20OR%20issue%20OR%20defect%20OR%20failure%29"
        }
      ]
    }
  },
{
  "id": "vacuum-electrolux-efp81835s",
  "category": "vacuum",
  "brand": "Electrolux",
  "model": "EFP81835S",
  "name": "極適家居 800 自動集塵無線濕拖吸塵器（晨光白）",
  "rank": 39,
  "budget": "mid",
  "score": 85,
  "releaseDate": "找不到",
  "voltage": "台灣版手冊列充電器建議電壓 100–240V，電池額定 25.2V。集塵塔輸入電壓與頻率請依台灣版銘牌確認。",
  "warranty": "台灣伊萊克斯無線吸塵器保修兩年。充電電池、充電座、吸頭及耗材不在一般免費保修範圍內。",
  "installation": {
    "status": "not_stated",
    "note": "通路提供宅配，未列到府安裝。請在插座旁預留集塵塔及取放吸頭的空間。"
  },
  "specs": [
    "類型：無線乾式吸塵，另附水箱式旋轉濕拖吸頭",
    "自動集塵塔搭配 2L 集塵袋，機身集塵盒 0.4L",
    "兩顆可替換電池，每顆 25.2V、4,000mAh，單顆充電約 240 分鐘",
    "單電池低速吸地最長 45 分鐘，雙電池手持最低檔合計最長 180 分鐘",
    "附拋光滾刷、毛髮截斷、UV 床墊與濕拖吸頭",
    "收納尺寸：寬 26 x 深 36 x 高 97.8 cm（含集塵塔）"
  ],
  "description": "週末想一次清床墊、吸地板再濕拖，這組有床墊吸頭、旋轉濕拖吸頭和兩顆可替換電池。收回集塵塔後，灰塵會自動集中到袋內。",
  "descriptionSources": [
    "https://www.electrolux.com.tw/appliances/cordless-vacuums/efp81835s/"
  ],
  "pros": [
    "雙電池可輪替，吸完客廳後能接著清理其他房間",
    "附床墊吸頭與毛髮截斷吸頭，能分開清潔寢具和地面"
  ],
  "cons": [
    "拖布要另行清洗，集塵袋需定期更換",
    "有買家覺得手持偏重，長時間清潔高處前建議先試握"
  ],
  "bestFor": "以乾式吸塵為主，想減少倒灰次數，偶爾需要擦拭硬地板的家庭。",
  "recommendation": "評估整屋吸地時間時，先用單顆電池低速 45 分鐘估算。若常要收集湯汁和濕碎屑，可比較有獨立污水箱的 EFW81713。",
  "tags": [
    "自動集塵",
    "雙電池",
    "旋轉濕拖",
    "UV 床墊吸頭"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 11111,
    "converted": 11111,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome EFP81835S 品號公開折扣價 NT$11,111。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://www.electrolux.com.tw/globalassets/appliances/vacuum-cleaner/efp81835s/2406178xgb.png?width=375",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAXBD-A900JXCLO",
  "buyLabel": "PChome 24h購物",
  "historicalLow": {
    "status": "found",
    "amount": 11111,
    "currency": "TWD",
    "converted": 11111,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAXBD-A900JXCLO",
    "sourceTitle": "Lowcast｜PChome DMAXBD-A900JXCLO 伊萊克斯 EFP81835S",
    "evidenceSnippet": "同一單機刊登的 93 天紀錄顯示，2026 年 10 月 22 日為 14,900 元，10 月 23 日起至 12 月 23 日最低 11,111 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-24",
    "note": "此價在最近 30 天多次出現，可等合適的配送時段再買。未計贈品、點數及個人回饋，無法回溯每天的庫存。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-24",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"EFP81835S\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22EFP81835S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"EFP81835S\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22EFP81835S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"EFP81835S\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22EFP81835S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"EFP81835S\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22EFP81835S%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"EFP81835S\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22EFP81835S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"EFP81835S\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22EFP81835S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"EFP81835S\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22EFP81835S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"EFP81835S\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22EFP81835S%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"EFP81835S\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22EFP81835S%22"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMAXBD-A900JXCLO",
    "value": 4.9,
    "count": 116,
    "checkedAt": "2026-12-28"
  }
},
{
  "id": "vacuum-electrolux-efw81713",
  "category": "vacuum",
  "brand": "Electrolux",
  "model": "EFW81713",
  "name": "極適家居 800 三合一熱烘吸拖洗地機（冷峽灰）",
  "rank": 40,
  "budget": "mid",
  "score": 84,
  "releaseDate": "找不到",
  "voltage": "台灣版手冊建議充電器使用 110V，電池額定 21.6V。電源頻率未明列，請確認充電座銘牌。",
  "warranty": "台灣伊萊克斯洗地機保修一年。充電電池、充電座、水箱、滾刷及耗材不在一般免費保修範圍內。",
  "installation": {
    "status": "not_stated",
    "note": "通路提供宅配，未列到府安裝。請預留充電座、吸頭及水箱拆洗空間。"
  },
  "specs": [
    "類型：雙滾刷洗地機，可換 LED 地板吸頭乾吸或拆成手持吸塵器",
    "洗地最長 35 分鐘，原廠測試在 25 分鐘時需補水",
    "淨水箱 0.65L，污水箱 0.57L，乾吸集塵盒 0.4L",
    "雙滾刷每分鐘 700 轉，回座可自清潔並以 70°C 熱風烘乾滾刷",
    "21.6V、4,300mAh 鋰電池，充電約 270 分鐘",
    "尺寸：寬 28.5 x 深 21.6 x 高 110 cm",
    "重量：5.19 kg（整機淨重）"
  ],
  "description": "廚房用雙滾刷洗地，臥室換照明地刷乾吸，車內再拆成手持機清理座椅。洗地後可讓底座自動清洗滾刷，再用約 70°C 熱風烘乾。",
  "descriptionSources": [
    "https://www.electrolux.com.tw/appliances/wet-dry-vacuum/efw81713/"
  ],
  "pros": [
    "淨水、污水分開收集，髒污感測可調整吸力",
    "滾刷可在充電座上清洗和熱風烘乾"
  ],
  "cons": [
    "整機重逾 5 公斤，跨樓層搬動要考量負擔",
    "使用後仍要倒掉污水並清洗水箱，長時間洗地需中途補水"
  ],
  "bestFor": "常清理餐桌下濕碎屑，同時希望保留地板乾吸和局部手持功能的家庭。",
  "recommendation": "需要回收地面液體時選雙滾刷洗地頭。70°C 指回座烘乾滾刷的熱風溫度，地板清潔用水的溫度另依原廠說明。",
  "tags": [
    "雙滾刷",
    "乾濕兩用",
    "熱風烘乾",
    "可拆手持"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 7111,
    "converted": 7111,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome EFW81713 單件折扣價 NT$7,111。冷峽灰單件優惠，活動至 2027/01/31 23:59:59（台灣時間）。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://www.electrolux.com.tw/globalassets/appliances/vacuum-cleaner/efw81713/efw81713-fr-1500.png?width=375",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAXBD-A900KCKBU",
  "buyLabel": "PChome 24h購物",
  "historicalLow": {
    "status": "found",
    "amount": 7111,
    "currency": "TWD",
    "converted": 7111,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAXBD-A900KCKBU",
    "sourceTitle": "Lowcast｜PChome DMAXBD-A900KCKBU 伊萊克斯 EFW81713 冷峽灰",
    "evidenceSnippet": "同一台灣新品刊登的 90 天紀錄顯示，2026 年 12 月 15 日及 17 日均為 7,111 元，16 日回到 7,888 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-24",
    "note": "同款折扣曾多次出現。採歷史刊登紀錄，無法確認當日庫存，未計個人折價券、點數及刷卡回饋。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-24",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"EFW81713\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22EFW81713%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"EFW81713\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22EFW81713%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"EFW81713\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22EFW81713%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"EFW81713\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22EFW81713%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"EFW81713\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22EFW81713%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"EFW81713\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22EFW81713%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"EFW81713\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22EFW81713%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"EFW81713\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22EFW81713%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"EFW81713\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22EFW81713%22"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMAXBD-A900KCKBU",
    "value": 5,
    "count": 33,
    "checkedAt": "2026-12-26"
  }
},
{
  "id": "vacuum-dreame-v50-pro",
  "brand": "Dreame",
  "category": "vacuum",
  "model": "V50 Pro",
  "name": "主動式割毛無線吸塵器（收納充電座版）",
  "rank": 41,
  "score": 85,
  "budget": "mid",
  "specs": [
    "乾式手持吸塵器 VXV11A，Pro 版額定功率 620W，最高吸力 220 AW",
    "台灣版 VSRX 貼邊割毛軟絨地刷、140° 綠光顯塵、髒污感測及自動調節吸力",
    "集塵桶 0.5 L，可拆式電池，原廠標示最長續航 90 分鐘，充電約 4 小時",
    "尺寸：含收納充電座 29 × 35.5 × 110 cm，電源線長 150 cm",
    "重量：原廠標示機身 1.6 kg，未另列裝上地刷和延長管後的總重"
  ],
  "description": "家裡有人留長髮，軟絨地刷能主動切斷纏上的髮絲。沿著床邊吸地時，綠光協助找出灰塵，機身會依髒污調整吸力，收納座也能充電。",
  "descriptionSources": ["https://www.dreametech.com.tw/products/dreame-v50-pro"],
  "pros": [
    "割毛地刷與可換式電池適合長髮或有寵物的家庭",
    "可換用除蟎刷、軟毛刷與萬用吸頭清潔布面及窄縫"
  ],
  "cons": [
    "無自動集塵功能，無法共用 S50 Station 集塵座",
    "一般地刷只適合乾燥表面，最高吸力下的可用時間短於標示最長續航"
  ],
  "bestFor": "想清理長髮、寵物毛和家具縫隙，能接受手動倒灰的人。",
  "recommendation": "平常以乾吸為主可選這組。若需要回收地上液體，先確認另購模組的適用範圍，標準地刷不可直接吸水。",
  "tags": [
    "乾式吸塵",
    "主動割毛",
    "可拆電池",
    "收納充電座"
  ],
  "voltage": "主機 28.8V，台灣版變壓器 XHD045-340090TWV 輸入 100–240V／50–60Hz，輸出 34V／0.9A。",
  "warranty": "追覓台灣官網單機頁列 24 個月原廠保固，其他通路可能不同。電池適用期間及耗材排除項目依訂單與保固條款。",
  "installation": {
    "status": "not_stated",
    "note": "使用收納充電座，需在插座旁預留擺放與抽取空間。未列到府組裝，另購模組及服務費另計。"
  },
  "releaseDate": "找不到",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 7911,
    "converted": 7911,
    "basis": "retailer_current",
    "confidence": "2026-12-25 核對台灣官方商品頁、公開售價與可購狀態",
    "note": "台灣官網單購收納充電座版，不採購買其他主商品才享有的加購價。吸水洗地模組另售。"
  },
  "image": "https://img.shoplineapp.com/media/image_clips/6ac4b82e450c441d2d022ebd/original.jpg?1791277102=&owner_id=61dbf2e6069266001658ea21",
  "buyUrl": "https://www.dreametech.com.tw/products/dreame-v50-pro",
  "buyLabel": "追覓台灣官方商城",
  "historicalLow": {
    "status": "found",
    "amount": 7911,
    "currency": "TWD",
    "converted": 7911,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAXB2-A900KPIBL",
    "sourceTitle": "Lowcast｜PChome DMAXB2-A900KPIBL 追覓 V50 Pro 主動式割毛手持吸塵器",
    "evidenceSnippet": "PChome 同一 V50 Pro 新品刊登的 34 天紀錄，2026 年 12 月 21、22 日均為 7,911 元，23 日回到 7,980 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-25",
    "note": "採台灣同款單機歷史刊登價，未能確認當日庫存。其他主商品的加購折扣、個人券、點數及刷卡回饋不計。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-25",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com Dreame \"V50 Pro\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20Dreame%20%22V50%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Dreame \"V50 Pro\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20Dreame%20%22V50%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Dreame \"V50 Pro\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20Dreame%20%22V50%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com Dreame \"V50 Pro\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20Dreame%20%22V50%20Pro%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com Dreame \"V50 Pro\" 吸塵器",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20Dreame%20%22V50%20Pro%22%20%E5%90%B8%E5%A1%B5%E5%99%A8"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Dreame \"V50 Pro\" 吸塵器",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20Dreame%20%22V50%20Pro%22%20%E5%90%B8%E5%A1%B5%E5%99%A8"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Dreame \"V50 Pro\" 吸塵器",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20Dreame%20%22V50%20Pro%22%20%E5%90%B8%E5%A1%B5%E5%99%A8"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Dreame V50 Pro\" cordless vacuum failure",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Dreame%20V50%20Pro%22%20cordless%20vacuum%20failure"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"追覓\" \"V50 Pro\" 割毛 災情",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22%E8%BF%BD%E8%A6%93%22%20%22V50%20Pro%22%20%E5%89%B2%E6%AF%9B%20%E7%81%BD%E6%83%85"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"追覓\" \"V50 Pro\" 割毛 災情",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22%E8%BF%BD%E8%A6%93%22%20%22V50%20Pro%22%20%E5%89%B2%E6%AF%9B%20%E7%81%BD%E6%83%85"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"追覓\" \"V50 Pro\" 割毛",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22%E8%BF%BD%E8%A6%93%22%20%22V50%20Pro%22%20%E5%89%B2%E6%AF%9B"
      }
    ]
  }
}
]);
})();
