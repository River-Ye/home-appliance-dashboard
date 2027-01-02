(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("standingdesk", [
  {
    "id": "standingdesk-loctek-f2-120",
    "category": "standingdesk",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "brand": "Loctek",
    "model": "F2",
    "name": "智慧記憶電動升降桌 120x60",
    "price": {
      "currency": "TWD",
      "amount": 9999,
      "converted": 9999,
      "basis": "retailer_current",
      "confidence": "2026-12-26 核對同料號兩站售價及 PChome 公開庫存",
      "note": "2026-12-26 核對 PChome 南紡及 Water3F 的 F2WW12060 白架原木款，兩站均為 NT$9,999。未扣折價券、會員折扣或贈品。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBC1TA900HSZZ8/000001_1738574919.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBC1T-A900HSZZ8",
    "buyLabel": "PChome 24h 購物（南紡購物中心）",
    "specs": [
      "單馬達電動升降，4 段高度記憶、遇阻回退",
      "桌面 120 x 60 cm，白色桌架與原木色桌板",
      "整桌最大承載 50 kg",
      "高度：PChome 標示 73–123 cm，Water3F 同料號標示 73–121 cm，請向出貨商確認",
      "桌板厚度：未標示"
    ],
    "description": "兩人輪用書桌，可將各自的站姿與坐姿高度存進四組記憶。120 × 60 公分原木色桌板搭配白色桌架，電動升降遇阻會回退。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DSBC1T-A900HSZZ8"],
    "pros": [
      "價格落在甜蜜點",
      "品牌辨識度高",
      "尺寸不佔空間"
    ],
    "cons": [
      "120x60cm 桌面較緊湊",
      "穩定性不如高階四腳款"
    ],
    "bestFor": "小書房、租屋處或第一次買升降桌的人。",
    "recommendation": "若坐姿時需要低於 73 cm 的桌高，建議先試坐。搭配螢幕支架時要確認桌板厚度與夾具空間，並把螢幕、支架等設備重量一併計入承重。",
    "score": 91,
    "voltage": "PChome 商品規格標示輸入 100–240V，頻率未標示。",
    "warranty": "Water3F 同料號標示原廠保固 5 年，馬達及電機 2 年。向 PChome 出貨商確認適用範圍及送修方式。",
    "tags": [
      "CP 值",
      "記憶高度",
      "小宅"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6918,
      "currency": "TWD",
      "converted": 6918,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1216798602&cgp=9999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Loctek 樂歌 F2 120x60cm 智慧記憶電動升降桌/弧形桌面設計/可加裝抽屜/滾輪/螢幕支架",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / Loctek 樂歌 F2 120x60cm 智慧記憶電動升降桌/弧形桌面設計/可加裝抽屜/滾輪/螢幕支架」最低價為 NT$6,918，最低點日期 2026-06-21。",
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
          "query": "site:reddit.com \"Loctek F2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Loctek%20F2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Loctek F2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Loctek%20F2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Loctek F2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Loctek%20F2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Loctek F2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Loctek%20F2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Loctek F2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Loctek%20F2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "PChome 標示廠商出貨、宅配到府，未明列含組裝。下單前先確認到府安裝、樓層搬運與偏遠地區費用。"
    }
  },
  {
    "id": "standingdesk-irocks-d01-120",
    "category": "standingdesk",
    "rank": 2,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRocks",
    "model": "D01-SL-DX 120x80",
    "name": "D01-SL-DX 電動升降桌 120x80",
    "price": {
      "currency": "TWD",
      "amount": 15190,
      "converted": 15190,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome D01-SL-DX 120x80 品號公開折扣價 NT$15,190。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ4CA900I9XVY/000001_1773043590.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ4C-A900I9XVY",
    "buyLabel": "PChome",
    "specs": [
      "電動升降",
      "120x80cm",
      "台灣製造",
      "不含組裝",
      "桌板厚度：2.5cm"
    ],
    "description": "牆面只留出 120 公分寬，仍想把螢幕往後放，可選深 80 公分的菸草橡木紋電動升降桌，鍵盤前也有空間攤開筆記本。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DQBJ4C-A900I9XVY"
    ],
    "pros": [
      "台灣品牌售後較好溝通",
      "80cm 深度好用",
      "桌面尺寸適合雙螢幕"
    ],
    "cons": [
      "價格高於入門款",
      "不含組裝需自行評估"
    ],
    "bestFor": "想買台灣品牌、桌深要夠的人。",
    "recommendation": "售後穩定推薦：比低價款貴，但桌面深度與本地服務更安心。",
    "score": 90,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "台灣品牌",
      "120x80",
      "雙螢幕"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 12861,
      "currency": "TWD",
      "converted": 12861,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1242226968&cgp=14790",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：irocks D01-SL-DX 電動升降桌 菸草橡木紋 120x80 cm 不含組裝",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / irocks D01-SL-DX 電動升降桌 菸草橡木紋 120x80 cm 不含組裝」最低價為 NT$12,861，最低點日期 2026-05-31。",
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
          "query": "site:reddit.com \"iRocks D01-SL-DX 120x80\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRocks%20D01-SL-DX%20120x80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRocks D01-SL-DX 120x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRocks%20D01-SL-DX%20120x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRocks D01-SL-DX 120x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRocks%20D01-SL-DX%20120x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRocks D01-SL-DX 120x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRocks%20D01-SL-DX%20120x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRocks D01-SL-DX 120x80\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRocks%20D01-SL-DX%20120x80%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ4C-A900I9XVY",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "standingdesk-irocks-d01-150",
    "category": "standingdesk",
    "rank": 3,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRocks",
    "model": "D01-SL-DX 150x80",
    "name": "D01-SL-DX 電動升降桌 150x80",
    "price": {
      "currency": "TWD",
      "amount": 15950,
      "converted": 15950,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome D01-SL-DX 150x80 品號公開折扣價 NT$15,950。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ4CA900HUG3C/000001_1773043903.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ4C-A900HUG3C",
    "buyLabel": "PChome",
    "specs": [
      "電動升降",
      "150x80cm",
      "台灣製造",
      "不含組裝",
      "桌板厚度：2.5cm"
    ],
    "description": "左邊放筆電、右邊擺大螢幕，150 × 80 公分的菸草橡木紋桌面還能留出滑鼠活動區。這款台製電動升降桌需自行組裝。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DQBJ4C-A900HUG3C"
    ],
    "pros": [
      "桌面寬裕",
      "保留 iRocks 售後優勢",
      "適合長期工作站"
    ],
    "cons": [
      "需要較大房間",
      "自行組裝門檻較高"
    ],
    "bestFor": "雙螢幕、桌面設備較多的工作者。",
    "recommendation": "尺寸升級推薦：只比 120cm 款多一些預算，使用彈性提升很多。",
    "score": 89,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "150x80",
      "工作站",
      "台灣品牌"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 13491,
      "currency": "TWD",
      "converted": 13491,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1232845200&cgp=15490",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：irocks D01-SL-DX 電動升降桌 菸草橡木紋 150x80 cm 不含組裝",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / irocks D01-SL-DX 電動升降桌 菸草橡木紋 150x80 cm 不含組裝」最低價為 NT$13,491，最低點日期 2026-05-31。",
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
          "query": "site:reddit.com \"iRocks D01-SL-DX 150x80\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRocks%20D01-SL-DX%20150x80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRocks D01-SL-DX 150x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRocks%20D01-SL-DX%20150x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRocks D01-SL-DX 150x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRocks%20D01-SL-DX%20150x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRocks D01-SL-DX 150x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRocks%20D01-SL-DX%20150x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRocks D01-SL-DX 150x80\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRocks%20D01-SL-DX%20150x80%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ4C-A900HUG3C",
      "value": 3.7,
      "count": 3,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "standingdesk-irocks-d01-160",
    "category": "standingdesk",
    "rank": 4,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRocks",
    "model": "D01-SL-DX 160x80",
    "name": "D01-SL-DX 電動升降桌 160x80",
    "price": {
      "currency": "TWD",
      "amount": 16425,
      "converted": 16425,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome D01-SL-DX 160x80 品號公開折扣價 NT$16,425。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ4CA900ITV12/000001_1773043461.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ4C-A900ITV12",
    "buyLabel": "PChome",
    "specs": [
      "電動升降",
      "160x80cm",
      "台灣製造",
      "不含組裝",
      "桌板厚度：2.5cm"
    ],
    "description": "淺色書房想安排雙螢幕工作區，北歐雲杉款提供 160 公分桌寬與 80 公分縱深，電動升降時可讓螢幕跟鍵盤一起移動。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DQBJ4C-A900ITV12"
    ],
    "pros": [
      "桌寬非常夠用",
      "桌深 80cm 對姿勢友善",
      "同系列規格成熟"
    ],
    "cons": [
      "空間需求高",
      "搬運與組裝較費力"
    ],
    "bestFor": "需要大型桌面但還不想上 180cm 的人。",
    "recommendation": "大桌面推薦：想一次買到長期使用尺寸，160x80 是合理上限。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "160x80",
      "大型桌面",
      "雙螢幕"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ iRocks D01-SL-DX 160x80: 蝦皮商城 - irocks 艾芮克官方授權網路旗艦店 irocks 160*80 公分 電動升降桌 北歐雲杉 D01-SL-DX 非採用通路或含排除條件；LBJ iRocks D01-SL-DX 160x80: 誠品線上 irocks D01-SL-DX 電動升降桌 北歐雲杉 160*80 公分 非採用通路或含排除條件；BigGo DQBJ4C-A900ITV12: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/DQBJ4C-A900ITV12/product?p=1。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"iRocks D01-SL-DX 160x80\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRocks%20D01-SL-DX%20160x80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRocks D01-SL-DX 160x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRocks%20D01-SL-DX%20160x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRocks D01-SL-DX 160x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRocks%20D01-SL-DX%20160x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRocks D01-SL-DX 160x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRocks%20D01-SL-DX%20160x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRocks D01-SL-DX 160x80\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRocks%20D01-SL-DX%20160x80%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ4C-A900ITV12",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "standingdesk-irocks-d01-180",
    "category": "standingdesk",
    "rank": 5,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRocks",
    "model": "D01-SL-DX 180x80",
    "name": "D01-SL-DX 電動升降桌 180x80",
    "price": {
      "currency": "TWD",
      "amount": 17090,
      "converted": 17090,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome D01-SL-DX 180x80 品號公開折扣價 NT$17,090。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ4CA900HUGSO/000001_1773043706.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ4C-A900HUGSO",
    "buyLabel": "PChome",
    "specs": [
      "電動升降",
      "180x80cm",
      "台灣製造",
      "不含組裝",
      "桌板厚度：2.5cm"
    ],
    "description": "常在電腦旁攤開大張圖稿，180 × 80 公分的菸草橡木紋桌板方便分出繪圖區與鍵鼠區。切換站姿時整張桌面可電動升高。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DQBJ4C-A900HUGSO"
    ],
    "pros": [
      "桌面最大",
      "多人/多設備也夠用",
      "同系列價格差距不大"
    ],
    "cons": [
      "需要確認房間動線",
      "桌面越大晃動感越要留意"
    ],
    "bestFor": "有固定書房、設備很多的工作者或創作者。",
    "recommendation": "大型工作台推薦：如果空間足夠，單位桌面價格比小尺寸划算。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "180x80",
      "大型工作台",
      "創作者"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 14391,
      "currency": "TWD",
      "converted": 14391,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1232845201&cgp=16490",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：irocks D01-SL-DX 電動升降桌 菸草橡木紋 180x80 cm 不含組裝",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / irocks D01-SL-DX 電動升降桌 菸草橡木紋 180x80 cm 不含組裝」最低價為 NT$14,391，最低點日期 2026-05-31。",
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
          "query": "site:reddit.com \"iRocks D01-SL-DX 180x80\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRocks%20D01-SL-DX%20180x80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRocks D01-SL-DX 180x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRocks%20D01-SL-DX%20180x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRocks D01-SL-DX 180x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRocks%20D01-SL-DX%20180x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRocks D01-SL-DX 180x80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRocks%20D01-SL-DX%20180x80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRocks D01-SL-DX 180x80\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRocks%20D01-SL-DX%20180x80%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ4C-A900HUGSO",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "standingdesk-logis-kg11",
    "category": "standingdesk",
    "rank": 6,
    "budget": "value",
    "channel": "tw",
    "brand": "LOGIS",
    "model": "KG11-1165",
    "name": "智慧碳纖電動升降桌",
    "price": {
      "currency": "TWD",
      "amount": 7486,
      "converted": 7486,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "note": "Yahoo 購物中心自營 KG11-1165 單件 95 折，NT$7,486，活動至 2027/02/02 09:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DCBAGMA900FN1YH/000001_1665647044.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E9%82%8F%E7%88%B5LOGIS-i%E6%99%BA%E6%85%A7%E7%A2%B3%E7%BA%96%E9%9B%BB%E5%8B%95%E5%8D%87%E9%99%8D%E6%A1%8C-%E7%AB%99%E7%AB%8B%E6%A1%8C-%E9%9B%BB%E8%85%A6%E6%A1%8C%E9%BB%9E%E8%85%A6%E6%A1%8C-KG11-1165-10257781.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "電動升降",
      "電腦桌",
      "辦公桌",
      "入門價位",
      "桌板厚度：未標示"
    ],
    "description": "電腦桌上有好幾條螢幕線和充電線，可從碳纖桌面的出線孔集中往下整理，坐著打字或站著開會時再用電動控制調整桌高。",
    "descriptionSources": [
      "https://tw.buy.yahoo.com/gdsale/%E9%82%8F%E7%88%B5LOGIS-i%E6%99%BA%E6%85%A7%E7%A2%B3%E7%BA%96%E9%9B%BB%E5%8B%95%E5%8D%87%E9%99%8D%E6%A1%8C-%E7%AB%99%E7%AB%8B%E6%A1%8C-%E9%9B%BB%E8%85%A6%E6%A1%8C%E9%BB%9E%E8%85%A6%E6%A1%8C-KG11-1165-10257781.html"
    ],
    "pros": [
      "價格親民",
      "通路庫存明確",
      "適合先試坐站工作"
    ],
    "cons": [
      "品牌售後與穩定口碑不如 iRocks/Loctek",
      "規格細節需看頁面確認"
    ],
    "bestFor": "預算有限、想先體驗升降桌的人。",
    "recommendation": "入門 CP 推薦：價格壓得低，但建議對照承重與組裝條件後再下單。",
    "score": 81,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "入門",
      "低價",
      "辦公桌"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5914,
      "currency": "TWD",
      "converted": 5914,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1150846299&cgp=7486",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：LOGIS邏爵家具 i智慧碳纖電動升降桌 站立桌 電腦桌點腦桌【 KG11-1165】",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / LOGIS邏爵家具 i智慧碳纖電動升降桌 站立桌 電腦桌點腦桌【 KG11-1165】」最低價為 NT$5,914，最低點日期 2024-04-16。",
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
          "query": "site:reddit.com \"LOGIS KG11-1165\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LOGIS%20KG11-1165%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LOGIS KG11-1165\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LOGIS%20KG11-1165%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LOGIS KG11-1165\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LOGIS%20KG11-1165%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LOGIS KG11-1165\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LOGIS%20KG11-1165%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LOGIS KG11-1165\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LOGIS%20KG11-1165%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-nitori-up002",
    "category": "standingdesk",
    "rank": 7,
    "budget": "value",
    "channel": "tw",
    "brand": "NITORI",
    "model": "UP002",
    "name": "電動升降桌 UP002 WH",
    "price": {
      "currency": "TWD",
      "amount": 7690,
      "converted": 7690,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 7,690，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DQCI0AA900IW7RS/000001_1768543932.jpg",
    "buyUrl": "https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=14070530",
    "buyLabel": "momo購物（價格與供貨待確認）",
    "specs": [
      "電動升降",
      "白色桌面",
      "家居通路",
      "小空間",
      "桌板厚度：未標示"
    ],
    "description": "臥室想增設一張能站著工作的白色書桌，小型桌面方便沿牆擺放。使用筆電時可電動調高桌面，省去另放升降台的空間。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DQCI0A-A900IW7RS"],
    "pros": [
      "價格好入手",
      "外型簡潔",
      "家居品牌容易搭配家具"
    ],
    "cons": [
      "高階穩定與承重資料需再確認",
      "擴充性較少"
    ],
    "bestFor": "偏好簡潔白色家具、預算在八千上下的人。",
    "recommendation": "家居通路推薦：不追求電競外觀，想要乾淨工作桌可看這台。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "NITORI",
      "白色",
      "小空間"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6831,
      "currency": "TWD",
      "converted": 6831,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1250873365&cgp=7690",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【NITORI 宜得利家居】◎電腦桌 辦公桌 工作桌 電動升降桌 UP002 MBR/BK",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【NITORI 宜得利家居】◎電腦桌 辦公桌 工作桌 電動升降桌 UP002 MBR/BK」最低價為 NT$6,831，最低點日期 2026-03-01。",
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
          "query": "site:reddit.com \"NITORI UP002\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22NITORI%20UP002%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"NITORI UP002\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22NITORI%20UP002%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"NITORI UP002\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22NITORI%20UP002%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"NITORI UP002\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22NITORI%20UP002%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"NITORI UP002\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22NITORI%20UP002%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-nitori-up006-1260",
    "category": "standingdesk",
    "rank": 8,
    "budget": "value",
    "channel": "tw",
    "brand": "NITORI",
    "model": "UP006 1260",
    "name": "電動升降桌 UP006 1260WH/WH",
    "price": {
      "currency": "TWD",
      "amount": 8065,
      "converted": 8065,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome UP006 1260 品號公開折扣價 NT$8,065。白色 120 × 60 公分。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DQCI0AA900K15SP/000001_1779286467.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQCI0A-A900K15SP",
    "buyLabel": "PChome 24h",
    "specs": [
      "電動升降",
      "商品尺寸：約長 120 × 寬 60 × 高 71 cm",
      "白色",
      "家居風格",
      "桌板厚度：未標示"
    ],
    "description": "小套房要在床邊留出走道，這款白色電動升降桌深約 60 公分。120 公分寬的桌面可並排放置筆電與平常翻閱的參考書。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DQCI0A-A900K15SP"
    ],
    "pros": [
      "適合較窄的工作區",
      "可切換站姿與坐姿",
      "白色桌面容易搭配家具"
    ],
    "cons": [
      "非重度設備工作站取向",
      "高負載穩定性需現場評估"
    ],
    "bestFor": "一般筆電加一台外接螢幕的居家辦公。",
    "recommendation": "桌深 60 公分，適合筆電搭配一台螢幕。使用大型螢幕前請確認觀看距離。",
    "score": 79,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "NITORI",
      "120cm",
      "白色"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6840,
      "currency": "TWD",
      "converted": 6840,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQCI0A-A900K15SP",
      "sourceTitle": "PChome｜NITORI 宜得利 UP006 1260WH/WH 白色電動升降桌",
      "evidenceSnippet": "2026 年 12 月 16、17、21 日，DQCI0A-A900K15SP 的 UP006 1260WH/WH（原廠 2190700008043，120 × 60 公分）單件 9 折，NT$7,600 降至 NT$6,840，庫存各 4 件。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2027-01-01",
      "note": "採可立即下單、廠商宅配且無預購標示的紀錄。12 月 22 日起的同額預購及 140 公分款均排除。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"NITORI UP006 1260\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22NITORI%20UP006%201260%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"NITORI UP006 1260\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22NITORI%20UP006%201260%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"NITORI UP006 1260\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22NITORI%20UP006%201260%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"NITORI UP006 1260\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22NITORI%20UP006%201260%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"NITORI UP006 1260\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22NITORI%20UP006%201260%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-nitori-up006-1460",
    "category": "standingdesk",
    "rank": 9,
    "budget": "mid",
    "channel": "tw",
    "brand": "NITORI",
    "model": "UP006 1460",
    "name": "電動升降桌 UP006 1460WH/WH",
    "price": {
      "currency": "TWD",
      "amount": 9015,
      "converted": 9015,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome UP006 1460 品號公開折扣價 NT$9,015。白色 140 × 60 公分。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DQCI0AA900K15T1/000001_1779269416.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQCI0A-A900K15T1",
    "buyLabel": "PChome 24h",
    "specs": [
      "電動升降",
      "商品尺寸：約長 140 × 寬 60 × 高 71 cm",
      "白色",
      "家居風格",
      "桌板厚度：未標示"
    ],
    "description": "靠牆擺放兩個螢幕又希望桌子不要太深，可挑 140 × 60 公分的白色款。電動升降讓閱讀文件和站著簡報能共用一張桌子。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DQCI0A-A900K15T1"
    ],
    "pros": [
      "桌寬更實用",
      "價格仍在一萬元內",
      "適合家居配置"
    ],
    "cons": [
      "承重與線材管理需另查",
      "不是電競或重設備定位"
    ],
    "bestFor": "想要白色大桌面、但預算仍想壓在萬元左右的人。",
    "recommendation": "大尺寸 CP 推薦：家用大桌面價格漂亮，適合重視外觀整潔的人。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "140cm",
      "NITORI",
      "大桌面"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：BigGo DQCI0A-A900K15T1: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/DQCI0A-A900K15T1/product?p=1；BigGo NITORI UP006 1460: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/NITORI%20UP006%201460/product?p=1。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"NITORI UP006 1460\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22NITORI%20UP006%201460%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"NITORI UP006 1460\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22NITORI%20UP006%201460%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"NITORI UP006 1460\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22NITORI%20UP006%201460%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"NITORI UP006 1460\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22NITORI%20UP006%201460%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"NITORI UP006 1460\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22NITORI%20UP006%201460%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-cougar-royal-mossa",
    "category": "standingdesk",
    "rank": 10,
    "budget": "mid",
    "channel": "tw",
    "brand": "COUGAR",
    "model": "ROYAL MOSSA 150",
    "name": "ROYAL MOSSA 150 加大電動升降桌",
    "price": {
      "currency": "TWD",
      "amount": 10440,
      "converted": 10440,
      "confidence": "2027-01-01 核對白色款單件活動與預購交期",
      "basis": "retailer_current",
      "note": "PChome 白色款預購報價 NT$10,440，單件 95 折至 2027/01/31 23:59:59（台灣時間）。預計 2027/01/04 至 2027/01/06 出貨，請先確認配送和組裝費。",
      "preorder": true
    },
    "image": "https://cs-a.ecimg.tw/items/DCBB6OA900HZWA5/000001_1783085629.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBB6O-A900HZWA5",
    "buyLabel": "PChome 24h（預購）",
    "specs": [
      "電動升降",
      "150cm 級桌面",
      "白色",
      "電競品牌",
      "桌板厚度：1.8cm"
    ],
    "description": "白色系工作區想同時擺放喇叭和寬螢幕，150 公分寬的電動升降桌有較多橫向空間，開線上會議時也能站著講解。",
    "descriptionSources": [
      "https://cougargaming.com/products/work-ergonomics/royal-mossa-150/",
      "https://24h.pchome.com.tw/prod/DCBB6O-A900HZWA5"
    ],
    "pros": [
      "150cm 大桌面",
      "外型較有設計感",
      "價格中段"
    ],
    "cons": [
      "品牌長期桌類口碑少於椅款與周邊",
      "白色款須確認出貨時間及組裝安排"
    ],
    "bestFor": "想搭白色或電競風工作桌的人。",
    "recommendation": "外型取向推薦：兼顧大桌面與視覺風格，適合遊戲工作混用。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "電競",
      "150cm",
      "白色"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10440,
      "currency": "TWD",
      "converted": 10440,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBB6O-A900HZWA5",
      "sourceTitle": "COUGAR ROYAL MOSSA 150 原商品頁",
      "evidenceSnippet": "2026-12-04 原商品主標題：ROYAL MOSSA 150 加大電動升降桌 白色；PChome DCBB6O-A900HZWA5 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 2；採公開價 NT$10,440。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-04",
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
          "query": "site:reddit.com \"COUGAR ROYAL MOSSA 150\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22COUGAR%20ROYAL%20MOSSA%20150%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"COUGAR ROYAL MOSSA 150\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22COUGAR%20ROYAL%20MOSSA%20150%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"COUGAR ROYAL MOSSA 150\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22COUGAR%20ROYAL%20MOSSA%20150%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"COUGAR ROYAL MOSSA 150\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22COUGAR%20ROYAL%20MOSSA%20150%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"COUGAR ROYAL MOSSA 150\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22COUGAR%20ROYAL%20MOSSA%20150%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBB6O-A900HZWA5",
      "value": 3,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "standingdesk-cougar-e-ares",
    "category": "standingdesk",
    "rank": 11,
    "budget": "mid",
    "channel": "tw",
    "brand": "COUGAR",
    "model": "E-Ares 120 RGB",
    "name": "E-Ares 120 RGB 電動升降桌",
    "price": {
      "currency": "TWD",
      "amount": 12340,
      "converted": 12340,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome E-Ares 120 RGB 品號公開折扣價 NT$12,340。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DCBB6OA900JPZTQ/000001_1774958562.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBB6O-A900KKHI5",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "電動升降",
      "120cm 級桌面",
      "RGB",
      "電競桌",
      "桌板厚度：1.8cm"
    ],
    "description": "小房間也想布置 RGB 電競桌，120 × 60 公分桌面配有可旋轉杯架和 USB-C 充電孔，電動調整高度後可站著整理裝備。",
    "descriptionSources": [
      "https://cougargaming.com/tw/products/desks/e-ares-120/",
      "https://24h.pchome.com.tw/prod/DCBB6O-A900KKHI5"
    ],
    "pros": [
      "電競風格完整",
      "120cm 較好擺放",
      "品牌辨識度高"
    ],
    "cons": [
      "RGB 不是必要功能",
      "同價位可買較大一般桌"
    ],
    "bestFor": "偏電競房、RGB 佈置或桌機玩家。",
    "recommendation": "電競桌推薦：想要升降功能又保留遊戲房風格，可列入比較。",
    "score": 78,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "RGB",
      "電競",
      "120cm"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 9990,
      "currency": "TWD",
      "converted": 9990,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DCBB6O-A900KKHI5",
      "sourceTitle": "Lowcast 比價趨勢｜PChome COUGAR E-Ares 120 RGB 電動升降桌",
      "evidenceSnippet": "PChome DCBB6O-A900KKHI5 的COUGAR E-Ares 120 RGB 電動升降桌，Lowcast 共記錄 69 天，2026-10-31 的價格為期間最低 NT$9,990。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限 120 RGB 完整桌款，排除桌架與配件。採通路公開價格紀錄，未另扣個人券、點數及刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"COUGAR E-Ares 120 RGB\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22COUGAR%20E-Ares%20120%20RGB%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"COUGAR E-Ares 120 RGB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22COUGAR%20E-Ares%20120%20RGB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"COUGAR E-Ares 120 RGB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22COUGAR%20E-Ares%20120%20RGB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"COUGAR E-Ares 120 RGB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22COUGAR%20E-Ares%20120%20RGB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"COUGAR E-Ares 120 RGB\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22COUGAR%20E-Ares%20120%20RGB%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-cougar-e-grav",
    "category": "standingdesk",
    "rank": 12,
    "budget": "mid",
    "channel": "tw",
    "brand": "COUGAR",
    "model": "E-GRAV 160",
    "name": "E-GRAV 160 雙馬達電動升降桌",
    "price": {
      "currency": "TWD",
      "amount": 12990,
      "converted": 12990,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome E-GRAV 160 品號公開報價 NT$12,990。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DCBB6OA900JHYFV/000001_1764230649.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBB6O-A900JHYFV",
    "buyLabel": "PChome",
    "specs": [
      "雙馬達",
      "160cm 級桌面",
      "電競桌",
      "電動升降",
      "桌板厚度：1.5cm"
    ],
    "description": "習慣低靈敏度、大幅度移動滑鼠，160 × 75 公分桌面配有整面滑鼠墊。雙馬達升降可記住兩組高度，方便在遊戲與辦公間切換。",
    "descriptionSources": [
      "https://cougargaming.com/tw/products/desks/e-grav-160-180/",
      "https://24h.pchome.com.tw/prod/DCBB6O-A900JHYFV"
    ],
    "pros": [
      "雙馬達規格",
      "160cm 大桌面",
      "適合多螢幕"
    ],
    "cons": [
      "價格接近 iRocks",
      "需確認組裝與保固細節"
    ],
    "bestFor": "遊戲與工作混用、桌面設備多的人。",
    "recommendation": "電競大桌推薦：如果想要大桌面與雙馬達，這台比 RGB 小桌更務實。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "雙馬達",
      "160cm",
      "電競"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 12990,
      "currency": "TWD",
      "converted": 12990,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DCBB6O-A900JHYFV",
      "sourceTitle": "Lowcast｜PChome COUGAR 美洲獅雙馬達電動升降桌 E-GRAV 160",
      "evidenceSnippet": "Lowcast 記錄 102 天，E-GRAV 160 於 2027-01-01 的低點為 NT$12,990。同日 PChome DCBB6O-A900JHYFV 也報此價，庫存 3 件，無預購日期。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2027-01-02",
      "note": "只核對 160 公分雙馬達款。未扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"COUGAR E-GRAV 160\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22COUGAR%20E-GRAV%20160%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"COUGAR E-GRAV 160\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22COUGAR%20E-GRAV%20160%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"COUGAR E-GRAV 160\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22COUGAR%20E-GRAV%20160%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"COUGAR E-GRAV 160\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22COUGAR%20E-GRAV%20160%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"COUGAR E-GRAV 160\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22COUGAR%20E-GRAV%20160%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-apexgaming-lumi-white",
    "category": "standingdesk",
    "rank": 13,
    "budget": "mid",
    "channel": "tw",
    "brand": "Apexgaming",
    "model": "LUMI 白色",
    "name": "LUMI 落地型鋼化玻璃電動升降桌 白色",
    "price": {
      "currency": "TWD",
      "amount": 12816,
      "converted": 12816,
      "confidence": "2026-12-28 查核原刊登，未確認可購",
      "note": "PChome 24h的白色款庫存為零，保留先前參考價，待補貨後再確認售價及交期。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DQCBEMA900GJUOI/000001_1691116279.png",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQCBEM-A900GJUOI",
    "buyLabel": "PChome 24h（待補貨）",
    "specs": [
      "電動升降",
      "鋼化玻璃桌面",
      "白色",
      "落地型",
      "桌板厚度：未標示"
    ],
    "description": "喜歡明亮簡潔的電腦桌，可選白色鋼化玻璃桌面，搭配淺色鍵鼠與螢幕。落地式電動桌架能讓整個工作區一起升降。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DQCBEM-A900GJUOI"],
    "pros": [
      "外型精緻",
      "玻璃桌面好清潔",
      "白色系桌搭友善"
    ],
    "cons": [
      "玻璃桌面怕敲擊與指紋",
      "重量與搬運需留意"
    ],
    "bestFor": "重視桌面外觀、想做白色系桌搭的人。",
    "recommendation": "設計感推薦：不是純 CP 選項，但視覺質感明顯有差。",
    "score": 78,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "玻璃桌面",
      "白色",
      "桌搭"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 12816,
      "currency": "TWD",
      "converted": 12816,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQCBEM-A900GJUOI",
      "sourceTitle": "Apexgaming LUMI 白色 原商品頁",
      "evidenceSnippet": "2026-12-14 原商品主標題：LUMI 落地型 時尚鋼化玻璃版 電動升降桌；PChome DQCBEM-A900GJUOI 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 5；採公開價 NT$12,816。 以同號 API 白色品名及單一規格原頁確認版本。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-14",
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
          "query": "site:reddit.com \"Apexgaming LUMI 白色\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Apexgaming%20LUMI%20%E7%99%BD%E8%89%B2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Apexgaming LUMI 白色\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Apexgaming%20LUMI%20%E7%99%BD%E8%89%B2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Apexgaming LUMI 白色\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Apexgaming%20LUMI%20%E7%99%BD%E8%89%B2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Apexgaming LUMI 白色\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Apexgaming%20LUMI%20%E7%99%BD%E8%89%B2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Apexgaming LUMI 白色\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Apexgaming%20LUMI%20%E7%99%BD%E8%89%B2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-apexgaming-lumi",
    "category": "standingdesk",
    "rank": 14,
    "budget": "mid",
    "channel": "tw",
    "brand": "Apexgaming",
    "model": "LUMI 深色",
    "name": "LUMI 落地型鋼化玻璃電動升降桌 深色",
    "price": {
      "currency": "TWD",
      "amount": 12816,
      "converted": 12816,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome LUMI 深色 品號公開折扣價 NT$12,816。深色款。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DEDD8CA900FK2JV/000001_1663900736.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEDD8C-A900FK2JV",
    "buyLabel": "PChome 24h 購物（黑色）",
    "specs": [
      "電動無段升降 76–121 cm",
      "黑色鋼化玻璃桌面，120 x 60 cm",
      "淨重 40 kg，承重上限 59 kg",
      "桌板厚度：未標示"
    ],
    "description": "黑色鋼化玻璃桌面適合搭配深色主機與周邊。120 × 60 公分的桌面可在 76 至 121 公分間無段升降，方便微調打字高度。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DEDD8C-A900FK2JV"
    ],
    "pros": [
      "視覺辨識度高",
      "適合桌機展示",
      "鋼化玻璃桌面"
    ],
    "cons": [
      "CP 值不如一般木紋升降桌",
      "需留意玻璃桌使用習慣"
    ],
    "bestFor": "想要展示型桌面與電競房氛圍的人。",
    "recommendation": "桌搭推薦：LUMI 深色款外觀是主要賣點，重視實用 CP 可先看 Loctek/iRocks。",
    "score": 76,
    "voltage": "100–240V AC，50／60Hz",
    "warranty": "PChome 商品規格圖明列馬達保固一年，其餘零件請向出貨商確認。",
    "tags": [
      "玻璃桌面",
      "電競",
      "桌搭"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 12816,
      "currency": "TWD",
      "converted": 12816,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DEDD8C-A900FK2JV",
      "sourceTitle": "PChome｜Apexgaming LUMI 深色 120 × 60 公分",
      "evidenceSnippet": "2026-12-27，PChome DEDD8C-A900FK2JV 的 LUMI 黑色玻璃桌原價 NT$14,990，單件 95 折後滿額再享 9 折，公開折扣價 NT$12,816，庫存 5 件。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "同刊登規格圖明列黑色與 120 × 60 公分，折扣價與 Lowcast 12 月 26 日紀錄及 94 天最低價相同。未扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Apexgaming LUMI 深色\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Apexgaming%20LUMI%20%E6%B7%B1%E8%89%B2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Apexgaming LUMI 深色\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Apexgaming%20LUMI%20%E6%B7%B1%E8%89%B2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Apexgaming LUMI 深色\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Apexgaming%20LUMI%20%E6%B7%B1%E8%89%B2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Apexgaming LUMI 深色\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Apexgaming%20LUMI%20%E6%B7%B1%E8%89%B2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Apexgaming LUMI 深色\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Apexgaming%20LUMI%20%E6%B7%B1%E8%89%B2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "通路標示自行組裝。整桌淨重 40 kg，搬運前請確認通道、樓梯與安裝空間。"
    }
  },
  {
    "id": "standingdesk-cougar-e-grav-180",
    "category": "standingdesk",
    "rank": 15,
    "budget": "mid",
    "channel": "tw",
    "brand": "COUGAR",
    "model": "E-GRAV 180",
    "name": "E-GRAV 180 雙馬達電動升降桌",
    "price": {
      "currency": "TWD",
      "amount": 15190,
      "converted": 15190,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome E-GRAV 180 品號公開折扣價 NT$15,190。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DCBB6OA900JHYGC/000001_1764230983.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBB6O-A900JHYGC",
    "buyLabel": "PChome",
    "specs": [
      "雙馬達",
      "180cm 級桌面",
      "電競桌",
      "電動升降",
      "桌板厚度：1.5cm"
    ],
    "description": "直播時要並排遊戲畫面和聊天室，180 × 80 公分桌面能分開配置多個螢幕。雙馬達帶動桌面升降，耳機用完可掛在桌邊。",
    "descriptionSources": [
      "https://cougargaming.com/tw/products/desks/e-grav-160-180/",
      "https://24h.pchome.com.tw/prod/DCBB6O-A900JHYGC"
    ],
    "pros": [
      "180cm 大桌面",
      "雙馬達規格",
      "適合多螢幕與桌機"
    ],
    "cons": [
      "房間空間需求高",
      "價格已接近中高階工作桌"
    ],
    "bestFor": "固定書房、多螢幕、桌機與周邊設備很多的人。",
    "recommendation": "電競大桌推薦：想要 180cm 完整桌體與雙馬達，可取代配件型套組。",
    "score": 79,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "雙馬達",
      "180cm",
      "電競"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 15190,
      "currency": "TWD",
      "converted": 15190,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBB6O-A900JHYGC",
      "sourceTitle": "COUGAR E-GRAV 180 原商品頁",
      "evidenceSnippet": "2026-12-04 原商品主標題：E-GRAV 180 雙馬達電動升降桌 電競桌 電腦桌；PChome DCBB6O-A900JHYGC 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 3；採公開價 NT$15,190。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-04",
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
          "query": "site:reddit.com \"COUGAR E-GRAV 180\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22COUGAR%20E-GRAV%20180%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"COUGAR E-GRAV 180\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22COUGAR%20E-GRAV%20180%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"COUGAR E-GRAV 180\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22COUGAR%20E-GRAV%20180%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"COUGAR E-GRAV 180\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22COUGAR%20E-GRAV%20180%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"COUGAR E-GRAV 180\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22COUGAR%20E-GRAV%20180%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBB6O-A900JHYGC",
      "value": 5,
      "count": 5,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "standingdesk-extra-16-dsbc8ra900huota",
    "category": "standingdesk",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "brand": "Water3F",
    "model": "快裝安全版 F1",
    "name": "智慧記憶電動升降桌 120x60",
    "price": {
      "currency": "TWD",
      "amount": 8999,
      "converted": 8999,
      "confidence": "PChome 2026-07-11 API 查核價"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBC8RA900HUOTA/000001_1728700090.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBC8R-A900HUOTA",
    "buyLabel": "PChome",
    "specs": [
      "120x60cm",
      "記憶高度",
      "快裝",
      "電動升降",
      "桌板厚度：未標示"
    ],
    "description": "租屋處第一次自己組裝電動桌，可留意這款快裝版。白色桌架配 120 × 60 公分原木色桌板，能記下常用的工作高度。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DSBC8R-A900HUOTA"],
    "pros": [
      "價格低於多數品牌桌",
      "附桌板即可直接比較"
    ],
    "cons": [
      "承重與穩定度需看使用重量",
      "品牌售後需確認"
    ],
    "bestFor": "居家辦公、雙螢幕或想久坐久站切換的人。",
    "recommendation": "補充推薦：智慧記憶電動升降桌 120x60 的優勢在價格低於多數品牌桌，但仍建議把承重與穩定度需看使用重量納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "120x60",
      "記憶高度",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8999,
      "currency": "TWD",
      "converted": 8999,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DSBC8R-A900HUOTA",
      "sourceTitle": "Lowcast 比價趨勢：PChome Loctek 樂歌 智慧記憶電動升降桌 快裝安全版 F1 (白色桌架+原木色桌板120公分*60公分)",
      "evidenceSnippet": "Lowcast 同刊登 DSBC8R-A900HUOTA 逐日價格於 2026-11-14 收在 NT$8,999。同日 PChome 同 SKU 原商品公開價格相同，API Qty 20。",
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
          "query": "site:reddit.com \"Water3F 快裝安全版 F1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Water3F%20%E5%BF%AB%E8%A3%9D%E5%AE%89%E5%85%A8%E7%89%88%20F1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Water3F 快裝安全版 F1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Water3F%20%E5%BF%AB%E8%A3%9D%E5%AE%89%E5%85%A8%E7%89%88%20F1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Water3F 快裝安全版 F1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Water3F%20%E5%BF%AB%E8%A3%9D%E5%AE%89%E5%85%A8%E7%89%88%20F1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Water3F 快裝安全版 F1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Water3F%20%E5%BF%AB%E8%A3%9D%E5%AE%89%E5%85%A8%E7%89%88%20F1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Water3F 快裝安全版 F1\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Water3F%20%E5%BF%AB%E8%A3%9D%E5%AE%89%E5%85%A8%E7%89%88%20F1%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-extra-17-debhcta900bw2x6",
    "category": "standingdesk",
    "rank": 17,
    "budget": "value",
    "channel": "tw",
    "brand": "Kraftdale",
    "model": "人體工學電動升降桌",
    "name": "柚木色電動升降桌",
    "price": {
      "currency": "TWD",
      "amount": 5890,
      "converted": 5890,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome 人體工學電動升降桌 品號公開折扣價 NT$5,890。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DEBHCTA900BW2X6/000001_1634603420.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEBHCT-A900BW2X6",
    "buyLabel": "PChome",
    "specs": [
      "電動升降",
      "柚木色",
      "辦公桌",
      "人體工學",
      "桌板厚度：未標示"
    ],
    "description": "客廳角落兼作辦公區，柚木色桌面容易和木質櫃子搭配。平時坐著處理郵件，接到長時間的會議電話就能電動升桌改站姿。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DEBHCT-A900BW2X6"
    ],
    "pros": [
      "價格親民",
      "桌面風格適合居家"
    ],
    "cons": [
      "規格資訊需以頁面為準",
      "長期穩定度口碑較少"
    ],
    "bestFor": "居家辦公、雙螢幕或想久坐久站切換的人。",
    "recommendation": "補充推薦：柚木色電動升降桌 的優勢在價格親民，但仍建議把規格資訊需以頁面為準納入取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "居家辦公",
      "電動",
      "預算"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5890,
      "currency": "TWD",
      "converted": 5890,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DEBHCT-A900BW2X6",
      "sourceTitle": "Kraftdale 人體工學電動升降桌 原商品頁",
      "evidenceSnippet": "2026-12-04 原商品主標題：人體工學電動升降桌-柚木色；PChome DEBHCT-A900BW2X6 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 17；採公開價 NT$5,890。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-04",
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
          "query": "site:reddit.com \"Kraftdale 人體工學電動升降桌\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Kraftdale%20%E4%BA%BA%E9%AB%94%E5%B7%A5%E5%AD%B8%E9%9B%BB%E5%8B%95%E5%8D%87%E9%99%8D%E6%A1%8C%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Kraftdale 人體工學電動升降桌\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Kraftdale%20%E4%BA%BA%E9%AB%94%E5%B7%A5%E5%AD%B8%E9%9B%BB%E5%8B%95%E5%8D%87%E9%99%8D%E6%A1%8C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Kraftdale 人體工學電動升降桌\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Kraftdale%20%E4%BA%BA%E9%AB%94%E5%B7%A5%E5%AD%B8%E9%9B%BB%E5%8B%95%E5%8D%87%E9%99%8D%E6%A1%8C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Kraftdale 人體工學電動升降桌\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Kraftdale%20%E4%BA%BA%E9%AB%94%E5%B7%A5%E5%AD%B8%E9%9B%BB%E5%8B%95%E5%8D%87%E9%99%8D%E6%A1%8C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Kraftdale 人體工學電動升降桌\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Kraftdale%20%E4%BA%BA%E9%AB%94%E5%B7%A5%E5%AD%B8%E9%9B%BB%E5%8B%95%E5%8D%87%E9%99%8D%E6%A1%8C%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-extra-19-dcbb6oa900hsvt2",
    "category": "standingdesk",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "brand": "COUGAR",
    "model": "E-STAR 140",
    "name": "電競電動升降桌",
    "price": {
      "currency": "TWD",
      "amount": 10990,
      "converted": 10990,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對COUGAR 台灣購物網主商品、單件報價與訂購條件",
      "note": "E-STAR 140 黑色單桌 NT$10,990，可下單。商城說明有貨時訂單確認後 1 至 3 天出貨，缺貨追加約 7 至 30 個工作天。請先確認黑色交期。"
    },
    "image": "https://www.cougar.com.tw/up/product/A172647742836.jpg",
    "buyUrl": "https://www.cougar.com.tw/product-details.php?id=367",
    "buyLabel": "COUGAR 台灣購物網",
    "specs": [
      "黑色電動升降電競桌，桌面 140 × 60 cm",
      "桌板厚度：1.5cm",
      "桌高 72 至 117 cm，可記憶兩組高度",
      "桌面總承重 60 kg，已含可拆式螢幕架的 15 kg 上限",
      "隨附全桌滑鼠墊、理線槽及耳機掛架"
    ],
    "description": "想把螢幕墊高又保留鍵盤空間，這款 140 公分電動電競桌附可拆卸螢幕架，桌下理線器能收整線材，並可記憶兩組高度。",
    "descriptionSources": [
      "https://cougargaming.com/products/desks/e-star120-140/",
      "https://www.cougar.com.tw/product-details.php?id=367"
    ],
    "pros": [
      "桌寬適合多螢幕",
      "品牌電競定位明確"
    ],
    "cons": [
      "造型較電競",
      "不一定適合極簡辦公室"
    ],
    "bestFor": "居家辦公、雙螢幕或想久坐久站切換的人。",
    "recommendation": "桌面深 60 公分，適合把螢幕放在架上、下方保留鍵盤空間。雙螢幕先量底座寬度和總重，搬上樓也要另作安排。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "COUGAR 台灣電動升降桌電子零件保固 2 年，電動桌腳 5 年。保留購買證明，組裝不當造成的損壞另計。",
    "tags": [
      "140cm",
      "電競",
      "多螢幕"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10440,
      "currency": "TWD",
      "converted": 10440,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBB6O-A900HSVT2",
      "sourceTitle": "COUGAR E-STAR 140 原商品頁",
      "evidenceSnippet": "2026-12-04 原商品主標題：E-STAR 140 電動升降桌 電競桌 電腦桌 黑色；PChome DCBB6O-A900HSVT2 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 2；採公開價 NT$10,440。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-04",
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
          "query": "site:reddit.com \"COUGAR E-STAR 140\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22COUGAR%20E-STAR%20140%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"COUGAR E-STAR 140\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22COUGAR%20E-STAR%20140%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"COUGAR E-STAR 140\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22COUGAR%20E-STAR%20140%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"COUGAR E-STAR 140\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22COUGAR%20E-STAR%20140%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"COUGAR E-STAR 140\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22COUGAR%20E-STAR%20140%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "附說明書，須自行組裝。貨運只送至一樓，偏遠地區及離島大型貨件另計運費。"
    }
  },
  {
    "id": "standingdesk-extra-20-dcbb6oa900frsk6",
    "category": "standingdesk",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "brand": "E-home",
    "model": "一片式鴨嘴斜沿雙節USB電動記憶升降桌",
    "name": "120cm USB 電動記憶升降桌",
    "price": {
      "currency": "TWD",
      "amount": 6755,
      "converted": 6755,
      "confidence": "2026-12-04 核對原商品主區公開價與供貨條件",
      "note": "2026-12-04 Yahoo購物中心同一片式鴨嘴斜沿雙節USB電動記憶升降桌公開價NT$6,755，未另扣個人券、點數與信用卡回饋。公開活動至2027-01-31T09:59:59+08:00。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DCBB6OA900FRSK6/000001_1669107568.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/E-home-%E4%B8%80%E7%89%87%E5%BC%8F%E9%B4%A8%E5%98%B4%E6%96%9C%E6%B2%BF%E9%9B%99%E7%AF%80USB%E9%9B%BB%E5%8B%95%E8%A8%98%E6%86%B6%E5%8D%87%E9%99%8D%E6%A1%8C-%E5%AF%AC120cm-%E5%85%A9%E8%89%B2%E5%8F%AF%E9%81%B8-10247534.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "120cm",
      "USB",
      "記憶升降",
      "一片式桌面",
      "桌板厚度：未標示"
    ],
    "description": "手寫或畫圖時常把前臂靠在桌緣，這款 120 公分一片式桌板採鴨嘴斜沿。雙節電動桌腳可記憶高度，另設 USB 連接埠。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/E-home-%E4%B8%80%E7%89%87%E5%BC%8F%E9%B4%A8%E5%98%B4%E6%96%9C%E6%B2%BF%E9%9B%99%E7%AF%80USB%E9%9B%BB%E5%8B%95%E8%A8%98%E6%86%B6%E5%8D%87%E9%99%8D%E6%A1%8C-%E5%AF%AC120cm-%E5%85%A9%E8%89%B2%E5%8F%AF%E9%81%B8-10247534.html"],
    "pros": [
      "桌面與升降一起到位",
      "USB 與記憶高度方便"
    ],
    "cons": [
      "桌板規格需看頁面",
      "承重不如高階雙馬達款明確"
    ],
    "bestFor": "居家辦公、雙螢幕或想久坐久站切換的人。",
    "recommendation": "補充推薦：120cm USB 電動記憶升降桌 的優勢在桌面與升降一起到位，但仍建議把桌板規格需看頁面納入取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "USB",
      "120cm",
      "記憶高度"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6384,
      "currency": "TWD",
      "converted": 6384,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1150138910&cgp=6755",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：E-home 一片式鴨嘴斜沿雙節USB電動記憶升降桌-寬120cm-兩色可選",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / E-home 一片式鴨嘴斜沿雙節USB電動記憶升降桌-寬120cm-兩色可選」最低價為 NT$6,384，最低點日期 2026-04-01。",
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
          "query": "site:reddit.com \"E-home 一片式鴨嘴斜沿雙節USB電動記憶升降桌\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22E-home%20%E4%B8%80%E7%89%87%E5%BC%8F%E9%B4%A8%E5%98%B4%E6%96%9C%E6%B2%BF%E9%9B%99%E7%AF%80USB%E9%9B%BB%E5%8B%95%E8%A8%98%E6%86%B6%E5%8D%87%E9%99%8D%E6%A1%8C%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"E-home 一片式鴨嘴斜沿雙節USB電動記憶升降桌\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22E-home%20%E4%B8%80%E7%89%87%E5%BC%8F%E9%B4%A8%E5%98%B4%E6%96%9C%E6%B2%BF%E9%9B%99%E7%AF%80USB%E9%9B%BB%E5%8B%95%E8%A8%98%E6%86%B6%E5%8D%87%E9%99%8D%E6%A1%8C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"E-home 一片式鴨嘴斜沿雙節USB電動記憶升降桌\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22E-home%20%E4%B8%80%E7%89%87%E5%BC%8F%E9%B4%A8%E5%98%B4%E6%96%9C%E6%B2%BF%E9%9B%99%E7%AF%80USB%E9%9B%BB%E5%8B%95%E8%A8%98%E6%86%B6%E5%8D%87%E9%99%8D%E6%A1%8C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"E-home 一片式鴨嘴斜沿雙節USB電動記憶升降桌\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22E-home%20%E4%B8%80%E7%89%87%E5%BC%8F%E9%B4%A8%E5%98%B4%E6%96%9C%E6%B2%BF%E9%9B%99%E7%AF%80USB%E9%9B%BB%E5%8B%95%E8%A8%98%E6%86%B6%E5%8D%87%E9%99%8D%E6%A1%8C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"E-home 一片式鴨嘴斜沿雙節USB電動記憶升降桌\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22E-home%20%E4%B8%80%E7%89%87%E5%BC%8F%E9%B4%A8%E5%98%B4%E6%96%9C%E6%B2%BF%E9%9B%99%E7%AF%80USB%E9%9B%BB%E5%8B%95%E8%A8%98%E6%86%B6%E5%8D%87%E9%99%8D%E6%A1%8C%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-costco-loctek-et200",
    "category": "standingdesk",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "Loctek",
    "model": "ET200",
    "name": "電動升降桌 白色",
    "price": {
      "currency": "TWD",
      "amount": 8999,
      "converted": 8999,
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "note": "2026-12-12 Costco好市多同ET200公開單品價NT$8,999（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hbd/hbf/261465661308958.jpg",
    "buyUrl": "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/Loctek-Adjustable-Desk-ET200-White/p/141578",
    "buyLabel": "Costco 好市多",
    "specs": [
      "桌面 120 x 60 公分",
      "升降範圍 71-121 公分",
      "承重 50 公斤",
      "桌板厚度：6mm 加厚鋼化玻璃",
      "Costco 評價 4.8 / 58 則"
    ],
    "description": "喜歡玻璃桌面的平滑觸感，可選這款 120 × 60 公分白色電動桌。桌板採 6 毫米鋼化玻璃，升降範圍為 71 至 121 公分。",
    "descriptionSources": ["https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/Loctek-Adjustable-Desk-ET200-White/p/141578"],
    "pros": [
      "Costco 58 則評論、4.8 分",
      "桌板厚度與承重資訊清楚"
    ],
    "cons": [
      "玻璃桌面較重，搬運與組裝要留意",
      "大型物件不含安裝/組裝服務"
    ],
    "bestFor": "想在 Costco 買一張完整桌面、不是單買桌腳的升降桌。",
    "recommendation": "好市多補充推薦：ET200 規格資訊完整，6mm 玻璃桌板與 50kg 承重都適合納入比較。",
    "score": 87,
    "voltage": "110V 台灣通路；需確認擺放空間與插座位置",
    "warranty": "依 Costco 好市多商品頁、品牌保固與退貨政策",
    "tags": [
      "Costco",
      "電動升降",
      "玻璃桌面"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 7199,
      "currency": "TWD",
      "converted": 7199,
      "sourceUrl": "https://radar.8890.tw/p/141578",
      "sourceTitle": "好市價雷達｜好市多 #141578 Loctek ET200 白色電動升降桌 價格走勢",
      "evidenceSnippet": "好市價雷達記錄好市多台灣 #141578（Loctek ET200 白色電動升降桌）的官網最低價為 NT$7,199，日期為 2026-09-07。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "限 ET200 白色完整升降桌，未計額外組裝費。好市多購買需會員資格，採公開網路標價，未計個人折價券、聯名卡或黑鑽會員回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Loctek ET200\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Loctek%20ET200%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Loctek ET200\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Loctek%20ET200%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Loctek ET200\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Loctek%20ET200%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Loctek ET200\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Loctek%20ET200%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Loctek ET200\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Loctek%20ET200%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-costco-backbone-dyback-lite",
    "category": "standingdesk",
    "rank": 21,
    "budget": "mid",
    "channel": "tw",
    "brand": "Backbone",
    "model": "Dyback Lite 100x60",
    "name": "Dyback Lite 電動升降桌 100 x 60 公分",
    "price": {
      "currency": "TWD",
      "amount": 6699,
      "converted": 6699,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 Costco好市多同Dyback Lite 100x60公開單品價NT$6,699（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h73/h6d/345529950470174.jpg",
    "buyUrl": "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/Backbone-Dyback-Lite-Adjustable-Desk-100-cm-X-60-cm/p/149174",
    "buyLabel": "Costco 好市多",
    "specs": [
      "100 x 60 公分",
      "升降 72-118 公分",
      "桌板厚度：未標示",
      "重量：約16.8公斤",
      "Costco 評價 5 / 14 則"
    ],
    "description": "書櫃和窗邊只剩一公尺寬的工作區，可放進這款 100 × 60 公分電動小桌。桌高可在 72 至 118 公分之間電動調整。",
    "descriptionSources": ["https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/Backbone-Dyback-Lite-Adjustable-Desk-100-cm-X-60-cm/p/149174"],
    "pros": [
      "完整桌面方案",
      "好市多正常新品頁"
    ],
    "cons": [
      "桌板厚度未標示需確認",
      "夾螢幕支架前要看承重與厚度"
    ],
    "bestFor": "想從好市多買完整電動升降桌的人",
    "recommendation": "好市多補充推薦：Dyback Lite 電動升降桌 100 x 60 公分 評價不錯，補進升降桌分類作為 Costco 候選比較。",
    "score": 84,
    "voltage": "通路頁未標示；升降桌需確認電源線、承重與插座位置",
    "warranty": "依 Costco 好市多商品頁與品牌保固標示",
    "tags": [
      "Costco",
      "好市多",
      "100x60",
      "小空間",
      "桌板厚度未標示"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5299,
      "currency": "TWD",
      "converted": 5299,
      "sourceUrl": "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/Backbone-Dyback-Lite-Adjustable-Desk-100-cm-X-60-cm/p/149174",
      "sourceTitle": "Costco 好市多｜Backbone Dyback Lite 100x60",
      "evidenceSnippet": "2026-12-03 查核 Costco 好市多 商品 149174（Backbone Dyback Lite 100x60），同款新品公開單件價 NT$5,299，當時可下單。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限 100 × 60 公分線上含運價。好市多需會員資格，當時單件折 1,400 元，非專屬個人折價。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Backbone Dyback Lite 100x60\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Backbone%20Dyback%20Lite%20100x60%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Backbone Dyback Lite 100x60\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Backbone%20Dyback%20Lite%20100x60%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Backbone Dyback Lite 100x60\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Backbone%20Dyback%20Lite%20100x60%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Backbone Dyback Lite 100x60\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Backbone%20Dyback%20Lite%20100x60%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Backbone Dyback Lite 100x60\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Backbone%20Dyback%20Lite%20100x60%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-costco-flexispot-get156e",
    "category": "standingdesk",
    "rank": 22,
    "budget": "mid",
    "channel": "tw",
    "brand": "FlexiSpot",
    "model": "GET156E-14070",
    "name": "GET156E 140 x 70 公分電動升降桌",
    "price": {
      "currency": "TWD",
      "amount": 5699,
      "converted": 5699,
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "2026-12-28 Costco好市多同GET156E-14070公開單品價NT$5,699（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h8a/h61/386020263100446.jpg",
    "buyUrl": "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/FlexiSpot-Adjustable-Desk-GET156E-14070/p/156015",
    "buyLabel": "Costco 好市多",
    "specs": [
      "桌面長 140 x 寬 70 cm，鋼製桌架與刨花板桌面。",
      "兩節立柱，升降範圍 73.5 至 117 cm，可記憶四組高度，遇阻回退。",
      "承重：最高 50 kg，商品重量 35 kg。",
      "桌板厚度：1.8cm",
      "附杯托、耳機掛鉤及理線設計。"
    ],
    "description": "將外接螢幕放在桌後、前方留給鍵盤與手寫板，140 × 70 公分桌面可兼顧兩種工作。電動升降範圍為 73.5 至 117 公分。",
    "descriptionSources": [
      "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/FlexiSpot-Adjustable-Desk-GET156E-14070/p/156015"
    ],
    "pros": [
      "四組記憶高度方便家人輪流使用。",
      "好市多列明含到府配送及基本組裝。"
    ],
    "cons": [
      "桌板為刨花板，安裝螢幕支架前要確認夾具範圍、受力面及桌緣結構。",
      "最低桌高 73.5 公分，坐姿時手肘較低的人宜先試量。"
    ],
    "bestFor": "想從好市多買完整電動升降桌的人",
    "recommendation": "把鍵盤放在 73.5 公分高的桌面試打，確認坐姿時肩膀能放鬆。桌機和多螢幕若都上桌，請連同支架核算 50 公斤承重，升到 117 公分時也要保留線材餘量。",
    "score": 85,
    "voltage": "100-240V / 50-60Hz",
    "warranty": "依 Costco 好市多商品頁與品牌保固標示",
    "tags": [
      "Costco",
      "好市多",
      "140x70",
      "50kg承重",
      "桌板厚度1.8cm",
      "四段記憶"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4289,
      "currency": "TWD",
      "converted": 4289,
      "sourceUrl": "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/FlexiSpot-Adjustable-Desk-GET156E-14070/p/156015",
      "sourceTitle": "Costco 好市多：FlexiSpot 電動升降桌 GET156E-14070 | Costco 好市多",
      "evidenceSnippet": "Costco 好市多於 2026-08-03 顯示同型號可信新品公開價 NT$4,289，低於既有史低 NT$5,489。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-08-03",
      "note": "採用 Costco 好市多當日可購商品的同型號新品公開價；不含會員券、點數、信用卡回饋、二手、福利、展示、拆封或整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"FlexiSpot GET156E-14070\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22FlexiSpot%20GET156E-14070%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"FlexiSpot GET156E-14070\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22FlexiSpot%20GET156E-14070%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"FlexiSpot GET156E-14070\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22FlexiSpot%20GET156E-14070%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"FlexiSpot GET156E-14070\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22FlexiSpot%20GET156E-14070%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"FlexiSpot GET156E-14070\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22FlexiSpot%20GET156E-14070%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "好市多大型物件直送含基本組裝，限原箱配件安裝定位，不含拆門及離島配送。額外搬運或施工另詢費用。"
    }
  },
  {
    "id": "standingdesk-backbone-dyback-craft",
    "category": "standingdesk",
    "rank": 23,
    "budget": "premium",
    "channel": "tw",
    "brand": "Backbone",
    "model": "Dyback Craft",
    "name": "Dyback Craft 實木電動升降桌",
    "price": {
      "currency": "TWD",
      "amount": 24400,
      "converted": 24400,
      "confidence": "Backbone 台灣官方 2026-07-24 公開訂製價"
    },
    "image": "https://cdn-general.cybassets.com/media/W1siZiIsIjExNTM0L3Byb2R1Y3RzLzY2Njk0NjM5LzE3NzM4MjQ5MzNfMTBiMjgxNWNkMGNiMGZjNzBlZmMuanBlZyJdLFsicCIsInRodW1iIiwiNjAweDYwMCJdXQ.jpeg?sha=ada726cb8a152221",
    "buyUrl": "https://www.backbone.tw/products/dyback-craft",
    "buyLabel": "Backbone 台灣官方",
    "specs": [
      "桌板厚度：未標示",
      "北美赤楊木實木桌板：120 x 70 cm 或 150 x 75 cm",
      "雙馬達 / 置中式三節升降柱",
      "高度：66～131 ± 0.5 cm（含桌板）",
      "動態承重：120 kg",
      "四組高度記憶 / 升降速度 26 mm/s",
      "噪音：<55 dBA",
      "電源：110～240VAC、50/60Hz"
    ],
    "description": "想保留實木觸感又常切換工作姿勢，北美赤楊木桌板搭配雙馬達與三節升降柱，可記憶四組高度，有兩種桌面尺寸可選。",
    "descriptionSources": ["https://www.backbone.tw/products/dyback-craft"],
    "pros": [
      "實木桌板、120kg 承重與雙馬達",
      "官方到府組裝，桌架與電機五年保固"
    ],
    "cons": [
      "桌板厚度未標示，訂購前需向官方確認",
      "官方即時頁標示交期約 45 個工作天，天候可能再延長漆面乾燥時間；客製加工會影響退貨權利"
    ],
    "bestFor": "重視實木材質、承重與到府安裝，且能接受訂製交期的工作空間。",
    "recommendation": "實木高階補充選擇；購買前應確認桌板厚度、尺寸、搬運路徑、客製退貨限制與螢幕支架夾具相容性。",
    "score": 86,
    "voltage": "110～240VAC、50/60Hz",
    "warranty": "桌架與電機 5 年官方保固",
    "tags": [
      "2026新品",
      "實木桌板",
      "雙馬達",
      "120kg承重",
      "到府安裝"
    ],
    "releaseDate": "2026",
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
      "checkedAt": "2026-07-24",
      "note": "Dyback Craft 於 2026-04-17 由 Backbone 官方發表；已查官方商品頁、BigGo、FindPrice 與 LBJ，未找到同尺寸、同桌板與同服務內容可公開重現的可信新品歷史最低價，官方現價 NT$24,400 不直接視為歷史最低價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Backbone Dyback Craft\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Backbone%20Dyback%20Craft%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Backbone Dyback Craft\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Backbone%20Dyback%20Craft%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Backbone Dyback Craft\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Backbone%20Dyback%20Craft%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Backbone Dyback Craft\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Backbone%20Dyback%20Craft%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Backbone Dyback Craft\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Backbone%20Dyback%20Craft%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-ikea-trotten-79621898",
    "category": "standingdesk",
    "rank": 24,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "IKEA",
    "model": "TROTTEN 796.218.98",
    "name": "TROTTEN 電動升降工作桌 160x80cm",
    "price": {
      "currency": "TWD",
      "amount": 7999,
      "converted": 7999,
      "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
      "note": "台灣 IKEA 同商品編號 796.218.98 且可線上購買。採一般售價 NT$7999，未扣卡友價。",
      "basis": "retailer_current"
    },
    "image": "https://www.ikea.com/us/en/images/products/trotten-spr-79621898__1517363_pe1012267_s5.jpg?f=s",
    "buyUrl": "https://www.ikea.com.tw/zh/products/office-workspace/office-desks-and-tables/trotten-spr-79621898",
    "buyLabel": "IKEA 台灣官方",
    "specs": [
      "桌面：160 x 80 cm；桌板厚度：2.0 cm",
      "高度：71–118 cm；最大承重：50 kg",
      "組合產品編號 796.218.98：電動底框 405.984.03 + 桌面 406.134.51",
      "桌面：密集板、美耐皿箔皮、塑膠邊；桌架：鋼質粉體塗裝",
      "輸入 AC 100–240V、50/60Hz、2.0A；電源供應器 DC 29V、1.8A",
      "待機功耗 0.35W；運轉音約 50dB",
      "符合 EN 527-2 辦公用途安全、耐用與穩定要求"
    ],
    "description": "辦公室要讓不同同事輪用座位，這款白色電動桌可從 71 升到 118 公分。160 × 80 公分桌面能攤開報表和大型資料夾。",
    "descriptionSources": ["https://www.ikea.com.tw/zh/products/office-workspace/office-desks-and-tables/trotten-spr-79621898"],
    "pros": [
      "160x80cm 桌面與 NT$7,999 定價具高 CP 值",
      "AC 100–240V、約 50dB 與 0.35W 待機規格可核對",
      "EN 527-2 辦公測試與 TROTTEN 10 年品質保證"
    ],
    "cons": [
      "50kg 承重低於部分雙馬達競品，重型多螢幕配置需先加總重量",
      "官方未標示高度記憶功能，不應自行宣稱",
      "兩包裝總淨重約 40.08kg，搬運與組裝需預留人力空間"
    ],
    "bestFor": "想用萬元內預算取得 160x80cm 大桌面、跨電壓電源與長保固，設備總重不超過 50kg 的居家或辦公使用者。",
    "recommendation": "萬元內大桌面補強；價格、2cm 桌板、供電與保固證據完整，但重型螢幕與多支架配置要先核算 50kg 承重。",
    "score": 86,
    "voltage": "AC 100–240V、50/60Hz、2.0A；電源供應器 DC 29V、1.8A",
    "warranty": "IKEA TROTTEN 系列 10 年品質保證",
    "tags": [
      "新品",
      "160x80cm",
      "電動升降",
      "50kg承重",
      "桌板厚2cm",
      "10年保固"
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
      "note": "已查 IKEA 台灣官方 exact-combination 頁、底框與桌面組件頁、BigGo、FindPrice 與 LBJ；只取得組合現價與無關 numeric-token 結果，未找到相同底框、桌面與 160x80 規格的可重現歷史價格，因此不以官方現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"IKEA TROTTEN 796.218.98\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22IKEA%20TROTTEN%20796.218.98%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"IKEA TROTTEN 796.218.98\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22IKEA%20TROTTEN%20796.218.98%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"IKEA TROTTEN 796.218.98\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22IKEA%20TROTTEN%20796.218.98%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"IKEA TROTTEN 796.218.98\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22IKEA%20TROTTEN%20796.218.98%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"IKEA TROTTEN 796.218.98\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22IKEA%20TROTTEN%20796.218.98%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-ikea-travsport-79620950",
    "category": "standingdesk",
    "rank": 25,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "IKEA",
    "model": "TRAVSPORT 796.209.50",
    "name": "TRAVSPORT 電動升降工作桌 120x70cm",
    "price": {
      "currency": "TWD",
      "amount": 7999,
      "converted": 7999,
      "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
      "note": "台灣 IKEA 同商品編號 796.209.50 且可線上購買。採一般售價 NT$7999，未扣卡友價。",
      "basis": "retailer_current"
    },
    "image": "https://www.ikea.com/us/en/images/products/travsport-spr-79620950__1545052_pe1019554_s5.jpg?f=s",
    "buyUrl": "https://www.ikea.com.tw/zh/products/home-workspace/home-desks/travsport-spr-79620950",
    "buyLabel": "IKEA 台灣官方",
    "specs": [
      "桌面：120 x 70 cm；桌板厚度：未標示",
      "高度：72–117 cm；最大承重：50 kg",
      "單馬達升降；碰撞偵測會停止並反向 30–50mm",
      "兒童鎖、後方理線、上層置物架",
      "組合產品編號 796.209.50：桌面 106.204.53 + 電動底框 206.204.43",
      "AC 100–240V / 50–60Hz；變壓器輸出 DC 29V / 1.8A；待機 0.35W",
      "符合 ANSI/BIFMA X6.5 與 EN 527 安全、耐用及穩定要求"
    ],
    "description": "家中書桌也供孩子使用，可用兒童鎖避免誤觸升降控制。120 × 70 公分橡木紋桌面搭配上層置物架，後方留有理線空間。",
    "descriptionSources": ["https://www.ikea.com.tw/zh/products/home-workspace/home-desks/travsport-spr-79620950"],
    "pros": [
      "NT$7,999、120x70cm 與官方現貨，適合萬元內完整工作站",
      "碰撞偵測與兒童鎖比純升降入門款更完整",
      "置物架與後方理線有利小空間整理"
    ],
    "cons": [
      "50kg 承重低於部分雙馬達競品，重型多螢幕配置需先加總重量",
      "桌板厚度未標示，使用夾桌式螢幕支架前需向官方確認",
      "單馬達且官方未標示高度記憶，不應自行假設具備"
    ],
    "bestFor": "想在萬元內取得安全機制、理線與置物架，且設備總重不超過 50kg 的居家工作者。",
    "recommendation": "小空間升降桌補強：官方現貨、碰撞偵測與兒童鎖具差異化；使用螢幕懸臂前務必先確認桌板厚度與夾具相容性。",
    "score": 87,
    "voltage": "AC 100–240V / 50–60Hz；變壓器輸出 DC 29V / 1.8A",
    "warranty": "依 IKEA 台灣工作桌與電動底框品質保證條款",
    "tags": [
      "新品",
      "120x70cm",
      "電動升降",
      "50kg承重",
      "碰撞偵測",
      "兒童鎖"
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
      "checkedAt": "2026-07-31",
      "note": "已查 IKEA 台灣 official exact-combination 頁與公開比價資料；NT$7,999 是本次可購現價，尚無可重現的同組合歷史價格，因此不以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"IKEA TRAVSPORT 796.209.50\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22IKEA%20TRAVSPORT%20796.209.50%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"IKEA TRAVSPORT 796.209.50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22IKEA%20TRAVSPORT%20796.209.50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"IKEA TRAVSPORT 796.209.50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22IKEA%20TRAVSPORT%20796.209.50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"IKEA TRAVSPORT 796.209.50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22IKEA%20TRAVSPORT%20796.209.50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"IKEA TRAVSPORT 796.209.50\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22IKEA%20TRAVSPORT%20796.209.50%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-backbone-allround-941",
    "category": "standingdesk",
    "rank": 26,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Backbone",
    "model": "Allround Desk 941.0",
    "name": "Allround Desk 鷗圓電動升降桌 夜霧檀棕",
    "price": {
      "currency": "TWD",
      "amount": 9980,
      "converted": 9980,
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對同款主商品售價及購買條件",
      "note": "Backbone 官方商城請選「夜霧檀棕」941.0，單桌 NT$9,980，不含加購配件。通常下單後 1–3 個工作天出貨，再約 2–5 個工作天配送。"
    },
    "image": "https://cdn-general.cybassets.com/media/W1siZiIsIjExNTM0L3Byb2R1Y3RzLzQyMjY0ODcyLzE2OTQ3NjcwMzRfYWI3ODRhMzVhZTY3YTNjZjcxOTQucG5nIl0sWyJwIiwidGh1bWIiLCI2MDB4NjAwIl1d.png?sha=2abcf9cc505bac65",
    "buyUrl": "https://www.backbone.tw/products/allrounddesk",
    "buyLabel": "Backbone 台灣官方",
    "specs": [
      "桌面：130 x 70 cm",
      "桌板厚度：1.8 cm",
      "高度：72–116 cm",
      "單馬達（依官方說明書組裝圖與電機 1 故障碼判讀）／四組高度記憶",
      "靜態承重：100 kg；動態承重：70 kg（PChome Backbone 官方直營頁）",
      "升降運轉音：<50 dB；遇阻回彈約 3 cm、10 段靈敏度",
      "雙拼低甲醛美耐皿系統板；CARB 認證、CNS F1 等級；MIT 鐵件"
    ],
    "description": "夜霧檀棕色桌面寬 130 公分、深 70 公分。常在手寫、打字與站立簡報間切換，可用四組記憶叫出各自慣用的桌高。",
    "descriptionSources": [
      "https://www.backbone.tw/products/allrounddesk"
    ],
    "pros": [
      "130x70cm 桌面比既有 Dyback Lite 100x60 更適合單螢幕加筆電配置",
      "1.8cm 桌板、四組記憶、遇阻回彈與 <50dB 規格都有可核對來源",
      "夜霧檀棕目前有台灣 exact-color 新品通路，官方 SKU 與庫存邊界可確認"
    ],
    "cons": [
      "單馬達；Mobile01 僅 1 位 exact-product 現場試用者回報升降時拼接處明顯晃動，聲音較大且速度較慢，未達集中負評門檻",
      "雙拼桌板有接縫，重視高位穩定或重型多螢幕者應先到門市實際升降測試",
      "官方商品頁與說明書未標示輸入電壓，安裝前需核對變壓器銘牌與插座"
    ],
    "bestFor": "預算約一萬元、想要 130x70cm 北歐雙拼桌面與高度記憶，設備未達重型多螢幕等級，並願意先確認單馬達穩定感的人。",
    "recommendation": "設計取向的萬元內補充選擇；相較 Dyback Lite 提供更實用桌面，相較 iRocks D01 價格更低，但單馬達晃動候選需透明揭露，不列 Top Pick。",
    "score": 85,
    "voltage": "Backbone 官方商品頁與說明書未標示輸入電壓；台灣官方通路販售，安裝前確認變壓器銘牌與插座",
    "warranty": "Backbone 官方非人為故障保固為桌框 5 年、馬達 2 年、桌板功能 1 年。桌板外觀磨損與刮傷不保。",
    "tags": [
      "130x70cm",
      "夜霧檀棕",
      "四組記憶",
      "單馬達",
      "靜態100kg",
      "桌板厚1.8cm"
    ],
    "releaseDate": "2023",
    "historicalLow": {
      "status": "found",
      "amount": 8900,
      "currency": "TWD",
      "converted": 8900,
      "sourceUrl": "https://www.zeczec.com/projects/mindcase-allround-desk",
      "sourceTitle": "嘖嘖｜Allround Desk 鷗圓電動升降桌｜萬元內輕鬆入手！告別久坐魔咒，打造你的專屬高效工作『站』",
      "evidenceSnippet": "官方募資頁的夜霧檀棕單入超早鳥方案為 NT$8,900，內容明列 Allround Desk 夜霧檀棕 1 台，且已有實際贊助紀錄。",
      "sourceKind": "official_sale",
      "confidence": "high",
      "checkedAt": "2026-08-11",
      "note": "採 exact-color 單台公開方案；雙入超早鳥 NT$17,400 雖平均每台 NT$8,700，但必須一次購買兩台，依規則排除套組條件。現價 NT$9,980 不用來反推史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Backbone Allround Desk 941.0\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Backbone%20Allround%20Desk%20941.0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Backbone Allround Desk 941.0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Backbone%20Allround%20Desk%20941.0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Backbone Allround Desk 941.0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Backbone%20Allround%20Desk%20941.0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Backbone Allround Desk 941.0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Backbone%20Allround%20Desk%20941.0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Backbone Allround Desk 941.0\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Backbone%20Allround%20Desk%20941.0%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "新竹物流送至一樓或管理室，須自行組裝。其他配送需求請先洽原廠。"
    }
  },
  {
    "id": "standingdesk-funte-force-200x90",
    "category": "standingdesk",
    "rank": 27,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "FUNTE",
    "model": "Force 200x90",
    "name": "Force 200 x 90 cm 四柱四馬達大型電動升降桌",
    "price": {
      "currency": "TWD",
      "amount": 31300,
      "converted": 31300,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 31,300，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "image": "https://i2.momoshop.com.tw/1776874802/goodsimg/0013/206/513/13206513_R_m.webp",
    "buyUrl": "https://www.momoshop.com.tw/product/13206513",
    "buyLabel": "momo購物網（價格與供貨待確認）",
    "installation": {
      "status": "excluded",
      "note": "FUNTE 官方頁將 Force 列為自行組裝，到府安裝需另加購，重型桌安裝服務為 NT$2,500 起；上樓費與特殊搬運另計。"
    },
    "specs": [
      "桌面：寬 200 x 深 90 cm；桌板厚度：原廠現行蜂巢板 4 cm，纖維板 2.5 cm，舊通路版本下單前請確認",
      "四柱四馬達。原通路記錄耐重 200 kg，原廠現行款標示 260 kg，尚待核對版本及負載條件。",
      "桌架升降範圍：60.5-125.5 cm（不含桌板）",
      "四段高度記憶、上下限設定、按鍵鎖定與安全防夾",
      "附藏線掛布；200 x 90 cm 屬訂製尺寸，官方標示約 35 天"
    ],
    "description": "剪輯台需要同時放下多台螢幕、混音器與監聽喇叭，200 × 90 公分桌面方便分區配置。四柱四馬達帶動升降，能記憶四種高度。",
    "descriptionSources": [
      "https://www.momoshop.com.tw/product/13206513",
      "https://www.funtetw.com/pages/1111"
    ],
    "pros": [
      "四柱四馬達與高承重較適合大型桌面及重型設備",
      "60.5-125.5 cm 桌架高度兼顧較低坐姿與站姿",
      "FUNTE 台灣官方提供五年保固與付費到府安裝"
    ],
    "cons": [
      "200 x 90 cm 需要大空間，門寬、電梯與搬運動線要先確認",
      "此尺寸通常需訂製約 35 天，不屬快速到貨款",
      "四柱結構可能壓縮腿部活動範圍，購買前最好實際確認常用坐姿高度"
    ],
    "bestFor": "需要 200 cm 大桌面、四柱穩定性與多螢幕／重型設備承載能力的工作室、會議空間或高階桌面配置。",
    "recommendation": "大型四柱升降桌適合有多台設備的工作室。舊賣場和現行原廠標示的承重不同，請先確認實際桌架版本、板材與厚度，再評估夾具開口、走線和搬運動線。",
    "score": 89,
    "voltage": "AC 110V、50/60Hz；FUNTE 官方 Force 說明書第 18 頁",
    "warranty": "FUNTE 台灣官方標示桌架與馬達五年保固",
    "tags": [
      "200x90cm",
      "四柱四馬達",
      "蜂巢板",
      "台灣品牌",
      "大型工作站"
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
      "note": "已查 FUNTE 官方 Force 頁、momo 品號 13206513、Fin Shop 與 exact-model 價格搜尋；不同桌板材質及尺寸不可互比，本輪未找到具日期且可重現的 200 x 90 cm 蜂巢板可信新品歷史低點。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"FUNTE Force 200x90\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22FUNTE%20Force%20200x90%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"FUNTE Force 200x90\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22FUNTE%20Force%20200x90%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"FUNTE Force 200x90\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22FUNTE%20Force%20200x90%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"FUNTE Force 200x90\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22FUNTE%20Force%20200x90%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"FUNTE Force 200x90\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22FUNTE%20Force%20200x90%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "standingdesk-cougar-e-odyssey-150",
    "category": "standingdesk",
    "brand": "COUGAR",
    "model": "CGR-E-ODYSSEY150",
    "name": "E-ODYSSEY 150×70 雙馬達旗艦電動升降桌（附洞洞板與配件）",
    "rank": 28,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 22790,
      "converted": 22790,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome CGR-E-ODYSSEY150 品號公開折扣價 NT$22,790。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "excluded",
      "note": "標準商品需DIY組裝；宅配一樓、上樓與到府組裝屬另行報價服務，可能有偏遠加價。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DCBB6OA900I85QU/000001_1793329105.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBB6O-A900I85QU",
    "buyLabel": "PChome",
    "specs": [
      "桌面：150×70cm；雙電動馬達",
      "桌板厚度：2.5cm",
      "高度：官網73–118cm（標示含桌板）；手冊寫需另加桌板厚度，購前向台灣客服確認",
      "承重：桌面100kg；兩側平台與洞洞板各限重5kg",
      "2組記憶高度；健康模式；遇阻停止與陀螺儀偏斜保護",
      "人體工學扶手兼抽屜；隱藏理線槽與耳機掛鉤",
      "洞洞板附筆筒×1、耳機支架×2、遊戲控制器支架×2、掛鉤×6、磁鐵×5、儲物槽×3",
      "完整產品尺寸：寬168.9×深75.8×高151.6cm（含層架等結構，依官方）",
      "重量：57.3kg（不含包裝）；建議兩人安裝",
      "供電：100–240V AC；頻率未標示，台灣通路公司貨",
      "保固：電動桌腳5年、電子零件2年；保留購買憑證"
    ],
    "description": "想把控制器和耳機從鍵盤旁移開，可掛到桌後洞洞板，兩側平台另放喇叭。150 × 70 公分主桌面採雙馬達升降，扶手還能當抽屜。",
    "descriptionSources": [
      "https://cougargaming.com/tw/products/desks/e-odyssey/",
      "https://24h.pchome.com.tw/prod/DCBB6O-A900I85QU"
    ],
    "pros": [
      "桌厚2.5cm、雙馬達與100kg桌面承重",
      "附洞洞板及多種收納配件，不需另購基本配件",
      "台灣官方有保固、售後及付費組裝管道"
    ],
    "cons": [
      "完整結構寬168.9cm、淨重57.3kg，需預留搬運與安裝空間",
      "高度是否含桌板的官網與手冊說法不同，需購前確認",
      "只有2組記憶；上樓、偏遠與到府組裝可能加價"
    ],
    "bestFor": "需要洞洞板收納、多螢幕與雙馬達電動升降的電競或創作工作站。",
    "recommendation": "收納電競推薦：需要洞洞板和兩側平台可評估；先核對站姿手肘高度、門寬與桌面夾具干涉，勿將單純新配備視為現售舊桌必須汰換。",
    "score": 84,
    "voltage": "100–240V AC；官方未標示頻率，台灣PChome新品通路。",
    "warranty": "COUGAR台灣官方：電動桌腳5年、電子零件2年，其他部位與適用條件依台灣供應商；需保留購買證明。",
    "tags": [
      "雙馬達",
      "洞洞板",
      "桌厚2.5cm",
      "收納電競推薦"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 19390,
      "currency": "TWD",
      "converted": 19390,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DCBB6O-A900I85QU",
      "sourceTitle": "Lowcast 比價趨勢｜PChome COUGAR CGR-E-ODYSSEY150 電動升降電競桌",
      "evidenceSnippet": "PChome DCBB6O-A900I85QU 的 COUGAR CGR-E-ODYSSEY150 電動升降電競桌，Lowcast 共記錄 93 天，2026-11-11 的價格為期間最低 NT$19,390。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "核對 E-ODYSSEY 的 150 × 70 公分完整桌款，未混入單售桌架。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-11-04",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"CGR-E-ODYSSEY150\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22CGR-E-ODYSSEY150%22%20site%3Areddit.com"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"CGR-E-ODYSSEY150\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22CGR-E-ODYSSEY150%22%20site%3Amobile01.com"
        }
      ]
    }
  }
]);
})();
