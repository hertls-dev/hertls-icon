// Transportation, Maps & Travel — sections 21-24: vehicle maintenance, fuel & energy, maps,
// places & landmarks (docs/library-transport-travel-icon.md).
// Families: fuels are a drop with an inner mark; places are a map pin with a knocked-out
// glyph; map kinds are a map tile with distinct content, map states are the map + a badge.
// Synonyms and look-alikes are aliases, never redrawn copies.
const { clipPrims } = require("../lib.cjs");
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 155 });
const { P, H, rpolyD, mk, add, alias, badge, look, bands, tfAll, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const arrowHead = (x, y, dir, s = 2.25) => {
  const m = { up: [[-s, s], [0, 0], [s, s]], down: [[-s, -s], [0, 0], [s, -s]], left: [[s, -s], [0, 0], [s, s]], right: [[-s, -s], [0, 0], [-s, s]] }[dir];
  return P.poly(m.map(([dx, dy]) => [x + dx, y + dy]));
};
const lineDef = (name, zh, extraTags, prims, sec, w = 2.5) => mk(name, tags(name, zh, ...extraTags), prims, { fill: (h) => bands(h, prims, w), sec });
/** Shrink an existing def's strokes into the badge zone around (18, 18). */
const glyphOf = (name, s = 0.33) => tfAll(look(name).stroke, { s, at: [12, 12], dx: 6, dy: 6 });
const DROP_G = [P.d("M18 14.5s-2.5 2.6-2.5 4.4a2.5 2.5 0 0 0 5 0c0-1.8-2.5-4.4-2.5-4.4Z")];
const DOLLAR = [P.d("M20 15.75h-2.6a1.3 1.3 0 0 0 0 2.6h1.2a1.3 1.3 0 0 1 0 2.6H16"), P.line(18, 14.5, 18, 21.5)];
const CAL = [P.rect(15, 15.5, 6, 5.5, 1), P.line(15, 17.5, 21, 17.5), P.line(16.75, 14.5, 16.75, 16), P.line(19.25, 14.5, 19.25, 16)];

// ======================================================================
// 21. Vehicle maintenance
// ======================================================================
alias("technician", "mechanic");
alias("car-wash-home", "car-wash");
alias("tire", "spare-tire");

const vehicle = look("vehicle");
badge(vehicle, "settings", { name: "car-service", tags: tags("car service", "汽车保养", "vehicle service", "auto service", "保养") });
badge(vehicle, glyphOf("maintenance", 0.36), { name: "car-repair", tags: tags("car repair", "汽车维修", "auto repair", "garage repair", "修车") });
badge(vehicle, "check", { name: "car-inspection", tags: tags("car inspection", "年检", "vehicle inspection", "MOT", "车检") });
badge(vehicle, CAL, { name: "car-maintenance-schedule", tags: tags("car maintenance schedule", "保养计划", "service schedule", "maintenance plan", "保养日程") });
badge(look("battery-warning"), [P.poly([[19, 14.75], [16, 18.25], [20, 18.25], [17, 21.5]])], { name: "jump-start", tags: tags("jump start", "搭电", "boost start", "battery jump", "应急启动") });
badge(look("tire"), [P.d("M15 17.25a3 3 0 0 1 5.5-1.25"), P.poly([[20.75, 14.25], [20.75, 16.25], [18.75, 16.25]]), P.d("M21 18.75a3 3 0 0 1-5.5 1.25"), P.poly([[15.25, 21.75], [15.25, 19.75], [17.25, 19.75]])], {
  name: "tire-change",
  tags: tags("tire change", "换轮胎", "tyre change", "wheel change", "更换轮胎"),
});

// ---------- car-lift: car raised on a two-post lift ----------
{
  const posts = [P.line(3, 2.5, 3, 21.5), P.line(21, 2.5, 21, 21.5)];
  const arms = P.line(3, 14, 21, 14);
  const car = [P.d("M6 11.5v-2l1.5-3.25a1 1 0 0 1 .9-.6h7.2a1 1 0 0 1 .9.6L18 9.5v2Z"), P.circle(8.5, 12, 1.25), P.circle(15.5, 12, 1.25)];
  const floor = P.line(1.5, 21.5, 22.5, 21.5);
  mk("car-lift", tags("car lift", "举升机", "vehicle lift", "hoist", "汽车举升"), [...posts, arms, ...car, floor], {
    fill: (h) => h.union(bands(h, [...posts, arms, floor], 2.5), h.union(h.areaD("M6 11.5v-2l1.5-3.25a1 1 0 0 1 .9-.6h7.2a1 1 0 0 1 .9.6L18 9.5v2Z"), h.band(car[0], 2.5)), h.disc(8.5, 12, 2), h.disc(15.5, 12, 2)),
    sec: (h) => h.areaD("M6 11.5v-2l1.5-3.25a1 1 0 0 1 .9-.6h7.2a1 1 0 0 1 .9.6L18 9.5v2Z"),
  });
}

// ---------- oil-change: oil drop inside cycling arrows ----------
{
  const drop = P.d("M12 7s-3.5 3.75-3.5 6.25a3.5 3.5 0 0 0 7 0C15.5 10.75 12 7 12 7Z");
  const arcs = [P.d("M4 12a8 8 0 0 1 13-6.25"), P.d("M20 12a8 8 0 0 1-13 6.25")];
  const heads = [P.poly([[17.5, 2.75], [17.5, 6], [14.25, 6]]), P.poly([[6.5, 21.25], [6.5, 18], [9.75, 18]])];
  mk("oil-change", tags("oil change", "换机油", "oil service", "lube service", "机油更换"), [drop, ...arcs, ...heads], {
    fill: (h) => h.union(h.union(h.area(drop), h.band(drop, 2.5)), bands(h, [...arcs, ...heads], 2.5)),
    sec: (h) => h.area(drop),
  });
}

// ---------- tire-rotation: four tyres (top view) with cycling arrows ----------
{
  const tires = [P.rect(3, 3, 4, 7, 1.5), P.rect(17, 3, 4, 7, 1.5), P.rect(3, 14, 4, 7, 1.5), P.rect(17, 14, 4, 7, 1.5)];
  const loop = [P.d("M12 7.5a4.5 4.5 0 1 1-4.25 3"), P.poly([[6.25, 9], [7.75, 10.75], [9.5, 9.25]])];
  lineDef("tire-rotation", "轮胎换位", ["tyre rotation", "wheel rotation", "rotate tires", "换位"], [...tires, ...loop], (h) => h.union(tires.map((t) => h.rrect(t.x, t.y, t.w, t.h, t.r))));
}

// ---------- wheel-alignment: tyre with an alignment crosshair and angle arc ----------
{
  const tire = P.circle(12, 12, 6.5);
  const hub = P.circle(12, 12, 2);
  const keep = H.disc(12, 12, 7.5);
  const cross = clipPrims([P.line(12, 1.5, 12, 22.5), P.line(1.5, 12, 22.5, 12)], keep);
  keep.remove();
  const arc = P.d("M19.75 6.5a10 10 0 0 0-3.5-3.25");
  lineDef("wheel-alignment", "四轮定位", ["camber", "toe", "定位", "车轮定位"], [tire, hub, ...cross, arc], (h) => h.sub(h.disc(12, 12, 6.5), h.disc(12, 12, 2)));
}

// ---------- jumper-cables: two clamps with leads ----------
{
  const handles = [P.rect(3.5, 7, 4.5, 6.5, 1.5), P.rect(16, 7, 4.5, 6.5, 1.5)];
  const jaws = [P.poly([[4.25, 7], [3.75, 2.5], [5.75, 4.75], [7.75, 2.5], [7.25, 7]]), P.poly([[16.75, 7], [16.25, 2.5], [18.25, 4.75], [20.25, 2.5], [19.75, 7]])];
  const leads = [P.d("M5.75 13.5c0 3.5 1.5 5.5 4.5 8"), P.d("M18.25 13.5c0 3.5-1.5 5.5-4.5 8")];
  mk("jumper-cables", tags("jumper cables", "搭电线", "booster cables", "jump leads", "电瓶线"), [...handles, ...jaws, ...leads], {
    fill: (h) => h.union(handles.map((p) => h.rrect(p.x - 1.25, p.y - 1.25, p.w + 2.5, p.h + 2.5, 2.75)), bands(h, [...jaws, ...leads], 2.5)),
    sec: (h) => h.union(handles.map((p) => h.rrect(p.x, p.y, p.w, p.h, p.r))),
  });
}

// ---------- spark-plug ----------
{
  const terminal = P.rect(10.5, 2.5, 3, 2.5, 0.75);
  const insulator = P.rect(9.25, 5, 5.5, 5.5, 1.5);
  const hex = P.rect(7.5, 10.5, 9, 3.5, 0.75);
  const thread = P.rect(9.5, 14, 5, 4, 0.5);
  const electrode = P.d("M12 18v2.5h2.5");
  mk("spark-plug", tags("spark plug", "火花塞", "ignition plug", "plug", "点火塞"), [terminal, insulator, hex, thread, electrode], {
    fill: (h) => h.union(h.rrect(9.25, 1.25, 5.5, 5, 1.5), h.rrect(8, 3.75, 8, 8, 2.75), h.rrect(6.25, 9.25, 11.5, 6, 2), h.sub(h.rrect(8.25, 12.75, 7.5, 6.5, 1.75), h.band(P.line(9.5, 16, 14.5, 16), 1)), h.band(electrode, 2.5)),
    sec: (h) => h.rrect(9.25, 5, 5.5, 5.5, 1.5),
  });
}

// ---------- brake-pads: disc with a caliper ----------
{
  const disc = P.circle(10, 13, 7.5);
  const hub = P.circle(10, 13, 2.5);
  const caliper = rp([[13, 4.5], [17.5, 2.5], [21.5, 7], [20, 12], [16, 10]], 1.25);
  const keep = H.union(H.area(caliper), H.band(caliper, 3));
  const discShown = clipPrims([disc], keep);
  keep.remove();
  mk("brake-pads", tags("brake pads", "刹车片", "brake disc", "caliper", "制动片"), [...discShown, hub, caliper], {
    fill: (h) => h.union(h.sub(h.disc(10, 13, 8.75), h.disc(10, 13, 2.5), h.band(caliper, 3)), h.union(h.area(caliper), h.band(caliper, 2.5))),
    sec: (h) => h.sub(h.disc(10, 13, 7.5), h.disc(10, 13, 2.5)),
  });
}

// ---------- air-filter: pleated panel ----------
{
  const frame = P.rect(3, 5, 18, 14, 2);
  const pleats = P.poly([[5.5, 16.5], [7.5, 7.5], [9.5, 16.5], [11.5, 7.5], [13.5, 16.5], [15.5, 7.5], [17.5, 16.5]]);
  mk("air-filter", tags("air filter", "空气滤清器", "engine air filter", "cabin filter", "空滤"), [frame, pleats], {
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 3.25), h.band(pleats, 1.5)),
    sec: (h) => h.rrect(3, 5, 18, 14, 2),
  });
}

