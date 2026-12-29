const assert = require("node:assert/strict");
const test = require("node:test");
const { readDashboardProducts } = require("./read-dashboard-products");

globalThis.applianceDashboard = readDashboardProducts();
require("../assets/js/advisor/intent");
const { categories, advisor: { parse } } = globalThis.applianceDashboard;
const intent = (text, previous) => parse(text, previous).state;

test("台灣常見選購用語與多輪條件只更新明示欄位", () => {
  const original = Object.freeze(intent("想買洗脫烘兩萬元內，洗至少 12 公斤、烘至少 8 公斤，機身深度不能超過 62 公分，最好包含基本安裝"));
  assert.deepEqual(original, { category: "washerdryer", maxPrice: 20000, minWash: 12, minDry: 8, maxDepth: 62, installation: "preferred" });
  const next = intent("不要小米", original);
  assert.deepEqual(next, { ...original, excludeBrands: ["Xiaomi"] });
  assert.deepEqual(intent("預算提高到三萬", next), { ...next, maxPrice: 30000 });
  assert.deepEqual(intent("深度改成60公分", next), { ...next, maxDepth: 60 });
  assert.deepEqual(intent("一定要包含基本安裝", next), { ...next, installation: "required" });
  const { installation, ...withoutInstallation } = next;
  assert.deepEqual(intent("不用安裝了", next), withoutInstallation);
});

test("容量、機身與含管線的總空間分開", () => {
  assert.deepEqual(intent("洗烘衣機 洗12烘8 預算NT$20,000 機身寬600mm 深63.5cm 高85公分"), {
    category: "washerdryer", maxPrice: 20000, minWash: 12, minDry: 8, maxWidth: 60, maxDepth: 63.5, maxHeight: 85,
  });
  assert.deepEqual(intent("62 公分是總空間", { category: "washerdryer", maxDepth: 62 }), { category: "washerdryer", spaceDepth: 62 });
  assert.deepEqual(intent("冰箱四百公升以上，寬七十公分內"), { category: "refrigerator", minCapacity: 400, maxWidth: 70 });
  assert.deepEqual(intent("冰箱 400L，空間寬 70 公分、深 65 公分"), { category: "refrigerator", minCapacity: 400, spaceWidth: 70, spaceDepth: 65 });
  assert.equal(intent("除濕機 16L").minCapacity, undefined);
});

test("調理機與果汁機對應同一個破壁機分類", () => {
  assert.equal(intent("調理機打冷凍水果").category, "blender");
  assert.equal(intent("想買果汁機做冰沙").category, "blender");
});

test("風扇需求中的冷氣房和送風情境不等於同時選購兩類商品", () => {
  assert.equal(intent("冷氣房想買電風扇").category, "fan");
  assert.equal(intent("想用循環扇把客廳冷氣送到餐桌").category, "circulator");
  assert.equal(intent("要買冷氣還是循環扇").category, undefined);
  assert.equal(intent("冷氣房想換一台冷氣").category, "aircon");
});

test("跨分類重設，咖啡機的自動奶泡與全自動分開", () => {
  const coffee = intent("全自動咖啡機，機寬 25 公分、預算兩萬五，喜歡拿鐵", { category: "washerdryer", minDry: 8, maxDepth: 64, excludeBrands: ["Xiaomi"] });
  assert.deepEqual(coffee, { category: "coffee", coffeeType: "全自動", maxWidth: 25, maxPrice: 25000 });
  assert.deepEqual(intent("不能接受手動打奶泡，預算改 2 萬", coffee), { ...coffee, milk: "auto", maxPrice: 20000 });
  assert.deepEqual(intent("半自動咖啡機，想手動打奶泡"), { category: "coffee", coffeeType: "半自動", milk: "manual" });
  assert.equal(intent("可以接受手動打奶", { ...coffee, milk: "auto" }).milk, undefined);
});

