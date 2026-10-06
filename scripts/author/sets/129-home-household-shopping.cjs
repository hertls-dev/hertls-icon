// Set 129: Home — Household Shopping, Property & Residence Management, Parking & Garage, Moving,
// Waste & Recycling, Household Inventory, Maintenance, Home Services, Pest Control, Seasonal Home,
// Home Weather, Common Home Objects (home-icon-library §49–§60).
// "<thing>-home" names mostly pair an existing drawing with a small house glyph in the badge zone;
// synonyms and look-alikes are aliases.
const kit = require("../home-kit.cjs")();
const { P, H, mk, rp, T, ell, tfAll, head, look, badge, slash, alias, defs, aliases, bands } = kit;

/** A def used only as a badge base; it is not published itself. */
const draft = (stroke, o = {}) => {
  const d = mk("__draft", [], stroke, o);
  defs.pop();
  return d;
};

// ---------- badge-zone glyphs, drawn around (18, 18) ----------
const ray = (a, r0, r1, cx = 18, cy = 18) => {
  const c = Math.cos((a * Math.PI) / 180);
  const s = Math.sin((a * Math.PI) / 180);
  const f = (n) => Math.round(n * 100) / 100;
  return P.line(f(cx + c * r0), f(cy + s * r0), f(cx + c * r1), f(cy + s * r1));
};
const G = {
  house: [P.d("M14.5 18.25 18 15l3.5 3.25v3.25h-7Z")],
  bag: [P.rect(15, 16.75, 6, 4.75, 1), P.d("M16.5 16.75V16a1.5 1.5 0 0 1 3 0v.75")],
  cart: [P.poly([[14.25, 14.75], [15.5, 14.75], [16.5, 19.25], [20.5, 19.25], [21.5, 16.25], [15.75, 16.25]]), P.dot(17, 21.25, 0.6), P.dot(20, 21.25, 0.6)],
  box: [P.rect(14.75, 15.25, 6.5, 6.25, 1), P.line(18, 15.25, 18, 17.75)],
  apple: [P.d("M18 16.5c-1-.75-3.25-.5-3.25 2s1.5 3.25 2.25 3c.5-.2.75-.2 1 0 .75.25 2.25-.5 2.25-3s-2.25-2.75-3.25-2Z"), P.line(18, 16.5, 19, 14.75)],
  leaf: [P.d("M15 21.25c0-4 2.5-6.75 6.5-6.75 0 4-2.5 6.75-6.5 6.75Z"), P.line(15, 21.25, 18.25, 18)],
  sun: [P.circle(18, 18, 1.75), ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => ray(a, 3.25, 4.25))],
  snow: [90, 30, -30].map((a) => ray(a, -4, 4)),
  flower: [P.circle(18, 18, 1), P.circle(18, 15.5, 1.25), P.circle(20.5, 18, 1.25), P.circle(18, 20.5, 1.25), P.circle(15.5, 18, 1.25)],
  key: [P.circle(16, 18, 1.75), P.line(17.75, 18, 21.5, 18), P.line(20.5, 18, 20.5, 20)],
  wrench: [P.d("M19.5 13.75a2.75 2.75 0 1 0 2.75 2.75"), P.line(17.5, 18.5, 14.75, 21.25)],
  coin: [P.circle(18, 18, 3.5), P.line(18, 16.25, 18, 19.75)],
  repeat: [
    P.d("M14.75 18v-.5a2 2 0 0 1 2-2h4.25"),
    P.poly([[19.5, 14], [21, 15.5], [19.5, 17]]),
    P.d("M21.25 18v.5a2 2 0 0 1-2 2H15"),
    P.poly([[16.5, 19], [15, 20.5], [16.5, 22]]),
  ],
  list: [P.line(15, 15.5, 21, 15.5), P.line(15, 18, 21, 18), P.line(15, 20.5, 18.75, 20.5)],
  pin: [P.d("M18 21.5s3-2.5 3-5a3 3 0 0 0-6 0c0 2.5 3 5 3 5Z"), P.dot(18, 16.5, 0.5)],
  sparkle: [P.d("M18 14.25c.4 2.4 1.35 3.35 3.75 3.75-2.4.4-3.35 1.35-3.75 3.75-.4-2.4-1.35-3.35-3.75-3.75 2.4-.4 3.35-1.35 3.75-3.75Z")],
  bolt: [P.poly([[18.75, 14.25], [15.5, 18.5], [18.25, 18.5], [17.25, 21.75], [20.5, 17.5], [17.75, 17.5]], true)],
  down: [P.line(18, 14.5, 18, 21), P.poly([[15.5, 18.75], [18, 21.25], [20.5, 18.75]])],
  right: [P.line(14.5, 18, 21, 18), P.poly([[18.75, 15.5], [21.25, 18], [18.75, 20.5]])],
  cloud: [P.d("M16.25 21h3.75a2 2 0 0 0 .25-4 2.75 2.75 0 0 0-5.25-.5 2.25 2.25 0 0 0 1.25 4.5Z")],
  paw: [P.circle(18, 19.75, 1.75), P.dot(15.25, 16.75, 0.9), P.dot(17.25, 15, 0.9), P.dot(19.5, 15, 0.9), P.dot(21, 16.75, 0.9)],
  bottle: [P.rect(16, 16.5, 4, 5, 1.25), P.d("M16.75 16.5v-.5l.75-1.25h1l.75 1.25v.5")],
  spray: [P.rect(15.5, 17.25, 4.5, 4.5, 1), P.poly([[16.5, 17.25], [16.5, 15.25], [19.5, 15.25], [21, 16.25]])],
  broom: [P.line(21, 14.25, 18.5, 16.75), P.poly([[16.75, 16], [19.25, 18.5], [17, 21.5], [14.25, 18.75]], true)],
  brush: [P.rect(15.5, 14.5, 5, 3.25, 1), P.line(18, 17.75, 18, 21.5)],
  saw: [P.poly([[14.5, 21], [21.5, 15.25], [21.5, 21]], true)],
  toolbox: [P.rect(14.5, 16.75, 7, 4.75, 1), P.d("M16.5 16.75v-1.5h3v1.5"), P.line(14.5, 18.75, 21.5, 18.75)],
  P: [P.d("M16.25 21.5v-7h2.5a2.25 2.25 0 0 1 0 4.5h-2.5")],
  waves: [P.dot(15, 21, 0.6), P.d("M15 18a3 3 0 0 1 3 3"), P.d("M15 14.75a6.25 6.25 0 0 1 6.25 6.25")],
  bunting: [P.line(14.25, 15, 21.75, 15), P.poly([[14.75, 15], [16, 18.25], [17.25, 15]]), P.poly([[18.75, 15], [20, 18.25], [21.25, 15]])],
  bug: [P.rect(16, 15.75, 4, 5.75, 2), P.line(14.5, 17.5, 16, 18), P.line(21.5, 17.5, 20, 18), P.line(14.5, 20.5, 16, 19.75), P.line(21.5, 20.5, 20, 19.75)],
  paper: [P.d("M15.5 14.5H19l2 2v5h-5.5Z")],
  plastic: [P.d("M16.5 21.5h3v-4.25l-.75-1v-1.5h-1.5v1.5l-.75 1Z")],
  glass: [P.d("M15.75 14.5h4.5c0 2-1 3.25-2.25 3.25s-2.25-1.25-2.25-3.25Z"), P.line(18, 17.75, 18, 21), P.line(16.25, 21.25, 19.75, 21.25)],
  can: [P.rect(15.75, 14.75, 4.5, 6.75, 1), P.line(15.75, 16.75, 20.25, 16.75)],
  battery: [P.rect(15.75, 15.75, 4.5, 5.75, 1), P.line(17.25, 14.5, 18.75, 14.5)],
  drill: [P.rect(14.5, 15, 5, 3, 1), P.line(19.5, 16.5, 21.5, 16.5), P.line(16, 18, 15.5, 21.5)],
  hot: [P.d("M16.75 18.75V15.5a1.25 1.25 0 0 1 2.5 0v3.25a2 2 0 1 1-2.5 0Z"), P.line(21, 15, 21.75, 15)],
};

// ---------- shared drawings (badge bases) ----------
const home = look("home");
const sofa = draft(
  [
    P.d("M5.5 11.5V8.5A2.5 2.5 0 0 1 8 6h8a2.5 2.5 0 0 1 2.5 2.5v3"),
    P.d("M3 13.5a2 2 0 0 1 4 0v.75h10v-.75a2 2 0 0 1 4 0V18.5H3Z"),
    P.line(5, 18.5, 5, 20.5),
    P.line(19, 18.5, 19, 20.5),
  ],
  { sec: (h) => h.areaD("M3 13.5a2 2 0 0 1 4 0v.75h10v-.75a2 2 0 0 1 4 0V18.5H3Z") },
);
const washer = (() => {
  const body = P.rect(4.5, 2.5, 15, 19, 2.5);
  const line = P.line(4.5, 7, 19.5, 7);
  const drum = P.circle(12, 14.25, 4.25);
  return draft([body, line, drum, P.dot(8, 4.75, 0.6)], { solid: [body], knock: [line, drum] });
})();
const lamp = (() => {
  const shade = rp([[8, 3], [16, 3], [18.5, 10.5], [5.5, 10.5]], 0.75);
  return draft([shade, P.line(12, 10.5, 12, 19.5), P.line(8, 20.5, 16, 20.5)], { solid: [shade] });
})();
const CAR_BODY = "M3.5 17.5v-4.25l2-5.25A2 2 0 0 1 7.4 6.75h9.2a2 2 0 0 1 1.9 1.25l2 5.25v4.25Z";
const car = (() => {
  const body = P.d(CAR_BODY);
  const glass = P.line(6, 12, 18, 12);
  const lights = [P.dot(7, 14.75, 0.75), P.dot(17, 14.75, 0.75)];
  const wheels = [P.line(6.25, 17.5, 6.25, 20), P.line(17.75, 17.5, 17.75, 20)];
  return draft([body, glass, ...lights, ...wheels], {
    fill: (h) => h.union(h.sub(h.union(h.area(body), h.band(body, 2.5)), h.band(glass, 1.5), h.disc(7, 14.75, 1.1), h.disc(17, 14.75, 1.1)), bands(h, wheels)),
    sec: (h) => h.area(body),
  });
})();
const worker = (() => {
  const shoulders = P.d("M4.5 21v-1.25A5.75 5.75 0 0 1 10.25 14h3.5a5.75 5.75 0 0 1 5.75 5.75V21");
  const face = P.d("M8.75 8a3.25 3.25 0 1 0 6.5 0");
  const hat = P.d("M8 7.5a4 4 0 0 1 8 0Z");
  const brim = P.line(6.5, 7.75, 17.5, 7.75);
  return { stroke: [shoulders, face, hat, brim], o: { solid: [hat], sec: (h) => h.union(h.areaD("M4.5 21v-1.25A5.75 5.75 0 0 1 10.25 14h3.5a5.75 5.75 0 0 1 5.75 5.75V21Z"), h.areaD("M8 7.5a4 4 0 0 1 8 0Z")) } };
})();
const user = look("user");
const pkg = look("package");
const truck = look("truck");
const calendar = look("calendar");

