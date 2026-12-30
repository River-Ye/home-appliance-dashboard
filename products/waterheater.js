(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("waterheater", [
  {
    "id": "waterheater-rinnai-rua-d1620wf",
    "category": "waterheater",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "Rinnai",
    "model": "RUA-D1620WF",
    "name": "Rinnai RUA-D1620WF 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 24000,
      "converted": 24000,
      "confidence": "台灣林內官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪來源讀取受限或未成功回應，現價及供貨尚未重新確認；金額保留為先前參考價，不能據頁面錯誤推定停產。"
    },
    "installation": {
      "status": "excluded",
      "note": "定價未含現場耗材；瓦斯別、排氣孔與管長須由合格技師確認"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAL3BA900K7E7I/000001_1783574994.jpg",
    "buyUrl": "https://www.rinnai.com.tw/Product/V3/413",
    "buyLabel": "台灣林內官方產品頁（來源待確認）",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：16 L/min（溫升 25°C）",
      "能效：能源效率第 2 級；熱效率 83%",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：寬 33 x 深 20 x 高 57.2 cm",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣；排氣管須依原廠規範施工",
      "安全裝置：熄火、過熱、空燒與連續使用 60 分鐘自動停止",
      "溫控／操作：35–60°C 數位恆溫；水量伺服器",
      "安裝／加價：定價未含現場耗材；瓦斯別、排氣孔與管長須由合格技師確認"
    ],
    "description": "家人洗澡時廚房偶爾也會開水，這款屋內強制排氣瓦斯熱水器以水量伺服器調節出水，溫升 25°C 時每分鐘可供 16 公升。",
    "descriptionSources": ["https://www.rinnai.com.tw/Product/V3/413"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "綜合推薦：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Rinnai RUA-D1620WF\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Rinnai%20RUA-D1620WF%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Rinnai RUA-D1620WF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Rinnai%20RUA-D1620WF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Rinnai RUA-D1620WF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Rinnai%20RUA-D1620WF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Rinnai RUA-D1620WF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Rinnai%20RUA-D1620WF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Rinnai RUA-D1620WF\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Rinnai%20RUA-D1620WF%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 96,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Rinnai 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "Rinnai",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-rinnai-rua-uc1628wf",
    "category": "waterheater",
    "rank": 2,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "Rinnai",
    "model": "RUA-UC1628WF",
    "name": "Rinnai RUA-UC1628WF 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 28600,
      "converted": 28600,
      "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "2026-12-14 高雄永興照明同款 RUA-UC1628WF 新品，桶裝瓦斯與天然瓦斯選項均顯示有庫存，單台 28,600 元。全聯較低的活動價未明示可選瓦斯別，未採用。"
    },
    "installation": {
      "status": "not_stated",
      "note": "通路提供宅配和到府安裝選項，未明示報價是否含基本安裝。請先核對瓦斯別、排氣施工、耗材及加價範圍。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAL48A900HJKFZ/000001_1717664058.jpg",
    "buyUrl": "https://www.168-lighting.com/products/uc1628",
    "buyLabel": "高雄永興照明（請選瓦斯別）",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：16 L/min（溫升 25°C）",
      "能效：能源效率第 2 級；瓦斯消耗量 32.1 kW",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：寬 35 x 深 18 x 高 57.5 cm",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣；下置式馬達",
      "安全裝置：熄火、過熱、空燒與連續使用 60 分鐘自動停止",
      "溫控／操作：35–60°C 數位恆溫；可外接浴室／廚房遙控器",
      "安裝／加價：基本安裝及耗材是否含在售價內須另詢，先確認排氣孔、管長與瓦斯別"
    ],
    "description": "有泡澡習慣，可在玻璃觸控面板設定浴缸湯量與水溫。這款 16 公升屋內強制排氣機種內建奈米氣泡產生器，還能選配多個溫控器。",
    "descriptionSources": ["https://www.rinnai.com.tw/Product/V3/395", "https://www.168-lighting.com/products/uc1628"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 22300,
      "currency": "TWD",
      "converted": 22300,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1222108290&cgp=28600",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 林內 RUA-UC1628WF 16L 天然氣 NG2 版",
      "evidenceSnippet": "Yahoo 購物中心 林內 RUA-UC1628WF 16L 天然氣 NG2 版（品號 11086931）。LBJ 價格歷史顯示，2024-06-04 的最低價為 NT$22,300。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-22",
      "note": "限原賣場標示的雲嘉以南天然氣 NG2 安裝方案，不能套用至 NG1 或桶裝瓦斯。管材與額外工程另計。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Rinnai RUA-UC1628WF\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Rinnai%20RUA-UC1628WF%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Rinnai RUA-UC1628WF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Rinnai%20RUA-UC1628WF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Rinnai RUA-UC1628WF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Rinnai%20RUA-UC1628WF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Rinnai RUA-UC1628WF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Rinnai%20RUA-UC1628WF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Rinnai RUA-UC1628WF\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Rinnai%20RUA-UC1628WF%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 96,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Rinnai 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "Rinnai",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-rinnai-rua-ud1620wf",
    "category": "waterheater",
    "rank": 3,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "Rinnai",
    "model": "RUA-UD1620WF",
    "name": "Rinnai RUA-UD1620WF 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 28000,
      "converted": 28000,
      "confidence": "台灣林內官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪來源讀取受限或未成功回應，現價及供貨尚未重新確認；金額保留為先前參考價，不能據頁面錯誤推定停產。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未含未列耗材；排氣與瓦斯管線須現勘"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAL47A900KAPIP/000001_1785726213.jpg",
    "buyUrl": "https://www.rinnai.com.tw/Product/V3/412",
    "buyLabel": "台灣林內官方產品頁（來源待確認）",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：16 L/min（溫升 25°C）",
      "能效：能源效率第 2 級",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：寬 33 x 深 20 x 高 57.2 cm",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣；排氣管不得排入室內或密閉天井",
      "安全裝置：熄火、過熱、空燒與異常燃燒保護",
      "溫控／操作：數位恆溫；多段火力調節",
      "安裝／加價：官方定價未含未列耗材；排氣與瓦斯管線須現勘"
    ],
    "description": "想讓浴室原有的蓮蓬頭也能流出含奈米氣泡的熱水，可選內建 UFB 的 16 公升強制排氣款，分段火排會調節火力。",
    "descriptionSources": ["https://www.rinnai.com.tw/Product/V3/412"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Rinnai RUA-UD1620WF\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Rinnai%20RUA-UD1620WF%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Rinnai RUA-UD1620WF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Rinnai%20RUA-UD1620WF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Rinnai RUA-UD1620WF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Rinnai%20RUA-UD1620WF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Rinnai RUA-UD1620WF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Rinnai%20RUA-UD1620WF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Rinnai RUA-UD1620WF\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Rinnai%20RUA-UD1620WF%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 96,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Rinnai 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "Rinnai",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-sakura-dh1693f",
    "category": "waterheater",
    "rank": 4,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "SAKURA",
    "model": "DH1693F",
    "name": "SAKURA DH1693F 瓦斯瞬熱式（FE 強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 24552,
      "converted": 24552,
      "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "Yahoo 自營 DH1693F 公開單件價 NT$24,552，未計入贈品、個人優惠或信用卡回饋。活動至 2027-01-01T02:59:59+08:00。下單時請依家中氣源選擇天然或桶裝瓦斯版本。"
    },
    "installation": {
      "status": "included_basic",
      "note": "含基本安裝，部分偏遠地區不配送，管材與額外施工依場勘報價。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPAL1NA900IFBZM/000001_1741319813.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10901858",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "類型：瓦斯瞬熱式（FE 強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：16 L/min（溫升 25°C）",
      "能效：能源效率第 2 級；瓦斯消耗量 33.1 kW",
      "安裝位置：室內或室外；仍須依 FE 排氣規範施工",
      "尺寸：寬 34.5 x 深 18.4 x 高 58 cm",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣",
      "安全裝置：熄火、過熱、空燒與風壓偵測",
      "溫控／操作：三種自動調溫模式；渦輪增壓數位恆溫",
      "安裝／加價：含基本安裝，部分偏遠地區不配送，管材與額外施工依場勘報價。"
    ],
    "description": "洗頭時偏好強勁水流，可留意這款搭載渦輪增壓的 16 公升強制排氣熱水器。四季溫提供三種自動調溫模式，方便依季節變換。",
    "descriptionSources": ["https://www.sakura.com.tw/Uploads/Catalog/6516c7d9-7c55-4723-8027-f224d2e65dd8/%E7%B6%B2%E8%B7%AF%E7%94%A8_SAKURA_%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84_%E7%94%9F%E6%B4%BB%E9%A4%A8_240418.pdf#search=DH1693F", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10901858"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 24552,
      "currency": "TWD",
      "converted": 24552,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1212623239&cgp=24552",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 SAKURA DH1693F 16 公升渦輪增壓熱水器",
      "evidenceSnippet": "Yahoo 購物中心 SAKURA DH1693F 16 公升渦輪增壓熱水器（品號 10901858）。LBJ 價格歷史顯示，2026-10-06 的最低價為 NT$24,552。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "Yahoo 自營含基本安裝，實際氣源與加裝工料另確認。歷史紀錄和品牌建議售價分列。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SAKURA DH1693F\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20DH1693F%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA DH1693F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20DH1693F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA DH1693F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20DH1693F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA DH1693F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20DH1693F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA DH1693F\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20DH1693F%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 95,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "SAKURA 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "SAKURA",
      "台灣瓦斯規格",
      "含基本安裝"
    ]
  },
  {
    "id": "waterheater-sakura-dh1670f",
    "category": "waterheater",
    "rank": 5,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "SAKURA",
    "model": "DH1670F",
    "name": "SAKURA DH1670F 瓦斯瞬熱式（FE 強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 20600,
      "converted": 20600,
      "confidence": "SAKURA 台灣官方產品型錄 exact-model 建議售價 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。"
    },
    "installation": {
      "status": "included_basic",
      "note": "建議售價含基本安裝，不含耗材及運送；低水壓可能加裝恆壓馬達"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAL1QA900JA0ND/000001_1759463671.png",
    "buyUrl": "https://www.sakura.com.tw/Uploads/Catalog/6516c7d9-7c55-4723-8027-f224d2e65dd8/%E7%B6%B2%E8%B7%AF%E7%94%A8_SAKURA_%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84_%E7%94%9F%E6%B4%BB%E9%A4%A8_240418.pdf#search=DH1670F",
    "buyLabel": "SAKURA 台灣官方產品型錄 exact-model 建議售價（來源待確認）",
    "specs": [
      "類型：瓦斯瞬熱式（FE 強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：16 L/min（溫升 25°C）",
      "能效：能源效率第 2 級；瓦斯消耗量 33.1 kW",
      "安裝位置：室內或室外；仍須依 FE 排氣規範施工",
      "尺寸：寬 34.5 x 深 15.8 x 高 49.3 cm",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣",
      "安全裝置：熄火、過熱、空燒與風壓偵測",
      "溫控／操作：四季溫與智慧水量；可選配有線溫控",
      "安裝／加價：建議售價含基本安裝，不含耗材及運送；低水壓可能加裝恆壓馬達"
    ],
    "description": "冬天進水偏冷，洗澡時常得來回轉動龍頭，這款 16 公升強制排氣機可透過四季溫與智慧水量調節出水，另可選配有線溫控器。",
    "descriptionSources": ["https://www.sakura.com.tw/Uploads/Catalog/6516c7d9-7c55-4723-8027-f224d2e65dd8/%E7%B6%B2%E8%B7%AF%E7%94%A8_SAKURA_%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84_%E7%94%9F%E6%B4%BB%E9%A4%A8_240418.pdf#search=DH1670F"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16686,
      "currency": "TWD",
      "converted": 16686,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1211576115&cgp=18990",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜PChome 24h 購物 SAKURA DH1670F 16 公升天然瓦斯強制排氣熱水器",
      "evidenceSnippet": "PChome 24h 購物 SAKURA DH1670F 16 公升天然瓦斯強制排氣熱水器（品號 DPAL33-A900G1JJM）。LBJ 價格歷史顯示，2025-06-18 的最低價為 NT$16,686。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "採 PChome 天然瓦斯版送標準安裝的刊登，偏遠地區及山區另詢。不可套用至桶裝版。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SAKURA DH1670F\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20DH1670F%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA DH1670F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20DH1670F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA DH1670F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20DH1670F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA DH1670F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20DH1670F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA DH1670F\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20DH1670F%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 95,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "SAKURA 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "SAKURA",
      "台灣瓦斯規格",
      "含基本安裝"
    ]
  },
  {
    "id": "waterheater-sakura-dh1628",
    "category": "waterheater",
    "rank": 6,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "SAKURA",
    "model": "DH1628",
    "name": "SAKURA DH1628 瓦斯瞬熱式（FE 強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 20025,
      "converted": 20025,
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "2026-12-28 Yahoo購物中心同DH1628公開價NT$20,025，未另扣個人券、點數與信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "原廠安排安裝，基本施工、耗材及運送費用是否包含請先確認。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMBM31A900H2TNN/000001_1769706487.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11324074",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "類型：瓦斯瞬熱式（FE 強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：16 L/min（溫升 25°C）",
      "能效：能源效率第 2 級；瓦斯消耗量 33.1 kW",
      "安裝位置：室內或室外；仍須依 FE 排氣規範施工",
      "尺寸：寬 34.5 x 深 15.6 x 高 54.3 cm",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣",
      "安全裝置：熄火、過熱、空燒與風壓偵測",
      "溫控／操作：無線溫控；智慧水量與分段火力",
      "安裝／加價：原廠安排安裝，基本施工、耗材及運送費用是否包含請先確認。"
    ],
    "description": "浴室離熱水器較遠，標配的無線溫控器讓家人就近設定洗澡水溫。這款 16 公升強制排氣機提供天然氣與桶裝瓦斯兩種版本。",
    "descriptionSources": ["https://shop.sakura.com.tw/zh-TW/products/dh1628", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11324074"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 18401,
      "currency": "TWD",
      "converted": 18401,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1233688639&cgp=19024",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 SAKURA DH1628 16 公升強制排氣熱水器",
      "evidenceSnippet": "Yahoo 購物中心 SAKURA DH1628 16 公升強制排氣熱水器（品號 11324074）。LBJ 價格歷史顯示，2025-03-13 的最低價為 NT$18,401。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "Yahoo 自營含原廠安裝，天然氣及桶裝瓦斯需選定。排除不含安裝的 17,800 元刊登。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SAKURA DH1628\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20DH1628%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA DH1628\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20DH1628%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA DH1628\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20DH1628%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA DH1628\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20DH1628%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA DH1628\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20DH1628%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 95,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "SAKURA 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "SAKURA",
      "台灣瓦斯規格",
      "原廠安裝"
    ]
  },
  {
    "id": "waterheater-hcg-gh160i",
    "category": "waterheater",
    "rank": 7,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "HCG",
    "model": "GH160i",
    "name": "HCG GH160i 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 15820,
      "converted": 15820,
      "confidence": "HCG 台灣官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價不代表所有現場材料；排氣孔與瓦斯管需現勘"
    },
    "image": "https://www.hcg.com.tw/upload/2025_10_07/70_20251007163003deben8wNO8.jpg",
    "buyUrl": "https://www.hcg.com.tw/tw/product/detail/GH160i",
    "buyLabel": "HCG 台灣官方產品頁",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：16 L/min",
      "能效：能源效率第 2 級",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：查不到",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣",
      "安全裝置：熄火、過熱、空燒與排氣異常保護",
      "溫控／操作：數位恆溫；分段火力",
      "安裝／加價：官方建議售價不代表所有現場材料；排氣孔與瓦斯管需現勘"
    ],
    "description": "喜歡夏天沖溫水、冬天洗熱水澡，可直接設定目標水溫。這款 16 公升強制排氣瓦斯熱水器會感應水流，分段調整火力。",
    "descriptionSources": ["https://www.hcg.com.tw/tw/product/detail/GH160i", "https://hcghome.baolonginc.com.tw/productdetail_tw.php?id=99"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10621,
      "currency": "TWD",
      "converted": 10621,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1250330583&cgp=10621",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 HCG GH160i 16 公升數位恆溫強制排氣熱水器",
      "evidenceSnippet": "momo 購物網 HCG GH160i 16 公升數位恆溫強制排氣熱水器（品號 14032745）。LBJ 價格歷史顯示，2026-03-20 的最低價為 NT$10,621。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "採不含安裝的單機，氣源需選定，安裝與管材另計。品牌建議售價不計入低點。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。採 momo 同品號價格歷史，未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HCG GH160i\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HCG%20GH160i%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HCG GH160i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HCG%20GH160i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HCG GH160i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HCG%20GH160i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HCG GH160i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HCG%20GH160i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HCG GH160i\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HCG%20GH160i%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 94,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "HCG 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "HCG",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-hcg-gh1688b",
    "category": "waterheater",
    "rank": 8,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "HCG",
    "model": "GH1688B",
    "name": "HCG GH1688B 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 22100,
      "converted": 22100,
      "confidence": "HCG 台灣官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價不代表所有現場材料；排氣孔與瓦斯管需現勘"
    },
    "image": "https://www.hcg.com.tw/upload/%E5%BB%9A%E5%85%B7%E7%94%A2%E5%93%81%E5%A4%A7%E9%A0%AD%E7%85%A7/04_%E7%86%B1%E6%B0%B4%E5%99%A8%20%E7%93%A6%E6%96%AF%E7%86%B1%E6%B0%B4%E5%99%A8/GH1688B/GH1688B-200.png",
    "buyUrl": "https://www.hcg.com.tw/tw/product/detail/GH1688B",
    "buyLabel": "HCG 台灣官方產品頁",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：16 L/min",
      "能效：能源效率第 2 級",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：查不到",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣",
      "安全裝置：熄火、過熱、空燒與排氣異常保護",
      "溫控／操作：數位恆溫；智慧水量調節",
      "安裝／加價：官方建議售價不代表所有現場材料；排氣孔與瓦斯管需現勘"
    ],
    "description": "湖水藍面板為洗衣陽台添點色彩。這款 16 公升屋內強制排氣熱水器結合數位恆溫與智慧水量調節，因應淋浴時的流量變化。",
    "descriptionSources": ["https://www.hcg.com.tw/tw/product/detail/GH1688B"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HCG GH1688B\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HCG%20GH1688B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HCG GH1688B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HCG%20GH1688B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HCG GH1688B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HCG%20GH1688B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HCG GH1688B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HCG%20GH1688B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HCG GH1688B\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HCG%20GH1688B%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 94,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "HCG 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "HCG",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-hcg-gh1011",
    "category": "waterheater",
    "rank": 9,
    "budget": "value",
    "channel": "tw",
    "type": "gas",
    "brand": "HCG",
    "model": "GH1011",
    "name": "HCG GH1011 瓦斯瞬熱式（屋外自然排氣）",
    "price": {
      "currency": "TWD",
      "amount": 8100,
      "converted": 8100,
      "confidence": "HCG 台灣官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價未列現場耗材；安裝位置必須由合格技師判定"
    },
    "image": "https://www.hcg.com.tw/upload/%E5%BB%9A%E5%85%B7%E7%94%A2%E5%93%81%E5%A4%A7%E9%A0%AD%E7%85%A7/04_%E7%86%B1%E6%B0%B4%E5%99%A8%20%E7%93%A6%E6%96%AF%E7%86%B1%E6%B0%B4%E5%99%A8/GH1011/GH1011_200-2.png",
    "buyUrl": "https://www.hcg.com.tw/tw/product/detail/GH1011",
    "buyLabel": "HCG 台灣官方產品頁",
    "specs": [
      "類型：瓦斯瞬熱式（屋外自然排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：10 L/min",
      "能效：能源效率依官方能源標示",
      "安裝位置：僅限通風良好的屋外；不得裝在室內、陽台加窗或密閉處",
      "尺寸：查不到",
      "重量：查不到",
      "電壓／頻率：DC 1.5V 電池點火",
      "排氣／給排水：自然排氣；上方及周邊須保留通風空間",
      "安全裝置：熄火、過熱與空燒保護",
      "溫控／操作：水量與火力旋鈕",
      "安裝／加價：官方建議售價未列現場耗材；安裝位置必須由合格技師判定"
    ],
    "description": "有開放式戶外空間、平常只用一處熱水的家庭，可比較這款每分鐘 10 公升的屋外自然排氣型，以旋鈕分別調節水量與火力。",
    "descriptionSources": ["https://www.hcg.com.tw/tw/product/detail/GH1011"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HCG GH1011\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HCG%20GH1011%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HCG GH1011\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HCG%20GH1011%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HCG GH1011\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HCG%20GH1011%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HCG GH1011\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HCG%20GH1011%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HCG GH1011\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HCG%20GH1011%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 94,
    "voltage": "DC 1.5V 電池點火 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "HCG 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "HCG",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-paotien-ph-2001fel",
    "category": "waterheater",
    "rank": 10,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "Paotien",
    "model": "PH-2001FEL",
    "name": "Paotien PH-2001FEL 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 31000,
      "converted": 31000,
      "confidence": "寶田台灣官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未列全套現場耗材；多點供水前須確認水壓、瓦斯表與管徑"
    },
    "image": "https://www.paotien.com.tw/images/com_hikashop/upload/ph-2001fel.jpg",
    "buyUrl": "https://www.paotien.com.tw/pages/gas-water-heater/ph-2001fel",
    "buyLabel": "寶田台灣官方產品頁",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：20 L/min",
      "能效：能源效率依官方能源標示",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：寬 37.7 x 深 17.6 x 高 63.3 cm",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣",
      "安全裝置：熄火、過熱、空燒與風壓異常保護",
      "溫控／操作：數位恆溫；大水量供水",
      "安裝／加價：官方定價未列全套現場耗材；多點供水前須確認水壓、瓦斯表與管徑"
    ],
    "description": "家中有大流量花灑或常替浴缸放水，可把每分鐘 20 公升的供水能力納入比較。這款強制排氣機搭載數位恆溫與下置式直流變頻馬達。",
    "descriptionSources": ["https://www.paotien.com.tw/pages/gas-water-heater/ph-2001fel"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Paotien PH-2001FEL\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Paotien%20PH-2001FEL%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Paotien PH-2001FEL\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Paotien%20PH-2001FEL%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Paotien PH-2001FEL\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Paotien%20PH-2001FEL%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Paotien PH-2001FEL\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Paotien%20PH-2001FEL%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Paotien PH-2001FEL\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Paotien%20PH-2001FEL%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 93,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Paotien 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "Paotien",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-paotien-ph-1607felw",
    "category": "waterheater",
    "rank": 11,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "Paotien",
    "model": "PH-1607FELW",
    "name": "Paotien PH-1607FELW 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 23500,
      "converted": 23500,
      "confidence": "寶田台灣官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未列全套現場耗材；須確認排氣孔與管長"
    },
    "image": "https://www.paotien.com.tw/images/com_hikashop/upload/ph-1607felw.jpg",
    "buyUrl": "https://www.paotien.com.tw/pages/gas-water-heater/ph-1607felw",
    "buyLabel": "寶田台灣官方產品頁",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：16 L/min；瓦斯消耗量 32 kW",
      "能效：DC 變頻馬達；能源效率依官方能源標示",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：寬 35.5 x 深 12.5 x 高 57 cm",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣；60 mm 排氣管",
      "安全裝置：熄火、過熱、空燒與風壓異常保護",
      "溫控／操作：Q 機能數位恆溫；下置式 DC 變頻馬達",
      "安裝／加價：官方定價未列全套現場耗材；須確認排氣孔與管長"
    ],
    "description": "洗頭抹泡沫時習慣暫停出水，這款 16 公升強制排氣機以 Q 機能調節再次開水時的溫度，機身深度僅 12.5 公分。",
    "descriptionSources": ["https://www.paotien.com.tw/pages/gas-water-heater/ph-1607felw"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Paotien PH-1607FELW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Paotien%20PH-1607FELW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Paotien PH-1607FELW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Paotien%20PH-1607FELW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Paotien PH-1607FELW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Paotien%20PH-1607FELW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Paotien PH-1607FELW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Paotien%20PH-1607FELW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Paotien PH-1607FELW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Paotien%20PH-1607FELW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 93,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Paotien 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "Paotien",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-paotien-ph-1301fe",
    "category": "waterheater",
    "rank": 12,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "Paotien",
    "model": "PH-1301FE",
    "name": "Paotien PH-1301FE 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 16000,
      "converted": 16000,
      "confidence": "寶田台灣官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未列全套現場耗材；須確認排氣孔與瓦斯管線"
    },
    "image": "https://www.paotien.com.tw/images/com_hikashop/upload/ph-1301fe_1494481043.jpg",
    "buyUrl": "https://www.paotien.com.tw/pages/gas-water-heater/ph-1301fe",
    "buyLabel": "寶田台灣官方產品頁",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：LPG／NG，購買時須選定氣源",
      "熱水能力：13 L/min；瓦斯消耗量 27 kW",
      "能效：能源效率依官方能源標示",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：寬 36.5 x 深 15 x 高 59 cm",
      "重量：查不到",
      "電壓／頻率：110–240V／60Hz",
      "排氣／給排水：FE 強制排氣；60 mm 排氣管",
      "安全裝置：熄火、過熱、空燒與風壓異常保護",
      "溫控／操作：數位恆溫；火力自動調節",
      "安裝／加價：官方定價未列全套現場耗材；須確認排氣孔與瓦斯管線"
    ],
    "description": "小家庭平常輪流使用同一間浴室，這款 13 公升屋內強制排氣機可依設定水溫自動調整火力，省去手動調火的步驟。",
    "descriptionSources": ["https://www.paotien.com.tw/pages/gas-water-heater/ph-1301fe"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Paotien PH-1301FE\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Paotien%20PH-1301FE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Paotien PH-1301FE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Paotien%20PH-1301FE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Paotien PH-1301FE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Paotien%20PH-1301FE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Paotien PH-1301FE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Paotien%20PH-1301FE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Paotien PH-1301FE\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Paotien%20PH-1301FE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 93,
    "voltage": "110–240V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Paotien 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "瓦斯熱水器",
      "Paotien",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-haier-jsq25-13e3-lpg",
    "category": "waterheater",
    "rank": 13,
    "budget": "value",
    "channel": "tw",
    "type": "gas",
    "brand": "Haier",
    "model": "JSQ25-13E3 LPG",
    "name": "Haier JSQ25-13E3 LPG 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 12900,
      "converted": 12900,
      "confidence": "Haier 海爾台灣官方商城 13L exact variation 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價未含未列材料；桶裝瓦斯調整器與排氣管須現勘"
    },
    "image": "https://www.haierpro.com.tw/wp-content/uploads/haier%E6%B5%B7%E7%88%BE%E7%86%B1%E6%B0%B4%E5%99%A8_LPG%E6%A1%B6%E8%A3%9D%E7%93%A6%E6%96%AF_%E6%AD%A3%E9%9D%A2.png",
    "buyUrl": "https://www.haierpro.com.tw/product/lpg/?attribute_pa_liter=13l",
    "buyLabel": "Haier 海爾台灣官方商城 13L exact variation（來源待確認）",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：LPG 桶裝液化瓦斯專用",
      "熱水能力：13 L/min",
      "能效：能源效率依台灣官方標示",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：寬 35.5 x 深 16.5 x 高 57.5 cm",
      "重量：10.3 kg",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣",
      "安全裝置：CO 防護、熄火、過熱、空燒與風壓異常保護",
      "溫控／操作：數位恆溫；分段燃燒",
      "安裝／加價：官方建議售價未含未列材料；桶裝瓦斯調整器與排氣管須現勘"
    ],
    "description": "使用桶裝瓦斯的住家，這款 13 公升 LPG 專用強制排氣機能透過大螢幕觸控調溫，沖澡時由分段火排控制水溫。",
    "descriptionSources": ["https://www.haierpro.com.tw/wp-content/uploads/20251013%E6%B5%B7%E7%88%BE%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84-H.pdf#page=19", "https://www.haierpro.com.tw/product/lpg/?attribute_pa_liter=13l"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 7999,
      "currency": "TWD",
      "converted": 7999,
      "sourceUrl": "https://price.shhwa.cc/product/momo/9196072",
      "sourceTitle": "Lowcast 比價趨勢｜momo Haier JSQ25-13E3 LPG",
      "evidenceSnippet": "momo 商品 9196072（Haier JSQ25-13E3 LPG），Lowcast 的 72 天價格紀錄於 2026-11-10 出現期間最低 NT$7,999。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限 13L 桶裝瓦斯版含基本安裝，排除天然氣版。PChome 與 momo 同日追蹤價格一致，額外工程另計。未扣個人折價券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Haier JSQ25-13E3 LPG\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20JSQ25-13E3%20LPG%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier JSQ25-13E3 LPG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20JSQ25-13E3%20LPG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier JSQ25-13E3 LPG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20JSQ25-13E3%20LPG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier JSQ25-13E3 LPG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20JSQ25-13E3%20LPG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier JSQ25-13E3 LPG\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20JSQ25-13E3%20LPG%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 92,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Haier 台灣公司貨；官方標示整機 3 年保固，施工與耗材依保證書",
    "tags": [
      "瓦斯熱水器",
      "Haier",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-haier-jsq30-16e1-lpg",
    "category": "waterheater",
    "rank": 14,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "brand": "Haier",
    "model": "JSQ30-16E1 LPG",
    "name": "Haier JSQ30-16E1 LPG 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 15800,
      "converted": 15800,
      "confidence": "Haier 海爾台灣官方商城 16L exact variation 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價未含未列材料；桶裝瓦斯調整器與排氣管須現勘"
    },
    "image": "https://www.haierpro.com.tw/wp-content/uploads/haier%E6%B5%B7%E7%88%BE%E7%86%B1%E6%B0%B4%E5%99%A8_LPG%E6%A1%B6%E8%A3%9D%E7%93%A6%E6%96%AF_%E6%AD%A3%E9%9D%A2.png",
    "buyUrl": "https://www.haierpro.com.tw/product/lpg/?attribute_pa_liter=16l",
    "buyLabel": "Haier 海爾台灣官方商城 16L exact variation（來源待確認）",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：LPG 桶裝液化瓦斯專用",
      "熱水能力：16 L/min",
      "能效：能源效率依台灣官方標示",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：寬 35.5 x 深 16.5 x 高 57.5 cm",
      "重量：10.3 kg",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣",
      "安全裝置：CO 防護、熄火、過熱、空燒與風壓異常保護",
      "溫控／操作：數位恆溫；分段燃燒",
      "安裝／加價：官方建議售價未含未列材料；桶裝瓦斯調整器與排氣管須現勘"
    ],
    "description": "以桶裝液化瓦斯供應浴室熱水，又想提高淋浴水量，可考慮每分鐘 16 公升的 LPG 專用款，採強制排氣與分段燃燒控溫。",
    "descriptionSources": ["https://www.haierpro.com.tw/wp-content/uploads/20251013%E6%B5%B7%E7%88%BE%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84-H.pdf#page=19", "https://www.haierpro.com.tw/product/lpg/?attribute_pa_liter=16l"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10350,
      "currency": "TWD",
      "converted": 10350,
      "sourceUrl": "https://price.shhwa.cc/product/momo/11417694",
      "sourceTitle": "Lowcast 比價趨勢｜momo Haier JSQ30-16E1 LPG",
      "evidenceSnippet": "momo 商品 11417694（Haier JSQ30-16E1 LPG），Lowcast 的 41 天價格紀錄於 2026-11-10 出現期間最低 NT$10,350。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限 16L 桶裝瓦斯版含基本安裝，排除天然氣版。PChome 與 momo 同日追蹤價格一致，額外工程另計。未扣個人折價券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Haier JSQ30-16E1 LPG\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20JSQ30-16E1%20LPG%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier JSQ30-16E1 LPG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20JSQ30-16E1%20LPG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier JSQ30-16E1 LPG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20JSQ30-16E1%20LPG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier JSQ30-16E1 LPG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20JSQ30-16E1%20LPG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier JSQ30-16E1 LPG\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20JSQ30-16E1%20LPG%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 92,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Haier 台灣公司貨；官方標示整機 3 年保固，施工與耗材依保證書",
    "tags": [
      "瓦斯熱水器",
      "Haier",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-haier-jsq34-16dc3-ng1",
    "category": "waterheater",
    "rank": 15,
    "budget": "value",
    "channel": "tw",
    "type": "gas",
    "brand": "Haier",
    "model": "JSQ34-16DC3/NG1",
    "name": "Haier JSQ34-16DC3/NG1 瓦斯瞬熱式（屋內強制排氣）",
    "price": {
      "currency": "TWD",
      "amount": 14900,
      "converted": 14900,
      "confidence": "Haier 海爾台灣官方型錄 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價未含未列材料；僅適用 NG1，須確認瓦斯別與排氣施工"
    },
    "image": "https://www.haierpro.com.tw/wp-content/uploads/haier%E6%B5%B7%E7%88%BE%E7%87%83%E6%B0%A3%E7%86%B1%E6%B0%B4%E5%99%A8DC3-%E6%AD%A3%E9%9D%A2.png",
    "buyUrl": "https://www.haierpro.com.tw/wp-content/uploads/20251013%E6%B5%B7%E7%88%BE%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84-H.pdf",
    "buyLabel": "Haier 海爾台灣官方型錄（來源待確認）",
    "specs": [
      "類型：瓦斯瞬熱式（屋內強制排氣）",
      "能源／氣源：NG1 天然瓦斯專用",
      "熱水能力：16 L/min",
      "能效：DC 變頻；能源效率依台灣官方標示",
      "安裝位置：屋內；須接強制排氣管至戶外",
      "尺寸：寬 37 x 深 15 x 高 54 cm",
      "重量：查不到",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣",
      "安全裝置：CO 防護、熄火、過熱、空燒與風壓異常保護",
      "溫控／操作：數位恆溫；DC 變頻風機",
      "安裝／加價：官方建議售價未含未列材料；僅適用 NG1，須確認瓦斯別與排氣施工"
    ],
    "description": "採用 NG1 天然氣的家庭，若洗澡時經常關水再開，這款 16 公升強制排氣機以旁通混水減緩溫差，並搭載直流變頻風機。",
    "descriptionSources": ["https://www.haierpro.com.tw/wp-content/uploads/20251013%E6%B5%B7%E7%88%BE%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84-H.pdf#page=19"],
    "pros": [
      "即開即熱，連續供水能力適合日常淋浴",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "氣源選錯或排氣施工不合規會造成重大安全風險",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "已有合規瓦斯與排氣條件、希望連續熱水的住宅",
    "recommendation": "選購重點：即開即熱，連續供水能力適合日常淋浴；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10000,
      "currency": "TWD",
      "converted": 10000,
      "sourceUrl": "https://price.shhwa.cc/product/momo/11489298",
      "sourceTitle": "Lowcast 比價趨勢｜momo Haier JSQ34-16DC3/NG1",
      "evidenceSnippet": "momo 商品 11489298（Haier JSQ34-16DC3/NG1），Lowcast 的 49 天價格紀錄於 2026-12-10 出現期間最低 NT$10,000。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限 16L 天然氣 NG1 版含基本安裝，排除桶裝瓦斯版。PChome 與 momo 同日追蹤價格一致，額外工程另計。未扣個人折價券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Haier JSQ34-16DC3/NG1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20JSQ34-16DC3%2FNG1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier JSQ34-16DC3/NG1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20JSQ34-16DC3%2FNG1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier JSQ34-16DC3/NG1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20JSQ34-16DC3%2FNG1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier JSQ34-16DC3/NG1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20JSQ34-16DC3%2FNG1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier JSQ34-16DC3/NG1\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20JSQ34-16DC3%2FNG1%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 92,
    "voltage": "110V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Haier 台灣公司貨；官方標示整機 3 年保固，施工與耗材依保證書",
    "tags": [
      "瓦斯熱水器",
      "Haier",
      "台灣瓦斯規格",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-rinnai-reh-0856p4",
    "category": "waterheater",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "storage",
    "brand": "Rinnai",
    "model": "REH-0856P4",
    "name": "Rinnai REH-0856P4 儲熱式電熱水器（直掛）",
    "price": {
      "currency": "TWD",
      "amount": 16400,
      "converted": 16400,
      "confidence": "台灣林內官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪來源讀取受限或未成功回應，現價及供貨尚未重新確認；金額保留為先前參考價，不能據頁面錯誤推定停產。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未列現場配線與管材；需 220V 專用迴路、接地與排水"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAL47A900KCEV3/000001_1786952678.jpg",
    "buyUrl": "https://www.rinnai.com.tw/Product/V3/420",
    "buyLabel": "台灣林內官方產品頁（來源待確認）",
    "specs": [
      "類型：儲熱式電熱水器（直掛）",
      "能源／氣源：電力；8 加侖／約 30 L 儲槽",
      "熱水能力：8 加侖；4 kW 加熱",
      "能效：貯備型電熱水器能效依能源標示",
      "安裝位置：室內牆面直掛；牆體與固定件須承載滿水重量",
      "尺寸：寬 40.5 x 深 40.5 x 高 56.5 cm",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；冷熱水與安全洩壓排水須完整配置",
      "安全裝置：漏電斷路、過熱斷電、逆止與洩壓閥",
      "溫控／操作：機械式溫控；儲槽保溫",
      "安裝／加價：官方定價未列現場配線與管材；需 220V 專用迴路、接地與排水"
    ],
    "description": "套房牆面高度有限，可先比對這款 8 加侖儲熱式電熱水器的 56.5 公分桶高。隔艙內膽有助延長熱水使用時間，此款為 4 kW 版。",
    "descriptionSources": ["https://www.rinnai.com.tw/Product/V3/420"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 13205,
      "currency": "TWD",
      "converted": 13205,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1295408443&cgp=13900",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Rinnai 林內 REH-0856P4 8 加侖 4 kW 儲熱式電熱水器",
      "evidenceSnippet": "momo 購物網 Rinnai 林內 REH-0856P4 8 加侖 4 kW 儲熱式電熱水器（品號 15440682）。LBJ 價格歷史顯示，2026-12-12 的最低價為 NT$13,205。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "通路含基本安裝。排除 P4、P6 共用刊登，追加配線及管材另計。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Rinnai REH-0856P4\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Rinnai%20REH-0856P4%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Rinnai REH-0856P4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Rinnai%20REH-0856P4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Rinnai REH-0856P4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Rinnai%20REH-0856P4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Rinnai REH-0856P4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Rinnai%20REH-0856P4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Rinnai REH-0856P4\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Rinnai%20REH-0856P4%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 91,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Rinnai 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "Rinnai",
      "儲熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-rinnai-reh-1256p4",
    "category": "waterheater",
    "rank": 17,
    "budget": "mid",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "storage",
    "brand": "Rinnai",
    "model": "REH-1256P4",
    "name": "Rinnai REH-1256P4 儲熱式電熱水器（直掛）",
    "price": {
      "currency": "TWD",
      "amount": 18200,
      "converted": 18200,
      "confidence": "台灣林內官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪來源讀取受限或未成功回應，現價及供貨尚未重新確認；金額保留為先前參考價，不能據頁面錯誤推定停產。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未列現場配線與管材；需 220V 專用迴路、接地與排水"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAL47A900KCEWG/000001_1786953008.jpg",
    "buyUrl": "https://www.rinnai.com.tw/Product/V3/419",
    "buyLabel": "台灣林內官方產品頁（來源待確認）",
    "specs": [
      "類型：儲熱式電熱水器（直掛）",
      "能源／氣源：電力；12 加侖／約 45 L 儲槽",
      "熱水能力：12 加侖；4 kW 加熱",
      "能效：貯備型電熱水器能效依能源標示",
      "安裝位置：室內牆面直掛；牆體與固定件須承載滿水重量",
      "尺寸：寬 40.5 x 深 40.5 x 高 74.2 cm",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；冷熱水與安全洩壓排水須完整配置",
      "安全裝置：漏電斷路、過熱斷電、逆止與洩壓閥",
      "溫控／操作：機械式溫控；儲槽保溫",
      "安裝／加價：官方定價未列現場配線與管材；需 220V 專用迴路、接地與排水"
    ],
    "description": "想增加儲水量又不想換成更寬的桶身，這款 12 加侖直掛式電熱水器直徑 40.5 公分，採隔艙內膽與 4 kW 加熱設計。",
    "descriptionSources": ["https://www.rinnai.com.tw/Product/V3/419", "https://www.panashop.com.tw/prod/REH-1256P"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 13860,
      "currency": "TWD",
      "converted": 13860,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1287096326&cgp=15400",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Rinnai 林內 REH-1256P4 12 加侖 4 kW 儲熱式電熱水器",
      "evidenceSnippet": "momo 購物網 Rinnai 林內 REH-1256P4 12 加侖 4 kW 儲熱式電熱水器（品號 15440684）。LBJ 價格歷史顯示，2026-12-12 的最低價為 NT$13,860。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "只採 4 kW 型、基本安裝方案。排除 6 kW 及其他容量，不含額外工程。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Rinnai REH-1256P4\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Rinnai%20REH-1256P4%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Rinnai REH-1256P4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Rinnai%20REH-1256P4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Rinnai REH-1256P4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Rinnai%20REH-1256P4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Rinnai REH-1256P4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Rinnai%20REH-1256P4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Rinnai REH-1256P4\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Rinnai%20REH-1256P4%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 91,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Rinnai 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "Rinnai",
      "儲熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-rinnai-reh-2056p4",
    "category": "waterheater",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "storage",
    "brand": "Rinnai",
    "model": "REH-2056P4",
    "name": "Rinnai REH-2056P4 儲熱式電熱水器（直掛）",
    "price": {
      "currency": "TWD",
      "amount": 20900,
      "converted": 20900,
      "confidence": "台灣林內官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪來源讀取受限或未成功回應，現價及供貨尚未重新確認；金額保留為先前參考價，不能據頁面錯誤推定停產。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未列現場配線與管材；需 220V 專用迴路、接地與排水"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAL47A900KCEZZ/000001_1786953803.jpg",
    "buyUrl": "https://www.rinnai.com.tw/Product/V3/417",
    "buyLabel": "台灣林內官方產品頁（來源待確認）",
    "specs": [
      "類型：儲熱式電熱水器（直掛）",
      "能源／氣源：電力；20 加侖／約 75 L 儲槽",
      "熱水能力：20 加侖；4 kW 加熱",
      "能效：貯備型電熱水器能效依能源標示",
      "安裝位置：室內牆面直掛；牆體與固定件須承載滿水重量",
      "尺寸：寬 47 x 深 47 x 高 116.6 cm",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；冷熱水與安全洩壓排水須完整配置",
      "安全裝置：漏電斷路、過熱斷電、逆止與洩壓閥",
      "溫控／操作：機械式溫控；儲槽保溫",
      "安裝／加價：官方定價未列現場配線與管材；需 220V 專用迴路、接地與排水"
    ],
    "description": "全家習慣在晚餐後接著洗澡，可選 4 kW 版的 20 加侖儲熱式電熱水器。內膽分隔成不同區域，有助延長一桶熱水的使用時間。",
    "descriptionSources": ["https://www.rinnai.com.tw/Product/V3/417"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16815,
      "currency": "TWD",
      "converted": 16815,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1295408360&cgp=17700",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Rinnai 林內 REH-2056P4 20 加侖 4 kW 儲熱式電熱水器",
      "evidenceSnippet": "momo 購物網 Rinnai 林內 REH-2056P4 20 加侖 4 kW 儲熱式電熱水器（品號 15440687）。LBJ 價格歷史顯示，2026-12-12 的最低價為 NT$16,815。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "限 20 加侖 4 kW 款，含基本安裝。排除 P4、P6 共用的賣場與其他容量。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Rinnai REH-2056P4\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Rinnai%20REH-2056P4%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Rinnai REH-2056P4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Rinnai%20REH-2056P4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Rinnai REH-2056P4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Rinnai%20REH-2056P4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Rinnai REH-2056P4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Rinnai%20REH-2056P4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Rinnai REH-2056P4\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Rinnai%20REH-2056P4%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 91,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Rinnai 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "Rinnai",
      "儲熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-paotien-peh-8gs",
    "category": "waterheater",
    "rank": 19,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "storage",
    "brand": "Paotien",
    "model": "PEH-8GS",
    "name": "Paotien PEH-8GS 儲熱式電熱水器",
    "price": {
      "currency": "TWD",
      "amount": 10000,
      "converted": 10000,
      "confidence": "寶田台灣官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未列現場材料；需 220V 專用迴路、接地與洩壓排水"
    },
    "image": "https://www.paotien.com.tw/images/peh-1_404546317.jpg",
    "buyUrl": "https://www.paotien.com.tw/pages/electric-water-heater/peh-8gs",
    "buyLabel": "寶田台灣官方產品頁",
    "specs": [
      "類型：儲熱式電熱水器",
      "能源／氣源：電力；8 加侖儲槽",
      "熱水能力：8 加侖",
      "能效：貯備型電熱水器能效依能源標示",
      "安裝位置：室內壁掛；結構須承載滿水重量",
      "尺寸：寬 37 x 深 37 x 高 56 cm",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需冷熱水、洩壓及排水管路",
      "安全裝置：漏電斷路、過熱斷電、逆止與洩壓閥",
      "溫控／操作：機械式溫控；儲槽保溫",
      "安裝／加價：官方定價未列現場材料；需 220V 專用迴路、接地與洩壓排水"
    ],
    "description": "一人住處想預先備好淋浴熱水，這款 8 加侖儲熱式電熱水器採 6 kW 加熱，桶身寬約 37 公分，方便估算所需空間。",
    "descriptionSources": ["https://www.paotien.com.tw/pages/electric-water-heater/peh-8gs"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Paotien PEH-8GS\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Paotien%20PEH-8GS%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Paotien PEH-8GS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Paotien%20PEH-8GS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Paotien PEH-8GS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Paotien%20PEH-8GS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Paotien PEH-8GS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Paotien%20PEH-8GS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Paotien PEH-8GS\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Paotien%20PEH-8GS%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 90,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Paotien 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "Paotien",
      "儲熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-paotien-peh-15gs",
    "category": "waterheater",
    "rank": 20,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "storage",
    "brand": "Paotien",
    "model": "PEH-15GS",
    "name": "Paotien PEH-15GS 儲熱式電熱水器",
    "price": {
      "currency": "TWD",
      "amount": 12400,
      "converted": 12400,
      "confidence": "寶田台灣官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未列現場材料；需 220V 專用迴路、接地與洩壓排水"
    },
    "image": "https://www.paotien.com.tw/images/peh-1_404546317.jpg",
    "buyUrl": "https://www.paotien.com.tw/pages/electric-water-heater/peh-15gs",
    "buyLabel": "寶田台灣官方產品頁",
    "specs": [
      "類型：儲熱式電熱水器",
      "能源／氣源：電力；15 加侖儲槽",
      "熱水能力：15 加侖",
      "能效：貯備型電熱水器能效依能源標示",
      "安裝位置：室內壁掛；結構須承載滿水重量",
      "尺寸：寬 40 x 深 40 x 高 73 cm",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需冷熱水、洩壓及排水管路",
      "安全裝置：漏電斷路、過熱斷電、逆止與洩壓閥",
      "溫控／操作：機械式溫控；儲槽保溫",
      "安裝／加價：官方定價未列現場材料；需 220V 專用迴路、接地與洩壓排水"
    ],
    "description": "家人早晚分批洗澡，15 加侖儲槽可把預熱的水保溫留用。這款電熱水器採 4 kW 加熱，習慣手動設定溫度的人容易上手。",
    "descriptionSources": ["https://www.paotien.com.tw/pages/electric-water-heater/peh-15gs"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Paotien PEH-15GS\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Paotien%20PEH-15GS%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Paotien PEH-15GS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Paotien%20PEH-15GS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Paotien PEH-15GS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Paotien%20PEH-15GS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Paotien PEH-15GS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Paotien%20PEH-15GS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Paotien PEH-15GS\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Paotien%20PEH-15GS%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 90,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Paotien 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "Paotien",
      "儲熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-paotien-ph-88",
    "category": "waterheater",
    "rank": 21,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "instant",
    "brand": "Paotien",
    "model": "PH-88",
    "name": "Paotien PH-88 即熱式電熱水器",
    "price": {
      "currency": "TWD",
      "amount": 6800,
      "converted": 6800,
      "confidence": "寶田台灣官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未列粗線徑配線；需約 46A 專用迴路、合格斷路器與接地"
    },
    "image": "https://www.paotien.com.tw/images/com_hikashop/upload/thumbnails/600x600f/69_g_1413439648810.jpg",
    "buyUrl": "https://www.paotien.com.tw/pages/electric-water-heater/electric-water-heater-moment/ph-88",
    "buyLabel": "寶田台灣官方產品頁",
    "specs": [
      "類型：即熱式電熱水器",
      "能源／氣源：電力；10.1 kW",
      "熱水能力：約 3–6 L/min，隨進水溫與設定而變",
      "能效：即開即熱、無儲槽待機損失",
      "安裝位置：浴室乾燥可維修處；不得被蓮蓬頭直接淋濕",
      "尺寸：寬 23 x 深 14 x 高 34 cm",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需穩定進水、出水與接地",
      "安全裝置：漏電、過熱、空燒與水流連動保護",
      "溫控／操作：無段／多段功率與水溫控制",
      "安裝／加價：官方定價未列粗線徑配線；需約 46A 專用迴路、合格斷路器與接地"
    ],
    "description": "作息不固定、回家就想沖澡，這款 10.1 kW 瞬熱式電熱水器無須預熱整桶水，可依冬夏進水溫差從五段溫度中挑選。",
    "descriptionSources": ["https://www.paotien.com.tw/pages/electric-water-heater/electric-water-heater-moment/ph-88"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Paotien PH-88\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Paotien%20PH-88%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Paotien PH-88\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Paotien%20PH-88%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Paotien PH-88\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Paotien%20PH-88%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Paotien PH-88\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Paotien%20PH-88%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Paotien PH-88\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Paotien%20PH-88%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 90,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Paotien 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "Paotien",
      "即熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-sakura-eh0810a6",
    "category": "waterheater",
    "rank": 22,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "storage",
    "brand": "SAKURA",
    "model": "EH0810A6",
    "name": "SAKURA EH0810A6 儲熱式電熱水器（直掛）",
    "price": {
      "currency": "TWD",
      "amount": 13000,
      "converted": 13000,
      "confidence": "SAKURA 台灣官方產品型錄 exact-model 建議售價 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。"
    },
    "installation": {
      "status": "included_basic",
      "note": "建議售價含基本安裝，不含耗材及運送；須配置 220V 專用迴路"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMBM31A900J3U55/000001_1754503298.jpg",
    "buyUrl": "https://www.sakura.com.tw/Uploads/Catalog/6516c7d9-7c55-4723-8027-f224d2e65dd8/%E7%B6%B2%E8%B7%AF%E7%94%A8_SAKURA_%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84_%E7%94%9F%E6%B4%BB%E9%A4%A8_240418.pdf#search=EH0810A6",
    "buyLabel": "SAKURA 台灣官方產品型錄 exact-model 建議售價（來源待確認）",
    "specs": [
      "類型：儲熱式電熱水器（直掛）",
      "能源／氣源：電力；8 加侖／31 L 儲槽",
      "熱水能力：8 加侖（31 L）；6 kW",
      "能效：貯備型電熱水器能效依能源標示",
      "安裝位置：室內牆面直掛；牆體須承載滿水重量",
      "尺寸：寬 40.5 x 深 40.5 x 高 56.5 cm",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；1/2 吋冷熱水、洩壓與排污管路",
      "安全裝置：漏電斷路器、高溫切斷、逆止與 0.6 MPa 洩壓閥",
      "溫控／操作：溫度設定與儲槽保溫",
      "安裝／加價：建議售價含基本安裝，不含耗材及運送；須配置 220V 專用迴路"
    ],
    "description": "希望用電加熱、每次用水集中在短時間內，可先將 31 公升熱水存入直掛式儲槽。這款 8 加侖電熱水器配備 6 kW 加熱器。",
    "descriptionSources": ["https://www.sakura.com.tw/Uploads/Catalog/6516c7d9-7c55-4723-8027-f224d2e65dd8/%E7%B6%B2%E8%B7%AF%E7%94%A8_SAKURA_%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84_%E7%94%9F%E6%B4%BB%E9%A4%A8_240418.pdf#search=EH0810A6"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10400,
      "currency": "TWD",
      "converted": 10400,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1203204634&cgp=11700",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 櫻花 EH0810A6 8 加侖 6 kW 儲熱式電熱水器",
      "evidenceSnippet": "momo 購物網 櫻花 EH0810A6 8 加侖 6 kW 儲熱式電熱水器（品號 11841419）。LBJ 價格歷史顯示，2026-11-15 的最低價為 NT$10,400。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-22",
      "note": "此品號含基本安裝，與 EH0810M6 分開查價。耗材、配電及搬運另行確認。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SAKURA EH0810A6\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20EH0810A6%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA EH0810A6\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20EH0810A6%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA EH0810A6\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20EH0810A6%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA EH0810A6\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20EH0810A6%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA EH0810A6\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20EH0810A6%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 89,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "SAKURA 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "SAKURA",
      "儲熱式",
      "含基本安裝"
    ]
  },
  {
    "id": "waterheater-sakura-sh125",
    "category": "waterheater",
    "rank": 23,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "instant",
    "brand": "SAKURA",
    "model": "SH125",
    "name": "SAKURA SH125 即熱式電熱水器",
    "price": {
      "currency": "TWD",
      "amount": 7850,
      "converted": 7850,
      "confidence": "SAKURA 台灣官方產品型錄 exact-model 建議售價 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。"
    },
    "installation": {
      "status": "included_basic",
      "note": "建議售價含基本安裝，不含耗材及運送；須確認專用迴路線徑與斷路器"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMBM31A900FZFAL/000001_1769664709.jpg",
    "buyUrl": "https://www.sakura.com.tw/Uploads/Catalog/6516c7d9-7c55-4723-8027-f224d2e65dd8/%E7%B6%B2%E8%B7%AF%E7%94%A8_SAKURA_%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84_%E7%94%9F%E6%B4%BB%E9%A4%A8_240418.pdf#search=SH125",
    "buyLabel": "SAKURA 台灣官方產品型錄 exact-model 建議售價（來源待確認）",
    "specs": [
      "類型：即熱式電熱水器",
      "能源／氣源：電力；9.9 kW",
      "熱水能力：約 3–6 L/min，隨進水溫與設定而變",
      "能效：即開即熱、無儲槽待機損失",
      "安裝位置：浴室乾燥可維修處；避免直接淋水",
      "尺寸：寬 20.6 x 深 9.2 x 高 37.7 cm",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需穩定進出水與接地",
      "安全裝置：漏電、過熱、空燒與水流連動保護",
      "溫控／操作：多段功率／水溫調整",
      "安裝／加價：建議售價含基本安裝，不含耗材及運送；須確認專用迴路線徑與斷路器"
    ],
    "description": "平時用小流量蓮蓬頭洗澡，可對照每分鐘 3 至 6 公升的適用水量。無段自動調溫的瞬熱式設計省去等待儲水桶加熱的時間。",
    "descriptionSources": ["https://www.sakura.com.tw/Uploads/Catalog/6516c7d9-7c55-4723-8027-f224d2e65dd8/%E7%B6%B2%E8%B7%AF%E7%94%A8_SAKURA_%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84_%E7%94%9F%E6%B4%BB%E9%A4%A8_240418.pdf#page=19", "https://www.home-life.tw/collections/taiwan/products/sh-125"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SAKURA SH125\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20SH125%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA SH125\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20SH125%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA SH125\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20SH125%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA SH125\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20SH125%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA SH125\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20SH125%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 89,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "SAKURA 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "SAKURA",
      "即熱式",
      "含基本安裝"
    ]
  },
  {
    "id": "waterheater-sakura-sh186",
    "category": "waterheater",
    "rank": 24,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "instant",
    "brand": "SAKURA",
    "model": "SH186",
    "name": "SAKURA SH186 即熱式電熱水器",
    "price": {
      "currency": "TWD",
      "amount": 6150,
      "converted": 6150,
      "confidence": "SAKURA 台灣官方產品型錄 exact-model 建議售價 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。"
    },
    "installation": {
      "status": "included_basic",
      "note": "建議售價含基本安裝，不含耗材及運送；須確認專用迴路線徑與斷路器"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMBM31A900FZF9U/000001_1769664735.jpg",
    "buyUrl": "https://www.sakura.com.tw/Uploads/Catalog/6516c7d9-7c55-4723-8027-f224d2e65dd8/%E7%B6%B2%E8%B7%AF%E7%94%A8_SAKURA_%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84_%E7%94%9F%E6%B4%BB%E9%A4%A8_240418.pdf#search=SH186",
    "buyLabel": "SAKURA 台灣官方產品型錄 exact-model 建議售價（來源待確認）",
    "specs": [
      "類型：即熱式電熱水器",
      "能源／氣源：電力；10.1 kW",
      "熱水能力：約 3–6 L/min，隨進水溫與設定而變",
      "能效：即開即熱、無儲槽待機損失",
      "安裝位置：浴室乾燥可維修處；避免直接淋水",
      "尺寸：寬 23 x 深 13 x 高 35 cm",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需穩定進出水與接地",
      "安全裝置：漏電、過熱、空燒與水流連動保護",
      "溫控／操作：多段功率／水溫調整",
      "安裝／加價：建議售價含基本安裝，不含耗材及運送；須確認專用迴路線徑與斷路器"
    ],
    "description": "習慣轉動旋鈕選擇冷暖，這款即熱式電熱水器提供五段調溫。使用省水蓮蓬頭時，可先核對每分鐘 3 公升的啟動流量。",
    "descriptionSources": ["https://www.sakura.com.tw/Uploads/Catalog/6516c7d9-7c55-4723-8027-f224d2e65dd8/%E7%B6%B2%E8%B7%AF%E7%94%A8_SAKURA_%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84_%E7%94%9F%E6%B4%BB%E9%A4%A8_240418.pdf#page=19", "https://sakura-rinnai.tw/product/sh-186-%E4%BA%94%E6%AE%B5%E8%AA%BF%E6%BA%AB%E9%9B%BB%E7%86%B1%E6%B0%B4%E5%99%A8/"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SAKURA SH186\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20SH186%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA SH186\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20SH186%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA SH186\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20SH186%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA SH186\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20SH186%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA SH186\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20SH186%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 89,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "SAKURA 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "SAKURA",
      "即熱式",
      "含基本安裝"
    ]
  },
  {
    "id": "waterheater-haier-hr-es15vsvh1",
    "category": "waterheater",
    "rank": 25,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "storage",
    "brand": "Haier",
    "model": "HR-ES15VSVH1",
    "name": "Haier HR-ES15VSVH1 儲熱式電熱水器",
    "price": {
      "currency": "TWD",
      "amount": 12800,
      "converted": 12800,
      "confidence": "2026-12-15 原廠建議售價，供貨待確認",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-12-15 海爾台灣 15 加侖款標示 12,800 元為建議售價，通路現價與供貨另詢。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價未含未列管線與配電；需 220V 專用迴路與牆體承重確認"
    },
    "image": "https://www.haierpro.com.tw/wp-content/uploads/VH1F.jpg",
    "buyUrl": "https://www.haierpro.com.tw/product/vh1/",
    "buyLabel": "Haier 台灣官方（建議售價／查看官方資料）",
    "specs": [
      "類型：儲熱式電熱水器",
      "能源／氣源：電力；15 加侖儲槽；2.2 kW",
      "熱水能力：15 加侖",
      "能效：能源效率第 5 級；IPX4",
      "安裝位置：室內壁掛；結構須承載滿水重量",
      "尺寸：寬 41 x 深 42.1 x 高 78.1 cm",
      "重量：20 kg",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需冷熱水、洩壓及排水管路",
      "安全裝置：漏電、過熱、乾燒、逆止與洩壓保護",
      "溫控／操作：溫度旋鈕與儲槽保溫",
      "安裝／加價：官方建議售價未含未列管線與配電；需 220V 專用迴路與牆體承重確認"
    ],
    "description": "想讓長輩也能直接轉動旋鈕調溫，這款白色儲熱式電熱水器操作簡單，15 加侖儲槽採搪瓷塗層內膽，能預存日常盥洗熱水。",
    "descriptionSources": ["https://www.haierpro.com.tw/product/vh1/"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Haier HR-ES15VSVH1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20HR-ES15VSVH1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier HR-ES15VSVH1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20HR-ES15VSVH1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier HR-ES15VSVH1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20HR-ES15VSVH1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier HR-ES15VSVH1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20HR-ES15VSVH1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier HR-ES15VSVH1\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20HR-ES15VSVH1%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 88,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Haier 台灣公司貨；整機 2 年、內膽 5 年，仍以保證書為準",
    "tags": [
      "電熱水器",
      "Haier",
      "儲熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-haier-hr-es20hj5d",
    "category": "waterheater",
    "rank": 26,
    "budget": "mid",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "storage",
    "brand": "Haier",
    "model": "HR-ES20HJ5D",
    "name": "Haier HR-ES20HJ5D 儲熱式電熱水器（橫掛）",
    "price": {
      "currency": "TWD",
      "amount": 28680,
      "converted": 28680,
      "confidence": "Haier 海爾台灣官方商城 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價未含未列管線與配電；雙加熱負載須由電工核算專用迴路"
    },
    "image": "https://www.haierpro.com.tw/wp-content/uploads/5D-1.jpg",
    "buyUrl": "https://www.haierpro.com.tw/product/5d/",
    "buyLabel": "Haier 海爾台灣官方商城",
    "specs": [
      "類型：儲熱式電熱水器（橫掛）",
      "能源／氣源：電力；20 加侖儲槽；3 kW＋3D 輔助加熱 3 kW",
      "熱水能力：20 加侖",
      "能效：儲熱保溫；能效依台灣官方標示",
      "安裝位置：室內橫掛；結構須承載滿水重量",
      "尺寸：查不到",
      "重量：26 kg",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需冷熱水、洩壓及排水管路",
      "安全裝置：漏電、過熱、乾燒、逆止與洩壓保護",
      "溫控／操作：電子溫控；一般與快速加熱模式",
      "安裝／加價：官方建議售價未含未列管線與配電；雙加熱負載須由電工核算專用迴路"
    ],
    "description": "每晚固定時間幫孩子洗澡，可預約水溫和洗浴時間。這款 20 加侖橫掛式電熱水器另有 3D 速熱功能，臨時提早回家也能切換。",
    "descriptionSources": ["https://www.haierpro.com.tw/product/5d/"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 18400,
      "currency": "TWD",
      "converted": 18400,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1274133717&cgp=19000",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 海爾 HR-ES20HJ5D 20 加侖儲熱式電熱水器",
      "evidenceSnippet": "momo 購物網 海爾 HR-ES20HJ5D 20 加侖儲熱式電熱水器（品號 9316986）。LBJ 價格歷史顯示，2026-12-10 的最低價為 NT$18,400。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-22",
      "note": "此為含基本安裝的通路價格紀錄。未計額外配線、管材與現場施工費。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Haier HR-ES20HJ5D\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20HR-ES20HJ5D%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier HR-ES20HJ5D\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20HR-ES20HJ5D%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier HR-ES20HJ5D\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20HR-ES20HJ5D%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier HR-ES20HJ5D\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20HR-ES20HJ5D%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier HR-ES20HJ5D\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20HR-ES20HJ5D%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 88,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Haier 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "Haier",
      "儲熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-haier-hr-ei65ze1",
    "category": "waterheater",
    "rank": 27,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "instant",
    "brand": "Haier",
    "model": "HR-EI65ZE1",
    "name": "Haier HR-EI65ZE1 變頻即熱式電熱水器",
    "price": {
      "currency": "TWD",
      "amount": 10990,
      "converted": 10990,
      "confidence": "Haier 海爾台灣官方商城 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價未含未列配線；需 220V 約 30A 專用迴路、接地與合格斷路器"
    },
    "image": "https://www.haierpro.com.tw/wp-content/uploads/facebooking%E5%8D%B3%E7%86%B1%E5%BC%8F%E9%9B%BB%E7%86%B1%E6%B0%B4%E5%99%A8ZE1.jpg",
    "buyUrl": "https://www.haierpro.com.tw/product/ze1-6500w/",
    "buyLabel": "Haier 海爾台灣官方商城",
    "specs": [
      "類型：變頻即熱式電熱水器",
      "能源／氣源：電力；6.5 kW；額定電流 29.5A",
      "熱水能力：依進水溫與流量變化；設定 30–55°C",
      "能效：即開即熱、無儲槽待機損失；IPX4",
      "安裝位置：浴室乾燥可維修處；避免直接淋水",
      "尺寸：查不到",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需穩定進出水與接地",
      "安全裝置：漏電、過熱、空燒與水流連動保護",
      "溫控／操作：變頻恆溫；30–55°C 數位設定",
      "安裝／加價：官方建議售價未含未列配線；需 220V 約 30A 專用迴路、接地與合格斷路器"
    ],
    "description": "偶爾才使用的客浴可選 6.5 kW 瞬熱式電熱水器，免去整桶保溫。數位面板可設定 30 至 55°C，並由變頻系統調節加熱功率。",
    "descriptionSources": ["https://www.haierpro.com.tw/product/ze1-6500w/"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8901,
      "currency": "TWD",
      "converted": 8901,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1234136016&cgp=9396",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 海爾 HR-EI65ZE1 6.5 kW 瞬熱式電熱水器",
      "evidenceSnippet": "momo 購物網 海爾 HR-EI65ZE1 6.5 kW 瞬熱式電熱水器（品號 13406516）。LBJ 價格歷史顯示，2026-12-10 的最低價為 NT$8,901。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-22",
      "note": "Lowcast 同品號當日也記錄 NT$8,901。此刊登含基本安裝，增設專用迴路及配線費用須另核。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Haier HR-EI65ZE1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20HR-EI65ZE1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier HR-EI65ZE1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20HR-EI65ZE1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier HR-EI65ZE1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20HR-EI65ZE1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier HR-EI65ZE1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20HR-EI65ZE1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier HR-EI65ZE1\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20HR-EI65ZE1%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 88,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Haier 台灣公司貨；整機 1 年、加熱體 5 年；登錄延長依當期官方辦法",
    "tags": [
      "電熱水器",
      "Haier",
      "即熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-hcg-e7122b",
    "category": "waterheater",
    "rank": 28,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "instant",
    "brand": "HCG",
    "model": "E7122B",
    "name": "HCG E7122B 即熱式電熱水器",
    "price": {
      "currency": "TWD",
      "amount": 5400,
      "converted": 5400,
      "confidence": "2026-11-01 人工核對同型號官方建議售價；非通路成交或現貨價格。",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-01 HCG官方E7122B原頁同時列牌價7800元與建議售價5400元，採明示建議售價；官方資料頁沒有可購庫存承諾，安裝費另確認。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未含未列配線與管材；需 220V 專用迴路、接地與合格斷路器"
    },
    "image": "https://www.hcg.com.tw/public/upload/%E5%BB%9A%E5%85%B7%E7%94%A2%E5%93%81%E5%A4%A7%E9%A0%AD%E7%85%A7/05_%E7%86%B1%E6%B0%B4%E5%99%A8%20%E7%9E%AC%E9%96%93%E9%9B%BB%E8%83%BD%E5%9E%8B%E7%86%B1%E6%B0%B4%E5%99%A8/E7122B/E7122B-200.png",
    "buyUrl": "https://www.hcg.com.tw/public/tw/product/detail/E7122B",
    "buyLabel": "查看官方資料（建議售價）",
    "specs": [
      "類型：即熱式電熱水器",
      "能源／氣源：電力；8.8 kW",
      "熱水能力：依進水溫與流量變化",
      "能效：即開即熱、無儲槽待機損失",
      "安裝位置：浴室乾燥可維修處；避免直接淋水",
      "尺寸：查不到",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需穩定進出水與接地",
      "安全裝置：漏電、過熱、空燒與水流連動保護",
      "溫控／操作：多段功率與溫度控制",
      "安裝／加價：官方定價未含未列配線與管材；需 220V 專用迴路、接地與合格斷路器"
    ],
    "description": "偏好藍色衛浴配件又想省下儲水桶空間，可選海洋藍壁掛式瞬熱電熱水器。最高加熱功率為 8.8 kW，出水溫度會隨流量改變。",
    "descriptionSources": ["https://www.hcg.com.tw/public/tw/product/detail/E7122B"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4185,
      "currency": "TWD",
      "converted": 4185,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1220607047&cgp=4274",
      "sourceTitle": "LBJ 比價撿便宜｜momo HCG E7122B",
      "evidenceSnippet": "momo 商品 12829423（HCG E7122B）對應 LBJ 追蹤編號 1220607047，於 2026-12-26 記錄的公開價為期間最低 NT$4,185。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限未含安裝的主機，配線與施工另計。以同一刊登過往日期的公開價格為準，未扣個人券、點數與信用卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HCG E7122B\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HCG%20E7122B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HCG E7122B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HCG%20E7122B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HCG E7122B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HCG%20E7122B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HCG E7122B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HCG%20E7122B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HCG E7122B\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HCG%20E7122B%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 87,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "HCG 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "HCG",
      "即熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-hcg-e7120w",
    "category": "waterheater",
    "rank": 29,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "instant",
    "brand": "HCG",
    "model": "E7120W",
    "name": "HCG E7120W 即熱式電熱水器",
    "price": {
      "currency": "TWD",
      "amount": 5500,
      "converted": 5500,
      "confidence": "2026-11-01 人工核對同型號官方建議售價；非通路成交或現貨價格。",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-01 HCG官方E7120W原頁同時列牌價7900元與建議售價5500元，採明示建議售價；官方資料頁沒有可購庫存承諾，安裝費另確認。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方定價未含未列配線與管材；需 220V 專用迴路、接地與合格斷路器"
    },
    "image": "https://www.hcg.com.tw/upload/%E5%BB%9A%E5%85%B7%E7%94%A2%E5%93%81%E5%A4%A7%E9%A0%AD%E7%85%A7/05_%E7%86%B1%E6%B0%B4%E5%99%A8%20%E7%9E%AC%E9%96%93%E9%9B%BB%E8%83%BD%E5%9E%8B%E7%86%B1%E6%B0%B4%E5%99%A8/E7120W.P/E7120W-200.png",
    "buyUrl": "https://www.hcg.com.tw/tw/product/detail/E7120W",
    "buyLabel": "查看官方資料（建議售價）",
    "specs": [
      "類型：即熱式電熱水器",
      "能源／氣源：電力；10.1 kW",
      "熱水能力：依進水溫與流量變化",
      "能效：即開即熱、無儲槽待機損失",
      "安裝位置：浴室乾燥可維修處；避免直接淋水",
      "尺寸：查不到",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需穩定進出水與接地",
      "安全裝置：漏電、過熱、空燒與水流連動保護",
      "溫控／操作：多段功率與溫度控制",
      "安裝／加價：官方定價未含未列配線與管材；需 220V 專用迴路、接地與合格斷路器"
    ],
    "description": "白色系小浴室想保留牆面收納空間，可比較這款深 12.5 公分的花樣白壁掛機。電熱功率最高 10.1 kW，用水時才加熱。",
    "descriptionSources": ["https://www.hcg.com.tw/tw/product/detail/E7120W"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HCG E7120W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HCG%20E7120W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HCG E7120W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HCG%20E7120W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HCG E7120W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HCG%20E7120W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HCG E7120W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HCG%20E7120W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HCG E7120W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HCG%20E7120W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 87,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "HCG 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "HCG",
      "即熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-hcg-eq1020a",
    "category": "waterheater",
    "rank": 30,
    "budget": "value",
    "channel": "tw",
    "type": "electric",
    "electricSubtype": "instant",
    "brand": "HCG",
    "model": "EQ1020A",
    "name": "HCG EQ1020A 即熱式電熱水器",
    "price": {
      "currency": "TWD",
      "amount": 14700,
      "converted": 14700,
      "confidence": "HCG 台灣官方產品頁 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價未含未列配線與管材；需約 45A 專用迴路、接地與合格斷路器"
    },
    "image": "https://www.hcg.com.tw/public/upload/%E5%BB%9A%E5%85%B7%E7%94%A2%E5%93%81%E5%A4%A7%E9%A0%AD%E7%85%A7/05_%E7%86%B1%E6%B0%B4%E5%99%A8%20%E7%9E%AC%E9%96%93%E9%9B%BB%E8%83%BD%E5%9E%8B%E7%86%B1%E6%B0%B4%E5%99%A8/EQ1020.A/EQ1020A-200-2.png",
    "buyUrl": "https://www.hcg.com.tw/public/tw/product/detail/EQ1020A",
    "buyLabel": "HCG 台灣官方產品頁",
    "specs": [
      "類型：即熱式電熱水器",
      "能源／氣源：電力；9.9 kW",
      "熱水能力：1.6–6 L/min",
      "能效：即開即熱、無儲槽待機損失",
      "安裝位置：浴室乾燥可維修處；避免直接淋水",
      "尺寸：寬 49.5 x 深 5.4 x 高 32.3 cm",
      "重量：查不到",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免排氣；需穩定進出水與接地",
      "安全裝置：漏電、過熱、空燒與水流連動保護",
      "溫控／操作：電子恆溫；流量 1.6–6 L/min",
      "安裝／加價：官方建議售價未含未列配線與管材；需約 45A 專用迴路、接地與合格斷路器"
    ],
    "description": "走道窄、希望機身少突出牆面，這款數位變頻電熱水器深約 5.4 公分，採電子恆溫控制，適用流量為每分鐘 1.6 至 6 公升。",
    "descriptionSources": ["https://www.hcg.com.tw/public/tw/product/detail/EQ1020A"],
    "pros": [
      "不燃燒瓦斯，沒有燃燒廢氣",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "220V 專用迴路與線徑不足時不能直接安裝",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "無瓦斯條件且可配置合規 220V 專用迴路的住宅",
    "recommendation": "選購重點：不燃燒瓦斯，沒有燃燒廢氣；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 11572,
      "currency": "TWD",
      "converted": 11572,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1237710974&cgp=11695",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 HCG 和成 EQ1020A 數位變頻瞬熱電熱水器",
      "evidenceSnippet": "Yahoo 購物中心 HCG 和成 EQ1020A 數位變頻瞬熱電熱水器（品號 11472437）。LBJ 價格歷史顯示，2025-07-21 的最低價為 NT$11,572。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-22",
      "note": "原賣場明列不含安裝，不計配電、管材與現場施工。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HCG EQ1020A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HCG%20EQ1020A%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HCG EQ1020A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HCG%20EQ1020A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HCG EQ1020A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HCG%20EQ1020A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HCG EQ1020A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HCG%20EQ1020A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HCG EQ1020A\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HCG%20EQ1020A%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 87,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "HCG 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "電熱水器",
      "HCG",
      "即熱式",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-rechi-at-062ai11-ydle",
    "category": "waterheater",
    "rank": 31,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "RECHI",
    "model": "AT-062AI11(YDLE)",
    "name": "RECHI AT-062AI11(YDLE) 一體直熱式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 120680,
      "converted": 120680,
      "confidence": "中詮 RECHI AT-062AI11(YDLE) exact-model 標準安裝含稅總價 2026-08-14 exact-model 公開新品價",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。",
      "retained": true
    },
    "installation": {
      "status": "included_basic",
      "note": "標準安裝到好含稅總價；現場升級材料、吊掛、基礎與超額配管配電另計"
    },
    "image": "https://www.rechi.com/rechi_img/2026_%E7%91%9E%E6%99%BA%E7%86%B1%E6%B3%B5_%20AT-062AI_%E5%B0%81%E9%9D%A2-1.jpg",
    "buyUrl": "https://www.taiwancce.com/pages/CP2211#AT-062AI11",
    "buyLabel": "中詮 RECHI AT-062AI11(YDLE) exact-model 標準安裝含稅總價（來源待確認）",
    "specs": [
      "類型：一體直熱式空氣源熱泵熱水器",
      "能源／氣源：電力；R410A；內建 113 L 儲槽；3.0 kW 電輔熱",
      "熱水能力：113 L；製熱能力 6.0 kW；額定供水量 135 L/h（升溫 40°C）",
      "能效：COP 4.72；額定輸入 1.27 kW",
      "安裝位置：屋外或半戶外通風處；限自來水，須保留進排風與維修空間",
      "尺寸：寬 56 x 深 56 x 高 167.8 cm",
      "重量：107 kg",
      "電壓／頻率：220V／單相／60Hz",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與洩壓排水",
      "安全裝置：冷媒高壓／洩漏、壓縮機過溫、電流／漏電、水溫與水流異常保護",
      "溫控／操作：ECO／AI／Turbo 模式；熱泵最高 55°C、搭配電輔熱最高 65°C",
      "安裝／加價：標準安裝到好含稅總價；現場升級材料、吊掛、基礎與超額配管配電另計"
    ],
    "description": "平日習慣分開洗澡，假日偶爾多人接續用水，可在節能、智慧與強力模式間切換。這款一體直熱式熱泵內建 113 公升儲槽。",
    "descriptionSources": ["https://www.taipeibex.com.tw/zh-tw/product/A35C78EA23E40D1B8916DB4371ECEE1EBD06328E13257F53/info.html?cr=1080&lt=data", "https://www.rechi.com/chn/Product/heat_pump"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
    "releaseDate": "2025",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"RECHI AT-062AI11(YDLE)\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22RECHI%20AT-062AI11(YDLE)%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"RECHI AT-062AI11(YDLE)\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22RECHI%20AT-062AI11(YDLE)%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"RECHI AT-062AI11(YDLE)\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22RECHI%20AT-062AI11(YDLE)%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"RECHI AT-062AI11(YDLE)\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22RECHI%20AT-062AI11(YDLE)%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"RECHI AT-062AI11(YDLE)\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22RECHI%20AT-062AI11(YDLE)%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 86,
    "voltage": "220V／單相／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "RECHI 瑞智台灣公司貨；全機 2 年、壓縮機 3 年，依原廠說明書與安裝條款",
    "tags": [
      "熱泵熱水器",
      "RECHI",
      "空氣源熱泵",
      "含基本安裝"
    ]
  },
  {
    "id": "waterheater-hmk-hmt-010200",
    "category": "waterheater",
    "rank": 32,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "HMK",
    "model": "HMT-010200",
    "name": "HMK HMT-010200 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 71250,
      "converted": 71250,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "2026-12-15 樂天商品頁僅顯示安全驗證，無法核實同款售價與供貨。 保留先前參考價 TWD 71,250，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "通路商品頁未明示基本安裝範圍；須索取場勘、管材、配電、樓層與吊運明細"
    },
    "image": "https://tshop.r10s.com/35d/eef/c3cd/329a/f0ab/6fdf/64c2/1161ecb3a50242ac110003.jpg",
    "buyUrl": "https://www.rakuten.com.tw/shop/pokitchen/product/9916923197/",
    "buyLabel": "樂天市場 KW 廚房世界（供貨待確認）",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；R134a；內建 170 L 儲槽",
      "熱水能力：170 L；製熱能力 3.7 kW",
      "能效：COP 3.9；額定輸入 0.95 kW",
      "安裝位置：陽台或屋外非密閉通風處；須保留進排風與維修空間",
      "尺寸：寬 65 x 深 65 x 高 149 cm",
      "重量：88 kg",
      "電壓／頻率：220V／單相／60Hz",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與洩壓排水",
      "安全裝置：過熱、漏電、乾燒與儲槽洩壓保護；須依原廠手冊施工",
      "溫控／操作：觸控面板；節能、自動與電熱模式；額定水溫 55°C、最高 70°C",
      "安裝／加價：通路商品頁未明示基本安裝範圍；須索取場勘、管材、配電、樓層與吊運明細"
    ],
    "description": "住宅要集中供應盥洗熱水，可用這款一體式熱泵的 170 公升不鏽鋼內桶預先儲水。風機採側進側出，場勘時可一併評估通風空間。",
    "descriptionSources": ["https://www.homemark.com.tw/products-post/yitishi/"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HMK HMT-010200\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HMK%20HMT-010200%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HMK HMT-010200\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HMK%20HMT-010200%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HMK HMT-010200\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HMK%20HMT-010200%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HMK HMT-010200\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HMK%20HMT-010200%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HMK HMT-010200\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HMK%20HMT-010200%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 86,
    "voltage": "220V／單相／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "HMK 鴻茂台灣公司貨；官方標示全機 2 年，非自來水環境不在保固範圍",
    "tags": [
      "熱泵熱水器",
      "HMK",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-rechi-at-042ai",
    "category": "waterheater",
    "rank": 33,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "RECHI",
    "model": "AT-042AI",
    "name": "RECHI AT-042AI 一體直熱式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 58294,
      "converted": 58294,
      "confidence": "2026-12-22 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "Yahoo 此刊登已停售，尚未確認同版本替代賣場。保留先前參考價，購買前請確認供貨及實際售價。",
      "retained": true
    },
    "installation": {
      "status": "included_basic",
      "note": "通路公開價含基本安裝；偏遠、樓層、吊掛、基礎與超額配管配電另計"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/323300CF95-SP-12269220.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/Toppuror-%E6%B3%B0%E6%B5%A6%E6%A8%82-%E7%91%9E%E6%99%BA%E7%9B%B4%E7%86%B1%E5%BC%8F%E7%86%B1%E6%B3%B5%E7%86%B1%E6%B0%B4%E5%99%A8-%E5%90%AB%E5%9F%BA%E6%9C%AC%E5%AE%89%E8%A3%9D-AT-042AI-10249571.html",
    "buyLabel": "Yahoo購物中心（原刊登已停售）",
    "specs": [
      "類型：一體直熱式空氣源熱泵熱水器",
      "能源／氣源：電力；R410A；內建 65 L 儲槽",
      "熱水能力：65 L；製熱能力 4.0 kW；額定供水量 86 L/h（升溫 40°C）",
      "能效：COP 3.0；額定輸入 1.33 kW",
      "安裝位置：屋外或半戶外通風處；須保留進排風與維修空間",
      "尺寸：寬 72 x 深 38 x 高 82 cm",
      "重量：75 kg",
      "電壓／頻率：220V／單相／60Hz",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與洩壓排水",
      "安全裝置：冷媒高壓、壓縮機過溫、電流／漏電、水溫與水流異常保護",
      "溫控／操作：電子定溫；最高設定水溫 60°C",
      "安裝／加價：通路公開價含基本安裝；偏遠、樓層、吊掛、基礎與超額配管配電另計"
    ],
    "description": "設備區上方有窗戶或層架，機身高度是挑選重點。這款一體直熱式熱泵高 82 公分，內建 65 公升儲槽，可電子設定水溫。",
    "descriptionSources": ["https://www.toppurorhouse.com/product/%E7%86%B1%E6%B3%B5%E7%86%B1%E6%B0%B4%E5%99%A8/%E7%86%B1%E6%B3%B5%E7%86%B1%E6%B0%B4%E5%99%A8/%E7%91%9E%E6%99%BA%E7%9B%B4%E7%86%B1%E5%BC%8F%E7%86%B1%E6%B3%B5%E7%86%B1%E6%B0%B4%E5%99%A8-%E5%90%AB%E5%9F%BA%E6%9C%AC%E5%AE%89%E8%A3%9D-at-042ai-", "https://tw.buy.yahoo.com/gdsale/Toppuror-%E6%B3%B0%E6%B5%A6%E6%A8%82-%E7%91%9E%E6%99%BA%E7%9B%B4%E7%86%B1%E5%BC%8F%E7%86%B1%E6%B3%B5%E7%86%B1%E6%B0%B4%E5%99%A8-%E5%90%AB%E5%9F%BA%E6%9C%AC%E5%AE%89%E8%A3%9D-AT-042AI-10249571.html"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "2026-08-15 查無現售新品頁，Yahoo exact-model 頁已停售",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "規格參考：目前查無現售新品頁，不列為優先採購；若恢復供貨，仍須由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"RECHI AT-042AI\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22RECHI%20AT-042AI%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"RECHI AT-042AI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22RECHI%20AT-042AI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"RECHI AT-042AI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22RECHI%20AT-042AI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"RECHI AT-042AI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22RECHI%20AT-042AI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"RECHI AT-042AI\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22RECHI%20AT-042AI%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 86,
    "voltage": "220V／單相／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "RECHI 瑞智台灣公司貨；全機 2 年、壓縮機 3 年，依通路與原廠保證書",
    "tags": [
      "熱泵熱水器",
      "RECHI",
      "空氣源熱泵",
      "含基本安裝"
    ]
  },
  {
    "id": "waterheater-haier-hp80m8-9",
    "category": "waterheater",
    "rank": 34,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "Haier",
    "model": "HP80M8-9",
    "name": "Haier HP80M8-9 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 39000,
      "converted": 39000,
      "confidence": "Haier 海爾台灣官方商城 80L exact variation 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價另加基本安裝 NT$3,500；偏遠、樓層、配管配電與基礎另計"
    },
    "image": "https://www.haierpro.com.tw/wp-content/uploads/haier%E6%B5%B7%E7%88%BEM8%E7%B3%BB%E5%88%97R290%E7%86%B1%E6%B3%B580L-%E6%AD%A3%E9%9D%A2.png",
    "buyUrl": "https://www.haierpro.com.tw/product/m8/?attribute_pa_liter=80l",
    "buyLabel": "Haier 海爾台灣官方商城 80L exact variation",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；R290 冷媒；82 L 額定容量",
      "熱水能力：82 L；熱泵＋輔助電熱",
      "能效：COP 3.07",
      "安裝位置：半戶外或屋外通風處；R290 冷媒須依安裝規範留設空間",
      "尺寸：寬 49.2 x 深 54.7 x 高 118.4 cm",
      "重量：51 kg",
      "電壓／頻率：220–240V／60Hz",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與安全洩壓排水",
      "安全裝置：壓縮機、過熱、漏電、乾燒與洩壓保護",
      "溫控／操作：電子定溫、模式與定時操作",
      "安裝／加價：官方建議售價另加基本安裝 NT$3,500；偏遠、樓層、配管配電與基礎另計"
    ],
    "description": "想保留洗衣區地面空間，可評估這款壁掛式空氣源熱泵。80 公升級機型的額定容量為 82 公升，採 R290 冷媒並有輔助電熱。",
    "descriptionSources": ["https://www.haierpro.com.tw/product/m8/?attribute_pa_liter=80l", "https://www.haierpro.com.tw/wp-content/uploads/20251013%E6%B5%B7%E7%88%BE%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84-H.pdf#page=84"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 35000,
      "currency": "TWD",
      "converted": 35000,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1196052538&cgp=39000",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 海爾 HP80M8-9 M8 系列壁掛式熱泵熱水器",
      "evidenceSnippet": "momo 購物網 海爾 HP80M8-9 M8 系列壁掛式熱泵熱水器（品號 11586859）。LBJ 價格歷史顯示，2024-03-01 的最低價為 NT$35,000。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-22",
      "note": "原賣場 80L 級 R290 整機價格不含安裝，排除不同容量及單售組件。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Haier HP80M8-9\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20HP80M8-9%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier HP80M8-9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20HP80M8-9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier HP80M8-9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20HP80M8-9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier HP80M8-9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20HP80M8-9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier HP80M8-9\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20HP80M8-9%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 85,
    "voltage": "220–240V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Haier 台灣公司貨；整機 2 年、內膽 5 年，仍以保證書與安裝條款為準",
    "tags": [
      "熱泵熱水器",
      "Haier",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-haier-hp110m8-9",
    "category": "waterheater",
    "rank": 35,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "Haier",
    "model": "HP110M8-9",
    "name": "Haier HP110M8-9 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 43000,
      "converted": 43000,
      "confidence": "Haier 海爾台灣官方商城 110L exact variation 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價另加基本安裝 NT$5,000；偏遠、樓層、配管配電與基礎另計"
    },
    "image": "https://www.haierpro.com.tw/wp-content/uploads/haier%E6%B5%B7%E7%88%BEM8%E7%B3%BB%E5%88%97R290%E7%86%B1%E6%B3%B5110L-%E6%AD%A3%E9%9D%A2.png",
    "buyUrl": "https://www.haierpro.com.tw/product/m8/?attribute_pa_liter=110l",
    "buyLabel": "Haier 海爾台灣官方商城 110L exact variation",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；R290 冷媒；102 L 額定容量",
      "熱水能力：102 L；熱泵＋輔助電熱",
      "能效：COP 3.32",
      "安裝位置：半戶外或屋外通風處；R290 冷媒須依安裝規範留設空間",
      "尺寸：寬 49.2 x 深 54.7 x 高 133.4 cm",
      "重量：54 kg",
      "電壓／頻率：220–240V／60Hz",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與安全洩壓排水",
      "安全裝置：壓縮機、過熱、漏電、乾燒與洩壓保護",
      "溫控／操作：電子定溫、模式與定時操作",
      "安裝／加價：官方建議售價另加基本安裝 NT$5,000；偏遠、樓層、配管配電與基礎另計"
    ],
    "description": "晚上固定時段需要熱水，可用定時功能預先加熱。這款 110 公升級壁掛式熱泵的額定容量為 102 公升，機身高約 133 公分。",
    "descriptionSources": ["https://www.haierpro.com.tw/product/m8/?attribute_pa_liter=110l", "https://www.haierpro.com.tw/wp-content/uploads/20251013%E6%B5%B7%E7%88%BE%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84-H.pdf#page=84"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Haier HP110M8-9\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20HP110M8-9%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier HP110M8-9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20HP110M8-9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier HP110M8-9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20HP110M8-9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier HP110M8-9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20HP110M8-9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier HP110M8-9\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20HP110M8-9%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 85,
    "voltage": "220–240V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Haier 台灣公司貨；整機 2 年、內膽 5 年，仍以保證書與安裝條款為準",
    "tags": [
      "熱泵熱水器",
      "Haier",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-haier-hp150m8-9",
    "category": "waterheater",
    "rank": 36,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "Haier",
    "model": "HP150M8-9",
    "name": "Haier HP150M8-9 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 50000,
      "converted": 50000,
      "confidence": "Haier 海爾台灣官方商城 150L exact variation 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價另加基本安裝 NT$6,000；偏遠、樓層、配管配電與基礎另計"
    },
    "image": "https://www.haierpro.com.tw/wp-content/uploads/haier%E6%B5%B7%E7%88%BEM8%E7%B3%BB%E5%88%97R290%E7%86%B1%E6%B3%B5150L-%E6%AD%A3%E9%9D%A2.png",
    "buyUrl": "https://www.haierpro.com.tw/product/m8/?attribute_pa_liter=150l",
    "buyLabel": "Haier 海爾台灣官方商城 150L exact variation",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；R290 冷媒；149 L 額定容量",
      "熱水能力：149 L；熱泵＋輔助電熱",
      "能效：COP 3.39",
      "安裝位置：半戶外或屋外通風處；R290 冷媒須依安裝規範留設空間",
      "尺寸：寬 49.2 x 深 54.7 x 高 169.4 cm",
      "重量：64 kg",
      "電壓／頻率：220–240V／60Hz",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與安全洩壓排水",
      "安全裝置：壓縮機、過熱、漏電、乾燒與洩壓保護",
      "溫控／操作：電子定溫、模式與定時操作",
      "安裝／加價：官方建議售價另加基本安裝 NT$6,000；偏遠、樓層、配管配電與基礎另計"
    ],
    "description": "家人洗澡時間集中又想採壁掛設計，150 公升級熱泵可預存較多熱水。此版額定容量 149 公升，機身高度約 169 公分。",
    "descriptionSources": ["https://www.haierpro.com.tw/product/m8/?attribute_pa_liter=150l", "https://www.haierpro.com.tw/wp-content/uploads/20251013%E6%B5%B7%E7%88%BE%E5%85%A8%E7%94%A2%E5%93%81%E5%9E%8B%E9%8C%84-H.pdf#page=84"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Haier HP150M8-9\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20HP150M8-9%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier HP150M8-9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20HP150M8-9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier HP150M8-9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20HP150M8-9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier HP150M8-9\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20HP150M8-9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier HP150M8-9\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20HP150M8-9%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 85,
    "voltage": "220–240V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Haier 台灣公司貨；整機 2 年、內膽 5 年，仍以保證書與安裝條款為準",
    "tags": [
      "熱泵熱水器",
      "Haier",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-atlantic-exp-200",
    "category": "waterheater",
    "rank": 37,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "Atlantic",
    "model": "EXP 200",
    "name": "Atlantic EXP 200 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 123750,
      "converted": 123750,
      "basis": "retailer_current",
      "scope": "single_unit",
      "confidence": "玉山淨水 2026-09-06 手動選取 EXP-200（200 公升）核實公開新品價；不含基本安裝"
    },
    "installation": {
      "status": "excluded",
      "note": "玉山選項明示不含基本安裝；配管、配線、冷凝排水、導風及吊運等施工費用須另向通路確認"
    },
    "image": "https://img.gogoshop.cloud/db5b8816/81ABAIZdwBa.png",
    "buyUrl": "https://www.yushanwater.com.tw/products/atn_whexplorer",
    "buyLabel": "玉山淨水｜選 EXP-200（200 公升，不含基本安裝）",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；200 L 儲槽",
      "熱水能力：200 L",
      "能效：熱泵運轉；COP 依台灣代理規格表",
      "安裝位置：室內導風或半戶外通風處；須保留進排風及維修空間",
      "尺寸：查不到",
      "重量：80 kg",
      "電壓／頻率：220V／60Hz（台灣代理規格，施工前再確認迴路）",
      "排氣／給排水：免燃燒排氣；需進排風、冷凝排水、冷熱水與洩壓排水",
      "安全裝置：壓縮機、過熱、漏電與洩壓保護",
      "溫控／操作：電子定溫與熱泵／輔助加熱模式",
      "安裝／加價：玉山選項明示不含基本安裝；配管、配線、冷凝排水、導風及吊運等施工費用須另向通路確認"
    ],
    "description": "習慣提早備好全家洗澡用水，可用數位面板設定溫度。這款落地式熱泵搭配 200 公升琺瑯內膽及發泡隔熱層，減少儲水散熱。",
    "descriptionSources": ["https://www.atlantic.tw/%E4%BA%9E%E7%B7%B9%E5%A8%9C%E7%86%B1%E6%B3%B5.html", "https://www.yushanwater.com.tw/products/atn_whexplorer"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Atlantic EXP 200\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Atlantic%20EXP%20200%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Atlantic EXP 200\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Atlantic%20EXP%20200%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Atlantic EXP 200\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Atlantic%20EXP%20200%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Atlantic EXP 200\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Atlantic%20EXP%20200%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Atlantic EXP 200\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Atlantic%20EXP%20200%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 84,
    "voltage": "220V／60Hz（台灣代理規格，施工前再確認迴路） 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Atlantic 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "熱泵熱水器",
      "Atlantic",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-atlantic-exp-270",
    "category": "waterheater",
    "rank": 38,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "Atlantic",
    "model": "EXP 270",
    "name": "Atlantic EXP 270 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 134250,
      "converted": 134250,
      "basis": "retailer_current",
      "scope": "single_unit",
      "confidence": "玉山淨水 2026-09-06 現行原商品頁明列 EXP-270（270 公升）134,250 元；連往購物頁後須手動選 EXP-270，已核實同價；安裝另計"
    },
    "installation": {
      "status": "excluded",
      "note": "原商品頁明示安裝費用另計；連往玉山購物頁後須選 EXP-270（270 公升、不含基本安裝），配管、配線、冷凝排水、導風及吊運等施工費用另向通路確認"
    },
    "image": "https://img.gogoshop.cloud/db5b8816/wIDBAYZdwBa.png",
    "buyUrl": "https://www.yushan-water.com.tw/product-detail-3344702.html",
    "buyLabel": "玉山淨水｜EXP-270 270 公升（購物頁手選 270、安裝另計）",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；270 L 儲槽",
      "熱水能力：270 L",
      "能效：熱泵運轉；COP 依台灣代理規格表",
      "安裝位置：室內導風或半戶外通風處；須保留進排風及維修空間",
      "尺寸：查不到",
      "重量：92 kg",
      "電壓／頻率：220V／60Hz（台灣代理規格，施工前再確認迴路）",
      "排氣／給排水：免燃燒排氣；需進排風、冷凝排水、冷熱水與洩壓排水",
      "安全裝置：壓縮機、過熱、漏電與洩壓保護",
      "溫控／操作：電子定溫與熱泵／輔助加熱模式",
      "安裝／加價：玉山原商品頁明示安裝費用另計；購物頁須手選 EXP-270（270 公升、不含基本安裝），配管、配線、冷凝排水、導風及吊運等施工費用另行確認"
    ],
    "description": "透天住宅有多間浴室，規劃晚間集中用水時可評估 270 公升落地式熱泵。電子恆溫搭配輔助加熱，能依熱水需求調整運轉模式。",
    "descriptionSources": ["https://www.atlantic.tw/%E4%BA%9E%E7%B7%B9%E5%A8%9C%E7%86%B1%E6%B3%B5.html", "https://www.yushanwater.com.tw/products/atn_whexplorer"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Atlantic EXP 270\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Atlantic%20EXP%20270%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Atlantic EXP 270\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Atlantic%20EXP%20270%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Atlantic EXP 270\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Atlantic%20EXP%20270%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Atlantic EXP 270\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Atlantic%20EXP%20270%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Atlantic EXP 270\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Atlantic%20EXP%20270%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 84,
    "voltage": "220V／60Hz（台灣代理規格，施工前再確認迴路） 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Atlantic 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "熱泵熱水器",
      "Atlantic",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-atlantic-egeo-250",
    "category": "waterheater",
    "rank": 39,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "Atlantic",
    "model": "EGEO 250",
    "name": "Atlantic EGEO 250 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 108750,
      "converted": 108750,
      "basis": "retailer_current",
      "scope": "single_unit",
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "note": "玉山淨水 EGEO 250 同型新品公開價 NT$108,750，頁面顯示可下單，庫存 2。原頁型號圖片及規格明示 250L、71kg 與 220V。限宜花東配送，未含基本安裝，需先場勘。台灣代理原頁為 NT$145,000 建議售價。"
    },
    "installation": {
      "status": "excluded",
      "note": "限宜蘭、花蓮、臺東配送。設備價不含基本安裝，需先場勘並另行報價。"
    },
    "image": "https://img.gogoshop.cloud/db5b8816/k_8AETsYwBa.png",
    "buyUrl": "https://www.yushanwater.com.tw/products/atn_whegeo_250",
    "buyLabel": "玉山淨水（限宜花東配送）",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；250 L 儲槽",
      "熱水能力：250 L",
      "能效：熱泵運轉；COP 依台灣代理規格表",
      "安裝位置：室內導風或半戶外通風處；須保留進排風及維修空間",
      "尺寸：寬 58 x 深 64 x 高 178 cm",
      "重量：71 kg",
      "電壓／頻率：220V／60Hz（台灣代理規格，施工前再確認迴路）",
      "排氣／給排水：免燃燒排氣；需進排風、冷凝排水、冷熱水與洩壓排水",
      "安全裝置：壓縮機、過熱、漏電與洩壓保護",
      "溫控／操作：電子定溫與全自動熱泵運轉",
      "安裝／加價：限宜花東配送，場勘及基本安裝另計。"
    ],
    "description": "想讓熱泵自動維持整桶熱水溫度，可選這款 250 公升落地機。機身寬 58 公分、深 64 公分，便於對照洗衣區預留的位置。",
    "descriptionSources": ["https://www.taada.com.tw/products/atlantic-egeo-heat-pump/", "https://www.yushanwater.com.tw/products/atn_whegeo_250"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Atlantic EGEO 250\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Atlantic%20EGEO%20250%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Atlantic EGEO 250\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Atlantic%20EGEO%20250%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Atlantic EGEO 250\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Atlantic%20EGEO%20250%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Atlantic EGEO 250\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Atlantic%20EGEO%20250%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Atlantic EGEO 250\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Atlantic%20EGEO%20250%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 84,
    "voltage": "220V／60Hz（台灣代理規格，施工前再確認迴路） 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "玉山淨水台灣賣場標示機體 1 年、內膽 5 年、電熱管 3 年。",
    "tags": [
      "熱泵熱水器",
      "Atlantic",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-a-o-smith-cahp-1-5dt-80",
    "category": "waterheater",
    "rank": 40,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "A.O. Smith",
    "model": "CAHP-1.5DT-80",
    "name": "A.O. Smith CAHP-1.5DT-80 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 151800,
      "converted": 151800,
      "confidence": "2026-12-26 原頁存取受限，未確認當日售價及供貨",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "保留先前參考價。原頁存取受限，未確認當日售價及供貨，購買前請向通路確認。先前紀錄：A.O. Smith 台灣官網 CAHP-1.5DT-80 熱泵整機售價 151,800 元。基本安裝另加 8,300 元，吊運、樓層搬運與額外材料另計。",
      "retained": true
    },
    "installation": {
      "status": "excluded",
      "note": "台灣官網基本安裝另選加購 NT$8,300，含進出水管共 5 m、排水軟管 5 m、電源線 3 m；超出材料、吊運與樓層搬運另計。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/88AEBD5AF9-SP-20236556.jpg",
    "buyUrl": "https://www.aosmith.com.tw/product/?id=8&mode=detail&top=12&type_id=3",
    "buyLabel": "A.O. Smith 台灣官網",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；80 加侖／約 300 L 儲槽",
      "熱水能力：80 加侖（約 300 L）",
      "能效：空氣源熱泵；效率依台灣官方規格",
      "安裝位置：屋外通風平整基礎；須保留維修及進排風空間",
      "尺寸：寬 68.6 x 深 91 x 高 170 cm",
      "重量：161 kg",
      "電壓／頻率：220V／60Hz 住宅配置（下單與施工前確認版本）",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與洩壓排水",
      "安全裝置：壓縮機、過熱、漏電與儲槽洩壓保護",
      "溫控／操作：電子恆溫與熱泵模式控制",
      "安裝／加價：公開價未含基本安裝；官網列基本安裝費 NT$8,300，吊運、基礎、配管配電另計"
    ],
    "description": "小型民宿在住客回房前需要先備好淋浴熱水，可評估這款 80 加侖一體式熱泵，以微通道換熱系統加熱約 300 公升儲水。",
    "descriptionSources": ["https://www.aosmith.com.tw/product/?id=8&mode=detail&top=1&type_id=3"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 131400,
      "currency": "TWD",
      "converted": 131400,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1251253008&cgp=138000",
      "sourceTitle": "LBJ 比價撿便宜歷史價格｜momo A.O. Smith CAHP-1.5DT-80 一體式熱泵熱水器 80 加侖",
      "evidenceSnippet": "LBJ 追蹤momo A.O. Smith CAHP-1.5DT-80 一體式熱泵熱水器 80 加侖（品號 5918907）。31 筆價格紀錄中的最低價為 NT$131,400，出現在 2026-11-02。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-18",
      "note": "採 80 加侖單台整機，排除混列容量、組件及多台優惠。施工及吊運另詢。採可信通路公開新品歷史價格，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"A.O. Smith CAHP-1.5DT-80\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22A.O.%20Smith%20CAHP-1.5DT-80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"A.O. Smith CAHP-1.5DT-80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22A.O.%20Smith%20CAHP-1.5DT-80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"A.O. Smith CAHP-1.5DT-80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22A.O.%20Smith%20CAHP-1.5DT-80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"A.O. Smith CAHP-1.5DT-80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22A.O.%20Smith%20CAHP-1.5DT-80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"A.O. Smith CAHP-1.5DT-80\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22A.O.%20Smith%20CAHP-1.5DT-80%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 83,
    "voltage": "220V／60Hz 住宅配置（下單與施工前確認版本） 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "A.O. Smith 台灣公司貨；整機 3 年、內膽 5 年，施工範圍依官方條款",
    "tags": [
      "熱泵熱水器",
      "A.O. Smith",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-a-o-smith-cahp-1-5dt-120",
    "category": "waterheater",
    "rank": 41,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "A.O. Smith",
    "model": "CAHP-1.5DT-120",
    "name": "A.O. Smith CAHP-1.5DT-120 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 162800,
      "converted": 162800,
      "confidence": "2026-12-26 原頁存取受限，未確認當日售價及供貨",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "保留先前參考價。原頁存取受限，未確認當日售價及供貨，購買前請向通路確認。先前紀錄：A.O. Smith 台灣官網 CAHP-1.5DT-120 熱泵整機售價 162,800 元。基本安裝另加 8,300 元，吊運、樓層搬運與額外材料另計。",
      "retained": true
    },
    "installation": {
      "status": "excluded",
      "note": "台灣官網基本安裝另選加購 NT$8,300，含進出水管共 5 m、排水軟管 5 m、電源線 3 m；超出材料、吊運與樓層搬運另計。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/D705377CA1-SP-20236626.jpg",
    "buyUrl": "https://www.aosmith.com.tw/product/?id=54&mode=detail&top=4&type_id=3",
    "buyLabel": "A.O. Smith 台灣官網",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；120 加侖／約 455 L 儲槽",
      "熱水能力：120 加侖（約 455 L）",
      "能效：空氣源熱泵；效率依台灣官方規格",
      "安裝位置：屋外通風平整基礎；須保留維修及進排風空間",
      "尺寸：寬 77 x 深 101.2 x 高 170 cm",
      "重量：194 kg",
      "電壓／頻率：220V／60Hz 住宅配置（下單與施工前確認版本）",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與洩壓排水",
      "安全裝置：壓縮機、過熱、漏電與儲槽洩壓保護",
      "溫控／操作：電子恆溫與熱泵模式控制",
      "安裝／加價：公開價未含基本安裝；官網列基本安裝費 NT$8,300，吊運、基礎、配管配電另計"
    ],
    "description": "宿舍規劃共用淋浴間，這款 120 加侖空氣源熱泵可集中儲存約 455 公升熱水。評估尖峰供應量時，還要計入每批用水間的回熱時間。",
    "descriptionSources": ["https://www.aosmith.com.tw/product/?id=54&mode=detail&top=12&type_id=3"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 141040,
      "currency": "TWD",
      "converted": 141040,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1247723018&cgp=148000",
      "sourceTitle": "LBJ 比價撿便宜歷史價格｜momo A.O. Smith CAHP-1.5DT-120 一體式熱泵熱水器 120 加侖",
      "evidenceSnippet": "LBJ 追蹤momo A.O. Smith CAHP-1.5DT-120 一體式熱泵熱水器 120 加侖（品號 5915032）。32 筆價格紀錄中的最低價為 NT$141,040，出現在 2026-11-02。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-18",
      "note": "採 120 加侖單台整機，排除混列容量、組件及多台優惠。施工及吊運另詢。採可信通路公開新品歷史價格，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"A.O. Smith CAHP-1.5DT-120\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22A.O.%20Smith%20CAHP-1.5DT-120%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"A.O. Smith CAHP-1.5DT-120\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22A.O.%20Smith%20CAHP-1.5DT-120%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"A.O. Smith CAHP-1.5DT-120\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22A.O.%20Smith%20CAHP-1.5DT-120%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"A.O. Smith CAHP-1.5DT-120\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22A.O.%20Smith%20CAHP-1.5DT-120%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"A.O. Smith CAHP-1.5DT-120\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22A.O.%20Smith%20CAHP-1.5DT-120%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 83,
    "voltage": "220V／60Hz 住宅配置（下單與施工前確認版本） 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "A.O. Smith 台灣公司貨；整機 3 年、內膽 5 年，施工範圍依官方條款",
    "tags": [
      "熱泵熱水器",
      "A.O. Smith",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-suntech-hp-600",
    "category": "waterheater",
    "rank": 42,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "SUNTECH",
    "model": "HP-600",
    "name": "SUNTECH HP-600 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 59850,
      "converted": 59850,
      "confidence": "2026-12-30 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "Yahoo 購物中心一體式熱泵 HP-600，單件 95折 NT$59,850。本商品刊登至 2028/02/04 14:32:59，早於活動截止時間 2029/11/30 13:27:59（台灣時間）。未扣點數或個人回饋。由廠商聯絡約定送貨時間。"
    },
    "installation": {
      "status": "included_basic",
      "note": "通路公開價標示含基本安裝；偏遠、樓層、吊掛、基礎與超額配管配電另計"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/065612028A-SP-15288344.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E5%96%84%E9%A8%B0-%E5%AE%B6%E7%94%A8%E5%9E%8B%E4%B8%80%E9%AB%94%E5%BC%8F%E7%86%B1%E6%B3%B5%E7%86%B1%E6%B0%B4%E5%99%A8HP-600-10812025.html",
    "buyLabel": "Yahoo購物中心（廠商約配）",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；150 L 儲槽；0.65 kW 額定輸入",
      "熱水能力：150 L；製熱量依官方規格",
      "能效：COP 3.7",
      "安裝位置：屋外通風平整處；須保留維修與進排風空間",
      "尺寸：寬 65 x 深 41 x 高 160 cm",
      "重量：75 kg",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與洩壓排水",
      "安全裝置：壓縮機、過熱、漏電、乾燒與洩壓保護",
      "溫控／操作：電子恆溫；一體式儲熱控制",
      "安裝／加價：通路公開價標示含基本安裝；偏遠、樓層、吊掛、基礎與超額配管配電另計"
    ],
    "description": "狹長型設備區想放下一體式熱泵，可先比對 65 公分寬、41 公分深的機身。內建 150 公升儲槽，以電子恆溫維持日常用水溫度。",
    "descriptionSources": [
      "https://www.suntek.com.tw/productdetail_en.php?id=119",
      "https://tw.buy.yahoo.com/gdsale/%E5%96%84%E9%A8%B0-%E5%AE%B6%E7%94%A8%E5%9E%8B%E4%B8%80%E9%AB%94%E5%BC%8F%E7%86%B1%E6%B3%B5%E7%86%B1%E6%B0%B4%E5%99%A8HP-600-10812025.html"
    ],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SUNTECH HP-600\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SUNTECH%20HP-600%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SUNTECH HP-600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SUNTECH%20HP-600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SUNTECH HP-600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SUNTECH%20HP-600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SUNTECH HP-600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SUNTECH%20HP-600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SUNTECH HP-600\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SUNTECH%20HP-600%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 83,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "SUNTECH 台灣官方／公司貨保固；年限、到府範圍與施工責任依購買憑證及保證書",
    "tags": [
      "熱泵熱水器",
      "SUNTECH",
      "空氣源熱泵",
      "含基本安裝"
    ]
  },
  {
    "id": "waterheater-sakura-se8102",
    "category": "waterheater",
    "rank": 43,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "SAKURA",
    "model": "SE8102",
    "name": "SAKURA SE8102 循環一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 59500,
      "converted": 59500,
      "confidence": "SAKURA 台灣官方型錄 SE8102 exact-model 建議售價 2026-08-14 exact-model 建議售價／定價",
      "basis": "official_suggested",
      "scope": "single_unit",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。"
    },
    "installation": {
      "status": "excluded",
      "note": "官方建議售價不含安裝、耗材、吊車與運送；全部施工項目須另行場勘報價"
    },
    "image": "https://www.shihjie.com/upload/16323190021373.jpg",
    "buyUrl": "https://www.sakura.com.tw/Uploads/Catalog/e3ebbf3b-39a4-4960-a8df-cd29c8913c0b/DM_2022_lifestore1.pdf#search=SE8102",
    "buyLabel": "SAKURA 台灣官方型錄 SE8102 exact-model 建議售價（來源待確認）",
    "specs": [
      "類型：循環一體式空氣源熱泵熱水器",
      "能源／氣源：電力；R410A；內建 150 L 儲槽；4 kW 輔助電熱",
      "熱水能力：150 L；製熱能力 2.4 kW；製熱速度 60 L/h",
      "能效：COP 3.7；熱泵輸入 0.65 kW",
      "安裝位置：屋外或半戶外通風處；須保留進排風與維修空間",
      "尺寸：寬 65 x 深 41 x 高 160 cm",
      "重量：75±5 kg",
      "電壓／頻率：220V／單相／60Hz",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與洩壓排水",
      "安全裝置：微電腦控制、過熱、漏電、乾燒與儲槽洩壓保護",
      "溫控／操作：智慧微電腦定溫；熱泵與電熱最高水溫 55°C",
      "安裝／加價：官方建議售價不含安裝、耗材、吊車與運送；全部施工項目須另行場勘報價"
    ],
    "description": "一家人分時盥洗，可用微電腦設定 150 公升儲槽的水溫。這款循環一體式熱泵採間接加熱，另有 4 kW 電熱輔助。",
    "descriptionSources": ["https://www.sakura.com.tw/Uploads/Catalog/e3ebbf3b-39a4-4960-a8df-cd29c8913c0b/DM_2022_lifestore1.pdf#search=SE8102"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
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
      "note": "已實際查核 BigGo 與 FindPrice exact-model 價格頁；未取得可公開重現的同型號可信新品歷史最低價。排除會員券、點數、信用卡回饋、二手、福利品、展示、拆封、整新品、配件價與僅單一組件價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SAKURA SE8102\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20SE8102%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA SE8102\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20SE8102%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA SE8102\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20SE8102%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA SE8102\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20SE8102%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA SE8102\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20SE8102%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 82,
    "voltage": "220V／單相／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "SAKURA 台灣公司貨；現售通路標示 1 年保固，實際原廠服務範圍依保證書",
    "tags": [
      "熱泵熱水器",
      "SAKURA",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-dajinan-djnhp-200l",
    "category": "waterheater",
    "rank": 44,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "Dajinan 大金安",
    "model": "DJNHP-200L",
    "name": "Dajinan 大金安 DJNHP-200L 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 49000,
      "converted": 49000,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "2026-12-13 Dajinan 大金安 DJNHP-200L 同規格原購買頁公開價 TWD 49,000，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。"
    },
    "installation": {
      "status": "excluded",
      "note": "商品價含到府配送、不含安裝；標準安裝 NT$6,000，樓層、吊車與額外材料另計"
    },
    "image": "https://i1.momoshop.com.tw/1739941280/goodsimg/0009/903/017/9903017_R_m.webp",
    "buyUrl": "https://www.da-jinan.com/product/djnhp-200l/",
    "buyLabel": "Dajinan 大金安品牌直營 DJNHP-200L exact-model 新品公開價",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；R134a；內建 200 L 儲槽；2.5 kW 輔助電熱",
      "熱水能力：200 L；額定製熱能力 1.78 kW",
      "能效：額定輸入 0.42 kW；品牌頁標示省電 75%",
      "安裝位置：屋外通風平整承重處；須保留進排風與維修空間",
      "尺寸：寬 53.5 x 深 53.5 x 高 195.5 cm",
      "重量：114 kg",
      "電壓／頻率：220V／單相／60Hz",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與洩壓排水",
      "安全裝置：過熱、漏電與儲槽洩壓保護；須依手冊配置專用斷路器",
      "溫控／操作：機身觸控面板；熱泵、純電熱與混合動力模式",
      "安裝／加價：商品價含到府配送、不含安裝；標準安裝 NT$6,000，樓層、吊車與額外材料另計"
    ],
    "description": "平日靠熱泵預熱，臨時有客人住宿時可從觸控面板改用混合加熱。這款落地式一體機內建 200 公升儲槽，也能單獨使用電熱。",
    "descriptionSources": ["https://www.da-jinan.com/product/djnhp-200l/"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 43380,
      "currency": "TWD",
      "converted": 43380,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1115381374&cgp=50825",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Dajinan 大金安 DJNHP-200L 空氣能熱泵熱水器",
      "evidenceSnippet": "momo 購物網 Dajinan 大金安 DJNHP-200L 空氣能熱泵熱水器（品號 9903017）。LBJ 價格歷史顯示，2024-02-06 的最低價為 NT$43,380。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "採 200 公升立地式一體機，原頁不含安裝。排除其他容量及單獨組件。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dajinan 大金安 DJNHP-200L\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dajinan%20%E5%A4%A7%E9%87%91%E5%AE%89%20DJNHP-200L%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dajinan 大金安 DJNHP-200L\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dajinan%20%E5%A4%A7%E9%87%91%E5%AE%89%20DJNHP-200L%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dajinan 大金安 DJNHP-200L\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dajinan%20%E5%A4%A7%E9%87%91%E5%AE%89%20DJNHP-200L%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dajinan 大金安 DJNHP-200L\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dajinan%20%E5%A4%A7%E9%87%91%E5%AE%89%20DJNHP-200L%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dajinan 大金安 DJNHP-200L\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dajinan%20%E5%A4%A7%E9%87%91%E5%AE%89%20DJNHP-200L%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 82,
    "voltage": "220V／單相／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "Dajinan 大金安台灣品牌直營；家用保固 2 年，地下水或不良水質不予保固",
    "tags": [
      "熱泵熱水器",
      "Dajinan 大金安",
      "空氣源熱泵",
      "施工另估"
    ]
  },
  {
    "id": "waterheater-a-o-smith-hpi-50d1-0bt",
    "category": "waterheater",
    "rank": 45,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_pump",
    "brand": "A.O. Smith",
    "model": "HPI-50D1.0BT",
    "name": "A.O. Smith HPI-50D1.0BT 一體式空氣源熱泵熱水器",
    "price": {
      "currency": "TWD",
      "amount": 75000,
      "converted": 75000,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "single_unit",
      "note": "2026-12-15 Yahoo購物中心同HPI-50D1.0BT公開價NT$75,000，未另扣個人券、點數與信用卡回饋。"
    },
    "installation": {
      "status": "excluded",
      "note": "公開價未含基本安裝；官方基本安裝費 NT$5,800，吊運、樓層、基礎與超額配管配電另計"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/52e71d80f9-Gd-10722181.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10722181",
    "buyLabel": "Yahoo 購物中心 exact-model 新品公開價",
    "specs": [
      "類型：一體式空氣源熱泵熱水器",
      "能源／氣源：電力；50 加侖／190 L 儲槽；熱泵輸入 0.47 kW",
      "熱水能力：50 加侖（190 L）；製熱能力 1.9 kW；3 kW 速熱",
      "能效：COP 4.02；台灣節能標章機型",
      "安裝位置：室內或屋外平整承重處；須保留進排風與維修空間",
      "尺寸：寬 52 x 深 52 x 高 186 cm",
      "重量：92 kg",
      "電壓／頻率：220V／60Hz",
      "排氣／給排水：免燃燒排氣；需冷凝排水、冷熱水與洩壓排水",
      "安全裝置：壓縮機、過熱、漏電、乾燒與儲槽洩壓保護",
      "溫控／操作：35–75°C 電子定溫；節能／速熱與定時模式",
      "安裝／加價：公開價未含基本安裝；官方基本安裝費 NT$5,800，吊運、樓層、基礎與超額配管配電另計"
    ],
    "description": "固定下班後泡澡的人，可用定時模式安排 50 加侖熱泵提前加熱。約 190 公升的儲槽搭配節能與速熱模式，方便因應作息改變。",
    "descriptionSources": ["https://www.aosmith.com.tw/product/?id=53&mode=detail&top=0&type_id=3", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10722181"],
    "pros": [
      "以熱泵搬運熱能，長期用電效率通常優於純電熱",
      "具台灣公開售價、電力規格與在地保固資訊",
      "型號、容量與安裝條件分欄保留，方便詢價核對"
    ],
    "cons": [
      "初購與安裝成本高，低溫、通風及滿水承重需納入設計",
      "公開價未必包含全部管材、配線、鑽孔、樓層或吊運費",
      "尺寸或重量查不到的項目必須在下單前向原廠索取確認"
    ],
    "bestFor": "用水量較大、有屋外或半戶外空間且重視長期能耗的住宅",
    "recommendation": "選購重點：以熱泵搬運熱能，長期用電效率通常優於純電熱；仍要由合格技師完成場勘與施工。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 71364,
      "currency": "TWD",
      "converted": 71364,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10722181",
      "sourceTitle": "Yahoo 購物中心｜A.O. Smith HPI-50D1.0BT 50 加侖一體式",
      "evidenceSnippet": "2026-12-04、2026-12-14 在 Yahoo 自營賣場 10722181、商品 33087764 查得 A.O. Smith HPI-50D1.0BT（50 加侖一體式）的單件公開價為 NT$71,364，當時可加入購物車。",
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
          "query": "site:reddit.com \"A.O. Smith HPI-50D1.0BT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22A.O.%20Smith%20HPI-50D1.0BT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"A.O. Smith HPI-50D1.0BT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22A.O.%20Smith%20HPI-50D1.0BT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"A.O. Smith HPI-50D1.0BT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22A.O.%20Smith%20HPI-50D1.0BT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"A.O. Smith HPI-50D1.0BT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22A.O.%20Smith%20HPI-50D1.0BT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"A.O. Smith HPI-50D1.0BT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22A.O.%20Smith%20HPI-50D1.0BT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 82,
    "voltage": "220V／60Hz 台灣公司貨；須依原廠規範確認專用迴路、接地與斷路器",
    "warranty": "A.O. Smith 台灣公司貨；整機 2 年、內膽 5 年，施工範圍依官方條款",
    "tags": [
      "熱泵熱水器",
      "A.O. Smith",
      "空氣源熱泵",
      "施工另估"
    ],
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10722181",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "waterheater-sakura-dh1670h",
    "category": "waterheater",
    "brand": "SAKURA",
    "model": "DH1670H",
    "name": "SAKURA DH1670H POWER四季溫智慧水量熱水器16L（LPG）",
    "rank": 46,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "price": {
      "currency": "TWD",
      "amount": 18146,
      "converted": 18146,
      "basis": "retailer_current",
      "scope": "single_unit",
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "Yahoo 購物中心自營 DH1670H 單件 NT$18,146。僅限 LPG 桶裝瓦斯機型。基本安裝是否含在售價內，請先向通路確認。活動至2027-01-01T02:59:59+08:00。未扣個人券、點數及信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "通路未載明基本安裝是否包含在內，排氣管、配管、鑽孔、偏遠配送及其他追加施工須另行估價。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAL7XA900JEJZP/000001_1761892391.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11919419",
    "buyLabel": "Yahoo 購物中心（桶裝瓦斯）",
    "specs": [
      "類型：瓦斯瞬熱式（FE 強制排氣）",
      "能源／氣源：LPG 桶裝瓦斯（選定賣場規格）",
      "熱水能力：16 L/min（溫升25°C）",
      "能效：能源效率第2級；熱效率83%；瓦斯消耗量33.1 kW",
      "安裝位置：屋內半密閉型；必須由合格技師依FE排氣規範施工",
      "尺寸：寬 34.5 x 深 15.8 x 高 49.3 cm",
      "重量：14 kg",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣；冷熱水管PF 1/2",
      "安全裝置：官方8大安全防護，須核安裝環境與氣別",
      "溫控／操作：POWER四季溫、雙核感測、智控微火、水量伺服器與下置DC變頻風機",
      "安裝／加價：通路未載明基本安裝是否包含在內，排氣管、配管、鑽孔、偏遠配送及其他追加施工須另行估價。"
    ],
    "description": "桶裝瓦斯家庭在夏天想沖微溫的水，可留意這款具智控微火與水量伺服器的 16 公升熱水器。此為 LPG 強制排氣版。",
    "descriptionSources": ["https://shop.sakura.com.tw/zh-TW/products/dh1670h", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11919419"],
    "pros": [
      "POWER四季溫、雙核感測、智控微火、水量伺服器與下置DC變頻風機",
      "官方exact型號核實110V60Hz、16L/min與83%熱效率",
      "台灣新品通路與原廠售後可核"
    ],
    "cons": [
      "低水壓仍可能需要另設恆壓馬達，與1693H內建渦輪定位不同",
      "天然瓦斯與桶裝版本不可混用；管線及排氣需場勘",
      "上市年月日未獲明確公告，不用安檢登錄或評論日期推定"
    ],
    "bestFor": "桶裝瓦斯住宅、希望有水量伺服與季節溫控者",
    "recommendation": "按氣別及安裝總價比較；POWER四季溫、雙核感測、智控微火、水量伺服器與下置DC變頻風機適合希望細緻溫控的16L需求。",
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
      "note": "已人工查FindPrice與BigGo完整DH1670H價格/歷史入口及PChome現價；FindPrice原頁逾時，索引為現售與分期混列，BigGo無法存取，未取得有歷史時間點、同氣別與安裝範圍的可信新品史低。當日現價或公開折扣不推定史低。"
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
          "query": "\"DH1670H\" site:mobile01.com",
          "queryUrl": "https://www.bing.com/search?q=%22DH1670H%22%20site%3Amobile01.com"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"DH1670H\" site:ptt.cc",
          "queryUrl": "https://www.bing.com/search?q=%22DH1670H%22%20site%3Aptt.cc"
        }
      ]
    },
    "score": 87,
    "voltage": "110V／60Hz 台灣公司貨；依原廠要求確認插座、接地及FE排氣",
    "warranty": "台灣櫻花原廠保固 1 年，Yahoo 購物中心載明產品故障由原廠保固，適用範圍依台灣保證書。",
    "tags": [
      "瓦斯熱水器",
      "SAKURA",
      "16L",
      "H版新溫控",
      "桶裝瓦斯"
    ]
  },
  {
    "id": "waterheater-sakura-dh1693h",
    "category": "waterheater",
    "brand": "SAKURA",
    "model": "DH1693H",
    "name": "SAKURA DH1693H AI四季溫DC渦輪增壓熱水器16L（NG1）",
    "rank": 47,
    "budget": "mid",
    "channel": "tw",
    "type": "gas",
    "price": {
      "currency": "TWD",
      "amount": 22599,
      "converted": 22599,
      "basis": "retailer_current",
      "scope": "single_unit",
      "confidence": "原賣場供貨或版本待確認",
      "note": "2026-12-29 原 PChome 連結未回傳相同品號，無法核實 NG1 天然瓦斯版。 保留先前參考價，購前請向通路確認售價與交期。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "原報價未明列基本安裝。FE 排氣、管材、鑽孔、搬運及追加施工費請由合格技師場勘後報價。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAL1NA900KIFI0/000001_1790741763.png",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAL1N-A900KIFI0",
    "buyLabel": "PChome 天然瓦斯版（當日價格／供貨待確認）",
    "specs": [
      "類型：瓦斯瞬熱式（FE 強制排氣）",
      "能源／氣源：NG1 天然瓦斯，舊報價僅適用此版",
      "熱水能力：16 L/min（溫升25°C）",
      "能效：能源效率第2級；熱效率83%；瓦斯消耗量33.1 kW",
      "安裝位置：屋內半密閉型；必須由合格技師依FE排氣規範施工",
      "尺寸：查不到",
      "重量：16 kg",
      "電壓／頻率：110V／60Hz",
      "排氣／給排水：FE 強制排氣；冷熱水管PF 1/2",
      "安全裝置：官方8大安全防護，須核安裝環境與氣別",
      "溫控／操作：AI四季溫、雙核感測、智控微火與DC變頻渦輪增壓",
      "安裝／加價：原報價未明列基本安裝。FE 排氣、管材、鑽孔、搬運及追加施工費請由合格技師場勘後報價。"
    ],
    "description": "重視花灑水流與換季水溫，可用 AI 四季溫配合直流變頻渦輪增壓。這款 16 公升強制排氣熱水器選用 NG1 天然氣版本。",
    "descriptionSources": ["https://shop.sakura.com.tw/zh-TW/products/dh1693h"],
    "pros": [
      "雙核感測與智控微火",
      "溫升 25°C 時每分鐘供應 16 公升熱水，熱效率 83%"
    ],
    "cons": [
      "先前參考價未註明是否含安裝，請另詢施工總價",
      "天然瓦斯與桶裝版本不可混用；管線及排氣需場勘",
      "上市年月日未獲明確公告，不用安檢登錄或評論日期推定"
    ],
    "bestFor": "天然瓦斯住宅、希望改善弱水壓與季節溫控者",
    "recommendation": "按氣別及安裝總價比較；AI四季溫、雙核感測、智控微火與DC變頻渦輪增壓適合希望細緻溫控的16L需求。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 22599,
      "currency": "TWD",
      "converted": 22599,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPAL1N-A900KIFI0",
      "sourceTitle": "PChome 24h 購物｜SAKURA DH1693H 16 公升天然氣版",
      "evidenceSnippet": "2026-12-14、2026-12-16 在 PChome DPAL1N-A900KIFI0 查得 SAKURA DH1693H（16 公升天然氣版）的「9折」單件價為 NT$22,599，當時可加入購物車。同日通路 API 價格相符，可宅配，庫存均為 20 件。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-17",
      "note": "採同一刊登可查的歷次新品單件價。未計入個人券、點數、信用卡回饋或贈品價值。"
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
          "query": "\"DH1693H\" site:mobile01.com",
          "queryUrl": "https://www.bing.com/search?q=%22DH1693H%22%20site%3Amobile01.com"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"DH1693H\" site:ptt.cc",
          "queryUrl": "https://www.bing.com/search?q=%22DH1693H%22%20site%3Aptt.cc"
        }
      ]
    },
    "score": 88,
    "voltage": "110V／60Hz 台灣公司貨；依原廠要求確認插座、接地及FE排氣",
    "warranty": "舊賣場列台灣櫻花原廠全機 1 年保固及永久免費安全檢查。購前須重新核對適用資格、施工責任和耗材費。",
    "tags": [
      "瓦斯熱水器",
      "SAKURA",
      "16L",
      "H版新溫控",
      "天然瓦斯",
      "安裝另確認"
    ],
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPAL1N-A900KIFI0",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
{
  "id": "waterheater-sakura-eh0810m6",
  "category": "waterheater",
  "rank": 48,
  "budget": "value",
  "channel": "tw",
  "type": "electric",
  "electricSubtype": "storage",
  "brand": "SAKURA",
  "model": "EH0810M6",
  "name": "SAKURA EH0810M6 8加侖標準調溫儲熱式電熱水器",
  "price": {
    "currency": "TWD",
    "amount": 13000,
    "converted": 13000,
    "basis": "retailer_current",
    "confidence": "2026-11-04 root以Chrome Native讀取SAKURA官方商城exact EH0810M6主區，主價13000、數量1、加入購物車與立即購買皆可用，明示櫻花原廠運送安裝；未加車。",
    "note": "台灣櫻花官方商城公開新品主價；不扣會員券、信用卡、點數。其他通路較低索引報價未完成原商品主購買狀態核對，不稱此價全網最低。"
  },
  "installation": {
    "status": "included_basic",
    "note": "官方商城標示櫻花原廠運送安裝，官網本建議售價含基本安裝、不含耗材及運送；商店本次運送安裝細項、偏遠地區/舊機拆卸與配電加價依原廠場勘。須220V專用迴路、接地、漏電斷路器及可承滿水重量牆面，安全洩壓排水不得堵塞。"
  },
  "image": "https://buy.sakura.com.tw/media/16847/EH0810M6.png",
  "buyUrl": "https://shop.sakura.com.tw/zh-TW/products/eh0810m6",
  "buyLabel": "SAKURA台灣官方商城",
  "specs": [
    "類型：儲熱式電熱水器（室內直掛）",
    "能源／氣源：電力；8加侖／31L不鏽鋼儲槽",
    "熱水能力：8加侖（31L）；6kW／27A；1–2人使用",
    "能效：能源效率第4級；高密度PU保溫",
    "安裝位置：室內直掛牆面，須評估滿水重量與檢修/排水空間；不可露天安裝",
    "尺寸：桶身直徑 40.5 x 高 60 cm",
    "重量：查不到",
    "電壓／頻率：單相220V／60Hz；6kW／27A",
    "排氣／給排水：免燃燒排氣；1/2吋進出水；洩壓/逆止安全閥、排水口接排水管；適用約1–3kg水壓",
    "安全裝置：2P30A漏電斷路器；高溫切斷87–93°C；安全洩壓/逆止閥；專用迴路及接地",
    "溫控／操作：電子調溫與數位顯示；手冊45–70°C、每5°C一段，出廠65°C；商城規格另寫40–70°C，保留版本差異並依隨機手冊操作",
    "安裝／加價：官方商城原廠運送安裝；基本範圍、耗材/運送、配電及額外工程先場勘確認"
  ],
  "description": "一兩人共用浴室，想直接查看溫度設定，可選這款直掛式電熱水器。31 公升不鏽鋼儲槽外有保溫層，面板支援電子調溫與數位顯示。",
  "descriptionSources": ["https://shop.sakura.com.tw/zh-TW/products/eh0810m6"],
  "pros": [
    "台灣官方商城可購，原廠提供運送安裝與售後",
    "31L儲熱、電子溫控與數位顯示，適合1–2人用途",
    "原手冊明列220V60Hz、27A與2P30A漏電保護"
  ],
  "cons": [
    "220V6kW／27A，須由合格水電工程人員評估迴路與接地",
    "整機淨重未見官方可信公開數值；滿水承重不可只看空機外觀",
    "手冊與商城溫度下限40/45°C有差異，依實際控制版本及原廠確認",
    "尚未找到完整型號的上市日期，購買時請留存保固與施工除外條件"
  ],
  "bestFor": "有220V專用迴路與適合直掛牆面、1–2人希望儲熱及數位調溫的家庭。",
  "recommendation": "電子調溫直掛補充款：先以原廠場勘確認配電、接地、洩壓排水及滿水承重，再比較基本安裝與耗材總價；不因M6上市刪仍列當代目錄的A6。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 10400,
    "currency": "TWD",
    "converted": 10400,
    "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1115754390&cgp=11700",
    "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 櫻花 EH0810M6 8 加侖直掛式儲熱式電熱水器",
    "evidenceSnippet": "momo 購物網 櫻花 EH0810M6 8 加侖直掛式儲熱式電熱水器（品號 9071316）。LBJ 價格歷史顯示，2026-11-15 的最低價為 NT$10,400。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-22",
    "note": "此品號含原廠安裝，排除 EH0810A6。未採無法回溯供貨及安裝條件的其他低價索引。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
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
        "query": "site:mobile01.com \"EH0810M6\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22EH0810M6%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"EH0810M6\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22EH0810M6%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97)"
      }
    ]
  },
  "score": 82,
  "voltage": "單相220V／60Hz、6kW／27A；台灣官方同型號手冊性能表明列，配置專用迴路、接地及2P30A漏電斷路器。",
  "warranty": "台灣櫻花原廠；所鏈標準調溫系列手冊保證卡明示自購買日起保固一年，正常使用故障提供到府檢修；營業/租賃/第三人維修及人為天災損壞除外。須經銷章與購買/安裝日期、憑證依條款保存。",
  "tags": [
    "電熱",
    "儲熱式",
    "直掛",
    "31L",
    "220V",
    "數位調溫",
    "台灣公司貨"
  ],
  "topPick": false
},
{
  "id": "waterheater-rinnai-rua-ud1650wf",
  "category": "waterheater",
  "brand": "Rinnai",
  "model": "RUA-UD1650WF",
  "name": "UFB 16 公升增壓瓦斯熱水器（屋內強制排氣）",
  "channel": "tw",
  "topPick": false,
  "budget": "premium",
  "rank": 49,
  "type": "gas",
  "buyUrl": "https://www.hc888.com.tw/product/rinnai-rua-ud1650wf-16l-water-heater/",
  "buyLabel": "宏騏水電廚具衛浴",
  "image": "https://www.hc888.com.tw/wp-content/uploads/2026/11/hc-rinnai-ruaud1650wf-main-01-700x700.webp",
  "price": {
    "currency": "TWD",
    "amount": 27200,
    "converted": 27200,
    "basis": "retailer_current",
    "confidence": "2026-12-29 宏騏 RUA-UD1650WF 三種氣別各一台的公開單價",
    "note": "天然氣 NG1、NG2 或桶裝 LPG 三選一，逐項可訂。運費及到貨日期需與門市確認，未計入施工費。",
    "scope": "single_unit"
  },
  "installation": {
    "status": "not_stated",
    "note": "宏騏未明列主機價含安裝。請合格技師場勘，分別確認排氣管、洗孔、配管、舊機拆除及運費。"
  },
  "specs": [
    "類型：瓦斯瞬熱式（屋內強制排氣）",
    "能源／氣源：天然氣 NG1、NG2 或液化桶裝瓦斯 LPG，須按住家氣別選購",
    "熱水能力：16 L/min（溫升 25°C）",
    "能效：能源效率第 2 級，標示熱效率 83.0%",
    "安裝位置：屋內半密閉 FE 式，須由合格技師施工並排氣至戶外",
    "尺寸：寬 33 x 深 20 x 高 57.2 cm",
    "重量：11.8 kg",
    "電壓／頻率：110V／60Hz",
    "排氣／給排水：強制排氣風管 2 吋，冷熱水及瓦斯接頭 PF 1/2 吋",
    "安全裝置：通路列多重安全保護，個別保護項目待核對原廠手冊",
    "溫控／操作：35 至 60°C 共 16 段，水量伺服器，不可外接溫控器",
    "安裝／加價：公開價未明列含施工，排氣管、洗孔、改管及拆舊費另洽"
  ],
  "description": "希望沖澡水流帶有奈米氣泡，又需要增壓功能，這款屋內強制排氣機內建增壓馬達與水量伺服器。16 公升款須依住家瓦斯種類選購。",
  "descriptionSources": ["https://www.rinnai.com.tw/Product/V3/238", "https://www.hc888.com.tw/product/rinnai-rua-ud1650wf-16l-water-heater/"],
  "pros": [
    "增壓泵整合在機身內",
    "可用 16 段溫度設定調整出水",
    "賣場可分別選擇 NG1、NG2 與桶裝 LPG"
  ],
  "cons": [
    "三種氣別分屬不同規格，訂購前須確認供氣種類",
    "屋內安裝須有合規的戶外排氣路徑",
    "不支援外接溫控器，主機價也未列明施工範圍"
  ],
  "bestFor": "已有合規強制排氣條件，希望在機身內整合增壓泵的住宅。",
  "recommendation": "先向供氣單位確認氣別，再請合格技師按原廠接管圖核對排氣、安裝淨空及供水。比較報價時把運費、拆舊與管材一起算入。",
  "score": 84,
  "voltage": "110V／60Hz，屋內 FE 強制排氣型",
  "warranty": "宏騏提供在地售後諮詢，符合條件者享台灣林內原廠保固。安裝後須按原廠流程登錄，期限與延長資格以審核結果為準。",
  "tags": [
    "屋內 FE",
    "16 L/min",
    "內建增壓泵",
    "UFB"
  ],
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-29",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "query": "site:mobile01.com \"RUA-UD1650WF\" 林內 (心得 OR 問題 OR 災情 OR 故障)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22RUA-UD1650WF%22%20%E6%9E%97%E5%85%A7%20(%E5%BF%83%E5%BE%97%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E6%95%85%E9%9A%9C)",
        "targetHost": "mobile01.com"
      },
      {
        "platform": "PTT",
        "query": "site:ptt.cc \"RUA-UD1650WF\" 林內 (心得 OR 問題 OR 災情 OR 故障)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22RUA-UD1650WF%22%20%E6%9E%97%E5%85%A7%20(%E5%BF%83%E5%BE%97%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E6%95%85%E9%9A%9C)",
        "targetHost": "ptt.cc"
      },
      {
        "platform": "Dcard",
        "query": "site:dcard.tw \"RUA-UD1650WF\" 林內 心得 問題 負評",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22RUA-UD1650WF%22%20%E6%9E%97%E5%85%A7%20%E5%BF%83%E5%BE%97%20%E5%95%8F%E9%A1%8C%20%E8%B2%A0%E8%A9%95",
        "targetHost": "dcard.tw"
      }
    ]
  },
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
    "checkedAt": "2026-12-29",
    "note": "核對 RUA-UD1650WF 的飛比、BigGo 及兩家台灣通路，未確認可回查日期與同條件的新品史低。不採其他熱水器、單一氣別的含裝組合、配件或新客回饋。"
  }
}
]);
})();
