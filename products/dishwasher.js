(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("dishwasher", [
  {
    "id": "dishwasher-panasonic-np-k1ywhr2tw",
    "rank": 1,
    "topPick": true,
    "brand": "Panasonic",
    "model": "NP-K1YWHR2TW",
    "name": "Panasonic NP-K1YWHR2TW",
    "image": "https://cs-a.ecimg.tw/items/DMBR1PA900I386D/000001_1738721735.jpg",
    "price": {
      "currency": "TWD",
      "amount": 19900,
      "converted": 19900,
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "note": "2026-12-12 重新核對原購買頁同Panasonic NP-K1YWHR2TW／既有規格版本，主區公開TWD 19,900與主要購買入口可用。未扣個人券、點數、信用卡回饋或套組折算。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "Panasonic 台灣官方商城",
    "buyUrl": "https://pstw.panasonic.com.tw/Shop/Product/Detail/LCF62QQ5R9LMV776ZM97",
    "specs": [
      "洗碗機：Panasonic NP-K1YWHR2TW，6人份桌上型；官方服務站另行聯繫免費安裝",
      "尺寸：寬 55 x 深 34.4 x 高 59.8 cm",
      "容量/安裝型式依商品頁標示",
      "Panasonic 台灣官方商城公開CLUB會員優惠價；需免費加入會員",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "本類 Top Pick：Panasonic NP-K1YWHR2TW 價格、台灣售後與 6 人份容量最均衡，適合多數小家庭或雙人家庭。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "Panasonic 台灣官方售後；保固期限與免費安裝範圍以下單時原廠條款為準",
    "score": 94,
    "budget": "value",
    "tags": [
      "6人份",
      "台灣售後",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 17200,
      "currency": "TWD",
      "converted": 17200,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBR1P-A900I386D",
      "sourceTitle": "PChome 24h 購物：【Panasonic 國際牌】全省安裝 6人份桌上型洗碗機(NP-K1YWHR2TW)",
      "evidenceSnippet": "PChome 24h 購物於 2026-09-12 顯示同型號可信新品公開價 NT$17,200，低於既有史低 NT$17,800。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-09-12",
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
          "query": "site:reddit.com \"Panasonic NP-K1YWHR2TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20NP-K1YWHR2TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic NP-K1YWHR2TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20NP-K1YWHR2TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic NP-K1YWHR2TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20NP-K1YWHR2TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic NP-K1YWHR2TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20NP-K1YWHR2TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic NP-K1YWHR2TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20NP-K1YWHR2TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "官方訂購說明明示物流只配送，服務站將在訂單成立後3–5個工作天內聯繫免費安裝；不代表送貨當天完成安裝，額外管材與特殊施工的適用範圍下單前向原廠確認。"
    }
  },
  {
    "id": "dishwasher-teco-xyfyw-5001cbw",
    "rank": 2,
    "topPick": false,
    "brand": "TECO",
    "model": "XYFYW-5001CBW",
    "name": "TECO XYFYW-5001CBW",
    "image": "https://cs-a.ecimg.tw/items/DMBR0PA900IX8N8/000001_1770277214.jpg",
    "price": {
      "currency": "TWD",
      "amount": 6711,
      "converted": 6711,
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-12 原商品配送主區明示預購；配送資訊；大材積；PChome 倉庫出貨，本商品不受24h到貨限制；說明；預購；接單後陸續安排出貨，最晚出貨日為 2026/12/24；可宅配到府，滿 $490 起免運；。保留先前參考價，不作為可購現價或史低。 本卡TWD 6711保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "channel": "tw",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR0P-A900IX8N8",
    "specs": [
      "洗碗機：【TECO東元】3D全方位洗烘一體全自動洗碗機(XYFYW-5001CBW)",
      "尺寸：寬 42.8 x 深 42.5 x 高 45.8 cm",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 2 推薦：TECO XYFYW-5001CBW 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 93,
    "budget": "value",
    "tags": [
      "免安裝",
      "入門",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6711,
      "currency": "TWD",
      "converted": 6711,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBR0P-A900IX8N8",
      "sourceTitle": "PChome 24h 購物：【TECO東元】3D全方位洗烘一體全自動洗碗機(XYFYW-5001CBW)",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-12 顯示同型號可信新品公開價 NT$6,711，低於既有史低 NT$6,911。",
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
          "query": "site:reddit.com \"TECO XYFYW-5001CBW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TECO%20XYFYW-5001CBW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TECO XYFYW-5001CBW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TECO%20XYFYW-5001CBW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TECO XYFYW-5001CBW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TECO%20XYFYW-5001CBW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TECO XYFYW-5001CBW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TECO%20XYFYW-5001CBW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TECO XYFYW-5001CBW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TECO%20XYFYW-5001CBW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-toshiba-dws-34btw",
    "rank": 3,
    "topPick": false,
    "brand": "Toshiba",
    "model": "DWS-34BTW",
    "name": "Toshiba DWS-34BTW",
    "image": "https://cs-a.ecimg.tw/items/DMBR241900I024G/000001_1737106327.jpg",
    "price": {
      "currency": "TWD",
      "amount": 10900,
      "converted": 10900,
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-12 原刊登已無同一SKU主商品可購區；頁面其他商品與促銷不採用，保留先前參考價。 本卡TWD 10900保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "channel": "tw",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR0P-A900I01YW",
    "specs": [
      "洗碗機：日本東芝TOSHIBA 4人份智慧WiFi洗烘存洗碗機 DWS-34BTW",
      "尺寸：寬 42 x 深 44 x 高 47 cm",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 3 推薦：Toshiba DWS-34BTW 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 92,
    "budget": "value",
    "tags": [
      "4人份",
      "Wi-Fi",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5999,
      "currency": "TWD",
      "converted": 5999,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1234248327&cgp=10900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：TOSHIBA 東芝 日本 4人份智慧WiFi洗烘存洗碗機 DWS-34BTW 免安裝｜租屋族必備",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / TOSHIBA 東芝 日本 4人份智慧WiFi洗烘存洗碗機 DWS-34BTW 免安裝｜租屋族必備」最低價為 NT$5,999，最低點日期 2026-06-26。",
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
          "query": "site:reddit.com \"Toshiba DWS-34BTW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Toshiba%20DWS-34BTW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Toshiba DWS-34BTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Toshiba%20DWS-34BTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Toshiba DWS-34BTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Toshiba%20DWS-34BTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Toshiba DWS-34BTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Toshiba%20DWS-34BTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Toshiba DWS-34BTW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Toshiba%20DWS-34BTW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-toshiba-dw-05t1-tw",
    "rank": 4,
    "topPick": false,
    "brand": "Toshiba",
    "model": "DW-05T1-TW",
    "name": "Toshiba DW-05T1-TW",
    "image": "https://cs-a.ecimg.tw/items/DCBE34A900HUR37/000001_1779329303.jpg",
    "price": {
      "currency": "TWD",
      "amount": 15111,
      "converted": 15111,
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-12 原刊登已無同一SKU主商品可購區；頁面其他商品與促銷不採用，保留先前參考價。 本卡TWD 15111保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "channel": "tw",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBE34-A900HUR37",
    "specs": [
      "洗碗機：TOSHIBA東芝 DW-05T1-TW 6人份免安裝全自動洗碗機",
      "尺寸：寬 55 x 深 34.5 x 高 50 cm",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 4 推薦：Toshiba DW-05T1-TW 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 91,
    "budget": "value",
    "tags": [
      "6人份",
      "免安裝",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 14900,
      "currency": "TWD",
      "converted": 14900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1273754196&cgp=15900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【TOSHIBA 東芝】6人份免安裝全自動洗碗機 都洗霸XL DW-05T1-TW",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【TOSHIBA 東芝】6人份免安裝全自動洗碗機 都洗霸XL DW-05T1-TW」最低價為 NT$14,900，最低點日期 2026-04-30。",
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
          "query": "site:reddit.com \"Toshiba DW-05T1-TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Toshiba%20DW-05T1-TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Toshiba DW-05T1-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Toshiba%20DW-05T1-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Toshiba DW-05T1-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Toshiba%20DW-05T1-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Toshiba DW-05T1-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Toshiba%20DW-05T1-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Toshiba DW-05T1-TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Toshiba%20DW-05T1-TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-bosch-sms2iti06x",
    "rank": 5,
    "topPick": false,
    "brand": "Bosch",
    "model": "SMS2ITI06X",
    "name": "Bosch SMS2ITI06X",
    "image": "https://cs-a.ecimg.tw/items/DMBR0NA900IH50L/000001_1782870878.jpg",
    "price": {
      "currency": "TWD",
      "amount": 30900,
      "converted": 30900,
      "confidence": "2026-10-29 原商品頁人工覆核同型號、同版本公開價與銷售狀態；優惠條件見註記。",
      "basis": "retailer_current",
      "note": "2026-11-04 PChome選定原SKU DMBR0N-A900IH50L-000本輪晚段重新請求，原主頁與exactID API一致公開價30900元、Qty=9，早段折扣已不重現；未扣券/點數/信用卡。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR0N-A900IH50L",
    "specs": [
      "洗碗機：【BOSCH 博世】12人份 獨立式洗碗機(SMS2ITI06X)",
      "尺寸：寬 60 x 深 60 x 高 84.5 cm",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 5 推薦：Bosch SMS2ITI06X 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 90,
    "budget": "mid",
    "tags": [
      "12人份",
      "獨立式",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 30900,
      "currency": "TWD",
      "converted": 30900,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBR0N-A900IH50L",
      "sourceTitle": "Lowcast 比價趨勢：PChome BOSCH 博世 12人份 獨立式洗碗機(SMS2ITI06X)",
      "evidenceSnippet": "Lowcast 同刊登 DMBR0N-A900IH50L 逐日價格於 2026-11-14 收在 NT$30,900。同日 PChome 同 SKU 原商品公開價格相同，API Qty 9。",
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
          "query": "site:reddit.com \"Bosch SMS2ITI06X\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Bosch%20SMS2ITI06X%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Bosch SMS2ITI06X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Bosch%20SMS2ITI06X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Bosch SMS2ITI06X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Bosch%20SMS2ITI06X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Bosch SMS2ITI06X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Bosch%20SMS2ITI06X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Bosch SMS2ITI06X\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Bosch%20SMS2ITI06X%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-electrolux-eff3360vwb",
    "rank": 6,
    "topPick": false,
    "brand": "Electrolux",
    "model": "EFF3360VWB",
    "name": "Electrolux EFF3360VWB",
    "image": "https://cs-a.ecimg.tw/items/DMBR35A900JVAOT/000001_1782872320.jpg",
    "price": {
      "currency": "TWD",
      "amount": 28888,
      "converted": 28888,
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-12 原商品配送主區明示預購；配送資訊；廠商出貨；本商品不受24h到貨限制；預購；預計出貨日 2026/12/14 - 2026/12/16；可宅配到府；。保留先前參考價，不作為可購現價或史低。 本卡TWD 28888保留為先前參考價，實際金額、選定版本與交期請向原通路確認。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR35-A900JVAOT",
    "specs": [
      "洗碗機：Electrolux 伊萊克斯 60cm 13人份 300系列自動開門獨立式洗碗機(EFF3360VWB)",
      "尺寸：寬 59.8 x 深 59.8 x 高 85 cm",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 6 推薦：Electrolux EFF3360VWB 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 89,
    "budget": "mid",
    "tags": [
      "13人份",
      "60cm",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 27733,
      "currency": "TWD",
      "converted": 27733,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBR35-A900JVAOT",
      "sourceTitle": "Electrolux EFF3360VWB 原商品頁",
      "evidenceSnippet": "2026-11-21 07:35（台灣）原商品頁 EFF3360VWB 直接顯示公開折扣價NT$27,733，單件可加入購物車／立即購買，非預購；同SKU API Qty19且Price.Low=27733。08:02重查主價及API均已回NT$29,900，較早實際公開價保留為過往紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-21",
      "note": "採本日較早原商品主區與同SKU API存檔，不含個人券、回饋、點數或贈品。此折扣已於查核期間結束，現價以價格欄為準；未推定其他日期或其他通路價格。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Electrolux EFF3360VWB\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Electrolux%20EFF3360VWB%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Electrolux EFF3360VWB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Electrolux%20EFF3360VWB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Electrolux EFF3360VWB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Electrolux%20EFF3360VWB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Electrolux EFF3360VWB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Electrolux%20EFF3360VWB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Electrolux EFF3360VWB\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Electrolux%20EFF3360VWB%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-lg-dfb533fw",
    "rank": 7,
    "topPick": false,
    "brand": "LG",
    "model": "DFB533FW",
    "name": "LG DFB533FW",
    "image": "https://cs-a.ecimg.tw/items/DMBR0OA900IFXRC/000001_1780551938.jpg",
    "price": {
      "currency": "TWD",
      "amount": 29400,
      "converted": 29400,
      "confidence": "2026-12-04 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-04 PChome 同DFB533FW公開價NT$29,400，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-31T23:59:59+08:00。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR0O-A900IFXRC",
    "specs": [
      "洗碗機：LG 樂金 QuadWash™ Steam 四方洗蒸氣超潔凈洗碗機 雲朵白 DFB533FW",
      "尺寸：寬 60 x 深 60 x 高 85 cm",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 7 推薦：LG DFB533FW 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "110V／60Hz（LG 台灣 DFB533FW 規格）；安裝前確認插座、專用迴路、進排水與櫃體尺寸。",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 88,
    "budget": "mid",
    "tags": [
      "QuadWash",
      "Steam",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 26984,
      "currency": "TWD",
      "converted": 26984,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBR0O-A900IFXRC",
      "sourceTitle": "PChome 24h 購物：LG 樂金 QuadWash™ Steam 四方洗蒸氣超潔凈洗碗機 雲朵白 DFB533FW",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-03 顯示同型號可信新品公開價 NT$26,984，低於既有史低 NT$28,255。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-03",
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
          "query": "site:reddit.com \"LG DFB533FW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20DFB533FW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG DFB533FW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20DFB533FW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG DFB533FW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20DFB533FW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG DFB533FW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20DFB533FW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG DFB533FW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20DFB533FW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-whirlpool-wdfs2r4pwetw",
    "rank": 8,
    "topPick": false,
    "brand": "Whirlpool",
    "model": "WDFS2R4PWETW",
    "name": "Whirlpool WDFS2R4PWETW",
    "image": "https://cs-a.ecimg.tw/items/DMBR0NA900IIOZ6/000001_1776157892.jpg",
    "price": {
      "currency": "TWD",
      "amount": 27900,
      "converted": 27900,
      "confidence": "PChome 2026-07-11 API 查核價"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR24-A900JQ4N2",
    "specs": [
      "洗碗機：Whirlpool 惠而浦 14人份自動開門獨立式洗碗機 WDFS2R4PWETW",
      "尺寸：寬 60 x 深 60 x 高 80.5 cm",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 8 推薦：Whirlpool WDFS2R4PWETW 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 87,
    "budget": "mid",
    "tags": [
      "14人份",
      "獨立式",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 27618,
      "currency": "TWD",
      "converted": 27618,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1250839114&cgp=27900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Whirlpool 惠而浦】14人份 自動開門獨立式洗碗機(WDFS2R4PWETW)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Whirlpool 惠而浦】14人份 自動開門獨立式洗碗機(WDFS2R4PWETW)」最低價為 NT$27,618，最低點日期 2026-06-16。",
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
          "query": "site:reddit.com \"Whirlpool WDFS2R4PWETW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Whirlpool%20WDFS2R4PWETW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Whirlpool WDFS2R4PWETW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Whirlpool%20WDFS2R4PWETW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Whirlpool WDFS2R4PWETW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Whirlpool%20WDFS2R4PWETW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Whirlpool WDFS2R4PWETW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Whirlpool%20WDFS2R4PWETW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Whirlpool WDFS2R4PWETW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Whirlpool%20WDFS2R4PWETW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-haier-h500",
    "rank": 9,
    "topPick": false,
    "brand": "Haier",
    "model": "H500",
    "name": "Haier H500",
    "image": "https://cs-a.ecimg.tw/items/DMBR25A900IUNDB/000001_1747970581.jpg",
    "price": {
      "currency": "TWD",
      "amount": 24320,
      "converted": 24320,
      "confidence": "2026-12-10 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-10 PChome 同H500公開價NT$24,320，未另扣個人券、點數與信用卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR25-A900IUNDB",
    "specs": [
      "洗碗機：Haier 海爾 16人份 自動開門 AI變頻獨嵌兩用洗碗機H500(HDWE16-48SC5SA 不含安裝)",
      "尺寸：寬 59.8 x 深 60 x 高 85 cm",
      "容量：16 人份；獨立／嵌入兩用",
      "電壓：230V；商品不含安裝",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "230V 機種需由專業人員確認專用迴路，安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 9 推薦：Haier H500 在價格、評價、品牌通路與售後取得性之間表現均衡；但它是 230V 且商品不含安裝，應先確認專用迴路與安裝費。",
    "voltage": "230V；需確認專用迴路、進排水與櫃體尺寸，商品不含安裝",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 86,
    "budget": "mid",
    "tags": [
      "16人份",
      "獨立式",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 20480,
      "currency": "TWD",
      "converted": 20480,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBR25-A900IUNDB",
      "sourceTitle": "Haier H500 原商品頁",
      "evidenceSnippet": "2026-11-27 PChome DMBR25-A900IUNDB 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 1；採公開價 NT$20,480。 公開活動至 2026-12-31T23:59:59+08:00。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-27",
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
          "query": "site:reddit.com \"Haier H500\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20H500%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier H500\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20H500%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier H500\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20H500%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier H500\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20H500%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier H500\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20H500%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-sakura-e-7682",
    "rank": 10,
    "topPick": false,
    "brand": "SAKURA",
    "model": "E-7682",
    "name": "SAKURA E-7682",
    "image": "https://cs-a.ecimg.tw/items/DMBR0YA900FMAWF/000001_1692315551.jpg",
    "price": {
      "currency": "TWD",
      "amount": 23310,
      "converted": 23310,
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-11 PChome 同E-7682公開價NT$23,310，未另扣個人券、點數與信用卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR0Y-A900FMAWF",
    "specs": [
      "洗碗機：櫻花 半嵌入式洗碗機(標準安裝)(不含門板及踢腳板)【E-7682】",
      "尺寸：寬 59.8 x 深 57 x 高 81.5 cm",
      "不含門板及踢腳板半嵌入式E7682洗碗機(標準安裝)【E-7682】",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣",
      "官方當代API與既有PDF電壓分別列120V與110V，尚未確認版本差異，需原廠核實出貨銘牌。"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 10 推薦：SAKURA E-7682 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "官方資料有版本差異：2026-11-04台灣當代產品API列120V／60Hz，既有官方PDF列110V／60Hz；下單前須向原廠核對實際出貨版與銘牌、專用迴路及接地。",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 85,
    "budget": "mid",
    "tags": [
      "半嵌入式",
      "台灣售後",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 20574,
      "currency": "TWD",
      "converted": 20574,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1140501907&cgp=23310",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【SAKURA 櫻花】半嵌式洗碗機不含門板及踢腳板E7682(E-7682)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【SAKURA 櫻花】半嵌式洗碗機不含門板及踢腳板E7682(E-7682)」最低價為 NT$20,574，最低點日期 2023-12-13。",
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
          "query": "site:reddit.com \"SAKURA E-7682\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20E-7682%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA E-7682\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20E-7682%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA E-7682\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20E-7682%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA E-7682\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20E-7682%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA E-7682\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20E-7682%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-bosch-sju4ekw00w",
    "rank": 11,
    "topPick": false,
    "brand": "Bosch",
    "model": "SJU4EKW00W",
    "name": "Bosch SJU4EKW00W",
    "image": "https://cs-a.ecimg.tw/items/DMBR2HA900K4KMO/000001_1782874928.jpg",
    "price": {
      "currency": "TWD",
      "amount": 34900,
      "converted": 34900,
      "confidence": "2026-12-03 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-03 PChome 同SJU4EKW00W公開價NT$34,900，未另扣個人券、點數與信用卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "PChome 24h｜同型號新品",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR2H-A900K4KMO",
    "specs": [
      "洗碗機：【BOSCH 博世】15人份 自動開門嵌櫃式洗碗機(SJU4EKW00W)",
      "尺寸：寬 59.8 x 深 57.3 x 高 77.5 cm",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 11 推薦：Bosch SJU4EKW00W 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 84,
    "budget": "mid",
    "tags": [
      "15人份",
      "嵌櫃式",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 32199,
      "currency": "TWD",
      "converted": 32199,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBR2H-A900K4KMO",
      "sourceTitle": "PChome 24h 購物：【BOSCH 博世】15人份 自動開門嵌櫃式洗碗機(SJU4EKW00W)",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-04 顯示同型號可信新品公開價 NT$32,199，低於既有史低 NT$34,900。",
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
          "query": "site:reddit.com \"Bosch SJU4EKW00W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Bosch%20SJU4EKW00W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Bosch SJU4EKW00W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Bosch%20SJU4EKW00W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Bosch SJU4EKW00W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Bosch%20SJU4EKW00W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Bosch SJU4EKW00W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Bosch%20SJU4EKW00W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Bosch SJU4EKW00W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Bosch%20SJU4EKW00W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-fisher-paykel-dd60shi9",
    "rank": 12,
    "topPick": false,
    "brand": "Fisher & Paykel",
    "model": "DD60SHI9",
    "name": "Fisher & Paykel DD60SHI9",
    "image": "https://cs-a.ecimg.tw/items/DPAL7PA900G5M47/000001_1783049805.jpg",
    "price": {
      "currency": "TWD",
      "amount": 37525,
      "converted": 37525,
      "confidence": "2026-11-25 核對原商品主區及同一商品公開價和供貨條件",
      "basis": "retailer_current",
      "note": "2026-11-25 PChome 同DD60SHI9公開價NT$37,525，未另扣個人券、點數與信用卡回饋。公開活動至2027-02-21T23:59:59+08:00。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAL7P-A900G5M47",
    "specs": [
      "洗碗機：Fisher＆Paykel 菲雪品克 DD60SHI9 單層設計師款抽屜式洗碗機 (7人份)",
      "尺寸：寬 59.9 x 深 55.3 x 高 41 cm",
      "~~原廠直營，送標準安裝，送好禮~~【Fisher＆Paykel 菲雪品克】7人份《抽屜式-單層》設計師款洗碗機DD60SHI9",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 12 推薦：Fisher & Paykel DD60SHI9 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 83,
    "budget": "mid",
    "tags": [
      "抽屜式",
      "7人份",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Fisher & Paykel DD60SHI9: 樂天市場 - 得意專業家電音響 得意專業家電音響 【領券折200】【得意】Fisher & Paykel 菲雪品克 DD60SHI9 單層 設計師款 嵌門板 抽屜式 洗碗機(7人份) 型號/規格不相符；LBJ Fisher & Paykel DD60SHI9: 樂天市場 - 新竹簡單生活館 新竹簡單生活館 【Fisher&Paykel 菲雪品克】單抽屜不含門板洗碗機 DD60SHI9 電洽0968-894194 型號/規格不相符；LBJ Fisher & Paykel DD60SHI9: 蝦皮商城 - 新竹簡單生活館 【菲雪品克】單層設計師款抽屜式洗碗機 DD60SHI9 (無門片/110V) Fisher&Paykel 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Fisher & Paykel DD60SHI9\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Fisher%20%26%20Paykel%20DD60SHI9%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Fisher & Paykel DD60SHI9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Fisher%20%26%20Paykel%20DD60SHI9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Fisher & Paykel DD60SHI9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Fisher%20%26%20Paykel%20DD60SHI9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Fisher & Paykel DD60SHI9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Fisher%20%26%20Paykel%20DD60SHI9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Fisher & Paykel DD60SHI9\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Fisher%20%26%20Paykel%20DD60SHI9%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-lg-dfb335hs",
    "rank": 13,
    "topPick": false,
    "brand": "LG",
    "model": "DFB335HS",
    "name": "LG DFB335HS",
    "image": "https://img.pchome.com.tw/cs/items/DMBR14A900G0F7J/000001_1779679396.jpg",
    "price": {
      "currency": "TWD",
      "amount": 47900,
      "converted": 47900,
      "confidence": "2026-11-26 核對原商品主區及同一商品公開價和供貨條件",
      "note": "2026-11-26 PChome 同DFB335HS公開價NT$47,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome 24h購物（可下單）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR14-A900G0F7J",
    "specs": [
      "洗碗機：LG樂金 DFB335HS【QuadWash™ Steam四方洗蒸氣洗碗機】消光銀/自動開門烘乾/觸控面板",
      "尺寸：寬 60 x 深 60 x 高 85 cm",
      "LG 樂金 DFB335HS【四方洗蒸氣洗碗機】消光銀/上觸控面板/自動開門烘乾",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 13 推薦：LG DFB335HS 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 82,
    "budget": "premium",
    "tags": [
      "14人份",
      "Steam",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 45505,
      "currency": "TWD",
      "converted": 45505,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBR14-A900G0F7J",
      "sourceTitle": "Lowcast 比價趨勢：PChome DFB335HS",
      "evidenceSnippet": "Lowcast 原頁列 DFB335HS 且原商品連結為 PChome DMBR14-A900G0F7J，逐日價格於 2026-11-12 至 2026-11-13 顯示 NT$45,505。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-14",
      "note": "採同型與同 PChome SKU 的日期價格紀錄。個人折價券、信用卡回饋及點數未納入。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG DFB335HS\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20DFB335HS%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG DFB335HS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20DFB335HS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG DFB335HS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20DFB335HS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG DFB335HS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20DFB335HS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG DFB335HS\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20DFB335HS%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "PChome 原頁主商品未載基本安裝範圍，購前須確認到府安裝與加價。"
    }
  },
  {
    "id": "dishwasher-asko-dbi544id-w-tw",
    "rank": 14,
    "topPick": false,
    "brand": "ASKO",
    "model": "DBI544ID.W.TW",
    "name": "ASKO DBI544ID.W.TW",
    "image": "https://cs-a.ecimg.tw/items/DMBR16A900HZZEG/000001_1763949344.jpg",
    "price": {
      "currency": "TWD",
      "amount": 68639,
      "converted": 68639,
      "confidence": "2026-12-04 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-04 PChome 同DBI544ID.W.TW公開價NT$68,639，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-14T23:59:59+08:00。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR16-A900HZZEG",
    "specs": [
      "洗碗機：【ASKO 雅士高】14人份洗碗機DBI544ID.W.TW(白色/110V)",
      "尺寸：寬 59.6 x 深 55.4 x 高 81.9 cm",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 14 推薦：ASKO DBI544ID.W.TW 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多數為 110V 或依機型不同；需確認插座、專用迴路、進排水與櫃體尺寸",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 81,
    "budget": "premium",
    "tags": [
      "14人份",
      "110V",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ ASKO DBI544ID.W.TW: Momo富邦購物 【ASKO 雅士高】14人份洗碗機 DBI544ID.W.TW(嵌入型/典雅白/110V/含安裝) 型號/規格不相符；LBJ ASKO DBI544ID.W.TW: 蝦皮商城 - Celinda賽寧家電旗艦館 【瑞典雅士高ASKO】14人份洗碗機DBI544ID.W.TW(白色/110V/嵌入型/含安裝) 型號/規格不相符；LBJ ASKO DBI544ID.W.TW: Momo富邦購物 (店+)【ASKO 雅士高】14人份洗碗機DBI544ID.W.TW(典雅白/110V) 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ASKO DBI544ID.W.TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASKO%20DBI544ID.W.TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASKO DBI544ID.W.TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASKO%20DBI544ID.W.TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASKO DBI544ID.W.TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASKO%20DBI544ID.W.TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASKO DBI544ID.W.TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASKO%20DBI544ID.W.TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASKO DBI544ID.W.TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASKO%20DBI544ID.W.TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-miele-g5314-c-sci",
    "rank": 15,
    "topPick": false,
    "brand": "Miele",
    "model": "G5314 C SCI",
    "name": "Miele G5314 C SCI",
    "image": "https://cs-a.ecimg.tw/items/DMBR1WA900K4MYS/000001_1781748945.jpg",
    "price": {
      "currency": "TWD",
      "amount": 79000,
      "converted": 79000,
      "confidence": "2026-12-01 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-01 PChome 同G5314 C SCI公開價NT$79,000，未另扣個人券、點數與信用卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR1W-A900K4MYS",
    "specs": [
      "洗碗機：【德國Miele】Miele G5314 C SCI 不鏽鋼洗碗機-半嵌式(自動開門/220V電壓)",
      "尺寸：寬 59.8 x 深 60 x 高 84.5 cm",
      "自動開門冷凝烘乾【德國Miele】Miele G5314 C SCI 不鏽鋼洗碗機-半嵌式(自動開門冷凝烘乾/220V電壓)",
      "容量/安裝型式依商品頁標示",
      "PChome 24h 可信通路低價",
      "排除福利品與配件"
    ],
    "description": "涵蓋免安裝小型、桌上型、獨立式、嵌入式與抽屜式洗碗機，依家庭人口、廚房空間、電壓與售後服務排序。",
    "pros": [
      "從入門免安裝到高階嵌入式都有覆蓋",
      "品牌售後與零件取得性納入考量",
      "同型號以可信通路低價查核"
    ],
    "cons": [
      "需確認進排水、櫃體尺寸與門片開啟空間",
      "嵌入式與 220V 機種安裝成本較高",
      "容量標示需對照實際餐具習慣"
    ],
    "bestFor": "想依家庭人數、廚房形式與安裝條件挑選洗碗機的人。",
    "recommendation": "洗碗機第 15 推薦：Miele G5314 C SCI 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "220V；需確認專用迴路、櫃體尺寸與安裝條件",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；安裝費依通路方案",
    "score": 80,
    "budget": "premium",
    "tags": [
      "半嵌式",
      "220V",
      "洗碗機",
      "廚房",
      "安裝"
    ],
    "category": "dishwasher",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 73470,
      "currency": "TWD",
      "converted": 73470,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBR1W-A900K4MYS",
      "sourceTitle": "Lowcast 比價趨勢：PChome Miele 【德國Miele】Miele G5314 C SCI 不鏽鋼洗碗機-半嵌式(自動開門/220V電壓)",
      "evidenceSnippet": "Lowcast 同刊登 DMBR1W-A900K4MYS 逐日價格於 2026-11-14 收在 NT$73,470。同日 PChome 同 SKU 原商品主區公開價格相同，API Qty 10。",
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
          "query": "site:reddit.com \"Miele G5314 C SCI\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Miele%20G5314%20C%20SCI%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Miele G5314 C SCI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Miele%20G5314%20C%20SCI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Miele G5314 C SCI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Miele%20G5314%20C%20SCI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Miele G5314 C SCI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Miele%20G5314%20C%20SCI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Miele G5314 C SCI\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Miele%20G5314%20C%20SCI%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-extra-16-dmbr0pa900jbv02",
    "category": "dishwasher",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "brand": "KE",
    "model": "KDW-156W",
    "name": "桌上型洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 8654,
      "converted": 8654,
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-12 PChome 同KDW-156W公開價NT$8,654，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-31T23:59:59+08:00。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBR0PA900JBV02/000001_1762938951.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR0P-A900JBV02",
    "buyLabel": "PChome",
    "specs": [
      "桌上型",
      "尺寸：寬 44.5 x 深 47.5 x 高 47.6 cm",
      "小家庭",
      "烘乾",
      "免大型裝修"
    ],
    "description": "KE KDW-156W 補進本分類比較池，重點是桌上型、小家庭、烘乾，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "價格比歐系嵌入式低",
      "適合租屋或小家庭"
    ],
    "cons": [
      "容量有限",
      "品牌知名度較低"
    ],
    "bestFor": "租屋、小家庭或想比較桌上型與嵌入式洗碗機的人。",
    "recommendation": "補充推薦：桌上型洗碗機 的優勢在價格比歐系嵌入式低，但仍建議把容量有限納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "桌上型",
      "小家庭",
      "預算"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8654,
      "currency": "TWD",
      "converted": 8654,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBR0P-A900JBV02",
      "sourceTitle": "KE KDW-156W 原商品頁",
      "evidenceSnippet": "2026-12-12 原商品主標題：KE嘉儀 桌上型洗碗機 KDW-156W(6人份免安裝洗碗機、奶瓶清洗、最高溫80度C、自動開門/關門/110V)；PChome DMBR0P-A900JBV02 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 12；採公開價 NT$8,654。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"KE KDW-156W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22KE%20KDW-156W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"KE KDW-156W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22KE%20KDW-156W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"KE KDW-156W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22KE%20KDW-156W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"KE KDW-156W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22KE%20KDW-156W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"KE KDW-156W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22KE%20KDW-156W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-extra-17-dmbr17a900ihtz3",
    "category": "dishwasher",
    "rank": 17,
    "budget": "mid",
    "channel": "tw",
    "brand": "Celinda",
    "model": "DGF-601",
    "name": "免安裝自動 6 人份洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 14959,
      "converted": 14959,
      "confidence": "2026-12-04 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-04 PChome 同DGF-601公開價NT$14,959，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-14T23:59:59+08:00。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBR17A900IHTZ3/000001_1777540146.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR17-A900IHTZ3",
    "buyLabel": "PChome",
    "specs": [
      "6 人份",
      "尺寸：寬 54.8 x 深 36 x 高 49.6 cm",
      "免安裝",
      "110V",
      "桌上型"
    ],
    "description": "Celinda DGF-601 補進本分類比較池，重點是6 人份、免安裝、110V，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "免安裝門檻低",
      "6 人份比迷你款實用"
    ],
    "cons": [
      "水箱/排水動線需整理",
      "品牌售後需確認"
    ],
    "bestFor": "租屋、小家庭或想比較桌上型與嵌入式洗碗機的人。",
    "recommendation": "補充推薦：免安裝自動 6 人份洗碗機 的優勢在免安裝門檻低，但仍建議把水箱/排水動線需整理納入取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "免安裝",
      "6 人份",
      "桌上型"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 14959,
      "currency": "TWD",
      "converted": 14959,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBR17-A900IHTZ3",
      "sourceTitle": "PChome 24h 購物：【Celinda 賽寧家電】免安裝自動6人份洗碗機DGF-601(110V/桌上型洗碗機)",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-04 顯示同型號可信新品公開價 NT$14,959，低於既有史低 NT$15,299。",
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
          "query": "site:reddit.com \"Celinda DGF-601\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Celinda%20DGF-601%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Celinda DGF-601\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Celinda%20DGF-601%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Celinda DGF-601\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Celinda%20DGF-601%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Celinda DGF-601\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Celinda%20DGF-601%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Celinda DGF-601\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Celinda%20DGF-601%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-extra-18-dmbr25a900j5bgp",
    "category": "dishwasher",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "brand": "Acerpure",
    "model": "KW534-60W",
    "name": "VORTEX KW1 桌上型全自動洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 14990,
      "converted": 14990,
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-12 PChome 同KW534-60W公開價NT$14,990，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBR25A900J5BGP/000001_1782112645.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR25-A900J5BGP",
    "buyLabel": "PChome",
    "specs": [
      "桌上型",
      "尺寸：寬 55 x 深 36 x 高 50 cm",
      "全自動",
      "Acerpure",
      "小家庭"
    ],
    "description": "Acerpure KW534-60W 補進本分類比較池，重點是桌上型、全自動、Acerpure，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "Acerpure 通路能見度高",
      "適合不想改櫃體的人"
    ],
    "cons": [
      "容量不如 13/14 人份",
      "長鍋具仍不適合"
    ],
    "bestFor": "租屋、小家庭或想比較桌上型與嵌入式洗碗機的人。",
    "recommendation": "補充推薦：VORTEX KW1 桌上型全自動洗碗機 的優勢在Acerpure 通路能見度高，但仍建議把容量不如 13/14 人份納入取捨。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "桌上型",
      "Acerpure",
      "小家庭"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 13790,
      "currency": "TWD",
      "converted": 13790,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBR25-A900J5BGP",
      "sourceTitle": "PChome 24h 購物：Acerpure VORTEX KW1 桌上型全自動洗碗機 KW534-60W",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-03 顯示同型號可信新品公開價 NT$13,790，低於既有史低 NT$14,540。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-03",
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
          "query": "site:reddit.com \"Acerpure KW534-60W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Acerpure%20KW534-60W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Acerpure KW534-60W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Acerpure%20KW534-60W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Acerpure KW534-60W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Acerpure%20KW534-60W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Acerpure KW534-60W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Acerpure%20KW534-60W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Acerpure KW534-60W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Acerpure%20KW534-60W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-extra-19-dmbr0pa900iamac",
    "category": "dishwasher",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "brand": "only",
    "model": "OKD06-M22",
    "name": "6-8人份桌上型智慧洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 14990,
      "converted": 14990,
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-12 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 14990保留為先前參考價，實際金額、選定版本與交期請向原通路確認。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBR0PA900IAMAC/000001_1770171922.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR0P-A900IAMAC",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "6-8 人份",
      "尺寸：寬 55 x 深 50 x 高 43.8 cm",
      "桌上型",
      "智慧洗程",
      "可獨立/嵌入"
    ],
    "description": "only OKD06-M22 補進本分類比較池，重點是6-8 人份、桌上型、智慧洗程，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "容量比 4 人份更彈性",
      "價格控制不錯"
    ],
    "cons": [
      "品牌售後需看通路",
      "嵌入尺寸仍要量櫥櫃"
    ],
    "bestFor": "租屋、小家庭或想比較桌上型與嵌入式洗碗機的人。",
    "recommendation": "補充推薦：6-8人份桌上型智慧洗碗機 的優勢在容量比 4 人份更彈性，但仍建議把品牌售後需看通路納入取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "6-8 人份",
      "桌上型",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 12870,
      "currency": "TWD",
      "converted": 12870,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1237988162&cgp=14990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【only】即將缺貨↘高CP款6-8人份桌上型智慧洗碗機OKD06-M22美型白(獨立式/可嵌入)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【only】即將缺貨↘高CP款6-8人份桌上型智慧洗碗機OKD06-M22美型白(獨立式/可嵌入)」最低價為 NT$12,870，最低點日期 2025-06-03。",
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
          "query": "site:reddit.com \"only OKD06-M22\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22only%20OKD06-M22%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"only OKD06-M22\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22only%20OKD06-M22%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"only OKD06-M22\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22only%20OKD06-M22%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"only OKD06-M22\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22only%20OKD06-M22%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"only OKD06-M22\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22only%20OKD06-M22%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-extra-20-dmbr24a900jfsr7",
    "category": "dishwasher",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "桌上型洗碗機",
    "name": "桌上型洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 12999,
      "converted": 12999,
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-12 原商品配送主區明示預購；配送資訊；超大材積；PChome 倉庫出貨，本商品不受24h到貨限制；說明；預購；接單後陸續安排出貨，最晚出貨日為 2027/01/01；可宅配到府，滿 $490 起免運；。保留先前參考價，不作為可購現價或史低。 本卡TWD 12999保留為先前參考價，實際金額、選定版本與交期請向原通路確認。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBR24A900JFSR7/000001_1762761618.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR24-A900JFSR7",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "桌上型",
      "尺寸：寬 55 x 深 35 x 高 59.8 cm",
      "小米",
      "小家庭",
      "省空間"
    ],
    "description": "Xiaomi 桌上型洗碗機 補進本分類比較池，重點是桌上型、小米、小家庭，適合和同類 Top Pick 依預算、售後與規格一起比較。",
    "pros": [
      "價格相對親民",
      "外型簡潔"
    ],
    "cons": [
      "容量偏小",
      "售後與耗材需確認"
    ],
    "bestFor": "租屋、小家庭或想比較桌上型與嵌入式洗碗機的人。",
    "recommendation": "補充推薦：桌上型洗碗機 的優勢在價格相對親民，但仍建議把容量偏小納入取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "桌上型",
      "小米",
      "預算"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 11874,
      "currency": "TWD",
      "converted": 11874,
      "sourceUrl": "https://biggo.com.tw/s/%E5%B0%8F%E7%B1%B3%20%E6%A1%8C%E4%B8%8A%E5%9E%8B%20%E6%B4%97%E7%A2%97%E6%A9%9F",
      "sourceTitle": "BigGo 搜尋：小米 桌上型 洗碗機",
      "evidenceSnippet": "BigGo displayed the same PChome item at NT$12,999 with a NT$1,125 increase, and the same search snapshot showed NT$11,874.",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-07-09",
      "note": "已由 worker 查核 BigGo、FindPrice、LBJ 與 PChome；採 BigGo 對同一 PChome 商品追蹤到的前低 NT$11,874。低價訂金、詢價、不同型號或無法確認新品官方保固候選均排除。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Xiaomi 桌上型洗碗機\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Xiaomi%20%E6%A1%8C%E4%B8%8A%E5%9E%8B%E6%B4%97%E7%A2%97%E6%A9%9F%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Xiaomi 桌上型洗碗機\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Xiaomi%20%E6%A1%8C%E4%B8%8A%E5%9E%8B%E6%B4%97%E7%A2%97%E6%A9%9F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Xiaomi 桌上型洗碗機\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Xiaomi%20%E6%A1%8C%E4%B8%8A%E5%9E%8B%E6%B4%97%E7%A2%97%E6%A9%9F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Xiaomi 桌上型洗碗機\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Xiaomi%20%E6%A1%8C%E4%B8%8A%E5%9E%8B%E6%B4%97%E7%A2%97%E6%A9%9F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Xiaomi 桌上型洗碗機\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Xiaomi%20%E6%A1%8C%E4%B8%8A%E5%9E%8B%E6%B4%97%E7%A2%97%E6%A9%9F%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-costco-bosch-sps2ikw00x",
    "category": "dishwasher",
    "rank": 21,
    "budget": "mid",
    "channel": "tw",
    "brand": "BOSCH",
    "model": "SPS2IKW00X",
    "name": "45公分 獨立式洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 32200,
      "converted": 32200,
      "confidence": "2026-12-03 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-03 原Costco SPS2IKW00X刊登無法呈現，改用老王電器同白色45cm/9人份/110V完整SPS2IKW00X新品，公開價NT$32,200；同主商品325832數量1與可見啟用submit、MPN及同SKU InStock結構價互證。原主區列含標準安裝與舊機回收、可訂購約3–7天；地區、交期與特殊施工先確認，不採登入價、貸款月付或福利品。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h3d/h7a/66317147242526.jpg",
    "buyUrl": "https://www.unbox.tw/product/%E3%80%90bosch%E3%80%91%E7%8D%A8%E7%AB%8B%E5%BC%8F%E6%B4%97%E7%A2%97%E6%A9%9F-45cm-%E7%99%BD%E8%89%B2-sps2ikw00x",
    "buyLabel": "老王電器（同白色／含標準安裝）",
    "specs": [
      "45 公分獨立式",
      "尺寸：寬 45 x 深 60 x 高 84.5 cm",
      "窄版洗碗機",
      "需進排水與插座"
    ],
    "description": "45cm窄版白色獨立式洗碗機，110V、9人份；購買前需核對進排水、插座接地、門片開啟與標準安裝範圍。",
    "pros": [
      "45cm窄版機身，適合空間有限的配置",
      "同型號台灣新品通路明示標準安裝與舊機回收"
    ],
    "cons": [
      "容量小於 60 公分機",
      "需確認進排水、插座與檯面/門片動線"
    ],
    "bestFor": "需要45cm窄版獨立式洗碗機，能先確認進排水與安裝環境的家庭。",
    "recommendation": "窄版獨立式參考：確認45cm機位、進排水與開門空間，再比較含標準安裝的整機總價；特殊工程與服務區域先向通路確認。",
    "score": 87,
    "voltage": "同白色SPS2IKW00X台灣新品頁列110V；須確認插座接地、進排水及安裝位置。",
    "warranty": "BOSCH博西家電台灣官方保固條款：一般新品自購買日起24個月，憑保固卡或原始購買憑證辦理；福利品為12個月，本列為一般新品。",
    "tags": [
      "45公分",
      "獨立式",
      "台灣新品通路",
      "45cm窄版",
      "含標準安裝"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 20679,
      "currency": "TWD",
      "converted": 20679,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1141226730&cgp=25599",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】BOSCH 45公分 獨立式洗碗機 SPS2IKW00X BOSCH 45 cm Freestanding Dishwasher SPS2IKW00X",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】BOSCH 45公分 獨立式洗碗機 SPS2IKW00X BOSCH 45 cm Freestanding Dishwasher SPS2IKW00X」最低價為 NT$20,679，最低點日期 2024-12-02。",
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
          "query": "site:reddit.com \"BOSCH SPS2IKW00X\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BOSCH%20SPS2IKW00X%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BOSCH SPS2IKW00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BOSCH%20SPS2IKW00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BOSCH SPS2IKW00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BOSCH%20SPS2IKW00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BOSCH SPS2IKW00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BOSCH%20SPS2IKW00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BOSCH SPS2IKW00X\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BOSCH%20SPS2IKW00X%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "老王同SPS2IKW00X主商品頁列含標準安裝與舊機回收、可訂購約3–7天；服務地區及交期先確認。延長進排水管、插座／接地、樓層搬運、開孔、櫃體裁切、拆卸等特殊施工依通路費用表另計。"
    }
  },
  {
    "id": "dishwasher-costco-bosch-sms4itw00x",
    "category": "dishwasher",
    "rank": 22,
    "budget": "premium",
    "channel": "tw",
    "brand": "Bosch",
    "model": "SMS4ITW00X",
    "name": "60 公分 4 系列獨立式洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 33999,
      "converted": 33999,
      "confidence": "2026-12-07 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-07 Costco好市多同SMS4ITW00X公開單品價NT$33,999（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h60/hd2/205293596377118.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Dishwashers-Dish-Dryers/BOSCH-60-cm-Series-4-Freestanding-Dishwasher-SMS4ITW00X/p/143549",
    "buyLabel": "Costco 好市多",
    "specs": [
      "60cm 獨立式",
      "尺寸：寬 60 x 深 60 x 高 84.5 cm",
      "110V / 60Hz",
      "1100W",
      "2 年保固",
      "Costco 評價 4.6 / 123 則"
    ],
    "description": "Costco 評價不錯的洗碗機候選，依容量、安裝形式、電壓與進排水條件補進比較。",
    "pros": [
      "容量與安裝形式清楚",
      "Costco 評價具參考性"
    ],
    "cons": [
      "需確認進排水與櫥櫃空間",
      "安裝與搬運費可能另計"
    ],
    "bestFor": "想買標準容量洗碗機並重視售後的人",
    "recommendation": "好市多補充推薦：60 公分 4 系列獨立式洗碗機 評價不錯，補進洗碗機分類作為 Costco 候選比較。",
    "score": 89,
    "voltage": "110V / 60Hz；需確認進排水、接地與安裝空間",
    "warranty": "依 Costco 好市多商品頁與品牌 2 年保固標示",
    "tags": [
      "Costco",
      "好市多",
      "60cm",
      "獨立式",
      "Bosch"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 26859,
      "currency": "TWD",
      "converted": 26859,
      "sourceUrl": "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Dishwashers-Dish-Dryers/BOSCH-60-cm-Series-4-Freestanding-Dishwasher-SMS4ITW00X/p/143549",
      "sourceTitle": "Bosch SMS4ITW00X 原商品頁",
      "evidenceSnippet": "2026-11-26 Costco同一商品編號#143549原主區完整型號、主價26,859（含運）及本商品加入購物車已核對；不是頁尾推薦商品、模板庫存或個人會員回饋價。 原主區明示2026/11/26–2026/11/29限購期間，每帳號每4天限購1組；此處保守以期間結束為參考價截止，下單前請重查。 公開活動至 2026-11-29T23:59:59+08:00。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-26",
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
          "query": "site:reddit.com \"Bosch SMS4ITW00X\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Bosch%20SMS4ITW00X%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Bosch SMS4ITW00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Bosch%20SMS4ITW00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Bosch SMS4ITW00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Bosch%20SMS4ITW00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Bosch SMS4ITW00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Bosch%20SMS4ITW00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Bosch SMS4ITW00X\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Bosch%20SMS4ITW00X%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-costco-electrolux-eff3560vxb",
    "category": "dishwasher",
    "rank": 23,
    "budget": "premium",
    "channel": "tw",
    "brand": "Electrolux",
    "model": "EFF3560VXB",
    "name": "60 公分 15 人份 AirDry 獨立式洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 26999,
      "converted": 26999,
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-12 Costco原商品主標題未完整顯示選定型號／套組，沒有足夠當日獨立型號綁定證據；保留先前參考價。 本卡TWD 26999保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/heb/hf0/379632229416990.webp",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Dishwashers-Dish-Dryers/Electrolux-60cm-UltimateCare-300-AirDry-Freestanding-Dishwasher/p/155128",
    "buyLabel": "Costco 好市多（當日價格／供貨待確認）",
    "specs": [
      "60cm 獨立式",
      "尺寸：寬 59.8 x 深 59.8 x 高 85 cm",
      "15 人份",
      "110V / 60Hz",
      "自動開門 AirDry",
      "Costco 評價 4.3 / 32 則"
    ],
    "description": "Costco 評價不錯的洗碗機候選，依容量、安裝形式、電壓與進排水條件補進比較。",
    "pros": [
      "容量與安裝形式清楚",
      "Costco 評價具參考性"
    ],
    "cons": [
      "需確認進排水與櫥櫃空間",
      "安裝與搬運費可能另計"
    ],
    "bestFor": "想買標準容量洗碗機並重視售後的人",
    "recommendation": "好市多補充推薦：60 公分 15 人份 AirDry 獨立式洗碗機 評價不錯，補進洗碗機分類作為 Costco 候選比較。",
    "score": 87,
    "voltage": "110V / 60Hz；需確認進排水、接地與安裝空間",
    "warranty": "依 Costco 好市多商品頁與品牌 2 年保固標示",
    "tags": [
      "Costco",
      "好市多",
      "60cm",
      "15人份",
      "AirDry"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 21599,
      "currency": "TWD",
      "converted": 21599,
      "sourceUrl": "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Dishwashers-Dish-Dryers/Electrolux-60cm-UltimateCare-300-AirDry-Freestanding-Dishwasher/p/155128",
      "sourceTitle": "Costco 好市多：伊萊克斯 60公分 極淨呵護300 安心乾系列 15人份 自動開門 獨立式洗碗機 | Costco 好市多",
      "evidenceSnippet": "Costco 好市多於 2026-08-17 顯示同型號可信新品公開價 NT$21,599，低於既有史低 NT$26,999。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-08-17",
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
          "query": "site:reddit.com \"Electrolux EFF3560VXB\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Electrolux%20EFF3560VXB%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Electrolux EFF3560VXB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Electrolux%20EFF3560VXB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Electrolux EFF3560VXB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Electrolux%20EFF3560VXB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Electrolux EFF3560VXB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Electrolux%20EFF3560VXB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Electrolux EFF3560VXB\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Electrolux%20EFF3560VXB%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-panasonic-np-2ktbgr1tw",
    "category": "dishwasher",
    "rank": 24,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "NP-2KTBGR1TW",
    "name": "60 公分 15 人份全嵌式自動洗碗烘乾機",
    "price": {
      "currency": "TWD",
      "amount": 43318,
      "converted": 43318,
      "confidence": "PChome 2026-08-11 exact-model 公開價；有正值 Price.Low 時優先於 Price.P"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBR1PA900IIA3B/000001_1743154773.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR1P-A900IIA3B",
    "buyLabel": "PChome",
    "specs": [
      "60cm 全嵌式 / 15 人份 / 最多 109 件餐具",
      "72°C 高溫熱流洗淨 / 720° 龍捲渦流 / 9 大洗程",
      "獨立熱循環烘乾 / 長效抑菌淨存 7 天",
      "尺寸：寬 59.8 x 深 55 x 高 77.5-83.5 cm",
      "重量：32kg",
      "220V / 60Hz / 1870W；水壓 0.05-1MPa；門板與安裝另計"
    ],
    "description": "NP-2KTBGR1TW 是台灣公司貨 60 公分全嵌式洗碗機，提供 15 人份容量、獨立熱循環烘乾與長效淨存，補足分類中的 Panasonic 大容量系統廚具選項。",
    "pros": [
      "15 人份與 109 件餐具容量適合多人家庭及大量鍋具",
      "獨立熱循環烘乾，不需開門散熱",
      "77.5cm 起的機身高度較容易配合部分既有廚具"
    ],
    "cons": [
      "需要 220V 專用電源、進排水與全嵌櫃體規劃",
      "PChome 商品不含安裝，前嵌門板也需另購或客製",
      "有單一使用者回報烘碗不乾與後續維修漏水，未達集中災情門檻"
    ],
    "bestFor": "正在規劃系統廚具、需要 15 人份容量並重視獨立烘乾與封閉淨存的多人家庭。",
    "recommendation": "大容量全嵌式補充推薦：洗淨、烘乾與淨存功能完整，但購買前必須把 220V、門板、櫃體、進排水與安裝費一併估算。",
    "score": 88,
    "voltage": "220V / 60Hz / 1870W；需專用迴路、接地、進排水與嵌入空間",
    "warranty": "全機 1 年；依 Panasonic 台灣與購買通路保固條款",
    "tags": [
      "15人份",
      "60cm",
      "全嵌式",
      "獨立烘乾",
      "7天淨存",
      "220V",
      "Panasonic"
    ],
    "releaseDate": "2023",
    "historicalLow": {
      "status": "found",
      "amount": 43318,
      "currency": "TWD",
      "converted": 43318,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBR1P-A900IIA3B",
      "sourceTitle": "Lowcast 比價趨勢：PChome Panasonic 國際牌 60cm《嵌入式》自動洗碗烘乾機 NP-2KTBGR1TW",
      "evidenceSnippet": "Lowcast 同刊登 DMBR1P-A900IIA3B 逐日價格於 2026-11-14 收在 NT$43,318。同日 PChome 同 SKU 原商品公開價格相同，API Qty 10。",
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
          "query": "site:reddit.com \"Panasonic NP-2KTBGR1TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20NP-2KTBGR1TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic NP-2KTBGR1TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20NP-2KTBGR1TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic NP-2KTBGR1TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20NP-2KTBGR1TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic NP-2KTBGR1TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20NP-2KTBGR1TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic NP-2KTBGR1TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20NP-2KTBGR1TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-bosch-smv8zcx00x",
    "category": "dishwasher",
    "rank": 25,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Bosch",
    "model": "SMV8ZCX00X",
    "name": "8 系列 60 公分 14 人份全嵌式沸石洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 84500,
      "converted": 84500,
      "confidence": "momo 2026-07-31 exact-model 公開價；含基本安裝"
    },
    "image": "https://media3.bsh-group.com/Product_Shots/13189725_SMV8ZCX00X_STP_def.webp",
    "buyUrl": "https://www.momoshop.com.tw/TP/TP0002980/goodsDetail/TP00029800000034?categoryCode=130000000000&sourcePageType=4",
    "buyLabel": "momo購物",
    "specs": [
      "60cm 全嵌式 / 14 人份 / 全彩 TFT 繁體中文介面",
      "沸石烘乾 / Home Connect / 24 小時預約",
      "41dB；夜間洗程 39dB",
      "尺寸：寬 59.8 x 深 55 x 高 81.5 cm",
      "110V / 60Hz / 1100W / 10A",
      "全嵌式機型需自備門板，並另行確認櫥櫃、進排水與安裝費"
    ],
    "description": "SMV8ZCX00X 是 Bosch 台灣 8 系列 14 人份全嵌式旗艦，主打沸石烘乾、Home Connect、低噪與繁體中文操作介面。",
    "pros": [
      "沸石烘乾、低噪與 14 人份容量適合重度家庭使用",
      "110V 台灣規格，免另設 220V 專用電源",
      "品牌官網、型錄與可信通路的 exact-model 證據完整"
    ],
    "cons": [
      "全嵌式機型需要自備門板與完整櫥櫃、進排水規劃",
      "售價高，安裝與門板費用需另外估算",
      "中式深碗與鍋具仍需實際確認碗籃擺放方式"
    ],
    "bestFor": "正在規劃系統廚具、需要 110V 大容量旗艦洗碗機，並重視烘乾與低噪的人。",
    "recommendation": "高階全嵌式補充推薦：沸石烘乾、14 人份與 110V 規格完整，但購買前要把門板、櫥櫃、進排水與安裝總價一併估算。",
    "score": 91,
    "voltage": "110V / 60Hz / 1100W / 10A；需接地、進排水與全嵌櫃體",
    "warranty": "Bosch 台灣型錄標示全機 2 年",
    "tags": [
      "14人份",
      "60cm",
      "全嵌式",
      "沸石烘乾",
      "Home Connect",
      "110V"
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
      "note": "已查 Bosch 台灣官方商城、momo、HOTAI購與公開比價資料；NT$84,500 是本次可信新品現價，但沒有可驗證的同型號價格歷史，因此不以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Bosch SMV8ZCX00X\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Bosch%20SMV8ZCX00X%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Bosch SMV8ZCX00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Bosch%20SMV8ZCX00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Bosch SMV8ZCX00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Bosch%20SMV8ZCX00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Bosch SMV8ZCX00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Bosch%20SMV8ZCX00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Bosch SMV8ZCX00X\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Bosch%20SMV8ZCX00X%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-bosch-smv6zax00x",
    "category": "dishwasher",
    "rank": 26,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Bosch",
    "model": "SMV6ZAX00X",
    "name": "6 系列 60 公分 13 人份全嵌式沸石洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 59000,
      "converted": 59000,
      "confidence": "樂天市場新竹簡單生活館 2026-08-11 exact-model JSON-LD InStock 公開價"
    },
    "image": "https://media3.bsh-group.com/Product_Shots/13190281_SMV6ZAX00X_STP_def.webp",
    "buyUrl": "https://www.rakuten.com.tw/shop/cova-shop/product/smv6zax00x_no/",
    "buyLabel": "樂天市場－新竹簡單生活館",
    "specs": [
      "60cm 全嵌式 / 13 人份 / 滑動鉸鍊",
      "沸石烘乾 / Home Connect / Extra Clean Zone 強效潔淨區",
      "44dB / 24 小時預約 / AquaStop 自動偵測漏水",
      "尺寸：寬 59.8 x 深 55 x 高 81.5 cm",
      "110V / 60Hz / 1100W；官方手冊列 15A 保險裝置",
      "安裝空間：寬 60-60.8 x 深 55 x 高 81.5-87.5 cm；門片 4.5-11 kg",
      "需自備門板；樂天售價不含基本安裝，門板製作與安裝另計"
    ],
    "description": "SMV6ZAX00X 是 Bosch 台灣 6 系列 13 人份全嵌式機型，以 110V、沸石烘乾、Home Connect 與滑動鉸鍊，補足現有清單在入門全嵌式與 8 系列旗艦之間的中高階選項。",
    "pros": [
      "13 人份、110V 台灣電力規格，免另設 220V 專用電源",
      "沸石烘乾、Home Connect、Extra Clean Zone 與 AquaStop 功能完整",
      "NT$59,000 現價明顯低於清單內 Bosch SMV8ZCX00X，保留全嵌式與沸石核心功能"
    ],
    "cons": [
      "全嵌式機型需自備門板並預先規劃櫥櫃、進排水與接地插座",
      "樂天頁面不含基本安裝，門片製作、安裝與現場修改費需另計",
      "13 人份與 44dB 規格低於／高於 8 系列的 14 人份與 41dB，且沒有全彩 TFT 介面"
    ],
    "bestFor": "正在規劃系統廚具、希望使用 110V 全嵌式沸石洗碗機，但不需要 8 系列 TFT 與最高規格的人。",
    "recommendation": "110V 沸石全嵌式中高階推薦：SMV6ZAX00X 以較 8 系列低的現價保留沸石、Home Connect 與滑動鉸鍊，購買前仍要把門板、櫥櫃、進排水與安裝總價一併估算。",
    "score": 90,
    "voltage": "110V / 60Hz / 1100W；官方手冊列 15A 保險裝置，需接地插座、進排水與全嵌櫃體",
    "warranty": "Bosch 台灣官方型錄標示全機 2 年；購前確認通路公司貨、保固登錄與正確安裝條件",
    "tags": [
      "13人份",
      "60cm",
      "全嵌式",
      "沸石烘乾",
      "滑動鉸鍊",
      "Home Connect",
      "110V"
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
      "checkedAt": "2026-08-11",
      "note": "已查 Bosch 台灣官方商城、樂天市場新竹簡單生活館、FindPrice、BigGo 與 LBJ；樂天 NT$59,000 與官方商城 NT$69,200 只能證明本次現價。FindPrice／飛比曾顯示更低比較價，但沒有可重現的原始通路歷史曲線、最低點日期或無條件 exact-model 原頁，因此不以現價或比價快照推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Bosch SMV6ZAX00X\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Bosch%20SMV6ZAX00X%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Bosch SMV6ZAX00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Bosch%20SMV6ZAX00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Bosch SMV6ZAX00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Bosch%20SMV6ZAX00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Bosch SMV6ZAX00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Bosch%20SMV6ZAX00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Bosch SMV6ZAX00X\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Bosch%20SMV6ZAX00X%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-rinnai-rkw-601c-sv-tr",
    "category": "dishwasher",
    "rank": 27,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Rinnai",
    "model": "RKW-601C-SV-TR",
    "name": "8 人份抽屜式洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 49400,
      "converted": 49400,
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-12 原刊登已無同一SKU主商品可購區；頁面其他商品與促銷不採用，保留先前參考價。 本卡TWD 49400保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMBM1KA900FRWDQ/000001_1669194535.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBM1K-A900FRWDQ",
    "buyLabel": "PChome 24h購物（含標準安裝）（當日價格／供貨待確認）",
    "installation": {
      "status": "included_basic",
      "note": "PChome 主商品明示含標準安裝，現場改櫃、改管或加料另確認。"
    },
    "specs": [
      "抽屜式、8 人份；6 種洗程",
      "獨立乾燥／持續乾燥、加熱洗淨與風扇乾燥",
      "尺寸：寬 59.8 x 深 63.9 x 高 45 cm",
      "建議安裝開口：寬 60 x 深 60 x 高 45.5 cm",
      "110V / 60Hz、1080W；需進水與排水"
    ],
    "description": "Rinnai RKW-601C-SV-TR 是 8 人份 110V 抽屜式洗碗機，保留獨立乾燥並適合腰部高度操作。",
    "pros": [
      "8 人份與抽屜式操作比小型桌上機有更大裝載彈性",
      "110V 台灣規格，不必直接假設需 220V",
      "官方明列本體與安裝開口尺寸，PChome 標示含標準安裝"
    ],
    "cons": [
      "必須預留 60cm 櫃寬與足夠 63.9cm 機身深度",
      "櫥櫃修改、長距離水電與額外材料可能另計",
      "抽屜式單層擺放仍需依鍋具高度規劃"
    ],
    "bestFor": "裝修時可預留 60cm 櫃位、希望抽屜式操作與 110V 配置的 4–8 人家庭。",
    "recommendation": "Rinnai 日系洗碗機補強：本體 63.9cm 深度不能只看 60cm 開口深；安裝前要核對櫃體、門片、進排水與插座。",
    "score": 87,
    "voltage": "110V / 60Hz、1080W；需接地、進水與排水",
    "warranty": "台灣林內官方 3 年保固（依原廠登錄與條款）",
    "tags": [
      "8人份",
      "抽屜式",
      "110V",
      "基本安裝",
      "持續乾燥"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 41990,
      "currency": "TWD",
      "converted": 41990,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBM1K-A900FRWDQ",
      "sourceTitle": "Rinnai RKW-601C-SV-TR 原商品頁",
      "evidenceSnippet": "2026-12-04 原商品主標題：【南紡購物中心】 【RKW-601C-SV-TR】洗碗機(寬60cm)(約8人份)(標準安裝)；PChome DMBM1K-A900FRWDQ 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 3；採公開價 NT$41,990。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"Rinnai RKW-601C-SV-TR\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Rinnai%20RKW-601C-SV-TR%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Rinnai RKW-601C-SV-TR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Rinnai%20RKW-601C-SV-TR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Rinnai RKW-601C-SV-TR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Rinnai%20RKW-601C-SV-TR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Rinnai RKW-601C-SV-TR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Rinnai%20RKW-601C-SV-TR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Rinnai RKW-601C-SV-TR\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Rinnai%20RKW-601C-SV-TR%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-bosch-smi4ecs00x",
    "category": "dishwasher",
    "rank": 28,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Bosch",
    "model": "SMI4ECS00X",
    "name": "4 系列 14 人份半嵌式洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 42800,
      "converted": 42800,
      "confidence": "2026-10-24 人工核對 kitchenworld.com.tw 同型號與所選版本公開價 TWD 42800，可下單；未扣會員、信用卡或點數。",
      "basis": "retailer_current"
    },
    "image": "https://media3.bsh-group.com/Product_Shots/27963852_SMI4ECS00X_STP_def.webp",
    "buyUrl": "https://kitchenworld.com.tw/product/2606081629271/BOSCHSMI4ECS00X4%E7%B3%BB%E5%88%97AirDry%2B%E8%87%AA%E5%8B%95",
    "buyLabel": "KW 廚房世界 exact-model 現貨新品（限定區域基本安裝）",
    "installation": {
      "status": "included_basic",
      "note": "KW exact-model 頁明示售價含限定區域基本安裝，限台北市、新北市、桃園市、台中市、台南市、高雄市與屏東市，偏遠及山區除外；材料、櫥櫃／門板修改、遠距進排水與電路施工另計。"
    },
    "specs": [
      "4 系列半嵌式 60cm；14 人份；Flex 碗籃與刀叉抽屜",
      "AirDry+ 節能自動開門、熱能交換裝置；AquaStop 防漏水",
      "經濟程序耗水 9.5L；運轉噪音 46dB",
      "Home Connect 智慧物聯、超省時與加強烘乾",
      "尺寸：寬 59.8 x 深 57.3 x 高 81.5 cm",
      "110V / 60Hz、1100W / 10A；需接地、進水與排水"
    ],
    "description": "SMI4ECS00X 以外露操作面板的半嵌式設計，提供 14 人份、AirDry+ 自動開門與 Home Connect，補足 Bosch 4 系列中比全嵌式更直覺操作的台灣現售選項。",
    "pros": [
      "半嵌式面板不必開門即可操作與查看狀態",
      "14 人份、9.5L 經濟程序、AirDry+ 與 46dB 規格完整",
      "KW exact-model 現貨價低於 Bosch 官方商城 NT$51,800，且有限定區域基本安裝"
    ],
    "cons": [
      "半嵌式仍需 60cm 櫃位、門板與現場進排水規劃",
      "基本安裝有限定縣市，材料、櫃體修改與長距離水電可能加價",
      "未找到可信的 exact-model 上市日期或可重現歷史價格時間軸"
    ],
    "bestFor": "裝修時可預留 60cm 櫃位、偏好外露操作面板，並重視 110V、AirDry+ 與智慧連線的 4–8 人家庭。",
    "recommendation": "4 系列半嵌式比較款：操作面板可直接看見，與同價全嵌式的外觀完整性形成清楚取捨；下單前先取得櫥櫃、門板與水電加價明細。",
    "score": 88,
    "voltage": "Bosch 台灣官方規格 110V / 60Hz、1100W / 10A；嵌入式安裝需專用接地插座並確認進排水",
    "warranty": "Bosch 台灣官方商城規格明列全機 2 年；實際保固資格應保留購買發票並以機身序號向 Bosch 台灣確認，安裝與耗材依原廠條款",
    "tags": [
      "14人份",
      "60cm",
      "半嵌式",
      "AirDry+",
      "Home Connect",
      "110V"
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
      "checkedAt": "2026-08-24",
      "note": "已查 Bosch 台灣官方商城現價 NT$51,800、KW 廚房世界 exact-model 現貨價 NT$44,030 與 momo exact-model 新品頁；這些頁面只證明查核日價格，未提供帶日期的完整歷史曲線，故不以目前最低觀察價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Bosch SMI4ECS00X\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Bosch%20SMI4ECS00X%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Bosch SMI4ECS00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Bosch%20SMI4ECS00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Bosch SMI4ECS00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Bosch%20SMI4ECS00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Bosch SMI4ECS00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Bosch%20SMI4ECS00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Bosch SMI4ECS00X\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Bosch%20SMI4ECS00X%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-bosch-smv4ecx00x",
    "category": "dishwasher",
    "rank": 29,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Bosch",
    "model": "SMV4ECX00X",
    "name": "4 系列 14 人份全嵌式洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 42800,
      "converted": 42800,
      "confidence": "2026-10-24 人工核對 kitchenworld.com.tw 同型號與所選版本公開價 TWD 42800，可下單；未扣會員、信用卡或點數。",
      "basis": "retailer_current"
    },
    "image": "https://media3.bsh-group.com/Product_Shots/27963856_SMV4ECX00X_STP_def.webp",
    "buyUrl": "https://kitchenworld.com.tw/product/260610125117/BOSCHSMV4ECX00X4%E7%B3%BB%E5%88%97%E5%85%A8%E5%B5%8C%E5%BC%8F%E6%B4%97%E7%A2%97%E6%A9%9F60",
    "buyLabel": "KW 廚房世界 exact-model 現貨新品（限定區域基本安裝）",
    "installation": {
      "status": "included_basic",
      "note": "KW exact-model 頁明示售價含限定區域基本安裝，限台北市、新北市、桃園市、台中市、台南市、高雄市與屏東市，偏遠及山區除外；材料、櫥櫃／門板修改、遠距進排水與電路施工另計。"
    },
    "specs": [
      "4 系列全嵌式 60cm；14 人份；Flex 碗籃與刀叉抽屜",
      "AirDry+ 節能自動開門、熱能交換裝置；AquaStop 防漏水",
      "經濟程序耗水 9.5L；運轉噪音 46dB",
      "Home Connect 智慧物聯；InfoLight 投影燈顯示運行狀態",
      "尺寸：寬 59.8 x 深 55 x 高 81.5 cm",
      "110V / 60Hz、1100W / 10A；需接地、進水與排水"
    ],
    "description": "SMV4ECX00X 是 14 人份 4 系列全嵌式款，以家具門板保持廚房立面完整，並用 InfoLight、AirDry+ 與 Home Connect 補足關門後的狀態辨識與遠端操作。",
    "pros": [
      "全嵌式外觀完整，InfoLight 可在門板關閉時提示洗程運行",
      "14 人份、9.5L 經濟程序、AirDry+ 與 46dB 規格完整",
      "KW exact-model 現貨價低於 Bosch 官方建議售價 NT$51,800，且有限定區域基本安裝"
    ],
    "cons": [
      "全嵌式必須另行核對家具門板尺寸、重量、鉸鏈與櫥櫃施工",
      "KW 查核時只剩 1 台現貨，庫存與基本安裝服務區域可能快速變動",
      "未找到可信的 exact-model 上市日期或可重現歷史價格時間軸"
    ],
    "bestFor": "裝修時可完整規劃 60cm 櫃位與家具門板，重視廚房立面一致性、110V 與自動開門乾燥的 4–8 人家庭。",
    "recommendation": "4 系列全嵌式比較款：同價換取更完整立面與 InfoLight；下單前務必讓櫥櫃、門板、插座及進排水由安裝方共同確認。",
    "score": 87,
    "voltage": "Bosch 台灣官方規格 110V / 60Hz、1100W / 10A；嵌入式安裝需專用接地插座並確認進排水",
    "warranty": "Bosch 台灣官方商城規格明列全機 2 年；實際保固資格應保留購買發票並以機身序號向 Bosch 台灣確認，安裝與耗材依原廠條款",
    "tags": [
      "14人份",
      "60cm",
      "全嵌式",
      "AirDry+",
      "InfoLight",
      "110V"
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
      "checkedAt": "2026-08-24",
      "note": "已查 Bosch 台灣官方商城建議售價 NT$51,800（查核時已售完）、KW 廚房世界 exact-model 現貨價 NT$44,030 與 momo exact-model 預購頁；這些頁面未提供帶日期的完整歷史曲線，故不以目前最低觀察價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Bosch SMV4ECX00X\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Bosch%20SMV4ECX00X%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Bosch SMV4ECX00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Bosch%20SMV4ECX00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Bosch SMV4ECX00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Bosch%20SMV4ECX00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Bosch SMV4ECX00X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Bosch%20SMV4ECX00X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Bosch SMV4ECX00X\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Bosch%20SMV4ECX00X%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-hitachi-hdff168cvgb",
    "category": "dishwasher",
    "brand": "HITACHI",
    "model": "HDFF168CVGB",
    "name": "16 人份獨立式洗碗機（琉璃黑）",
    "rank": 30,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 39468,
      "converted": 39468,
      "basis": "retailer_current",
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-12 原刊登已無同一SKU主商品可購區；頁面其他商品與促銷不採用，保留先前參考價。 本卡TWD 39468保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBR0NA900JXF2E/000001_1786589992.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR0N-A900JXF2E",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "installation": {
      "status": "not_stated",
      "note": "PChome 原頁僅明載含運與拆箱定位，未明確包含水電接管或基本安裝；規格表為 120V／60Hz，官方安裝圖要求鄰近 110V 接地三孔插座且不可使用延長線；進排水、櫥櫃修改及額外材料須下單前評估與報價。"
    },
    "specs": [
      "獨立式、16 人份；8 大洗程，40–70°C 水溫控制",
      "Surround Wash 迴旋洗臂、家庭安心洗區、可調整魔術餐具籃",
      "自動開門烘乾；BLDC 變頻馬達，官方噪音 43dBA",
      "尺寸：寬 59.8 x 深 60 x 高 85 cm",
      "開門尺寸：寬 59.8 x 深 115 x 高 85 cm；高度含上蓋 3cm",
      "安裝空間：嵌入櫥櫃需預留寬至少 60cm、深至少 63cm；門全開需預留 120cm，實際依現場丈量評估",
      "重量：57.4kg（琉璃黑 GB 淨重）",
      "120V / 60Hz、1200W；需接地插座及進水／排水",
      "官方標示耗電量 1.01kWh、用水量 9.9L，實際依洗程及環境而異"
    ],
    "description": "HITACHI HDFF168CVGB 是台灣正式販售的 16 人份獨立式洗碗機，提供自動開門烘乾與可調整餐具籃；琉璃黑款為單一代表型號，不另以銀色變體重複湊數。",
    "pros": [
      "16 人份與可調整餐具籃能容納家庭鍋碗及中式餐具",
      "提供深鍋奶瓶清洗區、8 種洗程及自動開門烘乾",
      "台灣官方 exact-model 規格、PChome 新品現貨與原廠保固可核對"
    ],
    "cons": [
      "機身開門深度 115cm 不等於安裝淨空；門全開需預留 120cm，嵌櫃深至少 63cm，非免安裝桌上機",
      "規格是 120V／60Hz，應先由合格人員確認插座與配線條件",
      "含運與拆箱定位不代表包含水電施工，接管與櫥櫃調整可能加價"
    ],
    "bestFor": "有獨立式 60cm 洗碗機空間、重視大容量和黑色面板的家庭。",
    "recommendation": "補齊日立台灣洗碗機代表款；以 16 人份容量、家庭安心洗區與原廠售後作比較，不列為低門檻 Top Pick。先核對 120V 供電、接地、進排水及自動開門淨空，再確認施工費用。",
    "score": 86,
    "voltage": "120V / 60Hz、1200W；需合格接地插座與進排水",
    "warranty": "台灣公司貨；原廠全機保固 1 年（依原廠保固條款）",
    "tags": [
      "16人份",
      "獨立式",
      "自動開門",
      "120V",
      "台灣公司貨"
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
      "checkedAt": "2026-08-31",
      "note": "已查 PChome exact-model 現價、FindPrice 同型號比價及比價撿便宜價格搜尋；搜尋所列 Yahoo 37,100 元是舊活動頁，混合銀色 X／黑色 GB 的最低起價與會員、折價券、回饋不能當琉璃黑史低。未找到可追溯日期且同型號同安裝範圍的歷史紀錄，現價不推定為史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"HDFF168CVGB\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22HDFF168CVGB%22%20site%3Amobile01.com",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "\"HDFF168CVGB\" site:ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22HDFF168CVGB%22%20site%3Aptt.cc",
          "targetHost": "ptt.cc"
        }
      ]
    }
  },
  {
    "id": "dishwasher-haier-w32",
    "category": "dishwasher",
    "brand": "Haier",
    "model": "HDWE16-58GY3TW",
    "name": "W32 16 人份 AI 變頻獨嵌兩用洗碗機",
    "rank": 31,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 22464,
      "converted": 22464,
      "basis": "retailer_current",
      "confidence": "2026-11-04 下午人工核對同型號原商品頁公開報價；供貨、優惠與交期見註記。",
      "note": "2026-11-04 下午覆核：momo14498165原商品HDWE16-58GY3TW明示11/03–11/30滿1件78折，限時折後22464、促銷28800；數量1起可選、不含安裝、保固1年。未推算個人券或回饋。"
    },
    "image": "https://www.haierpro.com.tw/wp-content/uploads/haier海爾變頻獨嵌兩用洗碗機-正面.png",
    "buyUrl": "https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=14498165",
    "buyLabel": "momo（不含安裝）",
    "installation": {
      "status": "excluded",
      "note": "momo商品名稱明示不含安裝；官方基本安裝另NT$2000，220V接地插座、進排水、櫥櫃修改與追加材料另需現場評估報價。最低嵌入開孔寬60×深58×高76.8cm；加高腳粒時相應保留上方3mm，確認門前開啟及自動開門排濕空間。"
    },
    "specs": [
      "獨嵌兩用式、16 人份；7 大洗程與 6 項附加功能",
      "AI 變頻水泵、自動髒污感應；分區／單層洗適合少量餐具",
      "雙 80°C 微蒸氣洗、自動開門乾燥；晶彩觸控面板",
      "尺寸：含檯面 寬 59.8 x 深 60 x 高 79.5–80.5 cm；移除檯面 寬 59.8 x 深 57.2 x 高 76.5–77.5 cm",
      "尺寸補充：高度含 0–1 cm 可調腳",
      "安裝空間：最低開孔 寬 60 x 深 58 x 高 76.8 cm；機腳升高時開孔高度同步增加，門全開深度 116.2 cm",
      "重量：查不到",
      "220V / 60Hz、1720W；進水壓力 0.03–1MPa",
      "離子軟水系統、不鏽鋼內腔、三層過濾網；定期清洗濾網與噴淋臂，使用洗碗機專用清潔劑、亮光劑與軟化鹽"
    ],
    "description": "W32 是海爾台灣現售 16 人份獨嵌兩用洗碗機。去除檯面後機高可降至 76.5cm，增加較低中式廚櫃的安裝選擇，並提供少量餐具分層洗及自動開門乾燥。",
    "pros": [
      "去檯面後 76.5–77.5cm 可調高度，適合評估較低廚櫃空間",
      "16 人份容量、可調碗籃與單層洗兼顧聚餐與少量餐具",
      "台灣代理明示 220V／60Hz、原廠售後與完整安裝手冊"
    ],
    "cons": [
      "須另備 220V 接地電源、進排水與安裝費，非免安裝桌上機",
      "官方可核實的尺寸完整，但尚無可信淨重資料，搬運前須向供應商確認",
      "自動開門需評估檯面防潮與門前淨空；官方授權服務目前限台灣本島"
    ],
    "bestFor": "廚櫃偏低、能配置220V供電，且想兼顧大容量與少量分層洗的家庭。",
    "recommendation": "以低機身嵌入安裝及分層洗補充既有H500的使用場景；W32、H500與另未收錄的H600仍在官網並列，不宣稱W32直接取代或舊款停產。先丈量開孔、門前淨空、排水與電源，再確認完整安裝報價。",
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
      "checkedAt": "2026-09-09",
      "note": "已查momo exact新品現價、FindPrice exact-model比價及LBJ exact價格入口。momo今日原頁28800；搜尋索引的26496是舊限時折後價，無可復現日期區間；FindPrice列酷澎28000、KW蝦皮26500、Yahoo/momo28800屬現價且低價原頁條件未核實。LBJ逾時。沒有具明確歷史日期與同安裝範圍的可靠最低紀錄，不以現價或預購文轉述推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-09",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HDWE16-58GY3TW\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22HDWE16-58GY3TW%22",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HDWE16-58GY3TW\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22HDWE16-58GY3TW%22",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HDWE16-58GY3TW\"",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22HDWE16-58GY3TW%22",
          "targetHost": "dcard.tw"
        }
      ],
      "auditQueries": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"海爾 W32\" 故障 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22%E6%B5%B7%E7%88%BE%20W32%22%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 86,
    "voltage": "220V / 60Hz、1720W；需合格接地插座及進排水",
    "warranty": "台灣公司貨，全機保固1年；發票日起算，性能故障含零件及服務工費，依官方條款；授權服務限台灣本島。",
    "tags": [
      "16人份",
      "獨嵌兩用",
      "低櫃安裝",
      "分層洗",
      "自動開門",
      "220V",
      "台灣公司貨"
    ]
  },
  {
    "id": "dishwasher-bosch-sms8zci02x",
    "category": "dishwasher",
    "rank": 32,
    "budget": "premium",
    "channel": "tw",
    "brand": "Bosch",
    "model": "SMS8ZCI02X",
    "name": "8系列14人份獨立式沸石洗碗機（台灣110V版）",
    "topPick": false,
    "price": {
      "currency": "TWD",
      "amount": 73900,
      "converted": 73900,
      "basis": "retailer_current",
      "confidence": "2026-12-01 核對原商品主區公開價與供貨條件",
      "note": "2026-12-01 PChome 同SMS8ZCI02X公開價NT$73,900，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMBR13A900KIVV7/000001_1790912458.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR13-A900KIVV7",
    "buyLabel": "PChome 24h購物（廠商出貨／原廠派裝）",
    "installation": {
      "status": "not_stated",
      "note": "所選PChome頁寫原廠派裝，但可讀條款未明示基本安裝是否全含價；改櫃輕裝修僅新竹(含)以北且費用由師傅報價，水電、開孔、拆櫃與追加材料先確認。"
    },
    "specs": [
      "類型：8系列60cm獨立式；14人份；德國製造",
      "乾燥：DesertDry沸石與熱能交換；本型號未配AirDry+自動開門",
      "清洗：蒸汽預洗、ExtraCleanZone強效潔淨區、AquaStop防漏水",
      "碗籃：Max Flex Pro；超彈性刀叉抽屜；上籃3段調整",
      "經濟程序：9.5L；噪音42dB／夜間40dB",
      "操作：全彩TFT繁中介面、Home Connect、白光內部照明",
      "尺寸：寬 60 x 深 60 x 高 84.5 cm",
      "重量：51.7 kg",
      "安裝空間：門開90度總深115.5cm；上蓋可移除30mm，進排水、插頭與施工空間另確認",
      "電壓／頻率：110V／60Hz；1100W／10A，須確認接地與供電迴路"
    ],
    "description": "以沸石乾燥、蒸汽預洗及中式碗籃增加高階獨立式選擇。官方商城仍殘留9月預購與10月到貨文案，本卡供貨以已核對的PChome同型號新品頁為準；廠商配送交期與安裝費另行確認。",
    "pros": [
      "沸石乾燥、蒸汽預洗與強效潔淨區，適合鍋具與較難清理的餐具",
      "14人份、可調碗籃及繁中TFT介面",
      "台灣110V／60Hz版本與原廠全機2年保固可核對"
    ],
    "cons": [
      "售價高，另有官方百貨通路活動價，須分別確認條件與安裝費",
      "51.7kg且門全開深115.5cm；需預留搬運、開門與水電空間",
      "本型號沒有AirDry+自動開門；查無可靠上市日與歷史最低價"
    ],
    "bestFor": "有60cm洗碗機空間，重視沸石乾燥、鍋具清潔與台灣原廠售後的家庭。",
    "recommendation": "高階獨立式比較款：增加沸石乾燥與蒸汽預洗選項；原有31款保留。購前請現場丈量開門空間，分開確認通路價格、交期及基本安裝範圍。",
    "score": 89,
    "voltage": "台灣官方規格110V／60Hz、1100W／10A；確認接地插座、迴路與進排水",
    "warranty": "Bosch台灣官方規格與所選PChome頁均明示全機2年原廠保固；耗材與安裝追加依條款",
    "tags": [
      "14人份",
      "獨立式",
      "沸石乾燥",
      "蒸汽預洗",
      "110V",
      "Home Connect"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 73900,
      "currency": "TWD",
      "converted": 73900,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBR13-A900KIVV7",
      "sourceTitle": "Lowcast 比價趨勢：PChome BOSCH 博世 14人份 獨立式沸石洗碗機(SMS8ZCI02X)",
      "evidenceSnippet": "Lowcast 同一刊登 DMBR13-A900KIVV7 於 2026-11-13 收盤價為 NT$73,900。當日 PChome 同 SKU 公開價格同值，API Qty 10。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-16",
      "note": "同型號新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"SMS8ZCI02X\" site:mobile01.com",
          "queryUrl": "https://www.bing.com/search?q=%22SMS8ZCI02X%22%20site%3Amobile01.com"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"SMS8ZCI02X\" site:ptt.cc",
          "queryUrl": "https://www.bing.com/search?q=%22SMS8ZCI02X%22%20site%3Aptt.cc"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"SMS8ZCI02X\" site:reddit.com",
          "queryUrl": "https://www.bing.com/search?q=%22SMS8ZCI02X%22%20site%3Areddit.com"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "\"SMS8ZCI02X\" site:dcard.tw",
          "queryUrl": "https://www.bing.com/search?q=%22SMS8ZCI02X%22%20site%3Adcard.tw"
        }
      ]
    }
  },
  {
    "id": "dishwasher-electrolux-eff5581sxa",
    "category": "dishwasher",
    "rank": 33,
    "budget": "premium",
    "channel": "tw",
    "brand": "Electrolux",
    "model": "EFF5581SXA",
    "name": "極淨呵護500系列15人份獨立式洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 37777,
      "converted": 37777,
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-12 原商品配送主區明示預購；配送資訊；廠商出貨；本商品不受24h到貨限制；預購；預計出貨日 2026/12/14 - 2026/12/16；可宅配到府；。保留先前參考價，不作為可購現價或史低。 本卡TWD 37777保留為先前參考價，實際金額、選定版本與交期請向原通路確認。",
      "basis": "retailer_current"
    },
    "installation": {
      "status": "included_basic",
      "note": "本PChome原廠通路標示含基本安裝與免費場勘；櫥櫃修改、電路／接地、給排水延伸、樓層與特殊施工是否加價須由場勘報價。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBH1QA900I2KMQ/000001_1789972047.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBH1Q-A900I2KMQ",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "類型：60公分獨立式，15人份",
      "SpaceFlex中式碗籃；第三層餐具抽屜與可調整碗籃",
      "SoftGrips／SoftSpikes玻璃杯保護；衛生殺菌洗程",
      "AirDry自動開門自然風乾；需預留門前及櫥櫃散熱空間",
      "SatelliteClean 360°衛星環形噴水臂",
      "尺寸：寬 59.8 x 深 60.3 x 高 85 cm",
      "重量：42.5 kg",
      "電壓／頻率：110V／50–60Hz；額定800W",
      "標示用水量：11L；噪音44dB",
      "給排水：冷水或最高60°C熱水進水；排水管1.8m",
      "安裝：含上蓋寬60×深60.3×高85–86.5cm；不含上蓋高82–83.5cm，須依官方安裝指南場勘"
    ],
    "description": "既有300系列之外補入台灣現售的500系列15人份選項，強化中式碗籃、餐具配置與玻璃杯固定；官方仍同列EFF3360VWB／EFF3560VXB，因此保留舊款，不宣稱它們停產或被直接替代。",
    "pros": [
      "具台灣110V供電、官方尺寸與淨重證據",
      "中式碗籃及餐具抽屜有利放置家用深碗與筷匙",
      "本通路含基本安裝、免費場勘及台灣原廠2年保固"
    ],
    "cons": [
      "完整開門空間、給排水與接地需先場勘",
      "需定期補充軟化鹽、光潔劑並清洗濾網",
      "額定人份與用水量依測試洗程，實際裝載中式鍋具會減少餐具量"
    ],
    "bestFor": "想在既有入門300系列之上比較中式碗籃與較彈性餐具配置的家庭。",
    "recommendation": "伊萊克斯500系列升級選項；先確認供貨與交期、基本安裝方案、門前淨空與櫥櫃、給排水及電源條件。",
    "score": 87,
    "voltage": "台灣110V／50–60Hz；800W，需符合原廠接地、電源及給排水要求。",
    "warranty": "台灣原廠2年免費保修，依官方保固條款及購買憑證；安裝工程、耗材、誤用與非授權通路不在一般保固範圍。",
    "tags": [
      "15人份",
      "中式碗籃",
      "自動開門",
      "台灣原廠保固"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 36777,
      "currency": "TWD",
      "converted": 36777,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBH1Q-A900I2KMQ",
      "sourceTitle": "Electrolux EFF5581SXA 原商品頁",
      "evidenceSnippet": "2026-11-19 PChome DMBH1Q-A900I2KMQ 原商品主區公開價 NT$36,777，購買按鈕可用，API Qty 20，商品主區活動 11/18 至 11/30。會員券、點數與卡回饋未計入。 活動 PR26111800146902（任選1件折$2,111）至 2026-11-30T23:59:59+08:00。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-19",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員特價與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"EFF5581SXA\" site:mobile01.com",
          "queryUrl": "https://www.bing.com/search?q=%22EFF5581SXA%22%20site%3Amobile01.com"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"EFF5581SXA\" site:ptt.cc",
          "queryUrl": "https://www.bing.com/search?q=%22EFF5581SXA%22%20site%3Aptt.cc"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"EFF5581SXA\" site:reddit.com",
          "queryUrl": "https://www.bing.com/search?q=%22EFF5581SXA%22%20site%3Areddit.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-electrolux-eff7591sxa",
    "category": "dishwasher",
    "rank": 34,
    "budget": "premium",
    "channel": "tw",
    "brand": "Electrolux",
    "model": "EFF7591SXA",
    "name": "極淨呵護700系列15人份獨立式洗碗機",
    "price": {
      "currency": "TWD",
      "amount": 47777,
      "converted": 47777,
      "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-12 原商品配送主區明示預購；配送資訊；廠商出貨；本商品不受24h到貨限制；預購；預計出貨日 2026/12/14 - 2026/12/16；可宅配到府；。保留先前參考價，不作為可購現價或史低。 本卡TWD 47777保留為先前參考價，實際金額、選定版本與交期請向原通路確認。",
      "basis": "retailer_current"
    },
    "installation": {
      "status": "included_basic",
      "note": "本PChome原廠通路標示含基本安裝與免費場勘；櫥櫃修改、電路／接地、給排水延伸、樓層與特殊施工是否加價須由場勘報價。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBH1QA900I20R4/000001_1789971238.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBH1Q-A900I20R4",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "類型：60公分獨立式，15人份",
      "SpaceFlex中式碗籃；第三層餐具抽屜與可調整碗籃",
      "SoftGrips／SoftSpikes玻璃杯保護；衛生殺菌洗程",
      "AirDry自動開門自然風乾；需預留門前及櫥櫃散熱空間",
      "SatelliteClean 360°衛星環形噴水臂",
      "尺寸：寬 59.6 x 深 60 x 高 85 cm",
      "重量：36 kg",
      "電壓／頻率：110V／60Hz；額定800W",
      "標示用水量：10.5L；噪音46dB",
      "給排水：冷水或最高60°C熱水進水；排水管1.8m",
      "安裝：台灣產品頁要求嵌櫃預留61cm寬；含上蓋高85–86.5cm，不含上蓋高82–83.5cm，須依官方安裝指南場勘"
    ],
    "description": "既有300系列之外補入台灣現售的700系列15人份選項，強化中式碗籃、餐具配置與玻璃杯固定；官方仍同列EFF3360VWB／EFF3560VXB，因此保留舊款，不宣稱它們停產或被直接替代。",
    "pros": [
      "具台灣110V供電、官方尺寸與淨重證據",
      "中式碗籃及餐具抽屜有利放置家用深碗與筷匙",
      "本通路含基本安裝、免費場勘及台灣原廠2年保固"
    ],
    "cons": [
      "完整開門空間、給排水與接地需先場勘",
      "需定期補充軟化鹽、光潔劑並清洗濾網",
      "額定人份與用水量依測試洗程，實際裝載中式鍋具會減少餐具量"
    ],
    "bestFor": "想在既有入門300系列之上比較中式碗籃與較彈性餐具配置的家庭。",
    "recommendation": "伊萊克斯700系列升級選項；先確認供貨與交期、基本安裝方案、門前淨空與櫥櫃、給排水及電源條件。",
    "score": 88,
    "voltage": "台灣110V／60Hz；800W，需符合原廠接地、電源及給排水要求。",
    "warranty": "台灣原廠2年免費保修，依官方保固條款及購買憑證；安裝工程、耗材、誤用與非授權通路不在一般保固範圍。",
    "tags": [
      "15人份",
      "中式碗籃",
      "自動開門",
      "台灣原廠保固"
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
      "note": "已人工查PChome exact新品公開價、台灣官方現售頁及FindPrice／飛比完整型號價格搜尋。比價頁只有現價索引且擷取日期有差異，未取得可確認的同型號可信新品歷史最低價時間點；不以今日現價推定史低。遠東百貨2026母親節DM明列過往55800元活動，但本次現價已更低，該DM不能證明歷史最低價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"EFF7591SXA\" site:mobile01.com",
          "queryUrl": "https://www.bing.com/search?q=%22EFF7591SXA%22%20site%3Amobile01.com"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"EFF7591SXA\" site:ptt.cc",
          "queryUrl": "https://www.bing.com/search?q=%22EFF7591SXA%22%20site%3Aptt.cc"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"EFF7591SXA\" site:reddit.com",
          "queryUrl": "https://www.bing.com/search?q=%22EFF7591SXA%22%20site%3Areddit.com"
        }
      ]
    }
  },
  {
    "id": "dishwasher-bosch-smi6ecs00x",
    "category": "dishwasher",
    "brand": "Bosch",
    "model": "SMI6ECS00X",
    "name": "6系列14人份半嵌式自動開門洗碗機（台灣110V版）",
    "rank": 35,
    "budget": "premium",
    "channel": "tw",
    "topPick": false,
    "price": {
      "currency": "TWD",
      "amount": 55620,
      "converted": 55620,
      "basis": "retailer_current",
      "confidence": "2026-10-24實讀momo exact-model公開促銷價55,620；原始主商品goodsTypeInfo goodsNum為1，直接購買與加入購物車按鈕可見且無disabled，沒有預購或已售完文字。未扣信用卡、回饋或優惠券。"
    },
    "image": "https://media3.bsh-group.com/Product_Shots/5120x/27963853_SMI6ECS00X_STP_def.webp",
    "buyUrl": "https://www.momoshop.com.tw/TP/TP0002980/goodsDetail/TP00029800000364",
    "buyLabel": "momo購物網 mo店+（廠商宅配／含標準安裝）",
    "installation": {
      "status": "included_basic",
      "note": "所選momo exact-model頁明示含標準安裝；半嵌需自備門板，門板施工非標準安裝、費用另計。提供免費到府場勘、約7工作天安排；如分次配送安裝或現場環境尚未備妥造成空趟，可能收取1,100元。櫃體、水電、排水、搬運與材料加價依原頁及場勘報價確認，配送限台灣本島。"
    },
    "specs": [
      "類型：6系列60cm半嵌式；需搭配櫥櫃門板；14人份",
      "乾燥：AirDry+自動開門、熱能交換裝置；非沸石烘乾",
      "清洗：蒸汽預洗、Extra CleanZone強效潔淨區、AquaStop自動防漏水",
      "碗籃：Max Flex、刀叉抽屜；上籃3段高度調整",
      "經濟程序耗水9.5L；噪音46dB；Home Connect智慧物聯",
      "尺寸：寬 59.8 x 深 57.3 x 高 81.5 cm",
      "重量：36 kg",
      "安裝：高81.5–87.5cm、寬至少60cm；官方安裝深55cm，機身深57.3cm且開門90度總深115cm，門板2.5–8.5kg，管線與插頭空間須依圖現場確認",
      "電壓／頻率：110V／60Hz；1100W／10A；需接地與進排水"
    ],
    "description": "以自動開門、蒸汽預洗與強效潔淨區補足Bosch 6系列半嵌選項，外露操作面板便於查看狀態。官方商城仍殘留9月預購通知，本卡供貨與55,620元以今日已核對的momo同款頁為準，約配日期由通路確認。",
    "pros": [
      "14人份、AirDry+自動開門與蒸汽預洗，功能比4系列半嵌款完整",
      "官方110V／60Hz、機身尺寸與36kg淨重可獨立核對",
      "所選momo頁明列2年保固與標準安裝"
    ],
    "cons": [
      "需規劃60cm櫃位、櫥櫃門板及開門後115cm總深",
      "需自備門板，門板施工另計；分次配送安裝或環境未備妥可能產生1,100元空趟費",
      "未找到可靠上市日期與歷史最低價；非沸石烘乾"
    ],
    "bestFor": "裝修時可預留半嵌櫃位，重視自動開門、油汙預洗、台灣110V與在地保固的家庭。",
    "recommendation": "6系列半嵌式功能比較款：相較4系列增加蒸汽預洗與強效潔淨區，並保留外露操作面板；購前核對門板、管線、開門與加價施工條件。",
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
      "checkedAt": "2026-10-24",
      "note": "今日查momo同型號公開55,620、Bosch官方61,800、格蘭登限時49,500，以及FindPrice與飛比exact-model價格搜尋。來源僅提供目前報價；未取得可重現、帶歷史日期且符合新品與同版條件的最低價時間點，不把當日最低觀察價或比價快取當史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-24",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"SMI6ECS00X\" site:mobile01.com",
          "queryUrl": "https://www.bing.com/search?q=%22SMI6ECS00X%22%20site%3Amobile01.com"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"SMI6ECS00X\" site:ptt.cc",
          "queryUrl": "https://www.bing.com/search?q=%22SMI6ECS00X%22%20site%3Aptt.cc"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"SMI6ECS00X\" site:reddit.com",
          "queryUrl": "https://www.bing.com/search?q=%22SMI6ECS00X%22%20site%3Areddit.com"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "\"SMI6ECS00X\" site:dcard.tw",
          "queryUrl": "https://www.bing.com/search?q=%22SMI6ECS00X%22%20site%3Adcard.tw"
        }
      ]
    },
    "score": 88,
    "voltage": "Bosch台灣官方110V／60Hz、1100W／10A；確認接地插座、迴路與進排水",
    "warranty": "Bosch台灣2026官方型錄與所選momo頁均明示全機2年；保留發票與機身序號，耗材及追加安裝依原廠／通路條款",
    "tags": [
      "14人份",
      "半嵌式",
      "AirDry+",
      "蒸汽預洗",
      "110V",
      "Home Connect"
    ]
  },
  {
    "id": "dishwasher-haier-h600",
    "category": "dishwasher",
    "rank": 36,
    "budget": "mid",
    "channel": "tw",
    "brand": "Haier",
    "model": "HDWE16-46SC6SA",
    "name": "H600 16人份自動開門變頻獨嵌兩用洗碗機",
    "topPick": false,
    "price": {
      "currency": "TWD",
      "amount": 23040,
      "converted": 23040,
      "basis": "retailer_current",
      "confidence": "2026-12-10 核對原商品主區公開價與供貨條件",
      "note": "2026-12-10 PChome 同HDWE16-46SC6SA公開價NT$23,040，未另扣個人券、點數與信用卡回饋。"
    },
    "installation": {
      "status": "excluded",
      "note": "所選PChome方案不含安裝；基本安裝費另計NT$2000。櫥櫃修改、專用電路／接地、給排水、插座、材料與特殊搬運依場勘報價；保固限使用自來水，配送及安裝須由專人電話約定。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMBR25A900IUN3O/000001_1747968613.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBR25-A900IUN3O",
    "buyLabel": "PChome 24h購物（不含安裝／約配）",
    "specs": [
      "類型：60cm獨嵌兩用式；16人份",
      "洗淨：變頻水泵、微蒸氣洗淨與髒污感應自動洗滌",
      "乾燥：洗程結束自動開門，需預留門前及櫥櫃防潮空間",
      "操作：觸控面板；8大洗程與5項附加功能",
      "碗籃：可調式上籃與餐具托盤",
      "尺寸：寬 59.8 x 深 60 x 高 85 cm",
      "重量：50 kg",
      "電壓／頻率：230V／60Hz；1900W／10A，須由授權技師核對現場專用迴路與接地",
      "經濟程序：耗水9.5L／耗電0.769kWh；條件依原廠測試洗程",
      "給排水：進水壓力0.03–1MPa；排水管一段需抬至距機底40–85cm，勿夾折管線",
      "安裝：完整機身高85cm；可移除上蓋作櫥下安裝，櫃位依原廠圖場勘，側面至少1mm、後方至少10mm，電源插頭須可及；不含基本安裝"
    ],
    "description": "以16人份、觸控面板及自動開門補入海爾獨嵌兩用比較款。官方仍同列H500、W32與22套BK5／BK6，沒有把新款並列當作舊款已停產或直接替代。",
    "pros": [
      "16人份與可調式碗籃適合家庭鍋碗集中清洗",
      "官方同型號說明書可核對60Hz、機身尺寸與50kg淨重",
      "台灣代理產品，所選通路列一年保固與授權服務聯繫方式"
    ],
    "cons": [
      "230V額定供電需先由授權技師確認住宅電路，不能接110V插座",
      "所選價格不含基本安裝2000元，櫃體及水電追加施工另計",
      "自動開門需預留動線及檯面防潮；尚無可靠上市日與史低"
    ],
    "bestFor": "已有可配置專用電源與給排水空間，想比較16人份自動開門洗碗機的家庭。",
    "recommendation": "16人份獨嵌比較款；將機價、基本安裝與現場水電櫥櫃費用一起估算，再由授權技師核對230V供電、門前淨空及防潮。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 23040,
      "currency": "TWD",
      "converted": 23040,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBR25-A900IUN3O",
      "sourceTitle": "Haier HDWE16-46SC6SA 原商品頁",
      "evidenceSnippet": "2026-12-10 原商品主標題：16人份 變頻獨嵌兩用洗碗機H600(HDWE16-46SC6SA 不含安裝)；PChome DMBR25-A900IUN3O 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 2；採公開價 NT$23,040。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-10",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-28",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"HDWE16-46SC6SA\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22HDWE16-46SC6SA%22"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"HDWE16-46SC6SA\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22HDWE16-46SC6SA%22"
        }
      ]
    },
    "score": 85,
    "voltage": "230V／60Hz、1900W／10A；台灣代理官方規格，安裝前由授權技師核對專用電源、接地與給排水，不能接110V插座。",
    "warranty": "所選PChome exact-model頁列1年保固，保固種類標為「其他」；台灣代理秉創負責授權銷售、保固及維修，服務限台灣本島、保固限自來水，依憑證與正式條款。諮詢02-2222-9829、報修0800-288-929。",
    "tags": [
      "16人份",
      "獨嵌兩用",
      "自動開門",
      "需專用電源"
    ]
  },
{
  "id": "dishwasher-sakura-e7683",
  "rank": 37,
  "topPick": false,
  "brand": "SAKURA",
  "model": "E7683",
  "name": "櫻花E7683 14人份半嵌式自動開門洗碗機",
  "image": "https://buy.sakura.com.tw/media/9444/E7683.png",
  "price": {
    "currency": "TWD",
    "amount": 28350,
    "converted": 28350,
    "basis": "retailer_current",
    "confidence": "2026-12-12 核對原刊登供貨條件，金額保留為先前參考價",
    "note": "2026-12-12 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 28350保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
  },
  "channel": "tw",
  "buyLabel": "PChome（當日價格／供貨待確認）",
  "buyUrl": "https://24h.pchome.com.tw/prod/DPAL33-A900GOSS8",
  "specs": [
    "類型：60cm半嵌式洗碗機；不含門板與踢腳板",
    "容量：14人份；上中下三層中式碗盤籃架",
    "清洗／乾燥：8段洗程、最高70°C；AI髒污偵測、自動開門通風乾燥",
    "噪音：45dB；三組噴水臂",
    "安全：AquaStop自動偵測漏水；304不鏽鋼內層",
    "尺寸：寬 59.8 x 深 57 x 高 81.5 cm",
    "重量：45.5 kg",
    "電壓／頻率：110V／60Hz；1000W／9.5A",
    "給排水：進水壓力0.04–1.0MPa；需接進水、排水及接地電源",
    "安裝：半嵌固定機體、門片依原廠孔位與重量配製，預留自動開門空間"
  ],
  "description": "E7683是櫻花當代14人份三層半嵌機，較既有E7682增加自動開門乾燥與大容量配置。官網同時列E7682，不以新版存在推定舊款停產。",
  "pros": [
    "三層14人份，筷匙與鍋具配置較彈性",
    "自動開門乾燥、45dB，台灣原廠售後",
    "原手冊完整列尺寸、45.5kg及110V60Hz"
  ],
  "cons": [
    "需另外配門板、踢腳板及櫥櫃改裝，基本安裝不包含所有工程",
    "沒有獨立熱風烘乾；自動開門需注意幼兒、走道與廚房環境",
    "未找到可信明確首發日期及同配置歷史最低點"
  ],
  "bestFor": "可改造60cm廚櫃、希望三層14人份與自動開門的家庭。",
  "recommendation": "自動開門半嵌補充款：以門片施工與總安裝費一起比較，依實際餐具量核14人份容量；保留仍有官方目錄的E7682。",
  "voltage": "110V／60Hz、1000W／9.5A；官方E7683所鏈原說明書性能表明列，須接地專用插座。",
  "warranty": "台灣櫻花原廠；exact所鏈說明書保證卡明示自購買日起保固一年、正常使用到府檢修；營業/商業租賃/第三人維修、人為與天災損壞除外。保存購買憑證、安裝日期與經銷章，耗材依原廠條款。",
  "score": 85,
  "budget": "mid",
  "tags": [
    "半嵌式",
    "14人份",
    "自動開門",
    "三層",
    "110V",
    "台灣原廠"
  ],
  "category": "dishwasher",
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
    "checkedAt": "2026-11-04",
    "note": "實讀FindPrice/Feebee E7683，同款報價28350/31500與其他店價，未有可信日期化歷史低點；排除E7682、E7783、未含安裝與不同門片套組混用，主價28350不直接推為史低。"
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
        "query": "site:mobile01.com \"E7683\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22E7683%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"E7683\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22E7683%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97)"
      }
    ]
  },
  "installation": {
    "status": "included_basic",
    "note": "此PChome方案送標準安裝，不含門板與踢腳板；偏遠山區不含，現場管線、櫥櫃修改、面板與耗材另計，須核對專用接地插座/進排水及開門空間。"
  }
},
{
  "id": "dishwasher-panasonic-np-tmb1k5-1h",
  "category": "dishwasher",
  "brand": "Panasonic",
  "model": "NP-TMB1K5-1H",
  "name": "Panasonic NP-TMB1K5-1H 6人份觸控桌上型洗碗機",
  "rank": 38,
  "topPick": false,
  "budget": "mid",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 21807,
    "converted": 21807,
    "basis": "retailer_current",
    "confidence": "PChome 2026-11-12 exact-model 公開價；有正值 Price.Low 時優先於 Price.P",
    "note": "2026-11-12 PChome 原 SKU 公開價 NT$21807，API Qty 1；個人券、點數、信用卡回饋及配送安裝費另計。"
  },
  "image": "https://panasonic.scene7.com/is/image/Panasonic/ast-3619244?fmt=png-alpha&wid=644&hei=644",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMBR24-A900KN2DX",
  "buyLabel": "PChome 24h（含標準安裝）",
  "specs": [
    "類型：6人份桌上型洗碗機；全平面觸控面板",
    "容量：依標準餐具39件；4組獨立洗臂與24個噴射孔",
    "清洗／乾燥：9項洗程、AI-ECONAVI；最高80°C、可獨立熱循環烘乾",
    "淨存：nanoe X最長30天，依官方指定試驗條件，仍須定期清潔",
    "尺寸：寬 55 x 深 34.4 x 高 59.8 cm",
    "開門尺寸：寬 55 x 深 57.9 x 高 59.8 cm",
    "重量：20 kg",
    "電壓／頻率：110V／60Hz；1180W",
    "給排水／耗材：需接進排水與接地電源；專用洗劑/軟化鹽，不能用一般洗碗精",
    "配件：電源線1.6m、進水管1.6m、排水管1m、三通接頭及墊片/夾具；指定水龍頭另購"
  ],
  "description": "Panasonic台灣當代目錄明列新款NP-TMB1K5-1H，保留六人份薄型桌上配置，新增全平面觸控、小置物籃與最長30天淨存；舊NP-K1YWHR2TW同時在官方目錄，不推定停產。",
  "pros": [
    "34.4cm機身深度，六人份桌上配置適合不改廚櫃的家庭",
    "110V60Hz、1180W與20kg均有台灣官方exact規格",
    "相較舊款新增觸控與小物籃，通路提供公司貨一年保固及標準安裝"
  ],
  "cons": [
    "開門深度57.9cm，仍需確認檯面承重、散熱及進排水",
    "標準安裝不含水電改線/鑽孔/超長管及部分拆運費",
    "上市時間只確認2026年；新款長期使用資料仍少，淨存效果有試驗條件"
  ],
  "bestFor": "檯面可容納55cm寬、希望六人份洗烘與較長淨存的小家庭。",
  "recommendation": "新版桌上型補充款：先量開門深度與接水條件，再評估餐具39件的實際可用容量。",
  "releaseDate": "2026",
  "historicalLow": {
    "status": "found",
    "amount": 21474,
    "currency": "TWD",
    "converted": 21474,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBR24-A900KN2DX",
    "sourceTitle": "Lowcast 比價趨勢：PChome Panasonic 國際牌 6人份桌上型洗碗機【NP-TMB1K5-1H】",
    "evidenceSnippet": "Lowcast 同一刊登 DMBR24-A900KN2DX 於 2026-11-05 收盤價為 NT$21,474。當日 PChome 同 SKU 公開價格同值，API Qty 2。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-11-16",
    "note": "同型號新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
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
        "query": "\"NP-TMB1K5-1H\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22NP-TMB1K5-1H%22+site%3Amobile01.com"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"NP-TMB1K5-1H\" site:ptt.cc",
        "queryUrl": "https://www.google.com/search?q=%22NP-TMB1K5-1H%22+site%3Aptt.cc"
      }
    ]
  },
  "score": 86,
  "voltage": "110V／60Hz、1180W；台灣官方exact規格表明示，需依安裝說明接地供電。",
  "warranty": "台灣公司貨原廠保固1年；PChome 24h（含標準安裝）原頁exact商品規格與原廠保固證明已Native核對，保存購買憑證，耗材與額外施工依原廠及安裝條款。",
  "tags": [
    "桌上型",
    "6人份",
    "110V",
    "30天淨存",
    "觸控面板",
    "台灣公司貨"
  ],
  "installation": {
    "status": "included_basic",
    "note": "利用原箱附零件完成的標準安裝；不含鑽孔、挖洞、水電改線、超長管材、舊機拆機300及額外樓層搬運，空趟500–1200；偏遠地區與外島不送。出貨通常3–7工作天聯絡約定，非24h保證。"
  }
},
{
  "id": "dishwasher-panasonic-np-bxw1m6-1h",
  "category": "dishwasher",
  "brand": "Panasonic",
  "model": "NP-BXW1M6-1H",
  "name": "Panasonic NP-BXW1M6-1H 15人份全嵌式洗碗機",
  "rank": 39,
  "topPick": false,
  "budget": "premium",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 44010,
    "converted": 44010,
    "basis": "retailer_current",
    "confidence": "2026-11-04T15:58:32.102Z Native原始主購區：主品號15855420、完整NP-BXW1M6-1H；限時折後44010／促銷48900、滿1件享9折；數量1、庫存低於2組。截圖可見主購區直接購買與放入購物車按鈕啟用，非右側購物車結帳入口。主規格1年保固、含標準安裝，門片另購。",
    "note": "公開單件9折已反映主價44010，庫存低於2組且主購買按鈕可用；含標準安裝、不含門板，約配依廠商。 只採已顯示於主價的單件9折；活動說明無固定截止日，依即時頁面。未扣mo卡、點數、折價券或分期回饋。"
  },
  "image": "https://panasonic.scene7.com/is/image/Panasonic/ast-3092347?fmt=png-alpha&wid=644&hei=644",
  "buyUrl": "https://www.momoshop.com.tw/product/15855420",
  "buyLabel": "momo（含標準安裝、不含門板）",
  "specs": [
    "類型：15人份60cm全嵌式洗碗機；門板另購",
    "容量：上中下三層碗籃，中層三段高度可調",
    "清洗／乾燥：12項洗程、72°C洗淨、獨立熱循環烘乾；1–24小時預約",
    "淨存／感測：nanoe X最長30天、髒汙感測、去殘水；依官方試驗條件",
    "尺寸：本體 寬 59.8 x 深 55 x 高 77.5–83.5 cm；含選購門板 寬 59.8 x 深 57.5 x 高 77.5–83.5 cm",
    "重量：31 kg",
    "電壓／頻率：110V／60Hz；1160W",
    "安全／耗材：需接地與進排水；專用洗劑、軟化鹽及光潔劑，濾網須清潔",
    "選購：黑色NP-FKAKGJKTW／白色NP-FKABGJBTW玻璃門板另售；此價格不含門板"
  ],
  "description": "Panasonic台灣當代全嵌NP-BXW1M6-1H，具15人份、三層籃架、12洗程、30天淨存與110V60Hz配置；相較既有7天淨存/9洗程NP-2KTBGR1TW為功能升級並列款，舊款仍在官方目錄。",
  "pros": [
    "110V60Hz台灣電力，15人份三層與可調中籃",
    "12洗程、去殘水與獨立熱循環烘乾，長效淨存有明示條件",
    "原廠一年保固、含標準安裝方案可購"
  ],
  "cons": [
    "此44010方案不含門板，圖片黑色面板僅示意；櫃體/管線施工另估",
    "一名M01持有者設180分鐘烘乾時整體4–5小時，需取捨時間與材質擺放",
    "初次上市日期與同門板/安裝配置的可信歷史低點未查得"
  ],
  "bestFor": "正在規劃60cm櫥櫃、有較多鍋碗與110V電源的家庭。",
  "recommendation": "新版全嵌補充款：連門片、櫃體及拆機費比較總成本，依官方安裝圖預留調整腳、排氣及開門範圍。",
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
    "checkedAt": "2026-11-04",
    "note": "已讀FindPrice與Feebee的當期價/近期降幅並區分含門板、含安裝與分期。未核得同配置可信歷史最低日期；44010現價不可直接當史低。"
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
        "query": "site:mobile01.com (\"NP-BXW1M6-1H\" OR \"NP-BXW1M6\") (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com+%28%22NP-BXW1M6-1H%22+OR+%22NP-BXW1M6%22%29+%28%E5%95%8F%E9%A1%8C+OR+%E6%95%85%E9%9A%9C+OR+%E5%BF%83%E5%BE%97%29"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc (\"NP-BXW1M6-1H\" OR \"NP-BXW1M6\") (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc+%28%22NP-BXW1M6-1H%22+OR+%22NP-BXW1M6%22%29+%28%E5%95%8F%E9%A1%8C+OR+%E6%95%85%E9%9A%9C+OR+%E5%BF%83%E5%BE%97%29"
      }
    ]
  },
  "score": 87,
  "voltage": "110V／60Hz、1160W；台灣官方exact規格表明示，需依安裝說明接地供電。",
  "warranty": "台灣公司貨原廠保固1年；momo（含標準安裝、不含門板）原頁exact商品規格與原廠保固證明已Native核對，保存購買憑證，耗材與額外施工依原廠及安裝條款。",
  "tags": [
    "全嵌式",
    "15人份",
    "110V",
    "三層",
    "獨立熱循環烘乾",
    "台灣公司貨"
  ],
  "installation": {
    "status": "included_basic",
    "note": "含標準安裝、不含門片需另購；舊機拆機+300，勘場空趟500；廠商宅配，訂單確認後約定送貨。"
  }
},
{
  "id": "dishwasher-bosch-sms6ecw01x",
  "category": "dishwasher",
  "brand": "Bosch",
  "model": "SMS6ECW01X",
  "name": "6系列14人份獨立式蒸汽洗碗機（台灣110V版）",
  "rank": 40,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 54900,
    "converted": 54900,
    "basis": "retailer_current",
    "confidence": "2026-11-26 核對原商品主區及同一商品公開價和供貨條件",
    "note": "2026-11-26 PChome 同SMS6ECW01X公開價NT$54,900，未另扣個人券、點數與信用卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMBR13A900KEYFN/000001_1793352223.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMBR13-A900KEYFN",
  "buyLabel": "PChome",
  "installation": {
    "status": "included_basic",
    "note": "所選 PChome 頁明示台灣本島基本配送與標準安裝。場勘後另約送裝日期，樓層搬運、偏遠地區、額外進排水管、開孔與改櫃可加價，依原廠施工條款。"
  },
  "specs": [
    "類型：6系列60cm獨立式；14人份；德國製造",
    "乾燥：AirDry+自動開門與熱能交換節能烘乾",
    "清洗：蒸汽預洗、Extra CleanZone強效潔淨區、AquaStop防漏水",
    "碗籃：Max Flex；三層含刀叉抽屜；上籃3段調整",
    "經濟程序：9.5L；噪音46dB",
    "操作：LED觸按式、Home Connect、24小時預約",
    "尺寸：寬 60 x 深 60 x 高 84.5 cm",
    "重量：50.7 kg",
    "安裝空間：門開90度總深115.5cm；上蓋可移除30mm，預留進排水與插頭空間",
    "電壓／頻率：110V／60Hz；1100W／10A，須確認接地與供電迴路"
  ],
  "description": "Bosch 台灣 6 系列獨立式新機，將蒸汽預洗、強效潔淨區與 AirDry+ 自動開門結合在 60 cm 白色機身。PChome 將此型標為 SMS6HAW00X 後繼機種。",
  "pros": [
    "蒸汽預洗與指定區域強力水柱，適合清潔重油污餐具。",
    "14人份，三層含刀叉抽屜，上籃可調高度。",
    "台灣110V／60Hz、原廠全機2年保固，所選通路含標準安裝。"
  ],
  "cons": [
    "自動開門需預留前方及上方空間，門全開總深115.5cm。",
    "機身淨重50.7kg，需確認動線、接地與進排水。",
    "廠商配送須另約，偏遠地區及追加施工可能另收費。"
  ],
  "bestFor": "有60cm獨立式空間，重視蒸汽預洗、自動開門烘乾與台灣原廠派裝的家庭。",
  "recommendation": "可與同系列半嵌式 SMI6ECS00X 一起比較，依現場可用空間與門板配置選擇。下單前確認接地、進排水與開門空間。",
  "releaseDate": "2026",
  "historicalLow": {
    "status": "found",
    "amount": 44980,
    "currency": "TWD",
    "converted": 44980,
    "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1282624019&cgp=44980",
    "sourceTitle": "LBJ 比價撿便宜 歷史價格：樂天市場 KW廚房世界 Bosch SMS6ECW01X 60cm 110V 白色",
    "evidenceSnippet": "LBJ exact 樂天台灣 KW 廚房世界品項的歷史曲線於 2026-10-16 記錄 NT$44,980；商家原頁同為 SMS6ECW01X 台灣110V新品，主商品價格為 NT$44,980。",
    "sourceKind": "price_history",
    "confidence": "high",
    "checkedAt": "2026-11-12",
    "note": "採可回溯的同型號公開商品價，運送與安裝條件依原通路；未扣樂天券、點數或另列折後價。更低的 friDay 索引 NT$41,857 導回首頁，未取得原頁與公開折扣條件，排除。"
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
        "query": "\"SMS6ECW01X\" site:mobile01.com/topicdetail.php",
        "queryUrl": "https://www.google.com/search?q=%22SMS6ECW01X%22%20site%3Amobile01.com%2Ftopicdetail.php"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"SMS6ECW01X\" site:ptt.cc/bbs/",
        "queryUrl": "https://www.google.com/search?q=%22SMS6ECW01X%22%20site%3Aptt.cc%2Fbbs%2F"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "\"SMS6ECW01X\" site:dcard.tw/f/",
        "queryUrl": "https://www.google.com/search?q=%22SMS6ECW01X%22%20site%3Adcard.tw%2Ff%2F"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"SMS6ECW01X\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%22SMS6ECW01X%22%20site%3Areddit.com"
      }
    ]
  },
  "score": 87,
  "voltage": "台灣官方規格110V／60Hz、1100W／10A；確認接地插座、迴路與進排水",
  "warranty": "Bosch 台灣原廠全機2年保固，PChome 商品頁亦列原廠保固2年。",
  "tags": [
    "14人份",
    "獨立式",
    "自動開門",
    "蒸汽預洗",
    "110V",
    "Home Connect"
  ]
}
]);
})();
