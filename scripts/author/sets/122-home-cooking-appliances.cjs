// Set 122: Home — Cooking Appliances, Kitchen Tools, Tableware, Food Storage, Bathroom
// (home-icon-library §7–§11).
// Appliances are drawn side-on; hot / cold / frozen variants carry a glyph in the badge zone.
// Synonyms and look-alikes are aliases of one drawing.
const kit = require("../home-kit.cjs")();
const { P, mk, rp, ell, tfAll, water, badge, alias, defs, aliases } = kit;

// ---------- badge-zone glyphs (around 18,18) ----------
const SNOW = [90, 30, -30].map((a) => {
  const r = (a * Math.PI) / 180;
  const dx = +(Math.cos(r) * 3.5).toFixed(2);
  const dy = +(Math.sin(r) * 3.5).toFixed(2);
  return P.line(18 - dx, 18 - dy, 18 + dx, 18 + dy);
});
const FLAME = [P.d("M18 14c1.25 1.5 2.75 2.75 2.75 4.75a2.75 2.75 0 0 1-5.5 0c0-1 .5-1.75 1.25-2.5.1 1 .6 1.5 1.25 1.5-.25-1.5.25-2.75.25-3.75Z")];
const BUBBLES = [P.circle(16.75, 19, 2.25), P.circle(20.25, 15.75, 1.25), P.circle(20.5, 20.75, 0.75)];
const NO_SMOKE = [P.d("M17.25 21.5c-1-1.25.75-2.25 0-3.5s.75-2.25 0-3.5"), P.line(14.5, 14.5, 21.5, 21.5)];
const steam = (xs, y0 = 2.5, y1 = 6) => xs.map((x) => P.d(`M${x} ${y1}c-1-1 1-1.75 0-${(y1 - y0) / 2}s1-1.75 0-${(y1 - y0) / 2}`));

