// Set 127: Home — Renovation & Decoration, Decor, Fragrance & Air, Water, Gas, Energy Management,
// Home States (home-icon-library §34–§40).
// Variants reuse a base with a badge or a local glyph; synonyms are aliases.
const kit = require("../home-kit.cjs")();
const { P, mk, rp, T, ell, tfAll, head, water, look, badge, slash, alias, defs, aliases, bands } = kit;

// ---------- shared shapes ----------
const HOUSE = [[3.5, 10.25], [12, 3.25], [20.5, 10.25], [20.5, 21], [3.5, 21]];
const house = () => rp(HOUSE, 1);
const DROP = "M12 3c3 3.5 5 6.25 5 9a5 5 0 0 1-10 0c0-2.75 2-5.5 5-9Z";
const drop = (s = 1, dx = 0, dy = 0) => T(DROP, { s, at: [12, 12], dx, dy });
const FLAME = "M12 2.5c3 3.25 5.5 6 5.5 9.75a5.5 5.5 0 0 1-11 0c0-2 .9-3.6 2.1-5 .3 1.6 1.1 2.6 2.3 2.6-.6-2.6 0-4.9 1.1-7.35Z";
const flame = (s = 1, dx = 0, dy = 0) => T(FLAME, { s, at: [12, 12], dx, dy });
const BOLT = "M13.5 2.5 6 13.25h5.5L10.5 21.5l7.5-10.75h-5.5Z";
const bolt = (s = 1, dx = 0, dy = 0) => T(BOLT, { s, at: [12, 12], dx, dy });
const LEAF = "M5 19C5 10 10.5 5 19.5 4.5 19 13.5 14 19 5 19Z";
const leaf = (s = 1, dx = 0, dy = 0) => T(LEAF, { s, at: [12, 12], dx, dy });
/** A semicircular dial with a needle. */
const gauge = (cx, cy, r, ang = -40) => {
  const a = (ang - 90) * (Math.PI / 180);
  return [
    P.d(`M${cx - r} ${cy}a${r} ${r} 0 0 1 ${2 * r} 0`),
    P.line(cx, cy, +(cx + Math.cos(a) * r * 0.7).toFixed(2), +(cy + Math.sin(a) * r * 0.7).toFixed(2)),
  ];
};
/** A pipe elbow: horizontal run into a downward leg. */
const elbow = () => [P.d("M2.5 7.5h11a3 3 0 0 1 3 3v11"), P.d("M2.5 12.5h9.5v9")];

// Badge-zone glyphs, drawn around (18, 18).
const G = {
  flame: [T(FLAME, { s: 0.42, at: [12, 12], dx: 6, dy: 6.4 })],
  bolt: [P.d("M18.75 14 15.5 18.5h3l-.75 3.5 3.25-4.5h-3Z")],
  sun: [P.circle(18, 18, 1.75), P.line(18, 14.25, 18, 14.75), P.line(18, 21.25, 18, 21.75), P.line(14.25, 18, 14.75, 18), P.line(21.25, 18, 21.75, 18)],
  snow: [P.line(18, 14.25, 18, 21.75), P.line(14.75, 16.1, 21.25, 19.9), P.line(14.75, 19.9, 21.25, 16.1)],
  drop: [T(DROP, { s: 0.45, at: [12, 12], dx: 6, dy: 6.25 })],
  user: [P.circle(18, 15.75, 1.75), P.d("M14.5 21.5a3.5 3.5 0 0 1 7 0")],
  laptop: [P.rect(15, 14.5, 6, 4.5, 0.75), P.line(14, 21, 22, 21)],
  moon: [P.d("M20.5 19.5a3.5 3.5 0 1 1-2.75-5.25 2.75 2.75 0 0 0 2.75 5.25Z")],
};
const scent = (x, y, n = 3, gap = 3) =>
  Array.from({ length: n }, (_, i) => P.d(`M${x + i * gap} ${y}c-1-1.25 1-2.25 0-3.5s1-2.25 0-3.5`));

