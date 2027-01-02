(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("wifi", [
  {
    "id": "wifi-asus-zenwifi-bd5-2pack",
    "category": "wifi",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "brand": "ASUS",
    "model": "ZenWiFi BD5 2入",
    "name": "BE5000 雙頻 Wi-Fi 7 AiMesh 網狀路由器二入組",
    "price": {
      "currency": "TWD",
      "amount": 5999,
      "converted": 5999,
      "confidence": "PChome 2026-07-27 exact-model 公開價"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBC0ZA900I6OJ2/000001_1753174386.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBC0Z-A900I6OJ2",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE5000 雙頻",
      "Mesh：支援 AiMesh，二入組可直接全屋串接",
      "2.5G WAN/LAN x 2；支援有線回程"
    ],
    "description": "客廳和書房之間已埋網路線，可把兩台雙頻 Wi-Fi 7 路由器分開放，用有線回程串成 AiMesh。每台有兩個 2.5G 網路埠。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DSBC0Z-A900I6OJ2"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "PChome exact-model 新品頁，價格、圖片與庫存可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想買 2 台起步串接、重視台灣售後與設定穩定的一般家庭。",
    "recommendation": "綜合推薦：二入價格接近單顆中高階路由器，AiMesh 擴充彈性與 ASUS 台灣售後都成熟，最符合 2-3 台串接需求。",
    "score": 94,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "PChome 商品頁標示原廠 3 年保固",
    "tags": [
      "綜合推薦",
      "Mesh",
      "二入組",
      "ASUS"
    ],
    "releaseDate": "2025-01",
    "historicalLow": {
      "status": "found",
      "amount": 4111,
      "currency": "TWD",
      "converted": 4111,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1256976430&cgp=5999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【ASUS 華碩】ZenWiFi BD5 BE5000 網狀路由器 (白 -2入) 四核心 WIFI7 AiMesh 隱藏天線x4",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【ASUS 華碩】ZenWiFi BD5 BE5000 網狀路由器 (白 -2入) 四核心 WIFI7 AiMesh 隱藏天線x4」最低價為 NT$4,111，最低點日期 2025-11-07。",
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
          "query": "site:reddit.com \"ASUS ZenWiFi BD5 2入\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20ZenWiFi%20BD5%202%E5%85%A5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS ZenWiFi BD5 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20ZenWiFi%20BD5%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS ZenWiFi BD5 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20ZenWiFi%20BD5%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS ZenWiFi BD5 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20ZenWiFi%20BD5%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS ZenWiFi BD5 2入\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20ZenWiFi%20BD5%202%E5%85%A5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-tplink-deco-be25-2pack",
    "category": "wifi",
    "rank": 2,
    "budget": "mid",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Deco BE25 2入",
    "name": "BE5000 雙頻 Wi-Fi 7 真 Mesh 網狀路由器二入組",
    "price": {
      "currency": "TWD",
      "amount": 5699,
      "converted": 5699,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "note": "2026-12-25 PChome 同Deco BE25 2入公開價NT$5,699，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBC1TA900I6ACS/000001_1771826403.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBC1T-A900I6ACS",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE5000 雙頻",
      "Mesh：支援 Deco Mesh，二入組",
      "2.5G/Gigabit 依商品頁"
    ],
    "description": "狹長公寓的光纖入口在客廳，後方臥室卻常收不到訊號，可把兩台 BE5000 雙頻 Wi-Fi 7 節點分置客廳與走廊，組成 Deco Mesh。",
    "descriptionSources": ["https://www.tp-link.com/tw/home-networking/deco/deco-be25/", "https://24h.pchome.com.tw/prod/DSBC1T-A900I6ACS"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想用 Deco App 快速完成全屋 Mesh、預算希望壓在中階的人。",
    "recommendation": "Mesh CP 推薦：Deco 系列設定門檻低，二入組價格漂亮，適合公寓或中小透天先買 2 台測覆蓋。",
    "score": 92,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "二入組",
      "CP 值",
      "TP-Link"
    ],
    "releaseDate": "2024-09",
    "historicalLow": {
      "status": "found",
      "amount": 5299,
      "currency": "TWD",
      "converted": 5299,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSBC1T-A900I6ACS",
      "sourceTitle": "PChome 24h 購物｜TP-Link Deco BE25 2入 BE5000 兩入組",
      "evidenceSnippet": "2026-11-30、2026-12-01 在 PChome DSBC1T-A900I6ACS 查得 TP-Link Deco BE25 2入（BE5000 兩入組）的單件公開價為 NT$5,299，當時可加入購物車。同日通路 API 價格相符，可宅配，庫存均為 1 件。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-17",
      "note": "採同一刊登可查的歷次新品單件價。未計入個人券、點數、信用卡回饋或贈品價值。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TP-Link Deco BE25 2入\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TP-Link%20Deco%20BE25%202%E5%85%A5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TP-Link Deco BE25 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TP-Link%20Deco%20BE25%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TP-Link Deco BE25 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TP-Link%20Deco%20BE25%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TP-Link Deco BE25 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TP-Link%20Deco%20BE25%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TP-Link Deco BE25 2入\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TP-Link%20Deco%20BE25%202%E5%85%A5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSBC1T-A900I6ACS",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-dlink-m36-3pack",
    "category": "wifi",
    "rank": 3,
    "budget": "mid",
    "channel": "tw",
    "brand": "D-Link",
    "model": "M36 3入",
    "name": "BE3600 Wi-Fi 7 無線 Mesh 路由器三入組",
    "price": {
      "currency": "TWD",
      "amount": 7380,
      "converted": 7380,
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對同款主商品售價及購買條件",
      "note": "名人 3C 品號 040609817175 為 M36-3W 三入組，整組 NT$7,380。可加入購物車，未標明現貨數量或出貨日。"
    },
    "image": "https://www.mren.com.tw/product/pic/04/06/040609817175o.jpg",
    "buyUrl": "https://www.mren.com.tw/product/show.php?id=040609817175",
    "buyLabel": "名人 3C 量販",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻",
      "Mesh：支援 AQUILA PRO AI Mesh，三入組",
      "每台 1 個 2.5G WAN 埠及 3 個 2.5G LAN 埠"
    ],
    "description": "透天厝想讓三個樓層都設有無線網路，可用這套三入組分層布建。雙頻 Wi-Fi 7 節點採 AQUILA PRO AI Mesh，擺放時須考慮樓板阻隔。",
    "descriptionSources": [
      "https://www.unitech.com.tw/product-detail.aspx?ID=44184",
      "https://www.mren.com.tw/product/show.php?id=040609817175"
    ],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "一開始就確定要買 3 台、需要跨樓層或多隔間覆蓋的人。",
    "recommendation": "三入推薦：台灣通路常見，三入組不用再分次加購，適合你提到的 2-3 台串接情境。",
    "score": 90,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "名人 3C 標示 M36-3W 保固一年，實際範圍依台灣原廠公告。",
    "tags": [
      "Mesh",
      "三入組",
      "D-Link",
      "全屋"
    ],
    "releaseDate": "2025-09-26",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ D-Link M36 3入: Yahoo拍賣 - 風和網通 (4492個評價) D-Link M36 BE3600 Wi-Fi 7 無線Mesh路由器(3入)【風和網通】 非採用通路或含排除條件；BigGo DRAFJ6-A900JL8Q9: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/DRAFJ6-A900JL8Q9/product?p=1；BigGo D-Link M36 3入: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/D-Link%20M36%203%E5%85%A5/product?p=1。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"D-Link M36 3入\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22D-Link%20M36%203%E5%85%A5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"D-Link M36 3入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22D-Link%20M36%203%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"D-Link M36 3入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22D-Link%20M36%203%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"D-Link M36 3入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22D-Link%20M36%203%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"D-Link M36 3入\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22D-Link%20M36%203%E5%85%A5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "未標示到府安裝，需自行配置三個節點，另確認插座與有線回程的布線需求。"
    }
  },
  {
    "id": "wifi-asus-rt-be58u-v2",
    "category": "wifi",
    "rank": 4,
    "budget": "mid",
    "channel": "tw",
    "brand": "ASUS",
    "model": "RT-BE58U V2",
    "name": "BE3600 雙頻 Wi-Fi 7 AiMesh 可擴充路由器",
    "price": {
      "currency": "TWD",
      "amount": 3999,
      "converted": 3999,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "PChome 24h RT-BE58U V2 單件 NT$3,999。V2 雙頻單機。未扣點數、個人券或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFLPA900JKWXK/000001_1783555436.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFLT-A900JW0B0",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻",
      "Mesh：支援 AiMesh，可日後加購節點",
      "Gigabit 有線埠"
    ],
    "description": "小宅先以一台雙頻 Wi-Fi 7 路由器供手機和筆電上網，日後搬家可加購相容的 AiMesh 節點。此為 V2 硬體，更新時要選對應韌體。",
    "descriptionSources": ["https://www.asus.com/tw/networking-iot-servers/wifi-7/all-series/rt-be58u/helpdesk_bios?model2Name=RT-BE58U", "https://24h.pchome.com.tw/prod/DRAFLT-A900JW0B0"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "小家庭先買單台，之後視訊號再補 ASUS AiMesh 節點。",
    "recommendation": "單台 CP 推薦：價格低、韌體成熟、可 AiMesh 擴充，比不能串接的入門款更有長期彈性。",
    "score": 89,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "PChome 台灣商品頁列原廠三年保固，範圍依 ASUS 台灣保固條款。",
    "tags": [
      "AiMesh",
      "單台",
      "CP 值",
      "ASUS"
    ],
    "releaseDate": "2026-03",
    "historicalLow": {
      "status": "found",
      "amount": 3515,
      "currency": "TWD",
      "converted": 3515,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/ASUS-%E8%8F%AF%E7%A2%A9-RT-BE58U-V2-BE3600-%E9%9B%99%E9%A0%BB-Wi-Fi-7-%E5%8F%AF%E6%93%B4%E5%85%85%E5%BC%8F%E8%B7%AF%E7%94%B1%E5%99%A8-12005854.html",
      "sourceTitle": "Yahoo 購物中心自營｜ASUS RT-BE58U V2 雙頻 Wi-Fi 7 路由器",
      "evidenceSnippet": "2026-11-04 06:58，Yahoo 賣場 12005854 的 RT-BE58U V2 單台由 NT$3,699 特價至 NT$3,515，滿一件享 95 折，當時可加入購物車，活動至當天 08:00。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "價格取自主商品已顯示的活動折後價，僅適用 V2 單機版。未扣個人券、點數或刷卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ASUS RT-BE58U V2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20RT-BE58U%20V2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS RT-BE58U V2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20RT-BE58U%20V2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS RT-BE58U V2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20RT-BE58U%20V2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS RT-BE58U V2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20RT-BE58U%20V2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS RT-BE58U V2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20RT-BE58U%20V2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFLT-A900JW0B0",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-tplink-deco-be65-2pack",
    "category": "wifi",
    "rank": 5,
    "budget": "premium",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Deco BE65 2入",
    "name": "BE11000 三頻 2.5G 真 Mesh 路由器二入組",
    "price": {
      "currency": "TWD",
      "amount": 11999,
      "converted": 11999,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同Deco BE65 2入公開價NT$11,999，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAN08A900H851Z/000001_1782099268.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAN08-A900H851Z",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE11000 三頻",
      "Mesh：支援 Deco Mesh，二入組",
      "全 2.5G"
    ],
    "description": "一個房間放遊戲電腦、另一個房間放網路儲存設備，兩台三頻 Wi-Fi 7 節點各有 2.5G 網路埠，可就近接線再串成 Deco Mesh。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAN08-A900H851Z"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "家中網路已到 1G/2G 以上、想要更穩 Mesh 回程的人。",
    "recommendation": "高階 Mesh 推薦：三頻與 2.5G 埠更適合高速寬頻和多節點回程，比入門雙頻 Mesh 更耐用。",
    "score": 88,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "三頻",
      "2.5G",
      "高階"
    ],
    "releaseDate": "2024-05-16",
    "historicalLow": {
      "status": "found",
      "amount": 10111,
      "currency": "TWD",
      "converted": 10111,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAN08-A900H851Z",
      "sourceTitle": "Lowcast 比價趨勢｜PChome TP-Link Deco BE65 2入組 BE11000 路由器",
      "evidenceSnippet": "PChome DRAN08-A900H851Z 的TP-Link Deco BE65 2入組 BE11000 路由器，Lowcast 共記錄 94 天，2026-11-04 的價格為期間最低 NT$10,111。當日同品號 API 公開價相同，庫存 20 件。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限兩入組。相近品號 DRAN08-A900H8512 為單入，不納入比較。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TP-Link Deco BE65 2入\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TP-Link%20Deco%20BE65%202%E5%85%A5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TP-Link Deco BE65 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TP-Link%20Deco%20BE65%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TP-Link Deco BE65 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TP-Link%20Deco%20BE65%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TP-Link Deco BE65 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TP-Link%20Deco%20BE65%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TP-Link Deco BE65 2入\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TP-Link%20Deco%20BE65%202%E5%85%A5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN08-A900H851Z",
      "value": 4.9,
      "count": 84,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-tplink-deco-be77",
    "category": "wifi",
    "rank": 6,
    "budget": "premium",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Deco BE77",
    "name": "BE17000 三頻 10G Wi-Fi 7 真 Mesh 路由器一入組",
    "price": {
      "currency": "TWD",
      "amount": 7599,
      "converted": 7599,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-13 PChome 同Deco BE77公開價NT$7,599，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAN08A900JHOFL/000001_1782099138.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAN08-A900JHOFL",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7 / BE17000 三頻（6GHz 11530Mbps、5GHz 4324Mbps、2.4GHz 688Mbps）",
      "Mesh：支援 Deco Mesh，單機可與其他 Deco 節點擴充",
      "有線：10G RJ45/SFP+ Combo、2.5G、1G，支援多重回程",
      "官方標示可連接超過 200 台裝置"
    ],
    "description": "家裡已有高速交換器，想讓無線設備也升級到三頻 Wi-Fi 7，可用 10G 複合埠接入有線網路。這款為單機，其他房間可再加購 Deco 節點。",
    "descriptionSources": ["https://www.tp-link.com/tw/home-networking/deco/deco-be77/v1/", "https://24h.pchome.com.tw/prod/DRAN08-A900JHOFL"],
    "pros": [
      "10G RJ45/SFP+ Combo 與 2.5G 埠適合高速 NAS、光纖與有線回程",
      "三頻 Wi-Fi 7、MLO 與 Deco Mesh 兼顧單機效能和後續擴充"
    ],
    "cons": [
      "一入組只提供單節點，全屋覆蓋仍可能需要另購 Deco",
      "要發揮 6GHz、MLO 與 10G 效益，終端、交換器與寬頻都需同步支援"
    ],
    "bestFor": "已有 2.5G／10G 網路、希望先買單台高階主節點再逐步擴充 Deco Mesh 的家庭。",
    "recommendation": "10G Mesh 升級推薦：相較 BE65，多了 BE17000 無線規格與 10G SFP+／RJ45 彈性；若寬頻仍低於 1G 或只需基本涵蓋，較低階 Deco 會更划算。",
    "score": 91,
    "voltage": "台灣通路版本；使用原廠外接變壓器，安裝前仍需確認插座與數據機位置",
    "warranty": "PChome 商品頁標示原廠 3 年保固／3 年換新",
    "tags": [
      "Wi-Fi 7",
      "Deco Mesh",
      "10G",
      "SFP+",
      "三頻"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6611,
      "currency": "TWD",
      "converted": 6611,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN08-A900JHOFL",
      "sourceTitle": "PChome 24h 購物：TP-Link【1入組】Deco BE77 Wi-Fi 7 BE17000 三頻 10G 真Mesh路由器 wifi分享器 網狀路由器 wifi 7",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-04 顯示同型號可信新品公開價 NT$6,611，低於既有史低 NT$7,111。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-04",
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
          "query": "site:reddit.com \"TP-Link Deco BE77\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TP-Link%20Deco%20BE77%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TP-Link Deco BE77\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TP-Link%20Deco%20BE77%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TP-Link Deco BE77\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TP-Link%20Deco%20BE77%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TP-Link Deco BE77\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TP-Link%20Deco%20BE77%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TP-Link Deco BE77\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TP-Link%20Deco%20BE77%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN08-A900JHOFL",
      "value": 4.9,
      "count": 24,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-netgear-orbi-rbe373",
    "category": "wifi",
    "rank": 7,
    "budget": "premium",
    "channel": "tw",
    "brand": "NETGEAR",
    "model": "Orbi RBE373",
    "name": "BE5000 Wi-Fi 7 Mesh 延伸系統路由器+2衛星",
    "price": {
      "currency": "TWD",
      "amount": 11900,
      "converted": 11900,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome Orbi RBE373 品號公開報價 NT$11,900。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJAA900JG5AK/000001_1763014538.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFJA-A900JG5AK",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE5000 雙頻",
      "Mesh：支援 Orbi Mesh，路由器+2衛星",
      "Gigabit 有線埠"
    ],
    "description": "大坪數住宅可把主路由器放在網路入口，兩顆衛星分別照顧客房和臥室區。整套採雙頻 Wi-Fi 7，衛星位置要選在仍能接到上游訊號的地方。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DRAFJA-A900JG5AK"
    ],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想一次買 3 顆、偏好 NETGEAR Orbi 全屋系統的人。",
    "recommendation": "Orbi 入門推薦：三件式對大坪數友善，但訂閱功能與後續衛星成本要先評估。",
    "score": 87,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "三件式",
      "NETGEAR",
      "Orbi"
    ],
    "releaseDate": "2025-07-29",
    "historicalLow": {
      "status": "found",
      "amount": 8100,
      "currency": "TWD",
      "converted": 8100,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJA-A900JG5AK",
      "sourceTitle": "PChome 24h 購物：【NETGEAR】Orbi RBE373 BE5000 雙頻WiFi 7Mesh延伸系統 路由器+2衛星1.5GHz四核+1GB RAM(Orbi RBE373)",
      "evidenceSnippet": "PChome 24h 購物於 2026-09-03 顯示同型號可信新品公開價 NT$8,100，低於既有史低 NT$8,400。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-09-03",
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
          "query": "site:reddit.com \"NETGEAR Orbi RBE373\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22NETGEAR%20Orbi%20RBE373%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"NETGEAR Orbi RBE373\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22NETGEAR%20Orbi%20RBE373%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"NETGEAR Orbi RBE373\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22NETGEAR%20Orbi%20RBE373%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"NETGEAR Orbi RBE373\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22NETGEAR%20Orbi%20RBE373%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"NETGEAR Orbi RBE373\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22NETGEAR%20Orbi%20RBE373%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJA-A900JG5AK",
      "value": 4.9,
      "count": 15,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-synology-wrx560",
    "category": "wifi",
    "rank": 9,
    "budget": "mid",
    "channel": "tw",
    "brand": "Synology",
    "model": "WRX560",
    "name": "AX3000 雙頻 Wi-Fi 6 Mesh 路由器",
    "price": {
      "currency": "TWD",
      "amount": 6899,
      "converted": 6899,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "PChome 24h WRX560 單件 NT$6,899。AX3000 雙頻單機。未扣點數、個人券或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAGCMA900FQ3JZ/000001_1681110575.png",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAGCM-A900FQ3JZ",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "Wi-Fi 6",
      "AX3000 雙頻",
      "Mesh：支援 Synology Mesh",
      "2.5G + Gigabit"
    ],
    "description": "書房已用群暉設備，想把網路延伸到另一側臥室，可從雙頻 Wi-Fi 6 主機開始，再加相容節點組 Mesh。另有 2.5G 網路埠可接高速設備。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAGCM-A900FQ3JZ"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "重視家長控管、VPN、SRM 管理介面與穩定性的進階家庭。",
    "recommendation": "管理功能推薦：不是最便宜，但 SRM 口碑好，適合想細控網路規則的人。",
    "score": 86,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "管理",
      "Synology",
      "2.5G"
    ],
    "releaseDate": "2022-11-02",
    "historicalLow": {
      "status": "found",
      "amount": 6399,
      "currency": "TWD",
      "converted": 6399,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAGCM-A900FQ3JZ",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Synology WRX560 AX3000 雙頻路由器",
      "evidenceSnippet": "PChome DRAGCM-A900FQ3JZ 的Synology WRX560 AX3000 雙頻路由器，Lowcast 共記錄 94 天，2026-12-17 的價格為期間最低 NT$6,399。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限單機，排除多機套裝與配件。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 WRX560 使用者回報單機或 Mesh 節點會讓用戶端掉線、拒絕重連或誤報密碼錯誤；切換 Wi-Fi radio 或重啟只能暫時恢復。",
      "issues": [
        {
          "title": "Wi-Fi 用戶端反覆斷線或拒絕重新連接",
          "detail": "回報包含換機後仍發生、成批裝置離線，以及有線 Mesh 的規律斷線；建議更新穩定韌體、保留事件紀錄，並在退換貨期內長時間測試。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Disconnect wireless troubles with brand new WRX560",
              "url": "https://www.reddit.com/r/synology/comments/165qepa/disconnect_wireless_troubles_with_brand_new/"
            },
            {
              "platform": "Reddit",
              "title": "WRX560 randomly dropping devices",
              "url": "https://www.reddit.com/r/synology/comments/1jhuf7r/wrx560_randomly_dropping_devices/"
            },
            {
              "platform": "Reddit",
              "title": "Connectivity issues with WRX560 router",
              "url": "https://www.reddit.com/r/synology/comments/1e7xl5k/connectivity_issues_with_router/"
            },
            {
              "platform": "Synology Community",
              "title": "WRX560 disconnecting devices and reporting wrong password",
              "url": "https://community.synology.com/enu/forum/2/post/163298"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAGCM-A900FQ3JZ",
      "value": 5,
      "count": 26,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "wifi-unifi-u7-pro",
    "category": "wifi",
    "budget": "premium",
    "channel": "global",
    "brand": "UniFi",
    "model": "U7 Pro",
    "name": "Wi-Fi 7 6GHz Ceiling AP",
    "price": {
      "currency": "USD",
      "amount": 219,
      "converted": 7264,
      "confidence": "2027-01-02 核對同款主商品售價及購買條件；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "Ubiquiti 美國官網 U7-Pro 單台 USD 219，不含選配配件、國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "basis": "retailer_current"
    },
    "image": "https://cdn.ecomm.ui.com/products/fa8dd4e4-36c8-4c79-a928-22c7bff2ce29/ab5bc8a4-6135-402e-a695-e3ea5e16d3e6.png",
    "buyUrl": "https://store.ui.com/us/en/category/all-wifi/products/u7-pro",
    "buyLabel": "Ubiquiti Store",
    "specs": [
      "Wi-Fi 7",
      "6 spatial streams，支援 6GHz",
      "Mesh：UniFi AP 可做無線 uplink/漫遊，需 UniFi Network 管理",
      "2.5GbE PoE+ uplink"
    ],
    "description": "裝潢時已在天花板留網路線，可部署這款美規三頻 Wi-Fi 7 基地台。上行支援 2.5GbE，需搭配 PoE+ 供電與既有路由器，並確認當地頻段規範。",
    "descriptionSources": [
      "https://store.ui.com/us/en/category/all-wifi/products/u7-pro"
    ],
    "pros": [
      "UniFi 生態系完整，適合 gateway、switch、AP 一起管理",
      "官方美國通路售價清楚，規格與產品線更新快"
    ],
    "cons": [
      "多數 AP 需 PoE 交換器或 PoE Injector，部分配件另購",
      "海外官方價未含國際運費、進口稅與台灣保固"
    ],
    "bestFor": "想用 UniFi 生態佈建 2-3 顆 AP，並重視集中管理、VLAN、漫遊與後續擴充的人。",
    "recommendation": "UniFi 綜合推薦：U7 Pro 價格仍在可接受範圍，已支援 Wi-Fi 7 與 6GHz，是現在切入 UniFi AP 的均衡款。",
    "score": 86,
    "voltage": "PoE+ 供電；海外官方通路，需確認 PoE 交換器/Injector、插頭與台灣保固",
    "warranty": "Ubiquiti 官方美國通路；海外運費、進口稅與台灣保固另計",
    "tags": [
      "UniFi",
      "Ubiquiti",
      "Wi-Fi 7",
      "PoE",
      "商用 AP"
    ],
    "rank": 10,
    "releaseDate": "2024-01-08",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ UniFi U7 Pro: 蝦皮購物 - NE Technologies UniFi U6 Lite/PLUS/Pro/LR/U7 PRO XGS倒置AP托架桌面支架收納架 非採用通路或含排除條件；LBJ UniFi U7 Pro: iOPEN Mall - MikroTik 台灣代理 (284人次購買) UniFi U6+ U6-Pro U7-Pro 專用造型檯燈座 非採用通路或含排除條件；LBJ UniFi U7 Pro: 蝦皮購物 - MikroTik 台灣代理 UniFi U6+ U6-Pro U7-Pro 專用造型檯燈座 非採用通路或含排除條件。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"U7 Pro\" \"問題\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22U7%20Pro%22%20%22%E5%95%8F%E9%A1%8C%22",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"U7 Pro\" \"IoT\" \"fixed\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22U7%20Pro%22%20%22IoT%22%20%22fixed%22",
          "targetHost": "reddit.com"
        }
      ]
    }
  },
  {
    "id": "wifi-unifi-u6-pro",
    "category": "wifi",
    "budget": "mid",
    "channel": "global",
    "brand": "UniFi",
    "model": "U6 Pro",
    "name": "Wi-Fi 6 6-stream Ceiling AP",
    "price": {
      "currency": "USD",
      "amount": 180,
      "converted": 5970,
      "confidence": "2027-01-02 核對同款主商品售價及購買條件；ExchangeRate-API 2027-01-01 匯率換算",
      "basis": "retailer_current",
      "note": "Ubiquiti 美國官網 U6-Pro 單台 USD 180，不含選配配件、國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。"
    },
    "image": "https://cdn.ecomm.ui.com/products/8e88b222-7a55-4cf0-8677-ae9b6347fe84/e16aa122-b5e5-4ffb-9f1a-27ee14d9ab3d.png",
    "buyUrl": "https://store.ui.com/us/en/category/all-wifi/products/u6-pro",
    "buyLabel": "Ubiquiti Store",
    "specs": [
      "Wi-Fi 6",
      "6 spatial streams",
      "Mesh：UniFi AP 可做無線 uplink/漫遊，需 UniFi Network 管理",
      "Gigabit PoE uplink"
    ],
    "description": "辦公室有 Gigabit 交換器，想在天花板增加一個 Wi-Fi 6 訊號點，可選美規六串流基地台。需備妥 PoE 供電，透過 UniFi Network 管理。",
    "descriptionSources": [
      "https://store.ui.com/us/en/category/all-wifi/products/u6-pro"
    ],
    "pros": [
      "UniFi 生態系完整，適合 gateway、switch、AP 一起管理",
      "官方美國通路售價清楚，規格與產品線更新快"
    ],
    "cons": [
      "多數 AP 需 PoE 交換器或 PoE Injector，部分配件另購",
      "海外官方價未含國際運費、進口稅與台灣保固",
      "Ubiquiti 官方公告 2022 年 6–8 月製造的特定批次與 STP 網路線不相容，可能反覆重啟或無法上電；官方稱後續生產已修正"
    ],
    "bestFor": "已經有 PoE 交換器、想用較穩定成熟的 Wi-Fi 6 AP 做多點漫遊的人。",
    "recommendation": "UniFi Wi-Fi 6 推薦：U6 Pro 口碑成熟，價格比 Wi-Fi 7 款更好控制；買二手或舊庫存時應先核對製造批次與 STP 佈線條件。",
    "score": 84,
    "voltage": "PoE 供電；海外官方通路，需確認 PoE 交換器/Injector、插頭與台灣保固",
    "warranty": "Ubiquiti 官方美國通路；海外運費、進口稅與台灣保固另計",
    "tags": [
      "UniFi",
      "Ubiquiti",
      "Wi-Fi 6",
      "PoE",
      "商用 AP"
    ],
    "rank": 11,
    "releaseDate": "找不到",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ UniFi U6 Pro: iOPEN Mall - MikroTik 台灣代理 (284人次購買) UniFi U6+ U6-Pro U7-Pro 專用造型檯燈座 非採用通路或含排除條件；LBJ UniFi U6 Pro: 蝦皮購物 - MikroTik 台灣代理 UniFi U6+ U6-Pro U7-Pro 專用造型檯燈座 非採用通路或含排除條件；LBJ UniFi U6 Pro: 露天拍賣 - 慧敏小鋪【滿300發貨】 (998個評價) 【VLK】UBNT UniFi U6-PRO企業家用5G千兆雙頻AP吸頂式全屋覆蓋[1110529] 非採用通路或含排除條件。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 U6 Pro 使用者跨站回報，特定批次在屏蔽網路線或接地金屬安裝下會漏電、產生火花或斷電重啟。多位 U6 Pro 使用者跨站回報，中央燈環蓋會在未受外力時自行脫落，常見固定卡榫或塑膠柱斷裂。",
      "issues": [
        {
          "title": "特定批次接地／STP 造成漏電、火花或斷電重啟",
          "detail": "Ubiquiti 官方公告 2022 年 6 至 8 月製造的特定批次與 STP 網路線不相容，可能持續重啟或無法上電；使用者原頁另記錄外殼／網路線屏蔽帶電、安裝時火花及 PoE 中斷。官方稱後續製造已修正；買二手或舊庫存時仍應核對製造日期，並依現場接地與布線條件測試。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "Ubiquiti Community",
              "title": "U6 Pro Sparks and Shuts Down When Mounted to Grounded Mountpoint",
              "url": "https://community.ui.com/questions/U6-Pro-Sparks-and-Shuts-Down-When-Mounted-to-Grounded-Mountpoint/11277a7f-ff18-4a60-aecf-e2bda4fc485f"
            },
            {
              "platform": "Reddit",
              "title": "Multiple Shielded Cable on USW-Lite-8-PoE Cause Issue.",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/x39m35/multiple_shielded_cable_on_uswlite8poe_cause_issue/"
            }
          ]
        },
        {
          "title": "中央蓋／卡榫自行脫落",
          "detail": "回報涵蓋吊頂後約一年半至三年的設備，部分中央蓋落下時砸到人；若仍在保固期應優先申請 RMA，過保設備則需檢查卡榫、避免蓋板再度墜落，並留意自行黏合可能影響後續維修。",
          "reportCount": 8,
          "sources": [
            {
              "platform": "Reddit",
              "title": "U6-Pro lids falling off — Is this a widespread manufacturing defect?",
              "url": "https://www.reddit.com/r/UNIFI/comments/1qayv1k/u6pro_lids_falling_off_is_this_a_widespread/"
            },
            {
              "platform": "Reddit",
              "title": "Center cap fell out of my U6-Pro",
              "url": "https://www.reddit.com/r/UNIFI/comments/1f4ao57/center_cap_fell_out_of_my_u6pro/"
            },
            {
              "platform": "Reddit",
              "title": "U6 Access Point Cap Broken",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/14mq3bx/u6_access_point_cap_broken/"
            },
            {
              "platform": "Ubiquiti Community",
              "title": "Unifi U6-Pro Falling Apart",
              "url": "https://community.ui.com/questions/Unifi-U6-Pro-Falling-Apart/f080c0df-d004-47be-8724-d52494b58f5b"
            },
            {
              "platform": "Ubiquiti Community",
              "title": "U6 Pro Cap Broken - COMPLAINT",
              "url": "https://community.ui.com/questions/U6-Pro-Cap-Broken-COMPLAINT/0682ca4d-645b-49db-ac47-5571ffeca795"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "wifi-unifi-u7-lite",
    "category": "wifi",
    "budget": "mid",
    "channel": "global",
    "brand": "UniFi",
    "model": "U7 Lite",
    "name": "Compact Wi-Fi 7 AP",
    "price": {
      "currency": "USD",
      "amount": 110,
      "converted": 3649,
      "confidence": "2027-01-02 核對同款主商品售價及購買條件；ExchangeRate-API 2027-01-01 匯率換算",
      "basis": "retailer_current",
      "note": "Ubiquiti 美國官網 U7-Lite 單台 USD 110，不含選配配件、國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。"
    },
    "image": "https://cdn.ecomm.ui.com/products/253cc208-4b09-4b2e-9d1a-7aa1e8f93507/49241c96-878f-4e40-8541-c2e89c1c5e6e.png",
    "buyUrl": "https://store.ui.com/us/en/category/all-wifi/products/u7-lite",
    "buyLabel": "Ubiquiti Store",
    "specs": [
      "Wi-Fi 7",
      "4 spatial streams",
      "Mesh：UniFi AP 可做無線 uplink/漫遊，需 UniFi Network 管理",
      "2.5GbE PoE uplink"
    ],
    "description": "想在小型工作室的天花板裝一台輕巧的 Wi-Fi 7 基地台，美規 U7 Lite 提供四個空間串流與 2.5GbE 上行，需有路由器及 PoE 電源。",
    "descriptionSources": [
      "https://store.ui.com/us/en/category/all-wifi/products/u7-lite"
    ],
    "pros": [
      "UniFi 生態系完整，適合 gateway、switch、AP 一起管理",
      "官方美國通路售價清楚，規格與產品線更新快"
    ],
    "cons": [
      "多數 AP 需 PoE 交換器或 PoE Injector，部分配件另購",
      "海外官方價未含國際運費、進口稅與台灣保固"
    ],
    "bestFor": "想控制單顆成本，又希望直接進 Wi-Fi 7 與 UniFi 管理生態的人。",
    "recommendation": "UniFi 低價 Wi-Fi 7 候選：官方售價低，買 2-3 顆的總成本好控制，但仍要把 PoE 與 Gateway 成本算進去。",
    "score": 83,
    "voltage": "PoE 供電；海外官方通路，需確認 PoE 交換器/Injector、插頭與台灣保固",
    "warranty": "Ubiquiti 官方美國通路；海外運費、進口稅與台灣保固另計",
    "tags": [
      "UniFi",
      "Ubiquiti",
      "Wi-Fi 7",
      "PoE",
      "低價 AP"
    ],
    "rank": 12,
    "releaseDate": "2025-02-27",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ UniFi U7 Lite: 蝦皮購物 - RackIdea RACKIDEA - UniFi AP 桌面／壁掛支架（適用 UniFi U7-Lite ） 非採用通路或含排除條件；LBJ UniFi U7 Lite: 蝦皮購物 - NE Technologies UniFi U6 Lite/PLUS/Pro/LR/U7 PRO XGS倒置AP托架桌面支架收納架 型號/規格不相符；LBJ UniFi U7 Lite: 露天拍賣 - 聚豐企業+瀨:@ys8869/可急件/统编發票/可刷卡 (43個評價) 【量大可優惠】回收 ubnt Unifi U6-LR U6-Pro U6-Lite U7-Pro U7-LR ProU 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"UniFi U7 Lite\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22UniFi%20U7%20Lite%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"UniFi U7 Lite\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22UniFi%20U7%20Lite%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"UniFi U7 Lite\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22UniFi%20U7%20Lite%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"UniFi U7 Lite\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22UniFi%20U7%20Lite%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"UniFi U7 Lite\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22UniFi%20U7%20Lite%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-aruba-ap22",
    "category": "wifi",
    "budget": "premium",
    "channel": "tw",
    "brand": "Aruba",
    "model": "Instant On AP22",
    "name": "HPE Aruba Instant On Wi-Fi 6 室內 AP",
    "price": {
      "currency": "TWD",
      "amount": 11500,
      "converted": 11500,
      "confidence": "2026-11-18 核對原商品主區及同一商品公開價和供貨條件",
      "note": "商工登記在案的彩雲科技官網原頁同型 R4W02A（商品號 4438），公開 NT$11,500、10 件庫存與購物車按鈕。原廠 R4W02A 為單台 AP，需另備 PoE 或 DC 電源，價格未計點數或會員券。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJRA900JB5WP/000001_1759461654.jpg",
    "buyUrl": "https://3dc-design.com/product/aruba-instant-on-ap22-r4w02a-%E7%84%A1%E7%B7%9A%E5%9F%BA%E5%9C%B0%E5%8F%B0-%E5%AE%A4%E5%85%A7%E5%9E%8B/",
    "buyLabel": "彩雲科技",
    "specs": [
      "Wi‑Fi 6",
      "室內型 AP",
      "Mesh：Instant On 多 AP/Smart Mesh 與漫遊，需同系統管理",
      "需 PoE 或相容電源方案"
    ],
    "description": "小店前後分成接待區與辦公區，可用室內型 Wi-Fi 6 基地台搭配 Instant On 的 Smart Mesh 擴充。選點時要先確認能接網路供電或相容電源。",
    "descriptionSources": ["https://3dc-design.com/product/aruba-instant-on-ap22-r4w02a-%E7%84%A1%E7%B7%9A%E5%9F%BA%E5%9C%B0%E5%8F%B0-%E5%AE%A4%E5%85%A7%E5%9E%8B/"],
    "pros": [
      "國際商用網路品牌，適合多 AP 漫遊與集中管理",
      "台灣通路同型 R4W02A 單台新品可查"
    ],
    "cons": [
      "屬商用無線基地台，不是家用一體式 NAT 路由器",
      "通常需既有閘道器/路由器與 PoE 或電源供應規劃"
    ],
    "bestFor": "願意用商用 AP 佈建、重視穩定漫遊與品牌售後的小型辦公室或大坪數住宅。",
    "recommendation": "Aruba 綜合推薦：AP22 是 Instant On Wi-Fi 6 的主流均衡款，比 AP25 便宜、比 AP21 更有餘裕。",
    "score": 82,
    "voltage": "R4W02A 須另備 802.3af PoE 或相容 12V DC 電源；本報價不含供電配件",
    "warranty": "台灣通路及原廠保固條件購前確認",
    "tags": [
      "Aruba",
      "HPE",
      "Instant On",
      "Wi‑Fi 6",
      "商用 AP"
    ],
    "rank": 13,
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Aruba Instant On AP22: 露天拍賣 - ONGOOD的賣場 (2210個評價) Aruba Aruba Instant On AP22 Aruba Instant [全新免運][編號 W59221] 非採用通路或含排除條件；LBJ Aruba Instant On AP22: Yahoo拍賣 - 藍鯨網通--下標前務必先問庫存 (4001個評價) Aruba AP22 Instant On AP22 WiFi6室內型AP( R4W02A ) 非採用通路或含排除條件；LBJ Aruba Instant On AP22: 蝦皮購物 - 網通設備銷售-光華實體門市 【全新，含稅可開統編】Aruba Instant On AP22 (R4W02A) WiFi6室內型AP 無線基地台 非採用通路或含排除條件。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 AP22 使用者回報舊版 3.0.0 韌體會使 iPhone 或 Android 掉線、拒絕重連或顯示密碼錯誤；官方已發布後續修補，但不宜視為所有環境均已解決。",
      "issues": [
        {
          "title": "舊版 3.0.0 韌體造成行動裝置斷線與錯誤密碼",
          "detail": "這是 2024 年 3.0.0 的歷史韌體事件。2026-08-31 補核 HPE 公告：3.0.0.1 後仍於 2024-10-14 公告 3.0.0.2，針對 WPA3 異常框架重啟與記憶體洩漏再修補；同串 AP22 使用者仍有不同結果。保留原六人證據日期，不將舊版災情推定為目前最新版必然發生，也不宣稱全面修復。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "HPE Instant On Community",
              "title": "After update to 3.0.0 firmware: connection problems with iPhones to AP22",
              "url": "https://community.instant-on.hpe.com/discussion/after-update-to-300-firmware-connection-problems-with-iphones-to-ap22"
            },
            {
              "platform": "Reddit",
              "title": "Issues since firmware 3.0.0",
              "url": "https://www.reddit.com/r/ArubaInstantOn/comments/1eiarrp/issues_since_firmware_300/"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "wifi-aruba-ap25",
    "category": "wifi",
    "budget": "premium",
    "channel": "tw",
    "brand": "Aruba",
    "model": "Instant On AP25",
    "name": "HPE Aruba Instant On 4x4 Wi-Fi 6 室內 AP",
    "price": {
      "currency": "TWD",
      "amount": 21112,
      "converted": 21112,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Instant On AP25 品號公開折扣價 NT$21,112。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJRA900JB5QX/000001_1759459286.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFJR-A900JB5QX",
    "buyLabel": "PChome",
    "specs": [
      "Wi‑Fi 6",
      "4x4 室內型 AP",
      "Mesh：Instant On 多 AP/Smart Mesh 與漫遊，需同系統管理",
      "需 PoE 或相容電源方案"
    ],
    "description": "會議室裡多台筆電同時連線，可在現有路由器後加裝這款 4×4 Wi-Fi 6 室內基地台。多間會議室能透過 Instant On 集中管理各台設備。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DRAFJR-A900JB5QX"
    ],
    "pros": [
      "國際商用網路品牌，適合多 AP 漫遊與集中管理",
      "台灣 PChome 可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "屬商用無線基地台，不是家用一體式 NAT 路由器",
      "通常需既有閘道器/路由器與 PoE 或電源供應規劃"
    ],
    "bestFor": "多人辦公室、工作室、餐飲門店或高裝置密度家庭。",
    "recommendation": "Aruba 高密度推薦：AP25 價格較高，但 4x4 規格更適合多人同時連線與商用場景。",
    "score": 81,
    "voltage": "多為 PoE/外接電源；台灣 PChome 通路，需確認是否含變壓器與安裝條件",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Aruba",
      "HPE",
      "Instant On",
      "Wi‑Fi 6",
      "高密度"
    ],
    "rank": 14,
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 20788,
      "currency": "TWD",
      "converted": 20788,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJR-A900JB5QX",
      "sourceTitle": "Aruba Instant On AP25 原商品頁",
      "evidenceSnippet": "2026-12-19 原商品主標題：HPE IOn 無線基地台AP25 室內型4x4 Wi-Fi 6 AP (R9B28A)昌運監視器；PChome DRAFJR-A900JB5QX 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 4；採公開價 NT$20,788。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-19",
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
          "query": "site:reddit.com \"Aruba Instant On AP25\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Aruba%20Instant%20On%20AP25%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Aruba Instant On AP25\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Aruba%20Instant%20On%20AP25%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Aruba Instant On AP25\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Aruba%20Instant%20On%20AP25%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Aruba Instant On AP25\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Aruba%20Instant%20On%20AP25%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Aruba Instant On AP25\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Aruba%20Instant%20On%20AP25%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-aruba-ap32",
    "category": "wifi",
    "budget": "premium",
    "channel": "tw",
    "brand": "Aruba",
    "model": "Instant On AP32",
    "name": "HPE Aruba Instant On Wi-Fi 6E 三頻 AP",
    "price": {
      "currency": "TWD",
      "amount": 19111,
      "converted": 19111,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Instant On AP32 品號公開折扣價 NT$19,111。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJRA900JB5RW/000001_1759459789.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFJR-A900JB5RW",
    "buyLabel": "PChome",
    "specs": [
      "Wi‑Fi 6E",
      "三頻室內型 AP",
      "Mesh：Instant On 多 AP/Smart Mesh 與漫遊，需同系統管理",
      "6GHz 使用需終端與地區規範支援"
    ],
    "description": "辦公室想替新筆電開放 6 GHz，可評估這款 Wi-Fi 6E 基地台。三個頻段中能同時使用兩個，規劃時要核對終端支援與所在地規範。",
    "descriptionSources": [
      "https://instant-on.hpe.com/files/HPE-NW-IO_WI-FI-6_data_sheet_A4_0825.pdf#page=5",
      "https://24h.pchome.com.tw/prod/DRAFJR-A900JB5RW"
    ],
    "pros": [
      "國際商用網路品牌，適合多 AP 漫遊與集中管理",
      "台灣 PChome 可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "屬商用無線基地台，不是家用一體式 NAT 路由器",
      "通常需既有閘道器/路由器與 PoE 或電源供應規劃"
    ],
    "bestFor": "有 Wi-Fi 6E 終端、想降低 5GHz 壅塞並使用商用 AP 管理的人。",
    "recommendation": "Aruba 6E 推薦：AP32 比 AP25 便宜一些且有 6GHz，但要確認終端支援與佈建條件。",
    "score": 80,
    "voltage": "多為 PoE/外接電源；台灣 PChome 通路，需確認是否含變壓器與安裝條件",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Aruba",
      "HPE",
      "Instant On",
      "Wi‑Fi 6E",
      "6GHz"
    ],
    "rank": 15,
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 18787,
      "currency": "TWD",
      "converted": 18787,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJR-A900JB5RW",
      "sourceTitle": "PChome｜Aruba Instant On AP32",
      "evidenceSnippet": "2026-12-19 查核 PChome 商品 DRAFJR-A900JB5RW（Aruba Instant On AP32），同款新品公開單件價 NT$18,787，當時庫存 18 件。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限 S1T23A 單台無線基地台，當日公開單件下單折扣，不含額外控制器或供電配件。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Aruba Instant On AP32\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Aruba%20Instant%20On%20AP32%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Aruba Instant On AP32\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Aruba%20Instant%20On%20AP32%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Aruba Instant On AP32\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Aruba%20Instant%20On%20AP32%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Aruba Instant On AP32\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Aruba%20Instant%20On%20AP32%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Aruba Instant On AP32\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Aruba%20Instant%20On%20AP32%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-aruba-ap21",
    "category": "wifi",
    "budget": "premium",
    "channel": "tw",
    "brand": "Aruba",
    "model": "Instant On AP21",
    "name": "HPE Aruba Instant On Wi-Fi 6 室內 AP",
    "price": {
      "currency": "TWD",
      "amount": 9912,
      "converted": 9912,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Instant On AP21 品號公開折扣價 NT$9,912。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJRA900JB6BU/000001_1759470005.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFJR-A900JB6BU",
    "buyLabel": "PChome",
    "specs": [
      "Wi‑Fi 6",
      "室內型 AP",
      "Mesh：Instant On 多 AP/Smart Mesh 與漫遊，需同系統管理",
      "需 PoE 或相容電源方案"
    ],
    "description": "小型店面已有路由器，只想替櫃檯增加 Wi-Fi 6 覆蓋，可加裝 AP21 室內基地台。以 Instant On 管理，另需 PoE 或相容電源。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DRAFJR-A900JB6BU"
    ],
    "pros": [
      "國際商用網路品牌，適合多 AP 漫遊與集中管理",
      "台灣 PChome 可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "屬商用無線基地台，不是家用一體式 NAT 路由器",
      "通常需既有閘道器/路由器與 PoE 或電源供應規劃"
    ],
    "bestFor": "小坪數辦公室、工作室或想用 Aruba AP 先試佈建的人。",
    "recommendation": "Aruba 入門候選：價格是 Aruba Instant On 這批裡最低，適合先買 1-2 顆測覆蓋。",
    "score": 79,
    "voltage": "多為 PoE/外接電源；台灣 PChome 通路，需確認是否含變壓器與安裝條件",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Aruba",
      "HPE",
      "Instant On",
      "Wi‑Fi 6",
      "入門 AP"
    ],
    "rank": 16,
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 9504,
      "currency": "TWD",
      "converted": 9504,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1251189728&cgp=10800",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Aruba HPE Networking Instant On 無線基地台AP21 室內型 Wi‑Fi 6 AP (S1T09A) 含變壓器",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / Aruba HPE Networking Instant On 無線基地台AP21 室內型 Wi‑Fi 6 AP (S1T09A) 含變壓器」最低價為 NT$9,504，最低點日期 2026-03-16。",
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
          "query": "site:reddit.com \"Aruba Instant On AP21\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Aruba%20Instant%20On%20AP21%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Aruba Instant On AP21\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Aruba%20Instant%20On%20AP21%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Aruba Instant On AP21\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Aruba%20Instant%20On%20AP21%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Aruba Instant On AP21\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Aruba%20Instant%20On%20AP21%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Aruba Instant On AP21\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Aruba%20Instant%20On%20AP21%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-unifi-u6-plus",
    "category": "wifi",
    "budget": "mid",
    "channel": "global",
    "brand": "UniFi",
    "model": "U6+",
    "name": "Compact Wi-Fi 6 AP",
    "price": {
      "currency": "USD",
      "amount": 149,
      "converted": 4942,
      "confidence": "2027-01-02 核對同款主商品售價及購買條件；ExchangeRate-API 2027-01-01 匯率換算",
      "basis": "retailer_current",
      "note": "Ubiquiti 美國官網 U6+ 單台 USD 149，不含選配配件、國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。"
    },
    "image": "https://cdn.ecomm.ui.com/products/6d5c6141-e2e9-416a-b789-53e59416bb1a/853bc73b-f65b-4e59-a171-75c9a4a4615e.png",
    "buyUrl": "https://store.ui.com/us/en/category/all-wifi/products/u6-plus",
    "buyLabel": "UniFi 美國官方",
    "specs": [
      "Wi-Fi 6",
      "4 spatial streams",
      "Mesh：UniFi AP 可做無線 uplink/漫遊，需 UniFi Network 管理",
      "Gigabit PoE uplink"
    ],
    "description": "走廊天花板只有一條網路線，這款美規小型 Wi-Fi 6 基地台可透過 PoE 取電。提供四個空間串流，適合已有 UniFi 管理環境的住家。",
    "descriptionSources": [
      "https://store.ui.com/us/en/category/all-wifi/products/u6-plus"
    ],
    "pros": [
      "UniFi 生態系完整，適合 gateway、switch、AP 一起管理",
      "官方美國通路售價清楚，規格與產品線更新快"
    ],
    "cons": [
      "多數 AP 需 PoE 交換器或 PoE Injector，部分配件另購",
      "海外官方價未含國際運費、進口稅與台灣保固"
    ],
    "bestFor": "想用 UniFi 管理，但不需要高規 6GHz 或高密度吞吐的人。",
    "recommendation": "UniFi 入門 AP 推薦：單價低、容易鋪多顆，但若裝置數很多可上 U6 Pro/U7 Pro。",
    "score": 78,
    "voltage": "PoE 供電；海外官方通路，需確認 PoE 交換器/Injector、插頭與台灣保固",
    "warranty": "Ubiquiti 官方美國通路；海外運費、進口稅與台灣保固另計",
    "tags": [
      "UniFi",
      "Ubiquiti",
      "Wi-Fi 6",
      "PoE",
      "入門 AP"
    ],
    "rank": 17,
    "releaseDate": "找不到",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ UniFi U6+: iOPEN Mall - MikroTik 台灣代理 (284人次購買) UniFi U6+ U6-Pro U7-Pro 專用造型檯燈座 型號/規格不相符；LBJ UniFi U6+: 蝦皮購物 - MikroTik 台灣代理 UniFi U6+ U6-Pro U7-Pro 專用造型檯燈座 型號/規格不相符；LBJ UniFi U6+: 露天拍賣 - MikroTik台灣代理 (5001個評價) UniFi U6+ U6-Pro U7-Pro 專用造型檯燈座 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 U6+ 使用者回報 Wi-Fi 用戶端整批斷線、拒絕重新連接，或 SSID 停止廣播；重啟通常只能暫時恢復。",
      "issues": [
        {
          "title": "用戶端整批斷線或 SSID 停止服務",
          "detail": "回報涵蓋不同 PoE 來源與交換器，部分每天多次發生；部署後應以目前穩定韌體長時間測試，並保留控制器事件與 AP 重啟紀錄。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "U6+ dropping all clients",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/1s37bw2/u6_dropping_all_clients/"
            },
            {
              "platform": "Reddit",
              "title": "Fix to U6+ forcing disconnect of some or all clients",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/1fdk2bu/fix_to_u6_and_pro_forcing_disconnect_of_some_or/"
            },
            {
              "platform": "Reddit",
              "title": "AP U6+ keeps on disconnecting",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/1csgcd5/ap_u6_plus_keeps_on_disconnecting/"
            },
            {
              "platform": "Reddit",
              "title": "U6+ connection issues",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/191w281/u6_has_anyone_had_issues_with_this/"
            },
            {
              "platform": "Ubiquiti Community",
              "title": "All Wi-Fi devices disconnect after five minutes",
              "url": "https://community.ui.com/questions/All-wifi-devices-disconnects-after-5min/a70cf799-6c87-4724-8906-41bb4e83cafc"
            },
            {
              "platform": "Ubiquiti Community",
              "title": "U6+ keeps disconnecting",
              "url": "https://community.ui.com/questions/U6-keeps-disconnecting/3619ee47-3fac-4efb-b149-36c9d01b2f94"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "wifi-unifi-u7-pro-max",
    "category": "wifi",
    "budget": "premium",
    "channel": "global",
    "brand": "UniFi",
    "model": "U7 Pro Max",
    "name": "Wi-Fi 7 8-stream Ceiling AP",
    "price": {
      "currency": "USD",
      "amount": 319,
      "converted": 10581,
      "confidence": "2027-01-02 核對同款主商品售價及購買條件；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "Ubiquiti 美國官網 U7-Pro-Max 單台 USD 319，不含選配配件、國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "basis": "retailer_current"
    },
    "image": "https://cdn.ecomm.ui.com/products/350070a0-ae43-431b-b052-8e849c3b0a75/bad94693-bc54-4ab4-b060-9b972401941c.png",
    "buyUrl": "https://store.ui.com/us/en/category/all-wifi/products/u7-pro-max",
    "buyLabel": "Ubiquiti Store",
    "specs": [
      "Wi-Fi 7",
      "8 spatial streams，支援 6GHz",
      "Mesh：UniFi AP 可做無線 uplink/漫遊，需 UniFi Network 管理",
      "2.5GbE PoE+ uplink"
    ],
    "description": "開放式工作區有多台新款筆電，可用八串流 Wi-Fi 7 吸頂基地台搭配 2.5GbE 上行。美規機種需確認 6 GHz 可用範圍並備妥 PoE+ 供電。",
    "descriptionSources": [
      "https://store.ui.com/us/en/category/all-wifi/products/u7-pro-max"
    ],
    "pros": [
      "UniFi 生態系完整，適合 gateway、switch、AP 一起管理",
      "官方美國通路售價清楚，規格與產品線更新快"
    ],
    "cons": [
      "多數 AP 需 PoE 交換器或 PoE Injector，部分配件另購",
      "海外官方價未含國際運費、進口稅與台灣保固"
    ],
    "bestFor": "高裝置密度、小型辦公室或想一步到位買 UniFi 旗艦 AP 的人。",
    "recommendation": "UniFi 旗艦候選：規格最完整但價格高，除非環境很吃無線容量，否則 U7 Pro 通常更均衡。",
    "score": 77,
    "voltage": "PoE+ 供電；海外官方通路，需確認 PoE 交換器/Injector、插頭與台灣保固",
    "warranty": "Ubiquiti 官方美國通路；海外運費、進口稅與台灣保固另計",
    "tags": [
      "UniFi",
      "Ubiquiti",
      "Wi-Fi 7",
      "PoE",
      "旗艦 AP"
    ],
    "rank": 18,
    "releaseDate": "2024",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ UniFi U7 Pro Max: 露天拍賣 - 小新優選 (1373個評價) 【小新嚴選】優倍快ubnt U7-Pro-Max 2.5G WiFi7無線UniFi吸頂AP，原裝拆機下來的，支持6G無 非採用通路或含排除條件；LBJ UniFi U7 Pro Max: 露天拍賣 - gadgetpapa的賣場 (63個評價) 代購全新未拆 新品 Ubiquiti UNIFI U7 Pro Max Wi-Fi 7 旗艦基地台 非採用通路或含排除條件；LBJ UniFi U7 Pro Max: 露天拍賣 - 風行嚴選 (2933個評價) 【風行嚴選】UBNT優倍快U7-PRO-MAX wifi7大戶型企業級吸頂無線AP 2.5G UniFi【公司貨】 非採用通路或含排除條件。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-31",
      "summary": "多位 U7 Pro Max 使用者曾回報 2.4GHz IoT 裝置 DHCP／DNS timeout、封包遺失或斷線重連；後續改善程度需依韌體與實際裝置確認。",
      "issues": [
        {
          "title": "2.4GHz IoT 連線、DHCP／DNS 與封包遺失問題",
          "detail": "2026-08-31 以 6 位型號明確的獨立使用者重核歷史回報。部分後續使用者表示韌體改善，但不能用 U7 Pro 的更新結果代替 Pro Max；官方 7.0.95 公告更明文排除 U7 Pro Max。先確認 Pro Max 適用的穩定韌體，以獨立 IoT SSID 及實際家電測試數日，再決定大量部署。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Ubiquiti Community",
              "title": "U7 Pro Max connection issues with IoT devices",
              "url": "https://community.ui.com/questions/U7-Pro-Max-connection-issues-with-IoT-devices/79f46435-0180-4216-b19a-524ddf92ba11"
            },
            {
              "platform": "Reddit",
              "title": "IoT 2GHz issues on new U7 Pro Max",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/1d9peae/iot_2ghz_issues_on_new_u7_pro_max/"
            },
            {
              "platform": "Reddit",
              "title": "IoT devices won't connect to WiFi",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/1fnsctj/new_and_some_old_iot_devices_wont_connect_to_wifi/"
            },
            {
              "platform": "Reddit",
              "title": "All devices disconnecting from 2.4GHz band",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/1gra06l/all_devices_disconnecting_from_24ghz_band/"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "wifi-asus-rt-be82u",
    "category": "wifi",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "brand": "ASUS",
    "model": "RT-BE82U",
    "name": "BE6500 雙頻 Wi-Fi 7 路由器",
    "price": {
      "currency": "TWD",
      "amount": 4999,
      "converted": 4999,
      "confidence": "2026-12-30 核對主商品單件售價及供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 RT-BE82U 單件 NT$4,999。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFLPA900IV4B6/000001_1783556530.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/ASUS-%E8%8F%AF%E7%A2%A9-RT-BE82U-WiFi-7-%E9%9B%99%E9%A0%BB-BE6500-%E8%B7%AF%E7%94%B1%E5%99%A8-%E5%88%86%E4%BA%AB%E5%99%A8-11798654.html",
    "buyLabel": "Yahoo購物中心｜同型號新品",
    "specs": [
      "Wi-Fi 7",
      "BE6500 雙頻",
      "Mesh：支援 AiMesh",
      "2.5G/Gigabit 依商品頁"
    ],
    "description": "家中設備多半使用 5 GHz，想先升級雙頻 Wi-Fi 7，可從 BE6500 主路由器開始。若房間隔牆多，還能加入相容的 AiMesh 節點。",
    "descriptionSources": [
      "https://www.asus.com/tw/networking-iot-servers/wifi-routers/asus-wifi-routers/rt-be82u/techspec/",
      "https://tw.buy.yahoo.com/gdsale/ASUS-%E8%8F%AF%E7%A2%A9-RT-BE82U-WiFi-7-%E9%9B%99%E9%A0%BB-BE6500-%E8%B7%AF%E7%94%B1%E5%99%A8-%E5%88%86%E4%BA%AB%E5%99%A8-11798654.html"
    ],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想比 RT-BE58U 再上一步、仍保留 AiMesh 擴充的人。",
    "recommendation": "ASUS 中階推薦：價格和規格落在甜蜜點，適合單台主路由或 AiMesh 主節點。",
    "score": 85,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 Yahoo 自營賣場與台灣供應商保固條款，請保留購買憑證。",
    "tags": [
      "AiMesh",
      "ASUS",
      "中階",
      "Wi-Fi 7"
    ],
    "releaseDate": "2025-04-30",
    "historicalLow": {
      "status": "found",
      "amount": 3988,
      "currency": "TWD",
      "converted": 3988,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1261039160&cgp=4741",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 ASUS RT-BE82U 雙頻 BE6500 路由器",
      "evidenceSnippet": "Yahoo 購物中心 ASUS RT-BE82U 雙頻 BE6500 路由器（品號 11798654）。LBJ 價格歷史顯示，2026-03-11 的最低價為 NT$3,988。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-19",
      "note": "Yahoo 與 momo 同款價格歷史均有 NT$3,988 紀錄。只計單機版。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ASUS RT-BE82U\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20RT-BE82U%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS RT-BE82U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20RT-BE82U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS RT-BE82U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20RT-BE82U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS RT-BE82U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20RT-BE82U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS RT-BE82U\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20RT-BE82U%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-tplink-archer-be700",
    "category": "wifi",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Archer BE700",
    "name": "BE15000 三頻 Wi-Fi 7 10G 路由器",
    "price": {
      "currency": "TWD",
      "amount": 8999,
      "converted": 8999,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "AUTOBUY 三頻 Wi-Fi 7 路由器單台 NT$8,999，含稅免運。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJBA900I4F5A/000001_1780372394.jpg",
    "buyUrl": "https://www.autobuy.tw/3c/prod_412971",
    "buyLabel": "AUTOBUY 購物中心",
    "specs": [
      "Wi-Fi 7",
      "BE15000 三頻",
      "Mesh：支援 EasyMesh",
      "10G + 多 Gigabit"
    ],
    "description": "家裡正要換裝高速寬頻，可用 10G 網路埠接上游設備，再由三頻 Wi-Fi 7 分享給手機和筆電。需要延伸到樓上時能另配 EasyMesh 設備。",
    "descriptionSources": ["https://www.tp-link.com/tw/home-networking/wifi-router/archer-be700/", "https://www.autobuy.tw/3c/prod_412971"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "有 NAS、2G/10G 內網或高階遊戲需求，但不一定要 Mesh 套組的人。",
    "recommendation": "先核對 NAS、電腦及數據機的網路埠速率。需要跨樓層覆蓋時，另估 EasyMesh 節點與回程佈線費用。",
    "score": 85,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "AUTOBUY 商品頁未明列本款保固年限，購買前請確認台灣原廠保固及送修方式。",
    "tags": [
      "EasyMesh",
      "10G",
      "三頻",
      "高階"
    ],
    "releaseDate": "2025-01-20",
    "historicalLow": {
      "status": "found",
      "amount": 5618,
      "currency": "TWD",
      "converted": 5618,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1239005452&cgp=7999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【TP-Link】Wi-Fi 7 BE15000三頻8串流10G無線網路路由器 分享器(支援AI筆電/EasyMesh/VPN/Archer BE700)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【TP-Link】Wi-Fi 7 BE15000三頻8串流10G無線網路路由器 分享器(支援AI筆電/EasyMesh/VPN/Archer BE700)」最低價為 NT$5,618，最低點日期 2026-06-25。",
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
          "query": "site:reddit.com \"TP-Link Archer BE700\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TP-Link%20Archer%20BE700%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TP-Link Archer BE700\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TP-Link%20Archer%20BE700%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TP-Link Archer BE700\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TP-Link%20Archer%20BE700%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TP-Link Archer BE700\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TP-Link%20Archer%20BE700%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TP-Link Archer BE700\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TP-Link%20Archer%20BE700%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-dlink-r95",
    "category": "wifi",
    "rank": 21,
    "budget": "mid",
    "channel": "tw",
    "brand": "D-Link",
    "model": "R95",
    "name": "BE9500 Wi-Fi 7 三頻 2.5G Mesh 路由器",
    "price": {
      "currency": "TWD",
      "amount": 5699,
      "converted": 5699,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome R95 品號公開報價 NT$5,699。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJ6A900IZ71A/000001_1755490950.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAF09-A900IXX1D",
    "buyLabel": "PChome 24h購物（單台）",
    "specs": [
      "Wi-Fi 7",
      "BE9500 三頻",
      "Mesh：支援 AQUILA PRO AI Mesh",
      "2.5G + Gigabit"
    ],
    "description": "家中已有 AQUILA PRO AI 網狀設備，計畫添購三頻 Wi-Fi 7 路由器時，可先核對相容清單。這款為 BE9500 等級，另提供 2.5G 有線連線。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DRAF09-A900IXX1D"
    ],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想買 D-Link 三頻 Wi-Fi 7 主路由，並保留 Mesh 擴充的人。",
    "recommendation": "D-Link 高規推薦：三頻與 2.5G 價格不高，台灣品牌通路與維修辨識度佳。",
    "score": 84,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "三頻",
      "D-Link",
      "2.5G"
    ],
    "releaseDate": "2025-07-03",
    "historicalLow": {
      "status": "found",
      "amount": 4599,
      "currency": "TWD",
      "converted": 4599,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1271123704&cgp=45995299",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【D-Link】R95 BE9500 Wi-Fi 7 無線網路 路由器 分享器 台灣製造",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【D-Link】R95 BE9500 Wi-Fi 7 無線網路 路由器 分享器 台灣製造」最低價為 NT$4,599，最低點日期 2026-06-09。",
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
          "query": "site:reddit.com \"D-Link R95\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22D-Link%20R95%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"D-Link R95\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22D-Link%20R95%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"D-Link R95\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22D-Link%20R95%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"D-Link R95\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22D-Link%20R95%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"D-Link R95\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22D-Link%20R95%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAF09-A900IXX1D",
      "value": 4.9,
      "count": 55,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-acer-predator-t7",
    "category": "wifi",
    "rank": 22,
    "budget": "mid",
    "channel": "tw",
    "brand": "Acer",
    "model": "Predator Connect T7",
    "name": "BE11000 Mesh Wi-Fi 7 電競路由器",
    "price": {
      "currency": "TWD",
      "amount": 5490,
      "converted": 5490,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "三井 3C 單台 NT$5,490，未折抵需自行選用的優惠券，未計加購項目。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAF02A900I473A/000001_1732699929.jpg",
    "buyUrl": "https://www.sanjing3c.com.tw/mobile/product.php?id=CLAC003",
    "buyLabel": "三井 3C 購物網",
    "specs": [
      "Wi-Fi 7",
      "BE11000 三頻，2.4／5／6 GHz",
      "Mesh：可另購相容節點擴充",
      "支援 MLO 與 320 MHz 通道"
    ],
    "description": "使用支援 Wi-Fi 7 的電競筆電時，可在可用的 6 GHz 頻段採用 320 MHz 通道。這款三頻電競路由器也支援多重連接，需搭配相容裝置。",
    "descriptionSources": ["https://www.sanjing3c.com.tw/mobile/product.php?id=CLAC003"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "Acer/Predator 使用者、想要電競外型和三頻 Wi-Fi 7 的人。",
    "recommendation": "適合已有支援 6 GHz 的遊戲裝置，並希望逐步擴充 Mesh 覆蓋範圍的家庭。",
    "score": 83,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "三井 3C 商品規格列保固 1 年，實際範圍依台灣原廠條款。",
    "tags": [
      "Mesh",
      "電競",
      "Acer",
      "三頻"
    ],
    "releaseDate": "2024-08",
    "historicalLow": {
      "status": "found",
      "amount": 5290,
      "currency": "TWD",
      "converted": 5290,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAF02-A900I473A",
      "sourceTitle": "PChome 商品頁：Acer 宏碁 Predator Connect T7 BE11000 Mesh Wi-Fi 7 電競路由器 / Acer 宏碁 Predator Connect T7 BE11000 Mesh Wi-Fi 7 電競路由器",
      "evidenceSnippet": "PChome 商品 API 於 2026-07-10 回傳同一商品頁「Acer 宏碁 Predator Connect T7 BE11000 Mesh Wi-Fi 7 電競路由器 / Acer 宏碁 Predator Connect T7 BE11000 Mesh Wi-Fi 7 電競路由器」查核價 NT$5,290，低於原先記錄史低。",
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
          "query": "site:reddit.com \"Acer Predator Connect T7\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Acer%20Predator%20Connect%20T7%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Acer Predator Connect T7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Acer%20Predator%20Connect%20T7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Acer Predator Connect T7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Acer%20Predator%20Connect%20T7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Acer Predator Connect T7\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Acer%20Predator%20Connect%20T7%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Acer Predator Connect T7\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Acer%20Predator%20Connect%20T7%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-mercusys-halo-h80x-3pack",
    "category": "wifi",
    "rank": 23,
    "budget": "mid",
    "channel": "tw",
    "brand": "Mercusys",
    "model": "Halo H80X 3入",
    "name": "AX3000 Wi-Fi 6 Mesh 網狀路由器三入組",
    "price": {
      "currency": "TWD",
      "amount": 5499,
      "converted": 5499,
      "confidence": "2026-12-20 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-20 PChome 同Halo H80X 3入公開價NT$5,499，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFEMA900F9H1Y/000001_1774858877.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFEM-A900F9H1Y",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 6",
      "AX3000 雙頻",
      "Mesh：支援 Halo Mesh，三入組",
      "Gigabit 有線埠"
    ],
    "description": "想讓客廳、書房和臥室共用同一個無線網路，可用三台 Halo 組成雙頻 Wi-Fi 6 Mesh。各節點另有 Gigabit 網路埠，方便電視就近接線。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAFEM-A900F9H1Y"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想用低預算一次鋪 3 顆，網速需求不追求 Wi-Fi 7 的家庭。",
    "recommendation": "低價三入 Mesh：價格非常漂亮，適合先解決死角，但長期韌體與售後可排在 TP-Link/ASUS 之後。",
    "score": 82,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "三入組",
      "Wi-Fi 6",
      "低價"
    ],
    "releaseDate": "2022-07-14",
    "historicalLow": {
      "status": "found",
      "amount": 2799,
      "currency": "TWD",
      "converted": 2799,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1229757201&cgp=4199",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Mercusys 水星 (3入組) Halo H80X Wi-Fi 6 AX3000 雙頻 全Gigabit 真Mesh路由器 wifi分享器 全屋網狀",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / Mercusys 水星 (3入組) Halo H80X Wi-Fi 6 AX3000 雙頻 全Gigabit 真Mesh路由器 wifi分享器 全屋網狀」最低價為 NT$2,799，最低點日期 2024-08-21。",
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
          "query": "site:reddit.com \"Mercusys Halo H80X 3入\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Mercusys%20Halo%20H80X%203%E5%85%A5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Mercusys Halo H80X 3入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Mercusys%20Halo%20H80X%203%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Mercusys Halo H80X 3入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Mercusys%20Halo%20H80X%203%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Mercusys Halo H80X 3入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Mercusys%20Halo%20H80X%203%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Mercusys Halo H80X 3入\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Mercusys%20Halo%20H80X%203%E5%85%A5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFEM-A900F9H1Y",
      "value": 4.9,
      "count": 76,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "wifi-xiaomi-ax3000-2pack",
    "category": "wifi",
    "rank": 24,
    "budget": "value",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "AX3000 2入",
    "name": "AX3000 Mesh 路由器兩件裝",
    "price": {
      "currency": "TWD",
      "amount": 2299,
      "converted": 2299,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同AX3000 2入公開價NT$2,299，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DYANAIA900HNEUP/000001_1730700224.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DYANAI-A900HNEUP",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 6",
      "AX3000 雙頻",
      "Mesh：支援 Xiaomi Mesh，兩件裝",
      "Gigabit 有線埠"
    ],
    "description": "兩房公寓可把一台放在客廳，另一台放在通往臥室的走道。這組兩件裝透過小米 Mesh 串連雙頻 Wi-Fi 6，固定使用的桌機也可接網路線。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DYANAI-A900HNEUP"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "預算很低、裝置數不多、只想改善基本覆蓋的小家庭。",
    "recommendation": "超低價 Mesh：兩件裝價格非常低，但若重視售後與長期韌體，ASUS/TP-Link 仍更安心。",
    "score": 81,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "二入組",
      "低價",
      "Xiaomi"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1839,
      "currency": "TWD",
      "converted": 1839,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1250667476&cgp=2159",
      "sourceTitle": "LBJ 比價撿便宜歷史價格：Xiaomi AX3000 Mesh 路由器兩件裝",
      "evidenceSnippet": "LBJ history for the Xiaomi Taiwan official two-pack contains 2026-06-19 at NT$1,839.",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-07-09",
      "note": "已由 worker 查核 BigGo、FindPrice、LBJ 與 PChome/小米官方；採 LBJ 小米台灣官方同款兩件裝 2026-06-19 NT$1,839。低於此價的不同型號、單件裝、福利品、二手或個人賣場候選均排除。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Xiaomi AX3000 使用者回報多層 Mesh 節點常只連主路由器，不能穩定串接較近的 AX3000，造成遠端節點訊號或速度不佳。",
      "issues": [
        {
          "title": "無線 Mesh 節點偏向星狀連回主機，無法指定較近上游",
          "detail": "問題只影響多節點無線 Mesh 情境；兩入組與單入硬體皆為相同 AX3000。若需要跨樓層多跳串接，建議優先規劃有線回程，並在退換貨期內確認節點實際拓樸。",
          "reportCount": 8,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Problem with Mesh on AX3000 — all nodes connecting to main router",
              "url": "https://www.reddit.com/r/Xiaomi/comments/13ijs0u/problem_with_mesh_on_ax3000_all_nodes_connecting/"
            },
            {
              "platform": "Lowyat Forum",
              "title": "Xiaomi AX3000 Mesh satellite ignores nearer node",
              "url": "https://forum.lowyat.net/topic/5441492"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DYANAI-A900HNEUP",
      "value": 5,
      "count": 91,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "wifi-tplink-archer-be220",
    "category": "wifi",
    "rank": 25,
    "budget": "value",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Archer BE220",
    "name": "BE3600 雙頻 Gigabit Wi-Fi 7 路由器",
    "price": {
      "currency": "TWD",
      "amount": 2299,
      "converted": 2299,
      "confidence": "2026-12-30 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "PChome Archer BE220 單件 NT$2,299。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFLVA900K13CR/000001_1779257487.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAN09-A900IK1F1",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻",
      "Mesh：未特別標示 Mesh",
      "Gigabit 有線埠"
    ],
    "description": "租屋套房想讓新手機用 Wi-Fi 7，桌上型電腦則維持 Gigabit 有線連線，可選這台 BE3600 雙頻路由器。另支援 VPN，方便規劃遠端工作。",
    "descriptionSources": [
      "https://www.tp-link.com/tw/home-networking/wifi-router/archer-be220/",
      "https://24h.pchome.com.tw/prod/DRAN09-A900IK1F1"
    ],
    "pros": [
      "單機路由規格清楚、適合集中式擺放",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "未特別標示 Mesh，不建議作為 2-3 台串接首選",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "小坪數、只需要單台便宜 Wi-Fi 7 主路由的人。",
    "recommendation": "單台低價推薦：價格低但不是 Mesh 首選，若要 2-3 台串接建議改 Deco 系列。",
    "score": 80,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "單台",
      "低價",
      "TP-Link",
      "Wi-Fi 7"
    ],
    "releaseDate": "2024-11-07",
    "historicalLow": {
      "status": "found",
      "amount": 2099,
      "currency": "TWD",
      "converted": 2099,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAN09-A900IK1F1",
      "sourceTitle": "Lowcast 比價趨勢：PChome TP-Link Archer BE220 WiFi 7 BE3600 雙頻 Gigabit 路由器 wifi分享器 EasyMesh 支援MOD VPN 3年保固",
      "evidenceSnippet": "Lowcast 同一刊登 DRAN09-A900IK1F1 於 2026-10-20 收盤價為 NT$2,099。當日 PChome 同 SKU 公開價格同值，API Qty 20。",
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
          "query": "site:reddit.com \"TP-Link Archer BE220\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TP-Link%20Archer%20BE220%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TP-Link Archer BE220\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TP-Link%20Archer%20BE220%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TP-Link Archer BE220\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TP-Link%20Archer%20BE220%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TP-Link Archer BE220\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TP-Link%20Archer%20BE220%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TP-Link Archer BE220\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TP-Link%20Archer%20BE220%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN09-A900IK1F1",
      "value": 5,
      "count": 296,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "wifi-mercusys-mr27be",
    "category": "wifi",
    "rank": 26,
    "budget": "value",
    "channel": "tw",
    "brand": "Mercusys",
    "model": "MR27BE",
    "name": "BE3600 雙頻 2.5G Wi-Fi 7 路由器",
    "price": {
      "currency": "TWD",
      "amount": 1799,
      "converted": 1799,
      "confidence": "2026-11-01 人工核對同型號、同版本原商品頁或官方SKU API公開報價；供貨、優惠與交期見註記。",
      "basis": "retailer_current",
      "note": "2026-11-01 人工核對PChome原始API同型號商品ID、名稱、正數庫存與公開網路價1799元；HTML另遇429限制，不把API當完整出貨承諾。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJ9A900HSRT9/000001_1755483449.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFJ9-A900HSRT9",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻",
      "Mesh：支援 EasyMesh，可用相容節點擴充",
      "2.5G + Gigabit"
    ],
    "description": "家用寬頻升級到千兆以上，可先利用 2.5G 網路埠搭配雙頻 Wi-Fi 7。若隔壁房間收訊偏弱，可再選相容的 EasyMesh 設備擴充。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAFJ9-A900HSRT9"],
    "pros": [
      "雙 2.5G 埠與 Wi-Fi 7 規格完整，適合入門升級",
      "支援 EasyMesh，可搭配相容節點擴充涵蓋範圍"
    ],
    "cons": [
      "EasyMesh 混用前仍需確認韌體版本與跨品牌相容性",
      "Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想最低成本進 Wi-Fi 7 與 2.5G 的小空間使用者。",
    "recommendation": "提供雙 2.5G、Wi-Fi 7 與 EasyMesh，適合想控制升級預算的人。建置多節點前仍要核對相容清單。",
    "score": 79,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "台灣公司貨 3 年（依 PChome／供應商頁面）",
    "tags": [
      "低價",
      "2.5G",
      "EasyMesh",
      "Mercusys"
    ],
    "releaseDate": "2024-11",
    "historicalLow": {
      "status": "found",
      "amount": 1399,
      "currency": "TWD",
      "converted": 1399,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1233322413&cgp=2208",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Mercusys 水星 MR27BE WiFi 7 BE3600 雙頻 2.5 Gigabit 無線網路路由器(Wi-Fi 7 分享器/MOD/VPN)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / Mercusys 水星 MR27BE WiFi 7 BE3600 雙頻 2.5 Gigabit 無線網路路由器(Wi-Fi 7 分享器/MOD/VPN)」最低價為 NT$1,399，最低點日期 2025-11-07。",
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
          "query": "site:reddit.com \"Mercusys MR27BE\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Mercusys%20MR27BE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Mercusys MR27BE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Mercusys%20MR27BE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Mercusys MR27BE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Mercusys%20MR27BE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Mercusys MR27BE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Mercusys%20MR27BE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Mercusys MR27BE\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Mercusys%20MR27BE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJ9-A900HSRT9",
      "value": 5,
      "count": 83,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-totolink-be5",
    "category": "wifi",
    "rank": 27,
    "budget": "value",
    "channel": "tw",
    "brand": "TOTOLINK",
    "model": "BE5",
    "name": "BE5100 Wi-Fi 7 Mesh 網狀路由器系統",
    "price": {
      "currency": "TWD",
      "amount": 1990,
      "converted": 1990,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 BE5 單件 NT$1,990。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJDA900JJ4D4/000001_1765268990.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11911072",
    "buyLabel": "Yahoo 自營｜BE5",
    "specs": [
      "Wi-Fi 7",
      "BE5100 雙頻",
      "Mesh：支援 Mesh",
      "Gigabit 有線埠"
    ],
    "description": "想在客廳看串流影片、書房開視訊會議，可用 BE5100 雙頻 Wi-Fi 7 路由器分配連線。日後調整格局也能搭配相容的 Mesh 節點。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11911072"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想找低價 Wi-Fi 7 Mesh 單顆，再慢慢補同品牌節點的人。",
    "recommendation": "低價 Mesh 候選：規格吸引人，但品牌售後與韌體體驗建議保守看待。",
    "score": 79,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "Yahoo 自營此賣場列 3 年保固，範圍依原廠條款，請保留購買證明。",
    "tags": [
      "Mesh",
      "低價",
      "TOTOLINK",
      "Wi-Fi 7"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1791,
      "currency": "TWD",
      "converted": 1791,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1259422159&cgp=17995307",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【TOTOLINK】BE5 BE5100 Wi-Fi7 Mesh 網狀路由器",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【TOTOLINK】BE5 BE5100 Wi-Fi7 Mesh 網狀路由器」最低價為 NT$1,791，最低點日期 2026-02-18。",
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
          "query": "site:reddit.com \"TOTOLINK BE5\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOTOLINK%20BE5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOTOLINK BE5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOTOLINK%20BE5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOTOLINK BE5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOTOLINK%20BE5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOTOLINK BE5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOTOLINK%20BE5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOTOLINK BE5\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOTOLINK%20BE5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11911072",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "wifi-dlink-m36",
    "category": "wifi",
    "rank": 28,
    "budget": "value",
    "channel": "tw",
    "brand": "D-Link",
    "model": "M36",
    "name": "BE3600 Wi-Fi 7 2.5G 無線 Mesh 路由器",
    "price": {
      "currency": "TWD",
      "amount": 2590,
      "converted": 2590,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "3C Town 的 D-Link M36 單台 NT$2,590，擴充 Mesh 節點需另購。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJ6A900JFC98/000001_1782210759.jpg",
    "buyUrl": "https://www.3ctown.com.tw/product_show.php?product_code=0000000098006",
    "buyLabel": "3C Town 購物中心",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻，2.4／5 GHz",
      "Mesh：可另購相容 AQUILA PRO AI 路由器或延伸器擴充",
      "1 個 2.5G WAN 與 3 個 2.5G LAN"
    ],
    "description": "電腦、遊戲主機和網路儲存設備都想接有線網路，可留意 M36 的 B1 硬體版。它有三個 2.5G 區域網路埠，另有一個 2.5G 外網埠。",
    "descriptionSources": ["https://www.dlink.com/tw/zh/-/media/product-pages/m/36/datasheet/m36b1datasheetv103ww.pdf#page=2", "https://www.3ctown.com.tw/product_show.php?product_code=0000000098006"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "偏好 D-Link、想先買單顆 Mesh 節點再擴充的人。",
    "recommendation": "可先以單台測試住家覆蓋範圍，再依需要另購 AQUILA PRO AI 相容節點。",
    "score": 79,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "3C Town 商品頁標示保固 1 年，實際期限及範圍以台灣原廠公告為準。",
    "tags": [
      "Mesh",
      "D-Link",
      "2.5G",
      "入門"
    ],
    "releaseDate": "2025-09-26",
    "historicalLow": {
      "status": "found",
      "amount": 2304,
      "currency": "TWD",
      "converted": 2304,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1273967154&cgp=2496",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：D-Link友訊 M36 BE3600 Wi-Fi 7無線路由器",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / D-Link友訊 M36 BE3600 Wi-Fi 7無線路由器」最低價為 NT$2,304，最低點日期 2026-06-21。",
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
          "query": "site:reddit.com \"D-Link M36\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22D-Link%20M36%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"D-Link M36\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22D-Link%20M36%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"D-Link M36\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22D-Link%20M36%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"D-Link M36\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22D-Link%20M36%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"D-Link M36\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22D-Link%20M36%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-netgear-rs100",
    "category": "wifi",
    "rank": 29,
    "budget": "mid",
    "channel": "tw",
    "brand": "NETGEAR",
    "model": "Nighthawk RS100",
    "name": "BE3600 雙頻 Wi-Fi 7 路由器",
    "price": {
      "currency": "TWD",
      "amount": 3888,
      "converted": 3888,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome Nighthawk RS100 品號公開報價 NT$3,888。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJAA900JUQYP/000001_1774520642.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFJA-A900JUQYP",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻",
      "Mesh：未特別標示 Mesh",
      "Gigabit 有線埠"
    ],
    "description": "書桌旁放一台分享器就能涵蓋的套房，可選夜鷹系列這款雙頻 Wi-Fi 7 路由器。適合主要使用 2.4 GHz 智慧家電和 5 GHz 筆電的住戶。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DRAFJA-A900JUQYP"
    ],
    "pros": [
      "單機路由規格清楚、適合集中式擺放",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "未特別標示 Mesh，不建議作為 2-3 台串接首選",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "偏好 NETGEAR Nighthawk 單機路由器的人。",
    "recommendation": "品牌單機候選：NETGEAR 口碑佳，但若要 Mesh 應改看 Orbi 系列。",
    "score": 78,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "NETGEAR",
      "單台",
      "Wi-Fi 7",
      "Nighthawk"
    ],
    "releaseDate": "2025",
    "historicalLow": {
      "status": "found",
      "amount": 2999,
      "currency": "TWD",
      "converted": 2999,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJA-A900JUQYP",
      "sourceTitle": "PChome 24h 購物：NIGHTHAWK RS100 BE3600 雙頻 WiFi 7 分享器/路由器 (美國品牌 資安有保障)",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-01 顯示同型號可信新品公開價 NT$2,999，低於既有史低 NT$3,390。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-01",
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
          "query": "site:reddit.com \"NETGEAR Nighthawk RS100\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22NETGEAR%20Nighthawk%20RS100%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"NETGEAR Nighthawk RS100\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22NETGEAR%20Nighthawk%20RS100%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"NETGEAR Nighthawk RS100\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22NETGEAR%20Nighthawk%20RS100%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"NETGEAR Nighthawk RS100\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22NETGEAR%20Nighthawk%20RS100%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"NETGEAR Nighthawk RS100\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22NETGEAR%20Nighthawk%20RS100%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJA-A900JUQYP",
      "value": 4.9,
      "count": 23,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "wifi-synology-rt6600ax",
    "category": "wifi",
    "rank": 31,
    "budget": "premium",
    "channel": "tw",
    "brand": "Synology",
    "model": "RT6600ax",
    "name": "三頻 Wi-Fi 6 Router 無線路由器",
    "price": {
      "currency": "TWD",
      "amount": 9999,
      "converted": 9999,
      "confidence": "2026-12-20 核對原商品主區公開價與供貨條件",
      "note": "2026-12-20 PChome 同RT6600ax公開價NT$9,999，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBS4VA900JIQU0/000001_1764896894.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAGCM-A900FQBH5",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "Wi-Fi 6",
      "AX6600 三頻",
      "Mesh：可作主路由，另購 RT6600ax、WRX560 或 MR2200ac 擴充",
      "1 個 2.5GbE 埠可切換 WAN 或 LAN，另有 1 個 Gigabit WAN 與 3 個 Gigabit LAN"
    ],
    "description": "家中有高速網路儲存設備，可將 2.5GbE 埠設為內網使用，也能改接外網。三頻 Wi-Fi 6 主機可搭配 WRX560 等相容機種擴充覆蓋。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAGCM-A900FQBH5"],
    "pros": [
      "單機路由規格清楚、適合集中式擺放",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "2.5GbE 埠只有一個，規劃高速網路時需取捨 WAN 與 LAN 用途",
      "擴大覆蓋需另購相容節點"
    ],
    "bestFor": "想要 Synology SRM、安全控管與三頻 Wi-Fi 6 的進階家庭。",
    "recommendation": "可先用 RT6600ax 管理網路分區，再依收訊死角增設相容的 Synology Mesh 節點。",
    "score": 78,
    "voltage": "變壓器輸入 AC 100–240V、50/60Hz",
    "warranty": "Synology 台灣標示保固 2 年，自收據所列購買日起算。",
    "tags": [
      "三頻",
      "Synology",
      "管理",
      "Wi-Fi 6"
    ],
    "releaseDate": "2022-05-11",
    "historicalLow": {
      "status": "found",
      "amount": 9499,
      "currency": "TWD",
      "converted": 9499,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1138069196&cgp=9999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Synology 群暉科技】RT6600ax 三頻 WiFi 6 路由器/分享器",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Synology 群暉科技】RT6600ax 三頻 WiFi 6 路由器/分享器」最低價為 NT$9,499，最低點日期 2024-12-04。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 RT6600ax 使用者回報 5GHz 無線涵蓋與吞吐異常偏低，近距離或隔一面牆即大幅降速，部分甚至掉線。",
      "issues": [
        {
          "title": "5GHz 無線涵蓋與吞吐異常偏低",
          "detail": "回報集中在 2022 年早期韌體；Synology 曾提供小型修補，部分案例改善、另有使用者表示未改善。建議先更新最新穩定 SRM，並在退換貨期以 5GHz-1／5GHz-2、隔牆與遠距離實測。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "RT6600ax HORRIBLE wireless performance compared with RT2600ac",
              "url": "https://www.reddit.com/r/synology/comments/vom2ch/rt6600ax_horrible_wireless_performance_compared/"
            },
            {
              "platform": "SNBForums",
              "title": "Synology RT6600AX",
              "url": "https://www.snbforums.com/threads/synology-rt6600ax.78823/"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAGCM-A900FQBH5",
      "value": 5,
      "count": 41,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-asus-rt-be88u",
    "category": "wifi",
    "rank": 32,
    "budget": "premium",
    "channel": "tw",
    "brand": "ASUS",
    "model": "RT-BE88U",
    "name": "BE7200 Wi-Fi 7 AiMesh 雙頻電競路由器",
    "price": {
      "currency": "TWD",
      "amount": 9999,
      "converted": 9999,
      "confidence": "2027-01-01 核對Yahoo 購物中心同款商品及購買選項",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 RT-BE88U 單件 NT$9,999。薪創數位單台雙頻版本，未計點數或信用卡優惠。"
    },
    "image": "https://img.yec.tw/cl/api/res/1.2/ZJ0daOEssjWV9uScT5QitQ--/YXBwaWQ9eXR3bWFsbDtoPTYwMDtxPTEwMDt3PTYwMA--/https://img.yec.tw/fy/2064/item/p0128264835375-item-1017xf4x1000x1000-m.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=p0128264835375",
    "buyLabel": "Yahoo 購物中心",
    "specs": [
      "Wi-Fi 7",
      "BE7200 雙頻",
      "Mesh：支援 AiMesh",
      "多 Gigabit / 10G 依商品頁"
    ],
    "description": "電腦常在家中傳送大型影音檔案，可用 10G 介面銜接相容的有線設備。這台 BE7200 路由器提供雙頻 Wi-Fi 7，也能整合既有 AiMesh 節點。",
    "descriptionSources": [
      "https://www.asus.com/tw/networking-iot-servers/wifi-routers/asus-wifi-routers/rt-be88u/techspec/",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=p0128264835375"
    ],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "有多台有線設備、NAS、遊戲主機，並想保留 AiMesh 的進階使用者。",
    "recommendation": "高階 ASUS 推薦：有線擴充與韌體功能強，但一般家庭可先看 ZenWiFi/RT-BE58U。",
    "score": 77,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "Yahoo 購物中心薪創數位標示保固 3 年，範圍依台灣原廠及購買憑證。",
    "tags": [
      "AiMesh",
      "高階",
      "ASUS",
      "多埠"
    ],
    "releaseDate": "2024-04-01",
    "historicalLow": {
      "status": "found",
      "amount": 8111,
      "currency": "TWD",
      "converted": 8111,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1237717540&cgp=8488",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：ASUS 華碩 ROG Rapture RT-BE88U BE7200 WiFi 7 雙頻電競路由器",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / ASUS 華碩 ROG Rapture RT-BE88U BE7200 WiFi 7 雙頻電競路由器」最低價為 NT$8,111，最低點日期 2025-11-01。",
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
          "query": "site:reddit.com \"ASUS RT-BE88U\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20RT-BE88U%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS RT-BE88U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20RT-BE88U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS RT-BE88U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20RT-BE88U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS RT-BE88U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20RT-BE88U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS RT-BE88U\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20RT-BE88U%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-tplink-archer-be805",
    "category": "wifi",
    "rank": 33,
    "budget": "premium",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Archer BE805",
    "name": "BE19000 三頻 10G Wi-Fi 7 路由器",
    "price": {
      "currency": "TWD",
      "amount": 12999,
      "converted": 12999,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 自營同款單機價。不計點數、贈品、個人券及刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAN5BA900HQT2A/000001_1780372414.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11189299",
    "buyLabel": "Yahoo 自營｜Archer BE805",
    "specs": [
      "Wi-Fi 7",
      "BE19000 三頻",
      "Mesh：未特別標示 Mesh",
      "雙 10G"
    ],
    "description": "想讓高速寬頻和工作站各用一條 10G 網路線，這台提供獨立的 10G 外網與內網埠。其他行動裝置可用三頻 Wi-Fi 7 連線。",
    "descriptionSources": ["https://www.tp-link.com/tw/home-networking/wifi-router/archer-be805/", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11189299"],
    "pros": [
      "單機路由規格清楚、適合集中式擺放",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "未特別標示 Mesh，不建議作為 2-3 台串接首選",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "追求單台高吞吐、雙 10G、有線內網與高速 NAS 的玩家。",
    "recommendation": "高吞吐單機：規格漂亮，但若主要需求是全屋覆蓋，Deco Mesh 更適合。",
    "score": 77,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "Yahoo 自營此賣場列 3 年保固，範圍依原廠條款，請保留購買證明。",
    "tags": [
      "10G",
      "三頻",
      "TP-Link",
      "旗艦"
    ],
    "releaseDate": "2024-09",
    "historicalLow": {
      "status": "found",
      "amount": 8388,
      "currency": "TWD",
      "converted": 8388,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1232197980&cgp=12999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【TP-Link】Wi-Fi 7 BE19000三頻12串流10G無線網路路由器 分享器(支援AI筆電/EasyMesh/VPN/Archer BE805)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【TP-Link】Wi-Fi 7 BE19000三頻12串流10G無線網路路由器 分享器(支援AI筆電/EasyMesh/VPN/Archer BE805)」最低價為 NT$8,388，最低點日期 2025-08-18。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Archer BE805 使用者回報 2.4／5GHz SSID 或全部 Wi-Fi 用戶端會隨機消失或斷線，通常需重新啟動。",
      "issues": [
        {
          "title": "Wi-Fi SSID 消失或全部用戶端斷線",
          "detail": "回報可能受韌體版本影響，但後續版本仍有人遇到；建議確認硬體版本與穩定韌體，並在多頻段、多用戶端負載下測試。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "TP-Link Community",
              "title": "Archer BE805 keep dropping",
              "url": "https://community.tp-link.com/en/home/forum/topic/703524"
            },
            {
              "platform": "TP-Link Community",
              "title": "2.4G/5GHz Wi-Fi function stops after a while",
              "url": "https://community.tp-link.com/en/home/forum/topic/741120?moduleId=40"
            },
            {
              "platform": "Reddit",
              "title": "How is the BE11000 as far as wireless speed and range?",
              "url": "https://www.reddit.com/r/TpLink/comments/1gqs7z8/how_is_the_be11000_as_far_as_wireless_speed_and/"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11189299",
      "value": 5,
      "count": 4,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "wifi-tplink-archer-be900",
    "category": "wifi",
    "rank": 34,
    "budget": "premium",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Archer BE900",
    "name": "BE24000 四頻 10G Wi-Fi 7 路由器",
    "price": {
      "currency": "TWD",
      "amount": 16999,
      "converted": 16999,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-13 PChome 同Archer BE900公開價NT$16,999，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAN5BA900HF2LS/000001_1782099036.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAN5B-A900HF2LS",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE24000 四頻",
      "Mesh：未特別標示 Mesh",
      "雙 10G"
    ],
    "description": "家裡多人同時追劇、打電動和傳檔，可用四頻 Wi-Fi 7 把裝置分散到不同頻段。兩個 10G 介面也方便規劃高速光纖與有線內網。",
    "descriptionSources": ["https://www.tp-link.com/tw/home-networking/wifi-router/archer-be900/", "https://24h.pchome.com.tw/prod/DRAN5B-A900HF2LS"],
    "pros": [
      "單機路由規格清楚、適合集中式擺放",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "未特別標示 Mesh，不建議作為 2-3 台串接首選",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想看 TP-Link 單機天花板、家中有大量高階裝置的人。",
    "recommendation": "旗艦規格參考：性能上限高，但價格也高，不是多數家庭 CP 首選。",
    "score": 76,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "10G",
      "四頻",
      "旗艦",
      "TP-Link"
    ],
    "releaseDate": "2023-04-17",
    "historicalLow": {
      "status": "found",
      "amount": 15787,
      "currency": "TWD",
      "converted": 15787,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN5B-A900HF2LS",
      "sourceTitle": "TP-Link Archer BE900 原商品頁",
      "evidenceSnippet": "2026-12-10 原商品主標題：Archer BE900 Wi-Fi 7 BE24000四頻16串流 雙10G路由器 wifi分享器 EasyMesh 支援MOD VPN；PChome DRAN5B-A900HF2LS 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 7；採公開價 NT$15,787。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-10",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Archer BE900 使用者回報路由器會不定時自行重新啟動或完全凍結，造成所有裝置斷線。",
      "issues": [
        {
          "title": "自行重啟或完全凍結",
          "detail": "部分回報可能與特定韌體版本有關，官方後續版本曾修正重啟問題；仍建議先更新、重設後測試，並避免在確認穩定前承擔關鍵網路。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "TP-Link Community",
              "title": "Archer BE900 v2.6 restarts by itself",
              "url": "https://community.tp-link.com/en/home/forum/topic/745810"
            },
            {
              "platform": "TP-Link Community",
              "title": "BE900 restarts suddenly",
              "url": "https://community.tp-link.com/en/home/forum/topic/744458"
            },
            {
              "platform": "TP-Link Community",
              "title": "Router completely Freezes",
              "url": "https://community.tp-link.com/us/home/forum/topic/732228?replyId=1483126"
            },
            {
              "platform": "TP-Link Community",
              "title": "Keeps rebooting and factory reset does not work",
              "url": "https://community.tp-link.com/en/home/forum/topic/731430"
            },
            {
              "platform": "Reddit",
              "title": "Finally got my hands on Archer BE900",
              "url": "https://www.reddit.com/r/TpLink/comments/12mkbeb/finally_got_my_hands_on_this_one_archer_be900/"
            },
            {
              "platform": "Reddit",
              "title": "BE900 latest firmware looking brighter",
              "url": "https://www.reddit.com/r/TpLink/comments/193iy1g/be900_latest_firmware_looking_brighter/"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN5B-A900HF2LS",
      "value": 4.9,
      "count": 46,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-netgear-rs300",
    "category": "wifi",
    "rank": 35,
    "budget": "mid",
    "channel": "tw",
    "brand": "NETGEAR",
    "model": "Nighthawk RS300",
    "name": "BE9300 三頻 Wi-Fi 7 旗艦路由器",
    "price": {
      "currency": "TWD",
      "amount": 7777,
      "converted": 7777,
      "confidence": "2027-01-02 核對同款主商品售價及購買條件",
      "note": "NETGEAR 台灣旗艦店 BE9300 三頻六串流單台 NT$7,777，可直接購買。未折抵會員點數或計入壁掛配件，實際交期請向店家確認。",
      "basis": "retailer_current"
    },
    "image": "https://assets.netgear.com/transform/c30d4bfd-2366-4ed1-ba0f-f47f6fc678f1/rs300_v1?io=transform:trim&io=transform:fit,width:768,height:768,gravity:center&quality=95",
    "buyUrl": "https://www.netgearstore.com.tw/products/rs300",
    "buyLabel": "NETGEAR 台灣旗艦店",
    "specs": [
      "Wi-Fi 7",
      "BE9300 六串流三頻（2.4／5／6 GHz）",
      "Mesh：台灣旗艦店未標示相容的多機組網方式",
      "1 個 2.5G WAN、2 個 2.5G LAN 及 2 個 1G LAN"
    ],
    "description": "桌機在下載遊戲，筆電同時開視訊會議，可讓相容的新裝置改用 6 GHz。這款夜鷹路由器為六串流三頻 Wi-Fi 7，仍保留舊設備常用的頻段。",
    "descriptionSources": [
      "https://www.netgearstore.com.tw/products/rs300",
      "https://www.netgear.com/home/wifi/routers/rs300/"
    ],
    "pros": [
      "單機路由規格清楚、適合集中式擺放",
      "兩個 2.5G LAN 可分接高速桌機和 NAS"
    ],
    "cons": [
      "未特別標示 Mesh，不建議作為 2-3 台串接首選",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "偏好 NETGEAR Nighthawk，想要三頻 Wi-Fi 7 單台主路由的人。",
    "recommendation": "想把高速桌機和 NAS 直接接上主路由器，可利用兩個 2.5G LAN。需多台串接時，先確認 Mesh 相容性，並留意使用者回報的斷線問題。",
    "score": 76,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "台灣旗艦店商品頁未列本款保固年限，購買前請向店家確認台灣保固與送修方式。",
    "tags": [
      "NETGEAR",
      "三頻",
      "單台",
      "高階"
    ],
    "releaseDate": "2024-06-11",
    "historicalLow": {
      "status": "found",
      "amount": 4999,
      "currency": "TWD",
      "converted": 4999,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJA-A900IFBVA",
      "sourceTitle": "PChome 24h 購物：NETGEAR 夜鷹 Nighthawk RS300 BE9300 6串流 三頻 WiFi 7 旗艦級分享器/路由器",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-02 顯示同型號可信新品公開價 NT$4,999，低於既有史低 NT$5,888。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-02",
      "note": "採用 PChome 24h 購物當日可購商品的同型號新品公開價；不含會員券、點數、信用卡回饋、二手、福利、展示、拆封或整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 RS300 使用者回報路由器會隨機讓有線或無線裝置失去 Internet，部分情況必須斷電重啟。",
      "issues": [
        {
          "title": "有線與無線裝置隨機失去網路",
          "detail": "案例包含升級韌體後 Wi-Fi 隨機斷線、新機每數分鐘失網，以及重啟後很快復發；建議保留退換貨期並同時測試有線與無線長時間負載。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Nighthawk RS300 driving me insane",
              "url": "https://www.reddit.com/r/NETGEAR/comments/1h2ynvi/nighthawk_rs300_driving_me_insane/"
            },
            {
              "platform": "NETGEAR Community",
              "title": "Nighthawk RS300 randomly fails, requires power reset",
              "url": "https://community.netgear.com/discussions/nighthawk-wifi-7-be/nighthawk-rs300-wireless-router-randomly-fails-requires-power-reset/2449770"
            },
            {
              "platform": "NETGEAR Community",
              "title": "NETGEAR Nighthawk RS300 disconnects after firmware update",
              "url": "https://community.netgear.com/discussions/nighthawk-wifi-7-be/re-netgear-nighthawk-rs300/2416061"
            },
            {
              "platform": "NETGEAR Community",
              "title": "RS300 random disconnect from the Internet",
              "url": "https://community.netgear.com/discussions/nighthawk-wifi-7-be/re-rs300-random-disconnect-from-the-internet/2450511"
            },
            {
              "platform": "NETGEAR Community",
              "title": "RS300 reply in Nighthawk Wi-Fi discussion",
              "url": "https://community.netgear.com/discussions/nighthawk-wifi-7-be/rif--nighthawk-rs200---no-wifi-after-reboot---internet-via-lan-ok/2437053/replies/2437074"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "wifi-zyxel-usg-lite-60ax",
    "category": "wifi",
    "rank": 36,
    "budget": "mid",
    "channel": "tw",
    "brand": "Zyxel",
    "model": "USG LITE 60AX",
    "name": "AX6000 Wi-Fi 6 雲端安全路由器",
    "price": {
      "currency": "TWD",
      "amount": 5927,
      "converted": 5927,
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-24 Yahoo購物中心同USG LITE 60AX公開價NT$5,927，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAF0IA900HO2DR/000001_1777023675.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12327907",
    "buyLabel": "Yahoo購物中心｜同型號新品",
    "specs": [
      "Wi-Fi 6",
      "AX6000 雙頻",
      "Mesh：未特別標示 Mesh",
      "Gigabit 有線埠"
    ],
    "description": "小型辦公室想從雲端管理網路，又希望同一台設備能提供無線上網，可用這款 AX6000 雙頻 Wi-Fi 6 路由器連接員工筆電與行動裝置。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12327907"],
    "pros": [
      "單機路由規格清楚、適合集中式擺放",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "未特別標示 Mesh，不建議作為 2-3 台串接首選",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "重視資安防護、雲端管理或小型辦公室的人。",
    "recommendation": "資安管理候選：功能取向和一般家用 Mesh 不同，適合需要防護/控管的人。",
    "score": 76,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "Yahoo 原商品頁列原廠保固 1 年（新品瑕疵）；依 Zyxel 台灣保固條款辦理。",
    "tags": [
      "資安",
      "Zyxel",
      "小辦公",
      "Wi-Fi 6"
    ],
    "releaseDate": "2024-06-03",
    "historicalLow": {
      "status": "found",
      "amount": 4780,
      "currency": "TWD",
      "converted": 4780,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12327907",
      "sourceTitle": "Yahoo 購物中心：Zyxel 合勤 USG LITE 60AX AX6000 Wi-Fi 6 資安路由器（12327907）",
      "evidenceSnippet": "2026-11-14 07:54:07（台灣）擷取同型 Yahoo 自營完整單台商品 12327907／41234370；主區顯示可購，公開單件 9 折 NT$4,780，原頁活動資料至同日 08:00:59。",
      "sourceKind": "retailer_page",
      "confidence": "high",
      "checkedAt": "2026-11-14",
      "note": "該檔原價 NT$5,311，國內快速宅配及超取達原頁免運門檻；不扣點數、信用卡、會員券或登記活動。LBJ 原同型刊登在 2026-11-02 為 NT$5,391，另作參考。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Zyxel USG LITE 60AX\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Zyxel%20USG%20LITE%2060AX%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Zyxel USG LITE 60AX\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Zyxel%20USG%20LITE%2060AX%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Zyxel USG LITE 60AX\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Zyxel%20USG%20LITE%2060AX%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Zyxel USG LITE 60AX\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Zyxel%20USG%20LITE%2060AX%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Zyxel USG LITE 60AX\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Zyxel%20USG%20LITE%2060AX%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-msi-radix-axe6600",
    "category": "wifi",
    "rank": 37,
    "budget": "mid",
    "channel": "tw",
    "brand": "MSI",
    "model": "RadiX AXE6600",
    "name": "Wi-Fi 6E 三頻電競路由器",
    "price": {
      "currency": "TWD",
      "amount": 7990,
      "converted": 7990,
      "confidence": "2026-12-20 核對原商品主區公開價與供貨條件",
      "note": "2026-12-20 PChome 同RadiX AXE6600公開價NT$7,990，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFKSA900HEQVN/000001_1713512948.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFKS-A900HEQVN",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 6E",
      "AXE6600 三頻",
      "Mesh：未特別標示 Mesh",
      "2.5G/Gigabit 依商品頁"
    ],
    "description": "電競電腦已裝 Wi-Fi 6E 網卡，可在近距離使用 6 GHz 頻段，把常用的 5 GHz 留給其他設備。三頻設計也能照顧較舊的智慧家電。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAFKS-A900HEQVN"],
    "pros": [
      "單機路由規格清楚、適合集中式擺放",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "未特別標示 Mesh，不建議作為 2-3 台串接首選",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "MSI 電競設備使用者，想要 Wi-Fi 6E 三頻單台路由。",
    "recommendation": "電競單機候選：有 6GHz 頻段，但 Mesh 串接與售後成熟度可和 ASUS/TP-Link 比較。",
    "score": 75,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Wi-Fi 6E",
      "電競",
      "MSI",
      "三頻"
    ],
    "releaseDate": "2023-02-16",
    "historicalLow": {
      "status": "found",
      "amount": 3799,
      "currency": "TWD",
      "converted": 3799,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFKS-A900HEQVN",
      "sourceTitle": "PChome｜MSI RadiX AXE6600",
      "evidenceSnippet": "2026-11-05 查核 PChome 商品 DRAFKS-A900HEQVN（MSI RadiX AXE6600），當時 API 庫存 18 件，公開折扣價 NT$3,799。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限三頻 Wi-Fi 6E 無線路由器單機，排除 AX6600。採本站歷次查核中可驗證的同款新品低點，未另扣個人券、點數或信用卡回饋。原頁售價會隨活動變動。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"MSI RadiX AXE6600\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22MSI%20RadiX%20AXE6600%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MSI RadiX AXE6600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22MSI%20RadiX%20AXE6600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"MSI RadiX AXE6600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22MSI%20RadiX%20AXE6600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"MSI RadiX AXE6600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22MSI%20RadiX%20AXE6600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"MSI RadiX AXE6600\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22MSI%20RadiX%20AXE6600%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFKS-A900HEQVN",
      "value": 5,
      "count": 7,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "wifi-acer-ovia-t360",
    "category": "wifi",
    "rank": 38,
    "budget": "value",
    "channel": "tw",
    "brand": "Acer",
    "model": "Connect Ovia T360",
    "name": "Wi-Fi 7 路由器",
    "price": {
      "currency": "TWD",
      "amount": 2990,
      "converted": 2990,
      "confidence": "2026-12-20 核對原商品主區公開價與供貨條件",
      "note": "2026-12-20 PChome 同Connect Ovia T360公開價NT$2,990，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJ8A900JSZV4/000001_1773200906.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFJ8-A900JSZV4",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻",
      "Mesh：支援 Mesh",
      "Gigabit 有線埠"
    ],
    "description": "家裡已有雙頻手機和平板，計畫換新筆電時可先用 BE3600 路由器升級 Wi-Fi 7。這款支援 Mesh，日後可按房間收訊狀況增加相容節點。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAFJ8-A900JSZV4"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想試 Acer Wi-Fi 7 入門 Mesh 生態的人。",
    "recommendation": "Acer 入門候選：價格低且標示 Mesh，但品牌網通生態仍不如傳統網通大廠完整。",
    "score": 75,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "Acer",
      "低價",
      "Wi-Fi 7"
    ],
    "releaseDate": "2026-03",
    "historicalLow": {
      "status": "found",
      "amount": 2190,
      "currency": "TWD",
      "converted": 2190,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1270863201&cgp=2590",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【燦坤線上購物】Acer Connect Ovia T360 Wi-Fi 7雙頻路由器",
      "evidenceSnippet": "LBJ 燦坤 Acer Connect Ovia T360 同一新品 PID 於 2026-11-06 記錄 NT$2,190；燦坤速速GO 南勢角店、新營三民店同型商品卡均公開標示 NT$2,190。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-13",
      "note": "同型新品公開門市活動價；單品全站入口價格可能不同，門市自取與配送範圍依地址確認，未扣私人券或回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Acer Connect Ovia T360\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Acer%20Connect%20Ovia%20T360%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Acer Connect Ovia T360\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Acer%20Connect%20Ovia%20T360%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Acer Connect Ovia T360\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Acer%20Connect%20Ovia%20T360%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Acer Connect Ovia T360\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Acer%20Connect%20Ovia%20T360%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Acer Connect Ovia T360\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Acer%20Connect%20Ovia%20T360%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJ8-A900JSZV4",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-xiaomi-ax3000-1pack",
    "category": "wifi",
    "rank": 39,
    "budget": "value",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "AX3000 1入",
    "name": "AX3000 Mesh 路由器一件裝",
    "price": {
      "currency": "TWD",
      "amount": 1349,
      "converted": 1349,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同AX3000 1入公開價NT$1,349，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DYANAIA900HNETW/000001_1730700267.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DYANAI-A900HNETW",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 6",
      "AX3000 雙頻",
      "Mesh：支援 Xiaomi Mesh",
      "Gigabit 有線埠"
    ],
    "description": "原本的小米 Mesh 只差一個節點就能延伸到書房，可選 AX3000 一件裝。它支援雙頻 Wi-Fi 6，也能用 Gigabit 網路埠接上桌機。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DYANAI-A900HNETW"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "預算極低的小宅或租屋族。",
    "recommendation": "低價單顆 Mesh：價格很低，可加購節點，但重視售後者仍建議上 ASUS/TP-Link。",
    "score": 74,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "低價",
      "Xiaomi",
      "Wi-Fi 6"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1095,
      "currency": "TWD",
      "converted": 1095,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1228402219&cgp=1199",
      "sourceTitle": "LBJ 比價撿便宜歷史價格：PChome Xiaomi AX3000 Mesh 路由器一件裝",
      "evidenceSnippet": "LBJ PChome history shows NT$1,095 on 2025-07-09, 2024-08-05, and 2024-07-09 for the one-pack.",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "已由 worker 查核 PChome、LBJ、BigGo 與 FindPrice；採 LBJ PChome 同品一件裝歷史低點 NT$1,095。低於此價的福利品、二手、已下架、非 AX3000 Mesh 一件裝或拍賣非官方來源均排除。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Xiaomi AX3000 使用者回報多層 Mesh 節點常只連主路由器，不能穩定串接較近的 AX3000，造成遠端節點訊號或速度不佳。",
      "issues": [
        {
          "title": "無線 Mesh 節點偏向星狀連回主機，無法指定較近上游",
          "detail": "問題只影響多節點無線 Mesh 情境；單入與兩入組硬體皆為相同 AX3000。若需要跨樓層多跳串接，建議優先規劃有線回程，並在退換貨期內確認節點實際拓樸。",
          "reportCount": 8,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Problem with Mesh on AX3000 — all nodes connecting to main router",
              "url": "https://www.reddit.com/r/Xiaomi/comments/13ijs0u/problem_with_mesh_on_ax3000_all_nodes_connecting/"
            },
            {
              "platform": "Lowyat Forum",
              "title": "Xiaomi AX3000 Mesh satellite ignores nearer node",
              "url": "https://forum.lowyat.net/topic/5441492"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DYANAI-A900HNETW",
      "value": 4.9,
      "count": 76,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-totolink-x30-se",
    "category": "wifi",
    "rank": 40,
    "budget": "value",
    "channel": "tw",
    "brand": "TOTOLINK",
    "model": "X30 SE",
    "name": "AX3000 Wi-Fi 6 Mesh 網狀路由器系統",
    "price": {
      "currency": "TWD",
      "amount": 990,
      "converted": 990,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 X30 SE 單件 NT$990。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJ8A900JNW9S/000001_1768979044.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/TOTOLINK-X30-SE-AX3000-WiFi6-Mesh-%E7%B6%B2%E7%8B%80%E8%B7%AF%E7%94%B1%E5%99%A8%E7%B3%BB%E7%B5%B1-%E5%88%86%E4%BA%AB%E5%99%A8-%E8%81%AF%E7%99%BC%E7%A7%91%E6%99%B6-11961659.html",
    "buyLabel": "Yahoo 購物中心自營",
    "specs": [
      "Wi-Fi 6",
      "AX3000 雙頻",
      "Mesh：支援 Mesh",
      "Gigabit 有線埠"
    ],
    "description": "打算將 Wi-Fi 6 從客廳延伸到工作陽台，可用這款聯發科晶片的 AX3000 雙頻路由器組 Mesh。固定的網路設備可走 Gigabit 有線連線。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/TOTOLINK-X30-SE-AX3000-WiFi6-Mesh-%E7%B6%B2%E7%8B%80%E8%B7%AF%E7%94%B1%E5%99%A8%E7%B3%BB%E7%B5%B1-%E5%88%86%E4%BA%AB%E5%99%A8-%E8%81%AF%E7%99%BC%E7%A7%91%E6%99%B6-11961659.html"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "只想用最低成本補 Wi-Fi 6 Mesh 覆蓋的人。",
    "recommendation": "最低價參考：價格很殺，但不作為主要推薦，適合預算優先且能接受售後風險的人。",
    "score": 73,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "台灣通路單機，原廠保固年限與範圍依購買憑證及品牌條款。",
    "tags": [
      "Mesh",
      "最低價",
      "TOTOLINK",
      "Wi-Fi 6"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 849,
      "currency": "TWD",
      "converted": 849,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=535695770&cgp=8492501",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：TOTOLINK X30 SE AX3000 WiFi-6 雙頻無線路由器 WIFI 路由器 Wifi分享器 MESH",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「蝦皮商城 - 阿義電腦｜義展科技 / TOTOLINK X30 SE AX3000 WiFi-6 雙頻無線路由器 WIFI 路由器 Wifi分享器 MESH」最低價為 NT$849，最低點日期 2026-06-09。",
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
          "query": "site:reddit.com \"TOTOLINK X30 SE\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TOTOLINK%20X30%20SE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TOTOLINK X30 SE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TOTOLINK%20X30%20SE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TOTOLINK X30 SE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TOTOLINK%20X30%20SE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TOTOLINK X30 SE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TOTOLINK%20X30%20SE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TOTOLINK X30 SE\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TOTOLINK%20X30%20SE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-qnap-qhora-301w",
    "category": "wifi",
    "rank": 41,
    "budget": "mid",
    "channel": "tw",
    "brand": "QNAP",
    "model": "QHora-301W",
    "name": "Wi-Fi 6 雙 10GbE SD-WAN 路由器",
    "price": {
      "currency": "TWD",
      "amount": 9999,
      "converted": 9999,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 QHora-301W 單件 NT$9,999。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAG6JA900AUW3D/000001_1626400932.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11779542",
    "buyLabel": "Yahoo 自營｜QHora-301W",
    "specs": [
      "Wi-Fi 6",
      "AX3600 雙頻",
      "Mesh：未特別標示 Mesh",
      "雙 10GbE"
    ],
    "description": "工作室需要在高速有線網路和無線筆電間傳檔，可用雙 10GbE 介面整合交換器與儲存設備。這台也支援雙頻 Wi-Fi 6 和跨據點 SD-WAN。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11779542"],
    "pros": [
      "單機路由規格清楚、適合集中式擺放",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "未特別標示 Mesh，不建議作為 2-3 台串接首選",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "有 QNAP NAS、10GbE 內網或 SD-WAN 需求的進階使用者。",
    "recommendation": "專業用途候選：雙 10G 很少見，但一般家庭 Mesh 覆蓋不是它的主場。",
    "score": 73,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "Yahoo 自營此賣場列 1 年保固，範圍依原廠條款，請保留購買證明。",
    "tags": [
      "10G",
      "QNAP",
      "SD-WAN",
      "進階"
    ],
    "releaseDate": "2020-11-06",
    "historicalLow": {
      "status": "found",
      "amount": 7490,
      "currency": "TWD",
      "converted": 7490,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAG6J-A900AUW3D",
      "sourceTitle": "PChome 24h 購物：QNAP 威聯通 QHora-301W 新世代 Wi-Fi 6 雙 10GbE SD-WAN 路由器",
      "evidenceSnippet": "PChome 商品 API 於 2026-07-22 回傳同型號可信新品公開價 NT$7,490，低於既有史低 NT$7,740。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-07-22",
      "note": "採用 PChome 當日可購商品 API 的同型號新品公開價；不含會員券、點數、信用卡回饋、二手、福利、展示、拆封或整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"QNAP QHora-301W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22QNAP%20QHora-301W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"QNAP QHora-301W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22QNAP%20QHora-301W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"QNAP QHora-301W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22QNAP%20QHora-301W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"QNAP QHora-301W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22QNAP%20QHora-301W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"QNAP QHora-301W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22QNAP%20QHora-301W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-cudy-ax3000-mesh",
    "category": "wifi",
    "rank": 42,
    "budget": "value",
    "channel": "tw",
    "brand": "Cudy",
    "model": "AX3000 2.5G Mesh",
    "name": "AX3000 2.5Gbps Mesh Wi-Fi 6 路由器",
    "price": {
      "currency": "TWD",
      "amount": 1720,
      "converted": 1720,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同AX3000 2.5G Mesh公開價NT$1,720，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJ8A900JX7UY/000001_1776333176.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFJ8-A900JX7UY",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 6",
      "AX3000 雙頻",
      "Mesh：支援 Mesh",
      "2.5G + Gigabit"
    ],
    "description": "家中設備仍以 Wi-Fi 6 為主，又想把有線網路升級至 2.5G，可選這款 AX3000 雙頻 Mesh 路由器。擴充前先確認既有節點是否相容。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAFJ8-A900JX7UY"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想要低價 2.5G + Wi-Fi 6 Mesh 的進階玩家。",
    "recommendation": "規格低價候選：硬體規格漂亮，但品牌售後與韌體口碑要自行斟酌。",
    "score": 72,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "2.5G",
      "低價",
      "Cudy"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1690,
      "currency": "TWD",
      "converted": 1690,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1274278799&cgp=16903290",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)cudy M3000 AX3000 MESH WIFI6 無線網狀路由器 2.5Gbps 大坪數及電競玩家適用",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)cudy M3000 AX3000 MESH WIFI6 無線網狀路由器 2.5Gbps 大坪數及電競玩家適用」最低價為 NT$1,690，最低點日期 2026-06-09。",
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
          "query": "site:reddit.com \"Cudy AX3000 2.5G Mesh\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Cudy%20AX3000%202.5G%20Mesh%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Cudy AX3000 2.5G Mesh\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Cudy%20AX3000%202.5G%20Mesh%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Cudy AX3000 2.5G Mesh\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Cudy%20AX3000%202.5G%20Mesh%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Cudy AX3000 2.5G Mesh\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Cudy%20AX3000%202.5G%20Mesh%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Cudy AX3000 2.5G Mesh\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Cudy%20AX3000%202.5G%20Mesh%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-cudy-be3600",
    "category": "wifi",
    "rank": 43,
    "budget": "value",
    "channel": "tw",
    "brand": "Cudy",
    "model": "WR3600 BE3600",
    "name": "BE3600 Wi-Fi 7 雙頻無線網狀路由器",
    "price": {
      "currency": "TWD",
      "amount": 2290,
      "converted": 2290,
      "confidence": "2026-11-01 人工核對同型號、同版本原商品頁或官方SKU API公開報價；供貨、優惠與交期見註記。",
      "basis": "retailer_current",
      "note": "2026-11-01 人工核對PChome原始API同型號商品ID、名稱、正數庫存與公開網路價2290元；HTML另遇429限制，不把API當完整出貨承諾。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFLTA900JMCU4/000001_1776166910.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFLT-A900JMCU4",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻",
      "Mesh：標示網狀路由器，需確認同型號 Mesh 串接",
      "Gigabit 有線埠"
    ],
    "description": "想讓手機使用雙頻 Wi-Fi 7，電視盒則接 Gigabit 網路線，可用 WR3600 作為客廳主機。準備跨房間組網時，先核對相容的 Mesh 型號。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAFLT-A900JMCU4"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想低價嘗試 Wi-Fi 7 單台路由的人。",
    "recommendation": "低價 Wi-Fi 7 參考：價格漂亮，但 Mesh 串接與售後成熟度仍建議保守看待。",
    "score": 72,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "低價",
      "Mesh",
      "Cudy",
      "Wi-Fi 7"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1790,
      "currency": "TWD",
      "converted": 1790,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAFLT-A900JMCU4",
      "sourceTitle": "Lowcast 比價趨勢：PChome cudy WR3600 BE3600 Wi-Fi 7 雙頻無線路由器",
      "evidenceSnippet": "Lowcast 同一刊登 DRAFLT-A900JMCU4 於 2026-10-20 收盤價為 NT$1,790。當日 PChome 同 SKU 公開價格同值，API Qty 18。",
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
          "query": "site:reddit.com \"Cudy WR3600 BE3600\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Cudy%20WR3600%20BE3600%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Cudy WR3600 BE3600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Cudy%20WR3600%20BE3600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Cudy WR3600 BE3600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Cudy%20WR3600%20BE3600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Cudy WR3600 BE3600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Cudy%20WR3600%20BE3600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Cudy WR3600 BE3600\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Cudy%20WR3600%20BE3600%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFLT-A900JMCU4",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-asus-rt-be3600hp",
    "category": "wifi",
    "rank": 44,
    "budget": "mid",
    "channel": "tw",
    "brand": "ASUS",
    "model": "RT-BE3600HP",
    "name": "BE3600 Wi-Fi 7 AiMesh 雙頻可擴充路由器",
    "price": {
      "currency": "TWD",
      "amount": 3299,
      "converted": 3299,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-25 PChome 24h 購物 NT$3,299。華碩 RT-BE3600HP 單機，未含其他 Mesh 節點。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJ5A900K6OV8/000001_1783069758.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFLT-A900KFRPV",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻",
      "Mesh：支援 AiMesh",
      "Gigabit 有線埠"
    ],
    "description": "原本使用華碩路由器，想讓新書房也能連上 Wi-Fi 7，可把這台雙頻 BE3600 加入相容的 AiMesh 系統。桌機可另外接有線網路。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAFLT-A900KFRPV"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想買 ASUS 入門可擴充路由器，且偏好外接天線造型的人。",
    "recommendation": "ASUS 入門替代：和 RT-BE58U 接近，可依價格與外型挑選。",
    "score": 72,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "AiMesh",
      "ASUS",
      "入門",
      "Wi-Fi 7"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2999,
      "currency": "TWD",
      "converted": 2999,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJ5-A900K6OV8",
      "sourceTitle": "ASUS RT-BE3600HP 原商品頁",
      "evidenceSnippet": "2026-11-20 PChome DRAFJ5-A900K6OV8 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 20；採公開價 NT$2,999。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-20",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員特價與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ASUS RT-BE3600HP\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20RT-BE3600HP%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS RT-BE3600HP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20RT-BE3600HP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS RT-BE3600HP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20RT-BE3600HP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS RT-BE3600HP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20RT-BE3600HP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS RT-BE3600HP\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20RT-BE3600HP%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-tplink-deco-be22",
    "category": "wifi",
    "rank": 45,
    "budget": "value",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Deco BE22",
    "name": "BE3600 Wi-Fi 7 真 Mesh 無線路由器一入組",
    "price": {
      "currency": "TWD",
      "amount": 2999,
      "converted": 2999,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Deco BE22 品號公開報價 NT$2,999。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBC5UA900J0QSL/000001_1779184048.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBC5U-A900J0QSL",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻",
      "Mesh：支援 Deco Mesh，單入可擴充",
      "Gigabit 有線埠"
    ],
    "description": "已有 Deco 網路，想在走廊多設一個漫遊節點，可選這款單入的雙頻 Wi-Fi 7 機型。固定設備仍能透過 Gigabit 網路埠連線。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DSBC5U-A900J0QSL"
    ],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想先買一顆 Deco，再逐步加到 2-3 顆的人。",
    "recommendation": "Deco 單顆擴充候選：適合先測家中死角，再按需求補同系列節點。",
    "score": 72,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "單入",
      "TP-Link",
      "可擴充"
    ],
    "releaseDate": "2025-08-27",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ TP-Link Deco BE22: 蝦皮商城 - 綠風潮網路商城 TP-LINK Deco BE22(2-pack)BE3600 Mesh 網狀路由器 綠風潮 型號/規格不相符；LBJ TP-Link Deco BE22: 蝦皮商城 - TP-Link官方旗艦店 (Wi-Fi7)TP-Link Deco BE22 BE3600 Wi-Fi7 雙頻 wifi分享器 MLO 1G 型號/規格不相符；LBJ TP-Link Deco BE22: 蝦皮商城 - QD 酷弟3C TP-LINK Deco BE22(2-pack)BE3600 Mesh 網狀路由器 酷弟3C 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TP-Link Deco BE22\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TP-Link%20Deco%20BE22%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TP-Link Deco BE22\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TP-Link%20Deco%20BE22%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TP-Link Deco BE22\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TP-Link%20Deco%20BE22%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TP-Link Deco BE22\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TP-Link%20Deco%20BE22%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TP-Link Deco BE22\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TP-Link%20Deco%20BE22%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSBC5U-A900J0QSL",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-mercusys-halo-h25be-2pack",
    "category": "wifi",
    "rank": 46,
    "budget": "mid",
    "channel": "tw",
    "brand": "Mercusys",
    "model": "Halo H25BE 2入",
    "name": "BE3600 雙頻真 Mesh Wi-Fi 7 路由器二入組",
    "price": {
      "currency": "TWD",
      "amount": 4699,
      "converted": 4699,
      "confidence": "PChome 2026-08-23 exact-model 公開價；有正值 Price.Low 時優先於 Price.P"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFJ9A900IZ7Y3/000001_1753463373.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFLT-A900K123M",
    "buyLabel": "PChome",
    "specs": [
      "Wi-Fi 7",
      "BE3600 雙頻",
      "Mesh：支援 Halo Mesh，二入組",
      "Gigabit 有線埠"
    ],
    "description": "兩台 Halo 可各放在客廳與房間入口，串成雙頻 Wi-Fi 7 網路。這組的有線埠都是 1Gbps，適合現有電視盒和電腦使用千兆網路的家庭。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAFLT-A900K123M"],
    "pros": [
      "可作為多台串接/全屋覆蓋候選",
      "台灣可信通路新品，價格與圖片可查核"
    ],
    "cons": [
      "Mesh 效果仍受擺位、牆面與回程頻段影響",
      "多 Gigabit 或 Wi-Fi 7 效益需終端裝置與網路速率配合"
    ],
    "bestFor": "想用比 Deco/ZenWiFi 更低的預算買 Wi-Fi 7 二入 Mesh。",
    "recommendation": "低價二入 Wi-Fi 7 Mesh：價格漂亮，但品牌售後與 App 體驗仍建議和 TP-Link/ASUS 比較後再決定。",
    "score": 71,
    "voltage": "110V 台灣通路；多數使用外接變壓器",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mesh",
      "二入組",
      "低價",
      "Mercusys"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4699,
      "currency": "TWD",
      "converted": 4699,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAFLT-A900K123M",
      "sourceTitle": "Lowcast 比價趨勢：PChome Mercusys 水星 Halo H25BE Wi-Fi7 雙頻 BE3600全1G埠 真Mesh (2入組)",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DRAFLT-A900K123M 的 63 天價格記錄最低為 NT$4,699，2026-11-23 歷史點同額；當日原頁同款主商品公開價、可購動作及配送可重現，API Qty 4。",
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
          "query": "site:reddit.com \"Mercusys Halo H25BE 2入\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Mercusys%20Halo%20H25BE%202%E5%85%A5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Mercusys Halo H25BE 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Mercusys%20Halo%20H25BE%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Mercusys Halo H25BE 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Mercusys%20Halo%20H25BE%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Mercusys Halo H25BE 2入\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Mercusys%20Halo%20H25BE%202%E5%85%A5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Mercusys Halo H25BE 2入\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Mercusys%20Halo%20H25BE%202%E5%85%A5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-costco-tplink-deco-x55",
    "category": "wifi",
    "rank": 47,
    "budget": "value",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Deco X55",
    "name": "AX3000 Wi-Fi 6 雙頻 Mesh 路由器",
    "price": {
      "currency": "TWD",
      "amount": 2199,
      "converted": 2199,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 Costco好市多同Deco X55公開單品價NT$2,199（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h66/hc1/98612373651486.jpg",
    "buyUrl": "https://www.costco.com.tw/Digital-Mobile/Laptops-Computers/Keyboards-Mice-Computer-Accessories/TP-Link-AX3000-Mesh-Wi-Fi-6-System-Deco-X55/p/134457",
    "buyLabel": "Costco 好市多",
    "specs": [
      "Wi-Fi 6 / AX3000",
      "Deco Mesh",
      "雙頻",
      "可做 Mesh 擴充節點",
      "Costco 評價 4.7 / 107 則"
    ],
    "description": "家中的 Deco 網路到餐廳就變弱，可在中間仍有良好訊號的位置加入 X55。這款 AX3000 雙頻 Wi-Fi 6 節點也能作為主路由器。",
    "descriptionSources": ["https://www.costco.com.tw/Digital-Mobile/Laptops-Computers/Keyboards-Mice-Computer-Accessories/TP-Link-AX3000-Mesh-Wi-Fi-6-System-Deco-X55/p/134457"],
    "pros": [
      "Costco 107 則評論、4.7 分",
      "Deco Mesh 生態成熟"
    ],
    "cons": [
      "不是 Wi-Fi 7",
      "實際速度受回程、牆面與擺位影響"
    ],
    "bestFor": "需要 2-3 台 Mesh 串接、重視設定簡單與價格的人。",
    "recommendation": "好市多補充推薦：Deco X55 是 Costco Wi-Fi 類中評論量足的 Mesh 入門候選。",
    "score": 85,
    "voltage": "台灣通路；需確認電源變壓器與網路拓樸",
    "warranty": "依 Costco 好市多商品頁、品牌保固與退貨政策",
    "tags": [
      "Costco",
      "Wi-Fi 6",
      "Mesh"
    ],
    "releaseDate": "2022-01-12",
    "historicalLow": {
      "status": "found",
      "amount": 1999,
      "currency": "TWD",
      "converted": 1999,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1141226908&cgp=1999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】TP-Link AX3000 Wi-Fi 6 雙頻Mesh路由器 Deco X55 TP-Link AX3000 Mesh Wi-Fi 6 System Deco X55",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】TP-Link AX3000 Wi-Fi 6 雙頻Mesh路由器 Deco X55 TP-Link AX3000 Mesh Wi-Fi 6 System Deco X55」最低價為 NT$1,999，最低點日期 2026-07-09。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Deco X55 使用者回報網路會隨機凍結、節點紅燈或自行重啟，常需手動重開才能恢復。",
      "issues": [
        {
          "title": "隨機斷線、凍結或自行重啟",
          "detail": "回報包含整體網路鎖死、主節點失聯與每日多次重啟；建議保留退換貨期、先更新韌體並觀察多節點環境至少數日。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "TP-Link Community",
              "title": "Deco X55 Internet randomly freezes or drops",
              "url": "https://community.tp-link.com/en/home/forum/topic/584302"
            },
            {
              "platform": "TP-Link Community",
              "title": "X55 main Deco disconnects after reboot",
              "url": "https://community.tp-link.com/us/home/forum/topic/651792?moduleId=2424"
            },
            {
              "platform": "TP-Link Community",
              "title": "TP-Link Deco X55 Keeps Rebooting",
              "url": "https://community.tp-link.com/en/home/threads/topic/821828"
            },
            {
              "platform": "TP-Link Community",
              "title": "Deco X55 Reboots 2-3 times a day",
              "url": "https://community.tp-link.com/us/home/forum/topic/591250"
            },
            {
              "platform": "Reddit",
              "title": "Avoid TP-Link Deco X55",
              "url": "https://www.reddit.com/r/TpLink/comments/1eietd4/avoid_tplink_deco_x55_like_the_plague_it_is/"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "wifi-costco-tplink-archer-be3600",
    "category": "wifi",
    "rank": 48,
    "budget": "value",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Archer BE3600",
    "name": "BE3600 雙頻 Wi-Fi 7 路由器",
    "price": {
      "currency": "TWD",
      "amount": 2149,
      "converted": 2149,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "note": "2026-12-25 Costco好市多同Archer BE3600公開單品價NT$2,149（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h75/h55/366793139191838.jpg",
    "buyUrl": "https://www.costco.com.tw/Digital-Mobile/Laptops-Computers/Keyboards-Mice-Computer-Accessories/TP-Link-BE3600-Dual-Band-Wi-Fi-7-Router-Archer-BE3600/p/154268",
    "buyLabel": "Costco 好市多",
    "specs": [
      "Wi-Fi 7 / BE3600",
      "雙頻",
      "110V",
      "單台路由器；非 Mesh 套組",
      "Costco 評價 4.9 / 22 則"
    ],
    "description": "開放式套房只想擺一台無線分享器，可選 Archer BE3600 單機。雙頻 Wi-Fi 7 可讓智慧家電使用 2.4 GHz、筆電使用 5 GHz。",
    "descriptionSources": ["https://www.costco.com.tw/Digital-Mobile/Laptops-Computers/Keyboards-Mice-Computer-Accessories/TP-Link-BE3600-Dual-Band-Wi-Fi-7-Router-Archer-BE3600/p/154268"],
    "pros": [
      "Wi-Fi 7 規格新",
      "價格與評價具參考性"
    ],
    "cons": [
      "非完整 Mesh 套組",
      "多 AP 或商用管理需另規劃"
    ],
    "bestFor": "想升級 Wi-Fi 7 並從好市多購買的人",
    "recommendation": "好市多補充推薦：BE3600 雙頻 Wi-Fi 7 路由器 評價不錯，補進無線路由器分類作為 Costco 候選比較。",
    "score": 87,
    "voltage": "110V；需確認家中數據機、NAT 與擺位",
    "warranty": "依 Costco 好市多商品頁與品牌 3 年保固標示",
    "tags": [
      "Costco",
      "好市多",
      "Wi-Fi 7",
      "BE3600",
      "單台路由器"
    ],
    "releaseDate": "2024-11-14",
    "historicalLow": {
      "status": "found",
      "amount": 1639,
      "currency": "TWD",
      "converted": 1639,
      "sourceUrl": "https://www.costco.com.tw/Digital-Mobile/Laptops-Computers/Keyboards-Mice-Computer-Accessories/TP-Link-BE3600-Dual-Band-Wi-Fi-7-Router-Archer-BE3600/p/154268",
      "sourceTitle": "Costco 好市多：TP-Link BE3600 雙頻 Wi-Fi 7 路由器 Archer BE3600 | Costco 好市多",
      "evidenceSnippet": "Costco 好市多於 2026-08-03 顯示同型號可信新品公開價 NT$1,639，低於既有史低 NT$2,049。",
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
          "query": "site:reddit.com \"TP-Link Archer BE3600\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TP-Link%20Archer%20BE3600%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TP-Link Archer BE3600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TP-Link%20Archer%20BE3600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TP-Link Archer BE3600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TP-Link%20Archer%20BE3600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TP-Link Archer BE3600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TP-Link%20Archer%20BE3600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TP-Link Archer BE3600\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TP-Link%20Archer%20BE3600%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-costco-tplink-archer-be550",
    "category": "wifi",
    "rank": 49,
    "budget": "mid",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Archer BE550",
    "name": "BE9300 三頻 Wi-Fi 7 路由器",
    "price": {
      "currency": "TWD",
      "amount": 5999,
      "converted": 5999,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同Archer BE550公開價NT$5,999，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://img.pchome.com.tw/cs/items/DRAN5BA900H2KB5/000001_1770718275.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAN5B-A900H2KB5",
    "buyLabel": "PChome 24h（Archer BE550台灣單機）",
    "specs": [
      "Wi-Fi 7 / BE9300",
      "三頻：2.4／5／6 GHz",
      "電源：12V DC／3.3A；隨附電源供應器，市電輸入依隨機變壓器標示確認",
      "單台路由器；支援EasyMesh，非多台Mesh套組",
      "網路埠：1個2.5G WAN＋4個2.5G LAN；USB 3.0"
    ],
    "description": "多台桌機都想接高速網路線，單機就有四個 2.5G 內網埠，外網也支援 2.5G。三頻 Wi-Fi 7 搭配 EasyMesh，另購相容節點可擴充覆蓋。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAN5B-A900H2KB5"],
    "pros": [
      "台灣原廠3年保固與可信新品通路",
      "三頻Wi-Fi 7、五個2.5G埠與EasyMesh支援"
    ],
    "cons": [
      "非完整 Mesh 套組",
      "多 AP 或商用管理需另規劃"
    ],
    "bestFor": "想升級三頻Wi-Fi 7單台主路由，並能另行規劃Mesh擴充的人。",
    "recommendation": "三頻Wi-Fi 7單機參考：比較6GHz相容設備、2.5G有線環境、EasyMesh版本與節點擺位，不把理論速率當成實際覆蓋保證。",
    "score": 89,
    "voltage": "官方Archer BE550電源為12V DC／3.3A，包裝含電源供應器；市電輸入範圍及插頭依隨機變壓器標示確認，需既有數據機或適當網路拓樸。",
    "warranty": "PChome同Archer BE550台灣新品頁明示原廠3年保固；依台灣TP-Link保固條款及購買憑證辦理。",
    "tags": [
      "Wi-Fi 7",
      "BE9300",
      "三頻",
      "台灣公司貨",
      "EasyMesh",
      "2.5G網路埠"
    ],
    "releaseDate": "2024-03-28",
    "historicalLow": {
      "status": "found",
      "amount": 3999,
      "currency": "TWD",
      "converted": 3999,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1212202092&cgp=5999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【TP-Link】Wi-Fi 7 BE9300三頻6串流2.5G無線網路路由器 分享器(支援AI筆電/EasyMesh/VPN/Archer BE550)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【TP-Link】Wi-Fi 7 BE9300三頻6串流2.5G無線網路路由器 分享器(支援AI筆電/EasyMesh/VPN/Archer BE550)」最低價為 NT$3,999，最低點日期 2025-06-16。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Archer BE550 使用者回報路由器或 Wi-Fi 用戶端會隨機短暫斷線，數秒後才重新連上。",
      "issues": [
        {
          "title": "隨機短暫斷線與延遲不穩",
          "detail": "回報包含多個裝置一起斷線、替換機仍發生或遊戲延遲突增；購買後應更新韌體並持續壓力測試有線與無線連線。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "TP-Link Community",
              "title": "New Archer BE550 constant disconnects",
              "url": "https://community.tp-link.com/us/home/forum/topic/623566?moduleId=2414"
            },
            {
              "platform": "Reddit",
              "title": "Tossing Archer BE550 — too many lagging issues",
              "url": "https://www.reddit.com/r/TpLink/comments/1gkcbca/top_routers_tossing_archer_be550_too_many_lagging/"
            }
          ]
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "本單機購買頁未明示含到府網路安裝；需自行設定或另確認施工服務，數據機、網路線配置與Mesh擴充節點另備。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN5B-A900H2KB5",
      "value": 4.9,
      "count": 152,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-asus-rog-gt-be19000ai",
    "category": "wifi",
    "rank": 50,
    "budget": "premium",
    "channel": "tw",
    "brand": "ASUS",
    "model": "ROG Rapture GT-BE19000AI",
    "name": "BE19000 三頻 Wi-Fi 7 AI 電競路由器",
    "price": {
      "currency": "TWD",
      "amount": 27990,
      "converted": 27990,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-29 Yahoo 購物中心 ROG Rapture GT-BE19000AI 單件 NT$27,990。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://dlcdnwebimgs.asus.com/gain/FF5DB299-9708-4259-ABF9-167FDC7166BD",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E6%98%8C%E9%81%8B%E7%9B%A3%E8%A6%96%E5%99%A8-ASUS-%E8%8F%AF%E7%A2%A9-ROG-Rapture-GT-BE19000AI-WiFi-7-%E4%B8%89%E9%A0%BB%E9%9B%BB%E7%AB%B6-12032656.html",
    "buyLabel": "Yahoo購物中心｜同型號新品",
    "specs": [
      "Wi-Fi 7 / BE19000 三頻（2.4GHz 1376Mbps＋5GHz 5764Mbps＋6GHz 11529Mbps）",
      "運算：2.6GHz 四核心主處理器、4GB RAM／32GB Flash；獨立 AI 核心另有 4GB RAM／32GB Flash",
      "自架服務：原生 Docker，可運行 Home Assistant、Frigate、AdGuard Home 等容器",
      "Mesh：支援 AiMesh，可作主路由、節點或 AP",
      "有線：10G WAN/LAN x1、10G LAN x1、2.5G WAN/LAN x1、2.5G LAN x3、1G LAN x1",
      "電源：AC 110-240V / 50-60Hz；DC 12V / 5A",
      "尺寸：350.41 x 350.41 x 220.6 mm；重量：2kg"
    ],
    "description": "喜歡自己架設智慧家庭服務，可在這台三頻 Wi-Fi 7 電競路由器上用 Docker 執行 Home Assistant。家中有其他相容華碩設備也能組 AiMesh。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/%E6%98%8C%E9%81%8B%E7%9B%A3%E8%A6%96%E5%99%A8-ASUS-%E8%8F%AF%E7%A2%A9-ROG-Rapture-GT-BE19000AI-WiFi-7-%E4%B8%89%E9%A0%BB%E9%9B%BB%E7%AB%B6-12032656.html"],
    "pros": [
      "獨立 AI 核心與原生 Docker，適合在路由器上整合智慧家庭或網路服務",
      "雙 10GbE、四個 2.5GbE 等高速埠，適合高速 NAS 與多 Gigabit 網路",
      "支援 AiMesh、320MHz 與完整 Wi-Fi 7 三頻規格"
    ],
    "cons": [
      "價格與機身尺寸都明顯高於一般家用路由器",
      "AI Board、Docker 與較新的 Wi-Fi 7 韌體需要持續更新及自行維護",
      "若只需要穩定分享網路，額外運算能力與高速埠可能用不到"
    ],
    "bestFor": "想把 Home Assistant、Frigate、AdGuard Home 等自架服務整合進路由器，並需要 Wi-Fi 7、AiMesh 與 10GbE 的進階使用者",
    "recommendation": "AI／自架服務推薦：獨立 AI 核心、原生 Docker 與雙 10GbE 是現有清單中少見的組合；適合願意維護容器與韌體的進階家庭網路，不是一般使用者的低門檻首選。",
    "topPick": false,
    "score": 88,
    "voltage": "AC 110-240V / 50-60Hz；台灣電力可用",
    "warranty": "ASUS 台灣網通產品主機 3 年保固；變壓器、電源線與天線 1 年",
    "tags": [
      "AI／自架服務推薦",
      "Wi-Fi 7",
      "BE19000",
      "Docker",
      "Home Assistant",
      "AiMesh",
      "雙 10G"
    ],
    "releaseDate": "2026-03-18",
    "historicalLow": {
      "status": "found",
      "amount": 26591,
      "currency": "TWD",
      "converted": 26591,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/%E6%98%8C%E9%81%8B%E7%9B%A3%E8%A6%96%E5%99%A8-ASUS-%E8%8F%AF%E7%A2%A9-ROG-Rapture-GT-BE19000AI-WiFi-7-%E4%B8%89%E9%A0%BB%E9%9B%BB%E7%AB%B6-12032656.html",
      "sourceTitle": "Yahoo 購物中心｜ASUS ROG Rapture GT-BE19000AI 三頻 BE19000 AI 路由器",
      "evidenceSnippet": "2026-12-13 在 Yahoo 自營賣場 12032656、商品 39714426 查得 ASUS ROG Rapture GT-BE19000AI（三頻 BE19000 AI 路由器）的「滿1件享95折」單件價為 NT$26,591，當時可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-17",
      "note": "採同一刊登可查的歷次新品單件價。未計入個人券、點數、信用卡回饋或贈品價值。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ASUS ROG Rapture GT-BE19000AI\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20ROG%20Rapture%20GT-BE19000AI%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS ROG Rapture GT-BE19000AI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20ROG%20Rapture%20GT-BE19000AI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS ROG Rapture GT-BE19000AI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20ROG%20Rapture%20GT-BE19000AI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS ROG Rapture GT-BE19000AI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20ROG%20Rapture%20GT-BE19000AI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS ROG Rapture GT-BE19000AI\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20ROG%20Rapture%20GT-BE19000AI%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "wifi-tplink-archer-be600",
    "category": "wifi",
    "rank": 51,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Archer BE600",
    "name": "BE9700 三頻 Wi-Fi 7 10G 路由器",
    "price": {
      "currency": "TWD",
      "amount": 6999,
      "converted": 6999,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-13 PChome 同Archer BE600公開價NT$6,999，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DRAFKPA900JM7MV/000001_1782098969.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFKP-A900JM7MV",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "Wi-Fi 7 / BE9700 三頻（6GHz 5765Mbps＋5GHz 2882Mbps＋2.4GHz 1032Mbps）",
      "MLO / 320MHz / 6 支外接天線 / 可連接最多 150 台設備",
      "有線：10G WAN/LAN x1、2.5G WAN/LAN x1、2.5G LAN x3",
      "Mesh：支援 EasyMesh，可與相容路由器或延伸器建立全屋網路",
      "HomeShield / WPA3 / VPN 用戶端與伺服器 / IPTV MOD",
      "電源：DC 12V / 3.3A；台灣公司貨隨附變壓器"
    ],
    "description": "已申辦高速寬頻，還要替數台電腦分配網路線，可利用一個 10G 和四個 2.5G 網路埠。這款三頻 Wi-Fi 7 路由器也支援 IPTV 與 VPN。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DRAFKP-A900JM7MV"],
    "pros": [
      "三頻 Wi-Fi 7、6GHz 與 10GbE 規格在價位帶具競爭力",
      "EasyMesh 可依住家格局增購相容節點",
      "PChome exact-model 現貨與台灣原廠三年保固"
    ],
    "cons": [
      "單台產品不是完整 Mesh 套組，多樓層仍可能需加購節點",
      "6GHz、MLO 與 320MHz 效益取決於終端裝置相容性",
      "少數 exact-model 使用者曾回報斷線或速度不穩，但未達集中災情門檻"
    ],
    "bestFor": "想在中階預算升級三頻 Wi-Fi 7、10GbE 與 EasyMesh，並有 NAS 或多裝置需求的家庭。",
    "recommendation": "中階三頻 Wi-Fi 7 補充推薦：10GbE 與 EasyMesh 兼具；購買後應先更新韌體，並以家中 IoT、MLO 與 6GHz 裝置實測穩定性。",
    "score": 90,
    "voltage": "DC 12V / 3.3A；台灣公司貨隨附變壓器",
    "warranty": "TP-Link 台灣原廠 3 年保固",
    "tags": [
      "Wi-Fi 7",
      "BE9700",
      "三頻",
      "6GHz",
      "10G",
      "EasyMesh",
      "MLO"
    ],
    "releaseDate": "2025-05-20",
    "historicalLow": {
      "status": "found",
      "amount": 4411,
      "currency": "TWD",
      "converted": 4411,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAFKP-A900JM7MV",
      "sourceTitle": "Lowcast 比價趨勢｜PChome TP-Link Archer BE600 BE9700 三頻路由器",
      "evidenceSnippet": "PChome DRAFKP-A900JM7MV 的TP-Link Archer BE600 BE9700 三頻路由器，Lowcast 共記錄 94 天，2026-11-11 的價格為期間最低 NT$4,411。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限 10G 埠台灣版單機。採通路公開價格紀錄，未另扣個人券、點數及刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TP-Link Archer BE600\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TP-Link%20Archer%20BE600%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TP-Link Archer BE600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TP-Link%20Archer%20BE600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TP-Link Archer BE600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TP-Link%20Archer%20BE600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TP-Link Archer BE600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TP-Link%20Archer%20BE600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TP-Link Archer BE600\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TP-Link%20Archer%20BE600%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFKP-A900JM7MV",
      "value": 5,
      "count": 43,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "wifi-asus-rog-gt-be25000-edition-20",
    "category": "wifi",
    "rank": 52,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "ASUS",
    "model": "ROG Rapture GT-BE25000 Edition 20",
    "name": "BE25000 四頻 Wi-Fi 7 20 週年電競路由器",
    "price": {
      "currency": "TWD",
      "amount": 25888,
      "converted": 25888,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 蝦皮商品頁要求登入，未能核對公開售價或庫存。 保留先前參考價 TWD 25,888，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "image": "https://dlcdnwebimgs.asus.com/gain/FA249918-389C-497B-9E90-71E3E88A2E99",
    "buyUrl": "https://shopee.tw/ASUS-%E8%8F%AF%E7%A2%A9-ROG-Rapture-GT-BE25000-Edition-20-WiFi7%E8%B7%AF%E7%94%B1%E5%99%A8-i.28706135.43232449392",
    "buyLabel": "eclife 良興蝦皮商城（來源待確認）",
    "installation": {
      "status": "not_stated",
      "note": "售價為單台路由器與原廠變壓器；不含網路佈線、10GbE 交換器、到府設定或額外 AiMesh 節點。"
    },
    "specs": [
      "Wi-Fi 7 / BE25000 四頻（2.4GHz、雙 5GHz、6GHz），支援 MLO 與 320MHz",
      "Mesh：支援 AiMesh，可作主路由、節點或 AP",
      "有線：10G WAN/LAN x1、2.5G WAN/LAN x1、10G LAN x1、2.5G LAN x3、1G LAN x1",
      "八支外接天線、Gaming Network、Guest Network Pro 與 AiProtection",
      "尺寸：350.41 x 350.41 x 220.6 mm；重量：2 kg"
    ],
    "description": "遊戲室和影音室都常用 5 GHz，可利用四頻設計中的兩組 5 GHz 分配設備。Edition 20 還有兩個 10G 網路埠，適合佈建高速有線內網。",
    "descriptionSources": ["https://rog.asus.com/tw/networking/rog-rapture-gt-be25000-edition-20/spec/"],
    "pros": [
      "四頻 Wi-Fi 7、雙 10GbE 與四個 2.5GbE 適合高速 NAS 和多 Gigabit 網路",
      "支援 AiMesh、MLO、320MHz 與完整 ROG 遊戲網路功能",
      "台灣正式上市且主機三年保固"
    ],
    "cons": [
      "NT$25,888 定位很高，週年外觀溢價明顯",
      "機身寬深皆約 35cm，不適合狹小弱電箱或隱藏擺放",
      "基礎 GT-BE25000／海外 GT-BE98 有零星 2.4GHz 與 IoT 連線回報，Edition 20 尚未形成 exact-model 集中問題"
    ],
    "bestFor": "需要四頻 Wi-Fi 7、雙 10GbE、AiMesh 與多台 2.5GbE 設備，也重視 ROG 20 週年收藏外觀的進階玩家。",
    "recommendation": "週年旗艦補強：效能與高速埠完整，但不是一般家庭的 CP 值選擇；部署後應針對 2.4GHz IoT、MLO、漫遊和長時間穩定性逐一壓測。",
    "score": 87,
    "voltage": "AC 110-240V、50-60Hz；DC 19.5V/3.33A 或 12V/5A，台灣電力可用",
    "warranty": "ASUS 台灣網通產品主機 36 個月；變壓器、電源線與天線 12 個月",
    "tags": [
      "Wi-Fi 7",
      "BE25000",
      "四頻",
      "AiMesh",
      "雙10G",
      "2.5G",
      "20週年"
    ],
    "releaseDate": "2026-06-26",
    "historicalLow": {
      "status": "found",
      "amount": 25888,
      "currency": "TWD",
      "converted": 25888,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=588834401&cgp=25888",
      "sourceTitle": "LBJ 比價撿便宜歷史價格：ASUS ROG Rapture GT-BE25000 Edition 20",
      "evidenceSnippet": "LBJ 的 eclife 良興蝦皮商城 exact-model 歷史曲線在 2026-07-28、08-17、08-28 均記錄 NT$25,888。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-08-28",
      "note": "新品上市時間短，目前可信公開歷史曲線最低仍為建議售價 NT$25,888；未計聊聊議價、折價券、蝦幣或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ROG Rapture GT-BE25000 Edition 20\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ROG%20Rapture%20GT-BE25000%20Edition%2020%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ROG Rapture GT-BE25000 Edition 20\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ROG%20Rapture%20GT-BE25000%20Edition%2020%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "wifi-asus-rt-be86u",
    "category": "wifi",
    "rank": 53,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "ASUS",
    "model": "RT-BE86U",
    "name": "BE6800 雙頻 Wi-Fi 7 AiMesh 路由器",
    "price": {
      "currency": "TWD",
      "amount": 7999,
      "converted": 7999,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-25 PChome 同RT-BE86U公開價NT$7,999，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://dlcdnwebimgs.asus.com/gain/c591d551-742d-40f9-8c16-f5386255909e/",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFJ5-A900HUUKE",
    "buyLabel": "PChome 24h購物",
    "installation": {
      "status": "not_stated",
      "note": "售價為單台路由器與原廠變壓器；不含網路佈線、到府設定、交換器或額外 AiMesh 節點。"
    },
    "specs": [
      "Wi-Fi 7 / BE6800 雙頻（5GHz 5764Mbps＋2.4GHz 1032Mbps），支援 MLO、160MHz 與 4096-QAM",
      "無線：5GHz 4x4、2.4GHz 3x3；三支外接天線＋一支內建天線",
      "Mesh：支援 AiMesh，可作 AiMesh 主路由或節點",
      "有線：10G WAN/LAN x1、2.5G WAN/LAN x1、2.5G LAN x3；USB 3.2 Gen 1 x1、USB 2.0 x1",
      "2.6GHz 四核心處理器、1GB RAM、256MB Flash；AiProtection Pro 與 Guest Network Pro",
      "尺寸：235 x 90 x 316 mm；重量：854 g"
    ],
    "description": "想用網路線接高速儲存設備，又希望保留現有的雙頻無線網路，可用 10G 與多個 2.5G 介面分配連線。另有兩個 USB 埠，支援 AiMesh。",
    "descriptionSources": ["https://www.asus.com/tw/networking-iot-servers/wifi-routers/asus-wifi-routers/rt-be86u/", "https://24h.pchome.com.tw/prod/DRAFJ5-A900HUUKE"],
    "pros": [
      "10G WAN/LAN 加四個 2.5GbE 等級連接埠，適合高速 NAS 與多 Gigabit 寬頻",
      "支援 AiMesh、MLO、160MHz 與完整 ASUSWRT 管理功能",
      "台灣正式販售，主機享 ASUS 台灣 36 個月保固"
    ],
    "cons": [
      "雙頻設計沒有 6GHz，無法使用 320MHz 頻寬",
      "單台不是完整 Mesh 套組，多樓層仍可能需要額外節點或有線回程",
      "已有跨三個網站的 exact-model 使用者回報特定韌體後 Wi-Fi 反覆斷線或無線電重啟"
    ],
    "bestFor": "需要 10GbE、多個 2.5GbE、AiMesh 與成熟 ASUSWRT 功能，但不打算部署 6GHz／320MHz 的進階家庭與小型工作室。",
    "recommendation": "高速有線與 AiMesh 補充推薦；購買後先更新至最新穩定韌體，再於退換貨期內長時間測試 2.4GHz IoT、5GHz 負載、漫遊與重啟後穩定性。",
    "score": 84,
    "voltage": "AC 110-240V、50-60Hz；DC 12V/5A 或 19.5V/2.31A，台灣電力可用",
    "warranty": "ASUS 台灣網通產品主機 36 個月；變壓器、電源線與天線 12 個月（限台灣代理商銷售產品）",
    "tags": [
      "Wi-Fi 7",
      "BE6800",
      "雙頻",
      "AiMesh",
      "10G",
      "2.5G",
      "MLO"
    ],
    "releaseDate": "2024-08-21",
    "historicalLow": {
      "status": "found",
      "amount": 6999,
      "currency": "TWD",
      "converted": 6999,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJ5-A900HUUKE",
      "sourceTitle": "ASUS RT-BE86U 原商品頁",
      "evidenceSnippet": "2026-12-22 原商品主標題：RT-BE86U BE6800 WiFi 7 無線Gigabit 雙頻電競路由器(分享器)；PChome DRAFJ5-A900HUUKE 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 20；採公開價 NT$6,999。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-22",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-09-02",
      "summary": "多位 RT-BE86U 使用者回報特定韌體後 Wi-Fi 用戶端或無線電會反覆斷線、重啟，嚴重時需重新開機或降版才暫時恢復。",
      "issues": [
        {
          "title": "特定韌體下 Wi-Fi 反覆斷線或無線電重啟",
          "detail": "七位可辨識使用者在 Reddit、ASUS ZenTalk 與 Whirlpool 回報 RT-BE86U 的 Wi-Fi 用戶端、整個無線電或網路服務反覆掉線／重啟；部分案例降版後改善。ASUS 後續韌體說明曾提及改善漫遊、連接埠穩定與部分斷線原因，但不能據此推定所有案例已解決。建議先更新最新穩定版、必要時恢復原廠設定，並於退換貨期內同時壓測 2.4GHz、5GHz、有線連接與 AiMesh。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "Reddit",
              "title": "After firmware update RT-BE86U randomly disconnects and reconnects",
              "url": "https://www.reddit.com/r/ASUS/comments/1p24n2y/after_firmware_update_rtbe86u_randomly/"
            },
            {
              "platform": "ASUS ZenTalk",
              "title": "Critical kernel panics / instability by Broadcom Wi-Fi driver bug",
              "url": "https://zentalk.asus.com/t5/networking/critical-kernel-panics-instability-by-broadcom-wi-fi-driver-bug/td-p/494971/page/2"
            },
            {
              "platform": "ASUS ZenTalk",
              "title": "RT-BE86U Kernel: WLC_SCB_DEAUTHORIZE error -30",
              "url": "https://zentalk.asus.com/t5/networking/rt-be86u-kernel-wlc-scb-deauthorize-error-30/td-p/485994/page/3"
            },
            {
              "platform": "Whirlpool",
              "title": "ASUS RT-BE86U discussion",
              "url": "https://forums.whirlpool.net.au/archive/3246v0yj"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJ5-A900HUUKE",
      "value": 5,
      "count": 133,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "wifi-unifi-u7-pro-xg",
    "category": "wifi",
    "rank": 54,
    "budget": "premium",
    "channel": "tw",
    "brand": "Ubiquiti",
    "model": "U7 Pro XG",
    "name": "UniFi 三頻 Wi-Fi 7 10GbE 管理型 AP（黑色 U7-Pro-XG-B）",
    "price": {
      "currency": "TWD",
      "amount": 8899,
      "converted": 8899,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "Ubiquiti 台灣直營店黑色 U7-Pro-XG-B 單台含稅 NT$8,899，不含 UI Care、供電器與施工。"
    },
    "image": "https://cdn.ecomm.ui.com/products/a433b9e5-4dd1-4784-adf8-9d12bcba4c87/45a6a9f0-1596-46f3-bebd-9f98c0dfde21.png",
    "buyUrl": "https://tw.store.ui.com/tw/zh-tw/products/u7-pro-xg?variant=u7-pro-xg-b",
    "buyLabel": "Ubiquiti 台灣官方商店（黑色 U7-Pro-XG-B）",
    "installation": {
      "status": "excluded",
      "note": "AP 單台與 Lite Mount 安裝板；PoE 供電器／交換器、Gateway、網路線、控制器主機及現場配線安裝另計。"
    },
    "specs": [
      "類型：UniFi 管理型 AP，不具一般家用一體式 NAT 路由器功能；需既有 Gateway／路由器",
      "無線：Wi-Fi 7，2.4／5／6GHz 三頻，每頻段 2×2，共 6 空間串流",
      "管理與 Mesh：UniFi Network 管理、Wireless Meshing；多 AP 通常以有線回程建置較容易維持效能",
      "有線：1 個 RJ45，10／5／2.5／1GbE 自動協商",
      "供電：PoE+，42.5–57V DC，最大功耗 22W；AP 價格不含供電器",
      "尺寸：直徑 20.6 × 厚 3.25 cm；重量：0.75 kg",
      "安裝：天花板／牆面，隨附 Lite Mount；操作溫度 -30 至 40°C",
      "容量：官方標示覆蓋 140m²、300+ 用戶端，實際視牆體、干擾及流量而定",
      "軟體：黑色 U7-Pro-XG-B 需 UniFi Network 9.1.120 或更新版本",
      "連線注意：已達跨站門檻的 2.5GbE 丟包／不穩回報；部署時須測試所用交換器、線材與韌體組合"
    ],
    "description": "辦公室天花板已拉好高速網路線，可用這台六串流 Wi-Fi 7 基地台接上 10GbE 交換器。需搭配既有路由器和 PoE+，供電器另備。",
    "descriptionSources": [
      "https://techspecs.ui.com/unifi/wifi/u7-pro-xg",
      "https://tw.store.ui.com/tw/zh-tw/products/u7-pro-xg?variant=u7-pro-xg-b"
    ],
    "pros": [
      "10GbE 上行與三頻 Wi-Fi 7",
      "可統一管理多 AP 並支援無線 Mesh",
      "台灣官方直營新品與明確 2 年有限保固"
    ],
    "cons": [
      "需額外 Gateway、PoE 及 UniFi 管理環境",
      "2.5GbE 在部分交換器／韌體組合有丟包與連線中斷集中回報",
      "6GHz 穿牆、覆蓋與用戶端能力需現場評估"
    ],
    "bestFor": "已有 UniFi 架構、願意測試線材與多 Gigabit 連線的進階使用者。",
    "recommendation": "適合已有UniFi架構且需要10GbE上行的擴充用途；若網路主要使用2.5GbE，應把已記錄的連線問題納入選型與驗收。",
    "score": 83,
    "voltage": "AP本體市電不適用；PoE+ 42.5–57V DC，最大22W。另購供電器或PoE交換器，須核對供電設備台灣AC輸入規格",
    "warranty": "Ubiquiti台灣官方網店直接購買，自交付日起2年有限保固；UI Care 5年為付費加購，回運與拆裝依官方條款",
    "tags": [
      "Wi-Fi 7",
      "UniFi",
      "Mesh",
      "10GbE",
      "PoE+",
      "管理型 AP"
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
      "checkedAt": "2026-09-06",
      "note": "已查 exact U7-Pro-XG-B 價格歷史搜尋、FindPrice 與台灣官方商店。僅取得現價、代購／配件混合索引及美國第三方歷史頁，未取得同黑色完整新品、可信通路的附日期最低紀錄；不把當前 8,307 或未含附加費的 7,699 推為史低。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-09-06",
      "summary": "六位 U7 Pro XG 使用者跨兩個原始網站回報：部分 2.5GbE 連線組合會丟包、斷線或速度崩落，固定 1GbE 後改善。",
      "issues": [
        {
          "title": "2.5GbE 上行在部分組合丟包或中斷，固定 1GbE 後改善",
          "detail": "已逐人核對 Community 五位及 Reddit 一位独立作者；排除 XGS、相近機種與跨站轉貼。部分其他使用者在 2.5GbE 正常，換線、降發射功率或韌體更新的改善也不一致，尚不能認定通用根因或全數已修復。採購時核對 PoE 與線材，並在退換貨期測試實際 2.5GbE 交換器、持續傳輸和漫遊；若必須固定 1GbE，需接受上行受限。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Ubiquiti Community",
              "title": "U7 Pro XG issues with speed set to 2.5GbE",
              "url": "https://community.ui.com/questions/U7-Pro-XG-issues-with-speed-set-to-2-5GbE/af53b148-b666-4239-a2e0-6a2ec989a1f2"
            },
            {
              "platform": "Reddit",
              "title": "In case anyone else has this issue - U7 Pro XG and 6ghz connection issues on 2.5gbps uplink",
              "url": "https://www.reddit.com/r/UNIFI/comments/1jq2p81/in_case_anyone_else_has_this_issue_u7_pro_xg_and/"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com/r/Ubiquiti \"U7 Pro XG\" issues",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com/r/Ubiquiti%20%22U7%20Pro%20XG%22%20issues"
        },
        {
          "platform": "Ubiquiti Community",
          "targetHost": "community.ui.com",
          "query": "site:community.ui.com \"U7 Pro XG\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Acommunity.ui.com%20%22U7%20Pro%20XG%22%20problem"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"U7 Pro XG\" 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22U7%20Pro%20XG%22%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"U7 Pro XG\" \"2.5\" \"packet loss\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22U7%20Pro%20XG%22%20%222.5%22%20%22packet%20loss%22"
        }
      ]
    }
  },
  {
    "id": "wifi-tplink-deco-be65-pro-2pack",
    "category": "wifi",
    "rank": 55,
    "budget": "premium",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Deco BE65 Pro 2入",
    "name": "BE11000 三頻 Wi-Fi 7 5G 真 Mesh 路由器二入組",
    "price": {
      "currency": "TWD",
      "amount": 14999,
      "converted": 14999,
      "basis": "retailer_current",
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 14,999，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "image": "https://i4.momoshop.com.tw/1749042676/goodsimg/0014/057/325/14057325_R_m.webp",
    "buyUrl": "https://www.momoshop.com.tw/product/14057325",
    "buyLabel": "momo（價格與供貨待確認）",
    "specs": [
      "Wi-Fi 7；台灣版 BE11000 三頻（6 GHz 5764 Mbps／5 GHz 4324 Mbps／2.4 GHz 688 Mbps）",
      "Mesh：支援 Deco Mesh，二入組；可與其他 Deco 擴充，支援有線與無線同時回程",
      "無線功能：6 GHz 320 MHz、MLO、4K-QAM；需相容終端與所在地可用頻道",
      "網路埠：每台 2 個 5G WAN/LAN＋1 個 2.5G WAN/LAN，自動偵測 WAN/LAN；1 個 USB 埠",
      "工作模式：無線路由器／Access Point；Deco App 管理，HomeShield 進階功能另需訂閱",
      "尺寸：每台寬 10.75 × 深 10.75 × 高 17.6 cm",
      "供電：隨附變壓器；輸入 AC 100–240V／50–60Hz／1A，輸出 DC 12V／3.3A；每台本體最大功耗 29W（不含變壓器）",
      "操作溫度：0–40°C；每台需插電並保持散熱空間"
    ],
    "description": "客廳與工作室之間已有高速網路線，這套兩入的三頻 Deco 可結合有線和無線回程。台灣版每台提供兩個 5Gbps 與一個 2.5Gbps 網路埠。",
    "descriptionSources": [
      "https://www.tp-link.com/tw/home-networking/deco/deco-be65-pro/",
      "https://www.quickly.com.tw/network/router.php"
    ],
    "pros": [
      "每台兩個 5G 埠，可同時安排高速 WAN 與有線回程",
      "三頻 Wi-Fi 7、6 GHz 與有線／無線混合回程，支援其他 Deco 擴充",
      "台灣版兩入組，本體保固三年，購前確認通路與購買憑證"
    ],
    "cons": [
      "同名海外版本可能為 BE9300；採購與韌體須確認台灣 BE11000 型號及硬體版本",
      "6 GHz 穿牆與實際速率受擺位、牆面和終端影響；HomeShield 進階服務需訂閱",
      "二入套組保固須整套送修；隨附電源供應器保固僅三個月",
      "部分舊韌體／混合Mesh有連線與重啟個案；依台灣硬體版更新原廠韌體，部署後實測有線／無線回程、IoT與多Gig設備。"
    ],
    "bestFor": "準備以兩台 Deco 建立 5G 有線回程，並保留三頻 Wi-Fi 7 無線擴充彈性的家庭。",
    "recommendation": "5G 回程升級推薦：相較 Deco BE65 的全 2.5G 埠，Pro 每台提供兩個 5G 埠；若家中設備與網路仍以 1G／2.5G 為主，既有 BE65 的成本較低。",
    "score": 88,
    "voltage": "台灣官方下載頁連結之 BE11000 Pro 規格表：變壓器 AC 100–240V／50–60Hz／1A → DC 12V／3.3A，適用台灣 110V／60Hz；每台本體最大 29W（不含變壓器）。 購買頁未明示硬體版號，實際出貨須以機身銘牌確認。",
    "warranty": "台灣公司貨本體三年；momo 標示一年換新。官方規定隨附電源供應器三個月、二入套組須整套送修；快換須符合官方資格與備品條件。",
    "installation": {
      "status": "not_stated",
      "note": "通路未標示到府網路安裝；自行插電並使用 Deco App 設定，另需既有網路服務，有線回程佈線費用未含。"
    },
    "tags": [
      "Wi-Fi 7",
      "Mesh",
      "三頻",
      "5G",
      "2.5G",
      "二入組",
      "台灣公司貨"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 11999,
      "currency": "TWD",
      "converted": 11999,
      "sourceUrl": "https://www.tp-link.com/tw/press/news/21798/",
      "sourceTitle": "TP-Link 618盛夏購物節開跑！",
      "evidenceSnippet": "2025年6月2日台灣官方公告的「momo購物網｜6/3品牌日」列Deco BE65 pro BE11000二入組優惠11,999元、原價14,999元。",
      "sourceKind": "official_sale",
      "confidence": "high",
      "checkedAt": "2026-09-07",
      "note": "本輪可公開核實的台灣同型BE11000二入組歷史促銷低價，活動日2025-06-03；不是由本輪14999現價推定，也不保證全網終身最低。採官方直接列出的11999特惠價，不另外疊扣同頁滿額折扣、不計mo幣、抽獎、會員個人券或信用卡回饋。BigGo泛型號頁另混非Pro/PoE/單入/三入，未取得更低的可採Pro二入時間點。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-07",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"Deco BE65 Pro\" site:reddit.com problem disconnect",
          "queryUrl": "https://www.google.com/search?q=%22Deco%20BE65%20Pro%22%20site%3Areddit.com%20problem%20disconnect",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "\"Deco BE65 Pro\" site:mobile01.com 問題",
          "queryUrl": "https://www.google.com/search?q=%22Deco%20BE65%20Pro%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "\"Deco BE65 Pro\" site:ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22Deco%20BE65%20Pro%22%20site%3Aptt.cc",
          "targetHost": "ptt.cc"
        }
      ]
    }
  },
  {
    "id": "wifi-ubiquiti-u7-pro-xgs",
    "category": "wifi",
    "rank": 56,
    "budget": "premium",
    "channel": "tw",
    "brand": "Ubiquiti",
    "model": "U7 Pro XGS",
    "name": "UniFi 三頻 Wi-Fi 7 10GbE 管理型 AP（白色 U7-Pro-XGS）",
    "price": {
      "currency": "TWD",
      "amount": 13099,
      "converted": 13099,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "Ubiquiti 台灣直營店白色 U7-Pro-XGS 單台含稅 NT$13,099，不含 UI Care、PoE++ 供電器及安裝。"
    },
    "image": "https://cdn.ecomm.ui.com/products/1604d78c-6e51-4fe8-a8e5-0110cc332ba0/9ab19ab5-f76f-4d66-b91f-b31062fae149.png",
    "buyUrl": "https://tw.store.ui.com/tw/en/category/wifi-flagship/products/u7-pro-xgs?variant=u7-pro-xgs",
    "buyLabel": "Ubiquiti 台灣官方商店",
    "installation": {
      "status": "excluded",
      "note": "AP 單台與 Lite Mount；需另備 PoE++ 供電器或交換器、Gateway／路由器、UniFi 管理環境、網路線及現場配線安裝。"
    },
    "specs": [
      "類型：UniFi 管理型 AP，不具一般家用一體式 NAT 路由器功能；需既有 Gateway／路由器",
      "無線：Wi-Fi 7 三頻，共 8 空間串流；2.4 GHz 2×2、5 GHz 4×4、6 GHz 2×2",
      "管理與 Mesh：UniFi Network 管理及 Wireless Meshing；多 AP 可採有線回程，支援 802.11k／v／r 漫遊",
      "有線：1 個 RJ45，10／5／2.5／1GbE；獨立頻譜掃描無線電及即時頻譜分析",
      "供電：PoE++，42.5–57V DC，最大功耗 29W；AP 價格不含供電器",
      "尺寸：直徑 21.5 × 厚 3.25 cm；重量：0.8 kg",
      "安裝：天花板／牆面，隨附 Lite Mount；操作溫度 -30 至 40°C",
      "容量：官方標示覆蓋 160m²、500+ 用戶端，實際視牆體、干擾與流量而定",
      "軟體：白色 U7-Pro-XGS 需 UniFi Network 9.0.114 或更新版本；6 GHz 頻道與頻寬須按台灣可用範圍設定"
    ],
    "description": "辦公室附近無線網路密集，這款八串流 Wi-Fi 7 基地台可獨立掃描頻譜，協助規劃頻道。支援 10GbE 上行，須搭配路由器與 PoE++ 供電。",
    "descriptionSources": [
      "https://tw.store.ui.com/tw/en/category/wifi-flagship/products/u7-pro-xgs?variant=u7-pro-xgs"
    ],
    "pros": [
      "10GbE 上行、5 GHz 4×4 與八空間串流，擴充多終端容量",
      "獨立頻譜掃描與 UniFi 多 AP 管理，可協助調整干擾環境",
      "台灣官方直營新品，自交付日起兩年有限保固"
    ],
    "cons": [
      "必須另備 PoE++，供電與建置成本高於使用 PoE+ 的 U7 Pro XG",
      "不能取代 Gateway／路由器；單台 AP 價格未含供電器、網路線及施工",
      "6 GHz 穿牆、實際速率和漫遊仍受環境與終端限制，需在安裝後驗收",
      "六名同型號使用者跨兩站回報 AP 離線或無回應，部分需重啟；含十個月首次及後續韌體已修復的個案，不能推定共同根因或目前版本均受影響。需在退換貨期以實際 PoE++、線材與交換器長時間驗收。"
    ],
    "bestFor": "已有 UniFi 架構，重視 5 GHz 多終端容量、10GbE 上行與無線干擾分析的進階使用者。",
    "recommendation": "進階多 AP 比較候選：相較 U7 Pro XG 增加 5 GHz 串流與獨立掃描；有達門檻的 AP 失聯回報，應先小規模驗收。若終端少且不需頻譜分析，現有 XG 成本較低。",
    "score": 86,
    "voltage": "AP 本體市電不適用；PoE++ 42.5–57V DC，最大 29W。另購供電器或 PoE 交換器須核對台灣 AC 輸入與總供電預算。",
    "warranty": "Ubiquiti 台灣官方網店直接購買，自交付日起兩年有限保固；透過 support.tw@ui.com／RMA 申請，回運及拆裝費依官方條款。UI Care 五年為另付費選項。",
    "tags": [
      "Wi-Fi 7",
      "UniFi",
      "Mesh",
      "10GbE",
      "PoE++",
      "管理型 AP",
      "頻譜分析"
    ],
    "releaseDate": "2025-03-10",
    "historicalLow": {
      "amount": null,
      "currency": "TWD",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "status": "not_found",
      "checkedAt": "2026-09-07",
      "note": "當日台灣官方白色單台含VAT/附加費12515僅為現價，不回填史低；11599為未稅基價不能直接比。BuyWisely有2026-06-08 AUD399.45歷史低點，但同頁合併白U7-Pro-XGS與黑-B，未辨明該日店家/顏色/新品條件，不採本SKU史低。台灣BigGo搜尋未找到可用歷史點且直開受阻。未找到可獨立核實的同SKU可靠新品歷史最低價。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-09-07",
      "summary": "六位 U7 Pro XGS 使用者跨 Reddit 與 Ubiquiti Community 回報 AP 本體離線、無回應或停止服務；部分藉重啟／斷電恢復，其中一位的後續韌體更新已解決場域問題。",
      "issues": [
        {
          "title": "AP 本體離線或無回應，需重啟／斷電恢復",
          "detail": "只計thesnowdog、alexgarrett、Builda、itsjakerobb、thankyourob、iFeeltech六位明述AP本體offline、無回應或重啟的作者；不把僅clients重連、SSID消失、DNS/IPv6、低速或PoE不足混入。thankyourob為十個月首次，不能宣稱每人反覆；iFeeltech本人後續稱韌體更新已修復，未列build。證據支持可觀察的AP失聯現象，尚未證明共同根因、現版全數未修、硬體故障率或台灣白款每台均受影響。採購時應核實PoE++與實際線材/交換器，保留韌體與失聯監測紀錄，在退換貨期進行多日測試。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Ubiquiti Community",
              "title": "Constant disconnects from multiple U7 Pro XGS APs",
              "url": "https://community.ui.com/questions/Constant-disconnects-from-multiple-U7-Pro-XGS-APs/bdb65953-e2ce-4961-96a7-3f520c02b51c"
            },
            {
              "platform": "Reddit",
              "title": "Incredibly unstable U7 Pro XG's major packet loss after running for some hours",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/1l4j2g4/incredibly_unstable_u7_pro_xgs_major_packet_loss/"
            },
            {
              "platform": "Reddit",
              "title": "U7 Pro XGSes keep going offline. Help?",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/1vklrsg/u7_pro_xgses_keep_going_offline_help/"
            },
            {
              "platform": "Reddit",
              "title": "U7 In-Wall APs randomly going offline weekly",
              "url": "https://www.reddit.com/r/Ubiquiti/comments/1slil9g/comment/oppguuc/"
            },
            {
              "platform": "Ubiquiti Community",
              "title": "Multiple U7 APs Randomly Going Offline in One Specific Office Location",
              "url": "https://community.ui.com/questions/Multiple-U7-APs-Randomly-Going-Offline-in-One-Specific-Office-Location/bb14a280-59af-45dd-a0cd-58982e86b4ea"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "wifi-dlink-m95",
    "category": "wifi",
    "rank": 57,
    "budget": "mid",
    "channel": "tw",
    "brand": "D-Link",
    "model": "M95",
    "name": "AQUILA PRO AI BE9500 三頻 Wi-Fi 7 2.5G Mesh 路由器（單台）",
    "price": {
      "currency": "TWD",
      "amount": 5599,
      "converted": 5599,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 M95 單件 NT$5,599。未扣個人券、點數或信用卡回饋。"
    },
    "installation": {
      "status": "excluded",
      "note": "價格為單台設備，自行完成App或網頁設定；未含到府網路佈線、施工與環境調校。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/0ABC7069C0-SP-22643432.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/D-Link%E5%8F%8B%E8%A8%8A-M95-BE9500-Wi-Fi-7-MESH%E7%84%A1%E7%B7%9A%E8%B7%AF%E7%94%B1%E5%99%A8-12093613.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "Wi-Fi 7：BE9500三頻2.4/5/6GHz，支援320MHz與MLO",
      "Mesh：支援AQUILA PRO AI Mesh，另購相容設備可擴充；相容範圍依官方清單",
      "有線：1個2.5G WAN＋3個2.5G LAN，不是10G路由器",
      "管理：AQUILA PRO AI App／網頁，具AI流量管理、家長控制與WPA3",
      "供電：隨附變壓器AC100–240V、DC12V／4A；台灣BSMI D43032，輸入頻率未標示；最大功耗20.291W",
      "機身：194.8×218.9×105.7mm（官方原序，未自行命名軸序）；淨重876g"
    ],
    "description": "家長想用手機管理孩子的上網時間，可透過 AQUILA PRO AI App 設定。三頻 Wi-Fi 7 路由器有三個 2.5G 內網埠，方便房間分別接線。",
    "descriptionSources": [
      "https://www.dlink.com/tw/zh/products/m95-be9500-wi-fi-7-smart-mesh-router",
      "https://tw.buy.yahoo.com/gdsale/D-Link%E5%8F%8B%E8%A8%8A-M95-BE9500-Wi-Fi-7-MESH%E7%84%A1%E7%B7%9A%E8%B7%AF%E7%94%B1%E5%99%A8-12093613.html"
    ],
    "pros": [
      "2.5G WAN與三個2.5G LAN，適合多台有線裝置與NAS",
      "具6GHz、320MHz與AQUILA PRO AI Mesh，可逐步擴充",
      "Yahoo自營新品，頁面明示三年原廠保固"
    ],
    "cons": [
      "已有少數exact M95使用者回報斷線、Mesh/App與發熱／擺位問題，尚未達集中災情門檻",
      "6GHz與MLO效益取決於牆面、擺位及終端支援，覆蓋坪數不能當現場保證",
      "單台價格不含額外Mesh節點或到府網路施工"
    ],
    "bestFor": "想要台灣售後與內藏天線外觀、需要三頻Wi-Fi 7及全2.5G有線介面，且願意先測試家中相容性的人。",
    "recommendation": "三頻Mesh外觀取向候選；保留既有機種並列比較，建議在鑑賞期實測斷線、App與Mesh穩定性。",
    "score": 79,
    "voltage": "原廠隨附變壓器AC輸入100–240V、DC輸出12V／4A；台灣BSMI D43032，來源未明示輸入頻率，使用隨附原廠電源。",
    "warranty": "台灣Yahoo自營新品；商品頁明示3年原廠保固，由原廠／Yahoo客服處理，範圍依保固條款",
    "tags": [
      "Mesh",
      "三頻",
      "Wi-Fi 7",
      "2.5G",
      "台灣製造"
    ],
    "releaseDate": "2025-07-03",
    "historicalLow": {
      "status": "found",
      "amount": 4750,
      "currency": "TWD",
      "converted": 4750,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/D-Link%E5%8F%8B%E8%A8%8A-M95-BE9500-Wi-Fi-7-MESH%E7%84%A1%E7%B7%9A%E8%B7%AF%E7%94%B1%E5%99%A8-12093613.html",
      "sourceTitle": "Yahoo 購物中心｜D-Link 友訊 M95 BE9500 Wi-Fi 7 MESH 無線路由器",
      "evidenceSnippet": "2026/12/05、12/09、12/12 及 12/16 上午，Yahoo 自營賣場 12093613、商品 40042005 的單件 95 折價均為 NT$4,750。各次核價皆在活動期限內，立即購買與加入購物車均可使用。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-16",
      "note": "只計同型號、同規格新品的公開單件價，未扣個人券、點數、刷卡回饋或贈品價值。此為歷次限時活動紀錄。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-20",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"D-Link M95\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22D-Link%20M95%22"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"M95\" \"D-Link\" (problem OR issue OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22M95%22%20%22D-Link%22%20%28problem%20OR%20issue%20OR%20failure%29"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"D-Link M95\" (災情 OR 故障 OR 問題)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22D-Link%20M95%22%20%28%E7%81%BD%E6%83%85%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%95%8F%E9%A1%8C%29"
        }
      ]
    }
  },
  {
    "id": "wifi-asus-rog-gt-bn98",
    "category": "wifi",
    "brand": "ASUS",
    "model": "GT-BN98",
    "name": "ROG Rapture GT-BN98 BN25000 四頻 Wi-Fi 8 電競路由器",
    "rank": 58,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 27990,
      "converted": 27990,
      "basis": "retailer_current",
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "PChome 24h GT-BN98 單件 NT$27,990。四頻 BN25000 版本。未扣點數、個人券或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "通路未標示到府安裝、拉線或設定範圍；公開價為完整單台路由器與隨附變壓器/網路線，多台AiMesh需另購相容節點。"
    },
    "image": "https://i2.momoshop.com.tw/1791276975/goodsimg/0015/757/667/15757667_R_m.webp",
    "buyUrl": "https://24h.pchome.com.tw/prod/DRAFLP-A900KTO1P",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "Wi-Fi 8（IEEE 802.11bn Draft）／BN25000 四頻：2.4GHz 1376＋5GHz-1 5764＋5GHz-2 5764＋6GHz 11529Mbps；最高320MHz、4096QAM",
      "運算：2.6GHz四核心處理器；2GB RAM／256MB Flash",
      "Mesh：支援AiMesh主路由與節點，可作AP、中繼或媒體橋接；多台串接須另購相容節點",
      "有線：10G WAN/LAN x1、10G LAN x1、2.5G WAN/LAN x1、2.5G LAN x3、1G LAN x1；USB3.2Gen1 x1、USB2.0 x1",
      "管理：Adaptive QoE、WiFi Insight、Guest Network Pro、VLAN、AiProtection與VPN；GTNet為第三方服務，功能與條件依實際服務",
      "電源：AC110–240V／50–60Hz；DC12V最大5A或19.5V最大3.33A；隨附電源變壓器",
      "尺寸：官方列350.41 x 350.41 x 220.60，未在該欄明示單位/軸序，不自行換算寬深高；產品重量2070g",
      "規格限制：802.11bn仍為Draft，官方不保證與未來最終標準相容；實際效能受終端、頻段與環境影響"
    ],
    "description": "多人共用遊戲室，可把裝置分配到兩組 5 GHz，另用雙 10G 介面連接有線設備。這款四頻路由器採 Wi-Fi 8 草案規格，新功能需相容設備配合。",
    "descriptionSources": ["https://rog.asus.com/tw/networking/rog-rapture-gt-bn98/", "https://24h.pchome.com.tw/prod/DRAFLP-A900KTO1P"],
    "pros": [
      "雙10GbE與四個2.5GbE便於連接高速WAN、NAS與有線AiMesh回程",
      "AiMesh支援主路由、節點與AP，便於2–3台擴充規劃",
      "台灣官方exact型號列AC110–240V50–60Hz，所選台灣通路有3年保固"
    ],
    "cons": [
      "27990元門檻高，既有Wi-Fi7/6終端與一般寬頻未必需要升級",
      "Wi-Fi8仍屬草案，最終標準相容性與後續功能無法保證",
      "四頻理論速率不是單一裝置實測速度；新韌體與第三方GTNet需自行維護評估",
      "原廠ZenTalk有單一候選帳號列42021韌體的QoE/6GHz/Mesh等問題，尚未形成集中災情門檻，購買前宜追蹤後續韌體修正"
    ],
    "bestFor": "有10G NAS/多Gigabit寬頻，計畫AiMesh多台佈建並願意觀察Wi-Fi8草案與新韌體成熟度的進階玩家",
    "recommendation": "Wi-Fi8前瞻參考：雙10G與AiMesh具擴充價值，但草案相容性、終端支援與售價需一起衡量；保留現有合格Wi-Fi7舊款供比較，不列為台灣Top Pick。",
    "releaseDate": "2026-11-03",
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
      "checkedAt": "2026-11-04",
      "note": "本輪查momo15757667、PChome DRAFJ5-A900KIPPX、FindPrice與BigGo的GT-BN98 exact非Pro價格。主通路27990為現價，未當史低；BigGo列26990降1000但無可重現歷史最低點日期，PChome本輪原SKU API27990/Low null，不能把比價摘要當可驗證史低。24000個人蝦皮、PRO區域款、信用卡與點數均排除。"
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
          "query": "\"GT-BN98\" site:mobile01.com/topicdetail.php",
          "queryUrl": "https://www.google.com/search?q=%22GT-BN98%22%20site%3Amobile01.com%2Ftopicdetail.php"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"ASUS ROG Rapture GT-BN98\" (問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22ASUS%20ROG%20Rapture%20GT-BN98%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "\"ROG Rapture GT-BN98\" site:dcard.tw",
          "queryUrl": "https://www.google.com/search?q=%22ROG%20Rapture%20GT-BN98%22%20site%3Adcard.tw"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"ROG Rapture GT-BN98\" site:reddit.com (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=%22ROG%20Rapture%20GT-BN98%22%20site%3Areddit.com%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
        },
        {
          "platform": "ASUS ZenTalk",
          "targetHost": "zentalk.asus.com",
          "query": "\"GT-BN98\" site:zentalk.asus.com",
          "queryUrl": "https://www.google.com/search?q=%22GT-BN98%22%20site%3Azentalk.asus.com"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"GT-BN98\" site:ptt.cc/bbs/",
          "queryUrl": "https://www.google.com/search?q=%22GT-BN98%22%20site%3Aptt.cc%2Fbbs%2F"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "\"GT-BN98\" site:dcard.tw/f/",
          "queryUrl": "https://www.google.com/search?q=%22GT-BN98%22%20site%3Adcard.tw%2Ff%2F"
        },
        {
          "platform": "SNBForums",
          "targetHost": "snbforums.com",
          "query": "\"GT-BN98\" site:snbforums.com",
          "queryUrl": "https://www.google.com/search?q=%22GT-BN98%22%20site%3Asnbforums.com"
        }
      ]
    },
    "score": 86,
    "voltage": "AC110–240V／50–60Hz；台灣110V60Hz可用，隨附變壓器",
    "warranty": "PChome 台灣賣場列 3 年保固，配件與送修條件依 ASUS 台灣保固及通路規定。",
    "tags": [
      "Wi-Fi 8",
      "802.11bn Draft",
      "BN25000",
      "AiMesh",
      "雙10G",
      "前瞻參考"
    ]
  },
{
  "id": "wifi-asus-rt-be58-go",
  "brand": "ASUS",
  "category": "wifi",
  "model": "RT-BE58 Go",
  "name": "BE3600 雙頻 Wi-Fi 7 迷你旅行路由器",
  "rank": 59,
  "budget": "mid",
  "score": 84,
  "specs": [
    "Wi-Fi 7 雙頻，2.4 GHz 最高 688 Mbps、5 GHz 最高 2,882 Mbps，無 6 GHz 頻段",
    "有線連接：2.5 Gbps WAN 與 1 Gbps LAN 各一埠",
    "Mesh：支援 ASUS AiMesh 主路由與節點，可另購相容機種擴充為 2 至 3 台",
    "模式：無線路由、基地台、公共 Wi-Fi（WISP）、中繼、媒體橋接，USB-A 可接手機分享網路",
    "處理器與記憶體：2.0 GHz 四核心，1 GB RAM、256 MB Flash",
    "尺寸：原廠列 99 x 111 x 36 mm，淨重 232 g",
    "USB-C 供電，隨附電源供應器及 1 公尺網路線"
  ],
  "description": "出差時可用公共 Wi-Fi 模式接收旅館網路，或以 USB 連接手機分享行動網路。這台迷你雙頻 Wi-Fi 7 路由器回家還能當 AiMesh 節點。",
  "descriptionSources": ["https://www.asus.com/tw/networking-iot-servers/wifi-7/all-series/rt-be58-go/techspec/", "https://24h.pchome.com.tw/prod/DRAF01-A900JLSIG"],
  "pros": [
    "支援 AiMesh 主機與節點，方便沿用既有華碩設備",
    "機身重 232 公克，支援 USB-C PD 供電"
  ],
  "cons": [
    "只有一個 1 Gbps LAN 埠，要同時接電腦和電視需另備交換器",
    "手機透過 USB 分享網路時，需另留意手機剩餘電量",
    "個別使用者提及 AP 模式斷網或 iPad 連線卡住，尚未達集中回報門檻"
  ],
  "bestFor": "常出差，家中已用華碩 AiMesh，希望旅行路由器平日也能當節點的人。",
  "recommendation": "先確認家中的主機支援 AiMesh。若主要使用固定有線設備，選有多個 LAN 埠的桌上型機種可省下交換器。",
  "voltage": "USB-C 供電，原廠列 DC 12V／2A 或 9V／2A，支援 18W PD。台灣通路列本機 BSMI D33005，隨附變壓器的交流輸入範圍依銘牌確認。",
  "warranty": "華碩台灣官方商城列三年保固。保留購買憑證，送修及配件保固可洽華碩皇家俱樂部。",
  "tags": [
    "Wi-Fi 7",
    "AiMesh",
    "旅行路由器",
    "USB-C PD",
    "WISP"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 3299,
    "converted": 3299,
    "basis": "retailer_current",
    "confidence": "2026-12-16 核對 PChome 單機購買頁及商品 API 庫存",
    "note": "PChome 台灣單機公開價，未抵贈品與點數。部分通路頻段標示有誤，請以華碩台灣雙頻規格為準。"
  },
  "installation": {
    "status": "not_stated",
    "note": "單機需自行接線與設定，通路未列到府安裝。多台設備和額外網路線另購。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DRAF01A900JLSIG/000001_1767839985.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DRAF01-A900JLSIG",
  "buyLabel": "PChome 24h購物",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 2899,
    "currency": "TWD",
    "converted": 2899,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAF01-A900JLSIG",
    "sourceTitle": "Lowcast｜PChome 華碩 RT-BE58 Go BE3600 迷你型路由器",
    "evidenceSnippet": "Lowcast 的 PChome DRAF01-A900JLSIG 單機紀錄涵蓋 84 天，9 月 23 日至 12 月 2 日為 2,899 元，12 月 3 日升至 3,299 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-16",
    "note": "僅採同型號單機公開價格紀錄，momo 14852811 追蹤頁的區間低點也是 2,899 元。未計會員券、刷卡或贈品折價。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-16",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com ASUS \"RT-BE58 Go\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20ASUS%20%22RT-BE58%20Go%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc ASUS \"RT-BE58 Go\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20ASUS%20%22RT-BE58%20Go%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com ASUS \"RT-BE58 Go\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20ASUS%20%22RT-BE58%20Go%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw ASUS \"RT-BE58 Go\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20ASUS%20%22RT-BE58%20Go%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"RT-BE58 Go\" 災情 問題 故障",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22RT-BE58%20Go%22%20%E7%81%BD%E6%83%85%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"RT-BE58 Go\" 災情 問題 故障",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22RT-BE58%20Go%22%20%E7%81%BD%E6%83%85%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"RT-BE58 Go\" 災情 問題 故障",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22RT-BE58%20Go%22%20%E7%81%BD%E6%83%85%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"RT-BE58 Go\" issue problem failure",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RT-BE58%20Go%22%20issue%20problem%20failure"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DRAF01-A900JLSIG",
    "value": 5,
    "count": 72,
    "checkedAt": "2026-12-27"
  }
},
{
  "id": "wifi-tp-link-tl-wr3602be",
  "brand": "TP-Link",
  "category": "wifi",
  "model": "TL-WR3602BE",
  "name": "BE3600 雙頻 Wi-Fi 7 便攜式路由器",
  "rank": 60,
  "budget": "value",
  "score": 83,
  "specs": [
    "Wi-Fi 7 雙頻，2.4 GHz 最高 688 Mbps、5 GHz 最高 2,882 Mbps，無 6 GHz 頻段",
    "有線連接：2.5 Gbps WAN 與 1 Gbps LAN 各一埠",
    "Mesh：台灣原廠本型號規格未標示 EasyMesh。基地台及延伸器模式無法證明可組 Mesh",
    "模式：路由器、USB 網路分享、USB 數據機、熱點（WISP）、基地台、訊號延伸器、用戶端",
    "USB 3.0 一埠，可供外接儲存裝置分享檔案或連接相容的手機、數據機",
    "尺寸：原廠列 126 x 93.5 x 36 mm",
    "管理：Tether App 或網頁。隨附電源供應器、網路線及 USB 線"
  ],
  "description": "旅途中想讓筆電和平板共用一條網路，可用迷你路由器接飯店網路線或無線熱點。USB 3.0 還能連相容手機分享網路，或外接儲存裝置分享檔案。",
  "descriptionSources": ["https://www.tp-link.com/tw/home-networking/wifi-router/tl-wr3602be/", "https://24h.pchome.com.tw/prod/DRAN34-A900JISXY"],
  "pros": [
    "USB-C 供電，可搭配支援 5V／3A 的 PD 或 QC 行動電源",
    "有線、熱點和手機網路分享可依住宿環境選用"
  ],
  "cons": [
    "只有一個 USB 3.0 埠，手機網路分享和隨身碟會占用同一埠",
    "沒有直接插入 SIM 卡的插槽，外接數據機須先確認相容性",
    "原廠未明列 EasyMesh，規劃多台串接時要另核對"
  ],
  "bestFor": "常住旅館或短期租屋，希望多台裝置共用網路、偶爾分享檔案的人。",
  "recommendation": "需要透過手機或外接數據機上網，先核對相容性。若想買兩三台做家中 Mesh，優先選明列支援同一 Mesh 系統的型號。",
  "voltage": "USB-C DC 5V／3A，附電源供應器。原廠也列可用 5V／3A PD 或 QC 行動電源，變壓器交流輸入依銘牌確認。",
  "warranty": "PChome 台灣單機標示原廠三年保固，保留發票並依 TP-Link 台灣保固條款辦理，配件期限另確認。",
  "tags": [
    "Wi-Fi 7",
    "旅行路由器",
    "USB 3.0",
    "WISP",
    "USB-C 供電"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 2999,
    "converted": 2999,
    "basis": "retailer_current",
    "confidence": "2026-12-16 核對 PChome 單機購買頁及商品 API 庫存",
    "note": "PChome 台灣單機售價。排除雙入組、折價券及 P 幣回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "單機需自行接線與設定，通路未列到府安裝。多台設備和額外網路線另購。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DRAN34A900JISXY/000001_1793933338.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DRAN34-A900JISXY",
  "buyLabel": "PChome 24h購物",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 2499,
    "currency": "TWD",
    "converted": 2499,
    "sourceUrl": "https://price.shhwa.cc/product/momo/14869768",
    "sourceTitle": "Lowcast｜momo 14869768 TP-Link TL-WR3602BE 隨身迷你路由器",
    "evidenceSnippet": "Lowcast 追蹤 momo 14869768 的 66 天中，11 月 2 日單機報價 2,499 元，11 月 3 日回到 2,999 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-16",
    "note": "採同型號 momo 單機公開紀錄，PChome 同款可查區間低點為 2,699 元。排除個人優惠、點數及多入組拆價。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-16",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com TP-Link \"TL-WR3602BE\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20TP-Link%20%22TL-WR3602BE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc TP-Link \"TL-WR3602BE\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20TP-Link%20%22TL-WR3602BE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com TP-Link \"TL-WR3602BE\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20TP-Link%20%22TL-WR3602BE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw TP-Link \"TL-WR3602BE\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20TP-Link%20%22TL-WR3602BE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"TL-WR3602BE\" 災情 問題 故障",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22TL-WR3602BE%22%20%E7%81%BD%E6%83%85%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"TL-WR3602BE\" 災情 問題 故障",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22TL-WR3602BE%22%20%E7%81%BD%E6%83%85%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"TL-WR3602BE\" 災情 問題 故障",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22TL-WR3602BE%22%20%E7%81%BD%E6%83%85%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"TL-WR3602BE\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%22TL-WR3602BE%22%20site%3Areddit.com"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN34-A900JISXY",
    "value": 5,
    "count": 36,
    "checkedAt": "2026-12-27"
  }
},
{
  "id": "wifi-tplink-archer-be225",
  "brand": "TP-Link",
  "category": "wifi",
  "model": "Archer BE225",
  "name": "BE3600 雙頻 Wi-Fi 7 路由器（2.5G WAN）",
  "budget": "value",
  "releaseDate": "找不到",
  "warranty": "TP-Link 台灣公司貨主機保固三年，隨附電源供應器保固三個月。購買後請留存發票。",
  "voltage": "機身輸入 DC 12V／2A，請使用台灣版原廠變壓器，交流輸入範圍依銘牌。",
  "rank": 61,
  "score": 83,
  "installation": {
    "status": "not_stated",
    "note": "單台售價，購買頁未明列到府設定。若需拉線或增加節點，另詢施工和設備費。"
  },
  "specs": [
    "Wi-Fi 7 雙頻，2.4 GHz 最高 688 Mbps、5 GHz 最高 2,882 Mbps，支援 MLO，無 6 GHz 頻段",
    "有線連接：1 個 2.5 Gbps WAN 埠，4 個 1 Gbps LAN 埠",
    "Mesh：支援 EasyMesh，可加購相容路由器或延伸器，組成兩至三台的家庭網路",
    "四支外接天線，支援波束成形與依裝置設定 QoS",
    "支援路由器、基地台模式，可用 Tether App 或網頁管理"
  ],
  "description": "家裡寬頻超過 1Gbps，但電視盒和桌機仍用千兆網路，可選配有 2.5G 外網埠與四個 1G 內網埠的雙頻 Wi-Fi 7 路由器。",
  "descriptionSources": [
    "https://www.tp-link.com/tw/home-networking/wifi-router/archer-be225/",
    "https://www.myfone.com.tw/mfo/buy/prod/P0000203792800"
  ],
  "pros": [
    "四個 LAN 埠可分別接電視、電腦和遊戲機等裝置",
    "可先買一台，再依房間收訊補 EasyMesh 節點"
  ],
  "cons": [
    "沒有 2.5 Gbps LAN 埠，無法直接讓有線 NAS 以 2.5 Gbps 連線",
    "HomeShield 進階功能需另付費"
  ],
  "bestFor": "寬頻超過 1 Gbps，主要靠無線裝置上網，家中有線設備以 Gigabit 為主的家庭。",
  "recommendation": "若打算使用兩三台，先確認既有設備的 EasyMesh 相容性與韌體。需要單台有線電腦突破 1 Gbps 時，請改挑 WAN、LAN 都有 2.5 Gbps 的機種。",
  "tags": [
    "Wi-Fi 7",
    "EasyMesh",
    "2.5G WAN",
    "雙頻",
    "四埠 LAN"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 2599,
    "converted": 2599,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對台灣原廠型號、通路主商品與可購狀態",
    "note": "myfone 網路門市 Archer BE225 單台 NT$2,599。台灣大哥大網路限定價，限時特賣為 1 月 1 日至 6 日。未扣回饋或額外優惠券。"
  },
  "image": "https://www.myfone.com.tw/website_twmf/uploads_product/website_654/037/000/ECP0065403700022_1_20663208.jpg",
  "buyUrl": "https://www.myfone.com.tw/mfo/buy/prod/P0000203792800",
  "buyLabel": "myfone 網路門市",
  "historicalLow": {
    "status": "found",
    "amount": 2587,
    "currency": "TWD",
    "converted": 2587,
    "sourceUrl": "https://price.shhwa.cc/product/momo/15820390",
    "sourceTitle": "Lowcast｜momo 15820390 TP-Link Archer BE225 2.5G WAN 雙頻路由器",
    "evidenceSnippet": "momo 15820390 的 29 天單機價格紀錄中，2026 年 12 月 10 至 12 日為 2,587 元，12 月 13 日回到 2,799 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-22",
    "note": "採同款單機公開價格歷史，PChome 單機可查區間最低 2,599 元。未使用個人折價券、多入組拆價或點數折抵。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-22",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Archer BE225\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Archer%20BE225%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Archer BE225\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Archer%20BE225%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Archer BE225\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Archer%20BE225%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Archer BE225\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Archer%20BE225%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Archer BE225\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Archer%20BE225%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Archer BE225\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Archer%20BE225%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Archer BE225\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22Archer%20BE225%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Archer BE225\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Archer%20BE225%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "wifi-tplink-archer-ge230",
  "brand": "TP-Link",
  "category": "wifi",
  "model": "Archer GE230",
  "name": "BE3600 雙頻 Wi-Fi 7 電競路由器（雙 2.5G 埠）",
  "budget": "mid",
  "releaseDate": "2025-08-18",
  "warranty": "TP-Link 台灣公司貨主機保固三年，隨附電源供應器保固三個月。購買後請留存發票。",
  "voltage": "機身輸入 DC 12V／2A，使用台灣版原廠變壓器。名人 3C 同型號列 BSMI D38330，變壓器交流輸入範圍請核對銘牌。",
  "rank": 62,
  "score": 84,
  "installation": {
    "status": "not_stated",
    "note": "購買頁未列單機到府安裝服務。若要跨房間拉線、安裝壁面網路孔或另設節點，請先詢價。"
  },
  "specs": [
    "Wi-Fi 7 雙頻，2.4 GHz 最高 688 Mbps、5 GHz 最高 2,882 Mbps，支援 MLO，無 6 GHz 頻段",
    "有線連接：2.5 Gbps WAN 與 2.5 Gbps LAN 各一埠，另有三個 1 Gbps LAN 埠",
    "Mesh：支援 EasyMesh 與乙太網路回程，可搭配相容節點擴充",
    "四支外接天線，支援遊戲流量優先、裝置優先及遊戲流量報告",
    "一個 USB 3.0 埠，可透過 Samba 分享外接儲存裝置",
    "支援路由器、基地台模式，可用 Tether App 或網頁管理"
  ],
  "description": "家人下載檔案時也想讓遊戲流量優先，可在路由器上設定裝置優先順序並查看遊戲流量報告。外網和內網各有一個 2.5G 連接埠。",
  "descriptionSources": ["https://www.tp-link.com/tw/home-networking/wifi-router/archer-ge230/", "https://24h.pchome.com.tw/prod/DRAN5B-A900J20KK"],
  "pros": [
    "具備 2.5 Gbps 對外及對內連接埠，適合有高速網卡的電腦",
    "支援 EasyMesh 有線回程，房間之間已有網路線時可直接利用"
  ],
  "cons": [
    "只有一個 2.5 Gbps LAN 埠，多台高速設備需另備交換器",
    "海外社群有一名使用者反映網路忙碌時延遲升高，未確認其硬體版本與台灣相同"
  ],
  "bestFor": "遊戲桌機有 2.5 Gbps 網卡，希望同時兼顧無線上網和有線傳輸的人。",
  "recommendation": "若規劃兩三個節點，先確認 EasyMesh 韌體及各節點的回程速度。電競電腦和回程線都想用 2.5 Gbps 時，應把交換器費用一併計入。",
  "tags": [
    "Wi-Fi 7",
    "EasyMesh",
    "雙 2.5G",
    "有線回程",
    "電競"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 3299,
    "converted": 3299,
    "basis": "retailer_current",
    "confidence": "2026-12-22 核對 PChome 商品原頁、同型號商品編號與庫存",
    "note": "台灣 PChome 單台公開售價，未折抵贈品、點數或刷卡回饋。未含交換器及延伸器組合。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DRAN5BA900J20KK/000001_1793949034.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DRAN5B-A900J20KK",
  "buyLabel": "PChome 24h購物",
  "historicalLow": {
    "status": "found",
    "amount": 2599,
    "currency": "TWD",
    "converted": 2599,
    "sourceUrl": "https://price.shhwa.cc/product/momo/14260409",
    "sourceTitle": "Lowcast｜momo 14260409 TP-Link Archer GE230 BE3600 電競路由器",
    "evidenceSnippet": "momo 14260409 的 93 天單機紀錄中，2026 年 11 月 2 日低至 2,599 元，前後兩日均為 2,799 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-22",
    "note": "採同型號 momo 單機歷史紀錄，PChome 單機可查低點為 2,799 元。不計會員優惠、贈品、刷卡回饋與組合拆價。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-22",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Archer GE230\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Archer%20GE230%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Archer GE230\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Archer%20GE230%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Archer GE230\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Archer%20GE230%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Archer GE230\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Archer%20GE230%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Archer GE230\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Archer%20GE230%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Archer GE230\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Archer%20GE230%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Archer GE230\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22Archer%20GE230%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Archer GE230\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Archer%20GE230%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN5B-A900J20KK",
    "value": 4.9,
    "count": 96,
    "checkedAt": "2026-12-27"
  }
},
{
  "id": "wifi-linksys-ln1601-ah",
  "category": "wifi",
  "brand": "Linksys",
  "model": "LN1601-AH",
  "name": "Velop Micro 7 BE5000 雙頻 Mesh 路由器（香港單入版）",
  "rank": 63,
  "budget": "mid",
  "channel": "global",
  "price": {
    "currency": "HKD",
    "amount": 899,
    "converted": 3802,
    "basis": "retailer_current",
    "confidence": "2027-01-02 香港單入版缺貨，保留先前參考價；ExchangeRate-API 2027-01-01 匯率換算",
    "note": "香港 OB Store 的 LN1601-AH 單入版暫時缺貨。保留先前 HKD 899 參考價，未含國際運費及進口稅，購前確認變壓器電壓、插頭及台灣保固。",
    "retained": true
  },
  "installation": {
    "status": "not_stated",
    "note": "需自行接上數據機，使用瀏覽器設定。賣場未說明是否提供到府安裝。"
  },
  "image": "https://www.obstore.com.hk/cdn/shop/files/LN1601-AH_f4f1ec7d-d985-41d3-a8ef-342edf026e50.jpg?v=1772797196&width=1200",
  "buyUrl": "https://www.obstore.com.hk/products/linksys-velop-micro-7-mesh-be5000-wifi-7-system?variant=45167245066431",
  "buyLabel": "OB Store 香港（單入缺貨）",
  "specs": [
    "Wi-Fi 7 雙頻 BE5000，使用 2.4 GHz 與 5 GHz，支援 MLO 多重連接",
    "Mesh：支援 Linksys Cognitive Mesh，可作主路由器或子節點，單入包裝",
    "每台只有 1 個 2.5 Gbps 自動偵測 WAN／LAN 埠",
    "支援 WPA3，使用 LinksysNOW 網頁介面設定，無需安裝 App"
  ],
  "description": "想用瀏覽器直接設定網路，香港單入版可透過 LinksysNOW 操作。這台雙頻 Wi-Fi 7 節點只有一個 2.5G 埠，接上有線外網後就沒有空埠接桌機。",
  "descriptionSources": [
    "https://www.obstore.com.hk/products/linksys-velop-micro-7-mesh-be5000-wifi-7-system?variant=45167245066431"
  ],
  "pros": [
    "主機與子節點可使用同一款硬體，方便分次擴充",
    "可直接用瀏覽器設定，支援 2.5 Gbps 網際網路連線"
  ],
  "cons": [
    "沒有 6 GHz 頻段，無線回程與終端裝置共用雙頻頻寬",
    "香港售價未含國際運費及進口稅，台灣保固與跨境維修需另行確認"
  ],
  "bestFor": "以手機和筆電無線上網為主，想從單顆開始擴充 Wi-Fi 7 Mesh，且可自行處理香港採購及售後的人。",
  "recommendation": "若電視、NAS 或桌機需要直接接網路線，優先挑有獨立 LAN 埠的機種。已有 Velop 設備時，先確認支援 Cognitive Mesh 再添購。",
  "score": 79,
  "voltage": "原廠 USB-PD 變壓器輸入電壓 100–240V、50/60Hz，輸出 9V、3A。香港版需確認隨附可換式插頭是否適用台灣插座。",
  "warranty": "此賣場列 Tech Data Distribution (HK) Ltd. 提供香港一年保固，未確認台灣保固，送修可能需自行寄回香港。",
  "tags": [
    "Wi-Fi 7",
    "Cognitive Mesh",
    "雙頻",
    "單入",
    "海外參考"
  ],
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "not_found",
    "amount": null,
    "currency": "HKD",
    "converted": null,
    "sourceUrl": "",
    "sourceTitle": "",
    "evidenceSnippet": "",
    "sourceKind": "not_found",
    "confidence": "not_found",
    "checkedAt": "2026-12-24",
    "note": "香港 OB Store 的 899 港元為當日售價。香港格價網未能核實 LN1601-AH 單入行貨的歷次低點與日期，中田較低報價需要訂貨，未作史低。海外價格未含國際運費與進口稅，電壓、插頭及台灣保固請另行確認。"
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
        "query": "site:mobile01.com \"LN1601-AH\" (災情 OR 斷線 OR 問題 OR 故障)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22LN1601-AH%22%20(%E7%81%BD%E6%83%85%20OR%20%E6%96%B7%E7%B7%9A%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"LN1601-AH\" (災情 OR 斷線 OR 問題 OR 故障)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22LN1601-AH%22%20(%E7%81%BD%E6%83%85%20OR%20%E6%96%B7%E7%B7%9A%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"LN1601-AH\" (problem OR issue OR disconnect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22LN1601-AH%22%20(problem%20OR%20issue%20OR%20disconnect%20OR%20failure)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"LN1601-AH\" (災情 OR 斷線 OR 問題 OR 故障)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22LN1601-AH%22%20(%E7%81%BD%E6%83%85%20OR%20%E6%96%B7%E7%B7%9A%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C)"
      }
    ]
  }
},
{
  "id": "wifi-asus-4g-be58",
  "category": "wifi",
  "brand": "ASUS",
  "model": "4G-BE58",
  "name": "BE3600 雙頻 Wi-Fi 7 4G LTE 無線路由器（單入）",
  "rank": 64,
  "budget": "mid",
  "score": 83,
  "specs": [
    "單機 1 台，雙頻 Wi-Fi 7（2.4 GHz、5 GHz），BE3600",
    "Nano SIM，支援 4G LTE Cat.6，理論下載上限 300 Mbps",
    "1 個 2.5G WAN/LAN 埠、3 個 Gigabit 埠",
    "可用行動或有線網路上網，支援 ASUS AiMesh 及有線回程",
    "隨附電源供應器，輸出 DC 12V／2A"
  ],
  "description": "租屋處還沒裝固網，可插入 Nano SIM 用 4G LTE 上網，再以雙頻 Wi-Fi 7 分享給家人。日後接上有線寬頻，還能加購 AiMesh 節點。",
  "descriptionSources": [
    "https://www.asus.com/tw/networking-iot-servers/modem-routers/all-series/4g-be58/",
    "https://24h.pchome.com.tw/prod/DRAFJ5-A900K4ITI"
  ],
  "pros": [
    "同一台可搭配行動網路與有線寬頻",
    "可另配相容的 AiMesh 節點延伸至其他房間"
  ],
  "cons": [
    "行動連線只到 4G，無 5G 行動數據",
    "唯一的 2.5G 埠當作 WAN 後，其他有線埠最高為 1G"
  ],
  "bestFor": "暫時靠 4G 上網，又希望搬家後能沿用設備的租屋族。",
  "recommendation": "先在預定位置實測電信商的尖峰時段速度。若要串接兩三台，另購相容 AiMesh 節點，並優先規劃有線回程。",
  "tags": [
    "Wi-Fi 7",
    "AiMesh",
    "4G LTE",
    "Nano SIM"
  ],
  "voltage": "台灣官網列變壓器輸入 AC 110–240V／50–60Hz，輸出 DC 12V／2A。",
  "warranty": "華碩台灣官方商城標示本型號 3 年保固，須保留購買憑證。",
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "單機需自行插電、設定電信網路及配置 Mesh。未含 SIM 方案、到府設定或網路布線費用。"
  },
  "price": {
    "currency": "TWD",
    "amount": 6499,
    "converted": 6499,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome 4G-BE58 品號公開報價 NT$6,499。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DRAFJ5A900K4ITI/000001_1782462168.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DRAFJ5-A900K4ITI",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 4999,
    "currency": "TWD",
    "converted": 4999,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAFJ5-A900K4ITI",
    "sourceTitle": "Lowcast 比價趨勢｜PChome ASUS 4G-BE58（DRAFJ5-A900K4ITI）",
    "evidenceSnippet": "PChome DRAFJ5-A900K4ITI 同款 4G-BE58 於 2026 年的記錄顯示 9/22 起維持 $4,999。收錄 94 天無價差，查核時仍提供同價單件。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-26",
    "note": "僅採同一新品賣場的公開價格走勢，未另扣會員、點數、刷卡或贈品價值。查核日單件可下單價與曲線相符。未涵蓋所有通路及上市以來的完整期間。"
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
        "query": "site:mobile01.com \"4G-BE58\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%224G-BE58%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"4G-BE58\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%224G-BE58%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"4G-BE58\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%224G-BE58%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"4G-BE58\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%224G-BE58%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"4G-BE58\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%224G-BE58%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"4G-BE58\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%224G-BE58%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"4G-BE58\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%224G-BE58%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"4G-BE58\" ",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%224G-BE58%22%20"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DRAFJ5-A900K4ITI",
    "value": 4.8,
    "count": 12,
    "checkedAt": "2026-12-27"
  }
},
{
  "id": "wifi-tplink-deco-be65-5g",
  "category": "wifi",
  "brand": "TP-Link",
  "model": "Deco BE65-5G",
  "name": "BE9300 三頻 Wi-Fi 7 5G 行動網路 Mesh 路由器（單入）",
  "rank": 65,
  "budget": "premium",
  "score": 84,
  "specs": [
    "單機 1 台，三頻 Wi-Fi 7（2.4、5、6 GHz），BE9300",
    "Nano SIM，支援 5G 行動網路及 4G LTE，另有 2 個外接行動天線孔",
    "3 個 2.5G WAN/LAN 自動感應埠，同時僅 1 埠可用作 WAN",
    "支援 Deco Mesh、AI 漫遊及有線回程，可搭配其他相容 Deco 節點",
    "台灣下載頁所列 V1 變壓器輸出 DC 12V／3.3A"
  ],
  "description": "想把 5G 行動網路分享給全家，可插入 Nano SIM，透過三頻 Wi-Fi 7 供手機與筆電上網。單台有三個 2.5G 網路埠，另可串接其他 Deco。",
  "descriptionSources": ["https://www.tp-link.com/tw/home-networking/deco/deco-be65-5g/", "https://24h.pchome.com.tw/prod/DRAN5B-A900JS1SL"],
  "pros": [
    "可整合既有 Deco 網路",
    "支援 6 GHz 無線頻段，另有多個高速有線埠"
  ],
  "cons": [
    "單機售價高，額外節點和行動方案另計",
    "室內 5G 接收品質容易受擺放位置影響"
  ],
  "bestFor": "有穩定 5G 訊號、需整合多台 Deco 的住家或短期工作空間。",
  "recommendation": "已有 Deco 時可先買一台放在行動訊號穩定處，另以一至兩顆相容節點補足房間覆蓋。若僅使用固定寬頻，可先比較一般 BE65 套組價格。",
  "tags": [
    "Wi-Fi 7",
    "Deco Mesh",
    "5G 行動網路",
    "三頻"
  ],
  "voltage": "TP-Link 台灣下載頁所列 Deco BE65-5G（EU）V1 變壓器為 AC 100–240V／50–60Hz、1A，輸出 DC 12V／3.3A。通路未指定硬體版本，收貨時請核對銘牌與台灣插頭。",
  "warranty": "PChome 標示台灣 3 年保固、3 年換新，適用條件及配件保固依原廠規範。",
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "單機需自行插電、設定電信網路及配置 Mesh。未含 SIM 方案、到府設定或網路布線費用。"
  },
  "price": {
    "currency": "TWD",
    "amount": 16999,
    "converted": 16999,
    "basis": "retailer_current",
    "confidence": "2026-12-26 核對 PChome 同編號商品頁、單件價與庫存",
    "note": "PChome 台灣單機價，不含電信月租、SIM 卡、外接天線與額外節點。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DRAN5BA900JS1SL/000001_1793948551.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DRAN5B-A900JS1SL",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 14000,
    "currency": "TWD",
    "converted": 14000,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAN5B-A900JS1SL",
    "sourceTitle": "Lowcast 比價趨勢｜PChome TP-Link Deco BE65-5G（DRAN5B-A900JS1SL）",
    "evidenceSnippet": "PChome DRAN5B-A900JS1SL 同款 Deco BE65-5G 於 2026 年的記錄顯示 11/10～11/13 $14,000。11 月 14 日價格回復 NT$16,999，未混用一般 BE65 或兩入組。",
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
        "query": "site:mobile01.com \"Deco BE65-5G\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Deco%20BE65-5G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Deco BE65-5G\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Deco%20BE65-5G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Deco BE65-5G\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Deco%20BE65-5G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Deco BE65-5G\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Deco%20BE65-5G%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Deco BE65-5G\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Deco%20BE65-5G%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Deco BE65-5G\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Deco%20BE65-5G%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Deco BE65-5G\" 使用 問題",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22Deco%20BE65-5G%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Deco BE65-5G\" ",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Deco%20BE65-5G%22%20"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN5B-A900JS1SL",
    "value": 5,
    "count": 9,
    "checkedAt": "2026-12-26"
  }
},
{
  "id": "wifi-tplink-archer-nx505",
  "category": "wifi",
  "brand": "TP-Link",
  "model": "Archer NX505",
  "name": "AX3000 雙頻 Wi-Fi 6 行動網路路由器（5G／4G 單機）",
  "rank": 66,
  "budget": "premium",
  "score": 82,
  "specs": [
    "Wi-Fi 6 AX3000 雙頻，5 GHz 2,402 Mbps、2.4 GHz 574 Mbps",
    "Nano SIM，支援 5G、4G LTE，附兩個 TS-9 外接天線接口",
    "支援 EasyMesh，另購相容路由器或延伸器可擴充全屋覆蓋",
    "兩個 Gigabit LAN 與一個 Gigabit WAN／LAN，可用有線寬頻",
    "可用 Tether App 設定網路及家長監護",
    "尺寸：長 99 × 寬 99 × 高 190 mm"
  ],
  "description": "郊區工作室想先用行動網路上網，這台雙頻 Wi-Fi 6 路由器支援 5G 與 4G SIM 卡，並留有兩個 TS-9 接口，可另接相容天線。",
  "descriptionSources": ["https://www.tp-link.com/tw/home-networking/5g-4g-router/archer-nx505/", "https://24h.pchome.com.tw/prod/DRAN09-A900KS5C9"],
  "pros": [
    "有線寬頻和行動網路可搭配使用",
    "可沿用相容的 EasyMesh 節點"
  ],
  "cons": [
    "有線網路埠上限 1 Gbps",
    "實際下載速度取決於室內收訊、電信資費與基地台負載"
  ],
  "bestFor": "租屋處不便拉線，或家中工作需要行動網路備援的人。",
  "recommendation": "先在預定位置測試同電信業者的收訊。需要覆蓋兩三個房間時，可再加一至兩台相容 EasyMesh 節點，購買前確認韌體支援。",
  "tags": [
    "Wi-Fi 6",
    "EasyMesh",
    "5G 行動網路",
    "備援"
  ],
  "voltage": "原廠隨附變壓器，供給路由器主機 12V／2.5A。PChome 標示本商品 BSMI 許可字號 D38330。變壓器的交流輸入電壓與頻率請核對台灣版銘牌。",
  "warranty": "TP-Link 台灣授權通路一般主機保固 3 年，隨附電源供應器 3 個月，網路線等配件不列入保固。",
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "需自行接線、插入 SIM 卡及設定寬頻，通路未列到府設定費用。"
  },
  "price": {
    "currency": "TWD",
    "amount": 7999,
    "converted": 7999,
    "basis": "retailer_current",
    "confidence": "2026-12-27 核對 PChome 同編號商品頁、單件價與庫存",
    "note": "PChome 單台主機價，未含 SIM 卡、電信資費、外接天線及其他 Mesh 節點。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DRAN09A900KS5C9/000001_1796206539.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DRAN09-A900KS5C9",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 7999,
    "currency": "TWD",
    "converted": 7999,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAN09-A900KS5C9",
    "sourceTitle": "Lowcast 比價趨勢｜PChome DRAN09-A900KS5C9 TP-Link Archer NX505",
    "evidenceSnippet": "DRAN09-A900KS5C9 為 Archer NX505，2026 年 12 月 8 日至 25 日的 18 天記錄均維持 7,999 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-27",
    "note": "完整型號單機的短期可查低點，記錄內未曾降價，未涵蓋全部銷售期間。未折抵電信補貼或信用卡優惠。"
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
        "query": "site:mobile01.com \"Archer NX505\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Archer%20NX505%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Archer NX505\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Archer%20NX505%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Archer NX505\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Archer%20NX505%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Archer NX505\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Archer%20NX505%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Archer NX505\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Archer%20NX505%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Archer NX505\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Archer%20NX505%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Archer NX505\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22Archer%20NX505%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Archer NX505\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Archer%20NX505%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "wifi-tplink-archer-ge400",
  "category": "wifi",
  "brand": "TP-Link",
  "model": "Archer GE400",
  "name": "BE6500 雙頻 Wi-Fi 7 電競路由器（單機）",
  "rank": 67,
  "budget": "mid",
  "score": 83,
  "specs": [
    "Wi-Fi 7 BE6500 雙頻，5 GHz 5,765 Mbps、2.4 GHz 688 Mbps",
    "一個 2.5 Gbps WAN、一個 2.5 Gbps LAN 與三個 Gigabit LAN",
    "EasyMesh 相容，支援多重連接模式 MLO",
    "四核心處理器，遊戲專用連接埠與遊戲面板可管理優先權",
    "六支天線及一個 USB 3.0 埠，可分享儲存裝置"
  ],
  "description": "遊戲主機和家人追劇共用網路，可把主機接到遊戲專用埠，再用遊戲面板調整優先順序。雙頻 Wi-Fi 7 搭配 2.5G 內外網連線。",
  "descriptionSources": [
    "https://www.tp-link.com/tw/home-networking/wifi-router/archer-ge400/",
    "https://24h.pchome.com.tw/prod/DRAN09-A900J9F6M"
  ],
  "pros": [
    "雙頻 Wi-Fi 7 可搭配 EasyMesh 擴充",
    "有獨立 2.5G 寬頻入口和一個同速內網埠"
  ],
  "cons": [
    "沒有 6 GHz 頻段",
    "多台裝置同時需要 2.5G 有線連接時，得另配交換器"
  ],
  "bestFor": "希望替桌機或遊戲主機優先分配頻寬的雙頻網路使用者。",
  "recommendation": "若要串接兩三台 EasyMesh 裝置，先查各節點的韌體與回程支援。需要多個高速內網埠時，一併估算交換器成本。",
  "tags": [
    "Wi-Fi 7",
    "EasyMesh",
    "2.5G 有線",
    "遊戲優先"
  ],
  "voltage": "主機由外接變壓器供電，原廠規格為 DC 12V／2.5A。PChome 標示本商品 BSMI 許可字號 D38330。變壓器的交流輸入電壓與頻率請以台灣版銘牌為準。",
  "warranty": "TP-Link 台灣授權通路一般主機保固 3 年，隨附電源供應器 3 個月，網路線等配件不列入保固。",
  "channel": "tw",
  "releaseDate": "2025-09-24",
  "installation": {
    "status": "not_stated",
    "note": "需自行接上寬頻數據機及設定無線網路。通路未列到府布線或多節點設定費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 5999,
    "converted": 5999,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome Archer GE400 品號公開報價 NT$5,999。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DRAN09A900J9F6M/000001_1782098928.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DRAN09-A900J9F6M",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 3399,
    "currency": "TWD",
    "converted": 3399,
    "sourceUrl": "https://www.tp-link.com/tw/press/news/22064/",
    "sourceTitle": "TP-Link 台灣 2025 雙 11 線上優惠公告（Archer GE400）",
    "evidenceSnippet": "2025 年 11 月 5 日台灣原廠公告列 Archer GE400 雙頻 BE6500 於 11 月 12 日至 19 日線上單機特價 3,399 元，原價 4,399 元。",
    "sourceKind": "official_sale",
    "confidence": "high",
    "checkedAt": "2026-12-27",
    "note": "採原廠明列的限期網路促銷金額，並非建議售價。已確認目前可下單，無法另證低價日庫存。未扣會員折扣、點數、信用卡回饋或贈品價值。"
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
        "query": "site:mobile01.com \"Archer GE400\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Archer%20GE400%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Archer GE400\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Archer%20GE400%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Archer GE400\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Archer%20GE400%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Archer GE400\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Archer%20GE400%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Archer GE400\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Archer%20GE400%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Archer GE400\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Archer%20GE400%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Archer GE400\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22Archer%20GE400%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Archer GE400\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Archer%20GE400%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN09-A900J9F6M",
    "checkedAt": "2026-12-27",
    "value": 5,
    "count": 23
  }
},
{
  "id": "wifi-dlink-g572",
  "category": "wifi",
  "brand": "D-Link",
  "model": "G572",
  "name": "5G NR BE7200 雙頻 Wi-Fi 7 行動網路路由器（單機）",
  "rank": 68,
  "budget": "premium",
  "score": 82,
  "specs": [
    "Wi-Fi 7 雙頻，5 GHz 最高 5,764 Mbps、2.4 GHz 最高 1,376 Mbps",
    "支援 5G NR SA／NSA 與 4G LTE，兩個 TS-9 外接天線孔",
    "一個 2.5G WAN、四個 LAN，支援固網及行動網路自動備援",
    "支援指定機種的 D-Link Wi-Fi Mesh，台灣官網列 C36 相容",
    "Web 與 D-Link Falcon App 管理，支援訪客網路、家長監護",
    "全球版型錄列尺寸 137 × 146 × 205 mm，重量 660 g"
  ],
  "description": "小店希望有線寬頻中斷時能自動切換到行動網路，可搭配 5G 或 4G 門號作為備援。室內主機提供雙頻 Wi-Fi 7，另能設定訪客網路。",
  "descriptionSources": ["https://www.dlink.com/tw/zh/products/g572-5g-nr-be7200-wi-fi-7-router", "https://24h.pchome.com.tw/prod/DRAFIP-A900KA5X2"],
  "pros": [
    "可在有線與行動網路間自動切換",
    "四個有線內網埠，支援指定 Mesh 機種"
  ],
  "cons": [
    "室內 5G 速度會受基地台負載及資費影響",
    "台灣產品頁列四個 2.5G LAN，全球 A1 型錄則列四個 Gigabit LAN，購前需核對出貨版本"
  ],
  "bestFor": "有備援需求的居家辦公室，或無法申裝固定寬頻的租屋處。",
  "recommendation": "先用同一電信業者測試室內訊號。規劃兩三台 Mesh 時，確認各節點型號、韌體及回程方式。需要 2.5G 內網時，請向通路確認台灣版 LAN 實際速率。",
  "voltage": "原廠 A1 型錄列變壓器 12V／4A，交流輸入範圍未列。請用隨附電源並核對銘牌支援台灣 110V／60Hz。",
  "warranty": "D-Link 台灣服務產品公告將 G572 列入 5G NR 行動網路路由器，保固 3 年。",
  "tags": [
    "Wi-Fi 7",
    "5G NR",
    "D-Link Wi-Fi Mesh",
    "網路備援"
  ],
  "channel": "tw",
  "releaseDate": "2026-07-28",
  "installation": {
    "status": "not_stated",
    "note": "插卡、接線與網路設定需自行安排，通路未列到府安裝或布線費。"
  },
  "price": {
    "currency": "TWD",
    "amount": 16999,
    "converted": 16999,
    "basis": "retailer_current",
    "confidence": "2026-12-28 核對 PChome 同編號商品頁、單件價與庫存",
    "note": "PChome 台灣單機公開價，未含電信月租、外接天線與 Mesh 擴充設備。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DRAFIPA900KA5X2/000001_1785382421.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DRAFIP-A900KA5X2",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 13111,
    "currency": "TWD",
    "converted": 13111,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAFIP-A900KA5X2",
    "sourceTitle": "Lowcast 比價趨勢｜PChome DRAFIP-A900KA5X2 G572",
    "evidenceSnippet": "DRAFIP-A900KA5X2 對應 G572。92 天紀錄中，2026 年 11 月 11 日從 16,999 元降至 13,111 元，翌日回到 16,999 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-28",
    "note": "取 5G NR BE7200 單機在雙 11 當日的公開報價。低價日庫存未另確認，未扣個人折價券、刷卡回饋、點數或贈品價值。"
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
        "query": "site:mobile01.com \"G572\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22G572%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"G572\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22G572%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"G572\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22G572%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"G572\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22G572%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"G572\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22G572%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"G572\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22G572%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"G572\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22G572%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"G572\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22G572%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "wifi-tplink-deco-be25-outdoor",
  "category": "wifi",
  "brand": "TP-Link",
  "model": "Deco BE25-Outdoor",
  "name": "BE5000 雙頻 Wi-Fi 7 戶外 Mesh 路由器（單入）",
  "rank": 69,
  "budget": "mid",
  "score": 83,
  "specs": [
    "Wi-Fi 7 雙頻，5 GHz 最高 4,324 Mbps、2.4 GHz 最高 688 Mbps",
    "Deco Mesh，支援 MLO 與有線、無線組合回程",
    "兩個 2.5 Gbps 自動偵測 WAN／LAN 埠，支援 PoE 受電",
    "IP65 防塵防水外殼，可壁掛、柱裝或置於桌面",
    "支援 Deco App 管理，內含網路線及壁掛、柱裝配件"
  ],
  "description": "想把家裡的 Deco 網路延伸到庭院，可將這台 IP65 戶外節點固定在牆面或柱子上。若已拉好網路線，可搭配相容的 PoE 設備供電。",
  "descriptionSources": ["https://www.tp-link.com/tw/home-networking/deco/deco-be25-outdoor/", "https://24h.pchome.com.tw/prod/DRAN43-A900J0FZ4"],
  "pros": [
    "室內外皆可用，支援兩種供電方式",
    "兩個 2.5G 網路埠，有線回程選擇較多"
  ],
  "cons": [
    "此報價只有一台，沒有附其他房間的節點",
    "戶外還要規劃防水接線及固定位置，採 PoE 需另備相容供電設備"
  ],
  "bestFor": "已經使用 Deco，想把無線訊號延伸到庭院、陽台或露台的人。",
  "recommendation": "要串接兩三台時，可將這台配置在戶外，室內採用其他相容的 Deco 節點。若牆體遮蔽嚴重，先評估有線回程與施工費用。",
  "voltage": "台灣官規列 IEEE 802.3at PoE 或 AC 100–240V／50–60Hz、0.5A。",
  "warranty": "TP-Link 台灣公司貨主機保固 3 年，隨附電源供應器 3 個月，網路線等配件不提供保固。",
  "tags": [
    "Wi-Fi 7",
    "Deco Mesh",
    "IP65",
    "PoE 受電"
  ],
  "channel": "tw",
  "releaseDate": "找不到",
  "installation": {
    "status": "not_stated",
    "note": "通路未列到府安裝，壁掛、柱裝、戶外布線及防水施工需另行估價。"
  },
  "price": {
    "currency": "TWD",
    "amount": 3999,
    "converted": 3999,
    "basis": "retailer_current",
    "confidence": "2026-12-28 核對 PChome 同編號商品頁、單件價與庫存",
    "note": "PChome 戶外版單入報價，未含 PoE 交換器、追加節點與施工費。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DRAN43A900J0FZ4/000001_1770953146.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DRAN43-A900J0FZ4",
  "buyLabel": "PChome 24h",
  "historicalLow": {
    "status": "found",
    "amount": 3799,
    "currency": "TWD",
    "converted": 3799,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DRAN43-A900J0FZ4",
    "sourceTitle": "Lowcast 比價趨勢｜PChome DRAN43-A900J0FZ4 Deco BE25-Outdoor",
    "evidenceSnippet": "DRAN43-A900J0FZ4 對應 Deco BE25-Outdoor。96 天追價紀錄顯示 2026 年 11 月 4 日單入降至 3,799 元，11 月 5 日回升為 3,999 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-28",
    "note": "採同編號戶外版單機走勢，不混用室內版或多入組拆算價格。低價日庫存未另確認，未扣個人折價券、刷卡回饋、點數或贈品價值。"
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
        "query": "site:mobile01.com \"Deco BE25-Outdoor\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Deco%20BE25-Outdoor%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Deco BE25-Outdoor\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Deco%20BE25-Outdoor%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Deco BE25-Outdoor\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Deco%20BE25-Outdoor%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Deco BE25-Outdoor\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Deco%20BE25-Outdoor%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Deco BE25-Outdoor\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Deco%20BE25-Outdoor%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Deco BE25-Outdoor\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Deco%20BE25-Outdoor%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Deco BE25-Outdoor\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22Deco%20BE25-Outdoor%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Deco BE25-Outdoor\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Deco%20BE25-Outdoor%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DRAN43-A900J0FZ4",
    "checkedAt": "2026-12-28",
    "value": 5,
    "count": 6
  }
}
]);
})();
