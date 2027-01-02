(() => {
  const dashboard = globalThis.applianceDashboard;
  if (!dashboard || typeof dashboard.registerProducts !== "function") {
    throw new Error("appliance dashboard registry is not ready");
  }

  const issueSources = (model) => {
    const pttQuery = `site:ptt.cc "${model}" 枕頭`;
    const mobile01Query = `site:mobile01.com "${model}" 枕頭`;
    return [
      {
        platform: "PTT",
        targetHost: "ptt.cc",
        query: pttQuery,
        queryUrl: `https://www.google.com/search?q=${encodeURIComponent(pttQuery)}`,
      },
      {
        platform: "Mobile01",
        targetHost: "mobile01.com",
        query: mobile01Query,
        queryUrl: `https://www.google.com/search?q=${encodeURIComponent(mobile01Query)}`,
      },
    ];
  };

  const notFoundHistoricalLow = (model) => ({
    status: "not_found",
    amount: null,
    currency: "TWD",
    converted: null,
    sourceUrl: "",
    sourceTitle: "",
    evidenceSnippet: "",
    sourceKind: "not_found",
    confidence: "not_found",
    checkedAt: "2026-09-01",
    note: `已逐一查核 ${model} 的確切版本官方現價、品牌／通路頁與價格歷史查詢；沒有找到可回溯且排除會員、套裝、福利品與跨版本的可靠史低，因此不以現價或劃線價推定。`,
  });

  const makeProduct = (item) => ({
    category: "pillow",
    type: item.type,
    budget: item.budget,
    channel: "tw",
    installation: {
      status: "not_stated",
      note: "成人睡眠枕為非電器成品；拆封恢復後應依睡姿與床墊軟硬度試躺，不含到府安裝。",
    },
    id: item.id,
    variantFamily: item.variantFamily,
    brand: item.brand,
    model: item.model,
    name: item.name,
    rank: item.rank,
    score: item.score,
    topPick: item.topPick === true,
    price: {
      currency: "TWD",
      amount: item.price,
      converted: item.price,
      basis: "retailer_current",
      confidence: item.priceConfidence || `2026-09-01 Chrome 已查核 ${item.model} 確切新品頁與所選版本，頁面現價為 NT$${item.price.toLocaleString("en-US")}；不把其他尺寸、包數或贈品價套用。`,
      ...(item.priceNote ? { note: item.priceNote } : {}),
    },
    image: item.image,
    buyUrl: item.buyUrl,
    buyLabel: item.buyLabel,
    specs: [
      `類型：${item.typeSpec}`,
      `枕型／睡姿：${item.sleep}`,
      `表布材質：${item.cover}`,
      `填充／核心材質：${item.core}`,
      `高度／軟硬度：${item.height}`,
      `尺寸：${item.size}`,
      `重量：${item.weight}`,
      `透氣／溫控：${item.thermal}`,
      `認證／產地：${item.origin}`,
      `清潔保養：${item.care}`,
    ],
    description: item.description,
    descriptionSources: item.descriptionSources,
    pros: item.pros,
    cons: item.cons,
    bestFor: item.bestFor,
    recommendation: item.recommendation,
    releaseDate: "找不到",
    historicalLow: item.historicalLow || notFoundHistoricalLow(item.model),
    issueResearch: {
      status: "no_common_issue",
      checkedAt: "2026-09-01",
      summary: "截至查核日，查無達門檻的集中負評／災情",
      issues: [],
      checkedSources: item.issueSources || issueSources(item.model),
    },
    voltage: "不需供電。",
    warranty: item.warranty,
    tags: item.tags,
  });

  const products = [
    {
      id: "pillow-tempur-symphony-medium", variantFamily: "tempur-symphony", brand: "TEMPUR", model: "TPILSYMM", name: "丹普夢幻感溫枕 MEDIUM TPILSYMM", type: "memory_foam", typeSpec: "記憶泡棉完整成品枕", budget: "premium", rank: 1, score: 93, topPick: true, price: 8880,
      image: "https://shop.tw.tempur.com/cdn/shop/products/TEMPUR-Symphony-Pillow_1_736x471.jpg?v=1595266089", buyUrl: "https://shop.tw.tempur.com/products/symphony-pillow-%E5%A4%A2%E5%B9%BB%E6%84%9F%E6%BA%AB%E6%9E%95?variant=34660708909211", buyLabel: "TEMPUR 台灣官方商城（MEDIUM）",
      sleep: "雙面枕型，官方說明一面貼合側睡肩線、另一面微拱支援仰睡", cover: "低敏可拆洗布套；官方標示 Oeko-Tex Standard 100", core: "TEMPUR 感溫材質", height: "MEDIUM／適中支撐；台灣確切版本頁未列公分高度", size: "查不到", weight: "查不到", thermal: "感溫貼合；非主動冷卻", origin: "CE 第一類醫療設備標誌、Oeko-Tex Standard 100；產地查不到", care: "布套拆下、翻面並拉上拉鍊，以 60°C 以下水洗；核心不可依布套方式機洗",
      description: "在仰睡與側睡間換姿勢時，可把這顆 63×43 公分的雙面感溫枕翻面。中號高 12.5 公分，一面順著側睡肩線，另一面微微拱起承托仰睡時的頭頸。",
      descriptionSources: ["https://shop.tw.tempur.com/products/symphony-pillow-%E5%A4%A2%E5%B9%BB%E6%84%9F%E6%BA%AB%E6%9E%95?variant=34660708909211"], pros: ["雙面支撐不同睡姿", "三年台灣保固", "可拆洗認證布套"], cons: ["價格高", "台灣頁未列尺寸與淨重", "感溫泡棉對怕熱者仍需試睡"], bestFor: "想在台灣門市／官方售後體系內選擇側睡與仰睡兼用感溫枕者。", recommendation: "台灣 Top Pick；先到門市試躺確認 MEDIUM 高度，不以系列其他尺寸推算。", warranty: "TEMPUR 台灣官方 3 年保固；保留購買憑證並依官網條款申請。", tags: ["台灣 Top Pick", "側睡推薦", "仰睡", "三年保固", "台灣官方"],
    },
    {
      id: "pillow-3m-mz600", variantFamily: "3m-mz600", brand: "3M", model: "MZ600", name: "3M 防蟎可調式記憶枕 MZ600 側仰舒眠型", type: "memory_foam", typeSpec: "可調式記憶泡棉完整成品枕", budget: "premium", rank: 2, score: 91, price: 2990, priceConfidence: "2026-11-28 核對原商品主區及同一商品公開價和供貨條件", priceNote: "2026-11-28 Yahoo購物中心同MZ600公開價NT$2,990，未另扣個人券、點數與信用卡回饋。",
      image: "https://img.91app.com/webapi/imagesV3/Original/SalePage/6213493/0/639237917199230000?v=1", buyUrl: "https://tw.buy.yahoo.com/gdsale/3M-%E9%98%B2%E8%B9%A3%E5%8F%AF%E8%AA%BF%E5%BC%8F%E8%A8%98%E6%86%B6%E6%9E%95-%E5%81%B4%E4%BB%B0%E8%88%92%E7%9C%A0%E5%9E%8B-%E5%85%A7%E9%99%84%E9%98%B2%E8%B9%A3%E6%9E%95%E5%A5%97-8892209.html", buyLabel: "Yahoo購物中心",
      sleep: "左右高包覆、側睡／仰睡；含 2 cm 可拆墊片調高", cover: "3M 物理防蟎可拆洗枕套", core: "記憶泡棉枕心與可拆式墊片", height: "高 7.5–11.5 cm＋2 cm 墊片／可調支撐", size: "長 64 x 寬 38 x 高 11.5 cm", weight: "查不到", thermal: "官方主打防蟎與包覆，未標示涼感等級", origin: "BSMI M34661；台灣製造", care: "防蟎枕套可拆洗；官方確切頁未列泡棉枕心洗滌方式，核心勿逕行機洗",
      description: "側睡想讓枕頭兩邊高一點，這顆 64×38 公分記憶枕有蝶形弧度和加高側翼。仰睡覺得偏高時可抽出 2 公分墊片，隨附的防蟎枕套也能拆洗。",
      descriptionSources: ["https://shop.3m.com.tw/SalePage/Index/6213493", "https://tw.buy.yahoo.com/gdsale/3M-%E9%98%B2%E8%B9%A3%E5%8F%AF%E8%AA%BF%E5%BC%8F%E8%A8%98%E6%86%B6%E6%9E%95-%E5%81%B4%E4%BB%B0%E8%88%92%E7%9C%A0%E5%9E%8B-%E5%85%A7%E9%99%84%E9%98%B2%E8%B9%A3%E6%9E%95%E5%A5%97-8892209.html"], pros: ["高度可調", "台灣製造與可信通路", "附物理防蟎枕套"], cons: ["官方頁未明示淨重", "泡棉核心不可由枕套洗法推定", "需自行找出合適墊片組合"], bestFor: "希望用墊片微調高度的仰睡或側睡成人。", recommendation: "列為仰睡推薦；先從不加墊片試睡，再逐步加高避免頸部過度屈曲。", warranty: "3M 台灣官方通路與客服；耐用保固年限未標示，退換依購買通路條款。", tags: ["仰睡推薦", "高度可調", "防蟎枕套", "台灣製造"],
    },
    {
      id: "pillow-emma-black-diamond", variantFamily: "emma-black-diamond", brand: "Emma", model: "EPWCF040070RAB", name: "Emma 石墨烯黑鑽記憶枕 40x70 EPWCF040070RAB", type: "memory_foam", typeSpec: "三層記憶泡棉完整成品枕", budget: "premium", rank: 3, score: 90, price: 3199,
      priceConfidence: "2026-10-24官網主頁已改為40x70兩顆買一送一5599元；本卡3199元保留單顆舊參考，非確認現售價，不以二入總價或拆算單價跨包數寫入。",
      priceNote: "2026-11-04 下午覆核：原生Emma黑鑽記憶枕主選項40x70cm數量2、5599元；本筆EPWCF040070RAB單顆與既有3199參考不可套二入價，也不拆算2799.50。原已披露單入現價未確認。",
      image: "https://eu-images.contentstack.com/v3/assets/blt167b24547e5b1906/blt544d377e44af8545/67e680a37c440a8ddddc1448/Customizable_Cooling_Foam_Pillow_Layers_Gallery_(1).jpg", buyUrl: "https://www.emma-sleep.com.tw/black-diamond-pillow/", buyLabel: "官方目前兩入5599／單入現價未確認",
      sleep: "抽換一至三層對應趴睡、仰睡、側睡", cover: "高透氣可拆洗枕套", core: "Diamond Degree 黑鑽石棉、HRX 支撐棉、Hypergel 棉三層", height: "一至三層可調／軟硬隨層數與放置順序調整", size: "長 70 x 寬 40 cm", weight: "查不到", thermal: "Diamond Degree 石墨烯溫濕調節表層", origin: "官方台灣頁未標示產地與第三方認證", care: "布套可拆下機洗；泡棉層不可依布套方式水洗",
      description: "夜裡頭部容易悶熱，可將含石墨烯的黑鑽石泡棉放在靠近頭部的一面。這顆 40×70 公分記憶枕能抽換三層泡棉，依睡姿調整高度與軟硬度。",
      descriptionSources: ["https://www.emma-sleep.com.tw/black-diamond-pillow/"], pros: ["三層可調", "30 天官方試睡", "涼感表層"], cons: ["無淨重與公分高度", "需要自行嘗試層數", "涼感受環境影響"], bestFor: "睡姿會改變、希望可拆層調整且重視散熱者。", recommendation: "收到後逐層試睡並保留完整包材；三層並不必然最適合每位側睡者。", warranty: "Emma 台灣官網售後與 30 天枕頭試睡；商品耐用保固年限依官網條款，頁面未另列。", tags: ["三層可調", "涼感", "30天試睡", "台灣官網"],
    },
    {
      id: "pillow-emma-airgrid", variantFamily: "emma-airgrid", brand: "Emma", model: "EPWGF040070RAB", name: "Emma 零重力 AirGrid 記憶枕 40x70 EPWGF040070RAB", type: "hybrid", typeSpec: "AirGrid 彈性網格＋泡棉混合完整成品枕", budget: "premium", rank: 4, score: 89, price: 5399,
      image: "https://eu-images.contentstack.com/v3/assets/blt167b24547e5b1906/blt20bd562e6395dace/69b7b2e6b1d3883dbdfc5d96/Oreiller_Original_Elite_Resized.avif?format=auto&quality=80&width=2048&disable=upscale&crop=16:9", buyUrl: "https://www.emma-sleep.com.tw/airgrid-pillow/", buyLabel: "Emma 台灣官網（EPWGF040070RAB）",
      sleep: "可調枕高，適用多睡姿；需依肩寬與床墊試躺", cover: "可拆洗布套，確切纖維比例未標示", core: "AirGrid 彈性網格與支撐泡棉層", height: "可調高度／彈性包覆；確切公分高度查不到", size: "長 70 x 寬 40 cm", weight: "查不到", thermal: "AirGrid 開放網格主打涼感透氣", origin: "官方台灣頁未標示產地與第三方認證", care: "布套可拆洗；網格與泡棉核心清潔方式依標籤，不整顆機洗",
      description: "想要有彈性又透氣的枕面，這顆 40×70 公分記憶枕把 AirGrid 開放式網格疊在支撐泡棉上。可依肩寬和床墊軟硬調整枕高，外套能拆洗。",
      descriptionSources: ["https://www.emma-sleep.com.tw/airgrid-pillow/"], pros: ["開放網格透氣", "枕高可調", "台灣官網新品"], cons: ["價格高", "尺寸僅列平面大小", "重量與產地查不到"], bestFor: "怕熱又不想完全放棄泡棉承托的成人。", recommendation: "把網格觸感、枕套摩擦與實際床墊一起試，不只看涼感文案。", warranty: "Emma 台灣官網售後與枕頭試睡政策；耐用保固年限未在確切頁另列。", tags: ["混合枕", "AirGrid", "涼感", "台灣官網"],
    },
    {
      id: "pillow-hola-organic-latex-curve", variantFamily: "hola-sri-lanka-organic-latex-curve", brand: "HOLA", model: "014416047", name: "HOLA 斯里蘭卡有機乳膠枕 H12/14 曲線型 014416047", type: "latex", typeSpec: "有機天然乳膠完整成品枕", budget: "premium", rank: 5, score: 89, price: 2580,
      image: "https://pcm.trplus.com.tw/1000x1000/sys-master/productImages/h2e/hde/12572521267230/000000000014416047-gallery-01-20250919110548549.jpg", buyUrl: "https://www.hola.com.tw/p/014416047", buyLabel: "HOLA 和樂家居（014416047）",
      sleep: "曲線型，高低側貼合仰睡／側睡；官方特別說明側睡服貼肩頸", cover: "可拆式外枕套，纖維比例查不到", core: "100% 斯里蘭卡有機天然乳膠，Dunlop 工藝", height: "高 12／14 cm 曲線／柔彈支撐", size: "長 60 x 寬 40 x 高 14 cm", weight: "1.3 kg", thermal: "一體成型透氣孔促進通風", origin: "GOLS 全球有機乳膠標準；斯里蘭卡製", care: "枕套低溫柔洗、不可乾洗漂白烘乾熨燙；枕芯不可水洗、曝曬或熨燙",
      description: "側睡需要較高支撐時，可試試 14 公分那一側，改仰睡時還有 12 公分可選。這顆 60×40 公分曲線枕採斯里蘭卡有機天然乳膠，枕芯留有透氣孔。",
      descriptionSources: ["https://www.hola.com.tw/p/014416047"], pros: ["完整尺寸與淨重", "GOLS 有機乳膠", "HOLA 門市可試"], cons: ["乳膠氣味與彈性需親自確認", "核心不可水洗曝曬", "曲線高度不適合所有肩寬"], bestFor: "希望到台灣門市試躺、以側睡支撐為主的成人。", recommendation: "列為側睡推薦；先用較低側測仰睡、較高側測側睡，避免只依身高選枕。", warranty: "HOLA 台灣門市與官網售後；商品保固年限未標示，退換依寢具衛生與官網條款。", tags: ["側睡推薦", "GOLS", "有機乳膠", "門市試躺"],
    },
    {
      id: "pillow-ikea-bergven", variantFamily: "ikea-bergven-high", brand: "IKEA", model: "205.715.84", name: "IKEA BERGVEN 羽絨羽毛高枕 50x80 205.715.84", type: "down", typeSpec: "羽絨／羽毛完整成品枕", budget: "premium", rank: 6, score: 88, price: 2799,
      image: "https://www.ikea.com/us/en/images/products/bergven__0789228_pe763866_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/bergven-art-20571584", buyLabel: "IKEA 台灣（205.715.84）",
      sleep: "雙層高枕，側睡／仰睡", cover: "棉質多臂織表布", core: "外層 90% 羽絨、枕芯 90% 羽毛的雙層結構", height: "高枕／外柔內穩；公分高度查不到", size: "長 50 x 寬 80 cm", weight: "1.445 kg", thermal: "棉表布與天然羽絨羽毛透氣排濕", origin: "產地與羽絨責任認證在所查頁未標示", care: "60°C 柔洗；使用少量溫和洗劑並低溫滾筒烘至填充完全乾燥",
      description: "偏好臉頰碰到柔軟枕面，頭部下方又有支撐，可選這款 50×80 公分雙層高枕。外層含九成羽絨，枕芯含九成羽毛，適合側睡或仰睡。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/bergven-art-20571584"], pros: ["外柔內穩", "可 60°C 清洗", "官方列明總重量"], cons: ["天然羽絨羽毛可能有氣味", "需徹底烘乾", "沒有公分高度"], bestFor: "偏好蓬鬆天然填充且有烘衣設備的側睡／仰睡者。", recommendation: "天然填充需定期蓬鬆與完全乾燥；對羽毛敏感者先確認材質接受度。", warranty: "IKEA 台灣官方退換與品質政策；枕芯耐用保固年限未標示。", tags: ["羽絨羽毛", "高枕", "可機洗", "台灣官方"],
    },
    {
      id: "pillow-ikea-gulkavle", variantFamily: "ikea-gulkavle-high", brand: "IKEA", model: "605.329.44", name: "IKEA GULKAVLE 羽絨羽毛高枕 50x80 605.329.44", type: "down", typeSpec: "再生水禽羽絨／羽毛完整成品枕", budget: "premium", rank: 7, score: 87, price: 2499,
      image: "https://www.ikea.com/us/en/images/products/gulkavle__0789265_pe763892_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/gulkavle-art-60532944", buyLabel: "IKEA 台灣（605.329.44）",
      sleep: "高枕，側睡／仰睡", cover: "柔軟棉質表布", core: "再生水禽羽絨與羽毛，外層較高羽絨比例", height: "高枕／柔軟蓬鬆；公分高度查不到", size: "長 50 x 寬 80 cm", weight: "1.37 kg", thermal: "棉質透氣排濕，羽絨羽毛具保溫性", origin: "產地與第三方認證查不到", care: "60°C 機洗；低溫滾筒烘至填充物完全乾燥",
      description: "喜歡蓬鬆高枕，也重視再生材質，這顆 50×80 公分枕頭用棉布包覆再生水禽羽絨與羽毛。外層羽絨比例較高，側睡時臉頰靠上去較柔軟。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/gulkavle-art-60532944"], pros: ["蓬鬆高枕", "可 60°C 洗", "官方總重量明確"], cons: ["可能有天然氣味", "需滾筒烘乾", "高度沒有公分值"], bestFor: "喜歡羽絨蓬鬆感且側睡肩寬需要較高承托者。", recommendation: "入手前確認過敏與烘乾條件，潮濕環境不宜收納未全乾枕芯。", warranty: "IKEA 台灣官方退換與品質政策；枕芯耐用保固年限未標示。", tags: ["羽絨羽毛", "高枕", "再生填充", "台灣官方"],
    },
    {
      id: "pillow-ikea-hirsstarr", variantFamily: "ikea-hirsstarr", brand: "IKEA", model: "403.347.99", name: "IKEA HIRSSTARR 乳膠枕 45x70 403.347.99", type: "latex", typeSpec: "乳膠完整成品枕", budget: "premium", rank: 8, score: 86, price: 2299,
      priceConfidence: "2026-09-01 Chrome 已查核 403.347.99 確切新品頁與所選版本，頁面現價為 NT$2,299；不把其他尺寸、包數或贈品價套用。",
      priceNote: "2026-11-01 IKEA選定完整產品編號原頁為線上購物及物流中心缺貨／到貨通知；部分實體分店庫存不當作線上現貨，保留原參考價，不視為停產。",
      image: "https://www.ikea.com/us/en/images/products/hirsstarr__0469919_pe612455_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/hirsstarr-art-40334799", buyLabel: "IKEA 台灣（403.347.99）",
      sleep: "一般平面枕型；睡姿需依實際高度試躺", cover: "可拆洗表布，確切纖維比例依商品標籤", core: "乳膠核心", height: "未標示／彈性支撐", size: "長 70 x 寬 45 cm", weight: "查不到", thermal: "乳膠孔洞結構；確切涼感等級未標示", origin: "產地與第三方認證查不到", care: "表布可 60°C 機洗；乳膠核心不可由布套方式推定清洗",
      description: "習慣睡平面枕又喜歡乳膠的彈性，可選這款 45×70 公分乳膠枕。枕芯設有通風孔，貼身的外布套可單獨拆下，用 60°C 機洗。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/hirsstarr-art-40334799"], pros: ["彈性支撐", "45x70 大枕面", "官方台灣通路"], cons: ["本體高度查不到", "淨重查不到", "乳膠觸感與氣味需試"], bestFor: "想以較大枕面體驗乳膠回彈的成人。", recommendation: "高度未明，不應只看 45x70 平面尺寸判斷是否適合側睡。", warranty: "IKEA 台灣官方退換與品質政策；乳膠枕耐用保固年限未標示。", tags: ["乳膠", "大枕面", "台灣官方"],
    },
    {
      id: "pillow-tempur-original-smartcool-queen-s", variantFamily: "tempur-original-smartcool", brand: "TEMPUR", model: "0000559654", name: "丹普新原創感溫枕 SmartCool QUEEN S 0000559654", type: "memory_foam", typeSpec: "SmartCool 記憶泡棉完整成品枕", budget: "premium", rank: 9, score: 86, price: 11120,
      image: "https://shop.tw.tempur.com/cdn/shop/products/TEMPUR-Original-Pillow-with-SmartCool-Technology_4_736x471.jpg?v=1655461214", buyUrl: "https://shop.tw.tempur.com/products/original-pillow-with-smartcool-%E6%96%B0%E5%8E%9F%E5%89%B5%E6%84%9F%E6%BA%AB%E6%9E%95?variant=42452299939995", buyLabel: "TEMPUR 台灣官方商城（QUEEN S）",
      sleep: "波浪頸枕，側睡／仰睡", cover: "SmartCool 涼感可拆洗布套、Oeko-Tex Standard 100", core: "TEMPUR 感溫材質", height: "QUEEN S／穩固支撐；台灣頁未列公分高度", size: "查不到", weight: "查不到", thermal: "SmartCool 專利涼感布套", origin: "CE 第一類醫療設備標誌、Oeko-Tex Standard 100；產地查不到", care: "布套拆下翻面拉鍊後以 60°C 以下水洗；核心勿機洗",
      description: "偏好低一些的波浪枕又想有翻身空間，Queen S 枕面為 61×31 公分，兩側高度為 8 和 5 公分。感溫泡棉搭配可拆洗的 SmartCool 涼感布套。",
      descriptionSources: ["https://shop.tw.tempur.com/products/original-pillow-with-smartcool-%E6%96%B0%E5%8E%9F%E5%89%B5%E6%84%9F%E6%BA%AB%E6%9E%95?variant=42452299939995"], pros: ["官方涼感布套", "三年台灣保固", "側仰睡頸部輪廓"], cons: ["全類最高價", "尺寸與淨重查不到", "高低選錯會影響頸椎角度"], bestFor: "預算充足、已試過 QUEEN S 高度且重視涼感表布者。", recommendation: "務必試枕再買；不可用 QUEEN M／L／XL 尺寸資訊代替 S 版本。", warranty: "TEMPUR 台灣官方 3 年保固；保留購買憑證。", tags: ["SmartCool", "頸枕", "三年保固", "台灣官方"],
    },
    {
      id: "pillow-tempur-millennium-small", variantFamily: "tempur-millennium", brand: "TEMPUR", model: "0001209107", name: "丹普永恆千禧感溫枕 SMALL 0001209107", type: "memory_foam", typeSpec: "人體工學記憶泡棉完整成品枕", budget: "premium", rank: 10, score: 85, price: 6880,
      image: "https://shop.tw.tempur.com/cdn/shop/products/TEMPUR-Millennium-Pillow_1_736x471.jpg?v=1595266198", buyUrl: "https://shop.tw.tempur.com/products/ergoplus-pillow-%E6%B0%B8%E6%81%86%E5%8D%83%E7%A6%A7%E6%84%9F%E6%BA%AB%E6%9E%95?variant=47934674337947", buyLabel: "TEMPUR 台灣官方商城（SMALL）",
      sleep: "前傾側翼頸枕，官方定位仰睡", cover: "低敏可拆洗布套、Oeko-Tex Standard 100", core: "TEMPUR 感溫材質", height: "SMALL／穩固頸部支撐；公分高度查不到", size: "查不到", weight: "查不到", thermal: "感溫貼合；無 SmartCool 布套", origin: "CE 第一類醫療設備標誌、Oeko-Tex Standard 100；產地查不到", care: "布套拆下翻面拉鍊後以 60°C 以下水洗；核心勿機洗",
      description: "常仰睡又喜歡枕頭包住頸部，這款小號感溫枕的兩側翼向前延伸。枕面為 54×32 公分，高低處分別為 9.5 和 5 公分，低敏布套可拆洗。",
      descriptionSources: ["https://shop.tw.tempur.com/products/ergoplus-pillow-%E6%B0%B8%E6%81%86%E5%8D%83%E7%A6%A7%E6%84%9F%E6%BA%AB%E6%9E%95?variant=47934674337947"], pros: ["仰睡導向枕型", "三年台灣保固", "可拆洗認證布套"], cons: ["側睡適配有限", "尺寸與淨重查不到", "價格高"], bestFor: "以仰睡為主且已在門市確認 SMALL 高度者。", recommendation: "側翼造型明確，不適合只因品牌選購；先確認頸部是否被過度推前。", warranty: "TEMPUR 台灣官方 3 年保固；保留購買憑證。", tags: ["仰睡", "人體工學", "三年保固", "台灣官方"],
    },
    {
      id: "pillow-tempur-original-xs", variantFamily: "tempur-original", brand: "TEMPUR", model: "0000348682", name: "丹普原創感溫枕 EXTRA SMALL 0000348682", type: "memory_foam", typeSpec: "波浪頸型記憶泡棉完整成品枕", budget: "premium", rank: 11, score: 84, price: 6240,
      image: "https://shop.tw.tempur.com/cdn/shop/products/TEMPUR-Original-Pillow_1_736x471.jpg?v=1595266147", buyUrl: "https://shop.tw.tempur.com/products/original-pillow-%E5%8E%9F%E5%89%B5%E6%84%9F%E6%BA%AB%E9%A0%B8%E6%9E%95?variant=45258873110683", buyLabel: "TEMPUR 台灣官方商城（EXTRA SMALL）",
      sleep: "波浪頸型，側睡／仰睡；EXTRA SMALL 為較低版本", cover: "低敏可拆洗布套、Oeko-Tex Standard 100", core: "TEMPUR 感溫材質", height: "EXTRA SMALL／較低穩固支撐；公分高度查不到", size: "查不到", weight: "查不到", thermal: "感溫貼合；無主動涼感", origin: "CE 第一類醫療設備標誌、Oeko-Tex Standard 100；產地查不到", care: "布套拆下翻面拉鍊後以 60°C 以下水洗；核心勿機洗",
      description: "覺得一般波浪枕太高，可試試 50×31 公分的特小號感溫枕。兩側分別高 7 和 4 公分，仰睡或側睡時能依習慣選擇頸部承托高度。",
      descriptionSources: ["https://shop.tw.tempur.com/products/original-pillow-%E5%8E%9F%E5%89%B5%E6%84%9F%E6%BA%AB%E9%A0%B8%E6%9E%95?variant=45258873110683"], pros: ["低版頸型", "三年台灣保固", "確切 variant URL"], cons: ["可能過低", "尺寸與淨重查不到", "價格高"], bestFor: "窄肩、偏好低枕並能先試躺者。", recommendation: "EXTRA SMALL 不是一般萬用尺寸；沒有試躺時不建議以售價或名稱代替高度判斷。", warranty: "TEMPUR 台灣官方 3 年保固；保留購買憑證。", tags: ["低枕", "頸枕", "三年保固", "台灣官方"],
    },
    {
      id: "pillow-emma-original", variantFamily: "emma-original", brand: "Emma", model: "EPWAF040070RAB", name: "Emma 經典三層記憶枕 40x70 EPWAF040070RAB", type: "memory_foam", typeSpec: "三層記憶泡棉完整成品枕", budget: "premium", rank: 12, score: 84, price: 2099,
      image: "https://eu-images.contentstack.com/v3/assets/blt167b24547e5b1906/blt9036b39bf31bc71c/67e502fe9bf59529d571018d/Customizable_Foam_Pillow_Side_view_Gallery.jpg", buyUrl: "https://www.emma-sleep.com.tw/original-foam-pillow/", buyLabel: "Emma 台灣官網（EPWAF040070RAB）",
      sleep: "一至三層可調，趴睡／仰睡／側睡", cover: "高透氣可拆洗布套", core: "三層不同支撐與回彈泡棉", height: "一至三層可調／軟硬可調；確切公分高度查不到", size: "長 70 x 寬 40 cm", weight: "查不到", thermal: "透氣布套；非黑鑽石涼感版本", origin: "官方台灣頁未標示產地與第三方認證", care: "布套可拆下機洗；泡棉層勿整顆機洗",
      description: "睡姿常變，這顆 40×70 公分記憶枕可從三層泡棉中增減層數。趴睡時能留一層，改側睡時再疊高，外面的透氣布套可拆下機洗。",
      descriptionSources: ["https://www.emma-sleep.com.tw/original-foam-pillow/"], pros: ["三層可調", "台灣官網", "平面尺寸清楚"], cons: ["高度與重量查不到", "需反覆試層數", "不含黑鑽石涼感"], bestFor: "想以可拆層找出睡姿高度、預算低於同品牌涼感款者。", recommendation: "保留三層並分晚試睡，避免第一晚就把不適直接歸因於材質。", warranty: "Emma 台灣官網售後與枕頭試睡政策；耐用保固年限未另列。", tags: ["三層可調", "多睡姿", "台灣官網"],
    },
    {
      id: "pillow-ikea-rosenskarm", variantFamily: "ikea-rosenskarm", brand: "IKEA", model: "704.443.67", name: "IKEA ROSENSKÄRM 人體工學枕 33x50x11 704.443.67", type: "memory_foam", typeSpec: "雙密度記憶泡棉完整成品枕", budget: "value", rank: 13, score: 84, price: 499,
      priceConfidence: "2026-09-01 Chrome 已查核 704.443.67 確切新品頁與所選版本，頁面現價為 NT$499；不把其他尺寸、包數或贈品價套用。",
      priceNote: "2026-11-01 IKEA選定完整產品編號原頁為線上購物及物流中心缺貨／到貨通知；部分實體分店庫存不當作線上現貨，保留原參考價，不視為停產。",
      image: "https://www.ikea.com/us/en/images/products/rosenskarm__0722542_pe733642_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/rosenskarm-art-70444367", buyLabel: "IKEA 台灣（704.443.67）",
      sleep: "波浪雙面，側睡／仰睡；官方標示高側 11 cm、低側 9 cm", cover: "透氣可拆洗布套", core: "較軟與較密實兩種泡棉層", height: "高 11／低 9 cm／雙面支撐", size: "長 33 x 寬 50 x 高 11 cm", weight: "查不到", thermal: "透氣布套；無涼感膠層", origin: "產地與第三方認證查不到", care: "布套可 60°C 機洗；泡棉核心勿機洗",
      description: "小床想放一顆能換高度的枕頭，這款 33×50 公分波浪記憶枕有 11 和 9 公分兩側。兩種密度的泡棉提供不同支撐感，側睡、仰睡都可試躺。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/rosenskarm-art-70444367"], pros: ["價格低", "雙面高度", "100 天人體工學枕試用政策"], cons: ["枕面較小", "淨重查不到", "沒有涼感層"], bestFor: "想低成本試人體工學記憶枕的側睡／仰睡成人。", recommendation: "CP 值高但枕面僅 33x50；翻身幅度大者先確認空間。", warranty: "IKEA 台灣人體工學枕 100 天試用依官網細則；耐用保固年限未標示。", tags: ["CP值", "雙面高度", "100天試用", "台灣官方"],
    },
    {
      id: "pillow-ikea-klubbsporre", variantFamily: "ikea-klubbsporre", brand: "IKEA", model: "804.460.97", name: "IKEA KLUBBSPORRE 涼感記憶枕 41x70x13 804.460.97", type: "memory_foam", typeSpec: "涼感膠層記憶泡棉完整成品枕", budget: "mid", rank: 14, score: 83, price: 1799,
      priceConfidence: "2026-11-05 人工核對同型號原SKU公開報價；供貨與優惠條件見註記。",
      priceNote: "2026-11-05 人工覆核：IKEA台灣原exact-SKU與尺寸主商品現價1799元，線上購物明示有庫存；昨日折價未再現，不採選單其他尺寸加減價。運費依原頁另計。 不扣個人化折價券、點數、信用卡回饋或贈品價值。",
      image: "https://www.ikea.com/us/en/images/products/klubbsporre__0792296_pe764700_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/klubbsporre-art-80446097", buyLabel: "IKEA 台灣（804.460.97）",
      sleep: "人體工學輪廓，側睡／仰睡", cover: "可拆洗透氣布套", core: "記憶泡棉＋單面涼感膠層與通風孔", height: "高 13 cm／中高支撐", size: "長 41 x 寬 70 x 高 13 cm", weight: "查不到", thermal: "涼感膠層與通風孔；官方目錄涼感等級三星", origin: "產地與第三方認證查不到", care: "布套可機洗；泡棉核心與膠層不可機洗",
      description: "夏天喜歡翻到枕頭較涼的那面，可將這顆記憶枕的涼感膠層朝上。41×70 公分枕面帶有通風孔，高 13 公分，適合側睡或仰睡。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/klubbsporre-art-80446097"], pros: ["寬枕面", "涼感膠層", "100 天試用"], cons: ["13 cm 對窄肩可能過高", "淨重查不到", "膠層只能單面使用"], bestFor: "肩寬較大、想要側仰睡支撐與單面涼感者。", recommendation: "先比較 13 cm 與自己的肩頸落差；涼感層不等同整夜恆溫。", warranty: "IKEA 台灣人體工學枕 100 天試用依官網細則；耐用保固年限未標示。", tags: ["涼感", "側仰睡", "100天試用", "台灣官方"],
    },
    {
      id: "pillow-ikea-hargangel", variantFamily: "ikea-hargangel", brand: "IKEA", model: "404.947.83", name: "IKEA HÅRGÄNGEL 涼感記憶枕 41x71x13 404.947.83", type: "memory_foam", typeSpec: "涼感膠記憶泡棉完整成品枕", budget: "mid", rank: 15, score: 83, price: 1799,
      image: "https://www.ikea.com/us/en/images/products/hargangel__0974000_pe812248_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/hargangel-art-40494783", buyLabel: "IKEA 台灣（404.947.83）",
      sleep: "人體工學輪廓，側睡／仰睡", cover: "可拆洗布套", core: "記憶泡棉＋涼感膠層與通風孔", height: "高 13 cm／中高支撐", size: "長 41 x 寬 71 x 高 13 cm", weight: "查不到", thermal: "涼感膠、通風孔；官方目錄涼感等級三星", origin: "產地與第三方認證查不到", care: "布套可機洗；泡棉核心與膠層勿機洗",
      description: "側睡時臉頰容易發熱，這款淺藍色記憶枕以涼感膠層搭配通風孔。41×71 公分的枕面高 13 公分，仰睡時也能使用，布套可拆下清洗。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/hargangel-art-40494783"], pros: ["寬枕面", "涼感與通風", "官方頁明示再創低價"], cons: ["窄肩者可能過高", "淨重查不到", "涼感受環境影響"], bestFor: "偏高枕、希望增加散熱的側睡／仰睡成人。", recommendation: "現價已由官方明示為再創低價；仍以 13 cm 是否適合為首要條件。", warranty: "IKEA 台灣人體工學枕 100 天試用依官網細則；耐用保固年限未標示。", tags: ["涼感", "再創低價", "100天試用", "台灣官方"],
      historicalLow: { status: "found", amount: 1799, currency: "TWD", converted: 1799, sourceUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/hargangel-art-40494783", sourceTitle: "IKEA 台灣 HÅRGÄNGEL 404.947.83 人體工學枕", evidenceSnippet: "確切商品頁與官方目錄顯示『再創低價』，現價 NT$1,799、之前價格 NT$1,999。", sourceKind: "official_sale", confidence: "high", checkedAt: "2026-09-01", note: "採用 IKEA 台灣確切 SKU 404.947.83 的官方再創低價標示；僅代表本次可驗證的官方降價，不延伸為無限期全網最低。" },
    },
    {
      id: "pillow-ikea-kvarnven-side-back", variantFamily: "ikea-kvarnven", brand: "IKEA", model: "105.073.48", name: "IKEA KVARNVEN 側仰睡人體工學枕 39x69x13 105.073.48", type: "memory_foam", typeSpec: "蜂巢涼感記憶泡棉完整成品枕", budget: "mid", rank: 16, score: 82, price: 1999,
      priceConfidence: "2026-11-05 人工核對同型號原SKU公開報價；供貨與優惠條件見註記。",
      priceNote: "2026-11-05 人工覆核：IKEA台灣原exact-SKU與尺寸主商品現價1999元，線上購物明示有庫存；昨日折價未再現，不採選單其他尺寸加減價。運費依原頁另計。 不扣個人化折價券、點數、信用卡回饋或贈品價值。",
      image: "https://www.ikea.com/us/en/images/products/kvarnven__1024081_pe833414_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/kvarnven-art-10507348", buyLabel: "IKEA 台灣（側仰睡 105.073.48）",
      sleep: "側睡／仰睡版本", cover: "冰涼蜂巢織面可拆洗布套", core: "記憶泡棉層壓核心", height: "高 13 cm／側仰睡穩固支撐", size: "長 39 x 寬 69 x 高 13 cm", weight: "查不到", thermal: "蜂巢涼感織面、官方目錄涼感等級二星", origin: "產地與第三方認證查不到", care: "布套依標籤機洗；泡棉核心勿機洗",
      description: "喜歡枕面涼爽又需要較高支撐，可選 39×69 公分、高 13 公分的側仰睡款。蜂巢織面包覆記憶泡棉，流汗後能把外層布套拆洗。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/kvarnven-art-10507348"], pros: ["13 cm 支撐", "蜂巢涼感面", "確切版本 URL"], cons: ["淨重查不到", "高枕不適合所有肩寬", "系列版本易買錯"], bestFor: "肩寬與床墊條件適合 13 cm 的側睡／仰睡者。", recommendation: "同系列兩版只差外觀不成立；本款以 13 cm 與側仰睡官方 SKU 計數。", warranty: "IKEA 台灣人體工學枕 100 天試用依官網細則；耐用保固年限未標示。", tags: ["側仰睡", "涼感", "13cm", "台灣官方"],
    },
    {
      id: "pillow-ikea-kvarnven-stomach", variantFamily: "ikea-kvarnven", brand: "IKEA", model: "805.132.18", name: "IKEA KVARNVEN 趴睡人體工學枕 39x69x10 805.132.18", type: "memory_foam", typeSpec: "蜂巢涼感記憶泡棉完整成品枕", budget: "mid", rank: 17, score: 81, price: 1699,
      priceConfidence: "2026-09-01 Chrome 已查核 805.132.18 確切新品頁與所選版本，頁面現價為 NT$1,699；不把其他尺寸、包數或贈品價套用。",
      priceNote: "2026-11-01 IKEA選定完整產品編號原頁為線上購物及物流中心缺貨／到貨通知；部分實體分店庫存不當作線上現貨，保留原參考價，不視為停產。",
      image: "https://www.ikea.com/us/en/images/products/kvarnven__1024077_pe833412_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/kvarnven-art-80513218", buyLabel: "IKEA 台灣（趴睡 805.132.18）",
      sleep: "趴睡／偏低枕版本", cover: "冰涼蜂巢織面可拆洗布套", core: "記憶泡棉層壓核心", height: "高 10 cm／趴睡較低支撐", size: "長 39 x 寬 69 x 高 10 cm", weight: "查不到", thermal: "蜂巢涼感織面", origin: "產地與第三方認證查不到", care: "布套依標籤機洗；泡棉核心勿機洗",
      description: "趴睡時想讓頭部靠近床面，這款 39×69 公分記憶枕採 10 公分低枕設計。蜂巢織面的涼感布套貼近臉頰，可單獨拆下清洗。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/kvarnven-art-80513218"], pros: ["較低 10 cm", "蜂巢涼感面", "寬枕面"], cons: ["側睡可能支撐不足", "淨重查不到", "系列版本易買錯"], bestFor: "趴睡或明確偏好較低枕的成人。", recommendation: "列為趴睡候選；側睡肩寬大者不應因同系列評價直接選這版。", warranty: "IKEA 台灣人體工學枕 100 天試用依官網細則；耐用保固年限未標示。", tags: ["趴睡推薦", "低枕", "10cm", "台灣官方"],
    },
    {
      id: "pillow-ikea-bjorkpyrola", variantFamily: "ikea-bjorkpyrola", brand: "IKEA", model: "404.701.07", name: "IKEA BJÖRKPYROLA 涼感記憶枕 33x50 404.701.07", type: "memory_foam", typeSpec: "涼感粒子記憶泡棉完整成品枕", budget: "value", rank: 18, score: 81, price: 649,
      image: "https://www.ikea.com/us/en/images/products/bjorkpyrola__0795702_pe766161_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/bjorkpyrola-art-40470107", buyLabel: "IKEA 台灣（404.701.07）",
      sleep: "人體工學輪廓，側睡／仰睡", cover: "尼龍可拆洗布套", core: "含涼感膠粒的記憶泡棉", height: "未標示／中等輪廓支撐", size: "長 33 x 寬 50 cm", weight: "查不到", thermal: "涼感膠粒；官方目錄涼感等級一星", origin: "產地與第三方認證查不到", care: "布套可 60°C 機洗；泡棉核心勿機洗",
      description: "窄床或宿舍想換小一點的涼感枕，這顆 33×50 公分記憶枕在泡棉中加入涼感膠粒。側睡與仰睡都能用，尼龍布套可拆下機洗。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/bjorkpyrola-art-40470107"], pros: ["價格低", "涼感膠粒", "人體工學輪廓"], cons: ["高度查不到", "枕面較小", "淨重查不到"], bestFor: "想以低預算試涼感記憶枕且翻身幅度不大者。", recommendation: "缺少高度是主要風險；購前應現場量測或試躺，不用包裝 11 cm 代替本體高度。", warranty: "IKEA 台灣人體工學枕 100 天試用依官網細則；耐用保固年限未標示。", tags: ["入門", "涼感粒子", "小枕面", "台灣官方"],
    },
    {
      id: "pillow-ikea-isranunkel", variantFamily: "ikea-isranunkel", brand: "IKEA", model: "905.767.38", name: "IKEA ISRANUNKEL 蝴蝶型記憶枕 41x71x12 905.767.38", type: "memory_foam", typeSpec: "蝴蝶型記憶泡棉完整成品枕", budget: "mid", rank: 19, score: 80, price: 1299,
      image: "https://www.ikea.com/us/en/images/products/isranunkel__1268133_pe928637_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/isranunkel-art-90576738", buyLabel: "IKEA 台灣（905.767.38）",
      sleep: "蝴蝶型，高側適合側／仰睡、低側適合趴睡", cover: "可拆洗布套", core: "超柔軟記憶泡棉", height: "高 12／低 9 cm／柔軟多睡姿支撐", size: "長 41 x 寬 71 x 高 12 cm", weight: "查不到", thermal: "所查頁未標示涼感功能", origin: "產地與第三方認證查不到", care: "布套可拆下以 60°C 機洗；泡棉核心勿機洗",
      description: "習慣側睡又偶爾趴睡，可轉動 41×71 公分蝴蝶型記憶枕換邊。12 公分高側可供側睡或仰睡，9 公分低側留給趴睡，枕芯偏柔軟。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/isranunkel-art-90576738"], pros: ["多睡姿", "寬枕面", "雙高度"], cons: ["造型特殊需試躺", "淨重查不到", "沒有涼感標示"], bestFor: "夜間會換睡姿、希望可抱枕邊但仍是成人頭枕用途者。", recommendation: "這是成人睡眠枕而非抱枕；仍應確認手臂開口是否壓迫肩膀。", warranty: "IKEA 台灣人體工學枕 100 天試用依官網細則；耐用保固年限未標示。", tags: ["多睡姿", "蝴蝶枕型", "雙高度", "台灣官方"],
    },
    {
      id: "pillow-ikea-pilspinnare-high", variantFamily: "ikea-pilspinnare", brand: "IKEA", model: "505.871.16", name: "IKEA PILSPINNARE 羽絨羽毛高枕 50x80 505.871.16", type: "down", typeSpec: "鴨毛／鴨絨完整成品枕", budget: "mid", rank: 20, score: 79, price: 649,
      image: "https://www.ikea.com/us/en/images/products/pilspinnare__1300769_pe937182_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/pilspinnare-art-50587116", buyLabel: "IKEA 台灣（高枕 505.871.16）",
      sleep: "高枕，側睡／仰睡", cover: "252 織棉質表布", core: "鴨毛與鴨絨，填充物羽毛比例 90%", height: "高枕／飽滿柔軟", size: "長 50 x 寬 80 cm", weight: "1.215 kg", thermal: "棉質透氣排濕", origin: "產地與第三方認證查不到", care: "60°C 機洗；低溫滾筒烘至羽絨羽毛完全乾燥",
      description: "側睡喜歡有蓬鬆感的高枕，這顆 50×80 公分枕頭以 252 織棉布包覆鴨毛和鴨絨。填充物有九成鴨毛，整顆可機洗，洗後需充分烘乾。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/pilspinnare-art-50587116"], pros: ["價格親民", "高枕版本明確", "可 60°C 洗"], cons: ["需烘乾設備", "天然填充可能有氣味", "高度沒有公分值"], bestFor: "想用低門檻嘗試天然羽毛高枕的側睡／仰睡者。", recommendation: "高低兩版不可只看相同圖片；購買連結與 SKU 已固定高枕版本。", warranty: "IKEA 台灣官方退換與品質政策；枕芯耐用保固年限未標示。", tags: ["羽絨羽毛", "高枕", "可機洗", "台灣官方"],
    },
    {
      id: "pillow-3m-anti-005", variantFamily: "3m-longlife-antibacterial-washable", brand: "3M", model: "ANTI 005", name: "3M 長效抗菌防蟎水洗枕 加高支撐型 ANTI 005", type: "fiber", typeSpec: "聚酯纖維可水洗完整成品枕", budget: "mid", rank: 21, score: 79, price: 1599,
      image: "https://img.91app.com/webapi/imagesV3/Original/SalePage/7759499/0/639171483716670000?v=1", buyUrl: "https://shop.3m.com.tw/SalePage/Index/7759499", buyLabel: "3M 台灣官方商城（ANTI 005）",
      sleep: "加高支撐型，偏高或偏硬枕需求", cover: "100% 聚酯纖維防蟎表布", core: "再生寶特瓶來源可水洗聚酯纖維棉", height: "高 17–23 cm／加高偏硬支撐", size: "長 70 x 寬 48 x 高 23 cm", weight: "查不到", thermal: "透氣纖維枕心，未標示涼感等級", origin: "BSMI M34661；台灣製造", care: "官方標示可水洗 36 次；依洗標完整乾燥",
      description: "覺得一般纖維枕太軟、太低，可試 48×70 公分的加高支撐型。這款防蟎水洗枕以再生聚酯纖維棉填充，高約 17 至 23 公分，觸感偏硬。",
      descriptionSources: ["https://shop.3m.com.tw/SalePage/Index/7759499"], pros: ["加高支撐", "可水洗 36 次", "台灣製造"], cons: ["對多數仰睡者可能過高", "只有包裝重量、淨重查不到", "高度會因使用而變"], bestFor: "肩寬較大、明確偏好高硬枕的側睡成人。", recommendation: "17–23 cm 為可變形範圍，不應視為固定使用高度；先試躺再買。", warranty: "3M 台灣官方通路與客服；耐用保固年限未標示，退換依官方商城條款。", tags: ["加高", "偏硬", "可水洗", "台灣製造"],
    },
    {
      id: "pillow-3m-anti-004", variantFamily: "3m-longlife-antibacterial-washable", brand: "3M", model: "ANTI 004", name: "3M 長效抗菌防蟎水洗枕 加高型 ANTI 004", type: "fiber", typeSpec: "聚酯纖維可水洗完整成品枕", budget: "mid", rank: 22, score: 78, price: 1299,
      image: "https://img.91app.com/webapi/imagesV3/Original/SalePage/7759465/0/639183432440870000?v=1", buyUrl: "https://shop.3m.com.tw/SalePage/Index/7759465", buyLabel: "3M 台灣官方商城（ANTI 004）",
      sleep: "加高型，偏高枕需求", cover: "100% 聚酯纖維防蟎表布", core: "再生寶特瓶來源可水洗聚酯纖維棉", height: "高 15–21 cm／加高柔彈", size: "長 70 x 寬 48 x 高 21 cm", weight: "查不到", thermal: "透氣纖維枕心，未標示涼感等級", origin: "BSMI M34661；台灣製造", care: "官方標示可水洗 36 次；依洗標完整乾燥",
      description: "喜歡高枕但偏好柔彈觸感，這款 48×70 公分的加高型防蟎枕高約 15 至 21 公分。枕芯採再生寶特瓶製成的聚酯纖維棉，整顆可水洗。",
      descriptionSources: ["https://shop.3m.com.tw/SalePage/Index/7759465"], pros: ["高度版本明確", "可水洗 36 次", "台灣製造"], cons: ["淨重查不到", "15–21 cm 仍偏高", "聚酯纖維會隨使用壓縮"], bestFor: "需要比標準型更高的側睡成人。", recommendation: "先與 ANTI 003／005 的裸枕高度範圍比較，不用包裝外觀選版本。", warranty: "3M 台灣官方通路與客服；耐用保固年限未標示，退換依官方商城條款。", tags: ["加高", "防蟎", "可水洗", "台灣製造"],
    },
    {
      id: "pillow-hola-malaysia-latex-side", variantFamily: "hola-malaysia-latex-side", brand: "HOLA", model: "016582346", name: "HOLA 馬來西亞乳膠枕 正側睡型 H8.5/12.5 016582346", type: "latex", typeSpec: "天然乳膠完整成品枕", budget: "mid", rank: 23, score: 78, price: 1608,
      priceConfidence: "2026-09-01 Chrome 已查核 016582346 確切新品頁與所選版本，頁面現價為 NT$1,608；不把其他尺寸、包數或贈品價套用。",
      priceNote: "2026-10-31 HOLA同貨號頁顯示1447元但宅配補貨中；保留原參考價1608元並標示現貨未確認，不用缺貨價充現價或當停產。",
      image: "https://pcm.trplus.com.tw/1000x1000/sys-master/productImages/hd2/h53/12737724088350/000000000016582346-gallery-01-20260527140603838.jpg", buyUrl: "https://www.hola.com.tw/p/016582346", buyLabel: "HOLA 和樂家居（016582346）",
      sleep: "正側兩用，高低區對應仰睡／側睡", cover: "可拆式枕套，纖維比例查不到", core: "馬來西亞 100% 天然乳膠、Dunlop 工藝", height: "高 8.5／12.5 cm／柔 Q 支撐", size: "長 55 x 寬 37 x 高 12.5 cm", weight: "1.01 kg", thermal: "乳膠孔洞透氣", origin: "台灣製造；乳膠原料來自馬來西亞", care: "枕套低溫柔洗；枕芯不可水洗或曝曬",
      description: "從仰睡轉為側睡時，可在 8.5 和 12.5 公分兩種枕高之間選擇。這顆 55×37 公分正側睡枕用馬來西亞天然乳膠製成，枕芯有透氣孔。",
      descriptionSources: ["https://www.hola.com.tw/p/016582346"], pros: ["完整尺寸與重量", "高低區", "HOLA 門市可試"], cons: ["枕面較小", "核心不可水洗", "天然乳膠觸感需試"], bestFor: "想在台灣門市試高低區天然乳膠枕者。", recommendation: "官方規格高度以 12.5 cm 為整體高點；不要把名稱中的 8.5 cm 當成全枕高度。", warranty: "HOLA 台灣門市與官網售後；商品保固年限未標示。", tags: ["正側兩用", "天然乳膠", "台灣製造", "門市試躺"],
    },
    {
      id: "pillow-dunlopillo-classic-standard", variantFamily: "dunlopillo-comfort-classic-standard", brand: "Dunlopillo", model: "69e85a35bb09d03c8df9915c", name: "Dunlopillo 護頸經典乳膠枕 基本型 69e85a35bb09d03c8df9915c", type: "latex", typeSpec: "天然乳膠完整成品枕", budget: "mid", rank: 24, score: 77, price: 2299,
      image: "https://img.shoplineapp.com/media/image_clips/6a8ea5794f64309104193ad2/original.png?1787733367=&owner_id=5b0ba3cd8d1db934d500719a", buyUrl: "https://www.dunlopillo.com.tw/products/dunlopillo-natural-latex-pillow-classic-standard", buyLabel: "Dunlopillo 台灣官方（基本型）",
      sleep: "中間高、兩側低的弧面，適合睡中／中低枕與多睡姿", cover: "外枕套材質在確切頁未標示", core: "天然乳膠核心", height: "高 11.5 cm／中低柔彈支撐", size: "長 60 x 寬 40 x 高 11.5 cm", weight: "查不到", thermal: "乳膠彈性與孔洞；涼感等級未標示", origin: "產地與第三方認證在確切頁未標示", care: "確切頁未列清潔方式；乳膠核心避免機洗、曝曬，以產品洗標為準",
      description: "偏好中低枕又喜歡翻身時枕面迅速回彈，這顆 60×40 公分天然乳膠枕高約 11.5 公分。中央略高、兩側較低，弧面帶有通風孔。",
      descriptionSources: ["https://www.dunlopillo.com.tw/products/dunlopillo-natural-latex-pillow-classic-standard"], pros: ["尺寸與高度清楚", "多睡姿弧面", "台灣代理客服"], cons: ["淨重查不到", "產地與認證未標示", "清潔資訊不足"], bestFor: "偏好中低枕與乳膠回彈、希望台灣官方代理售後者。", recommendation: "官方 JSON-LD SKU 已固定基本型；不要與工學型 2,499 元款混算。", warranty: "Dunlopillo 台灣代理客服；確切頁未列保固年限，依官方售後條款。", tags: ["中低枕", "天然乳膠", "台灣代理"],
    },
    {
      id: "pillow-ikea-senapsmott-high", variantFamily: "ikea-senapsmott-high", brand: "IKEA", model: "705.803.26", name: "IKEA SENAPSMOTT 涼感纖維高枕 50x80 705.803.26", type: "fiber", typeSpec: "嫘縈／聚酯纖維完整成品枕", budget: "mid", rank: 25, score: 77, price: 899,
      priceConfidence: "2026-11-05 人工核對同型號原SKU公開報價；供貨與優惠條件見註記。",
      priceNote: "2026-11-05 人工覆核：IKEA台灣原exact-SKU與尺寸主商品現價899元，線上購物明示有庫存；昨日折價未再現，不採選單其他尺寸加減價。運費依原頁另計。 不扣個人化折價券、點數、信用卡回饋或贈品價值。",
      image: "https://www.ikea.com/us/en/images/products/senapsmott__1026793_pe834527_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/senapsmott-art-70580326", buyLabel: "IKEA 台灣（705.803.26）",
      sleep: "高枕，側睡／仰睡", cover: "聚酯纖維／嫘縈混紡表布，186 織", core: "嫘縈與聚酯纖維混合填充", height: "高枕／柔軟飽滿；公分高度查不到", size: "長 50 x 寬 80 cm", weight: "1.03 kg", thermal: "吸濕透氣散熱布料；官方涼感等級二星", origin: "產地與第三方認證查不到", care: "60°C 機洗並依洗標完全乾燥",
      description: "仰睡或側睡容易流汗，這款 50×80 公分高枕採用吸濕散熱布料，內層混合嫘縈與聚酯纖維。整顆可用 60°C 機洗，方便定期清潔。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/senapsmott-art-70580326"], pros: ["可 60°C 洗", "官方總重量", "涼感表布"], cons: ["沒有公分高度", "涼感受氣候影響", "高枕需試"], bestFor: "希望整顆可洗、又想兼顧散熱的側睡／仰睡者。", recommendation: "散熱效果依環境不同；仍先以高度與清洗乾燥條件篩選。", warranty: "IKEA 台灣官方退換與品質政策；枕芯耐用保固年限未標示。", tags: ["涼感", "高枕", "可機洗", "台灣官方"],
    },
    {
      id: "pillow-ikea-gaffelklocka", variantFamily: "ikea-gaffelklocka-high", brand: "IKEA", model: "406.286.26", name: "IKEA GAFFELKLOCKA 高支撐纖維枕 50x80 406.286.26", type: "fiber", typeSpec: "空心聚酯纖維完整成品枕", budget: "mid", rank: 26, score: 76, price: 999,
      priceConfidence: "2026-11-05 人工核對同型號原SKU公開報價；供貨與優惠條件見註記。",
      priceNote: "2026-11-05 人工覆核：IKEA台灣原exact-SKU與尺寸主商品現價999元，線上購物明示有庫存；昨日折價未再現，不採選單其他尺寸加減價。運費依原頁另計。 不扣個人化折價券、點數、信用卡回饋或贈品價值。",
      image: "https://www.ikea.com/us/en/images/products/gaffelklocka__1438622_pe984835_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/gaffelklocka-art-40628626", buyLabel: "IKEA 台灣（406.286.26）",
      sleep: "偏硬高枕，側睡／仰睡", cover: "棉／萊賽爾混紡表布＋側邊網眼布", core: "再生材料空心聚酯纖維", height: "高枕／偏硬支撐；公分高度查不到", size: "長 50 x 寬 80 cm", weight: "0.96 kg", thermal: "棉／萊賽爾排濕與側網眼通風", origin: "通過 CAN/CGSB 4.2 No.27.5 與 EN ISO 12952-1 耐燃測試；產地查不到", care: "60°C 機洗並依洗標完全乾燥",
      description: "側睡偏愛硬一點的高枕，這顆 50×80 公分枕頭採再生中空聚酯纖維填充。棉與萊賽爾混紡表布搭配側邊網眼，讓空氣能從枕側流通。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/gaffelklocka-art-40628626"], pros: ["偏硬支撐", "側網眼通風", "可 60°C 洗"], cons: ["高度沒有公分值", "偏硬不適合所有人", "新款使用者資料較少"], bestFor: "需要高硬纖維枕、重視可洗與通風的側睡者。", recommendation: "偏硬和高枕是明確取捨；仰睡者先測是否推高下巴。", warranty: "IKEA 台灣官方退換與品質政策；枕芯耐用保固年限未標示。", tags: ["偏硬", "高枕", "網眼透氣", "台灣官方"],
    },
    {
      id: "pillow-3m-anti-003", variantFamily: "3m-longlife-antibacterial-washable", brand: "3M", model: "ANTI 003", name: "3M 長效抗菌防蟎水洗枕 標準型 ANTI 003", type: "fiber", typeSpec: "聚酯纖維可水洗完整成品枕", budget: "value", rank: 27, score: 76, price: 1199,
      image: "https://img.91app.com/webapi/imagesV3/Original/SalePage/7759430/0/639222290967670000?v=1", buyUrl: "https://shop.3m.com.tw/SalePage/Index/7759430", buyLabel: "3M 台灣官方商城（ANTI 003）",
      sleep: "標準型，喜歡適中或偏軟枕心者", cover: "100% 聚酯纖維防蟎表布", core: "再生寶特瓶來源可水洗聚酯纖維棉", height: "高 13–19 cm／適中或偏軟", size: "長 70 x 寬 48 x 高 19 cm", weight: "查不到", thermal: "透氣纖維枕心，未標示涼感等級", origin: "BSMI M34661；台灣製造", care: "官方標示可水洗 36 次；依洗標完整乾燥",
      description: "想定期清洗整顆枕頭，又喜歡適中偏軟的支撐，可選 48×70 公分標準型防蟎水洗枕。再生聚酯纖維棉填充，枕高約 13 至 19 公分。",
      descriptionSources: ["https://shop.3m.com.tw/SalePage/Index/7759430"], pros: ["台灣製造", "可水洗 36 次", "標準高度家族"], cons: ["淨重查不到", "高度會隨壓縮改變", "聚酯纖維不等同天然填充"], bestFor: "過敏環境中重視整顆可洗與台灣製造的成人。", recommendation: "若肩寬大或習慣高硬枕，再比較 ANTI 004／005，不以包裝重量判斷支撐。", warranty: "3M 台灣官方通路與客服；耐用保固年限未標示。", tags: ["防蟎", "可水洗", "台灣製造", "標準型"],
    },
    {
      id: "pillow-nitori-n-hotel3-std", variantFamily: "nitori-n-hotel3-std", brand: "NITORI", model: "7550721", name: "NITORI 飯店式樣枕 N HOTEL3 STD 7550721", type: "fiber", typeSpec: "超極細聚酯纖維完整成品枕", budget: "value", rank: 28, score: 75, price: 549,
      image: "https://nitorimain.blob.core.windows.net/products/75/7550721_01.jpg", buyUrl: "https://www.nitori-net.tw/product/7550721s", buyLabel: "NITORI 宜得利台灣（7550721）",
      issueSources: [
        { platform: "PTT", targetHost: "ptt.cc", query: "site:ptt.cc \"7550721\" 枕頭", queryUrl: "https://tw.search.yahoo.com/search?p=site%3Aptt.cc%20%227550721%22%20%E6%9E%95%E9%A0%AD" },
        { platform: "Mobile01", targetHost: "mobile01.com", query: "site:mobile01.com \"7550721\" 枕頭", queryUrl: "https://tw.search.yahoo.com/search?p=site%3Amobile01.com%20%227550721%22%20%E6%9E%95%E9%A0%AD" },
      ],
      sleep: "標準尺寸中枕，官方定位適合仰睡", cover: "聚酯纖維 86%／尼龍 14% 緞面觸感表布", core: "100% 超極細聚酯纖維填充", height: "高約 15 cm／偏軟", size: "寬 40 x 深 60 x 高 15 cm", weight: "查不到", thermal: "未標示涼感；超細纖維著重柔順與彈性", origin: "越南製造；第三方認證查不到", care: "使用洗衣網機洗並完全乾燥；枕套另售",
      description: "仰睡喜歡飯店枕柔軟蓬鬆的觸感，這顆標準中枕以超細聚酯纖維填充，外層摸起來像緞面。枕面 40×60 公分、高約 15 公分，可放入洗衣網機洗。",
      descriptionSources: ["https://www.nitori-net.tw/product/7550721s"], pros: ["標準尺寸", "可機洗", "台灣門市通路"], cons: ["只公布填充物重量，淨重查不到", "偏軟支撐因人而異", "未標示涼感"], bestFor: "預算有限、偏好中高度與柔軟飯店式觸感的仰睡成人。", recommendation: "官方 15 cm 是未承壓高度；仍需依肩寬、床墊軟硬與實際頸部對齊試躺。", warranty: "NITORI 宜得利台灣門市與官網售後；保固年限未標示。", tags: ["仰睡推薦", "飯店式", "標準尺寸", "可機洗", "台灣門市"],
    },
    {
      id: "pillow-ikea-bruksvara-high", variantFamily: "ikea-bruksvara-high", brand: "IKEA", model: "205.603.64", name: "IKEA BRUKSVARA 聚酯纖維高枕 50x80 205.603.64", type: "fiber", typeSpec: "聚酯纖維完整成品枕", budget: "value", rank: 29, score: 74, price: 499,
      priceConfidence: "2026-11-05 人工核對同型號原SKU公開報價；供貨與優惠條件見註記。",
      priceNote: "2026-11-05 人工覆核：IKEA台灣原exact-SKU與尺寸主商品現價499元，線上購物明示有庫存；昨日折價未再現，不採選單其他尺寸加減價。運費依原頁另計。 不扣個人化折價券、點數、信用卡回饋或贈品價值。",
      image: "https://www.ikea.com/us/en/images/products/bruksvara__1181647_pe896725_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/bruksvara-art-20560364", buyLabel: "IKEA 台灣（205.603.64）",
      sleep: "高枕，側睡／仰睡", cover: "刷色微纖維表布，158 織", core: "聚酯纖維填充", height: "高枕／柔軟；公分高度查不到", size: "長 50 x 寬 80 cm", weight: "0.88 kg", thermal: "合成纖維透氣快乾，無涼感等級", origin: "產地與第三方認證查不到", care: "60°C 機洗並依洗標完全乾燥",
      description: "客房想放好清洗的高枕，這顆 50×80 公分枕頭以微纖維表布包覆聚酯纖維。可供側睡或仰睡使用，整顆能用 60°C 機洗。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/bruksvara-art-20560364"], pros: ["低價", "可 60°C 洗", "總重量明確"], cons: ["高度查不到", "纖維會逐漸壓縮", "無溫控功能"], bestFor: "租屋、備用房或需要經常清洗的成人。", recommendation: "適合低成本試高枕；需接受合成纖維蓬鬆度會隨時間變化。", warranty: "IKEA 台灣官方退換與品質政策；枕芯耐用保固年限未標示。", tags: ["入門", "高枕", "可機洗", "台灣官方"],
    },
    {
      id: "pillow-ikea-pilspinnare-low", variantFamily: "ikea-pilspinnare", brand: "IKEA", model: "905.871.38", name: "IKEA PILSPINNARE 羽絨羽毛低枕 50x80 905.871.38", type: "down", typeSpec: "鴨毛／鴨絨完整成品枕", budget: "value", rank: 30, score: 73, price: 549,
      image: "https://www.ikea.com/us/en/images/products/pilspinnare__1300769_pe937182_s5.jpg?f=s", buyUrl: "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/pilspinnare-art-90587138", buyLabel: "IKEA 台灣（低枕 905.871.38）",
      sleep: "低枕，官方定位趴睡", cover: "252 織棉質表布", core: "鴨毛與鴨絨填充", height: "低枕／柔軟低支撐", size: "長 50 x 寬 80 cm", weight: "1.065 kg", thermal: "棉質透氣排濕", origin: "產地與第三方認證查不到", care: "60°C 機洗；低溫滾筒烘至羽絨羽毛完全乾燥",
      description: "常趴睡且喜歡鬆軟枕面，可選 50×80 公分的鴨毛鴨絨低枕。252 織棉布接觸臉頰，整顆可機洗，洗後需用低溫把內層羽毛烘乾。",
      descriptionSources: ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/pilspinnare-art-90587138"], pros: ["低價天然填充", "趴睡版本明確", "可 60°C 洗"], cons: ["側睡支撐可能不足", "需烘乾設備", "天然填充可能有氣味"], bestFor: "明確習慣趴睡或偏好低柔枕的成人。", recommendation: "不要因與高枕版同圖而混買；購買網址與 SKU 已固定低枕。", warranty: "IKEA 台灣官方退換與品質政策；枕芯耐用保固年限未標示。", tags: ["趴睡推薦", "低枕", "羽絨羽毛", "台灣官方"],
    },
  ].map(makeProduct);

  products.push({
  "id": "pillow-tempur-millennium-smartcool-small",
  "category": "pillow",
  "brand": "TEMPUR",
  "model": "0001209111",
  "name": "丹普新永恆千禧感溫枕 SmartCool SMALL 0001209111",
  "type": "memory_foam",
  "budget": "premium",
  "channel": "tw",
  "rank": 31,
  "variantFamily": "tempur-millennium-smartcool",
  "score": 86,
  "topPick": false,
  "installation": {
    "status": "not_stated",
    "note": "成人完整成品枕，無需到府安裝；拆封前確認所選SKU、枕高及寢具退換條件。"
  },
  "price": {
    "currency": "TWD",
    "amount": 8880,
    "converted": 8880,
    "basis": "retailer_current",
    "confidence": "2026-10-23 TEMPUR台灣官方原頁及產品JSON核對0001209111 SMALL variant=47934674501787，公開價8880且available=true；非會員券價，其他尺寸不混用。"
  },
  "image": "https://cdn.shopify.com/s/files/1/0405/4096/2971/products/TEMPUR-Millennium-Pillow-with-SmartCool-Technology.jpg?v=1655456891",
  "buyUrl": "https://shop.tw.tempur.com/products/ergoplus-pillow-smartcool%E6%96%B0%E6%B0%B8%E6%81%86%E5%8D%83%E7%A6%A7%E6%84%9F%E6%BA%AB%E6%9E%95?variant=47934674501787",
  "buyLabel": "TEMPUR 台灣官方商城（SmartCool SMALL）",
  "specs": [
    "類型：人體工學記憶泡棉完整成品枕",
    "枕型／睡姿：前傾雙側翼人體工學枕，官方定位仰睡",
    "表布材質：SmartCool涼感可拆洗布套；完整纖維比例未標示",
    "填充／核心材質：TEMPUR丹普感溫材質；配方未標示",
    "高度／軟硬度：Small，高 9.5/5 cm，量化硬度未標示",
    "尺寸：長 54 x 寬 32 x 高 9.5/5 cm",
    "重量：查不到",
    "透氣／溫控：SmartCool Technology涼感布套，實際感受依環境及枕套而異",
    "認證／產地：Oeko-Tex Standard 100布套、CE第一類醫療設備標誌；產地查不到",
    "清潔保養：布套拆下、翻面並拉上拉鍊後於60°C以下水洗；核心清潔依原廠保養規範"
  ],
  "description": "仰睡時容易覺得枕套悶熱，可選附有 SmartCool 涼感布套的小號感溫枕。54×32 公分枕面設有前傾雙側翼，高低處為 9.5 和 5 公分。",
  "descriptionSources": ["https://shop.tw.tempur.com/products/ergoplus-pillow-smartcool%E6%96%B0%E6%B0%B8%E6%81%86%E5%8D%83%E7%A6%A7%E6%84%9F%E6%BA%AB%E6%9E%95?variant=47934674501787"],
  "pros": [
    "SmartCool涼感可拆洗布套",
    "台灣官方三年保固",
    "仰睡導向側翼支撐"
  ],
  "cons": [
    "側翼枕型須先確認頸部角度",
    "台灣官網未列單枕淨重",
    "高單價且拆封退換須先確認"
  ],
  "bestFor": "已實際試躺並確認SMALL支撐高度，偏好仰睡及涼感布套者。",
  "recommendation": "作為同枕型舊款的SmartCool升級候選；先在門市試躺，確認頸部角度、床墊軟硬及枕高，不以價格或新字樣代替睡姿適配。",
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
    "note": "已核台灣官方SMALL 0001209111現價8880；FindPrice完整SKU與飛比SmartCool比價未得可信歷史時間點，飛比6000為旋轉拍賣個人賣家且無台灣SKU，不採。官網劃線11100不當已成交史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-10-23",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"0001209111\" 枕頭",
        "queryUrl": "https://www.bing.com/search?q=site%3Aptt.cc%20%220001209111%22%20%E6%9E%95%E9%A0%AD"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"0001209111\" 枕頭",
        "queryUrl": "https://www.bing.com/search?q=site%3Amobile01.com%20%220001209111%22%20%E6%9E%95%E9%A0%AD"
      }
    ]
  },
  "voltage": "不需供電。",
  "warranty": "TEMPUR 台灣官方商品頁明示3年保固；保留購買憑證，範圍依台灣官方產品保用條款。",
  "tags": [
    "仰睡",
    "SmartCool",
    "記憶泡棉",
    "台灣官方",
    "三年保固"
  ]
},
{
  "id": "pillow-tempur-symphony-smartcool-medium",
  "category": "pillow",
  "brand": "TEMPUR",
  "model": "0000555473",
  "name": "丹普新夢幻感溫枕 SmartCool MEDIUM 0000555473",
  "type": "memory_foam",
  "budget": "premium",
  "channel": "tw",
  "rank": 32,
  "variantFamily": "tempur-symphony-smartcool",
  "score": 87,
  "topPick": false,
  "installation": {
    "status": "not_stated",
    "note": "成人完整成品枕，無需到府安裝；拆封前確認所選SKU、枕高及寢具退換條件。"
  },
  "price": {
    "currency": "TWD",
    "amount": 11920,
    "converted": 11920,
    "basis": "retailer_current",
    "confidence": "2026-10-23 TEMPUR台灣官方原頁及產品JSON核對0000555473 MEDIUM variant=42452300136603，公開價11920且available=true；非會員券價，其他尺寸不混用。"
  },
  "image": "https://cdn.shopify.com/s/files/1/0405/4096/2971/products/TEMPUR-Symphony-Pillow-with-SmartCool-Technology.jpg?v=1655461606",
  "buyUrl": "https://shop.tw.tempur.com/products/symphony-pillow-with-smartcool-%E6%96%B0%E5%A4%A2%E5%B9%BB%E6%84%9F%E6%BA%AB%E6%9E%95?variant=42452300136603",
  "buyLabel": "TEMPUR 台灣官方商城（SmartCool MEDIUM）",
  "specs": [
    "類型：人體工學記憶泡棉完整成品枕",
    "枕型／睡姿：雙面人體工學枕，一面貼合側睡肩線、一面微拱承托仰睡頭頸",
    "表布材質：SmartCool涼感可拆洗布套；完整纖維比例未標示",
    "填充／核心材質：TEMPUR丹普感溫材質；配方未標示",
    "高度／軟硬度：MEDIUM；高度公分與量化硬度未標示",
    "尺寸：查不到",
    "重量：查不到",
    "透氣／溫控：SmartCool Technology涼感布套，實際感受依環境及枕套而異",
    "認證／產地：Oeko-Tex Standard 100布套；產地查不到",
    "清潔保養：布套拆下、翻面並拉上拉鍊後於60°C以下水洗；核心清潔依原廠保養規範"
  ],
  "description": "夏夜側睡時用貼合肩線的一面，改為仰睡時翻到微拱面。這款 63×43 公分中號雙面感溫枕高 12.5 公分，SmartCool 涼感布套可拆洗。",
  "descriptionSources": ["https://shop.tw.tempur.com/products/symphony-pillow-with-smartcool-%E6%96%B0%E5%A4%A2%E5%B9%BB%E6%84%9F%E6%BA%AB%E6%9E%95?variant=42452300136603"],
  "pros": [
    "SmartCool涼感可拆洗布套",
    "台灣官方三年保固",
    "雙面分別適合仰睡與側睡"
  ],
  "cons": [
    "雙面曲線及MEDIUM高度仍需實際試躺",
    "官方所選SKU尺寸與淨重查不到",
    "高單價且拆封退換須先確認"
  ],
  "bestFor": "已實際試躺並確認MEDIUM支撐高度，偏好仰睡／側睡及涼感布套者。",
  "recommendation": "作為同枕型舊款的SmartCool升級候選；先在門市試躺，確認頸部角度、床墊軟硬及枕高，不以價格或新字樣代替睡姿適配。",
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
    "note": "已核台灣官方MEDIUM 0000555473現價11920；完整SKU價格搜尋與FindPrice、飛比SmartCool比價未得同版本可信歷史時間點。日本代購、小號/大號與枕套頁不跨用；官網劃線14900不當已成交史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-10-23",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"0000555473\" 枕頭",
        "queryUrl": "https://www.bing.com/search?q=site%3Aptt.cc%20%220000555473%22%20%E6%9E%95%E9%A0%AD"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"0000555473\" 枕頭",
        "queryUrl": "https://www.bing.com/search?q=site%3Amobile01.com%20%220000555473%22%20%E6%9E%95%E9%A0%AD"
      }
    ]
  },
  "voltage": "不需供電。",
  "warranty": "TEMPUR 台灣官方商品頁明示3年保固；保留購買憑證，範圍依台灣官方產品保用條款。",
  "tags": [
    "仰睡",
    "側睡",
    "SmartCool",
    "記憶泡棉",
    "台灣官方",
    "三年保固"
  ]
});

  products.push({
  "id": "pillow-ikea-fjallhavre-high-30629933",
  "category": "pillow",
  "brand": "IKEA",
  "model": "306.299.33",
  "variantFamily": "ikea-fjallhavre-pillow",
  "name": "IKEA FJÄLLHAVRE 再生羽絨羽毛高枕 50x80 306.299.33",
  "type": "down",
  "budget": "premium",
  "channel": "tw",
  "rank": 33,
  "score": 81,
  "topPick": false,
  "price": {
    "currency": "TWD",
    "amount": 2999,
    "converted": 2999,
    "basis": "retailer_current",
    "confidence": "2026-10-31 IKEA台灣官方exact306.299.33原頁現價2999元，線上27件庫存；不採搜尋快取32件或海外價格。",
    "note": "2026-10-31官方台灣原頁2999元，線上27件；庫存每30分鐘更新，運費另計。"
  },
  "image": "https://www.ikea.com/us/en/images/products/fjallhavre__1469855_pe996695_s5.jpg?f=s",
  "buyUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/fjallhavre-art-30629933",
  "buyLabel": "IKEA 台灣（FJÄLLHAVRE 高枕306.299.33）",
  "installation": {
    "status": "not_stated",
    "note": "成人成品睡眠枕，不需安裝；購買前確認枕高、床墊軟硬度與寢具拆封退換條件。"
  },
  "specs": [
    "類型：再生水鳥羽絨／羽毛完整成品枕",
    "枕型／睡姿：高枕；實際仰睡或側睡支撐依肩寬、床墊及試躺確認",
    "表布材質：100%棉，無漂白、無染色；351織",
    "填充／核心材質：外層80%水鳥羽絨、20%水鳥羽毛；核心90%水鳥羽毛、10%水鳥羽絨，填充物均100%再生物料",
    "高度／軟硬度：高枕；高度公分與量化硬度未標示",
    "尺寸：長 50 x 寬 80 cm",
    "重量：1.445 kg",
    "透氣／溫控：棉質表布透氣排濕；無主動冷卻功能",
    "認證／產地：EN ISO12952-1與CAN/CGSB4.2No27.5可燃性測試；產地查不到",
    "清潔保養：最高60°C機洗，洗劑一般量1/3；不可漂白、熨燙、乾洗；正常滾筒最高80°C，洗後烘至填充完全乾燥"
  ],
  "description": "想找天然觸感的雙層高枕，這顆 50×80 公分枕頭採未漂白、未染色純棉表布。外層有八成再生水鳥羽絨，中心以九成再生水鳥羽毛承托頭部。",
  "descriptionSources": ["https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/fjallhavre-art-30629933"],
  "pros": [
    "外層80%再生水鳥羽絨",
    "無漂無染100%棉表布",
    "台灣官方現售且尺寸與整件重量明示"
  ],
  "cons": [
    "天然羽絨羽毛可能有輕微氣味",
    "高枕不一定適合趴睡或偏好低枕者",
    "洗後須徹底烘乾且單價較高"
  ],
  "bestFor": "偏好天然填充、願意管理清洗烘乾並已確認高枕支撐的成人。",
  "recommendation": "羽絨高枕候選：先試躺確認枕高；核對50x80cm枕套，不將外層80%含絨誤稱整枕80%。",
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
    "checkedAt": "2026-10-31",
    "note": "已查台灣官方306.299.33現價與完整SKU FindPrice、飛比、歷史價格搜尋，未得同台灣SKU可回溯新品低價；港幣799.9、其他國家2990等幣價不跨用，現價不推作史低。"
  },
  "issueResearch": {
    "status": "no_common_issue",
    "checkedAt": "2026-10-31",
    "summary": "截至查核日，查無達門檻的集中負評／災情",
    "issues": [],
    "checkedSources": [
      {
        "platform": "PTT",
        "targetHost": "ptt.cc",
        "query": "site:ptt.cc \"306.299.33\" 枕頭",
        "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22306.299.33%22%20%E6%9E%95%E9%A0%AD"
      },
      {
        "platform": "Mobile01",
        "targetHost": "mobile01.com",
        "query": "site:mobile01.com \"306.299.33\" 枕頭",
        "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22306.299.33%22%20%E6%9E%95%E9%A0%AD"
      }
    ]
  },
  "voltage": "非電器，不需供電。",
  "warranty": "IKEA台灣官方客服與退換政策；本枕未明示獨立年限保固，100日人體工學枕試睡名冊不含FJÄLLHAVRE。",
  "tags": [
    "羽絨羽毛",
    "高枕",
    "仰睡／側睡候選",
    "台灣官方"
  ]
});

  // 2026-11-04 exact-SKU price and source-status updates.
  {
    const product = products.find(({ id }) => id === "pillow-tempur-millennium-small");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 6880,
        "converted": 6880,
        "basis": "retailer_current",
        "confidence": "2026-12-17 核對原商品主區公開價與供貨條件",
        "note": "丹普台灣官方商城，Small 54 × 32 公分，貨號 0001209107。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（SMALL）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-anti-005");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1599,
        "converted": 1599,
        "basis": "retailer_current",
        "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
        "note": "3M 加高支撐型 ANTI 005 商品主標及頁內貨號一致。 原頁單件 TWD 1,599，可選購。"
      },
      "buyLabel": "3M 台灣官方商城（ANTI 005）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-anti-004");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1299,
        "converted": 1299,
        "basis": "retailer_current",
        "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
        "note": "3M 加高型 ANTI 004 商品主標及頁內貨號一致。 原頁單件 TWD 1,299，可選購。"
      },
      "buyLabel": "3M 台灣官方商城（ANTI 004）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-anti-003");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1199,
        "converted": 1199,
        "basis": "retailer_current",
        "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
        "note": "3M 標準型 ANTI 003 商品主標及頁內貨號一致。 原頁單件 TWD 1,199，可選購。"
      },
      "buyLabel": "3M 台灣官方商城（ANTI 003）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-smartcool-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 11920,
        "converted": 11920,
        "basis": "retailer_current",
        "confidence": "2026-12-17 核對原商品主區公開價與供貨條件",
        "note": "丹普台灣官方商城，SmartCool Medium 63 × 43 公分，貨號 0000555473。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（SmartCool MEDIUM）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-02 原商品版本與供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-02 Emma原主商品仍為40×70cm數量2、買一送一總價5599；2799.5僅雙入平均價，不是單入可買價。保留單顆3199先前參考，單入價格／供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-hola-organic-latex-curve");
    Object.assign(product.price, {
      "currency": "TWD",
      "amount": 2580,
      "converted": 2580,
      "basis": "retailer_current",
      "confidence": "2026-11-04 Chrome人工核對同SKU完整尺寸／顏色版本公開主價與購買CTA。",
      "note": "2026-11-04 Chrome核商品014416047曲線型H12／14cm，主價2580元，加入購物車與立即購買可用；不扣新會員200券。"
    });
    product.buyLabel = "HOLA 官方（曲線12／14cm）";
  }

  {
    const product = products.find(({ id }) => id === "pillow-hola-malaysia-latex-side");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1608,
        "converted": 1608,
        "basis": "retailer_current",
        "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
        "retained": true,
        "note": "2026-12-15 HOLA 同規格乳膠枕補貨中，無法下單，未採用 1,608 元出清標價。 保留先前參考價 TWD 1,608，購前請先確認供貨與實際金額。"
      },
      "buyLabel": "HOLA（補貨中）"
    });
  }


  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-03 原商品版本與供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-03 Emma原主商品仍為40×70cm數量2、買一送一總價5599；2799.5僅雙入平均價，不是單入可買價。保留單顆3199先前參考，單入價格／供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-04 同版本供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-04 原主商品仍為40×70cm數量2、雙入總價5599；2799.5只是雙入平均，非單入可買價。保留單顆3199先前參考價，單入價格與供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-mz600");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2690,
        "converted": 2690,
        "basis": "retailer_current",
        "confidence": "2026-12-04 核對原商品主區公開價與供貨條件",
        "note": "2026-12-04 Yahoo購物中心同MZ600公開價NT$2,690，未另扣個人券、點數與信用卡回饋。"
      },
      "buyLabel": "Yahoo購物中心"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8880,
        "converted": 8880,
        "basis": "retailer_current",
        "confidence": "2026-12-05 核對原商品主區公開價與供貨條件",
        "note": "2026-12-05 丹普原Medium長63寬43高12.5cm、variant34660708909211／TPILSYMM主價8880與立即購買，同源當日JSON同SKU888000分available=true，不移轉Large。 未扣個人券、點數或信用卡回饋。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（MEDIUM）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-05 同版本供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-05 原主商品仍為40×70cm數量2、雙入總價5599；2799.5只是雙入平均，非單入可買價。保留單顆3199先前參考價，單入價格與供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8880,
        "converted": 8880,
        "basis": "retailer_current",
        "confidence": "2026-12-06 核對原商品主區公開價與供貨條件",
        "note": "2026-12-06 丹普原Medium長63寬43高12.5cm、variant34660708909211／TPILSYMM主價8880與立即購買，同源當日JSON同SKU888000分available=true，不移轉Large。 未扣個人券、點數或信用卡回饋。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（MEDIUM）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-06 同版本供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-06 原主商品仍為40×70cm數量2、雙入總價5599；2799.5只是雙入平均，非單入可買價。保留單顆3199先前參考價，單入價格與供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8880,
        "converted": 8880,
        "basis": "retailer_current",
        "confidence": "2026-12-07 核對原商品主區公開價與供貨條件",
        "note": "2026-12-07 丹普原Medium長63寬43高12.5cm、variant34660708909211／TPILSYMM主價8880與立即購買，同源當日JSON同SKU888000分available=true，不移轉Large。 未扣個人券、點數或信用卡回饋。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（MEDIUM）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-07 同版本供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-07 原主商品仍為40×70cm數量2、雙入總價5599；2799.5只是雙入平均，非單入可買價。保留單顆3199先前參考價，單入價格與供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-mz600");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2690,
        "converted": 2690,
        "basis": "retailer_current",
        "confidence": "2026-12-07 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-07 公開優惠的期限與單件適用條件無法完整互證。 本卡TWD 2690保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "Yahoo購物中心（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8880,
        "converted": 8880,
        "basis": "retailer_current",
        "confidence": "2026-12-08 核對原商品主區公開價與供貨條件",
        "note": "2026-12-08 丹普原Medium長63寬43高12.5cm、variant34660708909211／TPILSYMM主價8880與立即購買，同源當日JSON同SKU888000分available=true，不移轉Large。 未扣個人券、點數或信用卡回饋。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（MEDIUM）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-mz600");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2690,
        "converted": 2690,
        "basis": "retailer_current",
        "confidence": "2026-12-08 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-08 公開優惠的期限與單件適用條件無法完整互證。 本卡TWD 2690保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "Yahoo購物中心（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-08 同版本供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-08 原主商品仍為40×70cm數量2、雙入總價5599；2799.5只是雙入平均，非單入可買價。保留單顆3199先前參考價，單入價格與供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8880,
        "converted": 8880,
        "basis": "retailer_current",
        "confidence": "2026-12-09 核對原商品主區公開價與供貨條件",
        "note": "2026-12-09 丹普原Medium長63寬43高12.5cm、variant34660708909211／TPILSYMM主價8880與立即購買，同源當日JSON同SKU888000分available=true，不移轉Large。 未扣個人券、點數或信用卡回饋。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（MEDIUM）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-mz600");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2690,
        "converted": 2690,
        "basis": "retailer_current",
        "confidence": "2026-12-09 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-09 公開優惠的期限與單件適用條件無法完整互證。 本卡TWD 2690保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "Yahoo購物中心（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-09 同版本供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-09 原主商品仍為40×70cm數量2、雙入總價5599；2799.5只是雙入平均，非單入可買價。保留單顆3199先前參考價，單入價格與供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8880,
        "converted": 8880,
        "basis": "retailer_current",
        "confidence": "2026-12-09 核對原商品主區公開價與供貨條件",
        "note": "2026-12-09 下午重新核對原購買頁同TEMPUR TPILSYMM／既有規格版本，主區公開TWD 8,880與主要購買入口可用。未扣個人券、點數、信用卡回饋或套組折算。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（MEDIUM）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-09 同版本供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-09 下午重新覆核：原主商品仍為40×70cm數量2、雙入總價5599；2799.5只是雙入平均，非單入可買價。保留單顆3199先前參考價，單入價格與供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8880,
        "converted": 8880,
        "basis": "retailer_current",
        "confidence": "2026-12-10 核對原商品主區公開價與供貨條件",
        "note": "2026-12-10 重新核對原購買頁同TEMPUR TPILSYMM／既有規格版本，主區公開TWD 8,880與主要購買入口可用。未扣個人券、點數、信用卡回饋或套組折算。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（MEDIUM）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-mz600");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2690,
        "converted": 2690,
        "basis": "retailer_current",
        "confidence": "2026-12-10 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-10 公開優惠的期限與單件適用條件無法完整互證。 本卡TWD 2690保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "Yahoo購物中心（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-09 同版本供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-10 重新覆核：原主商品仍為40×70cm數量2、雙入總價5599；2799.5只是雙入平均，非單入可買價。保留單顆3199先前參考價，單入價格與供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8880,
        "converted": 8880,
        "basis": "retailer_current",
        "confidence": "2026-12-11 核對原商品主區公開價與供貨條件",
        "note": "2026-12-11 重新核對原購買頁同TEMPUR TPILSYMM／既有規格版本，主區公開TWD 8,880與主要購買入口可用。未扣個人券、點數、信用卡回饋或套組折算。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（MEDIUM）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-mz600");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2690,
        "converted": 2690,
        "basis": "retailer_current",
        "confidence": "2026-12-11 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "2026-12-11 公開優惠的期限與單件適用條件無法完整互證。 本卡TWD 2690保留為先前參考價，實際金額、選定版本與交期請向原通路確認。"
      },
      "buyLabel": "Yahoo購物中心（當日價格／供貨待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-09 同版本供貨條件已核對，金額保留先前參考價",
        "note": "2026-12-11 重新覆核：原主商品仍為40×70cm數量2、雙入總價5599；2799.5只是雙入平均，非單入可買價。保留單顆3199先前參考價，單入價格與供貨待確認。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8880,
        "converted": 8880,
        "basis": "retailer_current",
        "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
        "note": "2026-12-13 TEMPUR TPILSYMM 同規格原購買頁公開價 TWD 8,880，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（MEDIUM）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-mz600");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2990,
        "converted": 2990,
        "basis": "retailer_current",
        "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
        "note": "2026-12-25 Yahoo購物中心同MZ600公開價NT$2,990，未另扣個人券、點數與信用卡回饋。"
      },
      "buyLabel": "Yahoo購物中心"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-emma-black-diamond");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 3199,
        "converted": 3199,
        "basis": "retailer_current",
        "confidence": "2026-12-15 同版本購買條件待確認，保留先前參考價",
        "retained": true,
        "note": "2026-12-15 原頁兩顆合售 5,599 元，每顆均價不能用作單顆售價。 保留先前參考價 TWD 3,199，購前請先確認供貨與實際金額。"
      },
      "buyLabel": "Emma 台灣官方（原頁雙入，單入價待確認）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-nitori-n-hotel3-std");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 549,
        "converted": 549,
        "basis": "retailer_current",
        "confidence": "2026-12-30 核對主商品版本、單件售價與供貨條件",
        "note": "宜得利 N HOTEL3 STD 米白色 7550721，單顆 NT$549。未折抵會員點數。"
      },
      "buyLabel": "NITORI 宜得利台灣（7550721）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-ikea-hirsstarr");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2299,
        "converted": 2299,
        "basis": "retailer_current",
        "confidence": "2026-12-17 核對原商品主區公開價與供貨條件",
        "note": "IKEA 台灣商品編號 403.347.99，線上有庫存。採一般售價 NT$2,299，未扣卡友折扣或個人優惠。"
      },
      "buyLabel": "IKEA 台灣（403.347.99）",
      "image": "https://www.ikea.com/us/en/images/products/hirsstarr__0469919_pe612455_s5.jpg?f=s"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-ikea-rosenskarm");
    Object.assign(product, {
      "recommendation": "側睡和仰睡可分別試兩側高度。枕面 33 × 50 公分，翻身幅度大的人宜先確認空間和試用條款。",
      "pros": [
        "雙密度記憶泡棉",
        "兩側分別高 11 和 9 公分，可調換方向試躺"
      ],
      "price": {
        "currency": "TWD",
        "amount": 499,
        "converted": 499,
        "basis": "retailer_current",
        "confidence": "2026-12-17 核對原刊登供貨條件，金額保留為先前參考價",
        "retained": true,
        "note": "IKEA 台灣貨號 704.443.67 線上缺貨，保留先前參考價。實體分店的存貨及價格請另確認。"
      },
      "buyLabel": "IKEA 台灣（704.443.67）（線上缺貨）",
      "image": "https://www.ikea.com/us/en/images/products/rosenskarm__0722542_pe733642_s5.jpg?f=s"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-ikea-kvarnven-stomach");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 1799,
        "converted": 1799,
        "basis": "retailer_current",
        "confidence": "2026-12-17 核對原商品主區公開價與供貨條件",
        "note": "IKEA 台灣商品編號 805.132.18，線上有庫存。採一般售價 NT$1,799，未扣卡友折扣或個人優惠。"
      },
      "buyLabel": "IKEA 台灣（趴睡 805.132.18）",
      "image": "https://www.ikea.com/us/en/images/products/kvarnven__1024077_pe833412_s5.jpg?f=s"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 8880,
        "converted": 8880,
        "basis": "retailer_current",
        "confidence": "2026-12-13 核對原商品主區公開價與供貨條件",
        "note": "2026-12-13 TEMPUR TPILSYMM 同規格原購買頁公開價 TWD 8,880，主商品可下單。未扣個人券、點數、刷卡回饋或贈品折價。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（MEDIUM）",
      "specs": [
        "類型：記憶泡棉完整成品枕",
        "枕型／睡姿：雙面枕型，官方說明一面貼合側睡肩線、另一面微拱支援仰睡",
        "表布材質：低敏可拆洗布套；官方標示 Oeko-Tex Standard 100",
        "填充／核心材質：TEMPUR 感溫材質",
        "高度／軟硬度：Medium，高 12.5 cm，適中支撐",
        "尺寸：長 63 x 寬 43 x 高 12.5 cm",
        "重量：查不到",
        "透氣／溫控：感溫貼合；非主動冷卻",
        "認證／產地：CE 第一類醫療設備標誌、Oeko-Tex Standard 100；產地查不到",
        "清潔保養：布套拆下、翻面並拉上拉鍊，以 60°C 以下水洗；核心不可依布套方式機洗"
      ],
      "cons": [
        "價格高",
        "台灣官網未列單枕淨重",
        "感溫泡棉對怕熱者仍需試睡"
      ]
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-original-smartcool-queen-s");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 11120,
        "converted": 11120,
        "basis": "retailer_current",
        "confidence": "2026-09-01 Chrome 已查核 0000559654 確切新品頁與所選版本，頁面現價為 NT$11,120；不把其他尺寸、包數或贈品價套用。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（QUEEN S）",
      "specs": [
        "類型：SmartCool 記憶泡棉完整成品枕",
        "枕型／睡姿：波浪頸枕，側睡／仰睡",
        "表布材質：SmartCool 涼感可拆洗布套、Oeko-Tex Standard 100",
        "填充／核心材質：TEMPUR 感溫材質",
        "高度／軟硬度：Queen S，高 8/5 cm，穩固支撐",
        "尺寸：長 61 x 寬 31 x 高 8/5 cm",
        "重量：查不到",
        "透氣／溫控：SmartCool 專利涼感布套",
        "認證／產地：CE 第一類醫療設備標誌、Oeko-Tex Standard 100；產地查不到",
        "清潔保養：布套拆下翻面拉鍊後以 60°C 以下水洗；核心勿機洗"
      ],
      "cons": [
        "單枕售價逾萬元",
        "台灣官網未列單枕淨重",
        "高低選錯會影響頸椎角度"
      ]
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-millennium-small");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 6880,
        "converted": 6880,
        "basis": "retailer_current",
        "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
        "note": "丹普台灣官方商城，Small 54 × 32 公分，貨號 0001209107。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（SMALL）",
      "specs": [
        "類型：人體工學記憶泡棉完整成品枕",
        "枕型／睡姿：前傾側翼頸枕，官方定位仰睡",
        "表布材質：低敏可拆洗布套、Oeko-Tex Standard 100",
        "填充／核心材質：TEMPUR 感溫材質",
        "高度／軟硬度：Small，高 9.5/5 cm，穩固頸部支撐",
        "尺寸：長 54 x 寬 32 x 高 9.5/5 cm",
        "重量：查不到",
        "透氣／溫控：感溫貼合；無 SmartCool 布套",
        "認證／產地：CE 第一類醫療設備標誌、Oeko-Tex Standard 100；產地查不到",
        "清潔保養：布套拆下翻面拉鍊後以 60°C 以下水洗；核心勿機洗"
      ],
      "cons": [
        "側睡適配有限",
        "台灣官網未列單枕淨重",
        "價格高"
      ]
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-original-xs");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 6240,
        "converted": 6240,
        "basis": "retailer_current",
        "confidence": "2026-09-01 丹普台灣商城上次核對的同款參考價",
        "retained": true,
        "note": "丹普台灣商城的原創感溫枕 Extra Small（0000348682）本次查詢受限。保留 2026-09-01 的 NT$6,240 參考價，售價、庫存及交期待確認。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（EXTRA SMALL）",
      "specs": [
        "類型：波浪頸型記憶泡棉完整成品枕",
        "枕型／睡姿：波浪頸型，側睡／仰睡；EXTRA SMALL 為較低版本",
        "表布材質：低敏可拆洗布套、Oeko-Tex Standard 100",
        "填充／核心材質：TEMPUR 感溫材質",
        "高度／軟硬度：Extra S，高 7/4 cm，較低穩固支撐",
        "尺寸：長 50 x 寬 31 x 高 7/4 cm",
        "重量：查不到",
        "透氣／溫控：感溫貼合；無主動涼感",
        "認證／產地：CE 第一類醫療設備標誌、Oeko-Tex Standard 100；產地查不到",
        "清潔保養：布套拆下翻面拉鍊後以 60°C 以下水洗；核心勿機洗"
      ],
      "cons": [
        "可能過低",
        "台灣官網未列單枕淨重",
        "價格高"
      ]
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-tempur-symphony-smartcool-medium");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 11920,
        "converted": 11920,
        "basis": "retailer_current",
        "confidence": "2026-12-27 核對原商品主區公開價與供貨條件",
        "note": "丹普台灣官方商城，SmartCool Medium 63 × 43 公分，貨號 0000555473。"
      },
      "buyLabel": "TEMPUR 台灣官方商城（SmartCool MEDIUM）",
      "specs": [
        "類型：人體工學記憶泡棉完整成品枕",
        "枕型／睡姿：雙面人體工學枕，一面貼合側睡肩線、一面微拱承托仰睡頭頸",
        "表布材質：SmartCool涼感可拆洗布套；完整纖維比例未標示",
        "填充／核心材質：TEMPUR丹普感溫材質；配方未標示",
        "高度／軟硬度：Medium，高 12.5 cm，量化硬度未標示",
        "尺寸：長 63 x 寬 43 x 高 12.5 cm",
        "重量：查不到",
        "透氣／溫控：SmartCool Technology涼感布套，實際感受依環境及枕套而異",
        "認證／產地：Oeko-Tex Standard 100布套；產地查不到",
        "清潔保養：布套拆下、翻面並拉上拉鍊後於60°C以下水洗；核心清潔依原廠保養規範"
      ],
      "cons": [
        "雙面曲線及MEDIUM高度仍需實際試躺",
        "台灣官網未列單枕淨重",
        "高單價且拆封退換須先確認"
      ]
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-ikea-bruksvara-high");
    Object.assign(product, {
      "historicalLow": {
        "status": "found",
        "amount": 399,
        "currency": "TWD",
        "converted": 399,
        "sourceUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/bruksvara-art-20560364",
        "sourceTitle": "IKEA 台灣｜BRUKSVARA - 枕頭/高枕, 50x80 公分（205.603.64）",
        "evidenceSnippet": "IKEA 台灣 205.603.64 於 2026-10-31 至 11-04 連續五天的線上單價為 NT$399，11-03 網路庫存 314 件。11-05 同貨號調至 NT$499。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-30",
        "note": "限 50 × 80 公分高枕，未合併其他高度。採台灣官網單件標價，未計運費、會員券或點數。"
      },
      "price": {
        "currency": "TWD",
        "amount": 499,
        "converted": 499,
        "basis": "retailer_current",
        "confidence": "2026-11-05 人工核對同型號原SKU公開報價；供貨與優惠條件見註記。",
        "note": "2026-11-05 人工覆核：IKEA台灣原exact-SKU與尺寸主商品現價499元，線上購物明示有庫存；昨日折價未再現，不採選單其他尺寸加減價。運費依原頁另計。 不扣個人化折價券、點數、信用卡回饋或贈品價值。"
      },
      "buyLabel": "IKEA 台灣（205.603.64）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-3m-mz600");
    Object.assign(product, {
      "price": {
        "currency": "TWD",
        "amount": 2990,
        "converted": 2990,
        "basis": "retailer_current",
        "confidence": "2026-12-25 核對原商品主區公開價與供貨條件",
        "note": "2026-12-25 Yahoo購物中心同MZ600公開價NT$2,990，未另扣個人券、點數與信用卡回饋。"
      },
      "buyLabel": "Yahoo購物中心",
      "historicalLow": {
        "status": "found",
        "amount": 2578,
        "currency": "TWD",
        "converted": 2578,
        "sourceUrl": "https://tw.buy.yahoo.com/gdsale/3M-%E9%98%B2%E8%B9%A3%E5%8F%AF%E8%AA%BF%E5%BC%8F%E8%A8%98%E6%86%B6%E6%9E%95-%E5%81%B4%E4%BB%B0%E8%88%92%E7%9C%A0%E5%9E%8B-%E5%85%A7%E9%99%84%E9%98%B2%E8%B9%A3%E6%9E%95%E5%A5%97-8892209.html",
        "sourceTitle": "Yahoo 購物中心｜3M MZ600",
        "evidenceSnippet": "2026-12-14 查核 Yahoo 購物中心 商品 8892209（3M MZ600），當時可下單，公開單件價 NT$2,578。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-27",
        "note": "限側仰舒眠型含枕套，當日單件 2,690 元符合滿 1,212 元折 112 元活動。採本站歷次查核中可驗證的同款新品低點，未另扣個人券、點數或信用卡回饋。原頁售價會隨活動變動。"
      },
      "retailerRating": {
        "sourceUrl": "https://tw.buy.yahoo.com/gdsale/3M-%E9%98%B2%E8%B9%A3%E5%8F%AF%E8%AA%BF%E5%BC%8F%E8%A8%98%E6%86%B6%E6%9E%95-%E5%81%B4%E4%BB%B0%E8%88%92%E7%9C%A0%E5%9E%8B-%E5%85%A7%E9%99%84%E9%98%B2%E8%B9%A3%E6%9E%95%E5%A5%97-8892209.html",
        "value": 5,
        "count": 2,
        "checkedAt": "2026-12-27"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-ikea-kvarnven-side-back");
    Object.assign(product, {
      "historicalLow": {
        "status": "found",
        "amount": 1899,
        "currency": "TWD",
        "converted": 1899,
        "sourceUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/kvarnven-art-10507348",
        "sourceTitle": "IKEA 台灣｜KVARNVEN - 人體工學枕 側睡/仰睡, 39x69 公分（105.073.48）",
        "evidenceSnippet": "IKEA 台灣 105.073.48 於 2026-10-31 至 11-04 連續五天的線上單價為 NT$1,899，11-03 網路庫存 6 件。11-05 同貨號調至 NT$1,999。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-30",
        "note": "限 39 × 69 公分側睡／仰睡版，趴睡版為其他貨號。採台灣官網單件標價，未計運費、會員券或點數。"
      },
      "price": {
        "currency": "TWD",
        "amount": 1999,
        "converted": 1999,
        "basis": "retailer_current",
        "confidence": "2026-12-28 核對原刊登供貨條件，金額保留為先前參考價",
        "note": "IKEA 台灣貨號 105.073.48 線上缺貨，保留先前參考價。",
        "retained": true
      },
      "buyLabel": "IKEA 台灣（側仰睡 105.073.48）"
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-ikea-klubbsporre");
    Object.assign(product, {
      "historicalLow": {
        "status": "found",
        "amount": 1499,
        "currency": "TWD",
        "converted": 1499,
        "sourceUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/klubbsporre-art-80446097",
        "sourceTitle": "IKEA 台灣｜KLUBBSPORRE - 人體工學枕 側睡/仰睡, 41x70 公分（804.460.97）",
        "evidenceSnippet": "IKEA 台灣 804.460.97 於 2026-10-31 至 11-04 連續五天的線上單價為 NT$1,499，11-03 網路庫存 370 件。11-05 同貨號調至 NT$1,799。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-30",
        "note": "限 41 × 70 公分側睡／仰睡用記憶枕。採台灣官網單件標價，未計運費、會員券或點數。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-ikea-senapsmott-high");
    Object.assign(product, {
      "historicalLow": {
        "status": "found",
        "amount": 799,
        "currency": "TWD",
        "converted": 799,
        "sourceUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/senapsmott-art-70580326",
        "sourceTitle": "IKEA 台灣｜SENAPSMOTT - 枕頭/高枕, 使用散熱布料, 50x80 公分（705.803.26）",
        "evidenceSnippet": "IKEA 台灣 705.803.26 於 2026-10-31 至 11-04 連續五天的線上單價為 NT$799，11-03 網路庫存 28 件。11-05 同貨號調至 NT$899。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-30",
        "note": "限 50 × 80 公分散熱布料高枕。採台灣官網單件標價，未計運費、會員券或點數。"
      }
    });
  }

  {
    const product = products.find(({ id }) => id === "pillow-ikea-gaffelklocka");
    Object.assign(product, {
      "historicalLow": {
        "status": "found",
        "amount": 899,
        "currency": "TWD",
        "converted": 899,
        "sourceUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/gaffelklocka-art-40628626",
        "sourceTitle": "IKEA 台灣｜GAFFELKLOCKA - 枕頭/高枕，50x80 公分（406.286.26）",
        "evidenceSnippet": "IKEA 台灣 406.286.26 於 2026-10-31 至 11-04 連續五天的線上單價為 NT$899，11-03 網路庫存 22 件。11-05 同貨號調至 NT$999。",
        "sourceKind": "retailer_page",
        "confidence": "medium",
        "checkedAt": "2026-12-30",
        "note": "限 50 × 80 公分高枕，未合併其他高度。採台灣官網單件標價，未計運費、會員券或點數。"
      }
    });
  }

  products.push({
    "id": "pillow-ikea-storspirea-80639717",
    "category": "pillow",
    "brand": "IKEA",
    "model": "806.397.17",
    "name": "IKEA STORSPIREA 側睡仰睡涼感乳膠枕 40×60 cm 806.397.17",
    "variantFamily": "ikea-storspirea",
    "type": "latex",
    "rank": 34,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 1899,
      "converted": 1899,
      "basis": "retailer_current",
      "confidence": "2027-01-02 IKEA 台灣 806.397.17 商品頁標示現價 1,899 元，線上有庫存。",
      "note": "單顆含可拆洗布套。下單時請另確認配送費與到貨日。"
    },
    "image": "https://www.ikea.com/us/en/images/products/storspirea__1536910_pe1017025_s5.jpg?f=s",
    "buyUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/storspirea-art-80639717",
    "buyLabel": "IKEA 台灣（STORSPIREA 806.397.17）",
    "installation": {
      "status": "not_stated",
      "note": "成品枕無需安裝。選購前先試躺，並核對家中枕套尺寸。"
    },
    "specs": [
      "類型：成人乳膠人體工學枕",
      "枕型／睡姿：側睡、仰睡用，附可拆式布套",
      "表布材質：頂層為 55% 聚酯纖維、45% 聚乙烯纖維，背面與滾邊為 100% 聚酯纖維",
      "填充／核心材質：乳膠，單面附涼感凝膠層",
      "高度／軟硬度：高 13 cm，軟硬度未標示",
      "尺寸：長 40 x 寬 60 x 高 13 cm",
      "重量：查不到",
      "透氣／溫控：枕芯有透氣孔，涼感凝膠位於單面",
      "認證／產地：商品頁未標示認證與製造地",
      "清潔保養：枕芯不可水洗、烘乾或乾洗。拆下布套可用最高 60°C 水溫機洗，烘乾溫度不得超過 60°C。"
    ],
    "description": "側睡和仰睡交替時，13 公分高的乳膠枕有透氣孔，怕熱可睡涼感凝膠面。布套可拆下機洗，枕芯不能水洗。",
    "descriptionSources": [
      "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/storspirea-art-80639717"
    ],
    "pros": [
      "乳膠枕芯有透氣孔，單面設有涼感凝膠。",
      "可拆布套能以最高 60°C 水溫機洗。"
    ],
    "cons": [
      "枕高 13 公分，習慣低枕的人宜先試躺。",
      "乳膠枕芯不能水洗，清潔時得先拆下布套。",
      "台灣官網的 100 天試睡適用名單尚未列入 STORSPIREA。"
    ],
    "bestFor": "側睡或仰睡時容易覺得後腦悶熱，偏好乳膠彈性並能接受 13 公分枕高的成人。",
    "recommendation": "先在軟硬度接近家中床墊的床上試躺，側睡時確認肩膀與枕頭的高度是否合適，翻成仰睡時再確認下巴不會被推向胸口。常洗寢具的家庭可單獨洗布套。",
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
      "checkedAt": "2027-01-02",
      "note": "查閱 IKEA 台灣 806.397.17 商品頁及飛比、FindPrice、BigGo 等完整貨號查詢，未取得同款在台新品可追溯的歷史報價。當日官網價格只作現價。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2027-01-02",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"806.397.17\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22806.397.17%22"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"806.397.17\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22806.397.17%22"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"806.397.17\" STORSPIREA pillow review",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22806.397.17%22%20STORSPIREA%20pillow%20review"
        }
      ]
    },
    "score": 82,
    "voltage": "非電器，無須供電。",
    "warranty": "IKEA 台灣提供退換貨服務，商品頁未列獨立保固年限。拆封前請向門市確認這款是否適用 100 天試睡。",
    "tags": [
      "乳膠枕",
      "側睡",
      "仰睡",
      "涼感凝膠",
      "13 公分",
      "可拆洗布套",
      "台灣官方"
    ]
  });

  products.push({
    "id": "pillow-ikea-dvarglonn-10643567",
    "category": "pillow",
    "brand": "IKEA",
    "model": "106.435.67",
    "name": "IKEA DVÄRGLÖNN 側睡仰睡記憶泡棉枕 39×69 cm 106.435.67",
    "variantFamily": "ikea-dvarglonn",
    "type": "memory_foam",
    "rank": 35,
    "topPick": false,
    "budget": "mid",
    "channel": "tw",
    "price": {
      "currency": "TWD",
      "amount": 999,
      "converted": 999,
      "basis": "retailer_current",
      "confidence": "2027-01-02 IKEA 台灣貨號 106.435.67 公開售價 999 元，線上可購。",
      "note": "單顆附針織布套，運費和交期依配送地址確認。"
    },
    "image": "https://www.ikea.com/us/en/images/products/dvaergloenn__1545558_pe1019783_s5.jpg?f=s",
    "buyUrl": "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/dvarglonn-art-10643567",
    "buyLabel": "IKEA 台灣（DVÄRGLÖNN 106.435.67）",
    "installation": {
      "status": "not_stated",
      "note": "完整睡枕不需安裝。先試躺確認枕高，拆封前查詢退換貨條件。"
    },
    "specs": [
      "類型：成人記憶泡棉人體工學枕",
      "枕型／睡姿：仰睡或側睡，附針織布套",
      "表布材質：表布、裡布和滾邊均為 100% 再生聚酯纖維",
      "填充／核心材質：PU 記憶泡棉，密度 35 公斤／立方公尺",
      "高度／軟硬度：高 13 cm，原廠形容泡棉柔軟，未標示硬度數值",
      "尺寸：長 39 x 寬 69 x 高 13 cm",
      "重量：查不到",
      "透氣／溫控：泡棉內有小孔，幫助空氣流通及排濕",
      "認證／產地：原廠列出 EN ISO 12952-1 與 CAN/CGSB 4.2 No27.5 燃燒測試，產地未標示",
      "清潔保養：布套可用最高 60°C 水溫機洗與最高 60°C 烘乾。枕芯不可水洗、烘乾或乾洗。"
    ],
    "description": "偏好柔軟包覆感的仰睡或側睡者，可試躺這款 13 公分高的記憶泡棉枕。枕芯有透氣孔，只有針織布套能水洗。",
    "descriptionSources": [
      "https://www.ikea.com.tw/zh/products/duvets-pillows-and-protectors/pillows/dvarglonn-art-10643567"
    ],
    "pros": [
      "記憶泡棉有透氣孔，側睡和仰睡都可試躺。",
      "針織布套可單獨機洗、低溫烘乾。"
    ],
    "cons": [
      "習慣低枕的人需先確認 13 公分枕高是否合適。",
      "泡棉長期接觸空氣會逐漸變黃，枕芯不能水洗。"
    ],
    "bestFor": "希望千元內選到一款包覆感柔軟、布套可拆洗的記憶枕，且主要仰睡或側睡的人。",
    "recommendation": "這顆枕頭寬 69 公分，夜間常翻身的人可先確認床上還有足夠空間。試躺時等頭部稍微下沉，再判斷枕高合不合適。若需要整顆機洗，可優先比較纖維枕。",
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
      "checkedAt": "2027-01-02",
      "note": "以 106.435.67 查詢飛比、FindPrice、BigGo 及歷史價，僅查到台灣與其他市場商品原頁。未核實可追溯的同款台灣售價紀錄。"
    },
    "issueResearch": {
      "status": "no_common_issue",
      "checkedAt": "2027-01-02",
      "summary": "截至查核日，查無達門檻的集中負評／災情",
      "issues": [],
      "checkedSources": [
        {
          "platform": "PTT",
          "targetHost": "ptt.cc",
          "query": "site:ptt.cc \"106.435.67\"",
          "queryUrl": "https://www.google.com/search?q=site%3Aptt.cc%20%22106.435.67%22"
        },
        {
          "platform": "Mobile01",
          "targetHost": "mobile01.com",
          "query": "site:mobile01.com \"106.435.67\"",
          "queryUrl": "https://www.google.com/search?q=site%3Amobile01.com%20%22106.435.67%22"
        },
        {
          "platform": "Reddit",
          "targetHost": "reddit.com",
          "query": "site:reddit.com \"106.435.67\" DVÄRGLÖNN pillow",
          "queryUrl": "https://www.google.com/search?q=site%3Areddit.com%20%22106.435.67%22%20DV%C3%84RGL%C3%96NN%20pillow"
        }
      ]
    },
    "score": 81,
    "voltage": "非電器，無須供電。",
    "warranty": "IKEA 台灣提供退換貨服務，商品頁未列保固年限。官網 100 天試睡名單尚未列入 DVÄRGLÖNN，請先向門市確認。",
    "tags": [
      "記憶泡棉",
      "側睡",
      "仰睡",
      "13 公分",
      "千元內",
      "針織布套",
      "台灣官方"
    ]
  });

  dashboard.registerProducts("pillow", products);
})();