// =====================================================================
// §49 Household Shopping
// =====================================================================
badge(home, G.cart, { name: "shopping-home", tags: ["home shopping", "shop for home", "household purchase", "家居购物", "居家购物", "家庭采购"] });
badge(look("cart"), G.house, { name: "shopping-cart-home", tags: ["home cart", "household cart", "shopping cart", "家居购物车", "购物车", "家庭采购"] });
badge(look("shopping-bag"), G.house, { name: "shopping-bag-home", tags: ["home shopping bag", "household bag", "shopping bag", "家居购物袋", "购物袋", "家庭采购"] });
{
  const bag = P.d("M5 9.5h14l-1.25 10.5a1.5 1.5 0 0 1-1.5 1.5H7.75a1.5 1.5 0 0 1-1.5-1.5Z");
  const bread = T("M9 9.5V4.75a1.75 1.75 0 0 1 3.5 0V9.5", { r: -15, at: [10.75, 9.5] });
  const leaf = P.d("M14 9.5c0-3 1.5-5 4.5-5.5.25 3-1.5 5-4.5 5.5Z");
  mk("grocery", ["grocery", "groceries", "food shopping", "杂货", "食品杂货", "买菜"], [bag, bread, leaf], { solid: [bag], sep: [] });
  alias("grocery", "grocery-bag");
}
badge(look("checklist"), G.apple, { name: "grocery-list", tags: ["grocery list", "food list", "market list", "购物清单", "买菜清单", "食材清单"] });
{
  const roll = P.rect(3.5, 9, 8, 12, 2);
  const core = P.circle(7.5, 9, 1.5);
  const bottle = P.d("M14 21.5h6.5v-9l-1.5-2.5V6.5h-3.5V10L14 12.5Z");
  const cap = P.line(15, 4, 18.5, 4);
  mk("household-supplies", ["household supplies", "daily necessities", "home essentials", "家居用品", "日用品", "生活用品"], [roll, core, bottle, cap], {
    solid: [roll, bottle],
    knock: [core],
  });
}
const sprayBottle = (() => {
  const body = P.d("M7 21.5h8.5v-8l-2-3H9l-2 3Z");
  const head1 = rp([[8.5, 10.5], [8.5, 6], [15, 6], [17.5, 8]], 0.5);
  const trigger = P.line(15, 6, 15, 9.5);
  const mist = [P.dot(19.5, 5, 0.6), P.dot(21, 7, 0.6), P.dot(19.5, 9, 0.6)];
  return [body, head1, trigger, ...mist];
})();
mk("cleaning-supplies", ["cleaning supplies", "spray bottle", "detergent", "清洁用品", "清洁剂", "喷壶"], sprayBottle, { solid: [sprayBottle[0]] });
{
  const spoon = [P.d("M7 2.5c1.75 0 3 1.75 3 4s-1.25 3.5-3 3.5-3-1.25-3-3.5 1.25-4 3-4Z"), P.line(7, 10, 7, 21.5)];
  const spat = [P.rect(14, 2.5, 6, 7, 1.5), P.line(17, 9.5, 17, 21.5), P.line(16, 5, 16, 7), P.line(18, 5, 18, 7)];
  mk("kitchen-supplies", ["kitchen supplies", "utensils", "kitchenware", "厨房用品", "厨具", "锅铲"], [...spoon, ...spat], { solid: [spoon[0], spat[0]], knock: spat.slice(2) });
}
{
  const bottle = P.rect(4, 9.5, 8, 12, 2);
  const pump = P.poly([[8, 9.5], [8, 6], [5, 6]]);
  const neck = P.line(6.5, 4, 10, 4);
  const soap = P.rect(13.5, 15, 7.5, 6.5, 2);
  const bub = [P.circle(16, 10.5, 1.5), P.circle(19.5, 8.25, 1)];
  mk("bathroom-supplies", ["bathroom supplies", "toiletries", "soap", "卫浴用品", "洗漱用品", "洗护用品"], [bottle, pump, soap, ...bub], { solid: [bottle, soap] });
}
{
  const bowl = P.d("M3 14h18l-2 5.5a1.5 1.5 0 0 1-1.4 1H6.4a1.5 1.5 0 0 1-1.4-1Z");
  const bone = P.d("M8.75 5.25a1.75 1.75 0 1 0-1.75 2.5 1.75 1.75 0 1 0 1.75 2.5h6.5a1.75 1.75 0 1 0 1.75-2.5 1.75 1.75 0 1 0-1.75-2.5Z");
  mk("pet-supplies", ["pet supplies", "pet bowl", "pet food", "宠物用品", "宠物食盆", "宠物粮"], [bowl, bone], { solid: [bowl, bone] });
}
{
  const body = P.rect(7.5, 9, 9, 12.5, 2.5);
  const neck = P.rect(8.5, 6.5, 7, 2.5, 0.75);
  const nipple = P.d("M10.5 6.5c0-2 .5-3.5 1.5-3.5s1.5 1.5 1.5 3.5");
  const marks = [P.line(7.5, 13, 10, 13), P.line(7.5, 16.5, 10, 16.5)];
  mk("baby-supplies", ["baby supplies", "baby bottle", "infant care", "母婴用品", "婴儿用品", "奶瓶"], [body, neck, nipple, ...marks], { solid: [body, neck], knock: marks });
}
badge(sofa, G.bag, { name: "furniture-shopping", tags: ["furniture shopping", "buy furniture", "furniture store", "家具购物", "买家具", "家具商城"] });
badge(washer, G.bag, { name: "appliance-shopping", tags: ["appliance shopping", "buy appliances", "electronics store", "家电购物", "买家电", "家电商城"] });
badge(lamp, G.bag, { name: "decor-shopping", tags: ["decor shopping", "home decor", "buy decorations", "家饰购物", "软装选购", "装饰品"] });
badge(home, G.box, { name: "delivery-home", tags: ["home delivery", "deliver to door", "doorstep delivery", "送货上门", "配送到家", "到家配送"] });
badge(pkg, G.house, { name: "package-home", tags: ["home package", "parcel", "home parcel", "家庭包裹", "包裹", "快递"] });
alias("package-home", "parcel-home");
badge(home, G.repeat, { name: "subscription-home", tags: ["home subscription", "recurring order", "auto delivery", "家庭订阅", "周期购", "定期配送"] });
badge(pkg, G.repeat, { name: "replenish", tags: ["replenish", "restock", "refill", "补货", "补充", "囤货"] });
{
  const shelves = [P.line(3, 9, 21, 9), P.line(3, 16, 21, 16)];
  const sides = [P.line(4, 3, 4, 21.5), P.line(20, 3, 20, 21.5)];
  const item = P.rect(7, 11, 4, 5, 1);
  mk("low-stock-home", ["low stock", "running low", "out of stock soon", "库存不足", "库存告急", "缺货"], [...shelves, ...sides, item], { solid: [item] });
}

