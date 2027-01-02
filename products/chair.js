(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("chair", [
  {
    "id": "chair-irocks-t07-plus",
    "category": "chair",
    "rank": 1,
    "topPick": true,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRocks",
    "model": "T07 Plus",
    "name": "T07 Plus 人體工學電腦椅",
    "price": {
      "currency": "TWD",
      "amount": 13500,
      "converted": 13500,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對Yahoo 購物中心主商品、單件報價與訂購條件",
      "note": "星空藍單椅 NT$13,500，Yahoo 自營宅配。未指定出貨日，請先確認樓層搬運和交期。"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/5e54a83180-Gd-11844629.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11844629",
    "buyLabel": "Yahoo 購物中心",
    "specs": [
      "星空藍辦公網椅，高彈力網布、5D 可後收扶手",
      "椅背前傾 6°、後仰 21°，座深可前後調整",
      "尺寸：XFastest 引用尺寸表列座高 47.5 至 56.5 cm、扶手外寬 66.5 至 70.5 cm，購買前宜試坐",
      "承重：原廠限重 125 kg，賣場規格欄另列 25，依原廠規格為準"
    ],
    "description": "伏案畫圖時想把椅子拉近桌邊，可收起 5D 扶手並讓椅背微微前傾。星空藍款採高彈力網布，座深能前後滑動調整。",
    "descriptionSources": [
      "https://www.i-rocks.com.tw/web/product/product_in.jsp?lang=tw&pd_no=PD1658815288091",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11844629"
    ],
    "pros": [
      "台灣品牌售後好溝通",
      "規格與價格均衡",
      "適合長時間辦公"
    ],
    "cons": [
      "不是最便宜",
      "顏色與庫存可能變動"
    ],
    "bestFor": "每天久坐、重視售後與 CP 值的工作者。",
    "recommendation": "本類 Top Pick：需要長時間伏案或畫圖時，前傾椅背與可收扶手方便靠近桌緣。選購前先量桌下淨寬和最低座高。",
    "score": 93,
    "voltage": "無需供電，座椅以機械方式手動調整",
    "warranty": "台灣製造，原廠正常使用下全椅保固 2 年。",
    "tags": [
      "人體工學",
      "台灣品牌",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 10111,
      "currency": "TWD",
      "converted": 10111,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11846172",
      "sourceTitle": "Yahoo 購物中心：i-rocks T07 Plus 星空藍 人體工學椅（11846172）",
      "evidenceSnippet": "同型星空藍完整椅原商品主區公開折後 NT$10,111，主購買與購物車按鈕皆可用。商品價 NT$11,111，單件達促銷門檻折 NT$1,000。LBJ 同型 Yahoo 刊登 2026-11-12 亦記錄 NT$10,111。",
      "sourceKind": "retailer_page",
      "confidence": "high",
      "checkedAt": "2026-11-14",
      "note": "原頁商品含 T07 Plus 椅體及組裝配件，需自行組裝；台灣本島宅配顯示免運，部分大型商品特定地區或無電梯樓層可能另收費。優惠期間為 2026-11-11 18:00 至 11-16 09:59:59（台灣）；未扣登記、信用卡、點數或個人券。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"iRocks T07 Plus\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRocks%20T07%20Plus%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRocks T07 Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRocks%20T07%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRocks T07 Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRocks%20T07%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRocks T07 Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRocks%20T07%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRocks T07 Plus\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRocks%20T07%20Plus%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "需自行組裝，附組裝說明書、螺絲包和 T 字扳手。上樓搬運及代組裝另詢。"
    }
  },
  {
    "id": "chair-ergohuman-special-20",
    "category": "chair",
    "rank": 2,
    "budget": "mid",
    "channel": "tw",
    "brand": "Ergohuman",
    "model": "特仕版 2.0",
    "name": "特仕版 2.0 人體工學椅",
    "price": {
      "currency": "TWD",
      "amount": 10490,
      "converted": 10490,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome 特仕版 2.0 品號公開報價 NT$10,490。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DCAKHPA900HEQ4H/000001_1760581993.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCAKHP-A900HEQ4H",
    "buyLabel": "PChome",
    "specs": [
      "人體工學",
      "3D 扶手",
      "美製黑網",
      "辦公椅"
    ],
    "description": "習慣把前臂靠在扶手上打字，可用 3D 扶手調整手肘位置。特仕版 2.0 採美製黑色網布，適合偏好通風坐感的辦公空間。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DCAKHP-A900HEQ4H"
    ],
    "pros": [
      "人體工學口碑佳",
      "網椅透氣",
      "價格低於旗艦款"
    ],
    "cons": [
      "型號版本較多需核對",
      "售後依供應商頁面"
    ],
    "bestFor": "想買成熟工學椅品牌、但不想直接上高價旗艦的人。",
    "recommendation": "工學椅品牌推薦：名牌光環、價格與功能折衷不錯。",
    "score": 90,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "人體工學",
      "網椅",
      "長坐"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8999,
      "currency": "TWD",
      "converted": 8999,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1222202345&cgp=11900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Ergohuman 特仕版 2.0 (3D扶手) 人體工學椅(辦公椅/電腦椅)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「PCHome購物 / Ergohuman 特仕版 2.0 (3D扶手) 人體工學椅(辦公椅/電腦椅)」最低價為 NT$8,999，最低點日期 2025-04-14。",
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
          "query": "site:reddit.com \"Ergohuman 特仕版 2.0\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Ergohuman%20%E7%89%B9%E4%BB%95%E7%89%88%202.0%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Ergohuman 特仕版 2.0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Ergohuman%20%E7%89%B9%E4%BB%95%E7%89%88%202.0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Ergohuman 特仕版 2.0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Ergohuman%20%E7%89%B9%E4%BB%95%E7%89%88%202.0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Ergohuman 特仕版 2.0\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Ergohuman%20%E7%89%B9%E4%BB%95%E7%89%88%202.0%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Ergohuman 特仕版 2.0\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Ergohuman%20%E7%89%B9%E4%BB%95%E7%89%88%202.0%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCAKHP-A900HEQ4H",
      "value": 4.8,
      "count": 292,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "chair-irocks-t08-plus",
    "category": "chair",
    "rank": 3,
    "budget": "value",
    "channel": "tw",
    "brand": "iRocks",
    "model": "T08 Plus",
    "name": "T08 Plus 高階電腦椅",
    "price": {
      "currency": "TWD",
      "amount": 6990,
      "converted": 6990,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DCBE2LA900F8CX4/000001_1783563753.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBE2L-A900F8CX4",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "高階電腦椅",
      "腰枕頸枕",
      "入門價位",
      "台灣品牌"
    ],
    "description": "喜歡厚實泡棉坐墊和皮革觸感，這款電腦椅採鋼製骨架與高密度成型泡棉。4D 扶手能配合鍵鼠位置調整，另附腰枕與頸枕。",
    "descriptionSources": ["https://www.i-rocks.com.tw/web/product/product_in.jsp?lang=en&pd_no=PD1607478190577"],
    "pros": [
      "價格相對低",
      "品牌售後加分",
      "適合一般桌機使用"
    ],
    "cons": [
      "人體工學調整不如 T07/T05",
      "長時間悶熱感需留意"
    ],
    "bestFor": "預算七千左右、想買品牌椅的人。",
    "recommendation": "入門品牌推薦：比無名椅安心，價格又不會一下跳到萬元級。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "入門",
      "台灣品牌",
      "電腦椅"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6291,
      "currency": "TWD",
      "converted": 6291,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1237508984&cgp=6990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：irocks T08 Plus 高階電腦椅",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / irocks T08 Plus 高階電腦椅」最低價為 NT$6,291，最低點日期 2026-06-21。",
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
          "query": "site:reddit.com \"iRocks T08 Plus\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRocks%20T08%20Plus%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRocks T08 Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRocks%20T08%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRocks T08 Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRocks%20T08%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRocks T08 Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRocks%20T08%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRocks T08 Plus\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRocks%20T08%20Plus%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-irocks-t03-neo",
    "category": "chair",
    "rank": 4,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRocks",
    "model": "T03 NEO",
    "name": "T03 NEO 人體工學椅",
    "price": {
      "currency": "TWD",
      "amount": 9110,
      "converted": 9110,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-15 PChome 同T03 NEO公開價NT$9,110，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ4CA900HS19G/000001_1773036067.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ4C-A900HS19G",
    "buyLabel": "PChome",
    "specs": [
      "人體工學",
      "透氣網椅",
      "辦公椅",
      "白色"
    ],
    "description": "灰網白框的椅背可調四段高度，座面採防潑水成型泡棉。習慣在書桌前寫字的人，能利用微前傾椅背與可調腰靠找到支撐點。",
    "descriptionSources": ["https://www.i-rocks.com.tw/web/product/product_in.jsp?lang=tw&pd_no=PD1725949463667", "https://24h.pchome.com.tw/prod/DQBJ4C-A900HS19G"],
    "pros": [
      "網椅透氣",
      "外型清爽",
      "價格低於 T07 Plus"
    ],
    "cons": [
      "支撐調整少於高階款",
      "白色椅面需保養"
    ],
    "bestFor": "居家辦公、重視透氣與清爽外型的人。",
    "recommendation": "透氣網椅推薦：想避開皮革電競椅悶熱感，可優先看這台。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "網椅",
      "透氣",
      "白色"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 7461,
      "currency": "TWD",
      "converted": 7461,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1230985277&cgp=9110",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 i-Rocks T03 NEO 白色人體工學網椅",
      "evidenceSnippet": "momo 購物網 i-Rocks T03 NEO 白色人體工學網椅（品號 13215444）。LBJ 價格歷史顯示，2025-06-19 的最低價為 NT$7,461。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "只採與目錄相符的白色 T03 NEO，排除其他顏色、舊款及腳輪配件。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"iRocks T03 NEO\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRocks%20T03%20NEO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRocks T03 NEO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRocks%20T03%20NEO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRocks T03 NEO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRocks%20T03%20NEO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRocks T03 NEO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRocks%20T03%20NEO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRocks T03 NEO\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRocks%20T03%20NEO%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ4C-A900HS19G",
      "value": 5,
      "count": 7,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "chair-irocks-t05-plus",
    "category": "chair",
    "rank": 5,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRocks",
    "model": "T05 Plus",
    "name": "T05 PLUS 人體工學辦公椅",
    "price": {
      "currency": "TWD",
      "amount": 15675,
      "converted": 15675,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "note": "2026-12-15 PChome 同T05 Plus公開價NT$15,675，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/QABD80A900AS2SD/000001_1773039881.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEBH2S-A900AWIZ2",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "人體工學",
      "台灣製造",
      "五年保固",
      "辦公椅"
    ],
    "description": "夏天容易覺得背部和大腿悶熱，可考慮這款台製全網椅。座面能前後移動，頭枕和椅背後傾阻力也能配合坐姿調整。",
    "descriptionSources": ["https://www.i-rocks.com.tw/web/product/product_in.jsp?lang=tw&pd_no=PD1594955890237", "https://24h.pchome.com.tw/prod/DEBH2S-A900AWIZ2"],
    "pros": [
      "台灣製造與保固明確",
      "長坐支撐更完整",
      "售後可信度高"
    ],
    "cons": [
      "價格高於 T07/T03",
      "外型較辦公取向"
    ],
    "bestFor": "一週長時間在家辦公、願意加預算買保固的人。",
    "recommendation": "售後服務推薦：價格較高，但保固與本地服務是它的主要價值。",
    "score": 89,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "五年保固",
      "台灣製造",
      "長坐"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 11800,
      "currency": "TWD",
      "converted": 11800,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DEBH2S-A900AWIZ2",
      "sourceTitle": "iRocks T05 Plus 同型新品通路價",
      "evidenceSnippet": "2026-11-13 PChome 新商品編號 DEBH2S-A900AWIZ2 原頁明示「irocks T05 Plus 人體工學 辦公椅」，折扣價 11800元，可加入購物車，API 庫存 20。金額未扣會員券、點數或信用卡回饋。 PChome 新商品編號 DEBH2S-A900AWIZ2 原頁明示「irocks T05 Plus 人體工學 辦公椅」，折扣價 11800元，可加入購物車，API 庫存 20。金額未扣會員券、點數或信用卡回饋。原頁公開滿 NT$10,000 折 NT$1,111（PR26111200144761），單件網路價 NT$12,911 符合，折後 NT$11,800，截至 2026-11-15 23:59:59（台灣）。 此價低於已查得的同型號史低。",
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
          "query": "site:reddit.com \"iRocks T05 Plus\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRocks%20T05%20Plus%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRocks T05 Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRocks%20T05%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRocks T05 Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRocks%20T05%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRocks T05 Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRocks%20T05%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRocks T05 Plus\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRocks%20T05%20Plus%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DEBH2S-A900AWIZ2",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "chair-irocks-t27",
    "category": "chair",
    "rank": 6,
    "budget": "mid",
    "channel": "tw",
    "brand": "iRocks",
    "model": "T27",
    "name": "T27 雲岩網人體工學電腦椅",
    "price": {
      "currency": "TWD",
      "amount": 14800,
      "converted": 14800,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對捷大電腦主商品、單件報價與訂購條件",
      "note": "T27 黑色標準款單椅 NT$14,800。通路列人體工學椅約 2 至 3 個工作天出貨，若由廠商直送，依原廠安排。"
    },
    "image": "https://cdn-general.cybassets.com/media/W1siZiIsIjM0ODYyL3Byb2R1Y3RzLzY1NDgyNzQ0LzE3NzAyODI1MTVfMzZiZGNlNzA1MzUxYzdlMTI5NjQuanBlZyJdLFsicCIsInRodW1iIiwiMjA0OHgyMDQ4Il1d.jpeg?sha=1de0cb034d9c82d2",
    "buyUrl": "https://www.jda-pc.com/zh-TW/products/irocks-t27",
    "buyLabel": "捷大電腦",
    "specs": [
      "黑色雲岩網人體工學辦公椅，標準款無腿托",
      "四段升降椅背、三段腰靠、4D 扶手，可調座深",
      "尺寸：五星椅腳半徑 36 cm，椅輪直徑 6.5 cm，整椅高未確認",
      "承重：125 kg"
    ],
    "description": "喜歡有彈性的網面，又在意腰靠凸出程度，可選雲岩網椅。椅背能上下調整，腰靠可改變深淺，適合常在桌前閱讀與打字的人。",
    "descriptionSources": [
      "https://www.i-rocks.com.tw/web/product/product_in.jsp?pd_no=PD1705454198752",
      "https://www.jda-pc.com/zh-TW/products/irocks-t27"
    ],
    "pros": [
      "透氣支撐較完整",
      "台灣品牌",
      "外型比傳統辦公椅新"
    ],
    "cons": [
      "不含 T27S 的摺疊腿托",
      "腰靠有三段，需試坐確認支撐位置"
    ],
    "bestFor": "想要透氣網椅，但又要較完整支撐的人。",
    "recommendation": "透氣長坐推薦：若不想買皮革或電競椅，T27 很值得比較。",
    "score": 87,
    "voltage": "無需供電，座椅以機械方式手動調整",
    "warranty": "台灣製造，正常使用下全椅保固 2 年。",
    "tags": [
      "網椅",
      "人體工學",
      "台灣品牌"
    ],
    "releaseDate": "2024-01-25",
    "historicalLow": {
      "status": "found",
      "amount": 12911,
      "currency": "TWD",
      "converted": 12911,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBE2L-A900HA2WP",
      "sourceTitle": "PChome 24h 購物｜iRocks T27 雲岩網款",
      "evidenceSnippet": "2026-11-30、2026-12-01 在 PChome DCBE2L-A900HA2WP 查得 iRocks T27（雲岩網款）的單件公開價為 NT$12,911，當時可加入購物車。同日通路 API 價格相符，可宅配，庫存均為 2 件。",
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
          "query": "site:reddit.com \"iRocks T27\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRocks%20T27%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRocks T27\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRocks%20T27%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRocks T27\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRocks%20T27%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRocks T27\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRocks%20T27%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRocks T27\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRocks%20T27%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "需自行組裝，未含到府安裝。大件宅配請先確認上樓服務及費用。"
    }
  },
  {
    "id": "chair-razer-fujin",
    "category": "chair",
    "rank": 7,
    "budget": "mid",
    "channel": "tw",
    "brand": "Razer",
    "model": "Fujin",
    "name": "Fujin 風靈網狀人體工學電競椅",
    "price": {
      "currency": "TWD",
      "amount": 11691,
      "converted": 11691,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome Fujin 品號公開折扣價 NT$11,691。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DCBT0KA900GSDTK/000001_1762771347.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBT0K-A900GSDTK",
    "buyLabel": "PChome",
    "specs": [
      "網狀椅背",
      "人體工學",
      "電競椅",
      "自行組裝"
    ],
    "description": "打完一局往後靠著看回放，椅背與座墊會同步調整。這款網布電競椅搭配 3D 扶手，適合遊戲時希望背部通風的玩家。",
    "descriptionSources": [
      "https://www.razer.com/tw-zh/gaming-chairs/razer-fujin",
      "https://24h.pchome.com.tw/prod/DCBT0K-A900GSDTK"
    ],
    "pros": [
      "網椅透氣",
      "Razer 品牌辨識高",
      "價格低於 Fujin Pro"
    ],
    "cons": [
      "自行組裝",
      "售後與零件需依通路"
    ],
    "bestFor": "想要電競品牌但不喜歡厚重皮革椅的人。",
    "recommendation": "電競網椅推薦：比一般賽車椅更適合久坐辦公。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Razer",
      "網椅",
      "電競"
    ],
    "releaseDate": "2023-09-21",
    "historicalLow": {
      "status": "found",
      "amount": 11091,
      "currency": "TWD",
      "converted": 11091,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBT0K-A900GSDTK",
      "sourceTitle": "Razer Fujin 原商品頁",
      "evidenceSnippet": "2026-12-13 原商品主標題：Fujin 風靈網狀人體工學電競椅；PChome DCBT0K-A900GSDTK 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 1；採公開價 NT$11,091。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"Razer Fujin\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Razer%20Fujin%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Razer Fujin\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Razer%20Fujin%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Razer Fujin\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Razer%20Fujin%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Razer Fujin\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Razer%20Fujin%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Razer Fujin\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Razer%20Fujin%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBT0K-A900GSDTK",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "chair-razer-iskur-v2",
    "category": "chair",
    "rank": 8,
    "budget": "mid",
    "channel": "tw",
    "brand": "Razer",
    "model": "Iskur V2",
    "name": "Iskur V2 電競椅",
    "price": {
      "currency": "TWD",
      "amount": 17990,
      "converted": 17990,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對AUTOBUY 購物中心主商品、單件報價與訂購條件",
      "note": "黑綠 RZ38-04900100-R3U1 單椅 NT$17,990，含稅免運。未標明出貨日，先確認交期及樓層配送。"
    },
    "image": "https://products.autobuy.tw/IA1305300072821_6667ed08.jpg",
    "buyUrl": "https://www.autobuy.tw/3c/prod_382001",
    "buyLabel": "AUTOBUY 購物中心",
    "specs": [
      "黑綠 EPU 皮革電競椅，RZ38-04900100-R3U1",
      "6D 自適應腰靠、4D 扶手、記憶泡綿頭枕，最大後傾 152°",
      "尺寸：輪座直徑 69 cm、座高 43.5 至 53.5 cm、座深 45 cm、靠背高 85.5 cm",
      "承重：原廠 FAQ 列上限 136 kg"
    ],
    "description": "玩遊戲時常左右側身或向前靠，黑綠配色的高背電競椅搭載 6D 自適應腰部支撐，能依身形調整腰靠位置與凸出程度。",
    "descriptionSources": [
      "https://www.razer.com/tw-zh/gaming-chairs/razer-iskur-v2",
      "https://www.autobuy.tw/3c/prod_382001"
    ],
    "pros": [
      "品牌與外觀強",
      "腰部支撐取向",
      "適合遊戲房"
    ],
    "cons": [
      "價格高",
      "皮革/泡棉久坐透氣性不如網椅"
    ],
    "bestFor": "Razer 生態系、電競房或偏好包覆坐感的人。",
    "recommendation": "電競椅代表款：品牌、造型、支撐都到位，但純辦公久坐可先看網椅。",
    "score": 82,
    "voltage": "無需供電，座椅以機械方式手動調整",
    "warranty": "台灣通路及原廠均列 Iskur V2 保固 3 年，正常磨損不在保固內。",
    "tags": [
      "Razer",
      "電競",
      "包覆"
    ],
    "releaseDate": "2024-01-08",
    "historicalLow": {
      "status": "found",
      "amount": 17990,
      "currency": "TWD",
      "converted": 17990,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DCBE2L-A900HBXCK",
      "sourceTitle": "Lowcast 比價趨勢：PChome RAZER 雷蛇 Iskur V2 電競椅 黑綠《不含安裝》",
      "evidenceSnippet": "Lowcast 同刊登 DCBE2L-A900HBXCK 逐日價格於 2026-11-14 收在 NT$17,990。同日 PChome 同 SKU 原商品公開價格相同，API Qty 2。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-15",
      "note": "依同型號台灣新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Iskur V2 使用者反映座墊明顯偏硬或緩衝不足，部分使用者久坐後出現臀部、髖部疼痛或因此退貨。",
      "issues": [
        {
          "title": "座墊過硬、緩衝不足",
          "detail": "回報皆為 Iskur V2，包含坐數小時後疼痛、近似坐在硬物上，以及因下座墊填充不足而退貨；對座墊硬度敏感者應先試坐或保留退換貨期。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Is the Iskur V2 supposed to be hard as a brick?",
              "url": "https://www.reddit.com/r/razer/comments/1nnmw57/is_the_iskur_v2_supposed_to_be_hard_as_a_brick/"
            },
            {
              "platform": "Reddit",
              "title": "Iskur v2 arrived!",
              "url": "https://www.reddit.com/r/razer/comments/1akcksp/iskur_v2_arrived/"
            },
            {
              "platform": "Best Buy",
              "title": "Customer Reviews: Razer Iskur V2 Gaming Chair Black",
              "url": "https://www.bestbuy.com/site/reviews/razer-iskur-v2-gaming-chair-black/6605863?page=6"
            }
          ]
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "售價不含安裝，需自行組裝。上樓搬運與代組裝費用另詢。"
    }
  },
  {
    "id": "chair-razer-enki",
    "category": "chair",
    "rank": 9,
    "budget": "mid",
    "channel": "tw",
    "brand": "Razer",
    "model": "Enki",
    "name": "Enki 電競椅",
    "price": {
      "currency": "TWD",
      "amount": 14900,
      "converted": 14900,
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-24 PChome 單件 NT$14,900。Enki 黑色，廠商出貨，不含安裝。未扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DCAKFOA900BWWGS/000001_1755481797.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBC07-A900FB87J",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "電競椅",
      "高背",
      "黑色",
      "Razer"
    ],
    "description": "偏好寬坐墊、肩膀兩側想保留活動空間，這款黑色電競椅提供 54 公分寬的椅墊與外展肩部曲線，椅背另有內建腰部支撐。",
    "descriptionSources": ["https://www.razer.com/tw-zh/gaming-chairs/razer-enki", "https://24h.pchome.com.tw/prod/DSBC07-A900FB87J"],
    "pros": [
      "椅背與座面適合長時間桌前使用",
      "黑色外型低調",
      "台灣通路列原廠保固"
    ],
    "cons": [
      "調整與腰撐不如高階款",
      "久坐透氣性普通"
    ],
    "bestFor": "預算約一萬五千元、能自行組裝且偏好 Razer 黑色電競椅的人。",
    "recommendation": "Razer CP 推薦：品牌加成仍在，價格比旗艦款好下手。",
    "score": 81,
    "voltage": "110V 台灣通路",
    "warranty": "通路列原廠保固，請在購買前確認年限及各組件的適用條件。",
    "tags": [
      "Razer",
      "CP 值",
      "電競"
    ],
    "releaseDate": "2021-10-21",
    "historicalLow": {
      "status": "found",
      "amount": 13410,
      "currency": "TWD",
      "converted": 13410,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DCAKFO-A900BWWGS",
      "sourceTitle": "Lowcast 比價趨勢：PChome RAZER 雷蛇 Enki 電競椅(黑) RZ38-03720300-R3U1",
      "evidenceSnippet": "Lowcast 同一刊登 DCAKFO-A900BWWGS 於 2026-10-28 收盤價為 NT$13,410。當日 PChome 同 SKU 公開價格同值，API Qty 10。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-16",
      "note": "同型號新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Razer Enki 使用者反映氣壓棒失效、漏壓、無法維持高度或需更換氣壓棒。",
      "issues": [
        {
          "title": "氣壓棒故障或漏壓，座面自行下沉",
          "detail": "案例從購入一天到使用一年多後出現，包含座面無法維持高度、隨機緩慢下沉及氣壓棒沉到底部；若退換貨期內出現高度變化，應立即錄影並向原廠報修。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Razer Enki cylinder replacement",
              "url": "https://www.reddit.com/r/razer/comments/1awxmid/razer_enki_cylinder_replacement/"
            },
            {
              "platform": "Reddit",
              "title": "Enki Replacement Cylinder",
              "url": "https://www.reddit.com/r/razer/comments/1koewb4/enki_replacement_cylinder/"
            },
            {
              "platform": "Best Buy",
              "title": "Customer Reviews: Razer Enki Gaming Chair",
              "url": "https://www.bestbuy.com/site/reviews/razer-enki-gaming-chair-with-synthetic-leather-for-all-day-comfort-black-green/6554668?page=9"
            }
          ]
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "賣場標示不含安裝，另請人組裝的費用需事先確認。"
    }
  },
  {
    "id": "chair-herman-miller-aeron-c",
    "category": "chair",
    "rank": 10,
    "budget": "premium",
    "channel": "tw",
    "brand": "Herman Miller",
    "model": "Aeron C Size",
    "name": "Aeron 全功能人體工學椅 C Size",
    "price": {
      "currency": "TWD",
      "amount": 36900,
      "converted": 36900,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "note": "2026-12-25 PChome 同Aeron C Size公開價NT$36,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DCBV09A900IUC3Q/000001_1754552553.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBV09-A900IUC3Q",
    "buyLabel": "PChome",
    "specs": [
      "人體工學",
      "C Size",
      "全功能",
      "原廠授權代理"
    ],
    "description": "身形較高大、一般辦公椅坐起來偏窄，可優先試坐石墨黑全功能 C 尺寸。網布座面和椅背透氣，試坐時可比較椅緣與膝窩的距離。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DCBV09-A900IUC3Q"],
    "pros": [
      "經典高階椅",
      "授權代理較安心",
      "長期使用口碑強"
    ],
    "cons": [
      "價格高",
      "尺寸需確認身形"
    ],
    "bestFor": "把椅子當長期工作投資、願意為售後付費的人。",
    "recommendation": "高階長期推薦：不追最低價，但保固與可維修性是關鍵價值。",
    "score": 88,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "高階",
      "授權代理",
      "人體工學"
    ],
    "releaseDate": "1994",
    "historicalLow": {
      "status": "found",
      "amount": 35055,
      "currency": "TWD",
      "converted": 35055,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DCBV09-A900IUC3Q",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Herman Miller Aeron C Size 全功能石墨黑人體工學椅",
      "evidenceSnippet": "PChome DCBV09-A900IUC3Q 的Herman Miller Aeron C Size 全功能石墨黑人體工學椅，Lowcast 共記錄 94 天，2026-12-23 的價格為期間最低 NT$35,055。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限原廠授權通路 C 號石墨黑全功能款，12 月 24 日 PChome 同品號亦為此價且有貨。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Herman Miller Aeron C Size\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Herman%20Miller%20Aeron%20C%20Size%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Herman Miller Aeron C Size\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Herman%20Miller%20Aeron%20C%20Size%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Herman Miller Aeron C Size\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Herman%20Miller%20Aeron%20C%20Size%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Herman Miller Aeron C Size\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Herman%20Miller%20Aeron%20C%20Size%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Herman Miller Aeron C Size\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Herman%20Miller%20Aeron%20C%20Size%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBV09-A900IUC3Q",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "chair-steelcase-karman",
    "category": "chair",
    "rank": 11,
    "budget": "premium",
    "channel": "tw",
    "brand": "Steelcase",
    "model": "Karman",
    "name": "Karman Chair 人體工學辦公椅",
    "price": {
      "currency": "TWD",
      "amount": 65900,
      "converted": 65900,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ1HA900ICP8J/000001_1739333373.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ1H-A900ICP8J",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "人體工學",
      "全透網",
      "高階辦公椅",
      "Steelcase"
    ],
    "description": "常從鍵盤轉身看副螢幕，這款辦公椅的彈性框架與 Intermix 織面會跟著身體移動，方便在不同坐姿之間切換。",
    "descriptionSources": ["https://www.steelcase.com/asia-en/products/office-chairs/steelcase-karman/", "https://www.funatwork.com.tw/product/karman"],
    "pros": [
      "國際高階品牌",
      "長時間辦公定位",
      "材質與支撐成熟"
    ],
    "cons": [
      "價格非常高",
      "需親坐確認是否合身"
    ],
    "bestFor": "公司採購、高階工作室或追求長期耐用的人。",
    "recommendation": "高階品牌推薦：預算充足時可和 Aeron 一起試坐比較。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "高階",
      "Steelcase",
      "辦公椅"
    ],
    "releaseDate": "2023-04-25",
    "historicalLow": {
      "status": "found",
      "amount": 62605,
      "currency": "TWD",
      "converted": 62605,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ1H-A900ICP8J",
      "sourceTitle": "PChome 24h 購物：【Steelcase】Karman Chair 人體工學辦公椅｜深夜黑黑五爪全透網",
      "evidenceSnippet": "PChome 24h 購物於 2026-08-13 顯示同型號可信新品公開價 NT$62,605，低於既有史低 NT$65,900。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-08-13",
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
          "query": "site:reddit.com \"Steelcase Karman\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Steelcase%20Karman%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Steelcase Karman\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Steelcase%20Karman%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Steelcase Karman\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Steelcase%20Karman%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Steelcase Karman\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Steelcase%20Karman%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Steelcase Karman\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Steelcase%20Karman%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-backbone-kangaroo-pro",
    "category": "chair",
    "rank": 12,
    "budget": "mid",
    "channel": "tw",
    "brand": "Backbone",
    "model": "Kangaroo Pro",
    "name": "Kangaroo Pro 人體工學椅",
    "price": {
      "currency": "TWD",
      "amount": 7990,
      "converted": 7990,
      "confidence": "2027-01-01 核對Backbone 官方商城同款商品及購買選項",
      "note": "Backbone 官方商城 Kangaroo Pro 單件 NT$7,990。須選 Pro、泡棉座、文墨黑搭炭晶黑，排除 Basic 版起價與預購配件。約 3 至 5 個工作天出貨，配送至一樓，組裝另計。",
      "basis": "retailer_current"
    },
    "image": "https://cdn-general.cybassets.com/media/W1siZiIsIjExNTM0L3Byb2R1Y3RzLzI2NDUxMDM2LzE3ODkxMTA1NDJfZDg4YjA3ODIyZWNiNTM4OTI0NDYucG5nIl0sWyJwIiwidGh1bWIiLCI2MDB4NjAwIl1d.png?sha=858f156bd7fc5f79",
    "buyUrl": "https://www.backbone.tw/products/kangaroo",
    "buyLabel": "Backbone 官方商城",
    "specs": [
      "袋鼠椅 Pro 泡棉座，文墨黑椅背配炭晶黑座墊",
      "三段椅背傾仰鎖定，升降扶手",
      "頭枕高度和角度可調，PP 耐磨椅輪"
    ],
    "description": "希望網布椅背透氣，又喜歡柔軟坐感，這款袋鼠椅採泡棉座墊與子母雙框設計。椅背可分三段鎖定，方便在辦公和休息間切換。",
    "descriptionSources": [
      "https://www.backbone.tw/products/kangaroo"
    ],
    "pros": [
      "泡棉座搭配透氣椅背",
      "三段椅背傾仰鎖定"
    ],
    "cons": [
      "扶手僅能升降",
      "須自行組裝或另付組裝費，坐感建議先試坐"
    ],
    "bestFor": "想找萬元內網椅、但不只看 iRocks 的人。",
    "recommendation": "中價位備選：適合和 T03 NEO、T08 Plus 放在同一組比較。",
    "score": 80,
    "voltage": "手動調整，不需插電。",
    "warranty": "台灣官網列主體保固 3 年，扶手墊、氣壓棒和椅輪 2 年，人工組裝與上樓搬運費另計。",
    "tags": [
      "網椅",
      "萬元內",
      "人體工學"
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
      "checkedAt": "2026-12-15",
      "note": "2026-12-15 11/16 的 NT$7,590 缺完整配送資訊，11/23 同價明示預購，無法確定當日現貨。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Backbone Kangaroo Pro\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Backbone%20Kangaroo%20Pro%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Backbone Kangaroo Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Backbone%20Kangaroo%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Backbone Kangaroo Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Backbone%20Kangaroo%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Backbone Kangaroo Pro\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Backbone%20Kangaroo%20Pro%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Backbone Kangaroo Pro\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Backbone%20Kangaroo%20Pro%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-aotto-3d-mesh",
    "category": "chair",
    "rank": 13,
    "budget": "value",
    "channel": "tw",
    "brand": "AOTTO",
    "model": "3D 透氣網布",
    "name": "3D 透氣網布可調節人體工學電腦椅",
    "price": {
      "currency": "TWD",
      "amount": 1699,
      "converted": 1699,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ4TA900HIGB4/000001_1777429228.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ4T-A900HIGB4",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "辦公用高背網布椅",
      "3D 頭枕、可調式腰靠、固定扶手",
      "通路規格列寬 50、深 50、高 96 公分，升降範圍 8 公分",
      "承重：未標示，購前請向供應商確認"
    ],
    "description": "居家辦公想分別照顧頭部和腰部的支撐，可用 3D 頭枕搭配可調式腰靠。網布椅背讓靠著開會時仍有空氣流通。",
    "descriptionSources": [
      "https://pxbox.es.pxmart.com.tw/product/301959"
    ],
    "pros": [
      "網布椅背有助通風",
      "配有 3D 頭枕及可調腰靠"
    ],
    "cons": [
      "固定扶手，須先確認能否推入桌下",
      "需自行組裝，承重和台灣保固年限尚待確認"
    ],
    "bestFor": "短期使用、學生租屋或備用工作位。",
    "recommendation": "短時間在家辦公，可先確認腰靠能否調到合適位置，並量好桌下淨高。原刊登供貨未確認，購前請核對承重、台灣保固與組裝方式。",
    "score": 73,
    "voltage": "手動調節，使用氣壓桿。",
    "warranty": "尚未查到明確的台灣保固年限，購前請核對氣壓桿與椅架的保固範圍。",
    "tags": [
      "低價",
      "入門",
      "網布"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1599,
      "currency": "TWD",
      "converted": 1599,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1234249813&cgp=1699",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【AOTTO】3D透氣網布可調節人體工學電腦椅(電腦椅 辦公椅 老闆椅 工學椅)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【AOTTO】3D透氣網布可調節人體工學電腦椅(電腦椅 辦公椅 老闆椅 工學椅)」最低價為 NT$1,599，最低點日期 2025-09-16。",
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
          "query": "site:reddit.com \"AOTTO 3D 透氣網布\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AOTTO%203D%20%E9%80%8F%E6%B0%A3%E7%B6%B2%E5%B8%83%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AOTTO 3D 透氣網布\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AOTTO%203D%20%E9%80%8F%E6%B0%A3%E7%B6%B2%E5%B8%83%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AOTTO 3D 透氣網布\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AOTTO%203D%20%E9%80%8F%E6%B0%A3%E7%B6%B2%E5%B8%83%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AOTTO 3D 透氣網布\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AOTTO%203D%20%E9%80%8F%E6%B0%A3%E7%B6%B2%E5%B8%83%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"AOTTO 3D 透氣網布\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22AOTTO%203D%20%E9%80%8F%E6%B0%A3%E7%B6%B2%E5%B8%83%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-ionrax-oc2",
    "category": "chair",
    "rank": 14,
    "budget": "value",
    "channel": "tw",
    "brand": "IONRAX",
    "model": "OC2",
    "name": "OC2 SEAT SET 坐躺兩用電腦椅",
    "price": {
      "currency": "TWD",
      "amount": 3299,
      "converted": 3299,
      "confidence": "2026-12-20 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-20 原賣場缺貨或僅提供到貨通知。保留先前參考價，實際售價及交期請向通路確認。",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DEBHA6A9007ZPEF/000001_1768553712.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DEBHA6-A9007ZPEF",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "坐躺兩用",
      "電腦椅",
      "電競椅",
      "入門價位"
    ],
    "description": "白天當電腦椅、午休想直接往後躺，這款坐躺兩用椅的椅背可後仰至 150 度，靠牆擺放時記得預留向後伸展的空間。",
    "descriptionSources": [
      "https://www.momoshop.com.tw/product/8998552"
    ],
    "pros": [
      "椅背可後仰至 150 度",
      "坐躺兩用",
      "遊戲用途友善"
    ],
    "cons": [
      "人體工學細緻度有限",
      "長期耐用性需觀察"
    ],
    "bestFor": "偶爾遊戲、預算三四千的入門需求。",
    "recommendation": "午休想後躺，先量靠牆空間，另核對椅身尺寸、承重、交期及台灣保固。",
    "score": 74,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "入門",
      "電競",
      "坐躺"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2719,
      "currency": "TWD",
      "converted": 2719,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1269865113&cgp=3499",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【DEPE 德邁國際】OC2 SEAT SET 坐/躺兩用(辦公椅/電腦椅/電競椅 IONRAX.co.ltd)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【DEPE 德邁國際】OC2 SEAT SET 坐/躺兩用(辦公椅/電腦椅/電競椅 IONRAX.co.ltd)」最低價為 NT$2,719，最低點日期 2026-06-09。",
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
          "query": "site:reddit.com \"IONRAX OC2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22IONRAX%20OC2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"IONRAX OC2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22IONRAX%20OC2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"IONRAX OC2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22IONRAX%20OC2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"IONRAX OC2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22IONRAX%20OC2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"IONRAX OC2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22IONRAX%20OC2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-cougar-titan-pro-v2",
    "category": "chair",
    "rank": 15,
    "budget": "mid",
    "channel": "tw",
    "brand": "COUGAR",
    "model": "TITAN PRO V2",
    "name": "TITAN PRO V2 電競椅",
    "price": {
      "currency": "TWD",
      "amount": 15990,
      "converted": 15990,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome TITAN PRO V2 品號公開報價 NT$15,990。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ6ZA900JIKKR/000001_1782824760.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ6Z-A900JIKKR",
    "buyLabel": "PChome",
    "specs": [
      "電競椅",
      "高背",
      "COUGAR",
      "大型椅身"
    ],
    "description": "肩背寬厚的玩家可試坐這款大型高背電競椅。內建 LiftBack 腰靠能依坐姿調整支撐角度與壓力，另有磁吸式記憶泡棉頸枕。",
    "descriptionSources": [
      "https://cougargaming.com/tw/products/chairs/titan-pro-v2/",
      "https://24h.pchome.com.tw/prod/DQBJ6Z-A900JIKKR"
    ],
    "pros": [
      "電競品牌成熟",
      "椅身大",
      "適合遊戲房風格"
    ],
    "cons": [
      "透氣性不如網椅",
      "價格接近更好的工學椅"
    ],
    "bestFor": "偏好大型電競椅、遊戲時間多的人。",
    "recommendation": "大型電競椅推薦：視覺與包覆感強，但純辦公 CP 不如 iRocks。",
    "score": 78,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "COUGAR",
      "電競",
      "大型"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 13430,
      "currency": "TWD",
      "converted": 13430,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ6Z-A900JIKKR",
      "sourceTitle": "COUGAR TITAN PRO V2 原商品頁",
      "evidenceSnippet": "2026-12-03 原商品主標題：TITAN PRO V2 電競椅；PChome DQBJ6Z-A900JIKKR 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 3；採公開價 NT$13,430。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-03",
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
          "query": "site:reddit.com \"COUGAR TITAN PRO V2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22COUGAR%20TITAN%20PRO%20V2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"COUGAR TITAN PRO V2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22COUGAR%20TITAN%20PRO%20V2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"COUGAR TITAN PRO V2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22COUGAR%20TITAN%20PRO%20V2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"COUGAR TITAN PRO V2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22COUGAR%20TITAN%20PRO%20V2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"COUGAR TITAN PRO V2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22COUGAR%20TITAN%20PRO%20V2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ6Z-A900JIKKR",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "chair-extra-16-dqbj0aa900jsbyx",
    "category": "chair",
    "rank": 16,
    "budget": "value",
    "channel": "tw",
    "brand": "MARSRHINO",
    "model": "CORSA",
    "name": "高彈力人體工學網椅",
    "price": {
      "currency": "TWD",
      "amount": 6800,
      "converted": 6800,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome CORSA 品號公開報價 NT$6,800。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ0AA900JSBYX/000001_1780972580.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ0A-A900JSBYX",
    "buyLabel": "PChome",
    "specs": [
      "高彈力椅背",
      "3D 扶手",
      "2D 頭枕",
      "網椅"
    ],
    "description": "一邊看教學影片、一邊照著打字，可分別用 2D 頭枕與 3D 扶手調整支撐位置。高彈力網布椅背能順著背部動作伸展。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DQBJ0A-A900JSBYX"
    ],
    "pros": [
      "規格完整",
      "價格低於進口人體工學椅"
    ],
    "cons": [
      "品牌長期耐用口碑較少",
      "調整精細度需實坐確認"
    ],
    "bestFor": "長時間坐在電腦前，想在人體工學、預算與外型之間比較的人。",
    "recommendation": "補充推薦：高彈力人體工學網椅 的優勢在規格完整，但仍建議把品牌長期耐用口碑較少納入取捨。",
    "score": 86,
    "voltage": "無需用電",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "人體工學",
      "網椅",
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
      "checkedAt": "2026-07-09",
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ MARSRHINO CORSA: Momo富邦購物 (店+)【MARSRHINO 火星犀牛】CORSA 極速 人體工學椅 網椅 高彈力椅背 透氣紓壓椅座 3D扶手 2D頭枕 需組裝 型號/規格不相符；LBJ MARSRHINO CORSA: 蝦皮商城 - 易飛電腦 3Cplay MARSRHINO火星犀牛 CORSA 極速 超跑人體工學椅 電競椅 五年保固 承重150kg 易飛電腦 型號/規格不相符；LBJ MARSRHINO CORSA: Momo富邦購物 【MARSRHINO 火星犀牛】CORSA 極速超跑人體工學椅(CORSA) 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"MARSRHINO CORSA\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22MARSRHINO%20CORSA%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"MARSRHINO CORSA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22MARSRHINO%20CORSA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"MARSRHINO CORSA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22MARSRHINO%20CORSA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"MARSRHINO CORSA\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22MARSRHINO%20CORSA%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"MARSRHINO CORSA\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22MARSRHINO%20CORSA%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ0A-A900JSBYX",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "chair-extra-17-dcaki5a900haaza",
    "category": "chair",
    "rank": 17,
    "budget": "value",
    "channel": "tw",
    "brand": "Artso",
    "model": "ARC Chair",
    "name": "仿生曲線人體工學椅",
    "price": {
      "currency": "TWD",
      "amount": 5688,
      "converted": 5688,
      "confidence": "PChome 2026-07-11 API 查核價",
      "basis": "retailer_current",
      "preorder": true,
      "note": "PChome 預購報價，預計 2027/01/07 至 2027/01/11 出貨。請向通路確認實際交期與組裝方式。"
    },
    "image": "https://cs-a.ecimg.tw/items/DCAKI5A900HAAZA/000001_1734059628.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCAKI5-A900HAAZA",
    "buyLabel": "PChome 24h（預購）",
    "specs": [
      "仿生曲線",
      "辦公椅",
      "電腦椅",
      "人體工學"
    ],
    "description": "喜歡流線外型的書房椅，可留意一體成型的仿生曲線與植絨網布。讀到一半想放鬆，椅背可向後傾斜 30 度。",
    "descriptionSources": [
      "https://buy.artso.com.tw/SalePage/Index/9582666?lang=zh-TW",
      "https://24h.pchome.com.tw/prod/DCAKI5-A900HAAZA"
    ],
    "pros": [
      "外型比一般網椅柔和",
      "適合居家辦公"
    ],
    "cons": [
      "調整項目需看個人身形",
      "椅面支撐偏好需試坐"
    ],
    "bestFor": "長時間坐在電腦前，想在人體工學、預算與外型之間比較的人。",
    "recommendation": "補充推薦：仿生曲線人體工學椅 的優勢在外型比一般網椅柔和，但仍建議把調整項目需看個人身形納入取捨。",
    "score": 85,
    "voltage": "無需用電",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "人體工學",
      "居家辦公",
      "中價位"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Artso ARC Chair: 蝦皮商城 - 亞梭傢俬官方旗艦館 Artso 亞梭 ARC Chair(電腦椅/人體工學椅/辦公椅/椅子/免運) 型號/規格不相符；LBJ Artso ARC Chair: Momo富邦購物 【Artso 亞梭】ARC Chair(電腦椅/人體工學椅/辦公椅/椅子) 型號/規格不相符；LBJ Artso ARC Chair: 誠品線上 Artso 亞梭 ARC Chair(電腦椅/人體工學椅/辦公椅/椅子) 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Artso ARC Chair\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Artso%20ARC%20Chair%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Artso ARC Chair\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Artso%20ARC%20Chair%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Artso ARC Chair\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Artso%20ARC%20Chair%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Artso ARC Chair\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Artso%20ARC%20Chair%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Artso ARC Chair\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Artso%20ARC%20Chair%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCAKI5-A900HAAZA",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "chair-extra-18-dqbj6za900hndmy",
    "category": "chair",
    "rank": 18,
    "budget": "value",
    "channel": "tw",
    "brand": "AOTTO",
    "model": "訂製款",
    "name": "透氣皮革工學賽車電競椅",
    "price": {
      "currency": "TWD",
      "amount": 3280,
      "converted": 3280,
      "confidence": "2026-12-01 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-01 PChome 同訂製款公開價NT$3,280，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ6ZA900HNDMY/000001_1720591564.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ6Z-A900HNDMY",
    "buyLabel": "PChome",
    "specs": [
      "電競椅",
      "透氣皮革",
      "升降",
      "後仰"
    ],
    "description": "想用賽車風格布置遊戲區，這款訂製電競椅採透氣皮革。座椅能升降以配合桌高，從鍵鼠換成手把時也能往後靠坐。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DQBJ6Z-A900HNDMY"],
    "pros": [
      "價格親民",
      "包覆感比網椅強"
    ],
    "cons": [
      "夏天久坐較悶",
      "人體工學調整較有限"
    ],
    "bestFor": "長時間坐在電腦前，想在人體工學、預算與外型之間比較的人。",
    "recommendation": "補充推薦：透氣皮革工學賽車電競椅 的優勢在價格親民，但仍建議把夏天久坐較悶納入取捨。",
    "score": 84,
    "voltage": "無需用電",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "電競椅",
      "預算",
      "包覆"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2955,
      "currency": "TWD",
      "converted": 2955,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1226281206&cgp=3280",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【AOTTO】訂製款-透氣皮革工學賽車電競椅(電腦椅 辦公椅 老闆椅 工學椅 賽車椅)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【AOTTO】訂製款-透氣皮革工學賽車電競椅(電腦椅 辦公椅 老闆椅 工學椅 賽車椅)」最低價為 NT$2,955，最低點日期 2025-10-25。",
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
          "query": "site:reddit.com \"AOTTO 訂製款\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AOTTO%20%E8%A8%82%E8%A3%BD%E6%AC%BE%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AOTTO 訂製款\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AOTTO%20%E8%A8%82%E8%A3%BD%E6%AC%BE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AOTTO 訂製款\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AOTTO%20%E8%A8%82%E8%A3%BD%E6%AC%BE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AOTTO 訂製款\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AOTTO%20%E8%A8%82%E8%A3%BD%E6%AC%BE%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"AOTTO 訂製款\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22AOTTO%20%E8%A8%82%E8%A3%BD%E6%AC%BE%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ6Z-A900HNDMY",
      "value": 4.8,
      "count": 4,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "chair-extra-19-dqbj2xa900k3i6a",
    "category": "chair",
    "rank": 19,
    "budget": "value",
    "channel": "tw",
    "brand": "IDEA",
    "model": "享愜",
    "name": "護腰多調整透氣辦公椅",
    "price": {
      "currency": "TWD",
      "amount": 3880,
      "converted": 3880,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ2XA900K3I6A/000001_1781062288.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ2X-A900K3I6A",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "護腰",
      "多段調整",
      "透氣",
      "辦公椅"
    ],
    "description": "辦公時希望腰部有支撐，也在意夏天靠坐的透氣感，可試坐享愜的多段調整款，先確認支撐位置能否配合打字與後靠閱讀的姿勢。",
    "descriptionSources": ["https://www.findprice.com.tw/g/%E8%AD%B7%E8%85%B0%E9%80%8F%E6%B0%A3%E8%BE%A6%E5%85%AC%E6%A4%85", "https://www.findprice.com.tw/g/idea%20%E8%BE%A6%E5%85%AC%E6%A4%85"],
    "pros": [
      "護腰與透氣性兼顧",
      "價格適合入門升級"
    ],
    "cons": [
      "品牌售後需看通路",
      "乘坐感仍建議實測"
    ],
    "bestFor": "長時間坐在電腦前，想在人體工學、預算與外型之間比較的人。",
    "recommendation": "補充推薦：護腰多調整透氣辦公椅 的優勢在護腰與透氣性兼顧，但仍建議把品牌售後需看通路納入取捨。",
    "score": 83,
    "voltage": "無需用電",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "護腰",
      "辦公椅",
      "透氣"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ IDEA 享愜: PCHome購物 IDEA 享愜護腰人體工學多調整透氣辦公椅 型號/規格不相符；LBJ IDEA 享愜: 露天拍賣 - 宅配滿$490免運｜ PC24h購物 露天旗艦店 (71076個評價) 【PChome 24h購物】IDEA-享愜護腰人體工學多調整透氣辦公椅 R99N 型號/規格不相符；BigGo DQBJ2X-A900K3I6A: 查詢失敗 429 https://biggo.com.tw/api/v1/spa/search/DQBJ2X-A900K3I6A/product?p=1。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"IDEA 享愜\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22IDEA%20%E4%BA%AB%E6%84%9C%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"IDEA 享愜\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22IDEA%20%E4%BA%AB%E6%84%9C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"IDEA 享愜\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22IDEA%20%E4%BA%AB%E6%84%9C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"IDEA 享愜\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22IDEA%20%E4%BA%AB%E6%84%9C%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"IDEA 享愜\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22IDEA%20%E4%BA%AB%E6%84%9C%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-extra-20-dqbj0ra900ja4sv",
    "category": "chair",
    "rank": 20,
    "budget": "mid",
    "channel": "tw",
    "brand": "Artso",
    "model": "巴哈椅",
    "name": "人體工學辦公椅",
    "price": {
      "currency": "TWD",
      "amount": 17888,
      "converted": 17888,
      "confidence": "PChome 2026-07-11 API 查核價",
      "basis": "retailer_current",
      "preorder": true,
      "note": "PChome 預購報價，預計 2027/01/07 至 2027/01/11 出貨。請向通路確認實際交期與組裝方式。"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ0RA900JA4SV/000001_1758791091.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ0R-A900JA4SV",
    "buyLabel": "PChome 24h（預購）",
    "specs": [
      "人體工學",
      "辦公椅",
      "高支撐",
      "中高階"
    ],
    "description": "常在座位上午休，巴哈椅的隱藏式腳踏可拉出承托雙腿。分離式網布椅背能調整八段腰靠深淺，椅背傾仰也可分四段鎖定。",
    "descriptionSources": [
      "https://buy.artso.com.tw/SalePage/Index/11022335",
      "https://24h.pchome.com.tw/prod/DQBJ0R-A900JA4SV"
    ],
    "pros": [
      "支撐感比入門椅好",
      "適合長時間辦公"
    ],
    "cons": [
      "價格進入中高階",
      "需要確認座深與身形"
    ],
    "bestFor": "長時間坐在電腦前，想在人體工學、預算與外型之間比較的人。",
    "recommendation": "補充推薦：人體工學辦公椅 的優勢在支撐感比入門椅好，但仍建議把價格進入中高階納入取捨。",
    "score": 82,
    "voltage": "無需用電",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "人體工學",
      "長時間",
      "支撐"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Artso 巴哈椅: Momo富邦購物 【Artso 亞梭】巴哈椅(電腦椅/人體工學椅/辦公椅/椅子) 型號/規格不相符；LBJ Artso 巴哈椅: 蝦皮商城 - 亞梭傢俬官方旗艦館 Artso 亞梭 巴哈椅(電腦椅/人體工學椅/辦公椅/椅子) 型號/規格不相符；LBJ Artso 巴哈椅: Artso亞梭傢俬 【Artso 亞梭傢俬】巴哈椅 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Artso 巴哈椅\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Artso%20%E5%B7%B4%E5%93%88%E6%A4%85%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Artso 巴哈椅\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Artso%20%E5%B7%B4%E5%93%88%E6%A4%85%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Artso 巴哈椅\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Artso%20%E5%B7%B4%E5%93%88%E6%A4%85%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Artso 巴哈椅\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Artso%20%E5%B7%B4%E5%93%88%E6%A4%85%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Artso 巴哈椅\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Artso%20%E5%B7%B4%E5%93%88%E6%A4%85%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-costco-ergoking-171-s-plus",
    "category": "chair",
    "rank": 21,
    "budget": "mid",
    "channel": "tw",
    "brand": "Ergoking",
    "model": "171 S Plus",
    "name": "網布人體工學椅 171 S Plus系列",
    "price": {
      "currency": "TWD",
      "amount": 8899,
      "converted": 8899,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-13 Costco好市多同171 S Plus公開單品價NT$8,899（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h31/haa/69411991388190.jpg",
    "buyUrl": "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/Ergoking-Mesh-Chair-171-S-Plus/p/132324",
    "buyLabel": "Costco 好市多（選擇黑／灰色）",
    "specs": [
      "網布人體工學椅",
      "頭枕/腰靠取向",
      "辦公椅",
      "Costco 評價 4.7 / 425 則"
    ],
    "description": "想在膝後留些空間，可前後調整坡型座墊的深度。這款網布辦公椅坐寬 54 公分，搭配四段升降椅背與可調寬窄的扶手。",
    "descriptionSources": ["https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/Ergoking-Mesh-Chair-171-S-Plus/p/132324"],
    "pros": [
      "Costco 425 則評論、4.7 分",
      "網布椅背適合長時間辦公"
    ],
    "cons": [
      "人體工學椅仍建議試坐",
      "扶手、坐深與腰靠適配因人而異"
    ],
    "bestFor": "在家工作、想從基本辦公椅升級的人。",
    "recommendation": "好市多補充推薦：171 S Plus 評論量高，是 Costco 電腦椅分類裡很值得列入比較的款式。",
    "score": 87,
    "voltage": "椅子無電壓需求",
    "warranty": "依 Costco 好市多商品頁、品牌保固與退貨政策",
    "tags": [
      "Costco",
      "人體工學",
      "網布"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 6899,
      "currency": "TWD",
      "converted": 6899,
      "sourceUrl": "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/Ergoking-Mesh-Chair-171-S-Plus/p/132324",
      "sourceTitle": "Ergoking 171 S Plus 原商品頁",
      "evidenceSnippet": "2026-11-29 2026-11-29 Costco #132324父頁中英文主標明示Ergoking Mesh Chair 171 S Plus與6899含運，父頁未選色時的type=button不是可購證據；另逐一回到原頁直接連結的黑色132324-BLK、灰色132324-GRY，兩款主區均為8899減公開2000=6899含運。同一子SKU各自Offer URL／price6899／InStock、productCodePost同子SKU、可操作數量欄與主form type=submit加入購物車皆已核對，不採頁尾推薦按鈕或未選色父頁CTA。未點擊加入購物車。schema priceValidUntil為2026-12-05，僅保留為結構化報價欄位；頁面未明示公開折扣截止，未擅推12/05為促銷結束。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-11-29",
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
          "query": "site:reddit.com \"Ergoking 171 S Plus\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Ergoking%20171%20S%20Plus%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Ergoking 171 S Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Ergoking%20171%20S%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Ergoking 171 S Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Ergoking%20171%20S%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Ergoking 171 S Plus\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Ergoking%20171%20S%20Plus%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Ergoking 171 S Plus\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Ergoking%20171%20S%20Plus%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-costco-dps-insight",
    "category": "chair",
    "rank": 22,
    "budget": "value",
    "channel": "tw",
    "brand": "DPS",
    "model": "Insight #52851-BLKRED",
    "name": "Insight 電競椅 黑紅",
    "price": {
      "currency": "TWD",
      "amount": 4389,
      "converted": 4389,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h6a/hd8/384789238284318.jpg",
    "buyUrl": "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/True-Innovations-Insight-Gaming-Chair-Black-Red/p/1861987",
    "buyLabel": "Costco 好市多（當日價格／供貨待確認）",
    "specs": [
      "電競椅",
      "高度 116-126 公分",
      "重量：26.34公斤",
      "PU / 聚酯 / 金屬結構",
      "Costco 評價 4.8 / 13 則"
    ],
    "description": "偏好彈簧坐墊的支撐感，這款黑紅電競椅將獨立筒藏在座面內。頭枕與扶手可上下調整，椅背也能在後仰途中選定角度固定。",
    "descriptionSources": [
      "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/True-Innovations-Insight-Gaming-Chair-Black-Red/p/1861987"
    ],
    "pros": [
      "獨立筒坐墊提供支撐",
      "頭枕與扶手可上下調整"
    ],
    "cons": [
      "電競椅坐感不一定適合長工時",
      "尺寸與身形相容性需確認"
    ],
    "bestFor": "偏好電競椅包覆感、預算有限的人",
    "recommendation": "偏好獨立筒坐感可先試坐，確認扶手高度與座深是否合身。好市多原連結已轉往桌椅分類，請先確認黑紅款供貨與報價。",
    "score": 83,
    "voltage": "不適用；需確認身高、坐深、扶手與腰靠是否合身",
    "warranty": "依 Costco 好市多商品頁與品牌保固標示",
    "tags": [
      "Costco",
      "好市多",
      "電競椅",
      "平價",
      "包覆"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3389,
      "currency": "TWD",
      "converted": 3389,
      "sourceUrl": "https://radar.8890.tw/p/1861987",
      "sourceTitle": "好市價雷達｜好市多 #1861987 DPS Insight #52851-BLKRED 黑紅電競椅 價格走勢",
      "evidenceSnippet": "好市價雷達記錄好市多台灣 #1861987（DPS Insight #52851-BLKRED 黑紅電競椅）的官網最低價為 NT$3,389，日期為 2026-08-03。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "以同貨號、同色單件的歷史網購紀錄為準，當前供貨另查。好市多需會員資格，未計個人優惠、聯名卡及黑鑽會員回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"DPS Insight #52851-BLKRED\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22DPS%20Insight%20%2352851-BLKRED%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"DPS Insight #52851-BLKRED\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22DPS%20Insight%20%2352851-BLKRED%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"DPS Insight #52851-BLKRED\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22DPS%20Insight%20%2352851-BLKRED%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"DPS Insight #52851-BLKRED\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22DPS%20Insight%20%2352851-BLKRED%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"DPS Insight #52851-BLKRED\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22DPS%20Insight%20%2352851-BLKRED%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-costco-andaseat-phantom3-gray",
    "category": "chair",
    "rank": 23,
    "budget": "mid",
    "channel": "tw",
    "brand": "Anda Seat",
    "model": "PHANTOM 3 PRO Gray",
    "name": "PHANTOM 3 PRO 布面電競椅 灰",
    "price": {
      "currency": "TWD",
      "amount": 6599,
      "converted": 6599,
      "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
      "note": "好市多商品 #151433，PHANTOM 3 PRO Gray 單件含運 NT$6,599，需具好市多會員資格。未計聯名卡及黑鑽會員回饋。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hd2/h2a/344500471693342.jpg",
    "buyUrl": "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/Anda-Seat-Fabric-Gaming-Chair-Gray/p/151433",
    "buyLabel": "Costco 好市多",
    "specs": [
      "灰色布面電競椅，通路列材質為鋼、PVC、PU。",
      "尺寸：約長 58 x 寬 72 x 高 140 cm。",
      "重量：約 30 公斤。",
      "承重：最大約 100 公斤。",
      "椅背約 90 至 160 度可調，座高約 45.5 至 55.5 cm。扶手可升降、左右及前後調整，附磁吸頭枕與靠墊。"
    ],
    "description": "房間以灰色布沙發和木質書桌為主，可搭配這款灰色布面電競椅。整椅高約 140 公分，擺在窗邊時可先比對窗台與椅背高度。",
    "descriptionSources": [
      "https://www.costco.com.tw/Furniture-Kitchen/Furniture/Computer-Desk-Chair-Sets/Anda-Seat-Fabric-Gaming-Chair-Gray/p/151433"
    ],
    "pros": [
      "背靠角度可調，附頭枕與靠墊。",
      "扶手可調整高度及前後、左右位置。"
    ],
    "cons": [
      "整椅約 30 公斤，配送未附組裝。",
      "最低座高約 45.5 公分，先試坐確認腳掌能否平放。"
    ],
    "bestFor": "偏好電競椅包覆感、預算有限的人",
    "recommendation": "先量桌下淨寬能否容納約 72 公分寬的椅子，並預留椅背後仰的空間。通路列最大承重約 100 公斤，接近上限時可比較承重更高的款式。",
    "score": 84,
    "voltage": "手動調整，無需供電。",
    "warranty": "好市多台灣商品頁未明列保固期限，購買前請確認保固年限、零件及送修方式。",
    "tags": [
      "Costco",
      "好市多",
      "電競椅",
      "布面",
      "中價"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 5199,
      "currency": "TWD",
      "converted": 5199,
      "sourceUrl": "https://radar.8890.tw/p/151433",
      "sourceTitle": "好市價雷達｜好市多 #151433 Anda Seat PHANTOM 3 PRO 灰色布面電競椅 價格走勢",
      "evidenceSnippet": "好市價雷達記錄好市多台灣 #151433（Anda Seat PHANTOM 3 PRO 灰色布面電競椅）的官網最低價為 NT$5,199，日期為 2026-08-21。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "依好市多商品規格的 PHANTOM 3 PRO 及灰色布面對應品號，不跨顏色採計。好市多購買需會員資格，採公開網路標價，未計個人折價券、聯名卡或黑鑽會員回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Anda Seat PHANTOM 3 PRO Gray\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Anda%20Seat%20PHANTOM%203%20PRO%20Gray%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Anda Seat PHANTOM 3 PRO Gray\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Anda%20Seat%20PHANTOM%203%20PRO%20Gray%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Anda Seat PHANTOM 3 PRO Gray\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Anda%20Seat%20PHANTOM%203%20PRO%20Gray%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Anda Seat PHANTOM 3 PRO Gray\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Anda%20Seat%20PHANTOM%203%20PRO%20Gray%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Anda Seat PHANTOM 3 PRO Gray\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Anda%20Seat%20PHANTOM%203%20PRO%20Gray%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "好市多直送含配送，不含安裝或組裝，不送離島。樓層搬運限制及額外費用須先確認。"
    }
  },
  {
    "id": "chair-backbone-orca",
    "category": "chair",
    "rank": 24,
    "budget": "premium",
    "channel": "tw",
    "brand": "Backbone",
    "model": "Orca",
    "name": "Orca 人體工學椅",
    "price": {
      "currency": "TWD",
      "amount": 10800,
      "converted": 10800,
      "confidence": "2026-10-26 人工覆核同型號同版本來源與銷售狀態；價格適用條件及保留舊參考價的原因見註記與維護報告。"
    },
    "image": "https://cdn-general.cybassets.com/media/W1siZiIsIjExNTM0L3Byb2R1Y3RzLzY5MDYwMDU4LzE3ODMzMjQyNDJfMmUwZTM1MmFkMzk5YWMzYzE2YTMucG5nIl0sWyJwIiwidGh1bWIiLCI2MDB4NjAwIl1d.png?sha=b52c636bed7f1599",
    "buyUrl": "https://www.backbone.tw/products/orca",
    "buyLabel": "Backbone 台灣官方",
    "specs": [
      "全網布椅背與座面",
      "6 段椅背高度調整",
      "4 段傾仰鎖定",
      "3D 扶手與頭枕",
      "主動彈性網布腰靠",
      "可加購無段放鬆腳踏"
    ],
    "description": "椅背和座面都採網布，夏天坐著剪片也能保持通風。六段椅背高度搭配彈性腰靠，休息時可以從四段後仰角度中挑選。",
    "descriptionSources": ["https://www.backbone.tw/products/orca"],
    "pros": [
      "台灣官方現貨、三年主體保固",
      "全網布與多段支撐調整完整"
    ],
    "cons": [
      "價格高於入門網椅",
      "需自行組裝，扶手墊、氣壓棒與椅輪保固較短"
    ],
    "bestFor": "想要萬元級全網布、多段調整與台灣品牌售後的久坐使用者。",
    "recommendation": "2026 新品補充比較；支撐調整與三年主體保固完整，但建議先確認椅背、腰靠與座深是否符合身形。",
    "score": 87,
    "voltage": "不適用",
    "warranty": "椅款主體 3 年；扶手墊、氣壓棒、椅輪 2 年",
    "tags": [
      "2026新品",
      "全網布",
      "人體工學",
      "3D扶手",
      "官方通路"
    ],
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
      "checkedAt": "2026-07-24",
      "note": "Orca 為 Backbone 於 2026-07-06 發表的新品；已查官方商品頁、BigGo、FindPrice 與 LBJ，未找到同型號可公開重現且符合可信新品條件的歷史最低價，官方現價 NT$10,800 不直接視為歷史最低價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Backbone Orca\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Backbone%20Orca%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Backbone Orca\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Backbone%20Orca%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Backbone Orca\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Backbone%20Orca%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Backbone Orca\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Backbone%20Orca%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Backbone Orca\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Backbone%20Orca%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-irocks-t36",
    "category": "chair",
    "rank": 25,
    "budget": "value",
    "channel": "tw",
    "brand": "iRocks",
    "model": "T36",
    "name": "T36 人體工學椅",
    "price": {
      "currency": "TWD",
      "amount": 7290,
      "converted": 7290,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-13 iRocks T36 同規格原購買頁公開價 TWD 7,290，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/6a3bb7831f653f80a5328a3b/original.jpg?1782298499=&owner_id=58463ef36170691735790100",
    "buyUrl": "https://www.pcparty.com.tw/en/products/i-rocks-i-rocks-t36",
    "buyLabel": "PCPARTY",
    "specs": [
      "高彈力網眼編織布",
      "4D 可調扶手",
      "可調座深",
      "21° 三段傾仰",
      "Class 4 氣壓棒",
      "承重 113 kg"
    ],
    "description": "大腿較長或坐下常碰到膝窩，可沿滑軌前後移動泡棉座墊。4D 扶手能改變角度，椅背有三段後仰鎖定，背後還藏有掛鉤。",
    "descriptionSources": [
      "https://www.i-rocks.com.tw/web/about/news_in.jsp?lang=tw&np_no=NP1782875335452"
    ],
    "pros": [
      "台灣通路現貨、全椅兩年保固",
      "座深、扶手與傾仰調整在同價位帶完整"
    ],
    "cons": [
      "座面為泡棉而非全網布",
      "需自行組裝，購買前仍應確認坐深與扶手高度是否合身"
    ],
    "bestFor": "預算七千元內、需要可調座深與 4D 扶手的居家工作或遊戲使用者。",
    "recommendation": "2026 新品補充推薦；台灣現貨、兩年保固與調整機能具有競爭力，仍建議先確認椅身尺寸與自身坐姿需求。",
    "score": 88,
    "voltage": "不適用",
    "warranty": "正常使用全椅 2 年",
    "tags": [
      "2026新品",
      "台灣製造",
      "人體工學",
      "4D扶手",
      "可調座深"
    ],
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 5911,
      "currency": "TWD",
      "converted": 5911,
      "sourceUrl": "https://www.pcparty.com.tw/en/products/i-rocks-i-rocks-t36",
      "sourceTitle": "PCPARTY｜iRocks T36 人體工學椅，單寧藍、暮織灰、晨光綠",
      "evidenceSnippet": "PCPARTY 2026 年 10 月 31 日及 11 月 13 日的 T36 三個顏色均列 10 月 16 日至 11 月 16 日活動價 NT$5,911。單寧藍、暮織灰與晨光綠各有可售數量。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-12-31",
      "note": "僅計一張 T36 椅的公開價。會員價欄為空，另購安裝或配送服務未計。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"iRocks T36\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22iRocks%20T36%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"iRocks T36\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22iRocks%20T36%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"iRocks T36\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22iRocks%20T36%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"iRocks T36\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22iRocks%20T36%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"iRocks T36\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22iRocks%20T36%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-cougar-stryder",
    "category": "chair",
    "rank": 26,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "COUGAR",
    "model": "CGR-STD-BLB",
    "name": "STRYDER 高椅背可上掀扶手人體工學椅",
    "price": {
      "currency": "TWD",
      "amount": 6990,
      "converted": 6990,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-23 PChome 同CGR-STD-BLB公開價NT$6,990，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DQBJ0AA900JCVY5/000001_1785087796.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DQBJ0A-A900JCVY5",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "仿亞麻布料 / 多密度泡棉加大座墊 / 內建腰部支撐",
      "加寬可調式頭枕 / 可上掀扶手 / 搖擺與傾斜阻力調整",
      "TÜV 認證 Class 4 氣壓棒 / 靜音椅輪",
      "尺寸：寬 71 x 深 67.5 x 高 115 cm",
      "重量：15 kg",
      "承重：120 kg"
    ],
    "description": "書桌下方有抽屜、扶手容易卡住時，可將兩側扶手向上掀起再推入椅子。黑色仿亞麻高背椅配有加大泡棉坐墊及可調式頭枕。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DQBJ0A-A900JCVY5"],
    "pros": [
      "可上掀扶手方便貼近桌面或騰出空間",
      "120 kg 承重、加大座墊與可調頭枕適用身形範圍廣",
      "布面外觀較容易融入居家工作空間"
    ],
    "cons": [
      "泡棉與布面在炎熱環境的透氣性不如全網椅",
      "腰靠為內建曲面，缺少獨立高度或深度調整",
      "扶手只能上掀，沒有 3D／4D 精細調整"
    ],
    "bestFor": "預算七千元內、偏好寬座布面與可上掀扶手，且需在工作與娛樂間切換的使用者。",
    "recommendation": "入門布面高椅背補充推薦：尺寸、承重與上掀扶手具明確差異；久坐前仍建議實際確認座深、腰靠位置與布面散熱。",
    "score": 84,
    "voltage": "不適用",
    "warranty": "COUGAR 台灣電競椅機械組件、鋼骨、底座與布料 1 年；氣壓棒、五星椅腳與網材 2 年",
    "tags": [
      "布面",
      "高椅背",
      "上掀扶手",
      "120kg",
      "Class 4",
      "居家工作"
    ],
    "releaseDate": "2025-10",
    "historicalLow": {
      "status": "found",
      "amount": 4790,
      "currency": "TWD",
      "converted": 4790,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DQBJ0A-A900JCVY5",
      "sourceTitle": "Lowcast 比價趨勢：PChome COUGAR 美洲獅 STRYDER 高椅背 人體工學椅 可上掀扶手 黑色",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DQBJ0A-A900JCVY5 的 59 天價格記錄最低為 NT$4,790，2026-11-23 歷史點同額；當日原頁同款主商品公開價、可購動作及配送可重現，API Qty 2。",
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
          "query": "site:reddit.com \"COUGAR CGR-STD-BLB\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22COUGAR%20CGR-STD-BLB%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"COUGAR CGR-STD-BLB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22COUGAR%20CGR-STD-BLB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"COUGAR CGR-STD-BLB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22COUGAR%20CGR-STD-BLB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"COUGAR CGR-STD-BLB\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22COUGAR%20CGR-STD-BLB%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"COUGAR CGR-STD-BLB\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22COUGAR%20CGR-STD-BLB%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DQBJ0A-A900JCVY5",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "chair-sidiz-t50",
    "category": "chair",
    "rank": 27,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "SIDIZ",
    "model": "T50",
    "name": "T50 高階人體工學椅",
    "price": {
      "currency": "TWD",
      "amount": 8999,
      "converted": 8999,
      "confidence": "2026-12-22 核對原刊登供貨條件，金額保留為先前參考價",
      "basis": "retailer_current",
      "note": "原連結目前轉至 T50 二代，無法確認一代庫存。保留先前參考價，購買前請確認供貨及實際售價。",
      "retained": true
    },
    "image": "https://www.sidiz.com.tw/cdn/shop/files/SIDIZ_MOMO_T50_5_1200x1200.jpg?v=1699345664",
    "buyUrl": "https://www.sidiz.com.tw/products/sidiz-t50",
    "buyLabel": "SIDIZ 台灣（連結轉至二代）",
    "installation": {
      "status": "excluded",
      "note": "SIDIZ 台灣官方頁提供組裝說明，商品需自行組裝；已組裝商品會影響退貨權益，頁面未把到府組裝列入售價。"
    },
    "specs": [
      "網布椅背、布面泡棉座墊與 S 形背靠",
      "可調頭枕、腰靠、3D 扶手、座深與座墊傾角",
      "同步傾仰、多段後傾鎖定與後仰阻力調整",
      "尺寸：寬 73.5 x 深 48-55 x 高 116-131 cm",
      "承重：120 kg"
    ],
    "description": "習慣前傾寫字、往後靠著閱讀，原版 T50 可調座深與座墊傾角。同步傾仰機構搭配網布椅背、泡棉座面和 3D 扶手。",
    "descriptionSources": ["https://www.sidiz.com.tw/blogs/news/best-ergonomic-office-chairs-2026", "https://www.sidiz.com/pages/helpcenter"],
    "pros": [
      "頭枕、腰靠、扶手、座深與傾仰可調範圍完整",
      "網背搭配泡棉座墊，兼顧背部通風與坐墊支撐",
      "座墊傾角可調，便於切換閱讀和打字時的坐姿"
    ],
    "cons": [
      "座墊軟硬、腰靠位置與頭枕角度對身形差異敏感，建議先試坐",
      "需自行組裝，組裝後會影響退貨權益",
      "人工覆核找到少量 T50 座盤左右晃動與張力旋鈕回報，但只集中於 Reddit，未達跨兩站六位使用者門檻"
    ],
    "bestFor": "預算約一萬元，希望有完整座深、腰靠、扶手與同步傾仰調整，並願意先試坐確認身形適配的人。",
    "recommendation": "一代原購買頁已失效，購買前請確認型號、供貨和保固。建議到門市試坐，確認座墊、腰靠、頭枕與後仰張力是否合適。",
    "score": 88,
    "voltage": "非電器；市電不適用",
    "warranty": "SIDIZ 台灣官方／官方旗艦店標示五年原廠保固，實際涵蓋零件依保固條款",
    "tags": [
      "人體工學椅",
      "3D扶手",
      "座深調整",
      "同步傾仰",
      "120kg",
      "韓國品牌"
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
      "checkedAt": "2026-08-20",
      "note": "已查 SIDIZ 台灣官方商城、官方蝦皮旗艦店、PChome、momo 活動資料與 exact-model 價格搜尋；搜尋到的優惠價缺乏可重現的活動日期或涉及平台即時折扣，未採為可信歷史最低價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SIDIZ T50\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SIDIZ%20T50%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SIDIZ T50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SIDIZ%20T50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SIDIZ T50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SIDIZ%20T50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SIDIZ T50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SIDIZ%20T50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SIDIZ T50\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SIDIZ%20T50%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "chair-razer-iskur-v2-newgen",
    "category": "chair",
    "rank": 31,
    "budget": "premium",
    "channel": "tw",
    "brand": "Razer",
    "model": "Iskur V2 NewGen",
    "name": "Iskur V2 NewGen 人體工學電競椅（黑色 RZ38-04900800-R3CA）",
    "price": {
      "currency": "TWD",
      "amount": 20990,
      "converted": 20990,
      "basis": "retailer_current",
      "confidence": "PCPARTY 2026-09-06 exact 黑色自行安裝版公開價 NT$20,990；頁面黑色選项 quantity 5、價格 20,990；未扣券、回饋或贈品價值"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/698440eaaf86b2249a0dc975/original.jpg?1770275049=&owner_id=58463ef36170691735790100",
    "buyUrl": "https://www.pcparty.com.tw/products/razer-iskur-v2-newgen-gaming-chair",
    "buyLabel": "PCPARTY",
    "installation": {
      "status": "excluded",
      "note": "此價格為黑色完整電競椅自行安裝版；需自行組裝。樓層搬運、特殊地區配送與到府安裝費用須向通路另行確認。"
    },
    "specs": [
      "類型：Iskur V2 NewGen 完整電競椅；黑色料號 RZ38-04900800-R3CA（非 V2 X NewGen）",
      "使用者：建議身高 160–200 cm；最大承重 136 kg",
      "表面／坐墊：第 2 代 Razer EPU 皮革與 CoolTouch 技術；雙密度冷固化泡棉",
      "腰部支撐：Razer HyperFlex 動態腰靠，可調高低與前後；記憶泡棉頭枕",
      "扶手／傾斜：4D 扶手；最大後躺 152°、多段傾斜機構",
      "框架／腳輪：鋼製框架、5 爪粉烤鋼製基座、6 cm PU 腳輪、4 級氣壓棒",
      "座墊：深 45 cm；寬 40 cm、含兩側 53 cm；靠背高 85 × 寬 54 cm",
      "整體約略尺寸：寬 68 × 長 70 × 高 130–140 cm（依通路原軸序）",
      "重量：27.6 kg；此為商品重量，未使用 88×69×37 cm 包裝尺寸",
      "隨附：記憶泡棉頭枕與自行組裝所需椅身組件；贈品依通路活動，不折抵參考價"
    ],
    "description": "玩遊戲常隨畫面左右移動身體，可用 HyperFlex 動態腰靠調整高低與深淺。黑色 NewGen 款配有 4D 扶手和記憶泡棉頭枕。",
    "descriptionSources": ["https://www.pcparty.com.tw/products/razer-iskur-v2-newgen-gaming-chair"],
    "pros": [
      "腰靠可隨姿勢動作並細調高低／前後",
      "4D 扶手與 152° 後躺，調整項目完整",
      "台灣可信新品通路與 3 年保固資訊"
    ],
    "cons": [
      "27.6 kg 搬運與組裝需預留空間",
      "皮革體感及腰靠適配因人而異，應先試坐",
      "新款長期使用者回報仍少"
    ],
    "bestFor": "希望使用動態腰靠、可調扶手並接受皮革坐感的工作與遊戲使用者。",
    "recommendation": "NewGen更新表面材料與坐墊，可與Iskur V2比較試坐；先確認身形、座深、桌下扶手高度與組裝條件。",
    "score": 87,
    "voltage": "非電器，無需供電",
    "warranty": "台灣PCPARTY exact-model 頁明列3年保固並連至捷元在地售後；正常磨耗與人為損壞依原廠條款",
    "tags": [
      "電競椅",
      "動態腰靠",
      "4D 扶手",
      "136kg",
      "NewGen"
    ],
    "releaseDate": "2026",
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-06",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"Iskur V2 NewGen\" (問題 OR 故障 OR 缺點 OR 心得)",
          "queryUrl": "https://www.bing.com/search?q=site%3Amobile01.com%20%22Iskur%20V2%20NewGen%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%BC%BA%E9%BB%9E%20OR%20%E5%BF%83%E5%BE%97)"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"Iskur V2 NewGen\" (problem OR issue OR defect OR failure OR uncomfortable)",
          "queryUrl": "https://www.bing.com/search?q=site%3Areddit.com%20%22Iskur%20V2%20NewGen%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure%20OR%20uncomfortable)"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"Iskur V2 NewGen\"",
          "queryUrl": "https://www.bing.com/search?q=site%3Areddit.com%20%22Iskur%20V2%20NewGen%22"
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
      "checkedAt": "2026-09-06",
      "note": "已查黑色 RZ38-04900800-R3CA／Iskur V2 NewGen 的歷史價搜尋、飛比與 FindPrice，再核對 PCPARTY 公開現價；比價索引中的 20,920–20,990 為當下不同通路／顏色報價，沒有可信附日期的歷史最低原頁。排除較便宜的 V2 X NewGen、原 V2、贈品價值與個人折扣，不把 20,990 現價推作史低。"
    }
  },
  {
    "id": "chair-sidiz-t50-2nd",
    "category": "chair",
    "brand": "SIDIZ",
    "model": "T51HLDA0KT-5F6ABK",
    "name": "T50 二代 人體工學椅（黑框黑座）",
    "rank": 29,
    "budget": "mid",
    "channel": "tw",
    "score": 87,
    "price": {
      "currency": "TWD",
      "amount": 9999,
      "converted": 9999,
      "basis": "retailer_current",
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 SIDIZ T51HLDA0KT-5F6ABK 同規格原購買頁公開價 TWD 9,999，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。"
    },
    "installation": {
      "status": "not_stated",
      "note": "商品需組裝；本島配送與組裝是否含於報價未明，請依官店訂單選項確認。官頁明示外島不提供配送或安裝，需本島地址。"
    },
    "image": "https://www.sidiz.com.tw/cdn/shop/files/IG__45_1296x.png?v=1787216617",
    "buyUrl": "https://www.sidiz.com.tw/products/t50-2nd?variant=46548627980484",
    "buyLabel": "SIDIZ 台灣官方網站（黑框黑座）",
    "specs": [
      "類型：T50 二代完整人體工學椅，黑框黑座T51HLDA0KT-5F6ABK",
      "椅背／座面：Airflex透氣網背；Scooping高密度泡棉座墊，Hybrid可拆換結構；網座需另購",
      "腰靠：新寬幅柔性支撐墊，高度與深度可調；不以官方宣傳保證改善個人疼痛",
      "頭枕／扶手：310mm寬網布頭枕、可調高度角度；4D扶手含高度／前後／角度／寬度，較舊代基礎高度增加25mm",
      "傾仰：同步傾仰，5段範圍調節、約105–130度及張力調節；官方FAQ明示不提供後仰固定鎖定",
      "機身尺寸：官方示意寬69（±1）×深58–64×高113.5–120.5 cm；總高圖另註+5.5cm調節量，保留原圖標示",
      "座面／承重：座高44–51cm、座深51.5–57cm、座寬52.5cm；最大承重125kg",
      "重量：約17.6kg；原廠註明尺寸可能±20mm、重量±1kg，依部位及量法不同",
      "維護／配件：二代泡棉與網布座墊可另購替換；依產品組裝指南安裝，先清潔椅輪與滑動部位",
      "售後／配送：官方5年服務，但椅墊／椅套／網布等耗材為付費保固；外島不配送／安裝"
    ],
    "description": "喜歡網背透氣與泡棉坐墊的包覆感，T50 二代黑框款可調腰靠高度及深度。4D 扶手能改變寬窄，想換網座可另購。",
    "descriptionSources": ["https://www.sidiz.com.tw/products/t50-2nd?variant=46548627980484"],
    "pros": [
      "新腰靠、310mm網布頭枕及4D扶手",
      "二代座墊結構可替換、官方有在台門市試坐",
      "官店完整SKU可購，5年服務邊界可查"
    ],
    "cons": [
      "沒有後仰固定鎖定，不適合一定要固定躺角的人",
      "網布／椅墊等耗材為付費範圍，不等於五年全件免費",
      "需組裝且外島不配送；總寬69cm應確認桌腳與房間空間"
    ],
    "bestFor": "想試新腰靠與寬頭枕、可到門市試坐並接受泡棉座面及傾仰回彈的辦公使用者。",
    "recommendation": "T50直接後繼參考；先在門市比較泡棉與AIR、確認座高腳掌支撐及腰靠位置，再決定是否由一代升級，無後仰鎖定須先接受。",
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
      "note": "已讀官店exact黑色T51HLDA0KT-5F6ABK現價、FindPrice二代價格搜尋及momo候選；momo8999／9999混舊代五色與改寫標題，未封閉黑色二代SKU；比價僅現價無可重現時間軸，不當史低。"
    },
    "voltage": "非電器，手動機構與氣壓升降，無需供電。",
    "warranty": "台灣官方自購買日起5年保固服務；椅墊、椅套、網布等消耗品屬付費範圍，依官方條款與購買憑證。",
    "tags": [
      "辦公",
      "T50第二代",
      "泡棉座",
      "4D扶手",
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
          "query": "site:reddit.com \"T51HLDA0KT-5F6ABK\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22T51HLDA0KT-5F6ABK%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"T51HLDA0KT-5F6ABK\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22T51HLDA0KT-5F6ABK%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        }
      ]
    }
  },
  {
    "id": "chair-sidiz-t50-air-2nd",
    "category": "chair",
    "brand": "SIDIZ",
    "model": "T53HLDA0KT-5H6BBK",
    "name": "T50 AIR 二代 人體工學椅（黑框黑座）",
    "rank": 30,
    "budget": "mid",
    "channel": "tw",
    "score": 88,
    "price": {
      "currency": "TWD",
      "amount": 10999,
      "converted": 10999,
      "basis": "retailer_current",
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 SIDIZ T53HLDA0KT-5H6BBK 同規格原購買頁公開價 TWD 10,999，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。"
    },
    "installation": {
      "status": "not_stated",
      "note": "商品需組裝；本島配送與組裝是否含於報價未明，請依官店訂單選項確認。官頁明示外島不提供配送或安裝，需本島地址。"
    },
    "image": "https://www.sidiz.com.tw/cdn/shop/files/IG_AIR_45_1296x.png?v=1787281078",
    "buyUrl": "https://www.sidiz.com.tw/products/t50-air-2nd?variant=46552049778884",
    "buyLabel": "SIDIZ 台灣官方網站（黑框黑座）",
    "specs": [
      "類型：T50 AIR 二代完整人體工學椅，黑框黑座T53HLDA0KT-5H6BBK",
      "椅背／座面：Airflex透氣網背；全網布座面、附椅套的Hybrid雙座墊系統",
      "腰靠：新寬幅柔性支撐墊，高度與深度可調；不以官方宣傳保證改善個人疼痛",
      "頭枕／扶手：310mm寬網布頭枕、可調高度角度；4D扶手含高度／前後／角度／寬度，較舊代基礎高度增加25mm",
      "傾仰：同步傾仰，5段範圍調節、約105–130度及張力調節；官方FAQ明示不提供後仰固定鎖定",
      "機身尺寸：官方示意寬69（±1）×深58–64×高113.5–120.5 cm；總高圖另註+5.5cm調節量，保留原圖標示",
      "座面／承重：座高44–51cm、座深51.5–57cm、座寬52.5cm；最大承重125kg",
      "重量：約17.6kg；原廠註明尺寸可能±20mm、重量±1kg，依部位及量法不同",
      "維護／配件：二代泡棉與網布座墊可另購替換；依產品組裝指南安裝，先清潔椅輪與滑動部位",
      "售後／配送：官方5年服務，但椅墊／椅套／網布等耗材為付費保固；外島不配送／安裝"
    ],
    "description": "偏好全網布坐感，T50 AIR 二代的座面和椅背都能透氣，另附椅套。同步傾仰可調五段活動範圍，無法固定在單一後仰角度。",
    "descriptionSources": ["https://www.sidiz.com.tw/products/t50-air-2nd?variant=46552049778884"],
    "pros": [
      "新腰靠、310mm網布頭枕及4D扶手",
      "二代座墊結構可替換、官方有在台門市試坐",
      "官店完整SKU可購，5年服務邊界可查"
    ],
    "cons": [
      "沒有後仰固定鎖定，不適合一定要固定躺角的人",
      "網布／椅墊等耗材為付費範圍，不等於五年全件免費",
      "需組裝且外島不配送；總寬69cm應確認桌腳與房間空間"
    ],
    "bestFor": "想試新腰靠與寬頭枕、可到門市試坐並接受全網座面及傾仰回彈的辦公使用者。",
    "recommendation": "T50直接後繼參考；先在門市比較泡棉與AIR、確認座高腳掌支撐及腰靠位置，再決定是否由一代升級，無後仰鎖定須先接受。",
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
      "note": "已讀官店exact黑色T53HLDA0KT-5H6BBK現價、FindPrice二代價格搜尋及momo候選；momo8999／9999混舊代五色與改寫標題，未封閉黑色二代SKU；比價僅現價無可重現時間軸，不當史低。"
    },
    "voltage": "非電器，手動機構與氣壓升降，無需供電。",
    "warranty": "台灣官方自購買日起5年保固服務；椅墊、椅套、網布等消耗品屬付費範圍，依官方條款與購買憑證。",
    "tags": [
      "辦公",
      "T50第二代",
      "全網座",
      "4D扶手",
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
          "query": "site:reddit.com \"T53HLDA0KT-5H6BBK\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22T53HLDA0KT-5H6BBK%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"T53HLDA0KT-5H6BBK\" (problem OR issue OR failure OR 問題 OR 故障)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22T53HLDA0KT-5H6BBK%22%20%28problem%20OR%20issue%20OR%20failure%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%29"
        }
      ]
    }
  },
  {
    "id": "chair-razer-iskur-v2-x-newgen",
    "category": "chair",
    "brand": "Razer",
    "model": "Iskur V2 X NewGen",
    "name": "Iskur V2 X NewGen 電競椅（黑綠 RZ38-05310700-R3CA）",
    "rank": 32,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 11990,
      "converted": 11990,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對PC PARTY主商品、單件報價與訂購條件",
      "note": "選「綠色(自行安裝)」黑綠 RZ38-05310700-R3CA，單椅 NT$11,990。宅配週末和國定假日不配送，下單前確認到貨日。"
    },
    "installation": {
      "status": "excluded",
      "note": "售價不含組裝，台中與高雄部分區域可加購組裝後配送，依區域另加 NT$600 或 NT$800。"
    },
    "image": "https://assets2.razerzone.com/images/pnx.assets/85adb4156fe1e644ec95dc01cae918f6/iskur-v2-x-newgen-features-at-a-glance.webp",
    "buyUrl": "https://www.pcparty.com.tw/products/razer-iskur-v2-x-newgen-gaming-chair",
    "buyLabel": "PC PARTY",
    "specs": [
      "類型：完整電競椅，黑綠 RZ38-05310700-R3CA，Iskur V2 X NewGen",
      "椅面：第二代 EPU 皮革，CoolTouch 表面，高密度冷固化泡棉坐墊",
      "腰靠：固定內置支撐，2D 扶手，坐背最多後仰 152°，沒有獨立頭枕",
      "承重：最多 136 kg。台灣原廠 FAQ 建議身高 160–200 cm，海外支援表列 160–190 cm，接近上限建議先試坐",
      "尺寸：PC PARTY 列整椅寬約 70 cm、長約 70 cm、高約 130 至 140 cm，椅背寬 54 × 高 85 cm。與先前通路總高 126 至 136 cm 有落差，購前宜量實物",
      "重量：PC PARTY 同料號規格列成品約 27.6 kg",
      "保固：台灣原廠機械結構和活動零件保固 3 年，不含正常磨損"
    ],
    "description": "喜歡固定式腰部支撐、不常調整腰枕，可選黑綠色 X NewGen 電競椅。配有 2D 扶手與 CoolTouch 表層，未附獨立頭枕。",
    "descriptionSources": [
      "https://www.razer.com/tw-zh/gaming-chairs/razer-iskur-v2-x-newgen",
      "https://www.pcparty.com.tw/products/razer-iskur-v2-x-newgen-gaming-chair"
    ],
    "pros": [
      "固定腰部支撐與 152° 椅背角度",
      "黑綠版同型台灣供貨及三年機構保固可查",
      "2D 扶手可提供基本桌高配合"
    ],
    "cons": [
      "腰靠為固定形狀，需親身比對腰部落點",
      "通路總高標法有落差，桌下及搬運空間須先量",
      "約 27.6 kg 且需自行組裝"
    ],
    "bestFor": "能先試坐並核實桌面淨空、需要皮面電競椅及固定腰靠的使用者。",
    "recommendation": "先量座深、桌下高度與搬運動線。需要腰靠多向調節可另外比較同系列 Iskur V2 NewGen。",
    "releaseDate": "2026",
    "historicalLow": {
      "status": "found",
      "amount": 11990,
      "currency": "TWD",
      "converted": 11990,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DQBJ6Z-A900K1MUE",
      "sourceTitle": "Lowcast 比價趨勢：PChome RAZER 雷蛇 Iskur V2 X NewGen 電競椅 黑綠色",
      "evidenceSnippet": "Lowcast 同一刊登 DQBJ6Z-A900K1MUE 於 2026-11-16 收盤價為 NT$11,990。當日 PChome 同 SKU 公開價格同值，API Qty 1。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-17",
      "note": "同型號新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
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
          "query": "\"Iskur V2 X NewGen\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22Iskur%20V2%20X%20NewGen%22%20site%3Amobile01.com"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"Iskur V2 X NewGen\" site:ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22Iskur%20V2%20X%20NewGen%22%20site%3Aptt.cc"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "\"Iskur V2 X NewGen\" site:dcard.tw",
          "queryUrl": "https://www.google.com/search?q=%22Iskur%20V2%20X%20NewGen%22%20site%3Adcard.tw"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"Iskur V2 X NewGen\" site:reddit.com",
          "queryUrl": "https://www.google.com/search?q=%22Iskur%20V2%20X%20NewGen%22%20site%3Areddit.com"
        }
      ]
    },
    "score": 84,
    "voltage": "無需供電，座椅以機械方式手動調整",
    "warranty": "台灣原廠機械結構與活動零件保固 3 年，不含正常磨損。保留發票並經原購買通路核對送修。",
    "tags": [
      "電競椅",
      "內置腰靠",
      "2D 扶手",
      "136kg",
      "自行組裝",
      "台灣通路"
    ]
  },
  {
    "id": "chair-razer-soma-chroma",
    "category": "chair",
    "brand": "Razer",
    "model": "Soma Chroma",
    "name": "Soma Chroma RGB 電競椅（黑色 RZ38-04260100-R3CA）",
    "rank": 33,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 16461,
      "converted": 16461,
      "basis": "retailer_current",
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome Soma Chroma 品號公開折扣價 NT$16,461。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "installation": {
      "status": "excluded",
      "note": "同料號 PC PARTY 標明自行安裝，PChome 商品採廠商宅配。下單前先確認搬運樓層與有無加購組裝。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DCBT0KA900KA99K/000001_1785405854.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCBT0K-A900KA99K",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "類型：完整 RGB 電競椅，黑色 RZ38-04260100-R3CA",
      "椅面：布料與雙密度冷固化泡棉坐墊，鋼製骨架及五星底座",
      "腰靠：固定弧形支撐，2D 扶手，椅背最大後仰 155°",
      "承重：原廠最多 150 kg，建議身高 160–200 cm",
      "尺寸：寬 67 × 深 71.5 × 高 125–135 cm，坐高 41–51 cm，座深 47 cm",
      "重量：整椅約 24.5 kg",
      "燈效：Chroma RGB，可經 2.4 GHz USB 接收器連接電腦或以 Bluetooth LE 連接手機控制",
      "保固：台灣通路標示機構三年，電子零件兩年，除外項目依保固條款"
    ],
    "description": "想讓直播背景也有彩色燈效，這款黑色布面電競椅可從電腦或手機控制 Chroma RGB。雙密度泡棉座墊搭配可後仰的椅背。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DCBT0K-A900KA99K"
    ],
    "pros": [
      "固定弧形腰靠與最大 155° 後仰",
      "台灣官網明示 150 kg 最大承重與座面尺寸",
      "燈光可在椅上面板調整，另支援 Synapse"
    ],
    "cons": [
      "腰靠固定、2D 扶手的調整幅度較有限",
      "燈效所需行動電源、變壓器與延長線另購",
      "亮面螢幕可能反射椅上燈光，整椅約 24.5 kg"
    ],
    "bestFor": "重視 Chroma RGB 整套燈效、可先試坐固定腰靠並有足夠桌下與搬運空間的使用者。",
    "recommendation": "先量座深與桌下高度。使用亮面螢幕或常玩暗場遊戲時，可先從較低燈光亮度測試反射。",
    "releaseDate": "2026-06",
    "historicalLow": {
      "status": "found",
      "amount": 15861,
      "currency": "TWD",
      "converted": 15861,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCBT0K-A900KA99K",
      "sourceTitle": "Razer Soma Chroma 原商品頁",
      "evidenceSnippet": "2026-12-13 原商品主標題：Soma Chroma RGB電競椅(RZ38-04260100-R3CA)；PChome DCBT0K-A900KA99K 原商品主區、完整型號／選定版本及可用購買動作已與同一 SKU API 互證，API Qty 10；採公開價 NT$15,861。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-13",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-11-17",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"Razer\" \"Soma Chroma\" \"chair\"",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Razer%22%20%22Soma%20Chroma%22%20%22chair%22"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"Razer\" \"Soma Chroma\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Razer%22%20%22Soma%20Chroma%22"
        },
        {
          "platform": "Razer Insider",
          "targetHost": "insider.razer.com",
          "query": "site:insider.razer.com \"Soma Chroma\" chair",
          "queryUrl": "https://www.google.com/search?q=site%3Ainsider.razer.com%20%22Soma%20Chroma%22%20chair"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"Soma Chroma\" Razer",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22Soma%20Chroma%22%20Razer"
        }
      ]
    },
    "score": 85,
    "voltage": "座椅機構手動調整。燈效由 USB-C PD 2.0 以上、20 W 以上供電。若用行動電源，原廠另要求至少 20,000 mAh。電源與延長線未隨附，市電變壓器須自行確認台灣 110 V／60 Hz 相容。",
    "warranty": "PChome 台灣同料號商品圖列機構三年、電子零件兩年，正常磨損與外觀損傷依保固條款排除。保留發票經原購買通路確認捷元送修。",
    "tags": [
      "電競椅",
      "Chroma RGB",
      "固定腰靠",
      "2D 扶手",
      "150kg",
      "自行組裝",
      "台灣通路"
    ]
  },
{
  "id": "chair-irocks-t27-neo",
  "category": "chair",
  "brand": "iRocks",
  "model": "T27 NEO",
  "name": "T27 NEO 雲岩網人體工學辦公椅（黑色無腳托款）",
  "rank": 34,
  "topPick": false,
  "budget": "mid",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 15500,
    "converted": 15500,
    "basis": "retailer_current",
    "confidence": "2027-01-02 瀏覽器核對 momo 15956505 黑色單椅與出貨資訊",
    "note": "黑色無腳托款，廠商宅配。查核時頁面列庫存低於 5 組，訂單確認後預計 2027 年 1 月 4 日出貨，實際交期依賣場確認。未扣個人折價券或刷卡回饋。"
  },
  "image": "https://i3.momoshop.com.tw/1795684905/goodsimg/0015/956/505/15956505_R_m.webp",
  "buyUrl": "https://www.momoshop.com.tw/product/15956505",
  "buyLabel": "momo 購物網",
  "installation": {
    "status": "excluded",
    "note": "需自行組裝，先確認包裝內零件齊全。配送到一樓或有電梯樓層，無電梯搬運及另請組裝的費用須先詢問。"
  },
  "specs": [
    "黑色無腳托人體工學辦公椅，雲岩編織網椅背搭配高密度泡棉坐墊。",
    "線控底盤可調座高、座深與後仰，五段後仰最大 28 度。",
    "四段升降椅背含衣架，三段腰靠、4D 頭枕、雙軸後收扶手，鋁合金五星椅腳與 65 mm PU 椅輪。",
    "尺寸：椅腳寬約 74 cm，整椅高約 103–141 cm。座寬約 56 cm，座深約 44–49 cm，座高約 44–53 cm，扶手離地約 67.5–87.5 cm。",
    "承重：125 kg"
  ],
  "description": "在家辦公想讓椅背透氣、坐墊有厚度，可用座側線控調整座深與後仰。雙軸扶手能往後收，這款沒有腿托。",
  "descriptionSources": [
    "https://www.i-rocks.com.tw/web/about/news_in.jsp?lang=tw&np_no=NP1795775752993",
    "https://img.yec.tw/zp/MerchandiseSpec/F1C8FAFE08-SP-23990176.jpg",
    "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12377429"
  ],
  "pros": [
    "網背搭配泡棉坐墊，背部透氣，坐面有緩衝。",
    "座側集中調整高度、深度與後仰，換坐姿時容易操作。",
    "扶手可往後收，靠近桌緣打字時能騰出空間。"
  ],
  "cons": [
    "沒有 T27S NEO 的隱藏式腿托。",
    "新版改用較大的後仰角度，習慣椅背前傾的人應先試坐。",
    "椅腳寬約 74 公分，狹窄桌下要先量淨寬。"
  ],
  "bestFor": "在書桌前交替打字與後仰閱讀，偏好透氣網背和泡棉坐墊的人。",
  "recommendation": "先試坐最低 44 公分的座高，確認雙腳能平放，調整座深後膝窩仍有空間。桌下有抽屜的話，再量扶手能否推進桌下。需要腿托可另看 T27S NEO。",
  "score": 87,
  "voltage": "無需供電，座椅採機械式線控調整。",
  "warranty": "台灣製造，正常使用全椅保固 2 年。請保留購買憑證並依原廠條款申請。",
  "tags": [
    "人體工學",
    "辦公椅",
    "網背",
    "泡棉坐墊",
    "後收扶手",
    "無腳托"
  ],
  "releaseDate": "2026-12",
  "historicalLow": {
    "status": "found",
    "amount": 14725,
    "currency": "TWD",
    "converted": 14725,
    "sourceUrl": "https://price.shhwa.cc/product/momo/15956505",
    "sourceTitle": "i-Rocks T27 NEO 雲岩網 人體工學椅 最低價・價格走勢｜momo比價",
    "evidenceSnippet": "Lowcast 的 momo 品號 15956505 為 i-Rocks T27 NEO 雲岩網坐墊款，兩筆歷史公開報價依序為 2026 年 11 月 30 日 14,800 元和 12 月 4 日 14,725 元。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2027-01-02",
    "note": "採 2026 年 12 月 4 日同品號的歷史報價，僅有兩天紀錄。價格追蹤頁標示舊報價已過期，無法保證能再買到。未用售完賣場、個人折價券或刷卡回饋計價。"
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
        "query": "site:mobile01.com \"T27 NEO\" iRocks",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22T27%20NEO%22%20iRocks"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"T27 NEO\" iRocks",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22T27%20NEO%22%20iRocks"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"T27 NEO\" iRocks",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22T27%20NEO%22%20iRocks"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"T27 NEO\" iRocks",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22T27%20NEO%22%20iRocks"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"T27 NEO\" (瑕疵 OR 問題 OR 故障 OR 異音 OR defect)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22T27%20NEO%22%20(%E7%91%95%E7%96%B5%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%95%B0%E9%9F%B3%20OR%20defect)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"T27 NEO\" (瑕疵 OR 問題 OR 故障 OR 異音 OR defect)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22T27%20NEO%22%20(%E7%91%95%E7%96%B5%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%95%B0%E9%9F%B3%20OR%20defect)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"T27 NEO\" (瑕疵 OR 問題 OR 故障 OR 異音 OR defect)",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22T27%20NEO%22%20(%E7%91%95%E7%96%B5%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%95%B0%E9%9F%B3%20OR%20defect)"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"T27 NEO\" (瑕疵 OR 問題 OR 故障 OR 異音 OR defect)",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22T27%20NEO%22%20(%E7%91%95%E7%96%B5%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%95%B0%E9%9F%B3%20OR%20defect)"
      }
    ]
  }
},
{
  "id": "chair-irocks-t27s-neo",
  "category": "chair",
  "brand": "iRocks",
  "model": "T27S NEO",
  "name": "T27S NEO 黑色雲岩網人體工學辦公椅（含腿托）",
  "rank": 35,
  "topPick": false,
  "budget": "premium",
  "channel": "tw",
  "installation": {
    "status": "not_stated",
    "note": "產品需自行組裝，通路未明示含安裝。無電梯搬運、樓層配送及組裝費用請先詢問。"
  },
  "specs": [
    "黑色台灣製人體工學辦公椅，雲岩網布椅背搭配高密度泡棉坐墊，附伸縮式鋁合金腿托及椅背衣架。",
    "線控底盤可調椅高、座深及椅背後仰。椅背四段升降、五段後仰鎖定，最大後仰 28 度。",
    "三段可調腰靠、4D 頭枕、雙軸後收扶手、鋁合金五星椅腳及 65 mm PU 椅輪。",
    "尺寸：整椅高約 103–141 cm，椅腳寬約 74 cm，座面離地約 44–53 cm，坐墊寬約 56 cm、深約 44–49 cm。",
    "承重：全椅 125 kg，腿托上限 25 kg。"
  ],
  "description": "居家辦公午休時，可把扶手往後收，後仰椅背再拉出腿托。網布椅背搭配泡棉坐墊，腿托限重 25 公斤。",
  "descriptionSources": [
    "https://www.i-rocks.com.tw/web/about/news_in.jsp?lang=tw&np_no=NP1795775752993",
    "https://www.pcparty.com.tw/zh-hant/products/i-rocks-t27s-neo",
    "https://img.yec.tw/zp/MerchandiseSpec/E922F316A9-SP-23981024.jpg"
  ],
  "pros": [
    "可分別調座深、腰靠及頭枕，便於找到打字和閱讀的支撐位置。",
    "腿托藏在座墊下，工作時能收起來，午休再伸展小腿。",
    "扶手能向後收折，靠近桌緣時較容易調整空間。"
  ],
  "cons": [
    "坐墊用泡棉，喜歡全網座透氣感的人宜先試坐。",
    "腿托只供承托小腿，展開時要預留前方空間，後仰時也要留意牆距。",
    "椅腳約寬 74 公分，小桌下方須先量好兩側淨寬。"
  ],
  "bestFor": "在家辦公兼午休，想保留透氣椅背並偏好泡棉坐墊與收納式腿托的人。",
  "recommendation": "需要午休腿托才選 T27S NEO。先試坐最低座高約 44 公分能否讓雙腳踩地，座深調短後也要確認膝後有空隙。腿托上限 25 公斤，不可當踏板。",
  "releaseDate": "2026-12",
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
    "checkedAt": "2027-01-02",
    "note": "原價屋同頁分列 T27 NEO 及 T27S NEO，15,500 元為無腿托款。BigGo 與飛比未取得有日期、可核對單件條件的同款低價紀錄，現售價不作史低。"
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
        "query": "site:mobile01.com \"T27S NEO\" iRocks (問題 OR 故障 OR 災情 OR 開箱)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22T27S%20NEO%22%20iRocks%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E9%96%8B%E7%AE%B1)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"T27S NEO\" iRocks (故障 OR 問題 OR 災情 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22T27S%20NEO%22%20iRocks%20(%E6%95%85%E9%9A%9C%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E7%81%BD%E6%83%85%20OR%20%E5%BF%83%E5%BE%97)"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"T27S NEO\" iRocks",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22T27S%20NEO%22%20iRocks"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"T27S NEO\" iRocks chair",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22T27S%20NEO%22%20iRocks%20chair"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"T27S NEO\" after:2026-11-26",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22T27S%20NEO%22%20after%3A2026-11-26"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"T27S NEO\" after:2026-11-26",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22T27S%20NEO%22%20after%3A2026-11-26"
      }
    ]
  },
  "score": 87,
  "voltage": "手動調整，無需供電。",
  "warranty": "台灣製造，正常使用全椅保固 2 年，購買後保留發票並向通路確認維修收送方式。",
  "tags": [
    "人體工學",
    "辦公椅",
    "可調座深",
    "泡棉坐墊",
    "隱藏式腿托",
    "台灣製造"
  ],
  "buyUrl": "https://www.pcparty.com.tw/zh-hant/products/i-rocks-t27s-neo",
  "buyLabel": "PC PARTY",
  "image": "https://img.shoplineapp.com/media/image_clips/6b33871610809000138713f7/original.jpg?1798539029=&owner_id=58463ef36170691735790100",
  "price": {
    "amount": 16625,
    "currency": "TWD",
    "converted": 16625,
    "basis": "retailer_current",
    "confidence": "2027-01-02 PC PARTY 黑色單件售價與庫存核對",
    "note": "黑色含腿托單椅，通路列宅配及門市取貨，未承諾確切出貨日。配送範圍及到貨時間請洽通路。"
  }
}
]);
})();
