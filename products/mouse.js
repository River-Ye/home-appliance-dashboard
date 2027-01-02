(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("mouse", [
  {
    "category": "mouse",
    "type": "standard",
    "budget": "premium",
    "channel": "tw",
    "installation": {
      "status": "not_stated",
      "note": "自行連接接收器、配對與軟體設定；不含到府安裝，另購無線充電設備不計入本體價格。"
    },
    "id": "mouse-logitech-g502-x-lightspeed",
    "brand": "Logitech",
    "model": "G502 X LIGHTSPEED",
    "name": "G502 X LIGHTSPEED 白色 910-006226 無線電競滑鼠",
    "rank": 28,
    "score": 84,
    "price": {
      "currency": "TWD",
      "amount": 2990,
      "converted": 2990,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 910-006226 單件 NT$2,990，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/g502-x-lightspeed-766213.jpg?v=1770259311",
    "buyUrl": "https://store.logitech.tw/products/g502xlightspeed?variant=40325534384151",
    "buyLabel": "羅技台灣旗艦店（910-006226）",
    "specs": [
      "類型：一般平置多鍵電競滑鼠，白色910-006226；不是有線G502 X或RGB G502 X PLUS",
      "握型／慣用手：右手輪廓與拇指支撐，較大的本體建議先試握；可翻轉或移除DPI切換鍵",
      "連線：LIGHTSPEED無線USB-A接收器、USB-C充電；無Bluetooth",
      "感測器／解析度：HERO 25K，100–25,600 DPI；>400 IPS、>40G為官方G240測試条件",
      "回報率：所查當前官方完整規格未列數值Hz；不以『快68%』文案推定回報率或實際延遲",
      "按鍵／滾輪：13個可自訂控制輸入，LIGHTFORCE複合微動；可切換分段／超高速捲動及傾斜輸入",
      "供電／續航：內建充電電池／USB-C，持續動作最長140小時依使用而變；POWERPLAY另購，額定V/A查不到",
      "系統／軟體：Windows10或更新、macOS10.14或更新；G HUB設定進階功能與最多5組內建設定檔（預設2組）",
      "尺寸：高 41.1 x 寬 79.2 x 長 131.4 mm",
      "重量：約 102 g",
      "隨附配件：DPI切換鍵蓋、USB-C充電線、LIGHTSPEED USB-A接收器、USB延長線、使用者文件"
    ],
    "description": "遊戲裡要切換武器，工作時又常翻長文件，這款白色無線滑鼠提供 13 個可自訂控制和雙模式滾輪。右手拇指旁的 DPI 切換鍵可翻轉或拆下。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/g502-x-wireless-lightforce.910-006226", "https://store.logitech.tw/products/g502xlightspeed?variant=40325534384151"],
    "pros": [
      "多個可自訂控制輸入",
      "可切換分段／飛梭滾輪",
      "USB-C充電與最長140小時動作續航"
    ],
    "cons": [
      "體積與重量高於60g級競技鼠",
      "沒有Bluetooth多裝置切換",
      "主鍵聲與側鍵位置需試握"
    ],
    "bestFor": "習慣右手掌握、需要多快捷操作及高速捲動的玩家。",
    "recommendation": "以手掌支撐、多键與滾輪為選擇理由；先確認拇指鍵不誤觸，不要與G502 HERO、有線X或X PLUS混比。",
    "voltage": "內建電池，USB-C充電或另購POWERPLAY；來源未列額定電壓電流，不推定V/A。",
    "warranty": "台灣羅技官方2年有限硬體保固；保留購買憑證。",
    "tags": [
      "電競",
      "多鍵",
      "飛梭滾輪",
      "台灣公司貨"
    ],
    "releaseDate": "2022-10-05",
    "historicalLow": {
      "status": "found",
      "amount": 2990,
      "currency": "TWD",
      "converted": 2990,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DSAR5F-A900ITAB9",
      "sourceTitle": "Lowcast｜PChome 羅技 G502 X LIGHTSPEED 白色無線電競滑鼠",
      "evidenceSnippet": "PChome 白色款 DSAR5F-A900ITAB9 於 2026-12-27 至 12-28 從 NT$3,490 降至紀錄最低 NT$2,990。兩天羅技台灣旗艦店的白色 910-006226 單件價均與曲線相同，可加入購物車。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "限台灣白色無線版，不採黑色、有線版、X PLUS、海外版本或回饋折抵。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"G502 X LIGHTSPEED\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22G502%20X%20LIGHTSPEED%22%20problem"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"G502 X LIGHTSPEED\" (問題 OR 故障 OR 連點)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22G502%20X%20LIGHTSPEED%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E9%80%A3%E9%BB%9E)"
        }
      ]
    }
  },
  {
    "category": "mouse",
    "type": "standard",
    "budget": "premium",
    "channel": "tw",
    "installation": {
      "status": "not_stated",
      "note": "自行連接接收器、配對與軟體設定；不含到府安裝，另購無線充電設備不計入本體價格。"
    },
    "id": "mouse-logitech-pro-x-superlight-2",
    "brand": "Logitech",
    "model": "910-006641",
    "name": "PRO X SUPERLIGHT 2 白色 910-006641 無線電競滑鼠",
    "rank": 2,
    "score": 92,
    "price": {
      "currency": "TWD",
      "amount": 3390,
      "converted": 3390,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同910-006641／SKU 910-006641（白）主商品區公開NT$3,390與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/pro-x-superlight-2-463287.jpg?v=1770258821",
    "buyUrl": "https://store.logitech.tw/products/superlight2?variant=40632667013143",
    "buyLabel": "羅技台灣旗艦店（910-006641）",
    "specs": [
      "類型：一般平置輕量競技滑鼠，白色910-006641，普通第二代；非DEX、SE或COMPACT",
      "握型／慣用手：對稱本體搭左側鍵，右手使用側鍵較方便；偏抓握／指握仍須依手掌大小試握",
      "連線：LIGHTSPEED無線接收器／USB-C充電資料線，不具Bluetooth",
      "感測器／解析度：HERO 2，當前官規100–44,000 DPI、最大>888 IPS／>88G；進階功能需G HUB",
      "回報率：最高LIGHTSPEED 8000Hz需配合韌體與G HUB；高回報率需遊戲／主機支援，不等同實際延遲保證",
      "按鍵／滾輪：5鍵、LIGHTFORCE混合光學機械微動、一般捲動；不提供辦公飛梭與多裝置快捷",
      "供電／續航：內建充電電池、USB-C，持續動作最長95小時依使用而變；額定V/A查不到",
      "系統／軟體：當前所查官方規格明示Windows10以上／USB2.0；G HUB進階設定，不從其他款推定完整macOS條件",
      "尺寸：高 40 x 寬 63.5 x 長 125 mm",
      "重量：60 g",
      "隨附配件：LIGHTSPEED接收器、USB-A轉USB-C線、接收器延長轉接器、握把貼布、選用PTFE底蓋與文件"
    ],
    "description": "低靈敏度玩射擊遊戲常得抬鼠回位，這款白色無線滑鼠重 60 公克，對稱外殼配左側鍵。搭配相容韌體及 G HUB，可將無線回報率調到 8000 Hz。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/pro-x2-superlight-wireless-mouse.910-006641", "https://store.logitech.tw/products/superlight2?variant=40632667013143"],
    "pros": [
      "60g本體適合頻繁抬鼠",
      "標準輪廓與五鍵配置清楚",
      "HERO2及USB-C充電"
    ],
    "cons": [
      "只有五鍵且沒有Bluetooth",
      "LIGHTFORCE手感偏硬響，需試按",
      "Reddit有多位斷連案例，仍缺第二原站同症狀達本研究門檻"
    ],
    "bestFor": "以FPS為主、想要60g對稱輪廓且不需辦公多裝置功能的右手玩家。",
    "recommendation": "列為電競推薦；先試握與試按，收到後測試自己的USB環境。已核台灣白色追蹤區間低價2990元可作等待促銷參考，不宣稱全網永久最低。",
    "voltage": "內建電池／USB-C充電；所查官方頁未列額定V/A，不由接頭外型推定。",
    "warranty": "台灣羅技官方2年有限硬體保固；保留購買憑證。",
    "tags": [
      "電競推薦",
      "電競",
      "60g",
      "HERO2",
      "台灣公司貨"
    ],
    "releaseDate": "2023-09-18",
    "historicalLow": {
      "status": "found",
      "amount": 2990,
      "currency": "TWD",
      "converted": 2990,
      "sourceUrl": "https://biggo.com.tw/s/PRO%20X%20SUPERLIGHT%202%20%E7%99%BD",
      "sourceTitle": "BigGo — PRO X SUPERLIGHT 2 白色 Yahoo 90天價格歷史",
      "evidenceSnippet": "Chrome已核白色普通SUPERLIGHT2 Yahoo10743596追蹤：2026-07-30 05:00為2990元，區間低2990高3690；原Yahoo白色新品單品與台灣官方6641映射相符。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-08-31",
      "note": "僅保證本次可追蹤90天區間低價，不是無限期全網最低；不含DEX、SE、2C、顏色以白色為準。現價3690高於已查區間低價，可等同規促銷。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"910-006641\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22910-006641%22%20site%3Areddit.com"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"910-006641\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22910-006641%22%20site%3Amobile01.com"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"910-006641\" site:ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22910-006641%22%20site%3Aptt.cc"
        }
      ]
    }
  },
  {
    "category": "mouse",
    "type": "standard",
    "budget": "premium",
    "channel": "tw",
    "installation": {
      "status": "not_stated",
      "note": "自行連接接收器、配對與軟體設定；不含到府安裝，另購無線充電設備不計入本體價格。"
    },
    "id": "mouse-logitech-pro-x-superlight-2-dex",
    "brand": "Logitech",
    "model": "910-007360",
    "name": "PRO X SUPERLIGHT 2 DEX 黑色 910-007360 無線電競滑鼠",
    "rank": 3,
    "score": 91,
    "price": {
      "currency": "TWD",
      "amount": 3990,
      "converted": 3990,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 910-007360 單件 NT$3,990，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/High_Resolution_JPG-PROXSUPERLIGHT2DEXTOPBlack.jpg?v=1770258964",
    "buyUrl": "https://store.logitech.tw/products/superlight2dex",
    "buyLabel": "羅技台灣旗艦店（910-007360）",
    "specs": [
      "類型：一般平置右手非對稱競技滑鼠，黑色910-007360；DEX與普通SUPERLIGHT2為不同握形版本",
      "握型／慣用手：右手專用非對稱支撐，背部較高；掌握或抓握需依手掌大小試握",
      "連線：LIGHTSPEED無線與USB-A轉USB-C充電／資料線，不具Bluetooth",
      "感測器／解析度：HERO 2，100–44,000 DPI、>888 IPS／>88G依官方G640測試条件；不把官網誤譯公克當加速度單位",
      "回報率：最高無線8000Hz、有線1000Hz，進階功能需G HUB；不採官網8k旁錯誤的時間換算",
      "按鍵／滾輪：5鍵、LIGHTFORCE混合微動，一般捲動；非多快捷辦公鼠",
      "供電／續航：USB-C充電、內建電池，持續動作最長95小時依條件而異；額定V/A查不到",
      "系統／軟體：Windows10以上、macOS12以上及USB2.0，G HUB進階設定與內建記憶體",
      "尺寸：高 43.9 x 寬 67.7 x 長 125.8 mm",
      "重量：60 g",
      "隨附配件：LIGHTSPEED接收器、USB-A轉USB-C充電資料線、接收器延長轉接器、PTFE腳墊POWERPLAY底蓋、握把貼布、清潔布、文件"
    ],
    "description": "想要 60 公克的輕量無線滑鼠，又偏好掌心貼著鼠背，黑色 DEX 採右手非對稱高背。搭配 HERO 2 感應器，無線回報率最高 8000 Hz。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/pro-x-superlight-2-dex.910-007360", "https://store.logitech.tw/products/superlight2dex"],
    "pros": [
      "60g右手支撐輪廓",
      "無線8k與有線1k條件明確",
      "官方明示Windows與macOS相容"
    ],
    "cons": [
      "非左右手通用外型",
      "背部高度與側面支撐需試握",
      "少量按鍵機構與追蹤案例需留意，未達跨站同症狀六位"
    ],
    "bestFor": "希望保留輕量競技配置、但普通SUPERLIGHT輪廓支撐不足的右手玩家。",
    "recommendation": "與普通SUPERLIGHT2實際試握後再選；不要把8k視為所有PC遊戲都更順，若有卡頓可依官方軟體降低回報率排查。",
    "voltage": "內建充電電池、USB-C充電資料線；所查官方頁未列額定V/A。",
    "warranty": "台灣羅技官方2年有限硬體保固；保留購買憑證。",
    "tags": [
      "電競",
      "右手支撐",
      "60g",
      "台灣公司貨"
    ],
    "releaseDate": "2024-09-24",
    "historicalLow": {
      "status": "found",
      "amount": 3390,
      "currency": "TWD",
      "converted": 3390,
      "sourceUrl": "https://store.logitech.tw/products/superlight2dex",
      "sourceTitle": "羅技台灣旗艦店｜Logitech 910-007360",
      "evidenceSnippet": "2026-12-07 查核 羅技台灣旗艦店 商品 910-007360（Logitech 910-007360），同款新品公開單件價 NT$3,390，當時可下單。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限黑色 PRO X SUPERLIGHT 2 DEX，排除一般版。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"910-007360\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22910-007360%22"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"910-007360\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22910-007360%22"
        }
      ]
    }
  },
  {
    "category": "mouse",
    "type": "standard",
    "budget": "premium",
    "channel": "tw",
    "installation": {
      "status": "not_stated",
      "note": "自行連接接收器、配對與軟體設定；不含到府安裝，另購無線充電設備不計入本體價格。"
    },
    "id": "mouse-razer-basilisk-v3-pro-35k",
    "brand": "Razer",
    "model": "RZ01-05240100-R3A1",
    "name": "Basilisk V3 Pro 35K 黑色 RZ01-05240100-R3A1 無線電競滑鼠",
    "rank": 6,
    "score": 89,
    "price": {
      "currency": "TWD",
      "amount": 4629,
      "converted": 4629,
      "basis": "retailer_current",
      "confidence": "2026-12-26 Razer 台灣完整料號頁核對選項、單件價格與供貨",
      "note": "2026-12-26 Razer 台灣 Basilisk V3 Pro 35K 黑色款單件特價 NT$4,629，原價 NT$5,690，有配送與加入購物車選項。"
    },
    "image": "https://assets3.razerzone.com/e_Wgt84QExereiAe4BgOEYV8IVs=/1500x1000/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fh8b%2Fhf1%2F9821719822366%2F241001-basilisk-v3-pro-35k-1500x1000-1.jpg",
    "buyUrl": "https://www.razer.com/tw-zh/gaming-mice/razer-basilisk-v3-pro-35k/RZ01-05240100-R3A1",
    "buyLabel": "Razer 台灣官方商城（黑色單品）",
    "specs": [
      "類型：一般平置多鍵右手電競滑鼠，35K黑色RZ01-05240100-R3A1；不是舊30K Pro或Phantom版",
      "握型／慣用手：右手專用人體工學輪廓與拇指支撐，較大的本體應先試握",
      "連線：HyperSpeed 2.4GHz無線／Bluetooth／有線三模式",
      "感測器／解析度：第2代Focus Pro 35K光學、最高35,000 DPI、750 IPS、70G",
      "回報率：標準1000Hz；8000Hz需另購HyperPolling Wireless Dongle或Mouse Dock Pro；不把輪詢率等同端到端延遲",
      "按鍵／滾輪：11個可編程按鍵、第3代光學微動；4向HyperScroll電子切換分段／自由捲動，Synapse可自訂智慧捲動",
      "供電／續航：USB-C充電；1000Hz動作最長140小時、8k最長28小時、Bluetooth最長210小時，條件不同不能混算；額定V/A查不到",
      "系統／軟體：Synapse進階自訂与5個內建設定檔；所查產品頁未列完整OS最低版本，Bluetooth不保證所有系統的按鍵映射功能",
      "尺寸：長 130 x 寬 75.1 x 高 42.5 mm",
      "重量：112 g（不含傳輸器和纜線）",
      "隨附配件：HyperSpeed Wireless Dongle、USB傳輸轉接器、USB-A轉USB-C線、重要產品資訊指南；Mouse Dock Pro與Wireless Charging Puck均另購"
    ],
    "description": "右手拇指有地方靠，還能以四向飛梭滾輪橫移試算表。這款黑色 35K 滑鼠可切換藍牙、2.4 GHz 和有線連接，若要無線 8K，需另購相容接收器。",
    "descriptionSources": ["https://www.razer.com/tw-zh/gaming-mice/razer-basilisk-v3-pro-35k/RZ01-05240100-R3A1"],
    "pros": [
      "三模連線與多鍵自訂",
      "4向智慧切換HyperScroll",
      "35K感測器與可設定RGB"
    ],
    "cons": [
      "112g不走極輕競技路線",
      "8k及無線充電需額外配件費用",
      "官站可還原版本價格較高，購前可核可信通路當期單色供貨"
    ],
    "bestFor": "兼顧遊戲、快捷鍵與長文件捲動，重視右手支撐而非極輕重量的使用者。",
    "recommendation": "先以標準接收器評估需求，再決定是否另購8k或充電座；保留35K版本與配件費用邊界，不拿舊30K Pro價格套用。",
    "voltage": "內建電池、USB-C充電；Dock Pro／充電Puck另購；所查官方頁未列額定V/A，不猜USB供電規格。",
    "warranty": "Razer台灣官方商城購買適用滑鼠2年有限保固，憑訂單向官方申請RMA；送修寄送及相關費用依條款，不宣稱台灣到府或免運維修。",
    "tags": [
      "電競",
      "三模",
      "多鍵",
      "飛梭滾輪",
      "台灣官方商城"
    ],
    "releaseDate": "2024-10-01",
    "historicalLow": {
      "status": "found",
      "amount": 3690,
      "currency": "TWD",
      "converted": 3690,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1234132396&cgp=3840",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Razer Basilisk V3 Pro 35K 黑色 RZ01-05240100-R3A1",
      "evidenceSnippet": "momo 購物網 Razer Basilisk V3 Pro 35K 黑色 RZ01-05240100-R3A1（品號 13354564）。LBJ 價格歷史顯示，2026-12-10 的最低價為 NT$3,690。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "確認 35K Pro 黑色料號，不採 30K、白色及含充電座組合。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"RZ01-05240100-R3A1\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RZ01-05240100-R3A1%22"
        },
        {
          "platform": "Razer Insider",
          "targetHost": "insider.razer.com",
          "query": "site:insider.razer.com \"RZ01-05240100-R3A1\"",
          "queryUrl": "https://www.google.com/search?q=site%3Ainsider.razer.com%20%22RZ01-05240100-R3A1%22"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-g703-hero",
    "category": "mouse",
    "brand": "Logitech",
    "model": "910-005643",
    "name": "G703 HERO 黑色 910-005643 無線電競滑鼠",
    "type": "standard",
    "rank": 22,
    "score": 82,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2490,
      "converted": 2490,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同910-005643／SKU 910-005643（既有單一版本）主商品區公開NT$2,490與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "installation": {
      "status": "not_stated",
      "note": "需接USB接收器或資料線；POWERPLAY另購，不含安裝服務。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/g703-753065.jpg?v=1748793885",
    "buyUrl": "https://store.logitech.tw/products/g703",
    "buyLabel": "羅技台灣旗艦店（910-005643）",
    "specs": [
      "類型：一般平置電競滑鼠，G703 HERO黑色910-005643，非前代3366版",
      "握型／慣用手：右手人體工學外型，橡膠側握；適合掌握仍須依手長試握",
      "連線：LIGHTSPEED無線及USB有線；無藍牙",
      "感測器／解析度：HERO 25K，100–25600 DPI，最高加速度>40 G、最大速度>400 IPS；官方測試用G240鼠墊",
      "回報率：有線USB與LIGHTSPEED無線皆1000 Hz（1 ms）；標示回報間隔不代表端到端實測延遲",
      "按鍵／滾輪：6個可程式化按鈕、機械按鍵張力系統、LIGHTSYNC RGB；滾輪細項未完整標示",
      "供電／續航：內建充電電池、USB充電；關燈最長60小時／持續RGB最長35小時，額定電壓與電流未標示",
      "系統／軟體：Windows 7以上、macOS 10.11以上、ChromeOS及USB埠；G HUB下載需網際網路，進階功能以軟體支援為準；POWERPLAY另購",
      "尺寸：高 43 x 寬 68 x 長 124 mm",
      "重量：95 g（不含選配配重）",
      "隨附配件：滑鼠、LIGHTSPEED接收器、1.8m充電／資料線、接收器延長轉接器、10g配重、說明文件"
    ],
    "description": "習慣右手掌握的玩家可把手掌貼上高背，搭配兩側橡膠握面控制移動。黑色 HERO 款能加裝配重，無線遊玩和插線使用都支援 1000 Hz 回報率。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/g703-hero-wireless-gaming-mouse.910-005643", "https://store.logitech.tw/products/g703"],
    "pros": [
      "右手高背與橡膠側握",
      "1000Hz有線／無線雙用",
      "可搭另購POWERPLAY"
    ],
    "cons": [
      "95g較輕量鼠重",
      "無Bluetooth",
      "RGB開啟會縮短續航"
    ],
    "bestFor": "偏好右手掌握支撐與傳統重量、需有線備援的遊戲使用者。",
    "recommendation": "先試握高背與側握，若追求極輕重量改比較60g級；POWERPLAY成本及橡膠長期磨耗另考慮。",
    "voltage": "內建充電電池、USB充電；關燈最長60小時／持續RGB最長35小時，額定電壓與電流未標示",
    "warranty": "台灣羅技官店公司貨2年有限硬體保固",
    "tags": [
      "電競",
      "右手工學",
      "HERO25K",
      "台灣公司貨"
    ],
    "releaseDate": "2019-06",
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
      "checkedAt": "2026-09-01",
      "note": "兩個完整SKU查詢均無结果，擴充HERO名查詢並人工讀原比價頁。2490僅官方目前售價，不由現價推定史低。美加舊優惠及最初非HERO G703不跨版本採用。 原頁混列2490、2290、2176等當期或舊快取通路價，沒有可重現日期史低；PChome/myfone/三井出站連結讀取失敗，不能採為查核時現價。 原頁2490及漲價500未附可核歷史日期，不逆推1990為史低；1890/1900個人拍賣、腳貼及接收器均排除。 原頁是日本G703h區域版本，不能跨用到台灣910-005643；不拿日幣線圖補台灣SKU史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"910-005643\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22910-005643%22%20site%3Areddit.com"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"910-005643\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22910-005643%22%20site%3Amobile01.com"
        }
      ]
    }
  },
  {
    "id": "mouse-razer-deathadder-v4-pro",
    "category": "mouse",
    "rank": 5,
    "budget": "premium",
    "channel": "tw",
    "brand": "Razer",
    "model": "RZ01-05330100-R3A1",
    "name": "DeathAdder V4 Pro 黑色",
    "type": "standard",
    "score": 92,
    "price": {
      "currency": "TWD",
      "amount": 6290,
      "converted": 6290,
      "basis": "retailer_current",
      "confidence": "2026-12-26 Razer 台灣完整料號頁核對選項、單件價格與供貨",
      "note": "2026-12-26 Razer 台灣 DeathAdder V4 Pro - 黑色 單件 NT$6,290，有配送與加入購物車選項，不另扣會員回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面USB接收器／線材接電腦；不含桌機、作業系統設定或另購配件費用。"
    },
    "image": "https://www.inpad.com.tw/data/goods/gallery/202508/1754894482151200184.jpg",
    "buyUrl": "https://www.razer.com/tw-zh/gaming-mice/razer-deathadder-v4-pro/RZ01-05330100-R3A1",
    "buyLabel": "Razer 台灣官網（黑色）",
    "specs": [
      "類型：一般平置電競滑鼠，DeathAdder V4 Pro 黑色；完整SKU RZ01-05330100-R3A1",
      "握型／慣用手：右手人體工學",
      "連線：HyperSpeed Wireless Gen-2 2.4GHz／USB有線，無藍牙",
      "感測器／解析度：Focus Pro 45K第二代，900 IPS／85 G",
      "回報率：有線與無線最高8000 Hz；回報週期不等於端到端延遲",
      "按鍵／滾輪：6鍵、第四代光學按鍵軸、24段光學滾輪，無傾斜",
      "供電／續航：USB-A to USB-C充電／內建電池，1000 Hz最長150小時或8000 Hz最長22小時；USB V/A未標示",
      "系統／軟體：進階設定需Synapse 4；單一內建設定檔、PTFE鼠腳、無RGB",
      "尺寸：長 128 x 寬 68 x 高 44 mm",
      "重量：56 g（黑色）",
      "隨附配件：已確認需專用無線接收器及USB-A轉USB-C連接；本次所讀頁未保存完整裝箱清單，不宣稱額外充電器隨附"
    ],
    "description": "射擊遊戲裡常抬鼠轉身，又想要完整的右手握感，這款黑色滑鼠重 56 公克。24 段光學滾輪方便逐格切換武器，有線與無線都能設定至 8000 Hz。",
    "descriptionSources": ["https://www.razer.com/tw-zh/gaming-mice/razer-deathadder-v4-pro/RZ01-05330100-R3A1"],
    "pros": [
      "黑色56g右手人體工學",
      "有線／無線最高8000Hz",
      "光學主鍵與24段光學滾輪"
    ],
    "cons": [
      "無Bluetooth",
      "8000Hz續航縮短至22小時",
      "已有跨站無線接收失聯回報，需留意退換貨"
    ],
    "bestFor": "偏好右手人體工學與低重量，願意維護韌體和測試接收穩定性的FPS玩家。",
    "recommendation": "以自己的握型與遊戲實測1000／8000Hz差異，接收器放近並驗證有線與無線穩定；保留台灣通路憑證，異常優先聯繫原廠。",
    "voltage": "USB-A to USB-C充電／內建電池，1000 Hz最長150小時或8000 Hz最長22小時；USB V/A未標示",
    "warranty": "Razer 台灣官網滑鼠享 2 年有限保固，請保留購買憑證並依原廠程序送修。",
    "tags": [
      "電競",
      "輕量化",
      "USB-C",
      "光學微動",
      "台灣公司貨"
    ],
    "releaseDate": "2025-07-10",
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
      "checkedAt": "2026-09-01",
      "note": "實際飛比清單有酷澎4056/PChome4618/myfone4990，逐點外連皆410、不能重現條件；未附可驗證歷史日期，非史低證明。 exact SKU與別名查詢後原頁兩次開啟失敗，不採搜尋數字當歷史證據。 Chrome原頁4990但黑白缺貨、95折券及P幣不可算無條件現價；無日期價格歷史。另硬派實際黑色4990僅現價，不推定史低。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-09-01",
      "summary": "DeathAdder V4 Pro 黑色有六位跨Reddit與Razer Insider的獨立使用者回報「無線接收器無法連線、間歇失去辨識或需反覆重插」。",
      "issues": [
        {
          "title": "無線接收器無法連線、間歇失去辨識或需反覆重插",
          "detail": "逐頁覆核一般零售DeathAdder V4 Pro回報，採4位Insider及2位Reddit可辨識原作者。跨板AirSuch2770去重；三隻換貨也只一人。不同症狀（滾輪異音、回彈黏、USB慢充、完全死機、睡眠短暫凍結）不併入本問題；非零售電競隊版本及明示其他型號/白綠外觀候選不作本筆計數。此為使用者歷史回報，不能推定新批次必然故障或共同根因。 本批保守六位，網路自選回報不代表故障率或已證實共同根因。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Razer Insider",
              "title": "DeathAdder V4 Pro 黑色 — Im_in_YourWalls 原始回報",
              "url": "https://insider.razer.com/razer-support-45/deathadder-v4-pro-dongle-stopped-working-randomly-89502"
            },
            {
              "platform": "Razer Insider",
              "title": "DeathAdder V4 Pro 黑色 — Nesmohten 原始回報",
              "url": "https://insider.razer.com/razer-support-45/razer-deathadder-v4-pro-dongle-doesnt-turn-on-85831"
            },
            {
              "platform": "Razer Insider",
              "title": "DeathAdder V4 Pro 黑色 — Anxu211 原始回報",
              "url": "https://insider.razer.com/razer-support-45/razer-deathadder-v4-pro-dongle-doesn-t-work-83468"
            },
            {
              "platform": "Razer Insider",
              "title": "DeathAdder V4 Pro 黑色 — fnord0 原始回報",
              "url": "https://insider.razer.com/razer-support-45/deathadder-v4-pro-defective-dongle-less-than-1-week-old-86141"
            },
            {
              "platform": "Reddit",
              "title": "DeathAdder V4 Pro 黑色 — AirSuch2770 原始回報",
              "url": "https://www.reddit.com/r/razer/comments/1radofd/razer_deathadder_v4_pro_issuesrecommendations/"
            },
            {
              "platform": "Reddit",
              "title": "DeathAdder V4 Pro 黑色 — NunoSM 原始回報",
              "url": "https://www.reddit.com/r/razer/comments/1q39nqw/deathadder_v4_pro_problem/"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"RZ01-05330100-R3A1\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ01-05330100-R3A1%22%20site%3Areddit.com"
        },
        {
          "platform": "Razer Insider",
          "targetHost": "insider.razer.com",
          "query": "\"RZ01-05330100-R3A1\" site:insider.razer.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ01-05330100-R3A1%22%20site%3Ainsider.razer.com"
        }
      ]
    }
  },
  {
    "id": "mouse-razer-viper-v3-pro",
    "category": "mouse",
    "rank": 4,
    "budget": "premium",
    "channel": "tw",
    "brand": "Razer",
    "model": "RZ01-05120100-R3A1",
    "name": "Viper V3 Pro 黑色 35K 非SE",
    "type": "standard",
    "score": 92,
    "price": {
      "currency": "TWD",
      "amount": 3490,
      "converted": 3490,
      "basis": "retailer_current",
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "note": "2026-12-24 燦坤速速GO 單件 NT$3,490。黑色 35K 非 SE，貨號 252745。須先選擇門市，當地庫存與配送範圍以門市回覆為準。未扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面USB接收器／線材接電腦；不含桌機、作業系統設定或另購配件費用。"
    },
    "image": "https://assets3.razerzone.com/z0xgzxp0bayiFKdy_ha8n3jf9PM=/1500x1000/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fh08%2Fh61%2F9765618188318%2Fviper-v3-pro-black-500x500.png",
    "buyUrl": "https://fast.tk3c.com/product/252745",
    "buyLabel": "燦坤速速GO（須選門市）",
    "specs": [
      "類型：一般平置電競滑鼠，Viper V3 Pro 黑色 35K 非SE；完整SKU RZ01-05120100-R3A1",
      "握型／慣用手：右手用對稱外型，左側側鍵；適合抓握或指握仍須依手長試握",
      "連線：2.4GHz HyperPolling無線／USB有線；無藍牙、無無線充電",
      "感測器／解析度：第二代Focus Pro 35K光學，750 IPS、70 G",
      "回報率：無線最高8000 Hz；官方FAQ明示有線不支援8000 Hz，有線上限未明示，不自行推定；回報週期不等於端到端延遲",
      "按鍵／滾輪：6實體按鍵；官方另以8個可程式化控制輸入計數，非8個實體鍵；第三代光學微動、非傾斜滾輪",
      "供電／續航：USB-C充電；最長95小時@1000Hz、62小時@2000Hz、40小時@4000Hz、17小時@8000Hz；V/A未標示",
      "系統／軟體：USB隨插即用；進階巨集及設定需Razer Synapse，不宣稱macOS可用Synapse進階功能；無RGB，單一內建設定檔",
      "尺寸：長 127.1 x 寬 63.9 x 高 39.9 mm（約）",
      "重量：54 g（黑色，不含連接線）",
      "隨附配件：滑鼠、隨附專用HyperPolling接收器、USB-A轉USB-C線、防滑鼠貼、重要產品資訊指南"
    ],
    "description": "右手抓握或指握時，54 公克的黑色標準版方便反覆抬起。對稱外殼把側鍵放在左邊，搭配第二代 35K 感測器，最高 8000 Hz 回報率限無線模式。",
    "descriptionSources": ["https://mysupport.razer.com/app/answers/detail/a_id/14045/~/at-a-glance%253A-razer-viper-v3-pro-%257C-rz01-0512", "https://fast.tk3c.com/product/252745"],
    "pros": [
      "黑色54g配置",
      "隨附專用HyperPolling接收器",
      "35K感測器與光學主鍵"
    ],
    "cons": [
      "無Bluetooth與無線充電",
      "8000Hz最長17小時，續航取決設定",
      "已有跨站連線中斷與接收器辨識回報"
    ],
    "bestFor": "偏好右手對稱外形、重視輕量化與無線高回報率的FPS玩家。",
    "recommendation": "先試握再選高回報率，普通HyperSpeed及商店單售HyperPolling接收器不可替代專用原配；收貨後測試休眠喚醒、充電与多埠連接，異常走台灣售後。",
    "voltage": "USB-C充電；最長95小時@1000Hz、62小時@2000Hz、40小時@4000Hz、17小時@8000Hz；V/A未標示",
    "warranty": "燦坤速速GO 未列明保固年限，購買前請向門市核對台灣保固及送修條件。",
    "tags": [
      "電競",
      "輕量化",
      "USB-C",
      "光學微動",
      "台灣公司貨"
    ],
    "releaseDate": "2024-04-23",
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
      "checkedAt": "2026-09-01",
      "note": "同型號3690/4299等通路當期價與不同版本混列，未提供可重現的黑色SKU日期史低。 黑色SKU酷澎3085出站連結500失敗不可核；PChome3360舊活動連回IUNKQ現價3690，非同日實價或具日期史低；Faker/SE/CS2及組合排除。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-09-01",
      "summary": "Viper V3 Pro 黑色 35K 非SE有六位跨Reddit與Razer Insider的獨立使用者回報「連線中斷或接收器失去辨識」。",
      "issues": [
        {
          "title": "連線中斷或接收器失去辨識",
          "detail": "原版Viper V3 Pro非V3 HyperSpeed／V2／SE；顏色不是獨立收錄變體，但回報未都寫區域SKU或顏色，不宣稱已確認黑色特定批次或共同硬體根因。四位Insider加兩位Reddit，僅集中相同連線/辨識症狀，不混入追蹤、按鍵、充電或其他世代以湊數。 本批保守六位，網路自選回報不代表故障率或已證實共同根因。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Razer Insider",
              "title": "Viper V3 Pro 黑色 35K 非SE — TownPablo 原始回報",
              "url": "https://insider.razer.com/razer-support-45/mouse-randomly-stop-working-razer-viper-v3-pro-87204"
            },
            {
              "platform": "Razer Insider",
              "title": "Viper V3 Pro 黑色 35K 非SE — autoZaffrenexus116 原始回報",
              "url": "https://insider.razer.com/razer-support-45/issue-viper-v3-pro-wireless-mode-87233"
            },
            {
              "platform": "Razer Insider",
              "title": "Viper V3 Pro 黑色 35K 非SE — miztersex 原始回報",
              "url": "https://insider.razer.com/razer-support-45/viper-v3-pro-issue-disconnecting-66740"
            },
            {
              "platform": "Razer Insider",
              "title": "Viper V3 Pro 黑色 35K 非SE — the_yutman 原始回報",
              "url": "https://insider.razer.com/razer-support-45/razer-viper-v3-pro-keeps-disconnecting-85434"
            },
            {
              "platform": "Reddit",
              "title": "Viper V3 Pro 黑色 35K 非SE — JayThaPistola 原始回報",
              "url": "https://www.reddit.com/r/razer/comments/1q39nqw/deathadder_v4_pro_problem/"
            },
            {
              "platform": "Reddit",
              "title": "Viper V3 Pro 黑色 35K 非SE — Omrops40 原始回報",
              "url": "https://www.reddit.com/r/MouseReview/comments/1rocxui/"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"RZ01-05120100-R3A1\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ01-05120100-R3A1%22%20site%3Areddit.com"
        },
        {
          "platform": "Razer Insider",
          "targetHost": "insider.razer.com",
          "query": "\"RZ01-05120100-R3A1\" site:insider.razer.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ01-05120100-R3A1%22%20site%3Ainsider.razer.com"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-g309",
    "category": "mouse",
    "brand": "Logitech",
    "model": "G309",
    "name": "G309 LIGHTSPEED 黑色 910-007202 雙模電競滑鼠",
    "type": "standard",
    "rank": 15,
    "score": 85,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2190,
      "converted": 2190,
      "basis": "retailer_current",
      "confidence": "2026-12-26 羅技台灣旗艦店核對完整料號、主售價與該選項供貨狀態",
      "note": "2026-12-26 羅技台灣旗艦店 910-007202 現貨 NT$2,190，未扣會員折抵、贈品或點數。"
    },
    "installation": {
      "status": "not_stated",
      "note": "一般AA電池／接收器或Bluetooth配對；POWERPLAY為選購，不能當隨附。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/Low_Resolution_JPG-G309LIGHTSPEEDBTYOpenBlack.jpg?v=1761494816",
    "buyUrl": "https://store.logitech.tw/products/g309-lightspeed",
    "buyLabel": "羅技台灣旗艦店（910-007202）",
    "specs": [
      "類型：一般平置電競滑鼠，標準黑色910-007202、硬體MR0109，非綾華特仕",
      "握型／慣用手：對稱本體搭左側鍵，右手使用側鍵較方便；手型與後方重心需先試握",
      "連線：LIGHTSPEED 2.4GHz USB-A接收器／Bluetooth LE，最遠10m依環境",
      "感測器／解析度：HERO 25K光學，100–25,600 DPI、最大速度>400 IPS／加速度>40G",
      "回報率：LIGHTSPEED高模式1000Hz、低模式125Hz；Bluetooth125Hz；不由回報率推實際延遲",
      "按鍵／滾輪：6個可自訂鍵、LIGHTFORCE複合按鍵軸；滾輪詳細傾斜／飛梭資料互相衝突，未採支援表7鍵與Hyper-fast說法",
      "供電／續航：1顆AA鹼性電池，1000Hz最長300小時、Bluetooth最長600小時；另支援POWERPLAY無線供電（另購），額定V/A查不到",
      "系統／軟體：G HUB支援按鍵設定与最多5設定檔；本次所讀官方資料未完整核對各OS最低版本，不宣稱通用所有系統",
      "尺寸：高 120 x 寬 64 x 深 39 mm",
      "重量：使用POWERPLAY 68 g；含AA電池 86 g",
      "隨附配件：已確認LIGHTSPEED USB-A接收器、AA電池；其餘完整裝箱清單未核實，POWERPLAY另購"
    ],
    "description": "上班用藍牙連筆電，回家用 LIGHTSPEED 接收器玩遊戲。這顆黑色雙模滑鼠含一顆 AA 電池共 86 公克，六個按鍵可依常用操作自訂。",
    "descriptionSources": ["https://support.logi.com/hc/en-ch/articles/23447365767575-Specification-G309-LIGHTSPEED-Gaming-Mouse", "https://store.logitech.tw/products/g309-lightspeed"],
    "pros": [
      "AA電池可更換",
      "Bluetooth與LIGHTSPEED雙模式",
      "HERO25K与可自訂按鍵"
    ],
    "cons": [
      "AA配置較重且重心需適應",
      "主鍵聲音與掌下溝槽建議實際試握",
      "68g需要另購POWERPLAY条件"
    ],
    "bestFor": "想兼顧辦公藍牙與桌機遊戲、偏好可換AA電池的使用者。",
    "recommendation": "先試握按鍵聲與掌下溝槽；若以AA日常使用請比較86g配置，別為68g另購成本未計的充電墊。",
    "voltage": "1顆AA鹼性電池或選購POWERPLAY無線供電；所查官方頁未標额定V/A，不以USB接收器推定鼠體充電。",
    "warranty": "台灣官方2年有限硬體保固，保留購買憑證並依條款。",
    "tags": [
      "電競",
      "雙模",
      "AA電池",
      "HERO25K",
      "台灣公司貨"
    ],
    "releaseDate": "2024-07-25",
    "historicalLow": {
      "status": "found",
      "amount": 2190,
      "currency": "TWD",
      "converted": 2190,
      "sourceUrl": "https://store.logitech.tw/products/g309-lightspeed",
      "sourceTitle": "羅技台灣網路旗艦店｜G309 LIGHTSPEED 標準黑色（910-007202）",
      "evidenceSnippet": "2026-12-04 至 2026-12-28 間，22 個不同日期的旗艦店原頁記錄顯示 G309 LIGHTSPEED 標準黑色 910-007202 單件由 NT$2,490 降至 NT$2,190，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "採台灣旗艦店同料號新品的歷日公開折扣，不含個人券、點數、信用卡回饋或贈品折價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"G309\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22G309%22%20problem"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"G309\" (問題 OR 故障 OR 連點)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22G309%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E9%80%A3%E9%BB%9E)"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-m350s",
    "category": "mouse",
    "brand": "Logitech",
    "model": "M350S",
    "name": "Pebble Mouse 2 M350S 玫瑰粉 910-006996 藍牙滑鼠",
    "type": "standard",
    "rank": 29,
    "score": 78,
    "budget": "value",
    "channel": "tw",
    "installation": {
      "status": "not_stated",
      "note": "透過藍牙配對，接收器需另購；中鍵自訂需Windows/macOS的Options+。"
    },
    "buyUrl": "https://store.logitech.tw/products/m350s?variant=40641445527575",
    "buyLabel": "羅技台灣旗艦店（910-006996）",
    "specs": [
      "類型：一般平置薄型便攜滑鼠，M350S玫瑰粉910-006996；不是前代M350",
      "握型／慣用手：扁平對稱三鍵布局，無側鍵；薄形不一定適合長時間掌握，需試握",
      "連線：Bluetooth Low Energy，最多三裝置Easy-Switch、官方範圍10m依環境；Logi Bolt相容但未隨附",
      "感測器／解析度：高精確度光學追蹤，400–4000 DPI、100 DPI步進，額定1000 DPI",
      "回報率：所查官方頁未標示，不推定實際延遲",
      "按鍵／滾輪：3鍵，SilentTouch靜音點按；只有中鍵可透過Options+自訂，非SmartWheel飛速滾輪",
      "供電／續航：1顆AA鹼性電池，官方最長24個月依使用條件；無充電功能，所查頁未列額定V/A",
      "系統／軟體：Windows10/11、macOS11、iPadOS14、Android9以上、ChromeOS、Linux基本連線；Options+僅Windows/macOS",
      "尺寸：高 106 x 寬 58.7 x 深 26.62 mm",
      "重量：76 g",
      "隨附配件：M350S滑鼠、預裝AA鹼性電池、使用者與重要資訊文件；不含Logi Bolt接收器"
    ],
    "description": "通勤把玫瑰粉薄型滑鼠放進筆電包，到圖書館用藍牙切換最多三台裝置。三鍵設計有靜音點按，中鍵可自訂，盒內未附 USB 接收器。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/pebble-2-m350s-wireless-mouse.910-006996", "https://store.logitech.tw/products/m350s?variant=40641445527575"],
    "pros": [
      "薄型便於筆電包攜帶",
      "三裝置切換與靜音主鍵",
      "單AA電池、無需充電線"
    ],
    "cons": [
      "無側鍵、接收器另購",
      "扁平握感不適合所有手型",
      "本批有零星左鍵及連線回報，不等於完全沒有負評"
    ],
    "bestFor": "以藍牙筆電、平板為主，重視收納體積與靜音的輕量辦公。",
    "recommendation": "確認電腦支援藍牙且接受扁平握感；Android/iPad基本滑鼠操作與Windows/macOS的Options+中鍵自訂不可視為同等功能。",
    "voltage": "1顆AA鹼性電池；所查官方頁未列額定V/A，不能充電。",
    "warranty": "台灣官方1年有限硬體保固，依通路憑證及原廠條款。",
    "tags": [
      "辦公",
      "便攜",
      "薄型",
      "靜音",
      "三裝置",
      "AA電池",
      "台灣公司貨"
    ],
    "price": {
      "currency": "TWD",
      "amount": 799,
      "converted": 799,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 910-006996 單件 NT$799，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "image": "https://www.cdn-tkec.tw/image/product/202401/245490_M.jpg?t=20250513174631",
    "releaseDate": "2023-09-06",
    "historicalLow": {
      "status": "found",
      "amount": 699,
      "currency": "TWD",
      "converted": 699,
      "sourceUrl": "https://store.logitech.tw/products/m350s?variant=40641445527575",
      "sourceTitle": "Logitech 羅技台灣旗艦店｜M350S 玫瑰粉（910-006996）",
      "evidenceSnippet": "2026-12-04 至 12-27 共 24 天的羅技台灣旗艦店原頁紀錄均顯示 M350S 910-006996 單件由 NT$799 特價至 NT$699，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "採台灣旗艦店同料號新品的可查公開低價，不計會員優惠、折價券、點數、刷卡回饋或贈品折價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"M350S\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22M350S%22%20problem"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"M350S\" (問題 OR 故障 OR 連點)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22M350S%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E9%80%A3%E9%BB%9E)"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-pop-mouse",
    "category": "mouse",
    "brand": "Logitech",
    "model": "POP Mouse",
    "name": "POP Mouse 石墨黑 910-007163 四鍵藍牙滑鼠（2024配色）",
    "type": "standard",
    "rank": 20,
    "score": 81,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 990,
      "converted": 990,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同POP Mouse／SKU 910-007163（石墨黑）主商品區公開NT$990與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "installation": {
      "status": "not_stated",
      "note": "藍牙配對即可；標準包裝不含Bolt，官店限量贈品不能視為永久標配。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/Low_Resolution_JPG-POPMouseTOPGraphite.jpg?v=1757668267&width=1220",
    "buyUrl": "https://store.logitech.tw/products/popmouse",
    "buyLabel": "羅技台灣旗艦店（910-007163）",
    "specs": [
      "類型：一般平置小型辦公滑鼠，2024配色石墨黑910-007163；官規稱石墨灰，非POP Keys套裝",
      "握型／慣用手：圓弧對稱外形、上方四鍵、無側键；手型與長時間掌心支撐需試握",
      "連線：Bluetooth Low Energy 5.1、三裝置Easy-Switch，最遠10m依環境；相容Logi Bolt但標準包裝不含接收器",
      "感測器／解析度：高精確度光學追蹤，額定1000 DPI、1000–4000 DPI可調，未公布晶片型號",
      "回報率：官方支援規格125Hz；8ms是回報週期，不等於實際端到端延遲",
      "按鍵／滾輪：4鍵、2個可自訂鍵；SilentTouch靜音、SmartWheel自動切換逐行與快速捲動",
      "供電／續航：1顆AA電池，最長24個月依使用條件；非充電款，官方所查頁未列額定V/A",
      "系統／軟體：Windows10/11、macOS10.15、ChromeOS、iPadOS13.4以上基本功能；Options+與自訂僅Windows/macOS",
      "尺寸：高 104.8 x 寬 59.4 x 深 35.2 mm",
      "重量：82 g",
      "隨附配件：滑鼠、AA電池與文件；標準包裝不含Bolt，官店當時圖片標示限量贈接收器，贈品依下單時條款及庫存"
    ],
    "description": "石墨黑圓弧小滑鼠能在三台藍牙裝置間切換，靜音主鍵適合共用辦公室。閱讀長網頁時可用 SmartWheel 快速捲動，四個按鍵中有兩個能自訂。",
    "descriptionSources": ["https://store.logitech.tw/products/popmouse"],
    "pros": [
      "四鍵搭配兩個可自訂鍵",
      "SmartWheel逐行與快速捲動",
      "AA電池及三裝置切換"
    ],
    "cons": [
      "底部切換鍵需抬鼠操作",
      "無側鍵且小型握感要先試握",
      "標準包裝不含Bolt，自訂功能依Options+系統支援"
    ],
    "bestFor": "重視靜音與圓弧小型外觀、使用多台藍牙裝置的日常辦公。",
    "recommendation": "確認手型合適與電腦可用Bluetooth；不要把促銷贈品當永久標配，行動系統亦不能套用Windows/macOS的全部自訂功能。",
    "voltage": "1顆AA電池；非充電型，所查官方頁未列額定V/A。",
    "warranty": "台灣官方1年有限硬體保固，依購買憑證及原廠條款。",
    "tags": [
      "辦公",
      "靜音",
      "三裝置",
      "AA電池",
      "四鍵",
      "台灣公司貨"
    ],
    "releaseDate": "2024-12-06",
    "historicalLow": {
      "status": "found",
      "amount": 799,
      "currency": "TWD",
      "converted": 799,
      "sourceUrl": "https://price.shhwa.cc/product/momo/13492094",
      "sourceTitle": "Lowcast｜momo 13492094 羅技 POP Mouse 石墨黑無線滑鼠",
      "evidenceSnippet": "Lowcast 記錄 momo 石墨黑單品 13492094 於 2026-09-21 至 09-24 為 NT$799，為 86 天紀錄中的最低價，09-28 回到 NT$990。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "依羅技台灣的石墨黑選項對應 910-007163，核對四鍵、82 g 與單鼠包裝。排除其他顏色、鍵鼠組與個人回饋，歷史紀錄未提供當時庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"POP Mouse\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22POP%20Mouse%22%20problem"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"POP Mouse\" (問題 OR 故障 OR 連點)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22POP%20Mouse%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E9%80%A3%E9%BB%9E)"
        }
      ]
    }
  },
  {
    "id": "mouse-razer-cobra",
    "category": "mouse",
    "brand": "Razer",
    "model": "RZ01-04650100-R3M1",
    "name": "Cobra 有線電競滑鼠 黑色 RZ01-04650100-R3M1",
    "type": "standard",
    "rank": 21,
    "score": 82,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 999,
      "converted": 999,
      "basis": "retailer_current",
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 Razer RZ01-04650100-R3M1 同規格原購買頁公開價 TWD 999，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。"
    },
    "installation": {
      "status": "not_stated",
      "note": "USB有線即用，不涉及到府安裝；自訂需相容Synapse與作業系統。"
    },
    "image": "https://www.inpad.com.tw/data/goods/gallery/202306/1688111238816486497.jpg",
    "buyUrl": "https://www.inpad.com.tw/product.php?act=view&id=9420",
    "buyLabel": "硬派精璽線上購物",
    "specs": [
      "類型：一般平置有線電競滑鼠，Cobra 有線電競滑鼠 黑色 RZ01-04650100-R3M1",
      "握型／慣用手：右手對稱外型；需試握確認掌／爪握合適程度",
      "連線：Speedflex 有線 USB",
      "感測器／解析度：8500 DPI 光學／300 IPS／35 G；不以DPI推定端到端延遲",
      "回報率：1000 Hz；回報週期不等於端到端延遲",
      "按鍵／滾輪：6 個可編程按鍵，第三代光學微動",
      "供電／續航：USB 供電；來源未標示 V/A；有線款沒有電池續航",
      "系統／軟體：進階設定需 Razer Synapse；不宣稱 macOS 軟體相容",
      "尺寸：長 119.6 x 寬 62.5 x 高 38.1 mm",
      "重量：58 g（不含線材）",
      "隨附配件：有線滑鼠本體與連接線；所查官方／通路頁未完整列出其他隨附配件"
    ],
    "description": "小手玩家想用有線滑鼠又希望抬起時輕巧，這款黑色六鍵滑鼠不含線重 58 公克。右手用對稱外殼配第三代光學微動，透過 USB 連接。",
    "descriptionSources": ["https://mysupport.razer.com/app/answers/detail/a_id/13184/~/razer-cobra-%257C-rz01-0465-support-%2526-faqs", "https://www.inpad.com.tw/product.php?act=view&id=9420"],
    "pros": [
      "小型58g不含線材本體",
      "有線供電與六鍵自訂",
      "台灣可信新品通路、兩年原廠保固"
    ],
    "cons": [
      "無藍牙或無線模式",
      "設定需確認Synapse與作業系統相容",
      "本批達門檻的滾輪異常回報，需評估售後"
    ],
    "bestFor": "偏好小型滑鼠、接受有線與六鍵操作的入門電競玩家。",
    "recommendation": "試握長119.6mm機身，退換貨期測連續上下捲動；既有使用者曾回報滾輪跳動，異常應優先走保固，勿以自行拆機清理作保證修復方法。",
    "releaseDate": "2023-06-29",
    "voltage": "USB 供電；來源未標示 V/A",
    "warranty": "台灣INPAD硬派通路，原廠2年；硬派首年代送免費、第二年NT240處理費，一般7–14工作天、送海外可1–2月",
    "tags": [
      "電競",
      "有線",
      "小型",
      "光學主鍵",
      "六鍵",
      "台灣公司貨"
    ],
    "historicalLow": {
      "status": "found",
      "amount": 999,
      "currency": "TWD",
      "converted": 999,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1204549066&cgp=999",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Razer Cobra 黑色有線滑鼠 RZ01-04650100-R3M1",
      "evidenceSnippet": "momo 購物網 Razer Cobra 黑色有線滑鼠 RZ01-04650100-R3M1（品號 11623374）。LBJ 價格歷史顯示，2026-10-26 的最低價為 NT$999。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "依完整料號核對有線版，不採 Cobra Pro 及 Minecraft 聯名版。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-09-01",
      "summary": "Cobra 有線電競滑鼠 黑色有六位跨Reddit與Razer Insider的獨立使用者回報「滾輪跳動或滾動異常」。",
      "issues": [
        {
          "title": "滾輪跳動或滾動異常",
          "detail": "逐人採標準有線Cobra，不混入Pro、HyperSpeed或Viper Mini。 本批保守六位、跨Reddit與Razer Insider兩原始網站；自選網路回報不能推算故障率，也不代表所有現售批次同一根因，異常宜走台灣售後。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "bought RAZOR COBRA.",
              "url": "https://www.reddit.com/r/mkindia/comments/1tgpvxl/bought_razor_cobra/"
            },
            {
              "platform": "Reddit",
              "title": "Unpopular opinion: Razer Cobras are great!",
              "url": "https://www.reddit.com/r/MouseReview/comments/1rzf0gc/unpopular_opinion_razer_cobras_are_great/"
            },
            {
              "platform": "Razer Insider",
              "title": "Mouse scroll wheel jumps up and down",
              "url": "https://insider.razer.com/razer-support-45/mouse-scroll-wheel-jumps-up-and-down-69357"
            },
            {
              "platform": "Razer Insider",
              "title": "What mice has the most durable scrollwheel and side buttons",
              "url": "https://insider.razer.com/mice-and-surfaces-9/what-mice-has-the-most-durable-scrollwheel-and-side-buttons-85764?postid=276890"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"RZ01-04650100-R3M1\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ01-04650100-R3M1%22%20site%3Areddit.com"
        },
        {
          "platform": "Razer Insider",
          "targetHost": "insider.razer.com",
          "query": "\"RZ01-04650100-R3M1\" site:insider.razer.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ01-04650100-R3M1%22%20site%3Ainsider.razer.com"
        }
      ]
    }
  },
  {
    "id": "mouse-razer-basilisk-v3",
    "category": "mouse",
    "brand": "Razer",
    "model": "RZ01-04000100-R3M1",
    "name": "Basilisk V3 有線 26K 黑色 RZ01-04000100-R3M1",
    "type": "standard",
    "rank": 19,
    "score": 84,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1488,
      "converted": 1488,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "硬派精璽有線 Basilisk V3 單件促銷價 NT$1,488，不含加購商品及個人回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "USB有線即用，不涉及到府安裝；自訂需相容Synapse與作業系統。"
    },
    "image": "https://www.inpad.com.tw/data/goods/gallery/202109/1632477983357778020.jpg",
    "buyUrl": "https://www.inpad.com.tw/product.php?act=view&id=6575",
    "buyLabel": "硬派精璽線上購物",
    "specs": [
      "類型：一般平置有線電競滑鼠，Basilisk V3 有線 26K 黑色 RZ01-04000100-R3M1",
      "握型／慣用手：右手人體工學、拇指托與橡膠側握面；較適合掌握，握型仍需試握；需試握確認掌／爪握合適程度",
      "連線：USB有線Speedflex，無無線功能",
      "感測器／解析度：Focus+ 26K DPI、650 IPS、50 G；不以DPI推定端到端延遲",
      "回報率：1000 Hz；回報週期不等於端到端延遲",
      "按鍵／滾輪：10+1可程式化按鍵、第二代光學微動；四向HyperScroll傾斜滾輪，分段/自由滾动/Smart-Reel",
      "供電／續航：USB供電；V/A未標示；有線款沒有電池續航",
      "系統／軟體：Razer Synapse 3進階自訂；4+1內建設定檔、11區Chroma RGB、PTFE鼠腳；不宣稱macOS支援Synapse設定",
      "尺寸：長 129 x 握持寬 62 x 高 43 mm（約；握持寬非最大外寬）",
      "重量：約 101 g（不含線材）",
      "隨附配件：有線滑鼠本體與連接線；所查官方／通路頁未完整列出其他隨附配件"
    ],
    "description": "習慣右手拇指靠在托座上操作，可用這款 26K 有線滑鼠把遊戲技能分配到 10＋1 個可程式化按鍵。四向滾輪也方便左右瀏覽寬表格。",
    "descriptionSources": [
      "https://www.razer.com/newsroom/product-news/the-new-razer-basilisk-v3-everything-a-gamer-wants-in-a-customizable-gaming-mouse",
      "https://www.inpad.com.tw/product.php?act=view&id=6575"
    ],
    "pros": [
      "四向HyperScroll可切分段與自由滾動",
      "10+1自訂輸入與內建設定檔",
      "拇指托及有線供電"
    ],
    "cons": [
      "約101g且有線，追求極輕鼠者先試握",
      "握持寬62mm不是最大外寬",
      "本批达門檻的USB斷接回報，需留意保固"
    ],
    "bestFor": "需要拇指托、額外快捷鍵與四向滾輪，接受有線與較重機身的遊戲／生產力混用者。",
    "recommendation": "確認右手握型及桌面線材路徑；退換貨期測多USB埠與連續捲動。遇亮燈後失去辨識優先聯絡售後，不採論壇拆切線材作一般修復建議。",
    "releaseDate": "2021-09-08",
    "voltage": "USB供電；V/A未標示",
    "warranty": "台灣INPAD硬派通路，原廠2年，硬派首年代送免費、第二年NT240處理費；一般7–14工作天、送海外可能1–2月",
    "tags": [
      "電競",
      "有線",
      "右手",
      "拇指托",
      "四向滾輪",
      "台灣公司貨"
    ],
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
      "checkedAt": "2026-09-01",
      "note": "原頁同SKU momo1488、friDay1181候選；1438酷澎另有新客促銷。並未提供同SKU可核日期歷史低值，Pro/35K/Mobile與配件排除。 原頁有原版有線Yahoo/PChome1488及漲89提示，未給可核實的日期史低數字；不從漲跌幅倒推史低，35K/Pro/無線與會員折扣排除。另讀Reddit 1pwkxzl原PO述Amazon42美元但帳號刪除、沒有商品成交規格與原通路日期紀錄，不列可驗證史低。 同型號現價不等於歷史最低。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-09-01",
      "summary": "Basilisk V3 有線 26K 黑色有六位跨Reddit與Razer Insider的獨立使用者回報「USB反覆斷接、短暫亮燈後失去辨識」。",
      "issues": [
        {
          "title": "USB反覆斷接、短暫亮燈後失去辨識",
          "detail": "5位Insider加1位Reddit本人原文；同頁引用原文不重計。只描述供電/辨識症狀，不斷言全部由同一硬體根因造成；自行拆切線材的回覆僅保留已恢復的結果，不轉述為操作建議。 本批保守六位、跨Reddit與Razer Insider兩原始網站；自選網路回報不能推算故障率，也不代表所有現售批次同一根因，異常宜走台灣售後。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Razer Insider",
              "title": "Basilisk V3 Wired RZ01-0400 blinking, can't update or do anything",
              "url": "https://insider.razer.com/razer-support-45/basilisk-v3-wired-rz01-0400-blinking-can-t-update-or-do-anything-64500?sort=mostRecentFirst"
            },
            {
              "platform": "Razer Insider",
              "title": "Basilisk V3 Wired RZ01-0400 blinking and not detected on any device",
              "url": "https://insider.razer.com/razer-support-45/basilisk-v3-wired-rz01-0400-blinking-and-not-detected-on-any-device-61916"
            },
            {
              "platform": "Razer Insider",
              "title": "Razer Basilisk V3 stopped working completely",
              "url": "https://insider.razer.com/razer-support-45/razer-basilisk-v3-stopped-working-completely-48689?postid=240700"
            },
            {
              "platform": "Reddit",
              "title": "Basilisk V3 bug glitch",
              "url": "https://www.reddit.com/r/razer/comments/1uct5ue/basilisk_v3_bug_glitch/"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"RZ01-04000100-R3M1\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ01-04000100-R3M1%22%20site%3Areddit.com"
        },
        {
          "platform": "Razer Insider",
          "targetHost": "insider.razer.com",
          "query": "\"RZ01-04000100-R3M1\" site:insider.razer.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ01-04000100-R3M1%22%20site%3Ainsider.razer.com"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-mx-anywhere-3s",
    "category": "mouse",
    "brand": "Logitech",
    "model": "MX Anywhere 3S",
    "name": "MX Anywhere 3S 石墨灰 910-006935 無線滑鼠",
    "type": "standard",
    "rank": 10,
    "score": 86,
    "budget": "premium",
    "channel": "tw",
    "installation": {
      "status": "not_stated",
      "note": "藍牙連線即用；Logi Bolt接收器需另購，自訂及Flow需相容電腦與軟體。"
    },
    "buyUrl": "https://mall.iopenmall.tw/034053/index.php?action=product_detail&prod_no=P3405304870457",
    "buyLabel": "iOPEN Mall 羅技官方旗艦館（910-006935）",
    "specs": [
      "類型：一般平置便攜生產力滑鼠，通用版石墨灰910-006935；不是for Mac或商務接收器套裝",
      "握型／慣用手：小型右手側鍵配置，攜帶便利；手掌支撐與側鍵位置需試握",
      "連線：Bluetooth Low Energy、三裝置Easy-Switch；相容Logi Bolt但接收器未隨附，不支援其他羅技接收器",
      "感測器／解析度：Darkfield高精確度感測器，200–8000 DPI、50 DPI步進；玻璃表面至少4mm厚依官方條件",
      "回報率：所查官方頁未標示，不從DPI或藍牙版本推算",
      "按鍵／滾輪：6鍵，靜音主鍵、MagSpeed自動切換滾輪；水平捲動須按住側鍵再轉滾輪",
      "供電／續航：500mAh可充電鋰電池，USB-C充電；官方最長70天、充1分鐘可用3小時，視使用條件而異；額定V/A未標示",
      "系統／軟體：Windows10/11、macOS10.15、Linux、ChromeOS、iPadOS14、Android8以上基本連線；Options+自訂及Flow以Windows/macOS支援為準",
      "尺寸：高 100.5 x 寬 65 x 深 34.4 mm",
      "重量：99 g",
      "隨附配件：滑鼠、USB-A轉USB-C充電線、使用者文件；不含Logi Bolt接收器"
    ],
    "description": "帶筆電到不同會議室，石墨灰小型靜音滑鼠在厚度至少 4 公釐的玻璃上也能追蹤。MagSpeed 滾輪可快速翻頁，按住側鍵再滾動便能橫移。",
    "descriptionSources": [
      "https://mall.iopenmall.tw/034053/index.php?action=product_detail&prod_no=P3405304870457",
      "https://www.logitech.com/zh-tw/shop/p/mx-anywhere-3s.910-006935"
    ],
    "pros": [
      "小型機身與三裝置切換",
      "MagSpeed快速捲動及側鍵輔助水平捲動",
      "USB-C充電、靜音主鍵"
    ],
    "cons": [
      "Logi Bolt接收器需另購",
      "小機身不一定能完整支撐大手",
      "本批有零星中鍵、點擊與主機連線問題，未達同一問題跨站門檻"
    ],
    "bestFor": "在多台筆電或不同桌面移動、重視靜音及快速捲動的工作者。",
    "recommendation": "先試握小機身及側鍵位置；企業電腦要確認Options+安裝權限，若不想用藍牙需把另購Bolt接收器計入成本。",
    "voltage": "內建500mAh鋰電池、USB-C充電；所查官方頁未列額定V/A，不推定USB供電數值。",
    "warranty": "羅技台灣列 1 年有限硬體保固，請留存 iOPEN Mall 羅技官方旗艦館購買憑證，實際受理依原廠條款。",
    "tags": [
      "辦公",
      "便攜",
      "靜音",
      "三裝置",
      "USB-C",
      "台灣公司貨"
    ],
    "price": {
      "currency": "TWD",
      "amount": 2390,
      "converted": 2390,
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對同版本單件報價與購買條件",
      "note": "iOPEN Mall 羅技官方旗艦館 石墨灰 MX Anywhere 3S（910-006935）單件 NT$2,390，預計 3 天出貨。未扣登入領券或滿額優惠。"
    },
    "image": "https://mall.iopenmall.tw/website/uploads_product/website_34053/P3405304870457_1_94874484.png?hash=1059",
    "releaseDate": "2023-06-28",
    "historicalLow": {
      "status": "found",
      "amount": 1990,
      "currency": "TWD",
      "converted": 1990,
      "sourceUrl": "https://store.logitech.tw/products/anywhere3s",
      "sourceTitle": "羅技台灣旗艦店｜Logitech MX Anywhere 3S",
      "evidenceSnippet": "2026-12-07 查核 羅技台灣旗艦店 商品 910-006935（Logitech MX Anywhere 3S），同款新品公開單件價 NT$1,990，當時可下單。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限石墨灰標準版，未計商務版或鍵鼠組合。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"MX Anywhere 3S\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22MX%20Anywhere%203S%22%20problem"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"MX Anywhere 3S\" (問題 OR 故障 OR 連點)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22MX%20Anywhere%203S%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E9%80%A3%E9%BB%9E)"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-g403-hero",
    "category": "mouse",
    "brand": "Logitech",
    "model": "G403 HERO",
    "name": "G403 HERO 黑色 910-005635 有線電競滑鼠",
    "type": "standard",
    "rank": 17,
    "score": 83,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1490,
      "converted": 1490,
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對同版本單件報價與購買條件",
      "note": "iOPEN Mall 羅技官方旗艦館 黑色 G403 HERO（910-005635）單件 NT$1,490，預計 3 天出貨。未扣登入領券或滿額優惠。"
    },
    "installation": {
      "status": "not_stated",
      "note": "USB有線即用，不涉及到府安裝；燈效與按鍵自訂需G HUB。"
    },
    "image": "https://mall.iopenmall.tw/website/uploads_product/website_34053/P3405304870705_1_169476446.jpg?hash=51949",
    "buyUrl": "https://mall.iopenmall.tw/034053/index.php?action=product_detail&prod_no=P3405304870705",
    "buyLabel": "iOPEN Mall 羅技官方旗艦館（910-005635）",
    "specs": [
      "類型：一般平置有線電競滑鼠，G403 HERO黑色910-005635；不是Prodigy或無線G403",
      "握型／慣用手：右手輪廓、兩側橡膠握把；高背握感需試握",
      "連線：USB有線，連接線長2.1m；無Bluetooth或無線接收器",
      "感測器／解析度：HERO 25K，100–25,600 DPI；官方現行韌體規格，不把DPI當精準度實測排名",
      "回報率：USB最高1000Hz，官方括註1毫秒為回報週期，不等於端到端延遲",
      "按鍵／滾輪：6個可自訂按鈕、機械按鍵張力系統、中央滾輪；非光學主鍵",
      "供電／續航：USB連線供電，不需要電池；官方所查頁未列額定V/A",
      "系統／軟體：官規列Windows7以上、macOS10.11以上及USB埠；G HUB下載需網路，舊OS應另核當前軟體支援，非LGS保證相容",
      "尺寸：高 43 x 寬 68 x 長 124 mm",
      "重量：87.3 g",
      "隨附配件：G403 HERO滑鼠、10g可選裝砝碼、使用者文件"
    ],
    "description": "桌機放在桌下，這款有線電競滑鼠的 2.1 公尺 USB 線方便走線。高背右手外型配橡膠握把，六個按鍵可自訂，適合固定座位使用。",
    "descriptionSources": [
      "https://mall.iopenmall.tw/034053/index.php?action=product_detail&prod_no=P3405304870705",
      "https://www.logitech.com/zh-tw/shop/p/g403-hero-gaming-mouse.910-005635"
    ],
    "pros": [
      "台灣官店型號與單品價格清楚",
      "六鍵自訂與可選10g砝碼",
      "有線供電，不需管理電池"
    ],
    "cons": [
      "線材會占桌面，無無線模式",
      "橡膠側面需清潔保養，非可換式外殼",
      "本批有零星按鍵與滾輪故障回報，未達同一問題跨站門檻"
    ],
    "bestFor": "喜歡右手高背握感、六鍵與有線供電的電競使用者。",
    "recommendation": "先試握43mm高背，確認接受線材與橡膠側面；有按鍵漏點或回滾應依保固處理，不以同系列其他版本的故障率推測此款。",
    "releaseDate": "2019-06",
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
      "checkedAt": "2026-09-01",
      "note": "已查G403 HERO/5635現价與歷史候選、BigGo及飛比原頁；官店1490是現價，列表1350/東森1341未還原歷史日期及當時可買版本。硬派5635售完不作現價；中國329/259報導混3366、12000DPI與双模敘述，不能套HERO5635。未找到同版本可信新品可核的歷史低點。 2026-09-01補查同兩查詢：欣亞980為已結標競價非一般公開零售價，良興／宏華列表價格未還原歷史日期，亦不採作史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"G403 HERO\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22G403%20HERO%22%20problem"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"G403 HERO\" (問題 OR 故障 OR 連點)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22G403%20HERO%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E9%80%A3%E9%BB%9E)"
        }
      ]
    },
    "voltage": "USB有線供電；官方所查頁未列額定V/A，不從USB外形猜測。",
    "warranty": "羅技台灣列 2 年有限硬體保固，請留存 iOPEN Mall 羅技官方旗艦館購買憑證，實際受理依原廠條款。",
    "tags": [
      "電競",
      "有線",
      "右手",
      "六鍵",
      "可加配重",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-m185",
    "category": "mouse",
    "brand": "Logitech",
    "model": "M185",
    "name": "M185 灰色 910-002258 三鍵無線滑鼠",
    "type": "standard",
    "rank": 30,
    "score": 75,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 649,
      "converted": 649,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "燦坤 117872 黑灰色 910-002258 單件 NT$649。市價與會員價相同，未扣登記禮。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府安裝；需USB接收器連接埠，不是Bluetooth滑鼠。"
    },
    "image": "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/m185/gallery/m185-gallery-1-grey-emea.png",
    "buyUrl": "https://www.tk3c.com/product/117872",
    "buyLabel": "燦坤3C",
    "specs": [
      "類型：一般平置辦公滑鼠，灰色910-002258；同商業型號有多種底部M/N，通路未鎖出貨批次",
      "握型／慣用手：左右對稱小型輪廓；手大或需掌心支撐者先試握",
      "連線：2.4GHz USB接收器、最遠10m依環境；不同M/N接收器協定不一，不保證Unifying共用",
      "感測器／解析度：官方列順暢光學追蹤、1000± DPI，未明晶片型號",
      "回報率：所查官方頁未標示，不由無線規格推定實際延遲",
      "按鍵／滾輪：3鍵（左／右／中鍵）、逐行捲動；各批次滾輪構造不同，非靜音型",
      "供電／續航：1顆AA電池（預裝），官方稱最長12個月、依使用條件；具電源開關",
      "系統／軟體：Windows／macOS／ChromeOS／Linux基本USB滑鼠；支援最低版本與Options+依M/N，購買前核對，不保證現售版可自訂",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：M185滑鼠、超小型USB接收器、1顆AA電池（已裝妥）、使用者文件"
    ],
    "description": "辦公室要替桌機配一顆簡單的無線滑鼠，插上隨附 USB 接收器就能使用。灰色小巧對稱機身採三鍵和逐行滾輪，電力來自一顆 AA 電池。",
    "descriptionSources": [
      "https://support.logi.com/hc/en-us/articles/360023302074-M185-Technical-Specifications",
      "https://fast.tk3c.com/store/333/product/117872"
    ],
    "pros": [
      "台灣可信新品通路與灰色SKU可核對",
      "基本三鍵、接收器與AA電池隨附",
      "官方三年有限硬體保固"
    ],
    "cons": [
      "出貨M/N未鎖定，尺寸／重量不能精確對應",
      "無Bluetooth、多裝置快切與側鍵",
      "不保證可用Options+或與其他接收器共用"
    ],
    "bestFor": "只需便宜三鍵USB無線鼠、能接受購買前核對出貨批次的辦公使用者。",
    "recommendation": "先核底部M/N與接收器，尤其要替換MK270等套組滑鼠時；不以相同M185商業名稱保證可重新配對。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 439,
      "currency": "TWD",
      "converted": 439,
      "sourceUrl": "https://www.tk3c.com/product/117872",
      "sourceTitle": "燦坤線上購物｜羅技 M185 黑灰色 910-002258（117872）",
      "evidenceSnippet": "燦坤 117872 在 2026 年 11 月 12、13 日均列 M185 黑灰色 910-002258 促銷價 NT$439，會員價另列 NT$649。兩天的新品庫存分別為 2,649 和 2,629 件。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-12-31",
      "note": "依 910-002258 單支販售料號比較，未指定底部硬體批次。未計滿額登記禮或分期回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"M185\" problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22M185%22%20problem"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"M185\" (問題 OR 故障 OR 連點)",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22M185%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E9%80%A3%E9%BB%9E)"
        }
      ]
    },
    "voltage": "1顆AA電池供電；所查官頁未列額定V/A，不自行猜測。",
    "warranty": "台灣官方與燦坤列3年有限硬體保固，依原廠條款及購買憑證。",
    "tags": [
      "辦公",
      "三鍵",
      "AA電池",
      "USB接收器",
      "出貨批次注意",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-m331",
    "category": "mouse",
    "brand": "Logitech",
    "model": "M331",
    "name": "M331 SILENT PLUS 黑色 910-004917 靜音滑鼠",
    "type": "standard",
    "rank": 26,
    "score": 78,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 699,
      "converted": 699,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "全國電子商品 2095470，M331 黑色 910-004917 單件 NT$699，頁面列 3 個工作日出貨，未計加購品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府安裝；需要USB接收器連接埠，不是藍牙滑鼠。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/Low_Resolution_JPG-M330_M331_M280_M275_Black_TOP.jpg?v=1787824341&width=1220",
    "buyUrl": "https://www.elifemall.com.tw/product/2095470",
    "buyLabel": "全國電子（910-004917）",
    "specs": [
      "類型：一般平置靜音辦公滑鼠，M331黑色910-004917；官店同列MR0112/MR0098，出貨硬體批次未標明",
      "握型／慣用手：右手輪廓、拇指側支撐；現官店主圖為logi標誌無指示燈，側材與旧版可能不同，先試握",
      "連線：2.4GHz USB接收器，最遠10m依環境；不支援Bluetooth，不保證可與舊Unifying接收器共用",
      "感測器／解析度：官方現行頁列順暢光學追蹤、1000± DPI，未標晶片型號；不推測各批次感測器相同",
      "回報率：所查官方頁未標示，不以無線技術推定延遲",
      "按鍵／滾輪：3鍵含中鍵、逐行捲動；官方現行規格列2D機械橡膠滾輪，無側鍵",
      "供電／續航：1顆AA電池預裝；現官頁18個月、官店舊文24個月，出貨批次未閉合，不能保證24個月",
      "系統／軟體：現官頁列Windows10/11以上、macOS11以上、ChromeOS與Linux；刷新款為隨插即用，勿依舊版承諾Options+自訂",
      "尺寸：高 105.4 x 寬 67.9 x 深 38.4 mm",
      "重量：查不到",
      "隨附配件：M331滑鼠、USB接收器、1顆AA電池（預裝）、使用者文件"
    ],
    "description": "夜間用電腦怕點擊聲打擾室友，這款黑色三鍵靜音滑鼠可插 USB 接收器使用。右手拇指旁有支撐，機身沒有側鍵，適合習慣用滾輪逐行閱讀的人。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/m330-silent-plus-mouse.910-004917", "https://www.elifemall.com.tw/product/2095470"],
    "pros": [
      "全國電子列出黑色款完整料號 910-004917",
      "三鍵與隨附接收器，基本辦公容易上手",
      "AA電池可替換，無需充電線"
    ],
    "cons": [
      "同SKU現售批次未鎖定，重量與續航來源有差異",
      "不能保證舊版Options+自訂或Unifying共用能力",
      "沒有Bluetooth、側鍵或裝置快切；非電競定位"
    ],
    "bestFor": "只要安靜點擊、基本三鍵與USB接收器，不要求舊版自訂功能的辦公使用者。",
    "recommendation": "購買前確認出貨批次；若需要自訂側鍵、無接收器或多裝置切換，改看M650、M750等已明確列規格的款式。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 599,
      "currency": "TWD",
      "converted": 599,
      "sourceUrl": "https://store.logitech.tw/products/m331?variant=40018414764055",
      "sourceTitle": "羅技台灣網路旗艦店｜M331 黑色（910-004917）",
      "evidenceSnippet": "2026-12-04 至 2026-12-20 間，11 個不同日期的旗艦店原頁記錄顯示 M331 黑色 910-004917 單件由 NT$699 降至 NT$599，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "採台灣旗艦店同料號新品的歷日公開折扣，不含個人券、點數、信用卡回饋或贈品折價。限官店黑色 910-004917，出貨硬體批次仍以商品實物為準。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"M331\" problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22M331%22%20problem"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"M331\" (問題 OR 連點 OR 故障)",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22M331%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E9%80%A3%E9%BB%9E%20OR%20%E6%95%85%E9%9A%9C)"
        }
      ]
    },
    "voltage": "1顆AA電池供電；所查官方頁未列額定V/A，不自行补充電或市電規格。",
    "warranty": "台灣官方列1年有限硬體保固，保留購買憑證並依原廠條款。",
    "tags": [
      "辦公",
      "靜音",
      "AA電池",
      "三鍵",
      "出貨批次注意",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-m650",
    "category": "mouse",
    "brand": "Logitech",
    "model": "M650",
    "name": "Signature M650 石墨灰 910-006259 標準尺寸靜音滑鼠",
    "type": "standard",
    "rank": 18,
    "score": 83,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1090,
      "converted": 1090,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 910-006259 單件 NT$1,090，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；Bolt接收器需USB埠，Bluetooth需主機支援BLE。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/m650-611461.jpg?v=1761498503&width=1220",
    "buyUrl": "https://store.logitech.tw/products/m650",
    "buyLabel": "羅技台灣旗艦店（910-006259）",
    "specs": [
      "類型：一般平置靜音辦公滑鼠，Signature M650標準尺寸石墨灰910-006259；非M650 L大型或企業版",
      "握型／慣用手：標準中小手尺寸、左側快捷鍵，橡膠側握與柔軟拇指區；先試握",
      "連線：Logi Bolt USB接收器或Bluetooth低耗電，最遠10m依環境；同一配對通道，非Easy-Switch三裝置款",
      "感測器／解析度：羅技先進光學追蹤，額定400 DPI、最高4000 DPI；未公布晶片型號",
      "回報率：所查官方頁未標示，不以雙模連線推定延遲",
      "按鍵／滾輪：5鍵含前後側鍵与中鍵，SmartWheel逐行／快速慣性捲動；側鍵加滾輪水平捲動預設開啟，可用Options+調整",
      "供電／續航：1顆AA鹼性電池隨附；Bolt最長24個月、Bluetooth最長20個月，依使用條件",
      "系統／軟體：Bolt支援Windows10/11以上、macOS10.10以上、Linux、ChromeOS；BLE需macOS10.15以上，另支援iPadOS13.4、Android5以上；Options+限Windows/macOS",
      "尺寸：高 108.2 x 寬 61 x 深 38.8 mm",
      "重量：101.4 g",
      "隨附配件：無線滑鼠、Logi Bolt USB接收器、1顆AA電池、使用者文件"
    ],
    "description": "常用同一台電腦查資料，可用標準尺寸靜音滑鼠的兩顆側鍵切換上一頁、下一頁。SmartWheel 能逐行或快速捲動，可連藍牙，也附 Bolt 接收器。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/m650-signature-wireless-mouse", "https://store.logitech.tw/products/m650"],
    "pros": [
      "SmartWheel兼顧逐行與快速捲動，五鍵可在Options+自訂",
      "Bolt接收器與AA電池隨附",
      "官方列SilentTouch減少點擊噪音，適合共享工作空間"
    ],
    "cons": [
      "只有同一配對通道，Bluetooth與Bolt更換連線需重新配對",
      "側鍵／水平捲動與遊戲長按用途須先測設定，不當電競款",
      "台灣官方列一年有限硬體保固，101.4g不是極輕量"
    ],
    "bestFor": "主要固定一台電腦、喜歡標準小尺寸與安靜側鍵辦公操作的人。",
    "recommendation": "靜音辦公參考；先試握108.2mm機身並確認單裝置配對符合需求，若使用側鍵長按則先檢查水平捲動設定。",
    "releaseDate": "2022-01",
    "historicalLow": {
      "status": "found",
      "amount": 990,
      "currency": "TWD",
      "converted": 990,
      "sourceUrl": "https://store.logitech.tw/products/m650",
      "sourceTitle": "Logitech 羅技台灣旗艦店｜M650 黑色（910-006259）",
      "evidenceSnippet": "2026-12-04 至 12-27 共 24 天的羅技台灣旗艦店原頁紀錄均顯示 M650 910-006259 單件由 NT$1,090 特價至 NT$990，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "採台灣旗艦店同料號新品的可查公開低價，不計會員優惠、折價券、點數、刷卡回饋或贈品折價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"M650\" (issue OR problem)",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22M650%22%20(issue%20OR%20problem)"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"M650\" (問題 OR 故障 OR 連點)",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22M650%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E9%80%A3%E9%BB%9E)"
        }
      ]
    },
    "voltage": "1顆AA鹼性電池；所查官方頁未列額定V/A，不自行補市電或充電規格。",
    "warranty": "台灣官方列1年有限硬體保固，依原廠條款與購買憑證。",
    "tags": [
      "辦公",
      "靜音",
      "雙模",
      "AA電池",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-m720",
    "category": "mouse",
    "brand": "Logitech",
    "model": "M720",
    "name": "M720 Triathlon 黑色 910-004793 多工無線滑鼠",
    "type": "standard",
    "rank": 9,
    "score": 84,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 888,
      "converted": 888,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 本次無法確認原賣場的同款價格與供貨。保留先前參考價，購買前請向通路確認。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；接收器使用USB埠，藍牙則需主機支援BLE。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DSAR0S1900HRWXS/000001_1787591611.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSAR0S-1900HRWXS",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "類型：一般平置多工辦公無線滑鼠，M720 Triathlon黑色910-004793單品",
      "握型／慣用手：右手全尺寸掌心支撐、橡膠塗層；不據此保證消除手腕不適",
      "連線：Bluetooth Low Energy或Unifying 2.4GHz，最遠10m依環境；Easy-Switch三台設備",
      "感測器／解析度：高精準光學追蹤，官方列1000± DPI；未公布感測器晶片型號",
      "回報率：所查官方頁未標示，不以無線標準推定延遲",
      "按鍵／滾輪：8鍵，雙模式高速滾輪、左右傾斜及中鍵，設備切換鍵在側面",
      "供電／續航：1顆AA電池隨附，最長24個月依使用條件；額定電壓未標示",
      "系統／軟體：Unifying支援Windows10/11以上、macOS10.5以上、ChromeOS、Linux2.6+；BLE另支援Android5、iPadOS13.4以上；Windows/macOS用Options+自訂",
      "尺寸：高 115 x 寬 74 x 深 45 mm",
      "重量：135 g（含 AA 電池）",
      "隨附配件：M720滑鼠、Unifying接收器、1顆AA電池與使用者文件"
    ],
    "description": "工作桌上有三台電腦，可直接按滑鼠側邊的切換鍵換機。黑色全尺寸右手握把能承托掌心，雙模式高速滾輪還可左右傾斜，方便核對多欄報表。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/m720-triathlon.910-004793", "https://24h.pchome.com.tw/prod/DSAR0S-1900HRWXS"],
    "pros": [
      "側邊切換三台設備，無需翻到鼠底",
      "高速雙模式與左右傾斜滾輪，適合長文件及試算表",
      "台灣新品單支888元，AA電池隨附"
    ],
    "cons": [
      "跨Reddit與Mobile01已核八位左鍵異常連點或拖曳中斷",
      "135g含電池、右手輪廓，不適合所有手型與輕量偏好",
      "Unifying不是Logi Bolt，規劃共用接收器前須確認相容性"
    ],
    "bestFor": "需要在多台電腦之間切換、操作長文件與試算表的右手辦公使用者。",
    "recommendation": "多工辦公參考；先試握與確認設備作業系統，保留單品購買憑證，退換貨期間測試左鍵单擊及拖曳；八人網路回報不能換算故障率。",
    "releaseDate": "2016-09-28",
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
      "note": "本輪查M720的BigGo、飛比、PTT史低查詢及PChome原價；比價頁888/1290/1790是爬取現價，未還原帶日期且可購的完整歷史最低點。799私人賣場、腳貼/外殼配件、兩入/五入與鍵鼠套組折算均排除。PChome加購專頁888不作無條件史低；獨立單品本次也888仍只是現價，不推定史低。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-31",
      "summary": "M720 有跨 Reddit、Mobile01 的八位獨立使用者回報左鍵異常連點或持續拖曳時無法保持。",
      "issues": [
        {
          "title": "左鍵異常連點或拖曳中斷",
          "detail": "八位第一人稱回報來自四個原始討論頁、兩個網站，已逐人核對。部分在使用多年後出現，有人清理或維修後改善，不代表全部新品會故障，也不能由自選網路回報估算故障率。退換貨期宜測單擊、持續選取與拖曳，異常優先使用台灣售後，不建議因論壇教學自行拆焊影響保固。",
          "reportCount": 8,
          "sources": [
            {
              "platform": "Mobile01",
              "title": "羅技M720滑鼠連點 DIY換微動開關",
              "url": "https://www.mobile01.com/topicdetail.php?f=497&t=6406235"
            },
            {
              "platform": "Mobile01",
              "title": "請問有可以快速切換配對裝置的藍芽滑鼠嗎？",
              "url": "https://www.mobile01.com/topicdetail.php?f=497&t=5769430"
            },
            {
              "platform": "Reddit",
              "title": "Two and a half years: a normal life span for a M720 mouse?",
              "url": "https://www.reddit.com/r/logitech/comments/1aydrnj/two_and_a_half_years_a_normal_life_span_for_a/"
            },
            {
              "platform": "Reddit",
              "title": "M720 Click Issue. Recommendations?",
              "url": "https://www.reddit.com/r/logitech/comments/pdhoi6/m720_click_issue_recommendations/"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"M720\" \"double click\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22M720%22%20%22double%20click%22",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"M720\" \"連點\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22M720%22%20%22%E9%80%A3%E9%BB%9E%22",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "voltage": "1顆AA電池供電；來源未列額定V/A，不推定外接充電需求。",
    "warranty": "台灣官方列1年有限硬體保固，依原廠條款與購買憑證。",
    "tags": [
      "辦公",
      "多工",
      "三裝置",
      "AA電池",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-g502-hero",
    "category": "mouse",
    "brand": "Logitech",
    "model": "G502 HERO",
    "name": "G502 HERO 黑色 910-005473 有線滑鼠",
    "type": "standard",
    "rank": 16,
    "score": 84,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1290,
      "converted": 1290,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同G502 HERO／SKU 910-005473（既有單一版本）主商品區公開NT$1,290與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；需USB連接埠並保留線材移動空間。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/G502LIGHTSPEED_EC_-1.jpg?v=1770259313",
    "buyUrl": "https://store.logitech.tw/products/g502hero?variant=40018409127959",
    "buyLabel": "羅技台灣旗艦店（910-005473）",
    "specs": [
      "類型：一般平置有線電競滑鼠，G502 HERO黑色910-005473；現售官店改塑料線，非LIGHTSPEED或G502 X",
      "握型／慣用手：拇指側鍵與側墊造型；官方未列指定握型與手掌尺寸，建議實際試握",
      "連線：USB有線；台灣官方代理規格列2.1m線材，官店明示實品為塑料線",
      "感測器／解析度：HERO，100–25600 DPI；最高5組內建設定檔需韌體127.1.7",
      "回報率：USB 1000Hz；頻率不是實測端到端延遲",
      "按鍵／滾輪：11個可自訂按鍵，雙模式高速滾輪；LIGHTSYNC RGB單區",
      "供電／續航：USB有線供電，不需電池；所查來源未明列額定V/A",
      "系統／軟體：Windows7、macOS10.11或以上、ChromeOS與USB埠；進階設定使用Logitech G HUB",
      "尺寸：高 40 x 寬 75 x 深 131.2 mm",
      "重量：121 g（僅滑鼠）",
      "隨附配件：G502 HERO滑鼠、五個3.6g配重及收納盒、使用者文件"
    ],
    "description": "遊戲需要大量快捷鍵，又想自己調整滑鼠重量，這款黑色有線滑鼠有 11 顆可自訂按鍵和可調配重。雙模式滾輪能在分段與快速捲動間切換。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/g502-hero-gaming-mouse.910-005473", "https://store.logitech.tw/products/g502hero?variant=40018409127959"],
    "pros": [
      "11鍵自訂和雙模式滾輪兼顧遊戲快捷鍵與長文件",
      "可用五個配重調整重量與平衡",
      "台灣官方列兩年有限硬體保固"
    ],
    "cons": [
      "已核跨兩站六位同型號按鍵連點／保持中斷，歷史回報批次未全部識別",
      "121g未加配重已偏重，不適合追求極輕量者",
      "USB有線需整理線材；G HUB與內建模式設定要留意"
    ],
    "bestFor": "重視多鍵操作、慣用較重手感且可接受有線的遊戲與工作使用者。",
    "recommendation": "多鍵有線參考；試握確認拇指側鍵及重量，退換貨期間測單擊、拖曳與長按。歷史同型號回報不等於現售塑料線批次的故障率。",
    "releaseDate": "2018-10",
    "historicalLow": {
      "status": "found",
      "amount": 1290,
      "currency": "TWD",
      "converted": 1290,
      "sourceUrl": "https://store.logitech.tw/products/g502hero?variant=40018409127959",
      "sourceTitle": "羅技台灣網路旗艦店｜G502 HERO 黑色有線版（910-005473）",
      "evidenceSnippet": "2026-12-04 至 2026-12-28 間，21 個不同日期的旗艦店原頁記錄顯示 G502 HERO 黑色有線版 910-005473 單件由 NT$1,690 降至 NT$1,290，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "採台灣旗艦店同料號新品的歷日公開折扣，不含個人券、點數、信用卡回饋或贈品折價。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-31",
      "summary": "G502 HERO 有跨 PTT 與 Reddit 的六位獨立使用者回報按鍵異常連點或按住時中斷。",
      "issues": [
        {
          "title": "按鍵異常連點或保持中斷",
          "detail": "保守採六位同型號第一人稱回報，保固替換品與同人多次留言只計一次。現售官店已改塑料線，但回報者的線材／生產批次未逐筆確認，不能推定目前批次故障率；2020年的25K更新屬官方軟體升級。退換貨期間宜測單擊、拖曳與長按；異常優先找台灣售後，不把敲擊或自行拆焊當通用修復方法。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "PTT",
              "title": "[問題] 江子翠附近修滑鼠微動",
              "url": "https://www.ptt.cc/bbs/BigBanciao/M.1636585555.A.62D.html"
            },
            {
              "platform": "PTT",
              "title": "[公告] 公關帳號水桶",
              "url": "https://www.ptt.cc/bbs/PC_Shopping/M.1729069800.A.DAF.html"
            },
            {
              "platform": "Reddit",
              "title": "G502 Hero Double Click issue",
              "url": "https://www.reddit.com/r/LogitechG/comments/cxm3vh/g502_hero_double_click_issue/"
            },
            {
              "platform": "Reddit",
              "title": "G502 Hero double clicking issue",
              "url": "https://www.reddit.com/r/LogitechG/comments/hg2woh/g502_hero_double_clicking_issue/"
            },
            {
              "platform": "Reddit",
              "title": "Logitech G502 Hero double-click issue",
              "url": "https://www.reddit.com/r/LogitechG/comments/kng7no/logitech_g502_hero_doubleclick_issue/"
            },
            {
              "platform": "Reddit",
              "title": "G502 Hero Double-click issue",
              "url": "https://www.reddit.com/r/LogitechG/comments/15f4fea/g502_hero_doubleclick_issue/"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"G502 HERO\" (double click OR issue)",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22G502%20HERO%22%20(double%20click%20OR%20issue)"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"G502 HERO\" (連點 OR 故障 OR 問題)",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22G502%20HERO%22%20(%E9%80%A3%E9%BB%9E%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%95%8F%E9%A1%8C)"
        }
      ]
    },
    "voltage": "USB有線供電；官方與官店所查頁未列額定V/A，不能自行推定外接充電器或市電規格。",
    "warranty": "台灣官方列2年有限硬體保固，依原廠條款與購買憑證。",
    "tags": [
      "電競",
      "有線",
      "多鍵",
      "配重",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-g304",
    "category": "mouse",
    "brand": "Logitech",
    "model": "G304",
    "name": "G304 LIGHTSPEED 白色 910-005294 無線滑鼠",
    "type": "standard",
    "rank": 24,
    "score": 82,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 990,
      "converted": 990,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同G304／SKU 910-005294（白）主商品區公開NT$990與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；需可用USB埠安置LIGHTSPEED接收器，留意接收器與其他無線設備位置。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/g304-lightspeed-623471.jpg?v=1748793663&width=1220",
    "buyUrl": "https://store.logitech.tw/products/g304?variant=40018407981079",
    "buyLabel": "羅技台灣旗艦店（910-005294）",
    "specs": [
      "類型：一般平置無線電競滑鼠，原G304 LIGHTSPEED白色910-005294，非G304 X SUPERLIGHT",
      "握型／慣用手：精巧平置造型；官方未列指定握型、慣用手與手掌尺寸，側鍵可達性請實際試握",
      "連線：LIGHTSPEED無線USB接收器；接收器可收納於滑鼠",
      "感測器／解析度：HERO光學感應器，200–12000 DPI，1組內建設定檔",
      "回報率：1000Hz；回報頻率不等於實測端到端延遲",
      "按鍵／滾輪：6個可自訂按鈕，含中鍵、DPI及兩側鍵；機械按鈕張力系統",
      "供電／續航：1顆3號AA電池，遊戲模式最長250小時，省電模式日常使用最長約9個月；實際依設定與使用情況",
      "系統／軟體：Windows7、macOS10.13或以上、ChromeOS及USB埠；進階設定用Logitech G HUB",
      "尺寸：高 38.2 x 寬 62.1 x 長 116.6 mm",
      "重量：99 g",
      "隨附配件：G304滑鼠、LIGHTSPEED USB接收器與使用者文件；現行官網包裝清單未另列電池或延長線"
    ],
    "description": "喜歡用一般電池的玩家可選白色六鍵無線滑鼠，一顆 AA 電池就能供電。帶去外地打遊戲時，LIGHTSPEED 接收器可收進機身，減少遺失機會。",
    "descriptionSources": ["https://store.logitech.tw/products/g304?variant=40018407981079"],
    "pros": [
      "台灣官店版本，原廠列兩年有限硬體保固",
      "AA供電免充電等待，USB接收器可收納",
      "HERO感應器、六鍵自訂及1000Hz規格完整"
    ],
    "cons": [
      "已核實跨PTT與Reddit六位使用者按鍵連點，需重視退換貨測試及保固",
      "99g較新世代極輕量競技款重，手大者先試握",
      "需占用USB接收器埠；無線環境與電池狀況仍可能影響使用"
    ],
    "bestFor": "預算有限、願意使用AA電池並保留保固憑證的無線遊戲入門者。",
    "recommendation": "入門無線電競參考；先確認116.6mm長度是否合手，試用單擊與持續拖曳，出現連點直接找售後，勿把G304 X的改版規格套用本款。",
    "releaseDate": "2018-05",
    "historicalLow": {
      "status": "found",
      "amount": 799,
      "currency": "TWD",
      "converted": 799,
      "sourceUrl": "https://store.logitech.tw/products/g304?variant=40018407981079",
      "sourceTitle": "羅技台灣旗艦店｜Logitech G304",
      "evidenceSnippet": "2026-11-12 查核 羅技台灣旗艦店 商品 910-005294（Logitech G304），當時可下單，公開單件價 NT$799。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限白色 910-005294 單品。未能驗證 688、599、479 元舊文的同版供貨及優惠條件。採本站歷次查核中可驗證的同款新品低點，未另扣個人券、點數或信用卡回饋。原頁售價會隨活動變動。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-31",
      "summary": "G304 有跨 PTT 與 Reddit 的六位獨立使用者回報按鍵異常連點；替換機及同一人多支不重複計數。",
      "issues": [
        {
          "title": "按鍵異常連點",
          "detail": "保守採六位獨立使用者的原始G304第一人稱回報，替換機與同一人多支只算一次。這不是故障率估算；斷線、休眠、電池套筒及滾輪老化不合併。建議保留購買憑證，在退換貨期間測試單擊及拖曳，出現異常優先走原廠售後；不把網友噴油、吹氣或自行拆焊作為通用安全修復建議。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "PTT",
              "title": "[閒聊] 羅技G304滑鼠常常瞬斷的問題",
              "url": "https://www.ptt.cc/bbs/Key_Mou_Pad/M.1709636091.A.5A3.html"
            },
            {
              "platform": "PTT",
              "title": "Re: [滑鼠] 羅技 G304 首發拆解 & 改裝",
              "url": "https://www.ptt.cc/bbs/Key_Mou_Pad/M.1609601887.A.17E.html"
            },
            {
              "platform": "PTT",
              "title": "[心得] G304滑鼠連點，不用換微動開關，WD40搞定",
              "url": "https://www.ptt.cc/bbs/PC_Shopping/M.1689938296.A.A0C.html"
            },
            {
              "platform": "PTT",
              "title": "[心得] 羅技G304 RMA完整心得 ft. SSR客服 (圖多",
              "url": "https://www.ptt.cc/bbs/PC_Shopping/M.1676135808.A.1F4.html"
            },
            {
              "platform": "Reddit",
              "title": "~200 Rs. DIY Fix for Double click issue",
              "url": "https://www.reddit.com/r/IndianGaming/comments/1h0e70g/200_rs_diy_fix_for_double_click_issue/"
            },
            {
              "platform": "Reddit",
              "title": "Double click issue on Logitech G304 wireless",
              "url": "https://www.reddit.com/r/IndianGaming/comments/p59d12/double_click_issue_on_logitech_g304_wireless/"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"G304\" (double click OR issue)",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22G304%22%20(double%20click%20OR%20issue)"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"G304\" (連點 OR 故障 OR 問題)",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22G304%22%20(%E9%80%A3%E9%BB%9E%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%95%8F%E9%A1%8C)"
        }
      ]
    },
    "voltage": "1顆AA電池供電、USB接收器接電腦；所查官頁未列額定V/A，不推定外接充電器或市電插頭需求。",
    "warranty": "台灣官方列2年有限硬體保固，依原廠條款及購買憑證。",
    "tags": [
      "電競",
      "無線",
      "AA電池",
      "入門",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-g102-lightsync",
    "category": "mouse",
    "brand": "Logitech",
    "model": "G102",
    "name": "G102 LIGHTSYNC 第二代 莫蘭紫 910-005856 有線滑鼠",
    "type": "standard",
    "rank": 23,
    "score": 80,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 499,
      "converted": 499,
      "basis": "retailer_current",
      "confidence": "2026-12-26 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 G102 莫蘭紫 910-005856 單件公開價 NT$499。未計個人折價券或點數。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；以USB接電腦，桌面須留線材移動空間。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/g102-rgb-650925.jpg?v=1737302398&width=1220",
    "buyUrl": "https://store.logitech.tw/products/g102?variant=40018407653399",
    "buyLabel": "羅技台灣旗艦店（910-005856）",
    "specs": [
      "類型：一般平置有線電競滑鼠，G102 LIGHTSYNC第二代莫蘭紫910-005856，非Prodigy",
      "握型／慣用手：一般平置握持；官方未列指定握型與手掌尺寸，側鍵可達性需實際試握",
      "連線：USB有線，連接線2.1m；無無線接收器或Bluetooth",
      "感測器／解析度：遊戲級感應器（晶片型號未標示），可調200–8000 DPI",
      "回報率：USB 1000Hz；這是回報頻率，不等於實測端到端延遲",
      "按鍵／滾輪：6個可自訂按鈕、一般滾輪，LIGHTSYNC RGB；非高速自由捲動輪",
      "供電／續航：USB有線供電、無需電池；所查官方頁未標示額定V/A與功耗",
      "系統／軟體：Windows7、macOS10.13或以上、ChromeOS與USB埠；進階自訂採G HUB，勿套舊Prodigy的LGS設定相容性",
      "尺寸：高 38.2 x 寬 62.1 x 長 116.6 mm",
      "重量：85 g",
      "隨附配件：G102 LIGHTSYNC滑鼠及使用者文件"
    ],
    "description": "想讓桌面燈光搭配莫蘭紫滑鼠，可自行設定第二代 LIGHTSYNC RGB 燈效。六個按鍵能指派常用指令，2.1 公尺 USB 線方便連接桌機。",
    "descriptionSources": ["https://store.logitech.tw/products/g102?variant=40018407653399"],
    "pros": [
      "499元官店入門價、台灣兩年有限硬體保固",
      "有線不需充電或更換電池，六鍵可自訂",
      "85g本體、LIGHTSYNC RGB選項"
    ],
    "cons": [
      "需安排2.1m線材，無無線使用模式",
      "有第二代按鍵與G HUB候選負評；本輪未達六人兩站同一問題門檻，不代表零故障",
      "非極輕量新世代競技款，也沒有辦公高速滾輪"
    ],
    "bestFor": "預算有限、可接受有線並需要側鍵與RGB的遊戲入門者。",
    "recommendation": "入門電競參考：先試握與單擊／拖曳，保留台灣購買憑證；不要把Prodigy版本的規格或故障數直接套給本筆第二代。",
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
      "note": "本輪查G102莫蘭紫5856的BigGo、iFG、3CTown、順發與PTT價格。BigGo iFG紫色近一年紀錄僅499，原通路現已售完且未建立過往可購庫存；3CTown480及順發499為現價、非帶日期史低。PTT 2021年G102 88元未在正文確定紫色／SKU，不能跨色版本採用。499為本次官店選色現價，不宣称史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"G102\" \"LIGHTSYNC\" (double click OR issue)",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22G102%22%20%22LIGHTSYNC%22%20(double%20click%20OR%20issue)"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"G102\" \"LIGHTSYNC\" (連點 OR 故障 OR 問題)",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22G102%22%20%22LIGHTSYNC%22%20(%E9%80%A3%E9%BB%9E%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%95%8F%E9%A1%8C)"
        }
      ]
    },
    "voltage": "USB有線供電；所查官方資料未標明額定V/A，不推定充電器或插頭需求。",
    "warranty": "台灣官方列2年有限硬體保固，依台灣原廠條款與購買憑證。",
    "tags": [
      "電競",
      "有線",
      "RGB",
      "入門",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-mx-vertical",
    "category": "mouse",
    "brand": "Logitech",
    "model": "MX Vertical",
    "name": "MX Vertical 石墨灰 910-005450 充電式垂直滑鼠",
    "type": "vertical",
    "rank": 11,
    "score": 83,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2990,
      "converted": 2990,
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對同版本單件報價與購買條件",
      "note": "iOPEN Mall 羅技官方旗艦館 石墨灰 MX Vertical（910-005450）單件 NT$2,990，預計 3 天出貨。未扣登入領券或滿額優惠。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；自行配對與USB充電，垂直握姿須試握適應。"
    },
    "image": "https://mall.iopenmall.tw/website/uploads_product/website_34053/P3405304870665_1_94876337.jpg?hash=97447",
    "buyUrl": "https://mall.iopenmall.tw/034053/index.php?action=product_detail&prod_no=P3405304870665",
    "buyLabel": "iOPEN Mall 羅技官方旗艦館（910-005450）",
    "specs": [
      "類型：57°垂直人體工學滑鼠，石墨灰910-005450，非Lift或軌跡球",
      "握型／慣用手：右手握手姿勢；舒適度取決於手型與桌面高度，需試握，不保證改善醫療症狀",
      "連線：Unifying USB接收器、Bluetooth低耗電4.2或USB-C有線；Easy-Switch最多3台與Logitech Flow",
      "感測器／解析度：高精度光學，額定1000／1600 DPI，可調400–4000 DPI、50 DPI步長",
      "回報率：所查官方資料未標示，不由DPI或連線型態推定實測延遲",
      "按鍵／滾輪：4個可自訂控制（前進、後退、DPI、中鍵）及左右鍵；精確滾輪，非MagSpeed",
      "供電／續航：內建240 mAh充電式鋰電池、USB-C充電，最長4個月依使用條件；額定V/A未標示",
      "系統／軟體：Windows10/11、macOS10.15、ChromeOS、Linux；Bluetooth另支援iPadOS13.4以上；Windows/macOS可用Logi Options+",
      "尺寸：高 120 x 寬 79 x 深 78.5 mm",
      "重量：125 g",
      "隨附配件：滑鼠、Unifying USB接收器、USB-A轉USB-C充電連接線、使用者文件"
    ],
    "description": "想把右手改成接近握手的姿勢，這款石墨灰垂直滑鼠採 57 度傾角。可在三台裝置間切換，平常無線操作，也能接 USB-C 線邊用邊充。",
    "descriptionSources": [
      "https://mall.iopenmall.tw/034053/index.php?action=product_detail&prod_no=P3405304870665",
      "https://www.logitech.com/zh-tw/shop/p/mx-vertical-ergonomic-mouse.910-005450"
    ],
    "pros": [
      "隨附Unifying接收器與A轉C線，支援無線及有線使用",
      "三裝置切換與Flow辦公工作流程",
      "內建充電電池，官方最長4個月續航"
    ],
    "cons": [
      "左鍵異常連點／拖曳中斷已達六人兩站查核門檻，耐用性風險要納入",
      "右手專用且垂直握姿需要適應，不是左右手通用",
      "現行台灣官網与舊官方PDF重量／軸標不同；無MagSpeed高速滾輪"
    ],
    "bestFor": "願意試握垂直角度、需要三裝置與有線備援的右手辦公使用者。",
    "recommendation": "垂直充電型參考：先確認握感與尺寸，再把已達門檻的左鍵可靠性回報列入取捨。優先使用台灣保固與退換貨期測試，不以人体工學名義承諾醫療效果。",
    "releaseDate": "2018-09",
    "historicalLow": {
      "status": "found",
      "amount": 2490,
      "currency": "TWD",
      "converted": 2490,
      "sourceUrl": "https://store.logitech.tw/products/vertical",
      "sourceTitle": "Logitech 羅技台灣旗艦店｜MX Vertical （910-005450）",
      "evidenceSnippet": "2026-12-04 至 12-27 共 24 天的羅技台灣旗艦店原頁紀錄均顯示 MX Vertical 910-005450 單件由 NT$2,990 特價至 NT$2,490，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "採台灣旗艦店同料號新品的可查公開低價，不計會員優惠、折價券、點數、刷卡回饋或贈品折價。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-31",
      "summary": "MX Vertical 有跨 Reddit、iFixit 的六位独立使用者回報左鍵異常連點或持續拖曳時自行鬆開。",
      "issues": [
        {
          "title": "左鍵異常連點或拖曳中斷",
          "detail": "已核對六位第一人稱同型號回報；部分作者更換滑鼠或微動後改善，也有人替換機再次出現。這是回報集合而非故障率估算，不推定所有新品或地域批次都會發生。建議在退換貨期間測試持續選取、拖曳和單擊，異常時優先向台灣售後處理，勿因網路教學自行拆焊影響保固。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "MX Vertical mouse issues",
              "url": "https://www.reddit.com/r/logitech/comments/148fo27/mx_vertical_mouse_issues/"
            },
            {
              "platform": "Reddit",
              "title": "Logitech MX Vertical Mouse Intermittent Left",
              "url": "https://www.reddit.com/r/logitech/comments/17av6vm/logitech_mx_vertical_mouse_intermittent_left/"
            },
            {
              "platform": "Reddit",
              "title": "Logi MX Vertical Mouse Left Click Acting Weird",
              "url": "https://www.reddit.com/r/LogitechG/comments/ql05u5/logi_mx_vertical_mouse_left_click_acting_weird/"
            },
            {
              "platform": "Reddit",
              "title": "Do not buy MX Vertical",
              "url": "https://www.reddit.com/r/logitech/comments/1ja2xsx/do_not_buy_mx_vertical/"
            },
            {
              "platform": "iFixit",
              "title": "Logitech MX Vertical Left and Right Mouse Button Microswitch Replacement",
              "url": "https://www.ifixit.com/Guide/Logitech+MX+Vertical+Left+and+Right+Mouse+Button+Microswitch+Replacement/138168"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"MX Vertical\" (problem OR failure)",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22MX%20Vertical%22%20(problem%20OR%20failure)"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MX Vertical\" (故障 OR 問題 OR 連點)",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22MX%20Vertical%22%20(%E6%95%85%E9%9A%9C%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E9%80%A3%E9%BB%9E)"
        }
      ]
    },
    "voltage": "USB-C充電／內建240 mAh鋰電池；所查官方資料未標明額定V/A，不猜測。",
    "warranty": "羅技台灣列 1 年有限硬體保固，請留存 iOPEN Mall 羅技官方旗艦館購買憑證，實際受理依原廠條款。",
    "tags": [
      "辦公",
      "垂直滑鼠",
      "右手",
      "USB-C充電",
      "多裝置",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-lift",
    "category": "mouse",
    "brand": "Logitech",
    "model": "Lift",
    "name": "Lift 珍珠白 910-006483 右手人體工學垂直滑鼠",
    "type": "vertical",
    "rank": 8,
    "score": 87,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2490,
      "converted": 2490,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 910-006483 單件 NT$2,490，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；自行裝入電池與配對，垂直握姿需要適應與實際試握。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/Lift_FOB_Top_Off_White.png?v=1773626475&width=1220",
    "buyUrl": "https://store.logitech.tw/products/lift?variant=40213292711959",
    "buyLabel": "羅技台灣旗艦店（910-006483）",
    "specs": [
      "類型：57°垂直人體工學滑鼠，珍珠白910-006483右手一般版，非左手／Mac／Business版",
      "握型／慣用手：右手握手姿勢，官方定位小至中型手掌；舒適度需實際試握，不保證改善醫療症狀",
      "連線：Bluetooth低耗電或隨附Logi Bolt USB接收器；最多3台裝置與Logitech Flow",
      "感測器／解析度：羅技先進光學追蹤，額定1000 DPI、可調400–4000 DPI、100 DPI步長",
      "回報率：所查官方頁未標示，不由Bluetooth或DPI推定實測延遲",
      "按鍵／滾輪：6按鈕含前進／後退與中鍵；SmartWheel支援逐行精準與快速捲動",
      "供電／續航：隨附1顆AA電池，最長24個月、依使用條件；所查官方頁未明示額定V",
      "系統／軟體：Windows10/11、macOS10.15、ChromeOS、Linux；藍牙另支援iPadOS14、Android8以上；Windows/macOS選用Logi Options+",
      "尺寸：高 108 x 寬 70 x 深 71 mm",
      "重量：125 g",
      "隨附配件：Lift滑鼠、Logi Bolt USB接收器、1顆AA電池、快速入門指南"
    ],
    "description": "小到中等手掌想試垂直握法，可選珍珠白右手版。57 度握角搭配一顆 AA 電池，附 Bolt 接收器也支援藍牙，能輪流操作三台裝置。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/lift-vertical-ergonomic-mouse.910-006483", "https://store.logitech.tw/products/lift?variant=40213292711959"],
    "pros": [
      "小至中型手掌的垂直握姿選項",
      "附Bolt接收器並支援藍牙、最多3台裝置",
      "AA電池最長24個月，台灣一年有限硬體保固"
    ],
    "cons": [
      "大手或偏好低趴握姿者可能不合用，建議試握",
      "白色軟質握把有染色候選回報，需注意清潔且避免自行使用強力清潔劑",
      "不是充電型；未公布回報率，不適合據此承諾競技低延遲"
    ],
    "bestFor": "小至中型右手、希望比較垂直握姿並在多台電腦間辦公的人。",
    "recommendation": "辦公垂直型參考：先試握57°角度與側鍵位置。需要較大握持空間可比較MX Vertical；左手者不可買本筆右手白色版。",
    "releaseDate": "2022-04",
    "historicalLow": {
      "status": "found",
      "amount": 1890,
      "currency": "TWD",
      "converted": 1890,
      "sourceUrl": "https://store.logitech.tw/products/lift?variant=40213292711959",
      "sourceTitle": "羅技台灣旗艦店｜Logitech Lift",
      "evidenceSnippet": "2026-12-20 查核 羅技台灣旗艦店 商品 910-006483（Logitech Lift），同款新品公開單件價 NT$1,890，當時可下單。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限右手珍珠白版本，不採其他慣用手、顏色或跨區賣場。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Logitech Lift\" \"white\" problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Logitech%20Lift%22%20%22white%22%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Lift\" 羅技 (故障 OR 連點 OR 問題)",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Lift%22%20%E7%BE%85%E6%8A%80%20(%E6%95%85%E9%9A%9C%20OR%20%E9%80%A3%E9%BB%9E%20OR%20%E5%95%8F%E9%A1%8C)"
        }
      ]
    },
    "voltage": "1顆AA電池；所查官方頁未明示額定V，不推定任意電池種類相容。",
    "warranty": "台灣官方規格列1年有限硬體保固，依原廠條款與台灣購買憑證辦理。",
    "tags": [
      "辦公",
      "垂直滑鼠",
      "右手",
      "小中手",
      "Logi Bolt",
      "多裝置",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-m240",
    "category": "mouse",
    "brand": "Logitech",
    "model": "M240",
    "name": "M240 珍珠白 910-007126 靜音藍牙滑鼠（不附接收器）",
    "type": "standard",
    "rank": 25,
    "score": 80,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 629,
      "converted": 629,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "良興 M240 珍珠白 910-007126 單件 NT$629，頁面列 1 年有限硬體保固，未扣入會優惠。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；自行裝入電池並透過藍牙配對。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/m240-432654.jpg?v=1729181288&width=1220",
    "buyUrl": "https://www.eclife.com.tw/keyboard/moreinfo_195210.htm",
    "buyLabel": "良興購物網（910-007126）",
    "specs": [
      "類型：標準型靜音藍牙滑鼠，珍珠白910-007126、不附接收器一般版",
      "握型／慣用手：緊湊左右對稱外形，官方明示可供左右手使用；掌握是否舒適需實際試握",
      "連線：Bluetooth低耗電；另相容Logi Bolt USB接收器但未隨附，不相容其他羅技USB接收器",
      "感測器／解析度：光學追蹤，額定1000 DPI，可調400–4000 DPI、100 DPI步長",
      "回報率：所查官方頁未標示，不由Bluetooth或DPI推定實測延遲",
      "按鍵／滾輪：3按鈕（左右、中鍵）；2D機械式逐行滾輪、SilentTouch",
      "供電／續航：1顆AA電池，最長18個月、依使用條件；所查官方頁未明示額定V",
      "系統／軟體：Windows10/11、macOS11、iPadOS14、ChromeOS、Linux、Android9以上及HID藍牙滑鼠支援；當前官規列Windows/macOS選用Logi Options+",
      "尺寸：高 99 x 寬 60 x 深 39 mm",
      "重量：73.8 g",
      "隨附配件：滑鼠、預裝1顆AA電池、使用者文件；不附Logi Bolt接收器"
    ],
    "description": "筆電的 USB 孔已接滿周邊，可直接用藍牙配對這顆珍珠白靜音滑鼠。左右手都能用小巧的對稱外殼，這個版本沒有隨附接收器。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/m240-silent-bluetooth-mouse.910-007126", "https://www.eclife.com.tw/keyboard/moreinfo_195210.htm"],
    "pros": [
      "緊湊左右對稱外形，左右手皆可選用",
      "藍牙配對不需接收器，AA電池最長18個月",
      "良興明列珍珠白料號 910-007126 與一年有限硬體保固"
    ],
    "cons": [
      "不附Logi Bolt接收器；需接收器連線者另計預算",
      "切換不同電腦需重新配對，不是Easy-Switch多裝置款",
      "三鍵配置無側鍵；游標追蹤与藍牙穩定性需看使用表面、電腦與無線環境"
    ],
    "bestFor": "預算有限、希望空出USB埠且偏好小型靜音滑鼠的左右手筆電使用者。",
    "recommendation": "入門藍牙参考：先確認電腦支援HID藍牙滑鼠，再比較三鍵及小型外形是否合用。需要在多台裝置間快速切換者看M350S或M750；不要將入門藍牙鼠視為競技低延遲方案。",
    "releaseDate": "2023-05-12",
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
      "note": "實查台灣旗艦店、FindPrice比價與Reddit PCPartsUK的英國價格歷史候選。英國白色11.99英鎊表格為機器人转述，未还原台灣7126原始零售歷史；台灣比價含不同顏色、兩入組、平輸與未明SKU現價，沒有獨立確認同版日期最低點。629是本次已選白色的官店現價，非史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"M240\" Logitech (issue OR problem OR failure)",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22M240%22%20Logitech%20(issue%20OR%20problem%20OR%20failure)"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"M240\" 羅技 (問題 OR 故障 OR 災情)",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22M240%22%20%E7%BE%85%E6%8A%80%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85)"
        }
      ]
    },
    "voltage": "1顆AA電池；所查台灣官方頁未明示額定V，不猜測任意電池種類相容。",
    "warranty": "台灣官方規格列1年有限硬體保固，依原廠條款與台灣購買憑證辦理。",
    "tags": [
      "辦公",
      "台灣公司貨",
      "靜音",
      "Bluetooth",
      "左右手",
      "AA電池"
    ]
  },
  {
    "id": "mouse-logitech-m190",
    "category": "mouse",
    "brand": "Logitech",
    "model": "M190",
    "name": "M190 木炭黑 910-005916 全尺寸無線滑鼠",
    "type": "standard",
    "rank": 27,
    "score": 78,
    "budget": "value",
    "channel": "tw",
    "description": "手掌較大、習慣整個掌心靠著滑鼠，這款木炭黑全尺寸機身適合中大手。外型左右對稱，共用電腦時左右手都能操作，隨附 2.4 GHz USB 接收器。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DCAN8J-A900AW0RT"],
    "pros": [
      "三鍵配置簡單，左右對稱外形",
      "隨附AA電池與專用接收器，最長18個月續航",
      "木炭黑台灣公司貨，原廠提供一年有限硬體保固"
    ],
    "cons": [
      "不支援Unifying，接收器不能當其他鍵鼠的共用接收器",
      "沒有藍牙或多裝置Easy-Switch；電腦需有合適USB連接埠",
      "Options+電量與進階功能未獲所查官規支援；較大外形不一定合小手"
    ],
    "bestFor": "只要基本指標與三鍵操作、偏好全尺寸外形的左右手辦公使用者。",
    "recommendation": "低預算全尺寸參考：以手型和三鍵是否足夠為選購重點。妥善保存專用接收器；需要Bluetooth、側鍵、多裝置或靜音規格者比較其他款，不把它當電競性能鼠。",
    "tags": [
      "辦公",
      "台灣公司貨",
      "全尺寸",
      "左右手",
      "AA電池"
    ],
    "price": {
      "currency": "TWD",
      "amount": 399,
      "converted": 399,
      "basis": "retailer_current",
      "confidence": "2026-12-29 核對 PChome M190 黑色主商品與羅技台灣料號",
      "note": "2026-12-29 PChome 羅技 M190 黑色單件 NT$399，未扣個人券、登記贈品或信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；自行裝電池並插入原隨附接收器。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DCAN8JA900AW0RT/000001_1600920069.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCAN8J-A900AW0RT",
    "buyLabel": "PChome 24h｜木炭黑",
    "specs": [
      "類型：標準型全尺寸無線滑鼠，木炭黑910-005916",
      "握型／慣用手：左右對稱、中至大型手掌外形；掌握是否舒適需依實際手型試用",
      "連線：2.4GHz羅技超小型USB接收器；滑鼠和接收器均不支援Unifying，未標示Bluetooth",
      "感測器／解析度：光學追蹤，1000 DPI",
      "回報率：所查官方頁未標示，不由無線宣傳推定零延遲",
      "按鍵／滾輪：3按鈕、逐行精確滾輪，未標示可自訂側鍵",
      "供電／續航：1顆AA电池，最長18個月；所查官方頁未明示額定V",
      "系統／軟體：Windows10/11、macOS10.10、ChromeOS、Linux；所查官規未列Options+進階自訂支援",
      "尺寸：高 115.4 x 寬 66.1 x 深 40.3 mm",
      "重量：含電池 89.9 g",
      "隨附配件：無線滑鼠、預先安裝1顆AA電池、羅技超小型接收器、使用說明書"
    ],
    "voltage": "1顆AA電池；所查官方頁未明示額定V，不自行推定任意電池種類相容。",
    "warranty": "台灣官方規格列1年有限硬體保固，依台灣原廠條款和購買憑證辦理。",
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
      "note": "實查台灣店頁、FindPrice、Pangoly及BuyWisely原頁。Pangoly最低USD17.99為Mid Grey非木炭黑；BuyWisely澳洲黑色歷史AUD10.98對應910-005913而非台灣5916；台灣比價含九成五新、配件與未明SKU／日期，未取得合格同SKU公開史低。399僅是查核現價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"M190\" (issue OR problem OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22M190%22%20(issue%20OR%20problem%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"M190\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22M190%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-m750",
    "category": "mouse",
    "brand": "Logitech",
    "model": "M750",
    "name": "Signature Plus M750 石墨黑 910-007440 一般尺寸多工靜音滑鼠",
    "type": "standard",
    "rank": 7,
    "score": 86,
    "budget": "mid",
    "channel": "tw",
    "description": "一般尺寸的石墨黑靜音滑鼠可切換三台裝置，適合一邊用桌機整理資料、一邊查筆電。六鍵配置帶前後側鍵，SmartWheel 可快速捲動長網頁。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/m750-signature-plus-wireless-mouse", "https://store.logitech.tw/products/m750"],
    "pros": [
      "三裝置切換，Bluetooth／Bolt兩種連線",
      "SmartWheel 精準逐行與快速捲動，配備側鍵及 DPI 鍵",
      "隨附Bolt接收器與AA電池，台灣一年有限硬體保固"
    ],
    "cons": [
      "SmartWheel 不等於 MX 系列 MagSpeed 磁性無段滾輪",
      "側鍵外形偏右手，與大手L版尺寸不同",
      "本批見零星左鍵、Options+設定及表面追蹤抱怨，未達同一版本跨兩站六人門檻"
    ],
    "bestFor": "需要在工作與個人電腦之間切換、重視靜音及側鍵的一般手型辦公使用者。",
    "recommendation": "中階辦公參考：想要多裝置切換而不需要雙滾輪，可選此一般尺寸版。先比手型與M750 L差異，並確認公司電腦可用Options+；不因相同M750字樣採用AI版或不明低價仿品。",
    "tags": [
      "辦公推薦",
      "台灣公司貨",
      "一般尺寸",
      "三裝置切換",
      "SmartWheel"
    ],
    "price": {
      "currency": "TWD",
      "amount": 1390,
      "converted": 1390,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 910-007440 單件 NT$1,390，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；自行安裝電池、配對接收器或藍牙與選用Options+。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/High_Resolution_PNG-M750_Medium_Graphite_Top-1.png?v=1761498454&width=1220",
    "buyUrl": "https://store.logitech.tw/products/m750",
    "buyLabel": "羅技台灣旗艦店（910-007440）",
    "specs": [
      "類型：標準型辦公滑鼠，Signature Plus M750 一般尺寸石墨黑910-007440；非M750 L／AI Edition",
      "握型／慣用手：流線型外形、橡膠側條及拇指區域，側鍵配置偏右手；一般尺寸建議先試握",
      "連線：Bluetooth 低耗電、Logi Bolt USB接收器；Easy-Switch三裝置切換",
      "感測器／解析度：羅技先進光學追蹤，400–4000 DPI",
      "回報率：所查官方規格未標示，不以DPI推定延遲",
      "按鍵／滾輪：6按鈕（左右鍵、前後側鍵、滾輪中鍵、DPI鍵）；SmartWheel逐行／快速捲動，非MagSpeed",
      "供電／續航：1顆隨附AA電池；Bolt最長24個月、Bluetooth最長20個月；所查官方頁未標示額定V",
      "系統／軟體：Bolt支援Windows10/11、macOS10.10、Linux、ChromeOS；Bluetooth需macOS10.15，另支援iPadOS13.4／Android5.0；Options+自訂限Windows/macOS",
      "尺寸：高 107.19 x 寬 61.8 x 深 37.8 mm",
      "重量：101.2 g",
      "隨附配件：無線滑鼠、Logi Bolt USB接收器、1顆AA電池、使用者文件"
    ],
    "voltage": "1顆AA電池供電；所查官方頁未明示額定V，不自行補填電池電壓或任意化學種類相容。",
    "warranty": "台灣官方規格列1年有限硬體保固，依購買憑證及台灣原廠條款辦理。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1290,
      "currency": "TWD",
      "converted": 1290,
      "sourceUrl": "https://store.logitech.tw/products/m750",
      "sourceTitle": "羅技台灣網路旗艦店｜M750 一般尺寸石墨黑（910-007440）",
      "evidenceSnippet": "2026-11-02 及 11-03 的旗艦店原頁記錄均顯示 M750 一般尺寸石墨黑（910-007440）單件由 NT$1,490 降至 NT$1,290，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "採台灣旗艦店同色同料號新品的歷日折扣，未計個人券、點數、刷卡回饋或贈品折價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"M750\" Logitech (issue OR problem OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22M750%22%20Logitech%20(issue%20OR%20problem%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"M750\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22M750%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-mx-ergo-s",
    "category": "mouse",
    "brand": "Logitech",
    "model": "MX Ergo S",
    "name": "MX Ergo S 910-007262 右手拇指無線軌跡球",
    "type": "trackball",
    "rank": 12,
    "score": 88,
    "budget": "premium",
    "description": "桌面擺滿文件時，右手拇指轉動軌跡球就能移動游標。金屬底板可讓機身傾斜 20 度，還能切換兩台裝置，內建電池可充電。",
    "descriptionSources": [
      "https://mall.iopenmall.tw/034053/index.php?action=product_detail&prod_no=P3405309151673",
      "https://www.logitech.com/zh-tw/shop/p/mx-ergo-s-wireless-trackball-mouse.910-007262"
    ],
    "pros": [
      "20° 可調傾角與精準模式，提供不同右手擺位",
      "Bluetooth／Bolt 並可切換兩台裝置，附 Bolt 接收器",
      "USB-C 充電最長四個月；台灣官方一年有限硬體保固"
    ],
    "cons": [
      "不含充電線；只有兩裝置切換，並無 MagSpeed 無段高速滾輪",
      "含金屬底板 259 g，體積較大且限右手拇指操作",
      "本批有中鍵切通道與表面觸感個別回報，未達相同問題跨兩站六人門檻"
    ],
    "bestFor": "桌面移動空間有限、右手且願意適應拇指軌跡球的長時間辦公使用者。",
    "recommendation": "辦公軌跡球推薦：先試握拇指球位置及傾角。若需要三台快速切換或無段高速捲動，這款並不具備；機身不移動不代表可治療或避免手腕不適。",
    "tags": [
      "辦公推薦",
      "台灣公司貨",
      "軌跡球",
      "20°傾角",
      "兩裝置切換"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2490,
      "converted": 2490,
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對同版本單件報價與購買條件",
      "note": "iOPEN Mall 羅技官方旗艦館 石墨灰 MX Ergo S（910-007262）單件 NT$2,490，預計 3 天出貨。未扣登入領券或滿額優惠。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；自行配對接收器／藍牙及按需求安裝軟體。"
    },
    "image": "https://mall.iopenmall.tw/website/uploads_product/website_34053/P3405309151673_1_133853614.jpeg?hash=51666",
    "buyUrl": "https://mall.iopenmall.tw/034053/index.php?action=product_detail&prod_no=P3405309151673",
    "buyLabel": "iOPEN Mall 羅技官方旗艦館（910-007262）",
    "specs": [
      "類型：右手拇指軌跡球，MX Ergo S 910-007262；非舊 MX Ergo／北美 Plus",
      "握型／慣用手：右手拇指控制球體，金屬傾斜底板可調至 20°；不保證所有手型適合",
      "連線：Bluetooth 低耗電、Logi Bolt，Easy-Switch 兩装置；USB-C 用於充電，未標示有線資料模式",
      "感測器／解析度：先進光學追蹤，512–2048 DPI；支援精準模式",
      "回報率：所查官方規格未標示，不由 DPI 推定延遲",
      "按鍵／滾輪：8 按鈕、6 可自訂；可傾斜滾輪，非 MagSpeed 無段滾輪",
      "供電／續航：可充電電池、USB-C 充電最長120天，快充1分鐘最長24小時；額定電壓未標示，線材未附",
      "系統／軟體：Windows 10/11、macOS 12、Linux、ChromeOS；Bluetooth 另支援 iPadOS 15／Android 12；Options+ 自訂功能限 Windows/macOS",
      "尺寸：高 132.5 x 寬 99.8 x 深 51.4 mm",
      "重量：不含金屬板／不含接收器 164 g；含金屬板／不含接收器 259 g",
      "隨附配件：軌跡球滑鼠、Logi Bolt USB 接收器、使用者文件；不附 USB-C 充電線"
    ],
    "voltage": "內建可充電電池；USB-C 充電。所查官方頁未標示額定 V／A，不由端口外形推定充電器或台灣市電相容。",
    "warranty": "羅技台灣列 1 年有限硬體保固，請留存 iOPEN Mall 羅技官方旗艦館購買憑證，實際受理依原廠條款。",
    "releaseDate": "2024-09-13",
    "historicalLow": {
      "status": "found",
      "amount": 2490,
      "currency": "TWD",
      "converted": 2490,
      "sourceUrl": "https://store.logitech.tw/products/ergos?variant=41655899422743",
      "sourceTitle": "羅技台灣網路旗艦店｜MX Ergo S 右手軌跡球（910-007262）",
      "evidenceSnippet": "2026-12-04 至 2026-12-28 間，21 個不同日期的旗艦店原頁記錄顯示 MX Ergo S 右手軌跡球 910-007262 單件由 NT$3,290 降至 NT$2,490，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "採台灣旗艦店同料號新品的歷日公開折扣，不含個人券、點數、信用卡回饋或贈品折價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"MX Ergo S\" (issue OR problem OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22MX%20Ergo%20S%22%20(issue%20OR%20problem%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MX Ergo S\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22MX%20Ergo%20S%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-ergo-m575s",
    "category": "mouse",
    "brand": "Logitech",
    "model": "ERGO M575S",
    "name": "ERGO M575S 石墨灰 910-007033 無線軌跡球",
    "type": "trackball",
    "rank": 13,
    "score": 84,
    "budget": "mid",
    "description": "小桌面想試用軌跡球，這款石墨灰滑鼠採固定角度底座，右手拇指轉球即可控制游標。使用一顆 AA 電池，可選藍牙或 Bolt 接收器連線。",
    "descriptionSources": ["https://store.logitech.tw/products/m575s?variant=41655872323607"],
    "pros": [
      "機身不用在桌面移動，適合空間受限工作區",
      "隨附 AA 電池與 Logi Bolt 接收器，也支援藍牙",
      "台灣官方新品公開價1490，一年有限硬體保固"
    ],
    "cons": [
      "固定角度、拇指球操作需要適應，限右手使用",
      "不是多裝置 Easy-Switch 機型；從藍牙切回接收器的配對情境應先確認",
      "無 MagSpeed 無段高速捲動；本批個別指標失效與配對抱怨未達集中門檻"
    ],
    "bestFor": "想以較低預算嘗試右手拇指軌跡球、主要在單台電腦使用的辦公使用者。",
    "recommendation": "入門軌跡球參考：把手型與球位適應放在價格之前；需要經常在兩台電腦切換者比較 MX Ergo S。可拆換 AA 電池便利，但不把低手部移動宣傳視為醫療保證。",
    "tags": [
      "辦公推薦",
      "台灣公司貨",
      "軌跡球",
      "AA電池",
      "固定底座"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1490,
      "converted": 1490,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 910-007033 單件 NT$1,490，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及到府施工；自行安裝電池與配對藍牙／Bolt。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/High_Resolution_JPG-ERGO_M575S_Graphite_Blue_Ball_TOP_DOWN.jpg?v=1770260254&width=1220",
    "buyUrl": "https://store.logitech.tw/products/m575s?variant=41655872323607",
    "buyLabel": "羅技台灣旗艦店（910-007033）",
    "specs": [
      "類型：右手拇指軌跡球，ERGO M575S 石墨灰；台灣販售 SKU 910-007033，非舊 M575",
      "握型／慣用手：右手拇指操控球體、固定角度底座，無 MX Ergo S 傾角調整",
      "連線：Bluetooth 低耗電或 Logi Bolt 接收器；非兩裝置 Easy-Switch，切換連線方式需留意配對",
      "感測器／解析度：先進光學追蹤，400–2000 DPI",
      "回報率：所查官方規格未標示，不由 DPI 或藍牙名稱推定延遲",
      "按鍵／滾輪：5 按鈕，3 可自訂；一般捲動滾輪，未標示 MagSpeed",
      "供電／續航：1 顆 AA 電池，最長18個月；官方所查頁未明示額定電壓，不自行填入 V",
      "系統／軟體：Windows 10/11、macOS 12、Linux、ChromeOS；Bluetooth 另支援 iPadOS 15／Android 12；Options+ 自訂功能限 Windows/macOS",
      "尺寸：高 134 x 寬 100 x 深 48 mm",
      "重量：145 g",
      "隨附配件：軌跡球滑鼠、Logi Bolt USB 接收器、1顆AA電池、使用者文件"
    ],
    "voltage": "1 顆 AA 電池供電；所查官方頁未明示額定 V，不推定可任意替換電池化學種類。",
    "warranty": "台灣官方規格列 1 年有限硬體保固；依台灣官方條款及購買憑證辦理。",
    "releaseDate": "2024-09-13",
    "historicalLow": {
      "status": "found",
      "amount": 1290,
      "currency": "TWD",
      "converted": 1290,
      "sourceUrl": "https://store.logitech.tw/products/m575s?variant=41655872323607",
      "sourceTitle": "Logitech 羅技台灣旗艦店｜ERGO M575S 石墨灰（910-007033）",
      "evidenceSnippet": "2026-12-04 至 12-27 共 24 天的羅技台灣旗艦店原頁紀錄均顯示 ERGO M575S 910-007033 單件由 NT$1,490 特價至 NT$1,290，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "採台灣旗艦店同料號新品的可查公開低價，不計會員優惠、折價券、點數、刷卡回饋或贈品折價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ERGO M575S\" (issue OR problem OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22ERGO%20M575S%22%20(issue%20OR%20problem%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ERGO M575S\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22ERGO%20M575S%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-mx-master-4",
    "category": "mouse",
    "brand": "Logitech",
    "model": "MX Master 4",
    "name": "MX Master 4 石墨灰 910-007567 無線智能滑鼠",
    "type": "standard",
    "rank": 1,
    "score": 93,
    "budget": "premium",
    "topPick": true,
    "description": "剪影片要左右移動時間軸，可用右手拇指撥橫向滾輪，翻長文件再用上方 MagSpeed 滾輪。石墨灰款能切換三台裝置，也可用 Actions Ring 呼叫快捷操作。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/mx-master-4.910-007567", "https://store.logitech.tw/products/master4?variant=43460457988119"],
    "pros": [
      "MagSpeed 與獨立拇指水平滾輪便於長文件及表格操作",
      "隨附 USB-C Bolt 接收器，可切換三台裝置",
      "台灣旗艦店公開新品售價與一年有限硬體保固"
    ],
    "cons": [
      "150 g 本體較重，並非低重量競技定位",
      "未隨附 USB-C 充電線；Actions Ring 及進階映射依賴 Options+",
      "本批有零星連線、電源與按鍵手感抱怨，未達相同問題跨兩站六人門檻"
    ],
    "bestFor": "右手、重視表格水平捲動與多裝置快捷操作的辦公使用者；小手及偏好輕量者先試握。",
    "recommendation": "台灣綜合推薦／辦公推薦：適合確實使用雙滾輪與 Options+ 快捷工作的使用者。先確認手型、系統版本及企業電腦能否安裝 Options+；只需三鍵或競技輕量時不必追此級距。",
    "tags": [
      "Top Pick",
      "辦公推薦",
      "台灣公司貨",
      "三裝置切換",
      "水平滾輪"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 3690,
      "converted": 3690,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 910-007567 單件 NT$3,690，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "滑鼠不涉及到府施工；需自行配對接收器／藍牙及按需求安裝軟體。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/Low_Resolution_JPG-MX_Master_4_Graphite_TOP_DOWN_c9419bcd-31a8-4692-b7e3-11cba448ef64.jpg?v=1770953056&width=1220",
    "buyUrl": "https://store.logitech.tw/products/master4?variant=43460457988119",
    "buyLabel": "羅技台灣旗艦店（910-007567）",
    "specs": [
      "類型：標準型多裝置辦公滑鼠，一般版石墨灰 910-007567，非 for Mac／Business",
      "握型／慣用手：右手拇指支撐外形；掌握為主的實際合手程度仍應先試握",
      "連線：Bluetooth 5.1 低耗電、Logi Bolt；可配對切換三裝置，附 USB-C Bolt 接收器",
      "感測器／解析度：Darkfield 高精度感測器，200–8000 DPI，50 DPI 增量",
      "回報率：所查官方規格未標示；不由 DPI 或連線宣傳推定延遲",
      "按鍵／滾輪：8 按鈕、MagSpeed 智慧切換滾輪、拇指水平滾輪；Actions Ring 與觸覺回饋可在 Options+ 設定",
      "供電／續航：650 mAh 可充電電池，USB-C 充電最長 70 天；1 分鐘充電最長 3 小時；額定電壓未標示，充電線未附",
      "系統／軟體：Bluetooth 需 Windows 11／macOS 13 以上；Bolt 支援 Windows 10/11、macOS 13；Linux／ChromeOS／iPadOS 15／Android 12 依連線方式支援基本功能；Options+ 進階自訂限 Windows/macOS",
      "尺寸：高 128.15 x 寬 88.35 x 深 50.8 mm",
      "重量：150 g",
      "隨附配件：滑鼠、USB-C Logi Bolt 接收器、使用者文件；不含充電線"
    ],
    "voltage": "650 mAh 可充電電池；USB-C 充電。官方所查頁未明示額定 V／A，不由 USB 端口外形推定市電或任意充電器相容。",
    "warranty": "台灣官方規格列 1 年有限硬體保固；依購買憑證與台灣原廠條款辦理。",
    "releaseDate": "2025-09-30",
    "historicalLow": {
      "status": "found",
      "amount": 3390,
      "currency": "TWD",
      "converted": 3390,
      "sourceUrl": "https://store.logitech.tw/products/master4?variant=43460457988119",
      "sourceTitle": "羅技台灣旗艦店｜Logitech MX Master 4",
      "evidenceSnippet": "2026-12-07 查核 羅技台灣旗艦店 商品 910-007567（Logitech MX Master 4），同款新品公開單件價 NT$3,390，當時可下單。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限石墨灰單品，不扣首購券及禮券。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"MX Master 4\" (issue OR problem OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22MX%20Master%204%22%20(issue%20OR%20problem%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MX Master 4\" (故障 OR 問題 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22MX%20Master%204%22%20(%E6%95%85%E9%9A%9C%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E7%81%BD%E6%83%85)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "mouse-sony-mse-g500",
    "category": "mouse",
    "brand": "Sony",
    "model": "MSE-G500",
    "name": "INZONE Mouse-A MSE-G500/B 黑色無線電競滑鼠",
    "type": "standard",
    "rank": 14,
    "score": 88,
    "budget": "premium",
    "description": "打射擊遊戲時想減輕抬鼠負擔，這款黑色右手專用滑鼠採對稱外殼，機身約 48.4 公克。隨附的無線接收器就能支援最高 8000 Hz 回報率。",
    "descriptionSources": [
      "https://store.sony.com.tw/product/spec/8a818bc398bb03830198e40e722d2078",
      "https://store.sony.com.tw/product/MSE-G500/B"
    ],
    "pros": [
      "48.4 g 本體重量，來源明確排除線材及接收器",
      "附接收器即可選 500–8000 Hz",
      "店家標示一年保固，附 USB-C 線、無線接收器及替換鼠腳。"
    ],
    "cons": [
      "有用戶反映滾輪較滑、偏輕而容易誤按；本批未達跨兩站六人同一問題門檻",
      "8000 Hz 續航最長 19 小時，低於 1000 Hz 的 90 小時",
      "官方兩處快充文案不同，未用該數字作評分依據"
    ],
    "bestFor": "重視輕量、右手抓握與台灣原廠售後的 FPS 玩家；購買前試握外形與滾輪。",
    "recommendation": "電競輕量推薦：預算包含高回報率接收器與台灣售後。先以慣用握法試用並確認滾輪手感，設定高回報率時也要衡量續航和電腦負載；不將官規 Hz 或 DPI 當成實測延遲。",
    "tags": [
      "台灣公司貨",
      "電競推薦",
      "8K接收器隨附",
      "光學主鍵"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 4990,
      "converted": 4990,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "Good Goods by Bad Buddy 黑色 MSE-G500/B 單支 NT$4,990，店家建議下單前再確認供貨。Sony 商城較低的報價僅供到貨通知。"
    },
    "installation": {
      "status": "not_stated",
      "note": "USB／接收器即插即用，不涉及到府施工；購買頁未列到府安裝。"
    },
    "image": "https://sony.scene7.com/is/image/sonyglobalsolutions/GG25_MSE-G500_Primary_image?$primaryshotPreset$&fmt=png-alpha",
    "buyUrl": "https://www.ggbb.com.tw/products/mse-g500b",
    "buyLabel": "Good Goods by Bad Buddy（黑色）",
    "specs": [
      "類型：標準型無線電競滑鼠，MSE-G500/B 黑色成品",
      "握型／慣用手：官方明示對稱型右手專用；抓握適應仍取決於手型，建議先試握",
      "連線：2.4 GHz 專用無線接收器；USB-A 對 USB-C 有線模式，未標示藍牙",
      "感測器／解析度：3950IZ（客製化 PixArt PAW3950），最高 30000 DPI／750 IPS／70 G",
      "回報率：500／1000／2000／4000／8000 Hz；附對應無線接收器，非端到端延遲實測",
      "按鍵／滾輪：光學主鍵、側面按鈕與刻度滾輪；底部電源／設定檔按鈕；INZONE Hub 可改鍵，官方所查頁未明列按鍵總數",
      "供電／續航：內建鋰離子充電電池、USB-C 充電約 1.5 小時；1000 Hz 最長 90 小時、8000 Hz 最長 19 小時；USB 變壓器需至少 0.5A，所查頁未明示額定電壓；快充文案有 5 分鐘換 1／10 小時差異，不據此保證",
      "系統／軟體：電腦 USB；INZONE Hub 應用程式及網頁設定；所查滑鼠頁未明示作業系統版本，特殊系統下單前應另核對",
      "尺寸：寬 64.2 x 高 40.8 x 深 119.8 mm",
      "重量：不含充電線與接收器 約 48.4 g",
      "隨附配件：USB-A 對 USB-C 充電線、無線接收器、滑鼠腳貼、文件"
    ],
    "voltage": "內建鋰離子電池；USB Type-C 充電，官方說明要求 USB 變壓器輸出至少 0.5A（500mA）；所查頁未明示額定 V，不由接口外形推定市電相容。",
    "warranty": "通路列一年保固。Sony 台灣另有註冊延長保固，須另行確認本通路及序號是否適用。",
    "releaseDate": "2025-09-17",
    "historicalLow": {
      "status": "found",
      "amount": 1990,
      "currency": "TWD",
      "converted": 1990,
      "sourceUrl": "https://store.sony.com.tw/product/MSE-G500/B",
      "sourceTitle": "Sony 台灣 INZONE Mouse-A 黑色無線電競滑鼠 MSE-G500/B",
      "evidenceSnippet": "2026-12-02 至 2026-12-24 間，Sony 台灣 INZONE Mouse-A 黑色無線電競滑鼠（MSE-G500/B）有 9 天的主商品頁顯示單件 NT$1,990，可加入購物車。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "取黑色單支限時優惠價，排除鍵鼠套組及僅能登記到貨通知的日期。舊促銷不保證目前供貨。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"MSE-G500\" (issue OR problem OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22MSE-G500%22%20(issue%20OR%20problem%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MSE-G500\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22MSE-G500%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "mouse-logitech-g304-x-superlight",
    "category": "mouse",
    "brand": "Logitech",
    "model": "G304 X SUPERLIGHT",
    "name": "G304 X SUPERLIGHT 黑色 910-007742 充電式雙模電競滑鼠",
    "type": "standard",
    "rank": 31,
    "score": 89,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2490,
      "converted": 2490,
      "basis": "retailer_current",
      "confidence": "2026-12-26 羅技台灣旗艦店核對完整料號、主售價與該選項供貨狀態",
      "note": "2026-12-26 羅技台灣旗艦店 910-007742 現貨 NT$2,490，未扣會員折抵、贈品或點數。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/High_Resolution_PNG-G304_X_PLUS_Black_TOP_DOWN.png?v=1781171820",
    "buyUrl": "https://store.logitech.tw/products/g304x-superlight?variant=45152974733335",
    "buyLabel": "羅技台灣旗艦店（910-007742）",
    "installation": {
      "status": "not_stated",
      "note": "滑鼠自行配對與軟體設定；無到府施工。"
    },
    "specs": [
      "類型：標準型無線電競滑鼠，G304 X SUPERLIGHT 黑色910-007742；非中國較早G304 X LIGHTSPEED",
      "握型／慣用手：經典蛋型低平對稱外形；側鍵配置與慣用手應先試握",
      "連線：LIGHTSPEED USB接收器、Bluetooth；USB-C連接線隨附",
      "感測器／解析度：HERO 44K，最高44000 DPI；官方列超過678 IPS／40G",
      "回報率：官方規格列USB／無線最高1000Hz；不由其他地區選購接收器推定隨盒8K",
      "按鍵／滾輪：6個按鈕、滾輪、5組板載設定檔與LIGHTSYNC RGB",
      "供電／續航：內建充電電池、USB-C充電；最長130小時，依設定與使用而異；額定V/A未標示",
      "系統／軟體：具USB-A的PC／Mac或支援Bluetooth的裝置；進階設定使用G HUB",
      "尺寸：高 38.2 x 寬 63.9 x 深 117.3 mm",
      "重量：59 g",
      "隨附配件：滑鼠、無線USB接收器、USB-A轉USB-C線、使用說明書"
    ],
    "description": "喜歡低平蛋形握感又想用藍牙連筆電，這款黑色 SUPERLIGHT 重 59 公克，採 44K 感測器和充電式電池。玩遊戲時可改用 LIGHTSPEED 接收器。",
    "descriptionSources": ["https://www.logitechg.com/zh-tw/shop/p/g304-x-superlight.910-007742", "https://store.logitech.tw/products/g304x-superlight?variant=45152974733335"],
    "pros": [
      "59g與內建充電電池降低舊G304電池負擔",
      "LIGHTSPEED與藍牙兼顧遊戲及日常",
      "台灣官店可購並有2年有限硬體保固"
    ],
    "cons": [
      "隨盒規格以1000Hz為準",
      "仍需先試握蛋型及側鍵位置",
      "新款同名版本多，不能沿用舊G304或中國G304 X評價"
    ],
    "bestFor": "喜歡舊G304外形，想改用充電、輕量與藍牙的玩家。",
    "recommendation": "G304世代升級候選；先比握感、重量與充電需求，再決定是否值得由舊款換代。",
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
      "note": "已查台灣官店同SKU、PChome新品頁及FindPrice exact SUPERLIGHT比價；目前價格與索引中的其他店價不含完整可驗證歷史時間軸，未採舊G304／中國G304 X或白色價，不能把2490現價當史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"G304 X SUPERLIGHT\" (problem OR issue OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22G304%20X%20SUPERLIGHT%22%20%28problem%20OR%20issue%20OR%20failure%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"G304 X SUPERLIGHT\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22G304%20X%20SUPERLIGHT%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%29"
        }
      ]
    },
    "voltage": "內建充電電池，USB-C充電；官方未列額定電壓電流，不由接口推定任意充電器相容。",
    "warranty": "台灣官方規格列2年有限硬體保固；依購買憑證與羅技台灣售後條款。",
    "tags": [
      "電競",
      "G304新世代",
      "59g",
      "藍牙",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-logitech-pro-x3-superstrike",
    "category": "mouse",
    "brand": "Logitech",
    "model": "PRO X3 SUPERSTRIKE",
    "name": "PRO X3 SUPERSTRIKE 黑色 910-007881 無線類比電競滑鼠",
    "type": "standard",
    "rank": 32,
    "score": 88,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 5990,
      "converted": 5990,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 910-007881 單件 NT$5,990，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "image": "https://cdn.shopify.com/s/files/1/0568/7787/5223/files/High_Resolution_PNG-PRO_X3_Superstrike_Black_3QTR_L_WH_1500x1500px_1.jpg?v=1789980952",
    "buyUrl": "https://store.logitech.tw/products/pro-x3-superstrike?variant=45533947297815",
    "buyLabel": "羅技台灣旗艦店（910-007881）",
    "installation": {
      "status": "not_stated",
      "note": "自行配對、連線並按需求安裝G HUB；POWERPLAY另購。"
    },
    "specs": [
      "類型：標準型PRO系列無線類比電競滑鼠，黑色910-007881",
      "握型／慣用手：對稱本體配左側拇指鍵，偏右手使用；先確認握型及觸覺回饋偏好",
      "連線：LIGHTSPEED無線USB接收器、USB有線資料；USB-C充電，不含Bluetooth",
      "感測器／解析度：HERO 2，100–48000 DPI；官方G640條件超過930 IPS／90G",
      "回報率：LIGHTSPEED及有線最高8000Hz；進階設定需G HUB",
      "按鍵／滾輪：5鍵；HITS電感觸發、可調觸發／重置／觸覺回饋，不是傳統主鍵微動",
      "供電／續航：內建充電電池、USB-C或另購POWERPLAY；技術表列130小時、行銷頁135小時，條件未統一，以較保守130小時參考",
      "系統／軟體：Windows或macOS、USB2.0以上連接埠；G HUB設定進階功能",
      "尺寸：高 125 x 寬 63.5 x 深 40 mm",
      "重量：59 g",
      "隨附配件：LIGHTSPEED接收器、USB-A轉USB-C充電資料線、延長轉接器、POWERPLAY底蓋、握貼、清潔布與文件"
    ],
    "description": "連點射擊時想自己決定按到多深才觸發，可用 G HUB 調整 HITS 按鍵的觸發點、重置點和觸覺回饋。黑色機身重 59 公克，有線與無線皆支援 8K。",
    "descriptionSources": ["https://www.logitechg.com/zh-tw/shop/p/pro-x3-superstrike-mouse", "https://store.logitech.tw/products/pro-x3-superstrike?variant=45533947297815"],
    "pros": [
      "HITS可分別調整觸發、重置與回饋",
      "59g、8K有線／無線",
      "台灣官店公開價及2年有限硬體保固"
    ],
    "cons": [
      "價格較高，建議先試握並確認按鍵回饋",
      "官方130與135小時文案有差異，實際依設定",
      "已見睡眠／耗電和接收器更新候選，跨站六人門檻未成立"
    ],
    "bestFor": "明確需要HITS按鍵調整與8K競技輸入，願意管理韌體及G HUB的玩家。",
    "recommendation": "PRO系列新世代參考；先試主鍵觸覺與側鍵，購後確認接收器更新和靜置耗電，無需HITS可繼續比較既有SUPERLIGHT 2。",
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
      "note": "已讀台灣官店同910-007881與exact-model歷史最低價／價格搜尋；海外199.99美元及跨商品組合25%優惠不是台灣同SKU公開史低，6390現價不推定最低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"PRO X3 SUPERSTRIKE\" (problem OR issue OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22PRO%20X3%20SUPERSTRIKE%22%20%28problem%20OR%20issue%20OR%20failure%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"PRO X3 SUPERSTRIKE\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PRO%20X3%20SUPERSTRIKE%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%29"
        }
      ]
    },
    "voltage": "內建可充電電池、USB-C；另購POWERPLAY可無線充電。所查台灣技術表未列V/A。",
    "warranty": "台灣官方規格列2年有限硬體保固；依有效購買憑證與台灣原廠條款。",
    "tags": [
      "電競",
      "PRO新世代",
      "HITS",
      "59g",
      "8000Hz",
      "台灣公司貨"
    ]
  },
  {
    "id": "mouse-razer-viper-v4-pro",
    "category": "mouse",
    "brand": "Razer",
    "model": "RZ01-05630100-R3A1",
    "name": "Viper V4 Pro 黑色 50K 超輕量無線電競滑鼠",
    "type": "standard",
    "rank": 33,
    "score": 90,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 4990,
      "converted": 4990,
      "basis": "retailer_current",
      "confidence": "2026-12-26 Razer 台灣完整料號頁核對選項、單件價格與供貨",
      "note": "2026-12-26 Razer 台灣 Viper V4 Pro - 黑色 單件 NT$4,990，有配送與加入購物車選項，不另扣會員回饋。"
    },
    "image": "https://medias-p1.phoenix.razer.com/sys-master-phoenix-images-container/h7a/h5c/10038664921118/260324-viper-v4-pro-black-1500x1000-1.jpg",
    "buyUrl": "https://www.razer.com/tw-zh/gaming-mice/razer-viper-v4-pro/RZ01-05630100-R3A1",
    "buyLabel": "Razer 台灣官方商店（黑色）",
    "installation": {
      "status": "not_stated",
      "note": "自行USB連接與無線配對；需保留接收器空間、更新韌體，無到府施工。"
    },
    "specs": [
      "類型：標準型無線對稱電競滑鼠，黑色RZ01-05630100-R3A1；不是白色或V3 Pro SE",
      "握型／慣用手：右手對稱外形，原廠以抓握／指握為主；不因左右外形對稱推定左手側鍵相容",
      "連線：HyperSpeed Wireless Gen-2無線、USB有線；無Bluetooth",
      "感測器／解析度：Focus Pro 50K Gen-3光學，最高50000DPI、930IPS、90G與Frame Sync",
      "回報率：有線與無線皆最高8000Hz；高輪詢率提高主機負載並縮短續航",
      "按鍵／滾輪：6個可程式化按鈕、Gen-4光學主鍵、24段光學滾輪，無傾斜飛梭",
      "供電／續航：內建電池、USB-C充電；1000Hz最長180小時、8000Hz最長45小時；額定V/A未標示",
      "系統／軟體：USB基本操作免驅動；Razer Synapse／Synapse Web進階設定，1組板載設定檔；完整系統版本依原廠支援",
      "尺寸：長 127.1 x 寬 63.9 x 高 39.9 mm",
      "重量：約 49 g",
      "隨附配件：Gen-2無線接收器、USB-A轉USB-C線、止滑貼、說明文件；無額外充電底座"
    ],
    "description": "習慣以指尖微調準星，這款黑色 50K 滑鼠約重 49 公克，右手抓握也能操作。搭配 24 段光學滾輪，有線和無線回報率最高均為 8000 Hz。",
    "descriptionSources": ["https://www.razer.com/tw-zh/gaming-mice/razer-viper-v4-pro/RZ01-05630100-R3A1"],
    "pros": [
      "較V3 Pro輕量，黑色約49g",
      "有線／無線8K與180h的1k續航規格",
      "台灣官方可購、2年保固及完整原廠尺寸重量"
    ],
    "cons": [
      "無藍牙、多裝置辦公及飛梭滾輪",
      "8K續航降至最長45小時",
      "已見125Hz斷連、電量顯示與特定鼠墊追蹤個案，需更新韌體並驗收"
    ],
    "bestFor": "偏抓握／指握、希望從Viper舊代升級更輕本體與續航的FPS玩家。",
    "recommendation": "Viper新世代參考；先試握並核對黑色SKU。購後測原配鼠腳、慣用鼠墊及常用輪詢率，無線異常先依原廠支援更新與配對。",
    "releaseDate": "2026-03-24",
    "historicalLow": {
      "status": "found",
      "amount": 4491,
      "currency": "TWD",
      "converted": 4491,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1282507509&cgp=4690",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Razer Viper V4 Pro 黑色 RZ01-05630100-R3A1",
      "evidenceSnippet": "momo 購物網 Razer Viper V4 Pro 黑色 RZ01-05630100-R3A1（品號 15343542）。LBJ 價格歷史顯示，2026-08-08 的最低價為 NT$4,491。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "限官方黑色料號，排除白色、舊版及新客限定優惠。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"Viper V4 Pro\" \"RZ01-05630100-R3A1\" (problem OR issue OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Viper%20V4%20Pro%22%20%22RZ01-05630100-R3A1%22%20%28problem%20OR%20issue%20OR%20failure%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"Viper V4 Pro\" \"RZ01-05630100-R3A1\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Viper%20V4%20Pro%22%20%22RZ01-05630100-R3A1%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%29"
        },
        {
          "platform": "Razer Insider",
          "targetHost": "insider.razer.com",
          "query": "site:insider.razer.com \"Viper V4 Pro\" \"RZ01-05630100-R3A1\" (problem OR issue OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Ainsider.razer.com%20%22Viper%20V4%20Pro%22%20%22RZ01-05630100-R3A1%22%20%28problem%20OR%20issue%20OR%20failure%29"
        }
      ]
    },
    "voltage": "內建可充電電池，USB-A轉USB-C線充電；所查原廠技術表未列額定V/A。",
    "warranty": "Razer台灣官方產品頁列2年保固；由台灣官方商店購買並依Razer有限保固條款申請。",
    "tags": [
      "電競",
      "Viper新世代",
      "49g",
      "8000Hz",
      "台灣官方通路"
    ]
  },
  {
    "id": "mouse-razer-basilisk-v4-pro",
    "category": "mouse",
    "brand": "Razer",
    "model": "RZ01-05670100-R3A1",
    "name": "Basilisk V4 Pro 黑色 50K 三模多功能電競滑鼠",
    "type": "standard",
    "rank": 34,
    "budget": "premium",
    "channel": "tw",
    "score": 74,
    "price": {
      "currency": "TWD",
      "amount": 5980,
      "converted": 5980,
      "basis": "retailer_current",
      "confidence": "2026-12-26 Razer 台灣完整料號頁核對選項、單件價格與供貨",
      "note": "2026-12-26 Razer 台灣 Basilisk V4 Pro - 黑色 單件 NT$5,980，有配送與加入購物車選項，不另扣會員回饋。"
    },
    "image": "https://medias-p1.phoenix.razer.com/sys-master-phoenix-images-container/hd0/hb2/10458042105886/basilisk-v4-pro-black-500x500.png",
    "buyUrl": "https://www.razer.com/tw-zh/gaming-mice/razer-basilisk-v4-pro/RZ01-05670100-R3A1",
    "buyLabel": "Razer 台灣官方商店（黑色）",
    "installation": {
      "status": "not_stated",
      "note": "自行USB連接與無線配對；更新Synapse／韌體並驗收追蹤，無到府施工。"
    },
    "specs": [
      "類型：標準型人體工學多功能電競滑鼠，黑色RZ01-05670100-R3A1",
      "握型／慣用手：右手專用、拇指托與左側按鍵；先試握127.5mm本體與側鍵位置",
      "連線：HyperSpeed Wireless Gen-2、Bluetooth 6.2最多3裝置及USB有線；五路多裝置切換",
      "感測器／解析度：Focus Pro 50K Optical Sensor Gen-3，最高50000DPI、930IPS、90G及Frame Sync",
      "回報率：有線與無線最高8000Hz；不以高輪詢率保證各主機或遊戲的實際延遲",
      "按鍵／滾輪：台灣exact規格列12個按鍵，新聞以14種可自訂控制計數；Gen-4光學主鍵、5組板載設定檔；HyperScroll Tilt Wheel Gen-2具24／48段、自由捲與Smart-Reel",
      "供電／續航：內建充電電池、USB-C充電；最長200h@1k、54h@8k或275h藍牙；RGB及設定會影響續航",
      "系統／軟體：USB基本操作，進階控制使用Razer Synapse；Synapse Web相容性所查exact頁未確認",
      "尺寸：長 127.5 x 寬 75.8 x 高 42.7 mm",
      "重量：100 g",
      "隨附配件：HyperSpeed Gen-2 mini dongle、USB轉接器、USB-A轉USB-C線、產品資訊指南；Mouse Dock與HyperFlux另購"
    ],
    "description": "想讓同一顆滑鼠兼顧遊戲和辦公，黑色 50K 右手款有拇指托與第二代飛梭滾輪。可用藍牙切換最多三台裝置，也能改接 USB 或 2.4 GHz 無線。",
    "descriptionSources": ["https://www.razer.com/tw-zh/gaming-mice/razer-basilisk-v4-pro/RZ01-05670100-R3A1"],
    "pros": [
      "三模與最多3台藍牙裝置兼顧多機工作",
      "24／48段與自由捲適合長頁及遊戲操作",
      "台灣官方可購，2年原廠有限保固"
    ],
    "cons": [
      "已讀兩站游標凍結／底座與高輪詢率候選，尚缺黑色full-SKU一致性及完整去重證明",
      "100g仍偏重，FPS輕量需求應先試握",
      "充電底座另購；新聞14控制與exact表12鍵為不同計數口徑"
    ],
    "bestFor": "需要右手拇指托、飛梭、多鍵與藍牙，且願意先驗收新品韌體的使用者。",
    "recommendation": "Basilisk新款參考；對追蹤穩定性敏感者宜等候原廠進一步韌體資訊，購後測原配接收器及慣用輪詢率，不因新品就取代較便宜的V3。",
    "releaseDate": "2026-10-08",
    "historicalLow": {
      "status": "found",
      "amount": 5780,
      "currency": "TWD",
      "converted": 5780,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1294105771&cgp=5980",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Razer Basilisk V4 Pro 黑色 RZ01-05670100-R3A1",
      "evidenceSnippet": "momo 購物網 Razer Basilisk V4 Pro 黑色 RZ01-05670100-R3A1（品號 15761467）。LBJ 價格歷史顯示，2026-11-02 的最低價為 NT$5,780。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "依原廠黑色料號確認版本，排除 V3 Pro 及不同配色。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "voltage": "內建充電電池、USB-C；所查原廠技術表未列額定V/A。",
    "warranty": "Razer官方滑鼠2年有限保固；由台灣RazerStore購買並依原廠RMA及購買憑證辦理。",
    "tags": [
      "電競",
      "Basilisk新世代",
      "藍牙",
      "飛梭滾輪",
      "追蹤風險待觀察",
      "台灣官方通路"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"RZ01-05670100-R3A1\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RZ01-05670100-R3A1%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"RZ01-05670100-R3A1\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22RZ01-05670100-R3A1%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        },
        {
          "platform": "Razer Insider",
          "targetHost": "insider.razer.com",
          "query": "site:insider.razer.com \"RZ01-05670100-R3A1\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Ainsider.razer.com%20%22RZ01-05670100-R3A1%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        }
      ]
    }
  },
{
  "id": "mouse-razer-basilisk-v3-35k",
  "category": "mouse",
  "brand": "Razer",
  "model": "RZ01-05230100-R3M1",
  "name": "Basilisk V3 35K 有線黑色 RZ01-05230100-R3M1",
  "rank": 35,
  "budget": "mid",
  "channel": "tw",
  "type": "standard",
  "score": 85,
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 2230,
    "converted": 2230,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome RZ01-05230100-R3M1 品號公開折扣價 NT$2,230。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "有線USB-A連接電腦；無到府安裝，無電池、充電座或無線接收器。自訂功能依作業系統及Synapse版本。"
  },
  "image": "https://assets3.razerzone.com/m2rnV8bKUMCKhqtJV56bQQ9s5P4=/1500x1000/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fhe4%2Fh63%2F9822107926558%2Fbasilisk-v3-35k-2-500x500.png",
  "buyUrl": "https://24h.pchome.com.tw/prod/DCBF01-A900HWOG2",
  "buyLabel": "PChome 24h購物",
  "specs": [
    "類型：standard，右手人體工學有線滑鼠；Basilisk V3 35K黑色，RZ01-05230100-R3M1",
    "握型／慣用手：右手設計、有拇指托；握型是否合適需按手長實試",
    "連線：Razer Speedflex USB-A有線；沒有藍牙或2.4GHz無線",
    "感測器／解析度：第2代Razer Focus Pro 35K光學感測器，最高35000DPI、70G加速度",
    "回報率：官方手冊Performance畫面提供125／500／1000Hz選項",
    "按鍵／滾輪：官方技術表11個可程式按鍵；行銷為13種自訂控制，含四向HyperScroll傾斜滾輪、段落／自由滾動及Synapse可調Smart-Reel；第3代光學微動標稱9000萬次",
    "供電／續航：USB有線供電，無電池續航；官方手冊要求電腦有可用USB-A埠，未明列電壓／電流",
    "系統／軟體：Synapse 4；本次官方手冊列Windows10 64-bit以上、macOS15且Apple Silicon M系列以上；5組板載設定，進階燈效與功能受軟體版本影響",
    "尺寸：長 130.0 x 寬 75.4 x 高 42.5 mm",
    "重量：101 g",
    "隨附配件：滑鼠固定Speedflex線、重要產品資訊指南；100%PTFE鼠腳；無無線接收器或充電配件",
    "尺寸／重量備註：官方為約值，101g不含線材；Support寬75.4mm與台灣通路75.1mm不同，採官方，不混用。"
  ],
  "description": "瀏覽長文件時想自己設定滾輪何時加速，可用 Synapse 調整 Smart-Reel。這款黑色 35K 有線滑鼠保留右手拇指托，提供 11 顆可程式化按鍵。",
  "descriptionSources": [
    "https://mysupport.razer.com/app/answers/detail/a_id/14663/~/razer-basilisk-v3-35k-%7C-rz01-0523-support-%26-faqs",
    "https://24h.pchome.com.tw/prod/DCBF01-A900HWOG2"
  ],
  "pros": [
    "右手拇指托、多鍵及四向自由／段落滾輪適合遊戲和長文件",
    "35K Gen2感測器、光學微動，約101g不含線材",
    "台灣可信新品通路、兩年保固；有線供電不用充電"
  ],
  "cons": [
    "101g加固定線材不適合追求極輕或完全無線的人",
    "Synapse及進階燈效需配合作業系統；Reddit有Smart-Reel板載不保留、DPI／滾輪設定、macOS偵測等零星使用個案，未達同版本跨站六人門檻",
    "官方曾在2026/5/7 Beta更新修正此35K款DPI步進50而非1的問題；歷史修復不能保證所有系統完全無軟體問題"
  ],
  "bestFor": "偏好G502類右手拇指托、多功能滾輪與有線穩定供電，可接受較重滑鼠的人。",
  "recommendation": "有線多鍵參考：以同款黑色35K有線新品比較，不拿舊26K、Pro無線或搭座套組價格混比。購前先試握型與重量，Synapse需求及板載／燈效功能宜先核對。",
  "releaseDate": "2024-10-01",
  "voltage": "USB-A有線供電；官方手冊要求電腦有可用USB-A埠，未明示電壓／電流，無直接市電輸入或AC變壓器需求。",
  "warranty": "台灣新品通路列兩年保固，官方手冊亦列2 YEAR WARRANTY；需保留發票並依台灣通路／代理商流程，官方保固以產品銷售地區為限。",
  "tags": [
    "有線",
    "右手人體工學",
    "35K",
    "多功能滾輪",
    "光學微動",
    "RGB",
    "遊戲／辦公"
  ],
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-04",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"RZ01-05230100-R3M1\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%22RZ01-05230100-R3M1%22%20site%3Areddit.com"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"RZ01-05230100-R3M1\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22RZ01-05230100-R3M1%22%20site%3Amobile01.com"
      }
    ]
  },
  "historicalLow": {
    "status": "found",
    "amount": 2012,
    "currency": "TWD",
    "converted": 2012,
    "sourceUrl": "https://ftp.coolpc.tw/tw/shop/misc/razer-all-20251212ad/",
    "sourceTitle": "原價屋2025/12/12 Razer年度促銷公告",
    "evidenceSnippet": "活動列表明示Basilisk V3 35K RZ01-05230100-R3M1由2890降2012，活動範圍全台門市及蝦皮、售完為止；1212是舊RZ01-04000100-R3M1。",
    "sourceKind": "retailer_promo",
    "confidence": "medium",
    "checkedAt": "2026-11-04",
    "note": "可驗證同黑色有線35K的歷史促銷低點2012元，未再扣92–97折限量券或回饋；不保證涵蓋所有期間與通路。FindPrice1961為未能回原Coupang頁核條件的現價索引（轉址403），不採為史低；普通V3/Pro/組合包不混比。"
  }
},
{
  "id": "mouse-asus-rog-harpe-ii-ace",
  "category": "mouse",
  "brand": "ASUS",
  "model": "90MP0490-BMUA00",
  "name": "ROG Harpe II Ace 黑色三模無線電競滑鼠",
  "type": "standard",
  "rank": 36,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 3990,
    "converted": 3990,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對同款主商品售價及購買條件",
    "note": "三井 3C 品號 MAAS051 黑色款 1 月 1 日至 31 日單件優惠 NT$3,990，未扣折價券與贈品。門市客訂與宅配庫存分開確認。"
  },
  "installation": {
    "status": "not_stated",
    "note": "通路頁未列到府安裝，隨附 USB 線與接收器，可自行連接。"
  },
  "image": "https://shop.asus.com/media/catalog/product/5/3/53c1a25da96a63ad3bfc3b0e2d96848e.png",
  "buyUrl": "https://www.sanjing3c.com.tw/prod-MAAS051.html",
  "buyLabel": "三井 3C（黑色）",
  "specs": [
    "類型：標準型無線電競滑鼠，P723 黑色，料號 90MP0490-BMUA00",
    "握型／慣用手：右手半對稱；側腰收窄，建議依手長和抓握習慣試握",
    "連線：2.4 GHz RF、Bluetooth 5.1、USB-C 滑鼠端對 USB-A 主機端有線",
    "感測器／解析度：ROG AimPoint Pro 光學，最高 42000 DPI、750 IPS／50 G，支援玻璃表面追蹤",
    "回報率：原廠列有線及 2.4 GHz 最高 8000 Hz，附 SpeedNova 8K 接收器",
    "按鍵／滾輪：光學左右鍵，五個可編程按鍵含滾輪按壓，另有 DPI 與配對鍵",
    "供電／續航：內建鋰離子電池，USB 充電 2.5 W；官方 2.4 GHz 1000 Hz 或藍牙關燈最長 101 小時、預設開燈 84 小時",
    "系統／軟體：官方列 Windows 10／11、ROG Gear Link 網頁設定",
    "尺寸：長 126.1 x 寬 63.9 x 高 39.7 mm",
    "重量：不含線材與接收器 48 g",
    "隨附配件：無線接收器、接收器延長座、2 m ROG Paracord 線、防滑貼、替換鼠腳、保固卡及文件"
  ],
  "description": "中大手玩家頻繁抬鼠時，可用內縮側腰抓住這款 48 公克的右手半對稱滑鼠。隨附 8K 接收器，插線也能達到 8000 Hz，外出時可用藍牙。",
  "descriptionSources": [
    "https://shop.asus.com/tw/90mp0490-bmua00-rog-harpe-ii-ace.html",
    "https://www.sanjing3c.com.tw/prod-MAAS051.html"
  ],
  "pros": [
    "48 g 本體與收腰外形適合快速抬鼠",
    "無線與有線都有最高 8000 Hz，接收器隨附",
    "兩年台灣原廠保固，能用 Gear Link 網頁調整"
  ],
  "cons": [
    "最高回報率的耗電與主機負載須依設定，101 小時為 1000 Hz 或藍牙的關燈條件",
    "個別用戶提及按鍵鬆動、連點、或黑色塗層易留指紋，跨站同一問題未達門檻",
    "右手側鍵配置，手小或掌握者應先比較握持尺寸"
  ],
  "bestFor": "想要中大手抓握、48 g 輕量和三模的 FPS 玩家。",
  "recommendation": "在 1000 Hz 與高回報率間自行比較續航及遊戲幀率，並先確認握型、主鍵及滾輪手感。",
  "releaseDate": "2025-08-28",
  "historicalLow": {
    "status": "found",
    "amount": 3911,
    "currency": "TWD",
    "converted": 3911,
    "sourceUrl": "https://www.sanjing3c.com.tw/prod-MAAS051.html",
    "sourceTitle": "三井 3C｜ASUS ROG Harpe II Ace 黑色（MAAS051）",
    "evidenceSnippet": "三井 3C 黑色 MAAS051（90MP0490-BMUA00）於 2026-11-14 及 11-22 的原頁紀錄均為單件促銷 NT$3,911，網路原價 NT$4,990。",
    "sourceKind": "retailer_promo",
    "confidence": "medium",
    "checkedAt": "2026-12-29",
    "note": "僅採黑色三模滑鼠的公開單件促銷，不含額外領券、回饋金、刷卡或贈品折價。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-14",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"90MP0490-BMUA00\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%2290MP0490-BMUA00%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"90MP0490-BMUA00\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%2290MP0490-BMUA00%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"90MP0490-BMUA00\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%2290MP0490-BMUA00%22"
      }
    ]
  },
  "score": 87,
  "voltage": "內建鋰離子電池、USB-C 充電。P723 隨附快速指南明示 USB 充電功率 2.5 W；未列額定電壓或隨附市電變壓器。",
  "warranty": "ASUS Store 台灣標示兩年原廠保固，防滑貼與鼠腳等耗材依原廠條款辦理。",
  "tags": [
    "電競推薦",
    "台灣公司貨",
    "48g",
    "8K",
    "三模",
    "光學微動"
  ]
},
{
  "id": "mouse-zowie-za12-dw",
  "category": "mouse",
  "brand": "ZOWIE",
  "model": "ZA12-DW",
  "name": "ZA12-DW 淺灰 4K 無線電競滑鼠",
  "type": "standard",
  "rank": 37,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 4750,
    "converted": 4750,
    "basis": "retailer_current",
    "confidence": "2026-12-31 核對主商品、供貨及單件價格",
    "note": "PChome ZA12-DW 單件 NT$4,750。單件達活動門檻，已折 NT$240，活動至 2027/01/03 23:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "通路未列安裝，隨附接收器及 USB 線可自行連接。"
  },
  "image": "https://image.benq.com/is/image/benqco/za12-dw-front-left-45?wid=1000&hei=1000&fmt=png-alpha",
  "buyUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900K2FUA",
  "buyLabel": "PChome 24h｜同型號新品",
  "specs": [
    "類型：標準型無線電競滑鼠，淺灰 ZA12-DW",
    "握型／慣用手：中型對稱機身，右手側鍵，後段高背適合抓握",
    "連線：2.4 GHz 無線（小接收器或增強型接收器）、USB 有線，未列藍牙",
    "感測器／解析度：光學，原廠 DPI 400／800／1000／1200／1600／3200",
    "回報率：125／500／1000／2000／4000 Hz，4K 使用增強型接收器",
    "按鍵／滾輪：7 個按鈕、24 段滾輪、Fast／Normal 點擊回應",
    "供電／續航：USB-C 線或增強型接收器充電；官方 1000／2000／4000 Hz 約 80／30／24 小時",
    "系統／軟體：USB 隨插即用，DPI、回報率及設定可由硬體切換",
    "尺寸：長 125.8 x 寬 64.6 x 高 41.4 mm（全長與最寬最高處）；前高 29.1 mm",
    "重量：本體 55 g",
    "隨附配件：增強型無線接收器、小型無線接收器、USB-C 線、轉接器與替換滑鼠腳貼"
  ],
  "description": "抓握時喜歡鼠尾頂住掌心，可選淺灰色中型高背款。對稱機身重 55 公克，側鍵供右手操作，使用隨附的增強型接收器可將無線回報率調至 4000 Hz。",
  "descriptionSources": [
    "https://image.benq.com/is/image/benqco/za12-dw-measurement?wid=1400&fmt=png-alpha",
    "https://24h.pchome.com.tw/prod/DCAN33-A900K2FUA"
  ],
  "pros": [
    "高背中型，與 ZA13-DW 小型及 FK1-DW 大型低背有實質握型差異",
    "55 g 本體，增強接收器可兼作充電座",
    "DPI 與回報率可由硬體調整"
  ],
  "cons": [
    "4K 續航約 24 小時，較 1K 的 80 小時短",
    "較高鼠背的支撐位置因手型而異，建議先試握",
    "原始討論分別有個別裝配公差與延遲／韌體辨識回報，尚未證實為集中問題"
  ],
  "bestFor": "喜歡中型高背、抓握與免驅動設定的右手 FPS 玩家。",
  "recommendation": "可與小型 ZA13-DW 和大型低背 FK1-DW 比較握型；4K 使用者可按續航需求切回較低回報率。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 4750,
    "currency": "TWD",
    "converted": 4750,
    "sourceUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900K2FUA",
    "sourceTitle": "PChome｜ZOWIE ZA12-DW 淺灰 4K 無線電競滑鼠",
    "evidenceSnippet": "2026-11-26，PChome DCAN33-A900K2FUA（ZOWIE ZA12-DW 淺灰 4K）單件 NT$4,990，滿 NT$2,000 現折 NT$240，公開折扣價 NT$4,750，庫存 20 件。",
    "sourceKind": "retailer_page",
    "confidence": "medium",
    "checkedAt": "2026-12-28",
    "note": "核對 11 月 24 至 30 日公開活動、同日原頁和庫存，與 Lowcast 同刊登 98 天最低價一致。未扣個人券、點數或信用卡回饋。"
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
        "query": "site:mobile01.com \"ZA12-DW\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22ZA12-DW%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"ZA12-DW\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22ZA12-DW%22"
      }
    ]
  },
  "score": 84,
  "voltage": "滑鼠透過 USB-C 線或增強型接收器充電；原廠台灣頁未列額定充電電流或隨附市電變壓器。",
  "warranty": "BenQ 台灣合法經銷購買，滑鼠本體自發票日起原廠保固一年，附屬耗材依條款。",
  "tags": [
    "電競推薦",
    "台灣公司貨",
    "55g",
    "4K",
    "抓握",
    "高背"
  ],
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900K2FUA",
    "value": 5,
    "count": 4,
    "checkedAt": "2026-12-27"
  }
},
{
  "id": "mouse-zowie-fk1-dw",
  "category": "mouse",
  "brand": "ZOWIE",
  "model": "FK1-DW",
  "name": "FK1-DW 淺灰 4K 無線電競滑鼠",
  "type": "standard",
  "rank": 38,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 4750,
    "converted": 4750,
    "basis": "retailer_current",
    "confidence": "2026-12-31 核對主商品、供貨及單件價格",
    "note": "PChome FK1-DW 單件 NT$4,750。單件達活動門檻，已折 NT$240，活動至 2027/01/03 23:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "通路未列安裝，隨附接收器及 USB 線可自行連接。"
  },
  "image": "https://image.benq.com/is/image/benqco/fk1-dw-front-left-45?wid=1000&hei=1000&fmt=png-alpha",
  "buyUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900K2FU6",
  "buyLabel": "PChome 24h｜同型號新品",
  "specs": [
    "類型：標準型無線電競滑鼠，淺灰 FK1-DW",
    "握型／慣用手：大型對稱機身，右手側鍵，低鼠背適合趴握或抓握微調",
    "連線：2.4 GHz 無線（小接收器或增強型接收器）、USB 有線，未列藍牙",
    "感測器／解析度：光學，原廠 DPI 400／800／1000／1200／1600／3200",
    "回報率：125／500／1000／2000／4000 Hz，4K 使用增強型接收器",
    "按鍵／滾輪：7 個按鈕、24 段滾輪、Fast／Normal 點擊回應",
    "供電／續航：USB-C 線或增強型接收器充電；官方 1000／2000／4000 Hz 約 80／30／24 小時",
    "系統／軟體：USB 隨插即用，DPI、回報率及設定可由硬體切換",
    "尺寸：長 128.9 x 寬 66.8 x 高 37.3 mm（全長與最寬最高處）；前高 29.2 mm",
    "重量：本體 55 g",
    "隨附配件：增強型無線接收器、小型無線接收器、1.8 m USB-C 線、轉接器與黑白替換滑鼠腳貼"
  ],
  "description": "手掌較大又想保留指尖微調空間，這款淺灰色無線滑鼠採低背長機身，重 55 公克。適合右手趴握或抓握，隨附 4K 接收器兼充電座。",
  "descriptionSources": [
    "https://image.benq.com/is/image/benqco/fk1-dw-measurement?wid=1400&fmt=png-alpha",
    "https://24h.pchome.com.tw/prod/DCAN33-A900K2FU6"
  ],
  "pros": [
    "大型低背與高背 ZA12-DW 有實質握型差異",
    "55 g 本體，增強接收器可兼作充電座",
    "免驅動硬體設定可調 DPI 與回報率"
  ],
  "cons": [
    "4K 續航約 24 小時，較 1K 的 80 小時短",
    "長 128.9 mm 低背握型仍需試握，未必適合小手",
    "原始開箱有一顆尾殼裝配公差回報，尚未達集中問題門檻"
  ],
  "bestFor": "偏好大型低背、趴握或抓握微調與免驅動設定的右手 FPS 玩家。",
  "recommendation": "和高背 ZA12-DW、較小 FK2-DW 試握比較，依手掌長度和掌心支撐選擇；4K 回報率會縮短續航。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 4750,
    "currency": "TWD",
    "converted": 4750,
    "sourceUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900K2FU6",
    "sourceTitle": "PChome｜ZOWIE FK1-DW 淺灰 4K 無線電競滑鼠",
    "evidenceSnippet": "2026-11-26，PChome DCAN33-A900K2FU6（ZOWIE FK1-DW 淺灰 4K）單件 NT$4,990，滿 NT$2,000 現折 NT$240，公開折扣價 NT$4,750，庫存 11 件。",
    "sourceKind": "retailer_page",
    "confidence": "medium",
    "checkedAt": "2026-12-28",
    "note": "核對 11 月 24 至 30 日公開活動、同日原頁和庫存，與 Lowcast 同刊登 98 天最低價一致。未扣個人券、點數或信用卡回饋。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-20",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"FK1-DW\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22FK1-DW%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"FK1-DW\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22FK1-DW%22"
      }
    ]
  },
  "score": 84,
  "voltage": "滑鼠透過 USB-C 線或增強型接收器充電；原廠台灣頁未列額定充電電流或隨附市電變壓器。",
  "warranty": "BenQ 台灣合法經銷購買，滑鼠本體自發票日起原廠保固一年，附屬耗材依條款。",
  "tags": [
    "電競推薦",
    "台灣公司貨",
    "55g",
    "4K",
    "低背",
    "大型"
  ],
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900K2FU6",
    "value": 5,
    "count": 2,
    "checkedAt": "2026-12-27"
  }
},
{
  "id": "mouse-logitech-mobi-fold",
  "category": "mouse",
  "brand": "Logitech",
  "model": "Mobi Fold",
  "name": "Mobi Fold 珍珠白 910-007634 無線折疊滑鼠（不附接收器）",
  "type": "standard",
  "rank": 39,
  "budget": "mid",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 2490,
    "converted": 2490,
    "basis": "retailer_current",
    "confidence": "2026-12-28 核對主商品版本、單件報價及供貨狀態",
    "note": "2026-12-28 PChome Mobi Fold 珍珠白（910-007634，不附 Bolt 接收器）單件 NT$2,490，未扣個人券或回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "無需到府安裝，藍牙自行配對；Bolt接收器及USB-C充電線另購。"
  },
  "image": "https://resource.logitech.com/c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mobi-fold-mouse/gallery/mobi-fold-off-white-top-angle-gallery-1.png",
  "buyUrl": "https://24h.pchome.com.tw/prod/DCAN87-A900K9KMM",
  "buyLabel": "PChome",
  "specs": [
    "類型：標準型可折疊行動辦公滑鼠，台灣consumer珍珠白910-007634",
    "握型／慣用手：左右手通用對稱機身，展開使用、單方向折疊收納，不可強行攤平",
    "連線：Bluetooth Low Energy 5.1，Easy-Switch最多3台；相容另購Logi Bolt接收器",
    "感測器／解析度：PAW3222光學，400–4000 DPI、100 DPI遞增，額定800 DPI",
    "回報率：台灣官方未標示",
    "按鍵／滾輪：4鍵（左右鍵及觸控面板下的前進／後退），2鍵可自訂；自適應觸控捲動，無實體滾輪",
    "供電／續航：100mAh充電式鋰電池、USB-C充電；官方估計藍牙32天／Bolt33天，依使用情境而異",
    "系統／軟體：Windows、macOS、ChromeOS、Linux、Android、iPadOS；Options+進階功能限支援的Windows/macOS，觸控tap與中鍵功能依系統而異",
    "尺寸：高 33 x 寬 57 x 深 122 mm",
    "重量：本體 79 g",
    "隨附配件：滑鼠、使用者文件；不附Logi Bolt接收器、USB-C線或市電充電器"
  ],
  "description": "出差時把珍珠白滑鼠折起來就能關機收納，展開後左右手都可用觸控板捲動網頁。支援三台藍牙裝置切換，這款未附 Bolt 接收器。",
  "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/mobi-fold-mouse.910-007634", "https://24h.pchome.com.tw/prod/DCAN87-A900K9KMM"],
  "pros": [
    "折疊即可收納並關機，79g本體便於攜帶",
    "左右手通用，最多配對3台裝置",
    "可透過Options+自訂兩個中間實體鍵並調整指標及捲動速度"
  ],
  "cons": [
    "觸控捲動需適應，已有少數不順或不回應回報，未達集中問題門檻",
    "中鍵按住及touch tap映射有特定系統回報；最新Options+正式修復尚未確認，CAD拖曳者應先試用",
    "Bolt接收器、USB-C線另購，USB僅用於充電；不能強行攤平"
  ],
  "bestFor": "重視薄小收納、左右手通用及跨筆電／平板切換的短時行動辦公。",
  "recommendation": "作為出差或通勤副滑鼠較合適；長時間桌面工作、精準捲動或依賴中鍵按住拖曳者，應先比較實體滾輪款並測試常用軟體。",
  "releaseDate": "2026-06-12",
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
    "checkedAt": "2026-11-22",
    "note": "Lowcast同PChome SKU無歷史頁；BigGo同珍珠白SKU僅顯示今日2690，飛比2490候選與momo原頁2690不一致，且含不同顏色/Business/套裝。Mobile01的2483含卡與支付回饋，不採。尚無同台灣版本可回溯、公開新品條件完整的歷史最低價證據。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-22",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Mobi Fold\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Mobi%20Fold%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Mobi Fold\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Mobi%20Fold%22"
      }
    ]
  },
  "score": 76,
  "voltage": "USB-C充電、內建100mAh鋰電池；台灣官方未列額定充電電壓／電流，不附市電充電器，請依原廠指示使用相容USB電源。",
  "warranty": "Logitech台灣官方1年有限硬體保固；PChome台灣新品頁同列一年有限硬體保固，可循羅技台灣支援申請。",
  "tags": [
    "辦公推薦",
    "台灣公司貨",
    "折疊收納",
    "左右手通用",
    "三裝置",
    "79g"
  ]
},
{
  "id": "mouse-logitech-m850-l",
  "category": "mouse",
  "brand": "Logitech",
  "model": "M850 L",
  "name": "Signature Comfort Plus M850 L 石墨黑 910-007723 多工舒適無線滑鼠（不附接收器）",
  "type": "standard",
  "rank": 40,
  "budget": "mid",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 1790,
    "converted": 1790,
    "basis": "retailer_current",
    "confidence": "2026-12-26 羅技台灣旗艦店核對完整料號、主售價與該選項供貨狀態",
    "note": "2026-12-26 羅技台灣旗艦店 910-007723 現貨 NT$1,790，未扣會員折抵、贈品或點數。"
  },
  "installation": {
    "status": "not_stated",
    "note": "無需到府安裝，自行藍牙配對；Logi Bolt接收器另購。"
  },
  "image": "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-plus-m850l/gallery/graphite/signature-comfort-plus-m850-l-mouse-graphite-top-angle-gallery-1.png",
  "buyUrl": "https://store.logitech.tw/products/m850l?variant=45152965689367",
  "buyLabel": "羅技台灣旗艦店（910-007723）",
  "specs": [
    "類型：標準型右手辦公滑鼠；台灣consumer石墨黑910-007723",
    "握型／慣用手：右手塑形、掌墊與拇指托，大手掌握較適合；小手先試握",
    "連線：Bluetooth Low Energy，Easy-Switch最多3台；相容另購Logi Bolt接收器，不支援Unifying",
    "感測器／解析度：Pluto ONE／羅技先進光學；400–4000 DPI、100 DPI遞增，額定1000 DPI",
    "回報率：台灣官方未標示",
    "按鍵／滾輪：6鍵、4鍵可自訂；SmartWheel逐行／快速捲動，虛擬水平捲動；無拇指輪或手勢實體鍵",
    "供電／續航：1顆3號AA鹼性電池；藍牙／Bolt官方最長24個月，依使用情況而異",
    "系統／軟體：Windows10/11、macOS12、ChromeOS、Linux、iPadOS15、Android12以上；Options+／Logi Tune自訂，非Windows/macOS以基本功能為主",
    "尺寸：高 121.8 x 寬 74.3 x 深 44.2 mm",
    "重量：本體不含電池／接收器 82.9 g；含電池不含接收器 107.9 g",
    "隨附配件：滑鼠、1顆AA電池、使用者文件；不附Logi Bolt接收器"
  ],
  "description": "手掌較大、習慣用右手整理報表，可將掌心靠在軟墊上，拇指另有托座。石墨黑大尺寸滑鼠配備 SmartWheel，藍牙可切換三台裝置，未附接收器。",
  "descriptionSources": ["https://secure.logitech.com/zh-tw/shop/p/signature-comfort-plus-m850l.910-007723", "https://store.logitech.tw/products/m850l?variant=45152965689367"],
  "pros": [
    "掌墊、拇指托與橡膠側握把提供掌握支撐",
    "SmartWheel兼顧逐行與快速捲動，點擊較安靜",
    "3台Easy-Switch、AA電池可更換，台灣一年有限硬體保固"
  ],
  "cons": [
    "含AA電池107.9g且僅右手大機身，小手及輕量行動用途應先試握",
    "Logi Bolt接收器另購，無有線USB操作與充電功能",
    "進階按鍵／水平捲動需支援的軟體與系統；掌墊舒適度依握型而異"
  ],
  "bestFor": "重視掌握支撐、安靜點擊與三裝置切換的大手右手辦公族。",
  "recommendation": "適合固定桌面長時間文書；先試握掌墊位置，並確認公司電腦可安裝Options+。有Bolt需求時把另購接收器與運費一併比較，不把Business版附品及保固套入本款。",
  "releaseDate": "2026-06",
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
    "checkedAt": "2026-11-23",
    "note": "人工查FindPrice、飛比及Lowcast同PChome主SKU；Lowcast記錄2026/11/9–11/11 NT$1590，但原始頁為多色主SKU，歷史未綁定台灣石墨黑910-007723／單件公開條件，不逕用為本選定版本史低。兩站現價索引含M840L、企業版、MK880與不同顏色，均不可混用；未以1790現價推定史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-23",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"M850 L\" (問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22M850%20L%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95%29"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"M850 L\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22M850%20L%22%20%28problem%20OR%20issue%20OR%20defect%20OR%20failure%29"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"M850 L\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22M850%20L%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97%29"
      }
    ]
  },
  "score": 82,
  "voltage": "1顆AA鹼性電池供電，不需台灣市電；不可對一次性電池充電。無USB有線供電或充電功能。",
  "warranty": "Logitech台灣consumer 910-007723官方1年有限硬體保固，可循羅技台灣支援申請；非Business版2年保固。",
  "tags": [
    "辦公推薦",
    "台灣公司貨",
    "掌墊支撐",
    "右手大手",
    "三裝置",
    "可換AA電池"
  ]
},
{
  "id": "mouse-zowie-fk2-ew",
  "category": "mouse",
  "brand": "ZOWIE",
  "model": "FK2-EW",
  "name": "FK2-EW 黑色 8K 無線電競滑鼠",
  "type": "standard",
  "rank": 42,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 5690,
    "converted": 5690,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome FK2-EW 品號公開報價 NT$5,690。未另扣個人券、點數或刷卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "USB接收器與隨附線材可自行連接；通路未提供到府安裝服務。"
  },
  "image": "https://image.benq.com/is/image/benqco/04-fk2-ew-front-left45?wid=1000&hei=1000&fmt=png-alpha",
  "buyUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900KS492",
  "buyLabel": "PChome 24h 購物（黑色）",
  "specs": [
    "類型：標準型無線電競滑鼠，黑色 FK2-EW",
    "握型／慣用手：中型對稱機身、右手側鍵；低鼠背，留較多指尖微調空間；原廠腰寬 58.8 mm",
    "連線：2.4 GHz 無線；USB 2.0／3.0 隨插即用，未列藍牙",
    "感測器／解析度：光學；官方台灣頁未列感測器料號，DPI 400／800／1000／1200／1600／3200，另可調100–42000",
    "回報率：125／500／1000／2000／4000／8000 Hz，隨附8K增強型接收器",
    "按鍵／滾輪：7個按鈕、24段滾輪、分離式Rhythm Click按鍵，Fast／Normal點擊回應",
    "供電／續航：USB線或接收器充電座；Performance off於1／2／4／8K約143／93／48／29小時，Performance on約29／28／25／22小時",
    "系統／軟體：免驅動，硬體調整DPI、回報率、工作高度、點擊回應與Motion Sync；官方未列完整OS版本表",
    "尺寸：長 125.1 x 寬 64.9 x 高 36.4 mm（原廠本體標尺）；前高 29.2 mm",
    "重量：本體 50 g",
    "隨附配件：8K 增強型無線接收器兼充電座、USB Type-C 轉接器、1.8 m 線及替換鼠貼。原廠列 Type H，硬派列 Type E，請向賣場確認出貨版本。"
  ],
  "description": "微調準星時喜歡留點掌心空間，可選中型低背對稱鼠。黑色機身約 50 公克，配上分離式按鍵，隨附的 8K 無線接收器還能當充電座。",
  "descriptionSources": [
    "https://zowie.benq.com/zh-tw/mouse/fk2-ew.html",
    "https://www.inpad.com.tw/product.php?act=view&id=14728",
    "https://24h.pchome.com.tw/prod/DCAN33-A900KS492"
  ],
  "pros": [
    "約50g機身，與同系列另一款有實際握型差異",
    "8K接收器隨附並兼作充電座",
    "免驅動硬體設定，支援Motion Sync與效能模式"
  ],
  "cons": [
    "不同來源的替換鼠貼型號有出入，若在意配件版本，請先向賣場確認。",
    "8K效能模式官方續航約22小時，明顯短於1K省電設定",
    "新款長期第一人稱回報仍少，不借舊DW耐用性或U2-EW個案推定"
  ],
  "bestFor": "偏好中型低背滑鼠、常用指尖微調準星的右手 FPS 玩家。",
  "recommendation": "試握時留意掌心支撐和指尖移動空間。想比較兩側內縮的握感，可一起試用 U2-EW。開啟 8K 回報率前，先評估電腦負載和充電頻率。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 4890,
    "currency": "TWD",
    "converted": 4890,
    "sourceUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900KS492",
    "sourceTitle": "PChome｜ZOWIE FK2-EW 黑色 8K 無線電競滑鼠",
    "evidenceSnippet": "2026-12-31 的 DCAN33-A900KS492 主商品為黑色 FK2-EW（低背），單支 NT$5,490 符合滿 5,000 折 600 元，折後 NT$4,890。當日庫存 7 支，未標預購。",
    "sourceKind": "retailer_promo",
    "confidence": "medium",
    "checkedAt": "2027-01-01",
    "note": "原頁單件滿額活動和同品號折後價相符，未計個人券與刷卡回饋。這是 12 月 31 日紀錄，活動期間仍可能改價。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-29",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"FK2-EW\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22FK2-EW%22"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"FK2-EW\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22FK2-EW%22"
      }
    ]
  },
  "score": 85,
  "voltage": "USB 2.0／3.0接收器與USB線供電／充電；本次台灣官方產品頁未列額定V/A，下載搜尋未提供本款EW手冊，不由USB外型、NCC或BSMI推算；未列隨附市電變壓器。",
  "warranty": "ZOWIE 台灣電競滑鼠本體自發票日起保固 1 年。線材、鼠貼等耗材不在免費保固範圍，專案商品另依活動條款。",
  "tags": [
    "電競推薦",
    "8K",
    "50g",
    "低背"
  ]
},
{
  "id": "mouse-zowie-u2-ew",
  "category": "mouse",
  "brand": "ZOWIE",
  "model": "U2-EW",
  "name": "U2-EW 黑色 8K 無線電競滑鼠",
  "type": "standard",
  "rank": 41,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 5690,
    "converted": 5690,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome U2-EW 品號公開報價 NT$5,690。未另扣個人券、點數或刷卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "USB接收器與隨附線材可自行連接；通路未提供到府安裝服務。"
  },
  "image": "https://image.benq.com/is/image/benqco/04-u2-ew-front-left45?wid=1000&hei=1000&fmt=png-alpha",
  "buyUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900KS4GC",
  "buyLabel": "PChome 24h 購物（黑色）",
  "specs": [
    "類型：標準型無線電競滑鼠，黑色 U2-EW",
    "握型／慣用手：中型對稱機身、右手側鍵；左右側內縮腰身，偏抓握與多角度移動；原廠腰寬 58.4 mm",
    "連線：2.4 GHz 無線；USB 2.0／3.0 隨插即用，未列藍牙",
    "感測器／解析度：光學；官方台灣頁未列感測器料號，DPI 400／800／1000／1200／1600／3200，另可調100–42000",
    "回報率：125／500／1000／2000／4000／8000 Hz，隨附8K增強型接收器",
    "按鍵／滾輪：7個按鈕、24段滾輪、分離式Rhythm Click按鍵，Fast／Normal點擊回應",
    "供電／續航：USB線或接收器充電座；Performance off於1／2／4／8K約143／93／48／29小時，Performance on約29／28／25／22小時",
    "系統／軟體：免驅動，硬體調整DPI、回報率、工作高度、點擊回應與Motion Sync；官方未列完整OS版本表",
    "尺寸：長 123.3 x 寬 64.3 x 高 38.1 mm（原廠本體標尺）；前高 31.8 mm",
    "重量：本體 52 g",
    "隨附配件：8K 增強型無線接收器兼充電座、USB Type-C 轉接器、1.8 m 線及替換鼠貼。原廠列 Type H，硬派列 Type E，請向賣場確認出貨版本。"
  ],
  "description": "右手抓握快速變換瞄準方向，兩側內縮的腰身能讓手指扣住滑鼠。這款中型黑色對稱鼠約重 52 公克，搭配分離式按鍵與可當充電座的 8K 無線接收器。",
  "descriptionSources": [
    "https://zowie.benq.com/zh-tw/mouse/u2-ew.html",
    "https://www.inpad.com.tw/zh-tw/product.php?act=view&id=14731",
    "https://24h.pchome.com.tw/prod/DCAN33-A900KS4GC"
  ],
  "pros": [
    "約52g機身，與同系列另一款有實際握型差異",
    "8K接收器隨附並兼作充電座",
    "免驅動硬體設定，支援Motion Sync與效能模式"
  ],
  "cons": [
    "不同來源的替換鼠貼型號有出入，若在意配件版本，請先向賣場確認。",
    "8K效能模式官方續航約22小時，明顯短於1K省電設定",
    "早期贈樣評測仍提指紋油痕與偏響滾輪，未達集中災情門檻"
  ],
  "bestFor": "習慣右手抓握、偏好內縮腰身及多方向移動的 FPS 玩家。",
  "recommendation": "試握時留意拇指和無名指能否自然貼合兩側。偏好低背手感可一起試用 FK2-EW。開啟 8K 回報率前，先評估電腦負載和充電頻率。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 4890,
    "currency": "TWD",
    "converted": 4890,
    "sourceUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900KS4GC",
    "sourceTitle": "PChome｜ZOWIE U2-EW 黑色 8K 無線電競滑鼠",
    "evidenceSnippet": "2026-12-31 的 DCAN33-A900KS4GC 主商品為黑色 U2-EW（內凹握型），單支 NT$5,490 符合滿 5,000 折 600 元，折後 NT$4,890。當日庫存 9 支，未標預購。",
    "sourceKind": "retailer_promo",
    "confidence": "medium",
    "checkedAt": "2027-01-01",
    "note": "原頁單件滿額活動和同品號折後價相符，未計個人券與刷卡回饋。這是 12 月 31 日紀錄，活動期間仍可能改價。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-29",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"U2-EW\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22U2-EW%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"U2-EW\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22U2-EW%22"
      }
    ]
  },
  "score": 86,
  "voltage": "USB 2.0／3.0接收器與USB線供電／充電；本次台灣官方產品頁未列額定V/A，下載搜尋未提供本款EW手冊，不由USB外型、NCC或BSMI推算；未列隨附市電變壓器。",
  "warranty": "ZOWIE 台灣電競滑鼠本體自發票日起保固 1 年。線材、鼠貼等耗材不在免費保固範圍，專案商品另依活動條款。",
  "tags": [
    "電競推薦",
    "8K",
    "52g",
    "抓握"
  ]
},
{
  "id": "mouse-zowie-ec1-ew",
  "category": "mouse",
  "brand": "ZOWIE",
  "model": "EC1-EW",
  "name": "EC1-EW 黑色 8K 無線電競滑鼠（台灣預購）",
  "type": "standard",
  "rank": 43,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 5490,
    "converted": 5490,
    "basis": "retailer_current",
    "confidence": "2027-01-02 核對同款預購報價及交期",
    "note": "PC Party 大型黑色 EC1-EW 預購 NT$5,490，預計 2027 年 1 月底交貨。若到貨不足，按下單付款順序安排出貨。",
    "preorder": true
  },
  "installation": {
    "status": "not_stated",
    "note": "USB接收器與隨附線材自行連接；通路未列到府安裝。"
  },
  "image": "https://image.benq.com/is/image/benqco/04-ec1-ew-front-left45?wid=1400&fmt=png-alpha",
  "buyUrl": "https://www.pcparty.com.tw/zh-hant/products/pcparty-zowie-ec-ew?variation=6b08f6954c03f7001433c1c5",
  "buyLabel": "台灣新品預購（查看原頁交期）",
  "specs": [
    "類型：標準型無線電競滑鼠，黑色 EC1-EW（台灣預購）",
    "握型／慣用手：大型右手非對稱機身、側鍵；偏大手掌握，前寬64.4mm與腰寬64.2mm",
    "連線：2.4 GHz無線；USB 2.0／3.0隨插即用，未列藍牙",
    "感測器／解析度：光學；官方台灣頁未列感測器料號，DPI 400／800／1000／1200／1600／3200，另可調100–42000",
    "回報率：125／500／1000／2000／4000／8000 Hz，隨附8K增強型接收器",
    "按鍵／滾輪：7個按鈕、24段滾輪、分離式Rhythm Click按鍵，Fast／Normal點擊回應",
    "供電／續航：USB線或接收器充電座；Performance off於1／2／4／8K約143／93／48／29小時，Performance on約29／28／25／22小時；額定V/A未標示",
    "系統／軟體：免驅動硬體調整DPI、回報率、工作高度、點擊回應與Motion Sync；Auto Game Mode透過ZOWIE Setting to Share，官方未列完整OS版本表",
    "尺寸：長 129.4 x 寬 69.3 x 高 42.3 mm（原廠本體標尺）；前高 33.6 mm",
    "重量：本體 55 g",
    "隨附配件：8K增強型無線接收器兼充電座、USB Type-C轉接器、1.8m線及替換鼠貼；官方Type G與通路Type E標示不一，依實際到貨確認"
  ],
  "description": "偏好整個手掌貼住滑鼠的玩家，可用寬 64.2 公釐的腰身和右手非對稱輪廓承托手掌。黑色大型款約重 55 公克，搭配分離式按鍵，無線回報率最高 8000 Hz。",
  "descriptionSources": [
    "https://image.benq.com/is/image/benqco/07-ec1-ew-measurement?wid=1400&fmt=png-alpha",
    "https://www.pcparty.com.tw/zh-hant/products/pcparty-zowie-ec-ew?variation=6b08f6954c03f7001433c1c5"
  ],
  "pros": [
    "約55g，保留EC系列右手非對稱握型",
    "8K增強型接收器兼充電座隨附",
    "硬體免驅動調整主要設定，支援Motion Sync與效能模式"
  ],
  "cons": [
    "台灣仍為預購，預計 2027 年 1 月底交貨，實際日期依通路通知",
    "8K Performance on官方續航約22小時，遠短於1K關閉效能模式",
    "新EW長期第一人稱資料稀少；V/A與最終鼠貼型號仍需到貨核對"
  ],
  "bestFor": "可等待預購、偏好大型EC右手人體工學握型的FPS玩家，購前先試握。",
  "recommendation": "電競握型補充：先比較EC1-EW與現售對應DW價差，評估8K的CPU負載、續航及手型；預購交付前不作台灣Top Pick。",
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
    "checkedAt": "2026-12-01",
    "note": "EC1-EW已查BigGo、FindPrice、Feebee及兩台灣通路；只有5490當期預購價、共用商品/EC1預設選項與缺日期的比價，沒有同型可核過往日期及交易條件的低價。預購現價不推史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-01",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"EC1-EW\" site:ptt.cc",
        "queryUrl": "https://www.google.com/search?q=%22EC1-EW%22%20site%3Aptt.cc"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"EC1-EW\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22EC1-EW%22%20site%3Amobile01.com"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"EC1-EW\" site:reddit.com/r/MouseReview",
        "queryUrl": "https://www.google.com/search?q=%22EC1-EW%22%20site%3Areddit.com%2Fr%2FMouseReview"
      }
    ]
  },
  "score": 85,
  "voltage": "USB 2.0／3.0接收器與USB線供電／充電；本次台灣官方產品頁未列額定V/A，EW專屬手冊及保固支援路徑404，不由USB外型、NCC或BSMI推算；未列隨附市電變壓器。",
  "warranty": "PCPARTY台灣新品預購，同商品頁所選EC1-EW選項及規格明列1年保固；依發票與原廠條款，耗材另依規定。",
  "tags": [
    "電競推薦",
    "台灣預購",
    "8K",
    "55g",
    "右手人體工學",
    "大型"
  ]
},
{
  "id": "mouse-zowie-ec2-ew",
  "category": "mouse",
  "brand": "ZOWIE",
  "model": "EC2-EW",
  "name": "EC2-EW 黑色 8K 無線電競滑鼠（台灣預購）",
  "type": "standard",
  "rank": 44,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 5490,
    "converted": 5490,
    "basis": "retailer_current",
    "confidence": "2027-01-02 核對同款預購報價及交期",
    "note": "PC Party 中型黑色 EC2-EW 預購 NT$5,490，預計 2027 年 1 月底交貨。若到貨不足，按下單付款順序安排出貨。",
    "preorder": true
  },
  "installation": {
    "status": "not_stated",
    "note": "USB接收器與隨附線材自行連接；通路未列到府安裝。"
  },
  "image": "https://image.benq.com/is/image/benqco/04-ec2-ew-front-left45?wid=1400&fmt=png-alpha",
  "buyUrl": "https://www.pcparty.com.tw/zh-hant/products/pcparty-zowie-ec-ew?variation=6b08f6954c03f7001433c1c6",
  "buyLabel": "台灣新品預購（查看原頁交期）",
  "specs": [
    "類型：標準型無線電競滑鼠，黑色 EC2-EW（台灣預購）",
    "握型／慣用手：中型右手非對稱機身、側鍵；適合偏好EC人體工學握感者，腰寬60.8mm",
    "連線：2.4 GHz無線；USB 2.0／3.0隨插即用，未列藍牙",
    "感測器／解析度：光學；官方台灣頁未列感測器料號，DPI 400／800／1000／1200／1600／3200，另可調100–42000",
    "回報率：125／500／1000／2000／4000／8000 Hz，隨附8K增強型接收器",
    "按鍵／滾輪：7個按鈕、24段滾輪、分離式Rhythm Click按鍵，Fast／Normal點擊回應",
    "供電／續航：USB線或接收器充電座；Performance off於1／2／4／8K約143／93／48／29小時，Performance on約29／28／25／22小時；額定V/A未標示",
    "系統／軟體：免驅動硬體調整DPI、回報率、工作高度、點擊回應與Motion Sync；Auto Game Mode透過ZOWIE Setting to Share，官方未列完整OS版本表",
    "尺寸：長 123 x 寬 65 x 高 42.1 mm（原廠本體標尺）；前高 33 mm",
    "重量：本體 52 g",
    "隨附配件：8K增強型無線接收器兼充電座、USB Type-C轉接器、1.8m線及替換鼠貼；官方Type G與通路Type E標示不一，依實際到貨確認"
  ],
  "description": "喜歡右手人體工學曲線但想保留操作空間，可試腰寬 60.8 公釐的中型款。黑色機身約重 52 公克，配 24 段滾輪和 8K 增強型無線接收器。",
  "descriptionSources": [
    "https://image.benq.com/is/image/benqco/07-ec2-ew-measurement?wid=1400&fmt=png-alpha",
    "https://www.pcparty.com.tw/zh-hant/products/pcparty-zowie-ec-ew?variation=6b08f6954c03f7001433c1c6"
  ],
  "pros": [
    "約52g，保留EC系列右手非對稱握型",
    "8K增強型接收器兼充電座隨附",
    "硬體免驅動調整主要設定，支援Motion Sync與效能模式"
  ],
  "cons": [
    "台灣仍為預購，預計 2027 年 1 月底交貨，實際日期依通路通知",
    "8K Performance on官方續航約22小時，遠短於1K關閉效能模式",
    "新EW長期第一人稱資料稀少；V/A與最終鼠貼型號仍需到貨核對"
  ],
  "bestFor": "可等待預購、偏好中型EC右手人體工學握型的FPS玩家，購前先試握。",
  "recommendation": "電競握型補充：先比較EC2-EW與現售對應DW價差，評估8K的CPU負載、續航及手型；預購交付前不作台灣Top Pick。",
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
    "checkedAt": "2026-12-01",
    "note": "EC2-EW已查BigGo、FindPrice、Feebee及兩台灣通路；只有5490當期預購價、共用商品/EC1預設選項與缺日期的比價，沒有同型可核過往日期及交易條件的低價。預購現價不推史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-01",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"EC2-EW\" site:ptt.cc",
        "queryUrl": "https://www.google.com/search?q=%22EC2-EW%22%20site%3Aptt.cc"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"EC2-EW\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22EC2-EW%22%20site%3Amobile01.com"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"EC2-EW\" site:reddit.com/r/MouseReview",
        "queryUrl": "https://www.google.com/search?q=%22EC2-EW%22%20site%3Areddit.com%2Fr%2FMouseReview"
      }
    ]
  },
  "score": 85,
  "voltage": "USB 2.0／3.0接收器與USB線供電／充電；本次台灣官方產品頁未列額定V/A，EW專屬手冊及保固支援路徑404，不由USB外型、NCC或BSMI推算；未列隨附市電變壓器。",
  "warranty": "PCPARTY台灣新品預購，同商品頁所選EC2-EW選項及規格明列1年保固；依發票與原廠條款，耗材另依規定。",
  "tags": [
    "電競推薦",
    "台灣預購",
    "8K",
    "52g",
    "右手人體工學",
    "中型"
  ]
},
{
  "id": "mouse-zowie-ec3-ew",
  "category": "mouse",
  "brand": "ZOWIE",
  "model": "EC3-EW",
  "name": "EC3-EW 黑色 8K 無線電競滑鼠（台灣預購）",
  "type": "standard",
  "rank": 45,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 5490,
    "converted": 5490,
    "basis": "retailer_current",
    "confidence": "2027-01-02 核對同款預購報價及交期",
    "note": "PC Party 小型黑色 EC3-EW 預購 NT$5,490，預計 2027 年 1 月底交貨。若到貨不足，按下單付款順序安排出貨。",
    "preorder": true
  },
  "installation": {
    "status": "not_stated",
    "note": "USB接收器與隨附線材自行連接；通路未列到府安裝。"
  },
  "image": "https://image.benq.com/is/image/benqco/04-ec3-ew-front-left45?wid=1400&fmt=png-alpha",
  "buyUrl": "https://www.pcparty.com.tw/zh-hant/products/pcparty-zowie-ec-ew?variation=6b08f6954c03f7001433c1c7",
  "buyLabel": "台灣新品預購（查看原頁交期）",
  "specs": [
    "類型：標準型無線電競滑鼠，黑色 EC3-EW（台灣預購）",
    "握型／慣用手：小型右手非對稱機身、側鍵；較短機身利於小手或抓握，腰寬60.5mm",
    "連線：2.4 GHz無線；USB 2.0／3.0隨插即用，未列藍牙",
    "感測器／解析度：光學；官方台灣頁未列感測器料號，DPI 400／800／1000／1200／1600／3200，另可調100–42000",
    "回報率：125／500／1000／2000／4000／8000 Hz，隨附8K增強型接收器",
    "按鍵／滾輪：7個按鈕、24段滾輪、分離式Rhythm Click按鍵，Fast／Normal點擊回應",
    "供電／續航：USB線或接收器充電座；Performance off於1／2／4／8K約143／93／48／29小時，Performance on約29／28／25／22小時；額定V/A未標示",
    "系統／軟體：免驅動硬體調整DPI、回報率、工作高度、點擊回應與Motion Sync；Auto Game Mode透過ZOWIE Setting to Share，官方未列完整OS版本表",
    "尺寸：長 118.4 x 寬 65.6 x 高 41.1 mm（原廠本體標尺）；前高 32.8 mm",
    "重量：本體 52 g",
    "隨附配件：8K增強型無線接收器兼充電座、USB Type-C轉接器、1.8m線及替換鼠貼；官方Type G與通路Type E標示不一，依實際到貨確認"
  ],
  "description": "手小或偏好抓握時，較短的鼠身方便用指尖調整位置。這款黑色小型右手滑鼠重約 52 公克，腰寬 60.5 公釐，隨附 8K 無線接收器。",
  "descriptionSources": [
    "https://image.benq.com/is/image/benqco/07-ec3-ew-measurement?wid=1400&fmt=png-alpha",
    "https://www.pcparty.com.tw/zh-hant/products/pcparty-zowie-ec-ew?variation=6b08f6954c03f7001433c1c7"
  ],
  "pros": [
    "約52g，保留EC系列右手非對稱握型",
    "8K增強型接收器兼充電座隨附",
    "硬體免驅動調整主要設定，支援Motion Sync與效能模式"
  ],
  "cons": [
    "台灣仍為預購，預計 2027 年 1 月底交貨，實際日期依通路通知",
    "8K Performance on官方續航約22小時，遠短於1K關閉效能模式",
    "新EW長期第一人稱資料稀少；V/A與最終鼠貼型號仍需到貨核對"
  ],
  "bestFor": "可等待預購、偏好小型EC右手人體工學握型的FPS玩家，購前先試握。",
  "recommendation": "電競握型補充：先比較EC3-EW與現售對應DW價差，評估8K的CPU負載、續航及手型；預購交付前不作台灣Top Pick。",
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
    "checkedAt": "2026-12-01",
    "note": "EC3-EW已查BigGo、FindPrice、Feebee及兩台灣通路；只有5490當期預購價、共用商品/EC1預設選項與缺日期的比價，沒有同型可核過往日期及交易條件的低價。預購現價不推史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-01",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"EC3-EW\" site:ptt.cc",
        "queryUrl": "https://www.google.com/search?q=%22EC3-EW%22%20site%3Aptt.cc"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"EC3-EW\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22EC3-EW%22%20site%3Amobile01.com"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"EC3-EW\" site:reddit.com/r/MouseReview",
        "queryUrl": "https://www.google.com/search?q=%22EC3-EW%22%20site%3Areddit.com%2Fr%2FMouseReview"
      }
    ]
  },
  "score": 85,
  "voltage": "USB 2.0／3.0接收器與USB線供電／充電；本次台灣官方產品頁未列額定V/A，EW專屬手冊及保固支援路徑404，不由USB外型、NCC或BSMI推算；未列隨附市電變壓器。",
  "warranty": "PCPARTY台灣新品預購，同商品頁所選EC3-EW選項及規格明列1年保固；依發票與原廠條款，耗材另依規定。",
  "tags": [
    "電競推薦",
    "台灣預購",
    "8K",
    "52g",
    "右手人體工學",
    "小型"
  ]
},
{
  "id": "mouse-zowie-za13-ew",
  "category": "mouse",
  "brand": "ZOWIE",
  "model": "ZA13-EW",
  "name": "ZA13-EW 黑色 8K 無線電競滑鼠",
  "type": "standard",
  "rank": 46,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 5690,
    "converted": 5690,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome ZA13-EW 品號公開報價 NT$5,690。未另扣個人券、點數或刷卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "USB接收器與隨附線材自行連接；通路未列到府安裝。"
  },
  "image": "https://image.benq.com/is/image/benqco/04-za13-ew-front-left45?$ResponsivePreset$&fmt=png-alpha&wid=1400",
  "buyUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900KS4DU",
  "buyLabel": "PChome 24h 購物（黑色）",
  "specs": [
    "類型：標準型無線電競滑鼠，黑色 ZA13-EW",
    "握型／慣用手：小型對稱機身、右手專用側鍵與高鼠背；偏好掌心支撐的抓握玩家，前寬60mm、腰寬57mm，建議先試握",
    "連線：2.4 GHz無線；USB 2.0／3.0隨插即用，未列藍牙",
    "感測器／解析度：光學；官方台灣頁未列感測器料號，DPI 400／800／1000／1200／1600／3200，另可調100–42000",
    "回報率：125／500／1000／2000／4000／8000 Hz，隨附8K增強型接收器",
    "按鍵／滾輪：7個按鈕、24段滾輪、分離式Rhythm Click按鍵，Fast／Normal點擊回應",
    "供電／續航：USB線或接收器充電座；Performance off於1／2／4／8K約143／93／48／29小時，Performance on約29／28／25／22小時；額定V/A未標示",
    "系統／軟體：免驅動硬體調整DPI、回報率、工作高度、點擊回應與Motion Sync；Auto Game Mode透過ZOWIE Setting to Share，官方未列完整OS版本表",
    "尺寸：長 121.7 x 寬 62.8 x 高 40.2 mm（原廠本體標尺）；前高 29.1 mm",
    "重量：本體 50 g",
    "隨附配件：8K 增強型無線接收器兼充電座、USB Type-C 轉接器、1.8 m 線及替換鼠貼。原廠列 Type H，硬派列 Type E，請向賣場確認出貨版本。"
  ],
  "description": "小手抓握想讓掌心靠住鼠背，這款黑色小型對稱鼠採高背窄腰，側鍵供右手使用。約 50 公克的機身搭配分離式按鍵，無線回報率最高 8000 Hz。",
  "descriptionSources": [
    "https://zowie.benq.com/zh-tw/mouse/za13-ew.html",
    "https://www.inpad.com.tw/product.php?act=view&id=14729",
    "https://24h.pchome.com.tw/prod/DCAN33-A900KS4DU"
  ],
  "pros": [
    "50g小型高鼠背、57mm腰寬，提供掌心支撐的抓握選擇",
    "8K增強型接收器兼充電座隨附",
    "硬體免驅動調整主要設定，支援Motion Sync與效能模式"
  ],
  "cons": [
    "小型高背會頂住掌心，偏好低背或手掌較大者宜先試握",
    "8K Performance on官方續航約22小時，遠短於1K關閉效能模式",
    "新EW長期第一人稱資料稀少；額定V/A與最終鼠貼型號仍需到貨核對"
  ],
  "bestFor": "偏好小型高鼠背與窄腰抓握的右手 FPS 玩家，購前建議先試握。",
  "recommendation": "試握時先確認掌心支撐與側鍵位置，再和 ZA13-DW、ZA12-DW 比較尺寸與價差。使用 8K 回報率前，請考慮電腦負載和充電頻率。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 4890,
    "currency": "TWD",
    "converted": 4890,
    "sourceUrl": "https://24h.pchome.com.tw/prod/DCAN33-A900KS4DU",
    "sourceTitle": "PChome｜ZOWIE ZA13-EW 黑色 8K 無線電競滑鼠",
    "evidenceSnippet": "2026-12-31 的 DCAN33-A900KS4DU 主商品為黑色 ZA13-EW（高背），單支 NT$5,490 符合滿 5,000 折 600 元，折後 NT$4,890。當日庫存 9 支，未標預購。",
    "sourceKind": "retailer_promo",
    "confidence": "medium",
    "checkedAt": "2027-01-01",
    "note": "原頁單件滿額活動和同品號折後價相符，未計個人券與刷卡回饋。這是 12 月 31 日紀錄，活動期間仍可能改價。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-02",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"ZA13-EW\" site:ptt.cc",
        "queryUrl": "https://www.google.com/search?q=%22ZA13-EW%22%20site%3Aptt.cc"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"ZA13-EW\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22ZA13-EW%22%20site%3Amobile01.com"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"ZA13-EW\" site:reddit.com/r/MouseReview",
        "queryUrl": "https://www.google.com/search?q=%22ZA13-EW%22%20site%3Areddit.com%2Fr%2FMouseReview"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"ZA13-EW\" site:reddit.com/r/Zowie",
        "queryUrl": "https://www.google.com/search?q=%22ZA13-EW%22%20site%3Areddit.com%2Fr%2FZowie"
      }
    ]
  },
  "score": 85,
  "voltage": "USB 2.0／3.0接收器與USB線供電／充電；本次台灣官方產品頁未列額定V/A，台灣EW手冊／下載／保固支援路徑404。exact QSG連到美國download頁但modelID空白、本輪未取得手冊，不借DW、NCC或BSMI推算；未列隨附市電變壓器。",
  "warranty": "ZOWIE 台灣電競滑鼠本體自發票日起保固 1 年。線材、鼠貼等耗材不在免費保固範圍，專案商品另依活動條款。",
  "tags": [
    "電競推薦",
    "8K",
    "50g",
    "右手專用",
    "小型高鼠背"
  ]
},
{
  "id": "mouse-logitech-g304-x-lightspeed",
  "category": "mouse",
  "brand": "Logitech",
  "model": "G304 X LIGHTSPEED",
  "name": "G304 X LIGHTSPEED 黑色 910-007884 輕量充電式電競滑鼠",
  "type": "standard",
  "rank": 47,
  "score": 87,
  "budget": "mid",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 1590,
    "converted": 1590,
    "basis": "retailer_current",
    "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
    "note": "羅技台灣旗艦店 910-007884 單件 NT$1,590，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
  },
  "installation": {
    "status": "not_stated",
    "note": "自行接上接收器或 USB 線，無需施工。"
  },
  "image": "https://cdn.shopify.com/s/files/1/0568/7787/5223/files/High_Resolution_PNG-G304_X_Black_TOP_WH_1500x1500px_1.jpg?v=1790070204",
  "buyUrl": "https://store.logitech.tw/products/g304-x-lightspeed?variant=45534987943959",
  "buyLabel": "羅技台灣旗艦店（910-007884）",
  "specs": [
    "類型：標準型充電式電競滑鼠，台灣黑色 910-007884",
    "握型／慣用手：低平對稱蛋形，慣用手與握法未限定，建議先試握確認側鍵位置",
    "連線：LIGHTSPEED 無線接收器或 USB-C 有線遊戲模式，原廠未列藍牙",
    "感測器／解析度：HERO 25K，100 至 25,600 DPI",
    "回報率：最高 1,000 Hz（1 毫秒）",
    "按鍵／滾輪：6 鍵含滾輪，預設 1 組板載設定，搭配 G HUB 最多 5 組",
    "供電／續航：內建充電電池，最長約 106 小時，USB-C 充電 10 分鐘可用最長約 11 小時，依設定而異",
    "系統／軟體：配備 USB-A 的 Windows 10 或 macOS 12 以上電腦，可選用 Logitech G HUB",
    "尺寸：高 38.2 x 寬 62.1 x 長 116.6 mm",
    "重量：57 g",
    "隨附配件：USB-A LIGHTSPEED 接收器、USB-A 轉 USB-C 連接線及使用說明書"
  ],
  "description": "喜歡蛋形滑鼠又想省下更換電池的步驟，黑色 LIGHTSPEED 款採內建充電電池和 HERO 25K 感應器。機身重 57 公克，接上 USB-C 線也能繼續遊玩。",
  "descriptionSources": ["https://www.logitechg.com/zh-tw/shop/p/g304x-lightspeed-wireless-gaming-mouse.910-007884", "https://store.logitech.tw/products/g304-x-lightspeed?variant=45534987943959"],
  "pros": [
    "57 克機身適合經常抬鼠或大幅移動",
    "可接線繼續遊戲，不必備用乾電池",
    "台灣原廠提供兩年有限硬體保固"
  ],
  "cons": [
    "原廠未列藍牙，筆電需留 USB 連接埠",
    "最高回報率 1,000 Hz",
    "內建電池需定期充電"
  ],
  "bestFor": "喜歡 G304 握感、想減輕重量並改用 USB-C 充電的玩家。",
  "recommendation": "偏好輕量和有線備援可選這款。需要藍牙或 HERO 44K 時，請另比較 G304 X SUPERLIGHT，並在下單前確認料號。",
  "releaseDate": "2026-09-24",
  "historicalLow": {
    "status": "found",
    "amount": 1290,
    "currency": "TWD",
    "converted": 1290,
    "sourceUrl": "https://store.logitech.tw/products/g304-x-lightspeed?variant=45534987943959",
    "sourceTitle": "Logitech 羅技台灣旗艦店｜G304 X LIGHTSPEED 黑色（910-007884）",
    "evidenceSnippet": "2026-12-15 至 12-27 共 13 天的羅技台灣旗艦店原頁紀錄均顯示 G304 X LIGHTSPEED 910-007884 單件由 NT$1,590 特價至 NT$1,290，可加入購物車。",
    "sourceKind": "retailer_page",
    "confidence": "medium",
    "checkedAt": "2026-12-28",
    "note": "採台灣旗艦店同料號新品的可查公開低價，不計會員優惠、折價券、點數、刷卡回饋或贈品折價。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-14",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"G304 X LIGHTSPEED\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22G304%20X%20LIGHTSPEED%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"G304 X LIGHTSPEED\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22G304%20X%20LIGHTSPEED%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"G304 X LIGHTSPEED\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22G304%20X%20LIGHTSPEED%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"G304 X LIGHTSPEED\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22G304%20X%20LIGHTSPEED%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      }
    ]
  },
  "voltage": "內建充電電池，以隨附 USB-A 轉 USB-C 線供電，原廠未標示額定電壓與電流。",
  "warranty": "台灣羅技原廠列 2 年有限硬體保固，請保留購買憑證。",
  "tags": [
    "電競",
    "57g",
    "USB-C 充電",
    "HERO 25K",
    "台灣公司貨"
  ]
}
]);
})();