// ---------- car-jack: scissor jack ----------
{
  const diamond = P.poly([[12, 6], [17.5, 12.5], [12, 19], [6.5, 12.5]], true);
  const screw = P.line(2.5, 12.5, 21.5, 12.5);
  const pad = P.line(9, 4, 15, 4);
  const base = P.line(7, 21, 17, 21);
  lineDef("car-jack", "千斤顶", ["scissor jack", "jack", "lifting jack", "顶车器"], [diamond, screw, pad, base, P.line(12, 4, 12, 6), P.line(12, 19, 12, 21)], (h) => h.area(diamond));
}

badge(look("tire"), glyphOf("maintenance", 0.36), { name: "tire-repair-kit", tags: tags("tire repair kit", "补胎工具", "puncture kit", "tyre repair kit", "补胎套装") });

// ---------- engine-oil: jug with a cap and a drop label ----------
{
  const jug = P.d("M6.5 8.5h6l5 4.5v7.5a1 1 0 0 1-1 1H6.5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z");
  const cap = P.rect(7.5, 5, 4, 3.5, 0.75);
  const spout = P.line(15, 10.75, 19, 7.5);
  const drop = P.d("M10 13s-2 2.1-2 3.6a2 2 0 0 0 4 0c0-1.5-2-3.6-2-3.6Z");
  mk("engine-oil", tags("engine oil", "机油", "motor oil", "lubricant", "润滑油"), [jug, cap, spout, drop], {
    fill: (h) => h.union(h.sub(h.union(h.area(jug), h.band(jug, 2.5)), h.band(drop, 1.5)), h.rrect(6.25, 3.75, 6.5, 6, 1.5), h.band(spout, 2.5)),
    sec: (h) => h.area(jug),
  });
}

