// Set 120: Home — Home & Building, Rooms (home-icon-library §1–§2).
// Houses share one gable language (eaves overhang, 2px walls); room types are a key object
// inside a rounded room frame, so they never read as the bare furniture icons.
// Variants reuse their base with a badge; synonyms are aliases.
const kit = require("../home-kit.cjs")();
const { P, mk, rp, T, primD, look, badge, alias, defs, aliases } = kit;

const bandsOf = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
/** Solid area of a closed prim grown to the stroke's outer edge. */
const grown = (h, p) => h.union(h.area(p), h.band(p, 2.5));

// =====================================================================
// §1 Home & Building
// =====================================================================
alias("home", "home-filled", "home-outline");

const house = (() => {
  const roof = P.poly([[2.5, 11.5], [12, 3.5], [21.5, 11.5]]);
  const walls = P.poly([[5, 9.5], [5, 20.5], [19, 20.5], [19, 9.5]]);
  const chimney = P.poly([[15.75, 6.25], [15.75, 3.5], [18, 3.5], [18, 8.15]]);
  const win = P.rect(9.5, 12.5, 5, 4, 0.75);
  const body = "M5 9.4 12 3.5l7 5.9V20.5H5Z";
  const def = mk("house", ["house", "home", "residence", "房屋", "住房", "住宅"], [roof, walls, chimney, win], {
    fill: (h) => h.sub(h.union(h.areaD(body), bandsOf(h, [roof, walls, chimney])), h.band(win, 1.5)),
    sec: (h) => h.areaD(body),
  });
  // Badged variants drop the window, which the badge zone would cut in half.
  return { ...def, stroke: [roof, walls, chimney], fill: (h) => h.union(h.areaD(body), bandsOf(h, [roof, walls, chimney])) };
})();
{
  const shell = rp([[4, 10], [12, 3.5], [20, 10], [20, 20.5], [4, 20.5]], 1);
  const door = P.d("M10 20.5v-4a2 2 0 0 1 4 0v4");
  mk("house-2", ["house", "home alt", "dwelling", "小房子", "房子", "住宅"], [shell, door], { solid: [shell], knock: [door] });
}
for (const [b, name, zh, en] of [
  ["plus", "house-add", "添加房屋", "add house"],
  ["minus", "house-remove", "移除房屋", "remove house"],
  ["check", "house-check", "房屋已确认", "house verified"],
  ["alert", "house-warning", "房屋警告", "house warning"],
  ["lock", "house-lock", "房屋上锁", "house locked"],
  ["unlock", "house-unlock", "房屋解锁", "house unlocked"],
  ["heart", "house-heart", "收藏房屋", "favorite house"],
  ["star", "house-star", "星标房屋", "starred house"],
  ["settings", "house-settings", "房屋设置", "house settings"],
  ["search", "house-search", "搜索房屋", "find house"],
]) {
  badge(house, b, { name, tags: [en, "house", "home", zh, "房屋", "住宅"] });
}