// =====================================================================
// §50 Property & Residence Management
// =====================================================================
badge(look("building-2"), G.key, { name: "property-management", tags: ["property management", "real estate", "landlord", "物业管理", "房产管理", "物业"] });
alias("file-contract", "lease");
badge(home, G.coin, { name: "rent-payment", tags: ["rent payment", "pay rent", "rental fee", "交房租", "租金支付", "房租"] });
badge(look("clipboard"), G.wrench, { name: "maintenance-request", tags: ["maintenance request", "maintenance ticket", "upkeep request", "保养申请", "维护申请", "报修"] });
badge(look("hammer"), "plus", { name: "repair-request", tags: ["repair request", "fix request", "report repair", "报修", "维修申请", "维修工单"] });
const bell = (() => {
  const dome = P.d("M4.5 16.5a7.5 7.5 0 0 1 15 0Z");
  const base = P.line(3, 19.5, 21, 19.5);
  const knob = [P.line(12, 9, 12, 6.5), P.line(10.5, 5.75, 13.5, 5.75)];
  return mk("concierge", ["concierge", "service bell", "front desk", "礼宾服务", "服务铃", "前台"], [dome, base, ...knob], { solid: [dome] });
})();
badge(bell, "plus", { name: "service-request", tags: ["service request", "request service", "call service", "服务申请", "服务请求", "呼叫服务"] });
badge(look("clipboard-list"), G.wrench, { name: "work-order-home", tags: ["work order", "job ticket", "repair order", "维修工单", "工单", "派单"] });
alias("accreditation", "visitor-pass");
{
  const card = P.rect(3, 8, 14, 13, 2);
  const chip = P.rect(6, 11.5, 4, 3, 0.75);
  const waves = [P.d("M17.5 6.5a4 4 0 0 1 3 3"), P.d("M17.5 3a7.5 7.5 0 0 1 4.5 4.5")];
  mk("access-card", ["access card", "key card", "door card", "门禁卡", "房卡", "感应卡"], [card, chip, ...waves], { solid: [card], knock: [chip] });
}
badge(look("parking"), G.house, { name: "parking-home", tags: ["home parking", "residential parking", "private parking", "小区停车", "住宅停车", "家庭车位"] });
{
  const bay = P.poly([[4, 3], [4, 21], [20, 21], [20, 3]]);
  const p = P.d("M9.5 17V7h3.25a3 3 0 0 1 0 6H9.5");
  mk("parking-space", ["parking space", "parking spot", "parking bay", "停车位", "车位", "泊位"], [bay, p], { sec: (h) => h.areaD("M4 3h16v18H4Z") });
}
badge(look("building"), "settings", { name: "building-management", tags: ["building management", "facility management", "property operations", "楼宇管理", "物业运营", "楼宇"] });
{
  const h0 = head(12, 5.5, 2.25);
  const body = P.d("M7.5 13a4.5 4.5 0 0 1 9 0");
  const desk = P.rect(2.5, 13, 19, 8.5, 1.5);
  const top = P.line(2.5, 16, 21.5, 16);
  mk("reception-home", ["reception", "front desk", "lobby desk", "前台接待", "接待处", "大堂前台"], [h0, body, desk, top], { solid: [desk, h0], knock: [top] });
}
{
  const frame = P.rect(3, 3, 18, 18, 2);
  const cells = [P.line(3, 9, 21, 9), P.line(3, 15, 21, 15), P.line(12, 3, 12, 21)];
  const handles = [P.line(8, 6, 9.5, 6), P.line(14.5, 6, 16, 6), P.line(8, 12, 9.5, 12), P.line(14.5, 18, 16, 18), P.line(8, 18, 9.5, 18)];
  const box = P.rect(14.5, 10.5, 4, 3, 0.5);
  mk("parcel-room", ["parcel room", "parcel locker", "package locker", "快递柜", "包裹间", "智能柜"], [frame, ...cells, ...handles, box], {
    solid: [frame],
    knock: [...cells, ...handles, box],
  });
}
{
  const frame = P.rect(2.5, 4, 19, 16, 2);
  const slots = [P.line(2.5, 12, 21.5, 12), P.line(9, 4, 9, 20), P.line(15, 4, 15, 20)];
  const env = [P.rect(10.5, 13.5, 3, 2.5, 0.25)];
  mk("mailroom", ["mailroom", "mailboxes", "post room", "收发室", "信报箱", "邮件室"], [frame, ...slots, ...env], { solid: [frame], knock: [...slots, ...env] });
}
badge(look("building"), "star", { name: "amenity", tags: ["amenity", "community amenity", "shared facility", "配套设施", "社区配套", "公共设施"] });
{
  const pool = [P.d("M7 3.5v12"), P.d("M14 3.5v12"), P.line(7, 7.5, 14, 7.5), P.line(7, 11.5, 14, 11.5), P.d("M7 3.5a2 2 0 0 0-2-2"), P.d("M14 3.5a2 2 0 0 0-2-2")];
  const wv = [kit.water(17.5, 2.5, 21.5, 1.1, 4.75), kit.water(21, 2.5, 21.5, 1.1, 4.75)];
  mk("facility", ["facility", "swimming pool", "community facility", "设施", "泳池", "公共设施"], [P.line(7, 3.5, 7, 15.5), P.line(14, 3.5, 14, 15.5), pool[2], pool[3], ...wv], {
    sec: (h) => h.areaD("M2.5 17.5h19v4h-19Z"),
  });
}
badge(look("building"), "check", { name: "facility-booking", tags: ["facility booking", "reserve facility", "book amenity", "设施预约", "场地预订", "预约"] });
{
  const bubble = P.d("M4 6a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 6v8a2.5 2.5 0 0 1-2.5 2.5H10L5.5 20v-3.5H6.5A2.5 2.5 0 0 1 4 14Z");
  const mark = [P.line(12, 6.75, 12, 10.5), P.dot(12, 13.25, 0.6)];
  mk("complaint-home", ["complaint", "feedback", "report issue", "投诉", "意见反馈", "物业投诉"], [bubble, ...mark], { solid: [bubble], knock: mark });
}
{
  const board = P.rect(3, 4.5, 18, 14, 2);
  const pinD = P.circle(12, 4.5, 1.75);
  const lines = [P.line(7, 10, 17, 10), P.line(7, 13.5, 14, 13.5)];
  const legs = [P.line(6.5, 18.5, 5.5, 21.5), P.line(17.5, 18.5, 18.5, 21.5)];
  mk("notice-home", ["notice", "notice board", "bulletin", "通知", "公告栏", "布告"], [board, pinD, ...lines, ...legs], { solid: [board], knock: [...lines, pinD], kw: 1.5 });
}
badge(look("megaphone"), G.house, { name: "announcement-home", tags: ["announcement", "community notice", "broadcast", "公告", "社区公告", "物业通知"] });

// =====================================================================
// §51 Parking & Garage
// =====================================================================
badge(car, G.house, { name: "car-home", tags: ["home car", "family car", "my car", "家用车", "私家车", "汽车"] });
{
  const roof = P.d("M2.5 21.5V9.5L12 3l9.5 6.5v12");
  const door = P.rect(6, 11, 12, 10.5, 1);
  const slats = [P.line(6, 14.5, 18, 14.5), P.line(6, 18, 18, 18)];
  mk("car-garage", ["garage", "car garage", "carport", "车库", "汽车车库", "车房"], [roof, door, ...slats], { solid: [door], knock: slats });
}
badge(look("bicycle"), G.house, { name: "bicycle-storage", tags: ["bicycle storage", "bike shed", "bike parking", "自行车存放", "单车棚", "自行车位"] });
{
  const wheels = [P.circle(6, 16.5, 3.25), P.circle(18, 16.5, 3.25)];
  const frame = [P.poly([[6, 16.5], [10, 11], [15, 11], [18, 16.5]]), P.poly([[12.5, 11], [11, 16.5], [14.5, 16.5]])];
  const bar = P.poly([[15, 11], [14, 7.5], [16.5, 7.5]]);
  const seat = P.line(8, 10, 11.5, 10);
  const base = draft([...wheels, ...frame, bar, seat]);
  badge(base, G.P, { name: "motorcycle-parking", tags: ["motorcycle parking", "scooter parking", "moto bay", "摩托车停车", "电动车停放", "摩托车位"] });
}
const barrier = (() => {
  const post = P.rect(3, 9, 4.5, 12.5, 1.25);
  const arm = P.rect(7.5, 9.5, 14, 3, 1.5);
  const stripes = [P.line(11, 9.5, 12.5, 12.5), P.line(15.5, 9.5, 17, 12.5)];
  return mk("gate-parking", ["parking gate", "boom barrier", "car park barrier", "停车道闸", "道闸", "停车场闸机"], [post, arm, ...stripes, P.line(2.5, 21.5, 8, 21.5)], {
    solid: [post, arm],
    knock: stripes,
  });
})();
badge(look("parking"), "lock", { name: "parking-lock", tags: ["parking lock", "space lock", "bay lock", "车位锁", "地锁", "停车锁"] });
badge(car, G.waves, { name: "parking-sensor", tags: ["parking sensor", "reverse sensor", "proximity sensor", "倒车雷达", "车位传感器", "停车感应"] });
badge(barrier, "check", { name: "vehicle-access", tags: ["vehicle access", "car entry", "plate recognition", "车辆通行", "车辆门禁", "放行"] });
{
  const c = tfAll([P.d(CAR_BODY), P.line(6, 12, 18, 12), P.line(6.25, 17.5, 6.25, 20), P.line(17.75, 17.5, 17.75, 20)], { s: 0.8, at: [12, 21.5] });
  const drops = [5.5, 12, 18.5].map((x, i) => P.d(`M${x} ${i === 1 ? 2.5 : 3.5}c.75 1 1.25 1.75 1.25 2.5a1.25 1.25 0 0 1-2.5 0c0-.75.5-1.5 1.25-2.5Z`));
  mk("car-wash-home", ["car wash", "wash car", "home car wash", "洗车", "家庭洗车", "汽车清洗"], [...c, ...drops], {
    fill: (h) => h.union(h.sub(h.union(h.area(c[0]), h.band(c[0], 2.5)), h.band(c[1], 1.5)), bands(h, c.slice(2)), ...drops.map((d) => h.area(d))),
    sec: (h) => h.area(c[0]),
  });
}
badge(car, G.wrench, { name: "car-tools", tags: ["car tools", "car repair kit", "auto tools", "汽车工具", "车载工具", "修车工具"] });

// =====================================================================
// §52 Moving
// =====================================================================
alias("package", "cardboard-box", "moving-box");
alias("package-open", "open-box");
{
  const b = tfAll(pkg.stroke, { s: 0.78, at: [21, 12] });
  const speed = [P.line(2, 8.5, 6, 8.5), P.line(2, 12, 4.5, 12), P.line(2, 15.5, 6, 15.5)];
  mk("moving", ["moving", "move house", "relocation", "搬家", "乔迁", "搬迁"], [...b, ...speed], { sec: (h) => h.area(b[0]) });
}
badge(pkg, "check", { name: "packed-box", tags: ["packed box", "sealed box", "ready to move", "已打包", "封箱", "打包完成"] });
{
  const glass = P.d("M7 3h10c0 5-2 8-5 8s-5-3-5-8Z");
  const crack = P.poly([[11, 3], [12.5, 5.5], [11, 7]]);
  const stem = P.line(12, 11, 12, 19.5);
  const base = P.line(8, 20.5, 16, 20.5);
  mk("fragile", ["fragile", "handle with care", "breakable", "易碎", "小心轻放", "易碎品"], [glass, crack, stem, base], { solid: [glass], knock: [crack] });
}
const openBox = () => [P.d("M4 11h16v8.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"), P.line(4, 11, 2.5, 8), P.line(20, 11, 21.5, 8)];
{
  const b = openBox();
  const arrow = [P.line(12, 2.5, 12, 9), P.poly([[9.5, 6.5], [12, 9], [14.5, 6.5]])];
  mk("packing", ["packing", "pack", "box up", "打包", "装箱", "收拾行李"], [...b, ...arrow], { solid: [b[0]] });
}
{
  const b = openBox();
  const arrow = [P.line(12, 9, 12, 2.5), P.poly([[9.5, 5], [12, 2.5], [14.5, 5]])];
  mk("unpacking", ["unpacking", "unpack", "unbox", "拆包", "开箱", "整理物品"], [...b, ...arrow], { solid: [b[0]] });
}
alias("truck", "moving-truck");
{
  const deck = P.line(3, 17, 17, 17);
  const handle = P.d("M17 17V6.5a2 2 0 0 1 2-2h1.5");
  const wheels = [P.circle(6, 19.75, 1.75), P.circle(14, 19.75, 1.75)];
  const boxes = [P.rect(4, 10.5, 6, 6.5, 1), P.rect(10.5, 12, 5, 5, 1)];
  mk("trolley-moving", ["moving trolley", "platform cart", "flatbed trolley", "搬运推车", "平板车", "手推车"], [deck, handle, ...wheels, ...boxes], { solid: boxes });
}
{
  const frame = P.d("M6 2.5h1.5L12 18.5h8");
  const wheel = P.circle(10.5, 19.75, 2);
  const box = T("M11 7h7v7h-7Z", { r: -16, at: [14.5, 10.5] });
  mk("hand-truck", ["hand truck", "dolly", "sack truck", "手推车", "搬运车", "两轮推车"], [frame, wheel, box], { solid: [box], sep: [wheel] });
}
badge(sofa, G.right, { name: "furniture-moving", tags: ["furniture moving", "move furniture", "heavy lifting", "家具搬运", "搬家具", "大件搬运"] });
badge(truck, G.down, { name: "unloading", tags: ["unloading", "unload", "drop off", "卸货", "卸车", "到货"] });
badge(look("map-pin"), G.repeat, { name: "address-change", tags: ["address change", "new address", "update address", "地址变更", "更改地址", "迁址"] });
badge(home, G.sparkle, { name: "new-home", tags: ["new home", "housewarming", "move in", "新家", "乔迁新居", "入住"] });
badge(home, "clock", { name: "old-home", tags: ["old home", "previous home", "former address", "旧居", "老房子", "原住址"] });
{
  const bow = P.d("M3 9.5 8 5l5 4.5V15H3Z");
  const shaft = P.line(13, 12, 21.5, 12);
  const teeth = [P.line(18.5, 12, 18.5, 15), P.line(21, 12, 21, 14)];
  const hole = P.line(8, 11, 8, 12.5);
  mk("house-key", ["house key", "home key", "door key", "房屋钥匙", "家门钥匙", "钥匙"], [bow, shaft, ...teeth, hole], { solid: [bow], knock: [hole] });
  alias("house-key", "key-home");
}
{
  const hand = P.d("M2.5 15.5h3l3.25-1.5h4.5a1.5 1.5 0 0 1 0 3H10.5m2.75 0 5.25-2.5a1.6 1.6 0 0 1 2 2.25L15 21H8.5l-2-1h-4");
  const key = [P.circle(9.5, 6.5, 2.5), P.line(12, 6.5, 19, 6.5), P.line(17, 6.5, 17, 9), P.line(19, 6.5, 19, 8.5)];
  mk("handover", ["handover", "key handover", "hand over keys", "交房", "钥匙交接", "交接"], [hand, ...key], { sec: (h) => h.disc(9.5, 6.5, 2.5) });
}