// ======================================================================
// 22. Fuel & energy
// ======================================================================
alias("fuel", "gas-station", "fuel-pump");
alias("gas-cylinder", "lpg");

const DROP = P.d("M12 2.75S5.5 9.5 5.5 14.25a6.5 6.5 0 0 0 13 0C18.5 9.5 12 2.75 12 2.75Z");
const dropDef = (name, zh, extraTags, mark = []) =>
  mk(name, tags(name, zh, ...extraTags), [DROP, ...mark], {
    fill: (h) => h.sub(h.union(h.area(DROP), h.band(DROP, 2.5)), bands(h, mark, 1.5)),
    sec: (h) => h.area(DROP),
  });
const gasoline = dropDef("gasoline", "汽油", ["petrol", "gas", "unleaded", "92号汽油"], [P.line(9, 15.5, 15, 15.5)]);
dropDef("diesel", "柴油", ["diesel fuel", "gasoil", "柴油燃料"], [P.d("M10 11.5v6h1.25a3 3 0 0 0 0-6Z")]);
dropDef("hydrogen-fuel", "氢燃料", ["hydrogen", "H2", "fuel cell", "氢能"], [P.line(10, 11, 10, 18), P.line(14, 11, 14, 18), P.line(10, 14.5, 14, 14.5)]);
dropDef("biofuel", "生物燃料", ["biodiesel", "ethanol", "bio fuel", "生物柴油"], [P.d("M9.5 17.5c0-3 1.75-5 5-5.25 0 3-1.75 5-5 5.25Z"), P.line(9.5, 17.5, 12, 15)]);
badge(gasoline, [P.line(15.25, 15.25, 20.75, 20.75), P.poly([[20.75, 17.25], [20.75, 20.75], [17.25, 20.75]])], {
  name: "fuel-consumption",
  tags: tags("fuel consumption", "油耗", "fuel usage", "mpg", "百公里油耗"),
});
badge(look("dashboard"), DROP_G, { name: "fuel-efficiency", tags: tags("fuel efficiency", "燃油效率", "fuel economy", "eco driving", "省油") });
badge(look("fuel"), DOLLAR, { name: "fuel-price", tags: tags("fuel price", "油价", "gas price", "petrol price", "加油价格") });
badge(look("fuel"), [P.line(15.5, 15, 15.5, 21), P.line(20.5, 15, 20.5, 21), P.line(15.5, 18, 20.5, 18)], {
  name: "hydrogen-station",
  tags: tags("hydrogen station", "加氢站", "H2 station", "hydrogen refuelling", "氢气站"),
});
badge(vehicle, DROP_G, { name: "refuel", tags: tags("refuel", "加油", "fill up", "top up fuel", "加满") });