// =====================================================================
// §34 Renovation & Decoration
// =====================================================================
{
  const head1 = rp([[3, 7.5], [8.5, 2], [11, 4.5], [5.5, 10]], 0.6);
  const handle1 = P.line(8.75, 7.25, 18.5, 17);
  const brush = [P.line(21, 3, 13, 11), P.d("M13 11l-3.5 3.5c-1.25 1.25-2.25 4-.75 5.5s4.25.5 5.5-.75L17.75 15.75Z")];
  mk("renovation", ["renovation", "remodel", "diy", "装修", "翻新", "家装"], [head1, handle1, ...brush], {
    solid: [head1, brush[1]],
    sep: [brush[0]],
  });
  alias("renovation", "remodeling");
}
{
  const roof = P.poly([[3.5, 10.5], [12, 3.5], [20.5, 10.5]]);
  const walls = P.poly([[5.5, 9], [5.5, 14]]);
  const walls2 = P.poly([[18.5, 9], [18.5, 14]]);
  const barrier = P.rect(2.5, 14.5, 19, 4, 1);
  const stripes = [P.line(7, 15, 9, 18), P.line(11.5, 15, 13.5, 18), P.line(16, 15, 18, 18)];
  const legs = [P.line(5, 18.5, 5, 21.5), P.line(19, 18.5, 19, 21.5)];
  mk("construction-home", ["home construction", "building site", "renovation work", "施工", "房屋施工", "装修施工"], [roof, walls, walls2, barrier, ...stripes, ...legs], {
    solid: [barrier],
    knock: stripes,
  });
}
const BUCKET = "M4.5 9h15l-1.4 10.6a2 2 0 0 1-2 1.65H7.9a2 2 0 0 1-2-1.65Z";
{
  const bucket = P.d(BUCKET);
  const rim = P.line(3.5, 9, 20.5, 9);
  const drip = P.d("M8.5 9v3.25a1.25 1.25 0 0 0 2.5 0V9");
  const pour = P.d("M15 9c0-3.5 2.5-5.5 5.5-5.5");
  mk("paint", ["paint", "painting", "coat", "油漆", "涂料", "刷漆"], [bucket, rim, drip, pour], { solid: [bucket], knock: [drip] });
}
{
  const bucket = P.d(BUCKET);
  const lid = P.line(3.5, 9, 20.5, 9);
  const handle1 = P.d("M5 9a7 6 0 0 1 14 0");
  const label = P.rect(8.5, 12.5, 7, 4, 1);
  mk("paint-bucket", ["paint bucket", "paint can", "pail", "油漆桶", "涂料桶", "漆桶"], [bucket, lid, handle1, label], { solid: [bucket], knock: [label] });
}
{
  const parts = tfAll(
    [P.line(12, 2.5, 12, 11), P.rect(9, 11, 6, 3, 0.75), P.d("M9 14h6v3.5c0 2-1.5 4-3 4s-3-2-3-4Z")],
    { r: 35 },
  );
  mk("paint-brush", ["paint brush", "brush", "paintbrush", "油漆刷", "刷子", "漆刷"], parts, { solid: [parts[1], parts[2]] });
}
{
  const roller = P.rect(3, 3, 15, 5.5, 1.5);
  const frame = P.poly([[18, 5.75], [20.5, 5.75], [20.5, 11], [11.5, 11], [11.5, 14]]);
  const grip = P.rect(10, 14, 3, 7.5, 1.25);
  mk("paint-roller", ["paint roller", "roller", "wall paint", "滚筒刷", "油漆滚筒", "滚刷"], [roller, frame, grip], { solid: [roller, grip] });
}
{
  const roll = P.d("M4 4.5h11a2.5 2.5 0 0 1 0 5H4a2.5 2.5 0 0 1 0-5Z");
  const sheet = P.poly([[15, 9.5], [15, 21.5], [5, 21.5], [5, 9.5]]);
  const dots = [P.dot(8, 13, 0.6), P.dot(12, 15.5, 0.6), P.dot(8, 18.5, 0.6), P.dot(12, 12, 0.6), P.dot(12, 19, 0.6)];
  const end = P.circle(17.5, 7, 1);
  mk("wallpaper", ["wallpaper", "wall covering", "roll", "墙纸", "壁纸", "墙布"], [roll, sheet, end, ...dots], {
    solid: [roll],
    sec: (h) => h.areaD("M5 9.5h10v12H5Z"),
  });
}
{
  const panel = P.rect(3, 3, 18, 18, 1.5);
  const slats = [P.line(9, 3.5, 9, 20.5), P.line(15, 3.5, 15, 20.5)];
  mk("wall-panel", ["wall panel", "cladding", "slat wall", "墙板", "护墙板", "装饰墙板"], [panel, ...slats], { solid: [panel], knock: slats });
}
{
  const wallR = P.rect(2.5, 4, 19, 16, 1.25);
  const rows = [P.line(3, 9.33, 21, 9.33), P.line(3, 14.67, 21, 14.67)];
  const joints = [P.line(9, 4.5, 9, 9.33), P.line(15, 4.5, 15, 9.33), P.line(6, 9.33, 6, 14.67), P.line(12, 9.33, 12, 14.67), P.line(18, 9.33, 18, 14.67), P.line(9, 14.67, 9, 19.5), P.line(15, 14.67, 15, 19.5)];
  mk("wall", ["wall", "brick wall", "masonry", "墙", "墙面", "砖墙"], [wallR, ...rows, ...joints], { solid: [wallR], knock: [...rows, ...joints] });
  alias("wall", "brick-wall");
}
{
  const plane = rp([[6.5, 7], [21.5, 7], [17.5, 18], [2.5, 18]], 0.75);
  const planks = [P.line(5.5, 10.67, 20.25, 10.67), P.line(4.25, 14.33, 18.9, 14.33)];
  mk("floor", ["floor", "flooring", "ground", "地面", "地板", "楼面"], [plane, ...planks], { solid: [plane], knock: planks });
  alias("floor", "flooring");
}
{
  const r = P.rect(3, 4, 18, 16, 1.25);
  // Long planks run vertically (a brick wall runs horizontally), joints staggered.
  const rows = [P.line(7.5, 4.5, 7.5, 19.5), P.line(12, 4.5, 12, 19.5), P.line(16.5, 4.5, 16.5, 19.5)];
  const joints = [P.line(3.5, 13, 7.5, 13), P.line(7.5, 8.5, 12, 8.5), P.line(12, 15.5, 16.5, 15.5), P.line(16.5, 10, 20.5, 10)];
  mk("wood-floor", ["wood floor", "hardwood", "parquet", "木地板", "实木地板", "复合地板"], [r, ...rows, ...joints], { solid: [r], knock: [...rows, ...joints] });
}
{
  const plane = rp([[6.5, 6], [21.5, 6], [17.5, 19], [2.5, 19]], 0.75);
  const grid = [P.line(5.25, 10.33, 20.15, 10.33), P.line(3.9, 14.67, 18.85, 14.67), P.line(11.5, 6.5, 8, 18.5), P.line(16.5, 6.5, 13, 18.5)];
  mk("tile-floor", ["tile floor", "tiled floor", "floor tiles", "瓷砖地面", "地砖", "铺砖地面"], [plane, ...grid], { solid: [plane], knock: grid });
}
{
  const rug = P.rect(5, 4, 14, 16, 1.5);
  const fringe = [7.5, 10.5, 13.5, 16.5].flatMap((x) => [P.line(x, 2, x, 4), P.line(x, 20, x, 22)]);
  const inner = P.rect(8, 7.5, 8, 9, 1);
  mk("carpet-floor", ["carpet", "rug", "carpet floor", "地毯", "地毯地面", "满铺地毯"], [rug, ...fringe, inner], { solid: [rug], knock: [inner] });
}
{
  const plane = rp([[2.5, 3], [21.5, 3], [17.5, 9], [6.5, 9]], 0.75);
  const walls = [P.line(6.5, 9, 6.5, 21), P.line(17.5, 9, 17.5, 21)];
  const lamp = [P.line(12, 9, 12, 12), P.d("M9 15.5a3 3 0 0 1 6 0Z")];
  mk("ceiling", ["ceiling", "ceiling light", "overhead", "天花板", "吊顶", "顶棚"], [plane, ...walls, ...lamp], { solid: [plane, lamp[1]] });
}
{
  const plane = rp([[2.5, 4], [21.5, 4], [18, 14], [6, 14]], 0.75);
  const grid = [P.line(4.25, 9, 19.75, 9), P.line(10, 4.5, 9.25, 13.5), P.line(14, 4.5, 14.75, 13.5)];
  const light = P.line(10, 19, 14, 19);
  mk("ceiling-panel", ["ceiling panel", "suspended ceiling", "ceiling tile", "吊顶板", "天花板扣板", "集成吊顶"], [plane, ...grid, light], { solid: [plane], knock: grid });
}
{
  const wallL = P.line(3, 21.5, 3, 11);
  const profile = P.d("M3 11V7.5c2 0 3-1 3-2.5S7.5 3 9 3h12");
  const ceilingL = P.line(9, 3, 21, 3);
  const lines = [P.line(3, 7.5, 21, 7.5)];
  mk("molding", ["molding", "crown molding", "cornice", "石膏线", "顶角线", "装饰线条"], [wallL, profile, ...lines], {
    sec: (h) => h.areaD("M3 7.5c2 0 3-1 3-2.5S7.5 3 9 3h12v4.5Z"),
  });
}
{
  const wallL = P.line(3, 3, 3, 21.5);
  const board = P.rect(3, 16.5, 18, 4, 0.75);
  const floorL = P.line(2.5, 21.5, 21.5, 21.5);
  const wallTex = [P.line(8, 6, 8, 12), P.line(14, 4, 14, 12)];
  mk("baseboard", ["baseboard", "skirting board", "trim", "踢脚线", "踢脚板", "墙脚线"], [wallL, board, floorL], { solid: [board] });
}
{
  const tiles = [[3, 3], [13, 3], [3, 13], [13, 13]].map(([x, y]) => rp([[x, y], [x + 8, y], [x + 8, y + 8], [x, y + 8]], 1.25));
  mk("tile", ["tile", "tiles", "square tiles", "瓷砖", "砖块", "铺砖"], tiles, { solid: [tiles[0], tiles[3]], sec: (h) => h.union(tiles.map((t) => h.area(t))) });
}
{
  const t = P.rect(3, 3, 18, 18, 2);
  const diamond = P.poly([[12, 6.5], [17.5, 12], [12, 17.5], [6.5, 12]], true);
  const dot = P.circle(12, 12, 1.25);
  mk("ceramic-tile", ["ceramic tile", "glazed tile", "pattern tile", "陶瓷砖", "釉面砖", "花砖"], [t, diamond, dot], { solid: [t], knock: [diamond, dot] });
}
{
  const log = P.d("M7 7h12a3.5 5 0 0 1 0 10H7");
  const end = ell(7, 12, 3.5, 5);
  const rings = [ell(7, 12, 1.5, 2.5)];
  const grain = [P.line(12, 10, 18, 10), P.line(13, 14, 19, 14)];
  mk("wood", ["wood", "timber", "log", "木材", "木头", "原木"], [log, end, ...rings, ...grain], {
    solid: [end],
    knock: rings,
    sec: (h) => h.union(h.area(end), h.areaD("M7 7h12a3.5 5 0 0 1 0 10H7Z")),
  });
}
{
  const rock = rp([[2.5, 17.5], [4.5, 10], [9.5, 6], [15.5, 6.5], [20.5, 11], [21.5, 17.5], [17, 20], [7, 20]], 1.75);
  const crack = P.poly([[9.5, 6.5], [11.5, 10], [10, 12.5], [12.5, 15.5]]);
  mk("stone", ["stone", "rock", "natural stone", "石材", "石头", "天然石"], [rock, crack], { solid: [rock], knock: [crack] });
}
{
  const slab = P.rect(3, 4, 18, 16, 1.5);
  const veins = [P.d("M5.5 8c3 1 4 4 7 4.5s3.5 3 5.5 4"), P.d("M12 6.5c.5 2 2 2.5 3 2.5")];
  mk("marble", ["marble", "marble slab", "stone slab", "大理石", "大理石板", "云石"], [slab, ...veins], { solid: [slab], knock: veins });
}
{
  const block = rp([[3, 9], [9, 4], [21, 4], [21, 15], [15, 20], [3, 20]], 0.75);
  const edges = [P.poly([[3, 9], [15, 9], [21, 4]]), P.line(15, 9, 15, 20)];
  const grit = [P.dot(7, 13, 0.6), P.dot(10.5, 16.5, 0.6), P.dot(11, 12.5, 0.6), P.dot(6.5, 17, 0.6)];
  mk("concrete", ["concrete", "cement", "concrete block", "混凝土", "水泥", "水泥块"], [block, ...edges, ...grit], { solid: [block], knock: [...edges, ...grit] });
}
{
  const faces = [P.line(3, 3, 3, 21), P.line(21, 3, 21, 21)];
  const batt = P.poly([[3, 4.5], [21, 7.5], [3, 10.5], [21, 13.5], [3, 16.5], [21, 19.5]]);
  mk("insulation", ["insulation", "thermal insulation", "insulated wall", "保温层", "隔热", "保温棉"], [...faces, batt], {
    sec: (h) => h.areaD("M3 3h18v18H3Z"),
  });
}
{
  const shield = P.d("M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6Z");
  const d = drop(0.5, 0, 0.75);
  mk("waterproof", ["waterproof", "water resistant", "damp proof", "防水", "防水层", "防潮"], [shield, d], { solid: [shield], knock: [d] });
}
{
  const wallR = P.rect(12.5, 2.5, 4, 19, 1);
  const waves = [P.d("M4 8.5a5 5 0 0 1 0 7"), P.d("M7.5 6a8.5 8.5 0 0 1 0 12")];
  const quiet = [P.line(19.5, 10.5, 21.5, 10.5), P.line(19.5, 13.5, 21.5, 13.5)];
  mk("soundproof", ["soundproof", "sound insulation", "acoustic", "隔音", "隔音墙", "降噪"], [wallR, ...waves, ...quiet], { solid: [wallR] });
}
{
  const kase = P.rect(2.5, 6, 11, 11, 3);
  const hub = P.circle(8, 11.5, 2);
  const tapeL = P.poly([[13.5, 14.5], [21.5, 14.5], [21.5, 17]]);
  const ticks = [P.line(16, 14.5, 16, 12.75), P.line(19, 14.5, 19, 12.75)];
  mk("measurement", ["measurement", "tape measure", "measure", "测量", "卷尺", "量尺"], [kase, hub, tapeL, ...ticks], { solid: [kase], knock: [hub] });
}
{
  const sheet = P.d("M6 2.5h13.5V17H6a2.5 2.5 0 0 0 0 5h13.5V17");
  const rollEnd = P.d("M6 2.5A2.5 2.5 0 0 0 3.5 5v14.5");
  const plan = P.poly([[9, 11], [12.5, 7.5], [16, 11], [16, 15], [9, 15]], true);
  mk("blueprint-home", ["blueprint", "floor plan", "house plan", "蓝图", "户型图", "设计图"], [sheet, rollEnd, plan], {
    sec: (h) => h.areaD("M6 2.5h13.5V17H6Z"),
  });
}
{
  const seat = P.rect(3, 13, 11, 4.5, 1.25);
  const back = P.rect(4, 9, 9, 4, 1.25);
  const legs = [P.line(4.5, 17.5, 4.5, 20), P.line(12.5, 17.5, 12.5, 20)];
  const shade = rp([[15, 8], [16.5, 3], [20.5, 3], [22, 8]], 0.5);
  const pole = [P.line(18.5, 8, 18.5, 20.5), P.line(16.5, 20.5, 20.5, 20.5)];
  mk("interior-design", ["interior design", "furnishing", "room design", "室内设计", "软装设计", "家居设计"], [seat, back, ...legs, shade, ...pole], {
    solid: [seat, back, shade],
  });
}

