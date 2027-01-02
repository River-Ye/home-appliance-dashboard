(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  const checkedAt = "2026-09-01";
  const issueSources = (model) => [
    {
      platform: "Reddit",
      query: `site:reddit.com "${model}" problem OR issue`,
      targetHost: "reddit.com",
      queryUrl: `https://www.bing.com/search?q=${encodeURIComponent(`site:reddit.com "${model}" problem OR issue`)}`,
    },
    {
      platform: "Mobile01",
      query: `site:mobile01.com "${model}" 問題 OR 災情`,
      targetHost: "mobile01.com",
      queryUrl: `https://www.bing.com/search?q=${encodeURIComponent(`site:mobile01.com "${model}" 問題 OR 災情`)}`,
    },
  ];
  const makeProduct = ({ price, priceNote, priceConfidence, url, label, score, topPick = false, ...item }, index) => ({
    ...item,
    rank: index + 1,
    budget: item.budget,
    channel: "tw",
    topPick,
    price: {
      currency: "TWD",
      amount: price,
      converted: price,
      basis: "retailer_current",
      confidence: priceConfidence || `${checkedAt} 以 Chrome 核對 exact SKU 台灣新品公開售價；不扣會員、信用卡、點數、滿額或贈品優惠。`,
      ...(priceNote ? { note: priceNote } : {}),
    },
    installation: {
      status: "not_stated",
      note: "完整被芯／成品被不需施工；購買前仍須核對被套、床型尺寸、收納空間與清潔條件。",
    },
    buyUrl: url,
    buyLabel: label,
    releaseDate: "找不到",
    historicalLow: {
      status: "not_found",
      amount: null,
      currency: "TWD",
      converted: null,
      sourceUrl: "",
      sourceTitle: "",
      evidenceSnippet: "",
      sourceKind: "not_found",
      confidence: "not_found",
      checkedAt,
      note: `${checkedAt} 以 exact SKU「${item.model}」分別查 BigGo 與 FindPrice；未取得同尺寸、同版本、具日期且可公開重現的可信新品史低，不以本次現價或跨版本價格推定。`,
    },
    issueResearch: {
      status: "no_common_issue",
      checkedAt,
      summary: "截至查核日，查無達門檻的集中負評／災情",
      issues: [],
      checkedSources: issueSources(item.model),
    },
    score: score ?? Math.max(70, 94 - index),
    voltage: "非電器，不需供電；非電熱毯。",
  });

  const items = [
    {
      id: "comforter-hola-wool-016788505",
      category: "comforter",
      brand: "HOLA",
      model: "016788505",
      variantFamily: "HOLA 100%可水洗法國羊毛防蟎冬被",
      name: "100%可水洗法國羊毛防蟎冬被雙人（016788505）",
      type: "wool",
      budget: "mid",
      topPick: true,
      price: 2280,
      priceConfidence: "2026-11-01 人工核對同型號、同版本原商品頁或官方SKU API公開報價；供貨、優惠與交期見註記。",
      priceNote: "2026-11-01 momo選定貨號016788505原主商品限時折後2280元，折前2480；11/01–11/13每滿1000折100、單件達標，未扣券／點數。",
      image: "https://pcm.trplus.com.tw/1000x1000/sys-master/productImages/hcd/hc8/12330913431582/000000000016788505-gallery-01-20241029161043256.jpg",
      url: "https://www.momoshop.com.tw/TP/TP0006553/goodsDetail/TP00065530008496",
      label: "momo HOLA 官方店",
      specs: [
        "類型：羊毛冬被；雙人；完整被芯",
        "組合內容：冬被 1 件",
        "表布材質：100% 聚酯纖維",
        "填充材質：100% 法國羊毛",
        "填充比例／蓬鬆度：羊毛 100%；蓬鬆度不適用",
        "適用季節／保暖性：冬季；原頁建議約 16–18°C 室溫",
        "尺寸：長 210 x 寬 180 x 高 1 cm",
        "填充重量：1.4 kg",
        "重量：2.45 kg",
        "認證／產地：Woolmark Pure New Wool、TTRI 物理防蟎；中國製",
        "清潔保養：低溫柔洗或專業乾洗；不可漂白、烘乾、熨燙",
      ],
      description: "冬天兩人想蓋有分量又能水洗的羊毛被，這款 180×210 公分防蟎冬被填入 1.4 公斤純法國羊毛。羊毛經防縮處理，換季收納時要避免壓縮。",
      descriptionSources: ["https://www.hola.com.tw/p/016788505"],
      pros: ["台灣 HOLA 官方店 exact 貨號", "100% 法國羊毛且分列填充與整件重量", "雙人 180 × 210 cm、可低溫柔洗"],
      cons: ["表布為聚酯纖維而非棉", "2.45 kg 整件重量較有壓感", "清潔仍須遵守低溫柔洗限制"],
      bestFor: "冬季怕冷、想買台灣可追溯售後與雙人標準尺寸羊毛被的家庭。",
      recommendation: "台灣 Top Pick、冬季保暖推薦：先確認洗衣機容量與低溫柔洗行程；對羊毛或聚酯表布觸感敏感者先試觸。",
      warranty: "HOLA 台灣官方店新品，可由台灣客服與門市協助；原頁未列獨立年限保固，拆封寢具退換限制依通路規範。",
      tags: ["台灣 Top Pick", "冬季保暖推薦", "羊毛", "雙人"],
    },
    {
      id: "comforter-ikea-skogsfraken-70618640",
      category: "comforter",
      brand: "IKEA",
      model: "706.186.40",
      variantFamily: "SKOGSFRÄKEN 四季被",
      name: "SKOGSFRÄKEN 四季被 150×200 cm（706.186.40）",
      type: "synthetic",
      budget: "mid",
      price: 2799,
      image: "https://www.ikea.com/us/en/images/products/skogsfraken__1409319_pe972199_s5.jpg?f=s",
      url: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/skogsfraken-art-70618640",
      label: "IKEA 台灣官方商城",
      specs: [
        "類型：化纖／萊賽爾混填四季被；單人；固定二件式",
        "組合內容：涼被 1 件＋暖被 1 件，可用固定扣結合",
        "表布材質：60% 再生聚酯纖維、40% 萊賽爾纖維",
        "填充材質：60% 再生聚酯中空纖維、40% 萊賽爾纖維",
        "填充比例／蓬鬆度：聚酯 60%／萊賽爾 40%；蓬鬆度未標示",
        "適用季節／保暖性：四季；4＋7.5 TOG，可分用或扣合",
        "尺寸：長 200 x 寬 150 cm",
        "填充重量：涼被 0.51 kg；暖被 0.96 kg",
        "重量：涼被 1.39 kg；暖被 1.84 kg",
        "認證／產地：EN ISO 12952-1 與 CAN/CGSB 4.2 No.27.5 耐燃測試；產地原頁未標示",
        "清潔保養：60°C 機洗；其餘程序依 IKEA 原頁洗標",
      ],
      description: "單人房收納有限，150×200 公分的涼被和暖被能分季使用，天冷再扣合。被芯以再生聚酯中空纖維混合四成萊賽爾，兩件均可機洗。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/skogsfraken-art-70618640"],
      pros: ["官方固定二件式而非促銷套裝", "4＋7.5 TOG 可依季節組合", "分件尺寸與重量證據完整"],
      cons: ["扣合後整體較厚重", "單人 150 cm 寬不適合雙人共蓋", "聚酯比例仍高"],
      bestFor: "希望一組覆蓋冷氣房、換季與冬季，且重視可機洗的單人使用者。",
      recommendation: "四季推薦：依室溫分開使用，寒冷時再扣合；收納時保持兩件完全乾燥。",
      warranty: "IKEA 台灣官方新品；依台灣退換貨與品質保證條款，棉被頁未列獨立保固年限。",
      tags: ["四季推薦", "二件式", "可機洗", "單人"],
    },
    {
      id: "comforter-ikea-smasporre-10458588",
      priceConfidence: "2026-11-05 人工核對同型號原SKU公開報價；供貨與優惠條件見註記。",
      priceNote: "2026-11-05 人工覆核：IKEA台灣原exact-SKU與尺寸主商品現價1599元，線上購物明示有庫存；昨日折價未再現，不採選單其他尺寸加減價。運費依原頁另計。 不扣個人化折價券、點數、信用卡回饋或贈品價值。",
      category: "comforter",
      brand: "IKEA",
      model: "104.585.88",
      variantFamily: "SMÅSPORRE",
      name: "SMÅSPORRE 四季被 150×200 cm（104.585.88）",
      type: "synthetic",
      budget: "value",
      price: 1599,
      image: "https://www.ikea.com/us/en/images/products/smasporre__0788307_pe763566_s5.jpg?f=s",
      url: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/smasporre-art-10458588",
      label: "IKEA 台灣官方商城",
      specs: [
        "類型：化纖四季被；單人；固定二件式",
        "組合內容：涼被 1 件＋暖被 1 件，可用固定扣結合",
        "表布材質：65% 再生聚酯纖維、35% 棉",
        "填充材質：100% 再生聚酯中空纖維",
        "填充比例／蓬鬆度：再生聚酯 100%；蓬鬆度未標示",
        "適用季節／保暖性：四季；4＋7.5 TOG，可分用或扣合",
        "尺寸：長 200 x 寬 150 cm",
        "填充重量：涼被 0.45 kg；暖被 0.84 kg",
        "重量：涼被 1.08 kg；暖被 1.47 kg",
        "認證／產地：IKEA of Sweden 設計；產地原頁未標示",
        "清潔保養：60°C 機洗、最高 80°C 烘乾；不可漂白、熨燙、乾洗",
      ],
      description: "冷氣房裡先蓋 4 TOG 涼被，降溫時可換 7.5 TOG 暖被或將兩件扣在一起。這組 150×200 公分單人四季被採再生聚酯中空纖維填充。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/smasporre-art-10458588"],
      pros: ["一組三種保暖組合", "60°C 可機洗", "價位低且 exact article 可回查"],
      cons: ["填充為聚酯纖維", "扣合與晾乾占空間", "產地未在原頁標示"],
      bestFor: "租屋、學生或希望以一組覆蓋多季的單人使用者。",
      recommendation: "入門四季被：依室溫拆分，不需寒冷時避免長期扣合造成過熱。",
      warranty: "IKEA 台灣官方新品；依台灣退換貨與品質保證條款，棉被頁未列獨立保固年限。",
      tags: ["四季推薦", "高 CP 值", "二件式", "單人"],
    },
    {
      id: "comforter-ikea-smasporre-00458584",
      priceConfidence: "2026-11-05 人工核對同型號原SKU公開報價；供貨與優惠條件見註記。",
      priceNote: "2026-11-05 人工覆核：IKEA台灣原exact-SKU與尺寸主商品現價1999元，線上購物明示有庫存；昨日折價未再現，不採選單其他尺寸加減價。運費依原頁另計。 不扣個人化折價券、點數、信用卡回饋或贈品價值。",
      category: "comforter",
      brand: "IKEA",
      model: "004.585.84",
      variantFamily: "SMÅSPORRE",
      name: "SMÅSPORRE 四季被 200×200 cm（004.585.84）",
      type: "synthetic",
      budget: "mid",
      price: 1999,
      image: "https://www.ikea.com/us/en/images/products/smasporre__0788308_pe763565_s5.jpg?f=s",
      url: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/smasporre-art-00458584",
      label: "IKEA 台灣官方商城",
      specs: [
        "類型：化纖四季被；雙人方形；固定二件式",
        "組合內容：涼被 1 件＋暖被 1 件，可用固定扣結合",
        "表布材質：65% 再生聚酯纖維、35% 棉",
        "填充材質：100% 再生聚酯中空纖維",
        "填充比例／蓬鬆度：再生聚酯 100%；蓬鬆度未標示",
        "適用季節／保暖性：四季；4＋7.5 TOG，可分用或扣合",
        "尺寸：長 200 x 寬 200 cm",
        "填充重量：涼被 0.6 kg；暖被 1.12 kg",
        "重量：涼被 1.44 kg；暖被 1.96 kg",
        "認證／產地：IKEA of Sweden 設計；產地原頁未標示",
        "清潔保養：60°C 機洗、最高 80°C 烘乾；不可漂白、熨燙、乾洗",
      ],
      description: "家裡已有 200×200 公分方形雙人被套，可配這組棉混紡表布的四季被。涼被與暖被各自填充再生聚酯中空纖維，冬季扣合、回暖後拆開洗烘。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/smasporre-art-00458584"],
      pros: ["200×200 cm 方形尺寸", "固定二件式四季調整", "60°C 可機洗"],
      cons: ["台灣常見被套尺寸需先核對", "扣合後較重", "聚酯填充非天然材質"],
      bestFor: "使用 200×200 cm 被套、希望雙人四季彈性的人。",
      recommendation: "雙人四季候選：購買前先量現有被套；不可用顏色或套裝差異當另一款。",
      warranty: "IKEA 台灣官方新品；依台灣退換貨與品質保證條款，棉被頁未列獨立保固年限。",
      tags: ["四季推薦", "二件式", "雙人方形"],
    },
    {
      id: "comforter-hiyori-thin-deat3aa900bfnyl",
      category: "comforter",
      brand: "日和賞",
      model: "DEAT3A-A900BFNYL",
      variantFamily: "日和賞 MIT 夏季薄被胎",
      name: "MIT 夏季薄被胎雙人 180×210 cm（DEAT3A-A900BFNYL）",
      type: "synthetic",
      budget: "value",
      price: 750,
      image: "https://img.pchome.com.tw/cs/items/DEAT3AA900BFNYL/000001_1628663450.jpg",
      url: "https://24h.pchome.com.tw/prod/DEAT3A-A900BFNYL",
      label: "PChome 24h",
      specs: [
        "類型：化纖夏季薄被胎；雙人；單件成品",
        "組合內容：薄被胎 1 件",
        "表布材質：100% 聚酯纖維（通路未分列表布與填充）",
        "填充材質：100% 聚酯纖維（通路整體材質標示）",
        "填充比例／蓬鬆度：聚酯 100%；蓬鬆度未標示",
        "適用季節／保暖性：夏季與冷氣房；輕薄被胎，非單純毛毯",
        "尺寸：寬 180 x 長 210 cm",
        "填充重量：查不到",
        "重量：約 1 kg",
        "認證／產地：BSMI M55495；台灣製",
        "清潔保養：可水洗；依洗標洗滌並平日曝曬約 1–2 小時，不可在未檢查前下水",
      ],
      description: "夏夜開冷氣又不想蓋厚棉被，這件台灣製雙人薄被胎約重 1 公斤。採用可水洗的聚酯纖維，能搭配 180×210 公分被套。",
      descriptionSources: ["https://24h.pchome.com.tw/prod/DEAT3A-A900BFNYL"],
      pros: ["750 元台灣新品", "整件可水洗且好收納", "雙人 180×210 cm"],
      cons: ["表布與填充未分列", "填充重量查不到", "保暖度不適合寒冬"],
      bestFor: "預算優先、想把薄被套改成夏季被芯的雙人使用者。",
      recommendation: "高 CP 夏季被胎：它是完整被胎而非毛毯；怕冷者冬季需另備暖被。",
      warranty: "PChome 24h 台灣新品通路；原頁未列獨立年限保固，個人衛生用品退換依通路規範。",
      tags: ["高 CP 值", "台灣製", "夏季被胎"],
    },
    {
      id: "comforter-ikea-bruksvara-60560475",
      category: "comforter",
      brand: "IKEA",
      model: "605.604.75",
      variantFamily: "BRUKSVARA",
      name: "BRUKSVARA 暖被 150×200 cm（605.604.75）",
      type: "synthetic",
      budget: "value",
      price: 799,
      image: "https://www.ikea.com/us/en/images/products/bruksvara__1180030_pe896184_s5.jpg?f=s",
      url: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/bruksvara-art-60560475",
      label: "IKEA 台灣官方商城",
      specs: [
        "類型：化纖暖被；單人；單件成品",
        "組合內容：暖被 1 件",
        "表布材質：100% 再生聚酯纖維",
        "填充材質：100% 聚酯纖維（至少 90% 再生）",
        "填充比例／蓬鬆度：聚酯 100%；蓬鬆度未標示",
        "適用季節／保暖性：冷氣房至冬季；暖度由官方品名界定，TOG 未標示",
        "尺寸：長 200 x 寬 150 cm",
        "填充重量：0.86 kg",
        "重量：1.41 kg",
        "認證／產地：再生材質比例依 IKEA 原頁；產地原頁未標示",
        "清潔保養：60°C 機洗、最高 80°C 烘乾；不可漂白、熨燙、乾洗",
      ],
      description: "替宿舍或客房添一條好洗的單人暖被，可選這款淺藍色 150×200 公分被芯。表布採再生聚酯纖維，整件可用 60°C 機洗後烘乾。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/bruksvara-art-60560475"],
      pros: ["799 元官方新品", "尺寸與淨重清楚", "60°C 可機洗"],
      cons: ["表布與填充皆為聚酯", "TOG 未標示", "單一暖度"],
      bestFor: "租屋、客房或先從低預算暖被開始的人。",
      recommendation: "入門推薦：適合客房與單人使用；若在意天然觸感改看羊毛、棉或羽絨。",
      warranty: "IKEA 台灣官方新品；依台灣退換貨與品質保證條款，棉被頁未列獨立保固年限。",
      tags: ["高 CP 值", "單人", "可機洗"],
    },
    {
      id: "comforter-ikea-bruksvara-20560477",
      category: "comforter",
      brand: "IKEA",
      model: "205.604.77",
      variantFamily: "BRUKSVARA",
      name: "BRUKSVARA 暖被 200×200 cm（205.604.77）",
      type: "synthetic",
      budget: "value",
      price: 899,
      image: "https://www.ikea.com/us/en/images/products/bruksvara__1180030_pe896184_s5.jpg?f=s",
      url: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/bruksvara-art-20560477",
      label: "IKEA 台灣官方商城",
      specs: [
        "類型：化纖暖被；雙人方形；單件成品",
        "組合內容：暖被 1 件",
        "表布材質：100% 再生聚酯纖維",
        "填充材質：100% 聚酯纖維（至少 90% 再生）",
        "填充比例／蓬鬆度：聚酯 100%；蓬鬆度未標示",
        "適用季節／保暖性：冷氣房至冬季；暖度由官方品名界定，TOG 未標示",
        "尺寸：長 200 x 寬 200 cm",
        "填充重量：1.15 kg",
        "重量：1.85 kg",
        "認證／產地：再生材質比例依 IKEA 原頁；產地原頁未標示",
        "清潔保養：60°C 機洗、最高 80°C 烘乾；不可漂白、熨燙、乾洗",
      ],
      description: "兩人共蓋方形暖被，這款淺藍色雙人被長寬各 200 公分，內含 1.15 公斤聚酯纖維。換季時能直接機洗、烘乾，適合家裡有大容量洗烘設備的人。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/bruksvara-art-20560477"],
      pros: ["不到千元的雙人方形款", "可 60°C 機洗", "exact article 尺寸版"],
      cons: ["聚酯觸感與透氣性需接受", "TOG 未標示", "被套尺寸需核對"],
      bestFor: "已有 200×200 cm 被套、預算優先的雙人使用者。",
      recommendation: "低價雙人候選：先確認被套；不因相同圖片而忽略 article 與尺寸差異。",
      warranty: "IKEA 台灣官方新品；依台灣退換貨與品質保證條款，棉被頁未列獨立保固年限。",
      tags: ["高 CP 值", "雙人方形", "可機洗"],
    },
    {
      id: "comforter-best-tencel-qfav6za9009hy1d",
      retailerRating: {
        "sourceUrl": "https://24h.pchome.com.tw/prod/QFAV6Z-A9009HY1D",
        "value": 4.7,
        "count": 3,
        "checkedAt": "2026-12-26"
      },
      category: "comforter",
      brand: "BEST 貝思特",
      model: "QFAV6Z-A9009HY1D",
      variantFamily: "BEST 天絲保暖被",
      name: "天絲保暖被雙人 180×210 cm（QFAV6Z-A9009HY1D）",
      type: "synthetic",
      budget: "value",
      price: 1112,
      image: "https://img.pchome.com.tw/cs/items/QFAV6ZA9009HY1D/000001_1734342132.jpg",
      url: "https://24h.pchome.com.tw/prod/QFAV6Z-A9009HY1D",
      label: "PChome 24h",
      specs: [
        "類型：天絲混填化纖保暖被；雙人；單件成品",
        "組合內容：保暖被 1 件；另贈收納盒不作商品變體",
        "表布材質：100% 聚酯舒棉布",
        "填充材質：50% 天絲纖維、50% 超細纖維",
        "填充比例／蓬鬆度：天絲 50%／超細纖維 50%；蓬鬆度未標示",
        "適用季節／保暖性：冷氣房至冬季；通路標示蓄熱保暖，未列 TOG／CLO",
        "尺寸：寬 180 x 長 210 cm",
        "填充重量：查不到",
        "重量：約 2.5 kg",
        "認證／產地：BSMI M45409；台灣製",
        "清潔保養：可乾洗；不可水洗、漂白、烘乾或熨燙",
      ],
      description: "冷氣房裡喜歡被子有些分量，可選約 2.5 公斤的雙人保暖被。180×210 公分被芯以等量天絲和超細纖維填充，清潔時需送乾洗。",
      descriptionSources: ["https://24h.pchome.com.tw/prod/QFAV6Z-A9009HY1D"],
      pros: ["台灣製且價格低", "天絲／超細纖維比例明示", "雙人標準尺寸"],
      cons: ["填充重量未獨立標示", "不可水洗", "表布仍為聚酯纖維"],
      bestFor: "希望以低預算取得帶天絲混填與厚實壓感的雙人使用者。",
      recommendation: "高 CP 保暖被：先確認可接受約 2.5 kg 與乾洗保養；贈品不影響本款身分。",
      warranty: "PChome 24h 台灣新品通路；原頁未列獨立年限保固，個人衛生用品退換依通路規範。",
      tags: ["高 CP 值", "台灣製", "天絲混填"],
    },
    {
      id: "comforter-ikea-fjallarnika-30459025",
      category: "comforter",
      brand: "IKEA",
      model: "304.590.25",
      variantFamily: "FJÄLLARNIKA",
      name: "FJÄLLARNIKA 羽毛羽絨暖被 150×200 cm（304.590.25）",
      type: "down",
      budget: "mid",
      price: 1499,
      image: "https://www.ikea.com/us/en/images/products/fjallarnika__0788108_pe763470_s5.jpg?f=s",
      url: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/fjallarnika-art-30459025",
      label: "IKEA 台灣官方商城",
      specs: [
        "類型：羽毛羽絨暖被；單人；單件成品",
        "組合內容：暖被 1 件",
        "表布材質：100% 棉",
        "填充材質：90% 鴨毛、10% 鴨絨",
        "填充比例／蓬鬆度：鴨毛 90%／鴨絨 10%；蓬鬆度未標示",
        "適用季節／保暖性：冷氣房至冬季；暖度由官方品名界定",
        "尺寸：長 200 x 寬 150 cm",
        "填充重量：0.97 kg",
        "重量：1.815 kg",
        "認證／產地：IKEA of Sweden 設計；產地原頁未標示",
        "清潔保養：60°C 機洗，使用約 1/3 洗劑並以 80°C 烘至全乾；不可漂白、熨燙、乾洗",
      ],
      description: "想蓋有厚實感的單人羽毛被，純棉表布內包覆九成鴨毛和一成鴨絨。150×200 公分暖被可用 60°C 機洗，洗後需將內層徹底烘乾。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/fjallarnika-art-30459025"],
      pros: ["100% 棉表布", "羽毛羽絨天然填充", "單人尺寸與淨重完整"],
      cons: ["鴨絨僅 10%", "需烘至全乾避免結團", "對羽毛氣味敏感者需試用"],
      bestFor: "想從棉表布羽毛被入門、不追求高含絨輕量的人。",
      recommendation: "羽毛入門：重視含絨率者改看 FJÄLLBRÄCKA；清洗後務必徹底烘乾。",
      warranty: "IKEA 台灣官方新品；依台灣退換貨與品質保證條款，棉被頁未列獨立保固年限。",
      tags: ["棉表布", "羽毛羽絨", "單人"],
    },
    {
      id: "comforter-ikea-fjallarnika-70459028",
      category: "comforter",
      brand: "IKEA",
      model: "704.590.28",
      variantFamily: "FJÄLLARNIKA",
      name: "FJÄLLARNIKA 羽毛羽絨暖被 200×200 cm（704.590.28）",
      type: "down",
      budget: "mid",
      price: 1999,
      image: "https://www.ikea.com/us/en/images/products/fjallarnika__0788109_pe763469_s5.jpg?f=s",
      url: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/fjallarnika-art-70459028",
      label: "IKEA 台灣官方商城",
      specs: [
        "類型：羽毛羽絨暖被；雙人方形；單件成品",
        "組合內容：暖被 1 件",
        "表布材質：100% 棉",
        "填充材質：90% 鴨毛、10% 鴨絨",
        "填充比例／蓬鬆度：鴨毛 90%／鴨絨 10%；蓬鬆度未標示",
        "適用季節／保暖性：冷氣房至冬季；暖度由官方品名界定",
        "尺寸：長 200 x 寬 200 cm",
        "填充重量：1.29 kg",
        "重量：2.41 kg",
        "認證／產地：IKEA of Sweden 設計；產地原頁未標示",
        "清潔保養：60°C 機洗，使用約 1/3 洗劑並以 80°C 烘至全乾；不可漂白、熨燙、乾洗",
      ],
      description: "200×200 公分方形雙人暖被有純棉表布，內含 1.29 公斤鴨毛與鴨絨，比例為九比一。整件重約 2.41 公斤，適合喜歡厚實被感的兩人。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/fjallarnika-art-70459028"],
      pros: ["棉表布", "雙人方形 exact article", "天然羽毛填充"],
      cons: ["2.41 kg 不屬輕量", "含絨率低", "清洗後需足量烘乾"],
      bestFor: "偏好棉表布、已有方形被套且能接受羽毛重量的雙人使用者。",
      recommendation: "雙人羽毛候選：先核對被套與烘衣設備；高含絨輕量需求改選其他款。",
      warranty: "IKEA 台灣官方新品；依台灣退換貨與品質保證條款，棉被頁未列獨立保固年限。",
      tags: ["棉表布", "羽毛羽絨", "雙人方形"],
    },
    {
      id: "comforter-shikoku-washable-debclla900jcc6a",
      category: "comforter",
      brand: "四國纖維",
      model: "DEBCLL-A900JCC6A",
      variantFamily: "四國纖維 可水洗好眠四季被",
      name: "可水洗好眠四季被雙人 180×210 cm（DEBCLL-A900JCC6A）",
      type: "synthetic",
      budget: "mid",
      price: 5856,
      image: "https://img.pchome.com.tw/cs/items/DEBCLLA900JCC6A/000001_1760426506.jpg",
      url: "https://24h.pchome.com.tw/prod/DEBCLL-A900JCC6A",
      label: "PChome 24h",
      specs: [
        "類型：吸濕速乾化纖四季被；雙人；單件成品",
        "組合內容：四季被 1 件",
        "表布材質：樹脂纖維 85%、棉 15%（SEK 加工）",
        "填充材質：100% 樹脂纖維（duo 吸濕速乾纖維）",
        "填充比例／蓬鬆度：樹脂纖維 100%；蓬鬆度未標示",
        "適用季節／保暖性：四季；三種官方厚薄中本頁為中棉 0.8 kg 版本",
        "尺寸：寬 180 x 長 210 cm",
        "填充重量：0.8 kg",
        "重量：約 1.7 kg",
        "認證／產地：BSMI M54789、SEK 加工；日本製",
        "清潔保養：放入合適洗衣袋，以 40°C 以下輕柔機洗；不可烘乾",
      ],
      description: "夜裡常流汗，這款 180×210 公分雙人四季被填入 800 公克吸濕速乾纖維。裝進合適的洗衣袋可用 40°C 以下柔洗，洗後需留空間晾乾。",
      descriptionSources: ["https://24h.pchome.com.tw/prod/DEBCLL-A900JCC6A"],
      pros: ["填充與整件重量分列", "日本製、SEK 加工", "可低溫輕柔機洗"],
      cons: ["價格高於多數化纖四季被", "不可烘乾", "洗衣機建議 8–10 kg 以上"],
      bestFor: "希望四季使用、重視抗菌消臭與可機洗的雙人家庭。",
      recommendation: "四季推薦：本頁是中棉 0.8 kg 的獨立商品，不以同系列其他厚薄另增款。",
      warranty: "PChome 24h 台灣新品、鈴木太太公司貨；原頁未列獨立年限保固，售後依通路與代理商規範。",
      tags: ["四季推薦", "日本製", "可機洗"],
    },
    {
      id: "comforter-ikea-fjallbracka-70537385",
      category: "comforter",
      brand: "IKEA",
      model: "705.373.85",
      variantFamily: "FJÄLLBRÄCKA",
      name: "FJÄLLBRÄCKA 再生羽絨暖被 150×200 cm（705.373.85）",
      type: "down",
      budget: "mid",
      price: 2999,
      image: "https://www.ikea.com/us/en/images/products/fjallbracka__0788248_pe763542_s5.jpg?f=s",
      url: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/fjallbracka-art-70537385",
      label: "IKEA 台灣官方商城",
      specs: [
        "類型：再生水禽羽絨羽毛暖被；單人；單件成品",
        "組合內容：暖被 1 件",
        "表布材質：100% 棉",
        "填充材質：60% 再生水禽羽絨、40% 再生水禽羽毛",
        "填充比例／蓬鬆度：羽絨 60%／羽毛 40%；蓬鬆度未標示",
        "適用季節／保暖性：冷氣房至冬季；暖度由官方品名界定",
        "尺寸：長 200 x 寬 150 cm",
        "填充重量：0.5 kg",
        "重量：1.565 kg",
        "認證／產地：再生水禽填充、IKEA of Sweden 設計；產地原頁未標示",
        "清潔保養：60°C 機洗，使用約 1/3 洗劑並以 80°C 烘至全乾；不可漂白、熨燙、乾洗",
      ],
      description: "不喜歡單人暖被壓在身上太沉，這件 150×200 公分被子整體約重 1.57 公斤。純棉布內填入六成再生水禽羽絨與四成再生羽毛。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/fjallbracka-art-70537385"],
      pros: ["60% 羽絨", "100% 棉表布", "相對較輕"],
      cons: ["使用再生水禽填充，接受度因人而異", "蓬鬆度未標示", "需徹底烘乾"],
      bestFor: "重視含絨率與較輕重量、接受再生填充的單人使用者。",
      recommendation: "含絨率優先候選：仍需確認對羽絨氣味與再生材料接受度。",
      warranty: "IKEA 台灣官方新品；依台灣退換貨與品質保證條款，棉被頁未列獨立保固年限。",
      tags: ["60% 羽絨", "棉表布", "單人"],
    },
    {
      id: "comforter-ikea-fjallbracka-10537388",
      category: "comforter",
      brand: "IKEA",
      model: "105.373.88",
      variantFamily: "FJÄLLBRÄCKA",
      name: "FJÄLLBRÄCKA 再生羽絨暖被 200×200 cm（105.373.88）",
      type: "down",
      budget: "premium",
      price: 3799,
      image: "https://www.ikea.com/us/en/images/products/fjallbracka__0788249_pe763541_s5.jpg?f=s",
      url: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/fjallbracka-art-10537388",
      label: "IKEA 台灣官方商城",
      specs: [
        "類型：再生水禽羽絨羽毛暖被；雙人方形；單件成品",
        "組合內容：暖被 1 件",
        "表布材質：100% 棉",
        "填充材質：60% 再生水禽羽絨、40% 再生水禽羽毛",
        "填充比例／蓬鬆度：羽絨 60%／羽毛 40%；蓬鬆度未標示",
        "適用季節／保暖性：冷氣房至冬季；7.5 TOG",
        "尺寸：長 200 x 寬 200 cm",
        "填充重量：0.67 kg",
        "重量：2.055 kg",
        "認證／產地：再生水禽填充、IKEA of Sweden 設計；產地原頁未標示",
        "清潔保養：60°C 機洗，使用約 1/3 洗劑並以 80°C 烘至全乾；不可漂白、熨燙、乾洗",
      ],
      description: "冷氣房裡想共蓋一床蓬鬆的方形被，這件 200×200 公分雙人暖被的保暖度為 7.5 TOG。純棉表布內有 670 公克再生水禽羽絨與羽毛。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/fjallbracka-art-10537388"],
      pros: ["60% 羽絨與 7.5 TOG", "棉表布", "官方雙人方形尺寸"],
      cons: ["被套相容性需核對", "蓬鬆度未標示", "再生填充偏好因人而異"],
      bestFor: "使用 200×200 cm 被套、重視含絨率的雙人使用者。",
      recommendation: "雙人羽絨推薦：以 7.5 TOG 評估室溫，不把單人版價格或證據套用。",
      warranty: "IKEA 台灣官方新品；依台灣退換貨與品質保證條款，棉被頁未列獨立保固年限。",
      tags: ["60% 羽絨", "7.5 TOG", "雙人方形"],
    },
    {
      id: "comforter-3m-nz370-m",
      category: "comforter",
      brand: "3M",
      model: "NZ370-M",
      variantFamily: "3M 新2代發熱纖維暖冬被 NZ370",
      name: "新2代發熱纖維暖冬被標準雙人 180×210 cm（NZ370-M）",
      type: "synthetic",
      budget: "premium",
      price: 8490,
      image: "https://img.91app.com/webapi/imagesV3/Original/SalePage/4612154/0/639155856355200000?v=1",
      url: "https://shop.3m.com.tw/SalePage/Index/4612154",
      label: "3M 台灣官方旗艦店",
      specs: [
        "類型：發熱纖維暖冬被；標準雙人；單件成品",
        "組合內容：暖冬被 1 件",
        "表布材質：100% 棉",
        "填充材質：100% 聚酯纖維（含吸濕發熱纖維）",
        "填充比例／蓬鬆度：聚酯 100%；蓬鬆度未標示",
        "適用季節／保暖性：冬季；CLO 6，官方標示適用室溫 18–24°C",
        "尺寸：寬 180 x 長 210 cm",
        "填充重量：查不到",
        "重量：約 2.49 kg",
        "認證／產地：3M ID 7100134151、UPC 4710367436225、BSMI M34661；台灣製",
        "清潔保養：建議 20 kg 以上洗衣機水洗；60°C 以下低溫烘乾，依官方洗標操作",
      ],
      description: "標準雙人床換冬被，這件 180×210 公分被芯以純棉包覆含吸濕發熱纖維的聚酯填充物。可水洗及低溫烘乾，原廠建議使用容量至少 20 公斤的洗衣機。",
      descriptionSources: ["https://shop.3m.com.tw/SalePage/Index/4612154"],
      pros: ["台灣官方旗艦店 exact 型號", "CLO 6 與適用室溫明示", "可水洗、低溫烘乾"],
      cons: ["售價較高", "填充重量查不到", "建議使用 20 kg 以上洗衣機"],
      bestFor: "冬季怕冷、重視可清洗與台灣官方售後的雙人家庭。",
      recommendation: "冬季保暖推薦：依 18–24°C 官方條件評估，不把同系列 NZ250／NZ500 當額外款計數。",
      warranty: "3M 台灣官方旗艦店新品；可由台灣官方商城與客服處理售後，頁面未列獨立年限保固。",
      tags: ["冬季保暖推薦", "CLO 6", "台灣官方"],
    },
    {
      id: "comforter-muji-jaap6a6s",
      category: "comforter",
      brand: "MUJI",
      model: "JAAP6A6S",
      variantFamily: "MUJI 防蟎羽毛薄被",
      name: "防蟎羽毛薄被 S 150×210 cm（JAAP6A6S／11617453）",
      type: "down",
      budget: "premium",
      price: 3590,
      image: "https://img.91app.com/webapi/imagesV3/Original/SalePage/11617453/0/639205154099200000?v=1",
      url: "https://shop.muji.tw/SalePage/Index/11617453",
      label: "MUJI 台灣官方商城",
      specs: [
        "類型：羽絨羽毛薄被；S 單人；單件成品",
        "組合內容：薄被 1 件",
        "表布材質：100% 聚酯纖維",
        "填充材質：80% 羽絨、20% 羽毛",
        "填充比例／蓬鬆度：羽絨 80%／羽毛 20%；蓬鬆度未標示",
        "適用季節／保暖性：春秋、冷氣房與換季；官方定義為薄被",
        "尺寸：長 210 x 寬 150 cm",
        "填充重量：0.2 kg",
        "重量：0.77 kg",
        "認證／產地：防蟎標示；印尼製",
        "清潔保養：建議加被套並通風陰乾；局部或專業清潔依官方洗標，不以高濕環境久置",
      ],
      description: "春秋換季想蓋輕一點，這件 150×210 公分單人防蟎薄被整體約 770 公克。內含八成羽絨、兩成羽毛，平常套上被套並定期通風陰乾。",
      descriptionSources: ["https://shop.muji.tw/SalePage/Index/11617453"],
      pros: ["80% 羽絨", "0.77 kg 輕量", "MUJI 台灣官方 exact SKU"],
      cons: ["表布為聚酯", "填充僅 0.2 kg", "不適合極冷室溫"],
      bestFor: "怕重、冷氣房與換季使用的單人使用者。",
      recommendation: "換季推薦：把它當薄被而非冬被；怕冷者另搭較高填充款。",
      warranty: "MUJI 台灣官方商城新品；原頁未列獨立年限保固，拆封寢具退換依台灣商城規範。",
      tags: ["換季推薦", "80% 羽絨", "輕量", "單人"],
    },
    {
      id: "comforter-muji-jaap9a6s",
      category: "comforter",
      brand: "MUJI",
      model: "JAAP9A6S",
      variantFamily: "MUJI 防蟎羽毛薄被",
      name: "防蟎羽毛薄被 Q 210×210 cm（JAAP9A6S／11617456）",
      type: "down",
      budget: "premium",
      price: 4590,
      image: "https://img.91app.com/webapi/imagesV3/Original/SalePage/11617456/0/639205154094530000?v=1",
      url: "https://shop.muji.tw/SalePage/Index/11617456",
      label: "MUJI 台灣官方商城",
      specs: [
        "類型：羽絨羽毛薄被；Q 方形；單件成品",
        "組合內容：薄被 1 件",
        "表布材質：100% 聚酯纖維",
        "填充材質：80% 羽絨、20% 羽毛",
        "填充比例／蓬鬆度：羽絨 80%／羽毛 20%；蓬鬆度未標示",
        "適用季節／保暖性：春秋、冷氣房與換季；官方定義為薄被",
        "尺寸：長 210 x 寬 210 cm",
        "填充重量：0.28 kg",
        "重量：1.07 kg",
        "認證／產地：防蟎標示；印尼製",
        "清潔保養：建議加被套並通風陰乾；局部或專業清潔依官方洗標，不以高濕環境久置",
      ],
      description: "兩人夏夜共用 210×210 公分方形被套，可搭 Q 號防蟎薄被。填充物共 280 公克，八成為羽絨、兩成為灰鴨羽毛，整件重約 1.07 公斤。",
      descriptionSources: ["https://www.books.com.tw/products/N001925039"],
      pros: ["80% 羽絨", "方形大尺寸仍僅 1.07 kg", "exact SKU 可回查"],
      cons: ["Q 被套尺寸需確認", "薄被不適合寒冬", "聚酯表布"],
      bestFor: "偏好輕量方形被芯、冷氣房或換季使用的人。",
      recommendation: "換季方形款：先確認 210×210 cm 被套，冬季怕冷者不要單用。",
      warranty: "MUJI 台灣官方商城新品；原頁未列獨立年限保固，拆封寢具退換依台灣商城規範。",
      tags: ["換季推薦", "80% 羽絨", "方形"],
    },
    {
      id: "comforter-muji-jabg2a6a",
      category: "comforter",
      brand: "MUJI",
      model: "JABG2A6A",
      variantFamily: "MUJI 再生聚酯混纖維厚手棉被",
      name: "再生聚酯混纖維厚手棉被 SD 170×210 cm（JABG2A6A／12072381）",
      type: "synthetic",
      budget: "premium",
      price: 3990,
      image: "https://img.91app.com/webapi/imagesV3/Original/SalePage/12072381/0/639227643199700000?v=1",
      url: "https://shop.muji.tw/SalePage/Index/12072381",
      label: "MUJI 台灣官方商城",
      specs: [
        "類型：厚手化纖被；SD；單件成品",
        "組合內容：被芯 1 件",
        "表布材質：55% 再生聚酯纖維、45% 萊賽爾纖維",
        "填充材質：100% 聚酯纖維（其中 50% 再生）",
        "填充比例／蓬鬆度：聚酯 100%；蓬鬆度未標示",
        "適用季節／保暖性：厚手保暖被；原頁未給 TOG 或溫度範圍",
        "尺寸：長 210 x 寬 170 cm",
        "填充重量：1.5 kg",
        "重量：2.5 kg",
        "認證／產地：填充含 50% 再生聚酯；中國製",
        "清潔保養：污垢以沾稀釋洗劑的毛巾局部輕拍，濕毛巾拭去洗劑並晾乾；使用外罩並定期通風陰乾；不據此宣稱整件可水洗",
      ],
      description: "一個人睡覺常翻身，寬 170、長 210 公分的單人加大厚被可多留些側邊空間。防蟎表布混紡萊賽爾，內層填充 1.5 公斤聚酯纖維。",
      descriptionSources: ["https://shop.muji.tw/SalePage/Index/12072381"],
      pros: ["SD 台灣常見尺寸", "表布含 45% 萊賽爾", "填充與整件重量清楚"],
      cons: ["整件 2.5 kg", "填充仍為聚酯", "須使用外罩並局部清潔"],
      bestFor: "需要 SD 尺寸、偏好化纖填充且可配合外罩與局部清潔的人。",
      recommendation: "厚手化纖候選：先確認被套尺寸與整件重量；依官方指引局部清潔，定期通風陰乾，不把局部濕拭當成整件可水洗。",
      warranty: "MUJI 台灣官方商城新品；原頁未列獨立年限保固，拆封寢具退換依台灣商城規範。",
      tags: ["冬季保暖推薦", "SD", "萊賽爾混紡"],
    },
    {
      id: "comforter-muji-jabg3a6a",
      category: "comforter",
      brand: "MUJI",
      model: "JABG3A6A",
      variantFamily: "MUJI 再生聚酯混纖維厚手棉被",
      name: "再生聚酯混纖維厚手棉被 D 190×210 cm（JABG3A6A／12072382）",
      type: "synthetic",
      budget: "premium",
      price: 4290,
      image: "https://img.91app.com/webapi/imagesV3/Original/SalePage/12072382/0/639227643199700000?v=1",
      url: "https://shop.muji.tw/SalePage/Index/12072382",
      label: "MUJI 台灣官方商城",
      specs: [
        "類型：厚手化纖被；D；單件成品",
        "組合內容：被芯 1 件",
        "表布材質：55% 再生聚酯纖維、45% 萊賽爾纖維",
        "填充材質：100% 聚酯纖維（其中 50% 再生）",
        "填充比例／蓬鬆度：聚酯 100%；蓬鬆度未標示",
        "適用季節／保暖性：厚手保暖被；原頁未給 TOG 或溫度範圍",
        "尺寸：長 210 x 寬 190 cm",
        "填充重量：1.7 kg",
        "重量：2.8 kg",
        "認證／產地：填充含 50% 再生聚酯；中國製",
        "清潔保養：污垢以沾稀釋洗劑的毛巾局部輕拍，濕毛巾拭去洗劑並晾乾；使用外罩並定期通風陰乾；不據此宣稱整件可水洗",
      ],
      description: "偏愛厚實被感的兩人，可搭配 190×210 公分雙人被套使用。這件厚被有聚酯和萊賽爾混紡的防蟎表布，內層以 1.7 公斤聚酯纖維保暖。",
      descriptionSources: ["https://shop.muji.tw/SalePage/Index/12072382"],
      pros: ["D 尺寸", "萊賽爾混紡表布", "50% 再生聚酯填充"],
      cons: ["2.8 kg 偏重", "TOG 未標示", "須使用外罩並局部清潔"],
      bestFor: "需要 D 尺寸、偏好化纖填充且可配合外罩與局部清潔的人。",
      recommendation: "厚手化纖候選：先確認被套尺寸與整件重量；依官方指引局部清潔，定期通風陰乾，不把局部濕拭當成整件可水洗。",
      warranty: "MUJI 台灣官方商城新品；原頁未列獨立年限保固，拆封寢具退換依台灣商城規範。",
      tags: ["冬季保暖推薦", "D", "萊賽爾混紡"],
    },
    {
      id: "comforter-hola-wool-016788504",
      category: "comforter",
      brand: "HOLA",
      model: "016788504",
      variantFamily: "HOLA 100%可水洗法國羊毛防蟎冬被",
      name: "100%可水洗法國羊毛防蟎冬被單人（016788504）",
      type: "wool",
      budget: "mid",
      price: 1980,
      priceConfidence: "2026-11-01 人工核對同型號、同版本原商品頁或官方SKU API公開報價；供貨、優惠與交期見註記。",
      priceNote: "2026-11-01 momo選定貨號016788504原主商品限時折後1980元，折前2180；11/01–11/13每滿1000折100、單件達標，未扣券／點數。",
      image: "https://pcm.trplus.com.tw/1000x1000/sys-master/productImages/h0d/hc5/12330913562654/000000000016788504-gallery-01-20241029161043307.jpg",
      url: "https://www.momoshop.com.tw/TP/TP0006553/goodsDetail/TP00065530008497",
      label: "momo HOLA 官方店",
      specs: [
        "類型：羊毛冬被；單人；完整被芯",
        "組合內容：冬被 1 件",
        "表布材質：100% 聚酯纖維",
        "填充材質：100% 法國羊毛",
        "填充比例／蓬鬆度：羊毛 100%；蓬鬆度不適用",
        "適用季節／保暖性：冬季；原頁建議約 16–18°C 室溫",
        "尺寸：長 210 x 寬 150 x 高 1 cm",
        "填充重量：1.1 kg",
        "重量：2 kg",
        "認證／產地：Woolmark Pure New Wool、TTRI 物理防蟎；中國製",
        "清潔保養：低溫柔洗或專業乾洗；不可漂白、烘乾、熨燙",
      ],
      description: "冬夜想各蓋一條被子，可用 150×210 公分單人防蟎冬被。每件填充 1.1 公斤經防縮處理的法國羊毛，可低溫柔洗，收納時避免真空壓縮。",
      descriptionSources: ["https://www.hola.com.tw/p/016788504"],
      pros: ["100% 法國羊毛", "單人尺寸完整證據", "可低溫柔洗標示"],
      cons: ["聚酯表布", "2 kg 有壓感", "不可烘乾"],
      bestFor: "單人冬季、偏好羊毛溫度調節與台灣售後者。",
      recommendation: "單人羊毛推薦：不可把雙人版重量套用；低溫柔洗後需充分平整陰乾。",
      warranty: "HOLA 台灣官方店新品，可由台灣客服協助；原頁未列獨立年限保固，拆封寢具退換限制依通路規範。",
      tags: ["冬季保暖推薦", "羊毛", "單人"],
    },
    {
      id: "comforter-hola-down-014301109",
      category: "comforter",
      brand: "HOLA",
      model: "014301109",
      variantFamily: "HOLA 90/10可水洗長效防蟎羽絨薄被",
      name: "90/10可水洗長效防蟎羽絨薄被單人（014301109）",
      type: "down",
      budget: "mid",
      price: 3380,
      priceConfidence: "2026-11-01 人工核對同型號、同版本原商品頁或官方SKU API公開報價；供貨、優惠與交期見註記。",
      priceNote: "2026-11-01 momo選定貨號014301109原主商品限時折後3380元，折前3680；11/01–11/13每滿1000折100、單件達標，直接購買可見，未扣券／點數。",
      image: "https://pcm.trplus.com.tw/1000x1000/sys-master/productImages/h9a/hbb/12614174539806/000000000014301109-gallery-01-20251117160520149.jpg",
      url: "https://www.momoshop.com.tw/TP/TP0006553/goodsDetail/TP00065530004585",
      label: "momo HOLA 官方店",
      specs: [
        "類型：羽絨薄被；單人；單件成品",
        "組合內容：薄被 1 件",
        "表布材質：100% 棉",
        "填充材質：90% 羽絨、10% 羽毛",
        "填充比例／蓬鬆度：羽絨 90%／羽毛 10%；720 FP",
        "適用季節／保暖性：冷氣房與換季；原頁建議約 22–24°C 室溫",
        "尺寸：長 210 x 寬 150 x 高 0.5 cm",
        "填充重量：0.3 kg",
        "重量：1.35 kg",
        "認證／產地：TTRI 防蟎與防竄絨測試；中國製",
        "清潔保養：低溫柔洗或專業乾洗、低溫烘乾；不可漂白、熨燙",
      ],
      description: "冷氣房裡怕肩膀著涼，可蓋 150×210 公分單人防蟎羽絨薄被。九成羽絨搭一成羽毛，方格車縫讓填充物分布均勻，換季可水洗。",
      descriptionSources: ["https://www.hola.com.tw/p/014301109"],
      pros: ["90% 羽絨與 720 FP", "棉表布", "防蟎與防竄絨測試"],
      cons: ["薄被不適合寒冬", "填充僅 0.3 kg", "需小心清潔與乾燥"],
      bestFor: "冷氣房、換季、想要較高含絨率但不需厚冬被的人。",
      recommendation: "冷氣房推薦：室溫低於來源建議範圍時另加保暖層，不把冬被證據套用。",
      warranty: "HOLA 台灣官方店新品，可由台灣客服協助；原頁未列獨立年限保固，拆封寢具退換限制依通路規範。",
      tags: ["換季推薦", "90% 羽絨", "720 FP", "單人"],
    },
    {
      id: "comforter-hola-down-014381508",
      category: "comforter",
      brand: "HOLA",
      model: "014381508",
      variantFamily: "HOLA 90/10可水洗長效防蟎羽絨冬被",
      name: "90/10可水洗長效防蟎羽絨冬被加大（014381508）",
      type: "down",
      budget: "premium",
      price: 9980,
      priceConfidence: "2026-11-01 人工核對同型號、同版本原商品頁或官方SKU API公開報價；供貨、優惠與交期見註記。",
      priceNote: "2026-11-01 momo選定貨號014381508原主商品限時折後9980元，折前10980；11/01–11/13每滿1000折100、單件達標，直接購買可見，未扣券／點數。",
      image: "https://pcm.trplus.com.tw/1000x1000/sys-master/productImages/h2b/hb0/12330816569374/000000000014381508-gallery-01-20241029155518623.jpg",
      url: "https://www.momoshop.com.tw/TP/TP0006553/goodsDetail/TP00065530008377",
      label: "momo HOLA 官方店",
      specs: [
        "類型：羽絨冬被；加大；單件成品",
        "組合內容：冬被 1 件",
        "表布材質：100% 棉",
        "填充材質：90% 羽絨、10% 羽毛",
        "填充比例／蓬鬆度：羽絨 90%／羽毛 10%；頁面同時標示 850 FP 與 650 FP，未擇一推定",
        "適用季節／保暖性：寒冷冬季；原頁建議約 12–14°C 室溫",
        "尺寸：長 240 x 寬 210 x 高 2 cm",
        "填充重量：查不到",
        "重量：2.98 kg",
        "認證／產地：OEKO-TEX Standard 100、RDS／DOWNPASS、TTRI、BV、IDFL；中國製",
        "清潔保養：40°C 柔洗或專業乾洗、低溫烘乾；不可漂白、熨燙",
      ],
      description: "冬天兩人容易拉扯被角，210×240 公分的加大防蟎冬被能多留些覆蓋空間。純棉表布內填充九成羽絨與一成羽毛，可單獨柔洗、低溫烘乾。",
      descriptionSources: ["https://www.hola.com.tw/p/014381508"],
      pros: ["90% 羽絨與多項認證", "加大冬季尺寸", "12–14°C 保暖情境明示"],
      cons: ["填充重量來源單位明顯異常", "蓬鬆度兩處互相衝突", "整件 2.98 kg 且價格高"],
      bestFor: "需要加大厚冬被、願意先向官方確認蓬鬆度與填充重量的人。",
      recommendation: "冬季旗艦候選：下單前請 HOLA 以書面確認填充重量與 FP；本站不把頁面錯字改成推定值。",
      warranty: "HOLA 台灣官方店新品，可由台灣客服協助；原頁未列獨立年限保固，規格衝突宜於下單前書面確認。",
      tags: ["冬季保暖推薦", "90% 羽絨", "加大", "規格待確認"],
    },
    {
      id: "comforter-hola-real-014408625",
      category: "comforter",
      brand: "HOLA",
      model: "014408625",
      variantFamily: "HOLA REAL科技蠶絲防蟎冬被",
      name: "REAL極親膚科技蠶絲防蟎冬被雙人（014408625）",
      type: "synthetic",
      budget: "mid",
      price: 1380,
      priceConfidence: "2026-11-01 人工核對同型號、同版本原商品頁或官方SKU API公開報價；供貨、優惠與交期見註記。",
      priceNote: "2026-11-01 momo選定貨號014408625原主商品限時折後1380元，折前1480；11/01–11/13每滿1000折100、單件達標，未用相關加大款價格。",
      image: "https://pcm.trplus.com.tw/1000x1000/sys-master/productImages/h04/hf4/12614222839838/000000000014408625-gallery-01-20251117160703567.jpg",
      url: "https://www.momoshop.com.tw/TP/TP0006553/goodsDetail/TP00065530010853",
      label: "momo HOLA 官方店",
      specs: [
        "類型：化纖冬被；雙人；官方品名使用科技蠶絲",
        "組合內容：冬被 1 件",
        "表布材質：100% 再生聚酯纖維",
        "填充材質：100% 再生聚酯纖維，非天然蠶絲",
        "填充比例／蓬鬆度：再生聚酯 100%；蓬鬆度未標示",
        "適用季節／保暖性：冬季；原頁建議約 20–22°C 室溫",
        "尺寸：長 213 x 寬 183 x 高 5.5 cm",
        "填充重量：1.35 kg",
        "重量：2.36 kg",
        "認證／產地：GRS 再生填充、Greenfirst、TTRI／BV／CNS 15290；中國製",
        "清潔保養：40°C 極柔洗、低溫烘乾；不可乾洗、熨燙、漂白",
      ],
      description: "喜歡蠶絲般的柔軟手感又想用化纖被，這款 183×213 公分雙人防蟎冬被以再生聚酯纖維填充。表面採雙面針織布，還可用子母扣加接另一件被子。",
      descriptionSources: ["https://www.hola.com.tw/p/014408625"],
      pros: ["雙人 183×213 cm", "再生聚酯與多項測試", "填充／整件重量完整"],
      cons: ["不是天然蠶絲", "2.36 kg", "市售名稱可能造成材質誤解"],
      bestFor: "接受化纖、重視防蟎與可柔洗的雙人冬被使用者。",
      recommendation: "材質透明推薦：只按聚酯冬被比較；若要天然蠶絲請改選 silk 型態。",
      warranty: "HOLA 台灣官方店新品，可由台灣客服協助；原頁未列獨立年限保固，拆封寢具退換限制依通路規範。",
      tags: ["化纖", "雙人", "GRS", "材質透明"],
    },
    {
      id: "comforter-tanaka-silk-deatiwa900ayfmu",
      retailerRating: {
        "sourceUrl": "https://24h.pchome.com.tw/prod/DEATIW-A900AYFMU",
        "value": 5,
        "count": 5,
        "checkedAt": "2026-12-26"
      },
      category: "comforter",
      brand: "田中保暖試驗所",
      model: "DEATIW-A900AYFMU",
      variantFamily: "田中保暖試驗所100%長纖蠶絲被",
      name: "100%長纖蠶絲夏被 3台斤 180×210 cm（DEATIW-A900AYFMU）",
      type: "silk",
      budget: "premium",
      price: 4674,
      image: "https://img.pchome.com.tw/cs/items/DEATIWA900AYFMU/000001_1706166136.jpg",
      url: "https://24h.pchome.com.tw/prod/DEATIW-A900AYFMU",
      label: "PChome 24h",
      specs: [
        "類型：天然蠶絲夏被；雙人；單件成品",
        "組合內容：蠶絲被 1 件",
        "表布材質：240 織、60 支、100% 棉",
        "填充材質：100% 天然長纖蠶絲",
        "填充比例／蓬鬆度：蠶絲 100%；蓬鬆度不適用",
        "適用季節／保暖性：夏季冷氣房與換季；通路定義 3 台斤夏被",
        "尺寸：長 210 x 寬 180 cm",
        "填充重量：查不到",
        "重量：約 1.8 kg",
        "認證／產地：BSMI M54132；台灣製",
        "清潔保養：不可水洗、乾洗、漂白、烘乾或熨燙；通風日曬保養",
      ],
      description: "夏天吹冷氣時想蓋天然蠶絲被，這款雙人夏被以純棉表布包覆純長纖蠶絲。尺寸為 180×210 公分，為 3 台斤款，平日靠通風日曬保養。",
      descriptionSources: ["https://24h.pchome.com.tw/prod/DEATIW-A900AYFMU"],
      pros: ["100% 長纖蠶絲", "棉表布", "台灣製與 BSMI"],
      cons: ["不可水洗或乾洗", "填充重量未獨立標示", "需防潮與妥善通風"],
      bestFor: "偏好天然蠶絲觸感、可接受細緻保養的冷氣房使用者。",
      recommendation: "天然絲被入門：重量是通路商品重量而非已證實填充量；不可自行送洗。",
      warranty: "PChome 24h 台灣新品通路；原頁未列獨立年限保固，天然蠶絲寢具退換與清潔責任依頁面。",
      tags: ["天然蠶絲", "台灣製", "夏季冷氣房"],
    },
    {
      id: "comforter-shikoku-sofair-deatgma900hqsfg",
      category: "comforter",
      brand: "四國纖維",
      model: "DEATGM-A900HQSFG",
      variantFamily: "四國纖維 SOFAIR WARM 無重力空氣暖被",
      name: "SOFAIR WARM 無重力空氣暖被雙人 190×210 cm（DEATGM-A900HQSFG）",
      type: "synthetic",
      budget: "premium",
      price: 9341,
      image: "https://img.pchome.com.tw/cs/items/DEATGMA900HQSFG/000001_1724216576.jpg",
      url: "https://24h.pchome.com.tw/prod/DEATGM-A900HQSFG",
      label: "PChome 24h",
      specs: [
        "類型：機能化纖冬被；雙人；單件成品",
        "組合內容：空氣暖被 1 件",
        "表布材質：100% 聚酯纖維；上層內裏含特殊鋁膜纖維布",
        "填充材質：70% 聚酯纖維、30% SUNBURNER® 合成纖維",
        "填充比例／蓬鬆度：聚酯 70%／SUNBURNER® 30%；蓬鬆度未標示",
        "適用季節／保暖性：冬季；通路測試被內溫度提升約 4.9°C",
        "尺寸：寬 190 x 長 210 cm",
        "填充重量：1.5 kg",
        "重量：約 1.9 kg",
        "認證／產地：表布中國加工、產品日本製；鈴木太太公司貨",
        "清潔保養：可水洗、機洗；依商品洗標並充分晾乾，不以包裝資訊代替本體規格",
      ],
      description: "雙人房想找能整件機洗的冬被，這款 190×210 公分空氣暖被內襯鋁膜纖維布。立體車格固定 1.5 公斤化纖填充物，減少洗後被芯移位。",
      descriptionSources: ["https://loveiizakka.com/product/85969eb7-fa0f-489f-b253-c834222ee153"],
      pros: ["填充與整件重量完整", "日本製、可機洗", "通路提供 4.9°C 測試值"],
      cons: ["價格高", "表布與填充皆以化纖為主", "測試升溫值不等同所有室況"],
      bestFor: "冬季怕冷、想在較輕整件重量下取得蓄熱機能的雙人使用者。",
      recommendation: "冬季保暖推薦：4.9°C 為通路測試條件，不跨款當絕對排名；本家族只收此一 SKU。",
      warranty: "PChome 24h 台灣新品、鈴木太太公司貨；原頁未列獨立年限保固，售後依通路與代理商規範。",
      tags: ["冬季保暖推薦", "日本製", "蓄熱機能"],
    },
    {
      id: "comforter-tonia-graphene-debcb6a900gropd",
      category: "comforter",
      brand: "Tonia Nicole 東妮寢飾",
      model: "DEBCB6-A900GROPD",
      variantFamily: "Tonia Nicole 英威達抗菌七孔石墨烯冬被",
      name: "英威達抗菌七孔石墨烯冬被雙人 180×210 cm（DEBCB6-A900GROPD）",
      type: "synthetic",
      budget: "premium",
      price: 4980,
      image: "https://img.pchome.com.tw/cs/items/DEBCB6A900GROPD/000001_1733117996.jpg",
      url: "https://24h.pchome.com.tw/prod/DEBCB6-A900GROPD",
      label: "PChome 24h",
      specs: [
        "類型：化纖七孔石墨烯冬被；雙人；單件成品",
        "組合內容：冬被 1 件",
        "表布材質：100% 棉",
        "填充材質：100% 聚酯纖維（50% 英威達七孔纖維、50% 石墨烯纖維）",
        "填充比例／蓬鬆度：英威達七孔纖維 50%／石墨烯纖維 50%；蓬鬆度未標示",
        "適用季節／保暖性：冬季；通路實測一分鐘升溫 9.6°C",
        "尺寸：寬 180 x 長 210 cm",
        "填充重量：查不到",
        "重量：約 2.8 kg",
        "認證／產地：BSMI M36964；台灣製",
        "清潔保養：商品頁未明示洗滌程序；使用前依實品洗標，勿以同系列資料推定",
      ],
      description: "冬天偏好厚實的被子，可用 180×210 公分雙人冬被。純棉表布內以英威達七孔纖維和石墨烯纖維各半填充，整件約重 2.8 公斤。",
      descriptionSources: ["https://24h.pchome.com.tw/prod/DEBCB6-A900GROPD"],
      pros: ["台灣製、BSMI 可回查", "填充比例清楚", "棉表布"],
      cons: ["填充重量查不到", "整件 2.8 kg 有壓感", "清潔程序未在商品頁標示"],
      bestFor: "冬季怕冷、偏好棉表布與較厚實壓感的雙人使用者。",
      recommendation: "冬季保暖候選：9.6°C 是通路測試描述；下水前必須以實品洗標為準。",
      warranty: "PChome 24h 台灣新品通路；原頁未列獨立年限保固，個人衛生用品退換依通路規範。",
      tags: ["冬季保暖推薦", "台灣製", "石墨烯纖維"],
    },
    {
      id: "comforter-belle-vie-wool-deatiba900c15jx",
      category: "comforter",
      brand: "BELLE VIE",
      model: "DEATIB-A900C15JX",
      variantFamily: "BELLE VIE 澳洲純羊毛被",
      name: "澳洲純羊毛被單人 135×195 cm（DEATIB-A900C15JX）",
      type: "wool",
      budget: "value",
      price: 1312,
      image: "https://img.pchome.com.tw/cs/items/DEATIBA900C15JX/000001_1637827645.jpg",
      url: "https://24h.pchome.com.tw/prod/DEATIB-A900C15JX",
      label: "PChome 24h",
      specs: [
        "類型：羊毛被；單人；單件成品",
        "組合內容：羊毛被 1 件",
        "表布材質：聚酯纖維",
        "填充材質：100% 澳洲小羊毛",
        "填充比例／蓬鬆度：羊毛 100%；蓬鬆度不適用",
        "適用季節／保暖性：秋冬；通路未列 TOG 或建議室溫",
        "尺寸：長 195 x 寬 135 cm",
        "填充重量：查不到",
        "重量：查不到",
        "認證／產地：BSMI M53995；台灣製",
        "清潔保養：通路規格未提供完整清洗流程；確認洗標前勿機洗",
      ],
      description: "單人床不想讓被角垂到地面，可選寬 135、長 195 公分的羊毛被。聚酯纖維表布裡填入純澳洲小羊毛，適合秋冬一人蓋用。",
      descriptionSources: ["https://24h.pchome.com.tw/prod/DEATIB-A900C15JX"],
      pros: ["100% 澳洲小羊毛", "台灣製", "價格低"],
      cons: ["填充與整件重量查不到", "聚酯表布", "清潔流程未標示"],
      bestFor: "預算優先、願意先向通路確認重量與洗標的單人使用者。",
      recommendation: "平價羊毛候選：缺重資料是明確風險，下單前先向賣家索取洗標與淨重。",
      warranty: "PChome 24h 台灣新品通路；原頁未列獨立年限保固，尺寸公差與寢具退換依頁面。",
      tags: ["高 CP 值", "羊毛", "台灣製", "資料缺口"],
    },
    {
      id: "comforter-belle-vie-wool-deatiba900c15xv",
      retailerRating: {
        "sourceUrl": "https://24h.pchome.com.tw/prod/DEATIB-A900C15XV",
        "value": 5,
        "count": 3,
        "checkedAt": "2026-12-26"
      },
      category: "comforter",
      brand: "BELLE VIE",
      model: "DEATIB-A900C15XV",
      variantFamily: "BELLE VIE 澳洲純羊毛被",
      name: "澳洲純羊毛被雙人 180×210 cm（DEATIB-A900C15XV）",
      type: "wool",
      budget: "mid",
      price: 1412,
      image: "https://img.pchome.com.tw/cs/items/DEATIBA900C15XV/000001_1637830849.jpg",
      url: "https://24h.pchome.com.tw/prod/DEATIB-A900C15XV",
      label: "PChome 24h",
      specs: [
        "類型：羊毛被；雙人；單件成品",
        "組合內容：羊毛被 1 件",
        "表布材質：聚酯纖維",
        "填充材質：100% 澳洲小羊毛",
        "填充比例／蓬鬆度：羊毛 100%；蓬鬆度不適用",
        "適用季節／保暖性：秋冬；通路未列 TOG 或建議室溫",
        "尺寸：長 210 x 寬 180 cm",
        "填充重量：查不到",
        "重量：查不到",
        "認證／產地：BSMI M53995；台灣製",
        "清潔保養：通路規格未提供完整清洗流程；確認洗標前勿機洗",
      ],
      description: "秋冬想沿用家裡的雙人被套，可搭配 180×210 公分羊毛被。純澳洲小羊毛包在聚酯纖維表布裡，適合偏好天然羊毛填充的兩人共蓋。",
      descriptionSources: ["https://24h.pchome.com.tw/prod/DEATIB-A900C15XV"],
      pros: ["雙人常見尺寸", "100% 澳洲小羊毛", "台灣製"],
      cons: ["填充與淨重未標示", "聚酯表布", "清潔方式不完整"],
      bestFor: "預算有限、需要雙人羊毛被且能先補問資料的人。",
      recommendation: "雙人平價羊毛款：下單前確認實重、洗標與公差，不用其他尺寸版資料代替。",
      warranty: "PChome 24h 台灣新品通路；原頁未列獨立年限保固，尺寸公差與寢具退換依頁面。",
      tags: ["羊毛", "雙人", "台灣製", "資料缺口"],
    },
    {
      id: "comforter-belle-vie-wool-deatiba900aytrq",
      category: "comforter",
      brand: "BELLE VIE",
      model: "DEATIB-A900AYTRQ",
      variantFamily: "BELLE VIE 澳洲純羊毛被",
      name: "澳洲純羊毛被歐式加大 240×210 cm（DEATIB-A900AYTRQ）",
      type: "wool",
      budget: "mid",
      price: 2712,
      image: "https://img.pchome.com.tw/cs/items/DEATIBA900AYTRQ/000001_1604309455.jpg",
      url: "https://24h.pchome.com.tw/prod/DEATIB-A900AYTRQ",
      label: "PChome 24h",
      specs: [
        "類型：羊毛被；歐式加大；單件成品",
        "組合內容：羊毛被 1 件",
        "表布材質：聚酯纖維",
        "填充材質：100% 澳洲小羊毛",
        "填充比例／蓬鬆度：羊毛 100%；蓬鬆度不適用",
        "適用季節／保暖性：秋冬；通路未列 TOG 或建議室溫",
        "尺寸：長 210 x 寬 240 cm",
        "填充重量：查不到",
        "重量：約 2.9 kg",
        "認證／產地：BSMI M53995；台灣製",
        "清潔保養：通路規格未提供完整清洗流程；確認洗標前勿機洗",
      ],
      description: "同床兩人翻身時常搶被，這款歐式加大羊毛被寬 240、長 210 公分，兩側能多留些空間。內填純澳洲小羊毛，整件約重 2.9 公斤。",
      descriptionSources: ["https://24h.pchome.com.tw/prod/DEATIB-A900AYTRQ"],
      pros: ["歐式加大覆蓋", "100% 澳洲小羊毛", "台灣製"],
      cons: ["填充重量查不到", "約 2.9 kg", "被套相容性與清潔方式需確認"],
      bestFor: "需要 240 cm 寬大覆蓋、能接受較重羊毛被的人。",
      recommendation: "加大羊毛候選：先確認被套與洗衣設備；2.9 kg 是商品重量，不當成填充量。",
      warranty: "PChome 24h 台灣新品通路；原頁未列獨立年限保固，尺寸公差與寢具退換依頁面。",
      tags: ["羊毛", "歐式加大", "台灣製"],
    },
    {
      id: "comforter-owlting-organic-cotton-17469",
      category: "comforter",
      brand: "台灣有機棉",
      model: "OwlTing-17469",
      variantFamily: "台灣有機棉100%有機棉被胎",
      name: "100%台灣有機棉被胎單人 4.5×6.5尺（OwlTing-17469）",
      type: "cotton",
      budget: "premium",
      price: 6500,
      image: "https://static.owlting.com/market/public/items/thumbs/640x480/item_17469_b7fab2969a8dc1901a2565c50491bf4b",
      url: "https://market.owlting.com/items/17469",
      label: "OwlTing Market 奧丁丁市集",
      specs: [
        "類型：有機棉手工被胎；單人；單件成品",
        "組合內容：被胎 1 件",
        "表布材質：台灣有機棉被布",
        "填充材質：100% 台灣有機棉花",
        "填充比例／蓬鬆度：有機棉 100%；蓬鬆度不適用",
        "適用季節／保暖性：四季偏保暖；通路未列 TOG 或建議室溫",
        "尺寸：長 195 x 寬 135 cm",
        "填充重量：查不到",
        "重量：約 2.1 kg",
        "認證／產地：台灣有機農產品 1-004-100195、BVC、SGS 農藥檢測；台灣製",
        "清潔保養：被胎不可水洗；偶爾日曬 2–4 小時並輕拍",
      ],
      description: "喜歡傳統棉花被的紮實手感，這件 4.5×6.5 尺單人被胎用台灣有機棉手工鋪棉縫製。重量約 3.5 台斤，日常可拆洗被套，被胎留待晴天日曬。",
      descriptionSources: ["https://market.owlting.com/items/17469"],
      pros: ["台灣有機棉花與 MIT", "有機、BVC、SGS 證據", "手工被胎"],
      cons: ["不可水洗", "填充重量未分列", "2.1 kg 且需日曬空間"],
      bestFor: "偏好台灣植物纖維、可定期日曬保養的單人使用者。",
      recommendation: "親膚天然棉推薦：不可水洗是硬限制；潮濕住宅要先評估日曬與收納。",
      warranty: "OwlTing 台灣新品市集與台灣商家客服；原頁未列獨立年限保固，個人衛生用品拆封後退換受限。",
      tags: ["四季推薦", "台灣有機棉", "MIT", "單人"],
    },
    {
      id: "comforter-owlting-organic-cotton-17190",
      category: "comforter",
      brand: "台灣有機棉",
      model: "OwlTing-17190",
      variantFamily: "台灣有機棉100%有機棉被胎",
      name: "100%台灣有機棉被胎雙人薄被 6×7尺（OwlTing-17190）",
      type: "cotton",
      budget: "premium",
      price: 6500,
      image: "https://static.owlting.com/market/public/items/thumbs/640x480/item_17190_ApPCzKStnasx9ZQ2i9WGI9LE4Tilc00pzXKZuVrB",
      url: "https://market.owlting.com/items/17190",
      label: "OwlTing Market 奧丁丁市集",
      specs: [
        "類型：有機棉手工被胎；雙人薄被；單件成品",
        "組合內容：被胎 1 件",
        "表布材質：台灣有機棉被布",
        "填充材質：100% 台灣有機棉花",
        "填充比例／蓬鬆度：有機棉 100%；蓬鬆度不適用",
        "適用季節／保暖性：四季偏薄；通路未列 TOG 或建議室溫",
        "尺寸：長 210 x 寬 180 cm",
        "填充重量：查不到",
        "重量：約 2.1 kg",
        "認證／產地：台灣有機農產品 1-004-100195、BVC、SGS 農藥檢測；台灣製",
        "清潔保養：被胎不可水洗；偶爾日曬 2–4 小時並輕拍",
      ],
      description: "想讓雙人床換上透氣的薄棉被，這件 6×7 尺被胎把約 3.5 台斤的台灣有機棉鋪成薄層。師傅以棉布縫合固定，保養以日曬、輕拍為主。",
      descriptionSources: ["https://market.owlting.com/items/17190"],
      pros: ["雙人台灣有機棉", "MIT 手工", "認證與清潔條件清楚"],
      cons: ["不可水洗", "薄被仍約 2.1 kg", "填充重量查不到"],
      bestFor: "偏好天然植物纖維、需要雙人尺寸且能日曬保養者。",
      recommendation: "雙人天然棉候選：不是水洗被；高濕環境要把日曬與防潮納入購買成本。",
      warranty: "OwlTing 台灣新品市集與台灣商家客服；原頁未列獨立年限保固，個人衛生用品拆封後退換受限。",
      tags: ["四季推薦", "台灣有機棉", "MIT", "雙人"],
    },
  ];

  const products = items.map(makeProduct);

  // 2026-11-04 exact-SKU price and source-status updates.
  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2026-12-02 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-02 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$750保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-best-tencel-qfav6za9009hy1d");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1112,
        "converted": 1112,
        "basis": "retailer_current",
        "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
        "note": "2026-12-21 PChome 同QFAV6Z-A9009HY1D公開價NT$1,112，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-31T23:59:59+08:00。"
      },
      "buyLabel": "PChome 24h"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5856,
        "converted": 5856,
        "basis": "retailer_current",
        "confidence": "2026-12-02 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-02 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$5,856保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-3m-nz370-m");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8490,
        "converted": 8490,
        "basis": "retailer_current",
        "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
        "note": "3M NZ370 標準雙人 180 × 210 cm，與其他尺寸分開。 原頁單件 TWD 8,490，可選購。"
      },
      "buyLabel": "3M 台灣官方旗艦店"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tanaka-silk-deatiwa900ayfmu");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4428,
        "converted": 4428,
        "basis": "retailer_current",
        "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
        "note": "2026-12-24 PChome 同DEATIW-A900AYFMU公開價NT$4,428，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-31T23:59:59+08:00。"
      },
      "buyLabel": "PChome 24h"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-02 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-02 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡NT$9,231保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2026-12-02 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-02 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$1,415保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2026-12-02 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-02 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$1,510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2026-12-02 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-02 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$2,650保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-owlting-organic-cotton-17469");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 6500,
        "converted": 6500,
        "basis": "retailer_current",
        "confidence": "2026-12-18 核對原商品主區公開價與供貨條件",
        "note": "奧丁丁市集台灣有機棉被胎，單人 4.5 × 6.5 尺、3.5 斤，貨號 17469。單件 6,500 元，未扣會員折扣。"
      },
      "buyLabel": "OwlTing Market 奧丁丁市集"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-owlting-organic-cotton-17190");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 6500,
        "converted": 6500,
        "basis": "retailer_current",
        "confidence": "2026-12-18 核對原商品主區公開價與供貨條件",
        "note": "奧丁丁市集台灣有機棉被胎，雙人薄被 6 × 7 尺、3.5 斤，貨號 17190。單件 6,500 元，未扣會員折扣。"
      },
      "buyLabel": "OwlTing Market 奧丁丁市集"
    });
  }


  // 2026-11-04 HOLA exact-SKU official-shop price updates.
  {
    const product = products.find(({ id }) => id === "comforter-hola-wool-016788505");
    Object.assign(product, {
      "historicalLow": {
        "status": "found",
        "amount": 2108,
        "currency": "TWD",
        "converted": 2108,
        "sourceUrl": "https://www.hola.com.tw/p/016788505",
        "sourceTitle": "HOLA 和樂家居｜100%可水洗法國羊毛防蟎冬被雙人（016788505）",
        "evidenceSnippet": "2026-12-18 至 12-22，HOLA 商品 016788505 連續五天標示精選抗寒商品 85 折，單件由 NT$2,480 降至 NT$2,108，可加入購物車。12-23 恢復 NT$2,480。",
        "sourceKind": "retailer_promo",
        "confidence": "medium",
        "checkedAt": "2026-12-30",
        "note": "限 180 × 210 公分雙人款，填充 1.4 公斤法國羊毛。採當日原頁的單件折後價，不計任選三件、滿額優惠或個人折價券。"
      },
      "price": {
        "currency": "TWD",
        "amount": 2480,
        "converted": 2480,
        "basis": "retailer_current",
        "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
        "note": "2026-12-14 HOLA 100%可水洗法國羊毛防蟎冬被雙人（016788505）單件售價 2,480 元。未另扣滿額優惠或個人折價券。"
      },
      "buyLabel": "HOLA 台灣官方商城",
      "buyUrl": "https://www.hola.com.tw/p/016788505"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hola-wool-016788504");
    Object.assign(product, {
      "historicalLow": {
        "status": "found",
        "amount": 1853,
        "currency": "TWD",
        "converted": 1853,
        "sourceUrl": "https://www.hola.com.tw/p/016788504",
        "sourceTitle": "HOLA 和樂家居｜100%可水洗法國羊毛防蟎冬被單人（016788504）",
        "evidenceSnippet": "2026-12-18 至 12-22，HOLA 商品 016788504 連續五天標示精選抗寒商品 85 折，單件由 NT$2,180 降至 NT$1,853，可加入購物車。12-23 恢復 NT$2,180。",
        "sourceKind": "retailer_promo",
        "confidence": "medium",
        "checkedAt": "2026-12-30",
        "note": "限 150 × 210 公分單人款，填充 1.1 公斤法國羊毛。採當日原頁的單件折後價，不計任選三件、滿額優惠或個人折價券。"
      },
      "price": {
        "currency": "TWD",
        "amount": 2180,
        "converted": 2180,
        "basis": "retailer_current",
        "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
        "note": "2026-12-14 HOLA 100%可水洗法國羊毛防蟎冬被單人（016788504）單件售價 2,180 元。未另扣滿額優惠或個人折價券。"
      },
      "buyLabel": "HOLA 台灣官方商城",
      "buyUrl": "https://www.hola.com.tw/p/016788504"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hola-down-014301109");
    Object.assign(product.price, {
      "amount": 3312,
      "converted": 3312,
      "confidence": "2026-11-04 Chrome人工核對HOLA台灣官方同SKU、選定尺寸主價與啟用購買按鈕。",
      "note": "官方公開全館限時9折已反映主價；不扣新會員200券、信用卡、點數或其他結帳優惠。單品價格，並非組合或其他尺寸起價。 長210×寬150cm；1.35kg；填充300g"
    });
    product.buyUrl = "https://www.hola.com.tw/p/014301109";
    product.buyLabel = "HOLA 台灣官方商城";
  }

  {
    const product = products.find(({ id }) => id === "comforter-hola-down-014381508");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8784,
        "converted": 8784,
        "basis": "retailer_current",
        "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
        "note": "2026-12-24 HOLA 014381508 90/10 可水洗長效防蟎羽絨冬被加大 單件 NT$8,784。未另扣任選三件折扣或個人折價券。"
      },
      "buyLabel": "HOLA 台灣官方商城",
      "buyUrl": "https://www.hola.com.tw/p/014381508",
      "historicalLow": {
        "status": "found",
        "amount": 8784,
        "currency": "TWD",
        "converted": 8784,
        "sourceUrl": "https://www.hola.com.tw/p/014381508",
        "sourceTitle": "HOLA 90/10 可水洗長效防蟎羽絨冬被加大 014381508",
        "evidenceSnippet": "2026-12-24 至 2026-12-28 間，HOLA 90/10 可水洗長效防蟎羽絨冬被加大（014381508）有 5 天的主商品頁顯示單件 NT$8,784，可加入購物車。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-29",
        "note": "主商品編號 014381508，210 × 240 公分加大規格。單件價格未計全館任三件折扣及個人優惠券。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hola-real-014408625");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2624,
        "converted": 2624,
        "basis": "retailer_current",
        "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
        "note": "2026-12-24 HOLA 014408625 REAL 極親膚科技蠶絲防蟎冬被雙人 單件 NT$2,624。未另扣任選三件折扣或個人折價券。"
      },
      "buyLabel": "HOLA 台灣官方商城",
      "buyUrl": "https://www.hola.com.tw/p/014408625"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-02 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-02 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$4,980保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-03 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$750保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5856,
        "converted": 5856,
        "basis": "retailer_current",
        "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-03 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$5,856保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hola-down-014301109");
    Object.assign(product, {
      "historicalLow": {
        "status": "found",
        "amount": 3128,
        "currency": "TWD",
        "converted": 3128,
        "sourceUrl": "https://www.hola.com.tw/p/014301109",
        "sourceTitle": "HOLA 和樂家居｜90/10可水洗長效防蟎羽絨薄被單人（014301109）",
        "evidenceSnippet": "2026-12-18 至 12-22，HOLA 商品 014301109 連續五天標示精選抗寒商品 85 折，單件由 NT$3,680 降至 NT$3,128，可加入購物車。12-23 恢復 NT$3,680。",
        "sourceKind": "retailer_promo",
        "confidence": "medium",
        "checkedAt": "2026-12-30",
        "note": "限 150 × 210 公分單人薄被，填充 300 公克，羽絨佔 90%。採當日原頁的單件折後價，不計任選三件、滿額優惠或個人折價券。"
      },
      "price": {
        "currency": "TWD",
        "amount": 3680,
        "converted": 3680,
        "basis": "retailer_current",
        "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
        "note": "2026-12-14 HOLA 90/10可水洗長效防蟎羽絨薄被單人（014301109）單件售價 3,680 元。未另扣滿額優惠或個人折價券。"
      },
      "buyLabel": "HOLA 台灣官方商城",
      "image": "https://pcm.trplus.com.tw/1000x1000/sys-master/productImages/h99/h33/12829537697822/000000000014301109-gallery-01-20261015150522967.jpg"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-03 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡NT$9,231保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-03 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$4,980保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-03 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$1,415保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-03 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$1,510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2026-12-03 原刊登價格／供貨未完整確認，保留先前參考價",
        "note": "2026-12-03 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡NT$2,650保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2026-12-04 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-04 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 750保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5856,
        "converted": 5856,
        "basis": "retailer_current",
        "confidence": "2026-12-04 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-04 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 5856保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-04 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-04 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡TWD 9231保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-04 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-04 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 4980保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2026-12-04 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-04 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1415保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2026-12-04 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-04 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2026-12-04 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-04 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 2650保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2026-12-05 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-05 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 750保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5856,
        "converted": 5856,
        "basis": "retailer_current",
        "confidence": "2026-12-05 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-05 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 5856保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-05 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-05 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡TWD 9231保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-05 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-05 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 4980保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2026-12-05 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-05 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1415保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2026-12-05 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-05 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2026-12-05 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-05 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 2650保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2026-12-06 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-06 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 750保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5856,
        "converted": 5856,
        "basis": "retailer_current",
        "confidence": "2026-12-06 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-06 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 5856保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-06 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-06 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡TWD 9231保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-06 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-06 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 4980保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2026-12-06 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-06 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1415保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2026-12-06 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-06 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2026-12-06 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-06 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 2650保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2026-12-07 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-07 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 750保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5856,
        "converted": 5856,
        "basis": "retailer_current",
        "confidence": "2026-12-07 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-07 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 5856保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-07 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-07 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡TWD 9231保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-07 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-07 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 4980保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2026-12-07 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-07 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1415保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2026-12-07 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-07 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2026-12-07 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-07 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 2650保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2026-12-08 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-08 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 750保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5856,
        "converted": 5856,
        "basis": "retailer_current",
        "confidence": "2026-12-08 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-08 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 5856保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-08 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-08 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡TWD 9231保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-08 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-08 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 4980保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2026-12-08 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-08 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1415保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2026-12-08 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-08 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2026-12-08 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-08 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 2650保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2026-12-09 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-09 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 750保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5856,
        "converted": 5856,
        "basis": "retailer_current",
        "confidence": "2026-12-09 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-09 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 5856保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-09 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-09 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡TWD 9231保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-09 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-09 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 4980保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2026-12-09 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-09 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1415保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2026-12-09 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-09 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2026-12-09 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-09 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 2650保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2026-12-10 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-10 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 750保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5856,
        "converted": 5856,
        "basis": "retailer_current",
        "confidence": "2026-12-10 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-10 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 5856保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-10 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-10 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡TWD 9231保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-10 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-10 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 4980保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2026-12-10 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-10 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1415保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2026-12-10 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-10 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2026-12-10 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-10 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 2650保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2026-12-11 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-11 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 750保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5856,
        "converted": 5856,
        "basis": "retailer_current",
        "confidence": "2026-12-11 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-11 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 5856保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-11 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-11 同一SKU原刊登主區顯示已售完或有貨通知，無可用購買動作；保留先前參考價，不推定整型停產。 本卡TWD 9231保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-11 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-11 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 4980保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2026-12-11 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-11 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1415保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2026-12-11 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-11 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 1510保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2026-12-11 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-11 原頁未能獨立核對選定完整官方 SKU／版本，保留參考價。 本卡TWD 2650保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hiyori-thin-deat3aa900bfnyl");
    Object.assign(product, {
      "cons": [
        "表布與填充未分列",
        "填充重量查不到",
        "保暖度不適合寒冬",
        "主標與別名分列 1 公斤及 1.1 公斤，購前請確認出貨版本。"
      ],
      "pros": [
        "雙人薄被，適合夏天使用",
        "整件可水洗且好收納",
        "雙人 180×210 cm"
      ],
      "price": {
        "currency": "TWD",
        "amount": 750,
        "converted": 750,
        "basis": "retailer_current",
        "confidence": "2027-01-02 同品號重量有差異，保留先前報價",
        "note": "PChome 雙人 180 × 210 公分薄被的品名列 1 公斤，別名列 1.1 公斤。保留先前 NT$750 參考價，請先確認實際重量及交貨版本。",
        "retained": true
      },
      "buyLabel": "PChome（重量版本待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5787,
        "converted": 5787,
        "basis": "retailer_current",
        "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
        "note": "2026-12-13 PChome 同DEBCLL-A900JCC6A公開價NT$5,787，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-31T23:59:59+08:00。"
      },
      "buyLabel": "PChome"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-sofair-deatgma900hqsfg");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 9231,
        "converted": 9231,
        "basis": "retailer_current",
        "confidence": "2026-12-15 核對原刊登供貨條件，金額保留為先前參考價",
        "retained": true,
        "note": "2026-12-15 原賣場目前缺貨或僅提供到貨通知。保留先前參考價，購買前請向通路確認。"
      },
      "buyLabel": "PChome（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
        "note": "2026-12-13 PChome 同DEBCB6-A900GROPD公開價NT$4,980，未另扣個人券、點數與信用卡回饋。"
      },
      "buyLabel": "PChome"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1412,
        "converted": 1412,
        "basis": "retailer_current",
        "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
        "note": "2026-12-21 PChome 同DEATIB-A900C15JX公開價NT$1,412，未另扣個人券、點數與信用卡回饋。"
      },
      "buyLabel": "PChome"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1512,
        "converted": 1512,
        "basis": "retailer_current",
        "confidence": "2026-12-21 核對原商品主區公開價與供貨條件",
        "note": "2026-12-21 PChome 同DEATIB-A900C15XV公開價NT$1,512，未另扣個人券、點數與信用卡回饋。"
      },
      "buyLabel": "PChome"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2712,
        "converted": 2712,
        "basis": "retailer_current",
        "confidence": "2026-12-14 核對原商品主區公開價與供貨條件",
        "note": "2026-12-14 PChome 同DEATIB-A900AYTRQ公開價NT$2,712，未另扣個人券、點數與信用卡回饋。"
      },
      "buyLabel": "PChome"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-muji-jaap6a6s");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3590,
        "converted": 3590,
        "basis": "retailer_current",
        "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
        "retained": true,
        "note": "2026-12-15 無印良品該規格網路商店已售完，門市庫存請另查。 保留先前參考價 TWD 3,590，購前請先確認供貨與實際金額。"
      },
      "buyLabel": "無印良品（線上售完）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-muji-jaap9a6s");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4590,
        "converted": 4590,
        "basis": "retailer_current",
        "confidence": "2026-12-22 核對原刊登供貨條件，金額保留為先前參考價",
        "retained": true,
        "note": "無印良品原頁已失效，未確認同尺寸替代通路。保留先前參考價，購買前請確認供貨及實際售價。"
      },
      "buyLabel": "無印良品（原頁失效）"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-shikoku-washable-debclla900jcc6a");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 5788,
        "converted": 5788,
        "basis": "retailer_current",
        "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
        "note": "PChome DEBCLL-A900JCC6A 品號公開報價 NT$5,788。雙人可水洗四季被，填充量 0.8 公斤。未另扣個人券、點數或刷卡回饋。"
      },
      "buyLabel": "PChome 24h",
      "historicalLow": {
        "status": "found",
        "amount": 5787,
        "currency": "TWD",
        "converted": 5787,
        "sourceUrl": "https://price.shhwa.cc/product/pchome/DEBCLL-A900JCC6A",
        "sourceTitle": "Lowcast 期間價格記錄｜【四國纖維】雙人可水洗好眠四季被 (中棉0.8kg)(鈴木太太公司貨)",
        "evidenceSnippet": "2026-12-13 同一 PChome 商品 DEBCLL-A900JCC6A 的當日最低與收盤價均為 NT$5,787，原頁單件價相符且可加入購物車，當日庫存 1 件。四國纖維雙人可水洗四季被 180×210 cm、中棉 0.8 kg 版，任選一件 84 折，預計 12/14 出貨。",
        "sourceKind": "price_history",
        "confidence": "medium",
        "checkedAt": "2026-12-14",
        "note": "限 Lowcast 64 天記錄中可核實的價格。採雙人中棉版的單件公開價，排除其他厚薄或尺寸、個人券、點數及刷卡回饋。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-ikea-fjallbracka-10537388");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3799,
        "converted": 3799,
        "basis": "retailer_current",
        "confidence": "2026-12-17 核對原刊登供貨條件，金額保留為先前參考價",
        "retained": true,
        "note": "IKEA 台灣貨號 105.373.88 線上缺貨，保留先前參考價。實體分店的存貨及價格請另確認。"
      },
      "buyLabel": "IKEA 台灣官方商城（線上缺貨）",
      "image": "https://www.ikea.com/us/en/images/products/fjallbracka__0788249_pe763541_s5.jpg?f=s"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2576,
        "converted": 2576,
        "basis": "retailer_current",
        "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
        "note": "2026-12-24 PChome 同DEATIB-A900AYTRQ公開價NT$2,576，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-31T23:59:59+08:00。"
      },
      "buyLabel": "PChome",
      "historicalLow": {
        "status": "found",
        "amount": 2576,
        "currency": "TWD",
        "converted": 2576,
        "sourceUrl": "https://24h.pchome.com.tw/prod/DEATIB-A900AYTRQ",
        "sourceTitle": "PChome 24h 購物｜BELLE VIE DEATIB-A900AYTRQ 歐規特大 240 × 210 公分",
        "evidenceSnippet": "2026-12-13 在 PChome DEATIB-A900AYTRQ 查得 BELLE VIE DEATIB-A900AYTRQ（歐規特大 240 × 210 公分）的「滿1件享95折」單件價為 NT$2,576，當時可加入購物車。同日通路 API 價格相符，可宅配，庫存為 7 件。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-17",
        "note": "採同一刊登可查的歷次新品單件價。未計入個人券、點數、信用卡回饋或贈品價值。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1341,
        "converted": 1341,
        "basis": "retailer_current",
        "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
        "note": "2026-12-24 PChome 同DEATIB-A900C15JX公開價NT$1,341，未另扣個人券、點數與信用卡回饋。公開活動至2026-12-31T23:59:59+08:00。"
      },
      "buyLabel": "PChome",
      "historicalLow": {
        "status": "found",
        "amount": 1312,
        "currency": "TWD",
        "converted": 1312,
        "sourceUrl": "https://price.shhwa.cc/product/pchome/DEATIB-A900C15JX",
        "sourceTitle": "Lowcast 比價趨勢｜PChome BELLE VIE 澳洲純羊毛被單人 135×195 cm",
        "evidenceSnippet": "PChome DEATIB-A900C15JX 的BELLE VIE 澳洲純羊毛被單人 135×195 cm，Lowcast 共記錄 74 天，2026-10-22 的價格為期間最低 NT$1,312。當日同品號 API 公開價相同，庫存 3 件。",
        "sourceKind": "price_history",
        "confidence": "medium",
        "checkedAt": "2026-12-24",
        "note": "依單人尺寸與完整貨號核對，不併入雙人被。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15xv");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1510,
        "converted": 1510,
        "basis": "retailer_current",
        "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
        "note": "PChome DEATIB-A900C15XV 品號公開折扣價 NT$1,510。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
      },
      "buyLabel": "PChome",
      "historicalLow": {
        "status": "found",
        "amount": 1412,
        "currency": "TWD",
        "converted": 1412,
        "sourceUrl": "https://price.shhwa.cc/product/pchome/DEATIB-A900C15XV",
        "sourceTitle": "Lowcast 比價趨勢｜PChome BELLE VIE 澳洲純羊毛被雙人 180×210 cm",
        "evidenceSnippet": "PChome DEATIB-A900C15XV 的BELLE VIE 澳洲純羊毛被雙人 180×210 cm，Lowcast 共記錄 66 天，2026-10-22 的價格為期間最低 NT$1,412。當日同品號 API 公開價相同，庫存 8 件。",
        "sourceKind": "price_history",
        "confidence": "medium",
        "checkedAt": "2026-12-24",
        "note": "限 180×210 公分雙人版，不採單人版或歐規大尺寸。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-best-tencel-qfav6za9009hy1d");
    Object.assign(product, {
      "tags": [
        "雙人保暖被",
        "台灣製",
        "天絲混填"
      ],
      "recommendation": "偏好有分量的保暖被，可先評估約 2.5 公斤的重量與乾洗費用。下單前應向賣場確認實際出貨規格。",
      "pros": [
        "台灣製造，雙人尺寸 180 × 210 公分",
        "天絲／超細纖維比例明示",
        "雙人標準尺寸"
      ],
      "price": {
        "currency": "TWD",
        "amount": 1112,
        "converted": 1112,
        "basis": "retailer_current",
        "confidence": "2027-01-01 查得主標與別名不一致，保留先前參考價",
        "note": "雙人保暖被主標 3 kg、別名 2.5 kg，無法確認同重量交貨。保留先前 NT$1,112 參考價，購前請向賣場確認版本、供貨與報價。",
        "retained": true
      },
      "buyLabel": "PChome 24h",
      "historicalLow": {
        "status": "found",
        "amount": 1012,
        "currency": "TWD",
        "converted": 1012,
        "sourceUrl": "https://24h.pchome.com.tw/prod/QFAV6Z-A9009HY1D",
        "sourceTitle": "PChome｜BEST 貝思特 QFAV6Z-A9009HY1D",
        "evidenceSnippet": "2026-11-24 查核 PChome 商品 QFAV6Z-A9009HY1D（BEST 貝思特 QFAV6Z-A9009HY1D），當時 API 庫存 20 件，公開折扣價 NT$1,012。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-27",
        "note": "限 180 × 210 公分雙人款，未折算贈送的收納盒。採本站歷次查核中可驗證的同款新品低點，未另扣個人券、點數或信用卡回饋。原頁售價會隨活動變動。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-hola-real-014408625");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2624,
        "converted": 2624,
        "basis": "retailer_current",
        "confidence": "2026-12-24 核對原商品主區公開價與供貨條件",
        "note": "2026-12-24 HOLA 014408625 REAL 極親膚科技蠶絲防蟎冬被雙人 單件 NT$2,624。未另扣任選三件折扣或個人折價券。"
      },
      "buyLabel": "HOLA 台灣官方商城",
      "historicalLow": {
        "status": "found",
        "amount": 1258,
        "currency": "TWD",
        "converted": 1258,
        "sourceUrl": "https://www.hola.com.tw/p/014408625",
        "sourceTitle": "HOLA｜HOLA 014408625",
        "evidenceSnippet": "2026-12-18 查核 HOLA 商品 014408625（HOLA 014408625），當時可下單，公開單件價 NT$1,258。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-27",
        "note": "同一雙人冬被 183 × 213 公分，當日單件 85 折出清新品，不計加大款。採本站歷次查核中可驗證的同款新品低點，未另扣個人券、點數或信用卡回饋。原頁售價會隨活動變動。"
      },
      "buyUrl": "https://www.hola.com.tw/p/014408625"
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tanaka-silk-deatiwa900ayfmu");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4428,
        "converted": 4428,
        "basis": "retailer_current",
        "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
        "note": "PChome DEATIW-A900AYFMU 品號公開折扣價 NT$4,428。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
      },
      "buyLabel": "PChome 24h",
      "historicalLow": {
        "status": "found",
        "amount": 4421,
        "currency": "TWD",
        "converted": 4421,
        "sourceUrl": "https://24h.pchome.com.tw/prod/DEATIW-A900AYFMU",
        "sourceTitle": "PChome｜田中保暖試驗所 DEATIW-A900AYFMU",
        "evidenceSnippet": "2026-11-15 查核 PChome 商品 DEATIW-A900AYFMU（田中保暖試驗所 DEATIW-A900AYFMU），當時 API 庫存 1 件，公開折扣價 NT$4,421。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-27",
        "note": "限 3 台斤、180 × 210 公分長纖蠶絲夏被。採本站歷次查核中可驗證的同款新品低點，未另扣個人券、點數或信用卡回饋。原頁售價會隨活動變動。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-tonia-graphene-debcb6a900gropd");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 4980,
        "converted": 4980,
        "basis": "retailer_current",
        "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
        "note": "2026-12-13 PChome 同DEBCB6-A900GROPD公開價NT$4,980，未另扣個人券、點數與信用卡回饋。"
      },
      "buyLabel": "PChome",
      "retailerRating": {
        "sourceUrl": "https://24h.pchome.com.tw/prod/DEBCB6-A900GROPD",
        "value": 5,
        "count": 1,
        "checkedAt": "2026-12-27"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900c15jx");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1415,
        "converted": 1415,
        "basis": "retailer_current",
        "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
        "note": "PChome DEATIB-A900C15JX 品號公開折扣價 NT$1,415。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
      },
      "buyLabel": "PChome",
      "retailerRating": {
        "sourceUrl": "https://24h.pchome.com.tw/prod/DEATIB-A900C15JX",
        "value": 5,
        "count": 6,
        "checkedAt": "2026-12-27"
      },
      "historicalLow": {
        "status": "found",
        "amount": 1312,
        "currency": "TWD",
        "converted": 1312,
        "sourceUrl": "https://price.shhwa.cc/product/pchome/DEATIB-A900C15JX",
        "sourceTitle": "Lowcast 比價趨勢｜PChome BELLE VIE 澳洲純羊毛被單人 135×195 cm",
        "evidenceSnippet": "PChome DEATIB-A900C15JX 的BELLE VIE 澳洲純羊毛被單人 135×195 cm，Lowcast 共記錄 74 天，2026-10-22 的價格為期間最低 NT$1,312。當日同品號 API 公開價相同，庫存 3 件。",
        "sourceKind": "price_history",
        "confidence": "medium",
        "checkedAt": "2026-12-24",
        "note": "依單人尺寸與完整貨號核對，不併入雙人被。僅採追蹤期間的公開價，不另扣個人券、點數或刷卡回饋。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-belle-vie-wool-deatiba900aytrq");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2650,
        "converted": 2650,
        "basis": "retailer_current",
        "confidence": "2027-01-01 核對 PChome 品號、供貨和公開報價",
        "note": "PChome DEATIB-A900AYTRQ 品號公開折扣價 NT$2,650。折扣期限及適用條件請在結帳時確認。未另扣個人券、點數或刷卡回饋。"
      },
      "buyLabel": "PChome",
      "retailerRating": {
        "sourceUrl": "https://24h.pchome.com.tw/prod/DEATIB-A900AYTRQ",
        "value": 5,
        "count": 1,
        "checkedAt": "2026-12-27"
      },
      "historicalLow": {
        "status": "found",
        "amount": 2576,
        "currency": "TWD",
        "converted": 2576,
        "sourceUrl": "https://24h.pchome.com.tw/prod/DEATIB-A900AYTRQ",
        "sourceTitle": "PChome 24h 購物｜BELLE VIE DEATIB-A900AYTRQ 歐規特大 240 × 210 公分",
        "evidenceSnippet": "2026-12-13 在 PChome DEATIB-A900AYTRQ 查得 BELLE VIE DEATIB-A900AYTRQ（歐規特大 240 × 210 公分）的「滿1件享95折」單件價為 NT$2,576，當時可加入購物車。同日通路 API 價格相符，可宅配，庫存為 7 件。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-17",
        "note": "採同一刊登可查的歷次新品單件價。未計入個人券、點數、信用卡回饋或贈品價值。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-ikea-smasporre-10458588");
    Object.assign(product, {
      "historicalLow": {
        "status": "found",
        "amount": 1299,
        "currency": "TWD",
        "converted": 1299,
        "sourceUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/smasporre-art-10458588",
        "sourceTitle": "IKEA 台灣｜SMÅSPORRE - 四季被, 150x200 公分（104.585.88）",
        "evidenceSnippet": "IKEA 台灣 104.585.88 於 2026-10-31 至 11-04 連續五天的線上單價為 NT$1,299，11-03 網路庫存 103 件。11-05 同貨號調至 NT$1,599。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-30",
        "note": "限 150 × 200 公分的整組四季被，含涼被與暖被。採台灣官網單件標價，未計運費、會員券或點數。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "comforter-ikea-smasporre-00458584");
    Object.assign(product, {
      "historicalLow": {
        "status": "found",
        "amount": 1699,
        "currency": "TWD",
        "converted": 1699,
        "sourceUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/smasporre-art-00458584",
        "sourceTitle": "IKEA 台灣｜SMÅSPORRE - 四季被, 200x200 公分（004.585.84）",
        "evidenceSnippet": "IKEA 台灣 004.585.84 於 2026-10-31 至 11-04 連續五天的線上單價為 NT$1,699，11-03 網路庫存 11 件。11-05 同貨號調至 NT$1,999。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-30",
        "note": "限 200 × 200 公分的整組四季被，含涼被與暖被。採台灣官網單件標價，未計運費、會員券或點數。"
      }
    });
  }

  dashboard.registerProducts("comforter", [
    ...products,
    {
      "id": "comforter-ikea-strandmolke-30636962",
      "category": "comforter",
      "brand": "IKEA",
      "model": "306.369.62",
      "name": "STRANDMOLKE 12 TOG 特暖被 200×200 cm（306.369.62）",
      "variantFamily": "STRANDMOLKE 特暖被",
      "type": "synthetic",
      "rank": 31,
      "topPick": false,
      "budget": "premium",
      "channel": "tw",
      "price": {
        "currency": "TWD",
        "amount": 4499,
        "converted": 4499,
        "basis": "retailer_current",
        "confidence": "2026-10-30 人工核對 IKEA 台灣官方 306.369.62 選定尺寸公開價與線上現貨標示；不扣宜家卡、信用卡或點數優惠。",
        "note": "2026-10-31 IKEA台灣exact尺寸SKU現價4499元；線上與物流中心各11件庫存，不以其他尺寸或海外價格替代。"
      },
      "installation": {
        "status": "not_stated",
        "note": "完整成品被不需固定安裝；先確認被套尺寸、洗衣機容量與收納空間。"
      },
      "image": "https://www.ikea.com/us/en/images/products/strandmolke__1496010_pe1005290_s5.jpg?f=s",
      "buyUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/strandmolke-art-30636962",
      "buyLabel": "IKEA 台灣官方商城",
      "specs": [
        "類型：化纖特暖被；雙人寬版；完整成品被芯",
        "組合內容：特暖被 1 件，不含被套",
        "表布材質：100% 棉，220織多臂織物",
        "填充材質：100% 再生聚酯中空纖維",
        "填充比例／蓬鬆度：聚酯100%；蓬鬆度未標示",
        "適用季節／保暖性：冬季及怕冷者；12 TOG",
        "尺寸：長 200 x 寬 200 cm",
        "填充重量：2.2 kg",
        "重量：3.37 kg",
        "認證／產地：EN ISO 12952-1 與 CAN/CGSB 4.2 No27.5 耐燃測試；產地原頁未標示",
        "清潔保養：最高60°C正常程序機洗，最高80°C正常滾筒烘乾；不可漂白、熨燙或乾洗"
      ],
      "description": "冬夜臥室偏冷，兩人可合蓋 200×200 公分的 12 TOG 特暖被。220 織純棉表布內填入 2.2 公斤再生聚酯中空纖維，整件可機洗和烘乾。",
      "descriptionSources": ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/strandmolke-art-30636962"],
      "pros": [
        "100%棉表布，纖維填充可機洗",
        "12 TOG保暖度清楚，填充重量與整件重量分列",
        "台灣官方可選定尺寸購買，具在地客服與退換貨路徑"
      ],
      "cons": [
        "12 TOG偏暖，台灣夏季與一般冷氣房通常過熱",
        "聚酯填充不適合只接受天然填充材質的人",
        "整件較厚重，清洗前需核對洗衣機與烘乾容量"
      ],
      "bestFor": "冬季較冷住宅、怕冷者，或需要可機洗完整冬被的使用者。",
      "recommendation": "冬季保暖參考：依怕冷程度與被套尺寸選擇；12 TOG與棉表布是主要取捨，保留既有四季與天然填充被供比較。",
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
        "checkedAt": "2026-10-30",
        "note": "當日人工查看台灣官方 exact SKU 306.369.62 公開價並搜尋 BigGo、FindPrice 的完整型號；未取得同尺寸特暖版本、有日期可重現的可信新品歷史低點，不以現價或其他尺寸／暖度製造史低。"
      },
      "issueResearch": {
        "status": "no_common_issue",
        "checkedAt": "2026-10-30",
        "summary": "截至查核日，查無達門檻的集中負評／災情",
        "issues": [],
        "checkedSources": [
          {
            "platform": "Mobile01",
            "targetHost": "mobile01.com",
            "query": "site:mobile01.com \"STRANDMOLKE\" \"306.369.62\"",
            "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22STRANDMOLKE%22%20%22306.369.62%22"
          },
          {
            "platform": "PTT",
            "targetHost": "ptt.cc",
            "query": "site:ptt.cc \"STRANDMOLKE\" \"306.369.62\"",
            "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22STRANDMOLKE%22%20%22306.369.62%22"
          }
        ]
      },
      "score": 83,
      "voltage": "非電器，不需供電；非電熱毯。",
      "warranty": "IKEA台灣官方新品；棉被原頁未列獨立保固年限。保留購買證明，依台灣官方會員／非會員及品況條件辦理退換貨，非使用後試睡保證；客服02-412-8869／iservice@ikea.com.tw。",
      "tags": [
        "冬季推薦",
        "12 TOG",
        "可機洗",
        "棉表布",
        "200×200cm"
      ]
    },
    {
      "id": "comforter-ikea-strandmolke-50636961",
      "category": "comforter",
      "brand": "IKEA",
      "model": "506.369.61",
      "name": "STRANDMOLKE 12 TOG 特暖被 150×200 cm（506.369.61）",
      "variantFamily": "STRANDMOLKE 特暖被",
      "type": "synthetic",
      "rank": 32,
      "topPick": false,
      "budget": "premium",
      "channel": "tw",
      "price": {
        "currency": "TWD",
        "amount": 3999,
        "converted": 3999,
        "basis": "retailer_current",
        "confidence": "2026-12-23 核對原刊登供貨條件，金額保留為先前參考價",
        "retained": true,
        "note": "IKEA 台灣商城 506.369.61 線上缺貨，門市庫存另查。保留先前參考價，現價及交期請向通路確認。"
      },
      "installation": {
        "status": "not_stated",
        "note": "完整成品被不需固定安裝；先確認被套尺寸、洗衣機容量與收納空間。"
      },
      "image": "https://www.ikea.com/us/en/images/products/strandmolke__1496009_pe1005291_s5.jpg?f=s",
      "buyUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/strandmolke-art-50636961",
      "buyLabel": "IKEA 台灣官方商城（線上缺貨）",
      "specs": [
        "類型：化纖特暖被；單人版；完整成品被芯",
        "組合內容：特暖被 1 件，不含被套",
        "表布材質：100% 棉，220織多臂織物",
        "填充材質：100% 再生聚酯中空纖維",
        "填充比例／蓬鬆度：聚酯100%；蓬鬆度未標示",
        "適用季節／保暖性：冬季及怕冷者；12 TOG",
        "尺寸：長 200 x 寬 150 cm",
        "填充重量：1.65 kg",
        "重量：2.54 kg",
        "認證／產地：EN ISO 12952-1 與 CAN/CGSB 4.2 No27.5 耐燃測試；產地原頁未標示",
        "清潔保養：最高60°C正常程序機洗，最高80°C正常滾筒烘乾；不可漂白、熨燙或乾洗"
      ],
      "description": "冬天容易怕冷又習慣自己蓋被，這件 150×200 公分單人特暖被的保暖度為 12 TOG。純棉外層包住 1.65 公斤再生聚酯中空纖維，可用 60°C 機洗。",
      "descriptionSources": ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/duvets/strandmolke-art-50636961"],
      "pros": [
        "100%棉表布，纖維填充可機洗",
        "12 TOG保暖度清楚，填充重量與整件重量分列",
        "台灣官方可選定尺寸購買，具在地客服與退換貨路徑"
      ],
      "cons": [
        "12 TOG偏暖，台灣夏季與一般冷氣房通常過熱",
        "聚酯填充不適合只接受天然填充材質的人",
        "整件較厚重，清洗前需核對洗衣機與烘乾容量"
      ],
      "bestFor": "冬季較冷住宅、怕冷者，或需要可機洗完整冬被的使用者。",
      "recommendation": "冬季保暖參考：依怕冷程度與被套尺寸選擇；12 TOG與棉表布是主要取捨，保留既有四季與天然填充被供比較。",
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
        "checkedAt": "2026-10-30",
        "note": "當日人工查看台灣官方 exact SKU 506.369.61 公開價並搜尋 BigGo、FindPrice 的完整型號；未取得同尺寸特暖版本、有日期可重現的可信新品歷史低點，不以現價或其他尺寸／暖度製造史低。"
      },
      "issueResearch": {
        "status": "no_common_issue",
        "checkedAt": "2026-10-30",
        "summary": "截至查核日，查無達門檻的集中負評／災情",
        "issues": [],
        "checkedSources": [
          {
            "platform": "Mobile01",
            "targetHost": "mobile01.com",
            "query": "site:mobile01.com \"STRANDMOLKE\" \"506.369.61\"",
            "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22STRANDMOLKE%22%20%22506.369.61%22"
          },
          {
            "platform": "PTT",
            "targetHost": "ptt.cc",
            "query": "site:ptt.cc \"STRANDMOLKE\" \"506.369.61\"",
            "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22STRANDMOLKE%22%20%22506.369.61%22"
          }
        ]
      },
      "score": 83,
      "voltage": "非電器，不需供電；非電熱毯。",
      "warranty": "IKEA台灣官方新品；棉被原頁未列獨立保固年限。保留購買證明，依台灣官方會員／非會員及品況條件辦理退換貨，非使用後試睡保證；客服02-412-8869／iservice@ikea.com.tw。",
      "tags": [
        "冬季推薦",
        "12 TOG",
        "可機洗",
        "棉表布",
        "150×200cm"
      ]
    }
  ]);
})();
