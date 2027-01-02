(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("bidet", [
  {
    "id": "bidet-toto-s2",
    "category": "bidet",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "brand": "TOTO",
    "model": "TCF8342TW S2",
    "name": "WASHLET 溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 9900,
      "converted": 9900,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 PChome 同TCF8342TW S2公開價NT$9,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DPAL2NA900HYYVV/000001_1732173829.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAL2N-A900HYYVV",
    "buyLabel": "PChome",
    "specs": [
      "溫水洗淨",
      "溫熱無縫便座",
      "噴嘴自潔",
      "基本安裝需確認",
      "尺寸：寬 46.2 x 深 53.1 x 高 13.1 cm"
    ],
    "description": "便座接縫容易藏污，平時想少刷幾道縫隙，可選這款無縫溫熱便座。除了溫水沖洗，也有噴嘴自潔功能，適合家人共用的浴室。",
    "descriptionSources": ["https://www.twtoto.com.tw/product-detail.aspx?device=mobile&id=2957&mid=2", "https://24h.pchome.com.tw/prod/DPAL2N-A900HYYVV"],
    "pros": [
      "品牌與維修安心",
      "功能完整不過度昂貴"
    ],
    "cons": [
      "需確認馬桶尺寸",
      "安裝與插座可能另計"
    ],
    "bestFor": "首次安裝免治、重視品牌安心。",
    "recommendation": "綜合推薦：TOTO S2 安裝尺寸、零件與售後最安心，價格比高階款親民，長期使用風險最低。",
    "score": 93,
    "voltage": "110V 台灣公司貨，浴廁需有安全插座",
    "warranty": "台灣保固",
    "tags": [
      "WASHLET",
      "中階",
      "安心牌"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 9111,
      "currency": "TWD",
      "converted": 9111,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAL2N-A900HYYVV",
      "sourceTitle": "Lowcast 比價趨勢：PChome TOTO TCF8342TW S2 WASHLET 溫水洗淨便座(智慧洗淨/溫熱無縫便座/免治馬桶座/S2)",
      "evidenceSnippet": "Lowcast 同一刊登 DPAL2N-A900HYYVV 於 2026-11-03 收盤價為 NT$9,111。當日 PChome 同 SKU 公開價格同值，API Qty 20。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-16",
      "note": "同型號新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TOTO TCF8342TW S2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOTO%20TCF8342TW%20S2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOTO TCF8342TW S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOTO%20TCF8342TW%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOTO TCF8342TW S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOTO%20TCF8342TW%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOTO TCF8342TW S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOTO%20TCF8342TW%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOTO TCF8342TW S2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOTO%20TCF8342TW%20S2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPAL2N-A900HYYVV",
      "value": 5,
      "count": 4,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "bidet-toto-c2",
    "category": "bidet",
    "rank": 2,
    "budget": "value",
    "channel": "tw",
    "brand": "TOTO",
    "model": "TCF23710ATW C2",
    "name": "WASHLET 溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 8990,
      "converted": 8990,
      "confidence": "2026-11-30 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-11-30 PChome 同TCF23710ATW C2公開價NT$8,990，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DEDW0RA900I2TTG/000001_1764912449.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEDW0R-A900I2TTG",
    "buyLabel": "PChome",
    "specs": [
      "溫水洗淨",
      "噴嘴自潔",
      "溫熱便座",
      "標準款",
      "尺寸：寬 47.3 x 深 53.1 x 高 16.8 cm"
    ],
    "description": "冬天起床怕坐到冰冷的馬桶圈，C2 標準款提供溫熱便座和溫水沖洗。機身寬 47.3 公分，旁邊緊鄰洗手台時要先量好間距。",
    "descriptionSources": ["https://www.twtoto.com.tw/product-detail.aspx?device=mobile&id=2680&mid=2", "https://24h.pchome.com.tw/prod/DEDW0R-A900I2TTG"],
    "pros": [
      "價格較低",
      "TOTO 品牌安心"
    ],
    "cons": [
      "高階除臭/遙控功能較少",
      "仍需確認安裝條件"
    ],
    "bestFor": "預算一萬元內、想要 TOTO 基本款。",
    "recommendation": "小預算選 TOTO 時，C2 是務實入口。",
    "score": 89,
    "voltage": "110V 台灣公司貨，浴廁需有安全插座",
    "warranty": "台灣保固",
    "tags": [
      "入門",
      "WASHLET",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 7556,
      "currency": "TWD",
      "converted": 7556,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1132502153&cgp=8990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【TOTO】C2 基本款 溫水洗淨便座 TCF23710ATW(噴嘴自潔/智慧洗淨/溫熱便座/WASHLET/免治馬桶座)",
      "evidenceSnippet": "LBJ 既有 momo TOTO TCF23710ATW C2 同一 PID 的公開歷史曲線於 2026-11-11 顯示 NT$7,556。LBJ 同款比價刊登標示單件折 NT$434，momo 品號 10280729 對應同一款便座。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-13",
      "note": "同型號單機新品單件活動價，未含安裝。momo 商品頁目前促銷金額未獨立重現。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TOTO TCF23710ATW C2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOTO%20TCF23710ATW%20C2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOTO TCF23710ATW C2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOTO%20TCF23710ATW%20C2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOTO TCF23710ATW C2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOTO%20TCF23710ATW%20C2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOTO TCF23710ATW C2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOTO%20TCF23710ATW%20C2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOTO TCF23710ATW C2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOTO%20TCF23710ATW%20C2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DEDW0R-A900I2TTG",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "bidet-panasonic-pstk09",
    "category": "bidet",
    "rank": 3,
    "budget": "value",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "DL-PSTK09TWW",
    "name": "瞬熱式溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 8990,
      "converted": 8990,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "PChome 24h DL-PSTK09TWW 單件 NT$8,990。台灣版，標題列 DL-PSTK09TWW-TW，規格欄列 DL-PSTK09TWW，含基本安裝。未扣點數、個人券或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAL8LA900H03A0/000001_1760407099.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL8L-A900H03A0",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "瞬熱式",
      "溫水洗淨",
      "基本安裝",
      "省電",
      "尺寸：寬 46.5 x 深 51.7 x 高 11.2 cm"
    ],
    "description": "家人早上接連使用浴室，瞬熱式便座會在沖洗時加熱用水，省去等待整桶水回溫的時間。機身高 11.2 公分，換裝前記得核對馬桶孔距。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/health/toilet/hotinstant/dl-pstk09tww-tw.html", "https://24h.pchome.com.tw/prod/DMAL8L-A900H03A0"],
    "pros": [
      "瞬熱省電",
      "Panasonic 售後普及"
    ],
    "cons": [
      "設計感普通",
      "高階功能較少"
    ],
    "bestFor": "一萬元內、重視瞬熱與品牌售後。",
    "recommendation": "若偏好家電品牌售後，Panasonic 瞬熱款很有 CP 值。",
    "score": 88,
    "voltage": "110V 台灣公司貨，浴廁需有安全插座",
    "warranty": "PChome 規格列保固 1 年，適用範圍依 Panasonic 台灣保證書。",
    "tags": [
      "瞬熱",
      "節能",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 7911,
      "currency": "TWD",
      "converted": 7911,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAL8L-A900H03A0",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Panasonic DL-PSTK09TWW-TW 瞬熱式溫水洗淨便座",
      "evidenceSnippet": "PChome DMAL8L-A900H03A0 的Panasonic DL-PSTK09TWW-TW 瞬熱式溫水洗淨便座，Lowcast 共記錄 78 天，2026-12-13 的價格為期間最低 NT$7,911。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "同一台灣版含基本安裝，現場追加項目另計。採通路公開價格紀錄，未另扣個人券、點數及刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic DL-PSTK09TWW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20DL-PSTK09TWW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic DL-PSTK09TWW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20DL-PSTK09TWW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic DL-PSTK09TWW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20DL-PSTK09TWW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic DL-PSTK09TWW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20DL-PSTK09TWW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic DL-PSTK09TWW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20DL-PSTK09TWW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含基本安裝，另確認馬桶尺寸、進水接頭、插座位置與額外施工費。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAL8L-A900H03A0",
      "value": 4.7,
      "count": 67,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "bidet-kohler-c3430",
    "category": "bidet",
    "rank": 4,
    "budget": "mid",
    "channel": "tw",
    "brand": "KOHLER",
    "model": "C3-430",
    "name": "瞬熱式電腦免治馬桶蓋",
    "price": {
      "currency": "TWD",
      "amount": 12900,
      "converted": 12900,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "note": "PChome 新商品編號 DMALE4-A900FQOYE 原頁明示「C3-430 瞬熱式電腦免治馬桶蓋(三檔溫控/UV除菌/免治馬桶座)」，網路價 12900元，可加入購物車，API 庫存 8。金額未扣會員券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DEDW1HA900FW2KD/000001_1672380333.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMALE4-A900FQOYE",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "瞬熱式",
      "UV 除菌",
      "三檔溫控",
      "不鏽鋼噴嘴",
      "尺寸：查不到"
    ],
    "description": "共用浴室時每個人喜歡的溫度不同，可從三檔溫控中選擇。這款瞬熱式免治便座使用不鏽鋼噴嘴，另有紫外線除菌功能。",
    "descriptionSources": ["https://www.kohler.com.tw/binaries/content/assets/related-documents-for-literature/tw-2025-2026%E5%9E%8B%E9%8C%84-0508_small-file.pdf", "https://www.momoshop.com.tw/TP/TP0000328/goodsDetail/TP00003280000007?entpCode=TP0000328", "https://24h.pchome.com.tw/prod/DMALE4-A900FQOYE"],
    "pros": [
      "質感佳",
      "UV 除菌加分"
    ],
    "cons": [
      "價格高於入門",
      "需確認座型相容"
    ],
    "bestFor": "重視衛浴品牌與外觀質感。",
    "recommendation": "衛浴整體質感優先，KOHLER 比家電品牌更搭配裝潢。",
    "score": 86,
    "voltage": "110V 台灣通路，浴廁需有安全插座",
    "warranty": "依通路",
    "tags": [
      "UV",
      "衛浴品牌",
      "瞬熱"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 11599,
      "currency": "TWD",
      "converted": 11599,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1153768396&cgp=12900",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜PChome 24h 購物 KOHLER C3-430 瞬熱式免治馬桶蓋",
      "evidenceSnippet": "PChome 24h 購物 KOHLER C3-430 瞬熱式免治馬桶蓋（品號 DMALE4-A900FQOYE）。LBJ 價格歷史顯示，2025-01-25 的最低價為 NT$11,599。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "同一 PChome 品號，限三檔溫控與 UV 除菌版，不包含馬桶本體。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"KOHLER C3-430\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22KOHLER%20C3-430%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"KOHLER C3-430\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22KOHLER%20C3-430%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"KOHLER C3-430\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22KOHLER%20C3-430%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"KOHLER C3-430\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22KOHLER%20C3-430%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"KOHLER C3-430\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22KOHLER%20C3-430%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "bidet-extra-6-dmal6w-a900jnqf2",
    "category": "bidet",
    "rank": 6,
    "budget": "premium",
    "channel": "tw",
    "brand": "TOTO",
    "model": "TCF47160GTW S7",
    "name": "S7 輕奢款 WASHLET 溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 23900,
      "converted": 23900,
      "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
      "note": "2026-12-21 PChome 同TCF47160GTW S7公開價NT$23,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAL6WA900JNQF2/000001_1783412715.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JNQF2",
    "buyLabel": "PChome",
    "specs": [
      "WASHLET",
      "電解除菌水",
      "溫熱便座",
      "S7 輕奢款",
      "尺寸：寬 38.3 x 深 53 x 高 10.3 cm"
    ],
    "description": "馬桶後方空間有限又想保留簡潔外觀，S7 輕奢款機身高 10.3 公分。溫熱便座搭配溫水洗淨，另有電解除菌水協助日常清潔。",
    "descriptionSources": ["https://www.twtoto.com.tw/product-detail.aspx?id=2931&mid=2", "https://24h.pchome.com.tw/prod/DMAL6W-A900JNQF2"],
    "pros": [
      "舒適度升級明顯",
      "高階款除菌、除臭與遙控功能完整"
    ],
    "cons": [
      "需確認馬桶尺寸與插座位置",
      "安裝費與基本安裝範圍需看通路"
    ],
    "bestFor": "浴廁已有安全插座，想升級溫水洗淨、除臭或暖風烘乾的人。",
    "recommendation": "同類推薦：補入 TOTO、Panasonic、KOHLER 不同功能帶，方便看安裝與保固。",
    "score": 87,
    "voltage": "110V 台灣通路，浴廁需有安全插座",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "TOTO",
      "除菌",
      "高階"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 22911,
      "currency": "TWD",
      "converted": 22911,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JNQF2",
      "sourceTitle": "PChome｜TOTO TCF47160GTW S7",
      "evidenceSnippet": "2026-12-04 查核 PChome 商品 DMAL6W-A900JNQF2（TOTO TCF47160GTW S7），同款新品公開單件價 NT$22,911，當時庫存 4 件。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限 S7 輕奢款便座，未含安裝。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TOTO TCF47160GTW S7\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOTO%20TCF47160GTW%20S7%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOTO TCF47160GTW S7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOTO%20TCF47160GTW%20S7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOTO TCF47160GTW S7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOTO%20TCF47160GTW%20S7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOTO TCF47160GTW S7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOTO%20TCF47160GTW%20S7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOTO TCF47160GTW S7\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOTO%20TCF47160GTW%20S7%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JNQF2",
      "value": 5,
      "count": 4,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "bidet-extra-7-dmal6i-a900jewps",
    "category": "bidet",
    "rank": 7,
    "budget": "mid",
    "channel": "tw",
    "brand": "TOTO",
    "model": "TCF24460ATW C5",
    "name": "C5 藏線式 WASHLET 溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 25500,
      "converted": 25500,
      "confidence": "2027-01-01 核對高雄永興照明同款商品及購買選項",
      "note": "高雄永興照明 TCF24460ATW C5 單件 NT$25,500。藏線式便座單件，須搭配指定馬桶。安裝、配送地區與加價項目請先確認。",
      "basis": "retailer_current"
    },
    "image": "https://cdn-general.cybassets.com/media/W1siZiIsIjI1MzYzL3Byb2R1Y3RzLzY2NjYwMjUwLzE3NzM2NTA0ODhfN2QyYmZhZTVlYjFmODExZTkyMTguanBlZyJdLFsicCIsInRodW1iIiwiNjAweDYwMCJdXQ.jpeg?sha=b305660cbe3a9895",
    "buyUrl": "https://www.168-lighting.com/products/toto-tcf24460atw-%E6%BA%AB%E6%B0%B4%E6%B4%97%E6%B7%A8%E4%BE%BF%E5%BA%A7-%E9%9B%BB%E8%85%A6%E5%85%8D%E6%B2%BB%E9%A6%AC%E6%A1%B6%E5%BA%A7%E9%AB%98%E9%9B%84%E6%B0%B8%E8%88%88%E7%85%A7%E6%98%8E",
    "buyLabel": "高雄永興照明",
    "specs": [
      "WASHLET",
      "噴嘴自潔",
      "溫熱便座",
      "藏線式",
      "尺寸：寬 38.3 x 深 53 x 高 14.7 cm"
    ],
    "description": "浴室翻修想把便座線路藏起來，這款 C5 需搭配指定馬桶才能藏線。便座深 53 公分，選購時可先對照原廠搭配表與現場孔位。",
    "descriptionSources": [
      "https://www.168-lighting.com/products/toto-tcf24460atw-%E6%BA%AB%E6%B0%B4%E6%B4%97%E6%B7%A8%E4%BE%BF%E5%BA%A7-%E9%9B%BB%E8%85%A6%E5%85%8D%E6%B2%BB%E9%A6%AC%E6%A1%B6%E5%BA%A7%E9%AB%98%E9%9B%84%E6%B0%B8%E8%88%88%E7%85%A7%E6%98%8E"
    ],
    "pros": [
      "舒適度升級明顯",
      "高階款除菌、除臭與遙控功能完整"
    ],
    "cons": [
      "需確認馬桶尺寸與插座位置",
      "安裝費與基本安裝範圍需看通路"
    ],
    "bestFor": "浴廁已有安全插座，想升級溫水洗淨、除臭或暖風烘乾的人。",
    "recommendation": "同類推薦：補入 TOTO、Panasonic、KOHLER 不同功能帶，方便看安裝與保固。",
    "score": 86,
    "voltage": "110V 台灣通路，浴廁需有安全插座",
    "warranty": "高雄永興照明標示保固依原廠公告，先核對適配馬桶、安裝區域及台灣保固條件。",
    "tags": [
      "TOTO",
      "藏線",
      "均衡"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ TOTO TCF24460ATW C5: PCHome購物 TOTO TCF24460ATW C5-藏線式 WASHLET 溫水洗淨便座(噴嘴自潔/智慧洗淨/溫熱便座/C5) 型號/規格不相符；LBJ TOTO TCF24460ATW C5: Yahoo拍賣 - DIY居家生活館 (1901個評價) 【超值精選】TOTO 馬桶蓋 TCF24460ATW C5 WASHLET 電腦免治馬桶座|抗菌|溫水|溫座|遙控款 型號/規格不相符；LBJ TOTO TCF24460ATW C5: Yahoo拍賣 - 鑫欣廚房衛浴精品專賣店 (48個評價) 鑫欣◎廚具衛浴第一選擇◎TOTO原廠衛洗麗免治馬桶座C5系列-TCF24410ATW/TCF24460ATW 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TOTO TCF24460ATW C5\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOTO%20TCF24460ATW%20C5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOTO TCF24460ATW C5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOTO%20TCF24460ATW%20C5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOTO TCF24460ATW C5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOTO%20TCF24460ATW%20C5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOTO TCF24460ATW C5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOTO%20TCF24460ATW%20C5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOTO TCF24460ATW C5\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOTO%20TCF24460ATW%20C5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "購買頁未明示安裝費是否包含在售價內。須先核對馬桶型號、插座與供水條件，偏遠地區、部分宜花東及離島不在配送安裝範圍內。"
    }
  },
  {
    "id": "bidet-extra-8-dmal6w-a900jvx5o",
    "category": "bidet",
    "rank": 8,
    "budget": "mid",
    "channel": "tw",
    "brand": "TOTO",
    "model": "TCF34461GTW S5",
    "name": "S5 除菌溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 17900,
      "converted": 17900,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 PChome 同TCF34461GTW S5公開價NT$17,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAL6WA900JVX5O/000001_1775638184.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JVX5O",
    "buyLabel": "PChome",
    "specs": [
      "電解除菌水",
      "強力除臭",
      "無線遙控",
      "WASHLET",
      "尺寸：寬 38.2 x 深 53.3 x 高 13.9 cm"
    ],
    "description": "馬桶緊靠牆面，坐著不容易轉身找按鍵，可用無線遙控器操作 S5。便座有強力除臭及電解除菌水功能，適合家人輪流使用。",
    "descriptionSources": ["https://www.twtoto.com.tw/product-detail.aspx?device=desktop&id=2969&mid=2", "https://24h.pchome.com.tw/prod/DMAL6W-A900JVX5O"],
    "pros": [
      "舒適度升級明顯",
      "高階款除菌、除臭與遙控功能完整"
    ],
    "cons": [
      "需確認馬桶尺寸與插座位置",
      "安裝費與基本安裝範圍需看通路"
    ],
    "bestFor": "浴廁已有安全插座，想升級溫水洗淨、除臭或暖風烘乾的人。",
    "recommendation": "同類推薦：補入 TOTO、Panasonic、KOHLER 不同功能帶，方便看安裝與保固。",
    "score": 85,
    "voltage": "110V 台灣通路，浴廁需有安全插座",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "TOTO",
      "除臭",
      "遙控"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 17005,
      "currency": "TWD",
      "converted": 17005,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JVX5O",
      "sourceTitle": "TOTO TCF34461GTW S5 原商品頁",
      "evidenceSnippet": "2026-12-13 原商品主標題：S5 除菌溫水洗淨便座 TCF34461GTW(電解除菌水/強力除臭/無線遙控/WASHLET/免治馬桶座)；PChome DMAL6W-A900JVX5O 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 20；採公開價 NT$17,005。 TOTO S5 與 TCF34461GTW 同列主標，95 折為網路價 17,900 × 0.95，主區明示折扣價 17,005 元。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-13",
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
          "query": "site:reddit.com \"TOTO TCF34461GTW S5\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOTO%20TCF34461GTW%20S5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOTO TCF34461GTW S5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOTO%20TCF34461GTW%20S5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOTO TCF34461GTW S5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOTO%20TCF34461GTW%20S5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOTO TCF34461GTW S5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOTO%20TCF34461GTW%20S5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOTO TCF34461GTW S5\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOTO%20TCF34461GTW%20S5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JVX5O",
      "value": 5,
      "count": 8,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "bidet-extra-9-dmal6w-a900jw0lw",
    "category": "bidet",
    "rank": 9,
    "budget": "mid",
    "channel": "tw",
    "brand": "TOTO",
    "model": "TCF33161GTW S2",
    "name": "S2 標準款除菌溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 11900,
      "converted": 11900,
      "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
      "note": "2026-12-21 PChome 同TCF33161GTW S2公開價NT$11,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAL6WA900JW0LW/000001_1775705407.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JW0LW",
    "buyLabel": "PChome",
    "specs": [
      "電解除菌水",
      "智慧洗淨",
      "溫熱便座",
      "標準款",
      "尺寸：寬 46.9 x 深 53.3 x 高 13.9 cm"
    ],
    "description": "更換舊馬桶蓋時若想兼顧暖座和噴嘴清潔，這款 S2 標準型有溫熱便座與電解除菌水。機身寬 46.9 公分，須留意兩側可用空間。",
    "descriptionSources": ["https://www.twtoto.com.tw/product-detail.aspx?id=2978&mid=2", "https://24h.pchome.com.tw/prod/DMAL6W-A900JW0LW"],
    "pros": [
      "舒適度升級明顯",
      "高階款除菌、除臭與遙控功能完整"
    ],
    "cons": [
      "需確認馬桶尺寸與插座位置",
      "安裝費與基本安裝範圍需看通路"
    ],
    "bestFor": "浴廁已有安全插座，想升級溫水洗淨、除臭或暖風烘乾的人。",
    "recommendation": "同類推薦：補入 TOTO、Panasonic、KOHLER 不同功能帶，方便看安裝與保固。",
    "score": 84,
    "voltage": "110V 台灣通路，浴廁需有安全插座",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "TOTO",
      "標準",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 11300,
      "currency": "TWD",
      "converted": 11300,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JW0LW",
      "sourceTitle": "PChome｜TOTO TCF33161GTW S2",
      "evidenceSnippet": "2026-11-12 查核 PChome 商品 DMAL6W-A900JW0LW（TOTO TCF33161GTW S2），同款新品公開單件價 NT$11,300，當時庫存 4 件。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限標準款便座，需自行安裝，排除其他 S2 型號。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TOTO TCF33161GTW S2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOTO%20TCF33161GTW%20S2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOTO TCF33161GTW S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOTO%20TCF33161GTW%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOTO TCF33161GTW S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOTO%20TCF33161GTW%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOTO TCF33161GTW S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOTO%20TCF33161GTW%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOTO TCF33161GTW S2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOTO%20TCF33161GTW%20S2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JW0LW",
      "value": 5,
      "count": 8,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "bidet-extra-10-dmal6i-a900jekad",
    "category": "bidet",
    "rank": 10,
    "budget": "premium",
    "channel": "tw",
    "brand": "TOTO",
    "model": "TCF47360GTW S7",
    "name": "S7 旗艦款 WASHLET 溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 34900,
      "converted": 34900,
      "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
      "note": "2026-12-21 PChome 同TCF47360GTW S7公開價NT$34,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAL6IA900JEKAD/000001_1783410655.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL6I-A900JEKAD",
    "buyLabel": "PChome",
    "specs": [
      "WASHLET",
      "噴嘴自潔",
      "溫熱便座",
      "旗艦款",
      "尺寸：寬 38.3 x 深 53 x 高 10.3 cm"
    ],
    "description": "希望進出浴室少彎腰掀蓋，S7 旗艦款能自動開閉便蓋。沖洗用水採瞬間加熱，洗後可用暖風烘乾，便座和便蓋也能拆下清潔。",
    "descriptionSources": [
      "https://www.twtoto.com.tw/product-detail.aspx?id=2930&mid=2",
      "https://24h.pchome.com.tw/prod/DMAL6I-A900JEKAD"
    ],
    "pros": [
      "舒適度升級明顯",
      "高階款除菌、除臭與遙控功能完整"
    ],
    "cons": [
      "需確認馬桶尺寸與插座位置",
      "安裝費與基本安裝範圍需看通路"
    ],
    "bestFor": "浴廁已有安全插座，想升級溫水洗淨、除臭或暖風烘乾的人。",
    "recommendation": "同類推薦：補入 TOTO、Panasonic、KOHLER 不同功能帶，方便看安裝與保固。",
    "score": 83,
    "voltage": "110V 台灣通路，浴廁需有安全插座",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "TOTO",
      "旗艦",
      "除菌"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 33611,
      "currency": "TWD",
      "converted": 33611,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAL6I-A900JEKAD",
      "sourceTitle": "PChome｜TOTO TCF47360GTW S7 旗艦款溫水洗淨便座",
      "evidenceSnippet": "2026 年 12 月 9 至 11 日，DMAL6I-A900JEKAD 的 TCF47360GTW S7 單件折扣價 NT$33,611，網路價 NT$34,900。三日均可下單，通路庫存各 19 件。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2027-01-01",
      "note": "僅計 S7 旗艦款便座，不含馬桶。確認付款後廠商出貨，未折算垃圾桶贈品或刷卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TOTO TCF47360GTW S7\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOTO%20TCF47360GTW%20S7%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOTO TCF47360GTW S7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOTO%20TCF47360GTW%20S7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOTO TCF47360GTW S7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOTO%20TCF47360GTW%20S7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOTO TCF47360GTW S7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOTO%20TCF47360GTW%20S7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOTO TCF47360GTW S7\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOTO%20TCF47360GTW%20S7%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAL6I-A900JEKAD",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "bidet-extra-11-dmal6w-a900jvwi8",
    "category": "bidet",
    "rank": 11,
    "budget": "mid",
    "channel": "tw",
    "brand": "TOTO",
    "model": "TCF33461GTW S2",
    "name": "S2 進階款除菌溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 14900,
      "converted": 14900,
      "confidence": "2027-01-02 核對同型號單件報價、可購狀態及配送條件",
      "basis": "retailer_current",
      "note": "台灣東陶公司貨，單件公開價，未扣折價券或點數。廠商出貨，不保證 24 小時到貨。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAL6WA900JVWI8/000001_1794453323.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JVWI8",
    "buyLabel": "PChome（不含安裝）",
    "specs": [
      "電解除菌水",
      "強力除臭",
      "暖風烘乾",
      "WASHLET",
      "尺寸：寬 46.9 x 深 53.3 x 高 13.9 cm"
    ],
    "description": "如廁後習慣先溫水沖洗再用暖風乾燥，可選這款帶除臭功能的 S2。想讓浴室看起來更整齊，搭配相容馬桶還可隱藏線路。",
    "descriptionSources": [
      "https://www.twtoto.com.tw/product-detail.aspx?device=desktop&id=2977&mid=2"
    ],
    "pros": [
      "舒適度升級明顯",
      "高階款除菌、除臭與遙控功能完整"
    ],
    "cons": [
      "需確認馬桶尺寸與插座位置",
      "安裝費與基本安裝範圍需看通路"
    ],
    "bestFor": "浴廁已有安全插座，想升級溫水洗淨、除臭或暖風烘乾的人。",
    "recommendation": "同類推薦：補入 TOTO、Panasonic、KOHLER 不同功能帶，方便看安裝與保固。",
    "score": 82,
    "voltage": "110V 台灣通路，浴廁需有安全插座",
    "warranty": "台灣東陶公司貨，商品頁列原廠保固 1 年。",
    "tags": [
      "TOTO",
      "暖風",
      "除臭"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 14900,
      "currency": "TWD",
      "converted": 14900,
      "sourceUrl": "https://price.shhwa.cc/product/momo/14834662",
      "sourceTitle": "Lowcast 比價趨勢｜momo TOTO TCF33461GTW S2 進階款",
      "evidenceSnippet": "momo 14834662 的 TOTO TCF33461GTW S2 進階款在 89 天追蹤期間由 NT$20,800 降至 2026-11-02 起的最低 NT$14,900。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "核對同一品號、暖風烘乾功能及單一規格新品。未扣個人券、點數或信用卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TOTO TCF33461GTW S2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOTO%20TCF33461GTW%20S2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOTO TCF33461GTW S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOTO%20TCF33461GTW%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOTO TCF33461GTW S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOTO%20TCF33461GTW%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOTO TCF33461GTW S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOTO%20TCF33461GTW%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOTO TCF33461GTW S2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOTO%20TCF33461GTW%20S2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "需自行安裝或另洽師傅，施工費另計。購前確認馬桶尺寸、固定孔距、進水位置與 110V 插座。"
    }
  },
  {
    "id": "bidet-extra-12-dmal8l-a900gh6f4",
    "category": "bidet",
    "rank": 12,
    "budget": "value",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "DL-F610RTWS",
    "name": "儲熱式溫水洗淨便座含原廠基本安裝",
    "price": {
      "currency": "TWD",
      "amount": 6990,
      "converted": 6990,
      "confidence": "2026-12-29 核對同型號主商品價格、供貨與配送條件",
      "basis": "retailer_current",
      "note": "萬家福商城 A142023832501，白色 F610RTWS-TW 含基本安裝。限信用卡付款，未扣點數回饋。台灣本島廠商宅配，下單後 3 至 5 個工作天聯絡，送裝日期另約。"
    },
    "image": "https://online.uni-prosperity.com.tw/on/demandware.static/-/Sites-uniprosperity-tw-m-inner/default/dw6a6f3b11/images/scm/large/53563181/22454640412_69072040473684_1.jpg",
    "buyUrl": "https://online.uni-prosperity.com.tw/zh/panasonic/A142023832501.html",
    "buyLabel": "萬家福線上購物（含原廠基本安裝）",
    "specs": [
      "儲熱式溫水洗淨，白色",
      "不鏽鋼噴嘴、噴嘴自淨、漏電保護檢測",
      "安裝孔距：14 至 21.5 cm，固定孔中心線至馬桶前緣 43.3 至 49.5 cm",
      "固定孔中心線至後方水箱至少 2.5 cm，特殊形狀馬桶需另確認",
      "含原廠基本安裝",
      "尺寸：寬 47.4 x 深 51.5 x 高 15.9 cm"
    ],
    "description": "打算保留舊馬桶、只換儲熱式免治座，可先量兩個固定孔的中心距離。這款適用孔距為 14 至 21.5 公分，不鏽鋼噴嘴可自動清洗。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/health/toilet/hotstorage/dl-f610rtws-tw.html", "https://online.uni-prosperity.com.tw/zh/panasonic/A142023832501.html"],
    "pros": [
      "便座可拆卸，方便清理底部",
      "不鏽鋼噴嘴可自動清洗",
      "報價含基本安裝與一年原廠保固"
    ],
    "cons": [
      "儲熱式水箱容量有限，連續使用需留意回溫時間",
      "增設插座與額外管線須另行安排",
      "原廠須先聯絡確認適用尺寸與送裝日期"
    ],
    "bestFor": "浴廁已有合適電源與供水，想加裝儲熱式溫水洗淨便座的家庭。",
    "recommendation": "若重視基本洗淨和清潔便利，可先依原廠安裝圖量孔距及馬桶長度。等安裝人員確認適用後再拆封，特殊管線先問報價。",
    "score": 81,
    "voltage": "110V／60Hz，額定 343W。先確認浴廁安全插座位置與供水條件。",
    "warranty": "萬家福商城標示原廠保固 1 年，送裝由各區原廠服務站安排。",
    "tags": [
      "Panasonic",
      "低價",
      "安裝"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5911,
      "currency": "TWD",
      "converted": 5911,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1239831169&cgp=6190",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Panasonic 國際牌】儲熱式免治馬桶座．含基本安裝(DL-F610RTWS-TW)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Panasonic 國際牌】儲熱式免治馬桶座．含基本安裝(DL-F610RTWS-TW)」最低價為 NT$5,911，最低點日期 2025-12-21。",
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
          "query": "site:reddit.com \"Panasonic DL-F610RTWS\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20DL-F610RTWS%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic DL-F610RTWS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20DL-F610RTWS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic DL-F610RTWS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20DL-F610RTWS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic DL-F610RTWS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20DL-F610RTWS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic DL-F610RTWS\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20DL-F610RTWS%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "原廠服務站使用盒內配件定位安裝。增設管線、插座與偏遠地區費用另計，無搬運上樓服務。"
    }
  },
  {
    "id": "bidet-extra-13-dmal6w-a900i0l73",
    "category": "bidet",
    "rank": 13,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "DL-RT30TWWS",
    "name": "纖薄美型瞬熱式溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 16110,
      "converted": 16110,
      "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
      "note": "Yahoo 購物中心自營，DL-RT30TWWS 單件公開價 NT$16,110。滿1件享9折，活動至 2027-04-06T23:59:59+08:00。未另扣個人券、點數或信用卡回饋。安裝費另確認。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAL6WA900I0L73/000001_1729761324.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11368762",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "瞬熱式",
      "纖薄設計",
      "溫水洗淨",
      "美型",
      "尺寸：寬 40 x 深 51.7 x 高 11.2 cm"
    ],
    "description": "馬桶和淋浴隔間靠得近，可先比對這款寬 40 公分的纖薄便座。瞬熱設計在沖洗時加熱用水，安裝前還要核對便器長度與固定孔位置。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/health/toilet/hotinstant/dl-rt30twws-tw.html", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11368762"],
    "pros": [
      "舒適度升級明顯",
      "高階款除菌、除臭與遙控功能完整"
    ],
    "cons": [
      "需確認馬桶尺寸與插座位置",
      "安裝費與基本安裝範圍需看通路"
    ],
    "bestFor": "浴廁已有安全插座，想升級溫水洗淨、除臭或暖風烘乾的人。",
    "recommendation": "同類推薦：補入 TOTO、Panasonic、KOHLER 不同功能帶，方便看安裝與保固。",
    "score": 80,
    "voltage": "110V 台灣通路，浴廁需有安全插座",
    "warranty": "Yahoo 自營賣場標示 1 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "Panasonic",
      "瞬熱",
      "設計"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 15111,
      "currency": "TWD",
      "converted": 15111,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=600661263&cgp=15752",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Panasonic 國際牌 微電腦瞬熱洗淨便座DL-RT30TWWS-TW 含標準安裝 大型配送",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「蝦皮商城 - 蝦皮直營 - 3C家電館 / Panasonic 國際牌 微電腦瞬熱洗淨便座DL-RT30TWWS-TW 含標準安裝 大型配送」最低價為 NT$15,111，最低點日期 2025-11-10。",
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
          "query": "site:reddit.com \"Panasonic DL-RT30TWWS\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20DL-RT30TWWS%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic DL-RT30TWWS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20DL-RT30TWWS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic DL-RT30TWWS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20DL-RT30TWWS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic DL-RT30TWWS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20DL-RT30TWWS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic DL-RT30TWWS\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20DL-RT30TWWS%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "此賣場未明列含基本安裝，請先確認安裝費、馬桶孔距與形狀、進水及接地插座，特殊施工另計。"
    }
  },
  {
    "id": "bidet-extra-14-dmal6w-a900jeeze",
    "category": "bidet",
    "rank": 14,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "DL-PU30TWWS",
    "name": "瞬熱式溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 13205,
      "converted": 13205,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "PChome 24h DL-PU30TWWS 單件 NT$13,205。110V／60Hz 瞬熱式便座，含基本安裝。未扣點數、個人券或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAL6WA900JEEZE/000001_1776140283.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL8L-A900JMTH0",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "瞬熱式",
      "溫水洗淨",
      "溫控",
      "家用",
      "尺寸：寬 46.5 x 深 51.7 x 高 11.2 cm"
    ],
    "description": "一家人喜歡的沖洗水溫各有不同，這款瞬熱式溫水便座可調溫。若想沿用現有馬桶，先用機身深度 51.7 公分比對前緣和水箱位置。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/health/toilet/hotinstant/dl-pu30twws.html", "https://24h.pchome.com.tw/prod/DMAL8L-A900JMTH0"],
    "pros": [
      "舒適度升級明顯",
      "高階款除菌、除臭與遙控功能完整"
    ],
    "cons": [
      "需確認馬桶尺寸與插座位置",
      "基本安裝以外的特殊施工可能另收費"
    ],
    "bestFor": "浴廁已有安全插座，想升級溫水洗淨、除臭或暖風烘乾的人。",
    "recommendation": "同類推薦：補入 TOTO、Panasonic、KOHLER 不同功能帶，方便看安裝與保固。",
    "score": 79,
    "voltage": "110V 台灣通路，浴廁需有安全插座",
    "warranty": "PChome 列原廠保固 1 年，適用範圍依 Panasonic 台灣保證書。",
    "tags": [
      "Panasonic",
      "瞬熱",
      "均衡"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 11954,
      "currency": "TWD",
      "converted": 11954,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900JEEZE",
      "sourceTitle": "PChome 商品頁：Panasonic 國際牌 瞬熱式免治馬桶 洗淨便座 DL-PU30TWWS / Panasonic 國際牌 瞬熱式免治馬桶 洗淨便座 DL-PU30TWWS",
      "evidenceSnippet": "PChome 商品 API 於 2026-07-10 回傳同一商品頁「Panasonic 國際牌 瞬熱式免治馬桶 洗淨便座 DL-PU30TWWS / Panasonic 國際牌 瞬熱式免治馬桶 洗淨便座 DL-PU30TWWS」查核價 NT$11,954，低於原先記錄史低。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-07-10",
      "note": "採用 PChome 24h 同一商品頁可公開查核現價作為本次觀測到的最低價；同型號/規格並排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示機、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic DL-PU30TWWS\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20DL-PU30TWWS%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic DL-PU30TWWS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20DL-PU30TWWS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic DL-PU30TWWS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20DL-PU30TWWS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic DL-PU30TWWS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20DL-PU30TWWS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic DL-PU30TWWS\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20DL-PU30TWWS%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含基本安裝，收貨後由專人聯絡安排，特殊施工現場報價。"
    }
  },
  {
    "id": "bidet-extra-15-dmale4-a900fw2kj",
    "category": "bidet",
    "rank": 15,
    "budget": "mid",
    "channel": "tw",
    "brand": "KOHLER",
    "model": "C3-150",
    "name": "C3-150 電腦免治馬桶蓋",
    "price": {
      "currency": "TWD",
      "amount": 17133,
      "converted": 17133,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "note": "2026-12-25 PChome 同C3-150公開價NT$17,133，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMALE4A900FW2KJ/000001_1752829867.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEDW26-A900KH653",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "瞬熱出水",
      "五檔溫控",
      "不鏽鋼噴嘴",
      "KOHLER",
      "尺寸：查不到"
    ],
    "description": "想在保留原馬桶的情況下增加溫水沖洗功能，可選 C3-150 電腦馬桶蓋。此為台灣 K-8297TW-0 版本，安裝需另約，先比對便器尺寸和孔距。",
    "descriptionSources": [
      "https://www.kohler.com.tw/binaries/content/assets/related-documents-for-literature/tw-2025-2026%E5%9E%8B%E9%8C%84-0508_small-file.pdf",
      "https://www.studiokohler.com/products/bathroom/toilet-seats/8297tw",
      "https://24h.pchome.com.tw/prod/DEDW26-A900KH653"
    ],
    "pros": [
      "舒適度升級明顯",
      "高階款除菌、除臭與遙控功能完整"
    ],
    "cons": [
      "需確認馬桶尺寸與插座位置",
      "此刊登不含安裝及舊機回收"
    ],
    "bestFor": "浴廁已有安全插座，想升級溫水洗淨、除臭或暖風烘乾的人。",
    "recommendation": "同類推薦：補入 TOTO、Panasonic、KOHLER 不同功能帶，方便看安裝與保固。",
    "score": 78,
    "voltage": "110V 台灣通路，浴廁需有安全插座",
    "warranty": "PChome 列保固依原廠公告，請先向 KOHLER 台灣確認期限及送修方式。",
    "tags": [
      "KOHLER",
      "瞬熱",
      "衛浴品牌"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 14900,
      "converted": 14900,
      "currency": "TWD",
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMALE4-A900FW2KJ",
      "sourceTitle": "Lowcast｜PChome KOHLER C3-150 電腦免治馬桶蓋（DMALE4-A900FW2KJ）",
      "evidenceSnippet": "PChome 舊品號 DMALE4-A900FW2KJ 的 81 天價格紀錄均為 NT$14,900，2026-12-01 至 12-11 可逐日核對。momo 築昂 11-01、11-04、11-05 的 C3-150（K-8297TW-0）單一規格也列同額，均註明預計次日出貨。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-30",
      "note": "採單台商品價格，未計個人折價券、刷卡回饋或施工費。舊刊登已停止更新，當時 PChome 庫存不詳。現行 DEDW26-A900KH653 不含安裝。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"KOHLER C3-150\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22KOHLER%20C3-150%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"KOHLER C3-150\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22KOHLER%20C3-150%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"KOHLER C3-150\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22KOHLER%20C3-150%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"KOHLER C3-150\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22KOHLER%20C3-150%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"KOHLER C3-150\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22KOHLER%20C3-150%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "此刊登不提供安裝、舊機回收或移機。配管、插座與安裝需另行安排。"
    }
  },
  {
    "id": "bidet-extra-16-dmbm0ma900g29jm",
    "category": "bidet",
    "rank": 16,
    "budget": "value",
    "channel": "tw",
    "brand": "JTAccord",
    "model": "JT-261C",
    "name": "儲熱式省電溫水洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 7088,
      "converted": 7088,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同JT-261C公開價NT$7,088，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM0MA900G29JM/000001_1676948545.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBM0M-A900G29JM",
    "buyLabel": "PChome",
    "specs": [
      "儲熱式",
      "標準版型",
      "省電模式",
      "基本安裝需確認",
      "尺寸：查不到"
    ],
    "description": "白天全家出門、主要在早晚使用浴室，可利用省電模式調整儲熱式便座的耗電。此款為標準版型，換裝前要核對馬桶輪廓與固定孔距。",
    "descriptionSources": ["https://www.jt-accord.com/buy/main_products.php?pid=1721", "https://24h.pchome.com.tw/prod/DMBM0M-A900G29JM"],
    "pros": [
      "價格比日系高階款低",
      "功能簡單好上手"
    ],
    "cons": [
      "品牌能見度較低",
      "功能不如瞬熱高階款"
    ],
    "bestFor": "想把免治馬桶比較池補齊，並優先看台灣通路新品與售後的人。",
    "recommendation": "補充推薦：儲熱式省電溫水洗淨便座 的優勢在價格比日系高階款低，但仍建議把品牌能見度較低納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "儲熱式",
      "CP 值",
      "免治"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5670,
      "currency": "TWD",
      "converted": 5670,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1112735689&cgp=5670",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【JTAccord 台灣吉田】儲熱式省電溫水洗淨免治馬桶便座JT-261C(標準版型/未含安裝)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【JTAccord 台灣吉田】儲熱式省電溫水洗淨免治馬桶便座JT-261C(標準版型/未含安裝)」最低價為 NT$5,670，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"JTAccord JT-261C\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22JTAccord%20JT-261C%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"JTAccord JT-261C\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22JTAccord%20JT-261C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"JTAccord JT-261C\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22JTAccord%20JT-261C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"JTAccord JT-261C\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22JTAccord%20JT-261C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"JTAccord JT-261C\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22JTAccord%20JT-261C%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "bidet-extra-17-dmal6wa900iz8tm",
    "category": "bidet",
    "rank": 17,
    "budget": "mid",
    "channel": "tw",
    "brand": "HEGLL",
    "model": "HE-0535",
    "name": "遙控型微電腦免治馬桶蓋",
    "price": {
      "currency": "TWD",
      "amount": 9903,
      "converted": 9903,
      "confidence": "PChome 2026-07-11 API 查核價"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAL6WA900IZ8TM/000001_1750927262.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900IZ8TM",
    "buyLabel": "PChome",
    "specs": [
      "遙控型",
      "微電腦控制",
      "溫水洗淨",
      "不含安裝",
      "尺寸：查不到"
    ],
    "description": "想把操作鍵放在坐下後容易拿到的位置，可用遙控器控制這款瞬熱式便座。緩降設計有助減少闔蓋聲響，購買時需另行安排安裝。",
    "descriptionSources": ["https://www.hegii.com.tw/motion.asp?cat=14296&lgid=1&menuid=14162&prodid=145532&siteid=100539", "https://24h.pchome.com.tw/prod/DMAL6W-A900IZ8TM"],
    "pros": [
      "遙控操作方便",
      "價格落在萬元內"
    ],
    "cons": [
      "需另評估安裝費",
      "售後口碑需看通路"
    ],
    "bestFor": "想把免治馬桶比較池補齊，並優先看台灣通路新品與售後的人。",
    "recommendation": "補充推薦：遙控型微電腦免治馬桶蓋 的優勢在遙控操作方便，但仍建議把需另評估安裝費納入取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "遙控",
      "免治",
      "中價位"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 9111,
      "currency": "TWD",
      "converted": 9111,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1239841695&cgp=9111",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 HEGLL HE-0535 遙控型微電腦免治馬桶蓋",
      "evidenceSnippet": "momo 購物網 HEGLL HE-0535 遙控型微電腦免治馬桶蓋（品號 13685639）。LBJ 價格歷史顯示，2026-10-01 的最低價為 NT$9,111。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "僅採 HE-0535 遙控型、不含安裝的完整座蓋。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。採 momo 同品號價格歷史，未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HEGLL HE-0535\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HEGLL%20HE-0535%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HEGLL HE-0535\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HEGLL%20HE-0535%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HEGLL HE-0535\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HEGLL%20HE-0535%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HEGLL HE-0535\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HEGLL%20HE-0535%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HEGLL HE-0535\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HEGLL%20HE-0535%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "bidet-extra-18-dmalcca900j0ybz",
    "category": "bidet",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "brand": "HCG",
    "model": "AF830",
    "name": "儲熱式免治沖洗馬桶座",
    "price": {
      "currency": "TWD",
      "amount": 9729,
      "converted": 9729,
      "confidence": "2027-01-02 核對同型號單件報價、可購狀態及配送條件",
      "basis": "retailer_current",
      "note": "AW 白色 110V 單件價，不含安裝。未折抵個人折價券或點數，廠商另行聯繫約配。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/245E73FB7D-SP-9900585.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=9529982",
    "buyLabel": "Yahoo 購物中心（不含安裝）",
    "specs": [
      "適用便座：47cm 方形，購前核對孔距與馬桶外形",
      "儲熱式，AW 白色",
      "不鏽鋼雙噴嘴，前後洗淨與暖座",
      "110V，電源線 1.5 或 2 公尺隨機出貨",
      "不含安裝",
      "尺寸：查不到"
    ],
    "description": "習慣先儲備溫水再沖洗，可考慮和成這款儲熱式免治座。若沿用舊馬桶，先請安裝人員對照原廠尺寸圖確認座型、孔距及進水位置。",
    "descriptionSources": [
      "https://www.hcg.com.tw/tw/product/detail/AF830AW"
    ],
    "pros": [
      "台灣衛浴品牌維修相對好找",
      "台灣新品通路與品牌售後可查"
    ],
    "cons": [
      "儲熱式較占電",
      "功能偏基本"
    ],
    "bestFor": "想把免治馬桶比較池補齊，並優先看台灣通路新品與售後的人。",
    "recommendation": "補充推薦：儲熱式免治沖洗馬桶座 的優勢在台灣衛浴品牌維修相對好找，但仍建議把儲熱式較占電納入取捨。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 台灣賣場列新品瑕疵原廠保固 1 年，細節依機器保證書與原廠公告。",
    "tags": [
      "台灣售後",
      "儲熱式",
      "免治"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8145,
      "currency": "TWD",
      "converted": 8145,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1267545185&cgp=8145",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【HCG 和成】AF830 儲熱式 免治沖洗馬桶座 47cm AW白色 110V 不含安裝",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【HCG 和成】AF830 儲熱式 免治沖洗馬桶座 47cm AW白色 110V 不含安裝」最低價為 NT$8,145，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"HCG AF830\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HCG%20AF830%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HCG AF830\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HCG%20AF830%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HCG AF830\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HCG%20AF830%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HCG AF830\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HCG%20AF830%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HCG AF830\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HCG%20AF830%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "未含安裝，需自行洽水電師傅。購前確認方形馬桶尺寸、孔距、進水位置與 110V 插座距離。"
    }
  },
  {
    "id": "bidet-extra-19-dmal6wa900iz94o",
    "category": "bidet",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "brand": "HEGLL",
    "model": "HE-0625",
    "name": "按鍵型微電腦免治馬桶蓋",
    "price": {
      "currency": "TWD",
      "amount": 15991,
      "converted": 15991,
      "confidence": "PChome 2026-07-11 API 查核價"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAL6WA900IZ94O/000001_1750930491.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900IZ94O",
    "buyLabel": "PChome",
    "specs": [
      "按鍵型",
      "微電腦控制",
      "溫水洗淨",
      "不含安裝",
      "尺寸：查不到"
    ],
    "description": "不想每次如廁都找遙控器，這款瞬熱式免治座可直接按鍵操作。天冷時能調整暖座溫度，沖洗後還可開暖風烘乾，安裝需另約。",
    "descriptionSources": ["https://www.hegii.com.tw/motion.asp?cat=14296&lgid=1&menuid=14162&prodid=151222&siteid=100539", "https://24h.pchome.com.tw/prod/DMAL6W-A900IZ94O"],
    "pros": [
      "按鍵直覺",
      "價位可控"
    ],
    "cons": [
      "少了遙控便利性",
      "安裝條件需自行確認"
    ],
    "bestFor": "想把免治馬桶比較池補齊，並優先看台灣通路新品與售後的人。",
    "recommendation": "補充推薦：按鍵型微電腦免治馬桶蓋 的優勢在按鍵直覺，但仍建議把少了遙控便利性納入取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "按鍵",
      "免治",
      "預算"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 14712,
      "currency": "TWD",
      "converted": 14712,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1239841701&cgp=14712",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 HEGLL HE-0625 按鍵型微電腦免治馬桶蓋",
      "evidenceSnippet": "momo 購物網 HEGLL HE-0625 按鍵型微電腦免治馬桶蓋（品號 13685636）。LBJ 價格歷史顯示，2026-10-01 的最低價為 NT$14,712。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "僅採按鍵款且不含安裝，排除遙控型。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。採 momo 同品號價格歷史，未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HEGLL HE-0625\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HEGLL%20HE-0625%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HEGLL HE-0625\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HEGLL%20HE-0625%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HEGLL HE-0625\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HEGLL%20HE-0625%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HEGLL HE-0625\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HEGLL%20HE-0625%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HEGLL HE-0625\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HEGLL%20HE-0625%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "bidet-extra-20-dmal6wa900iz8yl",
    "category": "bidet",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "HEGLL",
    "model": "HE-0635",
    "name": "遙控型微電腦免治馬桶蓋",
    "price": {
      "currency": "TWD",
      "amount": 17490,
      "converted": 17490,
      "confidence": "PChome 2026-07-11 API 查核價"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAL6WA900IZ8YL/000001_1750929762.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900IZ8YL",
    "buyLabel": "PChome",
    "specs": [
      "遙控型",
      "微電腦控制",
      "溫水洗淨",
      "不含安裝",
      "尺寸：查不到"
    ],
    "description": "晚上使用浴室怕闔蓋聲吵醒家人，可選配有緩降座圈的遙控型免治馬桶蓋。這款採瞬熱加熱，使用 110V 電源，售價未含安裝。",
    "descriptionSources": ["https://www.hegii.com.tw/motion.asp?cat=14296&lgid=1&menuid=14162&prodid=151223&siteid=100539", "https://24h.pchome.com.tw/prod/DMAL6W-A900IZ8YL"],
    "pros": [
      "遙控和基本洗淨功能完整",
      "價格仍低於多數旗艦款"
    ],
    "cons": [
      "通路保固條款需確認",
      "質感不如 TOTO/Panasonic 高階款"
    ],
    "bestFor": "想把免治馬桶比較池補齊，並優先看台灣通路新品與售後的人。",
    "recommendation": "補充推薦：遙控型微電腦免治馬桶蓋 的優勢在遙控和基本洗淨功能完整，但仍建議把通路保固條款需確認納入取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "遙控",
      "免治",
      "中價位"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16092,
      "currency": "TWD",
      "converted": 16092,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1239841693&cgp=16092",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 HEGLL HE-0635 遙控型微電腦免治馬桶蓋",
      "evidenceSnippet": "momo 購物網 HEGLL HE-0635 遙控型微電腦免治馬桶蓋（品號 13685637）。LBJ 價格歷史顯示，2026-10-01 的最低價為 NT$16,092。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "僅採 HE-0635 遙控型、不含安裝的整機，排除不同系列座蓋。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。採 momo 同品號價格歷史，未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HEGLL HE-0635\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HEGLL%20HE-0635%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HEGLL HE-0635\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HEGLL%20HE-0635%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HEGLL HE-0635\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HEGLL%20HE-0635%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HEGLL HE-0635\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HEGLL%20HE-0635%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HEGLL HE-0635\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HEGLL%20HE-0635%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "bidet-costco-us-brondell-cl1700",
    "category": "bidet",
    "rank": 21,
    "budget": "mid",
    "channel": "global",
    "brand": "Brondell",
    "model": "Swash CL1700",
    "name": "Bidet Toilet Seat",
    "price": {
      "currency": "USD",
      "amount": 479.99,
      "converted": 15921,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "basis": "retailer_current",
      "note": "2026-12-13 Brondell Swash CL1700 同規格原購買頁公開價 USD 479.99，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。"
    },
    "image": "https://cdn11.bigcommerce.com/s-mpfo2gcqca/images/stencil/1280w/products/323/1888/brondell-swash-cl1700-bidet-toilet-seat__57018.1738792956.jpg?c=1",
    "buyUrl": "https://www.brondell.com/swash-cl1700-advanced-bidet-seat/",
    "buyLabel": "Brondell US 官方",
    "specs": [
      "溫水洗淨便座",
      "遙控/電動式",
      "美規 elongated 座型",
      "Brondell US 官方 exact-model 現售",
      "需確認 120V、馬桶尺寸與安裝",
      "尺寸：查不到"
    ],
    "description": "家裡是美規長型馬桶，可先比對這款遙控溫水便座的 elongated 座型。從美國選購前須核對 120V 供電、進水接頭和現場安裝條件。",
    "descriptionSources": [
      "https://www.brondell.com/swash-cl1700-advanced-bidet-seat/"
    ],
    "pros": [
      "Brondell US 官方 exact-model 頁可直接核對價格與規格",
      "價格相對 TOTO 高階款低"
    ],
    "cons": [
      "美規 120V 與 elongated 尺寸不一定適合台灣馬桶",
      "未含國際運費、進口稅與台灣保固"
    ],
    "bestFor": "可自行確認尺寸、電壓與保固風險的海外採購使用者。",
    "recommendation": "Brondell 海外補充：CL1700 可作美規免治便座價格參考，不建議未確認尺寸、電壓與保固就直接下單。",
    "score": 84,
    "voltage": "美規 120V；需確認台灣插座、接地與馬桶尺寸",
    "warranty": "Brondell US 官方 1 年有限保固；海外購買無台灣保固",
    "tags": [
      "Brondell US",
      "免治",
      "海外參考"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 383.99,
      "currency": "USD",
      "converted": 12737,
      "sourceUrl": "https://www.brondell.com/swash-cl1700-advanced-bidet-seat/",
      "sourceTitle": "Brondell US：Swash CL1700 Advanced Bidet Seat",
      "evidenceSnippet": "Brondell US 官方 exact-model 頁於 2026-08-28 顯示 Swash CL1700 sale price US$383.99。",
      "sourceKind": "official_sale",
      "confidence": "medium",
      "checkedAt": "2026-08-28",
      "note": "採品牌官方公開特價作為本次可重現最低觀測價；同頁 US$299.99 為 Open-Box 開箱品，依規則排除。未含國際運費、進口稅、美規 elongated 尺寸、120V 插座與台灣保固風險；依 2027-01-01 USD/TWD 匯率換算。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Brondell Swash CL1700\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Brondell%20Swash%20CL1700%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Brondell Swash CL1700\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Brondell%20Swash%20CL1700%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Brondell Swash CL1700\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Brondell%20Swash%20CL1700%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Brondell Swash CL1700\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Brondell%20Swash%20CL1700%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Brondell Swash CL1700\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Brondell%20Swash%20CL1700%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "bidet-inax-cw-rl31-tw-bw1",
    "category": "bidet",
    "rank": 22,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "INAX",
    "model": "CW-RL31-TW/BW1",
    "name": "E-Bidet 微電腦洗淨便座（除臭／烘乾）",
    "price": {
      "currency": "TWD",
      "amount": 17501,
      "converted": 17501,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 17,501，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "image": "https://i1.momoshop.com.tw/1752761457/goodsimg/0014/229/297/14229297_R_m.webp",
    "buyUrl": "https://www.momoshop.com.tw/product/14229297",
    "buyLabel": "momo購物（價格與供貨待確認）",
    "installation": {
      "status": "excluded",
      "note": "momo exact-model 商品標題明載不含安裝；購買前需確認馬桶尺寸與孔距、110V 浴廁安全插座、進水位置及 0.1MPa 動壓至 0.75MPa 靜壓條件，實際施工費另洽安裝人員。"
    },
    "specs": [
      "儲熱式溫水洗淨便座；日本製",
      "除臭、溫風乾燥、一體成形便座、女性專用噴嘴與噴嘴前端快拆",
      "尺寸：寬 47.4 x 深 55.4 x 高 14.9 cm",
      "重量：約 4.1 kg",
      "直接連接自來水；需求水壓 0.1MPa（動壓）至 0.75MPa（靜壓）",
      "110V；國際 SIAA 抗菌認證，商檢字號 R36719"
    ],
    "description": "想分開清潔女性專用噴嘴，這款日本製儲熱便座的噴嘴前端可快拆。洗後能開啟溫風乾燥，也有除臭功能，台灣版使用 110V 電源。",
    "descriptionSources": ["https://tw.inax.com/zh-hant/products/shower-toilet/cw-rl31-tw/"],
    "pros": [
      "補足站內缺少的 INAX／LIXIL 日系衛浴品牌",
      "官方 exact-model 尺寸、供水壓力與台灣通路 110V 資料完整",
      "具除臭、溫風乾燥、SIAA 抗菌與清潔快拆設計"
    ],
    "cons": [
      "通路價不含安裝，插座、進水與馬桶相容性需另行評估",
      "儲熱式會持續保溫，能耗與連續多人使用表現不如部分瞬熱款",
      "本體約 4.1 kg，安裝時仍需留意便座搬放與固定"
    ],
    "bestFor": "想補充 TOTO、Panasonic 以外日系選擇，重視日本製、除臭、烘乾與易清潔設計的家庭。",
    "recommendation": "INAX 品牌補充推薦：功能、尺寸與台灣電力證據完整；下單前應先確認馬桶尺寸、孔距、水壓、插座與不含安裝的施工費。",
    "score": 89,
    "voltage": "110V 台灣公司貨；浴廁需有安全接地插座並避開淋水區",
    "warranty": "台灣公司貨原廠保固 1 年；momo exact-model 頁載明 1 年保固期，實際依原廠官網公告為主",
    "tags": [
      "INAX",
      "日本製",
      "儲熱式",
      "除臭",
      "溫風乾燥",
      "110V",
      "SIAA抗菌"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 17308,
      "currency": "TWD",
      "converted": 17308,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1255538434&cgp=19232",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 INAX CW-RL31-TW/BW1 微電腦洗淨便座",
      "evidenceSnippet": "momo 購物網 INAX CW-RL31-TW/BW1 微電腦洗淨便座（品號 14229297）。LBJ 價格歷史顯示，2025-11-02 的最低價為 NT$17,308。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "採同一 momo 品號、不含安裝的台灣版便座。排除不同型號及含施工套裝。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"CW-RL31-TW/BW1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22CW-RL31-TW%2FBW1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"CW-RL31-TW/BW1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22CW-RL31-TW%2FBW1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        }
      ]
    }
  },
  {
    "id": "bidet-panasonic-dl-ru60twws",
    "category": "bidet",
    "rank": 23,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "DL-RU60TWWS",
    "name": "nanoe X 智慧雙溫控瞬熱式洗淨便座",
    "price": {
      "currency": "TWD",
      "amount": 21032,
      "converted": 21032,
      "basis": "retailer_current",
      "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
      "note": "Yahoo 購物中心自營，DL-RU60TWWS 單件公開價 NT$21,032。滿711享88折，活動至 2027-04-01T02:59:59+08:00。未另扣個人券、點數或信用卡回饋。安裝費另確認。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAL8LA900J5KLF/000001_1777432730.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12293624",
    "buyLabel": "Yahoo 購物中心（自營）",
    "installation": {
      "status": "not_stated",
      "note": "此賣場未明列含基本安裝，請先確認安裝費、馬桶孔距與形狀、進水及接地插座，特殊施工另計。"
    },
    "specs": [
      "瞬熱式溫水洗淨便座；智慧雙溫控與 nanoe X",
      "一體成形不鏽鋼噴嘴；9段水流強弱與5段洗淨幅度，提供45種組合",
      "自動開／關蓋、除臭、五段溫度快速烘乾、柔光照明",
      "磁吸手持遙控器、4組用戶設定、ECONAVI節電",
      "尺寸：寬 40 x 深 51.7 x 高 11.2 cm",
      "重量：3.9 kg（不含配件）",
      "110V／60Hz；消耗電功率870W；漏電保護檢測"
    ],
    "description": "家人偏好的沖洗力道差很多，可用磁吸遙控器在九段水流、五段洗淨幅度間搭配，並保留四組個人設定。夜間還有柔光照明和自動開蓋。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/health/toilet/hotinstant/dl-ru60twws.html", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12293624"],
    "pros": [
      "智慧雙溫控、45種洗淨組合與4組用戶設定",
      "整合自動開蓋、除臭、烘乾與柔光照明",
      "台灣官方提供本體尺寸及不含配件淨重"
    ],
    "cons": [
      "選定優惠頁未明載含安裝，施工費與相容性須先確認",
      "nanoe X抑菌為特定測試條件，不是免清潔保證",
      "進階功能拉高價格，僅需基本溫水洗淨可比較入門款"
    ],
    "bestFor": "希望增加自動開蓋、智慧溫控與夜間照明，且願意先評估浴廁安裝條件的家庭。",
    "recommendation": "進階瞬熱推薦：與既有DL-PSTK09／DL-PU30並列比較，以實際需求衡量功能價差，下單前確認所選優惠方案安裝費。",
    "score": 90,
    "voltage": "110V／60Hz、870W；浴廁需接地安全插座並避開直接淋水。",
    "warranty": "Yahoo 自營賣場標示 1 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "Panasonic",
      "瞬熱式",
      "智慧雙溫控",
      "nanoe X",
      "自動開蓋",
      "110V"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 21032,
      "currency": "TWD",
      "converted": 21032,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAL8L-A900J5KLF",
      "sourceTitle": "Lowcast 比價趨勢：PChome Panasonic 國際牌 瞬熱式溫水洗淨便座 DL-RU60TWWS",
      "evidenceSnippet": "Lowcast 同一刊登 DMAL8L-A900J5KLF 於 2026-11-22 收盤價為 NT$21,032。當日 PChome 同 SKU 公開價格同值，API Qty 4。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-23",
      "note": "同型號新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-19",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"DL-RU60TWWS\" site:mobile01.com (故障 OR 災情 OR 維修 OR 漏水)",
          "queryUrl": "https://www.google.com/search?q=%22DL-RU60TWWS%22%20site%3Amobile01.com%20(%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E7%B6%AD%E4%BF%AE%20OR%20%E6%BC%8F%E6%B0%B4)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "\"DL-RU60TWWS\" site:ptt.cc (故障 OR 災情 OR 維修 OR 漏水)",
          "queryUrl": "https://www.google.com/search?q=%22DL-RU60TWWS%22%20site%3Aptt.cc%20(%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E7%B6%AD%E4%BF%AE%20OR%20%E6%BC%8F%E6%B0%B4)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "\"DL-RU60TWWS\" site:dcard.tw (故障 OR 災情 OR 維修 OR 漏水)",
          "queryUrl": "https://www.google.com/search?q=%22DL-RU60TWWS%22%20site%3Adcard.tw%20(%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E7%B6%AD%E4%BF%AE%20OR%20%E6%BC%8F%E6%B0%B4)",
          "targetHost": "dcard.tw"
        }
      ]
    }
  },
  {
    "id": "bidet-panasonic-dl-rv50twws",
    "category": "bidet",
    "brand": "Panasonic",
    "model": "DL-RV50TWWS",
    "name": "智慧雙溫控瞬熱式洗淨便座",
    "rank": 24,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 22900,
      "converted": 22900,
      "basis": "retailer_current",
      "confidence": "2026-11-12 PChome DMAL6W-A900KNISK 原頁主價與商品API一致；exact-model 可下單、API庫存10。",
      "note": "PChome 公開價 NT$22,900 含標準安裝；廠商宅配另約，原頁估14–21個工作天。未扣P幣、券、信用卡回饋或其他通路結帳優惠。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAL6WA900KNISK/000001_1793671641.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAL6W-A900KNISK",
    "buyLabel": "PChome 24h購物（廠商出貨／含標準安裝）",
    "installation": {
      "status": "included_basic",
      "note": "PChome 明載含標準安裝，以隨附零件定位；台灣本島先宅配，再電話約裝，原頁估 14–21 個工作天。外島與偏遠山區不配送，額外管線、插座與搬運施工另計；購前核對馬桶尺寸與孔距。"
    },
    "specs": [
      "類型：瞬熱式溫水洗淨便座，白色；雙核心瞬熱與水溫／座溫智慧雙溫控",
      "清潔：一體成形不鏽鋼噴嘴、噴嘴溫水洗淨",
      "舒適：自動開／關蓋、雙風道烘乾、柔光照明",
      "操作：手持式遙控器、4組用戶設定",
      "尺寸：寬 40 x 深 51.7 x 高 11.2 cm",
      "重量：3.9 kg（不含配件）",
      "安裝：先核對馬桶孔距與本體相容性，預留接地110V插座與進水",
      "電壓／頻率：110V／60Hz；870W"
    ],
    "description": "半夜進浴室不想摸黑找馬桶蓋，柔光照明搭配自動開關蓋方便使用。水溫和座溫可分別控制，溫水洗淨後還能用雙風道烘乾。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/health/toilet/hotinstant/dl-rv50twws.html", "https://24h.pchome.com.tw/prod/DMAL6W-A900KNISK"],
    "pros": [
      "溫水與便座智慧雙溫控，搭配4組個人設定。",
      "自動開關蓋、雙風道烘乾與柔光照明。",
      "台灣原廠提供機身尺寸及不含配件的淨重，所選通路含標準安裝。"
    ],
    "cons": [
      "需先確認既有陶瓷馬桶孔距、形狀、進水與接地插座。",
      "所選通路須另約到府安裝，原頁估14–21個工作天。",
      "額外管線、插座或特殊施工可能另收費。"
    ],
    "bestFor": "想要自動開蓋與夜間照明，且已有合適馬桶、水路與接地110V插座的家庭。",
    "recommendation": "購買前請先量測馬桶、確認供電位置及可安排的到府安裝時間。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 19694,
      "currency": "TWD",
      "converted": 19694,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1294879736&cgp=20610",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Panasonic DL-RV50TWWS 溫水洗淨便座",
      "evidenceSnippet": "momo 購物網 Panasonic DL-RV50TWWS 溫水洗淨便座（品號 15763205）。LBJ 價格歷史顯示，2026-11-28 的最低價為 NT$19,694。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "含基本安裝，排除單售配件及管線追加施工。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。momo 原頁存取受限，採 LBJ 同品號歷史，未確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-11-12",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"DL-RV50TWWS\" site:mobile01.com/topicdetail.php",
          "queryUrl": "https://www.google.com/search?q=%22DL-RV50TWWS%22%20site%3Amobile01.com%2Ftopicdetail.php"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"DL-RV50TWWS\" site:ptt.cc/bbs/",
          "queryUrl": "https://www.google.com/search?q=%22DL-RV50TWWS%22%20site%3Aptt.cc%2Fbbs%2F"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "\"DL-RV50TWWS\" site:dcard.tw/f/",
          "queryUrl": "https://www.google.com/search?q=%22DL-RV50TWWS%22%20site%3Adcard.tw%2Ff%2F"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"DL-RV50TWWS\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22DL-RV50TWWS%22%20site%3Areddit.com"
        }
      ]
    },
    "score": 87,
    "voltage": "110V／60Hz、870W；浴廁應確認接地安全插座，避免直接淋水。",
    "warranty": "PChome 原頁明示台灣原廠保固1年；myfone同型號亦列保固1年。",
    "tags": [
      "Panasonic",
      "瞬熱式",
      "智慧雙溫控",
      "自動開蓋",
      "雙風道烘乾",
      "110V"
    ]
  },
  {
    "id": "bidet-toto-tcf23461gtw",
    "category": "bidet",
    "brand": "TOTO",
    "model": "TCF23461GTW",
    "name": "WASHLET S1 瞬熱式溫水洗淨便座（側邊操作）",
    "rank": 25,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 14800,
      "converted": 14800,
      "confidence": "2026-12-31 TOTO 台灣官方定價，供貨及安裝另詢",
      "basis": "official_suggested",
      "note": "原廠僅列便座定價，無法確認交期。請向台灣經銷商確認供貨和施工費。"
    },
    "image": "https://i3.momoshop.com.tw/1798610023/goodsimg/0016/074/173/16074173_R_m.webp",
    "buyUrl": "https://www.twtoto.com.tw/product-detail.aspx?id=3061&mid=2",
    "buyLabel": "TOTO 台灣官方建議售價（供貨另詢）",
    "installation": {
      "status": "not_stated",
      "note": "原廠定價未寫明含安裝。請先確認便器形狀、孔距及附近水電位置，另詢止水栓更換、增設插座與拆舊費用。"
    },
    "specs": [
      "形式：瞬熱式溫水洗淨便座，側邊操作面板，非整座馬桶。",
      "洗淨：臀部與下身洗淨，可關閉加熱或調整水溫至約 35–40°C。",
      "座溫：可關閉加熱或調至約 28–36°C，具前噴霧功能。",
      "尺寸：寬 47.2 x 深 53.1 x 高 16.8 cm",
      "重量：約 4 kg",
      "供電：AC 110V／60Hz，額定 685W、最大 1144W，請確認有接地及漏電保護。",
      "供水：流動時至少 0.05 MPa，靜止時最高 0.75 MPa，給水軟管長 70 cm。",
      "安裝：圖示固定孔中心距 14 cm，孔中心線到機身後緣 5 cm。另量孔至馬桶前緣和水箱距離，請經銷商核對相容便器。",
      "配件：安裝板、接水部件及文件，特殊便器需要的轉接配件另詢。"
    ],
    "description": "冬天如廁可調座溫，瞬熱洗淨不用等水箱蓄熱。前噴霧先潤濕便器，側邊面板要留操作空間，安裝前先核對孔距及接地插座。",
    "descriptionSources": [
      "https://www.twtoto.com.tw/upload/TO_ProductUpload/PU_File/20261106_6809_AB690HE1-3N.pdf",
      "https://www.twtoto.com.tw/upload/TO_ProductUpload/PU_PDF/20261106_2534_AB690HE1-3N.pdf",
      "https://www.twtoto.com.tw/upload/TO_ProductUpload/PU_File/20261106_9391_AB690HE1-3N.pdf",
      "https://www.twtoto.com.tw/product-detail.aspx?id=3061&mid=2"
    ],
    "pros": [
      "洗淨水溫和座溫可分開調整。",
      "前噴霧在使用前先潤濕便器內側，減少污物附著。"
    ],
    "cons": [
      "側邊面板需要伸手操作，窄隔間應先量側牆間距。",
      "一般安裝表未列 S1 的便器長度範圍，特殊外形須另行確認。",
      "官網定價未列安裝費或交貨日。"
    ],
    "bestFor": "想保留原有馬桶，加裝溫熱座圈和即熱沖洗，且能操作側邊按鍵的家庭。",
    "recommendation": "先將馬桶型號、兩孔間距、孔到前緣及水箱的距離交給經銷商比對。依原廠安裝指引，馬桶一公尺內應有接地三孔插座，另請專業人員確認 15A 以上電源、漏電保護與給水壓力。",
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
      "checkedAt": "2026-12-31",
      "note": "BigGo 僅連到同一筆尚未開賣的 momo 商品。飛比未提供可核實的價格紀錄，原廠定價與通路預告均未採為史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-12-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"TCF23461GTW\" TOTO (免治 OR 故障 OR 安裝)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22TCF23461GTW%22%20TOTO%20(%E5%85%8D%E6%B2%BB%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%AE%89%E8%A3%9D)"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"TCF23461GTW\" TOTO (心得 OR 災情 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22TCF23461GTW%22%20TOTO%20(%E5%BF%83%E5%BE%97%20OR%20%E7%81%BD%E6%83%85%20OR%20%E6%95%85%E9%9A%9C)"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"TCF23461GTW\" TOTO 便座",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22TCF23461GTW%22%20TOTO%20%E4%BE%BF%E5%BA%A7"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"TCF23461GTW\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22TCF23461GTW%22"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"TCF23461GTW\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22TCF23461GTW%22"
        }
      ]
    },
    "score": 80,
    "voltage": "AC 110V，60Hz，額定 685W、最大 1144W",
    "warranty": "台灣東陶自購買日起保固 1 年，請保留已填妥的保證書及購買憑證。",
    "tags": [
      "瞬熱式",
      "前噴霧",
      "溫熱便座",
      "側邊操作",
      "110V",
      "台灣保固"
    ]
  }
]);
})();