// =====================================================================
// §35 Decor
// =====================================================================
const VASE = "M9 3.5h6M10 3.5v2c0 1.5-4 3-4 8 0 4 2.5 7 6 7s6-3 6-7c0-5-4-6.5-4-8v-2";
const decor = (() => {
  const vase = P.d("M10 3.5h4v2c0 1.5 4 3 4 8 0 4-2.5 7-6 7s-6-3-6-7c0-5 4-6.5 4-8Z");
  const rim = P.line(8.5, 3.5, 15.5, 3.5);
  const band = P.line(7, 13, 17, 13);
  return mk("decor", ["decor", "decoration", "vase", "装饰", "家居装饰", "摆件"], [vase, rim, band], { solid: [vase], knock: [band] });
})();
alias("decor", "decoration");
{
  const easel = [P.line(7, 21.5, 8.5, 16), P.line(17, 21.5, 15.5, 16), P.line(12, 16, 12, 21.5), P.line(12, 5, 12, 2.5)];
  const canvas = P.rect(5, 5, 14, 11, 1);
  const mtn = P.poly([[6.5, 14.5], [10, 10], [12.5, 12.5], [14.5, 10.5], [17.5, 14.5]]);
  mk("painting", ["painting", "artwork", "canvas", "画作", "油画", "挂画"], [...easel, canvas, mtn], { solid: [canvas], knock: [mtn], sep: [] });
}
{
  const poster = P.rect(5, 3, 14, 18, 1);
  const tapes = [P.line(4, 3.5, 7, 3.5), P.line(17, 3.5, 20, 3.5)];
  const sun = P.circle(12, 9, 2.25);
  const lines = [P.line(8, 14.5, 16, 14.5), P.line(8, 17.5, 13, 17.5)];
  mk("poster-home", ["poster", "wall poster", "print", "海报", "装饰海报", "墙面海报"], [poster, ...tapes, sun, ...lines], { solid: [poster], knock: [sun, ...lines] });
}
{
  const bust = P.d("M12 3a3.5 3.5 0 0 1 3.5 3.5c0 2-1.5 3.5-3.5 3.5S8.5 8.5 8.5 6.5A3.5 3.5 0 0 1 12 3Z");
  const shoulders = P.d("M6.5 15.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5Z");
  const plinth = P.rect(7.5, 15.5, 9, 6, 1);
  mk("sculpture", ["sculpture", "statue", "bust", "雕塑", "雕像", "半身像"], [bust, shoulders, plinth], { solid: [bust, shoulders, plinth] });
}
{
  const hook = P.d("M12 2.5v3");
  const cap = P.rect(10, 5.5, 4, 2.5, 0.75);
  const ball = P.circle(12, 14.5, 6.5);
  const band = P.d("M5.75 13c4 1.5 8.5 1.5 12.5 0");
  mk("ornament", ["ornament", "bauble", "hanging ornament", "饰品", "挂饰", "装饰球"], [hook, cap, ball, band], { solid: [ball, cap], knock: [band] });
}
{
  const h0 = head(12, 4.5);
  const body = P.d("M8.5 16l1-6.5a2.5 2.5 0 0 1 5 0l1 6.5Z");
  const base = P.rect(6, 17.5, 12, 4, 1);
  mk("figurine", ["figurine", "statuette", "collectible", "小摆件", "人偶", "手办"], [h0, body, base], { solid: [h0, body, base], sep: [h0, body] });
}
const candle = (() => {
  const body = P.rect(8, 10, 8, 11.5, 1.25);
  const fl = P.d("M12 3.25c1.4 1.6 2.1 2.75 2.1 3.9a2.1 2.1 0 0 1-4.2 0c0-1.15.7-2.3 2.1-3.9Z");
  const wick = P.line(12, 9, 12, 10);
  return mk("candle", ["candle", "candlelight", "wax candle", "蜡烛", "烛光", "蜡烛灯"], [body, fl, wick], { solid: [body, fl] });
})();
{
  const bowl = P.d("M3.5 15h17a8.5 6 0 0 1-17 0Z");
  const sticks = [P.line(9, 15, 7.5, 6), P.line(13, 15, 14.5, 6)];
  const smoke = [P.d("M7.5 4.5c-1-1 1-1.75 0-2.5"), P.d("M14.5 4.5c-1-1 1-1.75 0-2.5")];
  mk("incense", ["incense", "incense burner", "censer", "香", "香炉", "熏香"], [bowl, ...sticks, ...smoke], { solid: [bowl] });
}
{
  const holder = P.rect(4, 18, 16, 3.5, 1.75);
  const stick = P.line(8, 18, 17, 6.5);
  const smoke = P.d("M18 4.75c1.5-.5 1-2 2.5-2.5");
  const ember = P.circle(17.25, 6.25, 1);
  mk("incense-stick", ["incense stick", "joss stick", "agarbatti", "线香", "香棒", "熏香棒"], [holder, stick, smoke, ember], { solid: [holder, ember] });
}
const diffuser = (() => {
  const body = P.d("M4.5 21.5c0-6 3.25-9.5 7.5-9.5s7.5 3.5 7.5 9.5Z");
  const mist = scent(9, 9.5, 3, 3);
  const led = P.line(9.5, 18, 14.5, 18);
  return mk("diffuser", ["diffuser", "aroma diffuser", "humidifier", "香薰机", "扩香器", "香薰加湿器"], [body, ...mist, led], { solid: [body], knock: [led] });
})();
alias("diffuser", "aroma-diffuser");
{
  const waves = scent(7, 20.5, 3, 4.5).map((p) => T(p.d, { s: 1.6, at: [12, 20.5] }));
  const sparkle = [P.line(19, 3, 19, 7), P.line(17, 5, 21, 5)];
  mk("aroma", ["aroma", "scent", "fragrance", "香气", "芳香", "香味"], [...waves, ...sparkle]);
}
{
  const pot = P.d("M7 14h10l-1.25 6.25a1.5 1.5 0 0 1-1.5 1.25h-4.5a1.5 1.5 0 0 1-1.5-1.25Z");
  const stem = P.line(12, 14, 12, 7);
  const leaves = [P.d("M12 10c-3.5 0-6-2-6-5.5 3.5 0 6 2 6 5.5Z"), P.d("M12 8c3.5 0 6-2 6-5.5-3.5 0-6 2-6 5.5Z")];
  mk("plant-decor", ["potted plant", "house plant", "plant decor", "绿植", "盆栽", "室内植物"], [pot, stem, ...leaves], { solid: [pot, ...leaves] });
}
{
  const vase = P.d("M8.5 12h7l-.75 7.75a2 2 0 0 1-2 1.75h-1.5a2 2 0 0 1-2-1.75Z");
  const stems = [P.line(12, 12, 12, 7), P.line(10.5, 12, 7, 8), P.line(13.5, 12, 17, 8)];
  const blooms = [P.circle(12, 5, 2), P.circle(6, 7, 1.75), P.circle(18, 7, 1.75)];
  mk("flower-decor", ["flower vase", "bouquet", "flowers", "花瓶", "插花", "鲜花装饰"], [vase, ...stems, ...blooms], { solid: [vase, ...blooms] });
}
{
  const fold = P.d("M3 7.5h15a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3H6a3 3 0 0 0 0 6h15");
  const top = P.line(3, 7.5, 3, 4.5);
  const fringe = [P.line(21, 19.5, 21, 21.5), P.line(18, 19.5, 18, 21.5), P.line(15, 19.5, 15, 21.5)];
  mk("throw", ["throw blanket", "throw", "blanket", "盖毯", "沙发毯", "毛毯"], [fold, ...fringe], {
    sec: (h) => h.areaD("M3 7.5h15a3 3 0 0 1 3 3 3 3 0 0 1-3 3H6a3 3 0 0 0 0 6h15V19.5H6a3 3 0 0 1 0-6h12A3 3 0 0 0 18 7.5Z"),
  });
}
{
  const body = P.rect(4, 4, 16, 14.5, 4);
  const face = P.circle(12, 11.25, 4.25);
  const hands = P.poly([[12, 9], [12, 11.25], [13.75, 12.25]]);
  const feet = [P.line(7, 18.5, 6, 21), P.line(17, 18.5, 18, 21)];
  mk("clock-table", ["table clock", "desk clock", "mantel clock", "台钟", "座钟", "桌面时钟"], [body, face, hands, ...feet], { solid: [body], knock: [face, hands] });
}
{
  const bask = P.d("M3.5 10h17l-2 9.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5Z");
  const weave = [P.line(5, 13.5, 19, 13.5), P.line(5.75, 17, 18.25, 17), P.line(9.5, 10.5, 10, 20.5), P.line(14.5, 10.5, 14, 20.5)];
  const handles = [P.d("M7 10V8a5 5 0 0 1 10 0v2")];
  mk("basket-decor", ["woven basket", "storage basket", "wicker", "编织篮", "收纳篮", "藤编篮"], [bask, ...weave, ...handles], { solid: [bask], knock: weave });
}
{
  const lid = P.rect(2.5, 6, 19, 4.5, 1);
  const box = P.d("M4 10.5h16v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5Z");
  const ornament = P.poly([[12, 12.5], [14.5, 15.5], [12, 18.5], [9.5, 15.5]], true);
  const knob = P.line(10.5, 4, 13.5, 4);
  mk("decorative-box", ["decorative box", "keepsake box", "trinket box", "装饰盒", "收纳盒", "首饰盒"], [lid, box, ornament, knob], { solid: [lid, box], knock: [ornament] });
}
{
  const lf = leaf(0.62, -4.5, 3);
  const vein = T("M5 19 14 10", { s: 0.62, at: [12, 12], dx: -4.5, dy: 3 });
  const snowf = [P.line(16, 3, 16, 12), P.line(12.1, 5.25, 19.9, 9.75), P.line(12.1, 9.75, 19.9, 5.25)];
  mk("seasonal-decor", ["seasonal decor", "seasonal", "autumn winter", "季节装饰", "应季装饰", "四季装饰"], [lf, vein, ...snowf], { solid: [lf], knock: [vein] });
}
{
  const ring = P.circle(12, 13, 7.5);
  const inner = P.circle(12, 13, 3.5);
  const bow = [P.poly([[12, 5.5], [8.5, 3], [8.5, 8]], true), P.poly([[12, 5.5], [15.5, 3], [15.5, 8]], true)];
  const berries = [P.dot(7.5, 16.5, 0.75), P.dot(16.5, 16.5, 0.75), P.dot(12, 19.25, 0.75)];
  mk("holiday-decor", ["holiday decor", "wreath", "christmas", "节日装饰", "花环", "圣诞装饰"], [ring, inner, ...bow, ...berries], {
    fill: (h) => h.union(h.sub(h.disc(12, 13, 8.75), h.disc(12, 13, 2.25), h.union(berries.map((b) => h.disc(b.x, b.y, 1.25)))), ...bow.map((b) => h.area(b)), bands(h, bow)),
    sec: (h) => h.sub(h.disc(12, 13, 7.5), h.disc(12, 13, 3.5)),
  });
}

