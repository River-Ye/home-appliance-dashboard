(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("robot", [
  {
    "id": "robot-roborock-saros-z70",
    "category": "robot",
    "rank": 2,
    "budget": "premium",
    "channel": "tw",
    "brand": "Roborock",
    "model": "Saros Z70",
    "name": "全能機械手臂旗艦掃拖王者",
    "price": {
      "currency": "TWD",
      "amount": 33111,
      "converted": 33111,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Saros Z70 品號公開報價 NT$33,111。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL1CA900IGHHM/000001_1782870336.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900IGHHM",
    "buyLabel": "PChome",
    "specs": [
      "機械手臂",
      "22000Pa",
      "7.98cm 超薄",
      "80 度熱洗"
    ],
    "description": "想讓掃地機器人幫忙撿襪子、移開拖鞋，可在 App 啟用機械手臂。它會把辨識到的物品移到指定位置，再回頭補掃原本被擋住的地板。手臂預設關閉，抓取上限為 300 公克。",
    "descriptionSources": [
      "https://taiwan.roborock.com/pages/roborock-saros-z70"
    ],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "價格高、耗材成本需預留",
      "大型基站需要確認家中擺放空間"
    ],
    "bestFor": "想一次買到品牌最高階掃拖體驗、家中面積較大或有毛髮與拖地需求的人。",
    "recommendation": "地上常有襪子擋住吸塵路線時，可先看買家實測手臂移物後的補掃效果。若只需要清掃低矮家具下方，建議比較其他薄型機種，再決定是否負擔手臂的價差和維修費。",
    "score": 94,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "旗艦",
      "機械手臂",
      "零纏繞"
    ],
    "releaseDate": "2025-05-09",
    "historicalLow": {
      "status": "found",
      "amount": 30111,
      "currency": "TWD",
      "converted": 30111,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900IGHHM",
      "sourceTitle": "Roborock Saros Z70 原商品頁",
      "evidenceSnippet": "2026-12-13 原商品主標題：Saros Z70 全能機械手臂旗艦掃拖王者(機械手臂/零纏繞/22000Pa/7.98超薄/80度高溫洗)；PChome DMBL1C-A900IGHHM 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 20；採公開價 NT$30,111。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-13",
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
          "query": "site:reddit.com \"Roborock Saros Z70\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Roborock%20Saros%20Z70%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roborock Saros Z70\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Roborock%20Saros%20Z70%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Roborock Saros Z70\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Roborock%20Saros%20Z70%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Roborock Saros Z70\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Roborock%20Saros%20Z70%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Roborock Saros Z70\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Roborock%20Saros%20Z70%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900IGHHM",
      "value": 4.8,
      "count": 27,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "robot-roborock-saros-20-aqua",
    "category": "robot",
    "rank": 3,
    "budget": "premium",
    "channel": "tw",
    "brand": "Roborock",
    "model": "Saros 20 水立方",
    "name": "跨越奇兵旗艦掃拖王者水立方版",
    "price": {
      "currency": "TWD",
      "amount": 31261,
      "converted": 31261,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL1CA900JNELR/000001_1769062030.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900JNELR",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "36000Pa",
      "100 度熱水洗",
      "雙門檻越障",
      "旗艦水立方基站"
    ],
    "description": "家裡已留好進排水管線，水立方版基站就能自動換水，省去來回提水箱的工夫。房間入口若有兩道門檻，機身也能分段抬高跨越。",
    "descriptionSources": ["https://www.luxystargroup.com/products/saros-20%E6%B0%B4%E7%AB%8B%E6%96%B9"],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "價格高、耗材成本需預留",
      "大型基站需要確認家中擺放空間"
    ],
    "bestFor": "想一次買到品牌最高階掃拖體驗、家中面積較大或有毛髮與拖地需求的人。",
    "recommendation": "Roborock 旗艦補強：如果不需要 Z70 機械手臂，Saros 20 水立方是清潔、越障與熱水洗拖更務實的旗艦選項。",
    "score": 95,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "旗艦",
      "熱水洗拖",
      "越障"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 30184,
      "currency": "TWD",
      "converted": 30184,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL1C-A900JNELR",
      "sourceTitle": "Lowcast 比價趨勢：PChome Roborock 石頭科技 Saros 20水立方 跨越奇兵 (100度高溫洗/4.5+4.3公分雙門檻越障/36000Pa)",
      "evidenceSnippet": "Lowcast 同一刊登 DMBL1C-A900JNELR 於 2026-11-01 收盤價為 NT$30,184。當日 PChome 同 SKU 公開價格同值，API Qty 13。",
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
          "query": "site:reddit.com \"Roborock Saros 20 水立方\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Roborock%20Saros%2020%20%E6%B0%B4%E7%AB%8B%E6%96%B9%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roborock Saros 20 水立方\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Roborock%20Saros%2020%20%E6%B0%B4%E7%AB%8B%E6%96%B9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Roborock Saros 20 水立方\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Roborock%20Saros%2020%20%E6%B0%B4%E7%AB%8B%E6%96%B9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Roborock Saros 20 水立方\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Roborock%20Saros%2020%20%E6%B0%B4%E7%AB%8B%E6%96%B9%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Roborock Saros 20 水立方\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Roborock%20Saros%2020%20%E6%B0%B4%E7%AB%8B%E6%96%B9%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-roborock-saros-20-sonic",
    "category": "robot",
    "rank": 4,
    "budget": "premium",
    "channel": "tw",
    "brand": "Roborock",
    "model": "Saros 20 Sonic",
    "name": "Saros 20 Sonic 聲波拖地旗艦掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 31111,
      "converted": 31111,
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對總代理同款預購報價與交期",
      "note": "總代理品號 R2504130516，預購價 NT$31,111。預計 1 月中到貨後依訂單順序出貨，無法指定到貨日，未扣折價券及紅利。",
      "preorder": true
    },
    "installation": {
      "status": "excluded",
      "note": "通路價格只含機器人與基站，不含到府網路設定、家具移動、門檻改造、固定給排水或電源施工。"
    },
    "image": "https://taiwan.roborock.com/cdn/shop/files/Saros20_Sonic_album_pic1_asia_web.jpg",
    "buyUrl": "https://www.roborocktw.com/products/saros-20-sonic",
    "buyLabel": "樂視達台灣總代理（預購）",
    "specs": [
      "36000Pa HyperForce 吸力",
      "VibraRise 5.0 聲波拖地：每分鐘 4000 次、14N 下壓力",
      "100°C 熱水洗拖布、55°C 暖風烘乾",
      "最小通過高度 7.95 cm（本體高 7.98 cm）；最高跨越 8.8 cm 雙層門檻",
      "機器人尺寸：寬 35 x 深 35.3 x 高 7.98 cm",
      "基站尺寸：寬 44 x 深 40.9 x 高 47 cm"
    ],
    "description": "餐椅下常有風乾的湯汁，聲波拖布能以每分鐘最高四千次的頻率加壓擦拭。拖完回到基站，再用熱水洗掉拖布上的髒污。",
    "descriptionSources": [
      "https://www.roborocktw.com/products/saros-20-sonic",
      "https://www.momoshop.com.tw/product/15103194"
    ],
    "pros": [
      "聲波拖布可升降與伸縮，較適合需要反覆刷洗的硬質地板",
      "最小通過高度 7.95 cm 與 8.8 cm 雙門檻越障兼顧低矮家具與複雜動線",
      "台灣總代理列明主機與充電器各 2 年保固，維修可直接向代理商洽詢"
    ],
    "cons": [
      "旗艦價格高，耗材與大型基站空間仍需預留",
      "聲波拖布和旋轉拖布手感不同，建議依地板材質選擇",
      "Reddit 有少量無回應、錯誤碼與拖地痕跡個案，但尚未達跨站集中災情門檻"
    ],
    "bestFor": "想要高吸力、超薄機身與聲波擦洗，且家中有多層門檻或低矮家具的使用者。",
    "recommendation": "硬地常有乾掉的污漬，可將這台聲波拖地機與 Saros 20 水立方版一起比較。旗艦價格較高，還要留意基站空間、耗材費及預購交期。",
    "score": 94,
    "voltage": "台灣公司貨；官方 FCC 手冊明載 120V AC、60Hz",
    "warranty": "台灣樂視達總代理標示掃地機器人主機及充電器保固各 2 年。刷具、拖布、濾芯、集塵袋等耗材不保，須保留授權通路購買證明。",
    "tags": [
      "旗艦",
      "聲波拖地",
      "36000Pa",
      "超薄越障"
    ],
    "releaseDate": "2026-04-15",
    "historicalLow": {
      "status": "found",
      "amount": 29612,
      "currency": "TWD",
      "converted": 29612,
      "sourceUrl": "https://price.shhwa.cc/product/momo/15103194",
      "sourceTitle": "Lowcast 價格歷史｜momo Roborock Saros 20 Sonic",
      "evidenceSnippet": "momo 品號 15103194 的 Saros 20 Sonic，Lowcast 92 天價格紀錄中，最低價為 NT$29,612，2026-11-25 逐日欄位可核對同額。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
      "note": "只計聲波款標準組，不含其他型號或加購清潔組。LBJ 的同品號紀錄最低為 30,000 元，Lowcast 另有 11 月 25 日的單日低點。momo 原頁存取受限，採同品號公開價格歷史，未核實當日庫存，未另扣會員券或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com/r/Roborock \"Saros 20 Sonic\" (problem OR issue OR error OR unresponsive)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%2Fr%2FRoborock%20%22Saros%2020%20Sonic%22%20%28problem%20OR%20issue%20OR%20error%20OR%20unresponsive%29",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Saros 20 Sonic\" (問題 OR 災情 OR 使用)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Saros%2020%20Sonic%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E4%BD%BF%E7%94%A8%29",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "robot-roborock-saros-20",
    "category": "robot",
    "rank": 5,
    "budget": "premium",
    "channel": "tw",
    "brand": "Roborock",
    "model": "Saros 20",
    "name": "跨越奇兵旗艦越障掃拖王者",
    "price": {
      "currency": "TWD",
      "amount": 29980,
      "converted": 29980,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome Saros 20 品號公開報價 NT$29,980。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL1CA900JMMCO/000001_1769061975.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900JMMCO",
    "buyLabel": "PChome 24h｜同型號新品",
    "specs": [
      "36000Pa",
      "8.8cm 雙門檻越障",
      "300+ 障礙物識別",
      "雙重防纏繞"
    ],
    "description": "房間入口有兩道門檻時，機身可分段抬升，在測試條件下能依序跨過 4.5 和 4.3 公分。家有長髮成員，也能利用雙重防纏繞設計減少清理刷頭的次數。",
    "descriptionSources": [
      "https://taiwan.roborock.com/pages/roborock-saros-20"
    ],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "價格高、耗材成本需預留",
      "大型基站需要確認家中擺放空間"
    ],
    "bestFor": "想一次買到品牌最高階掃拖體驗、家中面積較大或有毛髮與拖地需求的人。",
    "recommendation": "家中有雙門檻又常清理長髮，可為分段越障和防纏繞設計多留預算。先量兩階高度，再比對相似格局的使用評價，並向代理商詢問耗材費及基站保固。",
    "score": 94,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "旗艦",
      "越障",
      "寵物毛"
    ],
    "releaseDate": "2026-03-23",
    "historicalLow": {
      "status": "found",
      "amount": 28000,
      "currency": "TWD",
      "converted": 28000,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900JMMCO",
      "sourceTitle": "Roborock Saros 20 原商品頁",
      "evidenceSnippet": "2026-12-13 原商品主標題：Saros 20 跨越奇兵旗艦越障掃拖王者(100度高溫洗/4.5+4.3cm雙門檻越障/36000Pa/障礙物識別300+)；PChome DMBL1C-A900JMMCO 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 20；採公開價 NT$28,000。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-13",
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
          "query": "site:reddit.com \"Roborock Saros 20\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Roborock%20Saros%2020%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roborock Saros 20\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Roborock%20Saros%2020%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Roborock Saros 20\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Roborock%20Saros%2020%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Roborock Saros 20\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Roborock%20Saros%2020%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Roborock Saros 20\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Roborock%20Saros%2020%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900JMMCO",
      "value": 4.9,
      "count": 91,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "robot-roborock-qrevo-edge-2-pro",
    "category": "robot",
    "rank": 6,
    "budget": "mid",
    "channel": "tw",
    "brand": "Roborock",
    "model": "Qrevo Edge 2 Pro",
    "name": "雙越野高智商旗艦級掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 26980,
      "converted": 26980,
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-24 PChome 同Qrevo Edge 2 Pro公開價NT$26,980，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL1CA900JPHOP/000001_1782870240.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900JPHOP",
    "buyLabel": "PChome",
    "specs": [
      "25000Pa",
      "7.98cm 超薄",
      "100 度熱水洗",
      "雙門檻越障"
    ],
    "description": "想清掃低腳沙發下方，又不想每天搬動家具，可以先量量底部淨高。這款機身高約 7.98 公分，拖完地還能回座用熱水洗拖布。",
    "descriptionSources": ["https://www.roborocktw.com/products/qrevo-edge-2-pro"],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "同類推薦：列入 Roborock 次旗艦代表機種，適合和同品牌下一階機型一起比較。",
    "score": 92,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "次旗艦",
      "超薄",
      "熱水洗拖"
    ],
    "releaseDate": "2026-02-17",
    "historicalLow": {
      "status": "found",
      "amount": 23416,
      "currency": "TWD",
      "converted": 23416,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL1C-A900JPHOP",
      "sourceTitle": "Lowcast 比價趨勢：PChome Roborock 石頭科技 Qrevo Edge 2 Pro 白馬王子掃拖機器人(7.98cm超薄機身/25000Pa/100度高溫洗/雙門檻越障3+1cm)",
      "evidenceSnippet": "Lowcast 同一刊登 DMBL1C-A900JPHOP 於 2026-11-01 收盤價為 NT$23,416。當日 PChome 同 SKU 公開價格同值，API Qty 20。",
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
          "query": "site:reddit.com \"Roborock Qrevo Edge 2 Pro\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Roborock%20Qrevo%20Edge%202%20Pro%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roborock Qrevo Edge 2 Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Roborock%20Qrevo%20Edge%202%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Roborock Qrevo Edge 2 Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Roborock%20Qrevo%20Edge%202%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Roborock Qrevo Edge 2 Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Roborock%20Qrevo%20Edge%202%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Roborock Qrevo Edge 2 Pro\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Roborock%20Qrevo%20Edge%202%20Pro%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900JPHOP",
      "value": 4.8,
      "count": 63,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "robot-roborock-qrevo-curv-2-flow",
    "category": "robot",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "brand": "Roborock",
    "model": "Qrevo Curv 2 Flow",
    "name": "滾筒全自動洗拖烘掃地機器人",
    "price": {
      "currency": "TWD",
      "amount": 19999,
      "converted": 19999,
      "confidence": "2026-12-31 核對主商品、供貨及單件價格",
      "basis": "retailer_current",
      "note": "PChome Qrevo Curv 2 Flow 單件 NT$19,999。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL1CA900JA04J/000001_1783562731.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900JA04J",
    "buyLabel": "PChome",
    "specs": [
      "滾筒拖地",
      "20000Pa",
      "自動洗烘",
      "全能基站"
    ],
    "description": "每天都要拖餐桌下和孩子的遊戲區，滾筒會一邊轉動一邊清洗，減少把上一區的髒污帶到下一區。收工後由基站接手洗淨和烘乾。",
    "descriptionSources": [
      "https://taiwan.roborock.com/pages/roborock-qrevo-curv-2-flow"
    ],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "常拖餐桌周圍、預算在兩萬元內，可把滾筒即時清洗與基站洗烘列為優先條件。賣場評價較多，挑選時仍要分開看清潔表現、滾筒耗材費和售後維修條件。",
    "score": 95,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "次旗艦",
      "滾筒拖地",
      "自動洗烘"
    ],
    "releaseDate": "2026-01-19",
    "historicalLow": {
      "status": "found",
      "amount": 16836,
      "currency": "TWD",
      "converted": 16836,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900JA04J",
      "sourceTitle": "PChome 24h 購物：Roborock 石頭科技 Qrevo Curv2 Flow 滾筒全自動洗拖烘掃地機器人",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-01 顯示同型號可信新品公開價 NT$16,836，低於既有史低 NT$17,911。",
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
          "query": "site:reddit.com \"Roborock Qrevo Curv 2 Flow\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Roborock%20Qrevo%20Curv%202%20Flow%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roborock Qrevo Curv 2 Flow\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Roborock%20Qrevo%20Curv%202%20Flow%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Roborock Qrevo Curv 2 Flow\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Roborock%20Qrevo%20Curv%202%20Flow%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Roborock Qrevo Curv 2 Flow\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Roborock%20Qrevo%20Curv%202%20Flow%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Roborock Qrevo Curv 2 Flow\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Roborock%20Qrevo%20Curv%202%20Flow%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900JA04J",
      "value": 4.9,
      "count": 213,
      "checkedAt": "2026-12-31"
    }
  },
  {
    "id": "robot-ecovacs-x11-pro-plumbed",
    "category": "robot",
    "rank": 7,
    "budget": "premium",
    "channel": "tw",
    "brand": "Ecovacs",
    "model": "DEEBOT X11 PRO 上下水款",
    "name": "無限續航滾筒洗地機器人上下水款",
    "price": {
      "currency": "TWD",
      "amount": 22999,
      "converted": 22999,
      "confidence": "2026-12-29 核對同型號主商品價格、供貨與配送條件",
      "note": "三井 3C 商品 TX11PRO2，上下水款單機網路價，另選折價券與回饋金未扣。可宅配或門市取貨，實際日期請向賣場確認。",
      "basis": "retailer_current"
    },
    "image": "https://www.sanjing3c.com.tw/data/images/202608/TX11PRO2.jpg",
    "buyUrl": "https://www.sanjing3c.com.tw/prod-TX11PRO2.html",
    "buyLabel": "三井 3C 購物網（上下水款）",
    "specs": [
      "滾筒恆壓洗地",
      "自動上下水基站，適用於有固定進水與排水位置的空間",
      "氮化鎵瞬時快充",
      "全能基站，施工與接管配件需另確認"
    ],
    "description": "洗衣陽台或家事間已有給排水的位置，可以考慮這款自動上下水基站。滾筒加壓擦洗地板，回站省去手動換水，施工及接管配件需另確認。",
    "descriptionSources": ["https://www.sanjing3c.com.tw/prod-TX11PRO2.html", "https://tw.buy.yahoo.com/gdsale/ECOVACS-%E7%A7%91%E6%B2%83%E6%96%AF-DEEBOT-X11-PRO%E7%84%A1%E9%99%90%E7%BA%8C%E8%88%AA%E6%BB%BE%E7%AD%92%E6%B4%97%E5%9C%B0%E6%A9%9F%E5%99%A8%E4%BA%BA-%E6%8E%83%E5%9C%B0%E6%A9%9F%E5%99%A8%E4%BA%BA-11797803.html"],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "價格高、耗材成本需預留",
      "大型基站需要確認家中擺放空間"
    ],
    "bestFor": "想一次買到品牌最高階掃拖體驗、家中面積較大或有毛髮與拖地需求的人。",
    "recommendation": "有固定進排水位置，可利用自動換水減少照料。先把接管和施工費列入總預算。Yahoo 同款有一位買家提到使用十幾天後故障，未指明部位，購前可先問清楚主機和基站的送修流程。",
    "score": 95,
    "voltage": "110V 台灣通路",
    "warranty": "三井 3C 商品頁標示保固 1 年，主機與上下水組件的適用範圍請分別確認。",
    "tags": [
      "旗艦",
      "上下水",
      "滾筒洗地"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Ecovacs DEEBOT X11 PRO 上下水款: Yahoo購物中心 【ECOVACS 科沃斯】DEEBOT X11 PRO 上下水款 無限續航滾筒洗地機器人(滾筒恆壓洗地/超能基站/掃地機器人/自動上下水) 型號/規格不相符；LBJ Ecovacs DEEBOT X11 PRO 上下水款: 蝦皮商城 - 蝦皮直營 - 3C家電館 ECOVACS 科沃斯 DEEBOT X11 PRO 上下水款 無限續航滾筒洗地機器人 廠商直送 型號/規格不相符；LBJ Ecovacs DEEBOT X11 PRO 上下水款: 蝦皮商城 - Beutii質感家電選品 ECOVACS 科沃斯 DEEBOT X11 PRO 上下水款 無限續航滾筒洗地機器人 超能基站 Beutii 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-12-26",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"DEEBOT X11 PRO 上下水款\" 故障 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22DEEBOT%20X11%20PRO%20%E4%B8%8A%E4%B8%8B%E6%B0%B4%E6%AC%BE%22%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"DEEBOT X11 PRO 上下水款\" 故障 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22DEEBOT%20X11%20PRO%20%E4%B8%8A%E4%B8%8B%E6%B0%B4%E6%AC%BE%22%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"DEEBOT X11 PRO 上下水款\" 故障 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22DEEBOT%20X11%20PRO%20%E4%B8%8A%E4%B8%8B%E6%B0%B4%E6%AC%BE%22%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"DEEBOT X11 PRO 上下水款\" 故障 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22DEEBOT%20X11%20PRO%20%E4%B8%8A%E4%B8%8B%E6%B0%B4%E6%AC%BE%22%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C",
          "targetHost": "reddit.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "此品號對應自動上下水基站，未逐件列出接管配件，也未明示包含到府安裝。進排水位置、管材與施工費須先確認。"
    }
  },
  {
    "id": "robot-ecovacs-x11-pro",
    "category": "robot",
    "rank": 8,
    "budget": "premium",
    "channel": "tw",
    "brand": "Ecovacs",
    "model": "DEEBOT X11 PRO",
    "name": "無限續航滾筒洗地機器人",
    "price": {
      "currency": "TWD",
      "amount": 17999,
      "converted": 17999,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome DEEBOT X11 PRO 單件報價 NT$17,999。水箱版，排除上下水版。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0LA900J5HJ0/000001_1766715791.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL0L-A900JU2MC",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "滾筒洗地",
      "氮化鎵瞬時閃充",
      "GPT 級語音",
      "全能基站"
    ],
    "description": "飯後雙手忙著收餐具，可以用語音叫機器人來洗地。滾筒負責擦掉腳印和湯汁痕跡，回到基站時還能快速補充電力，方便接著清下一區。",
    "descriptionSources": [
      "https://www.ecovacs.com/tw/deebot-robotic-vacuum-cleaner/deebot-x11pro"
    ],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "價格高、耗材成本需預留",
      "大型基站需要確認家中擺放空間"
    ],
    "bestFor": "想一次買到品牌最高階掃拖體驗、家中面積較大或有毛髮與拖地需求的人。",
    "recommendation": "常清理硬地板、想減少手洗拖布的家庭，可比較這款的滾筒清洗與快充。先確認基站空間、耗材成本、買家對維護的評價及台灣送修方式，再和上下水款的安裝總價比較。",
    "score": 94,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "旗艦",
      "滾筒洗地",
      "快速回充"
    ],
    "releaseDate": "2025-09",
    "historicalLow": {
      "status": "found",
      "amount": 14999,
      "currency": "TWD",
      "converted": 14999,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL0L-A900JU2MC",
      "sourceTitle": "Lowcast 期間價格記錄｜ECOVACS 科沃斯 DEEBOT X11 PRO無限續航滾筒洗地機器人(氮化鎵瞬時閃充/GPT級語音控制/全能基站)",
      "evidenceSnippet": "2026-12-14 同一 PChome 商品 DMBL0L-A900JU2MC 的當日最低與收盤價均為 NT$14,999，原頁單件價相符且可加入購物車，當日庫存 20 件。ECOVACS DEEBOT X11 PRO 全能基站版，上午公開任選一件折 5,000 元，倉庫出貨。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-15",
      "note": "限 Lowcast 84 天記錄中可核實的單件價，未扣個人券、點數或刷卡回饋。排除上下水套組、福利品及 X12S PRO。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Ecovacs DEEBOT X11 PRO\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Ecovacs%20DEEBOT%20X11%20PRO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Ecovacs DEEBOT X11 PRO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Ecovacs%20DEEBOT%20X11%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Ecovacs DEEBOT X11 PRO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Ecovacs%20DEEBOT%20X11%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Ecovacs DEEBOT X11 PRO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Ecovacs%20DEEBOT%20X11%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Ecovacs DEEBOT X11 PRO\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Ecovacs%20DEEBOT%20X11%20PRO%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL0L-A900JU2MC",
      "value": 4.9,
      "count": 65,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "robot-ecovacs-t80-omni",
    "category": "robot",
    "rank": 11,
    "budget": "mid",
    "channel": "tw",
    "brand": "Ecovacs",
    "model": "DEEBOT T80 OMNI",
    "name": "滾筒活水洗地掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 16999,
      "converted": 16999,
      "basis": "retailer_current",
      "confidence": "2027-01-02 核對同款主商品售價及購買條件",
      "note": "Yahoo 品號 11812546，白色 T80 OMNI 單台 NT$16,999，宅配免運，未列固定到貨日。未扣信用卡或點數回饋。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/8155EE9BD1-SP-21163291.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11812546",
    "buyLabel": "Yahoo 購物中心",
    "specs": [
      "滾筒活水洗地",
      "16 倍壓強",
      "無縫貼邊",
      "全能基站"
    ],
    "description": "貓狗從陽台回來常在磁磚上留下一串腳印，活水滾筒會邊擦邊刮去髒水。沿著牆腳走時也能貼邊洗地，減少事後蹲下補擦的地方。",
    "descriptionSources": [
      "https://www.ecovacs.com/tw/deebot-robotic-vacuum-cleaner/deebot-t80-omni-white"
    ],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "同類推薦：列入 Ecovacs 次旗艦代表機種，適合和同品牌下一階機型一起比較。",
    "score": 91,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 購物中心標示新品，原廠保固 1 年，範圍為產品故障。保留購買憑證，耗材依保證書條款。",
    "tags": [
      "次旗艦",
      "滾筒洗地",
      "貼邊清潔"
    ],
    "releaseDate": "2025-05",
    "historicalLow": {
      "status": "found",
      "amount": 12999,
      "currency": "TWD",
      "converted": 12999,
      "sourceUrl": "https://www.momoshop.com.tw/product/14001201",
      "sourceTitle": "Ecovacs DEEBOT T80 OMNI 同型號原通路商品頁",
      "evidenceSnippet": "2026-11-01 人工核對同型號新品公開價 12999 TWD，低於既有史低 14999。momo 所選T80 OMNI主商品11/01–11/15活動已開始，單件折12801後12999元，折前25800；goodsStock1，可選數量1，不再沿用尚未開賣標籤。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-01",
      "note": "同型號可信新品公開價；排除個人券、點數、信用卡回饋、二手、福利、展示、拆封與整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 DEEBOT T80 OMNI 使用者跨站回報，拖地後滾筒、機內污水箱或水路容易產生明顯異味，需要頻繁清洗與晾乾。",
      "issues": [
        {
          "title": "拖地後滾筒／污水路徑異味",
          "detail": "回報涵蓋滾筒拖布、機內污水箱與清潔縫隙；部分可藉由清洗、晾乾或清潔錠暫時改善，也有污水未正常排空而送修仍未解決的案例。若對異味敏感，應在退換貨期內連續測試拖地、基站排水與烘乾，並依原廠方式清潔水路。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "T80 dirt water Tank Always full",
              "url": "https://www.reddit.com/r/ecovacs/comments/1pgc172/t80_dirt_water_tank_always_full/"
            },
            {
              "platform": "Reddit",
              "title": "Is the T80S Omni worth it?",
              "url": "https://www.reddit.com/r/ecovacs/comments/1ue7oax/is_the_t80s_omni_worth_it/"
            },
            {
              "platform": "Reddit",
              "title": "I will always avoid Ecovacs like the plague.",
              "url": "https://www.reddit.com/r/RobotVacuums/comments/1un38ek/i_will_always_avoid_ecovacs_like_the_plague/"
            },
            {
              "platform": "Reddit",
              "title": "Which robot vacuum needs the least amount of maintenance?",
              "url": "https://www.reddit.com/r/RobotVacuums/comments/1rugldo/which_robot_vacuum_needs_the_least_amount_of/"
            },
            {
              "platform": "Mobile01",
              "title": "第一次買掃拖機器人，科沃斯T80 OMNI推薦嗎~",
              "url": "https://www.mobile01.com/topicdetail.php?f=728&t=7248442"
            }
          ]
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "宅配未列到府安裝。請自行安排基站擺放、插座與網路，確認門檻、家具間距及水箱取放空間。"
    }
  },
  {
    "id": "robot-ecovacs-t50-pro",
    "category": "robot",
    "rank": 12,
    "budget": "mid",
    "channel": "tw",
    "brand": "Ecovacs",
    "model": "DEEBOT T50 PRO OMNI",
    "name": "超薄全覆蓋全能旗艦掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 14999,
      "converted": 14999,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0LA900IDIPA/000001_1763087835.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL0L-A900IDIPA",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "81mm 超薄",
      "高溫洗烘",
      "萬物沿邊",
      "OMNI 基站"
    ],
    "description": "床底積灰又不方便挪床，這台掃拖機器人高約 8.1 公分，還能沿著牆邊清掃。先量過床架最低處，再看能否深入靠牆那一側。",
    "descriptionSources": ["https://www.sinya.com.tw/prod/210083"],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "同類推薦：列入 Ecovacs 次旗艦代表機種，適合和同品牌下一階機型一起比較。",
    "score": 89,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "次旗艦",
      "超薄",
      "沿邊清潔"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Ecovacs DEEBOT T50 PRO OMNI: Momo富邦購物 【ECOVACS 科沃斯】DEEBOT T50 PRO OMNI豪華耗材禮盒 型號/規格不相符；LBJ Ecovacs DEEBOT T50 PRO OMNI: Momo富邦購物 (店+)【ECOVACS 科沃斯】DEEBOT T50 PRO OMNI 超薄全覆蓋全能旗艦掃拖機器人 型號/規格不相符；LBJ Ecovacs DEEBOT T50 PRO OMNI: 蝦皮購物 - zhi cheng 科沃斯Ecovacs Deebot T30S T30 N30 N30 Pro Omni T50 Pro 拖把架備用2件 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Ecovacs DEEBOT T50 PRO OMNI\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Ecovacs%20DEEBOT%20T50%20PRO%20OMNI%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Ecovacs DEEBOT T50 PRO OMNI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Ecovacs%20DEEBOT%20T50%20PRO%20OMNI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Ecovacs DEEBOT T50 PRO OMNI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Ecovacs%20DEEBOT%20T50%20PRO%20OMNI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Ecovacs DEEBOT T50 PRO OMNI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Ecovacs%20DEEBOT%20T50%20PRO%20OMNI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Ecovacs DEEBOT T50 PRO OMNI\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Ecovacs%20DEEBOT%20T50%20PRO%20OMNI%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-ecovacs-n50",
    "category": "robot",
    "rank": 13,
    "budget": "mid",
    "channel": "tw",
    "brand": "Ecovacs",
    "model": "DEEBOT N50",
    "name": "強清潔全能掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 13980,
      "converted": 13980,
      "confidence": "2026-12-18 核對原商品主區公開價與供貨條件",
      "note": "myfone 網路門市 DEEBOT N50 全能基站版網路限定價 NT$13,980，未扣電信綁約、個人券、點數或刷卡優惠。",
      "basis": "retailer_current"
    },
    "image": "https://www.myfone.com.tw/website_twmf/uploads_product/website_158/037/328/ECP0015803732804_1_20874187.jpg",
    "buyUrl": "https://www.myfone.com.tw/mfo/buy/prod/P0000203733101",
    "buyLabel": "myfone 網路門市｜DEEBOT N50",
    "specs": [
      "20000Pa",
      "雙恆貼邊",
      "全能基站",
      "強清潔定位"
    ],
    "description": "牆腳和櫃邊常有寵物掉毛與飼料碎屑，邊刷和拖布都能貼近邊緣清潔。吸完碎屑再濕拖，回站還能用熱水洗掉拖布上的髒污。",
    "descriptionSources": ["https://www.myfone.com.tw/mfo/buy/prod/P0000203733101"],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "ECOVACS 次旗艦/高 CP 補位：想要 OMNI 基站但預算不想上 X/T 旗艦線時可看。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "myfone 商品規格未列保固年限，購買前請核對台灣保固及送修方式。",
    "tags": [
      "次旗艦",
      "CP 值",
      "全能基站"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 12999,
      "currency": "TWD",
      "converted": 12999,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL0L-A900J0KF3",
      "sourceTitle": "Lowcast 比價趨勢：PChome ECOVACS 科沃斯 DEEBOT N50 強清潔全能掃拖機器人(20000Pa/雙恆貼邊/全能基站)",
      "evidenceSnippet": "Lowcast 同一刊登 DMBL0L-A900J0KF3 於 2026-10-20 收盤價為 NT$12,999。當日 PChome 同 SKU 公開價格同值，API Qty 2。",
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
          "query": "site:reddit.com \"Ecovacs DEEBOT N50\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Ecovacs%20DEEBOT%20N50%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Ecovacs DEEBOT N50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Ecovacs%20DEEBOT%20N50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Ecovacs DEEBOT N50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Ecovacs%20DEEBOT%20N50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Ecovacs DEEBOT N50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Ecovacs%20DEEBOT%20N50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Ecovacs DEEBOT N50\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Ecovacs%20DEEBOT%20N50%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-dreame-x60-master",
    "category": "robot",
    "rank": 14,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dreame",
    "model": "X60 Master",
    "name": "AI 藍光辨識超薄掃拖旗艦機低矮版",
    "price": {
      "currency": "TWD",
      "amount": 31911,
      "converted": 31911,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL3EA900JZ3SP/000001_1780033309.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL3E-A900JZ3SP",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "7.95cm 超薄",
      "36000Pa",
      "AI 藍光辨識",
      "低矮版旗艦"
    ],
    "description": "想把掃拖基站藏進矮櫃，可以先看這款低矮版。主機的雷射頭降下後高約 7.95 公分，方便深入床底，也有藍光輔助辨識髒污。",
    "descriptionSources": ["https://www.dreametech.com.tw/categories/dreame-x60-master", "https://www.dreametech.com.tw/blog/posts/robot-vacuum-obstacle-climbing-avoidance"],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "價格高、耗材成本需預留",
      "大型基站需要確認家中擺放空間"
    ],
    "bestFor": "想一次買到品牌最高階掃拖體驗、家中面積較大或有毛髮與拖地需求的人。",
    "recommendation": "同類推薦：列入 Dreame 旗艦代表機種，適合和同品牌下一階機型一起比較。",
    "score": 95,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "旗艦",
      "超薄",
      "AI 辨識"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 28719,
      "currency": "TWD",
      "converted": 28719,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL3E-A900JZ3SP",
      "sourceTitle": "Lowcast 比價趨勢：PChome Dreame 追覓科技 X60 Master AI藍光辨識超薄掃拖旗艦機(低矮版/7.95cm超薄機身/36000Pa超強吸力)",
      "evidenceSnippet": "Lowcast 同一刊登 DMBL3E-A900JZ3SP 於 2026-11-02 收盤價為 NT$28,719。當日 PChome 同 SKU 公開價格同值，API Qty 9。",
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
          "query": "site:reddit.com \"Dreame X60 Master\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dreame%20X60%20Master%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dreame X60 Master\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dreame%20X60%20Master%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dreame X60 Master\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dreame%20X60%20Master%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dreame X60 Master\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dreame%20X60%20Master%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dreame X60 Master\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dreame%20X60%20Master%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-dreame-d30-ultra-ce",
    "category": "robot",
    "rank": 15,
    "budget": "mid",
    "channel": "tw",
    "brand": "Dreame",
    "model": "D30 Ultra CE",
    "name": "全能掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 9811,
      "converted": 9811,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL3EA900JY4G0/000001_1780033612.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL3E-A900JY4G0",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "全能基站",
      "掃拖一體",
      "自動清潔",
      "入門旗艦功能"
    ],
    "description": "客廳地毯和磁磚交錯，拖布可自動抬升，減少把水帶上地毯的機會。清掃結束後基站會清潔洗布盤並以熱風烘乾拖布。",
    "descriptionSources": ["https://www.dreametech.com.tw/zh-hant/products/d30-ultra-ce"],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "同類推薦：列入 Dreame 次旗艦代表機種，適合和同品牌下一階機型一起比較。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "次旗艦",
      "全能基站",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8829,
      "currency": "TWD",
      "converted": 8829,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL3E-A900JY4G0",
      "sourceTitle": "PChome 24h 購物：【Dreame 追覓科技】D30 Ultra CE 全能掃拖機器人",
      "evidenceSnippet": "PChome 24h 購物於 2026-10-28 顯示同型號可信新品公開價 NT$8,829，低於既有史低 NT$8,982。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-28",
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
          "query": "site:reddit.com \"Dreame D30 Ultra CE\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dreame%20D30%20Ultra%20CE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dreame D30 Ultra CE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dreame%20D30%20Ultra%20CE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dreame D30 Ultra CE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dreame%20D30%20Ultra%20CE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dreame D30 Ultra CE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dreame%20D30%20Ultra%20CE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dreame D30 Ultra CE\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dreame%20D30%20Ultra%20CE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-narwal-freo-z-ultra",
    "category": "robot",
    "rank": 16,
    "budget": "premium",
    "channel": "tw",
    "brand": "Narwal",
    "model": "Freo Z Ultra",
    "name": "真雙目 AI 掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 14911,
      "converted": 14911,
      "confidence": "PChome 2026-11-04 exact-model 公開價；有正值 Price.Low 時優先於 Price.P",
      "basis": "retailer_current",
      "note": "2026-11-04 下午重新查核：PChome exact SKU DMBL4U-A900JA072；Price.P=14911元，Qty=6。本輪報價取代先前活動報價；不另扣個人券、點數、信用卡回饋或贈品。供電、保固與安裝邊界仍依商品卡，實際配送安裝需由通路確認。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL4UA900JA072/000001_1766479545.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL4U-A900JA072",
    "buyLabel": "PChome",
    "specs": [
      "真雙目 AI",
      "熱水熱烘",
      "零纏繞 2.0",
      "自動集塵"
    ],
    "description": "散落地面的玩具和長頭髮讓掃地變得費工，雙鏡頭能協助辨識沿途障礙，防纏繞滾刷也能減少卡髮。回站可自動集塵並洗烘拖布。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMBL4U-A900JA072"],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "價格高、耗材成本需預留",
      "大型基站需要確認家中擺放空間"
    ],
    "bestFor": "想一次買到品牌最高階掃拖體驗、家中面積較大或有毛髮與拖地需求的人。",
    "recommendation": "同類推薦：列入 Narwal 旗艦代表機種，適合和同品牌下一階機型一起比較。",
    "score": 92,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "旗艦",
      "AI 避障",
      "熱水熱烘"
    ],
    "releaseDate": "2024-09-06",
    "historicalLow": {
      "status": "found",
      "amount": 14911,
      "currency": "TWD",
      "converted": 14911,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL4U-A900JA072",
      "sourceTitle": "Lowcast 比價趨勢：PChome narwal 雲鯨 Freo Z Ultra《靚睛鯨》真雙目AI掃拖機器人-銀白色(熱水熱烘/零纏繞2.0/自動集塵/8核心雙晶片)",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DMBL4U-A900JA072 的 63 天價格記錄最低為 NT$14,911，2026-11-23 歷史點同額；當日原頁同款主商品公開價、可購動作及配送可重現，API Qty 5。",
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
          "query": "site:reddit.com \"Narwal Freo Z Ultra\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Narwal%20Freo%20Z%20Ultra%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Narwal Freo Z Ultra\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Narwal%20Freo%20Z%20Ultra%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Narwal Freo Z Ultra\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Narwal%20Freo%20Z%20Ultra%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Narwal Freo Z Ultra\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Narwal%20Freo%20Z%20Ultra%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Narwal Freo Z Ultra\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Narwal%20Freo%20Z%20Ultra%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL4U-A900JA072",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "robot-narwal-flow-2",
    "category": "robot",
    "rank": 17,
    "budget": "premium",
    "channel": "global",
    "brand": "Narwal",
    "model": "Flow 2",
    "name": "滾筒洗地旗艦掃拖機器人",
    "price": {
      "currency": "EUR",
      "amount": 949,
      "converted": 33278,
      "confidence": "2027-01-01 核對同版本單件或套裝售價與供貨條件，依 ExchangeRate-API 2027-01-01 匯率換算",
      "note": "Narwal 德國官網黑色標準基站套裝含當地稅 EUR 949。精簡基站款另有預購交期。未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "basis": "retailer_current"
    },
    "image": "https://de.narwal.com/cdn/shop/files/narwal-flow-2-saugroboter-mit-selbstreinigung-9224922_1200x1200.png?v=1781597108",
    "buyUrl": "https://de.narwal.com/products/narwal-flow-2-saugroboter-mit-selbstreinigung?variant=52366680523028",
    "buyLabel": "Narwal 德國官方／台灣配送待確認",
    "specs": [
      "31000Pa",
      "60 度熱水洗",
      "4cm 越障",
      "滾筒刷洗地"
    ],
    "description": "德國版可用熱水搭配循環拖布擦洗地面，適合廚房常有油漬、客廳又容易積毛的家庭。從海外購入前要先確認基站電壓和耗材供應。",
    "descriptionSources": [
      "https://de.narwal.com/products/narwal-flow-2-saugroboter-mit-selbstreinigung?variant=52366680523028"
    ],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "海外購買價格波動大",
      "需確認電壓、插頭、耗材與台灣保固"
    ],
    "bestFor": "想追新款、可接受海外購買與保固風險，並願意自行確認電壓與耗材的人。",
    "recommendation": "常清理廚房油漬，可參考德國版滾筒洗地的使用評價。比較台灣機種時要加計運費和進口稅，並先查清基站電壓、插頭、耗材和海外送修成本。",
    "score": 90,
    "voltage": "海外版本，需確認 100-240V、插頭與變壓器需求",
    "warranty": "可能無台灣保固，購買前需向通路確認",
    "tags": [
      "旗艦",
      "海外參考",
      "滾筒洗地"
    ],
    "releaseDate": "2026-04-20",
    "historicalLow": {
      "status": "not_found",
      "amount": null,
      "currency": "EUR",
      "converted": null,
      "sourceUrl": "",
      "sourceTitle": "",
      "evidenceSnippet": "",
      "sourceKind": "not_found",
      "confidence": "not_found",
      "checkedAt": "2026-08-28",
      "note": "先前查核 Narwal 德國官網、BigGo、FindPrice 與 LBJ，未取得黑色標準套裝可驗證且有日期的歷史低點。未採第三方賣家或其他基站組合報價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Narwal Flow 2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Narwal%20Flow%202%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Narwal Flow 2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Narwal%20Flow%202%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Narwal Flow 2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Narwal%20Flow%202%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Narwal Flow 2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Narwal%20Flow%202%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Narwal Flow 2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Narwal%20Flow%202%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-narwal-freo-z10-ultra",
    "category": "robot",
    "rank": 18,
    "budget": "mid",
    "channel": "global",
    "brand": "Narwal",
    "model": "Freo Z10 Ultra",
    "name": "18,000Pa AI 視覺全能掃拖機器人",
    "price": {
      "currency": "USD",
      "amount": 551.69,
      "converted": 18299,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-15 Geekbuying 灰色 528438 缺貨，外連其他通路的金額不適用。 保留先前參考價 USD 551.69，購前請先確認供貨與實際金額。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://img.gkbcdn.com/p/2025-04-11/Narwal-Freo-Z10-Ultra-Robot-Vacuum-with-Base-Station-Gray-528438-0._w315_.jpg",
    "buyUrl": "https://www.geekbuying.com/item/Narwal-Freo-Z10-Ultra-Robot-Vacuum-with-Base-Station-Gray-528438.html",
    "buyLabel": "Geekbuying（當日價格／供貨待確認）",
    "specs": [
      "18000Pa",
      "AI 視覺避障",
      "45-75 度熱水洗",
      "All-in-One Dock"
    ],
    "description": "毛孩的玩具常散落在走道上，視覺避障能協助繞開障礙。這款海外版掃拖機器人回座後可用熱水洗布，跨區使用前要核對供電與保固。",
    "descriptionSources": [
      "https://www.geekbuying.com/item/Narwal-Freo-Z10-Ultra-Robot-Vacuum-with-Base-Station-Gray-528438.html"
    ],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "海外購買價格波動大",
      "需確認電壓、插頭、耗材與台灣保固"
    ],
    "bestFor": "想追新款、可接受海外購買與保固風險，並願意自行確認電壓與耗材的人。",
    "recommendation": "海外參考：用來對照 Narwal 台灣上市機種與同級旗艦功能差異。",
    "score": 87,
    "voltage": "海外版本，需確認 100-240V、插頭與變壓器需求",
    "warranty": "可能無台灣保固，購買前需向通路確認",
    "tags": [
      "次旗艦",
      "海外參考",
      "熱水洗拖"
    ],
    "releaseDate": "2025-04-15",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Narwal Freo Z10 Ultra: 蝦皮商城 - Narwal 雲鯨台灣 Narwal 雲鯨掃地機專用銀離子抗菌拖布2入(Freo X Ultra/Freo Z Ultra/ Freo Z10) 型號/規格不相符；LBJ Narwal Freo Z10 Ultra: 蝦皮商城 - Narwal 雲鯨台灣 Narwal 雲鯨一次性集塵袋1組3入 (適用於Freo X Ultra/Freo X Plus/Freo Z10) 型號/規格不相符；LBJ Narwal Freo Z10 Ultra: 蝦皮商城 - Narwal 雲鯨台灣 Narwal 雲鯨專用集塵盒1入（Freo X Ultra/Freo X Plus/Freo Z10) 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Narwal Freo Z10 Ultra\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Narwal%20Freo%20Z10%20Ultra%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Narwal Freo Z10 Ultra\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Narwal%20Freo%20Z10%20Ultra%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Narwal Freo Z10 Ultra\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Narwal%20Freo%20Z10%20Ultra%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Narwal Freo Z10 Ultra\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Narwal%20Freo%20Z10%20Ultra%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Narwal Freo Z10 Ultra\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Narwal%20Freo%20Z10%20Ultra%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-irobot-max-705",
    "category": "robot",
    "rank": 19,
    "budget": "premium",
    "channel": "tw",
    "brand": "iRobot",
    "model": "Roomba Max 705 Combo",
    "name": "全能滾筒旗艦機皇掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 24681,
      "converted": 24681,
      "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心自營，Roomba Max 705 Combo 單件公開價 NT$24,681。滿1件享95折，活動至 2027-03-31T23:59:59+08:00。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0JA900JCCJT/000001_1782802020.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11897921",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "滾筒旗艦",
      "全能掃拖",
      "自動基站",
      "Combo 系列"
    ],
    "description": "開放式廚房的油點容易一路踩到餐廳，熱水滾筒能在拖地時持續刷洗。回座後由基站洗淨並以熱風烘乾，省去拆洗濕拖布的步驟。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11897921"],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "價格高、耗材成本需預留",
      "大型基站需要確認家中擺放空間"
    ],
    "bestFor": "想一次買到品牌最高階掃拖體驗、家中面積較大或有毛髮與拖地需求的人。",
    "recommendation": "同類推薦：列入 iRobot 旗艦代表機種，適合和同品牌下一階機型一起比較。",
    "score": 90,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場標示 1 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "旗艦",
      "滾筒",
      "Roomba"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 18991,
      "currency": "TWD",
      "converted": 18991,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL0J-A900JCCJT",
      "sourceTitle": "Lowcast 比價趨勢：PChome iRobot 【美國機器人】Roomba Max 705 Combo 全能滾筒旗艦機皇掃拖機器人",
      "evidenceSnippet": "Lowcast 同刊登 DMBL0J-A900JCCJT 逐日價格於 2026-11-14 收在 NT$18,991。同日 PChome 同 SKU 原商品主區公開價格相同，API Qty 14。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-15",
      "note": "依同型號台灣新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Roomba Max 705 Combo 使用者回報 AutoWash 基站排水或密封異常，造成髒水滯留、滴漏或基站淹水。",
      "issues": [
        {
          "title": "AutoWash 基站排水／密封異常與漏水",
          "detail": "回報包含拖地時滴出髒水、基站積水與「清潔基站／污水箱」錯誤；部分使用者安裝官方橡膠密封件後仍復發，建議收到後先更新基站韌體並在退換貨期內反覆測試洗拖、排水與密封。",
          "reportCount": 8,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Roomba max 705 combo dripping while mopping",
              "url": "https://www.reddit.com/r/roomba/comments/1qed9m7/roomba_max_705_combo_dripping_while_mopping/"
            },
            {
              "platform": "Reddit",
              "title": "Received an email identifying an issue with some units",
              "url": "https://www.reddit.com/r/roomba/comments/1syg74a/received_an_email_identifying_an_issue_with_some/"
            },
            {
              "platform": "Reddit",
              "title": "New Roomba Max 705 Combo + Base AutoWash Owner",
              "url": "https://www.reddit.com/r/roomba/comments/1p4794b/new_roomba_max_705_combo_base_autowash_owner/"
            },
            {
              "platform": "Reddit",
              "title": "705 combo made a mass in the dock",
              "url": "https://www.reddit.com/r/roomba/comments/1on7j42/705_combo_made_a_mass_in_the_dock/"
            },
            {
              "platform": "BBB",
              "title": "iRobot Corporation | BBB Complaints",
              "url": "https://www.bbb.org/us/ma/bedford/profile/vacuum-cleaning-systems/irobot-corporation-0021-91391/complaints?page=5"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "robot-irobot-plus-505",
    "category": "robot",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRobot",
    "model": "Roomba Plus 505 Combo",
    "name": "熱旋風延邊避障全能掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 12999,
      "converted": 12999,
      "confidence": "2026-12-25 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "Yahoo 此刊登已停售，尚未確認同版本替代賣場。保留先前參考價，購買前請確認供貨及實際售價。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0JA900ITF7U/000001_1782802931.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12225717",
    "buyLabel": "Yahoo 購物中心（自營）（原刊登已停售）",
    "specs": [
      "熱旋風",
      "延邊避障",
      "全能掃拖",
      "自動基站"
    ],
    "description": "桌腳周圍容易堆積餅乾屑，沿邊清潔設計能讓拖布伸向家具邊緣，遇到雜物也能協助避開。每天掃拖完，基座會自動收走塵盒裡的灰塵。",
    "descriptionSources": ["https://irobot.tw/products/roomba-plus/roomba-plus-505/"],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "同類推薦：列入 iRobot 次旗艦代表機種，適合和同品牌下一階機型一起比較。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場標示 1 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "次旗艦",
      "延邊清潔",
      "Roomba"
    ],
    "releaseDate": "2025-03-23",
    "historicalLow": {
      "status": "found",
      "amount": 12911,
      "currency": "TWD",
      "converted": 12911,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1287628893&cgp=12999",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 iRobot Roomba Plus 505 Combo 掃拖機器人",
      "evidenceSnippet": "Yahoo 購物中心 iRobot Roomba Plus 505 Combo 掃拖機器人（品號 12225717）。LBJ 價格歷史顯示，2026-10-24 的最低價為 NT$12,911。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "限總代理保固一年新品。另見 NT$11,999 的盒損品，已排除。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Roomba Plus 505 Combo 使用者回報基站雖啟動自動集塵，機器內集塵盒仍未排空，必須手動倒垃圾。",
      "issues": [
        {
          "title": "自動集塵無法排空機器集塵盒",
          "detail": "回報包含原機、替換主機與替換基站都只在第一次或完全無法排空；購買後應以有毛髮與灰塵的實際清掃測試多次自動集塵，並確認退換貨期。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Roomba 505 Plus not emptying dust bin",
              "url": "https://www.reddit.com/r/roomba/comments/1srz7jm/roomba_505_plus_not_emptying_dust_bin/"
            },
            {
              "platform": "Best Buy",
              "title": "Decent navigation but plagued with issues",
              "url": "https://www.bestbuy.com/site/reviews/irobot-roomba-505-combo-vacuum-mop-autowash-dock-extending-spinning-mop-pads-self-empties-pad-wash-heated-dry-lidar-black/10187359?page=5"
            },
            {
              "platform": "Best Buy",
              "title": "Questions and Answers: iRobot Roomba 505 Combo",
              "url": "https://www.bestbuy.com/site/questions/irobot-roomba-505-combo-vacuum-mop-autowash-dock-extending-spinning-mop-pads-self-empties-pad-wash-heated-dry-lidar-black/10747590?includeAiContent=true&page=2&pageSize=20&sku=10747590"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "robot-irobot-plus-405",
    "category": "robot",
    "rank": 21,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRobot",
    "model": "Roomba Plus 405 Combo",
    "name": "旋風全能掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 13281,
      "converted": 13281,
      "confidence": "2026-12-22 核對原商品主區公開價與供貨條件",
      "note": "Yahoo 購物中心自營 Roomba Plus 405 Combo 單件 NT$13,281，未另扣點數、個人券或信用卡回饋。公開活動至 2027-03-31 23:59（台灣時間）。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0JA900ITF88/000001_1782803241.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E7%BE%8E%E5%9C%8BiRobot-Roomba-Plus-405-Combo-%E5%85%A8%E8%83%BD%E6%97%8B%E9%A2%A8%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA-%E7%B8%BD%E4%BB%A3%E7%90%86%E4%BF%9D%E5%9B%BA1-1%E5%B9%B4-11627286.html",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "旋風清潔",
      "全能掃拖",
      "自動基站",
      "Combo 系列"
    ],
    "description": "客廳鋪了小地毯，平時想連同周圍地板一起清潔，可用雙旋轉拖布加壓刷洗硬地。偵測到地毯時拖布會抬起，減少沾濕毯面。",
    "descriptionSources": ["https://irobot.tw/products/roomba-plus/roomba-plus-405/"],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "同類推薦：列入 iRobot 次旗艦代表機種，適合和同品牌下一階機型一起比較。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 官方直營賣場標示總代理保固 1 年。",
    "tags": [
      "次旗艦",
      "Roomba",
      "均衡"
    ],
    "releaseDate": "2025-03-23",
    "historicalLow": {
      "status": "found",
      "amount": 12111,
      "currency": "TWD",
      "converted": 12111,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL0J-A900ITF88",
      "sourceTitle": "Lowcast 比價趨勢：PChome iRobot 【美國機器人】Roomba Plus 405 Combo 旋風全能掃拖機器人",
      "evidenceSnippet": "Lowcast 同一刊登 DMBL0J-A900ITF88 於 2026-10-23 收盤價為 NT$12,111。當日 PChome 同 SKU 公開價格同值，API Qty 5。",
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
          "query": "site:reddit.com \"iRobot Roomba Plus 405 Combo\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRobot%20Roomba%20Plus%20405%20Combo%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRobot Roomba Plus 405 Combo\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRobot%20Roomba%20Plus%20405%20Combo%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRobot Roomba Plus 405 Combo\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRobot%20Roomba%20Plus%20405%20Combo%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRobot Roomba Plus 405 Combo\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRobot%20Roomba%20Plus%20405%20Combo%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRobot Roomba Plus 405 Combo\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRobot%20Roomba%20Plus%20405%20Combo%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/%E7%BE%8E%E5%9C%8BiRobot-Roomba-Plus-405-Combo-%E5%85%A8%E8%83%BD%E6%97%8B%E9%A2%A8%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA-%E7%B8%BD%E4%BB%A3%E7%90%86%E4%BF%9D%E5%9B%BA1-1%E5%B9%B4-11627286.html",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "robot-irobot-205-combo",
    "category": "robot",
    "rank": 22,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRobot",
    "model": "Roomba 205 Combo",
    "name": "自動壓縮集塵掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 12780,
      "converted": 12780,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0JA900J02LR/000001_1782803287.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL0J-A900J02LR",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "自動壓縮集塵",
      "掃拖一體",
      "Combo 系列",
      "極夜黑"
    ],
    "description": "套房走道放不下大型集塵座，這台直接在機身內壓縮灰塵和碎屑，只需留出充電座的位置。採無袋式設計，也省去定期添購集塵袋。",
    "descriptionSources": ["https://irobot.tw/products/roomba/roomba-205-combo/"],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "iRobot 次旗艦補位：比 Plus/Max 便宜，仍保留 Roomba Combo 掃拖與自動集塵核心體驗。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "次旗艦",
      "自動集塵",
      "Roomba"
    ],
    "releaseDate": "2025-03-23",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ iRobot Roomba 205 Combo: Momo富邦購物 (店+)寵愛淨 副廠 IROBOT Roomba 105 / 205 Combo 集塵 主刷 邊刷 濾網 塵袋 拖布 配件 耗材 型號/規格不相符；LBJ iRobot Roomba 205 Combo: Momo富邦購物 (店+)3入邊刷 適用iRobot Roomba Combo Essential 105 205 405 505 705 Vac 型號/規格不相符；LBJ iRobot Roomba 205 Combo: Momo富邦購物 【iRobot】Roomba Combo Essential 105 205 405 505 705 Vac 原廠專用三腳邊刷3支(原廠公司貨) 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"iRobot Roomba 205 Combo\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRobot%20Roomba%20205%20Combo%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRobot Roomba 205 Combo\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRobot%20Roomba%20205%20Combo%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRobot Roomba 205 Combo\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRobot%20Roomba%20205%20Combo%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRobot Roomba 205 Combo\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRobot%20Roomba%20205%20Combo%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRobot Roomba 205 Combo\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRobot%20Roomba%20205%20Combo%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-eufy-omni-s2",
    "category": "robot",
    "rank": 23,
    "budget": "premium",
    "channel": "tw",
    "brand": "eufy",
    "model": "Omni S2",
    "name": "12 合 1 自清潔 AI 掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 27990,
      "converted": 27990,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome Omni S2 品號公開報價 NT$27,990。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL2DA900JOEN3/000001_1782120334.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL2D-A900JOEN3",
    "buyLabel": "PChome",
    "specs": [
      "12 合 1 基站",
      "AI 掃拖",
      "自清潔",
      "全能機器人"
    ],
    "description": "從硬地板掃到客廳地毯，機器人能調整吸力並抬起拖把。回到硬地時由自清潔滾筒加壓擦洗，適合家裡混用多種地面材質的人。",
    "descriptionSources": [
      "https://eufy.com.tw/tw/products/t2081w11"
    ],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "價格高、耗材成本需預留",
      "大型基站需要確認家中擺放空間"
    ],
    "bestFor": "想一次買到品牌最高階掃拖體驗、家中面積較大或有毛髮與拖地需求的人。",
    "recommendation": "硬地和地毯交錯、希望少清洗拖布時，再考慮為 S2 的自動調整和基站加價。這個賣場的評價仍少，購前宜確認耗材供應和過保維修費。",
    "score": 90,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "旗艦",
      "AI 掃拖",
      "自清潔"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 26747,
      "currency": "TWD",
      "converted": 26747,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL2D-A900JOEN3",
      "sourceTitle": "eufy Omni S2 原商品頁",
      "evidenceSnippet": "2026-12-13 原商品主標題：Omni S2 12合1自清潔AI掃拖機器人；PChome DMBL2D-A900JOEN3 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 15；採公開價 NT$26,747。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-13",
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
          "query": "site:reddit.com \"eufy Omni S2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22eufy%20Omni%20S2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"eufy Omni S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22eufy%20Omni%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"eufy Omni S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22eufy%20Omni%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"eufy Omni S2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22eufy%20Omni%20S2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"eufy Omni S2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22eufy%20Omni%20S2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL2D-A900JOEN3",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-30"
    }
  },
  {
    "id": "robot-eufy-omni-e25",
    "category": "robot",
    "rank": 24,
    "budget": "mid",
    "channel": "tw",
    "brand": "eufy",
    "model": "Omni E25",
    "name": "自清潔掃拖一體全能機器人",
    "price": {
      "currency": "TWD",
      "amount": 11111,
      "converted": 11111,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome Omni E25 品號公開報價 NT$11,111。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL2DA900IUBA2/000001_1782120226.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL2D-A900IUBA2",
    "buyLabel": "PChome",
    "specs": [
      "20000Pa",
      "活水洗地",
      "零纏繞伸縮滾刷",
      "自清潔基站"
    ],
    "description": "梳頭後的浴室門口常同時有落髮和腳印，伸縮滾刷能減少髮絲纏繞，再用活水洗地。回到自清潔基站後，少一道手洗拖布的工夫。",
    "descriptionSources": [
      "https://eufy.com.tw/tw/products/t2353w11"
    ],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "家裡常有頭髮和腳印，又想控制預算，可先比較 E25 的伸縮滾刷與活水洗地。賣場評價可參考清潔體驗，另向代理商確認滾刷耗材價格和基站送修方式。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "次旗艦",
      "活水洗地",
      "零纏繞"
    ],
    "releaseDate": "2025-05-27",
    "historicalLow": {
      "status": "found",
      "amount": 10397,
      "currency": "TWD",
      "converted": 10397,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL2D-A900IUBA2",
      "sourceTitle": "Lowcast 比價趨勢：PChome Anker eufy Omni E25 自清潔掃拖一體全能機器人/掃地機器人(活水洗地/零纏繞伸縮滾刷/20000PA大吸力)",
      "evidenceSnippet": "Lowcast 同刊登 DMBL2D-A900IUBA2 逐日價格於 2026-11-12 收在 NT$10,397。同日 PChome 同 SKU 原商品公開價格相同，API Qty 2。",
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
          "query": "site:reddit.com \"eufy Omni E25\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22eufy%20Omni%20E25%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"eufy Omni E25\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22eufy%20Omni%20E25%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"eufy Omni E25\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22eufy%20Omni%20E25%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"eufy Omni E25\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22eufy%20Omni%20E25%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"eufy Omni E25\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22eufy%20Omni%20E25%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL2D-A900IUBA2",
      "value": 4.9,
      "count": 55,
      "checkedAt": "2026-12-30"
    }
  },
  {
    "id": "robot-eufy-omni-c28",
    "category": "robot",
    "rank": 25,
    "budget": "mid",
    "channel": "tw",
    "brand": "eufy",
    "model": "Omni C28",
    "name": "自清潔掃拖一體全能機器人",
    "price": {
      "currency": "TWD",
      "amount": 12341,
      "converted": 12341,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 Omni C28 單件 NT$12,341。單件 95折，活動至 2027/03/31 23:59:59（台灣時間）。本商品刊登較早截止，至 2027/02/12 16:18:59。黑色款。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL2DA900K13C9/000001_1782120164.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/eufy-Omni-C28-%E8%87%AA%E6%B8%85%E6%BD%94%E6%8E%83%E6%8B%96%E4%B8%80%E9%AB%94%E5%85%A8%E8%83%BD%E6%A9%9F%E5%99%A8%E4%BA%BA-%E9%BB%91-11990604.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "自清潔基站",
      "掃拖一體",
      "活水洗地",
      "伸縮滾刷"
    ],
    "description": "每天遛狗回來都得擦玄關，活水洗地能帶走鞋印和爪印，伸縮滾刷也有助於處理散落的毛髮。清掃後可交給基站自動清潔。",
    "descriptionSources": [
      "https://eufy.com.tw/products/t211aw10"
    ],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "家裡常有寵物腳印和落毛，可把 C28 與 E25 的活水洗地、伸縮滾刷和耗材費一起比較。購前先看同款買家的貼邊清掃評價，並確認基站送修方式。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "請向 Yahoo 購物中心的供應商確認台灣保固及基站送修方式",
    "tags": [
      "次旗艦",
      "CP 值",
      "自清潔"
    ],
    "releaseDate": "2026-02",
    "historicalLow": {
      "status": "found",
      "amount": 12244,
      "currency": "TWD",
      "converted": 12244,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1273838537&cgp=13217",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 eufy Omni C28 黑色掃拖機器人",
      "evidenceSnippet": "Yahoo 購物中心 eufy Omni C28 黑色掃拖機器人（品號 11990604）。LBJ 價格歷史顯示，2026-08-18 的最低價為 NT$12,244。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-19",
      "note": "採黑色完整機組，排除禮包及耗材。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"eufy Omni C28\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22eufy%20Omni%20C28%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"eufy Omni C28\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22eufy%20Omni%20C28%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"eufy Omni C28\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22eufy%20Omni%20C28%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"eufy Omni C28\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22eufy%20Omni%20C28%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"eufy Omni C28\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22eufy%20Omni%20C28%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-mova-s70-ultra-roller",
    "category": "robot",
    "rank": 26,
    "budget": "premium",
    "channel": "tw",
    "brand": "MOVA",
    "model": "S70 Ultra Roller",
    "name": "極薄滾筒掃拖機器人旗艦版",
    "price": {
      "currency": "TWD",
      "amount": 25980,
      "converted": 25980,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-15 PChome 同S70 Ultra Roller公開價NT$25,980，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL5WA900JXBY3/000001_1776393356.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL5W-A900JXBY3",
    "buyLabel": "PChome",
    "specs": [
      "極薄機身",
      "滾筒洗地",
      "旗艦版",
      "全能基站"
    ],
    "description": "想清掉電視櫃底下的灰塵，也要處理沙發前的飲料漬，這款旗艦版用薄型機身搭配滾筒洗地。挑選時可先量櫃底橫桿離地的高度。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMBL5W-A900JXBY3"],
    "pros": [
      "規格完整、清潔自動化程度高",
      "避障、拖地或基站通常是品牌當代主力"
    ],
    "cons": [
      "價格高、耗材成本需預留",
      "大型基站需要確認家中擺放空間"
    ],
    "bestFor": "想一次買到品牌最高階掃拖體驗、家中面積較大或有毛髮與拖地需求的人。",
    "recommendation": "MOVA 旗艦代表：把極薄機身與滾筒拖地放在同一台，適合家具底部低又重視拖地的人。",
    "score": 89,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "旗艦",
      "極薄",
      "滾筒洗地"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 23665,
      "currency": "TWD",
      "converted": 23665,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL5W-A900JXBY3",
      "sourceTitle": "PChome 24h 購物：MOAV S70 Ultra Roller 極薄滾筒掃拖機器人(旗艦版)",
      "evidenceSnippet": "PChome 24h 購物於 2026-10-28 顯示同型號可信新品公開價 NT$23,665，低於既有史低 NT$24,681。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-28",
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
          "query": "site:reddit.com \"MOVA S70 Ultra Roller\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22MOVA%20S70%20Ultra%20Roller%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MOVA S70 Ultra Roller\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22MOVA%20S70%20Ultra%20Roller%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"MOVA S70 Ultra Roller\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22MOVA%20S70%20Ultra%20Roller%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"MOVA S70 Ultra Roller\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22MOVA%20S70%20Ultra%20Roller%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"MOVA S70 Ultra Roller\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22MOVA%20S70%20Ultra%20Roller%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-mova-s70-roller",
    "category": "robot",
    "rank": 27,
    "budget": "mid",
    "channel": "tw",
    "brand": "MOVA",
    "model": "S70 Roller",
    "name": "極薄滾筒掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 14990,
      "converted": 14990,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對同款主商品售價及購買條件",
      "note": "MOVA 台灣商城白色 S70 Roller 單組 NT$14,990，包含全能基站。未計入吹風機加購或其他套裝。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL5WA900K13VT/000001_1779264098.jpg",
    "buyUrl": "https://tw.mova.tech/collections/mova-robot-vacuums/products/mova-s70-roller",
    "buyLabel": "MOVA台灣官方商城",
    "specs": [
      "極薄機身",
      "滾筒掃拖",
      "全能基站",
      "貼邊清潔"
    ],
    "description": "餐邊櫃底的餅乾碎屑和牆邊的醬汁痕跡，能用薄型機身搭配貼邊滾筒一次處理。櫃腳附近空間夠寬，機器人就能沿著櫃身掃拖。",
    "descriptionSources": [
      "https://tw.mova.tech/collections/mova-robot-vacuums/products/mova-s70-roller"
    ],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "清理櫃腳的效果和櫃底淨空有關，購前宜比對家具高度相近的使用評價",
      "滾筒和污水箱仍需定期清理"
    ],
    "bestFor": "想要全能基站與高階清潔體驗，但不想把預算推到最高的人。",
    "recommendation": "想處理櫃底灰塵與餐桌旁的液體髒污，可比較這款 9 公分機身與滾筒清洗基站。購前先量櫃底淨高，參考同款買家的貼邊清掃評價，並把耗材、污水箱清理與過保維修列入預算。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "MOVA 台灣商城標示恆隆行售後服務及兩年保固，耗材與維修範圍依保證書。",
    "tags": [
      "次旗艦",
      "極薄",
      "滾筒洗地"
    ],
    "releaseDate": "2026-03-10",
    "historicalLow": {
      "status": "found",
      "amount": 12911,
      "currency": "TWD",
      "converted": 12911,
      "sourceUrl": "https://tw.mova.tech/collections/mova-robot-vacuums/products/mova-s70-roller",
      "sourceTitle": "MOVA S70 Roller 同版本公開價",
      "evidenceSnippet": "2026-10-24同型號同版本可信新品公開價NT$12911，低於既有史低NT$15990；IAB官方主商品S70 Roller（不是Ultra），白色主機38990劃線/12911，加入購物車enabled，無預購/碼折。推薦旁列S70Ultra24911未採。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-24",
      "note": "採當日可購同型號/同版本新品公開價，不含會員券、信用卡回饋、點數、福利、展示、拆封、二手或整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"MOVA S70 Roller\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22MOVA%20S70%20Roller%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MOVA S70 Roller\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22MOVA%20S70%20Roller%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"MOVA S70 Roller\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22MOVA%20S70%20Roller%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"MOVA S70 Roller\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22MOVA%20S70%20Roller%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"MOVA S70 Roller\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22MOVA%20S70%20Roller%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-lg-r5t-ultimate",
    "category": "robot",
    "rank": 28,
    "budget": "mid",
    "channel": "tw",
    "brand": "LG",
    "model": "R5-ULTIMATE1",
    "name": "R5T 變頻濕拖掃地機器人",
    "price": {
      "currency": "TWD",
      "amount": 12600,
      "converted": 12600,
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "玉明電器屋 LG R5-ULTIMATE1 公司貨公開特價 NT$12,600，未另扣會員優惠、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM2ZA900IUC17/000001_1778123320.jpg",
    "buyUrl": "https://www.3uo.tw/ecommerce/R5-ULTIMATE1/",
    "buyLabel": "玉明電器屋",
    "specs": [
      "乾吸與濕拖",
      "自動集塵座",
      "LG ThinQ 遠端操作與禁區設定"
    ],
    "description": "出門後才想到客廳還沒打掃，可以用手機上的 LG ThinQ 啟動乾吸和濕拖，並將寵物水碗周圍設為禁區。回座後還會自動集塵。",
    "descriptionSources": ["https://www.lg.com/tw/support/product-support/cs-R5ULTIMATE1/"],
    "pros": [
      "保留多數高階功能",
      "價格通常比旗艦更容易入手"
    ],
    "cons": [
      "避障、越障或拖地細節可能少一階",
      "部分新功能會留給旗艦款"
    ],
    "bestFor": "想同時乾吸與濕拖，並用自動集塵座減少手動清空頻率的家庭。",
    "recommendation": "LG 代表機：規格不追中系旗艦，但品牌售後與家電生態明確，適合偏好 LG 的家庭。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "玉明電器屋標示原廠公司貨，全機、電池與馬達各保固 1 年，請保留發票及保證書。",
    "tags": [
      "次旗艦",
      "LG 生態",
      "濕拖"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 12600,
      "currency": "TWD",
      "converted": 12600,
      "sourceUrl": "https://www.3uo.tw/ecommerce/R5-ULTIMATE1/",
      "sourceTitle": "LG R5-ULTIMATE1 原商品頁",
      "evidenceSnippet": "2026-12-19 原商品主標題：LG R5T 濕拖掃地機器人 R5-ULTIMATE1；玉明電器屋原頁貨號 R5-ULTIMATE1，原價 NT$14,900，單台公開特價 NT$12,600。主商品標示 InStock、可加入購物車，購買須知明示原廠公司貨。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"LG R5-ULTIMATE1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20R5-ULTIMATE1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG R5-ULTIMATE1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20R5-ULTIMATE1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG R5-ULTIMATE1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20R5-ULTIMATE1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG R5-ULTIMATE1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20R5-ULTIMATE1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG R5-ULTIMATE1\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20R5-ULTIMATE1%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-lg-r5-proplus",
    "category": "robot",
    "rank": 29,
    "budget": "mid",
    "channel": "tw",
    "brand": "LG",
    "model": "R5-PROPLUS1",
    "name": "R5 變頻濕拖掃地機器人",
    "price": {
      "currency": "TWD",
      "amount": 9411,
      "converted": 9411,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "note": "2026-12-25 Yahoo 購物中心 NT$9,411。領侁電器同款白色 LG R5-PROPLUS1，公司貨保固一年。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM2ZA900IUC1E/000001_1768835646.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=p0214265457626",
    "buyLabel": "Yahoo 購物中心",
    "specs": [
      "乾吸濕拖同步進行",
      "360° LiDAR 雷射導航",
      "防撞、雷射壓力與懸崖感測器",
      "支援 LG ThinQ 遠端設定禁區"
    ],
    "description": "租屋處的電腦桌下有不少線材，先用雷射導航畫出房間地圖，再從手機設定禁區。其餘空間可以一邊吸灰塵一邊濕拖，減少來回清掃。",
    "descriptionSources": ["https://www.lg.com/tw/vacuum-cleaners/robot-vacuums/r5-proplus1/"],
    "pros": [
      "吸塵與濕拖可同步進行",
      "可透過手機避開指定區域"
    ],
    "cons": [
      "遇到感測器難以判斷的低階差，建議在 App 設定禁區",
      "掃拖後需自行清理拖布與集塵盒"
    ],
    "bestFor": "需要日常乾吸濕拖與手機禁區設定的家庭。",
    "recommendation": "先確認門檻、樓梯及充電座位置。需要自動集塵時，另比較附集塵座的版本。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "全國電子保固資訊列全機、變頻馬達與電池均保固 1 年。",
    "tags": [
      "乾吸濕拖",
      "雷射導航",
      "ThinQ"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6990,
      "currency": "TWD",
      "converted": 6990,
      "sourceUrl": "https://www.elifemall.com.tw/product/2143844",
      "sourceTitle": "LG R5-PROPLUS1 原商品頁",
      "evidenceSnippet": "2026-12-19 原商品主標題：LG Cord Zero R5 濕拖清潔機器人- R5-PROPLUS1 R5-PROPLUS1；全國電子商品貨號 2143844 明列 R5-PROPLUS1 乾吸濕拖單機，公開價 NT$6,990，商品資料為新品且有庫存，提供加入購物車、直接購買及三個工作日出貨。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"LG R5-PROPLUS1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20R5-PROPLUS1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG R5-PROPLUS1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20R5-PROPLUS1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG R5-PROPLUS1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20R5-PROPLUS1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG R5-PROPLUS1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20R5-PROPLUS1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG R5-PROPLUS1\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20R5-PROPLUS1%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-shark-powerdetect-nevertouch-pro",
    "category": "robot",
    "rank": 30,
    "budget": "premium",
    "channel": "global",
    "brand": "Shark",
    "model": "PowerDetect NeverTouch Pro RV2820ZE",
    "name": "自動補水洗烘拖布掃拖機器人",
    "price": {
      "currency": "USD",
      "amount": 549.99,
      "converted": 18243,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價；ExchangeRate-API 2027-01-01 匯率換算",
      "basis": "retailer_current",
      "note": "2026-12-15 原購買頁回傳 HTTP 403，無法核實同版本價格及庫存。 保留先前參考價 USD 549.99，購前請先確認供貨與實際金額。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "retained": true
    },
    "image": "https://assets.sharkninja.com/image/upload/f_auto/q_auto/SharkNinja-NA/RV2820ZE_01.jpg",
    "buyUrl": "https://www.sharkninja.com/shark-powerdetect-2-in-1-robot-vacuum-and-mop-with-nevertouch-pro-base/RV2820ZE.html",
    "buyLabel": "Shark 美國（價格與供貨待確認）",
    "specs": [
      "NeverTouch Pro 基站",
      "自動補水",
      "自動洗烘拖布",
      "官網標示 In Stock"
    ],
    "description": "想把每天拖地前後的補水、洗布和晾乾都交給機器處理，這款美規掃拖機器人的基站可自動完成。帶回台灣前需確認基站電壓及插頭。",
    "descriptionSources": [
      "https://www.sharkninja.com/shark-powerdetect-2-in-1-robot-vacuum-and-mop-with-nevertouch-pro-base/RV2820ZE.html"
    ],
    "pros": [
      "官方頁目前有明確折扣價與庫存",
      "基站維護自動化程度高"
    ],
    "cons": [
      "海外版需確認電壓/保固/耗材",
      "台灣購買便利性不如本地通路"
    ],
    "bestFor": "想比較美系旗艦掃拖機器人，且可接受海外購買與保固風險的人。",
    "recommendation": "Shark 海外旗艦代表：用來補足台灣通路較少見的美系自動維護基站方案。",
    "score": 86,
    "voltage": "海外版本，需確認 100-240V、插頭與變壓器需求",
    "warranty": "可能無台灣保固，購買前需向通路確認",
    "tags": [
      "旗艦",
      "海外參考",
      "自動洗烘"
    ],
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：BigGo Shark PowerDetect NeverTouch Pro RV2820ZE: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/Shark%20PowerDetect%20NeverTouch%20Pro%20RV2820ZE/product?p=1；BigGo PowerDetect NeverTouch Pro RV2820ZE: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/PowerDetect%20NeverTouch%20Pro%20RV2820ZE/product?p=1。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Shark PowerDetect NeverTouch Pro RV2820ZE\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Shark%20PowerDetect%20NeverTouch%20Pro%20RV2820ZE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Shark PowerDetect NeverTouch Pro RV2820ZE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Shark%20PowerDetect%20NeverTouch%20Pro%20RV2820ZE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Shark PowerDetect NeverTouch Pro RV2820ZE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Shark%20PowerDetect%20NeverTouch%20Pro%20RV2820ZE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Shark PowerDetect NeverTouch Pro RV2820ZE\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Shark%20PowerDetect%20NeverTouch%20Pro%20RV2820ZE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Shark PowerDetect NeverTouch Pro RV2820ZE\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Shark%20PowerDetect%20NeverTouch%20Pro%20RV2820ZE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-dyson-spot-scrub-ai",
    "category": "robot",
    "rank": 31,
    "budget": "premium",
    "channel": "tw",
    "brand": "Dyson",
    "model": "Spot+Scrub Ai",
    "name": "AI 汙漬偵測濕乾掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 19900,
      "converted": 19900,
      "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "Dyson 台灣商城 RB05 黑色 217994-01 單機特價，未折算贈品或加購方案。採公開單件售價，未計入會員券、點數或信用卡回饋。"
    },
    "image": "https://dysonshop.blob.core.windows.net/products/dyson-spot-scrub-ai-black/hero-1780338742-480x480.jpg",
    "buyUrl": "https://shop.dyson.tw/robot-vacuums/robot/dyson-spot-scrub-ai-black-217994-01",
    "buyLabel": "Dyson 台灣官方商城",
    "specs": [
      "RB05／DR30",
      "18000Pa",
      "AI 汙漬辨識",
      "自清潔滾筒",
      "Cyclonic dock"
    ],
    "description": "地板上的咖啡漬有時要擦好幾遍，鏡頭能辨識污漬，讓機器人針對髒污加強清潔。滾筒會自行洗淨，回座後再透過氣旋系統收集灰塵。",
    "descriptionSources": ["https://shop.dyson.tw/robot-vacuums/robot/dyson-spot-scrub-ai-black-217994-01"],
    "pros": [
      "台灣官方現貨與售後管道較明確",
      "濕拖、汙漬偵測與無集塵袋基站有特色"
    ],
    "cons": [
      "新機上市時間較短，長期耐用度仍待觀察",
      "高階耗材與維修成本需一併評估"
    ],
    "bestFor": "想買台灣公司貨、重視定點汙漬處理與無集塵袋基站的人。",
    "recommendation": "Dyson 台灣旗艦候選：官方現貨價已低於原海外參考換算價，適合與同價位全能基站機種比較。",
    "score": 88,
    "voltage": "台灣官方販售版本；電壓與插座條件依原廠商品頁及安裝環境確認",
    "warranty": "Dyson 台灣官方保固；年限與登錄條件依商品頁",
    "tags": [
      "旗艦",
      "台灣公司貨",
      "AI 汙漬偵測",
      "現貨查核"
    ],
    "releaseDate": "2026-03-12",
    "historicalLow": {
      "status": "found",
      "amount": 17900,
      "currency": "TWD",
      "converted": 17900,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL2X-A900JUBGO",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Dyson Spot+Scrub Ai RB05 黑色掃拖機器人",
      "evidenceSnippet": "PChome DMBL2X-A900JUBGO 的 Dyson Spot+Scrub Ai RB05 黑色掃拖機器人，Lowcast 共記錄 97 天，2026-12-14 的價格為期間最低 NT$17,900。同日 Dyson 台灣商城也有黑色 217994-01 單機，售價 NT$17,900，可下單。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "限台灣 RB05 黑色單機，排除單售邊刷、滾筒與額外配件組。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認PChome 低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dyson Spot+Scrub Ai\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dyson%20Spot%2BScrub%20Ai%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dyson Spot+Scrub Ai\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dyson%20Spot%2BScrub%20Ai%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dyson Spot+Scrub Ai\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dyson%20Spot%2BScrub%20Ai%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dyson Spot+Scrub Ai\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dyson%20Spot%2BScrub%20Ai%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Dyson Spot+Scrub Ai\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Dyson%20Spot%2BScrub%20Ai%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-costco-us-roborock-qx-revo",
    "category": "robot",
    "rank": 32,
    "budget": "mid",
    "channel": "global",
    "brand": "Roborock",
    "model": "QX Revo",
    "name": "Robot Vacuum and Mop with Multifunctional Dock",
    "price": {
      "currency": "USD",
      "amount": 399.99,
      "converted": 13267,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-15 原購買頁回傳 HTTP 429，無法核實同版本價格及庫存。 保留先前參考價 USD 399.99，購前請先確認供貨與實際金額。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cdn.cs.1worldsync.com/syndication/mediaserverredirect/aaaa71b7b115f7d0cbeb119d8fc3ad7b/width%281200%29.jpg",
    "buyUrl": "https://www.costco.com/p/-/roborock-qx-revo-robot-vacuum-and-mop-with-multifunctional-dock/4000233271",
    "buyLabel": "Costco 美國（價格與供貨待確認）",
    "specs": [
      "掃拖機器人",
      "多功能基站",
      "Costco US exact-model 頁目前顯示 Unavailable",
      "海外購買需確認電壓、耗材與保固"
    ],
    "description": "這款美規掃拖機器人搭配多功能基站，方便每天清理餐桌下的碎屑和腳印。美國 Costco 頁面僅供規格參考，跨區使用前需確認電壓和保固。",
    "descriptionSources": [
      "https://support.roborock.com/hc/en-us/articles/42020930374553-Roborock-QX-Revo-FCC-User-Manual",
      "https://www.costco.com/p/-/roborock-qx-revo-robot-vacuum-and-mop-with-multifunctional-dock/4000233271"
    ],
    "pros": [
      "5500Pa、雙旋轉拖布與多功能基站規格完整",
      "掃拖與基站自動化完整"
    ],
    "cons": [
      "未含國際運費、進口稅與台灣保固",
      "需自行確認電壓、插頭、耗材與 App 區域支援",
      "Costco US exact-model 頁目前無法購買"
    ],
    "bestFor": "可接受海外採購風險，想比較 Roborock Costco 特規價格的人。",
    "recommendation": "海外規格參考：目前無可購新品來源，不列為台灣優先選擇；待 Costco US 或原廠恢復供貨再更新。",
    "score": 86,
    "voltage": "海外版本，需確認 100-240V、插頭與變壓器需求",
    "warranty": "Costco US / 海外通路，可能無台灣保固",
    "tags": [
      "Costco US",
      "Roborock",
      "海外參考"
    ],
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Roborock QX Revo: 蝦皮購物 - 恒潔智能家電配件『服務之上の售後無憂の品質保證』 🏆超人氣🏆配石頭Roborock QX Revo Ultra掃地機器人配件主邊刷濾網拖布塵袋 型號/規格不相符；LBJ Roborock QX Revo: 蝦皮購物 - 恒潔智能家電配件『服務之上の售後無憂の品質保證』 🏆超人氣🏆配石頭Roborock QX Revo Arc掃地機器人配件主邊刷濾網拖布集塵袋 型號/規格不相符；LBJ Roborock QX Revo: 蝦皮購物 - 恒潔智能家電配件『服務之上の售後無憂の品質保證』 🌺臺南出貨🌺適用Roborock QX Revo Plus石頭掃地機配件主邊刷濾網塵袋拖抹布💕💕💕💕 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 QX Revo 使用者回報使用一段時間或清洗拖布時，基站或機器會漏水至底盤或地板。",
      "issues": [
        {
          "title": "基站或機器漏水",
          "detail": "部分案例換新後再次發生；收到商品後應反覆測試拖布清洗、排水與回充底盤，並確認清水箱、污水箱與密封件安裝正常。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "Costco",
              "title": "Roborock QX Revo Robot Vacuum and Mop with Multifunctional Dock",
              "url": "https://www.costco.com/roborock-qx-revo-robot-vacuum-and-mop-with-multifunctional-dock.product.4000233271.html"
            },
            {
              "platform": "Reddit",
              "title": "QX Revo leaking onto lower tray after cycle",
              "url": "https://old.reddit.com/r/Roborock/comments/1l61vlx/qx_revo_leaking_onto_lower_tray_after_cycle/"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "robot-xiaomi-vacuum-6-max",
    "category": "robot",
    "rank": 34,
    "budget": "premium",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "6 Max",
    "name": "Xiaomi 掃拖機器人 6 Max",
    "price": {
      "currency": "TWD",
      "amount": 21999,
      "converted": 21999,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 6 Max 單件 NT$21,999。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/5A801ABE6A-SP-22823743.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E5%B0%8F%E7%B1%B3-Xiaomi-%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA-6-Max-%E5%AE%98%E6%96%B9%E6%97%97%E8%89%A6%E9%A4%A8-12134974.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "35,000Pa 吸力",
      "滾刷活水洗地、貼邊拖布與外擴邊刷",
      "三攝 AI 避障，可辨識 320+ 種物品與污漬",
      "6cm 單台階越障；最低可進入 9.3cm 空間",
      "85°C 洗拖布、50°C 烘乾與自動集塵",
      "6400mAh 電池；全方位工作站"
    ],
    "description": "廚房門口有較高的單層門檻，這款在測試條件下最高可跨約 6 公分。進到廚房後，邊刷、滾筒與小圓拖布還能向外延伸，清理櫥櫃邊緣。",
    "descriptionSources": [
      "https://www.mi.com/tw/product/xiaomi-robot-vacuum-6-max/specs/",
      "https://tw.buy.yahoo.com/gdsale/%E5%B0%8F%E7%B1%B3-Xiaomi-%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA-6-Max-%E5%AE%98%E6%96%B9%E6%97%97%E8%89%A6%E9%A4%A8-12134974.html"
    ],
    "pros": [
      "台灣官方規格與可信通路新品頁完整",
      "吸力、貼邊覆蓋、越障與低矮空間清潔規格突出",
      "基站具熱水洗拖布、熱風烘乾與自動集塵"
    ],
    "cons": [
      "新機上市，長期可靠度與耗材成本仍需觀察",
      "AI 攝影功能涉及居家隱私，預設雖關閉仍應確認設定",
      "工作站體積大，購買前需確認進排水箱操作與擺放空間"
    ],
    "bestFor": "想比較台灣可購買新一代滾刷掃拖旗艦，重視越障、貼邊與基站自清潔的人。",
    "recommendation": "門檻高且廚房常有污漬，可評估越障和活水滾刷是否值得加價。單階最高 6 公分是測試結果，長期使用評價仍少，購前要確認耗材費和基站送修方式。",
    "score": 92,
    "voltage": "工作站 100-120V、50/60Hz；台灣規格頁標示",
    "warranty": "Yahoo 購物中心列原廠保固 1 年，範圍為新品瑕疵。基站與耗材的保固條件請向小米台灣確認。",
    "tags": [
      "Xiaomi",
      "滾刷洗地",
      "AI 避障",
      "35,000Pa",
      "6cm 越障"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 20680,
      "currency": "TWD",
      "converted": 20680,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/%E5%B0%8F%E7%B1%B3-Xiaomi-%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA-6-Max-%E5%AE%98%E6%96%B9%E6%97%97%E8%89%A6%E9%A4%A8-12134974.html",
      "sourceTitle": "Yahoo 購物中心｜Xiaomi 6 Max 小米官方旗艦館 6 Max",
      "evidenceSnippet": "2026-12-06、2026-12-07 在 Yahoo 自營賣場 12134974、商品 40263591 查得 Xiaomi 6 Max（小米官方旗艦館 6 Max）的「滿1件享94折」單件價為 NT$20,680，當時可加入購物車。",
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
          "query": "site:reddit.com \"Xiaomi 6 Max\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Xiaomi%206%20Max%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Xiaomi 6 Max\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Xiaomi%206%20Max%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Xiaomi 6 Max\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Xiaomi%206%20Max%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Xiaomi 6 Max\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Xiaomi%206%20Max%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Xiaomi 6 Max\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Xiaomi%206%20Max%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-ecovacs-t90-pro",
    "category": "robot",
    "rank": 10,
    "budget": "premium",
    "channel": "tw",
    "brand": "Ecovacs",
    "model": "DEEBOT T90 PRO OMNI",
    "name": "ECOVACS DEEBOT T90 PRO OMNI",
    "price": {
      "currency": "TWD",
      "amount": 18999,
      "converted": 18999,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同DEEBOT T90 PRO OMNI公開價NT$18,999，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0LA900JWVON/000001_1776138874.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL0L-A900JWVON",
    "buyLabel": "PChome",
    "specs": [
      "27cm OZMO Roller 3.0；32 孔活水、200rpm",
      "30,000Pa 吸力；16L/s 風量",
      "TruEdge 3.0 貼邊、ZeroTangle 4.0 防纏繞",
      "AIVI 3D 4.0 避障；機身高度 95mm",
      "單階 2.4cm／連續門檻 4cm",
      "75°C 熱水洗滾筒；PowerBoost 快充"
    ],
    "description": "客餐廳連成一大片，寬 27 公分的活水滾筒可邊拖邊洗，每次經過都能擦到較寬的範圍。遇到牆邊還能向外伸出，貼著踢腳板清潔。",
    "descriptionSources": ["https://www.ecovacs.com/tw/deebot-robotic-vacuum-cleaner/deebot-t90-pro"],
    "pros": [
      "台灣官方規格與可信通路新品頁完整",
      "滾筒、貼邊、防纏繞與避障規格全面",
      "20K 級價格可和其他品牌旗艦比較"
    ],
    "cons": [
      "新品長期可靠度與耗材成本仍需追蹤",
      "Reddit 與 YouTube 已有達門檻的同型號導航／避障漏掃回報，部分需調整 AIVI、另建區域或重新建圖",
      "全能基站需預留散熱與維護空間"
    ],
    "bestFor": "想升級高吸力滾筒掃拖、重視貼邊與避障，但預算不想突破三萬元的人。",
    "recommendation": "新品補充：T90 PRO OMNI 是 T80 之上的直接升級比較款；目前規格與台灣售價有競爭力，但導航／避障漏掃已達跨站災情門檻，建議保留退換貨期完整測試。",
    "score": 92,
    "voltage": "110V 台灣官方通路；基站請使用穩定插座",
    "warranty": "依 ECOVACS 台灣與 PChome/供應商頁面",
    "tags": [
      "ECOVACS",
      "滾筒洗地",
      "30,000Pa",
      "AIVI 3D 4.0",
      "75°C 洗滾筒"
    ],
    "releaseDate": "2026-02-20",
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
      "note": "已查 BigGo、FindPrice 與 LBJ 的完整型號 ECOVACS DEEBOT T90 PRO OMNI；可信新品頁只足以驗證目前售價，未找到同型號可公開驗證的歷史價格序列，因此不以現價推定史低。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 DEEBOT T90 PRO OMNI 使用者跨站回報，導航／避障會跳過或拒絕清掃實際可到達的區域。",
      "issues": [
        {
          "title": "導航／避障跳過可到達區域",
          "detail": "回報包含漏掃房間邊緣、整塊地毯、局部區域與可通過的家具兩側，也有物件移走後仍繞開舊位置的情況；部分可透過調整 AIVI、另建區域或重新建圖改善。建議在退換貨期內以全屋不同地面連續測試，確認地圖與實際覆蓋範圍。",
          "reportCount": 10,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Ecovacs Deebot T90 Pro Omni skipping a lot of places",
              "url": "https://www.reddit.com/r/ecovacs/comments/1uo11zp/ecovacs_deebot_t90_pro_omni_skipping_a_lot_of/"
            },
            {
              "platform": "Reddit",
              "title": "Qrevo Master vs T90 Pro Omni",
              "url": "https://www.reddit.com/r/RobotVacuums/comments/1udvtrz/qrevo_master_vs_t90_pro_omni/"
            },
            {
              "platform": "Reddit",
              "title": "First time owner - any tips/tricks/info I should know",
              "url": "https://www.reddit.com/r/RobotVacuums/comments/1us8voq/first_time_owner_any_tipstricksinfo_i_should_know/"
            },
            {
              "platform": "Reddit",
              "title": "Deebot t90 pro omni - what is this madness?",
              "url": "https://www.reddit.com/r/ecovacs/comments/1uio4qj/deebot_t90_pro_omni_what_is_this_madness/"
            },
            {
              "platform": "Reddit",
              "title": "Please be mindful if buying a T90 Pro Omni",
              "url": "https://www.reddit.com/r/ecovacs/comments/1ureiz8/please_be_mindful_if_buying_a_t90_pro_omni/"
            },
            {
              "platform": "YouTube",
              "title": "3 Months with a Robot Vacuum! ECOVACS T90 PRO OMNI Review",
              "url": "https://www.youtube.com/watch?v=sprhcYrQYfI"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL0L-A900JWVON",
      "value": 5,
      "count": 48,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "robot-ecovacs-x12-pro",
    "category": "robot",
    "rank": 9,
    "budget": "premium",
    "channel": "tw",
    "brand": "Ecovacs",
    "model": "DEEBOT X12 PRO OMNI",
    "name": "ECOVACS DEEBOT X12 PRO OMNI",
    "price": {
      "currency": "TWD",
      "amount": 23750,
      "converted": 23750,
      "confidence": "2026-12-29 供貨或交期仍待確認，沿用先前參考價",
      "note": "2026-12-29 Yahoo 水箱款已取消預購標示，但刊登型號僅列 X12 PRO，無法從原頁確認 OMNI 完整版本。保留先前參考價。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0LA900JS61Y/000001_1772592930.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12060319",
    "buyLabel": "Yahoo 購物中心（自營，水箱款）",
    "specs": [
      "FocusJet 定點增壓洗地",
      "27cm OZMO Roller 3.0；32 路活水",
      "22,000Pa 吸力；22L/s 風量",
      "滾筒遮罩、15mm 抬升與 TruEdge 2.58cm 外擴",
      "ZeroTangle 4.0；AIVI 3D 4.0 避障",
      "單階 2.4cm／連續門檻 4cm；PowerBoost"
    ],
    "description": "炒菜時不小心滴了醬油，可以在手機上圈出髒污區域，讓水箱版機器人先定點噴水軟化污漬，再用滾筒交叉刷洗，省得整間廚房重拖。",
    "descriptionSources": ["https://www.ecovacs.com/tw/deebot-robotic-vacuum-cleaner/x12-pro-omni-silver"],
    "pros": [
      "台灣官方旗艦規格與可信新品通路齊全",
      "滾筒遮罩、抬升與定點增壓適合混合地面",
      "基站與避障規格完整"
    ],
    "cons": [
      "請比較 T90 PRO 與其他旗艦機種的價差，水箱款仍需手動換水",
      "搜尋到的 X12 相近型號頁未完整明示 PRO OMNI，不能直接當成同型號負評",
      "新機長期可靠度仍需觀察"
    ],
    "bestFor": "重視滾筒洗地、地毯隔離、污漬定點增壓與完整旗艦基站的人。",
    "recommendation": "新品補充：X12 PRO OMNI 是 X11 系列之後的台灣旗艦比較款；功能完整，但價差與新品長期可靠度仍值得保留觀察期。",
    "score": 93,
    "voltage": "110V 台灣官方通路；基站請使用穩定插座",
    "warranty": "台灣公司貨的保固年限、電池及耗材範圍請向 Yahoo 自營及 ECOVACS 台灣確認。",
    "tags": [
      "ECOVACS",
      "FocusJet",
      "滾筒洗地",
      "AIVI 3D 4.0",
      "旗艦"
    ],
    "releaseDate": "2026-04-02",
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
      "note": "已查 BigGo、FindPrice 與 LBJ 的完整型號 ECOVACS DEEBOT X12 PRO OMNI；可信新品頁只足以驗證目前售價，未找到同型號可公開驗證的歷史價格序列，因此不以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Ecovacs DEEBOT X12 PRO OMNI\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Ecovacs%20DEEBOT%20X12%20PRO%20OMNI%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Ecovacs DEEBOT X12 PRO OMNI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Ecovacs%20DEEBOT%20X12%20PRO%20OMNI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Ecovacs DEEBOT X12 PRO OMNI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Ecovacs%20DEEBOT%20X12%20PRO%20OMNI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Ecovacs DEEBOT X12 PRO OMNI\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Ecovacs%20DEEBOT%20X12%20PRO%20OMNI%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Ecovacs DEEBOT X12 PRO OMNI\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Ecovacs%20DEEBOT%20X12%20PRO%20OMNI%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-xiaomi-h50-pro",
    "category": "robot",
    "rank": 35,
    "budget": "mid",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "H50 Pro",
    "name": "Xiaomi 掃拖機器人 H50 Pro",
    "price": {
      "currency": "TWD",
      "amount": 9799,
      "converted": 9799,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 H50 Pro 單件 NT$9,799。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/DBA14833A1-SP-22450109.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12003487",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "15,000Pa 吸力",
      "掃／拖雙機械臂；主刷與邊刷雙抗纏繞",
      "129° 結構光避障",
      "雙旋轉拖布；地毯拖布抬升",
      "5200mAh 電池",
      "全能基站：洗烘、集塵與底盤清潔"
    ],
    "description": "櫃腳邊常有頭髮和棉絮，掃地和拖地各有一支機械臂能往外伸。主刷與邊刷都採防纏繞設計，適合常得用剪刀清理刷毛的家庭。",
    "descriptionSources": [
      "https://www.mi.com/tw/product/xiaomi-robot-vacuum-h50-pro/"
    ],
    "pros": [
      "台灣官方型號與可信自營通路可買",
      "萬元級具全能基站、結構光與雙機械臂",
      "官方規格標示 100–120V，台灣適用"
    ],
    "cons": [
      "已有少量污水箱偵測、抗纏繞與邊角清潔回報，未達集中災情門檻",
      "避障與貼邊表現仍不等同兩萬元以上旗艦",
      "水箱與底盤仍需定期人工清潔"
    ],
    "bestFor": "預算約一萬元、想要台灣公司貨全能基站與基本避障的人。",
    "recommendation": "預算有限又常清理牆角落髮，可先比較雙臂外伸和防纏繞效果。已有零星污水箱偵測回報，收貨後宜及早試用基站，並向通路確認退換貨與維修方式。",
    "score": 89,
    "voltage": "工作站 100–120V、50/60Hz；台灣官方規格",
    "warranty": "Yahoo 自營賣場標示 1 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "Xiaomi",
      "15,000Pa",
      "全能基站",
      "結構光避障",
      "中階 CP 值"
    ],
    "releaseDate": "2026-03-06",
    "historicalLow": {
      "status": "found",
      "amount": 9299,
      "currency": "TWD",
      "converted": 9299,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/%E5%B0%8F%E7%B1%B3-Xiaomi-%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA-H50-Pro-12052496.html",
      "sourceTitle": "Yahoo 購物中心｜Xiaomi H50 Pro H50 Pro 主機組",
      "evidenceSnippet": "2026-12-13、2026-12-15 在 Yahoo 自營賣場 12052496、商品 39818922 查得 Xiaomi H50 Pro（H50 Pro 主機組）的「滿1件折200」單件價為 NT$9,299，當時可加入購物車。",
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
          "query": "site:reddit.com \"Xiaomi H50 Pro\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Xiaomi%20H50%20Pro%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Xiaomi H50 Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Xiaomi%20H50%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Xiaomi H50 Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Xiaomi%20H50%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Xiaomi H50 Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Xiaomi%20H50%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Xiaomi H50 Pro\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Xiaomi%20H50%20Pro%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12003487",
      "value": 4.8,
      "count": 10,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "robot-hobot-legee-q10-pro",
    "category": "robot",
    "rank": 36,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "HOBOT",
    "model": "LEGEE-Q10 PRO",
    "name": "LEGEE-Q10 PRO 雷姬掃拖地機器人＋LuLu 洗布座",
    "price": {
      "currency": "TWD",
      "amount": 19800,
      "converted": 19800,
      "confidence": "2026-12-17 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-17 PChome 同LEGEE-Q10 PRO公開價NT$19,800，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0PA900IW7Y7/yt000001_1749100214.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL0P-A900IW7Y7",
    "buyLabel": "PChome",
    "installation": {
      "status": "not_stated",
      "note": "PChome exact-model 頁僅列廠商出貨與宅配到府，未標示安裝服務；LuLu 洗布座為水箱式自動清洗／補水／烘乾／充電座，應依原廠說明置於平坦乾燥處並預留插座與含導板深 48.6cm 的空間。"
    },
    "specs": [
      "四合一吸塵、清掃、噴水、拖地；LEGEE SLAM 10.0 導航",
      "7,000Pa 吸力；無纏繞吸口、ECO Compactor 五倍集塵壓縮",
      "每分鐘 1,300 次往復拖地、8mm 振幅、600g 下壓力",
      "拖布抬升 10mm；Corner Killer 伸縮邊拖；越障最高 20mm",
      "主機尺寸：長 35 x 寬 35 x 高 9.75 cm；5200mAh 電池",
      "塵盒 500ml、清水箱 320ml；最多儲存 5 張地圖",
      "LuLu 洗布座 40°C 熱風烘乾；清水 3.2L／污水 2.8L；含導板尺寸 41 x 48.6 x 39 cm",
      "主機變壓器與洗布座皆支援 100–240V、50/60Hz 輸入"
    ],
    "description": "瓷磚上留下乾掉的茶漬時，雷姬能噴水並每分鐘往復擦拭約一千三百次。搭配的洗布座會補水、洗布和熱風烘乾，機身也能壓縮集塵。",
    "descriptionSources": ["https://hobot.kenk.com.tw/product_d.php?id=123&lang=tw&tb=1"],
    "pros": [
      "每分鐘 1,300 次往復拖地與 600g 下壓力，硬地板擦拭特色明確",
      "洗布座整合清洗、補水、40°C 烘乾與充電，不需安裝進排水",
      "無纏繞吸口、五倍壓縮塵盒免集塵袋，降低耗材支出"
    ],
    "cons": [
      "仍需人工倒塵盒與清污水箱，並定期清潔洗布座",
      "Mobile01 有少數 exact-model 使用者回報水箱感測、未噴水、滴水、洗布座震動或中斷續掃問題，但作者與平台數均未達集中災情門檻",
      "含導板深 48.6cm，擺放前需預留基座前方進出空間"
    ],
    "bestFor": "重視硬地板高頻擦拭、想避開集塵袋耗材，且願意自行倒塵與維護清污水箱的家庭。",
    "recommendation": "HOBOT 台灣旗艦補強：Q10 Pro 的往復拖布和免集塵袋設計有明確差異；購買後建議在退換貨期內實測噴水、水箱偵測與中斷續掃。",
    "score": 90,
    "voltage": "主機與 LuLu 洗布座皆為 100–240V、50/60Hz 輸入；台灣適用",
    "warranty": "HOBOT 台灣總代理和康生技提供 1 年保固（依原廠／總代理條款）",
    "tags": [
      "HOBOT",
      "7,000Pa",
      "往復拖地",
      "LuLu洗布座",
      "免集塵袋",
      "台灣公司貨"
    ],
    "releaseDate": "2025-07-11",
    "historicalLow": {
      "status": "found",
      "amount": 15911,
      "currency": "TWD",
      "converted": 15911,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1284307245&cgp=19800",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 HOBOT 玻妞 LEGEE-Q10 PRO 自動洗布掃拖機器人",
      "evidenceSnippet": "momo 購物網 HOBOT 玻妞 LEGEE-Q10 PRO 自動洗布掃拖機器人（品號 15461678）。LBJ 價格歷史顯示，2026-11-15 的最低價為 NT$15,911。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "原商品列自動充電、洗布、補水及熱風烘布。排除沒有洗布功能的單機與單售耗材。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"HOBOT LEGEE-Q10 PRO\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22HOBOT%20LEGEE-Q10%20PRO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"HOBOT LEGEE-Q10 PRO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22HOBOT%20LEGEE-Q10%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"HOBOT LEGEE-Q10 PRO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22HOBOT%20LEGEE-Q10%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"HOBOT LEGEE-Q10 PRO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22HOBOT%20LEGEE-Q10%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"HOBOT LEGEE-Q10 PRO\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22HOBOT%20LEGEE-Q10%20PRO%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL0P-A900IW7Y7",
      "value": 4.7,
      "count": 6,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "robot-roborock-qrevo-edge-2-flow",
    "category": "robot",
    "rank": 37,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Roborock",
    "model": "Qrevo Edge 2 Flow",
    "name": "搖滾天王超薄活水滾筒掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 25980,
      "converted": 25980,
      "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-16 PChome 同Qrevo Edge 2 Flow公開價NT$25,980，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL1CA900K7R6R/000001_1785985365.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900K7R6R",
    "buyLabel": "PChome",
    "installation": {
      "status": "not_stated",
      "note": "PChome exact-model 頁未標示到府安裝；一體式基座需放在平坦乾燥處、靠近插座並預留主機進出與清污水箱維護空間。"
    },
    "specs": [
      "SpiraFlow 2.0 活水強壓滾筒；16 個出水孔、240RPM",
      "35,000Pa；DuoDivide 雙懸臂零纏繞主刷",
      "8.98cm 超薄機身；RetractSense 升降 LDS",
      "Reactive AI 可辨識超過 280 種障礙物",
      "63°C 熱風烘乾；最長 65 天自動集塵",
      "主機 35.2 x 35.3 x 8.98 cm；基座 40.2 x 47 x 45.1 cm"
    ],
    "description": "床下有浮塵、床邊又常有長髮，升降雷達收起後機身高約 8.98 公分，雙懸臂主刷能減少纏髮。活水滾筒則能接著擦掉地板上的腳印。",
    "descriptionSources": ["https://taiwan.roborock.com/blogs/roborock-taiwan/%E5%85%A8%E6%96%B0%E8%B6%85%E8%96%84%E6%BB%BE%E7%AD%92%E6%B4%BB%E6%B0%B4%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA%E7%99%BB%E5%A0%B4-qrevo-edge-2-flow%E6%90%96%E6%BB%BE%E5%A4%A9%E7%8E%8B-%E6%B4%BB%E6%B0%B4%E5%8D%B3%E6%B7%A8%E6%93%BA%E8%84%AB%E5%A4%8F%E5%AD%A3%E9%BB%8F%E8%86%A9-%E5%BA%8A%E5%BA%95%E6%B2%99%E7%99%BC%E5%BA%95%E4%B8%80%E6%AC%A1%E6%8E%83%E6%B7%A8", "https://24h.pchome.com.tw/prod/DMBL1C-A900K7R6R"],
    "pros": [
      "35,000Pa 與活水滾筒兼顧吸塵、濕拖",
      "升降 LDS 讓 8.98cm 機身可深入低矮家具",
      "台灣可信新品通路可下單，保固與 BSMI 資訊清楚"
    ],
    "cons": [
      "價格高於現有 Qrevo Curv 2 Flow Top Pick",
      "基座與污水箱仍需定期清潔",
      "通路未標示基座輸入電壓／頻率，使用前需依銘牌確認"
    ],
    "bestFor": "家中低矮家具多、常有毛髮或濕黏髒污，並重視滾筒即時清洗的人。",
    "recommendation": "新品補充：超薄升降 LDS、35,000Pa 與 SpiraFlow 2.0 是明確升級；現價仍高，重視 CP 值可優先比較既有 Top Pick。",
    "score": 93,
    "voltage": "5200mAh 鋰電池式主機；台灣通路列 BSMI R3C433，輸入電壓／頻率未標示，使用前依機身銘牌",
    "warranty": "PChome 台灣新品通路標示 1 年保固",
    "tags": [
      "次旗艦",
      "活水滾筒",
      "超薄",
      "零纏繞",
      "台灣公司貨"
    ],
    "releaseDate": "2026-07-22",
    "historicalLow": {
      "status": "found",
      "amount": 22000,
      "currency": "TWD",
      "converted": 22000,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900K7R6R",
      "sourceTitle": "Roborock Qrevo Edge 2 Flow 原商品頁",
      "evidenceSnippet": "2026-12-13 原商品主標題：Qrevo Edge 2 Flow搖滾天王掃拖機器人(升級16個出水孔/活水滾筒拖布/8.98cm超薄機身)；PChome DMBL1C-A900K7R6R 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 20；採公開價 NT$22,000。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-13",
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
          "query": "site:reddit.com \"Roborock Qrevo Edge 2 Flow\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Roborock%20Qrevo%20Edge%202%20Flow%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roborock Qrevo Edge 2 Flow\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Roborock%20Qrevo%20Edge%202%20Flow%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Roborock Qrevo Edge 2 Flow\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Roborock%20Qrevo%20Edge%202%20Flow%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Roborock Qrevo Edge 2 Flow\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Roborock%20Qrevo%20Edge%202%20Flow%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Roborock Qrevo Edge 2 Flow\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Roborock%20Qrevo%20Edge%202%20Flow%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL1C-A900K7R6R",
      "value": 4.9,
      "count": 48,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "robot-tplink-tapo-rv30-max-plus",
    "category": "robot",
    "rank": 38,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "TP-Link",
    "model": "Tapo RV30 Max Plus",
    "name": "5300Pa LiDAR 自動集塵掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 7999,
      "converted": 7999,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 7,999，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "momo 商品價含掃拖主機與 Plus 自動集塵座，未標示含到府設定；需自行安置集塵座、連接 Tapo App、整理地面線材並建立地圖。"
    },
    "image": "https://i4.momoshop.com.tw/1769046836/goodsimg/0013/838/076/13838076_R_m.webp",
    "buyUrl": "https://www.momoshop.com.tw/product/13838076",
    "buyLabel": "momo 台灣公司貨新品（價格與供貨待確認）",
    "specs": [
      "最大吸力 5300Pa；LiDAR + IMU 導航",
      "Plus 自動集塵座 3L 集塵袋；集塵吸力 17000Pa",
      "機器人集塵盒 300ml；水箱 300ml；H11 濾網",
      "機身尺寸：直徑 33 x 高 10 cm；集塵座：寬 22.8 x 深 16.4 x 高 33 cm",
      "2600mAh 電池；最長約 150 分鐘；充電約 4 小時",
      "機器人最大功率 45W；集塵座最大功率 650W",
      "支援 Tapo App、多樓層地圖、禁區、房間與排程清掃"
    ],
    "description": "透天住家可以在手機上分樓層存地圖，平日排程清掃客廳，週末再把機器搬上樓清臥室。這款附自動集塵座，可將灰塵收進 3 公升集塵袋。",
    "descriptionSources": [
      "https://www.tp-link.com/tw/smart-home/robot-vacuum/tapo-rv30-max-plus/v1%20%28black%29/"
    ],
    "pros": [
      "5300 Pa 吸力搭配 LiDAR 導航與自動集塵",
      "3L 集塵袋減少日常倒塵頻率",
      "可與既有 Tapo 智慧家庭 App 共用，台灣官方保固政策明確"
    ],
    "cons": [
      "沒有洗拖布、烘乾或自動補排水等高階基座功能",
      "避障以 LiDAR／感測器為主，線材、襪子與窗簾仍應先整理",
      "Reddit exact-model 曾出現少數地圖、拖地導航或回座候選，但同症狀未達 6 人且只集中單一網站；建議到貨後完整測試地圖與回座"
    ],
    "bestFor": "想用入門預算取得 LiDAR 與自動集塵，家中已有 Tapo 裝置且願意自行整理線材、定期清洗拖布的使用者。",
    "recommendation": "透天住家可比較分層地圖和 3 公升集塵袋的便利性。先確認 Plus 版含集塵座的供貨、集塵袋成本及台灣維修，再參考同款使用評價。",
    "releaseDate": "2024-11-14",
    "historicalLow": {
      "status": "found",
      "amount": 5364,
      "currency": "TWD",
      "converted": 5364,
      "sourceUrl": "https://price.shhwa.cc/product/momo/13838076",
      "sourceTitle": "Lowcast 比價趨勢｜momo TP-Link Tapo RV30 Max Plus",
      "evidenceSnippet": "momo 商品 13838076（TP-Link Tapo RV30 Max Plus），Lowcast 的 46 天價格紀錄於 2026-11-12 出現期間最低 NT$5,364。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限 Plus 版含自動集塵座，排除單機與耗材。未扣個人折價券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"TP-Link Tapo RV30 Max Plus\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TP-Link%20Tapo%20RV30%20Max%20Plus%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TP-Link Tapo RV30 Max Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TP-Link%20Tapo%20RV30%20Max%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TP-Link Tapo RV30 Max Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TP-Link%20Tapo%20RV30%20Max%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TP-Link Tapo RV30 Max Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TP-Link%20Tapo%20RV30%20Max%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TP-Link Tapo RV30 Max Plus\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TP-Link%20Tapo%20RV30%20Max%20Plus%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 87,
    "voltage": "台灣授權通路版本集塵座 AC 100–120V／50–60Hz；不可與 220–240V 海外版集塵座跨區混用",
    "warranty": "TP-Link 台灣公司貨；Tapo 掃地機器人主機 1 年、電源供應器 3 個月，耗材不保固，依台灣官方政策",
    "tags": [
      "5300Pa",
      "LiDAR",
      "自動集塵",
      "3L集塵袋",
      "Tapo App"
    ]
  },
  {
    "id": "robot-electrolux-efr81223",
    "category": "robot",
    "rank": 39,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Electrolux",
    "model": "EFR81223",
    "name": "安心管家 800 全能掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 16900,
      "converted": 16900,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "PChome 與伊萊克斯官方頁均未標示含到府設定；水箱式基座不需固定給排水，但仍須預留平坦乾燥位置、110V 接地插座與基座前方回充空間。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL5XA900K8CTK/000001_1787109949.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL5X-A900K8CTK",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "一體式基座：自動集塵、自動補水、自動添加清潔劑與污水回收",
      "ThermoWash 65°C 熱水洗拖布；60°C 熱風烘乾",
      "LiDAR、雙線雷射與 AI 攝影鏡頭避障；多樓層地圖；最高跨越 20mm 門檻",
      "雙旋轉拖布 180rpm；地毯感應抬升 10mm；FlexReach 延伸拖布",
      "機器人尺寸：寬 35 x 深 35.2 x 高 11 cm；基座：寬 31 x 深 46.8 x 高 60.1 cm",
      "機器人集塵盒 0.3L、水箱 0.1L；110V / 60Hz、CNS 690 接地插頭"
    ],
    "description": "想在晚餐後一口氣清完廚房和餐廳，雙旋轉拖布能伸向櫥櫃底邊。基座可自動添加清潔劑、補水和回收污水，再用熱水洗布與熱風烘乾。",
    "descriptionSources": [
      "https://www.electrolux.com.tw/appliances/robot-vacuums/efr81223/"
    ],
    "pros": [
      "台灣規格 110V／60Hz，掃地機器人原廠保固兩年",
      "自動集塵、補水、加清潔劑、洗布與烘乾整合完整",
      "LiDAR、雙線雷射、AI 攝影鏡頭與 20mm 越障兼顧導航和避障"
    ],
    "cons": [
      "11cm 機身與 60.1cm 高基座需要先核對床底、櫃下與擺放空間",
      "只有水箱式基座，仍須人工換清水、倒污水與補充耗材",
      "官方評論 feed 有 5 位 exact-model 作者提到拖布／集水盤積水或誤報，但只在單一原始評論網站；App 候選亦不足 6 位且症狀不完全相同，未達跨站集中災情門檻，仍建議到貨優先驗收"
    ],
    "bestFor": "重視台灣官方售後、想要完整自清潔基座與 AI 避障，又不打算施作固定給排水的家庭。",
    "recommendation": "台灣售後差異化推薦：功能完整且有 110V 與 2 年保固證據；到貨後應優先驗收 App 連線、地圖、排程與清掃紀錄。",
    "score": 89,
    "voltage": "台灣官方規格 110V / 60Hz；CNS 690 C4012、12A 125V 雙極接地插頭",
    "warranty": "伊萊克斯台灣官方保固資訊：掃地機器人全機 2 年；耗材與非正常使用依原廠條款",
    "tags": [
      "65°C熱水洗布",
      "60°C熱風烘乾",
      "AI避障",
      "自動集塵補水",
      "台灣2年保固"
    ],
    "releaseDate": "2026-03",
    "historicalLow": {
      "status": "found",
      "amount": 13111,
      "currency": "TWD",
      "converted": 13111,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1287025767&cgp=13111",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Electrolux EFR81223 安心管家 800 掃拖機器人",
      "evidenceSnippet": "momo 購物網 Electrolux EFR81223 安心管家 800 掃拖機器人（品號 15368617）。LBJ 價格歷史顯示，2026-10-22 的最低價為 NT$13,111。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "僅採 momo 單機與原配基座，排除另附 ERK7 耗材的募資方案。Lowcast 同品號於 2026-11-24 也有相同低點。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。採 momo 同品號價格歷史，未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Electrolux EFR81223\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Electrolux%20EFR81223%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Electrolux EFR81223\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Electrolux%20EFR81223%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Electrolux EFR81223\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Electrolux%20EFR81223%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Electrolux EFR81223\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Electrolux%20EFR81223%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Electrolux EFR81223\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Electrolux%20EFR81223%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "robot-xiaomi-vacuum-6-pv32gl",
    "category": "robot",
    "rank": 40,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "PV32GL",
    "name": "Xiaomi 掃拖機器人 6",
    "price": {
      "currency": "TWD",
      "amount": 14999,
      "converted": 14999,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome PV32GL 品號公開報價 NT$14,999。未另扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "台灣通路未標示含到府設定；水箱式全功能底座不需固定給排水，仍須預留平坦乾燥位置、100–120V／50–60Hz 接地插座與基座前方回充空間。"
    },
    "image": "https://i02.appmifile.com/518_operatorx_operatorx_xm/01/06/2026/2f6dd7e2204db8a3e0090a511888fff7.png",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL53-A900KAFM1",
    "buyLabel": "PChome",
    "specs": [
      "吸力：30,000Pa；主動活水滾筒拖布",
      "AI 避障可辨識 220 種以上物體；機身高度 9cm",
      "雙段式越障最高 4cm；基座 80°C 熱水洗布、45°C 熱風烘乾",
      "機器人尺寸：直徑 35 x 高 9 cm；淨重 5.2 kg",
      "基座尺寸：寬 34.7 x 深 28.8 x 高 55 cm；含延伸板深 47 cm",
      "電池額定 4,800mAh、標稱 5,200mAh；最長約 75 天免倒垃圾",
      "基座輸入 100–120V／50–60Hz；集塵 600W、熱水洗布 1,250W、烘乾充電 145W"
    ],
    "description": "家中有孩子常在地上玩，鏡頭能協助辨識散落的小物，活水滾筒則持續擦洗地面。機身高約 9 公分，挑選時也能一起量沙發底下的淨空。",
    "descriptionSources": [
      "https://www.mi.com/tw/product/xiaomi-robot-vacuum-6/specs/"
    ],
    "pros": [
      "活水滾筒持續刮洗，比傳統旋轉拖布更強調污水即時分離",
      "9cm 薄型機身與 4cm 雙段越障兼顧低矮家具和門檻",
      "台灣官方 exact-model 規格、110V 相容電力與可信通路現貨均可核對"
    ],
    "cons": [
      "不含 Pro 的污漬辨識、遠端鏡頭與更高溫基座洗烘",
      "水箱式基座仍須人工補清水、倒污水與更換集塵袋",
      "一位買家反映地圖需重畫，通過木地板接縫也有遲滯。家中有溝槽或高低差時，建議先確認實際通行條件"
    ],
    "bestFor": "想取得活水滾筒、熱水洗烘與超薄越障機身，但不需要遠端看家鏡頭的家庭。",
    "recommendation": "想以較少預算使用活水滾筒，可先比較標準版和 Pro 的污漬辨識需求。買家曾提到地圖重畫及地板接縫通行問題，建議收貨後先試走，並核對耗材費和售後窗口。",
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 12699,
      "currency": "TWD",
      "converted": 12699,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL53-A900KAFM1",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Xiaomi 掃拖機器人 6 PV32GL",
      "evidenceSnippet": "PChome DMBL53-A900KAFM1 的 Xiaomi 掃拖機器人 6 PV32GL，Lowcast 共記錄 91 天，2026-11-11 的價格為期間最低 NT$12,699。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "依小米台灣產品規格核對標準版名稱，採 9 公分機身、80°C 熱洗的完整組，不採 Pro 與 Max 版本。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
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
          "query": "site:mobile01.com \"PV32GL\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22PV32GL%22"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"PV32GL\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22PV32GL%22"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"PV32GL\"",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22PV32GL%22"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"PV32GL\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22PV32GL%22"
        }
      ]
    },
    "score": 92,
    "voltage": "機器人 14.4V DC；基座輸入 100–120V／50–60Hz，適用台灣 110V／60Hz",
    "warranty": "台灣公司貨；Momo 小米官方旗艦店 exact-model 頁標示主機 1 年保固，耗材不在保固範圍",
    "tags": [
      "30,000Pa",
      "活水滾筒",
      "9cm薄型",
      "4cm越障",
      "80°C熱水洗布"
    ]
  },
  {
    "id": "robot-xiaomi-vacuum-6-pro-pv21gl",
    "category": "robot",
    "rank": 41,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "PV21GL",
    "name": "Xiaomi 掃拖機器人 6 Pro",
    "price": {
      "currency": "TWD",
      "amount": 18999,
      "converted": 18999,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome PV21GL 品號公開報價 NT$18,999。未另扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "台灣通路未標示含到府設定；水箱式全功能底座不需固定給排水，仍須預留平坦乾燥位置、100–120V／50–60Hz 接地插座與基座前方回充空間。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMBL53A900KAFL2/000001_1786094362.png",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL53-A900KAFL2",
    "buyLabel": "PChome",
    "specs": [
      "吸力：30,000Pa；主動活水滾筒拖布",
      "AI 可辨識 47 種污漬與 280 種以上障礙物，支援污漬複拖與遠端鏡頭",
      "升降式雷達收起後機身高度 9cm；雙段式越障最高 4cm",
      "基座 85°C 熱水洗布、50°C 熱風烘乾與自動集塵",
      "機器人尺寸：直徑 35 x 高 9 cm；官方只列含配件總淨重 15 kg，未列機器人單機淨重",
      "基座尺寸：寬 36 x 深 28.9 x 高 58.2 cm；含延伸板深 47 cm",
      "基座輸入 100–120V／50–60Hz；集塵 650W、熱水洗布 1,200W、烘乾充電 120W"
    ],
    "description": "沿著餐桌找出滴落的飲料漬後，機器人能針對髒污再拖一次。升降式雷達收起後機身約高 9 公分，方便接著清潔低矮家具下方。",
    "descriptionSources": [
      "https://www.mi.com/tw/product/xiaomi-robot-vacuum-6-pro/specs/"
    ],
    "pros": [
      "可辨識污漬並決定複拖，讓滾筒洗地不只依固定路徑運作",
      "升降雷達維持 9cm 薄型機身，並保留 4cm 雙段越障",
      "85°C 洗布、50°C 烘乾與遠端鏡頭補足標準版 6 的功能缺口"
    ],
    "cons": [
      "遠端鏡頭涉及居家隱私，應設定帳號安全與依需求關閉",
      "官方未分列機器人單機淨重，只能保守標示含配件總淨重",
      "新上市型號的長期維修、耗材成本與可靠度仍待累積"
    ],
    "bestFor": "有寵物、餐桌污漬或複雜低矮家具，重視主動污漬處理、遠端查看與完整熱水洗烘的家庭。",
    "recommendation": "餐桌旁常有飲料漬，才值得為辨識污漬後自動複拖多留預算。長期維修評價仍少，購前先查滾筒更換費和基站保固，使用遠端鏡頭前也要檢查隱私設定。",
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 17019,
      "currency": "TWD",
      "converted": 17019,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL53-A900KAFL2",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Xiaomi 掃拖機器人 6 Pro PV21GL",
      "evidenceSnippet": "PChome DMBL53-A900KAFL2 的 Xiaomi 掃拖機器人 6 Pro PV21GL，Lowcast 共記錄 93 天，2026-11-11 的價格為期間最低 NT$17,019。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "依小米台灣產品規格核對 Pro 版名稱，採主動複拖、85°C 熱洗的完整組，不採標準版與 Max 版。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Xiaomi PV21GL\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Xiaomi%20PV21GL%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Xiaomi PV21GL\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Xiaomi%20PV21GL%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 94,
    "voltage": "機器人 14.4V DC；基座輸入 100–120V／50–60Hz，適用台灣 110V／60Hz",
    "warranty": "台灣公司貨；小米蝦皮官方旗艦店 exact-model 頁標示主機與充電座 1 年保固，耗材不在保固範圍",
    "tags": [
      "污漬辨識",
      "活水滾筒",
      "遠端鏡頭",
      "4cm越障",
      "85°C熱水洗布"
    ],
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL53-A900KAFL2",
      "value": 4.9,
      "count": 18,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "robot-hitachi-rv-x20p",
    "category": "robot",
    "rank": 42,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "HITACHI",
    "model": "RV-X20P",
    "name": "LDS 雷射濕拖掃地機器人（香檳金／無自動集塵）",
    "price": {
      "currency": "TWD",
      "amount": 6990,
      "converted": 6990,
      "basis": "retailer_current",
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 遠東百貨原商品頁轉回首頁，改採特力屋線上獨賣 026018668。日立 RV-X20P（RVX20PBKCG）單件 6,990 元，可加入購物車，限台灣本島由廠商宅配。未計會員折價券或點數回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "含原廠充電底座與電源供應器；通路未明列到府設定服務。底座置於硬質水平地面，前方保留1.5m、左右各0.5m，使用獨立110V插座，水箱與拖布由使用者手動維護。"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/691575d90fcefd9c855f48f0/original.png?1763014105=&owner_id=660818d6bfec170041bd5ec5",
    "buyUrl": "https://www.trplus.com.tw/p/026018668?cateCode=EC_20120077",
    "buyLabel": "特力屋線上購物（廠商宅配）",
    "specs": [
      "LDS 雷射導航；HomeDirect App，最多保存5張地圖",
      "最高吸力5,000Pa、4段吸力；電子水量控制，越障最高2cm",
      "集塵盒0.4L、水箱0.3L；無自動集塵站，拖布須手動清洗",
      "電池14.4V／5.0Ah；安靜模式最長250分鐘，標準模式180分鐘，超強模式65分鐘",
      "充電時間6–7.5小時；Wi-Fi 2.4GHz，802.11b/g/n",
      "充電底座尺寸：寬15.5 x 深14.6 x 高9cm；官方本體只列342 x 94.5mm，未標示完整三軸順序與淨重",
      "原廠配件包含充電底座、電源供應器、拖地工具、拖布、邊刷、濾網與清潔刷",
      "電源供應器 ZD024D240100US：輸入100–240V／50–60Hz，輸出24V DC／1A；台灣說明書指定獨立110V插座"
    ],
    "description": "走道只想放小型充電座，可以選這款香檳金掃拖機器人。手機能儲存多張地圖並調整出水量，清掃後需自己倒集塵盒和清洗拖布。",
    "descriptionSources": ["https://hitachi-homeappliances.com.tw/image/hsct/service/download/manual/RV-X20P%20%28EN-TW%29_240828.pdf#page=1", "https://www.trplus.com.tw/p/026018668?cateCode=EC_20120077"],
    "pros": [
      "LDS 地圖導航與 App 分區、水量、吸力調整可供基本日常掃拖",
      "小型充電底座不需大型洗烘基座或固定給排水",
      "台灣官方 exact-model 說明書、相容電力及可信通路新品庫存可核對"
    ],
    "cons": [
      "每次仍需手動倒塵、加水與清洗拖布，自動化程度低於同價位部分集塵款",
      "最高續航是安靜模式條件，超強模式約65分鐘，不能同時當成最大吸力續航",
      "通路未單列本型號保固年限；購前應確認隨附保證書、耗材型號與供貨"
    ],
    "bestFor": "偏好日立台灣售後、只需基礎雷射掃拖，且可接受自行倒塵與洗布的家庭。",
    "recommendation": "日系品牌入門比較款，不列 Top Pick。重視品牌售後可納入比較；若更在意少做家務，應同時比較相近價位的自動集塵款。購前向通路確認庫存、保固年限與拖布／濾網供應。",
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
      "note": "已查信源電器 RV-X20P exact-model NT$6,099 現價、樂天秀翔 NT$6,480 及 FindPrice、BigGo、比價撿便宜的同型號比價／歷史入口。比較頁混有 RV-X20DPA、耗材及拍賣，搜尋舊快照與相對時間降價敘述不能證明可重現的同型號新品歷史最低價；未取得具日期的可靠歷史價格序列，不以 NT$6,099 現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"RV-X20P\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22RV-X20P%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"RV-X20P\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22RV-X20P%22",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"RV-X20P\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RV-X20P%22",
          "targetHost": "reddit.com"
        }
      ]
    },
    "score": 80,
    "voltage": "原廠電源供應器100–240V／50–60Hz，輸出24V DC／1A；台灣說明書指定獨立110V插座",
    "warranty": "台灣通路，依隨附原廠保證書為準。特力屋商品頁未明載本型號保固年限，下單前須確認。",
    "tags": [
      "日系品牌",
      "LDS雷射導航",
      "台灣公司貨",
      "手動集塵",
      "基礎濕拖"
    ]
  },
  {
    "id": "robot-hitachi-rv-x20dpa",
    "category": "robot",
    "brand": "HITACHI",
    "model": "RV-X20DPA",
    "name": "LDS 雷射自動集塵濕拖掃地機器人（香檳金／4L 集塵站）",
    "rank": 43,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 12900,
      "converted": 12900,
      "basis": "retailer_current",
      "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
      "note": "2026-12-14 玉明電器 RV-X20DPA 含 4L 集塵站，原特價已不再顯示。公開售價 12,900 元，下單前須以 LINE 或電話確認供貨及價格。"
    },
    "installation": {
      "status": "not_stated",
      "note": "附自動集塵與充電站；通路未明載到府設定服務。底座放於硬質水平地面，前方保留1.5m、左右各0.5m，依台灣說明書使用獨立110V插座，不用延長線；水箱與拖布須手動維護。"
    },
    "image": "https://cdn1-next.cybassets.com/media/W1siZiIsIjI3Njc0L3Byb2R1Y3RzLzU4MDIxNDA0LzE3NTM5NDk5NzNfZWUyODg4NmIxYTg2Y2FhODAzM2MucG5nIl0sWyJwIiwidGh1bWIiLCI2MDB4NjAwIl1d.png?sha=5790e10d1db1f9b6",
    "buyUrl": "https://www.3uo.tw/ecommerce/RV-X20DPA/",
    "buyLabel": "玉明電器（須先確認供貨）",
    "specs": [
      "LDS 雷射導航；HomeDirect App，最多保存5張地圖",
      "最高吸力5,000Pa、4段吸力；App 調整水量，越障最高2cm",
      "集塵盒0.4L、水箱0.3L、4L自動集塵站；沒有拖布自清潔，須手動清洗",
      "電池14.4V／5Ah；安靜模式最長250分鐘、標準180分鐘、強力120分鐘、超強65分鐘",
      "充電6–7.5小時；Wi-Fi 2.4GHz，802.11b/g/n",
      "集塵站尺寸：寬22.6 x 深18.5 x 高38.3cm；官方本體僅列342 x 94.5mm，未明示完整三軸順序與淨重",
      "附自動集塵與充電站、拖地工具、拖布x2、邊刷x2、濾網x2、清潔刷與集塵袋x3",
      "集塵座輸入100–120V／50–60Hz，充電狀態0.6A、集塵狀態9A，輸出24V DC／1.5A；台灣說明書指定獨立110V插座"
    ],
    "description": "在家養貓、每天都得清理落毛，這款附 4 公升自動集塵站，能減少手動倒灰次數。濕拖時可從手機調整水量，拖完仍要自行洗布。",
    "descriptionSources": ["https://hitachi-homeappliances.com.tw/image/hsct/service/download/manual/RV-X20DPA_%28EN_TW%29_240828.pdf#page=1", "https://www.3uo.tw/ecommerce/RV-X20DPA/"],
    "pros": [
      "自動回收集塵盒灰塵，可減少手動倒塵頻率",
      "LDS 地圖、分區及App吸力／水量調整適合基本日常掃拖",
      "台灣官方 exact-model 說明書可核對集塵站電力、使用限制及維修據點"
    ],
    "cons": [
      "仍需自行加水、拆洗拖布；拖地後應即時移除濕拖布，不在地毯上拖地",
      "最高250分鐘僅是安靜模式，超強模式約65分鐘；集塵袋仍是消耗品",
      "下單前須用 LINE 或電話向玉明確認貨源及價格，中南部及特殊偏遠山區另議。"
    ],
    "bestFor": "偏好日立台灣公司貨、希望減少倒塵次數，且可接受手洗拖布的家庭。",
    "recommendation": "適合想減少倒塵次數、可接受手洗拖布的人。先向玉明確認供貨與集塵袋供應。重視拖地自動化可比較有自動洗布或烘布的機型。",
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
      "note": "已查雅光 RV-X20DPA NT$10,500 現價、Yahoo 同型頁、玉明電器及 BigGo／FindPrice／比價撿便宜的同型號價格入口。比價頁混有耗材與非新品拍賣，搜尋快取舊價格與目前售價缺少可重現的日期價格序列；未取得同型號可信新品的具日期史低證據，不以 NT$10,500 現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"RV-X20DPA\" (災情 OR 問題 OR 故障 OR 負評)",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22RV-X20DPA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"RV-X20DPA\"",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22RV-X20DPA%22"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"RV-X20DPA\"",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22RV-X20DPA%22"
        }
      ]
    },
    "score": 82,
    "voltage": "集塵座100–120V／50–60Hz，充電0.6A／集塵9A，輸出24V DC／1.5A；台灣說明書指定獨立110V插座",
    "warranty": "玉明電器標示原廠公司貨、全機一年保固，請保留原廠保證書及發票。",
    "tags": [
      "日系品牌",
      "LDS雷射導航",
      "台灣公司貨",
      "自動集塵",
      "手洗拖布"
    ]
  },
  {
    "id": "robot-dreame-aqua-10-pro-track",
    "category": "robot",
    "brand": "Dreame",
    "model": "Aqua 10 Pro Track",
    "name": "履帶式活熱水洗地旗艦機皇（主機 RLR81CE／基站 RCZE0308）",
    "rank": 44,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 27911,
      "converted": 27911,
      "basis": "retailer_current",
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "追覓台灣 Aqua 10 Pro Track 黑色 NT$27,911。贈品另有交期，未折算贈品、回饋或會員券。"
    },
    "installation": {
      "status": "not_stated",
      "note": "含全能基站；官方說明書要求硬質水平地面，左右各至少 5cm、前方至少 1m。自動上下水模組另購，可自行安裝或自費洽官方合作廠商。"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/6a86657d2846513637771f54/original.jpg?1787192700=&owner_id=61dbf2e6069266001658ea21",
    "buyUrl": "https://www.dreametech.com.tw/products/dreame-aqua-10-pro-track",
    "buyLabel": "追覓台灣官方商城",
    "specs": [
      "主機型號 RLR81CE；基站型號 RCZE0308；履帶式拖布以 45°C 活熱水洗地，主機內置清／污水箱並邊拖邊自清潔",
      "最高吸力 25,000Pa；雙滾刷宣稱可處理最長 30cm 毛髮；升降 LDS 與 AI 雙鏡頭，官方宣稱辨識 280 種物品",
      "單層門檻最高 4.2cm、連續門檻最高 6cm；基站最高 100°C 熱水洗拖布，並支援自動集塵、烘乾與 UV 殺菌",
      "掃拖、先掃後拖、僅掃、僅拖四種模式；僅支援 2.4GHz Wi-Fi；充電約 4.5 小時",
      "主機 14.4V／75W；基站輸入 110V~50–60Hz，輸出 20V DC／2A／40W；集塵 650W、熱水清洗 400W、充電＋烘乾 89W",
      "尺寸：查不到；重量：查不到；台灣官方未明載可採用的本體／基站完整三軸尺寸與淨重"
    ],
    "description": "晚餐後地板同時有飯粒和油印，可以選先掃後拖。履帶式拖布以約 45°C 的熱水擦洗，主機分開存放清水和污水，拖地途中也能清洗拖布。",
    "descriptionSources": ["https://www.dreametech.com.tw/products/dreame-aqua-10-pro-track"],
    "pros": [
      "履帶拖布持續以清水側供水並回收污水，較能避免髒拖布反覆擦地",
      "4.2cm 單層／6cm 連續越障與升降 LDS，適合門檻或低矮家具較多的空間",
      "台灣官方商城、110V／50–60Hz 繁中手冊與在地售後證據完整"
    ],
    "cons": [
      "台灣官方未明載機身與基站完整尺寸、淨重、電池容量、續航及水箱容量，櫃位與補水頻率須現場確認",
      "自動上下水模組另購；手動水箱使用者可能需要頻繁補水，硬質地面也要預留基站空間",
      "跨站人工覆核未達集中災情門檻，但 Reddit 有漏水、清潔液盒偵測、耗電與導航等零星同型號個案"
    ],
    "bestFor": "想要履帶式邊拖邊洗、高越障與台灣官方 110V 售後，並願意在退換貨期密集測試基站漏水、清潔液取用與導航的家庭。",
    "recommendation": "建議先確認台灣公司貨供應及保固，再於退換貨期測試基站排水、清潔液盒、低矮區導航與自動集塵。",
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
      "checkedAt": "2026-09-02",
      "note": "已查台灣官方現價、FindPrice、LBJ、BigGo、PChome 舊頁、Beutii 及官方 2025 預購貼文；未取得可信新品通路可重現且具日期的價格序列，不以目前 NT$27,980 推定史低。FindPrice 的更低候選未回到 exact 原頁確認庫存與台灣保固；PChome 舊頁已移除、Beutii 目前缺貨、官方舊價屬預購，均不採用。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-02",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Dreame Aqua 10 Pro Track\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Dreame%20Aqua%2010%20Pro%20Track%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Dreame Aqua 10 Pro Track\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Dreame%20Aqua%2010%20Pro%20Track%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Dreame Aqua 10 Pro Track\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Dreame%20Aqua%2010%20Pro%20Track%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Dreame Aqua 10 Pro Track\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Dreame%20Aqua%2010%20Pro%20Track%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 91,
    "voltage": "主機 14.4V；基站 110V~50–60Hz，輸出 20V DC／2A／40W；集塵 650W、熱水清洗 400W、充電＋烘乾 89W",
    "warranty": "台灣說明書基本免費保固 12 個月；2026-09-02 官方商品頁另顯示 Aqua 系列三年原廠保固活動，購買時應留存活動與訂單證明",
    "tags": [
      "台灣公司貨",
      "履帶式洗地",
      "25,000Pa",
      "高門檻越障",
      "110V基站"
    ]
  },
  {
    "id": "robot-dreame-x60-track",
    "category": "robot",
    "brand": "Dreame",
    "model": "X60 Track",
    "name": "履帶式活熱水洗地掃拖機器人（主機 RLR82DE／基站 RCZE0204）",
    "rank": 45,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 30911,
      "converted": 30911,
      "basis": "retailer_current",
      "confidence": "2026-10-30 人工核對追覓台灣官方選定黑色主機公開價與可購狀態。",
      "note": "2026-10-31 追覓台灣官方黑色X60 Track主商品30911元；3280元是另外預購的自動上下水模組，不能把配件預購日期當主機交期。"
    },
    "installation": {
      "status": "not_stated",
      "note": "未明示包含到府安裝；水箱式基站建議放瓷質或石質地面，左右各預留超過 5cm、前方超過 1m，另預留上方約 30cm 取水箱。自動上下水模組另購，可自行安裝或自費洽官方合作廠商。"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/6a866311ab09943069ad9bc8/original.jpg?1787192081=&owner_id=61dbf2e6069266001658ea21",
    "buyUrl": "https://www.dreametech.com.tw/products/x60-track",
    "buyLabel": "Dreame 追覓台灣官方商城",
    "specs": [
      "主機型號 RLR82DE；基站型號 RCZE0204；履帶拖布以最高 45°C 活熱水洗地，主機內置清／污水箱",
      "最高吸力 36,000Pa；鰻魚防纏雙滾刷 2.0、邊刷及拖布外擴；AI 藍光髒污檢測與 AI 雙鏡頭，官方宣稱辨識 300+ 種障礙物",
      "最高 6cm 連續門檻越障；升降 LDS 雷達；基站最高 100°C 沸水洗布、自動集塵、烘乾及紫外線殺菌",
      "基站清水／污水箱 4L／3.5L；主機清水／污水箱 160mL／150mL；集塵袋 3.2L；電池 6400mAh；充電約 4.5 小時",
      "Dreamehome App；Wi-Fi 僅支援 2.4GHz；掃拖、先掃後拖、單掃、單拖四種模式；污水箱建議每次使用後清理",
      "主機額定 14.4V／75W；基站輸入 110V~50–60Hz、輸出 20V DC／2A／40W；集塵 650W、熱水清洗 420W、充電＋烘乾 96W",
      "尺寸：主機 35×35×9.75cm（LDS 雷達降下）／35×35×11.9cm（雷達升起）；基站寬 42×深 44×高 50cm；依通路原廠圖示，取水箱上方須另預留約 30cm",
      "重量：查不到；未取得台灣 exact model 的主機與基站分件淨重，不以通路 5.1kg以上級距代替",
      "隨附配件：基站與延伸板、清潔刷、污水箱除臭模組、銀離子除菌模組、防纏邊刷、鰻魚滾刷 2.0、集塵袋等；清潔液／除臭液與活動贈品依訂單內容確認"
    ],
    "description": "家中幼犬偶爾在地板留下水漬，藍光偵測搭配雙鏡頭可協助辨識液體髒污。履帶拖布以熱水擦洗，使用後記得清理污水箱。",
    "descriptionSources": ["https://www.dreametech.com.tw/products/x60-track"],
    "pros": [
      "履帶拖布邊拖邊洗，45°C 活熱水與雙水箱設計適合重視硬地拖洗的家庭",
      "AI 藍光髒污檢測、雙鏡頭與升降 LDS，兼顧髒污辨識與低矮區清潔",
      "台灣官方現售、110V／50–60Hz 手冊與台灣代理售後證據可核對"
    ],
    "cons": [
      "價格高於既有 Aqua 10 Pro Track；功能升級不代表每個家庭都需要",
      "水箱式基站仍須倒污水、補水與定期清潔，自動上下水模組及施工另計",
      "主機與基站分件淨重仍查不到，搬運及櫃位承重需向台灣代理確認"
    ],
    "bestFor": "偏好履帶式熱水拖地、家中有乾濕髒污與門檻，並願意定期清理水箱、確認基站空間的家庭。",
    "recommendation": "高階履帶洗地比較款，不列 Top Pick；已核對台灣主機／基站型號與 110V 電力。購買前確認水箱取用空間、清潔維護負擔與額外上下水施工費，並留存保固活動及訂單證明。",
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
      "checkedAt": "2026-09-05",
      "note": "已查官方現價、BigGo 730 天價格歷史、FindPrice 與 LBJ；BigGo 綁定同型號 PChome 頁的 2026-06-19 低點為 NT$30,256，但原頁目前為預購且無庫存，歷史點沒有保存當時可交付新品或預購狀態，未採用。momo 黑色版歷史低點 NT$33,618 也缺當時可交付狀態；FindPrice 僅作現價比對、LBJ 連線逾時。不以目前官方 NT$32,980 推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-05",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"X60 Track\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22X60%20Track%22%20%28problem%20OR%20issue%20OR%20defect%20OR%20failure%29",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"X60 Track\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22X60%20Track%22%20%28%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95%29",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"X60 Track\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22X60%20Track%22%20%28%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95%29",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"X60 Track\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22X60%20Track%22%20%28%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95%29",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"X60 Track\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22X60%20Track%22",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"X60 Track\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22X60%20Track%22",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"X60 Track\"",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22X60%20Track%22",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"X60 Track\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22X60%20Track%22",
          "targetHost": "ptt.cc"
        }
      ]
    },
    "score": 92,
    "voltage": "主機 14.4V／75W；基站 110V~50–60Hz，輸出 20V DC／2A／40W；集塵 650W、熱水清洗 420W、充電＋烘乾 96W",
    "warranty": "台灣官方說明書免費保固 12 個月，自發票日起算；官方商品頁另列 X60 Track 加碼 3 年原廠保固活動，實際條件及期限依訂單與活動辦法，不把活動延長視為永久基本保固",
    "tags": [
      "台灣公司貨",
      "履帶式洗地",
      "AI藍光檢測",
      "36,000Pa",
      "高門檻越障",
      "110V基站"
    ]
  },
  {
    "id": "robot-mova-z70-ultra-roller-complete",
    "category": "robot",
    "rank": 46,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "MOVA",
    "model": "Z70 Ultra Roller Complete",
    "name": "旗艦滾筒活水掃拖機器人（台灣R5765U）",
    "price": {
      "currency": "TWD",
      "amount": 30980,
      "converted": 30980,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Z70 Ultra Roller Complete 品號公開報價 NT$30,980。未另扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "excluded",
      "note": "水箱版自行放置、Wi-Fi配對及加水；上下水配件與施工另購，本價不含上下水安裝。"
    },
    "image": "https://tw.mova.tech/cdn/shop/files/Z70.jpg?v=1786086555",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL5W-A900KBZVM",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "類型：活水滾筒掃拖；台灣型號 R5765U／Complete配件組",
      "吸力：36,000Pa（原廠標示；不同品牌測試不可直接等同清潔效果）",
      "拖地：HydroForce 2.0／27cm滾筒／270RPM／18N下壓",
      "貼邊：MaxiReach 2.0邊刷與拖布雙伸出；地毯自動滾筒遮罩",
      "越障：最高9cm組合台階（4.8cm＋4.2cm、間隔24cm）；非9cm垂直單階",
      "導航：升降dToF、RGB AI與雙線雷射；最低機高9.6cm",
      "基站：最高100°C熱水洗拖布／70°C熱風烘乾；5.5L淨水、4.5L污水、4L塵袋",
      "電源：基座110V／50–60Hz；集塵770W、熱水清洗1160W、烘乾充電83W",
      "尺寸：主機35 x 35 x 11.95／9.6 cm（LDS升／降）；基站42 x 43.2 x 50 cm（通路未標軸序）",
      "配件：Complete包含邊刷、滾筒拖布、塵袋、HEPA濾網、地面清潔液及寵物除臭液；依台灣配件清單"
    ],
    "description": "從磁磚走上地毯時，遮罩會隔開濕滾筒。台灣配件組另含寵物除臭液和備用塵袋，適合客廳有大面地毯、又常要清理寵物腳印的家庭。",
    "descriptionSources": [
      "https://tw.mova.tech/collections/mova-robot-vacuums/products/mova-z70-ultra-roller-complete"
    ],
    "pros": [
      "活水滾筒搭配雙伸出貼邊",
      "大水箱及熱水洗拖布降低手動換水頻率",
      "台灣110V基站、官方商城及兩年保固"
    ],
    "cons": [
      "體積與運轉聲需先評估；海外有噪音及App延遲個案",
      "海外原廠論壇有滾筒錯誤、出水偏乾與地毯辨識零星回報，未達集中災情門檻",
      "9cm僅特定組合台階；台灣實際上下水施工另計"
    ],
    "bestFor": "大面積硬地板、願意保養水箱與滾筒，並已確認家具底部及基站空間的家庭。",
    "recommendation": "重視寵物毛髮與硬地拖洗時，可比較 36,000 Pa 吸力、活水滾筒與水箱容量。這個賣場的評價樣本仍少，購前宜把滾筒耗材費、基站維修和到府服務一起算入預算。",
    "score": 89,
    "voltage": "台灣R5765U基座110V／50–60Hz；主機14.4V電池，熱水清洗最高1160W",
    "warranty": "台灣PChome exact-model列全機2年；依MOVA台灣原廠保固條款，耗材除外",
    "tags": [
      "活水滾筒",
      "旗艦補充",
      "36,000Pa",
      "台灣保固"
    ],
    "releaseDate": "2026-06",
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-09",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"Z70 Ultra Roller Complete\" problem issue",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Z70%20Ultra%20Roller%20Complete%22%20problem%20issue"
        },
        {
          "platform": "MOVA Forum",
          "targetHost": "forum.mova-tech.com",
          "query": "site:forum.mova-tech.com \"Z70 Ultra Roller Complete\" problem",
          "queryUrl": "https://www.google.com/search?q=site%3Aforum.mova-tech.com%20%22Z70%20Ultra%20Roller%20Complete%22%20problem"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"Z70 Ultra Roller Complete\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Z70%20Ultra%20Roller%20Complete%22"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "site:dcard.tw \"Z70 Ultra Roller Complete\"",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22Z70%20Ultra%20Roller%20Complete%22"
        }
      ]
    },
    "historicalLow": {
      "status": "found",
      "amount": 29431,
      "currency": "TWD",
      "converted": 29431,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL5W-A900KBZVM",
      "sourceTitle": "Lowcast 比價趨勢｜PChome MOVA Z70 Ultra Roller Complete 黑色 R5765U",
      "evidenceSnippet": "PChome DMBL5W-A900KBZVM 的MOVA Z70 Ultra Roller Complete 黑色 R5765U，Lowcast 共記錄 92 天，2026-11-02 的價格為期間最低 NT$29,431。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "原頁型號 R5765U 黑色全機，不採單品耗材。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL5W-A900KBZVM",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-31"
    }
  },
  {
    "category": "robot",
    "topPick": false,
    "channel": "tw",
    "brand": "iRobot",
    "installation": {
      "status": "not_stated",
      "note": "台灣本島宅配免運；外島不配送。自行放置基座、保留前方及上方補水／倒水空間並完成 App 建圖，通路未列到府安裝或客製上下水。"
    },
    "releaseDate": "找不到",
    "warranty": "台灣代理來思比科技在地保固1年；耗材及附屬配件的保固排除依原廠條款，保存購買發票並完成產品註冊。",
    "id": "robot-irobot-roomba-max-875-combo",
    "rank": 47,
    "budget": "premium",
    "model": "Roomba Max 875 Combo",
    "name": "Roomba Max 875 Combo 巨無霸滾筒掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 37031,
      "converted": 37031,
      "basis": "retailer_current",
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 Yahoo購物中心同Roomba Max 875 Combo公開價NT$37,031，未另扣個人券、點數與信用卡回饋。公開活動至2027-03-31T23:59:59+08:00。"
    },
    "image": "https://irobot.tw/wp-content/uploads/2026/09/Roomba-Max-875-Combo-%E7%94%A2%E5%93%81%E5%9C%96.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12314929",
    "buyLabel": "Yahoo購物中心（官方直營）",
    "specs": [
      "類型：掃拖機器人＋AutoWash 多功能基座；台灣 Roomba Max 875 Combo 跟機基座",
      "35,000Pa 吸力、20L/s 氣流與 SealForce 密閉強吸；不同測量指標不直接相加",
      "ThermaMist 約 60°C 超音波熱霧預處理；PowerSpin Max 熱水滾筒 300rpm、18N 下壓",
      "PerfectEdge 滾筒延伸；DriLift 遇地毯抬升 14.5mm 並放下保護遮罩",
      "ClearView Pro LiDAR 與 PrecisionVision 視覺避障；Roomba Home App",
      "AutoWash 最長 90 天自動集塵、80°C 洗滾筒、55°C 熱風烘乾、自動補水及清潔液",
      "主機尺寸：長 35.6 x 寬 35.6 x 高 9.98 cm；主機重量 5.54 kg",
      "基座尺寸：寬 35 x 深 49.9 x 高 47.5 cm；基座重量 8.2 kg（全聯台灣同款規格）"
    ],
    "description": "餐桌下乾掉的果汁漬，可以先用約 60°C 的熱霧軟化，再交給加壓滾筒刷洗。遇到地毯會抬起滾筒並放下遮罩，減少濕氣沾上毯面。",
    "descriptionSources": ["https://irobot.tw/products/roomba-max/roomba-max-875/"],
    "pros": [
      "熱霧預處理加熱水滾筒，針對乾固污漬提供不同於 705 的清潔方式",
      "滾筒遮罩與抬升設計兼顧硬地和地毯切換",
      "台灣官方有完整產品頁與代理售後，公開新品價格可查"
    ],
    "cons": [
      "屬高價新機，台灣長期使用回報仍有限",
      "最長 90 天集塵為條件測試；污水箱、滾筒、濾網仍需維護",
      "台灣原頁未核到基座額定輸入，購前應確認銘牌與擺放空間"
    ],
    "bestFor": "重視地毯深層吸塵與硬地乾固污漬處理，且有大型基座空間的家庭。",
    "recommendation": "新世代旗艦比較：熱霧、較大滾筒與地毯密閉吸塵是具體新增設計；與現售 705 同時比較出貨、價差與長期維護。",
    "score": 90,
    "voltage": "機身內建可充電電池；台灣代理新115/575/675/775/875系列官方FAQ明示機器運作使用電池、可充飽電啟動。台灣代理引進版本；台灣官方與已查通路規格未標示充電基座額定輸入電壓／頻率，購買前核對台灣基座銘牌，不套用海外規格。",
    "tags": [
      "2026新機",
      "熱霧預處理",
      "35,000Pa",
      "滾筒拖地"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roomba Max 875 Combo\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Roomba%20Max%20875%20Combo%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Roomba Max 875 Combo\" problems",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Roomba%20Max%20875%20Combo%22%20problems",
          "targetHost": "reddit.com"
        }
      ]
    },
    "historicalLow": {
      "status": "found",
      "amount": 33250,
      "currency": "TWD",
      "converted": 33250,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12314929",
      "sourceTitle": "Yahoo 自營 iRobot Roomba Max 875 Combo 同一賣場公開活動",
      "evidenceSnippet": "2026-11-18（台灣）保存的 Yahoo 商品原頁，賣場 12314929／商品 41171763 的台灣 Max 875 Combo 含 AutoWash 基座，標示 InStock、可下單及公開滿一件 95 折，NT$34,999 折為 NT$33,250。2026-11-19 重查同一賣場為 NT$37,031。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-11-19",
      "note": "採前一日留存的同一台灣新品刊登公開價及有貨證據，排除個人折價券、點數與信用卡回饋。原賣場現價會變動，可由前一版目錄的永久連結核對查核紀錄。"
    }
  },
  {
    "category": "robot",
    "topPick": false,
    "channel": "tw",
    "brand": "iRobot",
    "installation": {
      "status": "not_stated",
      "note": "需自行依說明書配置基座、保留前方及上方補水/倒水空間並完成App建圖；通路未明示到府安裝，不含客製上下水施工。"
    },
    "releaseDate": "找不到",
    "warranty": "台灣代理來思比科技在地保固1年；耗材及附屬配件的保固排除依原廠條款，保存購買發票並完成產品註冊。",
    "id": "robot-irobot-roomba-plus-675-combo",
    "rank": 48,
    "budget": "mid",
    "model": "Roomba Plus 675 Combo",
    "name": "Roomba Plus 675 Combo AI高壓噴灑滾筒掃拖機器人（極夜黑）",
    "price": {
      "currency": "TWD",
      "amount": 21831,
      "converted": 21831,
      "confidence": "2026-12-16 核對原商品主區公開價與供貨條件",
      "note": "Yahoo 購物中心自營，Roomba Plus 675 Combo 單件公開價 NT$21,831。滿1件享95折，活動至 2027-03-31T23:59:59+08:00。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0JA900KIEP4/000001_1792650810.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12288937",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "類型：掃拖機器人＋AutoWash多功能基座；Roomba Plus 675 Combo極夜黑",
      "30,000Pa吸力與SealForce地毯清潔；SprayForce高壓噴淋預處理乾硬污漬",
      "PowerSpin活熱水滾筒拖地60°C、15N下壓；PerfectEdge滾筒延伸45mm",
      "ClearView LiDAR建圖與PrecisionVision視覺避障；最高約3–3.5cm越障依實際門檻",
      "主動式防纏繞切割主刷與偏心螺旋側刷；拖布抬升14.5mm",
      "AutoWash最長90天集塵、80°C洗布、55°C熱風烘乾、自動調配清潔劑；熱水在基座中加熱",
      "主機長35.4 × 寬35.5 × 高9.98cm、4.95kg；基座深48.4 × 寬35 × 高47.5cm、8.15kg（PChome文字規格）",
      "5200mAh電池；Wi-Fi僅2.4GHz；通路標示隨附110V變壓器；頻率未標示"
    ],
    "description": "廚房流理台前常有乾硬的醬汁點，這款極夜黑掃拖機器人會先高壓噴淋再用熱水滾筒擦洗。滾筒還能伸向櫥櫃邊，清理靠牆的細縫。",
    "descriptionSources": ["https://irobot.tw/roomba-plus-675-combo-2026/"],
    "pros": [
      "高壓噴淋加滾筒刷洗，適合廚房餐區乾硬污漬",
      "割毛主刷、滾筒延伸及完整基座維護，補足既有505的清潔選項",
      "台灣公司貨、110V配備及1年保固與本體/基座尺寸可核"
    ],
    "cons": [
      "高度9.98cm與大型基座仍需實量家具及補水空間",
      "黑色深色地板、未密封硬木地板為通路明示不適用情境",
      "即使最長90天集塵，污水箱與滾筒仍要定期清洗",
      "熱水在基座加熱，不能把60°C宣稱當成全程落地水溫"
    ],
    "bestFor": "預算約2萬元、家中硬地比例高、需要滾筒及噴淋清潔而且門檻適中的台灣家庭。",
    "recommendation": "中階滾筒新版：30,000Pa、噴淋及割毛是相對505/405的可核實差異；是否優於雙拖布仍取決於牆邊、地毯與基座維護需求。",
    "score": 89,
    "voltage": "PChome exact Roomba Plus 675 Combo原廠標準配備明示全能充電塔內含110V變壓器；頻率未標示，依台灣公司貨基座銘牌確認。",
    "tags": [
      "2026新機",
      "30,000Pa",
      "噴淋預處理",
      "滾筒拖地",
      "台灣公司貨"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roomba Plus 675 Combo\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Roomba%20Plus%20675%20Combo%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Roomba Plus 675 Combo\" problems",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Roomba%20Plus%20675%20Combo%22%20problems",
          "targetHost": "reddit.com"
        }
      ]
    },
    "historicalLow": {
      "status": "found",
      "amount": 18711,
      "currency": "TWD",
      "converted": 18711,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL0J-A900KKP0O",
      "sourceTitle": "PChome｜iRobot Roomba Plus 675 Combo 極夜黑",
      "evidenceSnippet": "2026-11-13 查核 PChome DMBL0J-A900KKP0O 極夜黑 Roomba Plus 675 Combo，公開折扣價 NT$18,711，當時庫存 16 件。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限極夜黑滾筒版，當日一般購買可享公開單件折扣，未折抵贈品。原刊登目前已無可購動作。未扣個人折價券、點數或刷卡回饋。"
    }
  },
  {
    "category": "robot",
    "topPick": false,
    "channel": "tw",
    "brand": "iRobot",
    "installation": {
      "status": "not_stated",
      "note": "需自行依說明書配置基座、保留前方及上方補水/倒水空間並完成App建圖；通路未明示到府安裝，不含客製上下水施工。"
    },
    "releaseDate": "找不到",
    "warranty": "台灣代理來思比科技在地保固1年；耗材及附屬配件的保固排除依原廠條款，保存購買發票並完成產品註冊。",
    "id": "robot-irobot-roomba-115-combo-autoempty",
    "rank": 49,
    "budget": "value",
    "model": "Roomba 115 Combo",
    "name": "Roomba 115 Combo 自動集塵纖薄延邊掃拖機器人",
    "price": {
      "currency": "TWD",
      "amount": 10431,
      "converted": 10431,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Roomba 115 Combo 品號公開折扣價 NT$10,431。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBL0JA900KG6A1/000001_1792650840.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL0J-A900KG6A1",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "類型：掃拖機器人＋AutoEmpty自動集塵基座；Roomba 115 Combo自動集塵版，不是單機版",
      "15,000Pa吸力；隱藏式ClearView LiDAR、最多3張地圖及禁區設定",
      "SmartScrub震動拖地、加寬纖維拖布與延伸側刷；沒有自動洗布或烘乾",
      "最長90天自動集塵；實際依灰塵量與使用頻率變動",
      "主機長29.8 × 寬30.3 × 高7.89cm、2.16kg；集塵座長21.29 × 寬17.04 × 高29.29cm、2.07kg（PChome規格）",
      "2600mAh電池，通路規格標最長120–150分鐘；約1.9cm越障依門檻實況",
      "Wi-Fi僅2.4GHz；不適用黑色深色地板及未密封硬木地板",
      "隨附主機、AutoEmpty基座、集塵袋、電池、側刷、主刷、濾網、電線及纖維拖布"
    ],
    "description": "沙發底下容易積毛絮，約 7.89 公分高的機身可搭配延伸側刷深入清掃。這款附自動集塵座，震動拖布仍要手洗晾乾，也不適用深色地板。",
    "descriptionSources": [
      "https://irobot.tw/products/roomba/roomba-115-combo/",
      "https://24h.pchome.com.tw/prod/DMBL0J-A900KG6A1"
    ],
    "pros": [
      "纖薄主機與小型集塵座較容易安排在小空間",
      "15,000Pa、延伸側刷及LiDAR建圖提供清楚的入門功能組合",
      "AutoEmpty 基座可減少日常清理塵盒的次數"
    ],
    "cons": [
      "拖布要手動拆洗晾乾，沒有全能基站的自動洗烘",
      "約1.9cm越障較適合平整地板，不能套用675的3.5cm數值",
      "通路明示黑色深色地板和未密封硬木地板不適用",
      "額定輸入電壓/頻率未見已讀文字規格，購前核對台灣集塵座銘牌"
    ],
    "bestFor": "以平整硬地、小中型空間為主、預算萬元且可接受手洗拖布，希望有自動集塵的小家庭或租屋族。",
    "recommendation": "沙發底下常積灰，又願意自己洗拖布，選自動集塵版可省下全能基站的預算。賣場評價仍少，先核對地板適用性、集塵袋售價及維修據點。",
    "score": 85,
    "voltage": "機身內建可充電電池；PChome台灣exact AutoEmpty版規格列2600mAh電池與自動回充。台灣公司貨隨附AutoEmpty集塵座與原廠電線；本輪已讀台灣官方/PChome文字未列額定輸入電壓與頻率，購前依基座銘牌確認。",
    "tags": [
      "2026新機",
      "15,000Pa",
      "7.89cm",
      "自動集塵",
      "台灣公司貨"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Roomba 115 Combo\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Roomba%20115%20Combo%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Roomba 115 Combo\" problems",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Roomba%20115%20Combo%22%20problems",
          "targetHost": "reddit.com"
        }
      ]
    },
    "historicalLow": {
      "status": "found",
      "amount": 8729,
      "currency": "TWD",
      "converted": 8729,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL0J-A900KG6A1",
      "sourceTitle": "iRobot Roomba 115 Combo 原商品頁",
      "evidenceSnippet": "2026-12-12 原商品主標題：【美國機器人】Roomba 115 Combo 自動集塵纖薄延邊掃拖機器人；PChome DMBL0J-A900KG6A1 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 16；採公開價 NT$8,729。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-12",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL0J-A900KG6A1",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "robot-ecovacs-t80s-plus",
    "category": "robot",
    "rank": 50,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Ecovacs",
    "model": "T80S PLUS",
    "name": "ECOVACS DEEBOT T80S PLUS 增壓滾筒掃拖機器人（水箱版）",
    "price": {
      "currency": "TWD",
      "amount": 14999,
      "converted": 14999,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對ECOVACS 台灣官方商城同款商品及購買選項",
      "note": "ECOVACS 台灣官方商城 T80S PLUS 單件 NT$14,999。水箱版限信用卡付款，台灣本島免運。未扣新會員優惠，不含上下水工程。"
    },
    "installation": {
      "status": "not_stated",
      "note": "水箱版需自行放置基站、補清水與倒污水，預留水箱抽取/散熱及前方回充通道；本頁未列到府安裝，不含客製上下水。"
    },
    "image": "https://storetw.ecovacs.com/cdn/shop/files/T80S_PLUS__01.jpg?v=1792114980&width=3840",
    "buyUrl": "https://storetw.ecovacs.com/zh-tw/products/t80s-plus",
    "buyLabel": "ECOVACS 台灣官方商城",
    "specs": [
      "類型：台灣完整掃拖機器人＋水箱版多功能基站，非配件或上下水套件",
      "40,000Pa吸力、32路增壓滾筒活洗；測試條件與實際地面效果有差異",
      "100°C基站熱水洗滾筒、熱風烘乾、自動集塵與污水盒自清；100°C不是拖地表面溫度",
      "ZeroTangle 4.0防纏繞、TruEdge 3.0滾筒外擴貼邊、15mm滾筒抬升與地毯模式",
      "mini-dToF導航、TrueDetect 3D結構光避障；ECOVACS HOME App",
      "尺寸：機身寬35.3 x 深35.1 x 高9.5cm；基站寬33.8 x 含底板深45.9 x 高47cm（塔身深28cm）",
      "重量：台灣官方資料未列可核實的主機與基站淨重",
      "電力：台灣官網未列基站額定輸入電壓與頻率，請核對機身銘牌"
    ],
    "description": "租屋處不方便接水管，這款水箱版以多路出水沖洗滾筒，邊拖邊帶走髒污。回到基站後可用最高 100°C 熱水洗滾筒，再以熱風烘乾。",
    "descriptionSources": [
      "https://storetw.ecovacs.com/zh-tw/products/t80s-plus"
    ],
    "pros": [
      "台灣官方商城購機享 2 年原廠保固",
      "滾筒活洗、外擴貼邊和100°C基站洗布集中在較低預算帶",
      "官方台灣圖分列本體與基站尺寸，可先評估9.5cm機身及基座占地"
    ],
    "cons": [
      "不把40,000Pa與53AW等不同吸力指標直接排名；實際效果取決於風量、地面與模式",
      "官方已讀台灣資料未列基站額定電壓／頻率及精確淨重，購前須核對銘牌",
      "污水箱、濾網、滾筒與集塵袋仍需清潔更換，熱水洗不代表免維護",
      "新品實際長期回報仍有限；Dcard主要是購前討論，不能當耐用度證明"
    ],
    "bestFor": "預算約1.5萬元、主要清潔硬地、希望滾筒邊拖邊洗且能定期補水倒污水的家庭。",
    "recommendation": "租屋處想用活水滾筒又不方便接水管，可先比較水箱版的清潔效果與耗材費。長期使用評價仍少，購前請核對台灣銘牌、櫃內空間與基站維修條件。",
    "releaseDate": "找不到",
    "score": 87,
    "voltage": "主機使用充電電池。台灣官方商城未列水箱版基站輸入電壓與頻率，請在下單前向原廠核對銘牌。",
    "warranty": "ECOVACS 台灣官方商城購機享 2 年原廠保固，除外情形與送修方式依官方條款。",
    "tags": [
      "台灣公司貨",
      "水箱版",
      "滾筒活洗",
      "新世代",
      "40,000Pa"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"T80S PLUS\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22T80S%20PLUS%22%20site%3Amobile01.com",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "\"T80S PLUS\" site:ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22T80S%20PLUS%22%20site%3Aptt.cc",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "\"T80S PLUS\" site:dcard.tw",
          "queryUrl": "https://www.google.com/search?q=%22T80S%20PLUS%22%20site%3Adcard.tw",
          "targetHost": "dcard.tw"
        }
      ]
    },
    "historicalLow": {
      "status": "found",
      "amount": 13199,
      "currency": "TWD",
      "converted": 13199,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL0L-A900KL31S",
      "sourceTitle": "Lowcast 比價趨勢｜PChome ECOVACS T80S PLUS",
      "evidenceSnippet": "PChome DMBL0L-A900KL31S 的 T80S PLUS，72 天最低 NT$13,199。11 月 28 日及 12 月 1、5、8 日保存的同刊登曲線均顯示 2026-11-10 日低 NT$13,199，當日收價 NT$14,999。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "以原商品主標、品名與 40,000 Pa、32 路滾筒及 100°C 熱水洗規格確認水箱版。通路簡稱另列 T80 OMNI，未採該款價格。未扣個人券、點數或信用卡回饋。未回溯確認低價當日庫存。"
    }
  },
  {
    "id": "robot-ecovacs-x12s-pro",
    "category": "robot",
    "rank": 51,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Ecovacs",
    "model": "X12S PRO",
    "name": "ECOVACS DEEBOT X12S PRO 噴溶熱水滾筒掃拖機器人（水箱版）",
    "price": {
      "currency": "TWD",
      "amount": 29999,
      "converted": 29999,
      "basis": "retailer_current",
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同X12S PRO公開價NT$29,999，未另扣個人券、點數與信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "水箱版需自行放置基站、補清水與倒污水，預留水箱抽取/散熱及前方回充通道；本頁未列到府安裝，不含客製上下水。"
    },
    "image": "https://storetw.ecovacs.com/cdn/shop/files/X12S_-01.jpg?v=1787713270&width=3840",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMBL0L-A900KDK7Y",
    "buyLabel": "PChome 24h｜台灣水箱版",
    "specs": [
      "類型：台灣完整掃拖機器人＋水箱版多功能基站，非配件或上下水套件",
      "27,000Pa真空度、27L/s風量與53AW吸力；150W風機，指標分開理解",
      "FocusJet清潔液噴溶＋OZMO ROLLER 3.0 32孔增壓滾筒；官方標75°C為基站補水口／機器人進水口最高溫度",
      "PowerBoost氮化鎵瞬時快充；官方3分鐘補13%為指定測試條件，非所有使用環境保證",
      "AIVI 3D 4.0、TruEdge 3.0貼邊、滾筒抬升15mm與遮罩、最高50mm越障均依障礙條件",
      "基站100°C洗滾筒、63°C塵盒／滾筒同步烘乾、75°C污水箱加熱除臭及高壓清潔槽沖洗",
      "尺寸：基站寬33.8 x 含底板深45.9 x 高50cm，塔身深28cm；機身圖示單一平面尺寸35.3cm、高9.8cm，另一平面軸未明示，不推定為直徑或另一軸相同",
      "重量：本輪台灣原頁未列可核實主機／基站淨重；PChome的5.1kg以上為篩選級距",
      "電力：已讀台灣官方／通路未列基站額定輸入電壓／頻率，購前核對台灣銘牌，不借用海外近名機種"
    ],
    "description": "家裡常開伙，水箱版可先噴灑清潔液軟化油漬，再讓滾筒加壓刷洗。基站能同時烘乾塵盒和滾筒，也會加熱污水箱來減少異味。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMBL0L-A900KDK7Y"],
    "pros": [
      "台灣官方明列相對X12的跨代升級，53AW與27L/s提供Pa以外的比較指標",
      "噴溶、熱水滾筒與風水路自淨，涵蓋油膜、乾固污與回洗維護需求",
      "PChome同型水箱完整組29999元、1年保固及台灣官方售後可核"
    ],
    "cons": [
      "29999元仍屬高價，補水倒水與滾筒/濾網/耗材維護不能省略",
      "官方75°C熱拖溫度是進水口最高值，不代表所有地板表面一直75°C",
      "本輪台灣原頁未列基站額定電壓/頻率、精確淨重及機身另一平面軸，購前需確認銘牌與完整安裝空間",
      "原始討論多數是購前期待或未到貨，不能當長期穩定性證據"
    ],
    "bestFor": "重視廚房油膜/頑垢預噴處理、有足夠水箱基座空間且能接受旗艦預算與耗材維護的家庭。",
    "recommendation": "新版旗艦參考：比舊X12加強風量吸力、熱洗與基站自淨，保留原款供價差比較。需先確認台灣水箱版基站銘牌與完整機身軸序，海外OmniCyclone及上下水版均另有邊界。",
    "releaseDate": "找不到",
    "score": 90,
    "voltage": "機身內建可充電軟包電池；台灣本型商品資料明列PowerBoost氮化鎵快充及軟包動力電池。台灣公司貨水箱版；已讀台灣官方及PChome文字與規格圖未列基站額定輸入電壓/頻率，須向台灣官方核對銘牌，未套用海外或上下水近名版本。",
    "warranty": "此exact-model PChome水箱版頁明列保固1年；ECOVACS台灣官方售後頁明示保固期台灣本島免費到府收送、7天新品不良換新，非聯強貨及不當使用等依條款排除。",
    "tags": [
      "台灣公司貨",
      "水箱版",
      "滾筒活洗",
      "新世代",
      "53AW"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-23",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "\"X12S PRO\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22X12S%20PRO%22%20site%3Amobile01.com",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "\"X12S PRO\" site:ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22X12S%20PRO%22%20site%3Aptt.cc",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "\"X12S PRO\" site:dcard.tw",
          "queryUrl": "https://www.google.com/search?q=%22X12S%20PRO%22%20site%3Adcard.tw",
          "targetHost": "dcard.tw"
        }
      ]
    },
    "historicalLow": {
      "status": "found",
      "amount": 29999,
      "currency": "TWD",
      "converted": 29999,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL0L-A900KDK7Y",
      "sourceTitle": "Lowcast 比價趨勢：PChome ECOVACS 科沃斯 DEEBOT X12S PRO 噴溶增壓熱水滾筒洗地機器人(噴清潔液/氮化鎵超充/熱水拖地)",
      "evidenceSnippet": "Lowcast 同刊登 DMBL0L-A900KDK7Y 逐日價格於 2026-11-14 收在 NT$29,999。同日 PChome 同 SKU 原商品公開價格相同，API Qty 4。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-15",
      "note": "依同型號台灣新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL0L-A900KDK7Y",
      "value": 5,
      "count": 12,
      "checkedAt": "2026-12-26"
    }
  },
{
  "id": "robot-tplink-tapo-rv50-pro-omni",
  "category": "robot",
  "brand": "TP-Link",
  "model": "Tapo RV50 Pro Omni",
  "name": "15000Pa 自動拆卸拖布全能掃拖機器人｜台灣公司貨",
  "rank": 52,
  "budget": "mid",
  "channel": "tw",
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 11999,
    "converted": 11999,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對同版本單件或套裝售價與供貨條件",
    "note": "光華商店原廠公司貨含自動洗烘基座，單套 NT$11,999，查核時頁面顯示庫存 2 套。離島配送及運費請先向店家確認。"
  },
  "installation": {
    "status": "not_stated",
    "note": "本賣場未明列含到府設定，請先向品牌確認可預約的服務、範圍與費用。"
  },
  "image": "https://us.store.tapo.com/cdn/shop/files/tapo-rv50-pro-omni-main-image-side.jpg?v=1782945017",
  "buyUrl": "https://www.gh3c.com.tw/index.php?app=goods&id=49673",
  "buyLabel": "光華商店",
  "specs": [
    "清潔：15000Pa；dToF導航、前/側雙雷射避障、2cm越障",
    "拖地：DeepEdge伸縮拖臂、自動拆卸拖布；官方列12mm抬升",
    "全能基座：60°C熱水洗、50°C暖風烘、清潔劑投放/除臭；5L清水、4L汙水、3L集塵袋",
    "集塵/水箱：機身280ml集塵盒、95ml水箱；防纏繞切割滾刷回座後作動",
    "連線：2.4GHz Wi-Fi／Bluetooth配對；Matter、Alexa、Google Assistant",
    "尺寸：機身直徑35 x 高10.03 cm；基座長35 x 寬47.5 x 高48 cm（依官方原軸序）",
    "電力：台灣官方旗艦店額定110V；對照TW官網100–120VAC、50/60Hz低壓支系；充電DC20V1.5A",
    "功率：機身75W、基座600W、低壓支系熱洗1200W；避免與其他高功率器具共用延長線",
    "耗材：專用拖布、袋、濾網、清潔劑與除臭模組需定期更換；實際庫存另確認"
  ],
  "description": "臥室鋪地毯、客廳鋪磁磚，可以讓機器人在基座卸下拖布再去吸地毯。回到硬地清潔時，伸縮拖臂能往外探，擦到牆邊和桌腳周圍。",
  "descriptionSources": [
    "https://www.tp-link.com/tw/smart-home/robot-vacuum/tapo-rv50-pro-omni/"
  ],
  "pros": [
    "台灣版 110V，品牌提供一年保固",
    "支援拖布拆卸、熱洗熱烘及伸縮拖臂",
    "基座可自動洗烘，減少手洗次數"
  ],
  "cons": [
    "已見海外舊韌體拖布誤報、實體掉布及感測個案；各問題分開未達本站六人跨兩站門檻",
    "官方說舊誤報已修，TW US1.2.7/1.2.8仍有拖布修正；啟用前核對所在地版本與更新",
    "專用洗劑/除臭耗材需另購；15000Pa不直接等於各地毯實際清潔效果"
  ],
  "bestFor": "需要分開清潔地毯和硬地板，且能為洗烘基座預留空間的家庭",
  "recommendation": "先確認地毯邊緣、門檻與基座位置，再比較拖布、塵袋和清潔劑的長期費用。首次使用前檢查韌體，並在退換貨期內試跑全屋。",
  "releaseDate": "2026-08-24",
  "historicalLow": {
    "status": "found",
    "amount": 8414,
    "currency": "TWD",
    "converted": 8414,
    "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1285377227&cgp=12999",
    "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 TP-Link Tapo RV50 Pro Omni 掃拖機器人",
    "evidenceSnippet": "momo 購物網 TP-Link Tapo RV50 Pro Omni 掃拖機器人（品號 15505763）。LBJ 價格歷史顯示，2026-11-13 的最低價為 NT$8,414。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-23",
    "note": "同一 momo 品號，Lowcast 最低價摘要亦為 NT$8,414。排除個人 VIP 優惠、其他型號及耗材。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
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
        "query": "\"Tapo RV50 Pro Omni\" site:mobile01.com 問題",
        "queryUrl": "https://www.google.com/search?q=%22Tapo%20RV50%20Pro%20Omni%22%20site%3Amobile01.com%20%E5%95%8F%E9%A1%8C"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"Tapo RV50 Pro Omni\" site:reddit.com problem",
        "queryUrl": "https://www.google.com/search?q=%22Tapo%20RV50%20Pro%20Omni%22%20site%3Areddit.com%20problem"
      }
    ]
  },
  "score": 84,
  "voltage": "110V台灣官方旗艦店；以相同NCC證號對照momo，頻率50/60Hz取TW官網100–120VAC支系（跨來源核對，未套高壓版）",
  "warranty": "台灣原廠1年；官方通則電源供應器3個月、耗材不保固，細節依保固條款",
  "tags": [
    "台灣公司貨",
    "熱水洗拖",
    "自動拆卸拖布"
  ]
},
{
  "id": "robot-ecovacs-deebot-mini-2",
  "category": "robot",
  "brand": "Ecovacs",
  "model": "DEEBOT mini 2",
  "name": "ECOVACS DEEBOT mini 2 迷你掃拖機器人（白色／水箱版）",
  "rank": 53,
  "budget": "value",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 9999,
    "converted": 9999,
    "basis": "retailer_current",
    "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
    "note": "2026-12-13 ECOVACS 台灣官方商城單機公開促銷價，未扣新會員優惠或點數。"
  },
  "installation": {
    "status": "not_stated",
    "note": "水箱版須自行選位置、補清水及倒污水。預留基站上方開蓋及前方回充空間；商城未標含到府安裝。"
  },
  "image": "https://storetw.ecovacs.com/cdn/shop/files/mini-2__-01.jpg?v=1778671102&width=640",
  "buyUrl": "https://storetw.ecovacs.com/zh-tw/products/deebot-mini-2?variant=48602180157655",
  "buyLabel": "ECOVACS 台灣官方商城",
  "specs": [
    "型式：台灣白色 DEEBOT mini 2 主機 DJX28＋水箱版全能基站 CH2536",
    "原廠標示最高 10,000Pa，搭配 ZeroTangle 4.0 與 OZMO TURBO 2.0 雙旋拖布",
    "TrueMapping 2.0 導航、TrueDetect 3D 避障、6 mm 拖布抬升與 ECOVACS HOME App",
    "全能基站支援自動集塵、拖布清洗、最高 63°C 熱風烘乾及 18 色氣氛燈",
    "機身直徑 28.6 cm、高 9.5 cm；基站占地約 0.13 m²（台灣原廠估值）",
    "基站輸入 110V／50–60Hz，主機額定輸入 20V／1A"
  ],
  "description": "小套房擺了不少桌椅，直徑約 28.6 公分的白色機身較容易穿過椅腳間隙。水箱式基站只占約 0.13 平方公尺，還能集塵、洗布及烘乾。",
  "descriptionSources": ["https://www.ecovacs.com/tw/deebot-robotic-vacuum-cleaner/deebot-mini-2-white"],
  "pros": [
    "28.6 cm 直徑適合通過較窄的桌椅間距",
    "基站同時提供集塵及洗烘拖布",
    "台灣原廠手冊核實 110V 基站和主機型號"
  ],
  "cons": [
    "水箱仍需手動補水、倒污水並清潔",
    "6 mm 拖布抬升對較厚地毯空間有限",
    "購前需量家具底部及門檻高度"
  ],
  "bestFor": "想用萬元左右比較具自動集塵、洗烘拖布的窄機身掃拖機器人的小宅或家具密集家庭。",
  "recommendation": "優先量桌椅腳間距與擺放基站的空間。若家中厚地毯多或門檻較高，應對照其他機型的拖布抬升與越障條件。",
  "score": 83,
  "voltage": "台灣 CH2536 基站 110V／50–60Hz，DJX28 主機 20V／1A（台灣手冊產品參數）",
  "warranty": "PChome 台灣同型規格保固 1 年，ECOVACS 台灣原廠條款提供保固期台灣本島免費收送，活動延長保固依購買資格。",
  "tags": [
    "台灣公司貨",
    "小宅",
    "水箱基站",
    "雙旋拖布",
    "自動集塵"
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
    "checkedAt": "2026-11-16",
    "note": "Lowcast 的 PChome 同刊登 DMBL0L-A900K0EOR 曲線顯示 11/12 NT$7,910；Siftily 同刊登快照標示已售完，當時無法驗證可購及單件公開優惠條件。品牌商城與 PChome 的已核對現價 NT$9,999 不代作史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-11-16",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"DEEBOT mini 2\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22DEEBOT%20mini%202%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"DEEBOT mini 2\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22DEEBOT%20mini%202%22"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"DEEBOT mini 2\"",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22DEEBOT%20mini%202%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"DEEBOT mini 2\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22DEEBOT%20mini%202%22"
      }
    ]
  }
},
{
  "id": "robot-xiaomi-s60-pv81",
  "category": "robot",
  "brand": "Xiaomi",
  "model": "PV81",
  "name": "Xiaomi 掃拖機器人 S60 聲波震動拖（台灣版）",
  "rank": 54,
  "budget": "value",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 4999,
    "converted": 4999,
    "basis": "retailer_current",
    "confidence": "2026-12-28 核對原刊登供貨條件，金額保留為先前參考價",
    "note": "原刊登的現貨與價格尚未完整確認，保留先前參考價，請先確認版本、供貨與交期。",
    "retained": true
  },
  "installation": {
    "status": "not_stated",
    "note": "配備小型充電座，使用者需自行找位置放置及接電，商品頁未標到府安裝。"
  },
  "image": "https://i02.appmifile.com/157_operatorx_operatorx_xm/13/08/2026/b2a7735d1a8fd8d7abed222d3ac80747.png?width=200&height=200",
  "buyUrl": "https://buy.mi.com/tw/item/3223735413",
  "buyLabel": "小米台灣官方商城",
  "specs": [
    "台灣 PV81 主機搭配 PV81CDZ 充電座，NCC CCAB26LP095AT9",
    "原廠最高 28,000 Pa 吸力與每分鐘最高 15,000 次聲波震動拖",
    "LDS 雷射導航，米家 App 支援分區清潔，主刷與邊刷抗糾結",
    "270 mL 水箱、520 mL 集塵盒，標稱電池 5,200 mAh",
    "主機標示 340 × 342 × 98 mm，充電座 130 × 121 × 95 mm（依原廠順序），淨重含配件約 4 kg",
    "台規供電器 AC 100–240V／50–60Hz，使用 2.4GHz Wi-Fi"
  ],
  "description": "孩子吃完點心，打開米家就能指定餐桌附近清掃，吸走餅乾屑再用聲波震動拖布擦去黏腳的糖漬。台灣版隨機搭配小型充電座。",
  "descriptionSources": ["https://www.mi.com/tw/product/xiaomi-robot-vacuum-s60/specs/"],
  "pros": [
    "單一小型充電座容易安排空間",
    "支援預約、分區及選擇三段給水",
    "台版充電器支援 100–240V／50–60Hz"
  ],
  "cons": [
    "需手動清空集塵盒、洗布及補水",
    "原廠 285 分鐘數據採不裝水箱的靜音吸塵測試",
    "門檻 2 cm 測值有條件，應先核對家中高度"
  ],
  "bestFor": "預算約五千元，想自動定時吸塵並比較聲波拖地，能接受手動清潔耗材的家庭。",
  "recommendation": "量家中門檻與家具底部，預留基座前方回充路徑。需要自動集塵或熱水洗拖布，可以比較同品牌 6 系列。",
  "score": 82,
  "voltage": "台規電源供應器 AC 100–240V／50–60Hz，充電座 DC 20V／1A。",
  "warranty": "依小米台灣掃地機器人保固政策，主機和充電器 1 年，耗材不列保固。",
  "tags": [
    "台灣公司貨",
    "入門掃拖",
    "聲波震動拖",
    "LDS",
    "小型充電座"
  ],
  "releaseDate": "2026-11-06",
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
    "checkedAt": "2026-11-17",
    "note": "台灣官店與兩站比價只支持當前掛售，媒體另有 11/6 發售報價但未取得獨立的同一新品 SKU 帶日期可購價格歷史。排除新戶折扣、S60+ 和耗材。"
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
        "query": "site:ptt.cc \"Xiaomi 掃拖機器人 S60\" \"PV81\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Xiaomi%20%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA%20S60%22%20%22PV81%22"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Xiaomi 掃拖機器人 S60\" \"PV81\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Xiaomi%20%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA%20S60%22%20%22PV81%22"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Xiaomi 掃拖機器人 S60\" \"PV81\"",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22Xiaomi%20%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA%20S60%22%20%22PV81%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Xiaomi Robot Vacuum S60\" \"PV81\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Xiaomi%20Robot%20Vacuum%20S60%22%20%22PV81%22"
      }
    ]
  }
},
{
  "id": "robot-xiaomi-h50-ov43gl",
  "category": "robot",
  "brand": "Xiaomi",
  "model": "H50",
  "name": "H50（OV43GL）全能基站掃拖機器人",
  "rank": 55,
  "budget": "value",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 8999,
    "converted": 8999,
    "basis": "retailer_current",
    "confidence": "2026-12-07 核對原商品主區公開價與供貨條件",
    "note": "2026-12-07 Yahoo購物中心同H50公開價NT$8,999，未另扣個人券、點數與信用卡回饋。"
  },
  "installation": {
    "status": "not_stated",
    "note": "完整主機與全功能基座；售價未明示到府設定。水箱須自行補排水，依原廠手冊保留基座及散熱空間。"
  },
  "image": "https://cs-a.ecimg.tw/items/DMBL53A900K23Z1/000001_1779968934.jpg",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E5%B0%8F%E7%B1%B3-Xiaomi-%E6%8E%83%E6%8B%96%E6%A9%9F%E5%99%A8%E4%BA%BA-H50-12123103.html",
  "buyLabel": "Yahoo自營｜H50標準版 OV43GL 新品",
  "specs": [
    "清潔：10000Pa標示吸力、180rpm雙旋轉拖地；主刷Y形梳齒及抗纏繞邊刷",
    "基站：自動集塵、洗拖布、清潔後乾燥與可拆式濾網；4L淨水箱，75天免倒塵屬原廠實驗條件",
    "導航：LDS雷射建圖、多層地圖與米家APP；僅2.4GHz Wi-Fi",
    "地毯／越障：APP設定地毯區域後拖布可抬升10mm；標示最高20mm越障，長毛毯與流蘇須設定避開",
    "尺寸：主機355 × 353.5 × 93 mm；基座328 × 415.5 × 507.5 mm（官方未標示軸序，不推定寬深高）",
    "重量：主機淨重3.7kg；基座淨重未標示",
    "供電：主機OV43GL額定14.4V DC／55W；充電20V DC；台灣基座100–120V AC／50–60Hz，集塵440W",
    "電池：4800mAh額定／5200mAh標稱；續航以實際模式與地面為準",
    "維護：自行清洗污水箱、濾網與基座；集塵袋、拖布與刷具為耗材，勿自行加入未核准清潔液"
  ],
  "description": "家有短毛地毯，可以先在米家設定地毯區，讓雙旋轉拖布經過時自動抬高。長毛或帶流蘇的地毯則建議劃為禁區，避免纏住刷頭。",
  "descriptionSources": ["https://www.mi.com/tw/product/xiaomi-robot-vacuum-h50/specs/"],
  "pros": [
    "較低預算也能取得自動集塵與洗布基站",
    "官方明示台灣電力、3.7kg機身與93mm機高",
    "LDS建圖、地毯抬升及米家APP方便日常排程"
  ],
  "cons": [
    "H50台灣官頁未列Pro的雙外擴與129°結構光；線材、小物應先整理",
    "有二位跨站回座異常及一位異音的個別原文，尚未達集中問題門檻",
    "4L水箱仍需手動補排水；上市日尚未確認"
  ],
  "bestFor": "預算萬元內、接受手動水箱維護，想從單機掃拖升級全功能基站的台灣家庭。",
  "recommendation": "入門全功能基站參考：依家中門檻、地毯與基座空間評估，與H50 Pro價差及貼邊功能一起比較。兩位回座與一位異音屬個別回報，購前核對當期保固及退換貨條件。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 7599,
    "currency": "TWD",
    "converted": 7599,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL53-A900K23Z1",
    "sourceTitle": "Lowcast 比價趨勢｜PChome Xiaomi 掃拖機器人 H50 OV43GL",
    "evidenceSnippet": "PChome DMBL53-A900K23Z1 的 Xiaomi 掃拖機器人 H50 OV43GL，Lowcast 共記錄 94 天，2026-11-02 的公開價為期間最低 NT$7,599。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-26",
    "note": "依小米台灣規格核對標準版型號，限 10,000 Pa 搭配全能基站。不採 H50 Pro、訂金或預售尾款。僅採追蹤期間公開價，未扣個人券、點數及刷卡回饋。未回溯確認低價當日庫存。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-07",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"Xiaomi\" \"H50\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%22Xiaomi%22%20%22H50%22%20site%3Areddit.com"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"Xiaomi\" \"H50\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22Xiaomi%22%20%22H50%22%20site%3Amobile01.com"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"Xiaomi\" \"H50\" site:ptt.cc",
        "queryUrl": "https://www.google.com/search?q=%22Xiaomi%22%20%22H50%22%20site%3Aptt.cc"
      }
    ]
  },
  "score": 83,
  "voltage": "台灣官方基座100–120V AC／50–60Hz；主機14.4V DC，非海外220–240V基座",
  "warranty": "所選Yahoo自營賣場12123103本商品規格/保固欄明示1年原廠保固。小米台灣掃地機器人售後政策列主機與充電器1年、耗材無保固；保留發票/機號並由Yahoo客服或小米台灣售後確認受理窗口。",
  "tags": [
    "全能基站",
    "自動集塵",
    "LDS導航",
    "萬元內",
    "台灣通路"
  ]
},
{
  "id": "robot-mova-e50-pro-ultra-r6710t",
  "category": "robot",
  "rank": 56,
  "budget": "mid",
  "channel": "tw",
  "brand": "MOVA",
  "model": "E50 Pro Ultra",
  "name": "MOVA E50 Pro Ultra 雙機械臂掃拖機器人（R6710T台灣版）",
  "price": {
    "currency": "TWD",
    "amount": 9999,
    "converted": 9999,
    "basis": "retailer_current",
    "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
    "note": "MOVA 台灣商城 E50 Pro Ultra 白色整組 NT$9,999，未扣會員、刷卡或點數優惠。"
  },
  "installation": {
    "status": "not_stated",
    "note": "水箱版完整主機及基座，不含上下水改裝或到府安裝；靠近插座並預留回充、開水箱及通風空間。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMBL5WA900KC594/000001_1786678071.jpg",
  "buyUrl": "https://tw.mova.tech/products/mova-e50-pro-ultra",
  "buyLabel": "MOVA 台灣官方商城",
  "specs": [
    "台灣型號：R6710T白色，E50 Pro Ultra；不同於E50 Ultra、P50與V50",
    "清潔：最高30,000Pa；雙旋轉拖布最高260rpm、12N下壓；伸縮邊刷/拖布與防纏繞",
    "基站：自動集塵、最高100°C熱水洗拖布、63°C熱風烘乾；需定期倒污水與清潔底盤",
    "導航／避障：LDS＋單線雷射；超音波地毯偵測，拖布抬升10.5mm；線材、低矮小物先收拾",
    "容量：集塵盒300ml、淨水箱5L／污水箱4.5L、集塵袋3.2L；5200mAh電池",
    "尺寸：來源明示主機350×350×97mm、基座340×480×496.5mm，未另標軸序；不推定寬深高",
    "重量：來源列整組淨重12.47kg；未分主機/基座，非17.08kg包裝毛重",
    "供電：基座110V~50–60Hz，輸出20V⎓2A；主機14.4V電池",
    "維護／耗材：定期清主刷/邊刷/感測器、清污水箱/濾芯，集塵袋及清潔液另購；2.4GHz Wi-Fi與MOVA App"
  ],
  "description": "餐廳角落既有飯粒又有湯漬，伸縮邊刷能先掃出碎屑，外擴雙旋轉拖布再貼邊擦洗。這款白色台灣版回座可熱水洗布，污水仍需定期倒掉。",
  "descriptionSources": ["https://tw.mova.tech/products/mova-e50-pro-ultra"],
  "pros": [
    "台灣110V/50–60Hz完整機組，公開價與現貨購買動作可交叉核對",
    "熱水洗拖布、熱風烘乾與伸縮貼邊具備，價格低於多數旗艦滾筒款",
    "台灣刊登兩年保固並有具名售後聯絡窗口"
  ],
  "cons": [
    "單線雷射避障仍須整理線材與低矮小物，10.5mm抬升不代表適合所有地毯",
    "清潔污水箱、濾芯與基站仍需人工，100天免倒塵是原廠測試上限",
    "已見海外零星踢腳板與續航/清潔抱怨（台灣電力版本未確認），未達同款跨站六人同問題門檻"
  ],
  "bestFor": "預算約一萬出頭、想要熱水洗拖布與全能基站，能規律清污水箱並整理地面的人。",
  "recommendation": "中階雙旋拖布補充：和S70/Z70的滾筒清潔型態分開比較；先確認基座水箱開啟空間、地毯與線材環境，保留退換貨期測試。非台灣Top Pick。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 9499,
    "currency": "TWD",
    "converted": 9499,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL5W-A900KC594",
    "sourceTitle": "Lowcast 比價趨勢｜PChome MOVA E50 Pro Ultra 白色 R6710T",
    "evidenceSnippet": "PChome DMBL5W-A900KC594 的MOVA E50 Pro Ultra 白色 R6710T，Lowcast 共記錄 89 天，2026-11-02 的價格為期間最低 NT$9,499。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-24",
    "note": "原頁規格為 R6710T 白色，含基座，排除配件報價。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-07",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"MOVA E50 Pro Ultra\" site:mobile01.com (故障 OR 災情 OR 問題)",
        "queryUrl": "https://www.google.com/search?q=%22MOVA%20E50%20Pro%20Ultra%22%20site%3Amobile01.com%20%28%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%29"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "\"MOVA E50 Pro Ultra\" site:reddit.com",
        "queryUrl": "https://www.google.com/search?q=%22MOVA%20E50%20Pro%20Ultra%22%20site%3Areddit.com"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "\"MOVA E50 Pro Ultra\" site:ptt.cc (故障 OR 災情 OR 問題)",
        "queryUrl": "https://www.google.com/search?q=%22MOVA%20E50%20Pro%20Ultra%22%20site%3Aptt.cc%20%28%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%29"
      }
    ],
    "additionalCheckedSources": [
      {
        "platform": "Şikayetvar",
        "targetHost": "sikayetvar.com",
        "query": "\"Mova E50 Pro Ultra\" site:sikayetvar.com (şarj OR sorun OR arıza)",
        "queryUrl": "https://www.google.com/search?q=%22Mova%20E50%20Pro%20Ultra%22%20site%3Asikayetvar.com%20%28%C5%9Farj%20OR%20sorun%20OR%20ar%C4%B1za%29"
      }
    ]
  },
  "score": 85,
  "voltage": "台灣基座110V~50–60Hz；主機14.4V電池，非海外220–240V版本",
  "warranty": "台灣通路公告兩年保固。官網購買請向 MOVA 台灣確認登錄與受理窗口，留存發票及機身條碼。",
  "tags": [
    "掃拖機器人",
    "雙旋轉拖布",
    "熱水洗拖布",
    "全能基站",
    "台灣公司貨"
  ]
},
{
  "id": "robot-ecovacs-deebot-t90s-pro",
  "brand": "Ecovacs",
  "category": "robot",
  "model": "DEEBOT T90S PRO",
  "name": "ECOVACS DEEBOT T90S PRO 增壓熱水滾筒掃拖機器人",
  "rank": 57,
  "budget": "premium",
  "releaseDate": "找不到",
  "score": 90,
  "installation": {
    "status": "not_stated",
    "note": "商城未列到府安裝，需備插座、預留基站前方回充與上方取放水箱的空間。售價未列自動上下水配件或施工。"
  },
  "specs": [
    "型式：台灣 DEEBOT T90S PRO 掃拖主機與自清潔基站",
    "原廠標示 40,000 Pa 吸力、16 L/s 風量，支援氮化鎵快充",
    "32 路增壓熱水滾筒拖地，基站支援 100°C 蒸洗滾筒",
    "基站可用 63°C 同步烘乾滾筒與塵盒",
    "主機高 9.5 cm，原廠回站圖標示基座寬 33.8 cm、深 45.9 cm、整組高 50 cm，須另留活動空間",
    "台灣通路整組標示 110V，未另列基站型號與頻率。未核實台灣版主機額定輸入。"
  ],
  "description": "玄關灰塵多，廚房又常有油印，增壓熱水滾筒能邊洗邊拖。打掃結束回站後，可用熱水蒸洗滾筒，再以約 63°C 熱風同步烘乾滾筒和塵盒。",
  "descriptionSources": ["https://storetw.ecovacs.com/zh-tw/products/t90s-pro"],
  "pros": [
    "32 路供水配合滾筒拖地",
    "回站可同步烘乾滾筒與塵盒",
    "台灣官方商城有售，主機享一年原廠保固"
  ],
  "cons": [
    "仍須補水、倒污水與清理基站",
    "櫃體需另留取水箱與回充空間",
    "台灣通路未列基站額定頻率"
  ],
  "bestFor": "以硬地板為主、常需清理餐桌周邊髒污，又想減少手洗拖布次數的家庭。",
  "recommendation": "先量家具底部淨高及回充路線，再評估是否需要滾筒蒸洗與快充。若希望自動補排水，請另確認對應版本及施工費。",
  "voltage": "台灣通路整組標示 110V，未另列基站型號與頻率。未核實台灣版主機額定輸入。",
  "warranty": "台灣通路列主機原廠保固 1 年。原廠保固期內提供台灣本島免費到府收送，耗材與非聯強貨除外，基站保固範圍請購前確認。",
  "tags": [
    "台灣公司貨",
    "熱水滾筒",
    "基站蒸洗",
    "同步烘乾",
    "氮化鎵快充"
  ],
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 20999,
    "converted": 20999,
    "basis": "retailer_current",
    "confidence": "2026-12-21 核對 ECOVACS 台灣商城商品主區及可購狀態",
    "note": "2026-12-21 ECOVACS 台灣商城公開促銷價，未扣新會員折價。"
  },
  "image": "https://storetw.ecovacs.com/cdn/shop/files/T90S_-01.jpg?v=1789527886&width=1200",
  "buyUrl": "https://storetw.ecovacs.com/zh-tw/products/t90s-pro",
  "buyLabel": "ECOVACS 台灣官方商城",
  "historicalLow": {
    "status": "found",
    "amount": 18478,
    "currency": "TWD",
    "converted": 18478,
    "sourceUrl": "https://price.shhwa.cc/product/momo/15653504",
    "sourceTitle": "Lowcast｜momo 15653504 ECOVACS DEEBOT T90S PRO 滾筒掃拖機器人",
    "evidenceSnippet": "momo 新品 15653504 為 4 萬 Pa 的 T90S PRO。近 90 天有 85 天紀錄，最低 18,478 元，最高 19,999 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-21",
    "note": "採同款台灣新品公開售價紀錄。PChome 同款近 90 天最低 18,479 元，未計會員折扣、信用卡回饋或福利品。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-21",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"DEEBOT T90S PRO\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22DEEBOT%20T90S%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"DEEBOT T90S PRO\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22DEEBOT%20T90S%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"DEEBOT T90S PRO\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22DEEBOT%20T90S%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"DEEBOT T90S PRO\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22DEEBOT%20T90S%20PRO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"DEEBOT T90S PRO\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22DEEBOT%20T90S%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"DEEBOT T90S PRO\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22DEEBOT%20T90S%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"DEEBOT T90S PRO\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22DEEBOT%20T90S%20PRO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"DEEBOT T90S PRO\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22DEEBOT%20T90S%20PRO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      }
    ]
  }
},
{
  "id": "robot-dreame-x60-ultra-extreme",
  "brand": "Dreame",
  "category": "robot",
  "model": "X60 Ultra Extreme",
  "name": "雙關節外擴掃拖機器人（光澤黑水箱版）",
  "rank": 58,
  "score": 92,
  "budget": "premium",
  "specs": [
    "主機 RLX89DE，原廠標示最高吸力 42,000 Pa，雙滾刷、雙關節外擴拖布及外擴邊刷",
    "雙鏡頭避障、藍光髒污偵測、升降式雷射導航，支援 2.4 GHz Wi-Fi",
    "主機直徑 35 cm，雷達降下高 8.9 cm、升起高 11.1 cm，重量未標示",
    "基座 RCXE0907 寬 39 × 深 45.3 × 高 49.9 cm，清水箱 4.2 L、污水箱 3 L、集塵袋 3.2 L，重量未標示",
    "6,400 mAh 電池，充電約 3 小時，回座可集塵、熱水洗布和烘乾"
  ],
  "description": "沙發前緣和櫃子底下常有一條灰線，雙關節拖布能向外伸入，邊刷也能伸出去掃。這款光澤黑水箱版可回座集塵、洗布和烘乾。",
  "descriptionSources": ["https://www.dreametech.com.tw/products/x60-ultra-extreme"],
  "pros": [
    "邊刷與拖布可分別伸出，方便清理牆邊及櫃底",
    "基座能自動清空集塵盒、補水及清洗拖布"
  ],
  "cons": [
    "基座從上方取水箱，裝進櫃內需額外留高",
    "官方文案分別列出 16 和 18 公分的外擴距離，不能據此保證能清到特定櫃底深度"
  ],
  "bestFor": "家具底部低、沿牆有凹槽，且家中有多段門檻的家庭。",
  "recommendation": "先量家具底部淨高及門檻的高度與間距。原廠的 5＋5 公分指分段越障，單道 10 公分門檻不能照此估算。",
  "tags": [
    "雙關節拖布",
    "升降雷達",
    "分段越障",
    "水箱版"
  ],
  "voltage": "台灣基座 110V／50–60Hz，集塵 650W、熱水清洗 640W，主機 14.4V／75W。",
  "warranty": "台灣說明書列發票日起 12 個月保固。Dreame Care 適用資格依活動及購買紀錄，電池為一年，耗材與配件另計。",
  "installation": {
    "status": "not_stated",
    "note": "水箱版需在基座兩側各留超過 5 cm、前方超過 1 m，上方至少 30 cm。自動上下水裝置另購，施工條件和費用另詢。"
  },
  "releaseDate": "找不到",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 29911,
    "converted": 29911,
    "basis": "retailer_current",
    "confidence": "2026-12-25 核對台灣官方商品頁、公開售價與可購狀態",
    "note": "台灣官網光澤黑單機含水箱式基座，另購踢腳板配件、上下水裝置與施工費不計入。加購區的手持吸塵器另有交期。"
  },
  "image": "https://shoplineimg.com/61dbf2e6069266001658ea21/6a717e39379933ec0b0082ff/800x.webp?source_format=jpg",
  "buyUrl": "https://www.dreametech.com.tw/products/x60-ultra-extreme",
  "buyLabel": "追覓台灣官方商城",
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
    "checkedAt": "2026-12-25",
    "note": "PChome 同款價格紀錄出現較低金額，但無法對應日期與顏色，原頁也標示預購。另有 momo 檔期價，暫無可確認的同版最低價。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-25",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com Dreame \"X60 Ultra Extreme\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20Dreame%20%22X60%20Ultra%20Extreme%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Dreame \"X60 Ultra Extreme\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20Dreame%20%22X60%20Ultra%20Extreme%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Dreame \"X60 Ultra Extreme\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20Dreame%20%22X60%20Ultra%20Extreme%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com Dreame \"X60 Ultra Extreme\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20Dreame%20%22X60%20Ultra%20Extreme%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"X60 Ultra Extreme\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22X60%20Ultra%20Extreme%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"X60 Ultra Extreme\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22X60%20Ultra%20Extreme%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"X60 Ultra Extreme\" Dreame problem",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22X60%20Ultra%20Extreme%22%20Dreame%20problem"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"X60 Ultra Extreme\"",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22X60%20Ultra%20Extreme%22"
      }
    ]
  }
},
{
  "id": "robot-dreame-aqua-10-roller",
  "brand": "Dreame",
  "category": "robot",
  "model": "Aqua 10 Roller",
  "name": "滾筒式活水掃拖機器人（水箱版）",
  "rank": 59,
  "score": 87,
  "budget": "mid",
  "specs": [
    "主機 RLH21LE，原廠標示最高吸力 30,000 Pa，27 cm 滾筒邊拖邊刮除髒水",
    "主機 35 × 35 × 12 cm，清水箱 100 mL、污水箱 140 mL，重量未標示",
    "基座 RCHE0433 寬 42 × 深 44 × 高 50 cm，清水箱 4 L、污水箱 3.5 L、集塵袋 3.2 L，重量未標示",
    "動態雷射導航、雙線雷射感測、可外擴邊刷，基座可自動集塵及洗烘滾筒",
    "5,200 mAh 電池，充電約 3.5 小時"
  ],
  "description": "小孩吃飯滴落的湯汁容易被踩到別處，這款水箱版用 27 公分寬的滾筒擦地，同時刮走髒水，分開收進污水箱。回站後會自動洗烘滾筒。",
  "descriptionSources": [
    "https://www.dreametech.com.tw/products/aqua-10-roller"
  ],
  "pros": [
    "清水和污水分開儲存，拖地時同步清潔滾筒",
    "回座自動集塵與烘乾，可減少手洗拖布次數"
  ],
  "cons": [
    "主機高 12 cm，較低的床底可能進不去",
    "每次使用後仍要清理污水箱，另需定期維護滾筒和濾網"
  ],
  "bestFor": "家裡以磁磚等硬地板為主，想用活水滾筒清理常見污漬的家庭。",
  "recommendation": "先確認床底、基座開蓋與清理水箱的空間。原廠測得的 100°C 是基座清洗盤加熱器上方的最高溫，滾筒和地板實際接觸的溫度會有差異。購前請比較耗材費、清潔維護評價與延長保固條件。",
  "tags": [
    "活水滾筒",
    "清污分流",
    "自動洗烘",
    "水箱版"
  ],
  "voltage": "台灣基座 110V／50–60Hz，集塵 650W、熱水清洗 390W，主機 14.4V／75W。",
  "warranty": "追覓台灣官網此商品標示原廠保固一年，限時加贈一年，延長資格與期限依結帳及購買憑證。",
  "installation": {
    "status": "not_stated",
    "note": "水箱版放置在平整耐水地面，基座上方預留至少 30 cm 取放水箱。自動加注清潔液模組需另購，施工與安裝費用另詢。"
  },
  "releaseDate": "找不到",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 16911,
    "converted": 16911,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對追覓台灣官網同款商品及購買選項",
    "note": "追覓台灣官網 Aqua 10 Roller 單件 NT$16,911。水箱版，免運，未扣額外折價券或加購折扣。官網感謝祭標示 1 月 1 日截止，請確認結帳價格。"
  },
  "image": "https://shoplineimg.com/61dbf2e6069266001658ea21/6b2a098253910137b0088b09/800x.webp?source_format=jpg",
  "buyUrl": "https://www.dreametech.com.tw/products/aqua-10-roller",
  "buyLabel": "追覓台灣官網",
  "historicalLow": {
    "status": "found",
    "amount": 14999,
    "currency": "TWD",
    "converted": 14999,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL3E-A900KGAQJ",
    "sourceTitle": "Lowcast｜PChome 追覓 Aqua 10 Roller 水箱版（DMBL3E-A900KGAQJ）",
    "evidenceSnippet": "Lowcast 追蹤 85 天的最低價為 NT$14,999，2026-12-25 PChome 同品號主頁及商品資料均列此單價，庫存 20 台。主標與規格圖均為 Aqua 10 Roller，基座清、污水箱分別為 4 與 3.5 公升。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-30",
    "note": "僅採當日主標、主圖和水箱規格相符的一般版單機，未折抵贈點或信用卡回饋。賣場資料的別名另寫 Pro，購買前請確認出貨版本。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-12-25",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com Dreame \"Aqua 10 Roller\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20Dreame%20%22Aqua%2010%20Roller%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc Dreame \"Aqua 10 Roller\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20Dreame%20%22Aqua%2010%20Roller%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw Dreame \"Aqua 10 Roller\" (災情 OR 問題 OR 故障 OR 負評)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20Dreame%20%22Aqua%2010%20Roller%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com Dreame \"Aqua 10 Roller\" (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20Dreame%20%22Aqua%2010%20Roller%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"Dreame\" \"Aqua 10 Roller\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Dreame%22%20%22Aqua%2010%20Roller%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"Aqua 10 Roller\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Aqua%2010%20Roller%22"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"Aqua 10 Roller\"",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22Aqua%2010%20Roller%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"Dreame Aqua 10 Roller\" -pro (problem OR issue OR defect OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Dreame%20Aqua%2010%20Roller%22%20-pro%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "\"Aqua 10 Roller\" site:mobile01.com",
        "queryUrl": "https://www.google.com/search?q=%22Aqua%2010%20Roller%22%20site%3Amobile01.com"
      }
    ]
  }
},
{
  "id": "robot-electrolux-efr82224",
  "category": "robot",
  "brand": "Electrolux",
  "model": "EFR82224",
  "name": "伊萊克斯安心管家 800 SLIM 全能掃拖機器人（水箱版）",
  "rank": 60,
  "topPick": false,
  "budget": "mid",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 16900,
    "converted": 16900,
    "confidence": "2027-01-01 核對 PChome 主商品頁及同品號可購數量",
    "basis": "retailer_current",
    "note": "水箱版單台價格，含全能基座。由廠商宅配，無 24 小時到貨承諾。未扣刷卡、點數及登錄回饋。"
  },
  "image": "https://www.electrolux.com.tw/globalassets/appliances/vacuum-cleaner/efr82224/2605191yma.png?width=464",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMBL5X-A900KINMB",
  "buyLabel": "PChome 24h 購物（廠商出貨）",
  "retailerRating": {
    "sourceUrl": "https://24h.pchome.com.tw/prod/DMBL5X-A900KINMB",
    "value": 4.8,
    "count": 33,
    "checkedAt": "2027-01-01"
  },
  "installation": {
    "status": "not_stated",
    "note": "賣場僅列宅配，未承諾到府安裝。基座放在靠牆平地，兩側各留 0.5 公尺，正前方留 1.5 公尺。若需另設插座，施工費另詢。"
  },
  "specs": [
    "機身尺寸：寬 29.8 x 深 30.3 x 高 7.89 cm。手冊以家具底下淨高 8.2 cm 示範通行。",
    "基座尺寸：原廠規格列寬 30 x 深 34 x 高 49 cm，尺寸圖標高 49.3 cm，另留開蓋取水箱空間。",
    "導航：LiDAR 雷射導航、ToF 感測與 AI 相機避障。原廠在乾燥硬地測得最高可跨 3 cm 門檻。",
    "掃拖：四段吸力、三段水量，雙旋轉拖布每分鐘 180 轉，可向外延伸 31 mm，偵測到地毯時抬升 10.5 mm。",
    "基座：自動集塵及補水，清水箱 3.8 L、汙水箱 3.3 L。最高 70°C 洗拖布、55°C 熱風烘乾，可自動添加另購的清潔劑。",
    "連線：使用 2.4 GHz Wi-Fi，Electrolux App 可排程及儲存最多五組地圖。",
    "電池：14.4V 鋰電池，標稱容量 5200mAh，額定容量 4800mAh。",
    "隨附配件：全能基座、濾網兩片、拖布四片、集塵袋兩個與邊刷兩支。"
  ],
  "description": "沙發底容易積灰時，可先量淨高。手冊以 8.2 公分示範通行。雙旋轉拖布能伸出清牆邊，遇到易誤判的短毛地毯可在 App 設禁拖區。",
  "descriptionSources": [
    "https://www.electrolux.com.tw/appliances/robot-vacuums/efr82224/",
    "https://www.electrolux.com.tw/blog/robot-vacuum-recommendation-small-home/",
    "https://electrolux.bynder.com/asset/f761b761-4c96-4a08-9c54-370d1ea63534/Silenus_Online-IFU_APAC_ELUX_EN_A32436809_20260906-pdf.pdf",
    "https://www.electrolux.com.tw/globalassets/appliances/vacuum-cleaner/efr82224/2608281evd.pdf",
    "https://24h.pchome.com.tw/prod/DMBL5X-A900KINMB"
  ],
  "pros": [
    "機身高 7.89 公分，適合清掃床架與沙發下方。",
    "邊刷和拖布都能向外延伸，方便處理牆邊灰塵。",
    "基座能用熱水洗拖布並烘乾，減少手洗次數。"
  ],
  "cons": [
    "短毛硬毯可能被判成硬地板，首次清掃要觀察拖布是否抬升。",
    "仍要補清水、倒汙水，並定期更換集塵袋。",
    "配對需要 2.4 GHz Wi-Fi，初次使用要預留設定時間。"
  ],
  "bestFor": "家中有低矮家具、想同時清掃硬地板和小面積地毯，且有足夠回站空間的家庭。",
  "recommendation": "若沙發底和牆邊最難打掃，薄機身、伸縮拖布與自動洗烘值得一起比價。賣場有買家肯定清潔效果，也有人反映配對不順。購買前先確認家中網路，並把耗材和保固外的基座維修費算進長期預算。",
  "releaseDate": "2026",
  "historicalLow": {
    "status": "found",
    "amount": 16010,
    "currency": "TWD",
    "converted": 16010,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMBL5X-A900KINMB",
    "sourceTitle": "Lowcast 比價趨勢｜PChome 伊萊克斯 EFR82224（DMBL5X-A900KINMB）",
    "evidenceSnippet": "PChome DMBL5X-A900KINMB 的安心管家 800 SLIM EFR82224 於 2026 年 11 月 12 日降至 16,010 元，11 月 13 日回升至 17,789 元。91 天記錄以 16,010 元最低。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2027-01-01",
    "note": "採同款新品的公開價格走勢，不扣個人折價券、贈品、點數與信用卡回饋。未能回溯低價當日庫存。momo 同型號另有 70 天紀錄，最低 16,900 元。"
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
        "query": "site:mobile01.com \"EFR82224\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22EFR82224%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"EFR82224\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22EFR82224%22"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"EFR82224\"",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22EFR82224%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"EFR82224\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22EFR82224%22"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"EFR82224\" (WiFi OR 配對 OR 連線 OR App OR 故障)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22EFR82224%22%20(WiFi%20OR%20%E9%85%8D%E5%B0%8D%20OR%20%E9%80%A3%E7%B7%9A%20OR%20App%20OR%20%E6%95%85%E9%9A%9C)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"EFR82224\" (WiFi OR 配對 OR 連線 OR App OR 故障)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22EFR82224%22%20(WiFi%20OR%20%E9%85%8D%E5%B0%8D%20OR%20%E9%80%A3%E7%B7%9A%20OR%20App%20OR%20%E6%95%85%E9%9A%9C)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"EFR82224\" (WiFi OR 配對 OR 連線 OR App OR 故障)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22EFR82224%22%20(WiFi%20OR%20%E9%85%8D%E5%B0%8D%20OR%20%E9%80%A3%E7%B7%9A%20OR%20App%20OR%20%E6%95%85%E9%9A%9C)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"EFR82224\" (WiFi OR pairing OR issue OR failure)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22EFR82224%22%20(WiFi%20OR%20pairing%20OR%20issue%20OR%20failure)"
      }
    ]
  },
  "score": 88,
  "voltage": "主機使用 14.4V 鋰電池。台灣商品頁及手冊未列基座額定輸入電壓與頻率，購前請向原廠核對台灣版基座銘牌。",
  "warranty": "台灣通路列 2 年保固，限台灣購買使用。賣場保固圖將充電電池、充電座、濾網及拖布等列為除外項目，請向原廠確認全能基座各零件的保固範圍。",
  "tags": [
    "低矮家具",
    "雙旋轉拖布",
    "延伸邊刷",
    "地毯抬升",
    "熱水洗拖布",
    "熱風烘乾",
    "水箱版",
    "多樓層地圖"
  ]
}
]);
})();
