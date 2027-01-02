(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("waterdispenser", [
  {
    "id": "waterdispenser-3m-s301",
    "rank": 1,
    "topPick": true,
    "brand": "3M",
    "model": "S301",
    "name": "3M S301",
    "image": "https://cs-a.ecimg.tw/items/DAANBRA900ASZRJ/000001_1758695631.jpg",
    "price": {
      "currency": "TWD",
      "amount": 9190,
      "converted": 9190,
      "confidence": "2026-12-23 核對原商品主區公開價與供貨條件",
      "note": "2026-12-23 PChome 同S301公開價NT$9,190，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome（3M官方直營，同型號新刊登）",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI0L-A900KAHPO",
    "specs": [
      "櫥下飲水機：3M S301 櫥下型三道式淨水器 鵝頸款",
      "3M S301櫥下型生飲三道式淨水器-鵝頸款(S004+樹脂軟水+PP三效整合/附流量計/安裝)",
      "櫥下/廚下安裝型",
      "淨水/RO/冷熱功能依商品頁",
      "PChome 24h 可信通路低價"
    ],
    "description": "煮水時在意水垢，又想知道何時該換濾芯，這組廚下淨水器將 PP、軟水樹脂與 S004 濾芯組成三道過濾，並附鵝頸龍頭和流量計。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMCI0L-A900KAHPO"],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "本類 Top Pick：3M S301 價格仍在中低區間，濾材與售後穩定，適合多數家庭先建立可靠廚下淨水。",
    "voltage": "多為 110V 或免插電；需依商品頁確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "1年原廠保固；耗材另計，安裝與額外施工邊界依同型號刊登說明",
    "score": 94,
    "budget": "value",
    "tags": [
      "櫥下淨水",
      "三道式",
      "耗材穩定",
      "櫥下",
      "廚下",
      "淨水",
      "RO"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 7999,
      "currency": "TWD",
      "converted": 7999,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMCI0L-A900KAHPO",
      "sourceTitle": "Lowcast — 3M S301 鵝頸款同PChome SKU價格記錄",
      "evidenceSnippet": "2026-12-02 重查同SKU DMCI0L-A900KAHPO 的Lowcast價格記錄，69天期間最低NT$7,999，12/01日點同額。12/01原商品主區同SKU鵝頸款公開單件折121價NT$7,999、加入購物車可用，PChome倉庫24小時到貨；API庫存20。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-02",
      "note": "採2026-12-01同型號同規格新品的公開單件價，未計個人券、點數或卡回饋。Lowcast記錄期間69天；不宣稱全網或上市以來最低。以當日原頁價格、單件活動、可用購買動作、配送與同SKU庫存存證互證，未由今日現價推定。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"3M S301\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%223M%20S301%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"3M S301\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%223M%20S301%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"3M S301\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%223M%20S301%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"3M S301\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%223M%20S301%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"3M S301\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%223M%20S301%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含標準安裝，貨到後三個工作天內由授權安裝商另行聯繫，週一至週六、限台灣本島；非標準配件、額外施工耗材、馬達／減壓閥及偏遠地區費用另計。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI0L-A900KAHPO",
      "value": 5,
      "count": 5,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "waterdispenser-3m-hfro-800g",
    "rank": 2,
    "topPick": false,
    "brand": "3M",
    "model": "HFRO 800G",
    "name": "3M HFRO 800G",
    "image": "https://cs-a.ecimg.tw/items/DMCI0LA900K3T0I/000001_1781228710.jpg",
    "price": {
      "currency": "TWD",
      "amount": 17900,
      "converted": 17900,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同HFRO 800G公開價NT$17,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI0L-A900KAGVT",
    "specs": [
      "櫥下飲水機：3M HFRO 直出式逆滲透純水機",
      "3M HFRO 櫥下型無桶直出式RO逆滲透純水機/淨水器 800G(到府安裝+鵝頸龍頭)",
      "櫥下/廚下安裝型",
      "淨水/RO/冷熱功能依商品頁",
      "PChome 24h 可信通路低價"
    ],
    "description": "水槽下還要收清潔用品，無桶直出設計省去擺放壓力桶的位置。這款 800G 逆滲透純水機搭配鵝頸龍頭，方便接水煮飯。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMCI0L-A900KAGVT"],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 2 推薦：3M HFRO 800G 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多為 110V 或免插電；需依商品頁確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "1年原廠保固；耗材另計，安裝與額外施工邊界依同型號刊登說明",
    "score": 93,
    "budget": "mid",
    "tags": [
      "RO",
      "無桶直出",
      "櫥下",
      "廚下",
      "淨水"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16826,
      "currency": "TWD",
      "converted": 16826,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMCI0L-A900KAGVT",
      "sourceTitle": "Lowcast 比價趨勢｜PChome 3M HFRO 800G 櫥下型逆滲透純水機",
      "evidenceSnippet": "PChome DMCI0L-A900KAGVT 的3M HFRO 800G 櫥下型逆滲透純水機，Lowcast 共記錄 93 天，2026-11-12 的價格為期間最低 NT$16,826。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "同為附鵝頸龍頭與到府安裝的整機，排除單售濾心。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"3M HFRO 800G\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%223M%20HFRO%20800G%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"3M HFRO 800G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%223M%20HFRO%20800G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"3M HFRO 800G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%223M%20HFRO%20800G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"3M HFRO 800G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%223M%20HFRO%20800G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"3M HFRO 800G\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%223M%20HFRO%20800G%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "原刊登標示到府安裝＋鵝頸龍頭，未見完整標準施工與特殊管線／偏遠地區加價範圍；下單前向3M／通路確認。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI0L-A900KAGVT",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "waterdispenser-everpure-purvive-h300nxt",
    "rank": 3,
    "topPick": false,
    "brand": "EVERPURE",
    "model": "PURVIVE-H300NXT",
    "name": "EVERPURE PURVIVE-H300NXT",
    "image": "https://cs-a.ecimg.tw/items/DMAW25A900G453U/000001_1781668075.jpg",
    "price": {
      "currency": "TWD",
      "amount": 8333,
      "converted": 8333,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 PURVIVE-H300NXT 單件 NT$8,333。單件 97折，活動至 2027/01/04 07:59:59（台灣時間）。本商品刊登較早截止，至 2027/01/03 23:59:59。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "Yahoo購物中心",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/EVERPURE-%E6%84%9B%E6%83%A0%E6%B5%A6-%E6%AB%A5%E4%B8%8B%E5%9E%8B-H300NXT-%E7%94%9F%E9%A3%B2%E6%B7%A8%E6%B0%B4%E5%99%A8-%E5%8D%87%E7%B4%9A%E4%B8%8D%E9%8F%BD%E9%8B%BC%E9%BE%8D%E9%A0%AD-12063907.html",
    "specs": [
      "櫥下飲水機：愛惠浦 EVERPURE PURVIVE-H300NXT單道式廚下型淨水器(升級不鏽鋼龍頭)",
      "EVERPURE愛惠浦 櫥下型 PURVIVE-H300NXT生飲淨水器(升級不鏽鋼龍頭)",
      "櫥下/廚下安裝型",
      "淨水/RO/冷熱功能依商品頁",
      "比價以完整主機為準，排除替換濾芯及配件。"
    ],
    "description": "想在廚房另外設一支飲用水龍頭，可把單道淨水器裝在水槽下方。這組搭配升級的不鏽鋼龍頭，日常裝水壺和接水煮湯都方便。",
    "descriptionSources": [
      "https://tw.buy.yahoo.com/gdsale/EVERPURE-%E6%84%9B%E6%83%A0%E6%B5%A6-%E6%AB%A5%E4%B8%8B%E5%9E%8B-H300NXT-%E7%94%9F%E9%A3%B2%E6%B7%A8%E6%B0%B4%E5%99%A8-%E5%8D%87%E7%B4%9A%E4%B8%8D%E9%8F%BD%E9%8B%BC%E9%BE%8D%E9%A0%AD-12063907.html"
    ],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 3 推薦：EVERPURE PURVIVE-H300NXT 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多為 110V 或免插電；需依商品頁確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "保固依 Yahoo 購物中心及品牌供應商條款，耗材費用另計。",
    "score": 92,
    "budget": "value",
    "tags": [
      "廚下淨水",
      "濾材",
      "櫥下",
      "廚下",
      "淨水",
      "RO"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 7301,
      "currency": "TWD",
      "converted": 7301,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1263331951&cgp=8590",
      "sourceTitle": "LBJ 比價撿便宜｜momo EVERPURE PURVIVE-H300NXT",
      "evidenceSnippet": "momo 商品 13470639（EVERPURE PURVIVE-H300NXT）對應 LBJ 追蹤編號 1263331951，於 2026-11-13 記錄的公開價為期間最低 NT$7,301。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限 PURVIVE-H300NXT 含不鏽鋼龍頭的組合，排除單售濾芯。以同一刊登過往日期的公開價格為準，未扣個人券、點數與信用卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"EVERPURE PURVIVE-H300NXT\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22EVERPURE%20PURVIVE-H300NXT%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"EVERPURE PURVIVE-H300NXT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22EVERPURE%20PURVIVE-H300NXT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"EVERPURE PURVIVE-H300NXT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22EVERPURE%20PURVIVE-H300NXT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"EVERPURE PURVIVE-H300NXT\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22EVERPURE%20PURVIVE-H300NXT%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"EVERPURE PURVIVE-H300NXT\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22EVERPURE%20PURVIVE-H300NXT%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "原廠技師到府標準安裝，額外配管、開孔及拆舊費用請另詢。"
    }
  },
  {
    "id": "waterdispenser-coway-p-150n",
    "rank": 4,
    "topPick": false,
    "brand": "Coway",
    "model": "P-150N",
    "name": "Coway P-150N",
    "image": "https://cs-a.ecimg.tw/items/DMCI1NA900HIJUW/000001_1785391790.jpg",
    "price": {
      "currency": "TWD",
      "amount": 9900,
      "converted": 9900,
      "basis": "retailer_current",
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "note": "2026-12-11 PChome 同P-150N公開價NT$9,900，未另扣個人券、點數與信用卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "PChome 24h購物",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI1N-A900HIJUW",
    "specs": [
      "類型：免插電櫥下型奈米過濾淨水器 P-150N，非 RO、無加熱／製冷功能",
      "組合內容：主機、龍頭及原廠免費基本安裝；軟水淨水器包含於主商品",
      "過濾系統：3＋2 道過濾，奈米高效濾芯與前／後置複合式、台灣專用軟水濾芯",
      "用水條件：無儲水槽、無廢水；直流過濾約 1,000 mL/min",
      "耗材／安裝：依水質及用量更換原廠濾芯；需預留櫥下空間、進水與龍頭孔位"
    ],
    "description": "廚下沒有插座，可用免插電的奈米淨水器。三加二道過濾含軟水濾芯，能直接供應常溫淨水，無須儲水槽，也沒有加熱或製冷功能。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/Coway-%E6%BF%BE%E6%B7%A8%E6%99%BA%E6%8E%A7%E9%A3%B2%E6%B0%B4%E6%A9%9F-%E5%86%B0%E6%BA%AB%E7%9E%AC%E7%86%B1%E6%A1%8C%E4%B8%8A%E5%9E%8B-CHP-7965918.html", "https://24h.pchome.com.tw/prod/DMCI1N-A900HIJUW"],
    "pros": [
      "免插電、無廢水與儲水槽",
      "台灣專用軟水濾芯搭配奈米過濾",
      "含原廠基本安裝與一年保固"
    ],
    "cons": [
      "無加熱或製冷功能，熱飲需另備設備",
      "需預留櫥下空間、進水與龍頭孔位",
      "濾芯依水質及用量更換，非標準施工可能加價"
    ],
    "bestFor": "想要免插電、無RO廢水的櫥下常溫淨水，並重視原廠安裝與耗材取得的人。",
    "recommendation": "櫥下飲水機第 4 推薦：Coway P-150N 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "免插電、無馬達加壓；無廢水，不需 RO 排水或加熱電源。",
    "warranty": "原廠保固一年；需至官方網站登錄，非人為瑕疵／故障提供到府診斷及送修，濾心等耗材另計。",
    "score": 91,
    "budget": "value",
    "tags": [
      "櫥下淨水",
      "含安裝",
      "櫥下",
      "廚下",
      "淨水",
      "免插電"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 8910,
      "currency": "TWD",
      "converted": 8910,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMCI1N-A900HIJUW",
      "sourceTitle": "Lowcast 比價趨勢：PChome Coway 奈米超淨化櫥下型淨水器P-150N(含龍頭,原廠到府安裝)",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DMCI1N-A900HIJUW 的66天記錄摘要最低為 NT$8,910，2026-11-23歷史點同額；當日原主頁同P-150N公開單件價8,910、可宅配與可用購買動作，API Qty 2。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-27",
      "note": "僅為同型號同規格、同一PChome新品刊登66天可驗證價格記錄最低，不保證全網或上市以來最低；66天為來源摘要明示範圍，初始圖表載入29天。未扣個人券、點數、信用卡回饋、贈品或會員個人優惠。原日為公開單件活動價，保留為過去記錄，是否仍適用以現行購買頁為準。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Coway P-150N\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Coway%20P-150N%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Coway P-150N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Coway%20P-150N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Coway P-150N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Coway%20P-150N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Coway P-150N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Coway%20P-150N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Coway P-150N\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Coway%20P-150N%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "含原廠免費基本安裝，限台灣本島；偏遠地區、非標準配件、額外施工及耗材另計，外島暫無安裝服務。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI1N-A900HIJUW",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "waterdispenser-panasonic-tk-cb30",
    "rank": 5,
    "topPick": false,
    "brand": "Panasonic",
    "model": "TK-CB30",
    "name": "Panasonic TK-CB30",
    "image": "https://cs-a.ecimg.tw/items/DMCI0PA900HEQ1J/000001_1756977419.jpg",
    "price": {
      "currency": "TWD",
      "amount": 12900,
      "converted": 12900,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome TK-CB30 品號公開報價 NT$12,900。未另扣個人券、點數或刷卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI0P-A900HEQ1J",
    "specs": [
      "櫥下型淨水器 TK-CB30",
      "濾芯壽命顯示及換芯燈號提醒",
      "斷電後可保留濾芯使用紀錄",
      "濾芯參考壽命約 2 年，依地區水質和用量而異",
      "適用合格台灣自來水，需定期清洗住宅儲水設備"
    ],
    "description": "經常忘記上次何時換濾芯，可以從這台櫥下型淨水器查看剩餘壽命，並依燈號安排更換。即使家中停電，濾芯使用紀錄也會保留。",
    "descriptionSources": [
      "https://www.panasonic.com/tw/consumer/health/water/water-purifier/tk-cb30.html",
      "https://24h.pchome.com.tw/prod/DMCI0P-A900HEQ1J"
    ],
    "pros": [
      "可直接查看濾芯剩餘壽命",
      "斷電後可沿用先前的換芯紀錄"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "想掌握換芯時間，可比較這款的壽命指示和燈號提醒。先確認家中水源、櫥下換芯空間、安裝費和濾芯價格。",
    "voltage": "多為 110V 或免插電；需依商品頁確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；耗材另計",
    "score": 90,
    "budget": "value",
    "tags": [
      "櫥下淨水",
      "國際牌",
      "濾芯更換提醒",
      "斷電記憶"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 11352,
      "currency": "TWD",
      "converted": 11352,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI0P-A900HEQ1J",
      "sourceTitle": "PChome 商品頁：【Panasonic 國際牌】櫥下型淨水器 TK-CB30 / ☆贈統一超商禮券500元【Panasonic 國際牌】櫥下型淨水器 TK-CB30",
      "evidenceSnippet": "PChome 商品 API 於 2026-07-10 回傳同一商品頁「【Panasonic 國際牌】櫥下型淨水器 TK-CB30 / ☆贈統一超商禮券500元【Panasonic 國際牌】櫥下型淨水器 TK-CB30」查核價 NT$11,352，低於原先記錄史低。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-07-10",
      "note": "採用 PChome 24h 同一商品頁可公開查核現價作為本次觀測到的最低價；同型號/規格並排除會員個人化折扣、信用卡回饋、點數、二手、福利品、展示機、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic TK-CB30\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20TK-CB30%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic TK-CB30\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20TK-CB30%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic TK-CB30\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20TK-CB30%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic TK-CB30\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20TK-CB30%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic TK-CB30\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20TK-CB30%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-bwt-slim-3",
    "rank": 6,
    "topPick": false,
    "brand": "BWT",
    "model": "Slim 3",
    "name": "BWT Slim 3",
    "image": "https://cs-a.ecimg.tw/items/QFAX6BA9009Y2C3/000001_1760596937.jpg",
    "price": {
      "currency": "TWD",
      "amount": 17550,
      "converted": 17550,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome Slim 3 品號公開折扣價 NT$17,550。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/QFAX6B-A9009Y2C3",
    "specs": [
      "櫥下飲水機：【BWT德國倍世】【台灣總代理】BWT PURE SLIM生飲水淨水器 SLIM 3",
      "【BWT德國倍世】三道式櫥下生飲水淨水器 (SLIM 3) (免插電)",
      "櫥下/廚下安裝型",
      "淨水/RO/冷熱功能依商品頁",
      "PChome 24h 可信通路低價"
    ],
    "description": "老廚房不方便增設插座，這款三道式淨水器免插電，可安裝在水槽下方。想在洗菜備料的同時接一壺過濾水，也能保留檯面空間。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/QFAX6B-A9009Y2C3"
    ],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 6 推薦：BWT Slim 3 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多為 110V 或免插電；需依商品頁確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；耗材另計",
    "score": 89,
    "budget": "mid",
    "tags": [
      "櫥下",
      "歐系濾材",
      "廚下",
      "淨水",
      "RO"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16554,
      "currency": "TWD",
      "converted": 16554,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1262724683&cgp=19500",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【BWT 德國倍世】SLIM 3 三道式羽纖生飲水淨水器(免插電不排廢水)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【BWT 德國倍世】SLIM 3 三道式羽纖生飲水淨水器(免插電不排廢水)」最低價為 NT$16,554，最低點日期 2026-02-13。",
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
          "query": "site:reddit.com \"BWT Slim 3\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BWT%20Slim%203%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BWT Slim 3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BWT%20Slim%203%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BWT Slim 3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BWT%20Slim%203%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BWT Slim 3\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BWT%20Slim%203%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BWT Slim 3\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BWT%20Slim%203%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/QFAX6B-A9009Y2C3",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "waterdispenser-sakura-p0261-600g",
    "rank": 7,
    "topPick": false,
    "brand": "SAKURA",
    "model": "P0261 600G",
    "name": "SAKURA P0261 600G",
    "image": "https://cs-a.ecimg.tw/items/DMCI1IA900ICM86/000001_1739267875.jpg",
    "price": {
      "currency": "TWD",
      "amount": 16110,
      "converted": 16110,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-13 PChome 同P0261 600G公開價NT$16,110，未另扣個人券、點數與信用卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI1I-A900ICM86",
    "specs": [
      "櫥下飲水機：SAKURA RO廚下逆滲透淨水器 P0261/P-0261(600G)",
      "【SAKURA 櫻花】RO廚下逆滲透淨水器 P0261/P-0261(600G)◆送標準安裝",
      "櫥下/廚下安裝型",
      "淨水/RO/冷熱功能依商品頁",
      "PChome 24h 可信通路低價"
    ],
    "description": "想裝 600G 廚下逆滲透淨水器，也在意日後耗材好不好找，這款第三道使用 F0186 RO 膜，換芯時能直接按料號選購。",
    "descriptionSources": ["https://shop.sakura.com.tw/zh-TW/products/p0261", "https://24h.pchome.com.tw/prod/DMCI1I-A900ICM86"],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 7 推薦：SAKURA P0261 600G 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多為 110V 或免插電；需依商品頁確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；耗材另計",
    "score": 88,
    "budget": "mid",
    "tags": [
      "RO",
      "廚下",
      "櫥下",
      "淨水"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 14499,
      "currency": "TWD",
      "converted": 14499,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI1I-A900ICM86",
      "sourceTitle": "PChome｜SAKURA P0261 600G",
      "evidenceSnippet": "2026-11-12 查核 PChome 商品 DMCI1I-A900ICM86（SAKURA P0261 600G），同款新品公開單件價 NT$14,499，當時庫存 15 件。同日公開紀錄見查核來源。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-26",
      "note": "限 600G 廚下逆滲透淨水器主機，不含額外施工或材料。採本站歷次查核中可驗證的低點，未另扣個人券、點數與信用卡回饋。原通路頁會隨活動變價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SAKURA P0261 600G\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20P0261%20600G%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA P0261 600G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20P0261%20600G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA P0261 600G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20P0261%20600G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA P0261 600G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20P0261%20600G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA P0261 600G\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20P0261%20600G%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-philips-aut7005",
    "rank": 8,
    "topPick": false,
    "brand": "Philips",
    "model": "AUT7005",
    "name": "Philips AUT7005",
    "image": "https://cs-a.ecimg.tw/items/DMAC6RA900IUC3J/000001_1761017834.png",
    "price": {
      "currency": "TWD",
      "amount": 25999,
      "converted": 25999,
      "basis": "retailer_current",
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "note": "2026-12-11 PChome 同AUT7005公開價NT$25,999，未另扣個人券、點數與信用卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAC6R-A900IUC3J",
    "specs": [
      "櫥下飲水機：PHILIPS 飛利浦 AUT7005 RO 櫥下式即熱淨水器 櫥下設備 櫥下飲水機",
      "櫥下/廚下安裝型",
      "淨水/RO/冷熱功能依商品頁",
      "PChome 24h 可信通路低價"
    ],
    "description": "泡綠茶和手沖咖啡想用不同水溫，這款廚下 RO 即熱淨水器可選五段溫度。從龍頭就能接常溫水或熱水，毋須另外燒一壺。",
    "descriptionSources": ["https://www.philips.com.tw/c-p/AUT7005_96/philips-under-the-sink-system", "https://24h.pchome.com.tw/prod/DMAC6R-A900IUC3J"],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 8 推薦：Philips AUT7005 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多為 110V 或免插電；需依商品頁確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；耗材另計",
    "score": 87,
    "budget": "mid",
    "tags": [
      "RO",
      "瞬熱",
      "櫥下",
      "廚下",
      "淨水"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 22800,
      "currency": "TWD",
      "converted": 22800,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1269639153&cgp=28999",
      "sourceTitle": "比價撿便宜：Momo Philips AUT7005 RO 廚下型瞬熱淨水器完整主機價格歷史",
      "evidenceSnippet": "LBJ 既有 momo 品號 14917456、PID 1269639153 的 Philips AUT7005 完整主機價格曲線，2026-11-12 出現 NT$22,800。momo 原頁本次仍顯示同型促銷價 NT$22,800、2 年保固和庫存低於 4 組。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-11-13",
      "note": "完整主機公開促銷價，限量 30 台，未扣刷卡、折價券或點數。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips AUT7005\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20AUT7005%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips AUT7005\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20AUT7005%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips AUT7005\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20AUT7005%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips AUT7005\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20AUT7005%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips AUT7005\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20AUT7005%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAC6R-A900IUC3J",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "waterdispenser-brita-mypure-gr1000",
    "rank": 9,
    "topPick": false,
    "brand": "BRITA",
    "model": "mypure GR1000",
    "name": "BRITA mypure GR1000",
    "image": "https://cs-a.ecimg.tw/items/DMCI01A900JV0NP/000001_1774843160.jpg",
    "price": {
      "currency": "TWD",
      "amount": 16020,
      "converted": 16020,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome mypure GR1000 品號公開折扣價 NT$16,020。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI24-A900K16I2",
    "specs": [
      "櫥下飲水機：Brita mypure RO直輸淨水系統 GR1000",
      "mypure RO直輸淨水系統GR1000",
      "櫥下/廚下安裝型",
      "淨水/RO/冷熱功能依商品頁",
      "PChome 24h 可信通路低價"
    ],
    "description": "一次要裝滿煮湯的鍋子和家人的水壺，大水量 RO 直輸系統可直接取水。這款以兩支濾芯做五重過濾，搭配杜邦逆滲透膜。",
    "descriptionSources": [
      "https://store.brita.tw/products/mypure-gr1000-dark-grey",
      "https://24h.pchome.com.tw/prod/DMCI24-A900K16I2"
    ],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 9 推薦：BRITA mypure GR1000 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多為 110V 或免插電；需依商品頁確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；耗材另計",
    "score": 86,
    "budget": "mid",
    "tags": [
      "RO",
      "直輸",
      "櫥下",
      "廚下",
      "淨水"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 14596,
      "currency": "TWD",
      "converted": 14596,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI24-A900K16I2",
      "sourceTitle": "BRITA mypure GR1000 原商品頁",
      "evidenceSnippet": "2026-12-04 原商品主標題：mypure GR1000 RO直輸淨水系統(免費基本到府安裝)；PChome DMCI24-A900K16I2 原商品主區、完整型號／選定版本及可用購買動作已人工核對，API Qty 7；採公開價 NT$14,596。 下單再折可由同頁公開單件／門檻活動與 SKU API 互證，未計入個人券、點數與信用卡回饋。 低於原有同款紀錄。",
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
          "query": "site:reddit.com \"BRITA mypure GR1000\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BRITA%20mypure%20GR1000%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BRITA mypure GR1000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BRITA%20mypure%20GR1000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BRITA mypure GR1000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BRITA%20mypure%20GR1000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BRITA mypure GR1000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BRITA%20mypure%20GR1000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BRITA mypure GR1000\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BRITA%20mypure%20GR1000%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI24-A900K16I2",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "waterdispenser-bwt-slim-ro-df",
    "rank": 10,
    "topPick": false,
    "brand": "BWT",
    "model": "Slim RO DF",
    "name": "BWT Slim RO DF",
    "image": "https://cs-a.ecimg.tw/items/QFAX6BA9009Y2E9/000001_1760596811.jpg",
    "price": {
      "currency": "TWD",
      "amount": 24120,
      "converted": 24120,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome Slim RO DF 品號公開折扣價 NT$24,120。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/QFAX6B-A9009Y2E9",
    "specs": [
      "櫥下飲水機：【BWT德國倍世】【台灣總代理】BWT SLIM RO DF (直接供水)RO逆滲透生飲水淨水器",
      "【德國倍世 BWT】二道式廚下型 RO 逆滲透生飲級淨水器 SLIM RO DF (無桶直出)",
      "櫥下/廚下安裝型",
      "淨水/RO/冷熱功能依商品頁",
      "PChome 24h 可信通路低價"
    ],
    "description": "水槽下被排水管占去不少空間，想裝逆滲透淨水器可考慮這款兩道式設計。採無桶直出供水，免替儲水桶另外留位置。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/QFAX6B-A9009Y2E9"
    ],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 10 推薦：BWT Slim RO DF 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多為 110V 或免插電；需依商品頁確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；耗材另計",
    "score": 85,
    "budget": "mid",
    "tags": [
      "RO",
      "櫥下",
      "廚下",
      "淨水"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 23584,
      "currency": "TWD",
      "converted": 23584,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1108982792&cgp=26800",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【BWT 德國倍世】SLIM RO DF 直流式羽纖生飲水淨水器",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【BWT 德國倍世】SLIM RO DF 直流式羽纖生飲水淨水器」最低價為 NT$23,584，最低點日期 2026-02-03。",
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
          "query": "site:reddit.com \"BWT Slim RO DF\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BWT%20Slim%20RO%20DF%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BWT Slim RO DF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BWT%20Slim%20RO%20DF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BWT Slim RO DF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BWT%20Slim%20RO%20DF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BWT Slim RO DF\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BWT%20Slim%20RO%20DF%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BWT Slim RO DF\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BWT%20Slim%20RO%20DF%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-everpure-hs188-4h2",
    "rank": 11,
    "topPick": false,
    "brand": "EVERPURE",
    "model": "HS188 + 4H2",
    "name": "EVERPURE HS188 + 4H2",
    "image": "https://img.yec.tw/zp/MerchandiseImages/03D6EF3268-SP-22324071.jpg",
    "price": {
      "currency": "TWD",
      "amount": 19391,
      "converted": 19391,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 HS188 + 4H2 單組 NT$19,391。單件 97折，活動至 2027/01/04 07:59:59（台灣時間）。本商品刊登較早截止，至 2027/01/03 23:59:59。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
    },
    "channel": "tw",
    "buyLabel": "Yahoo 購物中心｜HS188＋4H2",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/%E6%84%9B%E6%83%A0%E6%B5%A6-HS188-%E7%86%B1%E9%A3%B2%E6%A9%9F-4H2-%E7%94%9F%E9%A3%B2%E6%B7%A8%E6%B0%B4%E5%99%A8-12029795.html",
    "specs": [
      "櫥下飲水機：愛惠浦 HS188+PURVIVE-4H2雙溫系統單道式廚下型淨水器",
      "EVERPURE愛惠浦 雙溫櫥下型 HS188熱飲機+4H2生飲淨水器",
      "櫥下/廚下安裝型",
      "雙溫防燙龍頭，單道 4H2 生飲淨水器",
      "原廠到府標準安裝"
    ],
    "description": "既要淨水也要隨手泡熱茶，這組將 HS188 熱飲機接上 4H2 單道淨水器。雙溫防燙龍頭能在同一個位置取用兩種水溫。",
    "descriptionSources": [
      "https://tw.buy.yahoo.com/gdsale/%E6%84%9B%E6%83%A0%E6%B5%A6-HS188-%E7%86%B1%E9%A3%B2%E6%A9%9F-4H2-%E7%94%9F%E9%A3%B2%E6%B7%A8%E6%B0%B4%E5%99%A8-12029795.html"
    ],
    "pros": [
      "整組含淨水器和熱飲機",
      "雙溫防燙龍頭",
      "含到府標準安裝"
    ],
    "cons": [
      "需預留濾心更換空間",
      "濾心耗材另計",
      "特殊開孔、改管與額外材料須另詢"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 11 推薦：EVERPURE HS188 + 4H2 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "熱飲機須接電，請按原廠銘牌核對插座電壓與供電容量。",
    "warranty": "原廠 3 年有限保固，範圍依新品保固說明，耗材另計。",
    "score": 84,
    "budget": "mid",
    "tags": [
      "雙溫",
      "櫥下",
      "廚下",
      "淨水"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 16991,
      "currency": "TWD",
      "converted": 16991,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1172935135&cgp=20990",
      "sourceTitle": "LBJ 比價撿便宜｜momo EVERPURE HS188 + 4H2",
      "evidenceSnippet": "momo 商品 8041741（EVERPURE HS188 + 4H2）對應 LBJ 追蹤編號 1172935135，於 2026-11-13 記錄的公開價為期間最低 NT$16,991。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-27",
      "note": "限 HS188 與 4H2 雙溫櫥下完整組合，排除單售濾芯。以同一刊登過往日期的公開價格為準，未扣個人券、點數與信用卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"EVERPURE HS188 + 4H2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22EVERPURE%20HS188%20%2B%204H2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"EVERPURE HS188 + 4H2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22EVERPURE%20HS188%20%2B%204H2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"EVERPURE HS188 + 4H2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22EVERPURE%20HS188%20%2B%204H2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"EVERPURE HS188 + 4H2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22EVERPURE%20HS188%20%2B%204H2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"EVERPURE HS188 + 4H2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22EVERPURE%20HS188%20%2B%204H2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "原廠技師免費到府標準安裝，特殊施工與額外材料請先確認報價。"
    }
  },
  {
    "id": "waterdispenser--uw-2262hw-1",
    "rank": 12,
    "topPick": false,
    "brand": "賀眾牌",
    "model": "UW-2262HW-1",
    "name": "賀眾牌 UW-2262HW-1",
    "image": "https://cs-a.ecimg.tw/items/DMAWEMA900GDIXH/000001_1774485785.jpg",
    "price": {
      "currency": "TWD",
      "amount": 20900,
      "converted": 20900,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同UW-2262HW-1公開價NT$20,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome 24h購物",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAWEM-A900GDIXH",
    "specs": [
      "櫥下飲水機：賀眾牌廚下型冷熱飲水機UW-2262HW-1",
      "廚下型節能冷熱飲水機UW-2262HW-1",
      "櫥下/廚下安裝型",
      "電壓：110V 60Hz",
      "本產品不含濾芯，需另搭淨水設備",
      "PChome 24h 可信通路低價"
    ],
    "description": "家裡已有淨水設備，想增加冷熱兩種出水選擇，可以接上這台 110V 廚下飲水機。主機本身不含濾芯，需另搭前端淨水器。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAWEM-A900GDIXH"],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "主機不含濾芯，淨水設備、濾材與安裝費需另計",
      "需確認 110V 插座與進排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 12 推薦：賀眾牌 UW-2262HW-1 提供廚下冷熱飲水功能，但主機不含濾芯，選購時需把淨水設備、濾材與安裝費一併估入。",
    "voltage": "110V 60Hz；需確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；耗材另計",
    "score": 83,
    "budget": "mid",
    "tags": [
      "冷熱",
      "廚下",
      "櫥下",
      "飲水機"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 17765,
      "currency": "TWD",
      "converted": 17765,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1198973562&cgp=20900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：賀眾牌 UW-2262HW-1廚下型冷熱飲水機(廚下型/賀眾)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / 賀眾牌 UW-2262HW-1廚下型冷熱飲水機(廚下型/賀眾)」最低價為 NT$17,765，最低點日期 2025-04-16。",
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
          "query": "site:reddit.com \"賀眾牌 UW-2262HW-1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22%E8%B3%80%E7%9C%BE%E7%89%8C%20UW-2262HW-1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"賀眾牌 UW-2262HW-1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22%E8%B3%80%E7%9C%BE%E7%89%8C%20UW-2262HW-1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"賀眾牌 UW-2262HW-1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22%E8%B3%80%E7%9C%BE%E7%89%8C%20UW-2262HW-1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"賀眾牌 UW-2262HW-1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22%E8%B3%80%E7%9C%BE%E7%89%8C%20UW-2262HW-1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"賀眾牌 UW-2262HW-1\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22%E8%B3%80%E7%9C%BE%E7%89%8C%20UW-2262HW-1%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAWEM-A900GDIXH",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "waterdispenser--hs-400g",
    "rank": 13,
    "topPick": false,
    "brand": "豪星",
    "model": "HS-400G",
    "name": "豪星 HS-400G",
    "image": "https://cs-a.ecimg.tw/items/DSBE1FA900HR4A5/000001_1724404701.jpg",
    "price": {
      "currency": "TWD",
      "amount": 16800,
      "converted": 16800,
      "confidence": "2026-12-03 核對原商品主區公開價與供貨條件",
      "note": "2026-12-03 PChome 同HS-400G公開價NT$16,800，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome 24h｜同型號新品",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBE1F-A900HR4A5",
    "specs": [
      "櫥下飲水機：【豪星HaoHsing】HS-400G 廚下直輸RO淨水器【贈標準安裝】",
      "櫥下/廚下安裝型",
      "淨水/RO/冷熱功能依商品頁",
      "PChome 24h 可信通路低價"
    ],
    "description": "兩人住家想把接飲用水的位置留在廚房，400G 直輸式 RO 淨水器能裝在水槽下。採無儲水桶設計，適合櫃內空間較小的配置。",
    "descriptionSources": ["https://www.hao-hsing.com.tw/product-detail.php?Key=7", "https://24h.pchome.com.tw/prod/DSBE1F-A900HR4A5"],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 13 推薦：豪星 HS-400G 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "多為 110V 或免插電；需依商品頁確認插座、龍頭孔、進排水與櫥下空間",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；耗材另計",
    "score": 82,
    "budget": "mid",
    "tags": [
      "RO",
      "廚下直輸",
      "櫥下",
      "廚下",
      "淨水"
    ],
    "category": "waterdispenser",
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
      "note": "已逐筆查 BigGo 730 天價格歷史、FindPrice僅作現價/比價查核、LBJ 有查詢並嘗試讀取歷史價格但未取得可採用同型號可信新品史低；未找到同型號/同尺寸/同規格且屬可信新品通路的可公開驗證歷史最低價；排除候選：LBJ 豪星 HS-400G: Momo富邦購物 (店+)思維康SWEETCOM 豪星 HAOHSING 適HS-400G機型 PPC複合濾芯/RO逆滲透膜/後置活性碳濾芯 最低價 NT$931 低於現價合理比例，疑似月付/配件/錯類；LBJ 豪星 HS-400G: 樂天市場 - 天溢淨水設計館 天溢淨水設計館 【豪星HaoHsing】後置活性碳濾芯 C10HF-400G-03【HS-400G第三道濾心】【HS-400G-C1】 非採用通路或含排除條件；LBJ 豪星 HS-400G: 樂天市場 - 天溢淨水設計館 天溢淨水設計館 【豪星HaoHsing】PPC複合濾芯 C10HF-400G-01【HS-400G第一道濾心】【HS-400G-C1】 非採用通路或含排除條件。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"豪星 HS-400G\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22%E8%B1%AA%E6%98%9F%20HS-400G%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"豪星 HS-400G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22%E8%B1%AA%E6%98%9F%20HS-400G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"豪星 HS-400G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22%E8%B1%AA%E6%98%9F%20HS-400G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"豪星 HS-400G\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22%E8%B1%AA%E6%98%9F%20HS-400G%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"豪星 HS-400G\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22%E8%B1%AA%E6%98%9F%20HS-400G%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-sakura-p0563",
    "rank": 14,
    "topPick": false,
    "brand": "SAKURA",
    "model": "P0563",
    "name": "SAKURA P0563",
    "image": "https://cs-a.ecimg.tw/items/DMBM2HA900GH7MW/000001_1770018742.jpg",
    "price": {
      "currency": "TWD",
      "amount": 25020,
      "converted": 25020,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome P0563 品號公開折扣價 NT$25,020。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "PChome",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAWFM-A900H55UK",
    "specs": [
      "櫥下觸控式熱飲機；需搭配過濾後潔淨水，非內建RO一體機",
      "熱水儲水量：4.2L；750W加熱",
      "電源：110V／60Hz",
      "主機尺寸：寬22.6 x 深31.5 x 高35.6 cm",
      "材質：SUS304熱膽、SUS316加熱管",
      "適用水壓：1–4kg/cm²",
      "安全：過熱保護、防空燒保護、漏電斷路器與漏水保護",
      "節能：內建8小時保溫不加熱；24小時標準化備用損失0.680kWh"
    ],
    "description": "家人早餐接連沖咖啡和燕麥飲，4.2 公升儲熱槽可預先備好熱水。這款觸控式廚下熱飲機需要接入已經過濾的水源。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMAWFM-A900H55UK"
    ],
    "pros": [
      "品牌濾材與售後據點較穩定",
      "涵蓋單純淨水、RO 與加熱/冷熱整合",
      "特別留意濾心與安裝條件"
    ],
    "cons": [
      "需確認櫥下空間與龍頭孔位",
      "濾心耗材與安裝費可能另計",
      "部分 RO/加熱機需插座與排水條件",
      "需搭配前端淨水設備；商品不是內建RO一體機，P0563／P0563B實際出貨尾碼需通路確認。"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 14 推薦：SAKURA P0563 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "110V／60Hz，750W；原PChome exact P0563頁規格明示，廚下需合適接地插座。",
    "warranty": "依 PChome 24h 與品牌/供應商頁面標示；耗材另計",
    "score": 81,
    "budget": "mid",
    "tags": [
      "熱飲機",
      "廚下",
      "櫥下",
      "淨水",
      "RO"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 24464,
      "currency": "TWD",
      "converted": 24464,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAWFM-A900H55UK",
      "sourceTitle": "PChome 24h 購物：SAKURA 櫻花 廚下觸控式熱飲機(P0563)",
      "evidenceSnippet": "PChome 24h 購物於 2026-08-21 顯示同型號可信新品公開價 NT$24,464，低於既有史低 NT$25,020。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-08-21",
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
          "query": "site:reddit.com \"SAKURA P0563\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20P0563%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA P0563\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20P0563%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA P0563\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20P0563%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA P0563\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20P0563%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA P0563\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20P0563%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-coway-noble-chp-3140n",
    "rank": 15,
    "topPick": false,
    "brand": "Coway",
    "model": "NOBLE CHP-3140N",
    "name": "Coway NOBLE CHP-3140N",
    "image": "https://www.3-heart.com.tw/uploads/product/202511/560_560/202512171608075758.jpg",
    "price": {
      "currency": "TWD",
      "amount": 59800,
      "converted": 59800,
      "confidence": "2026-12-29 核對同型號主商品、單件報價及可購狀態",
      "note": "2026-12-29 三心科技 CHP-3140N 單組 NT$59,800，含基本到府安裝，施工日期與額外費用須先確認。",
      "basis": "retailer_current"
    },
    "channel": "tw",
    "buyLabel": "三心科技｜含基本到府安裝",
    "buyUrl": "https://www.3-heart.com.tw/product-355.html",
    "specs": [
      "Coway NOBLE CHP-3140N 櫥下瞬冰瞬熱飲水機",
      "隱藏式感應龍頭，四道奈米過濾",
      "冰水、常溫及 45、70、90°C 熱水",
      "含基本到府安裝"
    ],
    "description": "想讓流理台保持俐落，可用隱藏式感應龍頭取水。這台四道奈米過濾飲水機提供冰水和常溫水，熱飲可選 45、70 或 90°C。",
    "descriptionSources": ["https://www.3-heart.com.tw/product-355.html"],
    "pros": [
      "冰水、常溫及三段熱水",
      "龍頭採感應操作",
      "售價含基本到府安裝"
    ],
    "cons": [
      "須有符合原廠要求的 220V 獨立迴路",
      "濾心為另購耗材",
      "特殊施工與材料費另詢"
    ],
    "bestFor": "想把廚房飲水、淨水與加熱功能收進櫥下，並重視耗材取得與售後服務的人。",
    "recommendation": "櫥下飲水機第 15 推薦：Coway NOBLE CHP-3140N 在價格、評價、品牌通路與售後取得性之間表現均衡，適合納入同類比較。",
    "voltage": "220V／60Hz；原廠要求 15A 獨立迴路與獨用插座，不可接變壓器。安裝前確認進排水與櫥下空間。",
    "warranty": "三心科技未明列本款保固期限，請購前確認原廠保固、到府服務及耗材費用。",
    "score": 80,
    "budget": "premium",
    "tags": [
      "瞬冰瞬熱",
      "旗艦",
      "櫥下",
      "廚下",
      "淨水"
    ],
    "category": "waterdispenser",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 53820,
      "currency": "TWD",
      "converted": 53820,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMCI1N-A900J5L16",
      "sourceTitle": "Lowcast 比價趨勢：PChome Coway NOBLE 智感櫥下型瞬冰瞬熱飲水機 CHP-3140N (極美智感龍頭/原廠安裝/配置前置軟水濾芯/220V)",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DMCI1N-A900J5L16 的 63 天價格記錄最低為 NT$53,820，2026-11-23 歷史點同額；當日原頁同款主商品公開價、可購動作及配送可重現，API Qty 5。",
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
          "query": "site:reddit.com \"Coway NOBLE CHP-3140N\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Coway%20NOBLE%20CHP-3140N%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Coway NOBLE CHP-3140N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Coway%20NOBLE%20CHP-3140N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Coway NOBLE CHP-3140N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Coway%20NOBLE%20CHP-3140N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Coway NOBLE CHP-3140N\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Coway%20NOBLE%20CHP-3140N%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Coway NOBLE CHP-3140N\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Coway%20NOBLE%20CHP-3140N%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "三心科技含基本到府安裝，額外施工、配電與材料費須先核對。"
    }
  },
  {
    "id": "waterdispenser-extra-16-dsbe1fa900gsoln",
    "category": "waterdispenser",
    "rank": 16,
    "budget": "premium",
    "channel": "tw",
    "brand": "EVERPOLL",
    "model": "EVB-298-E",
    "name": "櫥下型雙溫 UV 觸控飲水機",
    "price": {
      "currency": "TWD",
      "amount": 30600,
      "converted": 30600,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome EVB-298-E 品號公開折扣價 NT$30,600。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DSBE1FA900GSOLN/000001_1698896380.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI17-A900I6OFW",
    "buyLabel": "PChome",
    "specs": [
      "櫥下型",
      "雙溫",
      "UV 滅菌",
      "觸控"
    ],
    "description": "早上泡茶、運動後裝水，希望都能在同一支龍頭操作，這款櫥下飲水機可用觸控切換兩種水溫，機內另有紫外線處理功能。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMCI17-A900I6OFW"
    ],
    "pros": [
      "櫥下節省檯面",
      "UV 與雙溫適合家庭"
    ],
    "cons": [
      "需安裝與櫃內空間",
      "淨水系統搭配需確認"
    ],
    "bestFor": "規劃廚下淨水/飲水系統，想比較 RO、瞬熱、冷熱與安裝條件的人。",
    "recommendation": "補充推薦：櫥下型雙溫 UV 觸控飲水機 的優勢在櫥下節省檯面，但仍建議把需安裝與櫃內空間納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "櫥下",
      "UV",
      "雙溫"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 30600,
      "currency": "TWD",
      "converted": 30600,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMCI17-A900I6OFW",
      "sourceTitle": "Lowcast 比價趨勢：PChome 麗水生活 EVERPOLL愛科濾淨EVB-298-E廚下雙溫UV觸控飲水機 廚下加熱 廚房飲水機",
      "evidenceSnippet": "Lowcast 同一 PChome SKU DMCI17-A900I6OFW 的64天記錄摘要最低為 NT$30,600，2026-11-22歷史點同額；當日原主頁同EVB-298-E公開單件價30,600、可宅配與可用購買動作，API Qty 4。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-27",
      "note": "僅為同型號同規格、同一PChome新品刊登64天可驗證價格記錄最低，不保證全網或上市以來最低；64天為來源摘要明示範圍，初始圖表載入29天。未扣個人券、點數、信用卡回饋、贈品或會員個人優惠。原日為公開單件活動價，保留為過去記錄，是否仍適用以現行購買頁為準。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"EVERPOLL EVB-298-E\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22EVERPOLL%20EVB-298-E%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"EVERPOLL EVB-298-E\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22EVERPOLL%20EVB-298-E%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"EVERPOLL EVB-298-E\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22EVERPOLL%20EVB-298-E%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"EVERPOLL EVB-298-E\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22EVERPOLL%20EVB-298-E%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"EVERPOLL EVB-298-E\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22EVERPOLL%20EVB-298-E%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-extra-17-dmci2fa900jbnk6",
    "category": "waterdispenser",
    "rank": 17,
    "budget": "premium",
    "channel": "tw",
    "brand": "Culligan",
    "model": "US-201C-TW",
    "name": "聲控櫥下 RO 瞬熱飲水機",
    "price": {
      "currency": "TWD",
      "amount": 45800,
      "converted": 45800,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-29 PChome US-201C-TW 單件 NT$45,800。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMCI2FA900JBNK6/000001_1782095017.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI2F-A900JBNK6",
    "buyLabel": "PChome",
    "specs": [
      "櫥下 RO",
      "瞬熱",
      "聲控龍頭",
      "Wi-Fi",
      "220V / 50Hz / 2200W，建議專用迴路"
    ],
    "description": "揉麵團時雙手沾滿麵粉，可透過聲控龍頭操作取水。廚下主機整合 RO 逆滲透與瞬熱功能，支援 Wi-Fi，安裝前需確認 220V 電源。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMCI2F-A900JBNK6"],
    "pros": [
      "聲控與瞬熱規格新",
      "RO 淨水整合度高"
    ],
    "cons": [
      "價格高",
      "安裝與濾芯成本需估算"
    ],
    "bestFor": "規劃廚下淨水/飲水系統，想比較 RO、瞬熱、冷熱與安裝條件的人。",
    "recommendation": "補充推薦：聲控櫥下 RO 瞬熱飲水機 的優勢在聲控與瞬熱規格新，但仍建議把價格高納入取捨。",
    "score": 85,
    "voltage": "220V / 50Hz / 2200W；建議使用專用迴路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "RO",
      "瞬熱",
      "聲控"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 41220,
      "currency": "TWD",
      "converted": 41220,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMCI2F-A900JBNK6",
      "sourceTitle": "Lowcast 比價趨勢：PChome Culligan US-201C-TW",
      "evidenceSnippet": "Lowcast 逐日紀錄的原商品是 DMCI2F-A900JBNK6、Culligan US-201C-TW 聲控櫥下 RO 瞬熱飲水機整機，2026-11-05 至 11-11 多日為 NT$41,220。2026-11-13 PChome 同 PID 原 API 折扣 NT$41,220，Qty 5。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-14",
      "note": "採比價站可重現的同一 PChome 新品商品價格和 2026-11-13 同型歷史可購佐證。扣除信用卡回饋、會員／個人券與點數的價格不採。只採該 PChome SKU 整機原價史，不將其他通路安裝、配件或不同電力選項合併；未扣個人券或點數。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Culligan US-201C-TW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Culligan%20US-201C-TW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Culligan US-201C-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Culligan%20US-201C-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Culligan US-201C-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Culligan%20US-201C-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Culligan US-201C-TW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Culligan%20US-201C-TW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Culligan US-201C-TW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Culligan%20US-201C-TW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-sakura-p0532",
    "category": "waterdispenser",
    "rank": 18,
    "budget": "premium",
    "channel": "tw",
    "brand": "SAKURA",
    "model": "P0532",
    "name": "廚下 RO 雙溫淨熱飲（P0531 升級款）",
    "price": {
      "currency": "TWD",
      "amount": 36810,
      "converted": 36810,
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-11 PChome 同P0532公開價NT$36,810，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMCI0OA900K3T62/000001_1781238167.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI0O-A900K3T62",
    "buyLabel": "PChome",
    "specs": [
      "廚下 RO 600G",
      "RO 淨水＋熱水雙機合一",
      "儲瞬熱雙模，熱水儲水量 2.0L",
      "瞬熱出水量 1.2L／分",
      "主機尺寸：寬 23 x 深 41 x 高 44.7 cm",
      "110V／60Hz，1500W"
    ],
    "description": "早餐尖峰要連續沖幾杯熱飲，這款 600G RO 淨熱機把 2 公升儲熱槽和瞬熱功能合在一起，採 110V 電源，櫃內需預留約 23 公分機身寬度。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMCI0O-A900K3T62"],
    "pros": [
      "600G RO 與儲瞬熱雙模整合，瞬熱出水量 1.2L／分",
      "具過熱、防空燒、漏電斷路與漏水保護"
    ],
    "cons": [
      "價格較 P0531 高，且濾心耗材成本需納入",
      "安裝前需確認櫃內尺寸、插座、水壓與檯面鑽孔條件"
    ],
    "bestFor": "想升級 P0531、需要較大瞬熱出水量，並重視台灣安裝與售後的家庭。",
    "recommendation": "新款比較：P0532 以 600G RO、儲瞬熱雙模與 1.2L／分瞬熱流量區隔 P0531；價格較高，購買前仍要確認廚下空間、額外施工與濾心成本。",
    "score": 86,
    "voltage": "110V / 60Hz / 1500W；廚下需預留合適插座",
    "warranty": "momo exact-model 頁標示原廠保固 1 年；PChome 含標準基本安裝，額外工程費依通路及原廠條款",
    "tags": [
      "SAKURA",
      "RO 600G",
      "雙溫",
      "儲瞬熱"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 31656,
      "currency": "TWD",
      "converted": 31656,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI0O-A900K3T62",
      "sourceTitle": "PChome 24h 購物：SAKURA櫻花P0532廚下RO雙溫淨熱飲",
      "evidenceSnippet": "PChome 24h 購物於 2026-11-01 顯示同型號可信新品公開價 NT$31,656，低於既有史低 NT$36,810。",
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
          "query": "site:reddit.com \"SAKURA P0532\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20P0532%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA P0532\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20P0532%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA P0532\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20P0532%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA P0532\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20P0532%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA P0532\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20P0532%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI0O-A900K3T62",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "waterdispenser-extra-18-dmci0oa900jt66n",
    "category": "waterdispenser",
    "rank": 19,
    "budget": "premium",
    "channel": "tw",
    "brand": "SAKURA",
    "model": "P0531",
    "name": "廚下 RO 雙溫觸控飲水機",
    "price": {
      "currency": "TWD",
      "amount": 33129,
      "converted": 33129,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome P0531 單件折扣價 NT$33,129。含到府基本安裝，單件 9 折，活動至 2027/01/04 07:59:59（台灣時間）。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMCI0OA900JT66N/000001_1773306819.png",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI0O-A900JI1JA",
    "buyLabel": "PChome",
    "specs": [
      "廚下 RO",
      "雙溫",
      "觸控",
      "節能"
    ],
    "description": "日常泡茶和裝水壺都能從雙溫觸控龍頭取水。這款整合 RO 淨水與加熱功能，第一道採雙效複合式濾芯，原廠不建議串接冰箱製冰。",
    "descriptionSources": [
      "https://shop.sakura.com.tw/products/p0531",
      "https://24h.pchome.com.tw/prod/DMCI0O-A900JI1JA"
    ],
    "pros": [
      "櫻花售後與安裝網較成熟",
      "RO 與熱水雙機合一"
    ],
    "cons": [
      "價格進入中高階",
      "櫃內空間需確認"
    ],
    "bestFor": "規劃廚下淨水/飲水系統，想比較 RO、瞬熱、冷熱與安裝條件的人。",
    "recommendation": "補充推薦：廚下 RO 雙溫觸控飲水機 的優勢在櫻花售後與安裝網較成熟，但仍建議把價格進入中高階納入取捨。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "SAKURA",
      "RO",
      "雙溫"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 33129,
      "currency": "TWD",
      "converted": 33129,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMCI0O-A900JI1JA",
      "sourceTitle": "Lowcast 比價趨勢：PChome SAKURA 櫻花 廚下RO雙溫淨熱飲P0531(贈到府基本安裝)",
      "evidenceSnippet": "Lowcast 同一刊登 DMCI0O-A900JI1JA 於 2026-10-28 收盤價為 NT$33,129。當日 PChome 同 SKU 公開價格同值，API Qty 2。",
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
          "query": "site:reddit.com \"SAKURA P0531\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22SAKURA%20P0531%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SAKURA P0531\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22SAKURA%20P0531%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SAKURA P0531\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22SAKURA%20P0531%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SAKURA P0531\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22SAKURA%20P0531%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"SAKURA P0531\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22SAKURA%20P0531%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI0O-A900JI1JA",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "waterdispenser-extra-19-dmci19a900iw2pm",
    "category": "waterdispenser",
    "rank": 20,
    "budget": "premium",
    "channel": "tw",
    "brand": "Honeywell",
    "model": "廚下觸控型RO冷熱飲水機",
    "name": "廚下觸控型 RO 冷熱飲水機",
    "price": {
      "currency": "TWD",
      "amount": 41832,
      "converted": 41832,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "2026-12-15 momo 商品頁回應 403，未能確認售價與供貨。 保留先前參考價 TWD 41,832，購前請先確認供貨與實際金額。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://cs-a.ecimg.tw/items/DMCI19A900IW2PM/000001_1756711258.png",
    "buyUrl": "https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=13743602",
    "buyLabel": "momo購物（價格與供貨待確認）",
    "specs": [
      "廚下 RO",
      "冷熱飲",
      "觸控",
      "含安裝"
    ],
    "description": "想把飲水機移到水槽下方，讓料理檯面留給備菜，這款把 RO 逆滲透過濾和冷熱出水整合在一起，取水時用觸控切換即可。",
    "descriptionSources": ["https://www.momoshop.com.tw/product/13743602"],
    "pros": [
      "冷熱與 RO 一次整合",
      "品牌國際知名"
    ],
    "cons": [
      "價格高",
      "後續濾芯與保固需確認"
    ],
    "bestFor": "規劃廚下淨水/飲水系統，想比較 RO、瞬熱、冷熱與安裝條件的人。",
    "recommendation": "補充推薦：廚下觸控型 RO 冷熱飲水機 的優勢在冷熱與 RO 一次整合，但仍建議把價格高納入取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "RO",
      "冷熱",
      "Honeywell"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 41832,
      "currency": "TWD",
      "converted": 41832,
      "sourceUrl": "https://www.momoshop.com.tw/goods/GoodsDetail.jsp?i_code=13743602",
      "sourceTitle": "Honeywell 廚下觸控型RO冷熱飲水機",
      "evidenceSnippet": "2026-10-24同型號可信新品公開價NT$41832，低於既有史低NT$44820；momo13743602同Honeywell廚下觸控RO冷熱飲水機，公開單件84折41832至10/26，主商品直接購買可用、正常10/27出貨。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-10-24",
      "note": "採同一型號與既有版本的當日可購新品公開價；不含會員券、信用卡回饋、點數、二手、福利、展示、拆封或整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Honeywell 廚下觸控型RO冷熱飲水機\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Honeywell%20%E5%BB%9A%E4%B8%8B%E8%A7%B8%E6%8E%A7%E5%9E%8BRO%E5%86%B7%E7%86%B1%E9%A3%B2%E6%B0%B4%E6%A9%9F%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Honeywell 廚下觸控型RO冷熱飲水機\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Honeywell%20%E5%BB%9A%E4%B8%8B%E8%A7%B8%E6%8E%A7%E5%9E%8BRO%E5%86%B7%E7%86%B1%E9%A3%B2%E6%B0%B4%E6%A9%9F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Honeywell 廚下觸控型RO冷熱飲水機\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Honeywell%20%E5%BB%9A%E4%B8%8B%E8%A7%B8%E6%8E%A7%E5%9E%8BRO%E5%86%B7%E7%86%B1%E9%A3%B2%E6%B0%B4%E6%A9%9F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Honeywell 廚下觸控型RO冷熱飲水機\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Honeywell%20%E5%BB%9A%E4%B8%8B%E8%A7%B8%E6%8E%A7%E5%9E%8BRO%E5%86%B7%E7%86%B1%E9%A3%B2%E6%B0%B4%E6%A9%9F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Honeywell 廚下觸控型RO冷熱飲水機\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Honeywell%20%E5%BB%9A%E4%B8%8B%E8%A7%B8%E6%8E%A7%E5%9E%8BRO%E5%86%B7%E7%86%B1%E9%A3%B2%E6%B0%B4%E6%A9%9F%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-extra-20-dmawb8a900bveog",
    "category": "waterdispenser",
    "rank": 21,
    "budget": "mid",
    "channel": "tw",
    "brand": "BWT",
    "model": "DWH30A",
    "name": "廚下型飲用水加熱器",
    "price": {
      "currency": "TWD",
      "amount": 23500,
      "converted": 23500,
      "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
      "note": "2026-12-21 Yahoo購物中心同DWH30A公開價NT$23,500，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAWB8A900BVEOG/000001_1760685693.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/BWT%E5%BE%B7%E5%9C%8B%E5%80%8D%E4%B8%96-%E6%99%BA%E6%85%A7%E5%9E%8B%E6%AB%A5%E4%B8%8B%E5%8A%A0%E7%86%B1%E5%99%A8-DWH30A-9802406.html",
    "buyLabel": "Yahoo購物中心自營",
    "specs": [
      "廚下型",
      "加熱器",
      "ECO 節能",
      "數位溫度"
    ],
    "description": "白天家裡常沒人，想減少持續保溫的時間，可用這款廚下加熱器的節能模式自動啟停加熱。使用前需要另配可生飲的前置淨水器。",
    "descriptionSources": ["https://tw.buy.yahoo.com/gdsale/BWT%E5%BE%B7%E5%9C%8B%E5%80%8D%E4%B8%96-%E6%99%BA%E6%85%A7%E5%9E%8B%E6%AB%A5%E4%B8%8B%E5%8A%A0%E7%86%B1%E5%99%A8-DWH30A-9802406.html"],
    "pros": [
      "適合既有淨水器再加熱水",
      "BWT 淨水品牌能見度高"
    ],
    "cons": [
      "需搭配淨水系統",
      "不是單機 RO 飲水機"
    ],
    "bestFor": "規劃廚下淨水/飲水系統，想比較 RO、瞬熱、冷熱與安裝條件的人。",
    "recommendation": "補充推薦：廚下型飲用水加熱器 的優勢在適合既有淨水器再加熱水，但仍建議把需搭配淨水系統納入取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "廚下",
      "加熱",
      "BWT"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 19975,
      "currency": "TWD",
      "converted": 19975,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1173553834&cgp=23600",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【BWT 德國倍世】智慧型櫥下加熱器(DWH30A)",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / 【BWT 德國倍世】智慧型櫥下加熱器(DWH30A)」最低價為 NT$19,975，最低點日期 2026-06-09。",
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
          "query": "site:reddit.com \"BWT DWH30A\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22BWT%20DWH30A%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BWT DWH30A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22BWT%20DWH30A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"BWT DWH30A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22BWT%20DWH30A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"BWT DWH30A\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22BWT%20DWH30A%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"BWT DWH30A\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22BWT%20DWH30A%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/BWT%E5%BE%B7%E5%9C%8B%E5%80%8D%E4%B8%96-%E6%99%BA%E6%85%A7%E5%9E%8B%E6%AB%A5%E4%B8%8B%E5%8A%A0%E7%86%B1%E5%99%A8-DWH30A-9802406.html",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "waterdispenser-costco-us-brondell-circle",
    "category": "waterdispenser",
    "rank": 22,
    "budget": "mid",
    "channel": "global",
    "brand": "Brondell",
    "model": "Circle Reverse Osmosis",
    "name": "Circle Reverse Osmosis Water Filtration System",
    "price": {
      "currency": "USD",
      "amount": 314.99,
      "converted": 10448,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "basis": "retailer_current",
      "note": "2026-12-13 Brondell Circle Reverse Osmosis 同規格原購買頁公開價 USD 314.99，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。"
    },
    "image": "https://cdn11.bigcommerce.com/s-mpfo2gcqca/images/stencil/1280x1280/products/560/5775/brondell-circle-rc100-reverse-osmosis-system-faucet.jpg__76718.1789593792.jpg?c=1",
    "buyUrl": "https://www.brondell.com/circle-reverse-osmosis-water-filter-system/",
    "buyLabel": "Brondell US 官方",
    "specs": [
      "廚下/櫥下 RO 淨水系統",
      "Reverse Osmosis",
      "含濾水龍頭",
      "Costco US 2,606 則評論",
      "海外購買需確認耗材、尺寸與安裝規格"
    ],
    "description": "想在原有水槽旁加一支專用濾水龍頭，這款美規廚下逆滲透系統已附龍頭。海外購入前要核對台灣的管路接頭、安裝空間及替換濾芯來源。",
    "descriptionSources": [
      "https://www.brondell.com/circle-reverse-osmosis-water-filter-system/"
    ],
    "pros": [
      "Brondell US 官方 exact-model 可購，Costco US 評論量高",
      "符合櫥下 RO 淨水分類，不是桌上型或濾心耗材"
    ],
    "cons": [
      "未含國際運費、進口稅與台灣保固",
      "美規耗材、龍頭孔徑與安裝尺寸需自行確認"
    ],
    "bestFor": "願意承擔海外採購與安裝確認，想比較美國 RO 系統價格的人。",
    "recommendation": "Brondell 海外補充：Circle 是官方現售且在 Costco US 有高評論量的 RO 淨水系統，可作為台灣櫥下飲水機候選的海外參考。",
    "score": 84,
    "voltage": "RO 淨水系統通常無主要電壓需求；仍需確認美規安裝與耗材",
    "warranty": "Brondell US 官方 / 海外通路，可能無台灣保固",
    "tags": [
      "Brondell US",
      "RO",
      "櫥下"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 289.99,
      "currency": "USD",
      "converted": 9619,
      "sourceUrl": "https://www.costco.com/CategoryDisplay?catalogId=10701&identifier=water-dispensers-filtration-water-filtration&storeId=10301",
      "sourceTitle": "Costco US：Brondell Circle Reverse Osmosis Water Filtration System",
      "evidenceSnippet": "Costco US exact-model 分類頁於 2026-08-28 顯示 Brondell Circle 折後 US$289.99，原價 US$369.99，優惠 US$80。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-08-28",
      "note": "採 Costco US 公開 exact-model 折價作為本次可重現最低觀測價；未含國際運費、進口稅、耗材與台灣安裝／保固風險；依 2027-01-01 USD/TWD 匯率換算。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Brondell Circle RC100 使用者反映，使用一段時間後出水量會從正常流量降為涓流或近乎無水。",
      "issues": [
        {
          "title": "使用一段時間後出水量驟降",
          "detail": "使用數月或數年後，出水可能從正常流量降成涓流或近乎無水；更換濾芯未必能排除，部分使用者需清理內部 smart／shut-off valve、調整排水或更換 shell 主體。",
          "reportCount": 9,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Brondell R.O. Water filter.. slows to a trickle",
              "url": "https://www.reddit.com/r/water/comments/u6tgd6/brondell_ro_water_filter_slows_to_a_trickle/"
            },
            {
              "platform": "Brondell",
              "title": "Circle Reverse Osmosis Water Filter System — Low pressure",
              "url": "https://www.brondell.com/circle-reverse-osmosis-water-filter-system/#reviews"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "waterdispenser-panasonic-tk-rnb601w",
    "category": "waterdispenser",
    "rank": 23,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "TK-RNB601W",
    "name": "600G 直輸式 RO 純水機",
    "price": {
      "currency": "TWD",
      "amount": 27900,
      "converted": 27900,
      "confidence": "玉山淨水 2026-08-06 exact-model 公開價與可直接購買狀態"
    },
    "image": "https://panasonic.scene7.com/is/image/Panasonic/ast-3074920?fmt=png-alpha&hei=644&wid=644",
    "buyUrl": "https://www.yushanwater.com.tw/products/ps_tkrnb601w",
    "buyLabel": "玉山淨水",
    "specs": [
      "600G 直輸式 RO / 無儲水桶",
      "2:1 低廢水比 / MRO 複合濾芯 / 2 芯 5 層過濾",
      "TDS 數顯龍頭 / 濾芯狀態指示燈",
      "尺寸：寬 15 x 深 44 x 高 35.5 cm",
      "重量：10 kg",
      "110V 台灣公司貨；龍頭、進排水與櫃內插座須先丈量"
    ],
    "description": "想在裝水時順便查看 TDS 讀值，這台 600G 直輸式 RO 純水機把數字顯示放在龍頭上。兩支濾芯可從側面抽換，裝機時記得留操作空間。",
    "descriptionSources": ["https://www.yushanwater.com.tw/products/ps_tkrnb601w"],
    "pros": [
      "600G 直輸與無桶設計可減少等待及儲水桶空間",
      "15 公分窄機身較容易安排櫥下空間",
      "官方規格明確提供尺寸、重量、濾芯與廢水比"
    ],
    "cons": [
      "仍需櫃內 110V 插座、進排水、龍頭孔與足夠維修空間",
      "濾芯成本與更換週期會受水質及用量影響",
      "購買頁未公開完整標準安裝範圍，需先取得逐項報價"
    ],
    "bestFor": "需要高流量無桶 RO、櫥下寬度有限，且能先確認插座、龍頭孔與安裝條件的家庭。",
    "recommendation": "窄機身 600G RO 補充推薦：官方規格與耗材型號清楚；下單前仍應確認基本安裝、額外鑽孔／管線費、濾芯價格與保固責任。",
    "score": 87,
    "voltage": "110V 台灣公司貨；需預留櫃內插座並確認進排水條件",
    "warranty": "台灣公司貨；公開購買頁未標示完整保固年限，購買前應向通路書面確認",
    "tags": [
      "600G",
      "RO",
      "無桶直輸",
      "2:1廢水比",
      "TDS顯示",
      "窄機身"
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
      "checkedAt": "2026-08-06",
      "note": "已查 Panasonic 台灣、玉山淨水、天康、BigGo、FindPrice、飛比與 LBJ exact-model 頁；公開價格介於 NT$25,000 至 NT$27,900，但缺少可重現的歷史曲線與明確最低點日期，且較低價的安裝範圍未完全公開，因此不推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic TK-RNB601W\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20TK-RNB601W%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic TK-RNB601W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20TK-RNB601W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic TK-RNB601W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20TK-RNB601W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic TK-RNB601W\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20TK-RNB601W%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic TK-RNB601W\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20TK-RNB601W%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-acuo-ur-3902aw-1",
    "category": "waterdispenser",
    "rank": 24,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "賀眾牌",
    "model": "UR-3902AW-1",
    "name": "PREMIER 廚下冰溫瞬熱旗艦飲水機",
    "price": {
      "currency": "TWD",
      "amount": 36800,
      "converted": 36800,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 PChome 同UR-3902AW-1公開價NT$36,800，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAWI0A900ITF3M/000001_1781688918.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAWI0-A900ITF3M",
    "buyLabel": "PChome 24h購物",
    "specs": [
      "600G RO／6 L 純水箱；純水製水量 1.5 L/min、純淨水流量 2.5 L/min",
      "厚膜瞬熱、無熱缸；9 段水溫、6 段定量",
      "冰水箱 0.8 L；90°C 熱水約 320 mL/min",
      "尺寸：主機寬 18.3 x 深 46.7 x 高 46.3 cm；前置濾芯寬 16 x 深 15.5 x 高 38 cm",
      "110V／60Hz、1600W；需獨立接地插座、進排水與龍頭孔",
      "台灣原廠 1 年保固；原廠安裝自安裝日起算，自行安裝自送達日起算"
    ],
    "description": "家人有人要冰水、有人要熱茶，九段溫度和六段定量能配合不同杯子。這款 600G RO 飲水機設有純水箱和冰水箱，熱水則採無熱缸瞬熱設計。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAWI0-A900ITF3M"],
    "pros": [
      "110V／60Hz 較容易配合台灣住宅",
      "冰水、常溫與瞬熱集中於同一系統",
      "官方規格列出流量、尺寸與耗電"
    ],
    "cons": [
      "6 L 純水箱與冰水模組會占用較多櫥下空間",
      "1600W 仍應使用獨立接地插座",
      "超出標準安裝範圍的鑽孔、延長配管或加壓／減壓設備需另行報價"
    ],
    "bestFor": "想一次取得 RO、冰水與瞬熱，且櫥下空間足以容納主機與前置濾芯的家庭。",
    "recommendation": "110V 冰溫瞬熱補充推薦：功能完整，但應先丈量櫃體、確認插座迴路與後續濾芯費用。",
    "score": 91,
    "voltage": "110V／60Hz、1600W；需獨立接地插座，禁止與高功率家電共用延長線",
    "warranty": "台灣原廠 1 年保固；原廠安裝自安裝日起算，自行安裝則自送達日起算，濾芯與不當安裝不在保固範圍",
    "tags": [
      "600G RO",
      "瞬熱",
      "冰溫熱",
      "110V",
      "無熱缸",
      "多段溫控"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 32752,
      "currency": "TWD",
      "converted": 32752,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAWI0-A900ITF3M",
      "sourceTitle": "Lowcast 比價趨勢｜PChome 賀眾牌 UR-3902AW-1 PREMIER 廚下冰溫瞬熱飲水機",
      "evidenceSnippet": "PChome DMAWI0-A900ITF3M 的賀眾牌 UR-3902AW-1 PREMIER 廚下冰溫瞬熱飲水機，Lowcast 共記錄 87 天，2026-11-10 的價格為期間最低 NT$32,752。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限 110V 雙源淨化版，排除其他型號及濾芯報價。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"賀眾牌 UR-3902AW-1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22%E8%B3%80%E7%9C%BE%E7%89%8C%20UR-3902AW-1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"賀眾牌 UR-3902AW-1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22%E8%B3%80%E7%9C%BE%E7%89%8C%20UR-3902AW-1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"賀眾牌 UR-3902AW-1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22%E8%B3%80%E7%9C%BE%E7%89%8C%20UR-3902AW-1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"賀眾牌 UR-3902AW-1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22%E8%B3%80%E7%9C%BE%E7%89%8C%20UR-3902AW-1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"賀眾牌 UR-3902AW-1\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22%E8%B3%80%E7%9C%BE%E7%89%8C%20UR-3902AW-1%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-haier-hr-wf-4tcro600",
    "category": "waterdispenser",
    "rank": 25,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "Haier",
    "model": "HR-WF-4TCRO600",
    "name": "鮮活 3.0 廚下 RO 四段溫控瞬熱飲水機",
    "price": {
      "currency": "TWD",
      "amount": 32600,
      "converted": 32600,
      "confidence": "2026-12-03 核對原商品主區公開價與供貨條件",
      "note": "2026-12-03 PChome 同HR-WF-4TCRO600公開價NT$32,600，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://img.pchome.com.tw/cs/items/DSBE1FA900IHRME/000001_1742870958.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DSBE1F-A900IHRME",
    "buyLabel": "PChome 24h｜同型號新品",
    "specs": [
      "600G RO／0.0001 μm；淨水流量 1.56 L/min、總淨水量 4000 L",
      "55°C 儲水槽結合瞬熱的雙模式；四段溫控、熱水能力 12 L/h",
      "尺寸：寬 16 x 深 43.5 x 高 45 cm",
      "220V、2150W；需由合格水電配置專用迴路",
      "含台灣原廠一年保固與通路標示基本安裝"
    ],
    "description": "早上常連續取用溫熱水，可考慮這款結合 55°C 儲水槽與瞬熱加熱的 600G RO 機型。共有四段溫控，安裝需預留 220V 專用迴路。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DSBE1F-A900IHRME"],
    "pros": [
      "600G RO 與瞬熱一體化",
      "16 公分窄機身較利於櫥下配置",
      "通路公開價與一年原廠保固清楚"
    ],
    "cons": [
      "屬 55°C 儲水加瞬熱混合式，不是純無熱桶",
      "2150W、220V 必須先確認專用迴路；官方 exact 頁未明列頻率",
      "基本安裝不代表石材鑽孔與改管免費"
    ],
    "bestFor": "裝潢階段可預留 220V 專線，想以較低預算取得 600G RO 瞬熱一體機的家庭。",
    "recommendation": "窄機身 RO 瞬熱補充推薦：公開價格具競爭力；下單前先取得配電、鑽孔與額外材料逐項報價。",
    "score": 88,
    "voltage": "220V、2150W；官方 exact 頁未明列頻率；須由合格水電配置專用迴路與接地",
    "warranty": "台灣公司貨一年原廠保固；安裝範圍以通路與現場勘查為準",
    "tags": [
      "600G RO",
      "瞬熱",
      "四段溫控",
      "窄機身",
      "220V"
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
      "checkedAt": "2026-08-08",
      "note": "已查 Haier 官方、PChome、FindPrice、BigGo 與 LBJ exact-model 查詢；PChome NT$32,600 是 2026-08-08 穩定現售價，其他較低當期 listing 的安裝範圍不一，且沒有可重現的歷史最低點日期，故維持 not_found。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Haier HR-WF-4TCRO600\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Haier%20HR-WF-4TCRO600%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Haier HR-WF-4TCRO600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Haier%20HR-WF-4TCRO600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Haier HR-WF-4TCRO600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Haier%20HR-WF-4TCRO600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Haier HR-WF-4TCRO600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Haier%20HR-WF-4TCRO600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Haier HR-WF-4TCRO600\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Haier%20HR-WF-4TCRO600%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-ge-usb10b",
    "category": "waterdispenser",
    "rank": 26,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "GE",
    "model": "USB10B",
    "name": "極熱 廚下五段溫控瞬熱飲水機",
    "price": {
      "currency": "TWD",
      "amount": 25920,
      "converted": 25920,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "note": "PChome USB10B 品號公開折扣價 NT$25,920。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAWHTA900JVB6I/000001_1775031754.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAWHT-A900JVB6I",
    "buyLabel": "PChome",
    "specs": [
      "無熱缸、約 3 秒瞬熱；五段溫控",
      "熱水流量最高約 600 mL/min",
      "尺寸：主機寬 10.5 x 深 29 x 高 35 cm；龍頭寬 18 x 高 27 cm",
      "220V、3200W；須配置高功率專用迴路",
      "註冊 App 並上傳購買證明後主機 2 年；水路板與加壓馬達 5 年"
    ],
    "description": "只有窄縫能放熱飲機時，這款主機寬 10.5 公分，採無熱缸瞬熱設計。泡不同茶葉可切換五段水溫，需規劃 220V 高功率專用迴路。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMAWHT-A900JVB6I"
    ],
    "pros": [
      "無熱缸與高功率瞬熱",
      "10.5 公分窄機身節省櫥下寬度",
      "通路列出延長保固條件"
    ],
    "cons": [
      "3200W 對線徑、斷路器與插座要求高",
      "PChome 售價不含標準安裝，施工費需另估",
      "需先確認濾水前端與濾芯組合"
    ],
    "bestFor": "能由合格水電預留高功率 220V 專線，並重視主機窄度與熱水速度的家庭。",
    "recommendation": "高功率窄機身補充推薦：先讓安裝商書面確認線徑、斷路器、接地與責任界面，再決定是否購買。",
    "score": 87,
    "voltage": "220V、3200W；必須使用合格專用迴路、接地與相符斷路器，禁止用一般升壓器或延長線代替",
    "warranty": "註冊 App 並上傳購買證明後主機 2 年；核心部件水路板與加壓馬達 5 年，實際適用條件以原廠公告與保證書為準",
    "tags": [
      "瞬熱",
      "五段溫控",
      "超窄主機",
      "3200W",
      "220V"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 25920,
      "currency": "TWD",
      "converted": 25920,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAWHT-A900JVB6I",
      "sourceTitle": "Lowcast 比價趨勢：PChome GE 奇異 極熱 廚下五段溫控瞬熱飲水機 USB10B",
      "evidenceSnippet": "Lowcast 同刊登 DMAWHT-A900JVB6I 逐日價格於 2026-11-14 收在 NT$25,920。同日 PChome 同 SKU 原商品主區公開價格相同，API Qty 5。",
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
          "query": "site:reddit.com \"GE USB10B\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22GE%20USB10B%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"GE USB10B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22GE%20USB10B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"GE USB10B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22GE%20USB10B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"GE USB10B\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22GE%20USB10B%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"GE USB10B\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22GE%20USB10B%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-philips-aut7063r23-96",
    "category": "waterdispenser",
    "rank": 27,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Philips",
    "model": "AUT7063R23/96",
    "name": "小淨靈 瞬熱式廚下 RO 淨水器",
    "price": {
      "currency": "TWD",
      "amount": 39900,
      "converted": 39900,
      "confidence": "2026-11-04 下午人工核對同型號原商品頁公開報價；供貨、優惠與交期見註記。",
      "basis": "retailer_current",
      "note": "2026-11-04 下午覆核：原生EZONE AUT7063R23/96主商品價格39900、尚有庫存1、加入購物車可用；另列滿7000享95折，未在主價重現最終金額，未自行推算37905。"
    },
    "image": "https://img.shoplineapp.com/media/image_clips/697acd643925d252f60efd0e/original.jpg?1769655651=&owner_id=562f154ce37ec6797200001d",
    "buyUrl": "https://www.ezonelife.com.tw/products/aut7063r2396",
    "buyLabel": "EZONE",
    "specs": [
      "900G RO／無儲水桶；淨水流量 2.3 L/min",
      "官方明列瞬熱加熱系統、多段溫控與智能龍頭",
      "尺寸：主機寬 45 x 深 15.2 x 高 42 cm；龍頭寬 6.1 x 高 35.9 cm",
      "110V／60Hz、1600W；需獨立插座，禁止延長線",
      "台灣通路明列 2 年全球保固"
    ],
    "description": "經常用大鍋接水煮湯，這款 900G 無桶 RO 淨水器的淨水流量每分鐘約 2.3 公升。想泡杯熱飲也可從智慧龍頭選擇瞬熱水溫。",
    "descriptionSources": ["https://www.ezonelife.com.tw/products/aut7063r2396"],
    "pros": [
      "110V／60Hz、900G RO 與無桶直輸",
      "2.3 L/min 淨水流量",
      "品牌官方 exact-model 規格與台灣通路保固資料完整"
    ],
    "cons": [
      "45 公分機身寬度需先丈量櫃體",
      "1600W 應使用獨立插座且禁延長線",
      "較低價頁面有庫存狀態歧義，本卡採穩定現售頁"
    ],
    "bestFor": "希望使用 110V、重視高流量與無儲水桶，且櫥下橫向空間足夠的家庭。",
    "recommendation": "900G 110V 瞬熱補充推薦：規格與保固證據完整；先確認 45 公分寬度、濾芯價格與安裝費。",
    "score": 92,
    "voltage": "110V／60Hz、1600W；需獨立接地插座，官方要求禁止使用延長線",
    "warranty": "台灣 exact-model 通路明列 2 年全球保固；耗材與施工不在一般保固範圍",
    "tags": [
      "900G RO",
      "瞬熱",
      "無桶直輸",
      "110V",
      "高流量"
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
      "checkedAt": "2026-08-08",
      "note": "已查 Philips 台灣、EZONE、my-water、FindPrice 與 LBJ；NT$39,900 是穩定現售頁價格，另一 NT$32,900 頁同時出現貨到通知模板，均缺少歷史最低點日期，故不採為史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips AUT7063R23/96\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20AUT7063R23%2F96%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips AUT7063R23/96\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20AUT7063R23%2F96%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips AUT7063R23/96\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20AUT7063R23%2F96%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips AUT7063R23/96\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20AUT7063R23%2F96%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips AUT7063R23/96\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20AUT7063R23%2F96%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-lg-wu525bs",
    "category": "waterdispenser",
    "rank": 28,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "LG",
    "model": "WU525BS",
    "name": "PuriCare 淨水 Bar 廚下型冰溫熱飲水機",
    "price": {
      "currency": "TWD",
      "amount": 44900,
      "converted": 44900,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "note": "LG 台灣結構化資料列 NT$44,900，購買頁仍有存取限制。保留先前參考價，請確認可訂購狀態、交期和安裝條件。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://img.shoplineapp.com/media/image_clips/6a804134b3229c7ed3e5b867/original.jpg?1786790196=&owner_id=68a29a8bdcaaa0001d99fdb7",
    "buyUrl": "https://www.lg.com/tw/water-purifier/all-water-purifier/wu525bs/",
    "buyLabel": "LG 台灣官方（當日價格／供貨待確認）",
    "specs": [
      "無水箱廚下型；瞬冰、瞬熱與常溫水",
      "40／75／85°C 熱水；120／250／500 mL 定量",
      "尺寸：主機寬 17 x 深 41 x 高 42 cm；龍頭直徑 4.8 x 深 18.8 x 高 26.4 cm",
      "主機淨重 11.8 kg；ThinQ、UVnano 與機內管線高溫清潔",
      "220V 專用 T 型插座、至少 15A；官方未公開頻率與額定功率"
    ],
    "description": "從小茶杯換到運動水壺，可選 120、250 或 500 毫升定量出水。這台無水箱飲水機支援瞬冰、常溫和瞬熱，需使用 220V 專用插座。",
    "descriptionSources": [
      "https://www.lg.com/tw/water-purifier/all-water-purifier/wu525bs/"
    ],
    "pros": [
      "冰水、常溫與瞬熱整合",
      "LG 台灣官方產品資訊、規格與售後政策清楚",
      "ThinQ、UVnano 與自動高溫清潔便於維護"
    ],
    "cons": [
      "需 220V 專用 T 型插座與至少 15A 負載",
      "官方未公開額定頻率與功率，不可由 15A 反推",
      "原頁體驗者實測設定溫度與杯中測得溫度有落差"
    ],
    "bestFor": "重視冰水、清潔自動化與品牌到府服務，且可配置 220V 專用插座的家庭。",
    "recommendation": "冰溫熱智慧補充推薦：功能與官方售後完整；安裝前仍應書面確認頻率、功率、迴路及濾芯成本。",
    "score": 93,
    "voltage": "220V 專用 T 型插座、至少 15A、距主機 1 m 內且禁延長線；官方未公開額定頻率與功率",
    "warranty": "全機 1 年；LG 官方服務政策另列 WU525BS 壓縮機 10 年保固，僅適用該零件與政策條件",
    "tags": [
      "瞬冰瞬熱",
      "無水箱",
      "ThinQ",
      "UVnano",
      "220V"
    ],
    "releaseDate": "2025-05-07",
    "historicalLow": {
      "status": "found",
      "amount": 42900,
      "currency": "TWD",
      "converted": 42900,
      "sourceUrl": "https://www.lg.com/tw/water-purifier/all-water-purifier/wu525bs/",
      "sourceTitle": "LG 台灣｜WU525BS 淨水 Bar 廚下型冰溫熱飲水機",
      "evidenceSnippet": "LG 台灣 2026 年 11 月 4、5、12 日同款 WU525BS 官網售價皆為 NT$42,900，商品資料列有庫存，劃線價為 NT$49,900。",
      "sourceKind": "official_sale",
      "confidence": "medium",
      "checkedAt": "2026-12-31",
      "note": "採台灣官網單機售價，未扣會員券、刷卡或點數。送貨、基本安裝及追加施工依原廠條件。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"LG WU525BS\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20WU525BS%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG WU525BS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20WU525BS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG WU525BS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20WU525BS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG WU525BS\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20WU525BS%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG WU525BS\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20WU525BS%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-rewatt-yo-50",
    "category": "waterdispenser",
    "rank": 29,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Rewatt × BRITA",
    "model": "YO-50",
    "name": "YO-50 瞬熱飲水機＋mypure P1 淨水組",
    "price": {
      "currency": "TWD",
      "amount": 38500,
      "converted": 38500,
      "confidence": "2027-01-01 核對原廠完整組合優惠與安裝範圍",
      "basis": "retailer_current",
      "note": "Rewatt 原廠 YO-50 搭配 BRITA mypure P1 組合優惠 NT$38,500，含觸控龍頭及標準安裝。額外配管、配電及鑽孔另計。"
    },
    "image": "https://www.rewatt.com.tw/wp-content/uploads/elementor/thumbs/BRITA-P1%E7%B5%84%E5%90%88-e1681435669237-q54roko68rk7f2dummzduob2l9dplaam21edwmtjnc.png",
    "buyUrl": "https://www.rewatt.com.tw/rewatt-x-brita-mypure-p1/",
    "buyLabel": "Rewatt 台灣官方（含 BRITA mypure P1）",
    "specs": [
      "YO-50 無熱缸瞬熱＋BRITA mypure P1 櫥下淨水組",
      "常溫／45／65／85／100°C；四段定量出水",
      "尺寸：主機寬 10.6 x 深 39.5 x 高 36.3 cm；龍頭寬 3.5 x 深 17.7 x 高 27.6 cm",
      "220V／60Hz、0–2200W；線徑 3.5 mm²",
      "冷水箱定時 UV；全機 2 年保固、含標準安裝"
    ],
    "description": "想把濾水和泡茶設備一起收進廚下，這套將無熱缸瞬熱主機搭配 BRITA mypure P1 淨水器。常溫到 100°C 有五種水溫可選。",
    "descriptionSources": [
      "https://www.rewatt.com.tw/rewatt-x-brita-mypure-p1/",
      "https://www.rewatt.com.tw/yo50/"
    ],
    "pros": [
      "無熱缸瞬熱與五段溫控",
      "10.6 公分窄機身",
      "官方列出 2 年保固與標準安裝範圍"
    ],
    "cons": [
      "220V 專用迴路、線徑與插座需先規劃",
      "冷水箱並非完全無儲水設計",
      "官方 FAQ 說明初期可能有矽膠氣味、關水後殘水滴出屬正常現象"
    ],
    "bestFor": "想要窄機身、多段瞬熱與 BRITA 濾水組，且能配置 220V 專線的家庭。",
    "recommendation": "窄機身組合補充推薦：2 年保固與安裝條件公開；購買前仍應確認冷水箱、鑽孔與額外配電費。",
    "score": 90,
    "voltage": "220V／60Hz、最高 2200W；官方要求專用迴路與插座，建議由合格水電確認 3.5 mm² 線徑",
    "warranty": "Rewatt 台灣官方全機 2 年保固；特殊石材鑽孔、額外配管與配電另行報價",
    "tags": [
      "瞬熱",
      "BRITA",
      "五段溫控",
      "UV",
      "窄機身",
      "220V"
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
      "checkedAt": "2026-08-08",
      "note": "已查 Rewatt 官方 YO-50 頁、BRITA 組合價、FindPrice、BigGo 與 LBJ；NT$38,500 是 2026-08-08 公開組合現價，未取得可重現歷史最低點日期，不以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Rewatt × BRITA YO-50\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Rewatt%20%C3%97%20BRITA%20YO-50%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Rewatt × BRITA YO-50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Rewatt%20%C3%97%20BRITA%20YO-50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Rewatt × BRITA YO-50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Rewatt%20%C3%97%20BRITA%20YO-50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Rewatt × BRITA YO-50\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Rewatt%20%C3%97%20BRITA%20YO-50%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Rewatt × BRITA YO-50\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Rewatt%20%C3%97%20BRITA%20YO-50%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-3m-ih1000",
    "category": "waterdispenser",
    "rank": 30,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "3M",
    "model": "IH1000",
    "name": "IH1000 瞬熱熱飲機＋3US-MAX-S01H 淨水組",
    "price": {
      "currency": "TWD",
      "amount": 34900,
      "converted": 34900,
      "confidence": "2026-12-26 核對原商品主區公開價與供貨條件",
      "note": "享買淨水列 IH1000 搭配 3US-MAX-S01H 完整淨水組 NT$34,900，另贈樹脂軟水系統。本島宅配頁面列單件運費 NT$150，運費與安裝費用請另確認。",
      "basis": "retailer_current"
    },
    "image": "https://i2.momoshop.com.tw/1782109092/goodsimg/0014/461/520/14461520_R_m.webp",
    "buyUrl": "https://www.xiangmai-shop.com.tw/product-613.html",
    "buyLabel": "享買淨水（IH1000 淨水組）",
    "specs": [
      "IH1000 無熱缸瞬熱熱飲機搭配 3US-MAX-S01H 生飲淨水系統",
      "最大熱水流量 450 mL/min，常溫水最大流量 1 L/min",
      "尺寸：主機寬 26.5 x 深 7.6 x 高 27.7 cm；龍頭寬 4.2 x 深 22.8 x 高 21.9 cm",
      "220V／60Hz；加熱 3000W、待機 6.75W",
      "主機含配件約 4.5 kg，3US-MAX-F01H 為替換濾芯"
    ],
    "description": "在水槽邊泡一杯熱茶，無熱缸主機的熱水流量最高每分鐘 450 毫升。此組包含 3US-MAX-S01H 淨水系統，需配置 220V 電源。",
    "descriptionSources": ["https://www.xiangmai-shop.com.tw/product-613.html"],
    "pros": [
      "3M 濾材與台灣售後體系",
      "無熱缸瞬熱，具防漏水設計，另贈樹脂軟水系統",
      "主機深度僅 7.6 公分"
    ],
    "cons": [
      "3000W 需合格 220V 專線與適當水壓",
      "95°C 出水前需等待約 20 秒",
      "兩位 Mobile01 使用者分別回報溫度異常與觸控龍頭容易誤觸，未達集中災情門檻"
    ],
    "bestFor": "偏好 3M 濾材與售後、裝潢時可配置 220V 高功率專線，且能接受熱水啟動等待的人。",
    "recommendation": "3M 瞬熱補充推薦：濾材與安裝資源成熟；驗收時應實測 95°C 水溫、觸控靈敏度、水壓與漏水保護。",
    "score": 89,
    "voltage": "220V／60Hz、加熱 3000W；需合格專用迴路、接地與相符線徑／斷路器，勿使用一般升壓器",
    "warranty": "享買淨水列基本保固自安裝完成起 12 個月，實際依品牌與型號條款。濾芯及樹脂等耗材另計。",
    "tags": [
      "瞬熱",
      "3M MAX",
      "無熱缸",
      "3000W",
      "220V",
      "樹脂軟水系統"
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
      "checkedAt": "2026-08-08",
      "note": "已查 3M 官方、樂天大大淨水、momo、FindPrice 與 LBJ；NT$38,900 是 2026-08-08 樂天 exact-product JSON-LD 公開現價，未取得帶日期的可信歷史最低價紀錄，不以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"3M IH1000\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%223M%20IH1000%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"3M IH1000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%223M%20IH1000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"3M IH1000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%223M%20IH1000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"3M IH1000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%223M%20IH1000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"3M IH1000\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%223M%20IH1000%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "享買淨水可安排到府安裝，商品頁未載明已含基本施工。請先確認 220V 專線、水壓、檯面鑽孔及配管報價。"
    }
  },
  {
    "id": "waterdispenser-ke-kew-800u",
    "category": "waterdispenser",
    "rank": 31,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "嘉儀 KE",
    "model": "KEW-800U",
    "name": "超薄廚下型瞬熱飲水機",
    "price": {
      "currency": "TWD",
      "amount": 28000,
      "converted": 28000,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "note": "2026-12-13 嘉儀 KE KEW-800U 同規格原購買頁公開價 TWD 28,000，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。",
      "basis": "retailer_current"
    },
    "image": "https://ketw.kenk.com.tw/archive/image/product1/images/1751011984578.jpg",
    "buyUrl": "https://shop.kenk.com.tw/product-detail1417.htm",
    "buyLabel": "嘉儀 KE 官方商城",
    "specs": [
      "無內膽／無熱缸精準瞬熱；需搭配可生飲前端淨水器",
      "超薄 9 公分主機；App 遠端設定",
      "尺寸：長 31.5 x 寬 9 x 高 35.5 cm（官方標示順序）",
      "220V／60Hz、2800W",
      "無鉛、BPA Free；官方商城含基本安裝，特殊鑽孔另計；全機原廠 1 年保固"
    ],
    "description": "廚下已經裝了淨水器，只剩狹窄位置，可搭配寬 9 公分的瞬熱主機。石墨黑龍頭有高溫安全鎖，支援 App 設定，需接可生飲的淨水。",
    "descriptionSources": ["https://shop.kenk.com.tw/product-detail1417.htm"],
    "pros": [
      "9 公分超薄機身",
      "無熱缸瞬熱與 App 設定",
      "官方商城 exact-model 現售與基本安裝入口"
    ],
    "cons": [
      "不是獨立 RO 淨水機，必須另配可生飲前端",
      "2800W 需 220V 高功率專線",
      "不同通路的安裝費與跨區運費條件不同，需下單前逐項確認"
    ],
    "bestFor": "已有可信淨水器、櫥下寬度有限，並可配置 220V 專線的家庭。",
    "recommendation": "超薄瞬熱補充推薦：適合既有濾水系統升級；先核對前端流量、水質、保固與額外施工。",
    "score": 85,
    "voltage": "220V／60Hz、2800W；需合格專用迴路、接地與適當散熱空間",
    "warranty": "台灣 exact-model 原廠公司貨通路明列全機 1 年保固；安裝、跨區運費與耗材依通路條款",
    "tags": [
      "瞬熱",
      "超薄",
      "無熱缸",
      "App",
      "220V",
      "需搭淨水器"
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
      "checkedAt": "2026-08-08",
      "note": "已查嘉儀 KE 官方商城、FindPrice、BigGo、飛比與 LBJ exact-model 查詢；NT$28,000 只證明本輪官方現價，未找到可重現歷史最低點日期，故維持 not_found。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"嘉儀 KE KEW-800U\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22%E5%98%89%E5%84%80%20KE%20KEW-800U%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"嘉儀 KE KEW-800U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22%E5%98%89%E5%84%80%20KE%20KEW-800U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"嘉儀 KE KEW-800U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22%E5%98%89%E5%84%80%20KE%20KEW-800U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"嘉儀 KE KEW-800U\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22%E5%98%89%E5%84%80%20KE%20KEW-800U%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"嘉儀 KE KEW-800U\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22%E5%98%89%E5%84%80%20KE%20KEW-800U%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-tiancom-tcih220",
    "category": "waterdispenser",
    "rank": 32,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "天康淨水",
    "model": "TCIH220",
    "name": "廚下雙溫觸控瞬熱飲水機",
    "price": {
      "currency": "TWD",
      "amount": 35800,
      "converted": 35800,
      "confidence": "2027-01-02 同款原頁暫時無法連線，保留先前通路參考價",
      "basis": "retailer_current",
      "retained": true,
      "note": "天康 TCIH220 原頁憑證驗證失敗，保留先前參考價 NT$35,800。請先向原廠確認目前報價、搭配淨水器及安裝條件。"
    },
    "image": "https://cdn.tc-water.com.tw/main/2025/10/TCIH220-02-1024x1024.jpg",
    "buyUrl": "https://tc-water.com.tw/product/tcih220/",
    "buyLabel": "天康淨水（價格與供貨待查）",
    "specs": [
      "無熱缸、無壓力瞬熱；觸控防燙龍頭",
      "25／45／85／100°C；100°C 熱水約 0.6 L/min",
      "尺寸：寬 12 x 深 27 x 高 32 cm；龍頭孔徑 30 mm",
      "需搭配可生飲前端淨水系統",
      "220V；官方購買頁未公開額定頻率與功率"
    ],
    "description": "沖茶時可用防燙觸控龍頭選 85 或 100°C 熱水，平常也能取溫水。這台無熱缸機型使用 220V 電源，須另接可生飲的前端淨水系統。",
    "descriptionSources": [
      "https://tc-water.com.tw/product/tcih220/"
    ],
    "pros": [
      "12 公分窄身與無熱缸瞬熱",
      "100°C 熱水流量公開",
      "台灣官方商城現貨與安裝諮詢入口"
    ],
    "cons": [
      "官方公開頁只確認 220V，未列頻率與功率，不能自行推算",
      "需另搭可生飲前端淨水器",
      "配電責任需在下單前書面確認"
    ],
    "bestFor": "願意先由天康書面確認完整電力、保固與濾水搭配，且重視窄機身與四段水溫的人。",
    "recommendation": "窄身雙溫補充推薦：瞬熱條件明確，但電力與保固資料不完整；未取得書面規格前不建議直接下單。",
    "score": 82,
    "voltage": "220V；官方 exact-model 頁未標示額定頻率與功率，安裝前必須向天康書面確認專用迴路、線徑與接地",
    "warranty": "台灣原廠 1 年保固；濾芯、額外管線與施工責任依官方條款",
    "tags": [
      "瞬熱",
      "四段溫控",
      "窄機身",
      "需搭淨水器",
      "電力待確認"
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
      "checkedAt": "2026-08-08",
      "note": "已查天康官方商城、FindPrice、BigGo、飛比與 LBJ exact-model 查詢；NT$35,800 僅為本輪現價，未取得可重現歷史最低點日期，故維持 not_found。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"天康淨水 TCIH220\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22%E5%A4%A9%E5%BA%B7%E6%B7%A8%E6%B0%B4%20TCIH220%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"天康淨水 TCIH220\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22%E5%A4%A9%E5%BA%B7%E6%B7%A8%E6%B0%B4%20TCIH220%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"天康淨水 TCIH220\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22%E5%A4%A9%E5%BA%B7%E6%B7%A8%E6%B0%B4%20TCIH220%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"天康淨水 TCIH220\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22%E5%A4%A9%E5%BA%B7%E6%B7%A8%E6%B0%B4%20TCIH220%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"天康淨水 TCIH220\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22%E5%A4%A9%E5%BA%B7%E6%B7%A8%E6%B0%B4%20TCIH220%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-culligan-ave-t2800",
    "category": "waterdispenser",
    "rank": 33,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Culligan",
    "model": "AVE-T2800",
    "name": "櫥下 RO 瞬熱雙溫飲水機",
    "price": {
      "currency": "TWD",
      "amount": 32800,
      "converted": 32800,
      "confidence": "2026-12-22 核對原商品主區公開價與供貨條件",
      "note": "2026-12-22 PChome 同AVE-T2800公開價NT$32,800，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://www.clwater.com.tw/uploads/product/202603/202603041250139f66.png",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMCI1N-A900HN4ST",
    "buyLabel": "PChome 24h 購物",
    "specs": [
      "五合一 RO／無熱缸瞬熱；25／45／95°C",
      "常溫水約 2.8 L/min；95°C 熱水約 0.4 L/min",
      "尺寸：主機寬 14.8 x 深 29.8 x 高 44.6 cm；淨重 10 kg",
      "220V／60Hz、2100W；需專用迴路",
      "台灣公司貨 1 年原廠保固"
    ],
    "description": "裝運動水壺時，常溫水每分鐘約可接 2.8 公升，切到 95°C 熱水則約 0.4 公升。這款五合一 RO 瞬熱飲水機需用 220V 專用迴路。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMCI1N-A900HN4ST"],
    "pros": [
      "RO 與瞬熱一體化",
      "14.8 公分窄身、常溫流量 2.8 L/min",
      "台灣多個可信通路可交叉核對"
    ],
    "cons": [
      "需 220V／60Hz 專用迴路",
      "95°C 熱水流量約 0.4 L/min，不適合快速裝大鍋",
      "Mobile01 有 1 位 T2800 使用者回報龍頭旋鈕間隙變大、關閉後仍出水；未達集中災情門檻"
    ],
    "bestFor": "以喝水、泡茶咖啡為主，能接受高溫出水較慢並可配置 220V 專線的家庭。",
    "recommendation": "RO 瞬熱補充推薦：機身窄且通路完整；購買前實測高溫流量並確認安裝、濾芯與一年後維護費。",
    "score": 86,
    "voltage": "220V／60Hz、2100W；需由合格水電配置專用迴路、接地與相符斷路器",
    "warranty": "台灣公司貨 1 年原廠保固；耗材、鑽孔與額外施工依通路條款",
    "tags": [
      "RO",
      "瞬熱",
      "雙溫",
      "窄機身",
      "220V"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 30504,
      "currency": "TWD",
      "converted": 30504,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMCI1N-A900HN4ST",
      "sourceTitle": "Lowcast 期間價格記錄｜【美國Culligan 康麗根】櫥下RO瞬熱雙溫飲水機 AVE-T2800",
      "evidenceSnippet": "2026-12-14 同一 PChome 商品 DMCI1N-A900HN4ST 的當日最低與收盤價均為 NT$30,504，原頁單件價相符且可加入購物車，當日庫存 5 件。美國 Culligan 康麗根 AVE-T2800 櫥下 RO 瞬熱雙溫主機，頁面公開 93 折，廠商出貨可宅配。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-15",
      "note": "限 Lowcast 80 天記錄中可核實的單件價，未扣個人券、點數或刷卡回饋。只採整機優惠價，不計濾芯或其他耗材價格。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Culligan AVE-T2800\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Culligan%20AVE-T2800%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Culligan AVE-T2800\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Culligan%20AVE-T2800%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Culligan AVE-T2800\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Culligan%20AVE-T2800%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Culligan AVE-T2800\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Culligan%20AVE-T2800%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Culligan AVE-T2800\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Culligan%20AVE-T2800%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "included_basic",
      "note": "台灣本島可預約原廠免費基本安裝，外島未提供。非標準配件、額外施工和耗材另計。"
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMCI1N-A900HN4ST",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "waterdispenser-dech-dh-1",
    "category": "waterdispenser",
    "rank": 34,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "DECH",
    "model": "DH-1",
    "name": "櫥下型瞬熱飲水機",
    "price": {
      "currency": "TWD",
      "amount": 28800,
      "converted": 28800,
      "confidence": "DECH台灣官方商城2026-08-08最後可驗證參考價；2026-11-04官方網域仍無法解析，沒有已核實新品購買來源。",
      "note": "2026-11-04重查：現有連結為Mobile01產品專題，不能購買；原廠網域無法解析，28800元只保留先前參考價，供貨及現價待確認，不據此推定停產。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://attach.mobile01.com/attach/202506/mobile01-1fe83b9868f02c2244bbeba402e0c5cd.jpg",
    "buyUrl": "https://www.mobile01.com/topicdetail.php?f=168&t=7131776",
    "buyLabel": "Mobile01 產品專題（目前無新品通路）（來源待確認）",
    "specs": [
      "原廠明列無須儲水的瞬間加熱；約 5–7 秒達設定溫度",
      "92°C 熱水約 300–330 mL/min；需另配可生飲前端淨水",
      "尺寸：主機 17L x 16W x 35.4H cm、3.9 kg；龍頭 21L x 2.5W x 24H cm、0.3 kg",
      "AC 110V／60Hz；輸入 12–15A、待機 2W，官方未公開額定瓦數",
      "需 2.0 mm² 以上獨立三孔迴路、15A 以上漏電斷路器與接地"
    ],
    "description": "平時只偶爾泡一杯熱茶，這台 110V 廚下瞬熱機無須儲水保溫。接上可生飲的前端淨水器後，約 5 至 7 秒可達設定溫度。",
    "descriptionSources": ["https://www.dech.com.tw/web/content/slide.slide/1/binary_content?download=true", "https://www.mobile01.com/topicdetail.php?f=168&t=7131776"],
    "pros": [
      "110V／60Hz 無儲熱槽瞬熱",
      "官方說明書可與 DH-1 exact model 對齊",
      "主機僅 3.9 kg、適合櫥下配置"
    ],
    "cons": [
      "2026-08-15 查無可購新品頁，僅保留產品資料參考",
      "不含濾心、前端淨水設備與安裝服務",
      "需 15A 獨立迴路、漏電斷路器與接地",
      "溫度顯示位於廚下主機而非龍頭"
    ],
    "bestFor": "想用 110V 無儲熱槽瞬熱、已有或另行規劃前端淨水，並能安排獨立迴路的家庭。",
    "recommendation": "MIT 110V 瞬熱規格參考：目前查無可購新品頁；待品牌官網或可信通路恢復後再納入實際採購比較。",
    "score": 89,
    "voltage": "AC 110V／60Hz、輸入 12–15A、待機 2W；需 2.0 mm² 以上獨立三孔迴路、15A 以上漏電斷路器與接地",
    "warranty": "全機自出貨日起 13 個月（實際保固 12 個月＋寄送往來 1 個月）；濾心、外接管線、濾頭與水閥不在範圍",
    "tags": [
      "瞬熱",
      "無儲熱槽",
      "110V",
      "MIT",
      "需搭淨水器"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 24999,
      "currency": "TWD",
      "converted": 24999,
      "sourceUrl": "https://www.winnews.com.tw/230549/",
      "sourceTitle": "告別吃電怪獸！DECH瞬熱飲水機一鍵即熱，高效節能新登場",
      "evidenceSnippet": "新品報導明載 DECH 瞬熱飲水機於 2025-06-05 在官方電商開始預購，首月限量 100 台優惠價 NT$24,999。",
      "sourceKind": "retailer_promo",
      "confidence": "medium",
      "checkedAt": "2026-08-08",
      "note": "2025-06-05 首賣限量 100 台且已結束；非會員個人化、信用卡、點數、二手或福利品價。報導未印 DH-1，exact identity 以官方商品頁直連的 DH-1 說明書交叉確認。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"DECH DH-1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22DECH%20DH-1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"DECH DH-1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22DECH%20DH-1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"DECH DH-1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22DECH%20DH-1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"DECH DH-1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22DECH%20DH-1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"DECH DH-1\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22DECH%20DH-1%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-clar-evo-ws2-c1",
    "category": "waterdispenser",
    "rank": 35,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "CLAR",
    "model": "WS2-C1",
    "name": "EVO 櫥下型瞬冰瞬熱淨水器",
    "price": {
      "currency": "TWD",
      "amount": 39800,
      "converted": 39800,
      "confidence": "CLAR 台灣官方商城 2026-08-11 WS2-C1／WS2-C2 商品頁基本套裝公開促銷價；牌價 NT$49,800，智慧龍頭與特殊配色另加價",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://image-cdn-flare.qdm.cloud/q66732dda3124b/image/data/2024/03/07/01.png",
    "buyUrl": "https://www.myclar.com/clarws2-c",
    "buyLabel": "CLAR 台灣官方商城（來源待確認）",
    "specs": [
      "櫥下型／非 RO／無儲水缸；瞬冰、常溫與瞬熱出水",
      "兩道濾芯：0.5μm 壓縮活性碳＋0.1μm 中空絲膜，約 12 個月更換",
      "溫度／定量：10–95°C／50–3000 ml",
      "WS2-C1：冰 700W／加熱 1600W；熱水 300–600 ml/分、冰水 200–500 ml/分、常溫最高 1100 ml/分",
      "主機尺寸：寬 11.5 x 深 38 x 高 32.5 cm；新版官方說明書列含濾芯淨重 6.5 kg",
      "使用水壓：15–45 PSI；原水溫建議不超過 30°C",
      "冰水單次建議不超過 3L，之後約等 10 分鐘"
    ],
    "description": "想取冰水又不想放儲水缸，這款以活性碳和中空絲膜兩道過濾，提供瞬冰、常溫與瞬熱水。主機寬 11.5 公分，適合狹窄廚下空間。",
    "descriptionSources": [
      "https://www.myclar.com/clarws2-c"
    ],
    "pros": [
      "11.5 cm 窄機身、無儲水缸，同時提供瞬冰與瞬熱",
      "110–120V／50–60Hz 規格適合台灣一般家用電力評估",
      "10–95°C、50–3000 ml 可調，濾芯可自行更換"
    ],
    "cons": [
      "非 RO 系統，硬度或原水條件較差時需另評估軟水與過濾需求",
      "110V 高溫與冰水流量有限；少數同型 110V 使用者回報非中段溫度出水偏慢或面板曾需維修，未達集中災情門檻",
      "智慧龍頭、特殊配色與非標準安裝另計，部分地區目前不提供官方安裝"
    ],
    "bestFor": "想在窄櫥下空間同時取得冰水、常溫與熱水，接受非 RO 濾水並重視定溫定量操作的家庭。",
    "recommendation": "廚下空間窄且需要瞬冰、瞬熱，可比較這款無儲水缸機型。購前先查出水量、原水硬度、耗材成本及安裝交期。",
    "score": 88,
    "voltage": "WS2-C1：AC 110–120V／50–60Hz，冰 700W、加熱 1600W；需依官方條件確認插座、迴路與進水壓力",
    "warranty": "EVO 最長 3 年（需加入官方 LINE@ 並完成登錄，實際依官方保固與安裝條件）；濾芯耗材另計",
    "tags": [
      "CLAR",
      "瞬冰瞬熱",
      "無儲水缸",
      "110V",
      "非RO",
      "櫥下型"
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
      "checkedAt": "2026-08-11",
      "note": "已查 CLAR 官方商城、BigGo、FindPrice 與 LBJ exact-model／exact-title 查詢；官方牌價 NT$49,800、現售 NT$39,800 只能證明本次促銷，未取得具日期與可重現來源的歷史最低點，因此不以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"CLAR WS2-C1\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22CLAR%20WS2-C1%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"CLAR WS2-C1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22CLAR%20WS2-C1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"CLAR WS2-C1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22CLAR%20WS2-C1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"CLAR WS2-C1\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22CLAR%20WS2-C1%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"CLAR WS2-C1\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22CLAR%20WS2-C1%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-voca-tc-x",
    "category": "waterdispenser",
    "rank": 36,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "VOCA",
    "model": "TC-X",
    "name": "頂級瞬熱飲水機 旗艦款（F-1Z 濾芯）",
    "price": {
      "currency": "TWD",
      "amount": 58800,
      "converted": 58800,
      "confidence": "VOCA 台灣官方商城 2026-08-11 TC-X 旗艦款搭配 F-1Z 濾芯的公開售價；同頁 F-1 COMPACT 為不同濾芯配套，不混用價格"
    },
    "image": "https://www.voca.com.tw/Files/Product/20260612212347671.jpg",
    "buyUrl": "https://www.voca.com.tw/Product/Detail?ID=155&class=7",
    "buyLabel": "VOCA 官方商城",
    "specs": [
      "櫥下型／無儲水桶／磁束瞬熱；常溫至 95°C 定溫定量",
      "旗艦配套：TC-X 主機、SUS304 觸控龍頭、R3 無線觸控面板與 MEISUI F-1Z 主濾芯",
      "F-1Z：0.15μm 三層過濾，官方標示總過濾量 20,000L",
      "主機尺寸：高 38.2 x 長 23.4 x 寬 5.2 cm；重量 3 kg（保留官方標示順序）",
      "220V：AC 220V／60Hz、最大 2650W、熱水約 500–530 cc/分",
      "110V：AC 110V／60Hz、最大 1650W、熱水約 300–330 cc/分；接單訂製",
      "進水壓力：1–3 kg/cm²；待機 2W；定量誤差 ±10%、溫度誤差 ±5°C"
    ],
    "description": "沖手沖咖啡時可以從無線觸控面板設定溫度和水量。旗艦組合含 F-1Z 主濾芯，另有接單訂製的 110V 版，熱水流量比 220V 版小。",
    "descriptionSources": ["https://www.voca.com.tw/Product/Detail?ID=155&class=7"],
    "pros": [
      "5.2 cm 薄型無儲水桶主機，常溫至 95°C 可定溫定量",
      "110V／220V、60Hz 版本可依現場條件評估，220V 熱水流量較高",
      "官方安裝、全機 3 年與瞬熱引擎本體 10 年保固"
    ],
    "cons": [
      "旗艦 F-1Z 配套價格高，F-1Z／F-1 COMPACT 的容量、口感與價格不同，需分開比較",
      "不提供冰水；110V 或 95°C 高溫出水較慢，Mobile01 同型號少數使用者亦有流量感受回報，但未達集中災情門檻",
      "只支援自來水；低水壓、非標準鑽孔、加壓或拉 220V 專用迴路可能另增成本"
    ],
    "bestFor": "重視薄型櫥下收納、定溫定量、台灣官方到府安裝與長期瞬熱核心保固，且不需要冰水的家庭。",
    "recommendation": "VOCA 品牌補充推薦：exact model、台灣官方現售、電力與安裝證據完整；下單前應先到門市確認 F-1Z 口感，並讓官方評估 110V／220V、實際熱水流量、水壓與所在地服務範圍。",
    "score": 89,
    "voltage": "AC 110V／60Hz、最大 1650W（接單訂製）或 AC 220V／60Hz、最大 2650W；需 110V 15A 或 220V 13–15A 電源並由官方評估安裝",
    "warranty": "全機 3 年、瞬熱引擎本體 10 年；限官方保固條件與服務範圍，自行或第三方拆裝／遷移可能失去保固",
    "tags": [
      "VOCA",
      "瞬熱",
      "無儲水桶",
      "110V/220V",
      "F-1Z",
      "MIT",
      "櫥下型"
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
      "checkedAt": "2026-08-11",
      "note": "已查 VOCA 官方商城、Livtec、Marie Claire、BigGo、FindPrice 與 LBJ。2022 年媒體可重現的 TC-X 旗艦價 NT$47,000 搭配 3M DWS1500，與目前 F-1Z 配套不同；官方現售 NT$58,800 也只有本次現價，因此不混用套裝或以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"VOCA TC-X\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22VOCA%20TC-X%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"VOCA TC-X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22VOCA%20TC-X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"VOCA TC-X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22VOCA%20TC-X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"VOCA TC-X\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22VOCA%20TC-X%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"VOCA TC-X\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22VOCA%20TC-X%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-chianshan-tk-9000",
    "category": "waterdispenser",
    "rank": 37,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "千山淨水",
    "model": "TK-9000",
    "name": "HeatPure Ice 零降溫淨飲系統（三溫）＋全效能濾芯組合",
    "price": {
      "currency": "TWD",
      "amount": 39800,
      "converted": 39800,
      "confidence": "千山淨水台灣官方商城 2026-08-11 TK-9000 預設全效能濾芯組合公開優惠價；牌價 NT$52,900，LifePure 600 RO、IonPure Pro 與軟水組合為同主機加價配套，不混用價格",
      "note": "2026-11-04 本輪尚無法由原來源重新核對此完整型號／所選版本與可購價格；金額保留為先前參考價，購前請確認型號、版本及供貨。",
      "basis": "retailer_current",
      "retained": true
    },
    "image": "https://image-cdn-flare.qdm.cloud/q6041cc57bfa5e/image/data/2026/04/13/34a9261f2edd7e5648fe02f2b6e3c48c.png",
    "buyUrl": "https://www.cswater.com.tw/HeatPureIce",
    "buyLabel": "千山淨水官方商城（來源待確認）",
    "specs": [
      "廚下型／冰、常溫、熱水三溫；零降溫技術，熱水出水量最高每分鐘 2.5L",
      "預設 PF-207 全效能濾芯：0.5μm 活性碳＋奈米除菌纖維，官方建議約 12 個月或 8,000L 更換",
      "溫度／定量：5–96°C、15 段溫控／50–3000 ml",
      "容量：熱水槽官網列 3.2L、官方手冊另列 3.5L；冰水槽 1.3L，熱水容量建議購買前確認",
      "主機尺寸／淨重：寬 26 x 深 42.5 x 高 42 cm／16 kg；龍頭：寬 4.7 x 深 16.7 x 高 24.5 cm／1.2 kg",
      "AC 110V／60Hz、總功率 860W（熱水 750W、冰水 110W）；至少 15A 專用接地插座",
      "工作水壓 0.7–3.5 kg/cm²、進水低於 40°C；TK-9000 另需冷卻水進排水與排水管"
    ],
    "description": "全家泡茶、接冰水或裝大水壺，可用十五段溫控搭配定量出水。這組三溫機搭配 PF-207 濾芯，安裝時需另外安排冷卻水進排水管線。",
    "descriptionSources": [
      "https://www.cswater.com.tw/HeatPureIce",
      "https://www.cswater.com.tw/product-pf207"
    ],
    "pros": [
      "冰、常溫、熱水三溫整合，5–96°C 與 50–3000 ml 可調",
      "零降溫熱水、最高每分鐘 2.5L，並有節能排程與安全偵測",
      "110V／60Hz，附有安裝與管線規劃資料"
    ],
    "cons": [
      "主機含儲熱與冰水槽，16 kg 且深 42.5 cm；不是無儲水桶瞬熱機",
      "預設 PF-207 不是 RO；硬水環境或要純水需另評估軟水、LifePure 600 RO 或 IonPure Pro 加價配套",
      "需冷卻水進排水、排水管與 15A 專用插座；官網和手冊的熱水槽容量分別為 3.2L、3.5L，應於下單前確認"
    ],
    "bestFor": "想在台灣廚下整合冰水、常溫與穩定熱水，重視定溫定量、官方安裝與門市服務，且可預留主機及進排水空間的家庭。",
    "recommendation": "需要三溫和定量取水，可參考 TK-9000 搭配 PF-207 的配置。先確認同組合報價、換芯費用和冷卻水進排水管線。",
    "score": 90,
    "voltage": "AC 110V／60Hz、總功率 860W；至少 15A 專用接地插座，插座距離 1m 內且不可使用延長線",
    "warranty": "正常使用下自購買日或發票日起 1 年免費維修；官方手冊另載產品零件保修 4 年，實際依安裝與非保固條款",
    "tags": [
      "千山淨水",
      "HeatPure Ice",
      "冰溫熱",
      "零降溫",
      "110V",
      "PF-207",
      "廚下型"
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
      "checkedAt": "2026-08-11",
      "note": "已查千山淨水官方商城、BigGo、FindPrice、飛比與 LBJ 的 HeatPure Ice／TK-9000 exact-model、exact-title 查詢。官方牌價 NT$52,900、現售 NT$39,800 僅證明本次現價；比價平台未取得同型號、同為全效能濾芯組合且具日期的可信新品歷史最低價，因此不以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"千山淨水 TK-9000\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22%E5%8D%83%E5%B1%B1%E6%B7%A8%E6%B0%B4%20TK-9000%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"千山淨水 TK-9000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22%E5%8D%83%E5%B1%B1%E6%B7%A8%E6%B0%B4%20TK-9000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"千山淨水 TK-9000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22%E5%8D%83%E5%B1%B1%E6%B7%A8%E6%B0%B4%20TK-9000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"千山淨水 TK-9000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22%E5%8D%83%E5%B1%B1%E6%B7%A8%E6%B0%B4%20TK-9000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"千山淨水 TK-9000\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22%E5%8D%83%E5%B1%B1%E6%B7%A8%E6%B0%B4%20TK-9000%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-aquas-aq928",
    "category": "waterdispenser",
    "rank": 38,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "AQUAS",
    "model": "AQ928",
    "name": "AQ928 RO 淨熱一體機",
    "price": {
      "currency": "TWD",
      "amount": 45000,
      "converted": 45000,
      "confidence": "AQUAS 淨工坊官方商城 2026-08-14 exact-model 預購新品頁公開價",
      "basis": "retailer_current"
    },
    "image": "https://shoplineimg.com/66c694c75dfb0d001cdcdefa/69675f929d539e1316a27604/800x.webp?source_format=png",
    "buyUrl": "https://www.shop-aquas.com/products/aquas-aq928",
    "buyLabel": "AQUAS 淨工坊官方商城",
    "installation": {
      "status": "not_stated",
      "note": "AQUAS 官方 exact-model 頁僅列廠商出貨／門市取貨，未標示售價是否含基本安裝；頁面明列自來水、水壓 1–4 kg/cm² 與 110V/800W，櫥下尺寸、龍頭開孔及進排水條件應於下單前向原廠確認。"
    },
    "specs": [
      "櫥下型 RO 淨熱一體機；0.0001μm（0.1nm）過濾精度，總淨水量 6,000L",
      "七段出水溫度：常溫、45–95°C；三段定量 240／500／1000ml",
      "常溫流量 2L/min；溫熱水流量 1.6L/min",
      "主機尺寸：寬 16 x 深 45 x 高 43.65 cm；觸控龍頭：深 18.5 x 高 23 cm",
      "官方同頁另列未說明方向的 452 x 145 x 350mm 尺寸，櫥下施工前應請原廠書面確認",
      "適用自來水；工作水壓 1–4 kg/cm²；檢驗登錄字號 T46298",
      "110V／800W；一級能源效率；官方標示不需另拉專用迴路"
    ],
    "description": "馬克杯、隨行瓶和大水壺可分別用 240、500 和 1000 毫升定量取水。這台廚下 RO 淨熱機提供七段溫度，最高可選 95°C。",
    "descriptionSources": ["https://www.shop-aquas.com/products/aquas-aq928"],
    "pros": [
      "16cm 窄身主機，有利於保留櫥下收納空間",
      "七段溫控、三段定量，溫熱水最高每分鐘 1.6L",
      "110V／800W、一級能效，官方明載不需另拉專用迴路"
    ],
    "cons": [
      "只有常溫與溫熱水，不提供冰水",
      "官方 exact-model 頁未說明售價是否含基本安裝，也未標示 exact-model 保固年限",
      "同一官方頁出現兩組不一致的主機尺寸，櫥下開孔與施工前必須向原廠確認"
    ],
    "bestFor": "櫥下寬度有限、需要 RO 淨水與快速溫熱水，但不需要冰水的家庭。",
    "recommendation": "AQUAS 淨熱窄身補強：AQ928 以 16cm 寬、七段溫控和 1.6L/min 溫熱流量吸引；正式下單前應先書面確認尺寸、安裝費、龍頭孔位及保固。",
    "score": 89,
    "voltage": "110V／800W；官方標示不需另拉專用迴路，仍應確認接地插座與櫥下防潮",
    "warranty": "AQUAS 台灣官方商城公司貨；依淨工坊官方保固條款，exact-model 頁未標示年限，安裝前應向客服確認",
    "tags": [
      "AQUAS",
      "AQ928",
      "RO",
      "淨熱一體",
      "16cm窄身",
      "110V",
      "櫥下型"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 39600,
      "currency": "TWD",
      "converted": 39600,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1273554935&cgp=42300",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 AQUAS 淨工坊 AQ928 RO 淨熱一體機",
      "evidenceSnippet": "momo 購物網 AQUAS 淨工坊 AQ928 RO 淨熱一體機（品號 15138648）。LBJ 價格歷史顯示，2026-12-19 的最低價為 NT$39,600。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "僅核對完整淨熱主機，排除濾心。安裝與額外管線費用應向通路確認。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"AQUAS AQ928\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22AQUAS%20AQ928%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"AQUAS AQ928\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22AQUAS%20AQ928%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"AQUAS AQ928\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22AQUAS%20AQ928%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"AQUAS AQ928\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22AQUAS%20AQ928%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"AQUAS AQ928\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22AQUAS%20AQ928%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-rinnai-rwp-h300",
    "category": "waterdispenser",
    "rank": 39,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Rinnai",
    "model": "RWP-H300",
    "name": "冰冷熱三溫櫥下飲水機",
    "price": {
      "currency": "TWD",
      "amount": 35340,
      "converted": 35340,
      "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
      "basis": "retailer_current",
      "note": "PChome RWP-H300 品號公開折扣價 NT$35,340。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAW2CA900BV90K/000001_1700085707.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAW2C-A900BV90K",
    "buyLabel": "PChome 24h購物",
    "installation": {
      "status": "included_basic",
      "note": "PChome exact-model 標題明載全省安裝；頁面未完整列出基本材料範圍，離島／偏遠、額外鑽孔、遠距配管、插座、進水壓力、濾水器串接與特殊櫃體施工須先確認。"
    },
    "specs": [
      "櫥下型冰／冷／熱三溫電子龍頭",
      "熱水槽 3.5L、冰水槽 1.3L；熱水安全鎖與 UV 殺菌",
      "SUS304 內膽；總功率 870W（熱水 750W／冰水 120W）",
      "尺寸：寬 26 x 深 42.5 x 高 42 cm；重量 16kg",
      "AC 110V / 60Hz；適用水壓 0.7–5 kgf/cm²"
    ],
    "description": "夏天想喝冰水，晚上又習慣泡熱茶，可透過三溫電子龍頭切換。機內分設 1.3 公升冰水槽與 3.5 公升熱水槽，熱水另有安全鎖。",
    "descriptionSources": [
      "https://24h.pchome.com.tw/prod/DMAW2C-A900BV90K"
    ],
    "pros": [
      "冰、冷、熱三溫一體，熱水槽 3.5L",
      "110V 規格、SUS304 內膽與安全鎖",
      "PChome exact-model 頁標示全省安裝"
    ],
    "cons": [
      "需占用寬 26 x 深 42.5 x 高 42cm 櫃內空間",
      "需另確認前置濾水、排熱、水壓與耗材配置",
      "基本安裝材料範圍未完整公開，特殊施工可能加價"
    ],
    "bestFor": "櫥下有足夠空間、需要冰冷熱三溫並可配合場勘與濾水配置的家庭。",
    "recommendation": "Rinnai 日系櫥下飲水補強：全省安裝文字不等於所有工料免費，下單前應書面確認孔位、水路、電源和耗材。",
    "score": 86,
    "voltage": "AC 110V / 60Hz；總功率 870W，需可靠接地與合適插座",
    "warranty": "台灣林內公司貨；依原廠與 PChome 保固條款",
    "tags": [
      "櫥下型",
      "冰冷熱",
      "3.5L熱水",
      "UV",
      "110V"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 31992,
      "currency": "TWD",
      "converted": 31992,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAW2C-A900BV90K",
      "sourceTitle": "Lowcast 比價趨勢：PChome Rinnai 林內 冰冷熱加熱器飲水機(全省安裝)【RWP-H300】",
      "evidenceSnippet": "Lowcast 同一刊登 DMAW2C-A900BV90K 於 2026-11-01 收盤價為 NT$31,992。當日 PChome 同 SKU 公開價格同值，API Qty 2。",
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
          "query": "site:reddit.com \"Rinnai RWP-H300\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Rinnai%20RWP-H300%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Rinnai RWP-H300\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Rinnai%20RWP-H300%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Rinnai RWP-H300\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Rinnai%20RWP-H300%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Rinnai RWP-H300\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Rinnai%20RWP-H300%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Rinnai RWP-H300\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Rinnai%20RWP-H300%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-buder-bd-3006bf-ro",
    "category": "waterdispenser",
    "rank": 40,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Buder",
    "model": "BD-3006BF-RO",
    "name": "BD-3006BF 冷水煮沸飲水機＋RO-2604 逆滲透系統",
    "price": {
      "currency": "TWD",
      "amount": 42228,
      "converted": 42228,
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-11 PChome 同BD-3006BF-RO公開價NT$42,228，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAWFHA900F2DDI/000001_1692262957.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAWFH-A900F2DDI",
    "buyLabel": "PChome 24h購物",
    "installation": {
      "status": "included_basic",
      "note": "PChome exact-model 頁明載免費標準安裝；水源、電源與排水需在 3m 內，建議水壓 2–3 kg/cm²，偏遠地區、特殊樓層或超出標準施工範圍可能加價，離島不提供安裝。"
    },
    "specs": [
      "櫥下型／五道 RO 逆滲透過濾；冷水為煮沸後冷卻",
      "熱水槽 3.6L；溫水槽 3.6L",
      "加熱器尺寸：寬 20 x 深 42 x 高 44.5 cm（±1%）",
      "四合一龍頭尺寸：寬 15.5 x 深 4.5 x 高 31.5 cm；旋轉半徑 22 cm",
      "RO 主機尺寸：寬 26 x 深 20 x 高 47 cm；壓力桶直徑 28 x 高 40 cm",
      "重量：查不到",
      "AC 110V／750W；安裝前需確認水源、排水、插座與 2–3 kg/cm² 水壓"
    ],
    "description": "習慣喝煮沸後放涼的水，這套四合一龍頭飲水機搭配五道 RO 逆滲透系統，冷水經煮沸再冷卻。櫃內還要留出放置壓力桶的位置。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DMAWFH-A900F2DDI"],
    "pros": [
      "補足站內缺少的台灣老牌 Buder，exact model、公開現價與新品庫存可重現",
      "冷水先煮沸再冷卻，並整合 3.6L 熱水與 3.6L 溫水槽",
      "110V、兩年原廠保固及標準安裝邊界公開"
    ],
    "cons": [
      "主機、RO 系統與壓力桶共占多個櫥下空間，需先依分件尺寸丈量",
      "有儲水槽與壓力桶，不是無桶瞬熱型；濾芯更換與槽體清潔需列入長期成本",
      "來源未公開淨重；偏遠、特殊樓層或超過 3m 的水電排水施工可能加價"
    ],
    "bestFor": "希望以 110V 櫥下系統整合 RO、熱水、溫水與煮沸冷水，並重視台灣品牌安裝與售後的家庭。",
    "recommendation": "Buder 品牌補充推薦：資料完整度足以比較，但下單前仍應以分件尺寸確認櫥下空間、壓力桶位置、水壓及免費標準安裝範圍。",
    "score": 88,
    "voltage": "AC 110V／750W；需就近安全插座，並依安裝頁確認水源、排水與水壓",
    "warranty": "原廠保固 2 年；以 PChome exact-model 公司貨頁及原廠保固條款為準",
    "tags": [
      "Buder",
      "RO逆滲透",
      "冷水煮沸",
      "三溫",
      "110V",
      "含標準安裝",
      "櫥下型"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 38005,
      "currency": "TWD",
      "converted": 38005,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAWFH-A900F2DDI",
      "sourceTitle": "Lowcast 比價趨勢：PChome Buder 普德 年原廠保固逆滲透 冷熱煮沸廚下型飲水機(免費標準安裝 BD-3006BF-RO)",
      "evidenceSnippet": "Lowcast 同一刊登 DMAWFH-A900F2DDI 於 2026-11-04 收盤價為 NT$38,005。當日 PChome 同 SKU 公開價格同值，API Qty 10。",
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
          "platform": "Mobile01",
          "query": "site:mobile01.com \"BD-3006BF-RO\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22BD-3006BF-RO%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"BD-3006BF-RO\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22BD-3006BF-RO%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-waterspace-ws-rch601",
    "category": "waterdispenser",
    "rank": 41,
    "topPick": false,
    "brand": "水空間",
    "model": "WS-RCH601",
    "name": "RO 淨熱飲水機（六機合一）",
    "image": "https://waterspace.com.tw/uploads/product/202512/560_560/20251231163427d262.jpg",
    "specs": [
      "類型：櫥下 RO 淨水與儲熱一體機；無冰水功能",
      "過濾：600G RO；WS-RCH601-MRO 複合濾芯，單芯五層過濾",
      "溫控：常溫、45、55、65、75、85、95°C 七段；316 不鏽鋼熱膽 2.1L",
      "流量：常溫水 1.58L/min、95°C 熱水 1.4L/min（官方規格值）",
      "控制：觸控龍頭、濾芯更換與水質提示燈；側抽換芯",
      "尺寸：寬 17 x 深 45 x 高 43.65 cm（依官方深×寬×高換序）",
      "重量：查不到",
      "電源：110V；頻率與額定功率未標示，安裝前確認機身銘牌與迴路",
      "耗材：WS-RCH601-MRO；官方參考壽命約 12–18 個月，依水質及用量調整",
      "安裝：需櫥下空間、龍頭孔位、進水、RO 排水與電源；另預留側面抽芯空間"
    ],
    "description": "泡茶可從常溫到 95°C 選七段水溫，2.1 公升不鏽鋼熱膽預先儲熱。這款 600G RO 淨熱機採側抽式換芯，沒有冰水功能。",
    "descriptionSources": ["https://www.yushanwater.com.tw/products/ws_wsrch601"],
    "pros": [
      "600G RO 與七段溫控整合，減少分開配置加熱器的需求",
      "17cm 機身寬度、側抽換芯，方便規劃櫥下空間",
      "台灣通路可購買整機與專用替換濾芯"
    ],
    "cons": [
      "沒有製冷冰水，且有 2.1L 熱膽與儲熱保養需求",
      "RO 需排水及定期更換專用複合濾芯",
      "淨重、頻率、額定功率及保固年限未完整公開，需向安裝商確認"
    ],
    "bestFor": "希望在櫥下整合 RO 與多段熱水，並能安排排水、電源及換芯空間的家庭。",
    "recommendation": "適合需要常溫與多段熱水的 RO 使用者；先依 45cm 機身深度、側抽換芯方向和 2.1L 熱膽評估空間與用量，再確認安裝加價範圍。",
    "score": 87,
    "budget": "premium",
    "voltage": "110V；官方規格圖未明示頻率與額定功率，依機身銘牌及安裝商確認專用迴路與接地",
    "warranty": "台灣玉山淨水提供購買與售後窗口；原廠保固年限未標示，請於下單前書面確認，濾芯耗材另計",
    "tags": [
      "水空間",
      "WATERSPACE",
      "RO淨熱一體",
      "七段溫控",
      "2.1L熱膽",
      "110V",
      "櫥下型"
    ],
    "channel": "tw",
    "price": {
      "amount": 28800,
      "currency": "TWD",
      "converted": 28800,
      "basis": "retailer_current",
      "note": "2026-09-07 查核公開售價；含基本安裝；追加施工及地區服務須向通路確認。",
      "confidence": "2026-09-07 查核公開售價；含基本安裝；追加施工及地區服務須向通路確認。"
    },
    "buyUrl": "https://www.yushanwater.com.tw/products/ws_wsrch601",
    "buyLabel": "玉山淨水",
    "installation": {
      "status": "included_basic",
      "note": "玉山淨水同型號頁明示售價含基本安裝與濾芯；超出標準施工的檯面鑽孔、管線修改及服務地區需另確認。"
    },
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 28800,
      "currency": "TWD",
      "converted": 28800,
      "sourceUrl": "https://www.dreammall.com.tw/files/DM/2026BeautyNewYear.pdf#page=12",
      "sourceTitle": "夢時代 2026 美麗迎新春 DM｜三心科技 WS-RCH601",
      "evidenceSnippet": "夢時代B2 三心科技 水空間 RO淨熱飲水機 WS-RCH601；原價32,800元，特價28,800元。",
      "sourceKind": "retailer_promo",
      "confidence": "high",
      "checkedAt": "2026-09-07",
      "note": "已下載夢時代官方 2026 年 1 月 DM 並人工核對 PDF 第 12 頁（印刷頁碼 11）；NT$28,800 為獨立商品特價，未扣滿額贈券、信用卡或會員回饋。本次找到的最低可信新品歷史記錄，非宣稱全市場絕對最低；DM 未明示基本安裝邊界。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-07",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"WS-RCH601\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22WS-RCH601%22",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"WS-RCH601\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22WS-RCH601%22",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"WS-RCH601\"",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22WS-RCH601%22",
          "targetHost": "dcard.tw"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-waterspace-mino-r2",
    "category": "waterdispenser",
    "rank": 42,
    "topPick": false,
    "brand": "水空間",
    "model": "WS-Min'O-R2",
    "name": "Min'O R2 直出 RO 淨水器（黑色 LED 龍頭）",
    "image": "https://waterspace.com.tw/uploads/product/202310/560_560/20251231152558d212.jpg",
    "specs": [
      "類型：櫥下無儲水桶直出 RO 淨水器；提供常溫淨水，沒有加熱或製冷",
      "過濾：第一道 PCB 複合活性碳＋PP，第二道 RO 膜",
      "製水：600 加侖/日；淨水流速 1400–1600mL/min（官方規格值）",
      "尺寸：長 12.4 x 寬 27.3 x 高 38.2 cm（保留官方長／寬／高軸序）",
      "重量：約 5.5 kg（官方淨重）",
      "用水：進水水溫 5–40°C；適用水壓 2–5kg（官方原文，單位未完整標示）",
      "電源：110V；頻率與功率未標示",
      "龍頭：本次價格採黑色 LED 龍頭配置；其他龍頭版本依通路另行確認",
      "耗材：兩道快拆濾芯；台灣製造，需確認專用濾芯費用與更換週期",
      "安裝：需進水、RO 排水、插座、龍頭孔位及下方換芯空間"
    ],
    "description": "只需常溫水煮飯和裝水瓶，可選這組黑色 LED 龍頭搭配 600G 無桶直出主機。複合濾芯與 RO 膜都能快拆，機器不加熱也不製冷。",
    "descriptionSources": ["https://www.yushan-water.com.tw/product-detail-3831092.html"],
    "pros": [
      "無儲水桶，省去壓力桶占用的櫥下空間",
      "600G 直出 RO，官方公開機身尺寸與淨重",
      "兩道快拆濾芯與台灣通路安裝服務便於維護"
    ],
    "cons": [
      "沒有加熱與製冷，熱水需求須另搭加熱設備",
      "需 110V 插座、RO 排水及足夠進水水壓",
      "不同龍頭與通路報價需分開確認，較低詢價價位未證明現貨"
    ],
    "bestFor": "以常溫 RO 淨水為主、希望省下儲水桶空間，且已有其他熱水來源的家庭。",
    "recommendation": "適合單純需要常溫 RO 的小櫥櫃；丈量時保留官方長寬高方向，並把濾芯抽換、RO 排水與日後耗材費一起評估。",
    "score": 86,
    "budget": "mid",
    "voltage": "110V；官方規格未明示頻率與額定功率，安裝前確認適用插座及銘牌",
    "warranty": "台灣玉山淨水提供購買與售後窗口；保固年限未標示，需書面確認原廠條款，濾芯耗材另計",
    "tags": [
      "水空間",
      "WATERSPACE",
      "Min'O R2",
      "無桶直出RO",
      "600G",
      "110V",
      "櫥下型"
    ],
    "channel": "tw",
    "price": {
      "amount": 18800,
      "currency": "TWD",
      "converted": 18800,
      "basis": "retailer_current",
      "note": "2026-10-27資料頁仍列18800元，但購物入口404；保留舊參考價，實際可購狀態待確認。",
      "confidence": "2026-10-27 人工覆核同型號同版本公開價與銷售狀態；價格條件與保留參考價原因見註記。",
      "retained": true
    },
    "buyUrl": "https://www.yushan-water.com.tw/product-detail-3831092.html",
    "buyLabel": "玉山淨水（購買入口待確認／參考價）",
    "installation": {
      "status": "included_basic",
      "note": "玉山淨水黑色 LED 換芯提醒龍頭款，售價含基本安裝；檯面鑽孔、管線修改及服務地區需另確認。"
    },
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
      "checkedAt": "2026-09-07",
      "note": "已查富山／三心／玉山 exact-model 完整新品頁、FindPrice 與飛比 exact-model 價格查詢；三心 NT$17,000 已售罄，富山 NT$17,000 僅詢價且庫存待確認，玉山黑色 LED 龍頭 NT$18,800 為現價；飛比的富山 NT$19,800 無具日期歷史低點。因此維持 not_found，不以現價推定史低；耗材與配件價格已排除。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-07",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"WS-Min'O-R2\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22WS-Min'O-R2%22",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"WS-Min'O-R2\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22WS-Min'O-R2%22",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"WS-Min'O-R2\"",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22WS-Min'O-R2%22",
          "targetHost": "dcard.tw"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-waterspace-ws-uvn500",
    "category": "waterdispenser",
    "rank": 43,
    "topPick": false,
    "brand": "水空間",
    "model": "WS-UVN500",
    "name": "五層超濾淨水器（含 LED-UV 模組）",
    "image": "https://waterspace.com.tw/uploads/product/202309/560_560/20251231153127d224.jpg",
    "specs": [
      "類型：櫥下超濾淨水器；提供常溫淨水，沒有加熱或製冷",
      "過濾：兩道濾芯＋LED-UV 模組，包含無鈉樹脂、複合中空絲膜與 UV 處理",
      "流量：0.5 加侖/分鐘，依進水壓力而定；總淨水量 6000L，依水質硬度與用量調整",
      "尺寸：長 27.5 x 寬 13 x 高 38.5 cm（保留官方長／寬／高軸序）",
      "重量：約 2.8 kg（官方淨重）",
      "進水：壓力 3–5kg（官方原文，單位未完整標示）",
      "電源：110–220V；LED-UV 模組需供電，頻率與功率未標示",
      "耗材：WS-UVN500-F01、WS-UVN500-F02、WS-UVN500-LED03，需分別確認更換週期與費用",
      "安裝：需龍頭孔位、進水及供電；無 RO 膜，不能把超濾規格當成 RO 除鹽能力"
    ],
    "description": "想用中空絲膜過濾常溫飲用水，這台廚下超濾機還搭配無鈉樹脂及 LED 紫外線模組。雖然沒有加熱和製冷功能，仍需預留插座。",
    "descriptionSources": ["https://www.3-heart.com.tw/product-219.html"],
    "pros": [
      "兩道濾芯整合樹脂與超濾，另具 LED-UV 模組",
      "機身淨重約 2.8kg，官方公開本體尺寸",
      "品牌官方列出的三心科技通路有整機售價與基本安裝配置"
    ],
    "cons": [
      "沒有加熱、製冷與 RO 膜，不適合直接套用 RO 除鹽需求",
      "LED-UV 模組需供電，且仍有多項耗材保養成本",
      "水壓、濾芯壽命與保固條款需按實際水質和安裝條件確認"
    ],
    "bestFor": "需要非 RO 常溫超濾方案，願意依水質管理濾芯並預留 UV 供電的家庭。",
    "recommendation": "適合重視常溫超濾與可更換耗材的人；先確認家中水質適用性、龍頭位置、水壓與 LED-UV 供電，再比較長期濾芯成本。",
    "score": 84,
    "budget": "mid",
    "voltage": "110–220V；LED-UV 模組需供電，官方未標頻率與功率，請安裝商確認變壓器與插座",
    "warranty": "水空間官方列出的三心科技提供台灣安裝、保固維修與保養窗口；年限未標示，依書面保固條款，濾芯耗材另計",
    "tags": [
      "水空間",
      "WATERSPACE",
      "超濾",
      "LED-UV",
      "常溫淨水",
      "含基本安裝",
      "櫥下型"
    ],
    "channel": "tw",
    "price": {
      "amount": 22800,
      "currency": "TWD",
      "converted": 22800,
      "basis": "retailer_current",
      "note": "2026-09-07 查核公開售價；含基本安裝；追加施工及地區服務須向通路確認。",
      "confidence": "2026-09-07 查核公開售價；含基本安裝；追加施工及地區服務須向通路確認。"
    },
    "buyUrl": "https://www.3-heart.com.tw/product-219.html",
    "buyLabel": "三心科技",
    "installation": {
      "status": "included_basic",
      "note": "三心科技本款規格明示免運含基本安裝；檯面鑽孔、管線修改及特殊施工費用須另確認。"
    },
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
      "checkedAt": "2026-09-07",
      "note": "已查富山／三心 exact-model 完整新品頁、FindPrice 與飛比的價格查詢及原始比價候選；NT$22,800 只確認本次通路／比價價格，沒有可重現的具日期歷史低點。因此維持 not_found，不以現價推定史低；耗材與配件價格已排除。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-07",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"WS-UVN500\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22WS-UVN500%22",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"WS-UVN500\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22WS-UVN500%22",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"WS-UVN500\"",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22WS-UVN500%22",
          "targetHost": "dcard.tw"
        }
      ]
    }
  },
  {
    "id": "waterdispenser-rinnai-rwp-h201",
    "category": "waterdispenser",
    "rank": 44,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Rinnai",
    "model": "RWP-H201",
    "name": "冷熱雙溫觸控式櫥下飲水機（含標準安裝）",
    "price": {
      "currency": "TWD",
      "amount": 28100,
      "converted": 28100,
      "basis": "retailer_current",
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "note": "2026-12-11 PChome 同RWP-H201公開價NT$28,100，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DPAL47A900KCQT6/000001_1787145325.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DPAL47-A900KCQT6",
    "buyLabel": "PChome 24h購物",
    "installation": {
      "status": "included_basic",
      "note": "PChome標準安裝限出廠隨附零配件可完成的範圍；不含鑽孔、挖洞、額外管線/水電/電線配置與舊機回收，拆機另收300元。偏遠及外島配送、樓層搬運、空趟勘場費另計；前置生飲淨水系統與漏水斷水閥非主機配備。先確認水壓、孔位、接地插座、管線接頭及濾水設備相容性，勿以機身尺寸當完整安裝空間。 禁止將附加壓馬達淨水器作進水源；串接RO也須先由台灣林內確認相容，不能用舊型錄的洽詢文字忽略現產品頁禁令。"
    },
    "specs": [
      "類型：觸控式廚下型飲水機；冷熱雙溫，未列冰水功能",
      "組合：主機與電子觸控龍頭；過濾系統及漏水斷水閥需另外配置，不是可直接過濾自來水的完整RO套組",
      "容量：熱開水槽3.5L；SUS#304不鏽鋼冷熱缸體",
      "控制／安全：熱水安全鎖、連續出水60秒暫停、過載安全保險絲；熱水未達85°C不出水",
      "UV：內建紫外線殺菌模組；官方建議2年更換，耗材成本另確認",
      "尺寸：寬 19 x 深 31.5 x 高 42 cm；官方原序W×H×D為190×420×315mm",
      "重量：淨重7kg",
      "電壓／頻率：AC 110V／60Hz；總功率750W",
      "給排水：適用進水水壓0.7–5kg/cm²；禁止以附加壓馬達淨水器當進水源，串接RO先洽台灣林內",
      "安裝：龍頭需Ø30–35mm孔位；須留主機、水路、排水與維護空間；基本安裝不含所有鑽孔與水電追加工程",
      "售後：PChome頁面列台灣原廠保固1年；自然耗損性零件不含，外島需先洽當地林內經銷商"
    ],
    "description": "已有過濾系統，想加裝冷熱雙溫觸控龍頭，可搭配這台有 3.5 公升熱水槽的機型。內建熱水安全鎖，淨水設備和漏水斷水閥要另配。",
    "descriptionSources": ["https://24h.pchome.com.tw/prod/DPAL47-A900KCQT6"],
    "pros": [
      "110V／60Hz、750W與台灣原廠保固1年均有exact來源",
      "機身寬19cm、淨重7kg，低於同品牌冰冷熱H300的空間及搬運需求",
      "電子龍頭、熱水安全鎖與UV模組，通路含有邊界的標準安裝"
    ],
    "cons": [
      "未列冰水功能，不能等同H300冰冷熱三溫",
      "生飲過濾系統及漏水斷水閥非隨機配備，另有耗材與安裝成本",
      "禁止將附加壓馬達淨水器作進水源；RO串接、額外鑽孔與水電須先確認"
    ],
    "bestFor": "不需冰水、願意另備相容生飲過濾系統，並能先核對孔位與水路的台灣家庭。",
    "recommendation": "雙溫與窄機身候選：先核對前置過濾、水壓、龍頭孔及施工追加費，再與既有H300的冰水需求與16kg主機比較；下單須約定RWP-H201 exact型號，不接受未確認的代換。",
    "score": 85,
    "voltage": "AC 110V／60Hz；總功率750W，插座、接地與迴路須由安裝人員核對",
    "warranty": "PChome exact-model頁列原廠保固1年，自然耗損性零件／耗材不含；台灣林內客服0800-093-789，外島先洽當地經銷商確認售後。",
    "tags": [
      "櫥下型",
      "冷熱雙溫",
      "3.5L熱水",
      "UV",
      "110V",
      "含基本安裝"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 25290,
      "currency": "TWD",
      "converted": 25290,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DPAL47-A900KCQT6",
      "sourceTitle": "Lowcast 比價趨勢：PChome Rinnai 林內 冷熱觸控式廚下型飲水機 (全省安裝) 【RWP-H201】",
      "evidenceSnippet": "Lowcast 同一刊登 DPAL47-A900KCQT6 於 2026-11-04 收盤價為 NT$25,290。當日 PChome 同 SKU 公開價格同值，API Qty 2。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-16",
      "note": "同型號新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-20",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"RWP-H201\"",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.bing.com/search?q=site%3Amobile01.com%20%22RWP-H201%22"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"RWP-H201\"",
          "targetHost": "ptt.cc",
          "queryUrl": "https://www.bing.com/search?q=site%3Aptt.cc%20%22RWP-H201%22"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"RWP-H201\"",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.bing.com/search?q=site%3Areddit.com%20%22RWP-H201%22"
        }
      ]
    }
  },
{
  "id": "waterdispenser-sakura-p0533",
  "category": "waterdispenser",
  "rank": 45,
  "budget": "premium",
  "channel": "tw",
  "brand": "SAKURA",
  "model": "P0533",
  "name": "櫻花P0533 廚下RO雙溫淨熱飲",
  "price": {
    "currency": "TWD",
    "amount": 35706,
    "converted": 35706,
    "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
    "basis": "retailer_current",
    "note": "Yahoo 購物中心 P0533 單件 NT$35,706。單件 97折，活動至 2027/01/04 07:59:59（台灣時間）。此報價為 P0533 雙溫機，不適用於 P0531。未扣個人券、點數或信用卡回饋。"
  },
  "image": "https://buy.sakura.com.tw/media/16920/P0533+黑龍頭.png",
  "buyUrl": "https://tw.buy.yahoo.com/gdsale/SAKURA-櫻花-新品上市-AI機型-全台安裝-廚下雙溫RO淨熱飲機淨水器P0531升級版-P05-12223771.html",
  "buyLabel": "Yahoo購物中心自營",
  "specs": [
    "類型：廚下RO淨水＋雙溫熱飲整合機",
    "淨水：600G RO直輸；一體機，搭配霧黑智慧觸控龍頭",
    "容量／加熱：4.0L熱水儲槽、750W電熱管連續加熱",
    "節能／操作：能源效率第1級；AI學習熱水使用習慣、零陳水與濾心壽命提示",
    "主機尺寸：寬 27.5 x 深 44.7 x 高 41 cm",
    "龍頭尺寸：來源圖明示深21.1 x 寬5.5 x 高22.4 cm",
    "電壓／頻率：AC110V／60Hz；額定750W",
    "水質／水壓：適用自來水5–38°C，0.1–0.35MPa（1–3.5kg/cm²）",
    "材質：SUS304熱膽、SUS316加熱管；電子龍頭鋅合金",
    "濾心：F0162 PP+PCB建議6–12個月；F0186 RO膜建議24–30個月，依水質水量調整",
    "安全：過熱/防空燒/漏電斷路/電子漏水保護；須接地插座、排水與合格安裝",
    "維護：定期換濾心及管路，超過一週不用關水關電；勿搭配外部計時器斷電使用"
  ],
  "description": "每天固定早晚沖熱飲，這款會學習家人的熱水使用時段來調節加熱。600G 直輸 RO 搭配 4 公升熱水槽，霧黑觸控龍頭可查看換芯提示。",
  "descriptionSources": [
    "https://tw.buy.yahoo.com/gdsale/SAKURA-櫻花-新品上市-AI機型-全台安裝-廚下雙溫RO淨熱飲機淨水器P0531升級版-P05-12223771.html"
  ],
  "pros": [
    "600G RO與4L熱飲整合，無需另放兩台主機",
    "110V60Hz750W，明示濾心料號及週期",
    "台灣原廠手冊一年保固與官方現行產品身份"
  ],
  "cons": [
    "須預留廚下主機、龍頭與排水/接地插座，無法由外觀判斷可裝",
    "F0162/F0186為持續耗材，水質與用水量影響換芯成本",
    "官方手冊未明示整機淨重；不能套P0532的尺寸、功率或史低"
  ],
  "bestFor": "希望廚下整合RO與4L儲熱、重視智慧觸控及在地安裝售後的家庭。",
  "recommendation": "4L儲熱整合款：與P0532儲瞬熱配置分別比較，先確認櫥下空間、水壓、耗材及安裝總價；不以同樣P053x字首視為相同版本。",
  "score": 86,
  "voltage": "AC 110V／60Hz、750W；官方P0533所鏈原說明書P24明列，廚下需合適接地插座。",
  "warranty": "台灣櫻花原廠；exact所鏈說明書保證卡明示自購買日起保固一年、正常使用到府檢修；營業/商業租賃/第三人維修、人為與天災損壞除外。保存購買憑證、安裝日期與經銷章，耗材依原廠條款。",
  "tags": [
    "廚下",
    "RO600G",
    "雙溫",
    "4L儲熱",
    "AI節能",
    "110V",
    "台灣原廠"
  ],
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 34970,
    "currency": "TWD",
    "converted": 34970,
    "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1286908609&cgp=36810",
    "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 SAKURA 櫻花 P0533 廚下 RO 雙溫淨熱飲",
    "evidenceSnippet": "Yahoo 購物中心 SAKURA 櫻花 P0533 廚下 RO 雙溫淨熱飲（品號 12233281）。LBJ 價格歷史顯示，2026-12-19 的最低價為 NT$34,970。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-12-23",
    "note": "原賣場明列到府基本安裝，追加工程另核。排除月租、濾芯及 P0531、P0532。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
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
        "query": "site:mobile01.com \"櫻花\" \"P0533\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22%E6%AB%BB%E8%8A%B1%22%20%22P0533%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"櫻花\" \"P0533\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22%E6%AB%BB%E8%8A%B1%22%20%22P0533%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97)"
      }
    ]
  },
  "topPick": false,
  "installation": {
    "status": "included_basic",
    "note": "Yahoo主商品標示全台安裝；原廠建議售價含基本安裝但耗材/運送另計，實際方案配送與水壓、管線、龍頭開孔、舊機拆卸/偏遠追加施工先確認，不從其他通路推免全部工程。"
  }
},
{
  "id": "waterdispenser-brita-mypure-gr1000-uvc",
  "rank": 46,
  "topPick": false,
  "brand": "BRITA",
  "model": "mypure GR1000 UVC",
  "name": "BRITA mypure GR1000 UVC 1000G RO直輸淨水系統",
  "image": "https://gowater.cc/image/cache/catalog/product/BRITA/GR_/GR1000UVC-406x516.jpg",
  "price": {
    "currency": "TWD",
    "amount": 29900,
    "converted": 29900,
    "basis": "retailer_current",
    "confidence": "2026-11-04康泉淨水exact GR1000 UVC原頁主購區29900/33800，原文有現貨，主button#button-cart無disabled；官網經銷據點明列同名楊梅店，電話03-4820852及地址瑞溪路二段158號相符。",
    "note": "台灣BRITA授權康泉淨水公開新品價，含到府專業基本安裝。按原頁實際主價/貨況/CTA查核，未加車；不扣會員券、回饋或贈品，不稱全網最低。"
  },
  "channel": "tw",
  "buyLabel": "BRITA台灣授權經銷康泉淨水",
  "buyUrl": "https://gowater.cc/BRITA-MYPURE-GR-1000-UVC",
  "specs": [
    "類型：廚下1000G RO無桶直輸淨水系統＋UVC殺菌龍頭",
    "濾淨：4in1四重過濾濾芯＋杜邦RO膜，雙芯五重過濾",
    "出水：1000加侖／日標稱造水量；通路標示2.6L／分鐘，依水溫水壓變化",
    "龍頭：UVC滅菌＋濾芯狀態指示；鋅合金與304不鏽鋼材質",
    "主機尺寸：寬 14 x 深 44.9 x 高 39 cm",
    "電壓／頻率：110V／60Hz（台灣授權康泉exact UVC規格）；額定功率未標示",
    "水源／水壓：僅適用合格自來水；官方mypure GRO系列水壓1.0–4.0bar",
    "濾芯：4in1總3600L，建議6–12月；1000G RO總7500L，建議18–24月；依水質用水量調整",
    "維護：首次/換芯依官方放流20分鐘以上；超過一天不用先放流3–5分鐘，UVC故障燈聯絡原廠",
    "安裝：需進排水、插座、龍頭孔位與檢修換芯空間，機台不可露天曝曬"
  ],
  "description": "在意出水口的清潔，可選帶 UVC 龍頭的 1000G 無桶直輸版。機內採雙芯五重過濾，接水時也能從龍頭查看濾芯狀態。",
  "descriptionSources": ["https://gowater.cc/BRITA-MYPURE-GR-1000-UVC"],
  "pros": [
    "1000G大水量無桶直輸，搭配UVC龍頭",
    "台灣官網列授權經銷商有公開價格與有現貨文字",
    "BRITA台灣GR RO兩年保固，註冊符合條件另加一年"
  ],
  "cons": [
    "UVC版29900不可用一般鵝頸版17800或其他配置價格比較",
    "需定期更換兩支濾芯、預留廚下進排水與插座",
    "精確功率未見公開明示；首次放流、水壓及UVC狀態維護應依原廠規範"
  ],
  "bestFor": "希望RO直出大水量並增加出水龍頭UVC處理、可配合廚下安裝條件的家庭。",
  "recommendation": "UVC龍頭功能補充款：先核準安裝與耗材總成本，與普通鵝頸GR1000分開選擇，不把UVC當免費或用便宜版本主價套入。",
  "voltage": "110V／60Hz；台灣官網列名授權康泉exact mypure GR1000 UVC原頁商品規格明示，主機與UVC龍頭需依隨附電源安裝；公開頁額定功率未標。",
  "warranty": "台灣碧然德原廠GR RO產品保固2年，完成產品註冊符合條件額外1年；只適用官方授權通路販售及按手冊安裝使用。康泉在官網授權名單且本頁明示2+1年。濾芯、電池等耗材除外；留購買憑證/保證卡，寄修運費與超期維修依條款。",
  "score": 84,
  "budget": "premium",
  "tags": [
    "RO1000G",
    "廚下",
    "無桶直輸",
    "UVC龍頭",
    "台灣授權",
    "基本安裝"
  ],
  "category": "waterdispenser",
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
    "note": "實讀FindPrice與Feebee BRITA GR1000 UVC，主機索引多29900，其他14800為GR600等多規格；1936/5720為濾芯，排除。沒有可驗證日期化歷史最低點；PChome舊UVC原頁主區未展售，只見鵝頸龍頭GR1000推薦價不能套用。"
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
        "query": "site:mobile01.com \"mypure GR1000 UVC\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22mypure%20GR1000%20UVC%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97)"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"mypure GR1000 UVC\" (問題 OR 故障 OR 心得)",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22mypure%20GR1000%20UVC%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E5%BF%83%E5%BE%97)"
      }
    ]
  },
  "installation": {
    "status": "included_basic",
    "note": "康泉exact頁明示免費到府專業安裝；需自來水、排水、廚下110V插座及UVC龍頭鑽孔，偏遠地區/特殊檯面/水壓調整、舊機拆卸與額外材料費依場勘報價，不推免全部施工。"
  }
},
{
  "id": "waterdispenser-sakura-p0265",
  "category": "waterdispenser",
  "brand": "SAKURA",
  "model": "P0265",
  "name": "雙效雙出水廚下 RO 淨水器 600G",
  "rank": 47,
  "topPick": false,
  "budget": "mid",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 16929,
    "converted": 16929,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome P0265 品號公開折扣價 NT$16,929。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "installation": {
    "status": "included_basic",
    "note": "PChome 此 SKU 含基本安裝。購前確認廚下接地電源、冷水及排水點、龍頭鑽孔及濾芯更換空間。偏遠配送、額外鑽孔或管線依通路報價。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMCI0OA900KIEKX/000001_1790734157.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMCI0O-A900KIEKX",
  "buyLabel": "PChome",
  "specs": [
    "類型：廚下無桶直出 RO、純水與過濾水分流、電子顯屏龍頭",
    "流量：日造水量 600G，純水 1.5 L/min、過濾水 2.0 L/min（官方規格）",
    "濾材：F0162 雙效複合式濾心（6–12 個月）、F0186 RO 膜（24–30 個月），依用水及水質調整",
    "主機尺寸：寬 13 x 深 44.2 x 高 39.5 cm",
    "安裝條件：進水 5–38°C、1–3.5 kg/cm²，須設廢水排水管，冰箱等設備串接另需穩壓器",
    "電力：110V／60Hz 轉 24V DC，75W"
  ],
  "description": "洗菜和煮飯時可分別取用過濾水與 RO 純水。600G 無桶機型的過濾水每分鐘約 2 公升，切到純水則約 1.5 公升。",
  "descriptionSources": [
    "https://shop.sakura.com.tw/zh-TW/products/p0265",
    "https://24h.pchome.com.tw/prod/DMCI0O-A900KIEKX"
  ],
  "pros": [
    "可在同一龍頭選擇 RO 純水或過濾水。",
    "13 cm 寬主機便於安排櫥下空間，含電子顯屏龍頭。"
  ],
  "cons": [
    "須預留排水與換芯空間，主機深度為 44.2 cm。",
    "專用濾材要定期更換，另外串接熱飲機需確認相容性。"
  ],
  "bestFor": "想保留純水飲用與過濾水洗滌分流，並需要最高標示 1.5 L/min 純水流量的家庭。",
  "recommendation": "與 P0261 的同為 600G 機種相比，多一個過濾水出水模式。先量廚下深度並估算兩道濾芯費用。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 16553,
    "currency": "TWD",
    "converted": 16553,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMCI0O-A900KIEKX",
    "sourceTitle": "Lowcast 比價趨勢：PChome P0265 600G 含基本安裝",
    "evidenceSnippet": "Lowcast 的 PChome DMCI0O-A900KIEKX 同型新品價格紀錄顯示 2026-11-10 為 NT$16,553，原商品連結與本次所查 SKU 一致。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-11-13",
    "note": "為可核對的同型號含基本安裝新品價點。momo 11/6–11/9 顯示 NT$15,424，但原頁在該期快照顯示售完補貨中，當時可購性未能證實。個人折價券、點數及信用卡回饋未列入。"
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
        "query": "site:mobile01.com/topicdetail.php \"P0265\" \"櫻花\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%2Ftopicdetail.php%20%22P0265%22%20%22%E6%AB%BB%E8%8A%B1%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc/bbs/ \"P0265\" \"櫻花\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%2Fbbs%2F%20%22P0265%22%20%22%E6%AB%BB%E8%8A%B1%22"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw/f/ \"P0265\" \"櫻花\"",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%2Ff%2F%20%22P0265%22%20%22%E6%AB%BB%E8%8A%B1%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"P0265\" \"櫻花\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22P0265%22%20%22%E6%AB%BB%E8%8A%B1%22"
      }
    ]
  },
  "score": 85,
  "voltage": "110V／60Hz（原廠變壓器輸出 24V DC，額定 75W）",
  "warranty": "台灣通路同型號標示主機一年，耗材例外，實際依所購通路與原廠保證書。",
  "tags": [
    "SAKURA",
    "廚下型",
    "RO",
    "雙出水",
    "600G",
    "台灣保固"
  ]
},
{
  "id": "waterdispenser-sakura-p0266",
  "category": "waterdispenser",
  "brand": "SAKURA",
  "model": "P0266",
  "name": "雙效雙出水廚下 RO 淨水器 800G",
  "rank": 48,
  "topPick": false,
  "budget": "mid",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 19359,
    "converted": 19359,
    "basis": "retailer_current",
    "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
    "note": "PChome P0266 品號公開折扣價 NT$19,359。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
  },
  "installation": {
    "status": "included_basic",
    "note": "PChome 此 SKU 含基本安裝。購前確認廚下接地電源、冷水及排水點、龍頭鑽孔及濾芯更換空間。偏遠配送、額外鑽孔或管線依通路報價。"
  },
  "image": "https://img.pchome.com.tw/cs/items/DMCI0OA900KIEP3/000001_1790734798.jpg",
  "buyUrl": "https://24h.pchome.com.tw/prod/DMCI0O-A900KIEP3",
  "buyLabel": "PChome",
  "specs": [
    "類型：廚下無桶直出 RO、純水與過濾水分流、電子顯屏龍頭",
    "流量：日造水量 800G，純水 2.0 L/min、過濾水 2.0 L/min（官方規格）",
    "濾材：F0162 雙效複合式濾心（6–12 個月）、F0187 RO 膜（24–30 個月），依用水及水質調整",
    "主機尺寸：寬 13 x 深 44.2 x 高 39.5 cm",
    "安裝條件：進水 5–38°C、1–3.5 kg/cm²，須設廢水排水管，冰箱等設備串接另需穩壓器",
    "電力：110V／60Hz 轉 24V DC，85W"
  ],
  "description": "想在裝飲用水和接水洗蔬果時都維持相近流量，這款 800G 雙出水機的 RO 純水與過濾水每分鐘各約 2 公升，機身寬 13 公分。",
  "descriptionSources": [
    "https://shop.sakura.com.tw/zh-TW/products/p0266",
    "https://24h.pchome.com.tw/prod/DMCI0O-A900KIEP3"
  ],
  "pros": [
    "可在同一龍頭選擇 RO 純水或過濾水。",
    "13 cm 寬主機便於安排櫥下空間，含電子顯屏龍頭。"
  ],
  "cons": [
    "須預留排水與換芯空間，主機深度為 44.2 cm。",
    "專用濾材要定期更換，另外串接熱飲機需確認相容性。"
  ],
  "bestFor": "想保留純水飲用與過濾水洗滌分流，並需要最高標示 2.0 L/min 純水流量的家庭。",
  "recommendation": "相較 P0265，RO 膜與標示純水流量都不同。需要較快裝水時可比較價差及 F0187 耗材。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 19359,
    "currency": "TWD",
    "converted": 19359,
    "sourceUrl": "https://price.shhwa.cc/product/pchome/DMCI0O-A900KIEP3",
    "sourceTitle": "Lowcast 比價趨勢：PChome P0266 800G 含基本安裝",
    "evidenceSnippet": "Lowcast 的 PChome DMCI0O-A900KIEP3 同型新品價格紀錄顯示 2026-10-03 為 NT$19,359，原商品連結與本次所查 SKU 一致。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2026-11-13",
    "note": "為可核對的同型號含基本安裝新品價點。Yahoo 列表 NT$18,929 帶挑戰低價券，未取得可對應單一原商品及適用時段的無券歷史價。個人折價券、點數及信用卡回饋未列入。"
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
        "query": "site:mobile01.com/topicdetail.php \"P0266\" \"櫻花\"",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%2Ftopicdetail.php%20%22P0266%22%20%22%E6%AB%BB%E8%8A%B1%22"
      },
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc/bbs/ \"P0266\" \"櫻花\"",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%2Fbbs%2F%20%22P0266%22%20%22%E6%AB%BB%E8%8A%B1%22"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw/f/ \"P0266\" \"櫻花\"",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%2Ff%2F%20%22P0266%22%20%22%E6%AB%BB%E8%8A%B1%22"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"P0266\" \"櫻花\"",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22P0266%22%20%22%E6%AB%BB%E8%8A%B1%22"
      }
    ]
  },
  "score": 85,
  "voltage": "110V／60Hz（原廠變壓器輸出 24V DC，額定 85W）",
  "warranty": "台灣通路同型號標示主機一年，耗材例外，實際依所購通路與原廠保證書。",
  "tags": [
    "SAKURA",
    "廚下型",
    "RO",
    "雙出水",
    "800G",
    "台灣保固"
  ]
},
{
  "id": "waterdispenser-joyoung-wf70",
  "category": "waterdispenser",
  "brand": "JOYOUNG",
  "model": "WF70",
  "name": "瞬熱 RO 廚下抗菌淨水器",
  "rank": 49,
  "topPick": false,
  "budget": "mid",
  "channel": "tw",
  "price": {
    "currency": "TWD",
    "amount": 22900,
    "converted": 22900,
    "basis": "retailer_current",
    "confidence": "2027-01-02 核對 momo 商品 15226163 的 WF70 單件報價及購買按鈕。",
    "note": "單件促銷價，未另扣折價券、刷卡與點數。賣場列宅配，交期及安裝日期須另確認。"
  },
  "image": "https://img2.momoshop.com.tw/goodsimg/0015/226/163/15226163_OL.jpg",
  "buyUrl": "https://www.momoshop.com.tw/product/15226163",
  "buyLabel": "momo 購物網",
  "installation": {
    "status": "not_stated",
    "note": "momo 主商品區未明列含基本安裝，請先確認施工範圍。櫥下需固定進排水、獨立接地插座及龍頭開孔，特殊檯面或另配管線可能加價。"
  },
  "specs": [
    "類型：廚下型 RO 逆滲透淨水與瞬熱二合一，無儲水桶，配觸控龍頭。",
    "流量：1000G，常溫水約 2.5 L/min，90°C 以上熱水約 0.24 L/min。",
    "控溫：40–95°C，每 5°C 一段，支援 300、500、1000、1500 mL 定量出水。",
    "濾材：PCRC 複合濾芯一支，最長 4 年或 22,000 L，先到者為準，依水質及用量調整。",
    "主機尺寸：40 x 15 x 43 cm，重量 9 kg。龍頭尺寸 17 x 4.3 x 27.9 cm，依通路所列順序。",
    "安裝條件：櫥內直立，預留 45 x 15 x 43 cm，進水壓力 0.1–0.4 MPa。龍頭建議開孔直徑 3 cm，檯面厚度不超過 2.5 cm。",
    "電力：110V／60Hz、額定 1500W，使用獨立接地三孔插座，不可用延長線。"
  ],
  "description": "想在廚下用一台機器過濾和加熱，這款無桶式 RO 機可直接從龍頭選水溫。常溫裝水快，90°C 以上熱水每分鐘約 240 毫升，泡整壺茶要多等。",
  "descriptionSources": [
    "https://www.xchome.com.tw/product-joyoung-wf70.html",
    "https://www.momoshop.com.tw/product/15226163"
  ],
  "pros": [
    "以一支複合濾芯整合過濾，龍頭可查看濾芯壽命。",
    "可依杯子容量定量接水，無須另放熱水瓶。"
  ],
  "cons": [
    "高溫出水比常溫慢，連續沖泡多杯要預留時間。",
    "須有固定排水與獨立插座，另有專用濾芯更換費用。"
  ],
  "bestFor": "櫥下能安排進排水，平常用常溫水裝水壺、偶爾沖泡單杯熱飲的家庭。",
  "recommendation": "先量櫥內直立空間和檯面厚度，再比較熱水流量。常需一次接大量熱水時，建議一併評估有儲熱槽的機型與耗電差異。",
  "releaseDate": "找不到",
  "historicalLow": {
    "status": "found",
    "amount": 19900,
    "currency": "TWD",
    "converted": 19900,
    "sourceUrl": "https://price.shhwa.cc/product/momo/15226163",
    "sourceTitle": "Lowcast 比價趨勢｜momo 九陽 WF70 瞬熱 RO 廚下抗菌淨水器（15226163）",
    "evidenceSnippet": "Lowcast 對應 momo 品號 15226163 的 WF70，在 87 天價格紀錄中最低為 NT$19,900。自 2026 年 11 月 3 日起記錄此價，最後紀錄為同年 12 月 19 日。",
    "sourceKind": "price_history",
    "confidence": "medium",
    "checkedAt": "2027-01-02",
    "note": "採同品號的歷史公開報價，當時庫存無法回溯。該價格已過期，未按募資早鳥、折扣碼、刷卡或點數回饋換算。"
  },
  "score": 84,
  "voltage": "110V／60Hz，額定 1500W，需接地。",
  "warranty": "momo 同款標示兩年保固，濾芯耗材與到府維修範圍依台灣保證書確認。",
  "tags": [
    "九陽",
    "廚下型",
    "RO",
    "瞬熱",
    "1000G",
    "無桶",
    "台灣保固"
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
        "query": "site:ptt.cc \"WF70\" 九陽",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22WF70%22%20%E4%B9%9D%E9%99%BD"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"WF70\" 九陽",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22WF70%22%20%E4%B9%9D%E9%99%BD"
      },
      {
        "platform": "Dcard",
        "targetHost": "dcard.tw",
        "query": "site:dcard.tw \"WF70\" 九陽",
        "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22WF70%22%20%E4%B9%9D%E9%99%BD"
      },
      {
        "platform": "Reddit",
        "targetHost": "reddit.com",
        "query": "site:reddit.com \"WF70\" JOYOUNG water purifier",
        "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22WF70%22%20JOYOUNG%20water%20purifier"
      }
    ]
  }
}
]);
})();