{
  const body = P.rect(6, 3, 12, 18.5, 1.5);
  const slabs = [P.line(3.5, 8.5, 20.5, 8.5), P.line(3.5, 13.5, 20.5, 13.5)];
  const wins = [P.line(9, 5.75, 10, 5.75), P.line(14, 5.75, 15, 5.75), P.line(9, 11, 10, 11), P.line(14, 11, 15, 11)];
  const door = P.d("M10.5 21.5v-3.5a1.5 1.5 0 0 1 3 0v3.5");
  mk("apartment", ["apartment", "flat", "condo", "公寓", "公寓楼", "住宅单元"], [body, ...slabs, ...wins, door], {
    fill: (h) => h.union(h.sub(grown(h, body), bandsOf(h, [...wins, door], 1.5)), bandsOf(h, slabs)),
    sec: (h) => h.area(body),
  });
}
{
  const tall = P.rect(3, 2.5, 9.5, 19, 1.5);
  const low = P.poly([[12.5, 8], [19.5, 8], [21, 9.5], [21, 21.5], [12.5, 21.5]]);
  const wins = [
    P.line(6.25, 6.5, 6.75, 6.5), P.line(9, 6.5, 9.5, 6.5), P.line(6.25, 10.5, 6.75, 10.5), P.line(9, 10.5, 9.5, 10.5),
    P.line(6.25, 14.5, 6.75, 14.5), P.line(9, 14.5, 9.5, 14.5), P.line(15.5, 12.5, 18, 12.5), P.line(15.5, 16.5, 18, 16.5),
  ];
  mk("apartment-building", ["apartment building", "residential block", "tower", "公寓大楼", "住宅楼", "楼房"], [tall, low, ...wins], {
    fill: (h) => h.sub(h.union(grown(h, tall), h.areaD("M12.5 8h7l1.5 1.5v12h-8.5Z"), bandsOf(h, [low])), bandsOf(h, wins, 1.5)),
    sec: (h) => h.area(tall),
  });
  alias("apartment-building", "residential-building");
}
{
  const main = rp([[3, 21], [3, 10.5], [9, 4.5], [15, 10.5], [15, 21]], 0.75);
  const wing = P.poly([[15, 11], [21, 11], [21, 21]]);
  const base = P.line(2.5, 21, 21.5, 21);
  const door = P.d("M7.5 21v-3a1.5 1.5 0 0 1 3 0v3");
  const wins = [P.line(17.5, 15, 18.5, 15), P.line(8, 12, 10, 12)];
  mk("villa", ["villa", "mansion", "large house", "别墅", "独栋别墅", "豪宅"], [main, wing, base, door, ...wins], {
    fill: (h) => h.union(h.sub(grown(h, main), bandsOf(h, [door, wins[1]], 1.5)), h.sub(h.union(h.areaD("M15 11h6v10h-6Z"), bandsOf(h, [wing])), h.band(wins[0], 1.5)), h.band(base, 2.5)),
    sec: (h) => h.area(main),
  });
}
{
  const roof = P.poly([[2, 11], [5.33, 7], [8.67, 11], [12, 7], [15.33, 11], [18.67, 7], [22, 11]]);
  const walls = P.poly([[3, 10], [3, 20.5], [21, 20.5], [21, 10]]);
  const party = [P.line(8.67, 11, 8.67, 20.5), P.line(15.33, 11, 15.33, 20.5)];
  const doors = [5.83, 12, 18.17].map((x) => P.d(`M${x - 1.25} 20.5v-2.75a1.25 1.25 0 0 1 2.5 0v2.75`));
  const wins = [5.83, 12, 18.17].map((x) => P.line(x - 0.5, 13.5, x + 0.5, 13.5));
  mk("townhouse", ["townhouse", "row house", "terraced house", "联排住宅", "联排别墅", "排屋"], [roof, walls, ...party, ...doors, ...wins], {
    fill: (h) => h.sub(h.union(h.areaD("M3 10 5.33 7.5 8.67 11 12 7.5l3.33 3.5 3.34-3.5L21 10v10.5H3Z"), bandsOf(h, [roof, walls])), bandsOf(h, [...party, ...doors, ...wins], 1.5)),
    sec: (h) => h.areaD("M3 10 5.33 7.5 8.67 11 12 7.5l3.33 3.5 3.34-3.5L21 10v10.5H3Z"),
  });
}
{
  const shell = rp([[3.5, 10.5], [12, 3.5], [20.5, 10.5], [20.5, 20.5], [3.5, 20.5]], 1);
  const split = P.line(12, 7, 12, 20.5);
  const doors = [P.line(8, 17, 8, 20.5), P.line(16, 17, 16, 20.5)];
  const wins = [P.line(7, 12.5, 9, 12.5), P.line(15, 12.5, 17, 12.5)];
  mk("duplex", ["duplex", "semi detached", "two family house", "复式住宅", "双拼住宅", "双户住宅"], [shell, split, ...doors, ...wins], {
    solid: [shell],
    knock: [split, ...doors, ...wins],
  });
}
{
  const roof = P.d("M2.5 12.5C3.5 7 7.5 4 12 4s8.5 3 9.5 8.5");
  const walls = P.poly([[4.5, 11], [4.5, 20.5], [19.5, 20.5], [19.5, 11]]);
  const door = P.d("M9 20.5v-4a1.5 1.5 0 0 1 3 0v4");
  const win = P.rect(14, 13, 3, 3, 0.5);
  const smoke = P.d("M17 4.5c-1-.75-.5-1.5.25-2");
  mk("cottage", ["cottage", "country house", "thatched house", "乡村住宅", "农舍", "小屋"], [roof, walls, door, win, smoke], {
    fill: (h) => h.sub(h.union(h.areaD("M4.5 11C5.75 7.25 8.5 5.5 12 5.5s6.25 1.75 7.5 5.5v9.5h-15Z"), bandsOf(h, [roof, walls, smoke])), bandsOf(h, [door, win], 1.5)),
    sec: (h) => h.areaD("M4.5 11C5.75 7.25 8.5 5.5 12 5.5s6.25 1.75 7.5 5.5v9.5h-15Z"),
  });
}
{
  const shell = rp([[3.5, 11], [12, 4], [20.5, 11], [20.5, 20.5], [3.5, 20.5]], 0.75);
  const logs = [P.line(3.5, 13.5, 20.5, 13.5), P.line(3.5, 17, 9.5, 17), P.line(14.5, 17, 20.5, 17)];
  const door = P.poly([[10, 20.5], [10, 15], [14, 15], [14, 20.5]]);
  mk("cabin", ["cabin", "log cabin", "hut", "小屋", "木屋", "林间小屋"], [shell, ...logs, door], { solid: [shell], knock: [...logs, door] });
}
{
  const roof = rp([[2, 11], [6.5, 6], [17.5, 6], [22, 11]], 0.5);
  const walls = P.poly([[4, 11], [4, 20.5], [20, 20.5], [20, 11]]);
  const door = P.d("M7 20.5v-4a1.5 1.5 0 0 1 3 0v4");
  const win = P.rect(12.5, 13.5, 5, 3, 0.5);
  mk("bungalow", ["bungalow", "single storey house", "ranch house", "平房", "单层住宅", "平顶房"], [roof, walls, door, win], {
    fill: (h) => h.union(grown(h, roof), h.sub(h.union(h.areaD("M4 11h16v9.5H4Z"), bandsOf(h, [walls])), bandsOf(h, [door, win], 1.5))),
    sec: (h) => h.area(roof),
  });
}
{
  const room = P.rect(3, 3.5, 18, 17, 2);
  const deck = P.line(3, 10.5, 12.5, 10.5);
  const rail = P.line(12.5, 7.5, 12.5, 10.5);
  const stairs = P.poly([[13, 20.5], [13, 18], [15.5, 18], [15.5, 15.5], [18, 15.5], [18, 13]]);
  mk("loft", ["loft", "mezzanine", "studio flat", "阁楼", "复式阁楼", "夹层"], [room, deck, rail, stairs], { sec: (h) => h.areaD("M3 3.5h18v7H3Z") });
}
{
  const shell = rp([[3.5, 11], [12, 3.5], [20.5, 11], [20.5, 20.5], [3.5, 20.5]], 1);
  const floor = P.line(3.5, 11.5, 20.5, 11.5);
  const win = P.circle(12, 8, 1.5);
  mk("attic", ["attic", "loft space", "roof space", "阁楼", "顶楼", "屋顶阁楼"], [shell, floor, win], {
    fill: (h) => h.union(h.sub(h.areaD(primD(shell)), h.band(win, 1.5), h.band(floor, 1.5)), h.band(shell, 2.5)),
    sec: (h) => h.areaD("M3.5 11 12 3.5l8.5 7.5Z"),
  });
}
{
  const body = P.rect(2.5, 5.5, 19, 16, 1.5);
  const sign = P.rect(8.5, 2.5, 7, 3, 1);
  const wins = [];
  for (const y of [10, 14]) for (const x of [5.5, 9.5, 14.5, 18.5]) wins.push(P.line(x - 0.5, y, x + 0.5, y));
  const door = P.d("M10.5 21.5v-3a1.5 1.5 0 0 1 3 0v3");
  mk("dormitory", ["dormitory", "dorm", "residence hall", "宿舍", "宿舍楼", "学生宿舍"], [body, sign, ...wins, door], {
    fill: (h) => h.union(h.sub(grown(h, body), bandsOf(h, [...wins, door], 1.5)), grown(h, sign)),
    sec: (h) => h.area(body),
  });
}
{
  const big = rp([[2.5, 21], [2.5, 11], [7.5, 6], [12.5, 11], [12.5, 21]], 0.75);
  const small = rp([[12.5, 21], [12.5, 14], [15.75, 11], [19, 14], [19, 21]], 0.75);
  const tree = P.circle(19.5, 7, 2.5);
  const trunk = P.line(19.5, 9.5, 19.5, 11.5);
  const base = P.line(2, 21, 22, 21);
  const doors = [P.line(7.5, 17.5, 7.5, 21), P.line(15.75, 18, 15.75, 21)];
  mk("neighborhood", ["neighborhood", "neighbourhood", "block", "街区", "社区街道", "邻里"], [big, small, tree, trunk, base, ...doors], {
    fill: (h) => h.union(h.sub(h.union(grown(h, big), grown(h, small)), bandsOf(h, doors, 1.5), h.band(P.line(12.5, 14, 12.5, 21), 1.5)), grown(h, tree), bandsOf(h, [trunk, base])),
    sec: (h) => h.union(h.area(big), h.area(small)),
  });
}
{
  const frame = P.rect(2.5, 2.5, 19, 19, 3);
  const mini = (x, y) => rp([[x - 2.75, y + 2.75], [x - 2.75, y - 0.5], [x, y - 3], [x + 2.75, y - 0.5], [x + 2.75, y + 2.75]], 0.4);
  const homes = [mini(8, 8.5), mini(16, 8.5), mini(8, 16), mini(16, 16)];
  mk("estate", ["estate", "housing estate", "residential area", "住宅区", "小区", "居住区"], [frame, ...homes], {
    fill: (h) => h.union(h.band(frame, 2.5), ...homes.map((p) => grown(h, p))),
    sec: (h) => h.area(frame),
  });
}
const property = (() => {
  const page = P.d("M6 2.5h8.5l4.5 4.5v12.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z");
  const home = rp([[8, 16.5], [8, 12.5], [11.5, 9.25], [15, 12.5], [15, 16.5]], 0.5);
  return mk("property", ["property", "real estate", "deed", "房产", "房产证", "不动产"], [page, home], { solid: [page], knock: [home] });
})();
badge(property, "plus", { name: "property-add", tags: ["add property", "new listing", "property", "新增房产", "添加房产", "新增房源"] });
badge(property, "edit", { name: "property-edit", tags: ["edit property", "update listing", "property", "修改房产", "编辑房产", "修改房源"] });
badge(property, "search", { name: "property-search", tags: ["property search", "find property", "listing search", "搜索房产", "找房", "房源搜索"] });
badge(property, "settings", { name: "property-manage", tags: ["property management", "manage property", "landlord", "管理房产", "房产管理", "物业管理"] });
badge(look("building"), "plus", { name: "building-add", tags: ["add building", "new building", "building", "新建建筑", "添加建筑", "新增楼栋"] });
badge(look("building"), "settings", { name: "building-settings", tags: ["building settings", "building config", "building", "建筑配置", "建筑设置", "楼栋设置"] });