// =====================================================================
// §36 Fragrance & Air
// =====================================================================
{
  const bottle = P.d("M8 11h8v8.5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Z");
  const neck = P.rect(9.5, 8, 5, 3, 0.5);
  const bulb = P.d("M10.5 8V5.5a1.5 1.5 0 0 1 3 0V8");
  const d = drop(0.35, 0, 4.25);
  mk("essential-oil", ["essential oil", "dropper bottle", "aromatherapy oil", "精油", "滴管瓶", "香薰精油"], [bottle, neck, bulb, d], { solid: [bottle, neck], knock: [d] });
}
const fragrance = (() => {
  const bottle = P.rect(5, 10, 12, 11.5, 2.5);
  const neck = P.rect(9, 7, 4, 3, 0.5);
  const cap = P.rect(8, 3.5, 6, 3.5, 1);
  const mist = [P.dot(19, 4.5, 0.6), P.dot(21, 6.5, 0.6), P.dot(19.5, 8, 0.6)];
  const label = P.line(8.5, 15.5, 13.5, 15.5);
  return mk("fragrance", ["fragrance", "perfume", "home fragrance", "香氛", "香水", "室内香氛"], [bottle, neck, cap, ...mist, label], {
    solid: [bottle, cap],
    knock: [label],
  });
})();
alias("fragrance", "perfume-home");
{
  const can = P.rect(7, 8, 9, 13.5, 2);
  const valve = P.rect(9.5, 4.5, 4, 3.5, 0.75);
  const nozzle = P.line(13.5, 5.5, 15, 5.5);
  const mist = [P.line(17.5, 3.5, 20, 2.5), P.line(17.5, 5.5, 21, 5.5), P.line(17.5, 7.5, 20, 8.5)];
  mk("air-freshener", ["air freshener", "room spray", "aerosol", "空气清新剂", "除味喷雾", "芳香喷雾"], [can, valve, nozzle, ...mist], { solid: [can] });
}
badge(candle, [P.d("M18 13.75c.5 2.25 1.5 3.25 3.75 3.75-2.25.5-3.25 1.5-3.75 3.75-.5-2.25-1.5-3.25-3.75-3.75 2.25-.5 3.25-1.5 3.75-3.75Z")], {
  name: "candle-scented",
  tags: ["scented candle", "aroma candle", "fragrant candle", "香薰蜡烛", "香氛蜡烛", "芳香蜡烛"],
});
{
  const box = P.rect(4, 9, 16, 12.5, 2.5);
  const vents = [P.line(8, 13, 16, 13), P.line(8, 17, 16, 17)];
  const sparkle = [P.line(12, 2.5, 12, 6.5), P.line(10, 4.5, 14, 4.5)];
  mk("deodorizer", ["deodorizer", "odor absorber", "air purifier box", "除臭剂", "除味盒", "除臭"], [box, ...vents, ...sparkle], { solid: [box], knock: vents });
}
const odor = (() => {
  const waves = scent(6.5, 21, 3, 5.5).map((p) => T(p.d, { s: 1.75, at: [12, 21] }));
  return mk("odor", ["odor", "smell", "bad smell", "异味", "气味", "臭味"], waves);
})();
slash(odor, { name: "odor-remove", tags: ["remove odor", "deodorize", "odor free", "去异味", "除味", "除臭"] });
{
  const petals = [0, 72, 144, 216, 288].map((a) => {
    const r = (a - 90) * (Math.PI / 180);
    return P.circle(+(9 + Math.cos(r) * 3.25).toFixed(2), +(14 + Math.sin(r) * 3.25).toFixed(2), 2);
  });
  const core = P.circle(9, 14, 1.25);
  const grains = [P.dot(17, 4, 0.75), P.dot(20.5, 7, 0.75), P.dot(16.5, 8.5, 0.75), P.dot(20, 11.5, 0.75)];
  mk("pollen", ["pollen", "hay fever", "flower pollen", "花粉", "花粉过敏", "花粉浓度"], [...petals, core, ...grains], {
    solid: [core],
    sec: (h) => h.union(petals.map((p) => h.area(p))),
  });
}
{
  const motes = [[5, 6, 1.25], [11, 4.5, 0.75], [16.5, 7, 1.5], [7.5, 12, 1.5], [13.5, 12.5, 1], [19, 13, 0.75], [5, 18, 0.75], [10.5, 18.5, 1.25], [17, 18.5, 1.5]];
  const dots = motes.map(([x, y, r]) => ell(x, y, r, r));
  mk("dust-air", ["dust", "airborne dust", "particles", "灰尘", "扬尘", "空气灰尘"], dots, { solid: dots });
}
{
  const smoke = [P.d("M7 21c-2-2.5 2-4.5 0-7s2-4.5 0-7"), P.d("M12 21c-2-2.5 2-4.5 0-7s2-4.5 0-7-1-3.5 1-5"), P.d("M17 21c-2-2.5 2-4.5 0-7s2-4.5 0-7")];
  mk("smoke-air", ["smoke", "smoky air", "fumes", "烟雾", "油烟", "空气烟雾"], smoke);
}
{
  const ball = P.circle(12, 12, 5.5);
  const spikes = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.line(+(12 + Math.cos(r) * 7).toFixed(2), +(12 + Math.sin(r) * 7).toFixed(2), +(12 + Math.cos(r) * 9.5).toFixed(2), +(12 + Math.sin(r) * 9.5).toFixed(2));
  });
  const dots = [P.circle(10, 10.5, 1), P.circle(14, 13.5, 1)];
  mk("allergen", ["allergen", "allergy", "irritant", "过敏原", "致敏物", "过敏"], [ball, ...spikes, ...dots], { solid: [ball], knock: dots });
}

