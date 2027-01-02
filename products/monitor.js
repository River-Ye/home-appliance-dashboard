(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("monitor", [
  {
    "id": "monitor-asus-xg27acs",
    "category": "monitor",
    "rank": 1,
    "topPick": true,
    "budget": "value",
    "channel": "tw",
    "brand": "ASUS",
    "model": "ROG Strix XG27ACS",
    "name": "27 型 2K 180Hz IPS USB-C 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 5218,
      "converted": 5218,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-15 光華商場德寶資訊 ROG Strix XG27ACS 27 吋 180Hz 標價 5,218 元，可加入購物車。店家提醒上架數量不代表實際庫存，下單前請確認現貨、價格及運費。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABKBA900JZ3CV/000001_1777866944.jpg",
    "buyUrl": "https://www.gh3c.com.tw/index.php?app=goods&id=39319",
    "buyLabel": "光華商場德寶資訊（先確認庫存）",
    "specs": [
      "27 吋",
      "2K/QHD",
      "180Hz",
      "IPS",
      "USB-C",
      "重量：3.93 kg（不含底座）"
    ],
    "description": "白天用筆電工作，晚上換桌機玩遊戲，這台 27 吋 QHD 螢幕可用支援影像輸出的 USB-C 接筆電，遊戲畫面最高可達 180Hz。",
    "descriptionSources": ["https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-xg27acs/spec/?config=90LM09Q0-B011D0"],
    "pros": [
      "規格完整且價格漂亮",
      "ASUS/ROG 通路與售後穩",
      "工作與遊戲兼顧"
    ],
    "cons": [
      "不是 4K 或 OLED",
      "USB-C 供電能力需看頁面規格"
    ],
    "bestFor": "想買一台主螢幕兼顧工作、遊戲與預算的人。",
    "recommendation": "本類 Top Pick：2K 高刷新、IPS、USB-C、品牌售後與價格最均衡。",
    "score": 94,
    "voltage": "110V 台灣通路",
    "warranty": "購前向光華商場德寶資訊確認台灣保固與送修方式，保留發票。",
    "tags": [
      "2K",
      "180Hz",
      "USB-C",
      "CP 值"
    ],
    "releaseDate": "2024-04-17",
    "historicalLow": {
      "status": "found",
      "amount": 4957,
      "currency": "TWD",
      "converted": 4957,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900JZ3CV",
      "sourceTitle": "PChome 商品頁：27 型 2K 180Hz IPS USB-C 電競螢幕（ROG Strix XG27ACS）",
      "evidenceSnippet": "PChome 同型號新品頁於 2026-07-14 顯示公開售價 NT$4,957，低於原先記錄史低。",
      "sourceKind": "retailer_page",
      "confidence": "high",
      "checkedAt": "2026-07-14",
      "note": "採用同型號新品頁可公開查核售價作為本次觀測到的最低價；排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示機、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 XG27ACS 使用者回報在 180Hz／DisplayPort 下會隨機閃出白色水平線或畫面閃爍，部分伴隨短暫黑屏。",
      "issues": [
        {
          "title": "180Hz 下白色水平線、閃爍或短暫黑屏",
          "detail": "部分使用者降到 165Hz 後改善，但也有換線或換機仍復發；應在退換貨期內以 180Hz 長時間測試遊戲、桌面與休眠喚醒。",
          "reportCount": 8,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Issues with brand new ASUS ROG Strix XG27ACS monitor",
              "url": "https://old.reddit.com/r/ASUSROG/comments/1gu36al/issues_with_brand_new_asus_rog_strix_xg27acs/"
            },
            {
              "platform": "ASUS ROG Forum",
              "title": "New XG27ACS has Screen issues",
              "url": "https://rog-forum.asus.com/t5/gaming-monitors/new-xg27acs-has-screen-issues/td-p/1033966"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "monitor-acer-vg270u-p6",
    "category": "monitor",
    "rank": 2,
    "budget": "value",
    "channel": "tw",
    "brand": "Acer",
    "model": "VG270U P6",
    "name": "27 吋 QHD 144Hz IPS 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 3888,
      "converted": 3888,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心自營 VG270U P6 27 吋 QHD 144Hz，單件折 NT$111，折後 NT$3,888，活動至 2027/01/10 23:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABTCA900K0ABK/000001_1781756574.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/Acer-%E5%AE%8F%E7%A2%81-Nitro-VG270U-P6-27%E5%90%8B144Hz-IPS-2K%E9%9B%BB%E7%AB%B6%E8%9E%A2%E5%B9%95-12261413.html",
    "buyLabel": "Yahoo 購物中心自營",
    "specs": [
      "27 吋",
      "2K/QHD",
      "144Hz",
      "IPS",
      "1ms",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "想讓家裡的 27 吋螢幕兼顧線上課程與遊戲，這台 IPS 有 144Hz 更新率，接相容顯示卡可用 FreeSync 減少畫面撕裂。",
    "descriptionSources": [
      "https://store.acer.com/zh-tw/vg270u-p6"
    ],
    "pros": [
      "2K 價格很低",
      "IPS 視角好",
      "適合入門電競"
    ],
    "cons": [
      "支架與色彩功能偏基本",
      "庫存不多"
    ],
    "bestFor": "預算四千上下、想從 FHD 升級 2K 的人。",
    "recommendation": "低價 2K 推薦：預算有限時先看這台，再往 ASUS/BenQ 升級。",
    "score": 89,
    "voltage": "110V 台灣通路",
    "warranty": "依 Yahoo 購物中心自營商品頁與台灣供應商保固條款，請保留購買憑證。",
    "tags": [
      "2K",
      "低價",
      "IPS"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3599,
      "currency": "TWD",
      "converted": 3599,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABTC-A900K0ABK",
      "sourceTitle": "PChome 24h 購物：Acer VG270U P6 電競螢幕(27吋/QHD/144Hz/1ms/IPS)",
      "evidenceSnippet": "PChome 24h 購物於 2026-10-26 顯示同型號可信新品公開價 NT$3,599，低於既有史低 NT$3,688。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-26",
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
          "query": "site:reddit.com \"Acer VG270U P6\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Acer%20VG270U%20P6%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Acer VG270U P6\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Acer%20VG270U%20P6%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Acer VG270U P6\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Acer%20VG270U%20P6%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Acer VG270U P6\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Acer%20VG270U%20P6%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Acer VG270U P6\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Acer%20VG270U%20P6%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/Acer-%E5%AE%8F%E7%A2%81-Nitro-VG270U-P6-27%E5%90%8B144Hz-IPS-2K%E9%9B%BB%E7%AB%B6%E8%9E%A2%E5%B9%95-12261413.html",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-samsung-g5-s27fg532",
    "category": "monitor",
    "rank": 5,
    "budget": "value",
    "channel": "tw",
    "brand": "Samsung",
    "model": "S27FG532EC Odyssey G5",
    "name": "27 型 2K 200Hz IPS Odyssey G5",
    "price": {
      "currency": "TWD",
      "amount": 4740,
      "converted": 4740,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome S27FG532EC Odyssey G5 品號公開折扣價 NT$4,740。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABONA900JZ7RG/000001_1777952241.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABON-A900JB1QF",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "27 吋",
      "2K/QHD",
      "200Hz",
      "IPS",
      "1ms",
      "重量：不含底座 3.5 kg，含底座 3.9 kg"
    ],
    "description": "打射擊遊戲時想看清楚遠處的目標，也要跟得上快速轉身，這台 27 吋 Odyssey G5 用 QHD 解析度搭配 200Hz 更新率。",
    "descriptionSources": [
      "https://www.samsung.com/tw/monitors/gaming/odyssey-g5-g53f-27-inch-200hz-qhd-ls27fg532ecxzw/"
    ],
    "pros": [
      "刷新率高",
      "2K 價格漂亮",
      "Samsung 品牌"
    ],
    "cons": [
      "改掛懸臂前需確認 VESA 孔距",
      "支架與色彩專業功能非重點"
    ],
    "bestFor": "預算有限但想要高刷新 2K 遊戲螢幕。",
    "recommendation": "希望兼顧 QHD 畫質與 200Hz 更新率，可先查顯卡在常玩遊戲中的表現。購前量好桌深，若要懸臂安裝，按不含底座 3.5 公斤核對支架承重。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "PChome 賣場列原廠三年保固，適用範圍與亮暗點條款依三星台灣規定。",
    "tags": [
      "2K",
      "200Hz",
      "電競"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4690,
      "currency": "TWD",
      "converted": 4690,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1263665019&cgp=4990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Samsung 三星】S27FG532EC Odyssey G5 27型 IPS QHD 200Hz電競螢幕(FreeSync/HDR/1ms)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Samsung 三星】S27FG532EC Odyssey G5 27型 IPS QHD 200Hz電競螢幕(FreeSync/HDR/1ms)」最低價為 NT$4,690，最低點日期 2026-05-26。",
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
          "query": "site:reddit.com \"Samsung S27FG532EC Odyssey G5\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20S27FG532EC%20Odyssey%20G5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung S27FG532EC Odyssey G5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20S27FG532EC%20Odyssey%20G5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung S27FG532EC Odyssey G5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20S27FG532EC%20Odyssey%20G5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung S27FG532EC Odyssey G5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20S27FG532EC%20Odyssey%20G5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung S27FG532EC Odyssey G5\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20S27FG532EC%20Odyssey%20G5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABON-A900JB1QF",
      "value": 4.7,
      "count": 15,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-msi-g275l-e14",
    "category": "monitor",
    "rank": 6,
    "budget": "value",
    "channel": "tw",
    "brand": "MSI",
    "model": "G275L E14",
    "name": "27 型 FHD 144Hz IPS 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 2840,
      "converted": 2840,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome G275L E14 品號公開折扣價 NT$2,840。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABPDA900JTLEG/000001_1773715062.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABPD-A900JTLEG",
    "buyLabel": "PChome",
    "specs": [
      "27 吋",
      "FHD",
      "144Hz",
      "IPS",
      "HDR",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "電腦玩遊戲以 Full HD 為主，想換大一點的畫面，這台 27 吋 IPS 用 HDMI 或 DisplayPort 都能跑到 144Hz。",
    "descriptionSources": [
      "https://tw.msi.com/Monitor/G275L-E14/Specification"
    ],
    "pros": [
      "價格低",
      "27 吋大畫面",
      "144Hz 入門遊戲足夠"
    ],
    "cons": [
      "FHD 在 27 吋細緻度一般",
      "不適合精細文字工作"
    ],
    "bestFor": "入門遊戲、副螢幕或預算三千左右的人。",
    "recommendation": "以休閒遊戲為主，可先按實際桌深試看 27 吋 FHD 的字體細緻度。請確認顯卡支援 144Hz，另購支架前查清面板重量及承重範圍。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "FHD",
      "144Hz",
      "入門"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2840,
      "currency": "TWD",
      "converted": 2840,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1258644888&cgp=2990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【MSI 微星】G275L E14 27型 Rapid IPS FHD 144Hz 電競螢幕(HDR Ready)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【MSI 微星】G275L E14 27型 Rapid IPS FHD 144Hz 電競螢幕(HDR Ready)」最低價為 NT$2,840，最低點日期 2026-05-13。",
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
          "query": "site:reddit.com \"MSI G275L E14\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22MSI%20G275L%20E14%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MSI G275L E14\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22MSI%20G275L%20E14%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"MSI G275L E14\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22MSI%20G275L%20E14%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"MSI G275L E14\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22MSI%20G275L%20E14%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"MSI G275L E14\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22MSI%20G275L%20E14%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABPD-A900JTLEG",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-gigabyte-g27q20t",
    "category": "monitor",
    "rank": 7,
    "budget": "value",
    "channel": "tw",
    "brand": "GIGABYTE",
    "model": "G27Q20T",
    "name": "27 型 QHD 210Hz IPS 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 4290,
      "converted": 4290,
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "note": "2026-12-11 PChome 同G27Q20T公開價NT$4,290，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABW6A900K63WS/000001_1782880934.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABW5-A900KL0V5",
    "buyLabel": "PChome",
    "specs": [
      "27 吋",
      "2K/QHD",
      "更新率：原生 200Hz／超頻 210Hz",
      "IPS",
      "反應時間：0.5ms GTG",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "喜歡微調遊戲畫面的玩家，可用這台 27 吋 QHD 螢幕自訂準星。面板原生 200Hz，開啟超頻後最高可達 210Hz。",
    "descriptionSources": ["https://www.gigabyte.com/tw/Monitor/G27Q20T"],
    "pros": [
      "2K 高刷新很便宜",
      "品牌售後較熟悉",
      "規格適合遊戲"
    ],
    "cons": [
      "支架與色彩功能需看評測",
      "庫存較少"
    ],
    "bestFor": "想用低預算買高刷新 2K 的玩家。",
    "recommendation": "高刷新 CP 推薦：價格對規格很有競爭力。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "2K",
      "210Hz",
      "CP 值"
    ],
    "releaseDate": "2026-08-20",
    "historicalLow": {
      "status": "found",
      "amount": 3690,
      "currency": "TWD",
      "converted": 3690,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABW5-A900KL0V5",
      "sourceTitle": "GIGABYTE G27Q20T 同型新品通路價",
      "evidenceSnippet": "2026-11-13 PChome exact G27Q20T 新品商品 DSABW5-A900KL0V5 原頁單件主價 NT$3,690（頁列 NT$4,990 對照價），API 同商品 ID、Price.P=3690、Low=null、Qty=3。原頁加入購物車／立即購買、廠商出貨，可宅配，未承諾 24 小時到貨；折價券、點數未扣。舊 DSABW6-A900K63WS 原頁留品名但已無可購資料。 此價低於已查得的同型號史低。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-13",
      "note": "採同型號可信新品公開價格，扣除額外回饋前。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"GIGABYTE G27Q20T\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GIGABYTE%20G27Q20T%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GIGABYTE G27Q20T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GIGABYTE%20G27Q20T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GIGABYTE G27Q20T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GIGABYTE%20G27Q20T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GIGABYTE G27Q20T\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GIGABYTE%20G27Q20T%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GIGABYTE G27Q20T\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GIGABYTE%20G27Q20T%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-viewsonic-vx2479",
    "category": "monitor",
    "rank": 8,
    "budget": "value",
    "channel": "tw",
    "brand": "ViewSonic",
    "model": "VX2479A-HD-PRO",
    "name": "24 型 FHD 240Hz IPS 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 2988,
      "converted": 2988,
      "confidence": "2027-01-01 供貨或版本未確認，保留原報價",
      "note": "主標 VX2479A-HD-PRO 240Hz，別名 VX2479-HD-PRO 165Hz，兩者為不同版本。保留先前 NT$2,988 參考價，購前請確認型號、供貨與售價。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://www.viewsonic.com/vsAssetFile/tw/img/resize/slides/_lcd_display_%28new%29/VX2479A-HD-PRO/scaled/GPG-24-MON-VX2479A-HD-PRO-Product%20Photo_F02_pc_l.webp",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABOI-A900IC2G2",
    "buyLabel": "PChome（版本與供貨待確認）",
    "specs": [
      "24 吋",
      "FHD",
      "240Hz",
      "IPS",
      "1ms",
      "重量：不含底座 2.8 kg，淨重 3.2 kg"
    ],
    "description": "書桌不深又習慣近距離打射擊遊戲，24 吋畫面方便同時看準星和角落的小地圖。這台 IPS 螢幕支援 Full HD 240Hz。",
    "descriptionSources": [
      "https://www.viewsonic.com/tw/education/products/lcd/VX2479A-HD-PRO"
    ],
    "pros": [
      "FHD 模式支援 240Hz",
      "24 吋適合 FPS",
      "IPS 視角佳"
    ],
    "cons": [
      "解析度只有 FHD",
      "工作區域較小"
    ],
    "bestFor": "FPS、競技遊戲與小桌面玩家。",
    "recommendation": "選購 240Hz 版本時，確認完整型號含有 A，並核對顯卡的 FHD 輸出能力。小桌面先量桌深，若要改掛，請確認支架最低承重能適用 2.8 公斤的機身。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "台灣供貨版本未確認。購前請核對型號、台灣保固年限與維修範圍。",
    "tags": [
      "240Hz",
      "FPS",
      "FHD"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2838,
      "currency": "TWD",
      "converted": 2838,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOI-A900IC2G2",
      "sourceTitle": "ViewSonic VX2479A-HD-PRO 原商品頁",
      "evidenceSnippet": "2026-12-24 原商品主標題：VX2479A-HD-PRO 電競螢幕(24型/FHD/240Hz/1ms/HDMI/DP/IPS)；PChome DSABOI-A900IC2G2 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 11；採公開價 NT$2,838。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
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
          "query": "site:reddit.com \"ViewSonic VX2479A-HD-PRO\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ViewSonic%20VX2479A-HD-PRO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ViewSonic VX2479A-HD-PRO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ViewSonic%20VX2479A-HD-PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ViewSonic VX2479A-HD-PRO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ViewSonic%20VX2479A-HD-PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ViewSonic VX2479A-HD-PRO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ViewSonic%20VX2479A-HD-PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ViewSonic VX2479A-HD-PRO\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ViewSonic%20VX2479A-HD-PRO%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-aoc-q27g42ze",
    "category": "monitor",
    "rank": 9,
    "budget": "value",
    "channel": "tw",
    "brand": "AOC",
    "model": "Q27G42ZE",
    "name": "27 型 QHD 260Hz IPS 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 4453,
      "converted": 4453,
      "confidence": "2027-01-02 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Q27G42ZE 品號公開折扣價 NT$4,453。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABQRA900JJPCW/000001_1765505711.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABQR-A900JJPCW",
    "buyLabel": "PChome",
    "specs": [
      "27 吋 Fast IPS，2560 × 1440（QHD）",
      "DisplayPort 1.4 最高 260Hz（超頻），HDMI 2.0 最高 144Hz",
      "反應時間 0.3ms MPRT、1ms GtG",
      "Adaptive Sync，支援 HDR10",
      "VESA 100 × 100 mm",
      "重量：不含底座 3.45 kg，含底座 3.84 kg"
    ],
    "description": "用桌機打射擊遊戲，這台 27 吋 QHD Fast IPS 可搭配 Adaptive Sync。透過 DisplayPort 1.4 超頻可達 260Hz，接 HDMI 2.0 則以 144Hz 為限。",
    "descriptionSources": [
      "https://www.aoc.com/tw/gaming/monitors/q27g42ze_96",
      "https://mmd-aoc2.oss-cn-hongkong.aliyuncs.com/Products/Monitors/G%20Line/G42/Q27G42ZE/Q27G42ZE_leaflet_for_TW.pdf"
    ],
    "pros": [
      "QHD 下用 DisplayPort 可超頻至 260Hz",
      "支援 Adaptive Sync，提供兩組 HDMI 和一組 DisplayPort"
    ],
    "cons": [
      "QHD 透過 HDMI 最高 144Hz",
      "原廠底座僅列俯仰角度調整"
    ],
    "bestFor": "重視高刷新規格、預算有限的玩家。",
    "recommendation": "先看顯卡能否在 QHD 下穩定輸出高幀率，再決定是否需要 260Hz。含底座深約 19.8 公分，量桌深時要留出走線空間。換懸臂時請確認支架承重範圍涵蓋 3.45 公斤。",
    "score": 86,
    "voltage": "100–240V／50–60Hz，典型功耗 35W。",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "2K",
      "260Hz",
      "CP 值"
    ],
    "releaseDate": "2025-07",
    "historicalLow": {
      "status": "found",
      "amount": 3988,
      "currency": "TWD",
      "converted": 3988,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1266453715&cgp=4288",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【AOC】Q27G42ZE 27型IPS 2K 21:9 240Hz 電競螢幕(0.3ms/Adaptive Sync/HDR10/HDMI/DP)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【AOC】Q27G42ZE 27型IPS 2K 21:9 240Hz 電競螢幕(0.3ms/Adaptive Sync/HDR10/HDMI/DP)」最低價為 NT$3,988，最低點日期 2026-06-09。",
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
          "query": "site:reddit.com \"AOC Q27G42ZE\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AOC%20Q27G42ZE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AOC Q27G42ZE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AOC%20Q27G42ZE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AOC Q27G42ZE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AOC%20Q27G42ZE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AOC Q27G42ZE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AOC%20Q27G42ZE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"AOC Q27G42ZE\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22AOC%20Q27G42ZE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABQR-A900JJPCW",
      "value": 5,
      "count": 25,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-philips-27m2n2500nf",
    "category": "monitor",
    "rank": 10,
    "budget": "value",
    "channel": "tw",
    "brand": "Philips",
    "model": "27M2N2500NF",
    "name": "27 型 2K 144Hz IPS 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 3598,
      "converted": 3598,
      "confidence": "2027-01-02 核對 PChome 品號、供貨和公開報價",
      "note": "PChome 27M2N2500NF 品號公開折扣價 NT$3,598。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABQQA900K2OE1/000001_1780474188.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABQQ-A900K2OE1",
    "buyLabel": "PChome",
    "specs": [
      "27 吋",
      "2K/QHD",
      "144Hz",
      "IPS",
      "HDMI",
      "重量：3.04 kg（不含底座）"
    ],
    "description": "筆電只有 HDMI、桌機用 DisplayPort，這台 27 吋 Fast IPS 可讓兩台電腦各接一條線，兩種輸入都支援 QHD 144Hz。",
    "descriptionSources": [
      "https://www.philips.com.tw/c-p/27M2N2500NF_96/fast-ips-gaming-monitor-quad-hd-gaming-monitor"
    ],
    "pros": [
      "價格低",
      "2K 144Hz 基本盤完整",
      "品牌辨識度高"
    ],
    "cons": [
      "高階功能較少",
      "支架與色準非專業定位"
    ],
    "bestFor": "預算四千上下、想買知名品牌 2K 螢幕。",
    "recommendation": "文書與遊戲共用一台螢幕，可先確認顯卡在 QHD 下支援 144Hz。量桌深時預留鍵鼠操作空間，改用支架則按不含底座 3.04 公斤確認承重範圍。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "2K",
      "144Hz",
      "平價"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3693,
      "currency": "TWD",
      "converted": 3693,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABQQ-A900K2OE1",
      "sourceTitle": "PChome 商品頁：27 型 2K 144Hz IPS 電競螢幕（27M2N2500NF）",
      "evidenceSnippet": "PChome 同型號新品頁於 2026-07-14 顯示公開售價 NT$3,693，低於原先記錄史低。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-07-14",
      "note": "採用同型號新品頁可公開查核售價作為本次觀測到的最低價；排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示機、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips 27M2N2500NF\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%2027M2N2500NF%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips 27M2N2500NF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%2027M2N2500NF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips 27M2N2500NF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%2027M2N2500NF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips 27M2N2500NF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%2027M2N2500NF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips 27M2N2500NF\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%2027M2N2500NF%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-eizo-ev2740s",
    "category": "monitor",
    "rank": 11,
    "budget": "premium",
    "channel": "tw",
    "brand": "EIZO",
    "model": "FlexScan EV2740S",
    "name": "27 型 4K USB-C 70W 商務螢幕",
    "price": {
      "currency": "TWD",
      "amount": 28405,
      "converted": 28405,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome FlexScan EV2740S 品號公開折扣價 NT$28,405。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABGVA900JG58D/000001_1763013340.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABGV-A900JG58D",
    "buyLabel": "PChome",
    "specs": [
      "27 吋",
      "4K/UHD",
      "IPS",
      "USB-C PD 70W",
      "Auto EcoView",
      "重量：8.6 kg（含底座）；5.8 kg（不含底座）"
    ],
    "description": "每天帶筆電進出辦公室，回到座位只要一條 USB-C 線就能把畫面送到 27 吋 4K 螢幕，並為相容筆電提供最高 70W 電力。",
    "descriptionSources": [
      "https://www.eizo.com.tw/products/flexscan/ev2740s/index_spec.html"
    ],
    "pros": [
      "4K 文字與表格顯示細緻",
      "USB-C 單線影像與 70W 供電",
      "全球官網公告追溯延長為 7 年／30,000 小時"
    ],
    "cons": [
      "價格高於多數同級 27 吋 4K 螢幕",
      "台灣規格頁仍標 5 年，購買前須向總代理確認 7 年條款"
    ],
    "bestFor": "重視長時間辦公舒適、USB-C 筆電整線與長保固的工作者。",
    "recommendation": "想用一條線連接工作筆電，先確認顯卡支援 4K 影像輸出及 70W 供電是否足夠。量好桌深後，若要使用懸臂，請依不含底座 5.8 公斤核對支架承重。",
    "score": 86,
    "voltage": "AC 100–240V、50/60Hz",
    "warranty": "EIZO Global 自 2026-06-23 將 EV2740S 追溯納入購買日起 7 年／30,000 小時保固；台灣規格頁仍標全機、面板 5 年，台灣實際適用條款購買前向總代理確認",
    "tags": [
      "4K",
      "USB-C",
      "商務"
    ],
    "releaseDate": "2025-07-18",
    "historicalLow": {
      "status": "found",
      "amount": 28405,
      "currency": "TWD",
      "converted": 28405,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABGV-A900JG58D",
      "sourceTitle": "PChome 24h 購物：EIZO FlexScan EV2740S 黑色",
      "evidenceSnippet": "PChome 24h 購物於 2026-08-19 顯示同型號可信新品公開價 NT$28,405，低於既有史低 NT$28,900。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-08-19",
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
          "query": "site:reddit.com \"EIZO FlexScan EV2740S\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22EIZO%20FlexScan%20EV2740S%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"EIZO FlexScan EV2740S\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22EIZO%20FlexScan%20EV2740S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"EIZO FlexScan EV2740S\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22EIZO%20FlexScan%20EV2740S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"EIZO FlexScan EV2740S\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22EIZO%20FlexScan%20EV2740S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"EIZO FlexScan EV2740S\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22EIZO%20FlexScan%20EV2740S%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABGV-A900JG58D",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-xiaomi-a27qi-2026",
    "category": "monitor",
    "rank": 12,
    "budget": "value",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "A27Qi 2026",
    "name": "27 型 2K 120Hz 電腦螢幕",
    "price": {
      "currency": "TWD",
      "amount": 3488,
      "converted": 3488,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome A27Qi 2026 品號公開報價 NT$3,488。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABVOA900JMD8B/000001_1768285501.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABVO-A900JMD8B",
    "buyLabel": "PChome",
    "specs": [
      "27 吋",
      "2K/QHD",
      "120Hz",
      "2026 款",
      "平價",
      "重量：含底座 3.9 kg，不含底座未標示"
    ],
    "description": "想在同一個畫面對照網頁和筆記，這台 27 吋 2K 螢幕方便並排兩個視窗。最高 120Hz，快速捲動長文件時也能保持連貫。",
    "descriptionSources": [
      "https://www.mi.com/tw/product/xiaomi-2k-monitor-a27qi-2026/"
    ],
    "pros": [
      "價格低",
      "2K 120Hz",
      "外型簡潔"
    ],
    "cons": [
      "品牌售後與調校需接受小米風格",
      "遊戲規格不如 180Hz 以上款"
    ],
    "bestFor": "一般工作、學生與預算導向外接螢幕。",
    "recommendation": "想用較低預算升級 QHD 120Hz，先核對 2026 款型號、顯卡輸出和桌深。3.9 公斤含底座，若要選支架，需另查不含底座重量再比對承重範圍。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "2K",
      "120Hz",
      "低價"
    ],
    "releaseDate": "2026-02-24",
    "historicalLow": {
      "status": "found",
      "amount": 3039,
      "currency": "TWD",
      "converted": 3039,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABVO-A900JMD8B",
      "sourceTitle": "Xiaomi A27Qi 2026 原商品頁",
      "evidenceSnippet": "2026-12-09 原商品主標題：2K 電腦螢幕 A27Qi 2026(27型/2K/120Hz)；PChome DSABVO-A900JMD8B 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 20；採公開價 NT$3,039。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-09",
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
          "query": "site:reddit.com \"Xiaomi A27Qi 2026\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Xiaomi%20A27Qi%202026%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Xiaomi A27Qi 2026\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Xiaomi%20A27Qi%202026%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Xiaomi A27Qi 2026\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Xiaomi%20A27Qi%202026%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Xiaomi A27Qi 2026\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Xiaomi%20A27Qi%202026%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Xiaomi A27Qi 2026\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Xiaomi%20A27Qi%202026%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABVO-A900JMD8B",
      "value": 4.9,
      "count": 125,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-asus-proart-pa278qev",
    "category": "monitor",
    "rank": 14,
    "budget": "value",
    "channel": "tw",
    "brand": "ASUS",
    "model": "ProArt PA278QEV",
    "name": "27 型 2K IPS 專業螢幕",
    "price": {
      "currency": "TWD",
      "amount": 5968,
      "converted": 5968,
      "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "GAME 休閒館主商品 ASUS PA278QEV，國際條碼 4711387537558 標示現貨。 原頁單件 TWD 5,968，可選購。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABBIA900HKVGI/000001_1718699617.jpg",
    "buyUrl": "https://www.game4fun.com.tw/product/detail/9703?main=05",
    "buyLabel": "GAME 休閒館",
    "specs": [
      "27 吋",
      "2K/QHD",
      "IPS",
      "ProArt",
      "專業螢幕",
      "重量：不含底座約 4.2 kg，淨重約 6.9 kg"
    ],
    "description": "編排海報時，27 吋 QHD 畫面能替工具列和畫布都留出空間。這款 ProArt 提供多種色彩預設，方便依設計工作切換顯示模式。",
    "descriptionSources": ["https://www.asus.com/tw/displays-desktops/monitors/proart/proart-display-pa278qev/"],
    "pros": [
      "ProArt 系列",
      "價格親民",
      "適合創作入門"
    ],
    "cons": [
      "不是 4K",
      "刷新率非競技重點"
    ],
    "bestFor": "設計入門、修圖、影片剪輯與長時間文書。",
    "recommendation": "創作入門推薦：比一般低價 2K 更重視色彩與工作用途。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "GAME 休閒館台灣通路，購買前請向通路確認原廠保固年限、亮點條款及送修方式並保留購買憑證。",
    "tags": [
      "ProArt",
      "2K",
      "創作"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5688,
      "currency": "TWD",
      "converted": 5688,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABBI-A900JTZCP",
      "sourceTitle": "PChome 商品頁：27 型 2K IPS 專業螢幕（ProArt PA278QEV）",
      "evidenceSnippet": "PChome 同型號新品頁於 2026-07-14 顯示公開售價 NT$5,688，低於原先記錄史低。",
      "sourceKind": "retailer_page",
      "confidence": "high",
      "checkedAt": "2026-07-14",
      "note": "採用同型號新品頁可公開查核售價作為本次觀測到的最低價；排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示機、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ASUS ProArt PA278QEV\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20ProArt%20PA278QEV%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS ProArt PA278QEV\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20ProArt%20PA278QEV%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS ProArt PA278QEV\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20ProArt%20PA278QEV%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS ProArt PA278QEV\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20ProArt%20PA278QEV%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS ProArt PA278QEV\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20ProArt%20PA278QEV%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-asus-xg27ucg",
    "category": "monitor",
    "rank": 15,
    "budget": "mid",
    "channel": "tw",
    "brand": "ASUS",
    "model": "ROG Strix XG27UCG",
    "name": "27 型 4K 160Hz IPS USB-C 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 8988,
      "converted": 8988,
      "basis": "retailer_current",
      "confidence": "2026-12-28 核對相同版本、主商品價格及購買按鈕",
      "note": "德寶資訊列 ROG Strix XG27UCG 全新單機 NT$8,988，可加入購物車，預計 3 天出貨。出貨前仍須由店家確認庫存，未扣另領優惠券。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABW6A900K6A95/000001_1783555579.jpg",
    "buyUrl": "https://mall.iopenmall.tw/042771/index.php?action=product_detail&prod_no=P4277111165702",
    "buyLabel": "iOPEN Mall 光華商場德寶資訊",
    "specs": [
      "27 吋",
      "4K/UHD",
      "160Hz",
      "IPS",
      "USB-C",
      "重量：不含底座 3.8 kg，含底座 6.6 kg"
    ],
    "description": "角色扮演遊戲想看細緻風景，射擊對戰更在意速度，這台 27 吋 IPS 能在 4K 160Hz 和 Full HD 320Hz 兩種模式間切換。",
    "descriptionSources": ["https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-xg27ucg/spec/"],
    "pros": [
      "4K 160Hz 價格很強",
      "USB-C 加分",
      "ASUS 售後熟悉"
    ],
    "cons": [
      "通路預估 3 天出貨，急用請先確認交期",
      "若不用 4K 可省預算買 2K"
    ],
    "bestFor": "PS5/PC 雙用、想要 4K 高刷新的人。",
    "recommendation": "4K 電競 CP 推薦：規格對價格非常漂亮，有貨時值得優先看。",
    "score": 90,
    "voltage": "110V 台灣通路",
    "warranty": "德寶資訊標示台灣公司貨、原廠保固 3 年，請保留發票。",
    "tags": [
      "4K",
      "160Hz",
      "USB-C"
    ],
    "releaseDate": "2024-11-22",
    "historicalLow": {
      "status": "found",
      "amount": 7980,
      "currency": "TWD",
      "converted": 7980,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1283958095&cgp=7980",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【ASUS 華碩】ROG Strix XG27UCG 27型 4K 160Hz 電競螢幕",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【ASUS 華碩】ROG Strix XG27UCG 27型 4K 160Hz 電競螢幕」最低價為 NT$7,980，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"ASUS ROG Strix XG27UCG\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20ROG%20Strix%20XG27UCG%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS ROG Strix XG27UCG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20ROG%20Strix%20XG27UCG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS ROG Strix XG27UCG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20ROG%20Strix%20XG27UCG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS ROG Strix XG27UCG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20ROG%20Strix%20XG27UCG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS ROG Strix XG27UCG\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20ROG%20Strix%20XG27UCG%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-acer-predator-x27u-x2",
    "category": "monitor",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "brand": "Acer",
    "model": "Predator X27U X2",
    "name": "27 型 2K 240Hz OLED 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 10999,
      "converted": 10999,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原賣場目前缺貨或僅提供到貨通知。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DSABELA900IX8MS/000001_1754810956.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABEL-A900IX8MS",
    "buyLabel": "PChome 24h購物（當日價格／供貨待確認）",
    "specs": [
      "27 吋",
      "2K/QHD",
      "OLED",
      "240Hz",
      "0.03ms",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "想在桌上玩暗場多的冒險遊戲，這台 27 吋 QD-OLED 能呈現深黑背景。用 DisplayPort 可在 2560 × 1440 解析度下跑到 240Hz。",
    "descriptionSources": ["https://www.acer.com/tw-zh/predator/monitors/x27u-qd-oled/pdp/MM.V8XTT.001"],
    "pros": [
      "OLED 價格漂亮",
      "240Hz 適合競技",
      "Acer Predator 系列"
    ],
    "cons": [
      "OLED 需注意烙印保養",
      "亮度與保固條件要核對"
    ],
    "bestFor": "想用較低預算體驗 OLED 遊戲畫面的人。",
    "recommendation": "OLED 入門推薦：價格比多數 OLED 螢幕低，畫質升級感明顯。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "OLED",
      "240Hz",
      "電競"
    ],
    "releaseDate": "2025-07-23",
    "historicalLow": {
      "status": "found",
      "amount": 10999,
      "currency": "TWD",
      "converted": 10999,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1251611819&cgp=10999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：ACER 宏碁 Predator X27U X2 電競螢幕(27型/2K/240Hz/0.03ms/HDMI/DP/OLED)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / ACER 宏碁 Predator X27U X2 電競螢幕(27型/2K/240Hz/0.03ms/HDMI/DP/OLED)」最低價為 NT$10,999，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"Acer Predator X27U X2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Acer%20Predator%20X27U%20X2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Acer Predator X27U X2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Acer%20Predator%20X27U%20X2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Acer Predator X27U X2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Acer%20Predator%20X27U%20X2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Acer Predator X27U X2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Acer%20Predator%20X27U%20X2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Acer Predator X27U X2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Acer%20Predator%20X27U%20X2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-aoc-q27g4zmn",
    "category": "monitor",
    "rank": 17,
    "budget": "mid",
    "channel": "tw",
    "brand": "AOC",
    "model": "Q27G4ZMN",
    "name": "27 型 2K 240Hz Mini LED 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 7988,
      "converted": 7988,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "光華商店列公司貨 NT$7,988，分期金額另計。外島配送與運費須先向店家確認。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABTAA900IGUKX/000001_1742198541.jpg",
    "buyUrl": "https://www.gh3c.com.tw/index.php?app=goods&id=47360",
    "buyLabel": "光華商場網路商城（光華商店）",
    "specs": [
      "27 吋",
      "2K/QHD",
      "Mini LED",
      "240Hz",
      "1ms",
      "重量：不含底座 5.27 kg，整機淨重 7.05 kg"
    ],
    "description": "喜歡玩夜間街頭賽車，這台 27 吋 QHD 螢幕採 Fast VA 面板和 Mini LED 背光，兼顧霓虹燈的明暗對比與 240Hz 高更新率。",
    "descriptionSources": ["https://www.aoc.com/tw/gaming/monitors/q27g4zmn"],
    "pros": [
      "Mini LED 規格稀有",
      "2K 240Hz",
      "價格合理"
    ],
    "cons": [
      "Mini LED 分區與調校需看實測",
      "品牌售後不如一線大廠安心"
    ],
    "bestFor": "想要高亮 HDR 與高刷新，但擔心 OLED 烙印的人。",
    "recommendation": "Mini LED 推薦：規格完整，適合 OLED 以外的高階電競候選。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "光華商店標示台灣公司貨、三年保固，請保留購買憑證。",
    "tags": [
      "Mini LED",
      "240Hz",
      "HDR"
    ],
    "releaseDate": "2025-06-27",
    "historicalLow": {
      "status": "found",
      "amount": 7988,
      "currency": "TWD",
      "converted": 7988,
      "sourceUrl": "https://www.gh3c.com.tw/index.php?app=goods&id=47360",
      "sourceTitle": "AOC Q27G4ZMN 原商品頁",
      "evidenceSnippet": "2026-12-19 原商品主標題：AOC Q27G4ZMN 27吋 2K 電競螢幕 240Hz／Fast VA／1ms／Mini-LED 公司貨 光華；光華商場 3 樓 78 室光華商店刊登編號 47360，27 吋 2K 240Hz Mini LED 公司貨公開售價 NT$7,988，庫存 1 件，可直接購買。規格與台灣 AOC 官網一致，不採分期價。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"AOC Q27G4ZMN\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AOC%20Q27G4ZMN%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AOC Q27G4ZMN\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AOC%20Q27G4ZMN%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AOC Q27G4ZMN\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AOC%20Q27G4ZMN%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AOC Q27G4ZMN\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AOC%20Q27G4ZMN%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"AOC Q27G4ZMN\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22AOC%20Q27G4ZMN%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-samsung-oled-g5",
    "category": "monitor",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "brand": "Samsung",
    "model": "S27FG502SC Odyssey OLED G5",
    "name": "27 型 2K 180Hz QD-OLED Odyssey G5",
    "price": {
      "currency": "TWD",
      "amount": 9900,
      "converted": 9900,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-29 Yahoo 購物中心 S27FG502SC Odyssey OLED G5 單件 NT$9,900。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABONA900JTSHY/000001_1773805820.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12190292",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "27 吋",
      "2K/QHD",
      "QD-OLED",
      "180Hz",
      "0.03ms",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "從一般 2K 螢幕換到 OLED，又想保留熟悉的桌面大小，這台 27 吋 Odyssey G5 採 QD-OLED 面板，遊戲更新率最高 180Hz。",
    "descriptionSources": ["https://www.samsung.com/tw/monitors/gaming/odyssey-oled-g5-g50sf-27-inch-180hz-oled-qhd-ls27fg502scxzw/"],
    "pros": [
      "QD-OLED 畫質",
      "三星品牌",
      "價格相對高階 OLED 可接受"
    ],
    "cons": [
      "180Hz 不如 240/360Hz",
      "OLED 保養與保固需確認"
    ],
    "bestFor": "看重遊戲畫面、電影黑位與 OLED 對比的人。",
    "recommendation": "三星 OLED 推薦：畫質取向比純規格 Hz 更吸引人。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場標示原廠保固 3 年，範圍依原廠保固條款。",
    "tags": [
      "OLED",
      "Samsung",
      "遊戲"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 9108,
      "currency": "TWD",
      "converted": 9108,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12338443",
      "sourceTitle": "Yahoo 購物中心自營｜SAMSUNG 三星 S27FG502SC 27吋 Odyssey OLED G5 平面電競顯示器 G50SF",
      "evidenceSnippet": "2026-12-18 上午 07:38，Yahoo 自營賣場 12338443 的 S27FG502SC 可下單，單件 NT$9,900 享 92 折，頁面及庫存報價均為 NT$9,108。",
      "confidence": "medium",
      "sourceKind": "retailer_page",
      "checkedAt": "2026-12-18",
      "note": "單件公開折扣已於台灣時間 2026-12-18 上午 7:59:59 結束，僅作同型號新品史低紀錄。未扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Samsung S27FG502SC Odyssey OLED G5\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20S27FG502SC%20Odyssey%20OLED%20G5%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung S27FG502SC Odyssey OLED G5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20S27FG502SC%20Odyssey%20OLED%20G5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung S27FG502SC Odyssey OLED G5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20S27FG502SC%20Odyssey%20OLED%20G5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung S27FG502SC Odyssey OLED G5\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20S27FG502SC%20Odyssey%20OLED%20G5%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung S27FG502SC Odyssey OLED G5\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20S27FG502SC%20Odyssey%20OLED%20G5%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-gigabyte-m27up",
    "category": "monitor",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "brand": "GIGABYTE",
    "model": "M27UP",
    "name": "27 型雙模 4K 160Hz / FHD 320Hz 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 8540,
      "converted": 8540,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome M27UP 品號公開折扣價 NT$8,540。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABHUA900J98GT/000001_1758009805.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABHU-A900J65DW",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "27 吋",
      "4K/UHD",
      "160Hz",
      "FHD 320Hz",
      "KVM",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "上班筆電和遊戲桌機共用鍵盤滑鼠，可透過內建 KVM 切換。這台 27 吋螢幕工作時能用 4K 160Hz，打競技遊戲可改用 FHD 320Hz。",
    "descriptionSources": [
      "https://www.gigabyte.com/tw/Monitor/M27UP/sp"
    ],
    "pros": [
      "雙模很實用",
      "KVM 對筆電/桌機友善",
      "價格合理"
    ],
    "cons": [
      "雙模使用情境較特定",
      "色彩專業用途仍要校色"
    ],
    "bestFor": "同時接桌機與筆電、遊戲與工作切換的人。",
    "recommendation": "兩台電腦共用鍵鼠可用 KVM，玩遊戲時再依顯卡效能選 4K 160Hz 或 FHD 320Hz。購前請量桌深，改用懸臂要先確認不含底座重量與支架承重。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "原欣亞頁曾列三年保固，改由 PChome 購買時請向台灣技嘉與通路確認保固及送修條件。",
    "tags": [
      "4K",
      "雙模",
      "KVM"
    ],
    "releaseDate": "2025-06-12",
    "historicalLow": {
      "status": "found",
      "amount": 8490,
      "currency": "TWD",
      "converted": 8490,
      "sourceUrl": "https://www.sinya.com.tw/prod/216334",
      "sourceTitle": "GIGABYTE M27UP 原商品頁",
      "evidenceSnippet": "2026-12-04 原商品主標題：27 型雙模 4K 160Hz / FHD 320Hz 電競螢幕；2026-12-04 欣亞原M27UP完整標題與網路售價8490、購買數量1可選及主加入購物車；加購品1799/1499不採。 未扣個人券、點數或信用卡回饋。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"GIGABYTE M27UP\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GIGABYTE%20M27UP%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GIGABYTE M27UP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GIGABYTE%20M27UP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GIGABYTE M27UP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GIGABYTE%20M27UP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GIGABYTE M27UP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GIGABYTE%20M27UP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GIGABYTE M27UP\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GIGABYTE%20M27UP%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABHU-A900J65DW",
      "value": 4.6,
      "count": 10,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-benq-ma270u",
    "category": "monitor",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "BenQ",
    "model": "MA270U",
    "name": "27 型 4K Mac 外接護眼螢幕",
    "price": {
      "currency": "TWD",
      "amount": 16888,
      "converted": 16888,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-29 Yahoo 購物中心 MA270U 單件 NT$16,888。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABF1A900HW6JB/000001_1754623836.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11264826",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "27 吋",
      "4K/UHD",
      "IPS",
      "USB-C",
      "Mac 外接",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "MacBook 接上這台 27 吋 4K 螢幕，可切換到 M-book 色彩模式，方便對照兩邊的照片。寫程式和讀長文也各有專用顯示模式。",
    "descriptionSources": ["https://www.benq.com/zh-tw/monitor/home/ma270u/spec.html"],
    "pros": [
      "Mac 外接友善",
      "4K 細緻",
      "BenQ 護眼與售後"
    ],
    "cons": [
      "價格高於一般 4K",
      "非高刷新遊戲螢幕"
    ],
    "bestFor": "MacBook 使用者、設計文書與長時間辦公。",
    "recommendation": "Mac 外接推薦：不想研究相容性與色彩調校時，MA 系列省心。",
    "score": 89,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 原商品頁列原廠保固 3 年（產品故障）；依 BenQ 台灣保固條款辦理。",
    "tags": [
      "Mac",
      "4K",
      "USB-C"
    ],
    "releaseDate": "2024-09-27",
    "historicalLow": {
      "status": "found",
      "amount": 13697,
      "currency": "TWD",
      "converted": 13697,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1245308262&cgp=14144",
      "sourceTitle": "LBJ 比價撿便宜：BenQ MA270U 27 型 4K Mac 外接護眼螢幕價格歷史",
      "evidenceSnippet": "LBJ 原頁 PID 1245308262 曾在 2026-10-15、10-17、10-23、11-08、11-11 記錄 NT$13,697。Yahoo 同型原商品 11264826／35807676 再現公開單件 92 折 NT$13,697，兩個購買按鈕可用。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-11-14",
      "note": "同型台灣自營完整單台螢幕，未扣會員券、點數、登記或信用卡。近期同價促銷至台灣 2026-11-16 07:59:59；快速宅配達原頁 NT$480 免運門檻。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"BenQ MA270U\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BenQ%20MA270U%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BenQ MA270U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BenQ%20MA270U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BenQ MA270U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BenQ%20MA270U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BenQ MA270U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BenQ%20MA270U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BenQ MA270U\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BenQ%20MA270U%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11264826",
      "value": 4.9,
      "count": 9,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-benq-ew3290u",
    "category": "monitor",
    "rank": 21,
    "budget": "mid",
    "channel": "tw",
    "brand": "BenQ",
    "model": "EW3290U",
    "name": "32 型 4K USB-C 影音護眼螢幕",
    "price": {
      "currency": "TWD",
      "amount": 14888,
      "converted": 14888,
      "confidence": "2026-12-07 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-07 PChome 同EW3290U公開價NT$14,888，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABF1A900I90FS/000001_1736480988.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABF1-A900I90FS",
    "buyLabel": "PChome",
    "specs": [
      "32 吋",
      "4K/UHD",
      "IPS",
      "USB-C",
      "影音護眼",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "書桌同時是下班後看電影的地方，這台 32 吋 4K 螢幕內建 2.1 聲道喇叭與重低音，不必再挪出桌面空間放一對音箱。",
    "descriptionSources": ["https://www.benq.com/zh-tw/monitor/home/ew3290u/buy.html"],
    "pros": [
      "32 吋 4K 好用",
      "BenQ 護眼",
      "USB-C 對筆電方便"
    ],
    "cons": [
      "桌深不足會太大",
      "高刷新遊戲不是主軸"
    ],
    "bestFor": "影音、文書、程式多視窗與筆電外接。",
    "recommendation": "大尺寸 4K 推薦：需要空間與舒適度時，32 吋比 27 吋更有感。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "32吋",
      "4K",
      "USB-C"
    ],
    "releaseDate": "2025-03-05",
    "historicalLow": {
      "status": "found",
      "amount": 14143,
      "currency": "TWD",
      "converted": 14143,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABF1-A900I90FS",
      "sourceTitle": "PChome 24h 購物：BENQ EW3290U 影音護眼螢幕(32型/4K/HDMI/Type-C/IPS)",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-01 顯示同型號可信新品公開價 NT$14,143，低於既有史低 NT$14,144。",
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
          "query": "site:reddit.com \"BenQ EW3290U\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BenQ%20EW3290U%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BenQ EW3290U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BenQ%20EW3290U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BenQ EW3290U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BenQ%20EW3290U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BenQ EW3290U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BenQ%20EW3290U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BenQ EW3290U\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BenQ%20EW3290U%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABF1-A900I90FS",
      "value": 4.9,
      "count": 28,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-dell-u2724d",
    "category": "monitor",
    "rank": 22,
    "budget": "mid",
    "channel": "tw",
    "brand": "Dell",
    "model": "U2724D-4Y",
    "name": "27 型 2K IPS USB-C UltraSharp 螢幕",
    "price": {
      "currency": "TWD",
      "amount": 11958,
      "converted": 11958,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome U2724D-4Y 品號公開折扣價 NT$11,958。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABOMA900GS1DN/000001_1699955230.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABOM-A900GS1DN",
    "buyLabel": "PChome",
    "specs": [
      "27 吋",
      "2K/QHD",
      "IPS",
      "USB-C",
      "四年保",
      "重量：4.49 kg（僅面板/VESA 掛載）"
    ],
    "description": "常讀長篇文件或寫程式，可以把這台 27 吋 IPS Black 轉成直向，配合坐姿調整高度。QHD 解析度下支援 120Hz，方便快速捲頁。",
    "descriptionSources": [
      "https://www.dell.com/zh-tw/shop/dell-ultrasharp-27--u2724d/apd/210-bkmk/"
    ],
    "pros": [
      "UltraSharp 系列",
      "四年保固",
      "辦公與創作穩"
    ],
    "cons": [
      "同價位可買 4K 或 OLED",
      "遊戲規格普通"
    ],
    "bestFor": "公司採購、文字工作、設計入門與多螢幕辦公。",
    "recommendation": "長時間看試算表，可先用常坐的距離試看 27 吋 QHD 的字級。確認桌深及顯卡輸出後，若想騰出桌面，請按 4.49 公斤面板重量核對支架承重。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "UltraSharp",
      "商務",
      "四年保"
    ],
    "releaseDate": "2023-11-09",
    "historicalLow": {
      "status": "found",
      "amount": 11958,
      "currency": "TWD",
      "converted": 11958,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOM-A900GS1DN",
      "sourceTitle": "PChome 24h 購物：DELL U2724D-4Y 窄邊美型螢幕(27型/2K/HDMI/IPS/Type-C)",
      "evidenceSnippet": "PChome 24h 購物於 2026-10-23 顯示同型號可信新品公開價 NT$11,958，低於既有史低 NT$12,243。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-23",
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
          "query": "site:reddit.com \"Dell U2724D-4Y\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dell%20U2724D-4Y%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dell U2724D-4Y\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dell%20U2724D-4Y%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dell U2724D-4Y\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dell%20U2724D-4Y%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dell U2724D-4Y\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dell%20U2724D-4Y%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dell U2724D-4Y\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dell%20U2724D-4Y%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOM-A900GS1DN",
      "value": 5,
      "count": 42,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-dell-u2725qe",
    "category": "monitor",
    "rank": 23,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dell",
    "model": "U2725QE-4Y",
    "name": "27 型 4K Thunderbolt USB-C UltraSharp 螢幕",
    "price": {
      "currency": "TWD",
      "amount": 23643,
      "converted": 23643,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome U2725QE-4Y 品號公開折扣價 NT$23,643。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABOLA900IIFQG/000001_1744702043.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABOL-A900IIFQG",
    "buyLabel": "PChome",
    "specs": [
      "27 吋",
      "4K/UHD",
      "IPS",
      "Thunderbolt",
      "USB-C",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "常把工作筆電帶回家，這台 27 吋 4K 螢幕整合 Thunderbolt 集線器，方便連接桌上周邊。120Hz 更新率也適合剪片時拖曳時間軸。",
    "descriptionSources": [
      "https://www.dell.com/en-us/shop/monitors/apd/dell-ultrasharp-27-4k-thunderbolt-hub-monitor-u2725qe/u2725qe_monitor/-"
    ],
    "pros": [
      "端口擴充完整",
      "4K 細緻",
      "Dell 保固與商務支援"
    ],
    "cons": [
      "價格高",
      "非遊戲取向"
    ],
    "bestFor": "Mac/Windows 筆電工作站、擴充座需求與商務環境。",
    "recommendation": "常帶筆電往返辦公室，可先確認 Thunderbolt 相容性及顯卡的 4K 輸出能力。桌深要容得下鍵盤和底座，改掛懸臂前另查不含底座重量及支架承重。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "4K",
      "Thunderbolt",
      "商務"
    ],
    "releaseDate": "2025-02-25",
    "historicalLow": {
      "status": "found",
      "amount": 23643,
      "currency": "TWD",
      "converted": 23643,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOL-A900IIFQG",
      "sourceTitle": "PChome 24h 購物：DELL U2725QE-4Y 窄邊美型螢幕(27型/4K/HDMI/DP/IPS/Type-C/Thunderbolt)",
      "evidenceSnippet": "PChome 24h 購物於 2026-09-05 顯示同型號可信新品公開價 NT$23,643，低於既有史低 NT$24,888。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-09-05",
      "note": "採用 PChome 24h 購物當日可購商品的同型號新品公開價；不含會員券、點數、信用卡回饋、二手、福利、展示、拆封或整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 U2725QE 使用者回報明顯線圈噪音，常在低亮度、待機或低供電負載時較嚴重。",
      "issues": [
        {
          "title": "低亮度或低負載時線圈噪音",
          "detail": "部分換貨機仍有噪音；將亮度提高至約 80% 以上或提高 Thunderbolt／USB-C 供電負載可能減輕，但不是所有案例都有效。對高頻聲敏感者應在退換貨期內測試不同亮度、待機與供電情境。",
          "reportCount": 8,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Dell U2725QE owners - questions about coil whine",
              "url": "https://www.reddit.com/r/Monitors/comments/1lo952w/dell_u2725qe_owners_questions_about_coil_whine/"
            },
            {
              "platform": "Dell Community",
              "title": "U2725QE, coil whine",
              "url": "https://www.dell.com/community/en/conversations/monitors/u2725qe-coil-whine/685a37a316a3d04bdeebe2f9"
            },
            {
              "platform": "Dell Community",
              "title": "U2725QE, coil whine, #2",
              "url": "https://www.dell.com/community/en/conversations/monitors/u2725qe-coil-whine-2/6978bb81c678d13f02c5ab24"
            },
            {
              "platform": "Dell Community",
              "title": "Spulenfiepen DELL U2725QE",
              "url": "https://www.dell.com/community/de/conversations/displays/spulenfiepen-dell-u2725qe/67ce8da099b1bd4691924eb2"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOL-A900IIFQG",
      "value": 4.7,
      "count": 17,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-asus-xg32ucwg",
    "category": "monitor",
    "rank": 25,
    "budget": "premium",
    "channel": "tw",
    "brand": "ASUS",
    "model": "XG32UCWG",
    "name": "32 型 OLED 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 21212,
      "converted": 21212,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-29 Yahoo 購物中心 XG32UCWG 單件 NT$21,212。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABW5A900JNAEB/000001_1768452551.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12278209",
    "buyLabel": "Yahoo 自營｜XG32UCWG",
    "specs": [
      "32 吋",
      "OLED",
      "電競",
      "ASUS",
      "大尺寸",
      "重量：不含底座 4.5 kg，含底座 6.6 kg"
    ],
    "description": "想把單機遊戲裡的遠景看得更清楚，這台 32 吋級平面 OLED 可以用 4K 解析度遊玩，相容電腦最高能輸出 165Hz 畫面。",
    "descriptionSources": ["https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-oled-xg32ucwg/spec/"],
    "pros": [
      "32 吋 OLED",
      "ASUS 售後熟悉",
      "價格相對高階 OLED 可接受"
    ],
    "cons": [
      "規格細節需看頁面確認",
      "OLED 需保養"
    ],
    "bestFor": "單機遊戲、影音與桌面大畫面玩家。",
    "recommendation": "32 吋 OLED 推薦：價格比頂級款低，畫質升級感仍明顯。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營此賣場列 3 年保固，範圍依原廠條款，請保留購買證明。",
    "tags": [
      "OLED",
      "32吋",
      "ASUS"
    ],
    "releaseDate": "2025-10-31",
    "historicalLow": {
      "status": "found",
      "amount": 19888,
      "currency": "TWD",
      "converted": 19888,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABW5-A900JNAEB",
      "sourceTitle": "PChome 24h 購物：ASUS 華碩 XG32UCWG 32型 OLED電競螢幕",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-12 顯示同型號可信新品公開價 NT$19,888，低於既有史低 NT$20,888。",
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
          "query": "site:reddit.com \"ASUS XG32UCWG\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20XG32UCWG%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS XG32UCWG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20XG32UCWG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS XG32UCWG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20XG32UCWG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS XG32UCWG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20XG32UCWG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS XG32UCWG\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20XG32UCWG%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-asus-xg27aqdmes",
    "category": "monitor",
    "rank": 26,
    "budget": "mid",
    "channel": "tw",
    "brand": "ASUS",
    "model": "ROG Strix XG27AQDMES",
    "name": "27 型 2K 240Hz QD-OLED 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 9999,
      "converted": 9999,
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "良興商品 F4163513，ROG Strix OLED XG27AQDMES 公開單價 NT$9,999，未扣入會優惠。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABKBA900K092J/000001_1778642752.jpg",
    "buyUrl": "https://www.eclife.com.tw/pc_nb/moreinfo_210970.htm",
    "buyLabel": "良興購物網",
    "specs": [
      "27 吋",
      "2K/QHD",
      "QD-OLED",
      "240Hz",
      "0.03ms",
      "重量：4.9 kg（不含底座）"
    ],
    "description": "打遊戲時想把螢幕壓低，工作時再升高，這台 27 吋 QD-OLED 支架有 11 公分升降範圍。用 HDMI 也能達到 QHD 240Hz。",
    "descriptionSources": ["https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-oled-xg27aqdmes/spec/"],
    "pros": [
      "27 吋 QD-OLED 面板",
      "支援 240Hz 更新率",
      "良興商品頁標示原廠保固 3 年"
    ],
    "cons": [
      "OLED 保養仍需注意",
      "比 2K IPS 貴一倍左右"
    ],
    "bestFor": "想升級 OLED、又不想上兩三萬元旗艦的人。",
    "recommendation": "先確認顯示卡在常玩遊戲中的 2K 幀率。若經常長時間顯示固定工具列，購前可向原廠確認面板保固條件。",
    "score": 89,
    "voltage": "110V 台灣通路",
    "warranty": "良興列 ASUS 華碩保固 3 年，亮點、烙印與換修條件依原廠條款。",
    "tags": [
      "OLED",
      "240Hz",
      "ROG"
    ],
    "releaseDate": "2026-07-24",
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
      "checkedAt": "2026-07-17",
      "note": "原 PChome XG27AQDMES 史低頁於 2026-07-17 雖回應 HTTP 200，但商品 API 已回傳空白商品，無法再重現同型號與 NT$10,343 證據；其他可信通路只確認目前新品價，未找到可替代的公開史低證據，因此誠實改為找不到。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ASUS ROG Strix XG27AQDMES\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20ROG%20Strix%20XG27AQDMES%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS ROG Strix XG27AQDMES\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20ROG%20Strix%20XG27AQDMES%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS ROG Strix XG27AQDMES\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20ROG%20Strix%20XG27AQDMES%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS ROG Strix XG27AQDMES\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20ROG%20Strix%20XG27AQDMES%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS ROG Strix XG27AQDMES\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20ROG%20Strix%20XG27AQDMES%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-msi-271qrx",
    "category": "monitor",
    "rank": 27,
    "budget": "premium",
    "channel": "tw",
    "brand": "MSI",
    "model": "MPG 271QRX",
    "name": "27 型 WQHD 360Hz QD-OLED 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 18900,
      "converted": 18900,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 MPG 271QRX 單件 NT$18,900。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBC1ZA900HE04M/000001_1757303897.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12317370",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "27 吋",
      "2K/QHD",
      "QD-OLED",
      "360Hz",
      "MSI MPG",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "想用這台 27 吋 QD-OLED 玩高幀率射擊遊戲，透過 DisplayPort 或 USB-C 輸出 2K 360Hz 時，記得開啟 DSC 顯示串流壓縮。",
    "descriptionSources": ["https://tw.msi.com/Monitor/MPG-271QRX-QD-OLED/Specification", "https://tw.msi.com/faq/10836"],
    "pros": [
      "360Hz OLED",
      "MPG 高階系列",
      "適合競技與畫質兼顧"
    ],
    "cons": [
      "價格高",
      "庫存少",
      "Reddit 與 MSI 官方論壇已有達門檻的隨機短暫黑屏回報；現有證據不足以判定單一根因"
    ],
    "bestFor": "高階 FPS/MOBA 玩家與 OLED 競技需求。",
    "recommendation": "360Hz OLED 推薦：比 240Hz 更進一步，適合高階玩家；購買後應在退換貨期內以實際顯卡、線材與更新率長時間測試。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場標示 3 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "OLED",
      "360Hz",
      "MSI"
    ],
    "releaseDate": "2024-03-21",
    "historicalLow": {
      "status": "found",
      "amount": 16055,
      "currency": "TWD",
      "converted": 16055,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/MSI%E5%BE%AE%E6%98%9F-MPG-271QRX-QD-OLED-27%E5%9E%8B-2K-360Hz-HDR%E9%9B%BB%E7%AB%B6%E8%9E%A2%E5%B9%95-10958143.html",
      "sourceTitle": "MSI MPG 271QRX 同型號原通路商品頁",
      "evidenceSnippet": "2026-11-01 人工核對同型號新品公開價 16055 TWD，低於既有史低 17955。MSI微星 MPG 271QRX QD-OLED 27型 2K 360Hz HDR電競螢幕 | 27型螢幕 | Yahoo購物中心；/大宗採購入口 合作招商 App下載 Yahoo購物中心 搜尋 登入 購物中心首頁 帳戶總覽 訂單查詢 問答記錄 購物金 福利金 超贈點 折價券 電子票券 登記活動 收藏商品 我的愛店 智能客服 設定與其他 關於購物中心 購物須知 購物車 帳號綁定送 簡介 評價 (0) 詳情 猜你喜歡 MSI微星 MPG 271QRX QD-OLED 27型 2K 360Hz HDR電競螢幕 $ 16,055 $16,900 活動折後 ；Adaptive 防撕裂\",\"marketPrice\":\"18900\",\"currentPrice\":\"16900\",\"promotionPrice\":\"16055\",\"isFavorite({})\":false,\"isMobileOnly\":false,\"predi",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-01",
      "note": "同型號可信新品公開價；排除個人券、點數、信用卡回饋、二手、福利、展示、拆封與整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 MPG 271QRX 使用者跨站回報，使用中會隨機短暫黑屏，約一至數秒後自行恢復。",
      "issues": [
        {
          "title": "隨機短暫黑屏後自行恢復",
          "detail": "回報涵蓋不同更新率、DisplayPort 與 HDMI 情境，部分換線、更新韌體或調整系統設定後仍發生；現有證據不足以判定單一根因。建議在退換貨期內以實際顯卡、線材、HDR 與更新率長時間測試。",
          "reportCount": 9,
          "sources": [
            {
              "platform": "Reddit",
              "title": "MSI MPG 271QRX random black screens when at 240hz",
              "url": "https://www.reddit.com/r/MSI_Gaming/comments/1b6fmgi/msi_mpg_271qrx_random_black_screens_when_at_240hz/"
            },
            {
              "platform": "MSI Forum",
              "title": "MSI MPG 271QRX display keeps going black for a sec and then turns back on",
              "url": "https://forum-en.msi.com/index.php?threads/msi-mpg-271qrx-display-keeps-going-black-for-a-sec-and-then-turns-back-on.397545/"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "monitor-gigabyte-mo27q2a",
    "category": "monitor",
    "rank": 28,
    "budget": "mid",
    "channel": "tw",
    "brand": "GIGABYTE",
    "model": "MO27Q2A",
    "name": "27 型 280Hz QD-OLED 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 14990,
      "converted": 14990,
      "confidence": "2026-12-30 核對商品編號、主圖、單件售價及供貨條件",
      "note": "PChome 南紡購物中心單台 NT$14,990，廠商出貨，不適用 24 小時到貨。未扣折價券或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://img.pchome.com.tw/cs/items/DSABW5A900JI7X5/000001_1778225361.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABW5-A900JI7X5",
    "buyLabel": "PChome（南紡購物中心）",
    "specs": [
      "27 吋",
      "2K/QHD",
      "QD-OLED",
      "280Hz",
      "VESA DisplayHDR True Black 400",
      "重量：不含底座約 4.59 kg，含底座約 6.09 kg（原廠估值）"
    ],
    "description": "想用桌機玩 2K 280Hz 遊戲，偶爾也接筆電，這台 QD-OLED 的 USB-C 可傳影像，但供電上限 18W，筆電充電器建議留著。",
    "descriptionSources": [
      "https://www.gigabyte.com/tw/Monitor/MO27Q2A/sp"
    ],
    "pros": [
      "280Hz OLED",
      "內建喇叭",
      "價格中段"
    ],
    "cons": [
      "USB-C 的 18W 供電不足以替多數筆電充電",
      "OLED 保固細節要確認"
    ],
    "bestFor": "想要比 240Hz 更高、但不想上 360/480Hz 價格的人。",
    "recommendation": "OLED 中價推薦：規格完整，價格比頂級競技 OLED 友善。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "台灣通路列 3 年保固，亮暗點依技嘉認定。OLED 烙印的承保條件及送修方式請先向賣場確認。",
    "tags": [
      "OLED",
      "280Hz",
      "GIGABYTE"
    ],
    "releaseDate": "2025-06-18",
    "historicalLow": {
      "status": "found",
      "amount": 14111,
      "currency": "TWD",
      "converted": 14111,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1261618529&cgp=14666",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【GIGABYTE 技嘉】MO27Q2A 27型 280Hz QD-OLED 電競螢幕",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【GIGABYTE 技嘉】MO27Q2A 27型 280Hz QD-OLED 電競螢幕」最低價為 NT$14,111，最低點日期 2026-06-01。",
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
          "query": "site:reddit.com \"GIGABYTE MO27Q2A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GIGABYTE%20MO27Q2A%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GIGABYTE MO27Q2A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GIGABYTE%20MO27Q2A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GIGABYTE MO27Q2A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GIGABYTE%20MO27Q2A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GIGABYTE MO27Q2A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GIGABYTE%20MO27Q2A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GIGABYTE MO27Q2A\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GIGABYTE%20MO27Q2A%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "賣場未列到府安裝。請先確認桌深與顯卡輸出，若另購支架須核對 VESA 孔距及不含底座的機身重量。"
    }
  },
  {
    "id": "monitor-viewsonic-vg2719u",
    "category": "monitor",
    "rank": 29,
    "budget": "value",
    "channel": "tw",
    "brand": "ViewSonic",
    "model": "VG2719U-4K",
    "name": "27 型 4K IPS USB-C 人體工學螢幕",
    "price": {
      "amount": 7988,
      "converted": 7988,
      "currency": "TWD",
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對 Yahoo 主商品、完整型號與供貨",
      "note": "Yahoo 自營 VG2719U-4K 單台 NT$7,988，標示快速宅配，實際到貨日依收件地區確認。未計入登記回饋或點數。"
    },
    "image": "https://www.viewsonic.com/vsAssetFile/tw/img/slides/_lcd_display_%28new%29/VG2719U-4K/26-MON-VG2719U-4K-Product%20Photo_F01_pc.png",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12301961",
    "buyLabel": "Yahoo 購物中心",
    "specs": [
      "27 吋 IPS，3840 × 2160（4K UHD）",
      "60Hz，原廠標示 4ms GtG",
      "USB-C 影像輸入需支援 DisplayPort Alt Mode，供電最高 96W",
      "底座高度可調 15 公分，VESA 100 × 100 mm",
      "重量：不含底座 4.2 kg，含底座 6.2 kg"
    ],
    "description": "在家工作想少接幾條線，這台 27 吋 4K IPS 可透過 USB-C 傳輸影像並提供最高 96W 電力，還有可調整的支架與內建雙喇叭。",
    "descriptionSources": [
      "https://www.viewsonic.com/tw/products/sheet/VG2719U-4K"
    ],
    "pros": [
      "27 吋 4K，適合檢視小字和試算表",
      "USB-C",
      "支架功能較完整"
    ],
    "cons": [
      "更新率 60Hz，適合文書用途",
      "賣場規格列 1ms 和 8.4 公斤，原廠列 4ms，8.4 公斤為毛重"
    ],
    "bestFor": "文書、程式、多視窗與筆電外接。",
    "recommendation": "文書工作重視細字清晰度，請核對完整型號 VG2719U-4K 及顯卡的 4K 輸出能力。量桌深時留意底座空間，另購支架以不含底座 4.2 公斤核對承重。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場列原廠保固 3 年，範圍為產品故障。請保留購買憑證並另核對亮點保固條件。",
    "tags": [
      "4K",
      "USB-C",
      "人體工學"
    ],
    "releaseDate": "2026-07",
    "historicalLow": {
      "status": "found",
      "amount": 6890,
      "currency": "TWD",
      "converted": 6890,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABEZ-A900K1N6R",
      "sourceTitle": "PChome 24h 購物：ViewSonic VG2719U-4K 人體工學螢幕(27型/4K/HDMI/DP/喇叭/IPS/Type-C)",
      "evidenceSnippet": "PChome 24h 購物於 2026-07-23 顯示同型號可信新品公開價 NT$6,890，低於既有史低 NT$6,925。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-07-23",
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
          "query": "site:reddit.com \"ViewSonic VG2719U-4K\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ViewSonic%20VG2719U-4K%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ViewSonic VG2719U-4K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ViewSonic%20VG2719U-4K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ViewSonic VG2719U-4K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ViewSonic%20VG2719U-4K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ViewSonic VG2719U-4K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ViewSonic%20VG2719U-4K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ViewSonic VG2719U-4K\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ViewSonic%20VG2719U-4K%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "賣場未列到府安裝。請先確認桌深與顯卡輸出，若另購支架須核對 VESA 孔距及不含底座的機身重量。"
    }
  },
  {
    "id": "monitor-viewsonic-vx2740d",
    "category": "monitor",
    "rank": 30,
    "budget": "mid",
    "channel": "tw",
    "brand": "ViewSonic",
    "model": "VX2740D-4K",
    "name": "27 型 4K 160Hz IPS 雙模電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 8549,
      "converted": 8549,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome VX2740D-4K 品號公開折扣價 NT$8,549。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABOIA900K129O/000001_1779250013.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABOI-A900K129O",
    "buyLabel": "PChome",
    "specs": [
      "27 吋",
      "4K/UHD",
      "160Hz",
      "IPS",
      "雙模",
      "重量：不含底座 4.5 kg，淨重 5 kg"
    ],
    "description": "玩開放世界遊戲可以選 4K 160Hz，切到多人對戰則能用 Full HD 320Hz。這台 27 吋雙模螢幕也支援 G-SYNC 相容模式。",
    "descriptionSources": [
      "https://www.viewsonic.com/tw/products/sheet/VX2740D-4K"
    ],
    "pros": [
      "4K 160Hz 價格低",
      "ViewSonic 通路常見",
      "適合遊戲主機"
    ],
    "cons": [
      "高階 HDR 不是重點",
      "支架與色彩需看頁面"
    ],
    "bestFor": "PS5/PC 雙用與入門 4K 高刷新玩家。",
    "recommendation": "白天看細字、晚上打遊戲，可先核對顯卡是否支援 4K 160Hz，再決定是否需要雙模。請量好桌深，選懸臂時按不含底座 4.5 公斤核對支架承重。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "4K",
      "160Hz",
      "遊戲主機"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6565,
      "currency": "TWD",
      "converted": 6565,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOI-A900K129O",
      "sourceTitle": "PChome 24h 購物：ViewSonic VX2740D-4K 雙模電競螢幕(27型/4K/160Hz/1ms/HDMI/DP/IPS)",
      "evidenceSnippet": "PChome 24h 購物於 2026-10-29 顯示同型號可信新品公開價 NT$6,565，低於既有史低 NT$6,911。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-29",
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
          "query": "site:reddit.com \"ViewSonic VX2740D-4K\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ViewSonic%20VX2740D-4K%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ViewSonic VX2740D-4K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ViewSonic%20VX2740D-4K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ViewSonic VX2740D-4K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ViewSonic%20VX2740D-4K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ViewSonic VX2740D-4K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ViewSonic%20VX2740D-4K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ViewSonic VX2740D-4K\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ViewSonic%20VX2740D-4K%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOI-A900K129O",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-philips-27m2n3500pf",
    "category": "monitor",
    "rank": 31,
    "budget": "value",
    "channel": "tw",
    "brand": "Philips",
    "model": "27M2N3500PF",
    "name": "27 型 QHD 260Hz IPS 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 5118,
      "converted": 5118,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome 27M2N3500PF 品號公開折扣價 NT$5,118。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABQIA900J82S0/000001_1757486726.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABQI-A900J82S0",
    "buyLabel": "PChome",
    "specs": [
      "27 吋",
      "2K/QHD",
      "260Hz",
      "IPS",
      "0.3ms",
      "重量：3.69 kg（不含底座）"
    ],
    "description": "想讓這台 27 吋 QHD 螢幕跑到 260Hz，需用 DisplayPort、選擇 8 位元色彩並開啟超頻。若電腦只接 HDMI，最高為 144Hz。",
    "descriptionSources": [
      "https://www.philips.com.tw/c-p/27M2N3500PF_96/fast-ips-gaming-monitor-quad-hd-gaming-monitor"
    ],
    "pros": [
      "260Hz 價格好",
      "2K 規格完整",
      "品牌辨識度高"
    ],
    "cons": [
      "高階 HDR 與支架不是亮點",
      "與 AOC 同規格要比保固"
    ],
    "bestFor": "FPS/MOBA、預算五千上下的玩家。",
    "recommendation": "常玩射擊遊戲時，先比對顯卡在 QHD 下的幀率，再評估是否需要 260Hz。桌深有限想改用懸臂，請按不含底座 3.69 公斤核對支架承重。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "2K",
      "260Hz",
      "Philips"
    ],
    "releaseDate": "2025-11",
    "historicalLow": {
      "status": "found",
      "amount": 4738,
      "currency": "TWD",
      "converted": 4738,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABQI-A900J82S0",
      "sourceTitle": "PChome 24h 購物：PHILIPS 27M2N3500PF 電競螢幕(27型/QHD/260Hz/0.3ms/IPS/HDMI)",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-05 顯示同型號可信新品公開價 NT$4,738，低於既有史低 NT$4,833。",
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
          "query": "site:reddit.com \"Philips 27M2N3500PF\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%2027M2N3500PF%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips 27M2N3500PF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%2027M2N3500PF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips 27M2N3500PF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%2027M2N3500PF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips 27M2N3500PF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%2027M2N3500PF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips 27M2N3500PF\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%2027M2N3500PF%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABQI-A900J82S0",
      "value": 4.8,
      "count": 5,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-aoc-q27g40xmn",
    "category": "monitor",
    "rank": 32,
    "budget": "mid",
    "channel": "tw",
    "brand": "AOC",
    "model": "Q27G40XMN",
    "name": "27 型 2K 180Hz Mini LED 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 7599,
      "converted": 7599,
      "confidence": "2027-01-02 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Q27G40XMN 品號公開折扣價 NT$7,599。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABTAA900JBMD6/000001_1759809326.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABTA-A900JBMD6",
    "buyLabel": "PChome",
    "specs": [
      "27 吋 Fast VA，2560 × 1440（QHD）",
      "QD-Mini LED，1,152 區背光，DisplayHDR 1000",
      "DisplayPort 1.4 最高 180Hz，HDMI 2.0 最高 144Hz",
      "反應時間 1ms GtG",
      "VESA 100 × 100 mm",
      "重量：不含底座 5.38 kg，含底座 6.35 kg"
    ],
    "description": "喜歡暗處有火光或陽光穿透樹林的遊戲場景，這台 27 吋 Mini LED 有 1,152 區背光和 180Hz 更新率，通過 DisplayHDR 1000 認證。",
    "descriptionSources": [
      "https://www.aoc.com/tw/gaming/monitors/q27g40xmn_96",
      "https://mmd-aoc2.oss-cn-hongkong.aliyuncs.com/Products/Monitors/G%20Line/G40/Q27G40XMN/Q27G40XMN_leaflet_for_TW.pdf"
    ],
    "pros": [
      "1,152 區 Mini LED 背光，通過 DisplayHDR 1000 認證",
      "QHD 搭配 DisplayPort 可達 180Hz"
    ],
    "cons": [
      "QHD 經 HDMI 最高 144Hz",
      "部分使用者回報幀率波動時畫面會閃爍"
    ],
    "bestFor": "想要亮度與 HDR，但不想買 OLED 的玩家。",
    "recommendation": "常玩明暗反差大的遊戲，可先看分區控光實測，並確認顯卡能從 DisplayPort 輸出 QHD 180Hz。含底座深約 19.4 公分，量桌深時要留出走線空間。換懸臂時請確認支架承重範圍涵蓋 5.38 公斤。",
    "score": 83,
    "voltage": "100–240V／50–60Hz，典型功耗 37W。",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mini LED",
      "2K",
      "HDR"
    ],
    "releaseDate": "2025-04-17",
    "historicalLow": {
      "status": "found",
      "amount": 6755,
      "currency": "TWD",
      "converted": 6755,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABTA-A900JBMD6",
      "sourceTitle": "PChome 24h 購物：AOC Q27G40XMN 電競螢幕(27型/2K/180Hz/1ms/Mini-LED)",
      "evidenceSnippet": "PChome 24h 購物於 2026-10-23 顯示同型號可信新品公開價 NT$6,755，低於既有史低 NT$7,111。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-23",
      "note": "採用 PChome 24h 購物當日可購商品的同型號新品公開價；不含會員券、點數、信用卡回饋、二手、福利、展示、拆封或整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Q27G40XMN 使用者反映，在 VRR、高更新率或遊戲幀率變動時會出現畫面閃爍。",
      "issues": [
        {
          "title": "VRR 或高更新率下畫面閃爍",
          "detail": "案例發生條件不完全相同，部分可透過 V-Sync、鎖幀或降至 120Hz 改善；此現象也可能受顯示卡驅動及 VA 面板 VRR 特性影響，不應直接視為已確認的硬體故障。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Best Buy",
              "title": "AOC Q27G40XMN customer reviews",
              "url": "https://www.bestbuy.com/site/reviews/aoc-27-q27g40xmn-mini-led-qhd-180hz-gaming-monitor-black/6617199"
            },
            {
              "platform": "Reddit",
              "title": "Has anyone gotten the AOC Q27G40XMN yet and have any feedback?",
              "url": "https://www.reddit.com/r/Monitors/comments/1k5y8zq/has_anyone_gotten_the_aoc_q27g40xmn_yet_and_have/"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABTA-A900JBMD6",
      "value": 5,
      "count": 9,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-samsung-oled-g6-500",
    "category": "monitor",
    "rank": 33,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "S27FG602SC Odyssey OLED G6",
    "name": "27 型 2K 500Hz OLED Odyssey G6",
    "price": {
      "currency": "TWD",
      "amount": 19900,
      "converted": 19900,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "新光三越 skm online 三星 S27FG602SC 27 吋 Odyssey OLED G6 G60SF 台灣公司貨單台 NT$19,900，未扣會員點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABSLA900JNWTU/000001_1768983299.jpg",
    "buyUrl": "https://online.skm.com.tw/product/2239170111003",
    "buyLabel": "新光三越 skm online",
    "specs": [
      "27 吋",
      "2K/QHD",
      "OLED",
      "500Hz",
      "HDMI 2.1",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "主要玩競技射擊，電腦也能穩定輸出數百幀，這台 27 吋 OLED G6 可在 QHD 解析度下使用最高 500Hz，方便追蹤快速移動的對手。",
    "descriptionSources": ["https://www.samsung.com/tw/monitors/gaming/odyssey-oled-g6-g60sf-27-inch-500hz-oled-qhd-ls27fg602scxzw/"],
    "pros": [
      "500Hz 極高刷新",
      "OLED 反應速度",
      "Samsung 旗艦規格"
    ],
    "cons": [
      "價格高",
      "需要高階顯卡才吃滿"
    ],
    "bestFor": "頂級 FPS 玩家與高階桌機。",
    "recommendation": "競技旗艦推薦：只有真的追 500Hz 才需要它，否則 240Hz OLED 更划算。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "新光三越標示台灣公司貨，請保留發票或三星保卡，購前確認保固期限、OLED 烙印及亮暗點條款。",
    "tags": [
      "OLED",
      "500Hz",
      "旗艦"
    ],
    "releaseDate": "2025-08-12",
    "historicalLow": {
      "status": "found",
      "amount": 16111,
      "currency": "TWD",
      "converted": 16111,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11726607",
      "sourceTitle": "Samsung S27FG602SC Odyssey OLED G6 同型新品通路價",
      "evidenceSnippet": "2026-11-13 Yahoo 自營 gdid 11726607 exact S27FG602SC 新品 27 吋 500Hz 主商品可購，主頁 NT$26,900 減公開一件折 NT$10,789，單件折後 NT$16,111，滿 NT$480 宅配免運。活動頁原資料截止 2026-11-30 23:59:59（台灣）；不扣會員券、刷卡或點數。舊 PChome DSABSL-A900JNWTU 原頁留品名但 API 沒有可購商品資料。 此價低於已查得的同型號史低。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-13",
      "note": "採同型號可信新品公開價格，扣除額外回饋前。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Samsung S27FG602SC Odyssey OLED G6\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20S27FG602SC%20Odyssey%20OLED%20G6%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung S27FG602SC Odyssey OLED G6\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20S27FG602SC%20Odyssey%20OLED%20G6%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung S27FG602SC Odyssey OLED G6\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20S27FG602SC%20Odyssey%20OLED%20G6%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung S27FG602SC Odyssey OLED G6\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20S27FG602SC%20Odyssey%20OLED%20G6%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung S27FG602SC Odyssey OLED G6\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20S27FG602SC%20Odyssey%20OLED%20G6%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-dell-aw3225qf",
    "category": "monitor",
    "rank": 34,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dell",
    "model": "Alienware AW3225QF",
    "name": "32 型 4K 240Hz OLED Alienware 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 32193,
      "converted": 32193,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Alienware AW3225QF 品號公開折扣價 NT$32,193。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABOKA900HB1B5/000001_1710325731.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABOK-A900HB1B5",
    "buyLabel": "PChome",
    "specs": [
      "32 吋",
      "4K/UHD",
      "OLED",
      "240Hz",
      "HDMI 2.1",
      "重量：6 kg（僅面板，VESA 掛載）"
    ],
    "description": "想在桌上用曲面螢幕看杜比視界電影，也要玩高畫質遊戲，這台 32 吋 QD-OLED 支援 4K 240Hz，使用最高更新率需相容的 DSC 設備。",
    "descriptionSources": [
      "https://www.dell.com/zh-tw/shop/alienware-32-4k-qd-oled--aw3225qf/apd/210-blnz/"
    ],
    "pros": [
      "4K OLED 畫質頂級",
      "240Hz",
      "Dell/Alienware 保固較安心"
    ],
    "cons": [
      "價格高",
      "需要大桌深與高階顯卡"
    ],
    "bestFor": "高階遊戲、影音與想一次到位的玩家。",
    "recommendation": "想用 32 吋曲面 OLED 玩 4K 240Hz 遊戲，先確認顯卡和 DSC 支援。桌深要留出足夠觀看距離，改掛懸臂前請按 6 公斤面板重量核對支架承重。",
    "score": 91,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "4K",
      "OLED",
      "Alienware"
    ],
    "releaseDate": "2024-02",
    "historicalLow": {
      "status": "found",
      "amount": 29651,
      "currency": "TWD",
      "converted": 29651,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOK-A900HB1B5",
      "sourceTitle": "PChome DELL AW3225QF-3Y 原商品頁",
      "evidenceSnippet": "2026-12-09 本輪原頁主區公開單件活動「一日限定任選95折」，15:00至23:59:59，任選1件享95折；主價NT$31,212再折為NT$29,651，與同SKU DSABOK-A900HB1B5 API Price.Low 29,651／Qty 2互證，可下單、PChome倉庫出貨24小時到貨。獨立價格追蹤器79天記錄最低為NT$31,212且12/09日期點同額，並有早上原頁同額完整存證；本輪NT$29,651低於該已確認歷史基準，追蹤器本身尚未記入29,651。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-09",
      "note": "同型號 AW3225QF-3Y 台灣新品；以原日公開單件95折新低，配合獨立價格追蹤79天最低31,212與上午同日原頁存證交叉驗證。活動至2026-12-09 23:59:59（台灣時間），不含個人券、點數與信用卡回饋；僅為可驗證來源紀錄低點，不宣稱全網或自上市以來最低。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 AW3225QF 使用者回報早期包裝保護材會摩擦 OLED 面板，開箱即出現污痕、蜂巢壓痕或微刮痕。",
      "issues": [
        {
          "title": "包裝保護材造成面板污痕或微刮痕",
          "detail": "這是早期包裝的歷史回報。2026-08-31 補核 Dell 官方 KB 000321630，已明確記載後期 AW3225QF 的可撕保護膜；另有 2024 年 5 月買家確認收到有膜且完好的機器。官方 KB 說明的是撕膜聲音，不能據此推定所有批次刮痕均已排除。保留原逐人證據日期，收貨仍應立即檢查面板並在退換貨期內處理異常。",
          "reportCount": 11,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Poll: Does Your New Alienware AW3225QF Have Micro scratches / Smudges due to Bubble Wrap Packaging?",
              "url": "https://old.reddit.com/r/OLED_Gaming/comments/1au0vt8/poll_does_your_new_alienware_aw3225qf_have_micro/"
            },
            {
              "platform": "Dell Community",
              "title": "AW3225QF, screen scratches",
              "url": "https://www.dell.com/community/en/conversations/alienware-desktops/aw3225qf-screen-scratches/65cfe5920217a51eb1a3fde2"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOK-A900HB1B5",
      "value": 5,
      "count": 62,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-acer-ed343cur-j0",
    "category": "monitor",
    "rank": 36,
    "budget": "value",
    "channel": "tw",
    "brand": "Acer",
    "model": "ED343CUR J0",
    "name": "34 型 21:9 UWQHD 120Hz 曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 5999,
      "converted": 5999,
      "confidence": "2027-01-01 核對AUTOBUY 購物中心同款商品及購買選項",
      "basis": "retailer_current",
      "note": "AUTOBUY 購物中心 ED343CUR J0 單件 NT$5,999。單台含稅免運，不含其他加購或套組。"
    },
    "image": "https://products.autobuy.tw/IA1309300017821_670cdf3e.jpg",
    "buyUrl": "https://www.autobuy.tw/3c/prod_389122_5318",
    "buyLabel": "AUTOBUY 購物中心",
    "specs": [
      "34 吋",
      "3440x1440 / 21:9",
      "120Hz",
      "VA",
      "曲面",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "做試算表常要來回拖動橫向捲軸，這台 34 吋曲面螢幕有 3440 × 1440 的寬畫面，可同時看到更多欄位，更新率最高 120Hz。",
    "descriptionSources": [
      "https://shop.accord-tec.com.tw/product/acer-%E5%AE%8F%E7%A2%81-ed343cur-j0-%E6%9B%B2%E9%9D%A2%E8%9E%A2%E5%B9%9534%E5%9E%8B-2k-120hz-1ms-va/",
      "https://www.autobuy.tw/3c/prod_389122_5318"
    ],
    "pros": [
      "34 吋 UWQHD 價格低",
      "120Hz 比一般辦公螢幕順",
      "21:9 適合多視窗工作"
    ],
    "cons": [
      "VA 面板拖影與可視角不如 IPS/OLED",
      "支架與色彩功能偏基本"
    ],
    "bestFor": "預算有限、想先試 21:9 寬螢幕做文書、程式與一般遊戲的人。",
    "recommendation": "想用 21:9 並排檢視文件，先量桌寬和桌深，確認顯卡支援 3440 × 1440、120Hz。選購懸臂前另查不含底座重量，並核對支架能否承受 34 吋曲面螢幕。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "AUTOBUY 標示原廠保固 3 年，須保留購買憑證，以台灣原廠受理範圍為準。",
    "tags": [
      "寬螢幕",
      "21:9",
      "UWQHD",
      "曲面"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5224,
      "currency": "TWD",
      "converted": 5224,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1273683689&cgp=5499",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Acer 宏碁】ED343CUR J0 34型 VA 2K 21:9 120Hz曲面電競螢幕(傾斜/喇叭/1ms)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Acer 宏碁】ED343CUR J0 34型 VA 2K 21:9 120Hz曲面電競螢幕(傾斜/喇叭/1ms)」最低價為 NT$5,224，最低點日期 2026-06-19。",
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
          "query": "site:reddit.com \"Acer ED343CUR J0\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Acer%20ED343CUR%20J0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Acer ED343CUR J0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Acer%20ED343CUR%20J0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Acer ED343CUR J0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Acer%20ED343CUR%20J0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Acer ED343CUR J0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Acer%20ED343CUR%20J0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Acer ED343CUR J0\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Acer%20ED343CUR%20J0%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-gigabyte-gs34wqca",
    "category": "monitor",
    "rank": 37,
    "budget": "value",
    "channel": "tw",
    "brand": "GIGABYTE",
    "model": "GS34WQCA",
    "name": "34 型 21:9 WQHD 120Hz 1500R 曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 7115,
      "converted": 7115,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome GS34WQCA 品號公開折扣價 NT$7,115。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABSZA900JOMA1/000001_1769572714.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABSZ-A900JOMA1",
    "buyLabel": "PChome",
    "specs": [
      "34 吋",
      "WQHD / 21:9",
      "120Hz",
      "1500R",
      "120% sRGB",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "剪輯旅遊影片時，這台 34 吋超寬螢幕能把時間軸拉得更長。1500R 曲面讓畫面兩側向座位靠攏，最高支援 120Hz。",
    "descriptionSources": [
      "https://www.gigabyte.com/tw/Monitor/GS34WQCA/sp"
    ],
    "pros": [
      "34 吋寬螢幕入門價位",
      "1500R 曲率適合近距離寬螢幕",
      "技嘉通路常見"
    ],
    "cons": [
      "120Hz 不算高刷旗艦",
      "VA 面板需接受暗部拖影風險"
    ],
    "bestFor": "想要平價 34 吋曲面、偶爾玩遊戲、桌深不大的使用者。",
    "recommendation": "想用 21:9 玩遊戲，先核對顯卡輸出及遊戲的寬螢幕支援。1500R 曲面需留意桌深和兩側空間，選支架前請先查面板重量與曲面螢幕承重上限。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "寬螢幕",
      "21:9",
      "WQHD",
      "曲面"
    ],
    "releaseDate": "2025-08-22",
    "historicalLow": {
      "status": "found",
      "amount": 5990,
      "currency": "TWD",
      "converted": 5990,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1282347662&cgp=5990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【GIGABYTE 技嘉】GS34WQCA 34型WQHD VA 16:9 120Hz電競螢幕(1ms/FreeSync/HDMI/DP)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【GIGABYTE 技嘉】GS34WQCA 34型WQHD VA 16:9 120Hz電競螢幕(1ms/FreeSync/HDMI/DP)」最低價為 NT$5,990，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"GIGABYTE GS34WQCA\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GIGABYTE%20GS34WQCA%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GIGABYTE GS34WQCA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GIGABYTE%20GS34WQCA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GIGABYTE GS34WQCA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GIGABYTE%20GS34WQCA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GIGABYTE GS34WQCA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GIGABYTE%20GS34WQCA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GIGABYTE GS34WQCA\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GIGABYTE%20GS34WQCA%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-msi-pro-mp341cqw-e12",
    "category": "monitor",
    "rank": 38,
    "budget": "value",
    "channel": "tw",
    "brand": "MSI",
    "model": "PRO MP341CQW E12",
    "name": "34 型 UWQHD 120Hz 曲面美型螢幕",
    "price": {
      "currency": "TWD",
      "amount": 6588,
      "converted": 6588,
      "confidence": "2026-12-22 核對原商品主區公開價與供貨條件",
      "note": "2026-12-22 PChome 同PRO MP341CQW E12公開價NT$6,588，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABPFA900K0AJK/000001_1778658221.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABT5-A900JT58S",
    "buyLabel": "PChome 24h 購物（易飛 3C）",
    "specs": [
      "34 吋",
      "UWQHD",
      "120Hz",
      "1500R",
      "內建喇叭",
      "重量：整機淨重 7.1 kg，不含底座重量未標示"
    ],
    "description": "想一邊開視訊會議、一邊對照簡報，這台 34 吋曲面螢幕能並排兩個寬視窗。內建喇叭可播放會議聲音，桌上不必多放音箱。",
    "descriptionSources": ["https://tw.msi.com/Business-Productivity-Monitor/PRO-MP341CQW-E12/Specification"],
    "pros": [
      "34 吋 UWQHD 價格合理",
      "內建喇叭方便臨時使用",
      "MSI EyesErgo 護眼定位明確"
    ],
    "cons": [
      "不是高階電競或 OLED",
      "內建喇叭音質不會取代外接喇叭"
    ],
    "bestFor": "工作為主、偶爾娛樂，想要一台簡單大視野螢幕的人。",
    "recommendation": "工作寬螢幕推薦：比純電競款安靜，適合辦公桌和居家工作混用。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "原廠保固 36 個月。請保留發票並登錄購買日期，未登錄時請向微星確認出廠條碼的保固起算日。",
    "tags": [
      "寬螢幕",
      "21:9",
      "UWQHD",
      "文書"
    ],
    "releaseDate": "2026-04-09",
    "historicalLow": {
      "status": "found",
      "amount": 5988,
      "currency": "TWD",
      "converted": 5988,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1271534656&cgp=6288",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【MSI 微星】MSI 微星 PRO MP341CQW E12 曲面電腦螢幕 34吋 120Hz 1ms 2k 內建喇叭 電腦螢幕 白色",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【MSI 微星】MSI 微星 PRO MP341CQW E12 曲面電腦螢幕 34吋 120Hz 1ms 2k 內建喇叭 電腦螢幕 白色」最低價為 NT$5,988，最低點日期 2026-06-09。",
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
          "query": "site:reddit.com \"MSI PRO MP341CQW E12\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22MSI%20PRO%20MP341CQW%20E12%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MSI PRO MP341CQW E12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22MSI%20PRO%20MP341CQW%20E12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"MSI PRO MP341CQW E12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22MSI%20PRO%20MP341CQW%20E12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"MSI PRO MP341CQW E12\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22MSI%20PRO%20MP341CQW%20E12%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"MSI PRO MP341CQW E12\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22MSI%20PRO%20MP341CQW%20E12%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-aoc-cu34g4",
    "category": "monitor",
    "rank": 39,
    "budget": "value",
    "channel": "tw",
    "brand": "AOC",
    "model": "CU34G4",
    "name": "34 型 WQHD 180Hz 1500R 曲面電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 6888,
      "converted": 6888,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 CU34G4 單件 NT$6,888。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABQRA900JPRWC/000001_1770367990.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12265368",
    "buyLabel": "Yahoo 自營｜CU34G4",
    "specs": [
      "34 吋",
      "3440x1440 / 21:9",
      "180Hz",
      "0.5ms MPRT",
      "1500R",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "玩支援超寬畫面的飛行模擬遊戲，34 吋 1500R 曲面能把座艙往兩側延伸。透過 DisplayPort 可用 3440 × 1440、180Hz 遊玩。",
    "descriptionSources": ["https://www.aoc.com/tw/gaming/monitors/cu34g4_96"],
    "pros": [
      "180Hz 比多數平價 34 吋更順",
      "價格仍不到萬元",
      "21:9 適合沉浸遊戲與多視窗"
    ],
    "cons": [
      "VA 面板不是每個人都喜歡",
      "HDR 與色彩不是高階主打"
    ],
    "bestFor": "想買 34 吋寬螢幕打遊戲，又不想上 OLED 價格的人。",
    "recommendation": "寬螢幕 CP 推薦：價格、刷新率與尺寸最均衡，是多數人先看的 34 吋選項。",
    "score": 90,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營此賣場列 3 年保固，範圍依原廠條款，請保留購買證明。",
    "tags": [
      "寬螢幕",
      "21:9",
      "180Hz",
      "CP 值"
    ],
    "releaseDate": "2025-01-20",
    "historicalLow": {
      "status": "found",
      "amount": 6488,
      "currency": "TWD",
      "converted": 6488,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABQR-A900JPRWC",
      "sourceTitle": "PChome 24h 購物：AOC CU34G4 曲面電競螢幕(34型/WQHD/180Hz/0.5ms/VA)",
      "evidenceSnippet": "PChome 24h 購物於 2026-07-23 顯示同型號可信新品公開價 NT$6,488，低於既有史低 NT$6,543。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-07-23",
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
          "query": "site:reddit.com \"AOC CU34G4\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AOC%20CU34G4%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AOC CU34G4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AOC%20CU34G4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AOC CU34G4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AOC%20CU34G4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AOC CU34G4\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AOC%20CU34G4%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"AOC CU34G4\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22AOC%20CU34G4%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-acer-ed340cur-x0",
    "category": "monitor",
    "rank": 40,
    "budget": "value",
    "channel": "tw",
    "brand": "Acer",
    "model": "ED340CUR X0",
    "name": "34 型 UWQHD 200Hz 曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 6599,
      "converted": 6599,
      "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-14 PChome 同ED340CUR X0公開價NT$6,599，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABTEA900JSV4E/000001_1773130247.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABTE-A900JSV4E",
    "buyLabel": "PChome",
    "specs": [
      "34 吋 21:9 VA 曲面螢幕，曲率 1500R。",
      "UWQHD 3440 × 1440，DisplayPort 1.4 最高 200Hz，HDMI 最高 100Hz。",
      "1ms",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "想在 34 吋曲面螢幕上玩高速賽車，這台 VA 面板採 1500R 曲率。用 DisplayPort 接相容顯示卡，最高可跑 3440 × 1440、200Hz。",
    "descriptionSources": [
      "https://store.acer.com/zh-tw/ed340cur-x0"
    ],
    "pros": [
      "200Hz 規格亮眼",
      "價格仍低",
      "34 吋 UWQHD 視野好"
    ],
    "cons": [
      "隨附 HDMI 線在原生解析度最高 100Hz，跑 200Hz 須另備相容 DisplayPort 1.4 線。",
      "部分遊戲不支援 21:9 畫面，購買前先確認。"
    ],
    "bestFor": "想在七千元上下買到 34 吋高刷新寬螢幕的人。",
    "recommendation": "想以 3440 × 1440 跑 200Hz，先確認顯卡有相容的 DisplayPort 輸出及足夠效能。34 吋曲面螢幕要預留桌深和觀看距離，另裝懸臂前須確認不含底座的實重與曲面支架承重。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "寬螢幕",
      "21:9",
      "200Hz",
      "電競"
    ],
    "releaseDate": "2026-07-09",
    "historicalLow": {
      "status": "found",
      "amount": 5499,
      "currency": "TWD",
      "converted": 5499,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1275471429&cgp=6999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Acer 宏碁】ED340CUR X0 34型 VA 2K 21:9 200Hz曲面電競螢幕(1500R/傾斜/喇叭/HDR10/1ms)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Acer 宏碁】ED340CUR X0 34型 VA 2K 21:9 200Hz曲面電競螢幕(1500R/傾斜/喇叭/HDR10/1ms)」最低價為 NT$5,499，最低點日期 2026-05-21。",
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
          "query": "site:reddit.com \"Acer ED340CUR X0\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Acer%20ED340CUR%20X0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Acer ED340CUR X0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Acer%20ED340CUR%20X0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Acer ED340CUR X0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Acer%20ED340CUR%20X0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Acer ED340CUR X0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Acer%20ED340CUR%20X0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Acer ED340CUR X0\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Acer%20ED340CUR%20X0%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABTE-A900JSV4E",
      "value": 4.5,
      "count": 2,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-asus-xg34wcdms",
    "category": "monitor",
    "rank": 41,
    "budget": "premium",
    "channel": "tw",
    "brand": "ASUS",
    "model": "ROG Strix XG34WCDMS",
    "name": "34 型 UWQHD 280Hz QD-OLED 曲面電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 25888,
      "converted": 25888,
      "confidence": "2026-12-23 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-23 原賣場缺貨或僅提供到貨通知。保留先前參考價，實際售價及交期請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DSABKBA900K0YA0/000001_1779246107.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900K0YA0",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "34 吋",
      "3440x1440",
      "280Hz",
      "QD-OLED",
      "USB-C",
      "重量：不含底座 5.2 kg，含底座 7.4 kg"
    ],
    "description": "幫實況影片剪精華，34 吋超寬畫面方便並排預覽和素材庫。回到遊戲時，這台 QD-OLED 能在 3440 × 1440 下提供最高 280Hz 更新率。",
    "descriptionSources": ["https://rog.asus.com/tw/monitors/32-to-34-inches/rog-strix-oled-xg34wcdms/spec/?config=90LM0D20-B019D1"],
    "pros": [
      "QD-OLED 對比與反應速度優秀",
      "280Hz 高刷新率",
      "ROG 售後與 OLED 保固資訊較完整"
    ],
    "cons": [
      "價格明顯高於 VA 寬螢幕",
      "OLED 仍需注意長時間靜態畫面"
    ],
    "bestFor": "高階遊戲、影音與想要 21:9 OLED 沉浸感的人。",
    "recommendation": "34 吋 OLED 推薦：比 49 吋容易放進一般桌面，畫質與刷新率都很強。",
    "score": 91,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "寬螢幕",
      "OLED",
      "280Hz",
      "USB-C"
    ],
    "releaseDate": "2026-07-24",
    "historicalLow": {
      "status": "found",
      "amount": 25543,
      "currency": "TWD",
      "converted": 25543,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900K0YA0",
      "sourceTitle": "PChome 商品頁：34 型 UWQHD 280Hz QD-OLED 曲面電競螢幕（ROG Strix XG34WCDMS）",
      "evidenceSnippet": "PChome 同型號新品頁於 2026-07-14 顯示公開售價 NT$25,543，低於原先記錄史低。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-07-14",
      "note": "採用同型號新品頁可公開查核售價作為本次觀測到的最低價；排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示機、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ASUS ROG Strix XG34WCDMS\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20ROG%20Strix%20XG34WCDMS%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS ROG Strix XG34WCDMS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20ROG%20Strix%20XG34WCDMS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS ROG Strix XG34WCDMS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20ROG%20Strix%20XG34WCDMS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS ROG Strix XG34WCDMS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20ROG%20Strix%20XG34WCDMS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS ROG Strix XG34WCDMS\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20ROG%20Strix%20XG34WCDMS%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900K0YA0",
      "value": 5,
      "count": 20,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-samsung-s34dg852sc",
    "category": "monitor",
    "rank": 42,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "S34DG852SC",
    "name": "34 型 OLED G8 21:9 175Hz 曲面智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 24900,
      "converted": 24900,
      "confidence": "2026-11-30 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-11-30 Yahoo購物中心同S34DG852SC公開價NT$24,900，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABUFA900K03Q2/000001_1778565462.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/SAMSUNG%E4%B8%89%E6%98%9F-34%E5%90%8B-Odyssey-OLED-G8-%E6%9B%B2%E9%9D%A2%E9%9B%BB%E7%AB%B6%E9%A1%AF%E7%A4%BA%E5%99%A8-G85SD-S34DG8-12090389.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "34 吋",
      "UWQHD / 21:9",
      "OLED",
      "175Hz",
      "智慧聯網",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "臥室想用同一台螢幕打電動和追劇，這款 34 吋 OLED G8 內建智慧聯網功能，接電腦則能在超寬曲面畫面上玩 175Hz 遊戲。",
    "descriptionSources": ["https://www.samsung.com/tw/monitors/gaming/odyssey-oled-g8-34-inch-oled-ultra-wqhd-ls34dg852scxzw/"],
    "pros": [
      "OLED 畫質與反應速度強",
      "智慧聯網功能可獨立看影音",
      "外型與抗眩光處理佳"
    ],
    "cons": [
      "價格高於一般 34 吋",
      "175Hz 不如最新 240/280Hz OLED"
    ],
    "bestFor": "桌面想兼顧 PC 遊戲、主機與影音串流的人。",
    "recommendation": "影音型 OLED 推薦：如果會把螢幕當小電視用，OLED G8 的智慧功能很加分。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "寬螢幕",
      "OLED",
      "智慧聯網",
      "21:9"
    ],
    "releaseDate": "2024",
    "historicalLow": {
      "status": "found",
      "amount": 22900,
      "currency": "TWD",
      "converted": 22900,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/SAMSUNG%E4%B8%89%E6%98%9F-34%E5%90%8B-Odyssey-OLED-G8-%E6%9B%B2%E9%9D%A2%E9%9B%BB%E7%AB%B6%E9%A1%AF%E7%A4%BA%E5%99%A8-G85SD-S34DG8-12090389.html",
      "sourceTitle": "Yahoo購物中心：SAMSUNG三星 34吋 Odyssey OLED G8 曲面電競顯示器 G85SD S34DG852SC | 電視 | Yahoo購物中心",
      "evidenceSnippet": "Yahoo購物中心於 2026-11-04 顯示同型號可信新品公開價 NT$22,900，低於既有史低 NT$24,153。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-04",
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
          "query": "site:reddit.com \"Samsung S34DG852SC\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20S34DG852SC%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung S34DG852SC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20S34DG852SC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung S34DG852SC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20S34DG852SC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung S34DG852SC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20S34DG852SC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung S34DG852SC\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20S34DG852SC%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-aoc-pd34",
    "category": "monitor",
    "rank": 43,
    "budget": "premium",
    "channel": "tw",
    "brand": "AOC",
    "model": "PD34",
    "name": "34 型 Porsche Design 240Hz QD-OLED 曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 22610,
      "converted": 22610,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome PD34 品號公開折扣價 NT$22,610。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABQRA900K5BI4/000001_1782298311.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABQR-A900K5BI4",
    "buyLabel": "PChome",
    "specs": [
      "34 吋",
      "WQHD / 21:9",
      "QD-OLED",
      "240Hz",
      "1800R",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "喜歡保時捷設計風格，也常用方向盤玩賽車，PD34 將 34 吋 QD-OLED 做成 1800R 曲面，最高 240Hz，適合支援超寬視野的遊戲。",
    "descriptionSources": [
      "https://aoc.com/vn/products/770/leaflet?language=en-US#page=2"
    ],
    "pros": [
      "QD-OLED 240Hz",
      "設計感強",
      "21:9 遊戲沉浸感佳"
    ],
    "cons": [
      "價格高",
      "設計溢價不是每個人都需要"
    ],
    "bestFor": "想要高階 OLED，又在意螢幕外觀和桌面質感的人。",
    "recommendation": "喜歡沉浸式賽車畫面，可先確認遊戲支援 21:9，顯卡能否在寬螢幕解析度下跑到高幀率。桌深需留出觀看距離，改掛支架前另查不含底座重量及曲面螢幕承重限制。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "寬螢幕",
      "QD-OLED",
      "240Hz",
      "設計"
    ],
    "releaseDate": "2024-09-18",
    "historicalLow": {
      "status": "found",
      "amount": 22610,
      "currency": "TWD",
      "converted": 22610,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABQR-A900K5BI4",
      "sourceTitle": "AOC PD34 原商品頁",
      "evidenceSnippet": "2026-12-19 原商品主標題：AGON Pro PD34 PORSCHE DESIGN 曲面電競螢幕(34型/WQHD/HDR/240Hz/0.03ms/QD-OLED)；PChome DSABQR-A900K5BI4 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 1；採公開價 NT$22,610。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"AOC PD34\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AOC%20PD34%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AOC PD34\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AOC%20PD34%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AOC PD34\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AOC%20PD34%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AOC PD34\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AOC%20PD34%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"AOC PD34\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22AOC%20PD34%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-samsung-s49fg916e",
    "category": "monitor",
    "rank": 44,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "S49FG916E",
    "name": "49 型 Odyssey G9 Dual QHD 144Hz 32:9 曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 22900,
      "converted": 22900,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DSABW5A900K1VVE/000001_1779865665.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABW5-A900K1VVE",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "49 吋",
      "5120x1440 / 32:9",
      "144Hz",
      "1000R",
      "HDR600",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "想用單一螢幕取代兩台並排的 2K 螢幕，這台 49 吋曲面螢幕有 5120 × 1440 解析度，中間沒有邊框，還能同時顯示兩台電腦的畫面。",
    "descriptionSources": ["https://www.fest.com.tw/products/samsung-s49fg916ec"],
    "pros": [
      "32:9 大視野非常適合多工",
      "Dual QHD 比 3840x1080 細緻",
      "價格比 OLED G9 低很多"
    ],
    "cons": [
      "桌深與桌寬需求高",
      "建議搭配高承重懸臂支架或穩固原廠腳架"
    ],
    "bestFor": "想用一台螢幕取代雙 27 吋的人，尤其是剪輯、交易、多文件與模擬遊戲。",
    "recommendation": "49 吋 CP 推薦：Dual QHD 加上 144Hz，價格比 OLED 版本親切，是超寬大螢幕甜蜜點。",
    "score": 90,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "寬螢幕",
      "49吋",
      "32:9",
      "Dual QHD"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 22900,
      "currency": "TWD",
      "converted": 22900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1282285706&cgp=22900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Samsung 三星 三星 49吋 S49FG916E Odyssey G9 曲面電競顯示器",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / Samsung 三星 三星 49吋 S49FG916E Odyssey G9 曲面電競顯示器」最低價為 NT$22,900，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"Samsung S49FG916E\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20S49FG916E%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung S49FG916E\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20S49FG916E%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung S49FG916E\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20S49FG916E%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung S49FG916E\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20S49FG916E%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung S49FG916E\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20S49FG916E%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-samsung-s49dg932scxzw",
    "category": "monitor",
    "rank": 45,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "S49DG932SCXZW",
    "name": "49 型 Odyssey OLED G9 Dual QHD 240Hz 曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 36900,
      "converted": 36900,
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-28 PChome 同S49DG932SCXZW公開價NT$36,900，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM10A900HZCPE/000001_1781766568.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBM10-A900HZCPE",
    "buyLabel": "PChome",
    "specs": [
      "49 吋",
      "5120x1440 / 32:9",
      "OLED",
      "240Hz",
      "0.03ms",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "想在模擬駕駛時把左右後照鏡都放進視野，這台 49 吋 OLED 有雙 QHD 的畫面寬度與 240Hz 更新率，選遊戲時可先確認超寬比例支援。",
    "descriptionSources": ["https://www.samsung.com/tw/monitors/gaming/odyssey-oled-g9-49-inch-oled-dual-qhd-ls49dg932scxzw/"],
    "pros": [
      "49 吋 OLED 沉浸感極強",
      "240Hz 與 0.03ms 反應快速",
      "可取代雙螢幕配置"
    ],
    "cons": [
      "價格高",
      "大型 OLED 更需要注意靜態畫面與支架承重"
    ],
    "bestFor": "高階遊戲、模擬器、影音創作和想要一台超寬 OLED 主螢幕的人。",
    "recommendation": "49 吋 OLED 推薦：畫質與速度都頂，但務必確認桌深與支架至少能承受螢幕重量。",
    "score": 89,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "寬螢幕",
      "49吋",
      "OLED",
      "32:9"
    ],
    "releaseDate": "2024",
    "historicalLow": {
      "status": "found",
      "amount": 34500,
      "currency": "TWD",
      "converted": 34500,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBM10-A900HZCPE",
      "sourceTitle": "PChome 24h 購物：【限時快閃】SAMSUNG 三星 49吋 Odyssey OLED G9 曲面電競螢幕 S49DG932SCXZW",
      "evidenceSnippet": "PChome 24h 購物於 2026-09-08 顯示同型號可信新品公開價 NT$34,500，低於既有史低 NT$34,900。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-09-08",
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
          "query": "site:reddit.com \"Samsung S49DG932SCXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20S49DG932SCXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung S49DG932SCXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20S49DG932SCXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung S49DG932SCXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20S49DG932SCXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung S49DG932SCXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20S49DG932SCXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung S49DG932SCXZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20S49DG932SCXZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBM10-A900HZCPE",
      "value": 4.8,
      "count": 8,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-aoc-ag456uczd",
    "category": "monitor",
    "rank": 46,
    "budget": "premium",
    "channel": "tw",
    "brand": "AOC",
    "model": "AG456UCZD",
    "name": "45 型 21:9 OLED 240Hz 800R 曲面電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 38888,
      "converted": 38888,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 38,888，購前請先確認供貨與實際金額。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DSABW9A900K5BHI/000001_1782298284.jpg",
    "buyUrl": "https://www.momoshop.com.tw/TP/TP0001232/goodsDetail/TP00012320000398",
    "buyLabel": "momo購物（價格與供貨待確認）",
    "specs": [
      "45 吋",
      "21:9",
      "OLED",
      "240Hz",
      "800R",
      "重量：不含底座 11.35 kg，含底座 13.35 kg"
    ],
    "description": "想讓賽車遊戲的畫面延伸到視野兩側，這台 45 吋 OLED 採彎度較大的 800R 曲面，搭配最高 240Hz 更新率，適合寬敞的遊戲桌。",
    "descriptionSources": [
      "https://www.aoc.com/tw/gaming/monitors/ag456uczd"
    ],
    "pros": [
      "45 吋 21:9 沉浸感強",
      "OLED 240Hz",
      "800R 曲率適合包覆視野"
    ],
    "cons": [
      "先量桌深與坐距，懸臂需能支撐 11.35 kg 面板，並確認相容 800R 曲面螢幕。",
      "文字細緻度不一定適合所有文書工作"
    ],
    "bestFor": "以遊戲、影音和沉浸感為主，桌面空間充足的人。",
    "recommendation": "45 吋 OLED 適合賽車遊戲。先確認顯卡能否在 3440 × 1440 下發揮高更新率，並預留桌深和足夠的支架承重。以文書為主時，可比較其他尺寸的像素密度。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "請向實際賣場及台灣原廠確認保固範圍和送修方式。",
    "tags": [
      "寬螢幕",
      "45吋",
      "OLED",
      "大螢幕"
    ],
    "releaseDate": "2024-03-26",
    "historicalLow": {
      "status": "found",
      "amount": 37777,
      "currency": "TWD",
      "converted": 37777,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1264935872&cgp=38888",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【AOC】AOC AG456UCZD 45型 OLED 2K 240Hz 21:9 曲面電競螢幕(0.01ms/HDMI/HDR)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【AOC】AOC AG456UCZD 45型 OLED 2K 240Hz 21:9 曲面電競螢幕(0.01ms/HDMI/HDR)」最低價為 NT$37,777，最低點日期 2026-05-16。",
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
          "query": "site:reddit.com \"AOC AG456UCZD\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AOC%20AG456UCZD%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AOC AG456UCZD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AOC%20AG456UCZD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AOC AG456UCZD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AOC%20AG456UCZD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AOC AG456UCZD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AOC%20AG456UCZD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"AOC AG456UCZD\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22AOC%20AG456UCZD%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-lg-45gx90sa",
    "category": "monitor",
    "rank": 47,
    "budget": "premium",
    "channel": "tw",
    "brand": "LG",
    "model": "45GX90SA-B",
    "name": "45 型 UltraGear 21:9 OLED 240Hz 智慧曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 37900,
      "converted": 37900,
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "PChome 24h 購物 LG 45GX90SA-B，45 吋 WQHD OLED 單台公開價 NT$37,900，未計折價券與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBC1ZA900J732D/000001_1780394558.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABRB-A900IVX8Y",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "45 吋",
      "WQHD / 21:9",
      "OLED",
      "240Hz",
      "webOS",
      "重量：含底座 13.5 kg，不含底座未標示"
    ],
    "description": "想關掉電腦後繼續看串流影片，這台 45 吋曲面 OLED 內建 webOS，附智慧滑鼠遙控器。接回電腦則能用 240Hz 玩遊戲。",
    "descriptionSources": ["https://www.lg.com/tw/partners/monitors/ultragear-gaming/45gx90sa-b/"],
    "pros": [
      "45 吋 OLED 畫面震撼",
      "webOS 可獨立使用串流",
      "LG OLED 調校與品牌口碑強"
    ],
    "cons": [
      "價格高",
      "大尺寸 21:9 對桌深與坐距要求高"
    ],
    "bestFor": "想把工作桌變成遊戲/影音主戰場，又喜歡 LG OLED 生態的人。",
    "recommendation": "45 吋曲面螢幕需要較深的桌面。以內建 webOS 看影音可省去開機步驟。官方列出的 13.5 kg 包含底座，選懸臂前仍需查面板重量和曲面支援。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "寬螢幕",
      "45吋",
      "OLED",
      "智慧聯網"
    ],
    "releaseDate": "2025-04-03",
    "historicalLow": {
      "status": "found",
      "amount": 37900,
      "currency": "TWD",
      "converted": 37900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=638516659&cgp=38990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：LG 樂金 45吋 45GX90SA-B WQHD 240Hz OLED曲面智慧電競螢幕 公司貨 廠商直送",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「蝦皮商城 - 蝦皮直營 - 3C家電館 / LG 樂金 45吋 45GX90SA-B WQHD 240Hz OLED曲面智慧電競螢幕 公司貨 廠商直送」最低價為 NT$37,900，最低點日期 2026-02-02。",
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
          "query": "site:reddit.com \"LG 45GX90SA-B\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%2045GX90SA-B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG 45GX90SA-B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%2045GX90SA-B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG 45GX90SA-B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%2045GX90SA-B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG 45GX90SA-B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%2045GX90SA-B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG 45GX90SA-B\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%2045GX90SA-B%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABRB-A900IVX8Y",
      "value": 5,
      "count": 11,
      "checkedAt": "2026-12-28"
    }
  },
  {
    "id": "monitor-samsung-s57cg952nc",
    "category": "monitor",
    "rank": 48,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "S57CG952NC",
    "name": "57 型 Odyssey Neo G9 Dual UHD 240Hz Mini LED 曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 69900,
      "converted": 69900,
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-24 PChome 單件 NT$69,900。57 型曲面單機，廠商出貨，超大材積配送及安裝費用請先確認。未扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM10A900GQLSE/000001_1783054239.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABT5-A900J8G5R",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "57 吋",
      "7680x2160 / 32:9",
      "Mini LED",
      "240Hz",
      "1000R",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "工作時要並排兩個 4K 桌面，下班又想玩模擬飛行，這台 57 吋 Mini LED 有 7680 × 2160 解析度和 1000R 曲面，適合大桌面。",
    "descriptionSources": ["https://www.samsung.com/tw/business/monitors/gaming/odyssey-neo-g9-g95nc-57-inch-240hz-curved-dual-uhd-ls57cg952ncxzw/"],
    "pros": [
      "57 吋 Dual UHD 工作區巨大",
      "Mini LED 與 HDR 規格高",
      "240Hz 旗艦定位"
    ],
    "cons": [
      "價格高且非常吃顯卡",
      "支架需特別確認 57 吋與重量支援"
    ],
    "bestFor": "頂級模擬器、金融交易、多工工作站與有足夠桌深的大桌使用者。",
    "recommendation": "超大寬螢幕旗艦：只有真的需要 57 吋 Dual UHD 才值得，懸臂支架建議看 27kg/30kg 級距。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "PChome 刊登列原廠 36 個月產品保固，請保留發票與機身序號。",
    "tags": [
      "寬螢幕",
      "57吋",
      "32:9",
      "Mini LED"
    ],
    "releaseDate": "2023-10",
    "historicalLow": {
      "status": "found",
      "amount": 63990,
      "currency": "TWD",
      "converted": 63990,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBM10-A900GQLSE",
      "sourceTitle": "PChome｜Samsung S57CG952NC 57 吋 Odyssey Neo G9",
      "evidenceSnippet": "2026-11-26 實查 PChome DMBM10-A900GQLSE 台灣版 S57CG952NC，公開價 NT$63,990，庫存 1 件，原頁可立即購買且未標預購。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限台灣 57 吋款，當時含基本桌放安裝。原刊登目前已轉預購。未扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Samsung S57CG952NC\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20S57CG952NC%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung S57CG952NC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20S57CG952NC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung S57CG952NC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20S57CG952NC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung S57CG952NC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20S57CG952NC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung S57CG952NC\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20S57CG952NC%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-dell-u3425we",
    "category": "monitor",
    "rank": 49,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dell",
    "model": "U3425WE-5Y",
    "name": "34 型 21:9 IPS Black 120Hz USB-C 商務曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 37893,
      "converted": 37893,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome U3425WE-5Y 品號公開折扣價 NT$37,893。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABOMA900HIJN3/000001_1716881117.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABOM-A900HIJN3",
    "buyLabel": "PChome",
    "specs": [
      "34 吋",
      "3440x1440 / 21:9",
      "IPS",
      "120Hz",
      "Type-C",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "公司筆電和家用桌機輪流用，這台 34 吋曲面螢幕整合 Thunderbolt 集線器和 KVM，能共用一套鍵盤滑鼠，也有足夠寬度並排兩份報表。",
    "descriptionSources": [
      "https://www.dell.com/en-us/shop/p/APD/210-BMDS/"
    ],
    "pros": [
      "Dell UltraSharp 商務口碑佳",
      "USB-C 與辦公連接性完整",
      "IPS 類型更適合文字與色彩穩定"
    ],
    "cons": [
      "價格遠高於平價 34 吋 VA",
      "不是高階電競取向"
    ],
    "bestFor": "MacBook/筆電外接、長時間文書、程式與會議使用者。",
    "recommendation": "想在同一畫面並排文件和試算表，先量 34 吋曲面螢幕所需的桌寬與桌深，再確認顯卡支援 3440 × 1440、120Hz。支架需核對適用尺寸及承重，購前另查不含底座重量。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "寬螢幕",
      "21:9",
      "USB-C",
      "商務"
    ],
    "releaseDate": "2024",
    "historicalLow": {
      "status": "found",
      "amount": 37893,
      "currency": "TWD",
      "converted": 37893,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOM-A900HIJN3",
      "sourceTitle": "PChome 商品頁：34 型 21:9 IPS Black 120Hz USB-C 商務曲面螢幕（U3425WE-5Y）",
      "evidenceSnippet": "PChome 同型號新品頁於 2026-07-14 顯示公開售價 NT$37,893，低於原先記錄史低。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-07-14",
      "note": "採用同型號新品頁可公開查核售價作為本次觀測到的最低價；排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示機、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dell U3425WE-5Y\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dell%20U3425WE-5Y%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dell U3425WE-5Y\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dell%20U3425WE-5Y%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dell U3425WE-5Y\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dell%20U3425WE-5Y%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dell U3425WE-5Y\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dell%20U3425WE-5Y%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dell U3425WE-5Y\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dell%20U3425WE-5Y%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABOM-A900HIJN3",
      "value": 4.6,
      "count": 5,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-msi-mpg-491cqp",
    "category": "monitor",
    "rank": 50,
    "budget": "premium",
    "channel": "tw",
    "brand": "MSI",
    "model": "MPG 491CQP",
    "name": "49 型 DQHD QD-OLED 144Hz Type-C 曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 31255,
      "converted": 31255,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome MPG 491CQP 品號公開折扣價 NT$31,255。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABPDA900H9PEB/000001_1709257135.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABPD-A900H9PEB",
    "buyLabel": "PChome",
    "specs": [
      "49 吋",
      "5120x1440 / 32:9",
      "QD-OLED",
      "144Hz",
      "Type-C 90W",
      "重量：未標示（通路頁未明確列出）"
    ],
    "description": "用筆電剪長影片，這台 49 吋 QD-OLED 能攤開 5120 像素寬的時間軸。USB-C 可傳影像並為相容筆電提供最高 90W 電力。",
    "descriptionSources": [
      "https://tw.msi.com/Monitor/MPG-491CQP-QD-OLED/Specification"
    ],
    "pros": [
      "49 吋 QD-OLED 價格具競爭力",
      "Type-C 90W 與 KVM 對筆電族方便",
      "32:9 可取代雙螢幕"
    ],
    "cons": [
      "144Hz 不如 240Hz OLED G9",
      "仍需高承重支架或穩固大桌"
    ],
    "bestFor": "同時接桌機與筆電、需要 32:9 大工作區與 OLED 畫質的人。",
    "recommendation": "想用一台螢幕取代雙螢幕，先量桌寬、桌深並核對顯卡能否輸出 5120 × 1440、144Hz。掛載前需確認不含底座重量，選明示適用 49 吋曲面且承重足夠的支架，請兩人一起安裝。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "寬螢幕",
      "49吋",
      "QD-OLED",
      "Type-C"
    ],
    "releaseDate": "2024-03-21",
    "historicalLow": {
      "status": "found",
      "amount": 31255,
      "currency": "TWD",
      "converted": 31255,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1216821164&cgp=32900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【MSI 微星】MPG 491CQP QD-OLED 49型 DQHD 144Hz 電競曲面顯示器(0.03ms/ClearMR 8000/HDR400/1800R)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【MSI 微星】MPG 491CQP QD-OLED 49型 DQHD 144Hz 電競曲面顯示器(0.03ms/ClearMR 8000/HDR400/1800R)」最低價為 NT$31,255，最低點日期 2026-05-13。",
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
          "query": "site:reddit.com \"MSI MPG 491CQP\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22MSI%20MPG%20491CQP%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MSI MPG 491CQP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22MSI%20MPG%20491CQP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"MSI MPG 491CQP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22MSI%20MPG%20491CQP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"MSI MPG 491CQP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22MSI%20MPG%20491CQP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"MSI MPG 491CQP\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22MSI%20MPG%20491CQP%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABPD-A900H9PEB",
      "value": 4.5,
      "count": 8,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-costco-philips-27e1n1100d",
    "category": "monitor",
    "rank": 51,
    "budget": "value",
    "channel": "tw",
    "brand": "Philips",
    "model": "27E1N1100D",
    "name": "27吋 FHD IPS 100Hz 電腦螢幕",
    "price": {
      "currency": "TWD",
      "amount": 2999,
      "converted": 2999,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 27E1N1100D 單件 NT$2,999。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://images.philips.com/is/image/philipsconsumer/tpv_177952?$png$&wid=410&hei=410&fit=constrain",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12003807",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "27 吋 IPS，1920 x 1080",
      "HDMI 1.4 最高 100 Hz，DVI 與 VGA 最高 60 Hz",
      "HDMI 1.4、DVI、VGA 各一埠，另有音訊輸出",
      "VESA 100 x 100 mm",
      "重量：3.57 kg（不含底座）、3.99 kg（含底座）"
    ],
    "description": "老桌機還在用 VGA 或 DVI，這台 27 吋 IPS 仍能接上，兩種介面最高為 60Hz。換新電腦改用 HDMI，就能開到 100Hz。",
    "descriptionSources": ["https://www.philips.com.tw/c-p/27E1N1100D_96/monitor-full-hd-lcd-monitor"],
    "pros": [
      "同時保留新舊主機常用的三種影像輸入",
      "不含底座重 3.57 公斤，可搭配符合承重範圍的 VESA 支架"
    ],
    "cons": [
      "FHD 解析度在 27 吋較粗",
      "非高階色彩或電競定位"
    ],
    "bestFor": "文書、視訊、雙螢幕與預算優先的人。",
    "recommendation": "文書與雙螢幕用途可優先比較。先確認桌深和觀看距離，若想使用 100 Hz，請確認電腦能以 HDMI 輸出 1920 x 1080、100 Hz。",
    "score": 83,
    "voltage": "100-240VAC 50-60Hz；台灣通路",
    "warranty": "Yahoo 購物中心自營標示原廠保固，飛利浦台灣顯示器官網列三年，請保留購買憑證。",
    "tags": [
      "27吋",
      "文書",
      "IPS",
      "HDMI 100Hz"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2699,
      "currency": "TWD",
      "converted": 2699,
      "sourceUrl": "https://www.momoshop.com.tw/TP/TP0001232/goodsDetail/TP00012320000478",
      "sourceTitle": "momo購物 商品頁：【Philips 飛利浦】Philips 飛利浦 27E1N1100D 27型 IPS 1ms 電腦螢幕 促",
      "evidenceSnippet": "momo購物 原始商品頁／API 於 2026-07-11 顯示同型號新品公開價 2699 TWD，低於既有可驗證史低。",
      "sourceKind": "retailer_page",
      "confidence": "high",
      "checkedAt": "2026-07-11",
      "note": "採用同型號、同尺寸／容量／規格的可信新品公開價；排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips 27E1N1100D\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%2027E1N1100D%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips 27E1N1100D\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%2027E1N1100D%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips 27E1N1100D\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%2027E1N1100D%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips 27E1N1100D\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%2027E1N1100D%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips 27E1N1100D\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%2027E1N1100D%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12003807",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-costco-acer-ed270-p0",
    "category": "monitor",
    "rank": 52,
    "budget": "value",
    "channel": "tw",
    "brand": "Acer",
    "model": "ED270 P0",
    "name": "Nitro 27 吋 FHD 曲面電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 3499,
      "converted": 3499,
      "confidence": "2026-12-09 核對原商品主區公開價與供貨條件",
      "note": "2026-12-09 Costco好市多同ED270 P0公開單品價NT$3,499（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h51/h54/386020452630558.jpg",
    "buyUrl": "https://www.costco.com.tw/Digital-Mobile/Laptops-Computers/Monitors/Acer-Nitro-27-inch-Gaming-Curved-Monitor-ED270-P0/p/156545",
    "buyLabel": "Costco 好市多",
    "specs": [
      "27 吋 VA 曲面",
      "1920 x 1080",
      "重量：5.5公斤",
      "3 年保固",
      "Costco 評價 4.8 / 74 則"
    ],
    "description": "想在一般書桌體驗曲面螢幕，這台 27 吋 VA 採 Full HD 解析度，透過 HDMI 和 DisplayPort 都能以 144Hz 玩遊戲。",
    "descriptionSources": ["https://store.acer.com/zh-tw/ed270-p0"],
    "pros": [
      "價格與評價具參考性",
      "重量資訊清楚"
    ],
    "cons": [
      "裝懸臂支架前需確認 VESA 與重量",
      "低價款面板與解析度有取捨"
    ],
    "bestFor": "想在好市多買文書、遊戲或 4K 螢幕的人",
    "recommendation": "好市多補充推薦：Nitro 27 吋 FHD 曲面電競螢幕 評價不錯，補進電腦螢幕分類作為 Costco 候選比較。",
    "score": 84,
    "voltage": "依 Costco 商品頁與電源供應器標示；螢幕需確認 VESA 與支架承重",
    "warranty": "依 Costco 好市多商品頁與品牌 3 年保固標示",
    "tags": [
      "Costco",
      "好市多",
      "27吋",
      "曲面",
      "FHD"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2799,
      "currency": "TWD",
      "converted": 2799,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1262943902&cgp=3499",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】Acer Nitro 27吋 電競曲面螢幕 ED270 P0 Acer Nitro 27 inch Gaming Curved Monitor ED270 P0",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】Acer Nitro 27吋 電競曲面螢幕 ED270 P0 Acer Nitro 27 inch Gaming Curved Monitor ED270 P0」最低價為 NT$2,799，最低點日期 2026-04-13。",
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
          "query": "site:reddit.com \"Acer ED270 P0\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Acer%20ED270%20P0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Acer ED270 P0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Acer%20ED270%20P0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Acer ED270 P0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Acer%20ED270%20P0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Acer ED270 P0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Acer%20ED270%20P0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Acer ED270 P0\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Acer%20ED270%20P0%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-costco-samsung-s32d706eac",
    "category": "monitor",
    "rank": 53,
    "budget": "mid",
    "channel": "tw",
    "brand": "Samsung",
    "model": "S32D706EAC",
    "name": "ViewFinity S7 32 吋 UHD 平面顯示器",
    "price": {
      "currency": "TWD",
      "amount": 8199,
      "converted": 8199,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hac/h33/274515179241502.jpg",
    "buyUrl": "https://www.costco.com.tw/Digital-Mobile/Laptops-Computers/Monitors/Samsung-ViewFinity-S7-32-inch-UHD-Monitor-S32D706EAC/p/147917",
    "buyLabel": "Costco 好市多（當日價格／供貨待確認）",
    "specs": [
      "32 吋 VA",
      "4K (3840 x 2160)",
      "重量：4.4 kg（不含底座）；5.9 kg（含底座）",
      "AC 100-240V",
      "Costco 評價 4.5 / 31 則"
    ],
    "description": "不想用曲面螢幕看工程圖或校對版面，這台 32 吋平面 VA 提供 4K 解析度，適合並排原稿和修改版，也能播放 HDR10 內容。",
    "descriptionSources": ["https://www.samsung.com/tw/monitors/high-resolution/viewfinity-s7-32-inch-uhd-hdr10-easysetupstand-ls32d706eacxzw/"],
    "pros": [
      "價格與評價具參考性",
      "重量資訊清楚"
    ],
    "cons": [
      "裝懸臂支架前需確認 VESA 與重量",
      "低價款面板與解析度有取捨"
    ],
    "bestFor": "想在好市多買文書、遊戲或 4K 螢幕的人",
    "recommendation": "好市多補充推薦：ViewFinity S7 32 吋 UHD 平面顯示器 評價不錯，補進電腦螢幕分類作為 Costco 候選比較。",
    "score": 87,
    "voltage": "AC 100-240V；螢幕需確認 VESA 與支架承重",
    "warranty": "依 Costco 好市多商品頁與品牌 3 年保固標示",
    "tags": [
      "Costco",
      "好市多",
      "32吋",
      "4K",
      "生產力"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8199,
      "currency": "TWD",
      "converted": 8199,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1232574103&cgp=8199",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】Samsung ViewFinity S7 32吋 UHD 高解析度平面顯示器 S32D706EAC Samsung ViewFinity S7 32 inch UHD Monitor S32D706EAC",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】Samsung ViewFinity S7 32吋 UHD 高解析度平面顯示器 S32D706EAC Samsung ViewFinity S7 32 inch UHD Monitor S32D706EAC」最低價為 NT$8,199，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"Samsung S32D706EAC\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20S32D706EAC%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung S32D706EAC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20S32D706EAC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung S32D706EAC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20S32D706EAC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung S32D706EAC\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20S32D706EAC%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung S32D706EAC\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20S32D706EAC%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-samsung-ls40h850tacxzw",
    "category": "monitor",
    "rank": 54,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "LS40H850TACXZW",
    "name": "40 型 ViewFinity S8 S85TH 5K2K 144Hz Thunderbolt 5 曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 27900,
      "converted": 27900,
      "confidence": "2026-12-28 核對主商品版本、單件報價及供貨狀態",
      "note": "2026-12-28 PChome 台灣公司貨 S40H850TAC（LS40H850TACXZW）單件 NT$27,900，未計贈品、個人券或回饋。",
      "basis": "retailer_current"
    },
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/ls40h850tacxzw/gallery/tw-viewfinity-s8-40s85th-ls40h850tacxzw-552039945?$624_468_PNG$",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABW5-A900K0BMC",
    "buyLabel": "PChome",
    "specs": [
      "40 吋 VA / 1000R / 21:9",
      "WUHD 5120 x 2160 / 144Hz / 4ms GtG",
      "HDR10 / HDR10+ / sRGB 99% / 350 nits",
      "Thunderbolt 5（140W）/ DP 1.4 / HDMI 2.1 / KVM / LAN / PIP / PBP",
      "尺寸：含底座 92.86 x 59.99 x 36.21 cm；不含底座 92.86 x 42.28 x 19.89 cm",
      "重量：9.0kg（不含底座；含底座 14.0kg）",
      "VESA 100 x 100 mm"
    ],
    "description": "需要同時盯著兩台電腦的畫面，這款 40 吋 5K2K 曲面螢幕支援左右分割和 KVM 鍵鼠切換。Thunderbolt 5 還能提供最高 140W 電力。",
    "descriptionSources": ["https://www.samsung.com/tw/monitors/high-resolution/viewfinity-s8-s85th-40-inch-5k2k-curved-wuhd-ls40h850tacxzw/"],
    "pros": [
      "5K2K 與 21:9 適合剪輯時間軸、程式開發與多視窗",
      "Thunderbolt 5 140W、KVM、LAN 與菊鏈整合完整",
      "144Hz 兼顧工作與遊戲，台灣原廠三年保固"
    ],
    "cons": [
      "VA 面板與 350 nits，不是 Mini LED 或 OLED HDR 旗艦",
      "40 吋機身寬 92.86cm、面板 9kg，支架與桌深需先確認",
      "北美 S85TH 有單一使用者回報 Mac 的 TB4/TB5 握手問題，未達警示門檻但宜在退換貨期測試"
    ],
    "bestFor": "需要一線接筆電、5K2K 多工與 144Hz 的創作者、工程師與混合工作／遊戲使用者。",
    "recommendation": "高階生產力推薦；相較同尺寸 5K2K 機型定價有競爭力，且 TB5、KVM 與 LAN 完整，但 Mac 使用者應在退換貨期測試連線握手。",
    "score": 92,
    "voltage": "AC 100-240V；內建電源，台灣公司貨",
    "warranty": "台灣三星電腦螢幕 36 個月；面板亮暗點依官方保固標準",
    "tags": [
      "40吋",
      "5K2K",
      "寬螢幕",
      "21:9",
      "Thunderbolt 5",
      "KVM",
      "生產力"
    ],
    "releaseDate": "2026-05",
    "historicalLow": {
      "status": "found",
      "amount": 26784,
      "currency": "TWD",
      "converted": 26784,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/Samsung-%E4%B8%89%E6%98%9F-S40H850TAC-40%E5%9E%8B-WUHD-VA-144Hz-1000R%E9%AB%98%E8%A7%A3%E6%9E%90%E5%BA%A6%E6%9B%B2-12124209.html",
      "sourceTitle": "Yahoo購物中心：Samsung S40H850TAC 40 型 WUHD 144Hz 曲面螢幕",
      "evidenceSnippet": "Yahoo 自營 exact-model 頁於 2026-07-18 顯示公開滿 1 件 96 折價 NT$26,784，原價 NT$27,900，活動於當日 06:59:59 結束。",
      "sourceKind": "retailer_promo",
      "confidence": "high",
      "checkedAt": "2026-07-18",
      "note": "採用 Yahoo 自營同型號新品公開自動折扣；不含點數、信用卡回饋、會員個人化券、二手、福利、展示或拆封品。活動到期後現價回到 NT$27,900。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Samsung LS40H850TACXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20LS40H850TACXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung LS40H850TACXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20LS40H850TACXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung LS40H850TACXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20LS40H850TACXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung LS40H850TACXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20LS40H850TACXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung LS40H850TACXZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20LS40H850TACXZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-benq-pd2732u",
    "category": "monitor",
    "rank": 55,
    "budget": "premium",
    "channel": "tw",
    "brand": "BenQ",
    "model": "PD2732U",
    "name": "27 型 4K Adobe RGB Thunderbolt 4 專業設計螢幕",
    "price": {
      "currency": "TWD",
      "amount": 26888,
      "converted": 26888,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "PChome 24h PD2732U 單件 NT$26,888。Thunderbolt 4 版本，未折算登錄贈品。未扣點數、個人券或刷卡回饋。"
    },
    "image": "https://image.benq.com/is/image/benqco/pd2732u-front-hotkey-1000?$ResponsivePreset$&fmt=png-alpha",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABS2-A900K5JBA",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "27 吋 IPS / 4K 3840 x 2160 / 60Hz / 400 nits",
      "99% Adobe RGB / 99% P3 / 100% sRGB / DeltaE < 2",
      "Thunderbolt 4（90W）/ DP / HDMI / USB-C / KVM / 菊鏈",
      "HDR10 / HLG / Pantone、Pantone SkinTone 與 Calman 認證",
      "重量：5.89kg（不含底座；含底座 8.56kg）",
      "VESA 100 x 100 mm"
    ],
    "description": "同一份設計要送印又要上網，這台 27 吋 4K IPS 涵蓋 99% Adobe RGB 和完整 sRGB 色域，適合分別檢查印刷稿與網頁用圖。",
    "descriptionSources": ["https://www.benq.com/zh-tw/monitor/creative-pro/pd2732u.html"],
    "pros": [
      "99% Adobe RGB 與 99% P3 適合攝影、印刷與影音工作流",
      "Thunderbolt 4 90W、KVM 與菊鏈可整合 Mac／PC 桌面",
      "不含底座約 5.89 kg，方便核對支架承重"
    ],
    "cons": [
      "60Hz 不適合追求高刷新遊戲",
      "HDR 峰值與分區背光不是專業 HDR 調色定位",
      "專業色彩功能需要定期校色與正確工作流程才能發揮"
    ],
    "bestFor": "需要 Adobe RGB 印刷色域、4K 細節與 Thunderbolt 4 一線連接的攝影師、設計師與內容創作者。",
    "recommendation": "專業廣色域推薦：相較高價參考級螢幕，PD2732U 以較低門檻提供 Adobe RGB、P3、Thunderbolt 4 與完整台灣官方售後。",
    "score": 92,
    "voltage": "AC 100-240V；台灣官方新品",
    "warranty": "依 BenQ 台灣官方商品頁與保固政策",
    "tags": [
      "27吋",
      "4K",
      "Adobe RGB",
      "P3",
      "Thunderbolt 4",
      "KVM",
      "專業色彩"
    ],
    "releaseDate": "2026-07-22",
    "historicalLow": {
      "status": "found",
      "amount": 25544,
      "currency": "TWD",
      "converted": 25544,
      "sourceUrl": "https://biggo.com.tw/s/PD2732U/",
      "sourceTitle": "PD2732U 的價格推薦 - 2026年7月 | BigGo",
      "evidenceSnippet": "BigGo 2026-07-21 exact-model 比價頁顯示 Yahoo購物中心「BenQ PD2732U-27型 4K 專業設計繪圖螢幕」曾有公開滿 1 件 95 折價 NT$25,544；Yahoo 原頁目前已回到 NT$26,888。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-07-21",
      "note": "採用可公開重現的 exact-model Yahoo 公開折扣快照；非會員個人券、信用卡回饋、點數、拍賣、二手、福利、展示或拆封品。折扣已結束，因此現價仍採 BenQ 台灣官方 NT$26,888。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"BenQ PD2732U\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BenQ%20PD2732U%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BenQ PD2732U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BenQ%20PD2732U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BenQ PD2732U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BenQ%20PD2732U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BenQ PD2732U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BenQ%20PD2732U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BenQ PD2732U\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BenQ%20PD2732U%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABS2-A900K5JBA",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-asus-pa27usd",
    "category": "monitor",
    "rank": 56,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "ASUS",
    "model": "PA27USD",
    "name": "26.5 型 4K 240Hz QD-OLED 12G-SDI 專業創作者螢幕",
    "price": {
      "currency": "TWD",
      "amount": 69900,
      "converted": 69900,
      "confidence": "ASUS 台灣官方商城 2026-07-26 公開在庫價",
      "note": "2026-11-04 本輪來源讀取受限或未成功回應，現價及供貨尚未重新確認；金額保留為先前參考價，不能據頁面錯誤推定停產。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://shop.asus.com/media/catalog/product/9/5/9565379b9c805db870350b1f2188d50f_1.png?bg-color=255%2C255%2C255&canvas=439%3A439&fit=bounds&format=auto&height=439&optimize=medium&width=439",
    "buyUrl": "https://shop.asus.com/tw/90lm04n0-b013d1-proart-display-oled-pa27usd.html",
    "buyLabel": "ASUS 台灣官方（來源待確認）",
    "specs": [
      "26.5 吋 QD-OLED / 4K 3840 x 2160 / 240Hz / 0.1ms",
      "1000 nits 峰值 / 99% DCI-P3 / Delta E < 1 / Dolby Vision",
      "12G-SDI / 2 x Thunderbolt 4（96W）/ DisplayPort 2.1 / 2 x HDMI 2.1 / KVM",
      "內建色度計 / ASUS ProArt 硬體校準 / 隨附遮光罩",
      "重量：4.96kg（不含底座；含標準底座 7.50kg；含迷你底座 5.36kg）",
      "VESA 100 x 100 mm"
    ],
    "description": "攝影棚要直接接專業影像設備，這台 4K QD-OLED 提供 12G-SDI 輸入。內建色度計和隨附的遮光罩，也方便在現場檢查顏色。",
    "descriptionSources": ["https://www.asus.com/tw/displays-desktops/monitors/proart/proart-display-oled-pa27usd/techspec/"],
    "pros": [
      "12G-SDI、硬體校準與內建色度計適合專業影像工作流",
      "4K 240Hz QD-OLED 兼顧色彩、HDR 與流暢預覽",
      "雙 Thunderbolt 4、96W 供電與 KVM 可整合 Mac／PC 桌面"
    ],
    "cons": [
      "售價遠高於一般 27 吋 4K OLED 與 IPS 專業螢幕",
      "OLED 長時間顯示固定介面仍需注意烙印風險",
      "早期評測者有單一特定連接情境的線圈噪音回報，未達集中災情門檻"
    ],
    "bestFor": "需要 12G-SDI、硬體校準、精準廣色域與高刷新預覽的調色師、影像工作室與高階內容創作者。",
    "recommendation": "專業影像工作流補充推薦：規格整合度高，但定價與用途都很專業，若不需要 SDI 或內建色度計，其他 4K OLED／廣色域螢幕更具性價比。",
    "score": 90,
    "voltage": "AC 100-240V / 50-60Hz；台灣官方新品",
    "warranty": "3 年保固，包含面板烙印",
    "tags": [
      "26.5吋",
      "4K",
      "QD-OLED",
      "240Hz",
      "12G-SDI",
      "Thunderbolt 4",
      "硬體校色",
      "專業色彩"
    ],
    "releaseDate": "2026-05",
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
      "checkedAt": "2026-07-26",
      "note": "已查 ASUS 台灣官方商城、官方產品列表、BigGo、FindPrice、LBJ 與海外 exact-model 價格歷史；台灣官方現價為 NT$69,900，但未找到同一台灣料號 90LM04N0-B013D1 可公開重現的可信新品歷史最低價，因此不把現價直接視為史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ASUS PA27USD\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ASUS%20PA27USD%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ASUS PA27USD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ASUS%20PA27USD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"ASUS PA27USD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22ASUS%20PA27USD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"ASUS PA27USD\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22ASUS%20PA27USD%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"ASUS PA27USD\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22ASUS%20PA27USD%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-benq-pd2770u",
    "category": "monitor",
    "rank": 57,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "BenQ",
    "model": "PD2770U",
    "name": "27 型 4K 內建校色器專業色彩管理螢幕",
    "price": {
      "currency": "TWD",
      "amount": 59888,
      "converted": 59888,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "PChome 24h PD2770U 單件 NT$59,888。內建校色器版本。未扣點數、個人券或刷卡回饋。"
    },
    "image": "https://image.benq.com/is/image/benqco/1pd2770u-front-hood-hotkey-2?$ResponsivePreset$",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABNN-A900JZ32X",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "27 吋 IPS / 4K 3840 x 2160 / 60Hz / 450 nits",
      "100% sRGB、100% Rec.709、99% Adobe RGB、99% P3 / Delta E(avg) ≤ 1.5",
      "內建校色器 / 硬體與排程校色 / 光自適應校色 / 三階段均勻度補償",
      "2 x HDMI 2.1 / DisplayPort 1.4 / USB-C 96W / RJ45 / KVM / DMS Local",
      "重量：6.1kg（不含底座；含底座淨重 8.8kg）",
      "VESA 100 x 100 mm"
    ],
    "description": "修圖工作室想固定追蹤螢幕色彩，這台 27 吋 4K 螢幕內建校色器，能排程執行硬體校色，並支援 Adobe RGB 和 P3 廣色域。",
    "descriptionSources": ["https://www.benq.com/zh-tw/monitor/creative-pro/pd2770u/spec.html"],
    "pros": [
      "內建校色器與排程校色可降低長期色彩漂移與逐台維護成本",
      "99% Adobe RGB、99% P3 與三階段均勻度補償適合攝影及印刷工作",
      "USB-C 96W、KVM、RJ45 與 DMS Local 可整合多工作站"
    ],
    "cons": [
      "60Hz 不適合追求高刷新遊戲",
      "價格仍明顯高於一般 27 吋 4K 廣色域螢幕",
      "單一外部評測樣機的出廠色差略高於官方平均值目標，專業工作仍應自行校色"
    ],
    "bestFor": "需要 Adobe RGB 印刷色域、內建自動校色與多螢幕集中管理的攝影師、設計工作室及色彩管理人員。",
    "recommendation": "工作室色彩管理補充推薦：PD2770U 的價值不在高刷新，而是把內建校色、排程維護、均勻度補償與 DMS 管理整合在同一台螢幕；若只需一般 4K USB-C 顯示，其他型號更具性價比。",
    "score": 91,
    "voltage": "AC 100-240V；內建電源；台灣公司貨",
    "warranty": "面板與機身 3 年保固；PD 系列保固期內送修可提供同規格或優規備機",
    "tags": [
      "27吋",
      "4K",
      "Adobe RGB",
      "P3",
      "內建校色器",
      "硬體校色",
      "USB-C 96W",
      "KVM",
      "DMS Local",
      "專業色彩"
    ],
    "releaseDate": "2026-05-22",
    "historicalLow": {
      "status": "found",
      "amount": 49888,
      "currency": "TWD",
      "converted": 49888,
      "sourceUrl": "https://www.momoshop.com.tw/product/15221341",
      "sourceTitle": "momo購物：BenQ PD2770U 27 吋 4K 專業色彩管理設計螢幕",
      "evidenceSnippet": "momo exact-model 商品頁於 2026-07-26 顯示公開促銷價 NT$49,888、市售價 NT$59,888，且可加入購物車與結帳。",
      "sourceKind": "retailer_promo",
      "confidence": "high",
      "checkedAt": "2026-07-26",
      "note": "採用可信新品通路可公開重現的同型號限時促銷，低於 BenQ 台灣上市建議售價 NT$59,888；排除會員個人券、信用卡回饋、點數、二手、福利、展示、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"BenQ PD2770U\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BenQ%20PD2770U%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BenQ PD2770U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BenQ%20PD2770U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BenQ PD2770U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BenQ%20PD2770U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BenQ PD2770U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BenQ%20PD2770U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BenQ PD2770U\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BenQ%20PD2770U%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABNN-A900JZ32X",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "monitor-samsung-s32hg806es",
    "category": "monitor",
    "rank": 58,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "LS32HG806ESXZW",
    "name": "32 型 Odyssey G8 G80HS 6K 165Hz／3K 330Hz 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 26505,
      "converted": 26505,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome LS32HG806ESXZW 品號公開折扣價 NT$26,505。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABSKA900K0G32/000001_1778746645.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABSK-A900K0G32",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "32 吋 Fast IPS / 6K 6144 x 3456 165Hz；Dual Mode 3K 3072 x 1728 330Hz",
      "1ms GtG / HDR10+ Gaming / sRGB 99% / 350 nits（峰值 400 nits）",
      "G-Sync 相容 / FreeSync Premium",
      "DisplayPort 2.1 x1 / HDMI 2.1 x2 / USB 3.2 Hub",
      "尺寸：不含底座 寬 71.45 x 深 5.96 x 高 42.23 cm；含底座 寬 71.45 x 深 26.39 x 高 59.54 cm",
      "重量：不含底座 4.9 kg；含底座 7.4 kg",
      "VESA 100 x 100 mm / 高度、傾斜、旋轉與垂直旋轉底座"
    ],
    "description": "編修高解析照片時可用 32 吋 6K 畫面檢查細節，更新率最高 165Hz。晚上換成射擊遊戲，切到 3K 模式就能開到 330Hz。",
    "descriptionSources": [
      "https://www.samsung.com/tw/monitors/gaming/odyssey-g8-g80hs-32-inch-dual-mode-6k-165hz-3k-330hz-ls32hg806esxzw/"
    ],
    "pros": [
      "6K 165Hz 與 3K 330Hz 雙模式可在畫質及速度間切換",
      "DP 2.1、雙 HDMI 2.1、G-Sync 相容與 FreeSync Premium 完整",
      "可調底座與 4.9 kg 面板重量便於工作站或支架規劃"
    ],
    "cons": [
      "6K 高刷新需要高階顯示卡、DP 2.1 與足夠頻寬",
      "沒有 USB-C 影像與筆電供電，工作站整線彈性較低",
      "價格高於一般 32 吋 4K 高刷新螢幕"
    ],
    "bestFor": "同時需要高像素密度創作空間與 330Hz 競技模式，且具備高階顯示卡的玩家或創作者。",
    "recommendation": "要在 6K 165Hz 和 3K 330Hz 間切換，請先確認顯卡、DP 2.1 輸出與線材頻寬。含底座深 26.39 公分，桌深不足想改掛時，請按機身 4.9 公斤核對支架承重及 VESA 孔距。",
    "score": 93,
    "voltage": "AC 100-240V / 50-60Hz；台灣公司貨",
    "warranty": "Samsung 台灣顯示器 3 年保固；延長保固活動依登錄資格與期限",
    "tags": [
      "32吋",
      "6K",
      "165Hz",
      "3K 330Hz",
      "Dual Mode",
      "DisplayPort 2.1",
      "HDR10+ Gaming"
    ],
    "releaseDate": "2026-05",
    "historicalLow": {
      "status": "found",
      "amount": 26505,
      "currency": "TWD",
      "converted": 26505,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABSK-A900K0G32",
      "sourceTitle": "PChome 24h 購物：SAMSUNG S32HG806ES 電競螢幕(32型/6K/165Hz/1ms/HDMI2.1/DP2.1/IPS)",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-04 顯示同型號可信新品公開價 NT$26,505，低於既有史低 NT$27,900。",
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
          "query": "site:reddit.com \"Samsung LS32HG806ESXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20LS32HG806ESXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung LS32HG806ESXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20LS32HG806ESXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung LS32HG806ESXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20LS32HG806ESXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung LS32HG806ESXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20LS32HG806ESXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung LS32HG806ESXZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20LS32HG806ESXZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-sony-sdm-27u9m2",
    "category": "monitor",
    "rank": 59,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "SONY",
    "model": "SDM-27U9M2",
    "name": "INZONE M9 II 27 吋 4K 160Hz 全陣列背光電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 19990,
      "converted": 19990,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-15 Sony 台灣官網 SDM-27U9M2 公開限時優惠價 19,990 元，原價 26,990 元。主商品可加入購物車，未扣滿額禮或點數。"
    },
    "image": "https://sony.scene7.com/is/image/sonyglobalsolutions/Primary_image_1200-42?$primaryshotPreset$&fmt=png-alpha",
    "buyUrl": "https://store.sony.com.tw/product/SDM-27U9M2",
    "buyLabel": "Sony 台灣官方購物網站",
    "installation": {
      "status": "not_stated",
      "note": "Sony 官方購物頁明載免費宅配與 36 個月保固，但未把桌面組裝或 VESA 壁掛施工列為售價內服務；壁掛架、承重與施工需另行確認。"
    },
    "specs": [
      "27 吋 4K UHD IPS；DisplayPort 最高 160Hz、HDMI 最高 144Hz",
      "1ms GtG、全陣列區域控光、峰值亮度 750 nits、DisplayHDR 600",
      "DCI-P3 95% 以上、G-SYNC Compatible、VRR、PS5 Auto HDR Tone Mapping",
      "HDMI 2.1 x2、DisplayPort 2.1 UHBR10 x1、USB Hub",
      "重量：不含底座約 4.4 kg，含底座約 6.4 kg，VESA 100 × 100 mm"
    ],
    "description": "PS5 和電腦共用螢幕，這台 27 吋 4K IPS 支援 PS5 自動 HDR 色調對應。電腦透過 DisplayPort 最高 160Hz，HDMI 最高 144Hz。",
    "descriptionSources": ["https://www.sony.com.tw/en/gaming-gear/products/inzone-m9-ii?sku=sdm-27u9m2-tw6"],
    "pros": [
      "4K 160Hz、DisplayHDR 600 與全陣列控光兼顧遊戲及 HDR",
      "雙 HDMI 2.1、DP 2.1 與 VRR 適合 PC、PS5 共用",
      "Sony 台灣官方直售、免費宅配與 36 個月保固"
    ],
    "cons": [
      "價格高於一般 27 吋 4K IPS",
      "有使用者反映 PS5 搭配部分 HDR 預設時高光細節流失，未達集中負評門檻",
      "暗場光暈仍取決於區域控光表現"
    ],
    "bestFor": "需要一台同時接高階 PC 與 PS5，並重視 4K 高刷新、HDR 與台灣官方保固的人。",
    "recommendation": "PC 可透過 DisplayPort 使用 160Hz。搭配 PS5 時，建議挑一段同時有亮部與暗部的畫面，比較 HDR 預設與區域控光效果。另裝懸臂時按約 4.4 kg 的面板重量核對承重。",
    "score": 90,
    "voltage": "原廠 AC 變壓器輸入 100–240V、50/60Hz；台灣官方公司貨",
    "warranty": "Sony 台灣官方購物頁明載 36 個月保固",
    "tags": [
      "27吋",
      "4K",
      "160Hz",
      "全陣列背光",
      "HDMI 2.1",
      "PS5"
    ],
    "releaseDate": "2024-10-25",
    "historicalLow": {
      "status": "found",
      "amount": 19191,
      "currency": "TWD",
      "converted": 19191,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1236843002&cgp=19990",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 Sony INZONE M9 II SDM-27U9M2 27 吋 4K 電競螢幕",
      "evidenceSnippet": "Yahoo 購物中心 Sony INZONE M9 II SDM-27U9M2 27 吋 4K 電競螢幕（品號 11424238）。LBJ 價格歷史顯示，2026-12-17 的最低價為 NT$19,191。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "採 160 Hz 的 M9 II 單台刊登，排除第一代及其他解析度。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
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
          "query": "site:mobile01.com \"SDM-27U9M2\" 使用 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22SDM-27U9M2%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"SDM-27U9M2\" 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22SDM-27U9M2%22%20%E6%95%85%E9%9A%9C"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"SDM-27U9M2\" flicker failure issue monitor",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22SDM-27U9M2%22%20flicker%20failure%20issue%20monitor"
        }
      ]
    }
  },
  {
    "id": "monitor-panasonic-ts-27gf40ctk",
    "category": "monitor",
    "rank": 60,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "TS-27GF40CTK",
    "name": "27 吋 4K 160Hz／FHD 320Hz Fast IPS 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 12900,
      "converted": 12900,
      "confidence": "Panasonic 台灣官方商城 2026-08-14 gaming monitor 分類頁公開會員優惠價",
      "basis": "retailer_current"
    },
    "image": "https://pstw.panasonic.com.tw/shop/Upload/Product/20260528094209UW0X8VGU.jpg",
    "buyUrl": "https://pstw.panasonic.com.tw/Shop/product/detail/GNYAUT3ACIGK79EA4TIT/TS-27GF40CTK",
    "buyLabel": "Panasonic 台灣官方商城會員價",
    "installation": {
      "status": "not_stated",
      "note": "Panasonic 官方商城頁未將桌面組裝或 VESA 壁掛施工列入售價；如改用支架，需另查 VESA、承重與施工條件。"
    },
    "specs": [
      "27 吋 4K Fast IPS；4K 160Hz／FHD 320Hz 雙模式",
      "1ms、Adaptive-Sync、HDR 模式、DCI-P3 90%（典型值）",
      "HDMI、DisplayPort；底座支援高度與角度調整",
      "尺寸：寬 61 x 深 21.5 x 高 53.5 cm（含底座）",
      "重量：5 kg（官方產品頁淨重）"
    ],
    "description": "一張書桌兼做影像編輯與電競用途，這款 27 吋 Fast IPS 能切換 4K 160Hz 和 Full HD 320Hz，底座也能依坐姿調整高度與角度。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/digital-av/monitor/ts-27gf40ctk.html"],
    "pros": [
      "4K 160Hz／FHD 320Hz 雙模式用途彈性高",
      "官方明列尺寸與 5kg 淨重，方便桌面及支架規劃",
      "Panasonic 台灣官方商城有公開現價"
    ],
    "cons": [
      "官方 DCI-P3 典型值 90%，不屬專業廣色域定位",
      "320Hz 需切換至 FHD，不能同時維持 4K",
      "新產品線的長期使用評價仍少"
    ],
    "bestFor": "希望同一台螢幕在 4K 單機／創作與 FHD 高刷新競技間切換的人。",
    "recommendation": "Panasonic 日系螢幕補強：雙模式規格清楚且官方現售，但不因品牌直接取代既有 Top Pick。",
    "score": 89,
    "voltage": "原廠適配器輸出 19V／3.42A；BSMI 驗證登錄 R31417、證書 CI315064175992；台灣官方公司貨",
    "warranty": "Panasonic 台灣公司貨；自購買日起 3 年全機保固，依 2026-07-01 官方公告，線材等配件耗損不含在延長範圍",
    "tags": [
      "27吋",
      "4K 160Hz",
      "FHD 320Hz",
      "Fast IPS",
      "雙模式",
      "5kg"
    ],
    "releaseDate": "2026-04-29",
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
      "note": "已查 Panasonic 官方產品頁、官方商城及 exact-model 價格搜尋；目前只能重現官方商城 NT$12,900，尚無具日期且可公開重現的更低可信新品價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic TS-27GF40CTK\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20TS-27GF40CTK%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic TS-27GF40CTK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20TS-27GF40CTK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic TS-27GF40CTK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20TS-27GF40CTK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic TS-27GF40CTK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20TS-27GF40CTK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic TS-27GF40CTK\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20TS-27GF40CTK%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-lenovo-loq-27q-10",
    "category": "monitor",
    "rank": 61,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "Lenovo",
    "model": "LOQ 27Q-10",
    "name": "LOQ 27Q-10 27 吋 QHD 180Hz Fast IPS 電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 4800,
      "converted": 4800,
      "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "Lenovo 台灣 68F3GACBTW 售價含稅免運。原價 NT$6,191，使用官網公開優惠碼 NYSALE 折 NT$1,391 後為 NT$4,800，與即時折扣擇一，不另扣會員回饋。"
    },
    "image": "https://p2-ofp.static.pub/ShareResource/ww/visuals/LOQ-10series/LOQ-27Q-10-list.png?width=584&height=584",
    "buyUrl": "https://www.lenovo.com/tw/zh/p/accessories-and-software/monitors/gaming/68f3gacbtw",
    "buyLabel": "Lenovo 台灣官方商城",
    "installation": {
      "status": "not_stated",
      "note": "Lenovo 台灣官方商城提供宅配，未把桌面組裝或 VESA 壁掛施工列入售價；改用螢幕支架時需自行核對 VESA、承重與桌板。"
    },
    "specs": [
      "27 吋 QHD 2560 x 1440 Fast IPS；最高 180Hz",
      "0.5ms MPRT／1ms GtG、99% sRGB、HDR10",
      "AMD FreeSync Premium、VESA Adaptive Sync",
      "HDMI 2.1 TMDS x2、DisplayPort 1.4 x1；VESA 100 x 100 mm",
      "尺寸：不含底座寬 61.3 x 深 4.6 x 高 36.73 cm；含底座寬 61.3 x 深 21.6 x 高 45.16 cm",
      "重量：不含底座 4.1 kg；含底座 4.5 kg"
    ],
    "description": "同時接兩台遊戲主機和一台桌機，這款 27 吋 QHD 螢幕有兩組 HDMI 和一組 DisplayPort。最高支援 180Hz，並可搭配 FreeSync Premium。",
    "descriptionSources": ["https://psref.lenovo.com/syspool/Sys/PDF/Lenovo_Monitors/LOQ_27Q_10_Monitor/LOQ_27Q_10_Monitor_Spec.PDF?v=b5176f38-73bc-4e23-999f-5ac5c586f192#page=2"],
    "pros": [
      "QHD 180Hz、FreeSync Premium 與 1ms GtG 規格完整",
      "99% sRGB、雙 HDMI 及 DisplayPort 適合 PC 與主機共用",
      "Lenovo 台灣官方直售並提供三年保固"
    ],
    "cons": [
      "HDR10 只代表訊號相容，非 Mini LED 或高階 HDR 顯示",
      "底座調整以傾斜為主，沒有 USB-C 或 USB Hub",
      "新款上市時間短，長期使用回報仍少"
    ],
    "bestFor": "預算五千元內，希望從 FHD 升級到 27 吋 QHD 高刷新，並重視官方直售與三年保固的人。",
    "recommendation": "入門 QHD 高刷新補強：官方價與規格很有競爭力，但不把 HDR10 標籤等同高階 HDR；購買前確認顯示卡能否在 QHD 下穩定輸出目標幀率。",
    "score": 89,
    "voltage": "AC 100-240V、50/60Hz；台灣官方商城公司貨",
    "warranty": "Lenovo 台灣官方頁明載三年保固",
    "tags": [
      "27吋",
      "QHD",
      "180Hz",
      "Fast IPS",
      "FreeSync Premium",
      "平價電競"
    ],
    "releaseDate": "2026-03-24",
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
      "note": "已查 Lenovo 台灣官方商城、PSREF、FindPrice、BigGo、LBJ 與 exact-model 價格搜尋；官方頁當下 NT$4,191 是現價而非具日期歷史曲線，未以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Lenovo LOQ 27Q-10\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Lenovo%20LOQ%2027Q-10%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Lenovo LOQ 27Q-10\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Lenovo%20LOQ%2027Q-10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Lenovo LOQ 27Q-10\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Lenovo%20LOQ%2027Q-10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Lenovo LOQ 27Q-10\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Lenovo%20LOQ%2027Q-10%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Lenovo LOQ 27Q-10\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Lenovo%20LOQ%2027Q-10%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "monitor-apple-studio-display-xdr-mfel4ta-a",
    "category": "monitor",
    "rank": 62,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Apple",
    "model": "Studio Display XDR MFEL4TA/A",
    "name": "27 吋 5K 120Hz Mini LED 顯示器（標準玻璃／可調高度支架）",
    "price": {
      "currency": "TWD",
      "amount": 106603,
      "converted": 106603,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 106,603，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "image": "https://www.apple.com/v/studio-display-xdr/b/images/meta/studio_display_xdr__dvvwjvcv36uu_og.png?202607062342",
    "buyUrl": "https://www.momoshop.com.tw/product/15103887",
    "buyLabel": "momo（價格與供貨待確認）",
    "installation": {
      "status": "not_stated",
      "note": "通路售價為標準玻璃與可調整斜度／高度支架的完整顯示器；桌面擺放不含 VESA 壁掛或懸臂施工。"
    },
    "specs": [
      "27 吋 5120 x 2880 5K Retina XDR；Mini LED 2,304 分區",
      "最高 120Hz、SDR 1,000 nits、HDR 峰值 2,000 nits",
      "Thunderbolt 5 x2、USB-C x2；內建 12MP Center Stage 相機與六揚聲器",
      "尺寸：寬 62.3 x 深 21.4 x 高 47.8-58.3 cm（可調整斜度與高度支架）",
      "重量：8.5 kg"
    ],
    "description": "用 Mac 剪輯 HDR 影片，這台 27 吋 5K 顯示器有 2,304 區 Mini LED 背光，HDR 峰值亮度達 2,000 尼特。此款配標準玻璃和可調高度支架。",
    "descriptionSources": ["https://support.apple.com/zh-tw/126323", "https://support.apple.com/zh-tw/126265"],
    "pros": [
      "27 吋 5K、120Hz 與 Mini LED 分區背光兼顧細緻度和 HDR",
      "Thunderbolt 5、相機、麥克風與六揚聲器對 Mac 使用者整合度高",
      "標準玻璃加可調高度支架是可直接桌面使用的完整配置"
    ],
    "cons": [
      "價格遠高於一般 27 吋 4K／5K 螢幕",
      "沒有 HDMI 或 DisplayPort，非 Mac 裝置相容性需另行確認",
      "Mini LED 仍可能出現光暈，且不是 OLED 的像素級控光"
    ],
    "bestFor": "需要 5K 文字細緻度、120Hz、HDR 高亮度與 Mac 單線整合的影音、設計及 Apple 生態系使用者。",
    "recommendation": "高階 Mac 5K HDR 補強：規格獨特但價格極高；購買前確認 Thunderbolt 相容性，並把它和專業 OLED／Mini LED 顯示器的色彩、介面與保固成本一起比較。",
    "score": 90,
    "voltage": "AC 100-240V、50-60Hz；台灣電力可用",
    "warranty": "Apple 台灣一年有限保固；momo exact-model 頁亦標示一年保固",
    "tags": [
      "27吋",
      "5K",
      "120Hz",
      "Mini LED",
      "Thunderbolt 5",
      "Mac"
    ],
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 105504,
      "currency": "TWD",
      "converted": 105504,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1286686070&cgp=105504",
      "sourceTitle": "LBJ 比價撿便宜歷史價格：Studio Display XDR 標準玻璃／可調整斜度與高度支架",
      "evidenceSnippet": "LBJ 的 PChome exact-configuration 歷史曲線在 2026-07-28、08-19、08-28 均記錄 NT$105,504。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-08-28",
      "note": "採同尺寸、標準玻璃與可調整斜度／高度支架的完整新品配置；排除奈米紋理玻璃、固定斜度支架、二手與個人化回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Studio Display XDR MFEL4TA/A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Studio%20Display%20XDR%20MFEL4TA%2FA%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Studio Display XDR MFEL4TA/A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Studio%20Display%20XDR%20MFEL4TA%2FA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "monitor-samsung-odyssey-g80hf-ls27hg806efxzw",
    "category": "monitor",
    "rank": 63,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "Odyssey G8 G80HF LS27HG806EFXZW",
    "name": "27 吋 5K 180Hz／QHD 360Hz 雙模式電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 13205,
      "converted": 13205,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome Odyssey G8 G80HF LS27HG806EFXZW 品號公開折扣價 NT$13,205。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/ls27hg806efxzw/gallery/tw-odyssey-g8-g80hf-ls27hg806efxzw-551950593?$1164_776_PNG$",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABON-A900K2NJE",
    "buyLabel": "PChome 24h（S27HG806EF）",
    "installation": {
      "status": "not_stated",
      "note": "通路售價為螢幕與原廠底座；桌面組裝、VESA 壁掛或懸臂支架施工未列入售價。"
    },
    "specs": [
      "27 吋 Fast IPS；5K 5120 x 2880 最高 180Hz",
      "雙模式切換 QHD 2560 x 1440 最高 360Hz；1ms GtG",
      "峰值亮度 400 cd/㎡；HDR10、HDR10+ Gaming、AMD FreeSync Premium、CoreSync",
      "尺寸：不含底座寬 61.41 x 深 5.96 x 高 36.51 cm；含底座寬 61.41 x 深 26.39 x 高 56.66 cm",
      "重量：不含底座 3.7 kg；含底座 6.2 kg"
    ],
    "description": "想在 27 吋桌面上看清 5K 圖像細節，這台 Odyssey G8 可用 180Hz 顯示。重視競技反應時，切到 QHD 可把更新率提高到 360Hz。",
    "descriptionSources": [
      "https://www.samsung.com/tw/monitors/gaming/odyssey-g8-g80hf-27-inch-dual-mode-5k-180hz-qhd-360hz-ls27hg806efxzw/"
    ],
    "pros": [
      "5K 180Hz 與 QHD 360Hz 雙模式涵蓋高畫質和競技需求",
      "HDR10+ Gaming、FreeSync Premium 與完整人體工學底座",
      "台灣三星正式型號與三年螢幕保固"
    ],
    "cons": [
      "5K 180Hz 對顯示卡與傳輸介面要求高",
      "不是 Mini LED 或 OLED，HDR 黑位不及像素級控光",
      "切換 QHD 會犧牲原生 5K 的文字細緻度"
    ],
    "bestFor": "同一台螢幕要兼顧 5K 工作桌面與 360Hz 競技遊戲，且願意搭配高階顯示卡的人。",
    "recommendation": "需要 5K 180Hz 或 QHD 360Hz，先確認顯卡、連接埠與線材頻寬。含底座深 26.39 公分，請預留桌深，另購支架時以不含底座 3.7 公斤核對承重。",
    "score": 92,
    "voltage": "AC 100-240V、50/60Hz 外接變壓器；台灣官方型號",
    "warranty": "Samsung 台灣顯示器主機與變壓器 36 個月保固",
    "tags": [
      "27吋",
      "5K",
      "180Hz",
      "QHD 360Hz",
      "雙模式",
      "HDR10+ Gaming"
    ],
    "releaseDate": "2026-05",
    "historicalLow": {
      "status": "found",
      "amount": 13900,
      "currency": "TWD",
      "converted": 13900,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DSABON-A900K2NJE",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Samsung 三星 S27HG806EF 雙模電競螢幕(27型/5K/180Hz/1ms/HDMI2.1/DP2.1/IPS)",
      "evidenceSnippet": "2026-12-28，PChome DSABON-A900K2NJE 的 S27HG806EF 單台 NT$13,900，庫存 8 件。Lowcast 同貨號 103 天最低價由 12 月 3 日的 NT$16,900 降至 NT$13,900。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "三星台灣確認這款 27 吋 5K 180Hz 螢幕的完整型號為 LS27HG806EFXZW，僅計同一新品刊登。未扣個人券、點數或刷卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Odyssey G8 G80HF LS27HG806EFXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Odyssey%20G8%20G80HF%20LS27HG806EFXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Odyssey G8 G80HF LS27HG806EFXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Odyssey%20G8%20G80HF%20LS27HG806EFXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "monitor-asus-rog-strix-xg27jcg",
    "category": "monitor",
    "rank": 64,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "ASUS",
    "model": "ROG Strix 5K XG27JCG",
    "name": "27 吋 5K 180Hz／QHD 330Hz 雙模式電競螢幕",
    "price": {
      "currency": "TWD",
      "amount": 16888,
      "converted": 16888,
      "confidence": "2027-01-01 核對台灣原廠型號、通路主商品與可購狀態",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 ROG Strix 5K XG27JCG 單台 NT$16,888。Yahoo 自營主商品，27 吋 5K 雙模式款，未扣點數或信用卡回饋。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/BD7937F916-SP-23509153.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/ROG-Strix-XG27JCG-%E9%9B%BB%E7%AB%B6%E8%9E%A2%E5%B9%95-%E9%9B%BB%E8%85%A6%E8%9E%A2%E5%B9%95-27%E5%90%8B-180Hz-%E9%81%8A%E6%88%B2%E8%9E%A2%E5%B9%95-5K-%E5%8F%AF%E6%97%8B%E8%BD%89--12283306.html",
    "buyLabel": "Yahoo 購物中心",
    "installation": {
      "status": "not_stated",
      "note": "通路售價為螢幕與原廠底座；桌面組裝、VESA 壁掛或懸臂支架施工未列入售價。"
    },
    "specs": [
      "27 吋 Fast IPS；5K 5120 x 2880 最高 180Hz",
      "雙模式切換 QHD 2560 x 1440 最高 330Hz；0.3ms",
      "VESA DisplayHDR 600、ELMB 2、USB-C 顯示與供電",
      "尺寸：不含底座寬 61.4 x 深 9.0 x 高 36.7 cm；含底座寬 61.4 x 深 21.9 x 高 51.0 cm",
      "重量：不含底座 4.8 kg；含底座 6.9 kg"
    ],
    "description": "筆電想用 USB-C 接螢幕做設計，桌機又要拿來比賽，這台 27 吋 Fast IPS 有 5K 180Hz 和 QHD 330Hz 兩種顯示模式。",
    "descriptionSources": [
      "https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-5k-xg27jcg/spec/?config=90LM0CE0-B01371",
      "https://tw.buy.yahoo.com/gdsale/ROG-Strix-XG27JCG-%E9%9B%BB%E7%AB%B6%E8%9E%A2%E5%B9%95-%E9%9B%BB%E8%85%A6%E8%9E%A2%E5%B9%95-27%E5%90%8B-180Hz-%E9%81%8A%E6%88%B2%E8%9E%A2%E5%B9%95-5K-%E5%8F%AF%E6%97%8B%E8%BD%89--12283306.html"
    ],
    "pros": [
      "5K 180Hz／QHD 330Hz 雙模式兼顧工作與競技遊戲",
      "DisplayHDR 600、ELMB 2 與 USB-C 規格完整",
      "ASUS 螢幕三年保固，依台灣原廠條款辦理"
    ],
    "cons": [
      "5K 180Hz 需要高階顯示卡與正確介面／線材",
      "Fast IPS 黑位與 HDR 控光不及 OLED 或 Mini LED",
      "部分新機個案回報 DOA 或 ELMB 拖影，仍未形成跨站集中問題"
    ],
    "bestFor": "希望一台螢幕同時提供 5K 生產力、300Hz 以上競技模式與 USB-C 的 PC 使用者。",
    "recommendation": "工作用 5K 180Hz，玩遊戲可切至 QHD 330Hz，購前先核對顯卡輸出和線材。量桌深時預留含底座 21.9 公分，另購支架請按不含底座 4.8 公斤核對承重。收貨後宜試用 ELMB 和休眠喚醒。",
    "score": 91,
    "voltage": "AC 100-240V、50/60Hz；台灣公司貨",
    "warranty": "Yahoo 自營標示原廠保固 3 年。適用範圍依 ASUS 台灣公告與購買憑證。",
    "tags": [
      "27吋",
      "5K",
      "180Hz",
      "QHD 330Hz",
      "雙模式",
      "USB-C"
    ],
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 16043,
      "currency": "TWD",
      "converted": 16043,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900JO7QP",
      "sourceTitle": "ASUS ROG Strix 5K XG27JCG 原商品頁",
      "evidenceSnippet": "2026-12-10 原商品主標題：ROG Strix XG27JCG 電競螢幕(27型/5K/180Hz/0.3ms/IPS/HDMI2.1/Type-C)；PChome DSABKB-A900JO7QP 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 20；採公開價 NT$16,043。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-10",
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
          "query": "site:reddit.com \"ROG Strix 5K XG27JCG\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22ROG%20Strix%205K%20XG27JCG%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ROG Strix 5K XG27JCG\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22ROG%20Strix%205K%20XG27JCG%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "monitor-asus-xg27acsr",
    "category": "monitor",
    "rank": 65,
    "budget": "value",
    "channel": "tw",
    "brand": "ASUS",
    "model": "XG27ACSR",
    "name": "ROG Strix XG27ACS Gen2 27 型 QHD 220Hz Fast IPS 電競螢幕（黑色）",
    "price": {
      "currency": "TWD",
      "amount": 5688,
      "converted": 5688,
      "basis": "retailer_current",
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "Yahoo 購物中心自營 XG27ACSR 單件 NT$5,688。XG27ACSR 220Hz，非白色 -W 版本。未扣個人券、點數及信用卡回饋。"
    },
    "image": "https://dlcdnwebimgs.asus.com/gain/9DAD1A48-800C-48CF-B561-968F56200CAC/w717/h525/fwebp",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12326711",
    "buyLabel": "Yahoo 購物中心（自營）",
    "installation": {
      "status": "excluded",
      "note": "價格為完整螢幕及隨附底座；自行組裝底座，壁掛／懸臂支架與到府施工另計。"
    },
    "specs": [
      "27 吋 2560 × 1440 QHD Fast IPS；220Hz（超頻）",
      "反應時間：1ms GTG／0.3ms 最低值，非所有轉換均可達到",
      "色彩：DCI-P3 97%、sRGB 133%；DisplayHDR 400",
      "亮度：350 cd/m² 典型、500 cd/m² HDR 峰值",
      "同步：G-SYNC Compatible、FreeSync Premium、ELMB Sync",
      "介面：DisplayPort 1.4 DSC ×1、HDMI 2.1 FRL ×1、USB-C DP Alt Mode ×1（15W PD）；無喇叭",
      "調整：升降 110mm、俯仰 +20°／-5°、左右 ±45°、直立旋轉 ±90°；VESA 100 × 100mm",
      "尺寸：不含底座 61.48 × 36.71 × 6.30 cm；含底座 61.48 × 50.34 × 18.87 cm（寬 × 高 × 深）",
      "重量：3.83 kg（不含底座）；5.94 kg（含底座）",
      "供電：AC 100–240V／50–60Hz，1.5A；隨附電源線，功耗 <19W",
      "隨附配件：DisplayPort 線、電源線、ROG 收納袋、ROG 貼紙、快速指南、保固卡"
    ],
    "description": "直向看程式碼、橫向打遊戲，這台 27 吋 QHD 螢幕可旋轉 90 度，超頻最高 220Hz。USB-C 能傳影像，供電上限為 15W。",
    "descriptionSources": ["https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-xg27acs-gen2-xg27acsr/spec/"],
    "pros": [
      "220Hz 高刷新搭配完整可調底座",
      "HDMI、DP 和 USB-C 影像輸入齊全",
      "支援 DisplayHDR 400，適合兼顧日常使用與遊戲"
    ],
    "cons": [
      "USB-C 僅 15W，筆電通常仍需獨立充電",
      "HDR 400 規格不代表 OLED 等級的黑位表現",
      "新款使用者長期回報仍少"
    ],
    "bestFor": "希望兼顧 QHD 遊戲、日常工作與完整底座調整的人。",
    "recommendation": "XG27ACS Gen2 新款推薦：需 220Hz 與 HDMI 2.1 FRL 可比較此款；既有 XG27ACS 價格較低時仍有採購價值。",
    "score": 90,
    "voltage": "AC 100–240V／50–60Hz，1.5A；ASUS exact-model 官方繁中手冊第3-18頁，適用台灣110V／60Hz",
    "warranty": "Yahoo 自營賣場列新品瑕疵保固 3 個月，先前欣亞同型號頁列 3 年。購買前請向賣場及 ASUS 台灣確認適用期限和亮暗點條款。",
    "tags": [
      "2K",
      "220Hz",
      "Fast IPS",
      "USB-C 15W",
      "Gen2 後繼款"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5688,
      "currency": "TWD",
      "converted": 5688,
      "sourceUrl": "https://www.sinya.com.tw/prod/227313",
      "sourceTitle": "ASUS XG27ACSR 原商品頁",
      "evidenceSnippet": "2026-12-04 原商品主標題：ROG Strix XG27ACS Gen2 27 型 QHD 220Hz Fast IPS 電競螢幕（黑色）；2026-12-04 欣亞原XG27ACSR完整標題與網路售價5688、購買數量1可選及主加入購物車。 未扣個人券、點數或信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-04",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-06",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"XG27ACSR\" (problem OR issue OR defect)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22XG27ACSR%22%20%28problem%20OR%20issue%20OR%20defect%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"XG27ACSR\" (問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22XG27ACSR%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95%29"
        }
      ]
    }
  },
  {
    "id": "monitor-asus-xg27ucgr",
    "category": "monitor",
    "rank": 66,
    "budget": "mid",
    "channel": "tw",
    "brand": "ASUS",
    "model": "XG27UCGR",
    "name": "ROG Strix XG27UCG Gen2 27 型 4K 162Hz／FHD 485Hz 雙模 Fast IPS 電競螢幕（黑色）",
    "price": {
      "currency": "TWD",
      "amount": 9988,
      "converted": 9988,
      "basis": "retailer_current",
      "confidence": "2026-11-12 人工核對原商品主區公開報價及供貨條件。",
      "note": "myfone 台灣原商品 XG27UCGR 主區網路限定價 NT$9,988，原價 NT$10,888；配送與付款以通路為準。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DSABKBA900K47R9/000001_1781515856.jpg",
    "buyUrl": "https://www.myfone.com.tw/buy/prod/P0000203775885",
    "buyLabel": "myfone 網路門市",
    "installation": {
      "status": "not_stated",
      "note": "含原廠底座；通路未明示到府組裝服務，另購支架／壁掛施工費需另詢。"
    },
    "specs": [
      "27 吋 Fast IPS；雙模式 3840 × 2160 4K 162Hz／1920 × 1080 FHD 485Hz",
      "反應時間：1ms GTG／0.3ms 最低值，非所有轉換均可達到",
      "色彩：DCI-P3 95%、sRGB 130%；HDR10、VESA DisplayHDR 400",
      "亮度：400 cd/m²（典型與 HDR 峰值）；對比 1300:1",
      "同步：G-SYNC Compatible、FreeSync Premium、ELMB Sync；Smart Pixel 低解析度影像強化",
      "介面：DisplayPort 1.4 HBR3 ×1、HDMI 2.1 FRL ×1、USB-C DP Alt Mode ×1（15W PD）、耳機孔；無內建喇叭",
      "調整：升降 110mm、俯仰 +20°／-5°、左右 ±40°、直立旋轉 ±90°；VESA 100 × 100mm",
      "尺寸：不含底座 61.4 × 36.7 × 8.6 cm；含底座 61.4 × 50.3 × 18.8 cm（寬 × 高 × 深）",
      "重量：4.7 kg（不含底座）；6.8 kg（含底座）",
      "供電：AC 100–240V／50–60Hz；功耗 <30W、節能模式 <0.5W、關機 <0.3W",
      "隨附配件：DisplayPort 線、電源線、快速指南、ROG 收納袋、ROG 貼紙、保固卡"
    ],
    "description": "想兼顧 4K 遊戲畫質和競技速度，這台 27 吋螢幕在 4K 下最高 162Hz，降到 Full HD 可達 485Hz。音效需用耳機或外接喇叭。",
    "descriptionSources": ["https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-xg27ucg-gen2-xg27ucgr/spec/"],
    "pros": [
      "4K 工作與 FHD 485Hz 遊戲可切換",
      "完整可調底座，DP、HDMI 與 USB-C 影像输入齊全",
      "台灣可信新品通路，ASUS Store exact-model 明示 3 年保固"
    ],
    "cons": [
      "USB-C 15W 通常不足以替代筆電充電器",
      "HDR 400 與 1300:1 對比不等於 OLED 黑位表現",
      "FHD 485Hz 須搭配足夠效能及支援的輸出設定，且解析度較 4K 低",
      "少量原始回報提到異音、喚醒延遲或 DisplayWidget Center 控制失效；尚未達集中災情門檻，建議在退換期檢查不同亮度下異音、休眠喚醒、USB-C與雙模切換。"
    ],
    "bestFor": "需要 4K 桌面細緻度，又想在競技遊戲切換超高刷新模式的人。",
    "recommendation": "XG27UCG Gen2 新款推薦：著重 FHD 485Hz 與 Smart Pixel 可比較此款；舊 XG27UCG 價格較低時仍適合一般 4K 高刷新需求。",
    "score": 90,
    "voltage": "AC 100–240V／50–60Hz；ASUS 台灣 exact-model 技術規格，適用台灣 110V／60Hz",
    "warranty": "ASUS Store 台灣同型 XG27UCGR（90LM0CS0-B013D1）明示 3 年保固；myfone 規格未另述期限，亮暗點與人為損壞依 ASUS 台灣條款",
    "tags": [
      "4K",
      "FHD 485Hz",
      "Fast IPS",
      "USB-C 15W",
      "Gen2 後繼款"
    ],
    "releaseDate": "2026-04",
    "historicalLow": {
      "status": "found",
      "amount": 9489,
      "currency": "TWD",
      "converted": 9489,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1290527404&cgp=9689",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 ASUS ROG Strix XG27UCGR 27 吋 4K 162Hz 螢幕",
      "evidenceSnippet": "Yahoo 購物中心 ASUS ROG Strix XG27UCGR 27 吋 4K 162Hz 螢幕（品號 12278210）。LBJ 價格歷史顯示，2026-11-07 的最低價為 NT$9,489。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "採 162Hz 第二代，排除第一代 XG27UCG 與支架。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-07",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"XG27UCGR\" site:reddit.com problem",
          "queryUrl": "https://www.google.com/search?q=%22XG27UCGR%22%20site%3Areddit.com%20problem",
          "targetHost": "reddit.com"
        },
        {
          "platform": "PTT",
          "query": "\"XG27UCGR\" site:ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22XG27UCGR%22%20site%3Aptt.cc",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Mobile01",
          "query": "\"XG27UCGR\" site:mobile01.com 問題",
          "queryUrl": "https://www.google.com/search?q=%22XG27UCGR%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "monitor-msi-mpg271qr-x50",
    "category": "monitor",
    "rank": 67,
    "budget": "premium",
    "channel": "tw",
    "brand": "MSI",
    "model": "MPG 271QR QD-OLED X50",
    "name": "27 型 WQHD 500Hz QD-OLED 電競螢幕（台灣公司貨）",
    "price": {
      "currency": "TWD",
      "amount": 23900,
      "converted": 23900,
      "basis": "retailer_current",
      "confidence": "MSI台灣品牌旗艦館2026-09-07 exact-model含稅公開售價NT$23,900；瀏覽器可見加入購物車與一般三個工作日出貨，主品無預購標示，未扣回饋/會員價"
    },
    "image": "https://tw-store.msi.com/cdn/shop/files/product_1753757129eb9023f1f26e69800fb4ca8cd584c1c0.webp?v=1787564187",
    "buyUrl": "https://tw-store.msi.com/products/mpg-271qr-qd-oled-x50",
    "buyLabel": "MSI 台灣品牌旗艦館",
    "installation": {
      "status": "not_stated",
      "note": "含原廠底座及VESA螺絲；官店未明示到府組裝，另購支架/壁掛安裝費另計。"
    },
    "specs": [
      "26.5 吋平面 QD-OLED；2560 × 1440 WQHD、500Hz、0.03ms GtG",
      "色彩：10-bit；DCI-P3 99%、Adobe RGB 98%（CIE1976）；Delta E ≤2",
      "亮度：SDR 300 nits；HDR True Black 500 模式典型515 nits（10% APL）、Peak 1000模式典型1000 nits（3% APL）",
      "同步：G-SYNC Compatible、FreeSync Premium Pro；48–500Hz；DisplayHDR True Black 500、ClearMR 21000",
      "介面：DisplayPort 2.1a UHBR20 ×1、HDMI 2.1 ×2、USB-C DP Alt Mode ×1（98W PD）、耳機孔",
      "USB／多機：USB 5Gbps Type-A ×2、Type-B ×1；KVM、PIP/PBP",
      "OLED保護：OLED Care 3.0、AI人體感測；PC軟體/系統模式需依手冊接上USB上行線並設定",
      "底座：升降110mm、仰角-5°至20°；VESA 100 × 100mm",
      "尺寸：不含底座60.93 × 7.23 × 37.39 cm；含底座60.93 × 24.19 × 41.61 cm（寬 × 深 × 高；MSI台灣技術規格）",
      "重量：8.4 kg（官方淨重NW）；不含底座重量：台灣官方未標示，選支架前需確認實際掛載重量",
      "供電：AC 100–240V／50–60Hz；隨附C13電源線，適用台灣110V／60Hz",
      "隨附配件：HDMI 2.1線、DP 2.1a線、USB Type-B轉A線、電源線、VESA螺絲、拭鏡布、色彩報告與快速指南"
    ],
    "description": "想在同一張桌子工作和練習高幀率射擊，這台 2K 500Hz QD-OLED 內建 KVM，能讓筆電和桌機共用鍵鼠，USB-C 還提供最高 98W 供電。",
    "descriptionSources": ["https://tw.msi.com/Monitor/MPG-271QR-QD-OLED-X50/Specification"],
    "pros": [
      "500Hz QD-OLED兼顧高刷新與黑位表現",
      "DP2.1a UHBR20、98W USB-C與KVM可連接多台設備",
      "台灣官店公開現售並明示3年防烙印保固"
    ],
    "cons": [
      "500Hz需遊戲、顯卡與輸出頻寬共同配合；不是4K原生面板",
      "OLED長時間靜態桌面仍需保護機制；文字彩邊/強環境光表現應實際確認",
      "原始使用者回報包括面板保護反覆提示與人體感測喚醒異常，尚未達本站跨兩站集中災情門檻；建議到貨先測試待機喚醒、保護週期、USB上行與HDR/DSC設定"
    ],
    "bestFor": "已有高階顯卡、偏重WQHD高幀率FPS，並需要USB-C與多機切換的人。",
    "recommendation": "500Hz OLED進階選項：比較現有271QRX 360Hz的價差與實際遊戲幀率；購後在退換期內測試面板保護、人體感測、500Hz及多機切換，不只依AI功能決定。",
    "score": 89,
    "voltage": "AC 100–240V／50–60Hz；MSI台灣exact-model官方規格，適用台灣110V／60Hz。",
    "warranty": "MSI台灣品牌旗艦館公司貨；產品頁明示3年防烙印保固，依原廠保固條款。",
    "tags": [
      "QD-OLED",
      "WQHD 500Hz",
      "DP 2.1a UHBR20",
      "USB-C 98W",
      "KVM"
    ],
    "releaseDate": "2025-12",
    "historicalLow": {
      "status": "found",
      "amount": 23900,
      "currency": "TWD",
      "converted": 23900,
      "sourceUrl": "https://www.coolpc.tw/tw/shop/monitor/msi-mpg-271qr-qd-oled-x50/",
      "sourceTitle": "用OLED點亮璀璨聖誕夜！MSI MPG 271QR QD-OLED X50螢幕上市獨家優惠三千。",
      "evidenceSnippet": "2025-12-25原價屋活動品項分列X50公開售價由26900降至23900，限時兩週；另行提及蝦皮券而非23900的必要條件。",
      "sourceKind": "retailer_promo",
      "confidence": "high",
      "checkedAt": "2026-09-07",
      "priceDate": "2025-12-25",
      "note": "截至查核日，可驗證的台灣同完整型號新品公開歷史低價為原價屋2025-12-25促銷NT$23,900；未套用另述蝦皮券、贈品折現、信用卡或點數回饋。這是已讀可信來源中的最低紀錄，不宣稱全市場所有時間最低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-07",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "\"MPG 271QR QD-OLED X50\" site:reddit.com problem",
          "queryUrl": "https://www.google.com/search?q=%22MPG%20271QR%20QD-OLED%20X50%22%20site%3Areddit.com%20problem",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "\"MPG 271QR QD-OLED X50\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22MPG%20271QR%20QD-OLED%20X50%22%20site%3Amobile01.com",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "monitor-msi-mpg-491cqpx-qd-oled",
    "category": "monitor",
    "rank": 68,
    "budget": "premium",
    "channel": "tw",
    "brand": "MSI",
    "model": "MPG 491CQPX QD-OLED",
    "name": "49 型 DQHD QD-OLED 240Hz USB-C 98W 曲面螢幕",
    "price": {
      "currency": "TWD",
      "amount": 36900,
      "converted": 36900,
      "basis": "retailer_current",
      "confidence": "PChome 2026-09-08 exact-model新品頁公開價；未扣會員券、點數或信用卡回饋"
    },
    "installation": {
      "status": "not_stated",
      "note": "新品含原廠底座與VESA螺絲，通路未明示到府安裝；49吋大型曲面建議兩人搬裝，購買支架前另核對不含底座實重。"
    },
    "image": "https://cdn.shopify.com/s/files/1/0594/8853/4679/files/1024_a455cf06-f33d-4468-bec1-eb43d2d3cf18.png?v=1732697655",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABW5-A900JI0US",
    "buyLabel": "PChome",
    "specs": [
      "49 吋 QD-OLED / 1800R 曲面",
      "5120 × 1440 DQHD / 32:9",
      "240Hz / 0.03ms GtG",
      "DisplayHDR True Black 400；SDR 250 nits、HDR 450 nits（10% APL）／峰值1000 nits（3% APL）",
      "NVIDIA G-SYNC Compatible / AMD FreeSync Premium Pro",
      "2 × HDMI 2.1、1 × DisplayPort 1.4a、USB-C DP Alt Mode / PD 98W",
      "KVM / PIP / PBP；USB 2.0 Type-A × 2、Type-B × 1",
      "VESA 100 × 100 mm；高度0–10 cm、俯仰−5°至20°、左右±30°",
      "尺寸：不含底座 寬119.5 × 深19 × 高37.2 cm；含底座 寬119.5 × 深32.8 × 高41 cm",
      "重量：淨重10.6 kg（官方未分列不含底座重量）；16.4 kg為毛重，不作支架承重依據",
      "電源：100–240V / 50–60Hz，內建電源",
      "OLED Care 2.0；台灣原廠3年OLED防烙印保固",
      "上市：2024-12-19（MSI日本官方發售公告；台灣上市日未確認）"
    ],
    "description": "做直播時想把遊戲和聊天室並排，這台 49 吋曲面 QD-OLED 支援雙訊源分割。切回單一遊戲畫面，最高可用雙 QHD 解析度跑 240Hz。",
    "descriptionSources": ["https://tw.msi.com/Monitor/MPG-491CQPX-QD-OLED/Specification"],
    "pros": [
      "49吋DQHD與240Hz兼顧超寬遊戲和多視窗",
      "USB-C 98W、KVM與兩個HDMI 2.1便於多設備整合",
      "台灣通路與3年OLED防烙印保固有明確來源"
    ],
    "cons": [
      "寬119.5 cm，桌深與49吋曲面支架需事先量測",
      "固定文字/長時間靜態內容仍需接受OLED顯示取捨並定期保護面板",
      "已見零星閃爍、訊號及OSD操作回報，未達集中問題門檻；PBP/DSC/VRR組合需查手冊"
    ],
    "bestFor": "想用49吋32:9同時處理工作與高刷新遊戲，且桌面、顯卡與支架足夠的人。",
    "recommendation": "49吋高刷新OLED選擇：240Hz與USB-C 98W較491CQP提升，適合多設備共桌；先核對桌深、遊戲32:9支援與VESA掛載實重，並以台灣新品保固條件評估。",
    "score": 89,
    "voltage": "100–240V、50/60Hz；台灣可信新品通路",
    "warranty": "PChome與MSI台灣官方明示原廠3年OLED防烙印保固",
    "tags": [
      "寬螢幕",
      "49吋",
      "QD-OLED",
      "240Hz",
      "USB-C 98W",
      "KVM"
    ],
    "releaseDate": "2024-12-19",
    "historicalLow": {
      "status": "found",
      "amount": 36900,
      "currency": "TWD",
      "converted": 36900,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DSABW5-A900JI0US",
      "sourceTitle": "Lowcast 比價趨勢：PChome MSI 微星 MPG 491CQPX QD-OLED 49型 曲面電競螢幕",
      "evidenceSnippet": "Lowcast 同刊登 DSABW5-A900JI0US 逐日價格於 2026-11-14 收在 NT$36,900。同日 PChome 同 SKU 原商品公開價格相同，API Qty 1。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-15",
      "note": "依同型號台灣新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-08",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"MPG 491CQPX QD-OLED\" \"black\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22MPG%20491CQPX%20QD-OLED%22%20%22black%22",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MPG 491CQPX QD-OLED\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22MPG%20491CQPX%20QD-OLED%22",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"MPG 491CQPX QD-OLED\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22MPG%20491CQPX%20QD-OLED%22",
          "targetHost": "ptt.cc"
        }
      ]
    }
  },
  {
    "id": "monitor-benq-ma270s",
    "category": "monitor",
    "rank": 69,
    "budget": "premium",
    "channel": "tw",
    "brand": "BenQ",
    "model": "MA270S",
    "name": "27 吋 5K NanoGloss Thunderbolt 4 Mac 螢幕",
    "price": {
      "currency": "TWD",
      "amount": 32888,
      "converted": 32888,
      "basis": "retailer_current",
      "confidence": "2026-12-26 核對品牌台灣商店商品主區與庫存",
      "note": "2026-12-26 BenQ 台灣商店 MA270S 27 吋 5K Thunderbolt 4 鏡面面板 售 NT$32,888，有現貨。未扣會員折抵、加購或贈品。"
    },
    "image": "https://image.benq.com/is/image/benqco/ma270s-gallery-1-3",
    "buyUrl": "https://www.benq.com/zh-tw/monitor/home/ma270s/buy.html",
    "buyLabel": "BenQ 台灣官方商城",
    "installation": {
      "status": "not_stated",
      "note": "桌面腳架自行組裝；VESA支架、桌板承重及安裝服務另行確認。"
    },
    "specs": [
      "27 吋 IPS，5120 x 2880 5K／70Hz／218 PPI",
      "NanoGloss鏡面，99% P3／99% sRGB，450 nit，2000:1，HDR10／DisplayHDR 400",
      "HDMI 2.1 x 2；Thunderbolt 4輸入96W、輸出15W菊鏈；USB-C上行35W",
      "USB-A 3.2 Gen2 x 2／7.5W；USB-C下行15W；Smart KVM、PIP／PBP",
      "Display Pilot 2／M-book模式／Mac亮度音量同步；使用前核對Mac、線材與軟體版本",
      "3W x 2喇叭；升降150mm、俯仰-5°至20°、左右15°及垂直旋轉90°；VESA 100 x 100mm",
      "尺寸：含腳架高 429.91–579.91 x 寬 614 x 深 220.2 mm；不含腳架高 368 x 寬 614 x 深 76 mm",
      "重量：不含底座 5.7 kg；含底座 8.64 kg",
      "電源：內建供電100–240V；典型29W／最大280W含USB供電；官方網頁未列頻率"
    ],
    "description": "習慣 MacBook 鏡面螢幕的文字細緻度，這台 27 吋 5K 外接螢幕有 218 PPI。透過 Thunderbolt 4 可同時傳輸影像並提供最高 96W 電力。",
    "descriptionSources": ["https://www.benq.com/zh-tw/monitor/home/ma270s/spec.html"],
    "pros": [
      "5K像素密度適合Mac文字與細節",
      "TB4 96W與KVM整合多裝置",
      "台灣官方商城可購，IPS面板與機身三年保固"
    ],
    "cons": [
      "鏡面會反射環境光，HDR400不等同高階分區控光",
      "個別原頁回報軟體亮度同步、休眠喚醒及暗角，尚未達集中問題門檻",
      "高解析與高刷新需核對Mac機型、輸出規格及線材；VESA承重採不含底座重量"
    ],
    "bestFor": "Mac文字工作、設計與重視27吋5K細緻度的使用者。",
    "recommendation": "5K Mac升級參考：先到店確認鏡面反射、縮放與亮度，再比較既有MA270U。",
    "score": 87,
    "voltage": "內建電源100–240V；官方網頁頻率未標示，接線依隨機台灣電源線與機背額定標示。",
    "warranty": "BenQ台灣合法通路IPS機種：面板、機身三年保固；台灣本島保固內免費到府收送，亮暗點與耗材另依官方條款。",
    "tags": [
      "Mac",
      "5K",
      "Thunderbolt 4",
      "鏡面",
      "台灣公司貨"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 30257,
      "currency": "TWD",
      "converted": 30257,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1274320183&cgp=31244",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 BenQ MA270S 27 吋 5K 螢幕",
      "evidenceSnippet": "Yahoo 購物中心 BenQ MA270S 27 吋 5K 螢幕（品號 11979450）。LBJ 價格歷史顯示，2026-10-15 的最低價為 NT$30,257。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "僅採 27 吋 5K 鏡面版，排除霧面或其他解析度。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"MA270S\" site:mobile01.com 問題 故障",
          "queryUrl": "https://www.google.com/search?q=%22MA270S%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "\"MA270S\" site:reddit.com problems issue",
          "queryUrl": "https://www.google.com/search?q=%22MA270S%22%20site%3Areddit.com%20problems%20issue",
          "targetHost": "reddit.com"
        }
      ]
    }
  },
  {
    "id": "monitor-benq-ma320ug",
    "category": "monitor",
    "rank": 70,
    "budget": "premium",
    "channel": "tw",
    "brand": "BenQ",
    "model": "MA320UG",
    "name": "31.5 吋 4K 120Hz NanoGloss Thunderbolt 4 Mac 螢幕",
    "price": {
      "currency": "TWD",
      "amount": 29888,
      "converted": 29888,
      "basis": "retailer_current",
      "confidence": "2026-12-26 核對品牌台灣商店商品主區與庫存",
      "note": "2026-12-26 BenQ 台灣商店 MA320UG 32 吋 4K 120Hz 鏡面面板 售 NT$29,888，有現貨。未扣會員折抵、加購或贈品。"
    },
    "image": "https://image.benq.com/is/image/benqco/ma320ug-gallery-1-v2",
    "buyUrl": "https://www.benq.com/zh-tw/monitor/home/ma320ug/buy.html",
    "buyLabel": "BenQ 台灣官方商城",
    "installation": {
      "status": "not_stated",
      "note": "桌面腳架自行組裝；VESA支架、桌板承重及安裝服務另行確認。"
    },
    "specs": [
      "31.5 吋 IPS，3840 x 2160 4K／120Hz；FreeSync Premium",
      "NanoGloss鏡面，98% P3／99% sRGB，450 nit，2000:1，HDR10／DisplayHDR 400",
      "HDMI 2.1 x 2；Thunderbolt 4輸入96W、輸出15W菊鏈；USB-C上行35W",
      "USB-A 3.2 Gen2 x 2／7.5W；USB-C下行15W；Smart KVM、PIP／PBP",
      "Display Pilot 2／M-book模式／Mac亮度音量同步；使用前核對Mac、線材與軟體版本",
      "3W x 2喇叭；升降150mm、俯仰-5°至20°、左右15°及垂直旋轉90°；VESA 100 x 100mm",
      "尺寸：含腳架高 480.69–630.69 x 寬 714.7 x 深 229.7 mm；不含腳架高 424.7 x 寬 714.7 x 深 74 mm",
      "重量：不含底座 6.71 kg；含底座 9.64 kg",
      "電源：內建供電100–240V；典型29W／最大280W含USB供電；官方網頁未列頻率"
    ],
    "description": "想讓 Mac 外接大螢幕捲動網頁更流暢，這台 31.5 吋鏡面 IPS 支援 4K 120Hz。搭配相容的 Mac 和軟體，還能同步調整亮度與音量。",
    "descriptionSources": ["https://www.benq.com/zh-tw/monitor/home/ma320ug/spec.html"],
    "pros": [
      "4K 120Hz改善日常捲動與動態流暢度",
      "TB4 96W與KVM整合多裝置",
      "台灣官方商城可購，IPS面板與機身三年保固"
    ],
    "cons": [
      "鏡面會反射環境光，HDR400不等同高階分區控光",
      "個別原頁回報漏光或兩側暗帶，購後應檢查均勻度與退換貨條件",
      "高解析與高刷新需核對Mac機型、輸出規格及線材；VESA承重採不含底座重量"
    ],
    "bestFor": "桌深足夠、偏好31.5吋4K與120Hz的Mac工作者。",
    "recommendation": "4K高刷新Mac升級參考：120Hz與大畫面有價值時再升級，先檢查均勻度及裝置相容性。",
    "score": 85,
    "voltage": "內建電源100–240V；官方網頁頻率未標示，接線依隨機台灣電源線與機背額定標示。",
    "warranty": "BenQ台灣合法通路IPS機種：面板、機身三年保固；台灣本島保固內免費到府收送，亮暗點與耗材另依官方條款。",
    "tags": [
      "Mac",
      "4K 120Hz",
      "Thunderbolt 4",
      "鏡面",
      "台灣公司貨"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 25544,
      "currency": "TWD",
      "converted": 25544,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1281920995&cgp=27497",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 BenQ MA320UG 4K 120Hz 鏡面螢幕",
      "evidenceSnippet": "Yahoo 購物中心 BenQ MA320UG 4K 120Hz 鏡面螢幕（品號 11979451）。LBJ 價格歷史顯示，2026-11-26 的最低價為 NT$25,544。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "採 MA320UG 主機，通路標稱 32 吋，非相似型號或單售防窺片。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"MA320UG\" site:mobile01.com 問題 故障",
          "queryUrl": "https://www.google.com/search?q=%22MA320UG%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "\"MA320UG\" site:reddit.com problems issue",
          "queryUrl": "https://www.google.com/search?q=%22MA320UG%22%20site%3Areddit.com%20problems%20issue",
          "targetHost": "reddit.com"
        }
      ]
    }
  },
  {
    "id": "monitor-benq-rd320u",
    "category": "monitor",
    "rank": 71,
    "budget": "premium",
    "channel": "tw",
    "brand": "BenQ",
    "model": "RD320U",
    "name": "31.5 吋 4K Nano Matte 程式設計護眼螢幕（含 MoonHalo）",
    "price": {
      "currency": "TWD",
      "amount": 19888,
      "converted": 19888,
      "basis": "retailer_current",
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 RD320U 單件 NT$19,888。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/A547B09451-SP-17883815.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11255959",
    "buyLabel": "Yahoo購物中心",
    "installation": {
      "status": "not_stated",
      "note": "含官方桌面腳架，自行組裝；VESA支架或安裝服務另購，採面板7.3kg核對支架承重與桌深。"
    },
    "specs": [
      "31.5 吋 IPS／LED背光，3840 x 2160／60Hz，16:9；5ms GTG",
      "Nano Matte低反光面板；2000:1原生對比、400nit典型、98%P3、10.7億色；HDR10／DisplayHDR400",
      "Coding深/淺色模式、第二代光智慧、夜間保護、MoonHalo環境背光；Display Pilot 2與Display Quickit",
      "HDMI 2.0 x 2、DisplayPort 1.4 x 1、USB-C上行90W（DP Alt Mode／資料）、USB-B上行；KVM、PIP/PBP、MST串接",
      "USB-A下行x2、USB-C下行x2；3W x 2喇叭、耳機插孔；各USB埠供電與頻寬依官方規格",
      "升降110mm、俯仰-5°至20°、左右15°、旋轉90°；VESA 100 x 100mm",
      "尺寸：含底座高468.6–581.6 x 寬714.6 x 深263.1 mm；不含底座高425 x 寬714.6 x 深88.6 mm（官方高寬深軸序）",
      "重量：不含底座7.3 kg；含底座10.8 kg",
      "電源：內建100–240V，典型30W／最大220W；官方台灣網頁未列市電頻率"
    ],
    "description": "晚上寫程式時，這台 31.5 吋 4K 螢幕有深色和淺色編碼模式，背後的 MoonHalo 能照亮牆面，減少螢幕和周圍環境的明暗落差。",
    "descriptionSources": ["https://www.benq.com/zh-tw/monitor/programming/rd320u/spec.html"],
    "pros": [
      "低反光面板、2000:1對比與多種閱讀模式，適合明亮辦公環境",
      "USB-C 90W、KVM與PIP/PBP整合多電腦桌面",
      "台灣可信新品通路可購；BenQ面板與機身三年保固"
    ],
    "cons": [
      "只有60Hz，HDR400與IPS不能等同OLED黑位或高階分區控光；大底座需足夠桌深",
      "原始PTT/Reddit有亮暗點、白綠線及面板故障個案，Mobile01接縫有膠者換新後改善；購後應在退換貨期檢查均勻度與組裝",
      "少數原頁回報KVM/USB-C喚醒或資料速率取捨，Display Pilot 2快捷鍵與跨螢幕焦點功能有限；先驗證筆電、線材與韌體",
      "部分使用者主觀認為畫質或喇叭不如其他款；這些不同症狀尚未達同一問題6人／2原站門檻"
    ],
    "bestFor": "重視低反光與長時間文字閱讀，桌深足夠、接受4K 60Hz的工程師與文件工作者。",
    "recommendation": "程式設計用途補充：依桌深、60Hz與16:9需求挑選，並在鑑賞期實測KVM、USB-C、面板與外殼接縫。",
    "score": 83,
    "voltage": "BenQ台灣官方額定100–240V、內建電源；頻率未在該網頁列出，接線依隨機台灣電源線與機背額定標示。",
    "warranty": "BenQ台灣合法通路IPS機種：面板與機身三年保固；台灣本島保固內免費到府收送。亮點判定、線材耗材與其他排除依官方條款；RD系列不套用SW/PD備機保證。",
    "tags": [
      "程式設計",
      "4K",
      "60Hz",
      "低反光",
      "USB-C 90W",
      "KVM",
      "台灣公司貨"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 18894,
      "currency": "TWD",
      "converted": 18894,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1233976895&cgp=18894",
      "sourceTitle": "比價撿便宜 RD320U／Yahoo 11255959 價格歷史",
      "evidenceSnippet": "LBJ exact RD320U Yahoo列的history按鈕綁pid1233976895；145個時間點中，排除由cgp帶入的今日顯示點後，2024-10-26至2026-10-23最低NT$18894，2026-08-01、09-26及10-23等多日可重現；當前Yahoo11255959同型號單件95折亦18894。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-10-26",
      "note": "這是來源可驗證時間窗內同型號台灣新品歷史低點，不宣稱全網永久最低。原Yahoo單件95折活動801418至2026-10-27 07:59:59（台灣）；不含會員券、卡回饋、點數或贈品折值。已排除PTT二手10000、護目鏡650/799及海外不同區域報價。cgp只帶入今日顯示值，未將該點當過去價格證據。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-26",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"RD320U\" site:reddit.com/r/BenQ",
          "queryUrl": "https://www.google.com/search?q=%22RD320U%22%20site%3Areddit.com%2Fr%2FBenQ"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"RD320U\" site:ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22RD320U%22%20site%3Aptt.cc"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"RD320U\" site:mobile01.com/topicdetail",
          "queryUrl": "https://www.google.com/search?q=%22RD320U%22%20site%3Amobile01.com%2Ftopicdetail"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11255959",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "monitor-dell-u3226q",
    "category": "monitor",
    "brand": "Dell",
    "model": "U3226Q",
    "name": "31.5 吋 4K 120Hz QD-OLED 專業校色螢幕",
    "rank": 72,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 85999,
      "converted": 85999,
      "basis": "retailer_current",
      "confidence": "2026-11-04 Chrome人工核對Dell台灣主型號公開價與購買CTA。",
      "note": "Dell台灣主型號方案u3226q公開價NT$85999，非舊210-BWKP訂單碼。購買CTA可用；交期、配送與促銷以結帳顯示為準，不扣個人優惠或回饋。"
    },
    "installation": {
      "status": "excluded",
      "note": "隨附底座需自行安裝；懸臂與壁掛另購，需核對VESA100x100及不含底座6.43kg。"
    },
    "image": "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/peripherals/monitors/u-series/u3226q/mg/monitor-ultrasharp-u3226q-black-gallery-1.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=454&qlt=100,0&resMode=sharp2&size=454,402",
    "buyUrl": "https://www.dell.com/zh-tw/shop/monitors/apd/dell-ultrasharp-32-4k-qd-oled-%E9%A1%AF%E7%A4%BA%E5%99%A8-u3226q/u3226q/-",
    "buyLabel": "Dell 台灣官方商店",
    "specs": [
      "31.5 吋／16:9／3840×2160 4K",
      "QD-OLED／120Hz／0.03ms GTG",
      "防眩光低反射 AGLR／DisplayHDR True Black 500／Dolby Vision",
      "內建色度計與硬體校正儲存；Dell Color Management 4.0",
      "99% DCI-P3／99% Display P3／Delta E < 1",
      "Thunderbolt 4 上行最高140W EPR／下行15W／2.5GbE／KVM",
      "HDMI 2.1×2／DisplayPort 1.4×1／USB-C與USB-A集線器",
      "尺寸：不含底座 寬 71.828 x 深 6.548 x 高 43.6 cm；含底座 寬 71.828 x 深 21.716 x 高 47.377–62.377 cm",
      "重量：6.43 kg（不含底座）；9.84 kg（含底座）",
      "VESA 100×100mm；隨附遮光罩、底座與Thunderbolt 4/HDMI/DP/USB線",
      "100–240V AC／50–60Hz；典型開機33.7W、最高460W"
    ],
    "description": "調整杜比視界影片色彩時，這台 31.5 吋 4K QD-OLED 能用內建色度計做硬體校正。隨附遮光罩，方便減少工作室側光干擾。",
    "descriptionSources": ["https://www.dell.com/zh-tw/shop/cty/apd/210-BWKP"],
    "pros": [
      "內建色度計可將校正結果儲存於顯示器",
      "QD-OLED黑位與120Hz兼顧影像檢視、流暢操作",
      "台灣官方3年進階更換與OLED烙印保固"
    ],
    "cons": [
      "價格顯著高於一般4K辦公螢幕",
      "OLED長時間固定介面仍需留意烙印與面板維護",
      "無內建喇叭；需確認KVM、macOS與訊號鏈相容性"
    ],
    "bestFor": "有校色流程、需要4K QD-OLED與單線工作站的攝影、剪輯和調色工作者。",
    "recommendation": "專業色彩推薦：需要內建校色與高階連接時評估；一般文書可先比較較便宜的IPS與現售舊款。",
    "score": 89,
    "voltage": "100–240V AC／50–60Hz（Dell台灣官方規格）",
    "warranty": "Dell台灣3年進階更換服務與高級面板更換，含OLED烙印保固；實際條款依官方。",
    "tags": [
      "QD-OLED",
      "4K",
      "120Hz",
      "專業色彩推薦",
      "內建色度計",
      "Thunderbolt 4"
    ],
    "releaseDate": "2026-02-24",
    "historicalLow": {
      "status": "not_found",
      "checkedAt": "2026-11-04",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "note": "已查Dell台灣主型號公開售價、飛比exact U3226Q候選與BigGo查詢。飛比只有私人代購99999及相近U3225QE/配件，不採為可信新品史低；英國/歐洲不同區域圖表未證明與本次台灣官方保固配置一致。現價不推定史低。",
      "currency": "TWD",
      "amount": null,
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": ""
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
          "query": "site:reddit.com \"U3226Q\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22U3226Q%22%20%28problem%20OR%20issue%20OR%20defect%20OR%20failure%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"Dell\" \"U3226Q\" 災情 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Dell%22%20%22U3226Q%22%20%E7%81%BD%E6%83%85%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"Dell\" \"U3226Q\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Dell%22%20%22U3226Q%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
        }
      ]
    }
  },
{
  "id": "monitor-samsung-ls32h704eacxzw",
  "category": "monitor",
  "brand": "Samsung",
  "model": "LS32H704EACXZW",
  "name": "ViewFinity S7 S70H 32吋4K VA螢幕（官方預購）",
  "rank": 73,
  "budget": "mid",
  "channel": "tw",
  "score": 84,
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 8990,
    "converted": 8990,
    "basis": "retailer_current",
    "confidence": "2027-01-02 核對同款預購報價及交期",
    "note": "三星台灣官網黑色 32 吋預購價 NT$8,990，預計 2027 年 1 月 22 日起陸續出貨。未折算會員點數。",
    "preorder": true
  },
  "installation": {
    "status": "not_stated",
    "note": "官方未列到府安裝；需自行組裝底座與接線。裝懸臂／壁掛另購VESA100×100mm支架，按不含底座4.0kg核對承重、桌板與孔位，並預留散熱及線材空間。"
  },
  "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/ls32h704eacxzw/gallery/tw-viewfinity-s7-s70h-ls32h704eacxzw-553357194?$1164_776_PNG$",
  "buyUrl": "https://www.samsung.com/tw/monitors/high-resolution/viewfinity-s7-s70h-32-inch-4k-uhd-hdr10-ls32h704eacxzw/",
  "buyLabel": "Samsung 台灣官方商城（預購）",
  "specs": [
    "32吋16:9平面VA；台灣完整SKU LS32H704EACXZW",
    "4K UHD 3840×2160、最高60Hz、5ms GtG；非高刷新電競定位",
    "亮度：典型300cd/m²、最低240cd/m²；原生對比3000:1、sRGB99%、HDR10",
    "連接：HDMI2.0×1、DisplayPort1.2×1、耳機輸出×1；未提供USB-C影像／PD與LAN",
    "功能：PIP子母畫面、PBP分割、低藍光、零閃屏、AutoSourceSwitch+；SamsungDisplayManager功能依型號，不能由通用文案推定KVM",
    "底座：前後傾斜約-2°至15°；VESA100×100mm；無高度升降，水平±3°為微調校平",
    "尺寸：含底座寬71.67×高52.64×深20.01cm；不含底座寬71.67×高42.32×深4.60cm",
    "重量：不含底座4.0kg；含底座4.9kg；不用包裝重量7.3kg",
    "電源：外接變壓器AC100–240V、50／60Hz；最高耗電59W",
    "隨附：電源線1.5m、HDMI線、DP線；實際依台灣出貨清單",
    "供貨：三星台灣官網預購，預計 2027/01/22 起陸續出貨，出貨日與上市日分開確認"
  ],
  "description": "辦公室要同時看筆電和桌機的資料，這台 32 吋 4K 平面螢幕支援子母畫面和左右分割。可用 HDMI 與 DisplayPort 各接一台電腦。",
  "descriptionSources": [
    "https://www.samsung.com/tw/monitors/high-resolution/viewfinity-s7-s70h-32-inch-4k-uhd-hdr10-ls32h704eacxzw/"
  ],
  "pros": [
    "32吋4K搭配VA3000:1對比，適合文書與多視窗",
    "HDMI／DP雙輸入並支援PIP／PBP",
    "台灣官方可預購，電力與面板掛載重量可核"
  ],
  "cons": [
    "官方預購需等候，預計 2027/01/22 起陸續出貨",
    "60Hz及300cd/m²不適合追求高速遊戲或高亮HDR，沒有USB-C供電且底座不升降",
    "PChome同基型號有劉**一位面板故障及維修等待個案；未達跨站集中問題門檻，到貨宜檢查亮暗點與顯示穩定"
  ],
  "bestFor": "想用32吋4K處理文件、表格及雙訊源多工，可接受預購交期與基本底座的人。",
  "recommendation": "文書預購參考：8990元須與既有S70D可購價、交期及售後一起比較；單純型號新不代表所有規格全面升級。購前確認32吋LS32H704EACXZW，裝支架以4.0kg面板及VESA100×100mm核對。",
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
    "note": "已讀完整LS32H704EACXZW於FindPrice／飛比／BigGo的價格頁：FindPrice無同型號結果，飛比與BigGo僅神腦8990現價，未提供可核同規格新品歷史最低日期；官方8990預購及PChome8990現價不倒推史低，PTT5000為徵求二手預算不採。"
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
        "query": "\"LS32H704EACXZW\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%22LS32H704EACXZW%22%20site%3Areddit.com"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"LS32H704EACXZW\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22LS32H704EACXZW%22%20site%3Amobile01.com"
      }
    ]
  },
  "voltage": "外接電源變壓器輸入AC100–240V／50–60Hz，台灣110V／60Hz在支援範圍；最高耗電59W。頻率由台灣官方手冊第47頁S32H704EAC明示。",
  "warranty": "台灣三星電腦螢幕本體及外接電源供應器保固36個月，需購買憑證；不是零亮暗點保證，面板亮暗點按官方允收條件。未套用OLED限定登錄延長保固。",
  "tags": [
    "32吋",
    "4K",
    "VA",
    "60Hz",
    "生產力",
    "PIP/PBP",
    "官方預購"
  ]
},
{
  "id": "monitor-aoc-cu34g4h-96",
  "category": "monitor",
  "brand": "AOC",
  "model": "CU34G4H/96",
  "name": "Gaming CU34G4H 34吋WQHD 200Hz Fast VA曲面螢幕",
  "rank": 74,
  "budget": "mid",
  "channel": "tw",
  "score": 85,
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 6888,
    "converted": 6888,
    "basis": "retailer_current",
    "confidence": "2026-12-26 核對原刊登，完整區域版本未確認，保留先前參考價",
    "note": "2026-12-26 PChome 原刊登僅列 CU34G4H，未明示 /96 尾碼。保留前次參考價，購買前請確認台灣版本及折扣。",
    "retained": true
  },
  "installation": {
    "status": "not_stated",
    "note": "未列到府安裝，需自行裝底座；支架以VESA100×100mm、不含底座6.33kg與曲面力矩核對，並確認桌深、桌板厚度及線材空間。"
  },
  "image": "https://cdn.sanity.io/images/hf5b3axp/production/60190ba8b23d1cb6bce740b89ae5c3abd7b99afe-5280x4920.png?w=1920&fit=max&auto=format",
  "buyUrl": "https://24h.pchome.com.tw/prod/DSABQR-A900K70YA",
  "buyLabel": "PChome（版本與售價待確認）",
  "specs": [
    "34吋21:9 Fast VA曲面，1500R；完整台灣官方型號CU34G4H/96",
    "3440×1440 WQHD、最高200Hz；GtG1ms／MPRT0.3ms，兩種反應時間條件不同",
    "亮度典型300cd/m²、原生對比4000:1、HDR10；不是Mini LED分區控光或高亮HDR定位",
    "色彩：16.7M；官方列sRGB126% CIE1931、DCI-P398% CIE1976，覆蓋／色域計算條件不可混相比較",
    "同步與多工：Adaptive-Sync／FreeSync Premium、MBR、PIP／PBP、G-Menu",
    "輸入：HDMI2.0×2、DisplayPort1.4×1、3.5mm耳機輸出；無USB Hub及喇叭",
    "底座：升降130mm、傾斜-5°～23°、左右旋轉±20°；VESA100×100mm",
    "尺寸：含底座寬80.81×高43.57～53.47×深26.94cm；不含底座寬80.81×高36.84×深10.90cm；依官方原值保留高度範圍",
    "重量：不含底座6.33kg，含底座淨重7.4kg；不採10.7kg包裝毛重",
    "供電：AC100–240V／1.5A／50–60Hz，典型耗電39W"
  ],
  "description": "白天並排工作視窗，晚上玩超寬畫面遊戲，這台 34 吋曲面 Fast VA 支援分割畫面和最高 200Hz，底座還有 13 公分升降空間。",
  "descriptionSources": [
    "https://www.aoc.com/tw/gaming/monitors/cu34g4h_96"
  ],
  "pros": [
    "34吋WQHD搭200Hz，提供1500R曲面與升降底座",
    "4000:1原生對比，支援PIP／PBP與FreeSync Premium"
  ],
  "cons": [
    "300cd/m²與HDR10相容不能當作高亮HDR表現保證；無USB-C影像供電或喇叭",
    "34吋寬度80.81cm，需核桌深、顯卡及支架承重；200Hz需核訊源、連接埠與解析度組合",
    "海外同基型號有單一HDMI僅120Hz及安裝時墊片掉入個案，後者為使用者意外；未確認同台灣/96版本，未達集中問題門檻"
  ],
  "bestFor": "想用34吋WQHD兼顧非競技遊戲與雙訊源多工，桌面能放寬曲面螢幕的人。",
  "recommendation": "桌面要能容納寬約 81 公分的曲面螢幕，量桌深時也要留出走線空間。需要 200Hz 時，先核對顯卡和 DisplayPort 輸出。懸臂須能承受不含底座 6.33 公斤的重量與曲面力矩。購前請確認台灣 /96 版本、價格及交期。",
  "releaseDate": "找不到",
  "voltage": "AC100–240V／1.5A／50–60Hz，台灣110V／60Hz在支援範圍；典型39W。",
  "warranty": "台灣AOC正常授權經銷新品，自購買日起三年整機保固及到府收送；附配件、外力及異物入侵等排除，需保留購買證明。",
  "tags": [
    "34吋",
    "WQHD",
    "200Hz",
    "Fast VA",
    "1500R",
    "曲面",
    "超寬螢幕",
    "PIP/PBP"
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
        "query": "\"CU34G4H/96\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%22CU34G4H/96%22%20site%3Areddit.com"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"CU34G4H/96\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22CU34G4H/96%22%20site%3Amobile01.com"
      }
    ]
  },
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
    "note": "2026-12-15 同一刊登 NT$6,888 有日期及供貨記錄，原頁型號僅列 CU34G4H，未核對完整 /96 尾碼。"
  }
},
{
  "id": "monitor-asus-xg32uqwms",
  "category": "monitor",
  "brand": "ASUS",
  "model": "XG32UQWMS",
  "name": "ROG Strix OLED XG32UQWMS 31.5吋 Tandem WOLED 雙模",
  "rank": 75,
  "budget": "premium",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 22888,
    "converted": 22888,
    "basis": "retailer_current",
    "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
    "note": "2026-12-29 Yahoo 購物中心 XG32UQWMS 單件 NT$22,888。未另扣個人券、點數或信用卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "桌面底座或VESA100×100；到府安裝未標示。4.4kg為不含底座重量，另確認支架承重及桌面空間。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DSABKB1900KMQT2/000001_1793700795.jpg",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/ROG-Strix-OLED-XG32UQWMS-%E9%9B%BB%E7%AB%B6%E8%9E%A2%E5%B9%95-32%E5%90%8B-240Hz-4K-0-03ms--12337056.html",
  "buyLabel": "Yahoo 購物中心（自營）",
  "specs": [
    "面板：31.5吋16:9、TrueBlack Glossy Tandem WOLED；3840×2160 240Hz／FHD 480Hz雙模",
    "反應／色彩：0.03ms GTG、原生10bit、DCI-P3 99.5%、DeltaE<2；典型330nits／HDR峰值1500nits測試條件不可混比",
    "HDR／同步：DisplayHDR500 True Black、HDR10、FreeSync Premium Pro與G-SYNC相容；OLED Care Pro、Neo近接感測器",
    "連接：DP1.4 DSC×1、HDMI2.1 FRL48Gbps×2、USB3.2 Gen1 Type-A×2、耳機；I/O表未列USB-C、無內建喇叭",
    "支架：升降110mm、俯仰-5~20°、左右±25°；VESA100×100mm",
    "尺寸：含底座寬71.8×高56.2×深18.8cm；不含底座寬71.8×高43.1×深7.4cm",
    "重量：不含底座4.4kg；含底座6.5kg，不採9.3kg毛重",
    "電力：100–240V、50/60Hz；典型開機<30W、待機<0.5W",
    "配件：DP線、電源線、快拆底座、快速指南、ROG收納袋／貼紙及VESA套件"
  ],
  "description": "喜歡鏡面 OLED 的黑色表現，也會玩節奏很快的射擊遊戲，這台 31.5 吋螢幕能在 4K 240Hz 和 Full HD 480Hz 之間切換。",
  "descriptionSources": ["https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-oled-xg32uqwms/spec/"],
  "pros": [
    "4K240Hz／FHD480Hz雙模、Tandem WOLED與HDMI2.1，適合高階遊戲PC",
    "不含底座4.4kg及VESA100，易核對支架負載",
    "台灣官方規格、三年含烙印保固；近接感測和OLED保護功能"
  ],
  "cons": [
    "暗部壓黑／HDR陰影細節不足已達至少6名跨站門檻；已有preview韌體改善個案，購前確認實機版本和退換條件",
    "另有個別電流聲、訊號切換及細線閃爍回報，不能合併成同一災情人數",
    "鏡面需控制光源；OLED長時間靜態介面仍有烙印風險，無USB-C或喇叭"
  ],
  "bestFor": "重視4K240Hz與FHD480Hz雙模、能確認韌體並在退換期測試HDR暗部及VRR的人。",
  "recommendation": "高刷新OLED進階候選，非Top Pick。購買前先用常玩的暗場、60／120／240Hz、HDR及VRR實測；要求賣方確認可取得的正式韌體及退換政策，不以單一preview成功回報保證全部問題修復。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 21744,
    "currency": "TWD",
    "converted": 21744,
    "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1294776449&cgp=22202",
    "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 ASUS ROG Strix OLED XG32UQWMS 4K 240Hz 電競螢幕",
    "evidenceSnippet": "Yahoo 購物中心 ASUS ROG Strix OLED XG32UQWMS 4K 240Hz 電競螢幕（品號 12337056）。LBJ 價格歷史顯示，2026-11-26 的最低價為 NT$21,744。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-19",
    "note": "採完整型號及 4K 240Hz 版本，排除其他尾碼或套裝。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
  },
  "issueResearch": {
    "status": "common_issue",
    "checkedAt": "2026-11-04",
    "summary": "跨ROG Forum與Reddit至少6名同型號使用者回報暗部壓黑／HDR陰影細節不足；已有預覽韌體改善及個案修復回報。",
    "issues": [
      {
        "title": "暗部壓黑／HDR陰影細節不足",
        "detail": "部分回報與MCM101、高刷新率及DP／HDMI不同設定相關，不能推定每台或所有韌體都會發生。原討論後續已有preview韌體：PureVanilla18回報本人240Hz/HDR已修好，sucka回報黑階及灰階均勻度改善，但仍提部分HDR偏暗及VRR閃爍疑慮；公開正式版本與所有情境修復未確認。",
        "reportCount": 6,
        "sources": [
          {
            "platform": "ROG Forum",
            "title": "XG32UQWMS HDR暗部原廠社群討論與後續韌體",
            "url": "https://rog-forum.asus.com/t5/gaming-monitors/regarding-the-xg32uqwms-i-hope-an-asus-staff-member-can-help-me/td-p/1156725"
          },
          {
            "platform": "Reddit",
            "title": "HDR過暗，正文更正XG32UQWMS",
            "url": "https://www.reddit.com/r/OLED_Gaming/comments/1w859au/how_to_fix_xg32ucwmg_hdr_its_super_bad_and_dark/"
          },
          {
            "platform": "Reddit",
            "title": "XG32UQWMS PS5 Pro黑階壓縮",
            "url": "https://www.reddit.com/r/OLED_Gaming/comments/1wn41wo/problems_with_black_crush_on_asus_xg32uqwms_ps5/"
          }
        ]
      }
    ]
  },
  "score": 78,
  "topPick": false,
  "voltage": "台灣官方exact XG32UQWMS列100–240V、50/60Hz，可涵蓋台灣110V60Hz；原附電源線，仍依接地插座及說明書使用。",
  "warranty": "ROG台灣exact技術規格列3年保固，含面板烙印；需保留發票並按台灣華碩售後條件。",
  "tags": [
    "OLED",
    "4K",
    "240Hz",
    "FHD480Hz",
    "Tandem WOLED",
    "HDMI2.1",
    "災情已達門檻",
    "韌體進度待追蹤"
  ]
},
{
  "id": "monitor-sony-sdm-27q102",
  "category": "monitor",
  "brand": "Sony",
  "model": "SDM-27Q102",
  "name": "INZONE M10S II 27吋 QHD 540Hz OLED 電競螢幕",
  "rank": 76,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 33990,
    "converted": 33990,
    "basis": "retailer_current",
    "confidence": "2026-12-18 核對原商品主區公開價與供貨條件",
    "note": "硬派精璽 SDM-27Q102 27 吋 INZONE M10S II 單機促銷價 33,990 元，未扣加購折抵或信用卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "通路未標示到府安裝，桌面組裝用隨附底座；若改用支架，核對 VESA 100×100 mm、面板約 4.2 kg 及線材空間。"
  },
  "image": "https://sony.scene7.com/is/image/sonyglobalsolutions/primary-image_1200x1200?$primaryshotPreset$&fmt=png-alpha",
  "buyUrl": "https://www.inpad.com.tw/product.php?act=view&id=14337",
  "buyLabel": "硬派精璽線上購物網",
  "specs": [
    "面板：27 吋級（實際對角 26.5 吋）16:9 串聯式 OLED，2560×1440，抗眩光鍍膜",
    "更新率：DisplayPort 可達 QHD 540Hz，切至 HD 最高 720Hz；HDMI 官方列最高 480Hz",
    "反應／顯示：0.02ms、DCI-P3 覆蓋率 99.5%、HDR10／HLG，典型亮度 335 cd/m²、典型峰值 1,500 cd/m²",
    "遊戲功能：G-SYNC 相容、HDMI VRR、抗 VRR 閃爍設定、動態防模糊及 24.5 吋賽事模式",
    "連接：DisplayPort 2.1 UHBR13.5×1、HDMI 2.1×2、USB Type-B 上游、Type-A 下游×2、更新用 Type-A、3.5mm 耳機，無內建喇叭",
    "底座：高度調整約 120 mm、俯仰約 -5°～+35°、旋轉 ±180°，VESA 100×100 mm",
    "尺寸：含底座約寬 60.4×高 50.4×深 19.7 cm；不含底座約寬 60.4×高 35.0×深 5.8 cm",
    "重量：不含底座約 4.2 kg，含底座約 6.2 kg",
    "供電：AC 100–240V／50–60Hz，典型 105W；隨附 DP 2.1 DP54 線與電源轉接器"
  ],
  "description": "想照比賽習慣練槍，這台 27 吋級 OLED 可切到 24.5 吋賽事模式。使用 DisplayPort 時，QHD 最高 540Hz，降到 HD 則可達 720Hz。",
  "descriptionSources": ["https://www.sony.com.tw/en/gaming-gear/products/inzone-m10s-ii"],
  "pros": [
    "QHD 540Hz 兼顧競技速度與 QHD 清晰度，追求更高更新率時可切 HD 720Hz",
    "OLED、抗眩光鍍膜與可調抗 VRR 閃爍功能，搭配 24.5 吋模式",
    "官方 36 個月保固，原廠明示面板重量與 VESA 掛載規格"
  ],
  "cons": [
    "最高更新率需搭配支援相應顯示模式的 DisplayPort 訊源及足夠遊戲幀率，720Hz 限 HD",
    "價格高且無內建喇叭，官方端子表未列 USB-C 影像供電",
    "灰階條紋有個別海外回報，查核未達集中問題門檻"
  ],
  "bestFor": "顯卡可穩定輸出高幀率、優先追求 FPS 動態清晰度與低延遲的競技玩家。",
  "recommendation": "以 DisplayPort 與相容顯卡檢查 QHD 540Hz／HD 720Hz 的訊號與實際幀率。以 QHD 解析度和 4.2 kg 掛載重量跟其他 27 吋高速 OLED 比較。",
  "releaseDate": "2026-08-11",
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
    "checkedAt": "2026-11-13",
    "note": "已查 BigGo 完整型號與行銷名、FindPrice、LBJ、飛比及通路原頁。BigGo 完整型號唯一命中為拍賣，行銷名查到通路報價，未取得可驗證的合格歷史曲線；FindPrice 無可信同型號記錄，LBJ 回傳驗證頁。飛比 NT$32,291／32,971 對應的兩筆 Yahoo 原頁皆顯示售完，低價未核為可買觀測。飛比與 INPAD 的 NT$33,990 為當期促銷比價，未查得可確認的歷史低點。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-13",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"SDM-27Q102\" \"INZONE M10S II\" 問題 故障",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22SDM-27Q102%22%20%22INZONE%20M10S%20II%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"SDM-27Q102\" \"INZONE M10S II\" 問題 故障",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22SDM-27Q102%22%20%22INZONE%20M10S%20II%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"SDM-27Q102\" site:reddit.com (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=%22SDM-27Q102%22%20site%3Areddit.com%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  },
  "score": 88,
  "voltage": "AC 100–240V／50–60Hz，涵蓋台灣 110V／60Hz，典型耗電 105W。",
  "warranty": "Sony Store 台灣頁標示 36 個月保固。保固範圍以台灣索尼條款為準。",
  "tags": [
    "27吋",
    "QHD",
    "540Hz",
    "720Hz 雙模",
    "OLED",
    "FPS",
    "抗眩光"
  ]
},
{
  "id": "monitor-asus-xg27ucmg",
  "category": "monitor",
  "brand": "ASUS",
  "model": "XG27UCMG",
  "name": "ROG Strix XG27UCMG 27吋 4K 240Hz／QHD 400Hz／FHD 488Hz 三模 Fast IPS 電競螢幕",
  "rank": 77,
  "budget": "premium",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 12888,
    "converted": 12888,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome XG27UCMG 品號公開報價 NT$12,888。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DSABKBA900KGP0K/000001_1790136338.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900KGP0K",
  "buyLabel": "PChome 24h 購物",
  "installation": {
    "status": "not_stated",
    "note": "附原廠可調底座，通路未載到府安裝，壁掛與支架須另行安排。"
  },
  "specs": [
    "27吋 16:9 Fast IPS，三模 4K 240Hz／QHD 400Hz（超頻）／FHD 488Hz（超頻）",
    "反應時間：1ms GTG、最低 0.3ms，實際隨設定而異",
    "畫質：VESA DisplayHDR 400、HDR10、DCI-P3 95%、典型對比 1300:1、亮度 400 cd/m²",
    "同步：AMD FreeSync Premium、G-SYNC 相容，支援 ELMB Sync",
    "介面：DisplayPort 1.4 DSC、HDMI 2.1 FRL、USB-C DP Alt Mode（15W PD）、2 個 USB 3.2 Gen 2 Type-A、耳機孔",
    "調整：升降 110mm、俯仰 +20°／-5°、左右旋轉 ±40°、直立旋轉 ±90°、VESA 100 × 100mm",
    "尺寸：不含底座 61.4 × 36.7 × 8.6 cm，含底座 61.4 × 50.3 × 18.8 cm（寬 × 高 × 深）",
    "重量：4.3 kg（不含底座），6.5 kg（含底座）",
    "供電：AC 100–240V／50–60Hz，典型 40W",
    "配件：DisplayPort 線、電源線、USB Type-B 轉 Type-A 線、快速手冊、ROG 收納袋、貼紙、保固卡"
  ],
  "description": "同時玩單機大作與競技遊戲，這款 27 吋 Fast IPS 支援 4K 240Hz，開啟超頻還能選擇 QHD 400Hz 或 Full HD 488Hz。",
  "descriptionSources": [
    "https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-xg27ucmg/spec/"
  ],
  "pros": [
    "4K 240Hz、QHD 400Hz 與 FHD 488Hz 可依遊戲切換",
    "原廠底座可升降與轉直，亦支援 100 × 100mm VESA",
    "有 USB 集線器與 KVM，適合兩台主機共用"
  ],
  "cons": [
    "QHD 400Hz 與 FHD 488Hz 都需要啟用超頻並確認訊號與顯示卡支援",
    "USB-C 供電 15W，筆電通常仍需自己的充電器",
    "HDR 400 和典型對比 1300:1，適合以刷新率和桌面清晰度為主的選擇"
  ],
  "bestFor": "想保留 4K 的桌面細緻度，又會在競技遊戲切換到極高刷新的玩家。",
  "recommendation": "想在 4K 畫質與競技高幀率間切換，可先核對顯卡輸出。QHD 400Hz 和 FHD 488Hz 均需超頻。量桌深時預留含底座的 18.8 公分，若用懸臂，按 4.3 公斤機身重量核對支架承重。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 14143,
    "currency": "TWD",
    "converted": 14143,
    "sourceUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900KGP0K",
    "sourceTitle": "ASUS XG27UCMG 原商品頁",
    "evidenceSnippet": "2026-11-21 PChome DSABKB-A900KGP0K 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 10；採公開價 NT$14,143。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 公開活動至 2026-11-23T08:00:59+08:00。 低於原有同款紀錄。",
    "sourceKind": "retailer_page",
    "confidence": "medium",
    "checkedAt": "2026-11-21",
    "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員特價與信用卡回饋。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-15",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"XG27UCMG\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22XG27UCMG%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"XG27UCMG\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22XG27UCMG%22"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"XG27UCMG\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22XG27UCMG%22"
      }
    ]
  },
  "score": 89,
  "voltage": "ASUS 台灣同型規格列 AC 100–240V ／ 50–60Hz，支援台灣 110V／60Hz。",
  "warranty": "PChome 標示原廠三年保固，適用範圍依 ASUS 台灣條款。",
  "tags": [
    "三模",
    "Fast IPS",
    "4K 240Hz",
    "QHD 400Hz",
    "FHD 488Hz",
    "KVM",
    "台灣公司貨"
  ],
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900KGP0K",
    "value": 5,
    "count": 4,
    "checkedAt": "2026-12-26"
  }
},
{
  "id": "monitor-asus-pg259qws-ace",
  "category": "monitor",
  "rank": 78,
  "budget": "premium",
  "channel": "tw",
  "brand": "ASUS",
  "model": "PG259QWS Ace",
  "name": "ASUS ROG Swift OLED PG259QWS Ace 24.5吋電競螢幕",
  "price": {
    "currency": "TWD",
    "amount": 36888,
    "converted": 36888,
    "basis": "retailer_current",
    "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
    "note": "2026-12-25 DCT 夢想成真 PG259QWS Ace 24.5 吋 720 Hz 單台 NT$36,888。未扣會員券、點數或刷卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "完整螢幕含原廠底座。通路未明示到府組裝或壁掛施工，配送樓層、無電梯搬運及 VESA 支架另行確認。"
  },
  "image": "https://dlcdnwebimgs.asus.com/gain/E0124AD7-4384-42B8-8F44-794124772F92",
  "buyUrl": "https://www.dct-gaming.com/zh-hant/products/rog-swift-pg259qws-ace",
  "buyLabel": "DCT 夢想成真",
  "specs": [
    "顯示：24.5吋16:9平面FHD 1920×1080 Tandem WOLED，TrueBlack Glossy鏡面；最高720Hz、0.02ms GTG",
    "影像：HDR10；HDR峰值1700nits、典型390nits、99.5% DCI-P3、10bit；峰值亮度依畫面與設定而異",
    "連接：DisplayPort 2.1 UHBR20、HDMI 2.1 FRL48Gbps×2、USB 3.2 Gen1 Type-A×3；無內建喇叭",
    "同步／保護：FreeSync Premium Pro、G-SYNC相容、ELMB-Sync、OLED Care Pro與Neo近接感測器、位置感測器",
    "支架：升降0–155mm、傾斜+33°至-5°、左右±45°、直立±90°；VESA100×100mm",
    "尺寸：不含底座 寬56.6 x 高35.0 x 深6.0 cm；含底座 寬56.6 x 高53.0 x 深19.3 cm",
    "重量：3.6 kg（不含底座）；5.8 kg（含底座）",
    "供電／耗電：100–240V、50/60Hz；典型開機低於36W，省電低於0.5W、關機低於0.3W",
    "配件：DP2.1 DP80線、HDMI超高速線、色彩預校正報告、USB-B轉A線、電源線、VESA壁掛套件、ROG收納袋與擦拭布",
    "上市資訊：2026-10-28為ASUS官方全球供應公告日期，台灣各通路首次交貨日未確認"
  ],
  "description": "坐得近又想把整張地圖收進視野，這台 24.5 吋鏡面 OLED 在 Full HD 下最高 720Hz，適合能穩定輸出高幀率的電競電腦。",
  "descriptionSources": ["https://rog.asus.com/tw/monitors/23-to-24-5-inches/rog-swift-oled-pg259qws-ace/spec/"],
  "pros": [
    "720Hz與0.02ms GTG適合能穩定輸出高幀率的競技系統",
    "台灣官方明示100–240V50/60Hz與3年含烙印保固",
    "底座可升降旋轉，VESA掛載重量與規格明確"
  ],
  "cons": [
    "FHD工作空間有限，鏡面需注意燈光反射；無內建喇叭",
    "要發揮720Hz仍需顯卡、遊戲幀率與線材／連接埠配合，OLED固定畫面使用應維持保護功能",
    "有一位原文使用者回報故障／無畫面，尚未達集中問題門檻；宜於退換期檢查"
  ],
  "bestFor": "以FPS競技為主、偏好24.5吋FHD且系統可支援高幀率輸出的玩家。",
  "recommendation": "720Hz競技進階參考：優先評估遊戲實際幀率、DP2.1 UHBR20輸出與預算；不是一般辦公或大畫面用途的優先款。",
  "releaseDate": "2026-10-28",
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
    "checkedAt": "2026-12-09",
    "note": "本輪查飛比與FindPrice exact PG259QWS Ace價格索引，以及原價屋與官方公告；只取得當期公開售價／上市建議售價，無可重現過去日期最低及原日供貨條件。不同PG/XG型號、海外版及配件不互借，現價不當史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-09",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"PG259QWS Ace\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%22PG259QWS%20Ace%22%20site%3Areddit.com"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"PG259QWS Ace\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22PG259QWS%20Ace%22%20site%3Amobile01.com"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"PG259QWS Ace\" site:ptt.cc",
        "queryUrl": "https://www.google.com/search?q=%22PG259QWS%20Ace%22%20site%3Aptt.cc"
      }
    ]
  },
  "score": 88,
  "voltage": "ASUS台灣本型規格：100–240V、50/60Hz；台灣110V/60Hz可用",
  "warranty": "ASUS 台灣本型技術規格明列 3 年保固，含面板烙印。請保留購買憑證，向 DCT 或 ASUS 台灣確認送修條件。",
  "tags": [
    "OLED",
    "720Hz",
    "FHD",
    "FPS電競",
    "台灣通路"
  ]
},
{
  "id": "monitor-asus-xg259qwpg-ace",
  "category": "monitor",
  "rank": 79,
  "budget": "premium",
  "channel": "tw",
  "brand": "ASUS",
  "model": "XG259QWPG Ace",
  "name": "ASUS ROG Strix OLED XG259QWPG Ace 24.5吋電競螢幕",
  "price": {
    "currency": "TWD",
    "amount": 25888,
    "converted": 25888,
    "basis": "retailer_current",
    "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
    "note": "2026-12-25 DCT 夢想成真 XG259QWPG Ace 24.5 吋 540 Hz 單台 NT$25,888。未扣會員券、點數或刷卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "完整螢幕含原廠底座。通路未明示到府組裝或壁掛施工，配送樓層、無電梯搬運及 VESA 支架另行確認。"
  },
  "image": "https://dlcdnwebimgs.asus.com/gain/EFEF8560-2F9F-4540-9525-1BEACE4EE04D",
  "buyUrl": "https://www.dct-gaming.com/zh-hant/products/rog-strix-xg259qwpg-ace",
  "buyLabel": "DCT 夢想成真",
  "specs": [
    "顯示：24.5吋16:9平面FHD 1920×1080 Tandem WOLED，TrueBlack Glossy鏡面；最高540Hz、0.02ms GTG",
    "影像：HDR10；HDR峰值1700nits、典型390nits、99.5% DCI-P3、10bit；峰值亮度依畫面與設定而異",
    "連接：DisplayPort 1.4 DSC×1、HDMI 2.1 FRL48Gbps×2、USB 3.2 Gen1 Type-A×2；無內建喇叭",
    "同步／保護：FreeSync Premium Pro、G-SYNC相容、ELMB-Sync、OLED Care Pro與Neo近接感測器",
    "支架：升降0–155mm、傾斜+33°至-5°、左右±45°、直立±90°；VESA100×100mm",
    "尺寸：不含底座 寬56.5 x 高34.8 x 深6.5 cm；含底座 寬56.5 x 高52.1 x 深18.8 cm",
    "重量：3.2 kg（不含底座）；5.1 kg（含底座）",
    "供電／耗電：100–240V、50/60Hz；典型開機低於25W，省電低於0.5W、關機低於0.3W",
    "配件：DisplayPort線、USB-B轉A線、電源線、VESA壁掛套件、ROG收納袋與擦拭布",
    "上市資訊：2026-10-28為ASUS官方全球供應公告日期，台灣各通路首次交貨日未確認"
  ],
  "description": "在不同桌高的環境練習射擊遊戲，這台 24.5 吋 OLED 支架可升降 15.5 公分，也能左右轉動。Full HD 畫面最高支援 540Hz。",
  "descriptionSources": ["https://rog.asus.com/tw/monitors/23-to-24-5-inches/rog-strix-oled-xg259qwpg-ace/"],
  "pros": [
    "540Hz與0.02ms GTG適合能穩定輸出高幀率的競技系統",
    "台灣官方明示100–240V50/60Hz與3年含烙印保固",
    "底座可升降旋轉，VESA掛載重量與規格明確"
  ],
  "cons": [
    "FHD工作空間有限，鏡面需注意燈光反射；無內建喇叭",
    "要發揮540Hz仍需顯卡、遊戲幀率與線材／連接埠配合，OLED固定畫面使用應維持保護功能",
    "有一位原文使用者回報壞點，尚未達集中問題門檻；宜於退換期檢查"
  ],
  "bestFor": "以FPS競技為主、偏好24.5吋FHD且系統可支援高幀率輸出的玩家。",
  "recommendation": "540Hz OLED競技參考：重視小尺寸動態表現且不需720Hz/DP2.1時，可與PG259QWS Ace及高刷新LCD一起比較。",
  "releaseDate": "2026-10-28",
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
    "checkedAt": "2026-12-09",
    "note": "本輪查飛比與FindPrice exact XG259QWPG Ace價格索引，以及原價屋與官方公告；只取得當期公開售價／上市建議售價，無可重現過去日期最低及原日供貨條件。不同PG/XG型號、海外版及配件不互借，現價不當史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-09",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"XG259QWPG Ace\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%22XG259QWPG%20Ace%22%20site%3Areddit.com"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"XG259QWPG Ace\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22XG259QWPG%20Ace%22%20site%3Amobile01.com"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"XG259QWPG Ace\" site:ptt.cc",
        "queryUrl": "https://www.google.com/search?q=%22XG259QWPG%20Ace%22%20site%3Aptt.cc"
      }
    ]
  },
  "score": 87,
  "voltage": "ASUS台灣本型規格：100–240V、50/60Hz；台灣110V/60Hz可用",
  "warranty": "ASUS 台灣本型技術規格明列 3 年保固，含面板烙印。請保留購買憑證，向 DCT 或 ASUS 台灣確認送修條件。",
  "tags": [
    "OLED",
    "540Hz",
    "FHD",
    "FPS電競",
    "台灣通路"
  ]
},
{
  "id": "monitor-asus-xg32uqds",
  "brand": "ASUS",
  "category": "monitor",
  "model": "XG32UQDS",
  "name": "ROG Strix OLED 31.5 吋 4K 180Hz QD-OLED 電競螢幕",
  "rank": 80,
  "budget": "premium",
  "score": 86,
  "specs": [
    "面板：31.5 吋 16:9 平面防眩光 QD-OLED，3840 x 2160，最高 180 Hz",
    "反應與色彩：0.03 ms GTG、10 bit、DCI-P3 99%、Delta E < 2",
    "亮度：典型 300 cd/m²，HDR 峰值 450 cd/m²，支援 HDR10",
    "同步與保護：FreeSync Premium Pro、G-SYNC 相容、OLED Care、Neo 近接感測器",
    "連接：DisplayPort 1.4 DSC 1 埠、HDMI 2.1 2 埠、耳機孔，無內建喇叭",
    "支架：升降 110 mm、俯仰 -5° 至 20°、左右各 25°，VESA 100 x 100 mm",
    "尺寸：含底座寬 71.9 x 高 59.3 x 深 18.8 cm，不含底座寬 71.8 x 高 41.4 x 深 6.7 cm",
    "重量：不含底座 4.6 kg，含底座 6.7 kg",
    "配件：DisplayPort 線、電源線、VESA 壁掛套件、保固卡"
  ],
  "description": "房間裡有燈光容易映在螢幕上，這台 31.5 吋 QD-OLED 採防眩光表面。兩組 HDMI 2.1 方便接主機，電腦遊戲最高支援 4K 180Hz。",
  "descriptionSources": [
    "https://rog.asus.com/monitors/27-to-31-5-inches/rog-strix-oled-xg32uqds/spec/?config=90LM0DY0-B01971"
  ],
  "pros": [
    "兩個 HDMI 2.1 和一個 DisplayPort，能減少換線次數",
    "支援高度與角度調整，台灣原廠保固涵蓋面板烙印"
  ],
  "cons": [
    "沒有內建喇叭，原廠連接埠清單也未列 USB-C 影像輸入",
    "長時間固定顯示工具列仍需留意 OLED 烙印，建議啟用面板保護"
  ],
  "bestFor": "桌面放得下約 72 公分寬的螢幕，想兼顧 4K 單機遊戲、主機和 PC 高更新率的玩家。",
  "recommendation": "先量桌深與觀看距離，再確認顯卡能在常玩的遊戲輸出 4K 高幀率。改用懸臂時以不含底座 4.6 kg 核對承重範圍，並確認 VESA 100 x 100 mm。",
  "voltage": "原廠列 100–240V／50–60Hz，典型開機功耗低於 50W。",
  "warranty": "華碩台灣原廠三年保固，含面板烙印，送修請備妥購買憑證與保固卡。",
  "tags": [
    "4K",
    "180Hz",
    "QD-OLED",
    "HDMI 2.1",
    "VESA 100"
  ],
  "installation": {
    "status": "not_stated",
    "note": "通路未列到府安裝。隨附 VESA 套件，懸臂與牆面施工需另行安排。"
  },
  "releaseDate": "2026",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 18893,
    "converted": 18893,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome XG32UQDS 品號公開折扣價 NT$18,893。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DSABKBA900KOTZQ/000001_1795072440.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900KOTZQ",
  "buyLabel": "PChome 24h購物",
  "historicalLow": {
    "status": "found",
    "amount": 18888,
    "currency": "TWD",
    "converted": 18888,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DSABKB-A900KOTZQ",
    "sourceTitle": "Lowcast｜PChome DSABKB-A900KOTZQ 華碩 ROG Strix XG32UQDS",
    "evidenceSnippet": "Lowcast 的 PChome 單機追蹤共 28 天。11 月 24 日與 12 月 3 日各降至 18,888 元，12 月 4 日起回到 19,888 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-17",
    "note": "只採 XG32UQDS 的公開單機報價，未扣贈品、點數、信用卡回饋或平台限用券。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-17",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"XG32UQDS\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22XG32UQDS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"XG32UQDS\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22XG32UQDS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"XG32UQDS\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22XG32UQDS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"XG32UQDS\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22XG32UQDS%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"XG32UQDS\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22XG32UQDS%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"XG32UQDS\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22XG32UQDS%22"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"XG32UQDS\"",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22XG32UQDS%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"XG32UQDS\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22XG32UQDS%22"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900KOTZQ",
    "value": 5,
    "count": 1,
    "checkedAt": "2026-12-27"
  }
},
{
  "id": "monitor-asus-pg32ucwm",
  "brand": "ASUS",
  "category": "monitor",
  "model": "PG32UCWM",
  "name": "ROG Swift OLED 31.5 吋 4K 240Hz／FHD 480Hz 雙模式電競螢幕",
  "rank": 81,
  "budget": "premium",
  "score": 87,
  "specs": [
    "面板：31.5 吋 16:9 平面 Tandem RGB WOLED，TrueBlack Glossy 鏡面",
    "雙模式：3840 x 2160 最高 240 Hz，1920 x 1080 最高 480 Hz，0.03 ms GTG",
    "色彩：10 bit、DCI-P3 99%、Delta E < 2，HDR 峰值 1,000 cd/m²，支援 Dolby Vision 與 HDR10",
    "同步與保護：FreeSync Premium Pro、G-SYNC 相容、OLED Care Pro、Neo 近接感測器",
    "連接：DisplayPort 2.1 UHBR20、HDMI 2.1 兩埠、USB-C DP Alt 模式與 90W 供電、KVM、耳機孔",
    "支架：升降 80 mm、俯仰 -5° 至 20°、左右各 15°，VESA 100 x 100 mm",
    "尺寸：含底座寬 71.45 x 高 59.43 x 深 27.6 cm，不含底座寬 71.45 x 高 43.04 x 深 6.44 cm",
    "重量：不含底座 6.0 kg，含底座 9.0 kg",
    "配件：DP80 線、超高速 HDMI 線、USB-C 線、USB 3.2 線、電源線、VESA 壁掛套件、擦拭布及保固卡"
  ],
  "description": "工作筆電和電競桌機共用鍵盤滑鼠，這台 31.5 吋鏡面 OLED 內建 KVM 和 90W USB-C 供電。遊戲可選 4K 240Hz 或 FHD 480Hz。",
  "descriptionSources": ["https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-swift-oled-pg32ucwm/"],
  "pros": [
    "4K 240 Hz 適合高解析度遊戲，競技模式可選 Full HD 480 Hz",
    "USB-C 最高供電 90W，另有兩組 HDMI 2.1 供主機使用"
  ],
  "cons": [
    "鏡面容易映出窗戶或燈具，桌面位置需避開直射光",
    "沒有內建喇叭，480 Hz 模式也須降低解析度至 Full HD"
  ],
  "bestFor": "平日以 4K 處理文件或剪輯，晚上想切換更新率玩射擊遊戲的桌機與筆電雙機使用者。",
  "recommendation": "先量桌深及觀看距離，再確認顯卡、線材與遊戲幀率能否發揮高更新率。改用懸臂請按裸機 6.0 kg 及 VESA 100 x 100 mm 檢查承重，並保留 OLED 面板保護功能。",
  "voltage": "100–240V／50–60Hz，USB-C 可供電最高 90W。",
  "warranty": "華碩台灣原廠三年保固，涵蓋面板烙印。",
  "tags": [
    "4K",
    "240Hz",
    "480Hz",
    "WOLED",
    "USB-C",
    "KVM"
  ],
  "installation": {
    "status": "not_stated",
    "note": "Yahoo 列宅配免運，未標示到府安裝。懸臂或牆面施工費請另詢。"
  },
  "releaseDate": "2026-08-10",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 33888,
    "converted": 33888,
    "basis": "retailer_current",
    "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
    "note": "2026-12-29 Yahoo 購物中心 PG32UCWM 單件 NT$33,888。未另扣個人券、點數或信用卡回饋。"
  },
  "image": "https://img.yec.tw/zp/MerchandiseImages/AF3BFD1080-SP-23883084.jpg",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12357999",
  "buyLabel": "Yahoo購物中心",
  "historicalLow": {
    "status": "found",
    "amount": 32872,
    "currency": "TWD",
    "converted": 32872,
    "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12357999",
    "sourceTitle": "Yahoo 購物中心｜ROG Swift OLED PG32UCWM 32 吋 4K 240Hz 單機",
    "evidenceSnippet": "Yahoo 自營 12357999 自 2026-12-18 20:00 至 12-21 07:59:59 滿一件自動 97 折，33,888 元折為 32,872 元。低於 Lowcast 對 momo 15613704 累計 82 天的最低紀錄 33,888 元。",
    "sourceKind": "retailer_promo",
    "confidence": "medium",
    "checkedAt": "2026-12-20",
    "note": "採同型號公開單件活動，不含登記贈品、點數、刷卡回饋與個人折價券。促銷期限以台灣時間計。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-20",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"PG32UCWM\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PG32UCWM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"PG32UCWM\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22PG32UCWM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"PG32UCWM\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22PG32UCWM%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      }
    ]
  }
},
{
  "id": "monitor-asus-pg32ucdm3",
  "brand": "ASUS",
  "category": "monitor",
  "model": "PG32UCDM3",
  "name": "ROG Swift OLED Gen3 31.5 吋 4K 240Hz QD-OLED 電競螢幕",
  "rank": 82,
  "budget": "premium",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 28393,
    "converted": 28393,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome PG32UCDM3 品號公開折扣價 NT$28,393。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DSABKBA900KQGBH/000001_1795406841.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900KQGBH",
  "buyLabel": "PChome 24h購物",
  "installation": {
    "status": "not_stated",
    "note": "通路未明示含到府安裝，另購螢幕支架、桌夾及施工費用需另確認。"
  },
  "releaseDate": "2026",
  "score": 87,
  "voltage": "100–240V／50–60Hz，適用台灣 110V／60Hz。",
  "warranty": "ROG 台灣官網標示三年保固，包含面板烙印，依原廠保固條款辦理。",
  "specs": [
    "31.5 吋平面 QD-OLED，3840 × 2160，最高 240Hz，反應時間 0.03ms（GTG）",
    "支援 DisplayHDR 500 True Black、Dolby Vision、G-SYNC 相容及 FreeSync Premium Pro",
    "DisplayPort 2.1 × 1、HDMI 2.1 × 2、USB-C 影像輸入與 90W 供電，內建 KVM",
    "含底座尺寸：寬 71.8 × 高 53.1 × 深 27.6 cm，VESA 100 × 100 mm",
    "重量：不含底座 6.0 kg，含底座 8.7 kg"
  ],
  "description": "看杜比視界電影和玩 4K 240Hz 遊戲都用同一台螢幕，這款 31.5 吋 QD-OLED 可用 DisplayPort 2.1 接桌機，另有兩組 HDMI 2.1。",
  "descriptionSources": [
    "https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-swift-oled-pg32ucdm-gen3-pg32ucdm3/spec/"
  ],
  "pros": [
    "支援 DisplayPort 2.1，隨附 DP80 連接線",
    "可調高低、俯仰與左右角度，另附 VESA 壁掛套件"
  ],
  "cons": [
    "部分海外買家反映新機到貨受損，建議保留外箱與開箱紀錄",
    "沒有內建喇叭，需搭配耳機或外接音響"
  ],
  "bestFor": "希望一台螢幕兼顧高階遊戲桌機與 USB-C 工作筆電的使用者。",
  "recommendation": "先確認桌深能容納 27.6 公分深的底座並保留觀看距離。選購支架時以不含底座的重量及 VESA 孔距核對，另確認顯示卡輸出能力和筆電供電需求。",
  "tags": [
    "4K",
    "240Hz",
    "QD-OLED",
    "USB-C 90W",
    "KVM"
  ],
  "historicalLow": {
    "status": "found",
    "amount": 28393,
    "currency": "TWD",
    "converted": 28393,
    "sourceUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900KQGBH",
    "sourceTitle": "PChome 24h｜ASUS PG32UCDM3 單件限時 95 折",
    "evidenceSnippet": "PChome 品號 DSABKB-A900KQGBH 參加 2026/12/19 至 12/21 08:00:59 的單件 95 折，網路價 29,888 元，通路列折扣價 28,393 元。低於 Lowcast 此品號 28 天紀錄的 28,888 元。",
    "sourceKind": "retailer_promo",
    "confidence": "medium",
    "checkedAt": "2026-12-21",
    "note": "採 PG32UCDM3 第三代單機的公開單件折扣，不計會員券、點數、刷卡或贈品。"
  },
  "issueResearch": {
    "status": "common_issue",
    "checkedAt": "2026-12-21",
    "summary": "7 位海外買家在 Reddit、Newegg 與 ROG 原廠社群反映 PG32UCDM3 新機到貨時已受損。",
    "issues": [
      {
        "title": "海外新機到貨時已受損",
        "detail": "有買家收到時即發現裂痕，也有人開機或切到白色背景才發現面板損傷。有換貨後正常的案例。無法據此判斷損傷發生在哪個環節，也無法推估台灣通路發生率。建議保留外箱並記錄拆箱和首次開機情況。",
        "reportCount": 7,
        "sources": [
          {
            "platform": "Reddit",
            "title": "PG32UCDM3 在 Newegg 購買，開箱即損傷",
            "url": "https://www.reddit.com/r/OLED_Gaming/comments/1ssa3yx/pg32ucdm3_newegg_damaged_out_of_box/"
          },
          {
            "platform": "Reddit",
            "title": "PG32UCDM3 到貨時畫面右下受損",
            "url": "https://www.reddit.com/r/OLED_Gaming/comments/1s9gm07/asus_pg32ucdm3_doa_terrible_qc/"
          },
          {
            "platform": "Reddit",
            "title": "PG32UCDM3 網購受損，改至實體店驗機",
            "url": "https://www.reddit.com/r/OLED_Gaming/comments/1s8ztix/asus_rog_pg32ucdm3_another_damaged_product/"
          },
          {
            "platform": "Reddit",
            "title": "PG32UCDM3 新機白底畫面發現面板損傷",
            "url": "https://www.reddit.com/r/OLED_Gaming/comments/1vjgbri/finally_got_my_pg32ucdm3_but/"
          },
          {
            "platform": "Newegg",
            "title": "Nick A. 的 PG32UCDM3 到貨裂屏評價",
            "url": "https://www.newegg.com/d/profile/reviews/emhwOFBHbXE3V1hGTzJ0aEkwRE8weW5OL2JMNEk5K0c%3D"
          },
          {
            "platform": "Newegg",
            "title": "Jonathan Y. 的 PG32UCDM3 到貨兩處裂痕評價",
            "url": "https://www.newegg.com/d/profile/reviews/WU41N1NSRmRPN0xBR3hySEg0TXRVT2IvYTJveU80OUY%3D"
          },
          {
            "platform": "ROG Forum",
            "title": "ROG 原廠社群的 PG32UCDM3 首台受損及換貨回覆",
            "url": "https://rog-forum.asus.com/t5/gaming-monitors/pg32ucdm3-led-standby-update-firmware-horror-no-driver/m-p/1147447/highlight/true"
          }
        ]
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DSABKB-A900KQGBH",
    "value": 5,
    "count": 2,
    "checkedAt": "2026-12-27"
  }
},
{
  "id": "monitor-lg-45gx950a-b",
  "brand": "LG",
  "category": "monitor",
  "model": "45GX950A-B",
  "name": "UltraGear 45 吋 5K2K OLED 雙模式曲面電競螢幕",
  "rank": 83,
  "budget": "premium",
  "score": 86,
  "releaseDate": "2025-03",
  "voltage": "外接變壓器輸入 100–240V、50/60Hz，適用台灣 110V、60Hz。",
  "warranty": "LG 台灣資訊產品 OLED 顯示器家用整機、主機板及面板保固 2 年，請保留購買憑證。烙印是否給付需向原廠確認。",
  "installation": {
    "status": "not_stated",
    "note": "通路未列到府組裝或壁掛服務。懸臂、桌板補強與安裝費另估。"
  },
  "specs": [
    "45 吋級，21:9 OLED，800R 曲面，反應時間 0.03ms（GtG）",
    "雙模式：5120 × 2160 最高 165Hz，降至 WFHD 後最高 330Hz",
    "HDMI × 2、DisplayPort × 1、USB-C × 1，USB-C 可供電 90W，內建 10W × 2 喇叭",
    "不含底座尺寸：寬 99.16 × 高 46.07 × 深 22.55 cm，VESA 100 × 100 mm",
    "重量：不含底座 9.4 kg，含底座 14 kg"
  ],
  "description": "平常剪輯超寬影片，休息時也想玩賽車，這台 45 吋 800R 曲面 OLED 在 5K2K 下支援 165Hz，降到 WFHD 後最高 330Hz。",
  "descriptionSources": ["https://www.lg.com/tw/monitors/ultragear-gaming/45gx950a-b/"],
  "pros": [
    "可依遊戲類型切換解析度與更新率，不用另備一台高刷新螢幕",
    "USB-C 支援影像和 90W 供電，接相容筆電時能減少桌面線材"
  ],
  "cons": [
    "5K2K 對顯卡負荷高，330Hz 模式會降低解析度",
    "800R 曲面佔用桌深。海外有高頻運轉聲及待機喚醒異常個案，對聲音敏感者宜先試聽"
  ],
  "bestFor": "桌面夠深、顯卡能負擔高解析度，想兼顧超寬畫面和競技遊戲的使用者。",
  "recommendation": "先量桌深並確認坐姿下能看清兩側，再查顯卡支援的解析度與更新率。改用懸臂時需核對 100 × 100 mm 孔距、9.4 公斤裸機重量，以及支架對 45 吋深曲面螢幕的承重限制。可在安靜環境試聽並測試電腦喚醒。",
  "tags": [
    "寬螢幕",
    "21:9",
    "OLED",
    "5K2K",
    "雙模式",
    "800R",
    "USB-C 90W"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 49900,
    "converted": 49900,
    "basis": "retailer_current",
    "confidence": "2026-12-23 核對 PChome 商品原頁、同型號商品編號與庫存",
    "note": "PChome 台灣新品單機公開價，未折抵點數、個人優惠券、刷卡回饋或贈品價值。通路下方的曲率與更新率欄位和標題不一致，請以 LG 完整型號規格為準。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DSABRBA900JMMYW/000001_1795145383.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DSABRB-A900JMMYW",
  "buyLabel": "PChome 24h購物",
  "historicalLow": {
    "status": "found",
    "amount": 46899,
    "currency": "TWD",
    "converted": 46899,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAD8R-A900KG58U",
    "sourceTitle": "Lowcast｜PChome DPAD8R-A900KG58U LG 45GX950A-B 45 吋 21:9 OLED",
    "evidenceSnippet": "同型號 PChome 新品 DPAD8R-A900KG58U 共 9 天價格紀錄，2026 年 12 月 11 日為 46,899 元，12 月 18 日為 46,900 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-23",
    "note": "採同型號另一筆台灣新品刊登，已核對標題與主規格。記錄天數有限，momo 也曾到 46,900 元。未扣個人券、點數或贈品。"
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
        "query": "site:mobile01.com \"45GX950A-B\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%2245GX950A-B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"45GX950A-B\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%2245GX950A-B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"45GX950A-B\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%2245GX950A-B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"45GX950A-B\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%2245GX950A-B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"45GX950A-B\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%2245GX950A-B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"45GX950A-B\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%2245GX950A-B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"45GX950A-B\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%2245GX950A-B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"45GX950A-B\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%2245GX950A-B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  },
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DSABRB-A900JMMYW",
    "value": 5,
    "count": 6,
    "checkedAt": "2026-12-27"
  }
},
  {
    "id": "monitor-asus-pa27ucdv",
    "category": "monitor",
    "brand": "ASUS",
    "model": "PA27UCDV",
    "name": "ProArt Display OLED 27 吋 4K 120Hz 專業螢幕",
    "rank": 84,
    "budget": "premium",
    "score": 87,
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 29900,
      "converted": 29900,
      "basis": "retailer_current",
      "confidence": "2026-12-26 華碩台灣 PA27UCDV 商品頁標示 TWD 29,900 及現貨，另核對官方商城料號 90LM04NE-B013D1。",
      "note": "華碩官方商城單台，未扣登錄好禮、點數或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "附快拆底座。另購懸臂、上牆施工及到府校色費用未列入。"
    },
    "image": "https://dlcdnwebimgs.asus.com/gain/87e96724-e6fc-41f4-b337-1facca1d67df/",
    "buyUrl": "https://www.asus.com/tw/displays-desktops/monitors/proart/proart-display-oled-pa27ucdv/",
    "buyLabel": "華碩台灣官方商城",
    "specs": [
      "27 吋級（可視 26.5 吋）防眩光低反射 QD-OLED，3840 × 2160，最高 120Hz",
      "10-bit、99% DCI-P3、100% sRGB，原廠校色 ΔE < 1",
      "一般亮度 250 cd/m²，HDR 峰值 1,000 cd/m²",
      "雙 Thunderbolt 4、最高 140W 供電、HDMI 2.1、DisplayPort 1.4 DSC、自動 KVM",
      "不含底座寬 60.95 × 高 35.11 × 深 4.77 cm，VESA 100 × 100 mm",
      "重量：不含底座約 4.05 kg，含底座約 6.2 kg"
    ],
    "description": "外接高功率筆電做調色，這台 27 吋級 4K QD-OLED 透過 Thunderbolt 4 最高供電 140W。原廠校色 ΔE 小於 1，涵蓋 99% DCI-P3 色域。",
    "descriptionSources": ["https://www.asus.com/tw/displays-desktops/monitors/proart/proart-display-oled-pa27ucdv/"],
    "pros": [
      "可透過 Thunderbolt 4 同時傳輸影像與供電",
      "提供出廠校色報告，高度可調 13 cm"
    ],
    "cons": [
      "明亮空間要按一般亮度評估，HDR 峰值無法代表全螢幕持續亮度",
      "長時間顯示固定工具列仍有烙印風險"
    ],
    "bestFor": "需要廣色域、常在兩台電腦間切換的剪輯師與影像工作者。",
    "recommendation": "購買前先確認主機能輸出 4K 120Hz，筆電也要核對所需充電功率。使用支架時按不含底座重量選擇承重範圍，並預留桌深與接線空間。",
    "releaseDate": "2026-11-26",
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
      "note": "飛比的華碩商城報價只有目前金額，BigGo 則改列 PA27UCDMR。無法確認 PA27UCDV 新品的歷史價格走勢。"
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
          "query": "site:mobile01.com \"PA27UCDV\" 使用 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PA27UCDV%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"PA27UCDV\" 使用 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22PA27UCDV%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"PA27UCDV\" 使用 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22PA27UCDV%22%20%E4%BD%BF%E7%94%A8%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"PA27UCDV\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22PA27UCDV%22"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"PA27UCDV\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PA27UCDV%22"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"PA27UCDV\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22PA27UCDV%22"
        }
      ]
    },
    "voltage": "AC 100–240V／50–60Hz，適用台灣市電。",
    "warranty": "華碩台灣列三年保固，含面板烙印，適用條件依原廠判定。",
    "tags": [
      "4K",
      "QD-OLED",
      "120Hz",
      "Thunderbolt 4",
      "KVM"
    ]
  },
  {
    "id": "monitor-asus-rog-strix-xg27jceg",
    "category": "monitor",
    "brand": "ASUS",
    "model": "XG27JCEG",
    "name": "ROG Strix 5K 27 吋雙模式電競螢幕（5K 80Hz／QHD 320Hz）",
    "rank": 85,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 22888,
      "converted": 22888,
      "confidence": "2026-12-30 同款兩家台灣通路公開價一致",
      "basis": "retailer_current",
      "note": "PCHOT 單台 NT$22,888，廠商配送約 2 至 3 個工作天，偏遠及離島可能加收運費。未折抵會員優惠或限量贈品。"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/6b0fb17d66e6d43e1f94faf1/original.jpg?1796190589=&owner_id=6128a61f2fc3f6003d5c1b78",
    "buyUrl": "https://www.pchot.com.tw/products/rog-strix-5k-xg27jceg",
    "buyLabel": "PCHOT 線上電競",
    "installation": {
      "status": "not_stated",
      "note": "賣場未列到府安裝，物流配送至一樓。壁掛、懸臂施工與樓層搬運費另詢。"
    },
    "specs": [
      "27 吋 16:9 平面 Fast IPS，防眩光，5120 × 2880",
      "雙模式：5K 最高 80Hz 或 QHD 最高 320Hz，均需超頻",
      "DisplayHDR 400、KVM、DP 1.4 DSC、HDMI 2.1 × 2、USB-C 影像與 15W 供電",
      "尺寸：不含底座寬 61.4 x 深 9.0 x 高 36.7 cm，含底座寬 61.4 x 深 21.9 x 高 51.0 cm",
      "重量：不含底座 4.6 kg，含底座 6.8 kg",
      "VESA 100 × 100 mm，支架可升降 110 mm",
      "原廠列 DP 線、電源線、USB B 轉 A 線、收納袋、貼紙、入門手冊與保固卡，限量支架另向賣場確認"
    ],
    "description": "白天用 27 吋 5K 看程式碼，晚上玩射擊遊戲可切到 QHD。超頻時兩種模式分別最高 80Hz 和 320Hz，USB-C 只供電 15W。",
    "descriptionSources": [
      "https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-5k-xg27jceg/spec/",
      "https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-strix-5k-xg27jceg/",
      "https://www.pchot.com.tw/products/rog-strix-5k-xg27jceg"
    ],
    "pros": [
      "5K 適合檢查細小字形和照片細節",
      "切換到 QHD 可提高遊戲更新率",
      "內建 KVM，兩台電腦可共用鍵鼠"
    ],
    "cons": [
      "跑到 320Hz 要降至 QHD 並啟用超頻",
      "USB-C 供電有限，多數筆電仍需接電源",
      "沒有內建喇叭，需另接耳機或音響"
    ],
    "bestFor": "在同一張桌上編輯文字、修圖和玩高幀率遊戲，願意切換解析度的使用者。",
    "recommendation": "若重視文字細節，又想在遊戲中追求高幀率，可以考慮這款。先確認顯示卡輸出和線材支援所需模式。桌深須留出底座與走線空間，改裝懸臂則要核對 4.6 公斤面板的承重範圍和孔距。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 22888,
      "currency": "TWD",
      "converted": 22888,
      "sourceUrl": "https://www.coolpc.com.tw/tw/shop/monitor/asus-rogstrixxg27jceg-271121/",
      "sourceTitle": "5K看得清清楚楚，原價少看兩千？華碩 ROG Strix XG27JCEG 新品優惠降價再送支架！ – 原價屋Coolpc",
      "evidenceSnippet": "原價屋 2026 年 11 月 21 日公布華碩 XG27JCEG 活動單價由 24,900 元降至 22,888 元，未要求搭機或刷指定卡。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-12-30",
      "note": "採同款公開活動價，不折算贈品。當時各店庫存未能回查，BigGo 與飛比另列的賣場價格未核實成交條件。"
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
          "query": "site:mobile01.com \"XG27JCEG\" ASUS (開箱 OR 心得 OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22XG27JCEG%22%20ASUS%20(%E9%96%8B%E7%AE%B1%20OR%20%E5%BF%83%E5%BE%97%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C)"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"XG27JCEG\" ASUS (故障 OR 災情 OR 心得)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22XG27JCEG%22%20ASUS%20(%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E5%BF%83%E5%BE%97)"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"XG27JCEG\" ASUS 螢幕 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22XG27JCEG%22%20ASUS%20%E8%9E%A2%E5%B9%95%20%E5%95%8F%E9%A1%8C"
        }
      ]
    },
    "score": 87,
    "voltage": "AC 100–240V，50/60Hz",
    "warranty": "華碩台灣 LCD 顯示器主機保固 36 個月，請保存購買憑證，另確認序號與配件保固。",
    "tags": [
      "27吋",
      "5K",
      "雙模式",
      "QHD 320Hz",
      "KVM",
      "USB-C"
    ]
  },
  {
    "id": "monitor-asus-rog-swift-pg27ucwm",
    "category": "monitor",
    "brand": "ASUS",
    "model": "PG27UCWM",
    "name": "ROG Swift OLED 26.5 吋 4K 240Hz／FHD 480Hz 雙模式電競螢幕",
    "rank": 86,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 29888,
      "converted": 29888,
      "confidence": "2026-12-31 PChome 南紡購物中心原頁及同品號庫存確認",
      "basis": "retailer_current",
      "note": "南紡購物中心單台報價，由廠商宅配，未承諾 24 小時到貨。未折抵點數、優惠券或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABW5A900KNPOR/000001_1793765182.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABW5-A900KNPOR",
    "buyLabel": "PChome 24h 購物／南紡購物中心（廠商出貨）",
    "installation": {
      "status": "not_stated",
      "note": "原頁僅列廠商宅配。螢幕支架與壁掛施工費用另詢。"
    },
    "specs": [
      "26.5 吋 16:9 鏡面 Tandem RGB OLED，3840 × 2160。",
      "雙模式：4K 240Hz 或 Full HD 480Hz，0.03ms GTG。",
      "連接：DP 2.1 UHBR20、HDMI 2.1 × 2、USB-C 影像輸入與 90W 供電、KVM，無內建揚聲器。",
      "尺寸：不含底座寬 60.6 x 深 6.3 x 高 36.9 cm，含底座寬 60.6 x 深 25.6 x 高 54.8 cm",
      "重量：不含底座 5.4 kg，含底座 8.1 kg",
      "支架可升降 11 cm，VESA 壁掛孔距 100 × 100 mm。",
      "配件：DP80、HDMI、USB 3.2、USB-C 及電源線，另附 VESA 壁掛套件、擦拭布、收納袋、貼紙、快速入門手冊與保固卡。"
    ],
    "description": "一台螢幕兼顧 4K 遊戲與競技射擊。切到 Full HD 才能跑 480Hz，USB-C 可供電 90W，鏡面螢幕要避開窗戶反光。",
    "descriptionSources": [
      "https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-swift-oled-pg27ucwm/spec/",
      "https://rog.asus.com/tw/monitors/27-to-31-5-inches/rog-swift-oled-pg27ucwm/",
      "https://press.asus.com/tw/news/press-releases/rog-swift-oled-pg27ucwm-pg32ucwm-tandem-rgb/",
      "https://24h.pchome.com.tw/prod/DSABW5-A900KNPOR"
    ],
    "pros": [
      "桌機和筆電可透過 KVM 共用鍵鼠。",
      "4K 模式最高 240Hz，適合需要畫面細節的遊戲。",
      "支架可旋轉和升降，支援直向閱讀。"
    ],
    "cons": [
      "480Hz 模式會把解析度降到 1920 × 1080。",
      "鏡面會反射室內光源，長時間顯示固定介面也要留意 OLED 殘影風險。",
      "沒有內建喇叭，需另備耳機或音箱。"
    ],
    "bestFor": "想在有限桌寬上連接遊戲主機和筆電，並願意依遊戲類型切換解析度的玩家。",
    "recommendation": "先核對顯卡與連接埠能否輸出所選更新率。桌深要容納 25.6 公分深的底座並留走線空間。使用懸臂時，確認承重範圍涵蓋 5.4 公斤面板和實際配件。",
    "releaseDate": "2026-08-10",
    "historicalLow": {
      "status": "found",
      "amount": 28992,
      "currency": "TWD",
      "converted": 28992,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12337047",
      "sourceTitle": "ROG Swift OLED PG27UCWM 電競螢幕 27吋 240Hz 4K 0.03ms 可旋轉 電腦螢幕 螢幕 | 27型螢幕 | Yahoo購物中心",
      "evidenceSnippet": "Yahoo 自營賣場 12337047 的 PG27UCWM 單件 97 折。12 月 31 日 07:36 核到原價 29,888 元、折後 28,992 元，可加入購物車，活動至 2026 年 12 月 31 日 07:59:59。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-12-31",
      "note": "台灣時間 12 月 30 日 20:00 開始的單件活動，未扣登記贈品、點數與刷卡回饋。南紡同款 50 天低價為 29,888 元。較低的商城比價結果未能回查賣場條件。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-12-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"PG27UCWM\" ASUS (故障 OR 心得 OR 烙印)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PG27UCWM%22%20ASUS%20(%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97%20OR%20%E7%83%99%E5%8D%B0)"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"PG27UCWM\" ASUS (故障 OR 災情 OR 閃爍)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22PG27UCWM%22%20ASUS%20(%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E9%96%83%E7%88%8D)"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"PG27UCWM\" ASUS 螢幕 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22PG27UCWM%22%20ASUS%20%E8%9E%A2%E5%B9%95%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"PG27UCWM\" 心得",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22PG27UCWM%22%20%E5%BF%83%E5%BE%97"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"PG27UCWM\" 斜視 殘影",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22PG27UCWM%22%20%E6%96%9C%E8%A6%96%20%E6%AE%98%E5%BD%B1"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"PG27UCWM\" USB-C",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PG27UCWM%22%20USB-C"
        }
      ]
    },
    "score": 88,
    "voltage": "AC 100–240V，50/60Hz",
    "warranty": "華碩台灣原廠保固 3 年，含面板烙印。請保留購買憑證。",
    "tags": [
      "26.5吋",
      "4K 240Hz",
      "Full HD 480Hz",
      "OLED",
      "雙模式",
      "KVM",
      "USB-C 90W"
    ]
  },
  {
    "id": "monitor-benq-pv2750u",
    "category": "monitor",
    "brand": "BenQ",
    "model": "PV2750U",
    "name": "Creative Pro 27 吋 4K 120Hz 硬體校色剪輯螢幕",
    "rank": 87,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 39888,
      "converted": 39888,
      "confidence": "2027-01-01 Yahoo 自營主商品、可購狀態與單台價格核對",
      "basis": "retailer_current",
      "note": "Yahoo 自營單台報價，快速到貨宅配，實際交期依配送地址確認。未折抵銀行回饋、登錄贈品或點數。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/1B1470B31C-SP-24081383.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12394751",
    "buyLabel": "Yahoo 購物中心（自營）",
    "installation": {
      "status": "not_stated",
      "note": "通路列宅配，未標示到府安裝。壁掛、懸臂及施工費用請另詢。"
    },
    "specs": [
      "27 吋 16:9 IPS Black 面板，3840 × 2160，120Hz，反應時間 5 ms。",
      "色域涵蓋 100% Rec.709、100% sRGB、99% P3，原生對比 3000:1，典型亮度 450 尼特，支援 DisplayHDR 600。",
      "16-bit 3D LUT 硬體校色，支援暗部檢視、安全框、局部放大、KVM 與 PIP／PBP。",
      "HDMI 2.1、DisplayPort 1.4 各一，Thunderbolt 4 輸入最高 96W、串接輸出 15W，另有僅供資料傳輸的 USB-C 上行埠。",
      "尺寸：平擺含座寬 61.38 x 深 24.198 x 高 43.483–54.983 cm，裝上遮光罩後深 35.23 cm",
      "重量：不含底座 5.8 kg，含底座 8.5 kg，含遮光罩 9.3 kg",
      "支架可升降 11.5 cm，支援直向旋轉，VESA 100 × 100 mm。",
      "配件包含水平遮光罩、Hotkey Puck G4 控制器、校色報告、快速指南與安全說明。原廠列 DP 1.4、Thunderbolt 4（1 公尺）及 USB 3.0 線，實際線材依地區而異。"
    ],
    "description": "剪輯夜景影片時，可用暗部檢視找雜訊，再用安全框確認字幕位置。螢幕的 Thunderbolt 4 埠能傳送影像，並為相容筆電提供最高 96W 電力。",
    "descriptionSources": [
      "https://www.benq.com/zh-tw/monitor/creative-pro/pv2750u/spec.html",
      "https://www.benq.com/zh-tw/monitor/creative-pro/pv2750u.html",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12394751"
    ],
    "pros": [
      "可把校色結果存在螢幕裡，適合輪流接不同工作站。",
      "局部放大方便交片前確認對焦，安全框可比對不同畫面比例。",
      "KVM 可讓兩台電腦共用鍵盤與滑鼠。"
    ],
    "cons": [
      "附的是橫向遮光罩，直向工作時需另規劃遮光。",
      "獨立 USB-C 上行埠只傳資料，接錯埠無法顯示筆電影像。",
      "原廠附件清單未列校色器，打算自行定期校色須另確認相容機型與費用。"
    ],
    "bestFor": "經常剪輯、調色與審片，想在 27 吋桌面螢幕檢查暗部和字幕裁切的影像工作者。",
    "recommendation": "先確認顯卡、輸出埠和線材可支援 4K 120Hz。含遮光罩時機身深 35.23 公分，桌深還要預留走線及觀看距離。改用懸臂請按去座面板 5.8 公斤加上實際配件重量核對支架承重。",
    "releaseDate": "2026-12-23",
    "historicalLow": {
      "status": "found",
      "amount": 39888,
      "currency": "TWD",
      "converted": 39888,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DSABNN-A900KV7C0",
      "sourceTitle": "BenQ 明基 PV2750U 4K 專業影像剪輯螢 最低價・價格走勢｜PChome比價",
      "evidenceSnippet": "Lowcast 的 BenQ PV2750U 27 吋 4K 螢幕品號 DSABNN-A900KV7C0 有 2026 年 12 月 29 日至 31 日三天紀錄，最低 NT$39,888。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2027-01-01",
      "note": "僅涵蓋上市初期可追溯的三天價格。另核對比價撿便宜的 Yahoo 及 PChome 同型號歷史資料，未折抵登錄贈品、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2027-01-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"PV2750U\" BenQ (開箱 OR 漏光 OR 故障 OR 問題)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PV2750U%22%20BenQ%20(%E9%96%8B%E7%AE%B1%20OR%20%E6%BC%8F%E5%85%89%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%95%8F%E9%A1%8C)"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"PV2750U\" BenQ (心得 OR 問題 OR 災情 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22PV2750U%22%20BenQ%20(%E5%BF%83%E5%BE%97%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E6%95%85%E9%9A%9C)"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"PV2750U\" BenQ 螢幕 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22PV2750U%22%20BenQ%20%E8%9E%A2%E5%B9%95%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"PV2750U\" BenQ flickering OR issue OR defect",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22PV2750U%22%20BenQ%20flickering%20OR%20issue%20OR%20defect"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"PV2750U\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PV2750U%22"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"PV2750U\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22PV2750U%22"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"PV2750U\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22PV2750U%22"
        }
      ]
    },
    "score": 89,
    "voltage": "內建電源，額定 100–240V，台灣規格頁未列輸入頻率。標準耗電 40W，最大 230W。",
    "warranty": "台灣合法通路的 IPS 面板與機身保固 3 年，保固內符合條件者台灣本島到府收送。備機適用範圍請先向明基確認。",
    "tags": [
      "27吋",
      "4K 120Hz",
      "影片剪輯",
      "硬體校色",
      "Thunderbolt 4",
      "KVM",
      "遮光罩"
    ]
  },
  {
    "id": "monitor-benq-rd280ug",
    "category": "monitor",
    "brand": "BenQ",
    "model": "RD280UG",
    "name": "BenQ RD280UG 28.2 吋 4K+ 120Hz 程式設計護眼螢幕",
    "rank": 88,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 19888,
      "converted": 19888,
      "confidence": "2027-01-02 PChome 主商品與同品號 API 核對單台公開價及供貨",
      "basis": "retailer_current",
      "note": "PChome 倉庫出貨，大材積宅配的到貨日依地址確認。價格未扣個人折價券、P 幣或銀行回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DSABSOA900JMY85/000001_1768275249.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSABSO-A900JMY85",
    "buyLabel": "PChome 24h購物",
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DSABSO-A900JMY85",
      "value": 4.8,
      "count": 28,
      "checkedAt": "2027-01-02"
    },
    "installation": {
      "status": "not_stated",
      "note": "賣場提供宅配，未列到府安裝。懸臂及施工費用另詢。"
    },
    "specs": [
      "28.2 吋 3:2 IPS 面板，3840 × 2560、120Hz，反應時間 5 ms。",
      "原生對比 2000:1，典型亮度 350 尼特，95% P3，支援 HDR10、DisplayHDR 400 與 FreeSync Premium。",
      "Nano Matte 霧面處理、深色／淺色／彩紙編碼模式、MoonHalo 背光、夜間守護模式。",
      "HDMI 2.1、DisplayPort 1.4、USB-C 影像輸入各一，USB-C 支援 90W 供電及 MST 串接。USB-B 上行僅傳資料。",
      "支援 KVM 多電腦切換、PIP／PBP 子母與並排畫面，內建 3W 雙喇叭。",
      "尺寸：含座寬 61.04 x 深 23.33 x 高 46.52–61.52 cm，不含底座寬 61.04 x 深 9.15 x 高 43.28 cm",
      "重量：不含底座 7.8 kg，含底座 10.1 kg",
      "支架可升降 15 cm，支援直向旋轉，VESA 100 × 100 mm。",
      "配件含快速指南、保固卡與安全說明，原廠列 HDMI 2.1、USB 3.2、USB-C 線，實際線材依地區而異。"
    ],
    "description": "寫程式或讀長文件時，3:2 畫面能多顯示幾行，120Hz 捲動更流暢。KVM 可讓兩台電腦共用鍵鼠，Mac 要另查多螢幕串接限制。",
    "descriptionSources": [
      "https://www.benq.com/zh-tw/monitor/programming/rd280ug/spec.html",
      "https://www.benq.com/zh-tw/monitor/programming/rd280ug.html"
    ],
    "pros": [
      "同樣 3840 像素寬，比 16:9 的 4K 螢幕多 400 列垂直像素，方便對照長段程式碼。",
      "可搭配深色或淺色編輯器調整顯示模式，夜間可開啟機背照明。",
      "相容筆電可用一條 USB-C 線傳送影像、資料及最高 90W 電力。"
    ],
    "cons": [
      "Mac 使用者不能直接依賴一般 USB-C 的 MST 串接來延伸雙螢幕，須核對電腦與連接方式。",
      "全幅播放 16:9 影片時，上下會留黑邊。",
      "面板去座仍有 7.8 公斤，接近部分輕型懸臂的承重上限。"
    ],
    "bestFor": "常在筆電與桌機間切換，需要長時間閱讀程式碼、技術文件或多列表格的使用者。",
    "recommendation": "想在有限桌寬增加縱向內容時可考慮這款。先確認顯卡、輸出埠與線材支援 3840 × 2560 的 120Hz 訊號。底座深 23.33 公分，桌深要另留觀看與走線空間。改用懸臂時，按去座 7.8 公斤再加上配件核對支架承重。收貨後可以藍色和橙色區塊交替測試 60Hz 與 120Hz，查看是否出現細橫紋，再測試兩台電腦休眠後切換鍵鼠。",
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 19888,
      "currency": "TWD",
      "converted": 19888,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DSABSO-A900JMY85",
      "sourceTitle": "BenQ 明基 RD280UG 4K 120Hz 最低價・價格走勢｜PChome比價",
      "evidenceSnippet": "Lowcast 追蹤 BenQ RD280UG 28 型 4K 120Hz 單台，PChome 品號 DSABSO-A900JMY85，截至 2026 年 12 月 31 日的 103 天紀錄中，12 月 2 日起由 23,888 降至最低 19,888 元。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2027-01-02",
      "note": "原價屋 2026 年 12 月同型號限量單台促銷也有 19,888 元，該活動已結束。未計入 P 幣、信用卡回饋、登錄贈品及個人折價券。"
    },
    "score": 88,
    "voltage": "內建電源，額定 100–240V，台灣規格頁未列輸入頻率。標準耗電 30W，最大 250W。",
    "warranty": "台灣合法通路的 IPS 面板與機身保固 3 年，符合保固條件者在台灣本島可到府收送。原廠備機條款列 SW、PD 系列，RD 系列需另詢。",
    "tags": [
      "28.2吋",
      "4K+ 120Hz",
      "3:2",
      "程式設計",
      "USB-C 90W",
      "KVM",
      "背光燈"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2027-01-02",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"RD280UG\" BenQ",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22RD280UG%22%20BenQ"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"RD280UG\" BenQ",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22RD280UG%22%20BenQ"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"RD280UG\" BenQ",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22RD280UG%22%20BenQ"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"RD280UG\" BenQ (problem OR defect OR flicker)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RD280UG%22%20BenQ%20(problem%20OR%20defect%20OR%20flicker)"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"RD280UG\" scanline 120Hz inversion grid pattern",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RD280UG%22%20scanline%20120Hz%20inversion%20grid%20pattern"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"RD280UG\" \"KVM\" wake sleep issue",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RD280UG%22%20%22KVM%22%20wake%20sleep%20issue"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"RD280UG\" \"scanlines\" OR \"pixel inversion\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RD280UG%22%20%22scanlines%22%20OR%20%22pixel%20inversion%22"
        }
      ]
    }
  }
]);
})();
