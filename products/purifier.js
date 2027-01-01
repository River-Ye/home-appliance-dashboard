(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("purifier", [
  {
    "id": "ap-coway-ap1019",
    "category": "purifier",
    "rank": 1,
    "topPick": true,
    "budget": "value",
    "channel": "tw",
    "brand": "Coway",
    "model": "AP-1019C",
    "name": "5-10 坪綠淨力玩美雙禦空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 5041,
      "converted": 5041,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome AP-1019C 品號公開折扣價 NT$5,041。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU3EA900AU9PA/000001_1782107657.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAU3E-A900AU9PA",
    "buyLabel": "PChome",
    "specs": [
      "5-10 坪",
      "HEPA/活性碳",
      "雙禦濾網",
      "小中坪數"
    ],
    "description": "約 5 到 10 坪的臥室或書房，除了灰塵也在意生活中的異味，可以選這款雙禦濾網清淨機。HEPA 負責攔截微粒，活性碳則用來吸附氣味。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMAU3E-A900AU9PA"
    ],
    "pros": [
      "耗材好找",
      "價格合理"
    ],
    "cons": [
      "大客廳不夠力",
      "智慧功能較少"
    ],
    "bestFor": "臥室、書房與中小坪數空間。",
    "recommendation": "綜合推薦：Coway AP-1019C 價格低、濾網成本可控、通路與口碑穩，小中坪數最有 CP。",
    "score": 91,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "CP 值",
      "耗材",
      "小中坪數"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4761,
      "currency": "TWD",
      "converted": 4761,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU3E-A900AU9PA",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Coway 5-10坪 綠淨力玩美雙禦空氣清淨機 AP-1019C(純淨白)(贈活性碳濾網)",
      "evidenceSnippet": "Lowcast 82 天記錄中，11/1～11/2 的 AP-1019C（純淨白主機）最低為 NT$4,761。2026-11-02 PChome DMAU3E-A900AU9PA 的公開折扣價相同，當次庫存 7 件。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-16",
      "note": "只計同型號、同規格新品的公開單件價，未扣個人券、點數、刷卡回饋或贈品價值。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位同型號使用者反映，AP-1019C 在靜音／夜間或最低風量運轉時仍會出現規律低頻共鳴、嗡嗡聲或馬達振動，可能影響睡眠。",
      "issues": [
        {
          "title": "靜音／低速模式下的低頻共鳴與馬達振動",
          "detail": "問題集中在靜音、夜間或最低風量：有使用者形容規律共振、嗡嗡低頻與機身／馬達振動，甚至無法放在臥室；防震墊或凝膠可減輕但不一定完全消除。對聲音敏感者建議保留退換貨期，並在夜間實測。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Mobile01",
              "title": "Coway AP-1019C 使用問題",
              "url": "https://www.mobile01.com/topicdetail.php?f=731&t=6754163"
            },
            {
              "platform": "Kakaku.com",
              "title": "AIRMEGA 150 AP-1019C レビュー・評価",
              "url": "https://review.kakaku.com/review/J0000033647/"
            },
            {
              "platform": "Kakaku.com",
              "title": "フィルターが臭い",
              "url": "https://bbs.kakaku.com/bbs/J0000033647/SortID=26493796/"
            },
            {
              "platform": "Yahoo!ショッピング",
              "title": "COWAY AP-1019C 商品レビュー",
              "url": "https://shopping.yahoo.co.jp/products/p/156b159ec6#tab"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU3E-A900AU9PA",
      "value": 4.8,
      "count": 16,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "ap-blueair-3450i",
    "category": "purifier",
    "rank": 2,
    "budget": "mid",
    "channel": "tw",
    "brand": "Blueair",
    "model": "BlueMax 3450i",
    "name": "14-29 坪智能 Wi-Fi 空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 9990,
      "converted": 9990,
      "confidence": "2026-12-29 核對同型號主商品、單件報價及可購狀態",
      "basis": "retailer_current",
      "note": "2026-12-29 全國電子 BlueMax 3450i 單台 NT$9,990，交期依配送地區確認。"
    },
    "image": "https://ecimg.elifemall.com.tw/App_Images/753/ERPItem/2026/0421/m_2153950_29310.webp",
    "buyUrl": "https://www.elifemall.com.tw/product/2153950",
    "buyLabel": "全國電子｜BlueMax 3450i",
    "specs": [
      "14-29 坪",
      "Wi-Fi",
      "HEPASilent",
      "低噪"
    ],
    "description": "想在客廳放一台能連 Wi-Fi 的清淨機，這款適用約 14 到 29 坪。HEPASilent 技術搭配微粒和活性碳複合濾網，兼顧灰塵與異味。",
    "descriptionSources": ["https://www.elifemall.com.tw/product/2153950"],
    "pros": [
      "大坪數效率好",
      "運轉安靜"
    ],
    "cons": [
      "耗材成本較高",
      "外型較家電感"
    ],
    "bestFor": "客廳、開放式餐廚與過敏家庭。",
    "recommendation": "大坪數中價位推薦，比小型清淨機更能有效換氣。",
    "score": 90,
    "voltage": "110V 台灣通路",
    "warranty": "全國電子保固欄標示原廠 2 年，同頁商品規格列全機 1 年。購買前請向通路索取適用年限的書面確認。",
    "tags": [
      "大坪數",
      "低噪",
      "Wi-Fi"
    ],
    "releaseDate": "2023",
    "historicalLow": {
      "status": "found",
      "amount": 8791,
      "currency": "TWD",
      "converted": 8791,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAUE4-A900I5SSZ",
      "sourceTitle": "Lowcast 期間價格記錄｜Blueair BlueMax智能wifi空氣清淨機3450i(輕巧/安靜/除異味)(適用14-29坪)",
      "evidenceSnippet": "2026-12-14 同一 PChome 商品 DMAUE4-A900I5SSZ 的當日最低與收盤價均為 NT$8,791，原頁單件價相符且可加入購物車，當日庫存 3 件。Blueair BlueMax 3450i（14–29 坪）公開任選一件 88 折，倉庫出貨。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-15",
      "note": "限 Lowcast 66 天記錄中可核實的單件價，未扣個人券、點數或刷卡回饋。只採 3450i 主機，不混用 3350i 或濾網價格。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Blueair BlueMax 3450i\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Blueair%20BlueMax%203450i%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Blueair BlueMax 3450i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Blueair%20BlueMax%203450i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Blueair BlueMax 3450i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Blueair%20BlueMax%203450i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Blueair BlueMax 3450i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Blueair%20BlueMax%203450i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Blueair BlueMax 3450i\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Blueair%20BlueMax%203450i%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "本款為獨立插電式，賣場未列到府安裝。使用前請按原廠說明確認擺放空間及供電。"
    }
  },
  {
    "id": "ap-dyson-tp11",
    "category": "purifier",
    "rank": 3,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dyson",
    "model": "TP11",
    "name": "Purifier Cool 二合一涼風智能空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 12900,
      "converted": 12900,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 PChome 同TP11公開價NT$12,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU3CA900K0T3T/000001_1779087672.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAU3C-A900J2MVZ",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "清淨 + 涼風",
      "智慧偵測",
      "無葉片",
      "App 控制"
    ],
    "description": "夏天想邊吹風邊過濾空氣，這台無葉片涼風清淨機能偵測空氣品質，也可用手機 App 操作，適合不想在沙發旁分別放塔扇和清淨機的人。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/Dyson-%E6%88%B4%E6%A3%AE-Purifier-Cool-%E4%BA%8C%E5%90%88%E4%B8%80%E6%B6%BC%E9%A2%A8%E6%99%BA%E8%83%BD%E7%A9%BA%E6%B0%A3%E6%B8%85%E6%B7%A8%E6%A9%9FTP11-%E7%99%BD%E8%89%B2-12000846.html"],
    "pros": [
      "一機兩用",
      "外型與易清潔佳"
    ],
    "cons": [
      "清淨 CP 值不如方盒型",
      "濾網成本較高"
    ],
    "bestFor": "臥室、書房與重視設計感的人。",
    "recommendation": "不是最便宜的清淨方案，但空間整潔與使用體驗加分。",
    "score": 86,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "二合一",
      "無葉片",
      "設計"
    ],
    "releaseDate": "2025-03-12",
    "historicalLow": {
      "status": "found",
      "amount": 11900,
      "currency": "TWD",
      "converted": 11900,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU3C-A900J2MVZ",
      "sourceTitle": "Dyson TP11 原商品頁",
      "evidenceSnippet": "2026-12-05 原商品主標題：Purifier Cool 二合一涼風智能空氣清淨機 TP11 白色；PChome DMAU3C-A900J2MVZ 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 20；採公開價 NT$11,900。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"Dyson TP11\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20TP11%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson TP11\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20TP11%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson TP11\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20TP11%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson TP11\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20TP11%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson TP11\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20TP11%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU3C-A900J2MVZ",
      "value": 4.9,
      "count": 13,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "ap-philips-ac2936",
    "category": "purifier",
    "rank": 4,
    "budget": "mid",
    "channel": "tw",
    "brand": "Philips",
    "model": "AC2936",
    "name": "17 坪 360 度高效過濾空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 7199,
      "converted": 7199,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome AC2936 品號公開折扣價 NT$7,199。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAC2OA900GH5RL/000001_1781800112.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAC2O-A900GH5RL",
    "buyLabel": "PChome 24h｜同型號新品",
    "specs": [
      "17 坪",
      "360 度進風",
      "奈米級濾網",
      "空氣品質顯示",
      "原通路能源標籤：AC2936/86，CADR 360 m³/h",
      "原通路能源標籤：AC2936/86，CADR 360 m³/h",
      "原通路能源標籤：AC2936/86，CADR 360 m³/h"
    ],
    "description": "客廳中央有空位，這台可從四周 360 度進風，能直接查看空氣品質變化。適用約 17 坪，潔淨空氣輸出率每小時 360 立方公尺。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMAC2O-A900GH5RL"
    ],
    "pros": [
      "價格與覆蓋坪數平衡",
      "操作直覺"
    ],
    "cons": [
      "耗材需定期更換",
      "外型占地較大"
    ],
    "bestFor": "主臥、中型客廳或兒童房。",
    "recommendation": "想要國際品牌與合理價格，AC2936 是安全牌。",
    "score": 85,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "中坪數",
      "360 度",
      "安全牌"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6151,
      "currency": "TWD",
      "converted": 6151,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAC2O-A900GH5RL",
      "sourceTitle": "Lowcast 比價趨勢：PChome PHILIPS 飛利浦 奈米級空氣清淨機-360度高效過濾★適用17坪(AC2936)",
      "evidenceSnippet": "Lowcast 同一刊登 DMAC2O-A900GH5RL 於 2026-11-01 收盤價為 NT$6,151。當日 PChome 同 SKU 公開價格同值，API Qty 20。",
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
          "query": "site:reddit.com \"Philips AC2936\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20AC2936%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips AC2936\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20AC2936%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips AC2936\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20AC2936%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips AC2936\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20AC2936%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips AC2936\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20AC2936%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAC2O-A900GH5RL",
      "value": 4.9,
      "count": 187,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "ap-coway-noble",
    "category": "purifier",
    "rank": 5,
    "budget": "premium",
    "channel": "tw",
    "brand": "Coway",
    "model": "AP-2023K",
    "name": "Noble 4D 美學空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 29800,
      "converted": 29800,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 AP-2023K 單件 NT$29,800。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU3EA900I6ITM/000001_1782876939.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12038391",
    "buyLabel": "Yahoo 購物中心",
    "specs": [
      "15-25 坪",
      "4D 進出風",
      "美型設計",
      "高階濾網"
    ],
    "description": "開放式客餐廳不方便靠牆放清淨機，這款 Noble 4D 能從四面吸入空氣，適合放在家具之間、四周留有空間的位置，建議使用面積約 15 到 25 坪。",
    "descriptionSources": [
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12038391"
    ],
    "pros": [
      "外型高級",
      "大坪數與偵測能力強"
    ],
    "cons": [
      "價格高",
      "耗材成本需預留"
    ],
    "bestFor": "大客廳、開放式空間與重視裝潢一致性。",
    "recommendation": "高階推薦：外型與性能都要，Noble 比一般方盒更好融入空間。",
    "score": 87,
    "voltage": "110V 台灣公司貨",
    "warranty": "Yahoo 購物中心標示原廠保固 1 年，範圍依保證書及賣場說明。",
    "tags": [
      "大坪數",
      "美型",
      "旗艦"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 26224,
      "currency": "TWD",
      "converted": 26224,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1294590134&cgp=26820",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 Coway AP-2023K Noble 4D 15 至 25 坪清淨機",
      "evidenceSnippet": "Yahoo 購物中心 Coway AP-2023K Noble 4D 15 至 25 坪清淨機（品號 12038391）。LBJ 價格歷史顯示，2026-11-11 的最低價為 NT$26,224。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "與目前 Yahoo 自營同一品號，贈品不折抵。排除單售濾網與替代濾芯。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Coway AP-2023K\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Coway%20AP-2023K%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Coway AP-2023K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Coway%20AP-2023K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Coway AP-2023K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Coway%20AP-2023K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Coway AP-2023K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Coway%20AP-2023K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Coway AP-2023K\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Coway%20AP-2023K%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-extra-6-dmaue4-a900ijcap",
    "category": "purifier",
    "rank": 6,
    "budget": "premium",
    "channel": "tw",
    "brand": "Blueair",
    "model": "ClassicPro CP9i",
    "name": "ClassicPro CP9i 空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 24830,
      "converted": 24830,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome ClassicPro CP9i 品號公開折扣價 NT$24,830。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAUE4A900IJCAP/000001_1780654528.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAUE4-A900IJCAP",
    "buyLabel": "PChome",
    "specs": [
      "最大適用 41 坪",
      "高效濾淨",
      "智慧清淨",
      "大坪數"
    ],
    "description": "開放式客廳想找大坪數清淨機，這款標示最大適用 41 坪。能自動調整風量，也能自己選 3 段風速，購買替換濾網可找 6900i 三入組。",
    "descriptionSources": [
      "https://www.elifemall.com.tw/product/2154975"
    ],
    "pros": [
      "坪數帶涵蓋更完整",
      "HEPA/活性碳濾網資訊易比較"
    ],
    "cons": [
      "耗材價格差異大",
      "標示適用坪數需和實際空間打折看待"
    ],
    "bestFor": "過敏、寵物、開放式客廳或想補強臥室空氣品質的人。",
    "recommendation": "同類推薦：補入不同坪數、涼暖合一與抑菌機種，方便比濾網與適用面積。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "大坪數",
      "Blueair",
      "高階"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 23751,
      "currency": "TWD",
      "converted": 23751,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAUE4-A900IJCAP",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Blueair HINSPure紫藍光 高效抑菌空氣清淨機CP9i(適用22-43坪)",
      "evidenceSnippet": "Lowcast 74 天記錄中，11/2 的 CP9i（ClassicPro 主機）最低為 NT$23,751。2026-11-02 PChome DMAUE4-A900IJCAP 的公開折扣價相同，當次庫存 8 件。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-16",
      "note": "只計同型號、同規格新品的公開單件價，未扣個人券、點數、刷卡回饋或贈品價值。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Blueair ClassicPro CP9i\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Blueair%20ClassicPro%20CP9i%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Blueair ClassicPro CP9i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Blueair%20ClassicPro%20CP9i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Blueair ClassicPro CP9i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Blueair%20ClassicPro%20CP9i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Blueair ClassicPro CP9i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Blueair%20ClassicPro%20CP9i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Blueair ClassicPro CP9i\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Blueair%20ClassicPro%20CP9i%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAUE4-A900IJCAP",
      "value": 5,
      "count": 4,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "purifier-extra-7-dmaue4-a900j9knk",
    "category": "purifier",
    "rank": 7,
    "budget": "premium",
    "channel": "tw",
    "brand": "Blueair",
    "model": "Blue Signature SP4i",
    "name": "Blue Signature SP4i 極夜藍空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 18390,
      "converted": 18390,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome Blue Signature SP4i 品號公開折扣價 NT$18,390。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAUE4A900J9KNK/000001_1780654611.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAUE4-A900J9KNK",
    "buyLabel": "PChome",
    "specs": [
      "22-39 坪",
      "智慧清淨",
      "大坪數",
      "極夜藍"
    ],
    "description": "喜歡深色家電，這款極夜藍清淨機能監測 PM1、PM2.5 和 PM10。白天可用自動模式，晚上切換夜間模式，到了該換濾網的時候也會提醒。",
    "descriptionSources": [
      "https://www.elifemall.com.tw/product/2160232"
    ],
    "pros": [
      "坪數帶涵蓋更完整",
      "HEPA/活性碳濾網資訊易比較"
    ],
    "cons": [
      "耗材價格差異大",
      "標示適用坪數需和實際空間打折看待"
    ],
    "bestFor": "過敏、寵物、開放式客廳或想補強臥室空氣品質的人。",
    "recommendation": "同類推薦：補入不同坪數、涼暖合一與抑菌機種，方便比濾網與適用面積。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "大坪數",
      "Blueair",
      "設計"
    ],
    "releaseDate": "2025-08-08",
    "historicalLow": {
      "status": "found",
      "amount": 17591,
      "currency": "TWD",
      "converted": 17591,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAUE4-A900J9KNK",
      "sourceTitle": "Lowcast 比價趨勢：PChome Blueair Blue Signature SP4i 極夜藍(L)",
      "evidenceSnippet": "2026-12-04 重取同PChome SKU DMAUE4-A900J9KNK，72天價格記錄最低NT$17,591，2026-12-03日點同額；12/03原頁公開單件主價、可用購買按鈕、倉庫出貨與宅配及API Qty 3互證。12/03原頁SP4i極夜藍(L)，同22–39坪版本，未採旁列晨曙灰15,831；主區公開任選1件88折17,591，無個人券或會員條件。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-04",
      "note": "同型號同規格新品、同一PChome SKU可驗證記錄最低。來源摘要明示72天；初始30日視窗有29筆日期（2026-11-05至2026-12-03），部分日期可能缺記錄。不保證全網或上市以來最低，不扣個人券、會員個人化折扣、點數、信用卡回饋或贈品價值。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Blueair Blue Signature SP4i\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Blueair%20Blue%20Signature%20SP4i%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Blueair Blue Signature SP4i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Blueair%20Blue%20Signature%20SP4i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Blueair Blue Signature SP4i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Blueair%20Blue%20Signature%20SP4i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Blueair Blue Signature SP4i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Blueair%20Blue%20Signature%20SP4i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Blueair Blue Signature SP4i\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Blueair%20Blue%20Signature%20SP4i%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAUE4-A900J9KNK",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "purifier-extra-8-dmaue4-a900i7dj1",
    "category": "purifier",
    "rank": 8,
    "budget": "value",
    "channel": "tw",
    "brand": "Blueair",
    "model": "BlueMax 3250i",
    "name": "BlueMax 智能 WiFi 空氣清淨機 3250i",
    "price": {
      "currency": "TWD",
      "amount": 4990,
      "converted": 4990,
      "confidence": "2027-01-01 核對全國電子同款商品及購買選項",
      "basis": "retailer_current",
      "note": "全國電子 BlueMax 3250i 單件 NT$4,990。宅配或門市店取，通路標示 3 個工作日出貨。未計加購或贈品。"
    },
    "image": "https://ecimg.elifemall.com.tw/App_Images/753/ERPItem/2026/0421/2153948_56405.webp",
    "buyUrl": "https://www.elifemall.com.tw/product/2153948",
    "buyLabel": "全國電子",
    "specs": [
      "全國電子標示最大適用 10 坪",
      "Wi-Fi 連網與自動模式",
      "3 段手動風速，採 Blue 3250 PAC 濾網"
    ],
    "description": "在臥室想一眼看出空氣品質，這台用 5 種顏色顯示 PM2.5 感測結果。可選自動或 3 段手動風速，換濾網時可找 Blue 3250 PAC。",
    "descriptionSources": [
      "https://www.elifemall.com.tw/product/2153948"
    ],
    "pros": [
      "可用五色燈號辨識 PM2.5 濃度變化",
      "可切換自動與手動風速"
    ],
    "cons": [
      "耗材價格差異大",
      "標示適用坪數需和實際空間打折看待"
    ],
    "bestFor": "過敏、寵物、開放式客廳或想補強臥室空氣品質的人。",
    "recommendation": "小房間可先依使用面積和濾網預算評估，開放空間則要把相連區域一起算入。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "全國電子列全機保固 2 年，濾網等耗材範圍依保證書。",
    "tags": [
      "小坪數",
      "WiFi",
      "CP 值"
    ],
    "releaseDate": "2023",
    "historicalLow": {
      "status": "found",
      "amount": 4391,
      "currency": "TWD",
      "converted": 4391,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAUE4-A900I7DJ1",
      "sourceTitle": "Blueair BlueMax 3250i 原商品頁",
      "evidenceSnippet": "2026-12-03 原商品主標題：BlueMax智能wifi空氣清淨機3250i(輕巧/安靜/除異味)(適用8-12坪)；PChome DMAUE4-A900I7DJ1 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 8；採公開價 NT$4,391。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-03",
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
          "query": "site:reddit.com \"Blueair BlueMax 3250i\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Blueair%20BlueMax%203250i%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Blueair BlueMax 3250i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Blueair%20BlueMax%203250i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Blueair BlueMax 3250i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Blueair%20BlueMax%203250i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Blueair BlueMax 3250i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Blueair%20BlueMax%203250i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Blueair BlueMax 3250i\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Blueair%20BlueMax%203250i%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-extra-9-dmaue4-a900i7dn1",
    "category": "purifier",
    "rank": 9,
    "budget": "value",
    "channel": "tw",
    "brand": "Blueair",
    "model": "BlueMax 3350i",
    "name": "BlueMax 智能 WiFi 空氣清淨機 3350i",
    "price": {
      "currency": "TWD",
      "amount": 6990,
      "converted": 6990,
      "confidence": "2026-12-22 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "全國電子 Blueair BlueMax 3350i 單件 NT$6,990，未計點數、會員券或刷卡回饋。可宅配或門市取貨。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAUE4A900I7DN1/000001_1780654653.jpg",
    "buyUrl": "https://www.elifemall.com.tw/product/2153949",
    "buyLabel": "全國電子",
    "specs": [
      "全國電子標示最大適用 18 坪",
      "Wi-Fi 智慧連網",
      "HEPASilent 技術",
      "微粒與活性碳複合濾網"
    ],
    "description": "想替約 18 坪以內的客廳找能連 Wi-Fi 的清淨機，這款搭配 HEPASilent 和微粒活性碳複合濾網，能同時處理空氣中的細小灰塵和異味。",
    "descriptionSources": ["https://www.elifemall.com.tw/product/2153949"],
    "pros": [
      "可連網操作",
      "複合濾網同時處理微粒與異味"
    ],
    "cons": [
      "耗材價格差異大",
      "標示適用坪數需和實際空間打折看待"
    ],
    "bestFor": "過敏、寵物、開放式客廳或想補強臥室空氣品質的人。",
    "recommendation": "先核對房間面積與期望換氣量，並比較同款濾網價格和更換頻率。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "請向全國電子確認原廠保固範圍、期限與濾網耗材條件。",
    "tags": [
      "中坪數",
      "WiFi",
      "均衡"
    ],
    "releaseDate": "2023",
    "historicalLow": {
      "status": "found",
      "amount": 6990,
      "currency": "TWD",
      "converted": 6990,
      "sourceUrl": "https://www.elifemall.com.tw/product/2153949",
      "sourceTitle": "Blueair BlueMax 3350i 原商品頁",
      "evidenceSnippet": "2026-12-22 原商品主標題：Blueair BlueMax空氣清淨機3350i 3350I；全國電子 Blueair BlueMax 3350i 單件 NT$6,990，未計點數、會員券或刷卡回饋。可宅配或門市取貨。 已確認同款商品主區可購買。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-22",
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
          "query": "site:reddit.com \"Blueair BlueMax 3350i\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Blueair%20BlueMax%203350i%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Blueair BlueMax 3350i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Blueair%20BlueMax%203350i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Blueair BlueMax 3350i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Blueair%20BlueMax%203350i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Blueair BlueMax 3350i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Blueair%20BlueMax%203350i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Blueair BlueMax 3350i\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Blueair%20BlueMax%203350i%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-extra-10-dmaue4-a900j40ne",
    "category": "purifier",
    "rank": 10,
    "budget": "mid",
    "channel": "tw",
    "brand": "Blueair",
    "model": "ComfortPure T20i",
    "name": "ComfortPure 智能三合一涼暖空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 17990,
      "converted": 17990,
      "confidence": "2027-01-01 核對全國電子同款商品及購買選項",
      "basis": "retailer_current",
      "note": "全國電子 ComfortPure T20i 單件 NT$17,990。宅配或門市店取，通路標示 3 個工作日出貨。未計加購或贈品。"
    },
    "image": "https://ecimg.elifemall.com.tw/App_Images/753/ERPItem/2026/0421/2157665_8134.webp",
    "buyUrl": "https://www.elifemall.com.tw/product/2157665",
    "buyLabel": "全國電子",
    "specs": [
      "涼風、暖風與空氣清淨三合一",
      "TRIPLEFLOW 送風",
      "通路標示 60 秒快速升溫，最低噪音 24 分貝"
    ],
    "description": "換季不想在客廳輪流搬電風扇和暖氣機，可以用這台三合一清淨機。平時過濾空氣，天冷能吹暖風，夏天則以送風增加涼感。",
    "descriptionSources": [
      "https://www.elifemall.com.tw/product/2157665"
    ],
    "pros": [
      "涼暖風和清淨功能集中在一台機器",
      "換季可減少收納其他機器的空間"
    ],
    "cons": [
      "送風無法取代冷氣降低室溫",
      "暖風耗電與濾網更換費用須另行評估"
    ],
    "bestFor": "過敏、寵物、開放式客廳或想補強臥室空氣品質的人。",
    "recommendation": "客廳想減少機器數量可考慮這款，選購前先評估清淨範圍和暖風使用時間。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "全國電子標示全機保固 1 年，官網註冊可再延長 1 年，馬達保固 3 年。",
    "tags": [
      "涼暖",
      "三合一",
      "臥室"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 15335,
      "currency": "TWD",
      "converted": 15335,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1258269048&cgp=16550",
      "sourceTitle": "LBJ 比價撿便宜｜momo Blueair ComfortPure T20i",
      "evidenceSnippet": "momo 商品 14303921（Blueair ComfortPure T20i）對應 LBJ 追蹤編號 1258269048，於 2026-11-02 記錄的公開價為期間最低 NT$15,335。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限 15 至 19 坪 T20i 三合一清淨機。以同一刊登過往日期的公開價格為準，未扣個人券、點數與信用卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Blueair ComfortPure T20i\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Blueair%20ComfortPure%20T20i%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Blueair ComfortPure T20i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Blueair%20ComfortPure%20T20i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Blueair ComfortPure T20i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Blueair%20ComfortPure%20T20i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Blueair ComfortPure T20i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Blueair%20ComfortPure%20T20i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Blueair ComfortPure T20i\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Blueair%20ComfortPure%20T20i%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-extra-11-dmau1f-a900ijca6",
    "category": "purifier",
    "rank": 11,
    "budget": "premium",
    "channel": "tw",
    "brand": "Blueair",
    "model": "ClassicPro CP7i",
    "name": "ClassicPro CP7i 空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 22070,
      "converted": 22070,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome ClassicPro CP7i 品號公開折扣價 NT$22,070。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU1FA900IJCA6/000001_1780654549.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAU1F-A900IJCA6",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "最大適用 31 坪",
      "高效濾淨",
      "中大坪數",
      "智慧清淨"
    ],
    "description": "客廳和餐廳打通後想共用一台清淨機，這款標示最大適用 31 坪，風速可手動選 3 段或交給自動模式。更換耗材時可找 6700i 雙入組。",
    "descriptionSources": [
      "https://www.elifemall.com.tw/product/2154977"
    ],
    "pros": [
      "坪數帶涵蓋更完整",
      "HEPA/活性碳濾網資訊易比較"
    ],
    "cons": [
      "耗材價格差異大",
      "標示適用坪數需和實際空間打折看待"
    ],
    "bestFor": "過敏、寵物、開放式客廳或想補強臥室空氣品質的人。",
    "recommendation": "同類推薦：補入不同坪數、涼暖合一與抑菌機種，方便比濾網與適用面積。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "台灣 PChome 商品頁標示五年保固，請先核對登錄條件與耗材除外條款。",
    "tags": [
      "Blueair",
      "中大坪數",
      "高效"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 20231,
      "currency": "TWD",
      "converted": 20231,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU1F-A900IJCA6",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Blueair ClassicPro CP7i 空氣清淨機",
      "evidenceSnippet": "PChome DMAU1F-A900IJCA6 的Blueair ClassicPro CP7i 空氣清淨機，Lowcast 共記錄 91 天，2026-12-14 的價格為期間最低 NT$20,231。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "僅採主機，排除標有 CP7i 的相容濾網。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Blueair ClassicPro CP7i\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Blueair%20ClassicPro%20CP7i%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Blueair ClassicPro CP7i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Blueair%20ClassicPro%20CP7i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Blueair ClassicPro CP7i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Blueair%20ClassicPro%20CP7i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Blueair ClassicPro CP7i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Blueair%20ClassicPro%20CP7i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Blueair ClassicPro CP7i\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Blueair%20ClassicPro%20CP7i%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU1F-A900IJCA6",
      "value": 5,
      "count": 6,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "purifier-extra-12-dmau3c-a900i7ork",
    "category": "purifier",
    "rank": 12,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dyson",
    "model": "HP12",
    "name": "Purifier Hot+Cool De-NOx 甲醛 NOx 偵測涼暖空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 26900,
      "converted": 26900,
      "confidence": "2026-12-28 核對東森購物白金款 7584647-1139-0 的價格與供貨",
      "note": "白金款單機，贈品未折抵。請在同頁選擇白金，鎳金款的庫存另計。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU3C1900IADIU/000001_1788252040.jpg",
    "buyUrl": "https://www.etmall.com.tw/i/7584647",
    "buyLabel": "東森購物（白金）",
    "specs": [
      "涼暖二合一",
      "甲醛/NOx 偵測",
      "空氣清淨",
      "Dyson app"
    ],
    "description": "剛換家具，想同時留意甲醛和氮氧化物，這台涼暖清淨機有對應的感測功能。夏天吹涼風、冬天開暖風，都能透過 Dyson App 操作。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/Dyson-Purifier-Hot-Cool-De-NOx-%E7%94%B2%E9%86%9BNOx-%E5%81%B5%E6%B8%AC%E6%B6%BC%E6%9A%96%E7%A9%BA%E6%B0%A3%E6%B8%85%E6%B7%A8%E6%A9%9F-HP1-12000848.html"],
    "pros": [
      "坪數帶涵蓋更完整",
      "HEPA/活性碳濾網資訊易比較"
    ],
    "cons": [
      "耗材價格差異大",
      "標示適用坪數需和實際空間打折看待"
    ],
    "bestFor": "過敏、寵物、開放式客廳或想補強臥室空氣品質的人。",
    "recommendation": "同類推薦：補入不同坪數、涼暖合一與抑菌機種，方便比濾網與適用面積。",
    "score": 81,
    "voltage": "110V 台灣通路",
    "warranty": "台灣恆隆行家用空氣清淨機2年保固；依官方條款，非另付費延長保固。",
    "tags": [
      "涼暖",
      "偵測",
      "旗艦"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 24900,
      "currency": "TWD",
      "converted": 24900,
      "sourceUrl": "https://shop.dyson.tw/fans-and-heaters/air-purifier-heaters/dyson-purifier-hot-cool-de-nox-purifying-fan-heater-white-gold-546388-01",
      "sourceTitle": "Dyson 台灣官方商城｜HP12 白金色涼暖空氣清淨機（546388-01）",
      "evidenceSnippet": "2026-12-01、12-06、12-13 與 12-15，Dyson 台灣商城 HP12 白金色 546388-01 單機由 NT$29,900 降至 NT$24,900。當日主商品可加入購物車，庫存標示 InStock。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "採白金色單機公開折扣，未計入濾網、風扇或延長保固加購金額，未扣個人券、點數或信用卡回饋。此為過去報價，供貨依當日通路為準。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson HP12\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20HP12%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson HP12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20HP12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson HP12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20HP12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson HP12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20HP12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson HP12\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20HP12%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-extra-13-dmau3c-a900j2mv6",
    "category": "purifier",
    "rank": 13,
    "budget": "mid",
    "channel": "tw",
    "brand": "Dyson",
    "model": "HP11",
    "name": "Purifier Hot+Cool 三合一涼暖智能空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 14900,
      "converted": 14900,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome HP11 單件報價 NT$14,900。白色款已取消預購，交期請依收件地區確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU3CA900J2MV6/000001_1767758338.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAU3C-A900J2MV6",
    "buyLabel": "PChome 24h",
    "specs": [
      "涼暖三合一",
      "空氣清淨",
      "智能偵測",
      "白色"
    ],
    "description": "書房冬天偏冷、夏天又悶，這款白色清淨機能在涼風和暖風之間切換，同時偵測室內空氣品質，省下另外擺一台暖風機的位置。",
    "descriptionSources": [
      "https://tw.buy.yahoo.com/gdsale/Dyson%E6%88%B4%E6%A3%AE-Purifier-Hot-Cool-%E4%B8%89%E5%90%88%E4%B8%80%E6%B6%BC%E6%9A%96%E6%99%BA%E8%83%BD%E7%A9%BA%E6%B0%A3%E6%B8%85%E6%B7%A8%E6%A9%9F-HP11-%E7%99%BD%E8%89%B2-%E8%B4%88%E7%BE%8E%E9%AB%AE-11937837.html"
    ],
    "pros": [
      "坪數帶涵蓋更完整",
      "HEPA/活性碳濾網資訊易比較"
    ],
    "cons": [
      "耗材價格差異大",
      "標示適用坪數需和實際空間打折看待"
    ],
    "bestFor": "過敏、寵物、開放式客廳或想補強臥室空氣品質的人。",
    "recommendation": "同類推薦：補入不同坪數、涼暖合一與抑菌機種，方便比濾網與適用面積。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "涼暖",
      "Dyson",
      "均衡"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 13688,
      "currency": "TWD",
      "converted": 13688,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU3C-A900J2MV6",
      "sourceTitle": "Dyson HP11 原商品頁",
      "evidenceSnippet": "2026-12-12 原商品主標題：Purifier Hot+Cool 三合一涼暖智能空氣清淨機 HP11 白色；PChome DMAU3C-A900J2MV6 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 15；採公開價 NT$13,688。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"Dyson HP11\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20HP11%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson HP11\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20HP11%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson HP11\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20HP11%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson HP11\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20HP11%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson HP11\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20HP11%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU3C-A900J2MV6",
      "value": 4.9,
      "count": 36,
      "checkedAt": "2026-12-28"
    }
  },
  {
    "id": "purifier-extra-14-dmau3c-a900htkrg",
    "category": "purifier",
    "rank": 14,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dyson",
    "model": "TP12",
    "name": "Purifier Cool De-NOx 甲醛 NOx 偵測涼風空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 25900,
      "converted": 25900,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "note": "2026-12-25 金亞家電 Dyson TP12 白金色單機 NT$25,900。購買時請選白金，未扣個人券、點數或贈品價值。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU3CA900HTKRG/000001_1767758629.jpg",
    "buyUrl": "https://www.okonline.com.tw/product/detail/2686352",
    "buyLabel": "金亞家電（白金色）",
    "specs": [
      "涼風清淨",
      "甲醛/NOx 偵測",
      "塔扇型",
      "白金色"
    ],
    "description": "想知道室內甲醛和氮氧化物的變化，又希望夏天能吹風，這台白金色塔式清淨機能偵測兩者，送風時還可左右擺動達 350 度。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/Dyson-%E6%88%B4%E6%A3%AE-Purifier-Cool-%E7%94%B2%E9%86%9BNOx-%E5%81%B5%E6%B8%AC%E6%B6%BC%E9%A2%A8%E7%A9%BA%E6%B0%A3%E6%B8%85%E6%B7%A8%E6%A9%9FTP12-%E4%BA%8C%E8%89%B2%E5%8F%AF%E9%81%B8-11903396.html"],
    "pros": [
      "坪數帶涵蓋更完整",
      "HEPA/活性碳濾網資訊易比較"
    ],
    "cons": [
      "耗材價格差異大",
      "標示適用坪數需和實際空間打折看待"
    ],
    "bestFor": "過敏、寵物、開放式客廳或想補強臥室空氣品質的人。",
    "recommendation": "適合需要清淨與涼風功能的客廳。選購時可對照適用面積、濾網價格與更換頻率。",
    "score": 79,
    "voltage": "110V 台灣通路",
    "warranty": "金亞家電台灣通路，購前請確認原廠保固年限、登錄條件及送修方式。",
    "tags": [
      "涼風",
      "偵測",
      "客廳"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Dyson TP12: 蝦皮商城 - dyson戴森｜恆隆行官方旗艦館 Dyson Purifier Cool TP12 De-NOx 甲醛NOx偵測涼風空氣清淨機 原廠公司2年保固 型號/規格不相符；LBJ Dyson TP12: Momo富邦購物 【dyson 戴森】TP12 Purifier Cool De-NOx 二合一甲醛NOx偵測涼風空氣清淨機(鎳金色) 型號/規格不相符；LBJ Dyson TP12: Momo富邦購物 【dyson 戴森】TP12 Purifier Cool De-NOx 二合一甲醛NOx偵測涼風空氣清淨機(白金色) 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson TP12\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20TP12%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson TP12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20TP12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson TP12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20TP12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson TP12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20TP12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson TP12\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20TP12%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-extra-15-dmac2o-a900gd1zv",
    "category": "purifier",
    "rank": 15,
    "budget": "value",
    "channel": "tw",
    "brand": "Philips",
    "model": "MUJI AC0650",
    "name": "奈米級空氣清淨機 MUJI AC0650",
    "price": {
      "currency": "TWD",
      "amount": 4491,
      "converted": 4491,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome MUJI AC0650 品號公開折扣價 NT$4,491。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAC2OA900GD1ZV/000001_1781800174.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAC2O-A900GD1ZV",
    "buyLabel": "PChome 24h｜同型號新品",
    "specs": [
      "奈米級濾淨",
      "簡約外型",
      "小坪數",
      "入門價位"
    ],
    "description": "小臥室想放外型簡單的清淨機，這款迷你奈適用約 7 坪。睡前切換舒眠模式，原廠標示最低運轉聲約 19 分貝，適合在意夜間噪音的人。",
    "descriptionSources": [
      "https://www.philips-da.com.tw/products/ac065080",
      "https://24h.pchome.com.tw/prod/DMAC2O-A900GD1ZV"
    ],
    "pros": [
      "坪數帶涵蓋更完整",
      "HEPA/活性碳濾網資訊易比較"
    ],
    "cons": [
      "耗材價格差異大",
      "標示適用坪數需和實際空間打折看待"
    ],
    "bestFor": "過敏、寵物、開放式客廳或想補強臥室空氣品質的人。",
    "recommendation": "同類推薦：補入不同坪數、涼暖合一與抑菌機種，方便比濾網與適用面積。",
    "score": 78,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "小坪數",
      "低價",
      "簡約"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4041,
      "currency": "TWD",
      "converted": 4041,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAC2O-A900GD1ZV",
      "sourceTitle": "Philips MUJI AC0650 原商品頁",
      "evidenceSnippet": "2026-12-13 原商品主標題：奈米級空氣清淨機-MUJI AC0650；PChome DMAC2O-A900GD1ZV 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 20；採公開價 NT$4,041。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"Philips MUJI AC0650\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20MUJI%20AC0650%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips MUJI AC0650\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20MUJI%20AC0650%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips MUJI AC0650\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20MUJI%20AC0650%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips MUJI AC0650\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20MUJI%20AC0650%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips MUJI AC0650\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20MUJI%20AC0650%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAC2O-A900GD1ZV",
      "value": 4.9,
      "count": 145,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "purifier-extra-16-dmau5ea900jyg1w",
    "category": "purifier",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "brand": "POIEMA",
    "model": "P50",
    "name": "新氣几 UV 抑菌空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 13990,
      "converted": 13990,
      "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-14 PChome 同P50公開價NT$13,990，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU5EA900JYG1W/000001_1782872854.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAU5E-A900JYG1W",
    "buyLabel": "PChome",
    "specs": [
      "CADR 300",
      "UV 抑菌",
      "無耗材",
      "水洗濾網"
    ],
    "description": "不想定期買拋棄式濾網，這款新氣几的濾網可以水洗後重複使用。家裡有寵物、在意氣味，也能利用這款搭載的 UV 光觸媒除臭。",
    "descriptionSources": ["https://www.poiema.com.tw/products/ccg"],
    "pros": [
      "無耗材降低長期成本",
      "寵物毛屑情境訴求明確"
    ],
    "cons": [
      "機身價格高於入門 HEPA",
      "水洗濾網需定期維護"
    ],
    "bestFor": "想比較 HEPA、無耗材、水洗濾網與寵物抗敏取向的人。",
    "recommendation": "補充推薦：新氣几 UV 抑菌空氣清淨機 的優勢在無耗材降低長期成本，但仍建議把機身價格高於入門 HEPA納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "POIEMA",
      "無耗材",
      "寵物"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 12911,
      "currency": "TWD",
      "converted": 12911,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU5E-A900JYG1W",
      "sourceTitle": "PChome｜POIEMA P50",
      "evidenceSnippet": "2026-11-05 查核 PChome 商品 DMAU5E-A900JYG1W（POIEMA P50），當時 API 庫存 20 件，公開網路價 NT$12,911。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限 P50 紫外線抑菌版，排除 P50B Lite。採本站歷次查核中可驗證的同款新品低點，未另扣個人券、點數或信用卡回饋。原頁售價會隨活動變動。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"POIEMA P50\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22POIEMA%20P50%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"POIEMA P50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22POIEMA%20P50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"POIEMA P50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22POIEMA%20P50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"POIEMA P50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22POIEMA%20P50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"POIEMA P50\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22POIEMA%20P50%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU5E-A900JYG1W",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "purifier-extra-17-dmau5ea900jyg87",
    "category": "purifier",
    "rank": 17,
    "budget": "mid",
    "channel": "tw",
    "brand": "POIEMA",
    "model": "P50B",
    "name": "新氣几 Lite 抑菌除臭空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 11990,
      "converted": 11990,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU5EA900JYG87/000001_1782872232.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAU5E-A900JYG87",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "CADR 300",
      "抑菌除臭",
      "無耗材",
      "水洗濾網"
    ],
    "description": "沙發旁的空間只夠放一張小邊桌，這款新氣几 Lite 能兼當茶几和空氣清淨機。濾網可拆下水洗、反覆使用，適合願意自己定期清理的人。",
    "descriptionSources": ["https://www.poiema.com.tw/products/liteccg"],
    "pros": [
      "比 UV 版便宜",
      "適合重視低耗材成本的人"
    ],
    "cons": [
      "不是傳統 HEPA 濾網路線",
      "除臭效果需看空間與維護"
    ],
    "bestFor": "想比較 HEPA、無耗材、水洗濾網與寵物抗敏取向的人。",
    "recommendation": "補充推薦：新氣几 Lite 抑菌除臭空氣清淨機 的優勢在比 UV 版便宜，但仍建議把不是傳統 HEPA 濾網路線納入取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "POIEMA",
      "Lite",
      "無耗材"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ POIEMA P50B: Momo富邦購物 【POIEMA】新氣几 Lite 空氣清淨機 (抑菌除臭/無耗材/CADR 300/水洗濾網/抗敏首選/P50B) 非採用通路或含排除條件；LBJ POIEMA P50B: Momo富邦購物 【POIEMA】新氣几 空氣清淨機 Lite版 二入組 (抑菌除臭/無耗材/CADR 300/水洗濾網/抗敏首選/P50B) 非採用通路或含排除條件；LBJ POIEMA P50B: PCHome購物 POIEMA 新氣几 Lite 空氣清淨機 (抑菌除臭/無耗材/CADR 300/水洗濾網/抗敏首選/P50B) 非採用通路或含排除條件。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"POIEMA P50B\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22POIEMA%20P50B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"POIEMA P50B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22POIEMA%20P50B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"POIEMA P50B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22POIEMA%20P50B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"POIEMA P50B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22POIEMA%20P50B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"POIEMA P50B\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22POIEMA%20P50B%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-extra-18-dmau6ta900ivwe0",
    "category": "purifier",
    "rank": 18,
    "budget": "value",
    "channel": "tw",
    "brand": "SHARP",
    "model": "FU-J41T-W",
    "name": "10坪圓嘟嘟空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 5811,
      "converted": 5811,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 FU-J41T-W 單件 NT$5,811。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU6TA900IVWE0/000001_1748922662.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12292952",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "10 坪",
      "空氣清淨",
      "小中坪數",
      "SHARP"
    ],
    "description": "約 10 坪的房間裡，這款圓嘟嘟能偵測灰塵和異味，用 HEPA、活性碳分別過濾。晚上切到舒眠模式，風量仍會隨空氣狀況調整。",
    "descriptionSources": [
      "https://tw.sharp/products/fu-j41t-w"
    ],
    "pros": [
      "價格與坪數平衡",
      "品牌售後成熟"
    ],
    "cons": [
      "大客廳不夠力",
      "智慧功能較少"
    ],
    "bestFor": "想比較 HEPA、無耗材、水洗濾網與寵物抗敏取向的人。",
    "recommendation": "補充推薦：10坪圓嘟嘟空氣清淨機 的優勢在價格與坪數平衡，但仍建議把大客廳不夠力納入取捨。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "10坪",
      "中價位",
      "SHARP"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4288,
      "currency": "TWD",
      "converted": 4288,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU6T-A900IVWE0",
      "sourceTitle": "PChome 24h 購物：SHARP 夏普 10坪圓嘟嘟空氣清淨機 雞蛋白 FU-J41T-W",
      "evidenceSnippet": "PChome 24h 購物於 2026-08-26 顯示同型號可信新品公開價 NT$4,288，低於既有史低 NT$4,999。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-08-26",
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
          "query": "site:reddit.com \"SHARP FU-J41T-W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20FU-J41T-W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP FU-J41T-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20FU-J41T-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP FU-J41T-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20FU-J41T-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP FU-J41T-W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20FU-J41T-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP FU-J41T-W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20FU-J41T-W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-extra-19-dmac2oa900j7sbo",
    "category": "purifier",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "brand": "Philips",
    "model": "AC3360/80",
    "name": "寵物抗敏空氣清淨機輕量版",
    "price": {
      "currency": "TWD",
      "amount": 9891,
      "converted": 9891,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome AC3360/80 品號公開折扣價 NT$9,891。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAC2OA900J7SBO/000001_1781799851.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAC2O-A900J7SBO",
    "buyLabel": "PChome 24h｜同型號新品",
    "specs": [
      "寵物抗敏",
      "空氣品質偵測",
      "中大坪數",
      "Philips"
    ],
    "description": "幫貓狗梳完毛，空中常飄著細毛，這款寵物清淨機用渦旋氣流收集浮毛，還配有寵物專用活性碳濾網，幫忙處理貓砂盆附近的氣味。",
    "descriptionSources": [
      "https://www.philips.com.tw/c-p/AC3360_80/3000-series-ac3360-80-pet-air-purifier"
    ],
    "pros": [
      "寵物家庭定位明確",
      "Philips 濾材取得較安心"
    ],
    "cons": [
      "耗材成本需列入",
      "價格高於入門機"
    ],
    "bestFor": "想比較 HEPA、無耗材、水洗濾網與寵物抗敏取向的人。",
    "recommendation": "補充推薦：寵物抗敏空氣清淨機輕量版 的優勢在寵物家庭定位明確，但仍建議把耗材成本需列入納入取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "寵物",
      "抗敏",
      "Philips"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8901,
      "currency": "TWD",
      "converted": 8901,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAC2O-A900J7SBO",
      "sourceTitle": "Philips AC3360/80 原商品頁",
      "evidenceSnippet": "2026-12-13 原商品主標題：毛小奈Lite 寵物空氣清淨機★適用13-15坪(AC3360/80)；PChome DMAC2O-A900J7SBO 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 18；採公開價 NT$8,901。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"Philips AC3360/80\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20AC3360%2F80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips AC3360/80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20AC3360%2F80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips AC3360/80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20AC3360%2F80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips AC3360/80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20AC3360%2F80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips AC3360/80\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20AC3360%2F80%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAC2O-A900J7SBO",
      "value": 4.9,
      "count": 18,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "purifier-extra-20-dmbm0ka900id5xp",
    "category": "purifier",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "LG",
    "model": "AS601HWG0",
    "name": "PuriCare 超淨化大白空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 6912,
      "converted": 6912,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "PChome 24h AS601HWG0 單件 NT$6,912。PuriCare Hit 白色，規格欄列 AS601HWG0.ATT。未扣點數、個人券或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU0BA900GI0Q1/000001_1763349087.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAU0B-A900GBMTY",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "PuriCare",
      "空氣清淨",
      "中坪數",
      "LG"
    ],
    "description": "客廳約 18 坪，想直接在機身操作，也想偶爾用手機遙控，這台大白的控制面板在頂部，支援 LG ThinQ，並採用 HEPA 濾網過濾灰塵。",
    "descriptionSources": ["https://www.lg.com/tw/air-care/air-purifiers/as601hwg0/"],
    "pros": [
      "外型簡潔、品牌售後佳",
      "適合客廳或主臥"
    ],
    "cons": [
      "耗材成本需留意",
      "坪數不如 360 大型款"
    ],
    "bestFor": "想比較 HEPA、無耗材、水洗濾網與寵物抗敏取向的人。",
    "recommendation": "補充推薦：PuriCare 超淨化大白空氣清淨機 的優勢在外型簡潔、品牌售後佳，但仍建議把耗材成本需留意納入取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "PChome 規格列全機與馬達保固各 2 年，細項依 LG 台灣保證書。",
    "tags": [
      "LG",
      "PuriCare",
      "中坪數"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6511,
      "currency": "TWD",
      "converted": 6511,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU0B-A900GI0Q1",
      "sourceTitle": "Lowcast 比價趨勢：PChome LG 樂金 PuriCare 超淨化大白空氣清淨機-Hit  AS601HWG0(白色)",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DMAU0B-A900GI0Q1 的64天記錄摘要最低為 NT$6,511，2026-11-25歷史點同額；當日原主頁同AS601HWG0公開單件價6,511、可宅配及可用購買動作，API Qty 10。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-26",
      "note": "僅為同型號同規格、同一PChome新品刊登64天可驗證價格記錄最低，非保證全網或上市以來最低；64天為來源明示記錄範圍，本次初始圖表載入近30天；未扣個人券、點數、信用卡回饋、贈品或會員個人優惠。原公開單件活動已於2026-11-25T10:00:59+08:00結束，保留為過去史低，不當成目前售價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG AS601HWG0\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20AS601HWG0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG AS601HWG0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20AS601HWG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG AS601HWG0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20AS601HWG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG AS601HWG0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20AS601HWG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG AS601HWG0\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20AS601HWG0%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU0B-A900GBMTY",
      "value": 5,
      "count": 239,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "purifier-costco-dyson-bp02",
    "category": "purifier",
    "rank": 22,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dyson",
    "model": "BP02",
    "name": "Big+Quiet 強效極靜抗敏空氣清淨機濾網組",
    "price": {
      "currency": "TWD",
      "amount": 19999,
      "converted": 19999,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 原賣場目前缺貨或僅提供到貨通知。保留先前參考價，購買前請向通路確認。",
      "retained": true
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h88/h75/382511683305502.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Cooling-Heating-Air-Treatment/Air-Purifiers-Filters-Accessories/Dyson-Purifier-BigQuiet-BP02-Filter-X-3-Pack/p/156487",
    "buyLabel": "Costco 好市多（當日價格／供貨待確認）",
    "specs": [
      "適用約 30 坪",
      "110V",
      "一級能效",
      "含 HEPA 與活性碳濾網組",
      "Costco 評價 5 / 11 則"
    ],
    "description": "狹長客廳裡，清淨機放在一端也想把風送到另一端，這款可調整出風方向，標示送風距離超過 10 公尺。機內使用 HEPA H13 濾網，適用最大約 30 坪。",
    "descriptionSources": ["https://www.costco.com.tw/Warehouse-Only/Exhibitions/Appliances/Dyson-Air-Purifier-BP02/p/154675"],
    "pros": [
      "品牌與規格辨識度高",
      "含濾網組可降低初期耗材壓力"
    ],
    "cons": [
      "價格高",
      "評論數屬稀少候選，需搭配其他評價"
    ],
    "bestFor": "重視大坪數、低噪音與品牌售後的人",
    "recommendation": "好市多補充推薦：Big+Quiet 強效極靜抗敏空氣清淨機濾網組 評價不錯，補進空氣清淨機分類作為 Costco 候選比較。",
    "score": 86,
    "voltage": "110V",
    "warranty": "依 Costco 好市多商品頁與品牌 2 年保固標示",
    "tags": [
      "Costco",
      "好市多",
      "Dyson",
      "大坪數",
      "濾網組"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 19999,
      "currency": "TWD",
      "converted": 19999,
      "sourceUrl": "https://radar.8890.tw/p/156487",
      "sourceTitle": "好市價雷達｜好市多 #156487 Dyson BP02 空氣清淨機與 HEPA 濾網 1 入、活性碳濾網 2 入套組 價格走勢",
      "evidenceSnippet": "好市價雷達記錄好市多台灣 #156487（Dyson BP02 空氣清淨機與 HEPA 濾網 1 入、活性碳濾網 2 入套組）的官網最低價為 NT$19,999，日期為 2026-11-30。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "同日好市多原頁有庫存並可加入購物車。這筆是清淨機與濾網組合的過去報價，無法據此判斷目前供貨。好市多購買需會員資格，採公開網路標價，未計個人折價券、聯名卡或黑鑽會員回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson BP02\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20BP02%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson BP02\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20BP02%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson BP02\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20BP02%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson BP02\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20BP02%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson BP02\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20BP02%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "ap-dyson-hj10",
    "category": "purifier",
    "rank": 23,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dyson",
    "model": "HJ10",
    "name": "HushJet Purifier Compact 噴射氣流空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 10900,
      "converted": 10900,
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-24 Dyson 台灣商城 單件 NT$10,900。冰川藍 293084-01 單機，活動贈濾網及品牌傘，未計入加購延保。未扣個人券、點數或刷卡回饋。"
    },
    "image": "https://dysonshop.blob.core.windows.net/products/dyson-hushjet-purifier-compact-black-teal-1fliter/hero-1784558247-480x480.jpg",
    "buyUrl": "https://shop.dyson.tw/fans-and-heaters/purifiers/dyson-hushjet-purifier-compact-black-teal-293084-01",
    "buyLabel": "Dyson 台灣官方商城",
    "specs": [
      "適用 9-12 坪",
      "HushJet 星形噴嘴氣流技術",
      "每秒 380 公升氣流",
      "睡眠模式 24 dB",
      "360° 靜電式＋甲醛濾網／活性碳濾網"
    ],
    "description": "約 9 到 12 坪的臥室，晚上怕風聲太明顯，可以開啟睡眠模式，原廠標示約 24 分貝。這款 HushJet 透過星形噴嘴送風，也有活性碳濾網。",
    "descriptionSources": ["https://shop.dyson.tw/fans-and-heaters/purifiers/dyson-hushjet-purifier-compact-black-teal-293084-01"],
    "pros": [
      "體積精巧，9-12 坪空間容易擺放",
      "官方現貨、濾網與到府服務資訊完整",
      "低速與睡眠模式噪音控制突出"
    ],
    "cons": [
      "價格高於多數同坪數 HEPA 清淨機",
      "對高頻運轉聲敏感者仍應在退換期內夜間實測"
    ],
    "bestFor": "重視小空間循環、低噪與台灣官方售後，且能接受較高預算的人。",
    "recommendation": "Dyson 小空間新選擇：HJ10 的現貨、規格、圖片與售後證據完整，適合和 Coway、Blueair、POIEMA 的中小坪數機種比較。",
    "releaseDate": "2025-09-30",
    "historicalLow": {
      "status": "found",
      "amount": 9900,
      "currency": "TWD",
      "converted": 9900,
      "sourceUrl": "https://shop.dyson.tw/fans-and-heaters/purifiers/dyson-hushjet-purifier-compact-black-teal-1fliter-293084-01",
      "sourceTitle": "Dyson HJ10 同型號原通路商品頁",
      "evidenceSnippet": "2026-11-01 人工核對同型號新品公開價 9900 TWD，低於既有史低 10900。Dyson官方所選HJ10冰川藍主商品特價9900元，14900是原價；贈360度活性碳濾網，未扣領券及其他多入／濾網價格。 原生瀏覽器核對HJ10冰川藍單機特價9900、加入購物車可用且未停用、正文無預購標示；本島三日送達為頁尾一般配送說明，不當作個別訂單交期保證。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-01",
      "note": "同型號可信新品公開價；排除個人券、點數、信用卡回饋、二手、福利、展示、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson HJ10\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20HJ10%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson HJ10\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20HJ10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson HJ10\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20HJ10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson HJ10\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20HJ10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson HJ10\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20HJ10%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 88,
    "voltage": "110V 台灣公司貨",
    "warranty": "Dyson 台灣官方 2 年保固與到府服務；登錄、範圍與條件依官方頁",
    "tags": [
      "小空間",
      "低噪",
      "甲醛濾網",
      "台灣現貨"
    ]
  },
  {
    "id": "purifier-philips-ac0921-84",
    "category": "purifier",
    "rank": 24,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Philips",
    "model": "AC0921/84",
    "name": "迷你奈抗敏奈米級空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 6291,
      "converted": 6291,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome AC0921/84 品號公開折扣價 NT$6,291。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAUFVA900JZR3M/000001_1785203322.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAUFV-A900JZR3M",
    "buyLabel": "PChome 24h｜同型號新品",
    "specs": [
      "CADR 250 m³/h；建議適用 10–12 坪",
      "NanoProtect HEPA 雙層過濾；可濾除小至 PM0.003 微粒 99.97%",
      "AeraSense 感應器每秒偵測空氣品質 1,000 次",
      "自動、睡眠、中速與 Turbo 模式；睡眠模式最低 18 dB",
      "尺寸：寬 23.8 x 深 24 x 高 36.4 cm；重量：2.5 kg",
      "最大耗電 22W；待機 0.50W；一級能效；FY0900 濾網約 12 個月"
    ],
    "description": "床邊想放一台小清淨機，這款高約 36 公分、重 2.5 公斤。睡眠模式最低約 18 分貝，打掃後想加強過濾，可以切到 Turbo 強風模式。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMAUFV-A900JZR3M"
    ],
    "pros": [
      "PChome exact-model 現貨、公開價格與台灣售後證據完整",
      "18 dB 睡眠模式與小體積適合床邊或工作桌旁",
      "22W 最大耗電、一級能效與一年濾網週期容易估算使用成本"
    ],
    "cons": [
      "CADR 250 較適合中小空間，不宜拿來取代大坪數主機",
      "FY0900 屬持續耗材，購買前仍要估算長期濾網成本",
      "2026 新品，台灣長期耐用度與大量使用者口碑仍待累積"
    ],
    "bestFor": "需要 10–12 坪臥室或工作空間清淨、重視低噪與台灣現貨保固的人。",
    "recommendation": "小坪數抗敏新品補充比較：AC0921/84 的 exact-model 現貨、低噪與能效證據完整，適合和同級 Coway、Blueair 與 POIEMA 機種比較。",
    "score": 87,
    "voltage": "台灣販售版本；隨附 KA2401A-2401000TW 變壓器，官方頁未標示額定輸入電壓",
    "warranty": "Philips 台灣官網標示全球 2 年保固；登錄、範圍與條件依官方頁",
    "tags": [
      "2026新品",
      "10–12坪",
      "18dB",
      "一級能效",
      "抗敏",
      "台灣現貨"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6471,
      "currency": "TWD",
      "converted": 6471,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAUFV-A900JZR3M",
      "sourceTitle": "Philips AC0921/84 原商品頁",
      "evidenceSnippet": "2026-12-13 原商品主標題：抗敏奈米級空氣清淨機－迷你奈(AC0921/84)；PChome DMAUFV-A900JZR3M 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 9；採公開價 NT$6,471。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"Philips AC0921/84\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20AC0921%2F84%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips AC0921/84\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20AC0921%2F84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips AC0921/84\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20AC0921%2F84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips AC0921/84\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20AC0921%2F84%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips AC0921/84\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20AC0921%2F84%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-panasonic-f-p60ph",
    "category": "purifier",
    "rank": 25,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "F-P60PH",
    "name": "nanoe X 48兆 複合圓筒濾網空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 12990,
      "converted": 12990,
      "confidence": "Panasonic 台灣官方商城 2026-08-14 exact-model 公開會員優惠價，結構化資料標示 InStock",
      "basis": "retailer_current"
    },
    "image": "https://pstw.panasonic.com.tw/shop/Upload/Product/2025111714264991XMKT17.jpg",
    "buyUrl": "https://pstw.panasonic.com.tw/Shop/product/detail/7ZZSVQV5CEAEXUG4G0P4/F-P60PH",
    "buyLabel": "Panasonic 台灣官方商城會員價",
    "installation": {
      "status": "not_stated",
      "note": "官方商城頁未列到府安裝；本品為可移動式清淨機，使用者需依說明書保留進出風空間並自行更換濾網。"
    },
    "specs": [
      "nanoe X 48兆、複合圓筒濾網、IoT 連線",
      "CADR 312 m³/h；官方適用坪數 12 坪基準（約 7–15 坪）",
      "尺寸：寬 28 x 深 30.5 x 高 60 cm；重量 7.2 kg",
      "360° 進氣、空氣品質顯示與多段運轉"
    ],
    "description": "約 12 坪的客廳想隨時查看空氣品質，這台有機身顯示和手機連線功能。圓筒複合濾網從四周進氣，擺放時要留意家具別擋住進風口。",
    "descriptionSources": ["https://pstw.panasonic.com.tw/Shop/product/detail/7ZZSVQV5CEAEXUG4G0P4/F-P60PH"],
    "pros": [
      "28cm 窄身、360° 進氣，空間配置彈性高",
      "CADR 與適用坪數由台灣官方明列",
      "台灣官方商城可直接購買"
    ],
    "cons": [
      "濾網耗材成本與更換週期需納入長期預算",
      "CADR 適合中小空間，大客廳需重新估算換氣次數",
      "官方現價未包含後續耗材"
    ],
    "bestFor": "約 7–15 坪、重視窄身外觀、空氣品質顯示與 App 管理的家庭。",
    "recommendation": "Panasonic 日系清淨補強：官方規格與現售證據完整，選購仍應用實際坪數、CADR 與濾網成本比較。",
    "score": 88,
    "voltage": "台灣 110V / 60Hz 公司貨",
    "warranty": "Panasonic 台灣公司貨；期限依官方商城與保證書",
    "tags": [
      "nanoe X",
      "48兆",
      "CADR 312",
      "IoT",
      "12坪"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10912,
      "currency": "TWD",
      "converted": 10912,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1284367537&cgp=10912",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Panasonic F-P60PH 空氣清淨機",
      "evidenceSnippet": "momo 購物網 Panasonic F-P60PH 空氣清淨機（品號 14740242）。LBJ 價格歷史顯示，2026-12-13 的最低價為 NT$10,912。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "採 7 至 15 坪機型，排除耗材及其他容量。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。momo 原頁存取受限，採 LBJ 同品號歷史，未確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic F-P60PH\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20F-P60PH%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic F-P60PH\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20F-P60PH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic F-P60PH\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20F-P60PH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic F-P60PH\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20F-P60PH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic F-P60PH\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20F-P60PH%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-daikin-mc655asct",
    "category": "purifier",
    "rank": 26,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "DAIKIN",
    "model": "MC655ASCT",
    "name": "15 坪雙重閃流空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 16900,
      "converted": 16900,
      "confidence": "PChome 24h 2026-08-14 exact-model 新品頁公開售價並標示 InStock",
      "basis": "retailer_current"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAU04A900JHTHV/000001_1764136677.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAU04-A900JHTHV",
    "buyLabel": "PChome 24h購物",
    "installation": {
      "status": "not_stated",
      "note": "PChome exact-model 頁未列到府安裝；本品為可移動式清淨機，需依說明書留出進出風距離並自行維護濾網。"
    },
    "specs": [
      "適用約 15 坪、CASR 6.72 cmm",
      "雙重閃流放電、靜電 HEPA、Daikin Eye 空氣品質顯示",
      "尺寸：寬 31.5 x 深 31.5 x 高 63 cm；重量 9.8 kg",
      "噪音 19／25／34／48 dB；耗電 7／9／13／44W",
      "App 連線、寵物模式；110V / 60Hz"
    ],
    "description": "養寵物的家庭可用寵物模式，從機身的 Daikin Eye 燈號查看空氣品質。這款約 15 坪用的清淨機搭配雙重閃流與靜電 HEPA 濾網，也能連手機。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAU04-A900JHTHV"],
    "pros": [
      "CASR 6.72 cmm 與 15 坪定位清楚",
      "低速 19dB、四段耗電與噪音資料完整",
      "App、寵物模式與污染顯示適合長期管理"
    ],
    "cons": [
      "價格高於多數同坪數機種",
      "9.8kg 搬動性普通",
      "濾網壽命仍會受粉塵、寵物與使用時數影響"
    ],
    "bestFor": "中型客廳、寵物家庭，且願意為低速安靜與污染控制功能提高預算的人。",
    "recommendation": "Daikin 日系清淨補強：強項是風量、閃流與監測，仍需比較濾網耗材及實際坪數。",
    "score": 89,
    "voltage": "110V / 60Hz",
    "warranty": "台灣大金公司貨 3 年保固（依通路與原廠條款）",
    "tags": [
      "15坪",
      "雙重閃流",
      "靜電HEPA",
      "App",
      "寵物模式"
    ],
    "releaseDate": "2025-03-12",
    "historicalLow": {
      "status": "found",
      "amount": 16900,
      "currency": "TWD",
      "converted": 16900,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU04-A900JHTHV",
      "sourceTitle": "Lowcast 比價趨勢：PChome DAIKIN 大金 15坪雙重閃流除菌空氣清淨機 MC655ASCT",
      "evidenceSnippet": "Lowcast 同刊登 DMAU04-A900JHTHV 逐日價格於 2026-11-13 收在 NT$16,900。同日 PChome 同 SKU 原商品公開價格相同，API Qty 6。",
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
          "query": "site:reddit.com \"DAIKIN MC655ASCT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22DAIKIN%20MC655ASCT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"DAIKIN MC655ASCT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22DAIKIN%20MC655ASCT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"DAIKIN MC655ASCT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22DAIKIN%20MC655ASCT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"DAIKIN MC655ASCT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22DAIKIN%20MC655ASCT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"DAIKIN MC655ASCT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22DAIKIN%20MC655ASCT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "purifier-honeywell-hpa-100aptw",
    "category": "purifier",
    "rank": 27,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "Honeywell",
    "model": "HPA-100APTW",
    "name": "4–8 坪抗敏系列空氣清淨機",
    "price": {
      "currency": "TWD",
      "amount": 3670,
      "converted": 3670,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome HPA-100APTW 品號公開折扣價 NT$3,670。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "通路價格為免施工的直立式空氣清淨機商品價，未標示含到府安裝；首次使用須拆除濾網包裝並保留進出風空間。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAU00A77331975/000001_1747044686.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAU00-A77331975",
    "buyLabel": "PChome 24h｜同型號新品",
    "specs": [
      "適用坪數：約 4–8 坪；CADR 100 cfm（約 170 m³/h）",
      "True HEPA 濾網搭配活性碳前置濾網",
      "四段風速含 Turbo；最低運轉音約 38 dB",
      "尺寸：寬 34.4 x 深 22.6 x 高 35.4 cm",
      "淨重：約 3.51 kg；額定消耗功率 49W",
      "相容濾網：HRF-R1；前置濾網 HRF-APP1"
    ],
    "description": "約 4 到 8 坪的小書房，這台用活性碳前置濾網搭配 True HEPA 集塵，風速有 4 段。日後補充耗材可分別找 HRF-APP1 和 HRF-R1。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMAU00-A77331975"
    ],
    "pros": [
      "4–8 坪定位清楚，100 cfm CADR 適合小臥室",
      "機身僅約 3.51 kg，房間間移動容易",
      "HRF-R1 與 HRF-APP1 耗材型號明確，台灣授權通路仍可取得"
    ],
    "cons": [
      "屬較早期機型，沒有 App、PM2.5 數值顯示或自動聯網功能",
      "高風速噪音與濾網長期成本需納入比較",
      "原始討論中的面板按壓、濾網氣味或密合候選各自僅少數作者，未達同症狀 6 人且跨 2 站門檻"
    ],
    "bestFor": "預算四千元左右、房間約 4–8 坪，優先要 True HEPA 與容易理解的實體按鍵而不需要智慧聯網者。",
    "recommendation": "小房間經典款推薦：規格不新潮，但品牌、CADR 與耗材型號都清楚，能補足低預算可靠基礎清淨的比較帶。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2737,
      "currency": "TWD",
      "converted": 2737,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU00-A77331975",
      "sourceTitle": "Lowcast 比價趨勢：PChome Honeywell 抗敏系列空氣清淨機 HPA-100APTW(適用坪數4-8坪)",
      "evidenceSnippet": "Lowcast 同一刊登 DMAU00-A77331975 於 2026-11-01 收盤價為 NT$2,737。當日 PChome 同 SKU 公開價格同值，API Qty 78。",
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
          "query": "site:reddit.com \"Honeywell HPA-100APTW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Honeywell%20HPA-100APTW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Honeywell HPA-100APTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Honeywell%20HPA-100APTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Honeywell HPA-100APTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Honeywell%20HPA-100APTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Honeywell HPA-100APTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Honeywell%20HPA-100APTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Honeywell HPA-100APTW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Honeywell%20HPA-100APTW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 83,
    "voltage": "110V／60Hz 台灣公司貨；額定消耗功率 49W",
    "warranty": "Honeywell 台灣公司貨；主機零件 1 年，授權通路登錄馬達 5 年，依代理商登錄與保固條件",
    "tags": [
      "4-8坪",
      "True HEPA",
      "CADR 100 cfm",
      "小房間",
      "平價"
    ],
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU00-A77331975",
      "value": 4.9,
      "count": 196,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "purifier-xiaomi-ac-m25-sc",
    "category": "purifier",
    "rank": 28,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "AC-M25-SC",
    "name": "米家智慧空氣清淨機 6",
    "price": {
      "currency": "TWD",
      "amount": 5511,
      "converted": 5511,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 5,511，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "image": "https://i1.momoshop.com.tw/1786110782/goodsimg/0015/189/670/15189670_R_m.webp",
    "buyUrl": "https://www.momoshop.com.tw/product/15189670",
    "buyLabel": "momo 小米官方授權代理新品（價格與供貨待確認）",
    "installation": {
      "status": "not_stated",
      "note": "momo exact-model 頁未列到府安裝；本品為可移動式清淨機，首次使用需拆除濾芯包裝、保留進出風空間並核對台灣公司貨機身銘牌。"
    },
    "specs": [
      "台灣通路標示適用 10–15 坪；Xiaomi 全球頁標示有效涵蓋 29–50 m²",
      "顆粒 CADR：測試值 443 m³/h（Xiaomi 全球頁與 momo 台灣頁）；多語說明書額定 PCADR 420 m³/h",
      "PM1、PM2.5、粗顆粒、溫度與濕度五感測系統；LCD 彩色顯示",
      "五層複合淨化：初效、高效濾芯、活性碳、UVC 紫外線與負離子",
      "Xiaomi Home App、2.4GHz Wi-Fi、Alexa／Google Assistant（視區域與語言可用性）",
      "尺寸：寬 25 x 深 25 x 高 55.5 cm；淨重約 5.2 kg；額定功率 40W；睡眠模式約 32 dB(A)",
      "100–240V／50–60Hz（多語含繁中說明書）；Xiaomi 全球規格頁另列 200–240V，購買後應核對台灣公司貨銘牌"
    ],
    "description": "想同時掌握家裡的粉塵和溫濕度，米家清淨機 6 能感測灰塵、PM1、PM2.5、溫度和濕度。機身有彩色螢幕，也能用手機操作。",
    "descriptionSources": ["https://www.mi.com/global/product/mijia-smart-air-purifier-6/"],
    "pros": [
      "443 m³/h 測試 CADR 與 29–50 m² 有效涵蓋對中型空間有價格競爭力",
      "PM1／PM2.5／粗顆粒加溫濕度感測，能用彩色螢幕與 App 查看狀態",
      "UVC、負離子與活性碳比單純顆粒過濾的功能完整"
    ],
    "cons": [
      "多語含繁中說明書列 100–240V，Xiaomi 全球規格頁卻列 200–240V，必須核對台灣機身銘牌",
      "濾芯 6–12 個月建議週期會受粉塵、寵物與運轉時數影響，長期耗材要另編預算",
      "AC-M25-SC 在部分海外頁面稱空氣淨化器 5，跨區價格、電壓與評論不能直接等同台灣版清淨機 6"
    ],
    "bestFor": "預算約六千元、空間約 10–15 坪，想把顆粒感測、App、UVC 與負離子整合在同一台機器的家庭。",
    "recommendation": "新品高 CP 候選：AC-M25-SC 的風量與感測功能完整，但台灣長期口碑尚少且區域電壓文件有差異，先不取代既有 Top Pick。",
    "score": 88,
    "voltage": "100–240V／50–60Hz（多語含繁中說明書；全球規格頁另列 200–240V，購買後核對台灣公司貨銘牌）",
    "warranty": "台灣 momo 小米官方授權代理新品頁明列一年保固；實際送修與耗材條件依代理商保證書",
    "tags": [
      "10-15坪",
      "CADR測試值443",
      "PM1感測",
      "UVC",
      "Xiaomi Home"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5511,
      "currency": "TWD",
      "converted": 5511,
      "sourceUrl": "https://price.shhwa.cc/product/momo/15189670",
      "sourceTitle": "Lowcast 價格歷史｜momo Xiaomi AC-M25-SC",
      "evidenceSnippet": "momo 品號 15189670 的 AC-M25-SC，Lowcast 78 天價格紀錄中，最低價為 NT$5,511，2026-11-30 逐日欄位可核對同額。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "台灣代理的米家空氣清淨機 6 單台，排除替換濾網、雙機套組及海外同代號版本。LBJ 同品號亦有此紀錄。momo 原頁存取受限，採同品號公開價格歷史，未核實當日庫存，未另扣會員券或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-30",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Xiaomi AC-M25-SC\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Xiaomi%20AC-M25-SC%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Xiaomi AC-M25-SC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Xiaomi%20AC-M25-SC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "purifier-philips-ac3681-81",
    "category": "purifier",
    "brand": "Philips",
    "model": "AC3681/81",
    "name": "毛小奈寵物抗敏空氣清淨機",
    "rank": 29,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 12139,
      "converted": 12139,
      "basis": "retailer_current",
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "note": "2026-12-12 Costco好市多同AC3681/81公開單品價NT$12,139（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "installation": {
      "status": "not_stated",
      "note": "通路未另列安裝服務；依隨附說明書放置與使用，先核對進出風及維護空間。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h00/h26/418236463743006.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Cooling-Heating-Air-Treatment/Air-Purifiers-Filters-Accessories/Philips-Pet-Air-Purifier-AC368181/p/155617",
    "buyLabel": "Costco 好市多",
    "specs": [
      "CADR：360 m³/h；官方建議適用 15–17 坪",
      "濾網：前置濾網、奈米級 HEPA 與寵物活性碳濾網；替換型號 FY3129",
      "浮毛處理：自動浮毛清潔刷將前置濾網浮毛收集至集毛倉；地面重毛髮仍需吸塵器",
      "偵測／模式：PM2.5、IAI 過敏原、Gas；自動、舒眠、寵物與三段風速",
      "噪音：官方標示 15.7–46.5 dB；低噪數字對應舒眠條件",
      "尺寸：長 52.66 × 寬 25.4 × 高 56.66 cm；重量：不含包裝 9.6 kg",
      "電力：110V／60Hz、消耗功率 46W；官方待機 1.00W、一級能效",
      "耗材：官方建議 FY3129 約 12 個月更換，視環境而定；內容含主機及濾網一片"
    ],
    "description": "換毛季最怕天天清前置濾網，這款毛小奈會用自動清潔刷把浮毛集中到集毛倉，方便一次清掉。地上比較重的毛團，仍需要另外用吸塵器處理。",
    "descriptionSources": ["https://www.philips-da.com.tw/products/ac368180"],
    "pros": [
      "自動浮毛清潔刷與集毛倉可減少前置濾網浮毛清理負擔",
      "台灣 110V／60Hz 電力規格、兩年保固，並有原廠 FY3129 替換濾網",
      "CADR 360、六種模式，可依寵物活動與夜間需求調整"
    ],
    "cons": [
      "9.6kg、長約52.7cm，換房移動與擺放空間需先評估",
      "FY3129為持續耗材，自動刮毛不免除集毛倉清理及濾網更換",
      "清淨機主要處理飄浮毛髮與皮屑，地板重毛髮仍需吸塵；Costco購買須符合會員資格"
    ],
    "bestFor": "有貓狗、希望減輕前置濾網浮毛清理負擔，並能安排中大型清淨機空間的家庭。",
    "recommendation": "適合希望減輕浮毛清理負擔的寵物家庭；選購時比較自動刮毛、CADR 360、9.6kg 機身與濾網成本，並保留進出風及維護空間。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 9139,
      "currency": "TWD",
      "converted": 9139,
      "sourceUrl": "https://shop.penguindriver.com/p/costco-155617",
      "sourceTitle": "熱門連鎖比價｜好市多 Philips AC3681/81 飛利浦寵物抗敏空氣清淨機",
      "evidenceSnippet": "好市多品號 155617 的價格追蹤自 2026-10-02 至 12-21 有 77 天紀錄，最低 NT$9,139。11 月 30 日查核同一品號有貨，含運單台價同為 NT$9,139。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-22",
      "note": "限台灣好市多線上購物同型號會員公開價，不計點數、刷卡及個人回饋。未採無法回溯原始交易條件的論壇報價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-06",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AC3681/81\" (災情 OR 問題 OR 故障 OR 負評)",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22AC3681%2F81%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"AC3681/81\" (problem OR issue OR defect OR failure)",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22AC3681%2F81%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AC3681/81\"",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22AC3681%2F81%22"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AC3681/81\"",
          "targetHost": "dcard.tw",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22AC3681%2F81%22"
        }
      ]
    },
    "score": 85,
    "voltage": "台灣 Costco AC3681/81 exact 產品規格：110V／60Hz；46W",
    "warranty": "台灣官店及 Costco 均標示兩年保固；依購買通路、憑證及原廠條件辦理。",
    "tags": [
      "寵物家庭",
      "自動刮毛",
      "15–17坪",
      "一級能效",
      "台灣公司貨"
    ]
  },
  {
    "id": "purifier-sharp-fp-s72t-b",
    "category": "purifier",
    "brand": "SHARP",
    "model": "FP-S72T-B",
    "name": "SHARP 清淨方 Purefit Middle 雙向速淨智慧空氣清淨機（玄岩黑）",
    "rank": 30,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 14900,
      "converted": 14900,
      "basis": "retailer_current",
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 14,900，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "台灣 110V 插座供電，可自行裝妥濾網與定位；通路頁未標示到府安裝服務。"
    },
    "image": "https://www.tw.sharp/sites/default/files/styles/resize_640x640/public/2026-11/FP-S72T-B.png?itok=MB2TnFpc",
    "buyUrl": "https://www.momoshop.com.tw/product/15795994",
    "buyLabel": "momo 購物網（價格與供貨待確認）",
    "specs": [
      "潔淨空氣提供率：6.80 m³/min；最高風量 420 m³/h",
      "適用面積：日本 JEM1467 最大 54 m²（約 16 坪）；台灣 CNS16098 為 35.3 m²（約 10.7 坪）",
      "濾網：雙側吸氣，前置網、nanoHD Plus 集塵 FZ-S80H2E、活性碳 FZ-D40D2E",
      "運轉：強／中／靜音 50／47／16 dB（JEM1467），36／24／4.5 W",
      "智慧控制：Wi-Fi 2.4／5GHz、藍牙 LE，COCORO HOME 支援寵物及遠端定時",
      "尺寸：28.5 寬 × 28.5 深 × 52.5 高 cm",
      "重量：約 7.2 kg"
    ],
    "description": "貓狗常在客廳活動，可用 COCORO HOME 開啟寵物模式，讓這台玄岩黑清淨機依毛髮和異味調整運轉。左右兩側都要進氣，擺放時別讓窗簾或家具擋住。",
    "descriptionSources": [
      "https://www.tw.sharp/products/fp-s72t?v=1921",
      "https://www.tw.sharp/news/2026-12-01",
      "https://tw.sharp/sites/default/files/uploads_service/CS%E8%AA%AA%E6%98%8E%E6%9B%B8/%E9%99%A4%E6%BF%95%E6%A9%9F/FP-S72T-L%E3%80%81FP-S72T-B%E3%80%81FP-S70T-W%E3%80%81FP-S70T-H%E4%BD%BF%E7%94%A8%E8%AA%AA%E6%98%8E%E6%9B%B8.pdf"
    ],
    "pros": [
      "機身占地 28.5 × 28.5 cm，擺放較有彈性",
      "原廠提供雙側集塵、活性碳與替換型號",
      "具專屬寵物模式與遠端控制"
    ],
    "cons": [
      "雙側進風需留空，濾網應按使用環境提早更換",
      "遠端與排程功能需使用 App",
      "強檔原廠噪音 50 dB，宜與靜音檔風量一同比較"
    ],
    "bestFor": "重視寵物異味與毛絮、需要中小坪數清淨及智慧控制的家庭。",
    "recommendation": "適合可留雙側進風空間、偏好遠端排程及寵物模式的使用者。請按台灣適用面積與耗材價格比較。",
    "releaseDate": "2026-10-01",
    "historicalLow": {
      "status": "found",
      "amount": 14900,
      "currency": "TWD",
      "converted": 14900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1293632036&cgp=14900",
      "sourceTitle": "LBJ 比價撿便宜歷史價格：momo SHARP FP-S72T-B 16坪 Purefit 清淨機",
      "evidenceSnippet": "LBJ 品號 1293632036 對應 momo 單機品號 15795994。曲線列 2026-10-12、10-22 為 16,900 元，2026-10-28 為 14,900 元，11-12 再見 14,900 元。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-12",
      "note": "採台灣 momo 同一品號 FP-S72T-B 單機歷史曲線，最低可驗證觀測點為 2026-10-28 新台幣 14,900 元。依完整型號與 B 色碼比對，顏色以台灣夏普命名為準。排除預購集資贈品方案、其他色碼、濾網及個人優惠。"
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
          "query": "site:mobile01.com \"FP-S72T-B\"",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22FP-S72T-B%22"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"FP-S72T-B\"",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22FP-S72T-B%22"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"FP-S72T-B\"",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22FP-S72T-B%22"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"FP-S72T-B\"",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22FP-S72T-B%22"
        }
      ]
    },
    "score": 84,
    "voltage": "110V／60Hz 台灣公司貨",
    "warranty": "台灣夏普空氣清淨機整機保固 1 年。符合原廠延保資格並完成產品登錄，馬達保固可延至 5 年，請保留保證書與購買憑證。",
    "tags": [
      "寵物模式",
      "雙側進風",
      "Wi-Fi",
      "台灣公司貨"
    ]
  },
{
  "id": "purifier-lg-as301gw10",
  "category": "purifier",
  "brand": "LG",
  "model": "AS301GW10",
  "name": "PuriCare AeroMini 8 坪空氣清淨機（極淨白）",
  "rank": 31,
  "budget": "value",
  "specs": [
    "清淨能力：CASR 3.50 CMM，原廠建議適用 8 坪",
    "濾網：Aero Series H 濾網 1 顆，H13 等級",
    "感測：PM1.0 粉塵感應器、四色燈號，LG ThinQ 可查看 PM1.0、PM2.5 和 PM10 濃度",
    "噪音：低速 26 dB、高速 48 dB",
    "尺寸：寬 25 x 高 36 x 深 25 cm",
    "重量：2.8 kg",
    "供電：100–240V／50–60Hz，輸入功率 25W，能源效率第 1 級"
  ],
  "description": "約 8 坪的臥室想放小型清淨機，這台寬深各 25 公分，配有 H13 濾網。機身用四色燈號顯示空氣品質，想看詳細粉塵濃度可打開 LG ThinQ。",
  "descriptionSources": ["https://www.lg.com/tw/air-care/air-purifiers/as301gw10/"],
  "pros": [
    "機身重 2.8 公斤，方便在書房與臥室間搬動",
    "低速運轉 26 dB，可用睡眠模式和濾網更換提醒"
  ],
  "cons": [
    "高速噪音升至 48 dB，大客廳宜另比較更高風量的機種",
    "提帶、桌板和置物架需另購，日後還有濾網費用"
  ],
  "bestFor": "臥室或書房在 8 坪以內，擺放空間有限，希望透過手機查看粉塵濃度的人。",
  "recommendation": "睡前可先開高風速，休息時再調低。若常開門連通客廳，建議按實際連通面積重新估算所需風量。",
  "score": 83,
  "voltage": "LG 台灣規格列電源供應器 100–240V／50–60Hz，涵蓋台灣 110V／60Hz。",
  "warranty": "LG 台灣空氣清淨機全機保固 2 年。新品規格資料列本款馬達 2 年，與官網一般變頻馬達條款不同，延長保固請向 LG 確認。濾網為耗材。",
  "tags": [
    "小空間",
    "臥室",
    "LG ThinQ",
    "H13 濾網"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 4990,
    "converted": 4990,
    "basis": "retailer_current",
    "confidence": "2026-12-15 核對 LG 台灣官方商城及 LINE 購物同款報價",
    "note": "採極淨白單機公開售價，未扣 LINE POINTS 或會員優惠。"
  },
  "installation": {
    "status": "not_stated",
    "note": "獨立擺放，商城未列到府安裝。請預留進出風空間，選購配件另計。"
  },
  "image": "https://shopping.line-scdn.net/0hHLfsEeLPF2NbCgs02wtoNANXCxIzfE50JDINQSxPVwEtOxVKDhxbeiF9DCw9bxdmOzZcejZhAjIQexZKPwdZZBhqFQYTOxlmEhMFehd-TTh1eFBdZD4efiJQQS8G",
  "buyUrl": "https://www.lg.com/tw/air-care/air-purifiers/as301gw10/",
  "buyLabel": "LG 台灣官方商城｜極淨白",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 4990,
    "currency": "TWD",
    "converted": 4990,
    "sourceUrl": "https://buy.line.me/product/436/AS301GW10.ATT.EATT.TW.C",
    "sourceTitle": "LINE 購物｜LG 官方線上商城 AS301GW10 極淨白價格趨勢",
    "evidenceSnippet": "LG 官方線上商城的 AS301GW10 單機價格圖標示歷史低價 4,990 元。6 月 18 日與 12 月 15 日兩端的價格均為 4,990 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-15",
    "note": "限 LINE 購物可查的台灣官方商城極淨白單機紀錄，未扣點數回饋。白綠雙入組與替換濾網價格另計。"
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
        "query": "site:mobile01.com \"AS301GW10\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AS301GW10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AS301GW10\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AS301GW10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AS301GW10\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AS301GW10%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AS301GW10\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AS301GW10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      }
    ]
  }
},
{
  "id": "purifier-philips-ac2220-80",
  "brand": "Philips",
  "category": "purifier",
  "model": "AC2220/80",
  "name": "PureProtect Quiet 2200 抗敏奈 Plus+ 空氣清淨機",
  "rank": 32,
  "budget": "mid",
  "score": 85,
  "releaseDate": "2026-04",
  "voltage": "Philips 台灣技術規格列 100–240V，未明列頻率，請以台灣版銘牌為準。",
  "warranty": "台灣飛利浦家電與 PChome 均列兩年保固，請保留購買憑證，濾網另計。",
  "installation": {
    "status": "not_stated",
    "note": "通路提供宅配，未列到府設定。請預留進出風及拆換濾網的空間。"
  },
  "specs": [
    "微粒 CADR：420 m³/h，依 GB/T 18801-2022 測試",
    "濾網：前置濾網、HEPA 與活性碳，替換耗材 FY2200/30",
    "睡眠模式最低 13 dB(A)，原廠以距離 1.5 公尺的聲壓表示",
    "PM2.5 感測、自動模式、夜燈、兒童安全鎖及 Air+ App 排程",
    "淨重 4.1 kg，原廠建議濾網最長使用三年，實際視空氣品質與使用時間而定"
  ],
  "description": "睡覺怕吵又需要一點燈光，這台清淨機有夜燈，睡眠模式下距離 1.5 公尺測得最低約 13 分貝。還能透過 Air+ App 設定每天的運轉時間。",
  "descriptionSources": [
    "https://www.philips.com.tw/c-p/AC2220_80/cobra-pureprotect-quiet-2200-series"
  ],
  "pros": [
    "支援手機排程，日常可依 PM2.5 數值自動調整風量",
    "機身重 4.1 公斤，臥室與書房之間移動較方便"
  ],
  "cons": [
    "睡眠模式的最低音量與最大潔淨空氣量分屬不同檔位",
    "台灣產品頁與官方商店的最大功率分別列 28W、46W，估算耗電前請核對機身銘牌"
  ],
  "bestFor": "想在臥室或書房設定運轉時段，重視低速運轉聲和濾網更換頻率的家庭。",
  "recommendation": "先按房間體積和預期換氣次數選風量。對光源敏感時，建議在購買前確認睡眠模式下的指示燈與夜燈能否分別關閉。",
  "tags": [
    "CADR 420",
    "睡眠模式",
    "HEPA",
    "Air+",
    "FY2200/30"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 9441,
    "converted": 9441,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome AC2220/80 品號公開折扣價 NT$9,441。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMAUFVA900JSCPQ/000001_1797388260.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAUFV-A900JSCPQ",
  "buyLabel": "PChome 24h購物",
  "historicalLow": {
    "status": "found",
    "amount": 8901,
    "currency": "TWD",
    "converted": 8901,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAUFV-A900JSCPQ",
    "sourceTitle": "Lowcast｜PChome DMAUFV-A900JSCPQ 飛利浦 AC2220/80 抗敏奈 Plus+",
    "evidenceSnippet": "台灣 PChome 同一單機的 90 天價格紀錄顯示，2026 年 12 月 13 日為 8,901 元，前一天是 9,121 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-23",
    "note": "同型號 momo 與 PChome 均有 8,901 元的公開價格紀錄。贈品、個人折價券與刷卡回饋不折入。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-23",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AC2220/80\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AC2220%2F80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AC2220/80\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AC2220%2F80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AC2220/80\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AC2220%2F80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AC2220/80\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AC2220%2F80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AC2220/80\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22AC2220%2F80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AC2220/80\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22AC2220%2F80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AC2220/80\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22AC2220%2F80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AC2220/80\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22AC2220%2F80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMAUFV-A900JSCPQ",
    "value": 4.9,
    "count": 16,
    "checkedAt": "2026-12-26"
  }
},
{
  "id": "purifier-panasonic-f-p75mh",
  "brand": "Panasonic",
  "category": "purifier",
  "model": "F-P75MH",
  "name": "nanoe X 空氣清淨機（基準 15 坪，寵物模式）",
  "rank": 33,
  "budget": "mid",
  "score": 84,
  "releaseDate": "找不到",
  "voltage": "台灣原廠說明書列 AC 110V／60Hz。",
  "warranty": "PChome 台灣商品頁列一年保固，範圍依原廠保證書，換濾網費用另計。",
  "installation": {
    "status": "not_stated",
    "note": "商品頁提供宅配，未列到府安裝。請預留側面進風與拆換圓筒濾網所需空間。"
  },
  "specs": [
    "台灣原廠列基準 15 坪，適用範圍 9 至 19 坪",
    "複合式圓筒濾網，含 HEPA 與活性碳，替換型號 F-ZMVS90W",
    "寵物模式、nanoe X、甲醛及 PM2.5 偵測顯示、異味燈號",
    "尺寸：寬 31.5 x 深 31.5 x 高 70 cm",
    "重量：約 9.2 kg"
  ],
  "description": "約 15 坪的客廳有貓狗一起生活，可以開啟寵物模式。這款圓筒濾網結合 HEPA 和活性碳，能在面板查看甲醛、PM2.5 數值和異味燈號。",
  "descriptionSources": [
    "https://24h.pchome.com.tw/prod/DMAU05-A900H3O9Q"
  ],
  "pros": [
    "甲醛與 PM2.5 均有偵測顯示",
    "可針對寵物活動時段開啟寵物模式"
  ],
  "cons": [
    "機身高 70 公分、重約 9.2 公斤，搬上樓前要考量重量",
    "有一位買家回報臥室使用時出現異音，經服務站換機後已解決"
  ],
  "bestFor": "客廳約 15 坪、飼養寵物，且希望直接從機身查看空氣狀況的家庭。",
  "recommendation": "臥室使用可先試聽低速風聲。比價時確認型號是 F-P75MH，並把 F-ZMVS90W 的更換費用納入預算，避免混入尾碼多一個 C 的版本。",
  "tags": [
    "寵物模式",
    "nanoe X",
    "PM2.5 偵測",
    "15 坪",
    "F-ZMVS90W"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 13900,
    "converted": 13900,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome F-P75MH 品號公開折扣價 NT$13,900。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DCBE35A900H9M73/000001_1797473646.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAU05-A900H3O9Q",
  "buyLabel": "PChome 24h購物",
  "historicalLow": {
    "status": "found",
    "amount": 11871,
    "currency": "TWD",
    "converted": 11871,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU05-A900HBLUN",
    "sourceTitle": "Lowcast｜PChome DMAU05-A900HBLUN Panasonic 國際牌 F-P75MH 空氣清淨機",
    "evidenceSnippet": "PChome 同型號另一新品賣場的 91 天紀錄顯示，2026 年 12 月 3 日為 11,871 元，前後日均為 13,490 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-23",
    "note": "採相同 F-P75MH 單機另一賣場的公開價格歷史。排除 F-P75MHC 與濾網商品，未採點數或信用卡回饋。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-23",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"F-P75MH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22F-P75MH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"F-P75MH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22F-P75MH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"F-P75MH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22F-P75MH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"F-P75MH\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22F-P75MH%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"F-P75MH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22F-P75MH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"F-P75MH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22F-P75MH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"F-P75MH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22F-P75MH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"F-P75MH\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22F-P75MH%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU05-A900H3O9Q",
    "value": 5,
    "count": 48,
    "checkedAt": "2026-12-28"
  }
},
{
  "id": "purifier-dyson-bp10",
  "brand": "Dyson",
  "category": "purifier",
  "model": "BP10",
  "name": "HushJet Big+Quiet 航空噴射空氣清淨機（星曜紫）",
  "rank": 34,
  "score": 86,
  "budget": "premium",
  "specs": [
    "懸浮微粒 CADR 1,200 m³/h，第 10 段水平射流，依 GB/T 18801-2022 測試",
    "底座直徑 37 cm，高 97.3 cm，淨重 14.1 kg",
    "最大風量 334 L/s，電源線 1.8 m",
    "靜電、甲醛與活性碳三合一濾網，支援 UV 與負離子",
    "LCD 顯示 PM2.5、PM10、甲醛、二氧化碳等感測數據"
  ],
  "description": "大客廳想加快過濾微粒，這台星曜紫清淨機在第 10 段水平送風時，微粒潔淨空氣輸出率達每小時 1,200 立方公尺。螢幕還能查看甲醛和二氧化碳數值。",
  "descriptionSources": ["https://shop.dyson.tw/fans-and-heaters/purifiers/dyson-hushjet-big-quiet-cool-pure-ioniser-uv-steel-violet-deep-bronze-485155-01"],
  "pros": [
    "高速時潔淨空氣輸出量高",
    "能在機身查看二氧化碳讀數"
  ],
  "cons": [
    "機身近一公尺高，移動前要考量 14.1 kg 重量",
    "三合一濾網的更換成本較高"
  ],
  "bestFor": "空間相通、希望加快空氣循環的大客廳。",
  "recommendation": "先量好底座與出風路徑。數個隔間宜分房配置，不能用單一最大風量推估每間房的效果。",
  "tags": [
    "大空間",
    "二氧化碳感測",
    "三合一濾網"
  ],
  "releaseDate": "2026-12-16",
  "voltage": "台灣版 110V，myfone 列明相同料號，頻率請以機身銘牌為準。",
  "warranty": "台灣公司貨保固兩年，保留購買憑證，耗材與加購延保另計。",
  "installation": {
    "status": "not_stated",
    "note": "未列到府安裝。預留進風與出風空間，偏遠地區配送先洽商城。"
  },
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 33900,
    "converted": 33900,
    "confidence": "2026-12-24 核對台灣單機售價與可購狀態",
    "basis": "retailer_current",
    "note": "Dyson 台灣官網標準單機，內附一組三合一濾網。未計入舊換新、延長保固、雙機組或額外濾網方案。"
  },
  "image": "https://dysonshop.blob.core.windows.net/products/dyson-hushjet-big-quiet-cool-pure-ioniser-uv-steel-violet-deep-bronze/hero-1797385505-480x480.jpg",
  "buyUrl": "https://shop.dyson.tw/fans-and-heaters/purifiers/dyson-hushjet-big-quiet-cool-pure-ioniser-uv-steel-violet-deep-bronze-485155-01",
  "buyLabel": "Dyson 台灣官方商城",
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
    "checkedAt": "2026-12-24",
    "note": "Lowcast 的星曜紫單機刊登含額外濾網，另有搭配 HJ10 的雙機組。飛比有即時賣價，未查到相同標準配備的可靠歷史價格。"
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
        "query": "site:mobile01.com Dyson \"BP10\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20Dyson%20%22BP10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com Dyson \"BP10\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20Dyson%20%22BP10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Dyson \"BP10\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20Dyson%20%22BP10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Dyson \"BP10\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20Dyson%20%22BP10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Dyson \"BP10\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20Dyson%20%22BP10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Dyson \"BP10\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20Dyson%20%22BP10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com Dyson \"BP10\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20Dyson%20%22BP10%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com Dyson \"BP10\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20Dyson%20%22BP10%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "purifier-dyson-mp01",
  "brand": "Dyson",
  "category": "purifier",
  "model": "MP01",
  "name": "HushJet 航空噴射空氣清淨機（晨曦粉）",
  "rank": 35,
  "score": 87,
  "budget": "premium",
  "specs": [
    "懸浮微粒 CADR 700 m³/h，第 10 段水平射流，依 GB/T 18801-2022 測試",
    "底座直徑 30 cm，高 76.2 cm，淨重 10 kg",
    "最大風量 190 L/s，電源線 1.8 m",
    "靜電、甲醛與活性碳三合一濾網，支援 UV 與負離子",
    "LCD 顯示 PM2.5、PM10、甲醛、溫度與濕度等資訊"
  ],
  "description": "想在家裡同時掌握空氣品質和溫濕度，晨曦粉這款的螢幕能顯示 PM2.5、甲醛和溫濕度。底座直徑 30 公分，機內配有三合一濾網。",
  "descriptionSources": ["https://shop.dyson.tw/fans-and-heaters/purifiers/dyson-hushjet-cool-pure-ioniser-uv-stone-pink-satin-copper-653895-01"],
  "pros": [
    "底座較省空間",
    "機身可直接查看細懸浮微粒和溫濕度"
  ],
  "cons": [
    "高速潔淨空氣輸出量低於 BP10",
    "重 10 kg，跨樓層移動仍費力"
  ],
  "bestFor": "以單一客廳或開放式工作室為主、希望減少占地的使用者。",
  "recommendation": "先核對 653895-01 晨曦粉與標準濾網配置。若長時間使用低風速，選購時要為清淨能力預留餘裕。",
  "tags": [
    "客廳",
    "定向送風",
    "三合一濾網"
  ],
  "releaseDate": "2026-12-16",
  "voltage": "台灣版 110V，myfone 列明相同料號，頻率請以機身銘牌為準。",
  "warranty": "台灣公司貨保固兩年，保留購買憑證，耗材與加購延保另計。",
  "installation": {
    "status": "not_stated",
    "note": "未列到府安裝。預留進風與出風空間，偏遠地區配送先洽商城。"
  },
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 22900,
    "converted": 22900,
    "confidence": "2026-12-24 核對台灣單機售價與可購狀態",
    "basis": "retailer_current",
    "note": "Dyson 台灣官網標準單機，內附一組三合一濾網。未計入舊換新、延長保固、雙機組或額外濾網方案。"
  },
  "image": "https://dysonshop.blob.core.windows.net/products/dyson-hushjet-cool-pure-ioniser-uv-stone-pink-satin-copper/hero-1797385422-480x480.jpg",
  "buyUrl": "https://shop.dyson.tw/fans-and-heaters/purifiers/dyson-hushjet-cool-pure-ioniser-uv-stone-pink-satin-copper-653895-01",
  "buyLabel": "Dyson 台灣官方商城",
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
    "checkedAt": "2026-12-24",
    "note": "Lowcast 晨曦粉頁為雙濾網方案，另有星曜紫或搭配 HJ10 的組合。飛比即時報價未附相同晨曦粉標準版的歷史紀錄。"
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
        "query": "site:mobile01.com Dyson \"MP01\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20Dyson%20%22MP01%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com Dyson \"MP01\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20Dyson%20%22MP01%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Dyson \"MP01\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20Dyson%20%22MP01%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Dyson \"MP01\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20Dyson%20%22MP01%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Dyson \"MP01\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20Dyson%20%22MP01%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Dyson \"MP01\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20Dyson%20%22MP01%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com Dyson \"MP01\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20Dyson%20%22MP01%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com Dyson \"MP01\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20Dyson%20%22MP01%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "purifier-lg-as601lsg0",
  "category": "purifier",
  "brand": "LG",
  "model": "AS601LSG0",
  "name": "PuriCare WallFit 邊淨機（象牙白，單風扇）",
  "rank": 36,
  "budget": "premium",
  "score": 84,
  "specs": [
    "單風扇，上下雙向送風，CASR 7.40 m³/min",
    "Aero Series V 濾網 1 顆，H13，附前置濾網",
    "輸入功率 37 W，噪音 23–49 dB",
    "PM1.0 與異味感測，支援 ThinQ、濾網壽命監測及兒童安全鎖",
    "尺寸：寬 56 × 高 54 × 深 18 cm，淨重 9.5 kg"
  ],
  "description": "沙發旁的走道不寬，這款單風扇邊淨機深度只有 18 公分，能上下雙向送風。原廠建議約 16 坪，使用一顆 H13 濾網，可透過手機查看濾網壽命。",
  "descriptionSources": ["https://www.lg.com/tw/air-care/air-purifiers/as601lsg0/"],
  "pros": [
    "只需要 56 公分機身寬度",
    "能透過手機查看濾網使用狀態"
  ],
  "cons": [
    "單風扇版的潔淨空氣輸出量較低",
    "上下送風處要避開窗簾與層板"
  ],
  "bestFor": "走道較窄、需要省下機身前後空間的房間。",
  "recommendation": "先確認擺放處可保留上下送風空間，依實際房間大小與常用風速選擇。",
  "tags": [
    "薄型",
    "單風扇",
    "ThinQ"
  ],
  "voltage": "台灣版 110V／60Hz。",
  "warranty": "LG 台灣家用空氣清淨機全機保固 2 年，變頻馬達 10 年。耗材及非家用條件另計。",
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "自行擺放並依說明書裝妥濾網，未標示到府安裝或額外施工費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 15900,
    "converted": 15900,
    "basis": "retailer_current",
    "confidence": "2026-12-25 LG 台灣官方商城同型號公開報價與庫存標示",
    "note": "LG 台灣官方商城單機價，依商品頁公開報價與庫存欄位記錄。部分瀏覽器存取受限，結帳前請確認供貨，未扣會員折價與回饋。"
  },
  "image": "https://shopping.line-scdn.net/0hdD7svECkO2sKCidupY5EPFJXJxpifGJ8dTIhSX1Pewl8OzlCNBx3c1l9OglCTjRuQDZ2Xk1hLjpBezpCbgd1bElqOQ5COzVuQAc2ZkZ5LCVCWn1BfRwydnNQbSdX",
  "buyUrl": "https://www.lg.com/tw/air-care/air-purifiers/as601lsg0/",
  "buyLabel": "LG 台灣官方商城",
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
    "checkedAt": "2026-12-25",
    "note": "飛比列出現行報價，Lowcast 無此型號可核實的歷史序列，未以官網劃線價或募資優惠推算。"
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
        "query": "site:mobile01.com \"AS601LSG0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AS601LSG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AS601LSG0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AS601LSG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AS601LSG0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AS601LSG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AS601LSG0\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AS601LSG0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AS601LSG0\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22AS601LSG0%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AS601LSG0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22AS601LSG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AS601LSG0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22AS601LSG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AS601LSG0\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22AS601LSG0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "purifier-lg-as101lsg0",
  "category": "purifier",
  "brand": "LG",
  "model": "AS101LSG0",
  "name": "PuriCare WallFit 邊淨機（象牙白，雙風扇）",
  "rank": 37,
  "budget": "premium",
  "score": 85,
  "specs": [
    "雙風扇，上下雙向送風，CASR 12.80 m³/min",
    "Aero Series V 濾網 2 顆，H13，附前置濾網",
    "輸入功率 85 W，噪音 25–53 dB",
    "PM1.0 與異味感測，支援 ThinQ、濾網壽命監測及兒童安全鎖",
    "尺寸：寬 101.1 × 高 54 × 深 18 cm，淨重 17.1 kg"
  ],
  "description": "大客廳想靠牆放清淨機，這台雙風扇款深 18 公分，橫向要留出超過一公尺的空間。原廠建議約 37 坪，使用兩顆 H13 濾網，能感應粉塵和異味。",
  "descriptionSources": ["https://www.lg.com/tw/air-care/air-purifiers/as101lsg0/"],
  "pros": [
    "潔淨空氣輸出量高於單風扇版",
    "機身淺，減少占用走道空間"
  ],
  "cons": [
    "兩顆主濾網增加更換開銷",
    "淨重 17.1 公斤，跨房移動不便"
  ],
  "bestFor": "有足夠牆面，希望兼顧通道寬度與風量的家庭。",
  "recommendation": "量好踢腳板、插座和兩側空間，再比較兩顆濾網的更換成本。隔間較多時需分區評估。",
  "tags": [
    "薄型",
    "雙風扇",
    "雙濾網"
  ],
  "voltage": "台灣版 110V／60Hz。",
  "warranty": "LG 台灣家用空氣清淨機全機保固 2 年，變頻馬達 10 年。耗材及非家用條件另計。",
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "自行擺放並依說明書裝妥濾網，未標示到府安裝或額外施工費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 19900,
    "converted": 19900,
    "basis": "retailer_current",
    "confidence": "2026-12-25 LG 台灣官方商城同型號公開報價與庫存標示",
    "note": "LG 台灣官方商城單機價，依商品頁公開報價與庫存欄位記錄。部分瀏覽器存取受限，結帳前請確認供貨，未扣會員折價與回饋。"
  },
  "image": "https://shopping.line-scdn.net/0heYiIHPcROnZUMCZ70rVFIQxtJgc8RmNhKwggVCN1ehQiAThcDip2QxdmZDl6CXlLHS0pQClbLycfQTtfMD10cRdQOBMcATRzHg81bgdHZBYiYHxfawQzay1qbDoJ",
  "buyUrl": "https://www.lg.com/tw/air-care/air-purifiers/as101lsg0/",
  "buyLabel": "LG 台灣官方商城",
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
    "checkedAt": "2026-12-25",
    "note": "飛比列出現行報價，Lowcast 無此型號可核實的歷史序列，未以官網劃線價或募資優惠推算。"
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
        "query": "site:mobile01.com \"AS101LSG0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AS101LSG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AS101LSG0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AS101LSG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AS101LSG0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AS101LSG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AS101LSG0\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AS101LSG0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AS101LSG0\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22AS101LSG0%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AS101LSG0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22AS101LSG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AS101LSG0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22AS101LSG0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AS101LSG0\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22AS101LSG0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "purifier-sharp-fp-s70t-w",
  "category": "purifier",
  "brand": "SHARP",
  "model": "FP-S70T-W",
  "name": "Purefit middle 清淨方雙向速淨空氣美學機（奶油白）",
  "rank": 38,
  "budget": "mid",
  "score": 83,
  "specs": [
    "雙側進氣，強／中／靜音風量 420／306／60 m³/h",
    "強／中／靜音額定功率 36／23.5／4 W",
    "nanoHD Plus 集塵濾網 FZ-S80H2E，活性碳濾網 FZ-D40D2E",
    "可定時開關機，附兒童安全鎖及濾網清潔提醒",
    "尺寸：寬 28.5 × 深 28.5 × 高 52.5 cm，重量約 7.2 kg"
  ],
  "description": "臥室想貼牆擺清淨機，這款奶油白機身從兩側進氣，可預約開關機。睡前能開靜音模式，家裡有小孩也能鎖住按鍵，避免誤觸。",
  "descriptionSources": ["https://www.tw.sharp/products/fp-s70t?v=1923"],
  "pros": [
    "機身底部寬深各 28.5 公分",
    "原廠列明集塵與活性碳濾網型號"
  ],
  "cons": [
    "兩側都要保留進氣空間",
    "沒有 FP-S72T 的寵物模式",
    "指定通路販售，供貨與實價需另查"
  ],
  "bestFor": "想用實體按鍵控制、無須遠端寵物模式的家庭。",
  "recommendation": "確認兩側不會被沙發或櫃子擋住，並向指定通路詢問整機及兩側濾網的價格。",
  "tags": [
    "雙向進氣",
    "木紋",
    "指定通路"
  ],
  "voltage": "台灣版 110V／60Hz。",
  "warranty": "台灣夏普家用空氣清淨機整機保固 1 年，馬達 5 年，須保留保證書與購買憑證。",
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "自行擺放並依說明書裝妥濾網，未標示到府安裝或額外施工費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 14900,
    "converted": 14900,
    "basis": "official_suggested",
    "confidence": "2026-12-25 台灣原廠官方建議售價",
    "note": "台灣夏普上市公告的官方建議售價，限指定通路，尚未核實現貨或實際售價。"
  },
  "image": "https://tw.sharp/sites/default/files/styles/resize_640x640/public/2026-11/FP-S70T-W.png?itok=lb5sgBVb",
  "buyUrl": "https://tw.sharp/news/2026-12-01",
  "buyLabel": "查看官方資料",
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
    "checkedAt": "2026-12-25",
    "note": "Lowcast 未見同款價格走勢，飛比所列是替換濾網。原廠建議售價不作史低。"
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
        "query": "site:mobile01.com \"FP-S70T-W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22FP-S70T-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"FP-S70T-W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22FP-S70T-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"FP-S70T-W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22FP-S70T-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"FP-S70T-W\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22FP-S70T-W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"FP-S70T-W\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22FP-S70T-W%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"FP-S70T-W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22FP-S70T-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"FP-S70T-W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22FP-S70T-W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"FP-S70T-W\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22FP-S70T-W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "purifier-sharp-fu-s42t-l",
  "category": "purifier",
  "brand": "SHARP",
  "model": "FU-S42T-L",
  "name": "Purefit mini 智慧迷你方空氣清淨機（小岩灰）",
  "rank": 39,
  "budget": "mid",
  "score": 82,
  "specs": [
    "雙向進氣，CASR 3.95 m³/min，原廠標示約 9 坪",
    "強風 240 m³/h、46 dB、22.2 W；靜音風量 48 m³/h",
    "FZ-S40S2E 集塵脫臭二合一濾網 2 件，標示使用壽命 2 年",
    "Wi-Fi、App 定時，偵測灰塵、異味、PM2.5、溫度與濕度",
    "尺寸：寬 23.5 × 深 23.5 × 高 37.2 cm，約 3.9 kg"
  ],
  "description": "約 9 坪的套房空間有限，這台小岩灰迷你方寬深各 23.5 公分。能偵測 PM2.5、異味和室內溫濕度，還能用手機安排定時開關機。",
  "descriptionSources": [
    "https://tw.sharp/products/fu-s42t"
  ],
  "pros": [
    "小型機身便於跨房移動",
    "可在 App 設定開關機時間並查看環境數據"
  ],
  "cons": [
    "靜音時的風量只有強風的五分之一",
    "更換時須備妥兩件濾網，壽命受環境影響"
  ],
  "bestFor": "希望床邊保留走道、又要 Wi-Fi 排程的小房間。",
  "recommendation": "先確認兩側不會被床單或書櫃擋住。若在開放式客餐廳使用，建議先按實際空間評估所需風量。",
  "tags": [
    "小房間",
    "雙向進氣",
    "Wi-Fi",
    "雙濾網"
  ],
  "voltage": "原廠電源供應器 AC 100–240V／50–60Hz，台灣說明書指定使用 AC 110V 插座。",
  "warranty": "台灣夏普家用空氣清淨機整機保固 1 年，馬達 5 年。濾網另依耗材條款。",
  "channel": "tw",
  "releaseDate": "2024-10-21",
  "installation": {
    "status": "not_stated",
    "note": "自行擺放並依說明書裝妥濾網，未標示到府安裝或額外施工費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 6666,
    "converted": 6666,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome FU-S42T-L 品號公開折扣價 NT$6,666。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMAU6TA900J2FZE/000001_1760580908.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAU6T-A900J2FZE",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 6111,
    "currency": "TWD",
    "converted": 6111,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU6T-A900J2FZE",
    "sourceTitle": "Lowcast 比價趨勢｜PChome SHARP FU-S42T-L（DMAU6T-A900J2FZE）",
    "evidenceSnippet": "PChome DMAU6T-A900J2FZE 同款 FU-S42T-L 於 2026 年的記錄顯示 11/11 $6,111。11 月 12 日回到 NT$6,666，12 月 14 日起為 NT$6,990。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-26",
    "note": "僅採同一新品賣場的公開價格走勢，未另扣會員、點數、刷卡或贈品價值。已核對目前庫存，無法另證歷史低點當日的庫存。未涵蓋所有通路及上市以來的完整期間。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-26",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"FU-S42T-L\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22FU-S42T-L%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"FU-S42T-L\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22FU-S42T-L%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"FU-S42T-L\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22FU-S42T-L%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"FU-S42T-L\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22FU-S42T-L%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"FU-S42T-L\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22FU-S42T-L%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"FU-S42T-L\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22FU-S42T-L%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"FU-S42T-L\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22FU-S42T-L%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"FU-S42T-L\" ",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22FU-S42T-L%22%20"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU6T-A900J2FZE",
    "value": 5,
    "count": 44,
    "checkedAt": "2026-12-27"
  }
},
{
  "id": "purifier-panasonic-f-p90mh",
  "category": "purifier",
  "brand": "Panasonic",
  "model": "F-P90MH",
  "name": "nanoe X 18 坪寵物模式空氣清淨機（石墨黑）",
  "rank": 40,
  "budget": "premium",
  "score": 84,
  "specs": [
    "原廠基準 18 坪，適用範圍 11 至 22 坪",
    "複合式圓筒濾網，HEPA 與活性碳濾網型號 F-ZMVS90W",
    "寵物模式，外層濾網可拆洗",
    "甲醛與 PM2.5 偵測顯示，支援手機連線控制",
    "尺寸：高 70 × 寬 31.5 × 深 31.5 cm，約 9.9 kg"
  ],
  "description": "家裡的貓狗常掉毛，這台石墨黑清淨機能開寵物模式，外層濾網可以拆洗。原廠以 18 坪為基準，面板能顯示甲醛和 PM2.5 數值。",
  "descriptionSources": [
    "https://24h.pchome.com.tw/prod/DMAU05-A900H3OAE"
  ],
  "pros": [
    "圓筒濾網搭配可清潔外層",
    "面板顯示偵測資訊，手機也能查看運轉狀態"
  ],
  "cons": [
    "強風時風聲較明顯",
    "高約 70 公分，側邊需留進氣空間",
    "賣場有個別買家認為自動偵測不夠靈敏"
  ],
  "bestFor": "家有寵物、希望在客廳使用並願意定期清理前置濾網的家庭。",
  "recommendation": "購前比較同系列 F-P75MH 的適用空間與濾網費用。若家中有大量落地毛髮，仍須搭配日常吸塵。",
  "tags": [
    "寵物模式",
    "圓筒濾網",
    "手機控制"
  ],
  "voltage": "台灣版 AC 110V／60Hz。",
  "warranty": "PChome 國際牌公司貨賣場標示保固 1 年，耗材依原廠條款。",
  "channel": "tw",
  "releaseDate": "2024-01",
  "installation": {
    "status": "not_stated",
    "note": "自行擺放並依說明書裝妥濾網，未標示到府安裝或額外施工費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 14550,
    "converted": 14550,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome F-P90MH 品號公開折扣價 NT$14,550。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMAU05A900H3OAE/000001_1788243969.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAU05-A900H3OAE",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 13911,
    "currency": "TWD",
    "converted": 13911,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU05-A900H3OAE",
    "sourceTitle": "Lowcast 比價趨勢｜PChome Panasonic F-P90MH（DMAU05-A900H3OAE）",
    "evidenceSnippet": "PChome DMAU05-A900H3OAE 同款 F-P90MH 於 2026 年的記錄顯示 11/6～11/15 $13,911。11 月 16 日回到 NT$18,900，12 月 15 日起為 NT$14,512。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-26",
    "note": "僅採同一新品賣場的公開價格走勢，未另扣會員、點數、刷卡或贈品價值。已核對目前庫存，無法另證歷史低點當日的庫存。未涵蓋所有通路及上市以來的完整期間。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-26",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"F-P90MH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22F-P90MH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"F-P90MH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22F-P90MH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"F-P90MH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22F-P90MH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"F-P90MH\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22F-P90MH%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"F-P90MH\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22F-P90MH%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"F-P90MH\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22F-P90MH%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"F-P90MH\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22F-P90MH%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"F-P90MH\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22F-P90MH%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU05-A900H3OAE",
    "value": 4.9,
    "count": 129,
    "checkedAt": "2026-12-27"
  }
},
{
  "id": "purifier-acerpure-ap535-30w",
  "category": "purifier",
  "brand": "Acerpure",
  "model": "AP535-30W",
  "name": "PRO P5 毛管家智慧寵物空氣清淨機（棉花白）",
  "rank": 41,
  "budget": "mid",
  "score": 81,
  "specs": [
    "潔淨空氣輸出率（CADR）226 m³/h，原廠建議 6–12 坪",
    "APF571 三合一濾網，含寵物前置濾網、HEPA 主濾網與活性碳",
    "濾網標示壽命 3,000 小時，另有 UVC 與 PINOKI 離子功能",
    "VOC 氣體感測，支援 Acerpure HOME、AI 及睡眠模式",
    "三段風速，運轉音量 26–53 dB，額定 40 W",
    "尺寸：寬 25 × 深 25 × 高 38 cm，淨重 2.6 kg"
  ],
  "description": "在 6 到 12 坪的房間跟寵物一起住，這款毛管家用寵物前置濾網、HEPA 和活性碳處理浮毛與異味。睡前可以切換睡眠模式，濾網型號是 APF571。",
  "descriptionSources": [
    "https://store.acerpure.com.tw/products/acerpure-pro-p5-ap535"
  ],
  "pros": [
    "機身輕巧，方便換房使用",
    "前置濾網可先攔住浮毛，減少主濾網積毛"
  ],
  "cons": [
    "官規只列 VOC 感測器，未列懸浮微粒雷射感測器",
    "同系列 MAX 的 APF581 濾網無法共用"
  ],
  "bestFor": "養貓狗、希望在臥室或書房減少浮毛和異味的家庭。",
  "recommendation": "通路標示 5–9 坪，原廠建議範圍較大。接近坪數上限時，先考慮房間通風、開門頻率與可接受的風量，再決定是否升級 MAX。",
  "tags": [
    "寵物前置濾網",
    "VOC 感測",
    "Wi-Fi",
    "CADR 226"
  ],
  "voltage": "原廠標示 AC 100–240V／50–60Hz，額定 40 W。",
  "warranty": "台灣 PChome 標示原廠保固 1 年，保固期內由原廠負責售後服務。濾網等耗材需另計。",
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "自行擺放並依說明書裝妥濾網，未標示到府安裝或額外施工費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 7350,
    "converted": 7350,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome AP535-30W 品號公開折扣價 NT$7,350。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMAU9GA900JZ33W/000001_1782106965.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAU9G-A900JZ33W",
  "buyLabel": "PChome 24h",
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
    "note": "AP535-30W 的 Lowcast 通路頁未提供歷史走勢，飛比和微風僅見當期報價，未採用募資優惠、預購或贈品折算。"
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
        "query": "site:mobile01.com \"AP535-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AP535-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AP535-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AP535-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AP535-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AP535-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AP535-30W\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AP535-30W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AP535-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22AP535-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AP535-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22AP535-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AP535-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22AP535-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AP535-30W\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22AP535-30W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "purifier-acerpure-ap755-30w",
  "category": "purifier",
  "brand": "Acerpure",
  "model": "AP755-30W",
  "name": "PRO P5 MAX 毛管家智慧寵物空氣清淨機（棉花白）",
  "rank": 42,
  "budget": "mid",
  "score": 84,
  "specs": [
    "潔淨空氣輸出率（CADR）370 m³/h，原廠建議 12–18 坪",
    "APF581 三合一濾網，含寵物前置濾網、HEPA 13 主濾網與活性碳",
    "濾網標示壽命 4,000 小時，另有 UVC 與 PINOKI 離子功能",
    "具 VOC 氣體與懸浮微粒雷射感測器，支援 Acerpure HOME",
    "AI 與睡眠模式、三段風速，運轉音量 29–54 dB，額定 57 W",
    "尺寸：寬 31 × 深 31 × 高 47 cm，淨重 4.5 kg"
  ],
  "description": "貓狗活動範圍涵蓋整個客餐廳，可考慮這款適用約 12 到 18 坪的毛管家 MAX。它能感測懸浮微粒和揮發性有機物，替換濾網要選 APF581。",
  "descriptionSources": [
    "https://store.acerpure.com.tw/products/acerpure-pro-p5-ap755"
  ],
  "pros": [
    "配有 HEPA 13 與寵物前置濾網",
    "可用 App 控制，並有兒童鎖與定時功能"
  ],
  "cons": [
    "比 P5 多占桌面或地面空間，額定功率也較高",
    "最高風速標示 54 dB，安靜環境需留意音量"
  ],
  "bestFor": "客廳有寵物活動，希望同時感測氣體與懸浮微粒的家庭。",
  "recommendation": "PChome 標示 10–14 坪，原廠建議 12–18 坪。開放式客餐廳可先按 CADR 比較，再核對 APF581 耗材預算與擺放空間。",
  "tags": [
    "寵物前置濾網",
    "HEPA 13",
    "雷射感測",
    "CADR 370"
  ],
  "voltage": "原廠標示 AC 100–240V／50–60Hz，額定 57 W。",
  "warranty": "台灣 PChome 標示原廠保固 1 年，保固期內由原廠負責售後服務。濾網等耗材需另計。",
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "自行擺放並依說明書裝妥濾網，未標示到府安裝或額外施工費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 9190,
    "converted": 9190,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome AP755-30W 品號公開折扣價 NT$9,190。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMAU9GA900JZPH7/000001_1778208627.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAU9G-A900JZPH7",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 8791,
    "currency": "TWD",
    "converted": 8791,
    "sourceUrl": "https://price.shhwa.cc/product/momo/15233590",
    "sourceTitle": "Lowcast 比價趨勢｜momo 15233590 Acerpure PRO P5 MAX AP755-30W",
    "evidenceSnippet": "momo 15233590 對應 AP755-30W。49 天公開價格紀錄中，2026 年 12 月 11 日為 9,190 元，12 月 15 日降至 8,791 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-27",
    "note": "採同型號 MAX 版的 momo 公開走勢，該筆曲線截至 2026 年 12 月 15 日。已確認目前可下單，無法另證低價日庫存。未扣會員折扣、點數、信用卡回饋或贈品價值。"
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
        "query": "site:mobile01.com \"AP755-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AP755-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AP755-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AP755-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AP755-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AP755-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AP755-30W\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AP755-30W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AP755-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22AP755-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AP755-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22AP755-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AP755-30W\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22AP755-30W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AP755-30W\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22AP755-30W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "purifier-coway-ap-0425c",
  "category": "purifier",
  "brand": "Coway",
  "model": "AP-0425C",
  "name": "小坪淨桌上型除臭抗敏空氣清淨機（白色）",
  "rank": 43,
  "budget": "value",
  "score": 80,
  "specs": [
    "潔淨空氣提供率 CASR 1.85 m³/min，能源效率第 2 級",
    "前置、HEPA 13 與除臭三合一濾網，通路建議約 8 個月更換",
    "360° 進風，支援空氣品質偵測及自動風量",
    "自動模式及三段手動風速，額定 11.9 W、待機 1 W",
    "尺寸：寬 17 × 高 32 × 深 17 cm，通路詳細規格列淨重 1.6 kg"
  ],
  "description": "書桌上想放小型空氣清淨機，這款寬深各 17 公分，從四周進風。平時可依空氣品質自動調速，也能自己選 3 段風速，濾網結合 H13 和除臭功能。",
  "descriptionSources": [
    "https://shop.gewei-tw.com/SalePage/Index/11985177"
  ],
  "pros": [
    "占用桌面空間小",
    "風量能隨空氣品質自動調整，也可手動選擇"
  ],
  "cons": [
    "潔淨空氣提供率較小，開放式客廳宜優先看更大機型",
    "賣場摘要寫 3 kg，詳細規格的商品淨重則為 1.6 kg，搬運前可再向代理商確認"
  ],
  "bestFor": "桌面空間有限，想改善個人工作區或小房間空氣品質的人。",
  "recommendation": "通路標示 4–8 坪，選購時請一併比對能源署登錄的 CASR 與房間通風情形。機身周圍要留進風空間，並把濾網更換費用列進預算。",
  "voltage": "台灣通路列額定 110V／60Hz、11.9 W。",
  "warranty": "台灣 PChome 規格列保固 1 年，客服 0809-080118，濾網耗材另計。",
  "tags": [
    "桌上型",
    "HEPA 13",
    "自動風量",
    "小空間"
  ],
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "自行擺放並依說明書裝妥濾網，未標示到府安裝或額外施工費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 3017,
    "converted": 3017,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome AP-0425C 品號公開折扣價 NT$3,017。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://cs-a.ecimg.tw/items/DMAU3EA900K39EY/000007_1780913409.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAU3E-A900K39EY",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 3280,
    "currency": "TWD",
    "converted": 3280,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU3E-A900K39EY",
    "sourceTitle": "Lowcast 比價趨勢｜PChome DMAU3E-A900K39EY AP-0425C",
    "evidenceSnippet": "DMAU3E-A900K39EY 對應 AP-0425C。85 天紀錄顯示 2026 年 11 月 4 至 10 日為 3,280 元，11 月 14 日恢復至 3,880 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-28",
    "note": "採同型號白色單機的通路紀錄。低價日庫存未另確認，未扣個人折價券、刷卡回饋、點數或贈品價值。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-28",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AP-0425C\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AP-0425C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AP-0425C\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AP-0425C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AP-0425C\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AP-0425C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AP-0425C\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AP-0425C%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AP-0425C\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22AP-0425C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AP-0425C\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22AP-0425C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AP-0425C\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22AP-0425C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AP-0425C\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22AP-0425C%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU3E-A900K39EY",
    "checkedAt": "2026-12-28",
    "value": 5,
    "count": 4
  }
},
{
  "id": "purifier-lg-as201shu0",
  "category": "purifier",
  "brand": "LG",
  "model": "AS201SHU0",
  "name": "PuriCare AeroSpeaker 小蘑菇空氣清淨機（極淨白）",
  "rank": 44,
  "budget": "premium",
  "score": 80,
  "specs": [
    "原廠建議 4 坪，潔淨空氣提供率 CASR 2.57 m³/min",
    "Aero Series V 濾網，H13 等級，具濾網更換提醒",
    "360° 空氣清淨、藍牙音響、氣氛燈及 Qi 無線充電",
    "LG ThinQ 管理，噪音 21–44 dB，能源效率第 2 級",
    "尺寸：寬 42.6 × 高 60.3 × 深 42.6 cm，產品重量 9.9 kg"
  ],
  "description": "約 4 坪的小房間裡，床邊這台小蘑菇除了過濾空氣，還能當藍牙音響和氣氛燈。手機支援 Qi 的話，放在上方就能無線充電。",
  "descriptionSources": [
    "https://www.lg.com/tw/air-care/air-purifiers/as201shu0/"
  ],
  "pros": [
    "單機整合多項床邊功能，減少額外設備",
    "原廠標示低風量時為 21 dB"
  ],
  "cons": [
    "無線充電限相容裝置，原廠列 Qi 基本充電最高 5 W，智慧手錶不適用",
    "原廠建議使用空間僅 4 坪，單看清淨量時價格較高"
  ],
  "bestFor": "小臥室希望把空氣清淨、充電和播放音樂整合在床邊的人。",
  "recommendation": "先衡量床邊能否留出足夠的進風空間。若主要需求是降低大房間的懸浮微粒，建議先比較相同預算可買到的潔淨空氣提供率。",
  "voltage": "LG 台灣標示 110V／60Hz，輸入功率 46 W。",
  "warranty": "台灣 PChome 通路規格列保固 2 年，請保留台灣購買憑證，濾網等耗材另計。",
  "tags": [
    "藍牙音響",
    "無線充電",
    "ThinQ",
    "H13"
  ],
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "自行擺放並依說明書裝妥濾網，未標示到府安裝或額外施工費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 13410,
    "converted": 13410,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome AS201SHU0 品號公開折扣價 NT$13,410。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://cs-a.ecimg.tw/items/DMAUBSA900JVHDR/000007_1775147520.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAUBS-A900JVHDR",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 13410,
    "currency": "TWD",
    "converted": 13410,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAUBS-A900JVHDR",
    "sourceTitle": "Lowcast 比價趨勢｜PChome DMAUBS-A900JVHDR AS201SHU0",
    "evidenceSnippet": "DMAUBS-A900JVHDR 對應 AS201SHU0。97 天價格曲線顯示 2026 年 10 月 20 至 30 日為 13,410 元，12 月 13 日起再度出現同一低點。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-28",
    "note": "取台灣極淨白單機曾多次出現的歷史價格，未採用募資方案。低價日庫存未另確認，未扣個人折價券、刷卡回饋、點數或贈品價值。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-28",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AS201SHU0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AS201SHU0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AS201SHU0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AS201SHU0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AS201SHU0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AS201SHU0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AS201SHU0\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AS201SHU0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AS201SHU0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22AS201SHU0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AS201SHU0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22AS201SHU0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AS201SHU0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22AS201SHU0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AS201SHU0\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22AS201SHU0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMAUBS-A900JVHDR",
    "checkedAt": "2026-12-28",
    "value": 4.5,
    "count": 6
  }
},
{
  "id": "purifier-lg-as251cbz0",
  "category": "purifier",
  "brand": "LG",
  "model": "AS251CBZ0",
  "name": "AeroCatTower 喵太座寵物空氣清淨機（奶茶棕）",
  "rank": 45,
  "budget": "premium",
  "score": 82,
  "specs": [
    "潔淨空氣提供率 CASR 3.22 m³/min，能源效率第 2 級",
    "可拆式前置濾網與 Aero Series V 寵物版 H13 濾網",
    "分段跳台及溫控貓窩，可選恆溫或感應加熱",
    "LG ThinQ 可追蹤體重與休息狀態，噪音 21–52 dB",
    "尺寸：寬 71 × 高 80 × 深 42.2 cm，產品重量 11.6 kg"
  ],
  "description": "家裡想添貓跳台又需要空氣清淨機，喵太座把分段跳台和溫控貓窩做在一起。前置濾網能拆下清理，還可以透過手機查看貓咪體重和休息狀況。",
  "descriptionSources": [
    "https://www.lg.com/tw/air-care/air-purifiers/as251cbz0/"
  ],
  "pros": [
    "前置濾網可拆卸，方便清理毛髮",
    "跳台與貓窩整合，可觀察貓咪使用時間"
  ],
  "cons": [
    "寬度達 71 公分，需預留跳上跳下的空間",
    "若貓咪不喜歡上座墊，體重與休息追蹤功能的效益有限"
  ],
  "bestFor": "想在同一處安排貓咪休息空間和清淨設備，也願意經常清理毛髮的家庭。",
  "recommendation": "先量貓咪慣用位置的寬度及進出動線。若只需要減少浮毛，可優先比較寵物前置濾網的清理方式與耗材價格，再評估貓窩和追蹤功能是否值得加價。",
  "voltage": "LG 台灣標示 110V／60Hz，輸入功率 52 W。",
  "warranty": "台灣 PChome 通路規格列保固 2 年，請保留台灣購買憑證，濾網等耗材另計。",
  "tags": [
    "溫控貓窩",
    "寵物濾網",
    "ThinQ",
    "體重追蹤"
  ],
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "自行擺放並依說明書裝妥濾網，未標示到府安裝或額外施工費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 16826,
    "converted": 16826,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome AS251CBZ0 品號公開折扣價 NT$16,826。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://cs-a.ecimg.tw/items/DMAUBSA900JEPW2/000007_1762018392.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAUBS-A900JEPW2",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 16110,
    "currency": "TWD",
    "converted": 16110,
    "sourceUrl": "https://price.shhwa.cc/product/momo/14626683",
    "sourceTitle": "Lowcast 比價趨勢｜momo 14626683 LG AeroCatTower AS251CBZ0",
    "evidenceSnippet": "momo 14626683 對應 AS251CBZ0。77 天紀錄中，2026 年 12 月 12 日為 16,500 元，12 月 13 日降至 16,110 元，翌日回升至 16,647 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-28",
    "note": "台灣 momo 同型號單機曲線截至 2026 年 12 月 18 日。低價日庫存未另確認，未扣個人折價券、刷卡回饋、點數或贈品價值。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-28",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AS251CBZ0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AS251CBZ0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AS251CBZ0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AS251CBZ0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AS251CBZ0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AS251CBZ0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AS251CBZ0\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AS251CBZ0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"AS251CBZ0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22AS251CBZ0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"AS251CBZ0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22AS251CBZ0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"AS251CBZ0\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22AS251CBZ0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"AS251CBZ0\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22AS251CBZ0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMAUBS-A900JEPW2",
    "checkedAt": "2026-12-28",
    "value": 5,
    "count": 17
  }
},
{
  "id": "purifier-panasonic-f-p50lh",
  "category": "purifier",
  "brand": "Panasonic",
  "model": "F-P50LH",
  "name": "nanoe X 10 坪圓筒濾網空氣清淨機（陶瓷白）",
  "rank": 46,
  "budget": "mid",
  "score": 82,
  "specs": [
    "原廠基準 10 坪，適用 6 至 13 坪",
    "圓筒式 HEPA 與活性碳複合濾網，搭配 nanoe X",
    "CADR 288 m³/h，三段運轉音為 48、42、23 dBA",
    "支援手機連線，面板顯示 PM2.5 數值及異味燈號",
    "尺寸：高 60 × 寬 28 × 深 30.5 cm，約 7.2 kg"
  ],
  "description": "約 10 坪的臥室想知道灰塵和異味何時變多，可直接看面板上的 PM2.5 數值和異味燈號。機內採圓筒式 HEPA 與活性碳複合濾網，也支援手機連線。",
  "descriptionSources": [
    "https://24h.pchome.com.tw/prod/DMAU05-A900FLVKC"
  ],
  "pros": [
    "基準 10 坪，機身寬度不到 30 公分",
    "低速運轉音標示為 23 dBA，適合睡前使用"
  ],
  "cons": [
    "高速時運轉音達 48 dBA，淺眠者應先試聽",
    "有個別使用者回報 App 註冊失敗或異味燈無故轉紅",
    "更換圓筒濾網須另計費用"
  ],
  "bestFor": "希望替中小型臥室添購可連網清淨機，且需要節省地面空間的家庭。",
  "recommendation": "依原廠 10 坪基準評估房間，別緊貼櫃壁擺放。空間更大時可比較基準 12 坪的 F-P60PH，並先查兩款濾網費用。",
  "voltage": "台灣版 AC 110V／60Hz，三段消耗功率為 22、13、6 W。",
  "warranty": "PChome 原廠公司貨商品頁標示保固 1 年，濾網耗材依原廠條款辦理。",
  "tags": [
    "10 坪",
    "手機控制",
    "圓筒濾網"
  ],
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "自行安置及接電。通路未列到府安裝或施工費用，擺放時需預留進氣空間。"
  },
  "price": {
    "currency": "TWD",
    "amount": 10990,
    "converted": 10990,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome F-P50LH 品號公開報價 NT$10,990。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMAU05A900FLVKC/000001_1788245100.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMAU05-A900FLVKC",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 8310,
    "currency": "TWD",
    "converted": 8310,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAU05-A900FLVKC",
    "sourceTitle": "Lowcast 比價趨勢｜PChome Panasonic F-P50LH（DMAU05-A900FLVKC）",
    "evidenceSnippet": "同一 PChome 新品賣場 97 天走勢最低為 NT$8,310，2026 年 11 月 20 至 30 日及 12 月 4 日起均有此價格。12 月 1 至 3 日曾回升至 NT$10,990。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-28",
    "note": "按同一賣場公開價格紀錄，未扣會員折價券、點數或刷卡回饋。查核時有貨，過往低價日的庫存未能逐日確認，紀錄未涵蓋所有通路與上市以來的完整期間。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-28",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"F-P50LH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22F-P50LH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"F-P50LH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22F-P50LH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"F-P50LH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22F-P50LH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"F-P50LH\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22F-P50LH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMAU05-A900FLVKC",
    "checkedAt": "2026-12-28",
    "value": 4.8,
    "count": 76
  }
},
{
  "id": "purifier-hitachi-udp-g25",
  "category": "purifier",
  "brand": "HITACHI",
  "model": "UDP-G25",
  "name": "日製薄型 HEPA 空氣清淨機（白色，三段風量）",
  "rank": 47,
  "topPick": false,
  "budget": "value",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 1280,
    "converted": 1280,
    "confidence": "2027-01-01 Yahoo 自營 10536210 主商品 SKU 32182005，單台可訂購",
    "basis": "retailer_current",
    "note": "Yahoo 自營新品單台，宅配免運，未列預購或確切到貨日。未扣點數、登記贈品及信用卡回饋。"
  },
  "image": "https://img.yec.tw/zp/MerchandiseImages/62E638804E-SP-13668180.jpg",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10536210",
  "buyLabel": "Yahoo 購物中心（自營）",
  "installation": {
    "status": "not_stated",
    "note": "賣場列宅配，未列到府安裝。自行在平穩位置擺放，保留進出風空間，若需額外配線須另詢費用。"
  },
  "specs": [
    "空間：元昌與 myfone 列約 2 至 4 坪，Yahoo 列約 5 坪。小房間可先按 2 至 4 坪評估。",
    "過濾：HEPA 濾網，平整式面板。",
    "潔淨空氣提供率：2.16 m³/min。急速模式風量 2.5 m³/min，兩者測量項目不同。",
    "風量與功率：急速、中速、靜音三段，分別為 27、23、16 W。",
    "機身尺寸：42.6 × 40.7 × 13.3 cm（依元昌列示順序），重量 3.8 kg。",
    "版本：白色，日本製，110V／60Hz，BSMI R41010。",
    "配件：Yahoo 列保證卡，未列額外備用濾網。"
  ],
  "description": "小書房或臥室想放薄型清淨機，可用 HEPA 濾網搭配三段風量，睡前切到靜音。通路建議坪數不一，先按 2 至 4 坪評估。",
  "descriptionSources": [
    "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10536210",
    "https://www.ye888.com.tw/product/udpg25",
    "https://pantron.tw/product/product%26product_id%3D9",
    "https://www.qkshopping.com.tw/product/udp-g25/"
  ],
  "pros": [
    "三段風量可直接切換，平整面板方便清潔。",
    "機身 3.8 公斤，偶爾移到另一個小房間較方便。"
  ],
  "cons": [
    "沒有可核實的自動偵測模式或各檔噪音數值，靜音檔仍會運轉。",
    "備用濾網的型號、價格及供貨需另查，長期費用要一起算。"
  ],
  "bestFor": "使用小坪數臥室或書房，偏好自己調風速、希望降低購機預算的人。",
  "recommendation": "先用房間面積和潔淨空氣提供率篩選，再核對替換濾網能否長期買到。若要放在開放式客餐廳，建議另外比較潔淨風量更大的機型。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 1250,
    "currency": "TWD",
    "converted": 1250,
    "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1300116771&cgp=1250",
    "sourceTitle": "比價撿便宜｜momo 日立 UDP-G25 空氣清淨機（追蹤編號 1300116771）",
    "evidenceSnippet": "比價撿便宜的 UDP-G25 主機對應 momo 品號 12165564，2026 年 12 月 1 日及 24 日均記錄 1,250 元。另以飛比同款品號核對。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2027-01-01",
    "note": "只採可核對主機的歷日公開價格。原賣場現況不明，未計入濾網、拆封轉售品、未確認版本的拍賣及個人折抵。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2027-01-01",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"UDP-G25\" 日立",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22UDP-G25%22%20%E6%97%A5%E7%AB%8B"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"UDP-G25\" 日立 空氣清淨機",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22UDP-G25%22%20%E6%97%A5%E7%AB%8B%20%E7%A9%BA%E6%B0%A3%E6%B8%85%E6%B7%A8%E6%A9%9F"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"UDP-G25\" 日立",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22UDP-G25%22%20%E6%97%A5%E7%AB%8B"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"UDP-G25\" Hitachi air purifier",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22UDP-G25%22%20Hitachi%20air%20purifier"
      }
    ]
  },
  "score": 77,
  "voltage": "台灣版單相 110V／60Hz，最高消耗電功率 27 W。",
  "warranty": "台灣 Yahoo 自營新品，原廠保固 1 年，範圍為產品故障。請留存保證卡與購買憑證，濾網等耗材另詢。",
  "tags": [
    "小坪數",
    "薄型",
    "HEPA",
    "三段風量",
    "靜音檔",
    "日本製"
  ]
}
]);
})();
