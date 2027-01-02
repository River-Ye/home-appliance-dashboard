const EXPECTED_CATEGORY_COUNT = 37;
const EXPECTED_PRODUCT_COUNT = 1398;
const MIN_PRODUCTS_PER_CATEGORY = 20;
const EXPECTED_CATEGORY_PRODUCT_COUNTS = new Map([
  ["tv", 50],
  ["soundbar", 39],
  ["fan", 23],
  ["circulator", 25],
  ["dehumidifier", 57],
  ["purifier", 46],
  ["aircon", 30],
  ["robot", 59],
  ["vacuum", 41],
  ["washer", 29],
  ["dryer", 29],
  ["washerdryer", 41],
  ["garmentcare", 20],
  ["bedsheet", 30],
  ["comforter", 32],
  ["pillow", 35],
  ["refrigerator", 59],
  ["cookware", 29],
  ["knife", 23],
  ["blender", 26],
  ["coffee", 26],
  ["oven", 29],
  ["waterdispenser", 49],
  ["dishwasher", 41],
  ["waterheater", 49],
  ["bidet", 24],
  ["smartlock", 58],
  ["wifi", 67],
  ["network-switch", 20],
  ["standingdesk", 28],
  ["chair", 34],
  ["monitor", 83],
  ["monitor-light", 20],
  ["monitorarm", 27],
  ["mouse", 47],
  ["keyboard", 38],
  ["mousepad", 35],
]);
const DATE_PATTERN = /^(找不到|\d{4}(?:[-/.]\d{1,2}(?:[-/.]\d{1,2})?)?)$/;
const WASHER_DRYER_CAPACITY_PATTERN = /^洗\/乾容量：\d+(?:\.\d+)?kg \/ \d+(?:\.\d+)?kg$/;
const DIMENSION_CATEGORY_COUNTS = new Map([
  ["tv", 50],
  ["soundbar", 39],
  ["washer", 29],
  ["dryer", 29],
  ["washerdryer", 41],
  ["garmentcare", 20],
  ["bedsheet", 30],
  ["comforter", 32],
  ["pillow", 35],
  ["refrigerator", 59],
  ["coffee", 26],
  ["oven", 29],
  ["dishwasher", 41],
  ["bidet", 24],
  ["aircon", 30],
  ["waterheater", 49],
  ["network-switch", 20],
  ["monitor-light", 20],
  ["mouse", 47],
  ["keyboard", 38],
  ["mousepad", 35],
]);
const DIMENSION_CATEGORIES = new Set(DIMENSION_CATEGORY_COUNTS.keys());
const EXPECTED_DIMENSION_PRODUCT_COUNT = [...DIMENSION_CATEGORY_COUNTS.values()]
  .reduce((sum, count) => sum + count, 0);
const NEW_DIMENSION_CATEGORIES = new Set(["tv", "soundbar", "coffee", "oven", "dishwasher", "bidet", "aircon", "waterheater", "network-switch", "monitor-light", "mouse", "keyboard", "mousepad", "bedsheet", "comforter", "pillow"]);
const MEASUREMENT_PRIORITY_CATEGORIES = new Set(["tv", "soundbar", "garmentcare", "coffee", "oven", "dishwasher", "bidet", "aircon", "waterheater", "network-switch"]);
const MEASUREMENT_VALUE_PATTERN = "\\d+(?:\\.\\d+)?(?:[-–／/]\\d+(?:\\.\\d+)?)?";
const DIMENSION_SEGMENT_PATTERN = `(?:(?:[^；]+ )?寬 ${MEASUREMENT_VALUE_PATTERN} x 深 ${MEASUREMENT_VALUE_PATTERN}|[^；]*直徑 ${MEASUREMENT_VALUE_PATTERN}) x 高 ${MEASUREMENT_VALUE_PATTERN} cm`;
const FORBIDDEN_MEASUREMENT_LABEL_PATTERN = "(?!.*(?:包裝|外箱|紙箱|毛重|gross|carton))";
const DIMENSION_PATTERN = new RegExp(`^尺寸：${FORBIDDEN_MEASUREMENT_LABEL_PATTERN}(未標示|查不到|${DIMENSION_SEGMENT_PATTERN}(?:；${DIMENSION_SEGMENT_PATTERN})*)$`, "i");
const DIMENSION_CONFIDENCE_VALUES = new Set(["high", "medium", "low", "not_found"]);
const WEIGHT_CATEGORY_COUNTS = new Map([
  ["tv", 50],
  ["soundbar", 39],
  ["coffee", 26],
  ["oven", 29],
  ["aircon", 30],
  ["waterheater", 49],
  ["monitor-light", 20],
  ["mouse", 47],
  ["keyboard", 38],
  ["mousepad", 35],
  ["bedsheet", 30],
  ["comforter", 32],
  ["pillow", 35],
]);
const WEIGHT_CATEGORIES = new Set(WEIGHT_CATEGORY_COUNTS.keys());
const EXPECTED_WEIGHT_PRODUCT_COUNT = [...WEIGHT_CATEGORY_COUNTS.values()]
  .reduce((sum, count) => sum + count, 0);