// =====================================================================
// §53 Waste & Recycling
// =====================================================================
{
  const body = P.d("M5.5 8.5h13l-1 12a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1Z");
  const lid = P.rect(4.5, 4.5, 15, 3, 1.5);
  const pedal = P.line(2.5, 20, 5.5, 20);
  const knob = P.line(10.5, 4.5, 13.5, 4.5);
  mk("kitchen-bin", ["kitchen bin", "pedal bin", "trash can", "厨房垃圾桶", "脚踏垃圾桶", "垃圾桶"], [body, lid, pedal], { solid: [body, lid] });
}
{
  const body = P.d("M6.5 11h11l-1 9.5a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1Z");
  const dome = P.d("M6 10a6 6 0 0 1 12 0Z");
  const flap = P.line(8.5, 8, 15.5, 8);
  mk("bathroom-bin", ["bathroom bin", "small bin", "swing lid bin", "卫生间垃圾桶", "纸篓", "垃圾桶"], [body, dome, flap], { solid: [body, dome], knock: [flap] });
}
{
  const body = P.d("M5 8h12l-1.25 11.5h-9.5Z");
  const lid = P.line(3.5, 6, 18, 6);
  const handle = P.poly([[18, 6], [20, 6], [20, 9.5]]);
  const ribs = [P.line(9, 10, 9, 17), P.line(13, 10, 13, 17)];
  const wheel = P.circle(15.5, 20, 1.75);
  mk("outdoor-bin", ["outdoor bin", "wheelie bin", "garbage bin", "户外垃圾桶", "分类垃圾箱", "垃圾箱"], [body, lid, handle, ...ribs, wheel], {
    solid: [body],
    knock: ribs,
    sep: [wheel],
  });
}
const recycleBase = look("recycle");
const recycle = { ...recycleBase, stroke: tfAll(recycleBase.stroke, { dx: -0.25 }) };
badge(recycle, G.paper, { name: "paper-recycle", tags: ["paper recycling", "recycle paper", "cardboard", "纸类回收", "废纸回收", "可回收物"] });
badge(recycle, G.plastic, { name: "plastic-recycle", tags: ["plastic recycling", "recycle plastic", "bottles", "塑料回收", "塑料瓶回收", "可回收物"] });
badge(recycle, G.glass, { name: "glass-recycle", tags: ["glass recycling", "recycle glass", "bottles", "玻璃回收", "玻璃瓶回收", "可回收物"] });
badge(recycle, G.can, { name: "metal-recycle", tags: ["metal recycling", "recycle cans", "aluminum", "金属回收", "易拉罐回收", "可回收物"] });
badge(recycle, G.battery, { name: "battery-recycle", tags: ["battery recycling", "used batteries", "hazardous", "电池回收", "废电池", "有害垃圾"] });
const trash = look("trash");
badge(trash, G.bolt, { name: "e-waste", tags: ["e-waste", "electronic waste", "old devices", "电子垃圾", "电子废弃物", "废旧电器"] });
badge(trash, G.apple, { name: "food-waste", tags: ["food waste", "kitchen waste", "compost", "厨余垃圾", "湿垃圾", "食物垃圾"] });
{
  const drum = P.rect(5, 3, 14, 18.5, 2);
  const hoops = [P.line(5, 8.5, 19, 8.5), P.line(5, 16, 19, 16)];
  const base = draft([drum, ...hoops], { solid: [drum], knock: hoops });
  badge(base, "alert", { name: "hazardous-waste", tags: ["hazardous waste", "toxic waste", "chemical", "有害垃圾", "危险废物", "有毒物品"] });
}
{
  const bin = (x) => [P.d(`M${x} 9h5.5l-.75 11.5h-4Z`), P.line(x - 0.5, 7, x + 6, 7)];
  const bins = [...bin(2.25), ...bin(9.25), ...bin(16.25)];
  mk("waste-sort", ["waste sorting", "garbage sorting", "sort trash", "垃圾分类", "分类回收", "分类投放"], bins, { solid: [bins[0], bins[2], bins[4]] });
}
{
  const ring = P.circle(12, 12, 9);
  const leaf = P.d("M8 16c0-5 3-8 8-8 0 5-3 8-8 8Z");
  const vein = P.line(8, 16, 12.5, 11.5);
  mk("zero-waste", ["zero waste", "sustainable", "eco friendly", "零废弃", "零浪费", "环保生活"], [ring, leaf, vein], { solid: [leaf], knock: [vein] });
}
badge(home, G.leaf, { name: "eco-home", tags: ["eco home", "green home", "sustainable home", "节能家居", "绿色家居", "环保住宅"] });

// =====================================================================
// §54 Household Inventory
// =====================================================================
badge(look("clipboard-list"), G.house, { name: "inventory-home", tags: ["home inventory", "household stock", "stock list", "家庭库存", "库存清单", "家居盘点"] });
alias("inventory-home", "stock-home");
{
  const frame = P.rect(3, 2.5, 18, 19, 2);
  const shelf = P.line(3, 12, 21, 12);
  const jars = [P.rect(6, 6, 4, 6, 1), P.rect(12, 8, 5, 4, 1), P.rect(6.5, 15.5, 4.5, 6, 1)];
  const base = draft([frame, shelf, ...jars], { sec: (h) => h.area(frame) });
  badge(base, G.list, { name: "pantry-inventory", tags: ["pantry inventory", "pantry stock", "cupboard", "储物柜库存", "食品柜", "储藏室"] });
}
const fridge = (() => {
  const body = P.rect(5, 2.5, 14, 19, 2.5);
  const split = P.line(5, 9, 19, 9);
  const handles = [P.line(8, 5, 8, 6.5), P.line(8, 11.5, 8, 14.5)];
  return draft([body, split, ...handles], { solid: [body], knock: [split, ...handles] });
})();
badge(fridge, G.list, { name: "fridge-inventory", tags: ["fridge inventory", "fridge stock", "refrigerator", "冰箱库存", "冰箱清单", "冷藏"] });
{
  const body = P.rect(2.5, 8, 19, 13.5, 2);
  const lid = P.line(2.5, 11.5, 21.5, 11.5);
  const handle = P.line(9, 14.5, 13, 14.5);
  const base = draft([body, lid, handle], { solid: [body], knock: [lid, handle] });
  badge(base, G.list, { name: "freezer-inventory", tags: ["freezer inventory", "freezer stock", "chest freezer", "冷冻柜库存", "冰柜", "冷冻"] });
}
badge(pkg, G.list, { name: "supplies-inventory", tags: ["supplies inventory", "stock count", "supplies list", "用品库存", "物资清单", "盘点"] });
badge(pkg, "plus", { name: "item-add", tags: ["add item", "new item", "stock in", "添加物品", "入库", "新增物品"] });
badge(pkg, "minus", { name: "item-remove", tags: ["remove item", "use item", "stock out", "移除物品", "出库", "取用"] });
badge(pkg, "alert", { name: "item-low", tags: ["low item", "running out", "low stock", "物品不足", "快用完", "库存低"] });
badge(pkg, "clock", { name: "item-expired", tags: ["expired item", "out of date", "spoiled", "物品过期", "已过期", "临期"] });
badge(calendar, "alert", { name: "expiration-date", tags: ["expiration date", "expiry", "best before", "保质期", "到期日", "过期时间"] });
badge(look("checklist"), G.cart, { name: "shopping-list", tags: ["shopping list", "to buy", "purchase list", "购物清单", "采购清单", "待买"] });
alias("barcode", "barcode-home");
alias("tag", "label-home");
{
  const sides = [P.line(4, 3, 4, 21.5), P.line(20, 3, 20, 21.5)];
  const shelves = [P.line(4, 10, 20, 10), P.line(4, 17, 20, 17)];
  const boxes = [P.rect(6.5, 5, 5, 5, 1), P.rect(12.5, 12, 5, 5, 1)];
  const base = draft([...sides, ...shelves, ...boxes], { solid: boxes });
  badge(base, G.pin, { name: "storage-location", tags: ["storage location", "where stored", "shelf location", "存放位置", "收纳位置", "储物位置"] });
}
{
  const box = P.rect(2.5, 7, 19, 10, 5);
  const minus = P.line(5.75, 12, 8.75, 12);
  const plus = [P.line(15.25, 12, 18.25, 12), P.line(16.75, 10.5, 16.75, 13.5)];
  const one = P.poly([[11, 10.25], [12.5, 9.5], [12.5, 14.5]]);
  mk("quantity", ["quantity", "amount", "count stepper", "数量", "件数", "计数"], [box, minus, ...plus, one], { solid: [box], knock: [minus, ...plus, one] });
}
{
  const front = P.rect(9.5, 11, 12, 10.5, 2);
  const mid = P.d("M6 18V9.5a2 2 0 0 1 2-2h10");
  const back = P.d("M2.5 14.5V6a2 2 0 0 1 2-2h10");
  mk("batch-home", ["batch", "lot", "bulk", "批次", "批量", "成批"], [front, mid, back], { solid: [front] });
}

