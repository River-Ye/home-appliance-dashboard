(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("aircon", [
  {
    "id": "aircon-hitachi-ras-22ntb-rac-22np",
    "category": "aircon",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "small",
    "roomSizeUpperPing": 3,
    "brand": "HITACHI",
    "model": "RAS-22NTB / RAC-22NP",
    "modelPair": {
      "indoor": "RAS-22NTB",
      "outdoor": "RAC-22NP"
    },
    "name": "HITACHI RAS-22NTB / RAC-22NP 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 35999,
      "converted": 35999,
      "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-12-14 信源電器 RAS-22NTB 與 RAC-22NP 完整冷暖機組 35,999 元，含雙北標準安裝及 5 公尺銅管。"
    },
    "installation": {
      "status": "included_basic",
      "note": "信源電器雙北提供標準安裝，含 5 公尺銅管。樓梯搬運及外縣市配送另收費，超長配管、支架及其他施工先詢價。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/RAS-22NTB.png",
    "buyUrl": "https://www.3cu.com.tw/products/ras22ntbrac22np",
    "buyLabel": "信源電器（安裝限雙北）",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 RAS-22NTB；室外機 RAC-22NP",
      "適用坪數：3 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：2.2 kW",
      "暖房能力：2.7 kW",
      "CSPF／能源效率：9.11 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 84 x 深 27 x 高 31.5 cm；室外機 寬 73 x 深 29 x 高 60 cm",
      "重量：室內機 12 kg；室外機 40 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：內建雲端智慧模組，可遠端控制",
      "安裝／配管：液管 2 分／氣管 3 分。信源電器雙北提供標準安裝，含 5 公尺銅管。樓梯搬運及外縣市配送另收費，超長配管、支架及其他施工先詢價。"
    ],
    "description": "3 坪內的小書房想兼顧夏天冷氣和冬天暖氣，這組變頻冷暖機的冷房能力為 2.2 kW。內建雲端模組，回家前就能遠端開機。",
    "descriptionSources": ["https://www.hitachiaircon.com/tw/ranges/home-use-ac/honor-series-nt", "https://www.3cu.com.tw/products/ras22ntbrac22np"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 9.11、能源效率第 1 級",
      "尺寸：室內機 寬 84 x 深 27 x 高 31.5 cm；室外機 寬 73 x 深 29 x 高 60 cm；重量：室內機 12 kg；室外機 40 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "小房間或書房，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "綜合推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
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
      "note": "已查核 BigGo 與 FindPrice 的 exact indoor／outdoor model pair 價格結果；未取得可公開重現且符合新品、完整室內外機組、非會員個人化優惠的歷史最低價。現價與官方建議售價均未冒充史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HITACHI RAS-22NTB / RAC-22NP\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HITACHI%20RAS-22NTB%20%2F%20RAC-22NP%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HITACHI RAS-22NTB / RAC-22NP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HITACHI%20RAS-22NTB%20%2F%20RAC-22NP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HITACHI RAS-22NTB / RAC-22NP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HITACHI%20RAS-22NTB%20%2F%20RAC-22NP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HITACHI RAS-22NTB / RAC-22NP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HITACHI%20RAS-22NTB%20%2F%20RAC-22NP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HITACHI RAS-22NTB / RAC-22NP\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HITACHI%20RAS-22NTB%20%2F%20RAC-22NP%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 96,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "HITACHI 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書與安裝條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "3坪內",
      "small",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-hitachi-ras-40ntb-rac-40np",
    "category": "aircon",
    "rank": 2,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "medium",
    "roomSizeUpperPing": 7,
    "brand": "HITACHI",
    "model": "RAS-40NTB / RAC-40NP",
    "modelPair": {
      "indoor": "RAS-40NTB",
      "outdoor": "RAC-40NP"
    },
    "name": "HITACHI RAS-40NTB / RAC-40NP 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 49900,
      "converted": 49900,
      "confidence": "2026-10-24人工核對www.3uo.tw同型號同版本公開TWD 49900；未扣個人化券、信用卡或點數。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-10-24原頁未登入公開價，含完整室內/室外機與基本安裝（銅管控制線5米內）、安全範圍舊機回收；追加施工另計，不採會員折扣。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/RAS-40NTB.png",
    "buyUrl": "https://www.3uo.tw/ecommerce/RAS-40NTB/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 RAS-40NTB；室外機 RAC-40NP",
      "適用坪數：7 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：4.1 kW",
      "暖房能力：4.5 kW",
      "CSPF／能源效率：7.78 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 94 x 深 27 x 高 31.5 cm；室外機 寬 81 x 深 30 x 高 68.5 cm",
      "重量：室內機 14 kg；室外機 48 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：內建雲端智慧模組，可遠端控制",
      "安裝／配管：液管 2 分／氣管 3 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "主臥在 7 坪以內，想在睡前先把房間吹涼，可以用內建的雲端功能遠端開冷氣。這組冷暖機提供 4.1 kW 冷房和 4.5 kW 暖房能力。",
    "descriptionSources": ["https://www.hitachiaircon.com/tw/ranges/home-use-ac/honor-series-nt", "https://www.3uo.tw/ecommerce/RAS-40NTB/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 7.78、能源效率第 1 級",
      "尺寸：室內機 寬 94 x 深 27 x 高 31.5 cm；室外機 寬 81 x 深 30 x 高 68.5 cm；重量：室內機 14 kg；室外機 48 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "一般臥室或中型工作空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 47368,
      "currency": "TWD",
      "converted": 47368,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAF98-A900KNXR0",
      "sourceTitle": "Lowcast 比價趨勢｜PChome HITACHI RAS-40NTB / RAC-40NP 冷暖分離式冷氣",
      "evidenceSnippet": "PChome DPAF98-A900KNXR0 的 HITACHI RAS-40NTB / RAC-40NP 冷暖分離式冷氣，Lowcast 共記錄 33 天，2026-11-10 的價格為期間最低 NT$47,368。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "同一組室內機和室外機，通路標示含標準安裝，追加管線等費用另計。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HITACHI RAS-40NTB / RAC-40NP\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HITACHI%20RAS-40NTB%20%2F%20RAC-40NP%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HITACHI RAS-40NTB / RAC-40NP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HITACHI%20RAS-40NTB%20%2F%20RAC-40NP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HITACHI RAS-40NTB / RAC-40NP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HITACHI%20RAS-40NTB%20%2F%20RAC-40NP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HITACHI RAS-40NTB / RAC-40NP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HITACHI%20RAS-40NTB%20%2F%20RAC-40NP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HITACHI RAS-40NTB / RAC-40NP\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HITACHI%20RAS-40NTB%20%2F%20RAC-40NP%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 96,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "HITACHI 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書與安裝條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "7坪內",
      "medium",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-hitachi-ras-71ntb-rac-71np",
    "category": "aircon",
    "rank": 3,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "living_dining",
    "roomSizeUpperPing": 12,
    "brand": "HITACHI",
    "model": "RAS-71NTB / RAC-71NP",
    "modelPair": {
      "indoor": "RAS-71NTB",
      "outdoor": "RAC-71NP"
    },
    "name": "HITACHI RAS-71NTB / RAC-71NP 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 70900,
      "converted": 70900,
      "confidence": "2026-10-24人工核對www.3uo.tw同型號同版本公開TWD 70900；未扣個人化券、信用卡或點數。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-10-24原頁未登入公開價，含完整室內/室外機與基本安裝（銅管控制線5米內）、安全範圍舊機回收；追加施工另計，不採會員折扣。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/RAS-71NTB.png",
    "buyUrl": "https://www.3uo.tw/ecommerce/RAS-71NTB/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 RAS-71NTB；室外機 RAC-71NP",
      "適用坪數：12 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：7.2 kW",
      "暖房能力：8 kW",
      "CSPF／能源效率：6.81 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 111 x 深 28 x 高 31.5 cm；室外機 寬 88 x 深 31.5 x 高 79 cm",
      "重量：室內機 16 kg；室外機 55 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：內建雲端智慧模組，可遠端控制",
      "安裝／配管：液管 2 分／氣管 4 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "客廳約 12 坪，冬天也想開暖氣，可參考這組冷房 7.2 kW、暖房 8 kW 的變頻冷暖機。室內機寬 111 公分，規劃電視牆時記得留位。",
    "descriptionSources": ["https://www.hitachiaircon.com/tw/ranges/home-use-ac/honor-series-nt", "https://www.3uo.tw/ecommerce/RAS-71NTB/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.81、能源效率第 1 級",
      "尺寸：室內機 寬 111 x 深 28 x 高 31.5 cm；室外機 寬 88 x 深 31.5 x 高 79 cm；重量：室內機 16 kg；室外機 55 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大客廳、開放式客餐廳或高熱負載空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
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
      "note": "已查核 BigGo 與 FindPrice 的 exact indoor／outdoor model pair 價格結果；未取得可公開重現且符合新品、完整室內外機組、非會員個人化優惠的歷史最低價。現價與官方建議售價均未冒充史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HITACHI RAS-71NTB / RAC-71NP\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HITACHI%20RAS-71NTB%20%2F%20RAC-71NP%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HITACHI RAS-71NTB / RAC-71NP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HITACHI%20RAS-71NTB%20%2F%20RAC-71NP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HITACHI RAS-71NTB / RAC-71NP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HITACHI%20RAS-71NTB%20%2F%20RAC-71NP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HITACHI RAS-71NTB / RAC-71NP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HITACHI%20RAS-71NTB%20%2F%20RAC-71NP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HITACHI RAS-71NTB / RAC-71NP\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HITACHI%20RAS-71NTB%20%2F%20RAC-71NP%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 96,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "HITACHI 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書與安裝條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "12坪內",
      "living_dining",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-panasonic-cs-vx40fa2-cu-ux40fha2",
    "category": "aircon",
    "rank": 4,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "medium",
    "roomSizeUpperPing": 7,
    "brand": "Panasonic",
    "model": "CS-VX40FA2 / CU-UX40FHA2",
    "modelPair": {
      "indoor": "CS-VX40FA2",
      "outdoor": "CU-UX40FHA2"
    },
    "name": "Panasonic CS-VX40FA2 / CU-UX40FHA2 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 44200,
      "converted": 44200,
      "confidence": "2027-01-02 核對同款主商品售價及購買條件",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "玉明電器室內機 CS-VX40FA2 搭配室外機 CU-UX40FHA2，整組 NT$44,200。含基本安裝及 5 公尺內銅管、控制線。其他施工另計，實際交期請洽店家。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/CS-VX40FA2-CU-UX40FHA2.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/CS-VX40FA2/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 CS-VX40FA2；室外機 CU-UX40FHA2",
      "適用坪數：7 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：4.1 kW",
      "暖房能力：4.5 kW",
      "CSPF／能源效率：8.00 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 98 x 深 25 x 高 31.5 cm；室外機 寬 86 x 深 28.9 x 高 66.6 cm",
      "重量：室內機 12 kg；室外機 38 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：IoT 智慧健康家電、智能聲控與 ECONAVI",
      "安裝／配管：液管 2 分／氣管 3 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "在家工作時想直接用說的調整冷氣，這組支援語音控制，也有 ECONAVI 節能功能。冷房能力 4.1 kW，適合 7 坪內需要冷暖氣的房間。",
    "descriptionSources": [
      "https://panasonic.scene7.com/is/image/Panasonic/ast-3216937?fmt=jpeg&wid=1600&hei=1600",
      "https://www.3uo.tw/ecommerce/CS-VX40FA2/"
    ],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 8.00、能源效率第 1 級",
      "尺寸：室內機 寬 98 x 深 25 x 高 31.5 cm；室外機 寬 86 x 深 28.9 x 高 66.6 cm；重量：室內機 12 kg；室外機 38 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "一般臥室或中型工作空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 43180,
      "currency": "TWD",
      "converted": 43180,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFGV-A900JSGZL",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Panasonic CS-VX40FA2 / CU-UX40FHA2 冷暖分離式冷氣",
      "evidenceSnippet": "PChome DPAFGV-A900JSGZL 的 Panasonic CS-VX40FA2 / CU-UX40FHA2 冷暖分離式冷氣，Lowcast 共記錄 93 天，2026-11-11 的價格為期間最低 NT$43,180。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "限 VX 系列室內外機組，原頁列基本安裝內容，施工及跨區費用須另確認。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic CS-VX40FA2 / CU-UX40FHA2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20CS-VX40FA2%20%2F%20CU-UX40FHA2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic CS-VX40FA2 / CU-UX40FHA2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20CS-VX40FA2%20%2F%20CU-UX40FHA2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic CS-VX40FA2 / CU-UX40FHA2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20CS-VX40FA2%20%2F%20CU-UX40FHA2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic CS-VX40FA2 / CU-UX40FHA2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20CS-VX40FA2%20%2F%20CU-UX40FHA2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic CS-VX40FA2 / CU-UX40FHA2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20CS-VX40FA2%20%2F%20CU-UX40FHA2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 95,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "Panasonic 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書與活動條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "7坪內",
      "medium",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-panasonic-cs-vx50fa2-cu-ux50fha2",
    "category": "aircon",
    "rank": 5,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "large",
    "roomSizeUpperPing": 8,
    "brand": "Panasonic",
    "model": "CS-VX50FA2 / CU-UX50FHA2",
    "modelPair": {
      "indoor": "CS-VX50FA2",
      "outdoor": "CU-UX50FHA2"
    },
    "name": "Panasonic CS-VX50FA2 / CU-UX50FHA2 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 60400,
      "converted": 60400,
      "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-12-14 玉明電器 CS-VX50FA2 / CU-UX50FHA2 完整機組公開售價 60,400 元，含基本安裝與 5 公尺內銅管及控制線，其他施工另計。下單前須確認供貨。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/CS-VX50FA2-CU-UX50FHA2.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/CS-VX50FA2/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 CS-VX50FA2；室外機 CU-UX50FHA2",
      "適用坪數：8 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：5 kW",
      "暖房能力：5.6 kW",
      "CSPF／能源效率：7.97 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 108 x 深 25 x 高 31.5 cm；室外機 寬 86 x 深 28.9 x 高 66.6 cm",
      "重量：室內機 15 kg；室外機 39 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：IoT 智慧健康家電、智能聲控與 ECONAVI",
      "安裝／配管：液管 2 分／氣管 4 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "8 坪內的套房想用一台冷氣過四季，這組提供 5 kW 冷房和 5.6 kW 暖房。支援智慧聯網和聲控，躺在床上也能調整溫度。",
    "descriptionSources": ["https://panasonic.scene7.com/is/image/Panasonic/ast-3216938?fmt=jpeg&wid=1600&hei=1600", "https://www.3uo.tw/ecommerce/CS-VX50FA2/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 7.97、能源效率第 1 級",
      "尺寸：室內機 寬 108 x 深 25 x 高 31.5 cm；室外機 寬 86 x 深 28.9 x 高 66.6 cm；重量：室內機 15 kg；室外機 39 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大臥室或中型客餐廳，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 48884,
      "currency": "TWD",
      "converted": 48884,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFCP-A900KI9JR",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Panasonic CS-VX50FA2 / CU-UX50FHA2 冷暖分離式冷氣",
      "evidenceSnippet": "PChome DPAFCP-A900KI9JR 的 Panasonic CS-VX50FA2 / CU-UX50FHA2 冷暖分離式冷氣，Lowcast 共記錄 59 天，2026-11-10 的價格為期間最低 NT$48,884。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "限 VX 系列室內外機組，售價含標準安裝，額外施工另計。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic CS-VX50FA2 / CU-UX50FHA2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20CS-VX50FA2%20%2F%20CU-UX50FHA2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic CS-VX50FA2 / CU-UX50FHA2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20CS-VX50FA2%20%2F%20CU-UX50FHA2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic CS-VX50FA2 / CU-UX50FHA2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20CS-VX50FA2%20%2F%20CU-UX50FHA2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic CS-VX50FA2 / CU-UX50FHA2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20CS-VX50FA2%20%2F%20CU-UX50FHA2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic CS-VX50FA2 / CU-UX50FHA2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20CS-VX50FA2%20%2F%20CU-UX50FHA2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 95,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "Panasonic 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書與活動條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "8坪內",
      "large",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-panasonic-cs-vx80fa2-cu-ux80fha2",
    "category": "aircon",
    "rank": 6,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "living_dining",
    "roomSizeUpperPing": 13,
    "brand": "Panasonic",
    "model": "CS-VX80FA2 / CU-UX80FHA2",
    "modelPair": {
      "indoor": "CS-VX80FA2",
      "outdoor": "CU-UX80FHA2"
    },
    "name": "Panasonic CS-VX80FA2 / CU-UX80FHA2 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 86700,
      "converted": 86700,
      "confidence": "2026-12-26 玉明電器室內外機整組未登入售價",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "玉明電器整組 NT$86,700，含基本安裝與 5 公尺內銅管及控制線。額外施工另計，購買前先確認服務區域。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/CS-VX80FA2-CU-UX80FHA2.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/CS-VX80FA2/",
    "buyLabel": "玉明電器（完整室內外機組）",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 CS-VX80FA2；室外機 CU-UX80FHA2",
      "適用坪數：13 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：8 kW",
      "暖房能力：9.1 kW",
      "CSPF／能源效率：6.88 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 128 x 深 25 x 高 33.5 cm；室外機 寬 88 x 深 34 x 高 92 cm",
      "重量：室內機 18 kg；室外機 60 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：IoT 智慧健康家電、智能聲控與 ECONAVI",
      "安裝／配管：液管 2 分／氣管 5 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "這組變頻冷暖氣適合 13 坪內的大客廳，冷房能力 8 kW，冬天有 9.1 kW 暖房。室內機寬 128 公分，安裝前先量好樑柱之間的距離。",
    "descriptionSources": ["https://panasonic.scene7.com/is/image/Panasonic/ast-3216939?fmt=jpeg&wid=1600&hei=1600", "https://www.3uo.tw/ecommerce/CS-VX80FA2/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.88、能源效率第 1 級",
      "尺寸：室內機 寬 128 x 深 25 x 高 33.5 cm；室外機 寬 88 x 深 34 x 高 92 cm；重量：室內機 18 kg；室外機 60 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大客廳、開放式客餐廳或高熱負載空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 71145,
      "currency": "TWD",
      "converted": 71145,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFGV-A900JSH0F",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Panasonic CS-VX80FA2 / CU-UX80FHA2 冷暖分離式冷氣",
      "evidenceSnippet": "PChome DPAFGV-A900JSH0F 的 Panasonic CS-VX80FA2 / CU-UX80FHA2 冷暖分離式冷氣，Lowcast 共記錄 90 天，2026-11-12 的價格為期間最低 NT$71,145。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "限 VX 系列室內外機組，原頁列基本安裝內容，施工及跨區費用須另確認。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic CS-VX80FA2 / CU-UX80FHA2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20CS-VX80FA2%20%2F%20CU-UX80FHA2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic CS-VX80FA2 / CU-UX80FHA2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20CS-VX80FA2%20%2F%20CU-UX80FHA2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic CS-VX80FA2 / CU-UX80FHA2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20CS-VX80FA2%20%2F%20CU-UX80FHA2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic CS-VX80FA2 / CU-UX80FHA2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20CS-VX80FA2%20%2F%20CU-UX80FHA2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic CS-VX80FA2 / CU-UX80FHA2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20CS-VX80FA2%20%2F%20CU-UX80FHA2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 95,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "Panasonic 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書與活動條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "13坪內",
      "living_dining",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-daikin-ftxm36zvlt-rxm36zvlt",
    "category": "aircon",
    "rank": 7,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "small",
    "roomSizeUpperPing": 5,
    "brand": "Daikin",
    "model": "FTXM36ZVLT / RXM36ZVLT",
    "modelPair": {
      "indoor": "FTXM36ZVLT",
      "outdoor": "RXM36ZVLT"
    },
    "name": "Daikin FTXM36ZVLT / RXM36ZVLT 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 42800,
      "converted": 42800,
      "confidence": "2026-11-04 Chrome人工核對原商品exact型號及公開主價，購買CTA可用。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-11-04 Chrome核完整FTXM36ZVLT／RXM36ZVLT室內外機組主價42800元，48780為劃線原價，加入購物車可用；公開價含基本安裝銅管控制線5米內及安全範圍舊機回收，追加施工與服務區依安裝註記。未登入會員或另扣回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/RXM36ZVLT.png",
    "buyUrl": "https://www.3uo.tw/ecommerce/RXM36ZVLT/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 FTXM36ZVLT；室外機 RXM36ZVLT",
      "適用坪數：5 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：3.5 kW",
      "暖房能力：3.8 kW",
      "CSPF／能源效率：6.84 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 83.8 x 深 27.5 x 高 29.9 cm；室外機 寬 84.5 x 深 30 x 高 59.5 cm",
      "重量：室內機 12 kg；室外機 38 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：智慧眼；遠端控制需另購原廠模組",
      "安裝／配管：液管 2 分／氣管 3 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "5 坪內的臥室若有整排衣櫃，可先比對這台寬 83.8 公分的室內機。3.5 kW 變頻冷暖氣配有智慧眼，想在外面用手機開機則需另購模組。",
    "descriptionSources": ["https://www.hotaidev.com.tw/catalog/PCW2025-2.pdf", "https://www.3uo.tw/ecommerce/RXM36ZVLT/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.84、能源效率第 1 級",
      "尺寸：室內機 寬 83.8 x 深 27.5 x 高 29.9 cm；室外機 寬 84.5 x 深 30 x 高 59.5 cm；重量：室內機 12 kg；室外機 38 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "小房間或書房，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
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
      "note": "已查核 BigGo 與 FindPrice 的 exact indoor／outdoor model pair 價格結果；未取得可公開重現且符合新品、完整室內外機組、非會員個人化優惠的歷史最低價。現價與官方建議售價均未冒充史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Daikin FTXM36ZVLT / RXM36ZVLT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Daikin%20FTXM36ZVLT%20%2F%20RXM36ZVLT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Daikin FTXM36ZVLT / RXM36ZVLT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Daikin%20FTXM36ZVLT%20%2F%20RXM36ZVLT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Daikin FTXM36ZVLT / RXM36ZVLT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Daikin%20FTXM36ZVLT%20%2F%20RXM36ZVLT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Daikin FTXM36ZVLT / RXM36ZVLT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Daikin%20FTXM36ZVLT%20%2F%20RXM36ZVLT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Daikin FTXM36ZVLT / RXM36ZVLT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Daikin%20FTXM36ZVLT%20%2F%20RXM36ZVLT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 94,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "Daikin 台灣公司貨；全機保固 5 年、主機板 7 年、壓縮機 10 年，登錄延長依活動條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "5坪內",
      "small",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-daikin-ftxm41zvlt-rxm41zvlt",
    "category": "aircon",
    "rank": 8,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "medium",
    "roomSizeUpperPing": 7,
    "brand": "Daikin",
    "model": "FTXM41ZVLT / RXM41ZVLT",
    "modelPair": {
      "indoor": "FTXM41ZVLT",
      "outdoor": "RXM41ZVLT"
    },
    "name": "Daikin FTXM41ZVLT / RXM41ZVLT 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 46500,
      "converted": 46500,
      "confidence": "2026-11-04 Chrome人工核對原商品exact型號及公開主價，購買CTA可用。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-11-04 Chrome核完整FTXM41ZVLT／RXM41ZVLT室內外機組主價46500元，54780為劃線原價，加入購物車可用；公開價含基本安裝銅管控制線5米內及安全範圍舊機回收，追加施工與服務區依安裝註記。未登入會員或另扣回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/RXM41ZVLT.png",
    "buyUrl": "https://www.3uo.tw/ecommerce/RXM41ZVLT/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 FTXM41ZVLT；室外機 RXM41ZVLT",
      "適用坪數：7 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：4.1 kW",
      "暖房能力：4.7 kW",
      "CSPF／能源效率：6.52 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 92 x 深 27.5 x 高 29.9 cm；室外機 寬 84.5 x 深 30 x 高 59.5 cm",
      "重量：室內機 13 kg；室外機 41 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：智慧眼；遠端控制需另購原廠模組",
      "安裝／配管：液管 2 分／氣管 4 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "想替 7 坪內的主臥裝冷暖氣，這組配有智慧眼，冷房能力 4.1 kW，暖房達 4.7 kW。若習慣回家前遠端開冷氣，記得把選配模組一起列入考量。",
    "descriptionSources": ["https://www.hotaidev.com.tw/catalog/PCW2025-2.pdf", "https://www.3uo.tw/ecommerce/RXM41ZVLT/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.52、能源效率第 1 級",
      "尺寸：室內機 寬 92 x 深 27.5 x 高 29.9 cm；室外機 寬 84.5 x 深 30 x 高 59.5 cm；重量：室內機 13 kg；室外機 41 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "一般臥室或中型工作空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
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
      "note": "已查核 BigGo 與 FindPrice 的 exact indoor／outdoor model pair 價格結果；未取得可公開重現且符合新品、完整室內外機組、非會員個人化優惠的歷史最低價。現價與官方建議售價均未冒充史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Daikin FTXM41ZVLT / RXM41ZVLT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Daikin%20FTXM41ZVLT%20%2F%20RXM41ZVLT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Daikin FTXM41ZVLT / RXM41ZVLT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Daikin%20FTXM41ZVLT%20%2F%20RXM41ZVLT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Daikin FTXM41ZVLT / RXM41ZVLT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Daikin%20FTXM41ZVLT%20%2F%20RXM41ZVLT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Daikin FTXM41ZVLT / RXM41ZVLT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Daikin%20FTXM41ZVLT%20%2F%20RXM41ZVLT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Daikin FTXM41ZVLT / RXM41ZVLT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Daikin%20FTXM41ZVLT%20%2F%20RXM41ZVLT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 94,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "Daikin 台灣公司貨；全機保固 5 年、主機板 7 年、壓縮機 10 年，登錄延長依活動條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "7坪內",
      "medium",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-daikin-ftxm60zvlt-rxm60zvlt",
    "category": "aircon",
    "rank": 9,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "large",
    "roomSizeUpperPing": 10,
    "brand": "Daikin",
    "model": "FTXM60ZVLT / RXM60ZVLT",
    "modelPair": {
      "indoor": "FTXM60ZVLT",
      "outdoor": "RXM60ZVLT"
    },
    "name": "Daikin FTXM60ZVLT / RXM60ZVLT 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 59800,
      "converted": 59800,
      "confidence": "2026-10-24人工核對www.3uo.tw同型號同版本公開TWD 59800；未扣個人化券、信用卡或點數。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-10-24原頁未登入公開價，含完整室內/室外機與基本安裝（銅管控制線5米內）、安全範圍舊機回收；追加施工另計，不採會員折扣。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/RXM60ZVLT.png",
    "buyUrl": "https://www.3uo.tw/ecommerce/RXM60ZVLT/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 FTXM60ZVLT；室外機 RXM60ZVLT",
      "適用坪數：10 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：6 kW",
      "暖房能力：7 kW",
      "CSPF／能源效率：6.20 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 110 x 深 27.5 x 高 29.9 cm；室外機 寬 93 x 深 35 x 高 69.5 cm",
      "重量：室內機 15 kg；室外機 48 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：智慧眼；遠端控制需另購原廠模組",
      "安裝／配管：液管 2 分／氣管 4 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "冬天常在客廳活動，這組 6 kW 冷房、7 kW 暖房的變頻空調可供 10 坪內空間參考。室內機高 29.9 公分，樑下安裝還要預留進風空間。",
    "descriptionSources": ["https://www.hotaidev.com.tw/catalog/PCW2025-2.pdf", "https://www.3uo.tw/ecommerce/RXM60ZVLT/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.20、能源效率第 1 級",
      "尺寸：室內機 寬 110 x 深 27.5 x 高 29.9 cm；室外機 寬 93 x 深 35 x 高 69.5 cm；重量：室內機 15 kg；室外機 48 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大臥室或中型客餐廳，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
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
      "note": "已查核 BigGo 與 FindPrice 的 exact indoor／outdoor model pair 價格結果；未取得可公開重現且符合新品、完整室內外機組、非會員個人化優惠的歷史最低價。現價與官方建議售價均未冒充史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Daikin FTXM60ZVLT / RXM60ZVLT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Daikin%20FTXM60ZVLT%20%2F%20RXM60ZVLT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Daikin FTXM60ZVLT / RXM60ZVLT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Daikin%20FTXM60ZVLT%20%2F%20RXM60ZVLT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Daikin FTXM60ZVLT / RXM60ZVLT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Daikin%20FTXM60ZVLT%20%2F%20RXM60ZVLT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Daikin FTXM60ZVLT / RXM60ZVLT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Daikin%20FTXM60ZVLT%20%2F%20RXM60ZVLT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Daikin FTXM60ZVLT / RXM60ZVLT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Daikin%20FTXM60ZVLT%20%2F%20RXM60ZVLT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 94,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "Daikin 台灣公司貨；全機保固 5 年、主機板 7 年、壓縮機 10 年，登錄延長依活動條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "10坪內",
      "large",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-mitsubishi-electric-msy-ga42nj-muy-ga42nj",
    "category": "aircon",
    "rank": 10,
    "budget": "mid",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "medium",
    "roomSizeUpperPing": 7,
    "brand": "Mitsubishi Electric",
    "model": "MSY-GA42NJ / MUY-GA42NJ",
    "modelPair": {
      "indoor": "MSY-GA42NJ",
      "outdoor": "MUY-GA42NJ"
    },
    "name": "Mitsubishi Electric MSY-GA42NJ / MUY-GA42NJ 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 38300,
      "converted": 38300,
      "confidence": "2026-10-24人工核對www.3uo.tw同型號同版本公開TWD 38300；未扣個人化券、信用卡或點數。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-10-24原頁未登入公開價，含完整室內/室外機與基本安裝（銅管控制線5米內）、安全範圍舊機回收；追加施工另計，不採會員折扣。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/MUY-GA42NJ.png",
    "buyUrl": "https://www.3uo.tw/ecommerce/MUY-GA42NJ/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 MSY-GA42NJ；室外機 MUY-GA42NJ",
      "適用坪數：7 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：4.1 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：5.67 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 79.9 x 深 23.2 x 高 29 cm；室外機 寬 80 x 深 28.5 x 高 55 cm",
      "重量：室內機 10 kg；室外機 35 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：無內建 Wi-Fi；週間定時與內部乾燥",
      "安裝／配管：液管 2 分／氣管 3 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "作息固定、只想吹冷氣的家庭，可用週間定時安排開關機。這台 4.1 kW 單冷變頻機適合 7 坪內房間，室內機寬度不到 80 公分。",
    "descriptionSources": ["https://www.mitsubishielectric.com.tw/hvac/assets/2024%E5%AE%B6%E7%94%A8%E7%A9%BA%E8%AA%BF%E7%B6%9C%E5%90%88%E5%9E%8B%E9%8C%84.pdf", "https://www.3uo.tw/ecommerce/MUY-GA42NJ/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.67、能源效率第 1 級",
      "尺寸：室內機 寬 79.9 x 深 23.2 x 高 29 cm；室外機 寬 80 x 深 28.5 x 高 55 cm；重量：室內機 10 kg；室外機 35 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "一般臥室或中型工作空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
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
      "note": "已查核 BigGo 與 FindPrice 的 exact indoor／outdoor model pair 價格結果；未取得可公開重現且符合新品、完整室內外機組、非會員個人化優惠的歷史最低價。現價與官方建議售價均未冒充史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Mitsubishi Electric MSY-GA42NJ / MUY-GA42NJ\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Mitsubishi%20Electric%20MSY-GA42NJ%20%2F%20MUY-GA42NJ%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Mitsubishi Electric MSY-GA42NJ / MUY-GA42NJ\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Mitsubishi%20Electric%20MSY-GA42NJ%20%2F%20MUY-GA42NJ%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Mitsubishi Electric MSY-GA42NJ / MUY-GA42NJ\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Mitsubishi%20Electric%20MSY-GA42NJ%20%2F%20MUY-GA42NJ%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Mitsubishi Electric MSY-GA42NJ / MUY-GA42NJ\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Mitsubishi%20Electric%20MSY-GA42NJ%20%2F%20MUY-GA42NJ%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Mitsubishi Electric MSY-GA42NJ / MUY-GA42NJ\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Mitsubishi%20Electric%20MSY-GA42NJ%20%2F%20MUY-GA42NJ%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 93,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "Mitsubishi Electric 台灣公司貨；全機保固 3 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷專",
      "7坪內",
      "medium",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-mitsubishi-electric-msy-ga50nj-muy-ga50nj",
    "category": "aircon",
    "rank": 11,
    "budget": "mid",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "large",
    "roomSizeUpperPing": 8,
    "brand": "Mitsubishi Electric",
    "model": "MSY-GA50NJ / MUY-GA50NJ",
    "modelPair": {
      "indoor": "MSY-GA50NJ",
      "outdoor": "MUY-GA50NJ"
    },
    "name": "Mitsubishi Electric MSY-GA50NJ / MUY-GA50NJ 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 45000,
      "converted": 45000,
      "confidence": "2026-10-24人工核對www.3uo.tw同型號同版本公開TWD 45000；未扣個人化券、信用卡或點數。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-10-24原頁未登入公開價，含完整室內/室外機與基本安裝（銅管控制線5米內）、安全範圍舊機回收；追加施工另計，不採會員折扣。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/MUY-GA50NJ.png",
    "buyUrl": "https://www.3uo.tw/ecommerce/MUY-GA50NJ/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 MSY-GA50NJ；室外機 MUY-GA50NJ",
      "適用坪數：8 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：5 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：6.06 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 92.3 x 深 25 x 高 30.5 cm；室外機 寬 80 x 深 28.5 x 高 71.4 cm",
      "重量：室內機 12.5 kg；室外機 41 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：無內建 Wi-Fi；週間定時與內部乾燥",
      "安裝／配管：液管 2 分／氣管 3 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "8 坪內的工作室若平日固定開冷氣，可用週間定時配合上下班。這組 5 kW 單冷變頻機有內部乾燥功能，沒有內建 Wi-Fi。",
    "descriptionSources": ["https://www.mitsubishielectric.com.tw/hvac/assets/2024%E5%AE%B6%E7%94%A8%E7%A9%BA%E8%AA%BF%E7%B6%9C%E5%90%88%E5%9E%8B%E9%8C%84.pdf", "https://www.3uo.tw/ecommerce/MUY-GA50NJ/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.06、能源效率第 1 級",
      "尺寸：室內機 寬 92.3 x 深 25 x 高 30.5 cm；室外機 寬 80 x 深 28.5 x 高 71.4 cm；重量：室內機 12.5 kg；室外機 41 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大臥室或中型客餐廳，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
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
      "note": "已查核 BigGo 與 FindPrice 的 exact indoor／outdoor model pair 價格結果；未取得可公開重現且符合新品、完整室內外機組、非會員個人化優惠的歷史最低價。現價與官方建議售價均未冒充史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Mitsubishi Electric MSY-GA50NJ / MUY-GA50NJ\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Mitsubishi%20Electric%20MSY-GA50NJ%20%2F%20MUY-GA50NJ%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Mitsubishi Electric MSY-GA50NJ / MUY-GA50NJ\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Mitsubishi%20Electric%20MSY-GA50NJ%20%2F%20MUY-GA50NJ%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Mitsubishi Electric MSY-GA50NJ / MUY-GA50NJ\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Mitsubishi%20Electric%20MSY-GA50NJ%20%2F%20MUY-GA50NJ%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Mitsubishi Electric MSY-GA50NJ / MUY-GA50NJ\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Mitsubishi%20Electric%20MSY-GA50NJ%20%2F%20MUY-GA50NJ%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Mitsubishi Electric MSY-GA50NJ / MUY-GA50NJ\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Mitsubishi%20Electric%20MSY-GA50NJ%20%2F%20MUY-GA50NJ%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 93,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "Mitsubishi Electric 台灣公司貨；全機保固 3 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷專",
      "8坪內",
      "large",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-mitsubishi-electric-msy-ga71nj-muy-ga71nj",
    "category": "aircon",
    "rank": 12,
    "budget": "premium",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "living_dining",
    "roomSizeUpperPing": 12,
    "brand": "Mitsubishi Electric",
    "model": "MSY-GA71NJ / MUY-GA71NJ",
    "modelPair": {
      "indoor": "MSY-GA71NJ",
      "outdoor": "MUY-GA71NJ"
    },
    "name": "Mitsubishi Electric MSY-GA71NJ / MUY-GA71NJ 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 62300,
      "converted": 62300,
      "confidence": "2026-10-24人工核對www.3uo.tw同型號同版本公開TWD 62300；未扣個人化券、信用卡或點數。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-10-24原頁未登入公開價，含完整室內/室外機與基本安裝（銅管控制線5米內）、安全範圍舊機回收；追加施工另計，不採會員折扣。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/MUY-GA71NJ.png",
    "buyUrl": "https://www.3uo.tw/ecommerce/MUY-GA71NJ/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 MSY-GA71NJ；室外機 MUY-GA71NJ",
      "適用坪數：12 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：7.2 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：5.39 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 110 x 深 23.8 x 高 32.5 cm；室外機 寬 84 x 深 33 x 高 88 cm",
      "重量：室內機 15.5 kg；室外機 53 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：無內建 Wi-Fi；週間定時與內部乾燥",
      "安裝／配管：液管 2 分／氣管 4 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "大客廳冬天已有其他暖房設備，可考慮 7.2 kW 的單冷變頻冷氣。建議空間在 12 坪內，室內機深 23.8 公分，另有週間定時和內部乾燥功能。",
    "descriptionSources": ["https://www.mitsubishielectric.com.tw/hvac/assets/2024%E5%AE%B6%E7%94%A8%E7%A9%BA%E8%AA%BF%E7%B6%9C%E5%90%88%E5%9E%8B%E9%8C%84.pdf", "https://www.3uo.tw/ecommerce/MUY-GA71NJ/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.39、能源效率第 1 級",
      "尺寸：室內機 寬 110 x 深 23.8 x 高 32.5 cm；室外機 寬 84 x 深 33 x 高 88 cm；重量：室內機 15.5 kg；室外機 53 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大客廳、開放式客餐廳或高熱負載空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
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
      "note": "已查核 BigGo 與 FindPrice 的 exact indoor／outdoor model pair 價格結果；未取得可公開重現且符合新品、完整室內外機組、非會員個人化優惠的歷史最低價。現價與官方建議售價均未冒充史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Mitsubishi Electric MSY-GA71NJ / MUY-GA71NJ\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Mitsubishi%20Electric%20MSY-GA71NJ%20%2F%20MUY-GA71NJ%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Mitsubishi Electric MSY-GA71NJ / MUY-GA71NJ\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Mitsubishi%20Electric%20MSY-GA71NJ%20%2F%20MUY-GA71NJ%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Mitsubishi Electric MSY-GA71NJ / MUY-GA71NJ\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Mitsubishi%20Electric%20MSY-GA71NJ%20%2F%20MUY-GA71NJ%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Mitsubishi Electric MSY-GA71NJ / MUY-GA71NJ\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Mitsubishi%20Electric%20MSY-GA71NJ%20%2F%20MUY-GA71NJ%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Mitsubishi Electric MSY-GA71NJ / MUY-GA71NJ\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Mitsubishi%20Electric%20MSY-GA71NJ%20%2F%20MUY-GA71NJ%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 93,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "Mitsubishi Electric 台灣公司貨；全機保固 3 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷專",
      "12坪內",
      "living_dining",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-sanlux-sae-v28hj3-sac-v28hj3",
    "category": "aircon",
    "rank": 13,
    "budget": "value",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "small",
    "roomSizeUpperPing": 4,
    "brand": "SANLUX",
    "model": "SAE-V28HJ3 / SAC-V28HJ3",
    "modelPair": {
      "indoor": "SAE-V28HJ3",
      "outdoor": "SAC-V28HJ3"
    },
    "name": "SANLUX SAE-V28HJ3 / SAC-V28HJ3 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 19200,
      "converted": 19200,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-11-13 玉明電器主區 完整 4 坪室內／室外套組公開價 NT$19,200，頁面可加入購物車；含 5 米內銅管與控制線及安全範圍舊機回收，鑽孔、吊架、遮雨棚、排水器與超長另計。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/SAE-V28HJ3-SAC-V28HJ3.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/SAC-V28HJ3/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 SAE-V28HJ3；室外機 SAC-V28HJ3",
      "適用坪數：4 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：2.8 kW",
      "暖房能力：2.8 kW",
      "CSPF／能源效率：6.23 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 79.5 x 深 22.5 x 高 29.5 cm；室外機 寬 86 x 深 30.3 x 高 55.5 cm",
      "重量：室內機 10.3 kg；室外機 25.5 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：Wi-Fi 遠端控制需另購；液晶無線遙控",
      "安裝／配管：液管 2 分／氣管 3 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "4 坪內的小臥室只有一小段牆面，這台室內機寬 79.5 公分，冷房和暖房都是 2.8 kW。平常可用液晶遙控器，手機遠端控制需另購配件。",
    "descriptionSources": ["https://www.sanyo.com.tw/product-detail/890", "https://www.3uo.tw/ecommerce/SAC-V28HJ3/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.23、能源效率第 1 級",
      "尺寸：室內機 寬 79.5 x 深 22.5 x 高 29.5 cm；室外機 寬 86 x 深 30.3 x 高 55.5 cm；重量：室內機 10.3 kg；室外機 25.5 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "小房間或書房，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 18300,
      "currency": "TWD",
      "converted": 18300,
      "sourceUrl": "https://www.3uo.tw/ecommerce/SAC-V28HJ3/",
      "sourceTitle": "玉明電器｜台灣三洋 SAE-V28HJ3 / SAC-V28HJ3 冷暖分離式冷氣",
      "evidenceSnippet": "2026-11-01 至 2026-11-05 間，玉明電器有 5 天記錄 SAE-V28HJ3 / SAC-V28HJ3 室內外機組單套 NT$18,300，可加入購物車，含 5 米內銅管及控制線基本安裝。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "限指定室內機與室外機完整冷暖組，未扣個人優惠、刷卡或點數回饋，鑽孔、吊架與超長配管等追加費用另計。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SANLUX SAE-V28HJ3 / SAC-V28HJ3\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SANLUX%20SAE-V28HJ3%20%2F%20SAC-V28HJ3%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SANLUX SAE-V28HJ3 / SAC-V28HJ3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SANLUX%20SAE-V28HJ3%20%2F%20SAC-V28HJ3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SANLUX SAE-V28HJ3 / SAC-V28HJ3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SANLUX%20SAE-V28HJ3%20%2F%20SAC-V28HJ3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SANLUX SAE-V28HJ3 / SAC-V28HJ3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SANLUX%20SAE-V28HJ3%20%2F%20SAC-V28HJ3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SANLUX SAE-V28HJ3 / SAC-V28HJ3\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SANLUX%20SAE-V28HJ3%20%2F%20SAC-V28HJ3%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 92,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "SANLUX 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "4坪內",
      "small",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-sanlux-sae-v63hj3-sac-v63hj3",
    "category": "aircon",
    "rank": 14,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "large",
    "roomSizeUpperPing": 10,
    "brand": "SANLUX",
    "model": "SAE-V63HJ3 / SAC-V63HJ3",
    "modelPair": {
      "indoor": "SAE-V63HJ3",
      "outdoor": "SAC-V63HJ3"
    },
    "name": "SANLUX SAE-V63HJ3 / SAC-V63HJ3 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 39800,
      "converted": 39800,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-11-13 玉明電器主區 完整 10 坪室內／室外套組公開價 NT$39,800，頁面可加入購物車；含 5 米內銅管與控制線及安全範圍舊機回收，鑽孔、吊架、遮雨棚、排水器與超長另計。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/SAE-V63HJ3-SAC-V63HJ3.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/SAC-V63HJ3/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 SAE-V63HJ3；室外機 SAC-V63HJ3",
      "適用坪數：10 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：6.3 kW",
      "暖房能力：6.3 kW",
      "CSPF／能源效率：5.60 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 114 x 深 27.5 x 高 37 cm；室外機 寬 97.5 x 深 34.2 x 高 67.3 cm",
      "重量：室內機 17.4 kg；室外機 39.9 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：Wi-Fi 遠端控制需另購；液晶無線遙控",
      "安裝／配管：液管 2 分／氣管 4 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "這組變頻冷暖機的冷房和暖房能力都是 6.3 kW，適合 10 坪內的家庭起居室。若冷氣要裝在窗簾盒上方，先確認能容納高 37 公分的室內機。",
    "descriptionSources": ["https://www.sanyo.com.tw/product-detail/894", "https://www.3uo.tw/ecommerce/SAC-V63HJ3/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.60、能源效率第 1 級",
      "尺寸：室內機 寬 114 x 深 27.5 x 高 37 cm；室外機 寬 97.5 x 深 34.2 x 高 67.3 cm；重量：室內機 17.4 kg；室外機 39.9 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大臥室或中型客餐廳，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 38800,
      "currency": "TWD",
      "converted": 38800,
      "sourceUrl": "https://www.3uo.tw/ecommerce/SAC-V63HJ3/",
      "sourceTitle": "玉明電器｜台灣三洋 SAE-V63HJ3 / SAC-V63HJ3 冷暖分離式冷氣",
      "evidenceSnippet": "2026-11-01 至 2026-11-05 間，玉明電器有 4 天記錄 SAE-V63HJ3 / SAC-V63HJ3 室內外機組單套 NT$38,800，可加入購物車，含 5 米內銅管及控制線基本安裝。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "限指定室內機與室外機完整冷暖組，未扣個人優惠、刷卡或點數回饋，鑽孔、吊架與超長配管等追加費用另計。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SANLUX SAE-V63HJ3 / SAC-V63HJ3\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SANLUX%20SAE-V63HJ3%20%2F%20SAC-V63HJ3%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SANLUX SAE-V63HJ3 / SAC-V63HJ3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SANLUX%20SAE-V63HJ3%20%2F%20SAC-V63HJ3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SANLUX SAE-V63HJ3 / SAC-V63HJ3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SANLUX%20SAE-V63HJ3%20%2F%20SAC-V63HJ3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SANLUX SAE-V63HJ3 / SAC-V63HJ3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SANLUX%20SAE-V63HJ3%20%2F%20SAC-V63HJ3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SANLUX SAE-V63HJ3 / SAC-V63HJ3\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SANLUX%20SAE-V63HJ3%20%2F%20SAC-V63HJ3%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 92,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "SANLUX 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "10坪內",
      "large",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-sanlux-sae-v72hj3-sac-v72hj3",
    "category": "aircon",
    "rank": 15,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "living_dining",
    "roomSizeUpperPing": 12,
    "brand": "SANLUX",
    "model": "SAE-V72HJ3 / SAC-V72HJ3",
    "modelPair": {
      "indoor": "SAE-V72HJ3",
      "outdoor": "SAC-V72HJ3"
    },
    "name": "SANLUX SAE-V72HJ3 / SAC-V72HJ3 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 42800,
      "converted": 42800,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-11-13 玉明電器主區 完整 12 坪室內／室外套組公開價 NT$42,800，頁面可加入購物車；含 5 米內銅管與控制線及安全範圍舊機回收，鑽孔、吊架、遮雨棚、排水器與超長另計。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/SAE-V72HJ3-SAC-V72HJ3.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/SAC-V72HJ3/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 SAE-V72HJ3；室外機 SAC-V72HJ3",
      "適用坪數：12 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：7.2 kW",
      "暖房能力：7.2 kW",
      "CSPF／能源效率：5.37 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 114 x 深 27.5 x 高 37 cm；室外機 寬 97.5 x 深 34.2 x 高 67.3 cm",
      "重量：室內機 17.6 kg；室外機 44.7 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：Wi-Fi 遠端控制需另購；液晶無線遙控",
      "安裝／配管：液管 2 分／氣管 5 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "12 坪內的客廳若冬夏都要用空調，這組冷暖能力均為 7.2 kW。附液晶無線遙控器，想在回家路上就開好冷氣，可另選 Wi-Fi 遠端控制。",
    "descriptionSources": ["https://www.sanyo.com.tw/product-detail/895", "https://www.3uo.tw/ecommerce/SAC-V72HJ3/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.37、能源效率第 1 級",
      "尺寸：室內機 寬 114 x 深 27.5 x 高 37 cm；室外機 寬 97.5 x 深 34.2 x 高 67.3 cm；重量：室內機 17.6 kg；室外機 44.7 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大客廳、開放式客餐廳或高熱負載空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 41800,
      "currency": "TWD",
      "converted": 41800,
      "sourceUrl": "https://www.3uo.tw/ecommerce/SAC-V72HJ3/",
      "sourceTitle": "玉明電器｜台灣三洋 SAE-V72HJ3 / SAC-V72HJ3 冷暖分離式冷氣",
      "evidenceSnippet": "2026-11-01 至 2026-11-05 間，玉明電器有 4 天記錄 SAE-V72HJ3 / SAC-V72HJ3 室內外機組單套 NT$41,800，可加入購物車，含 5 米內銅管及控制線基本安裝。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "限指定室內機與室外機完整冷暖組，未扣個人優惠、刷卡或點數回饋，鑽孔、吊架與超長配管等追加費用另計。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SANLUX SAE-V72HJ3 / SAC-V72HJ3\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SANLUX%20SAE-V72HJ3%20%2F%20SAC-V72HJ3%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SANLUX SAE-V72HJ3 / SAC-V72HJ3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SANLUX%20SAE-V72HJ3%20%2F%20SAC-V72HJ3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SANLUX SAE-V72HJ3 / SAC-V72HJ3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SANLUX%20SAE-V72HJ3%20%2F%20SAC-V72HJ3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SANLUX SAE-V72HJ3 / SAC-V72HJ3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SANLUX%20SAE-V72HJ3%20%2F%20SAC-V72HJ3%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SANLUX SAE-V72HJ3 / SAC-V72HJ3\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SANLUX%20SAE-V72HJ3%20%2F%20SAC-V72HJ3%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 92,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "SANLUX 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "12坪內",
      "living_dining",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-heran-hi-sl36-ho-sl36",
    "category": "aircon",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "small",
    "roomSizeUpperPing": 5,
    "brand": "HERAN",
    "model": "HI-SL36 / HO-SL36",
    "modelPair": {
      "indoor": "HI-SL36",
      "outdoor": "HO-SL36"
    },
    "name": "HERAN HI-SL36 / HO-SL36 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 27500,
      "converted": 27500,
      "confidence": "2026-11-04 下午人工核對同型號原商品頁公開報價；供貨、優惠與交期見註記。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-11-04 下午覆核：玉明電器原商品頁主商品明示目前價格NT$27500，完整室內外機組、含基本安裝銅管控制線5米內與安全範圍免費舊機回收；主商品數量與加入購物車，未採相關商品、會員價或回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/HO-SL36.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/HO-SL36/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 HI-SL36；室外機 HO-SL36",
      "適用坪數：5 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：3.6 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：6.75 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 97.8 x 深 24.8 x 高 33.3 cm；室外機 寬 80 x 深 35 x 高 55.5 cm",
      "重量：室內機 13.5 kg；室外機 29 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：Wi-Fi、智能溫濕控制與智能聲控皆為選配",
      "安裝／配管：液管 2 分／氣管 3 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "5 坪內的臥室只需夏天降溫，可選這組 3.6 kW 一級能效單冷變頻冷氣。想用手機或語音控制，購買時要另外選配相應功能。",
    "descriptionSources": ["https://www.heran.com.tw/product/hi-sl36_ho-sl36/", "https://www.3uo.tw/ecommerce/HO-SL36/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.75、能源效率第 1 級",
      "尺寸：室內機 寬 97.8 x 深 24.8 x 高 33.3 cm；室外機 寬 80 x 深 35 x 高 55.5 cm；重量：室內機 13.5 kg；室外機 29 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "小房間或書房，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 24725,
      "currency": "TWD",
      "converted": 24725,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFG6-A900KOTSW",
      "sourceTitle": "Lowcast 比價趨勢｜PChome 禾聯 HI-SL36 / HO-SL36",
      "evidenceSnippet": "PChome DPAFG6-A900KOTSW 的 HI-SL36 / HO-SL36 完整機組於 2026-11-12 與 11-14 均為 NT$24,725，為 43 天追蹤期間最低價。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限 5 坪冷專室內外機組，原刊登含標準安裝，超出範圍另計。未扣個人券、點數或信用卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HERAN HI-SL36 / HO-SL36\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HERAN%20HI-SL36%20%2F%20HO-SL36%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HERAN HI-SL36 / HO-SL36\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HERAN%20HI-SL36%20%2F%20HO-SL36%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HERAN HI-SL36 / HO-SL36\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HERAN%20HI-SL36%20%2F%20HO-SL36%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HERAN HI-SL36 / HO-SL36\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HERAN%20HI-SL36%20%2F%20HO-SL36%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HERAN HI-SL36 / HO-SL36\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HERAN%20HI-SL36%20%2F%20HO-SL36%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 91,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "HERAN 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷專",
      "5坪內",
      "small",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-heran-hi-sl41r-ho-sl41r",
    "category": "aircon",
    "rank": 17,
    "budget": "mid",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "medium",
    "roomSizeUpperPing": 7,
    "brand": "HERAN",
    "model": "HI-SL41R / HO-SL41R",
    "modelPair": {
      "indoor": "HI-SL41R",
      "outdoor": "HO-SL41R"
    },
    "name": "HERAN HI-SL41R / HO-SL41R 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 29500,
      "converted": 29500,
      "confidence": "2026-11-04 下午人工核對同型號原商品頁公開報價；供貨、優惠與交期見註記。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-11-04 下午覆核：玉明電器原商品頁主商品明示目前價格NT$29500，完整室內外機組、含基本安裝銅管控制線5米內與安全範圍免費舊機回收；主商品數量與加入購物車，未採相關商品、會員價或回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/HO-SL41R.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/HO-SL41R/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 HI-SL41R；室外機 HO-SL41R",
      "適用坪數：7 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：4.3 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：6.01 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 97.8 x 深 24.8 x 高 33.3 cm；室外機 寬 80 x 深 35 x 高 55.5 cm",
      "重量：室內機 13.5 kg；室外機 29 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：Wi-Fi、智能溫濕控制與智能聲控皆為選配",
      "安裝／配管：液管 2 分／氣管 3 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "房間約 7 坪、冬天用不到暖氣，這台單冷變頻冷氣有 4.3 kW 冷房能力。室內機寬 97.8 公分，智慧溫濕控制與聲控可按需求選配。",
    "descriptionSources": [
      "https://www.heran.com.tw/product/hi-sl41r_ho-sl41r/",
      "https://www.3uo.tw/ecommerce/HO-SL41R/"
    ],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.01、能源效率第 1 級",
      "尺寸：室內機 寬 97.8 x 深 24.8 x 高 33.3 cm；室外機 寬 80 x 深 35 x 高 55.5 cm；重量：室內機 13.5 kg；室外機 29 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "一般臥室或中型工作空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 28800,
      "currency": "TWD",
      "converted": 28800,
      "sourceUrl": "https://www.3uo.tw/ecommerce/HO-SL41R/",
      "sourceTitle": "玉明電器｜禾聯 HI-SL41R／HO-SL41R 防沼尊榮變頻冷專一對一組合",
      "evidenceSnippet": "2026-11-01 玉明電器同頁列室內機 HI-SL41R 和室外機 HO-SL41R，整組特價 NT$28,800，顯示有庫存並可加入購物車。11 月 3 日同組改列 NT$29,500。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-12-31",
      "note": "含 5 米內銅管與控制線基本安裝，安全範圍內免費回收舊機。超長配管或特殊施工另計。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HERAN HI-SL41R / HO-SL41R\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HERAN%20HI-SL41R%20%2F%20HO-SL41R%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HERAN HI-SL41R / HO-SL41R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HERAN%20HI-SL41R%20%2F%20HO-SL41R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HERAN HI-SL41R / HO-SL41R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HERAN%20HI-SL41R%20%2F%20HO-SL41R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HERAN HI-SL41R / HO-SL41R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HERAN%20HI-SL41R%20%2F%20HO-SL41R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HERAN HI-SL41R / HO-SL41R\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HERAN%20HI-SL41R%20%2F%20HO-SL41R%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 91,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "HERAN 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷專",
      "7坪內",
      "medium",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-heran-hi-sl80-ho-sl80",
    "category": "aircon",
    "rank": 18,
    "budget": "premium",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "living_dining",
    "roomSizeUpperPing": 13,
    "brand": "HERAN",
    "model": "HI-SL80 / HO-SL80",
    "modelPair": {
      "indoor": "HI-SL80",
      "outdoor": "HO-SL80"
    },
    "name": "HERAN HI-SL80 / HO-SL80 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 47200,
      "converted": 47200,
      "confidence": "2026-11-04 下午人工核對同型號原商品頁公開報價；供貨、優惠與交期見註記。",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-11-04 下午覆核：玉明電器原商品頁主商品明示目前價格NT$47200，完整室內外機組、含基本安裝銅管控制線5米內與安全範圍免費舊機回收；主商品數量與加入購物車，未採相關商品、會員價或回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/HO-SL80.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/HO-SL80/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 HI-SL80；室外機 HO-SL80",
      "適用坪數：13 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：8 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：5.37 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 108.1 x 深 24.8 x 高 32.5 cm；室外機 寬 96 x 深 40.2 x 高 66 cm",
      "重量：室內機 16 kg；室外機 44.5 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：Wi-Fi 遠端控制為選配",
      "安裝／配管：液管 2 分／氣管 5 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "這組 8 kW 變頻單冷機適合 13 坪內、以夏天降溫為主的大空間。若客廳外的工作陽台偏窄，要把室外機 40.2 公分的深度和散熱空間一起算進去。",
    "descriptionSources": ["https://www.heran.com.tw/product/hi-sl80_ho-sl80/", "https://www.3uo.tw/ecommerce/HO-SL80/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.37、能源效率第 1 級",
      "尺寸：室內機 寬 108.1 x 深 24.8 x 高 32.5 cm；室外機 寬 96 x 深 40.2 x 高 66 cm；重量：室內機 16 kg；室外機 44.5 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大客廳、開放式客餐廳或高熱負載空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 44453,
      "currency": "TWD",
      "converted": 44453,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFG6-A900KOTW9",
      "sourceTitle": "Lowcast 比價趨勢｜PChome HERAN HI-SL80 / HO-SL80",
      "evidenceSnippet": "PChome 商品 DPAFG6-A900KOTW9（HERAN HI-SL80 / HO-SL80），Lowcast 的 38 天價格紀錄於 2026-11-29 出現期間最低 NT$44,453。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限冷專室內外機組含標準安裝，排除冷暖 SL80H 與單機價。未扣個人折價券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HERAN HI-SL80 / HO-SL80\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HERAN%20HI-SL80%20%2F%20HO-SL80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HERAN HI-SL80 / HO-SL80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HERAN%20HI-SL80%20%2F%20HO-SL80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HERAN HI-SL80 / HO-SL80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HERAN%20HI-SL80%20%2F%20HO-SL80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HERAN HI-SL80 / HO-SL80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HERAN%20HI-SL80%20%2F%20HO-SL80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HERAN HI-SL80 / HO-SL80\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HERAN%20HI-SL80%20%2F%20HO-SL80%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 91,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "HERAN 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷專",
      "13坪內",
      "living_dining",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-gree-gks-23ci-gks-23co",
    "category": "aircon",
    "rank": 19,
    "budget": "value",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "small",
    "roomSizeUpperPing": 3,
    "brand": "GREE",
    "model": "GKS-23CI / GKS-23CO",
    "modelPair": {
      "indoor": "GKS-23CI",
      "outdoor": "GKS-23CO"
    },
    "name": "GREE GKS-23CI / GKS-23CO 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 17800,
      "converted": 17800,
      "confidence": "玉明電器 exact-pair 完整室內外機新品公開價 2026-08-14 可公開重現現價；型號與室內外機完整組合已核對",
      "basis": "retailer_current",
      "scope": "complete_system"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/GKS-23CO.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/GKS-23CO/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 GKS-23CI；室外機 GKS-23CO",
      "適用坪數：3 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：2.4 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：6.24 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 82.5 x 深 19.6 x 高 29.3 cm；室外機 寬 73.2 x 深 33 x 高 55.5 cm",
      "重量：室內機 9.5 kg；室外機 24 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：隨身感溫；未標示 Wi-Fi 遠端控制",
      "安裝／配管：液管 2 分／氣管 3 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "想在 3 坪內的小房間裝冷氣，又怕機身太突出，這台室內機深 19.6 公分。2.4 kW 單冷變頻設計，另有隨身感溫功能。",
    "descriptionSources": ["https://www.gree.com.tw/upload/images/20250407GKS_CI.jpg", "https://www.3uo.tw/ecommerce/GKS-23CO/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.24、能源效率第 1 級",
      "尺寸：室內機 寬 82.5 x 深 19.6 x 高 29.3 cm；室外機 寬 73.2 x 深 33 x 高 55.5 cm；重量：室內機 9.5 kg；室外機 24 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "小房間或書房，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16163,
      "currency": "TWD",
      "converted": 16163,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFD1-A900KOHY2",
      "sourceTitle": "Lowcast 比價趨勢｜PChome GREE GKS-23CI / GKS-23CO 冷專分離式冷氣",
      "evidenceSnippet": "PChome DPAFD1-A900KOHY2 的 GREE GKS-23CI / GKS-23CO 冷專分離式冷氣，Lowcast 共記錄 41 天，2026-11-15 的價格為期間最低 NT$16,163。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "限 23 級距室內外完整機組，含標準安裝，追加工程另計。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"GREE GKS-23CI / GKS-23CO\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GREE%20GKS-23CI%20%2F%20GKS-23CO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GREE GKS-23CI / GKS-23CO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GREE%20GKS-23CI%20%2F%20GKS-23CO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GREE GKS-23CI / GKS-23CO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GREE%20GKS-23CI%20%2F%20GKS-23CO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GREE GKS-23CI / GKS-23CO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GREE%20GKS-23CI%20%2F%20GKS-23CO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GREE GKS-23CI / GKS-23CO\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GREE%20GKS-23CI%20%2F%20GKS-23CO%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 90,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "GREE 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷專",
      "3坪內",
      "small",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-gree-gks-41ci-gks-41co",
    "category": "aircon",
    "rank": 20,
    "budget": "value",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "medium",
    "roomSizeUpperPing": 7,
    "brand": "GREE",
    "model": "GKS-41CI / GKS-41CO",
    "modelPair": {
      "indoor": "GKS-41CI",
      "outdoor": "GKS-41CO"
    },
    "name": "GREE GKS-41CI / GKS-41CO 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 26800,
      "converted": 26800,
      "confidence": "玉明電器 exact-pair 完整室內外機新品公開價 2026-08-14 可公開重現現價；型號與室內外機完整組合已核對",
      "basis": "retailer_current",
      "scope": "complete_system"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/GKS-41CO.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/GKS-41CO/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 GKS-41CI；室外機 GKS-41CO",
      "適用坪數：7 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：4.3 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：5.60 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 82.5 x 深 19.6 x 高 29.3 cm；室外機 寬 80.2 x 深 35 x 高 55.5 cm",
      "重量：室內機 9.5 kg；室外機 29 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：隨身感溫；未標示 Wi-Fi 遠端控制",
      "安裝／配管：液管 2 分／氣管 4 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "這台 4.3 kW 單冷變頻冷氣有隨身感溫功能，適合 7 坪內的臥室或書房。室內機寬 82.5 公分，想裝在書櫃旁可先量兩側間距。",
    "descriptionSources": ["https://www.gree.com.tw/upload/images/20250407GKS_CI.jpg", "https://www.3uo.tw/ecommerce/GKS-41CO/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.60、能源效率第 1 級",
      "尺寸：室內機 寬 82.5 x 深 19.6 x 高 29.3 cm；室外機 寬 80.2 x 深 35 x 高 55.5 cm；重量：室內機 9.5 kg；室外機 29 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "一般臥室或中型工作空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 24437,
      "currency": "TWD",
      "converted": 24437,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFD1-A900KOHY7",
      "sourceTitle": "Lowcast 比價趨勢｜PChome GREE GKS-41CI / GKS-41CO 冷專分離式冷氣",
      "evidenceSnippet": "PChome DPAFD1-A900KOHY7 的 GREE GKS-41CI / GKS-41CO 冷專分離式冷氣，Lowcast 共記錄 43 天，2026-11-15 的價格為期間最低 NT$24,437。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "限 41 級距室內外完整機組，含標準安裝，追加工程另計。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"GREE GKS-41CI / GKS-41CO\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GREE%20GKS-41CI%20%2F%20GKS-41CO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GREE GKS-41CI / GKS-41CO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GREE%20GKS-41CI%20%2F%20GKS-41CO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GREE GKS-41CI / GKS-41CO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GREE%20GKS-41CI%20%2F%20GKS-41CO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GREE GKS-41CI / GKS-41CO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GREE%20GKS-41CI%20%2F%20GKS-41CO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GREE GKS-41CI / GKS-41CO\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GREE%20GKS-41CI%20%2F%20GKS-41CO%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 90,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "GREE 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷專",
      "7坪內",
      "medium",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-gree-gks-63ci-gks-63co",
    "category": "aircon",
    "rank": 21,
    "budget": "mid",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "large",
    "roomSizeUpperPing": 10,
    "brand": "GREE",
    "model": "GKS-63CI / GKS-63CO",
    "modelPair": {
      "indoor": "GKS-63CI",
      "outdoor": "GKS-63CO"
    },
    "name": "GREE GKS-63CI / GKS-63CO 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 39800,
      "converted": 39800,
      "confidence": "玉明電器 exact-pair 完整室內外機新品公開價 2026-08-14 可公開重現現價；型號與室內外機完整組合已核對",
      "basis": "retailer_current",
      "scope": "complete_system"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/GKS-63CO.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/GKS-63CO/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 GKS-63CI；室外機 GKS-63CO",
      "適用坪數：10 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：6.3 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：5.61 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 107.5 x 深 24.6 x 高 33.3 cm；室外機 寬 87.3 x 深 37.6 x 高 55.5 cm",
      "重量：室內機 17 kg；室外機 42 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：隨身感溫；未標示 Wi-Fi 遠端控制",
      "安裝／配管：液管 2 分／氣管 5 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "客廳在 10 坪內，若主要需求是夏天吹冷氣，這組有 6.3 kW 冷房能力和隨身感溫功能。室外機高 55.5 公分，方便比對既有冷氣平台。",
    "descriptionSources": ["https://www.gree.com.tw/upload/images/20250407GKS_CI.jpg", "https://www.3uo.tw/ecommerce/GKS-63CO/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.61、能源效率第 1 級",
      "尺寸：室內機 寬 107.5 x 深 24.6 x 高 33.3 cm；室外機 寬 87.3 x 深 37.6 x 高 55.5 cm；重量：室內機 17 kg；室外機 42 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大臥室或中型客餐廳，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 36847,
      "currency": "TWD",
      "converted": 36847,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFD1-A900KOHYT",
      "sourceTitle": "Lowcast 比價趨勢｜PChome GREE GKS-63CI / GKS-63CO 冷專分離式冷氣",
      "evidenceSnippet": "PChome DPAFD1-A900KOHYT 的 GREE GKS-63CI / GKS-63CO 冷專分離式冷氣，Lowcast 共記錄 39 天，2026-11-15 的價格為期間最低 NT$36,847。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "限 63 級距室內外完整機組，含標準安裝，追加工程另計。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"GREE GKS-63CI / GKS-63CO\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GREE%20GKS-63CI%20%2F%20GKS-63CO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GREE GKS-63CI / GKS-63CO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GREE%20GKS-63CI%20%2F%20GKS-63CO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GREE GKS-63CI / GKS-63CO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GREE%20GKS-63CI%20%2F%20GKS-63CO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GREE GKS-63CI / GKS-63CO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GREE%20GKS-63CI%20%2F%20GKS-63CO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GREE GKS-63CI / GKS-63CO\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GREE%20GKS-63CI%20%2F%20GKS-63CO%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 90,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "GREE 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書條件",
    "tags": [
      "一對一分離式變頻冷專",
      "10坪內",
      "large",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-sharp-ay-28zamh-w-ae-28zamh",
    "category": "aircon",
    "rank": 22,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "small",
    "roomSizeUpperPing": 5,
    "brand": "SHARP",
    "model": "AY-28ZAMH-W / AE-28ZAMH",
    "modelPair": {
      "indoor": "AY-28ZAMH-W",
      "outdoor": "AE-28ZAMH"
    },
    "name": "SHARP AY-28ZAMH-W / AE-28ZAMH 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 29900,
      "converted": 29900,
      "confidence": "2026-12-07 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-12-07 PChome 同AY-28ZAMH-W / AE-28ZAMH公開價NT$29,900，未另扣個人券、點數與信用卡回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "PChome exact-pair 公開價含完整室內外機、配送、5 公尺銅管基本安裝與舊機回收；超長配管、鑽孔、室外機架、排水器、高空／危險施工、偏遠地區與特殊電力工程另計。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPAF0WA900JIYV8/000001_1765173479.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAF0W-A900JIYV8",
    "buyLabel": "PChome 24h exact-pair 完整室內外機公司貨新品",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 AY-28ZAMH-W；室外機 AE-28ZAMH",
      "適用坪數：5 坪內（官方規格建議上限；西曬、頂樓、挑高與開放空間須依熱負載重新估算）",
      "冷房能力：2.8 kW",
      "暖房能力：3.4 kW",
      "CSPF／能源效率：7.00 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 87.9 x 深 22.9 x 高 28.9 cm；室外機 寬 78 x 深 26.9 x 高 54 cm",
      "重量：室內機 9 kg；室外機 30 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路、接地與無熔絲開關）",
      "冷媒：R32",
      "運轉音：官方公開頁未完整列出室內／室外各模式 dB，故不推定",
      "智慧功能：AIoT 智慧聯網、人體感知與 Plasmacluster 25000 自動除菌離子",
      "安裝／配管：液管 2 分／氣管 3 分；標準配管 7.5m、最大 15m、高低差最大 7m；PChome 公開價含 5m 基本安裝，超出與特殊施工另計"
    ],
    "description": "臥室想找能感應人體的冷暖氣，這款有智慧聯網和 Plasmacluster 25000 離子功能。冷房能力 2.8 kW、暖房 3.4 kW，適用上限為 5 坪。",
    "descriptionSources": ["https://www.tw.sharp/products/ae-28zamh", "https://24h.pchome.com.tw/prod/DPAF0W-A900JIYV8"],
    "pros": [
      "室內 AY-28ZAMH-W／室外 AE-28ZAMH exact pair 由官方說明書與可信新品通路交叉確認",
      "CSPF 7.00、能源效率第 1 級",
      "完整室內外機公開價含 5m 基本安裝，追加施工邊界可比較"
    ],
    "cons": [
      "220V 專用迴路、排水與室外機空間仍須先場勘",
      "PChome 基本安裝只含 5m 配管，架台、鑽孔、排水器與高空施工另計",
      "官方產品頁室外機規格列曾出現 AE-28VAMH 字樣；本筆以官方說明書封面與通路 exact pair 的 AE-28ZAMH 為準"
    ],
    "bestFor": "5 坪內臥室或書房，想要冷暖、AIoT、人體感知與空氣機能，並能先確認 220V 專用迴路與基本安裝外加價的台灣住宅。",
    "recommendation": "小坪數冷暖品牌補足推薦：在固定 30 組與 heat_cool／small 配額不變下，增加 SHARP 的 AIoT、人體感知與 Plasmacluster 差異。",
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
      "note": "已查 PChome exact indoor／outdoor pair 現售頁、BigGo 與 FindPrice 價格入口；未取得可公開重現、帶日期且涵蓋完整室內外機與相同基本安裝範圍的可信新品史低，未以現價推定。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SHARP AY-28ZAMH-W / AE-28ZAMH\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%20AY-28ZAMH-W%20%2F%20AE-28ZAMH%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP AY-28ZAMH-W / AE-28ZAMH\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%20AY-28ZAMH-W%20%2F%20AE-28ZAMH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP AY-28ZAMH-W / AE-28ZAMH\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%20AY-28ZAMH-W%20%2F%20AE-28ZAMH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP AY-28ZAMH-W / AE-28ZAMH\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%20AY-28ZAMH-W%20%2F%20AE-28ZAMH%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP AY-28ZAMH-W / AE-28ZAMH\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%20AY-28ZAMH-W%20%2F%20AE-28ZAMH%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 90,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "SHARP 台灣公司貨；PChome exact-pair 新品頁標示原廠 1 年保固，依保證書與安裝登錄條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "5坪內",
      "small",
      "R32",
      "一級能效",
      "AIoT",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-lg-lsn50ddhst-lsu50dhst",
    "category": "aircon",
    "rank": 23,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "large",
    "roomSizeUpperPing": 8,
    "brand": "LG",
    "model": "LSN50DDHST / LSU50DHST",
    "modelPair": {
      "indoor": "LSN50DDHST",
      "outdoor": "LSU50DHST"
    },
    "name": "LG LSN50DDHST / LSU50DHST 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 47430,
      "converted": 47430,
      "confidence": "2026-12-26 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "PChome 24h 極淨 2.0 冷暖完整機組 LSN50DDHST／LSU50DHST，公開價 NT$47,430。含五米銅管基本安裝及舊機回收，偏遠配送另計。超長配管、鑽孔、室外機架、排水器與特殊搬運施工須另詢價。"
    },
    "installation": {
      "status": "included_basic",
      "note": "含五米銅管基本安裝及舊機回收，偏遠配送另計。超長配管、鑽孔、室外機架、排水器與特殊搬運施工須另詢價。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/LSN50DDHST-LSU50DHST.png",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAFDY-A900JSGL2",
    "buyLabel": "PChome 24h 購物（室內外機組）",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 LSN50DDHST；室外機 LSU50DHST",
      "適用坪數：8 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：5 kW",
      "暖房能力：5.6 kW",
      "CSPF／能源效率：6.00 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 105 x 深 23.5 x 高 30.7 cm；室外機 寬 97.4 x 深 38.6 x 高 65 cm",
      "重量：室內機 12.8 kg；室外機 40 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：內建 Wi-Fi，可用 LG ThinQ 遠端控制、AI 氣流與管理用電",
      "安裝／配管：液管 2 分／氣管 4 分，含五米銅管基本安裝及舊機回收，偏遠配送另計。超長配管、鑽孔、室外機架、排水器與特殊搬運施工須另詢價。"
    ],
    "description": "想用手機看冷氣用電量，可透過 LG ThinQ 管理這組 5 kW 變頻冷暖機。內建 Wi-Fi 和 AI 氣流功能，適合 8 坪內常開空調的房間。",
    "descriptionSources": ["https://www.3uo.tw/ecommerce/LSN50DDHST/", "https://24h.pchome.com.tw/prod/DPAFDY-A900JSGL2"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.00、能源效率第 1 級",
      "尺寸：室內機 寬 105 x 深 23.5 x 高 30.7 cm；室外機 寬 97.4 x 深 38.6 x 高 65 cm；重量：室內機 12.8 kg；室外機 40 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大臥室或中型客餐廳，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 47430,
      "currency": "TWD",
      "converted": 47430,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFDY-A900JSGL2",
      "sourceTitle": "Lowcast 比價趨勢｜PChome LG LSN50DDHST / LSU50DHST 極淨 2.0 冷暖機組",
      "evidenceSnippet": "PChome DPAFDY-A900JSGL2 的 LG LSN50DDHST / LSU50DHST 極淨 2.0 冷暖機組，Lowcast 共記錄 95 天，2026-12-25 的公開價為期間最低 NT$47,430。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限完整機組含五米銅管基本安裝及舊機回收，偏遠地區另計。momo 白金級安裝組有較低紀錄，原頁回應 403，未確認內容與供貨。僅採追蹤期間公開價，未扣個人券、點數及刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG LSN50DDHST / LSU50DHST\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20LSN50DDHST%20%2F%20LSU50DHST%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG LSN50DDHST / LSU50DHST\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20LSN50DDHST%20%2F%20LSU50DHST%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG LSN50DDHST / LSU50DHST\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20LSN50DDHST%20%2F%20LSU50DHST%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG LSN50DDHST / LSU50DHST\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20LSN50DDHST%20%2F%20LSU50DHST%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG LSN50DDHST / LSU50DHST\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20LSN50DDHST%20%2F%20LSU50DHST%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 89,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "LG 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書與活動條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "8坪內",
      "large",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-lg-lsn72ddhst-lsu72dhst",
    "category": "aircon",
    "rank": 24,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "living_dining",
    "roomSizeUpperPing": 12,
    "brand": "LG",
    "model": "LSN72DDHST / LSU72DHST",
    "modelPair": {
      "indoor": "LSN72DDHST",
      "outdoor": "LSU72DHST"
    },
    "name": "LG LSN72DDHST / LSU72DHST 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 67900,
      "converted": 67900,
      "confidence": "玉明電器 exact-pair 完整室內外機新品公開價 2026-08-14 可公開重現現價；型號與室內外機完整組合已核對",
      "basis": "retailer_current",
      "scope": "complete_system"
    },
    "installation": {
      "status": "included_basic",
      "note": "玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    },
    "image": "https://www.3uo.tw/wp-content/uploads/LSN72DDHST-LSU72DHST.png",
    "buyUrl": "https://www.3uo.tw/ecommerce/LSN72DDHST/",
    "buyLabel": "玉明電器 exact-pair 完整室內外機新品公開價",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 LSN72DDHST；室外機 LSU72DHST",
      "適用坪數：12 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：7.2 kW",
      "暖房能力：7 kW",
      "CSPF／能源效率：5.61 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 105 x 深 23.5 x 高 30.7 cm；室外機 寬 105.6 x 深 39 x 高 83.6 cm",
      "重量：室內機 13 kg；室外機 56 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：內建 Wi-Fi，可用 LG ThinQ 遠端控制、AI 氣流與管理用電",
      "安裝／配管：液管 2 分／氣管 4 分；玉明公開完整組價含室內外機安裝與銅管、控制線 5 公尺內；鑽孔、室外機架、遮雨棚、排水器、超長配管、樓層與危險施工另計，且僅承作公告服務區。"
    ],
    "description": "一家人回家時間不固定，可用手機遠端替客廳先開冷氣。這組內建 Wi-Fi，冷房 7.2 kW、暖房 7 kW，適合 12 坪內的起居空間。",
    "descriptionSources": ["https://www.3uo.tw/ecommerce/LSN72DDHST/"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.61、能源效率第 1 級",
      "尺寸：室內機 寬 105 x 深 23.5 x 高 30.7 cm；室外機 寬 105.6 x 深 39 x 高 83.6 cm；重量：室內機 13 kg；室外機 56 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大客廳、開放式客餐廳或高熱負載空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 59750,
      "currency": "TWD",
      "converted": 59750,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFDY-A900JSGLE",
      "sourceTitle": "Lowcast 比價趨勢｜PChome LG LSN72DDHST / LSU72DHST 極淨 2.0 冷暖分離式冷氣",
      "evidenceSnippet": "PChome DPAFDY-A900JSGLE 的 LG LSN72DDHST / LSU72DHST 極淨 2.0 冷暖分離式冷氣，Lowcast 共記錄 94 天，2026-12-24 的價格為期間最低 NT$59,750。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "同一組室內機和室外機，原頁列五米銅管基本安裝與舊機回收，偏遠地區另計。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG LSN72DDHST / LSU72DHST\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20LSN72DDHST%20%2F%20LSU72DHST%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG LSN72DDHST / LSU72DHST\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20LSN72DDHST%20%2F%20LSU72DHST%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG LSN72DDHST / LSU72DHST\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20LSN72DDHST%20%2F%20LSU72DHST%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG LSN72DDHST / LSU72DHST\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20LSN72DDHST%20%2F%20LSU72DHST%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG LSN72DDHST / LSU72DHST\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20LSN72DDHST%20%2F%20LSU72DHST%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 89,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "LG 台灣公司貨；全機保固 7 年、主機板 7 年、壓縮機 10 年，依保證書與活動條件",
    "tags": [
      "一對一分離式變頻冷暖",
      "12坪內",
      "living_dining",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-general-ascg022kmtc-aocg022kmtc",
    "category": "aircon",
    "rank": 25,
    "budget": "value",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "small",
    "roomSizeUpperPing": 4,
    "brand": "GENERAL",
    "model": "ASCG022KMTC / AOCG022KMTC",
    "modelPair": {
      "indoor": "ASCG022KMTC",
      "outdoor": "AOCG022KMTC"
    },
    "name": "GENERAL ASCG022KMTC / AOCG022KMTC 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 24500,
      "converted": 24500,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-12-25 雅光電器 ASCG022KMTC / AOCG022KMTC 室內外機完整組 NT$24,500，安裝費是否包含請向通路確認。先前 NT$18,618 歷史紀錄不含安裝。"
    },
    "installation": {
      "status": "not_stated",
      "note": "雅光電器商品主頁未明列是否含基本安裝。配管、鑽孔、架台、配電、回收及危險施工可能另計，下單前請確認配送範圍與施工報價。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAF24A900IR3AW/000001_1746523973.jpg",
    "buyUrl": "https://www.yk01.com.tw/products/ascg022kmtc-aocg022kmtc",
    "buyLabel": "雅光電器",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 ASCG022KMTC；室外機 AOCG022KMTC",
      "適用坪數：4 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：2.2 kW",
      "暖房能力：2.7 kW",
      "CSPF／能源效率：6.23 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 83.4 x 深 22.2 x 高 27 cm；室外機 寬 66.3 x 深 29 x 高 54.1 cm",
      "重量：室內機 10 kg；室外機 23 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：室內機冷房高 38／靜 20 dB(A)；室外機冷房 45 dB(A)",
      "智慧功能：家用 App 控制器為選購品",
      "安裝／配管：液管 φ6.35 mm／氣管 φ9.52 mm；最大配管 20 m；雅光電器商品主頁未明列是否含基本安裝。配管、鑽孔、架台、配電、回收及危險施工可能另計，下單前請確認配送範圍與施工報價。"
    ],
    "description": "小臥室若連室外機位置也有限，可先看這組寬 66.3 公分的室外機。冷房能力 2.2 kW，冬天還有 2.7 kW 暖房可用。",
    "descriptionSources": ["https://www.fujitsu-general.com/tw/products/split/wall/ascg022kmtc.html", "https://www.yk01.com.tw/products/ascg022kmtc-aocg022kmtc"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.23、能源效率第 1 級",
      "尺寸：室內機 寬 83.4 x 深 22.2 x 高 27 cm；室外機 寬 66.3 x 深 29 x 高 54.1 cm；重量：室內機 10 kg；室外機 23 kg"
    ],
    "cons": [
      "基本安裝是否包含待確認，配管與特殊施工可能另收費",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "官方無響室噪音值與實際環境仍會不同"
    ],
    "bestFor": "小房間或書房，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "小空間冷暖機組，購前請先由合格空調技師依熱負載場勘並確認含安裝的完整費用。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 18618,
      "currency": "TWD",
      "converted": 18618,
      "sourceUrl": "https://bibiprice.com.tw/compare/8217276",
      "sourceTitle": "比比價｜富士通 ASCG022KMTC / AOCG022KMTC 冷暖一對一機組",
      "evidenceSnippet": "Yahoo 分站價格歷史列 2026-09-18 低點 NT$18,618。2026-12-18 Yahoo 自營 12109461 同型號室內外機組公開價亦為 NT$18,618，未含安裝。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-18",
      "note": "僅計室內機與室外機完整機組，不含安裝、配管及特殊施工費用。未折抵點數、信用卡或個人優惠。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"GENERAL ASCG022KMTC / AOCG022KMTC\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GENERAL%20ASCG022KMTC%20%2F%20AOCG022KMTC%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GENERAL ASCG022KMTC / AOCG022KMTC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GENERAL%20ASCG022KMTC%20%2F%20AOCG022KMTC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GENERAL ASCG022KMTC / AOCG022KMTC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GENERAL%20ASCG022KMTC%20%2F%20AOCG022KMTC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GENERAL ASCG022KMTC / AOCG022KMTC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GENERAL%20ASCG022KMTC%20%2F%20AOCG022KMTC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GENERAL ASCG022KMTC / AOCG022KMTC\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GENERAL%20ASCG022KMTC%20%2F%20AOCG022KMTC%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 88,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "雅光電器台灣通路，購前請向通路與原廠確認本組適用的保固年限與登錄條件。",
    "tags": [
      "一對一分離式變頻冷暖",
      "4坪內",
      "small",
      "R32",
      "一級能效",
      "安裝範圍未明",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-general-ascg050kmtc-aocg050kmtc",
    "category": "aircon",
    "rank": 26,
    "budget": "mid",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "large",
    "roomSizeUpperPing": 8,
    "brand": "GENERAL",
    "model": "ASCG050KMTC / AOCG050KMTC",
    "modelPair": {
      "indoor": "ASCG050KMTC",
      "outdoor": "AOCG050KMTC"
    },
    "name": "GENERAL ASCG050KMTC / AOCG050KMTC 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 32651,
      "converted": 32651,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-12-25 PChome 24h 購物 NT$32,651。室內外機完整一對一冷暖組合，含標準安裝，單件 92 折至 2027-01-04。未另扣個人券、點數或信用卡回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "PChome 標準安裝與舊機回收已包含。延長銅管、鑽孔、室外機架、配電、樓層搬運與特殊施工可能加價，偏遠地區及外島不送。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAF24A900IR3M5/000001_1746525491.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAFDI-A900KQ1B7",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 ASCG050KMTC；室外機 AOCG050KMTC",
      "適用坪數：8 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：5 kW",
      "暖房能力：5.2 kW",
      "CSPF／能源效率：5.66 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 83.4 x 深 23.9 x 高 27 cm；室外機 寬 79.9 x 深 29 x 高 63.2 cm",
      "重量：室內機 11 kg；室外機 38 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：室內機冷房高 50／靜 34 dB(A)；室外機冷房 53 dB(A)",
      "智慧功能：家用 App 控制器為選購品",
      "安裝／配管：液管 φ6.35 mm／氣管 φ12.7 mm；最大配管 30 m；PChome 標準安裝與舊機回收已包含。延長銅管、鑽孔、室外機架、配電、樓層搬運與特殊施工可能加價，偏遠地區及外島不送。"
    ],
    "description": "想替 8 坪內的套房裝冷暖氣，牆面又被衣櫃占去大半，這台 5 kW 冷房機種的室內機寬 83.4 公分、高 27 公分，也能選購手機控制器。",
    "descriptionSources": ["https://www.fujitsu-general.com/tw/products/split/wall/ascg050kmtc.html", "https://24h.pchome.com.tw/prod/DPAFDI-A900KQ1B7"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.66、能源效率第 1 級",
      "尺寸：室內機 寬 83.4 x 深 23.9 x 高 27 cm；室外機 寬 79.9 x 深 29 x 高 63.2 cm；重量：室內機 11 kg；室外機 38 kg"
    ],
    "cons": [
      "通路標題寫 8 坪，規格欄寫 7 坪內，應依現場熱負載選機",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "官方無響室噪音值與實際環境仍會不同"
    ],
    "bestFor": "大臥室或中型客餐廳，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 32651,
      "currency": "TWD",
      "converted": 32651,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAFDI-A900KQ1B7",
      "sourceTitle": "Lowcast 比價趨勢｜PChome GENERAL ASCG050KMTC / AOCG050KMTC",
      "evidenceSnippet": "PChome 商品 DPAFDI-A900KQ1B7（GENERAL ASCG050KMTC / AOCG050KMTC），Lowcast 的 13 天價格紀錄於 2026-12-27 出現期間最低 NT$32,651。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限完整室內外機冷暖組含標準安裝，超長配管及特殊施工另計。當日 PChome API 庫存 1 件，原價 NT$35,491 的單件 92 折。未扣個人折價券、點數或刷卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"GENERAL ASCG050KMTC / AOCG050KMTC\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GENERAL%20ASCG050KMTC%20%2F%20AOCG050KMTC%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GENERAL ASCG050KMTC / AOCG050KMTC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GENERAL%20ASCG050KMTC%20%2F%20AOCG050KMTC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GENERAL ASCG050KMTC / AOCG050KMTC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GENERAL%20ASCG050KMTC%20%2F%20AOCG050KMTC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GENERAL ASCG050KMTC / AOCG050KMTC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GENERAL%20ASCG050KMTC%20%2F%20AOCG050KMTC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GENERAL ASCG050KMTC / AOCG050KMTC\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GENERAL%20ASCG050KMTC%20%2F%20AOCG050KMTC%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 88,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "GENERAL 台灣一對一冷暖組，PChome 此刊登列原廠保固 1 年，延長保固及各零件年限依保證書。",
    "tags": [
      "一對一分離式變頻冷暖",
      "8坪內",
      "large",
      "R32",
      "一級能效",
      "安裝另估",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-general-ascg063kmtc-aocg063kmtc",
    "category": "aircon",
    "rank": 27,
    "budget": "premium",
    "channel": "tw",
    "type": "heat_cool",
    "capacityBand": "living_dining",
    "roomSizeUpperPing": 11,
    "brand": "GENERAL",
    "model": "ASCG063KMTC / AOCG063KMTC",
    "modelPair": {
      "indoor": "ASCG063KMTC",
      "outdoor": "AOCG063KMTC"
    },
    "name": "GENERAL ASCG063KMTC / AOCG063KMTC 一對一分離式變頻冷暖",
    "price": {
      "currency": "TWD",
      "amount": 39456,
      "converted": 39456,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "PChome 室內機 ASCG063KMTC 與室外機 AOCG063KMTC 一組 NT$39,456，含標準安裝。單件 92 折至 2027-01-04 23:59（台灣時間），未扣點數或信用卡回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "完整室內外機組含標準安裝，超出基本範圍的銅管、鑽孔、室外機架、配電及危險施工須另行估價。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAF24A900IR3NA/000001_1746525613.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAFDI-A900KQ1BV",
    "buyLabel": "PChome（含標準安裝）",
    "specs": [
      "型式：一對一分離式變頻冷暖",
      "組合型號：室內機 ASCG063KMTC；室外機 AOCG063KMTC",
      "適用坪數：11 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：6 kW",
      "暖房能力：7.2 kW",
      "CSPF／能源效率：5.60 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 83.4 x 深 23.9 x 高 27 cm；室外機 寬 79.9 x 深 29 x 高 63.2 cm",
      "重量：室內機 11 kg；室外機 38 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：室內機冷房高 50／靜 34 dB(A)；室外機冷房 55 dB(A)",
      "智慧功能：家用 App 控制器為選購品",
      "安裝／配管：液管 φ6.35 mm／氣管 φ12.7 mm；最大配管 30 m；完整室內外機組含標準安裝，超出基本範圍的銅管、鑽孔、室外機架、配電及危險施工須另行估價。"
    ],
    "description": "這組冷暖氣提供 6 kW 冷房和 7.2 kW 暖房，室內機寬度只有 83.4 公分。適合想在落地窗和櫃子之間找位置裝冷氣的客廳。",
    "descriptionSources": ["https://www.fujitsu-general.com/tw/products/split/wall/ascg063kmtc.html", "https://24h.pchome.com.tw/prod/DPAFDI-A900KQ1BV"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.60、能源效率第 1 級",
      "尺寸：室內機 寬 83.4 x 深 23.9 x 高 27 cm；室外機 寬 79.9 x 深 29 x 高 63.2 cm；重量：室內機 11 kg；室外機 38 kg"
    ],
    "cons": [
      "超出標準安裝的項目另計",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "官方無響室噪音值與實際環境仍會不同"
    ],
    "bestFor": "大客廳、開放式客餐廳或高熱負載空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷暖推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 39456,
      "currency": "TWD",
      "converted": 39456,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPAFDI-A900KQ1BV",
      "sourceTitle": "GENERAL ASCG063KMTC / AOCG063KMTC 原商品頁",
      "evidenceSnippet": "2026-12-19 原商品主標題：變頻冷暖分離式冷氣10坪【ASCG063KMTC-AOCG063KMTC】；新刊登 DPAFDI-A900KQ1BV 的機組、庫存、單件促銷與加入購物車按鈕均已核對。PChome 室內機 ASCG063KMTC 與室外機 AOCG063KMTC 一組 NT$39,456，含標準安裝。單件 92 折至 2027-01-04 23:59（台灣時間），未扣點數或信用卡回饋。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"GENERAL ASCG063KMTC / AOCG063KMTC\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GENERAL%20ASCG063KMTC%20%2F%20AOCG063KMTC%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GENERAL ASCG063KMTC / AOCG063KMTC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GENERAL%20ASCG063KMTC%20%2F%20AOCG063KMTC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GENERAL ASCG063KMTC / AOCG063KMTC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GENERAL%20ASCG063KMTC%20%2F%20AOCG063KMTC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GENERAL ASCG063KMTC / AOCG063KMTC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GENERAL%20ASCG063KMTC%20%2F%20AOCG063KMTC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GENERAL ASCG063KMTC / AOCG063KMTC\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GENERAL%20ASCG063KMTC%20%2F%20AOCG063KMTC%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 88,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "PChome 標示原廠保固 1 年，實際期限與適用範圍依台灣原廠保證書。",
    "tags": [
      "一對一分離式變頻冷暖",
      "11坪內",
      "living_dining",
      "R32",
      "一級能效",
      "含基本安裝",
      "日系品牌"
    ]
  },
  {
    "id": "aircon-teco-ms22ic-hs8-ma22ic-hs8",
    "category": "aircon",
    "rank": 28,
    "budget": "value",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "small",
    "roomSizeUpperPing": 4,
    "brand": "TECO",
    "model": "MS22IC-HS8 / MA22IC-HS8",
    "modelPair": {
      "indoor": "MS22IC-HS8",
      "outdoor": "MA22IC-HS8"
    },
    "name": "TECO MS22IC-HS8 / MA22IC-HS8 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 23900,
      "converted": 23900,
      "confidence": "TECO 東元台灣官方 exact-pair 產品頁 2026-08-14 官方建議售價；非通路現價或歷史最低價",
      "basis": "official_suggested",
      "scope": "complete_system",
      "note": "2026-11-04 原來源本輪顯示無庫存／售完，尚未確認其他可信通路可購現價；金額保留為先前參考價，通路缺貨不等同原廠停產。"
    },
    "installation": {
      "status": "not_stated",
      "note": "東元官方頁為完整室內外機建議售價，未明列基本安裝範圍；配管、鑽孔、室外機架、樓層與配電須另行確認。"
    },
    "image": "https://www.tecohome.com.tw/upload/products/01_air_con/HS8%E5%8E%BB%E8%83%8C.png",
    "buyUrl": "https://www.tecohome.com.tw/tw/Products/Items/907",
    "buyLabel": "TECO 東元台灣官方 exact-pair 產品頁（原通路缺貨，查看供貨）",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 MS22IC-HS8；室外機 MA22IC-HS8",
      "適用坪數：4 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：2.4 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：6.69 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 76.8 x 深 20.1 x 高 29.9 cm；室外機 寬 78.5 x 深 30 x 高 55.5 cm",
      "重量：室內機 7.5 kg；室外機 26 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：內建 Wi-Fi、微風感與 3D 氣流",
      "安裝／配管：液管 2 分／氣管 3 分；東元官方頁為完整室內外機建議售價，未明列基本安裝範圍；配管、鑽孔、室外機架、樓層與配電須另行確認。"
    ],
    "description": "小臥室怕冷氣直吹床頭，可以試試微風感模式。這台 2.4 kW 單冷變頻機適合 4 坪內空間，室內機寬 76.8 公分，也內建 Wi-Fi。",
    "descriptionSources": ["https://www.tecohome.com.tw/upload/2025%E5%9E%8B%E9%8C%84N/2025%E5%B9%B4%20%E6%9D%B1%E5%85%83%E5%AE%B6%E9%9B%BB-%E5%86%B7%E6%B0%A3%E5%9E%8B%E9%8C%84.pdf", "https://www.tecohome.com.tw/tw/Products/Items/907"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.69、能源效率第 1 級",
      "尺寸：室內機 寬 76.8 x 深 20.1 x 高 29.9 cm；室外機 寬 78.5 x 深 30 x 高 55.5 cm；重量：室內機 7.5 kg；室外機 26 kg"
    ],
    "cons": [
      "公開價未包含基本安裝",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "小房間或書房，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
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
      "note": "已查核 BigGo 與 FindPrice 的 exact indoor／outdoor model pair 價格結果；未取得可公開重現且符合新品、完整室內外機組、非會員個人化優惠的歷史最低價。現價與官方建議售價均未冒充史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TECO MS22IC-HS8 / MA22IC-HS8\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TECO%20MS22IC-HS8%20%2F%20MA22IC-HS8%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TECO MS22IC-HS8 / MA22IC-HS8\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TECO%20MS22IC-HS8%20%2F%20MA22IC-HS8%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TECO MS22IC-HS8 / MA22IC-HS8\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TECO%20MS22IC-HS8%20%2F%20MA22IC-HS8%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TECO MS22IC-HS8 / MA22IC-HS8\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TECO%20MS22IC-HS8%20%2F%20MA22IC-HS8%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TECO MS22IC-HS8 / MA22IC-HS8\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TECO%20MS22IC-HS8%20%2F%20MA22IC-HS8%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 87,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "TECO 台灣公司貨；全機保固 7 年，登錄、施工與零件範圍依原廠保證書",
    "tags": [
      "一對一分離式變頻冷專",
      "4坪內",
      "small",
      "R32",
      "一級能效",
      "安裝範圍未明"
    ]
  },
  {
    "id": "aircon-teco-ms63ic-hs8-ma63ic-hs8",
    "category": "aircon",
    "rank": 29,
    "budget": "mid",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "living_dining",
    "roomSizeUpperPing": 11,
    "brand": "TECO",
    "model": "MS63IC-HS8 / MA63IC-HS8",
    "modelPair": {
      "indoor": "MS63IC-HS8",
      "outdoor": "MA63IC-HS8"
    },
    "name": "TECO MS63IC-HS8 / MA63IC-HS8 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 47490,
      "converted": 47490,
      "confidence": "2026-12-01 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-12-01 Yahoo購物中心同MS63IC-HS8 / MA63IC-HS8公開價NT$47,490，未另扣個人券、點數與信用卡回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "Yahoo 自營完整室內外機組含標準安裝及舊機回收；超額配管、鑽孔、室外機架、樓層、配電與危險施工另計。偏遠與外島不配送。"
    },
    "image": "https://www.tecohome.com.tw/upload/products/01_air_con/HS8%E5%8E%BB%E8%83%8C.png",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12339265",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 MS63IC-HS8；室外機 MA63IC-HS8",
      "適用坪數：11 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：6.3 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：6.02 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 114 x 深 22.9 x 高 33.4 cm；室外機 寬 90 x 深 35 x 高 70 cm",
      "重量：室內機 14 kg；室外機 43 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：內建 Wi-Fi、微風感與 3D 氣流",
      "安裝／配管：液管 2 分／氣管 5 分；PChome 公開完整組價標示含運、基本安裝與舊機回收；超額配管、鑽孔、室外機架、樓層、配電與危險施工另計。"
    ],
    "description": "客餐廳若沙發和餐桌分在兩側，可以用 3D 氣流調整送風。這組 6.3 kW 單冷變頻冷氣有微風感模式，並支援 Wi-Fi 連線。",
    "descriptionSources": ["https://www.tecohome.com.tw/upload/2025%E5%9E%8B%E9%8C%84N/2025%E5%B9%B4%20%E6%9D%B1%E5%85%83%E5%AE%B6%E9%9B%BB-%E5%86%B7%E6%B0%A3%E5%9E%8B%E9%8C%84.pdf", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12339265"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 6.02、能源效率第 1 級",
      "尺寸：室內機 寬 114 x 深 22.9 x 高 33.4 cm；室外機 寬 90 x 深 35 x 高 70 cm；重量：室內機 14 kg；室外機 43 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大客廳、開放式客餐廳或高熱負載空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 45900,
      "currency": "TWD",
      "converted": 45900,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12339265",
      "sourceTitle": "Yahoo 購物中心｜TECO MS63IC-HS8 / MA63IC-HS8 含標準安裝的室內外機組",
      "evidenceSnippet": "2026-11-29、2026-11-30 在 Yahoo 自營賣場 12339265、商品 41280159 查得 TECO MS63IC-HS8 / MA63IC-HS8（含標準安裝的室內外機組）的單件公開價為 NT$45,900，當時可加入購物車。",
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
          "query": "site:reddit.com \"TECO MS63IC-HS8 / MA63IC-HS8\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TECO%20MS63IC-HS8%20%2F%20MA63IC-HS8%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TECO MS63IC-HS8 / MA63IC-HS8\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TECO%20MS63IC-HS8%20%2F%20MA63IC-HS8%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TECO MS63IC-HS8 / MA63IC-HS8\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TECO%20MS63IC-HS8%20%2F%20MA63IC-HS8%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TECO MS63IC-HS8 / MA63IC-HS8\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TECO%20MS63IC-HS8%20%2F%20MA63IC-HS8%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TECO MS63IC-HS8 / MA63IC-HS8\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TECO%20MS63IC-HS8%20%2F%20MA63IC-HS8%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 87,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "TECO 台灣公司貨；全機保固 7 年，登錄、施工與零件範圍依原廠保證書",
    "tags": [
      "一對一分離式變頻冷專",
      "11坪內",
      "living_dining",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  },
  {
    "id": "aircon-teco-ms80ic-hs8-ma80ic-hs8",
    "category": "aircon",
    "rank": 30,
    "budget": "premium",
    "channel": "tw",
    "type": "cooling_only",
    "capacityBand": "living_dining",
    "roomSizeUpperPing": 14,
    "brand": "TECO",
    "model": "MS80IC-HS8 / MA80IC-HS8",
    "modelPair": {
      "indoor": "MS80IC-HS8",
      "outdoor": "MA80IC-HS8"
    },
    "name": "TECO MS80IC-HS8 / MA80IC-HS8 一對一分離式變頻冷專",
    "price": {
      "currency": "TWD",
      "amount": 54490,
      "converted": 54490,
      "confidence": "2026-12-01 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "scope": "complete_system",
      "note": "2026-12-01 Yahoo購物中心同MS80IC-HS8 / MA80IC-HS8公開價NT$54,490，未另扣個人券、點數與信用卡回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "Yahoo 自營完整室內外機組含標準安裝及舊機回收；超額配管、鑽孔、室外機架、樓層、配電與危險施工另計。偏遠與外島不配送。"
    },
    "image": "https://www.tecohome.com.tw/upload/products/01_air_con/HS8%E5%8E%BB%E8%83%8C.png",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12339269",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "型式：一對一分離式變頻冷專",
      "組合型號：室內機 MS80IC-HS8；室外機 MA80IC-HS8",
      "適用坪數：14 坪內（官方／品牌 exact-model 規格建議上限；西曬、頂樓與挑高須重新估算）",
      "冷房能力：8 kW",
      "暖房能力：無暖房",
      "CSPF／能源效率：5.80 kWh/kWh",
      "能源效率等級：第 1 級",
      "尺寸：室內機 寬 114 x 深 22.9 x 高 33.4 cm；室外機 寬 90 x 深 35 x 高 70 cm",
      "重量：室內機 14 kg；室外機 43 kg",
      "電壓／頻率：單相 220V／60Hz（台灣住宅規格；須配置合規專用迴路與接地）",
      "冷媒：R32",
      "運轉音：查不到（公開 exact-model 規格未列完整室內／室外 dB）",
      "智慧功能：內建 Wi-Fi、微風感與 3D 氣流",
      "安裝／配管：液管 2 分／氣管 5 分；PChome 公開完整組價標示含運、基本安裝與舊機回收；超額配管、鑽孔、室外機架、樓層、配電與危險施工另計。"
    ],
    "description": "大客廳要找一級能效的單冷變頻冷氣，這組有 8 kW 冷房能力和 3D 氣流。若連通開放式廚房，還要把煮飯的熱氣算進去。",
    "descriptionSources": ["https://www.tecohome.com.tw/upload/2025%E5%9E%8B%E9%8C%84N/2025%E5%B9%B4%20%E6%9D%B1%E5%85%83%E5%AE%B6%E9%9B%BB-%E5%86%B7%E6%B0%A3%E5%9E%8B%E9%8C%84.pdf", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12339269"],
    "pros": [
      "exact indoor／outdoor model pair 與完整組價可公開核對",
      "CSPF 5.80、能源效率第 1 級",
      "尺寸：室內機 寬 114 x 深 22.9 x 高 33.4 cm；室外機 寬 90 x 深 35 x 高 70 cm；重量：室內機 14 kg；室外機 43 kg"
    ],
    "cons": [
      "基本安裝仍有配管長度與施工區域限制",
      "西曬、頂樓、挑高或開放空間不可只按坪數上限選機",
      "公開 exact-model 規格未列完整室內外機運轉音"
    ],
    "bestFor": "大客廳、開放式客餐廳或高熱負載空間，且能先確認 220V 專用迴路、排水、室外機位置與配管路徑的台灣住宅",
    "recommendation": "冷專推薦：完整組價與安裝邊界清楚；實際能力仍應由合格空調技師依熱負載場勘。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 52900,
      "currency": "TWD",
      "converted": 52900,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12339269",
      "sourceTitle": "Yahoo 購物中心｜TECO MS80IC-HS8 / MA80IC-HS8",
      "evidenceSnippet": "2026-11-30 查核 Yahoo 購物中心 商品 12339269（TECO MS80IC-HS8 / MA80IC-HS8），同款新品公開單件價 NT$52,900，當時可下單。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限東元 13 坪冷專室內外機組，含標準安裝，額外施工另計。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TECO MS80IC-HS8 / MA80IC-HS8\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TECO%20MS80IC-HS8%20%2F%20MA80IC-HS8%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TECO MS80IC-HS8 / MA80IC-HS8\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TECO%20MS80IC-HS8%20%2F%20MA80IC-HS8%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TECO MS80IC-HS8 / MA80IC-HS8\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TECO%20MS80IC-HS8%20%2F%20MA80IC-HS8%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TECO MS80IC-HS8 / MA80IC-HS8\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TECO%20MS80IC-HS8%20%2F%20MA80IC-HS8%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TECO MS80IC-HS8 / MA80IC-HS8\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TECO%20MS80IC-HS8%20%2F%20MA80IC-HS8%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 87,
    "voltage": "單相 220V／60Hz 台灣住宅規格；安裝前須確認專用迴路、線徑、接地與無熔絲開關",
    "warranty": "TECO 台灣公司貨；全機保固 7 年，登錄、施工與零件範圍依原廠保證書",
    "tags": [
      "一對一分離式變頻冷專",
      "14坪內",
      "living_dining",
      "R32",
      "一級能效",
      "含基本安裝"
    ]
  }
]);
})();