const WEIGHT_MEASUREMENT_VALUE_PATTERN = `(?:${MEASUREMENT_VALUE_PATTERN}|\\d+(?:\\.\\d+)?\\s*±\\s*\\d+(?:\\.\\d+)?)`;
const WEIGHT_SEGMENT_PATTERN = `(?:[^；]+ )?(?:約 )?${WEIGHT_MEASUREMENT_VALUE_PATTERN} kg`;
const WEIGHT_PATTERN = new RegExp(`^重量：${FORBIDDEN_MEASUREMENT_LABEL_PATTERN}(未標示|查不到|${WEIGHT_SEGMENT_PATTERN}(?:；${WEIGHT_SEGMENT_PATTERN})*)$`, "i");
const PERIPHERAL_TYPES = {
  mouse: ["standard", "vertical", "trackball"],
  keyboard: ["membrane", "scissor", "mechanical", "magnetic", "optical"],
  mousepad: ["cloth", "hard", "glass"],
};
const PERIPHERAL_BUDGET_COUNTS = {
  mouse: new Map([["value", 6], ["mid", 17], ["premium", 24]]),
  keyboard: new Map([["value", 6], ["mid", 14], ["premium", 18]]),
  mousepad: new Map([["value", 6], ["mid", 12], ["premium", 17]]),
};
const PERIPHERAL_SPEC_PREFIXES = {
  mouse: ["類型：", "握型／慣用手：", "連線：", "感測器／解析度：", "回報率：", "按鍵／滾輪：", "供電／續航：", "系統／軟體：", "尺寸：", "重量：", "隨附配件："],
  keyboard: ["類型：", "配列：", "鍵帽語言／材質：", "軸體：", "熱插拔：", "連線：", "回報率：", "供電／續航：", "系統／軟體：", "尺寸：", "重量：", "隨附配件："],
  mousepad: ["類型：", "表面材質：", "表面特性：", "底材／防滑：", "尺寸：", "厚度：", "重量：", "邊緣處理：", "清潔保養：", "供電／功能：", "隨附配件："],
};
const PERIPHERAL_TWO_AXES = `(?:握持(?=寬))?(?<axis1>[長寬深高]) ${MEASUREMENT_VALUE_PATTERN} x (?:握持(?=寬))?(?!\\k<axis1>)(?<axis2>[長寬深高]) ${MEASUREMENT_VALUE_PATTERN}`;
const PERIPHERAL_THIRD_AXIS = ` x (?:握持(?=寬))?(?!\\k<axis1>|\\k<axis2>)[長寬深高] ${MEASUREMENT_VALUE_PATTERN}`;
const PERIPHERAL_MEASUREMENT_NOTE = "(?:（[^（）0-9]*）)?";
const PERIPHERAL_DIMENSION_SEGMENT = `(?:[^0-9；]+?)?${PERIPHERAL_TWO_AXES}`;
const PERIPHERAL_DIMENSION_END = ` mm${PERIPHERAL_MEASUREMENT_NOTE}(?:；前高 ${MEASUREMENT_VALUE_PATTERN} mm)?(?:；(?=.)|$)`;
// Repeat one capture group so each component independently checks its own axis labels.
const PERIPHERAL_DIMENSION_PATTERN = new RegExp(`^尺寸：${FORBIDDEN_MEASUREMENT_LABEL_PATTERN}(查不到|(?:${PERIPHERAL_DIMENSION_SEGMENT}${PERIPHERAL_THIRD_AXIS}${PERIPHERAL_DIMENSION_END})+)$`, "iu");
const MOUSEPAD_DIMENSION_PATTERN = new RegExp(`^尺寸：${FORBIDDEN_MEASUREMENT_LABEL_PATTERN}(查不到|(?:${PERIPHERAL_DIMENSION_SEGMENT}(?:${PERIPHERAL_THIRD_AXIS})?${PERIPHERAL_DIMENSION_END})+)$`, "iu");
const PERIPHERAL_WEIGHT_SEGMENT_PATTERN = WEIGHT_SEGMENT_PATTERN.replace(/ kg$/, ` g${PERIPHERAL_MEASUREMENT_NOTE}`);
const PERIPHERAL_WEIGHT_PATTERN = new RegExp(`^重量：${FORBIDDEN_MEASUREMENT_LABEL_PATTERN}(查不到|${PERIPHERAL_WEIGHT_SEGMENT_PATTERN}(?:；${PERIPHERAL_WEIGHT_SEGMENT_PATTERN})*)$`, "i");
const BEDDING_TYPES = {
  bedsheet: ["cotton", "lyocell", "linen", "synthetic", "other_natural"],
  comforter: ["cotton", "down", "synthetic", "wool", "silk"],
  pillow: ["latex", "memory_foam", "down", "fiber", "hybrid"],
};
const BEDDING_BUDGET_COUNTS = {
  bedsheet: new Map([["value", 6], ["mid", 12], ["premium", 12]]),
  comforter: new Map([["value", 6], ["mid", 12], ["premium", 14]]),
  pillow: new Map([["value", 6], ["mid", 14], ["premium", 15]]),
};
const BEDDING_SPEC_PREFIXES = {
  bedsheet: ["類型：", "組合內容：", "材質：", "織法／支數：", "適用床墊：", "尺寸：", "可包覆高度：", "認證／產地：", "清潔保養：", "重量："],
  comforter: ["類型：", "組合內容：", "表布材質：", "填充材質：", "填充比例／蓬鬆度：", "適用季節／保暖性：", "尺寸：", "填充重量：", "重量：", "認證／產地：", "清潔保養："],
  pillow: ["類型：", "枕型／睡姿：", "表布材質：", "填充／核心材質：", "高度／軟硬度：", "尺寸：", "重量：", "透氣／溫控：", "認證／產地：", "清潔保養："],
};
const POSITIVE_MEASUREMENT_NUMBER = "(?:0*[1-9]\\d*(?:\\.\\d+)?|0+\\.\\d*[1-9]\\d*)";
const POSITIVE_MEASUREMENT_VALUE_PATTERN = `${POSITIVE_MEASUREMENT_NUMBER}(?:[-–／/]${POSITIVE_MEASUREMENT_NUMBER})?`;
const BEDDING_DIMENSION_SEGMENT = `(?=[^；]*寬 ${POSITIVE_MEASUREMENT_VALUE_PATTERN})(?=[^；]*(?:長|深) ${POSITIVE_MEASUREMENT_VALUE_PATTERN})(?<beddingAxis1>[長寬深高]) ${POSITIVE_MEASUREMENT_VALUE_PATTERN} x (?!\\k<beddingAxis1>)(?<beddingAxis2>[長寬深高]) ${POSITIVE_MEASUREMENT_VALUE_PATTERN}(?: x (?!\\k<beddingAxis1>|\\k<beddingAxis2>)[長寬深高] ${POSITIVE_MEASUREMENT_VALUE_PATTERN})? cm`;
const BEDDING_DIMENSION_PATTERN = new RegExp(`^尺寸：${FORBIDDEN_MEASUREMENT_LABEL_PATTERN}(查不到|${BEDDING_DIMENSION_SEGMENT})$`, "iu");
const BEDDING_WEIGHT_SEGMENT = `(?:[^；]+ )?(?:約 )?${POSITIVE_MEASUREMENT_VALUE_PATTERN} kg`;
const BEDDING_WEIGHT_PATTERN = new RegExp(`^重量：(?!.*(?:包裝|外箱|紙箱|毛重|gross|carton|shipping|填充(?:物)?重量))(查不到|${BEDDING_WEIGHT_SEGMENT}(?:；${BEDDING_WEIGHT_SEGMENT})*)$`, "iu");