// =====================================================================
// §55 Maintenance
// =====================================================================
badge(calendar, G.wrench, { name: "maintenance-schedule", tags: ["maintenance schedule", "service plan", "upkeep calendar", "保养计划", "维护日程", "定期保养"] });
badge(look("shield"), G.wrench, { name: "preventive-maintenance", tags: ["preventive maintenance", "prevention", "protective care", "预防性维护", "预防保养", "定期检修"] });
badge(look("clipboard-check"), G.house, { name: "check-home", tags: ["home check", "home inspection", "check up", "家居检查", "房屋检查", "验房"] });
const filter = (() => {
  const frame = P.rect(4, 3, 16, 18, 2);
  const pleat = P.poly([[7, 6], [9.5, 18], [12, 6], [14.5, 18], [17, 6]]);
  return draft([frame, pleat], { solid: [frame], knock: [pleat] });
})();
badge(filter, G.repeat, { name: "filter-replace", tags: ["replace filter", "filter change", "new filter", "更换滤网", "换滤芯", "滤网更换"] });
badge(look("battery"), G.repeat, { name: "battery-replace", tags: ["replace battery", "battery change", "new battery", "更换电池", "换电池", "电池更换"] });
badge(filter, G.sparkle, { name: "clean-filter", tags: ["clean filter", "wash filter", "filter cleaning", "清洗滤网", "滤网清洁", "清洁滤芯"] });
const faucet = (() => {
  const base = P.rect(2.5, 6.5, 4.5, 9, 1.25);
  const spout = P.d("M7 9.5h7a3.5 3.5 0 0 1 3.5 3.5v2");
  const handle = [P.line(10.5, 9.5, 10.5, 6), P.line(8.5, 5.5, 12.5, 5.5)];
  return draft([base, spout, ...handle], { solid: [base] });
})();
badge(faucet, G.wrench, { name: "plumbing-repair", tags: ["plumbing repair", "fix faucet", "plumbing", "水管维修", "管道维修", "水龙头维修"] });
badge(look("thunderbolt"), G.wrench, { name: "electrical-repair", tags: ["electrical repair", "fix wiring", "electric fault", "电路维修", "电气维修", "电工维修"] });
{
  const chair = draft([P.d("M7 2.5V13h10v8.5"), P.line(7, 13, 7, 21.5)]);
  badge(chair, G.wrench, { name: "furniture-repair", tags: ["furniture repair", "fix furniture", "chair repair", "家具维修", "家具修理", "修家具"] });
}
const roller = (() => {
  const drum = P.rect(3, 3, 14.5, 5, 1.5);
  const arm = P.d("M17.5 5.5h2a1 1 0 0 1 1 1V10a1 1 0 0 1-1 1H12v3");
  const grip = P.rect(10.5, 14, 3, 7.5, 1);
  return { stroke: [drum, arm, grip], o: { solid: [drum, grip] } };
})();
badge(draft(roller.stroke, roller.o), G.wrench, { name: "paint-repair", tags: ["paint repair", "touch up paint", "repaint", "补漆", "墙面修补", "油漆修补"] });
{
  const pipe = P.d("M2.5 4h10a5 5 0 0 1 5 5v12.5h-5V9.5a.5.5 0 0 0-.5-.5H2.5Z");
  const joint = P.line(12.5, 14, 17.5, 14);
  const drop = P.d("M8 12.5c.9 1.2 1.5 2.1 1.5 3a1.5 1.5 0 0 1-3 0c0-.9.6-1.8 1.5-3Z");
  const base = draft([pipe, joint, drop], { solid: [pipe, drop], knock: [joint] });
  badge(base, G.wrench, { name: "leak-repair", tags: ["leak repair", "fix leak", "pipe leak", "漏水维修", "堵漏", "修漏水"] });
}
badge(look("clipboard-list"), "clock", { name: "service-history", tags: ["service history", "maintenance log", "repair records", "服务记录", "维修记录", "保养历史"] });
badge(user, G.wrench, { name: "service-provider", tags: ["service provider", "contractor", "service partner", "服务商", "服务提供者", "维修商"] });
const technician = mk("technician", ["technician", "repair worker", "engineer", "维修师傅", "技术员", "工程师"], worker.stroke, worker.o);

// =====================================================================
// §56 Home Services
// =====================================================================
badge(home, G.wrench, { name: "home-service", tags: ["home service", "home repair", "household service", "家政服务", "上门服务", "家居服务"] });
badge(user, G.spray, { name: "cleaner-service", tags: ["cleaner", "cleaning service", "house cleaning", "保洁服务", "保洁员", "上门保洁"] });
badge(home, G.broom, { name: "housekeeping", tags: ["housekeeping", "domestic help", "chores", "家政", "家务服务", "家务"] });
badge(technician, G.wrench, { name: "plumber", tags: ["plumber", "plumbing", "pipe fitter", "水管工", "管道工", "水电工"] });
badge(technician, G.bolt, { name: "electrician", tags: ["electrician", "electrical", "wiring", "电工", "电气师傅", "水电工"] });
badge(technician, G.saw, { name: "carpenter", tags: ["carpenter", "woodworker", "joiner", "木工", "木匠", "木工师傅"] });
badge(technician, G.brush, { name: "painter", tags: ["painter", "decorator", "wall painting", "油漆工", "粉刷工", "漆工"] });
badge(technician, G.key, { name: "locksmith", tags: ["locksmith", "lock repair", "key cutting", "锁匠", "开锁师傅", "换锁"] });
badge(washer, G.wrench, { name: "appliance-repair", tags: ["appliance repair", "fix appliance", "repair service", "家电维修", "电器维修", "修家电"] });
slash(look("bug"), { name: "pest-control", tags: ["pest control", "extermination", "bug free", "虫害防治", "灭虫", "除虫"] });
badge(user, G.leaf, { name: "gardener", tags: ["gardener", "landscaper", "garden care", "园丁", "园艺师", "花匠"] });
badge(truck, G.house, { name: "moving-service", tags: ["moving service", "movers", "removal company", "搬家服务", "搬家公司", "搬运服务"] });
badge(user, G.bottle, { name: "babysitter", tags: ["babysitter", "nanny", "childcare", "保姆", "育儿嫂", "看护"] });
badge(user, G.paw, { name: "pet-sitter", tags: ["pet sitter", "pet care", "dog walker", "宠物看护", "宠物寄养", "遛狗"] });
badge(user, G.box, { name: "delivery-service", tags: ["delivery service", "courier", "delivery person", "配送服务", "快递员", "送货员"] });
{
  const body = P.d("M3 6.5a2 2 0 0 1 2-2h10.5v7H5a2 2 0 0 1-2-2Z");
  const bit = [P.line(15.5, 8, 18.5, 8), P.line(18.5, 8, 21.5, 8)];
  const grip = P.d("M6.5 11.5 5 19.5h4.5l1-8");
  const pack = P.rect(3.5, 19, 7.5, 2.5, 1);
  mk("installation-service", ["installation", "install service", "power drill", "安装服务", "上门安装", "电钻"], [body, ...bit, grip, pack], { solid: [body, pack] });
}
badge(technician, G.toolbox, { name: "handyman", tags: ["handyman", "odd jobs", "home fixer", "杂工", "万能工", "修理工"] });
badge(calendar, G.house, { name: "appointment-home", tags: ["home appointment", "home visit", "book service", "上门预约", "预约服务", "服务预约"] });
alias("rating", "service-rating");

