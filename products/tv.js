(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("tv", [
  {
    "id": "tv-lg-c5-65",
    "category": "tv",
    "rank": 1,
    "topPick": true,
    "budget": "premium",
    "channel": "tw",
    "brand": "LG",
    "model": "OLED65C5PTA",
    "name": "65 型 OLED evo C5 4K 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 65372,
      "converted": 65372,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 OLED65C5PTA 單件 NT$65,372。含基本安裝及舊機回收，贈原廠壁掛架，施工費另詢。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADYE1900JG394/000001_1762971547.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11585980",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "尺寸：不含底座 寬 144.1 x 深 4.51 x 高 82.6 cm；含底座 寬 144.1 x 深 23 x 高 88 cm",
      "重量：不含底座 16.6 kg；含底座 18.5 kg",
      "65 吋 OLED evo",
      "4K 120Hz",
      "webOS",
      "HDMI 2.1 / VRR",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "關燈看科幻片時，65 吋 OLED evo 能呈現夜空和星光的明暗對比。接上相容的遊戲主機，還能以 4K 120Hz 搭配可變更新率遊玩。",
    "descriptionSources": [
      "https://www.lg.com/tw/tv-soundbars/oled-evo/oled65c5pta/",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11585980"
    ],
    "pros": [
      "畫質與遊戲支援完整",
      "台灣通路與保固清楚"
    ],
    "cons": [
      "明亮客廳抗反光不如高階 Mini LED",
      "價格高於 QLED/Mini LED"
    ],
    "bestFor": "重視電影、遊戲與長期保固的主客廳。",
    "recommendation": "綜合推薦：LG C5 評測口碑穩，OLED 畫質、遊戲功能、台灣售後與價格落點最均衡。",
    "score": 94,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "OLED",
      "遊戲",
      "電影"
    ],
    "releaseDate": "2025",
    "historicalLow": {
      "status": "found",
      "amount": 49911,
      "currency": "TWD",
      "converted": 49911,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPADYE-A900JC4MY",
      "sourceTitle": "Lowcast 比價趨勢｜PChome LG 樂金 65型 4K OLED 120Hz C5極緻系列 智慧聯網顯示器(OLED65C5PTA)",
      "evidenceSnippet": "Lowcast 56 天記錄中，11/9～11/17 的 OLED65C5PTA（65 型 C5）最低為 NT$49,911。2026-11-12 PChome DPADYE-A900JC4MY 的公開折扣價相同，當次庫存 20 件。",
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
          "query": "site:reddit.com \"LG OLED65C5PTA\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20OLED65C5PTA%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG OLED65C5PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20OLED65C5PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG OLED65C5PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20OLED65C5PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG OLED65C5PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20OLED65C5PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG OLED65C5PTA\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20OLED65C5PTA%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "賣場報價含標準安裝及舊機回收。偏遠地區、樓層、特殊搬運或追加施工費用須另確認。贈送壁掛架，壁掛施工費另詢。"
    }
  },
  {
    "id": "tv-samsung-s90f-65",
    "category": "tv",
    "rank": 2,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "QA65S90FAEXZW",
    "name": "65 型 S90F OLED 4K 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 46900,
      "converted": 46900,
      "confidence": "2026-12-26 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-26 PChome 同QA65S90FAEXZW公開價NT$46,900，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADEW1900K4WRT/000001_1782056882.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADEW-A900IUE7F",
    "buyLabel": "PChome",
    "specs": [
      "尺寸：不含底座 寬 144.43 x 深 3.99 x 高 83.17 cm；含底座 寬 144.43 x 深 26.52 x 高 89.67 cm",
      "重量：不含底座 19.1 kg；含底座 20.4 kg",
      "65 吋 OLED",
      "4K 144Hz",
      "Tizen",
      "四組 HDMI 2.1",
      "手機投影：AirPlay / SmartThings/Tap View"
    ],
    "description": "客廳裡有遊戲主機、電腦和機上盒，四組 HDMI 2.1 可以少換幾次線。這台 65 吋 4K OLED 搭配相容電腦最高支援 144Hz。",
    "descriptionSources": ["https://www.samsung.com/tw/tvs/oled-tv/s90f-65-inch-oled-4k-smart-tv-qa65s90faexzw/", "https://24h.pchome.com.tw/prod/DPADEW-A900IUE7F"],
    "pros": [
      "OLED 價格漂亮",
      "遊戲規格強"
    ],
    "cons": [
      "無 Dolby Vision",
      "內建音響仍建議搭 Soundbar"
    ],
    "bestFor": "遊戲玩家與偏好 Samsung 生態系的人。",
    "recommendation": "若預算有限又想進 OLED，這台比多數同尺寸 OLED 更有 CP 值。",
    "score": 92,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "OLED",
      "CP 值",
      "遊戲"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 44900,
      "currency": "TWD",
      "converted": 44900,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPADEW-A900IUE7F",
      "sourceTitle": "Samsung QA65S90FAEXZW 原商品頁",
      "evidenceSnippet": "2026-12-01 PChome DPADEW-A900IUE7F 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 20；採公開價 NT$44,900。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-01",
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
          "query": "site:reddit.com \"Samsung QA65S90FAEXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20QA65S90FAEXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung QA65S90FAEXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20QA65S90FAEXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung QA65S90FAEXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20QA65S90FAEXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung QA65S90FAEXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20QA65S90FAEXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung QA65S90FAEXZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20QA65S90FAEXZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "tv-sony-bravia7-65",
    "category": "tv",
    "rank": 3,
    "budget": "premium",
    "channel": "tw",
    "brand": "Sony",
    "model": "Y-65XR70",
    "name": "BRAVIA 7 65 型 Mini LED 4K Google TV",
    "price": {
      "currency": "TWD",
      "amount": 54055,
      "converted": 54055,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 Y-65XR70 單件 NT$54,055。單件 95折，活動至 2027/01/04 06:59:59（台灣時間）。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADFNA900K7VQ8/000001_1784011502.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11208098",
    "buyLabel": "Yahoo 自營｜Y-65XR70",
    "specs": [
      "尺寸：不含底座 約 寬 144.5 x 深 5.7 x 高 83.2 cm；含底座 約 寬 144.5 x 深 34.5 x 高 85.6 cm",
      "重量：不含底座 約 27.1 kg；含底座 約 28.3 kg",
      "65 吋 Mini LED",
      "XR 處理器",
      "4K 120Hz",
      "Google TV",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "白天在客廳看球賽，晚上用 Google TV 追劇，這台 65 吋 Mini LED 兼顧兩種用途。接遊戲機也支援 4K 120Hz。",
    "descriptionSources": [
      "https://www.sony.com.tw/zh/electronics/support/televisions-projectors-monitors/y-65xr70/specifications",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11208098"
    ],
    "pros": [
      "影像處理自然",
      "Mini LED 亮度適合明亮空間"
    ],
    "cons": [
      "價格高於同尺寸國產/中階品牌",
      "遊戲規格不如 OLED 激進"
    ],
    "bestFor": "看電影、運動賽事與串流內容多的家庭。",
    "recommendation": "想避開 OLED 烙印疑慮、又要高階影像處理時可優先看這台。",
    "score": 90,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "Mini LED",
      "電影",
      "台灣通路"
    ],
    "releaseDate": "2024",
    "historicalLow": {
      "status": "found",
      "amount": 51970,
      "currency": "TWD",
      "converted": 51970,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1271767502&cgp=51970",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【SONY 索尼】Y-65XR70 65吋 Mini LED Google TV 液晶顯示器(含基本安裝)",
      "evidenceSnippet": "LBJ 比價頁顯示 Momo 店+ 的 Y-65XR70 裸機含基本安裝為 NT$51,970，歷史頁 price_data 於 2026-07-13 仍記錄同額。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-13",
      "note": "原目錄是電視加聲霸套裝時因規格不同排除；2026-07-13 改為同型號裸機後，LBJ 的裸機含基本安裝歷史已符合目錄契約。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Sony Y-65XR70\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20Y-65XR70%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony Y-65XR70\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20Y-65XR70%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony Y-65XR70\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20Y-65XR70%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Sony Y-65XR70\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Sony%20Y-65XR70%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Sony Y-65XR70\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Sony%20Y-65XR70%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "賣場規格含桌上型基本安裝，壁掛、架材及額外搬運另向廠商確認。"
    }
  },
  {
    "id": "tv-lg-c6-65",
    "category": "tv",
    "rank": 4,
    "budget": "premium",
    "channel": "tw",
    "brand": "LG",
    "model": "OLED65C6PTA",
    "name": "65 型 OLED evo C6 4K 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 61700,
      "converted": 61700,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome OLED65C6PTA 品號公開折扣價 NT$61,700。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://i6.momoshop.com.tw/1781278602/goodsimg/TP000/9148/0000/554/TP00091480000554_L.webp",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADZ5-A900K7T81",
    "buyLabel": "PChome 24h",
    "specs": [
      "尺寸：不含底座 寬 144.1 x 深 4.51 x 高 82.6 cm；含底座 寬 144.1 x 深 23 x 高 88 cm",
      "重量：不含底座 16.6 kg；含底座 18.4 kg",
      "65 吋 OLED evo",
      "4K 120Hz / VRR 最高 165Hz",
      "第三代 α11 AI 4K 處理器",
      "webOS 26",
      "手機投影：Apple AirPlay / Google Cast"
    ],
    "description": "想把電競電腦接到客廳大電視，這台 65 吋 OLED evo 原生更新率為 120Hz，開啟 VRR 最高可達 165Hz。平常也能用手機投放影片。",
    "descriptionSources": [
      "https://www.lg.com/tw/tv-soundbars/oled-evo/oled65c6pta/",
      "https://24h.pchome.com.tw/prod/DPADZ5-A900K7T81"
    ],
    "pros": [
      "OLED 黑位與 Dolby Vision 電影表現完整",
      "最高 165Hz VRR，遊戲規格比 C5 再提升"
    ],
    "cons": [
      "若顯卡或遊戲無法輸出高幀率，165Hz VRR 的效益有限",
      "內建 40W 2.2 聲道，劇院低頻仍建議外接音響"
    ],
    "bestFor": "希望購買最新一代 LG OLED，並同時重視電影、PC 高更新率遊戲與台灣售後的人。",
    "recommendation": "常用電腦玩高幀率遊戲，可先比較 C6 的 165Hz VRR 和 C5 的顯示規格。兩款通路報價會變動，請把壁掛施工和舊機回收一起算入總價。",
    "score": 93,
    "voltage": "110V / 60Hz 台灣公司貨",
    "warranty": "2 年台灣原廠保固",
    "tags": [
      "OLED",
      "165Hz",
      "Dolby Vision",
      "遊戲"
    ],
    "releaseDate": "2026-07-08",
    "historicalLow": {
      "status": "found",
      "amount": 49618,
      "currency": "TWD",
      "converted": 49618,
      "sourceUrl": "https://biggo.com.tw/s/LG%20OLED65C6PTA/",
      "sourceTitle": "BigGo 歷史價格：LG OLED65C6PTA 65 吋 OLED evo C6 智慧顯示器",
      "evidenceSnippet": "BigGo 歷史價格顯示環球 Online 同型號新品最低價為 NT$49,618，2026-06-22 至 06-26 間共記錄 6 次。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-18",
      "note": "採用 BigGo 可公開查核的價格歷史；同型號／規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。原商品頁：https://gmonline.twglobalmall.com/product/2EC0320420000799"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG OLED65C6PTA\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20OLED65C6PTA%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG OLED65C6PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20OLED65C6PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG OLED65C6PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20OLED65C6PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG OLED65C6PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20OLED65C6PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG OLED65C6PTA\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20OLED65C6PTA%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含配送與基本安裝，壁掛、特殊樓層和偏遠區域的費用請先向賣場確認。"
    }
  },
  {
    "id": "tv-sony-xr90m2-65",
    "category": "tv",
    "rank": 5,
    "budget": "premium",
    "channel": "tw",
    "brand": "Sony",
    "model": "Y-65XR90M2",
    "name": "BRAVIA 9 II 65 型 RGB LED 4K Google TV",
    "price": {
      "currency": "TWD",
      "amount": 117900,
      "converted": 117900,
      "confidence": "2026-10-31 人工核對同型號、同版本原商品頁公開報價與銷售狀態；優惠與交期見註記。",
      "note": "2026-10-31 原Yahoo exact型號已停售；改用PChome同一Y-65XR90M2新品117900元，API Qty10、原頁可加車，含桌放基本安裝及舊機回收。原Yahoo停售展示價與過期96折不採；尚無官方整型停產證據。",
      "basis": "retailer_current"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/F326F9F0C5-SP-23019953.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADFN-A900K8SK0",
    "buyLabel": "PChome（含桌放基本安裝）",
    "specs": [
      "尺寸：含底座 約 寬 144.5 x 深 34.1 x 高 90.6 cm",
      "重量：不含底座 約 26.6 kg；含底座 約 30.6 kg",
      "65 吋 4K RGB LED / 區域控光",
      "原生 120Hz",
      "RGB TRILUMINOS Max / RGB Backlight Master Drive Pro",
      "4K120 / VRR / ALLM / eARC",
      "Google TV",
      "手機投影：Apple AirPlay 2 / Google Cast"
    ],
    "description": "常看演唱會錄影，舞台燈和暗場交錯時，65 吋 BRAVIA 9 II 的 RGB 背光能分區控制明暗。也能透過 eARC 接上家庭劇院。",
    "descriptionSources": ["https://www.sony.com.tw/zh/electronics/support/televisions-projectors-monitors/y-65xr90m2/specifications", "https://24h.pchome.com.tw/prod/DPADFN-A900K8SK0"],
    "pros": [
      "RGB LED 背光兼顧高亮度與廣色域",
      "Sony 影像處理、動態與電影調校完整"
    ],
    "cons": [
      "65 吋售價超過十萬元，入手門檻高",
      "VRR 遊戲規格集中於 HDMI 3、4"
    ],
    "bestFor": "明亮大客廳、HDR 電影與希望避開 OLED 烙印疑慮的高階影音使用者。",
    "recommendation": "BRAVIA 9 II 是 2026 年最具差異化的新電視之一，RGB 背光技術足以構成獨立候選，而非僅是例行小改款。",
    "score": 92,
    "voltage": "110V / 60Hz 台灣公司貨",
    "warranty": "2 年台灣原廠保固",
    "tags": [
      "RGB LED",
      "旗艦",
      "高亮度",
      "Google TV"
    ],
    "releaseDate": "2026-06-17",
    "historicalLow": {
      "status": "found",
      "amount": 95389,
      "currency": "TWD",
      "converted": 95389,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/%E5%90%AB%E6%A8%99%E6%BA%96%E5%AE%89%E8%A3%9D-SONY%E7%B4%A2%E5%B0%BC65%E5%90%8B%E5%90%8BRGB-4K%E9%80%A3%E7%B6%B2%E6%99%BA%E6%85%A7%E9%A1%AF%E7%A4%BA%E5%99%A8Y-65XR90M2-12159450.html",
      "sourceTitle": "Yahoo購物中心：(含標準安裝)SONY索尼65吋吋RGB 4K連網智慧顯示器Y-65XR90M2 | 電視 | Yahoo購物中心",
      "evidenceSnippet": "Yahoo購物中心於 2026-10-23 顯示同型號可信新品公開價 NT$95,389，低於既有史低 NT$99,363。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-23",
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
          "query": "site:reddit.com \"Sony Y-65XR90M2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20Y-65XR90M2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony Y-65XR90M2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20Y-65XR90M2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony Y-65XR90M2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20Y-65XR90M2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Sony Y-65XR90M2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Sony%20Y-65XR90M2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Sony Y-65XR90M2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Sony%20Y-65XR90M2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "所選PChome原頁明示含桌放安裝與舊機回收、無偏遠地區費；壁掛、特殊牆面、樓層搬運及非標準施工另向通路確認。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPADFN-A900K8SK0",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "tv-samsung-s95h-65",
    "category": "tv",
    "rank": 6,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "QA65S95HAXXZW",
    "name": "65 型 S95H OLED 4K Vision AI 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 103900,
      "converted": 103900,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "PChome 24h QA65S95HAXXZW 單件 NT$103,900。含桌上型基本安裝（拆箱、定位及裝機），壁掛、偏遠運費及特殊搬運另確認。未扣點數、個人券或刷卡回饋。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPADO2A900K6OWZ/000001_1783614430.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADEW-A900K2WFS",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "尺寸：不含底座 寬 150.95 x 深 2.64 x 高 89.49 cm；含底座 寬 150.95 x 深 25.68 x 高 93.37 cm",
      "重量：不含底座 20.9 kg；含底座 21.3 kg",
      "65 吋 4K OLED / 最高 165Hz VRR",
      "抗反光真星黑面板",
      "NQ4 AI 第三代處理器 / OLED HDR Pro",
      "4.2.2 聲道 70W / Dolby Atmos",
      "手機投影：Smart View / Apple AirPlay / Google Cast"
    ],
    "description": "客廳有大片窗戶，又想用 OLED 看電影，可以留意這台 65 吋抗反光機種。內建 70W、4.2.2 聲道喇叭，支援杜比全景聲。",
    "descriptionSources": ["https://www.samsung.com/tw/tvs/oled-tv/s95h-65-inch-4k-smart-tv-qa65s95haxxzw/", "https://24h.pchome.com.tw/prod/DPADEW-A900K2WFS"],
    "pros": [
      "OLED 對比搭配抗反光面板，明亮環境適應性較佳",
      "165Hz VRR 與 70W 4.2.2 聲道規格完整"
    ],
    "cons": [
      "旗艦上市價高，CP 值不如折扣中的 S90F",
      "第三方訊源需確認 HDR10+ 與高更新率相容性"
    ],
    "bestFor": "偏好 Samsung 生態系、白天客廳觀看與高更新率 PC 遊戲的高階使用者。",
    "recommendation": "S95H 是 Samsung 2026 OLED 旗艦，抗反光、165Hz 與高功率音響都有實質升級，值得和 C6、BRAVIA 9 II 同列新機比較。",
    "score": 92,
    "voltage": "AC 100-240V / 50-60Hz",
    "warranty": "PChome 台灣賣場列 2 年保固，範圍依三星台灣保證書。",
    "tags": [
      "OLED",
      "165Hz",
      "抗反光",
      "旗艦"
    ],
    "releaseDate": "2026-06-08",
    "historicalLow": {
      "status": "found",
      "amount": 102900,
      "currency": "TWD",
      "converted": 102900,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPADO2-A900K6OWZ",
      "sourceTitle": "PChome 24h 購物：(P幣回饋) SAMSUNG 三星 65吋 QA65S95HAXXZW OLED 4K Vision AI 智慧顯示器",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-01 顯示同型號可信新品公開價 NT$102,900，低於既有史低 NT$109,900。",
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
          "query": "site:reddit.com \"Samsung QA65S95HAXXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20QA65S95HAXXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung QA65S95HAXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20QA65S95HAXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung QA65S95HAXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20QA65S95HAXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung QA65S95HAXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20QA65S95HAXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung QA65S95HAXXZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20QA65S95HAXXZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含桌上型基本安裝（拆箱、定位及裝機），壁掛、偏遠運費及特殊搬運另確認。"
    }
  },
  {
    "id": "tv-hisense-u7n-65",
    "category": "tv",
    "rank": 7,
    "budget": "mid",
    "channel": "tw",
    "brand": "Hisense",
    "model": "65U7N",
    "name": "65 型 U7 Mini LED ULED 4K Google TV",
    "price": {
      "currency": "TWD",
      "amount": 31999,
      "converted": 31999,
      "confidence": "2026-12-09 核對原商品主區公開價與供貨條件",
      "note": "2026-12-09 PChome 同65U7N公開價NT$31,999，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DPAD98A900I5166/000001_1733391621.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAD98-A900JV2CC",
    "buyLabel": "PChome",
    "specs": [
      "尺寸：不含底座 寬 144.9 x 深 7.7 x 高 83.8 cm；含底座 寬 144.9 x 深 29.5 x 高 89.9 cm",
      "重量：不含底座 19.7 kg；含底座 20.8 kg",
      "65 吋 Mini LED",
      "4K 144Hz",
      "Google TV",
      "雙杜比",
      "手機投影：AirPlay"
    ],
    "description": "想在 65 吋電視上玩賽車遊戲，這台 4K Mini LED 有原生 144Hz 更新率。朋友來家裡也能用 AirPlay 2 分享 iPhone 裡的影片。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DPAD98-A900JV2CC"],
    "pros": [
      "規格對價格很滿",
      "適合明亮客廳"
    ],
    "cons": [
      "品牌售後與調校口碑不如日韓高階",
      "音質普通"
    ],
    "bestFor": "預算三萬上下、想要大尺寸與高亮度的人。",
    "recommendation": "本類 CP 值推薦：畫面規格給得足，省下預算可補 Soundbar。",
    "score": 88,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "Mini LED",
      "CP 值",
      "144Hz"
    ],
    "releaseDate": "2024-05",
    "historicalLow": {
      "status": "found",
      "amount": 27199,
      "currency": "TWD",
      "converted": 27199,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPAD98-A900JV2CC",
      "sourceTitle": "PChome 24h 購物｜Hisense 海信 65型 4K 原生144Hz QD MiniLED AirPlay2 雙杜比連網液晶電視(65U7N)",
      "evidenceSnippet": "2026-12-08 PChome DPAD98-A900JV2CC 任選1件享85折，活動期間原頁折扣價與同貨號 API 均為 NT$27,199，庫存 7 件，可加入購物車。65 型 MiniLED。Lowcast 未收錄這次短期促銷，採賣場活動期間的主商品實價。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-16",
      "note": "只計同型號、同規格新品的公開單件價，未扣個人券、點數、刷卡回饋或贈品價值。活動已結束。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Hisense 65U7N\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Hisense%2065U7N%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Hisense 65U7N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Hisense%2065U7N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Hisense 65U7N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Hisense%2065U7N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Hisense 65U7N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Hisense%2065U7N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Hisense 65U7N\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Hisense%2065U7N%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "tv-benq-e65-760",
    "category": "tv",
    "rank": 8,
    "budget": "value",
    "channel": "tw",
    "brand": "BenQ",
    "model": "E65-760",
    "name": "65 型 4K 量子點護眼 Google TV",
    "price": {
      "currency": "TWD",
      "amount": 25900,
      "converted": 25900,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome E65-760 品號公開折扣價 NT$25,900。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPAD0O1900IEK5W/000001_1761401167.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAD0O-1900IEK5W",
    "buyLabel": "PChome",
    "specs": [
      "尺寸：不含底座 寬 144.53 x 深 9.08 x 高 83.74 cm；含底座 寬 144.53 x 深 30.09 x 高 89.47 cm",
      "重量：不含底座 15.3 kg；含底座 15.6 kg",
      "65 吋 QLED",
      "4K 顯示，DLG 遊戲倍頻模式在 1080p 支援 48–120Hz",
      "Google TV",
      "護眼模式",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "全家平常用 Google TV 看 4K 節目，孩子偶爾接遊戲機，這台 65 吋量子點電視有低藍光模式，切到 1080p 後可用 DLG 跑到 120Hz。",
    "descriptionSources": [
      "https://www.benq.com/zh-tw/tv/4k-uhd/e65-760/spec.html",
      "https://24h.pchome.com.tw/prod/DPAD0O-1900IEK5W"
    ],
    "pros": [
      "價格親民",
      "護眼與本地品牌售後加分"
    ],
    "cons": [
      "不是 Mini LED/OLED",
      "極暗或 HDR 場景層次有限"
    ],
    "bestFor": "預算有限、重視大尺寸與基本智慧功能。",
    "recommendation": "若預算要壓在 2.5 萬左右，這台是穩健的大尺寸選擇。",
    "score": 84,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "QLED",
      "大尺寸",
      "本地品牌"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 21900,
      "currency": "TWD",
      "converted": 21900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1242121677&cgp=22900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：BenQ明基65吋QLED 4K連網智慧顯示器E65-760 無安裝",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / BenQ明基65吋QLED 4K連網智慧顯示器E65-760 無安裝」最低價為 NT$21,900，最低點日期 2026-06-09。",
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
          "query": "site:reddit.com \"BenQ E65-760\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BenQ%20E65-760%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BenQ E65-760\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BenQ%20E65-760%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BenQ E65-760\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BenQ%20E65-760%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BenQ E65-760\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BenQ%20E65-760%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BenQ E65-760\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BenQ%20E65-760%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPAD0O-1900IEK5W",
      "value": 5,
      "count": 5,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "tv-extra-6-dpad06-a900hlbjo",
    "category": "tv",
    "rank": 9,
    "budget": "premium",
    "channel": "tw",
    "brand": "Sony",
    "model": "Y-65XR80",
    "name": "BRAVIA 8 65 型 XR OLED 4K HDR Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 84510,
      "converted": 84510,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Y-65XR80 單件折扣價 NT$84,510。單件直降，活動至 2027/01/04 09:00:59（台灣時間）。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DPAD06A900HLBJO/000001_1776334113.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAD06-A900HLBJO",
    "buyLabel": "PChome",
    "specs": [
      "尺寸：不含底座 約 寬 144.2 x 深 3.7 x 高 82.9 cm；含底座 約 寬 144.2 x 深 24.8 x 高 85.5 cm",
      "重量：不含底座 約 22.3 kg；含底座 約 23.2 kg",
      "65 吋 OLED",
      "4K HDR Google TV",
      "XR 影像處理",
      "高階 OLED",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "喜歡晚上看懸疑片，這台 65 吋 OLED 能讓暗處保持深黑。內建 Google TV，含底座深約 24.8 公分，方便先量好電視櫃。",
    "descriptionSources": [
      "https://www.sony.com.tw/zh/electronics/support/televisions-projectors-monitors/y-65xr80/specifications",
      "https://24h.pchome.com.tw/prod/DPAD06-A900HLBJO"
    ],
    "pros": [
      "同尺寸規格可直接比價",
      "台灣通路資訊與圖片完整"
    ],
    "cons": [
      "套組贈品與活動價波動大",
      "內建音響仍建議另搭 Soundbar"
    ],
    "bestFor": "想把綜合推薦之外的同尺寸或同級顯示器一起列入比價的人。",
    "recommendation": "同類推薦：可用來橫向比較面板技術、刷新率、系統與套組價格。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "OLED",
      "電影",
      "旗艦"
    ],
    "releaseDate": "2024",
    "historicalLow": {
      "status": "found",
      "amount": 80500,
      "currency": "TWD",
      "converted": 80500,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1260955857&cgp=83710",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【SONY 索尼】Y-65XR80 65吋 BRAVIA 8 4K HDR OLED 智慧液晶顯示器 (含基本安裝)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【SONY 索尼】Y-65XR80 65吋 BRAVIA 8 4K HDR OLED 智慧液晶顯示器 (含基本安裝)」最低價為 NT$80,500，最低點日期 2026-01-30。",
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
          "query": "site:reddit.com \"Sony Y-65XR80\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20Y-65XR80%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony Y-65XR80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20Y-65XR80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony Y-65XR80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20Y-65XR80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Sony Y-65XR80\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Sony%20Y-65XR80%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Sony Y-65XR80\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Sony%20Y-65XR80%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "tv-extra-8-dpad09-a900j9faz",
    "category": "tv",
    "rank": 11,
    "budget": "premium",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "TV-65Z90BGT",
    "name": "65 型 OLED 智慧聯網顯示器",
    "price": {
      "currency": "TWD",
      "amount": 71800,
      "converted": 71800,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "玉明電器屋 TV-65Z90BGT 公司貨單台 NT$71,800，跨區運費、樓層及壁掛費另計。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DPAD09A900J9FAZ/000001_1761888394.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/TV-65Z90BGT/",
    "buyLabel": "玉明電器屋",
    "specs": [
      "尺寸：不含底座 寬 144.4 x 深 5.8 x 高 89.2 cm；含底座 寬 144.4 x 深 34.8 x 高 91.5 cm",
      "重量：不含底座 25.5 kg；含底座 30.5 kg",
      "65 吋 OLED",
      "智慧聯網",
      "4K",
      "日本品牌調校",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "習慣用 Fire TV 找片，又想接電腦玩遊戲，這台 65 吋 4K OLED 提供遊戲模式與 HDMI 2.1，搭配相容設備最高支援 144Hz。",
    "descriptionSources": ["https://www.panasonic.com/tw/consumer/digital-av/tv/4k-oled-monitor/tv-65z90bgt.html"],
    "pros": [
      "同尺寸規格可直接比價",
      "台灣通路資訊與圖片完整"
    ],
    "cons": [
      "套組贈品與活動價波動大",
      "內建音響仍建議另搭 Soundbar"
    ],
    "bestFor": "想把綜合推薦之外的同尺寸或同級顯示器一起列入比價的人。",
    "recommendation": "同類推薦：可用來橫向比較面板技術、刷新率、系統與套組價格。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "玉明電器屋標示原廠公司貨，全機保固 3 年。",
    "tags": [
      "OLED",
      "電影",
      "均衡"
    ],
    "releaseDate": "2025-06",
    "historicalLow": {
      "status": "found",
      "amount": 65032,
      "currency": "TWD",
      "converted": 65032,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1274320953&cgp=71010",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Panasonic 國際牌】65型OLED 4K連網智慧顯示器不含視訊盒(TV-65Z90BGT)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Panasonic 國際牌】65型OLED 4K連網智慧顯示器不含視訊盒(TV-65Z90BGT)」最低價為 NT$65,032，最低點日期 2026-05-24。",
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
          "query": "site:reddit.com \"Panasonic TV-65Z90BGT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20TV-65Z90BGT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic TV-65Z90BGT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20TV-65Z90BGT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic TV-65Z90BGT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20TV-65Z90BGT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic TV-65Z90BGT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20TV-65Z90BGT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic TV-65Z90BGT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20TV-65Z90BGT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "店家或原廠安排配送安裝，未明列基本安裝是否含在售價內。65 吋壁掛另收 NT$3,000，大理石另加 NT$1,000，跨區及樓層費另計。"
    }
  },
  {
    "id": "tv-extra-9-dpadik-a900hjgf2",
    "category": "tv",
    "rank": 12,
    "budget": "premium",
    "channel": "tw",
    "brand": "Philips",
    "model": "65OLED809",
    "name": "65 型 4K 144Hz VRR OLED Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 52690,
      "converted": 52690,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "HOTAI 購公開價 NT$52,690，不含安裝及原廠贈品。無電梯 2 樓起每層另收 NT$100–200。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADIKA900HJGF2/000001_1782900149.jpg",
    "buyUrl": "https://www.hotaigo.com.tw/productdetail/hotai142507-65oled809.html",
    "buyLabel": "HOTAI 購（小蔡電器）",
    "specs": [
      "尺寸：不含底座 寬 144.4 x 深 6.8 x 高 83 cm；含底座 寬 144.4 x 深 28 x 高 89.6 cm",
      "重量：不含底座 23 kg；含底座 28 kg",
      "65 吋 OLED",
      "4K 144Hz",
      "VRR",
      "Google TV",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "在白牆前看演唱會或動畫，這台 65 吋 OLED 背面的 Ambilight 燈光會跟著畫面變色，把舞台或場景的色彩延伸到牆上。",
    "descriptionSources": ["https://www.philips.com.tw/c-p/65OLED809_96/oled-4k-ambilight-display"],
    "pros": [
      "同尺寸規格可直接比價",
      "台灣通路資訊與圖片完整"
    ],
    "cons": [
      "套組贈品與活動價波動大",
      "內建音響仍建議另搭 Soundbar"
    ],
    "bestFor": "想把綜合推薦之外的同尺寸或同級顯示器一起列入比價的人。",
    "recommendation": "同類推薦：可用來橫向比較面板技術、刷新率、系統與套組價格。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "小蔡電器標示公司正貨並附原廠保固證明。請保留發票，各零件期限依飛利浦台灣保固條款。",
    "tags": [
      "OLED",
      "遊戲",
      "Google TV"
    ],
    "releaseDate": "2024-05",
    "historicalLow": {
      "status": "found",
      "amount": 52690,
      "currency": "TWD",
      "converted": 52690,
      "sourceUrl": "https://www.hotaigo.com.tw/productdetail/hotai142507-65oled809.html",
      "sourceTitle": "Philips 65OLED809 原商品頁",
      "evidenceSnippet": "2026-12-19 原商品主標題：飛利浦【65OLED809】65吋OLED連網智慧顯示器(無安裝)；HOTAI 購列商品編號 65OLED809，65 吋 OLED 公司正貨附原廠保固證明，小蔡電器出貨，公開售價 NT$52,690。庫存顯示少於 10 件，可立即購買。不含安裝，未扣點數或回饋。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"Philips 65OLED809\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%2065OLED809%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips 65OLED809\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%2065OLED809%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips 65OLED809\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%2065OLED809%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips 65OLED809\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%2065OLED809%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips 65OLED809\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%2065OLED809%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "本款售價不含安裝。無電梯 2 樓起每層另收 NT$100–200，特殊搬運由現場另行報價。"
    }
  },
  {
    "id": "tv-extra-10-dmbm10-a900ixjzg",
    "category": "tv",
    "rank": 13,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "QA65S95FAXXZW",
    "name": "65 型 OLED 4K Vision AI 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 94737,
      "converted": 94737,
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "東森購物品號 907743636 單台優惠 NT$94,737，含標準安裝及舊機回收。約 3 至 7 個工作日內聯絡配送，未扣另領折價券、分享贈金或登記回饋。",
      "basis": "retailer_current"
    },
    "image": "https://media.etmall.com.tw/nximg/007743/7743636/7743636_xxl.jpg?t=22212721970",
    "buyUrl": "https://www.etmall.com.tw/i/7743636",
    "buyLabel": "東森購物（含標準安裝）",
    "specs": [
      "尺寸：不含底座 寬 144.35 x 深 1.1 x 高 82.94 cm；含底座 寬 144.35 x 深 26.79 x 高 89.44 cm",
      "重量：不含底座 18.9 kg；含底座 29 kg",
      "65 吋 OLED",
      "Vision AI",
      "4K",
      "高階 S95F 系列",
      "手機投影：AirPlay / SmartThings/Tap View"
    ],
    "description": "想把大螢幕掛在走道旁，這台 65 吋 4K OLED 不含底座厚約 1.1 公分。規劃電視牆時，記得另留掛架和線材轉彎的空間。",
    "descriptionSources": [
      "https://www.samsung.com/tw/tvs/oled-tv/s95f-65-inch-oled-4k-smart-tv-qa65s95faxxzw/",
      "https://www.etmall.com.tw/i/7743636"
    ],
    "pros": [
      "同尺寸規格可直接比價",
      "台灣通路資訊與圖片完整"
    ],
    "cons": [
      "套組贈品與活動價波動大",
      "內建音響仍建議另搭 Soundbar"
    ],
    "bestFor": "想把綜合推薦之外的同尺寸或同級顯示器一起列入比價的人。",
    "recommendation": "同類推薦：可用來橫向比較面板技術、刷新率、系統與套組價格。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "台灣三星公告電視及智慧顯示器主機保固 24 個月，盒裝遙控器 12 個月。限台灣三星進口或銷售的產品，請保留購買憑證。",
    "tags": [
      "OLED",
      "高亮度",
      "旗艦"
    ],
    "releaseDate": "2025-04-09",
    "historicalLow": {
      "status": "found",
      "amount": 79360,
      "currency": "TWD",
      "converted": 79360,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1272035063&cgp=94900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【Samsung 三星】QA65S95FAXXZW 65 吋 OLED 4K AI 智慧顯示器 (含基本桌上安裝)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【Samsung 三星】QA65S95FAXXZW 65 吋 OLED 4K AI 智慧顯示器 (含基本桌上安裝)」最低價為 NT$79,360，最低點日期 2026-03-24。",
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
          "query": "site:reddit.com \"Samsung QA65S95FAXXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20QA65S95FAXXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung QA65S95FAXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20QA65S95FAXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung QA65S95FAXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20QA65S95FAXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung QA65S95FAXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20QA65S95FAXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung QA65S95FAXXZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20QA65S95FAXXZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "東森購物含隨附零件可完成的標準安裝及舊機回收。超出範圍的材料及特殊搬運另計，無電梯 2 樓起每層加收 NT$100–200。偏遠地區及外島先確認能否配送及跨區費。"
    }
  },
  {
    "id": "tv-extra-11-dpadzm-a900k3904",
    "category": "tv",
    "rank": 14,
    "budget": "mid",
    "channel": "tw",
    "brand": "TCL",
    "model": "65C8L",
    "name": "65 型 4K SQD-Mini LED Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 54141,
      "converted": 54141,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 65C8L 單件 NT$54,141。單件 95折，活動至 2027/01/04 07:59:59（台灣時間）。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADO2A900K2L4V/000001_1784823240.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12177125",
    "buyLabel": "Yahoo 自營｜65C8L",
    "specs": [
      "尺寸：不含底座 寬 143.4 x 深 5 x 高 82.4 cm；含底座 寬 143.4 x 深 36.8 x 高 86 cm",
      "重量：不含底座 21.1 kg；含底座 23.1 kg",
      "65 吋 Mini LED",
      "4K",
      "Google TV",
      "量子點背光",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "一家人輪流選片時，可以用語音在 Google TV 找節目。這台 65 吋 SQD-Mini LED 支援 Dolby Vision IQ，也有 144Hz 更新率。",
    "descriptionSources": [
      "https://www.tcl-shop.com.tw/item/214/65%E5%90%8B%20C8L%20%E9%A0%82%E7%B4%9A%20SQD-Mini%20LED%20%E9%87%8F%E5%AD%90%E6%99%BA%E8%83%BD%E9%80%A3%E7%B6%B2%E6%B6%B2%E6%99%B6%E9%A1%AF%E7%A4%BA%E5%99%A8/?W=Shop"
    ],
    "pros": [
      "同尺寸規格可直接比價",
      "台灣通路資訊與圖片完整"
    ],
    "cons": [
      "套組贈品與活動價波動大",
      "內建音響仍建議另搭 Soundbar"
    ],
    "bestFor": "想把綜合推薦之外的同尺寸或同級顯示器一起列入比價的人。",
    "recommendation": "同類推薦：可用來橫向比較面板技術、刷新率、系統與套組價格。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營此賣場列 3 年保固，範圍依原廠條款，請保留購買證明。",
    "tags": [
      "Mini LED",
      "Google TV",
      "客廳"
    ],
    "releaseDate": "2026-05-13",
    "historicalLow": {
      "status": "found",
      "amount": 51291,
      "currency": "TWD",
      "converted": 51291,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPADO2-A900K2L4V",
      "sourceTitle": "TCL 65C8L 原商品頁",
      "evidenceSnippet": "2026-12-04 原商品主標題：65吋 C8L 頂級 SQD-Mini LED 量子智能連網液晶顯示器 65C8L；PChome DPADO2-A900K2L4V 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 1；採公開價 NT$51,291。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"TCL 65C8L\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TCL%2065C8L%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TCL 65C8L\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TCL%2065C8L%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TCL 65C8L\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TCL%2065C8L%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TCL 65C8L\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TCL%2065C8L%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TCL 65C8L\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TCL%2065C8L%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含桌上型基本安裝，壁掛及額外施工依現場評估另計。"
    }
  },
  {
    "id": "tv-extra-12-dpadzm-a900k2rgj",
    "category": "tv",
    "rank": 15,
    "budget": "value",
    "channel": "tw",
    "brand": "TCL",
    "model": "65A400M",
    "name": "65 型 4K QD-Mini LED Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 29441,
      "converted": 29441,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 65A400M 單件 NT$29,441。單件 95折，活動至 2027/01/04 07:59:59（台灣時間）。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADO2A900K39X4/000001_1781238906.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12175233",
    "buyLabel": "Yahoo 自營｜65A400M",
    "specs": [
      "尺寸：不含底座 寬 144.6 x 深 3.99 x 高 83.3 cm；含底座 寬 144.6 x 深 29.5 x 高 88.3 cm",
      "重量：不含底座 17.7 kg；含底座 18.1 kg",
      "65 吋 QD-Mini LED",
      "4K",
      "Google TV",
      "中階價格帶",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "希望壁掛電視從側面看起來也俐落，這台 65 吋 QD-Mini LED 採平背設計，機身厚約 4 公分，搭配 180 區控光呈現電影明暗層次。",
    "descriptionSources": [
      "https://www.tcl-shop.com.tw/item/236/65%E5%90%8BA400M%E9%AB%98%E9%9A%8EQD-Mini%20LED%E9%87%8F%E5%AD%90%E6%99%BA%E8%83%BD%E9%80%A3%E7%B6%B2%E6%B6%B2%E6%99%B6%E9%A1%AF%E7%A4%BA%E5%99%A8/"
    ],
    "pros": [
      "同尺寸規格可直接比價",
      "台灣通路資訊與圖片完整"
    ],
    "cons": [
      "套組贈品與活動價波動大",
      "內建音響仍建議另搭 Soundbar"
    ],
    "bestFor": "想把綜合推薦之外的同尺寸或同級顯示器一起列入比價的人。",
    "recommendation": "同類推薦：可用來橫向比較面板技術、刷新率、系統與套組價格。",
    "score": 81,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營此賣場列 3 年保固，範圍依原廠條款，請保留購買證明。",
    "tags": [
      "Mini LED",
      "CP 值",
      "串流"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 28600,
      "currency": "TWD",
      "converted": 28600,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1282835720&cgp=28600",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【TCL】65A400M 65吋miniLED 4K超薄連網智慧顯示器 (含基本安裝)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【TCL】65A400M 65吋miniLED 4K超薄連網智慧顯示器 (含基本安裝)」最低價為 NT$28,600，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"TCL 65A400M\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TCL%2065A400M%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TCL 65A400M\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TCL%2065A400M%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TCL 65A400M\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TCL%2065A400M%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TCL 65A400M\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TCL%2065A400M%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TCL 65A400M\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TCL%2065A400M%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含桌上型基本安裝，壁掛及額外施工依現場評估另計。"
    }
  },
  {
    "id": "tv-extra-13-dpadbu-1900jc97w",
    "category": "tv",
    "rank": 16,
    "budget": "value",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "S Pro Mini 65 2026",
    "name": "65 型 4K Mini LED 144Hz Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 26999,
      "converted": 26999,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 PChome 同S Pro Mini 65 2026公開價NT$26,999，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADBU1900JC97W/000001_1761379704.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADBU-A900JMIS1",
    "buyLabel": "PChome",
    "specs": [
      "尺寸：不含底座 寬 144.4 x 深 7.2 x 高 83.1 cm；含底座 寬 144.4 x 深 33 x 高 90.2 cm",
      "重量：不含底座 約 18 kg；含底座 約 18.3 kg",
      "65 吋 Mini LED",
      "4K 144Hz",
      "Google TV",
      "智慧聯網",
      "手機投影：AirPlay / Chromecast / Miracast"
    ],
    "description": "家人分別用 iPhone 和 Android 手機，這台 65 吋 4K Mini LED 支援 AirPlay、Chromecast 和 Miracast，分享旅遊影片不用輪流接線。",
    "descriptionSources": ["https://www.mi.com/tw/product/xiaomi-smart-display-s-pro-mini-led-65-2026/specs/", "https://24h.pchome.com.tw/prod/DPADBU-A900JMIS1"],
    "pros": [
      "同尺寸規格可直接比價",
      "台灣通路資訊與圖片完整"
    ],
    "cons": [
      "套組贈品與活動價波動大",
      "內建音響仍建議另搭 Soundbar"
    ],
    "bestFor": "想把綜合推薦之外的同尺寸或同級顯示器一起列入比價的人。",
    "recommendation": "同類推薦：可用來橫向比較面板技術、刷新率、系統與套組價格。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Mini LED",
      "遊戲",
      "CP 值"
    ],
    "releaseDate": "2025-09-26",
    "historicalLow": {
      "status": "found",
      "amount": 20999,
      "currency": "TWD",
      "converted": 20999,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1262452291&cgp=25999",
      "sourceTitle": "LBJ 比價撿便宜歷史價格：Xiaomi 小米 S Pro Mini LED 2026 65 型智慧顯示器",
      "evidenceSnippet": "LBJ price_data contains 2026-03-03 at NT$20,999 for the exact-match Yahoo購物中心 product.",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "已由 worker 查核 BigGo、FindPrice、LBJ、Yahoo 與 PChome；採 LBJ Yahoo購物中心 exact-match 商品歷史低點 2026-03-03 NT$20,999。排除會員券、信用卡回饋、點數、二手、福利品、展示機、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Xiaomi S Pro Mini 65 2026\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Xiaomi%20S%20Pro%20Mini%2065%202026%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Xiaomi S Pro Mini 65 2026\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Xiaomi%20S%20Pro%20Mini%2065%202026%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Xiaomi S Pro Mini 65 2026\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Xiaomi%20S%20Pro%20Mini%2065%202026%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Xiaomi S Pro Mini 65 2026\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Xiaomi%20S%20Pro%20Mini%2065%202026%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Xiaomi S Pro Mini 65 2026\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Xiaomi%20S%20Pro%20Mini%2065%202026%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPADBU-A900JMIS1",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "tv-extra-14-dpadew-1900jpy1s",
    "category": "tv",
    "rank": 17,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "QA65QN900FXXZW",
    "name": "65 型 8K Neo QLED 165Hz Mini LED AI 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 89910,
      "converted": 89910,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "note": "PChome 新商品編號 DPADEW-A900IUOHY 原頁明示「65型 8K Neo QLED 165Hz Mini LED AI智慧顯示器 含超薄壁掛架 65QN900F (QA65QN900FXXZW)」，網路價 89910元，可加入購物車，API 庫存 1。附超薄壁掛架，原頁標示含桌上型基本安裝；壁掛施工費需另確認。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADEW1900JPY1S/000001_1770558909.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADEW-A900IUOHY",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "尺寸：不含底座 寬 145.53 x 深 3.78 x 高 83.03 cm；含底座 寬 145.53 x 深 25.68 x 高 86.74 cm",
      "重量：不含底座 25.5 kg；含底座 25.9 kg",
      "65 吋 8K Neo QLED",
      "Mini LED",
      "165Hz",
      "AI 智慧顯示器",
      "手機投影：AirPlay / SmartThings/Tap View"
    ],
    "description": "常用大螢幕欣賞高解析風景照片，這台 65 吋 8K Neo QLED 採 Mini LED 背光。想看出細節差異，適合搭配高解析原圖或原生 8K 片源。",
    "descriptionSources": ["https://www.samsung.com/tw/tvs/qled-tv/qn900f-65-inch-neo-qled-8k-mini-led-smart-tv-qa65qn900fxxzw/", "https://24h.pchome.com.tw/prod/DPADEW-A900IUOHY"],
    "pros": [
      "同尺寸規格可直接比價",
      "台灣通路資訊與圖片完整"
    ],
    "cons": [
      "套組贈品與活動價波動大",
      "內建音響仍建議另搭 Soundbar"
    ],
    "bestFor": "想把綜合推薦之外的同尺寸或同級顯示器一起列入比價的人。",
    "recommendation": "同類推薦：可用來橫向比較面板技術、刷新率、系統與套組價格。",
    "score": 79,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "8K",
      "Mini LED",
      "旗艦"
    ],
    "releaseDate": "2025-03-26",
    "historicalLow": {
      "status": "found",
      "amount": 59800,
      "currency": "TWD",
      "converted": 59800,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1260955760&cgp=89910",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【Samsung 三星】原廠控價 私訊我更便宜 QA65QN900FXXZW 65型Neo QLED 8K AI智慧顯示器(含基本安裝)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【Samsung 三星】原廠控價 私訊我更便宜 QA65QN900FXXZW 65型Neo QLED 8K AI智慧顯示器(含基本安裝)」最低價為 NT$59,800，最低點日期 2026-03-24。",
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
          "query": "site:reddit.com \"Samsung QA65QN900FXXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20QA65QN900FXXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung QA65QN900FXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20QA65QN900FXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung QA65QN900FXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20QA65QN900FXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung QA65QN900FXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20QA65QN900FXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung QA65QN900FXXZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20QA65QN900FXXZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "附超薄壁掛架，原頁標示含桌上型基本安裝；壁掛施工費需另確認。"
    }
  },
  {
    "id": "tv-extra-15-dpad0o-1900jl0z8",
    "category": "tv",
    "rank": 18,
    "budget": "value",
    "channel": "tw",
    "brand": "BenQ",
    "model": "J65-770",
    "name": "65 型 4K 144Hz Mini LED 量子點遊戲 Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 30900,
      "converted": 30900,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "PChome J65-770 單台折扣價 NT$30,900，含原廠壁掛架。未扣 P 幣、登錄贈品、個人券及刷卡回饋。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAD0OA900JHD9T/000001_1764060616.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAD0O-A900JHD9T",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "尺寸：不含底座 寬 144.53 x 深 6.62 x 高 84.3 cm；含底座 寬 144.53 x 深 29.92 x 高 89.84 cm",
      "重量：不含底座 19.45 kg；含底座 19.75 kg",
      "65 吋 Mini LED",
      "HDMI 1、2 支援 4K 144Hz，HDMI 3、4 最高 4K 60Hz",
      "Google TV",
      "內建 22W 重低音喇叭",
      "手機投影：內建 Chromecast，支援螢幕鏡射"
    ],
    "description": "玩賽車遊戲想聽見引擎的低鳴，又不想在地上多擺音箱，這台 65 吋 Mini LED 已內建重低音，接相容電腦最高支援 4K 144Hz。",
    "descriptionSources": [
      "https://www.benq.com/zh-tw/tv/miniled/j65-770/spec.html",
      "https://24h.pchome.com.tw/prod/DPAD0O-A900JHD9T"
    ],
    "pros": [
      "同尺寸規格可直接比價",
      "台灣通路資訊與圖片完整"
    ],
    "cons": [
      "套組贈品與活動價波動大",
      "內建音響仍建議另搭 Soundbar"
    ],
    "bestFor": "想把綜合推薦之外的同尺寸或同級顯示器一起列入比價的人。",
    "recommendation": "同類推薦：可用來橫向比較面板技術、刷新率、系統與套組價格。",
    "score": 78,
    "voltage": "110V 台灣通路",
    "warranty": "PChome 商品規格列保固 3 年，範圍依原廠條款。",
    "tags": [
      "Mini LED",
      "遊戲",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 27744,
      "currency": "TWD",
      "converted": 27744,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1265781651&cgp=29900",
      "sourceTitle": "LBJ 比價撿便宜｜Yahoo 購物中心 BenQ J65-770",
      "evidenceSnippet": "Yahoo 購物中心商品 11901285（BenQ J65-770）對應 LBJ 追蹤編號 1265781651，2026-11-12 的公開價為期間最低 NT$27,744。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限 65 吋 J65-770 單機，當時該刊登不含安裝，與現在含桌上安裝的組合有差異。未扣個人折價券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"BenQ J65-770\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BenQ%20J65-770%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BenQ J65-770\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BenQ%20J65-770%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BenQ J65-770\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BenQ%20J65-770%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BenQ J65-770\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BenQ%20J65-770%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BenQ J65-770\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BenQ%20J65-770%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "賣場附原廠壁掛架，六都指定區域提供快速安裝。桌上安裝、壁掛施工、特殊牆面及樓層費用請先確認。"
    }
  },
  {
    "id": "tv-extra-16-dpadb2a900jgkqb",
    "category": "tv",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "brand": "AOC",
    "model": "65U8040",
    "name": "65型 4K QLED Google TV 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 13999,
      "converted": 13999,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DPADB2A900JGKQB/000001_1764820202.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADB2-A900JGKQB",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "尺寸：查不到",
      "重量：查不到",
      "65 吋",
      "4K",
      "QLED",
      "Google TV",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "想在客廳直接開串流平台看電影，這台 65 吋 4K 量子點電視內建 Google TV，適合家人各自安裝常看的影音 App，省下外接播放器的空間。",
    "descriptionSources": ["https://mmd-aoc2.oss-cn-hongkong.aliyuncs.com/Products/TV/50U8040/U8040_manual.pdf#page=1", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=p0713264741891"],
    "pros": [
      "價格很有競爭力",
      "QLED 與 Google TV 規格完整"
    ],
    "cons": [
      "品牌高階畫質口碑不如日韓旗艦",
      "安裝另計需確認"
    ],
    "bestFor": "以 65 吋客廳主力電視為主，想看 QLED、Google TV 與品牌售後的人。",
    "recommendation": "補充推薦：65型 4K QLED Google TV 智慧顯示器 的優勢在價格很有競爭力，但仍建議把品牌高階畫質口碑不如日韓旗艦納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "65吋",
      "QLED",
      "CP 值"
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
      "checkedAt": "2026-07-11",
      "note": "未找到 65U8040 可公開驗證的可信新品史低；原 NT$13,511 候選明確標示特價 B 品，依資料契約排除。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"AOC 65U8040\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AOC%2065U8040%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AOC 65U8040\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AOC%2065U8040%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AOC 65U8040\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AOC%2065U8040%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AOC 65U8040\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AOC%2065U8040%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"AOC 65U8040\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22AOC%2065U8040%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "tv-extra-17-dpado5a900ie3y5",
    "category": "tv",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "Toshiba",
    "model": "65M450NT",
    "name": "REGZA 65型 4K QLED Google TV",
    "price": {
      "currency": "TWD",
      "amount": 17999,
      "converted": 17999,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "Yahoo 購物中心自營 65M450NT 單件 NT$17,999。不含安裝。未扣個人券、點數及信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADBHA900HWJZ7/000001_1780076528.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E5%90%AB%E6%A8%99%E6%BA%96%E5%AE%89%E8%A3%9D-TOSHIBA%E6%9D%B1%E8%8A%9D65%E5%90%8B4K-QLED%E9%80%A3%E7%B6%B2%E6%99%BA%E6%85%A7%E9%A1%AF%E7%A4%BA%E5%99%A865M450NT-11586028.html",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "尺寸：不含底座 寬 145.3 x 深 7.6 x 高 83.8 cm；含底座 寬 145.3 x 深 31.8 x 高 89.3 cm",
      "重量：不含底座 15.7 kg；含底座 15.9 kg",
      "65 吋",
      "4K",
      "QLED",
      "Google TV",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "想把客廳舊電視換成 65 吋 4K 量子點機種，這款 REGZA 可用 Google TV 追劇。含底座深 31.8 公分，沿用舊櫃前可以先量檯面。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DPADO5-A900IE3Y5", "https://tw.buy.yahoo.com/gdsale/%E5%90%AB%E6%A8%99%E6%BA%96%E5%AE%89%E8%A3%9D-TOSHIBA%E6%9D%B1%E8%8A%9D65%E5%90%8B4K-QLED%E9%80%A3%E7%B6%B2%E6%99%BA%E6%85%A7%E9%A1%AF%E7%A4%BA%E5%99%A865M450NT-11586028.html"],
    "pros": [
      "REGZA 品牌調校有口碑",
      "支援壁掛，安裝服務需另洽"
    ],
    "cons": [
      "非 Mini LED/OLED",
      "同型號不同方案需比價"
    ],
    "bestFor": "以 65 吋客廳主力電視為主，想看 QLED、Google TV 與品牌售後的人。",
    "recommendation": "補充推薦：REGZA 65型 4K QLED Google TV 的優勢在REGZA 品牌調校有口碑，但仍建議把非 Mini LED/OLED納入取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "65吋",
      "QLED",
      "REGZA"
    ],
    "releaseDate": "2024",
    "historicalLow": {
      "status": "found",
      "amount": 16199,
      "currency": "TWD",
      "converted": 16199,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPADZM-A900KNWEJ",
      "sourceTitle": "Toshiba 65M450NT 原商品頁",
      "evidenceSnippet": "2026-12-05 原商品主標題：65吋4K QLED連網智慧顯示器【65M450NT】；PChome DPADZM-A900KNWEJ 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 2；採公開價 NT$16,199。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"Toshiba 65M450NT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Toshiba%2065M450NT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Toshiba 65M450NT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Toshiba%2065M450NT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Toshiba 65M450NT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Toshiba%2065M450NT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Toshiba 65M450NT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Toshiba%2065M450NT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Toshiba 65M450NT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Toshiba%2065M450NT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "此刊登不含安裝，壁掛、運送樓層及其他服務請先確認。"
    }
  },
  {
    "id": "tv-extra-18-dpadtoa900jne73",
    "category": "tv",
    "rank": 21,
    "budget": "mid",
    "channel": "tw",
    "brand": "CHiQ",
    "model": "CQ-65QX250",
    "name": "65型 4K QLED 120Hz Google TV",
    "price": {
      "currency": "TWD",
      "amount": 14391,
      "converted": 14391,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome CQ-65QX250 單件折扣價 NT$14,391。單件 9 折，活動至 2027/01/04 08:59:59（台灣時間）。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADTOA900JNE73/000001_1768523868.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADTO-A900JNMOP",
    "buyLabel": "PChome",
    "specs": [
      "尺寸：不含底座 寬 144.53 x 深 6.73 x 高 83.15 cm；含底座 寬 144.53 x 深 27.7 x 高 89 cm",
      "重量：查不到",
      "65 吋",
      "4K",
      "QLED",
      "120 Hz DLG，未確認原生面板更新率",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "平常看 4K 串流，偶爾打電動，這台 65 吋 QLED 有 Google TV 和 DLG 遊戲模式。標示的 120Hz 指的是開啟倍頻後的更新率。",
    "descriptionSources": [
      "https://www.heran.com.tw/product/cq-65qx250/",
      "https://24h.pchome.com.tw/prod/DPADTO-A900JNMOP"
    ],
    "pros": [
      "支援 120 Hz DLG 動態顯示",
      "適合預算型客廳"
    ],
    "cons": [
      "品牌售後與調校需斟酌",
      "HDR 表現不如高階款"
    ],
    "bestFor": "以 65 吋客廳主力電視為主，想看 QLED、Google TV 與品牌售後的人。",
    "recommendation": "適合重視大畫面與手機投影的客廳。若要接遊戲主機，購前請另核對 4K 輸入時支援的更新率。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "65吋",
      "120Hz",
      "預算"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 12591,
      "currency": "TWD",
      "converted": 12591,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1269040312&cgp=13990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：CHiQ啟客 65型4K QLED google TV智慧聯網液晶顯示器 不含視訊盒 CQ-65QX250 含基本安裝+舊機回收",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / CHiQ啟客 65型4K QLED google TV智慧聯網液晶顯示器 不含視訊盒 CQ-65QX250 含基本安裝+舊機回收」最低價為 NT$12,591，最低點日期 2026-06-20。",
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
          "query": "site:reddit.com \"CHiQ CQ-65QX250\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22CHiQ%20CQ-65QX250%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"CHiQ CQ-65QX250\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22CHiQ%20CQ-65QX250%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"CHiQ CQ-65QX250\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22CHiQ%20CQ-65QX250%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"CHiQ CQ-65QX250\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22CHiQ%20CQ-65QX250%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"CHiQ CQ-65QX250\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22CHiQ%20CQ-65QX250%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPADTO-A900JNMOP",
      "value": 5,
      "count": 8,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "tv-extra-19-dmbm10a900ifxk7",
    "category": "tv",
    "rank": 22,
    "budget": "mid",
    "channel": "tw",
    "brand": "TECO",
    "model": "TL65QU1TRE",
    "name": "65型 4K QLED Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 19790,
      "converted": 19790,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "note": "東森購物 TL65QU1TRE 單台 NT$19,790，不含安裝。約 3 至 7 個工作天內聯絡安排配送，未另扣個人券、東森幣或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPAD0WA900I9LNS/000001_1769648262.jpg",
    "buyUrl": "https://www.etmall.com.tw/i/7668153",
    "buyLabel": "東森購物（無安裝）",
    "specs": [
      "尺寸：不含底座 寬 144.53 x 深 9.17 x 高 83.19 cm；含底座 寬 144.53 x 深 30.09 x 高 89.47 cm",
      "重量：查不到",
      "65 吋",
      "4K",
      "QLED",
      "Google TV",
      "手機投影：Chromecast（Android、iOS）"
    ],
    "description": "電視櫃上方有層板的家庭，可以先核對這台 65 吋東元含底座約 89.5 公分的高度。內建 Google TV，打開就能選常看的 4K 串流節目。",
    "descriptionSources": [
      "https://www.tecohome.com.tw/tw/Products/Items/925",
      "https://www.etmall.com.tw/i/7668153"
    ],
    "pros": [
      "台灣品牌、維修點較安心",
      "價格與規格平衡"
    ],
    "cons": [
      "影像處理不如高階國際品牌",
      "外型與聲音較基本"
    ],
    "bestFor": "以 65 吋客廳主力電視為主，想看 QLED、Google TV 與品牌售後的人。",
    "recommendation": "補充推薦：65型 4K QLED Google TV 顯示器 的優勢在台灣品牌、維修點較安心，但仍建議把影像處理不如高階國際品牌納入取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "東森購物標示保固 3 年須註冊，依東元公告辦理。",
    "tags": [
      "65吋",
      "台灣品牌",
      "QLED"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16489,
      "currency": "TWD",
      "converted": 16489,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1237729736&cgp=20000",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：TECO東元 65吋4K連網智慧顯示器TL65QU1TRE 無安裝",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / TECO東元 65吋4K連網智慧顯示器TL65QU1TRE 無安裝」最低價為 NT$16,489，最低點日期 2026-01-09。",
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
          "query": "site:reddit.com \"TECO TL65QU1TRE\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TECO%20TL65QU1TRE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TECO TL65QU1TRE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TECO%20TL65QU1TRE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TECO TL65QU1TRE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TECO%20TL65QU1TRE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TECO TL65QU1TRE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TECO%20TL65QU1TRE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TECO TL65QU1TRE\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TECO%20TL65QU1TRE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "僅含運送，不含安裝或樓層搬運。偏遠地區及外島原則不送，跨區服務與運費請先確認。"
    }
  },
  {
    "id": "tv-extra-20-dpadw5a900k1qa7",
    "category": "tv",
    "rank": 23,
    "budget": "mid",
    "channel": "tw",
    "brand": "SAMPO",
    "model": "QM-65SF620",
    "name": "65型 QLED Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 19710,
      "converted": 19710,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DPADW5A900JHKJS/000001_1763963052.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADW5-A900JHKJS",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "尺寸：不含底座 寬 144.58 x 深 7.5 x 高 83.6 cm；含底座 寬 144.58 x 深 26.57 x 高 88.44 cm",
      "重量：含底座 15.3 kg",
      "65 吋",
      "QLED",
      "Google TV",
      "量子點",
      "手機投影：AirPlay / Chromecast"
    ],
    "description": "看球賽時想讓長傳和快速移動的鏡頭更連貫，這台 65 吋量子點電視可開啟 MEMC 動態補償。家人也能用 Chromecast 投放影片。",
    "descriptionSources": ["https://www.sampo.com.tw/pdetail.aspx?pd=1735"],
    "pros": [
      "台灣通路與售後友善",
      "價格常有組合優惠"
    ],
    "cons": [
      "贈品方案需看是否真的需要",
      "高階畫質非主打"
    ],
    "bestFor": "以 65 吋客廳主力電視為主，想看 QLED、Google TV 與品牌售後的人。",
    "recommendation": "補充推薦：65型 QLED Google TV 顯示器 的優勢在台灣通路與售後友善，但仍建議把贈品方案需看是否真的需要納入取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "台灣通路電視全機三年保固；非家庭使用或海邊／硫磺區／溫泉區等特殊地區一年，依保證書為準",
    "tags": [
      "65吋",
      "QLED",
      "台灣通路"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16930,
      "currency": "TWD",
      "converted": 16930,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1273302585&cgp=19710",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【SAMPO 聲寶】原廠控價 私訊我更便宜 QM-65SF620 65吋QLED 4K聯網液晶顯示器(含基本安裝)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【SAMPO 聲寶】原廠控價 私訊我更便宜 QM-65SF620 65吋QLED 4K聯網液晶顯示器(含基本安裝)」最低價為 NT$16,930，最低點日期 2026-05-13。",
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
          "query": "site:reddit.com \"SAMPO QM-65SF620\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAMPO%20QM-65SF620%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAMPO QM-65SF620\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAMPO%20QM-65SF620%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAMPO QM-65SF620\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAMPO%20QM-65SF620%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAMPO QM-65SF620\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAMPO%20QM-65SF620%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAMPO QM-65SF620\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAMPO%20QM-65SF620%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "頁面明示含拆箱定位與桌上基本安裝；壁掛工資材料、偏遠區等額外費用依通路條件。"
    }
  },
  {
    "id": "tv-costco-toshiba-75z670nt",
    "category": "tv",
    "rank": 24,
    "budget": "mid",
    "channel": "tw",
    "brand": "Toshiba",
    "model": "75Z670NT",
    "name": "Regza 75型 4K QLED 144Hz 全陣列背光智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 38299,
      "converted": 38299,
      "confidence": "2026-12-06 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-06 Costco好市多同75Z670NT公開單品價NT$38,299（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hfe/ha8/438072160518174.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/70-79-TVs/Toshiba-Regza-75-inch-Full-Array-4K-QLED-144Hz-Smart-Monitor-75Z670NT/p/152535",
    "buyLabel": "Costco 好市多",
    "specs": [
      "尺寸：不含底座 寬 167.3 x 深 7.7 x 高 96.1 cm；含底座 寬 167.3 x 深 34.8 x 高 101.3 cm",
      "重量：不含底座 28 kg；含底座 28.7 kg",
      "75 吋 4K QLED",
      "全陣列背光",
      "144Hz",
      "手機投影：通路頁未標示",
      "Costco 評價 4.8 / 50 則"
    ],
    "description": "朋友聚在客廳看比賽，75 吋 4K QLED 搭配全陣列背光，後排也有大畫面可看。機身寬約 167 公分，先核對電視牆兩側的空間。",
    "descriptionSources": ["https://www.costco.com.tw/medias/sys_master/images/h15/haa/350740867579934.pdf", "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/70-79-TVs/Toshiba-Regza-75-inch-Full-Array-4K-QLED-144Hz-Smart-Monitor-75Z670NT/p/152535"],
    "pros": [
      "Costco 評價與評論數都漂亮",
      "75 吋大尺寸價格有競爭力"
    ],
    "cons": [
      "通路頁未標示手機投影能力",
      "大尺寸需先確認電梯、門寬與安裝動線"
    ],
    "bestFor": "客廳距離較長、想在 Costco 買大尺寸 4K QLED 的家庭。",
    "recommendation": "好市多補充推薦：75Z670NT 在 Costco 有 4.8 分與 50 則評論，適合和既有 65/75 吋候選比大尺寸 CP 值。",
    "score": 86,
    "voltage": "110V 台灣通路；大型家電需確認配送、安裝與舊機處理",
    "warranty": "依 Costco 好市多商品頁、品牌保固與退貨政策",
    "tags": [
      "Costco",
      "75吋",
      "QLED"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 30599,
      "currency": "TWD",
      "converted": 30599,
      "sourceUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/70-79-TVs/Toshiba-Regza-75-inch-Full-Array-4K-QLED-144Hz-Smart-Monitor-75Z670NT/p/152535",
      "sourceTitle": "Toshiba 75Z670NT 原商品頁",
      "evidenceSnippet": "2026-11-24 Costco同一商品編號#152535原主區完整型號、主價30,599（含運）及本商品加入購物車已核對；不是頁尾推薦商品、模板庫存或個人會員回饋價。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-24",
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
          "query": "site:reddit.com \"Toshiba 75Z670NT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Toshiba%2075Z670NT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Toshiba 75Z670NT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Toshiba%2075Z670NT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Toshiba 75Z670NT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Toshiba%2075Z670NT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Toshiba 75Z670NT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Toshiba%2075Z670NT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Toshiba 75Z670NT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Toshiba%2075Z670NT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "tv-costco-tcl-65c8k",
    "category": "tv",
    "rank": 25,
    "budget": "premium",
    "channel": "tw",
    "brand": "TCL",
    "model": "65C8K",
    "name": "65 吋 C8K QD-Mini LED Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 47491,
      "converted": 47491,
      "confidence": "2027-01-01 Yahoo 單件折後價與廠商約配",
      "note": "Yahoo 自營單台 NT$49,990，95 折至 2027-01-04 07:59:59（台灣時間），折後 NT$47,491。未另扣券或回饋，不含視訊盒。",
      "basis": "retailer_current"
    },
    "image": "https://www.tcl-shop.com.tw/upload/products/25051918254500000001.webp",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11744683",
    "buyLabel": "Yahoo 購物中心（含桌上基本安裝）",
    "specs": [
      "尺寸：不含底座 寬 143.4 x 深 5 x 高 82.4 cm；含底座 寬 143.4 x 深 36.8 x 高 86 cm",
      "重量：不含底座 21.2 kg；含底座 23.1 kg",
      "65 吋 QD-Mini LED",
      "4K / Google TV",
      "Dolby Atmos",
      "手機投影：AirPlay 2、Miracast"
    ],
    "description": "想用 Google TV 看支援杜比全景聲的動作片，這台 65 吋 QD-Mini LED 可搭配相容音響，接電腦玩遊戲時也支援 144Hz。",
    "descriptionSources": [
      "https://www.tcl-shop.com.tw/item/160/65%E5%90%8B",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11744683"
    ],
    "pros": [
      "QD-Mini LED 背光",
      "支援 144Hz 更新率與 Dolby Atmos"
    ],
    "cons": [
      "大尺寸需確認擺放、壁掛與搬運",
      "未附視訊盒，收看無線電視前須另外確認接收設備"
    ],
    "bestFor": "想兼顧串流影音與高更新率遊戲的家庭",
    "recommendation": "含底座寬 143.4 cm、深 36.8 cm。擺放前先量電視櫃深度，壁掛則需確認牆體和支架可承重。",
    "score": 89,
    "voltage": "100–240V",
    "warranty": "台灣原廠保固 3 年，請保留發票與購買憑證。耗材、特殊拆裝與超距運送另確認。",
    "tags": [
      "Mini LED",
      "Google TV",
      "65吋"
    ],
    "releaseDate": "2025-05-20",
    "historicalLow": {
      "status": "found",
      "amount": 39900,
      "currency": "TWD",
      "converted": 39900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1269573974&cgp=49990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【TCL】家電快配★65型 頂級QD-Mini LED Google TV 144HZ 量子智能連網液晶顯示器 -基本安裝(65C8K)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【TCL】家電快配★65型 頂級QD-Mini LED Google TV 144HZ 量子智能連網液晶顯示器 -基本安裝(65C8K)」最低價為 NT$39,900，最低點日期 2026-06-26。",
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
          "query": "site:reddit.com \"TCL 65C8K\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TCL%2065C8K%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TCL 65C8K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TCL%2065C8K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TCL 65C8K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TCL%2065C8K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TCL 65C8K\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TCL%2065C8K%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TCL 65C8K\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TCL%2065C8K%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含基本運送、桌上安裝與舊機回收。下單後約 3 至 7 個工作天內聯繫約配，偏遠地區、樓層搬運及壁掛另詢費用。"
    }
  },
  {
    "id": "tv-costco-hisense-75q7n",
    "category": "tv",
    "rank": 26,
    "budget": "premium",
    "channel": "tw",
    "brand": "Hisense",
    "model": "75Q7N",
    "name": "75 吋 Q7N 4K 144Hz QLED 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 39999,
      "converted": 39999,
      "confidence": "2026-12-09 核對原商品主區公開價與供貨條件",
      "note": "2026-12-09 PChome 同75Q7N公開價NT$39,999，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h4e/h03/438072156979230.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAD98-A900JV2AT",
    "buyLabel": "PChome",
    "specs": [
      "尺寸：不含底座 寬 167.3 x 深 7.9 x 高 96 cm；含底座 寬 167.3 x 深 37 x 高 104.3 cm",
      "重量：不含底座 28.9 kg；含底座 29.3 kg",
      "75 吋 QLED",
      "4K 144Hz / VIDAA",
      "Dolby Vision / Dolby Atmos",
      "手機投影：通路頁未標示"
    ],
    "description": "想在大客廳看杜比視界電影，也會接電腦玩遊戲，這台 75 吋 QLED 支援 4K 144Hz。採用 VIDAA 系統，可先確認常看的串流平台。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/70-79-TVs/Hisense-75-inch-4K-144Hz-HSR240-Full-Array-QLED-with-Dolby-VisionDolby-Atmos-VIDDA-Smart-Monitor-75Q7N/p/151005", "https://24h.pchome.com.tw/prod/DPAD98-A900JV2AT"],
    "pros": [
      "75 吋大畫面",
      "支援原生 144Hz 更新率"
    ],
    "cons": [
      "大尺寸需確認擺放、壁掛與搬運",
      "手機投影能力若未標示則不猜測"
    ],
    "bestFor": "客廳空間充足，常看運動轉播或連接遊戲主機的人",
    "recommendation": "含底座寬 167.3 cm、重 29.3 kg。先量搬運動線和電視櫃承重，再確認設備輸出能否配合高更新率。",
    "score": 86,
    "voltage": "110V / 50–60Hz",
    "warranty": "PChome 同型號商品頁標示保固 3 年，細項依台灣保固條款。",
    "tags": [
      "75吋",
      "QLED",
      "大尺寸"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 33999,
      "currency": "TWD",
      "converted": 33999,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPAD98-A900JV2AT",
      "sourceTitle": "PChome 24h 購物｜Hisense 海信 75型 4K 原生144Hz QLED 雙杜比連網液晶電視(75Q7N)",
      "evidenceSnippet": "2026-12-08 PChome DPAD98-A900JV2AT 任選1件享85折，活動期間原頁折扣價與同貨號 API 均為 NT$33,999，庫存 9 件，可加入購物車。75 型 QLED 同一商品，Lowcast 12/7 記錄同額。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-16",
      "note": "只計同型號、同規格新品的公開單件價，未扣個人券、點數、刷卡回饋或贈品價值。活動已結束。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Hisense 75Q7N\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Hisense%2075Q7N%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Hisense 75Q7N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Hisense%2075Q7N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Hisense 75Q7N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Hisense%2075Q7N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Hisense 75Q7N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Hisense%2075Q7N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Hisense 75Q7N\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Hisense%2075Q7N%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "tv-samsung-r95h-65",
    "category": "tv",
    "rank": 27,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "MRA65R95HAXXZW",
    "name": "65 型 R95H Micro RGB 4K Vision AI 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 99900,
      "converted": 99900,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "myfone MRA65R95HAXXZW 網路限定價 NT$99,900，含標準安裝及舊機回收。未扣結帳優惠或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADO2A900K3VO9/000001_1783567837.jpg",
    "buyUrl": "https://www.myfone.com.tw/mfo/buy/prod/P0000203768555",
    "buyLabel": "myfone 網路門市",
    "specs": [
      "尺寸：不含底座 寬 143.71 x 深 2.96 x 高 82.6 cm；含底座 寬 143.71 x 深 30.2 x 高 89 cm",
      "重量：不含底座 22.4 kg；含底座 23.8 kg",
      "65 吋 4K Micro RGB / 最高 165Hz VRR",
      "Micro RGB Precision Color / 100% BT.2020 色域",
      "抗反光真星黑面板 / Micro RGB AI Engine Pro",
      "4 組 HDMI / 手機投影：支援 AirPlay、Google Cast 與鏡像分享"
    ],
    "description": "白天看自然紀錄片，這台 65 吋 Micro RGB 以三色背光呈現大範圍色彩，抗反光面板能減少窗戶倒影，也能用 Google Cast 分享影片。",
    "descriptionSources": ["https://www.samsung.com/tw/tvs/micro-rgb/r95h-65-inch-4k-smart-tv-mra65r95haxxzw/", "https://www.myfone.com.tw/mfo/buy/prod/P0000203768555"],
    "pros": [
      "Micro RGB 與 100% BT.2020 提供更精細的色彩控制",
      "抗反光面板、165Hz VRR 與四組 HDMI 兼顧明亮客廳及遊戲",
      "AirPlay、Google Cast 與 Samsung 生態系投影支援完整"
    ],
    "cons": [
      "上市價高，仍需和高階 OLED、Mini LED 的黑位與 CP 值比較",
      "65 吋機身重 22.4kg，壁掛與搬運需確認承重及施工空間",
      "新顯示技術的長期使用評價與後續折價幅度仍待觀察"
    ],
    "bestFor": "想優先比較 2026 新顯示技術、明亮客廳 HDR 與高更新率遊戲的高階使用者。",
    "recommendation": "R95H 是目前清單唯一 Micro RGB，補足技術多樣性；價格高但色域、抗反光與 165Hz 規格完整，適合作為旗艦技術對照。",
    "score": 93,
    "voltage": "AC 100-240V / 50-60Hz",
    "warranty": "台灣公司貨；期限依 Samsung 台灣原廠條款",
    "tags": [
      "Micro RGB",
      "165Hz",
      "BT.2020",
      "抗反光",
      "旗艦"
    ],
    "releaseDate": "2026-06-08",
    "historicalLow": {
      "status": "found",
      "amount": 99900,
      "currency": "TWD",
      "converted": 99900,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPADO2-A900K3VO9",
      "sourceTitle": "Lowcast 比價趨勢：PChome Samsung 三星 MRA65R95HAXXZW Micro RGB 4K Vision AI 智慧顯示器 加送聲霸+微波爐",
      "evidenceSnippet": "Lowcast 同刊登 DPADO2-A900K3VO9 逐日價格於 2026-11-14 收在 NT$99,900。同日 PChome 同 SKU 原商品公開價格相同，API Qty 2。",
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
          "query": "site:reddit.com \"Samsung MRA65R95HAXXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20MRA65R95HAXXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung MRA65R95HAXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20MRA65R95HAXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung MRA65R95HAXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20MRA65R95HAXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung MRA65R95HAXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20MRA65R95HAXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung MRA65R95HAXXZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20MRA65R95HAXXZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含標準安裝與舊機回收，壁掛施工、特殊搬運及偏遠地區服務另確認。"
    }
  },
  {
    "id": "tv-aoc-70u8040",
    "category": "tv",
    "rank": 28,
    "budget": "value",
    "channel": "tw",
    "brand": "AOC",
    "model": "70U8040",
    "name": "70 型 4K QLED Google TV 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 16999,
      "converted": 16999,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-b.ecimg.tw/items/DPADB2A900J8K60/000001_1757578880.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADB2-A900J8K60",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "尺寸：查不到",
      "重量：查不到",
      "70 吋 4K QLED / 原生 60Hz",
      "Google TV / Dolby Atmos",
      "手機投影：內建 Chromecast；iOS 需第三方 App",
      "PChome 評價 5.0 / 4 則（2026-07-26 查核）",
      "不含視訊盒"
    ],
    "description": "想用手機把影片投到 70 吋 4K 量子點大螢幕，這台 Google TV 已內建 Chromecast。若還要接天線看無線台，需另備視訊盒。",
    "descriptionSources": ["https://mmd-aoc2.oss-cn-hongkong.aliyuncs.com/Products/TV/50U8040/U8040_manual.pdf#page=1"],
    "pros": [
      "同批 70 吋 QLED 中價格最低",
      "Google TV 與 Chromecast 串流方便",
      "台灣新品通路、基本安裝與兩年原廠保固清楚"
    ],
    "cons": [
      "原生 60Hz，不是高更新率遊戲機種",
      "iOS 投影需第三方 App",
      "評價方向正面但樣本僅 4 則"
    ],
    "bestFor": "想用約 1.7 萬元取得 70 吋 QLED、以串流影音和日常電視為主的家庭。",
    "recommendation": "本批 CP 值優先：價格最低，並有 PChome 評分和 exact-model 屋主心得雙重參考；仍應把 4 則評價視為小樣本。",
    "score": 86,
    "voltage": "台灣通路公司貨；安裝前依產品銘牌確認電壓",
    "warranty": "台灣原廠 2 年保固",
    "tags": [
      "70吋",
      "QLED",
      "Google TV",
      "Chromecast",
      "高CP值"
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
      "checkedAt": "2026-07-26",
      "note": "已查 PChome、BigGo、FindPrice 與 Mobile01 exact-model 資料；NT$16,999 為本次現價，未找到可公開重現且符合可信新品條件的歷史最低價紀錄，未以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"AOC 70U8040\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AOC%2070U8040%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AOC 70U8040\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AOC%2070U8040%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AOC 70U8040\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AOC%2070U8040%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AOC 70U8040\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AOC%2070U8040%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"AOC 70U8040\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22AOC%2070U8040%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "tv-jvc-70tg2",
    "category": "tv",
    "rank": 29,
    "budget": "value",
    "channel": "tw",
    "brand": "JVC",
    "model": "70TG2",
    "name": "70 吋 4K HDR webOS 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 18888,
      "converted": 18888,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-b.ecimg.tw/items/DPADK9A900HY2CU/000001_1761921890.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADK9-A900HY2CU",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "尺寸：不含底座 寬 155.1 x 深 8.2 x 高 90.4 cm；含底座 寬 155.1 x 深 31.8 x 高 97.7 cm",
      "重量：不含底座 19.4 kg；含底座 19.6 kg",
      "70 吋 4K HDR / 原生 60Hz",
      "webOS 22 / 3 組 HDMI / 2 組 USB",
      "手機投影：AirPlay 2 / HomeKit / ThinkQ",
      "PChome 評價 4.2 / 9 則（2026-07-26 查核）",
      "不含調諧器"
    ],
    "description": "用 iPhone 投放影片到 70 吋 4K 螢幕時，可用 AirPlay 2，也支援 Apple HomeKit。這款 webOS 顯示器沒有內建電視調諧器。",
    "descriptionSources": [
      "https://www.jvc.tv/pro/pro_70TG2.html"
    ],
    "pros": [
      "本批評價樣本最多，4.2／9 仍屬正向",
      "AirPlay 2、HomeKit 與常見串流 App 支援完整",
      "台灣三年保固與安裝服務清楚"
    ],
    "cons": [
      "9 則評價中約三分之一為 3 星，並非一致滿分",
      "原生 60Hz，不適合把高更新率遊戲列為首要需求",
      "台灣機種為 JVC 商標授權產品，非日本 JVC 原廠直接製造"
    ],
    "bestFor": "重視 iPhone 投影、webOS 操作與三年台灣保固的家庭。",
    "recommendation": "本批操作體驗優先：AirPlay 2 與 webOS 明確，評價樣本也相對完整；購買前仍要理解授權品牌與 60Hz 定位。",
    "score": 84,
    "voltage": "AC 110V / 50-60Hz",
    "warranty": "台灣原廠 3 年保固（依產品註冊與保固條款）",
    "tags": [
      "70吋",
      "webOS",
      "AirPlay 2",
      "HomeKit",
      "三年保固"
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
      "checkedAt": "2026-07-26",
      "note": "已查 PChome、BigGo、FindPrice 與 JVC 台灣 exact-model 資料；NT$18,888 為本次現價，未找到可公開重現且符合可信新品條件的歷史最低價紀錄，未以現價或點數回饋推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"JVC 70TG2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22JVC%2070TG2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"JVC 70TG2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22JVC%2070TG2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"JVC 70TG2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22JVC%2070TG2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"JVC 70TG2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22JVC%2070TG2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"JVC 70TG2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22JVC%2070TG2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "tv-philips-70pqt8169",
    "category": "tv",
    "rank": 30,
    "budget": "mid",
    "channel": "tw",
    "brand": "Philips",
    "model": "70PQT8169/96",
    "name": "70 型 4K QLED Google TV 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 32900,
      "converted": 32900,
      "confidence": "2026-12-31 核對同型號主商品單件售價與供貨條件",
      "note": "單台含桌上型基本安裝，頁面顯示庫存 3 件，配送日期須向客服確認。壁掛配件另購。",
      "basis": "retailer_current"
    },
    "image": "https://shop.kmb.com.tw/wp-content/uploads/2026/03/70pqt8169-96-1.jpg",
    "buyUrl": "https://shop.kmb.com.tw/product/philips-display-device-70pqt8169-96/",
    "buyLabel": "金門電器 KM SELECT",
    "specs": [
      "尺寸：不含底座 寬 156.7 x 深 9.4 x 高 87.4 cm；含底座 寬 156.7 x 深 32.4 x 高 94 cm",
      "重量：查不到",
      "70 吋 4K QLED / 原生 60Hz",
      "Google TV / Dolby Vision / Dolby Atmos",
      "2GB 記憶體 / 32GB 儲存空間",
      "手機投影：內建 Chromecast，iOS 需第三方 App",
      "HDMI 3 組、USB 2 組，腳座距離 129.2 cm"
    ],
    "description": "全家各有慣用的串流服務，這台 70 吋 4K QLED 內建 Google TV 和 32GB 儲存空間，適合安裝多個影音 App，輪流選片。",
    "descriptionSources": [
      "https://shop.kmb.com.tw/product/philips-display-device-70pqt8169-96/"
    ],
    "pros": [
      "QLED、Dolby Vision 與 Dolby Atmos 規格完整",
      "32GB 儲存空間較適合安裝串流 App",
      "台灣三年原廠保固"
    ],
    "cons": [
      "桌上擺放需確認櫃面深度與兩腳座間距",
      "面板更新率為 60Hz，重視高刷新遊戲時需留意",
      "iOS 投放需搭配第三方 App"
    ],
    "bestFor": "想要 70 吋 QLED、Dolby Vision 與較大 App 儲存空間，並重視三年保固的人。",
    "recommendation": "適合想在客廳用 Google TV 選片、用手機投放影片的家庭。售價含桌上安裝，請先依 129.2 公分的腳座間距與 32.4 公分的含座深度量好電視櫃。",
    "score": 82,
    "voltage": "110V，電源頻率依機身銘牌確認",
    "warranty": "商品規格圖標示全機 3 年保固，提供到府維修收送。保固條件依飛利浦保證書。",
    "tags": [
      "70吋",
      "QLED",
      "Google TV",
      "Dolby Vision",
      "32GB"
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
      "checkedAt": "2026-07-26",
      "note": "已查 PChome、Yahoo、BigGo、FindPrice 與 Philips exact-model 資料；NT$22,999 為本次現價，未找到可公開重現且符合可信新品條件的歷史最低價紀錄，未以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips 70PQT8169/96\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%2070PQT8169%2F96%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips 70PQT8169/96\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%2070PQT8169%2F96%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips 70PQT8169/96\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%2070PQT8169%2F96%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips 70PQT8169/96\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%2070PQT8169%2F96%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips 70PQT8169/96\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%2070PQT8169%2F96%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含桌上型基本安裝。壁掛架、壁掛施工與非標準工程另計，偏遠地區及外島請先詢問配送範圍與物流費。"
    }
  },
  {
    "id": "tv-philips-70pqt8159",
    "category": "tv",
    "rank": 31,
    "budget": "mid",
    "channel": "tw",
    "brand": "Philips",
    "model": "70PQT8159",
    "name": "70 型 4K QLED Google TV 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 22990,
      "converted": 22990,
      "confidence": "2026-12-31 核對同型號主商品單件售價與供貨條件",
      "note": "單台標價，無安裝。另列家電 95 折，未明示單件最後實付額及期限，未再扣折。通常 3 至 7 個工作天內聯絡約配，偏遠地區及外島不送。",
      "basis": "retailer_current"
    },
    "image": "https://img0.e-payless.com.tw/upload/image/2026/03-05/261936c62562479e974517a467c786eb.jpg_1.jpg",
    "buyUrl": "https://www.e-payless.com.tw/product/detail/125907",
    "buyLabel": "百利市購物中心",
    "specs": [
      "尺寸：不含底座 寬 156.7 x 深 9.4 x 高 87.4 cm",
      "重量：查不到",
      "70 吋 4K QLED / 原生 60Hz",
      "Google TV / Dolby Vision / Dolby Atmos",
      "2GB 記憶體 / 32GB 儲存空間",
      "手機投影：內建 Chromecast，iOS 需第三方 App",
      "HDMI 3 組、USB 2 組"
    ],
    "description": "想在沙發上看 4K 電影，這台 70 吋 QLED 支援杜比視界與全景聲，面板為 60Hz。機身寬約 157 公分，方便核對電視牆尺寸。",
    "descriptionSources": [
      "https://tw.buy.yahoo.com/gdsale/Philips-%E9%A3%9B%E5%88%A9%E6%B5%A6-70%E5%9E%8B4K-QLED-Google-TV-%E6%99%BA%E6%85%A7%E9%A1%AF%E7%A4%BA%E5%99%A8-70PQT8159-11489866.html",
      "https://www.e-payless.com.tw/product/detail/125907"
    ],
    "pros": [
      "QLED、Google TV 與雙 Dolby 規格齊全",
      "32GB 儲存空間與三年保固",
      "可透過 Chromecast 將手機內容投到大螢幕"
    ],
    "cons": [
      "通路不含安裝，偏遠地區與外島不配送",
      "iOS 投放需搭配第三方 App",
      "原生 60Hz，無法以 120Hz 顯示遊戲畫面"
    ],
    "bestFor": "已有安裝安排，偏好用 Google TV 觀賞電影或用手機投放影片的家庭。",
    "recommendation": "若已有合適的電視櫃與安裝人手，可用這款比較 70 吋 QLED 的單機預算。若需請人搬運或壁掛，請把施工費一起納入。",
    "score": 80,
    "voltage": "110V，電源頻率依機身銘牌確認",
    "warranty": "聲寶百利市列公司正貨、附原廠保固證明。飛利浦同款規格圖列全機 3 年保固，請保留發票及保證書。",
    "tags": [
      "70吋",
      "QLED",
      "Google TV",
      "Dolby Vision",
      "不含安裝"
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
      "checkedAt": "2026-07-26",
      "note": "已查 PChome、Yahoo、BigGo、FindPrice 與 Philips exact-model 資料；NT$22,999 為本次現價，未找到可公開重現且符合可信新品條件的歷史最低價紀錄，未以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips 70PQT8159\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%2070PQT8159%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips 70PQT8159\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%2070PQT8159%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips 70PQT8159\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%2070PQT8159%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips 70PQT8159\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%2070PQT8159%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips 70PQT8159\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%2070PQT8159%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "僅宅配，未含桌上安裝或壁掛。下單前請自行安排搬運、定位與安裝並確認工資，回收需另選。"
    }
  },
  {
    "id": "tv-sampo-em70rf130",
    "category": "tv",
    "rank": 32,
    "budget": "value",
    "channel": "tw",
    "brand": "SAMPO",
    "model": "EM-70RF130",
    "name": "70 吋 4K Google TV 5.0 聯網智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 19700,
      "converted": 19700,
      "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
      "note": "2026-12-14 雅光電器 EM-70RF130 單台公開價 19,700 元，查核時顯示尚有庫存 1 台。配送、安裝與舊機回收請先向通路確認。",
      "basis": "retailer_current"
    },
    "image": "https://b2eimg.pxec.com.tw/00436932/256f3e4f2c5144148f03302472792872.jpg",
    "buyUrl": "https://www.yk01.com.tw/products/em-70rf130",
    "buyLabel": "雅光電器",
    "specs": [
      "尺寸：查不到",
      "重量：含底座 20.35 kg",
      "70 吋 4K / 原生 60Hz",
      "Google TV 5.0 / Dolby Vision / Dolby Atmos",
      "MEMC / ALLM / 30W 喇叭",
      "手機投影：Chromecast / iOS 智慧傳屏",
      "Yahoo 原刊登已停售，僅留 1 則同型號評價，樣本有限"
    ],
    "description": "週末看運動轉播可開啟 MEMC 動態補償，接相容主機又能自動切換低延遲模式。這台 70 吋 Google TV 也內建 30W 喇叭。",
    "descriptionSources": ["https://pxbox.es.pxmart.com.tw/product/667166", "https://www.yk01.com.tw/products/em-70rf130"],
    "pros": [
      "台灣品牌與三年保固",
      "Dolby Vision／Atmos、MEMC 與 ALLM 規格實用",
      "Chromecast 與 iOS 智慧傳屏都有明確標示"
    ],
    "cons": [
      "公開同型號評價樣本很小，安裝費及配送範圍須先確認",
      "原生 60Hz，ALLM 不代表高更新率",
      "iOS 智慧傳屏未標示為 AirPlay，不能視為相同功能"
    ],
    "bestFor": "偏好台灣品牌、三年保固，主要觀看串流與第四台的家庭。",
    "recommendation": "本批在地售後優先：Google TV、雙 Dolby 與三年保固完整；評價樣本很小，建議把實機與安裝服務列為購買前重點。",
    "score": 81,
    "voltage": "台灣通路公司貨；安裝前依產品銘牌確認電壓",
    "warranty": "台灣原廠 3 年保固",
    "tags": [
      "70吋",
      "台灣品牌",
      "Google TV",
      "Dolby Vision",
      "三年保固"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 19700,
      "currency": "TWD",
      "converted": 19700,
      "sourceUrl": "https://www.yk01.com.tw/products/em-70rf130",
      "sourceTitle": "雅光電器 SAMPO 聲寶 70 吋 4K Google TV 顯示器 EM-70RF130",
      "evidenceSnippet": "2026-12-15 至 2026-12-28 間，雅光電器 SAMPO 聲寶 70 吋 4K Google TV 顯示器（EM-70RF130）有 14 天的主商品頁顯示單件 NT$19,700，可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "同品號單台售價，未計個人優惠、刷卡或回饋。配送、安裝及回收費用需另確認。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SAMPO EM-70RF130\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAMPO%20EM-70RF130%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAMPO EM-70RF130\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAMPO%20EM-70RF130%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAMPO EM-70RF130\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAMPO%20EM-70RF130%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAMPO EM-70RF130\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAMPO%20EM-70RF130%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAMPO EM-70RF130\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAMPO%20EM-70RF130%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "tv-lg-g6-65",
    "category": "tv",
    "rank": 33,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "LG",
    "model": "OLED65G6PTA",
    "name": "65 型 OLED evo G6 4K 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 104900,
      "converted": 104900,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 OLED65G6PTA 單件 NT$104,900。含桌上型基本安裝及舊機回收，壁掛另詢。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPADZ5A900K4XRO/l000002_1784204502.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12139356",
    "buyLabel": "Yahoo 自營｜OLED65G6PTA",
    "specs": [
      "尺寸：不含底座 寬 144.1 x 深 2.43 x 高 82.6 cm；含底座 寬 144.1 x 深 26.3 x 高 86.5–91 cm",
      "重量：不含底座 22 kg；含底座 27.3 kg",
      "65 吋 OLED evo",
      "4K 120Hz / VRR 最高 165Hz",
      "α11 第三代 Dual AI 4K 處理器",
      "60W / 4.2 聲道",
      "手機投影：Apple AirPlay / Google Cast"
    ],
    "description": "想把 65 吋 OLED 像畫一樣貼牆掛，G6 採零間隙壁掛設計。內建 60W、4.2 聲道喇叭，適合打算把電視櫃留給其他設備的客廳。",
    "descriptionSources": [
      "https://www.lg.com/tw/tv-soundbars/oled-evo/oled65g6pta/",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12139356"
    ],
    "pros": [
      "旗艦 OLED 黑位、高亮度與抗反光兼顧",
      "最高 165Hz VRR，適合高階 PC 與主機遊戲",
      "60W 4.2 聲道比多數薄型電視完整"
    ],
    "cons": [
      "旗艦 OLED 價位較高，另須留意施工費用",
      "藝廊式貼牆安裝需先確認牆面、線路與施工條件"
    ],
    "bestFor": "追求 2026 旗艦 OLED、明亮客廳抗反光、電影黑位與 165Hz 遊戲規格的高預算使用者。",
    "recommendation": "G6 的高亮度、抗反光與 165Hz 足以形成獨立旗艦候選；若不需要藝廊式安裝與最高階面板表現，C6 的價格門檻較低。",
    "score": 94,
    "voltage": "110V / 60Hz 台灣公司貨",
    "warranty": "LG 台灣 2 年整機保固；完成指定登錄可享 5 年面板保固（依活動資格與條款）",
    "tags": [
      "OLED",
      "165Hz",
      "抗反光",
      "旗艦"
    ],
    "releaseDate": "2026-07-08",
    "historicalLow": {
      "status": "found",
      "amount": 99655,
      "currency": "TWD",
      "converted": 99655,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12139356",
      "sourceTitle": "LG OLED65G6PTA 原商品頁",
      "evidenceSnippet": "2026-12-15 原商品主標題：LG樂金 65吋 OLED evo AI 4K 智慧顯示器 OLED65G6PTA | 電視 | Yahoo購物中心；LG 台灣原頁結構化資料含 NT$104,900 與 NT$114,900，Chrome 覆核回傳 HTTP 403，改採可直接確認且價格較低的同型號通路。Yahoo 自營 12139356 同款 OLED65G6PTA 公開價 NT$99,655，頁面與結構化價格一致，主商品可下單。Yahoo 自營單件 95 折，原價 NT$104,900，活動至 2027-01-01T06:59:59+08:00。含桌上型基本安裝及舊機回收，壁掛與其他施工須另確認。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-15",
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
          "query": "site:reddit.com \"LG OLED65G6PTA\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20OLED65G6PTA%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG OLED65G6PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20OLED65G6PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG OLED65G6PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20OLED65G6PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG OLED65G6PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20OLED65G6PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG OLED65G6PTA\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20OLED65G6PTA%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "此賣場列桌上型基本安裝及舊機回收，壁掛、特殊牆面與其他施工須先確認並可能加價。"
    }
  },
  {
    "id": "tv-lg-w6-83",
    "category": "tv",
    "rank": 34,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "LG",
    "model": "OLED83W6PTA",
    "name": "83 型 OLED evo W6 Wallpaper 4K 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 265050,
      "converted": 265050,
      "confidence": "2027-01-01 複核同款單件網路價與活動條件",
      "basis": "retailer_current",
      "note": "myfone P0000203766879，含原廠壁掛架、壁掛安裝及舊機回收。網路限定價 NT$265,050，另列 1 月 15 日前結帳享 97 折，未明列折後金額及確切截止時間，未先扣除。"
    },
    "image": "https://www.myfone.com.tw/website_twmf/uploads_product/website_1088/037/667/ECP0108803766781_1_21077977.jpg",
    "buyUrl": "https://www.myfone.com.tw/mfo/buy/prod/P0000203766879",
    "buyLabel": "myfone 網路門市（含壁掛安裝）",
    "specs": [
      "尺寸：不含底座 寬 184.4 x 深 0.995 x 高 106.1 cm；真無線影音盒 寬 24.5 x 深 24.5 x 高 6.98 cm",
      "重量：不含底座 22.5 kg",
      "83 吋 OLED evo / 4K 120Hz / VRR 最高 165Hz",
      "α11 第三代 Dual AI 4K 處理器 / Brightness Booster Ultra",
      "Wallpaper 零間隙壁掛設計 / 真無線 4K 影音盒",
      "手機投影：Apple AirPlay / Google Cast"
    ],
    "description": "電視牆不想露出一排 HDMI 線，可以把遊戲機和播放器接到無線影音盒。這台 83 吋 OLED 以貼牆方式安裝，螢幕端仍需供電。",
    "descriptionSources": [
      "https://www.lg.com/tw/tv-soundbars/oled-evo/oled83w6pta/",
      "https://www.myfone.com.tw/mfo/buy/prod/P0000203766879"
    ],
    "pros": [
      "近 1 公分機身搭配零間隙壁掛，視覺整合度高",
      "最高 165Hz VRR 與旗艦 OLED 畫質兼顧電影及遊戲",
      "影音盒可減少牆面訊號線，但仍需電源與施工規劃"
    ],
    "cons": [
      "售價接近三十萬元，入手與安裝門檻都很高",
      "只能依壁掛情境規劃，購買前要確認牆體、電源與施工責任",
      "真無線影音盒重量未由官方規格明確提供"
    ],
    "bestFor": "追求 83 吋旗艦 OLED、極薄貼牆外觀與 165Hz 遊戲規格，且可先完成專業壁掛評估的高預算家庭。",
    "recommendation": "大型 Wallpaper TV 補充推薦：規格與安裝型態在現有清單中具明顯差異；若不需要極薄貼牆與真無線影音盒，G6／C6 更容易控制預算。",
    "score": 93,
    "voltage": "110V / 60Hz 台灣公司貨",
    "warranty": "myfone 標示保固依原廠公告。LG 台灣電視全機 2 年，OLED 面板 5 年保障須確認適用資格及人工費範圍。",
    "tags": [
      "83吋",
      "OLED",
      "Wallpaper TV",
      "165Hz",
      "真無線影音盒",
      "壁掛"
    ],
    "releaseDate": "2026-07-08",
    "historicalLow": {
      "status": "found",
      "amount": 254448,
      "currency": "TWD",
      "converted": 254448,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1282359272&cgp=265050",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 LG OLED83W6PTA 83 吋 W6 OLED 顯示器",
      "evidenceSnippet": "Yahoo 購物中心 LG OLED83W6PTA 83 吋 W6 OLED 顯示器（品號 12120170）。LBJ 價格歷史顯示，2026-10-03 的最低價為 NT$254,448。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "採含原廠壁掛架及壁掛安裝版，排除其他尺寸及裸機配件。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG OLED83W6PTA\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20OLED83W6PTA%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG OLED83W6PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20OLED83W6PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG OLED83W6PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20OLED83W6PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG OLED83W6PTA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20OLED83W6PTA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG OLED83W6PTA\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20OLED83W6PTA%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含標準壁掛安裝。通常 3 至 7 個工作天聯絡另約配送。偏遠地區及外島不送，無電梯二樓起搬運加價。特殊牆材、配線及追加施工請先詢價。"
    }
  },
  {
    "id": "tv-sharp-4t-c65hu8500x",
    "category": "tv",
    "rank": 35,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "SHARP",
    "model": "4T-C65HU8500X",
    "name": "65 型 Xtreme Mini LED 144Hz Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 47000,
      "converted": 47000,
      "confidence": "2027-01-02 核對同款主商品售價及購買條件",
      "basis": "retailer_current",
      "note": "老王電器 65 吋單台 NT$47,000，含標準安裝及舊機回收。約 3 至 7 天，實際交期以門市回覆為準。未計入登入後的個人優惠。"
    },
    "installation": {
      "status": "included_basic",
      "note": "標準安裝含一般搬運定位，可回收同址同類同數量舊機。壁掛另計，無電梯每層 100 至 200 元，偏遠地區加收 500 元起，吊車等特殊施工另詢。"
    },
    "image": "https://www.unbox.tw/wp-content/uploads/norm_237907.jpg",
    "buyUrl": "https://www.unbox.tw/product/%e3%80%90%e5%a4%8f%e6%99%ae%e3%80%9165%e5%9e%8b-aquos-xled%e7%b3%bb%e5%88%97-%e8%81%af%e7%b6%b2%e9%a1%af%e7%a4%ba%e5%99%a8-4t-c65hu8500x",
    "buyLabel": "老王電器",
    "specs": [
      "65 吋 4K（3840 x 2160）Xtreme Mini LED",
      "原生 144Hz；X7 AI 影像處理器與 Deep Chroma QD",
      "HDR10、HLG、Dolby Vision IQ",
      "Google TV；手機投影：Google Cast（Chromecast built-in）、Miracast",
      "HDMI x 4（含 eARC）；喇叭輸出 40W",
      "尺寸：不含底座 寬 144.78 x 深 6.96 x 高 83.5 cm；含底座 寬 144.78 x 深 33 x 高 89.3 cm",
      "重量：不含底座 21.3 kg；含底座 26.8 kg",
      "額定消耗功率：315W"
    ],
    "description": "看電影的客廳白天和晚上光線差很多，這台 65 吋 Mini LED 支援 Dolby Vision IQ。原生 144Hz 也適合接電腦玩高速遊戲。",
    "descriptionSources": [
      "https://tw.sharp/products/4t-c65hu8500x",
      "https://www.unbox.tw/product/%e3%80%90%e5%a4%8f%e6%99%ae%e3%80%9165%e5%9e%8b-aquos-xled%e7%b3%bb%e5%88%97-%e8%81%af%e7%b6%b2%e9%a1%af%e7%a4%ba%e5%99%a8-4t-c65hu8500x"
    ],
    "pros": [
      "Xtreme Mini LED、量子點廣色域與 144Hz 規格完整",
      "Google Cast 與 Miracast 都有官方明示，手機投影選擇完整",
      "通路提供標準安裝、同類舊機回收與原廠報修協助"
    ],
    "cons": [
      "機身含底座 26.8 kg，搬運與壁掛應至少兩人並核對牆體承重",
      "壁掛架與特殊施工不在標準基本安裝範圍",
      "尚未查到明確上市日期"
    ],
    "bestFor": "想在 65 吋級距比較 Mini LED、144Hz 遊戲與 Google TV，並重視台灣公司貨安裝售後的客廳使用者。",
    "recommendation": "適合白天看球賽、晚上看電影或接電腦玩遊戲的客廳。想用 4K 144Hz，請先確認顯示卡與線材支援，壁掛另估施工費。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 42900,
      "currency": "TWD",
      "converted": 42900,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPADO2-A900JNY07",
      "sourceTitle": "Lowcast 比價趨勢：PChome SHARP 夏普 AQUOS XLED HU8500X Series 65吋4K智慧聯網電視 4T-C65HU8500X",
      "evidenceSnippet": "Lowcast 同刊登 DPADO2-A900JNY07 逐日價格於 2026-11-14 收在 NT$42,900。同日 PChome 同 SKU 原商品公開價格相同，API Qty 2。",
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
          "query": "site:reddit.com \"SHARP 4T-C65HU8500X\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SHARP%204T-C65HU8500X%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SHARP 4T-C65HU8500X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SHARP%204T-C65HU8500X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SHARP 4T-C65HU8500X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SHARP%204T-C65HU8500X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SHARP 4T-C65HU8500X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SHARP%204T-C65HU8500X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SHARP 4T-C65HU8500X\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SHARP%204T-C65HU8500X%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 91,
    "voltage": "110V／60Hz 台灣公司貨；額定消耗功率 315W",
    "warranty": "老王電器提供原廠公司貨。台灣夏普電視整機保固 2 年，符合資格的新品完成原廠註冊後延至 3 年，請保留保證書與購買憑證。",
    "tags": [
      "65吋",
      "Mini LED",
      "144Hz",
      "Google TV",
      "Chromecast",
      "Miracast"
    ]
  },
  {
    "id": "tv-samsung-qn80h-65",
    "category": "tv",
    "rank": 36,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "QA65QN80HAXXZW",
    "name": "65 型 QN80H Neo QLED 4K Vision AI 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 38900,
      "converted": 38900,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "PChome 24h QA65QN80HAXXZW 單件 NT$38,900。含桌上型基本安裝（拆箱、定位及裝機），壁掛、偏遠運費及特殊搬運另確認。未扣點數、個人券或刷卡回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "含桌上型基本安裝（拆箱、定位及裝機），壁掛、偏遠運費及特殊搬運另確認。"
    },
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/qa65qn80haxxzw/gallery/tw-qled-tv-qa65qn80haxxzw-----neo-qled-qn--h--k-samsung-vision-ai--------------titanium-black-552632420?$1164_776_PNG$",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPADEW-A900K2UMH",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "65 吋 Neo QLED Mini LED；4K 解析度、最高 144Hz",
      "HDMI 4 組皆支援 4K 144Hz；含 eARC、USB-A 2 組",
      "Wi-Fi 6E、Bluetooth 5.3；手機投影：Apple AirPlay、Google Cast",
      "尺寸：不含底座 寬 144.29 x 深 5.2 x 高 83.12 cm；含底座 寬 144.29 x 深 25.68 x 高 86.71 cm",
      "重量：不含底座 17.2 kg；含底座 17.6 kg",
      "VESA：400 x 300 mm；寬／窄兩種桌架間距可調",
      "電源：AC 100–240V／50–60Hz"
    ],
    "description": "電視櫃較窄，又想擺 65 吋 Mini LED，這台有兩種腳座間距可選。四組 HDMI 都支援最高 4K 144Hz，電腦和主機接哪一組都方便。",
    "descriptionSources": ["https://www.samsung.com/tw/tvs/qled-tv/qn80h-65-inch-neo-qled-4k-mini-led-smart-tv-qa65qn80haxxzw/", "https://24h.pchome.com.tw/prod/DPADEW-A900K2UMH"],
    "pros": [
      "四組 HDMI 全數支援 4K 144Hz，多主機與電競 PC 接線彈性高",
      "Apple AirPlay、Google Cast、Wi-Fi 6E 與 eARC 連線規格完整",
      "台灣官方 exact-model 尺寸、重量、電力與官方在台發表日期證據齊全"
    ],
    "cons": [
      "Mini LED 光暈與黑位表現仍須依觀影環境實機比較，不能等同 OLED",
      "壁掛與特殊施工不在已證明的基本安裝範圍"
    ],
    "bestFor": "同時接遊戲主機與電競 PC、重視 4K 144Hz、多 HDMI、AirPlay／Google Cast，又不想承擔 OLED 烙印疑慮的家庭。",
    "recommendation": "65 吋 Mini LED 遊戲平衡推薦：四組 144Hz HDMI 與完整投影協定形成明確比較價值；購前可對照卡片現價與已驗證史低。",
    "releaseDate": "2026-06-08",
    "historicalLow": {
      "status": "found",
      "amount": 38900,
      "currency": "TWD",
      "converted": 38900,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPADO2-A900K4NKW",
      "sourceTitle": "Samsung QA65QN80HAXXZW 原商品頁",
      "evidenceSnippet": "2026-12-06 原商品主標題：QA65QN80HAXXZW Neo QLED 4K Vision AI 智慧顯示器 送除濕機；PChome DPADO2-A900K4NKW 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 2；採公開價 NT$38,900。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-06",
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
          "query": "site:reddit.com \"Samsung QA65QN80HAXXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20QA65QN80HAXXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung QA65QN80HAXXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20QA65QN80HAXXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 92,
    "voltage": "官方規格 AC 100–240V／50–60Hz，適用台灣 110V／60Hz",
    "warranty": "Samsung 台灣公司貨；PChome exact-model 新品頁標示原廠 2 年保固，依原廠條款與保證書",
    "tags": [
      "65吋",
      "Neo QLED",
      "Mini LED",
      "144Hz",
      "AirPlay",
      "Google Cast"
    ]
  },
  {
    "id": "tv-sony-xr80m2-65",
    "category": "tv",
    "rank": 37,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Sony",
    "model": "Y-65XR80M2",
    "name": "BRAVIA 8 II 65 型 QD-OLED 4K Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 114900,
      "converted": 114900,
      "confidence": "2026-10-24 人工核對 store.sony.com.tw 同型號與所選版本公開價 TWD 114900，可下單；未扣會員、信用卡或點數。",
      "basis": "retailer_current"
    },
    "installation": {
      "status": "included_basic",
      "note": "Sony Store exact-model 頁連到全系列電視精緻安裝說明，包含專人約送、開箱定位、隨附配件安裝／連接、頻道設定、功能測試、操作說明、包材與舊機回收；不含壁掛等特殊安裝方式。"
    },
    "image": "https://sony.scene7.com/is/image/sonyglobalsolutions/TVFY25_BRAVIA8II_Primary_image?$primaryshotPreset$&fmt=png-alpha",
    "buyUrl": "https://store.sony.com.tw/product/Y-65XR80M2",
    "buyLabel": "Sony Store 台灣官方購物網站",
    "specs": [
      "65 吋 QD-OLED；4K（3840 x 2160）、原生 120Hz",
      "XR 認知智慧處理器；XR TRILUMINOS Max、XR Contrast Booster 25",
      "HDR10、HLG、Dolby Vision；IMAX Enhanced 與 Studio Calibrated 模式",
      "HDMI 4 組；HDMI 3／4 支援 4K120／VRR／ALLM，eARC 僅 HDMI 3；支援 SBTM",
      "Google TV；手機投影：Apple AirPlay、Chromecast built-in",
      "尺寸：不含底座 約 寬 144.3 x 深 3.4 x 高 83.0 cm；含底座（外部）約 寬 144.3 x 深 33.9 x 高 84.4 cm",
      "重量：不含底座 約 22.9 kg；含底座 約 24.2 kg",
      "電源：AC 110V／60Hz；待機耗電 0.5W"
    ],
    "description": "同時接聲霸和遊戲機時，這台 65 吋 QD-OLED 可把 HDMI 3 留給 eARC 聲霸，主機接 HDMI 4，仍能使用 4K 120Hz 和 VRR。",
    "descriptionSources": ["https://www.sony.com.tw/zh/electronics/support/televisions-projectors-monitors/y-65xr80m2/specifications", "https://store.sony.com.tw/product/Y-65XR80M2"],
    "pros": [
      "QD-OLED、XR 原色顯示 Max 與 XR 對比增強 25 兼顧黑位、色彩體積與電影調校",
      "Dolby Vision、Apple AirPlay、Chromecast built-in 與 Wi-Fi 6E 規格完整",
      "台灣官方 exact-model 現售、110V／60Hz、尺寸重量與 24 個月保固證據齊全"
    ],
    "cons": [
      "65 吋入手門檻高",
      "VRR 集中於 HDMI 3／4，多台高頻寬遊戲設備需先規劃連接埠",
      "比價時須另核對是否含壁掛架與到府安裝"
    ],
    "bestFor": "重視電影色彩、OLED 黑位、Sony 影像處理與台灣官方售後，且可接受高階 65 吋預算的家庭劇院使用者。",
    "recommendation": "高階 QD-OLED 補充推薦：相較既有 BRAVIA 8，8 II 的 QD-OLED 與更新 XR 調校形成實質差異；若不急，可等接近同型號歷史低價再入手。",
    "releaseDate": "2025",
    "historicalLow": {
      "status": "found",
      "amount": 97665,
      "currency": "TWD",
      "converted": 97665,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1289030741&cgp=97665",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 Sony Y-65XR80M2 65 吋 BRAVIA 8 II 顯示器",
      "evidenceSnippet": "Yahoo 購物中心 Sony Y-65XR80M2 65 吋 BRAVIA 8 II 顯示器（品號 12258420）。LBJ 價格歷史顯示，2026-11-14 的最低價為 NT$97,665。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "限 65 吋第二代 QD-OLED 單機，不計搭售音響的組合價。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-01",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Sony Y-65XR80M2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20Y-65XR80M2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony Y-65XR80M2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20Y-65XR80M2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony Y-65XR80M2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20Y-65XR80M2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        }
      ]
    },
    "score": 93,
    "voltage": "Sony 台灣官方規格明示 AC 110V／60Hz",
    "warranty": "Sony Store 台灣官方購物網站標示保固 24 個月",
    "tags": [
      "65吋",
      "QD-OLED",
      "120Hz",
      "Dolby Vision",
      "Google TV",
      "AirPlay",
      "Chromecast"
    ]
  },
  {
    "id": "tv-sony-xr70m2-65",
    "category": "tv",
    "rank": 38,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Sony",
    "model": "Y-65XR70M2",
    "name": "BRAVIA 7 II 65 型 True RGB LED 4K Google TV 顯示器",
    "price": {
      "currency": "TWD",
      "amount": 66900,
      "converted": 66900,
      "confidence": "2026-10-24 人工核對 store.sony.com.tw 同型號與所選版本公開價 TWD 66900，可下單；未扣會員、信用卡或點數。",
      "basis": "retailer_current"
    },
    "installation": {
      "status": "not_stated",
      "note": "Sony Store exact-model 頁未在商品主頁明示本款安裝內容；桌上擺放、壁掛、特殊牆面與舊機回收範圍應於下單前確認。"
    },
    "image": "https://sony.scene7.com/is/image/sonyglobalsolutions/TVFY26_B7II_Primary_image?$primaryshotPreset$&fmt=png-alpha",
    "buyUrl": "https://store.sony.com.tw/product/Y-65XR70M2",
    "buyLabel": "Sony Store 台灣官方購物網站",
    "specs": [
      "65 吋 True RGB LED 區域控光；4K（3840 x 2160）、原生 120Hz",
      "XR 認知智慧處理器；RGB Backlight Master Drive Pro、RGB TRILUMINOS Max、XR Contrast Booster 20",
      "HDR10、HLG、Dolby Vision；IMAX Enhanced 與 Studio Calibrated 模式",
      "HDMI 4 組；HDMI 3／4 支援 4K120／VRR，HDMI 3 支援 eARC；支援 ALLM／SBTM",
      "Google TV；手機投影：Apple AirPlay、Chromecast built-in；Wi-Fi 6E",
      "音效：40W、4 單體；Dolby Atmos、DTS:X、Acoustic Center Sync、Voice Zoom 3",
      "尺寸：不含底座 寬 144.7 x 深 5.5 x 高 82.7 cm；含底座 寬 144.7 x 深 34.1 x 高 90.7 cm",
      "重量：不含底座 26.6 kg；含底座 30.7 kg",
      "電源：AC 110V／60Hz；待機耗電 0.5W；VESA 300 x 300 mm"
    ],
    "description": "常遇到背景配樂蓋過台詞，這台 65 吋 BRAVIA 7 II 可用 Voice Zoom 3 調整人聲。看電影時也能用 RGB 分區背光呈現夜景明暗。",
    "descriptionSources": ["https://store.sony.com.tw/product/spec/8a818bc39ea52e9f019ea5fcfbe803be", "https://store.sony.com.tw/product/Y-65XR70M2"],
    "pros": [
      "True RGB LED、RGB Backlight Master Drive Pro 與 XR 對比增強 20 形成新世代實質差異",
      "Dolby Vision、Apple AirPlay、Chromecast built-in、Wi-Fi 6E 與 4K120 規格完整",
      "台灣官方 exact-model 現售、110V／60Hz、尺寸重量與 24 個月保固證據齊全"
    ],
    "cons": [
      "入手門檻高於保留的 BRAVIA 7 舊款",
      "4K120／VRR 集中於 HDMI 3／4，多台高頻寬設備需先規劃連接埠",
      "比價時須另核對是否含壁掛架與到府安裝"
    ],
    "bestFor": "重視高亮度 HDR、色彩純度、Sony 影像處理與台灣官方售後，又希望避開 OLED 使用顧慮的主客廳。",
    "recommendation": "True RGB LED 新世代補充推薦：影像背光技術與連線規格具明確差異；若預算優先，保留的 BRAVIA 7 舊款仍值得比價。",
    "score": 92,
    "voltage": "Sony 台灣官方規格明示 AC 110V／60Hz",
    "warranty": "Sony Store 台灣官方購物網站標示保固 24 個月",
    "tags": [
      "2026 新世代",
      "65吋",
      "True RGB LED",
      "120Hz",
      "Dolby Vision",
      "Google TV",
      "AirPlay",
      "Chromecast"
    ],
    "releaseDate": "2026-06-17",
    "historicalLow": {
      "status": "found",
      "amount": 55661,
      "currency": "TWD",
      "converted": 55661,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1284150623&cgp=56358",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 Sony Y-65XR70M2 65 吋 BRAVIA 7 II 顯示器",
      "evidenceSnippet": "Yahoo 購物中心 Sony Y-65XR70M2 65 吋 BRAVIA 7 II 顯示器（品號 12159451）。LBJ 價格歷史顯示，2026-11-04 的最低價為 NT$55,661。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "採 65 吋第二代含標準安裝版，壁掛施工另核。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-02",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Sony Y-65XR70M2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20Y-65XR70M2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony Y-65XR70M2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20Y-65XR70M2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony Y-65XR70M2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20Y-65XR70M2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        }
      ]
    }
  },
  {
    "id": "tv-samsung-s90h-65",
    "category": "tv",
    "rank": 39,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "QA65S90HAEXZW",
    "name": "65 型 S90H OLED 4K Samsung Vision AI 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 65900,
      "converted": 65900,
      "confidence": "2026-12-01 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-01 Yahoo購物中心同QA65S90HAEXZW公開價NT$65,900，未另扣個人券、點數與信用卡回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "Yahoo購物中心自營 exact-model 頁明示含桌上型基本安裝；壁掛、特殊牆面、樓層搬運與偏遠地區等追加費用需另向通路確認。"
    },
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/qa65s90haexzw/gallery/tw-oled-tv-qa65s90haexzw-oled-s--h--k-samsung-vision-ai--------------graphite-551951611?$1164_776_PNG$",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12124522",
    "buyLabel": "Yahoo購物中心自營｜含桌上型基本安裝",
    "specs": [
      "尺寸：不含底座 寬 144.43 x 深 3.99 x 高 83.17 cm；含底座 寬 144.43 x 深 26.52 x 高 89.67 cm",
      "重量：不含底座 19.1 kg；含底座 20.4 kg",
      "65 吋 4K OLED 自體發光；3840 x 2160、最高 165Hz VRR",
      "抗反光真星黑面板；NQ4 AI 第三代高效處理器、OLED HDR+、HDR10+",
      "遊戲：ALLM、VRR、AMD FreeSync Premium Pro、NVIDIA G-SYNC Compatible",
      "HDMI 4 組皆最高支援 4K 165Hz；eARC、USB-A 2 組",
      "Wi-Fi 6E、Bluetooth 5.3；手機投影：Smart View、Apple AirPlay、Google Cast",
      "2.1 聲道 40W；Dolby Atmos",
      "One UI Tizen；SmartThings／Matter、多重視窗最多 2 視窗",
      "VESA 300 x 200 mm；電源 AC 100–240V／50–60Hz"
    ],
    "description": "客廳同時接兩台電競電腦，這台 65 吋抗反光 OLED 的四組 HDMI 都支援最高 4K 165Hz，也能搭配相容的 AMD 或 NVIDIA 顯示卡同步畫面。",
    "descriptionSources": ["https://www.samsung.com/tw/tvs/oled-tv/s90h-65-inch-4k-smart-tv-qa65s90haexzw/", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12124522"],
    "pros": [
      "OLED 黑位、最高 165Hz VRR 與四組高頻寬 HDMI 適合電影與遊戲",
      "AirPlay、Google Cast、SmartThings／Matter 與 Wi-Fi 6E 連線完整",
      "台灣自營 exact-model 現售、基本安裝與兩年到府保固證據齊全"
    ],
    "cons": [
      "價格高於保留的 S90F 舊款",
      "OLED 長時間固定畫面仍需注意面板保護與使用習慣",
      "尚未查到明確上市日期"
    ],
    "bestFor": "重視 OLED 黑位、最高 165Hz 遊戲、抗反光與智慧家庭整合的高階客廳。",
    "recommendation": "2026 OLED 遊戲補充推薦：S90H 的 165Hz、抗反光與新版 AI 平台具明確世代差異；預算優先者仍可比較保留的 S90F。",
    "score": 92,
    "voltage": "Samsung 台灣官方規格 AC 100–240V／50–60Hz，適用台灣 110V／60Hz",
    "warranty": "Samsung 台灣官方保固頁：電視／智慧顯示器主體 24 個月到府服務；遙控器 12 個月",
    "tags": [
      "2026 新世代",
      "65吋",
      "OLED",
      "165Hz",
      "AirPlay",
      "Google Cast"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 65900,
      "currency": "TWD",
      "converted": 65900,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12124522",
      "sourceTitle": "Yahoo 購物中心｜Samsung QA65S90HAEXZW 65 型，含基本安裝",
      "evidenceSnippet": "2026-12-01、2026-12-16 在 Yahoo 自營賣場 12124522、商品 40212628 查得 Samsung QA65S90HAEXZW（65 型，含基本安裝）的單件公開價為 NT$65,900，當時可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-17",
      "note": "採同一刊登可查的歷次新品單件價。未計入個人券、點數、信用卡回饋或贈品價值。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-02",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Samsung QA65S90HAEXZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20QA65S90HAEXZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung QA65S90HAEXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20QA65S90HAEXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung QA65S90HAEXZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20QA65S90HAEXZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        }
      ]
    }
  },
  {
    "id": "tv-hisense-u7q-65",
    "category": "tv",
    "rank": 40,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Hisense",
    "model": "65U7Q",
    "name": "65 型 U7Q ULED MiniLED 4K VIDAA 智慧顯示器",
    "price": {
      "currency": "TWD",
      "amount": 33999,
      "converted": 33999,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-15 Costco好市多同65U7Q公開單品價NT$33,999（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "installation": {
      "status": "not_stated",
      "note": "Costco exact-model 主商品頁明示含運與到府保固收送，但未明示桌上型／基本安裝；不得把配送或舊機回收推定為安裝。"
    },
    "image": "https://www.hisense.com.tw/wp-content/uploads/2025/08/65U7Q_3Y.jpeg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/60-69-TVs/Hisense-65-inch-4K-Mini-LED-QLED-Voice-Control-AI-Smart-Monitor-SolarCell-Remote-65U7Q/p/155012",
    "buyLabel": "Costco 好市多",
    "specs": [
      "尺寸：不含底座 寬 144.6 x 深 7.5 x 高 83.7 cm；含底座 寬 144.6 x 深 32.6 x 高 89.6 cm",
      "重量：不含底座 19.6 kg；含底座 20.7 kg",
      "65 吋 ULED MiniLED 4K；3840 x 2160、8bit + FRC、560 區控光",
      "HDR 2,000 nits；Quantum Dot、黑曜屏 Pro、Hi-View Engine Pro AI",
      "原生 165Hz Game Mode；HSR 288、VRR、ALLM、AMD FreeSync Premium",
      "Dolby Vision／Dolby Atmos；內建重低音、2.1.2 聲道",
      "VIDAA 智慧平台；手機投影：Apple AirPlay 2",
      "HDMI 4 組；USB 2.0 x 1、USB 3.0 x 1；光纖、耳機與 LAN",
      "此機種不含數位／類比調諧器",
      "電源：AC 100–240V／50–60Hz；最大 240W、待機低於 0.5W"
    ],
    "description": "想用 65 吋 Mini LED 玩遊戲又不想外接重低音，這台有 560 區控光、165Hz 遊戲模式和內建低音單體。收看無線台需另接視訊盒。",
    "descriptionSources": ["https://www.hisense.com.tw/wp-content/uploads/2025/08/65-75-U7Q-qGuide.pdf", "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/60-69-TVs/Hisense-65-inch-4K-Mini-LED-QLED-Voice-Control-AI-Smart-Monitor-SolarCell-Remote-65U7Q/p/155012"],
    "pros": [
      "560 區 MiniLED、原生 165Hz 與 FreeSync Premium 兼顧 HDR 與遊戲",
      "Dolby Vision、AirPlay 2 與內建 2.1.2 聲道規格完整",
      "台灣 exact-model 現售、三年原廠保固與官方尺寸重量證據齊全"
    ],
    "cons": [
      "VIDAA App 生態與操作習慣需先確認",
      "Costco 頁只證明含運，未明示基本安裝",
      "比價時須另核對是否含壁掛架與到府安裝"
    ],
    "bestFor": "想在中高階預算取得高亮度 MiniLED、165Hz 遊戲與內建較完整音效的家庭。",
    "recommendation": "MiniLED 遊戲性價比補充推薦：U7Q 的 165Hz、560 區控光與 2.1.2 聲道具明確世代差異；仍可和保留的 U7N 比價。",
    "score": 90,
    "voltage": "Hisense 台灣官方快速指南明示 AC 100–240V／50–60Hz，適用台灣 110V／60Hz",
    "warranty": "Hisense 台灣官方頁：購買 30 日內上傳發票，購買日起 36 個月原廠保固；未登錄則自出廠日起算 36 個月",
    "tags": [
      "新世代",
      "65吋",
      "MiniLED",
      "165Hz",
      "Dolby Vision",
      "AirPlay 2"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 30600,
      "currency": "TWD",
      "converted": 30600,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1278700047&cgp=32400",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 Hisense 65U7Q 65 吋 MiniLED 顯示器",
      "evidenceSnippet": "Yahoo 購物中心 Hisense 65U7Q 65 吋 MiniLED 顯示器（品號 12098932）。LBJ 價格歷史顯示，2026-09-15 的最低價為 NT$30,600。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "只計 65 吋 165Hz 款，排除 U7N 與其他尺寸。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-02",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Hisense 65U7Q\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Hisense%2065U7Q%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Hisense 65U7Q\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Hisense%2065U7Q%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Hisense 65U7Q\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Hisense%2065U7Q%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        }
      ]
    }
  },
  {
    "id": "tv-benq-s65-960",
    "category": "tv",
    "rank": 41,
    "budget": "mid",
    "channel": "tw",
    "brand": "BenQ",
    "model": "S65-960",
    "name": "65 型 S-960 Mini LED 量子點 144Hz 遊戲 Google TV",
    "price": {
      "currency": "TWD",
      "amount": 39900,
      "converted": 39900,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome S65-960 品號公開折扣價 NT$39,900。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "PChome頁提供快速安裝選項，但本次可讀文字未明確分清39900是否含基本桌上安裝；壁掛架、壁掛施工、特殊牆面、樓層搬運及舊架拆卸需由通路另確認。"
    },
    "image": "https://cs-a.ecimg.tw/items/DPAD0OA900JIZTK/000001_1766126599.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAD0O-A900JIZTK",
    "buyLabel": "PChome",
    "specs": [
      "65 吋 Mini LED 量子點 LCD／4K UHD 3840 x 2160",
      "更新率：最高 144Hz；HDMI 1／2支援4K 120／144Hz，HDMI 3／4最高4K 60Hz",
      "HDR：HDR10／HLG／Dolby Vision IQ；AI微距控光與AI光動態演算2.0",
      "遊戲：VRR／ALLM／FreeSync Premium／Game Zone 2.0",
      "系統：Google TV；記憶體4GB／儲存64GB",
      "手機投影：Chromecast／螢幕鏡射；官方未標示AirPlay",
      "連接：HDMI 2.1 x 4；HDMI 2支援eARC；Wi-Fi 2.4／5／6GHz、Bluetooth 5",
      "音效：2.1.2聲道65W，含15W重低音與兩顆10W向上發聲單體；Dolby Atmos",
      "供電／功率：110V～50／60Hz；最大消耗功率269W",
      "尺寸：不含底座 寬 144.55 x 深 6.59 x 高 83.92 cm；含底座 寬 144.55 x 深 35.2 x 高 87.58 cm",
      "重量：不含底座 21.8 kg；含底座 22.7 kg",
      "腳座佔地：寬128.39 x 深35.2 cm；搬運與安裝建議兩人操作"
    ],
    "description": "把電腦和聲霸接到這台 65 吋 Mini LED，建議電腦用 HDMI 1 跑 4K 144Hz，聲霸用 HDMI 2 的 eARC，其餘兩組可留給 60Hz 設備。",
    "descriptionSources": [
      "https://www.benq.com/zh-tw/tv/miniled/s65-960/spec.html",
      "https://24h.pchome.com.tw/prod/DPAD0O-A900JIZTK"
    ],
    "pros": [
      "4K144Hz、VRR與ALLM，適合PS5與PC遊戲",
      "65W 2.1.2內建音響及Google TV串流整合",
      "台灣官方面板與機身三年保固"
    ],
    "cons": [
      "只有HDMI1／2支援4K120／144Hz，eARC共用HDMI2",
      "腳架寬128.39cm、深35.2cm，窄電視櫃需先量測",
      "Mini LED明暗交界仍受控光演算法影響；AirPlay未獲官方明示"
    ],
    "bestFor": "想以約四萬元整合65吋高更新率遊戲、串流與較完整內建音響的家庭。",
    "recommendation": "遊戲推薦：高更新率輸入與天空聲道配置完整，先核對電視櫃腳架空間及eARC埠位。",
    "releaseDate": "2025-12-22",
    "score": 89,
    "voltage": "110V～50／60Hz；台灣市電相容",
    "warranty": "台灣合法通路購買：面板與機身3年；隨機遙控器3個月。26吋以上提供到府服務，偏遠／離島與壁掛拆裝有範圍限制。",
    "tags": [
      "Mini LED",
      "量子點",
      "4K144Hz",
      "Google TV",
      "台灣公司貨",
      "遊戲推薦"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-07",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"S65-960\" 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22S65-960%22%20%E5%95%8F%E9%A1%8C",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"S65-960\" 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22S65-960%22%20%E5%95%8F%E9%A1%8C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "historicalLow": {
      "status": "found",
      "amount": 36180,
      "currency": "TWD",
      "converted": 36180,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1272988742&cgp=38165",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 BenQ S65-960 65 吋 Mini LED 顯示器",
      "evidenceSnippet": "Yahoo 購物中心 BenQ S65-960 65 吋 Mini LED 顯示器（品號 12039930）。LBJ 價格歷史顯示，2026-10-17 的最低價為 NT$36,180。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "採 65 吋 144Hz 主機，排除其他尺寸與套組。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DPAD0O-A900JIZTK",
      "value": 4.1,
      "count": 7,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "tv-lg-65mrgb86bta",
    "category": "tv",
    "rank": 42,
    "budget": "premium",
    "channel": "tw",
    "brand": "LG",
    "model": "65MRGB86BTA",
    "name": "65 吋 Mini RGB evo AI 4K 智慧顯示器 86系列",
    "price": {
      "currency": "TWD",
      "amount": 48300,
      "converted": 48300,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 65MRGB86BTA 單件 NT$48,300。含基本安裝。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
    },
    "installation": {
      "status": "included_basic",
      "note": "Yahoo 自營標示含基本安裝，舊機回收、壁掛、架材與樓層搬運加價需另確認。"
    },
    "image": "https://www.myfone.com.tw/website_twmf/uploads_product/website_1088/037/668/ECP0108803766894_1_21078722.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12191684",
    "buyLabel": "Yahoo 購物中心自營",
    "specs": [
      "65 吋 Mini RGB evo LCD／4K Ultra HD 3840 x 2160",
      "顯色：RGB Primary Color Pro；DCI-P3與Adobe RGB雙色域100%認證",
      "技術：Tandem LED多層RGB色彩層；此Mini RGB款未搭載R晶片LED，LED晶片並非獨立驅動",
      "更新率：原生120Hz；VRR最高144Hz；HDMI支援4K120fps",
      "影像處理：α8第三代AI 4K影音處理晶片；Dolby Vision／HDR10／HLG",
      "遊戲：ALLM／AMD FreeSync Premium／HGIG／遊戲最佳化選單",
      "手機投影：Apple AirPlay／Google Cast；LG ThinQ手機遙控",
      "系統：webOS 26；Apple Home相容",
      "連接：HDMI x 3（4K120／eARC／VRR／ALLM／QMS／QFT）；HDMI 2支援eARC",
      "供電／功率：AC110–240V、50–60Hz；待機低於0.5W；最大消耗功率官方頁未標示",
      "尺寸：不含底座 寬 145.6 x 深 4.99 x 高 84.6 cm；含底座 寬 145.6 x 深 28.5 x 高 92.8／89.1 cm",
      "重量：不含底座 22.8 kg；含底座 26.6 kg",
      "安裝：底座寬44 x 深28.5 cm；VESA 300 x 200mm；底座高度依選定配置確認"
    ],
    "description": "電視櫃中央的檯面空間有限，這台 65 吋 Mini RGB 的底座寬 44、深 28.5 公分。可用 AirPlay 或 Google Cast 把手機照片放大給全家看。",
    "descriptionSources": [
      "https://www.lg.com/tw/tv-soundbars/mini-rgb-evo/65mrgb86bta/",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12191684"
    ],
    "pros": [
      "支援AirPlay和Google Cast，手機投影選擇完整",
      "原生120Hz、VRR144Hz及Dolby Vision，兼顧遊戲與影音",
      "雙色域100%認證，含標準安裝及台灣官方售後"
    ],
    "cons": [
      "Mini RGB此款不具獨立RGB LED驅動，需辨清與Micro RGB的差異",
      "通路標準安裝未涵蓋所有壁掛或特殊搬運，需先確認現場加價",
      "最高144Hz需相容VRR輸入；底座雙高度會影響櫃內空間"
    ],
    "bestFor": "重視手機投影、色彩與120Hz遊戲，並希望含基本安裝的65吋客廳家庭。",
    "recommendation": "色彩與連線推薦：適合比較OLED以外的高色域LCD；依官方Mini RGB規格評估，先確認安裝高度。",
    "releaseDate": "2026-07-08",
    "score": 88,
    "voltage": "AC110–240V、50–60Hz；台灣市電相容",
    "warranty": "LG台灣LCD／LED智慧顯示器整機2年、主機板與面板2年；依發票及官方保固除外條款，特殊拆卸/搬運另計。",
    "tags": [
      "Mini RGB",
      "4K120Hz",
      "VRR144Hz",
      "AirPlay",
      "Google Cast",
      "台灣公司貨"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-07",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"65MRGB86BTA\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%2265MRGB86BTA%22",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"65MRGB86BTA\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%2265MRGB86BTA%22",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "historicalLow": {
      "status": "found",
      "amount": 47334,
      "currency": "TWD",
      "converted": 47334,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1285580390&cgp=47334",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 LG 65MRGB86BTA 65 吋 Mini RGB evo 顯示器",
      "evidenceSnippet": "Yahoo 購物中心 LG 65MRGB86BTA 65 吋 Mini RGB evo 顯示器（品號 12191684）。LBJ 價格歷史顯示，2026-12-12 的最低價為 NT$47,334。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "採含基本安裝的 65 吋 86 系列，不含特殊施工。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    }
  },
  {
    "id": "tv-tcl-75x11l",
    "category": "tv",
    "rank": 43,
    "budget": "premium",
    "channel": "tw",
    "brand": "TCL",
    "model": "75X11L",
    "name": "75 吋 X11L SQD-Mini LED 4K Google TV 旗艦顯示器",
    "price": {
      "currency": "TWD",
      "amount": 156741,
      "converted": 156741,
      "confidence": "2027-01-01 Yahoo 主商品單件優惠與約配條件",
      "note": "Yahoo 自營單台 NT$164,990，95 折至 2027-01-04 07:59:59（台灣時間），折後 NT$156,741。不含視訊盒，未計個人券或刷卡回饋。",
      "basis": "retailer_current"
    },
    "installation": {
      "status": "included_basic",
      "note": "含基本配送、桌上安裝及舊機回收，通常在 3 至 7 個工作天內聯繫約配。隨附掛架不代表含壁掛施工，偏遠地區及樓層搬運可能加價。"
    },
    "image": "https://www.tcl-shop.com.tw/upload/products/26041011195000000001.webp",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12177123",
    "buyLabel": "Yahoo 購物中心（含桌上基本安裝）",
    "specs": [
      "75 吋 SQD-Mini LED／4K UHD 3840 x 2160；WHVA 2.0 Ultra 面板",
      "背光：11,520 區精準控光；官方HDR峰值亮度9000 nits（測試值）",
      "更新率：原生144Hz；官方標示VRR 48–288Hz／DLG288Hz，最高模式需相容訊源且不等於4K288Hz",
      "影像：TSR AiPQ；Dolby Vision IQ／Dolby Vision／HDR10+／HDR10／HLG",
      "音效：Audio by Bang & Olufsen；Dolby Atmos／DTS Virtual:X",
      "手機投影：AirPlay 2／Google Cast／Chromecast／Miracast",
      "系統：Google TV；Google Assistant語音控制",
      "連接：HDMI 2.1 x 4、eARC／ARC；USB x 3；RJ45 x 1；Wi-Fi 6／Bluetooth 5.4",
      "供電／功率：AC100–240V、50/60Hz、4.8A；480W；待機低於0.5W",
      "尺寸：不含底座 寬 165.8 x 深 2.4 x 高 97.9 cm；含底座 寬 165.8 x 深 38 x 高 102.4 cm",
      "重量：整機淨重 40.5 kg",
      "安裝：標準VESA 600 x 400mm；另有官方隨附貼牆掛架1200mm孔距，須依牆體與施工條件核對",
      "隨附：遙控器、電池、電源線、底座、底座螺絲、操作手冊及保修卡"
    ],
    "description": "喜歡看夜空煙火或太空電影，75 吋 X11L 以 11,520 區背光分別控制明暗。內建 Google TV，還可用語音搜尋想看的影片。",
    "descriptionSources": [
      "https://www.tcl-shop.com.tw/item/209/75%E5%90%8B%20X11L%20%E9%A0%82%E7%B4%9A%20SQD-Mini%20LED%20%E9%87%8F%E5%AD%90%E6%99%BA%E8%83%BD%E9%80%A3%E7%B6%B2%E6%B6%B2%E6%99%B6%E9%A1%AF%E7%A4%BA%E5%99%A8/?W=Search",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12177123"
    ],
    "pros": [
      "75吋11520區背光與原生144Hz，提供高階大畫面選項",
      "AirPlay 2、Google Cast與Miracast投影選擇完整",
      "台灣通路新品，含桌上基本安裝與原廠 3 年保固"
    ],
    "cons": [
      "價格高，與已收錄65C8L屬不同尺寸與預算帶",
      "整機40.5kg，須先核對搬運路徑、櫃體與壁掛承重",
      "官方未分列無底座重量；HDR亮度及最高刷新率依測試/輸入條件而異",
      "賣場 HDMI 欄位與台灣原廠規格不一致，接多台遊戲主機前請確認端子配置"
    ],
    "bestFor": "預算充足、希望75吋高階Mini LED與完整手機投影的大客廳或遊戲家庭。",
    "recommendation": "高階大畫面推薦：比較75吋旗艦SQD-Mini LED與同預算OLED；先量好機身、含底座深度與搬運路徑。",
    "releaseDate": "2026-05-13",
    "historicalLow": {
      "status": "found",
      "amount": 148491,
      "currency": "TWD",
      "converted": 148491,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPADT3-A900K7NOX",
      "sourceTitle": "Lowcast 比價趨勢：PChome TCL 官方旗艦館 75吋 X11L 頂級 SQD-Mini LED 量子智能連網液晶顯示器(75X11L)",
      "evidenceSnippet": "Lowcast 同一刊登 DPADT3-A900K7NOX 於 2026-11-01 收盤價為 NT$148,491。當日 PChome 同 SKU 公開價格同值，API Qty 3。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-16",
      "note": "同型號新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "score": 90,
    "voltage": "AC100–240V、50/60Hz、4.8A；480W；相容台灣110V/60Hz",
    "warranty": "台灣原廠保固 3 年，請保留發票與購買憑證。耗材、特殊拆裝與超距運送另確認。",
    "tags": [
      "SQD-Mini LED",
      "75吋",
      "4K144Hz",
      "AirPlay 2",
      "Google Cast",
      "台灣公司貨"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-20",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"75X11L\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%2275X11L%22"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"75X11L\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%2275X11L%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%29"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"75X11L\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%2275X11L%22"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"75X11L\" (問題 OR 故障 OR 災情)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%2275X11L%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%29"
        }
      ]
    }
  },
{
  "id": "tv-tcl-65a400-pro",
  "model": "65A400 Pro",
  "brand": "TCL",
  "name": "65吋 144Hz QD-Mini LED 藝術智能顯示器",
  "category": "tv",
  "rank": 44,
  "budget": "mid",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 29999,
    "converted": 29999,
    "confidence": "2027-01-01 Costco 台灣主商品限量供應",
    "note": "Costco 台灣單台含運 NT$29,999，未附視訊盒，供應有限。頁面標示價格有效至 2027-01-07，購買前請確認會員資格與所在地供貨。",
    "basis": "retailer_current"
  },
  "installation": {
    "status": "included_basic",
    "note": "含送到府、定位及運轉檢測，指定配送安裝日須在訂購日起 10 天內。拆門與壁掛不含在內，特殊搬運和偏遠地區可能加價。"
  },
  "image": "https://www.costco.com.tw/medias/sys_master/images/h68/hb1/492247693721630.jpg",
  "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/60-69-TVs/TCL-65-inch-Premium-QD-Mini-LED-NXTVISION-Smart-Monitor-without-Tuner-Box-65A400-Pro/p/161721",
  "buyLabel": "Costco 好市多（含基本安裝）",
  "specs": [
    "尺寸：不含底座 寬 145.2 x 深 4 x 高 83.2 cm；含底座 寬 145.2 x 深 29.5 x 高 88.5 cm",
    "重量：整機 18.5 kg",
    "顯示：4K QD-Mini LED、Matte HVA霧面、144Hz；分區數以台灣65吋版本為準",
    "智慧系統：Google TV；ONKYO 2.0聲道20W；Dolby Atmos解碼",
    "連接：HDMI 2.1、eARC、VRR／ALLM；VESA400x400mm",
    "手機投影：Miracast；不套用海外Fire TV版本AirPlay規格",
    "供電：100–240V／50/60Hz、2A、200W",
    "保固：台灣原廠全機3年；未含人為、特殊搬運與耗材"
  ],
  "description": "想在採光好的客廳把電視當畫框，這款 65 吋藝術電視用霧面面板減少反光。接遊戲設備時也可使用 144Hz 和可變更新率。",
  "descriptionSources": [
    "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/60-69-TVs/TCL-65-inch-Premium-QD-Mini-LED-NXTVISION-Smart-Monitor-without-Tuner-Box-65A400-Pro/p/161721",
    "https://www.tcl-shop.com.tw/item/226/65%E5%90%8B%20A400%20Pro%20QD-Mini%20LED%20%E8%97%9D%E8%A1%93%E6%99%BA%E8%83%BD%E9%80%A3%E7%B6%B2%E6%B6%B2%E6%99%B6%E9%A1%AF%E7%A4%BA%E5%99%A8/?W=Shop"
  ],
  "pros": [
    "藝術畫框及霧面螢幕",
    "144Hz、QD-Mini LED與台灣三年保固"
  ],
  "cons": [
    "超薄貼牆架/移動架另購，貼牆需留散熱與線材空間",
    "台灣手冊與通路尺寸寬度有約2mm差異，下單/壁掛前確認實機；不套海外Fire TV規格"
  ],
  "bestFor": "希望電視融入畫作風格、也需要高刷新遊戲的客廳。",
  "recommendation": "想在客廳展示畫作並兼顧遊戲，可比較霧面螢幕及 144Hz 更新率。貼牆安裝要另購掛架，先核對牆寬、插座和走線空間。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 27891,
    "currency": "TWD",
    "converted": 27891,
    "sourceUrl": "https://24h.pchome.com.tw/prod/DPADT3-A900K7NI4",
    "sourceTitle": "TCL 65A400 Pro 原商品頁",
    "evidenceSnippet": "2026-12-06 原商品主標題：官方旗艦館 65吋 A400 Pro QD-Mini LED 藝術智能連網液晶顯示器(65A400 PRO)；PChome DPADT3-A900K7NI4 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 9；採公開價 NT$27,891。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
    "sourceKind": "retailer_page",
    "confidence": "medium",
    "checkedAt": "2026-12-06",
    "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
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
        "query": "\"65A400 Pro\" site:mobile01.com 問題",
        "queryUrl": "https://www.google.com/search?q=%2265A400%20Pro%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"65A400 Pro\" site:ptt.cc 問題",
        "queryUrl": "https://www.google.com/search?q=%2265A400%20Pro%22%20site%3Aptt.cc%20%E5%95%8F%E9%A1%8C"
      }
    ]
  },
  "score": 86,
  "voltage": "100–240V／50/60Hz、2A、200W（台灣exact來源）",
  "warranty": "台灣原廠保固 3 年，請保留發票與購買憑證。耗材、特殊拆裝與超距運送另確認。",
  "tags": [
    "台灣公司貨",
    "65吋",
    "三年保固",
    "藝術電視",
    "QD-Mini LED"
  ]
},
{
  "id": "tv-toshiba-65m450rp",
  "model": "65M450RP",
  "brand": "Toshiba",
  "name": "65吋 REGZA 4K QLED VIDAA智慧顯示器",
  "category": "tv",
  "rank": 45,
  "budget": "mid",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 23999,
    "converted": 23999,
    "basis": "retailer_current",
    "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
    "note": "2026-12-16 Costco好市多同65M450RP公開單品價NT$23,999（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
  },
  "installation": {
    "status": "included_basic",
    "note": "含桌上基本定位、接電/功能測試；壁掛架及壁掛施工、偏遠地區、特殊樓層搬運等須依通路報價，不視為全包。"
  },
  "image": "https://www.costco.com.tw/medias/sys_master/images/hba/h81/504582071123998.jpg",
  "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/60-69-TVs/TOSHIBA-65-inch-4K-QLED-VIDAA-Smart-Monitor-65M450RP/p/162412",
  "buyLabel": "Costco 好市多",
  "specs": [
    "尺寸：不含底座 寬 145.2 x 深 7.2 x 高 83.7 cm；含底座 寬 145.2 x 深 31.8 x 高 89.3 cm",
    "重量：不含底座 13.1 kg；含底座 13.3 kg",
    "顯示：4K QLED、60Hz；1080p HSR120不等同4K120Hz",
    "晶片/系統：REGZA Engine ZR、VIDAA OS、Dolby Vision／HDR10+／HLG",
    "音效：2.0聲道20W、Dolby Atmos／DTS:X解碼",
    "連接：Wi-Fi6、BT5.4、3組HDMI2.0、eARC、VESA400x200mm",
    "手機投影：AirPlay2／Miracast；VIDAA平台APP與Google TV有差異",
    "供電：AC100–240V／50/60Hz、200W",
    "保固：台灣原廠全機3年；未含人為、特殊搬運與耗材"
  ],
  "description": "主要拿電視追劇、偶爾用手機投影，這台 65 吋 VIDAA 電視支援 AirPlay 2 和 Miracast。4K 畫面為 60Hz，切到 1080p 才能用 HSR 120。",
  "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/60-69-TVs/TOSHIBA-65-inch-4K-QLED-VIDAA-Smart-Monitor-65M450RP/p/162412"],
  "pros": [
    "台灣新M450R系列完整SKU可核對",
    "100%DCI-P3官方規格及多種HDR",
    "AirPlay2、三年原廠保固"
  ],
  "cons": [
    "原生僅60Hz，高刷新遊戲需求應比較Mini LED款",
    "VIDAA僅使用授權/內建APP，不能當作Google TV自由安裝"
  ],
  "bestFor": "預算有限、以串流影音與手機投影為主的65吋客廳。",
  "recommendation": "新版比較：保留合格舊款，用完整台灣SKU、公開主價、面板/平台取捨及安裝邊界選購，不因新線發布推原款停產。",
  "releaseDate": "2026",
  "historicalLow": {
    "status": "found",
    "amount": 23999,
    "currency": "TWD",
    "converted": 23999,
    "sourceUrl": "https://cost.twgoodie.com/product/162412",
    "sourceTitle": "好市多必買推薦｜東芝 65M450RP 65 吋 QLED 顯示器 #162412 網購歷史價格",
    "evidenceSnippet": "2026-10-25 的好市多 #162412 東芝 65M450RP 65 吋 QLED 顯示器 網購最低紀錄為 NT$23,999。2026-11-25 至 2026-12-28 間另有 30 天的好市多原頁顯示同價、有庫存且可加入購物車。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-29",
    "note": "以同貨號公開網購價格為準。好市多購買需會員資格，不含聯名卡、黑鑽會員回饋或個人優惠。"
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
        "query": "\"65M450RP\" site:mobile01.com 問題",
        "queryUrl": "https://www.google.com/search?q=%2265M450RP%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"65M450RP\" site:ptt.cc 問題",
        "queryUrl": "https://www.google.com/search?q=%2265M450RP%22%20site%3Aptt.cc%20%E5%95%8F%E9%A1%8C"
      }
    ]
  },
  "score": 84,
  "voltage": "AC100–240V／50/60Hz、200W（台灣exact來源）",
  "warranty": "台灣公司貨原廠3年，依原廠保固及購買憑證",
  "tags": [
    "台灣公司貨",
    "65吋",
    "三年保固",
    "VIDAA",
    "QLED"
  ]
},
{
  "id": "tv-toshiba-75z770st",
  "model": "75Z770ST",
  "brand": "Toshiba",
  "name": "75吋 REGZA 4K 165Hz QD Mini LED顯示器",
  "category": "tv",
  "rank": 46,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 62605,
    "converted": 62605,
    "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
    "basis": "retailer_current",
    "note": "Yahoo 購物中心 75Z770ST 單件 NT$62,605。單件 95折，活動至 2027/01/04 06:59:59（台灣時間）。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
  },
  "installation": {
    "status": "included_basic",
    "note": "含桌上型基本安裝。壁掛、特殊樓層和偏遠地區的費用需另行確認。"
  },
  "image": "https://www.costco.com.tw/medias/sys_master/images/hcb/h76/504582057230366.jpg",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12284663",
  "buyLabel": "Yahoo 購物中心（自營）",
  "specs": [
    "尺寸：不含底座 寬 166.8 x 深 7.4 x 高 97.4 cm；含底座 寬 166.8 x 深 35.9 x 高 100.4 cm",
    "重量：不含底座 29.5 kg；含底座 31 kg",
    "顯示：4K QD Mini LED、全陣列動態背光分區、165Hz；HSR288另有解析度條件",
    "晶片/系統：REGZA Engine ZRi、VIDAA OS、抗反光極黑亮彩面板",
    "音效：2.1.2聲道60W、Dolby Atmos；HDR10／HDR10+／HLG／Dolby Vision IQ",
    "遊戲：FreeSync Premium、VRR48–165Hz、ALLM、Game Bar",
    "連接：Wi-Fi6E、BT5.4、4組HDMI2.1、eARC；VESA600x400mm",
    "手機投影：AirPlay2／Miracast",
    "供電：AC100–240V／50/60Hz、300W",
    "保固：台灣原廠全機3年；未含人為、特殊搬運與耗材"
  ],
  "description": "在有落地窗的客廳玩賽車，75 吋抗反光 Mini LED 搭配最高 165Hz 可變更新率，可配合電腦幀率變化，減少快速轉彎時畫面撕裂。",
  "descriptionSources": [
    "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/70-79-TVs/TOSHIBA-75-inch-4K-165Hz-QD-Mini-LED-VIDAA-Smart-Monitor-75Z770ST/p/162406",
    "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12284663"
  ],
  "pros": [
    "165Hz與Mini LED控光適合大客廳影音/遊戲",
    "60W含內建低音單體",
    "台灣完整SKU及原廠三年保固"
  ],
  "cons": [
    "31kg含底座，需要足夠桌面深度與兩人搬運",
    "VIDAA APP支援需先確認；壁掛與偏遠樓層可能另收費"
  ],
  "bestFor": "重視75吋高刷新與Mini LED控光、可承擔搬運空間的大客廳。",
  "recommendation": "新版比較：保留合格舊款，用完整台灣SKU、公開主價、面板/平台取捨及安裝邊界選購，不因新線發布推原款停產。",
  "releaseDate": "2026",
  "historicalLow": {
    "status": "found",
    "amount": 37439,
    "currency": "TWD",
    "converted": 37439,
    "sourceUrl": "https://radar.8890.tw/p/162406",
    "sourceTitle": "好市價雷達｜東芝 75Z770ST 75 吋 QD Mini LED 顯示器 #162406",
    "evidenceSnippet": "好市多 #162406 的 2026-12-21 賣場標籤紀錄為 75Z770ST，NT$46,799 折 9,360 元，單台 NT$37,439。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2027-01-01",
    "note": "限實體賣場，非線上含運價。各店庫存、運送及安裝費另查。好市多購買須會員資格，未扣聯名卡、黑鑽或個人化回饋。"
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
        "query": "\"75Z770ST\" site:mobile01.com 問題",
        "queryUrl": "https://www.google.com/search?q=%2275Z770ST%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"75Z770ST\" site:ptt.cc 問題",
        "queryUrl": "https://www.google.com/search?q=%2275Z770ST%22%20site%3Aptt.cc%20%E5%95%8F%E9%A1%8C"
      }
    ]
  },
  "score": 88,
  "voltage": "AC100–240V／50/60Hz、300W（台灣exact來源）",
  "warranty": "台灣公司貨原廠3年，依原廠保固及購買憑證",
  "tags": [
    "台灣公司貨",
    "75吋",
    "三年保固",
    "VIDAA",
    "QD Mini LED"
  ]
},
{
  "id": "tv-toshiba-75zxsp",
  "model": "75ZXSP",
  "brand": "Toshiba",
  "name": "75吋 REGZA 4K 180Hz RGB Mini LED旗艦顯示器",
  "category": "tv",
  "rank": 47,
  "budget": "premium",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 62999,
    "converted": 62999,
    "basis": "retailer_current",
    "confidence": "2026-12-03 核對原商品主區公開價與供貨條件",
    "note": "2026-12-03 Costco好市多同75ZXSP公開單品價NT$62,999（含運），已核對同SKU主商品編號、數量1與可見啟用的type=submit加入購物車；需好市多會員，未扣個人券、黑鑽、聯名卡或滿額輸碼回饋。"
  },
  "installation": {
    "status": "included_basic",
    "note": "含桌上基本定位、接電/功能測試；壁掛架及壁掛施工、偏遠地區、特殊樓層搬運等須依通路報價，不視為全包。"
  },
  "image": "https://www.costco.com.tw/medias/sys_master/images/h04/hca/504582051495966.jpg",
  "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/70-79-TVs/TOSHIBA-75-inch-4K-180Hz-RGB-Mini-LED-VIDAA-Smart-Monitor-75ZXSP/p/162404",
  "buyLabel": "Costco 好市多",
  "specs": [
    "尺寸：不含底座 寬 166.8 x 深 5.3 x 高 97.6 cm；含底座 寬 166.8 x 深 38.9 x 高 102.5 cm",
    "重量：不含底座 30.9 kg；含底座 32 kg",
    "顯示：4K RGB Mini LED、三色獨立光色同控、180Hz；HSR330另有解析度條件",
    "晶片/系統：REGZA Engine ZRα、獨立BR音效處理器、VIDAA OS",
    "畫質：抗反光極黑亮彩面板Pro；100%BT.2020、Dolby Vision2 MAX／HDR10+",
    "音效：4.1.2聲道90W、Dolby Atmos；FreeSync Premium Pro、VRR48–180Hz",
    "連接：Wi-Fi6E、BT5.4、4組HDMI2.1、eARC；VESA400x400mm",
    "手機投影：AirPlay2／Miracast",
    "供電：AC100–240V／50/60Hz、300W",
    "保固：台灣原廠全機3年；未含人為、特殊搬運與耗材"
  ],
  "description": "想在家看大場面電影，又希望省下外接音響的空間，這台 75 吋 RGB Mini LED 已內建 90W、4.1.2 聲道喇叭，支援杜比全景聲。",
  "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/70-79-TVs/TOSHIBA-75-inch-4K-180Hz-RGB-Mini-LED-VIDAA-Smart-Monitor-75ZXSP/p/162404"],
  "pros": [
    "RGB Mini LED、180Hz與廣色域旗艦定位",
    "90W多聲道內建音響",
    "台灣原廠三年保固"
  ],
  "cons": [
    "32kg含底座與38.9cm底座深度，壁掛承重需專業評估",
    "售價高，VIDAA與Google TV的APP相容性不同；不等同日本ZX3S"
  ],
  "bestFor": "希望75吋RGB Mini LED、高刷新與內建多聲道音響的高階客廳。",
  "recommendation": "新版比較：保留合格舊款，用完整台灣SKU、公開主價、面板/平台取捨及安裝邊界選購，不因新線發布推原款停產。",
  "releaseDate": "2026",
  "historicalLow": {
    "status": "found",
    "amount": 62999,
    "currency": "TWD",
    "converted": 62999,
    "sourceUrl": "https://cost.twgoodie.com/product/162404",
    "sourceTitle": "好市多必買推薦｜東芝 75ZXSP 75 吋 RGB Mini LED 顯示器 #162404 網購歷史價格",
    "evidenceSnippet": "2026-10-25 的好市多 #162404 東芝 75ZXSP 75 吋 RGB Mini LED 顯示器 網購最低紀錄為 NT$62,999。2026-11-24 至 2026-12-28 間另有 27 天的好市多原頁顯示同價、有庫存且可加入購物車。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-29",
    "note": "以同貨號公開網購價格為準。好市多購買需會員資格，不含聯名卡、黑鑽會員回饋或個人優惠。"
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
        "query": "\"75ZXSP\" site:mobile01.com 問題",
        "queryUrl": "https://www.google.com/search?q=%2275ZXSP%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"75ZXSP\" site:ptt.cc 問題",
        "queryUrl": "https://www.google.com/search?q=%2275ZXSP%22%20site%3Aptt.cc%20%E5%95%8F%E9%A1%8C"
      }
    ]
  },
  "score": 90,
  "voltage": "AC100–240V／50/60Hz、300W（台灣exact來源）",
  "warranty": "台灣公司貨原廠3年，依原廠保固及購買憑證",
  "tags": [
    "台灣公司貨",
    "75吋",
    "三年保固",
    "VIDAA",
    "RGB Mini LED"
  ]
},
{
  "id": "tv-toshiba-75m450rp",
  "model": "75M450RP",
  "brand": "Toshiba",
  "name": "75吋 REGZA 4K QLED VIDAA智慧顯示器",
  "category": "tv",
  "rank": 48,
  "budget": "mid",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 33999,
    "converted": 33999,
    "basis": "retailer_current",
    "confidence": "2026-12-03 核對原商品主區公開價與供貨條件",
    "note": "2026-12-03 Costco好市多同75M450RP公開單品價NT$33,999（含運），已核對同SKU主商品編號、數量1與可見啟用的type=submit加入購物車；需好市多會員，未扣個人券、黑鑽、聯名卡或滿額輸碼回饋。"
  },
  "installation": {
    "status": "included_basic",
    "note": "含桌上基本定位、接電/功能測試；壁掛架及壁掛施工、偏遠地區、特殊樓層搬運等須依通路報價，不視為全包。"
  },
  "image": "https://www.costco.com.tw/medias/sys_master/images/hdf/hbc/504582065225758.jpg",
  "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/70-79-TVs/TOSHIBA-75-inch-4K-QLED-VIDAA-Smart-Monitor-75M450RP/p/162408",
  "buyLabel": "Costco 好市多",
  "specs": [
    "尺寸：不含底座 寬 167.6 x 深 7.9 x 高 96.3 cm；含底座 寬 167.6 x 深 31.8 x 高 101.8 cm",
    "重量：不含底座 18.5 kg；含底座 18.7 kg",
    "顯示：4K QLED、60Hz；1080p HSR120不等同4K120Hz",
    "晶片/系統：REGZA Engine ZR、VIDAA OS、Dolby Vision／HDR10+／HLG",
    "音效：2.0聲道30W、Dolby Atmos／DTS:X解碼",
    "連接：Wi-Fi6、BT5.4、3組HDMI2.0、eARC、VESA200x300mm",
    "手機投影：AirPlay2／Miracast；VIDAA平台APP與Google TV有差異",
    "供電：AC100–240V／50/60Hz、220W",
    "保固：台灣原廠全機3年；未含人為、特殊搬運與耗材"
  ],
  "description": "一家人從沙發兩側一起看電影，這台 75 吋 4K QLED 有 30W 喇叭，支援杜比視界。也可透過 eARC 把音效送到相容聲霸。",
  "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/70-79-TVs/TOSHIBA-75-inch-4K-QLED-VIDAA-Smart-Monitor-75M450RP/p/162408"],
  "pros": [
    "台灣75吋完整SKU及額定供電可核",
    "97%DCI-P3官方規格、多規HDR與AirPlay2",
    "台灣原廠三年保固"
  ],
  "cons": [
    "原生僅60Hz，高刷新遊戲需求應比較Mini LED款",
    "VIDAA僅使用授權/內建APP，不能當作Google TV自由安裝"
  ],
  "bestFor": "以串流與大畫面優先、接受原生4K60Hz的75吋家庭。",
  "recommendation": "新版比較：保留合格舊款，用完整台灣SKU、公開主價、面板/平台取捨及安裝邊界選購，不因新線發布推原款停產。",
  "releaseDate": "2026",
  "historicalLow": {
    "status": "found",
    "amount": 33999,
    "currency": "TWD",
    "converted": 33999,
    "sourceUrl": "https://cost.twgoodie.com/product/162408",
    "sourceTitle": "好市多必買推薦｜東芝 75M450RP 75 吋 QLED 顯示器 #162408 網購歷史價格",
    "evidenceSnippet": "2026-10-25 的好市多 #162408 東芝 75M450RP 75 吋 QLED 顯示器 網購最低紀錄為 NT$33,999。2026-11-24 至 2026-12-28 間另有 34 天的好市多原頁顯示同價、有庫存且可加入購物車。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-29",
    "note": "以同貨號公開網購價格為準。好市多購買需會員資格，不含聯名卡、黑鑽會員回饋或個人優惠。"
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
        "query": "\"75M450RP\" site:mobile01.com 問題",
        "queryUrl": "https://www.google.com/search?q=%2275M450RP%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"75M450RP\" site:ptt.cc 問題",
        "queryUrl": "https://www.google.com/search?q=%2275M450RP%22%20site%3Aptt.cc%20%E5%95%8F%E9%A1%8C"
      }
    ]
  },
  "score": 84,
  "voltage": "AC100–240V／50/60Hz、220W（台灣exact來源）",
  "warranty": "台灣公司貨原廠3年，依原廠保固及購買憑證",
  "tags": [
    "台灣公司貨",
    "65吋",
    "三年保固",
    "VIDAA",
    "QLED"
  ]
},
{
  "id": "tv-sony-bravia-3-ii-65",
  "category": "tv",
  "brand": "Sony",
  "model": "Y-65XR30M2",
  "name": "BRAVIA 3 II 65 型 4K 120Hz Google TV",
  "rank": 49,
  "budget": "mid",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 36135,
    "converted": 36135,
    "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
    "basis": "retailer_current",
    "note": "Yahoo 購物中心 Y-65XR30M2 單件 NT$36,135。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
  },
  "installation": {
    "status": "included_basic",
    "note": "Yahoo 原頁含標準安裝及舊機回收，偏遠及外島不送，壁掛與額外施工請先確認。"
  },
  "image": "https://img.yec.tw/zp/MerchandiseImages/E2AF7A0322-SP-23018490.jpg",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12159447",
  "buyLabel": "Yahoo 購物中心",
  "specs": [
    "65 型 3840 × 2160 LCD，原生 120 Hz，直下式 LED 與全域背光控制",
    "XR Processor，支援 HDR10、HLG、Dolby Vision",
    "4 組 HDMI 2.1，支援 4K120、VRR、ALLM 及 eARC/ARC",
    "手機投影：Google Cast、Apple AirPlay 2",
    "Google TV、Wi-Fi 6E、內建 20 W 喇叭，支援 Dolby Atmos、DTS:X",
    "桌面底座外寬約 125.5 cm，VESA 300 × 300 mm",
    "尺寸：不含底座 約 寬 144.7 x 深 7.0 x 高 84.1 cm；含底座 約 寬 144.7 x 深 29.0 x 高 90.4 cm",
    "重量：不含底座 約 20.8 kg；含底座 約 21.2 kg"
  ],
  "description": "想找能接遊戲機的 65 吋 Google TV，這台 BRAVIA 3 II 有原生 120Hz 和自動低延遲模式。兩腳外寬約 125.5 公分，方便核對櫃面。",
  "descriptionSources": [
    "https://www.sony.com.tw/zh/electronics/support/televisions-projectors-monitors/y-65xr30m2/specifications",
    "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12159447"
  ],
  "pros": [
    "原生 120 Hz 和 HDMI 2.1 便於連接多部遊戲主機",
    "Google TV、Google Cast 和 Apple AirPlay 2 可搭配不同手機",
    "台灣規格與底座、壁掛承重資料完整"
  ],
  "cons": [
    "全域背光，暗場控光可與分區背光或 OLED 機種比較",
    "底座外寬約 125.5 cm，窄電視櫃應預先量尺寸",
    "Sony 台灣另說明通用 HDMI-CEC 連動效果取決於外接裝置、系統版本和設定"
  ],
  "bestFor": "尋找 Sony 65 型、希望接 4K120 遊戲主機兼顧串流的家庭。",
  "recommendation": "有既有劇院設備時先確認 HDMI-CEC 和 eARC 連動，選購時核對櫃面寬度及支架承重。",
  "score": 84,
  "voltage": "台灣規格 AC 110V／60Hz",
  "warranty": "Sony 台灣官店標示 24 個月保固。",
  "tags": [
    "120Hz",
    "HDMI 2.1",
    "Google TV",
    "AirPlay",
    "台灣公司貨"
  ],
  "releaseDate": "2026-07",
  "historicalLow": {
    "status": "found",
    "amount": 31334,
    "currency": "TWD",
    "converted": 31334,
    "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12159447",
    "sourceTitle": "Yahoo 購物中心｜Sony Y-65XR30M2 65 吋，含標準安裝",
    "evidenceSnippet": "2026-12-16 在 Yahoo 自營賣場 12159447、商品 40407093 查得 Sony Y-65XR30M2（65 吋，含標準安裝）的「滿1件享87折」單件價為 NT$31,334，當時可加入購物車。",
    "sourceKind": "retailer_page",
    "confidence": "medium",
    "checkedAt": "2026-12-17",
    "note": "採同一刊登可查的歷次新品單件價。未計入個人券、點數、信用卡回饋或贈品價值。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-17",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Y-65XR30M2\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Y-65XR30M2%22"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Y-65XR30M2\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Y-65XR30M2%22"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Y-65XR30M2\"",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22Y-65XR30M2%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Y-65XR30M2\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Y-65XR30M2%22"
      }
    ]
  }
},
{
  "id": "tv-tcl-65c7l",
  "category": "tv",
  "brand": "TCL",
  "model": "65C7L",
  "name": "65 吋 C7L SQD-Mini LED 4K Google TV 顯示器",
  "rank": 50,
  "topPick": false,
  "budget": "mid",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 40841,
    "converted": 40841,
    "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
    "basis": "retailer_current",
    "note": "Yahoo 購物中心 65C7L 單件 NT$40,841。單件 95折，活動至 2027/01/04 06:59:59（台灣時間）。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
  },
  "installation": {
    "status": "included_basic",
    "note": "含桌上型安裝，壁掛及特殊施工費用另詢。"
  },
  "image": "https://www.costco.com.tw/medias/sys_master/images/hd1/hea/490097896554526.jpg",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12253076",
  "buyLabel": "Yahoo 購物中心",
  "specs": [
    "尺寸：不含底座 寬 144.4 x 深 5.6 x 高 83.2 cm；含底座 寬 144.4 x 深 36.9 x 高 86.9 cm",
    "重量：官頁／Costco整機淨重 19.9 kg；台灣說明書整機淨重 21.1 kg",
    "65 吋 SQD-Mini LED／HVA 2.0 Pro；1,152區控光",
    "4K 3840 x 2160／原生144Hz；288Hz為DLG／VRR遊戲加速模式，非原生4K 288Hz",
    "台灣65C7L說明書標示峰值亮度2700 nits；不同尺寸及系列文宣不可混用",
    "Google TV／Dolby Vision IQ／HDR10+／FreeSync Premium Pro",
    "音效：Audio by Bang & Olufsen／2.2聲道；HDMI eARC",
    "手機投影：Miracast／Google Cast／AirPlay 2；需相容裝置及網路",
    "電力：100–240V／50–60Hz，350W；待機≤0.5W",
    "台灣公司貨／3年保固；不含視訊盒"
  ],
  "description": "看電影和打電動都用同一台電視，65 吋 C7L 有 1,152 區背光和原生 144Hz 面板。標示的 288Hz 要搭配相容訊源開啟遊戲加速模式。",
  "descriptionSources": [
    "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Televisions-TV-Accessories/60-69-TVs/TCL-65-inch-C7L-Premium-SQD-Mini-LED-Smart-Monitor-without-Tuner-Box-65C7L/p/161712",
    "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12253076"
  ],
  "pros": [
    "具台灣exact型號、官方電力與三年保固，可查到可信新品供貨",
    "1,152區控光、4K 144Hz與遊戲功能適合HDR和主機用途",
    "公開價含桌上型安裝"
  ],
  "cons": [
    "官頁／Costco整機19.9kg、台灣說明書21.1kg互有差異，無法據此分列含座與無座；搬運及支架承重前須向台灣代理確認",
    "台灣型號說明書標2700nits，系列文宣有3000nits，不能把標示數字當跨條件實測",
    "288Hz是DLG遊戲加速，不能視為原生4K 288Hz",
    "壁掛、偏遠配送及特殊樓層搬運可能另計。"
  ],
  "bestFor": "重視 65 吋 4K 高刷新、台灣保固與桌上型安裝的家庭。",
  "recommendation": "先用自己的串流、低解析度第四台及遊戲訊源看實機，再比較C8K、C8L與OLED價差；本款官網與手冊重量矛盾須先確認，壁掛不包含在基本安裝。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 36542,
    "currency": "TWD",
    "converted": 36542,
    "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1284405305&cgp=42990",
    "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 TCL 65C7L 65 吋 SQD Mini LED 顯示器",
    "evidenceSnippet": "momo 購物網 TCL 65C7L 65 吋 SQD Mini LED 顯示器（品號 15467985）。LBJ 價格歷史顯示，2026-12-01 的最低價為 NT$36,542。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-22",
    "note": "含基本安裝。Lowcast 於 12 月 5 日也記錄相同金額。不採 55 吋或待確認供貨的論壇報價。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-26",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"TCL\" \"65C7L\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TCL%22%20%2265C7L%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97%29",
        "searchProvider": "Bing RSS; alternate web search domain queries and native original-page review"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"TCL\" \"65C7L\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TCL%22%20%2265C7L%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97%29",
        "searchProvider": "Bing RSS; alternate web search domain queries and native original-page review"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"TCL\" \"65C7L\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TCL%22%20%2265C7L%22%20%28problem%20OR%20issue%20OR%20defect%20OR%20failure%29",
        "searchProvider": "Bing RSS; alternate web search domain queries and native original-page review"
      }
    ]
  },
  "score": 89,
  "voltage": "台灣官方連結C7L-TW說明書第19頁65C7L明示100–240V／50–60Hz、3.5A、350W；台灣110V／60Hz範圍內。",
  "warranty": "Yahoo 購物中心標示原廠保固 3 年，範圍依保證書及賣場說明。",
  "tags": [
    "SQD-Mini LED",
    "144Hz",
    "Google TV",
    "台灣公司貨",
    "3年保固"
  ]
},
{
  "id": "tv-panasonic-tv-65z95bgt",
  "category": "tv",
  "brand": "Panasonic",
  "model": "TV-65Z95BGT",
  "name": "65 吋 Z95B 4K 串聯式 OLED 智慧顯示器（無視訊盒）",
  "rank": 51,
  "topPick": false,
  "budget": "premium",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 101112,
    "converted": 101112,
    "confidence": "2027-01-02 核對 PChome 品號、供貨及單件折扣",
    "basis": "retailer_current",
    "note": "PChome 12/21 至 3/20 任選一件 101,112 元，未折抵點數或登錄回饋。廠商出貨，須獨立結帳，交期另約。"
  },
  "image": "https://cs-a.ecimg.tw/items/DPAD09A900J9GKB/000001_1787120952.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DPAD09-A900J9GKB",
  "buyLabel": "PChome 24h（安裝另計）",
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DPAD09-A900J9GKB",
    "value": 5,
    "count": 1,
    "checkedAt": "2027-01-02"
  },
  "installation": {
    "status": "excluded",
    "note": "廠商配送台灣本島，桌放基本安裝另加 1,000 元，固定式壁掛施工另加 2,000 元。特殊牆面、偏遠運送和吊運另計，舊機回收可向通路預約。"
  },
  "specs": [
    "65 吋 4K OLED，3840 × 2160，Primary RGB Tandem 四層面板，HCX Pro AI MK II 影像處理器。",
    "內建 Fire TV、360° Soundscape Pro 音響，支援 Dolby Atmos。Alexa 語音助理限英文。",
    "4 組 HDMI。HDMI 1 與 2 支援高幀率和 VRR，最高 4K 144Hz 需相容設備，HDMI 2 兼作 eARC。",
    "手機投影：Apple AirPlay",
    "不含視訊盒，收看無線電視需另備數位調諧器，原廠列出 TU-L750M。",
    "尺寸：不含底座 寬 144.8 x 深 5.2 x 高 88.8 cm；含底座 寬 144.8 x 深 34.8 x 高 91.6 cm",
    "重量：不含底座 24 kg；含底座 29 kg",
    "底座寬 38.8、深 34.8 公分，壁掛孔距 300 × 300 mm。"
  ],
  "description": "用 iPhone 透過 AirPlay 分享照片，也能在 65 吋 OLED 上用 Fire TV 追劇。想接天線看無線台，得另備數位調諧器。",
  "descriptionSources": [
    "https://pstw.panasonic.com.tw/catalog/files/1_consumer/TV/202610_Panasonic_VIERA.pdf",
    "https://24h.pchome.com.tw/prod/DPAD09-A900J9GKB"
  ],
  "pros": [
    "內建前方、側向及向上發聲的揚聲器，電視櫃不必另留外接音響的位置。",
    "相容電腦可利用 144Hz 與可變更新率玩遊戲。"
  ],
  "cons": [
    "用 HDMI 2 接 eARC 音響時，只剩 HDMI 1 可接需要高幀率及 VRR 的設備。",
    "單台報價未含安裝與視訊盒，需按收視方式另估總價。"
  ],
  "bestFor": "以串流影音和 iPhone 投影為主，又想在客廳用電腦玩遊戲的家庭。",
  "recommendation": "先確認電視櫃能承受含座 29 公斤的機身，深度除 34.8 公分底座外還要預留走線空間。若同時接電腦、遊戲機和 eARC 音響，先安排兩個高幀率輸入埠的用途。",
  "releaseDate": "2025-09",
  "historicalLow": {
    "status": "found",
    "amount": 97665,
    "currency": "TWD",
    "converted": 97665,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAD09-A900J9GKB",
    "sourceTitle": "Panasonic 國際牌 65型4K 旗艦OLED 最低價・價格走勢｜PChome比價",
    "evidenceSnippet": "Lowcast 追蹤 PChome DPAD09-A900J9GKB 的 Panasonic TV-65Z95BGT 65 吋無視訊盒版。100 天記錄至 2027 年 1 月 1 日，最低價是 2026 年 11 月 11 日的 97,665 元。",
    "sourceKind": "price_history",
    "confidence": "high",
    "checkedAt": "2027-01-02",
    "note": "只比較可查的單台公開報價，未扣登錄贈品、刷卡回饋、點數或會員券。安裝費另計。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2027-01-02",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"TV-65Z95BGT\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22TV-65Z95BGT%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"TV-65Z95BGT\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22TV-65Z95BGT%22"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"TV-65Z95BGT\"",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22TV-65Z95BGT%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"TV-65Z95BGT\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22TV-65Z95BGT%22"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"TV-65Z95BGT\" Panasonic (災情 OR 故障 OR 異常 OR 烙印)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22TV-65Z95BGT%22%20Panasonic%20(%E7%81%BD%E6%83%85%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%95%B0%E5%B8%B8%20OR%20%E7%83%99%E5%8D%B0)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"TV-65Z95BGT\" Panasonic (災情 OR 故障 OR 異常 OR 烙印)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22TV-65Z95BGT%22%20Panasonic%20(%E7%81%BD%E6%83%85%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%95%B0%E5%B8%B8%20OR%20%E7%83%99%E5%8D%B0)"
      }
    ]
  },
  "score": 88,
  "voltage": "台灣版 110V，通路規格未列電源頻率。",
  "warranty": "台灣原廠家用全機保固 3 年，請依保證書完成商品註冊，保留購買憑證。",
  "tags": [
    "65吋",
    "OLED",
    "4K",
    "144Hz",
    "Fire TV",
    "AirPlay",
    "VRR",
    "Dolby Atmos"
  ]
}
]);
})();