// =====================================================================
// §37 Water
// =====================================================================
alias("water", "water-drop");
{
  const body = P.d("M4 9h9a3 3 0 0 1 3 3v2.5");
  const base = P.rect(2.5, 6.5, 4, 6, 1);
  const spout = P.line(16, 14.5, 16, 15.5);
  const handle1 = [P.line(10, 9, 10, 5.5), P.line(7.5, 4.5, 12.5, 4.5)];
  const d = drop(0.38, 4, 7.25);
  mk("tap", ["tap", "faucet", "spigot", "水龙头", "龙头", "水嘴"], [body, base, spout, ...handle1, d], { solid: [base, d] });
}
const pipe = (() => {
  const [outer, inner] = elbow();
  const flanges = [P.line(2.5, 6, 2.5, 14), P.line(10.5, 21.5, 18, 21.5)];
  return mk("pipe", ["pipe", "plumbing", "pipe elbow", "管道", "水管", "弯头"], [outer, inner, ...flanges], {
    sec: (h) => h.areaD("M2.5 7.5h11a3 3 0 0 1 3 3v11H12v-9H2.5Z"),
  });
})();
badge(pipe, [T(DROP, { s: 0.45, at: [12, 12], dx: 6, dy: 6.25 })], { name: "water-pipe", tags: ["water pipe", "water line", "plumbing", "水管", "给水管", "供水管道"] });
{
  const body = P.circle(12, 12, 9);
  const window1 = P.rect(8, 7, 8, 3.5, 0.75);
  const d = drop(0.38, 0, 3.75);
  mk("water-meter", ["water meter", "meter", "water reading", "水表", "水表读数", "计量表"], [body, window1, d], { solid: [body], knock: [window1, d] });
}
{
  const d = drop(0.7, -4.5, -1);
  const bars = [P.line(15, 21, 15, 16), P.line(18.5, 21, 18.5, 12), P.line(22 - 0.5, 21, 21.5, 14)];
  mk("water-usage", ["water usage", "water consumption", "water stats", "用水量", "用水统计", "耗水量"], [d, ...bars], { solid: [d] });
}
{
  const g = gauge(12, 15, 8.5, 45);
  const base = P.line(3.5, 15, 20.5, 15);
  const d = drop(0.38, 0, 7.75);
  mk("water-pressure", ["water pressure", "pressure gauge", "psi", "水压", "水压表", "压力表"], [...g, base, d], {
    solid: [d],
    sec: (h) => h.areaD("M3.5 15a8.5 8.5 0 0 1 17 0Z"),
  });
}
{
  const tank = P.rect(5, 5, 10, 16.5, 4);
  const cap = P.line(8, 2.5, 12, 2.5);
  const capN = P.line(10, 2.5, 10, 5);
  const d = drop(0.4, -2, 1.5);
  const sparkle = [P.d("M19 7c.4 1.9 1.1 2.6 3 3-1.9.4-2.6 1.1-3 3-.4-1.9-1.1-2.6-3-3 1.9-.4 2.6-1.1 3-3Z")];
  mk("water-softener", ["water softener", "softener", "soft water", "软水机", "软水器", "软化水"], [tank, cap, capN, d, ...sparkle], { solid: [tank], knock: [d] });
}
{
  const glass = P.d("M5.5 3.5h13l-1.5 16.25a2 2 0 0 1-2 1.75H9a2 2 0 0 1-2-1.75Z");
  const level = P.line(6.5, 10, 17.5, 10);
  const d = drop(0.38, 0, 3.5);
  mk("drinking-water", ["drinking water", "glass of water", "potable water", "饮用水", "直饮水", "一杯水"], [glass, level, d], {
    sec: (h) => h.areaD("M6.5 10h11l-.9 9.75a2 2 0 0 1-2 1.75H9.4a2 2 0 0 1-2-1.75Z"),
  });
}
{
  const d = drop(0.8, -3, 1);
  const heat = [P.d("M17 9c-1-1.25 1-2.25 0-3.5s1-2.25 0-3.5"), P.d("M21 9c-1-1.25 1-2.25 0-3.5s1-2.25 0-3.5")];
  mk("hot-water", ["hot water", "heated water", "warm water", "热水", "热水供应", "温水"], [d, ...heat], { solid: [d] });
}
badge(look("water"), G.snow, { name: "cold-water", tags: ["cold water", "chilled water", "cool water", "冷水", "凉水", "冷水供应"] });
{
  const tank = P.rect(4, 3, 16, 12, 3);
  const level = water(8.5, 6, 18, 0.9, 4);
  const legs = [P.line(6.5, 15, 5, 21.5), P.line(17.5, 15, 19, 21.5), P.line(5.75, 18.5, 18.25, 18.5)];
  mk("tank-water", ["water tank", "cistern", "storage tank", "水箱", "储水箱", "水塔"], [tank, level, ...legs], { solid: [tank], knock: [level] });
}
{
  const motor = P.rect(3, 9, 9, 8, 2);
  const body = P.circle(15.5, 13, 4.5);
  const outlet = P.poly([[15.5, 8.5], [15.5, 4], [21.5, 4]]);
  const base = P.line(2.5, 20.5, 21, 20.5);
  const feet = [P.line(7.5, 17, 7.5, 20.5), P.line(15.5, 17.5, 15.5, 20.5)];
  const d = drop(0.3, 3.5, 1);
  mk("pump-water", ["water pump", "pump", "booster pump", "水泵", "增压泵", "抽水泵"], [motor, body, outlet, base, ...feet, d], { solid: [motor, body], knock: [d] });
}
const leak = (() => {
  const [outer, inner] = [P.line(2.5, 5, 21.5, 5), P.line(2.5, 10, 21.5, 10)];
  const crack = P.poly([[11, 10], [12, 8], [13, 10]]);
  const drops = [drop(0.35, 0, 3), drop(0.25, 0, 8.25)];
  return mk("leak", ["leak", "water leak", "drip", "泄漏", "漏水", "渗漏"], [outer, inner, crack, ...drops], {
    solid: drops,
    sec: (h) => h.areaD("M2.5 5h19v5h-19Z"),
  });
})();
alias("leak", "water-leak");
{
  const roof = P.poly([[4, 11], [12, 4], [20, 11]]);
  const walls = [P.line(6, 9.5, 6, 14), P.line(18, 9.5, 18, 14)];
  const waves = [water(16.5, 2, 22, 1, 4), water(20.5, 2, 22, 1, 4)];
  mk("flood", ["flood", "flooding", "water damage", "水浸", "漏水", "洪水"], [roof, ...walls, ...waves], {
    sec: (h) => h.areaD("M6 9.5 12 4.5l6 5V16H6Z"),
  });
}
const drain = (() => {
  const plate = P.rect(3, 3, 18, 18, 3);
  const ring = P.circle(12, 12, 5.5);
  const slots = [P.line(9, 10, 15, 10), P.line(9, 14, 15, 14), P.line(12, 7.5, 12, 16.5)];
  return mk("drain", ["drain", "floor drain", "drainage", "排水", "地漏", "下水口"], [plate, ring, ...slots], { solid: [plate], knock: [ring, ...slots] });
})();
alias("drain", "drainage");
{
  const cover = P.circle(12, 12, 9);
  const rim = P.circle(12, 12, 6);
  const grid = [P.line(8, 10, 16, 10), P.line(8, 14, 16, 14)];
  mk("sewer", ["sewer", "manhole", "sewage", "下水道", "污水管", "井盖"], [cover, rim, ...grid], { solid: [cover], knock: [rim, ...grid] });
}
const valve = (() => {
  const pipeL = P.rect(2.5, 14, 19, 5, 1);
  const body = P.rect(9, 12, 6, 9, 1.25);
  const stem = P.line(12, 12, 12, 8);
  const wheel = P.circle(12, 6, 3);
  return mk("valve", ["valve", "water valve", "gate valve", "阀门", "水阀", "闸阀"], [pipeL, body, stem, wheel], {
    solid: [body],
    sec: (h) => h.union(h.area(pipeL), h.area(body)),
  });
})();
{
  const pipeL = P.rect(2.5, 14, 19, 5, 1);
  const body = P.rect(9, 12, 6, 9, 1.25);
  const lever = P.line(12, 12, 20, 7);
  const pivot = P.circle(12, 10.75, 1.25);
  mk("shutoff-valve", ["shutoff valve", "stop valve", "main valve", "总阀", "截止阀", "关断阀"], [pipeL, body, lever, pivot], {
    solid: [body, pivot],
    sec: (h) => h.union(h.area(pipeL), h.area(body)),
  });
}
{
  const head1 = P.rect(10, 13, 4, 4, 1);
  const riser = P.line(12, 17, 12, 21.5);
  const ground = P.line(4, 21.5, 20, 21.5);
  const spray = [P.d("M10 12c-2-2-4.5-3-7.5-3"), P.d("M14 12c2-2 4.5-3 7.5-3"), P.line(12, 12, 12, 5), P.dot(4, 5.5, 0.6), P.dot(20, 5.5, 0.6), P.dot(12, 2.75, 0.6)];
  mk("irrigation-water", ["irrigation", "sprinkler", "watering", "灌溉", "喷灌", "洒水器"], [head1, riser, ground, ...spray], { solid: [head1] });
}
{
  const cloud = T("M7 15a4.5 4.5 0 0 1-.5-9 5.5 5.5 0 0 1 10.5-.5A4.75 4.75 0 0 1 17 15Z", { s: 0.78, at: [12, 15], dy: -2.25 });
  const rain = [P.line(8.5, 14.25, 7.75, 15.75), P.line(12.5, 14.25, 11.75, 15.75), P.line(16.5, 14.25, 15.75, 15.75)];
  const barrel = P.rect(6, 17.5, 12, 4, 1.5);
  mk("rainwater", ["rainwater", "rain harvesting", "rain barrel", "雨水", "雨水收集", "集雨"], [cloud, ...rain, barrel], { solid: [cloud, barrel] });
}
{
  const d = drop(0.95, -1, 0.5);
  const lf = leaf(0.38, 0.5, 3.5);
  mk("water-saving", ["water saving", "save water", "water efficient", "节水", "节约用水", "省水"], [d, lf], { solid: [d], knock: [lf] });
}