// =====================================================================
// §57 Pest Control
// =====================================================================
alias("bug", "pest", "insect");
{
  const h0 = P.circle(7, 7.5, 1.75);
  const body = ell(14.25, 14.25, 1.75, 5.25, -45);
  const thorax = P.circle(9.75, 10, 1.75);
  const nose = P.line(5.75, 6.25, 3, 3.5);
  const wings = [ell(10.5, 5, 1.5, 3.25, 30), ell(15, 8.75, 1.5, 3.25, 75)];
  const legs = [P.poly([[9, 11.5], [6, 14.5], [4.5, 20]]), P.poly([[10.25, 11.75], [9.5, 16.5], [8.5, 21]]), P.poly([[11.25, 10.25], [13, 6.5], [12.5, 3]])];
  mk("mosquito", ["mosquito", "gnat", "bite", "蚊子", "蚊虫", "叮咬"], [h0, thorax, body, nose, ...wings, ...legs], { solid: [h0, thorax, body] });
}
{
  const h0 = P.circle(12, 5.5, 2);
  const thorax = P.circle(12, 10, 2.5);
  const belly = ell(12, 16, 3, 4.5);
  const wings = [ell(6.75, 11.5, 2.25, 5, -40), ell(17.25, 11.5, 2.25, 5, 40)];
  const legs = [P.line(9.5, 10, 6.5, 6.5), P.line(14.5, 10, 17.5, 6.5), P.line(9.5, 18, 7, 21), P.line(14.5, 18, 17, 21)];
  mk("fly", ["fly", "housefly", "insect", "苍蝇", "蝇", "飞虫"], [h0, thorax, belly, ...wings, ...legs], { solid: [h0, thorax, belly], sec: (h) => h.union(wings.map((w) => h.area(w))) });
}
{
  const body = ell(12, 14, 4.5, 7);
  const head1 = P.circle(12, 6, 1.75);
  const spine = P.line(12, 10, 12, 20);
  const ant = [P.d("M11 4.75C9.5 3 6.5 2.5 3 3.5"), P.d("M13 4.75C14.5 3 17.5 2.5 21 3.5")];
  const legs = [P.poly([[7.75, 11], [4, 9]]), P.poly([[7.5, 14], [3, 14.5]]), P.poly([[8, 17], [4.5, 20.5]]), P.poly([[16.25, 11], [20, 9]]), P.poly([[16.5, 14], [21, 14.5]]), P.poly([[16, 17], [19.5, 20.5]])];
  mk("cockroach", ["cockroach", "roach", "pest", "蟑螂", "小强", "害虫"], [body, head1, spine, ...ant, ...legs], { solid: [body, head1], knock: [spine] });
}
{
  const h0 = P.circle(12, 4.75, 2);
  const thorax = ell(12, 10, 1.75, 2.5);
  const belly = ell(12, 16.75, 3.5, 4.75);
  const ant = [P.poly([[11, 3], [9, 1.75]]), P.poly([[13, 3], [15, 1.75]])];
  const legs = [P.poly([[10.5, 9], [6.5, 7]]), P.poly([[10.25, 10.5], [5.5, 11.5]]), P.poly([[10.5, 12], [6.5, 15]]), P.poly([[13.5, 9], [17.5, 7]]), P.poly([[13.75, 10.5], [18.5, 11.5]]), P.poly([[13.5, 12], [17.5, 15]])];
  mk("ant", ["ant", "ants", "insect", "蚂蚁", "蚁", "昆虫"], [h0, thorax, belly, ...legs], { solid: [h0, thorax, belly] });
}
const termite = (() => {
  const h0 = P.rect(9.75, 2.5, 4.5, 4, 1.75);
  const body = P.rect(8.75, 8, 6.5, 13.5, 3.25);
  const segs = [P.line(8.75, 12.5, 15.25, 12.5), P.line(8.75, 16.5, 15.25, 16.5)];
  const ant = [P.line(10, 3, 7.5, 1.75), P.line(14, 3, 16.5, 1.75)];
  const legs = [P.line(8.75, 9.5, 5, 7.5), P.line(8.75, 12, 4.5, 12.5), P.line(8.75, 14.5, 5, 17), P.line(15.25, 9.5, 19, 7.5), P.line(15.25, 12, 19.5, 12.5), P.line(15.25, 14.5, 19, 17)];
  return mk("termite", ["termite", "white ant", "wood pest", "白蚁", "白蚂蚁", "蛀虫"], [h0, body, ...segs, ...legs], { solid: [h0, body], knock: segs });
})();
{
  const body = P.circle(12, 15, 3.5);
  const h0 = P.circle(12, 9.75, 2);
  const thread = P.line(12, 2, 12, 7.75);
  const legs = [
    P.poly([[9.25, 13], [5.5, 9.5], [3, 11]]), P.poly([[8.75, 15], [4, 14], [2.5, 16.5]]), P.poly([[9, 17], [5.5, 19], [5, 21.5]]), P.poly([[10, 18.25], [8.5, 21.5]]),
    P.poly([[14.75, 13], [18.5, 9.5], [21, 11]]), P.poly([[15.25, 15], [20, 14], [21.5, 16.5]]), P.poly([[15, 17], [18.5, 19], [19, 21.5]]), P.poly([[14, 18.25], [15.5, 21.5]]),
  ];
  mk("spider", ["spider", "cobweb", "arachnid", "蜘蛛", "蛛网", "八脚虫"], [body, h0, thread, ...legs], { solid: [body, h0] });
}
{
  const body = P.d("M5 17c0-4.5 3.5-8 8-8 2.75 0 4.75 1.25 6 3.25l2.5 1.5-2 1.75c-.75 1.5-2.25 2.5-4 2.5H6Z");
  const ear = P.circle(15.5, 9, 1.75);
  const eye = P.dot(18, 13, 0.6);
  const tail = P.d("M5 17c-2 0-2.75 1.75-1.75 3.25S7 21.5 9.5 21.5");
  const feet = [P.line(9, 17, 8.5, 19), P.line(14, 17, 14.5, 19)];
  mk("rat", ["rat", "mouse", "rodent", "老鼠", "鼠", "鼠患"], [body, ear, tail, ...feet], {
    fill: (h) => h.union(h.sub(h.union(h.area(body), h.band(body, 2.5), h.disc(15.5, 9, 3)), h.disc(18, 13, 0.9)), bands(h, [tail, ...feet])),
    sec: (h) => h.area(body),
  });
}
{
  const base = P.rect(2.5, 15, 19, 5, 1.5);
  const bar = P.d("M5 15v-5h8.5v5");
  const coil = P.circle(13.5, 15, 1.5);
  const cheese = rp([[15.5, 14.5], [21, 14.5], [21, 10.5]], 0.5);
  mk("trap", ["mouse trap", "trap", "rodent trap", "捕鼠器", "老鼠夹", "陷阱"], [base, bar, cheese], { solid: [base, cheese] });
}
{
  const can = P.rect(5.5, 9, 8.5, 12.5, 2);
  const cap = P.rect(7, 5, 5.5, 4, 1);
  const nozzle = P.line(12.5, 6.5, 15, 6.5);
  const mist = [P.dot(17.5, 4.5, 0.6), P.dot(19, 6.5, 0.6), P.dot(17.5, 8.5, 0.6)];
  const base = draft([can, cap, nozzle, ...mist], { solid: [can, cap] });
  badge(base, G.bug, { name: "insect-repellent", tags: ["insect repellent", "bug spray", "insecticide", "驱虫剂", "杀虫喷雾", "防虫"] });
}
{
  const coil = P.d("M11 14a1.25 1.25 0 1 1 1.25 1.25 2.75 2.75 0 1 1 2.75-2.75 4.25 4.25 0 1 1-4.25-4.25 5.75 5.75 0 1 1-5.75 5.75");
  const smoke = P.d("M16.5 8c-1-1.25 1-2.25 0-3.75S17.5 2 17 1.75");
  mk("mosquito-repellent", ["mosquito repellent", "mosquito coil", "anti mosquito", "驱蚊", "蚊香", "防蚊"], [coil, P.d("M16.5 8.5c-1-1.25 1-2.25 0-3.75")], {
    sec: (h) => h.disc(11, 14, 6.5),
  });
}
{
  const frame = P.rect(5, 6, 14, 14, 2);
  const hook = P.d("M9.5 6V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2");
  const grid = [P.line(9.5, 9, 9.5, 17), P.line(14.5, 9, 14.5, 17)];
  const base = draft([frame, hook, ...grid], { sec: (h) => h.area(frame) });
  badge(base, G.bolt, { name: "bug-zapper", tags: ["bug zapper", "insect killer", "mosquito lamp", "灭蚊灯", "电蚊灯", "灭虫灯"] });
}
{
  const tank = P.rect(3.5, 9, 9, 12.5, 3);
  const pump = [P.line(8, 9, 8, 4.5), P.line(5.5, 4.5, 10.5, 4.5)];
  const hose = P.d("M12.5 13c2.5 0 3.5 1.25 3.5 3.5");
  const wand = P.line(16, 16.5, 21, 7);
  const mist = [P.dot(21.5, 4, 0.6), P.dot(19, 3.5, 0.6)];
  mk("pesticide-home", ["pesticide", "pump sprayer", "insecticide", "杀虫剂", "农药喷雾器", "除虫药"], [tank, ...pump, hose, wand, ...mist], { solid: [tank] });
}
badge(termite, "shield", { name: "anti-termite", tags: ["anti termite", "termite protection", "termite control", "防白蚁", "白蚁防治", "灭白蚁"] });
badge(look("bug"), "alert", { name: "pest-warning", tags: ["pest warning", "infestation alert", "bug alert", "虫害警告", "虫害预警", "害虫提醒"] });

