(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("keyboard", [
  {
    "id": "keyboard-sony-kbd-g900",
    "category": "keyboard",
    "brand": "Sony",
    "model": "KBD-G900",
    "variantFamily": "INZONE KBD-H75",
    "name": "INZONE KBD-H75 霍爾磁軸75%有線電競鍵盤（英文）",
    "type": "magnetic",
    "rank": 1,
    "score": 88,
    "budget": "premium",
    "description": "玩射擊遊戲時想留出甩鼠空間，這把 75% 英文有線鍵盤省去數字區。霍爾磁軸可在 0.1 至 3.4 公釐間設定觸發深度，支援快速觸發與 8K 回報率。",
    "descriptionSources": ["https://store.sony.com.tw/product/spec/8a818bc398bb03830198e004b17e1d90", "https://store.sony.com.tw/product/KBD-G900/B"],
    "pros": [
      "0.1–3.4mm可調觸發與快速觸發，最高8000Hz回報",
      "CNC鋁合金外殼、Gasket結構及雙色PBT鍵帽",
      "Sony台灣官方購買與保固，設定可用INZONE Hub"
    ],
    "cons": [
      "只有英文鍵帽，原廠明示無注音符號",
      "75%無數字鍵區且只能有線連接，不適合大量數字輸入或多裝置切換",
      "熱插拔及額定USB電壓電流未明示，不應自行購買相似磁軸換裝"
    ],
    "bestFor": "以FPS遊戲為主、接受英文75%配列，且希望有台灣Sony售後的玩家。",
    "recommendation": "電競推薦：可調觸發與8000Hz是主要價值；先確認英文鍵帽和75%配列能配合日常工作。現價仍高於可驗證的NT$6,372歷史點，非急用可等促銷；不以規格保證所有遊戲表現提升。",
    "tags": [
      "台灣公司貨",
      "電競推薦",
      "霍爾磁軸",
      "75%配列",
      "英文鍵帽"
    ],
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 6490,
      "converted": 6490,
      "basis": "retailer_current",
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "note": "2026-12-24 Sony 台灣 KBD-G900/B 黑色英文鍵帽 限時優惠價$6,490。未計入贈品與註冊回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "USB有線周邊，不涉及到府施工；原頁未列安裝服務，先確認Windows相容性與USB連接。"
    },
    "image": "https://sony.scene7.com/is/image/sonyglobalsolutions/GG25_KBD-G900_Primary_image?$primaryshotPreset$&fmt=png-alpha",
    "buyUrl": "https://store.sony.com.tw/product/KBD-G900/B",
    "buyLabel": "Sony 台灣官方商店（黑色）",
    "specs": [
      "類型：霍爾磁軸有線電競鍵盤",
      "配列：75%緊湊配列，無獨立數字鍵區",
      "鍵帽語言／材質：英文，無注音符號；雙色注塑PBT",
      "軸體：磁性霍爾效應開關；觸發與快速觸發0.1–3.4mm可調",
      "熱插拔：官方未標示，不推定相似磁軸可互換",
      "連線：USB有線；USB-A對USB-C線",
      "回報率：最高8000Hz",
      "供電／續航：USB有線供電；額定電壓／電流未標示，無無線續航資料",
      "系統／軟體：Windows 10或以上；INZONE Hub安裝程式或網頁設定",
      "尺寸：高 37.5 x 寬 318.8 x 深 132.3 mm",
      "重量：不含連接線 約 810 g",
      "隨附配件：USB-A對USB-C線、文件"
    ],
    "voltage": "USB有線供電；官方未明列額定電壓／電流，不以接頭外型推定供電規格，不可直接接市電。",
    "warranty": "Sony Store台灣官方12個月保固；依原廠登錄規則可延長12個月，須保存購買證明並依活動條件登錄。",
    "releaseDate": "2025-09-17",
    "historicalLow": {
      "status": "found",
      "amount": 6372,
      "currency": "TWD",
      "converted": 6372,
      "sourceUrl": "https://biggo.com.tw/s/kbd-g900",
      "sourceTitle": "BigGo KBD-G900 比價／PChome一年價格歷史",
      "evidenceSnippet": "2026-08-31在BigGo KBD-G900結果，選PChome『SONY 索尼 INZONE KBD-H75 電競鍵盤 (KBD-G900)』價格歷史並切換最近1年：最高8990、最低6372、現在6990；明列2026-05-25 16:00及6月1、2、3、8、16日6372。連結DCAHZN-A900J97J0原頁為同款新品鍵盤，不是配件或Fnatic彩色版。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-08-31",
      "note": "可重現的一年PChome公開標價追蹤低點為NT$6,372，2026-08-31查核當時現價NT$6,990約高9.7%；可等接近此區間再入手，但不保證未來降價。未計會員點數、信用卡或員工折扣；PChome頁的贈品不另計價格，未宣稱涵蓋所有通路或全部歷史。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"KBD-G900\" site:reddit.com problem",
          "queryUrl": "https://www.google.com/search?q=%22KBD-G900%22+site%3Areddit.com+problem",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "\"KBD-G900\" site:mobile01.com 問題",
          "queryUrl": "https://www.google.com/search?q=%22KBD-G900%22+site%3Amobile01.com+%E5%95%8F%E9%A1%8C",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "keyboard-logitech-alto-k98m",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "K98M",
    "variantFamily": "ALTO KEYS K98M",
    "name": "ALTO KEYS K98M 大理石線性軸注音無線機械鍵盤（石墨黑）",
    "type": "mechanical",
    "rank": 2,
    "score": 86,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2690,
      "converted": 2690,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同K98M／SKU 920-013578（石墨黑）主商品區公開NT$2,690與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/Low_Resolution_JPG-ALTOKEYSK98MGraphite3QTRLCHT.jpg?v=1761497810",
    "buyUrl": "https://store.logitech.tw/products/k98m?variant=43052241354775",
    "buyLabel": "羅技台灣旗艦店（920-013578）",
    "specs": [
      "類型：機械式無線鍵盤",
      "配列：98鍵，保留數字鍵區",
      "鍵帽語言／材質：原生中文注音；PBT鍵帽",
      "軸體：Marble大理石線性機械軸；Gasket雲感緩震結構",
      "熱插拔：支援機械軸體更換；先核對替換軸相容性",
      "連線：Bluetooth及Logi Bolt USB接收器；最多3裝置切換，USB-C用於充電",
      "回報率：未標示",
      "供電／續航：USB-C充電；關閉背光最長12個月，依使用情況而異；額定電壓／電流未標示",
      "系統／軟體：Logi Options+自訂功能支援Windows／macOS；3個可自訂Action Keys",
      "尺寸：高 147 x 寬 401 x 深 39.6 mm",
      "重量：1100 g",
      "隨附配件：Logi Bolt USB接收器、USB-C線及文件"
    ],
    "description": "辦公桌不寬又常輸入數字，石墨黑 98 鍵配置保留數字區與注音鍵帽。大理石線性軸搭配墊片緩衝，能在三台裝置間無線切換。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/alto-keys-k98m", "https://store.logitech.tw/products/k98m?variant=43052241354775"],
    "pros": [
      "原生注音PBT鍵帽與98鍵數字區",
      "Bluetooth／Logi Bolt與3裝置切換，提供3個自訂Action Keys",
      "Marble線性軸、Gasket結構，支援更換軸體"
    ],
    "cons": [
      "1100g較適合固定桌面使用",
      "開背光會影響續航，12個月是關閉背光條件",
      "USB-C為充電用途，不適合公司禁止無線連線且要求有線鍵盤的環境"
    ],
    "bestFor": "需要注音、數字區及跨裝置辦公，想體驗線性機械軸又不想自行組裝的人。",
    "recommendation": "辦公推薦：先確認98鍵緊湊數字區與線性手感；若每天開背光，應預留充電時間。現價2690元可作預算基準，但查到的父商品低點不能證明此台灣石墨黑SKU史低；重度競技玩家另看有明確回報率與有線功能的款式。",
    "releaseDate": "2025-09-09",
    "historicalLow": {
      "status": "found",
      "amount": 2490,
      "currency": "TWD",
      "converted": 2490,
      "sourceUrl": "https://store.logitech.tw/products/k98m?variant=43052241354775",
      "sourceTitle": "羅技台灣網路旗艦店｜ALTO KEYS K98M 大理石線性軸石墨黑中文鍵盤（920-013578）",
      "evidenceSnippet": "2026-11-02 及 11-03 的旗艦店原頁記錄均顯示 ALTO KEYS K98M 大理石線性軸石墨黑中文鍵盤（920-013578）單件由 NT$2,690 降至 NT$2,490，可加入購物車。",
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
          "query": "\"K98M\" site:reddit.com problem",
          "queryUrl": "https://www.google.com/search?q=%22K98M%22+site%3Areddit.com+problem",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "\"K98M\" site:mobile01.com 問題",
          "queryUrl": "https://www.google.com/search?q=%22K98M%22+site%3Amobile01.com+%E5%95%8F%E9%A1%8C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "voltage": "USB-C充電；官方未明示額定電壓／電流，不可直接接市電。",
    "warranty": "台灣官方1年有限硬體保固；保留購買憑證，改裝軸帽前先核對保固條件。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "原生注音",
      "機械軸",
      "多裝置切換"
    ],
    "installation": {
      "status": "not_stated",
      "note": "桌面完整鍵盤不需施工；依所選台灣ALTO K98M成品配置使用，USB接收器及電池等配件以此SKU出貨清單為準。"
    }
  },
  {
    "id": "keyboard-logitech-k120",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "K120",
    "variantFamily": "K120",
    "name": "K120 USB全尺寸薄膜鍵盤（中文注音）",
    "type": "membrane",
    "rank": 3,
    "score": 77,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 329,
      "converted": 329,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "光華商場網路商城 46984，黑色中文注音鍵盤單件 NT$329。頁面標示運費 NT$100，單筆滿 NT$1,000 免運，實付依配送地區為準。"
    },
    "installation": {
      "status": "not_stated",
      "note": "USB有線鍵盤不需到府施工；確認電腦有可用USB埠及作業系統基本鍵盤相容性。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/k120-675611.jpg?v=1729179335&width=1220",
    "buyUrl": "https://www.gh3c.com.tw/index.php?app=goods&id=46984",
    "buyLabel": "光華商場網路商城（920-002584）",
    "specs": [
      "類型：薄膜式有線鍵盤",
      "配列：全尺寸，含獨立數字鍵區",
      "鍵帽語言／材質：中文注音，台灣SKU920-002584；鍵帽材質未標示",
      "軸體：薄膜式按鍵，深凹鍵面；不是獨立機械軸",
      "熱插拔：未標示，不作可換軸鍵盤推薦",
      "連線：USB有線，即插即用；線長150cm",
      "回報率：未標示，不作高回報率電競推薦",
      "供電／續航：USB供電，額定電壓／電流未標示；無無線電池續航",
      "系統／軟體：USB基本鍵盤；台灣販售頁未完整列作業系統版本或客製軟體",
      "尺寸：高 155 x 寬 450 x 深 23.5 mm",
      "重量：550 g",
      "隨附配件：含固定USB線鍵盤；其他文件／配件未標示"
    ],
    "description": "固定座位每天要打中文、填報表，這把全尺寸注音薄膜鍵盤有獨立數字區和深凹鍵面。1.5 公尺 USB 線插上就能用，省去配對與更換電池的步驟。",
    "descriptionSources": [
      "https://store.logitech.tw/products/k120"
    ],
    "pros": [
      "公開售價低、原生中文注音與完整數字鍵區",
      "USB即插即用，無需更換電池或配對接收器",
      "台灣料號 920-002584 可核對中文注音配置與 550 g 重量。"
    ],
    "cons": [
      "全尺寸約450mm寬，桌面空間與滑鼠位置要預留",
      "回報率與多鍵防衝突未提供可驗證電競規格",
      "鍵帽材料與額定USB供電未標示；防潑水不能當作整機可水洗"
    ],
    "bestFor": "預算有限、需要中文注音和數字區的文書電腦、公共工作站或備用鍵盤。",
    "recommendation": "固定座位常輸入數字，可考慮這款全尺寸注音鍵盤。先留出約 450 mm 寬的桌面空間，單件網購記得加計運費。",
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
      "note": "已查台灣920-002584與海外價格歷史；Pangoly/BuyWisely/PriceHistory所列為不同SKU或缺乏台灣版本映射，Logitechclub HK69只是售罄現價。未找到同台灣SKU可驗證且有日期的可信新品史低，349元不推定為史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"K120\" problem Logitech",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22K120%22%20problem%20Logitech"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"K120\" 問題 羅技",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22K120%22%20%E5%95%8F%E9%A1%8C%20%E7%BE%85%E6%8A%80"
        }
      ]
    },
    "voltage": "USB有線供電，額定電壓／電流未標示；不要直接接市電，不因USB外型自行假定功率。",
    "warranty": "光華商場店家標示原廠公司貨、一年保固。請保留發票，進液或人為損壞適用原廠除外條款。",
    "tags": [
      "台灣公司貨",
      "入門推薦",
      "中文注音",
      "全尺寸",
      "有線免電池"
    ]
  },
  {
    "id": "keyboard-logitech-k250",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "920-013497",
    "variantFamily": "K250 (2025 Bluetooth)",
    "name": "K250 藍牙薄膜鍵盤（中文注音，2025款）",
    "type": "membrane",
    "rank": 4,
    "score": 81,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 799,
      "converted": 799,
      "basis": "retailer_current",
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 920-013497 單件 NT$799，未扣個人優惠、點數與信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "藍牙周邊不需施工；主機必須具備Bluetooth Low Energy，沒有附USB接收器，舊藍牙硬體先確認相容性。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/K250.jpg?v=1761497811",
    "buyUrl": "https://store.logitech.tw/products/k250",
    "buyLabel": "羅技台灣旗艦店（920-013497）",
    "specs": [
      "類型：薄膜式藍牙鍵盤",
      "配列：精簡配列含數字鍵區；7度傾斜腳架",
      "鍵帽語言／材質：中文注音QWERTY，SKU920-013497；鍵帽材質未標示",
      "軸體：薄膜式按鍵；官方NCC型號YR0107與台灣通路機構資料對應",
      "熱插拔：未標示，不作可換軸推薦",
      "連線：Bluetooth Low Energy；無USB接收器，標示最遠10m依環境",
      "回報率：未標示",
      "供電／續航：2顆AAA鹼性電池；最長12個月，依使用情況",
      "系統／軟體：Windows 10/11、macOS 12、ChromeOS、Linux、iPadOS/iOS 15、Android 12或以上；未列可自訂軟體",
      "尺寸：高 136.9 x 寬 369.9 x 深 22.8 mm",
      "重量：含電池 380 g",
      "隨附配件：鍵盤、預裝2顆AAA電池、使用者文件；包裝印有快速入門指南"
    ],
    "description": "小書桌需要數字鍵區又想空出 USB 孔，這把精簡注音薄膜鍵盤能直接用藍牙連線，盒內沒有接收器。撐起腳架後，鍵面可傾斜 7 度。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/k250.920-013497", "https://store.logitech.tw/products/k250"],
    "pros": [
      "台灣原生中文注音，精簡機身仍有數字區",
      "純藍牙不占USB埠，電池與使用者文件隨附",
      "官方提供本體尺寸、含電池380g與1年有限保固"
    ],
    "cons": [
      "主機必須支援Bluetooth Low Energy，不能用舊USB接收器直接配對",
      "沒有多裝置Easy-Switch或客製軟體的明確規格",
      "最長12月為条件式續航，防潑水只限有限測試、不應浸泡"
    ],
    "bestFor": "需要數字區、想省USB埠與桌面空間，且主機已有相容藍牙的基本文書使用者。",
    "recommendation": "入門無線選擇：先確認主機支援BLE，再以中文配列與369.9mm寬度評估；若非急用，可參考已驗證759元歷史點等促銷。無需為純文書追求未標示的電競回報率。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 759,
      "currency": "TWD",
      "converted": 759,
      "sourceUrl": "https://biggo.com.tw/s/Logitech%20K250",
      "sourceTitle": "BigGo K250／東森購物近期一年價格歷史",
      "evidenceSnippet": "2026-08-31 Chrome人工開東森K250石墨黑藍牙款價格歷史：最近一年最低759、最高799，2026-05-27 19:19及2026-08-28 22:19為759；連至東森7935840原頁是台灣藍牙新品、不附接收器。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-08-31",
      "note": "可驗證台灣同款價格歷史低點NT$759，現價799約高5.3%；不是全網或全歷史最低保證。東森原頁未列SKU，以台灣石墨黑藍牙無接收器款對應官方唯一中文920-013497；不套舊USB K250或日本版，不計點數/銀行回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"920-013497\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22920-013497%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"920-013497\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22920-013497%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "voltage": "2顆AAA鹼性電池供電；非市電設備、非充電式USB鍵盤，依電池極性裝入。",
    "warranty": "Logitech台灣官方規格列1年有限硬體保固；保存台灣旗艦店購買憑證，進液或人為損壞依保固條件。",
    "tags": [
      "台灣公司貨",
      "入門推薦",
      "中文注音",
      "藍牙",
      "數字鍵區"
    ]
  },
  {
    "id": "keyboard-logitech-k380s",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "K380S",
    "name": "Pebble K380S 跨平台剪刀腳鍵盤（石墨灰中文注音）",
    "variantFamily": "Pebble K380S",
    "type": "scissor",
    "rank": 5,
    "score": 84,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 990,
      "converted": 990,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同K380S／SKU 920-011745（石墨灰）主商品區公開NT$990與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "installation": {
      "status": "not_stated",
      "note": "無施工；主機需支援Bluetooth Low Energy，Bolt接收器相容但未隨附，使用接收器需另購並確認主機支援。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/pebble-k380s-841620.jpg?v=1761497815",
    "buyUrl": "https://store.logitech.tw/products/k380s",
    "buyLabel": "羅技台灣旗艦店（920-011745）",
    "specs": [
      "類型：剪刀腳薄型藍牙鍵盤",
      "配列：精簡圓角鍵帽配列，無獨立數字鍵區",
      "鍵帽語言／材質：中文注音QWERTY、920-011745石墨灰；鍵帽材質未標示",
      "軸體：剪刀腳；官方Y-R0091列行程1.5±0.3mm、操作力60±10gf",
      "熱插拔：未標示，不作可換軸推薦",
      "連線：Bluetooth Low Energy、3裝置Easy-Switch；相容Logi Bolt但接收器未附",
      "回報率：未標示",
      "供電／續航：2顆AAA鹼性電池；最長36個月，依使用條件",
      "系統／軟體：Windows 10/11、macOS 11、iPadOS/iOS 14、Android 9或以上；ChromeOS/Linux基本功能；Options+自訂需Windows/macOS",
      "尺寸：高 124 x 寬 279 x 深 16 mm",
      "重量：含電池 415 g",
      "隨附配件：鍵盤、預裝2顆AAA鹼性電池、使用者文件、IID；不含Bolt接收器"
    ],
    "description": "通勤帶著平板寫筆記，這把石墨灰注音鍵盤省去獨立數字區，圓形鍵帽下採剪刀腳結構。最多可配對三台藍牙裝置，換到筆電也能接著打字。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/pebble-keys-2.920-011745", "https://store.logitech.tw/products/k380s"],
    "pros": [
      "279mm窄幅適合小桌面與攜帶，原生中文注音",
      "三裝置Easy-Switch，電池隨附且官方標示最長36個月",
      "可選用Bolt接收器擴充，Windows/macOS支援Options+"
    ],
    "cons": [
      "沒有獨立數字區，圓形鍵帽與快捷鍵位置需要適應",
      "Bolt接收器需另購，BLE及作業系統相容性要先確認",
      "配對操作及個別按鍵失效討論需留意，但截至查核日沒有同問題跨兩站達門檻證據"
    ],
    "bestFor": "經常在筆電與平板切換、桌面空間有限，偏好中文注音與薄型鍵程的文書使用者。",
    "recommendation": "便攜辦公推薦：先試圓鍵帽間距並確認主機藍牙，重視數字輸入可改看含數字區的K580；目前990元已與本次可驗證歷史點一致，無需把未知更低價當購買前提。",
    "releaseDate": "2023-09",
    "historicalLow": {
      "status": "found",
      "amount": 899,
      "currency": "TWD",
      "converted": 899,
      "sourceUrl": "https://store.logitech.tw/products/k380s",
      "sourceTitle": "Logitech K380S 同型號原通路商品頁",
      "evidenceSnippet": "2026-11-02 人工核對同型號新品公開價 899 TWD，低於既有史低 990。首頁 / Logitech Pebble K380S 跨平台藍牙鍵盤 920-011745 Logitech Pebble K380S 跨平台藍牙鍵盤 $1,090 $899 / Sale 顏色: 石墨灰 石墨灰 珍珠白 玫瑰粉 數量 加入購物車 ",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-02",
      "note": "同型號可信新品公開價；排除個人券、點數、信用卡回饋、二手、福利、展示、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"K380S\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22K380S%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"K380S\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22K380S%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "voltage": "2顆AAA鹼性電池供電；非市電、非USB充電式。",
    "warranty": "Logitech台灣官方920-011745列1年有限硬體保固；保存台灣購買憑證。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "中文注音",
      "三裝置",
      "剪刀腳",
      "便攜"
    ]
  },
  {
    "id": "keyboard-logitech-k580",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "K580",
    "name": "K580 超薄跨平台剪刀腳鍵盤（石墨灰中文）",
    "variantFamily": "K580",
    "type": "scissor",
    "rank": 6,
    "score": 79,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1290,
      "converted": 1290,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同K580／SKU 920-009212（黑）主商品區公開NT$1,290與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "installation": {
      "status": "not_stated",
      "note": "無施工；使用隨附Unifying接收器需主機USB-A埠，或具備Bluetooth Low Energy。只保存兩台裝置配對，不把同通道當兩個獨立槽。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/k580-874993.jpg?v=1761497820",
    "buyUrl": "https://store.logitech.tw/products/k580",
    "buyLabel": "羅技台灣旗艦店（920-009212）",
    "specs": [
      "類型：薄型剪刀腳無線鍵盤",
      "配列：精簡含數字鍵區與手機置放槽，2台裝置切換",
      "鍵帽語言／材質：台灣中文920-009212；鍵帽材質未標示",
      "軸體：剪刀腳；官方同名支援表列主鍵區1.8mm行程",
      "熱插拔：未標示，不作可換軸推薦",
      "連線：Bluetooth Low Energy或2.4GHz Unifying接收器，Easy-Switch兩裝置",
      "回報率：台灣920-009212版本未確認",
      "供電／續航：2顆AAA電池；台灣版最長24個月，依使用條件",
      "系統／軟體：Windows、macOS、iOS、Android；快捷鍵與輸入法依系統，非G HUB電競鍵盤",
      "尺寸：高 143.9 x 寬 373.5 x 深 21.3 mm",
      "重量：含電池 558 g",
      "隨附配件：鍵盤、預裝2顆AAA電池、Unifying USB接收器"
    ],
    "description": "在電腦寫文件時，可把手機放在鍵盤上方的凹槽，切換過去回訊息。石墨灰中文剪刀腳鍵盤保留數字區，支援藍牙和 Unifying 接收器。",
    "descriptionSources": ["https://store.logitech.tw/products/k580"],
    "pros": [
      "有獨立數字區，373.5mm寬比傳統全尺寸配置更緊湊",
      "Unifying接收器隨附，也能藍牙連手機或平板",
      "台灣中文版本與本地購買通路"
    ],
    "cons": [
      "只有兩個配對槽，不適合固定切三台以上裝置",
      "方向鍵與功能鍵配置需要適應，不是高速電競配置",
      "有單站連打、按鍵與配對個案；未達同問題跨兩站六人門檻，仍應留意保固與試用"
    ],
    "bestFor": "需要數字區、桌面不寬，平常在電腦與手機之間切換的文書工作者。",
    "recommendation": "平價數字區辦公選項：先確認兩裝置已足夠並試按方向鍵；購前對照本卡現價與已驗證歷史低點，重度遊戲或三裝置需求可改看其他款。",
    "releaseDate": "2019-08-14",
    "historicalLow": {
      "status": "found",
      "amount": 1090,
      "currency": "TWD",
      "converted": 1090,
      "sourceUrl": "https://biggo.com.tw/s/Logitech%20K580",
      "sourceTitle": "BigGo K580／momo石墨灰13143970價格歷史",
      "evidenceSnippet": "2026-08-31 Chrome人工開momo石墨灰13143970歷史，2026-05-04 00:45與06-01 03:02均1090；原通路為台灣兩裝置K580石墨灰新品、1年保固。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-08-31",
      "note": "目前可驗證區間低點1090元，非保證全網或全歷史最低。momo未直接列920-009212，以台灣石墨灰兩裝置版本對應；不套海外ChromeOS版、兩色父商品或未驗證Coupang折扣。"
    },
    "voltage": "2顆AAA電池供電；非市電，USB接收器不是充電線。",
    "warranty": "Logitech台灣可信新品通路列1年有限硬體保固；保存台灣購買憑證。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "數字鍵區",
      "剪刀腳",
      "兩裝置"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"K580\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22K580%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"K580\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22K580%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-logitech-pop-icon-keys",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "POP ICON KEYS",
    "name": "POP ICON KEYS 剪刀腳鍵盤（潮玩黑中文注音）",
    "variantFamily": "POP ICON KEYS",
    "type": "scissor",
    "rank": 7,
    "score": 85,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1290,
      "converted": 1290,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同POP ICON KEYS／SKU 920-013091（潮玩黑）主商品區公開NT$1,290與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "installation": {
      "status": "not_stated",
      "note": "無施工；需主機Bluetooth Low Energy，或另購相容Bolt接收器。自訂Action Keys需Windows/macOS安裝Options+；公司設備先確認軟體權限。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/POPIconKeysGraphiteGreenFOBCHT.jpg?v=1761497811",
    "buyUrl": "https://store.logitech.tw/products/popiconkeys?variant=41804618334231",
    "buyLabel": "羅技台灣旗艦店（920-013091）",
    "specs": [
      "類型：精簡剪刀腳藍牙鍵盤",
      "配列：無數字區、完整方向鍵與右側4顆Action Keys",
      "鍵帽語言／材質：原生中文注音920-013091潮玩黑；鍵帽材質未標示",
      "軸體：剪刀腳；官方Y-R0101列行程1.8±0.3mm、操作力60±10gf",
      "熱插拔：未標示，不作可換軸推薦",
      "連線：Bluetooth Low Energy、Easy-Switch最多3裝置；相容Bolt但接收器未附",
      "回報率：未標示",
      "供電／續航：2顆AAA電池；最長36個月，依使用條件",
      "系統／軟體：Windows、macOS、iPadOS/iOS、Android；Options+自訂動作鍵限Windows/macOS",
      "尺寸：高 136.96 x 寬 324.51 x 深 22 mm",
      "重量：含電池 530 g",
      "隨附配件：鍵盤、預裝2顆AAA電池、使用者文件、貼紙；不含Bolt接收器"
    ],
    "description": "常在三台裝置間切換打字，潮玩黑注音鍵盤可透過藍牙換機。剪刀腳配列省去數字區，保留完整方向鍵，右側還有四顆可設定的快捷鍵。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/pop-icon-keys", "https://store.logitech.tw/products/popiconkeys?variant=41804618334231"],
    "pros": [
      "原生中文注音，三裝置切換與完整方向鍵",
      "四顆Action Keys可為常用工作流程配置快捷操作",
      "2AAA隨附，最長36個月續航"
    ],
    "cons": [
      "無數字區，530g含電池不算最輕的隨身鍵盤",
      "自訂功能需Options+；iPad或禁止安裝軟體的公司設備有限制",
      "Bolt接收器另購；個別連線及連打回報未達跨站同問題門檻"
    ],
    "bestFor": "偏好薄型鍵程、原生注音與桌面配色，會在Windows/macOS設定快捷鍵的文書工作者。",
    "recommendation": "快捷鍵辦公推薦：先確定公司允許Options+；若僅連iPad，不應為不能使用的自訂功能加價。原選定潮玩黑目前缺貨，歷史低點不代表現在可購；未將英文海外版價格套用。",
    "releaseDate": "2024-12-06",
    "historicalLow": {
      "status": "found",
      "amount": 1290,
      "currency": "TWD",
      "converted": 1290,
      "sourceUrl": "https://biggo.com.tw/s/POP%20ICON%20KEYS",
      "sourceTitle": "BigGo POP ICON KEYS／博客來潮玩黑價格歷史",
      "evidenceSnippet": "2026-08-31 Chrome人工開博客來N001843563潮玩黑歷史：2026-06-30 15:25為1290、06-02為1990；原頁明示繁體中文、潮玩黑、1年保固及新品庫存。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-08-31",
      "note": "可驗證90天區間低點1290，非保證全歷史最低。博客來未直接列091，以官方台灣潮玩黑繁中對應；英文US版Coupang882元、QWERTZ版與點數回饋排除，不折抵贈品。"
    },
    "voltage": "2顆AAA電池供電；不可充電，不接市電。",
    "warranty": "Logitech台灣官方列1年有限硬體保固；保存台灣購買憑證。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "中文注音",
      "三裝置",
      "剪刀腳",
      "快捷鍵"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"POP ICON KEYS\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22POP%20ICON%20KEYS%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"POP ICON KEYS\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22POP%20ICON%20KEYS%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-razer-huntsman-v3-pro-tkl",
    "category": "keyboard",
    "brand": "Razer",
    "model": "RZ03-04981500-R3T1",
    "variantFamily": "Huntsman V3 Pro Tenkeyless",
    "name": "Huntsman V3 Pro Tenkeyless 第二代類比光軸鍵盤（中文黑色，非8K）",
    "type": "optical",
    "rank": 8,
    "score": 86,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 4840,
      "converted": 4840,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome RZ03-04981500-R3T1 品號公開折扣價 NT$4,840。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "USB有線鍵盤無到府施工；桌面須另留磁吸護腕墊深度，連接主機USB並確認軟體安裝權限。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DCBF02A900GQNOQ/000001_1762272212.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBF02-A900GQNOQ",
    "buyLabel": "PChome 24h 台灣新品",
    "specs": [
      "類型：第二代類比光軸有線電競鍵盤",
      "配列：TKL 80%，無數字鍵區；旋鈕與獨立媒體控制",
      "鍵帽語言／材質：中文黑色版本；雙射出PBT，注音細節未另確認",
      "軸體：Razer Analog Optical Gen-2；0.1–4.0mm可調觸發、雙階觸發與Rapid Trigger",
      "熱插拔：官方未標示，不推定一般MX或磁軸相容",
      "連線：可拆USB-C有線，附USB-A對USB-C線；無無線模式",
      "回報率：1000Hz；本款不是後續8K版",
      "供電／續航：USB有線供電，額定電壓／電流未標示；不適用電池續航",
      "系統／軟體：Razer Synapse 4進階設定；可用鍵盤快捷鍵調觸發，官方此規格表未列完整OS版本",
      "尺寸：不含護腕墊 長 363 x 寬 139 x 高 39 mm；含護腕墊 長 363 x 寬 224 x 高 39 mm",
      "重量：不含護腕墊 719.5 g；含護腕墊 933 g",
      "隨附配件：磁吸式硬質人造皮革護腕墊、USB-A對USB-C線"
    ],
    "description": "遊戲裡想用輕按與深按執行不同動作，可設定第二代類比光軸的雙階觸發。黑色中文 TKL 有線款配備旋鈕與媒體鍵，回報率為 1000 Hz。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DCBF02-A900GQNOQ",
      "https://mysupport.razer.com/app/answers/detail/a_id/13672"
    ],
    "pros": [
      "第二代類比光軸可調0.1–4.0mm觸發並支援快速觸發",
      "中文TKL搭配PBT鍵帽、旋鈕及磁吸護腕墊",
      "台灣可信新品通路，鍵盤快捷鍵可直接調整觸發"
    ],
    "cons": [
      "1000Hz而非8K，購買時須避免與同系列新版本混淆",
      "只有USB有線、無數字鍵區；含護腕墊深度增加至224mm",
      "已見Reddit同家族Synapse4切換profile斷線個案，未達六人跨站門檻；進階功能需軟體環境配合"
    ],
    "bestFor": "想在中文TKL上試類比光軸和快速觸發，能接受有線與軟體設定的遊戲玩家。",
    "recommendation": "電競推薦：若偏好光學偵測及可調觸發，這款比追逐8K新品更容易控制預算；現價與史低請對照同版本的證據列，未能還原活動條件的更低追蹤候選不採，不宣稱現價就是全網史低。",
    "tags": [
      "台灣公司貨",
      "電競推薦",
      "類比光軸",
      "中文鍵帽",
      "TKL配列"
    ],
    "voltage": "USB有線供電；官方未在規格表明列額定電壓／電流，不以USB-C外型推定供電能力或直接接市電。",
    "warranty": "Razer官方鍵盤有限保固2年；台灣PChome新品請保存發票並循購買通路／代理售後，耗損與人為拆改依原廠條款。",
    "releaseDate": "2023-10",
    "historicalLow": {
      "status": "found",
      "amount": 4590,
      "currency": "TWD",
      "converted": 4590,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBF02-A900GQNOQ",
      "sourceTitle": "Razer RZ03-04981500-R3T1 原商品頁",
      "evidenceSnippet": "2026-12-07 原商品主標題：Huntsman V3 Pro TKL 獵魂光蛛 V3 Pro TKL 機械式鍵盤(光學軸/中文)；PChome DCBF02-A900GQNOQ 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 9；採公開價 NT$4,590。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-07",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"RZ03-04981500-R3T1\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ03-04981500-R3T1%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"RZ03-04981500-R3T1\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ03-04981500-R3T1%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-keychron-v6-max",
    "category": "keyboard",
    "brand": "Keychron",
    "model": "KBKCV6MR1",
    "variantFamily": "V6 Max",
    "name": "V6 Max QMK/VIA 全尺寸三模機械鍵盤（復古注音木星紅軸）",
    "type": "mechanical",
    "rank": 9,
    "score": 84,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2990,
      "converted": 2990,
      "basis": "retailer_current",
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 Keychron 台灣官網已選定 KBKCV6MR1，本版本售罄，僅能登記到貨通知。 保留先前參考價 TWD 2,990，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面USB/無線鍵盤無到府施工；全尺寸需約448mm桌寬，設定QMK/VIA及換軸前先確認版本與原廠保固。"
    },
    "image": "https://www.keychron.com.tw/cdn/shop/files/V6MR1.jpg?v=1748841113&width=1214",
    "buyUrl": "https://www.keychron.com.tw/products/keychron-v6-max-qmk-via-wireless-custom-mechanical-keyboard?variant=46398770544899",
    "buyLabel": "Keychron 官方（所選版本售完）",
    "specs": [
      "類型：Gasket全尺寸三模機械鍵盤，完整成品非裸套",
      "配列：100%全尺寸，含數字區與旋鈕",
      "鍵帽語言／材質：中文注音，復古色；OSA雙色PBT不透光，附Mac／Windows替換鍵帽",
      "軸體：Gateron Jupiter木星紅軸，3pin預潤機械軸；非靜音紅／茶／香蕉軸",
      "熱插拔：支援多數3pin／5pin MX機械軸，PCB旋入式衛星軸",
      "連線：USB-C有線、2.4GHz接收器、Bluetooth 5.1；藍牙可切3裝置",
      "回報率：有線／2.4GHz 1000Hz；藍牙90Hz",
      "供電／續航：4000mAh鋰聚合物電池；官方關燈最高225小時、最低RGB亮度100小時，充電約5小時；額定USB電壓電流未標示",
      "系統／軟體：Windows／macOS／Linux；QMK／VIA設定，Mac／Windows實體切換",
      "尺寸：機殼（不含鍵帽）長 447.9 x 寬 149 x 高 32.5 mm；前高 23.6 mm",
      "重量：完全組裝版 1110 ± 10 g",
      "隨附配件：USB-A與USB-C接收器、Type-C線及A對C轉接器、Mac／Windows替換鍵帽"
    ],
    "description": "整理試算表時可用獨立數字區輸入金額，再用旋鈕調音量。這把復古注音全尺寸鍵盤採木星紅軸，支援三模連線和熱插拔，可用 QMK／VIA 改鍵。",
    "descriptionSources": ["https://www.keychron.com.tw/products/keychron-v6-max-qmk-via-wireless-custom-mechanical-keyboard?variant=46398770544899"],
    "pros": [
      "原生注音全尺寸含數字鍵區，工作與遊戲均有實用性",
      "2.4GHz／有線1000Hz，另有三裝置藍牙",
      "QMK/VIA、MX熱插拔與雙色PBT，附兩種接收器"
    ],
    "cons": [
      "全尺寸長約448mm、約1.11公斤，狹小桌面或攜帶負擔較大",
      "鍵帽不透光，且官方未提供含鍵帽整機最高點，不應用32.5mm估鍵盤托空間",
      "Reddit同家族已見中段鍵接點／連打個案，但軸體多不同或未明、未達跨兩原站門檻；拆改可能影響保固"
    ],
    "bestFor": "需要注音與獨立數字區，想兼顧日常文書、遊戲及基本換軸客製的桌機使用者。",
    "recommendation": "辦公／電競均衡推薦：2990元提供完整中文鍵帽與三模，是希望保留數字區的中階選擇。優先在到貨鑑賞期間測試所有按鍵與三種連線；未找到本台灣復古木星紅版可驗證史低，不借用V5或靜音紅促銷。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "電競推薦",
      "注音鍵帽",
      "全尺寸",
      "三模",
      "熱插拔"
    ],
    "voltage": "USB-C充電／有線供電及4000mAh電池；官方未明列額定USB電壓電流，不把接頭外型當功率保證，不可直接接市電。",
    "warranty": "Keychron Taiwan一年／12個月有限保固；V系列製造瑕疵通常更換故障零件而非整把，未經授權拆改依官方條款可能不保，保存台灣購買證明。",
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
      "note": "未找到台灣KBKCV6MR1復古注音木星紅成品可驗證歷史低價。已查PriceHistory黑色美版Jupiter Red、PriceRoo澳洲混軸、BigGo及原價屋V5/V6促銷；美版語言不同，静音紅/茶/香蕉軸也不同，未跨版本套最低；現價2990不推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"KBKCV6MR1\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22KBKCV6MR1%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"KBKCV6MR1\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22KBKCV6MR1%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-hyperx-alloy-rise-75",
    "category": "keyboard",
    "brand": "HyperX",
    "model": "7G7A4AA#ABA",
    "name": "Alloy Rise 75 有線機械鍵盤（英文 HyperX紅軸）",
    "variantFamily": "Alloy Rise 75",
    "type": "mechanical",
    "rank": 10,
    "score": 82,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2790,
      "converted": 2790,
      "basis": "retailer_current",
      "confidence": "2026-08-31 根代理Chrome重開Q哥網址核對預設英文7G7A4AA#ABA完整成品2790元；中文切換不能由URL還原，因此只收此英文版本。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面USB有線鍵盤無施工；機身高度48.9mm，請依腕部姿勢自行評估腕托，勿用不明訂製線取代隨附線。"
    },
    "image": "https://shoplineimg.com/55c37526e37ec6fc5d000002/6672731bd47f6dae77ea0094/800x.webp?source_format=jpg",
    "buyUrl": "https://www.qek888.com/products/hpx018",
    "buyLabel": "Q哥 3C 官方商城",
    "specs": [
      "類型：75% Gasket機械式電競键盤，完整成品非裸套",
      "配列：75%英文配列，保留方向鍵與功能列，附音量旋鈕；無數字區",
      "鍵帽語言／材質：英文US、HyperX PBT鍵帽；非原生中文注音版",
      "軸體：預潤HyperX紅軸線性機械軸，觸發1.8mm、總行程4mm、操作力40g",
      "熱插拔：支援機械軸熱插拔；可更換上蓋、徽章及旋鈕，額外客製配件需另購",
      "連線：可拆USB-C對USB-A有線；本款不是Alloy Rise 75 Wireless",
      "回報率：有線最高8000Hz；實際效果受主機與遊戲設定影響",
      "供電／續航：USB供電，無無線電池續航；官方未列額定USB電壓電流",
      "系統／軟體：NGENUITY、10組內建設定檔；官方列PC、PS5／PS4、Xbox Series X|S／One；完整OS版本未標示",
      "尺寸：寬 330.8 x 深 142.2 x 高 48.9 mm",
      "重量：含線 943 g",
      "隨附配件：1.8m USB-C對USB-A編織線、拔鍵／拔軸器、快速入門指南"
    ],
    "description": "偏好線性手感又想日後換軸，這把美式英文 75% 有線鍵盤預裝 HyperX 紅軸，支援熱插拔。保留功能列與音量旋鈕，回報率最高 8000 Hz。",
    "descriptionSources": ["https://hyperx.com/products/hyperx-alloy-rise-75-mechanical-gaming-keyboard", "https://www.qek888.com/products/hpx018"],
    "pros": [
      "8000Hz有線、Gasket與预潤紅軸，保留方向鍵及旋鈕",
      "機械軸熱插拔，PBT鍵帽，10組內建設定檔",
      "台灣可信實體通路公司貨2年保固"
    ],
    "cons": [
      "本選定SKU僅英文鍵帽，需注音者應改選其他款",
      "僅有線，機身高48.9mm，桌面與腕部姿勢需留意",
      "原始討論有NG燈效／設定檔及個別漏鍵問題，尚未達同版本同問題跨兩站門檻；到貨應測所有按鍵與軟體"
    ],
    "bestFor": "需要緊湊75%配列、英文鍵帽且偏好有線電競與換軸彈性的桌機玩家。",
    "recommendation": "電競中階推薦：2790元的完整成品具備8K與熱插拔，可優先考量功能對價格的價值。若使用NGENUITY，鑑賞期內測試設定檔切換、RGB及連續按住；選原廠線材，並確認接受英文鍵帽。",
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
      "note": "PriceHistory列英文7G7A4AA#ABA／B0CYNYGKRT於2025-05-31 USD63.05，但未找到可覆核當時賣家、新品狀態及優惠條件的Amazon原始歷史紀錄；不把未還原追蹤點或台灣中文AB0促銷當本款可驗證史低。台灣現價2790不推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"7G7A4AA#ABA\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%227G7A4AA%23ABA%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"7G7A4AA#ABA\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%227G7A4AA%23ABA%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "tags": [
      "台灣公司貨",
      "電競推薦",
      "75%配列",
      "英文鍵帽",
      "8000Hz",
      "熱插拔"
    ],
    "voltage": "USB有線供電，官方未明示額定電壓電流；使用相容USB資料埠與隨附線，不可直接接市電。",
    "warranty": "Q哥商品頁標示台灣公司貨2年保固；保存發票與完整型號，改裝軸體、上蓋及第三方線材引起損壞需依原廠條款認定。"
  },
  {
    "id": "keyboard-ducky-tinker-75",
    "category": "keyboard",
    "brand": "Ducky",
    "model": "PKTI2383AST-CPTWPDOECLAAW1",
    "name": "ProjectD Tinker75 經典黑機械鍵盤（中文 Cherry銀軸）",
    "variantFamily": "Tinker75",
    "type": "mechanical",
    "rank": 11,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 3690,
      "converted": 3690,
      "basis": "retailer_current",
      "confidence": "2026-08-31 根代理Chrome確認銀軸中文獨立SKU可售。採頁面未折3690；先前3321九折及另頁3490首購價無法跨狀態還原為通用優惠，不採銀行/會員回饋。",
      "note": "2026-11-04 本輪來源讀取受限或未成功回應，現價及供貨尚未重新確認；金額保留為先前參考價，不能據頁面錯誤推定停產。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面USB鍵盤無施工；完整銀軸中文成品，不是裸套；尺寸/重量資料不一致，狹窄鍵盤托應先向通路確認。"
    },
    "image": "https://thumbnail.coupangcdn.com/thumbnails/remote/492x492ex/image/retail/images/366051495817619-f43c9a51-867a-4f86-b890-f6382efcf810.jpg",
    "buyUrl": "https://www.tw.coupang.com/products/Ducky-ProjectD-Tinker-75%25-%E7%B6%93%E5%85%B8%E9%BB%91-%E5%AE%A2%E8%A3%BD%E5%8C%96%E6%A9%9F%E6%A2%B0%E5%BC%8F%E9%8D%B5%E7%9B%A4-RGB-%E7%86%B1%E6%8F%92%E6%8B%94-Cherry-%E9%8A%80%E8%BB%B8-%E4%B8%AD%E6%96%87-502360094769153",
    "buyLabel": "酷澎 Coupang 直售（來源待確認）",
    "specs": [
      "類型：75% Gasket機械式鍵盤，完整成品非裸套",
      "配列：75%緊湊配列，保留功能列與方向鍵；無獨立數字區",
      "鍵帽語言／材質：中文；此SKU材質及是否原生注音未明示，原廠手冊提醒各地PBT／ABS與印字方式不同",
      "軸體：Cherry銀軸機械軸；本款非紅／茶／青／靜音紅軸",
      "熱插拔：支援機械軸熱插拔；此SKU支援針腳範圍未明示，換軸前核對",
      "連線：可拆USB Type-C有線；不因零售分類『無線鍵盤』而宣稱無線",
      "回報率：此SKU可信來源未標示",
      "供電／續航：USB有線供電，無無線電池續航；額定USB電壓電流未標示",
      "系統／軟體：QMK／VIA自訂按鍵與RGB；此SKU完整相容系統版本未標示",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：已確認鍵盤成品含銀軸與中文鍵帽；此SKU隨附線材與拔鍵器清單未明示"
    ],
    "description": "桌面想留給滑鼠更多空間，又常用方向鍵和功能列，經典黑中文 75% 鍵盤預裝 Cherry 銀軸。以可拆式 USB-C 線連接，支援機械軸熱插拔。",
    "descriptionSources": ["https://www.tw.coupang.com/products/Ducky-ProjectD-Tinker-75%25-%E7%B6%93%E5%85%B8%E9%BB%91-%E5%AE%A2%E8%A3%BD%E5%8C%96%E6%A9%9F%E6%A2%B0%E5%BC%8F%E9%8D%B5%E7%9B%A4-RGB-%E7%86%B1%E6%8F%92%E6%8B%94-Cherry-%E9%8A%80%E8%BB%B8-%E4%B8%AD%E6%96%87-502360094769153", "https://cdn.shopify.com/s/files/1/0728/4382/1295/files/ProjectD_Tinker_75_usermanual_20231031.pdf?v=1761534964"],
    "pros": [
      "台灣品牌、75%配列兼顧桌面空間與功能列",
      "Cherry銀軸、RGB與機械軸熱插拔",
      "QMK/VIA適合需要重新映射與客製配置的人"
    ],
    "cons": [
      "此銀軸SKU未列保固代理/期間，買前應問清退換與售後",
      "尺寸重量來源衝突且三軸未標序，無法用已知數字估托盤空間",
      "未確認此SKU鍵帽材質與原生注音；需注音者不可只憑『中文』標題下單"
    ],
    "bestFor": "想要台灣品牌、Cherry銀軸和QMK/VIA功能，且願意先向通路確認規格與售後的75%鍵盤使用者。",
    "recommendation": "客製成品參考：保留完整銀軸中文版本，不用裸套或不同軸最低價。採未折3690作一致比較基準；若鍵帽語言、保固與尺寸無法得到明確答覆，優先考慮揭露更完整的其他款。",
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
      "note": "已核BigGo ProjectD與飛比銀軸原頁：相同銀軸SKU列3590，但沒有可驗證日期/適用條件的歷史點；2690為紅軸福利盒損或裸套排除。酷澎3321、3330、3490等顯示依券/首購及頁面狀態變動，不能還原為人人適用的歷史低价，現價採未折3690。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"PKTI2383AST-CPTWPDOECLAAW1\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22PKTI2383AST-CPTWPDOECLAAW1%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"PKTI2383AST-CPTWPDOECLAAW1\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22PKTI2383AST-CPTWPDOECLAAW1%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "score": 78,
    "tags": [
      "電競推薦",
      "75%配列",
      "中文鍵帽",
      "Cherry銀軸",
      "熱插拔",
      "售後需確認"
    ],
    "voltage": "USB有線供電，來源未明示額定USB電壓電流；以合規相容USB資料埠使用，不可接市電。",
    "warranty": "本銀軸酷澎頁未標保固期間及台灣代理；Ducky手冊一般一年條款限定官方供應商，不能据此承諾本通路原廠公司貨保固，購前確認售後與退換窗口。"
  },
  {
    "id": "keyboard-steelseries-apex-pro-tkl-gen3",
    "category": "keyboard",
    "brand": "SteelSeries",
    "model": "64740",
    "name": "Apex Pro TKL Gen 3 有線磁軸鍵盤（黑色英文）",
    "variantFamily": "Apex Pro TKL Gen 3",
    "type": "magnetic",
    "rank": 12,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 6690,
      "converted": 6690,
      "basis": "retailer_current",
      "confidence": "2026-08-31 根代理Chrome重開PCParty核黑色英文64740，8/1–8/31公開促銷6690；限時價格，逾期以通路結帳前為準。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面USB有線鍵盤無施工；預留磁吸腕托與線材空間，低觸發點需適應並依遊戲規則使用Rapid Tap。"
    },
    "image": "https://shoplineimg.com/58463ef36170691735790100/6708c69b2298b273d806157e/800x.webp?source_format=png",
    "buyUrl": "https://www.pcparty.com.tw/products/steelseries-apex-pro-tkl-gen-3-gaming-keyboard",
    "buyLabel": "PC PARTY 官方商城",
    "specs": [
      "類型：TKL磁軸電競鍵盤，OmniPoint 3.0 Hall Effect感測",
      "配列：80% Tenkeyless，保留方向键與功能列，無數字區；OLED設定畫面",
      "鍵帽語言／材質：英文US、雙色射出PBT，非原生中文注音",
      "軸體：OmniPoint 3.0可調觸發0.1–4.0mm、觸底45g；支援Rapid Trigger／Rapid Tap／Protection Mode",
      "熱插拔：官方未標示可更換軸體；附拔鍵器僅代表可拆鍵帽",
      "連線：可拆USB-C對USB-A有線，本款不是Wireless版",
      "回報率：官方所讀規格未標示Hz；0.7ms為回應時間，不當作回報率",
      "供電／續航：USB有線供電，無電池續航；官方未列額定USB電壓電流",
      "系統／軟體：Windows 10以上／macOS 11以上（部分軟體功能不支援）；SteelSeries GG／QuickSet，5組內建設定檔",
      "尺寸：寬 355 x 深 129 x 高 42 mm",
      "重量：974 g",
      "隨附配件：可拆USB-C對USB-A編織線、拔鍵器、延長轉接器、磁吸腕托、產品指南"
    ],
    "description": "切換遊戲時想快速查看設定，可用這把黑色美式英文 TKL 鍵盤上的 OLED 螢幕。OmniPoint 3.0 磁軸可調觸發深度，採可拆式 USB 有線連接。",
    "descriptionSources": ["https://steelseries.com/gaming-keyboards/apex-pro-gen-3?color=black&connectivityType=wired&keyboardLanguage=english&keyboardSize=tkl", "https://www.pcparty.com.tw/products/steelseries-apex-pro-tkl-gen-3-gaming-keyboard"],
    "pros": [
      "可調0.1–4.0mm磁軸與Rapid Trigger，適合重視急停的玩家",
      "PBT鍵帽、內部減震及三段腳架，附磁吸腕托",
      "OLED與5組內建設定檔可減少重複設定"
    ],
    "cons": [
      "英文無原生注音，只有有線且未明示可換軸",
      "Rapid Tap等輔助輸入需依遊戲與賽事規則決定是否啟用",
      "有個別Enter／方向燈低亮、GG識別及配件品質回報；未達同版本同問題跨站門檻，到貨需逐鍵測試"
    ],
    "bestFor": "接受英文配列、追求可調磁軸觸發而不需要無線的FPS玩家。",
    "recommendation": "電競高階候選：選它主要是OmniPoint 3.0、Rapid Trigger與TKL空間，不因官方回應時間將它誤認8K。6690為查核當日限時價；先測燈效全關、設定檔與全鍵，再決定是否保留。",
    "releaseDate": "2024-09-24",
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
      "note": "PriceHistory雖列64740於2025-05-22 INR39886，但僅單點且當時零售條件無法重現；BuyWisely低價混全尺寸/TKL/Wireless及eBay私人商品，未找到同黑英文有線版可信新品的可驗證歷史低價。不以6690限時現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"64740\" \"Apex\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%2264740%22%20%22Apex%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"64740\" \"Apex\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%2264740%22%20%22Apex%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "score": 84,
    "voltage": "USB有線供電；所讀官方資料未列額定電壓電流，使用隨附資料線及相容USB埠，不可直接接市電。",
    "warranty": "PCParty規格表列1年保固；保存台灣購買憑證與64740完整機號，實際認定依通路及原廠條款。",
    "tags": [
      "電競推薦",
      "TKL配列",
      "磁軸",
      "英文鍵帽",
      "有線"
    ]
  },
  {
    "id": "keyboard-asus-rog-azoth-extreme",
    "category": "keyboard",
    "brand": "ASUS",
    "model": "90MP03MA-BKTA01",
    "name": "ROG Azoth Extreme 三模機械鍵盤（中文PBT NX雪軸）",
    "variantFamily": "ROG Azoth Extreme",
    "type": "mechanical",
    "rank": 13,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 16340,
      "converted": 16340,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome 90MP03MA-BKTA01 品號公開折扣價 NT$16,340。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面三模鍵盤無施工；機身與腕托重量合計2200g，預留腕托空間，安裝磁吸腳避免刮傷。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DCAHH2A900HOOKK/000001_1780889092.png",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCAHH2-A900HOOKK",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "類型：75%三模機械電競鍵盤，鋁合金機身、碳纖維定位板、可調Hard／Soft Gasket",
      "配列：75%含方向鍵與功能列，無數字區；彩色OLED觸控與三向旋鈕",
      "鍵帽語言／材質：台灣中文PBT鍵帽；完整90MP03MA-BKTA01，不是英文或20週年版",
      "軸體：預潤ROG NX Snow雪軸，線性機械軸；非Hall Effect磁軸",
      "熱插拔：支援更換相容機械軸；官方建議關機再換，不可換磁軸推定可用",
      "連線：USB 2.0有線／ROG SpeedNova 2.4GHz／Bluetooth 5.1；藍牙可切3裝置",
      "回報率：有線與2.4GHz搭隨附ROG Polling Rate Booster最高8000Hz；藍牙Hz未標示",
      "供電／續航：USB充電、可充電電池；2.4GHz且RGB與OLED均關閉可逾1600小時，非全燈8K續航；USB電壓電流未標示",
      "系統／軟體：官方列Windows 11／macOS 10.11以上；Armoury Crate、6組設定檔（5組自訂），功能依平台",
      "尺寸：查不到",
      "重量：含腕托 2200 g",
      "隨附配件：腕托、2組磁吸腳、Polling Rate Booster、Omni接收器及延長器、2mUSB線、拔鍵／拔軸器、替換Ctrl鍵帽與2顆NX軸、清潔布／固定墊與文件"
    ],
    "description": "想在鍵盤上直接操作彩色觸控螢幕和三向旋鈕，可選這把 75% 三模鍵盤。中文 PBT 鍵帽下配預潤 NX 雪軸，保留方向鍵與功能列。",
    "descriptionSources": [
      "https://rog.asus.com/keyboards/keyboards/pbt-keycaps/rog-azoth-extreme/spec/",
      "https://24h.pchome.com.tw/prod/DCAHH2-A900HOOKK"
    ],
    "pros": [
      "鋁合金、碳纖維板、三層減震及可調Gasket，適合重視打字手感",
      "三模連線、附8K回報轉接器與大型矽膠腕托",
      "中文PBT及機械熱插拔，OLED可看設定及系統資訊"
    ],
    "cons": [
      "價格偏高，含腕托重 2,200 g，不適合經常攜帶。無法像磁軸鍵盤一樣調整觸發深度",
      "官方本體三軸未標序，購前需按桌面空間再確認；1600小時只適用關RGB和OLED條件",
      "有個別雪軸複鍵、待機延遲及Crate設定問題回報，未達同版本同問題門檻，鑑賞期測所有模式"
    ],
    "bestFor": "以桌機長駐、打字手感與外觀用料為首要，兼玩遊戲且預算充裕的人。",
    "recommendation": "辦公與電競高階候選：為機械軸手感、中文鍵帽、三模和OLED付費，並非越貴反應必勝磁軸。若功能足夠，V6 Max等中階更省；本款到貨先測待機喚醒、連按、軟體設定保存及腕托空間。",
    "releaseDate": "2024-07-31",
    "historicalLow": {
      "status": "found",
      "amount": 16290,
      "currency": "TWD",
      "converted": 16290,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DCAHH2-A900HOOKK",
      "sourceTitle": "ASUS ROG 華碩 Azoth Extreme 旗艦三模電競鍵盤(雪軸/中文/PBT) 價格記錄",
      "evidenceSnippet": "2026-12-11重讀同PChome DCAHH2-A900HOOKK的82天價格記錄，摘要最低NT$16,290，2026-12-10日期點min_price為16,290。同日已保存原商品主區為雪軸／中文／PBT，公開折扣價16,290、網路價16,490，可用加入購物車及立即購買，API Qty 8並明示PChome倉庫24小時到貨。與既有90MP03MA-BKTA01同一固定SKU互證；不是英文、Storm風暴軸或20週年版。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-11",
      "note": "採同中文NX雪軸台灣新品版本。原日觀測為2026-12-10（UTC 2026-12-09T23:39:50.234Z），本輪2026-12-11覆核；保留來源82天期間限制，不宣稱上市以來或全網最低。不含會員個人券、點數、信用卡回饋或贈品折算。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"90MP03MA-BKTA01\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%2290MP03MA-BKTA01%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"90MP03MA-BKTA01\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%2290MP03MA-BKTA01%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "score": 83,
    "voltage": "USB充電與資料連接，搭隨附線/接收器/Booster；官方所讀頁未列额定USB電壓電流，不推定任意充電器皆可用。",
    "warranty": "台灣90MP03MA-BKTA01通路標示2年；保留購買發票，軸體更換、拆機及外觀損傷需依華碩保固條件判定。",
    "tags": [
      "辦公推薦",
      "電競推薦",
      "75%配列",
      "中文鍵帽",
      "三模連線",
      "8000Hz",
      "熱插拔"
    ],
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCAHH2-A900HOOKK",
      "value": 5,
      "count": 54,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "keyboard-keychron-b1-pro",
    "category": "keyboard",
    "brand": "Keychron",
    "model": "KBKCB1PK1",
    "name": "B1 Pro 75% 薄型三模鍵盤（深空灰中文注音）",
    "variantFamily": "B1 Pro",
    "type": "scissor",
    "rank": 14,
    "score": 73,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1290,
      "converted": 1290,
      "basis": "retailer_current",
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 Keychron 台灣官網已選定 KBKCB1PK1，本版本售罄，僅能登記到貨通知。 保留先前參考價 TWD 1,290，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面無線鍵盤無到府施工；首次使用先確認硬體版本、三模式輸入及快速複鍵是否符合需求，韌體須核對VID/PID。"
    },
    "image": "https://www.keychron.com.tw/cdn/shop/files/B1PK1.jpg?v=1733471480&width=1214",
    "buyUrl": "https://www.keychron.com.tw/products/keychron-b1-pro-ultra-slim-wireless-keyboard?variant=45786093617411",
    "buyLabel": "Keychron 官方（所選版本售完）",
    "specs": [
      "類型：剪刀腳薄型三模鍵盤，完整成品非裸套",
      "配列：75% ANSI、77鍵，無独立數字區",
      "鍵帽語言／材質：原生中文注音，深空灰ABS鍵帽／ABS機殼，無背光",
      "軸體：剪刀腳機構；不是可換MX機械軸",
      "熱插拔：官方未標示可熱插拔，不將拆鍵帽視為換軸支援",
      "連線：USB-C有線、2.4GHz無線與Bluetooth 5.2",
      "回報率：USB／2.4GHz 1000Hz；Bluetooth 90Hz",
      "供電／續航：800mAh鋰聚合物電池、充電約2.5小時；官方實驗最長1200小時（每日5小時約8月），實際依使用而異；額定USB電壓電流未標示",
      "系統／軟體：macOS／Windows／Linux；Launcher改鍵須核對硬體與韌體版本，不能把不同VID/PID韌體互刷",
      "尺寸：查不到",
      "重量：425 g",
      "隨附配件：本批已核來源未完整列明包裝清單，下單前確認線材及接收器"
    ],
    "description": "在家插線、出門用藍牙，這把深空灰 75% 薄型鍵盤也能接 2.4 GHz 接收器。77 鍵剪刀腳配列有中文注音，鍵帽沒有背光。",
    "descriptionSources": ["https://www.keychron.com.tw/products/keychron-b1-pro-ultra-slim-wireless-keyboard?variant=45786093617411"],
    "pros": [
      "原生注音與75%布局，適合不需要數字區的文書桌面",
      "有線／2.4GHz1000Hz，亦可使用藍牙",
      "425g與無背光長續航，台灣官方購買及一年保固"
    ],
    "cons": [
      "B1 Pro家族有快速複鍵漏字回報，現售KBKCB1PK1未公布可對齊的硬體PID；重視高速打字者先測試並确认退換條件",
      "無背光、無數字區；ABS鍵帽與剪刀腳並非機械熱插拔客製產品",
      "官方尺寸未標軸序，包裝清單與額定USB電力本批未完整確認；不可自行刷入其他版本韌體"
    ],
    "bestFor": "預算有限、需要原生注音與三模連線，且願意先檢驗快速複鍵行為的輕量文書使用者。",
    "recommendation": "入門薄型辦公備選：1290元與長續航具吸引力，但不宜只看1000Hz就推薦給複雜遊戲組合鍵或高速輸入。到貨先測常用Shift/Ctrl組合，向台灣官方確認硬體版本及適用韌體；需要穩定複鍵者可比較其他剪刀腳或機械款。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "注音鍵帽",
      "75%",
      "三模",
      "剪刀腳"
    ],
    "voltage": "800mAh電池／USB-C供電充電；本批官方未明列額定USB電壓電流，不可直接接市電，韌體需依VID/PID。",
    "warranty": "台灣官方1年；鍵帽及手托等易磨損品3個月，保留購買證明，非工廠改裝/誤用除外。",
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
      "note": "已實讀飛比與BigGo的B1 Pro價格清單，但無台灣KBKCB1PK1深空灰注音版可核對日期的歷史曲線；1090／1290僅當時販售價格，漲價65不足還原歷史日期，英文、二手及新客優惠排除。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"KBKCB1PK1\" site:mobile01.com",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22KBKCB1PK1%22%20site%3Amobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "\"KBKCB1PK1\" site:reddit.com",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22KBKCB1PK1%22%20site%3Areddit.com"
        }
      ]
    }
  },
  {
    "id": "keyboard-razer-ornata-v3-x",
    "category": "keyboard",
    "brand": "Razer",
    "model": "RZ03-04471600-R3T1",
    "name": "Ornata V3 X 薄膜電競鍵盤（中文黑色）",
    "variantFamily": "Ornata V3 X",
    "type": "membrane",
    "rank": 15,
    "score": 66,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1215,
      "converted": 1215,
      "basis": "retailer_current",
      "confidence": "2026-08-31根代理Chrome核對名人電腦RZ03-04471600-R3T1中文現價1215元、可立即購買，未下單。"
    },
    "installation": {
      "status": "not_stated",
      "note": "USB有線完整鍵盤無施工；可拆護腕占桌深需實量，官方兩組尺寸未標清含／不含護腕，不猜機身界線。"
    },
    "image": "https://www.3ctown.com.tw/pimages/pic/04/04/040471801056y.jpg",
    "buyUrl": "https://www.3ctown.com.tw/product_show.php?product_code=0000000090637",
    "buyLabel": "名人電腦 3C Town",
    "specs": [
      "類型：全尺寸靜音薄膜電競鍵盤，非Ornata V3機械薄膜混合軸",
      "配列：中文全尺寸，含獨立數字鍵區",
      "鍵帽語言／材質：原生中文注音，UV塗層ABS鍵帽、薄型鍵帽設計",
      "軸體：靜音薄膜；通路機械薄膜欄與官方衝突時採V3 X官方規格",
      "熱插拔：官方未標示可換軸，不是MX機械熱插拔鍵盤",
      "連線：固定USB有線、PVC線材；無無線／藍牙功能",
      "回報率：1000Hz；官方明示無anti-ghosting／key rollover，特定多鍵同按可能漏輸入",
      "供電／續航：USB固定有線供電、無電池；額定USB電壓電流未標示",
      "系統／軟體：PC USB；官方當前支援Synapse4，繁中手冊Synapse3要求Windows10 64-bit以上；單區Chroma RGB，非逐鍵RGB",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：可拆式塑料護腕；固定PVC USB連接線"
    ],
    "description": "晚上玩遊戲也想壓低敲鍵聲，這把黑色注音鍵盤以薄型鍵帽搭配靜音薄膜按鍵。全尺寸保留右側數字區，固定 USB 線接上電腦就能用。",
    "descriptionSources": ["https://mysupport.razer.com/app/answers/detail/a_id/6071/~/razer-ornata-v3-x-%7C-rz03-0447x-support-%26-faqs", "https://www.3ctown.com.tw/product_show.php?product_code=0000000090637"],
    "pros": [
      "完整中文數字區與可拆護腕，固定桌面使用不需充電",
      "1000Hz USB有線與單區Chroma RGB",
      "可信台灣實體通路，兩年有限保固"
    ],
    "cons": [
      "已達集中回報門檻：特定WASD／Space／Caps Lock等組合漏輸入；不建議需要複雜同按的競技遊戲",
      "只有單區RGB，不能把ripple或逐鍵燈效當成支援功能",
      "官方支援表與繁中手冊的尺寸／重量組合互相矛盾，未標是否含護腕，故保守填查不到"
    ],
    "bestFor": "偏好Razer外觀、中文數字區與安靜薄膜，主要文書及簡單遊戲操作，且已確認常用組合鍵能正常輸入的人。",
    "recommendation": "入門品牌外觀備選：台灣新品1215元包含護腕，但不是本類綜合或競技推薦。買前先確認所需組合鍵；如常玩需要多鍵同按的FPS、節奏或多人競技遊戲，优先比較具明確NKRO能力的其他型號。",
    "tags": [
      "台灣公司貨",
      "全尺寸",
      "注音鍵帽",
      "薄膜",
      "有線",
      "單區RGB",
      "複鍵限制"
    ],
    "voltage": "USB有線供電、無電池；官方本批未明列額定電壓電流，不將USB接頭當市電電壓或充電功能保證。",
    "warranty": "台灣通路及Razer官方2年有限保固；以購買憑證及原廠條款為準。",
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
      "note": "飛比、BigGo同RZ03-04471600-R3T1比價清單無可核對日期的歷史價；1150／1220／1249僅當時清單，漲105不能還原日期。會員、新客、私人賣場、套組與回饋不採，不以1215元現價推定史低。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-31",
      "summary": "已核對同款 Ornata V3 X 薄膜完整版至少7位獨立使用者、跨Reddit與Razer Insider回報，涉及WASD、Space、Caps Lock等特定複鍵組合；官方亦明示無key rollover。這是功能限制與使用風險，不宣稱所有鍵都不能三鍵同按，也不把V3非X、清潔後連發或軟體Alt問題混算。",
      "issues": [
        {
          "title": "特定複鍵組合漏輸入／按鍵衝突",
          "detail": "人工逐人確認Reddit 2位與Razer Insider 5位均明說自用Ornata V3 X完整薄膜版，特定WASD／Space／Caps Lock組合的輸入會遺漏；不併V3非X或清潔後連發。官方技術表與客服亦明示無key rollover，是遊戲組合鍵能力限制而非所有三鍵都必失效，不能據此推定每批故障率。重視複雜同按操作者宜改選具明確KRO能力的鍵盤。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Razer Ornata V3 X ghosting for 3-keys",
              "url": "https://www.reddit.com/r/razer/comments/x034bi/razer_ornata_v3_x_ghosting_for_3keys/"
            },
            {
              "platform": "Reddit",
              "title": "Ornata V3 X",
              "url": "https://www.reddit.com/r/razer/comments/17m1rps/ornata_v3_x/"
            },
            {
              "platform": "Razer Insider",
              "title": "Pressing more than 3 keys simultaneously is not supported on the Razer Ornata V3 X",
              "url": "https://insider.razer.com/razer-support-45/pressing-more-than-3-keys-simultaneously-is-not-supported-on-the-razer-ornata-v3-x-87379"
            },
            {
              "platform": "Razer Insider",
              "title": "Razer Ornata V3 X keyboard issue",
              "url": "https://insider.razer.com/razer-support-45/razer-ornata-v3-x-keyboard-issue-49656"
            },
            {
              "platform": "Razer Insider",
              "title": "The most ridicilous defect with Razer Ornata V3X",
              "url": "https://insider.razer.com/razer-support-45/the-most-ridicilous-defect-with-razer-ornata-v3x-50443"
            },
            {
              "platform": "Razer Insider",
              "title": "Razer Ornata V3 ghosting",
              "url": "https://insider.razer.com/keyboards-8/razer-ornata-v3-ghosting-39028"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"RZ03-04471600-R3T1\" site:mobile01.com",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ03-04471600-R3T1%22%20site%3Amobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "\"RZ03-04471600-R3T1\" site:reddit.com",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22RZ03-04471600-R3T1%22%20site%3Areddit.com"
        }
      ]
    }
  },
  {
    "id": "keyboard-logitech-signature-k650",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "920-010953",
    "name": "Signature K650 全尺寸無線鍵盤（石墨灰中文注音）",
    "variantFamily": "Signature K650",
    "type": "membrane",
    "rank": 16,
    "score": 80,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1490,
      "converted": 1490,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同920-010953／SKU 920-010953（黑）主商品區公開NT$1,490與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面電池式無線鍵盤無施工；整合手托較占桌深，使用Bolt接收器或相容藍牙電腦，不是多裝置Easy-Switch型號。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/k650-723523.jpg?v=1729180264&width=1220",
    "buyUrl": "https://store.logitech.tw/products/k650",
    "buyLabel": "羅技台灣旗艦店（920-010953）",
    "specs": [
      "類型：全尺寸薄膜辦公無線鍵盤，整合柔軟手托",
      "配列：全尺寸含獨立數字鍵區與快捷鍵",
      "鍵帽語言／材質：台灣繁體中文注音；鍵帽材質官方未標示",
      "軸體：深度緩衝薄膜按鍵；不是機械軸或剪刀腳",
      "熱插拔：官方未標示可換軸，不將一般鍵帽維修當成热插拔",
      "連線：Bluetooth 5.1或Logi Bolt USB接收器；單一連線記憶，不具多裝置快速切換",
      "回報率：官方未標示Hz；非NKRO遊戲鍵盤",
      "供電／續航：2顆AA電池，官方最長36個月依使用而異；非USB充電式",
      "系統／軟體：接收器支援Windows10/11、macOS10.15、Linux；藍牙另支援ChromeOS、iPadOS14、iOS14、Android8；Options+限Windows／macOS",
      "尺寸：高 193.5 x 寬 457.3 x 深 24 mm",
      "重量：含兩顆電池 700.23 g（不含接收器）",
      "隨附配件：Logi Bolt USB接收器；整合手托非另加購，電池包裝內容下單確認"
    ],
    "description": "長時間輸入資料時可把手掌放在一體式掌托上，搭配有緩衝感的薄膜按鍵。石墨灰全尺寸注音款含獨立數字區，可用藍牙或 Bolt 接收器連線。",
    "descriptionSources": ["https://store.logitech.tw/products/k650"],
    "pros": [
      "原生注音、數字區及整合柔軟手托，便於固定桌面文書",
      "隨附Bolt接收器，亦可直接藍牙連線",
      "AA供電官方最長36個月，台灣官方一年有限保固"
    ],
    "cons": [
      "只有單一連線記憶，BT／Bolt切換可能需要重新配對",
      "薄膜多鍵衝突限制已由官方FAQ說明，不適合要求NKRO的高速組合鍵遊戲",
      "Reddit有少數連打及短暫停頓案例，但不同症狀未跨兩原站達門檻；整合手托占桌深"
    ],
    "bestFor": "固定一台電腦、經常輸入數字且偏好柔軟手托與長續航的辦公使用者。",
    "recommendation": "全尺寸辦公推薦：1490元包含Bolt接收器与整合手托，適合不追求機械手感的長期文書桌面。先確認單機使用符合需求；若要三機切換、背光或低延遲複鍵遊戲應選其他型號。上市日為官方海外即日起售，不宣稱台灣953版本首賣。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "全尺寸",
      "薄膜",
      "注音鍵帽",
      "內建手托"
    ],
    "voltage": "兩顆AA電池供電，依電池槽極性裝入；接收器插電腦USB，鍵盤本體非市電或USB充電式。",
    "warranty": "台灣官方1年有限硬體保固；Logi網路旗艦店有台灣技術客服與退換流程。",
    "releaseDate": "2022-08-17",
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
      "note": "已實讀飛比Signature K650及BigGo比價清單；台灣920-010953黑色現價與混色低價未有可核對日期的exact-SKU歷史紀錄，限時搶券、新客、白色與套組排除，不以1490現價推史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"920-010953\" site:mobile01.com",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22920-010953%22%20site%3Amobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "\"920-010953\" site:reddit.com",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22920-010953%22%20site%3Areddit.com"
        }
      ]
    }
  },
  {
    "id": "keyboard-logitech-mx-keys-s",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "920-011596",
    "name": "MX Keys S 全尺寸智能背光鍵盤（石墨灰中文注音）",
    "variantFamily": "MX Keys S",
    "type": "scissor",
    "rank": 17,
    "score": 91,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 3390,
      "converted": 3390,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 920-011596 單件 NT$3,390，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面全尺寸鍵盤無施工；使用相容Bluetooth主機或隨附Bolt接收器，USB-C用於充電，手托需另購。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/mx-keys-s-561389.jpg?v=1770260681&width=1220",
    "buyUrl": "https://store.logitech.tw/products/keys-s",
    "buyLabel": "羅技台灣旗艦店（920-011596）",
    "specs": [
      "類型：全尺寸剪刀腳無線辦公鍵盤，智能感應背光",
      "配列：全尺寸含獨立數字區與多系統功能標示",
      "鍵帽語言／材質：原生繁體中文注音；此批exact來源未明示鍵帽材質",
      "軸體：剪刀腳薄膜按鍵，非MX Mechanical機械軸",
      "熱插拔：未標示可換軸；不可將拆鍵帽維修視為熱插拔",
      "連線：Bluetooth Low Energy或隨附Logi Bolt USB接收器；Easy-Switch最多3装置，非Unifying",
      "回報率：可信來源未標示Hz，不宣稱低延遲電競回報率",
      "供電／續航：內建1500 mAh可充電電池、USB-C充電；官方條件開背光約10天／關閉最長5個月，依用量而異",
      "系統／軟體：Windows／macOS完整Options+與Smart Actions；其他相容藍牙系統快捷鍵功能需另核對，Linux／iPadOS無完整Options+",
      "尺寸：高 131.63 x 寬 430.2 x 深 20.5 mm",
      "重量：810 g",
      "隨附配件：Logi Bolt USB接收器、USB充電線；手托非此單品隨附"
    ],
    "description": "晚上整理帳目時，智慧背光方便找注音符號和數字鍵。石墨灰全尺寸鍵盤採剪刀腳結構，能用藍牙或隨附的 Bolt 接收器連線。",
    "descriptionSources": ["https://store.logitech.tw/products/keys-s"],
    "pros": [
      "完整數字區、原生注音及智能背光，適合固定桌面文書",
      "隨附Bolt接收器與三機Easy-Switch，避免另購接收器成本",
      "台灣官方一年有限硬體保固；充電與背光續航條件清楚"
    ],
    "cons": [
      "810g與全尺寸機身不偏攜帶，手托另購",
      "Options+與快捷鍵體驗受作業系統影響，USB充電不等同有線輸入",
      "原始討論有連線、背光與退格／空白異音個案，未達同症狀六人跨兩站；勿自行上油或熱拔鍵帽"
    ],
    "bestFor": "需要注音與數字鍵、常用兩到三台Mac／Windows裝置，偏好安靜薄型手感的文書工作者。",
    "recommendation": "全類綜合推薦以台灣日常辦公為基準：包含原生注音、完整數字區、Bolt與智能背光，加上台灣官方一年售後，兼顧多機文書的總成本。內建電池並透過USB-C充電，額定V/A未列不自行推定；這不是高回報率或可換軸的競技鍵盤，遊戲為主另看電競推薦。",
    "tags": [
      "Top Pick",
      "台灣公司貨",
      "辦公推薦",
      "剪刀腳",
      "注音鍵帽",
      "全尺寸",
      "三機切換"
    ],
    "voltage": "內建1500 mAh電池、USB-C充電；本批可信來源未明示額定輸入V/A，不憑接頭外型推定充電器規格。",
    "warranty": "台灣1年有限硬體保固，保留購買憑證並由官方技術客服處理；不保證拆修／單獨鍵帽零件供應。",
    "releaseDate": "2023-06-19",
    "historicalLow": {
      "status": "found",
      "amount": 2790,
      "currency": "TWD",
      "converted": 2790,
      "sourceUrl": "https://store.logitech.tw/products/keys-s",
      "sourceTitle": "羅技台灣旗艦店｜Logitech 920-011596",
      "evidenceSnippet": "2026-12-18 查核 羅技台灣旗艦店 商品 920-011596（Logitech 920-011596），同款新品公開單件價 NT$2,790，當時可下單。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限石墨灰全尺寸中文 MX Keys S 單把，排除 Mini 版及鍵鼠組合。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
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
          "query": "\"920-011596\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22920-011596%22%20site%3Areddit.com"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"920-011596\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22920-011596%22%20site%3Amobile01.com"
        }
      ]
    },
    "topPick": true
  },
  {
    "id": "keyboard-msi-gk41-dusk-lr-tc",
    "category": "keyboard",
    "brand": "MSI",
    "model": "VIGOR GK41 DUSK LR TC",
    "name": "VIGOR GK41 DUSK LR TC 中文 Kailh 紅軸完整鍵盤",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "type": "mechanical",
    "variantFamily": "VIGOR GK41 DUSK",
    "topPick": false,
    "price": {
      "amount": 2790,
      "currency": "TWD",
      "converted": 2790,
      "basis": "retailer_current",
      "confidence": "2026-09-01 Chrome核對選定版本完整新品公開售價，不扣個人折價券、信用卡、點數或加購。"
    },
    "installation": {
      "status": "not_stated",
      "note": "完整成品鍵盤，無到府安裝；確認桌面空間、USB連接埠及作業系統。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DSBC1TA900GRO89/000001_1776233490.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBC1T-A900GRO89",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "類型：有線機械鍵盤，完整成品",
      "配列：100% 全尺寸 104 鍵，含數字區",
      "鍵帽語言／材質：中文 TC；黑／灰／紅配色，材質未標示",
      "軸體：Kailh Red 線性紅軸，觸發力 50 gf、預行程 1.9 mm、總行程 4 mm",
      "熱插拔：官方未標示，不能按可換軸鍵盘採購",
      "連線：USB 2.0 有線",
      "回報率：官方與所選通路未標示",
      "供電／續航：USB 供電，無無線續航；額定電流未標示",
      "系統／軟體：Windows 10 以上；MSI Center 巨集與燈效，3 組內建設定",
      "尺寸：查不到",
      "重量：1058 g",
      "隨附配件：拔鍵器、額外鍵帽組；三段脚架角度 0°／3°／7°"
    ],
    "description": "工作要頻繁輸入數字，遊戲時又偏好直上直下的手感，可選 Kailh 線性紅軸。黑灰紅配色的中文 104 鍵全尺寸鍵盤保留數字區，使用 USB 有線連接。",
    "descriptionSources": ["https://tw.msi.com/Gaming-Gear/VIGOR-GK41-DUSK/Specification", "https://24h.pchome.com.tw/prod/DSBC1T-A900GRO89"],
    "pros": [
      "中文 104 鍵與數字區便於文書和遊戲共用",
      "Kailh 線性紅軸，附額外鍵帽可調配色",
      "MSI Center、每鍵 RGB 與三段傾角"
    ],
    "cons": [
      "沒有已核實的熱插拔或回報率資料",
      "尺寸數字與軸序未能一致核實，購前量桌面",
      "單品頁未明示保固年限，先向南紡與 MSI 確認"
    ],
    "bestFor": "想要中文數字區、RGB 及線性軸的固定桌面使用者",
    "recommendation": "適合在中階預算保留完整數字区與遊戲燈效；若重視無線、熱插拔或精確桌面占位，應先核實限制再選。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2790,
      "currency": "TWD",
      "converted": 2790,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DSBC1T-A900GRO89",
      "sourceTitle": "Lowcast 比價趨勢：PChome MSI 微星 VIGOR GK41 DUSK LR TC 電競鍵盤 線性紅軸",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DSBC1T-A900GRO89 的 65 天價格記錄最低為 NT$2,790，2026-11-23 歷史點同額；當日原頁同款主商品公開價、可購動作及配送可重現，API Qty 1。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-24",
      "note": "同型號同規格新品、同一PChome SKU過往公開單件價，未扣個人券、點數、刷卡回饋或贈品；屬可驗證記錄最低，非保證全網或上市以來最低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"VIGOR GK41 DUSK LR TC\"",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22VIGOR%20GK41%20DUSK%20LR%20TC%22"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"VIGOR GK41 DUSK LR TC\"",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22VIGOR%20GK41%20DUSK%20LR%20TC%22"
        }
      ]
    },
    "score": 84,
    "voltage": "USB 2.0 供電；額定電壓／電流未標示，接電腦 USB 使用",
    "warranty": "台灣南紡購物中心 PChome 新品；所選頁未明示保固年限，購前向通路／MSI 確認",
    "tags": [
      "中文鍵帽",
      "數字區",
      "線性紅軸",
      "電競推薦"
    ],
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSBC1T-A900GRO89",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "keyboard-corsair-k70-core-mlx-red",
    "category": "keyboard",
    "brand": "Corsair",
    "model": "CH-910971E-TW",
    "name": "K70 CORE 黑色 MLX Red 紅軸繁體中文完整鍵盤（不含掌托）",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "type": "mechanical",
    "variantFamily": "Corsair K70 CORE",
    "topPick": false,
    "price": {
      "amount": 1811,
      "currency": "TWD",
      "converted": 1811,
      "basis": "retailer_current",
      "confidence": "2026-12-31 核對 PC PARTY 主商品中文選項與單件售價",
      "note": "黑色中文紅軸版單件 NT$1,811，未加購滑鼠墊或另扣會員優惠。可直接訂購，交期依配送方式而定。"
    },
    "installation": {
      "status": "not_stated",
      "note": "完整成品鍵盤，無到府安裝；確認桌面空間、USB連接埠及作業系統。"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/65279ae40d2fdd0017570c8d/original.jpg?1697094371",
    "buyUrl": "https://www.pcparty.com.tw/products/corsair-k70-core-se-gaming-keyboard-1",
    "buyLabel": "PC PARTY（中文紅軸）",
    "specs": [
      "類型：有線機械鍵盤",
      "配列：全尺寸 104 鍵，含數字區與多功能旋鈕",
      "鍵帽語言／材質：TW 繁體中文 ABS。原廠列非北美版為塗裝，賣場另稱雙色射出，製程需確認",
      "軸體：CORSAIR MLX Red 線性紅軸，出廠預潤；觸發力 45 gf、觸發行程 1.9 mm、總行程 4 mm",
      "熱插拔：官方所查規格未標示支援，不當作免焊換軸款",
      "連線：USB Type-A 有線；原廠標示固定式連接線",
      "回報率：最高 1000 Hz",
      "供電／續航：USB 主機供電，無無線續航；額定電壓／電流未標示",
      "系統／軟體：PC／Mac；官方列 Windows 10、macOS 10.15 以上與 USB 3.0／3.1 Type-A；iCUE 調整 RGB、巨集及按鍵，5 組板載設定",
      "尺寸：長 448 x 寬 153 x 高 35.4 mm",
      "重量：934 g",
      "隨附配件：鍵盤、安全說明及保固卡；所選 CH-910971E-TW 明示不含掌托"
    ],
    "description": "聽音樂打字時，手指轉動多功能旋鈕就能調音量。黑色繁中 104 鍵有線款使用出廠預潤的 MLX 線性紅軸，配雙層消音海綿緩和敲擊聲。",
    "descriptionSources": [
      "https://www.corsair.com/tw/tw/p/gaming-keyboards/ch-910971e-tw/k70-core-rgb-mechanical-gaming-keyboard-black-tw-ch-910971e-tw",
      "https://www.pcparty.com.tw/products/corsair-k70-core-se-gaming-keyboard-1"
    ],
    "pros": [
      "完整中文 104 鍵含數字區，旋鈕可調音量／縮放／捲動",
      "預潤 MLX Red 與雙層消音泡棉，兼顧輸入與遊戲",
      "台灣可信新品通路及官方兩年有限保固資訊"
    ],
    "cons": [
      "固定 USB 線、沒有無線連線；掌托須另購",
      "原廠非北美版與賣場的 ABS 鍵帽製程說明不同，在意塗裝或雙色射出時請先確認實品。",
      "已見未確認台灣 SKU 的連擊個案；收到後宜逐鍵測試，異常先依官方指引更新或洽保固"
    ],
    "bestFor": "想用全尺寸中文鍵盤辦公，且需要旋鈕、RGB及遊戲回報率的人",
    "recommendation": "以中文完整配列、公開新品價格與功能平衡作均衡電競選擇；需免焊換軸、無線或附掌托者另選。日期查核只找到全球 K70 CORE 推出資訊，未把全球稿日期套到台灣 SKU。",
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
      "checkedAt": "2026-09-01",
      "note": "實查CH-910971E-TW史低與BigGo exact query未得到可核對的歷史點；飛比原頁混有CORE TKL、SE、北美／灰色及中英選项，中文CORE列的是彙整當下售價且頁面快取日期不同。無同TW SKU、可還原日期及非個人優惠的新商品歷史低點，不以2690現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"CH-910971E-TW\" 問題",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22CH-910971E-TW%22%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"CH-910971E-TW\" 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22CH-910971E-TW%22%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "score": 85,
    "voltage": "USB 主機供電；使用官方要求的 USB 3.0／3.1 Type-A 埠，額定電壓／電流未標示，不直接連接台灣市電。",
    "warranty": "PC PARTY 中文紅軸版標示保固兩年，原廠 CH-910971E-TW 列兩年有限保固，請保留台灣購買憑證。",
    "tags": [
      "電競推薦",
      "中文鍵帽",
      "全尺寸",
      "有線",
      "旋鈕",
      "線性紅軸"
    ]
  },
  {
    "id": "keyboard-nuphy-air75-v3-brown",
    "category": "keyboard",
    "brand": "NuPhy",
    "model": "Air75 V3",
    "name": "Air75 V3 白色 Brown Nano 茶軸英文完整鍵盤",
    "rank": 20,
    "budget": "premium",
    "channel": "tw",
    "type": "mechanical",
    "variantFamily": "Air75 V3",
    "topPick": false,
    "price": {
      "amount": 4290,
      "currency": "TWD",
      "converted": 4290,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對NuPhy 台灣官網同款商品及購買選項",
      "note": "NuPhy 台灣官網 Air75 V3 單件 NT$4,290。新星白英文鍵帽、矮茶軸，現貨約 1 至 2 個工作天寄出。注音貼紙、手托均另購。"
    },
    "installation": {
      "status": "not_stated",
      "note": "完整成品鍵盤，無到府安裝；確認桌面空間、USB連接埠及作業系統。"
    },
    "image": "https://nuphy.com.tw/cdn/shop/files/Air75_v3_white_1.webp?v=1772699496&width=1946",
    "buyUrl": "https://nuphy.com.tw/products/nuphy-air75-v3-wireless-low-profile-mechanical-keyboard?variant=51147075354788",
    "buyLabel": "NuPhy 台灣官網",
    "specs": [
      "類型：75% 矮軸機械鍵盤，Gasket 完整成品",
      "配列：ANSI 75%、84 鍵，保留功能列與方向鍵，無獨立數字區",
      "鍵帽語言／材質：英文配列；雙色射出 PBT 鍵帽",
      "軸體：NuPhy Brown Nano 矮茶軸，段落手感；總行程 3.5 mm",
      "熱插拔：支援；採 Nano 矮軸相容規格，不視為一般 MX／舊代矮軸通用",
      "連線：2.4 GHz、Bluetooth 5.0、USB-C 有線三模",
      "回報率：2.4 GHz／有線 1000 Hz；藍牙 125 Hz",
      "供電／續航：4000 mAh 電池、USB-C 充電；關燈最高 1200 小時、開燈約 60–100 小時為官方實驗室值，額定充電電流未核實",
      "系統／軟體：macOS／Windows／Linux／Android／iOS；NuPhy IO 2.0 網頁設定，非 QMK",
      "尺寸：查不到",
      "重量：724 g",
      "隨附配件：USB-C 對 C 線、2.4 GHz 接收器、高／低旋鈕模組、螺絲起子、拔鍵／拔軸器、8 顆額外鍵帽；NuFolio 另購"
    ],
    "description": "喜歡薄鍵盤又想感受按下時的段落感，白色英文 75% 款採 Brown Nano 矮茶軸。84 鍵保留方向鍵和功能列，能用藍牙、2.4 GHz 或 USB-C 連線。",
    "descriptionSources": [
      "https://nuphy.com.tw/products/nuphy-air75-v3-wireless-low-profile-mechanical-keyboard",
      "https://nuphy.com.tw/products/nuphy-air75-v3-wireless-low-profile-mechanical-keyboard?variant=51147075354788"
    ],
    "pros": [
      "英文 ANSI 75% 保留功能列，節省滑鼠側空間",
      "有線與 2.4 GHz 1000 Hz，可連多種系統",
      "可熱插拔 Nano 矮軸，原廠附兩種旋鈕模組"
    ],
    "cons": [
      "茶軸不是靜音軸；四位同站使用者有彈片／尖銳異音候選，未達跨站集中門檻",
      "有個別茶軸旋鈕、供電與誤觸回報，不能當成零問題保證",
      "完整機身軸序與額定充電電流未核實；Nano 換軸需查相容性"
    ],
    "bestFor": "需要英文緊湊配列、Mac／Windows 切換與段落矮軸手感的辦公者",
    "recommendation": "適合願意先試打矮茶軸並接受無數字區的人；安靜共用辦公室先評估敲擊聲，收到後檢查旋鈕、無線及每顆按鍵。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4290,
      "currency": "TWD",
      "converted": 4290,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DCAHGY-A900K64PQ",
      "sourceTitle": "Lowcast 比價趨勢：PChome Nuphy Air75 V3 三模無線矮軸機械鍵盤 英文版本｜白色/茶軸",
      "evidenceSnippet": "Lowcast 同刊登 DCAHGY-A900K64PQ 逐日價格於 2026-11-14 收在 NT$4,290。同日 PChome 同 SKU 原商品公開價格相同，API Qty 1。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-15",
      "note": "依同型號台灣新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Air75 V3\" brown problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Air75%20V3%22%20brown%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Air75 V3\" 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Air75%20V3%22%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "score": 87,
    "voltage": "USB-C 充電／有線供電與內建電池；官方可讀頁未核實額定充電電流",
    "warranty": "NuPhy 台灣官網提供 1 年原廠保固，適用範圍依台灣購買憑證。",
    "tags": [
      "辦公推薦",
      "英文鍵帽",
      "矮軸",
      "三模",
      "75%"
    ]
  },
  {
    "id": "keyboard-wooting-80he-l60-v2",
    "category": "keyboard",
    "brand": "Wooting",
    "model": "80HE",
    "name": "80HE ANSI US 黑色 PCR ABS／Lekker L60 v2／預裝黑色 PBT 完整鍵盤",
    "rank": 21,
    "budget": "premium",
    "channel": "global",
    "type": "magnetic",
    "variantFamily": "Wooting 80HE",
    "topPick": false,
    "price": {
      "amount": 6437,
      "currency": "TWD",
      "converted": 6437,
      "basis": "retailer_current",
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 原配置尚未選定外殼及配列，無法由起售價認定黑色 ANSI 完整成品價格。 保留先前參考價 TWD 6,437，購前請先確認供貨與實際金額。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "完整預裝成品，非Module；鍵帽選項none指不加購額外鍵帽，已包含ANSI US黑色PBT。海外下單前確認運送台灣、國際運費、進口稅與退回維修安排。"
    },
    "image": "https://wooting.io/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1008%2F0269%2F1355%2Ffiles%2FW80HE-PCR-Black-ANSI-US-PBT-Black.png%3Fv%3D1772142866&w=3840&q=75",
    "buyUrl": "https://wooting.io/configurator/wooting-80he?keycaps=none",
    "buyLabel": "Wooting 官方海外商店（規格待確認）",
    "specs": [
      "類型：霍爾效應磁軸有線鍵盤",
      "配列：80% ANSI US，具F列與方向鍵、無數字區",
      "鍵帽語言／材質：英文 Just Black 雙色射出 PBT 已預裝；keycaps=none 僅代表不另加購键帽",
      "軸體：原廠預裝 Lekker L60 v2；可調觸發、Rapid Trigger、0.1 mm 設定精度",
      "熱插拔：官方快速指南支援免焊拔換磁軸；相容軸依原廠規格，不等同一般 MX 軸通用",
      "連線：USB-C 有線，附 USB-C 至 USB-C 線及 USB-A 轉接頭",
      "回報率：最高 8000 Hz，Tachyon 模式配合 8K 掃描；主機與應用需負荷得起",
      "供電／續航：USB 主機供電、無無線電池續航；所查官方頁未列額定電壓／電流",
      "系統／軟體：Wootility 提供 Windows 10／11、macOS、Linux；網頁版需 Chrome 類瀏覽器，4組板載設定，配置完成不必常駐",
      "尺寸：查不到",
      "重量：790 g",
      "隨附配件：已裝鍵帽／軸體鍵盤、2m USB-C線、USB-A轉接頭、拔鍵／拔軸器、L60 v2／L45 v2備用軸與矽膠腳墊；PCR版不含鋅殼版攜行包"
    ],
    "description": "遊戲裡頻繁急停變向，可用 Wootility 微調觸發點並開啟快速觸發。美式英文 80% 有線款預裝 Lekker L60 v2 磁軸與黑色 PBT 鍵帽。",
    "descriptionSources": ["https://wooting.io/wooting-80he", "https://wooting.io/configurator/wooting-80he?keycaps=none"],
    "pros": [
      "8000 Hz回報／掃描、可調觸發與Rapid Trigger，設定範圍偏競技用途",
      "保留F列與方向鍵，英文PBT與軸體均已預裝",
      "Wootility可網頁設定、保存在板載，原廠提供四年有限保固"
    ],
    "cons": [
      "海外購買需另核國際運費、進口稅與退回維修成本，無已確認台灣保固",
      "只有有線英文配列；高回報率、極低觸發與SOCD需依電腦負荷及遊戲規則設定",
      "原廠有斷線／JST接點排查指南；初到貨宜測按鍵與連線，異常先找售後。LED不在四年保固範圍"
    ],
    "bestFor": "接受海外售後與英文配列，主要玩競技遊戲並願意自行調整觸發設定的人",
    "recommendation": "作海外高階磁軸參考而非台灣Top Pick。下单確認Summary仍為ANSI US、Black PCR ABS、Just Black PBT Pre-installed與L60 v2；一般打字可提高觸發門檻，競賽前確認SOCD規則，不將8K或0.1mm宣稱成所有人的必然優勢。",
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
      "checkedAt": "2026-09-01",
      "note": "實查官方所選Black PCR ABS／ANSI US／L60 v2新品及兩個價格歷史網站。RiverPrice B0DMPKS8NF列CA$43.41／2025-09-24，但不提供當年seller、新品及完整機殼配置，不能採異常低點；Prisjagt丹麥原頁列1699DKK且說曲線使用當時最便宜變體，不能確定是所選黑色PCR成品。找不到可驗證同版新品歷史低價；未用6437現價代替。海外歷史價格若日後確認，仍須另計國際運費、進口稅、電壓／插頭與台灣保固風險。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"80HE\" \"問題\"",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%2280HE%22%20%22%E5%95%8F%E9%A1%8C%22"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"80HE\" \"L60\" problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%2280HE%22%20%22L60%22%20problem"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Wooting 80HE\" problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Wooting%2080HE%22%20problem"
        }
      ]
    },
    "score": 89,
    "voltage": "USB 主機供電，原頁未標額定電壓／電流；附USB-C線與USB-A轉接，不附市電插頭／充電器。確認主機USB供電，不把接口外形當台灣市電規格。",
    "warranty": "官方海外四年有限保固，明示不含LED；未確認台灣保固，需依原廠跨境維修流程及往返運費條款。",
    "tags": [
      "電競推薦",
      "海外參考",
      "磁軸",
      "英文鍵帽",
      "80%",
      "8K回報率"
    ]
  },
  {
    "id": "keyboard-logitech-wave-keys",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "920-012313",
    "name": "Wave Keys 人體工學鍵盤（石墨灰中文注音）",
    "variantFamily": "Wave Keys",
    "type": "membrane",
    "rank": 22,
    "score": 83,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2290,
      "converted": 2290,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 920-012313 單件 NT$2,290，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面乾電池鍵盤無施工；弧形布局與整合腕托占桌深，需依手型及姿勢試用，不能保證改善疼痛。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/wave-keys-625900.jpg?v=1773593106&width=1220",
    "buyUrl": "https://store.logitech.tw/collections/%E7%84%A1%E7%B7%9A%E9%8D%B5%E7%9B%A4/products/wavekeys",
    "buyLabel": "羅技台灣旗艦店（920-012313）",
    "specs": [
      "類型：薄膜人體工學無線鍵盤，波浪布局與整合緩衝腕托",
      "配列：緊湊含數字區、Windows／Mac雙配置，三台Easy-Switch",
      "鍵帽語言／材質：台灣繁體中文注音；ABS鍵帽",
      "軸體：Plunger薄膜結構，觸發1.5 mm、總行程2.5 mm；一般鍵50 g、空白鍵55 g",
      "熱插拔：官方未標示可換軸，不視為機械式熱插拔",
      "連線：Bluetooth Low Energy與Logi Bolt USB接收器；最多三台裝置切換",
      "回報率：官方未標示Hz，不作高速電競延遲承諾",
      "供電／續航：2顆AAA電池，可自行更換；官方最長36個月依使用而異，非USB充電",
      "系統／軟體：Windows10/11、macOS11、Linux／ChromeOS；藍牙另支援iPadOS14、iOS14、Android9；Options+限Windows／macOS",
      "尺寸：高 218.9 x 寬 375.9 x 深 30.5 mm",
      "重量：含電池 750 g",
      "隨附配件：Logi Bolt USB接收器、使用者文件；電池依台灣新品包裝確認"
    ],
    "description": "輸入長篇中文又要核對報表，這把石墨灰注音鍵盤以波浪鍵面搭配掌托，仍保留數字區。可在三台裝置之間切換，支援 Windows 和 Mac。",
    "descriptionSources": ["https://support.logi.com/hc/en-001/articles/17176652037783-Specification-Wave-Keys", "https://store.logitech.tw/collections/%E7%84%A1%E7%B7%9A%E9%8D%B5%E7%9B%A4/products/wavekeys"],
    "pros": [
      "原生注音、數字區與三台Easy-Switch兼顧文書需求",
      "隨附Bolt接收器，也能直接連藍牙裝置",
      "2顆AAA可更換，官方最長36個月續航"
    ],
    "cons": [
      "整合腕托不能依個人桌深自由配置，少數作者覺得弧面與鍵距不合",
      "薄膜鍵感與未知回報率，不適合以此取代競技NKRO鍵盤",
      "已讀數字區、Mac特定布局與大手腕托反饋，症狀不同且未達六人兩站同問題"
    ],
    "bestFor": "想保留數字區、同時在桌機與筆電工作並願意試用波浪布局的文書使用者。",
    "recommendation": "人體工學辦公推薦：包含Bolt接收器及三機切換。先確認弧形配列、腕托邊緣與桌面高度適合手型；不是醫療矯正設備，鍵感也不是機械軸。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "人體工學",
      "薄膜",
      "注音鍵帽",
      "三機切換"
    ],
    "voltage": "2顆AAA乾電池依電池槽極性裝入；接收器接電腦USB，鍵盤不接台灣市電也不是USB充電式。",
    "warranty": "台灣官方網路旗艦店售後與技術客服；保固年限請以所購台灣SKU發票及官方條款確認。",
    "releaseDate": "2023-11-28",
    "historicalLow": {
      "status": "found",
      "amount": 1890,
      "currency": "TWD",
      "converted": 1890,
      "sourceUrl": "https://store.logitech.tw/collections/%E7%84%A1%E7%B7%9A%E9%8D%B5%E7%9B%A4/products/wavekeys",
      "sourceTitle": "羅技台灣旗艦店｜Logitech 920-012313",
      "evidenceSnippet": "2026-11-21 查核 羅技台灣旗艦店 商品 920-012313（Logitech 920-012313），同款新品公開單件價 NT$1,890，當時可下單。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限 Wave Keys 中文版單把，排除與滑鼠搭售或海外鍵帽版本。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"920-012313\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22920-012313%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"920-012313\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22920-012313%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-logitech-mx-keys-mini",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "920-010508",
    "name": "MX Keys Mini 石墨灰中文注音鍵盤",
    "variantFamily": "MX Keys Mini",
    "type": "scissor",
    "rank": 23,
    "score": 85,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2690,
      "converted": 2690,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 920-010508 單件 NT$2,690，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面無線鍵盤不需施工；USB-C僅充電，桌機若沒有藍牙需另購相容Bolt接收器。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/mx-keys-mini-368363.jpg?v=1770130977&width=1220",
    "buyUrl": "https://store.logitech.tw/products/keysmini",
    "buyLabel": "羅技台灣旗艦店（920-010508）",
    "specs": [
      "類型：低筒剪刀腳無線辦公鍵盤",
      "配列：精簡6排79鍵、無數字區；三台Easy-Switch",
      "鍵帽語言／材質：台灣繁體中文注音；鍵帽材質官方未標示",
      "軸體：Perfect Stroke剪刀腳，非機械軸；行程官方未標示",
      "熱插拔：不支援機械軸熱插拔，剪刀夾與鍵帽不可當一般MX軸拔換",
      "連線：Bluetooth Low Energy；相容Logi Bolt接收器但未隨附；USB-C不傳鍵盤資料",
      "回報率：官方未標示Hz，不與高速電競鍵盤直接比較",
      "供電／續航：1500 mAh內建充電電池，USB-C充電；背光開啟最長10天、關閉最長5個月，依使用而異",
      "系統／軟體：Windows10/11、macOS10.15、Linux、ChromeOS、iOS14、iPadOS14、Android8；Options+限Windows／macOS，FileVault開機前藍牙有登入限制",
      "尺寸：高 131.95 x 寬 295.99 x 深 20.97 mm",
      "重量：506.4 g",
      "隨附配件：USB-A轉USB-C充電線、使用者文件；不含Logi Bolt接收器"
    ],
    "description": "小桌面想把滑鼠拉近鍵盤，可用這把省去數字區的石墨灰注音鍵盤。六排 79 鍵採剪刀腳，藍牙能切換三台裝置，Bolt 接收器需另購。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/mx-keys-mini.920-010508", "https://store.logitech.tw/products/keysmini"],
    "pros": [
      "原生注音、低筒剪刀腳與感應式背光",
      "精簡79鍵可增加滑鼠活動空間",
      "三機切換並支援Options+辦公快捷"
    ],
    "cons": [
      "不含Bolt接收器，USB-C不能當有線鍵盤使用",
      "小方向鍵與缺數字區須適應，剪刀夾零件與維修不如可換軸機械鍵盤方便",
      "已讀少量連線與鍵帽損傷案例；不同情境分開，未達六人跨兩站同問題"
    ],
    "bestFor": "偏好筆電手感、桌面有限、平時不大量輸入數字且需要三機切換的文書工作者。",
    "recommendation": "原生注音、剪刀腳與智慧背光，適合想留出更多桌面空間的使用者。若桌機沒有藍牙，請把另購 Bolt 接收器的費用計入預算。需要數字鍵盤或 USB 有線輸入時請改選其他款式。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "剪刀腳",
      "注音鍵帽",
      "三機切換"
    ],
    "voltage": "內建1500mAh電池、USB-C充電；官方所查頁未列輸入電壓／電流，不以接頭型式推定充電器功率。",
    "warranty": "台灣官方1年有限硬體保固；保留發票向Logitech台灣客服申請，拆鍵維修前先洽原廠。",
    "releaseDate": "2021-11-01",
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
      "note": "已查完整SKU與飛比、BigGo原列表；2661為當时條件折扣而無歷史日期，YR0084低價未鎖鍵帽語言，白色及套組/配件不混用。未取得同版本有日期史低，現價2990不等於史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"920-010508\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22920-010508%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"920-010508\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22920-010508%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-keychron-k3-max",
    "category": "keyboard",
    "brand": "Keychron",
    "model": "KBKCK3MQ1T",
    "name": "K3 Max 復古白光熱插拔矮紅軸注音鍵盤",
    "variantFamily": "K3 Max",
    "type": "mechanical",
    "rank": 24,
    "score": 82,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 3088,
      "converted": 3088,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 原頁復古色矮紅軸 KBKCK3MQ1T 已售罄，未將其他軸體售價移用。 保留先前參考價 TWD 3,088，購前請先確認供貨與實際金額。",
      "basis": "retailer_current",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面成品鍵盤不需施工；下單以本選定白光熱插拔紅軸SKU為準，勿套同SKU他通路非熱插拔標示。"
    },
    "image": "https://www.keychron.com.tw/cdn/shop/files/K3MQ1T-CN_81247ba9-f27d-4648-ac31-240993019826.jpg?v=1750833069&width=1214",
    "buyUrl": "https://www.keychron.com.tw/products/keychron-k3-max-qmk-via-wireless-custom-mechanical-keyboard?variant=46960807969027",
    "buyLabel": "Keychron 官方（同版本已售完）",
    "specs": [
      "類型：低矮機械式三模鍵盤",
      "配列：75% ANSI 84鍵，無數字區",
      "鍵帽語言／材質：繁體中文注音，LSA矮軸PBT雙色注塑、不透光",
      "軸體：Gateron矮軸MX 2.0紅軸，線性；非光軸",
      "熱插拔：依所選KBKCK3MQ1T官方選項為熱插拔，限相容Gateron矮機械軸；舊正文與他通路同SKU說明矛盾，購前再確認",
      "連線：2.4GHz、Bluetooth 5.1可記憶3台、USB-C有線",
      "回報率：2.4GHz及有線1000 Hz，藍牙90 Hz",
      "供電／續航：1550 mAh充電電池，關背光最長78小時（實驗室）；白背光開啟續航未獨立標示，不套RGB40小時",
      "系統／軟體：macOS／Windows／Linux，QMK／VIA；自定義需線連接及對應白背光JSON",
      "尺寸：查不到",
      "重量：525 g",
      "隨附配件：官方明示Mac／Windows替換鍵帽及額外Esc、Enter；其餘配件以此SKU出貨清單確認"
    ],
    "description": "偏愛低鍵身的線性手感，復古注音 75% 款配 Gateron 矮紅軸，可熱插拔相容矮軸。三模連線方便換機，白色背光從鍵帽間透出，鍵帽本身不透光。",
    "descriptionSources": ["https://www.keychron.com.tw/products/keychron-k3-max-qmk-via-wireless-custom-mechanical-keyboard?variant=46960807969027"],
    "pros": [
      "原生注音PBT與低矮線性機械手感",
      "有線及2.4GHz均1000Hz，另可藍牙三機切換",
      "QMK／VIA可重映射，提供相容矮軸更換選項"
    ],
    "cons": [
      "白光不透字；VIA需有線及對應JSON，已有少量辨識／設定抱怨",
      "相同SKU他通路有非熱插拔標示，不能只憑型號省略選版核對",
      "已讀K3Max複鍵個案集中於Reddit或版本不明；未證成本白光红軸跨站六人同問題"
    ],
    "bestFor": "想由筆電轉低矮機械、需要注音與三機切換，又保留有線或2.4GHz遊戲連線的人。",
    "recommendation": "輕薄可自定義推薦：原生注音與三模，NT$3,088 為先前參考價；先確認所選白光紅軸的熱插拔版本，再評估VIA設定成本與不透字鍵帽。",
    "tags": [
      "台灣通路",
      "辦公推薦",
      "電競推薦",
      "矮軸",
      "注音鍵帽",
      "三模"
    ],
    "voltage": "1550mAh內建電池、USB-C充電／有線；所查官方頁未列輸入V/A，不由接頭猜充電器額定功率。",
    "warranty": "台灣官方保固；依購買憑證與官方保固政策辦理，改軸或刷韌體前先確認適用版本與條件。",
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
      "checkedAt": "2026-09-01",
      "note": "已讀官方及飛比、BigGo價格；燦坤同SKU非熱插拔、酷澎2888缺貨、東森2958跳轉失敗均不採。其他當時列表無可核歷史日期，3088現價不是史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"KBKCK3MQ1T\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22KBKCK3MQ1T%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"KBKCK3MQ1T\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22KBKCK3MQ1T%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-asus-tuf-k3-gen-ii",
    "category": "keyboard",
    "brand": "ASUS",
    "model": "TUF GAMING K3 Gen II",
    "name": "TUF Gaming K3 Gen II 光學青軸鍵盤（黑色中文）",
    "variantFamily": "TUF Gaming K3 Gen II",
    "type": "optical",
    "rank": 25,
    "score": 82,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 2490,
      "converted": 2490,
      "basis": "retailer_current",
      "confidence": "2026-12-09 核對原商品主區公開價與供貨條件",
      "note": "2026-12-09 PChome 同TUF GAMING K3 Gen II公開價NT$2,490，未另扣個人券、點數與信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "有線桌面键盤無施工，需USB Type-A介面及足夠線路空間；防護與可拆上蓋不等同可以浸水。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DCBE2GA900HGRK6/000001_1787184716.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBE2G-A900HGRK6",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "類型：有線光學機械式電競鍵盤；不是傳統Cherry機械青軸",
      "配列：96%緊湊97鍵，保留數字區；數字0鍵縮短需適應",
      "鍵帽語言／材質：台灣繁體中文注音；ABS雙色注塑鍵帽",
      "軸體：光學青軸有聲段落手感；官方稱Optical-Mechanical RGB",
      "熱插拔：官方未標示可任意換軸；可拆上蓋／鍵帽不等於熱插拔",
      "連線：USB 2.0 Type-A有線，2公尺橡膠線",
      "回報率：1000 Hz，N-Key Rollover；F1–F8可編程",
      "供電／續航：USB匯流排供電、無電池；官方未標示輸入V／A，不需另接市電",
      "系統／軟體：官方列Windows11、Armoury Crate，支援Aura Sync與逐鍵RGB",
      "尺寸：查不到",
      "重量：含線 1008 g",
      "隨附配件：鍵盤、快速使用指南、保固手冊"
    ],
    "description": "想聽到明顯的按鍵聲又需要數字區，黑色注音版採有聲段落光學青軸。96% 有線鍵盤把 97 鍵排得更緊密，常按數字 0 的人需適應較短的鍵帽。",
    "descriptionSources": ["https://www.asus.com/tw/accessories/keyboards/tuf-gaming/tuf-gaming-k3-gen-ii/techspec/", "https://24h.pchome.com.tw/prod/DCBE2G-A900HGRK6"],
    "pros": [
      "1000Hz、NKRO與逐鍵RGB，功能定位清楚",
      "96%仍有數字區，較全尺寸節省橫向空間",
      "PChome台灣新品與原廠兩年保固雙向收送"
    ],
    "cons": [
      "光學青軸敲擊聲明顯，不適合要求安靜的共同辦公室",
      "數字0與方向鍵的緊湊排列需重新適應，已有單一使用者誤按反饋",
      "官方三軸尺寸未標順序，未自行猜長寬高；有線與約1公斤含線重量不便攜"
    ],
    "bestFor": "想要數字區、光學青軸與明確NKRO能力，且能接受有線及敲擊聲的遊戲桌面。",
    "recommendation": "中階電競推薦：2490元取得1000Hz與NKRO，比單純RGB薄膜款更適合複鍵輸入。先試青軸聲音與短0鍵；Armoury Crate自訂功能依Windows相容性確認。",
    "tags": [
      "台灣公司貨",
      "電競推薦",
      "光學軸",
      "注音鍵帽",
      "1000Hz",
      "96%配列"
    ],
    "voltage": "USB供電，使用相容電腦USB Type-A連接；官方未明列輸入電壓／電流，不將接口外型當成額外供電保證。",
    "warranty": "台灣PChome選定新品列原廠2年保固、雙向收送與0800-093-456服務；保留購買證明。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2490,
      "currency": "TWD",
      "converted": 2490,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DCBE2G-A900HGRK6",
      "sourceTitle": "Lowcast 比價趨勢：PChome ASUS 華碩 TUF GAMING K3 Gen II 機械式電競鍵盤｜光學青軸",
      "evidenceSnippet": "Lowcast 同刊登 DCBE2G-A900HGRK6 逐日價格於 2026-11-14 收在 NT$2,490。同日 PChome 同 SKU 原商品公開價格相同，API Qty 2。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-15",
      "note": "依同型號台灣新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"TUF GAMING K3 Gen II\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22TUF%20GAMING%20K3%20Gen%20II%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"TUF GAMING K3 Gen II\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22TUF%20GAMING%20K3%20Gen%20II%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBE2G-A900HGRK6",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "keyboard-logitech-mx-mechanical-tactile",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "920-010763",
    "name": "MX Mechanical 全尺寸石墨灰中文靜音觸感鍵盤",
    "variantFamily": "MX Mechanical 全尺寸",
    "type": "mechanical",
    "rank": 26,
    "score": 86,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 3590,
      "converted": 3590,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 920-010763 單件 NT$3,590，兩次核對所選版本與購買按鈕，未計個人折價券或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面完整鍵盤無須施工；以藍牙或隨附Logi Bolt接收器連接相容主機，USB-C線用於充電，掌托另購。"
    },
    "image": "https://store.logitech.tw/cdn/shop/products/mx-mechanical-776971.jpg?v=1770953055&width=1220",
    "buyUrl": "https://store.logitech.tw/products/mechanical",
    "buyLabel": "羅技台灣旗艦店（920-010763）",
    "specs": [
      "類型：低筒機械式無線辦公鍵盤",
      "配列：全尺寸中文QWERTY，保留數字鍵區",
      "鍵帽語言／材質：原生繁體中文注音；所查官方頁未明示鍵帽塑料材質",
      "軸體：靜音觸感茶軸，低筒機械鍵總行程3.2 mm",
      "熱插拔：官方未標示支援，不自行拆換軸體",
      "連線：Bluetooth Low Energy或Logi Bolt USB接收器；Easy-Switch切換3裝置，最遠10 m依環境",
      "回報率：所查官方頁未標示Hz",
      "供電／續航：內建1500 mAh鋰電池、USB-C充電；官方目前標開背光最長10天、關閉背光最長10個月，依使用情況；額定電壓／電流未標示",
      "系統／軟體：Windows 10／11、macOS 10.15、iOS／iPadOS 14、Android 8、Linux、ChromeOS以上；Options+供Windows／macOS，Flow須搭配相容滑鼠",
      "尺寸：高 131.55 x 寬 433.85 x 深 26.1 mm",
      "重量：828 g",
      "隨附配件：Logi Bolt接收器、USB-A轉USB-C充電線、使用者文件；掌托未列隨附"
    ],
    "description": "在共用辦公室想保留機械軸段落感又減少敲鍵聲，可選低筒靜音觸感茶軸。石墨灰全尺寸注音鍵盤有獨立數字區，能透過藍牙或 Bolt 連線。",
    "descriptionSources": ["https://www.logitech.com/zh-tw/shop/p/mx-mechanical.920-010763", "https://store.logitech.tw/products/mechanical"],
    "pros": [
      "全尺寸數字區與原生注音",
      "三裝置切換、隨附Logi Bolt",
      "近接感應及環境光背光，支援Options+"
    ],
    "cons": [
      "充電線不等同有線輸入；不支援舊Unifying接收器",
      "低筒茶軸仍可能有彈簧音、鍵高不一定合每種手型",
      "本批有鍵帽打油、連線不穩與單鍵失效各別回報；不同症狀與Mini版本分開後未達同問題六人跨站門檻"
    ],
    "bestFor": "需要數字區、中文輸入與三裝置切換，偏好機械段落感的辦公使用者。",
    "recommendation": "全尺寸注音鍵盤附 Bolt 接收器。選購前可試打確認鍵高與段落感，再確認公司電腦能否安裝 Options+。若需要 USB 有線輸入，請另選支援有線連線的型號。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "注音鍵帽",
      "低筒茶軸",
      "多裝置切換"
    ],
    "voltage": "內建1500 mAh可充電鋰電池，USB-C充電；官方所查頁未標額定輸入電壓／電流，不從USB接頭推算。",
    "warranty": "台灣官方1年有限硬體保固；保留購買證明並洽Logitech台灣客服。",
    "releaseDate": "2022-07-06",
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
      "note": "完整920-010763於飛比查無可信歷史價，BigGo查詢出現2025/6舊索引3506順發但原頁無法還原，不以搜尋摘要採價。已讀飛比品名列表良興白光茶4530只是當時價格、無日期曲線；Mini3620與配件／二手不同品排除。沒有可驗證同型號同規格的歷史低價，現價3990不推為史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"920-010763\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22920-010763%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"920-010763\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22920-010763%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-logitech-g915-x-wired-tactile",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "920-012948",
    "name": "G915 X 有線黑色觸感軸中文鍵盤",
    "variantFamily": "G915 X 有線",
    "type": "mechanical",
    "rank": 27,
    "score": 86,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 3990,
      "converted": 3990,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同920-012948／SKU 920-012948（觸感軸）主商品區公開NT$3,990與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面完整鍵盤無需施工；連接相容USB主機使用，掌托與其他促銷贈品依標示另核。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/Low_Resolution_JPG-G915XCordedTOPCarbonCHT.jpg?v=1761494813&width=1220",
    "buyUrl": "https://store.logitech.tw/products/g915x-wired?variant=41731531178007",
    "buyLabel": "羅技台灣旗艦店（920-012948）",
    "specs": [
      "類型：低筒機械式有線電競鍵盤",
      "配列：全尺寸中文配置，獨立多媒體滾輪與左側G鍵",
      "鍵帽語言／材質：原生繁體中文注音；PBT二色成形鍵帽、鋁合金上蓋",
      "軸體：低筒觸感軸，約45 g、觸發1.3 mm、總行程3.2 mm",
      "熱插拔：官方未標示支援，不自行拔换軸",
      "連線：USB 2.0有線；非LIGHTSPEED／藍牙版",
      "回報率：官方最短回報間隔1 ms（等於1000 Hz）",
      "供電／續航：USB有線供電、不需充電；官方所查頁未標輸入電壓／電流",
      "系統／軟體：Windows 10、macOS 12以上；Logitech G HUB，自訂按鍵及RGB燈效",
      "尺寸：查不到",
      "重量：1040 g",
      "隨附配件：USB-A轉USB-C 1.8 m線、使用者文件；不含掌托"
    ],
    "description": "遊戲時用左側 G 鍵執行常用指令，右手轉動獨立滾輪調整音量。黑色全尺寸有線款採低筒觸感軸和繁中注音 PBT 鍵帽，保留數字區。",
    "descriptionSources": ["https://support.logi.com/hc/en-ph/articles/25605873768343-Specification-G915-X", "https://store.logitech.tw/products/g915x-wired?variant=41731531178007"],
    "pros": [
      "原生注音與PBT二色鍵帽",
      "低筒觸感、1ms有線回報",
      "全尺寸數字區與獨立多媒體操作"
    ],
    "cons": [
      "只有USB有線；不能把LIGHTSPEED功能套到此款",
      "官方兩頁的高度／深度標籤對調，完整尺寸暫列查不到",
      "已讀有線版少量印刷錯字與RGB控制案例；無線版連點不混算，未達同問題跨站門檻"
    ],
    "bestFor": "偏好低筒觸感、保留數字区且桌機以有線遊戲為主的人。",
    "recommendation": "低筒有線電競推薦：3990元具中文PBT與觸感軸；與無線G915 X分開選購。預留左側快捷鍵操作距離，若精準量桌位需先向台灣官方確認尺寸軸序。",
    "tags": [
      "台灣公司貨",
      "電競推薦",
      "注音鍵帽",
      "低筒機械軸",
      "USB有線"
    ],
    "voltage": "USB有線供電；官方所查頁未標額定輸入電壓／電流，不由USB接頭推測供電數字。",
    "warranty": "台灣官方2年有限硬體保固；保留發票向Logitech台灣客服申請，拆機／換軸前先洽原廠。",
    "releaseDate": "2024-09-17",
    "historicalLow": {
      "status": "found",
      "amount": 3990,
      "currency": "TWD",
      "converted": 3990,
      "sourceUrl": "https://store.logitech.tw/products/g915x-wired?variant=41731531178007",
      "sourceTitle": "羅技台灣網路旗艦店｜G915 X 有線黑色中文觸感軸（920-012948）",
      "evidenceSnippet": "2026-12-04 至 2026-12-28 間，19 個不同日期的旗艦店原頁記錄顯示 G915 X 有線黑色中文觸感軸 920-012948 單件由 NT$5,490 降至 NT$3,990，可加入購物車。",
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
          "query": "\"920-012948\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22920-012948%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"920-012948\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22920-012948%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-logitech-pro-x-tkl-rapid",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "920-013257",
    "name": "PRO X TKL RAPID 桃紅磁軸中文鍵盤",
    "variantFamily": "PRO X TKL RAPID",
    "type": "magnetic",
    "rank": 28,
    "score": 88,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 4490,
      "converted": 4490,
      "basis": "retailer_current",
      "confidence": "2026-12-22 核對原商品主區公開價與供貨條件",
      "note": "羅技台灣旗艦店 920-013257 單件 NT$4,490，未扣個人優惠、點數與信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面完整鍵盤無需施工；連接相容USB主機使用，掌托與其他促銷贈品依標示另核。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/Low_Resolution_JPG-ProXTKLRAPIDMAGENTAFOBCHT.jpg?v=1761494813&width=1220",
    "buyUrl": "https://store.logitech.tw/products/proxtklrapid?country=TW&currency=TWD&variant=41831729889303",
    "buyLabel": "羅技台灣旗艦店（920-013257）",
    "specs": [
      "類型：磁性類比軸有線電競鍵盤",
      "配列：TKL無數字區，獨立多媒體滾輪與遊戲模式",
      "鍵帽語言／材質：桃紅原生繁體中文注音；官方所查頁未標鍵帽材質",
      "軸體：磁性類比軸約35 g，支援可調觸發、Rapid Trigger與多點動作",
      "熱插拔：官方未標示，不視為通用MX軸可换",
      "連線：USB 2.0有線；無藍牙或LIGHTSPEED",
      "回報率：官方最短回報間隔1 ms（等於1000 Hz）",
      "供電／續航：USB有線供電；額定輸入电壓／电流所查頁未標示",
      "系統／軟體：Windows 10以上、G HUB／KEYCONTROL，3組板載設定；競技遊戲需依規則調整快速觸發／多動作",
      "尺寸：高 38 x 寬 357 x 長 150 mm",
      "重量：1010 g",
      "隨附配件：USB-A轉USB-C線（約1.8 m）、文件；促銷贈腕托限送完，非固定標準配件"
    ],
    "description": "想在同一顆按鍵上安排不同深度的遊戲動作，可調整磁性類比軸並啟用快速觸發。桃紅色繁中注音 TKL 鍵盤採 USB 有線連接，另有媒體滾輪。",
    "descriptionSources": ["https://support.logi.com/hc/en-ca/articles/23628794895383-Specification-PRO-X-TKL-RAPID", "https://store.logitech.tw/products/proxtklrapid?country=TW&currency=TWD&variant=41831729889303"],
    "pros": [
      "原生注音的磁性類比軸完整成品",
      "可調觸發與Rapid Trigger、1ms回報",
      "TKL及板載設定兼顧滑鼠空間"
    ],
    "cons": [
      "仅USB有線，不含數字區",
      "已讀RGB偶爾熄滅、設定保存與個別不辨識案例，各症狀分開未達六人跨兩站",
      "極低觸發需適應，特殊多動作依遊戲規則使用；贈掌托不是固定配件"
    ],
    "bestFor": "希望原生注音磁軸、以Windows桌機競技遊戲為主並願意調整觸發參數的人。",
    "recommendation": "磁軸電競推薦：4490元的台灣桃紅SKU含完整鍵帽與線材。先保守設觸發深度，再按遊戲規則調整快速觸發；辦公大量數字輸入或要無線者宜看其他款。",
    "tags": [
      "台灣公司貨",
      "電競推薦",
      "注音鍵帽",
      "磁軸",
      "USB有線"
    ],
    "voltage": "USB有線供電；官方所查頁未標額定輸入電壓／電流，不由USB接頭推測供電數字。",
    "warranty": "台灣官方2年有限硬體保固；保留發票向Logitech台灣客服申請，拆機／換軸前先洽原廠。",
    "releaseDate": "2024-12-17",
    "historicalLow": {
      "status": "found",
      "amount": 3990,
      "currency": "TWD",
      "converted": 3990,
      "sourceUrl": "https://store.logitech.tw/products/proxtklrapid?country=TW&currency=TWD&variant=41831729889303",
      "sourceTitle": "羅技台灣網路旗艦店｜PRO X TKL RAPID 桃紅中文磁軸鍵盤（920-013257）",
      "evidenceSnippet": "2026-11-02 及 11-03 的旗艦店原頁記錄均顯示 PRO X TKL RAPID 桃紅中文磁軸鍵盤（920-013257）單件由 NT$6,490 降至 NT$3,990，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "採台灣旗艦店同色同料號新品的歷日折扣，未計個人券、點數、刷卡回饋或贈品折價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"920-013257\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22920-013257%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"920-013257\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22920-013257%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-logitech-g515-lightspeed-tkl-tactile",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "920-012578",
    "name": "G515 LIGHTSPEED TKL 黑色中文 GL 茶軸完整鍵盤",
    "rank": 29,
    "budget": "premium",
    "channel": "tw",
    "type": "mechanical",
    "variantFamily": "G515 LIGHTSPEED TKL",
    "topPick": false,
    "price": {
      "amount": 2690,
      "currency": "TWD",
      "converted": 2690,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同920-012578／SKU 920-012578（黑）主商品區公開NT$2,690與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "installation": {
      "status": "not_stated",
      "note": "完整成品鍵盤，無到府安裝；確認桌面空間、USB連接埠及作業系統。"
    },
    "image": "https://store.logitech.tw/cdn/shop/files/Low_Resolution_JPG-G515LightspeedTKLTOPMidnightBlackCHT.jpg?v=1773646374",
    "buyUrl": "https://store.logitech.tw/products/g515-lightspeed-tkl",
    "buyLabel": "羅技台灣旗艦店（920-012578）",
    "specs": [
      "類型：三模薄型機械鍵盤，完整成品",
      "配列：TKL 無數字鍵區，保留 F 列與方向鍵",
      "鍵帽語言／材質：繁體中文注音；薄型雙色 PBT 鍵帽",
      "軸體：GL 薄型觸感茶軸，觸發力 45 g、觸發點 1.3 mm、總行程 3.2 mm",
      "熱插拔：官方未標示，不按可換軸設計採購",
      "連線：LIGHTSPEED 2.4 GHz 接收器、Bluetooth、USB-C 有線資料",
      "回報率：台灣官方未標示；通路圖示 LIGHTSPEED 1 ms 仍待原廠確認，USB／藍牙未知",
      "供電／續航：USB-C 充電、內建鋰聚合物電池；最長 36 小時，依燈效與使用條件而異；額定電壓／電流未標示",
      "系統／軟體：USB-A 連接 Windows 10+／macOS 12+；Bluetooth 另支援 ChromeOS、Android 4.3+、iOS 10+；G HUB 可設定 KEYCONTROL 與 LIGHTSYNC RGB",
      "尺寸：高 22 x 寬 150 x 長 368 mm",
      "重量：880 g",
      "隨附配件：1.8 m USB-A to USB-C 充電／資料線、USB 無線接收器、USB 延長線、文件"
    ],
    "description": "偏好輕薄鍵身和清楚段落感，這把黑色注音 TKL 鍵盤採 GL 薄型茶軸。保留功能列與方向鍵，可在 LIGHTSPEED 無線、藍牙及 USB 有線間選擇。",
    "descriptionSources": ["https://www.logitechg.com/zh-tw/shop/p/g515-tkl-wireless-keyboard.920-012578", "https://store.logitech.tw/products/g515-lightspeed-tkl"],
    "pros": [
      "中文注音與雙色 PBT 鍵帽，薄型 TKL 留出滑鼠空間",
      "LIGHTSPEED、藍牙及 USB 有線可依設備切換",
      "G HUB 自訂按鍵與 RGB，台灣通路有 2 年有限硬體保固"
    ],
    "cons": [
      "無數字區，大量數字輸入需評估工作習慣",
      "無已核實熱插拔承諾，購前先試 GL 觸感軸",
      "最長 36 小時需依燈效與使用條件看待，不能套用不同設定的續航",
      "已讀LIGHTSPEED多位連點／chatter候選，但多數未能核對920-012578中文茶軸，且同症狀未跨兩原站；有線G515與G915不混算。"
    ],
    "bestFor": "想要中文薄型茶軸、無線遊戲與日常辦公共用的 TKL 使用者",
    "recommendation": "在需要中文鍵帽、低機身與三模連線時具吸引力；先確認習慣短行程與沒有數字區，若偏好磁軸、可換軸或長時間全亮燈使用，應比較其他取向。",
    "releaseDate": "2024-07-25",
    "historicalLow": {
      "status": "found",
      "amount": 2690,
      "currency": "TWD",
      "converted": 2690,
      "sourceUrl": "https://store.logitech.tw/products/g515-lightspeed-tkl",
      "sourceTitle": "羅技台灣網路旗艦店｜G515 LIGHTSPEED TKL 黑色中文 GL 茶軸（920-012578）",
      "evidenceSnippet": "2026-12-04 至 2026-12-28 間，20 個不同日期的旗艦店原頁記錄顯示 G515 LIGHTSPEED TKL 黑色中文 GL 茶軸 920-012578 單件由 NT$4,490 降至 NT$2,690，可加入購物車。",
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
          "platform": "PTT",
          "query": "site:ptt.cc \"920-012578\" 問題",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22920-012578%22%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"920-012578\" 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22920-012578%22%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "score": 88,
    "voltage": "USB-C 充電／有線資料，內建鋰聚合物電池；額定供電電壓／電流官方未標示，依原廠線材接電腦 USB 使用",
    "warranty": "台灣羅技 Logi 網路旗艦店新品；2 年有限硬體保固",
    "tags": [
      "中文鍵帽",
      "薄型茶軸",
      "三模連線",
      "電競推薦",
      "辦公推薦"
    ]
  },
  {
    "id": "keyboard-keychron-k2-he-special-black",
    "category": "keyboard",
    "brand": "Keychron",
    "model": "KBKCK2HF1",
    "name": "K2 HE 黑木特仕版英文星雲磁軸鍵盤",
    "variantFamily": "K2 HE 特仕版",
    "type": "magnetic",
    "rank": 30,
    "score": 80,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 3990,
      "converted": 3990,
      "basis": "retailer_current",
      "confidence": "2026-12-26 核對原刊登型號、選定版本、售價與供貨",
      "note": "2026-12-26 Keychron 台灣官方商店 KBKCK2HF1 黑色木飾特仕版有現貨，原價 4,990 元，特價 3,990 元。"
    },
    "installation": {
      "status": "not_stated",
      "note": "完整成品無須到府施工；使用相容USB主機或無線接收器／藍牙，Launcher設定須以USB線連接。"
    },
    "image": "https://www.keychron.com.tw/cdn/shop/files/Keychron-K2-HE-75-Percent-Layout-Wireless-Magnetic-Switch-Custom-Keyboard-Special-Edition-Wooden-Black-RGB-Backlight-Double-Shot-PBT-Keycaps.jpg?v=1760595199&width=1214",
    "buyUrl": "https://www.keychron.com.tw/products/keychron-k2-he-wireless-magnetic-switch-keyboard?variant=46813890674947",
    "buyLabel": "Keychron 台灣官方商店",
    "specs": [
      "類型：75%三模磁軸鍵盤，黑木飾邊特仕完整成品，非全木TMR新版",
      "配列：ANSI 75%，保留F列與方向鍵，無數字鍵區",
      "鍵帽語言／材質：原生英文；OSA高度PBT二色成形、不透光；可索取注音貼紙但不是原生注音鍵帽",
      "軸體：Gateron雙軌星雲Nebula磁軸；0.2–3.8 mm可調觸發、0.1 mm精度，Rapid Trigger與最多4動作DKS",
      "熱插拔：僅相容指定Gateron雙軌磁軸；不能套用KS-20、磁玉Jade或一般機械軸",
      "連線：USB有線、2.4 GHz、Bluetooth 5.2；藍牙可切換3裝置",
      "回報率：USB／2.4 GHz 1000 Hz；藍牙125 Hz",
      "供電／續航：4000 mAh可充電鋰電池；官方實驗條件關背光最長110小時，依使用條件不同；USB-C充電額定電壓／電流未標示",
      "系統／軟體：macOS／Windows、QMK；Keychron Launcher須接USB線並用Chrome／Opera／Edge；Snap Click等方向鍵優先功能須遵守遊戲規則",
      "尺寸：長 320.5 x 寬 126.7 x 高 40.7 mm（後高；含鍵帽）；前高 30.1 mm",
      "重量：965 g（約）",
      "隨附配件：已核USB-A轉USB-C線與額外Mac／Windows鍵帽；其餘包裝清單圖片未逐件確認，購前洽台灣官方"
    ],
    "description": "日常打字和遊戲想用不同觸發深度，黑木特仕版可在 0.2 至 3.8 公釐間調整星雲磁軸。75% 英文鍵盤支援三模連線，鍵帽沒有注音印字。",
    "descriptionSources": [
      "https://www.keychron.com.tw/products/keychron-k2-he-wireless-magnetic-switch-keyboard?variant=46813890674947"
    ],
    "pros": [
      "三模連線、USB與2.4GHz均1000Hz",
      "可調觸發與Rapid Trigger／DKS",
      "PBT鍵帽與木飾邊外觀，台灣官網可售"
    ],
    "cons": [
      "英文不透光鍵帽；索取注音貼紙不等於原生注音",
      "只支援特定雙軌磁軸，Launcher設定仍需USB線",
      "Reddit與2024 Kickstarter均有多位K2 HE按鍵失效／卡键原始回報；多數未核木特仕ANSI／Nebula，不能斷言本SKU達門檻或現售版全部修復",
      "退換貨期限內宜逐鍵及三種連線模式測試；台灣保固換特仕版不保證同外觀"
    ],
    "bestFor": "需要75%三模磁軸、接受英文鍵帽與早期家族品質風險，願意逐鍵驗收的玩家。",
    "recommendation": "這款三模磁軸鍵盤採木飾邊、PBT 鍵帽，可調整觸發深度。考量同系列早期的品質回報，推薦順位較保守。先確認退換貨與台灣維修流程，對可靠性風險敏感者優先比較其他款。",
    "tags": [
      "台灣官方通路",
      "電競推薦",
      "75%配列",
      "磁軸",
      "英文鍵帽"
    ],
    "voltage": "內建4000 mAh鋰電池與USB-C充電；所查官方頁未標額定輸入電壓／電流，不由接口自行推算。",
    "warranty": "Keychron台灣官網一般產品12個月保固，鍵帽3個月；製造瑕疵可能以零件更換處理，特仕版換貨不保證相同外觀。需留購買證明、圖片／影片，洽support@keychron.com.tw。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3990,
      "currency": "TWD",
      "converted": 3990,
      "sourceUrl": "https://www.keychron.com.tw/products/keychron-k2-he-wireless-magnetic-switch-keyboard?variant=46813890674947",
      "sourceTitle": "Keychron 台灣｜K2 HE 黑木特仕版英文鍵盤（KBKCK2HF1）",
      "evidenceSnippet": "Keychron 台灣官網 KBKCK2HF1（選項 46813890674947）2026-11-02 列 NT$4,490，11-03、11-04 降至 NT$3,990 且有貨。12-13 至 12-28 間另有 16 天的同款單件報價為 NT$3,990。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-12-30",
      "note": "限黑色木飾、英文鍵帽、Gateron 雙軌星雲磁軸，排除白色版、標準鋁框與全木版。未計訂閱折價券或加購優惠。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"KBKCK2HF1\" site:reddit.com problem",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22KBKCK2HF1%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "query": "\"KBKCK2HF1\" site:mobile01.com 問題",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22KBKCK2HF1%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-logitech-pro-x2-rapid",
    "category": "keyboard",
    "brand": "Logitech",
    "model": "920-014090",
    "name": "PRO X2 RAPID 黑色美國英文 KS-20 磁軸TKL有線鍵盤",
    "type": "magnetic",
    "variantFamily": "Logitech PRO X2 RAPID",
    "rank": 31,
    "score": 89,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 7290,
      "converted": 7290,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 羅技台灣旗艦店同920-014090／SKU 920-014090（黑）主商品區公開NT$7,290與主加入購物車可用；未扣會員券、信用卡、點數或套組折算。"
    },
    "image": "https://cdn.shopify.com/s/files/1/0568/7787/5223/files/High_Resolution_PNG-PRO_X2_Rapid_Black_TOP_DOWN_US_WH_1500x1500px_1.jpg?v=1789981115",
    "buyUrl": "https://store.logitech.tw/products/pro-x2-rapid?variant=45519401353239",
    "buyLabel": "羅技台灣旗艦店（920-014090）",
    "installation": {
      "status": "not_stated",
      "note": "自行USB連接與軟體設定；不含到府施工。"
    },
    "specs": [
      "類型：霍爾磁性類比完整成品鍵盤，黑色920-014090",
      "配列：TKL無數字區、OLED與滾輪；美國QWERTY",
      "鍵帽語言／材質：原生美國英文，Doubleshot PBT；不是中文注音版",
      "軸體：Logitech KS-20 POM 磁性類比線性軸；原廠預潤、觸發0.1–4mm、0.05mm增量，30±10g",
      "熱插拔：附軸體拔除器且支援可換軸；第三方磁軸的極性／校準相容性未有完整官方保證",
      "連線：USB有線、USB2.0；非LIGHTSPEED無線鍵盤",
      "回報率：掃描與USB輪詢率最高8000Hz；不直接等同所有遊戲端到端延遲",
      "供電／續航：USB供電，無內建無線電池；額定V/A未標示",
      "系統／軟體：Windows10以上、macOS12以上；G HUB進階設定，OLED可調觸發／Rapid Trigger／SOCD；使用前查遊戲規章",
      "尺寸：高 38 x 寬 363 x 深 143 mm",
      "重量：查不到",
      "隨附配件：矽膠掌托、USB-A轉USB-C資料線、4顆備用鍵帽、軸體／鍵帽拔除器及文件"
    ],
    "description": "想在鍵盤上查看設定並用滾輪操作，黑色美式英文 TKL 款配有 OLED 螢幕。預潤 KS-20 線性磁軸可更換，USB 有線回報率最高 8000 Hz。",
    "descriptionSources": ["https://www.logitechg.com/zh-tw/shop/p/pro-x2-rapid", "https://store.logitech.tw/products/pro-x2-rapid?variant=45519401353239"],
    "pros": [
      "KS-20細部觸發與快速重置調整",
      "OLED可直接調整主要設定",
      "雙射PBT、掌托及2年台灣有限硬體保固"
    ],
    "cons": [
      "7290價格高且是英文鍵帽",
      "重量原廠可讀表未列，搬運比較保留缺口",
      "第三方磁軸不能僅憑能插入就當相容；SOCD受遊戲規章限制"
    ],
    "bestFor": "希望在鍵盤上調整磁軸觸發、接受英文TKL配列與有線連接的競技玩家。",
    "recommendation": "PRO磁軸世代升級參考；先確認英文配列、遊戲對SOCD的規定和G HUB安裝權限，再評估OLED及8K是否實際用得到。",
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
      "note": "已讀台灣官店920-014090黑色7290及exact-model史低／價格搜尋；歐洲229.99歐元、海外跨產品生態系組合折扣不同市場與條件，不能當本SKU台灣歷史最低。"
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
          "query": "site:reddit.com \"PRO X2 RAPID\" \"920-014090\" (problem OR issue OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22PRO%20X2%20RAPID%22%20%22920-014090%22%20%28problem%20OR%20issue%20OR%20failure%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"PRO X2 RAPID\" \"920-014090\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PRO%20X2%20RAPID%22%20%22920-014090%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%29"
        }
      ]
    },
    "voltage": "USB有線供電；所查官方頁未列額定V/A，不推定交流電額定規格。",
    "warranty": "台灣官方技術表列2年有限硬體保固，依羅技台灣原廠條款與有效購買憑證。",
    "tags": [
      "電競",
      "PRO磁軸新世代",
      "英文鍵帽",
      "8000Hz",
      "OLED",
      "台灣公司貨"
    ]
  },
  {
    "id": "keyboard-razer-huntsman-v3-pro-tkl-8k",
    "category": "keyboard",
    "brand": "Razer",
    "model": "RZ03-05520100-R3M1",
    "name": "Huntsman V3 Pro Tenkeyless 8KHz 黑色美式類比光軸鍵盤",
    "type": "optical",
    "variantFamily": "Razer Huntsman V3 Pro Tenkeyless 8KHz",
    "rank": 32,
    "budget": "premium",
    "channel": "tw",
    "score": 86,
    "price": {
      "currency": "TWD",
      "amount": 7490,
      "converted": 7490,
      "basis": "retailer_current",
      "confidence": "2026-12-26 Razer 台灣完整料號頁核對選項、單件價格與供貨",
      "note": "2026-12-26 Razer 台灣 Huntsman V3 Pro Tenkeyless 8KHz - US - 黑色 單件 NT$7,490，有配送與加入購物車選項，不另扣會員回饋。"
    },
    "image": "https://medias-p1.phoenix.razer.com/sys-master-phoenix-images-container/hb9/h24/9980311076894/huntsman-v3-pro-tkl-8khz-b-500x500.png",
    "buyUrl": "https://www.razer.com/tw-zh/gaming-keyboards/razer-huntsman-v3-pro-tenkeyless-8khz/RZ03-05520100-R3M1",
    "buyLabel": "Razer 台灣官方商店（美式黑色）",
    "installation": {
      "status": "not_stated",
      "note": "自行USB連接與Synapse設定；Rapid Trigger及Snap Tap依遊戲規章啟用。"
    },
    "specs": [
      "類型：完整成品類比光學軸電競鍵盤，黑色RZ03-05520100-R3M1；不是HE磁軸或舊1000Hz版",
      "配列：美式TKL無數字區、數位旋鈕及2顆專用控制按鈕",
      "鍵帽語言／材質：原生美式英文、紋理雙射PBT；非中文注音",
      "軸體：Razer Analog Optical Switches Gen-2；類比光學軸、潤滑改良、0.1–4.0mm可調觸發、Rapid Trigger",
      "熱插拔：所查官方exact頁未明示，不推定可換軸或第三方軸相容",
      "連線：可拆USB Type-C有線，隨盒USB-A轉USB-C線；無無線模式",
      "回報率：True 8000Hz HyperPolling；主機負載與遊戲限制須自行確認",
      "供電／續航：USB有線供電，無無線續航；額定V/A未標示",
      "系統／軟體：官方manual列Windows10 64位元以上與網際網路供Synapse安裝；6組板載設定檔，Snap Tap須遵守遊戲規章",
      "尺寸：長 363 x 寬 139 x 高 38 mm",
      "重量：約 981 g",
      "隨附配件：磁吸硬質人造皮革腕墊、USB-A轉USB-C線、產品資訊指南；官方約981g未拆分腕托／線材範圍，不推定含或不含"
    ],
    "description": "想把滑鼠靠近右手又保留媒體控制，黑色美式英文 TKL 鍵盤有數位旋鈕和兩顆專用控制鍵。第二代類比光軸搭配 USB 有線 8000 Hz 回報率。",
    "descriptionSources": ["https://mysupport.razer.com/app/answers/detail/a_id/19797", "https://www.razer.com/tw-zh/gaming-keyboards/razer-huntsman-v3-pro-tenkeyless-8khz/RZ03-05520100-R3M1"],
    "pros": [
      "真8K有線與0.1–4mm可調類比觸發",
      "雙射PBT、鋁上蓋及磁吸腕墊",
      "官方manual確認2年保固與配件"
    ],
    "cons": [
      "7490屬高價英文TKL，缺數字區與無線",
      "官方981g未拆分腕墊與線材範圍，與其他款裸鍵盤比較有界線",
      "已見個別設定與啟動候選，HE磁軸／全尺寸回報不可跨套"
    ],
    "bestFor": "明確需要類比光軸及8K、接受英文TKL與有線的競技玩家。",
    "recommendation": "Huntsman光軸新世代參考；先試觸發與Rapid Trigger設定，保留遊戲允許的Snap Tap功能，無須為8K更換仍合用的中文舊版。",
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
      "note": "已讀Razer台灣exact黑色美式7490與exact8K型號價格／歷史最低搜尋；比價混入舊中文1000Hz5190、非Pro8K及其他地區配列，未找到可公開核驗本SKU歷史最低，不轉用舊款降價。"
    },
    "voltage": "USB Type-C有線供電；所查官方exact頁未標額定V/A，不推定交流電規格。",
    "warranty": "官方Huntsman V3 Pro TKL 8K使用手冊明示2年保固，從台灣官方商店購買並依有限保固條款及憑證申請。",
    "tags": [
      "電競",
      "Huntsman新世代",
      "8000Hz",
      "英文鍵帽",
      "類比光軸",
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
          "query": "site:reddit.com \"RZ03-05520100-R3M1\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RZ03-05520100-R3M1%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"RZ03-05520100-R3M1\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22RZ03-05520100-R3M1%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        },
        {
          "platform": "Razer Insider",
          "targetHost": "insider.razer.com",
          "query": "site:insider.razer.com \"RZ03-05520100-R3M1\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Ainsider.razer.com%20%22RZ03-05520100-R3M1%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        }
      ]
    }
  },
  {
    "id": "keyboard-wooting-80he-plus-tikken-medium",
    "category": "keyboard",
    "brand": "Wooting",
    "model": "WK5B-US1-TIK-BK2B",
    "name": "80HE+ ANSI US ABS Dark 完整成品（Lekker Tikken Medium，無旋鈕）",
    "type": "magnetic",
    "variantFamily": "Wooting 80HE+",
    "rank": 33,
    "budget": "premium",
    "channel": "global",
    "score": 89,
    "price": {
      "currency": "TWD",
      "amount": 6725,
      "converted": 6725,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對同版本預購報價及交期",
      "note": "Wooting 台灣地區官網 80HE+ 預購 NT$6,725，預計 2027 年 2 月上旬起出貨。完整成品為美式 ANSI、Tikken Medium、深色塑膠外殼、無旋鈕。未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "preorder": true
    },
    "installation": {
      "status": "not_stated",
      "note": "完整成品USB連接，不需自行購買模組／鍵帽／軸體組裝；旋鈕與腕墊未含。"
    },
    "image": "https://wooting-website.ams3.cdn.digitaloceanspaces.com/products/keyboards/80HE-plus/prebuilt-images/80he-plus-prebuilt-ANSI-plastic-dark.webp",
    "buyUrl": "https://wooting.io/configurator/wooting-80he-plus?path=prebuilt&model=53821627760923&knob=none",
    "buyLabel": "Wooting 官方海外商店（台灣地區預購）",
    "specs": [
      "類型：完整成品霍爾磁軸鍵盤，WK5B-US1-TIK-BK2B；不是Module／裸殼",
      "配列：80% ANSI US、功能列與方向鍵、一般空白鍵，無旋鈕；分裂空白鍵僅Module另案",
      "鍵帽語言／材質：原生美國英文、OEM高度雙射透光PBT",
      "軸體：Wooting Lekker Tikken Medium；預裝線性霍爾磁軸，4mm全行程、0.1–4.0mm觸發以0.1mm步進調整",
      "熱插拔：可拔換軸體；Wootility Switch Selector校準相容軸，不推定所有第三方磁軸都可直接混用",
      "連線：USB Type-C有線，隨盒2m USB-C轉USB-C線及USB-A轉接；無Bluetooth或2.4G",
      "回報率：True8000Hz、同步掃描及Tachyon；實際主機／遊戲負載須確認",
      "供電／續航：USB供電，無無線電池；原頁未明額定V/A",
      "系統／軟體：Wootility網頁或桌面版供Windows10/11、macOS及Linux；4組板載設定檔，設定後免常駐；Rapid Trigger／SOCD依遊戲規章",
      "尺寸：查不到",
      "重量：822 g",
      "隨附配件：防塵蓋、鍵帽／軸體拔除器、3顆備用Tikken Medium、2m C-C線與C-A轉接、6度／10度矽膠腳、備用螺絲及額外鍵帽；原裝2.8度腳，腕墊另購",
      "機身數據補充：官方列346.34×142.8×35mm但未標明軸序，不自行分配長寬高；另明示前緣不含鍵帽高28.6mm；ABS Dark半透明深色上殼／不透明黑下殼、FR4板及Gasket結構"
    ],
    "description": "喜歡傳統長空白鍵的玩家，可選無旋鈕的深色美式英文 80% 成品。預裝 Lekker Tikken Medium 線性磁軸及透光 PBT 鍵帽，有線支援 8K 回報率。",
    "descriptionSources": [
      "https://wooting.io/wooting-80he-plus",
      "https://wooting.io/configurator/wooting-80he-plus?path=prebuilt&model=53821627760923&knob=none"
    ],
    "pros": [
      "新Tikken Medium、FR4與內部吸音調整",
      "網頁設定、4組板載與同步8K掃描",
      "原廠四年有限保固，LED另為兩年；可選購完整成品"
    ],
    "cons": [
      "海外購買未含國際運費及進口稅，未確認台灣保固，需評估跨境維修與退運成本",
      "只有有線英文、未附旋鈕／腕墊；無分裂空白鍵",
      "上市初期長期資料不足；8K、極低觸發及SOCD需依主機負載與遊戲規章設定"
    ],
    "bestFor": "接受英文有線與海外售後，希望買完整Tikken Medium成品的競技玩家。",
    "recommendation": "80HE直接後繼參考；已用舊80HE可先比較換軸需求，無需只因新代換機。下訂核對原生配置、運稅及跨境保固，不把Module或含旋鈕鋅殼版價格混入。",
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
      "note": "已讀官方Taiwan完整配置6609、80HE+公告價199.99USD及BuyWisely舊80HE Ghost價格歷史；美元公告不同區域報價、舊Ghost/L60V2不是本SKU。未找到本ABS Dark/Tikken完整成品公開可核驗史低，現價不當史低；海外仍未含運稅與台灣保固風險。"
    },
    "voltage": "電壓／供電：USB主機供電，官方未標明額定V/A，不自行填入電壓值；附C-C線與USB-A轉接，不含市電插頭／變壓器。台灣使用前須核對主機USB供電相容性；若另購USB電源，應確認其電壓、輸出與插頭適合台灣。",
    "warranty": "官方海外4年有限保固，LED另為2年；未確認台灣保固，需依原廠跨境RMA、運費及購買憑證條款。",
    "tags": [
      "電競",
      "80HE後繼",
      "8000Hz",
      "英文鍵帽",
      "完整成品",
      "海外通路"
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
          "query": "site:reddit.com \"WK5B-US1-TIK-BK2B\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22WK5B-US1-TIK-BK2B%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"WK5B-US1-TIK-BK2B\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22WK5B-US1-TIK-BK2B%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        }
      ]
    }
  },
  {
    "id": "keyboard-keychron-v6-ultra-red",
    "category": "keyboard",
    "brand": "Keychron",
    "model": "KBKCV6UD1",
    "name": "V6 Ultra 8K 全尺寸三模機械鍵盤（黑色注音 Silk POM紅軸）",
    "variantFamily": "V6 Ultra 8K",
    "type": "mechanical",
    "rank": 34,
    "score": 86,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 4290,
      "converted": 4290,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "Keychron 台灣官網 V6 Ultra 8K 黑色注音、Silk POM 紅軸完整成品 NT$4,290，不含加購配件。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面USB/無線鍵盤無到府施工；長447.9mm，預留全尺寸與線材空間，客製拆改前確認台灣保固。 官方腳撐高3mm，可調角度4／9／11度。"
    },
    "image": "https://www.keychron.com.tw/cdn/shop/files/V6U-D1-TW.png?v=1776844064&width=1000",
    "buyUrl": "https://www.keychron.com.tw/products/keychron-v6-ultra-8k-wireless-custom-mechanical-keyboard?variant=47941623480579",
    "buyLabel": "Keychron Taiwan 官方商城",
    "specs": [
      "類型：ZMK全尺寸三模機械鍵盤，Gasket結構；台灣完整組裝成品非裸套",
      "配列：100%全尺寸，含獨立數字區與旋鈕",
      "鍵帽語言／材質：台灣原生中文注音；OSA雙色注塑PBT不透光，附Mac／Windows替換鍵帽",
      "軸體：Keychron Silk POM紅軸；預潤線性機械軸，非香蕉軸或靜音香蕉軸",
      "熱插拔：相容多數3pin／5pin MX機械軸；PC定位板、螺絲式PCB衛星軸",
      "連線：USB-C有線、USB-A 2.4GHz接收器、Bluetooth 5.3；藍牙可配對3台裝置",
      "回報率：有線／2.4GHz最高8000Hz，手冊預設1000Hz需設定；藍牙125Hz，不將回報率當端到端延遲",
      "供電／續航：USB 5V，官方建議5V／3A變壓器或USB3.0埠；4000mAh鋰聚合物電池，約5小時充滿；關燈最長660小時、最低RGB亮度200小時，依使用條件變動",
      "系統／軟體：Windows／macOS／Linux；ZMK、Keychron Launcher網頁設定，需Chrome／Edge／Opera與有線連接，非原V6Max的QMK／VIA平台",
      "尺寸：含鍵帽長 447.9 x 寬 149 x 高 41.6 mm（後端）；前高 33.8 mm；不含鍵帽長 447.9 x 寬 149 x 高 31.2 mm（後端）；前高 24.7 mm",
      "重量：完全組裝成品 1130 ± 10 g",
      "隨附配件：Type-C線、Type-A對Type-C轉接器、接收器延長座、USB-A 2.4GHz接收器、拔鍵／拔軸器、螺絲起子、六角扳手及Mac／Windows鍵帽；未列USB市電變壓器"
    ],
    "description": "平日用數字區輸入報表，遊戲時可把有線或 2.4 GHz 回報率調到 8000 Hz。黑色全尺寸注音鍵盤配旋鈕和 Silk POM 紅軸，也能連藍牙。",
    "descriptionSources": [
      "https://www.keychron.com.tw/products/keychron-v6-ultra-8k-wireless-custom-mechanical-keyboard?variant=47941623480579"
    ],
    "pros": [
      "原生注音、全尺寸數字區與旋鈕，兼顧文書與遊戲",
      "有線/2.4GHz最高8K、另支援三裝置藍牙與4000mAh電池",
      "Gasket、雙色PBT與MX熱插拔，附接收器及延長配件"
    ],
    "cons": [
      "長約448mm、約1.13kg，桌面及攜帶負擔較大；鍵帽不透光",
      "ZMK/Launcher設定方式與QMK/VIA不同，手冊預設1000Hz，8K需自行設定",
      "台灣原店一名同紅軸無線不能用；海外同SilkPOM紅軸另有卡鍵持續輸入／CapsLock凍結及按壓阻力個案，地區版未明；仍未達六人／兩原站，需在鑑賞期驗收三模"
    ],
    "bestFor": "需要注音與完整數字區，希望兼顧8K遊戲和日常文書，能接受ZMK設定與較大體積的桌機使用者。",
    "recommendation": "兼顧辦公與遊戲時，可比較 V6 Max 和 V6 Ultra 在韌體、回報率與續航上的差異。到貨先逐鍵測試有線、2.4GHz與藍牙，確認實際主機/干擾環境後再客製拆改。台灣紅軸版上市日未明，價格以黑色注音版為準。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "電競推薦",
      "注音鍵帽",
      "全尺寸",
      "三模",
      "8K回報",
      "熱插拔"
    ],
    "voltage": "USB 5V充電/有線供電，官方手冊只支援5V；建議5V3A變壓器或USB3.0埠，變壓器未列隨附，不可直接接市電。",
    "warranty": "Keychron Taiwan一年／12個月有限保固；V系列製造瑕疵以更換故障零件為主，拆卸/不當改裝可能不保，保存台灣購買證明並依台灣官方support@keychron.com.tw條款申請。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3990,
      "currency": "TWD",
      "converted": 3990,
      "sourceUrl": "https://www.keychron.com.tw/products/keychron-v6-ultra-8k-wireless-custom-mechanical-keyboard?variant=47941623480579",
      "sourceTitle": "Keychron 台灣｜V6 Ultra 8K 注音機械鍵盤（KBKCV6UD1）",
      "evidenceSnippet": "Keychron 台灣官網 KBKCV6UD1（選項 47941623480579）2026-11-02 列 NT$4,290，11-03、11-04 降至 NT$3,990 且有貨。12-13 至 12-28 間另有 16 天的同款單件報價為 NT$3,990。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-12-30",
      "note": "限台灣黑色注音版、Silk POM 紅軸，不含香蕉軸、靜音軸或其他語言版。未計訂閱折價券或加購優惠。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-24",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"KBKCV6UD1\" \"Keychron Silk POM紅軸\" site:reddit.com problem",
          "queryUrl": "https://www.google.com/search?q=%22KBKCV6UD1%22%20%22Keychron%20Silk%20POM%E7%B4%85%E8%BB%B8%22%20site%3Areddit.com%20problem"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"KBKCV6UD1\" \"Keychron Silk POM紅軸\" site:mobile01.com 問題",
          "queryUrl": "https://www.google.com/search?q=%22KBKCV6UD1%22%20%22Keychron%20Silk%20POM%E7%B4%85%E8%BB%B8%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
        }
      ]
    }
  },
  {
    "id": "keyboard-keychron-q11-ultra-red",
    "category": "keyboard",
    "brand": "Keychron",
    "model": "KBKCQ11UM1",
    "name": "Q11 Ultra 8K 分離式三模機械鍵盤（黑色英文 Silk POM紅軸）",
    "variantFamily": "Q11 Ultra 8K",
    "type": "mechanical",
    "rank": 35,
    "score": 80,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 6990,
      "converted": 6990,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 Keychron 台灣官網已選定 KBKCQ11UM1，本版本售罄，僅能登記到貨通知。 保留先前參考價 TWD 6,990，購前請先確認供貨與實際金額。",
      "basis": "retailer_current",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面USB/無線鍵盤無到府施工；需預留左右分離、雙邊USB充電與滑鼠空間。右半不能獨立使用，改裝前先確認台灣保固。"
    },
    "image": "https://www.keychron.com.tw/cdn/shop/files/Q11Ultra-1.jpg?v=1784714058&width=800",
    "buyUrl": "https://www.keychron.com.tw/products/keychron-q11-ultra-8k-wireless-custom-mechanical-keyboard?variant=49296165470467",
    "buyLabel": "Keychron 官方（所選版本售完）",
    "specs": [
      "類型：75%分離式三模機械鍵盤，左右2.4GHz無線同步；完整組裝成品非裸套",
      "配列：英文75%分離式89鍵，左右旋鈕與M1–M5巨集鍵；無獨立數字區",
      "鍵帽語言／材質：原生英文；KSA雙色注塑PBT不透光，含Mac／Windows替換鍵帽",
      "軸體：Keychron Silk POM紅軸；預潤線性機械軸，黑色英文KBKCQ11UM1版",
      "熱插拔：支援3pin／5pin MX機械軸；PC定位板與螺絲式PCB衛星軸",
      "連線：USB-C有線、USB-A 2.4GHz接收器、Bluetooth5.3；藍牙最多3裝置；右半必須連接左半使用",
      "回報率：有線／2.4GHz最高8000Hz，官方手冊預設1000Hz需自行設定；藍牙125Hz，不等於實測端到端延遲",
      "供電／續航：USB5V／1A；左右各2000mAh鋰聚合物電池，各約2小時充滿；8K／2.4GHz關背光最長160小時，實際依使用條件",
      "系統／軟體：Windows／macOS／Linux；ZMK、Keychron Launcher，需Chrome／Edge／Opera與有線連接；左右需分別更新韌體，右半設定由左半同步",
      "尺寸：查不到",
      "重量：1724 ± 10 g",
      "隨附配件：USB-C線、USB-A對USB-C轉接器、接收器延長座、USB-A2.4GHz接收器、拔鍵／拔軸器、螺絲起子與Mac／Windows鍵帽；未列USB市電變壓器"
    ],
    "description": "打字時想自行安排雙手間距，可把黑色英文 75% 鍵盤左右分開擺放。兩邊都有旋鈕，另有五顆巨集鍵，採 Silk POM 紅軸並支援三模連線。",
    "descriptionSources": ["https://www.keychron.com.tw/products/keychron-q11-ultra-8k-wireless-custom-mechanical-keyboard?variant=49296165470467"],
    "pros": [
      "左右兩半無橋接線，能依肩寬調整並讓出桌面中央空間",
      "全金屬、KSA雙色PBT、MX熱插拔與雙旋鈕，含完整接收配件",
      "台灣官方一年有限保固；有線／2.4GHz最高8K並支援藍牙三裝置"
    ],
    "cons": [
      "英文高鍵帽、約1.72kg且無數字區；官方尺寸軸序未明，完整尺寸查不到",
      "右半不能獨立使用，左右需分別更新韌體；8K與分離佈局需要設定及適應",
      "海外同Q11Ultra家族可見右半掉字／連線及巨集個案；未核同台灣紅軸版本，不能併成六人兩站災情，購前先核韌體並在鑑賞期逐模測試"
    ],
    "bestFor": "需要保留傳統75%配列、想拉開雙手並在中央擺繪圖板，能接受英文高鍵帽與分離式設定的辦公使用者。",
    "recommendation": "分離式辦公參考：左右無線同步與金屬機身，售完版本標價 NT$6,990，但海外家族連線回報與尺寸不明需納入取捨。到貨先測連續快速輸入、左右重連、三種連線及常用巨集，再考慮客製改裝；不列為Top Pick，也不以最高8K保證遊戲表現。",
    "tags": [
      "台灣公司貨",
      "辦公推薦",
      "分離式",
      "英文鍵帽",
      "三模",
      "8K回報",
      "熱插拔"
    ],
    "voltage": "USB5V／1A充電或有線供電；官方手冊建議5V1A變壓器或USB3.0埠，左右各2000mAh，變壓器未列隨附，不可直接接市電。",
    "warranty": "Keychron Taiwan一年／12個月有限保固；Q系列製造瑕疵以更換故障零件為主，拆卸／不當改裝可能不保。保存台灣購買證明，依台灣官方support@keychron.com.tw條款申請。",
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
      "checkedAt": "2026-10-29",
      "note": "未找到台灣黑色英文KBKCQ11UM1 SilkPOM紅軸完整成品可靠歷史最低價；官方同SKU6990元為本次現價，不能直接推史低。另查完整SKU的BigGo/FindPrice價格索引未見可採歷史紀錄；澳洲同SKU不同區域銷售/保固及全球不同軸體不移植。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "Keychron \"KBKCQ11UM1\" \"Q11 Ultra\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=Keychron%20%22KBKCQ11UM1%22%20%22Q11%20Ultra%22%20site%3Amobile01.com"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "Keychron \"KBKCQ11UM1\" \"Q11 Ultra\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=Keychron%20%22KBKCQ11UM1%22%20%22Q11%20Ultra%22%20site%3Areddit.com"
        }
      ]
    },
    "topPick": false
  },
  {
    "id": "keyboard-keychron-k3-ultra-silent-red",
    "category": "keyboard",
    "brand": "Keychron",
    "model": "KBKCK3UH6",
    "name": "K3 Ultra 8K 75% 矮軸三模機械鍵盤（黑色注音靜音紅軸）",
    "variantFamily": "K3 Ultra 8K",
    "type": "mechanical",
    "rank": 36,
    "score": 84,
    "budget": "mid",
    "channel": "tw",
    "topPick": false,
    "price": {
      "currency": "TWD",
      "amount": 3790,
      "converted": 3790,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "Keychron 台灣官網 K3 Ultra 黑色注音、Milk POM 靜音紅軸完整成品 NT$3,790。"
    },
    "installation": {
      "status": "not_stated",
      "note": "桌面鍵盤無到府施工；需自行連接接收器/藍牙並使用USB5V1A充電，市電變壓器未列隨附。"
    },
    "image": "https://cdn.shopify.com/s/files/1/0679/9127/3731/files/k3U-h6-1.jpg?v=1782963662",
    "buyUrl": "https://www.keychron.com.tw/products/keychron-k3-ultra-8k-wireless-custom-mechanical-keyboard?variant=48471088234755",
    "buyLabel": "Keychron Taiwan 官方商城",
    "specs": [
      "類型：75%矮軸三模機械鍵盤；完整組裝成品，非裸套",
      "配列：75%緊湊84鍵；無獨立數字區",
      "鍵帽語言／材質：原生注音；LSA雙色注塑PBT不透光，含Mac／Windows替換鍵帽",
      "軸體：Keychron Milk POM 靜音紅軸；台灣黑色注音版 KBKCK3UH6，官網選項 48471088234755",
      "熱插拔：支援矮軸機械軸熱插拔；更換前須確認相容性，不與一般MX高軸通用",
      "連線：USB-C有線、USB-A 2.4GHz接收器、Bluetooth5.2；藍牙最多3裝置",
      "回報率：有線／2.4GHz最高8000Hz，需設定；藍牙未標示，不以最高輪詢率當實測輸入延遲",
      "供電／續航：USB5V／1A；2600mAh鋰聚合物電池，約3.8小時充滿；關背光最長550小時，實際依使用條件",
      "系統／軟體：Windows／macOS／Linux；ZMK與Keychron Launcher，設定需相容Chrome／Edge／Opera及有線連接",
      "尺寸：查不到",
      "重量：566 ± 10 g",
      "隨附配件：USB-C線、USB-A對USB-C轉接器、接收器延長座、USB-A2.4GHz接收器、拔鍵／拔軸器、Mac／Windows替換鍵帽、手冊與快速指南；未列市電變壓器"
    ],
    "description": "共用空間偏好輕聲打字，黑色注音 75% 三模鍵盤採 Milk POM 靜音矮紅軸。84 鍵保留功能列，有線或 2.4 GHz 連線可設定至 8000 Hz。",
    "descriptionSources": [
      "https://www.keychron.com.tw/products/keychron-k3-ultra-8k-wireless-custom-mechanical-keyboard?variant=48471088234755"
    ],
    "pros": [
      "台灣官方注音靜音紅完整成品與一年有限保固",
      "有線及2.4GHz最高8K，藍牙可切三裝置",
      "PBT矮鍵帽、熱插拔與關燈最長550小時續航"
    ],
    "cons": [
      "同貨號早期標示 K Pro，現列 Milk POM 靜音紅軸，購買前請確認出貨批次。",
      "官方只列兩數字尺寸及不含鍵帽前後高度，未明示軸序，完整尺寸查不到",
      "海外家族可見重複按鍵一人兩台個案與香蕉軸配件不合；未核台灣靜音紅同版，不併作集中災情，到貨宜逐模測試"
    ],
    "bestFor": "需要原生注音、75%矮軸與三模連線，想兼顧安靜辦公及高回報率遊戲的使用者。",
    "recommendation": "看重注音鍵帽與安靜手感，可比較這款與 K3 Max。購買前確認 KBKCK3UH6 的軸體，到貨後測試 USB、2.4GHz、藍牙連續輸入與睡眠喚醒。",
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
      "checkedAt": "2026-12-22",
      "note": "台灣官網選項 48471088234755 對應 KBKCK3UH6，現列 Milk POM 靜音紅軸。同款官網單件特價與海外系列募資價均不足以確認台灣注音版史低。"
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
          "query": "\"KBKCK3UH6\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22KBKCK3UH6%22%20site%3Areddit.com"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"KBKCK3UH6\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22KBKCK3UH6%22%20site%3Amobile01.com"
        }
      ]
    },
    "voltage": "USB5V／1A充電或有線供電；K3Ultra官方手冊建議5V1A變壓器或USB3.0埠，支持最高5V/1A，不可直接接市電。",
    "warranty": "Keychron Taiwan一年／12個月有限保固；鍵帽等磨耗品3個月，不當拆卸改裝不保，可能以更換故障零件履行。保存台灣購買證明並依官方support@keychron.com.tw條款申請。",
    "tags": [
      "台灣公司貨",
      "原生注音",
      "75%配列",
      "矮軸",
      "靜音紅軸",
      "三模",
      "8K回報",
      "熱插拔"
    ]
  },
{
  "id": "keyboard-asus-rog-strix-morph-96-x-snow",
  "category": "keyboard",
  "brand": "ASUS",
  "model": "90MP055F-BKTA30",
  "name": "ROG Strix Morph 96 X Wireless（白色中文 ROG NX 雪軸 V2）",
  "rank": 37,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "type": "mechanical",
  "variantFamily": "ROG Strix Morph 96 X Wireless",
  "price": {
    "currency": "TWD",
    "amount": 5490,
    "converted": 5490,
    "basis": "retailer_current",
    "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
    "note": "良興白色中文雪軸版主標題和單件售價，排除入會優惠。 原頁單件 TWD 5,490，可選購。"
  },
  "installation": {
    "status": "not_stated",
    "note": "自行連接USB或配對無線裝置，通路未列到府安裝。"
  },
  "image": "https://dlcdnwebimgs.asus.com/gain/2CB08D48-3DA3-47AA-88F6-8D6851F38DA7/w717/h525/fwebp",
  "buyUrl": "https://www.eclife.com.tw/keyboard/moreinfo_214830.htm",
  "buyLabel": "良興｜Morph96X 中文雪軸V2",
  "specs": [
    "類型：機械式成品鍵盤",
    "配列：96%含數字鍵區；控制旋鈕與macOS快捷鍵，非獨立數字鍵盤",
    "鍵帽語言／材質：原生中文；PBT熱昇華、非透光ROG主題鍵帽，材質採本X版功能頁與台灣通路",
    "軸體：ROG NX 雪軸 V2；90MP055F-BKTA30線性軸，不借風暴軸90MP055G-BKTA30手感與證據",
    "熱插拔：支援ROG NX V2機械軸熱插拔；南向PCB、Gasket與多層矽膠消音，支援由上拆卸客製化",
    "連線：USB 2.0 Type-C轉Type-A、有線／2.4GHz ROG SpeedNova／Bluetooth 5.1，藍牙最多3台",
    "回報率：有線USB與RF 2.4GHz皆1000Hz；藍牙回報率未標示，不宣稱8K",
    "供電／續航：USB供電／充電與內建電池；官方X系列2.4GHz條件下預設燈效100+小時、關燈590+小時為原廠測試聲明，實際依使用而異；本台灣SKU額定充電V/A與電池容量未確認",
    "系統／軟體：Windows 11、macOS 10.11以上；Gear Link網頁設定、全鍵可編程與N-key rollover；Speed Tap使用須遵守遊戲規範",
    "尺寸：查不到",
    "重量：本體 1125 g（不含線材）",
    "隨附配件：可拆卸軟墊手托、Omni接收器、二合一拔鍵／拔軸器、USB延長器、星形扳手、USB線、貼紙及手冊；活動加贈品與基本盒裝分開確認"
  ],
  "description": "桌面不寬又要用數字區和旋鈕，白色中文 96% 三模鍵盤採 NX 雪軸 V2。線性軸搭配多層矽膠緩和敲擊聲，PBT 主題鍵帽採不透光設計。",
  "descriptionSources": ["https://rog.asus.com/tw/keyboards/keyboards/aura-rgb/rog-strix-morph-96-x-wireless/spec/", "https://www.eclife.com.tw/keyboard/moreinfo_214830.htm"],
  "pros": [
    "96%保留數字鍵，三模與macOS快捷鍵兼顧工作及遊戲",
    "PBT熱昇華鍵帽、附手托，提供與非X版不同的實際配備",
    "機械軸熱插拔、由上拆卸結構與Gear Link方便調整"
  ],
  "cons": [
    "1000Hz機械軸，沒有磁軸類比或Rapid Trigger；PBT非透光鍵帽令鍵面燈光較不明顯，屬設計取捨",
    "官方本型規格頁混列黑色ABS欄位；本款PBT採X版功能頁與台灣通路，不借非X版推規格",
    "原廠398×134×39mm未標示軸序，含手托空間與額定充電V/A購前再核對；第三方軸體部分鍵列可能輕微干涉，長期版本樣本仍有限"
  ],
  "bestFor": "需要數字鍵、喜歡線性雪軸並想保留熱插拔與結構客製空間的工作／遊戲兩用者。",
  "recommendation": "機械鍵盤補充推薦：以PBT鍵帽、附手托與96%數字區提供不同配備取向；先與既有Keychron、Logitech與磁軸款比較空間、手感及連線需求。",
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
    "checkedAt": "2026-12-03",
    "note": "已查完整90MP055F-BKTA30與Morph96X雪軸比價、PCPARTY／良興原頁及Mobile01活動表；5490為當期公開價，會員限定九折、個人券、贈品及回饋不作無條件史低。沒有同雪軸中文SKU帶過往日期與完整新品條件的可靠最低記錄；日本BKUA30、非X與風暴軸排除。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-03",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"90MP055F-BKTA30\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%2290MP055F-BKTA30%22%20site%3Areddit.com"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"90MP055F-BKTA30\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%2290MP055F-BKTA30%22%20site%3Amobile01.com"
      }
    ]
  },
  "score": 86,
  "voltage": "USB有線供電／充電及電池無線使用；台灣本型額定充電V/A未標示，不以接頭外型或其他ROG鍵盤額定值推定。",
  "warranty": "良興214830同白色中文雪軸原頁明列2年保固；台灣ASUS公司貨，依保固書與良興／ASUS台灣售後受理，人為損壞及耗材依規定。",
  "tags": [
    "電競推薦",
    "辦公遊戲兩用",
    "台灣公司貨",
    "96%數字鍵",
    "PBT熱昇華",
    "可拆手托"
  ]
},
  {
    "id": "keyboard-razer-huntsman-v3-he-magnetic-tkl-8k-cht",
    "category": "keyboard",
    "brand": "Razer",
    "model": "RZ03-05920800-R3T1",
    "name": "Huntsman V3 HE Magnetic Tenkeyless 8KHz 繁中霍爾磁軸電競鍵盤",
    "rank": 38,
    "budget": "premium",
    "score": 83,
    "channel": "tw",
    "topPick": false,
    "type": "magnetic",
    "variantFamily": "Razer Huntsman V3 HE Magnetic Tenkeyless 8KHz",
    "price": {
      "currency": "TWD",
      "amount": 4990,
      "converted": 4990,
      "basis": "retailer_current",
      "confidence": "2026-12-26 Razer 台灣官方商店已選無數字鍵、繁體中文鍵盤，售價 NT$4,990，列有可下單和配送選項。",
      "note": "單把完整鍵盤，未扣點數、首購券或刷卡優惠。"
    },
    "installation": {
      "status": "not_stated",
      "note": "自行以 USB 連接，進階功能另透過 Razer Synapse 設定。未列到府安裝。"
    },
    "image": "https://medias-p1.phoenix.razer.com/sys-master-phoenix-images-container/h31/h01/10240652869662/huntsman-v3-he-mag-tkl-8k-500x500.png",
    "buyUrl": "https://www.razer.com/tw-zh/gaming-keyboards/razer-huntsman-v3-he-magnetic-8khz/RZ03-05920800-R3T1",
    "buyLabel": "Razer 台灣官方商店（繁中 TKL）",
    "specs": [
      "類型：霍爾效應磁軸有線電競鍵盤，全套成品",
      "配列：TKL 無數字鍵區，保留獨立方向鍵",
      "鍵帽語言／材質：原生繁體中文版本，雙射出成型 PBT",
      "軸體：Razer™ 霍爾效應磁軸；可調觸發距離 0.1–4.0 mm，支援快速觸發",
      "熱插拔：不支援，原廠 FAQ 明確說明",
      "連線：可拆式 USB Type-C 有線連接",
      "回報率：最高 8000 Hz，可在 Synapse 設定",
      "供電／續航：USB 有線供電，無電池續航，額定電壓與電流未標示",
      "系統／軟體：支援 PC 版 Razer Synapse 與 Synapse Web，最多 6 組內建設定檔",
      "尺寸：查不到",
      "重量：查不到",
      "隨附配件：官網列可拆式 Type-C 線，繁中版其餘盒內配件未標示"
    ],
    "description": "遊戲急停和一般打字可分開設定霍爾磁軸的觸發深度。繁中 TKL 有線鍵盤保留方向鍵，支援快速觸發與最高 8000 Hz 回報率，軸體不支援熱插拔。",
    "descriptionSources": ["https://www.razer.com/tw-zh/gaming-keyboards/razer-huntsman-v3-he-magnetic-8khz/RZ03-05920800-R3T1"],
    "pros": [
      "輸入深度能依需求調整，可在鍵盤上切換設定檔",
      "繁中雙射 PBT 鍵帽，台灣官方商店直售"
    ],
    "cons": [
      "不支援熱插拔，沒有無線連線或獨立數字區",
      "同系列有更新韌體後按鍵暫停反應的個案，無法確認是繁中版本",
      "繁中型號的機身尺寸與淨重尚無可靠數據"
    ],
    "bestFor": "需要繁中鍵帽、可調觸發深度和有線高回報率的競技玩家。",
    "recommendation": "先以預設觸發點試打，再依遊戲調低按鍵行程。購後測試長時間連線及喚醒，並確認賽事是否允許 Snap Tap 與 Snap Flex。",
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
      "checkedAt": "2026-12-26",
      "note": "飛比與 BigGo 搜尋同一繁中料號時，酷澎快照分別為 4,640、4,890 元。未核實折扣條件及歷史成交日期，保留史低未確認。"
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
          "query": "site:mobile01.com \"RZ03-05920800-R3T1\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22RZ03-05920800-R3T1%22"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"RZ03-05920800-R3T1\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22RZ03-05920800-R3T1%22"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"RZ03-05920800-R3T1\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RZ03-05920800-R3T1%22"
        },
        {
          "platform": "Razer Insider",
          "targetHost": "insider.razer.com",
          "query": "site:insider.razer.com \"RZ03-05920800-R3T1\"",
          "queryUrl": "https://www.google.com/search?q=site%3Ainsider.razer.com%20%22RZ03-05920800-R3T1%22"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"RZ03-05920800-R3T1\"",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22RZ03-05920800-R3T1%22"
        }
      ]
    },
    "voltage": "USB Type-C 有線供電，原廠繁中商品頁未明列額定 V／A。",
    "warranty": "Razer 台灣官方商店購買，鍵盤享兩年有限保固，請保留購買證明。",
    "tags": [
      "繁中鍵帽",
      "霍爾磁軸",
      "TKL",
      "8000Hz",
      "電競"
    ]
  },
  {
    "id": "keyboard-asus-rog-strix-morph-96-x-storm",
    "category": "keyboard",
    "brand": "ASUS",
    "model": "90MP055G-BKTA30",
    "name": "ROG Strix Morph 96 X Wireless（中文 ROG NX 暴風軸 V2）",
    "rank": 39,
    "budget": "premium",
    "channel": "tw",
    "topPick": false,
    "type": "mechanical",
    "variantFamily": "ROG Strix Morph 96 X Wireless",
    "price": {
      "amount": 5490,
      "currency": "TWD",
      "converted": 5490,
      "basis": "retailer_current",
      "confidence": "2027-01-01 複核同款單件網路價與活動條件",
      "note": "三井 KEYAS054A 風暴軸單把 NT$5,490，可選宅配或門市取貨。未扣個人券、回饋或贈品。"
    },
    "installation": {
      "status": "not_stated",
      "note": "自行連接 USB 或配對接收器與藍牙，未列到府服務。"
    },
    "image": "https://www.sanjing3c.com.tw/data/images/202610/KEYAS054A.jpg",
    "buyUrl": "https://www.sanjing3c.com.tw/prod.php?id=KEYAS054A",
    "buyLabel": "三井 3C｜中文 STORM V2 風暴軸",
    "specs": [
      "類型：機械式成品鍵盤",
      "配列：96% 緊湊配置，保留數字區與多媒體旋鈕",
      "鍵帽語言／材質：中文，PBT 熱昇華不透光鍵帽",
      "軸體：ROG NX 暴風軸 V2；通路稱風暴軸 STORM V2，觸發點 1.8 mm，段落阻力 65 gf",
      "熱插拔：支援 NX V2 機械軸，南向 PCB，Gasket 結構與矽膠減震",
      "連線：USB 2.0 Type-C 轉 Type-A、RF 2.4 GHz、藍牙 5.1，可配對三個藍牙裝置",
      "回報率：USB 與 2.4 GHz 均為 1000 Hz，藍牙未標示",
      "供電／續航：USB 充電，原廠 2.4 GHz 測試預設燈效超過 100 小時、關燈超過 590 小時，視使用情況而異",
      "系統／軟體：Windows 11、macOS 10.11 以上，支援 Gear Link、全鍵編程及 N 鍵無衝突",
      "尺寸：查不到",
      "重量：本體 1125 g（不含線材）",
      "隨附配件：可拆式手托、Omni 接收器、二合一拔鍵拔軸器、USB 延長器與連接線、星形扳手、貼紙及手冊。活動贈品另計"
    ],
    "description": "常用數字鍵輸入報表又想多留滑鼠空間，這款中文 96% 三模鍵盤可熱插拔。暴風軸 V2 段落清楚，敲擊聲在安靜辦公室較明顯。",
    "descriptionSources": [
      "https://www.sanjing3c.com.tw/prod.php?id=KEYAS054A",
      "https://www.3ctown.com.tw/product_show.php?product_code=0000000099915",
      "https://rog.asus.com/tw/keyboards/keyboards/aura-rgb/rog-strix-morph-96-x-wireless/",
      "https://rog.asus.com/tw/keyboards/keyboards/aura-rgb/rog-strix-morph-96-x-wireless/spec/"
    ],
    "pros": [
      "數字區和旋鈕都保留，另附可拆手托",
      "能在有線、接收器與藍牙裝置間切換",
      "暴風軸回饋明確，可自行換軸"
    ],
    "cons": [
      "暴風軸有明顯敲擊聲，共用空間先試打",
      "鍵帽字樣不透光，暗處辨識較吃力",
      "技術表未標尺寸軸序，擺放時另留手托空間"
    ],
    "bestFor": "會用數字區輸入資料、偏好有段落感機械軸，也想在工作與遊戲裝置間切換的人。",
    "recommendation": "偏好按下時有清楚回饋，可選這把暴風軸版。若常深夜打字，先比較同系列線性雪軸的聲音和手感。下單請核對中文料號 90MP055G-BKTA30。",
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
      "checkedAt": "2026-12-30",
      "note": "BigGo 的通路同列兩種軸體，飛比亦未核實 90MP055G-BKTA30 獨立歷日價格。三井及 3CTown 單件報價未作為史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-12-30",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"90MP055G-BKTA30\" ASUS (開箱 OR 心得 OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%2290MP055G-BKTA30%22%20ASUS%20(%E9%96%8B%E7%AE%B1%20OR%20%E5%BF%83%E5%BE%97%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C)"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"90MP055G-BKTA30\" ASUS (故障 OR 災情 OR 心得)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%2290MP055G-BKTA30%22%20ASUS%20(%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E5%BF%83%E5%BE%97)"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"90MP055G-BKTA30\" ASUS 鍵盤 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%2290MP055G-BKTA30%22%20ASUS%20%E9%8D%B5%E7%9B%A4%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "score": 86,
    "voltage": "USB 有線供電及充電，無線使用內建電池。原廠未標示此版本的充電電壓與電流。",
    "warranty": "三井列台灣原廠兩年保固與雙向收送，送修前確認購買憑證、自行換軸或拆裝的保固範圍。",
    "tags": [
      "電競推薦",
      "中文鍵帽",
      "暴風軸 V2",
      "數字鍵區",
      "熱插拔",
      "三模連線",
      "手托"
    ]
  }
]);
})();