function dimensionPatternForCategory(category) {
  if (category === "mousepad") return MOUSEPAD_DIMENSION_PATTERN;
  if (Object.hasOwn(BEDDING_TYPES, category)) return BEDDING_DIMENSION_PATTERN;
  return Object.hasOwn(PERIPHERAL_TYPES, category) ? PERIPHERAL_DIMENSION_PATTERN : DIMENSION_PATTERN;
}

function weightPatternForCategory(category) {
  if (Object.hasOwn(BEDDING_TYPES, category)) return BEDDING_WEIGHT_PATTERN;
  return Object.hasOwn(PERIPHERAL_TYPES, category) ? PERIPHERAL_WEIGHT_PATTERN : WEIGHT_PATTERN;
}
const WEIGHT_CONFIDENCE_VALUES = new Set(["high", "medium", "low", "not_found"]);
const HISTORICAL_LOW_STATUSES = new Set(["found", "not_found"]);
const HISTORICAL_LOW_SOURCE_KINDS = new Set([
  "price_history",
  "retailer_promo",
  "retailer_page",
  "official_sale",
  "not_found",
]);
const HISTORICAL_LOW_CONFIDENCE_VALUES = new Set(["high", "medium", "low", "not_found"]);
const ISSUE_RESEARCH_STATUSES = new Set(["common_issue", "no_common_issue"]);
const ISSUE_RESEARCH_MIN_REPORTERS = 6;
const ISSUE_RESEARCH_MIN_PLATFORMS = 2;
const NO_COMMON_ISSUE_SUMMARY = "截至查核日，查無達門檻的集中負評／災情";
const PRICE_BASIS_VALUES = new Set(["retailer_current", "official_suggested"]);
const INSTALLATION_STATUS_VALUES = new Set(["included_basic", "excluded", "not_stated"]);
const OFFICIAL_SUGGESTED_PRICE_HOSTS = new Set([
  "tw.sharp",
  "www.twtoto.com.tw",
  "tecohome.com.tw",
  "rinnai.com.tw",
  "sakura.com.tw",
  "hcg.com.tw",
  "paotien.com.tw",
  "haierpro.com.tw",
  "atlantic.tw",
  "taada.com.tw",
  "homemark.com.tw",
  "hitachi-homeappliances.com.tw",
]);
const AIRCON_TYPE_COUNTS = new Map([
  ["cooling_only", 12],
  ["heat_cool", 12],
]);
const AIRCON_CAPACITY_BAND_COUNTS = new Map([
  ["small", 6],
  ["medium", 6],
  ["large", 6],
  ["living_dining", 6],
]);
const AIRCON_CAPACITY_BAND_LIMITS = new Map([
  ["small", { minExclusive: Number.NEGATIVE_INFINITY, maxInclusive: 5 }],
  ["medium", { minExclusive: 5, maxInclusive: 7 }],
  ["large", { minExclusive: 7, maxInclusive: 10 }],
  ["living_dining", { minExclusive: 10, maxInclusive: Number.POSITIVE_INFINITY }],
]);
const WATERHEATER_TYPE_COUNTS = new Map([
  ["gas", 18],
  ["electric", 16],
  ["heat_pump", 15],
]);
const WATERHEATER_ELECTRIC_SUBTYPE_COUNTS = new Map([
  ["storage", 9],
  ["instant", 7],
]);
const NETWORK_SWITCH_TYPE_MIN_COUNTS = new Map([
  ["1g", 4],
  ["2_5g", 4],
  ["10g", 4],
]);
const NETWORK_SWITCH_MANAGEMENT_VALUES = new Set(["unmanaged", "easy_managed", "managed"]);
const NETWORK_SWITCH_COOLING_VALUES = new Set(["fanless", "active_fan", "smart_fan"]);
const NETWORK_SWITCH_TOP_PICK_MODEL = "DMS-108";
const NETWORK_SWITCH_SPEC_PREFIXES = [
  "主連接埠：",
  "速率等級：",
  "額外 uplink：",
  "管理方式：",
  "PoE：",
  "外殼：",
  "散熱：",
  "最大功耗：",
  "操作溫度：",
  "尺寸：",
  "安裝方式：",
  "弱電箱提醒：",
];
const MONITOR_LIGHT_SPEC_PREFIXES = [
  "類型：",
  "配光：",
  "照度：",
  "色溫：",
  "顯色性：",
  "調光／控制：",
  "自動感光：",
  "背光：",
  "安裝相容性：",
  "供電／功率：",
  "尺寸：",
  "重量：",
  "隨附配件：",
];
const AIRCON_SPEC_PREFIXES = [
  "型式：",
  "組合型號：",
  "適用坪數：",
  "冷房能力：",
  "暖房能力：",
  "CSPF／能源效率：",
  "能源效率等級：",
  "尺寸：",
  "重量：",
  "電壓／頻率：",
  "冷媒：",
  "運轉音：",
  "智慧功能：",
  "安裝／配管：",
];
const WATERHEATER_SPEC_PREFIXES = [
  "類型：",
  "能源／氣源：",
  "熱水能力：",
  "能效：",
  "安裝位置：",
  "尺寸：",
  "重量：",
  "電壓／頻率：",
  "排氣／給排水：",
  "安全裝置：",
  "溫控／操作：",
  "安裝／加價：",
];
const JAPANESE_BRAND_ROSTER = [
  "Sony",
  "Panasonic",
  "HITACHI",
  "Mitsubishi Electric",
  "Daikin",
  "GENERAL",
  "Rinnai",
  "Noritz",
  "TOTO",
];
const JAPANESE_BRAND_REVIEW_STATUSES = new Set([
  "covered_existing",
  "covered_added",
  "covered_supplemented",
  "no_relevant_line",
  "no_eligible_taiwan_model",
]);
const REQUIRED_CATEGORY_TERMS = new Map([
  ["robot", ["Roborock", "Ecovacs", "Dreame", "Narwal", "iRobot", "eufy", "MOVA", "LG", "Shark", "Dyson"]],
  ["smartlock", ["Yale", "Philips", "Kaadas", "Aqara", "Lockin", "dormakaba", "HITACHI", "WAFERLOCK"]],
  ["wifi", ["ASUS", "TP-Link", "D-Link", "NETGEAR", "Linksys", "Synology", "Aruba", "UniFi", "Zyxel", "Mercusys", "Acer", "QNAP"]],
  ["monitor", ["ASUS", "Acer", "BenQ", "LG", "Dell", "Samsung", "MSI", "GIGABYTE", "ViewSonic", "AOC", "Philips", "EIZO", "Xiaomi"]],
  ["cookware", ["Tefal", "Buffalo", "WMF", "Fissler", "Le Creuset", "Staub"]],
  ["knife", ["TOJIRO", "GLOBAL", "Victorinox", "Kai", "Kyocera", "Wusthof"]],
  ["waterdispenser", ["3M", "EVERPURE", "Coway", "Panasonic", "BWT", "BRITA", "賀眾牌", "CLAR", "VOCA", "千山淨水"]],
  ["dishwasher", ["Panasonic", "TECO", "Toshiba", "Bosch", "Electrolux", "LG", "Miele"]],
  ["standingdesk", ["Loctek", "iRocks", "NITORI", "COUGAR"]],
  ["chair", ["iRocks", "Ergohuman", "Razer", "Herman Miller", "Steelcase"]],
  ["monitorarm", ["Raymii", "Happy Tech", "Loctek", "Ergotron", "j5create"]],
  ["garmentcare", ["LG", "Samsung", "Panasonic"]],
]);
const CATEGORY_TEXT_MATCH_COUNTS = [
  { category: "soundbar", term: "Marshall", exact: 2 },
  // ACR3142CF、ACR3144WTF、AHR5164FD 已由 2026-10-19 官方停產證據移除。
  { category: "fan", term: "Philips", min: 2 },
  { category: "purifier", term: "POIEMA", min: 2 },
  { category: "wifi", term: "Mesh", min: 20 },
  { category: "monitor", term: "OLED", min: 8 },
  { category: "monitor", term: "寬螢幕", min: 15 },
  { category: "monitorarm", term: "57吋", min: 5 },
  { category: "monitorarm", term: "30kg", min: 1 },
  { category: "tv", term: "Chromecast", min: 10 },
  { category: "monitor", term: "3.93 kg", min: 1 },
  { category: "standingdesk", term: "2.5cm", min: 3 },
  { category: "robot", term: "Saros", min: 3 },
];