// =====================================================================
// §38 Gas
// =====================================================================
const gas = (() => {
  const outer = flame(1.05, 0, 0.5);
  const inner = P.d("M12 13.5c1.25 1.25 2 2.25 2 3.25a2 2 0 0 1-4 0c0-1 .75-2 2-3.25Z");
  const burner = P.line(5, 21.5, 19, 21.5);
  return mk("gas", ["gas", "gas flame", "burner", "燃气", "煤气", "天然气"], [outer, inner, burner], { solid: [outer], knock: [inner] });
})();
alias("gas", "gas-flame", "natural-gas");
{
  const box = P.rect(3.5, 3, 17, 18.5, 2.5);
  const dial = P.rect(7, 6.5, 10, 4.5, 1);
  const fl = flame(0.4, 0, 4.5);
  mk("gas-meter", ["gas meter", "meter", "gas reading", "燃气表", "煤气表", "气表"], [box, dial, fl], { solid: [box], knock: [dial, fl] });
}
badge(pipe, G.flame, { name: "gas-pipe", tags: ["gas pipe", "gas line", "gas piping", "燃气管道", "煤气管", "天然气管"] });
badge(valve, G.flame, { name: "gas-valve", tags: ["gas valve", "gas shutoff", "gas tap", "燃气阀门", "煤气阀", "燃气总阀"] });
{
  const pipeL = P.rect(2.5, 15, 19, 5, 1);
  const crack = P.poly([[11, 15], [12, 13.75], [13, 15]]);
  const fumes = [P.d("M9 11.5c-1-1.25 1-2.25 0-3.5s1-2.25 0-3.5"), P.d("M12.5 11.5c-1-1.25 1-2.25 0-3.5s1-2.25 0-3.5-1-2 0-2.5"), P.d("M16 11.5c-1-1.25 1-2.25 0-3.5s1-2.25 0-3.5")];
  mk("gas-leak", ["gas leak", "leaking gas", "gas escape", "燃气泄漏", "煤气泄漏", "漏气"], [pipeL, crack, ...fumes], { solid: [pipeL], knock: [crack] });
}
{
  const body = P.rect(6, 7, 12, 14.5, 4);
  const shoulder = P.line(9, 7, 15, 7);
  const valveT = [P.rect(10, 3, 4, 3, 0.75), P.line(14, 4.5, 17, 4.5)];
  const band = P.line(6.5, 14, 17.5, 14);
  mk("gas-cylinder", ["gas cylinder", "gas tank", "lpg", "燃气瓶", "煤气罐", "液化气罐"], [body, shoulder, ...valveT, band], { solid: [body, valveT[0]], knock: [band] });
}
{
  const unit = P.rect(4, 2.5, 16, 15, 2.5);
  const window1 = P.rect(8.5, 9, 7, 5, 1);
  const fl = P.d("M12 9.75c1 1 1.5 1.75 1.5 2.5a1.5 1.5 0 0 1-3 0c0-.75.5-1.5 1.5-2.5Z");
  const pipes = [P.line(8, 17.5, 8, 21.5), P.line(12, 17.5, 12, 21.5), P.line(16, 17.5, 16, 21.5)];
  const panel = P.line(8, 6, 16, 6);
  mk("boiler-gas", ["gas boiler", "boiler", "combi boiler", "燃气锅炉", "壁挂炉", "燃气壁挂炉"], [unit, window1, fl, ...pipes, panel], { solid: [unit], knock: [window1, panel] });
}
{
  const tank = P.rect(6, 2.5, 12, 16, 3.5);
  const fl = flame(0.45, 0, 5.5);
  const gauge1 = P.circle(12, 7, 1.5);
  const legs = [P.line(8, 18.5, 8, 21.5), P.line(16, 18.5, 16, 21.5)];
  mk("water-heater-gas", ["gas water heater", "water heater", "boiler tank", "燃气热水器", "热水器", "燃气热水炉"], [tank, fl, gauge1, ...legs], { solid: [tank], knock: [fl, gauge1] });
}
{
  const fl = flame(0.7, -4.5, -1.5);
  const bars = [P.line(15, 21, 15, 16), P.line(18.5, 21, 18.5, 12), P.line(21.5, 21, 21.5, 14)];
  mk("gas-usage", ["gas usage", "gas consumption", "gas stats", "用气量", "燃气用量", "耗气量"], [fl, ...bars], { solid: [fl] });
}
badge(gas, "alert", { name: "gas-warning", tags: ["gas warning", "gas alarm", "gas alert", "燃气报警", "燃气警告", "煤气报警"] });
slash(gas, { name: "gas-off", tags: ["gas off", "gas shut off", "no gas", "燃气关闭", "关燃气", "停气"] });

