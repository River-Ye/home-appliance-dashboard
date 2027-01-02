(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("oven", [
  {
    "id": "oven-panasonic-bs607",
    "category": "oven",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "NN-BS607",
    "name": "27L 蒸烘烤微波爐",
    "price": {
      "currency": "TWD",
      "amount": 13290,
      "converted": 13290,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome NN-BS607 品號公開折扣價 NT$13,290。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ02A900G62BM/000001_1756899692.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBJ02-A900IXECX",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "27L",
      "尺寸：寬 50 x 深 45.6 x 高 34.7 cm",
      "重量：約 15.7 kg",
      "微波 + 蒸氣 + 烘烤",
      "平台式",
      "變頻"
    ],
    "description": "早餐想蒸熱肉包或肉粽，可用 300 W 蒸氣微波回熱，減少外皮乾硬。想在家做麵包，可以選 35°C 或 40°C 讓麵團發酵，再切換到烘烤模式。",
    "descriptionSources": [
      "https://www.panasonic.com/tw/consumer/kitchen/microwave/nn-bs607.html",
      "https://pstw.panasonic.com.tw/FAQ/Article/2445"
    ],
    "pros": [
      "功能完整",
      "尺寸比 30L 旗艦友善"
    ],
    "cons": [
      "氣炸效果不如專門氣炸鍋",
      "內腔清潔需勤快"
    ],
    "bestFor": "小家庭、家電櫃有限、需要微波與蒸烤合一。",
    "recommendation": "綜合推薦：Panasonic NN-BS607 價格中段、蒸烤微波功能完整且售後穩，小家電櫃一台抵多台最均衡。",
    "score": 92,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "多合一",
      "蒸烤",
      "變頻"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 12490,
      "currency": "TWD",
      "converted": 12490,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBJ02-1900HFATV",
      "sourceTitle": "PChome 商品 API：Panasonic 國際牌 27L蒸烘烤微波爐 NN-BS607 / Panasonic 國際牌 27L蒸烘烤微波爐 NN-BS607",
      "evidenceSnippet": "PChome 商品 API 於 2026-07-10 回傳同一商品頁「Panasonic 國際牌 27L蒸烘烤微波爐 NN-BS607 / Panasonic 國際牌 27L蒸烘烤微波爐 NN-BS607」查核價 NT$12,490，低於原先記錄史低。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-07-10",
      "note": "採用可信通路同一商品頁可公開查核現價作為本次觀測到的最低價；同型號/規格並排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示機、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic NN-BS607\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20NN-BS607%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic NN-BS607\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20NN-BS607%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic NN-BS607\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20NN-BS607%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic NN-BS607\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20NN-BS607%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic NN-BS607\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20NN-BS607%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBJ02-A900IXECX",
      "value": 4.8,
      "count": 9,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "oven-whirlpool-mwp269",
    "category": "oven",
    "rank": 2,
    "budget": "mid",
    "channel": "tw",
    "brand": "Whirlpool",
    "model": "MWP269TMT",
    "name": "26L 8 合 1 變頻氣炸蒸烤微波爐",
    "price": {
      "currency": "TWD",
      "amount": 18900,
      "converted": 18900,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 MWP269TMT 單件 NT$18,900。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ02A900J1WEX/000001_1753093870.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/Whirlpool%E6%83%A0%E8%80%8C%E6%B5%A6-Coloris%E7%B3%BB%E5%88%97-26%E5%85%AC%E5%8D%878%E5%90%88%E4%B8%80%E5%85%A8%E8%83%BD%E8%AE%8A%E9%A0%BB%E6%B0%A3%E7%82%B8%E8%92%B8%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-%E9%9B%B2%E9%9C%A7%E7%99%BD-MWP2-11705976.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "26L",
      "尺寸：寬 45 x 深 49.8 x 高 36.7 cm",
      "重量：19 kg",
      "微波/氣炸/蒸烤",
      "8 合 1",
      "變頻"
    ],
    "description": "想在寬度有限的流理台兼顧便當復熱和氣炸點心，這台雲霧白八合一機身寬 45 公分，26 公升爐腔還能蒸菜和烘烤。",
    "descriptionSources": [
      "https://www.keshop.com.tw/products/whirlpool-mwp269tmt",
      "https://tw.buy.yahoo.com/gdsale/Whirlpool%E6%83%A0%E8%80%8C%E6%B5%A6-Coloris%E7%B3%BB%E5%88%97-26%E5%85%AC%E5%8D%878%E5%90%88%E4%B8%80%E5%85%A8%E8%83%BD%E8%AE%8A%E9%A0%BB%E6%B0%A3%E7%82%B8%E8%92%B8%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-%E9%9B%B2%E9%9C%A7%E7%99%BD-MWP2-11705976.html"
    ],
    "pros": [
      "氣炸整合",
      "容量與價格均衡"
    ],
    "cons": [
      "操作學習成本較高",
      "氣炸大量食材不如專用機"
    ],
    "bestFor": "想省掉微波爐、烤箱、氣炸鍋三台設備。",
    "recommendation": "常用微波復熱，也想蒸菜和氣炸，可先比較 26 公升爐腔與常用餐盤的大小。機身雖然只有 45 公分寬，深度仍有 49.8 公分，放進家電櫃前要另留散熱和開門空間。",
    "score": 90,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "氣炸",
      "多合一",
      "變頻"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16900,
      "currency": "TWD",
      "converted": 16900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1256872026&cgp=16900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Whirlpool惠而浦 26L 8合1變頻氣炸蒸烤微波爐 MWP269TMT(雲霧白)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / Whirlpool惠而浦 26L 8合1變頻氣炸蒸烤微波爐 MWP269TMT(雲霧白)」最低價為 NT$16,900，最低點日期 2026-07-03。",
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
          "query": "site:reddit.com \"Whirlpool MWP269TMT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Whirlpool%20MWP269TMT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Whirlpool MWP269TMT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Whirlpool%20MWP269TMT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Whirlpool MWP269TMT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Whirlpool%20MWP269TMT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Whirlpool MWP269TMT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Whirlpool%20MWP269TMT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Whirlpool MWP269TMT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Whirlpool%20MWP269TMT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-panasonic-bs807",
    "category": "oven",
    "rank": 3,
    "budget": "premium",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "NN-BS807",
    "name": "30L 蒸氣烘烤微波爐",
    "price": {
      "currency": "TWD",
      "amount": 22406,
      "converted": 22406,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ02A900IXED0/000001_1749708993.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBJ02-A900IXED0",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "30L",
      "尺寸：寬 49.4 x 深 47.9 x 高 37 cm",
      "重量：約 20.3 kg",
      "蒸氣烘烤",
      "微波",
      "平台式"
    ],
    "description": "晚餐前要解凍肉片，可以讓紅外線感測器偵測食材溫度。30 公升平面爐腔方便擺長盤，頂部燒烤功能也適合做焗烤飯。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/kitchen/microwave/nn-bs807.html", "https://tw.buy.yahoo.com/gdsale/Panasonic%E5%9C%8B%E9%9A%9B%E7%89%8C30%E5%85%AC%E5%8D%87%E8%92%B8%E6%B0%A3%E7%83%98%E7%83%A4%E6%B0%B4%E6%B3%A2%E7%88%90%E5%BE%AE%E6%B3%A2%E7%88%90NN-BS807-9823005.html"],
    "pros": [
      "容量與火力更充裕",
      "Panasonic 食譜資源多"
    ],
    "cons": [
      "價格高",
      "家電櫃需確認散熱與尺寸"
    ],
    "bestFor": "常下廚、備餐、需要 30L 容量。",
    "recommendation": "若櫃體放得下，BS807 比 27L 更適合長期主力使用。",
    "score": 89,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "30L",
      "蒸烤",
      "主力機"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 19399,
      "currency": "TWD",
      "converted": 19399,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1237928674&cgp=19399",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Panasonic 國際牌】30L蒸烘烤微波爐(NN-BS807)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Panasonic 國際牌】30L蒸烘烤微波爐(NN-BS807)」最低價為 NT$19,399，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"Panasonic NN-BS807\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20NN-BS807%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic NN-BS807\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20NN-BS807%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic NN-BS807\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20NN-BS807%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic NN-BS807\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20NN-BS807%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic NN-BS807\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20NN-BS807%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-sharp-xp10",
    "category": "oven",
    "rank": 4,
    "budget": "premium",
    "channel": "tw",
    "brand": "SHARP",
    "model": "AX-XP10T",
    "name": "30L Healsio 炙燒水波爐",
    "price": {
      "currency": "TWD",
      "amount": 28800,
      "converted": 28800,
      "confidence": "2026-12-17 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "震旦通訊商品編號 05510229675，紅白兩色共用的 AX-XP10T 官網優惠價，未計入紅利。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ021900I5KFC/000001_1779346148.jpg",
    "buyUrl": "https://shop.auroratelecom.com.tw/products/xp10t",
    "buyLabel": "震旦通訊",
    "specs": [
      "30L",
      "尺寸：寬 50 x 深 46.5 x 高 42 cm",
      "重量：23 kg",
      "水波爐",
      "蒸氣烘烤微波",
      "炙燒"
    ],
    "description": "在家做炙燒鮭魚時，想讓表面帶些焦香，可利用水波爐的炙燒功能。這台 30 公升機型也能用過熱水蒸氣調理肉類和蔬菜。",
    "descriptionSources": ["https://tw.sharp/products/ax-xp10t", "https://shop.auroratelecom.com.tw/products/xp10t"],
    "pros": [
      "蒸氣料理強",
      "烤色與水波特色明顯"
    ],
    "cons": [
      "價格高",
      "清潔與水箱維護較費心"
    ],
    "bestFor": "健康蒸烤、減油料理與多樣食譜。",
    "recommendation": "喜歡蒸氣烹調與水波爐料理邏輯，SHARP 很有代表性。",
    "score": 87,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "水波爐",
      "蒸氣",
      "健康料理"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 24900,
      "currency": "TWD",
      "converted": 24900,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/SHARP%E5%A4%8F%E6%99%AE-HEALSIO-%E6%97%97%E8%89%A6%E6%B0%B4%E6%B3%A2%E7%88%90-AX-XP10T-12039766.html",
      "sourceTitle": "Yahoo購物中心：SHARP夏普 HEALSIO 旗艦水波爐 AX-XP10T | 蒸氣烘烤微波爐 | Yahoo購物中心",
      "evidenceSnippet": "Yahoo購物中心於 2026-11-01 顯示同型號可信新品公開價 NT$24,900，低於既有史低 NT$25,392。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-01",
      "note": "採用 Yahoo購物中心當日可購商品的同型號新品公開價；不含會員券、點數、信用卡回饋、二手、福利、展示、拆封或整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SHARP AX-XP10T\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20AX-XP10T%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP AX-XP10T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20AX-XP10T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP AX-XP10T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20AX-XP10T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP AX-XP10T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20AX-XP10T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP AX-XP10T\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20AX-XP10T%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "震旦通訊未明示是否含安裝。請先確認家電櫃散熱、插座及特殊地區配送費。"
    }
  },
  {
    "id": "oven-breville-joule",
    "category": "oven",
    "rank": 5,
    "budget": "premium",
    "channel": "global",
    "brand": "Breville",
    "model": "Joule Oven Air Fryer Pro",
    "name": "智慧氣炸烤箱",
    "price": {
      "currency": "USD",
      "amount": 499.95,
      "converted": 16583,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "basis": "retailer_current",
      "note": "2026-12-13 Breville Joule Oven Air Fryer Pro 同規格原購買頁公開價 USD 499.95，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。"
    },
    "image": "https://assets.breville.com/cdn-cgi/image/width=1300,format=auto/BOV950/BOV950BSS1BUS1/pdp3.png?pdp=",
    "buyUrl": "https://www.breville.com/en-us/product/bov950",
    "buyLabel": "Breville 官方",
    "specs": [
      "氣炸/烘烤",
      "尺寸：寬 54.4 x 深 43.9 x 高 32.3 cm",
      "重量：約 17.6 kg",
      "智慧食譜",
      "大容量",
      "App 輔助"
    ],
    "description": "初次烤整雞想跟著食譜操作，可用手機 App 輔助設定烘烤步驟。這款美規 120V 智慧烤箱也能氣炸，共有十三種預設功能。",
    "descriptionSources": [
      "https://www.breville.com/en-us/product/bov950"
    ],
    "pros": [
      "烤箱與氣炸能力強",
      "智慧食譜體驗佳"
    ],
    "cons": [
      "不能微波",
      "海外運稅與保固風險"
    ],
    "bestFor": "已經有微波爐、想升級高階氣炸烤箱的人。",
    "recommendation": "海外參考：烤箱能力強，但不符合一台取代微波爐的需求時要小心。",
    "score": 80,
    "voltage": "海外 120V，需確認插頭與保固",
    "warranty": "可能無台灣保固",
    "tags": [
      "海外",
      "氣炸",
      "智慧"
    ],
    "releaseDate": "2022-03-29",
    "historicalLow": {
      "status": "not_found",
      "amount": null,
      "currency": "USD",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "checkedAt": "2026-07-09",
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：BigGo Breville Joule Oven Air Fryer Pro: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/Breville%20Joule%20Oven%20Air%20Fryer%20Pro/product?p=1；BigGo Joule Oven Air Fryer Pro: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/Joule%20Oven%20Air%20Fryer%20Pro/product?p=1。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Breville Joule Oven Air Fryer Pro\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Breville%20Joule%20Oven%20Air%20Fryer%20Pro%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Breville Joule Oven Air Fryer Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Breville%20Joule%20Oven%20Air%20Fryer%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Breville Joule Oven Air Fryer Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Breville%20Joule%20Oven%20Air%20Fryer%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Breville Joule Oven Air Fryer Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Breville%20Joule%20Oven%20Air%20Fryer%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Breville Joule Oven Air Fryer Pro\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Breville%20Joule%20Oven%20Air%20Fryer%20Pro%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-extra-6-dmbj02-a900i9lq2",
    "category": "oven",
    "rank": 6,
    "budget": "value",
    "channel": "tw",
    "brand": "only",
    "model": "OM27-M54",
    "name": "微波大師 27L 氣炸烤箱微波爐",
    "price": {
      "currency": "TWD",
      "amount": 8630,
      "converted": 8630,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome OM27-M54 品號公開折扣價 NT$8,630。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ02A900I9LQ2/000001_1782379010.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBJ02-A900I9LQ2",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "27L",
      "尺寸：寬 52.3 x 深 48.8 x 高 30 cm",
      "重量：16 kg",
      "微波/烤箱/氣炸",
      "乾果/舒肥/優格",
      "質感黑"
    ],
    "description": "喜歡自己做優格和烘水果乾的人，平日也能拿這台 27 公升黑色微波爐來加熱便當。除了烘烤及氣炸，還提供舒肥模式。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMBJ02-A900I9LQ2"
    ],
    "pros": [
      "一機多用節省檯面",
      "高階款蒸烤與微波整合度高"
    ],
    "cons": [
      "腔體清潔與散熱空間要預留",
      "多功能機價格高且學習成本較大"
    ],
    "bestFor": "家電櫃空間有限，想一台整合微波、烤箱、氣炸或蒸烤的人。",
    "recommendation": "同類推薦：補入水波爐、氣炸微波與多合一款，方便依容量和烹調功能取捨。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "台灣原廠保固一年，請保留購買證明。配件不在保固範圍內。",
    "tags": [
      "多合一",
      "CP 值",
      "小家庭"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6810,
      "currency": "TWD",
      "converted": 6810,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1237709323&cgp=8990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【only這夏不煩了~省電又優惠！】only微波大師27L氣炸烤箱微波爐OM27-M54質感黑(節能標章27公升/乾果/舒肥/優格/氣炸鍋)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「東森購物 / 【only這夏不煩了~省電又優惠！】only微波大師27L氣炸烤箱微波爐OM27-M54質感黑(節能標章27公升/乾果/舒肥/優格/氣炸鍋)」最低價為 NT$6,810，最低點日期 2026-01-09。",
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
          "query": "site:reddit.com \"only OM27-M54\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22only%20OM27-M54%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"only OM27-M54\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22only%20OM27-M54%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"only OM27-M54\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22only%20OM27-M54%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"only OM27-M54\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22only%20OM27-M54%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"only OM27-M54\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22only%20OM27-M54%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBJ02-A900I9LQ2",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "oven-extra-7-dmbj6g-a900j947g",
    "category": "oven",
    "rank": 7,
    "budget": "value",
    "channel": "tw",
    "brand": "Cuisinart",
    "model": "AMW-90TW",
    "name": "25.5L 旗艦級三合一多功能微波氣炸烤箱",
    "price": {
      "currency": "TWD",
      "amount": 9999,
      "converted": 9999,
      "confidence": "PChome 2026-07-11 API 查核價"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ6GA900J947G/000001_1757918714.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBJ6G-A900J947G",
    "buyLabel": "PChome",
    "specs": [
      "25.5L",
      "尺寸：查不到",
      "重量：約 15.4 kg",
      "微波",
      "氣炸",
      "烤箱"
    ],
    "description": "宵夜想把披薩烤回酥脆口感，隔天午餐又需要微波熱飯，這台台灣版三合一機型把烤箱、氣炸和微波功能整合在 25.5 公升爐腔裡。",
    "descriptionSources": ["https://www.cuisinart.com.tw/index/product/productinfo.html?id=120", "https://24h.pchome.com.tw/prod/DMBJ6G-A900J947G"],
    "pros": [
      "一機多用節省檯面",
      "高階款蒸烤與微波整合度高"
    ],
    "cons": [
      "腔體清潔與散熱空間要預留",
      "多功能機價格高且學習成本較大"
    ],
    "bestFor": "家電櫃空間有限，想一台整合微波、烤箱、氣炸或蒸烤的人。",
    "recommendation": "同類推薦：補入水波爐、氣炸微波與多合一款，方便依容量和烹調功能取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Cuisinart",
      "多合一",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 7618,
      "currency": "TWD",
      "converted": 7618,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1198493665&cgp=8699",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Cuisinart 美膳雅】25.5L三合一微波氣炸烤箱/微波爐(AMW-90TW)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Cuisinart 美膳雅】25.5L三合一微波氣炸烤箱/微波爐(AMW-90TW)」最低價為 NT$7,618，最低點日期 2026-06-17。",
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
          "query": "site:reddit.com \"Cuisinart AMW-90TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Cuisinart%20AMW-90TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Cuisinart AMW-90TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Cuisinart%20AMW-90TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Cuisinart AMW-90TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Cuisinart%20AMW-90TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Cuisinart AMW-90TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Cuisinart%20AMW-90TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Cuisinart AMW-90TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Cuisinart%20AMW-90TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBJ6G-A900J947G",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "oven-extra-8-dmbj7p-1900hci3e",
    "category": "oven",
    "rank": 8,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "NN-BS1700",
    "name": "30L 蒸氣烘烤微波爐",
    "price": {
      "currency": "TWD",
      "amount": 29610,
      "converted": 29610,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ7P1900HCI3E/000001_1782972848.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBJ02-A900FP6N8",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "30L",
      "尺寸：寬 49.4 x 深 48.6 x 高 37 cm",
      "重量：約 20.4 kg",
      "蒸氣烘烤",
      "微波",
      "高階水波爐"
    ],
    "description": "蒸蛋想要細滑口感，可以用低溫蒸氣，烤肉則能切換過熱水蒸氣。這台 30 公升蒸烘烤微波爐也能處理每天的飯菜復熱。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/kitchen/microwave/nn-bs1700.specs.html", "https://www.panasonic.com/tw/consumer/kitchen/microwave/nn-bs1700.html"],
    "pros": [
      "一機多用節省檯面",
      "高階款蒸烤與微波整合度高"
    ],
    "cons": [
      "腔體清潔與散熱空間要預留",
      "多功能機價格高且學習成本較大"
    ],
    "bestFor": "家電櫃空間有限，想一台整合微波、烤箱、氣炸或蒸烤的人。",
    "recommendation": "同類推薦：補入水波爐、氣炸微波與多合一款，方便依容量和烹調功能取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Panasonic",
      "蒸烤",
      "旗艦"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 26200,
      "currency": "TWD",
      "converted": 26200,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1248393152&cgp=27900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Panasonic 國際牌】30L蒸烘烤微波爐(NN-BS1700)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Panasonic 國際牌】30L蒸烘烤微波爐(NN-BS1700)」最低價為 NT$26,200，最低點日期 2025-11-11。",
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
          "query": "site:reddit.com \"Panasonic NN-BS1700\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20NN-BS1700%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic NN-BS1700\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20NN-BS1700%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic NN-BS1700\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20NN-BS1700%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic NN-BS1700\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20NN-BS1700%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic NN-BS1700\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20NN-BS1700%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-extra-9-dmbj03-a900iyx0l",
    "category": "oven",
    "rank": 9,
    "budget": "mid",
    "channel": "tw",
    "brand": "Whirlpool",
    "model": "MWP329TST",
    "name": "Coloris 系列 32L 8 合 1 變頻氣炸蒸烤微波爐",
    "price": {
      "currency": "TWD",
      "amount": 22222,
      "converted": 22222,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 MWP329TST 單件 NT$22,222。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ03A900IYX0L/000001_1750758530.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/Whirlpool-%E6%83%A0%E8%80%8C%E6%B5%A6Coloris%E7%B3%BB%E5%88%97-32%E5%85%AC%E5%8D%878%E5%90%88%E4%B8%80%E5%85%A8%E8%83%BD%E8%AE%8A%E9%A0%BB%E6%B0%A3%E7%82%B8%E8%92%B8%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-%E5%A4%A7%E5%9C%B0%E6%A3%95-MWP3-12006007.html",
    "buyLabel": "Yahoo購物中心自營",
    "specs": [
      "32L",
      "尺寸：寬 48.7 x 深 53.3 x 高 38.2 cm",
      "重量：23.8 kg",
      "8 合 1",
      "變頻",
      "氣炸蒸烤微波"
    ],
    "description": "全家晚餐常要輪流蒸魚、氣炸雞翅和微波熱飯，這台大地棕八合一機型提供 32 公升空間。機身深 53.3 公分，擺放前可先量檯面。",
    "descriptionSources": [
      "https://www.keshop.com.tw/products/whirlpool-mwp329tst",
      "https://tw.buy.yahoo.com/gdsale/Whirlpool-%E6%83%A0%E8%80%8C%E6%B5%A6Coloris%E7%B3%BB%E5%88%97-32%E5%85%AC%E5%8D%878%E5%90%88%E4%B8%80%E5%85%A8%E8%83%BD%E8%AE%8A%E9%A0%BB%E6%B0%A3%E7%82%B8%E8%92%B8%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-%E5%A4%A7%E5%9C%B0%E6%A3%95-MWP3-12006007.html"
    ],
    "pros": [
      "一機多用節省檯面",
      "高階款蒸烤與微波整合度高"
    ],
    "cons": [
      "腔體清潔與散熱空間要預留",
      "多功能機價格高且學習成本較大"
    ],
    "bestFor": "家電櫃空間有限，想一台整合微波、烤箱、氣炸或蒸烤的人。",
    "recommendation": "同類推薦：補入水波爐、氣炸微波與多合一款，方便依容量和烹調功能取捨。",
    "score": 84,
    "voltage": "110V／60Hz（依 MWP329TST 原廠說明書；所選通路頻率欄與原廠資料不一致，購前核對機身銘牌）",
    "warranty": "Yahoo購物中心新品；原廠保固1年，範圍為產品故障，依所選賣場商品保證條款",
    "tags": [
      "Whirlpool",
      "32L",
      "多合一"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 21111,
      "currency": "TWD",
      "converted": 21111,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/Whirlpool-%E6%83%A0%E8%80%8C%E6%B5%A6Coloris%E7%B3%BB%E5%88%97-32%E5%85%AC%E5%8D%878%E5%90%88%E4%B8%80%E5%85%A8%E8%83%BD%E8%AE%8A%E9%A0%BB%E6%B0%A3%E7%82%B8%E8%92%B8%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-%E5%A4%A7%E5%9C%B0%E6%A3%95-MWP3-12006007.html",
      "sourceTitle": "Whirlpool MWP329TST 同型新品通路價",
      "evidenceSnippet": "2026-11-12 Yahoo 原商品公開價 NT$21111，公開折扣截至 2026-11-16T09:59:59+08:00；原商品主區有購買按鈕。 此價低於已查得的同型歷史最低價。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-12",
      "note": "採相同型號公開新品價；未計入個人券、點數、信用卡回饋、二手、福利品、展示品、拆封或整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Whirlpool MWP329TST\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Whirlpool%20MWP329TST%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Whirlpool MWP329TST\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Whirlpool%20MWP329TST%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Whirlpool MWP329TST\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Whirlpool%20MWP329TST%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Whirlpool MWP329TST\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Whirlpool%20MWP329TST%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Whirlpool MWP329TST\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Whirlpool%20MWP329TST%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "所選賣場明示無安裝、商品僅送到一樓；樓層搬運與定位服務及費用購前另洽。"
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/Whirlpool-%E6%83%A0%E8%80%8C%E6%B5%A6Coloris%E7%B3%BB%E5%88%97-32%E5%85%AC%E5%8D%878%E5%90%88%E4%B8%80%E5%85%A8%E8%83%BD%E8%AE%8A%E9%A0%BB%E6%B0%A3%E7%82%B8%E8%92%B8%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-%E5%A4%A7%E5%9C%B0%E6%A3%95-MWP3-12006007.html",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "oven-extra-10-dmbm0g-a900hf91a",
    "category": "oven",
    "rank": 10,
    "budget": "value",
    "channel": "tw",
    "brand": "Cuisinart",
    "model": "CSO-500TW",
    "name": "20L 多功能蒸氣氣炸烤箱",
    "price": {
      "currency": "TWD",
      "amount": 15800,
      "converted": 15800,
      "confidence": "2026-12-28 核對同型號主商品公開價與供貨條件",
      "basis": "retailer_current",
      "note": "美膳雅台灣官網 CSO-500TW 盒裝新品，未折抵隨附贈品或個人優惠。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM0GA900HF91A/000001_1768545220.jpg",
    "buyUrl": "https://www.cuisinart.com.tw/index/product/productinfo.html?id=127",
    "buyLabel": "美膳雅台灣官方商店",
    "specs": [
      "20L",
      "尺寸：查不到",
      "重量：查不到",
      "蒸氣",
      "氣炸",
      "烘焙"
    ],
    "description": "想先蒸再烤，雙烹飪模式能把兩道程序接起來。這台 20 公升氣炸烤箱有直噴蒸氣口和二十道預設菜單，適合嘗試不同蒸烤做法。",
    "descriptionSources": ["https://www.cuisinart.com.tw/index/product/productinfo.html?id=127"],
    "pros": [
      "一機多用節省檯面",
      "高階款蒸烤與微波整合度高"
    ],
    "cons": [
      "腔體清潔與散熱空間要預留",
      "多功能機價格高且學習成本較大"
    ],
    "bestFor": "家電櫃空間有限，想一台整合微波、烤箱、氣炸或蒸烤的人。",
    "recommendation": "同類推薦：補入水波爐、氣炸微波與多合一款，方便依容量和烹調功能取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "台灣官方商店販售，保固期限與適用範圍請向美膳雅確認。",
    "tags": [
      "Cuisinart",
      "氣炸",
      "蒸氣"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8599,
      "currency": "TWD",
      "converted": 8599,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBM0G-A900HF91A",
      "sourceTitle": "Cuisinart CSO-500TW 原商品頁",
      "evidenceSnippet": "2026-12-05 原商品主標題：20L多功能蒸氣氣炸烤箱 (CSO-500TW)；PChome DMBM0G-A900HF91A 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 2；採公開價 NT$8,599。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-05",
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
          "query": "site:reddit.com \"Cuisinart CSO-500TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Cuisinart%20CSO-500TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Cuisinart CSO-500TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Cuisinart%20CSO-500TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Cuisinart CSO-500TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Cuisinart%20CSO-500TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Cuisinart CSO-500TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Cuisinart%20CSO-500TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Cuisinart CSO-500TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Cuisinart%20CSO-500TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-extra-11-dmbj6q-a900eo5dh",
    "category": "oven",
    "rank": 11,
    "budget": "value",
    "channel": "tw",
    "brand": "Whirlpool",
    "model": "WSO2500B",
    "name": "25 公升獨立式蒸烤爐",
    "price": {
      "currency": "TWD",
      "amount": 9699,
      "converted": 9699,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome WSO2500B 品號公開報價 NT$9,699。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ6QA900EO5DH/000001_1704094465.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBJ6Q-A900EO5DH",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "25L",
      "尺寸：寬 50 x 深 44.1 x 高 33 cm",
      "重量：17 kg",
      "蒸烤",
      "舒肥",
      "低溫發酵"
    ],
    "description": "冬天做餐包可以先用低溫發酵功能，麵糰膨起後再切換烘烤。這款 25 公升獨立式蒸烤爐也能舒肥，適合在家準備肉類主菜。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMBJ6Q-A900EO5DH"
    ],
    "pros": [
      "一機多用節省檯面",
      "高階款蒸烤與微波整合度高"
    ],
    "cons": [
      "腔體清潔與散熱空間要預留",
      "多功能機價格高且學習成本較大"
    ],
    "bestFor": "家電櫃空間有限，想一台整合微波、烤箱、氣炸或蒸烤的人。",
    "recommendation": "同類推薦：補入水波爐、氣炸微波與多合一款，方便依容量和烹調功能取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Whirlpool",
      "蒸烤",
      "小家庭"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8699,
      "currency": "TWD",
      "converted": 8699,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1115702197&cgp=9999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Whirlpool 惠而浦】☆25公升獨立萬用式蒸烤爐WSO2500B(蒸氣.烘烤.旋風.發酵.烘培.附食譜)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Whirlpool 惠而浦】☆25公升獨立萬用式蒸烤爐WSO2500B(蒸氣.烘烤.旋風.發酵.烘培.附食譜)」最低價為 NT$8,699，最低點日期 2023-12-10。",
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
          "query": "site:reddit.com \"Whirlpool WSO2500B\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Whirlpool%20WSO2500B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Whirlpool WSO2500B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Whirlpool%20WSO2500B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Whirlpool WSO2500B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Whirlpool%20WSO2500B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Whirlpool WSO2500B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Whirlpool%20WSO2500B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Whirlpool WSO2500B\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Whirlpool%20WSO2500B%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBJ6Q-A900EO5DH",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "oven-extra-12-dmbm0g-a900g41cw",
    "category": "oven",
    "rank": 12,
    "budget": "premium",
    "channel": "tw",
    "brand": "SHARP",
    "model": "AX-XW10T",
    "name": "AIoT 智慧連網 30L 水波爐蒸氣烘烤微波爐",
    "price": {
      "currency": "TWD",
      "amount": 41900,
      "converted": 41900,
      "confidence": "2026-12-01 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-01 Yahoo購物中心同AX-XW10T公開價NT$41,900，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM0GA900G41CW/000001_1780306175.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/SHARP-%E5%A4%8F%E6%99%AE-30L-Healsio-AIoT%E6%99%BA%E6%85%A7%E9%80%A3%E7%B6%B2%E6%B0%B4%E6%B3%A2%E7%88%90-AX-XW10T-11978312.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "30L",
      "尺寸：寬 50 x 深 46.5 x 高 42 cm",
      "重量：23 kg",
      "水波爐",
      "AIoT",
      "蒸氣烘烤微波"
    ],
    "description": "晚餐用水波爐蒸蔬菜或烘烤雞腿，隔天也能用微波模式熱便當。這款 30 公升機型具備無線連網功能，適合已規劃智慧廚房的家庭。",
    "descriptionSources": ["https://tw.sharp/products/ax-xw10t", "https://tw.buy.yahoo.com/gdsale/SHARP-%E5%A4%8F%E6%99%AE-30L-Healsio-AIoT%E6%99%BA%E6%85%A7%E9%80%A3%E7%B6%B2%E6%B0%B4%E6%B3%A2%E7%88%90-AX-XW10T-11978312.html"],
    "pros": [
      "一機多用節省檯面",
      "高階款蒸烤與微波整合度高"
    ],
    "cons": [
      "腔體清潔與散熱空間要預留",
      "多功能機價格高且學習成本較大"
    ],
    "bestFor": "家電櫃空間有限，想一台整合微波、烤箱、氣炸或蒸烤的人。",
    "recommendation": "同類推薦：補入水波爐、氣炸微波與多合一款，方便依容量和烹調功能取捨。",
    "score": 81,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "SHARP",
      "水波爐",
      "旗艦"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 35550,
      "currency": "TWD",
      "converted": 35550,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1258356320&cgp=38800",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【SHARP 夏普】30L Healsio AIoT智慧連網水波爐-星燦銀(AX-XW10T-S)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【SHARP 夏普】30L Healsio AIoT智慧連網水波爐-星燦銀(AX-XW10T-S)」最低價為 NT$35,550，最低點日期 2026-06-27。",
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
          "query": "site:reddit.com \"SHARP AX-XW10T\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20AX-XW10T%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP AX-XW10T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20AX-XW10T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP AX-XW10T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20AX-XW10T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP AX-XW10T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20AX-XW10T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP AX-XW10T\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20AX-XW10T%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-extra-13-dmbj7p-1900hcm99",
    "category": "oven",
    "rank": 13,
    "budget": "value",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "NU-SC180B",
    "name": "20L 蒸氣烘烤爐",
    "price": {
      "currency": "TWD",
      "amount": 10250,
      "converted": 10250,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心自營，NU-SC180B 單件公開價 NT$10,250。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ7P1900HCM99/000001_1780393215.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/Panasonic-%E5%9C%8B%E9%9A%9B%E7%89%8C-20L%E8%92%B8%E6%B0%A3%E7%83%98%E7%83%A4%E7%88%90-NU-SC180B-12019259.html",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "20L",
      "尺寸：寬 40.4 x 深 43.8 x 高 37.6 cm",
      "重量：約 13.6 kg",
      "蒸氣烘烤",
      "18 項自動菜單",
      "120 度快速蒸"
    ],
    "description": "早餐同時蒸饅頭和地瓜，可依食材所需時間安排上下兩層。20 公升蒸氣烘烤爐支援 120°C 快速蒸，另有十八項自動菜單。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/kitchen/oven/steam-oven-cubie/nu-sc180b.html", "https://tw.buy.yahoo.com/gdsale/Panasonic-%E5%9C%8B%E9%9A%9B%E7%89%8C-20L%E8%92%B8%E6%B0%A3%E7%83%98%E7%83%A4%E7%88%90-NU-SC180B-12019259.html"],
    "pros": [
      "可蒸煮與烘烤",
      "18 項自動菜單"
    ],
    "cons": [
      "腔體清潔與散熱空間要預留",
      "多功能機價格高且學習成本較大"
    ],
    "bestFor": "經常蒸煮或烘烤小份量餐點的家庭。",
    "recommendation": "若主要需求是蒸菜與烘烤，可先確認 20 公升爐腔是否放得下常用餐盤。需要微波加熱時，另選明列微波功能的機型。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "依 Yahoo 購物中心及台灣原廠保固條款，請保留購買憑證。",
    "tags": [
      "Panasonic",
      "蒸氣",
      "省空間"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10045,
      "currency": "TWD",
      "converted": 10045,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1294871137&cgp=10250",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 Panasonic NU-SC180B 20 公升蒸氣烘烤爐",
      "evidenceSnippet": "Yahoo 購物中心 Panasonic NU-SC180B 20 公升蒸氣烘烤爐（品號 12019259）。LBJ 價格歷史顯示，2026-11-24 的最低價為 NT$10,045。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-19",
      "note": "只計 20 公升同型號機身，排除烤盤、配件與其他容量。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic NU-SC180B\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20NU-SC180B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic NU-SC180B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20NU-SC180B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic NU-SC180B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20NU-SC180B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic NU-SC180B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20NU-SC180B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic NU-SC180B\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20NU-SC180B%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-extra-14-dmbj0r-a900jt4zv",
    "category": "oven",
    "rank": 14,
    "budget": "mid",
    "channel": "tw",
    "brand": "SHARP",
    "model": "AX-XS10T",
    "name": "31L 極智烘烤系列水波爐",
    "price": {
      "currency": "TWD",
      "amount": 24900,
      "converted": 24900,
      "confidence": "2026-11-12 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "note": "Yahoo 原商品公開價 NT$24900；原商品主區有購買按鈕。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ0RA900JT4ZV/000001_1781238451.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/SHARP-%E5%A4%8F%E6%99%AE-31L-%E6%A5%B5%E6%99%BA%E7%83%98%E7%83%A4%E7%B3%BB%E5%88%97%E6%B0%B4%E6%B3%A2%E7%88%90-AX-XS10T-B-AX-XS10T-W-12030496.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "31L",
      "尺寸：寬 50 x 深 47.5 x 高 42 cm",
      "重量：23 kg",
      "極智烘烤",
      "水波爐",
      "黑/白"
    ],
    "description": "還拿不準一盤蔬菜要蒸多久，選好烹調模式後可讓機器感測食材並調整火候。31 公升水波爐也能手動選擇三段過熱水蒸氣。",
    "descriptionSources": ["https://tw.sharp/products/ax-xs10t", "https://tw.buy.yahoo.com/gdsale/SHARP-%E5%A4%8F%E6%99%AE-31L-%E6%A5%B5%E6%99%BA%E7%83%98%E7%83%A4%E7%B3%BB%E5%88%97%E6%B0%B4%E6%B3%A2%E7%88%90-AX-XS10T-B-AX-XS10T-W-12030496.html"],
    "pros": [
      "一機多用節省檯面",
      "高階款蒸烤與微波整合度高"
    ],
    "cons": [
      "腔體清潔與散熱空間要預留",
      "多功能機價格高且學習成本較大"
    ],
    "bestFor": "家電櫃空間有限，想一台整合微波、烤箱、氣炸或蒸烤的人。",
    "recommendation": "同類推薦：補入水波爐、氣炸微波與多合一款，方便依容量和烹調功能取捨。",
    "score": 79,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "SHARP",
      "31L",
      "均衡"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 22900,
      "currency": "TWD",
      "converted": 22900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=543539465&cgp=23900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【77限時優惠】SHARP夏普 AX-XS10T 31L 極智烘烤系列 水波爐 全新公司貨",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「蝦皮商城 - 集盛電器旗艦館 / 【77限時優惠】SHARP夏普 AX-XS10T 31L 極智烘烤系列 水波爐 全新公司貨」最低價為 NT$22,900，最低點日期 2026-06-26。",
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
          "query": "site:reddit.com \"SHARP AX-XS10T\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20AX-XS10T%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP AX-XS10T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20AX-XS10T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP AX-XS10T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20AX-XS10T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP AX-XS10T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20AX-XS10T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP AX-XS10T\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20AX-XS10T%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-extra-15-dmbj6q-a900eo9m8",
    "category": "oven",
    "rank": 15,
    "budget": "value",
    "channel": "tw",
    "brand": "Whirlpool",
    "model": "WSO322EB",
    "name": "32 公升獨立式萬用蒸烤爐",
    "price": {
      "currency": "TWD",
      "amount": 12800,
      "converted": 12800,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome WSO322EB 品號公開報價 NT$12,800。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMBJ6QA900EO9M8/000001_1716271473.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBJ6Q-A900EO9M8",
    "buyLabel": "PChome",
    "specs": [
      "32L",
      "尺寸：寬 53 x 深 45.7 x 高 40.5 cm",
      "重量：25 kg",
      "蒸氣",
      "烘烤",
      "旋風"
    ],
    "description": "週末要烤一大盤餅乾，可以用 32 公升獨立式蒸烤爐的旋風模式讓熱風循環。平時想做清蒸魚，也有蒸氣功能可用。",
    "descriptionSources": [
      "https://tw.buy.yahoo.com/gdsale/Whirlpool%E6%83%A0%E8%80%8C%E6%B5%A6-32%E5%85%AC%E5%8D%87%E7%8D%A8%E7%AB%8B%E5%BC%8F%E8%92%B8%E7%83%A4%E7%88%90-WSO322EB-9918064.html",
      "https://24h.pchome.com.tw/prod/DMBJ6Q-A900EO9M8"
    ],
    "pros": [
      "一機多用節省檯面",
      "高階款蒸烤與微波整合度高"
    ],
    "cons": [
      "腔體清潔與散熱空間要預留",
      "多功能機價格高且學習成本較大"
    ],
    "bestFor": "家電櫃空間有限，想一台整合微波、烤箱、氣炸或蒸烤的人。",
    "recommendation": "同類推薦：補入水波爐、氣炸微波與多合一款，方便依容量和烹調功能取捨。",
    "score": 78,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Whirlpool",
      "32L",
      "蒸烤"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 11869,
      "currency": "TWD",
      "converted": 11869,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBJ6Q-A900EO9M8",
      "sourceTitle": "Whirlpool WSO322EB 原商品頁",
      "evidenceSnippet": "2026-12-12 原商品主標題：32公升獨立式萬用蒸烤爐WSO322EB(蒸氣.烘烤.旋風.發酵.烘培.附食譜)；PChome DMBJ6Q-A900EO9M8 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 8；採公開價 NT$11,869。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"Whirlpool WSO322EB\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Whirlpool%20WSO322EB%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Whirlpool WSO322EB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Whirlpool%20WSO322EB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Whirlpool WSO322EB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Whirlpool%20WSO322EB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Whirlpool WSO322EB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Whirlpool%20WSO322EB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Whirlpool WSO322EB\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Whirlpool%20WSO322EB%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBJ6Q-A900EO9M8",
      "value": 4.7,
      "count": 15,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "oven-extra-16-dmbj8ja900h3u40",
    "category": "oven",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "brand": "LG",
    "model": "MJ3965BCP",
    "name": "39L 智慧變頻蒸烘烤微波爐",
    "price": {
      "currency": "TWD",
      "amount": 13536,
      "converted": 13536,
      "confidence": "2026-12-03 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-03 Yahoo購物中心同MJ3965BCP公開價NT$13,536，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ8JA900H3U40/000001_1749176905.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/LG-%E6%A8%82%E9%87%91-NeoChef-%E6%99%BA%E6%85%A7%E8%AE%8A%E9%A0%BB%E8%92%B8%E7%83%98%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-39%E5%85%AC%E5%8D%87-MJ3965BCP-11971476.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "39L",
      "尺寸：寬 54.4 x 深 52.5 x 高 32.7 cm",
      "重量：15 kg",
      "變頻微波",
      "蒸烘烤",
      "大容量"
    ],
    "description": "家中常用大烤皿做焗烤千層麵，可考慮這款 39 公升雪霧白機型。除了烘烤和蒸煮，還能用變頻微波加熱分裝好的餐盒。",
    "descriptionSources": ["https://www.lg.com/tw/cooking-appliances/microwave-ovens/mj3965bcp/", "https://tw.buy.yahoo.com/gdsale/LG-%E6%A8%82%E9%87%91-NeoChef-%E6%99%BA%E6%85%A7%E8%AE%8A%E9%A0%BB%E8%92%B8%E7%83%98%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-39%E5%85%AC%E5%8D%87-MJ3965BCP-11971476.html"],
    "pros": [
      "容量大、功能整合高",
      "適合取代微波爐與小烤箱"
    ],
    "cons": [
      "機身較大",
      "價格高於一般微波爐"
    ],
    "bestFor": "家電櫃空間有限，希望一台整合微波、蒸、烤、氣炸的人。",
    "recommendation": "補充推薦：39L 智慧變頻蒸烘烤微波爐 的優勢在容量大、功能整合高，但仍建議把機身較大納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "蒸烘烤",
      "大容量",
      "變頻"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 13351,
      "currency": "TWD",
      "converted": 13351,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/LG-%E6%A8%82%E9%87%91-NeoChef-%E6%99%BA%E6%85%A7%E8%AE%8A%E9%A0%BB%E8%92%B8%E7%83%98%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-39%E5%85%AC%E5%8D%87-MJ3965BCP-11971476.html",
      "sourceTitle": "LG MJ3965BCP 同型新品通路價",
      "evidenceSnippet": "2026-11-12 Yahoo 原商品公開價 NT$13351，公開折扣截至 2026-11-13T09:59:59+08:00；原商品主區有購買按鈕。 此價低於已查得的同型歷史最低價。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-12",
      "note": "採相同型號公開新品價；未計入個人券、點數、信用卡回饋、二手、福利品、展示品、拆封或整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG MJ3965BCP\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20MJ3965BCP%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG MJ3965BCP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20MJ3965BCP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG MJ3965BCP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20MJ3965BCP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG MJ3965BCP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20MJ3965BCP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG MJ3965BCP\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20MJ3965BCP%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-extra-17-dmbj0fa900aex9t",
    "category": "oven",
    "rank": 17,
    "budget": "mid",
    "channel": "tw",
    "brand": "HITACHI",
    "model": "MRO-VS700T",
    "name": "22L 過熱水蒸氣烘烤微波爐",
    "price": {
      "currency": "TWD",
      "amount": 14900,
      "converted": 14900,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ0FA900AEX9T/000001_1765349539.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBJ0F-A900AEX9T",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "22L",
      "尺寸：寬 50.3 x 深 41.6 x 高 34 cm",
      "重量：14 kg",
      "過熱水蒸氣",
      "微波/烘烤",
      "日系"
    ],
    "description": "想把微波爐擺在較淺的檯面上，這款 22 公升機身深約 41.6 公分。具備紅外線和溫度感測，除了加熱便當也能烤點心。",
    "descriptionSources": ["https://hitachi-homeappliances.com.tw/products/products_feature.php?pid=MRO-VS700T", "https://hitachi-homeappliances.com.tw/image/hsct/service/download/manual/MRO-VS700T_20240923.pdf"],
    "pros": [
      "水蒸氣料理彈性好",
      "體積比 30L 旗艦更好擺"
    ],
    "cons": [
      "容量有限",
      "操作學習成本較高"
    ],
    "bestFor": "家電櫃空間有限，希望一台整合微波、蒸、烤、氣炸的人。",
    "recommendation": "補充推薦：22L 過熱水蒸氣烘烤微波爐 的優勢在水蒸氣料理彈性好，但仍建議把容量有限納入取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "水蒸氣",
      "日系",
      "22L"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 14900,
      "currency": "TWD",
      "converted": 14900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1257411117&cgp=14900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【HITACHI 日立】22L過熱水蒸氣烘烤微波爐MRO-VS700T-R(預購)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【HITACHI 日立】22L過熱水蒸氣烘烤微波爐MRO-VS700T-R(預購)」最低價為 NT$14,900，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"HITACHI MRO-VS700T\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HITACHI%20MRO-VS700T%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HITACHI MRO-VS700T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HITACHI%20MRO-VS700T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HITACHI MRO-VS700T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HITACHI%20MRO-VS700T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HITACHI MRO-VS700T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HITACHI%20MRO-VS700T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HITACHI MRO-VS700T\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HITACHI%20MRO-VS700T%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-extra-18-dmbm1pa900garya",
    "category": "oven",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "brand": "HITACHI",
    "model": "MROS800AT",
    "name": "過熱水蒸氣烘烤微波爐",
    "price": {
      "currency": "TWD",
      "amount": 22908,
      "converted": 22908,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 MROS800AT 單件 NT$22,908。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ031900I80DM/000001_1778655849.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/HITACHI-%E6%97%A5%E7%AB%8B-%E9%81%8E%E7%86%B1%E6%B0%B4%E8%92%B8%E6%B0%A3%E7%83%98%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-%E7%88%B5%E8%89%B2%E9%BB%91-MROS800AT-11995105.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "過熱水蒸氣",
      "尺寸：寬 48.7 x 深 43 x 高 38 cm",
      "重量：16 kg",
      "烘烤微波",
      "高階日系",
      "多功能"
    ],
    "description": "加熱分量不同的飯菜時，重量和溫度感測器能協助判斷加熱條件。爵色黑機款採 31 公升平面爐腔，也能用過熱水蒸氣烘烤。",
    "descriptionSources": [
      "https://www.hitachi-homeappliances.com.tw/products/products_compare.php?gid=C01&prod=MRO-S800AT",
      "https://tw.buy.yahoo.com/gdsale/HITACHI-%E6%97%A5%E7%AB%8B-%E9%81%8E%E7%86%B1%E6%B0%B4%E8%92%B8%E6%B0%A3%E7%83%98%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-%E7%88%B5%E8%89%B2%E9%BB%91-MROS800AT-11995105.html"
    ],
    "pros": [
      "功能比入門水波爐完整",
      "適合常做烤蒸料理"
    ],
    "cons": [
      "價格不低",
      "需要時間熟悉菜單"
    ],
    "bestFor": "家電櫃空間有限，希望一台整合微波、蒸、烤、氣炸的人。",
    "recommendation": "補充推薦：過熱水蒸氣烘烤微波爐 的優勢在功能比入門水波爐完整，但仍建議把價格不低納入取捨。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "水波爐",
      "高階",
      "日系"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 20805,
      "currency": "TWD",
      "converted": 20805,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1270572350&cgp=21534",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：HITACHI MROS800AT 過熱水蒸氣烘烤微波爐",
      "evidenceSnippet": "LBJ 比價撿便宜歷史價格顯示 Yahoo購物中心同型號新品最低價為 NT$20,805，最低點日期 2026-05-05。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-18",
      "note": "採用 LBJ 比價撿便宜可公開查核的價格歷史；同型號／規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HITACHI MROS800AT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HITACHI%20MROS800AT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HITACHI MROS800AT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HITACHI%20MROS800AT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HITACHI MROS800AT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HITACHI%20MROS800AT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HITACHI MROS800AT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HITACHI%20MROS800AT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HITACHI MROS800AT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HITACHI%20MROS800AT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-extra-19-dmbj5pa900gn8pm",
    "category": "oven",
    "rank": 19,
    "budget": "premium",
    "channel": "tw",
    "brand": "HITACHI",
    "model": "MROBK5000AT",
    "name": "過熱水蒸氣烘烤微波爐",
    "price": {
      "currency": "TWD",
      "amount": 48668,
      "converted": 48668,
      "basis": "retailer_current",
      "confidence": "2026-11-23 核對原商品主區及同一商品公開價和供貨條件",
      "note": "2026-11-23 Yahoo購物中心同MROBK5000AT公開價NT$48,668，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ5PA900GN8PM/000001_1750840663.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/HITACHI-%E6%97%A5%E7%AB%8B-%E9%81%8E%E7%86%B1%E6%B0%B4%E8%92%B8%E6%B0%A3%E7%83%98%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-MROBK5000AT-11995474.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "旗艦水波爐",
      "尺寸：寬 50 x 深 45.9 x 高 41.8 cm",
      "重量：24 kg",
      "過熱水蒸氣",
      "烘烤微波",
      "多功能"
    ],
    "description": "今天熱一小碗飯，明天換成一大盤菜，W Scan 可同時偵測重量與溫度，協助調整加熱。這台微波爐也能用過熱水蒸氣烘烤。",
    "descriptionSources": ["https://www.hitachi-homeappliances.com.tw/products/products_compare.php?gid=C01&prod=MRO-BK5000AT%28NEW%29", "https://tw.buy.yahoo.com/gdsale/HITACHI-%E6%97%A5%E7%AB%8B-%E9%81%8E%E7%86%B1%E6%B0%B4%E8%92%B8%E6%B0%A3%E7%83%98%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-MROBK5000AT-11995474.html"],
    "pros": [
      "規格完整、適合重度料理",
      "可整合多台小家電"
    ],
    "cons": [
      "價格高",
      "尺寸與散熱空間要先量"
    ],
    "bestFor": "家電櫃空間有限，希望一台整合微波、蒸、烤、氣炸的人。",
    "recommendation": "補充推薦：過熱水蒸氣烘烤微波爐 的優勢在規格完整、適合重度料理，但仍建議把價格高納入取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "旗艦",
      "水波爐",
      "多合一"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 45748,
      "currency": "TWD",
      "converted": 45748,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1270572353&cgp=46722",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：HITACHI 日立 過熱水蒸氣烘烤微波爐 MROBK5000AT",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / HITACHI 日立 過熱水蒸氣烘烤微波爐 MROBK5000AT」最低價為 NT$45,748，最低點日期 2026-06-10。",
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
          "query": "site:reddit.com \"HITACHI MROBK5000AT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HITACHI%20MROBK5000AT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HITACHI MROBK5000AT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HITACHI%20MROBK5000AT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HITACHI MROBK5000AT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HITACHI%20MROBK5000AT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HITACHI MROBK5000AT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HITACHI%20MROBK5000AT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HITACHI MROBK5000AT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HITACHI%20MROBK5000AT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/HITACHI-%E6%97%A5%E7%AB%8B-%E9%81%8E%E7%86%B1%E6%B0%B4%E8%92%B8%E6%B0%A3%E7%83%98%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-MROBK5000AT-11995474.html",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "oven-extra-20-dmbm0ga900h5125",
    "category": "oven",
    "rank": 20,
    "budget": "premium",
    "channel": "tw",
    "brand": "Svago",
    "model": "VE8966",
    "name": "蒸烘烤變頻微波爐",
    "price": {
      "currency": "TWD",
      "amount": 41724,
      "converted": 41724,
      "confidence": "2027-01-02 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome VE8966 品號公開折扣價 NT$41,724。通路標示含標準安裝。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM0GA900H5125/000001_1783054719.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBJ7E-A900GKOOI",
    "buyLabel": "PChome",
    "specs": [
      "32 公升蒸烘烤變頻微波爐",
      "尺寸：寬 59.5 x 深 49.5 x 高 45.7 cm",
      "重量：查不到",
      "額定 220V／60Hz，最大消耗功率 1570W",
      "最高 230°C，支援雙動力烤與 Plus Steam 追加蒸氣",
      "外部加水，四種清潔模式"
    ],
    "description": "小廚房想在同一格廚櫃蒸魚、烤麵包和微波復熱，可考慮這款 32 公升嵌入式機種。烤製時能追加蒸氣，安裝前要確認有 220V 電源。",
    "descriptionSources": [
      "https://www.svago-kitchens.com.tw/Product/View/81491"
    ],
    "pros": [
      "32 公升爐腔整合蒸、烤與變頻微波",
      "烘烤時可以追加蒸氣，能從外部加水"
    ],
    "cons": [
      "需 220V 電源，不能直接用一般 110V 插座",
      "爐腔容量與櫃體開孔尺寸要分開確認"
    ],
    "bestFor": "想整合蒸、烤和微波，且廚櫃有合適開孔和 220V 電源的家庭。",
    "recommendation": "只打算留一格廚櫃給蒸、烤和微波的家庭，可先比對常用烤盤和 32 公升爐腔。機身深 49.5 公分，櫃體開孔、散熱間距與 220V 電源要另依安裝圖確認。",
    "score": 82,
    "voltage": "220V／60Hz，最大消耗功率 1570W，原廠列電流約 7.1A。安裝前請由合格人員確認插座及迴路。",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "蒸烘烤",
      "變頻",
      "家電櫃"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 36453,
      "currency": "TWD",
      "converted": 36453,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1158734616&cgp=43920",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【SVAGO】全省安裝 蒸烘烤變頻微波爐(VE8966)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【SVAGO】全省安裝 蒸烘烤變頻微波爐(VE8966)」最低價為 NT$36,453，最低點日期 2025-10-25。",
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
          "query": "site:reddit.com \"Svago VE8966\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Svago%20VE8966%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Svago VE8966\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Svago%20VE8966%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Svago VE8966\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Svago%20VE8966%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Svago VE8966\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Svago%20VE8966%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Svago VE8966\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Svago%20VE8966%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "主商品頁明示含標準安裝，特殊搬運及額外施工另行報價。金額不扣贈品。"
    }
  },
  {
    "id": "oven-costco-bruno-bxm301",
    "category": "oven",
    "rank": 21,
    "budget": "value",
    "channel": "tw",
    "brand": "BRUNO",
    "model": "BXM301-IV-KE",
    "name": "多功能氣炸烤箱",
    "price": {
      "currency": "TWD",
      "amount": 2999,
      "converted": 2999,
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "note": "2026-12-12 Costco好市多同BXM301-IV-KE公開單品價NT$2,999（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h5f/h94/382254135640094.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Cookers-Oven-Microwaves-Food-Waste-Machine/BRUNO-Air-Fryer-Oven-BXM301-IV-KE/p/153079",
    "buyLabel": "Costco 好市多",
    "specs": [
      "多功能氣炸烤箱",
      "尺寸：寬 33.4 x 深 34.8 x 高 32.2 cm",
      "重量：約 4.8 kg",
      "烘烤/氣炸",
      "家電櫃友善小型機",
      "Costco 評價 4.7 / 21 則"
    ],
    "description": "米杏色氣炸烤箱寬約 33.4 公分，適合檯面不大的小廚房。早上用來烤吐司，下午換氣炸模式做一小盤薯條或雞塊。",
    "descriptionSources": ["https://bruno.kenk.com.tw/article_d.php?id=495&lang=tw&tb=3", "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Cookers-Oven-Microwaves-Food-Waste-Machine/BRUNO-Air-Fryer-Oven-BXM301-IV-KE/p/153079"],
    "pros": [
      "價格低、體積較好安排",
      "Costco 評價 4.7"
    ],
    "cons": [
      "容量與火力不如大型蒸烤爐",
      "不含微波功能"
    ],
    "bestFor": "小家庭、租屋族或想用一台小烤箱兼顧氣炸與烘烤的人。",
    "recommendation": "好市多補充推薦：BXM301 可作為 Costco 多功能小烤箱代表，補足大型水波爐之外的低價選項。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依 Costco 好市多商品頁、品牌保固與退貨政策",
    "tags": [
      "Costco",
      "氣炸烤箱",
      "小型"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2999,
      "currency": "TWD",
      "converted": 2999,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1260489680&cgp=2999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】BRUNO 多功能氣炸烤箱 BXM301-IV-KE BRUNO Air Fryer Oven BXM301-IV-KE",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】BRUNO 多功能氣炸烤箱 BXM301-IV-KE BRUNO Air Fryer Oven BXM301-IV-KE」最低價為 NT$2,999，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"BRUNO BXM301-IV-KE\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BRUNO%20BXM301-IV-KE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BRUNO BXM301-IV-KE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BRUNO%20BXM301-IV-KE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BRUNO BXM301-IV-KE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BRUNO%20BXM301-IV-KE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BRUNO BXM301-IV-KE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BRUNO%20BXM301-IV-KE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BRUNO BXM301-IV-KE\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BRUNO%20BXM301-IV-KE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-costco-gourmia-gaf858",
    "category": "oven",
    "rank": 22,
    "budget": "value",
    "channel": "tw",
    "brand": "Gourmia",
    "model": "GAF858",
    "name": "數位氣炸鍋",
    "price": {
      "currency": "TWD",
      "amount": 1769,
      "converted": 1769,
      "confidence": "2026-12-26 核對原商品主區公開價與供貨條件",
      "note": "2026-12-26 Costco好市多同GAF858公開單品價NT$1,769（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hd8/h30/308063201099806.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Cookers-Oven-Microwaves-Food-Waste-Machine/Gourmia-Digital-Air-Fryer-GAF858/p/6232432",
    "buyLabel": "Costco 好市多",
    "specs": [
      "8qt / 7.5L",
      "尺寸：寬 29.7 x 深 38.7 x 高 29.2 cm",
      "重量：約 5.6 kg",
      "110V / 60Hz",
      "1650W",
      "含蒸烤架與酥脆烤盤",
      "Costco 評價 4.7 / 160 則"
    ],
    "description": "家庭聚餐要氣炸一整批雞翅，這台數位氣炸鍋有約 7.5 公升容量，附酥脆烤盤和蒸烤架。台灣通路版為 110V、1650W。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Cookers-Oven-Microwaves-Food-Waste-Machine/Gourmia-Digital-Air-Fryer-GAF858/p/6232432"],
    "pros": [
      "評價與評論數達標",
      "功能定位清楚"
    ],
    "cons": [
      "需要預留散熱與清潔空間",
      "多功能機學習成本較高"
    ],
    "bestFor": "家電櫃有限、想整合氣炸、烘烤或蒸烤的人",
    "recommendation": "好市多補充推薦：數位氣炸鍋 評價不錯，補進多功能氣炸烤箱/微波爐分類作為 Costco 候選比較。",
    "score": 87,
    "voltage": "110V / 60Hz",
    "warranty": "依 Costco 好市多商品頁與品牌保固標示",
    "tags": [
      "Costco",
      "好市多",
      "氣炸鍋",
      "7.5L",
      "平價"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1399,
      "currency": "TWD",
      "converted": 1399,
      "sourceUrl": "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Cookers-Oven-Microwaves-Food-Waste-Machine/Gourmia-Digital-Air-Fryer-GAF858/p/6232432",
      "sourceTitle": "Costco 好市多：Gourmia 數位氣炸鍋 GAF858",
      "evidenceSnippet": "Costco 好市多商品頁於 2026-07-13 顯示同型號新品公開價 NT$1,399，低於既有可驗證史低。",
      "sourceKind": "retailer_page",
      "confidence": "high",
      "checkedAt": "2026-07-13",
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
          "query": "site:reddit.com \"Gourmia GAF858\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Gourmia%20GAF858%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Gourmia GAF858\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Gourmia%20GAF858%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Gourmia GAF858\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Gourmia%20GAF858%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Gourmia GAF858\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Gourmia%20GAF858%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Gourmia GAF858\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Gourmia%20GAF858%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-costco-sharp-ax-as10t",
    "category": "oven",
    "rank": 23,
    "budget": "premium",
    "channel": "tw",
    "brand": "SHARP",
    "model": "AX-AS10T(W)",
    "name": "26 公升水波爐",
    "price": {
      "currency": "TWD",
      "amount": 19999,
      "converted": 19999,
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-12 Costco好市多同AX-AS10T(W)公開單品價NT$19,999（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h0f/hf9/206736935813150.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Cookers-Oven-Microwaves-Food-Waste-Machine/SHARP-26-L-Healsio-Water-Oven-AX-AS10TW/p/143973",
    "buyLabel": "Costco 好市多",
    "specs": [
      "26L",
      "尺寸：寬 50 x 深 46.5 x 高 38.5 cm",
      "重量：21 kg",
      "水波爐 / 蒸烤",
      "110V / 60Hz",
      "800-1430W",
      "Costco 評價 4.7 / 45 則"
    ],
    "description": "想用同一台機器蒸點心和烤魚，白色 26 公升水波爐可在兩種做法間切換。機身高 38.5 公分，上方還要預留散熱空間。",
    "descriptionSources": ["https://tw.sharp/sites/default/files/uploads_service/CS%E8%AA%AA%E6%98%8E%E6%9B%B8/%E6%B0%B4%E6%B3%A2%E7%88%90/AX-AS10T%E4%BD%BF%E7%94%A8%E8%AA%AA%E6%98%8E%E6%9B%B8.pdf", "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Cookers-Oven-Microwaves-Food-Waste-Machine/SHARP-26-L-Healsio-Water-Oven-AX-AS10TW/p/143973"],
    "pros": [
      "評價與評論數達標",
      "功能定位清楚"
    ],
    "cons": [
      "需要預留散熱與清潔空間",
      "多功能機學習成本較高"
    ],
    "bestFor": "家電櫃有限、想整合氣炸、烘烤或蒸烤的人",
    "recommendation": "好市多補充推薦：26 公升水波爐 評價不錯，補進多功能氣炸烤箱/微波爐分類作為 Costco 候選比較。",
    "score": 88,
    "voltage": "110V / 60Hz",
    "warranty": "依 Costco 好市多商品頁與品牌全機 1 年保固標示",
    "tags": [
      "Costco",
      "好市多",
      "水波爐",
      "蒸烤",
      "26L"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 15899,
      "currency": "TWD",
      "converted": 15899,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1212821458&cgp=19999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】夏普 26公升水波爐 AX-AS10T(W) SHARP 26 L Healsio Water Oven AX-AS10T(W)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】夏普 26公升水波爐 AX-AS10T(W) SHARP 26 L Healsio Water Oven AX-AS10T(W)」最低價為 NT$15,899，最低點日期 2026-04-13。",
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
          "query": "site:reddit.com \"SHARP AX-AS10T(W)\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20AX-AS10T(W)%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP AX-AS10T(W)\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20AX-AS10T(W)%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP AX-AS10T(W)\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20AX-AS10T(W)%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP AX-AS10T(W)\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20AX-AS10T(W)%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP AX-AS10T(W)\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20AX-AS10T(W)%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-ninja-crispi-mw101",
    "category": "oven",
    "rank": 24,
    "topPick": false,
    "budget": "premium",
    "channel": "global",
    "brand": "Ninja",
    "model": "MW101",
    "name": "Crispi 5.5qt 氣炸微波爐",
    "price": {
      "currency": "USD",
      "amount": 449.99,
      "converted": 14926,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價；ExchangeRate-API 2027-01-01 匯率換算",
      "basis": "retailer_current",
      "note": "2026-12-15 原購買頁回傳 HTTP 403，無法核實同版本價格及庫存。 保留先前參考價 USD 449.99，購前請先確認供貨與實際金額。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "retained": true
    },
    "image": "https://assets.sharkninja.com/image/upload/f_auto/q_auto/SharkNinja-NA/MW101_01.jpg",
    "buyUrl": "https://www.sharkninja.com/ninja-crispi-microwave/MW101.html",
    "buyLabel": "SharkNinja 美國官方（當日價格／供貨待確認）",
    "specs": [
      "5.5qt（約 5.2L）CleanCrisp 玻璃籃，約 8–10 人份",
      "1000W 微波 + 1700W 氣炸／對流，最高 450°F",
      "14 合 1：8 種微波預設、5 種氣炸預設與 FusionCrisp",
      "平板式內腔；較 0.9 cu ft 轉盤式多 40% 可用空間",
      "尺寸：查不到",
      "重量：約 18.6 kg",
      "120V 美規；PFAS／PTFE-free 玻璃烹調容器"
    ],
    "description": "冷掉的炸物想熱透又保有酥脆外皮，可用 FusionCrisp 結合微波和氣炸。這台美規 120V 機型採平板式爐腔，配約 5.2 公升玻璃籃。",
    "descriptionSources": [
      "https://www.sharkninja.com/ninja-crispi-microwave/MW101.html"
    ],
    "pros": [
      "微波與氣炸真正整合，能快速加熱後再做酥脆表面",
      "5.5qt PFAS／PTFE-free 玻璃籃可直接備料、烹調與上桌",
      "平板式內腔沒有轉盤，容器配置較彈性"
    ],
    "cons": [
      "美規 120V、1700W 約 14.2A，台灣 110V 常見 15A 迴路接近上限，需獨立迴路與專業確認",
      "僅美國官方 1 年有限保固，未含國際運費、進口稅與台灣維修保固",
      "機身約 18.6kg，檯面占用與散熱空間需求高"
    ],
    "bestFor": "已確認 120V 專用迴路、能承擔進口與無台灣保固風險，並想把檯面微波爐與氣炸鍋整併的海外參考買家。",
    "recommendation": "海外新品參考：FusionCrisp 與 5.5qt 玻璃籃很有差異化，但 120V／1700W、高重量及美國保固風險明顯，不列台灣 Top Pick；購買前應由電工確認迴路與插座負載。",
    "score": 81,
    "voltage": "美規 120V、1700W；台灣使用需獨立迴路與專業確認，不建議共用延長線",
    "warranty": "美國官方 1 年有限保固；無台灣公司貨保固",
    "tags": [
      "海外",
      "新品",
      "氣炸微波",
      "FusionCrisp",
      "玻璃籃",
      "120V"
    ],
    "releaseDate": "2026-07-16",
    "historicalLow": {
      "status": "not_found",
      "amount": null,
      "currency": "USD",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "checkedAt": "2026-07-17",
      "note": "MW101 於 2026-07-16 新上市；查核 exact-model 價格歷史與優惠來源僅見官方上市現價 US$449.99，未找到可公開驗證的可信新品歷史最低價。上市 MSRP／現價不得直接推定為史低。海外價格未含國際運費、進口稅、電壓／插頭與台灣保固風險。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Ninja MW101\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Ninja%20MW101%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Ninja MW101\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Ninja%20MW101%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Ninja MW101\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Ninja%20MW101%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Ninja MW101\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Ninja%20MW101%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Ninja MW101\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Ninja%20MW101%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-ninja-sfp701tw",
    "category": "oven",
    "rank": 25,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "NINJA",
    "model": "SFP701TW",
    "name": "Combi 14 合 1 多功能氣炸蒸烤箱",
    "price": {
      "currency": "TWD",
      "amount": 10900,
      "converted": 10900,
      "confidence": "2026-12-18 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "SharkNinja 台灣官方 SFP701TW 12.5L 單機價 10,900 元，未扣訂閱券。"
    },
    "image": "https://sharkninja.tw/cdn/shop/files/1_814ff1dc-2e54-41b6-84b8-bf2af373ecac.jpg?v=1769416258",
    "buyUrl": "https://sharkninja.tw/products/combi-sfp701tw",
    "buyLabel": "SharkNinja 台灣官方商城",
    "specs": [
      "12.5L / 14 種烹調模式 / 4–6 人料理份量",
      "高溫水蒸氣＋360°旋風氣炸 / 下蒸上烤雙層同步烹調",
      "40–240°C 控溫 / 可放 8 人份米飯、一隻烤雞或 10 吋披薩",
      "尺寸：寬 39.5 x 深 37.5 x 高 33.5 cm",
      "重量：10.5 kg",
      "110V / 60Hz / 1580W / BSMI R3H226",
      "陶瓷不沾配件可放洗碗機"
    ],
    "description": "一餐想讓米飯和主菜一起上桌，雙層設計能下層蒸飯、上層旋風氣炸。這款台灣版有十四種烹調模式，陶瓷不沾配件可進洗碗機。",
    "descriptionSources": ["https://sharkninja.tw/products/combi-sfp701tw"],
    "pros": [
      "下蒸上烤可同步完成主食、蔬菜與肉類",
      "14 種模式與 40–240°C 溫域涵蓋日常蒸烤氣炸",
      "台灣官方現貨、110V／60Hz 與一年保固明確"
    ],
    "cons": [
      "1580W 高功率需確認家電櫃插座與同迴路負載",
      "蒸氣與高溫運作需預留上方、後方散熱空間",
      "12.5L 雖可做家庭餐，仍小於大型水波爐或嵌入式蒸烤箱"
    ],
    "bestFor": "家電櫃空間有限，想以一台 110V 機器完成蒸、烤、氣炸與雙層同步料理的 1–4 人家庭。",
    "recommendation": "蒸烤氣炸整合推薦：相較純氣炸烤箱，多了高溫蒸氣與上下層同步餐；購買前務必依機身尺寸再加散熱距離確認櫃位。",
    "score": 90,
    "voltage": "110V / 60Hz / 1580W；需使用合規插座並確認迴路負載",
    "warranty": "SharkNinja 台灣官方 1 年保固",
    "tags": [
      "12.5L",
      "14合1",
      "氣炸",
      "蒸烤",
      "雙層同步",
      "110V"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8818,
      "currency": "TWD",
      "converted": 8818,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1265497885&cgp=9900",
      "sourceTitle": "LBJ 比價撿便宜歷史價格｜momo 店+ 錦達數位家電 Ninja Combi SFP701TW 14 合 1 氣炸蒸烤箱",
      "evidenceSnippet": "LBJ 追蹤momo 店+ 錦達數位家電 Ninja Combi SFP701TW 14 合 1 氣炸蒸烤箱（品號 TP00049050000119）。17 筆價格紀錄中的最低價為 NT$8,818，出現在 2026-06-16、2026-06-18。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-18",
      "note": "僅採台灣 SFP701TW，賣場列一年保固。排除 SFP700TW、海外版本與配件。採可信通路公開新品歷史價格，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"NINJA SFP701TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22NINJA%20SFP701TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"NINJA SFP701TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22NINJA%20SFP701TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"NINJA SFP701TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22NINJA%20SFP701TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"NINJA SFP701TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22NINJA%20SFP701TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"NINJA SFP701TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22NINJA%20SFP701TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "oven-hitachi-hmr-da2713",
    "category": "oven",
    "rank": 26,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "HITACHI",
    "model": "HMR-DA2713",
    "name": "27L 變頻氣炸微波烤箱（台灣110V版）",
    "price": {
      "currency": "TWD",
      "amount": 7994,
      "converted": 7994,
      "basis": "retailer_current",
      "confidence": "2026-12-17 核對原商品主區公開價與供貨條件",
      "note": "2026-12-17 PChome 同HMR-DA2713公開價NT$7,994，未另扣個人券、點數與信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "通路未明示含安裝；獨立式開放檯面使用，官方禁止嵌入/櫥櫃內使用，須留上方20cm、左右各5cm、後方10cm；只用接地插座、不使用延長線，搬運/施工如需另詢。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBJ5PA900HSLQT/000001_1750839437.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBJ5P-A900HSLQT",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "27L；變頻微波＋3D旋風氣炸＋燒烤／烘烤＋組合烹調",
      "尺寸：寬 49.5 x 深 42.4 x 高 29 cm",
      "重量：12.4 kg",
      "電壓／頻率：110V／60Hz（台灣版）；微波額定1450W、烘烤1480W",
      "微波輸出900W、燒烤950W；33道自動行程",
      "玻璃轉盤＋炸盤＋高低烤架；配件僅依說明書指定模式使用",
      "散熱：上方20cm、左右各5cm、後方10cm；禁止放入櫥櫃、非嵌入式",
      "無過熱水蒸氣料理；蒸氣清潔為手動清潔功能",
      "火力段數：官方簡介5段與規格表10段互有衝突，購前確認台灣說明書及實機"
    ],
    "description": "這台 27 公升台灣版以變頻微波加熱便當，也能用旋風氣炸做薯條。三十三道自動行程方便選菜，蒸氣清潔功能僅供清潔爐腔。",
    "descriptionSources": ["https://hitachi-homeappliances.com.tw/products/products_feature.php?pid=HMR-DA2713", "https://24h.pchome.com.tw/prod/DMBJ5P-A900HSLQT"],
    "pros": [
      "萬元內整合微波、氣炸與烘烤",
      "官方台灣規格、1年原廠保固可核",
      "本體高29cm，另須保留上方20cm散熱"
    ],
    "cons": [
      "沒有過熱水蒸氣料理功能",
      "官方禁止置於櫥櫃，家電櫃空間有限者須先確認",
      "有玻璃轉盤，容器與金屬配件須依模式限制使用"
    ],
    "bestFor": "需要微波加氣炸、預算萬元內且有開放檯面的小家庭。",
    "recommendation": "平價多合一選擇；只採台灣110V/60Hz版，不視為MRO系列直接後繼。先確認散熱、開門與接地插座空間，需要蒸氣料理者另選。",
    "score": 86,
    "voltage": "110V／60Hz（台灣版；不可套用香港/新加坡230V版）",
    "warranty": "台灣原廠保固1年（PChome原頁明示）",
    "tags": [
      "多合一",
      "氣炸",
      "變頻微波",
      "開放檯面"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 7994,
      "currency": "TWD",
      "converted": 7994,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBJ5P-A900HSLQT",
      "sourceTitle": "Lowcast 比價趨勢：PChome HITACHI 日立 27L變頻氣炸微波烤箱HMRDA2713",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DMBJ5P-A900HSLQT 的 63 天價格記錄最低為 NT$7,994，2026-11-23 歷史點同額；當日原頁同款主商品公開價、可購動作及配送可重現，API Qty 2。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-24",
      "note": "同型號同規格新品、同一PChome SKU過往公開單件價，未扣個人券、點數、刷卡回饋或贈品；屬可驗證記錄最低，非保證全網或上市以來最低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-21",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"HMR-DA2713\" site:mobile01.com",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.bing.com/search?q=%22HMR-DA2713%22%20site%3Amobile01.com"
        },
        {
          "platform": "PTT",
          "query": "\"HMR-DA2713\" site:ptt.cc",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.bing.com/search?q=%22HMR-DA2713%22%20site%3Aptt.cc"
        },
        {
          "platform": "Reddit",
          "query": "\"HMR-DA2713\" site:reddit.com",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.bing.com/search?q=%22HMR-DA2713%22%20site%3Areddit.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBJ5P-A900HSLQT",
      "value": 4.4,
      "count": 17,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "oven-panasonic-nn-bs8dk",
    "category": "oven",
    "brand": "Panasonic",
    "model": "NN-BS8DK",
    "name": "30L 智慧4in1蒸烘烤微波爐（台灣公司貨）",
    "rank": 27,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 24000,
      "converted": 24000,
      "basis": "retailer_current",
      "confidence": "2026-10-30 雅光電器NN-BS8DK原主商品公開價，人工核對可購按鈕與尚有庫存。",
      "note": "2026-10-31 原頁同型號公開價格24000元；不扣會員券、信用卡、點數或贈品，銷售／出貨條件依原通路。"
    },
    "installation": {
      "status": "not_stated",
      "note": "所選微波爐頁未明示含基本安裝或搬運定位；台灣本島以外配送需另洽，交期、樓層/定位與電力施工費用購前確認。放置時上方預留8cm、前方開放，依原廠說明保留安全與維修空間。"
    },
    "image": "https://cdn1-next.cybassets.com/media/W1siZiIsIjI3Njc0L3Byb2R1Y3RzLzczMTM2MTAyLzE3OTI2NTAxODlfMTE2ZTY4NjFiMzJlNmNlMTg0OTcuanBlZyJdLFsicCIsInRodW1iIiwiNDgweDQ4MCJdXQ.jpeg?sha=e33534b4d44afc4d",
    "buyUrl": "https://www.yk01.com.tw/products/nnbs8dk",
    "buyLabel": "雅光電器（台灣公司貨）",
    "specs": [
      "類型：30L蒸烘烤微波爐；蒸氣、烘烤、燒烤與微波四合一，台灣完整型號NN-BS8DK",
      "加熱：紅外線自動加熱感知、旋風微波加熱技術；微波輸出1000W、火力6段",
      "料理：烘烤溫度70–300°C、過熱水蒸氣、頂部全平面燒烤、碗料理行程與130道自動料理",
      "尺寸：寬 49.4 x 深 48.1 x 高 37 cm",
      "重量：19.8 kg",
      "爐腔：高23.5 x 寬39.4 x 深30.9 cm；平面無轉盤、下拉式爐門",
      "電壓／頻率：AC 110V／60Hz；微波消耗1500W、燒烤1350W、烘烤1400W、蒸氣670W，並非各模式功率相加",
      "安裝空間：機身深度含把手；圖示上方8cm、左右及後方0cm、前方開放；另留開門與插頭電線空間，不能密閉使用",
      "操作／安全：液晶顯示螢幕、兒童安全鎖、自動清潔及爐內冷卻行程",
      "隨附配件：雙面烤盤1個、方盤2個；依原廠使用說明區分適用模式，金屬烤盤不可任意用於微波模式",
      "售後：台灣公司貨，保留購買憑證與原廠保證書，Panasonic客服0800-098-800可洽維修與部品"
    ],
    "description": "下班只想做一碗晚餐，可直接選碗料理行程。台灣四合一機型有 130 道自動料理，30 公升平面爐腔免轉盤，放長方形餐盒也方便。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/kitchen/microwave/nn-bs8d.html", "https://www.yk01.com.tw/products/nnbs8dk"],
    "pros": [
      "30L蒸烘烤微波四合一，減少多台桌上家電占位",
      "紅外線感測、旋風微波與130道自動料理，方便日常回溫及蒸烤",
      "台灣110V／60Hz公司貨，具本地實體通路與原廠服務路徑"
    ],
    "cons": [
      "機身含把手深48.1cm、重19.8kg，需確認櫃深、檯面承重及搬運路徑",
      "蒸烤及微波使用的容器/金屬烤盤規則不同，需照說明書操作",
      "所選通路未明示含搬運定位或基本安裝，交期與可能費用購前確認"
    ],
    "bestFor": "希望用一台30L設備兼顧微波回溫、蒸氣與烘烤，家電櫃能保留上方散熱及前方開門空間的家庭。",
    "recommendation": "作為Panasonic現售蒸烘烤機的新選項；依蒸烤、回溫與預算需求比較，並保留仍合格現售的NN-BS607、NN-BS807與NN-BS1700。先核對含把手機身深度、上方8cm散熱、下拉爐門及插頭位置。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 23310,
      "currency": "TWD",
      "converted": 23310,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1295727008&cgp=23310",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 Panasonic NN-BS8DK 30L 蒸烘烤微波爐",
      "evidenceSnippet": "Yahoo 購物中心 Panasonic NN-BS8DK 30L 蒸烘烤微波爐（品號 12352244）。LBJ 價格歷史顯示，2026-12-02 的最低價為 NT$23,310。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "採台灣 NN-BS8DK 整機，排除日規型號及需電話確認的報價。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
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
          "query": "site:mobile01.com \"NN-BS8DK\" (故障 OR 問題 OR 心得)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22NN-BS8DK%22%20%28%E6%95%85%E9%9A%9C%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E5%BF%83%E5%BE%97%29"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"NN-BS8DK\" (故障 OR 問題 OR 心得)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22NN-BS8DK%22%20%28%E6%95%85%E9%9A%9C%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E5%BF%83%E5%BE%97%29"
        }
      ]
    },
    "score": 89,
    "voltage": "AC 110V／60Hz；微波消耗1500W、燒烤1350W、烘烤1400W、蒸氣670W，確認插座、迴路及接地，勿把各模式瓦數相加。",
    "warranty": "雅光明示原廠公司貨；Panasonic台灣微波爐保固表為全機1年、指定印刷電路板/磁控管/馬達/高壓變壓器3年，詳細內容與非家庭用途限制以隨機保證書為準。原廠客服0800-098-800，雅光網路部02-2796-5866。",
    "tags": [
      "30L",
      "4in1蒸烘烤微波",
      "110V60Hz",
      "紅外線感測",
      "台灣公司貨"
    ]
  },
  {
    "id": "oven-panasonic-nn-bs10ek",
    "category": "oven",
    "brand": "Panasonic",
    "model": "NN-BS10EK",
    "name": "30L 智慧5in1蒸烘烤氣炸微波爐（台灣公司貨）",
    "rank": 28,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 36900,
      "converted": 36900,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 NN-BS10EK 單件 NT$36,900。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "所選商品頁未明示含基本安裝或搬運定位；配送區域、樓層搬運、定位及電力施工是否加價需向出貨廠商確認。依原廠安裝圖保留上方8cm、前方開放，左右與後方圖示0cm，仍須預留插頭電線、下拉爐門與維修空間，不能在密閉櫃內運轉。"
    },
    "image": "https://ecimg.elifemall.com.tw/App_Images/753/ERPItem/2026/1013/m_654bcbde-f878-46de-af3f-1d22ea36845b.jpg.webp",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/Panasonic%E5%9C%8B%E9%9A%9B%E7%89%8C-30L-%E8%92%B8%E7%83%98%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-NN-BS10EK-12352243.html",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "類型：30L蒸烘烤氣炸微波爐；蒸氣、烘烤、燒烤、氣炸與微波五合一，台灣完整型號NN-BS10EK",
      "加熱：64眼紅外線自動加熱感知、旋風微波加熱技術；微波輸出1000W、火力6段",
      "料理：熱風氣炸、烘烤70–300°C、過熱水蒸氣、60–95°C低溫蒸氣與308道自動料理；300°C為短時間高溫設定",
      "尺寸：寬 49.4 x 深 48.6 x 高 37 cm",
      "重量：20.3 kg",
      "爐腔：高23.5 x 寬39.4 x 深30.9 cm；平面無轉盤、下拉式爐門",
      "電壓／頻率：AC 110V／60Hz；微波消耗1500W、燒烤1350W、烘烤1400W、蒸氣1020W，並非各模式功率相加",
      "安裝空間：機身深度含把手；官方圖示上方8cm、左右及後方0cm、前方開放；另留開門、插頭電線及維修空間，不能密閉使用",
      "操作／安全：全彩觸控螢幕、兒童安全鎖、自動清潔及爐內冷卻行程",
      "隨附配件：雙面烤盤1個、方盤2個、烹調食譜1本；依說明書區分適用模式，金屬烤盤不可任意用於微波模式",
      "售後：Yahoo 自營頁列保固 1 年；保留購買憑證與隨機保證書，Panasonic台灣客服0800-098-800可洽維修與部品"
    ],
    "description": "想用低溫蒸氣做布丁，偶爾又想氣炸雞翅，這款台灣五合一機型兩種都能做。30 公升爐腔另有 64 眼紅外線感測，方便微波復熱。",
    "descriptionSources": [
      "https://www.panasonic.com/tw/consumer/kitchen/microwave/nn-bs10ek.html",
      "https://tw.buy.yahoo.com/gdsale/Panasonic%E5%9C%8B%E9%9A%9B%E7%89%8C-30L-%E8%92%B8%E7%83%98%E7%83%A4%E5%BE%AE%E6%B3%A2%E7%88%90-NN-BS10EK-12352243.html",
      "https://www.elifemall.com.tw/product/2166309"
    ],
    "pros": [
      "蒸烘烤氣炸微波五合一，兼顧回溫與多種料理",
      "64眼紅外線感測、全彩觸控與308道自動料理，較方便多步驟料理",
      "台灣 110V／60Hz 版本，可洽 Panasonic 台灣維修"
    ],
    "cons": [
      "機身含把手深48.6cm、重20.3kg，須確認檯面承重、櫃深與散熱",
      "由廠商聯絡約配，搬運上樓和定位費用須先確認。",
      "模式與配件使用限制較多，蒸氣水路、爐腔與烤盤需定期清潔"
    ],
    "bestFor": "常做蒸氣、氣炸與雙層烘焙，希望以一台30L設備整合微波回溫，並能安排散熱與下拉開門空間的家庭。",
    "recommendation": "Panasonic多功能旗艦候選：著重64眼紅外線、氣炸與全彩操作時，可與NN-BS8DK及仍合格現售舊款並列比較。先核對含把手深48.6cm、上方8cm與前方開門空間，再向通路確認實際交期與活動價；不作現貨保證。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 27500,
      "currency": "TWD",
      "converted": 27500,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1296497885&cgp=27500",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Panasonic NN-BS10EK 30L 蒸烘烤氣炸微波爐",
      "evidenceSnippet": "momo 購物網 Panasonic NN-BS10EK 30L 蒸烘烤氣炸微波爐（品號 15931835）。LBJ 價格歷史顯示，2026-12-13 的最低價為 NT$27,500。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "僅計台灣版整機，不折算滿額贈品。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。momo 原頁存取受限，採 LBJ 同品號歷史，未確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"NN-BS10EK\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22NN-BS10EK%22"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"NN-BS10EK\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22NN-BS10EK%22"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"NN-BS10EK\"",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22NN-BS10EK%22"
        }
      ]
    },
    "score": 90,
    "voltage": "AC 110V／60Hz；微波消耗1500W（輸出1000W）、燒烤1350W、烘烤1400W、蒸氣1020W；確認插座、迴路與接地，不把各模式功率相加。",
    "warranty": "Yahoo 自營賣場標示保固 1 年，實際範圍依 Panasonic 台灣保證書。",
    "tags": [
      "30L",
      "5in1蒸烘烤氣炸微波",
      "110V60Hz",
      "64眼紅外線",
      "台灣公司貨"
    ]
  },
{
  "id": "oven-hitachi-mro-dcs3000",
  "category": "oven",
  "brand": "HITACHI",
  "model": "MRO-DCS3000",
  "name": "30L 過熱水蒸氣烘烤微波爐（珍珠白）",
  "rank": 29,
  "budget": "premium",
  "score": 87,
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 29900,
    "converted": 29900,
    "confidence": "日立台灣官方比較表列建議售價，2026-12-27 核對",
    "basis": "official_suggested",
    "note": "原廠建議售價。上市消息已發布，但原廠商品頁仍標示近期上市，部分通路採預購，實際售價及交期請先洽詢。"
  },
  "image": "https://www.hitachi-homeappliances.com.tw/upload/products/pgroup21222609015518.jpg",
  "buyUrl": "https://www.hitachi-homeappliances.com.tw/products/products_compare.php?gid=C01&prod=MRO-DCS3000",
  "buyLabel": "日立台灣官方建議售價（交期待確認）",
  "installation": {
    "status": "not_stated",
    "note": "未明列安裝服務。標準散熱空間為上方 30 cm、左右各 20 cm、後方 10 cm。搬運、層架與插座施工另詢。"
  },
  "specs": [
    "容量：30 L，平面爐腔",
    "微波：最高輸出 950 W，64 眼紅外線感測",
    "烘烤：熱風最高 250°C，支援雙層料理",
    "蒸氣：50 至 100°C，另有過熱水蒸氣組合模式",
    "配件：淺烤盤兩枚、烤架及炸籃",
    "尺寸：寬 49.3 x 深 48.1 x 高 38.3 cm",
    "重量：20.5 kg",
    "電力：110V／60Hz，蒸氣功率 1630 W"
  ],
  "description": "一次要烤兩盤餅乾，可用隨附的兩枚淺烤盤搭配雙層熱風烘烤。這台珍珠白 30 公升機型也支援 50 至 100°C 蒸氣料理。",
  "descriptionSources": ["https://www.hitachi-homeappliances.com.tw/image/hsct/service/download/manual/MRO-DCS3000_UM_261021.pdf", "https://www.hitachi-homeappliances.com.tw/products/products_compare.php?gid=C01&prod=MRO-DCS3000"],
  "pros": [
    "可用蒸氣加熱，也能用炸籃做無油炸物。",
    "內建 203 道自動料理，提供中文觸控選單。"
  ],
  "cons": [
    "上方標準散熱距離達 30 cm，矮格櫃不易容納。",
    "需整理水盒、定期排水與清洗水路，通路交期也待確認。"
  ],
  "bestFor": "有寬敞檯面、常蒸煮與烘焙，又需要微波回溫的家庭。",
  "recommendation": "常做雙層烘烤或蒸氣料理再考慮這款。尺寸採原廠說明書，深度按含把手 48.1 cm 預留，並量好下拉開門及散熱空間。",
  "voltage": "台灣版 110V／60Hz，依說明書使用專用插座。",
  "warranty": "日立台灣一般家用商品全機保固 1 年，另有約定依隨附保證書。",
  "tags": [
    "蒸氣",
    "氣炸",
    "雙層烘烤",
    "30L"
  ],
  "releaseDate": "2026-11-30",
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
    "checkedAt": "2026-12-27",
    "note": "BigGo 未列同型號比價結果，甫佳標示即將上市。原廠建議售價及未確認供貨的通路報價均不作史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-27",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"MRO-DCS3000\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22MRO-DCS3000%22%20site%3Amobile01.com"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"MRO-DCS3000\" site:ptt.cc",
        "queryUrl": "https://www.google.com/search?q=%22MRO-DCS3000%22%20site%3Aptt.cc"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "\"MRO-DCS3000\" site:dcard.tw",
        "queryUrl": "https://www.google.com/search?q=%22MRO-DCS3000%22%20site%3Adcard.tw"
      }
    ]
  }
}
]);
})();