// =====================================================================
// §58 Seasonal Home
// =====================================================================
badge(home, G.flower, { name: "spring-home", tags: ["spring", "spring home", "blossom", "春季家居", "春天", "春"] });
badge(home, G.sun, { name: "summer-home", tags: ["summer", "summer home", "sunshine", "夏季家居", "夏天", "夏"] });
badge(home, [P.d("M18 16.5c-2.5-1-4 .75-4 2.5s1.5 2.5 4 2.5 4-.75 4-2.5-1.5-3.5-4-2.5Z"), P.line(18, 16.5, 19, 14.5)], { name: "autumn-home", tags: ["autumn", "fall home", "harvest", "秋季家居", "秋天", "秋"] });
badge(home, G.snow, { name: "winter-home", tags: ["winter", "winter home", "snowy season", "冬季家居", "冬天", "冬"] });
badge(home, G.bunting, { name: "holiday-home", tags: ["holiday home", "festive home", "celebration", "节日家居", "节日装饰", "过节"] });
{
  const tree = rp([[12, 2.5], [16.5, 8.5], [14.25, 8.5], [18.5, 14], [15.75, 14], [20, 19], [4, 19], [8.25, 14], [5.5, 14], [9.75, 8.5], [7.5, 8.5]], 0.6);
  const trunk = P.line(12, 19, 12, 21.5);
  const balls = [P.dot(10, 12, 0.75), P.dot(14, 16.5, 0.75), P.dot(9, 17, 0.75)];
  mk("christmas-tree", ["christmas tree", "xmas tree", "holiday tree", "圣诞树", "圣诞", "节日树"], [tree, trunk, ...balls], {
    fill: (h) => h.union(h.sub(h.union(h.area(tree), h.band(tree, 2.5)), ...balls.map((b) => h.disc(b.x, b.y, 1.1))), h.band(trunk, 2.5)),
    sec: (h) => h.area(tree),
  });
}
{
  const wire = P.d("M2 5.5c3.5 3.5 6.5 3.5 10 0s6.5-3.5 10 0");
  const pts = [[5.5, 7.75], [12, 5.5], [18.5, 7.75]];
  const bulbs = pts.map(([x, y], i) => ell(x, y + (i === 1 ? 4.5 : 4.5), 2, 3, i === 0 ? 15 : i === 2 ? -15 : 0));
  mk("christmas-light", ["christmas lights", "string lights", "fairy lights", "圣诞灯串", "彩灯", "灯串"], [wire, ...bulbs], { solid: bulbs });
}
{
  const ring = [P.circle(12, 10.5, 7.5), P.circle(12, 10.5, 3.5)];
  const bow = [P.poly([[12, 17], [8.5, 15], [8.5, 19]], true), P.poly([[12, 17], [15.5, 15], [15.5, 19]], true)];
  const tails = [P.line(11, 18, 9.5, 21.5), P.line(13, 18, 14.5, 21.5)];
  mk("wreath", ["wreath", "christmas wreath", "door wreath", "花环", "圣诞花环", "门饰"], [...ring, ...bow, ...tails], {
    fill: (h) => h.union(h.sub(h.disc(12, 10.5, 8.75), h.disc(12, 10.5, 2.25), h.disc(12, 17.5, 4.5)), ...bow.map((b) => h.union(h.area(b), h.band(b, 2.5))), bands(h, tails)),
    sec: (h) => h.sub(h.disc(12, 10.5, 7.5), h.disc(12, 10.5, 3.5)),
  });
}
badge(look("gift"), G.house, { name: "gift-home", tags: ["home gift", "present", "housewarming gift", "家居礼物", "礼物", "礼品"] });
{
  const body = P.d("M12 8c-4.5-2-9 .5-9 6.25S7 21 12 21s9-1 9-6.75S16.5 6 12 8Z");
  const ribs = [P.d("M12 8.5c-2 2-2 10.5 0 12"), P.d("M12 8.5c2 2 2 10.5 0 12")];
  const stem = P.d("M12 8c0-2 .5-3.5 2-4.5");
  mk("pumpkin-home", ["pumpkin", "halloween", "jack o lantern", "南瓜", "万圣节", "南瓜灯"], [body, ...ribs, stem], { solid: [body], knock: ribs });
}
{
  const top = P.rect(8, 2.5, 8, 2.5, 0.75);
  const body = ell(12, 11.25, 7.5, 6);
  const bottom = P.rect(8, 17.25, 8, 2.5, 0.75);
  const ribs = [P.line(12, 5.5, 12, 17), P.d("M9 5.75c-2 3-2 8 0 11"), P.d("M15 5.75c2 3 2 8 0 11")];
  const tassel = P.line(12, 19.75, 12, 22);
  mk("lantern-festival", ["lantern festival", "chinese lantern", "red lantern", "元宵节", "灯笼", "红灯笼"], [top, body, bottom, ...ribs, tassel], {
    solid: [top, body, bottom],
    knock: ribs,
  });
}
{
  const burst = (cx, cy, r0, r1, n) => Array.from({ length: n }, (_, i) => ray((360 / n) * i - 90, r0, r1, cx, cy));
  const big = burst(9, 9, 2.25, 6, 8);
  const small = burst(17.5, 16.5, 1.5, 4, 6);
  mk("new-year-home", ["new year", "fireworks", "celebration", "新年", "春节", "烟花"], [...big, ...small, P.dot(9, 9, 0.75), P.dot(17.5, 16.5, 0.6)], {
    sec: (h) => h.union(h.disc(9, 9, 6), h.disc(17.5, 16.5, 4)),
  });
}
{
  const str = P.d("M2 4.5c6 4 14 4 20 0");
  const flags = [P.poly([[4.5, 5.75], [6.5, 11.5], [8.5, 7]], true), P.poly([[10, 7.5], [12, 13.25], [14, 7.5]], true), P.poly([[15.5, 7], [17.5, 11.5], [19.5, 5.75]], true)];
  const confetti = [P.dot(5, 16, 0.75), P.dot(10, 19.5, 0.75), P.dot(15, 17, 0.75), P.dot(19.5, 20, 0.75), P.line(7, 20.5, 8, 21.5), P.line(17, 14, 18, 15)];
  mk("party-decoration", ["party decoration", "bunting", "garland", "派对装饰", "彩旗", "拉花"], [str, ...flags, ...confetti], { solid: flags });
}
{
  const cake = P.rect(3.5, 12, 17, 9.5, 2);
  const icing = P.d("M3.5 15.5c1.5 1.5 2.75 1.5 4.25 0s2.75-1.5 4.25 0 2.75 1.5 4.25 0 2.75-1.5 4.25 0");
  const candle = P.line(12, 7.5, 12, 12);
  const flame = P.d("M12 2.5c.9 1.25 1.5 2.1 1.5 3a1.5 1.5 0 0 1-3 0c0-.9.6-1.75 1.5-3Z");
  mk("birthday-home", ["birthday", "birthday cake", "celebration", "生日", "生日蛋糕", "庆生"], [cake, icing, candle, flame], { solid: [cake, flame], knock: [icing] });
}
badge(pkg, G.snow, { name: "seasonal-storage", tags: ["seasonal storage", "store away", "off season", "换季收纳", "季节收纳", "过季存放"] });
const coat = (() => {
  const body = rp([[8, 2.5], [16, 2.5], [20, 6], [20, 14], [18, 14], [18, 21.5], [6, 21.5], [6, 14], [4, 14], [4, 6]], 1);
  const lapel = P.poly([[8.5, 2.75], [12, 8.5], [15.5, 2.75]]);
  const placket = P.line(12, 8.5, 12, 21.5);
  return mk("coat", ["coat", "overcoat", "jacket", "外套", "大衣", "风衣"], [body, lapel, placket], { solid: [body], knock: [lapel, placket] });
})();
badge(coat, G.snow, { name: "seasonal-clothes", tags: ["seasonal clothes", "winter clothes", "wardrobe change", "换季衣物", "季节衣物", "冬装"] });
{
  const broom = draft([P.line(19, 2.5, 12, 11.5), P.d("M9.5 9.75 14.25 13.5l-3 7.5-7.75-6Z"), P.line(7, 15, 8.5, 17.25)], { solid: [] });
  badge(broom, G.flower, { name: "seasonal-cleaning", tags: ["seasonal cleaning", "spring cleaning", "deep clean", "季节清洁", "大扫除", "春季清洁"] });
}

// =====================================================================
// §59 Home Weather
// =====================================================================
badge(look("sunny"), G.house, { name: "sunny-home", tags: ["sunny", "clear weather", "sunshine", "晴天", "晴朗", "阳光"] });
badge(look("rain"), G.house, { name: "rainy-home", tags: ["rainy", "rain", "wet weather", "雨天", "下雨", "降雨"] });
badge(look("cloudy"), G.house, { name: "cloudy-home", tags: ["cloudy", "overcast", "clouds", "多云", "阴天", "云"] });
badge(look("snow"), G.house, { name: "snowy-home", tags: ["snowy", "snow", "snowfall", "下雪", "雪天", "降雪"] });
badge(look("wind"), G.house, { name: "windy-home", tags: ["windy", "wind", "gusts", "大风", "刮风", "风"] });
badge(look("heavy-rain"), G.bolt, { name: "storm-home", tags: ["storm", "thunderstorm", "severe weather", "暴风雨", "雷雨", "强对流"] });
badge(look("temperature"), G.sun, { name: "hot-weather-home", tags: ["hot weather", "heat", "high temperature", "高温天气", "炎热", "酷暑"] });
badge(look("temperature"), G.snow, { name: "cold-weather-home", tags: ["cold weather", "freezing", "low temperature", "寒冷天气", "低温", "严寒"] });
badge(look("humidity"), G.house, { name: "humidity-weather-home", tags: ["humidity", "humid weather", "moisture", "湿度", "潮湿", "空气湿度"] });
alias("air-quality", "air-quality-weather");
{
  const center = P.circle(12, 8.5, 2);
  const petals = [0, 72, 144, 216, 288].map((a) => {
    const r = (a - 90) * (Math.PI / 180);
    return P.circle(+(12 + Math.cos(r) * 4.25).toFixed(2), +(8.5 + Math.sin(r) * 4.25).toFixed(2), 1.75);
  });
  const stem = P.line(12, 13.5, 12, 21.5);
  const pollen = [P.dot(4, 15, 0.6), P.dot(6.5, 18.5, 0.6), P.dot(19, 15.5, 0.6), P.dot(17, 19.5, 0.6), P.dot(20.5, 11.5, 0.6)];
  mk("pollen-weather", ["pollen", "pollen count", "allergy", "花粉", "花粉浓度", "过敏"], [center, ...petals, stem, ...pollen], { solid: [center], sec: (h) => h.union(petals.map((p) => h.area(p))) });
}
{
  const frame = P.rect(3, 3, 18, 18, 2);
  const sash = P.poly([[12, 3], [17.5, 5.5], [17.5, 18.5], [12, 21]], true);
  const base = draft([frame, sash, P.line(12, 3, 12, 21)], { sec: (h) => h.areaD("M3 3h18v18H3Z") });
  badge(base, G.sun, { name: "window-open-weather", tags: ["open window", "air out", "nice weather", "开窗", "宜开窗", "通风"] });
  const closed = draft([frame, P.line(12, 3, 12, 21), P.line(3, 12, 21, 12)], { sec: (h) => h.areaD("M3 3h18v18H3Z") });
  badge(closed, G.cloud, { name: "window-close-weather", tags: ["close window", "bad weather", "keep shut", "关窗", "宜关窗", "关闭门窗"] });
}
badge(look("shirt"), G.sun, { name: "laundry-weather", tags: ["laundry weather", "drying weather", "hang out washing", "晾晒指数", "宜晾晒", "晒衣"] });
{
  const sprout = draft([P.line(12, 21.5, 12, 11), P.d("M12 13c-4.5 0-7-2.5-7-7 4.5 0 7 2.5 7 7Z"), P.d("M12 11c0-3.5 2-6 6-6 0 3.5-2 6-6 6Z"), P.line(7, 21.5, 17, 21.5)]);
  badge(sprout, G.cloud, { name: "garden-weather", tags: ["garden weather", "watering forecast", "plant care", "园艺天气", "浇水提醒", "花园天气"] });
}
{
  const panel = rp([[3.5, 12.5], [16, 12.5], [19.5, 20.5], [7, 20.5]], 0.75);
  const grid = [P.line(5.5, 16.5, 17.75, 16.5), P.line(9.75, 12.5, 13.25, 20.5)];
  const sun = P.circle(17, 6, 2.25);
  const rays = [0, 60, 120, 180, 240, 300].map((a) => ray(a, 3.75, 5, 17, 6));
  mk("solar-weather", ["solar", "solar forecast", "sunlight", "光伏天气", "日照", "太阳能"], [panel, ...grid, sun, ...rays], { solid: [panel, sun], knock: grid });
}