// ---------- fuel-nozzle: pump gun with grip, spout and hose ----------
{
  const head = P.rect(7, 3.5, 11, 4.5, 1.5);
  const grip = P.rect(12.5, 8, 5, 9, 2);
  const spout = P.line(7, 6, 2.75, 10.5);
  const guard = P.d("M12.5 10.5h-2.5a1.5 1.5 0 0 0-1.5 1.5v1.5");
  const hose = P.d("M15 17c0 2.5 2 4.5 6.5 4.5");
  mk("fuel-nozzle", tags("fuel nozzle", "加油枪", "pump nozzle", "gas nozzle", "油枪"), [head, grip, spout, guard, hose], {
    fill: (h) => h.union(h.rrect(5.75, 2.25, 13.5, 7, 2.75), h.rrect(11.25, 6.75, 7.5, 11.5, 3.25), bands(h, [spout, guard, hose], 2.5)),
    sec: (h) => h.union(h.rrect(7, 3.5, 11, 4.5, 1.5), h.rrect(12.5, 8, 5, 9, 2)),
  });
}

// ---------- jerry-can / adblue: canisters ----------
const CAN = rp([[5, 7], [9, 3], [19, 3], [19, 21], [5, 21]], 1.5);
const HANDLE = P.d("M11.5 3v3h5V3");
{
  const emboss = [P.line(8, 10.5, 16, 17.5), P.line(16, 10.5, 8, 17.5)];
  mk("jerry-can", tags("jerry can", "油桶", "fuel can", "petrol can", "汽油桶"), [CAN, HANDLE, ...emboss], {
    fill: (h) => h.sub(h.union(h.area(CAN), h.band(CAN, 2.5)), h.band(HANDLE, 1.5), bands(h, emboss, 1.5)),
    sec: (h) => h.area(CAN),
  });
  const drop = P.d("M12 9.5s-3 3.25-3 5.5a3 3 0 0 0 6 0c0-2.25-3-5.5-3-5.5Z");
  mk("adblue", tags("adblue", "尿素", "DEF", "diesel exhaust fluid", "车用尿素"), [CAN, HANDLE, drop], {
    fill: (h) => h.sub(h.union(h.area(CAN), h.band(CAN, 2.5)), h.band(HANDLE, 1.5), h.band(drop, 1.5)),
    sec: (h) => h.area(CAN),
  });
}