// =====================================================================
// §39 Energy Management
// =====================================================================
{
  const h = house();
  const b = bolt(0.48, 0, 3.75);
  mk("energy-home", ["home energy", "house power", "energy", "家庭能源", "家用能源", "住宅能耗"], [h, b], { solid: [h], knock: [b] });
}
{
  const g = gauge(12, 12.5, 8.5, 50);
  const base = P.line(3.5, 12.5, 20.5, 12.5);
  const b = P.d("M13 15 9.75 19.25h2.75l-.75 2.5L15 17.5h-2.75Z");
  mk("power-consumption", ["power consumption", "electricity use", "load", "耗电量", "用电量", "功耗"], [...g, base, b], {
    solid: [b],
    sec: (h) => h.areaD("M3.5 12.5a8.5 8.5 0 0 1 17 0Z"),
  });
}
badge(look("chart-line"), G.bolt, { name: "energy-chart", tags: ["energy chart", "power graph", "energy report", "能耗图表", "用电曲线", "能源报表"] });
{
  const ring = P.circle(12, 12, 9);
  const lf = leaf(0.55, 0, 0);
  const vein = T("M5 19 14 10", { s: 0.55, at: [12, 12] });
  mk("eco-mode", ["eco mode", "eco", "energy saving", "节能模式", "环保模式", "经济模式"], [ring, lf, vein], { solid: [lf], knock: [vein] });
}
{
  const lf = leaf(1, 0, 0);
  const b = bolt(0.42, 0.5, 0.5);
  mk("green-energy", ["green energy", "clean energy", "eco power", "绿色能源", "清洁能源", "绿电"], [lf, b], { solid: [lf], knock: [b] });
}
{
  const mast = P.d("M11 21.5 11.75 11h.5l.75 10.5Z");
  const hub = P.circle(12, 9, 1.5);
  const blades = [P.d("M12 7.5 11 2.5h2Z"), P.d("M13.3 9.75 18 12.5l-1 1.75Z"), P.d("M10.7 9.75 6 12.5l1 1.75Z")];
  const ground = P.line(7, 21.5, 17, 21.5);
  mk("renewable-energy", ["renewable energy", "wind turbine", "wind power", "可再生能源", "风力发电", "风电"], [mast, hub, ...blades, ground], { solid: [mast, hub, ...blades] });
}
const SOLAR = [[5, 3], [19, 3], [21.5, 14], [2.5, 14]];
{
  const panel = rp(SOLAR, 0.75);
  const grid = [P.line(3.75, 8.5, 20.25, 8.5), P.line(9.67, 3.5, 8.83, 13.5), P.line(14.33, 3.5, 15.17, 13.5)];
  const stand = [P.line(12, 14, 12, 19), P.line(8, 21, 16, 21), P.line(12, 19, 12, 21)];
  mk("solar-panel", ["solar panel", "photovoltaic", "pv panel", "太阳能板", "光伏板", "太阳能电池板"], [panel, ...grid, ...stand], { solid: [panel], knock: grid });
}
{
  const roof = P.poly([[2.5, 12], [12, 3.5], [21.5, 12]]);
  const walls = P.poly([[5, 10], [5, 21], [19, 21], [19, 10]]);
  const panel = rp([[12, 6.5], [17, 11], [14, 13.5], [9, 9]], 0.5);
  const door = P.rect(8, 15.5, 3.5, 5.5, 0.75);
  mk("solar-roof", ["solar roof", "rooftop solar", "solar house", "太阳能屋顶", "屋顶光伏", "光伏屋顶"], [roof, walls, panel, door], { solid: [panel] });
}
const battery = (cx, cy, w, h) => [P.rect(cx - w / 2, cy - h / 2, w, h, 1.5), P.line(cx - w / 4, cy - h / 2 - 1.5, cx + w / 4, cy - h / 2 - 1.5)];
{
  const [cell, tip] = battery(9, 13.5, 9, 15);
  const level = P.rect(7, 13.5, 4, 5, 0.5);
  mk("solar-battery", ["solar battery", "solar storage", "pv battery", "太阳能电池", "光伏储能", "太阳能蓄电池"], [cell, tip, level, ...G.sun.map((p) => p)], {
    solid: [level],
    sec: (h) => h.area(cell),
  });
}
{
  const h0 = house();
  const [cell, tip] = battery(12, 15.75, 6, 7.5);
  const level = P.line(12, 17.5, 12, 15.5);
  mk("home-battery", ["home battery", "powerwall", "home storage", "家用电池", "家庭储能", "户用储能"], [h0, cell, tip, level], {
    fill: (h) => h.union(h.sub(h.area(h0), h.band(cell, 1.5), h.band(tip, 1.5)), bands(h, [h0]), h.band(level, 2.5)),
    sec: (h) => h.area(h0),
  });
}
{
  const cells = [P.rect(3, 4, 7.5, 16.5, 1.5), P.rect(13.5, 4, 7.5, 16.5, 1.5)];
  const bars = [P.line(5, 9, 8.5, 9), P.line(5, 12.5, 8.5, 12.5), P.line(5, 16, 8.5, 16), P.line(15.5, 12.5, 19, 12.5), P.line(15.5, 16, 19, 16)];
  mk("battery-storage", ["battery storage", "energy storage", "battery bank", "储能电池", "电池储能", "储能柜"], [...cells, ...bars], { solid: cells, knock: bars });
}
{
  const post = P.rect(4, 3, 10, 18.5, 2);
  const screen = P.rect(6.5, 6, 5, 4, 0.75);
  const b = P.d("M9.75 12.5 8 15.5h2l-.5 2 2-3h-2Z");
  const cable = P.d("M14 9h3a2 2 0 0 1 2 2v8.5");
  const plug = P.rect(17.5, 18, 3, 3.5, 0.75);
  mk("charging-station-home", ["home charger", "ev charger", "wallbox", "家用充电桩", "充电桩", "电动车充电"], [post, screen, b, cable, plug], { solid: [post, plug], knock: [screen, b] });
}
{
  const box = P.rect(3.5, 3, 17, 18.5, 2.5);
  const dial = P.rect(7, 6.5, 10, 4.5, 1);
  const b = P.d("M12.75 13 10 17h2.5l-.75 3 2.75-4h-2.5Z");
  mk("electric-meter", ["electric meter", "electricity meter", "power meter", "电表", "电能表", "智能电表"], [box, dial, b], { solid: [box], knock: [dial, b] });
}
{
  const axis = P.poly([[3, 3], [3, 21], [21, 21]]);
  const curve = P.d("M5 18c3 0 4-3 6-8s3-6 4-6 2 6 6 9");
  const peak = P.dot(14.75, 4.25, 1);
  mk("peak-usage", ["peak usage", "peak load", "peak hours", "用电高峰", "峰值用电", "高峰时段"], [axis, curve, peak], { solid: [peak] });
}
{
  const axis = P.poly([[3, 3], [3, 21], [21, 21]]);
  const curve = P.d("M5 12c3 0 4 5 7 5s4-3 9-3");
  const moon = P.d("M18.5 9.25a3 3 0 1 1-2.75-5 2.25 2.25 0 0 0 2.75 5Z");
  mk("off-peak", ["off peak", "valley hours", "night tariff", "低谷用电", "谷时", "夜间电价"], [axis, curve, moon], { solid: [moon] });
}
{
  const foot = ell(11.5, 15.5, 4.25, 6, -12);
  const TOES = [[7.25, 7.5], [10.25, 5.25], [13.75, 4.75], [17, 6], [18.75, 9]];
  const toes = TOES.map(([x, y]) => P.circle(x, y, 0.6));
  mk("carbon-footprint", ["carbon footprint", "co2 footprint", "emissions", "碳足迹", "碳排放", "排放足迹"], [foot, ...toes], {
    fill: (h) => h.union(h.area(foot), h.band(foot, 2.5), ...TOES.map(([x, y]) => h.disc(x, y, 1.6))),
    sec: (h) => h.area(foot),
  });
}
{
  const cloud = P.d("M7 15a4.5 4.5 0 0 1-.5-9 5.5 5.5 0 0 1 10.5-.5A4.75 4.75 0 0 1 17 15Z");
  const arrow = [P.line(12, 9, 12, 21.5), P.poly([[9, 18.5], [12, 21.5], [15, 18.5]])];
  mk("low-carbon", ["low carbon", "reduce emissions", "carbon reduction", "低碳", "减碳", "减排"], [cloud, ...arrow], { solid: [cloud], sep: [arrow[0]] });
}
{
  const arcs = [P.d("M4 13.5A8.5 8.5 0 0 1 18.5 6"), P.d("M20 10.5A8.5 8.5 0 0 1 5.5 18")];
  const heads = [P.poly([[18.75, 2.75], [18.75, 6.25], [15.25, 6.25]]), P.poly([[5.25, 21.25], [5.25, 17.75], [8.75, 17.75]])];
  const lf = leaf(0.42, 0, 0);
  mk("sustainability", ["sustainability", "sustainable", "eco cycle", "可持续", "可持续发展", "循环环保"], [...arcs, ...heads, lf], { solid: [lf] });
}