// =====================================================================
// §60 Common Home Objects
// =====================================================================
{
  const ring = P.circle(7.5, 7.5, 4.5);
  const k1 = [P.line(10.75, 10.75, 19.5, 19.5), P.line(16.5, 16.5, 18, 15), P.line(18.5, 18.5, 20, 17)];
  const k2 = [P.line(7.5, 12, 7.5, 21.5), P.line(7.5, 17.5, 9.5, 17.5), P.line(7.5, 20, 9.5, 20)];
  mk("keyring", ["keyring", "key ring", "keys", "钥匙圈", "钥匙串", "钥匙扣"], [ring, ...k1, ...k2], { sec: (h) => h.disc(7.5, 7.5, 4.5) });
}
{
  const canopy = P.d("M2.5 12a9.5 9.5 0 0 1 19 0c-1.5-1-3.25-1-4.75 0-1.5-1-3.25-1-4.75 0-1.5-1-3.25-1-4.75 0-1.5-1-3.25-1-4.75 0Z");
  const handle = P.d("M12 11.5V19a2 2 0 0 1-4 0");
  mk("umbrella", ["umbrella", "rain umbrella", "parasol", "雨伞", "伞", "遮阳伞"], [canopy, handle], { solid: [canopy] });
}
{
  const shoe = P.d("M2.5 17.5V14c0-1 .75-1.5 1.75-1.5 2 0 3-2 3.75-4l1.75.25c1 2.75 3 4.75 7.25 5.25 2.5.25 4.5 1.5 4.5 3.5Z");
  const sole = P.line(2.5, 20.5, 21.5, 20.5);
  mk("shoe", ["shoe", "loafer", "footwear", "鞋", "皮鞋", "鞋子"], [shoe, sole], { solid: [shoe] });
}
{
  const soles = [ell(7.5, 12, 3.75, 8.75, -8), ell(16.5, 12, 3.75, 8.75, 8)];
  const straps = [P.d("M4 8.5c2 1.25 5 1.25 7 0"), P.d("M13 8.5c2 1.25 5 1.25 7 0")];
  mk("slippers", ["slippers", "house shoes", "flip flops", "拖鞋", "居家拖鞋", "室内鞋"], [...soles, ...straps], { sec: (h) => h.union(soles.map((x) => h.area(x))) });
}
{
  const hook = P.d("M12 8V6.75a2.25 2.25 0 1 0-2.25-2.25");
  const body = P.d("M12 8 2.75 15.25a1 1 0 0 0 .6 1.75h17.3a1 1 0 0 0 .6-1.75Z");
  mk("coat-hanger", ["coat hanger", "clothes hanger", "hanger", "衣架", "挂衣架", "晾衣架"], [hook, body], { sec: (h) => h.areaD("M12 8 2.75 15.25a1 1 0 0 0 .6 1.75h17.3a1 1 0 0 0 .6-1.75Z") });
}
{
  const body = P.d("M4 10h16l-1.25 10.5a1 1 0 0 1-1 1H6.25a1 1 0 0 1-1-1Z");
  const handle = P.d("M8.5 10V8a3.5 3.5 0 0 1 7 0v2");
  const clasp = P.line(10.5, 13.5, 13.5, 13.5);
  mk("bag-home", ["handbag", "bag", "purse", "手提包", "包", "女包"], [body, handle, clasp], { solid: [body], knock: [clasp] });
}
alias("backpack", "backpack-home");
alias("basket", "basket-home");
alias("clock", "clock-home");
{
  const body = P.rect(5, 6.5, 14, 13, 2);
  const handle = P.d("M9 6.5v-2a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2");
  const stripes = [P.line(9, 9, 9, 17), P.line(15, 9, 15, 17)];
  const wheels = [P.dot(8.5, 21.5, 0.9), P.dot(15.5, 21.5, 0.9)];
  mk("suitcase-home", ["suitcase", "luggage", "travel case", "行李箱", "旅行箱", "拉杆箱"], [body, handle, ...stripes, ...wheels], { solid: [body], knock: stripes });
}
{
  const box = P.rect(3, 11, 18, 10.5, 2);
  const slot = P.line(8, 14.25, 16, 14.25);
  const tissue = P.d("M8.5 11.5c0-3 1.5-5.5 3.5-7 1 2 3.5 3 3.5 7");
  mk("tissue-box", ["tissue box", "tissues", "facial tissue", "纸巾盒", "抽纸", "面巾纸"], [box, slot, tissue], { solid: [box], knock: [slot] });
}
{
  const roll = P.circle(10.5, 8.5, 5.5);
  const core = P.circle(10.5, 8.5, 1.75);
  const sheet = P.d("M16 8.5v13H10");
  const bracket = P.line(2.5, 8.5, 5, 8.5);
  mk("paper-towel", ["paper towel", "kitchen roll", "towel roll", "厨房纸巾", "卷纸", "擦手纸"], [roll, core, sheet, bracket], { solid: [roll], knock: [core] });
}
{
  const face = P.circle(12, 13, 8);
  const hands = P.poly([[12, 9], [12, 13], [15, 14.75]]);
  const nail = P.poly([[9.5, 5.25], [12, 2.5], [14.5, 5.25]]);
  mk("wall-clock", ["wall clock", "clock", "time", "挂钟", "墙钟", "钟表"], [face, hands, nail], { solid: [face], knock: [hands] });
}
{
  const box = P.d("M2.5 15V8.5a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4V15Z");
  const door = P.d("M6.5 4.5a4 4 0 0 1 4 4V15");
  const flag = P.poly([[20.5, 13], [20.5, 4.5], [22, 4.5], [22, 7]]);
  const post = P.line(10.5, 15, 10.5, 21.5);
  mk("mailbox", ["mailbox", "letterbox", "postbox", "信箱", "邮箱", "信报箱"], [box, door, post, P.line(18.5, 9, 20.5, 9), P.line(20.5, 12.5, 20.5, 5)], { solid: [box], knock: [door] });
}
badge(look("mail"), G.house, { name: "mail-home", tags: ["home mail", "letters", "post", "家庭信件", "邮件", "信件"] });
{
  const bucket = P.d("M6 11h12l-1.25 10.5h-9.5Z");
  const u1 = [rp([[9.5, 11], [8, 6.5], [9, 3], [10.5, 6.5]], 0.5), P.d("M9 3a1.5 1.5 0 0 0-3 0")];
  const u2 = [rp([[14.5, 11], [13.5, 6.5], [15, 3], [16, 6.5]], 0.5), P.d("M15 3a1.5 1.5 0 0 1 3 0")];
  mk("umbrella-stand", ["umbrella stand", "umbrella holder", "umbrella bucket", "雨伞架", "伞架", "伞桶"], [bucket, ...u1, ...u2], { solid: [bucket] });
}
{
  const mat = P.rect(2.5, 7, 19, 10, 2);
  const lines = [P.line(6, 10, 18, 10), P.line(6, 12, 18, 12), P.line(6, 14, 18, 14)];
  mk("doormat", ["doormat", "door mat", "entrance mat", "门垫", "地垫", "脚垫"], [mat, ...lines], { solid: [mat], knock: lines, kw: 1 });
  alias("doormat", "welcome-mat");
}
{
  const horn = rp([[10, 2.5], [14, 2.5], [14.5, 14], [16.5, 19], [13.5, 21.5], [10.5, 21.5], [7.5, 19], [9.5, 14]], 1.25);
  const hole = P.circle(12, 5.25, 0.9);
  mk("shoehorn", ["shoehorn", "shoe horn", "shoe helper", "鞋拔", "鞋拔子", "穿鞋器"], [horn, hole], { solid: [horn], knock: [hole] });
}
{
  const frame = ell(12, 10, 6, 7.75);
  const glare = [P.line(9, 9, 11.5, 6.5), P.line(9.5, 12, 13.5, 8)];
  const legs = [P.line(8.5, 16.5, 6.5, 21.5), P.line(15.5, 16.5, 17.5, 21.5)];
  mk("mirror-home", ["mirror", "standing mirror", "dressing mirror", "镜子", "穿衣镜", "落地镜"], [frame, ...glare, ...legs], { solid: [frame], knock: glare });
}
{
  const spine = P.rect(3, 6, 18, 4.5, 1.5);
  const teeth = [5.5, 8.25, 11, 13.75, 16.5, 19.25].map((x) => P.line(x, 10.5, x, 17));
  mk("comb", ["comb", "hair comb", "grooming", "梳子", "发梳", "木梳"], [spine, ...teeth], { solid: [spine], w: 1.75 });
}
{
  const head1 = ell(9, 9, 5.75, 6.5, -30);
  const bristles = [P.dot(7, 7, 0.5), P.dot(10, 6.5, 0.5), P.dot(8, 10, 0.5), P.dot(11, 9.5, 0.5)];
  const handle = P.line(12.5, 13.5, 19.5, 21);
  mk("hairbrush", ["hairbrush", "hair brush", "paddle brush", "梳子", "气垫梳", "发刷"], [head1, ...bristles, handle], {
    fill: (h) => h.union(h.sub(h.union(h.area(head1), h.band(head1, 2.5)), ...bristles.map((b) => h.disc(b.x, b.y, 0.75))), h.band(handle, 3)),
    sec: (h) => h.area(head1),
  });
}
{
  const box = P.rect(3, 11, 18, 10.5, 2);
  const lid = P.line(3, 14.5, 21, 14.5);
  const spool = [P.rect(8.5, 4.5, 5, 6.5, 1), P.line(7.5, 4.5, 14.5, 4.5), P.line(7.5, 11, 14.5, 11)];
  const needle = P.line(16, 3, 18.5, 10);
  mk("sewing-kit", ["sewing kit", "sewing box", "needlework", "针线盒", "缝纫包", "针线包"], [box, lid, ...spool, needle], { solid: [box, spool[0]], knock: [lid] });
}
{
  const needle = P.line(4.5, 19.5, 18, 6);
  const eye = T("M17.75 4.5v2.5", { r: 45, at: [18.5, 5.5] });
  const thread = P.d("M19.5 4.5c2-1 2.5 1.5 1 2.5S13 10 11.5 13.5 8 21 3 21.5");
  mk("needle-thread", ["needle and thread", "sewing", "stitch", "针线", "缝针", "缝补"], [needle, thread], { sec: (h) => h.band(needle, 2.5) });
}
{
  const box = P.rect(2.5, 9, 19, 12.5, 2);
  const handle = P.d("M8.5 9V6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v3");
  const latch = [P.line(2.5, 13.5, 21.5, 13.5), P.rect(10.5, 12, 3, 3, 0.5)];
  mk("toolbox-home", ["toolbox", "tool kit", "tool box", "工具箱", "工具包", "家用工具箱"], [box, handle, ...latch], { solid: [box], knock: latch });
}
{
  const top = P.rect(9, 5, 10, 2.5, 1);
  const step = P.rect(5.5, 12.5, 11, 2.5, 1);
  const legs = [P.line(17.5, 7.5, 20.5, 21.5), P.line(10, 7.5, 4, 21.5)];
  mk("step-stool", ["step stool", "step ladder", "stool", "踏步凳", "梯凳", "垫脚凳"], [top, step, ...legs], { solid: [top, step] });
}


module.exports = { defs, aliases };