// ---------- cng: horizontal pressure tank with valve and gauge ----------
{
  const tank = P.rect(2.5, 9, 16, 9, 4.5);
  const valve = [P.line(18.5, 13.5, 21.5, 13.5), P.line(21.5, 11.5, 21.5, 15.5)];
  const gauge = P.circle(10.5, 5.5, 2.5);
  const stem = P.line(10.5, 8, 10.5, 9);
  mk("cng", tags("cng", "压缩天然气", "compressed natural gas", "natural gas", "天然气"), [tank, ...valve, gauge, stem], {
    fill: (h) => h.union(h.rrect(1.25, 7.75, 18.5, 11.5, 5.75), bands(h, [...valve, stem], 2.5), h.sub(h.disc(10.5, 5.5, 3.75), h.disc(10.5, 5.5, 1.25))),
    sec: (h) => h.rrect(2.5, 9, 16, 9, 4.5),
  });
}

// ---------- fuel-card: card with a pump ----------
{
  const card = P.rect(2.5, 5, 19, 14, 2);
  const pump = [P.rect(5.5, 8, 5.5, 8, 1), P.line(6.75, 10.25, 9.75, 10.25), P.d("M11 9.5h1.25a1 1 0 0 1 1 1V14a.75.75 0 0 0 1.5 0V11")];
  const text = [P.line(16.5, 14.5, 18.5, 14.5)];
  mk("fuel-card", tags("fuel card", "加油卡", "gas card", "fleet card", "油卡"), [card, ...pump, ...text], {
    fill: (h) => h.sub(h.rrect(1.25, 3.75, 21.5, 16.5, 3.25), bands(h, [...pump, ...text], 1.5)),
    sec: (h) => h.rrect(2.5, 5, 19, 14, 2),
  });
}

// ---------- fuel-cap: filler flap with a pump mark and a hinge ----------
{
  const flap = P.rect(4.5, 3, 17, 18, 4);
  const hinge = [P.line(2.5, 7, 4.5, 7), P.line(2.5, 17, 4.5, 17)];
  const pump = [P.rect(9, 7.5, 5, 9, 1), P.line(10.25, 10, 12.75, 10), P.d("M14 8.5h1.25a1 1 0 0 1 1 1v4.5a.75.75 0 0 0 1.5 0V11")];
  mk("fuel-cap", tags("fuel cap", "油箱盖", "gas cap", "filler cap", "加油口盖"), [flap, ...hinge, ...pump], {
    fill: (h) => h.union(h.sub(h.rrect(3.25, 1.75, 19.5, 20.5, 5.25), bands(h, pump, 1.5)), bands(h, hinge, 2.5)),
    sec: (h) => h.rrect(4.5, 3, 17, 18, 4),
  });
}

// ======================================================================
// 23. Maps
// ======================================================================
alias("domain", "world-map");
alias("map", "map-folded");
alias("metro-map", "transit-map");
alias("layers", "map-layers");
alias("map-pin", "map-marker", "place");
alias("floor-plan", "indoor-map");