const REQUIRED_FIELDS = [
  "id",
  "category",
  "rank",
  "budget",
  "channel",
  "brand",
  "model",
  "name",
  "price",
  "image",
  "buyUrl",
  "buyLabel",
  "specs",
  "description",
  "pros",
  "cons",
  "bestFor",
  "recommendation",
  "releaseDate",
  "historicalLow",
  "issueResearch",
  "score",
  "voltage",
  "warranty",
  "tags",
];

const GARMENTCARE_MODELS = new Set([
  "R723MB",
  "R723SB",
  "R723MG",
  "R723WG",
  "E523MW",
  "E523IR",
  "SC5GMR80H",
  "SC5MAR4G",
  "S3WFBN",
  "S3MFBN",
  "S3RFBN",
  "DF90H24R5C",
  "DF90H24R4D",
  "DF90H24R4P",
  "DF90H24R4B",
  "DF80H24R1C",
  "DF80H24R1D",
  "HCC-R600AL-X",
  "N-RGB1R-W",
  "N-R600AR-X1",
]);
const GARMENTCARE_BRAND_COUNTS = new Map([
  ["LG", 11],
  ["Samsung", 6],
  ["Panasonic", 3],
]);
const GARMENTCARE_CHANNEL_COUNTS = new Map([
  ["tw", 8],
  ["global", 12],
]);
const GARMENTCARE_SPEC_PREFIXES = [
  "容量：",
  "護理技術：",
  "行程：",
  "乾燥方式：",
  "尺寸：",
  "重量：",
  "水箱／給排水：",
  "電壓／頻率：",
  "耗電：",
  "噪音：",
  "連線功能：",
  "門向：",
  "安裝間距：",
  "材質限制：",
];
const GARMENTCARE_TOP_PICK_MODEL = "R723WG";
const COFFEE_TYPE_COUNTS = new Map([
  ["全自動", 13],
  ["半自動", 13],
]);
const COFFEE_BUDGET_COUNTS = new Map([
  ["value", 8],
  ["mid", 9],
  ["premium", 9],
]);
const COFFEE_TYPE_BUDGET_COUNTS = new Map([
  ["全自動", new Map([["value", 4], ["mid", 5], ["premium", 4]])],
  ["半自動", new Map([["value", 4], ["mid", 4], ["premium", 5]])],
]);
const COFFEE_SEMI_AUTO_GRINDER_COUNTS = new Map([
  ["built_in", 6],
  ["external", 7],
]);
const COFFEE_MIN_BRAND_COUNT = 6;
const COFFEE_MAX_PRODUCTS_PER_BRAND = 6;
const COFFEE_SPEC_PREFIXES = [
  "類型：",
  "使用原料：",
  "研磨系統：",
  "萃取／沖煮：",
  "奶泡：",
  "容量：",
  "尺寸：",
  "重量：",
  "電壓／頻率：",
  "功率：",
  "清潔維護：",
  "耗材／配件相容性：",
];
const COFFEE_RECOMMENDATION_TAGS = new Set(["全自動推薦", "半自動推薦", "入門推薦"]);
const COFFEE_EXCLUDED_NAME_TERMS = new Set([
  "膠囊",
  "滴濾",
  "商用",
  "嵌入式",
  "獨立磨豆機",
  "獨立奶泡機",
  "除鈣劑",
  "濾芯",
  "配件",
]);