test("品牌、通路與既有型號限定", () => {
  assert.deepEqual(intent("不要三星和 LG 的電視，台灣通路，65吋 4K"), { category: "tv", channel: "tw", minInch: 65, maxInch: 65, excludeBrands: ["Samsung", "LG"], terms: ["4K"] });
  assert.deepEqual(intent("只要國際牌冰箱，預算 3.5 萬"), { category: "refrigerator", brand: "Panasonic", maxPrice: 35000 });
  assert.deepEqual(intent("WD125MJA12TW"), { category: "washerdryer", terms: ["WD125MJA12TW"] });
  assert.deepEqual(intent("只看海外 27 吋以上的螢幕"), { category: "monitor", channel: "global", minInch: 27 });
  assert.deepEqual(intent("不要海外的，只看小米", { category: "washerdryer", excludeBrands: ["Xiaomi"] }), { category: "washerdryer", brand: "Xiaomi", channel: "tw" });
});

test("生活需求、偏好、預算上下界", () => {
  const { state, notices } = parse("我家有兩隻貓，客廳12坪，想找兩萬內安靜的空氣清淨機");
  assert.equal(state.category, "purifier");
  assert.equal(state.maxPrice, 20000);
  assert.equal(state.roomPing, 12);
  assert.deepEqual(state.preferences.sort(), ["安靜", "寵物"]);
  assert.ok(notices.length);
  assert.deepEqual(intent("睡眠很淺，想找晚上不會很吵的電風扇"), { category: "fan", preferences: ["安靜"] });
  assert.deepEqual(intent("冰箱 預算 15000~25000 元"), { category: "refrigerator", minPrice: 15000, maxPrice: 25000 });
  assert.deepEqual(intent("電視 兩萬到三萬元"), { category: "tv", minPrice: 20000, maxPrice: 30000 });
  assert.deepEqual(intent("咖啡機 1萬5"), { category: "coffee", maxPrice: 15000 });
  assert.deepEqual(intent("滑鼠 ２０００元以內"), { category: "mouse", maxPrice: 2000 });
  assert.deepEqual(intent("預算不限", { category: "washer", maxPrice: 50000 }), { category: "washer" });
});

test("全部分類可用原名；避免把滑鼠墊、螢幕燈誤判為滑鼠、螢幕", () => {
  for (const { id, label } of categories) assert.equal(intent(label).category, id, label);
  assert.equal(intent("螢幕支架").category, "monitorarm");
  assert.equal(intent("掃地機器人").category, "robot");
});

test("無法辨識、衝突與不支援的規格不捏造條件", () => {
  for (const value of [null, undefined, "", 45, {}, "不知道", "<p>隨便</p>"]) {
    const result = parse(value, { category: "tv" });
    assert.equal(result.recognized, false);
    assert.deepEqual(result.state, { category: "tv" });
    assert.ok(result.notices.length);
  }
  assert.ok(parse("冰箱和電視").notices.length);
  assert.ok(parse("洗脫烘 12 公斤").notices.length);
  assert.ok(parse("風扇噪音低於 30dB").notices.length);
  assert.equal(intent("我有兩隻貓，客廳12坪，預算一萬以内").maxPrice, 10000);
});

test("沒有加元或分隔符的金額也不縮小一萬倍", () => {
  for (const [value, expected] of [
    ["預算2萬的洗脫烘", 20000], ["電視 1.5 萬預算", 15000], ["兩萬五買全自動咖啡機", 25000],
    ["洗脫烘預算2萬不要小米", 20000], ["預算一萬八千五百的冰箱", 18500], ["兩千五的滑鼠", 2500],
    ["3萬的冰箱", 30000], ["預算三千", 3000], ["電視 4K，預算 2 萬元", 20000],
  ]) assert.equal(intent(value).maxPrice, expected, value);
  assert.deepEqual(intent("1萬到2萬之間的冰箱"), { category: "refrigerator", minPrice: 10000, maxPrice: 20000 });
  assert.deepEqual(intent("4K電視 65 吋"), { category: "tv", minInch: 65, maxInch: 65, terms: ["4K"] });
  assert.deepEqual(intent("預算兩萬的三星電視"), { category: "tv", maxPrice: 20000, brand: "Samsung" });
  assert.deepEqual(intent("預算兩萬三星電視"), { category: "tv", maxPrice: 20000, brand: "Samsung" });
});

