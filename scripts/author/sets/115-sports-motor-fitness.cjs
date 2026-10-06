// Set 115: Sports — Outdoor Adventure, Motorsport, Equestrian, Gymnastics, Weightlifting,
// Strength Training, Fitness, Yoga (sports-icon-library §48–§55).
// People are stick pictograms (round head r2 + 2px limbs) so the athlete icons read as one family.
// Synonyms and look-alikes are aliases, never redrawn copies.
const fs = require("node:fs");
const path = require("node:path");
const { P, h: H, rpolyD, clipPrims } = require("../lib.cjs");

const paper = H.paper;
const SPORTS = ["sports"];

// Existing icons by name, from the core file and the earlier (system) sets.
const lookup = new Map();
for (const file of ["../icons.cjs", ...fs.readdirSync(__dirname).filter((f) => /^\d+-/.test(f) && parseInt(f, 10) < 100).map((f) => `./${f}`)]) {
  const mod = require(path.resolve(__dirname, file));
  for (const def of Array.isArray(mod) ? mod : mod.defs) lookup.set(def.name, def);
}
const base = (name) => {
  const def = lookup.get(name);
  if (!def) throw new Error(`missing base ${name}`);
  return def;
};

const defs = [];
const add = (def) => {
  const { aliases: _aliases, ...rest } = def;
  const full = { ...rest, categories: SPORTS };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 2.75) => h.union(prims.map((p) => h.band(p, w)));
/** Closed primitive -> its area grown by half a stroke (fill silhouettes). */
const solid = (h, p, w = 2.5) => h.union(h.area(p), h.band(p, w));
const rpoly = (pts, r = 1) => P.d(rpolyD(pts, r));
/** Line-art fill: every primitive banded, closed ones filled, `knock` bands cut out. */
const lineFill = (stroke, closed = [], knock = [], kw = 1.75) => (h) =>
  h.sub(h.union(bands(h, stroke), closed.map((p) => solid(h, p))), knock.map((p) => h.band(p, kw)));