// =====================================================================
// §7 Cooking Appliances
// =====================================================================
{
  const body = P.d("M4 11h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z");
  const lid = P.d("M3.5 11c0-3.5 3.8-5.5 8.5-5.5s8.5 2 8.5 5.5Z");
  const handle = P.line(10, 3.5, 14, 3.5);
  const panel = P.line(9.5, 15.5, 14.5, 15.5);
  mk("rice-cooker", ["rice cooker", "cooker", "rice", "电饭煲", "电饭锅", "煮饭"], [body, lid, handle, panel], {
    solid: [body],
    knock: [panel],
    sec: (h) => h.area(body),
  });
}
const pressureCooker = (() => {
  const pot = P.d("M4 11h13v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z");
  const lid = P.line(3, 9, 18, 9);
  const handle = P.line(18, 9, 21.5, 9);
  const valve = [P.line(10.5, 9, 10.5, 6.5), P.circle(10.5, 4.75, 1.25)];
  const ear = P.line(2, 13.5, 4, 13.5);
  return mk("pressure-cooker", ["pressure cooker", "pressure pot", "cooker", "高压锅", "压力锅", "高压煲"], [pot, lid, handle, ...valve, ear], {
    solid: [pot, valve[1]],
    w: 2.5,
  });
})();
alias("pressure-cooker", "pressure-pot");
{
  const body = P.d("M4 10h16v6.5a4.5 4.5 0 0 1-4.5 4.5h-7A4.5 4.5 0 0 1 4 16.5Z");
  const lid = P.d("M3.5 10c0-2.5 3.75-4 8.5-4s8.5 1.5 8.5 4Z");
  const knob = P.line(12, 6, 12, 4);
  const handles = [P.line(2, 12.5, 4, 12.5), P.line(20, 12.5, 22, 12.5)];
  const dial = P.circle(12, 15.5, 1.75);
  mk("slow-cooker", ["slow cooker", "crock pot", "stew pot", "慢炖锅", "电炖锅", "炖锅"], [body, lid, knob, ...handles, dial], {
    solid: [body],
    knock: [dial],
  });
}
{
  const body = P.rect(4, 9, 16, 12, 3.5);
  const lid = P.d("M4.5 9c0-3 3.25-5 7.5-5s7.5 2 7.5 5Z");
  const screen = P.rect(9, 12.5, 6, 3, 0.75);
  const btns = [P.dot(9.5, 18, 0.5), P.dot(12, 18, 0.5), P.dot(14.5, 18, 0.5)];
  mk("multi-cooker", ["multi cooker", "instant pot", "smart cooker", "多功能锅", "电压力锅", "多用锅"], [body, lid, screen, ...btns], {
    solid: [body],
    knock: [screen, ...btns],
    sec: (h) => h.area(body),
  });
}
{
  const body = P.rect(5, 2.5, 14, 19, 4);
  const drawer = P.line(5, 12, 19, 12);
  const grip = P.line(10, 15.5, 14, 15.5);
  const dial = P.circle(12, 7.25, 1.75);
  mk("air-fryer", ["air fryer", "fryer", "oil free", "空气炸锅", "炸锅", "无油炸锅"], [body, drawer, grip, dial], {
    solid: [body],
    knock: [drawer, grip, dial],
  });
}
{
  const body = P.rect(3, 11, 18, 10, 2.5);
  const basket = P.poly([[7, 11], [7, 7], [17, 7]]);
  const handle = P.line(17, 7, 21.5, 4.5);
  const oil = [P.line(6.5, 15, 9.5, 15), P.line(12, 15, 17.5, 15)];
  mk("deep-fryer", ["deep fryer", "fryer", "oil fryer", "油炸锅", "电炸锅", "炸炉"], [body, basket, handle, ...oil], {
    solid: [body],
    knock: oil,
  });
}
{
  const body = P.d("M3 12.5A4.5 4.5 0 0 1 7.5 8h9a4.5 4.5 0 0 1 4.5 4.5V21H3Z");
  const toast = [P.d("M6.5 8V5a2 2 0 0 1 4 0v3"), P.d("M13.5 8V5a2 2 0 0 1 4 0v3")];
  const lever = P.line(7, 14, 7, 17);
  mk("toaster", ["toaster", "bread toaster", "toast", "烤面包机", "多士炉", "吐司机"], [body, ...toast, lever], {
    solid: [body],
    knock: [lever],
    sec: (h) => h.area(body),
  });
}
{
  const body = P.rect(2.5, 5, 19, 13.5, 2);
  const door = P.rect(5, 8, 10, 7.5, 1);
  const knobs = [P.circle(18, 9.5, 1.1), P.circle(18, 14, 1.1)];
  const feet = [P.line(5, 18.5, 5, 21), P.line(19, 18.5, 19, 21)];
  mk("toaster-oven", ["toaster oven", "mini oven", "countertop oven", "电烤箱", "小烤箱", "烤炉"], [body, door, ...knobs, ...feet], {
    solid: [body],
    knock: [door, ...knobs],
  });
}
{
  const base = P.rect(3, 13.5, 18, 6.5, 3);
  const lid = P.d("M3 13.5C3 10 7 7.5 12 7.5S21 10 21 13.5Z");
  const seam = P.line(7.5, 16.75, 16.5, 16.75);
  const handle = P.line(12, 7.5, 12, 4.5);
  mk("sandwich-maker", ["sandwich maker", "panini press", "toastie", "三明治机", "早餐机", "帕尼尼机"], [base, lid, seam, handle], {
    solid: [base],
    knock: [seam],
    sec: (h) => h.area(base),
  });
}
{
  const plate = P.circle(12, 11, 8.25);
  const grid = [P.line(8.75, 4.5, 8.75, 17.5), P.line(12, 3.5, 12, 18.5), P.line(15.25, 4.5, 15.25, 17.5), P.line(5.5, 7.75, 18.5, 7.75), P.line(4.5, 11, 19.5, 11), P.line(5.5, 14.25, 18.5, 14.25)];
  const handle = P.line(12, 19.25, 12, 22);
  mk("waffle-maker", ["waffle maker", "waffle iron", "waffle", "华夫饼机", "华夫炉", "松饼机"], [plate, ...grid, handle], {
    fill: (h) => h.union(h.sub(h.disc(12, 11, 9.5), kit.bands(h, grid, 1.25)), h.band(handle, 2.5)),
    sec: (h) => h.disc(12, 11, 8.25),
  });
}
{
  const body = P.rect(3.5, 4, 17, 17, 3);
  const loaf = P.d("M8 12.5v-2a4 2.75 0 0 1 8 0v2Z");
  const panel = [P.line(8, 16.5, 11, 16.5), P.dot(15, 16.5, 0.5)];
  mk("bread-maker", ["bread maker", "bread machine", "baking", "面包机", "烤面包", "和面机"], [body, loaf, ...panel], {
    solid: [body],
    knock: [loaf, ...panel],
  });
}
{
  const body = rp([[4, 3], [20, 3], [20, 7.5], [9, 7.5], [9, 17], [20, 17], [20, 21], [4, 21]], 1);
  const pot = P.d("M11.5 10.5h7v3.5a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3Z");
  const drip = P.dot(15, 9, 0.5);
  mk("coffee-machine", ["coffee machine", "coffee maker", "drip coffee", "咖啡机", "滴滤咖啡机", "美式咖啡机"], [body, pot, drip], {
    solid: [body],
    sec: (h) => h.union(h.area(body), h.area(pot)),
  });
}
{
  const top = P.rect(3, 3, 18, 7, 2);
  const head = P.line(9, 10, 9, 11.75);
  const porta = P.line(6.5, 11.75, 14.5, 11.75);
  const cup = P.d("M6.5 15.5h5v2.5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2Z");
  const wand = P.d("M18 10v5.5a1.5 1.5 0 0 1-1.5 1.5");
  const tray = P.line(3, 21.5, 21, 21.5);
  mk("espresso-machine", ["espresso machine", "espresso", "barista", "意式咖啡机", "浓缩咖啡机", "半自动咖啡机"], [top, head, porta, cup, wand, tray], {
    solid: [top, cup],
  });
}
{
  const box = P.rect(6, 10, 12, 11.5, 2);
  const bowl = P.d("M7 10c0-2.5 2-3.75 5-3.75s5 1.25 5 3.75");
  const crank = [P.poly([[12, 6.25], [12, 3.5], [17.5, 3.5]]), P.circle(18.25, 3.5, 1)];
  const drawer = P.line(9.5, 16, 14.5, 16);
  mk("coffee-grinder", ["coffee grinder", "bean grinder", "mill", "磨豆机", "咖啡研磨机", "研磨机"], [box, bowl, ...crank, drawer], {
    solid: [box, crank[1]],
    knock: [drawer],
  });
}
const kettle = (() => {
  const body = P.d("M5 20.5c-.75-5.5 2-10 7-10s7.75 4.5 7 10Z");
  const handle = P.d("M7.5 11.25C7.5 7.5 9 5.5 12 5.5s4.5 2 4.5 5.75");
  const spout = P.line(18, 14.5, 21.5, 11.5);
  const knob = P.line(12, 10.5, 12, 8.75);
  return mk("kettle", ["kettle", "stovetop kettle", "teakettle", "水壶", "烧水壶", "开水壶"], [body, handle, spout, knob], { solid: [body] });
})();
alias("kettle", "kettle-pot");
{
  const body = P.d("M7 5.5h9l1.5 13.5H5.5Z");
  const handle = P.d("M16.25 7.5H18a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1.25");
  const spout = P.line(7, 5.5, 4.75, 3.5);
  const base = P.line(4, 21.5, 18.5, 21.5);
  const level = P.line(8.5, 12, 14.5, 12);
  mk("electric-kettle", ["electric kettle", "kettle", "water boiler", "电热水壶", "电水壶", "烧水壶"], [body, handle, spout, base, level], {
    solid: [body],
    knock: [level],
  });
}
const teapotParts = (o = {}) => {
  const body = P.d("M5 13a6.5 6 0 0 1 13 0 6.5 6.5 0 0 1-13 0Z");
  const spout = P.line(5.5, 13, 2.5, 9.5);
  const handle = P.d("M18 10.5h.5a2.5 2.5 0 0 1 0 5H18");
  const lid = P.line(8.5, 7, 14.5, 7);
  const knob = P.line(11.5, 7, 11.5, 5);
  return [body, spout, handle, lid, knob].map((p) => (o.dy ? tfAll([p], { dy: o.dy, s: o.s ?? 1, at: [12, 12] })[0] : p));
};
{
  const parts = teapotParts({ dy: -1.5, s: 0.9 });
  const base = P.rect(3, 19, 18, 2.5, 1);
  const leaf = P.d("M10 13.5c0-2 1.5-3 3.5-3 0 2-1.5 3-3.5 3Z");
  mk("tea-maker", ["tea maker", "tea brewer", "electric teapot", "煮茶器", "养生壶", "泡茶机"], [...parts, base, leaf], {
    solid: [parts[0], base],
    knock: [leaf],
  });
}
{
  const jar = P.d("M7 4h10l-1.5 10h-7Z");
  const lid = P.line(6.5, 3.5, 17.5, 3.5);
  const blade = P.line(10, 11, 14, 11);
  const base = P.rect(6, 14.5, 12, 7, 2);
  const btn = P.circle(12, 18, 1.25);
  mk("blender", ["blender", "smoothie", "liquidizer", "搅拌机", "破壁机", "料理机"], [jar, lid, blade, base, btn], {
    solid: [base],
    knock: [btn],
    sec: (h) => h.union(h.area(jar), h.area(base)),
  });
}
{
  const grip = P.rect(9.5, 2.5, 5, 8.5, 2.5);
  const shaft = P.line(12, 11, 12, 17);
  const foot = P.d("M8.5 21a3.5 3.5 0 0 1 7 0Z");
  const btn = P.line(12, 5, 12, 6.5);
  mk("hand-blender", ["hand blender", "immersion blender", "stick blender", "手持搅拌机", "料理棒", "搅拌棒"], [grip, shaft, foot, btn], {
    solid: [grip, foot],
    knock: [btn],
  });
}
{
  const body = P.d("M4 5.5h12a3 3 0 0 1 3 3v1a2.5 2.5 0 0 1-2.5 2.5h-11A1.5 1.5 0 0 1 4 10.5Z");
  const beaters = [P.d("M8.5 12v5.5a1.5 1.5 0 0 0 3 0V12"), P.d("M13 12v5.5a1.5 1.5 0 0 0 3 0V12")];
  const btn = P.line(7, 8.5, 10, 8.5);
  mk("mixer", ["mixer", "hand mixer", "egg beater", "打蛋器", "电动打蛋器", "手持打蛋机"], [body, ...beaters, btn], {
    solid: [body],
    knock: [btn],
  });
}
{
  const base = P.line(3.5, 21.5, 20.5, 21.5);
  const column = P.rect(15, 9, 4.5, 12.5, 2);
  const headD = P.d("M7 4.5h10.5a3 3 0 0 1 3 3V9H7a2.25 2.25 0 0 1 0-4.5Z");
  const bowl = P.d("M5 13h9v3.5a3.5 3.5 0 0 1-3.5 3.5h-2A3.5 3.5 0 0 1 5 16.5Z");
  const beater = P.line(9.5, 9, 9.5, 13);
  mk("stand-mixer", ["stand mixer", "kitchen mixer", "dough mixer", "厨师机", "台式搅拌机", "和面机"], [base, column, headD, bowl, beater], {
    solid: [column, headD],
    sec: (h) => h.union(h.area(column), h.area(headD), h.area(bowl)),
  });
}
{
  const base = P.rect(5, 15, 14, 6.5, 2);
  const bowl = P.d("M6 6.5h10V15H6Z");
  const tube = P.rect(11, 2.5, 3.5, 4, 1);
  const handle = P.d("M16 8h2.25a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H16");
  const blade = P.line(8.5, 11, 13.5, 11);
  mk("food-processor", ["food processor", "chopper", "processor", "食品料理机", "绞肉机", "切菜机"], [base, bowl, tube, handle, blade], {
    solid: [base],
    sec: (h) => h.union(h.area(base), h.area(bowl)),
  });
}
{
  const body = P.rect(3.5, 10, 11.5, 11.5, 2.5);
  const chute = P.rect(6.5, 3, 5.5, 7, 1);
  const spout = P.poly([[15, 13], [17.5, 13], [17.5, 14.5]]);
  const glass = P.d("M16 16.5h5V20a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 16 20Z");
  mk("juicer", ["juicer", "juice extractor", "juice", "榨汁机", "原汁机", "果汁机"], [body, chute, spout, glass], {
    solid: [body, glass],
  });
}
{
  const dish = P.d("M3 15h18a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Z");
  const cone = P.d("M7 15c0-5.5 2.5-11 5-11s5 5.5 5 11");
  const ridges = [P.line(10.25, 14, 11.25, 8), P.line(13.75, 14, 12.75, 8)];
  mk("citrus-juicer", ["citrus juicer", "lemon squeezer", "reamer", "柠檬榨汁器", "橙子榨汁器", "压汁器"], [dish, cone, ...ridges], {
    solid: [dish],
  });
}
{
  const hopper = P.d("M6.5 3h9l-2.5 5h-4Z");
  const tube = P.rect(4.5, 8, 12.5, 6, 3);
  const plate = P.circle(18.75, 11, 2.75);
  const crank = P.poly([[4.5, 11], [2.5, 11], [2.5, 16]]);
  const clamp = [P.line(10, 14, 10, 20), P.line(7, 20.5, 13, 20.5)];
  mk("meat-grinder", ["meat grinder", "mincer", "grinder", "绞肉机", "碎肉机", "手摇绞肉机"], [hopper, tube, plate, crank, ...clamp], {
    solid: [hopper, tube],
    sec: (h) => h.union(h.area(hopper), h.area(tube)),
  });
}
const soyMilk = (() => {
  const headD = P.rect(6, 2.5, 10, 5, 2);
  const jug = P.d("M6.5 7.5h9l-1 13.5h-7Z");
  const handle = P.d("M15.5 9.5H18a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-2.75");
  const bean = ell(11, 14.5, 1.6, 2.4, 30);
  return mk("soy-milk-maker", ["soy milk maker", "soymilk machine", "soup maker", "豆浆机", "破壁豆浆机", "米糊机"], [headD, jug, handle, bean], {
    solid: [headD, bean],
    sec: (h) => h.union(h.area(headD), h.area(jug)),
  });
})();
alias("soy-milk-maker", "soup-maker");
{
  const base = P.rect(3, 15, 18, 6.5, 2);
  const jars = [P.rect(4.5, 8.5, 4, 6.5, 1), P.rect(10, 8.5, 4, 6.5, 1), P.rect(15.5, 8.5, 4, 6.5, 1)];
  const lids = [P.line(4.5, 6, 8.5, 6), P.line(10, 6, 14, 6), P.line(15.5, 6, 19.5, 6)];
  mk("yogurt-maker", ["yogurt maker", "yoghurt", "fermenter", "酸奶机", "发酵机", "酸奶"], [base, ...jars, ...lids], {
    solid: [base],
    sec: (h) => h.union(h.area(base), ...jars.map((j) => h.area(j))),
  });
}
{
  const base = P.d("M3 16h18v2.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5Z");
  const dome = P.d("M4.5 16a7.5 7.5 0 0 1 15 0");
  const eggs = [ell(9.5, 13, 1.6, 2.1), ell(14.5, 13, 1.6, 2.1)];
  const knob = P.line(12, 8.5, 12, 6.5);
  mk("egg-cooker", ["egg cooker", "egg boiler", "egg steamer", "煮蛋器", "蒸蛋器", "鸡蛋锅"], [base, dome, ...eggs, knob], { solid: [base, ...eggs] });
}
{
  const tiers = [P.rect(4, 10, 16, 4.5, 1.25), P.rect(4, 14.5, 16, 4.5, 1.25)];
  const lid = P.d("M4.5 10c0-2.5 3.25-4 7.5-4s7.5 1.5 7.5 4");
  const base = P.rect(3, 19, 18, 2.5, 1);
  const st = steam([9, 15], 2, 5);
  mk("steamer", ["steamer", "food steamer", "electric steamer", "蒸锅", "电蒸锅", "蒸笼"], [...tiers, lid, base, ...st], {
    solid: [base],
    sec: (h) => h.union(tiers.map((t) => h.area(t))),
  });
}
{
  const plate = P.rect(3, 8, 18, 11, 2.5);
  const rings = [P.circle(12, 13.5, 3.5), P.circle(12, 13.5, 1.25)];
  const feet = [P.line(6, 19, 6, 21), P.line(18, 19, 18, 21)];
  mk("hot-plate", ["hot plate", "electric burner", "induction", "电热炉", "电磁炉", "电陶炉"], [plate, ...rings, ...feet], {
    solid: [plate],
    knock: rings,
  });
}
const electricGrill = (() => {
  const plate = P.rect(3, 8, 18, 10, 2.5);
  const ridges = [P.line(6, 15.5, 11, 10.5), P.line(9.5, 15.5, 14.5, 10.5), P.line(13, 15.5, 18, 10.5)];
  const feet = [P.line(6, 18, 6, 20.5), P.line(18, 18, 18, 20.5)];
  return mk("electric-grill", ["electric grill", "indoor grill", "griddle", "电烤盘", "电烧烤炉", "烤肉机"], [plate, ...ridges, ...feet], {
    solid: [plate],
    knock: ridges,
  });
})();
badge(electricGrill, NO_SMOKE, { name: "smokeless-grill", tags: ["smokeless grill", "no smoke", "indoor grill", "无烟烤炉", "无烟烤盘", "无烟烧烤"] });
{
  const lid = P.d("M4.5 9a7.5 5 0 0 1 15 0");
  const knob = P.line(12, 4, 12, 2.5);
  const bowl = P.d("M3.5 10h17a8.5 7.5 0 0 1-17 0Z");
  const legs = [P.line(7.5, 16, 5.5, 21.5), P.line(16.5, 16, 18.5, 21.5)];
  const vent = P.line(9.5, 13, 14.5, 13);
  mk("barbecue-grill", ["barbecue grill", "bbq", "charcoal grill", "烧烤炉", "烤炉", "炭烤炉"], [lid, knob, bowl, ...legs, vent], {
    solid: [bowl],
    knock: [vent],
  });
}
{
  const pot = P.d("M3.5 12h17v3.5a5.5 5.5 0 0 1-5.5 5.5H9a5.5 5.5 0 0 1-5.5-5.5Z");
  const rim = P.line(2.5, 12, 21.5, 12);
  const chops = [P.line(13.5, 10.5, 18, 3), P.line(15.75, 10.5, 20.75, 4)];
  const st = steam([6.5, 10], 4, 9);
  const divide = P.d("M12 13c-1.5 2 1.5 4 0 6.5");
  mk("hot-pot", ["hot pot", "hotpot", "chinese fondue", "火锅", "鸳鸯锅", "涮锅"], [pot, rim, ...chops, ...st, divide], {
    solid: [pot],
    knock: [divide],
  });
}
{
  const body = P.rect(4, 3, 16, 18, 3);
  const trays = [P.line(4, 7.5, 20, 7.5), P.line(4, 12, 20, 12), P.line(4, 16.5, 20, 16.5)];
  mk("dehydrator", ["dehydrator", "food dryer", "drying", "干果机", "食物烘干机", "脱水机"], [body, ...trays], { solid: [body], knock: trays });
}
{
  const body = P.rect(2.5, 13, 19, 6.5, 2);
  const seam = P.line(4.5, 15.5, 19.5, 15.5);
  const bag = P.d("M7 13V4.5h10V13");
  const arrows = [P.line(12, 6.5, 12, 10.5), P.poly([[10.25, 8.75], [12, 10.5], [13.75, 8.75]])];
  mk("vacuum-sealer", ["vacuum sealer", "food sealer", "sealing machine", "真空封口机", "封口机", "抽真空机"], [body, seam, bag, ...arrows], {
    solid: [body],
    knock: [seam],
  });
}