test("避免誤用安裝空間、偏好與型號", () => {
  assert.deepEqual(intent("深度 62 公分是含水管的總空間", { maxDepth: 62 }), { spaceDepth: 62 });
  assert.deepEqual(intent("我想買 TWD-T33B135UWTA(WS)"), { category: "washerdryer", terms: ["TWD-T33B135UWTA(WS)"] });
  assert.deepEqual(intent("咖啡機，想喝拿鐵，不能接受手動打奶泡"), { category: "coffee", milk: "auto" });
  assert.deepEqual(intent("全自動，機寬25公分內，兩萬五，喜歡喝拿鐵"), { category: "coffee", coffeeType: "全自動", maxWidth: 25, maxPrice: 25000 });
  assert.equal(intent("全自動洗衣機，最好省電，一定要有基本安裝").installation, "required");
  assert.equal(intent("機身寬70公分，安裝空間深度80公分").spaceDepth, 80);
  assert.equal(intent("電視 65寸 4k").maxInch, 65);
  assert.equal(intent("咖啡機，不要手動奶泡").milk, "auto");
  assert.equal(intent("冰箱 400 公升以下").minCapacity, undefined);
  assert.equal(intent("冰箱 機身寬至少 70 公分").maxWidth, undefined);
});

test("簡短追問只在已知品類下補入，不把總空間偷換成機身限制", () => {
  const washer = { category: "washerdryer", minWash: 12 };
  const dryer = intent("8 公斤", washer);
  assert.deepEqual(dryer, { ...washer, minDry: 8 });
  const size = intent("62 公分", dryer);
  assert.deepEqual(size, { ...dryer, maxDepth: 62 });
  assert.deepEqual(intent("不是機深，是62公分總空間", size), { ...dryer, spaceDepth: 62 });
  assert.equal(intent("62 公分").maxDepth, undefined);
  assert.deepEqual(intent("不要晚上很吵的電風扇"), { category: "fan", preferences: ["安靜"] });
  assert.deepEqual(intent("冰箱三萬不要含安裝"), { category: "refrigerator", maxPrice: 30000 });
  assert.deepEqual(intent("冰箱 500 公升，不超過 20k"), { category: "refrigerator", minCapacity: 500, maxPrice: 20000 });
  assert.deepEqual(intent("BD-SZ150KJR"), { category: "washerdryer", terms: ["BD-SZ150KJR"] });
  assert.deepEqual(intent("洗脫烘，預算7300元"), { category: "washerdryer", maxPrice: 7300 });
  assert.deepEqual(intent("不需要自動奶泡", { category: "coffee", milk: "auto" }), { category: "coffee" });
  assert.deepEqual(intent("不要自動奶泡", { category: "coffee", milk: "auto" }), { category: "coffee", milk: "manual" });
});

test("未標單位、口語放寬、品牌從缺與解除既有限制", () => {
  const { state, notices } = parse("洗脫烘，洗衣至少12，乾衣8，機身深度最多 62");
  assert.deepEqual(state, { category: "washerdryer", minWash: 12, minDry: 8, maxDepth: 62 });
  assert.ok(notices.length);
  assert.equal(intent("機身深度放寬到 65 公分", state).maxDepth, 65);
  assert.equal(intent("洗衣機 10 公斤").minWash, 10);
  assert.equal(intent("烘衣機 8 kg").minDry, 8);
  assert.deepEqual(intent("三星咖啡機"), { category: "coffee", brand: "Samsung" });
  assert.deepEqual(intent("品牌不限", { brand: "Xiaomi", excludeBrands: ["Samsung"] }), {});
  assert.equal(intent("洗脫烘不超過兩萬，烘至少八公斤").minDry, 8);
  assert.equal(intent("咖啡機機身寬25公分內，預算兩萬五，奶泡自動更好").preferences[0], "自動奶泡");
  assert.equal(intent("預算4千的風扇").maxPrice, 4000);
  assert.equal(intent("電視至少65吋").minInch, 65);
  assert.equal(intent("預算4k的風扇").maxPrice, 4000);
  assert.equal(intent("預算2萬元，只要三星，排除LG").brand, "Samsung");
  assert.equal(intent("不要三星", { brand: "Samsung" }).brand, undefined);
  assert.equal(intent("最低至少 5000 元").minPrice, 5000);
});