{
  const frame = P.d("M6 21V5.5A1.5 1.5 0 0 1 7.5 4h9A1.5 1.5 0 0 1 18 5.5V21");
  const floor = P.line(3, 21, 21, 21);
  const light = P.poly([[8.5, 21], [10, 7], [14, 7], [15.5, 21]], true);
  mk("doorway", ["doorway", "door frame", "entry", "门口", "门框", "出入口"], [frame, floor], {
    sec: (h) => h.areaD("M6 21V5.5A1.5 1.5 0 0 1 7.5 4h9A1.5 1.5 0 0 1 18 5.5V21Z"),
    fill: (h) => h.union(bandsOf(h, [frame, floor]), h.area(light)),
  });
}
const door = (() => {
  const leaf = P.rect(6, 2.5, 12, 18.5, 1.5);
  const knob = P.circle(15, 12, 0.75);
  const floor = P.line(3.5, 21.5, 20.5, 21.5);
  const def = mk("door", ["door", "front door", "entrance", "门", "房门", "大门"], [leaf, knob, floor], {
    fill: (h) => h.union(h.sub(grown(h, leaf), h.disc(15, 12, 1.25)), h.band(floor, 2.5)),
    sec: (h) => h.area(leaf),
  });
  // Badged variants move the knob to the hinge side, clear of the badge zone.
  const k2 = P.circle(9, 12, 0.75);
  return { ...def, stroke: [leaf, k2, floor], fill: (h) => h.union(h.sub(grown(h, leaf), h.disc(9, 12, 1.25)), h.band(floor, 2.5)) };
})();
alias("door", "door-close");
{
  const frame = P.rect(6, 2.5, 12, 18.5, 1.5);
  const leaf = rp([[6, 2.5], [13, 4.5], [13, 19.5], [6, 21]], 0.75);
  const knob = P.circle(11.25, 12, 0.6);
  mk("door-open", ["door open", "open door", "entrance open", "门开着", "开门", "门已开"], [frame, leaf, knob], {
    fill: (h) => h.union(h.band(frame, 2.5), h.sub(grown(h, leaf), h.disc(11.25, 12, 1.1))),
    sec: (h) => h.area(leaf),
  });
}
badge(door, "lock", { name: "door-lock", tags: ["door lock", "locked door", "lock", "门上锁", "锁门", "门已锁"] });
badge(door, "unlock", { name: "door-unlock", tags: ["door unlock", "unlocked door", "unlock", "门解锁", "开锁", "门未锁"] });