module.exports = {
  EXPECTED_CATEGORY_COUNT,
  EXPECTED_PRODUCT_COUNT,
  MIN_PRODUCTS_PER_CATEGORY,
  EXPECTED_CATEGORY_PRODUCT_COUNTS,
  DATE_PATTERN,
  WASHER_DRYER_CAPACITY_PATTERN,
  DIMENSION_CATEGORY_COUNTS,
  DIMENSION_CATEGORIES,
  EXPECTED_DIMENSION_PRODUCT_COUNT,
  NEW_DIMENSION_CATEGORIES,
  MEASUREMENT_PRIORITY_CATEGORIES,
  DIMENSION_PATTERN,
  DIMENSION_CONFIDENCE_VALUES,
  WEIGHT_CATEGORY_COUNTS,
  WEIGHT_CATEGORIES,
  EXPECTED_WEIGHT_PRODUCT_COUNT,
  WEIGHT_PATTERN,
  PERIPHERAL_TYPES,
  PERIPHERAL_BUDGET_COUNTS,
  PERIPHERAL_SPEC_PREFIXES,
  BEDDING_TYPES,
  BEDDING_BUDGET_COUNTS,
  BEDDING_SPEC_PREFIXES,
  POSITIVE_MEASUREMENT_VALUE_PATTERN,
  dimensionPatternForCategory,
  weightPatternForCategory,
  WEIGHT_CONFIDENCE_VALUES,
  HISTORICAL_LOW_STATUSES,
  HISTORICAL_LOW_SOURCE_KINDS,
  HISTORICAL_LOW_CONFIDENCE_VALUES,
  ISSUE_RESEARCH_STATUSES,
  ISSUE_RESEARCH_MIN_REPORTERS,
  ISSUE_RESEARCH_MIN_PLATFORMS,
  NO_COMMON_ISSUE_SUMMARY,
  PRICE_BASIS_VALUES,
  INSTALLATION_STATUS_VALUES,
  OFFICIAL_SUGGESTED_PRICE_HOSTS,
  AIRCON_TYPE_COUNTS,
  AIRCON_CAPACITY_BAND_COUNTS,
  AIRCON_CAPACITY_BAND_LIMITS,
  WATERHEATER_TYPE_COUNTS,
  WATERHEATER_ELECTRIC_SUBTYPE_COUNTS,
  NETWORK_SWITCH_TYPE_MIN_COUNTS,
  NETWORK_SWITCH_MANAGEMENT_VALUES,
  NETWORK_SWITCH_COOLING_VALUES,
  NETWORK_SWITCH_TOP_PICK_MODEL,
  NETWORK_SWITCH_SPEC_PREFIXES,
  MONITOR_LIGHT_SPEC_PREFIXES,
  AIRCON_SPEC_PREFIXES,
  WATERHEATER_SPEC_PREFIXES,
  JAPANESE_BRAND_ROSTER,
  JAPANESE_BRAND_REVIEW_STATUSES,
  REQUIRED_CATEGORY_TERMS,
  CATEGORY_TEXT_MATCH_COUNTS,
  REQUIRED_FIELDS,
  GARMENTCARE_MODELS,
  GARMENTCARE_BRAND_COUNTS,
  GARMENTCARE_CHANNEL_COUNTS,
  GARMENTCARE_SPEC_PREFIXES,
  GARMENTCARE_TOP_PICK_MODEL,
  COFFEE_TYPE_COUNTS,
  COFFEE_BUDGET_COUNTS,
  COFFEE_TYPE_BUDGET_COUNTS,
  COFFEE_SEMI_AUTO_GRINDER_COUNTS,
  COFFEE_MIN_BRAND_COUNT,
  COFFEE_MAX_PRODUCTS_PER_BRAND,
  COFFEE_SPEC_PREFIXES,
  COFFEE_RECOMMENDATION_TAGS,
  COFFEE_EXCLUDED_NAME_TERMS,
};