// =====================================================================
// §8 Kitchen Tools
// =====================================================================
const potParts = () => [
  P.d("M4 9.5h16v8a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 17.5Z"),
  P.line(3, 7.5, 21, 7.5),
  P.line(12, 7.5, 12, 5.5),
  P.line(2, 12, 4, 12),
  P.line(20, 12, 22, 12),
];
const pot = (() => {
  const parts = potParts();
  return mk("pot", ["pot", "cooking pot", "saucepot", "锅", "汤锅", "煮锅"], parts, { solid: [parts[0]] });
})();
{
  const body = P.d("M3 10.5h11v6.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z");
  const handle = P.line(14, 11.5, 21.5, 8.5);
  mk("saucepan", ["saucepan", "milk pan", "small pot", "奶锅", "小奶锅", "单柄锅"], [body, handle], { solid: [body], w: 2.5 });
}
{
  const body = P.rect(5, 6.5, 14, 14.5, 2.5);
  const lid = P.line(4, 4.5, 20, 4.5);
  const knob = P.line(12, 4.5, 12, 2.5);
  const handles = [P.line(3, 9.5, 5, 9.5), P.line(19, 9.5, 21, 9.5)];
  mk("stockpot", ["stockpot", "soup pot", "tall pot", "汤桶", "深汤锅", "高汤锅"], [body, lid, knob, ...handles], { solid: [body] });
}
const fryingPan = (() => {
  const pan = P.d("M2.5 12h13l-1 4a2 2 0 0 1-1.94 1.5H5.44A2 2 0 0 1 3.5 16Z");
  const handle = P.line(15.5, 12.75, 21.5, 10);
  return mk("frying-pan", ["frying pan", "skillet", "fry pan", "平底锅", "煎锅", "炒锅"], [pan, handle], { solid: [pan] });
})();
alias("frying-pan", "skillet");
{
  const bowl = P.d("M3 9.5h14c0 5-3 9-7 9s-7-4-7-9Z");
  const handle = P.line(16.5, 11, 22, 8);
  const ear = P.d("M3.25 11H2");
  mk("wok", ["wok", "chinese pan", "stir fry", "炒锅", "中式炒锅", "铁锅"], [bowl, handle, ear], { solid: [bowl] });
}
{
  const pan = P.rect(2.5, 5, 13.5, 13.5, 2.5);
  const ridges = [P.line(5, 13.5, 10.5, 8), P.line(7, 16, 13.5, 9.5)];
  const handle = P.line(16, 11.75, 21.5, 11.75);
  mk("grill-pan", ["grill pan", "griddle pan", "ridged pan", "烤盘", "牛排煎锅", "条纹煎锅"], [pan, ...ridges, handle], { solid: [pan], knock: ridges });
}
{
  const pan = P.d("M3 10h18l-1.5 8a2 2 0 0 1-2 1.5h-11a2 2 0 0 1-2-1.5Z");
  const rim = P.line(2, 10, 22, 10);
  const cake = P.line(7, 14, 17, 14);
  mk("baking-pan", ["baking pan", "baking tray", "cake tin", "烤盘", "烘焙模具", "蛋糕模"], [pan, rim, cake], { solid: [pan], knock: [cake] });
}
{
  const body = P.d("M4 12.5h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z");
  const lid = P.d("M3.5 12.5C3.5 9.5 7.25 7.5 12 7.5s8.5 2 8.5 5Z");
  const knob = P.circle(12, 5.5, 1.25);
  const ears = [P.line(2, 14.5, 4, 14.5), P.line(20, 14.5, 22, 14.5)];
  mk("casserole", ["casserole", "clay pot", "stew pot", "砂锅", "煲仔", "瓦煲"], [body, lid, knob, ...ears], {
    solid: [body, knob],
    sec: (h) => h.union(h.area(body), h.area(lid)),
  });
}
{
  const body = P.rect(4.5, 10, 15, 10.5, 3);
  const lid = P.d("M5.5 9c0-2 2.75-3 6.5-3s6.5 1 6.5 3Z");
  const knob = P.rect(10.5, 3, 3, 2.5, 1);
  const loops = [P.d("M4.5 12.5H3.5a1 1 0 0 0 0 4h1"), P.d("M19.5 12.5h1a1 1 0 0 1 0 4h-1")];
  mk("dutch-oven", ["dutch oven", "cast iron pot", "cocotte", "铸铁锅", "珐琅锅", "炖锅"], [body, lid, knob, ...loops], { solid: [body, lid, knob] });
}
{
  const basket = P.rect(3, 11, 18, 9, 3);
  const weave = [P.line(3, 15.5, 21, 15.5), P.line(7.5, 11, 7.5, 20), P.line(12, 11, 12, 20), P.line(16.5, 11, 16.5, 20)];
  const lid = P.d("M3.5 10C3.5 6.5 7.25 4.5 12 4.5s8.5 2 8.5 5.5");
  mk("steamer-basket", ["steamer basket", "bamboo steamer", "dim sum", "蒸笼", "竹蒸笼", "蒸屉"], [basket, ...weave, lid], { solid: [basket], knock: weave });
}
{
  const lid = P.d("M2.5 16c1-3.75 5-5.75 9.5-5.75s8.5 2 9.5 5.75Z");
  const rim = P.line(2, 16, 22, 16);
  const knob = P.rect(9.5, 6, 5, 3, 1.25);
  const vent = P.dot(16.5, 13.75, 0.6);
  mk("lid", ["lid", "pot lid", "cover", "锅盖", "盖子", "锅盖子"], [lid, rim, knob, vent], { solid: [lid, knob], knock: [vent] });
}
/** Knife pointing up-left: blade path, a handle rect and optional extras, rotated together. */
const knife = (name, tags, blade, extra = [], r = -40, o = {}) => {
  const handle = P.rect(14, 10.5, 7.5, 3, 1.25);
  const parts = tfAll([blade, handle, ...extra], { r });
  return mk(name, tags, parts, { solid: [parts[0], parts[1]], ...(o.knock ? { knock: o.knock(parts) } : {}) });
};
knife("knife-chef", ["chef knife", "kitchen knife", "cook knife", "厨师刀", "主厨刀", "菜刀"], P.d("M14 7.5V13H3c2-3.5 5.5-5.5 11-5.5Z"));
knife(
  "knife-bread",
  ["bread knife", "serrated knife", "bread", "面包刀", "锯齿刀", "切面包刀"],
  P.d("M14 9.5V13H4.5A1.75 1.75 0 0 1 4.5 9.5Z"),
  [P.poly([[5, 13], [6, 14], [7, 13], [8, 14], [9, 13], [10, 14], [11, 13], [12, 14], [13, 13]])],
  -40,
);
{
  const blade = P.d("M14 10v3H6.5c2-2 4.5-3 7.5-3Z");
  const handle = P.rect(14, 10, 8, 3.25, 1.5);
  const parts = tfAll([blade, handle], { r: -40 });
  mk("knife-paring", ["paring knife", "fruit knife", "small knife", "水果刀", "削皮刀", "小刀"], parts, { solid: parts });
}
{
  const blade = P.rect(4, 7, 11, 8, 1.5);
  const hole = P.circle(6.75, 9.75, 1.1);
  const handle = P.rect(15, 9.25, 6, 3.5, 1.5);
  const parts = tfAll([blade, hole, handle], { r: -30 });
  mk("cleaver", ["cleaver", "chopper", "butcher knife", "菜刀", "砍骨刀", "斩骨刀"], parts, { solid: [parts[0], parts[2]], knock: [parts[1]] });
}
{
  const loops = [P.circle(6.5, 17.5, 3), P.circle(17.5, 17.5, 3)];
  const blades = [P.d("M8.5 15.25L18 3"), P.d("M15.5 15.25L6 3")];
  const pivot = P.dot(12, 9.75, 0.6);
  mk("scissors-kitchen", ["kitchen scissors", "shears", "scissors", "厨房剪刀", "剪刀", "多功能剪"], [...loops, ...blades, pivot], {
    solid: loops,
    sec: (h) => h.union(loops.map((l) => h.area(l))),
  });
}
{
  const board = P.rect(2.5, 6, 16, 14, 3);
  const tab = P.d("M18.5 10.5h1.5a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1.5");
  const grain = [P.line(6, 10, 12, 10), P.line(6, 13.5, 14.5, 13.5), P.line(6, 17, 10.5, 17)];
  mk("cutting-board", ["cutting board", "chopping board", "board", "砧板", "菜板", "案板"], [board, tab, ...grain], { solid: [board], knock: grain });
}
{
  const parts = tfAll([P.rect(6, 9.5, 12, 5, 2.5), P.line(2.5, 12, 6, 12), P.line(18, 12, 21.5, 12)], { r: -30 });
  mk("rolling-pin", ["rolling pin", "dough roller", "pin", "擀面杖", "擀面棍", "面棍"], parts, { solid: [parts[0]] });
}
{
  const parts = tfAll([P.d("M9 2.5h6a1 1 0 0 1 1 1v5a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3v-5a1 1 0 0 1 1-1Z"), P.line(12, 11.5, 12, 21.5)], { r: 35 });
  mk("spatula", ["spatula", "scraper", "silicone spatula", "刮刀", "硅胶刮刀", "刮铲"], parts, { solid: [parts[0]] });
}
{
  const head = P.d("M7.5 2.5h9l-1 8.5h-7Z");
  const slots = [P.line(10.5, 5, 10.5, 8.5), P.line(13.5, 5, 13.5, 8.5)];
  const handle = P.line(12, 11, 12, 21.5);
  const parts = tfAll([head, ...slots, handle], { r: 35 });
  mk("turner", ["turner", "spatula", "flipper", "锅铲", "煎铲", "铲子"], parts, { solid: [parts[0]], knock: [parts[1], parts[2]] });
}
{
  const bowl = P.d("M2.5 14h9a4.5 4.5 0 0 1-9 0Z");
  const handle = P.d("M11.5 14.5L17.5 4a1.5 1.5 0 0 1 2.75 1.25");
  mk("ladle", ["ladle", "soup ladle", "scoop", "汤勺", "汤勺子", "长柄勺"], [bowl, handle], { solid: [bowl] });
}
{
  const arms = [P.d("M11 3.5c-1.5 0-2.5 1-3 3L5 20.5"), P.d("M13 3.5c1.5 0 2.5 1 3 3l3 14")];
  const hinge = P.line(11, 3.5, 13, 3.5);
  const tips = [P.line(4, 20.5, 6.5, 20.5), P.line(17.5, 20.5, 20, 20.5)];
  mk("tongs", ["tongs", "kitchen tongs", "food tongs", "夹子", "食品夹", "烧烤夹"], [...arms, hinge, ...tips]);
}
{
  const handle = P.rect(10.5, 14, 3, 7.5, 1.5);
  const loops = [P.d("M12 14C7 11 7 2.5 12 2.5S17 11 12 14Z"), P.line(12, 14, 12, 3.5)];
  const parts = tfAll([handle, ...loops], { r: 30 });
  mk("whisk", ["whisk", "egg whisk", "balloon whisk", "打蛋器", "手动打蛋器", "蛋抽"], parts, { solid: [parts[0]] });
}
{
  const stem = P.line(12, 21.5, 12, 13);
  const fork = P.poly([[6.5, 3.5], [6.5, 8], [12, 13], [17.5, 8], [17.5, 3.5]]);
  const blade = P.line(8.5, 5.5, 15.5, 5.5);
  mk("peeler", ["peeler", "vegetable peeler", "y peeler", "削皮器", "刨皮刀", "削皮刀"], [stem, fork, blade], { w: 2.5 });
}
{
  const body = rp([[6, 6.5], [18, 6.5], [19.5, 21.5], [4.5, 21.5]], 1);
  const handle = P.d("M9 6.5V4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v2.5");
  const holes = [P.line(9, 11, 10, 11), P.line(14, 11, 15, 11), P.line(8.5, 14.5, 9.5, 14.5), P.line(14.5, 14.5, 15.5, 14.5), P.line(8, 18, 9, 18), P.line(15, 18, 16, 18), P.line(11.5, 12.75, 12.5, 12.75), P.line(11.5, 16.25, 12.5, 16.25)];
  mk("grater", ["grater", "cheese grater", "box grater", "刨丝器", "擦丝器", "擦菜板"], [body, handle, ...holes], { solid: [body], knock: holes });
}
const bottleOpener = (() => {
  const headD = P.circle(7.5, 7.5, 4.5);
  const mouth = ell(7, 7, 2, 1.25, -45);
  const handle = P.line(10.5, 10.5, 19.5, 19.5);
  return mk("bottle-opener", ["bottle opener", "opener", "cap lifter", "开瓶器", "启瓶器", "起子"], [headD, mouth, handle], {
    solid: [headD],
    knock: [mouth],
    fill: (h) => h.union(h.sub(h.disc(7.5, 7.5, 5.75), h.area(ell(7, 7, 2.25, 1.5, -45))), h.band(handle, 3)),
  });
})();
alias("bottle-opener", "opener");
{
  const wheel = P.circle(15, 8.5, 3);
  const key = P.d("M15 5.5V3.5h-2.5m2.5 0h2.5");
  const handles = [P.line(12.75, 10.5, 4, 20.5), P.line(15.5, 11.5, 8, 21.5)];
  mk("can-opener", ["can opener", "tin opener", "opener", "开罐器", "罐头刀", "开罐头"], [wheel, key, ...handles], { solid: [wheel] });
}
{
  const handle = P.rect(5, 2.5, 14, 3.5, 1.75);
  const stem = P.line(12, 6, 12, 8.5);
  const spiral = P.d("M12 8.5c2 0 2 2.25 0 2.25s-2 2.25 0 2.25 2 2.25 0 2.25-2 2.25 0 2.25 2 2.25 0 3.5");
  mk("corkscrew", ["corkscrew", "wine opener", "cork", "开瓶器", "红酒开瓶器", "螺旋开瓶器"], [handle, stem, spiral], { solid: [handle] });
}
{
  const body = P.d("M4.5 6h11l-1 13.5a1.5 1.5 0 0 1-1.5 1.5H7a1.5 1.5 0 0 1-1.5-1.5Z");
  const handle = P.d("M15.25 9H18a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 18 16h-3.25");
  const marks = [P.line(7.5, 10, 10.5, 10), P.line(7.5, 13.5, 9.5, 13.5), P.line(7.5, 17, 10.5, 17)];
  mk("measuring-cup", ["measuring cup", "measure", "jug", "量杯", "刻度杯", "计量杯"], [body, handle, ...marks], { solid: [body], knock: marks });
}
{
  const ring = P.circle(5, 18.5, 2.25);
  const handles = [P.line(6.5, 16.75, 12, 9.5), P.line(7.25, 18, 15, 15)];
  const heads = [P.circle(14.25, 6.75, 3.25), P.circle(18, 13.75, 2.5)];
  mk("measuring-spoon", ["measuring spoon", "spoon set", "measure", "量勺", "计量勺", "刻度勺"], [ring, ...handles, ...heads], { solid: heads });
}
{
  const body = P.circle(12, 13.5, 8);
  const pointer = P.line(12, 13.5, 15, 10.5);
  const ticks = [P.line(12, 7.5, 12, 8.5), P.line(6.5, 13.5, 7.5, 13.5), P.line(17.5, 13.5, 16.5, 13.5)];
  const marker = rp([[10.5, 2.5], [13.5, 2.5], [12, 4.5]], 0.4);
  mk("kitchen-timer", ["kitchen timer", "egg timer", "timer", "厨房计时器", "定时器", "计时器"], [body, pointer, ...ticks, marker], {
    solid: [body, marker],
    knock: [pointer, ...ticks],
  });
}
{
  const bowl = P.d("M3.5 9h17a8.5 8 0 0 1-17 0Z");
  const rim = P.line(2, 9, 22, 9);
  const foot = P.line(8.5, 20.5, 15.5, 20.5);
  const holes = [P.dot(8, 12, 0.6), P.dot(12, 12, 0.6), P.dot(16, 12, 0.6), P.dot(10, 15, 0.6), P.dot(14, 15, 0.6)];
  mk("colander", ["colander", "drainer", "strainer bowl", "沥水篮", "滤篮", "淘米篮"], [bowl, rim, foot, ...holes], { solid: [bowl], knock: holes });
}
const strainer = (() => {
  const bowl = P.d("M3 9h11a5.5 5.5 0 0 1-11 0Z");
  const mesh = [P.line(6, 10, 6, 12.5), P.line(8.5, 10, 8.5, 14), P.line(11, 10, 11, 12.5)];
  const rim = P.line(2.5, 9, 14.5, 9);
  const handle = P.line(14.5, 9, 21.5, 6);
  return mk("strainer", ["strainer", "sieve", "mesh strainer", "滤网", "漏勺", "筛网"], [bowl, ...mesh, rim, handle], { solid: [bowl], knock: mesh });
})();
alias("strainer", "sieve");
{
  const bowl = P.d("M4 11h16c0 5-3.5 8.5-8 8.5S4 16 4 11Z");
  const base = P.line(8, 21.5, 16, 21.5);
  const pestle = tfAll([P.rect(12.5, 2, 3.5, 11, 1.75)], { r: 35, at: [14.25, 7.5] })[0];
  mk("mortar-pestle", ["mortar and pestle", "grinding bowl", "pestle", "研钵", "捣蒜器", "研磨钵"], [bowl, base, pestle], { solid: [bowl, pestle] });
}
alias("gloves", "kitchen-glove");
{
  const mitt = P.d("M6.5 21V9.5a5 5 0 0 1 10 0V12l1.75-1.5a1.75 1.75 0 0 1 2.4 2.5L16.5 17v4Z");
  const cuff = P.line(6.5, 17.5, 16.5, 17.5);
  mk("oven-mitt", ["oven mitt", "oven glove", "pot holder", "隔热手套", "烤箱手套", "防烫手套"], [mitt, cuff], { solid: [mitt], knock: [cuff] });
}
{
  const body = rp([[8.5, 7], [15.5, 7], [15.5, 10.5], [19, 11], [17.5, 21.5], [6.5, 21.5], [5, 11], [8.5, 10.5]], 1);
  const strap = P.d("M8.5 7c0-3 1.5-4.5 3.5-4.5s3.5 1.5 3.5 4.5");
  const ties = [P.line(5, 11, 2.5, 13), P.line(19, 11, 21.5, 13)];
  const pocket = P.rect(9.5, 14, 5, 3.5, 0.75);
  mk("apron", ["apron", "kitchen apron", "cooking", "围裙", "厨房围裙", "工作围裙"], [body, strap, ...ties, pocket], { solid: [body], knock: [pocket] });
}