const map = look("map");
badge(map, [P.line(18, 14.5, 18, 20), arrowHead(18, 20.5, "down", 2.25)], { name: "map-download", tags: tags("map download", "下载地图", "save map", "download offline map", "离线下载") });
badge(map, "share", { name: "map-share", tags: tags("map share", "分享地图", "share location map", "send map", "分享位置") });
badge(map, [P.d("M14.75 16.75a5 5 0 0 1 6.5 0"), P.d("M16.25 18.5a2.75 2.75 0 0 1 3.5 0"), P.dot(18, 20.75, 0.4), P.line(14.75, 14.75, 21.25, 21.25)], {
  name: "offline-map",
  tags: tags("offline map", "离线地图", "map without internet", "cached map", "无网地图"),
});
badge(map, glyphOf("satellite", 0.36), { name: "satellite-map", tags: tags("satellite map", "卫星地图", "satellite view", "aerial imagery", "卫星图") });

/** Square map tile with content. */
const TILE = P.rect(2.5, 2.5, 19, 19, 2.5);
const tileDef = (name, zh, extraTags, content, solids = []) =>
  mk(name, tags(name, zh, ...extraTags), [TILE, ...content], {
    fill: (h) => h.sub(h.rrect(1.25, 1.25, 21.5, 21.5, 3.75), bands(h, content, 1.5), solids.map((p) => h.area(p))),
    sec: (h) => h.rrect(2.5, 2.5, 19, 19, 2.5),
  });
tileDef("street-map", "街道地图", ["street plan", "road map", "街区图"], [P.d("M2.5 9c5 0 7 2 9 6s4 6.5 10 6.5"), P.line(14, 2.5, 9.5, 21.5), P.line(2.5, 16, 8, 16)]);
tileDef("terrain-map", "地形图", ["topographic map", "contour map", "relief map", "等高线图"], [P.d("M2.5 18.5c3.5.5 5.5-1.5 7.5-1s4 2.5 7 2 4.5-2.5 4.5-2.5"), P.d("M5.5 13.5c-1-3 1-6.5 4.5-7.25s6.5 1.25 7 3.75-1.75 4.5-4.25 4.5-3-1-4.25-.5-2.5.75-3-.5Z"), P.d("M9 11.5c-.25-1.5 1-2.75 2.5-2.75s2.5 1 2.5 2-1.25 1.5-2.25 1.5-2.5.5-2.75-.75Z")]);
badge(map, [P.rect(15, 14.5, 6, 7, 0.75), P.line(17, 16.75, 17, 17.25), P.line(19, 16.75, 19, 17.25), P.line(17, 19, 17, 19.5), P.line(19, 19, 19, 19.5)], {
  name: "city-map",
  tags: tags("city map", "城市地图", "city plan", "urban map", "市区地图"),
});
tileDef("map-grid", "地图网格", ["grid reference", "coordinate grid", "map squares", "网格坐标"], [P.line(8.83, 2.5, 8.83, 21.5), P.line(15.17, 2.5, 15.17, 21.5), P.line(2.5, 8.83, 21.5, 8.83), P.line(2.5, 15.17, 21.5, 15.17)]);

{
  const rows = [
    [P.circle(5.5, 6, 1.5), P.line(9.5, 6, 20, 6)],
    [P.rect(4, 10.5, 3, 3, 0.5), P.line(9.5, 12, 18, 12)],
    [P.poly([[5.5, 16.5], [7.25, 19.5], [3.75, 19.5]], true), P.line(9.5, 18, 16, 18)],
  ].flat();
  lineDef("map-legend", "图例", ["map key", "legend", "symbols", "地图图例"], rows, (h) => h.union(h.disc(5.5, 6, 1.5), h.rrect(4, 10.5, 3, 3, 0.5)));
}
{
  const bar = P.rect(2.5, 12, 19, 4, 0.75);
  const segs = [P.line(7.25, 12, 7.25, 16), P.line(12, 12, 12, 16), P.line(16.75, 12, 16.75, 16)];
  const ticks = [P.line(2.5, 8, 2.5, 10), P.line(12, 8, 12, 10), P.line(21.5, 8, 21.5, 10)];
  mk("map-scale", tags("map scale", "比例尺", "scale bar", "distance scale", "地图比例"), [bar, ...segs, ...ticks], {
    fill: (h) => h.union(h.sub(h.rrect(1.25, 10.75, 21.5, 6.5, 1.75), h.rrect(7.85, 12.6, 3.55, 2.8, 0), h.rrect(17.35, 12.6, 3.55, 2.8, 0)), bands(h, ticks, 2.5)),
    sec: (h) => h.rrect(2.5, 12, 19, 4, 0.75),
  });
}

