(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("monitor-light", [
  {
    "id": "monitor-light-benq-screenbar-pro",
    "category": "monitor-light",
    "brand": "BenQ",
    "model": "ScreenBar Pro",
    "name": "ScreenBar Pro 入席偵測螢幕掛燈",
    "rank": 1,
    "score": 93,
    "budget": "premium",
    "topPick": true,
    "description": "桌上常攤著筆記和參考資料，非對稱光型能照亮鍵盤周圍。超音波感應會在入座時開燈，離開約五分鐘後自動熄燈。",
    "descriptionSources": ["https://www.benq.com/zh-tw/lighting/monitor-light/screenbar-pro/spec.html", "https://www.benq.com/zh-tw/lighting/monitor-light/screenbar-pro/buy.html"],
    "pros": [
      "500 lux 覆蓋 85 x 50cm，量測距離明列50cm",
      "0.43–6.5cm 夾具，官方有曲面安裝指引",
      "台灣原廠購買及售後；本次方案贈專用電源"
    ],
    "cons": [
      "沒有後補光或無線控制器",
      "觸控圖示有常亮設計，暗室敏感者應先體驗",
      "入席偵測可能受位置與氣流影響，可停用並手動開燈"
    ],
    "bestFor": "長時間桌機工作、希望有自動補光且重視明確安裝條件及台灣售後的人。",
    "recommendation": "綜合首選：在照度測量條件、夾具資料、售價與台灣售後間取得平衡。先核對螢幕外殼厚度與曲率，再確認附贈電源；需要獨立後補光及無線操作則看 Halo 2，不以螢幕吋數保證適配。",
    "tags": [
      "台灣公司貨",
      "自動調光",
      "入席偵測",
      "桌面照明"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 4290,
      "converted": 4290,
      "basis": "retailer_current",
      "confidence": "2026-12-26 BenQ 台灣商店核對太空黑款售價與庫存",
      "note": "2026-12-26 BenQ 台灣商店太空黑款 NT$4,290。官網組合含黑色變壓器贈品，出貨日與贈品內容依下單頁為準。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及固定配線施工；自行安裝前須核對螢幕頂邊、夾具、曲率及額定USB供電，購買頁未列到府安裝服務。"
    },
    "image": "https://image.benq.com/is/image/benqco/screenbar-pro-black-01?$ResponsivePreset$&fmt=png-alpha",
    "buyUrl": "https://www.benq.com/zh-tw/lighting/monitor-light/screenbar-pro/buy.html",
    "buyLabel": "BenQ 台灣商店（太空黑）",
    "specs": [
      "類型：桌機螢幕掛燈",
      "配光：ASYM-Light 非對稱前向桌面照明",
      "照度：中心超過 1000 lux（距照射面 50cm）；500 lux 範圍 85 x 50cm",
      "色溫：2700–6500K，8 段",
      "顯色性：Ra≥95、Rf≥96",
      "調光／控制：燈體觸控、16 段亮度；智慧連線未標示",
      "自動感光：一鍵補足 500 lux；超音波入席偵測，離席約 5 分鐘關燈",
      "背光：無獨立後補光",
      "安裝相容性：夾具厚度 0.43–6.5cm；平面與曲面支援，官方建議 1000R–1500R 可選此款，特殊背殼仍需確認，不依吋數推定 49／57 吋適用",
      "供電／功率：USB-C 5V DC／最大 1.7A，最大 8.5W；官方建議搭配 5V／3A 專屬變壓器",
      "尺寸：寬 50 x 深 13.5 x 高 9.2 cm",
      "重量：淨重 0.62 kg",
      "隨附配件：180cm USB 線、Webcam 配件；本次官網販售組合另贈原廠變壓器，活動品依下單頁確認"
    ],
    "voltage": "USB-C 5V DC／最大 1.7A，最大 8.5W；官方建議搭配 5V／3A 專屬變壓器；不可直接接市電，電源供應器須符合額定輸出。",
    "warranty": "BenQ 台灣合法通路購買的螢幕掛燈，主機自購買日起保固一年。台灣本島保固期間可申請免費到府收件，請保留購買證明。",
    "releaseDate": "2024-03-25",
    "historicalLow": {
      "status": "found",
      "amount": 3112,
      "currency": "TWD",
      "converted": 3112,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1218743349&cgp=4290",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 BenQ ScreenBar Pro 入席偵測版太空黑",
      "evidenceSnippet": "Yahoo 購物中心 BenQ ScreenBar Pro 入席偵測版太空黑（品號 10991450）。LBJ 價格歷史顯示，2026-06-01 的最低價為 NT$3,112。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-19",
      "note": "只計台灣太空黑版本，不採海外款、一般 ScreenBar 或論壇券後留言。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ScreenBar Pro\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22ScreenBar%20Pro%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ScreenBar Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22ScreenBar%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "monitor-light-benq-screenbar-halo2",
    "category": "monitor-light",
    "brand": "BenQ",
    "model": "ScreenBar Halo 2",
    "name": "ScreenBar Halo 2 無線旋鈕雙光源螢幕掛燈",
    "rank": 2,
    "score": 92,
    "budget": "premium",
    "description": "晚上工作不喜歡螢幕背後一片漆黑，可用無線旋鈕分別調整桌面前光與牆面補光，三區後燈讓背景亮度更均勻。",
    "descriptionSources": ["https://www.benq.com/zh-tw/lighting/monitor-light/screenbar-halo2/spec.html", "https://www.benq.com/zh-tw/lighting/monitor-light/screenbar-halo2/buy.html"],
    "pros": [
      "前後光獨立調整與數位顯示旋鈕",
      "廣域500 lux桌面光與入席偵測",
      "控制器可USB-C充電，台灣原廠售後"
    ],
    "cons": [
      "價格高於只需桌面前光的方案",
      "最大15W，不能假設一般螢幕USB埠可供足電",
      "部分海外用戶回報變壓器噪音，購買地區及實際電源需分開核對"
    ],
    "bestFor": "常在較暗環境工作，且需要背光、無線控制與可調關燈時間的人。",
    "recommendation": "雙光源進階推薦：比 E1133 多了前後亮度獨立控制與明確距離的照度資料。先確認背後空間與供電，海外插頭／變壓器回報不能直接推成台灣款相同災情。",
    "tags": [
      "台灣公司貨",
      "雙光源",
      "無線旋鈕",
      "入席偵測"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 5790,
      "converted": 5790,
      "basis": "retailer_current",
      "confidence": "2026-12-26 核對品牌台灣商店商品主區與庫存",
      "note": "2026-12-26 BenQ 台灣商店 ScreenBar Halo 2 螢幕智能掛燈 售 NT$5,790，有現貨。未扣會員折抵、加購或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及固定配線施工；自行安裝前須核對螢幕頂邊、夾具、曲率及額定USB供電，購買頁未列到府安裝服務。"
    },
    "image": "https://image.benq.com/is/image/benqco/together45-6?$ResponsivePreset$&fmt=png-alpha",
    "buyUrl": "https://www.benq.com/zh-tw/lighting/monitor-light/screenbar-halo2/buy.html",
    "buyLabel": "BenQ 台灣官方商城",
    "specs": [
      "類型：前後補光桌機螢幕掛燈",
      "配光：ASYM-Light 非對稱前光及三區控光後補光",
      "照度：中心超過 1000 lux（距照射面 50cm）；500 lux 範圍 85 x 50cm",
      "色溫：2700–6500K",
      "顯色性：前光 Ra≥95、Rf≥96",
      "調光／控制：觸控式無線旋鈕，前後光獨立調整、100 段亮度；App 連線未標示",
      "自動感光：感應環境亮度補足 500 lux；入席偵測，關燈時間可調",
      "背光：三區控光後補光，可獨立調亮度",
      "安裝相容性：夾具厚度 0.43–6cm，支援平面／曲面；曲率數值上限未標示，不依吋數推定 49／57 吋適用",
      "供電／功率：USB-C 5V DC／最大 3A，最大 15W；控制器為鋰電池 USB-C 充電",
      "尺寸：燈頭 寬 50 x 深 14.3 x 高 10.9 cm；控制器 寬 7.4 x 深 7.4 x 高 3.95 cm",
      "重量：官方淨重（未分列控制器） 0.8 kg",
      "隨附配件：無線控制器、150cm USB 線、Webcam 配件；其他電源配件以原廠出貨清單為準"
    ],
    "voltage": "USB-C 5V DC／最大 3A，最大 15W；控制器為鋰電池 USB-C 充電；不可直接接市電，電源供應器須符合額定輸出。",
    "warranty": "BenQ 台灣官方商城一年標準保固，憑發票與保卡認列；由台灣原廠依商品保固政策受理，延長保固另購。",
    "releaseDate": "2025-01-10",
    "historicalLow": {
      "status": "found",
      "amount": 4990,
      "currency": "TWD",
      "converted": 4990,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1240113445&cgp=5790",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜PChome 24h 購物 BenQ ScreenBar Halo 2 無線旋鈕版螢幕掛燈",
      "evidenceSnippet": "PChome 24h 購物 BenQ ScreenBar Halo 2 無線旋鈕版螢幕掛燈（品號 DSABP4-A900IBZUX）。LBJ 價格歷史顯示，2026-02-03 的最低價為 NT$4,990。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "只採台灣無線旋鈕版整機，未納入第一代 Halo 或單獨販售的旋鈕。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ScreenBar Halo 2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22ScreenBar%20Halo%202%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ScreenBar Halo 2\" (問題 OR 故障 OR 災情 OR 噪音)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22ScreenBar%20Halo%202%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E5%99%AA%E9%9F%B3)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "monitor-light-elesense-e1133",
    "category": "monitor-light",
    "brand": "Elesense",
    "model": "E1133",
    "name": "Gemini-Light Ultra 自適應雙光源螢幕掛燈",
    "rank": 3,
    "score": 89,
    "budget": "mid",
    "description": "窗邊工作區的日照變化大，可讓掛燈自動調整亮度和色溫。無線旋鈕能切換前光、後光或雙光，前後燈共用亮度設定。",
    "descriptionSources": ["https://www.witsper.com/products/elesense-gemini-light-ultra-e1133"],
    "pros": [
      "自動亮度、色溫及全自適應三模式",
      "無線旋鈕搭配前後補光",
      "台灣代理商基本18個月加登錄6個月保固"
    ],
    "cons": [
      "前後亮度不能分開調整，雙光齊開時前光亮度會改變",
      "控制器AAA電池與選配供電底座須另備",
      "未確認完整寬深高與官方文字照度量測高度"
    ],
    "bestFor": "想要自適應雙光源與桌面旋鈕，同時重視台灣保固和中階售價的人。",
    "recommendation": "中階雙光源推薦：預算低於Halo 2但能接受前後亮度連動；需確認0.5–6.3cm、1800R以上與頂邊空間，不以燈長直接推定大尺寸螢幕適用。",
    "tags": [
      "台灣公司貨",
      "雙光源",
      "無線旋鈕",
      "自適應色溫"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 3490,
      "converted": 3490,
      "basis": "retailer_current",
      "confidence": "2026-12-29 供貨或交期仍待確認，沿用先前參考價",
      "note": "2026-12-29 智選家 E1133 掛燈單品仍為預購，報價 NT$3,490，預計 1 月中旬到貨後依序出貨。保留先前參考價，購前請確認交期。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及固定配線施工；自行安裝前須核對螢幕頂邊、夾具、曲率及額定USB供電，購買頁未列到府安裝服務。"
    },
    "image": "https://shoplineimg.com/5a238dc8080f0658ad003280/682d7caff11f630011504b64/800x.webp?source_format=jpg",
    "buyUrl": "https://www.witsper.com/products/elesense-gemini-light-ultra-e1133",
    "buyLabel": "智選家（掛燈單品預購）",
    "specs": [
      "類型：50cm 前後補光桌機螢幕掛燈",
      "配光：非對稱定向投光 3.0、隱藏式光源；DC 調光",
      "照度：中心超過 800 lux、500 lux 範圍 70 x 40cm；代理商文字未明示測量距離，不與其他高度數據直接排名",
      "色溫：2700–6500K",
      "顯色性：代理商現行技術表 CRI≥97；舊版介紹僅列≥95",
      "調光／控制：2.4GHz 無線觸控旋鈕，切換前／後／雙光；App 連線未標示",
      "自動感光：亮度、色溫或全時自適應三模式；入離席偵測未標示",
      "背光：具後補光，可分區開關；前後亮度不能各自獨立調整",
      "安裝相容性：夾具厚度 0.5–6.3cm、平面及 1800R 以上曲面；特殊背殼與鏡頭位置需確認，不推定 49／57 吋適用",
      "供電／功率：固定 USB-A 線、5V DC／1.5A；功率未明示，控制器需兩顆 AAA 電池或另購有線底座",
      "尺寸：查不到",
      "重量：代理商產品重量（未分列控制器） 0.68 kg",
      "隨附配件：雙光源燈體、固定150cm供電線、無線控制器、說明書；AAA電池、電源供應器與有線底座不列標準附件"
    ],
    "voltage": "固定 USB-A 線、5V DC／1.5A；功率未明示，控制器需兩顆 AAA 電池或另購有線底座；不可直接接市電，電源供應器須符合額定輸出。",
    "warranty": "台灣智選家原廠公司貨，基本18個月加登錄6個月；保留條碼並完成登錄，外力損壞除外。",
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
      "note": "2026-08-31 查過 E1133 的飛比比價、Mobile01 阿飛與多尼原始活動文。FLY8 八折及 DONI33 折 NT$300 沒有可重現的同套裝結帳基準；不能把文中 NT$3,490 直接乘八折，也不能扣贈品或購物金。飛比混福利品、充電底座與即時價，未確認可信新品歷史最低點；NT$3,490 只為本輪現價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"Elesense\" \"E1133\" site:mobile01.com 問題 故障",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22Elesense%22%20%22E1133%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
        },
        {
          "platform": "PTT",
          "query": "\"Elesense\" \"E1133\" site:ptt.cc 故障 問題",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22Elesense%22%20%22E1133%22%20site%3Aptt.cc%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "monitor-light-xiaomi-mjgjd01yl",
    "category": "monitor-light",
    "rank": 4,
    "budget": "value",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "MJGJD01YL",
    "name": "米家螢幕掛燈",
    "price": {
      "currency": "TWD",
      "amount": 1049,
      "converted": 1049,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原刊登供貨條件，金額保留為先前參考價",
      "retained": true,
      "note": "原刊登的現貨與價格尚未完整確認，保留先前參考價，請先確認版本、供貨與交期。"
    },
    "installation": {
      "status": "not_stated",
      "note": "官方提供自行掛裝說明，未標示到府安裝。厚度小於 10mm 的螢幕調角需手扶；不建議筆電。配件清單未列 USB 電源供應器或遙控器電池，需確認完整供電成本。"
    },
    "image": "https://i01.appmifile.com/v1/MI_18455B3E4DA706226CF7535A58E875F0267/pms_1608286965.72071325.png?thumb=1&f=webp&q=85",
    "buyUrl": "https://www.mi.com/tw/product/mi-computer-monitor-light-bar/buy/",
    "buyLabel": "小米台灣官方商城",
    "specs": [
      "類型：桌機米家螢幕掛燈，型號 MJGJD01YL",
      "配光：非對稱前向投光；磁吸燈體可旋轉 25°",
      "照度：lux 數值未標示；FAQ 列 3900K／100% 亮度光通量 270 lm",
      "色溫：2700–6500K",
      "顯色性：台灣官方主頁同時列 Ra90 與 Ra95，標示有歧異",
      "調光／控制：2.4GHz 無線旋鈕、10–100% 亮度、電腦模式及斷電記憶；Wi-Fi／App 智慧連線未標示",
      "自動感光：未標示",
      "背光：未標示",
      "安裝相容性：重力夾具厚度適用≤3.2cm；<1cm 調角需手扶；官方列平面／曲面適用，曲率限制未標示，不建議筆電",
      "供電／功率：USB Type-C，額定 DC 5V／1A、5W；官方 FAQ 建議 5V 且輸出電流大於 1A 的供電端",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：燈體、底座、2.4GHz 遙控器、Type-C 電源線、說明書；清單未列電源供應器與兩顆 AAA 電池"
    ],
    "description": "想讓鍵盤亮一點又不想伸手摸螢幕，可用無線旋鈕調節亮度與色溫。磁吸式燈條可轉動 25 度，方便把光線移到筆記本上。",
    "descriptionSources": ["https://www.mi.com/tw/product/mi-computer-monitor-light-bar/specs/", "https://www.mi.com/tw/product/mi-computer-monitor-light-bar/buy/"],
    "pros": [
      "無線旋鈕方便調亮度與色溫",
      "台灣官方明列薄螢幕與筆電安裝限制",
      "台灣官方商城及顯示器掛燈一年保固可查"
    ],
    "cons": [
      "官方顯色指數 Ra90／Ra95 不一致",
      "未明示自動感光、背光或 Wi-Fi／App 連線",
      "官方規格只列燈體 23×448mm，未給寬深高順序與淨重；薄螢幕調角需手扶"
    ],
    "bestFor": "想用無線旋鈕控制、預算約千元，且可確認螢幕外殼厚度的桌機使用者。",
    "recommendation": "平價無線控制候選：以台灣官方供電及夾具條件為先；2.4GHz 遙控不是 Wi-Fi 智慧連線，暗室仍需調整角度避免直接眩光。",
    "releaseDate": "2021-01-19",
    "score": 85,
    "voltage": "USB DC 5V／1A、5W；官方 FAQ 建議使用 5V、輸出電流大於 1A 之供電端與原裝線，不使用無法直接輸出 5V 的快充器或延長／分接線。",
    "warranty": "小米台灣智慧燈售後政策：顯示器掛燈一年、電源供應器／電源線六個月，符合保固條件以換代修；不含使用不當或不適配配件造成損壞。",
    "tags": [
      "螢幕燈",
      "台灣官方商城",
      "無線旋鈕",
      "磁吸燈體",
      "入門"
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
      "checkedAt": "2026-08-31",
      "note": "2026-08-31 人工核對小米台灣 MJGJD01YL 公開現價 NT$1,049，並以完整型號搜尋歷史最低價。Mobile01 2021 年台灣開賣報導的 NT$995 只是當時發售價，不能證明歷史最低；PTT 2024 年 NT$450 為過保二手交易，排除。什么值得买價格頁顯示安全檢測，未能核實促銷條件，不將搜尋摘要、現價或二手價補成史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MJGJD01YL\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com+%22MJGJD01YL%22",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"MJGJD01YL\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc+%22MJGJD01YL%22",
          "targetHost": "ptt.cc"
        }
      ]
    }
  },
  {
    "id": "monitor-light-elesense-e1132",
    "category": "monitor-light",
    "brand": "Elesense",
    "model": "E1132",
    "name": "Gemini-Light 前後補光螢幕掛燈",
    "rank": 5,
    "score": 85,
    "budget": "mid",
    "description": "桌面不想再擺遙控器，可直接轉動燈身上的觸控旋鈕。看影片時單開後燈，寫字時再切回前光或雙光，亮度與色溫皆手動調整。",
    "descriptionSources": ["https://www.witsper.com/products/elesense-gemini-light-e1132"],
    "pros": [
      "前／後／雙光三模式",
      "DC調光與2700–6500K色溫",
      "一體式控制不占桌面，台灣代理售後"
    ],
    "cons": [
      "沒有自動感光、App或語音控制",
      "觸控手勢需熟悉，可能與視訊鏡頭爭用頂部空間",
      "完整寬深高及照度量測距離未確認"
    ],
    "bestFor": "預算約兩千多，想要前後照明但不需要自動功能的人。",
    "recommendation": "手動雙光源推薦：核對夾具厚度與曲率，視訊鏡頭需另留空間；不把較低價格解讀成有自動補光，操作方式與E1129不同。",
    "tags": [
      "台灣公司貨",
      "雙光源",
      "一體旋鈕",
      "DC調光"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2090,
      "converted": 2090,
      "basis": "retailer_current",
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 智選家 E1132 灰色主品有貨，優惠 2,090 元，排除 990 元行動電源加購及相近型號。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及固定配線施工；自行安裝前須核對螢幕頂邊、夾具、曲率及額定USB供電，購買頁未列到府安裝服務。"
    },
    "image": "https://shoplineimg.com/5a238dc8080f0658ad003280/64fac98dc7899a3016d2913b/800x.webp?source_format=jpg",
    "buyUrl": "https://www.witsper.com/products/elesense-gemini-light-e1132",
    "buyLabel": "WitsPer 智選家（灰色）",
    "specs": [
      "類型：50cm 前後補光桌機螢幕掛燈",
      "配光：非對稱定向投光 2.0；DC 調光",
      "照度：中心超過 500 lux；500 lux 範圍 60 x 30cm，測量距離未標示",
      "色溫：2700–6500K，無段調整",
      "顯色性：Ra≥95",
      "調光／控制：燈體一體式觸控旋鈕，前光／後光／雙光三模式；不支援 App 或語音助手",
      "自動感光：無自動調光，需手動設定；入離席感應未標示",
      "背光：具後補光，可切換前／後／雙光模式",
      "安裝相容性：配重夾具厚度 0.5–6.3cm、平面及 1800R 以上曲面；燈管可旋轉30°，須預留視訊鏡頭位置，不推定 49／57 吋適用",
      "供電／功率：固定 USB-A 線、5V DC／1.3A；功率未明示，不以通路誤寫的流明單位推算",
      "尺寸：查不到",
      "重量：代理商產品重量（未分列組件） 0.48 kg",
      "隨附配件：一體式燈條（燈具、配重、150cm 線材與控制器）、說明書；電源供應器未列隨附"
    ],
    "voltage": "固定 USB-A 線、5V DC／1.3A；功率未明示，不以通路誤寫的流明單位推算；不可直接接市電，電源供應器須符合額定輸出。",
    "warranty": "台灣智選家原廠公司貨，基本18個月加登錄6個月；保留產品條碼並完成登錄，外力損壞除外。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1890,
      "currency": "TWD",
      "converted": 1890,
      "sourceUrl": "https://www.witsper.com/products/elesense-gemini-light-e1132",
      "sourceTitle": "智選家｜Elesense Gemini-Light E1132 灰色螢幕掛燈",
      "evidenceSnippet": "2026-12-13、12-14 智選家灰色 E1132 主商品為 NT$2,090，12-15 至 12-28 的 14 天原頁紀錄均為 NT$1,890，提供加入購物車。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "僅計灰色前後補光掛燈單品，不計 NT$990 行動電源加購、控制器底座或個人券。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"Elesense\" \"E1132\" site:mobile01.com 故障 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22Elesense%22%20%22E1132%22%20site%3Amobile01.com%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "PTT",
          "query": "\"Elesense\" \"E1132\" site:ptt.cc 故障 問題",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22Elesense%22%20%22E1132%22%20site%3Aptt.cc%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "monitor-light-asus-alb01",
    "category": "monitor-light",
    "brand": "ASUS",
    "model": "ALB01",
    "name": "ROG Aura 非對稱 RGB 螢幕掛燈",
    "rank": 6,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 4688,
      "converted": 4688,
      "basis": "retailer_current",
      "confidence": "PChome 2026-08-31 Chrome原頁公開新品单件價；未使用會員、點數、信用卡或門市現金折扣。"
    },
    "installation": {
      "status": "not_stated",
      "note": "為螢幕夾掛燈新品價格，未載安裝服務；夾具、螢幕凸背／邊框、USB供電與配件相容性需自行核對。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DSBC1TA900I27TY/000001_1773628504.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBC1T-A900I27TY",
    "buyLabel": "PChome",
    "specs": [
      "類型：桌機螢幕夾掛式 LED 工作燈",
      "配光：非對稱前照；前燈、RGB 背燈可分別或同時開啟",
      "照度：>800 lux 中心；官方45cm高度、5000K最大亮度條件",
      "色溫：2700–6500K",
      "顯色性：Ra≥95",
      "調光／控制：實體按鍵／滾輪；DisplayWidget Center、Aura Sync，軟體支援需確認",
      "自動感光：官方未明示自動感光",
      "背光：Aura RGB",
      "安裝相容性：夾具厚度及曲面：平面厚9–55mm、曲面厚6–30mm；未提供精確曲率邊界，不推定適合49／57吋",
      "供電／功率：USB-C DC 5V／1A，最大5W",
      "尺寸：查不到",
      "重量：0.66 kg",
      "隨附配件：本體、夾具；USB線與完整盒裝清單本次未確認"
    ],
    "description": "白天以非對稱前燈照亮工作文件，晚上開啟 RGB 背燈搭配遊戲畫面。可用實體滾輪調整，也能與相容的 Aura Sync 裝置同步。",
    "descriptionSources": ["https://rog.asus.com/tw/monitors/accessories/rog-aura-monitor-light-bar-alb01/spec/", "https://24h.pchome.com.tw/prod/DSBC1T-A900I27TY"],
    "pros": [
      "平面與曲面夾厚邊界明確",
      "照度標示測量高度與色溫",
      "台灣新品購買入口，支援Aura同步"
    ],
    "cons": [
      "未確認自動調光",
      "非Windows平台軟體控制需先確認",
      "保固年限需向通路確認"
    ],
    "bestFor": "既有 ROG 裝置、重視 RGB 同步且能先核對螢幕夾厚的使用者。",
    "recommendation": "RGB 生態系候選：照度與夾具證據較完整，但沒有自動調光確認與精確保固年限，不能取代台灣綜合首選。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4688,
      "currency": "TWD",
      "converted": 4688,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DSBC1T-A900I27TY",
      "sourceTitle": "Lowcast 比價趨勢：PChome ASUS 華碩 ROG Aura Monitor Light Bar ALB01 螢幕掛燈",
      "evidenceSnippet": "Lowcast 同刊登 DSBC1T-A900I27TY 逐日價格於 2026-11-14 收在 NT$4,688。同日 PChome 同 SKU 原商品公開價格相同，API Qty 5。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-15",
      "note": "依同型號台灣新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ALB01\" problem issue",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22ALB01%22%20problem%20issue",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS\" \"ALB01\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22ASUS%22%20%22ALB01%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 87,
    "voltage": "USB-C DC 5V／1A，最大5W；使用者另備的市電USB變壓器需確認台灣110V／60Hz及足額輸出。",
    "warranty": "台灣 PChome／南紡新品通路；本次頁面未確認精確保固年限，購前向供應商確認台灣維修與保固範圍。",
    "tags": [
      "台灣新品",
      "ASUS",
      "RGB／背光",
      "夾具需核對"
    ],
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSBC1T-A900I27TY",
      "value": 4.8,
      "count": 13,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-light-benq-screenbar",
    "category": "monitor-light",
    "brand": "BenQ",
    "model": "ScreenBar",
    "name": "ScreenBar 經典螢幕掛燈",
    "rank": 7,
    "score": 84,
    "budget": "mid",
    "description": "桌邊沒有空間放檯燈，可把 45 公分燈條夾在螢幕上緣。輕觸燈身即可依環境亮度補光，也可從八段色溫中選擇閱讀用光。",
    "descriptionSources": ["https://www.benq.com/zh-tw/lighting/monitor-light/screenbar/spec.html", "https://www.benq.com/zh-tw/lighting/monitor-light/screenbar/buy.html"],
    "pros": [
      "有明確45cm測量高度的照度資料",
      "5V／1A供電要求清楚",
      "台灣官網與原廠售後容易查詢"
    ],
    "cons": [
      "無後補光、入席感應與獨立控制器",
      "夾厚僅1–3cm，曲面須1800R以上",
      "相對同價位有無線旋鈕的型號功能較少"
    ],
    "bestFor": "使用普通平面螢幕，只想要簡單前光與自動補光的人。",
    "recommendation": "簡單操作候選：不需後補光或旋鈕才值得考慮；較厚背殼、1000R曲面與特殊頂邊先排除或另問原廠。上市年份採可核實的原版推出年份，不套用後來Pro或Halo的時間。",
    "tags": [
      "台灣公司貨",
      "自動調光",
      "45cm",
      "經典款"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 3290,
      "converted": 3290,
      "basis": "retailer_current",
      "confidence": "2026-12-26 核對品牌台灣商店商品主區與庫存",
      "note": "2026-12-26 BenQ 台灣商店 ScreenBar 螢幕智能掛燈 售 NT$3,290，有現貨。未扣會員折抵、加購或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及固定配線施工；自行安裝前須核對螢幕頂邊、夾具、曲率及額定USB供電，購買頁未列到府安裝服務。"
    },
    "image": "https://image.benq.com/is/image/benqco/07screenbar-topleft45-button-2?$ResponsivePreset$&fmt=png-alpha",
    "buyUrl": "https://www.benq.com/zh-tw/lighting/monitor-light/screenbar/buy.html",
    "buyLabel": "BenQ 台灣官方商城",
    "specs": [
      "類型：桌機螢幕掛燈，不是 ScreenBar Lite 筆電燈",
      "配光：非對稱光型，將光線導向螢幕前方桌面",
      "照度：中心 930 lux（距照射面 45cm）；500 lux 範圍 60 x 30cm",
      "色溫：2700–6500K，8 段",
      "顯色性：Ra≥95",
      "調光／控制：燈體觸控與斷電記憶；無獨立旋鈕，智慧連線未標示",
      "自動感光：環境光感應，一鍵補足 500 lux",
      "背光：無獨立後補光",
      "安裝相容性：夾具厚度 1–3cm，支援平面及 1800R 以上曲面；特殊背殼需另問原廠，不依吋數推定 49／57 吋適用",
      "供電／功率：USB 5V DC／最大 1A，最大 5W；供電端至少 5V／1A",
      "尺寸：寬 45 x 深 9 x 高 9.2 cm",
      "重量：淨重 0.53 kg",
      "隨附配件：夾具與 150cm USB 線；其他電源配件未另確認"
    ],
    "voltage": "USB 5V DC／最大 1A，最大 5W；供電端至少 5V／1A；不可直接接市電，電源供應器須符合額定輸出。",
    "warranty": "BenQ 台灣官方商城一年標準保固，憑發票與保卡認列；由台灣原廠依商品保固政策受理，延長保固另購。",
    "releaseDate": "2017",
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
      "note": "2026-08-31 查過 PriceHistory.app、Prisjagt 與台灣 PTT 歷史促銷。Amazon ASIN B076VNFZJG 的 2018 年低價有日期，但舊品況、當年規格及台灣版本尚未完整核實；台灣 NT$2,689／2,590 等候選缺原活動截圖或完整券條件，未取得可重現的可信新品史低證據。不將 NT$2,990 現價、信用卡／導購回饋當史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ScreenBar\" (problem OR issue OR defect OR failure) -Pro -Halo -Plus -Lite -iScreenBar",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22ScreenBar%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)%20-Pro%20-Halo%20-Plus%20-Lite%20-iScreenBar",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BenQ ScreenBar\" 故障 -Halo -Pro -Plus",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22BenQ%20ScreenBar%22%20%E6%95%85%E9%9A%9C%20-Halo%20-Pro%20-Plus",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ScreenBar\" \"clamping force\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22ScreenBar%22%20%22clamping%20force%22",
          "targetHost": "reddit.com"
        }
      ]
    }
  },
  {
    "id": "monitor-light-kinyo-pced-805",
    "category": "monitor-light",
    "rank": 8,
    "budget": "value",
    "channel": "tw",
    "brand": "KINYO",
    "model": "PCED-805",
    "name": "40cm 螢幕掛燈",
    "price": {
      "currency": "TWD",
      "amount": 990,
      "converted": 990,
      "basis": "retailer_current",
      "confidence": "2026-12-22 核對原商品主區公開價與供貨條件",
      "note": "日本橋 3C PCED-805 40 cm 單件 公開售價 NT$990。未另扣會員優惠、點數或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "官方清單附螢幕夾與調節蓋；未標示到府安裝，需自行確認螢幕外殼厚度、上緣形狀與 USB 供電。配件清單未列 USB 電源供應器。"
    },
    "image": "https://shoplineimg.com/5d52c4cef982a4000166da12/6271d946da5fd9002a9cc579/800x.webp?source_format=jpg",
    "buyUrl": "https://www.jpb.com.tw/zh-TW/products/kinyo-pced-805-40cm-%E8%9E%A2%E5%B9%95%E6%8E%9B%E7%87%88",
    "buyLabel": "日本橋 3C",
    "specs": [
      "類型：40cm 桌機螢幕掛燈，亦標示適用筆電",
      "配光：45° 不對稱前向光學；78 顆 LED",
      "照度：距離 30cm 為 500 lux；光通量 225 lm",
      "色溫：3000K／6500K 及中間色溫三段；中間檔商城列 4000K、品牌規格列 5000K，來源不一致",
      "顯色性：Ra≥85",
      "調光／控制：無段式亮度調整；智慧連線未標示",
      "自動感光：未標示",
      "背光：未標示",
      "安裝相容性：夾具厚度 0.1–3.5cm；適用扁平或不規則桌機外殼，曲面限制未標示",
      "供電／功率：USB Type-C，DC 5V／1A、5W；需確認供電端能力",
      "尺寸：燈體 寬 40 x 深 2 x 高 2 cm",
      "重量：燈體不含夾具 0.125 kg；夾具不含調節蓋 0.131 kg",
      "隨附配件：Type-C USB 線 150cm、螢幕夾、大小調節蓋各一、六角板手；清單未列電源供應器"
    ],
    "description": "窄書桌只需要照亮鍵盤和手帳，40 公分燈條採非對稱投光，提供三段色溫與無段亮度調整，可透過 USB-C 供電。",
    "descriptionSources": ["https://www.nakay.com.tw/productdetail_tw.php?id=1687", "https://www.jpb.com.tw/zh-TW/products/kinyo-pced-805-40cm-%E8%9E%A2%E5%B9%95%E6%8E%9B%E7%87%88"],
    "pros": [
      "燈體長 40 cm，可調整螢幕夾厚度",
      "USB 5V／1A 供電，附 150 cm 線材",
      "提供三段色溫和無段亮度調整"
    ],
    "cons": [
      "自動感光、背光及智慧連線未明示",
      "中間色溫官方來源不同，不能保證為 4000K 或 5000K",
      "曲面螢幕限制未標示，需先確認夾具與外殼接觸面"
    ],
    "bestFor": "偏好台灣原廠售後、預算約千元，且可以自行確認螢幕安裝面的桌機使用者。",
    "recommendation": "入門手動調光候選：先確認螢幕厚度與曲面限制，再向官方確認中間色溫；不以未知自動感光或智慧連線作推薦理由。",
    "releaseDate": "找不到",
    "score": 80,
    "voltage": "USB DC 5V／1A、5W；不可直接接市電，USB 供電端需符合額定輸出。",
    "warranty": "KINYO 台灣官方列非人為因素損壞保固一年，透過日本橋購買的送修流程請先向商家確認。",
    "tags": [
      "螢幕燈",
      "台灣通路",
      "40cm",
      "手動調光",
      "入門"
    ],
    "historicalLow": {
      "status": "found",
      "amount": 710,
      "currency": "TWD",
      "converted": 710,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1129874434&cgp=854",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 KINYO PCED-805 40 cm 防眩光螢幕掛燈",
      "evidenceSnippet": "momo 購物網 KINYO PCED-805 40 cm 防眩光螢幕掛燈（品號 10104573）。LBJ 價格歷史顯示，2025-06-19 的最低價為 NT$710。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "採 40 cm 螢幕夾款，排除 PCED-855、PLED-7183 及福利品。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"PCED-805\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com+%22PCED-805%22",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"PCED-805\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc+%22PCED-805%22",
          "targetHost": "ptt.cc"
        }
      ]
    }
  },
  {
    "id": "monitor-light-kinyo-pced-855",
    "category": "monitor-light",
    "rank": 9,
    "budget": "value",
    "channel": "tw",
    "brand": "KINYO",
    "model": "PCED-855",
    "name": "46cm 自動感光螢幕掛燈",
    "price": {
      "currency": "TWD",
      "amount": 999,
      "converted": 999,
      "basis": "retailer_current",
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "note": "2026-12-25 1768 購物網 KINYO PCED-855 螢幕掛燈 46 cm 單件 NT$999。未扣會員券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "附螢幕夾、大小調節蓋與板手；未標示到府安裝。曲面螢幕雖列為適用，但未列曲率上限，需自行核對外殼厚度與接觸面。配件清單未列 USB 電源供應器。"
    },
    "image": "https://shoplineimg.com/5d52c4cef982a4000166da12/628d8cda7dedc00015b40803/800x.webp?source_format=jpg",
    "buyUrl": "https://www.1768.com.tw/index.php?route=product/product&product_id=10982",
    "buyLabel": "1768 購物網",
    "specs": [
      "類型：46cm 桌機螢幕掛燈",
      "配光：45° 不對稱前向光學；88 顆 LED",
      "照度：距離 40cm 為 500 lux；光通量 285 lm",
      "色溫：3000／4000／5000／6500K 四段",
      "顯色性：Ra≥95",
      "調光／控制：無段式亮度調整與斷電亮度／光源記憶；智慧連線未標示",
      "自動感光：環境光感應、自動補光",
      "背光：未標示",
      "安裝相容性：夾具厚度 0.7–3.5cm；官方列曲面螢幕適用，但曲率限制未標示",
      "供電／功率：USB Type-C，DC 5V／1A、5W；需確認供電端能力",
      "尺寸：燈體 寬 46 x 深 2 x 高 2 cm",
      "重量：燈體不含夾具 0.135 kg；夾具不含調節蓋 0.225 kg",
      "隨附配件：Type-C USB 線 150cm、螢幕夾、大小調節蓋各一、六角板手；清單未列電源供應器"
    ],
    "description": "傍晚室內光線漸暗，46 公分螢幕掛燈能感應環境自動補光。四段色溫可配合閱讀或打字，斷電後還能記住先前的亮度設定。",
    "descriptionSources": ["https://www.nakay.com.tw/productdetail_tw.php?id=1686", "https://www.1768.com.tw/index.php?route=product/product&product_id=10982"],
    "pros": [
      "四段色溫與自動補光，並有斷電記憶",
      "官方分別列出燈體及夾具重量",
      "台灣通路可購，原廠有列出配件明細"
    ],
    "cons": [
      "未列背光或智慧連線",
      "曲面相容沒有明確曲率上限",
      "USB 電源供應器未列在隨附清單，需自行確認供電"
    ],
    "bestFor": "約千元預算，想要自動補光與台灣原廠售後，螢幕厚度在 0.7–3.5cm 的桌機使用者。",
    "recommendation": "平價自動感光候選：四段色溫與 46cm 燈體是主要差異；曲面螢幕仍應核對夾具與背殼形狀。",
    "releaseDate": "找不到",
    "score": 84,
    "voltage": "USB DC 5V／1A、5W；不可直接接市電，USB 供電端需符合額定輸出。",
    "warranty": "原廠先前標示非人為因素損壞保固一年，透過 1768 購物網購買的保固範圍及送修方式請向通路確認。",
    "tags": [
      "螢幕燈",
      "台灣通路",
      "46cm",
      "自動感光",
      "四段色溫"
    ],
    "historicalLow": {
      "status": "found",
      "amount": 999,
      "currency": "TWD",
      "converted": 999,
      "sourceUrl": "https://www.1768.com.tw/index.php?route=product/product&product_id=10982",
      "sourceTitle": "1768 購物網 KINYO 耐嘉 46 公分螢幕掛燈 PCED-855",
      "evidenceSnippet": "2026-12-26 至 2026-12-28 間，1768 購物網 KINYO 耐嘉 46 公分螢幕掛燈（PCED-855）有 3 天的主商品頁顯示單件 NT$999，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "1768 商品編號 10982，原頁列條碼 4715447362968。採單件售價，未扣個人券、點數或刷卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"PCED-855\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com+%22PCED-855%22",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"PCED-855\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc+%22PCED-855%22",
          "targetHost": "ptt.cc"
        }
      ]
    }
  },
  {
    "id": "monitor-light-elesense-e1129",
    "category": "monitor-light",
    "brand": "Elesense",
    "model": "E1129",
    "name": "Uni-Light 無線控制螢幕掛燈（單燈）",
    "rank": 10,
    "score": 82,
    "budget": "mid",
    "description": "雙螢幕桌面想少放一個控制器，這款 45 公分掛燈的無線旋鈕最多可配對兩盞燈。本組為單燈，擴充時需另購第二盞。",
    "descriptionSources": ["https://www.witsper.com/products/elesense-uni-light-e1129"],
    "pros": [
      "單燈即有無線旋鈕",
      "可自動補光，支援同控制器配兩燈",
      "台灣代理商提供保固登錄與售後"
    ],
    "cons": [
      "無後補光，採PWM調光",
      "控制器喚醒與供電有個案回報，宜使用符合現行5V／2A規格的電源",
      "賣場預設雙燈組，需自行切到單掛燈"
    ],
    "bestFor": "想以較低預算使用桌面旋鈕，且未來可能再加一盞獨立掛燈的人。",
    "recommendation": "無線控制入門候選：先選單掛燈再核對價格，確認0.5–4.5cm及1800R以上條件；舊評測的1.2A不取代現行代理商2A額定要求。",
    "tags": [
      "台灣公司貨",
      "無線旋鈕",
      "單燈",
      "可雙燈控制"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2490,
      "converted": 2490,
      "basis": "retailer_current",
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 已選單掛燈含無線控制器與線材，2,199 元為預購價，預計 1 月中旬到貨。 保留先前參考價 TWD 2,490，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及固定配線施工；自行安裝前須核對螢幕頂邊、夾具、曲率及額定USB供電，購買頁未列到府安裝服務。"
    },
    "image": "https://shoplineimg.com/5a238dc8080f0658ad003280/63455214160ac5001ff0b78d/800x.webp?source_format=jpg",
    "buyUrl": "https://www.witsper.com/products/elesense-uni-light-e1129",
    "buyLabel": "智選家（單掛燈預購）",
    "specs": [
      "類型：45cm 桌機螢幕掛燈；採單燈，不以雙燈套裝重複計數",
      "配光：非對稱前向桌面光，PWM 調光",
      "照度：官方列超過 500 lux、500 lux 範圍 60 x 30cm；測量距離未標示",
      "色溫：2700–6500K",
      "顯色性：Ra>95",
      "調光／控制：2.4GHz 無線旋鈕、三種預設模式；一個控制器最多配對兩燈，App 未支援",
      "自動感光：可偵測環境光補足 500 lux；入離席感應未標示",
      "背光：無獨立後補光",
      "安裝相容性：磁吸燈體與配重夾具；夾具厚度 0.5–4.5cm、平面及 1800R 以上曲面，不能據此推定 49／57 吋適用",
      "供電／功率：USB-C 5V DC／2A（現行代理商規格）；功率未明示，舊開箱的 1.2A 不作本輪額定依據",
      "尺寸：查不到",
      "重量：代理商產品重量（未分列配重與控制器） 0.143 kg",
      "隨附配件：單燈、配重、無線控制器、100cm USB-C to USB-A 線；控制器需兩顆 AAA 電池，電源供應器未列隨附"
    ],
    "voltage": "USB-C 5V DC／2A（現行代理商規格）；功率未明示，舊開箱的 1.2A 不作本輪額定依據；不可直接接市電，電源供應器須符合額定輸出。",
    "warranty": "台灣智選家原廠公司貨，基本18個月加登錄6個月；須保留彩盒產品條碼並依代理商規則登錄，外力損壞除外。",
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
      "note": "2026-08-31 查過 E1129 飛比跨通路價格及 TechTeller 原始評測活動。飛比混單燈、雙燈與個人拍賣；2023 年評測雖列 NT$2,490 及 TTUNI 折 NT$300，但未提供能重現的同一單燈成交基準、活動期間與歷史低點。台灣單燈現價 NT$2,290 不等於史低，不減新客券、點數或回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"Elesense\" \"E1129\" site:mobile01.com 故障 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22Elesense%22%20%22E1129%22%20site%3Amobile01.com%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "PTT",
          "query": "\"Elesense\" \"E1129\" site:ptt.cc 故障 問題",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22Elesense%22%20%22E1129%22%20site%3Aptt.cc%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "monitor-light-philips-pd052",
    "category": "monitor-light",
    "brand": "Philips",
    "model": "PD052",
    "name": "66219 品笛二代 iD Pro 手勢感應螢幕掛燈",
    "rank": 11,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1749,
      "converted": 1749,
      "basis": "retailer_current",
      "confidence": "2026-12-17 核對原商品主區公開價與供貨條件",
      "note": "國揚電腦主商品 66219 品笛 Pro PD052 單件公開價，未扣門市現金折扣。"
    },
    "installation": {
      "status": "not_stated",
      "note": "為螢幕夾掛燈新品價格，未載安裝服務；夾具、螢幕凸背／邊框、USB供電與配件相容性需自行核對。"
    },
    "image": "https://images.autobuy.tw/1/38109578.jpg",
    "buyUrl": "https://www.gh-3c.com/products/philips-66219-pindi-pro-pd052-auto-sensing-asymmetrical-led-eye-care-monitor-light-bar",
    "buyLabel": "國揚電腦",
    "specs": [
      "類型：桌機螢幕重力夾掛式 LED 工作燈",
      "配光：非對稱偏光投射，15°可調導光",
      "照度：66219 Edison Pro通路技術規格最大700 lux，光源距桌面45cm；未列色溫／照射範圍",
      "色溫：3000／4000／5000K",
      "顯色性：台灣通路Ra>95；官方929003602301索引資料列CRI90，說法不同，購前確認",
      "調光／控制：燈體調光、亮度記憶、紅外線手勢開關；無已確認App連線",
      "自動感光：國揚標示環境光自動感應；其他通路以手勢感應為主，購前確認實際功能",
      "背光：未列獨立背光",
      "安裝相容性：夾具厚度及曲面：通路標示平面／曲面；夾厚數字與曲率未確認，不推定49／57吋",
      "供電／功率：USB DC 5V，8W；國揚PD052／66219與燦坤12NC映射，對照66219 Edison Pro技術規格；額定電流未另確認",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：本體；完整盒裝清單及USB變壓器是否隨附未確認"
    ],
    "description": "手上拿著圖稿也能揮手開關螢幕燈，紅外線感應省去摸索按鍵的動作。導光角度可調 15 度，並有三段色溫與亮度記憶。",
    "descriptionSources": ["https://www.gh-3c.com/products/philips-66219-pindi-pro-pd052-auto-sensing-asymmetrical-led-eye-care-monitor-light-bar"],
    "pros": [
      "台灣實體通路原廠一年保固",
      "手勢開關減少觸碰掛燈",
      "較低價格、可調色溫"
    ],
    "cons": [
      "夾厚及曲率邊界未確認",
      "尺寸與本體淨重證據未明確",
      "感應功能與CRI各來源說法不同"
    ],
    "bestFor": "預算較低、偏好手勢開關且願意先向通路核對夾具與USB電源容量者。",
    "recommendation": "適合入門預算。下單前要先向通路確認夾具能否配合螢幕厚度與背板形狀，暫不列為綜合首選。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1649,
      "currency": "TWD",
      "converted": 1649,
      "sourceUrl": "https://price.shhwa.cc/product/momo/10950355",
      "sourceTitle": "Lowcast｜momo 10950355 Philips 66219 品笛二代 iD Pro PD052 螢幕掛燈",
      "evidenceSnippet": "Lowcast 記錄 momo 品號 10950355（Philips 66219 品笛二代 iD Pro PD052 螢幕掛燈）在 2026-12-13 的公開低點為 NT$1,649，與該商品累計最低價相同。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "僅採單一規格新品，不含會員券、門市現金折扣或拆封品。當日國揚同型主商品為 NT$1,700。價格紀錄未載明當天剩餘庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"PD052\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PD052%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"PD052\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22PD052%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "ptt.cc"
        }
      ]
    },
    "score": 78,
    "voltage": "USB DC 5V，8W；國揚PD052／66219及燦坤929003602301型號對照，66219 Edison Pro原頁額定8W。另備USB電源需足額輸出，未以變壓器市電建議推定本體額定。",
    "warranty": "國揚電腦與 AUTOBUY exact-model 台灣通路明示原廠一年保固；夾具相容性與送修方式購前確認。",
    "tags": [
      "台灣新品",
      "Philips",
      "工作照明",
      "夾具需核對"
    ]
  },
  {
    "id": "monitor-light-benq-iscreenbar",
    "category": "monitor-light",
    "brand": "BenQ",
    "model": "iScreenBar",
    "name": "iScreenBar 24吋 iMac 專用磁吸掛燈",
    "rank": 12,
    "score": 85,
    "budget": "premium",
    "description": "用 24 吋 iMac 開視訊會議，可切換人像補光模式。專用磁吸燈支援 M1、M3 與 M4 機型，以 USB-C 連接電腦後可用 macOS 軟體控制。",
    "descriptionSources": ["https://www.benq.com/zh-tw/lighting/monitor-light/iscreenbar/spec.html", "https://www.benq.com/zh-tw/lighting/monitor-light/iscreenbar/buy.html"],
    "pros": [
      "磁吸結構配合指定24吋iMac",
      "macOS控制及視訊人像照明模式",
      "毫米波入離席感應與自動調光"
    ],
    "cons": [
      "不支援Studio Display、其他螢幕或早期iMac",
      "外接一般USB電源時失去iMac同步功能",
      "新上市，長期使用回報尚少且價格較高"
    ],
    "bestFor": "持有官方相容清單中24吋iMac，重視桌面整合與視訊照明的人。",
    "recommendation": "特定設備推薦：先以iMac年份與晶片逐一對照；不把USB-C供電或磁吸外觀理解成其他Mac螢幕通用，也不宣稱支援HomeKit。",
    "tags": [
      "台灣公司貨",
      "iMac專用",
      "磁吸",
      "macOS控制"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 5690,
      "converted": 5690,
      "basis": "retailer_current",
      "confidence": "2026-12-26 核對品牌台灣商店商品主區與庫存",
      "note": "2026-12-26 BenQ 台灣商店 iScreenBar 螢幕智能掛燈 售 NT$5,690，有現貨。未扣會員折抵、加購或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "不涉及固定配線施工；自行安裝前須核對螢幕頂邊、夾具、曲率及額定USB供電，購買頁未列到府安裝服務。"
    },
    "image": "https://image.benq.com/is/image/benqco/01iscreenbar-top-with-imac-silver?$ResponsivePreset$&fmt=png-alpha",
    "buyUrl": "https://www.benq.com/zh-tw/lighting/monitor-light/iscreenbar/buy.html",
    "buyLabel": "BenQ 台灣官方商城",
    "specs": [
      "類型：24 吋 iMac 專用磁吸螢幕掛燈",
      "配光：ASYM-Light 非對稱桌面光，另提供人像視訊模式",
      "照度：中心超過 1000 lux（距照射面 47.5cm）；500 lux 範圍 85 x 50cm",
      "色溫：2700–6500K",
      "顯色性：Ra≥95、Rf≥96",
      "調光／控制：燈體觸控與 macOS App，USB-C 連接 iMac 才能同步；不支援 HomeKit",
      "自動感光：環境補光 500 lux、24GHz 毫米波入離席偵測；約 3 分鐘未偵測動態關燈",
      "背光：未標示獨立後補光；具人像視訊模式",
      "安裝相容性：夾具厚度不適用，磁吸設計不用通用夾具；官方列 24 吋 iMac M1（2021）、M3（2023）、M4（2024），不支援 Studio Display、早期 iMac 或其他平面／曲面螢幕",
      "供電／功率：USB-C 5V DC／最大 2.1A，最大 10.5W；外接變壓器供電會失去 iMac 同步功能",
      "尺寸：寬 50 x 深 6.5 x 高 7.8 cm",
      "重量：淨重 0.23 kg",
      "隨附配件：45cm USB 線與 iMac 專用磁吸安裝結構；其他隨附品未另確認"
    ],
    "voltage": "USB-C 5V DC／最大 2.1A，最大 10.5W；外接變壓器供電會失去 iMac 同步功能；不可直接接市電，電源供應器須符合額定輸出。",
    "warranty": "BenQ 台灣官方商城一年標準保固，憑發票與保卡認列；由台灣原廠依商品保固政策受理，延長保固另購。",
    "releaseDate": "2026-08-27",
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
      "note": "2026-08-31 實際搜尋 iScreenBar 在 BigGo、FindPrice、BenQ 與 B&H 的價格資料。僅確認新上市官方商品頁與 B&H 美國 US$189 預購列價，沒有已發生的可信新品價格歷史；同名 macOS App 免費價格不是硬體。台灣 NT$5,690 是本輪商品研究現價，不作史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"iScreenBar\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22iScreenBar%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iScreenBar\" (問題 OR 故障 OR 災情 OR 心得)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22iScreenBar%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E5%BF%83%E5%BE%97)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "monitor-light-yeelight-yltd003",
    "category": "monitor-light",
    "brand": "Yeelight",
    "model": "YLTD003",
    "name": "Monitor Light Bar Pro 智慧 RGB 螢幕掛燈（美國版）",
    "rank": 13,
    "topPick": false,
    "budget": "mid",
    "channel": "global",
    "price": {
      "currency": "USD",
      "amount": 103.99,
      "converted": 3449,
      "basis": "retailer_current",
      "confidence": "2026-12-16 核對原刊登供貨條件，金額保留為先前參考價；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-16 原商品頁已失效，重查時轉往品牌首頁。同版本供貨待確認，保留先前參考價。未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "為螢幕夾掛燈新品價格，未載安裝服務；夾具、螢幕凸背／邊框、USB供電與配件相容性需自行核對。"
    },
    "image": "https://store.yeelight.com/cdn/shop/files/01.jpg?v=1745911254",
    "buyUrl": "https://store.yeelight.com/products/yeelight-monitor-light-bar-pro-flagship-edition",
    "buyLabel": "Yeelight 美國官方商店（原頁失效）",
    "specs": [
      "類型：桌機螢幕磁吸夾掛式前照＋RGB 工作燈",
      "配光：前方工作照明與後方氣氛光；磁吸燈體可調25°",
      "照度：查不到可信照度及測量條件",
      "色溫：可調白光，已查官方頁未確認完整K值範圍",
      "顯色性：Ra95（日本官方YLTD003說明書）",
      "調光／控制：無線旋鈕／Yeelight、Mi Home；Razer Chroma／Overwolf；2.4GHz Wi-Fi，地區與服務支援另核對",
      "自動感光：未確認自動感光",
      "背光：1600萬色RGB；第三方平台能否分別控制前後燈需確認",
      "安裝相容性：夾具厚度及曲面：官方未列夾厚／曲率界限；不能推定49／57吋適配",
      "供電／功率：USB DC 5V／2A，10W；美國版電源插頭及變壓器額定另核對",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：本體、無線旋鈕；美國版完整盒裝與變壓器隨附內容購前確認"
    ],
    "description": "想讓遊戲桌同時有白光和 RGB 背景燈，可用無線旋鈕操作磁吸燈條。若要透過 Wi-Fi 搭配智慧家庭服務，需先確認販售地區支援。",
    "descriptionSources": [
      "https://en.yeelight.com/product/led-screen-light-bar-pro/"
    ],
    "pros": [
      "前後燈分工，可搭配智慧服務",
      "提供實體無線旋鈕",
      "官方明確DC5V2A"
    ],
    "cons": [
      "地區設定與第三方整合有個案限制",
      "夾厚、曲率、淨重未確認",
      "海外運費、進口與送修風險"
    ],
    "bestFor": "願意處理區域服務設定、要把螢幕前後照明加入智慧情境者。",
    "recommendation": "智慧連線補充款：先確認所用App地區、後燈控制能力與實際螢幕夾具；海外來源及相容性未確認，不列台灣綜合首選。",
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
      "checkedAt": "2026-08-31",
      "note": "已查YLTD003 exact-model價格歷史搜尋；命中多為歐洲地區Banggood折扣轉貼、優惠碼／未確認相同美國版與供電配件，不能採作本次美國官方新品的同條件史低；當前1-pack售價不是歷史低價證明。 海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"YLTD003\" problem issue",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22YLTD003%22%20problem%20issue",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Yeelight\" \"YLTD003\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Yeelight%22%20%22YLTD003%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 76,
    "voltage": "USB DC 5V／2A，10W；美國版電源插頭及變壓器額定另核對；海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。",
    "warranty": "官方商店標示一年保固；海外送修、運費與台灣保固適用性須另確認。",
    "tags": [
      "海外參考",
      "Yeelight",
      "RGB／背光",
      "夾具需核對"
    ]
  },
  {
    "id": "monitor-light-quntis-f51bk",
    "category": "monitor-light",
    "brand": "Quntis",
    "model": "F51BK",
    "name": "Focus 51 PRO+ 無線旋鈕螢幕掛燈",
    "rank": 14,
    "topPick": false,
    "budget": "mid",
    "channel": "global",
    "price": {
      "currency": "USD",
      "amount": 79.99,
      "converted": 2653,
      "basis": "retailer_current",
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-24 Quntis 官網 F51BK 兩次查得 USD 79.99，同款標示有庫存。不同地區頁面另見 USD 69.99。請依配送地再確認售價與交期。未含國際運費及進口稅，供電、插頭及台灣保固須另確認。"
    },
    "installation": {
      "status": "not_stated",
      "note": "為螢幕夾掛燈新品價格，未載安裝服務；夾具、螢幕凸背／邊框、USB供電與配件相容性需自行核對。"
    },
    "image": "https://www.quntis.com/cdn/shop/files/31279278096450.jpg?v=1710310541&width=1000",
    "buyUrl": "https://www.quntis.com/products/monitor-light-bar-pro-with-remote-control-eye-care-technology-computer-monitor-lamp-with-auto-dimming-no-screen-glare",
    "buyLabel": "Quntis 官方商店",
    "specs": [
      "類型：桌機螢幕掛燈；直線51cm前照款",
      "配光：45°非對稱前照",
      "照度：官方中心1200 lux；未列測量高度／範圍，不能直接與他款比較",
      "色溫：3000–6500K",
      "顯色性：商品頁Ra95、支援表Ra98不一致，保守採Ra95並提示差異",
      "調光／控制：無線旋鈕、5–100%無段調光、2小時關燈與記憶；無已確認App",
      "自動感光：環境光自動調光",
      "背光：無獨立背光",
      "安裝相容性：夾具厚度及曲面：商品頁厚0.12–2.36吋；支援表0.3–10cm不一致，先以商品頁約0.3–6cm核對；平面／曲面、曲率未知，不推定49／57吋",
      "供電／功率：USB-C DC 5V／1A，5W",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：燈體、夾具、無線旋鈕（2顆AAA）、1.8mUSB線、說明書；變壓器未確認"
    ],
    "description": "睡前習慣在電腦旁讀書，可用無線旋鈕調整 51 公分直線燈條的亮度，並設定兩小時後關燈。前燈也能隨環境光自動調整。",
    "descriptionSources": [
      "https://www.quntis.com/bn/blogs/support-manuals/user-manual-quntis-monitor-light-bar-focus-51-cm-20-1-inch-black",
      "https://www.quntis.com/products/monitor-light-bar-pro-with-remote-control-eye-care-technology-computer-monitor-lamp-with-auto-dimming-no-screen-glare"
    ],
    "pros": [
      "5W前照工作燈，無RGB干擾",
      "自動調光與2小時定時",
      "旋鈕提供快速連續調整"
    ],
    "cons": [
      "官網夾厚與CRI有矛盾",
      "未列可比較的照度測試條件",
      "海外保固與薄邊框需確認"
    ],
    "bestFor": "想要自動調光與旋鈕、不要背光而且可承擔海外購買者。",
    "recommendation": "前照功能較完整的海外候選；官方夾厚資料不同，購前須把螢幕實測厚度給客服確認。",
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
      "checkedAt": "2026-08-31",
      "note": "F51BK：已查exact-model價格歷史／最低價搜尋，命中主要為官方現售頁及支援頁，未取得具日期、同一SKU且可公開重現的可信新品歷史最低價；商品現價、劃線價及滿額優惠均不推定史低。 海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com Quntis (\"F51BK\" OR \"ScreenLinear Pro+\") problem issue",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20Quntis%20(%22F51BK%22%20OR%20%22ScreenLinear%20Pro%2B%22)%20problem%20issue",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Quntis\" \"F51BK\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Quntis%22%20%22F51BK%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 79,
    "voltage": "USB-C DC 5V／1A，5W；海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。",
    "warranty": "海外官方商店標示一年保固；台灣無已確認在地保固，跨國送修、運費及退換貨適用地區需另確認。",
    "tags": [
      "海外參考",
      "Quntis",
      "工作照明",
      "夾具需核對"
    ]
  },
  {
    "id": "monitor-light-quntis-fr52gy",
    "category": "monitor-light",
    "brand": "Quntis",
    "model": "FR52GY",
    "name": "Focus Radar 52 人體感應螢幕掛燈",
    "rank": 15,
    "topPick": false,
    "budget": "mid",
    "channel": "global",
    "price": {
      "currency": "USD",
      "amount": 85.99,
      "converted": 2852,
      "basis": "retailer_current",
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-13 Quntis FR52GY 同規格原購買頁公開價 USD 85.99，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。"
    },
    "installation": {
      "status": "not_stated",
      "note": "為螢幕夾掛燈新品價格，未載安裝服務；夾具、螢幕凸背／邊框、USB供電與配件相容性需自行核對。"
    },
    "image": "https://www.quntis.com/cdn/shop/files/3003.jpg?v=1749700280&width=1600",
    "buyUrl": "https://www.quntis.com/products/quntis-screenlinear-deluxe-pro-monitor-light-bar-20-1-asymmetric-led-screen-light-with-touch-radar-sensor-high-cri-eye-care-illumination-stepless-dimming-remote-control-built-in-battery-grey",
    "buyLabel": "Quntis 官方商店",
    "specs": [
      "類型：桌機螢幕掛燈；52cm人體感應前照款",
      "配光：45°非對稱前照",
      "照度：官方中心900 lux；測量高度／範圍未標示",
      "色溫：3000–6500K",
      "顯色性：Ra98（官方支援表）",
      "調光／控制：無線遙控，5階及長按無段調整、記憶、多燈控制；無已確認App",
      "自動感光：環境光自動調光；接近60±10cm亮燈，離開超過50cm後約5分鐘熄燈",
      "背光：無獨立背光",
      "安裝相容性：夾具厚度及曲面：商品頁最大9cm／1000–1800R；支援表厚0.3–10cm、尺寸17–32吋不一致，購前確認；不推定49／57吋",
      "供電／功率：USB-C DC 5V／1A，5W",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：燈體、夾具、遙控器及L形USB線；電池／變壓器隨附規格需確認"
    ],
    "description": "常離開座位接電話，52 公分感應掛燈會在靠近時亮起，離席約五分鐘後熄滅。無線遙控可分段調光，也能長按微調。",
    "descriptionSources": [
      "https://www.quntis.com/de/blogs/support-manuals/user-manual-quntis-monitor-light-bar-focus-radar-52-cm-20-5-inch-grey",
      "https://www.quntis.com/products/quntis-screenlinear-deluxe-pro-monitor-light-bar-20-1-asymmetric-led-screen-light-with-touch-radar-sensor-high-cri-eye-care-illumination-stepless-dimming-remote-control-built-in-battery-grey"
    ],
    "pros": [
      "人體感應與環境光雙感測",
      "5W額定供電資訊明確",
      "無背光的工作用途"
    ],
    "cons": [
      "官方螢幕尺寸與夾厚資料不一致",
      "感測需要合適坐姿距離",
      "海外運送及送修"
    ],
    "bestFor": "常起身離席、希望自動開關燈的工作桌。",
    "recommendation": "自動開關燈補充款：人體感應不等於對所有螢幕或姿勢通用；先核對厚度及曲率衝突。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 75.99,
      "currency": "USD",
      "converted": 2521,
      "sourceUrl": "https://www.quntis.com/products/quntis-screenlinear-deluxe-pro-monitor-light-bar-20-1-asymmetric-led-screen-light-with-touch-radar-sensor-high-cri-eye-care-illumination-stepless-dimming-remote-control-built-in-battery-grey",
      "sourceTitle": "Quntis｜FR52GY Focus Radar 52 cm 灰色感應螢幕掛燈",
      "evidenceSnippet": "Quntis 官網 2026 年 10 月 31 日及 11 月 1、4、13 日，灰色 FR52GY（45136574742594）單件均為 US$75.99。新品有庫存，頁面有加入購物車選項。",
      "sourceKind": "official_sale",
      "confidence": "medium",
      "checkedAt": "2026-12-31",
      "note": "限 52 公分人體感應款。未扣多件優惠或折價券。海外報價未含國際運費、進口稅。電壓、插頭、變壓器及台灣保固須另確認；依 2027-01-01 USD/TWD 匯率換算。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com Quntis (\"FR52GY\" OR \"Focus Radar 52\") problem issue",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20Quntis%20(%22FR52GY%22%20OR%20%22Focus%20Radar%2052%22)%20problem%20issue",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Quntis\" \"FR52GY\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Quntis%22%20%22FR52GY%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 78,
    "voltage": "USB-C DC 5V／1A，5W；海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。",
    "warranty": "海外官方商店標示一年保固；台灣無已確認在地保固，跨國送修、運費及退換貨適用地區需另確認。",
    "tags": [
      "海外參考",
      "Quntis",
      "工作照明",
      "夾具需核對"
    ]
  },
  {
    "id": "monitor-light-quntis-f45bk",
    "category": "monitor-light",
    "brand": "Quntis",
    "model": "F45BK",
    "name": "Focus 45 曲線前照螢幕掛燈",
    "rank": 16,
    "topPick": false,
    "budget": "mid",
    "channel": "global",
    "price": {
      "currency": "USD",
      "amount": 84.99,
      "converted": 2819,
      "basis": "retailer_current",
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-13 Quntis F45BK 同規格原購買頁公開價 USD 84.99，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。"
    },
    "installation": {
      "status": "not_stated",
      "note": "為螢幕夾掛燈新品價格，未載安裝服務；夾具、螢幕凸背／邊框、USB供電與配件相容性需自行核對。"
    },
    "image": "https://www.quntis.com/cdn/shop/files/Quntis-Curved-Monitor-Light-Bar-Wireless-Remote-Monitor-Auto-Dimming-Camera-Base-Screen-Light-Bar-Screens-Screen-Glare-for-Home-Office_4020b13b-0b87-45a8-9d4f-4ccb13864fc0.e3a923af757.jpg?v=1751435604&width=600",
    "buyUrl": "https://www.quntis.com/products/screenlinear-glow-for-curved-17-72inch",
    "buyLabel": "Quntis 官方商店",
    "specs": [
      "類型：桌機螢幕掛燈；45cm曲線前照款",
      "配光：45°非對稱前照",
      "照度：官方中心1200 lux；測量高度／範圍未標示",
      "色溫：3000–6500K",
      "顯色性：Ra95",
      "調光／控制：燈體觸控及無線遙控、5–100%無段調整、記憶；無已確認App",
      "自動感光：環境光自動調光",
      "背光：無獨立背光",
      "安裝相容性：夾具厚度及曲面：官方支援表平面／曲面17–34吋、厚度最高9cm；曲率數值未確認，不推定49／57吋",
      "供電／功率：USB DC 5V／1A，5W",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：燈體、可調背夾、USB線、說明書；商品含遙控，電池／變壓器規格未確認"
    ],
    "description": "曲面螢幕上方想搭配弧形燈條，這款 45 公分前照燈可直接觸控，也能從座位用無線遙控器調整亮度，另支援自動感光。",
    "descriptionSources": [
      "https://www.quntis.com/blogs/support-manuals/user-manual-quntis-curved-monitor-light-bar-focus-45-cm-17-7-inch-black",
      "https://www.quntis.com/products/screenlinear-glow-for-curved-17-72inch"
    ],
    "pros": [
      "曲線前照與自動調光",
      "燈體及遙控雙控制",
      "額定5W較低"
    ],
    "cons": [
      "曲率界限未列",
      "完整三軸尺寸與淨重查不到",
      "海外售後"
    ],
    "bestFor": "中型曲面桌機螢幕、想要不帶RGB的雙控制燈款者。",
    "recommendation": "曲線前照候選：比直線款多一種燈體形狀，仍須核對凸背與薄邊框，不因曲線外觀推定任何大螢幕相容。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 69.99,
      "currency": "USD",
      "converted": 2321,
      "sourceUrl": "https://www.quntis.com/products/screenlinear-glow-for-curved-17-72inch",
      "sourceTitle": "Quntis｜F45BK Focus 45 cm 黑色曲線前照螢幕掛燈",
      "evidenceSnippet": "Quntis 官網 2026 年 10 月 31 日及 11 月 3、4、5 日的 F45BK（41588497449026）均列單支 US$69.99。黑色 Focus 45 公分款標為新品有庫存。",
      "sourceKind": "official_sale",
      "confidence": "medium",
      "checkedAt": "2026-12-31",
      "note": "僅採 Focus 45 公分前照款，另列的音樂同步款價格分開比較。未扣多件優惠。海外報價未含國際運費、進口稅。電壓、插頭、變壓器及台灣保固須另確認；依 2027-01-01 USD/TWD 匯率換算。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com Quntis (\"F45BK\" OR \"Focus 45\") problem issue",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20Quntis%20(%22F45BK%22%20OR%20%22Focus%2045%22)%20problem%20issue",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Quntis\" \"F45BK\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Quntis%22%20%22F45BK%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 77,
    "voltage": "USB DC 5V／1A，5W；海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。",
    "warranty": "海外官方商店標示一年保固；台灣無已確認在地保固，跨國送修、運費及退換貨適用地區需另確認。",
    "tags": [
      "海外參考",
      "Quntis",
      "工作照明",
      "夾具需核對"
    ]
  },
  {
    "id": "monitor-light-quntis-i51gy",
    "category": "monitor-light",
    "brand": "Quntis",
    "model": "I51GY",
    "name": "IM 51 RGB Pro+ 螢幕掛燈",
    "rank": 17,
    "topPick": false,
    "budget": "mid",
    "channel": "global",
    "price": {
      "currency": "USD",
      "amount": 66.99,
      "converted": 2222,
      "basis": "retailer_current",
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-24 Quntis 官網 I51GY 兩次查得 USD 66.99，同款標示有庫存。不同地區頁面另見 USD 69.99。請依配送地再確認售價與交期。未含國際運費及進口稅，供電、插頭及台灣保固須另確認。"
    },
    "installation": {
      "status": "not_stated",
      "note": "為螢幕夾掛燈新品價格，未載安裝服務；夾具、螢幕凸背／邊框、USB供電與配件相容性需自行核對。"
    },
    "image": "https://www.quntis.com/cdn/shop/files/20251125-162341.jpg?v=1764061284&width=2400",
    "buyUrl": "https://www.quntis.com/products/quntis-rgb-pro-monitor-light-bar-with-remote-15-modes-gaming-backlight-4-colors-brightness-dimmable-fronlight-20-ra95-eye-care-monitor-lamp-no-screen-glare-upgraded-clip-for-all-monitor",
    "buyLabel": "Quntis 官方商店",
    "specs": [
      "類型：桌機螢幕掛燈；直線51cm前照＋RGB款",
      "配光：45°非對稱前照",
      "照度：官方支援表中心900 lux，商品頁>800 lux；測試高度／範圍未列",
      "色溫：3000–6500K",
      "顯色性：Ra95",
      "調光／控制：遙控器、4段色溫與無段調光、多燈控制；無已確認App",
      "自動感光：官方比較表標示無自動感光",
      "背光：15種RGB模式，前／後／雙燈可切換",
      "安裝相容性：夾具厚度及曲面：官方厚0.3–7cm、平面／曲面17–32吋；商品頁曲率1500R以上，不推定49／57吋",
      "供電／功率：USB-C DC 5V／1.5A，7.5W",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：燈體、夾具、遙控器與1.8m L形USB線；變壓器／電池規格未確認"
    ],
    "description": "工作時單開前燈，玩遊戲再切換成彩色背光或雙燈模式。51 公分直線燈條提供四段色溫，遙控器可選擇多種 RGB 燈效。",
    "descriptionSources": [
      "https://www.quntis.com/blogs/support-manuals/user-manual-quntis-monitor-light-bar-im-51-cm-20-1-inch-grey",
      "https://www.quntis.com/products/quntis-rgb-pro-monitor-light-bar-with-remote-15-modes-gaming-backlight-4-colors-brightness-dimmable-fronlight-20-ra95-eye-care-monitor-lamp-no-screen-glare-upgraded-clip-for-all-monitor"
    ],
    "pros": [
      "RGB背光及前照分工",
      "1.8m線材與相容夾厚有明示",
      "較低海外價格"
    ],
    "cons": [
      "不具自動感光",
      "螢幕USB輸出不足可能影響工作",
      "海外保固與運費"
    ],
    "bestFor": "要RGB氣氛、不需要自動調光，且能準備足額USB電源者。",
    "recommendation": "RGB入門補充款：額定1.5A應直接核對供電端能力，不把只有USB孔當成足額供電證明。",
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
      "checkedAt": "2026-08-31",
      "note": "I51GY：已查exact-model價格歷史／最低價搜尋，命中主要為官方現售頁及支援頁，未取得具日期、同一SKU且可公開重現的可信新品歷史最低價；商品現價、劃線價及滿額優惠均不推定史低。 海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com Quntis (\"I51GY\" OR \"RGB Pro+\") problem issue",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20Quntis%20(%22I51GY%22%20OR%20%22RGB%20Pro%2B%22)%20problem%20issue",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Quntis\" \"I51GY\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Quntis%22%20%22I51GY%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 77,
    "voltage": "USB-C DC 5V／1.5A，7.5W；海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。",
    "warranty": "海外官方商店標示一年保固；台灣無已確認在地保固，跨國送修、運費及退換貨適用地區需另確認。",
    "tags": [
      "海外參考",
      "Quntis",
      "RGB／背光",
      "夾具需核對"
    ]
  },
  {
    "id": "monitor-light-quntis-g66bk",
    "category": "monitor-light",
    "brand": "Quntis",
    "model": "G66BK",
    "name": "Glow 66 雙頭折疊白光背照螢幕掛燈",
    "rank": 18,
    "topPick": false,
    "budget": "mid",
    "channel": "global",
    "price": {
      "currency": "USD",
      "amount": 75.99,
      "converted": 2521,
      "basis": "retailer_current",
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-24 Quntis 官網 G66BK 兩次查得 USD 75.99，同款標示有庫存。請依配送地再確認售價與交期。未含國際運費及進口稅，供電、插頭及台灣保固須另確認。"
    },
    "installation": {
      "status": "not_stated",
      "note": "為螢幕夾掛燈新品價格，未載安裝服務；夾具、螢幕凸背／邊框、USB供電與配件相容性需自行核對。"
    },
    "image": "https://www.quntis.com/cdn/shop/files/6391ace427ade714b70fb966024ae804_ebcf4812-c01f-4e7e-9f43-eeca728139a7.jpg?v=1751596993&width=2000",
    "buyUrl": "https://www.quntis.com/products/quntis-led-monitor-light-bar-for-curved-screens-eye-caring-screen-lamp-with-backlight-remote-control-adjustable-brightness",
    "buyLabel": "Quntis 官方商店",
    "specs": [
      "類型：桌機螢幕掛燈；66cm雙頭折疊前照＋白背光款",
      "配光：45°前照；雙頭可調，180°折疊",
      "照度：官方中心1400 lux；測量高度／範圍未標示",
      "色溫：3000–6500K",
      "顯色性：Ra98",
      "調光／控制：無線遙控、4段／無段亮度色溫、多燈控制；無已確認App",
      "自動感光：環境光自動調光",
      "背光：暖白氣氛背光，非RGB",
      "安裝相容性：夾具厚度及曲面：官方厚0.3–8.5cm、平面／曲面32–49吋；曲率邊界未知，不推定任何49／57吋型號相容",
      "供電／功率：USB DC 5V／2A，10W；美規插頭版本，轉接器市電額定需另核對",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：雙頭燈體、夾具、遙控器；USB線與美規電源配件完整清單需確認"
    ],
    "description": "寬螢幕兩旁也要放文件，66 公分雙燈頭能分別調整照射方向。背面提供暖白氣氛光，適合偏好柔和素色背景的工作桌。",
    "descriptionSources": [
      "https://www.quntis.com/blogs/support-manuals/user-manual-quntis-curved-monitor-light-bar-glow-66-cm-26-inch-black",
      "https://www.quntis.com/products/quntis-led-monitor-light-bar-for-curved-screens-eye-caring-screen-lamp-with-backlight-remote-control-adjustable-brightness"
    ],
    "pros": [
      "雙頭可調涵蓋較寬工作區",
      "暖白背光適合不喜RGB者",
      "自動調光"
    ],
    "cons": [
      "重心與固定機構需小心核對",
      "無完整尺寸／淨重",
      "海外運費、插頭及送修風險"
    ],
    "bestFor": "希望雙頭分向照明、喜歡白光背照且願意核對安裝者。",
    "recommendation": "雙頭白光補充款：不同於RGB IM66；官方泛稱32–49吋不是特定49吋螢幕適配保證。",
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
      "checkedAt": "2026-08-31",
      "note": "G66BK：已查exact-model價格歷史／最低價搜尋，命中主要為官方現售頁及支援頁，未取得具日期、同一SKU且可公開重現的可信新品歷史最低價；商品現價、劃線價及滿額優惠均不推定史低。 海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com Quntis \"G66BK\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20Quntis%20%22G66BK%22%20problem",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Quntis\" \"G66BK\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Quntis%22%20%22G66BK%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 76,
    "voltage": "USB DC 5V／2A，10W；美規插頭版本，轉接器市電額定需另核對；海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。",
    "warranty": "海外官方商店標示一年保固；台灣無已確認在地保固，跨國送修、運費及退換貨適用地區需另確認。",
    "tags": [
      "海外參考",
      "Quntis",
      "RGB／背光",
      "夾具需核對"
    ]
  },
  {
    "id": "monitor-light-quntis-i66bk",
    "category": "monitor-light",
    "brand": "Quntis",
    "model": "I66BK",
    "name": "IM 66 雙頭折疊 RGB 螢幕掛燈",
    "rank": 19,
    "topPick": false,
    "budget": "mid",
    "channel": "global",
    "price": {
      "currency": "USD",
      "amount": 75.99,
      "converted": 2521,
      "basis": "retailer_current",
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-24 Quntis 官網 I66BK 兩次查得 USD 75.99，同款標示有庫存。請依配送地再確認售價與交期。未含國際運費及進口稅，供電、插頭及台灣保固須另確認。"
    },
    "installation": {
      "status": "not_stated",
      "note": "為螢幕夾掛燈新品價格，未載安裝服務；夾具、螢幕凸背／邊框、USB供電與配件相容性需自行核對。"
    },
    "image": "https://www.quntis.com/cdn/shop/files/2218.jpg?v=1751609759&width=2000",
    "buyUrl": "https://www.quntis.com/products/quntis-foldable-dual-head-led-monitor-light-bar-wide-angle-screen-lamp-for-curved-monitors-with-rgb-backlight-remote-control-eye-care-design",
    "buyLabel": "Quntis 官方商店",
    "specs": [
      "類型：桌機螢幕掛燈；66cm雙頭折疊前照＋RGB款",
      "配光：45°非對稱前照；雙頭角度可調",
      "照度：支援表中心1400 lux；商品頁1000–500lux未列距離／測量點，不做跨款等條件比較",
      "色溫：3000–6500K",
      "顯色性：Ra98",
      "調光／控制：無線遙控、4段／無段亮度色溫、記憶與多燈控制；無已確認App",
      "自動感光：環境光自動調光",
      "背光：15種RGB模式",
      "安裝相容性：夾具厚度及曲面：官方厚0.3–8.5cm、平面／曲面32–49吋；商品頁1000R／1800R，仍不保證特定49／57吋相容",
      "供電／功率：USB-C DC 5V／2A，10W；美規插頭版本，轉接器市電額定需另核對",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：雙頭燈體、夾具、遙控器、L形USB-C線；美規變壓器完整額定／電池隨附狀態需確認"
    ],
    "description": "電競桌左右兩邊都需要補光，可調整 66 公分雙燈頭的展開角度。前燈可自動感光，背面另有 15 種 RGB 模式可供切換。",
    "descriptionSources": [
      "https://www.quntis.com/blogs/support-manuals/user-manual-quntis-curved-monitor-light-bar-im-66-cm-26-inch-black",
      "https://www.quntis.com/products/quntis-foldable-dual-head-led-monitor-light-bar-wide-angle-screen-lamp-for-curved-monitors-with-rgb-backlight-remote-control-eye-care-design"
    ],
    "pros": [
      "雙頭可分向照明與RGB背光",
      "有自動調光",
      "官方列5V2A額定"
    ],
    "cons": [
      "雙頭角度鎖定精度有單站個案",
      "安裝須核對曲率及重量",
      "海外配件、運费與保固"
    ],
    "bestFor": "偏好可調雙頭、RGB背光，且能自行確認供電及安裝的玩家。",
    "recommendation": "雙頭RGB補充款：勿因長燈體就推定57吋適配；先核對凸背、曲率與夾具固定方式。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 69.99,
      "currency": "USD",
      "converted": 2321,
      "sourceUrl": "https://www.quntis.com/products/quntis-foldable-dual-head-led-monitor-light-bar-wide-angle-screen-lamp-for-curved-monitors-with-rgb-backlight-remote-control-eye-care-design",
      "sourceTitle": "Quntis｜I66BK 黑色 66 cm RGB 雙頭螢幕掛燈（美規）",
      "evidenceSnippet": "2026-12-05 至 12-13，Quntis 官網 I66BK 美規黑色 RGB 版連續 9 天顯示單件 USD 69.99。購買選項與商品資料均對應 LI-HY-2218-BK-US-QU，且標示有貨。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "排除多件折扣及白光背照版。未含國際運費與進口稅，電壓、插頭及台灣保固須另確認；依 2027-01-01 USD/TWD 匯率換算。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com Quntis \"I66BK\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20Quntis%20%22I66BK%22%20problem",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Quntis\" \"I66BK\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Quntis%22%20%22I66BK%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 76,
    "voltage": "USB-C DC 5V／2A，10W；美規插頭版本，轉接器市電額定需另核對；海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。",
    "warranty": "海外官方商店標示一年保固；台灣無已確認在地保固，跨國送修、運費及退換貨適用地區需另確認。",
    "tags": [
      "海外參考",
      "Quntis",
      "RGB／背光",
      "夾具需核對"
    ]
  },
  {
    "id": "monitor-light-quntis-ims45bk",
    "category": "monitor-light",
    "brand": "Quntis",
    "model": "IMS45BK",
    "name": "IM Music Sync 45 音樂同步 RGB 螢幕掛燈",
    "rank": 20,
    "topPick": false,
    "budget": "mid",
    "channel": "global",
    "price": {
      "currency": "USD",
      "amount": 89.99,
      "converted": 2985,
      "basis": "retailer_current",
      "confidence": "2026-12-24 核對原刊登供貨條件，金額保留為先前參考價；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-24 官方標示缺貨，保留先前參考價 USD 89.99。未含國際運費及進口稅，供電、插頭與台灣保固須另確認。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "為螢幕夾掛燈新品價格，未載安裝服務；夾具、螢幕凸背／邊框、USB供電與配件相容性需自行核對。"
    },
    "image": "https://www.quntis.com/cdn/shop/files/6391ace427ade714b70fb966024ae804_8b814843-403b-46ae-b664-ae018bcb129c.jpg?v=1764655647&width=2000",
    "buyUrl": "https://www.quntis.com/products/quntis-monitor-light-bar-with-dual-control-adjustable-brightness-color-temperature-11-rgb-modes",
    "buyLabel": "Quntis 官方商店（缺貨）",
    "specs": [
      "類型：桌機螢幕掛燈；45cm曲線前照＋音樂同步RGB款",
      "配光：45°非對稱前照",
      "照度：官方中心900 lux；測量高度／範圍未標示",
      "色溫：3000–6500K",
      "顯色性：Ra95",
      "調光／控制：燈體觸控＋無線遙控、5–100%無段調整與記憶；聲音同步RGB，未確認App",
      "自動感光：官方比較表標示無自動感光",
      "背光：音樂／聲音同步RGB；商品頁11／13／15模式說法矛盾，不採固定模式數",
      "安裝相容性：夾具厚度及曲面：官方厚度最高9cm、平面／曲面17–34吋；曲率未知，不推定49／57吋",
      "供電／功率：USB-C DC 5V／1.5A，7.5W（官方支援表）；遙控電池數與種類頁面說法不一，購前確認",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：燈體、夾具、遙控器；電池／USB線／變壓器完整清單需確認"
    ],
    "description": "播放音樂時想讓牆面燈光跟著節拍變化，這款 45 公分弧形掛燈支援聲音同步 RGB，前方工作燈則可觸控或用遙控器調光。",
    "descriptionSources": [
      "https://www.quntis.com/de/blogs/support-manuals/user-manual-quntis-curved-monitor-light-bar-im-music-sync-45-cm-17-7-inch-black",
      "https://www.quntis.com/products/quntis-monitor-light-bar-with-dual-control-adjustable-brightness-color-temperature-11-rgb-modes"
    ],
    "pros": [
      "聲音同步RGB是不同於Focus45的獨立功能",
      "燈體與桌面雙控制",
      "有官方獨立SKU及額定資料"
    ],
    "cons": [
      "RGB模式數與電池說明有矛盾",
      "無自動感光",
      "海外運送與送修"
    ],
    "bestFor": "偏好音樂同步背光、接受手動調光並能核對配件者。",
    "recommendation": "音樂RGB功能候選，並非Focus45換色版；官網描述不一致項目如實保留未知，不以此款作台灣綜合首選。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 79.99,
      "currency": "USD",
      "converted": 2653,
      "sourceUrl": "https://www.quntis.com/products/quntis-monitor-light-bar-with-dual-control-adjustable-brightness-color-temperature-11-rgb-modes",
      "sourceTitle": "Quntis｜IMS45BK IM Music Sync 45 cm 黑色 RGB 螢幕掛燈",
      "evidenceSnippet": "Quntis 官網 2026 年 10 月 31 日及 11 月 2、3、4、13 日，IMS45BK（42696539144258）單支均為 US$79.99。11 月 13 日該頁列出庫存 403 件。",
      "sourceKind": "official_sale",
      "confidence": "medium",
      "checkedAt": "2026-12-31",
      "note": "限 IM Music Sync 45 公分黑色單支。當時庫存僅作歷史佐證，未扣多件優惠。海外報價未含國際運費、進口稅。電壓、插頭、變壓器及台灣保固須另確認；依 2027-01-01 USD/TWD 匯率換算。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com Quntis \"IMS45BK\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20Quntis%20%22IMS45BK%22%20problem",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Quntis\" \"IMS45BK\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Quntis%22%20%22IMS45BK%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 74,
    "voltage": "USB-C DC 5V／1.5A，7.5W（官方支援表）；遙控電池數與種類頁面說法不一，購前確認；海外新品價格未含國際運費、進口稅；需核對電壓、插頭與USB變壓器額定，台灣保固及跨國送修不保證。",
    "warranty": "海外官方商店標示一年保固；台灣無已確認在地保固，跨國送修、運費及退換貨適用地區需另確認。",
    "tags": [
      "海外參考",
      "Quntis",
      "RGB／背光",
      "夾具需核對"
    ]
  }
]);
})();