// =====================================================================
// §9 Tableware
// =====================================================================
{
  const rim = P.circle(12, 12, 9);
  const well = P.circle(12, 12, 5.5);
  mk("plate", ["plate", "dinner plate", "dish", "盘子", "餐盘", "碟子"], [rim, well], { solid: [rim], knock: [well] });
}
alias("plate", "dinner-plate", "side-plate");
const bowlD = "M3 10h18c0 5-4 8.5-9 8.5S3 15 3 10Z";
{
  const bowl = P.d(bowlD);
  const foot = P.line(9, 21, 15, 21);
  mk("bowl", ["bowl", "rice bowl", "dish", "碗", "饭碗", "大碗"], [bowl, foot], { solid: [bowl] });
}
alias("bowl", "serving-bowl");
{
  const bowl = P.d("M3 12h18c0 5-4 8-9 8S3 17 3 12Z");
  const spoon = P.line(14.5, 12, 19, 5.5);
  const st = steam([7.5, 11], 3.5, 9);
  mk("soup-bowl", ["soup bowl", "soup", "hot soup", "汤碗", "汤", "热汤"], [bowl, spoon, ...st], { solid: [bowl] });
}
{
  const body = P.d("M4 6h12v11a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z");
  const handle = P.d("M16 9h1.5a3 3 0 0 1 0 6H16");
  mk("mug", ["mug", "cup", "coffee mug", "马克杯", "杯子", "水杯"], [body, handle], { solid: [body] });
}
{
  const glass = P.d("M5 3h14l-1.75 16.25A2 2 0 0 1 15.26 21H8.74a2 2 0 0 1-1.99-1.75Z");
  const level = P.line(6, 10, 18, 10);
  const waterD = "M6.25 10h11.5l-1.2 9.1a1.5 1.5 0 0 1-1.5 1.3H8.95a1.5 1.5 0 0 1-1.5-1.3Z";
  mk("glass", ["glass", "tumbler", "water glass", "玻璃杯", "水杯", "杯子"], [glass, level], {
    fill: (h) => h.union(kit.bands(h, [glass, level]), h.areaD(waterD)),
    sec: (h) => h.areaD(waterD),
  });
}
alias("glass", "water-glass");
{
  const bowl = P.d("M7 3h10c0 5-2 8.5-5 8.5S7 8 7 3Z");
  const stem = P.line(12, 11.5, 12, 20.5);
  const foot = P.line(8, 20.5, 16, 20.5);
  mk("wine-glass", ["wine glass", "red wine", "goblet", "红酒杯", "酒杯", "高脚杯"], [bowl, stem, foot], { solid: [bowl] });
}
{
  const flute = P.d("M9.5 2.5h5c0 6.5-.75 10-2.5 10s-2.5-3.5-2.5-10Z");
  const stem = P.line(12, 12.5, 12, 20.5);
  const foot = P.line(8.5, 20.5, 15.5, 20.5);
  const bubbles = [P.dot(11.5, 6, 0.5), P.dot(12.75, 8.75, 0.5)];
  mk("champagne-glass", ["champagne glass", "flute", "toast", "香槟杯", "笛形杯", "干杯"], [flute, stem, foot, ...bubbles], {
    solid: [flute],
    knock: bubbles,
  });
}
{
  const cone = P.poly([[4, 4], [20, 4], [12, 12.5]], true);
  const stem = P.line(12, 12.5, 12, 20.5);
  const foot = P.line(8, 20.5, 16, 20.5);
  const pick = P.line(13, 7, 18, 2);
  const olive = P.circle(12.5, 7.5, 1.25);
  mk("cocktail-glass", ["cocktail glass", "martini", "cocktail", "鸡尾酒杯", "马天尼杯", "鸡尾酒"], [cone, stem, foot, pick, olive], {
    solid: [cone],
    knock: [olive],
  });
}
{
  const cup = P.d("M5 9.5h11v3a5.5 5.5 0 0 1-11 0Z");
  const handle = P.d("M16 10.5h1a2.5 2.5 0 0 1 0 5h-1.75");
  const saucer = P.line(2.5, 21, 20.5, 21);
  const st = steam([8.5, 12.5], 2.5, 6.5);
  mk("tea-cup", ["tea cup", "teacup", "cup and saucer", "茶杯", "茶盏", "杯碟"], [cup, handle, saucer, ...st], { solid: [cup] });
}
{
  const lid = P.rect(5, 3, 14, 3.5, 1.25);
  const cup = P.poly([[6, 6.5], [18, 6.5], [16.5, 21.5], [7.5, 21.5]], true);
  const sleeve = [P.line(6.6, 11.5, 17.4, 11.5), P.line(7.1, 16.5, 16.9, 16.5)];
  mk("coffee-cup", ["coffee cup", "takeaway cup", "coffee to go", "咖啡杯", "外带咖啡", "纸杯"], [lid, cup, ...sleeve], {
    solid: [lid, cup],
    knock: sleeve,
  });
}
{
  const parts = teapotParts({ dy: 2, s: 1.05 });
  mk("teapot", ["teapot", "tea", "pot", "茶壶", "泡茶壶", "紫砂壶"], parts, { solid: [parts[0]] });
}
{
  const upper = rp([[7.5, 4.5], [15.5, 4.5], [16.25, 11.5], [6.75, 11.5]], 0.75);
  const lower = rp([[6.75, 12.75], [16.25, 12.75], [15.5, 21.5], [7.5, 21.5]], 0.75);
  const spout = P.line(7.5, 4.5, 4.5, 6.5);
  const handle = P.poly([[16, 6.5], [19.5, 6.5], [19.5, 11]]);
  const knob = P.line(11.5, 4.5, 11.5, 2.5);
  mk("coffee-pot", ["coffee pot", "moka pot", "stovetop espresso", "咖啡壶", "摩卡壶", "意式咖啡壶"], [upper, lower, spout, handle, knob], {
    solid: [upper, lower],
  });
}
{
  const body = rp([[7, 3.5], [16, 3.5], [15, 7], [16.5, 10.5], [16.5, 21.5], [5.5, 21.5], [5.5, 10.5], [7, 7]], 1);
  const spout = P.line(7, 3.5, 4.5, 5.25);
  const handle = P.d("M16.5 8.5h1.5A2.5 2.5 0 0 1 20.5 11v3a2.5 2.5 0 0 1-2.5 2.5h-1.5");
  mk("pitcher", ["pitcher", "jug", "water jug", "水壶", "凉水壶", "扎壶"], [body, spout, handle], { solid: [body] });
}
alias("pitcher", "jug");
{
  const body = rp([[10, 2.5], [14, 2.5], [14, 7], [17, 10], [17, 21.5], [7, 21.5], [7, 10], [10, 7]], 1);
  const label = P.rect(9.5, 13, 5, 4.5, 0.75);
  mk("bottle", ["bottle", "glass bottle", "drink", "瓶子", "玻璃瓶", "饮料瓶"], [body, label], { solid: [body], knock: [label] });
}
{
  const cap = P.rect(8, 2.5, 8, 4, 1.25);
  const body = P.rect(7, 7.5, 10, 14, 2.5);
  const band = P.line(7, 11.5, 17, 11.5);
  mk("thermos", ["thermos", "vacuum flask", "insulated bottle", "保温杯", "保温瓶", "保温壶"], [cap, body, band], { solid: [cap, body], knock: [band] });
}
alias("thermos", "flask");
{
  const parts = tfAll([ell(12, 6.5, 3.5, 4.25), P.line(12, 10.75, 12, 21.5)], { r: 30 });
  mk("spoon", ["spoon", "tablespoon", "teaspoon", "勺子", "汤匙", "调羹"], parts, { solid: [parts[0]] });
}
alias("spoon", "teaspoon", "tablespoon", "spoon-cooking");
{
  const blade = P.d("M11 12.5V3.6a.5.5 0 0 1 .8-.4C14 4.8 15 8 15 12.5Z");
  const handle = P.line(13, 12.5, 13, 21.5);
  const parts = tfAll([blade, handle], { r: 30 });
  mk("knife-table", ["table knife", "dinner knife", "butter knife", "餐刀", "西餐刀", "黄油刀"], parts, { solid: [parts[0]], w: 2.75 });
}
{
  const sticks = [P.line(5.5, 21.5, 14.5, 2.5), P.line(9, 21.5, 19, 3.5)];
  mk("chopsticks", ["chopsticks", "eating sticks", "asian food", "筷子", "竹筷", "木筷"], sticks, {
    fill: (h) => h.union(h.band(sticks[0], 2.75), h.band(sticks[1], 2.75)),
  });
}
{
  const cup = P.poly([[5.5, 10], [16.5, 10], [15, 21.5], [7, 21.5]], true);
  const straw = P.poly([[12, 10], [13.5, 4.5], [18.5, 2.5]]);
  const lid = P.line(4.5, 10, 17.5, 10);
  mk("straw", ["straw", "drinking straw", "drink", "吸管", "饮料吸管", "吸管杯"], [cup, lid, straw], { solid: [cup] });
}
{
  const tray = P.rect(2.5, 6.5, 19, 11, 2.5);
  const slots = [P.line(4.75, 12, 6, 12), P.line(18, 12, 19.25, 12)];
  const rim = P.rect(7.5, 9.5, 9, 5, 1);
  mk("tray", ["tray", "serving tray", "platter", "托盘", "餐盘", "茶盘"], [tray, ...slots, rim], { solid: [tray], knock: [...slots, rim] });
}
{
  const dome = P.d("M4 17a8 8 0 0 1 16 0Z");
  const knob = P.circle(12, 7, 1.25);
  const plate = P.line(2.5, 19.5, 21.5, 19.5);
  mk("serving-plate", ["serving plate", "cloche", "platter", "上菜盘", "餐罩", "大盘"], [dome, knob, plate], { solid: [dome, knob] });
}
{
  const body = P.rect(3, 8.5, 18, 12, 2.5);
  const handle = P.d("M8.5 8.5V5.5h7v3");
  const seam = P.line(3, 12.5, 21, 12.5);
  const latch = P.line(12, 12.5, 12, 15);
  mk("lunch-box", ["lunch box", "lunchbox", "meal box", "饭盒", "午餐盒", "便当盒"], [body, handle, seam, latch], { solid: [body], knock: [seam, latch] });
}
const foodContainer = (() => {
  const body = P.d("M4.5 11h15l-1.25 8.25a2 2 0 0 1-2 1.75h-8.5a2 2 0 0 1-2-1.75Z");
  const lidD = P.rect(3, 6.5, 18, 3.25, 1.25);
  const clips = [P.line(7, 6.5, 7, 9.75), P.line(17, 6.5, 17, 9.75)];
  return mk("food-container", ["food container", "storage container", "tupperware", "保鲜盒", "食品盒", "密封盒"], [body, lidD, ...clips], {
    solid: [body, lidD],
    knock: clips,
  });
})();
{
  const box = P.rect(3, 4, 18, 16, 2.5);
  const walls = [P.line(11, 4, 11, 20), P.line(11, 12, 21, 12)];
  mk("bento-box", ["bento box", "bento", "compartment box", "便当盒", "分格饭盒", "日式便当"], [box, ...walls], { solid: [box], knock: walls });
}