const garageParts = (doorH) => {
  const roof = P.poly([[2.5, 10], [12, 3.5], [21.5, 10]]);
  const walls = [P.line(4.5, 8.75, 4.5, 21), P.line(19.5, 8.75, 19.5, 21)];
  const leaf = P.rect(7.5, 12, 9, doorH, 0.75);
  const slats = [];
  for (let y = 14.5; y < 12 + doorH - 0.5; y += 2.5) slats.push(P.line(7.5, y, 16.5, y));
  return { roof, walls, leaf, slats };
};
const garage = (() => {
  const { roof, walls, leaf, slats } = garageParts(9);
  return mk("garage", ["garage", "car garage", "roll up door", "车库", "车房", "停车房"], [roof, ...walls, leaf, ...slats], {
    fill: (h) => h.union(bandsOf(h, [roof, ...walls]), h.sub(grown(h, leaf), bandsOf(h, slats, 1.5))),
    sec: (h) => h.area(leaf),
  });
})();
for (const [name, zh, up, tags] of [
  ["garage-open", "打开车库", true, ["garage open", "open garage", "door up"]],
  ["garage-close", "关闭车库", false, ["garage close", "close garage", "door down"]],
]) {
  const { roof, walls, leaf } = garageParts(3.5);
  const shaft = P.line(12, 16.5, 12, 21);
  const tip = up ? P.poly([[9.75, 18.25], [12, 16], [14.25, 18.25]]) : P.poly([[9.75, 19], [12, 21.25], [14.25, 19]]);
  mk(name, [...tags, zh, "车库", "车库门"], [roof, ...walls, leaf, shaft, tip], {
    fill: (h) => h.union(bandsOf(h, [roof, ...walls, shaft, tip]), grown(h, leaf)),
    sec: (h) => h.area(leaf),
  });
}
alias("garage", "garage-room");