// ======================================================================
// 24. Places & landmarks
// ======================================================================
alias("binoculars", "viewpoint");

const PIN = P.d("M12 21.5s-7-6.25-7-11.75a7 7 0 0 1 14 0C19 15.25 12 21.5 12 21.5Z");
const pinDef = (name, zh, extraTags, glyph) =>
  mk(name, tags(name, zh, ...extraTags), [PIN, ...glyph], {
    fill: (h) => h.sub(h.union(h.area(PIN), h.band(PIN, 2.5)), bands(h, glyph, 1.5)),
    sec: (h) => h.area(PIN),
  });
pinDef("home-location", "家", ["home address", "my home", "家的位置"], [P.d("M9 13.5v-3.25L12 7.5l3 2.75v3.25Z")]);
pinDef("work-location", "公司", ["work address", "office location", "公司地址"], [P.rect(8.5, 9, 7, 5, 0.75), P.d("M10.5 9V7.75h3V9")]);
pinDef("saved-place", "收藏地点", ["saved location", "bookmarked place", "已保存"], [P.d("M9.5 7h5v7.25L12 12.5l-2.5 1.75Z")]);
pinDef("favorite-place", "常去地点", ["favourite place", "loved place", "最爱地点"], [P.d("M12 14s-3.25-1.9-3.25-4.1a1.75 1.75 0 0 1 3.25-.85 1.75 1.75 0 0 1 3.25.85C15.25 12.1 12 14 12 14Z")]);
pinDef("point-of-interest", "兴趣点", ["POI", "attraction pin", "place of interest", "景点标记"], [P.poly([[12, 6.5], [13.2, 9], [15.8, 9.3], [13.9, 11.1], [14.4, 13.7], [12, 12.4], [9.6, 13.7], [10.1, 11.1], [8.2, 9.3], [10.8, 9]], true)]);
badge(look("map-pin"), "clock", { name: "recent-place", tags: tags("recent place", "最近地点", "recent location", "history place", "最近访问") });

// ---------- settlements ----------
{
  const houses = [rp([[2.5, 21], [2.5, 13], [6.5, 9.5], [10.5, 13], [10.5, 21]], 0.75), rp([[10.5, 21], [10.5, 9.5], [15, 5.5], [19.5, 9.5], [19.5, 21]], 0.75), P.line(21.5, 21, 19.5, 21)];
  const windows = [P.rect(5.25, 15, 2.5, 2.5, 0.5), P.rect(13.75, 11.5, 2.5, 2.5, 0.5), P.rect(13.75, 16.5, 2.5, 2.5, 0.5)];
  mk("town", tags("town", "小镇", "small town", "township", "城镇"), [...houses, ...windows], {
    fill: (h) => h.sub(h.union(houses.slice(0, 2).map((p) => h.union(h.area(p), h.band(p, 2.5))), h.band(houses[2], 2.5)), windows.map((w) => h.rrect(w.x, w.y, w.w, w.h, 0.25))),
    sec: (h) => h.union(houses.slice(0, 2).map((p) => h.area(p))),
  });
}
{
  const cottage = tfAll(look("cottage").stroke, { s: 0.66, at: [2, 21.5] });
  const tree = [P.d("M18.75 21.5v-5.5"), P.d("M18.75 16c-2 0-3-1.5-3-3.5s1.25-4.5 3-4.5 3 2.5 3 4.5-1 3.5-3 3.5Z")];
  mk("village", tags("village", "村庄", "rural village", "hamlet", "乡村"), [...cottage, ...tree], {
    fill: (h) => h.union(h.scaled(look("cottage").fill(h), 0.66, h.pt(2, 21.5)), h.band(tree[0], 2.5), h.union(h.areaD("M18.75 16c-2 0-3-1.5-3-3.5s1.25-4.5 3-4.5 3 2.5 3 4.5-1 3.5-3 3.5Z"), h.band(tree[1], 2.5))),
    sec: (h) => h.scaled(look("cottage").secondary(h), 0.66, h.pt(2, 21.5)),
  });
}