// =====================================================================
// §10 Food Storage
// =====================================================================
{
  const lid = P.rect(5, 3, 14, 3.5, 1.25);
  const body = P.rect(5.5, 7.5, 13, 14, 3);
  const label = P.line(9, 14, 15, 14);
  mk("storage-jar", ["storage jar", "glass jar", "canister", "储物罐", "密封罐", "玻璃罐"], [lid, body, label], { solid: [lid, body], knock: [label] });
}
alias("storage-jar", "glass-jar");
{
  const lid = P.rect(6, 2.5, 12, 4, 1);
  const ridges = [P.line(9, 3.5, 9, 5.5), P.line(12, 3.5, 12, 5.5), P.line(15, 3.5, 15, 5.5)];
  const body = P.d("M6.5 6.5h11v2c1.5 1 2 2.5 2 4v7a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-7c0-1.5.5-3 2-4Z");
  mk("mason-jar", ["mason jar", "canning jar", "screw jar", "梅森罐", "玻璃密封罐", "旋盖罐"], [lid, ...ridges, body], {
    solid: [lid],
    knock: ridges,
    sec: (h) => h.area(body),
  });
}
{
  const cap = P.rect(7, 3, 10, 4.5, 1.5);
  const holes = [P.dot(10, 5.25, 0.5), P.dot(12, 5.25, 0.5), P.dot(14, 5.25, 0.5)];
  const body = P.rect(7, 8.5, 10, 13, 2);
  const label = P.line(10, 14.5, 14, 14.5);
  mk("spice-jar", ["spice jar", "seasoning", "shaker", "调料瓶", "调味罐", "香料瓶"], [cap, ...holes, body, label], {
    solid: [cap, body],
    knock: [...holes, label],
  });
}
{
  const body = P.rect(6, 6.5, 12, 15, 2);
  const lid = P.d("M6 6.5l1.25-4h9.5l1.25 4");
  const level = P.line(6, 12, 18, 12);
  const grains = [P.dot(9.5, 15.5, 0.5), P.dot(14, 16.5, 0.5), P.dot(11.5, 18.5, 0.5)];
  mk("cereal-container", ["cereal container", "dry food dispenser", "grain bin", "米桶", "谷物罐", "储粮桶"], [body, lid, level, ...grains], {
    solid: [body],
    knock: [level, ...grains],
  });
}
{
  const lid = P.rect(2.5, 6.5, 19, 4, 1.5);
  const body = P.rect(3.5, 11.75, 17, 9.75, 2);
  const flake = [90, 30, -30].map((d) => {
    const r = (d * Math.PI) / 180;
    const dx = +(Math.cos(r) * 2.75).toFixed(2);
    const dy = +(Math.sin(r) * 2.75).toFixed(2);
    return P.line(12 - dx, 16.5 - dy, 12 + dx, 16.5 + dy);
  });
  const handle = P.d("M8 6.5V4h8v2.5");
  mk("cooler-box", ["cooler box", "ice chest", "cool box", "保温箱", "冷藏箱", "冰桶"], [lid, body, ...flake, handle], { solid: [lid, body], knock: flake });
}
const zipBag = (() => {
  const bag = P.rect(4, 3.5, 16, 18, 2);
  const zip = P.line(4, 8, 20, 8);
  const slider = P.rect(14.5, 6.5, 3, 3, 0.75);
  return mk("zip-bag", ["zip bag", "ziplock", "resealable bag", "密封袋", "自封袋", "保鲜袋"], [bag, zip, slider], {
    fill: (h) => h.union(h.sub(h.area(bag), h.band(zip, 1.5)), kit.bands(h, [bag]), h.rrect(13.75, 5.75, 4.5, 4.5, 1)),
    sec: (h) => h.area(bag),
  });
})();
alias("zip-bag", "food-bag");
{
  const bag = P.rect(6, 3.5, 12, 17, 2);
  const valve = P.circle(12, 12, 2.25);
  const arrows = [P.poly([[2.5, 9.5], [4.5, 12], [2.5, 14.5]]), P.poly([[21.5, 9.5], [19.5, 12], [21.5, 14.5]])];
  mk("vacuum-bag", ["vacuum bag", "vacuum seal bag", "compression bag", "真空袋", "压缩袋", "抽真空袋"], [bag, valve, ...arrows], {
    solid: [bag],
    knock: [valve],
  });
}
{
  const box = P.rect(2.5, 6, 19, 6, 2);
  const roll = P.circle(6, 9, 1.25);
  const sheet = P.d("M7 12v8.5h10.5V12");
  const edge = P.line(9, 16, 15, 16);
  mk("cling-film", ["cling film", "plastic wrap", "food wrap", "保鲜膜", "保鲜膜盒", "食品膜"], [box, roll, sheet, edge], {
    solid: [box],
    knock: [roll],
    sec: (h) => h.union(h.area(box), h.areaD("M7 12v8.5h10.5V12Z")),
  });
}
{
  const roll = P.rect(3, 4.5, 18, 5.5, 2.75);
  const end = ell(5.75, 7.25, 1, 1.5);
  const sheet = P.poly([[5, 10], [5, 19], [7.5, 21], [10, 19], [12.5, 21], [15, 19], [17, 21], [19, 19], [19, 10]]);
  mk("aluminum-foil", ["aluminum foil", "tin foil", "foil", "锡纸", "铝箔纸", "锡箔"], [roll, end, sheet], { solid: [roll], knock: [end] });
}
badge(zipBag, SNOW, { name: "freezer-bag", tags: ["freezer bag", "frozen", "ice bag", "冷冻袋", "冷冻保鲜袋", "冰冻袋"] });
const wineRack = (() => {
  const frame = P.rect(3, 4, 18, 16, 2);
  const ends = [7.5, 12, 16.5].flatMap((x) => [P.circle(x, 9, 2), P.circle(x, 15, 2)]);
  return mk("wine-rack", ["wine rack", "bottle rack", "wine storage", "酒架", "红酒架", "酒瓶架"], [frame, ...ends], {
    sec: (h) => h.area(frame),
  });
})();
alias("wine-rack", "bottle-rack");
{
  const lid = P.rect(3, 6, 18, 4, 1.25);
  const body = P.d("M4.5 11h15v8a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2Z");
  const label = P.rect(9, 13.5, 6, 3.5, 0.75);
  mk("pantry-box", ["pantry box", "storage box", "food box", "储物盒", "收纳盒", "杂粮盒"], [lid, body, label], { solid: [lid, body], knock: [label] });
}
badge(foodContainer, SNOW, { name: "refrigerator-box", tags: ["refrigerator box", "fridge container", "crisper", "冰箱收纳盒", "冰箱保鲜盒", "冷藏盒"] });

