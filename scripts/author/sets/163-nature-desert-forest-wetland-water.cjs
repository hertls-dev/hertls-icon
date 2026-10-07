// Nature, Animals & Environment — sections 05-08: desert & drylands, forest & woodland,
// grassland & wetland, rivers & lakes (docs/library-nature-environment-icon.md).
// Shared parts: ground line (y20.5), wave stroke, pine (triangle) and broadleaf (round) trees.
// Synonyms and look-alikes are aliases, never redrawn copies.
const kit = require("../home-kit.cjs")({ category: "nature", lookBelow: 163 });
const { P, rpolyD, mk, alias, bands, tfAll, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const lineDef = (name, zh, extraTags, prims, sec, w = 2.5) => mk(name, tags(name, zh, ...extraTags), prims, { fill: (h) => bands(h, prims, w), sec });
const solidDef = (name, zh, extraTags, shape, knock = [], extra = []) =>
  mk(name, tags(name, zh, ...extraTags), [shape, ...knock, ...extra], {
    fill: (h) => h.union(h.sub(h.union(h.area(shape), h.band(shape, 2.5)), knock.length ? bands(h, knock, 1.5) : null), extra.length ? bands(h, extra, 2.5) : null),
    sec: (h) => h.area(shape),
  });
const wave = (y, x0 = 2, x1 = 22, step = 5) => {
  let d = `M${x0} ${y}`;
  for (let x = x0; x < x1 - 0.01; x += step) d += `q${step / 4}-${step / 4} ${step / 2} 0t${step / 2} 0`;
  return P.d(d);
};
const GROUND = P.line(2, 20.5, 22, 20.5);
/** Broadleaf tree: round crown + trunk; returns [crownCircle, trunk]. */
const roundTree = (x, top, r, base = 20.5) => [P.circle(x, top + r, r), P.line(x, top + 2 * r, x, base)];
/** Pine: rounded triangle + trunk. */
const pine = (x, top, w, hgt, base = 20.5) => [rp([[x, top], [x + w / 2, top + hgt], [x - w / 2, top + hgt]], 0.75), P.line(x, top + hgt, x, base)];
/** Fill/duotone for tree groups: solid crowns + trunk bands. */
const treesDef = (name, zh, extraTags, crowns, lines) =>
  mk(name, tags(name, zh, ...extraTags), [...crowns, ...lines], {
    fill: (h) => h.union(crowns.map((c) => h.union(h.area(c), h.band(c, 2.5))), bands(h, lines, 2.5)),
    sec: (h) => h.union(crowns.map((c) => h.area(c))),
  });

// ======================================================================
// 05. Desert & drylands
// ======================================================================
const CACTUS = P.d("M10 21.5V5a2 2 0 0 1 4 0v16.5M10 13H7.5A1.5 1.5 0 0 1 6 11.5V8.5a1.5 1.5 0 0 1 3 0V10h1M14 11h1v-2a1.5 1.5 0 0 1 3 0v3.5a1.5 1.5 0 0 1-1.5 1.5H14");
lineDef("cactus", "仙人掌", ["saguaro", "desert plant", "仙人球"], [CACTUS, P.line(7, 21.5, 17, 21.5)], (h) => h.rrect(10, 3, 4, 18.5, 2));
{
  const dunes = [P.d("M2 20.5c3-4 6-5.5 9-5.5s5 2 6.5 3.5"), P.d("M10 20.5c3-3 6-4 8.5-4s2.5 1 3.5 2")];
  const sun = P.circle(17, 7, 3);
  const small = tfAll([CACTUS], { s: 0.4, at: [12, 21.5], dx: -6.5, dy: -3 });
  mk("desert", tags("desert", "沙漠", "dunes", "arid land", "荒漠"), [...dunes, sun, ...small, GROUND], {
    fill: (h) => h.union(bands(h, [...dunes, ...small, GROUND], 2.5), h.disc(17, 7, 4.25)),
    sec: (h) => h.areaD("M2 20.5c3-4 6-5.5 9-5.5s5 2 6.5 3.5V20.5Z"),
  });
}
{
  const rocks = [rp([[3, 20.5], [4.5, 16.5], [8, 15.5], [9.5, 20.5]], 1), rp([[14, 20.5], [15, 18], [17.5, 17.5], [18.5, 20.5]], 0.75)];
  const pebbles = [P.dot(11.5, 18.5, 0.5), P.dot(20.5, 18.5, 0.5), P.dot(12.5, 15, 0.4)];
  const sky = P.line(4, 9, 20, 9);
  mk("gobi", tags("gobi", "戈壁", "gravel desert", "stony desert", "砾漠"), [...rocks, ...pebbles, GROUND, sky], {
    fill: (h) => h.union(rocks.map((r) => h.union(h.area(r), h.band(r, 2.5))), pebbles.map((d) => h.disc(d.x, d.y, 1.1)), bands(h, [GROUND, sky], 2.5)),
    sec: (h) => h.union(rocks.map((r) => h.area(r))),
  });
}
{
  const layers = [P.line(3.5, 15, 9.5, 15), P.line(14, 17.5, 20.5, 17.5)];
  solidDef("badlands", "荒地", ["eroded land", "barren hills", "劣地"], P.d("M2 20.5V12l2.5-1.5V8h3l1 2.5 2 .5 1 3.5 2-1.5 1 3h3l1.5-2.5 2 2v4.5Z"), layers);
}
{
  const banks = [P.d("M3 3.5c3 3 3 6 1.5 9s-1 5.5 1.5 8"), P.d("M13 3.5c3 3 3 6 1.5 9s-1 5.5 1.5 8")];
  const cracks = [P.d("M7 7l2 1.5 1.5-1"), P.d("M6.5 12.5l2.5 1 2-1.5"), P.d("M7.5 17.5l2 .5 2-1")];
  lineDef("dry-riverbed", "干涸河床", ["dry river", "wadi", "arroyo", "干河"], [...banks, ...cracks], (h) => h.areaD("M3 3.5c3 3 3 6 1.5 9s-1 5.5 1.5 8h10c-2.5-2.5-3-5-1.5-8s1.5-6-1.5-9Z"));
}
solidDef("weathered-rock", "风化岩", ["hoodoo", "rock pillar", "风蚀岩"], P.d("M8 20.5c1-3 1-5 0-7s-1.5-4 0-5.5 2-3 1.5-4.5h5c-.5 1.5 0 3 1.5 4.5s1 3.5 0 5.5-1 4 0 7Z"), [P.line(9.5, 9, 14.5, 9), P.line(9, 14.5, 15, 14.5)], [P.line(3, 20.5, 21, 20.5)]);
{
  const winds = [P.d("M2 7h11a2.5 2.5 0 1 0-2.5-2.5"), P.d("M2 12h16a2.5 2.5 0 1 1-2.5 2.5"), P.d("M4 17h9")];
  const grains = [P.dot(18, 7.5, 0.5), P.dot(20.5, 10, 0.5), P.dot(16, 18.5, 0.5), P.dot(19.5, 19.5, 0.5), P.dot(7, 20.5, 0.5)];
  lineDef("sandstorm", "沙尘", ["dust storm", "sand storm", "沙暴"], [...winds, ...grains], (h) => h.rrect(2, 7, 16, 10, 0));
}
{
  const plain = rp([[6, 9], [18, 9], [22, 20.5], [2, 20.5]], 1);
  const cracks = [P.d("M9.5 9 8 14l-2 6.5"), P.d("M14.5 9 16 14l2 6.5"), P.line(5, 14, 19, 14)];
  const sun = P.circle(19, 4.5, 2);
  mk("salt-flat", tags("salt flat", "盐滩", "salt pan", "salt desert", "盐湖滩"), [plain, ...cracks, sun], {
    fill: (h) => h.union(h.sub(h.union(h.area(plain), h.band(plain, 2.5)), bands(h, cracks, 1.25)), h.disc(19, 4.5, 3.25)),
    sec: (h) => h.area(plain),
  });
}
{
  const bushes = [P.d("M3 20.5c0-3 1.5-4.5 3.5-4.5S10 17.5 10 20.5"), P.d("M13 20.5c0-2.5 1.5-4 3.5-4s3.5 1.5 3.5 4"), P.d("M8.5 15c0-2.5 1.5-4 3.5-4s3.5 1.5 3.5 4")];
  const twigs = [P.line(6.5, 16, 6.5, 13.5), P.line(12, 11, 12, 8.5)];
  lineDef("scrubland", "灌丛荒漠", ["shrubland", "brush", "灌丛"], [...bushes, ...twigs, GROUND], (h) => h.union(h.areaD("M3 20.5c0-3 1.5-4.5 3.5-4.5S10 17.5 10 20.5Z"), h.areaD("M13 20.5c0-2.5 1.5-4 3.5-4s3.5 1.5 3.5 4Z")));
}
{
  const body = P.d("M3.5 13.5c0-2.5 1-6 3.5-6s2.5 3 4 3 1.5-4.5 4-4.5 3 3.5 3 6.5");
  const belly = P.line(3.5, 13.5, 18, 13.5);
  const neck = P.d("M18 12.5c1-1.5 1.25-4.5 1.75-6s1.5-2 2.75-1.25");
  const legs = [P.line(5, 13.5, 5, 21), P.line(8, 13.5, 8, 21), P.line(14.5, 13.5, 14.5, 21), P.line(17.5, 13.5, 17.5, 21)];
  const area = "M3.5 13.5c0-2.5 1-6 3.5-6s2.5 3 4 3 1.5-4.5 4-4.5 3 3.5 3 6.5Z";
  mk("camel", tags("camel", "骆驼", "dromedary", "desert camel", "单峰驼"), [body, belly, neck, ...legs], {
    fill: (h) => h.union(h.union(h.areaD(area), h.band(body, 2.5)), bands(h, [belly, neck, ...legs], 2.5)),
    sec: (h) => h.areaD(area),
  });
}

// ======================================================================
// 06. Forest & woodland
// ======================================================================
alias("forest", "conifer-forest");
alias("trail", "forest-path");

{
  const [c1, t1] = roundTree(7.5, 4, 4.5);
  const [c2, t2] = roundTree(16.5, 7, 4);
  treesDef("deciduous-forest", "阔叶林", ["broadleaf forest", "deciduous trees", "落叶林"], [c1, c2], [t1, t2, GROUND]);
}
{
  const [c1, t1] = roundTree(12, 2.5, 5);
  const [p1, pt1] = pine(5, 8, 5, 8);
  const [p2, pt2] = pine(19, 8, 5, 8);
  const vine = P.d("M14.5 13c1 1.5 0 3 1 4.5");
  treesDef("rainforest", "热带雨林", ["jungle", "tropical forest", "丛林"], [c1, p1, p2], [t1, pt1, pt2, vine, GROUND]);
}
{
  const stalks = [P.line(6, 20.5, 6, 3), P.line(12, 20.5, 12, 5), P.line(18, 20.5, 18, 3.5)];
  const nodes = [P.line(4.75, 9, 7.25, 9), P.line(4.75, 15, 7.25, 15), P.line(10.75, 11, 13.25, 11), P.line(16.75, 9.5, 19.25, 9.5), P.line(16.75, 15.5, 19.25, 15.5)];
  const leaves = [P.d("M6 6c1.5-.5 2.5-1.5 3-3"), P.d("M12 8c-1.5-.5-2.5-1.5-3-3"), P.d("M18 6.5c1.5-.5 2.5-1.5 3-3")];
  lineDef("bamboo-forest", "竹林", ["bamboo grove", "bamboo stalks", "竹子林"], [...stalks, ...nodes, ...leaves, GROUND], (h) => h.union(h.rrect(5, 3, 2, 17.5, 0), h.rrect(11, 5, 2, 15.5, 0), h.rrect(17, 3.5, 2, 17, 0)));
}
{
  const [c1, t1] = roundTree(7, 6, 4);
  const [p1, pt1] = pine(17, 4, 6, 10);
  treesDef("woodland", "林地", ["woods", "open forest", "树林"], [c1, p1], [t1, pt1, GROUND]);
}
{
  const stump = P.d("M5 20.5V12h14v8.5");
  const top = P.d("M5 12c0-1.75 3-2.75 7-2.75s7 1 7 2.75-3 2.75-7 2.75S5 13.75 5 12Z");
  const ring = P.d("M9.5 12c0-.75 1.1-1.25 2.5-1.25s2.5.5 2.5 1.25-1.1 1.25-2.5 1.25S9.5 12.75 9.5 12Z");
  const roots = [P.line(5, 20.5, 2.5, 21.5), P.line(19, 20.5, 21.5, 21.5)];
  const sprout = P.d("M17 9.5c0-2 1-3.5 3-4");
  mk("tree-stump", tags("tree stump", "树桩", "stump", "cut tree", "砍伐后的树桩"), [stump, top, ring, ...roots, sprout], {
    fill: (h) => h.union(h.sub(h.union(h.areaD("M5 20.5V12h14v8.5Z"), h.band(stump, 2.5), h.area(top), h.band(top, 2.5)), h.band(ring, 1.25)), bands(h, [...roots, sprout], 2.5)),
    sec: (h) => h.area(top),
  });
}
{
  const leaves = [
    tfAll([P.d("M3 9c0-3 2-5 5.5-5 0 3.5-2 5-5.5 5Z"), P.line(3, 9, 6, 6)], { r: -20, at: [5.5, 6.5] }),
    tfAll([P.d("M11 15c0-3 2-5 5.5-5 0 3.5-2 5-5.5 5Z"), P.line(11, 15, 14, 12)], { r: 35, at: [13.5, 12.5] }),
    tfAll([P.d("M4 21c0-3 2-5 5.5-5 0 3.5-2 5-5.5 5Z"), P.line(4, 21, 7, 18)], { r: 10, at: [6.5, 18.5] }),
  ].flat();
  const motion = [P.line(16, 4, 20, 4), P.line(18, 7, 21, 7), P.line(16, 19, 21, 19)];
  lineDef("fallen-leaves", "落叶", ["falling leaves", "autumn leaves", "落下的叶子"], [...leaves, ...motion], (h) => h.disc(13.5, 12.5, 3));
}
{
  const log = P.d("M6 8.5h12a3.5 4.5 0 0 1 0 9H6");
  const end = P.d("M6 8.5c1.9 0 3.5 2 3.5 4.5s-1.6 4.5-3.5 4.5-3.5-2-3.5-4.5S4.1 8.5 6 8.5Z");
  const ring = P.d("M6 11c.8 0 1.5.9 1.5 2s-.7 2-1.5 2-1.5-.9-1.5-2 .7-2 1.5-2Z");
  const bark = [P.line(12, 10.5, 15, 10.5), P.line(13, 15.5, 16.5, 15.5)];
  mk("wood-log", tags("wood log", "原木", "log", "timber log", "木头"), [log, end, ring, ...bark], {
    fill: (h) => h.sub(h.union(h.areaD("M6 8.5h12a3.5 4.5 0 0 1 0 9H6Z"), h.band(log, 2.5), h.area(end), h.band(end, 2.5)), h.band(ring, 1.25), bands(h, bark, 1.25), h.band(end, 1)),
    sec: (h) => h.area(end),
  });
}
{
  const crowns = [P.circle(6, 7.5, 4), P.circle(12, 6, 4.5), P.circle(18, 7.5, 4)];
  const trunks = [P.line(6, 11.5, 6, 20.5), P.line(12, 10.5, 12, 20.5), P.line(18, 11.5, 18, 20.5)];
  mk("canopy", tags("canopy", "林冠", "forest canopy", "tree tops", "树冠层"), [...crowns, ...trunks, GROUND], {
    fill: (h) => h.union(h.union(crowns.map((c) => h.disc(c.cx, c.cy, c.r + 1.25))), bands(h, [...trunks, GROUND], 2.5)),
    sec: (h) => h.union(crowns.map((c) => h.disc(c.cx, c.cy, c.r))),
  });
}
{
  const [c1, t1] = roundTree(12, 2.5, 5, 20.5);
  const ferns = [P.d("M3 20.5c0-3 1-5 3-6.5"), P.d("M6 20.5c0-2.5-1-4.5-3-6"), P.d("M18 20.5c0-3 1-5 3-6.5"), P.d("M21 20.5c0-2.5-1-4.5-3-6")];
  treesDef("undergrowth", "林下植被", ["underbrush", "forest floor plants", "下层植被"], [c1], [t1, ...ferns, GROUND]);
}

// ======================================================================
// 07. Grassland & wetland
// ======================================================================
/** Grass tuft at x; `s` scales the height. */
const TUFT = (x, s = 1) => [P.d(`M${x} 20.5c0-${3 * s}-1-${5 * s}-2.5-${6.5 * s}`), P.d(`M${x} 20.5V${20.5 - 7 * s}`), P.d(`M${x} 20.5c0-${3 * s} 1-${5 * s} 2.5-${6.5 * s}`)];
{
  const tufts = [...TUFT(5), ...TUFT(12, 1.2), ...TUFT(19)];
  lineDef("grassland", "草原", ["prairie", "steppe", "grass plain", "大草原"], [...tufts, GROUND], (h) => h.rrect(2, 14, 20, 6.5, 0));
}
{
  const top = P.d("M3 8c2.5-1.5 6-2.25 9-2.25s6.5.75 9 2.25");
  const trunk = [P.d("M12 20.5V13"), P.d("M12 13 8 8"), P.d("M12 13l4.5-5"), P.d("M12 13V8")];
  const grass = [P.d("M3 20.5v-2.5"), P.d("M5 20.5v-3.5"), P.d("M18 20.5v-3"), P.d("M20 20.5v-2")];
  mk("savanna", tags("savanna", "稀树草原", "acacia", "african plains", "热带草原"), [top, ...trunk, ...grass, GROUND], {
    fill: (h) => h.union(h.band(top, 3), bands(h, [...trunk, ...grass, GROUND], 2.5)),
    sec: (h) => h.areaD("M3 8c2.5-1.5 6-2.25 9-2.25s6.5.75 9 2.25Z"),
  });
}
{
  const ground = P.d("M2 16c3-.75 6 .75 10 0s7 .75 10 0");
  const snow = [P.line(5, 19.5, 9, 19.5), P.line(14, 20.5, 19, 20.5)];
  const shrubs = [P.d("M6 16v-3"), P.d("M4.5 14.5 6 13l1.5 1.5"), P.d("M17 16v-2.5")];
  const mountains = P.d("M4 10l4-5 3 3.5 2.5-2.5 5.5 4");
  lineDef("tundra", "苔原", ["arctic plain", "permafrost plain", "冻原"], [ground, ...snow, ...shrubs, mountains], (h) => h.areaD("M4 10l4-5 3 3.5 2.5-2.5 5.5 4Z"));
}
const REED = (x, top) => [P.line(x, 20.5, x, top + 3), P.rect(x - 1, top, 2, 3.5, 1)];
{
  const reeds = [...REED(6, 6), ...REED(10, 4), ...REED(14, 7)];
  const water = [wave(17), wave(21, 2, 22)];
  mk("wetland", tags("wetland", "湿地", "marshland", "wet meadow", "沼泽地"), [...reeds, ...water], {
    fill: (h) => h.union(bands(h, reeds.filter((p) => p.t !== "rect"), 2.5), reeds.filter((p) => p.t === "rect").map((r) => h.rrect(r.x - 1.25, r.y - 1.25, r.w + 2.5, r.h + 2.5, 2.25)), bands(h, water, 2.5)),
    sec: (h) => h.rrect(2, 17, 20, 4, 0),
  });
}
{
  const tree = P.d("M11 18V9l-3-3M11 11.5l3-3.5 2 .5M11 9V5");
  const water = [wave(18), P.d("M5 21.5q1.25-1.25 2.5 0t2.5 0 2.5 0 2.5 0 2.5 0")];
  const bubbles = [P.circle(17.5, 14.5, 1), P.circle(20, 12, 0.75)];
  lineDef("swamp", "沼泽", ["marsh", "bog", "bayou", "泥沼"], [tree, ...water, ...bubbles], (h) => h.rrect(2, 18, 20, 3.5, 0));
}
{
  const surface = P.d("M2 10c3-1 5 1 8 0s5-1 8 0 3 .5 4 0");
  const layers = [P.d("M2 14.5c4 1 7-1 11 0s6 .5 9 0"), P.d("M2 19c4-1 7 1 11 0s6-.5 9 0")];
  const moss = [P.d("M5 10V7"), P.d("M3.75 8.25 5 7l1.25 1.25"), P.d("M14 10V6.5"), P.d("M12.75 7.75 14 6.5l1.25 1.25")];
  lineDef("peatland", "泥炭地", ["peat bog", "moor", "泥炭沼泽"], [surface, ...layers, ...moss], (h) => h.areaD("M2 10c3-1 5 1 8 0s5-1 8 0 3 .5 4 0v9c-3 .5-6 1-9 0s-7-1-11 0Z"));
}
{
  const cattails = [...REED(7, 4), ...REED(12, 2.5), ...REED(17, 5)];
  const leaves = [P.d("M7 20.5c-2-3-2.5-6-1.5-9"), P.d("M17 20.5c2-3 2.5-6 1.5-9")];
  mk("reeds", tags("reeds", "芦苇", "cattails", "bulrush", "香蒲"), [...cattails, ...leaves, GROUND], {
    fill: (h) => h.union(bands(h, [...cattails.filter((p) => p.t !== "rect"), ...leaves, GROUND], 2.5), cattails.filter((p) => p.t === "rect").map((r) => h.rrect(r.x - 1.25, r.y - 1.25, r.w + 2.5, r.h + 2.5, 2.25))),
    sec: (h) => h.union(cattails.filter((p) => p.t === "rect").map((r) => h.rrect(r.x, r.y, r.w, r.h, r.r))),
  });
}
{
  const crown = P.d("M5 10a4 4 0 0 1 3-6.5 5 5 0 0 1 8 0A4 4 0 0 1 19 10Z");
  const trunk = P.line(12, 10, 12, 14);
  const roots = [P.d("M12 14c-3 0-5 2-6 6.5"), P.d("M12 14c0 2-.5 4 0 6.5"), P.d("M12 14c3 0 5 2 6 6.5")];
  const water = wave(17.5, 3, 21, 4.5);
  mk("mangrove", tags("mangrove", "红树林", "mangrove tree", "coastal swamp forest", "红树"), [crown, trunk, ...roots, water], {
    fill: (h) => h.union(h.union(h.area(crown), h.band(crown, 2.5)), bands(h, [trunk, ...roots, water], 2.5)),
    sec: (h) => h.area(crown),
  });
}

// ======================================================================
// 08. Rivers & lakes
// ======================================================================
{
  const banks = [P.d("M5 2.5c2 3 2 5 0 8s-2 6 1 11"), P.d("M12 2.5c2 3 2 5 0 8s-2 6 1 11")];
  const stones = [P.circle(17, 6, 1.75), P.circle(18.5, 12, 1.5), P.circle(16.5, 18, 2)];
  lineDef("creek", "小溪", ["brook", "stream", "rivulet", "溪流"], [...banks, ...stones], (h) => h.areaD("M5 2.5c2 3 2 5 0 8s-2 6 1 11h7c-3-5-3-8-1-11s2-5 0-8Z"));
}
{
  const pond = P.d("M2.5 15c0-2.75 4.25-4.5 9.5-4.5s9.5 1.75 9.5 4.5-4.25 4.5-9.5 4.5-9.5-1.75-9.5-4.5Z");
  const ripple = P.d("M9 15q1.5-1 3 0t3 0");
  const cattails = [...REED(5, 3.5), ...REED(8, 5.5)];
  mk("pond", tags("pond", "池塘", "small lake", "lily pond", "水塘"), [pond, ripple, ...cattails], {
    fill: (h) => h.union(h.sub(h.union(h.area(pond), h.band(pond, 2.5)), h.band(ripple, 1.25)), bands(h, cattails.filter((p) => p.t !== "rect"), 2.25), cattails.filter((p) => p.t === "rect").map((r) => h.rrect(r.x - 1.25, r.y - 1.25, r.w + 2.5, r.h + 2.5, 2.25))),
    sec: (h) => h.area(pond),
  });
}
{
  const cliff = P.d("M2 4.5h8.5v16");
  const falls = [P.d("M10.5 4.5c3 0 4.5 1.5 4.5 4.5v8"), P.d("M10.5 8c2 0 2.5 1.5 2.5 3.5v5.5")];
  const pool = [P.d("M11 20.5q1.5-1.25 3 0t3 0 3 0"), P.d("M17 16.5q1-1 2 0t2 0")];
  lineDef("waterfall", "瀑布", ["cascade", "falls", "飞瀑"], [cliff, ...falls, ...pool], (h) => h.areaD("M2 4.5h8.5v16H2Z"));
}
{
  const ground = P.d("M2 18.5h7c0-1.5 1.25-2.5 3-2.5s3 1 3 2.5h7");
  const jet = [P.d("M12 15.5v-6"), P.d("M12 9.5c-1.5-2-3.5-2.5-5-1.5"), P.d("M12 9.5c1.5-2 3.5-2.5 5-1.5")];
  const drops = [P.dot(6, 11, 0.5), P.dot(18, 11, 0.5), P.dot(12, 5.5, 0.5)];
  lineDef("spring-water", "泉水", ["spring", "natural spring", "泉眼"], [ground, ...jet, ...drops, P.line(5, 21.5, 19, 21.5)], (h) => h.areaD("M9 18.5c0-1.5 1.25-2.5 3-2.5s3 1 3 2.5Z"));
}
{
  const pool = P.d("M2.5 16.5c0-2 4.25-3.5 9.5-3.5s9.5 1.5 9.5 3.5-4.25 3.5-9.5 3.5-9.5-1.5-9.5-3.5Z");
  const steam = [P.d("M8 10c-1-1.5 1-2.5 0-4.5"), P.d("M12 10c-1-1.5 1-2.5 0-4.5s1-2 0-3"), P.d("M16 10c-1-1.5 1-2.5 0-4.5")];
  solidDef("hot-spring", "温泉", ["onsen", "thermal spring", "温泉池"], pool, [], steam);
}
{
  const cone = P.d("M5 20.5c1.5-2.5 3-3.5 5-3.5h4c2 0 3.5 1 5 3.5");
  const jet = [P.line(11, 17, 11, 5.5), P.line(13, 17, 13, 5.5)];
  const spray = [P.dot(8, 4.5, 0.5), P.dot(16, 4.5, 0.5), P.dot(6.5, 9, 0.5), P.dot(17.5, 9, 0.5), P.dot(12, 2.5, 0.5), P.dot(9, 13, 0.5), P.dot(15, 13, 0.5)];
  mk("geyser", tags("geyser", "间歇泉", "steam vent", "eruption spring", "喷泉"), [cone, ...jet, ...spray, GROUND], {
    fill: (h) => h.union(h.union(h.areaD("M5 20.5c1.5-2.5 3-3.5 5-3.5h4c2 0 3.5 1 5 3.5Z"), h.band(cone, 2.5)), h.rrect(9.75, 5.5, 4.5, 11.5, 1.5), bands(h, [...spray, GROUND], 2.5)),
    sec: (h) => h.rrect(11, 5.5, 2, 11.5, 0),
  });
}
{
  const banks = [P.d("M2 3.5c2 0 4 1 5 3s3 5 6 7 6 3 9 3.5"), P.d("M2 9c2 0 3 .5 4 2s2 4 4 6 4 4 5 4.5")];
  const sea = [P.d("M17 21q1.25-1.25 2.5 0t2.5 0"), P.d("M18 10q1-1 2 0t2 0")];
  lineDef("estuary", "河口", ["river mouth", "firth", "入海口"], [...banks, ...sea], (h) => h.areaD("M2 3.5c2 0 4 1 5 3s3 5 6 7 6 3 9 3.5v4.5h-7c-1-.5-3-2.5-5-4.5s-3-4.5-4-6-2-2-4-2Z"));
}
{
  const bank = P.d("M2 12c3 0 4 1.5 6 4s4 4.5 6 4.5h8");
  const grass = [P.d("M3.5 12V9"), P.d("M5.5 12.5v-3.5"), P.d("M7.5 14v-2.5")];
  const river = [P.d("M13 11q1.25-1.25 2.5 0t2.5 0 2.5 0"), P.d("M15 15q1.25-1.25 2.5 0t2.5 0")];
  lineDef("riverbank", "河岸", ["bank", "shore", "河堤"], [bank, ...grass, ...river], (h) => h.areaD("M2 12c3 0 4 1.5 6 4s4 4.5 6 4.5H2Z"));
}
{
  const wall = P.d("M8 20.5 10.5 4h3l2.5 16.5");
  const water = [P.d("M2 8q1.25-1.25 2.5 0t2.5 0"), P.d("M2 12q1.25-1.25 2.5 0t2.5 0"), P.d("M2 16q1.25-1.25 2.5 0t2.5 0")];
  const outflow = [P.d("M16.5 16c2 0 3.5 1.5 3.5 4.5"), P.line(15.75, 12, 18.5, 12)];
  mk("dam", tags("dam", "水坝", "barrage", "hydro dam", "大坝"), [wall, ...water, ...outflow, GROUND], {
    fill: (h) => h.union(h.union(h.areaD("M8 20.5 10.5 4h3l2.5 16.5Z"), h.band(wall, 2.5)), bands(h, [...water, ...outflow, GROUND], 2.5)),
    sec: (h) => h.areaD("M8 20.5 10.5 4h3l2.5 16.5Z"),
  });
}
{
  const basin = P.d("M2 8h16v12.5H2");
  const wall = P.rect(18, 5, 4, 15.5, 1);
  const levels = [P.line(2, 11, 18, 11), wave(15, 3, 17, 4.5)];
  const marks = [P.line(13, 8, 15, 8)];
  mk("reservoir", tags("reservoir", "水库", "water storage", "lake reservoir", "蓄水池"), [basin, wall, ...levels, ...marks], {
    fill: (h) => h.union(h.band(basin, 2.5), h.rrect(16.75, 3.75, 6.5, 18, 2), h.sub(h.rrect(2, 11, 16, 9.5, 0), h.band(levels[1], 1.25)), bands(h, [levels[0], ...marks], 2.5)),
    sec: (h) => h.rrect(2, 11, 16, 9.5, 0),
  });
}
{
  const surface = P.line(2, 7, 22, 7);
  const grass = [P.d("M5 7V4.5"), P.d("M19 7V5")];
  const layers = [P.d("M2 12c4 1 8-1 12 0s6 .5 8 0"), P.d("M2 17c4-1 8 1 12 0s6-.5 8 0")];
  const drop = P.d("M12 11.25s-2.25 2.4-2.25 4a2.25 2.25 0 0 0 4.5 0c0-1.6-2.25-4-2.25-4Z");
  mk("groundwater", tags("groundwater", "地下水", "aquifer", "underground water", "含水层"), [surface, ...grass, ...layers, drop], {
    fill: (h) => h.union(bands(h, [surface, ...grass, ...layers], 2.5), h.union(h.area(drop), h.band(drop, 2.5))),
    sec: (h) => h.area(drop),
  });
}
{
  const cloud = P.d("M7 11.5a3 3 0 0 1-.5-6 4 4 0 0 1 7.75 1 2.5 2.5 0 0 1-.5 5Z");
  const rain = [P.line(8, 14, 7, 16.5), P.line(11.5, 14, 10.5, 16.5)];
  const sea = wave(20.5, 2, 22, 5);
  const evap = [P.d("M19.5 18V9.5a3 3 0 0 0-3-3H16"), P.poly([[17.5, 5], [16, 6.5], [17.5, 8]])];
  mk("water-cycle", tags("water cycle", "水循环", "hydrological cycle", "evaporation", "降水循环"), [cloud, ...rain, sea, ...evap], {
    fill: (h) => h.union(h.union(h.area(cloud), h.band(cloud, 2.5)), bands(h, [...rain, sea, ...evap], 2.5)),
    sec: (h) => h.area(cloud),
  });
}

module.exports = { defs, aliases };
