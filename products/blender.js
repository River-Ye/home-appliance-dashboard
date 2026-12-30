(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("blender", [
  {
    "id": "blender-vitamix-a3500i",
    "category": "blender",
    "rank": 2,
    "budget": "premium",
    "channel": "tw",
    "brand": "Vitamix",
    "model": "A3500i",
    "name": "Ascent 領航者全食物調理機",
    "price": {
      "currency": "TWD",
      "amount": 39800,
      "converted": 39800,
      "confidence": "2026-11-14 核對原商品公開價及同型供貨條件",
      "basis": "retailer_current",
      "note": "PChome 原商品主區及 SKU DMAYE8-A900BKOKK 公開價格 NT$39,800。API Qty 3，以通路配送、安裝條件為準。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAYE8A900BKOKK/000001_1782889462.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAYE8-A900BKOKK",
    "buyLabel": "PChome",
    "specs": [
      "高效馬達",
      "智慧偵測杯",
      "預設程式",
      "全食物調理"
    ],
    "description": "做綠拿鐵常要重複調整攪打時間，這台全食物調理機可以用預設程式處理。底座能辨識相容的智慧容杯，換杯調理更方便。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAYE8-A900BKOKK"],
    "pros": [
      "攪打細緻",
      "耐用口碑強"
    ],
    "cons": [
      "配件安全提醒：大侑公告 Ascent 600 mL 隨行杯、225 mL 調理碗可能與刀座分離，造成割傷。請立即停用受影響的杯碗及刀座，洽大侑索取維修包。公告範圍不含主機及 2 L 大壺。",
      "價格高",
      "聲音大"
    ],
    "bestFor": "綠拿鐵、濃湯、堅果醬與高頻使用。",
    "recommendation": "旗艦推薦：A3500i 介面與預設程式更完整，但若看 CP 值，A2500i 更值得先選。",
    "score": 91,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "旗艦",
      "耐用",
      "全食物"
    ],
    "releaseDate": "2017-01-04",
    "historicalLow": {
      "status": "found",
      "amount": 35024,
      "currency": "TWD",
      "converted": 35024,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAYE8-A900BKOKK",
      "sourceTitle": "Lowcast 比價趨勢：PChome Vitamix A3500i 髮絲銀",
      "evidenceSnippet": "Lowcast 逐日紀錄的原商品是 DMAYE8-A900BKOKK、A3500i 髮絲銀台灣公司貨整機，2026-11-12 為 NT$35,024。2026-11-13 PChome 同 PID 原 API 以 NT$35,024 刊售，Qty 3。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-14",
      "note": "採比價站可重現的同一 PChome 新品商品價格和 2026-11-13 同型歷史可購佐證。扣除信用卡回饋、會員／個人券與點數的價格不採。只採該髮絲銀 SKU 的公開整機價，沒有引入不同顏色、其他型號、單獨調理杯或贈品折抵。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 A3500i 使用者回報 SELF-DETECT 無法辨識原廠杯壺，會顯示三點或禁止符號、途中停止，部分更換杯壺後仍反覆發生。",
      "issues": [
        {
          "title": "SELF-DETECT 杯壺偵測失效，顯示三點或禁止運轉",
          "detail": "問題可能在少量使用後出現，重新校正或更換原廠杯壺也可能只短暫改善；購買後應以所有預計使用的原廠杯壺反覆測試辨識與完整程式運轉。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "ProductReview.com.au",
              "title": "Vitamix A3500i Ascent reviews",
              "url": "https://www.productreview.com.au/listings/vitamix-a3500i"
            },
            {
              "platform": "Reddit",
              "title": "Multiple container replacements for Ascent",
              "url": "https://www.reddit.com/r/Vitamix/comments/1rkhs0c/multiple_container_replacements_for_ascent/"
            },
            {
              "platform": "Reddit",
              "title": "Is there anyone who regrets buying their Vitamix?",
              "url": "https://www.reddit.com/r/Vitamix/comments/1r274z/is_there_anyone_and_i_mean_anyone_who_regrets/"
            },
            {
              "platform": "Manuals",
              "title": "Vitamix Ascent A3500i manual Q&A",
              "url": "https://www.manua.ls/vitamix/ascent-a3500i/manual"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAYE8-A900BKOKK",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "blender-vitamix-a2500i",
    "category": "blender",
    "rank": 1,
    "topPick": true,
    "budget": "premium",
    "channel": "tw",
    "brand": "Vitamix",
    "model": "A2500i",
    "name": "Ascent 領航者全食物調理機",
    "price": {
      "currency": "TWD",
      "amount": 29600,
      "converted": 29600,
      "confidence": "2026-11-14 核對原商品公開價及同型供貨條件",
      "basis": "retailer_current",
      "note": "PChome 原商品主區及 SKU QBAO0F-A900AS2G7 公開價格 NT$29,600。API Qty 1，以通路配送、安裝條件為準。"
    },
    "image": "https://cs-a.ecimg.tw/items/QBAO0FA900AS2G7/000001_1782460590.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/QBAO0F-A900AS2G7",
    "buyLabel": "PChome",
    "specs": [
      "高效馬達",
      "智慧杯",
      "手動控制",
      "2L 容杯"
    ],
    "description": "一家人早上都喝蔬果汁，紅色機款搭配 2 公升智慧容杯可以一起打。喜歡保留一點果肉口感，也能手動控制攪打程度。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/QBAO0F-A900AS2G7"],
    "pros": [
      "核心性能強",
      "比 A3500i 划算"
    ],
    "cons": [
      "配件安全提醒：大侑公告 Ascent 600 mL 隨行杯、225 mL 調理碗可能與刀座分離，造成割傷。請立即停用受影響的杯碗及刀座，洽大侑索取維修包。公告範圍不含主機及 2 L 大壺。",
      "介面與預設較少",
      "仍屬高價"
    ],
    "bestFor": "重視性能、不太需要觸控與完整預設程式。",
    "recommendation": "綜合推薦：保留 Vitamix 核心馬達、容杯與售後，價格比 A3500i 低很多，日常果昔/濃湯 CP 最好。",
    "score": 93,
    "voltage": "110V 台灣通路",
    "warranty": "依通路",
    "tags": [
      "性能",
      "均衡",
      "全食物"
    ],
    "releaseDate": "2017-01-04",
    "historicalLow": {
      "status": "found",
      "amount": 26048,
      "currency": "TWD",
      "converted": 26048,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/QBAO0F-A900AS2G7",
      "sourceTitle": "Lowcast 比價趨勢：PChome Vitamix A2500i 紅色",
      "evidenceSnippet": "Lowcast 逐日紀錄的原商品是 QBAO0F-A900AS2G7、A2500i 紅色整機，2026-11-12 為 NT$26,048。2026-11-13 PChome 同 PID 原 API 以 NT$26,048 刊售，Qty 1。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-14",
      "note": "採比價站可重現的同一 PChome 新品商品價格和 2026-11-13 同型歷史可購佐證。扣除信用卡回饋、會員／個人券與點數的價格不採。同一系列白色和其他整機 SKU 或單獨調理杯均未用於此筆。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Vitamix A2500i\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vitamix%20A2500i%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vitamix A2500i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vitamix%20A2500i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vitamix A2500i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vitamix%20A2500i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vitamix A2500i\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vitamix%20A2500i%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vitamix A2500i\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vitamix%20A2500i%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-joyoung-k8s",
    "category": "blender",
    "rank": 3,
    "budget": "mid",
    "channel": "tw",
    "brand": "Joyoung",
    "model": "DJ12M-K8S",
    "name": "免清洗多功能破壁調理機",
    "price": {
      "currency": "TWD",
      "amount": 11800,
      "converted": 11800,
      "confidence": "2026-12-01 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-01 PChome 同DJ12M-K8S公開價NT$11,800，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAY4YA900HB8CN/000001_1780309793.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAY51-A900JD9LY",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "冷熱調理",
      "豆漿/濃湯",
      "自動清洗",
      "預約"
    ],
    "description": "前一晚預約隔天的熱豆漿，早餐後再啟動自動清洗，省下刷洗杯底的工夫。這台冷熱破壁調理機也能打果汁或煮蔬菜濃湯。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAY51-A900JD9LY"],
    "pros": [
      "自清潔便利",
      "冷熱料理多"
    ],
    "cons": [
      "攪打口感不如高階 Vitamix",
      "體積較大"
    ],
    "bestFor": "豆漿、米糊、濃湯與早餐熱飲。",
    "recommendation": "若需求是熱飲與豆漿，Joyoung 比純果汁型更對題。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依通路",
    "tags": [
      "豆漿",
      "自清潔",
      "冷熱"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 9440,
      "currency": "TWD",
      "converted": 9440,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAY51-A900JD9LY",
      "sourceTitle": "Joyoung DJ12M-K8S 同型新品通路價",
      "evidenceSnippet": "2026-11-13 PChome 新商品編號 DMAY51-A900JD9LY 原頁明示「1200mL 大容量 破壁調理機 DJ12M-K8S 免清洗」，折扣價 9440元，可加入購物車，API 庫存 20。金額未扣會員券、點數或信用卡回饋。 PChome 新商品編號 DMAY51-A900JD9LY 原頁明示「1200mL 大容量 破壁調理機 DJ12M-K8S 免清洗」，折扣價 9440元，可加入購物車，API 庫存 20。金額未扣會員券、點數或信用卡回饋。公開折扣 NT$9,440，網路價 NT$11,800，主商品 directPromotions 截至 2026-11-30 23:59:59（台灣）。 此價低於已查得的同型號史低。",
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
          "query": "site:reddit.com \"Joyoung DJ12M-K8S\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Joyoung%20DJ12M-K8S%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Joyoung DJ12M-K8S\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Joyoung%20DJ12M-K8S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Joyoung DJ12M-K8S\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Joyoung%20DJ12M-K8S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Joyoung DJ12M-K8S\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Joyoung%20DJ12M-K8S%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Joyoung DJ12M-K8S\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Joyoung%20DJ12M-K8S%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-philips-hr2038",
    "category": "blender",
    "rank": 4,
    "budget": "value",
    "channel": "tw",
    "brand": "Philips",
    "model": "HR2038/30",
    "name": "營養冷熱調理機 / 豆漿機 / 破壁機",
    "price": {
      "currency": "TWD",
      "amount": 2488,
      "converted": 2488,
      "confidence": "PChome 2026-07-11 API 查核價"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAY51A900JCIJ6/000001_1776160163.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAY51-A900JCIJ6",
    "buyLabel": "PChome",
    "specs": [
      "冷熱調理",
      "豆漿",
      "小家庭容量",
      "預設行程"
    ],
    "description": "兩人吃早餐想輪流換口味，可以用預設行程煮熱豆漿，或把新鮮水果打成冷飲。這款冷熱破壁機適合小家庭少量製作。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAY51-A900JCIJ6"],
    "pros": [
      "便宜",
      "品牌與售後較安心"
    ],
    "cons": [
      "馬達與細緻度有限",
      "容量與耐用度非旗艦"
    ],
    "bestFor": "入門、偶爾豆漿與小份量料理。",
    "recommendation": "入門 CP 值推薦：先確認自己會不會常用破壁機。",
    "score": 82,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "入門",
      "冷熱",
      "低價"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2240,
      "currency": "TWD",
      "converted": 2240,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1242227025&cgp=2473",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Philips 飛利浦】破壁營養冷熱豆漿調理機_HR2038/30",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / 【Philips 飛利浦】破壁營養冷熱豆漿調理機_HR2038/30」最低價為 NT$2,240，最低點日期 2025-11-11。",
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
          "query": "site:reddit.com \"Philips HR2038/30\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20HR2038%2F30%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips HR2038/30\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20HR2038%2F30%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips HR2038/30\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20HR2038%2F30%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips HR2038/30\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20HR2038%2F30%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips HR2038/30\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20HR2038%2F30%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAY51-A900JCIJ6",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "blender-ninja-bn701",
    "category": "blender",
    "rank": 5,
    "budget": "value",
    "channel": "global",
    "brand": "Ninja",
    "model": "BN701",
    "name": "Professional Plus Blender",
    "price": {
      "currency": "USD",
      "amount": 109.99,
      "converted": 3635,
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件；ExchangeRate-API 2026-12-30 匯率換算",
      "basis": "retailer_current",
      "note": "Abt 美國 BN701 灰色單機報價 USD 109.99。未含國際運費與進口稅，配送限制、電壓、插頭及台灣保固須另確認。"
    },
    "image": "https://ak1.ostkcdn.com/images/products/is/images/direct/d1c25153baa2aa99eae7831be826d2a51d87c485/Ninja-BN701-Professional-Plus-Blender-with-Auto-iQ.jpg",
    "buyUrl": "https://www.abt.com/Ninja-Professional-Plus-Blender-with-Auto-iQ-in-Gray-BN701/p/230106.html",
    "buyLabel": "Abt 美國（海外）",
    "specs": [
      "1400W 級",
      "72oz 容杯",
      "Auto-iQ",
      "冰沙/果昔"
    ],
    "description": "夏天辦聚會，用 72 盎司大壺搭配 Auto-iQ 預設程式，就能分批做冰沙和水果奶昔。這是美規 120V 灰色單機版。",
    "descriptionSources": [
      "https://www.abt.com/Ninja-Professional-Plus-Blender-with-Auto-iQ-in-Gray-BN701/p/230106.html"
    ],
    "pros": [
      "海外價格低",
      "冰沙與果昔強"
    ],
    "cons": [
      "可能無台灣保固",
      "不主打熱飲/豆漿"
    ],
    "bestFor": "冰沙、果昔、冷飲為主且可接受海外購買風險。",
    "recommendation": "海外參考：價格漂亮，但若要熱豆漿請改看 Joyoung 或 Philips。",
    "score": 80,
    "voltage": "海外 120V，台灣可用但需確認插頭與保固",
    "warranty": "可能無台灣保固",
    "tags": [
      "海外",
      "冰沙",
      "CP 值"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 79.99,
      "currency": "USD",
      "converted": 2644,
      "sourceUrl": "https://deal.ai/p/ninja-bn701-professional-plus-blender-6aef3cebb87d9ffb97235f94",
      "sourceTitle": "Deal.ai – Ninja BN701 Professional Plus Blender price history (Abt Electronics)",
      "evidenceSnippet": "Deal.ai 的 BN701 72 oz 逐店紀錄於 2026-11-15 20:34 UTC 擷取 Abt Electronics 新品有貨 US$79.99。Abt 美國原商品頁同型 BN701、UPC 622356561884，11/18 仍為公開售價 US$79.99（原廠即時折讓至 11/21）。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-18",
      "note": "採同型同規格新品通路公開價，中介歷史紀錄已與同一原通路 SKU、金額及可購狀態核對。未含國際運費與進口稅；須確認 120V 電壓、插頭或轉運條件及台灣保固；依 2026-12-30 USD/TWD 匯率換算。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 BN701 使用者回報塑膠調理壺在一次至數月使用後，底部或刀座周圍產生裂紋，部分進一步漏液；替換壺也可能在相同位置再裂。",
      "issues": [
        {
          "title": "塑膠調理壺底部或刀座周圍龜裂並漏液",
          "detail": "案例包含到貨即有微裂、第一次使用後裂開，以及正常製作 smoothie 數月後壺底裂漏；到貨後應立即檢查壺體與刀座周圍，並在退換貨期內反覆測試。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Best Buy",
              "title": "Ninja Professional Plus Blender with Auto-IQ Gray, Model BN701",
              "url": "https://www.bestbuy.com/product/ninja-professional-plus-blender-with-auto-iq-gray/JXJVXGKV7Y/sku/12371988/reviews?ratings=1"
            },
            {
              "platform": "Best Buy",
              "title": "Ninja Professional Plus Blender with Auto-IQ reviews",
              "url": "https://www.bestbuy.com/site/reviews/ninja-professional-plus-blender-with-auto-iq-gray/6395885?page=3"
            },
            {
              "platform": "BITcom Electronics",
              "title": "Ninja BN701 Professional Plus Blender customer review",
              "url": "https://bitcomelectronics.com/product/ninja-bn701-professional-plus-blender-1400-peak-watts-3-functions-for-smoothies-frozen-drinks-ice-cream-with-auto-iq-72-oz-total-crushing-pitcher-lid-dark-grey/"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "blender-extra-6-qbao0f-a9008qmg3",
    "category": "blender",
    "rank": 6,
    "budget": "mid",
    "channel": "tw",
    "brand": "Vitamix",
    "model": "VITA PREP",
    "name": "VITA PREP 2.3 匹馬力生機調理機",
    "price": {
      "currency": "TWD",
      "amount": 22300,
      "converted": 22300,
      "confidence": "2026-12-07 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-07 PChome 同VITA PREP公開價NT$22,300，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/QBAO0FA9008QMG3/000001_1782719707.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/QBAO0F-A9008QMG3",
    "buyLabel": "PChome",
    "specs": [
      "2.3 匹馬力",
      "2L 杯",
      "美國原廠貨",
      "商家用"
    ],
    "description": "小餐館開店前要備好整批青醬和沙拉醬，這款商用調理機用 2.3 匹馬力馬達帶動刀片，搭配 2 公升容杯，方便依出餐量備料。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/QBAO0F-A9008QMG3"],
    "pros": [
      "高階馬力與杯體選擇多",
      "可依加熱/冷打需求分流"
    ],
    "cons": [
      "高轉速機種噪音明顯",
      "入門款耐用度與售後需確認"
    ],
    "bestFor": "常做豆漿、堅果飲、濃湯、冰沙或全食物料理的人。",
    "recommendation": "同類推薦：補入 Vitamix、Blendtec 與加熱破壁機，方便比較馬力、容量與保固。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Vitamix",
      "高馬力",
      "耐用"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 22300,
      "currency": "TWD",
      "converted": 22300,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/QBAO0F-A9008QMG3",
      "sourceTitle": "Lowcast 比價趨勢：PChome Vitamix 維他美仕 美國製維他美仕最新款獨立電源開關生機調理機果汁機冰沙機 VITA PREP(2.3匹馬力)美國原廠貨",
      "evidenceSnippet": "Lowcast 同一刊登 QBAO0F-A9008QMG3 於 2026-11-22 收盤價為 NT$22,300。當日 PChome 同 SKU 公開價格同值，API Qty 7。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-23",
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
          "query": "site:reddit.com \"Vitamix VITA PREP\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vitamix%20VITA%20PREP%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vitamix VITA PREP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vitamix%20VITA%20PREP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vitamix VITA PREP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vitamix%20VITA%20PREP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vitamix VITA PREP\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vitamix%20VITA%20PREP%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vitamix VITA PREP\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vitamix%20VITA%20PREP%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-extra-7-dmay9t-a900g068x",
    "category": "blender",
    "rank": 7,
    "budget": "mid",
    "channel": "tw",
    "brand": "Vitamix",
    "model": "VITA PREP 3",
    "name": "VITA PREP3 多功能營養調理機",
    "price": {
      "currency": "TWD",
      "amount": 24750,
      "converted": 24750,
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-24 PChome 單件 NT$24,750。VITA PREP 3 台灣公司貨，含 2 L 容杯，廠商預計 12 月 28 日出貨。未扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAY9TA900G068X/000001_1782790517.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAY9T-A900G068X",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "3 匹馬力",
      "高轉速",
      "美國原廠貨",
      "商家用"
    ],
    "description": "餐廳廚房要把烤過的南瓜和高湯打成滑順湯底，或把堅果打成濃醬，可用這台採三匹馬力高速馬達的商用調理機分批製作。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAY9T-A900G068X"],
    "pros": [
      "高階馬力與杯體選擇多",
      "可依加熱/冷打需求分流"
    ],
    "cons": [
      "高轉速機種噪音明顯",
      "入門款耐用度與售後需確認"
    ],
    "bestFor": "常做豆漿、堅果飲、濃湯、冰沙或全食物料理的人。",
    "recommendation": "同類推薦：補入 Vitamix、Blendtec 與加熱破壁機，方便比較馬力、容量與保固。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "賣場保固欄列一年，內文另列馬達七年、主機三年、杯子刀座一年。請向台灣代理商核對保證書與使用限制。",
    "tags": [
      "Vitamix",
      "旗艦",
      "高馬力"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 23375,
      "currency": "TWD",
      "converted": 23375,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAY9T-A900G068X",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Vitamix VITA PREP 3 三匹馬力商用調理機",
      "evidenceSnippet": "PChome DMAY9T-A900G068X 的Vitamix VITA PREP 3 三匹馬力商用調理機，Lowcast 共記錄 79 天，2026-11-10 的價格為期間最低 NT$23,375。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限台灣公司貨整機，排除容杯零件。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Vitamix VITA PREP 3\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vitamix%20VITA%20PREP%203%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vitamix VITA PREP 3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vitamix%20VITA%20PREP%203%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vitamix VITA PREP 3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vitamix%20VITA%20PREP%203%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vitamix VITA PREP 3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vitamix%20VITA%20PREP%203%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vitamix VITA PREP 3\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vitamix%20VITA%20PREP%203%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-extra-8-dmay0g-a900agmd8",
    "category": "blender",
    "rank": 8,
    "budget": "mid",
    "channel": "tw",
    "brand": "Vitamix",
    "model": "E320 Explorian",
    "name": "E320 Explorian 探索者調理機雙杯組黑色",
    "price": {
      "currency": "TWD",
      "amount": 24700,
      "converted": 24700,
      "confidence": "2026-11-14 核對原商品公開價及同型供貨條件",
      "basis": "retailer_current",
      "note": "PChome 原商品主區及 SKU DMAY0G-A900AGMD8 公開價格 NT$24,700。API Qty 2，以通路配送、安裝條件為準。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAY0GA900AGMD8/000001_1782460348.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAY0G-A900AGMD8",
    "buyLabel": "PChome",
    "specs": [
      "2.0L + 1.4L",
      "美國原裝",
      "Explorian 系列",
      "雙杯組"
    ],
    "description": "平日用 1.4 公升杯打一人份綠拿鐵，週末再換 2 公升大杯做全家人的果昔。黑色雙杯組能依每次食材多寡換杯。",
    "descriptionSources": ["https://pxbox.es.pxmart.com.tw/product/37976", "https://24h.pchome.com.tw/prod/DMAY0G-A900AGMD8"],
    "pros": [
      "高階馬力與杯體選擇多",
      "可依加熱/冷打需求分流"
    ],
    "cons": [
      "高轉速機種噪音明顯",
      "入門款耐用度與售後需確認"
    ],
    "bestFor": "常做豆漿、堅果飲、濃湯、冰沙或全食物料理的人。",
    "recommendation": "同類推薦：補入 Vitamix、Blendtec 與加熱破壁機，方便比較馬力、容量與保固。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Vitamix",
      "雙杯",
      "家用"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 21736,
      "currency": "TWD",
      "converted": 21736,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAY0G-A900AGMD8",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Vitamix E320 Explorian 黑色原廠雙杯組",
      "evidenceSnippet": "PChome DMAY0G-A900AGMD8 黑色 2.0 L＋1.4 L 雙杯組，Lowcast 96 天紀錄於 2026-11-05 至 2026-11-12 達 NT$21,736。11 月 12 日同一商品 API 確認此價、庫存 2 件。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-12-27",
      "note": "限黑色 2.0 L 與 1.4 L 原廠雙杯組。排除先前誤用的白色送工具組刊登，不扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 E320 使用者形容高轉速噪音刺耳或震耳，量測約 90 dB、手錶發出高分貝警告，部分因此使用聽力防護或退貨。",
      "issues": [
        {
          "title": "運轉噪音刺耳，部分使用者需聽力防護",
          "detail": "回報集中在中高轉速，包含耳朵疼痛、穿戴降噪耳機及因噪音退貨；若對噪音敏感，建議在退換貨期內以實際食材測試常用轉速。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "5200 significantly quieter than E320?",
              "url": "https://www.reddit.com/r/Vitamix/comments/w1orgt/5200_significantly_quieter_than_e320/"
            },
            {
              "platform": "Reddit",
              "title": "Sound dampening suggestions",
              "url": "https://www.reddit.com/r/Vitamix/comments/qedauh/sound_dampening_suggestions/"
            },
            {
              "platform": "Reddit",
              "title": "New Vitamix Question",
              "url": "https://www.reddit.com/r/Vitamix/comments/1j1efxl/new_vitamix_question/"
            },
            {
              "platform": "Reddit",
              "title": "Can an E320 blend fibrous food just as smoothly as an A3500i?",
              "url": "https://www.reddit.com/r/Vitamix/comments/17l89l1/can_an_e320_blend_fibrous_food_just_as_smoothly/"
            },
            {
              "platform": "Reddit",
              "title": "E320 ($300) vs E5200 ($370)",
              "url": "https://www.reddit.com/r/Vitamix/comments/r8y68l/e320_300_vs_e5200_370/"
            },
            {
              "platform": "Konesso",
              "title": "Blender Vitamix Explorian E320 opinions",
              "url": "https://www.konesso.pl/product-opinions-pol-22517-Blender-Vitamix-Explorian-E320.html"
            }
          ]
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAY0G-A900AGMD8",
      "value": 5,
      "count": 4,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "blender-extra-9-qbao0f-a900as2dj",
    "category": "blender",
    "rank": 9,
    "budget": "premium",
    "channel": "tw",
    "brand": "Vitamix",
    "model": "A2500i White",
    "name": "Ascent A2500i 全食物調理機白色",
    "price": {
      "currency": "TWD",
      "amount": 29600,
      "converted": 29600,
      "confidence": "2026-11-14 核對原商品公開價及同型供貨條件",
      "basis": "retailer_current",
      "note": "PChome 原商品主區及 SKU QBAO0F-A900AS2DJ 公開價格 NT$29,600。API Qty 1，以通路配送、安裝條件為準。"
    },
    "image": "https://cs-a.ecimg.tw/items/QBAO0FA900AS2DJ/000001_1782460671.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/QBAO0F-A900AS2DJ",
    "buyLabel": "PChome",
    "specs": [
      "Ascent 系列",
      "智能杯偵測",
      "全食物調理",
      "白色"
    ],
    "description": "偏好白色廚房家電，又想每天做出相近口感的果昔，可以用這款白色調理機的三種內建模式。底座還能自動辨識智慧杯。",
    "descriptionSources": ["https://www.anyongfresh.com/products/nk05in00029", "https://24h.pchome.com.tw/prod/QBAO0F-A900AS2DJ"],
    "pros": [
      "高階馬力與杯體選擇多",
      "可依加熱/冷打需求分流"
    ],
    "cons": [
      "配件安全提醒：大侑公告 Ascent 600 mL 隨行杯、225 mL 調理碗可能與刀座分離，造成割傷。請立即停用受影響的杯碗及刀座，洽大侑索取維修包。公告範圍不含主機及 2 L 大壺。",
      "高轉速機種噪音明顯",
      "入門款耐用度與售後需確認"
    ],
    "bestFor": "常做豆漿、堅果飲、濃湯、冰沙或全食物料理的人。",
    "recommendation": "同類推薦：補入 Vitamix、Blendtec 與加熱破壁機，方便比較馬力、容量與保固。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Vitamix",
      "智能",
      "家用"
    ],
    "releaseDate": "2017-01-04",
    "historicalLow": {
      "status": "found",
      "amount": 26048,
      "currency": "TWD",
      "converted": 26048,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/QBAO0F-A900AS2DJ",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Vitamix 維他美仕 Ascent領航者全食物調理機 渦流科技 智能x果汁機 食尚綠拿鐵 A2500i-白色",
      "evidenceSnippet": "Lowcast 82 天記錄中，11/6～11/13 的 A2500i-白色（Ascent 白色版）最低為 NT$26,048。2026-11-12 PChome QBAO0F-A900AS2DJ 的網路價相同，當次庫存 1 件。",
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
          "query": "site:reddit.com \"Vitamix A2500i White\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vitamix%20A2500i%20White%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vitamix A2500i White\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vitamix%20A2500i%20White%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vitamix A2500i White\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vitamix%20A2500i%20White%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vitamix A2500i White\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vitamix%20A2500i%20White%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vitamix A2500i White\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vitamix%20A2500i%20White%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/QBAO0F-A900AS2DJ",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "blender-extra-10-dmay0h-a9009qnf5",
    "category": "blender",
    "rank": 10,
    "budget": "premium",
    "channel": "tw",
    "brand": "Blendtec",
    "model": "Professional 800",
    "name": "Professional 800 高效能食物調理機尊爵黑",
    "price": {
      "currency": "TWD",
      "amount": 49500,
      "converted": 49500,
      "confidence": "2026-12-29 核對同型號主商品、單件報價及可購狀態",
      "note": "2026-12-29 Yahoo 自營 Professional 800 尊爵黑單件 NT$49,500，未扣個人折價券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://img.yec.tw/zp/MerchandiseImages/b90592cf6b-Gd-11744999.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/Blendtec-%E7%BE%8E%E5%9C%8B%E9%AB%98%E6%95%88%E8%83%BD%E9%A3%9F%E7%89%A9%E8%AA%BF%E7%90%86%E6%A9%9F-%E5%B0%88%E6%A5%AD800-%E5%B0%8A%E7%88%B5%E9%BB%91-11744999.html",
    "buyLabel": "Yahoo 購物中心｜尊爵黑",
    "specs": [
      "高效能馬達",
      "隔音罩",
      "專業 800",
      "尊爵黑"
    ],
    "description": "開放式廚房和客廳相連，早上打冰沙時可以闔上一體成形隔音罩，減少攪打聲傳到客廳。這款黑色調理機也能處理冷凍水果。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/Blendtec-%E7%BE%8E%E5%9C%8B%E9%AB%98%E6%95%88%E8%83%BD%E9%A3%9F%E7%89%A9%E8%AA%BF%E7%90%86%E6%A9%9F-%E5%B0%88%E6%A5%AD800-%E5%B0%8A%E7%88%B5%E9%BB%91-11744999.html"],
    "pros": [
      "高階馬力與杯體選擇多",
      "可依加熱/冷打需求分流"
    ],
    "cons": [
      "高轉速機種噪音明顯",
      "入門款耐用度與售後需確認"
    ],
    "bestFor": "常做豆漿、堅果飲、濃湯、冰沙或全食物料理的人。",
    "recommendation": "同類推薦：補入 Vitamix、Blendtec 與加熱破壁機，方便比較馬力、容量與保固。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "台灣家用機原廠保固，主機 10 年或使用 12,500 次，容杯 3 年，商用不適用。",
    "tags": [
      "Blendtec",
      "隔音",
      "旗艦"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 42075,
      "currency": "TWD",
      "converted": 42075,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1255651585&cgp=49500",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Blendtec】高效能食物調理機 專業800-尊爵黑(Professional 800公司貨)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Blendtec】高效能食物調理機 專業800-尊爵黑(Professional 800公司貨)」最低價為 NT$42,075，最低點日期 2025-11-13。",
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
          "query": "site:reddit.com \"Blendtec Professional 800\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Blendtec%20Professional%20800%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Blendtec Professional 800\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Blendtec%20Professional%20800%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Blendtec Professional 800\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Blendtec%20Professional%20800%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Blendtec Professional 800\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Blendtec%20Professional%20800%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Blendtec Professional 800\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Blendtec%20Professional%20800%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "本款為獨立插電式，賣場未列到府安裝。使用前請按原廠說明確認擺放空間及供電。"
    }
  },
  {
    "id": "blender-extra-11-qbao0g-a900a6dwk",
    "category": "blender",
    "rank": 11,
    "budget": "premium",
    "channel": "tw",
    "brand": "Blendtec",
    "model": "Connoisseur 825",
    "name": "CONNOISSEUR 825 SpaceSaver 數位全能調理機",
    "price": {
      "currency": "TWD",
      "amount": 28200,
      "converted": 28200,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/QBAO0GA900A6DWK/000001_1782719457.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/QBAO0G-A900A6DWK",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "3.8 匹",
      "數位控制",
      "SpaceSaver",
      "美國原廠貨"
    ],
    "description": "吧檯還要留位置給咖啡機，SpaceSaver 版可節省檯面空間。數位控制搭配預設攪拌程式，方便不同班次製作口感一致的冰沙。",
    "descriptionSources": ["https://www.blendtec.com/products/spacesaver"],
    "pros": [
      "高階馬力與杯體選擇多",
      "可依加熱/冷打需求分流"
    ],
    "cons": [
      "高轉速機種噪音明顯",
      "入門款耐用度與售後需確認"
    ],
    "bestFor": "常做豆漿、堅果飲、濃湯、冰沙或全食物料理的人。",
    "recommendation": "同類推薦：補入 Vitamix、Blendtec 與加熱破壁機，方便比較馬力、容量與保固。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Blendtec",
      "商用",
      "高馬力"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 28200,
      "currency": "TWD",
      "converted": 28200,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/QBAO0G-A900A6DWK",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Blendtec Connoisseur 825 SpaceSaver 調理機",
      "evidenceSnippet": "PChome QBAO0G-A900A6DWK 的Blendtec Connoisseur 825 SpaceSaver 調理機，Lowcast 共記錄 45 天，2026-10-31 的價格為期間最低 NT$28,200。當日同品號 API 公開價相同，庫存 1 件。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "只採 3.8 匹 SpaceSaver 版本，現時供貨另查。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Blendtec Connoisseur 825\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Blendtec%20Connoisseur%20825%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Blendtec Connoisseur 825\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Blendtec%20Connoisseur%20825%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Blendtec Connoisseur 825\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Blendtec%20Connoisseur%20825%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Blendtec Connoisseur 825\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Blendtec%20Connoisseur%20825%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Blendtec Connoisseur 825\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Blendtec%20Connoisseur%20825%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-extra-12-dmaybb-a900k6vsy",
    "category": "blender",
    "rank": 12,
    "budget": "mid",
    "channel": "tw",
    "brand": "Blendtec",
    "model": "Designer 650",
    "name": "Designer 650 高效能食物調理機寶石紅",
    "price": {
      "currency": "TWD",
      "amount": 23584,
      "converted": 23584,
      "confidence": "2026-12-02 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-02 PChome 同Designer 650公開價NT$23,584，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-31T23:59:59+08:00。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAYBBA900K6VSY/000001_1783390508.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAYBB-A900K6VSY",
    "buyLabel": "PChome",
    "specs": [
      "設計師 650",
      "高效能馬達",
      "預設行程",
      "寶石紅"
    ],
    "description": "每天固定做一杯莓果優格飲，寶石紅的設計師系列調理機有預設攪打行程，放好食材就能開始，不用每次重新估算時間。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAYBB-A900K6VSY"],
    "pros": [
      "高階馬力與杯體選擇多",
      "可依加熱/冷打需求分流"
    ],
    "cons": [
      "高轉速機種噪音明顯",
      "入門款耐用度與售後需確認"
    ],
    "bestFor": "常做豆漿、堅果飲、濃湯、冰沙或全食物料理的人。",
    "recommendation": "同類推薦：補入 Vitamix、Blendtec 與加熱破壁機，方便比較馬力、容量與保固。",
    "score": 81,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Blendtec",
      "設計",
      "家用"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 22780,
      "currency": "TWD",
      "converted": 22780,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAYBB-A900K6VSY",
      "sourceTitle": "PChome 24h 購物｜Blendtec Designer 650",
      "evidenceSnippet": "2026-11-23 上午 8 時後，PChome DMAYBB-A900K6VSY 的 Blendtec Designer 650 寶石紅款單件 85 折，NT$26,800 折至 NT$22,780。同時段通路 API 折扣價相符，庫存 9 件，可宅配，活動至 11 月 30 日。",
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
          "query": "site:reddit.com \"Blendtec Designer 650\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Blendtec%20Designer%20650%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Blendtec Designer 650\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Blendtec%20Designer%20650%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Blendtec Designer 650\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Blendtec%20Designer%20650%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Blendtec Designer 650\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Blendtec%20Designer%20650%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Blendtec Designer 650\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Blendtec%20Designer%20650%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-extra-13-dmaybb-a900k3czm",
    "category": "blender",
    "rank": 13,
    "budget": "premium",
    "channel": "tw",
    "brand": "Blendtec",
    "model": "Total Blender",
    "name": "Total Blender 數位三匹馬力生機調理機",
    "price": {
      "currency": "TWD",
      "amount": 21800,
      "converted": 21800,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "PChome 24h Total Blender 單件 NT$21,800。台灣公司貨，三匹馬力、五角容杯。規格欄另列 ES3 EZ 600Black，購前請核對機身標籤。未折算贈品。未扣點數、個人券或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAYBBA900K3CZM/000001_1780982111.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAYBB-A900K3CZM",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "3 匹馬力",
      "數位控制",
      "台灣公司貨",
      "全食物調理"
    ],
    "description": "想把堅果和蔬果一起打成早餐飲品，這款台灣公司貨搭載三匹馬力馬達。透過數位面板控制攪打，方便調整飲品的細緻程度。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAYBB-A900K3CZM"],
    "pros": [
      "高階馬力與杯體選擇多",
      "可依加熱/冷打需求分流"
    ],
    "cons": [
      "高轉速機種噪音明顯",
      "入門款耐用度與售後需確認"
    ],
    "bestFor": "常做豆漿、堅果飲、濃湯、冰沙或全食物料理的人。",
    "recommendation": "同類推薦：補入 Vitamix、Blendtec 與加熱破壁機，方便比較馬力、容量與保固。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "台灣公司貨，PChome 列供應商保固，主機 2 年或使用 3,000 次，容杯 3 年。送修條件依供應商保證書。",
    "tags": [
      "Blendtec",
      "公司貨",
      "高馬力"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16921,
      "currency": "TWD",
      "converted": 16921,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAYBB-A900K3CZM",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Blendtec Total Blender",
      "evidenceSnippet": "PChome DMAYBB-A900K3CZM 的 Blendtec Total Blender，Lowcast 共記錄 87 天，2026-12-22 的公開價為期間最低 NT$16,921。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限三匹馬力台灣公司貨，不計 Designer 系列或單售攪拌杯。僅採追蹤期間公開價，未扣個人券、點數及刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Blendtec Total Blender 使用者回報調理壺漏液；多數案例指向壺底刀軸、墊圈、密封或軸承劣化。",
      "issues": [
        {
          "title": "調理壺漏液",
          "detail": "漏點回報多集中在壺底刀座、墊圈或壺體接合處，但也有使用者只確認壺體漏液；問題可能在長期使用後出現，發現滲液、異常噪音或墊圈碎裂時應立即停用並洽詢原廠。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Blender recommendations?",
              "url": "https://www.reddit.com/r/BuyItForLife/comments/rrav71/blender_recommendations/"
            },
            {
              "platform": "iFixit",
              "title": "How is a leaky blender jar fixed?",
              "url": "https://www.ifixit.com/Answers/View/703754/How+is+a+leaky+blender+jar+fixed"
            },
            {
              "platform": "iFixit",
              "title": "Can a leak at the bottom of Wideside jar (blade seal) be repaired?",
              "url": "https://www.ifixit.com/Answers/View/757556/Can+a+leak+at+the+bottom+of+Wideside+jar+(blade+seal)+be+repaired"
            },
            {
              "platform": "iFixit",
              "title": "How do I fix a leak at the bottom of the plastic container (blade)",
              "url": "https://www.ifixit.com/Answers/View/413038/How+do+I+fix+a+leak+at+the+bottom+of+the+plastic+container+(blade)"
            },
            {
              "platform": "Best Buy",
              "title": "Blendtec Total Blender 10-Speed Blender reviews",
              "url": "https://www.bestbuy.com/site/reviews/blendtec-total-blender-10-speed-blender-black/6405679?page=2"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "blender-extra-14-dmay7k-a900jxotj",
    "category": "blender",
    "rank": 14,
    "budget": "value",
    "channel": "tw",
    "brand": "Joyoung",
    "model": "L19N-Y1W",
    "name": "1.2L 高速調理果汁機",
    "price": {
      "currency": "TWD",
      "amount": 1290,
      "converted": 1290,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "PChome 24h L19N-Y1W 單件 NT$1,290。1.2L 高速調理果汁機，110V／60Hz。未扣點數、個人券或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAY7KA900JXOTJ/000001_1779933584.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAYGB-A900J3NK9",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "1.2L",
      "高速調理",
      "果汁/冰沙",
      "入門價位"
    ],
    "description": "下午想做兩杯芒果冰沙，1.2 公升的容杯適合少量攪打。平時也能把切好的鳳梨和蘋果一起打成現喝的綜合果汁。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAYGB-A900J3NK9"],
    "pros": [
      "高階馬力與杯體選擇多",
      "可依加熱/冷打需求分流"
    ],
    "cons": [
      "高轉速機種噪音明顯",
      "入門款耐用度與售後需確認"
    ],
    "bestFor": "常做豆漿、堅果飲、濃湯、冰沙或全食物料理的人。",
    "recommendation": "同類推薦：補入 Vitamix、Blendtec 與加熱破壁機，方便比較馬力、容量與保固。",
    "score": 79,
    "voltage": "110V 台灣通路",
    "warranty": "PChome 此刊登列原廠保固 1 年，細項依台灣保證書。",
    "tags": [
      "Joyoung",
      "低價",
      "小家庭"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1090,
      "currency": "TWD",
      "converted": 1090,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1270272762&cgp=1290",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【JOYOUNG 九陽】高速調理果汁機(L19N-Y1W)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【JOYOUNG 九陽】高速調理果汁機(L19N-Y1W)」最低價為 NT$1,090，最低點日期 2026-06-09。",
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
          "query": "site:reddit.com \"Joyoung L19N-Y1W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Joyoung%20L19N-Y1W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Joyoung L19N-Y1W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Joyoung%20L19N-Y1W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Joyoung L19N-Y1W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Joyoung%20L19N-Y1W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Joyoung L19N-Y1W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Joyoung%20L19N-Y1W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Joyoung L19N-Y1W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Joyoung%20L19N-Y1W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-extra-15-dmay4y-a900j7nyf",
    "category": "blender",
    "rank": 15,
    "budget": "value",
    "channel": "tw",
    "brand": "XD",
    "model": "XD-A08",
    "name": "豆漿機 XD-A08",
    "price": {
      "currency": "TWD",
      "amount": 3793,
      "converted": 3793,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原賣場無法確認完整型號或指定版本。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMAY4YA900J7NYF/000001_1757141350.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAY4Y-A900J7NYF",
    "buyLabel": "PChome（當日價格／供貨待確認）",
    "specs": [
      "加熱豆漿",
      "破壁料理",
      "多功能料理",
      "家用"
    ],
    "description": "喜歡調整自製豆漿的濃淡，可以自己決定豆子與水的比例。這台家用破壁豆漿機把研磨和加熱放在一起，省去另起鍋煮的步驟。",
    "descriptionSources": ["https://www.etmall.com.tw/i/7703817", "https://24h.pchome.com.tw/prod/DMAY4Y-A900J7NYF"],
    "pros": [
      "高階馬力與杯體選擇多",
      "可依加熱/冷打需求分流"
    ],
    "cons": [
      "高轉速機種噪音明顯",
      "入門款耐用度與售後需確認"
    ],
    "bestFor": "常做豆漿、堅果飲、濃湯、冰沙或全食物料理的人。",
    "recommendation": "同類推薦：補入 Vitamix、Blendtec 與加熱破壁機，方便比較馬力、容量與保固。",
    "score": 78,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "加熱",
      "豆漿",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ XD XD-A08: 露天拍賣 - 宅配滿$490免運｜ PC24h購物 露天旗艦店 (71076個評價) 【PChome 24h購物】豆漿機XD-A08 R99N 非採用通路或含排除條件；LBJ XD XD-A08: 露天拍賣 - 宅配滿$490免運｜ PC24h購物 露天旗艦店 (71076個評價) 【PChome 24h購物】豆漿機XD-A08 R99N 非採用通路或含排除條件；LBJ XD XD-A08: 露天拍賣 - 宅配滿$490免運｜ PC24h購物 露天旗艦店 (71076個評價) 【PChome 24h購物】豆漿機XD-A08 高級黑普通款防糊底+磨粉杯110V R99N 非採用通路或含排除條件。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"XD XD-A08\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22XD%20XD-A08%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"XD XD-A08\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22XD%20XD-A08%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"XD XD-A08\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22XD%20XD-A08%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"XD XD-A08\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22XD%20XD-A08%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"XD XD-A08\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22XD%20XD-A08%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-extra-16-dmay01a900gfjco",
    "category": "blender",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "brand": "Joyoung",
    "model": "DJ10M-K96G",
    "name": "免清洗多功能破壁豆漿機",
    "price": {
      "currency": "TWD",
      "amount": 7971,
      "converted": 7971,
      "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-24 PChome 單件 NT$7,971。九陽遠航灰單機，排除外箱瑕疵及加贈點心機的刊登。未扣個人券、點數或刷卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAY01A900GFJCO/000001_1780310319.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAYGB-A900H26GE",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "免清洗",
      "破壁豆漿",
      "多功能熱飲",
      "預約"
    ],
    "description": "趕著出門也想喝到熱飲，可以先預約早餐時間，讓遠航灰破壁豆漿機完成製漿。倒出豆漿後再用自動清洗功能處理殘渣。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAYGB-A900H26GE"],
    "pros": [
      "自動清洗省事",
      "豆漿與濃湯流程完整"
    ],
    "cons": [
      "體積較大",
      "高速細緻度不如 Vitamix"
    ],
    "bestFor": "常做豆漿、果昔、濃湯或副食品，想比較不同清潔與馬力取向的人。",
    "recommendation": "補充推薦：免清洗多功能破壁豆漿機 的優勢在自動清洗省事，但仍建議把體積較大納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "台灣通路列一年保固，請保留發票並核對隨附保證書。",
    "tags": [
      "免清洗",
      "豆漿",
      "破壁"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 7759,
      "currency": "TWD",
      "converted": 7759,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAYGB-A900H26GE",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Joyoung 九陽 DJ10M-K96G 遠航灰破壁豆漿機",
      "evidenceSnippet": "PChome DMAYGB-A900H26GE 的 Joyoung 九陽 DJ10M-K96G 遠航灰破壁豆漿機，Lowcast 共記錄 87 天，2026-11-16 的價格為期間最低 NT$7,759。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "限遠航灰單機，排除附贈點心機的不同商品組與外箱瑕疵品。只採追蹤期間公開價，未另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Joyoung DJ10M-K96G\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Joyoung%20DJ10M-K96G%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Joyoung DJ10M-K96G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Joyoung%20DJ10M-K96G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Joyoung DJ10M-K96G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Joyoung%20DJ10M-K96G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Joyoung DJ10M-K96G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Joyoung%20DJ10M-K96G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Joyoung DJ10M-K96G\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Joyoung%20DJ10M-K96G%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAYGB-A900H26GE",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "blender-extra-17-dmaye4a900jtmqr",
    "category": "blender",
    "rank": 17,
    "budget": "value",
    "channel": "tw",
    "brand": "Tefal",
    "model": "SP21",
    "name": "高速熱能營養調理機",
    "price": {
      "currency": "TWD",
      "amount": 3690,
      "converted": 3690,
      "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
      "note": "2026-12-25 PChome 24h 購物 NT$3,690。Tefal SP21 冷熱調理機，通路列出 BL961570。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAYE4A900JTMQR/000001_1773730782.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAYE4-A900JTMQR",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "冷熱雙全",
      "一鍵清洗",
      "豆漿機",
      "副食品"
    ],
    "description": "想分批準備蔬菜泥和水果泥，1.2 公升玻璃容杯支援冷熱調理，還能做早餐豆漿。用完可啟動一鍵清洗，方便清理刀座周圍。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAYE4-A900JTMQR"],
    "pros": [
      "冷熱料理彈性大",
      "品牌售後比雜牌安心"
    ],
    "cons": [
      "杯體清潔仍需習慣",
      "不是商用等級馬力"
    ],
    "bestFor": "常做豆漿、果昔、濃湯或副食品，想比較不同清潔與馬力取向的人。",
    "recommendation": "補充推薦：高速熱能營養調理機 的優勢在冷熱料理彈性大，但仍建議把杯體清潔仍需習慣納入取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "冷熱",
      "一鍵清洗",
      "副食品"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2750,
      "currency": "TWD",
      "converted": 2750,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1240547130&cgp=3290",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Tefal 特福】高速熱能營養調理機/寶寶副食品/豆漿機/養身料理SP21(BL961570)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【Tefal 特福】高速熱能營養調理機/寶寶副食品/豆漿機/養身料理SP21(BL961570)」最低價為 NT$2,750，最低點日期 2026-04-20。",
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
          "query": "site:reddit.com \"Tefal SP21\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Tefal%20SP21%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Tefal SP21\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Tefal%20SP21%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Tefal SP21\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Tefal%20SP21%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Tefal SP21\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Tefal%20SP21%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Tefal SP21\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Tefal%20SP21%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-extra-18-dmaydla900ih6gz",
    "category": "blender",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "brand": "Bosch",
    "model": "MMBH6P6BTW",
    "name": "超高速全營養調理機",
    "price": {
      "currency": "TWD",
      "amount": 11740,
      "converted": 11740,
      "confidence": "2026-12-09 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-09 PChome 同MMBH6P6BTW公開價NT$11,740，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAYDLA900IH6GZ/000001_1782875037.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAYDL-A900IH6GZ",
    "buyLabel": "PChome",
    "specs": [
      "超高速",
      "全營養調理",
      "大容量",
      "歐系品牌"
    ],
    "description": "把芹菜、葉菜和水果一起打成綠拿鐵，這台高速調理機用 1400W 馬達帶動六枚不鏽鋼刀片，適合常處理帶纖維食材的家庭。",
    "descriptionSources": ["https://www.bosch-home.com.tw/zh/mkt-product/MMBH6P6BTW", "https://24h.pchome.com.tw/prod/DMAYDL-A900IH6GZ"],
    "pros": [
      "品牌與做工穩",
      "適合果昔與濃湯"
    ],
    "cons": [
      "價格高於入門豆漿機",
      "耗材取得需留意"
    ],
    "bestFor": "常做豆漿、果昔、濃湯或副食品，想比較不同清潔與馬力取向的人。",
    "recommendation": "補充推薦：超高速全營養調理機 的優勢在品牌與做工穩，但仍建議把價格高於入門豆漿機納入取捨。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "高速",
      "歐系",
      "調理機"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 11111,
      "currency": "TWD",
      "converted": 11111,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1248803523&cgp=12900",
      "sourceTitle": "LBJ 比價撿便宜｜momo Bosch MMBH6P6BTW",
      "evidenceSnippet": "momo 商品 7382850（Bosch MMBH6P6BTW）對應 LBJ 追蹤編號 1248803523，於 2026-11-07 記錄的公開價為期間最低 NT$11,111。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限完整機型 MMBH6P6BTW，不含其他容量或替換杯。以同一刊登過往日期的公開價格為準，未扣個人券、點數與信用卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Bosch MMBH6P6BTW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Bosch%20MMBH6P6BTW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Bosch MMBH6P6BTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Bosch%20MMBH6P6BTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Bosch MMBH6P6BTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Bosch%20MMBH6P6BTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Bosch MMBH6P6BTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Bosch%20MMBH6P6BTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Bosch MMBH6P6BTW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Bosch%20MMBH6P6BTW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAYDL-A900IH6GZ",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "blender-extra-19-dmay4ya900i3ild",
    "category": "blender",
    "rank": 19,
    "budget": "mid",
    "channel": "tw",
    "brand": "Joyoung",
    "model": "L18M-Y6G",
    "name": "多功能變頻輕音冷熱調理機",
    "price": {
      "currency": "TWD",
      "amount": 8091,
      "converted": 8091,
      "confidence": "2026-12-22 核對原商品主區公開價與供貨條件",
      "note": "Yahoo 購物中心自營 L18M-Y6G 單件 NT$8,091，未另扣點數、個人券或信用卡回饋。公開活動至 2027-01-01 02:59（台灣時間）。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAY4YA900I3ILD/000001_1783328441.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E4%B9%9D%E9%99%BD-L18M-Y6G-%E5%A4%9A%E5%8A%9F%E8%83%BD%E8%AE%8A%E9%A0%BB%E8%BC%95%E9%9F%B3%E5%86%B7%E7%86%B1%E8%AA%BF%E7%90%86%E6%A9%9F-11812394.html",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "變頻",
      "輕音設計",
      "冷熱調理",
      "豆漿機"
    ],
    "description": "家人作息不同，早餐打豆漿時會在意機器聲響。這台冷熱調理機搭配變頻無刷馬達和雙層隔音杯，也能一鍵切換不同料理模式。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/%E4%B9%9D%E9%99%BD-L18M-Y6G-%E5%A4%9A%E5%8A%9F%E8%83%BD%E8%AE%8A%E9%A0%BB%E8%BC%95%E9%9F%B3%E5%86%B7%E7%86%B1%E8%AA%BF%E7%90%86%E6%A9%9F-11812394.html"],
    "pros": [
      "噪音控制比傳統破壁機友善",
      "功能完整"
    ],
    "cons": [
      "價位高於入門九陽款",
      "仍需預留清洗空間"
    ],
    "bestFor": "常做豆漿、果昔、濃湯或副食品，想比較不同清潔與馬力取向的人。",
    "recommendation": "補充推薦：多功能變頻輕音冷熱調理機 的優勢在噪音控制比傳統破壁機友善，但仍建議把價位高於入門九陽款納入取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場列原廠保固 1 年，產品故障依原廠條款處理。",
    "tags": [
      "輕音",
      "冷熱",
      "豆漿"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8091,
      "currency": "TWD",
      "converted": 8091,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAY4Y-A900I3ILD",
      "sourceTitle": "PChome 24h 購物：【Joyoung九陽】多功能變頻輕音冷熱調理機豆漿機(L18M-Y6G)",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-04 顯示同型號可信新品公開價 NT$8,091，低於既有史低 NT$8,540。",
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
          "query": "site:reddit.com \"Joyoung L18M-Y6G\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Joyoung%20L18M-Y6G%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Joyoung L18M-Y6G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Joyoung%20L18M-Y6G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Joyoung L18M-Y6G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Joyoung%20L18M-Y6G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Joyoung L18M-Y6G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Joyoung%20L18M-Y6G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Joyoung L18M-Y6G\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Joyoung%20L18M-Y6G%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/%E4%B9%9D%E9%99%BD-L18M-Y6G-%E5%A4%9A%E5%8A%9F%E8%83%BD%E8%AE%8A%E9%A0%BB%E8%BC%95%E9%9F%B3%E5%86%B7%E7%86%B1%E8%AA%BF%E7%90%86%E6%A9%9F-11812394.html",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "blender-extra-20-dmaygba900iw311",
    "category": "blender",
    "rank": 20,
    "budget": "value",
    "channel": "tw",
    "brand": "Joyoung",
    "model": "SMM55",
    "name": "多功能營養調理機",
    "price": {
      "currency": "TWD",
      "amount": 2959,
      "converted": 2959,
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-11 PChome 同SMM55公開價NT$2,959，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAYGBA900IW311/000001_1767836506.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAYGB-A900IW311",
    "buyLabel": "PChome",
    "specs": [
      "多功能",
      "營養調理",
      "豆漿/果汁",
      "家用"
    ],
    "description": "忘了前一晚泡黃豆，早上仍可用乾豆快速製漿，行程約 22 分鐘。六葉刀片也能研磨香濃米糊，或把玉米打成飲品。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Coffee-Machines-Blenders-Juicers/Joyoung-Multifunctional-Soymilk-Machine-SMM55/p/147018", "https://24h.pchome.com.tw/prod/DMAYGB-A900IW311"],
    "pros": [
      "價格較親民",
      "基本調理需求足夠"
    ],
    "cons": [
      "自動化不如免清洗款",
      "外型與質感較普通"
    ],
    "bestFor": "常做豆漿、果昔、濃湯或副食品，想比較不同清潔與馬力取向的人。",
    "recommendation": "補充推薦：多功能營養調理機 的優勢在價格較親民，但仍建議把自動化不如免清洗款納入取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "入門",
      "營養調理",
      "家用"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 2349,
      "currency": "TWD",
      "converted": 2349,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1244678411&cgp=2959",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】九陽 多功能豆漿機 SMM55 Joyoung Multifunctional Soymilk Machine SMM55",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】九陽 多功能豆漿機 SMM55 Joyoung Multifunctional Soymilk Machine SMM55」最低價為 NT$2,349，最低點日期 2026-04-09。",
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
          "query": "site:reddit.com \"Joyoung SMM55\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Joyoung%20SMM55%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Joyoung SMM55\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Joyoung%20SMM55%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Joyoung SMM55\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Joyoung%20SMM55%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Joyoung SMM55\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Joyoung%20SMM55%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Joyoung SMM55\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Joyoung%20SMM55%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-xiaomi-mjpbj01demtw",
    "category": "blender",
    "rank": 21,
    "budget": "value",
    "channel": "tw",
    "brand": "Xiaomi",
    "model": "MJPBJ01DEMTW",
    "name": "破壁調理機 冷熱調理機",
    "price": {
      "currency": "TWD",
      "amount": 2249,
      "converted": 2249,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 PChome MJPBJ01DEMTW 單件 NT$2,249。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAYFGA900IXDP8/000001_1749698286.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAYFG-A900IXDP8",
    "buyLabel": "PChome",
    "specs": [
      "1.75L 冷飲 / 1.4L 熱飲",
      "混拌 500W / 加熱 800W",
      "110V / 60Hz",
      "6 種冷熱飲品選項",
      "2 種自清潔模式"
    ],
    "description": "冷飲最多能打 1.75 公升，換做熱飲則以 1.4 公升為上限。這款台灣 110V 破壁機有六種冷熱飲品選項和兩種自清潔模式。",
    "descriptionSources": ["https://www.mi.com/tw/product/xiaomi-blender-pro/specs/", "https://24h.pchome.com.tw/prod/DMAYFG-A900IXDP8"],
    "pros": [
      "價格低且為小米官方旗艦館新品頁",
      "冷熱飲、豆漿與自清潔功能完整"
    ],
    "cons": [
      "馬達與耐用口碑不如高階 Vitamix/Blendtec",
      "PChome 詳情標示米家 App 不支援此產品"
    ],
    "bestFor": "想低價嘗試豆漿、米糊、冰沙與日常冷熱飲的小家庭。",
    "recommendation": "小米補充推薦：價格接近入門款但具冷熱調理、自清潔與 110V 台灣規格，適合作為低預算小家庭候選。",
    "score": 84,
    "voltage": "110V / 60Hz",
    "warranty": "PChome 小米官方旗艦館標示原廠 1 年保固",
    "tags": [
      "小米",
      "冷熱",
      "豆漿",
      "入門"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1747,
      "currency": "TWD",
      "converted": 1747,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAYFG-A900IXDP8",
      "sourceTitle": "Lowcast 比價趨勢｜PChome Xiaomi 小米 破壁調理機 冷熱調理機",
      "evidenceSnippet": "2026-12-13 PChome DMAYFG-A900IXDP8 任選1件享92折，活動期間原頁折扣價與同貨號 API 均為 NT$1,747，庫存 20 件，可加入購物車。小米官方旗艦館同一刊登的規格圖標示 MJPBJ01DEMTW、110V。Lowcast 同日亦記錄此低點。",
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
          "query": "site:reddit.com \"Xiaomi MJPBJ01DEMTW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Xiaomi%20MJPBJ01DEMTW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Xiaomi MJPBJ01DEMTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Xiaomi%20MJPBJ01DEMTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Xiaomi MJPBJ01DEMTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Xiaomi%20MJPBJ01DEMTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Xiaomi MJPBJ01DEMTW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Xiaomi%20MJPBJ01DEMTW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Xiaomi MJPBJ01DEMTW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Xiaomi%20MJPBJ01DEMTW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-costco-teco-xyfys007w",
    "category": "blender",
    "rank": 22,
    "budget": "value",
    "channel": "tw",
    "brand": "TECO",
    "model": "XYFYS007W",
    "name": "多功能蔬果破壁冷熱調理豆漿機",
    "price": {
      "currency": "TWD",
      "amount": 1999,
      "converted": 1999,
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-12 Costco好市多同XYFYS007W公開單品價NT$1,999（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/hcd/he8/292858303643678.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Coffee-Machines-Blenders-Juicers/TECO-Blender-With-Variable-Speeds-XYFYS007W/p/149225",
    "buyLabel": "Costco 好市多（選擇白色XYFYS007W）",
    "specs": [
      "破壁調理",
      "冷熱調理/豆漿",
      "蔬果飲",
      "Costco 評價 4.1 / 120 則"
    ],
    "description": "早餐用黃豆做一壺熱豆漿，運動後想換成冰涼蔬果飲，也能沿用同一台機器。冷熱兩用的破壁設計可減少廚房要擺的家電。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Coffee-Machines-Blenders-Juicers/TECO-Blender-With-Variable-Speeds-XYFYS007W/p/149225"],
    "pros": [
      "價格低",
      "Costco 120 則評論具參考性"
    ],
    "cons": [
      "評分 4.1，需查看噪音與清潔評價",
      "不適合和高階 Vitamix/Blendtec 直接比馬力"
    ],
    "bestFor": "想低價嘗試豆漿、濃湯與蔬果調理的人。",
    "recommendation": "好市多補充推薦：XYFYS007W 評論數足，適合作為 Costco 入門破壁機候選。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依 Costco 好市多商品頁、品牌保固與退貨政策",
    "tags": [
      "Costco",
      "破壁",
      "冷熱"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 1599,
      "currency": "TWD",
      "converted": 1599,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1236296146&cgp=1999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】東元 多功能蔬果破壁冷熱調理豆漿機 XYFYS007W TECO Blender With Variable Speeds XYFYS007W",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】東元 多功能蔬果破壁冷熱調理豆漿機 XYFYS007W TECO Blender With Variable Speeds XYFYS007W」最低價為 NT$1,599，最低點日期 2025-11-12。",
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
          "query": "site:reddit.com \"TECO XYFYS007W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22TECO%20XYFYS007W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"TECO XYFYS007W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22TECO%20XYFYS007W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TECO XYFYS007W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22TECO%20XYFYS007W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TECO XYFYS007W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22TECO%20XYFYS007W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"TECO XYFYS007W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22TECO%20XYFYS007W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-costco-ninja-tb401tw",
    "category": "blender",
    "rank": 23,
    "budget": "value",
    "channel": "tw",
    "brand": "Ninja",
    "model": "TB401TW",
    "name": "Detect 多功能調理機",
    "price": {
      "currency": "TWD",
      "amount": 9999,
      "converted": 9999,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 Ninja TB401TW 同規格原購買頁公開價 TWD 9,999，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/he0/hb8/400499548815390.jpg",
    "buyUrl": "https://sharkninja.tw/products/ninja-blender-tb401tw",
    "buyLabel": "SharkNinja 台灣官方商城",
    "specs": [
      "2.1L 調理壺 / 1.9L 調理碗 / 700ml 隨行杯",
      "1200W",
      "110V / 60Hz",
      "重量：約6.5公斤"
    ],
    "description": "週末用 1.9 公升調理碗切碎配料、2.1 公升調理壺打全家份冰沙。上班日只想做一杯果昔，就換上 700 毫升隨行杯。",
    "descriptionSources": ["https://sharkninja.tw/products/ninja-blender-tb401tw", "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Coffee-Machines-Blenders-Juicers/Ninja-Detect-Food-Processor-TB401TW/p/156889"],
    "pros": [
      "1200W 與多容器配置用途彈性高",
      "台灣總代理官網提供同TB401TW新品與一年保固"
    ],
    "cons": [
      "評論數未達標準門檻，屬稀少候選",
      "體積與配件收納需預留空間"
    ],
    "bestFor": "想同時處理冰沙、醬料、切碎與隨行杯飲品的人。",
    "recommendation": "多功能調理參考：同一主機搭配調理壺、調理碗與隨行杯，採台灣總代理同TB401TW新品刊登；配件收納及使用限制仍須按原廠說明。",
    "score": 87,
    "voltage": "110V / 60Hz",
    "warranty": "SharkNinja台灣總代理官方TB401TW商品頁明示1年保固，依台灣原廠條款與購買憑證辦理。",
    "tags": [
      "Ninja",
      "多功能調理",
      "1200W",
      "台灣官方商城"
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ Ninja TB401TW: Momo富邦購物 【NINJA】TB401TW Detect 忍者三層快刀調理機(調理機/果汁機/攪拌機/烘焙) 型號/規格不相符；LBJ Ninja TB401TW: 樂天市場 - 及時雨 高壓恢復選品 及時雨 高壓恢復選品 Ninja Detect 多功能調理機 TB401TW 型號/規格不相符；LBJ Ninja TB401TW: Yahoo購物中心 【NINJA】Detect TB401TW忍者三層快刀智能調理機(調理機、果汁機、攪拌機、烘焙) 型號/規格不相符。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Ninja TB401TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Ninja%20TB401TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Ninja TB401TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Ninja%20TB401TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Ninja TB401TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Ninja%20TB401TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Ninja TB401TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Ninja%20TB401TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Ninja TB401TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Ninja%20TB401TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-costco-vitamix-e310",
    "category": "blender",
    "rank": 24,
    "budget": "premium",
    "channel": "tw",
    "brand": "Vitamix",
    "model": "E310",
    "name": "全營養調理機",
    "price": {
      "currency": "TWD",
      "amount": 15999,
      "converted": 15999,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-15 Costco好市多同E310公開單品價NT$15,999（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h26/h56/489268492075038.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Coffee-Machines-Blenders-Juicers/Vitamix-Blender-E310-Black/p/162761",
    "buyLabel": "Costco 好市多",
    "specs": [
      "1.4L 容杯",
      "1200W",
      "110V / 50-60Hz",
      "美國製"
    ],
    "description": "一兩人份的香蕉牛奶或一小批鷹嘴豆泥，用 1.4 公升容杯就能處理。這款美製黑色調理機採 1200W 馬達，為台灣通路的 110V 版。",
    "descriptionSources": ["https://www.costco.com.tw/Televisions-Appliances/Kitchen-Appliances/Coffee-Machines-Blenders-Juicers/Vitamix-Blender-E310-Black/p/162761"],
    "pros": [
      "品牌與用途明確",
      "通路與價格清楚"
    ],
    "cons": [
      "容量與功能取向差異大",
      "耗材與保固需確認"
    ],
    "bestFor": "想做豆漿、冰沙、濃湯或高馬力調理的人",
    "recommendation": "好市多補充推薦：全營養調理機 評價不錯，補進破壁機分類作為 Costco 候選比較。",
    "score": 88,
    "voltage": "110V / 50-60Hz",
    "warranty": "依 Costco 好市多商品頁與品牌 5 年保固標示",
    "tags": [
      "Costco",
      "好市多",
      "Vitamix",
      "破壁機",
      "高馬力"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 15999,
      "currency": "TWD",
      "converted": 15999,
      "sourceUrl": "https://cost.twgoodie.com/product/162761",
      "sourceTitle": "好市多必買推薦｜Vitamix E310 黑色調理機（1.4 L 容杯） #162761 網購歷史價格",
      "evidenceSnippet": "2026-10-25 的好市多 #162761 Vitamix E310 黑色調理機（1.4 L 容杯） 網購最低紀錄為 NT$15,999。2026-12-05 至 2026-12-28 間另有 19 天的好市多原頁顯示同價、有庫存且可加入購物車。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "以同貨號公開網購價格為準。好市多購買需會員資格，不含聯名卡、黑鑽會員回饋或個人優惠。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Vitamix E310\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Vitamix%20E310%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Vitamix E310\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Vitamix%20E310%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Vitamix E310\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Vitamix%20E310%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Vitamix E310\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Vitamix%20E310%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Vitamix E310\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Vitamix%20E310%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-panasonic-mx-hg4401",
    "category": "blender",
    "rank": 25,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "MX-HG4401",
    "name": "冷熱兩用降噪破壁調理機",
    "price": {
      "currency": "TWD",
      "amount": 4270,
      "converted": 4270,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "basis": "retailer_current",
      "note": "myfone 原頁型號 MX-HG4401、網路限定價 NT$4,270，主購買按鈕可用，原頁狀態為 10 件、原標 NT$5,990。原 PChome 賣場售完；未扣信用卡、會員券或點數。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAYEUA900K4DML/000001_1781585781.jpg",
    "buyUrl": "https://www.myfone.com.tw/mfo/buy/prod/P0000203791886",
    "buyLabel": "myfone 網路門市",
    "installation": {
      "status": "not_stated",
      "note": "myfone 商品頁未列安裝服務；本品為檯面式調理機，需自行組裝杯體並依說明書確認耐熱容量與清潔方式。"
    },
    "specs": [
      "冷熱兩用、六葉不鏽鋼刀、最高約 21,000 rpm",
      "10 段轉速、5 段溫度與自動料理行程",
      "玻璃杯總容量 1.6L；冷飲上限 1.2L／熱飲上限 1.0L",
      "尺寸：寬 20.6 x 深 24.7 x 高 39.9 cm；重量 5 kg",
      "110V / 60Hz；加熱 800W、攪拌 450W"
    ],
    "description": "想自己控制濃湯的溫度和顆粒感，這台降噪調理機有五段溫度和十段轉速可調。玻璃杯製作熱飲上限為 1 公升，冷飲為 1.2 公升。",
    "descriptionSources": ["https://www.myfone.com.tw/mfo/buy/prod/P0000203791886"],
    "pros": [
      "冷飲、熱湯與豆漿等行程整合",
      "容量、尺寸、重量與功率資料完整",
      "台灣 110V／60Hz 公司貨且 myfone 現售"
    ],
    "cons": [
      "玻璃杯與整機 5kg，搬洗較費力",
      "熱飲可用容量只有 1.0L",
      "降噪不代表無聲，高轉速仍有運轉音"
    ],
    "bestFor": "想做濃湯、豆漿與冰沙，並重視玻璃杯及降噪設計的小家庭。",
    "recommendation": "Panasonic 日系破壁機補強：價格與冷熱功能均衡，但容量應依冷／熱上限分開評估。",
    "score": 87,
    "voltage": "110V / 60Hz；加熱 800W、攪拌 450W",
    "warranty": "台灣公司貨 1 年保固（依 Panasonic 保證書）",
    "tags": [
      "冷熱兩用",
      "降噪",
      "玻璃杯",
      "21,000rpm",
      "110V"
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
      "checkedAt": "2026-08-14",
      "note": "已查 Panasonic 台灣產品資訊、PChome 與 exact-model 價格搜尋；僅能重現本輪 NT$4,667，新上市期間尚無可公開驗證的更低可信新品價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic MX-HG4401\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20MX-HG4401%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic MX-HG4401\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20MX-HG4401%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic MX-HG4401\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20MX-HG4401%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic MX-HG4401\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20MX-HG4401%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic MX-HG4401\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20MX-HG4401%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "blender-ninja-bc251twiv1",
    "category": "blender",
    "brand": "Ninja",
    "model": "BC251TWIV1",
    "name": "BLAST MAX 650ml 無線隨行調理機（象牙白台灣公司貨）",
    "rank": 26,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 3590,
      "converted": 3590,
      "basis": "retailer_current",
      "confidence": "2026-12-19 核對原商品主區公開價與供貨條件",
      "note": "SharkNinja 台灣代理商 BC251TWIV1 象牙白單機 NT$3,590，未扣電子報訂閱券。"
    },
    "installation": {
      "status": "not_stated",
      "note": "無固定安裝需求；依原廠說明使用隨附專用充電器，底座保持乾燥。官方頁未列額外到府安裝服務。"
    },
    "image": "https://sharkninja.tw/cdn/shop/files/4e804fc8f9f386f54e43f99525ac7d2f.jpg?v=1776770267",
    "buyUrl": "https://sharkninja.tw/products/blast-max-bc251?variant=44277704523818",
    "buyLabel": "SharkNinja台灣代理官網（象牙白）",
    "specs": [
      "類型：充電式無線隨行調理機；台灣完整SKU BC251TWIV1，象牙白單機",
      "容量：杯身標稱650ml；實際攪拌依杯上MAX FILL最高裝填線，不將杯身滿杯容量視為可裝填量",
      "攪打：立體八葉不鏽鋼CrushBlade刀片；BLEND攪拌、CRUSH壓碎與SMOOTHIE果昔三模式，BLEND約30秒",
      "續航／充電：原廠標示滿電約20次攪打，依食材硬度及模式而變；說明書標示充飽約3小時，電池不可自行更換",
      "用途限制：冷涼果昔、蛋白飲與加液體碎冰；避免25°C以上熱飲、碳酸／起泡液體，不適用乾攪或研磨，不能加熱煮熟食材",
      "尺寸：底寬9.5 × 瓶寬11.5 × 高31.5 cm；官方未另列深度",
      "重量：1.1 kg（官方標示）",
      "供電：電池11.1V DC；原廠專用充電器輸入100–240V、輸出13.3V DC／0.75A；市電頻率與馬達功率未標示",
      "清潔：杯身與刀座為一體不可拆刀；從馬達底座取下杯及蓋後清洗，可放洗碗機上層且不可加熱烘乾，馬達底座不可碰水／浸水",
      "配件：含提把飲用蓋、650ml含刀片調理杯、充電馬達底座、原廠專用充電線、食譜書與說明書；不可用BC151 USB-C線替代",
      "售後：台灣總代理新加坡商維諾瓦台灣分公司；一年有限保固，客服0800-000-605，保固範圍及耗損零件除外依說明書"
    ],
    "description": "健身後可用象牙白無線隨行機現打冷蛋白飲，再拆下底座帶走。杯身標稱 650 毫升，攪打時須依最高裝填線加料，限冷涼飲品。",
    "descriptionSources": ["https://sharkninja.tw/products/blast-max-bc251?variant=44277704523818"],
    "pros": [
      "無線使用，調理杯可從馬達底座取下帶走",
      "三模式與八葉刀座，官方明示較BC151容量及續航升級",
      "台灣代理官網可選定完整SKU，具中文說明書與在地一年有限保固"
    ],
    "cons": [
      "杯身650ml是標稱滿杯容量，實際裝填須遵守MAX FILL",
      "不可熱攪、乾磨或加熱料理，馬達底座不可水洗",
      "需原廠專用充電器，不能沿用BC151的USB-C充電線；內建電池不可自行更換"
    ],
    "bestFor": "需要在家先製作一人份冷涼果昔／蛋白飲、再把杯身帶往辦公室或健身房的人。",
    "recommendation": "無線隨行與小份量冷飲的補充選擇；需要大容量或長時間攪打者，可比較Ninja BN701、TB401TW等台式機。若要加熱料理，另選支援加熱的款式。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 3490,
      "currency": "TWD",
      "converted": 3490,
      "sourceUrl": "https://sharkninja.tw/products/blast-max-bc251?variant=44277704523818",
      "sourceTitle": "SharkNinja 台灣官網｜Ninja BC251TWIV1",
      "evidenceSnippet": "2026-12-14 查核 SharkNinja 台灣官網 商品 BC251TWIV1（Ninja BC251TWIV1），同款新品公開單件價 NT$3,490，當時可下單。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限象牙白 650 ml，未用多色賣場的起價或電子報優惠。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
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
          "query": "site:mobile01.com \"BC251TWIV1\" (問題 OR 故障 OR 心得)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22BC251TWIV1%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97%29"
        },
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"BC251TWIV1\" (問題 OR 故障 OR 心得)",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22BC251TWIV1%22%20%28%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97%29"
        }
      ]
    },
    "score": 84,
    "voltage": "電池11.1V DC；台灣原廠專用充電器100–240V，輸出13.3V DC／0.75A，市電頻率未標示；僅使用隨附台灣公司貨原廠充電器，不可用BC151 USB-C線代替。",
    "warranty": "台灣總代理新加坡商維諾瓦台灣分公司一年有限保固，適用原購買人與正常家庭使用；說明書請於購買後10日內註冊並保留憑證，杯、蓋、刀片等耗損零件依條款。客服0800-000-605。",
    "tags": [
      "無線隨行",
      "單人冷飲",
      "650ml標稱",
      "三模式",
      "台灣公司貨",
      "非加熱型"
    ]
  }
]);
})();