// =====================================================================
// §11 Bathroom
// =====================================================================
{
  const rim = P.line(2, 11, 22, 11);
  const tub = P.d("M3 11h18v3.5a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 14.5Z");
  const feet = [P.line(6.5, 19, 5.5, 21.5), P.line(17.5, 19, 18.5, 21.5)];
  const tap = P.d("M5 11V5.5a2.5 2.5 0 0 1 5 0V6");
  mk("bathtub", ["bathtub", "bath", "tub", "浴缸", "浴盆", "泡澡"], [rim, tub, ...feet, tap], { solid: [tub] });
}
{
  const tub = P.d("M2.5 8.5h19l-1.5 7.5a4 4 0 0 1-3.9 3H7.9A4 4 0 0 1 4 16Z");
  const feet = [P.circle(7, 20.75, 1), P.circle(17, 20.75, 1)];
  const tap = P.d("M19.5 8.5V4h-2.5");
  mk("freestanding-tub", ["freestanding tub", "clawfoot tub", "slipper bath", "独立浴缸", "独立式浴缸", "猫脚浴缸"], [tub, ...feet, tap], { solid: [tub, ...feet] });
}
alias("shower", "shower-head");
{
  const pipe = P.line(12, 2.5, 12, 5.5);
  const headD = P.rect(4, 5.5, 16, 3, 1.5);
  const drops = [6.5, 9.5, 12.5, 15.5, 18.5].map((x, i) => P.line(x, i % 2 ? 12.5 : 11.5, x, i % 2 ? 14.5 : 13.5)).concat(
    [8, 11, 14, 17].map((x, i) => P.line(x, i % 2 ? 18 : 17, x, i % 2 ? 20 : 19)),
  );
  mk("rain-shower", ["rain shower", "overhead shower", "ceiling shower", "顶喷花洒", "淋浴顶喷", "大花洒"], [pipe, headD, ...drops], { solid: [headD] });
}
{
  const handle = P.line(6, 20, 12.5, 9.5);
  const headD = ell(14.75, 6.25, 3.75, 2.25, -35);
  const hose = P.d("M6 20c-1.5 1.5-3.5.5-3.5-1.5");
  const drops = [P.line(16.5, 11, 17.5, 12.5), P.line(19, 9.5, 20.25, 11), P.line(18.75, 13.5, 19.75, 15)];
  mk("hand-shower", ["hand shower", "handheld shower", "shower wand", "手持花洒", "花洒", "淋浴喷头"], [handle, headD, hose, ...drops], { solid: [headD] });
}
{
  const frame = P.rect(4, 2.5, 16, 19, 1);
  const split = P.line(12, 2.5, 12, 21.5);
  const handle = P.line(14, 10, 14, 14);
  const shine = [P.line(6.5, 8.5, 9, 6), P.line(6.5, 11.5, 8, 10)];
  mk("shower-door", ["shower door", "glass door", "shower enclosure", "淋浴门", "淋浴房", "玻璃隔断"], [frame, split, handle, ...shine], {
    sec: (h) => h.area(frame),
  });
}
{
  const rod = P.line(2.5, 3, 21.5, 3);
  const curtain = P.d("M4 4.5h11V21c-1 .5-2 .5-2.75 0s-1.75-.5-2.75 0-2 .5-2.75 0S5 21.5 4 21Z");
  const folds = [P.line(7, 7, 7, 18.5), P.line(10, 7, 10, 18.5), P.line(13, 7, 13, 18.5)];
  mk("shower-curtain", ["shower curtain", "bath curtain", "curtain", "浴帘", "淋浴帘", "防水帘"], [rod, curtain, ...folds], { solid: [curtain], knock: folds });
}
const toiletParts = () => [P.rect(3.5, 3, 6.5, 9, 1.25), P.d("M3.5 12.5h17c0 3-2 5-5 5.5l.5 3.5h-8l.5-3.5c-3-.5-5-2.5-5-5.5Z"), P.line(5.5, 6, 8, 6)];
{
  const [tank, bowl, lever] = toiletParts();
  mk("toilet", ["toilet", "wc", "lavatory", "马桶", "坐便器", "厕所"], [tank, bowl, lever], { solid: [tank, bowl], knock: [lever] });
}
{
  const lidUp = P.rect(6.5, 2.5, 11, 4, 2);
  const seat = ell(12, 14.5, 6.5, 7);
  const hole = ell(12, 15, 3.25, 4);
  mk("toilet-seat", ["toilet seat", "seat cover", "lid", "马桶圈", "马桶盖", "坐圈"], [lidUp, seat, hole], {
    fill: (h) => h.union(h.rrect(5.25, 1.25, 13.5, 6.5, 3), h.sub(h.area(ell(12, 14.5, 7.75, 8.25)), h.area(ell(12, 15, 2.5, 3.25)))),
    sec: (h) => h.area(seat),
  });
}
{
  const bowl = P.d("M3 12h18c0 4-3 6.5-6 7l.5 2.5h-7l.5-2.5c-3-.5-6-3-6-7Z");
  const tap = P.d("M12 12V8h4");
  const jet = P.d("M16.5 8c1.5 0 2.25 1 2.25 2.5");
  mk("bidet", ["bidet", "washlet", "bathroom", "坐浴盆", "妇洗器", "净身盆"], [bowl, tap, jet], { solid: [bowl] });
}
{
  const body = P.d("M7 3h10v10a5 5 0 0 1-10 0Z");
  const inner = P.d("M9.5 9v3.5a2.5 2.5 0 0 0 5 0V9");
  const drain = P.line(12, 18, 12, 21.5);
  mk("urinal", ["urinal", "mens room", "restroom", "小便池", "小便斗", "男厕"], [body, inner, drain], { solid: [body], knock: [inner] });
}
{
  const bowl = P.d("M4 13h16c0 4-3.5 6.5-8 6.5S4 17 4 13Z");
  const tap = P.d("M9.5 13V6.5A2.5 2.5 0 0 1 12 4h.5A2.5 2.5 0 0 1 15 6.5V8");
  const counter = P.line(2, 13, 22, 13);
  mk("basin", ["basin", "wash basin", "bathroom sink", "洗手盆", "面盆", "洗脸盆"], [bowl, tap, counter], { solid: [bowl] });
}
alias("basin", "sink-bathroom");
{
  const counter = P.line(2.5, 11, 21.5, 11);
  const cab = P.rect(4, 11, 16, 10.5, 1.5);
  const doors = [P.line(12, 13, 12, 21.5), P.dot(10, 15.5, 0.5), P.dot(14, 15.5, 0.5)];
  const tap = P.d("M7 11V6.5h3.5V8");
  mk("vanity-sink", ["vanity sink", "vanity unit", "washstand", "浴室柜", "洗手台", "台盆柜"], [counter, cab, ...doors, tap], { solid: [cab], knock: doors });
}
const faucet = (() => {
  const column = P.line(7, 21, 7, 9);
  const spout = P.d("M7 9h7a3 3 0 0 1 3 3v1");
  const handle = [P.line(4, 5.5, 10, 5.5), P.line(7, 5.5, 7, 9)];
  const base = P.line(4, 21, 10, 21);
  const drop = P.d("M17 15.5c.75 1 1.25 1.75 1.25 2.5a1.25 1.25 0 0 1-2.5 0c0-.75.5-1.5 1.25-2.5Z");
  return mk("faucet", ["faucet", "tap", "water tap", "水龙头", "龙头", "水嘴"], [column, spout, ...handle, base, drop], { solid: [drop] });
})();
badge(faucet, FLAME, { name: "faucet-hot", tags: ["hot water", "hot tap", "faucet hot", "热水龙头", "热水", "热水阀"] });
badge(faucet, SNOW, { name: "faucet-cold", tags: ["cold water", "cold tap", "faucet cold", "冷水龙头", "冷水", "冷水阀"] });
{
  const mirror = ell(12, 11.5, 6.5, 8.5);
  const shine = [P.line(9, 9.5, 11, 7), P.line(9.5, 12.5, 13, 9)];
  mk("mirror-bathroom", ["bathroom mirror", "mirror", "vanity mirror", "浴室镜", "镜子", "梳妆镜"], [mirror, ...shine], { solid: [mirror], knock: shine });
}
{
  const box = P.rect(4, 3, 16, 15, 2);
  const split = P.line(12, 3, 12, 18);
  const shine = [P.line(6.5, 8, 9, 5.5), P.line(14.5, 8, 17, 5.5)];
  const shelf = P.line(5, 21, 19, 21);
  mk("mirror-cabinet", ["mirror cabinet", "medicine cabinet", "wall cabinet", "镜柜", "浴室镜柜", "收纳镜柜"], [box, split, ...shine, shelf], {
    sec: (h) => h.area(box),
  });
}
{
  const cab = P.rect(5, 2.5, 14, 17, 1.5);
  const split = P.line(12, 2.5, 12, 19.5);
  const knobs = [P.dot(10, 11, 0.5), P.dot(14, 11, 0.5)];
  const legs = [P.line(7, 19.5, 7, 21.5), P.line(17, 19.5, 17, 21.5)];
  mk("bathroom-cabinet", ["bathroom cabinet", "storage cabinet", "linen cabinet", "浴室柜", "储物柜", "卫浴柜"], [cab, split, ...knobs, ...legs], {
    solid: [cab],
    knock: [split, ...knobs],
  });
}
alias("towel", "towel-rack");
{
  const mount = P.rect(2.5, 8, 3.5, 6, 1.25);
  const stem = P.line(6, 11, 7.5, 11);
  const ring = P.circle(13.5, 11.5, 6);
  const towelMark = P.d("M10 16c2.25 1.25 4.75 1.25 7 0");
  mk("towel-ring", ["towel ring", "towel holder", "hand towel ring", "毛巾环", "毛巾圈", "挂毛巾"], [mount, stem, ring, towelMark], {
    solid: [mount],
    sec: (h) => h.disc(13.5, 11.5, 6),
  });
}
{
  const stack = [P.rect(3, 13, 18, 4, 1.5), P.rect(4.5, 9, 15, 4, 1.5), P.rect(6, 5, 12, 4, 1.5)];
  const base = P.line(3, 20, 21, 20);
  mk("bath-towel", ["bath towel", "folded towels", "towels", "浴巾", "叠好的毛巾", "大毛巾"], [...stack, base], {
    sec: (h) => h.union(stack.map((s) => h.area(s))),
  });
}
{
  const roll = P.circle(9, 12, 5.5);
  const spiral = P.d("M9 12a1.5 1.5 0 0 1 3 0 3 3 0 0 1-3 3");
  const tail = P.d("M9 17.5h9.5l2-3.5-2-3.5H14");
  mk("hand-towel", ["hand towel", "rolled towel", "face towel", "毛巾", "小毛巾", "面巾"], [roll, spiral, tail], { solid: [roll], knock: [spiral] });
}
{
  const robe = rp([[8, 3], [16, 3], [20.5, 8.5], [18.5, 11.5], [17, 10.5], [17, 21.5], [7, 21.5], [7, 10.5], [5.5, 11.5], [3.5, 8.5]], 1);
  const collar = P.poly([[9, 3], [12, 9], [15, 3]]);
  const belt = [P.line(7, 13.5, 17, 13.5), P.line(12, 13.5, 10.5, 17)];
  mk("bathrobe", ["bathrobe", "robe", "dressing gown", "浴袍", "睡袍", "浴衣"], [robe, collar, ...belt], { solid: [robe], knock: [collar, ...belt] });
}
{
  const bar = tfAll([P.rect(3, 12, 14, 8, 3)], { r: -12, at: [10, 16] })[0];
  const bubbles = [P.circle(17.5, 6.5, 2.25), P.circle(21, 10.5, 1), P.circle(13, 4.5, 1.25)];
  mk("soap", ["soap", "soap bar", "wash", "肥皂", "香皂", "皂"], [bar, ...bubbles], { solid: [bar] });
}
{
  const pump = P.poly([[12, 7], [12, 3.5], [16.5, 3.5], [16.5, 5]]);
  const neck = P.rect(9.5, 7, 5, 3, 0.75);
  const body = P.rect(6, 10, 12, 11.5, 2.5);
  const label = P.line(9.5, 15.5, 14.5, 15.5);
  mk("soap-dispenser", ["soap dispenser", "pump bottle", "hand wash", "洗手液", "皂液器", "洗手液瓶"], [pump, neck, body, label], {
    solid: [neck, body],
    knock: [label],
  });
}
{
  const handle = P.line(12, 21.5, 12, 9);
  const headD = P.rect(10.75, 2.5, 3.5, 6.5, 1.5);
  const bristles = [P.line(15, 3.5, 17, 3.5), P.line(15, 5.75, 17, 5.75), P.line(15, 8, 17, 8)];
  const parts = tfAll([handle, headD, ...bristles], { r: 30 });
  mk("toothbrush", ["toothbrush", "tooth brush", "dental", "牙刷", "手动牙刷", "刷牙"], parts, { solid: [parts[1]] });
}
{
  const body = P.rect(8.5, 10.5, 7, 11, 3.5);
  const neck = P.line(12, 10.5, 12, 6.5);
  const headD = P.rect(10.5, 2.5, 3, 4, 1.25);
  const btn = P.circle(12, 14.5, 1.25);
  mk("electric-toothbrush", ["electric toothbrush", "sonic toothbrush", "power brush", "电动牙刷", "声波牙刷", "充电牙刷"], [body, neck, headD, btn], {
    solid: [body, headD],
    knock: [btn],
  });
}
{
  const tube = rp([[3, 8.5], [15, 9.5], [15, 14.5], [3, 15.5]], 0.75);
  const crimp = P.line(5, 9, 5, 15);
  const cap = P.rect(15, 10, 3, 4, 0.75);
  const paste = P.d("M18 12c2.5 0 3.5-1.5 3.5-3.5");
  const parts = tfAll([tube, crimp, cap, paste], { r: -20 });
  mk("toothpaste", ["toothpaste", "tooth paste", "tube", "牙膏", "牙膏管", "刷牙"], parts, { solid: [parts[0], parts[2]], knock: [parts[1]] });
}
{
  const cup = P.d("M6 11h11l-1.5 9a1.5 1.5 0 0 1-1.5 1.25H9A1.5 1.5 0 0 1 7.5 20Z");
  const brush = P.line(11, 11, 7.5, 3.5);
  const headD = P.line(7.5, 3.5, 6.5, 6);
  mk("tooth-cup", ["tooth cup", "toothbrush cup", "rinse cup", "漱口杯", "牙刷杯", "刷牙杯"], [cup, brush, headD], { solid: [cup] });
}
{
  const handle = P.d("M12 21V11");
  const arms = [P.line(12, 11, 7.5, 5), P.line(12, 11, 16.5, 5)];
  const string = P.line(7.5, 5, 16.5, 5);
  const grip = [P.line(10.5, 16, 13.5, 16), P.line(10.5, 18.5, 13.5, 18.5)];
  mk("floss", ["floss", "dental floss", "flosser", "牙线", "牙线棒", "洁牙线"], [handle, ...arms, string, ...grip], {
    sec: (h) => h.union(h.band(handle, 2.5), h.band(string, 2.5)),
  });
}
{
  const cap = P.rect(8, 2.5, 8, 4, 1);
  const body = P.d("M7 6.5h10l1 3v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-10Z");
  const wave = water(14, 6.5, 17.5, 0.9, 3.5);
  mk("mouthwash", ["mouthwash", "mouth rinse", "oral care", "漱口水", "口腔清洁", "含漱液"], [cap, body, wave], { solid: [cap, body], knock: [wave] });
}
const shampoo = (() => {
  const cap = P.rect(9, 2.5, 6, 3, 1);
  const body = P.d("M7.5 5.5h9a1 1 0 0 1 1 1V19a2.5 2.5 0 0 1-2.5 2.5H9A2.5 2.5 0 0 1 6.5 19V6.5a1 1 0 0 1 1-1Z");
  const drop = P.d("M12 10.5c1.25 1.5 2 2.5 2 3.75a2 2 0 0 1-4 0c0-1.25.75-2.25 2-3.75Z");
  return mk("shampoo", ["shampoo", "hair wash", "shampoo bottle", "洗发水", "洗发露", "香波"], [cap, body, drop], { solid: [cap, body], knock: [drop] });
})();
{
  const body = P.d("M6.5 2.5h11L16 16.5H8Z");
  const cap = P.rect(8.5, 16.5, 7, 5, 1.25);
  const label = [P.line(9.5, 7, 14.5, 7), P.line(10, 10, 14, 10)];
  mk("conditioner", ["conditioner", "hair conditioner", "rinse", "护发素", "润发乳", "发膜"], [body, cap, ...label], {
    fill: (h) => h.union(h.sub(h.union(h.area(body), h.band(body, 2.5)), kit.bands(h, label, 1.5), h.band(P.line(5, 16.5, 19, 16.5), 1.5)), h.rrect(7.25, 17.25, 9.5, 5.5, 1.75)),
    sec: (h) => h.union(h.area(body), h.area(cap)),
  });
}
badge(shampoo, BUBBLES, { name: "body-wash", tags: ["body wash", "shower gel", "bath foam", "沐浴露", "沐浴液", "浴液"] });
{
  const sponge = P.rect(3, 7, 18, 10, 3);
  const layer = P.line(3, 11, 21, 11);
  const pores = [P.dot(7, 14, 0.6), P.dot(11, 14.5, 0.6), P.dot(15, 13.75, 0.6), P.dot(18, 14.75, 0.6)];
  mk("sponge", ["sponge", "scrub sponge", "dish sponge", "海绵", "洗碗海绵", "海绵擦"], [sponge, layer, ...pores], { solid: [sponge], knock: [layer, ...pores] });
}
{
  const ball = P.circle(12, 14, 7);
  const mesh = [P.d("M6 11c3 2 9 2 12 0"), P.d("M5.5 15.5c3.5 2 9.5 2 13 0"), P.d("M12 7c-2 4-2 10 0 14")];
  const loop = P.d("M12 7V5a2 2 0 0 1 4 0");
  mk("loofah", ["loofah", "bath puff", "shower sponge", "沐浴球", "浴花", "搓澡球"], [ball, ...mesh, loop], { solid: [ball], knock: mesh });
}
{
  const headD = P.rect(5.5, 2.5, 13, 6, 2);
  const foil = [P.line(9, 4.5, 9, 6.5), P.line(12, 4.5, 12, 6.5), P.line(15, 4.5, 15, 6.5)];
  const body = P.d("M7 10h10l-1 11.5H8Z");
  const btn = P.circle(12, 14.5, 1.25);
  mk("shaver", ["shaver", "electric shaver", "electric razor", "剃须刀", "电动剃须刀", "刮胡刀"], [headD, ...foil, body, btn], {
    solid: [headD, body],
    knock: [...foil, btn],
  });
}
{
  const barrel = P.rect(6, 3.5, 13.5, 7.5, 3.75);
  const nozzle = P.rect(2.5, 5, 3.5, 4.5, 1);
  const handle = P.rect(13, 11, 3.75, 10, 1.75);
  const vent = P.circle(15.75, 7.25, 1.5);
  mk("hair-dryer", ["hair dryer", "blow dryer", "hairdryer", "吹风机", "电吹风", "风筒"], [barrel, nozzle, handle, vent], {
    solid: [barrel, nozzle, handle],
    knock: [vent],
  });
}
{
  const pad = P.rect(3, 3, 18, 18, 4);
  const display = P.rect(8.5, 5.5, 7, 3.5, 1);
  const feet = [ell(9, 15, 1.75, 3), ell(15, 15, 1.75, 3)];
  mk("scale-body", ["bathroom scale", "body scale", "weight scale", "体重秤", "电子秤", "称重"], [pad, display, ...feet], { solid: [pad], knock: [display, ...feet] });
}
{
  const front = ell(8, 10, 4.5, 6);
  const hole = ell(8, 10, 1.5, 2);
  const body = P.d("M8 4h8.5a4.5 6 0 0 1 0 12H8");
  const sheet = P.d("M16.5 16v5.5H10");
  mk("toilet-paper", ["toilet paper", "tissue roll", "loo roll", "卫生纸", "厕纸", "卷纸"], [front, hole, body, sheet], {
    solid: [front],
    knock: [hole],
    sec: (h) => h.union(h.area(front), h.areaD("M8 4h8.5a4.5 6 0 0 1 0 12H8Z")),
  });
}
{
  const box = P.rect(3, 11.5, 18, 9.5, 2);
  const slot = P.line(8, 11.5, 16, 11.5);
  const sheet = P.d("M8.5 11.5c0-3 1.75-4.25 1.75-7 2 1.25 4.25.75 5.75-1 .5 2.75-1 5-1 8");
  mk("tissue", ["tissue", "tissue box", "facial tissue", "纸巾", "抽纸", "纸巾盒"], [box, slot, sheet], { solid: [box], knock: [slot] });
}
alias("trash", "trash-bin-bathroom");
{
  const mat = P.rect(3, 6, 18, 12, 2.5);
  const texture = [water(10, 5.5, 18.5, 0.8, 3.25), water(14, 5.5, 18.5, 0.8, 3.25)];
  mk("bath-mat", ["bath mat", "bathroom rug", "mat", "浴室地垫", "防滑垫", "地垫"], [mat, ...texture], { solid: [mat], knock: texture });
}

module.exports = { defs, aliases };