// ---------- transforms (for posed / tilted variants) ----------
function tfPrim(p, m) {
  const tp = (x, y) => {
    const q = m.transform(new paper.Point(x, y));
    return [q.x, q.y];
  };
  switch (p.t) {
    case "poly":
      return { ...p, pts: p.pts.map(([x, y]) => tp(x, y)) };
    case "circle": {
      const [cx, cy] = tp(p.cx, p.cy);
      return { ...p, cx, cy, r: p.r * m.scaling.x };
    }
    case "dot": {
      const [x, y] = tp(p.x, p.y);
      return { ...p, x, y };
    }
    case "d":
    case "rect": {
      const item = p.t === "d" ? paper.PathItem.create(p.d) : H.rrect(p.x, p.y, p.w, p.h, p.r);
      item.transform(m);
      const d = item.getPathData(null, 2);
      item.remove();
      return { t: "d", d };
    }
    default:
      throw new Error(p.t);
  }
}
const tfItem = (item, m) => {
  const c = item.clone();
  c.transform(m);
  return c;
};
const matrix = ({ rotate = 0, scale = 1, cx = 12, cy = 12, dx = 0, dy = 0 } = {}) => {
  const m = new paper.Matrix();
  m.translate(dx, dy);
  m.translate(cx, cy);
  m.rotate(rotate);
  m.scale(scale);
  m.translate(-cx, -cy);
  return m;
};
/** Arc path from angle a0 to a1 (degrees, clockwise on screen) around (cx, cy). */
const arcD = (cx, cy, r, a0, a1) => {
  const p = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const sweep = a1 > a0 ? 1 : 0;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${large} ${sweep} ${x1.toFixed(2)} ${y1.toFixed(2)}`;
};
/** Open arrowhead at the end of an arc (a1), pointing along the direction of travel. */
const arcHead = (cx, cy, r, a0, a1, s = 2.25) => {
  const rad = (a1 * Math.PI) / 180;
  const tip = [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  const dir = a1 > a0 ? 1 : -1;
  const t = [-Math.sin(rad) * dir, Math.cos(rad) * dir]; // tangent
  const n = [Math.cos(rad), Math.sin(rad)];
  return P.poly([
    [tip[0] - t[0] * s + n[0] * s, tip[1] - t[1] * s + n[1] * s],
    tip,
    [tip[0] - t[0] * s - n[0] * s, tip[1] - t[1] * s - n[1] * s],
  ]);
};

// ---------- stick-figure pictograms ----------
/**
 * A person: head circle (r2) + limb polylines. `props` are extra stroke prims (equipment),
 * `propSolid` their filled areas, `sec` the duotone surface (defaults to the head).
 */
function person({ name, tags, head, limbs, props = [], propSolid, propKnock = [], sec, r = 2 }) {
  const headP = P.circle(head[0], head[1], r);
  return add({
    name,
    tags,
    stroke: [headP, ...limbs, ...props],
    fill: (h) =>
      h.sub(
        h.union(h.disc(head[0], head[1], r + 0.9), bands(h, limbs, 3), props.length ? bands(h, props) : null, propSolid ? propSolid(h) : null),
        propKnock.map((p) => h.band(p, 1.5)),
      ),
    secondary: sec ?? ((h) => h.disc(head[0], head[1], r)),
  });
}
/** Small dumbbell (H shape) centred at (x, y), horizontal. */
const miniBell = (x, y, w = 4.5, hh = 3.5) => [P.line(x - w / 2, y, x + w / 2, y), P.line(x - w / 2, y - hh / 2, x - w / 2, y + hh / 2), P.line(x + w / 2, y - hh / 2, x + w / 2, y + hh / 2)];

// =====================================================================
// §48 Outdoor Adventure
// =====================================================================

// ---------- outdoor: tent ----------
{
  const tent = [[2.5, 20.5], [12, 4], [21.5, 20.5]];
  const door = P.poly([[9, 20.5], [12, 14], [15, 20.5]]);
  add({
    name: "outdoor",
    tags: ["outdoor", "tent", "camping", "camp", "户外", "帐篷", "露营"],
    stroke: [rpoly(tent, 1.25), door],
    fill: (h) => h.sub(h.union(h.areaD(rpolyD(tent, 1.25)), h.band(P.poly(tent, true), 2.5)), h.area(P.poly([[9.75, 21.5], [12, 16.25], [14.25, 21.5]], true))),
    secondary: (h) => h.areaD(rpolyD(tent, 1.25)),
  });
}

// ---------- mountain ----------
const mountainPts = [[2.5, 20], [9.5, 6.5], [13.25, 13], [15.75, 9.5], [21.5, 20]];
const mountainCap = P.poly([[6.6, 12], [8.6, 13.5], [10.25, 12], [11.5, 13]]);
add({
  name: "mountain",
  tags: ["mountain", "peak", "summit", "hiking", "山", "山峰", "登山"],
  stroke: [rpoly(mountainPts, 1), mountainCap],
  fill: (h) => h.sub(h.union(h.areaD(rpolyD(mountainPts, 1)), h.band(P.poly(mountainPts, true), 2.5)), h.band(mountainCap, 1.5)),
  secondary: (h) => h.areaD(rpolyD(mountainPts, 1)),
});

// ---------- adventure: mountain with a summit flag ----------
{
  const pts = [[2.5, 20.5], [10, 9], [13.5, 14.5], [16, 11.5], [21.5, 20.5]];
  const pole = P.line(10, 9, 10, 2.75);
  const flag = rpoly([[10, 2.75], [15.5, 4.5], [10, 6.25]], 0.5);
  add({
    name: "adventure",
    tags: ["adventure", "expedition", "summit", "explore", "探险", "冒险", "登顶"],
    stroke: [rpoly(pts, 1), pole, flag],
    fill: (h) => h.union(h.areaD(rpolyD(pts, 1)), h.band(P.poly(pts, true), 2.5), h.band(pole, 2.75), solid(h, flag)),
    secondary: (h) => h.areaD(rpolyD(pts, 1)),
  });
}

// ---------- forest: two pines ----------
{
  const a = [[8, 3], [13.75, 16], [2.25, 16]];
  const b = [[17, 7.5], [21.5, 16.5], [12.5, 16.5]];
  const trunks = [P.line(8, 16, 8, 21), P.line(17, 16.5, 17, 21)];
  const aD = rpolyD(a, 1);
  // the back tree is clipped where the front one overlaps it
  const knock = H.union(H.areaD(aD), H.band(P.poly(a, true), 3));
  const bStroke = clipPrims([rpoly(b, 1)], knock);
  knock.remove();
  add({
    name: "forest",
    tags: ["forest", "trees", "woods", "pine", "森林", "树林", "松树"],
    stroke: [P.d(aD), ...bStroke, ...trunks],
    fill: (h) => h.union(solid(h, P.d(aD)), solid(h, rpoly(b, 1)), bands(h, trunks)),
    secondary: (h) => h.union(h.areaD(aD), h.areaD(rpolyD(b, 1))),
  });
}

// ---------- river: winding banks ----------
{
  const l = "M5 2.75c0 4.75 7.5 4.75 7.5 9.25S5 16.5 5 21.25";
  const r = "M11.5 2.75c0 4.75 7.5 4.75 7.5 9.25s-7.5 4.5-7.5 9.25";
  const ripple = P.d("M10.5 11.75c.8-.6 1.7-.6 2.5 0");
  const water = "M5 2.75c0 4.75 7.5 4.75 7.5 9.25S5 16.5 5 21.25h6.5c0-4.75 7.5-4.75 7.5-9.25s-7.5-4.5-7.5-9.25Z";
  add({
    name: "river",
    tags: ["river", "stream", "water", "creek", "河流", "溪流", "河"],
    stroke: [P.d(l), P.d(r), ripple],
    fill: (h) => h.sub(h.union(h.areaD(water), h.band(P.d(l), 2.75), h.band(P.d(r), 2.75)), h.band(ripple, 1.5)),
    secondary: (h) => h.areaD(water),
  });
}

// ---------- canyon: two cliffs over a river ----------
{
  const left = P.poly([[2.5, 5.5], [7, 5.5], [8.25, 9.5], [7.25, 13.5], [9.5, 20.5]]);
  const right = P.poly([[21.5, 5.5], [17, 5.5], [15.75, 9], [17, 13], [14.5, 20.5]]);
  const water = P.d("M9.75 17.25c.75-.6 1.5-.6 2.25 0s1.5.6 2.25 0");
  const lArea = P.poly([[2, 5.5], [7, 5.5], [8.25, 9.5], [7.25, 13.5], [9.5, 20.5], [2, 20.5]], true);
  const rArea = P.poly([[22, 5.5], [17, 5.5], [15.75, 9], [17, 13], [14.5, 20.5], [22, 20.5]], true);
  add({
    name: "canyon",
    tags: ["canyon", "gorge", "ravine", "cliff", "峡谷", "山谷", "悬崖"],
    stroke: [left, right, water],
    fill: (h) => h.union(h.intersectArea ? null : null, bands(h, [left, right, water]), h.area(lArea).intersect(h.rrect(2.5, 5.5, 19, 15, 0)), h.area(rArea).intersect(h.rrect(2.5, 5.5, 19, 15, 0))),
    secondary: (h) => h.union(h.area(lArea).intersect(h.rrect(2.5, 5.5, 19, 15, 0)), h.area(rArea).intersect(h.rrect(2.5, 5.5, 19, 15, 0))),
  });
}

// ---------- cave: rocky mound with a dark opening ----------
{
  const mound = [[2.5, 20.5], [4.75, 12.5], [9, 6.75], [14.5, 6], [18.5, 10], [21.5, 20.5]];
  const mouth = "M8.25 20.5V17a3.75 3.75 0 0 1 7.5 0v3.5";
  add({
    name: "cave",
    tags: ["cave", "cavern", "grotto", "spelunking", "洞穴", "山洞", "岩洞"],
    stroke: [rpoly(mound, 1.5), P.d(mouth)],
    fill: (h) => h.sub(h.union(h.areaD(rpolyD(mound, 1.5)), h.band(P.poly(mound, true), 2.5)), h.areaD("M9.5 21.5V17a2.5 2.5 0 0 1 5 0v4.5Z")),
    secondary: (h) => h.areaD(rpolyD(mound, 1.5)),
  });
}

// ---------- binoculars ----------
{
  const lens = [P.circle(6.5, 16.5, 3.75), P.circle(17.5, 16.5, 3.75)];
  const barrels = [P.poly([[2.75, 16.5], [4.5, 6.5], [8.75, 6.5], [10.25, 16]]), P.poly([[21.25, 16.5], [19.5, 6.5], [15.25, 6.5], [13.75, 16]])];
  const bridge = P.line(9.5, 11, 14.5, 11);
  const caps = [P.line(5, 3.5, 8.25, 3.5), P.line(15.75, 3.5, 19, 3.5)];
  add({
    name: "binoculars",
    tags: ["binoculars", "field glasses", "lookout", "birdwatching", "望远镜", "双筒望远镜", "观察"],
    stroke: [...barrels, ...lens, bridge, ...caps],
    fill: (h) =>
      h.sub(
        h.union(bands(h, [...barrels, bridge, ...caps]), h.area(P.poly([[4.5, 6.5], [8.75, 6.5], [10.25, 16], [2.75, 16.5]], true)), h.area(P.poly([[19.5, 6.5], [15.25, 6.5], [13.75, 16], [21.25, 16.5]], true)), h.disc(6.5, 16.5, 5), h.disc(17.5, 16.5, 5)),
        h.disc(6.5, 16.5, 1.75),
        h.disc(17.5, 16.5, 1.75),
      ),
    secondary: (h) => h.union(h.disc(6.5, 16.5, 3.75), h.disc(17.5, 16.5, 3.75)),
  });
}

// ---------- backpack ----------
{
  const body = P.rect(4.5, 6, 15, 15, 4);
  const handle = P.d("M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6");
  const pocket = P.d("M8 21v-3.5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2V21");
  const flap = P.line(4.5, 11.5, 19.5, 11.5);
  add({
    name: "backpack",
    tags: ["backpack", "rucksack", "pack", "hiking bag", "背包", "双肩包", "登山包"],
    stroke: [body, handle, pocket, flap],
    fill: (h) => h.sub(h.union(solid(h, body), h.band(handle, 2.75)), bands(h, [pocket, P.line(5.5, 11.5, 18.5, 11.5)], 1.6)),
    secondary: (h) => h.rrect(4.5, 6, 15, 15, 4),
  });
}

// ---------- first-aid-kit / survival-kit ----------
{
  const handle = P.d("M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7");
  const caseP = P.rect(3, 7, 18, 13.5, 2.5);
  const cross = [P.line(12, 10.75, 12, 16.75), P.line(9, 13.75, 15, 13.75)];
  add({
    name: "first-aid-kit",
    tags: ["first aid kit", "medical kit", "first aid", "急救包", "医药箱", "急救箱"],
    stroke: [caseP, handle, ...cross],
    fill: (h) => h.sub(h.union(solid(h, caseP), h.band(handle, 2.75)), bands(h, cross, 2)),
    secondary: (h) => h.rrect(3, 7, 18, 13.5, 2.5),
  });
  const tin = P.rect(3, 5.5, 18, 15, 2.5);
  const lid = P.line(3, 10, 21, 10);
  const straps = [P.line(8, 5.5, 8, 20.5), P.line(16, 5.5, 16, 20.5)];
  const buckles = [P.rect(6.75, 12, 2.5, 2.5, 0.5), P.rect(14.75, 12, 2.5, 2.5, 0.5)];
  add({
    name: "survival-kit",
    tags: ["survival kit", "emergency kit", "bug out bag", "求生包", "应急包", "生存工具包"],
    stroke: [tin, lid, ...straps, ...buckles],
    fill: (h) => h.sub(solid(h, tin), h.band(P.line(4, 10, 20, 10), 1.5), h.band(P.line(10.25, 11, 10.25, 21), 0.01)),
    secondary: (h) => h.rrect(3, 5.5, 18, 15, 2.5),
  });
}

// ---------- rope: coiled loops with a loose end ----------
{
  const loops = [P.d("M5 8.5a7 3.5 0 1 0 14 0a7 3.5 0 1 0-14 0"), P.d("M5 12.25a7 3.5 0 1 0 14 0"), P.d("M5 16a7 3.5 0 1 0 14 0")];
  const sides = [P.line(5, 8.5, 5, 16), P.line(19, 8.5, 19, 16)];
  const tail = P.d("M17 18.75c1.5.5 2.5 1.25 3.5 2.5");
  add({
    name: "rope",
    tags: ["rope", "climbing rope", "coil", "cord", "绳子", "绳索", "登山绳"],
    stroke: [...loops, ...sides, tail],
    fill: (h) => h.sub(h.union(h.rrect(3.75, 4, 16.5, 16.5, 7), h.band(tail, 2.75)), h.areaD("M7 8.5a5 1.75 0 1 0 10 0a5 1.75 0 1 0-10 0Z"), h.band(P.d("M6.25 12.25a5.75 2.6 0 0 0 11.5 0"), 1.25)),
    secondary: (h) => h.union(h.rrect(5, 5, 14, 14.5, 6.5)),
  });
}

// ---------- weather: sun behind a cloud ----------
{
  const cloud = "M8 20.5h9.25a3.75 3.75 0 0 0 .55-7.45A5.25 5.25 0 0 0 7.8 11.6 4.5 4.5 0 0 0 8 20.5Z";
  const sun = P.circle(9, 8.5, 3.5);
  const rays = [P.line(9, 2.5, 9, 3), P.line(3, 8.5, 3.5, 8.5), P.line(4.75, 4.25, 5.1, 4.6), P.line(13.25, 4.25, 12.9, 4.6), P.line(15, 8.5, 14.5, 8.5)];
  const knock = H.union(H.areaD(cloud), H.bandD(cloud, 4));
  const sunStroke = clipPrims([sun, ...rays], knock);
  knock.remove();
  add({
    name: "weather",
    tags: ["weather", "forecast", "partly cloudy", "climate", "天气", "天气预报", "多云"],
    stroke: [P.d(cloud), ...sunStroke],
    fill: (h) => h.union(h.sub(h.union(h.disc(9, 8.5, 4.25), bands(h, rays)), h.areaD(cloud), h.bandD(cloud, 3.5)), solid(h, P.d(cloud))),
    secondary: (h) => h.areaD(cloud),
  });
}

// ---------- sunrise / sunset ----------
{
  const sun = P.d("M6.5 18a5.5 5.5 0 0 1 11 0");
  const horizon = P.line(2.5, 18, 21.5, 18);
  const ground = P.line(7.5, 21, 16.5, 21);
  const rays = [P.line(3.5, 13.5, 4.5, 14.1), P.line(20.5, 13.5, 19.5, 14.1)];
  const stem = P.line(12, 3, 12, 9.5);
  const make = (name, tags, head) =>
    add({
      name,
      tags,
      stroke: [sun, horizon, ground, ...rays, stem, head],
      fill: (h) => h.union(h.areaD("M5.25 18a6.75 6.75 0 0 1 13.5 0Z"), bands(h, [horizon, ground, ...rays, stem, head])),
      secondary: (h) => h.areaD("M6.5 18a5.5 5.5 0 0 1 11 0Z"),
    });
  make("sunrise", ["sunrise", "dawn", "morning", "日出", "黎明", "清晨"], P.poly([[9.5, 5.5], [12, 3], [14.5, 5.5]]));
  make("sunset", ["sunset", "dusk", "evening", "日落", "黄昏", "傍晚"], P.poly([[9.5, 7], [12, 9.5], [14.5, 7]]));
}

// =====================================================================
// §49 Motorsport
// =====================================================================

// ---------- formula-car: open-wheel car, side view ----------
{
  const wheels = [P.circle(6.5, 16, 3), P.circle(18, 16, 3)];
  const body = P.poly([[3, 13], [9.5, 12.25], [11.25, 9.75], [13.75, 9.75], [15, 12.25], [21.5, 14.75]]);
  const floor = P.line(9.5, 16, 15, 16);
  const wing = [P.line(3, 8.5, 3, 13), P.line(2.5, 8.5, 6, 8.5)];
  const helmet = P.circle(12.5, 8.25, 1.5);
  add({
    name: "formula-car",
    tags: ["formula car", "race car", "f1", "open wheel", "方程式赛车", "赛车", "F1"],
    stroke: [...wheels, body, floor, ...wing, helmet],
    fill: (h) =>
      h.sub(
        h.union(h.disc(6.5, 16, 4), h.disc(18, 16, 4), bands(h, [body, floor, ...wing]), h.area(P.poly([[3, 13], [9.5, 12.25], [11.25, 9.75], [13.75, 9.75], [15, 12.25], [21.5, 14.75], [15, 16], [9.5, 16]], true)), h.disc(12.5, 8.25, 2.25)),
        h.disc(6.5, 16, 1.25),
        h.disc(18, 16, 1.25),
      ),
    secondary: (h) => h.union(h.disc(6.5, 16, 3), h.disc(18, 16, 3)),
  });
}

// ---------- sports-car / safety-car / rally-car ----------
const coupe = {
  body: [[2.5, 16.5], [2.5, 13.25], [4, 11.75], [9, 11], [11, 8], [15, 8], [17.5, 11], [20.5, 12], [21.5, 13.5], [21.5, 16.5]],
  window: P.poly([[10, 11], [11.5, 9.25], [14.5, 9.25], [15.75, 11]], true),
};
function car(name, tags, bodyPts, windowP, extra = [], extraSolid) {
  const wheels = [P.circle(7, 16.5, 2.25), P.circle(17, 16.5, 2.25)];
  // body outline broken by the wheel arches
  const outline = rpoly(bodyPts, 1);
  const knock = H.union(H.disc(7, 16.5, 3.25), H.disc(17, 16.5, 3.25));
  const bodyStroke = clipPrims([outline], knock);
  knock.remove();
  return add({
    name,
    tags,
    stroke: [...bodyStroke, windowP, ...wheels, ...extra],
    fill: (h) =>
      h.union(
        h.sub(h.union(h.areaD(rpolyD(bodyPts, 1)), h.band(P.poly(bodyPts, true), 2.5)), h.area(windowP).subtract(h.rrect(0, 0, 0.1, 0.1, 0)), h.disc(7, 16.5, 3.4), h.disc(17, 16.5, 3.4)),
        h.disc(7, 16.5, 3.1),
        h.disc(17, 16.5, 3.1),
        extra.length ? bands(h, extra) : null,
        extraSolid ? extraSolid(h) : null,
      ),
    secondary: (h) => h.sub(h.areaD(rpolyD(bodyPts, 1)), h.disc(7, 16.5, 3.25), h.disc(17, 16.5, 3.25)),
  });
}
car("sports-car", ["sports car", "coupe", "supercar", "gt car", "跑车", "超跑", "GT赛车"], coupe.body, coupe.window);
car("safety-car", ["safety car", "pace car", "yellow flag", "安全车", "领跑车"], coupe.body, coupe.window, [P.rect(10.5, 5, 3, 1.25, 0.6)], (h) => h.rrect(9.5, 4, 5, 3.25, 1.25));
{
  const hatch = [[3, 16.5], [3, 9], [4, 7.25], [12, 6.75], [15.5, 10.5], [20.25, 11.5], [21.5, 13], [21.5, 16.5]];
  const win = P.poly([[5, 10.5], [5, 9], [11.25, 8.75], [13.25, 10.5]], true);
  car("rally-car", ["rally car", "rally", "hatchback", "dirt racing", "拉力赛车", "拉力赛", "越野赛"], hatch, win);
}

// ---------- kart ----------
{
  const wheels = [P.circle(5.5, 18, 2.5), P.circle(18.5, 18, 2.5)];
  const chassis = P.poly([[2.5, 15.5], [21.5, 15.5]]);
  const seat = P.poly([[7.5, 15.5], [6.5, 10.5]]);
  const column = P.poly([[16.5, 15.5], [14.5, 10.5]]);
  const wheelBar = P.line(13, 10.75, 16, 10.25);
  const driver = [P.poly([[8.25, 15.5], [8.5, 9.5]]), P.poly([[8.5, 11], [13.5, 10.75]]), P.poly([[8.5, 14], [12.5, 14]])];
  person({
    name: "kart",
    tags: ["kart", "go kart", "karting", "卡丁车", "卡丁车赛"],
    head: [8.75, 6.5],
    limbs: driver,
    props: [...wheels, chassis, seat, column, wheelBar],
    propSolid: (h) => h.union(h.disc(5.5, 18, 3.4), h.disc(18.5, 18, 3.4)),
    propKnock: [],
    sec: (h) => h.union(h.disc(5.5, 18, 2.5), h.disc(18.5, 18, 2.5)),
  });
}

// ---------- race-bike: sport motorcycle ----------
{
  const wheels = [P.circle(5.5, 16.5, 3.5), P.circle(18.5, 16.5, 3.5)];
  const fairing = rpoly([[7, 11], [11.5, 9.5], [15, 6.5], [17.5, 7], [19, 10.5], [14.5, 13], [9, 13.5]], 1);
  const tail = P.poly([[3, 9.75], [8, 10.75]]);
  const fork = P.line(17.5, 10.5, 18.5, 16.5);
  const swing = P.line(5.5, 16.5, 10, 13.5);
  add({
    name: "race-bike",
    tags: ["race bike", "superbike", "motorcycle racing", "motogp", "赛车摩托", "摩托车赛", "公路赛摩托"],
    stroke: [...wheels, fairing, tail, fork, swing],
    fill: (h) =>
      h.sub(
        h.union(h.disc(5.5, 16.5, 4.5), h.disc(18.5, 16.5, 4.5), solid(h, fairing), bands(h, [tail, fork, swing])),
        h.disc(5.5, 16.5, 1.5),
        h.disc(18.5, 16.5, 1.5),
      ),
    secondary: (h) => h.areaD(rpolyD([[7, 11], [11.5, 9.5], [15, 6.5], [17.5, 7], [19, 10.5], [14.5, 13], [9, 13.5]], 1)),
  });
}

// ---------- race-track: a closed circuit with a start line ----------
{
  const track = "M6 4h5a3 3 0 0 1 3 3v1.5a2.5 2.5 0 0 0 2.5 2.5h1a3.5 3.5 0 0 1 0 7H7a4 4 0 0 1-4-4V7a3 3 0 0 1 3-3Z";
  const start = P.line(10.5, 15.5, 10.5, 20.5);
  add({
    name: "race-track",
    tags: ["race track", "circuit", "raceway", "racetrack", "赛道", "赛车场", "环形赛道"],
    stroke: [P.d(track), start],
    fill: (h) => h.union(h.sub(h.bandD(track, 4.5), h.band(start, 0.01)), h.band(start, 2.75)),
    secondary: (h) => h.areaD(track),
  });
}

// ---------- pit-lane: garage bays beside the lane ----------
{
  const garage = P.rect(3, 3.5, 18, 9.5, 1.5);
  const bays = [P.line(9, 3.5, 9, 13), P.line(15, 3.5, 15, 13)];
  const lane = P.line(2.5, 16.5, 21.5, 16.5);
  const dashes = [P.line(3, 20.5, 6, 20.5), P.line(10.5, 20.5, 13.5, 20.5), P.line(18, 20.5, 21, 20.5)];
  add({
    name: "pit-lane",
    tags: ["pit lane", "pit garage", "pits", "维修区", "维修通道", "P房"],
    stroke: [garage, ...bays, lane, ...dashes],
    fill: (h) => h.union(h.sub(solid(h, garage), bands(h, bays, 1.5)), bands(h, [lane, ...dashes])),
    secondary: (h) => h.rrect(3, 3.5, 18, 9.5, 1.5),
  });
}

// ---------- tire / pit-stop ----------
{
  const lugs = Array.from({ length: 5 }, (_, i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    return P.dot(12 + 2.5 * Math.cos(a), 12 + 2.5 * Math.sin(a), 0.3);
  });
  add({
    name: "tire",
    tags: ["tire", "tyre", "wheel", "racing tire", "轮胎", "车轮", "赛车轮胎"],
    stroke: [P.circle(12, 12, 9), P.circle(12, 12, 5), ...lugs],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.band(P.circle(12, 12, 5), 1.75), lugs.map((d) => h.disc(d.x, d.y, 0.9))),
    secondary: (h) => h.sub(h.disc(12, 12, 9), h.disc(12, 12, 5)),
  });
  const wrench = tfPrim(P.d("M13.75 10.25l4.4-4.4a2.75 2.75 0 0 1 3.35-3.35l-1.8 1.8.3 1.5 1.5.3 1.8-1.8a2.75 2.75 0 0 1-3.35 3.35l-4.4 4.4"), matrix({ dx: -1, dy: 0.5 }));
  add({
    name: "pit-stop",
    tags: ["pit stop", "tire change", "pit crew", "进站", "换胎", "维修站"],
    stroke: [P.circle(9.5, 14.5, 7), P.circle(9.5, 14.5, 3), wrench],
    fill: (h) => h.union(h.sub(h.disc(9.5, 14.5, 8), h.band(P.circle(9.5, 14.5, 3), 1.75), h.band(wrench, 4)), h.band(wrench, 2.75)),
    secondary: (h) => h.sub(h.disc(9.5, 14.5, 7), h.disc(9.5, 14.5, 3)),
  });
}

// ---------- checkered-flag ----------
{
  const pole = P.line(4.5, 2.75, 4.5, 21.25);
  const flag = P.rect(4.5, 3.5, 15.5, 10.5, 1);
  const grid = [P.line(9.67, 3.5, 9.67, 14), P.line(14.83, 3.5, 14.83, 14), P.line(4.5, 8.75, 20, 8.75)];
  const cells = [
    [4.5, 3.5],
    [14.83, 3.5],
    [9.67, 8.75],
  ];
  const cellArea = (h, g = 0) => h.union(cells.map(([x, y]) => h.rrect(x - g, y - g, 5.17 + 2 * g, 5.25 + 2 * g, 0)));
  add({
    name: "checkered-flag",
    tags: ["checkered flag", "chequered flag", "finish", "race finish", "方格旗", "终点旗", "冲线"],
    stroke: [pole, flag, ...grid],
    fill: (h) => h.union(h.band(pole, 2.75), h.sub(solid(h, flag), h.sub(h.rrect(4.5, 3.5, 15.5, 10.5, 0), cellArea(h)).subtract(bands(h, grid, 2)))),
    secondary: (h) => cellArea(h).intersect(h.rrect(4.5, 3.5, 15.5, 10.5, 1)),
  });
}

// ---------- starting-grid / pole-position ----------
{
  const slot = (x, y) => P.poly([[x, y], [x, y + 4], [x + 6, y + 4], [x + 6, y]]);
  const slots = [slot(3.5, 3.5), slot(14.5, 7.5), slot(3.5, 12), slot(14.5, 16)];
  const center = [P.line(12, 3, 12, 5.5), P.line(12, 10.75, 12, 13.25), P.line(12, 18.5, 12, 21)];
  add({
    name: "starting-grid",
    tags: ["starting grid", "grid", "start", "grid slots", "发车格", "起跑格", "发车区"],
    stroke: [...slots, ...center],
    fill: (h) => bands(h, [...slots, ...center]),
    secondary: (h) => h.union([[3.5, 3.5], [14.5, 7.5], [3.5, 12], [14.5, 16]].map(([x, y]) => h.rrect(x, y, 6, 4, 0))),
  });
  const box = P.poly([[5.5, 9], [5.5, 20.5], [18.5, 20.5], [18.5, 9]]);
  const one = P.poly([[10.25, 13], [12.5, 11.75], [12.5, 17.5]]);
  const arrow = P.poly([[8.5, 6], [12, 2.75], [15.5, 6]]);
  add({
    name: "pole-position",
    tags: ["pole position", "pole", "p1", "first on grid", "杆位", "头名发车"],
    stroke: [box, one, arrow],
    fill: (h) => h.union(h.sub(h.union(h.rrect(4.25, 9, 15.5, 12.75, 1.25)), h.band(one, 1.75)), h.band(arrow, 2.75)),
    secondary: (h) => h.rrect(5.5, 9, 13, 11.5, 0),
  });
}

// ---------- stopwatch family: fastest-lap / hiit ----------
const crown = (cx, top) => [P.line(cx - 2.5, top, cx + 2.5, top), P.line(cx, top, cx, top + 2.25)];
{
  const c = [14, 14, 7];
  const hand = P.line(14, 14, 16.5, 11.5);
  const speed = [P.line(2.5, 10.5, 5.5, 10.5), P.line(2, 14, 5, 14), P.line(2.5, 17.5, 5.5, 17.5)];
  const cr = crown(14, 4);
  add({
    name: "fastest-lap",
    tags: ["fastest lap", "lap record", "best lap", "最快圈", "最快单圈", "圈速纪录"],
    stroke: [P.circle(...c), hand, ...cr, ...speed],
    fill: (h) => h.union(h.sub(h.disc(14, 14, 7.75), h.band(hand, 1.75)), bands(h, [...cr, ...speed])),
    secondary: (h) => h.disc(14, 14, 7),
  });
  const bolt = rpoly([[13, 9], [9.25, 14.75], [12, 14.75], [11, 19], [14.75, 13.25], [12, 13.25]], 0.4);
  const cr2 = crown(12, 2.75);
  const button = P.line(18.25, 6.25, 19.75, 4.75);
  add({
    name: "hiit",
    tags: ["hiit", "interval training", "high intensity", "tabata", "高强度间歇训练", "间歇训练", "燃脂"],
    stroke: [P.circle(12, 14, 8), bolt, ...cr2, button],
    fill: (h) => h.union(h.sub(h.disc(12, 14, 8.75), solid(h, bolt, 1.5)), bands(h, [...cr2, button])),
    secondary: (h) => h.disc(12, 14, 8),
  });
}

// ---------- race-helmet: full-face helmet ----------
{
  const shell = "M21 18.5H9a5.5 5.5 0 0 1-5.5-5.5v-.5a8.75 8.75 0 0 1 17.5 0Z";
  const visor = P.d("M3.75 11h8.75a1.75 1.75 0 0 1 0 3.5H3.9");
  const chin = P.line(13, 18.5, 13, 21);
  add({
    name: "race-helmet",
    tags: ["race helmet", "racing helmet", "full face helmet", "赛车头盔", "全盔", "头盔"],
    stroke: [P.d(shell), visor],
    fill: (h) => h.sub(solid(h, P.d(shell)), h.areaD("M3 11.75h9.5a1 1 0 0 1 0 2H3Z")),
    secondary: (h) => h.areaD(shell),
  });
  void chin;
}

// ---------- racing-wheel: steering wheel ----------
{
  const spokes = [P.line(3, 11, 9.5, 12), P.line(21, 11, 14.5, 12), P.line(12, 14.5, 12, 21)];
  add({
    name: "racing-wheel",
    tags: ["racing wheel", "steering wheel", "drive", "方向盘", "赛车方向盘", "驾驶"],
    stroke: [P.circle(12, 12, 9), P.circle(12, 12, 2.5), ...spokes],
    fill: (h) => h.union(h.band(P.circle(12, 12, 9), 2.75), h.disc(12, 12, 3.4), bands(h, spokes)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// ---------- fuel: fuel pump ----------
{
  const pump = P.rect(4, 3.5, 9.5, 17.5, 2);
  const win = P.rect(6.5, 6.5, 4.5, 4, 0.75);
  const hose = P.d("M13.5 9h1.75a2 2 0 0 1 2 2v6.25a1.6 1.6 0 0 0 3.2 0V8.75L18 6");
  const baseL = P.line(2.75, 21, 14.75, 21);
  add({
    name: "fuel",
    tags: ["fuel", "gas", "petrol", "refuel", "fuel pump", "燃油", "加油", "油站"],
    stroke: [pump, win, hose, baseL],
    fill: (h) => h.union(h.sub(solid(h, pump), h.rrect(6.5, 6.5, 4.5, 4, 0.75)), bands(h, [hose, baseL])),
    secondary: (h) => h.rrect(4, 3.5, 9.5, 17.5, 2),
  });
}

// ---------- engine ----------
{
  const block = P.rect(6, 8.5, 12, 10.5, 1.5);
  const top = [P.line(9, 5, 15, 5), P.line(12, 5, 12, 8.5)];
  const sides = [P.line(2.75, 11, 2.75, 16.5), P.line(2.75, 13.75, 6, 13.75), P.line(21.25, 11, 21.25, 16.5), P.line(18, 13.75, 21.25, 13.75)];
  const fins = [P.line(9.5, 12, 9.5, 15.5), P.line(14.5, 12, 14.5, 15.5)];
  add({
    name: "engine",
    tags: ["engine", "motor", "power unit", "horsepower", "发动机", "引擎", "动力单元"],
    stroke: [block, ...top, ...sides, ...fins],
    fill: (h) => h.union(h.sub(solid(h, block), bands(h, fins, 1.5)), bands(h, [...top, ...sides])),
    secondary: (h) => h.rrect(6, 8.5, 12, 10.5, 1.5),
  });
}

// ---------- aerodynamics: wing profile in airflow ----------
{
  const foil = "M3 13.25c2.5-3.25 7.5-4.25 12-3.25 3.5.75 6 2 6 2.75s-2.5 1.25-6 1.5c-4.5.4-9.5.5-12-1Z";
  const flows = [P.d("M3 6.5c6-2.25 12-1.75 18 .75"), P.d("M3 19c6 1.75 12 1.25 18-1.75")];
  add({
    name: "aerodynamics",
    tags: ["aerodynamics", "downforce", "airflow", "wind tunnel", "空气动力学", "下压力", "气流"],
    stroke: [P.d(foil), ...flows],
    fill: (h) => h.union(solid(h, P.d(foil)), bands(h, flows)),
    secondary: (h) => h.areaD(foil),
  });
}

// ---------- race-control: control tower ----------
{
  const cab = [[4, 3.5], [20, 3.5], [17.5, 10], [6.5, 10]];
  const shaft = [P.line(9, 10, 9, 21), P.line(15, 10, 15, 21)];
  const baseL = P.line(5.5, 21, 18.5, 21);
  const glass = P.line(6, 6.75, 18, 6.75);
  add({
    name: "race-control",
    tags: ["race control", "control tower", "stewards", "race direction", "赛事控制", "赛会控制", "控制塔"],
    stroke: [rpoly(cab, 1), glass, ...shaft, baseL],
    fill: (h) => h.union(h.sub(h.union(h.areaD(rpolyD(cab, 1)), h.band(P.poly(cab, true), 2.5)), h.band(P.line(5, 6.75, 19, 6.75), 1.5)), bands(h, [...shaft, baseL])),
    secondary: (h) => h.union(h.areaD(rpolyD(cab, 1)), h.rrect(9, 10, 6, 11, 0)),
  });
}

// =====================================================================
// §50 Equestrian
// =====================================================================

// ---------- horse: head in profile ----------
const horseHeadPts = [[18.5, 21], [19, 13], [16.75, 6.5], [15.5, 2.75], [13.5, 5], [5, 11.5], [4.5, 14], [6, 15], [10.5, 14], [11.5, 16], [10.5, 21]];
const horseHead = {
  stroke: [rpoly(horseHeadPts, 1.25), P.dot(12, 8.5, 0.4)],
  fill: (h) => h.sub(h.union(h.areaD(rpolyD(horseHeadPts, 1.25)), h.band(P.poly(horseHeadPts, true), 2.5)), h.disc(12, 8.5, 1.1)),
  secondary: (h) => h.areaD(rpolyD(horseHeadPts, 1.25)),
};
add({ name: "horse", tags: ["horse", "horse head", "stallion", "racehorse", "马", "马头", "骏马"], ...horseHead });

// ---------- bridle: horse head with straps and reins ----------
{
  const straps = [P.line(14.25, 5.25, 8.5, 13.75), P.line(6.25, 11.25, 9.25, 13.75), P.d("M6.5 14.75c-1 2-1.75 4-1.75 6.25")];
  add({
    name: "bridle",
    tags: ["bridle", "reins", "tack", "headstall", "马笼头", "缰绳", "马具"],
    stroke: [...horseHead.stroke, ...straps.slice(0, 2), straps[2]],
    fill: (h) => h.union(h.sub(horseHead.fill(h), bands(h, straps.slice(0, 2), 1.5)), h.band(straps[2], 2.75)),
    secondary: horseHead.secondary,
  });
}

// ---------- horseshoe ----------
{
  const shoe = "M6.5 20.75C2.75 15.5 3.25 3.5 12 3.5s9.25 12 5.5 17.25h-3.25C17 15.5 16.25 7 12 7s-5 8.5-2.25 13.75Z";
  const holes = [[5.4, 15.5], [5.5, 10.25], [8.4, 5.6], [18.6, 15.5], [18.5, 10.25], [15.6, 5.6]];
  add({
    name: "horseshoe",
    tags: ["horseshoe", "luck", "farrier", "马蹄铁", "马掌", "幸运"],
    stroke: [P.d(shoe)],
    fill: (h) => h.sub(solid(h, P.d(shoe)), holes.map(([x, y]) => h.disc(x, y, 0.75))),
    secondary: (h) => h.areaD(shoe),
  });
}

// ---------- saddle ----------
{
  const seat = [[2.75, 7], [6.5, 10.25], [11, 10.75], [15.5, 9.5], [19, 5.5], [21, 7], [18, 13.75], [6, 13.75]];
  const leather = P.line(11.5, 13.75, 11.5, 17.5);
  const stirrup = rpoly([[9, 17.5], [14, 17.5], [13.25, 21], [9.75, 21]], 0.6);
  add({
    name: "saddle",
    tags: ["saddle", "horse saddle", "tack", "马鞍", "鞍具", "马具"],
    stroke: [rpoly(seat, 1), leather, stirrup],
    fill: (h) => h.union(h.areaD(rpolyD(seat, 1)), h.band(P.poly(seat, true), 2.5), h.band(leather, 2.75), solid(h, stirrup)).subtract(h.areaD(rpolyD([[10.6, 18.75], [12.4, 18.75], [12, 20], [11, 20]], 0.2))),
    secondary: (h) => h.areaD(rpolyD(seat, 1)),
  });
}

// ---------- riding-helmet ----------
{
  const dome = "M5.5 16a7.25 7.25 0 0 1 14.5 0Z";
  const peak = P.d("M5.5 16H2.75");
  const harness = P.d("M17.5 16c0 2.4-1.6 4.4-4.25 4.9");
  add({
    name: "riding-helmet",
    tags: ["riding helmet", "equestrian helmet", "riding hat", "马术头盔", "骑行帽", "骑马头盔"],
    stroke: [P.d(dome), peak, harness, P.dot(12.75, 8.75, 0.3)],
    fill: (h) => h.union(solid(h, P.d(dome)), bands(h, [peak, harness]), h.disc(12.75, 8.75, 1.4)),
    secondary: (h) => h.areaD(dome),
  });
}

// ---------- riding-boot ----------
{
  const boot = [[8, 2.75], [14.5, 2.75], [14.5, 14.5], [19.5, 16.5], [21, 18.5], [21, 21], [8, 21]];
  const spur = [P.line(8, 17.5, 4.5, 17.5), P.circle(3.5, 17.5, 1)];
  const top = P.line(8, 6, 14.5, 6);
  add({
    name: "riding-boot",
    tags: ["riding boot", "equestrian boot", "boot", "spur", "马靴", "骑马靴", "马刺"],
    stroke: [rpoly(boot, 1), top, ...spur],
    fill: (h) => h.union(h.sub(h.union(h.areaD(rpolyD(boot, 1)), h.band(P.poly(boot, true), 2.5)), h.band(P.line(7, 6, 15.5, 6), 1.5)), h.band(spur[0], 2.75), h.disc(3.5, 17.5, 1.9)),
    secondary: (h) => h.areaD(rpolyD(boot, 1)),
  });
}

// ---------- full horse (side view, facing left) for riding / racing / jumping ----------
const horseBody = {
  walk: [[6.5, 6.25], [3, 10.25], [4, 11.5], [7, 10.5], [7.75, 13.75], [8.25, 16], [17, 16], [19.25, 14.5], [19, 12], [17, 11.25], [10, 11.25], [8, 8]],
  gallop: [[6, 7.75], [2.5, 11], [3.25, 12.25], [6.75, 11.75], [8, 14], [8.75, 16], [17, 16], [19.5, 14.5], [19.5, 12], [17.5, 11], [10.5, 11], [8.25, 9.25]],
};
const horseLegs = {
  walk: [P.line(9, 16, 8.5, 21), P.line(11, 16, 11.5, 21), P.line(16, 16, 16, 21), P.line(18, 15.25, 18.75, 21)],
  gallop: [P.poly([[9, 16], [5.5, 19.5]]), P.poly([[10.75, 16], [8, 20.5]]), P.poly([[16, 16], [19.25, 20]]), P.poly([[18, 15.25], [21.5, 18]])],
  jump: [P.poly([[9, 16], [6.5, 17.25], [7.5, 19]]), P.poly([[10.75, 16], [8.75, 18], [10, 19.5]]), P.poly([[16, 16], [19.25, 20]]), P.poly([[18, 15.25], [21.5, 18]])],
};
const tail = P.poly([[19.25, 12.25], [21, 14], [21.25, 17]]);
function horseDef(name, tags, pose, legs, rider, riderHead, m, extra = []) {
  const bodyD = rpolyD(horseBody[pose], 1.1);
  const prims = [P.d(bodyD), ...horseLegs[legs], tail];
  const riderPrims = [P.circle(riderHead[0], riderHead[1], 2), ...rider];
  const tf = (ps) => (m ? ps.map((p) => tfPrim(p, m)) : ps);
  const fillRaw = (h) =>
    h.union(
      h.sub(h.union(h.areaD(bodyD), h.bandD(bodyD, 2.5)), bands(h, rider, 1.75)),
      bands(h, [...horseLegs[legs], tail], 2.75),
      h.sub(h.union(h.disc(riderHead[0], riderHead[1], 2.9), bands(h, rider, 3)), h.areaD(bodyD).subtract(h.union(bands(h, rider, 3)))),
    );
  return add({
    name,
    tags,
    stroke: [...tf(prims), ...tf(riderPrims), ...extra],
    fill: (h) => {
      const f = fillRaw(h);
      const g = m ? tfItem(f, m) : f;
      return extra.length ? h.union(g, bands(h, extra)) : g;
    },
    secondary: (h) => (m ? tfItem(h.areaD(bodyD), m) : h.areaD(bodyD)),
  });
}
horseDef(
  "horse-riding",
  ["horse riding", "equestrian", "rider", "dressage", "骑马", "马术", "盛装舞步"],
  "walk",
  "walk",
  [P.poly([[13, 11], [12.5, 7.5]]), P.poly([[13, 11], [11.75, 13.5], [12.75, 16]]), P.poly([[12.6, 8.5], [10.25, 10.5]])],
  [12.25, 5],
);
horseDef(
  "horse-racing",
  ["horse racing", "jockey", "derby", "gallop", "赛马", "骑师", "马赛"],
  "gallop",
  "gallop",
  [P.poly([[15, 10.5], [11.25, 8.25]]), P.poly([[15, 10.5], [12.5, 11.75], [14, 13.5]]), P.poly([[11.75, 8.5], [9, 10.5]])],
  [9.5, 6],
);
{
  const fence = [P.line(4.5, 21, 19.5, 21), P.line(6, 17.5, 6, 21), P.line(18, 17.5, 18, 21), P.line(6, 18.75, 18, 18.75)];
  horseDef(
    "show-jumping",
    ["show jumping", "jumping", "eventing", "horse jump", "场地障碍", "障碍赛", "三项赛"],
    "gallop",
    "jump",
    [P.poly([[15, 10.5], [11.25, 8.25]]), P.poly([[15, 10.5], [12.5, 11.75], [14, 13.5]]), P.poly([[11.75, 8.5], [9, 10.5]])],
    [9.5, 6],
    matrix({ rotate: -14, scale: 0.78, cx: 12, cy: 11, dy: -2.5 }),
    fence,
  );
}

// ---------- horse-track: oval with inner rail and finish post ----------
{
  const outer = P.rect(2.5, 5, 19, 14, 7);
  const inner = P.rect(7, 9.5, 10, 5, 2.5);
  const post = P.line(12, 14.5, 12, 19);
  add({
    name: "horse-track",
    tags: ["horse track", "racecourse", "hippodrome", "oval track", "赛马场", "马场跑道", "跑马场"],
    stroke: [outer, inner, post],
    fill: (h) => h.union(h.sub(h.rrect(1.25, 3.75, 21.5, 16.5, 8.25), h.rrect(8.25, 10.75, 7.5, 2.5, 1.25), h.band(post, 1.5)), h.band(post, 0.01)),
    secondary: (h) => h.sub(h.rrect(2.5, 5, 19, 14, 7), h.rrect(7, 9.5, 10, 5, 2.5)),
  });
}

// =====================================================================
// §51 Gymnastics
// =====================================================================

person({
  name: "gymnast",
  tags: ["gymnast", "gymnastics", "arabesque", "athlete", "体操运动员", "体操", "体操选手"],
  head: [10, 4.5],
  limbs: [P.poly([[10.5, 7.5], [12, 13]]), P.poly([[6.5, 3], [10.75, 8.5], [14.5, 4.5]]), P.poly([[11.5, 21], [12, 13], [20.5, 9.5]])],
});
person({
  name: "floor-exercise",
  tags: ["floor exercise", "floor routine", "split leap", "自由体操", "地板操", "跳跃"],
  head: [12, 4.25],
  limbs: [P.poly([[12, 7.25], [12, 12.5]]), P.line(5, 9, 19, 9), P.poly([[3, 14], [12, 12.5], [21, 14]])],
  props: [P.line(4, 20.5, 20, 20.5)],
});
{
  const beam = P.rect(2.75, 8.25, 18.5, 3, 1.25);
  const legs = [P.poly([[3.5, 20.75], [6.5, 11.25], [9.5, 20.75]]), P.poly([[14.5, 20.75], [17.5, 11.25], [20.5, 20.75]])];
  add({
    name: "balance-beam",
    tags: ["balance beam", "beam", "gymnastics", "平衡木", "体操器械"],
    stroke: [beam, ...legs],
    fill: (h) => h.union(solid(h, beam), bands(h, legs)),
    secondary: (h) => h.rrect(2.75, 8.25, 18.5, 3, 1.25),
  });
}
{
  const prims = [P.line(2.75, 12.5, 12, 12.5), P.line(4.5, 12.5, 4.5, 21), P.line(10.25, 12.5, 10.25, 21), P.line(12, 4.5, 21.25, 4.5), P.line(13.75, 4.5, 13.75, 21), P.line(19.5, 4.5, 19.5, 21)];
  add({
    name: "uneven-bars",
    tags: ["uneven bars", "asymmetric bars", "gymnastics", "高低杠", "体操器械"],
    stroke: prims,
    fill: (h) => bands(h, prims),
    secondary: (h) => h.union(h.rrect(4.5, 12.5, 5.75, 8.5, 0), h.rrect(13.75, 4.5, 5.75, 16.5, 0)),
  });
}
{
  const prims = [P.line(2.75, 8.5, 16, 8.5), P.line(5, 8.5, 5, 19), P.line(13.5, 8.5, 13.5, 19), P.line(8, 12.5, 21.25, 12.5), P.line(10.5, 12.5, 10.5, 21), P.line(19, 12.5, 19, 21)];
  add({
    name: "parallel-bars",
    tags: ["parallel bars", "p bars", "gymnastics", "双杠", "体操器械"],
    stroke: prims,
    fill: (h) => bands(h, prims),
    secondary: (h) => h.area(P.poly([[2.75, 8.5], [16, 8.5], [21.25, 12.5], [8, 12.5]], true)),
  });
}
{
  const prims = [P.line(3, 3.5, 21, 3.5), P.line(6.5, 3.5, 6.5, 21), P.line(17.5, 3.5, 17.5, 21), P.line(6.5, 3.5, 2.75, 21), P.line(17.5, 3.5, 21.25, 21)];
  add({
    name: "horizontal-bar",
    tags: ["horizontal bar", "high bar", "gymnastics", "单杠", "体操器械"],
    stroke: prims,
    fill: (h) => bands(h, prims),
    secondary: (h) => h.rrect(6.5, 3.5, 11, 17.5, 0),
  });
}
{
  const prims = [P.line(3.5, 2.75, 20.5, 2.75), P.line(7.5, 2.75, 7.5, 12.5), P.line(16.5, 2.75, 16.5, 12.5), P.circle(7.5, 16, 3.5), P.circle(16.5, 16, 3.5)];
  add({
    name: "rings",
    tags: ["rings", "still rings", "gymnastics", "吊环", "体操器械"],
    stroke: prims,
    fill: (h) => bands(h, prims),
    secondary: (h) => h.union(h.disc(7.5, 16, 3.5), h.disc(16.5, 16, 3.5)),
  });
}
{
  const body = P.rect(2.75, 9.5, 18.5, 4.75, 2.375);
  const handles = [P.d("M7.75 9.5V7.75a1.5 1.5 0 0 1 3 0V9.5"), P.d("M13.25 9.5V7.75a1.5 1.5 0 0 1 3 0V9.5")];
  const legs = [P.line(7, 14.25, 5.75, 21), P.line(17, 14.25, 18.25, 21)];
  add({
    name: "pommel-horse",
    tags: ["pommel horse", "side horse", "gymnastics", "鞍马", "体操器械"],
    stroke: [body, ...handles, ...legs],
    fill: (h) => h.union(solid(h, body), bands(h, [...handles, ...legs])),
    secondary: (h) => h.rrect(2.75, 9.5, 18.5, 4.75, 2.375),
  });
}
{
  const table = P.rect(3, 5.5, 13, 4.5, 2.25);
  const column = P.line(9.5, 10, 9.5, 20.5);
  const foot = P.line(5.5, 20.5, 13.5, 20.5);
  const board = rpoly([[15, 20.75], [21.25, 20.75], [21.25, 17]], 0.5);
  add({
    name: "vault",
    tags: ["vault", "vaulting table", "springboard", "gymnastics", "跳马", "跳板", "体操器械"],
    stroke: [table, column, foot, board],
    fill: (h) => h.union(solid(h, table), bands(h, [column, foot]), solid(h, board)),
    secondary: (h) => h.union(h.rrect(3, 5.5, 13, 4.5, 2.25), h.areaD(rpolyD([[15, 20.75], [21.25, 20.75], [21.25, 17]], 0.5))),
  });
}
{
  const stick = P.line(3, 21, 8, 16);
  const ribbon = P.d("M8 16C9.5 10.5 17.5 10 16.25 14.5s-7.75 1.75-5-3.25S17 4 21 3");
  add({
    name: "ribbon",
    tags: ["ribbon", "rhythmic gymnastics", "rhythmic", "带操", "艺术体操", "彩带"],
    stroke: [stick, ribbon],
    fill: (h) => bands(h, [stick, ribbon]),
    secondary: (h) => h.areaD("M8 16C9.5 10.5 17.5 10 16.25 14.5s-7.75 1.75-5-3.25Z"),
  });
}
// rhythmic apparatus held up by a figure on the left
const holdFig = {
  head: [7, 4.5],
  limbs: [P.poly([[7.25, 7.5], [7.75, 14]]), P.poly([[4.5, 21], [7.75, 14], [10.75, 21]]), P.poly([[4.5, 12.5], [7.5, 9], [11.5, 7.75]])],
};
person({
  name: "hoop-gymnastics",
  tags: ["hoop", "rhythmic hoop", "rhythmic gymnastics", "圈操", "艺术体操", "呼啦圈"],
  ...holdFig,
  props: [P.circle(16.25, 8.25, 4.75)],
  sec: (h) => h.disc(16.25, 8.25, 4.75),
});
person({
  name: "ball-gymnastics",
  tags: ["ball", "rhythmic ball", "rhythmic gymnastics", "球操", "艺术体操"],
  ...holdFig,
  props: [P.d("M13.5 5.75a1 1 0 0 1 1.25-1.5")],
  propSolid: (h) => h.sub(h.disc(14.5, 5.75, 3.75), h.band(P.d("M13.25 6a1.5 1.5 0 0 1 1.75-1.75"), 1.25)),
  sec: (h) => h.disc(14.5, 5.75, 2.75),
});
// patch the ball outline into the stroke (drawn after so it reads on top)
defs[defs.length - 1].stroke.push(P.circle(14.5, 5.75, 2.75));
{
  const clubD = "M11.25 6v3.75C9.5 12 9.25 17.75 10 20q.4 1 2 1t2-1c.75-2.25.5-8-1.25-10.25V6Z";
  const rot = (deg) => matrix({ rotate: deg, cx: 12, cy: 13 });
  const clubs = [-24, 24].map((deg) => ({ body: tfPrim(P.d(clubD), rot(deg)), knob: tfPrim(P.circle(12, 4.5, 1.25), rot(deg)) }));
  add({
    name: "clubs-gymnastics",
    tags: ["clubs", "rhythmic clubs", "rhythmic gymnastics", "棒操", "艺术体操", "体操棒"],
    stroke: clubs.flatMap((c) => [c.body, c.knob]),
    fill: (h) => h.union(clubs.map((c) => h.union(solid(h, c.body), h.disc(c.knob.cx, c.knob.cy, 2.1)))),
    secondary: (h) => h.union(clubs.map((c) => h.area(c.body))),
  });
}
{
  const frame = [P.line(2.75, 15, 21.25, 15), P.line(5, 15, 4, 21), P.line(19, 15, 20, 21)];
  const bed = P.d("M6 15q6 2.75 12 0");
  person({
    name: "trampoline",
    tags: ["trampoline", "rebound", "bounce", "蹦床", "弹跳"],
    head: [12, 3.5],
    limbs: [P.line(12, 5.75, 12, 9.75), P.line(8.5, 7.25, 15.5, 7.25), P.poly([[9.75, 12.25], [12, 9.75], [14.25, 12.25]])],
    props: [...frame, bed],
    sec: (h) => h.areaD("M6 15q6 2.75 12 0Z"),
  });
}

// =====================================================================
// §52 Weightlifting
// =====================================================================

// ---------- barbell ----------
const barbell = {
  stroke: [P.line(2.5, 12, 21.5, 12), P.rect(5, 6, 3.25, 12, 1.5), P.rect(15.75, 6, 3.25, 12, 1.5)],
  fill: (h) => h.union(h.band(P.line(2.5, 12, 21.5, 12), 2.75), h.rrect(3.75, 4.75, 5.75, 14.5, 2.75), h.rrect(14.5, 4.75, 5.75, 14.5, 2.75)),
  secondary: (h) => h.union(h.rrect(5, 6, 3.25, 12, 1.5), h.rrect(15.75, 6, 3.25, 12, 1.5)),
};
add({ name: "barbell", tags: ["barbell", "weights", "weight training", "杠铃", "举重", "负重训练"], ...barbell });

// ---------- dumbbell (diagonal) ----------
const rrectD = (x, y, w, hh, r, m) => rpolyD([[x, y], [x + w, y], [x + w, y + hh], [x, y + hh]].map(([px, py]) => {
  const q = m.transform(new paper.Point(px, py));
  return [q.x, q.y];
}), r);
function dumbbellDef(m) {
  const handle = tfPrim(P.line(8.75, 12, 15.25, 12), m);
  const heads = [rrectD(5.25, 6.5, 3.5, 11, 1.25, m), rrectD(15.25, 6.5, 3.5, 11, 1.25, m), rrectD(2.75, 9, 2.5, 6, 1, m), rrectD(18.75, 9, 2.5, 6, 1, m)];
  return {
    stroke: [handle, ...heads.map((d) => P.d(d))],
    fill: (h) => h.union(h.band(handle, 2.75), heads.map((d) => solid(h, P.d(d)))),
    secondary: (h) => h.union(heads.map((d) => h.areaD(d))),
  };
}
const dumbbell = dumbbellDef(matrix({ rotate: -45, scale: 0.92 }));
add({ name: "dumbbell", tags: ["dumbbell", "fitness", "weights", "gym", "哑铃", "健身", "器械"], ...dumbbell });

// ---------- weight-plate ----------
{
  const slots = [P.d(arcD(12, 12, 6, -128, -52)), P.d(arcD(12, 12, 6, 52, 128))];
  add({
    name: "weight-plate",
    tags: ["weight plate", "bumper plate", "disc", "杠铃片", "配重片", "铃片"],
    stroke: [P.circle(12, 12, 9), P.circle(12, 12, 2), ...slots],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.disc(12, 12, 2), bands(h, slots, 1.75)),
    secondary: (h) => h.sub(h.disc(12, 12, 9), h.disc(12, 12, 2)),
  });
}

// ---------- weight-rack ----------
{
  const frame = [P.line(3.25, 4, 3.25, 21), P.line(20.75, 4, 20.75, 21), P.line(3.25, 11.25, 20.75, 11.25), P.line(3.25, 18.25, 20.75, 18.25)];
  const bells = [P.circle(8.5, 8.5, 2.25), P.circle(15.5, 8.5, 2.25), P.circle(8.5, 15.5, 2.25), P.circle(15.5, 15.5, 2.25)];
  add({
    name: "weight-rack",
    tags: ["weight rack", "dumbbell rack", "storage", "哑铃架", "器械架", "杠铃架"],
    stroke: [...frame, ...bells],
    fill: (h) => h.union(bands(h, frame), bells.map((c) => h.disc(c.cx, c.cy, 3.1))),
    secondary: (h) => h.union(bells.map((c) => h.disc(c.cx, c.cy, 2.25))),
  });
}

// ---------- squat-rack ----------
{
  const frame = [P.line(7, 3, 7, 21), P.line(17, 3, 17, 21), P.line(7, 3, 17, 3), P.line(4.5, 21, 9.5, 21), P.line(14.5, 21, 19.5, 21)];
  const bar = [P.line(2.5, 10, 21.5, 10), P.rect(3.25, 6.75, 2, 6.5, 1), P.rect(18.75, 6.75, 2, 6.5, 1)];
  add({
    name: "squat-rack",
    tags: ["squat rack", "power rack", "cage", "深蹲架", "力量架", "龙门架"],
    stroke: [...frame, ...bar],
    fill: (h) => h.union(bands(h, frame), h.band(bar[0], 2.75), h.rrect(2, 5.5, 4.5, 9, 2), h.rrect(17.5, 5.5, 4.5, 9, 2)),
    secondary: (h) => h.rrect(7, 3, 10, 18, 0),
  });
}

// ---------- lifters (front view) ----------
const liftBar = (y, ph = 6) => [P.line(2.5, y, 21.5, y), P.rect(3.5, y - ph / 2, 2, ph, 1), P.rect(18.5, y - ph / 2, 2, ph, 1)];
const liftBarSolid = (y, ph = 6) => (h) => h.union(h.rrect(2.25, y - ph / 2 - 1.25, 4.5, ph + 2.5, 2), h.rrect(17.25, y - ph / 2 - 1.25, 4.5, ph + 2.5, 2));
const liftBarSec = (y, ph = 6) => (h) => h.union(h.rrect(3.5, y - ph / 2, 2, ph, 1), h.rrect(18.5, y - ph / 2, 2, ph, 1), h.disc(12, 0, 0.01));
person({
  name: "snatch",
  tags: ["snatch", "weightlifting", "olympic lift", "clean and jerk", "抓举", "举重", "挺举"],
  head: [12, 7.5],
  limbs: [P.poly([[6.75, 4.25], [8.25, 11], [15.75, 11], [17.25, 4.25]]), P.line(12, 11, 12, 15), P.poly([[7, 21], [8, 17.5], [12, 15], [16, 17.5], [17, 21]])],
  props: liftBar(4.25, 5),
  propSolid: liftBarSolid(4.25, 5),
  sec: liftBarSec(4.25, 5),
});
person({
  name: "squat",
  tags: ["squat", "back squat", "leg day", "深蹲", "负重深蹲", "腿部训练"],
  head: [12, 5.25],
  limbs: [P.poly([[7.75, 9.5], [9, 12.25], [12, 11]]), P.poly([[16.25, 9.5], [15, 12.25], [12, 11]]), P.line(12, 8.25, 12, 14.5), P.poly([[7.75, 20.75], [6.5, 17.25], [12, 14.5], [17.5, 17.25], [16.25, 20.75]])],
  props: liftBar(9.5),
  propSolid: liftBarSolid(9.5),
  sec: liftBarSec(9.5),
});
person({
  name: "deadlift",
  tags: ["deadlift", "powerlifting", "lift", "硬拉", "力量举", "举重"],
  head: [12, 4],
  limbs: [P.poly([[8.5, 14.5], [9.25, 8.25], [14.75, 8.25], [15.5, 14.5]]), P.line(12, 7, 12, 13.5), P.poly([[9.75, 21], [12, 13.5], [14.25, 21]])],
  props: liftBar(14.5),
  propSolid: liftBarSolid(14.5),
  sec: liftBarSec(14.5),
});

// ---------- bench-press ----------
person({
  name: "bench-press",
  tags: ["bench press", "chest press", "bench", "卧推", "平板卧推", "胸部训练"],
  head: [4.75, 11.25],
  limbs: [P.line(7.5, 12.5, 14.5, 12.5), P.poly([[14.5, 12.5], [18, 12.5], [18.75, 18]]), P.line(9, 12.5, 9, 7.5)],
  props: [P.line(3, 15.25, 16, 15.25), P.line(5.5, 15.25, 5.5, 20.5), P.line(13.5, 15.25, 13.5, 20.5), P.rect(7.75, 2.5, 2.5, 5, 1.25)],
  propSolid: (h) => h.rrect(6.5, 1.25, 5, 7.5, 2.5),
  sec: (h) => h.rrect(7.75, 2.5, 2.5, 5, 1.25),
});

// ---------- kettlebell ----------
const kettlebell = {
  stroke: [P.d("M8.54 20.25A6.5 6.5 0 1 1 15.46 20.25Z"), P.d("M8.75 9.25V6.75a3.25 3.25 0 0 1 6.5 0v2.5")],
  fill: (h) => h.union(solid(h, P.d("M8.54 20.25A6.5 6.5 0 1 1 15.46 20.25Z")), h.band(P.d("M8.75 9.25V6.75a3.25 3.25 0 0 1 6.5 0v2.5"), 2.75)),
  secondary: (h) => h.areaD("M8.54 20.25A6.5 6.5 0 1 1 15.46 20.25Z"),
};
add({ name: "kettlebell", tags: ["kettlebell", "kettle bell", "swing", "壶铃", "壶铃训练"], ...kettlebell });

// =====================================================================
// §53 Strength Training
// =====================================================================

{
  const handles = [rpoly([[3, 18.5], [9, 18.5], [6, 14]], 1), rpoly([[15, 18.5], [21, 18.5], [18, 14]], 1)];
  const band = P.d("M6 14C6 2.5 18 2.5 18 14");
  add({
    name: "resistance-band",
    tags: ["resistance band", "exercise band", "elastic band", "弹力带", "阻力带", "拉力带"],
    stroke: [band, ...handles],
    fill: (h) => h.union(h.band(band, 2.75), handles.map((p) => h.band(p, 2.75))),
    secondary: (h) => h.areaD("M6 14C6 2.5 18 2.5 18 14Z"),
  });
}
person({
  name: "pull-up",
  tags: ["pull up", "chin up", "bar", "引体向上", "单杠", "背部训练"],
  head: [12, 6.75],
  limbs: [P.poly([[7.25, 3], [5.5, 7.25], [8.75, 10.25], [15.25, 10.25], [18.5, 7.25], [16.75, 3]]), P.line(12, 10.25, 12, 15.25), P.poly([[12, 15.25], [10.75, 18.5], [12.5, 21]])],
  props: [P.line(3, 3, 21, 3)],
});
const floorLine = P.line(2.5, 20.75, 21.5, 20.75);
person({
  name: "push-up",
  tags: ["push up", "press up", "bodyweight", "俯卧撑", "徒手训练"],
  head: [4.75, 8.75],
  limbs: [P.line(7.5, 10.5, 20.5, 17.75), P.line(7.75, 11, 7.75, 17.75)],
  props: [floorLine],
});
person({
  name: "plank",
  tags: ["plank", "core", "forearm plank", "平板支撑", "核心训练"],
  head: [4.5, 12],
  limbs: [P.line(7.25, 13.75, 20.75, 17.75), P.poly([[7.25, 13.75], [7.25, 17.75], [11, 17.75]])],
  props: [floorLine],
});
person({
  name: "sit-up",
  tags: ["sit up", "crunch", "abs", "仰卧起坐", "卷腹", "腹肌"],
  head: [5.75, 8.75],
  limbs: [P.poly([[7, 11.5], [10.5, 18]]), P.poly([[10.5, 18], [15, 12.5], [19.5, 18]]), P.poly([[7.75, 13], [13, 13.5]])],
  props: [P.line(2.5, 20.5, 21.5, 20.5)],
});
person({
  name: "shoulder-press",
  tags: ["shoulder press", "overhead press", "military press", "肩推", "推举", "肩部训练"],
  head: [12, 7.25],
  limbs: [P.poly([[6, 4.5], [6, 10], [9, 10.75], [15, 10.75], [18, 10], [18, 4.5]]), P.line(12, 10.75, 12, 15.5), P.poly([[9.5, 21], [12, 15.5], [14.5, 21]])],
  props: [...miniBell(6, 3.5, 5, 3), ...miniBell(18, 3.5, 5, 3)],
});
person({
  name: "biceps-curl",
  tags: ["biceps curl", "bicep curl", "arm curl", "二头弯举", "弯举", "手臂训练"],
  head: [8.5, 4.25],
  limbs: [P.line(8.75, 7.25, 9, 14.25), P.poly([[6.75, 21], [9, 14.25], [11.25, 21]]), P.poly([[8.9, 8.75], [10.75, 13], [15, 9.25]])],
  props: [P.line(15, 7, 15, 11.5), P.line(13.75, 7, 16.25, 7), P.line(13.75, 11.5, 16.25, 11.5)],
});
person({
  name: "triceps-extension",
  tags: ["triceps extension", "overhead extension", "skull crusher", "三头臂屈伸", "臂屈伸", "手臂训练"],
  head: [9.5, 8],
  limbs: [P.line(10, 11, 10, 16), P.poly([[8, 21], [10, 16], [12, 21]]), P.poly([[10.75, 11.25], [12.75, 4.25], [16.5, 7.5]])],
  props: [P.line(16.5, 5.25, 16.5, 9.75), P.line(15.25, 5.25, 17.75, 5.25), P.line(15.25, 9.75, 17.75, 9.75)],
});
person({
  name: "leg-press",
  tags: ["leg press", "sled press", "leg machine", "腿举", "倒蹬", "腿部训练"],
  head: [5, 8],
  limbs: [P.poly([[6.5, 10.25], [9.5, 15.75]]), P.poly([[9.5, 15.75], [13, 9.5], [16.75, 9.75]])],
  props: [P.poly([[3.75, 10.75], [7.75, 18.25], [12.5, 18.25]]), P.line(16, 6, 19.5, 13.25), P.line(17.75, 9.75, 21.25, 7.75)],
});
person({
  name: "leg-curl",
  tags: ["leg curl", "hamstring curl", "lying leg curl", "腿弯举", "俯卧腿弯举", "腘绳肌"],
  head: [4.5, 11],
  limbs: [P.poly([[7.25, 12.75], [15.25, 12.75], [18.25, 7.75]]), P.line(8, 12.75, 6.25, 15.25)],
  props: [P.line(3, 15.25, 16.5, 15.25), P.line(5.5, 15.25, 5.5, 20.75), P.line(14, 15.25, 14, 20.75), P.circle(19.25, 5.25, 1.5)],
  propSolid: (h) => h.disc(19.25, 5.25, 2.4),
});
person({
  name: "leg-extension",
  tags: ["leg extension", "quad extension", "leg machine", "腿屈伸", "坐姿伸腿", "股四头肌"],
  head: [6.5, 4.25],
  limbs: [P.poly([[6.75, 7.25], [7.25, 14]]), P.poly([[7.25, 14], [13, 14], [19.5, 11.5]]), P.poly([[7, 9], [9.75, 13]])],
  props: [P.line(4.5, 16.5, 14, 16.5), P.line(6, 16.5, 6, 21), P.line(12.5, 16.5, 12.5, 21), P.circle(19.5, 14.25, 1.5)],
  propSolid: (h) => h.disc(19.5, 14.25, 2.4),
});
person({
  name: "calf-raise",
  tags: ["calf raise", "heel raise", "calves", "提踵", "小腿训练"],
  head: [8.5, 3.75],
  limbs: [P.line(8.5, 6.75, 8.5, 12.5), P.line(8.5, 12.5, 9, 17.25), P.poly([[6, 8], [8.5, 8.5], [11, 8]])],
  props: [P.rect(6, 17.25, 7, 3.75, 1), P.line(17.5, 12.5, 17.5, 4.5), P.poly([[15, 7], [17.5, 4.5], [20, 7]])],
  sec: (h) => h.rrect(6, 17.25, 7, 3.75, 1),
});
person({
  name: "rowing-machine",
  tags: ["rowing machine", "rower", "erg", "indoor rowing", "划船机", "测功仪", "有氧器械"],
  head: [5.5, 7],
  limbs: [P.line(6.25, 9.75, 7.5, 15.5), P.poly([[7.5, 15.5], [11.5, 11], [15, 15.5]]), P.poly([[6.75, 11.25], [13.5, 11.75]])],
  props: [P.line(3, 18, 18, 18), P.circle(18.75, 13.5, 3), P.line(3.5, 18, 3.5, 21), P.line(17.5, 18, 17.5, 21)],
  sec: (h) => h.disc(18.75, 13.5, 3),
});
{
  const frame = [P.poly([[4, 21], [4, 3], [18.5, 3]]), P.line(11.5, 3, 11.5, 21)];
  const stack = P.rect(5.5, 12.5, 4.5, 8.5, 1);
  const stackLines = [P.line(5.5, 15.25, 10, 15.25), P.line(5.5, 18, 10, 18)];
  const cable = [P.line(18.5, 3, 18.5, 14.5)];
  const handle = rpoly([[16, 17.5], [21, 17.5], [18.5, 14.5]], 0.75);
  add({
    name: "cable-machine",
    tags: ["cable machine", "cable crossover", "pulley", "龙门架", "拉力器", "绳索器械"],
    stroke: [...frame, stack, ...stackLines, ...cable, handle],
    fill: (h) => h.union(bands(h, [...frame, ...cable]), h.sub(solid(h, stack), bands(h, stackLines, 1.5)), h.band(handle, 2.75)),
    secondary: (h) => h.rrect(5.5, 12.5, 4.5, 8.5, 1),
  });
}

// =====================================================================
// §54 Fitness
// =====================================================================

person({
  name: "exercise",
  tags: ["exercise", "workout", "jumping jack", "training", "运动", "锻炼", "开合跳"],
  head: [12, 4.25],
  limbs: [P.line(12, 7.25, 12, 14), P.poly([[5, 5.5], [12, 9.5], [19, 5.5]]), P.poly([[7.5, 21], [12, 14], [16.5, 21]])],
});
{
  const roof = [[2.75, 9.5], [12, 3.5], [21.25, 9.5], [21.25, 20.5], [2.75, 20.5]];
  const bell = miniBell(12, 14.75, 7, 4.5);
  const weights = [P.line(6.25, 13, 6.25, 16.5), P.line(17.75, 13, 17.75, 16.5)];
  add({
    name: "fitness-center",
    tags: ["fitness center", "gym", "health club", "健身房", "健身中心", "健身馆"],
    stroke: [rpoly(roof, 1.25), ...bell, ...weights],
    fill: (h) => h.sub(h.union(h.areaD(rpolyD(roof, 1.25)), h.band(P.poly(roof, true), 2.5)), bands(h, [...bell, ...weights], 1.75)),
    secondary: (h) => h.areaD(rpolyD(roof, 1.25)),
  });
}
// dumbbell corner glyph for badge variants
const bellGlyph = miniBell(18, 18, 5.5, 4.5);
function withGlyph(def, glyph, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(def.stroke, knock), ...glyph];
  knock.remove();
  return {
    ...def,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(def.fill(h), h.disc(18, 18, 6)), bands(h, glyph, 2.5)),
    secondary: (h) => h.sub(def.secondary(h), h.disc(18, 18, 5.5)),
  };
}
add(withGlyph(base("user"), bellGlyph, { name: "personal-trainer", tags: ["personal trainer", "coach", "pt", "fitness coach", "私人教练", "健身教练", "私教"] }));
add(withGlyph(base("users-three"), bellGlyph, { name: "fitness-class", tags: ["fitness class", "group workout", "group class", "团课", "健身课", "团体课程"] }));
{
  const board = P.d("M8.5 4.5H7a2.5 2.5 0 0 0-2.5 2.5v12A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 17 4.5h-1.5");
  const clip = P.rect(8.5, 2.5, 7, 4, 1.25);
  const bell = miniBell(12, 14, 6, 4.5);
  add({
    name: "workout-plan",
    tags: ["workout plan", "training plan", "workout log", "program", "训练计划", "健身计划", "训练记录"],
    stroke: [board, clip, ...bell],
    fill: (h) => h.union(h.sub(h.rrect(3.75, 3.75, 16.5, 18.5, 3.25), bands(h, bell, 1.75), h.rrect(8.5, 2.5, 7, 5.25, 1.25)), h.rrect(7.5, 1.5, 9, 6, 2)),
    secondary: (h) => h.rrect(4.5, 4.5, 15, 17, 2.5),
  });
}
{
  const arm = "M3.5 20.5c-.5-4.5 1-8.5 5-10.25l1.75-5.5a1.75 1.75 0 0 1 2.15-1.15l2.1.6a1.4 1.4 0 0 1 .9 1.85l-.8 2.1-2.6.15-1 2.9c1.75-.75 3.75-.5 5.25.6 1.6 1.15 2.5 3 2.25 5-.4 3.4-3.6 5.7-8 5.7Z";
  add({
    name: "strength",
    tags: ["strength", "muscle", "biceps", "strong", "strength training", "力量", "肌肉", "力量训练"],
    stroke: [P.d(arm), P.d("M10.25 13.75c1.25-.75 2.75-.75 4 .25")],
    fill: (h) => h.sub(solid(h, P.d(arm)), h.band(P.d("M10.25 13.75c1.25-.75 2.75-.75 4 .25"), 1.5)),
    secondary: (h) => h.areaD(arm),
  });
}
person({
  name: "mobility",
  tags: ["mobility", "range of motion", "joint", "arm circles", "灵活性", "关节活动", "活动度"],
  head: [8, 4.5],
  limbs: [P.line(8, 7.5, 8, 14), P.poly([[5.5, 21], [8, 14], [10.5, 21]]), P.poly([[5, 12], [8, 8.75], [12.5, 6]])],
  props: [P.d(arcD(15, 9, 5, -140, 110)), arcHead(15, 9, 5, -140, 110)],
});
person({
  name: "flexibility",
  tags: ["flexibility", "stretching", "toe touch", "forward fold", "柔韧性", "拉伸", "体前屈"],
  head: [7.75, 18.25],
  limbs: [P.poly([[14.25, 21], [14.25, 10.5], [9.5, 16]]), P.line(9.75, 15.5, 13.25, 20.25)],
  props: [P.line(2.5, 21.25, 21.5, 21.25)],
});
{
  const inf = "M12 12c-1.75-2.25-3-3.5-5-3.5a3.5 3.5 0 0 0 0 7c2 0 3.25-1.25 5-3.5s3-3.5 5-3.5a3.5 3.5 0 0 1 0 7c-2 0-3.25-1.25-5-3.5Z";
  const head = P.poly([[18.75, 6.5], [17.25, 8.5], [19.5, 9.75]]);
  add({
    name: "endurance",
    tags: ["endurance", "stamina", "long distance", "aerobic", "耐力", "持久力", "有氧耐力"],
    stroke: [P.d(inf), head],
    fill: (h) => h.union(h.bandD(inf, 2.75), h.band(head, 2.75)),
    secondary: (h) => h.union(h.disc(7, 12, 3.5), h.disc(17, 12, 3.5)),
  });
}
{
  const R = 7.75;
  const C = [12, 12.5];
  const nodes = [-90, 30, 150];
  const arcs = nodes.map((a) => [a + 24, a + 96]);
  const stroke = [...nodes.map((a) => P.circle(C[0] + R * Math.cos((a * Math.PI) / 180), C[1] + R * Math.sin((a * Math.PI) / 180), 2)), ...arcs.flatMap(([a0, a1]) => [P.d(arcD(C[0], C[1], R, a0, a1)), arcHead(C[0], C[1], R, a0, a1, 1.75)])];
  add({
    name: "circuit-training",
    tags: ["circuit training", "conditioning", "stations", "rotation", "循环训练", "体能训练", "循环"],
    stroke,
    fill: (h) => h.union(stroke.map((p) => (p.t === "circle" ? h.disc(p.cx, p.cy, 2.9) : h.band(p, 2.75)))),
    secondary: (h) => h.disc(C[0], C[1], R),
  });
}
{
  const a = dumbbellDef(matrix({ rotate: -45, scale: 0.85 }));
  const b = dumbbellDef(matrix({ rotate: 45, scale: 0.85 }));
  // the back dumbbell is clipped around the front one
  const knock = b.fill(H);
  const aStroke = clipPrims(a.stroke, H.union(knock, H.disc(12, 12, 0.01)));
  knock.remove();
  add({
    name: "cross-training",
    tags: ["cross training", "crossfit", "functional training", "mixed training", "交叉训练", "综合训练", "功能性训练"],
    stroke: [...aStroke, ...b.stroke],
    fill: (h) => h.union(a.fill(h), b.fill(h)),
    secondary: (h) => h.union(a.secondary(h), b.secondary(h)),
  });
}
{
  const tube = "M6.5 14.1V5.25a2.25 2.25 0 0 1 4.5 0V14.1a4 4 0 1 1-4.5 0Z";
  const mercury = P.line(8.75, 9, 8.75, 17.4);
  const make = (name, tags, arrow) =>
    add({
      name,
      tags,
      stroke: [P.d(tube), mercury, ...arrow],
      fill: (h) => h.union(h.sub(h.union(h.areaD(tube), h.bandD(tube, 2.5)), h.band(mercury, 1.75)), bands(h, arrow)),
      secondary: (h) => h.areaD(tube),
    });
  make("warm-up", ["warm up", "warmup", "pre workout", "热身", "准备活动"], [P.line(17.5, 15, 17.5, 4.5), P.poly([[15, 7], [17.5, 4.5], [20, 7]])]);
  make("cool-down", ["cool down", "cooldown", "recovery", "放松", "冷身", "整理活动"], [P.line(17.5, 4.5, 17.5, 15), P.poly([[15, 12.5], [17.5, 15], [20, 12.5]])]);
}
{
  const caseP = P.circle(9, 10, 6.25);
  const hub = P.circle(9, 10, 2);
  const tape = P.poly([[9, 16.25], [21.5, 16.25], [21.5, 20.5], [6, 20.5]]);
  const ticks = [P.line(13, 16.25, 13, 18), P.line(16, 16.25, 16, 18.75), P.line(19, 16.25, 19, 18)];
  add({
    name: "body-measurement",
    tags: ["body measurement", "tape measure", "waist", "measure", "身体测量", "围度", "卷尺"],
    stroke: [caseP, hub, tape, ...ticks],
    fill: (h) => h.union(h.sub(h.disc(9, 10, 7.25), h.disc(9, 10, 2)), h.sub(h.union(h.area(P.poly([[9, 16.25], [21.5, 16.25], [21.5, 20.5], [6, 20.5]], true)), h.band(tape, 2.5)), bands(h, ticks, 1.5))),
    secondary: (h) => h.disc(9, 10, 6.25),
  });
}

// =====================================================================
// §55 Yoga
// =====================================================================

person({
  name: "lotus-pose",
  tags: ["lotus pose", "meditation", "yoga", "padmasana", "莲花坐", "冥想", "瑜伽"],
  head: [12, 4.5],
  limbs: [P.line(12, 7.5, 12, 14), P.poly([[5, 16.25], [8.75, 10.25], [15.25, 10.25], [19, 16.25]]).pts && P.poly([[5, 16.25], [8.5, 10.25], [12, 9.5], [15.5, 10.25], [19, 16.25]])],
  props: [rpoly([[2.75, 18.5], [12, 14.25], [21.25, 18.5], [12, 20.75]], 1.25)],
  sec: (h) => h.areaD(rpolyD([[2.75, 18.5], [12, 14.25], [21.25, 18.5], [12, 20.75]], 1.25)),
});
person({
  name: "tree-pose",
  tags: ["tree pose", "vrksasana", "yoga pose", "balance", "树式", "瑜伽体式", "单腿平衡"],
  head: [12, 6.5],
  limbs: [P.poly([[12, 2.5], [7, 6.75], [12, 9.5], [17, 6.75], [12, 2.5]]), P.line(12, 9.5, 12, 15), P.line(12, 15, 12, 21.25), P.poly([[12, 15], [16.25, 16.75], [12.25, 18.5]])],
});
person({
  name: "warrior-pose",
  tags: ["warrior pose", "virabhadrasana", "lunge", "战士式", "瑜伽体式", "弓步"],
  head: [12, 4.5],
  limbs: [P.line(12, 7.5, 12, 13.5), P.line(3, 9.25, 21, 9.25), P.poly([[5.5, 21], [6.5, 16.25], [12, 13.5], [19.5, 21]])],
});
person({
  name: "downward-dog",
  tags: ["downward dog", "adho mukha", "yoga pose", "下犬式", "瑜伽体式"],
  head: [9.25, 17.75],
  limbs: [P.poly([[4, 20.5], [7, 15], [13, 7.5], [20.5, 20.5]])],
  props: [P.line(2.5, 21.25, 21.5, 21.25)],
});
person({
  name: "cobra-pose",
  tags: ["cobra pose", "bhujangasana", "back bend", "眼镜蛇式", "瑜伽体式", "后弯"],
  head: [5.75, 9.75],
  limbs: [P.poly([[21, 19.25], [12, 19.25], [7.25, 12.75]]), P.line(7.5, 13.25, 8, 19.25)],
  props: [P.line(2.5, 21.25, 21.5, 21.25)],
});
{
  const roll = [P.circle(7, 13.5, 4.5), P.circle(7, 13.5, 1.75)];
  const sheet = P.poly([[7, 18], [21, 18], [21, 15], [11.25, 15]]);
  add({
    name: "yoga-mat",
    tags: ["yoga mat", "exercise mat", "mat", "瑜伽垫", "健身垫", "垫子"],
    stroke: [...roll, sheet],
    fill: (h) => h.union(h.sub(h.disc(7, 13.5, 5.25), h.disc(7, 13.5, 1.75)), h.area(P.poly([[7, 18], [21, 18], [21, 15], [11.25, 15]], true)), h.band(sheet, 2.5)),
    secondary: (h) => h.union(h.disc(7, 13.5, 4.5), h.area(P.poly([[7, 18], [21, 18], [21, 15], [11.25, 15]], true))),
  });
}
{
  const left = "M10.75 8.5C9.5 6.75 7.75 6.5 6.5 7.25 4.25 8.5 3.25 13 3.25 16.25c0 2 1.5 3.25 3.5 2.75l2.75-.75a1.75 1.75 0 0 0 1.25-1.7Z";
  const right = "M13.25 8.5c1.25-1.75 3-2 4.25-1.25 2.25 1.25 3.25 5.75 3.25 9 0 2-1.5 3.25-3.5 2.75l-2.75-.75a1.75 1.75 0 0 1-1.25-1.7Z";
  const trachea = [P.line(12, 3, 12, 11.5), P.poly([[9.5, 13.5], [12, 11.5], [14.5, 13.5]])];
  add({
    name: "breathing",
    tags: ["breathing", "lungs", "breath", "respiration", "呼吸", "肺", "呼吸练习"],
    stroke: [P.d(left), P.d(right), ...trachea],
    fill: (h) => h.union(h.sub(h.union(solid(h, P.d(left)), solid(h, P.d(right))), bands(h, [trachea[1]], 1.5)), h.band(trachea[0], 2.75)),
    secondary: (h) => h.union(h.areaD(left), h.areaD(right)),
  });
}
{
  const center = "M12 4.25c2.5 2.5 3 6.25 0 11.25-3-5-2.5-8.75 0-11.25Z";
  const sides = [P.d("M10.75 15.25C7.5 15 4.5 12.75 3.75 9.25c2.75 0 5 1 6.5 2.75"), P.d("M13.25 15.25c3.25-.25 6.25-2.5 7-6c-2.75 0-5 1-6.5 2.75")];
  const baseL = P.d("M3 16.75c2 2.5 5.25 3.75 9 3.75s7-1.25 9-3.75");
  add({
    name: "mindfulness",
    tags: ["mindfulness", "lotus", "calm", "zen", "正念", "莲花", "禅"],
    stroke: [P.d(center), ...sides, baseL],
    fill: (h) => h.union(solid(h, P.d(center)), bands(h, [...sides, baseL])),
    secondary: (h) => h.union(h.areaD(center), h.areaD("M10.75 15.25C7.5 15 4.5 12.75 3.75 9.25c2.75 0 5 1 6.5 2.75Z"), h.areaD("M13.25 15.25c3.25-.25 6.25-2.5 7-6c-2.75 0-5 1-6.5 2.75Z")),
  });
}

// ---------- synonyms and look-alikes ----------
const aliases = {
  // §49
  "formula-car": ["race-car", "motorsport"],
  "race-bike": ["motorcycle-racing"],
  tire: ["racing-tire"],
  stopwatch: ["lap-time"],
  dashboard: ["speedometer", "tachometer"],
  ranking: ["podium-finish"],
  // §50
  "horse-riding": ["equestrian", "dressage"],
  "show-jumping": ["eventing"],
  horse: ["racehorse"],
  "horse-racing": ["jockey"],
  // §51
  gymnast: ["gymnastics"],
  ribbon: ["rhythmic-gymnastics"],
  // §52 (clean-and-jerk is the same overhead lockout as the snatch at icon size)
  snatch: ["weightlifting", "clean-and-jerk"],
  deadlift: ["powerlifting"],
  // §53
  strength: ["strength-training"],
  barbell: ["weight-training", "barbell-training"],
  dumbbell: ["dumbbell-training", "fitness"],
  kettlebell: ["kettlebell-training"],
  // §54
  "fitness-center": ["gym"],
  exercise: ["workout"],
  "workout-plan": ["workout-log"],
  healthy: ["cardio", "heart-rate"],
  "circuit-training": ["conditioning"],
  hot: ["calories"],
  target: ["fitness-goal"],
  // §55
  "lotus-pose": ["yoga", "meditation"],
  "tree-pose": ["yoga-pose"],
  flexibility: ["stretching"],
};

module.exports = { defs, aliases };
