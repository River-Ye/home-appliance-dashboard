(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("circulator", [
  {
    "id": "circ-vornado-660",
    "category": "circulator",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "brand": "Vornado",
    "model": "660",
    "name": "渦流空氣循環機",
    "price": {
      "currency": "TWD",
      "amount": 4480,
      "converted": 4480,
      "confidence": "PChome 2026-07-11 API 查核價",
      "note": "2026-11-05 人工核對PChome原SKU/API型號、套組與公開價格；不含個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/QBAF31A9008YQOZ/000001_1765269816.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/QBAF31-A9008YQOZ",
    "buyLabel": "PChome",
    "specs": [
      "渦流循環",
      "四段風速",
      "適合中大空間",
      "機械旋鈕"
    ],
    "description": "經典強力循環扇，搭冷氣能快速打散室內溫差。",
    "pros": [
      "循環距離強",
      "耐用口碑好"
    ],
    "cons": [
      "無遙控",
      "低速仍有存在感"
    ],
    "bestFor": "客廳、餐廳或開放式空間搭配冷氣。",
    "recommendation": "綜合推薦：Vornado 660 循環口碑與耐用度穩，價格高於小扇但效果明顯，售後與耗材風險低。",
    "score": 92,
    "voltage": "110V 台灣通路",
    "warranty": "依通路",
    "tags": [
      "強循環",
      "冷氣搭配",
      "經典"
    ],
    "releaseDate": "2010-04-13",
    "historicalLow": {
      "status": "found",
      "amount": 3584,
      "currency": "TWD",
      "converted": 3584,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1153310350&cgp=3808",
      "sourceTitle": "LBJ 比價撿便宜｜momo Vornado 660",
      "evidenceSnippet": "momo 商品 8998897（Vornado 660）對應 LBJ 追蹤編號 1153310350，於 2026-11-10 記錄的公開價為期間最低 NT$3,584。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限標準 660 循環扇的白／黑同刊登，不含其他型號。以同一刊登過往日期的公開價格為準，未扣個人券、點數與信用卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Vornado 660 使用者反映高／Turbo 檔噪音明顯，部分使用者認為連最低檔都不適合睡眠。",
      "issues": [
        {
          "title": "高風速噪音明顯，部分低檔仍影響睡眠",
          "detail": "強風循環力伴隨明顯風切或運轉噪音；若放臥室，建議於退換貨期實測低檔與夜間環境。",
          "reportCount": 14,
          "sources": [
            {
              "platform": "ProductReview.com.au",
              "title": "Vornado 660 reviews",
              "url": "https://www.productreview.com.au/listings/vornado-660"
            },
            {
              "platform": "Reddit",
              "title": "Sydneysiders with no AC what are your plans?",
              "url": "https://www.reddit.com/r/sydney/comments/pmqcsd/sydneysiders_with_no_ac_what_are_your_plans/"
            },
            {
              "platform": "Whirlpool Forums",
              "title": "Air Conditioner Installed Very Close – High Ceiling",
              "url": "https://forums.whirlpool.net.au/archive/34k61m40"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/QBAF31-A9008YQOZ",
      "value": 5,
      "count": 7,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "circ-iris-sc15t",
    "category": "circulator",
    "rank": 2,
    "budget": "value",
    "channel": "tw",
    "brand": "IRIS OHYAMA",
    "model": "PCF-SC15T",
    "name": "遙控空氣循環扇",
    "price": {
      "currency": "TWD",
      "amount": 2176,
      "converted": 2176,
      "confidence": "2026-11-22 核對原商品主區及同一商品公開價和供貨條件",
      "note": "2026-11-22 Yahoo購物中心同PCF-SC15T公開價NT$2,176，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-31T23:59:59+08:00。",
      "basis": "retailer_current"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/84AF7BD589-SP-6895694.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=8331428",
    "buyLabel": "Yahoo購物中心（自營）",
    "specs": [
      "桌上型",
      "遙控",
      "上下左右擺頭",
      "小坪數"
    ],
    "description": "小型空間很好用，遙控與擺頭讓使用便利性高。",
    "pros": [
      "體積小",
      "價格合理且有遙控"
    ],
    "cons": [
      "大客廳推送距離有限",
      "清潔拆洗普通"
    ],
    "bestFor": "臥室、書房、小坪數循環。",
    "recommendation": "小房間 CP 值推薦，不需要 Vornado 那種強推力時更好用。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "依通路",
    "tags": [
      "小空間",
      "遙控",
      "CP 值"
    ],
    "releaseDate": "2018-03-01",
    "historicalLow": {
      "status": "found",
      "amount": 1511,
      "currency": "TWD",
      "converted": 1511,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1260201212&cgp=1590",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【IRIS OHYAMA 愛麗思歐雅瑪】6吋空氣循環扇/附遙控器 PCF-SC15T",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【IRIS OHYAMA 愛麗思歐雅瑪】6吋空氣循環扇/附遙控器 PCF-SC15T」最低價為 NT$1,511，最低點日期 2026-01-09。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 PCF-SC15T 使用者反映上下／左右擺頭時會出現塑膠摩擦、喀喀或尖銳異音。",
      "issues": [
        {
          "title": "擺頭時出現摩擦、喀喀或尖銳異音",
          "detail": "部分新品或換貨品仍會發生；臥室低風量使用尤其明顯，建議到貨後完整測試 3D 擺頭並保留退換貨期。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "価格.com",
              "title": "カラカラと異音がする",
              "url": "https://bbs.kakaku.com/bbs/K0001040259/SortID=21999955/"
            },
            {
              "platform": "価格.com",
              "title": "異音が激しい",
              "url": "https://bbs.kakaku.com/bbs/K0001040259/SortID=22974691/"
            },
            {
              "platform": "価格.com",
              "title": "PCF-SC15T レビュー評価・評判",
              "url": "https://review.kakaku.com/review/K0001040259/"
            },
            {
              "platform": "Yahoo! Shopping",
              "title": "PCF-SC15T 商品評價",
              "url": "https://shopping.yahoo.co.jp/products/db27e58d1b/review/"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=8331428",
      "value": 4.9,
      "count": 5,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "circ-panasonic-fe10",
    "category": "circulator",
    "rank": 3,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "F-E10HMD",
    "name": "10 吋 DC 直流遙控空氣循環扇",
    "price": {
      "currency": "TWD",
      "amount": 4324,
      "converted": 4324,
      "confidence": "2026-12-28 核對主商品版本、單件報價及供貨狀態",
      "basis": "retailer_current",
      "note": "2026-12-28 Yahoo 購物中心 F-E10HMD 單件 NT$4,324，單件享 87 折，活動至 2027/12/31 23:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABLYA900EV5DV/000001_1649666306.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=9844648",
    "buyLabel": "Yahoo 自營｜F-E10HMD",
    "specs": [
      "10 吋",
      "DC 馬達",
      "遙控",
      "立體擺頭"
    ],
    "description": "日系品牌與 DC 靜音優勢，適合臥室與長時間低速循環。",
    "pros": [
      "安靜穩定",
      "品牌售後佳"
    ],
    "cons": [
      "價格偏高",
      "強循環不如 Vornado"
    ],
    "bestFor": "重視靜音、品牌與保固。",
    "recommendation": "臥室用比強力型更合適，低速循環舒服。",
    "score": 86,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "DC",
      "靜音",
      "遙控"
    ],
    "releaseDate": "2021",
    "historicalLow": {
      "status": "found",
      "amount": 3780,
      "currency": "TWD",
      "converted": 3780,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMABLY-A900EV5DV",
      "sourceTitle": "PChome 24h 購物：Panasonic國際牌 10吋DC直流遙控空氣循環扇 F-E10HMD",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-05 顯示同型號可信新品公開價 NT$3,780，低於既有史低 NT$3,950。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-05",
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
          "query": "site:reddit.com \"Panasonic F-E10HMD\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20F-E10HMD%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic F-E10HMD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20F-E10HMD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic F-E10HMD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20F-E10HMD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic F-E10HMD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20F-E10HMD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic F-E10HMD\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20F-E10HMD%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=9844648",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "circulator-extra-6-dmab3x-a900jwrup",
    "category": "circulator",
    "rank": 5,
    "budget": "mid",
    "channel": "tw",
    "brand": "Vornado",
    "model": "52-TW",
    "name": "52-TW 白色渦流空氣循環扇",
    "price": {
      "currency": "TWD",
      "amount": 2592,
      "converted": 2592,
      "confidence": "VORNADO 台灣總代理 2026-07-14 頁面查核價"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/69d73d96e21ab6be9d92208b/original.jpg?1775713686=&owner_id=68ef37dcf598bf008c555a25",
    "buyUrl": "https://www.winrex.com.tw/en/products/52-tw",
    "buyLabel": "VORNADO 台灣總代理",
    "specs": [
      "渦流循環",
      "桌上/地面",
      "白色",
      "小坪數"
    ],
    "description": "Vornado 52-TW 是循環扇類的補充比較型號，依 2026-07-14 台灣總代理頁面整理售價、圖片與核心規格。",
    "pros": [
      "體積小、移動容易",
      "搭配冷氣可改善溫度分布"
    ],
    "cons": [
      "直吹舒適度不如電風扇",
      "高風量款噪音需留意"
    ],
    "bestFor": "需要冷氣輔助循環、跨房間送風或小坪數空氣流動的人。",
    "recommendation": "同類推薦：補入桌上、渦流、復古與直立型，方便依擺放位置篩選。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "台灣總代理：2 年原廠馬達保固，加 1 年線上登錄延長保固",
    "tags": [
      "渦流",
      "小空間",
      "Vornado"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Vornado 52-TW: 蝦皮商城 - 雯麗國際百貨家電官方旗艦店 【VORNADO】三段風速 3-5坪｜52-TW｜渦流空氣循環扇 非採用通路或含排除條件；LBJ Vornado 52-TW: 百利市購物中心 【百利市購物中心】【美國 VORNADO 沃拿多】三段風速 渦流空氣循環扇 52-TW 黑/白 非採用通路或含排除條件；LBJ Vornado 52-TW: 博客來 VORNADO 沃拿多 52-TW 渦流空氣循環扇 非採用通路或含排除條件。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Vornado 52-TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vornado%2052-TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vornado 52-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vornado%2052-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vornado 52-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vornado%2052-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vornado 52-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vornado%2052-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vornado 52-TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vornado%2052-TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "circulator-extra-7-dmab3x-a900iigo1",
    "category": "circulator",
    "rank": 6,
    "budget": "mid",
    "channel": "tw",
    "brand": "Vornado",
    "model": "62-TW",
    "name": "62-TW 黑色渦流空氣循環扇",
    "price": {
      "currency": "TWD",
      "amount": 3880,
      "converted": 3880,
      "confidence": "2026-12-01 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-01 PChome 同62-TW公開價NT$3,880，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAB3XA900IIGO1/000001_1765272569.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAB3X-A900IIGO1",
    "buyLabel": "PChome",
    "specs": [
      "渦流循環",
      "中坪數",
      "黑色",
      "強風量"
    ],
    "description": "Vornado 62-TW 是循環扇類的補充比較型號，依 2026-07-11 通路頁面整理售價、圖片與核心規格。",
    "pros": [
      "體積小、移動容易",
      "搭配冷氣可改善溫度分布"
    ],
    "cons": [
      "直吹舒適度不如電風扇",
      "高風量款噪音需留意"
    ],
    "bestFor": "需要冷氣輔助循環、跨房間送風或小坪數空氣流動的人。",
    "recommendation": "同類推薦：補入桌上、渦流、復古與直立型，方便依擺放位置篩選。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "渦流",
      "客廳",
      "Vornado"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3034,
      "currency": "TWD",
      "converted": 3034,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=562858987&cgp=3090",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【VORNADO沃拿多】 5-7坪用 空氣渦流循環扇 62-TW 黑色/白色 官方原廠保固",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「蝦皮商城 - 歐洲精品家電 / 【VORNADO沃拿多】 5-7坪用 空氣渦流循環扇 62-TW 黑色/白色 官方原廠保固」最低價為 NT$3,034，最低點日期 2026-06-26。",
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
          "query": "site:reddit.com \"Vornado 62-TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vornado%2062-TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vornado 62-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vornado%2062-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vornado 62-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vornado%2062-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vornado 62-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vornado%2062-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vornado 62-TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vornado%2062-TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAB3X-A900IIGO1",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "circulator-extra-8-qbaf31-a900arwxh",
    "category": "circulator",
    "rank": 7,
    "budget": "premium",
    "channel": "tw",
    "brand": "Vornado",
    "model": "V-FAN",
    "name": "7.5 吋經典復古循環扇綠色",
    "price": {
      "currency": "TWD",
      "amount": 5764,
      "converted": 5764,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "note": "Yahoo 原 SKU 主商品公開價 NT$5,764，主購買按鈕可用。公開活動截至 2027-04-30T23:59:59+08:00。"
    },
    "image": "https://cs-a.ecimg.tw/items/QBAF31A900ARWXH/000001_1765269049.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/VORNADO-%E6%B2%83%E6%8B%BF%E5%A4%9A-%E5%BE%A9%E5%8F%A4%E6%AC%BE-V-FAN-%E7%B6%A0%E8%89%B2-%E7%99%BD%E8%89%B2-%E7%B4%85%E8%89%B2-9671726.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "7.5 吋",
      "復古外型",
      "金屬風格",
      "循環扇"
    ],
    "description": "Vornado V-FAN 是循環扇類的補充比較型號，依 2026-07-09 通路頁面整理售價、圖片與核心規格。",
    "pros": [
      "體積小、移動容易",
      "搭配冷氣可改善溫度分布"
    ],
    "cons": [
      "直吹舒適度不如電風扇",
      "高風量款噪音需留意"
    ],
    "bestFor": "需要冷氣輔助循環、跨房間送風或小坪數空氣流動的人。",
    "recommendation": "同類推薦：補入桌上、渦流、復古與直立型，方便依擺放位置篩選。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "復古",
      "設計",
      "小空間"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Vornado V-FAN: Momo富邦購物 【VORNADO 沃拿多】渦流空氣循環機復古款 V-FAN(綠色/白色/紅色) 型號/規格不相符；LBJ Vornado V-FAN: Yahoo購物中心 【VORNADO 沃拿多】復古款 V-FAN(綠色/白色/紅色) 型號/規格不相符；LBJ Vornado V-FAN: 露天拍賣 - 宅配滿$490免運｜ PC24h購物 露天旗艦店 (71076個評價) 【PChome 24h購物】【美國 VORNADO 沃拿多】7.5吋經典復古循環扇- V-FAN 綠色 R99N 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Vornado V-FAN\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vornado%20V-FAN%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vornado V-FAN\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vornado%20V-FAN%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vornado V-FAN\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vornado%20V-FAN%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vornado V-FAN\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vornado%20V-FAN%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vornado V-FAN\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vornado%20V-FAN%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "circulator-extra-9-dmab3x-a900hnewa",
    "category": "circulator",
    "rank": 8,
    "budget": "mid",
    "channel": "tw",
    "brand": "Vornado",
    "model": "RTRHD-TW",
    "name": "RTRHD-TW 渦流空氣循環機",
    "price": {
      "currency": "TWD",
      "amount": 4418,
      "converted": 4418,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "note": "Yahoo 原 SKU 主商品公開價 NT$4,418，主購買按鈕可用。公開活動截至 2027-04-30T23:59:59+08:00。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAB3XA900HNEWA/000001_1782713198.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/VORNADO-%E6%B2%83%E6%8B%BF%E5%A4%9A-RTRHD-TW%E6%B8%A6%E6%B5%81%E7%A9%BA%E6%B0%A3%E5%BE%AA%E7%92%B0%E6%A9%9F-11214006.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "渦流循環",
      "高風量",
      "循環機",
      "客廳用"
    ],
    "description": "Vornado RTRHD-TW 是循環扇類的補充比較型號，依 2026-07-09 通路頁面整理售價、圖片與核心規格。",
    "pros": [
      "體積小、移動容易",
      "搭配冷氣可改善溫度分布"
    ],
    "cons": [
      "直吹舒適度不如電風扇",
      "高風量款噪音需留意"
    ],
    "bestFor": "需要冷氣輔助循環、跨房間送風或小坪數空氣流動的人。",
    "recommendation": "同類推薦：補入桌上、渦流、復古與直立型，方便依擺放位置篩選。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "渦流",
      "高風量",
      "客廳"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4134,
      "currency": "TWD",
      "converted": 4134,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1231335436&cgp=4418",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【VORNADO 沃拿多】RTRHD-TW渦流空氣循環機",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / 【VORNADO 沃拿多】RTRHD-TW渦流空氣循環機」最低價為 NT$4,134，最低點日期 2025-06-15。",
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
          "query": "site:reddit.com \"Vornado RTRHD-TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vornado%20RTRHD-TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vornado RTRHD-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vornado%20RTRHD-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vornado RTRHD-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vornado%20RTRHD-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vornado RTRHD-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vornado%20RTRHD-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vornado RTRHD-TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vornado%20RTRHD-TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/VORNADO-%E6%B2%83%E6%8B%BF%E5%A4%9A-RTRHD-TW%E6%B8%A6%E6%B5%81%E7%A9%BA%E6%B0%A3%E5%BE%AA%E7%92%B0%E6%A9%9F-11214006.html",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "circulator-extra-10-dmab3x-a900jy5i9",
    "category": "circulator",
    "rank": 9,
    "budget": "premium",
    "channel": "tw",
    "brand": "Vornado",
    "model": "FLYMAX-TW",
    "name": "FLYMAX-TW 破風渦流空氣循環扇",
    "price": {
      "currency": "TWD",
      "amount": 5922,
      "converted": 5922,
      "confidence": "PChome 2026-09-12 exact-model 公開價；有正值 Price.Low 時優先於 Price.P"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAB3XA900JY5I9/000001_1777019492.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAB3X-A900JY5I9",
    "buyLabel": "PChome",
    "specs": [
      "破風渦流",
      "高風量",
      "循環扇",
      "美國品牌"
    ],
    "description": "Vornado FLYMAX-TW 是循環扇類的補充比較型號，依 2026-07-09 通路頁面整理售價、圖片與核心規格。",
    "pros": [
      "體積小、移動容易",
      "搭配冷氣可改善溫度分布"
    ],
    "cons": [
      "直吹舒適度不如電風扇",
      "高風量款噪音需留意"
    ],
    "bestFor": "需要冷氣輔助循環、跨房間送風或小坪數空氣流動的人。",
    "recommendation": "同類推薦：補入桌上、渦流、復古與直立型，方便依擺放位置篩選。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "渦流",
      "高風量",
      "旗艦"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5211,
      "currency": "TWD",
      "converted": 5211,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAB3X-A900JY5I9",
      "sourceTitle": "PChome 24h 購物：美國VORNADO沃拿多 FLYMAX-TW 破風渦流空氣循環扇",
      "evidenceSnippet": "PChome 24h 購物於 2026-09-01 顯示同型號可信新品公開價 NT$5,211，低於既有史低 NT$5,329。",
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
          "query": "site:reddit.com \"Vornado FLYMAX-TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vornado%20FLYMAX-TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vornado FLYMAX-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vornado%20FLYMAX-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vornado FLYMAX-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vornado%20FLYMAX-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vornado FLYMAX-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vornado%20FLYMAX-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vornado FLYMAX-TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vornado%20FLYMAX-TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAB3X-A900JY5I9",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "circulator-extra-11-dmab1o-a900eq6z4",
    "category": "circulator",
    "rank": 10,
    "budget": "premium",
    "channel": "tw",
    "brand": "Vornado",
    "model": "735B",
    "name": "美國渦流空氣循環機 735B",
    "price": {
      "currency": "TWD",
      "amount": 5448,
      "converted": 5448,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "note": "Yahoo 原 SKU 主商品公開價 NT$5,448，主購買按鈕可用。公開活動截至 2027-04-30T23:59:59+08:00。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAB1OA900EQ6Z4/000001_1765275011.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E7%BE%8E%E5%9C%8BVORNADO%E6%B2%83%E6%8B%BF%E5%A4%9A-%E6%B8%A6%E6%B5%81%E7%A9%BA%E6%B0%A3%E5%BE%AA%E7%92%B0%E6%A9%9F735B-9938572.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "大型渦流",
      "高風量",
      "黑色",
      "空氣循環機"
    ],
    "description": "Vornado 735B 是循環扇類的補充比較型號，依 2026-07-09 通路頁面整理售價、圖片與核心規格。",
    "pros": [
      "體積小、移動容易",
      "搭配冷氣可改善溫度分布"
    ],
    "cons": [
      "直吹舒適度不如電風扇",
      "高風量款噪音需留意"
    ],
    "bestFor": "需要冷氣輔助循環、跨房間送風或小坪數空氣流動的人。",
    "recommendation": "同類推薦：補入桌上、渦流、復古與直立型，方便依擺放位置篩選。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "大坪數",
      "渦流",
      "Vornado"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5200,
      "currency": "TWD",
      "converted": 5200,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1245402957&cgp=5448",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：美國VORNADO沃拿多 渦流空氣循環機735B",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / 美國VORNADO沃拿多 渦流空氣循環機735B」最低價為 NT$5,200，最低點日期 2025-06-15。",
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
          "query": "site:reddit.com \"Vornado 735B\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vornado%20735B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vornado 735B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vornado%20735B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vornado 735B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vornado%20735B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vornado 735B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vornado%20735B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vornado 735B\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vornado%20735B%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/%E7%BE%8E%E5%9C%8BVORNADO%E6%B2%83%E6%8B%BF%E5%A4%9A-%E6%B8%A6%E6%B5%81%E7%A9%BA%E6%B0%A3%E5%BE%AA%E7%92%B0%E6%A9%9F735B-9938572.html",
      "value": 5,
      "count": 5,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "circulator-extra-12-qbaf31-a9008ybed",
    "category": "circulator",
    "rank": 11,
    "budget": "premium",
    "channel": "tw",
    "brand": "Vornado",
    "model": "6303DC",
    "name": "6303DC 白色渦流空氣循環機",
    "price": {
      "currency": "TWD",
      "amount": 6160,
      "converted": 6160,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "note": "Yahoo 原 SKU 主商品公開價 NT$6,160，主購買按鈕可用。公開活動截至 2027-04-30T23:59:59+08:00。"
    },
    "image": "https://cs-a.ecimg.tw/items/QBAF31A9008YBED/000001_1765269212.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E7%BE%8E%E5%9C%8BVORNADO-%E6%B2%83%E6%8B%BF%E5%A4%9A-DC%E7%9B%B4%E6%B5%81%E6%B8%A6%E6%B5%81%E7%A9%BA%E6%B0%A3%E5%BE%AA%E7%92%B0%E6%A9%9F6303DC-%E7%99%BD-%E9%81%A9%E7%94%A8%E5%9D%AA%E6%95%B88-12%E5%9D%AA-9554814.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "DC 馬達",
      "白色",
      "渦流循環",
      "中大坪數"
    ],
    "description": "Vornado 6303DC 是循環扇類的補充比較型號，依 2026-07-11 通路頁面整理售價、圖片與核心規格。",
    "pros": [
      "體積小、移動容易",
      "搭配冷氣可改善溫度分布"
    ],
    "cons": [
      "直吹舒適度不如電風扇",
      "高風量款噪音需留意"
    ],
    "bestFor": "需要冷氣輔助循環、跨房間送風或小坪數空氣流動的人。",
    "recommendation": "同類推薦：補入桌上、渦流、復古與直立型，方便依擺放位置篩選。",
    "score": 81,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "DC",
      "渦流",
      "高階"
    ],
    "releaseDate": "2017-05-26",
    "historicalLow": {
      "status": "found",
      "amount": 5618,
      "currency": "TWD",
      "converted": 5618,
      "sourceUrl": "https://biggo.com.tw/s/Vornado%206303DC/",
      "sourceTitle": "BigGo 歷史價格：VORNADO 6303DC-TW DC 渦流循環機",
      "evidenceSnippet": "BigGo 歷史價格顯示環球 Online 同型號新品最低價為 NT$5,618。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-18",
      "note": "採用 BigGo 可公開查核的價格歷史；同型號／規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。原商品頁：https://gmonline.twglobalmall.com/product/2EC0320540000007"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Vornado 6303DC 使用者反映風速提高後噪音快速增加，臥室使用容易受干擾。",
      "issues": [
        {
          "title": "中高風速噪音明顯",
          "detail": "回報集中在約 15／99、20–40／99、40／99、50／99 以上至最大檔；低速較安靜但循環力同步下降。",
          "reportCount": 9,
          "sources": [
            {
              "platform": "Vornado Singapore",
              "title": "Vornado 6303DC Medium Circulator",
              "url": "https://vornadosg.com/products/vornado-6303dc-circulator"
            },
            {
              "platform": "Reddit",
              "title": "Are Vornado fans worth it?",
              "url": "https://www.reddit.com/r/phmoneysaving/comments/gx1884/comment/nil0z8q/"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/%E7%BE%8E%E5%9C%8BVORNADO-%E6%B2%83%E6%8B%BF%E5%A4%9A-DC%E7%9B%B4%E6%B5%81%E6%B8%A6%E6%B5%81%E7%A9%BA%E6%B0%A3%E5%BE%AA%E7%92%B0%E6%A9%9F6303DC-%E7%99%BD-%E9%81%A9%E7%94%A8%E5%9D%AA%E6%95%B88-12%E5%9D%AA-9554814.html",
      "value": 5,
      "count": 4,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "circulator-extra-13-dmab3x-a900hn9w0",
    "category": "circulator",
    "rank": 12,
    "budget": "mid",
    "channel": "tw",
    "brand": "Vornado",
    "model": "EXO61HD-TW",
    "name": "EXO61HD-TW 渦流空氣循環機",
    "price": {
      "currency": "TWD",
      "amount": 4383,
      "converted": 4383,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "note": "Yahoo 原 SKU 主商品公開價 NT$4,383，主購買按鈕可用。公開活動截至 2027-04-30T23:59:59+08:00。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAB3XA900HN9W0/000001_1782713517.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/VORNADO-%E6%B2%83%E6%8B%BF%E5%A4%9AEXO61HD-TW-%E6%B8%A6%E6%B5%81%E7%A9%BA%E6%B0%A3%E5%BE%AA%E7%92%B0%E6%A9%9F-11143058.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "渦流循環",
      "中階價位",
      "循環機",
      "耐用取向"
    ],
    "description": "Vornado EXO61HD-TW 是循環扇類的補充比較型號，依 2026-07-09 通路頁面整理售價、圖片與核心規格。",
    "pros": [
      "體積小、移動容易",
      "搭配冷氣可改善溫度分布"
    ],
    "cons": [
      "直吹舒適度不如電風扇",
      "高風量款噪音需留意"
    ],
    "bestFor": "需要冷氣輔助循環、跨房間送風或小坪數空氣流動的人。",
    "recommendation": "同類推薦：補入桌上、渦流、復古與直立型，方便依擺放位置篩選。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "渦流",
      "均衡",
      "客廳"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3911,
      "currency": "TWD",
      "converted": 3911,
      "sourceUrl": "https://biggo.com.tw/s/Vornado%20EXO61HD-TW/",
      "sourceTitle": "BigGo 歷史價格：VORNADO EXO61HD-TW 高速渦流循環機",
      "evidenceSnippet": "BigGo 歷史價格顯示環球 Online 同型號新品最低價為 NT$3,911。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-18",
      "note": "採用 BigGo 可公開查核的價格歷史；同型號／規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。原商品頁：https://gmonline.twglobalmall.com/product/2EC0320540000051"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Vornado EXO61HD-TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vornado%20EXO61HD-TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vornado EXO61HD-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vornado%20EXO61HD-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vornado EXO61HD-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vornado%20EXO61HD-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vornado EXO61HD-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vornado%20EXO61HD-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vornado EXO61HD-TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vornado%20EXO61HD-TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/VORNADO-%E6%B2%83%E6%8B%BF%E5%A4%9AEXO61HD-TW-%E6%B8%A6%E6%B5%81%E7%A9%BA%E6%B0%A3%E5%BE%AA%E7%92%B0%E6%A9%9F-11143058.html",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "circulator-extra-16-dmablya900jx0yj",
    "category": "circulator",
    "rank": 14,
    "budget": "value",
    "channel": "tw",
    "brand": "TECO",
    "model": "XYFXA1101CB",
    "name": "11吋智能聲控 DC 3D 循環扇",
    "price": {
      "currency": "TWD",
      "amount": 1889,
      "converted": 1889,
      "confidence": "2026-12-17 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心自營，XYFXA1101CB 單件公開價 NT$1,889。滿 1 件享 95 折，活動至 2026-12-31T23:59:59+08:00。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBE18A900K5EJK/000001_1782367256.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12051909",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "11 吋",
      "DC 馬達",
      "3D 擺頭",
      "聲控"
    ],
    "description": "TECO XYFXA1101CB 補進本分類比較池，重點是11 吋、DC 馬達、3D 擺頭，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "聲控與 DC 規格完整",
      "台灣品牌維修較安心"
    ],
    "cons": [
      "聲控實用性看使用習慣",
      "風量不如大尺寸款"
    ],
    "bestFor": "需要搭配冷氣或跨房間循環，並比較 DC、聲控、吸頂與大風量的人。",
    "recommendation": "補充推薦：11吋智能聲控 DC 3D 循環扇 的優勢在聲控與 DC 規格完整，但仍建議把聲控實用性看使用習慣納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場標示 1 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "DC",
      "聲控",
      "3D"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1607,
      "currency": "TWD",
      "converted": 1607,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/TECO%E6%9D%B1%E5%85%83-11%E5%90%8B%E6%99%BA%E8%83%BD%E8%81%B2%E6%8E%A7DC%E9%A6%AC%E9%81%943D%E5%BE%AA%E7%92%B0%E6%89%87-XYFXA1101CB-12063164.html",
      "sourceTitle": "Yahoo購物中心：TECO東元 11吋智能聲控DC馬達3D循環扇 XYFXA1101CB | 循環扇 | Yahoo購物中心",
      "evidenceSnippet": "Yahoo購物中心於 2026-08-01 顯示同型號可信新品公開價 NT$1,607，低於既有史低 NT$1,692。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-08-01",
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
          "query": "site:reddit.com \"TECO XYFXA1101CB\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TECO%20XYFXA1101CB%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TECO XYFXA1101CB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TECO%20XYFXA1101CB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TECO XYFXA1101CB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TECO%20XYFXA1101CB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TECO XYFXA1101CB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TECO%20XYFXA1101CB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TECO XYFXA1101CB\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TECO%20XYFXA1101CB%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "circulator-extra-17-dmablxa900gds4d",
    "category": "circulator",
    "rank": 15,
    "budget": "mid",
    "channel": "tw",
    "brand": "I-COOL",
    "model": "MYDC-8877",
    "name": "18吋微電腦 360 度 DC 節能循環扇",
    "price": {
      "currency": "TWD",
      "amount": 2455,
      "converted": 2455,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "note": "Yahoo 原 SKU 主商品公開價 NT$2,455，主購買按鈕可用。公開活動截至 2026-12-31T23:59:59+08:00。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABLXA900GDS4D/000001_1685677114.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/I-COOL-18%E5%90%8B%E5%BE%AE%E9%9B%BB%E8%85%A6360%E5%BA%A6DC%E7%AF%80%E8%83%BD%E5%BE%AA%E7%92%B0%E6%89%87-MYDC-8877-10590383.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "18 吋",
      "DC 節能",
      "360 度",
      "微電腦"
    ],
    "description": "I-COOL MYDC-8877 補進本分類比較池，重點是18 吋、DC 節能、360 度，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "大尺寸覆蓋廣",
      "360 度循環彈性高"
    ],
    "cons": [
      "占地較大",
      "品牌能見度較低"
    ],
    "bestFor": "需要搭配冷氣或跨房間循環，並比較 DC、聲控、吸頂與大風量的人。",
    "recommendation": "補充推薦：18吋微電腦 360 度 DC 節能循環扇 的優勢在大尺寸覆蓋廣，但仍建議把占地較大納入取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "大風量",
      "DC",
      "360 度"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2166,
      "currency": "TWD",
      "converted": 2166,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1237056421&cgp=2310",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【I-COOL】台灣製造 18吋微電腦360度DC節能循環扇(MYDC-8877)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【I-COOL】台灣製造 18吋微電腦360度DC節能循環扇(MYDC-8877)」最低價為 NT$2,166，最低點日期 2025-06-22。",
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
          "query": "site:reddit.com \"I-COOL MYDC-8877\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22I-COOL%20MYDC-8877%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"I-COOL MYDC-8877\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22I-COOL%20MYDC-8877%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"I-COOL MYDC-8877\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22I-COOL%20MYDC-8877%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"I-COOL MYDC-8877\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22I-COOL%20MYDC-8877%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"I-COOL MYDC-8877\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22I-COOL%20MYDC-8877%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "circulator-extra-18-dmablxa900hi682",
    "category": "circulator",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "brand": "日虎",
    "model": "AI語音循環扇",
    "name": "DC 語音循環扇",
    "price": {
      "currency": "TWD",
      "amount": 3680,
      "converted": 3680,
      "confidence": "PChome 2026-11-12 exact-model 公開價；有正值 Price.Low 時優先於 Price.P",
      "basis": "retailer_current",
      "note": "2026-11-12 PChome 原 SKU 公開價 NT$3680，API Qty 20；個人券、點數、信用卡回饋及配送安裝費另計。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABLXA900HI682/000001_1716457070.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMABLX-A900HI682",
    "buyLabel": "PChome",
    "specs": [
      "DC",
      "AI 語音",
      "循環扇",
      "多段風量"
    ],
    "description": "日虎 AI語音循環扇 補進本分類比較池，重點是DC、AI 語音、循環扇，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "語音控制方便",
      "價格比進口高階款低"
    ],
    "cons": [
      "語音辨識體驗需實測",
      "品牌售後需看通路"
    ],
    "bestFor": "需要搭配冷氣或跨房間循環，並比較 DC、聲控、吸頂與大風量的人。",
    "recommendation": "補充推薦：DC 語音循環扇 的優勢在語音控制方便，但仍建議把語音辨識體驗需實測納入取捨。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "語音",
      "DC",
      "預算"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3312,
      "currency": "TWD",
      "converted": 3312,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMABLX-A900HI682",
      "sourceTitle": "PChome｜日虎 AI語音循環扇",
      "evidenceSnippet": "2026-11-05 查核 PChome 商品 DMABLX-A900HI682（日虎 AI語音循環扇），當時 API 庫存 20 件，公開折扣價 NT$3,312。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "同一日虎 DC 語音循環扇，排除 PA 鈦赫茲版。採本站歷次查核中可驗證的同款新品低點，未另扣個人券、點數或信用卡回饋。原頁售價會隨活動變動。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"日虎 AI語音循環扇\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22%E6%97%A5%E8%99%8E%20AI%E8%AA%9E%E9%9F%B3%E5%BE%AA%E7%92%B0%E6%89%87%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"日虎 AI語音循環扇\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22%E6%97%A5%E8%99%8E%20AI%E8%AA%9E%E9%9F%B3%E5%BE%AA%E7%92%B0%E6%89%87%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"日虎 AI語音循環扇\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22%E6%97%A5%E8%99%8E%20AI%E8%AA%9E%E9%9F%B3%E5%BE%AA%E7%92%B0%E6%89%87%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"日虎 AI語音循環扇\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22%E6%97%A5%E8%99%8E%20AI%E8%AA%9E%E9%9F%B3%E5%BE%AA%E7%92%B0%E6%89%87%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"日虎 AI語音循環扇\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22%E6%97%A5%E8%99%8E%20AI%E8%AA%9E%E9%9F%B3%E5%BE%AA%E7%92%B0%E6%89%87%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMABLX-A900HI682",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "circulator-extra-19-dmablya900k3cs7",
    "category": "circulator",
    "rank": 17,
    "budget": "mid",
    "channel": "tw",
    "brand": "SAMPO",
    "model": "SK-S24181WL",
    "name": "18吋 DC 直流馬達循環吸頂扇",
    "price": {
      "currency": "TWD",
      "amount": 2980,
      "converted": 2980,
      "confidence": "PChome 2026-07-12 API 查核價"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM3GA900IUV09/000001_1777977008.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBM3G-A900IUV09",
    "buyLabel": "PChome",
    "specs": [
      "18 吋",
      "DC 馬達",
      "吸頂",
      "循環"
    ],
    "description": "聲寶 SK-S24181WL 是 18 吋吸頂循環扇，可遙控調整 9 段風速。適合要保留走道空間的房間，購買前請確認天花板固定條件與安裝費。",
    "pros": [
      "不占地面空間",
      "適合固定房間循環"
    ],
    "cons": [
      "安裝條件較受限",
      "不適合租屋隨搬"
    ],
    "bestFor": "需要搭配冷氣或跨房間循環，並比較 DC、聲控、吸頂與大風量的人。",
    "recommendation": "補充推薦：18吋 DC 直流馬達循環吸頂扇 的優勢在不占地面空間，但仍建議把安裝條件較受限納入取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "吸頂",
      "DC",
      "固定式"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2400,
      "currency": "TWD",
      "converted": 2400,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1281928445&cgp=2400",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【聲寶】 18吋 DC直流馬達遙控吸頂循環扇 SK-S24181WL",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / 【聲寶】 18吋 DC直流馬達遙控吸頂循環扇 SK-S24181WL」最低價為 NT$2,400，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"SAMPO SK-S24181WL\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAMPO%20SK-S24181WL%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAMPO SK-S24181WL\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAMPO%20SK-S24181WL%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAMPO SK-S24181WL\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAMPO%20SK-S24181WL%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAMPO SK-S24181WL\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAMPO%20SK-S24181WL%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAMPO SK-S24181WL\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAMPO%20SK-S24181WL%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "PChome 此款售價不含安裝，吸頂固定及配線費用另詢。"
    }
  },
  {
    "id": "circulator-extra-20-dmablya900h2h5c",
    "category": "circulator",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "brand": "DELTA",
    "model": "雙渦輪多向循環扇",
    "name": "DC 直流雙渦輪多向循環扇",
    "price": {
      "currency": "TWD",
      "amount": 6400,
      "converted": 6400,
      "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "PChome 台達 DC 雙渦輪多向循環扇 110V 單台 NT$6,400，商品編號對應 VCB2000T。未扣個人折價券。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMABLYA900H2H5C/000001_1782200669.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEDW0A-A900HZZK7",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "DC",
      "雙渦輪",
      "多向循環",
      "節能"
    ],
    "description": "DELTA 雙渦輪多向循環扇 補進本分類比較池，重點是DC、雙渦輪、多向循環，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "台達馬達與節能口碑好",
      "多向循環適合大空間"
    ],
    "cons": [
      "價格比入門循環扇高",
      "外型偏機能"
    ],
    "bestFor": "需要搭配冷氣或跨房間循環，並比較 DC、聲控、吸頂與大風量的人。",
    "recommendation": "補充推薦：DC 直流雙渦輪多向循環扇 的優勢在台達馬達與節能口碑好，但仍建議把價格比入門循環扇高納入取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "雙渦輪",
      "DC",
      "大空間"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6400,
      "currency": "TWD",
      "converted": 6400,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMABLY-A900H2H5C",
      "sourceTitle": "Lowcast 比價趨勢：PChome DELTA 台達電子 吹地機 DC直流雙渦輪多向循環扇 (安靜節能大風量)",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DMABLY-A900H2H5C 的 59 天價格記錄最低為 NT$6,400，2026-11-23 歷史點同額；當日原頁同款主商品公開價、可購動作及配送可重現，API Qty 19。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-24",
      "note": "同型號同規格新品、同一PChome SKU過往公開單件價，未扣個人券、點數、刷卡回饋或贈品；屬可驗證記錄最低，非保證全網或上市以來最低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"DELTA 雙渦輪多向循環扇\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22DELTA%20%E9%9B%99%E6%B8%A6%E8%BC%AA%E5%A4%9A%E5%90%91%E5%BE%AA%E7%92%B0%E6%89%87%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"DELTA 雙渦輪多向循環扇\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22DELTA%20%E9%9B%99%E6%B8%A6%E8%BC%AA%E5%A4%9A%E5%90%91%E5%BE%AA%E7%92%B0%E6%89%87%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"DELTA 雙渦輪多向循環扇\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22DELTA%20%E9%9B%99%E6%B8%A6%E8%BC%AA%E5%A4%9A%E5%90%91%E5%BE%AA%E7%92%B0%E6%89%87%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"DELTA 雙渦輪多向循環扇\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22DELTA%20%E9%9B%99%E6%B8%A6%E8%BC%AA%E5%A4%9A%E5%90%91%E5%BE%AA%E7%92%B0%E6%89%87%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"DELTA 雙渦輪多向循環扇\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22DELTA%20%E9%9B%99%E6%B8%A6%E8%BC%AA%E5%A4%9A%E5%90%91%E5%BE%AA%E7%92%B0%E6%89%87%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DEDW0A-A900HZZK7",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "circulator-costco-airmate-fb2393dr",
    "category": "circulator",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "brand": "Airmate",
    "model": "FB2393DR",
    "name": "9吋 DC 直流馬達空氣循環扇",
    "price": {
      "currency": "TWD",
      "amount": 3799,
      "converted": 3799,
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "note": "2026-12-11 Costco好市多同FB2393DR公開單品價NT$3,799（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h4c/h76/333377583546398.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Cooling-Heating-Air-Treatment/Heating-Cooling/Airmate-9-inch-DC-Inverter-Air-Circulator-FB2393DR/p/149328",
    "buyLabel": "Costco 好市多",
    "specs": [
      "9 吋循環扇",
      "DC 直流馬達",
      "遙控操作",
      "Costco 評價 4.4 / 118 則"
    ],
    "description": "FB2393DR 是 Costco 評論數較多的循環扇，適合搭配冷氣讓室內氣流更平均。",
    "pros": [
      "評論數 118 則，評價基礎較厚",
      "DC 馬達適合長時間使用"
    ],
    "cons": [
      "售價高於入門循環扇",
      "規格細節仍以好市多頁面為準"
    ],
    "bestFor": "想在 Costco 買一台搭冷氣、除濕機使用的循環扇。",
    "recommendation": "好市多補充推薦：比小型入門款更完整，評價資料也比無評分新品可靠。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依 Costco 好市多商品頁、品牌保固與退貨政策",
    "tags": [
      "Costco",
      "循環扇",
      "DC"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3029,
      "currency": "TWD",
      "converted": 3029,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1248839069&cgp=3799",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】艾美特 9吋DC直流馬達空氣循環扇 FB2393DR Airmate 9 inch DC Inverter Air Circulator FB2393DR",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】艾美特 9吋DC直流馬達空氣循環扇 FB2393DR Airmate 9 inch DC Inverter Air Circulator FB2393DR」最低價為 NT$3,029，最低點日期 2026-05-11。",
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
          "query": "site:reddit.com \"Airmate FB2393DR\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Airmate%20FB2393DR%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Airmate FB2393DR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Airmate%20FB2393DR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Airmate FB2393DR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Airmate%20FB2393DR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Airmate FB2393DR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Airmate%20FB2393DR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Airmate FB2393DR\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Airmate%20FB2393DR%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "circulator-costco-airmate-fb2391dr",
    "category": "circulator",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "Airmate",
    "model": "FB2391DR",
    "name": "9 吋 DC 直流循環扇",
    "price": {
      "currency": "TWD",
      "amount": 4580,
      "converted": 4580,
      "confidence": "Airmate 台灣官方 2026-07-16 UTC 商品頁公開現貨價"
    },
    "image": "https://cdn-general.cybassets.com/media/W1siZiIsIjI0MjMxL3Byb2R1Y3RzLzQwMjA0NTM4LzE2OTgxMjUxNDZfMmRmYWFmZTQ5ODQ3M2U2Yzk3YmUuanBlZyJdLFsicCIsInRodW1iIiwiNDgweDQ4MCJdXQ.jpeg?sha=4b5c209c1e752cac",
    "buyUrl": "https://www.airmate.com.tw/products/fb2391dr",
    "buyLabel": "Airmate 台灣官方",
    "specs": [
      "9 吋 DC 循環扇",
      "110V / 60Hz；32W",
      "32 段風速；上下 80°、左右 90° 自動擺頭",
      "1–15 小時預約／定時；重量 6.64kg"
    ],
    "description": "Airmate 官方仍有庫存的 9 吋 DC 循環扇，32 段風速與上下左右自動擺頭適合搭配冷氣、除濕機或空氣清淨機。",
    "pros": [
      "官方現貨與規格完整",
      "32 段風速與 3D 自動擺頭"
    ],
    "cons": [
      "官方價高於先前 Costco 售價",
      "6.64kg，不算輕巧桌面款"
    ],
    "bestFor": "想以循環扇搭配冷氣、除濕或空氣清淨機，並重視台灣官方通路的人。",
    "recommendation": "官方通路補充：功能與售後資訊清楚，但現價較先前 Costco 高；先確認擺放高度與 6.64kg 重量。",
    "score": 90,
    "voltage": "110V / 60Hz",
    "warranty": "依 Airmate 台灣官方商品頁與保固政策",
    "tags": [
      "DC",
      "循環扇",
      "32段風速",
      "3D擺頭",
      "官方通路"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3059,
      "currency": "TWD",
      "converted": 3059,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1141208674&cgp=3799",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】艾美特 9吋DC直流循環扇 FB2391DR Airmate 9 inch DC Inverter Air Circulator FB2391DR",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】艾美特 9吋DC直流循環扇 FB2391DR Airmate 9 inch DC Inverter Air Circulator FB2391DR」最低價為 NT$3,059，最低點日期 2024-05-20。",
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
          "query": "site:reddit.com \"Airmate FB2391DR\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Airmate%20FB2391DR%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Airmate FB2391DR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Airmate%20FB2391DR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Airmate FB2391DR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Airmate%20FB2391DR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Airmate FB2391DR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Airmate%20FB2391DR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Airmate FB2391DR\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Airmate%20FB2391DR%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "circulator-costco-iris-pcf-sc15t-ct",
    "category": "circulator",
    "rank": 21,
    "budget": "value",
    "channel": "tw",
    "brand": "IRIS OHYAMA",
    "model": "PCF-SC15T-CT",
    "name": "Woozoo 空氣循環扇",
    "price": {
      "currency": "TWD",
      "amount": 1269,
      "converted": 1269,
      "confidence": "2026-12-04 核對原商品主區公開價與供貨條件",
      "note": "2026-12-04 Costco好市多同PCF-SC15T-CT公開單品價NT$1,269（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hc9/hb1/329850798964766.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Cooling-Heating-Air-Treatment/Heating-Cooling/IRIS-Woozoo-Circulator-Fan-PCF-SC15T-CT/p/2354207",
    "buyLabel": "Costco 好市多",
    "specs": [
      "小型循環扇",
      "110V / 60Hz",
      "38W",
      "重量：約2.1公斤",
      "Costco 評價 4.6 / 281 則"
    ],
    "description": "Costco 評價不錯的循環扇候選，適合搭配冷氣或提升室內空氣流動。",
    "pros": [
      "評論數與評分具參考性",
      "循環用途明確"
    ],
    "cons": [
      "大空間仍需看風量與擺位",
      "部分機型高度或收納需確認"
    ],
    "bestFor": "想用循環扇搭配冷氣、除濕或空氣清淨機的人",
    "recommendation": "好市多補充推薦：Woozoo 空氣循環扇 評價不錯，補進循環扇分類作為 Costco 候選比較。",
    "score": 88,
    "voltage": "110V / 60Hz",
    "warranty": "依 Costco 好市多商品頁與品牌保固標示",
    "tags": [
      "Costco",
      "好市多",
      "Woozoo",
      "小空間",
      "循環扇"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ PCF-SC15T-CT: 樂天市場 - 及時雨 高壓恢復選品 及時雨 高壓恢復選品 IRIS Woozoo 空氣循環扇 PCF-SC15T-CT 型號/規格不相符；LBJ PCF-SC15T-CT: 樂天市場 - 玉山最低比價網 玉山最低比價網 [COSCO代購6] 促銷到7月30號 D2354207 IRIS Woozoo 空氣循環扇 PCF-SC15T-CT 型號/規格不相符；LBJ PCF-SC15T-CT: 樂天市場 - 玉山最低比價網 玉山最低比價網 [COSCO代購6] 促銷到7月30號 C2354207 IRIS Woozoo 空氣循環扇 PCF-SC15T-CT 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"IRIS OHYAMA PCF-SC15T-CT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22IRIS%20OHYAMA%20PCF-SC15T-CT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"IRIS OHYAMA PCF-SC15T-CT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22IRIS%20OHYAMA%20PCF-SC15T-CT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"IRIS OHYAMA PCF-SC15T-CT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22IRIS%20OHYAMA%20PCF-SC15T-CT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"IRIS OHYAMA PCF-SC15T-CT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22IRIS%20OHYAMA%20PCF-SC15T-CT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"IRIS OHYAMA PCF-SC15T-CT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22IRIS%20OHYAMA%20PCF-SC15T-CT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "circulator-iris-pcf-cdp18tec",
    "category": "circulator",
    "rank": 22,
    "budget": "mid",
    "channel": "tw",
    "brand": "IRIS OHYAMA",
    "model": "PCF-CDP18TEC",
    "name": "360 度美型空氣循環扇",
    "price": {
      "currency": "TWD",
      "amount": 3690,
      "converted": 3690,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 IRIS OHYAMA PCF-CDP18TEC 同規格原購買頁公開價 TWD 3,690，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。",
      "basis": "retailer_current"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/69ccee7a1cf502b0b21ecdd0/original.jpg?1775038073=&owner_id=6976e3a5a39620001e911a08",
    "buyUrl": "https://www.irisplaza.com.tw/products/iris-pcf-cdp18tec",
    "buyLabel": "IRIS OHYAMA 台灣官方",
    "specs": [
      "適用空間：約 20 坪 / 65m²",
      "左右 60° / 90° / 180° / 360°、上下 6 種自動擺頭模式",
      "8 段風量 / 2、4、6、8 小時定時 / 遙控",
      "消耗功率：34W",
      "尺寸：22.5 x 22.5 x 34.2 cm",
      "重量：2.3kg",
      "BSMI：R31310"
    ],
    "description": "IRIS OHYAMA 台灣官方標示的 2026 新品，以 360 度擺頭與中大型空間循環為主，適合搭配冷暖氣、除濕機或空氣清淨機。",
    "pros": [
      "台灣官方現貨與新品身分清楚",
      "360 度擺頭、8 段風量、定時與遙控功能完整"
    ],
    "cons": [
      "官方價高於多數入門循環扇",
      "新品長期耐用度與噪音口碑仍待累積"
    ],
    "bestFor": "需要中大型空間循環、360 度擺頭與台灣官方售後的人。",
    "recommendation": "2026 新品補充比較；功能完整但不列低價首選，建議先確認擺放空間與對噪音的接受度。",
    "score": 86,
    "voltage": "110V / 60Hz",
    "warranty": "原廠保固 1 年",
    "tags": [
      "2026新品",
      "360度擺頭",
      "循環扇",
      "遙控",
      "官方通路"
    ],
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 2990,
      "currency": "TWD",
      "converted": 2990,
      "sourceUrl": "https://www.irisplaza.com.tw/products/iris-pcf-cdp18tec",
      "sourceTitle": "IRIS 台灣官網｜IRIS OHYAMA PCF-CDP18TEC",
      "evidenceSnippet": "2026-11-12 查核 IRIS 台灣官網 商品 PCF-CDP18TEC（IRIS OHYAMA PCF-CDP18TEC），當時可下單，公開單件價 NT$2,990。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限台灣 PCF-CDP18TEC，未採用同品牌座地型或日本規格。採本站歷次查核中可驗證的同款新品低點，未另扣個人券、點數或信用卡回饋。原頁售價會隨活動變動。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"IRIS OHYAMA PCF-CDP18TEC\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22IRIS%20OHYAMA%20PCF-CDP18TEC%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"IRIS OHYAMA PCF-CDP18TEC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22IRIS%20OHYAMA%20PCF-CDP18TEC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"IRIS OHYAMA PCF-CDP18TEC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22IRIS%20OHYAMA%20PCF-CDP18TEC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"IRIS OHYAMA PCF-CDP18TEC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22IRIS%20OHYAMA%20PCF-CDP18TEC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"IRIS OHYAMA PCF-CDP18TEC\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22IRIS%20OHYAMA%20PCF-CDP18TEC%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "circulator-sharp-pk-18s03t",
    "category": "circulator",
    "rank": 23,
    "budget": "mid",
    "channel": "tw",
    "brand": "SHARP",
    "model": "PK-18S03T",
    "name": "森呼吸 NEXT 自動除菌離子 3D 清淨循環扇",
    "price": {
      "currency": "TWD",
      "amount": 5990,
      "converted": 5990,
      "confidence": "2026-12-20 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-20 Yahoo 購物中心自營 PK-18S03T 單件 NT$5,990，未扣點數或信用卡回饋。"
    },
    "image": "https://www.tw.sharp/sites/default/files/styles/resize_640x640/public/2026-05/PK-18S03T-H.png?itok=HVyf5ufH",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12197201",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "Plasmacluster NEXT 自動除菌離子與抗菌扇葉",
      "10 段風量；最遠送風距離約 24m；適用約 15 坪",
      "上下 140°、左右 120° 自動 3D 擺頭",
      "連續、乾衣、自然、睡眠 4 種模式；最低約 20dB",
      "1–9 小時定時；DC 馬達",
      "尺寸：25.3 x 19.7 x 32.9 cm；重量：約 2.6kg"
    ],
    "description": "SHARP 2026 年森呼吸 NEXT 循環扇，以 Plasmacluster NEXT、10 段風量與上下左右 3D 擺頭兼顧空氣循環、乾衣與低噪使用。",
    "pros": [
      "台灣可信通路現貨、原廠規格與圖片證據完整",
      "10 段風量、3D 擺頭、乾衣模式與最低約 20dB 功能完整",
      "AC 100–240V 變壓器，台灣使用相容"
    ],
    "cons": [
      "公開促銷可能隨檔期變動，購買前須再確認售價與庫存",
      "2026 新品，長期耐用度與實際使用口碑仍待累積"
    ],
    "bestFor": "想搭配冷氣、除濕機或室內乾衣，並重視小體積、3D 擺頭與低噪的人。",
    "recommendation": "適合需要立體送風或室內晾衣的家庭。若不急用，可等促銷接近早鳥低價再入手。",
    "score": 87,
    "voltage": "AC 100–240V / 50–60Hz（變壓器）",
    "warranty": "依 Yahoo 自營頁與品牌保固條款，請保留購買憑證。",
    "tags": [
      "2026新品",
      "Plasmacluster NEXT",
      "3D擺頭",
      "低噪",
      "乾衣模式",
      "台灣現貨"
    ],
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 4990,
      "currency": "TWD",
      "converted": 4990,
      "sourceUrl": "https://www.myfeel-tw.com/projects/PK-18S03T",
      "sourceTitle": "MyFeel：SHARP 森呼吸 NEXT 自動除菌離子 3D 清淨循環扇 PK-18S03T",
      "evidenceSnippet": "公開專案的「森呼吸 NEXT｜超早鳥單入組」包含主機、說明書與完整配件，公開售價 NT$4,990。",
      "sourceKind": "retailer_promo",
      "confidence": "high",
      "checkedAt": "2026-07-24",
      "note": "同型號完整新品的公開早鳥單入價；未疊加額外折扣碼，並排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SHARP PK-18S03T\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20PK-18S03T%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP PK-18S03T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20PK-18S03T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP PK-18S03T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20PK-18S03T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP PK-18S03T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20PK-18S03T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP PK-18S03T\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20PK-18S03T%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "circulator-iris-ksf-sdc151tec",
    "category": "circulator",
    "rank": 24,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "IRIS OHYAMA",
    "model": "KSF-SDC151TEC",
    "name": "DC 直立式 3D 空氣循環扇",
    "price": {
      "currency": "TWD",
      "amount": 3290,
      "converted": 3290,
      "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
      "note": "myfone 原頁標價 3,290 元，12 月 31 日前另列結帳 9 折，適用條件與實付金額請在結帳時確認。",
      "basis": "retailer_current"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/69cce470ffef1bb84c79510a/original.jpg?1775035504=&owner_id=6976e3a5a39620001e911a08",
    "buyUrl": "https://www.myfone.com.tw/abuy/prod/P0000203764031",
    "buyLabel": "myfone 購物",
    "specs": [
      "DC 直流馬達；10 段風量",
      "上下左右自動 3D 立體擺頭；左右 3 段、上下 4 段",
      "適用約 14 坪；送風距離約 24m",
      "睡眠、風扇、強力對流模式；2/4/8 小時開關機定時與遙控",
      "尺寸：寬 24.5 x 深 24.5 x 高 60.5–70.5 cm；重量：約 2.0kg",
      "DC 24V / 23W（AC 變壓器）；電源線約 1.7m；商品檢驗標識 R3C764"
    ],
    "description": "KSF-SDC151TEC 是 IRIS 台灣 2026 新款直立式 DC 循環扇，以 3D 擺頭、10 段風量、遙控與多模式補足小型桌上款以外的中大型空間選擇。",
    "pros": [
      "myfone exact-model 24 小時到貨，台灣購買證據完整",
      "3D 擺頭、10 段風量與直立式送風兼顧循環範圍",
      "DC 馬達、睡眠模式、定時與遙控功能齊全"
    ],
    "cons": [
      "原廠商城與零售通路的即時庫存可能不同，需以結帳頁為準",
      "官方與可信通路未標示可比較的噪音數值",
      "2026 新品，長期耐用度與使用者口碑仍待累積"
    ],
    "bestFor": "需要直立式廣域循環、細緻風量與 3D 擺頭，並希望台灣通路可立即購買的人。",
    "recommendation": "直立式 DC 新品補充比較：功能與現貨價格具吸引力，購買前仍要再次確認通路即時庫存與保固。",
    "score": 86,
    "voltage": "DC 24V / 23W（隨附 AC 變壓器）；台灣公司貨",
    "warranty": "IRIS 台灣原廠保固 1 年",
    "tags": [
      "2026新品",
      "DC馬達",
      "3D擺頭",
      "10段風量",
      "直立式",
      "台灣現貨"
    ],
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 2367,
      "currency": "TWD",
      "converted": 2367,
      "sourceUrl": "https://price.shhwa.cc/product/momo/15892632",
      "sourceTitle": "Lowcast 比價趨勢｜momo IRIS OHYAMA KSF-SDC151TEC",
      "evidenceSnippet": "momo 商品 15892632（IRIS OHYAMA KSF-SDC151TEC），Lowcast 的 24 天價格紀錄於 2026-12-02 出現期間最低 NT$2,367。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限直立式 KSF-SDC151TEC，排除同品牌桌上式及其他型號。未扣個人折價券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"IRIS OHYAMA KSF-SDC151TEC\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22IRIS%20OHYAMA%20KSF-SDC151TEC%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"IRIS OHYAMA KSF-SDC151TEC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22IRIS%20OHYAMA%20KSF-SDC151TEC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"IRIS OHYAMA KSF-SDC151TEC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22IRIS%20OHYAMA%20KSF-SDC151TEC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"IRIS OHYAMA KSF-SDC151TEC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22IRIS%20OHYAMA%20KSF-SDC151TEC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"IRIS OHYAMA KSF-SDC151TEC\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22IRIS%20OHYAMA%20KSF-SDC151TEC%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "circulator-balmuda-egf-3300-wk",
    "category": "circulator",
    "rank": 25,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "BALMUDA",
    "model": "EGF-3300-WK",
    "name": "GreenFan Cirq 綠化循環扇",
    "price": {
      "currency": "TWD",
      "amount": 6990,
      "converted": 6990,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-13 BALMUDA 台灣官方商城黑白款 EGF-3300-WK 單件售價 6,990 元，提供宅配。未扣登錄贈券或滿額贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "台灣官方商城價格為可自行擺放使用的循環扇商品價，未標示含到府安裝；隨附交流電源線與遙控器。"
    },
    "image": "https://www.balmuda.com.tw/upload/products/b_2509151128590000001.jpg",
    "buyUrl": "https://www.balmuda.com.tw/item/13/GreenFan%20Cirq%20%E5%BE%AA%E7%92%B0%E6%89%87/?W=Shop",
    "buyLabel": "BALMUDA 台灣官方商城",
    "specs": [
      "雙層 14 葉片 GreenFan 結構；4 段風量",
      "最大風量 52 m³/min；官方標示最遠送風 15m",
      "手動仰角 0–90°；附遙控器",
      "尺寸：寬 34 x 深 25.6 x 高 36 cm",
      "淨重：約 2.5 kg；消費電力 3–20W",
      "本體額定 DC 12V；隨附台灣版交流電源線／專用變壓器"
    ],
    "description": "以 15 公尺遠距送風和 3–20W 低耗電補上設計家電品牌 BALMUDA，適合比較小機身、遠距循環與造型質感的差異。",
    "pros": [
      "最大 52 m³/min、15m 送風，適合配合冷暖氣循環",
      "34 x 25.6 cm 佔地與 2.5 kg 重量都容易移動",
      "台灣官方 exact-model 規格、支援與直營現售頁完整"
    ],
    "cons": [
      "仰角為手動調整，沒有左右自動 3D 擺頭",
      "四段風量比平價 DC 循環扇的多段細調少",
      "品牌與設計溢價仍高於一般桌上循環扇"
    ],
    "bestFor": "重視遠距送風、低功耗與外觀，想搭配空調做固定方向室內循環的客廳或工作室。",
    "recommendation": "設計與遠距送風推薦：以 15m 送風、低耗電和緊湊機身形成差異，並誠實揭露沒有 3D 自動擺頭。",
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
      "note": "已查 BALMUDA 台灣官方商城、BigGo 與 FindPrice exact-model 價格入口；NT$4,990 為查核日現價，未取得帶日期且可公開重現的可信新品史低，未以現價或劃線價推定。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"BALMUDA EGF-3300-WK\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BALMUDA%20EGF-3300-WK%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BALMUDA EGF-3300-WK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BALMUDA%20EGF-3300-WK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BALMUDA EGF-3300-WK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BALMUDA%20EGF-3300-WK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BALMUDA EGF-3300-WK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BALMUDA%20EGF-3300-WK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BALMUDA EGF-3300-WK\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BALMUDA%20EGF-3300-WK%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 88,
    "voltage": "台灣官方版交流輸入 100–240V／50–60Hz 專用變壓器；本體 DC 12V",
    "warranty": "BALMUDA 台灣官方公司貨；官方包裝含產品保證書，期間與範圍依保證書及台灣代理商規定",
    "tags": [
      "15m送風",
      "DC",
      "低耗電",
      "遙控",
      "設計家電"
    ]
  },
{
  "id": "circulator-xiaomi-bplds10dm",
  "category": "circulator",
  "brand": "Xiaomi",
  "model": "BPLDS10DM",
  "name": "智慧直流變頻循環扇（桌上型）",
  "rank": 26,
  "budget": "value",
  "score": 87,
  "specs": [
    "桌上型 DC 循環扇，底座直徑 20 cm，附後把手",
    "風量 1,180 m³/h，原廠測試送風最遠 10 m",
    "水平 120°、垂直 100° 自動擺動，米家 App 可調 100 段風速",
    "尺寸：原廠列 32.4 x 20 x 33.4 cm，淨重 2 kg",
    "額定 18W，Type-C 供電，線長 1.8 m",
    "2.4 GHz Wi-Fi，NCC CCAO25LP0510T0"
  ],
  "description": "桌面只有一小塊空間時，可用直徑 20 公分的底座節省位置。後把手方便在房間之間移動，離開插座也可改接相容的行動電源。",
  "pros": [
    "可搭配支援 QC 或 PD 的行動電源",
    "米家 App 可調整風量及擺頭角度"
  ],
  "cons": [
    "行動電源須支援 9V 或 12V 且至少 18W，供電不足會限制風速與模式",
    "送風高度固定，落地使用時需考慮家具遮擋"
  ],
  "bestFor": "桌面空間有限，想搭配冷氣或除濕機加速空氣循環的人。",
  "recommendation": "需要提著走或搭配行動電源時選桌上款。若要越過沙發送風，可比較同系列座地式。",
  "voltage": "本體 DC 12V，附 100–240V 電源供應器。小米台灣 FAQ 確認符合台灣電壓與頻率，規格頁未列輸入頻率數值。",
  "warranty": "小米台灣官方旗艦館原廠保固一年，保留購買憑證，可洽原廠客服或授權維修站。",
  "tags": [
    "桌上型",
    "DC",
    "Type-C 供電",
    "3D 擺頭",
    "米家 App"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 1749,
    "converted": 1749,
    "basis": "retailer_current",
    "confidence": "2026-12-15 Yahoo 自營官方旗艦館單機售價與供貨確認",
    "note": "Yahoo 自營 11778796 桌上型新品價，未扣點數或信用卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "桌上型自行擺放，含電源供應器，通路未列到府安裝。"
  },
  "image": "https://img.yec.tw/zp/MerchandiseImages/FB0CF85BE5-SP-21006853.jpg",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11778796",
  "buyLabel": "Yahoo 自營｜小米官方旗艦館",
  "releaseDate": "2025-08-15",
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
    "checkedAt": "2026-12-15",
    "note": "飛比、FindPrice 顯示 BPLDS10DM 不同賣家當期報價，缺乏帶日期且可重現的台灣新品低點。Yahoo 的牌價及現價不作史低。"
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
        "query": "site:mobile01.com Xiaomi \"BPLDS10DM\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20Xiaomi%20%22BPLDS10DM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Xiaomi \"BPLDS10DM\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20Xiaomi%20%22BPLDS10DM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com Xiaomi \"BPLDS10DM\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20Xiaomi%20%22BPLDS10DM%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Xiaomi \"BPLDS10DM\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20Xiaomi%20%22BPLDS10DM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11778796",
    "value": 5,
    "count": 6,
    "checkedAt": "2026-12-26"
  }
},
{
  "id": "circulator-xiaomi-bplds11dm",
  "category": "circulator",
  "brand": "Xiaomi",
  "model": "BPLDS11DM",
  "name": "智慧直流變頻循環扇 座地式",
  "rank": 27,
  "budget": "mid",
  "score": 88,
  "specs": [
    "DC 循環扇，支架可拆，桌上與落地兩用",
    "風量 1,440 m³/h，原廠測試送風最遠 13 m",
    "水平 120°、垂直 100° 自動擺動",
    "機身 4 段，米家 App 直吹模式可調 100 段及排程",
    "尺寸：原廠列 32.6 x 31 x 88.6 cm，淨重 2.7 kg",
    "額定 18W，線長 1.5 m，2.4 GHz Wi-Fi，NCC CCAB25LP0250T0"
  ],
  "description": "裝上支架可在客廳落地送風，拆下支架可放桌上。相較桌上款，送風距離較長，適合把冷氣送往房間另一側。",
  "pros": [
    "能依擺放位置調整送風高度",
    "可透過米家 App 排程及設定直吹風速"
  ],
  "cons": [
    "電源線長 1.5 公尺，擺放位置受插座限制",
    "溫濕度連動需另購相容設備，機身按鍵只有四段風速"
  ],
  "bestFor": "需要桌上與落地兩種擺法，希望配合空調改善室內對流的人。",
  "recommendation": "客廳有沙發或低櫃時，可用座地式提高送風位置。若常搬到不同房間，建議也比較較輕的桌上款。",
  "voltage": "台灣版 AD-D0521200150TW01 電源供應器輸入 100–240V／50–60Hz，輸出 DC 12V／1.5A。",
  "warranty": "小米台灣官方旗艦館原廠保固一年，可洽小米客服或授權維修中心。",
  "tags": [
    "桌地兩用",
    "DC",
    "3D 擺頭",
    "米家 App",
    "排程"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 2299,
    "converted": 2299,
    "basis": "retailer_current",
    "confidence": "2026-12-15 Yahoo 自營官方旗艦館單機售價與供貨確認",
    "note": "Yahoo 自營 11772612 座地式新品價。另兩個低價賣場為售完或停售，不採用其報價。"
  },
  "installation": {
    "status": "not_stated",
    "note": "隨附支架、底座和電源供應器，需自行組裝。通路未列到府安裝。"
  },
  "image": "https://img.yec.tw/zp/MerchandiseImages/58ABD2CF6F-SP-20861895.jpg",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11772612",
  "buyLabel": "Yahoo 自營｜小米官方旗艦館",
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
    "checkedAt": "2026-12-15",
    "note": "飛比與 FindPrice 有 BPLDS11DM 當期報價，缺少可核實的歷史低點。Yahoo 11716331 已售完，11752447 已停售，都不能當作供貨中的新品低價。"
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
        "query": "site:mobile01.com Xiaomi \"BPLDS11DM\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20Xiaomi%20%22BPLDS11DM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Xiaomi \"BPLDS11DM\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20Xiaomi%20%22BPLDS11DM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com Xiaomi \"BPLDS11DM\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20Xiaomi%20%22BPLDS11DM%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Xiaomi \"BPLDS11DM\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20Xiaomi%20%22BPLDS11DM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11772612",
    "value": 5,
    "count": 1,
    "checkedAt": "2026-12-26"
  }
}
]);
})();