// =====================================================================
// §40 Home States
// =====================================================================
const home = look("home");
badge(home, "share", { name: "away", tags: ["away", "away mode", "leave home", "离家", "离家模式", "外出"] });
alias("sleep", "sleep-mode");
alias("alarm", "wake-mode");
alias("sunrise", "morning-mode");
{
  const trunk = P.d("M9 21.5c0-5 .5-9 2.5-12.5");
  const fronds = [P.d("M11.5 9C9.5 6.5 6 6 3 7.5"), P.d("M11.5 9c2-2.5 5.5-3 8.5-1.5"), P.d("M11.5 9C10 5.5 11.5 3 14 2.5"), P.d("M11.5 9c-3 0-5 2-5.5 4.5")];
  const sun = P.circle(19, 15, 2.5);
  const ground = P.line(4, 21.5, 20, 21.5);
  mk("vacation-mode", ["vacation mode", "holiday", "travel", "度假模式", "假期模式", "出游"], [trunk, ...fronds, sun, ground], { solid: [sun] });
}
const occupied = (() => {
  const h0 = house();
  const hd = P.circle(12, 12, 2);
  const body = P.d("M8 21v-1.5a4 4 0 0 1 8 0V21");
  return mk("occupied", ["occupied", "someone home", "presence", "有人", "在家", "有人在家"], [h0, hd, body], {
    fill: (h) => h.union(h.sub(h.area(h0), h.disc(12, 12, 2.75), h.band(body, 1.5)), bands(h, [h0])),
    sec: (h) => h.area(h0),
  });
})();
badge(occupied, "star", { name: "guest-mode", tags: ["guest mode", "visitor", "guests", "访客模式", "客人模式", "来客"] });
badge(home, G.laptop, { name: "work-from-home", tags: ["work from home", "wfh", "home office", "居家办公", "在家工作", "远程办公"] });
alias("movie", "movie-mode");
{
  const plate = P.circle(12, 12, 6);
  const inner = P.circle(12, 12, 3);
  const fork = [P.line(3, 3, 3, 21), P.d("M1.75 3v4a1.25 1.25 0 0 0 2.5 0V3")];
  const knife = P.d("M21 21V3c-1.5 1.5-2 4-2 7h2");
  mk("dinner-mode", ["dinner mode", "dining", "mealtime", "用餐模式", "晚餐模式", "就餐"], [plate, inner, fork[0], knife], {
    sec: (h) => h.disc(12, 12, 6),
  });
}
alias("book", "reading-mode");
{
  const cone = P.poly([[3, 21], [7.5, 9], [15, 16.5]], true);
  const confetti = [P.line(11, 7, 12.5, 4), P.line(15, 10, 18.5, 8.5), P.circle(18, 4, 1), P.circle(20.5, 12.5, 1), P.line(15.5, 3, 15.5, 5)];
  mk("party-mode", ["party mode", "celebration", "party", "聚会模式", "派对模式", "庆祝"], [cone, ...confetti], { solid: [cone] });
}
alias("clean", "cleaning-mode");
{
  const seat = P.rect(5, 13, 14, 4.5, 1.5);
  const back = P.d("M6 13V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4");
  const arms = [P.rect(2.5, 11, 3, 7, 1.5), P.rect(18.5, 11, 3, 7, 1.5)];
  const legs = [P.line(5, 18, 5, 20.5), P.line(19, 18, 19, 20.5)];
  mk("comfort-mode", ["comfort mode", "relax", "cozy", "舒适模式", "放松模式", "惬意"], [seat, back, ...arms, ...legs], {
    solid: [seat, ...arms],
    sec: (h) => h.union(h.area(seat), h.areaD("M6 13V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4Z")),
  });
}
badge(home, "shield", { name: "security-mode", tags: ["security mode", "armed", "home secure", "安防模式", "布防", "安全模式"] });
{
  const dome = P.d("M6 16v-4a6 6 0 0 1 12 0v4Z");
  const base = P.rect(4, 16, 16, 4, 1);
  const rays = [P.line(12, 2, 12, 3.5), P.line(4, 5, 5, 6), P.line(20, 5, 19, 6), P.line(1.75, 11.5, 3, 11.5), P.line(21, 11.5, 22.25, 11.5)];
  const glare = P.d("M9.5 13a2.5 2.5 0 0 1 2.5-2.5");
  mk("emergency-mode", ["emergency mode", "siren", "alarm", "紧急模式", "警报", "应急模式"], [dome, base, ...rays, glare], { solid: [dome, base], knock: [glare] });
}
alias("volume-off", "quiet-mode");
{
  const disc = P.circle(12, 12, 9);
  const bar = P.line(7.5, 12, 16.5, 12);
  mk("do-not-disturb", ["do not disturb", "dnd", "silence", "勿扰", "免打扰", "请勿打扰"], [disc, bar], { solid: [disc], knock: [bar], kw: 2.5 });
}
const allOn = (() => {
  const arc = P.d("M7 6.5a8 8 0 1 0 10 0");
  const stem = P.line(12, 2.5, 12, 11);
  return mk("all-on", ["all on", "power on", "turn on all", "全开", "全部开启", "一键全开"], [arc, stem], {
    sec: (h) => h.disc(12, 13, 8),
  });
})();
slash(allOn, { name: "all-off", tags: ["all off", "power off", "turn off all", "全关", "全部关闭", "一键全关"] });
badge(home, "dot", { name: "home-active", tags: ["home active", "active", "running", "家居活跃", "运行中", "在线"] });
badge(home, G.moon, { name: "home-idle", tags: ["home idle", "idle", "standby", "家居空闲", "待机", "闲置"] });
slash(occupied, { name: "unoccupied", tags: ["unoccupied", "nobody home", "vacant", "无人", "空置", "无人在家"] });

module.exports = { defs, aliases };