{
  const door = P.rect(8.5, 2.5, 7, 10, 1);
  const rail = P.line(3, 13, 21, 13);
  const posts = [4, 8, 12, 16, 20].map((x) => P.line(x, 13, x, 20.5));
  const floor = P.line(2, 20.5, 22, 20.5);
  mk("balcony", ["balcony", "railing", "veranda", "阳台", "露台阳台", "栏杆"], [door, rail, ...posts, floor], {
    fill: (h) => h.union(h.sub(grown(h, door), h.band(P.line(12, 2.5, 12, 12.5), 1.5)), bandsOf(h, [rail, ...posts, floor])),
    sec: (h) => h.area(door),
  });
  alias("balcony", "balcony-room");
}
{
  const shade = P.d("M3.5 9.5a8.5 5 0 0 1 17 0Z");
  const pole = P.line(12, 9.5, 12, 20.5);
  const table = P.line(8, 15.5, 16, 15.5);
  const deck = P.line(2.5, 20.5, 21.5, 20.5);
  mk("terrace", ["terrace", "patio", "deck", "露台", "平台", "庭院露台"], [shade, pole, table, deck], { solid: [shade] });
  alias("terrace", "terrace-room");
}
{
  const shell = P.poly([[3.5, 21], [3.5, 10], [12, 3.5], [20.5, 10], [20.5, 21]]);
  const canopy = rp([[6.5, 13.5], [12, 9.5], [17.5, 13.5]], 0.5);
  const posts = [P.line(7.5, 13.5, 7.5, 21), P.line(16.5, 13.5, 16.5, 21)];
  const door = P.d("M10.5 21v-3.5a1.5 1.5 0 0 1 3 0V21");
  const ground = P.line(2, 21, 22, 21);
  mk("porch", ["porch", "front porch", "entrance canopy", "门廊", "前廊", "雨棚"], [shell, canopy, ...posts, door, ground], {
    solid: [canopy],
    sec: (h) => h.area(canopy),
  });
}
{
  const body = P.d("M5 21.5V12h14v9.5");
  const rail = P.line(3, 8.5, 21, 8.5);
  const posts = [P.line(4, 8.5, 4, 12), P.line(12, 8.5, 12, 12), P.line(20, 8.5, 20, 12)];
  const shade = P.d("M12.5 5.5a3.5 2 0 0 1 7 0Z");
  const pole = P.line(16, 5.5, 16, 8.5);
  const wins = [P.line(8.5, 16, 9.5, 16), P.line(14.5, 16, 15.5, 16)];
  mk("rooftop", ["rooftop", "roof deck", "roof terrace", "屋顶", "楼顶", "天台"], [body, rail, ...posts, shade, pole, ...wins], {
    fill: (h) => h.union(h.sub(h.union(h.areaD("M5 21.5V12h14v9.5Z"), h.band(body, 2.5)), bandsOf(h, wins, 1.5)), bandsOf(h, [rail, ...posts, pole]), h.area(shade), h.band(shade, 2.5)),
    sec: (h) => h.areaD("M5 21.5V12h14v9.5Z"),
  });
}
{
  const roof = P.poly([[4, 10], [12, 3.5], [20, 10]]);
  const ground = P.line(2, 12, 22, 12);
  const cellar = P.rect(5, 14.5, 14, 7, 1.25);
  const stairs = P.poly([[7.5, 21.5], [7.5, 19.5], [10, 19.5], [10, 17], [12.5, 17]]);
  mk("basement", ["basement", "cellar", "underground", "地下室", "地窖", "负一层"], [roof, ground, cellar, stairs], {
    solid: [cellar],
    knock: [stairs],
  });
  alias("basement", "basement-room");
}
alias("attic", "attic-room");
{
  const outer = P.rect(2.5, 3, 19, 18, 1.5);
  const back = P.rect(9, 8.5, 6, 7.5, 0.5);
  const edges = [P.line(2.5, 3, 9, 8.5), P.line(21.5, 3, 15, 8.5), P.line(2.5, 21, 9, 16), P.line(21.5, 21, 15, 16)];
  mk("hallway", ["hallway", "corridor", "passage", "走廊", "过道", "通道"], [outer, back, ...edges], { solid: [back] });
  alias("hallway", "corridor", "hallway-room");
}
{
  const steps = P.poly([[2.5, 20.5], [7, 20.5], [7, 16], [11.5, 16], [11.5, 11.5], [16, 11.5], [16, 7], [21.5, 7]]);
  mk("stairs", ["stairs", "staircase", "steps", "楼梯", "台阶", "阶梯"], [steps], {
    sec: (h) => h.areaD("M2.5 20.5H7V16h4.5v-4.5H16V7h5.5v13.5Z"),
  });
}
{
  const car = P.rect(4, 2.5, 16, 19, 2);
  const top = P.line(4, 8.5, 20, 8.5);
  const split = P.line(12, 8.5, 12, 21.5);
  const arrows = [P.poly([[7.75, 6], [9.25, 4.5], [10.75, 6]], true), P.poly([[13.25, 4.75], [14.75, 6.25], [16.25, 4.75]], true)];
  mk("elevator", ["elevator", "lift", "elevator doors", "电梯", "升降梯", "直梯"], [car, top, split, ...arrows], {
    fill: (h) => h.sub(grown(h, car), bandsOf(h, [top, split, ...arrows], 1.5)),
    sec: (h) => h.areaD("M4 8.5h16v13H4Z"),
  });
}
{
  const rail = P.poly([[2.5, 15.5], [6.5, 15.5], [16, 6], [21.5, 6]]);
  const base = P.poly([[2.5, 20.5], [8.5, 20.5], [18, 11], [21.5, 11]]);
  const steps = [P.line(10.5, 15.5, 10.5, 18.5), P.line(14, 12, 14, 15)];
  const hd = P.circle(9, 7.5, 1.75);
  mk("escalator", ["escalator", "moving stairs", "travelator", "扶梯", "自动扶梯", "电动扶梯"], [rail, base, ...steps, hd], {
    solid: [hd],
    sec: (h) => h.areaD("M2.5 15.5h4L16 6h5.5v5H18l-9.5 9.5h-6Z"),
  });
}
{
  const outer = P.rect(2.5, 2.5, 19, 19, 1.5);
  const walls = [P.line(2.5, 11, 8, 11), P.line(12.5, 2.5, 12.5, 7), P.line(12.5, 11, 21.5, 11), P.line(12.5, 11, 12.5, 14)];
  const swing = P.d("M8 11a4.5 4.5 0 0 1 4.5-4");
  mk("floor-plan", ["floor plan", "layout", "plan view", "楼层平面图", "户型图", "平面图"], [outer, ...walls, swing], {
    sec: (h) => h.areaD("M2.5 2.5h10V11h-10Z"),
  });
}
{
  const sheet = P.d("M5 3.5h14.5A1.5 1.5 0 0 1 21 5v14a1.5 1.5 0 0 1-1.5 1.5H5");
  const roll = P.d("M5 20.5a2 2 0 0 1-2-2V5.5a2 2 0 0 1 4 0v13a2 2 0 0 1-2 2Z");
  const plan = [P.rect(10, 8, 7.5, 8, 0.5), P.line(13.75, 8, 13.75, 11.5)];
  mk("blueprint", ["blueprint", "architectural plan", "drawing", "蓝图", "设计图", "图纸"], [sheet, roll, ...plan], {
    fill: (h) => h.union(h.sub(h.union(h.areaD("M5 3.5h14.5A1.5 1.5 0 0 1 21 5v14a1.5 1.5 0 0 1-1.5 1.5H5Z"), h.band(sheet, 2.5)), bandsOf(h, plan, 1.5)), grown(h, roll)),
    sec: (h) => h.areaD("M5 3.5h14.5A1.5 1.5 0 0 1 21 5v14a1.5 1.5 0 0 1-1.5 1.5H5Z"),
  });
}
const room = (() => {
  const walls = P.poly([[9, 3.5], [3.5, 3.5], [3.5, 20.5], [20.5, 20.5], [20.5, 3.5], [15, 3.5]]);
  const leaf = P.line(15, 3.5, 11, 9.5);
  return mk("room", ["room", "space", "interior", "房间", "屋子", "室内"], [walls, leaf], {
    sec: (h) => h.areaD("M3.5 3.5h17v17h-17Z"),
  });
})();
badge(room, "plus", { name: "room-add", tags: ["add room", "new room", "room", "添加房间空间", "添加房间", "新增房间"] });
badge(room, "edit", { name: "room-edit", tags: ["edit room", "rename room", "room", "编辑房间信息", "编辑房间", "修改房间"] });
badge(room, "settings", { name: "room-settings", tags: ["room settings", "room config", "room", "房间偏好", "房间设置", "房间配置"] });

