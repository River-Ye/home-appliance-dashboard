(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  dashboard.registerProducts("soundbar", [
  {
    "id": "soundbar-samsung-q990f",
    "category": "soundbar",
    "rank": 1,
    "topPick": true,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "HW-Q990F",
    "name": "11.1.4 聲道旗艦 Soundbar",
    "price": {
      "currency": "TWD",
      "amount": 44900,
      "converted": 44900,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 HW-Q990F 單件 NT$44,900。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAODA900JMDR5/000001_1773978957.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/Samsung-%E4%B8%89%E6%98%9F-11-1-4%E8%81%B2%E9%81%93-%E8%97%8D%E7%89%99%E8%81%B2%E9%9C%B8-HW-Q990F-ZW-11688500.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "11.1.4 聲道",
      "無線後環繞",
      "無線重低音",
      "Dolby Atmos / DTS:X",
      "尺寸：主機 寬 123.2 x 深 13.8 x 高 7.08 cm；後環繞喇叭 寬 12.95 x 深 14.04 x 高 20.13 cm；重低音 寬 24.9 x 深 24.9 x 高 25.18 cm",
      "重量：主機 7.3 kg；後環繞喇叭 3.4 kg；重低音 8.3 kg"
    ],
    "description": "電影裡的直升機從身後飛過時，這套 11.1.4 聲道聲霸有實體後環繞和向上發聲單體呈現方向，另配無線重低音補足引擎聲。",
    "descriptionSources": ["https://www.samsung.com/tw/audio-devices/soundbar/q990f-black-hw-q990f-zw/"],
    "pros": [
      "包圍感最完整",
      "Samsung TV 可用 Q-Symphony"
    ],
    "cons": [
      "價格高",
      "後環繞仍需擺位與電源"
    ],
    "bestFor": "客廳電影、遊戲與球賽沉浸感。",
    "recommendation": "綜合推薦：Q990F 評價強，含後環繞、重低音與 Atmos，折扣後雖高價但一次到位且售後穩。",
    "score": 95,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "Atmos",
      "後環繞",
      "旗艦"
    ],
    "releaseDate": "2025-03-26",
    "historicalLow": {
      "status": "found",
      "amount": 37240,
      "currency": "TWD",
      "converted": 37240,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1250835422&cgp=41900",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Samsung HW-Q990F 11.1.4 聲道聲霸",
      "evidenceSnippet": "momo 購物網 Samsung HW-Q990F 11.1.4 聲道聲霸（品號 14063403）。LBJ 價格歷史顯示，2026-11-07 的最低價為 NT$37,240。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-19",
      "note": "採台灣 11.1.4 聲道完整機組，排除其他年份或單一喇叭。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 HW-Q990F 使用者回報播放途中會隨機斷音，部分同時凍結、重置或必須重新啟動才能恢復。",
      "issues": [
        {
          "title": "隨機斷音、凍結或自行重置",
          "detail": "回報涵蓋 HDMI/eARC、直接接入 soundbar 與不同播放來源，部分集中在 1100.4 韌體後；建議關閉自動更新至版本穩定、保留退換貨期，並以電視、遊戲主機與串流來源長時間測試。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "q990f problems after update..",
              "url": "https://www.reddit.com/r/Soundbars/comments/1u1wval/q990f_problems_after_update/"
            },
            {
              "platform": "Samsung Community",
              "title": "Q990D still having the audio shutoff bug on firmware 1051",
              "url": "https://us.community.samsung.com/t5/Home-Theater/Q990D-still-having-the-audio-shutoff-bug-on-firmware-1051/td-p/3593283"
            },
            {
              "platform": "Samsung Community",
              "title": "Samsung HW-Q990F loses eARC",
              "url": "https://us.community.samsung.com/t5/Home-Theater/Samsung-HW-Q990F-loses-eARC/td-p/3511021"
            },
            {
              "platform": "CDW",
              "title": "Samsung HW-Q990F customer reviews",
              "url": "https://www.cdw.com/product/samsung-hw-q990f-sound-bar-system-for-home-theater-wireless/8382191"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "soundbar-samsung-q800h",
    "category": "soundbar",
    "rank": 2,
    "budget": "mid",
    "channel": "tw",
    "brand": "Samsung",
    "model": "HW-Q800H/ZW",
    "name": "5.1.2 聲道 Q 系列 Soundbar 家庭劇院",
    "price": {
      "currency": "TWD",
      "amount": 32900,
      "converted": 32900,
      "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-11 PChome 同HW-Q800H/ZW公開價NT$32,900，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAODA900K53X0/000001_1782210112.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAAOD-A900K53X0",
    "buyLabel": "PChome",
    "specs": [
      "5.1.2 聲道",
      "無線重低音",
      "Dolby Atmos",
      "Q-Symphony",
      "尺寸：主機 寬 111.07 x 深 12 x 高 6.04 cm；重低音 寬 24.9 x 深 24.9 x 高 25.18 cm",
      "重量：主機 5.1 kg；重低音 7.2 kg"
    ],
    "description": "想讓電視喇叭和聲霸一起發聲，這套 5.1.2 聲道組合可搭配相容三星電視啟用 Q-Symphony，還有無線重低音負責低頻。",
    "descriptionSources": ["https://www.samsung.com/tw/audio-devices/soundbar/q800h-black-hw-q800h-zw/"],
    "pros": [
      "聲道規格比入門聲霸完整",
      "Samsung TV 搭配性好"
    ],
    "cons": [
      "沒有獨立後環繞喇叭",
      "沉浸感不如 Q990F"
    ],
    "bestFor": "想升級 Atmos 與重低音，但不需要完整後環繞的人。",
    "recommendation": "均衡推薦：比入門聲霸更完整，並採用正常新品購買頁。",
    "score": 91,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "Atmos",
      "均衡",
      "後環繞"
    ],
    "releaseDate": "2026-04",
    "historicalLow": {
      "status": "found",
      "amount": 29610,
      "currency": "TWD",
      "converted": 29610,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1282582787&cgp=31255",
      "sourceTitle": "LBJ 比價撿便宜｜Yahoo 購物中心 Samsung HW-Q800H/ZW 5.1.2 聲道聲霸",
      "evidenceSnippet": "Yahoo 自營賣場 12124622、商品 40213352 的 Samsung HW-Q800H/ZW，LBJ 追蹤編號 1282582787 於 2026-11-11 記錄期間低點 NT$29,610。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-25",
      "note": "限 5.1.2 聲道的台灣版聲霸組，排除其他尾碼及額外後環繞喇叭組合。採可重現的公開價格紀錄，不計個人折價券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Samsung HW-Q800H/ZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20HW-Q800H%2FZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung HW-Q800H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20HW-Q800H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung HW-Q800H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20HW-Q800H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung HW-Q800H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20HW-Q800H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung HW-Q800H/ZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20HW-Q800H%2FZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-sony-b600",
    "category": "soundbar",
    "rank": 3,
    "budget": "value",
    "channel": "tw",
    "brand": "Sony",
    "model": "HT-B600",
    "name": "BRAVIA Theatre Bar 6 3.1.2 聲道",
    "price": {
      "currency": "TWD",
      "amount": 11305,
      "converted": 11305,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 HT-B600 單件 NT$11,305。單件 95折，活動至 2027/01/04 19:59:59（台灣時間）。由廠商聯繫約配。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAODA900JMC1Q/000001_1781726516.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12163613",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "3.1.2 聲道",
      "Dolby Atmos",
      "無線重低音",
      "BRAVIA 連動",
      "尺寸：主機 寬 95 x 深 11 x 高 6.4 cm；重低音 寬 21 x 深 38.8 x 高 38.8 cm",
      "重量：主機 3.1 kg；重低音 7.7 kg"
    ],
    "description": "沙發背後沒地方擺喇叭，這組 3.1.2 聲道聲霸加無線重低音就能播放杜比全景聲，適合用兩件式音響在客廳看動作片。",
    "descriptionSources": [
      "https://www.sony.com.tw/zh/electronics/support/sound-bars-home-theater-systems-sound-bars-surround-speakers/ht-b600/specifications",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12163613"
    ],
    "pros": [
      "價格好入手",
      "對白與低頻改善明顯"
    ],
    "cons": [
      "非完整後環繞",
      "高度效果有限"
    ],
    "bestFor": "中小客廳與 Sony TV 用戶。",
    "recommendation": "CP 值推薦：萬元出頭補足對白與低頻最有感。",
    "score": 87,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "CP 值",
      "重低音",
      "對白"
    ],
    "releaseDate": "2026-01-06",
    "historicalLow": {
      "status": "found",
      "amount": 10472,
      "currency": "TWD",
      "converted": 10472,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12163613",
      "sourceTitle": "Sony HT-B600 原商品頁",
      "evidenceSnippet": "2026-12-20 原商品主標題：SONY索尼 HT-B600 兩件式環繞家庭劇院 公司貨一年保固；2026-12-20 Yahoo 購物中心自營 HT-B600 單件 NT$10,472，未扣點數或信用卡回饋。公開活動至2026-12-21T07:59:59+08:00。 賣場 12163613 主商品可加入購物車，結構化資料同價且有庫存。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-20",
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
          "query": "site:reddit.com \"Sony HT-B600\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20HT-B600%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony HT-B600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20HT-B600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony HT-B600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20HT-B600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Sony HT-B600\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Sony%20HT-B600%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Sony HT-B600\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Sony%20HT-B600%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-sony-ht-a7100",
    "category": "soundbar",
    "rank": 4,
    "budget": "mid",
    "channel": "tw",
    "brand": "Sony",
    "model": "HT-A7100",
    "name": "BRAVIA Theatre Bar 7 5.0.2 聲道 Soundbar",
    "price": {
      "currency": "TWD",
      "amount": 19314,
      "converted": 19314,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 HT-A7100 單件 NT$19,314。單件 95折，活動至 2027/01/04 19:59:59（台灣時間）。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAAN8A900K0Y8L/000001_1779181877.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12097565",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "5.0.2 聲道 / 9 單體",
      "360 Spatial Sound Mapping",
      "Dolby Atmos / DTS:X",
      "HDMI 2.1：8K HDR / 4K120 / VRR / ALLM",
      "Apple AirPlay / Spotify Connect",
      "BRAVIA Connect 空間校正",
      "尺寸：主機 寬 95 x 深 12.5 x 高 6.4 cm",
      "重量：主機 4.6 kg"
    ],
    "description": "想把遊戲主機先接聲霸再接電視，Bar 7 支援 4K 120Hz 影像直通和 VRR。九個單體搭配空間校正，能依客廳配置調整音場。",
    "descriptionSources": [
      "https://www.sony.com.tw/zh/electronics/support/sound-bars-home-theater-systems-sound-bars-surround-speakers/ht-a7100/specifications",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12097565"
    ],
    "pros": [
      "單件式即可提供天空聲道與寬廣音場",
      "HDMI 2.1 遊戲直通規格完整"
    ],
    "cons": [
      "未內含獨立重低音與實體後環繞",
      "加購 Sony 無線重低音、後環繞後總價會提高"
    ],
    "bestFor": "希望先以單件式改善電影與遊戲音效，未來再逐步擴充的客廳。",
    "recommendation": "HT-A7100 是 2026 年 Sony 主力新聲霸，公開售價已進入中階帶，規格與擴充彈性都值得納入。",
    "score": 91,
    "voltage": "110V 台灣公司貨",
    "warranty": "Yahoo 自營賣場標示 1 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "Atmos",
      "360 Spatial Sound Mapping",
      "4K120",
      "可擴充"
    ],
    "releaseDate": "2026-05-19",
    "historicalLow": {
      "status": "found",
      "amount": 18297,
      "currency": "TWD",
      "converted": 18297,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12097565",
      "sourceTitle": "Yahoo 購物中心自營｜SONY索尼 HT-A7100 9單體環繞天空聲霸 BRAVIA Theatre Bar 7",
      "evidenceSnippet": "2026-12-18 上午 07:40，Yahoo 自營賣場 12097565 的 HT-A7100 可下單，單件 NT$20,330 享 9 折，頁面及庫存報價均為 NT$18,297。",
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
          "query": "site:reddit.com \"Sony HT-A7100\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20HT-A7100%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony HT-A7100\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20HT-A7100%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony HT-A7100\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20HT-A7100%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Sony HT-A7100\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Sony%20HT-A7100%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Sony HT-A7100\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Sony%20HT-A7100%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12097565",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "soundbar-sonos-arc-ultra",
    "category": "soundbar",
    "rank": 5,
    "budget": "premium",
    "channel": "tw",
    "brand": "Sonos",
    "model": "Arc Ultra",
    "name": "旗艦級無線智能聲霸",
    "price": {
      "currency": "TWD",
      "amount": 37200,
      "converted": 37200,
      "confidence": "2026-12-17 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "K.Wild 台灣公司貨，單支現貨價，未扣紅利。"
    },
    "image": "https://cdn1-next.cybassets.com/media/W1siZiIsIjI2MjU4L3Byb2R1Y3RzLzU4MjgzOTMzLzE3NTQ5OTA1MTVfODE4MTljZGJmN2RmMTY1MzE3NTUuanBlZyJdLFsicCIsInRodW1iIiwiNjAweDYwMCJdXQ.jpeg?sha=3ad41c6aa447363c",
    "buyUrl": "https://www.kwildglamping.com/products/sonos-arc-ultra",
    "buyLabel": "K.Wild",
    "specs": [
      "單件式 Soundbar",
      "Dolby Atmos",
      "Wi-Fi 串流",
      "Sonos 生態系",
      "尺寸：主機 寬 117.8 x 深 11.06 x 高 7.5 cm",
      "重量：主機 5.9 kg"
    ],
    "description": "已經用 Sonos 在家聽音樂，客廳可用單件式 Arc Ultra 接手電視音效。看電影支援杜比全景聲，平常也能透過 Wi-Fi 串流聽歌。",
    "descriptionSources": ["https://assets.sonos.com/media-kits/hardware/sonos-arc-ultra/sonos-arc-ultrafactsheet.pdf", "https://www.kwildglamping.com/products/sonos-arc-ultra"],
    "pros": [
      "App 與串流體驗佳",
      "單件式好擺"
    ],
    "cons": [
      "完整低頻需另購 Sub",
      "總價容易拉高"
    ],
    "bestFor": "音樂、串流與簡潔客廳。",
    "recommendation": "若你重視質感與多房間音響，Sonos 比傳統劇院聲霸更順手。",
    "score": 89,
    "voltage": "110V 台灣公司貨",
    "warranty": "台灣保固",
    "tags": [
      "單件式",
      "音樂",
      "Wi-Fi"
    ],
    "releaseDate": "2024-10-29",
    "historicalLow": {
      "status": "found",
      "amount": 37200,
      "currency": "TWD",
      "converted": 37200,
      "sourceUrl": "https://www.kwildglamping.com/products/sonos-arc-ultra",
      "sourceTitle": "Sonos Arc Ultra 原商品頁",
      "evidenceSnippet": "2026-12-17 原商品主標題：現貨｜SONOS Arc Ultra 旗艦級無線智能聲霸｜台灣公司貨｜兩年保固；K.Wild 台灣公司貨，單支現貨價，未扣紅利。已核對主商品公開價及購買按鈕。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-17",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 Arc Ultra 使用者回報播放不同內容時會隨機出現爆音、啪聲或靜電聲，部分伴隨短暫音訊中斷。",
      "issues": [
        {
          "title": "隨機爆音、啪聲或靜電聲",
          "detail": "回報橫跨不同訊源與內容，發生頻率不一；若對突發噪音敏感，建議在退換貨期內長時間測試 HDMI eARC、串流與遊戲訊源。",
          "reportCount": 12,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Sonos Arc Ultra Popping Sound",
              "url": "https://www.reddit.com/r/sonos/comments/1gm5evm/sonos_arc_ultra_popping_sound/"
            },
            {
              "platform": "Sonos Community",
              "title": "Arc Ultra: Popping Sound Across All Content Types",
              "url": "https://en.community.sonos.com/home-theater-229129/arc-ultra-popping-sound-across-all-content-types-6923719"
            },
            {
              "platform": "Sonos Community",
              "title": "Sonos Arc Ultra strange static clicking sound",
              "url": "https://en.community.sonos.com/home-theater-229129/sonos-arc-ultra-strange-static-clicking-sound-6929181"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "soundbar-jbl-500mk2",
    "category": "soundbar",
    "rank": 6,
    "budget": "mid",
    "channel": "tw",
    "brand": "JBL",
    "model": "BAR 500 MK2",
    "name": "5.1 聲道 Soundbar",
    "price": {
      "currency": "TWD",
      "amount": 23800,
      "converted": 23800,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 BAR 500 MK2 單件 NT$23,800。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAHGA900JCY9J/000001_1760777146.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12156655",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "5.1 聲道",
      "無線重低音",
      "Dolby Atmos 模擬",
      "藍牙/Wi-Fi",
      "尺寸：主機 寬 94 x 深 10.4 x 高 5.05 cm；重低音 寬 32.5 x 深 32.5 x 高 40 cm",
      "重量：主機 2.9 kg；重低音 8.1 kg"
    ],
    "description": "喜歡電影爆破聲的低頻震動，又不想在沙發後面拉線，這組 5.1 聲道聲霸配有 10 吋無線重低音，主機寬 94 公分。",
    "descriptionSources": ["https://www.jbl.com/BAR-500MK2.html"],
    "pros": [
      "低頻量感好",
      "電影與遊戲氣氛強"
    ],
    "cons": [
      "環繞定位不如後喇叭系統",
      "音樂細緻度非強項"
    ],
    "bestFor": "重視動作片、遊戲與低頻衝擊。",
    "recommendation": "中價位想要爽度，JBL 是很直接的選項。",
    "score": 86,
    "voltage": "110V 台灣公司貨",
    "warranty": "Yahoo 自營頁標示原廠保固 1 年，依台灣保固條款與購買憑證辦理。",
    "tags": [
      "低頻",
      "電影",
      "中價位"
    ],
    "releaseDate": "2025-06",
    "historicalLow": {
      "status": "found",
      "amount": 20226,
      "currency": "TWD",
      "converted": 20226,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12156655",
      "sourceTitle": "JBL BAR500MK2 5.1聲道家庭劇院 英大公司貨一年保固",
      "evidenceSnippet": "2026-12-21 台灣時間上午 8 點前，Yahoo 自營 12156655 的 BAR 500 MK2 英大公司貨單件 95 折，NT$21,290 降到 NT$20,226，原頁可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "單件公開優惠至 2026-12-21 07:59:59，未另計個人券、點數與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"JBL BAR 500 MK2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22JBL%20BAR%20500%20MK2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"JBL BAR 500 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22JBL%20BAR%20500%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"JBL BAR 500 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22JBL%20BAR%20500%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"JBL BAR 500 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22JBL%20BAR%20500%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"JBL BAR 500 MK2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22JBL%20BAR%20500%20MK2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-extra-6-dmaaod-a900k3qsm",
    "category": "soundbar",
    "rank": 7,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "HW-Q930H/ZW",
    "name": "Q 系列 9.1.4 聲道 Soundbar 家庭劇院",
    "price": {
      "currency": "TWD",
      "amount": 49900,
      "converted": 49900,
      "confidence": "2026-12-09 核對原商品主區公開價與供貨條件",
      "note": "2026-12-09 PChome 同HW-Q930H/ZW公開價NT$49,900，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAODA900K3QSM/000001_1782969828.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAAOD-A900K3QSM",
    "buyLabel": "PChome",
    "specs": [
      "9.1.4 聲道",
      "Dolby Atmos",
      "後環繞喇叭",
      "Q 系列",
      "尺寸：主機 寬 111.07 x 深 12 x 高 6.04 cm；後環繞喇叭 寬 12.95 x 深 14.04 x 高 20.13 cm；重低音 寬 24.9 x 深 24.9 x 高 25.18 cm",
      "重量：主機 5.3 kg；後環繞喇叭 3.1 kg；重低音 7.2 kg"
    ],
    "description": "沙發左右後方都有位置放喇叭，這套 9.1.4 聲道家庭劇院附兩支後環繞和重低音。看賽車電影時，前後駛過的車聲更有方向感。",
    "descriptionSources": ["https://www.samsung.com/tw/audio-devices/soundbar/q930h-black-hw-q930h-zw/"],
    "pros": [
      "安裝門檻低",
      "可快速補強電視音場"
    ],
    "cons": [
      "後環繞與重低音占用插座",
      "小空間未必需要高聲道數"
    ],
    "bestFor": "想依客廳大小、聲道數與預算挑選家庭劇院的人。",
    "recommendation": "同類推薦：補足不同聲道、重低音與後環繞配置，方便和電視一起配套。",
    "score": 87,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Atmos",
      "環繞",
      "旗艦"
    ],
    "releaseDate": "2026-04",
    "historicalLow": {
      "status": "found",
      "amount": 42886,
      "currency": "TWD",
      "converted": 42886,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAAOD-A900K3QSM",
      "sourceTitle": "PChome 24h 購物：SAMSUNG 三星 HW-Q930H/ZW Q 系列 Soundbar 9.1.4 聲道 家庭劇院",
      "evidenceSnippet": "PChome 24h 購物於 2026-08-02 顯示同型號可信新品公開價 NT$42,886，低於既有史低 NT$44,910。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-08-02",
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
          "query": "site:reddit.com \"Samsung HW-Q930H/ZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20HW-Q930H%2FZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung HW-Q930H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20HW-Q930H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung HW-Q930H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20HW-Q930H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung HW-Q930H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20HW-Q930H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung HW-Q930H/ZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20HW-Q930H%2FZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-extra-7-dmaaod-a900jmdr4",
    "category": "soundbar",
    "rank": 8,
    "budget": "mid",
    "channel": "tw",
    "brand": "Samsung",
    "model": "HW-QS700F",
    "name": "3.1.2 聲道 Q 系列 Soundbar 聲霸",
    "price": {
      "currency": "TWD",
      "amount": 19900,
      "converted": 19900,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 HW-QS700F 單件 NT$19,900。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAODA900JMDR4/000001_1776914225.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11688493",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "3.1.2 聲道",
      "Dolby Atmos",
      "Q 系列",
      "中階聲霸",
      "尺寸：主機 寬 116 x 深 12 x 高 5.1 cm；重低音 寬 24.9 x 深 24.9 x 高 25.2 cm",
      "重量：主機 4.4 kg；重低音 4.8 kg"
    ],
    "description": "租屋時先把聲霸平放在電視櫃，搬家後也能改成壁掛。這款 3.1.2 聲道聲霸可配合兩種擺法，並附無線重低音。",
    "descriptionSources": ["https://www.samsung.com/tw/audio-devices/soundbar/qs700f-black-hw-qs700f-zw/"],
    "pros": [
      "安裝門檻低",
      "可快速補強電視音場"
    ],
    "cons": [
      "後環繞與重低音占用插座",
      "小空間未必需要高聲道數"
    ],
    "bestFor": "想依客廳大小、聲道數與預算挑選家庭劇院的人。",
    "recommendation": "同類推薦：補足不同聲道、重低音與後環繞配置，方便和電視一起配套。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營頁標示原廠保固 1 年，依台灣保固條款與購買憑證辦理。",
    "tags": [
      "Atmos",
      "中階",
      "電視搭配"
    ],
    "releaseDate": "2025-04-09",
    "historicalLow": {
      "status": "found",
      "amount": 17900,
      "currency": "TWD",
      "converted": 17900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1263825588&cgp=17900",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：(店+)【Samsung 三星】(無安裝)3.1.2聲道全景聲微型劇院SoundBar音響HW-QS700F-ZW",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Momo富邦購物 / (店+)【Samsung 三星】(無安裝)3.1.2聲道全景聲微型劇院SoundBar音響HW-QS700F-ZW」最低價為 NT$17,900，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"Samsung HW-QS700F\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20HW-QS700F%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung HW-QS700F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20HW-QS700F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung HW-QS700F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20HW-QS700F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung HW-QS700F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20HW-QS700F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung HW-QS700F\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20HW-QS700F%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "僅含配送，安裝與壁掛施工另計。"
    }
  },
  {
    "id": "soundbar-extra-8-dmbm1d-a900j5jaz",
    "category": "soundbar",
    "rank": 9,
    "budget": "mid",
    "channel": "tw",
    "brand": "LG",
    "model": "S80TR",
    "name": "LG Soundbar S80TR 5.1.3 聲道立體環繞聲霸",
    "price": {
      "currency": "TWD",
      "amount": 26900,
      "converted": 26900,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-29 Yahoo 購物中心 S80TR 單件 NT$26,900。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAAODA900JCHIM/000007_1769583526.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12197746",
    "buyLabel": "Yahoo 自營｜S80TR",
    "specs": [
      "5.1.3 聲道",
      "Dolby Atmos",
      "立體環繞",
      "LG Soundbar",
      "尺寸：主機 寬 100 x 深 13.5 x 高 6.3 cm；後環繞喇叭 寬 10 x 深 12 x 高 17.65 cm；重低音 寬 20.17 x 深 40.3 x 高 40.7 cm",
      "重量：主機 4.3 kg；後環繞喇叭（2 只） 2.34 kg；重低音 10 kg"
    ],
    "description": "看演唱會想聽見舞台歌聲和四周觀眾的歡呼，這套 5.1.3 聲道聲霸配備三組向上發聲單體和無線後環繞，中央也有天空聲道。",
    "descriptionSources": ["https://www.lg.com/tw/speakers/soundbars/s80tr/"],
    "pros": [
      "安裝門檻低",
      "可快速補強電視音場"
    ],
    "cons": [
      "後環繞與重低音占用插座",
      "小空間未必需要高聲道數"
    ],
    "bestFor": "想依客廳大小、聲道數與預算挑選家庭劇院的人。",
    "recommendation": "同類推薦：補足不同聲道、重低音與後環繞配置，方便和電視一起配套。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營此賣場列 1 年保固，範圍依原廠條款，請保留購買證明。",
    "tags": [
      "LG",
      "環繞",
      "均衡"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 19111,
      "currency": "TWD",
      "converted": 19111,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAAOD-A900JCHIM",
      "sourceTitle": "Lowcast 比價趨勢：PChome LG 樂金 S80TR 5.1.3聲道立體環繞音效 Soundbar 家庭劇院",
      "evidenceSnippet": "Lowcast 同一刊登 DMAAOD-A900JCHIM 於 2026-11-13 收盤價為 NT$19,111。當日 PChome 同 SKU 公開價格同值，API Qty 3。",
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
          "query": "site:reddit.com \"LG S80TR\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22LG%20S80TR%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"LG S80TR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22LG%20S80TR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"LG S80TR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22LG%20S80TR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"LG S80TR\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22LG%20S80TR%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"LG S80TR\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22LG%20S80TR%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-extra-9-dpado2-a900k5vut",
    "category": "soundbar",
    "rank": 10,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "HW-Q990H/ZW",
    "name": "Q 系列 11.1.4 聲道 Soundbar 家庭劇院",
    "price": {
      "currency": "TWD",
      "amount": 48519,
      "converted": 48519,
      "confidence": "2026-11-13 人工核對原商品主區公開報價及供貨條件。",
      "note": "小蔡電器原頁以完整型號 HW-Q990H-ZW 標示無安裝，瀏覽器單件優惠價 NT$48,519、單一規格及加入購物車／立即購買控制；原頁所選型號同價，ShopEnable=true、IsNothing=false。優惠標題另外列出滿額折扣與贈品，均未從單件主價扣除；該刊登未明示宅配金額。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DPADO2A900K5VUT/000001_1782993730.jpg",
    "buyUrl": "https://www.3c3c.com.tw/shop/itemDetail.aspx?m=16&mNo1=HW-Q990H-ZW&p=256",
    "buyLabel": "小蔡電器",
    "specs": [
      "11.1.4 聲道",
      "重低音",
      "後環繞",
      "Dolby Atmos",
      "尺寸：主機 寬 123.2 x 深 13.8 x 高 7.08 cm；後環繞喇叭 寬 12.95 x 深 14.04 x 高 20.13 cm；重低音 寬 24.9 x 深 24.9 x 高 25.18 cm",
      "重量：主機 7.3 kg；後環繞喇叭 3.4 kg；重低音 8.3 kg"
    ],
    "description": "常遇到電影台詞忽小、廣告忽大的情況，這套 11.1.4 聲道聲霸可自動調整音量，也能把人聲位置提升到螢幕中央附近。",
    "descriptionSources": ["https://www.samsung.com/tw/audio-devices/soundbar/q990h-black-hw-q990h-zw/"],
    "pros": [
      "安裝門檻低",
      "可快速補強電視音場"
    ],
    "cons": [
      "後環繞與重低音占用插座",
      "小空間未必需要高聲道數"
    ],
    "bestFor": "想依客廳大小、聲道數與預算挑選家庭劇院的人。",
    "recommendation": "同類推薦：補足不同聲道、重低音與後環繞配置，方便和電視一起配套。",
    "score": 84,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Atmos",
      "旗艦",
      "劇院"
    ],
    "releaseDate": "2026-04",
    "historicalLow": {
      "status": "found",
      "amount": 48519,
      "currency": "TWD",
      "converted": 48519,
      "sourceUrl": "https://www.3c3c.com.tw/shop/itemDetail.aspx?m=16&mNo1=HW-Q990H-ZW&p=256",
      "sourceTitle": "小蔡電器 HW-Q990H-ZW 單機新品公開優惠價",
      "evidenceSnippet": "小蔡電器原頁以完整型號 HW-Q990H-ZW 標示無安裝，瀏覽器單件優惠價 NT$48,519、單一規格及加入購物車／立即購買控制；原頁所選型號同價，ShopEnable=true、IsNothing=false。優惠標題另外列出滿額折扣與贈品，均未從單件主價扣除；該刊登未明示宅配金額。",
      "sourceKind": "retailer_page",
      "confidence": "high",
      "checkedAt": "2026-11-13",
      "note": "同型號新品公開單件價，不含安裝，物流費未明示。未扣滿額活動、贈品或付款回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Samsung HW-Q990H/ZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20HW-Q990H%2FZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung HW-Q990H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20HW-Q990H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung HW-Q990H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20HW-Q990H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung HW-Q990H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20HW-Q990H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung HW-Q990H/ZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20HW-Q990H%2FZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "賣場明示無安裝；此刊登未標示宅配金額。"
    }
  },
  {
    "id": "soundbar-extra-10-dmaaod-a900k5489",
    "category": "soundbar",
    "rank": 11,
    "budget": "premium",
    "channel": "tw",
    "brand": "Samsung",
    "model": "HW-QS90H/ZW",
    "name": "Q 系列 7.1.2 聲道 Soundbar",
    "price": {
      "currency": "TWD",
      "amount": 31550,
      "converted": 31550,
      "confidence": "2026-11-17 核對原商品主區及同一商品公開價和供貨條件",
      "note": "小蔡電器同型無安裝單機，原頁選定唯一規格公開 NT$31,550；頁面購買資料 ShopEnable=true、IsNothing=false。到府運費未明示，點數、滿額折抵及贈品未計。原 HOTAI購 同型主價 NT$33,210。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAODA900K5489/000001_1782988490.jpg",
    "buyUrl": "https://www.3c3c.com.tw/shop/itemDetail.aspx?m=16&mNo1=HW-QS90H-ZW&p=256",
    "buyLabel": "小蔡電器",
    "specs": [
      "7.1.2 聲道",
      "Q 系列",
      "Dolby Atmos",
      "重低音",
      "尺寸：主機 寬 124.5 x 深 12.5 x 高 6.88 cm",
      "重量：主機 6.7 kg"
    ],
    "description": "客廳地面不想多放一顆低音箱，這款 7.1.2 聲道聲霸把四個低音單體收進機身，從桌面改成壁掛時也會自動調整聲道。",
    "descriptionSources": ["https://www.samsung.com/tw/audio-devices/soundbar/qs90h-black-hw-qs90h-zw/"],
    "pros": [
      "安裝門檻低",
      "可快速補強電視音場"
    ],
    "cons": [
      "後環繞與重低音占用插座",
      "小空間未必需要高聲道數"
    ],
    "bestFor": "想依客廳大小、聲道數與預算挑選家庭劇院的人。",
    "recommendation": "同類推薦：補足不同聲道、重低音與後環繞配置，方便和電視一起配套。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "依 PChome/供應商頁面",
    "tags": [
      "Atmos",
      "客廳",
      "均衡"
    ],
    "releaseDate": "2026-04",
    "historicalLow": {
      "status": "found",
      "amount": 31550,
      "currency": "TWD",
      "converted": 31550,
      "sourceUrl": "https://www.3c3c.com.tw/shop/itemDetail.aspx?m=16&mNo1=HW-QS90H-ZW&p=256",
      "sourceTitle": "小蔡電器 HW-QS90H-ZW 單機新品公開優惠價",
      "evidenceSnippet": "小蔡電器原頁以完整型號 HW-QS90H-ZW 標示無安裝，瀏覽器單件優惠價 NT$31,550、單一規格及加入購物車／立即購買控制；原頁所選型號同價，ShopEnable=true、IsNothing=false。優惠標題另外列出滿額折扣與贈品，均未從單件主價扣除；該刊登未明示宅配金額。",
      "sourceKind": "retailer_page",
      "confidence": "high",
      "checkedAt": "2026-11-13",
      "note": "同型號新品公開單件價，不含安裝，物流費未明示。未扣滿額活動、贈品或付款回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Samsung HW-QS90H/ZW\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Samsung%20HW-QS90H%2FZW%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Samsung HW-QS90H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Samsung%20HW-QS90H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Samsung HW-QS90H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Samsung%20HW-QS90H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Samsung HW-QS90H/ZW\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Samsung%20HW-QS90H%2FZW%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Samsung HW-QS90H/ZW\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Samsung%20HW-QS90H%2FZW%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "installation": {
      "status": "excluded",
      "note": "小蔡電器刊登明示無安裝；壁掛施工另行安排，宅配費用下單前確認。"
    }
  },
  {
    "id": "soundbar-extra-11-dmbm1d-a900ghtfe",
    "category": "soundbar",
    "rank": 12,
    "budget": "value",
    "channel": "tw",
    "brand": "Sony",
    "model": "HT-S40R",
    "name": "5.1 聲道 Soundbar 家庭劇院組",
    "price": {
      "currency": "TWD",
      "amount": 9491,
      "converted": 9491,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 HT-S40R 單件 NT$9,491。單件 95折，活動至 2027/01/04 19:59:59（台灣時間）。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM1DA900GHTFE/000001_1776774078.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12241542",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "5.1 聲道",
      "後環繞",
      "重低音",
      "藍牙",
      "尺寸：主機 寬 90 x 深 7.45 x 高 5.2 cm；後環繞喇叭 寬 8.3 x 深 7.45 x 高 18 cm；無線擴大器 寬 16 x 深 16 x 高 5.2 cm；重低音 寬 19.2 x 深 36.6 x 高 38.7 cm",
      "重量：主機 2 kg；無線擴大器 0.8 kg；重低音 7.8 kg"
    ],
    "description": "想從電視內建喇叭升級到實體 5.1 聲道，這套附重低音與後環繞喇叭。週末在客廳打掃時，還能用手機藍牙播放音樂。",
    "descriptionSources": [
      "https://www.sony.com.tw/en/electronics/sound-bars/ht-s40r/specifications",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12241542"
    ],
    "pros": [
      "安裝門檻低",
      "可快速補強電視音場"
    ],
    "cons": [
      "後環繞與重低音占用插座",
      "小空間未必需要高聲道數"
    ],
    "bestFor": "想依客廳大小、聲道數與預算挑選家庭劇院的人。",
    "recommendation": "同類推薦：補足不同聲道、重低音與後環繞配置，方便和電視一起配套。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場標示 1 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "CP 值",
      "入門劇院",
      "Sony"
    ],
    "releaseDate": "2021-05",
    "historicalLow": {
      "status": "found",
      "amount": 7751,
      "currency": "TWD",
      "converted": 7751,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1216107216&cgp=8490",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：SONY HT-S40R 5.1 聲道 Soundbar 家庭劇院組",
      "evidenceSnippet": "LBJ exact-model HT-S40R 歷史曲線共 63 個價格點，最低為 2024-10-24 的 NT$7,751；目前 2026-07-21 曲線價為 NT$8,490。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-21",
      "note": "改採只包含 HT-S40R 的可公開查核 LBJ 歷史曲線；排除原先混合 HT-S100F／HT-S40R／HT-A9000 的不精確 listing。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Sony HT-S40R\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20HT-S40R%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony HT-S40R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20HT-S40R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony HT-S40R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20HT-S40R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Sony HT-S40R\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Sony%20HT-S40R%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Sony HT-S40R\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Sony%20HT-S40R%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-extra-12-dmaamt-a900i5hho",
    "category": "soundbar",
    "rank": 13,
    "budget": "value",
    "channel": "tw",
    "brand": "Sony",
    "model": "HT-S100F",
    "name": "2.0 聲道單件式藍牙 Soundbar",
    "price": {
      "currency": "TWD",
      "amount": 7990,
      "converted": 7990,
      "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
      "note": "2026-12-14 PChome 同HT-S100F公開價NT$7,990，未另扣個人券、點數與信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAMTA900I5HHO/000001_1778661010.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAAMT-A900I5HHO",
    "buyLabel": "PChome 24h｜同型號新品",
    "specs": [
      "2.0 聲道",
      "單件式",
      "藍牙",
      "小空間",
      "尺寸：主機 寬 90 x 深 8.8 x 高 6.4 cm",
      "重量：主機 2.4 kg"
    ],
    "description": "套房電視旁沒有空間再放低音箱，可以用這支單件式 2.0 聲道聲霸聽新聞和追劇。想聽 Podcast 時可直接連手機藍牙。",
    "descriptionSources": ["https://www.sony.jp/home-theater/products/HT-S100F/spec.html", "https://24h.pchome.com.tw/prod/DMAAMT-A900I5HHO"],
    "pros": [
      "安裝門檻低",
      "可快速補強電視音場"
    ],
    "cons": [
      "後環繞與重低音占用插座",
      "小空間未必需要高聲道數"
    ],
    "bestFor": "想依客廳大小、聲道數與預算挑選家庭劇院的人。",
    "recommendation": "同類推薦：補足不同聲道、重低音與後環繞配置，方便和電視一起配套。",
    "score": 81,
    "voltage": "現售同地區版本與110V／60Hz相容性待通路確認；相同型號名稱不保證不同地區電力相同。",
    "warranty": "原Yahoo購買頁已停售；目前可購同版本的台灣保固待確認，不保證Sony台灣原廠保固。",
    "tags": [
      "小空間",
      "入門",
      "簡潔"
    ],
    "releaseDate": "2018-02-17",
    "historicalLow": {
      "status": "found",
      "amount": 5929,
      "currency": "TWD",
      "converted": 5929,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1236497652&cgp=7990",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：Sony HT-S100F 單件式藍牙聲霸",
      "evidenceSnippet": "LBJ exact-model HT-S100F 歷史曲線共 58 個價格點，最低為 2025-06-21 的 NT$5,929；目前 2026-07-21 曲線價為 NT$7,990。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-21",
      "note": "改採只包含 HT-S100F 的可公開查核 LBJ 歷史曲線；排除原先混合 HT-S100F／HT-S40R／HT-A9000 的不精確 listing。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Sony HT-S100F\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20HT-S100F%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony HT-S100F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20HT-S100F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony HT-S100F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20HT-S100F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Sony HT-S100F\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Sony%20HT-S100F%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Sony HT-S100F\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Sony%20HT-S100F%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAAMT-A900I5HHO",
      "value": 5,
      "count": 14,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "soundbar-extra-13-dmaahg-a900jcy2v",
    "category": "soundbar",
    "rank": 14,
    "budget": "mid",
    "channel": "tw",
    "brand": "JBL",
    "model": "BAR 300 MK2",
    "name": "BAR 300MK2 5.0 聲道 Soundbar",
    "price": {
      "currency": "TWD",
      "amount": 16800,
      "converted": 16800,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 BAR 300 MK2 單件 NT$16,800。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAHGA900JCY2V/000001_1760766812.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12157657",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "5.0 聲道",
      "Dolby Atmos",
      "單件式",
      "黑/白色",
      "尺寸：主機 寬 94 x 深 10.4 x 高 5.05 cm",
      "重量：主機 2.9 kg"
    ],
    "description": "想在臥室看電影又怕對白被配樂蓋過，這款 5.0 聲道一體式聲霸有 PureVoice 2.0 人聲強化功能，支援杜比全景聲。",
    "descriptionSources": ["https://www.jbl.com/BAR-300MK2.html", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12157657"],
    "pros": [
      "安裝門檻低",
      "可快速補強電視音場"
    ],
    "cons": [
      "後環繞與重低音占用插座",
      "小空間未必需要高聲道數"
    ],
    "bestFor": "想依客廳大小、聲道數與預算挑選家庭劇院的人。",
    "recommendation": "同類推薦：補足不同聲道、重低音與後環繞配置，方便和電視一起配套。",
    "score": 80,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營頁標示原廠保固 1 年，依台灣保固條款與購買憑證辦理。",
    "tags": [
      "JBL",
      "小客廳",
      "均衡"
    ],
    "releaseDate": "2025-06",
    "historicalLow": {
      "status": "found",
      "amount": 13110,
      "currency": "TWD",
      "converted": 13110,
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12157657",
      "sourceTitle": "JBL BAR 300MK2 5.0聲道多功能條形聲霸 英大公司貨一年保固",
      "evidenceSnippet": "2026-12-21 台灣時間上午 8 點前，Yahoo 自營 12157657 的 BAR 300 MK2 英大公司貨單件 95 折，NT$13,800 降到 NT$13,110，原頁可加入購物車。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "單件公開優惠至 2026-12-21 07:59:59，未另計個人券、點數與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"JBL BAR 300 MK2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22JBL%20BAR%20300%20MK2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"JBL BAR 300 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22JBL%20BAR%20300%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"JBL BAR 300 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22JBL%20BAR%20300%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"JBL BAR 300 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22JBL%20BAR%20300%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"JBL BAR 300 MK2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22JBL%20BAR%20300%20MK2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12157657",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "soundbar-extra-14-dmaahg-a900j56ok",
    "category": "soundbar",
    "rank": 15,
    "budget": "mid",
    "channel": "tw",
    "brand": "JBL",
    "model": "BAR 800 MK2",
    "name": "7.1 聲道家庭劇院喇叭",
    "price": {
      "currency": "TWD",
      "amount": 28590,
      "converted": 28590,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 BAR 800 MK2 單件 NT$28,590。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAHGA900J56OK/000001_1755250707.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/JBL-BAR800-MK2-7-1%E8%81%B2%E9%81%93%E5%AE%B6%E5%BA%AD%E5%8A%87%E9%99%A2%E5%96%87%E5%8F%AD-%E8%8B%B1%E5%A4%A7%E5%85%AC%E5%8F%B8%E8%B2%A8%E4%B8%80%E5%B9%B4%E4%BF%9D%E5%9B%BA-12156647.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "7.1 聲道",
      "無線後環繞",
      "重低音",
      "家庭劇院",
      "尺寸：主機 寬 85.4 x 深 12.8 x 高 5.2 cm；後環繞喇叭 寬 16.9 x 深 12.8 x 高 5.2 cm；重低音 寬 32.5 x 深 32.5 x 高 40 cm",
      "重量：主機 5 kg；後環繞喇叭每只 0.7 kg；重低音 8.1 kg"
    ],
    "description": "平常不方便把喇叭擺在走道上，週末看電影再將兩側喇叭拆下移到沙發後方，就能用這套 7.1 聲道系統聽實體後環繞。",
    "descriptionSources": ["https://support.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwaa35757e/pdfs/HA_JBL_Bar%20800MK2_OM_Global_EN_V6.pdf#page=22"],
    "pros": [
      "安裝門檻低",
      "可快速補強電視音場"
    ],
    "cons": [
      "後環繞與重低音占用插座",
      "小空間未必需要高聲道數"
    ],
    "bestFor": "想依客廳大小、聲道數與預算挑選家庭劇院的人。",
    "recommendation": "同類推薦：補足不同聲道、重低音與後環繞配置，方便和電視一起配套。",
    "score": 79,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營商品頁標示英大公司貨一年保固，送修時請保留購買證明。",
    "tags": [
      "JBL",
      "後環繞",
      "客廳"
    ],
    "releaseDate": "2025-06",
    "historicalLow": {
      "status": "found",
      "amount": 27161,
      "currency": "TWD",
      "converted": 27161,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1283907970&cgp=27161",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：JBL BAR800 MK2 7.1聲道家庭劇院喇叭 英大公司貨一年保固",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / JBL BAR800 MK2 7.1聲道家庭劇院喇叭 英大公司貨一年保固」最低價為 NT$27,161，最低點日期 2026-07-09。",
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
          "query": "site:reddit.com \"JBL BAR 800 MK2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22JBL%20BAR%20800%20MK2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"JBL BAR 800 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22JBL%20BAR%20800%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"JBL BAR 800 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22JBL%20BAR%20800%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"JBL BAR 800 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22JBL%20BAR%20800%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"JBL BAR 800 MK2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22JBL%20BAR%20800%20MK2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-extra-16-dmaalna900hp6mr",
    "category": "soundbar",
    "rank": 17,
    "budget": "value",
    "channel": "tw",
    "brand": "Philips",
    "model": "TAB4288",
    "name": "2.0 聲道無線藍牙聲霸",
    "price": {
      "currency": "TWD",
      "amount": 4990,
      "converted": 4990,
      "confidence": "PChome 2026-07-11 API 查核價"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAALNA900HP6MR/000001_1722414518.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAALN-A900HP6MR",
    "buyLabel": "PChome",
    "specs": [
      "2.0 聲道",
      "藍牙",
      "無線聲霸",
      "入門",
      "尺寸：主機 寬 110 x 深 8.8 x 高 6.7 cm",
      "重量：主機 2.3 kg"
    ],
    "description": "平日看新聞、假日用手機播音樂，這支 2.0 聲道藍牙聲霸可以依節目切換 EQ 音效模式，也能用相容的電視遙控器調整音量。",
    "descriptionSources": ["https://www.philips.com.tw/c-p/TAB4288_96/soundbar-20"],
    "pros": [
      "價格低、比電視內建喇叭好",
      "安裝簡單"
    ],
    "cons": [
      "沒有獨立重低音",
      "環繞感有限"
    ],
    "bestFor": "想依預算補強電視音效，並比較入門、Atmos 與實體環繞的人。",
    "recommendation": "補充推薦：2.0 聲道無線藍牙聲霸 的優勢在價格低、比電視內建喇叭好，但仍建議把沒有獨立重低音納入取捨。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依台灣通路/品牌保固",
    "tags": [
      "入門",
      "藍牙",
      "Philips"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 4491,
      "currency": "TWD",
      "converted": 4491,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1227632382&cgp=4990",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Philips TAB4288 2.0 聲道藍牙聲霸",
      "evidenceSnippet": "momo 購物網 Philips TAB4288 2.0 聲道藍牙聲霸（品號 13080325）。LBJ 價格歷史顯示，2025-02-12 的最低價為 NT$4,491。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "僅計 2.0 聲道單機，排除與電視搭售的套組。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。採 momo 同品號價格歷史，未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips TAB4288\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20TAB4288%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips TAB4288\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20TAB4288%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips TAB4288\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20TAB4288%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips TAB4288\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20TAB4288%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips TAB4288\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20TAB4288%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAALN-A900HP6MR",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "soundbar-extra-17-dmbm1da900hpuxn",
    "category": "soundbar",
    "rank": 18,
    "budget": "mid",
    "channel": "tw",
    "brand": "Sony",
    "model": "HT-A8000",
    "name": "BRAVIA Theatre Bar 8 聲霸",
    "price": {
      "currency": "TWD",
      "amount": 25180,
      "converted": 25180,
      "confidence": "2027-01-01 核對主商品版本、單件售價與供貨條件",
      "basis": "retailer_current",
      "note": "Yahoo 購物中心 HT-A8000 單件 NT$25,180。單件 95折，活動至 2027/01/04 19:59:59（台灣時間）。未扣個人券、點數或信用卡回饋。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM1DA900HTC64/000001_1781747501.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11163165",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "11 單體",
      "Dolby Atmos",
      "空間音場",
      "Sony",
      "尺寸：主機 寬 110 x 深 11.3 x 高 6.4 cm",
      "重量：主機 4.7 kg"
    ],
    "description": "電視櫃只想擺一支聲霸，Bar 8 把 11 個單體放進同一機身，搭配空間音場技術播放杜比全景聲電影，適合沙發靠牆的客廳。",
    "descriptionSources": [
      "https://www.sony.com.tw/zh/electronics/support/sound-bars-home-theater-systems-sound-bars-surround-speakers/ht-a8000/specifications",
      "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11163165"
    ],
    "pros": [
      "音場與人聲強化表現好",
      "適合 Sony 電視搭配"
    ],
    "cons": [
      "價格較高",
      "低頻可視需求加購重低音"
    ],
    "bestFor": "想依預算補強電視音效，並比較入門、Atmos 與實體環繞的人。",
    "recommendation": "補充推薦：BRAVIA Theatre Bar 8 聲霸 的優勢在音場與人聲強化表現好，但仍建議把價格較高納入取捨。",
    "score": 85,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場標示 1 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "Atmos",
      "Sony",
      "高階"
    ],
    "releaseDate": "2024-06-01",
    "historicalLow": {
      "status": "found",
      "amount": 20900,
      "currency": "TWD",
      "converted": 20900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=530237176&cgp=24577",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【現貨】SONY HT-A8000 家庭劇院 5.0.2 聲道 聲霸 SW7 RS8 SW3 SW5 RS9 HT-A8",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「蝦皮商城 - 集雅社旗艦生活館 / 【現貨】SONY HT-A8000 家庭劇院 5.0.2 聲道 聲霸 SW7 RS8 SW3 SW5 RS9 HT-A8」最低價為 NT$20,900，最低點日期 2025-09-12。",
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
          "query": "site:reddit.com \"Sony HT-A8000\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20HT-A8000%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony HT-A8000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20HT-A8000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony HT-A8000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20HT-A8000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Sony HT-A8000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Sony%20HT-A8000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Sony HT-A8000\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Sony%20HT-A8000%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11163165",
      "value": 5,
      "count": 3,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "soundbar-extra-18-dmbm1da900iuzuj",
    "category": "soundbar",
    "rank": 19,
    "budget": "premium",
    "channel": "tw",
    "brand": "Sony",
    "model": "HT-A9000",
    "name": "BRAVIA Theatre Bar 9 旗艦聲霸",
    "price": {
      "currency": "TWD",
      "amount": 40900,
      "converted": 40900,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-15 Sony 台灣官網 HT-A9000 公開限時優惠價 40,900 元，原價 42,900 元。主商品可加入購物車，未扣滿額禮或點數。"
    },
    "installation": {
      "status": "not_stated",
      "note": "Sony Store 台灣頁未列到府安裝；桌面擺放可自行完成，壁掛施工與配線另詢。"
    },
    "image": "https://cs-a.ecimg.tw/items/DMBM1DA900I0ZKD/000001_1783764143.jpg",
    "buyUrl": "https://store.sony.com.tw/product/HT-A9000",
    "buyLabel": "Sony Store 台灣",
    "specs": [
      "聲道／單體：7.0.2 聲道、13 單體",
      "空間音效：360 Spatial Sound Mapping、Sound Field Optimization",
      "音訊格式：Dolby Atmos、DTS:X、IMAX Enhanced",
      "連線：HDMI 輸入 1／輸出 1（eARC／ARC）、Bluetooth 5.2、Wi-Fi",
      "串流：AirPlay、Spotify Connect",
      "尺寸：主機 寬 130 x 深 11.3 x 高 6.4 cm",
      "重量：主機 5.5 kg"
    ],
    "description": "看藍光電影時，Bar 9 的 13 個單體能配合房間配置調整音場，支援杜比全景聲。聽音樂也能直接用 Spotify Connect。",
    "descriptionSources": ["https://www.sony.com.tw/zh/electronics/support/sound-bars-home-theater-systems-sound-bars-surround-speakers/ht-a9000/specifications", "https://store.sony.com.tw/product/HT-A9000"],
    "pros": [
      "Sony 旗艦單件式聲霸",
      "電影沉浸感強"
    ],
    "cons": [
      "價格高",
      "完整環繞仍需後環繞/重低音"
    ],
    "bestFor": "想依預算補強電視音效，並比較入門、Atmos 與實體環繞的人。",
    "recommendation": "補充推薦：BRAVIA Theatre Bar 9 旗艦聲霸 的優勢在Sony 旗艦單件式聲霸，但仍建議把價格高納入取捨。",
    "score": 84,
    "voltage": "Sony 台灣版說明書明示 AC 120V／50–60Hz",
    "warranty": "Sony Store 台灣官方頁標示註冊保固 12 個月，無延長保固",
    "tags": [
      "旗艦",
      "Atmos",
      "Sony"
    ],
    "releaseDate": "2024-08-06",
    "historicalLow": {
      "status": "found",
      "amount": 27900,
      "currency": "TWD",
      "converted": 27900,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=530211208&cgp=35618",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：SONY HT-A9000 家庭劇院 7.0.2聲道 聲霸 A9000 SW7 RS8 SW3 RS5 SW9 SW8",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「蝦皮商城 - 集雅社旗艦生活館 / SONY HT-A9000 家庭劇院 7.0.2聲道 聲霸 A9000 SW7 RS8 SW3 RS5 SW9 SW8」最低價為 NT$27,900，最低點日期 2025-08-27。",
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
          "query": "site:reddit.com \"Sony HT-A9000\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20HT-A9000%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony HT-A9000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20HT-A9000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sony HT-A9000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sony%20HT-A9000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Sony HT-A9000\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Sony%20HT-A9000%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Sony HT-A9000\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Sony%20HT-A9000%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-extra-19-dmaahga900j5777",
    "category": "soundbar",
    "rank": 20,
    "budget": "premium",
    "channel": "tw",
    "brand": "JBL",
    "model": "BAR 1000 MK2",
    "name": "7.1.4 聲道家庭劇院聲霸",
    "price": {
      "currency": "TWD",
      "amount": 39900,
      "converted": 39900,
      "confidence": "2027-01-01 核對myfone 網路門市同款商品及購買選項",
      "note": "myfone 網路門市 BAR 1000 MK2 單件 NT$39,900。英大公司貨，含可拆式環繞喇叭與重低音。無須搭門號，未扣額外折價券，安裝與配線費另詢。",
      "basis": "retailer_current"
    },
    "image": "https://www.myfone.com.tw/website_twmf/uploads_product/website_1736/037/215/ECP0173603721509_1_20800212.jpg",
    "buyUrl": "https://www.myfone.com.tw/mfo/buy/prod/P0000203721527",
    "buyLabel": "myfone 網路門市",
    "specs": [
      "7.1.4 聲道",
      "可拆式無線喇叭",
      "10 吋重低音",
      "Dolby Atmos",
      "尺寸：主機 寬 85.4 x 深 12.8 x 高 5.2 cm；後環繞喇叭 寬 18.9 x 深 12.8 x 高 5.2 cm；重低音 寬 32.5 x 深 32.5 x 高 40 cm",
      "重量：主機 5.5 kg；後環繞喇叭每只 0.9 kg；重低音 9.1 kg"
    ],
    "description": "電影夜把可拆式無線喇叭放到沙發後方，平日再收回主機兩端。這組 7.1.4 聲道聲霸還有 10 吋重低音，適合客餐廳共用的空間。",
    "descriptionSources": [
      "https://www.smilesound.com.tw/index.php/product/detail/JBL%20BAR%201000MK2",
      "https://www.myfone.com.tw/mfo/buy/prod/P0000203721527"
    ],
    "pros": [
      "實體後環繞彈性高",
      "低頻與環繞感完整"
    ],
    "cons": [
      "價格與空間需求較高",
      "後喇叭充電/擺放要規劃"
    ],
    "bestFor": "想依預算補強電視音效，並比較入門、Atmos 與實體環繞的人。",
    "recommendation": "補充推薦：7.1.4 聲道家庭劇院聲霸 的優勢在實體後環繞彈性高，但仍建議把價格與空間需求較高納入取捨。",
    "score": 83,
    "voltage": "110V 台灣通路",
    "warranty": "英大公司貨保固 1 年，外力損壞及其他除外情形依原廠條款。",
    "tags": [
      "7.1.4",
      "可拆環繞",
      "重低音"
    ],
    "releaseDate": "2025-06",
    "historicalLow": {
      "status": "found",
      "amount": 39900,
      "currency": "TWD",
      "converted": 39900,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAAHG-A900J5HT3",
      "sourceTitle": "JBL BAR 1000 MK2 同型新品通路價",
      "evidenceSnippet": "2026-11-13 PChome 新商品編號 DMAAHG-A900J5HT3 原頁明示「BAR 1000 MK2 聲霸 7.1.4聲道家庭劇院」，網路價 39900元，可加入購物車，API 庫存 2。金額未扣會員券、點數或信用卡回饋。 此價低於已查得的同型號史低。",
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
          "query": "site:reddit.com \"JBL BAR 1000 MK2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22JBL%20BAR%201000%20MK2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"JBL BAR 1000 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22JBL%20BAR%201000%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"JBL BAR 1000 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22JBL%20BAR%201000%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"JBL BAR 1000 MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22JBL%20BAR%201000%20MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"JBL BAR 1000 MK2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22JBL%20BAR%201000%20MK2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-extra-20-dmaf02a900h2g5r",
    "category": "soundbar",
    "rank": 21,
    "budget": "premium",
    "channel": "tw",
    "brand": "Philips",
    "model": "TAFB1/96",
    "name": "Fidelio 7.1.2 Dolby Atmos 旗艦聲霸",
    "price": {
      "currency": "TWD",
      "amount": 38900,
      "converted": 38900,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 TAFB1/96 單件 NT$38,900。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAF02A900H2G5R/000001_1704612188.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12096276",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "7.1.2 聲道",
      "Dolby Atmos",
      "IMAX Enhanced",
      "內建重低音喇叭",
      "尺寸：主機 寬 120 x 深 12.5 x 高 7.3 cm",
      "重量：主機 7.2 kg"
    ],
    "description": "想在小客廳看 IMAX Enhanced 電影，Fidelio FB1 將重低音內建在 7.1.2 聲道聲霸裡，還能依房間環境調校音效。",
    "descriptionSources": ["https://www.philips.com.tw/c-p/TAFB1_96/fidelio-soundbar-7.1.2-with-integrated-subwoofer", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12096276"],
    "pros": [
      "規格完整、價格低於部分旗艦",
      "重低音與聲道數一次到位"
    ],
    "cons": [
      "Philips 高階聲霸討論度較少",
      "尺寸與擺位需確認"
    ],
    "bestFor": "想依預算補強電視音效，並比較入門、Atmos 與實體環繞的人。",
    "recommendation": "補充推薦：Fidelio 7.1.2 Dolby Atmos 旗艦聲霸 的優勢在規格完整、價格低於部分旗艦，但仍建議把Philips 高階聲霸討論度較少納入取捨。",
    "score": 82,
    "voltage": "110V 台灣通路",
    "warranty": "Yahoo 自營賣場標示 1 年保固，範圍依原廠及通路條款，請保留購買證明。",
    "tags": [
      "Fidelio",
      "Atmos",
      "旗艦"
    ],
    "releaseDate": "2022",
    "historicalLow": {
      "status": "found",
      "amount": 34930,
      "currency": "TWD",
      "converted": 34930,
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAF02-A900H2G5R",
      "sourceTitle": "PChome 24h 購物：飛利浦 PHILIPS TAFB1/96 Fidelio Soundbar 7.1.2聲道Dolby Atmos IMAX 無線家庭劇院旗艦級聲霸音響",
      "evidenceSnippet": "PChome 24h 購物於 2026-08-29 顯示同型號可信新品公開價 NT$34,930，低於既有史低 NT$35,010。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-08-29",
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
          "query": "site:reddit.com \"Philips TAFB1/96\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20TAFB1%2F96%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips TAFB1/96\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20TAFB1%2F96%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips TAFB1/96\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20TAFB1%2F96%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips TAFB1/96\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20TAFB1%2F96%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips TAFB1/96\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20TAFB1%2F96%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-marshall-heston-120",
    "category": "soundbar",
    "rank": 22,
    "budget": "premium",
    "channel": "global",
    "brand": "Marshall",
    "model": "Heston 120",
    "name": "5.1.2 聲道 Dolby Atmos Soundbar",
    "price": {
      "currency": "USD",
      "amount": 1299.99,
      "converted": 43119,
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "basis": "retailer_current",
      "note": "Marshall 美國 Heston 120，官網兩次顯示 USD 1299.99，可加入購物袋。未含國際運費、進口稅，電壓、插頭、台灣保固及配送地區需另確認。"
    },
    "image": "https://images.ctfassets.net/javen7msabdh/2C2sn9CKoKFdIyd94Gm9z5/f3019d4e721511167ebe5c229bf490dd/heston-120_plp.jpg",
    "buyUrl": "https://www.marshall.com/us/en/product/heston-120",
    "buyLabel": "Marshall US",
    "specs": [
      "5.1.2 聲道",
      "Dolby Atmos / DTS:X",
      "HDMI eARC / HDMI IN 4K 120Hz passthrough",
      "Wi-Fi 6 / Bluetooth 5.3 / AirPlay 2 / Google Cast",
      "可搭配主動式重低音或 Heston Sub 200",
      "尺寸：主機 寬 110 x 深 14.5 x 高 7.6 cm",
      "重量：主機 7.04 kg"
    ],
    "description": "客廳音響同時拿來打電動和聽歌，Heston 120 支援 4K 120Hz 影像直通，也能用 AirPlay 2 或 Google Cast 播放手機音樂。",
    "descriptionSources": [
      "https://www.marshall.com/gb/en/product/heston-120",
      "https://www.marshall.com/us/en/product/heston-120"
    ],
    "pros": [
      "5.1.2 聲道與雙後置低音單體規格完整",
      "外觀辨識度高，音樂串流支援完整"
    ],
    "cons": [
      "海外參考價未含國際運費與進口稅",
      "台灣保固、庫存與售後需購買前另行確認"
    ],
    "bestFor": "重視外觀、音樂播放與單件式 Atmos 聲霸，且願意自行評估海外採購風險的人。",
    "recommendation": "海外參考：Heston 120 適合拿來和 Sonos Arc Ultra、Bose、Samsung 旗艦聲霸比較；規格漂亮但需把運費、稅金與台灣保固風險算進總成本。",
    "score": 84,
    "voltage": "海外版本，購買前確認 110V/插頭與變壓器需求",
    "warranty": "Marshall US / 海外通路，可能無台灣保固",
    "tags": [
      "Marshall",
      "Atmos",
      "DTS:X",
      "海外參考"
    ],
    "releaseDate": "2025-06-03",
    "historicalLow": {
      "status": "found",
      "amount": 999.99,
      "currency": "USD",
      "converted": 33169,
      "sourceUrl": "https://www.marshall.com/us/en/product/heston-120",
      "sourceTitle": "Marshall 美國官網｜Heston 120 黑色聲霸（1006887）",
      "evidenceSnippet": "2026-12-13、12-15、12-21 與 12-27（台灣時間），Marshall 美國官網 Heston 120 黑色單機（1006887）由 USD 1,299.99 特價至 USD 999.99，可加入購物袋，預估 2 個工作天送達美國境內。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "僅計美國官網黑色單機公開價，未扣個人券、信用卡回饋或點數。未含國際運費、進口稅，電壓、插頭與台灣保固須另確認；依 2027-01-01 USD/TWD 匯率換算。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Marshall Heston 120\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Marshall%20Heston%20120%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Marshall Heston 120\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Marshall%20Heston%20120%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Marshall Heston 120\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Marshall%20Heston%20120%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Marshall Heston 120\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Marshall%20Heston%20120%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Marshall Heston 120\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Marshall%20Heston%20120%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-marshall-heston-60",
    "category": "soundbar",
    "rank": 23,
    "budget": "mid",
    "channel": "global",
    "brand": "Marshall",
    "model": "Heston 60",
    "name": "5.1 聲道 Dolby Atmos 緊湊型 Soundbar",
    "price": {
      "currency": "USD",
      "amount": 699.99,
      "converted": 23218,
      "confidence": "2026-12-28 核對原商品主區公開價與供貨條件；ExchangeRate-API 2027-01-01 匯率換算",
      "basis": "retailer_current",
      "note": "Marshall 美國 Heston 60，官網兩次顯示 USD 699.99，可加入購物袋。未含國際運費、進口稅，電壓、插頭、台灣保固及配送地區需另確認。"
    },
    "image": "https://images.ctfassets.net/javen7msabdh/3yitHqjPBTgQk5qRE72PSn/2788206646aa153f71f2c0ebefaff580/Heston-60-black_plp_800x800-v3.jpeg",
    "buyUrl": "https://www.marshall.com/us/en/product/heston-60?pid=1008949",
    "buyLabel": "Marshall 美國官方",
    "specs": [
      "5.1 聲道",
      "Dolby Atmos / DTS:X",
      "HDMI eARC / AUX 3.5mm / RCA Mono Sub Out / USB-C",
      "Wi-Fi 6 / Bluetooth 5.3 / AirPlay 2 / Google Cast",
      "可加購 Heston Sub 200 補強低頻",
      "尺寸：主機 寬 73 x 深 12.4 x 高 6.8 cm",
      "重量：主機 2.76 kg"
    ],
    "description": "想把舊播放器和新電視接到同一支聲霸，這款小型 5.1 聲道機種有 3.5mm 類比輸入和 HDMI eARC，還能另接主動式重低音。",
    "descriptionSources": [
      "https://www.marshall.com/us/en/product/heston-60?pid=1008949"
    ],
    "pros": [
      "尺寸較短，桌面與壁掛彈性高",
      "支援 DTS:X 與主流 Wi-Fi 串流"
    ],
    "cons": [
      "海外通路庫存與到貨時程可能變動",
      "若要更強低頻需另購 Heston Sub 200"
    ],
    "bestFor": "想在小客廳、臥室或書房比較有設計感的 Atmos 聲霸，且能接受海外運費、稅金與保固風險的人。",
    "recommendation": "海外參考：Heston 60 是 Marshall 較好入手的緊湊型聲霸，聲道與串流規格完整；運費稅金與台灣保固仍需先確認。",
    "score": 83,
    "voltage": "海外版本，購買前確認 110V/插頭與變壓器需求",
    "warranty": "Marshall US 官方／海外購買，可能無台灣保固，購買前需確認",
    "tags": [
      "Marshall",
      "Atmos",
      "DTS:X",
      "小空間",
      "海外參考"
    ],
    "releaseDate": "2025-09-23",
    "historicalLow": {
      "status": "found",
      "amount": 499.99,
      "currency": "USD",
      "converted": 16584,
      "sourceUrl": "https://www.marshall.com/us/en/product/heston-60?pid=1008949",
      "sourceTitle": "Marshall 美國官網｜Heston 60 黑色聲霸（1008949）",
      "evidenceSnippet": "2026-12-13、12-15、12-21 與 12-27（台灣時間），Marshall 美國官網 Heston 60 黑色單機（1008949）由 USD 699.99 特價至 USD 499.99，可加入購物袋，預估 2 個工作天送達美國境內。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "僅計美國官網黑色單機公開價，未扣個人券、信用卡回饋或點數。未含國際運費、進口稅，電壓、插頭與台灣保固須另確認；依 2027-01-01 USD/TWD 匯率換算。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Marshall Heston 60\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Marshall%20Heston%2060%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Marshall Heston 60\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Marshall%20Heston%2060%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Marshall Heston 60\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Marshall%20Heston%2060%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Marshall Heston 60\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Marshall%20Heston%2060%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Marshall Heston 60\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Marshall%20Heston%2060%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-costco-denon-dht-s517",
    "category": "soundbar",
    "rank": 24,
    "budget": "mid",
    "channel": "tw",
    "brand": "Denon",
    "model": "DHT-S517",
    "name": "3.1.2 聲道 Dolby Atmos Soundbar 重低音組合",
    "price": {
      "currency": "TWD",
      "amount": 14999,
      "converted": 14999,
      "confidence": "2026-12-03 核對原商品主區公開價與供貨條件",
      "note": "2026-12-03 Costco好市多同DHT-S517公開單品價NT$14,999（含運），已核對同SKU主商品編號、數量1與可見啟用的type=submit加入購物車；需好市多會員，未扣個人券、黑鑽、聯名卡或滿額輸碼回饋。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h40/hc8/204392561901598.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Soundbars-Home-Theater/Denon-312-CH-Soundbar-with-Dolby-Atmos-and-Wireless-Subwoofer-DHT-S517/p/144030",
    "buyLabel": "Costco 好市多",
    "specs": [
      "3.1.2 聲道",
      "Dolby Atmos",
      "無線重低音",
      "Costco 評價 4.6 / 52 則",
      "尺寸：主機 寬 105 x 深 9.5 x 高 6 cm；重低音 寬 17.2 x 深 29 x 高 37 cm",
      "重量：主機 2.5 kg；重低音 4.3 kg"
    ],
    "description": "晚上看電影想聽清楚台詞，這款 3.1.2 聲道聲霸可單獨加強人聲，不必把爆破聲一起放大。隨附無線重低音，方便調整擺位。",
    "descriptionSources": ["https://www.denon.com/en/product/sound-bars/dht-s517/DHTS517.html"],
    "pros": [
      "Atmos 與重低音配置完整",
      "Costco 評價 4.6 且評論數足夠"
    ],
    "cons": [
      "不是完整後環繞系統",
      "低頻與擺位仍需依客廳調整"
    ],
    "bestFor": "想用 Costco 通路升級電視音效、但不想擺後喇叭的人。",
    "recommendation": "好市多補充推薦：DHT-S517 比入門聲霸更有沉浸感，價格也比旗艦套組低很多。",
    "score": 86,
    "voltage": "110V 台灣通路",
    "warranty": "依 Costco 好市多商品頁、品牌保固與退貨政策",
    "tags": [
      "Costco",
      "Atmos",
      "重低音"
    ],
    "releaseDate": "2022-01",
    "historicalLow": {
      "status": "found",
      "amount": 11599,
      "currency": "TWD",
      "converted": 11599,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1212344126&cgp=14999",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Costco好市多】Denon 3.1.2 聲道 Dolby Atmos Soundbar 重低音組合 DHT-S517 Denon 3.1.2 CH Soundbar with Dolby Atmos and Wireless Subwoofer DHT-S517",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Costco好市多 / 【Costco好市多】Denon 3.1.2 聲道 Dolby Atmos Soundbar 重低音組合 DHT-S517 Denon 3.1.2 CH Soundbar with Dolby Atmos and Wireless Subwoofer DHT-S517」最低價為 NT$11,599，最低點日期 2026-06-15。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-29",
      "summary": "多位 DHT-S517 使用者回報 HDMI ARC/eARC 或 Bluetooth 播放時會隨機短暫斷音，部分需切換輸入或重新啟動才恢復。",
      "issues": [
        {
          "title": "HDMI ARC/eARC 隨機斷音或無聲",
          "detail": "回報包含數秒斷音、整段無聲，以及需切換輸入或重新啟動才能恢復；建議在退換貨期內以實際電視、遊戲主機與串流來源長時間測試，並保留替換線材與輸入的排查紀錄。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Audio Output cuts out randomly",
              "url": "https://www.reddit.com/r/Soundbars/comments/1jsws5x/audio_output_cuts_out_randomly/"
            },
            {
              "platform": "Sky Community",
              "title": "Denon soundbar issues with SkyQ",
              "url": "https://helpforum.sky.com/t5/Sky-Q/Denon-soundbar-issues-with-SkyQ/td-p/4909403"
            },
            {
              "platform": "Best Buy",
              "title": "Customer Reviews: Denon DHT-S517",
              "url": "https://www.bestbuy.com/site/reviews/denon-dht-s517-3-1-2-ch-soundbar-with-wireless-subwoofer-and-dolby-atmos-bluetooth-black/6495578?feature=Price"
            },
            {
              "platform": "価格.com",
              "title": "『音が途切れる』 DENON DHT-S517 のクチコミ掲示板",
              "url": "https://bbs.kakaku.com/bbs/K0001417614/SortID%3D24628631/"
            }
          ]
        }
      ]
    }
  },
  {
    "id": "soundbar-costco-philips-tab6309",
    "category": "soundbar",
    "rank": 25,
    "budget": "value",
    "channel": "tw",
    "brand": "Philips",
    "model": "TAB6309",
    "name": "2.1 聲道無線重低音 Dolby Atmos 聲霸",
    "price": {
      "currency": "TWD",
      "amount": 6990,
      "converted": 6990,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-29 Yahoo 購物中心 TAB6309 單件 NT$6,990。未另扣個人券、點數或信用卡回饋。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h84/h32/278946106834974.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12156296",
    "buyLabel": "Yahoo 購物中心",
    "specs": [
      "2.1 聲道",
      "無線重低音",
      "Dolby Atmos",
      "主機 30W / 重低音 40W",
      "尺寸：主機 寬 81.1 x 深 4.2 x 高 3.7 cm；重低音 寬 15.5 x 深 16.1 x 高 39.1 cm",
      "重量：主機 0.61 kg；重低音 3.69 kg"
    ],
    "description": "追劇時常要倒帶聽對白，可以開啟這款 2.1 聲道聲霸的對話增強。它有四種 EQ 模式，搭配小型無線重低音，適合空間有限的客廳。",
    "descriptionSources": ["https://www.philips.com.tw/c-p/TAB6309_96"],
    "pros": [
      "主機低矮，較易避開電視畫面",
      "獨立無線重低音可分開擺放"
    ],
    "cons": [
      "聲道與低頻能力仍需依空間比較",
      "不一定能取代完整家庭劇院"
    ],
    "bestFor": "希望增加電影低頻表現、又不想布置多支環繞喇叭的家庭",
    "recommendation": "先量電視櫃可用寬度，主機寬 81.1 公分。另需為無線重低音預留電源與擺放空間。",
    "score": 87,
    "voltage": "100-240V AC 50/60Hz",
    "warranty": "Yahoo 購物中心標示公司貨一年保固，請保留購買憑證並核對原廠條款。",
    "tags": [
      "Soundbar",
      "Atmos",
      "重低音"
    ],
    "releaseDate": "2024-06",
    "historicalLow": {
      "status": "found",
      "amount": 6641,
      "currency": "TWD",
      "converted": 6641,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1283975570&cgp=7591",
      "sourceTitle": "LBJ 比價撿便宜｜Yahoo 購物中心 Philips TAB6309",
      "evidenceSnippet": "Yahoo 購物中心商品 12156296（Philips TAB6309）對應 LBJ 追蹤編號 1283975570，2026-12-27 的公開價為期間最低 NT$6,641。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-28",
      "note": "限 2.1 聲道含無線重低音的公司貨。Yahoo 單件 95 折，排除特價 B 品與信用卡限定折扣。未扣個人折價券、點數或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips TAB6309\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Philips%20TAB6309%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips TAB6309\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Philips%20TAB6309%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Philips TAB6309\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Philips%20TAB6309%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Philips TAB6309\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Philips%20TAB6309%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Philips TAB6309\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Philips%20TAB6309%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=12156296",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-28"
    }
  },
  {
    "id": "soundbar-costco-soodatek-ss0220",
    "category": "soundbar",
    "rank": 26,
    "budget": "value",
    "channel": "tw",
    "brand": "Soodatek",
    "model": "SS0220-CS2000PBK",
    "name": "2.0 聲道二合一分離式聲霸",
    "price": {
      "currency": "TWD",
      "amount": 633,
      "converted": 633,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "note": "2026-12-29 Yahoo 購物中心 SS0220-CS2000PBK 單件 NT$633。未另扣個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h21/hac/367883491278878.jpg",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/Soodatek-2-0%E8%81%B2%E9%81%93%E4%BA%8C%E5%90%88%E4%B8%80Soundbar-SS0220-CS2000PBK-11633433.html",
    "buyLabel": "Yahoo購物中心",
    "specs": [
      "2.0 聲道",
      "二合一分離式設計",
      "獨立音量調整旋鈕",
      "尺寸：查不到",
      "重量：查不到"
    ],
    "description": "書桌常換擺法，這台雙聲道聲霸可以合成一條放在螢幕下，也能拆開分放左右兩側。伸手轉動旋鈕就能調整音量。",
    "descriptionSources": ["https://www.costco.com.tw/medias/sys_master/images/h5f/h64/367571373359134.pdf", "https://tw.buy.yahoo.com/gdsale/Soodatek-2-0%E8%81%B2%E9%81%93%E4%BA%8C%E5%90%88%E4%B8%80Soundbar-SS0220-CS2000PBK-11633433.html"],
    "pros": [
      "可依桌面空間分開擺放或合併成聲霸",
      "實體旋鈕方便調整音量"
    ],
    "cons": [
      "聲道與低頻能力仍需依空間比較",
      "不一定能取代完整家庭劇院"
    ],
    "bestFor": "想讓小桌面上的左右喇叭合併擺放的人",
    "recommendation": "桌面可將兩支喇叭合併使用。Yahoo 僅一則評價提到音量偏小，若座位離電視較遠，建議先試聽對白。",
    "score": 81,
    "voltage": "通路頁未標示；購買前確認電源規格",
    "warranty": "保固期限與送修方式請向 Yahoo 購物中心自營賣場確認。",
    "tags": [
      "平價",
      "2.0聲道",
      "小空間",
      "二合一"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 589,
      "currency": "TWD",
      "converted": 589,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1250661497&cgp=602",
      "sourceTitle": "LBJ 比價撿便宜 歷史價格：【Soodatek】2.0聲道二合一Soundbar/SS0220-CS2000PBK",
      "evidenceSnippet": "LBJ 比價撿便宜 歷史價格顯示「Yahoo購物中心 / 【Soodatek】2.0聲道二合一Soundbar/SS0220-CS2000PBK」最低價為 NT$589，最低點日期 2026-06-09。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-07-09",
      "note": "採用 LBJ 比價撿便宜 可公開查核的價格歷史；同型號/規格並排除會員券、點數、信用卡回饋、二手、福利品、展示、箱損、拆封與整新品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-12-26",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"SS0220-CS2000PBK\" 故障 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22SS0220-CS2000PBK%22%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"SS0220-CS2000PBK\" 故障 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22SS0220-CS2000PBK%22%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"SS0220-CS2000PBK\" 故障 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22SS0220-CS2000PBK%22%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"SS0220-CS2000PBK\" 故障 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22SS0220-CS2000PBK%22%20%E6%95%85%E9%9A%9C%20%E5%95%8F%E9%A1%8C",
          "targetHost": "reddit.com"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/Soodatek-2-0%E8%81%B2%E9%81%93%E4%BA%8C%E5%90%88%E4%B8%80Soundbar-SS0220-CS2000PBK-11633433.html",
      "value": 4.3,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "soundbar-jbl-bar-1300-mk2",
    "category": "soundbar",
    "rank": 27,
    "budget": "premium",
    "channel": "tw",
    "brand": "JBL",
    "model": "BAR 1300MK2",
    "name": "11.1.4 聲道旗艦家庭劇院聲霸",
    "price": {
      "currency": "TWD",
      "amount": 56900,
      "converted": 56900,
      "confidence": "2026-11-04 Chrome逐筆核對同型號／所選版本的主商品公開價；折價券、信用卡、點數與未反映於主價的結帳優惠另計。",
      "note": "2026-11-05 人工核對PChome原SKU/API型號、套組與公開價格；不含個人券、點數或信用卡回饋。",
      "basis": "retailer_current"
    },
    "image": "https://cs-a.ecimg.tw/items/DMAAHGA900JK94E/000001_1765975501.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAAHG-A900JK94E",
    "buyLabel": "PChome",
    "specs": [
      "11.1.4 聲道、六顆天空聲道單體",
      "可拆式無線後環繞，續航最長 10 小時",
      "雙 8 吋無線重低音，系統最大輸出 2470W",
      "Dolby Atmos / DTS:X / MultiBeam 3.0",
      "HDMI eARC、4K Dolby Vision passthrough、AirPlay 與 Google Cast",
      "尺寸：主機 寬 103 x 深 13.6 x 高 5.8 cm；後環繞喇叭 寬 20.2 x 深 13.6 x 高 5.8 cm；重低音 寬 31.5 x 深 27.5 x 高 27.7 cm",
      "重量：主機 5.93 kg；後環繞喇叭每只 1.3 kg；重低音 12 kg"
    ],
    "description": "想在開放式客廳臨時架設家庭劇院，這組 11.1.4 聲道聲霸的無線後環繞可拆下使用，標示續航最長 10 小時，另有雙 8 吋低音單體。",
    "descriptionSources": [
      "https://support.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwfd85926a/pdfs/JBL_BAR_1300MK2_Specsheet_EN.pdf",
      "https://24h.pchome.com.tw/prod/DMAAHG-A900JK94E"
    ],
    "pros": [
      "可拆式後環繞兼顧實體包圍感與彈性擺位",
      "六顆天空聲道與雙 8 吋重低音，電影沉浸規格完整",
      "支援多種串流協定與 4K Dolby Vision 訊號直通"
    ],
    "cons": [
      "售價、機身與重低音空間需求都高",
      "後環繞需要充電並規劃擺位",
      "Reddit 單一網站有低音偏弱、後環繞白噪音或連線異常個案，尚未達跨站集中災情門檻"
    ],
    "bestFor": "想要 11.1.4 聲道、實體後環繞與強低頻，且客廳有足夠擺位空間的人。",
    "recommendation": "JBL 旗艦比較候選：規格與沉浸感完整，但價格高，建議在退換貨期內用實際電視與播放來源長時間測試低頻、後環繞與連線穩定性。",
    "score": 88,
    "voltage": "100-240V AC 50/60Hz",
    "warranty": "台灣代理商公司貨 1 年保固；依購買通路與 JBL 台灣條款",
    "tags": [
      "11.1.4",
      "可拆環繞",
      "雙8吋重低音",
      "旗艦"
    ],
    "releaseDate": "2025-10",
    "historicalLow": {
      "status": "found",
      "amount": 176091,
      "currency": "JPY",
      "converted": 35891,
      "sourceUrl": "https://kakaku.com/item/K0001712395/pricehistory/",
      "sourceTitle": "価格.com：JBL BAR 1300MK2 [ブラック] 価格推移",
      "evidenceSnippet": "価格.com 日別價格歷史顯示 exact-model「JBL BAR 1300MK2 [ブラック]」於 2026-06-17 的新品最低價為 ¥176,091；2025-10 初始價格為 ¥205,306。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-08-25",
      "note": "採日本市場 exact-model 公開價格歷史並依 2027-01-01 JPY/TWD 匯率換算；未含國際運費、進口稅、插頭／電壓確認與台灣保固風險。官方規格雖為 100-240V，海外購入仍非台灣公司貨。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"JBL BAR 1300MK2\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22JBL%20BAR%201300MK2%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"JBL BAR 1300MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22JBL%20BAR%201300MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"JBL BAR 1300MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22JBL%20BAR%201300MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"JBL BAR 1300MK2\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22JBL%20BAR%201300MK2%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"JBL BAR 1300MK2\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22JBL%20BAR%201300MK2%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-panasonic-sc-htb334gtk",
    "category": "soundbar",
    "rank": 28,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "Panasonic",
    "model": "SC-HTB334GTK",
    "name": "3.1.2 聲道 Dolby Atmos 無線重低音 Soundbar",
    "price": {
      "currency": "TWD",
      "amount": 16900,
      "converted": 16900,
      "confidence": "雅光電器 2026-08-14 exact-model 新品頁公開售價並標示尚有庫存",
      "basis": "retailer_current"
    },
    "image": "https://cdn1-next.cybassets.com/media/W1siZiIsIjI3Njc0L3Byb2R1Y3RzLzYxNzQwOTc0LzE3NjI0MTAxMDVfNGMwMjA0ZGE2MzI5MzI3ZTA2ZmYucG5nIl0sWyJwIiwidGh1bWIiLCI0ODB4NDgwIl1d.png?sha=57bf19743a9c3d5b",
    "buyUrl": "https://www.yk01.com.tw/products/schtb334gtk",
    "buyLabel": "雅光電器",
    "installation": {
      "status": "not_stated",
      "note": "雅光 exact-model 現售頁未把壁掛施工或線材配置列為售價內服務；桌上擺放可自行接線，壁掛支架、牆體承重與施工費需另詢。"
    },
    "specs": [
      "3.1.2 聲道、總輸出 440W、無線重低音",
      "Dolby Atmos、DTS:X、Bluetooth 5.3、HDMI eARC/ARC",
      "尺寸：主機 寬 92 x 深 9 x 高 6 cm；重低音 寬 21.4 x 深 30.4 x 高 29.4 cm",
      "重量：主機 2.9 kg；重低音 5.33 kg",
      "主機／重低音皆 AC 110V / 60Hz；耗電約 18W／19W"
    ],
    "description": "想讓電視、電影和手機音樂共用一套喇叭，這組 3.1.2 聲道家庭劇院能用 HDMI eARC 接電視，也可連藍牙，並附無線重低音。",
    "descriptionSources": ["https://pstw.panasonic.com.tw/catalog/files/1_consumer/soundbar/202505_Panasonic_%E5%AE%B6%E5%BA%AD%E6%88%B2%E9%99%A2%E9%9F%BF%E7%B3%BB%E7%B5%B1.pdf", "https://www.yk01.com.tw/products/schtb334gtk"],
    "pros": [
      "主機 6cm 高，較不易遮擋電視",
      "Atmos、DTS:X、eARC 與無線重低音規格完整",
      "官方目錄明列各元件尺寸與淨重"
    ],
    "cons": [
      "沒有實體後環繞，包圍感仰賴反射與房間條件",
      "壁掛施工與額外線材未列入通路現價",
      "公開長期使用評價仍有限"
    ],
    "bestFor": "想在不配置後環繞喇叭下取得 Atmos、清楚對白與較完整低頻的中小型客廳。",
    "recommendation": "Panasonic 日系 Soundbar 補強：規格和尺寸證據完整；天花高度、反射面與壁掛條件仍會影響上射聲道效果。",
    "score": 88,
    "voltage": "AC 110V / 60Hz（主機與重低音）",
    "warranty": "台灣公司貨 1 年保固；依 Panasonic 保證書",
    "tags": [
      "3.1.2聲道",
      "Dolby Atmos",
      "DTS:X",
      "無線重低音",
      "eARC"
    ],
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 15900,
      "currency": "TWD",
      "converted": 15900,
      "sourceUrl": "https://www.mobile01.com/topicdetail.php?f=348&t=7125293",
      "sourceTitle": "Mobile01：Panasonic SC-HTB334GTK 3.1.2 聲道 soundbar 評測",
      "evidenceSnippet": "2025-05-27 的 exact-model 評測明載「新台幣15,900元售價」。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-08-14",
      "note": "採可信媒體同型號、具日期的公開售價紀錄作價格歷史；不是會員個人券、信用卡回饋、點數、二手或展示品。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Panasonic SC-HTB334GTK\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Panasonic%20SC-HTB334GTK%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Panasonic SC-HTB334GTK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Panasonic%20SC-HTB334GTK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Panasonic SC-HTB334GTK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Panasonic%20SC-HTB334GTK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Panasonic SC-HTB334GTK\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Panasonic%20SC-HTB334GTK%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Panasonic SC-HTB334GTK\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Panasonic%20SC-HTB334GTK%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-sennheiser-ambeo-mini",
    "category": "soundbar",
    "rank": 29,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Sennheiser",
    "model": "AMBEO Soundbar Mini",
    "name": "AMBEO Soundbar Mini 7.1.4 虛擬聲道 Dolby Atmos 聲霸",
    "price": {
      "currency": "TWD",
      "amount": 32990,
      "converted": 32990,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-29 Yahoo 購物中心 AMBEO Soundbar Mini 單件 NT$32,990。未另扣個人券、點數或信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "此單機價未列到府安裝，壁掛配件與施工費用需另行確認。"
    },
    "image": "https://tw.sennheiser-hearing.com/cdn/shop/files/SBMiniwithicon_1810a5e8-dd2e-4343-af92-ed6036565d5e.png?v=1757563435",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10760816",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "虛擬 7.1.4 聲道；Dolby Atmos、DTS:X、MPEG-H、360 Reality Audio",
      "6 組 Class-D 擴大模組，總輸出 250W RMS",
      "4 組全音域單體與 2 組 4 吋低音單體",
      "HDMI eARC；Wi-Fi、Bluetooth、AirPlay 2、Chromecast built-in、Spotify Connect、TIDAL Connect",
      "尺寸：不含腳墊 寬 70 x 深 10.1 x 高 6.7 cm；含腳墊 寬 70 x 深 10.1 x 高 6.9 cm",
      "重量：主機 3.3 kg",
      "可加購最多 4 顆 AMBEO Sub，原價未含重低音或後環繞"
    ],
    "description": "臥室想聽環繞音效又擺不下多支喇叭，AMBEO Mini 以單機模擬 7.1.4 聲道，內建兩個 4 吋低音單體，還能用 AirPlay 2 聽歌。",
    "descriptionSources": ["https://tw.sennheiser-hearing.com/zh-tw/products/ambeo-soundbar-mini", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10760816"],
    "pros": [
      "短機身仍支援 Dolby Atmos、DTS:X 與自動空間校正",
      "AirPlay 2、Chromecast built-in 與主流串流協定完整",
      "台灣自營賣場明列原廠兩年保固"
    ],
    "cons": [
      "原價不含獨立重低音與實體後環繞，低頻量感及包圍感仍受單機限制",
      "少數 exact-model 原始討論提到 HDMI eARC 喚醒或輸出異常，但同症狀未達 6 人且未跨 2 站門檻；建議在退換期測試電視連動",
      "未標示含壁掛安裝"
    ],
    "bestFor": "電視櫃寬度有限、重視人聲與空間校正，並希望以單機先建立 Atmos 系統的小至中型客廳。",
    "recommendation": "小空間音質推薦：不是靠超長機身或多件套取勝，而是以 AMBEO 處理、完整串流與可後加重低音提供不同擴充路線。",
    "releaseDate": "2023-09-01",
    "historicalLow": {
      "status": "found",
      "amount": 18710,
      "currency": "TWD",
      "converted": 18710,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1205111408&cgp=28042",
      "sourceTitle": "LBJ 比價撿便宜｜Yahoo 購物中心 Sennheiser AMBEO Soundbar Mini",
      "evidenceSnippet": "Yahoo 購物中心 10760816 的 Sennheiser AMBEO Soundbar Mini，LBJ 記錄 2025-12-13 最低 NT$18,710。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限 Mini 7.1.4 單機，未計點數、個人券或刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-29",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Sennheiser AMBEO Soundbar Mini\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sennheiser%20AMBEO%20Soundbar%20Mini%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sennheiser AMBEO Soundbar Mini\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sennheiser%20AMBEO%20Soundbar%20Mini%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"Sennheiser AMBEO Soundbar Mini\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Aptt.cc%20%22Sennheiser%20AMBEO%20Soundbar%20Mini%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"Sennheiser AMBEO Soundbar Mini\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Adcard.tw%20%22Sennheiser%20AMBEO%20Soundbar%20Mini%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "dcard.tw"
        },
        {
          "platform": "YouTube",
          "query": "\"Sennheiser AMBEO Soundbar Mini\" problem issue defect failure broken 災情 故障 異常",
          "queryUrl": "https://www.youtube.com/results?search_query=%22Sennheiser%20AMBEO%20Soundbar%20Mini%22%20problem%20issue%20defect%20failure%20broken%20%E7%81%BD%E6%83%85%20%E6%95%85%E9%9A%9C%20%E7%95%B0%E5%B8%B8",
          "targetHost": "youtube.com"
        }
      ]
    },
    "score": 90,
    "voltage": "AC 100–240V／50–60Hz",
    "warranty": "Yahoo 自營頁標示原廠保固 2 年，依台灣保固條款與購買憑證辦理。",
    "tags": [
      "7.1.4虛擬聲道",
      "Dolby Atmos",
      "DTS:X",
      "HDMI eARC",
      "AirPlay 2",
      "Chromecast"
    ],
    "retailerRating": {
      "sourceUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=10760816",
      "value": 5,
      "count": 1,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "soundbar-klipsch-flexus-core-200",
    "category": "soundbar",
    "rank": 30,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "Klipsch",
    "model": "Flexus Core 200",
    "name": "Flexus Core 200 3.1.2 聲道 Dolby Atmos 聲霸",
    "price": {
      "currency": "TWD",
      "amount": 14399,
      "converted": 14399,
      "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
      "note": "2026-12-15 原頁未顯示本款可購買的商品資訊。保留先前參考價，購買前請向通路確認。",
      "basis": "retailer_current",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "Costco 商品價只含聲霸主機；原廠規格表明列隨附 L 型壁掛支架與安裝五金，但到府與壁掛施工未包含，Flexus 重低音與後環繞需另購。"
    },
    "image": "https://klipsch.imgix.net/product-images/Klipsch-Flexus-CORE-200-Hero_2000x2000.png?crop=focalpoint&domain=klipsch.imgix.net&fit=crop&fm=webp&fp-x=0.5&fp-y=0.5&h=1000&ixlib=php-3.3.1&q=90&w=1000",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Soundbars-Home-Theater/Klipsch-Flexus-312-Channel-Dolby-Atmos-SoundBar-Core-200/p/148021",
    "buyLabel": "Costco 好市多（當日價格／供貨待確認）",
    "specs": [
      "3.1.2 聲道；Dolby Atmos；Klipsch 號角中置高音與 2 組天空聲道單體",
      "185W RMS；頻率響應 43Hz–20kHz；內建 2 組 4 吋低音單體",
      "HDMI eARC、光纖、USB-C、Bluetooth、RCA Sub Out；沒有額外 HDMI 輸入",
      "尺寸：主機 寬 111.8 x 深 12.6 x 高 7.8 cm",
      "重量：主機 8.5 kg",
      "可加購 Flexus SUB 100／200 與 SURR 100／200；原參考價不含重低音或後環繞"
    ],
    "description": "想聽清楚電影人物對話，又想保留雨聲從上方落下的感覺，Core 200 配置號角中置高音和兩組天空聲道，重低音箱可日後加購。",
    "descriptionSources": [
      "https://assets.klipsch.com/product-specsheets/Flexus-Core-200-Spec-Sheet-v08.pdf"
    ],
    "pros": [
      "實體中置與號角高音有利於電影對白清晰度",
      "主機內建雙 4 吋低音，未加購重低音也能先使用",
      "Flexus 同系列重低音與後環繞可分階段擴充"
    ],
    "cons": [
      "沒有額外 HDMI 輸入，訊源需接電視再由 eARC 回傳",
      "先前通路參考價僅含聲霸，重低音與後環繞需另購",
      "有線 RCA 重低音爆音候選在 Reddit 可辨識多位 exact-model 使用者，但未跨第二個原始網站，未達集中災情門檻；建議在退換期測試"
    ],
    "bestFor": "中型客廳、重視電影對白與 Atmos 高度感，並希望先買主機、日後再加重低音或後環繞的使用者。",
    "recommendation": "想先用實體天空聲道，再分階段加裝重低音和後環繞，可比較 Core 200。好市多原連結已轉往音響分類，請先確認單售供貨與報價。",
    "releaseDate": "2024-04-08",
    "historicalLow": {
      "status": "found",
      "amount": 11999,
      "currency": "TWD",
      "converted": 11999,
      "sourceUrl": "https://www.daybuy.tw/costco/158040/",
      "sourceTitle": "今購百科｜好市多 2024 黑色購物節 11 月 27 日實體賣場優惠",
      "evidenceSnippet": "2024-11-27 好市多貨號 148021 的 Klipsch Flexus Core 200 一件式 3.1.2 聲霸由 NT$15,899 折 3,900 元，單台 NT$11,999。當日活動報導亦列同款價格。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2027-01-02",
      "note": "限當時會員實體賣場優惠，不含另購的外接重低音或後環繞。未計個人回饋，無法回溯各店庫存，現時供貨另查。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-31",
      "summary": "多位 Flexus Core 200 使用者回報有線重低音輸出出現間歇爆音或敲擊聲；部分換機後改善，也有換機後復發的回報。",
      "issues": [
        {
          "title": "有線重低音輸出間歇爆音／敲擊聲",
          "detail": "2026-08-31 逐人覆核 Reddit 5 位與 Best Buy 2 位獨立使用者，共 7 人回報 Core 200 有線重低音輸出異常。有人更換線材或不同重低音仍重現；部分保固換機後改善，另有復發案例。這是同型號症狀回報，不能據此推定故障率、所有批次都受影響或已確定內部故障零件。購前確認退換貨及保固，若要外接有線重低音，需用實際訊源長時間測試。",
          "reportCount": 7,
          "sources": [
            {
              "platform": "Reddit",
              "title": "Clicks and pops come from Flexus Core 200 after connecting rear satellites via wireless",
              "url": "https://www.reddit.com/r/Klipsch/comments/1hx317y/clicks_and_pops_come_from_flexus_core_200_after/"
            },
            {
              "platform": "Best Buy",
              "title": "Klipsch Flexus CORE 200 3.1.2 Soundbar customer reviews",
              "url": "https://www.bestbuy.com/product/klipsch-flexus-core-200-3-1-2-soundbar-black/JX44FCZPQ7/sku/6580304/reviews"
            }
          ]
        }
      ]
    },
    "score": 90,
    "voltage": "AC 100–240V／50–60Hz，先前台灣版規格涵蓋 110V／60Hz。",
    "warranty": "好市多原頁曾列一年保固，重新購買前請向實際賣場確認代理商及送修方式。",
    "tags": [
      "3.1.2聲道",
      "Dolby Atmos",
      "HDMI eARC",
      "模組化擴充",
      "內建雙低音"
    ]
  },
  {
    "id": "soundbar-klipsch-flexus-core-100",
    "category": "soundbar",
    "rank": 31,
    "topPick": false,
    "budget": "value",
    "channel": "tw",
    "brand": "Klipsch",
    "model": "Flexus Core 100",
    "name": "Flexus Core 100 2.1 聲道虛擬 Dolby Atmos 聲霸",
    "price": {
      "currency": "TWD",
      "amount": 9499,
      "converted": 9499,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-29 Yahoo 購物中心 Flexus Core 100 單件 NT$9,499。未另扣個人券、點數或信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "此單機價只含聲霸主機；原廠規格表明列隨附 L 型壁掛支架與安裝五金，但到府與壁掛施工未包含，Flexus 重低音與後環繞需另購。"
    },
    "image": "https://klipsch.imgix.net/product-images/Klipsch-Flexus-CORE-100-Hero_2000x2000.png?crop=focalpoint&domain=klipsch.imgix.net&fit=crop&fm=webp&fp-x=0.5&fp-y=0.5&h=1000&ixlib=php-3.3.1&q=90&w=1000",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11015729",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "2.1 聲道；Virtualized Dolby Atmos",
      "100W RMS；頻率響應 45Hz–20kHz；內建 2 組 4 吋低音單體",
      "HDMI eARC、光纖、USB-C、Bluetooth、RCA Sub Out",
      "尺寸：主機 寬 71.1 x 深 12.7 x 高 7.6 cm",
      "重量：主機 4.54 kg",
      "可加購 Flexus SUB 100／200 與 SURR 100／200；目前價格不含重低音或後環繞"
    ],
    "description": "小套房想先用一支聲霸兼顧低音和環繞感，Core 100 內建兩顆 4 吋低音單體，採虛擬杜比全景聲，之後還可另加後環繞。",
    "descriptionSources": ["https://d2um2qdswy1tb0.cloudfront.net/spec-sheets/Flexus-Core-100-Spec-Sheet-v10b.pdf", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11015729"],
    "pros": [
      "短機身適合空間有限的電視櫃",
      "內建雙 4 吋低音，萬元價位即可先建立完整單機系統",
      "保留 HDMI eARC、藍牙與 Flexus 配件擴充能力"
    ],
    "cons": [
      "虛擬 Atmos 且沒有上射單體，高度感較依賴數位處理與空間反射",
      "沒有獨立中置聲道，對白定位不如 Core 200／300",
      "跨 Reddit 與 Mobile01 僅見少數主觀音色或複雜內容細節評論，未達集中災情門檻"
    ],
    "bestFor": "小型客廳、臥室或電視櫃寬度有限，想以較低預算進入 Klipsch Flexus 系統的使用者。",
    "recommendation": "Klipsch 入門推薦：萬元現價換得短機身、內建雙低音與可擴充架構，但不是實體天空聲道方案。",
    "releaseDate": "2024-04-08",
    "historicalLow": {
      "status": "found",
      "amount": 8929,
      "currency": "TWD",
      "converted": 8929,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1269075165&cgp=9999",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜momo 購物網 Klipsch Flexus Core 100 2.1 聲道聲霸",
      "evidenceSnippet": "momo 購物網 Klipsch Flexus Core 100 2.1 聲道聲霸（品號 12737009）。LBJ 價格歷史顯示，2026-06-26 的最低價為 NT$8,929。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "只採 2.1 聲道虛擬環繞單機價，排除 Core 200 及多件組。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Flexus Core 100\" problem issue",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Flexus%20Core%20100%22%20problem%20issue",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Flexus Core 100\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Flexus%20Core%20100%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 86,
    "voltage": "AC 100–240V／50–60Hz",
    "warranty": "Yahoo 自營頁標示原廠保固 1 年，依台灣保固條款與購買憑證辦理。",
    "tags": [
      "2.1聲道",
      "虛擬Dolby Atmos",
      "HDMI eARC",
      "短機身",
      "模組化擴充"
    ]
  },
  {
    "id": "soundbar-klipsch-flexus-core-300",
    "category": "soundbar",
    "rank": 32,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Klipsch",
    "model": "Flexus Core 300",
    "name": "Flexus Core 300 5.1.2 聲道 Dirac Live Dolby Atmos 聲霸",
    "price": {
      "currency": "TWD",
      "amount": 39950,
      "converted": 39950,
      "confidence": "2026-12-29 核對主商品版本、單件報價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-29 Yahoo 購物中心 Flexus Core 300 單件 NT$39,950。未另扣個人券、點數或信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "此價格只含聲霸主機，未標示到府安裝。壁掛架、施工、重低音和後環繞另計。"
    },
    "image": "https://klipsch.imgix.net/product-images/Klipsch-Flexus-CORE_300-Hero_2000x2000.png?crop=focalpoint&domain=klipsch.imgix.net&fit=crop&fm=webp&fp-x=0.5&fp-y=0.5&h=1000&ixlib=php-3.3.1&q=90&w=1000",
    "buyUrl": "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11629400",
    "buyLabel": "Yahoo 購物中心（自營）",
    "specs": [
      "5.1.2 聲道；Dolby Atmos；Dirac Live 房間校正；共 13 組單體",
      "4 組內建 4 吋低音單體；頻率響應 43Hz–20kHz",
      "HDMI 2.1 輸入直通與 HDMI eARC；Wi-Fi、AirPlay、Google Cast、Spotify Connect、TIDAL Connect、Bluetooth、光纖、USB-C、RCA Sub Out",
      "尺寸：主機 寬 137.2 x 深 12.6 x 高 7.8 cm",
      "重量：主機 8.5 kg",
      "可加購 Flexus SUB 100／200 與 SURR 100／200；目前價格不含重低音或後環繞"
    ],
    "description": "客廳左右不對稱，這款 5.1.2 聲道聲霸可用 Dirac Live 依房間聲學特性校正。機身內已有四顆低音單體，也能另接重低音箱。",
    "descriptionSources": ["https://d2um2qdswy1tb0.cloudfront.net/spec-sheets/Flexus-Core-300-Spec-Sheet-v08.pdf", "https://tw.buy.yahoo.com/gdsale/gdsale.asp?gdid=11629400"],
    "pros": [
      "Dirac Live 可依房間量測修正頻率與時間響應",
      "13 組單體、側向聲道與四組內建低音提供三款中最完整的單機規格",
      "額外 HDMI 輸入與 Wi-Fi 串流比 Core 100／200 完整"
    ],
    "cons": [
      "137.2 公分機身需先確認電視櫃寬度，且可能遮擋低腳座電視",
      "單機價格不含實體後環繞與獨立重低音",
      "目前只在 Reddit 找到少數 exact-model CEC／連線候選，未跨第二個原始網站，未達集中災情門檻；建議在退換期測試 HDMI 連動"
    ],
    "bestFor": "較大客廳、願意為房間校正、完整單機聲場與網路串流付費，並可能日後擴充實體後環繞的使用者。",
    "recommendation": "Klipsch 旗艦推薦：Core 300 適合重視 Dirac 與單機聲場者；若只需要對白與 Atmos，Core 200 的價格更容易平衡。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 37953,
      "currency": "TWD",
      "converted": 37953,
      "sourceUrl": "https://www.lbj.tw/BJ/getPriceHis.aspx?pid=1250442040&cgp=37953",
      "sourceTitle": "LBJ 比價撿便宜價格歷史｜Yahoo 購物中心 Klipsch Flexus Core 300 5.1.2 聲道聲霸",
      "evidenceSnippet": "Yahoo 購物中心 Klipsch Flexus Core 300 5.1.2 聲道聲霸（品號 11629400）。LBJ 價格歷史顯示，2026-12-17 的最低價為 NT$37,953。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-23",
      "note": "釪環公司貨單機，排除另配後環繞或重低音喇叭的套裝。採通路新品公開價格紀錄，未另扣個人券、點數或信用卡回饋。未回溯確認當日庫存。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-08-31",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Flexus Core 300\" problem issue",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Flexus%20Core%20300%22%20problem%20issue",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Flexus Core 300\" 問題 故障",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Flexus%20Core%20300%22%20%E5%95%8F%E9%A1%8C%20%E6%95%85%E9%9A%9C",
          "targetHost": "mobile01.com"
        }
      ]
    },
    "score": 92,
    "voltage": "AC 100–240V／50–60Hz；台灣釪環公司貨可直接使用台灣 110V／60Hz",
    "warranty": "釪環台灣公司貨 1 年保固",
    "tags": [
      "5.1.2聲道",
      "Dolby Atmos",
      "Dirac Live",
      "HDMI 2.1輸入",
      "AirPlay",
      "Google Cast"
    ]
  },
  {
    "id": "soundbar-asus-rog-gjallar",
    "category": "soundbar",
    "rank": 33,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "brand": "ASUS",
    "model": "ROG Gjallar",
    "name": "ROG Gjallar 2.1.2 聲道電競 Soundbar 與無線重低音",
    "price": {
      "currency": "TWD",
      "amount": 17300,
      "converted": 17300,
      "confidence": "2026-12-31 核對主商品、供貨及單件價格",
      "basis": "retailer_current",
      "note": "PChome ROG Gjallar 單件 NT$17,300。單件達活動門檻，已折 NT$600，活動至 2027/01/03 23:59:59（台灣時間）。未另扣個人券、點數或信用卡回饋。"
    },
    "installation": {
      "status": "not_stated",
      "note": "商品包含Soundbar主機、5GHz無線重低音與控制中樞；原廠列隨附可拆式腳墊、變壓器和兩條AC線。需自行擺放接線；到府、壁掛施工未標示包含。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DCAIAMA900K9HQX/000001_1785489874.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DCAIAM-A900K9HQX",
    "buyLabel": "PChome",
    "specs": [
      "2.1.2 聲道 Dolby Atmos；左右聲道、上射式天空聲道與獨立無線重低音；不含實體後環繞",
      "4 x 50mm 全音域、2 x 27mm 高音；6.5吋（165mm）65W重低音，以5GHz無線連接",
      "HDMI IN、HDMI OUT eARC、USB-C、光纖、AUX、Bluetooth 5.3；最高4K@120Hz影像直通",
      "LCD控制中樞、AEC麥克風、Gear Link EQ與RGB設定；麥克風只支援USB或Bluetooth模式",
      "PC Dolby Atmos需HDMI及相容軟體/內容；雙USB-A集線器需主機USB-C連接電腦才可使用",
      "尺寸：主機 寬 60.7 x 深 9.2 x 高 8.2 cm",
      "其他組件：重低音、控制中樞的寬深高順序查不到",
      "重量：主機 2.4 kg；重低音 5.7 kg；控制中樞 0.191 kg",
      "供電：主機使用隨附變壓器接DC輸入、重低音獨立AC供電；需預留兩個插座，額定AC電壓與頻率未標示"
    ],
    "description": "電腦桌上要打遊戲也要語音聊天，這款聲霸有上射式單體和獨立無線重低音。內建麥克風需用 USB 或藍牙模式才能使用。",
    "descriptionSources": [
      "https://rog.asus.com/tw/headsets-audio/gaming-speakers/rog-gjallar-gaming-soundbar/"
    ],
    "pros": [
      "完整套裝含5GHz無線重低音，不必另購低音箱",
      "短機身仍有HDMI 2.1輸入/eARC及4K120直通，方便PC與遊戲主機共用",
      "可在桌邊切換訊源、調EQ，USB/藍牙模式可用AEC麥克風"
    ],
    "cons": [
      "無線重低音間歇斷線已達6位獨立使用者、2個原始網站門檻；官方更新工具已提供，不能推定各批次均已解決",
      "2.1.2不含獨立中置與後環繞，不能取代實體包圍系統",
      "內建麥克風不支援HDMI模式，PC Atmos與語音需求須先確認接法；另有少數HDMI/CEC相容性回報"
    ],
    "bestFor": "桌面空間有限、希望PC與遊戲主機共用聲霸，且願意先更新韌體並在退換貨期實測的玩家。",
    "recommendation": "桌面電競比較候選，非Top Pick：接口與完整2.1.2套裝有特色，但先確認正式韌體、退換貨及電源規格，再以實際訊源測試重低音與HDMI穩定性；追求低維護成本或實體後環繞者宜優先比較其他成熟方案。",
    "releaseDate": "2026-07",
    "historicalLow": {
      "status": "found",
      "amount": 17111,
      "currency": "TWD",
      "converted": 17111,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DCAIAM-A900K9HQX",
      "sourceTitle": "Lowcast 比價趨勢｜PChome ASUS ROG Gjallar 聲霸與重低音套裝",
      "evidenceSnippet": "PChome DCAIAM-A900K9HQX 的ASUS ROG Gjallar 聲霸與重低音套裝，Lowcast 共記錄 95 天，2026-11-11 的價格為期間最低 NT$17,111。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-24",
      "note": "限含重低音喇叭的完整組合。採通路公開價格紀錄，未另扣個人券、點數及刷卡回饋。未回溯確認低價當日庫存。"
    },
    "issueResearch": {
      "status": "common_issue",
      "checkedAt": "2026-08-31",
      "summary": "多位 ROG Gjallar 使用者回報無線重低音會間歇斷線、低頻消失後重新連線；官方已提供更新工具，仍須確認個別設備改善。",
      "issues": [
        {
          "title": "無線重低音間歇斷線與重連",
          "detail": "以 Mobile01 與 ASUS ZenTalk 6 位逐人覆核的獨立使用者為保守樣本。官方已提供 Firmware Update Tool v1.00.15，2026-08-20 FAQ 亦要求更新韌體；部分使用者表示改善，但不能推定所有批次、訊源與環境均已解決。購買前確認更新與退換貨條件，到貨後測試低音連線穩定性。",
          "reportCount": 6,
          "sources": [
            {
              "platform": "Mobile01",
              "title": "【開箱】ROG Gjallar電競soundbar",
              "url": "https://www.mobile01.com/topicdetail.php?f=348&t=7285601"
            },
            {
              "platform": "Mobile01",
              "title": "【開箱】ROG Gjallar電競soundbar（第2頁）",
              "url": "https://www.mobile01.com/topicdetail.php?f=348&p=2&t=7285601"
            },
            {
              "platform": "ASUS ZenTalk",
              "title": "Rog gjallar",
              "url": "https://zentalk.asus.com/t5/%E9%9F%B3%E6%95%88%E5%8D%A1-dac/rog-gjallar/td-p/510259"
            },
            {
              "platform": "ASUS ZenTalk",
              "title": "Rog gjallar（第2頁）",
              "url": "https://zentalk.asus.com/t5/%E9%9F%B3%E6%95%88%E5%8D%A1-dac/rog-gjallar/m-p/510334/highlight/true"
            }
          ]
        }
      ],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"ROG Gjallar\" (problem OR issue OR defect OR failure)",
          "targetHost": "reddit.com",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22ROG%20Gjallar%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"ROG Gjallar\" (災情 OR 問題 OR 故障 OR 負評)",
          "targetHost": "mobile01.com",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22ROG%20Gjallar%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)"
        }
      ]
    },
    "score": 74,
    "voltage": "台灣公司貨；原廠Q28387手冊確認主機由隨附變壓器供電、重低音獨立AC供電，共兩條AC電源線。官方台灣規格頁、快速手冊與選定通路未列額定AC電壓/頻率，請依隨附電源銘牌確認，勿以USB供電或通用100–240V推定。",
    "warranty": "選定PChome SKU明列2年保固、雙向到府收送；其他通路保固標示不同，下單前確認適用條件與台灣維修。",
    "tags": [
      "2.1.2聲道",
      "Dolby Atmos",
      "HDMI 2.1",
      "4K120直通",
      "PC桌面",
      "無線重低音",
      "韌體風險"
    ],
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DCAIAM-A900K9HQX",
      "value": 5,
      "count": 26,
      "checkedAt": "2026-12-27"
    }
  },
  {
    "id": "soundbar-sony-ht-a8",
    "category": "soundbar",
    "rank": 34,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "brand": "Sony",
    "model": "HT-A8",
    "name": "BRAVIA Theatre Trio 三件式旗艦環繞家庭劇院",
    "price": {
      "currency": "TWD",
      "amount": 68900,
      "converted": 68900,
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
      "basis": "retailer_current",
      "note": "2026-12-15 Sony 台灣 HT-A8 列出限時優惠價 58,900 元並要求洽專屬展售店，無法確認官網可直接購買。 保留先前參考價 TWD 68,900，購前請先確認供貨與實際金額。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "Sony Store 台灣未標示到府安裝；三件揚聲器各自供電。桌面設定依 BRAVIA Connect 指引；壁掛應由 Sony 經銷商或合格承包商施工，壁材適用螺絲未隨附，中央揚聲器至少兩人安裝。"
    },
    "image": "https://sony.scene7.com/is/image/sonyglobalsolutions/HT-A8_Primary_image?$primaryshotPreset$&fmt=png-alpha",
    "buyUrl": "https://store.sony.com.tw/product/HT-A8",
    "buyLabel": "Sony Store 台灣（洽專屬展售店）",
    "specs": [
      "聲道／單體：3.0.2 聲道、9 單體；9 聲道數位 S-Master 擴大",
      "輸出：總功率 405W（左／中／右各 135W）",
      "空間音效：進階 360 Spatial Sound Mapping（最多 24 個幻影喇叭）、Sound Field Optimization、USB-C 校正麥克風",
      "音訊格式：Dolby Atmos、Dolby TrueHD、DTS:X、DTS-HD Master Audio、IMAX Enhanced、LPCM 7.1",
      "連線：HDMI 輸入 1／輸出 1（eARC／ARC）、8K HDR、4K120、Dolby Vision、VRR、ALLM、SBTM",
      "無線／串流：Wi-Fi a/b/g/n/ac/ax、Bluetooth 6.0（SBC／AAC／LDAC）、AirPlay、Spotify Connect",
      "擴充：支援選購後環繞與兩顆相同型號重低音；BRAVIA Connect、相容 BRAVIA 的 Voice Zoom 3",
      "耗電：中置 31W；左右前置各 26W",
      "尺寸：中置 寬 58.9 x 深 16.5 x 高 6.4 cm；左右前置各 寬 16 x 深 16.5 x 高 33.7 cm",
      "重量：中置 3.2 kg；左右前置各 3.6 kg"
    ],
    "description": "想把左右喇叭分開擺，讓對白留在電視中央，這套三件式家庭劇院可分別配置左、中、右前置喇叭，並附麥克風校正音場。",
    "descriptionSources": ["https://www.sony.com.tw/zh/electronics/support/sound-bars-home-theater-systems-sound-bars-surround-speakers/ht-a8/specifications"],
    "pros": [
      "三件式前方實體分離，對大尺寸電視的聲場與定位比單條聲霸更有彈性",
      "9 單體、405W、Atmos／DTS:X／IMAX Enhanced 與完整 HDMI 2.1 passthrough",
      "可後加後環繞及雙重低音，且台灣官方電力、尺寸與保固證據完整"
    ],
    "cons": [
      "NT$68,900 且原套裝只有 3.0.2 聲道；完整後方環繞與低頻需另購",
      "三件主機各需 AC 插座，壁掛配線與施工成本較高",
      "早期使用者有零星校正、App／韌體、對白調整與無線連線抱怨，尚未達集中災情門檻"
    ],
    "bestFor": "85 吋以上大尺寸電視、重視寬廣前方聲場與後續模組擴充，且能預留三組電源與高預算的人。",
    "recommendation": "2026 Sony 新世代比較候選：三件式前場定位與雙重低音擴充有明顯差異化；不是完整環繞套裝，購買前應把後環繞／重低音、插座與壁掛施工一併估價。",
    "score": 91,
    "voltage": "台灣型號三件揚聲器皆 AC 120V／50–60Hz（Sony 官方台灣參考指南）",
    "warranty": "Sony Store 台灣註冊保固 12 個月，無延長保固",
    "tags": [
      "Sony",
      "2026新款",
      "三件式",
      "Atmos",
      "360空間音場",
      "HDMI 2.1",
      "可擴充"
    ],
    "releaseDate": "2026-06-05",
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
      "note": "已查 Sony Store、FindPrice、LBJ 與 Yahoo exact-model 頁；上市未滿三個月，僅取得目前 NT$68,900 與混雜套組／他型號候選，沒有可公開重現且具日期的可信新品價格歷史，不以現價推定史低。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-02",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Sony HT-A8\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20HT-A8%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony HT-A8\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20HT-A8%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-sony-ht-s60",
    "category": "soundbar",
    "rank": 35,
    "topPick": false,
    "budget": "balanced",
    "channel": "tw",
    "brand": "Sony",
    "model": "HT-S60",
    "name": "BRAVIA Theatre System 6 實體 5.1 聲道家庭劇院",
    "price": {
      "currency": "TWD",
      "amount": 16900,
      "converted": 16900,
      "confidence": "2026-12-15 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-15 Sony 台灣官網 HT-S60 公開限時優惠價 16,900 元，原價 18,900 元。主商品可加入購物車，未扣滿額禮或點數。"
    },
    "installation": {
      "status": "not_stated",
      "note": "Sony Store 台灣未標示到府安裝；聲霸、後環繞與無線擴大機可依官方指引桌放／壁掛，壁掛固定件與施工條件應另向 Sony 經銷商或合格承包商確認。"
    },
    "image": "https://sony.scene7.com/is/image/sonyglobalsolutions/HAVFY25_EG1_Primary_image?$primaryshotPreset$&fmt=png-alpha",
    "buyUrl": "https://store.sony.com.tw/product/HT-S60",
    "buyLabel": "Sony Store 台灣",
    "specs": [
      "聲道／單體：實體 5.1 聲道、10 單體",
      "輸出：總功率 1000W；有線重低音與無線後環繞擴大機",
      "音訊格式：Dolby Atmos、Dolby TrueHD、DTS:X、DTS-HD、LPCM 7.1",
      "虛擬環繞：S-Force PRO、Vertical Surround Engine、DTS Virtual:X；DSEE、夜間／語音模式",
      "連線：HDMI 輸入 0／輸出 1（eARC／ARC）、光纖、3.5mm 類比輸入、Bluetooth 5.3（SBC／AAC）",
      "操作：BRAVIA Connect；相容 BRAVIA 的 Voice Zoom 3／快速設定",
      "耗電：重低音 60W；無線擴大機 30W",
      "尺寸：聲霸 寬 90.7 x 深 9 x 高 6.4 cm；重低音 寬 27.5 x 深 38.8 x 高 38.8 cm；後環繞各 寬 10.6 x 深 9.8 x 高 21.6 cm；無線擴大機 寬 17.5 x 深 17.5 x 高 5.2 cm",
      "重量：聲霸 2.6 kg；重低音 11.6 kg；後環繞各 0.89 kg；無線擴大機 0.76 kg"
    ],
    "description": "想在客廳裝實體 5.1 聲道又不想讓喇叭線穿過走道，這組後環繞接到沙發附近的無線擴大機即可。看夜場電影還能切換夜間模式。",
    "descriptionSources": ["https://www.sony.com.tw/zh/electronics/support/sound-bars-home-theater-systems-sound-bars-surround-speakers/ht-s60/specifications", "https://store.sony.com.tw/product/HT-S60"],
    "pros": [
      "已包含聲霸、重低音及兩顆實體後環繞，套裝完整度高",
      "1000W、Dolby Atmos／DTS:X、eARC 與 BRAVIA Connect 規格完整",
      "Sony 台灣官方現售、12 個月保固，尺寸與各組件重量都有 exact-model 官方證據"
    ],
    "cons": [
      "沒有 HDMI 輸入，外接播放機須經電視 eARC 或改用光纖／類比",
      "天空音效為虛擬處理而非實體上射單體",
      "後環繞需接無線擴大機及安排配線；零星尖鳴、失真或輸出不均回報未達集中災情門檻"
    ],
    "bestFor": "希望兩萬元內一次補齊實體 5.1 後環繞與重低音、可接受後方配線，且電視具 eARC 的家庭。",
    "recommendation": "Sony 實體環繞套裝推薦：完整 5.1 組件與價格有競爭力；購買前確認電視 eARC／CEC 相容、後方電源與無線擴大機擺位。",
    "score": 88,
    "voltage": "AC 120V／60Hz（Sony 官方 exact-model 參考指南；Sony 台灣商品頁未另列電壓）",
    "warranty": "Sony Store 台灣註冊保固 12 個月，無延長保固",
    "tags": [
      "Sony",
      "實體5.1",
      "Atmos",
      "後環繞",
      "重低音",
      "eARC",
      "台灣公司貨"
    ],
    "releaseDate": "2025-06-05",
    "historicalLow": {
      "status": "found",
      "amount": 15210,
      "currency": "TWD",
      "converted": 15210,
      "sourceUrl": "https://price.shhwa.cc/product/momo/14080920",
      "sourceTitle": "Lowcast：momo Sony HT-S60 公司貨 14080920 價格走勢",
      "evidenceSnippet": "Lowcast 原頁對應 momo 同品號 14080920、台灣公司貨 HT-S60，列 2026-10-08 至 10-12 等日期的 NT$15,210；momo 同品號頁再現 11/13 19:00 至 11/16 08:30 公開單件 9 折 NT$15,210。",
      "sourceKind": "price_history",
      "confidence": "high",
      "checkedAt": "2026-11-14",
      "note": "採同型號、同品號的可核對公開售價走勢，現價來源 Sony Store 另列。未扣贈券、點數、個人券、信用卡回饋或混入其他品號。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-02",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Sony HT-S60\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Areddit.com%20%22Sony%20HT-S60%22%20(problem%20OR%20issue%20OR%20defect%20OR%20failure)",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Sony HT-S60\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.bing.com/search?format=rss&q=site%3Amobile01.com%20%22Sony%20HT-S60%22%20(%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95)",
          "targetHost": "mobile01.com"
        }
      ]
    }
  },
  {
    "id": "soundbar-bose-lifestyle-ultra",
    "category": "soundbar",
    "brand": "Bose",
    "model": "Lifestyle Ultra Soundbar",
    "name": "LifeStyle Ultra Soundbar 家庭娛樂揚聲器（黑色單機）",
    "rank": 36,
    "topPick": false,
    "budget": "premium",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 42000,
      "converted": 42000,
      "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-13 PChome 同Lifestyle Ultra Soundbar公開價NT$42,000，未另扣個人券、點數與信用卡回饋。"
    },
    "image": "https://img.pchome.com.tw/cs/items/DMAANJA900K048L/000001_1778571515.jpg",
    "buyUrl": "https://24h.pchome.com.tw/prod/DMAANJ-A900K048L",
    "buyLabel": "PChome",
    "installation": {
      "status": "excluded",
      "note": "單機價格不含壁掛支架、壁掛施工、獨立重低音與後環繞。原廠要求頂部及兩側保持開放，不放封閉櫃內；壁掛於電視下方時至少留10cm。"
    },
    "specs": [
      "類型：5.1.2聲道 Dolby Atmos 單件式聲霸；此價只含黑色主機",
      "擴充：可另購 Lifestyle Ultra Subwoofer 與一對 Lifestyle Ultra Speaker，組成7.1.4系統",
      "校正／對白：以手機進行CustomTune空間校正，SpeechClarity可調整對白強度",
      "連接：HDMI eARC／ARC連接電視；不具額外HDMI影像輸入直通",
      "串流：Wi-Fi、AirPlay 2、Google Cast、Spotify Connect、Bluetooth 5.3",
      "控制：Bose App、主機觸控與電視HDMI-CEC；未隨附傳統遙控器",
      "相容性：舊Bose Surround Speakers及Surround Speakers 700不相容；Bass Module 700僅支援有線連接",
      "尺寸：主機 寬 109.94 x 深 12.5 x 高 6.73 cm",
      "重量：主機 6.5 kg",
      "供電：100–240V／50–60Hz，額定輸入96W；隨附電源線及HDMI線"
    ],
    "description": "家人對台詞音量的偏好不同，可以用 SpeechClarity 調整對白強度。這支黑色 5.1.2 聲道聲霸可用手機校正音場，低音箱需另購。",
    "descriptionSources": ["https://www.bose.co.jp/p/home-theater/bose-lifestyle-ultra-soundbar/LSULT-SOUNDBAR.html?dwvar_LSULT-SOUNDBAR_color=BLACK", "https://24h.pchome.com.tw/prod/DMAANJ-A900K048L"],
    "pros": [
      "手機即可完成空間校正，對白強度可調",
      "支援AirPlay 2、Google Cast與Spotify Connect，音樂來源選擇多",
      "可逐步擴充同代重低音與後環繞至7.1.4"
    ],
    "cons": [
      "單機價格高，完整7.1.4系統需另購三件喇叭",
      "舊Bose環繞喇叭不相容，既有器材需逐項確認",
      "沒有額外HDMI影像直通輸入，訊源需接電視"
    ],
    "bestFor": "重視電視對白、手機串流，並打算逐步擴充Bose新系統的客廳",
    "recommendation": "適合先用單機改善對白與空間感；若已持有Bose舊環繞喇叭，先核對換代成本。下單前核對自家電視的eARC／CEC與網路需求，到貨後及時完成連線驗收，退換貨依通路條款辦理。",
    "releaseDate": "2026-05-15",
    "historicalLow": {
      "status": "found",
      "amount": 37905,
      "currency": "TWD",
      "converted": 37905,
      "sourceUrl": "https://biggo.com.tw/s/Lifestyle%20Ultra%20Soundbar",
      "sourceTitle": "BigGo Yahoo購物中心 Bose LifeStyle Ultra Soundbar 黑色價格歷史",
      "evidenceSnippet": "人工展開 Yahoo 黑色單機（商品12090717）的兩年價格歷史表，共55個時間點；2026-05-15首次記錄39,900元，2026-07-06 20:00出現37,905元，2026-09-04 23:00亦為37,905元；表內最低37,905元。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-09-06",
      "note": "採 exact-model 黑色台灣公司貨的公開95折價格歷史，不計信用卡回饋、點數或個人券。本輪另開 Yahoo 原始商品頁已回到39,900元，因此不把比價站37,905元當今天現價；此為已驗證的台灣通路低價紀錄，非保證全網最低。"
    },
    "score": 87,
    "voltage": "100–240V／50–60Hz，額定輸入96W；依Bose官方多語快速入門文件，適用台灣110V／60Hz。",
    "warranty": "台灣公司貨原廠1年保固；非人為損壞，依購買憑證及台灣保固條款。",
    "tags": [
      "Dolby Atmos",
      "5.1.2",
      "對白",
      "可擴充",
      "台灣公司貨"
    ],
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-06",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"Lifestyle Ultra Soundbar\" (問題 OR 故障 OR 缺點 OR 心得)",
          "queryUrl": "https://www.bing.com/search?q=site%3Amobile01.com%20%22Lifestyle%20Ultra%20Soundbar%22%20(%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E7%BC%BA%E9%BB%9E%20OR%20%E5%BF%83%E5%BE%97)"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"Lifestyle Ultra Soundbar\" (problem OR issue OR defect)",
          "queryUrl": "https://www.bing.com/search?q=site%3Areddit.com%20%22Lifestyle%20Ultra%20Soundbar%22%20(problem%20OR%20issue%20OR%20defect)"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"Lifestyle Ultra Soundbar\" (issue OR problem OR defect OR noise)",
          "queryUrl": "https://www.bing.com/search?q=site%3Areddit.com%20%22Lifestyle%20Ultra%20Soundbar%22%20(issue%20OR%20problem%20OR%20defect%20OR%20noise)"
        }
      ]
    },
    "retailerRating": {
      "sourceUrl": "https://24h.pchome.com.tw/prod/DMAANJ-A900K048L",
      "value": 5,
      "count": 2,
      "checkedAt": "2026-12-26"
    }
  },
  {
    "id": "soundbar-philips-tab8750-96",
    "category": "soundbar",
    "rank": 37,
    "budget": "mid",
    "channel": "tw",
    "brand": "Philips",
    "model": "TAB8750/96",
    "name": "7.1.4 聲道無線重低音與後環繞 Dolby Atmos 聲霸套裝",
    "price": {
      "currency": "TWD",
      "amount": 18999,
      "converted": 18999,
      "basis": "retailer_current",
      "confidence": "2026-12-12 核對原商品主區公開價與供貨條件",
      "note": "2026-12-12 Costco好市多同TAB8750/96公開單品價NT$18,999（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "installation": {
      "status": "not_stated",
      "note": "商品價含一般包裹運送；未明示到府安裝。壁掛施工、喇叭腳架、延長線與隱藏配線費用須另確認。"
    },
    "image": "https://images.philips.com/is/image/philipsconsumer/tpv_78184?$png$&wid=920&hei=920&fit=constrain",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Soundbars-Home-Theater/Philips-714-Dolby-Atmos-Soundbar-TAB875096/p/159453",
    "buyLabel": "Costco 好市多",
    "specs": [
      "7.1.4 聲道；聲霸、6.5 吋無線重低音及 2 支無線後環繞",
      "Dolby Atmos／Dolby Digital Plus；485W RMS（THD ≤10%）／970W 最大輸出",
      "HDMI 輸入 x 1、HDMI 輸出 eARC/ARC x 1；官方明示 4K 視訊直通",
      "藍牙 5.4（SBC）、光纖、3.5mm AUX、USB 播放；沒有手機 App 控制",
      "四種 EQ、夜間模式、高低音與音訊同步調整；HDMI-CEC",
      "尺寸：主機 寬 98 x 深 13 x 高 6.6 cm；重低音 寬 23.8 x 深 23.8 x 高 35 cm；後環繞喇叭（每支） 寬 6.6 x 深 13 x 高 23.3 cm",
      "重量：主機 3.45 kg；重低音 4.2 kg；後環繞喇叭（每支，共 2 支） 0.8 kg",
      "供電：主機與重低音 AC 100–240V／50–60Hz；後環繞使用 DC 20V／1.5A、30W 原配變壓器",
      "功耗：主機 45W、重低音 30W；後環繞的 30W 為變壓器額定，非實測耗電",
      "隨附：遙控器與 AAA 電池、HDMI 線、2 條電源線、2 個後環繞變壓器及壁掛套件（依台灣版手冊）"
    ],
    "description": "想一次備齊聲霸、無線重低音和兩支後環繞，這組 7.1.4 聲道套裝還支援 4K 影像直通。沙發兩側要各預留後環繞的電源插座。",
    "descriptionSources": ["https://www.documents.philips.com/assets/20260403/ad4745b71ad34f339e5db4210030f5e9.pdf", "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Soundbars-Home-Theater/Philips-714-Dolby-Atmos-Soundbar-TAB875096/p/159453"],
    "pros": [
      "套裝包含重低音與兩支後環繞，無須另外配成套",
      "具 eARC 與額外 HDMI 輸入，連接選擇完整",
      "台灣可信新品通路、公開含運價與一年保固"
    ],
    "cons": [
      "無線音訊仍需為後環繞與重低音安排供電",
      "沒有手機 App 控制，進階設定以遙控器為主",
      "台灣原頁的可辨識使用者經驗較少，宜於退換貨期測試電視 eARC 與擺位"
    ],
    "bestFor": "預算約兩萬元，想一次取得獨立重低音和實體後環繞的客廳影音使用者。",
    "recommendation": "完整套裝推薦：以約兩萬元取得 7.1.4 聲道及兩支後環繞；先確認主機高度、沙發後方擺位與四個元件的供電。若需要手機 App 或確定的高刷新遊戲直通規格，應另比較具明確官方證據的型號。",
    "releaseDate": "找不到",
    "historicalLow": {
      "status": "found",
      "amount": 15199,
      "currency": "TWD",
      "converted": 15199,
      "sourceUrl": "https://radar.8890.tw/p/159453",
      "sourceTitle": "好市價雷達｜好市多 #159453 Philips TAB8750/96 7.1.4 聲霸套裝 價格走勢",
      "evidenceSnippet": "好市價雷達記錄好市多台灣 #159453（Philips TAB8750/96 7.1.4 聲霸套裝）的官網最低價為 NT$15,199，日期為 2026-06-08。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-12-29",
      "note": "限完整聲霸套裝，不採壁掛支架或單獨配件價格。好市多購買需會員資格，採公開網路標價，未計個人折價券、聯名卡或黑鑽會員回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-09-07",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Philips TAB8750/96\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Philips%20TAB8750/96%22%20%28problem%20OR%20issue%20OR%20defect%20OR%20failure%29",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Mobile01",
          "query": "site:mobile01.com \"Philips TAB8750/96\" (災情 OR 問題 OR 故障 OR 負評)",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Philips%20TAB8750/96%22%20%28%E7%81%BD%E6%83%85%20OR%20%E5%95%8F%E9%A1%8C%20OR%20%E6%95%85%E9%9A%9C%20OR%20%E8%B2%A0%E8%A9%95%29",
          "targetHost": "mobile01.com"
        },
        {
          "platform": "PTT",
          "query": "site:ptt.cc \"TAB8750/96\" 災情 問題 評價",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22TAB8750/96%22%20%E7%81%BD%E6%83%85%20%E5%95%8F%E9%A1%8C%20%E8%A9%95%E5%83%B9",
          "targetHost": "ptt.cc"
        },
        {
          "platform": "Dcard",
          "query": "site:dcard.tw \"TAB8750/96\" 評價",
          "queryUrl": "https://www.google.com/search?q=site%3Adcard.tw%20%22TAB8750/96%22%20%E8%A9%95%E5%83%B9",
          "targetHost": "dcard.tw"
        }
      ]
    },
    "score": 86,
    "voltage": "主機／重低音 AC 100–240V、50–60Hz；後環繞 DC 20V、1.5A、30W，使用隨附台灣版變壓器",
    "warranty": "台灣 Costco 好市多販售公司貨，商品頁明示 1 年保固",
    "tags": [
      "Dolby Atmos",
      "7.1.4",
      "實體後環繞",
      "無線重低音",
      "Costco"
    ]
  },
  {
    "id": "soundbar-sonos-beam-ultra",
    "category": "soundbar",
    "rank": 38,
    "budget": "mid",
    "channel": "global",
    "brand": "Sonos",
    "model": "Beam Ultra",
    "name": "7.1.2 聲道 Dolby Atmos 緊湊型 Soundbar（美國黑色版）",
    "price": {
      "currency": "USD",
      "amount": 699,
      "converted": 23185,
      "basis": "retailer_current",
      "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價；ExchangeRate-API 2027-01-01 匯率換算",
      "note": "2026-12-15 原購買頁回傳 HTTP 403，無法核實同版本價格及庫存。 保留先前參考價 USD 699，購前請先確認供貨與實際金額。 未含國際運費及進口稅，電壓、插頭、台灣保固與配送條件須另確認。",
      "retained": true
    },
    "installation": {
      "status": "not_stated",
      "note": "桌上擺放或另購專用壁掛架，原頁未承諾台灣安裝；壁掛施工與跨境運輸另計。"
    },
    "image": "https://media.sonos.com/images/znqtjj88/production/4f60aec671e144e2297a6e452c31479e63946bc1-2000x2000.png",
    "buyUrl": "https://www.sonos.com/en-us/shop/beam-ultra",
    "buyLabel": "Sonos US 官方（海外參考）（當日價格／供貨待確認）",
    "specs": [
      "7.1.2 聲道 Dolby Atmos；9 單體，含 2 個向上發聲單體",
      "HDMI eARC / Wi-Fi 6 / Bluetooth 5.3 / AirPlay 2 / USB-C（類比/乙太網路需另購轉接器）",
      "Trueplay / AI 對話增強 / 夜間模式；重低音與後環繞另購，舊款後環繞須先核對相容清單",
      "100–240V / 50–60Hz 內建電源；隨附電源線與 HDMI 線，光纖轉接器另購",
      "尺寸：主機 寬 75 x 深 10.5 x 高 6.5 cm",
      "重量：主機 2.88 kg",
      "美國黑色版 SKU：BMULTUS1BLK；未含國際運費、進口稅與台灣保固"
    ],
    "description": "臥室電視櫃不大又想聽天空聲道，這款美規黑色 Beam Ultra 內有兩顆向上發聲單體。睡前追劇能開夜間模式，另有人聲增強功能。",
    "descriptionSources": [
      "https://www.sonos.com/en-us/shop/beam-ultra"
    ],
    "pros": [
      "獨立向上發聲單體與對話增強，兼顧緊湊尺寸與 Atmos 高度音效",
      "可加購 Sonos 重低音與相容後環繞，支援 Wi-Fi、藍牙與 AirPlay 2"
    ],
    "cons": [
      "僅一個 HDMI eARC 輸入，無 HDMI 影像直通；重低音、後環繞與光纖轉接器另購",
      "新上市觀察期，已有少量光纖開機/高碼率斷音等個別回報；舊款 Sonos 環繞與第三方設定需先確認相容",
      "海外價未含國際運費及進口稅；電壓、插頭與台灣保固需另行確認"
    ],
    "bestFor": "想以較短機身取得獨立高度聲道，並能接受跨境運送、進口稅與台灣售後風險的小客廳使用者。",
    "recommendation": "海外參考：比前代多出向上發聲單體，可與 Arc Ultra 比較空間和擴充成本；先核對電視 eARC、原有後環繞相容性及台灣維修方式。",
    "releaseDate": "2026-09-29",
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
      "checkedAt": "2026-10-19",
      "note": "已查 Sonos US 官方、Best Buy exact-model 新品及歷史低價搜尋；目前公開新品 US$699 不當作歷史最低價。Best Buy $628.99 起為 Open-Box，Reddit $558.99/$488 為拆封品；Sonos 15% Upgrade 是特定帳號升級優惠，均排除。未取得 BMULTUS1BLK 同版本可信新品公開可驗證歷史低價。海外價格未含國際運費、進口稅、插頭/供電與台灣保固風險。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-10-19",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "Reddit",
          "query": "site:reddit.com \"Sonos Beam Ultra\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Sonos%20Beam%20Ultra%22%20%28problem%20OR%20issue%20OR%20defect%20OR%20failure%29",
          "targetHost": "reddit.com"
        },
        {
          "platform": "Sonos Community",
          "query": "site:en.community.sonos.com \"Beam Ultra\" (problem OR issue OR defect OR failure)",
          "queryUrl": "https://www.google.com/search?q=site%3Aen.community.sonos.com%20%22Beam%20Ultra%22%20%28problem%20OR%20issue%20OR%20defect%20OR%20failure%29",
          "targetHost": "en.community.sonos.com"
        },
        {
          "platform": "Best Buy",
          "query": "\"Sonos Beam Ultra\" site:bestbuy.com",
          "queryUrl": "https://www.google.com/search?q=%22Sonos%20Beam%20Ultra%22%20site%3Abestbuy.com",
          "targetHost": "bestbuy.com"
        }
      ]
    },
    "score": 85,
    "voltage": "100–240V / 50–60Hz；美國版插頭與跨境供電條件需確認",
    "warranty": "Sonos US 官方海外購買；未確認台灣保固，跨境退修費用與服務地區須先確認",
    "tags": [
      "Sonos",
      "Atmos",
      "小空間",
      "海外參考",
      "新產品"
    ]
  },
  {
    "category": "soundbar",
    "rank": 16,
    "budget": "mid",
    "channel": "tw",
    "image": "https://cdn-general.cybassets.com/media/W1siZiIsIjIzNjY0L3Byb2R1Y3RzLzY1MTY1MzY2LzE3Njk2NjQwMTFfZTRiOTJkODIxZDBkMzg3NzNiNzgucG5nIl0sWyJwIiwidGh1bWIiLCI0ODB4NDgwIl1d.png?sha=46e7fd9692e58844",
    "id": "soundbar-bose-smart-soundbar",
    "topPick": false,
    "brand": "Bose",
    "model": "Smart Soundbar",
    "name": "Smart Soundbar 家庭娛樂聲霸",
    "price": {
      "currency": "TWD",
      "amount": 19900,
      "converted": 19900,
      "basis": "retailer_current",
      "confidence": "2026-12-29 核對 EEVO+ 主商品、庫存及保固說明",
      "note": "EEVO+ 產品 65165366，黑色 Smart Soundbar 單機公開價，不含另購低音或後環繞。頁面未指定到貨日，實際交期請向賣場確認。"
    },
    "buyUrl": "https://www.eevo.com.tw/products/bose-smart-soundbar",
    "buyLabel": "EEVO+ 電創計畫",
    "specs": [
      "類型：單件式智慧聲霸；2024無編號Smart Soundbar，非Smart Soundbar 600或Smart Ultra Soundbar",
      "音效：Dolby Atmos、Bose TrueSpace；五個發音單體含兩個向上發聲，支援A.I. Dialogue Mode",
      "連接：HDMI eARC/ARC與光纖；Wi-Fi、Bluetooth 5.0、AirPlay 2、Google Cast、Spotify Connect；沒有一般HDMI訊源輸入／影像直通",
      "擴充：可選購Bose Bass Module與後環繞；Personal Surround需另購Ultra Open Earbuds，適用個人聆聽且須確認App／韌體",
      "供電：AC 100–240V、50/60Hz；額定輸入100W，非擴大機輸出或日常耗電",
      "尺寸：主機 寬 69.44 x 深 10.39 x 高 5.61 cm",
      "重量：主機 3.13 kg",
      "隨附：遙控器含電池、HDMI線、光纖線、電源線與快速指南；台灣原廠保固1年"
    ],
    "description": "老電視只有光纖音訊輸出也能接這款 Bose 智慧聲霸。追劇時可開啟 AI 對話模式，換到支援 eARC 的電視後還能改用 HDMI 連接。",
    "descriptionSources": ["https://www.bose.com/p/home-theater/bose-smart-soundbar/SSB-SOUNDBAR.html", "https://www.eevo.com.tw/products/bose-smart-soundbar"],
    "pros": [
      "機身約69.4cm寬，五單體含上射，支援Dolby Atmos與TrueSpace",
      "HDMI eARC、光纖與多種無線串流，台灣公司貨一年保固",
      "對話增強及可選購低音／後環繞，擴充方向明確"
    ],
    "cons": [
      "沒有一般HDMI輸入與影像直通，電腦螢幕或訊源需先確認eARC／光纖輸出",
      "低音與後環繞另購，Personal Surround還需相容耳機",
      "有單人音色與App易用性負評；設定、Wi-Fi與CEC相容性需逐設備確認，未達集中災情門檻"
    ],
    "bestFor": "需要約70cm緊湊聲霸、重視對白與串流，且電視具eARC或光纖輸出的家庭。",
    "recommendation": "小空間智慧聲霸參考：先確認電視輸出、擺位及低音擴充預算；這是2024 Smart Soundbar，不把600、Ultra或Lifestyle Ultra的功能與災情證據混用。",
    "score": 78,
    "voltage": "AC 100–240V／50/60Hz；額定輸入100W（官方Smart Soundbar手冊第6頁）",
    "warranty": "EEVO+ 商品頁載明憑發票或購買憑證享一年原廠保固。",
    "tags": [
      "Bose",
      "Dolby Atmos",
      "智慧聲霸",
      "台灣公司貨"
    ],
    "releaseDate": "2024-09-18",
    "historicalLow": {
      "status": "found",
      "amount": 19900,
      "currency": "TWD",
      "converted": 19900,
      "sourceUrl": "https://price.shhwa.cc/product/pchome/DMAANJ-A900HZBZV",
      "sourceTitle": "Lowcast 比價趨勢：PChome Bose 家庭娛樂揚聲器 聲霸 Smart Soundbar",
      "evidenceSnippet": "Lowcast 同刊登 DMAANJ-A900HZBZV 逐日價格於 2026-11-14 收在 NT$19,900。同日 PChome 同 SKU 原商品公開價格相同，API Qty 2。",
      "sourceKind": "price_history",
      "confidence": "medium",
      "checkedAt": "2026-11-15",
      "note": "依同型號台灣新品、同一 PChome SKU 過往公開價格，未加計個人券、點數、刷卡回饋或贈品折抵。"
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
          "query": "site:reddit.com \"Bose Smart Soundbar\" problem -ultra -600 -900 -700",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22Bose%20Smart%20Soundbar%22%20problem%20-ultra%20-600%20-900%20-700"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"Bose Smart Soundbar\" 問題",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22Bose%20Smart%20Soundbar%22%20%E5%95%8F%E9%A1%8C"
        },
        {
          "platform": "Best Buy",
          "targetHost": "bestbuy.com",
          "query": "site:bestbuy.com/site/reviews/ \"Bose Smart Soundbar\" \"6590419\" \"disconnect\"",
          "queryUrl": "https://www.google.com/search?q=site%3Abestbuy.com/site/reviews/%20%22Bose%20Smart%20Soundbar%22%20%226590419%22%20%22disconnect%22"
        }
      ]
    },
    "installation": {
      "status": "not_stated",
      "note": "EEVO+ 單機頁未明示含基本安裝。壁掛架、佈線與施工費需另確認。機身尺寸與重量由官方英吋／磅換算為約值。"
    }
  },
  {
    "id": "soundbar-sony-ht-b500",
    "category": "soundbar",
    "brand": "Sony",
    "model": "HT-B500",
    "name": "BRAVIA Theatre Bar 5 3.1 聲道 Soundbar（含無線重低音）",
    "rank": 39,
    "budget": "value",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 9549,
      "converted": 9549,
      "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
      "basis": "retailer_current",
      "note": "2026-12-21 Costco好市多同HT-B500公開單品價NT$9,549（含運），需具好市多會員資格；未扣聯名卡好多金、黑鑽會員回饋或個人優惠。"
    },
    "installation": {
      "status": "not_stated",
      "note": "原頁列廠商出貨與隨附壁掛板，未標含到府設定或壁掛施工；如需施工，費用需另洽。"
    },
    "image": "https://www.costco.com.tw/medias/sys_master/images/h0d/hd1/504582150520862.jpg",
    "buyUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Soundbars-Home-Theater/Sony-31-Channel-BRAVIA-Theatre-Bar-5-Soundbar-with-Wireless-Subwoofer-HT-B500/p/162420",
    "buyLabel": "Costco 好市多",
    "specs": [
      "3.1 聲道／4 揚聲器單體，含專用中置與無線重低音",
      "Dolby Atmos／DTS:X；S-Force PRO／Vertical Surround Engine 虛擬環繞",
      "HDMI eARC／ARC 輸出、光纖輸入、Bluetooth 5.3（SBC／AAC）",
      "支援 BRAVIA Connect 與相容 BRAVIA Voice Zoom 3",
      "尺寸：主機 寬 90 x 深 10 x 高 6.4 cm；重低音 寬 19.2 x 深 40 x 高 38.8 cm",
      "重量：主機 3 kg；重低音 7.3 kg",
      "發售：日本 2026-04-25。台灣發售日未查得。"
    ],
    "description": "想讓說話聲集中在畫面中央，這套 3.1 聲道聲霸有專用中置喇叭和無線重低音。看電影時以虛擬環繞營造聲音高度，沙發後方可留空。",
    "descriptionSources": ["https://store.sony.com.tw/product/show/8a818bc39e389695019e3f2ab3c405d0"],
    "pros": [
      "專用中置與獨立重低音一起提供",
      "支援 HDMI eARC 與光纖，附壁掛板"
    ],
    "cons": [
      "3.1 聲道的高度與環繞效果仰賴虛擬處理",
      "僅一個 HDMI eARC／ARC 輸出，遊戲機等訊源需先接電視",
      "重低音 40 cm 深，仍需要獨立插座及擺位"
    ],
    "bestFor": "想加強人聲和低頻、沒有位置放後環繞的中小客廳。",
    "recommendation": "以 90 cm 寬機身與專用中置補足中小客廳；同價附近也可比較具實體高度聲道的 HT-B600。",
    "score": 83,
    "voltage": "110V 台灣公司貨",
    "warranty": "1 年台灣原廠保固",
    "tags": [
      "3.1 聲道",
      "對白",
      "重低音",
      "Atmos"
    ],
    "releaseDate": "2026-04-25",
    "historicalLow": {
      "status": "found",
      "amount": 9549,
      "currency": "TWD",
      "converted": 9549,
      "sourceUrl": "https://www.costco.com.tw/Televisions-Appliances/TV-Home-Entertainment/Soundbars-Home-Theater/Sony-31-Channel-BRAVIA-Theatre-Bar-5-Soundbar-with-Wireless-Subwoofer-HT-B500/p/162420",
      "sourceTitle": "Sony HT-B500 原商品頁",
      "evidenceSnippet": "2026-12-21 原商品主標題：Sony 3.1聲道 BRAVIA Theatre Bar 5 單件式喇叭搭配無線重低音揚聲器 HT-B500；Costco同一商品編號#162420原主區完整型號、主價9,549（含運）及本商品加入購物車已核對；不是頁尾推薦商品、模板庫存或個人會員回饋價。 低於原有同款紀錄。",
      "sourceKind": "retailer_page",
      "confidence": "medium",
      "checkedAt": "2026-12-21",
      "note": "採同型號同規格可信新品公開價，不含個人券、點數、會員個人化折扣與信用卡回饋。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2026-11-14",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "\"HT-B500\" site:ptt.cc",
          "queryUrl": "https://www.google.com/search?q=%22HT-B500%22%20site%3Aptt.cc"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "\"HT-B500\" site:mobile01.com",
          "queryUrl": "https://www.google.com/search?q=%22HT-B500%22%20site%3Amobile01.com"
        },
        {
          "platform": "Dcard",
          "targetHost": "dcard.tw",
          "query": "\"HT-B500\" site:dcard.tw",
          "queryUrl": "https://www.google.com/search?q=%22HT-B500%22%20site%3Adcard.tw"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"HT-B500\" site:reddit.com soundbar power subwoofer Sony",
          "queryUrl": "https://www.google.com/search?q=%22HT-B500%22%20site%3Areddit.com%20soundbar%20power%20subwoofer%20Sony"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "\"HT-B500\" site:reddit.com/r/SonyBravia \"HT-B500\"",
          "queryUrl": "https://www.google.com/search?q=%22HT-B500%22%20site%3Areddit.com%2Fr%2FSonyBravia%20%22HT-B500%22"
        }
      ]
    }
  }
]);
})();
