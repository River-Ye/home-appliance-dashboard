# 家電推薦比較工作台

純前端靜態頁面，整理 2027-01-02 查核的家電推薦清單，並保留好市多可購買候選，涵蓋價格、歷史最低價、負評／災情、入手時機、規格、優缺點、通路連結與海外價格 TWD 換算。

> 本專案由 AI 協助研究、整理資料並製作網頁；內容僅供採購比較參考，購買前請再以通路與品牌官方資訊為準。

## 線上瀏覽

不熟悉 GitHub 的人可以直接點這個公開網頁：

[家電推薦比較工作台](https://appliance.riverye.com/)

## 家電選購顧問

在首頁輸入「洗脫烘兩萬元內，洗 12 公斤、烘 8 公斤，機身深度不超過 62 公分」，可以追加「不要小米」或「預算改成三萬」。逐一移除條件、回到上一步或重新選購，都會保留原工作台的比較清單。顧問獨立查詢完整目錄，工作台的搜尋與網址篩選不會自動套用。

- 一般模式在瀏覽器內解析繁中條件。價格、品牌、通路及有明確資料的規格決定候選範圍。偏好、坪數和目錄評分用於排序，實際生效的條件顯示在結果上方。超出支援範圍的自由描述請改選分類或拆成條件。機身尺寸不等於安裝空間。
- 顧問只使用維護報告已核對供貨、標明通路價且非保留或預購的項目。原商品列表仍提供全部研究紀錄。報價為查核時的參考資料，海外價格須另核算稅運。比較與價差均由程式計算。
- 按「AI 語意搜尋」才會從本站載入 BGE 中文模型、單執行緒 WASM 引擎和向量索引，首次合計約 41 MB。依查詢與商品的語意相似度輔助排序或提示分類。顧問不使用付費 API，也無需帳號。需求文字僅暫存於本頁記憶體，最多可回到前 12 次操作。「重新選購」會清除這些內容。通路商品圖及外部連結仍會連至第三方。
- 用 HTTP(S) 開啟完整功能。只在本機預覽可於專案根目錄執行 `python3 -m http.server 8080 --bind 127.0.0.1`。直接開啟 index.html 或裝置不支援模型時，仍可用一般模式。參閱[模型來源、授權及相容性](assets/advisor-model/SOURCES.md)。

### 更新與測試

- 每日商品維護定稿後依[家電語意索引維護技能](.agents/skills/appliance-semantic-index/SKILL.md)，執行 `npm run sync:maintenance-metadata`、`npm run generate:categories`。後者自動執行 `npm run generate:advisor`，更新供貨、同組價格排名、語意摘要及向量。保留前版索引，當編碼器相同時只對未命中舊索引的輸入重新推論。首輪輸出列出總數、沿用、編碼及移除筆數。需推論時使用專案既有 Playwright Chromium，不需模型 API。
- 每日維護由排程代理逐款開啟新增與替換機型的原廠或可信通路頁，撰寫繁中 `description`，引用 `descriptionSources` 並保留當日同款查核紀錄。查無可信來源時保留待查。定稿及產生顧問資料時會檢查介紹、引用與查核紀錄。`npm run check:data` 再比對 Git 基準，檢查新增 ID 有無遺漏。
- `npm run check:advisor:incremental` 在獨立目錄驗證送進本機 BGE 的文字。新增或改寫介紹只編碼未命中的輸入，單改來源網址、調價及換序沿用向量。缺少介紹或來源等錯誤會在更新顧問檔案前停止。PR、每日維護和 Pages 的 `check:logic` 都會執行此測試。CI 只驗證資料與流程，實際查閱原頁由排程代理負責。
- `npm run check:advisor` 檢查目錄與索引版本、依賴檔案雜湊、繁中條件、推薦、裝置端模型及失效處理。已納入 `npm run check:logic`。執行 `npm run check:ui` 可一併檢查一般模式和模型模式的實際操作。

## 內容

- 本批補入 TV-65Z95BGT、HIT-FP30-T、806.397.17、106.435.67、WF70、RD280UG、H-SR-SE Orange、F-YV24QNH、HRBN5366DFL1、T27 NEO、T27S NEO。[Wooting 80HE](https://wooting.io/wooting-80he) 黑色 ANSI 預裝版 WK5-US2-L60-BK1 已結束生產，保留後繼 80HE+。
- 共 37 類商品，每種商品至少 20 個，共 1398 筆。
- 另由現有分類與商品資料產生 37 個可獨立索引的 `/categories/<id>/` 選購指南頁；每頁的初始 HTML 均含前 5 名詳細推薦與該類全部型號索引，不為 1398 筆商品建立重複、薄內容的獨立頁面。
- 床包 30 款、棉被 32 款、枕頭 35 款；CP 值／均衡／旗艦分別為床包 6／12／12、棉被6／12／14、枕頭6／14／15，位於獨立「臥室寢具」群組，各一款台灣 Top Pick。床包涵蓋單件與床包加枕套組，棉被涵蓋五種主要填充，枕頭只收成人睡眠枕；同系列最多三個官方獨立尺寸或高度／軟硬度 SKU，顏色、花色、件數與贈品不增加款數。
- 滑鼠 47 款、鍵盤 38 款、滑鼠墊 35 款。ZOWIE G-SR 4 與 G-SR III 分列，方便比較布面和滑動手感。ROG Strix Morph 96 X Wireless 分列中文雪軸與暴風軸 V2 版。另收錄台灣版 Logitech G304 X LIGHTSPEED 黑色 910-007884，與原版 G304 及 G304 X SUPERLIGHT 分列。CP 值／均衡／旗艦分別為 6／17／24、6／14／18、6／12／17，辦公與電競並重，各一款台灣 Top Pick。完整成品優先台灣可信新品通路；鍵盤不同軸體、滑鼠墊不同平面尺寸可依官方型號／SKU 分列，同款最多三版，純顏色、語言、背光或套裝不增加款數。2026-09-01 01:56 的周邊增量批次以原 943 款為固定 baseline，只新增 90 款。
- 新增 ZOWIE FK1-DW 大型低背 55g 無線滑鼠，與 ZA12-DW 高背握型分列比較；台灣官方尺寸、保固與單品促銷已核對，個別尾殼裝配與手感回報未達集中問題門檻。
- 周邊品牌涵蓋 Logitech、Razer、Sony；鍵盤另含 Keychron、HyperX、Ducky、SteelSeries、ASUS、MSI、Corsair、NuPhy、Wooting，滑鼠墊另含 ASUS、ELECOM、KINYO、HP、IKEA、darkFlash、ZOWIE、SteelSeries。品牌篩選依各分類實際收錄顯示，不表示每個品牌都有三類商品。
- 螢幕燈精選 20 款桌機掛燈，台灣通路優先、可信海外通路補充；排除一般檯燈、筆電燈、單純氣氛燈與配件，不以顏色或套組重複湊數。該次螢幕燈擴充僅新增 20 款，原 923 款沿用固定基準版本；後續全量維護另依最新摘要記錄。
- 懸臂支架共 27 款；新增 COFO Eda 黑色上下雙臂，核對 17–40 吋、2.5–14kg、VESA／桌板限制與台灣送達起一年保固。官店仍含預購與已過期的出貨日期，實際交期須先確認，不列現貨或 Top Pick。
- 掃拖機器人共 59 款。伊萊克斯 EFR82224 的機身高 7.89 公分，保留前代 EFR81223 供比較。Dreame X60 Ultra Extreme 與 Aqua 10 Roller 均比較水箱版。Aqua 10 Roller 以追覓台灣商城一般水箱版為準，與 Pro 版分開。另含 ECOVACS DEEBOT T90S PRO，列明台灣通路的電力與售後資訊。另收錄 Xiaomi H50 標準版 OV43GL 與 MOVA E50 Pro Ultra R6710T，分別補充入門全能基站與中階雙旋拖布，台灣電力與保固已核對，個別海外與本地故障回報均未達集中問題門檻；兩款不列 Top Pick。新增 MOVA Z70 Ultra Roller Complete 台灣 R5765U，核對 110V／50–60Hz、兩年保固與現售價格，明示組合台階越障及海外個別回報限制。保留既有 S70 與其他型號；E20 依先前官方停止生產公告移除。
- 洗衣機共 29 款，15 公斤機型包含 Panasonic NA-V150TT 晨霧米直立式及 NA-V150SW 前開溫水單洗款。
- 洗碗機共 41 款。only OKD08-M22 可洗 8 至 9 人份，安裝另計。新增 Bosch SMI6ECS00X 14人份半嵌式自動開門款，台灣110V／60Hz、36kg、含標準安裝但門板施工另計；保留 Bosch SMS8ZCI02X 14人份獨立式沸石款，台灣110V／60Hz、51.7kg，原廠派裝但所選通路基本安裝含價範圍待確認。新增 Haier W32／HDWE16-58GY3TW，明列去檯面後 76.5cm 機高、最低 76.8cm 開孔、220V／60Hz 與另計安裝費；淨重查不到，搬運前需確認。
- 已補齊 Dreame X60 Track 的台灣官方現售、主機 RLR82DE／基站 RCZE0204 與 110V／50–60Hz 手冊證據，保留 Aqua 10 Pro Track 比較；分件淨重、上市日及可靠史低仍查不到，未列 Top Pick。
- 新增 HITACHI RV-X20DPA，配備 4L 自動集塵座，但拖布仍需手洗；玉明電器標示全機保固一年，購買前須先聯絡確認價格與供貨。
- 空氣清淨機共 46 款。HITACHI UDP-G25 列為小空間候選。新增的 Panasonic F-P50LH 基準 10 坪，原廠標示適用 6 至 13 坪，機身寬 28 公分。另含 Coway AP-0425C、LG AS201SHU0、AS251CBZ0、Acerpure AP535-30W、AP755-30W。SHARP FU-S42T-L 與 Panasonic F-P90MH 的原廠標示的適用坪數分別約為 9 坪及 11 至 22 坪。LG WallFit AS601LSG0 與 AS101LSG0 分列單風扇與雙風扇版。SHARP FP-S70T-W 採台灣原廠建議售價，尚未確認指定通路現貨。另含 Dyson HushJet BP10 和 MP01 台灣單機版。另含 Philips AC2220/80 與 Panasonic F-P75MH，分別提供睡眠模式與寵物模式的選擇。
- 除濕機共 57 款。Whirlpool WDEV250ATW 在 27°C、相對濕度 60% 下額定每日除濕 25 L。另含 SHARP DW-X6NT-W。Acerpure AD555-10W 額定每日 8 L，水箱容量 2.8 L。SHARP DW-UW19HT-W 的原廠額定除濕量為每日 19 L。奇美 RH-06G0RM 與 RH-12G5UM 額定除濕量分別為每日 6 與 12 L。奇美 RH-18F5WM 通路標稱 18 L，原廠額定除濕量為每日 17.5 L。另含 Mitsubishi Electric MJ-EV220KX-TW 22.5L，四重防護濾網款的建議清淨面積為 1.1 坪，與同容量的 HEPA 款 MJ-EHV220KX-TW 分列。另含 HITACHI RD-340VJ（17L）、RD-460VJ（23L）與 Honeywell HN16LN（23L）。日立高效型和具清淨功能的 VC 系列分列。HN16LN 的壓縮機保固年限依通路與總代理分別標示。另含 Mitsubishi Electric 28L 的 MJ-EHV280KX-TW 與 MJ-EV280KX-TW，兩款濾網與空氣清淨能力不同。另含 HITACHI RD-220HC 11L 與新增的真變頻 RD-260VJ 13L、RD-300VJ 15L。另收錄 3M FD-Y180L Plus 18L，列明通路保固差異及官方能源因數的圖文落差。另收錄 3M FD-Y200L Plus，保留同容量的 FD-Y200L，能源因數分別為 3.03 和 2.67 L/kWh。另收錄 SHARP DW-UX22FT-W 乾淨方 MAX 22L，除濕最大 28 坪，清淨參考面積為 28 平方公尺。另含 Panasonic F-YV20QBH 10L、Whirlpool WDEE123HTW 與 WDEV280STW 28L。WDEE123HTW 分列除濕與清淨適用範圍，並保留噪音及到貨外觀評價限制；WDEV280STW 提供雙變頻大容量選項。
- 電腦螢幕共 83 款。BenQ PV2750U 為 27 吋 4K 剪輯螢幕，掛臂時以去架 5.8 公斤評估承重。ASUS PG27UCWM 可在 4K 240Hz 和 Full HD 480Hz 之間切換。ASUS ROG Strix 5K XG27JCEG 可在 5K 80Hz 與 QHD 320Hz 間切換，兩種最高更新率都需要超頻。新增 LG 45GX950A-B，可在 5K2K 165Hz 與 WFHD 330Hz 之間切換。另收錄 ASUS ROG Swift OLED PG32UCDM3（31.5 吋、4K 240Hz），列出海外新機到貨受損的原始回報。另收錄 PG32UCWM，支援 4K 240Hz 和 FHD 480Hz 雙模式。另含 ASUS ROG Strix OLED XG32UQDS（4K、180 Hz）與  Sony INZONE M10S II（SDM-27Q102）。既有 Dell U3226Q 31.5 吋 4K／120Hz QD-OLED 專業校色款，核對台灣官方價、3年OLED烙印保固、100–240V／50–60Hz與不含底座6.43kg；既有款保留比較。另新增 COUGAR E-ODYSSEY 升降桌與 Philips DDL902-MFVP-11HWS 電子鎖；電子鎖已核對現貨供應，並保留安裝預約、供電與門厚套件限制。
- 烘衣機共 29 款；新增 Panasonic NH-V150SP 15kg獨立熱泵款，台灣110V／60Hz、64kg、含基本安裝與同賣場一年保固；原廠要求15A專用接地插座、漏電斷路器與排水，原24款保留。
- 洗烘衣機共 41 款。Whirlpool WWHD13801BW 與 WWHD13801BG 都可洗 13 公斤、烘 8 公斤，除皺防護分別為 8 小時與 12 小時。另含 Toshiba TWD-T33B135UWTA(WS) 12.5/8kg。另有 Electrolux EWW1143R7WC 11/7kg，110V／60Hz、原廠全機兩年保固，所選 PChome 頁面基本安裝含價範圍待確認。新增 Panasonic NA-LX128EL 左開 12/6kg 日本製熱泵款，核對 110V／60Hz、80kg 與含基本安裝的台灣新品價格，保留既有型號。
- 無線路由器共 67 款。D-Link G572 的台灣規格頁與全球 A1 型錄列出的 LAN 速率不同，購買前需確認硬體版本。TP-Link Deco BE25-Outdoor 可延伸戶外 Mesh 覆蓋。TP-Link Archer NX505 可插入 SIM 卡使用 5G 行動網路，Archer GE400 是 Wi-Fi 7 電競路由器。ASUS 4G-BE58 與 TP-Link Deco BE65-5G 均為 Wi-Fi 7 單機，分別支援 4G 和 5G 行動網路，售價不含電信資費。依 [Linksys 官方停產表](https://www.linksys.com/pages/linksys-product-end-of-life) 移除 MX5502-AH 和 MX6201-AH。新增香港版 Velop Micro 7 LN1601-AH 單入，僅供海外比價。另含 TP-Link Archer BE225 與 Archer GE230，兩款皆支援 EasyMesh，GE230 另有 2.5 Gbps LAN 埠。旅行路由器包含 ASUS RT-BE58 Go 與 TP-Link TL-WR3602BE。既有 ASUS ROG Rapture GT-BN98 四頻 Wi-Fi 8 草案款，台灣上市日為 2026-11-03，保固三年。明示 AiMesh、雙 10G、草案相容性及單一作者韌體問題線索，不列為 Top Pick；保留 D-Link M95、R95、M36 與其他合格舊款。
- 電視共 50 款；TCL 65C7L 65 吋 SQD-Mini LED 的官網與台灣說明書分別列整機淨重 19.9 與 21.1 公斤，上市日尚未確認。新增 TCL 75X11L 75 吋 SQD-Mini LED，核對台灣供電、含／不含底座尺寸、40.5kg 整機淨重與三年保固，既有型號保留比較。
- Soundbar 共 39 款，含 Sony HT-B500 3.1 聲道雙件組。Sonos Beam Ultra 美國黑色版核對 2026-09-29 發售、7.1.2 聲道、100–240V／50–60Hz 與本體尺寸／淨重，只作海外參考並揭露跨境費用、台灣保固及個別問題回報。保留 Philips TAB8750/96 與其他既有型號。
- 冰箱共 59 款。Panasonic NR-E509XT-W1 與 NR-E419XT-W1 均為月霜白五門款，選購時要分別核對寬度及搬運空間。日製五門 NR-E419XT-W1 寬 60 公分、容量 406 公升，付款後預計 30 個工作天出貨。Panasonic NR-E473BR-C1 是寬 60 公分的 468L 日製右開五門款，購前須確認貨源與交期。另有日立 HRTN8601DF1 星璨銀 570L 雙門右開款，寬 85.5 公分，左右各需預留 5 公分。另收錄 SHARP SJ-PX43-SS 430L 雙門款，核對台灣110V／60Hz、70×72.6×168cm、64kg與含基本運送／定位／回收的公開價，保留既有253L與575L款。含 Panasonic 550L NR-F553WX-W1、520L NR-F523HX-H1，以及既有的 19 款 Panasonic 秋季通路型號與 HITACHI HRBN5366DF1 330L 下冷凍窄身款。HITACHI HRTN5275MF1 260L 與 HRTN5255MF1 240L 窄身雙門款並列比較；240L 款台灣官方手冊明示 110V／60Hz、寬 56 × 深 63.5 × 高 158 cm。上市日與淨重尚未確認，手冊僅列總重量。HRBN5366DF1 的 NT$27,400 仍為原廠右開建議售價，現貨交期與實際成交價待確認。
- 免治馬桶共 24 款。TOTO TCF23461GTW 採官方便座定價，安裝費另詢。另含 Panasonic DL-RU60TWWS，核對 nanoe X、智慧雙溫控、自動開蓋及台灣電力規格；所選優惠頁未明載含基本安裝，需先確認施工費與馬桶相容性。
- 電風扇共 23 款，新增 Dyson Hot+Cool HF1 AM15 銀白色涼暖風扇，保留送風用的 AM12。依 Philips 台灣 exact-model 官方「已停產」標示移除 ACR3142CF、ACR3144WTF 與 AHR5164FD，保留其他可比較型號；不以通路缺貨或舊頁失效推定停產。
- 電子衣櫥共 20 款；新增 Panasonic N-R600AR-X1 台灣 110V／60Hz 鏡面款，保留既有窄機身與海外型號。
- 吸塵器共 41 款。Dreame V50 Pro 採收納充電座版，另含伊萊克斯 EFP81835S 自動集塵濕拖款與 EFW81713 吸拖洗地款，後者可回收污水。另含 HITACHI PV-XH4Q 與 PV-XH4P 比較，另補收台灣現售正負零 XJC-G040 輕量乾式款，明示手提與完整長管重量、續航及保固；不把 2023 款稱為 2026 新品。
- 櫥下飲水機共 49 款，含櫻花 P0265／P0266。既有 Rinnai RWP-H201 冷熱雙溫窄機身款，明示另備生飲過濾設備、進水限制與標準安裝邊界。新增水空間 WS-RCH601、WS-Min'O-R2、WS-UVN500，依完整型號分列常溫／多段熱水、直出 RO 與超濾 LED-UV 功能，保留既有 40 款比較。
- 另收錄 Haier H600（HDWE16-46SC6SA）16人份自動開門洗碗機，核對230V／60Hz、50kg及不含基本安裝的通路價；洗碗機共 41 款。新增 SANLUX ASD-100UA 10kg熱泵乾衣機，核對110V／60Hz、50kg與含基本安裝價格，並依六名使用者、兩個原始網站證據標示運轉噪音警示；保留ASD-80UA比較。兩款上市日期與可靠史低查不到，未以現價推定。
- 多功能氣炸烤箱／微波爐共 29 款。日立 MRO-DCS3000 依原廠說明書列機深 48.1 cm、淨重 20.5 kg，採官方建議售價，交期待確認。Panasonic NN-BS10EK 台灣公司貨，核對 110V／60Hz、含把手深度 48.6cm、20.3kg 與上方 8cm 散熱空間；通路可訂購、交期待確認，保留 NN-BS8DK 與其他既有型號。棉被另補入 IKEA STRANDMOLKE 12 TOG 特暖被兩個官方尺寸 SKU，分列填充與整件重量；未知上市日與可靠史低維持找不到。
- 補入 SHARP KD-FKH10DT 10kg 熱泵乾衣機與 IKEA FJÄLLHAVRE 306.299.33 高枕；分別核對110V／60Hz／700W、50kg與定位安裝，以及50×80cm、整枕1.445kg和在地售後。兩款上市日與可靠史低仍查不到，保留既有合格款。
- 新增小米 BPLDS12DM 米家智慧 DC 超薄電風扇 Pro，以及 ASUS Morph 96 X 的台灣中文 ROG NX 雪軸 V2（90MP055F-BKTA30）；分別揭露供電條件、收納與風量取捨，及非透光 PBT、1000Hz、官方規格軸序不明限制，保留既有合格款。
- 聚焦可信通路新品，排除配件、耗材、福利品、展示機與誤判品。
- 冷氣固定 30 組台灣住宅一對一分離式完整室內／室外機組，冷專、冷暖各至少 12 組，且小／中／大／客餐廳四個坪數帶各至少 6 組；熱水器目前精確收錄 49 台，瓦斯 18 台、電熱 16 台、熱泵 15 台，其中電熱為儲熱式 9 台、瞬熱式 7 台。Rinnai RUA-UD1650WF 按 NG1、NG2 或 LPG 氣別選購，主機報價未明列安裝費。
- Sony、Panasonic、HITACHI、Mitsubishi Electric、Daikin、GENERAL、Rinnai、Noritz、TOTO 以 37 類 × 9 品牌完整矩陣保存人工盤點結果；只在有台灣合格 exact model 且確實增加比較價值時補代表款。完整維護重新盤點 333 格；僅新增批次保留基準與真實覆核日期。品牌已有商品不代表全部世代已核實，來源阻擋與未確定後繼的缺口另列於逐類紀錄。
- 咖啡機共 26 款台灣現售義式機，全自動 13 款、半自動 13 款；入門／均衡／旗艦依序為全自動 4／5／4、半自動 4／4／5，半自動含內建磨豆 6 款與需外接磨豆 7 款。補入台灣 110V／60Hz 的 Lelit MaraX3 與 Panasonic NC-EA802，保留現售 Mara X V2 及既有合格機款比較。
- 先前已補入合格新版並保留現售舊款，包括 BenQ MA270S／MA320UG、Panasonic NA-V1515SP／NA-V1715SP、SAMPO SD-10DH、Electrolux EFF5581SXA／EFF7591SXA、Philips DDL720-FVP／MVP、TEMPUR SmartCool 千禧／夢幻枕與 SAKURA DH1670H／DH1693H。電腦椅共 34 款、電子鎖共 58 款；完整新增與候選處置以維護摘要為準。
- 原初固定配額可隨使用者明確要求的合格新版擴充，精確款數與分型／預算配額仍由 `tools/dashboard-contract.js` 嚴格驗證；電力、台灣通路與保固、版本、史低和負評證據門檻不變。缺台灣 exact 60Hz 證據的 Philips EP8557/20、尚未確認台灣供電與交貨條件的 Vitamix Ascent X5 繼續列待查。
- 每類「綜合推薦」以 CP 值、評價口碑、價格、可信通路、台灣售後/保固風險綜合判斷，並附簡短推薦原因。
- 支援分類、冷氣／熱水器型態、網路交換器 1G／2.5G／10G 速率、滑鼠握持型態、鍵盤機構、滑鼠墊與寢具材質／填充、品牌、選購定位、通路、自然多詞搜尋、排序、active filter chips、可分享 URL 篩選狀態與比較清單；既有 `budget` query key 維持相容。
- 首屏與 37 個分類指南皆清楚標示 AI 協作、資料日期、查核方法與 GitHub 原始碼；資料日代表最近完成的研究批次，個別商品查核日期以逐筆證據為準，不等於全目錄均於當日重查。網站與內容仍可能有錯漏，不虛構專家或實機使用經驗。
- 針對桌機與手機操作最佳化，包含群組化分類列、sticky 分類列、手機快速操作列、收合式商品細節與重設篩選。
- 21 類尺寸與 13 類新增重量規格／證據對齊，含螢幕燈、三類鍵鼠周邊與三類寢具；既有家電及寢具使用 cm／kg，周邊使用 mm／g 並保留來源明示軸序。滑鼠墊厚度、床包可包覆高度、棉被填充重量另列；無法確認時明示「查不到」，不使用包裝、毛重或猜測缺漏資料。
<!-- catalog-maintenance-summary:start -->
- 2027-01-02 07:59（台灣時間）完成 1398 筆商品、37 類價格與來源全量查核；545 筆 PChome SKU API 已完成（350 筆 exact model、138 筆人工 SKU 綁定可寫入，4 筆型號未自動確認），更新 35 筆公開價格（13 筆下修、22 筆上修），13 筆缺貨／預購保留狀態提醒。
- 本次增量新增 chair-irocks-t27-neo、chair-irocks-t27s-neo、dehumidifier-panasonic-f-yv24qnh、monitor-benq-rd280ug、mousepad-zowie-h-sr-se-orange、pillow-ikea-dvarglonn-10643567、pillow-ikea-storspirea-80639717、refrigerator-hitachi-hrbn5366dfl1、smartlock-hitachi-fp30t、tv-panasonic-tv-65z95bgt、waterdispenser-joyoung-wf70；本次增量移除 keyboard-wooting-80he-l60-v2。已逐類覆核取得的新品來源；尚未確認的逐型號後繼對照與來源限制詳見 categoryScan，所有分類至少 20 筆；停產只採品牌官方明確證據，缺貨、反爬或單次連線錯誤不作為刪除依據。
- 圖片查核覆蓋 1398 筆；1210 筆來源可由 exact model 或人工 SKU 綁定確認，188 筆來源例外與 0 筆圖片例外保留原資料。史低為 1056 筆 `found`、342 筆 `not_found`，本輪首次查得 6 筆、下修 5 筆、撤銷 2 筆不適用史低、其他更新 1 筆；503 筆來源可重現，其餘保留原逐筆證據且未臆測失效。
- ExchangeRate-API 最新批次為 2027-01-01 00:02 UTC，USD/TWD 33.169023；40 筆外幣商品已重算。完整摘要與例外保存在 `catalog_maintenance_latest.json`。
<!-- catalog-maintenance-summary:end -->

2026-12-28 本批新增 Panasonic F-P50LH。重新核對 9 筆報價，其中 3 筆由先前參考價改為可購通路價。更換 4 個購買網址，另確認好市多 #155128 為 Electrolux EFF3560VXB，恢復顯示通路現價。沿用當日 37 類共 333 格日系品牌紀錄，並補查各類產品線。已確認的 5 組直接後繼均已收錄，其餘型號仍待確認。

目前有 35 類共 388 款附同一賣場的結構化評分、則數與查核日。評分可能反映配送及服務，與本站比較分數、集中負評分開呈現。本批新增款已完成跨站負評查核，既有商品保留原覆核日期。預購報價與先前參考價均不計算入手時機。

2026-08-31 晚間另定向覆核 7 款既有商品的負評：Flexus Core 200 有線重低音輸出爆音新增為集中回報（Reddit 5 人、Best Buy 2 人）；U7 Pro 排除症狀不明的作者後低於 6 人門檻，撤回集中負評標示。AP22 與 AW3225QF 只補修補／包裝改善背景，原逐人證據日期保留。該批次僅定向覆核上述商品。

2026-08-31 新品候選批次另掃描掃拖機器人、吸塵器、電腦螢幕、無線路由器、空氣清淨機與電視。MOVA Mobius 60 當日核對台灣新品 NT$28,888、兩年保固及個別負評，但缺台灣基站 AC 額定證據，暫不正式納入；Dreame X60 Track 當時仍為預購，其餘候選與未完成項目保留於維護摘要，不將預購或證據未齊商品當成現貨推薦。

## 使用

直接開啟 `index.html`，或透過 [正式網站](https://appliance.riverye.com/) 瀏覽。

商品資料已依分類拆到 `products/*.js`，由 `assets/js/product-loader.js` 依分類設定自動載入；前端邏輯拆在 `assets/js/*.js`，樣式來源拆在 `assets/css/*.css`。首頁載入的 `assets/css/app.css` 是產生器合併的首屏 bundle，不可手動修改；GitHub Pages 仍直接服務靜態檔案，不需要執行期建置。

## GEO / AI 搜尋維護

- `tools/category-guides.js` 是 37 類導讀、選購重點與 FAQ 的人工維護來源；商品事實仍以 `assets/js/config.js` 與 `products/*.js` 為準。
- 首頁可直接跳至分類指南，查看各類的三項選購重點。停用 JavaScript 仍可閱讀全部 1398 款的品牌、型號、名稱、重點規格、參考價、上市日期與摘要。各分類會標出綜合推薦款與適用對象，前五名詳卡若有已查得的歷史低價，會附上來源連結。
- 站名、首頁 title、description、H1 與 AI 揭露契約集中在 `tools/geo-config.js`，供首頁檢查、JSON-LD、分類產生器與 `llms.txt` 共用。
- 首頁列出各分類的台灣報價與可比史低款數。指南按型態列出最低和最高報價對應的型號，至少三款才顯示中位數，四捨五入至元。僅計台灣通路的新台幣報價，排除預購、保留價和建議售價。
- 首頁初始 HTML 提供各類綜合推薦與型號連結。啟用 JavaScript 後可在工作台直接跳至商品。推薦內容與互動卡片共用商品資料及範本。
- 分類的 Sitemap `lastmod` 和 JSON-LD `dateModified` 以本批資料日為準。產生器會比對 `catalog_maintenance_latest.json` 的固定 `baselineRef`，只變動全站資料日期或快取版本時沿用該分類原日期。請在含基準 commit 的 Git 工作區產生和驗證。
- 修改商品、分類、分類指南或首頁 CSS 來源後，先執行 `npm run generate:categories`。`assets/css/app.css`、`categories/<id>/index.html`、`sitemap.xml`、`llms.txt`，以及 `index.html` 內 `geo-structured-data`／`geo-category-links` marker 之間的區塊都是產生結果，不可手動修改。
- `llms.txt` 只是提供網站用途、查核方式與分類入口的補充說明，不保證任何搜尋排名、AI 引用或收錄結果。
- Pages 同時公開 `release_date_research.json`、`historical_price_research.json`、`dimension_research.json`、`product_issue_research.json`、`product_issue_report_evidence.json`、`product_issue_review_manifest.json` 六份證據檔。
- Pages 部署成功後才通知 IndexNow；此步驟失敗不會阻擋部署，但仍需檢查 workflow log。GEO 功能不新增追蹤碼，並維持既有禁止未授權追蹤的規則。
- 每次部署後，`npm run check:deployed-search` 會比對正式站首頁、`index.html`、每個分類、樣式表、程式與商品腳本、Google 擁有權驗證檔、`robots.txt` 和 `sitemap.xml` 的 HTTP 狀態、類型、索引限制與檔案內容。快取更新期間只重試失敗網址，持續異常會讓工作流程失敗，已部署的版本仍在線上。
- 每次 `main` 部署通過正式站檢查後，`tools/submit-google-sitemap.js` 會透過 Search Console API 提交 [Sitemap](https://appliance.riverye.com/sitemap.xml)，再讀回網址、`lastSubmitted` 與錯誤數。提交失敗、只讀到舊紀錄或 Google 回報錯誤，都會讓工作流程失敗，已上線的網站不受影響。`isPending=true` 代表 Google 已收件、仍在處理。請分別查看 [Sitemap 狀態](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fappliance.riverye.com%2F)與[同一 HTTPS 資源的網頁索引報表](https://search.google.com/search-console/index?resource_id=https%3A%2F%2Fappliance.riverye.com%2F)。[網域資源報表](https://search.google.com/search-console/index?resource_id=sc-domain%3Aappliance.riverye.com)的所有已知網址可能另含舊分享連結。
- 提交成功後，Inspect Google index coverage 會逐一讀取 Sitemap 標準網址的 [URL Inspection API](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect) 快照。GitHub Actions 摘要列出上次檢索日、檢索權限、擷取結果、索引狀態與標準網址差異。遇到技術問題、未收錄或未能查證的網址會發出警示。這項唯讀檢查不阻擋部署，不要求重新索引，也不將原始 API 回應發布到網站。
- 遇到「已檢索 - 目前尚未建立索引」時，先比對最後檢索日與上線時間，再到 Search Console 做線上網址測試。頁面可檢索或 Sitemap 已收件都不保證收錄。確認有實質修正後再申請驗證，進行中勿重送。
- `github-pages` 環境的 `GOOGLE_SITEMAP_PROVIDER` 和 `GOOGLE_SITEMAP_ACCOUNT` 分別指定 Workload Identity Provider 與服務帳戶。專用帳戶透過 HTML 檔驗證[本站 HTTPS 資源](https://search.google.com/search-console/users?resource_id=https%3A%2F%2Fappliance.riverye.com%2F)的擁有權。若提交回傳 HTTP 403，請檢查該資源的權限、根目錄驗證檔與 Search Console API 啟用狀態。Google Cloud 只信任本 repo 的 `main` 分支在 `pages.yml` 內以 `github-pages` 環境執行的推送與手動發布。使用 OIDC 交換短期權杖，無須保存私鑰。

## 維護檢查

```bash
npm run check
```

- `npm run check:syntax`：檢查公開 JS 與維護工具語法。
- `npm run check:logic`：檢查排序、篩選、URL 狀態、史低／負評文案、問題摘要搜尋、來源 URL 安全、HTML escape 與商品 loader 純邏輯。
- `npm run check:data`：檢查 37 類、1398 筆、必要欄位、日期格式、21 類尺寸與 13 類新增重量規格／證據對齊、鍵鼠與寢具逐分類精確款數及預算配額、同款最多三版、型態與版本重複、螢幕燈 20 款、網路交換器 20 款、冷氣 30 組、熱水器 49 台、333 格日系品牌矩陣、價格／安裝 enum、歷史最低價與負評 research 對齊、人工覆核完成清單、逐位反映者、6 人／2 平台門檻、每類至少 20 筆、重複型號與重複購買 URL。
- `npm run check:docs`：檢查 README、AGENTS、index/config 的商品數、分類數、日期與 cache version 沒有漂移。
- `npm run check:geo`：檢查 37 個分類頁、1398 款靜態型號索引、metadata、結構化資料、內部連結、sitemap、llms、證據檔、Pages artifact、38 個 canonical IndexNow URL contract 與所有產生結果沒有漂移。
- `npm run check:ui`：用 Playwright 驗證桌機/手機搜尋、篩選、排序、lazy loading、比較清單、負評警示與推薦卡高亮。
- `npm run check:quality`：用 Lighthouse 驗證首頁與代表分類頁；Performance、LCP、CLS、Accessibility 與 SEO 採瀏覽器行動 throttling，TBT 採 Lantern 標準化模擬以排除 CI runner 硬體差異，門檻仍為 200ms。
- `npm run audit:pchome-prices`：唯讀重查所有 PChome SKU；有正值 `Price.Low` 時優先採折扣價，否則採 `Price.P`。人工確認輸出後才可加 `-- --write --date=YYYY-MM-DD` 寫回。
- `npm run maintain:catalog -- --draft --date=YYYY-MM-DD --baseline-ref=origin/main`：新資料日先產生 gitignored `.maintenance-draft.json` 與原始 audit，供 AI 完成每類新品與停產候選原頁覆核；覆核結果齊全後再改用 `--write` 定稿。daily workflow 在尚無同日覆核決策時只上傳 draft artifact，不會誤寫商品。
- `npm run review:japanese-brands -- --date=YYYY-MM-DD --baseline-ref=origin/main`：全量維護時在 draft 上寫入 37 類 × 9 品牌同日人工盤點矩陣；僅新增模式不得重寫沿用分類，矩陣不另建第七份公開證據檔。
- `npm run sync:maintenance-metadata`：由 `catalog_maintenance_latest.json` 同步 README、AGENTS 與首頁資料日期／匯率文案；逐筆原始稽核只保存在 gitignored `.maintenance-audit.json` 或 CI artifact。

## 僅新增商品的增量記錄

- `auditScope: "added_products_only"` 僅用於使用者要求的補品；省略此欄位仍是既有全量維護。`baselineRef` 固定為新增前完整 commit SHA，`summary.newProductsAdded` 必須等於與基準清單的 ID 差集，不另造第二套大型 audit。
- 原商品、逐筆研究與已確認／例外證據原樣承接；來源與圖片的完整 checked ID sets 表示目前證據覆蓋，不代表本輪全部重查。`researchedThisRun` 只計本輪新增款，資料日與 aggregate 可更新，沿用列的真實日期不可改寫。
- 匯率沿用既有批次，新海外商品明示原幣、換算日期、運費、稅費、供電與台灣保固風險，不因此重算原商品。缺少可讀基準、舊列被改、ID 差集不符或新款證據未齊時應停止，不得自動擴張為全目錄維護。
- 使用者要求開 PR 時，完成分支、PR 與 CI 驗證即可；未另獲要求前不合併 `main`、不部署 Pages。