// =====================================================================
// §2 Rooms — a key object inside the room frame
// =====================================================================
const FRAME = P.rect(2.5, 2.5, 19, 19, 3.5);
/** Room type: frame (solid in fill) with the object knocked out; `holes` are solid object parts. */
function roomType(name, tags, obj, holes = []) {
  return mk(name, tags, [FRAME, ...obj], {
    fill: (h) =>
      h.sub(grown(h, FRAME), bandsOf(h, obj.filter((p) => p.t !== "dot"), 1.5), ...holes.map((p) => h.area(p)), ...obj.filter((p) => p.t === "dot").map((p) => h.disc(p.x, p.y, 0.9))),
    sec: (h) => h.area(FRAME),
  });
}
roomType("living-room", ["living room", "lounge", "sofa", "客厅空间", "客厅", "起居室"], [
  P.d("M8.75 12.25V10a1.5 1.5 0 0 1 1.5-1.5h3.5a1.5 1.5 0 0 1 1.5 1.5v2.25"),
  P.d("M6.5 16.5v-3.25a1.25 1.25 0 0 1 2.5 0v1h6v-1a1.25 1.25 0 0 1 2.5 0v3.25Z"),
]);
roomType("bedroom", ["bedroom", "bed", "sleeping room", "卧室", "睡房", "房间"], [
  P.line(7, 8.5, 7, 17), P.poly([[7, 13.5], [17, 13.5], [17, 17]]), P.line(9, 11.25, 11.5, 11.25),
]);
roomType("master-bedroom", ["master bedroom", "main bedroom", "double bed", "主卧室", "主卧", "主人房"], [
  P.rect(7, 7, 10, 10.5, 1.5), P.line(9, 9.5, 11, 9.5), P.line(13, 9.5, 15, 9.5), P.line(7, 12, 17, 12),
]);
roomType("guest-room", ["guest room", "spare room", "visitor", "访客房", "客房", "客卧"], [
  P.rect(7.5, 10, 9, 7.25, 1.5), P.d("M10.25 10V8.25h3.5V10"), P.line(10, 10, 10, 17.25), P.line(14, 10, 14, 17.25),
]);
roomType("kids-room", ["kids room", "children room", "playroom", "儿童卧室", "儿童房", "孩子房间"], [
  P.circle(12, 13, 3.25), P.circle(9, 9.5, 1.25), P.circle(15, 9.5, 1.25), P.dot(12, 13.75, 0.5),
]);
roomType("nursery", ["nursery", "baby room", "crib", "婴儿房", "育婴室", "宝宝房"], [
  P.line(7, 8, 7, 17.5), P.line(17, 8, 17, 17.5), P.line(7, 10, 17, 10), P.line(7, 15, 17, 15), P.line(10.33, 10, 10.33, 15), P.line(13.67, 10, 13.67, 15),
]);
roomType("study-room", ["study room", "study", "desk lamp", "书房间", "书房", "学习室"], [
  P.line(7.5, 17, 12.5, 17), P.poly([[10, 17], [8.5, 12.5], [11.5, 9.5]]), P.d("M11 8.25 15.75 10 13 13.5Z"),
]);
roomType("home-office", ["home office", "work from home", "laptop", "家庭办公", "家庭办公室", "居家办公"], [
  P.rect(8, 8, 8, 6, 1), P.line(6.5, 16.5, 17.5, 16.5),
]);
roomType("dining-room", ["dining room", "dining table", "eat", "用餐区", "餐厅", "饭厅"], [
  P.line(9, 11.5, 15, 11.5), P.line(12, 11.5, 12, 17), P.poly([[6.5, 8.5], [6.5, 17]]), P.line(6.5, 14, 8.5, 14), P.poly([[17.5, 8.5], [17.5, 17]]), P.line(15.5, 14, 17.5, 14),
]);
roomType("kitchen", ["kitchen", "cooking", "cookroom", "厨房", "灶间", "厨房间"], [
  P.d("M7.5 12h9v3.5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2Z"), P.line(7, 10, 17, 10), P.line(12, 10, 12, 8.25),
]);
roomType("kitchenette", ["kitchenette", "small kitchen", "pantry kitchen", "小厨房", "迷你厨房", "茶水间"], [
  P.circle(9.25, 11.5, 2.25), P.circle(14.75, 11.5, 2.25), P.line(6.5, 16.5, 17.5, 16.5),
]);
roomType("bathroom", ["bathroom", "bath", "bathtub", "浴室", "洗浴间", "卫浴"], [
  P.d("M6.5 12.5h11V14a3.5 3.5 0 0 1-3.5 3.5h-4A3.5 3.5 0 0 1 6.5 14Z"), P.d("M8.5 12.5V9.5a1.5 1.5 0 0 1 3 0"),
]);
roomType("restroom", ["restroom", "wc", "toilets", "卫生间", "洗手间", "公共厕所"], [
  P.circle(8.75, 8, 1.25), P.line(8.75, 10.5, 8.75, 17), P.circle(15.25, 8, 1.25), P.poly([[13.25, 15], [15.25, 10.5], [17.25, 15]], true), P.line(12, 7.5, 12, 17.5),
]);
roomType("toilet-room", ["toilet room", "lavatory", "toilet", "如厕间", "厕所", "盥洗室"], [
  P.poly([[14.5, 12.5], [14.5, 7.5], [17.5, 7.5], [17.5, 12.5]]), P.d("M6.5 12.5h11c0 2.75-2.25 5-5 5h-1.5c-2.5 0-4.5-2.25-4.5-5Z"),
]);
roomType("shower-room", ["shower room", "shower", "wet room", "浴室淋浴", "淋浴间", "冲凉房"], [
  P.poly([[7.5, 17.5], [7.5, 8], [12.5, 8], [12.5, 9.5]]), P.line(10.5, 10, 14.5, 10), P.dot(11, 13, 0.5), P.dot(13.5, 13, 0.5), P.dot(12.25, 15.5, 0.5), P.dot(14.75, 15.5, 0.5),
]);
roomType("laundry-room", ["laundry room", "washing machine", "utility laundry", "洗衣区", "洗衣房", "洗衣间"], [
  P.rect(7, 7, 10, 10.5, 1.5), P.circle(12, 13.25, 2.5), P.line(7, 9.5, 17, 9.5),
]);
roomType("utility-room", ["utility room", "bucket", "service room", "储藏杂物间", "杂物间", "工具间"], [
  P.d("M7.5 10.5h9l-1 6.25a1 1 0 0 1-1 .75h-5a1 1 0 0 1-1-.75Z"), P.d("M8.5 10.5a3.5 3.5 0 0 1 7 0"),
]);
roomType("storage-room", ["storage room", "boxes", "store room", "收纳间", "储物间", "储藏室"], [
  ...[P.rect(7, 12.25, 5, 5, 0.75), P.rect(12, 12.25, 5, 5, 0.75), P.rect(9.5, 7.25, 5, 5, 0.75)].map((r) => P.d(primD(r))),
]);
roomType("closet-room", ["closet room", "walk in closet", "wardrobe", "衣柜间", "衣帽间", "步入式衣柜"], [
  P.rect(7.5, 7, 9, 10.5, 1), P.line(12, 7, 12, 17.5), P.dot(10.75, 12.25, 0.5), P.dot(13.25, 12.25, 0.5),
]);
roomType("dressing-room", ["dressing room", "hanger", "changing room", "试衣间", "更衣室", "化妆间"], [
  P.d("M12 11V9.9a1.4 1.4 0 1 0-1.4-1.4"), P.poly([[12, 11], [6.5, 15.5], [17.5, 15.5]], true),
]);
roomType("pantry", ["pantry", "larder", "jars", "食品柜", "食品储藏室", "储物柜"], [
  P.rect(7, 10, 4.25, 7.25, 1), P.line(7.5, 8.25, 10.75, 8.25), P.rect(12.75, 10, 4.25, 7.25, 1), P.line(13.25, 8.25, 16.5, 8.25),
]);
roomType("gym-room", ["gym room", "home gym", "dumbbell", "家庭健身房", "健身房", "健身室"], [
  P.line(9, 12, 15, 12), P.line(8.5, 9.5, 8.5, 14.5), P.line(15.5, 9.5, 15.5, 14.5), P.line(6.5, 10.75, 6.5, 13.25), P.line(17.5, 10.75, 17.5, 13.25),
]);
roomType("media-room", ["media room", "home theater", "screen", "媒体室", "影音室", "家庭影院"], [
  P.rect(6.5, 7.5, 11, 7.5, 1.25), P.poly([[11, 9.75], [13.5, 11.25], [11, 12.75]], true), P.line(10, 17.25, 14, 17.25),
]);
roomType("game-room", ["game room", "games", "gamepad", "游戏房", "游戏室", "娱乐室"], [
  P.d("M9.25 9.25h5.5a3.25 3.25 0 0 1 3.25 3.25v1.75a2 2 0 0 1-3.6 1.2L13.5 14h-3l-.9 1.45A2 2 0 0 1 6 14.25V12.5a3.25 3.25 0 0 1 3.25-3.25Z"), P.line(8.75, 12.25, 10.75, 12.25), P.line(9.75, 11.25, 9.75, 13.25), P.dot(14.5, 12.25, 0.5),
]);
roomType("music-room", ["music room", "music", "practice room", "练琴房", "音乐室", "琴房"], [
  P.line(14.5, 7.5, 14.5, 15), P.d("M14.5 7.5c1.5.5 2.5 1.25 3 2.5"), P.circle(12.5, 15.25, 2),
], [P.circle(12.5, 15.25, 2)]);
roomType("reading-room", ["reading room", "library", "open book", "阅读室", "阅览室", "读书角"], [
  P.d("M12 9.5c-1.5-1-3.5-1.5-5.5-1.5v8.5c2 0 4 .5 5.5 1.5 1.5-1 3.5-1.5 5.5-1.5V8c-2 0-4 .5-5.5 1.5Z"), P.line(12, 9.5, 12, 17.5),
]);
{
  const rays = [];
  for (let a = 0; a < 360; a += 45) {
    const r = (a * Math.PI) / 180;
    const p = (k) => [+(12 + Math.cos(r) * k).toFixed(2), +(12.25 + Math.sin(r) * k).toFixed(2)];
    rays.push(P.line(...p(4.5), ...p(5.75)));
  }
  roomType("sunroom", ["sunroom", "conservatory", "sun", "阳光房", "日光室", "玻璃房"], [P.circle(12, 12.25, 2.5), ...rays]);
}
roomType("mudroom", ["mudroom", "boot room", "boots", "门厅", "鞋帽间", "换鞋区"], [
  P.d("M8.5 7.5h4v5.25l3.6 1.45a1.5 1.5 0 0 1 .9 1.4v1.65H8.5Z"), P.line(8.5, 10, 12.5, 10), P.line(8.5, 15.25, 17, 15.25),
]);
roomType("foyer", ["foyer", "lobby", "coat rack", "前厅", "门厅", "大厅"], [
  P.line(12, 7.5, 12, 15.5), P.poly([[9, 17.5], [12, 15.5], [15, 17.5]]), P.d("M12 9.25H9.25a1 1 0 0 0 0 2"), P.d("M12 9.25h2.75a1 1 0 0 1 0 2"),
]);
roomType("entryway", ["entryway", "entrance hall", "door mat", "玄关", "入户", "进门处"], [
  P.rect(9, 6.5, 6, 9.5, 1), P.dot(13.25, 11.25, 0.5), P.line(7.5, 17.5, 16.5, 17.5),
]);
{
  const head = T(primD(P.rect(10.25, 9.25, 7, 3, 0.75)), { r: 45, at: [13.75, 10.75] });
  roomType("workshop-room", ["workshop room", "workshop", "hammer", "作坊", "工作间", "工坊"], [P.line(7.5, 17, 12.5, 12), head]);
}

module.exports = { defs, aliases };