test("追加預算不能把增量當總價，英吋變更不影響已確認條件", () => {
  const tv = { category: "tv", maxPrice: 20000, minInch: 55, maxInch: 55 };
  assert.deepEqual(intent("預算再多五千元", tv), { ...tv, maxPrice: 25000 });
  assert.deepEqual(intent("預算減少 3000 元", tv), { ...tv, maxPrice: 17000 });
  assert.deepEqual(intent("預算增加到 3 萬元", tv), { ...tv, maxPrice: 30000 });
  assert.deepEqual(intent("預算縮到 1 萬 5 千元，放寬到 65 吋", tv), { ...tv, maxPrice: 15000, minInch: 65, maxInch: 65 });
  assert.deepEqual(intent("加五千元", { category: "tv" }), { category: "tv" });
  assert.equal(intent("3.5 萬元以內 55 吋 4K 電視").maxPrice, 35000);
  assert.ok(parse("請找美金300元的電視").notices.length);
  assert.ok(parse("請找美金300元的電視").state.maxPrice === undefined);
  assert.equal(intent("機深最多 65 公分", { category: "washerdryer", maxWidth: 60 }).maxDepth, 65);
  assert.equal(intent("想找咖啡機，預算 2 萬元，不用手動打奶泡").milk, "auto");
  assert.equal(intent("只看台灣，不需要安裝", { channel: "global", installation: "required" }).channel, "tw");
});

test("不把未支援的容量上限與範圍反向轉為下限", () => {
  for (const text of ["冰箱不要超過400公升", "冰箱最多320L", "洗衣機 8-12 公斤", "烘衣機至多 10kg", "洗衣機 8 到 10 公斤"]) {
    const { notices, state } = parse(text);
    assert.ok(notices.length, text);
    assert.deepEqual(Object.keys(state), ["category"]);
  }
  assert.deepEqual(intent("電視 55 到 65 吋"), { category: "tv", minInch: 55, maxInch: 65 });
  assert.deepEqual(intent("電視 55 吋～65 吋"), { category: "tv", minInch: 55, maxInch: 65 });
  assert.deepEqual(intent("電視不超過55吋"), { category: "tv", maxInch: 55 });
});

test("螢幕解析度不當成預算，自然語序的洗衣機洗脫烘為單一品類", () => {
  assert.deepEqual(intent("27 吋 2K 螢幕"), { category: "monitor", minInch: 27, maxInch: 27, terms: ["2K"] });
  assert.deepEqual(intent("洗衣機洗脫烘預算2萬元"), { category: "washerdryer", maxPrice: 20000 });
  assert.equal(intent("洗脫烘洗衣機").category, "washerdryer");
  assert.equal(intent("預算 2K 以內的滑鼠").maxPrice, 2000);
  assert.equal(intent("洗脫烘洗12烘8深62cm").minDry, 8);
  assert.ok(parse("洗衣機和洗脫烘").notices.length);
});

test("多輪修改解析度沿用其他條件，咖啡機可用單字回答奶泡偏好", () => {
  const first = intent("65吋 4K OLED 電視");
  assert.deepEqual(intent("改為8K", first), { ...first, terms: ["OLED", "8K"] });
  assert.deepEqual(first.terms, ["4K", "OLED"]);
  assert.deepEqual(intent("手動", { category: "coffee" }), { category: "coffee", milk: "manual" });
  assert.deepEqual(intent("自動", { category: "coffee" }), { category: "coffee", milk: "auto" });
  assert.equal(intent("全自動咖啡機").milk, undefined);
});

test("低於與不低於的上下限不反轉", () => {
  assert.equal(intent("冰箱容量低於500L").minCapacity, undefined);
  assert.equal(intent("冰箱容量不低於500L").minCapacity, 500);
  assert.deepEqual(intent("電視不小於55吋"), { category: "tv", minInch: 55 });
  assert.deepEqual(intent("電視最少55吋"), { category: "tv", minInch: 55 });
});

test("可用文字移除指定尺寸，保留其他條件", () => {
  const old = { category: "refrigerator", minCapacity: 400, maxDepth: 65, maxWidth: 70, maxPrice: 35000 };
  const expected = { ...old };
  delete expected.maxWidth;
  assert.deepEqual(intent("取消寬度限制", old), expected);
  delete expected.maxDepth;
  assert.deepEqual(intent("不要限制深度", intent("機寬不限", old)), expected);
  assert.deepEqual(intent("深度不限，預算改成三萬元", { ...old, spaceDepth: 65 }),
    { ...expected, maxWidth: 70, maxPrice: 30000 });
});