// ---------- landmarks ----------
{
  const roof = rp([[2.5, 8.5], [12, 3], [21.5, 8.5]], 0.75);
  const beam = P.line(3.5, 8.5, 20.5, 8.5);
  const columns = [P.line(6, 11, 6, 18), P.line(10, 11, 10, 18), P.line(14, 11, 14, 18), P.line(18, 11, 18, 18)];
  const base = [P.line(3.5, 18.5, 20.5, 18.5), P.line(2.5, 21.5, 21.5, 21.5)];
  lineDef("landmark", "地标", ["landmark building", "classical building", "名胜"], [roof, beam, ...columns, ...base], (h) => h.areaD("M2.5 8.5 12 3l9.5 5.5Z"));
}
{
  const obelisk = rp([[10, 19], [10.75, 5], [12, 2.5], [13.25, 5], [14, 19]], 0.5);
  const steps = [P.line(7, 19, 17, 19), P.line(5, 21.5, 19, 21.5)];
  mk("monument", tags("monument", "纪念碑", "obelisk", "memorial", "碑"), [obelisk, ...steps], {
    fill: (h) => h.union(h.union(h.area(obelisk), h.band(obelisk, 2.5)), bands(h, steps, 2.5)),
    sec: (h) => h.area(obelisk),
  });
}
{
  const legs = [P.d("M4 21.5C7.5 15 9.5 9 11 2.5"), P.d("M20 21.5C16.5 15 14.5 9 13 2.5")];
  const arch = P.d("M8.5 21.5a3.5 3.5 0 0 1 7 0");
  const decks = [P.line(7.5, 14.5, 16.5, 14.5), P.line(9.5, 8.5, 14.5, 8.5)];
  lineDef("tower-landmark", "塔", ["tower", "eiffel tower", "lattice tower", "铁塔"], [...legs, arch, ...decks], (h) => h.areaD("M4 21.5C7.5 15 9.5 9 11 2.5h2c1.5 6.5 3.5 12.5 7 19Z"));
}
{
  const head = P.circle(11, 5, 1.75);
  const body = P.d("M9 15.5V9.5a2 2 0 0 1 4 0v6");
  const arm = P.line(13, 8.5, 16, 3.5);
  const pedestal = P.rect(6.5, 15.5, 9, 6, 1);
  mk("statue", tags("statue", "雕像", "sculpture", "monument statue", "塑像"), [head, body, arm, pedestal], {
    fill: (h) => h.union(h.disc(11, 5, 3), h.union(h.areaD("M9 15.5V9.5a2 2 0 0 1 4 0v6Z"), h.band(body, 2.5)), h.band(arm, 2.5), h.rrect(5.25, 14.25, 11.5, 8.5, 2)),
    sec: (h) => h.rrect(6.5, 15.5, 9, 6, 1),
  });
}
{
  const block = P.d("M3 21.5V4.5h18v17h-5.5v-6a3.5 3.5 0 0 0-7 0v6Z");
  const attic = P.line(3, 8, 21, 8);
  mk("arch-landmark", tags("arch landmark", "凯旋门", "triumphal arch", "arc de triomphe", "拱门"), [block, attic], {
    fill: (h) => h.sub(h.union(h.area(block), h.band(block, 2.5)), h.band(attic, 1.5)),
    sec: (h) => h.area(block),
  });
}
{
  const columns = [P.line(5, 19, 5, 7), P.line(10, 19, 10, 10.5), P.line(15, 19, 15, 6), P.line(20, 19, 20, 13)];
  const caps = [P.line(3.5, 7, 6.5, 7), P.line(13.5, 6, 16.5, 6)];
  const ground = P.line(2.5, 21.5, 21.5, 21.5);
  lineDef("historic-site", "古迹", ["ruins", "heritage site", "ancient ruins", "遗址"], [...columns, ...caps, ground, P.line(2.5, 19, 21.5, 19)], (h) => h.rrect(2.5, 19, 19, 2.5, 0));
}

module.exports = { defs, aliases };
