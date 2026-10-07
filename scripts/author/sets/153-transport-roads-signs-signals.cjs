// Transportation, Maps & Travel — sections 13-16: roads & lanes, junctions & traffic control,
// traffic signs, traffic signals (docs/library-transport-travel-icon.md).
// Signs share three plates: the warning triangle, the prohibition ring (+ slash) and the
// information ring. Signals share one housing; lit states fill one lamp.
// Synonyms and look-alikes are aliases, never redrawn copies.
const { clipPrims } = require("../lib.cjs");
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 153 });
const { P, H, rpolyD, mk, add, alias, badge, slash, look, bands, tfAll, ell, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const arrowHead = (x, y, dir, s = 2.25) => {
  const m = { up: [[-s, s], [0, 0], [s, s]], down: [[-s, -s], [0, 0], [s, -s]], left: [[s, -s], [0, 0], [s, s]], right: [[-s, -s], [0, 0], [-s, s]] }[dir];
  return P.poly(m.map(([dx, dy]) => [x + dx, y + dy]));
};

// ======================================================================
// Shared plates
// ======================================================================
const TRI = rp([[12, 2.75], [21.75, 20], [2.25, 20]], 1.75);
/** Warning triangle with a glyph knocked out of the fill. */
function warning(name, zh, extraTags, glyph, glyphSolids = []) {
  return mk(name, tags(name, zh, ...extraTags), [TRI, ...glyph], {
    fill: (h) => h.sub(h.union(h.area(TRI), h.band(TRI, 2.5)), bands(h, glyph, 1.5), glyphSolids.map((p) => h.area(p))),
    sec: (h) => h.area(TRI),
  });
}

const RING = P.circle(12, 12, 9.5);
const SLASH = P.line(5.3, 5.3, 18.7, 18.7);
/** Ring sign; `ban` adds the prohibition slash, clearing the glyph under it. */
function ringSign(name, zh, extraTags, glyph, { ban = false, extra = [] } = {}) {
  const shown = ban ? clipPrims(glyph, H.band(SLASH, 4.5)) : glyph;
  const marks = ban ? [SLASH, ...extra] : extra;
  return mk(name, tags(name, zh, ...extraTags), [RING, ...shown, ...marks], {
    fill: (h) => h.union(h.band(RING, 3), bands(h, [...shown, ...marks], 2.5)),
    sec: (h) => h.disc(12, 12, 9.5),
  });
}

// ======================================================================
// 13. Roads & lanes
// ======================================================================
alias("highway", "expressway");
alias("road", "street");

const EDGES = [P.line(3, 21.5, 9, 2.5), P.line(21, 21.5, 15, 2.5)];
const ROAD_AREA = "M3 21.5 9 2.5h6l6 19Z";
const CENTER = [P.line(12, 3.5, 12, 5.25), P.line(12, 8.5, 12, 11.25), P.line(12, 14.75, 12, 19.5)];
function roadDef(name, zh, extraTags, prims) {
  return mk(name, tags(name, zh, ...extraTags), prims, {
    fill: (h) => bands(h, prims, 2.75),
    sec: (h) => h.areaD(ROAD_AREA),
  });
}
const road = roadDef("road", "道路", ["roadway", "street road", "公路"], [...EDGES, ...CENTER]);
roadDef("highway", "高速公路", ["freeway", "motorway", "expressway", "快速路"], [
  ...EDGES,
  P.line(10, 3.5, 9.5, 6), P.line(9, 9, 8.25, 12.5), P.line(7.75, 15.5, 6.75, 20),
  P.line(14, 3.5, 14.5, 6), P.line(15, 9, 15.75, 12.5), P.line(16.25, 15.5, 17.25, 20),
]);
badge(road, [P.d("M20 15.75h-2.6a1.3 1.3 0 0 0 0 2.6h1.2a1.3 1.3 0 0 1 0 2.6H16"), P.line(18, 14.5, 18, 21.5)], {
  name: "toll-road",
  tags: tags("toll road", "收费公路", "tollway", "turnpike", "收费路段"),
});
{
  const edges = [P.d("M3 21.5c1.5-4 2.5-6 4-9.5s1.5-6 2-9.5"), P.d("M21 21.5c-1.5-4-2.5-6-4-9.5s-1.5-6-2-9.5")];
  const gravel = [P.dot(10, 18, 0.35), P.dot(14, 16, 0.35), P.dot(11.5, 12.5, 0.35), P.dot(12.75, 8, 0.35)];
  roadDef("dirt-road", "土路", ["gravel road", "unpaved road", "track", "砂石路"], [...edges, ...gravel]);
}
{
  const left = P.d("M2.5 21.5c2.5-4 8.5-5 7.5-9.5-.6-2.75-2.25-4.5-.75-9.5");
  const right = P.d("M21.5 21.5c-1.5-4-6-5.5-6.5-9.5-.4-3 .75-5.5.25-9.5");
  const center = [P.dot(12.25, 18.75, 0.35), P.dot(12.75, 13, 0.35), P.dot(11.75, 8, 0.35), P.dot(12, 3.75, 0.35)];
  mk("winding-road", tags("winding road", "弯道", "curvy road", "serpentine road", "盘山路"), [left, right, ...center], {
    fill: (h) => h.union(bands(h, [left, right], 2.75), center.map((d) => h.disc(d.x, d.y, 1.25))),
    sec: (h) => h.areaD("M2.5 21.5c2.5-4 8.5-5 7.5-9.5-.6-2.75-2.25-4.5-.75-9.5h6c.5 4-.65 6.5-.25 9.5.5 4 5 5.5 6.5 9.5Z"),
  });
}

// ---------- top-view lanes: two edges with a lane marking ----------
const LANE_EDGES = [P.line(5, 2.5, 5, 21.5), P.line(19, 2.5, 19, 21.5)];
function laneDef(name, zh, extraTags, marks, solids = []) {
  return mk(name, tags(name, zh, ...extraTags), [...LANE_EDGES, ...marks], {
    fill: (h) => h.union(bands(h, [...LANE_EDGES, ...marks], 2.5), solids.map((p) => h.area(p))),
    sec: (h) => h.rrect(5, 2.5, 14, 19, 0),
  });
}
laneDef("lane", "车道", ["traffic lane", "driving lane", "行车道"], [P.line(12, 20, 12, 7), arrowHead(12, 5.5, "up", 2.75)]);
laneDef("bus-lane", "公交专用道", ["bus only lane", "transit lane", "公交道"], [
  P.rect(8.5, 6, 7, 8, 2), P.line(9.75, 8.75, 14.25, 8.75), P.dot(10, 12, 0.3), P.dot(14, 12, 0.3), P.line(9.75, 14, 9.75, 15.5), P.line(14.25, 14, 14.25, 15.5), P.line(8.5, 19, 15.5, 19),
]);
laneDef("emergency-lane", "应急车道", ["hard shoulder", "breakdown lane", "路肩"], [P.line(5, 9, 12, 2.5), P.line(5, 16, 19, 3), P.line(5, 21.5, 19, 9), P.line(12, 21.5, 19, 15.5)]);
laneDef("hov-lane", "多乘员车道", ["carpool lane", "HOV", "diamond lane", "拼车道"], [rp([[12, 6], [15, 12], [12, 18], [9, 12]], 0.75)]);
laneDef("stop-line", "停止线", ["stop bar", "stop line marking", "停车线"], [P.line(5, 9.5, 19, 9.5), P.line(12, 21, 12, 15), arrowHead(12, 13.5, "up", 2.25)]);
{
  const merge = [P.d("M7 21.5v-3.5a3 3 0 0 1 1-2.25l3-2.75a3 3 0 0 0 1-2.25V7"), P.line(17, 21.5, 17, 18), P.d("M17 18a3 3 0 0 0-1-2.25l-3-2.75"), arrowHead(12, 5, "up", 2.75)];
  mk("lane-merge", tags("lane merge", "车道合并", "merge lanes", "merging traffic", "并线"), merge, {
    fill: (h) => bands(h, merge, 2.75),
    sec: (h) => h.areaD("M7 21.5v-3.5a3 3 0 0 1 1-2.25L11 13V7h2v6l3 2.75A3 3 0 0 1 17 18v3.5Z"),
  });
}
{
  const ramp = [P.line(7, 21.5, 7, 2.5), P.d("M7 18c0-3 1-4.5 3.5-6.5S16 7 16 4.5"), arrowHead(16, 3.5, "up", 2.25)];
  mk("highway-ramp", tags("highway ramp", "匝道", "on ramp", "exit ramp", "slip road"), ramp, {
    fill: (h) => bands(h, ramp, 2.75),
    sec: (h) => h.areaD("M7 18c0-3 1-4.5 3.5-6.5S16 7 16 4.5V18Z"),
  });
}

// ---------- crosswalk and sidewalk ----------
{
  const stripes = [P.line(5, 8.5, 5, 15.5), P.line(9.67, 8.5, 9.67, 15.5), P.line(14.33, 8.5, 14.33, 15.5), P.line(19, 8.5, 19, 15.5)];
  const curbs = [P.line(2, 5, 22, 5), P.line(2, 19, 22, 19)];
  mk("crosswalk", tags("crosswalk", "人行横道", "zebra crossing", "pedestrian crossing", "斑马线"), [...curbs, ...stripes], {
    fill: (h) => h.union(bands(h, curbs, 2.5), bands(h, stripes, 3)),
    sec: (h) => h.rrect(2, 5, 20, 14, 0),
  });
}
{
  const walker = tfAll(look("walking").stroke, { s: 0.75, at: [12, 2] });
  const curb = [P.line(2.5, 21.5, 21.5, 21.5), P.line(6.5, 21.5, 6.5, 19.5), P.line(12, 21.5, 12, 19.5), P.line(17.5, 21.5, 17.5, 19.5)];
  mk("sidewalk", tags("sidewalk", "人行道", "pavement", "footpath", "步行道"), [...walker, ...curb], {
    fill: (h) => h.union(h.scaled(look("walking").fill(h), 0.75, h.pt(12, 2)), bands(h, curb, 2.5)),
    sec: (h) => h.rrect(2.5, 19.5, 19, 2, 0),
  });
}

// ---------- structures: bridge, tunnel, overpass, underpass ----------
{
  const deck = P.line(1.5, 10, 22.5, 10);
  const arch = P.d("M3 18.5c2-5.5 5.5-8 9-8s7 2.5 9 8");
  const hangers = [P.line(8, 10, 8, 12.5), P.line(12, 10, 12, 10.5), P.line(16, 10, 16, 12.5)];
  const water = P.d("M2 21.5q2.5-1.5 5 0t5 0 5 0 5 0");
  mk("road-bridge", tags("road bridge", "桥梁", "bridge", "viaduct", "大桥"), [deck, arch, ...hangers, water], {
    fill: (h) => bands(h, [deck, arch, ...hangers, water], 2.75),
    sec: (h) => h.areaD("M3 18.5c2-5.5 5.5-8 9-8s7 2.5 9 8Z"),
  });
}
{
  const hill = P.d("M2 21.5 7.5 9l3-3.5L14 8l2.5-2L22 21.5");
  const portal = P.d("M7 21.5V17a5 5 0 0 1 10 0v4.5");
  const lane = [P.line(10.5, 21.5, 11.25, 18.5), P.line(13.5, 21.5, 12.75, 18.5)];
  mk("tunnel", tags("tunnel", "隧道", "road tunnel", "underground road", "穿山隧道"), [hill, portal, ...lane], {
    fill: (h) => h.union(h.sub(h.union(h.areaD("M2 21.5 7.5 9l3-3.5L14 8l2.5-2L22 21.5Z"), h.band(hill, 2.5)), h.areaD("M8.25 21.5V17a3.75 3.75 0 0 1 7.5 0v4.5Z")), bands(h, lane, 1.75)),
    sec: (h) => h.areaD("M2 21.5 7.5 9l3-3.5L14 8l2.5-2L22 21.5Z"),
  });
}
{
  const deck = P.rect(1.5, 4.5, 21, 4, 1);
  const rail = P.line(1.5, 2.5, 22.5, 2.5);
  const piers = [P.line(4.5, 8.5, 4.5, 21.5), P.line(19.5, 8.5, 19.5, 21.5)];
  const car = [P.rect(7.5, 15.5, 9, 3.5, 1.25), P.d("M9 15.5l.75-2a1 1 0 0 1 .95-.65h2.6a1 1 0 0 1 .95.65l.75 2"), P.line(9, 19, 9, 20.5), P.line(15, 19, 15, 20.5)];
  mk("overpass", tags("overpass", "立交桥", "flyover", "elevated road", "高架桥"), [deck, rail, ...piers, ...car], {
    fill: (h) => h.union(h.rrect(0.25, 3.25, 23.5, 6.5, 2.25), h.band(rail, 2), bands(h, piers, 2.75), h.rrect(6.25, 14.25, 11.5, 6, 2.25), h.areaD("M9 15.5l.75-2a1 1 0 0 1 .95-.65h2.6a1 1 0 0 1 .95.65l.75 2Z"), bands(h, car.slice(2), 2.5)),
    sec: (h) => h.rrect(1.5, 4.5, 21, 4, 1),
  });
}
{
  const slab = P.rect(2, 3, 20, 5, 1);
  const opening = P.d("M5 21.5V14a7 6 0 0 1 14 0v7.5");
  const lane = [P.line(9.5, 21.5, 10.75, 15), P.line(14.5, 21.5, 13.25, 15)];
  mk("underpass", tags("underpass", "地下通道", "subway passage", "pedestrian underpass", "下穿通道"), [slab, opening, ...lane], {
    fill: (h) => h.union(h.rrect(0.75, 1.75, 22.5, 7.5, 2.25), h.band(opening, 2.75), bands(h, lane, 2)),
    sec: (h) => h.rrect(2, 3, 20, 5, 1),
  });
}

// ---------- toll-booth: booth with a striped barrier arm ----------
{
  const booth = P.rect(2.5, 7, 7.5, 14.5, 1);
  const roof = P.line(1.5, 5, 11, 5);
  const glass = P.rect(4.5, 9.5, 3.5, 4, 0.75);
  const arm = P.rect(10, 12, 12, 3, 1.5);
  const stripes = [P.line(14, 12, 14, 15), P.line(18, 12, 18, 15)];
  mk("toll-booth", tags("toll booth", "收费站", "toll plaza", "toll gate", "收费亭"), [booth, roof, glass, arm, ...stripes], {
    fill: (h) => h.union(h.sub(h.rrect(1.25, 5.75, 10, 17, 2.25), h.rrect(5.1, 10.1, 2.3, 2.8, 0.25)), h.band(roof, 2.5), h.sub(h.rrect(8.75, 10.75, 14.5, 5.5, 2.75), bands(h, stripes, 1.25))),
    sec: (h) => h.rrect(2.5, 7, 7.5, 14.5, 1),
  });
}
alias("toll-booth", "toll-gate");

// ---------- road-work / road-closed ----------
{
  const worker = [P.circle(9.5, 9.5, 1.25), P.line(9.75, 11.25, 11.5, 15), P.line(11.5, 15, 9.5, 17.5), P.line(11.5, 15, 13.25, 17.5), P.line(10.5, 12.75, 14, 12), P.line(14, 12, 15.75, 17.5), P.d("M14.5 17.5h3")];
  warning("road-work", "道路施工", ["road works", "construction", "men at work", "施工"], worker);
}
alias("road-work", "road-work-sign");
{
  const board = P.rect(2.5, 7, 19, 6, 1.5);
  const stripes = [P.line(6.5, 13, 10.5, 7), P.line(12, 13, 16, 7)];
  const legs = [P.line(6, 13, 6, 21.5), P.line(18, 13, 18, 21.5)];
  const feet = [P.line(4, 21.5, 8, 21.5), P.line(16, 21.5, 20, 21.5)];
  const lamp = P.circle(12, 3.5, 1.25);
  mk("road-closed", tags("road closed", "道路封闭", "road closure", "barricade", "封路"), [board, ...stripes, ...legs, ...feet, lamp], {
    fill: (h) => h.union(h.sub(h.rrect(1.25, 5.75, 21.5, 8.5, 2.75), bands(h, stripes, 1.5)), bands(h, [...legs, ...feet], 2.5), h.disc(12, 3.5, 2.5)),
    sec: (h) => h.rrect(2.5, 7, 19, 6, 1.5),
  });
}
alias("road-closed", "road-closure");

// ======================================================================
// 14. Junctions & traffic control
// ======================================================================
alias("cone", "traffic-cone");
alias("intersection", "crossroads");

function junction(name, zh, extraTags, outline, marks = []) {
  return mk(name, tags(name, zh, ...extraTags), [outline, ...marks], {
    fill: (h) => h.sub(h.union(h.area(outline), h.band(outline, 2.5)), bands(h, marks, 1.25)),
    sec: (h) => h.area(outline),
  });
}
junction("intersection", "十字路口", ["junction", "crossing", "four-way", "路口"], rp([[9, 2.5], [15, 2.5], [15, 9], [21.5, 9], [21.5, 15], [15, 15], [15, 21.5], [9, 21.5], [9, 15], [2.5, 15], [2.5, 9], [9, 9]], 0.75), [P.line(12, 3.5, 12, 6.5), P.line(12, 17.5, 12, 20.5), P.line(3.5, 12, 6.5, 12), P.line(17.5, 12, 20.5, 12)]);
junction("t-junction", "丁字路口", ["t intersection", "three-way junction", "丁字口"], rp([[2.5, 4], [21.5, 4], [21.5, 10], [15, 10], [15, 21.5], [9, 21.5], [9, 10], [2.5, 10]], 0.75), [P.line(3.5, 7, 6.5, 7), P.line(17.5, 7, 20.5, 7), P.line(12, 13, 12, 16), P.line(12, 18, 12, 20.5)]);
junction("y-junction", "Y 形路口", ["y intersection", "fork in the road", "岔路口"], rp([[9, 21.5], [9, 14], [3, 5], [7.5, 2.5], [12, 9.5], [16.5, 2.5], [21, 5], [15, 14], [15, 21.5]], 0.75), [P.line(12, 14.5, 12, 17.5)]);
{
  const arrows = [];
  for (let i = 0; i < 3; i++) {
    const a0 = ((i * 120 - 80) * Math.PI) / 180;
    const a1 = ((i * 120 + 10) * Math.PI) / 180;
    const p = (a) => [12 + 7 * Math.cos(a), 12 + 7 * Math.sin(a)];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    arrows.push(P.d(`M${x0.toFixed(2)} ${y0.toFixed(2)}A7 7 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`));
    const t = a1 + Math.PI / 2;
    const tip = [x1, y1];
    const back = (d, s) => [tip[0] - 2.5 * Math.cos(t) + s * 2 * Math.cos(t + Math.PI / 2), tip[1] - 2.5 * Math.sin(t) + s * 2 * Math.sin(t + Math.PI / 2)];
    arrows.push(P.poly([back(0, 1), tip, back(0, -1)]));
  }
  ringSign("roundabout", "环岛", ["traffic circle", "rotary", "环形交叉"], arrows);
}
{
  const over = [P.line(9.5, 2.5, 9.5, 21.5), P.line(14.5, 2.5, 14.5, 21.5)];
  const keep = H.rrect(7.5, 0, 9, 24, 0);
  const under = clipPrims([P.line(2.5, 9.5, 21.5, 9.5), P.line(2.5, 14.5, 21.5, 14.5)], keep);
  keep.remove();
  const ramp = P.d("M14.5 21.5a7 7 0 0 1 7-7");
  mk("interchange", tags("interchange", "互通立交", "cloverleaf", "highway interchange", "立交"), [...over, ...under, ramp], {
    fill: (h) => bands(h, [...over, ...under, ramp], 2.75),
    sec: (h) => h.union(h.rrect(9.5, 2.5, 5, 19, 0), h.rrect(2.5, 9.5, 5, 5, 0), h.rrect(16.5, 9.5, 5, 5, 0)),
  });
}

// ---------- barriers ----------
{
  const rail = P.rect(1.5, 8, 21, 4.5, 2);
  const mid = P.line(3.5, 10.25, 20.5, 10.25);
  const posts = [P.line(4, 12.5, 4, 19), P.line(9.25, 12.5, 9.25, 19), P.line(14.75, 12.5, 14.75, 19), P.line(20, 12.5, 20, 19)];
  const ground = P.line(1.5, 20.5, 22.5, 20.5);
  mk("traffic-barrier", tags("traffic barrier", "交通护栏", "guardrail", "crash barrier", "护栏"), [rail, mid, ...posts, ground], {
    fill: (h) => h.union(h.sub(h.rrect(0.25, 6.75, 23.5, 7, 3.25), h.band(mid, 1.25)), bands(h, [...posts, ground], 2.5)),
    sec: (h) => h.rrect(1.5, 8, 21, 4.5, 2),
  });
}
{
  const box = P.rect(2.5, 11, 5, 10.5, 1);
  const arm = P.rect(7.5, 11.5, 14.5, 3, 1.5);
  const stripes = [P.line(11.5, 11.5, 11.5, 14.5), P.line(15.5, 11.5, 15.5, 14.5), P.line(19.5, 11.5, 19.5, 14.5)];
  const lamp = P.circle(5, 7.5, 1.5);
  mk("road-barrier", tags("road barrier", "道闸", "boom gate", "barrier arm", "栏杆机"), [box, arm, ...stripes, lamp], {
    fill: (h) => h.union(h.rrect(1.25, 9.75, 7.5, 13, 2.25), h.sub(h.rrect(6.25, 10.25, 17, 5.5, 2.75), bands(h, stripes, 1.25)), h.disc(5, 7.5, 2.75)),
    sec: (h) => h.rrect(2.5, 11, 5, 10.5, 1),
  });
}
alias("road-barrier", "checkpoint");
{
  const posts = [P.rect(4, 7, 5, 14.5, 2.5), P.rect(15, 7, 5, 14.5, 2.5)];
  const bands_ = [P.line(4, 11, 9, 11), P.line(15, 11, 20, 11)];
  const ground = P.line(2, 21.5, 22, 21.5);
  mk("bollard", tags("bollard", "隔离桩", "traffic post", "parking bollard", "防撞柱"), [...posts, ...bands_, ground], {
    fill: (h) => h.union(posts.map((p) => h.sub(h.rrect(p.x - 1.25, p.y - 1.25, p.w + 2.5, p.h + 2.5, 3.75), h.band(P.line(p.x, 11, p.x + p.w, 11), 1.25))), h.band(ground, 2.5)),
    sec: (h) => h.union(posts.map((p) => h.rrect(p.x, p.y, p.w, p.h, p.r))),
  });
}
{
  const ground = P.d("M2.5 18h5c1.75 0 2.5-5 4.5-5s2.75 5 4.5 5h5");
  const stripes = [P.line(10, 15.25, 10.75, 16.75), P.line(13.25, 15.25, 14, 16.75)];
  const car = [P.rect(3, 6.5, 8, 3.5, 1.25), P.d("M4.5 6.5l.75-1.75a1 1 0 0 1 .9-.6h1.7a1 1 0 0 1 .9.6l.75 1.75"), P.dot(5, 11, 0.4), P.dot(9, 11, 0.4)];
  mk("speed-bump", tags("speed bump", "减速带", "speed hump", "road hump", "减速垄"), [ground, ...stripes, ...car], {
    fill: (h) => h.union(h.band(ground, 2.75), h.areaD("M7.5 18c1.75 0 2.5-5 4.5-5s2.75 5 4.5 5Z"), h.rrect(1.75, 5.25, 10.5, 6, 2), bands(h, car.slice(1), 2.5)),
    sec: (h) => h.areaD("M7.5 18c1.75 0 2.5-5 4.5-5s2.75 5 4.5 5Z"),
  });
}

// ---------- traffic-police: officer with a peaked cap ----------
{
  const head = P.circle(12, 8.5, 2.75);
  const cap = [P.d("M8 5.5c1-2.25 7-2.25 8 0"), P.line(7.5, 5.75, 16.5, 5.75)];
  const shoulders = P.d("M5 21.5v-1.5a7 7 0 0 1 14 0v1.5");
  const badgeMark = P.dot(15.5, 17.5, 0.5);
  mk("traffic-police", tags("traffic police", "交警", "traffic officer", "police officer", "交通警察"), [head, ...cap, shoulders, badgeMark], {
    fill: (h) => h.union(h.disc(12, 8.5, 2.75), h.union(h.areaD("M8 5.5c1-2.25 7-2.25 8 0Z"), bands(h, cap, 2.5)), h.sub(h.areaD("M5 21.5v-1.5a7 7 0 0 1 14 0v1.5Z"), h.disc(15.5, 17.5, 1))),
    sec: (h) => h.union(h.disc(12, 8.5, 2.75), h.areaD("M5 21.5v-1.5a7 7 0 0 1 14 0v1.5Z")),
  });
}

// ---------- cameras ----------
const CCTV = [rp([[8.5, 6], [20.5, 8.75], [19.5, 13.25], [7.5, 10.5]], 1), P.line(8, 8.25, 4.5, 8.25), P.rect(2.5, 4.5, 2, 8, 0.75), P.dot(17.5, 10.5, 0.5), P.line(14, 13, 13.5, 16)];
mk("traffic-camera", tags("traffic camera", "交通摄像头", "cctv", "road camera", "监控摄像头"), CCTV, {
  fill: (h) => h.union(h.sub(h.union(h.area(CCTV[0]), h.band(CCTV[0], 2.5)), h.disc(17.5, 10.5, 1)), bands(h, [CCTV[1], CCTV[4]], 2.5), h.rrect(1.25, 3.25, 4.5, 10.5, 1.5)),
  sec: (h) => h.area(CCTV[0]),
});
{
  const box = P.rect(5, 3, 10, 9, 1.5);
  const lens = P.circle(10, 7.5, 2.25);
  const radar = [P.d("M17.5 5a5 5 0 0 1 0 5"), P.d("M20 3a8 8 0 0 1 0 9")];
  const pole = P.line(10, 12, 10, 21.5);
  const foot = P.line(7.5, 21.5, 12.5, 21.5);
  mk("speed-camera", tags("speed camera", "测速摄像头", "radar camera", "speed trap camera", "测速"), [box, lens, ...radar, pole, foot], {
    fill: (h) => h.union(h.sub(h.rrect(3.75, 1.75, 12.5, 11.5, 2.75), h.sub(h.disc(10, 7.5, 2.25), h.disc(10, 7.5, 1))), bands(h, [...radar, pole, foot], 2.5)),
    sec: (h) => h.rrect(5, 3, 10, 9, 1.5),
  });
}
{
  const light = P.rect(2.5, 6, 6, 15.5, 2);
  const lamps = [P.circle(5.5, 9.5, 1.25), P.circle(5.5, 13.75, 1.25), P.circle(5.5, 18, 1.25)];
  const cam = [rp([[12, 3], [21.5, 5.25], [20.75, 9.25], [11.25, 7]], 1), P.line(13.5, 8, 13.5, 13), P.dot(19, 7, 0.4)];
  mk("red-light-camera", tags("red light camera", "闯红灯摄像头", "traffic light camera", "signal camera", "电子警察"), [light, ...lamps, ...cam, P.dot(5.5, 9.5, 0.6)], {
    fill: (h) => h.union(h.sub(h.rrect(1.25, 4.75, 8.5, 18, 3.25), h.disc(5.5, 13.75, 0.9), h.disc(5.5, 18, 0.9)), h.sub(h.union(h.area(cam[0]), h.band(cam[0], 2.5)), h.disc(19, 7, 0.9)), h.band(cam[1], 2.5)),
    sec: (h) => h.rrect(2.5, 6, 6, 15.5, 2),
  });
}

// ======================================================================
// 15. Traffic signs
// ======================================================================
alias("school-zone", "children-crossing");

// ---------- generic and regulatory plates ----------
{
  const board = P.rect(4, 2.5, 16, 9, 1.5);
  const arrow = [P.line(7.5, 7, 15.5, 7), arrowHead(16.5, 7, "right", 2.25)];
  const post = P.line(12, 11.5, 12, 21.5);
  const foot = P.line(9, 21.5, 15, 21.5);
  mk("road-sign", tags("road sign", "道路标志", "traffic sign", "sign post", "路牌"), [board, ...arrow, post, foot], {
    fill: (h) => h.union(h.sub(h.rrect(2.75, 1.25, 18.5, 11.5, 2.75), bands(h, arrow, 1.5)), bands(h, [post, foot], 2.5)),
    sec: (h) => h.rrect(4, 2.5, 16, 9, 1.5),
  });
}
{
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const a = ((i * 45 + 22.5) * Math.PI) / 180;
    pts.push([12 + 9.75 * Math.cos(a), 12 + 9.75 * Math.sin(a)]);
  }
  const oct = rp(pts, 1);
  const inner = rp(pts.map(([x, y]) => [12 + (x - 12) * 0.62, 12 + (y - 12) * 0.62]), 0.75);
  mk("stop-sign", tags("stop sign", "停车让行", "stop", "octagon sign", "停车标志"), [oct, inner], {
    fill: (h) => h.sub(h.union(h.area(oct), h.band(oct, 2.5)), h.band(inner, 1.5)),
    sec: (h) => h.area(oct),
  });
}
{
  const tri = rp([[2.25, 4], [21.75, 4], [12, 21.25]], 1.75);
  const inner = rp([[7.5, 7.5], [16.5, 7.5], [12, 15.5]], 1);
  mk("yield-sign", tags("yield sign", "减速让行", "give way", "yield", "让行标志"), [tri, inner], {
    fill: (h) => h.sub(h.union(h.area(tri), h.band(tri, 2.5)), h.sub(h.area(inner), h.rrect(0, 0, 0.1, 0.1, 0))),
    sec: (h) => h.area(tri),
  });
}
ringSign("no-entry", "禁止驶入", ["do not enter", "no entry sign", "禁止通行"], [], { extra: [P.line(7, 12, 17, 12)] });
ringSign("no-parking", "禁止停车", ["no parking sign", "parking prohibited", "禁停"], [P.d("M10 17V7.5h3a2.5 2.5 0 0 1 0 5h-3")], { ban: true });
ringSign("no-stopping", "禁止停靠", ["clearway", "禁止停车临时停靠", "禁停区"], [], { ban: true, extra: [P.line(18.7, 5.3, 5.3, 18.7)] });
ringSign("no-u-turn", "禁止掉头", ["u turn prohibited", "不准掉头", "禁止回转"], [P.d("M9.5 17.5V11a2.75 2.75 0 0 1 5.5 0v2"), arrowHead(15, 15, "down", 2)], { ban: true });
ringSign("no-left-turn", "禁止左转", ["left turn prohibited", "不准左转", "禁左"], [P.d("M16 18.5V10a2.5 2.5 0 0 0-2.5-2.5h-1.5"), arrowHead(11.5, 7.5, "left", 1.75)], { ban: true });
ringSign("no-right-turn", "禁止右转", ["right turn prohibited", "不准右转", "禁右"], [P.d("M10 17.5v-5a2 2 0 0 1 2-2h4"), arrowHead(16, 10.5, "right", 2)], { ban: true });
{
  const car = (x) => [P.rect(x, 11, 4, 4, 1), P.d(`M${x + 0.75} 11l.5-1.5h1.5l.5 1.5`)];
  ringSign("no-overtaking", "禁止超车", ["no passing", "overtaking prohibited", "禁止超越"], [...car(6.5), ...car(13.5)], { ban: true });
}
{
  const five = P.d("M10.5 8H7.75l-.35 3.1c.5-.35 1.1-.5 1.6-.5a2.2 2.2 0 1 1-1.9 3.3");
  const zero = ell(15, 11.5, 2.1, 3.5);
  ringSign("speed-limit-sign", "限速标志", ["speed limit", "max speed", "限速"], [five, zero]);
  ringSign("minimum-speed", "最低限速", ["minimum speed limit", "min speed", "低速限制"], [five, zero, P.line(7, 17.5, 17, 17.5)]);
}
{
  const plate = P.rect(2.5, 7, 19, 10, 2);
  const arrow = [P.line(6, 12, 16, 12), arrowHead(17.5, 12, "right", 2.5)];
  mk("one-way", tags("one way", "单行道", "one-way street", "one way traffic", "单向通行"), [plate, ...arrow], {
    fill: (h) => h.sub(h.rrect(1.25, 5.75, 21.5, 12.5, 3.25), bands(h, arrow, 1.5)),
    sec: (h) => h.rrect(2.5, 7, 19, 10, 2),
  });
}
warning("two-way-traffic", "双向交通", ["two way", "two-way road", "对向车流"], [P.line(9.5, 17.5, 9.5, 10), arrowHead(9.5, 9.5, "up", 1.75), P.line(14.5, 9.5, 14.5, 17), arrowHead(14.5, 17.5, "down", 1.75)]);
{
  const walker = tfAll(look("walking").stroke, { s: 0.45, at: [12, 9] });
  const zebra = [P.line(6.5, 17.5, 8.5, 17.5), P.line(11, 17.5, 13, 17.5), P.line(15.5, 17.5, 17.5, 17.5)];
  warning("pedestrian-crossing-sign", "人行横道标志", ["pedestrian crossing", "crosswalk sign", "注意行人"], [...walker, ...zebra]);
}
{
  const kid = (x, s) => [P.circle(x, 9.5 + (1 - s) * 2, 1.1 * s), P.line(x, 11 + (1 - s) * 2, x, 14.5), P.line(x, 14.5, x - 1.25, 17.5), P.line(x, 14.5, x + 1.25, 17.5), P.line(x - 1.5, 12.5 + (1 - s), x + 1.5, 12.5 + (1 - s))];
  warning("school-zone", "学校区域", ["school crossing", "children crossing", "注意儿童"], [...kid(9.75, 1), ...kid(14.25, 0.85)]);
}
warning("animal-crossing", "注意动物", ["deer crossing", "wildlife crossing", "注意野生动物"], [
  P.d("M8 17.5v-3.5l1-1.5h5.5l1.5-2.5"), P.line(14.5, 12.5, 15, 17.5), P.d("M16 10l1.5-.5M16 10l.25-1.5"), P.line(9.5, 12.5, 9.5, 17.5),
]);
warning("falling-rocks", "注意落石", ["rockfall", "falling rocks sign", "落石"], [P.d("M7 17.5V11l3-1.5"), P.circle(12.5, 12, 1.25), P.circle(14.5, 15.75, 1.5), P.circle(11, 16.25, 0.9)]);
warning("slippery-road", "路滑", ["slippery when wet", "skid risk", "湿滑路面"], [
  P.rect(9, 9.5, 6, 3, 1), P.d("M8.5 16c1.25-1.25 1.25-2.25 2.5-2.25"), P.d("M13 16.5c1.25-1.25 1.25-2.25 2.5-2.25"),
]);
warning("steep-hill", "陡坡", ["steep grade", "steep descent", "下陡坡"], [P.d("M6.5 17.5h11V11.5Z")]);
warning("sharp-curve", "急弯", ["sharp bend", "dangerous curve", "急转弯"], [P.d("M10 17.5v-4.5a2.5 2.5 0 0 1 2.5-2.5h1"), arrowHead(14.5, 10.5, "right", 1.75)]);
ringSign("height-limit", "限高", ["height restriction", "max height", "限高标志"], [P.line(12, 4, 12, 9.5), arrowHead(12, 10, "down", 2.5), P.line(12, 20, 12, 14.5), arrowHead(12, 14, "up", 2.5)]);
ringSign("width-limit", "限宽", ["width restriction", "max width", "限宽标志"], [P.line(4, 12, 9.5, 12), arrowHead(10, 12, "right", 2.5), P.line(20, 12, 14.5, 12), arrowHead(14, 12, "left", 2.5)]);
ringSign("weight-limit", "限重", ["weight restriction", "max weight", "限载"], [P.rect(6.5, 9, 6.5, 5.5, 0.75), P.d("M13 10.75h2.25l2 2v1.75H13"), P.dot(8.75, 16, 0.4), P.dot(15, 16, 0.4)]);

// ======================================================================
// 16. Traffic signals
// ======================================================================
const HOUSING = P.rect(7.5, 2, 9, 20, 3);
const LAMP_Y = [6.75, 12, 17.25];
const LAMPS = LAMP_Y.map((y) => P.circle(12, y, 2.25));
/** Vertical three-lamp signal; `lit` is the index of the lamp shown on. */
function signal(name, zh, extraTags, lit = -1, extra = []) {
  const y = LAMP_Y[lit];
  const on = lit >= 0 ? [P.dot(12, y, 1), ...(extra.length ? [] : [P.line(3.25, y, 5, y), P.line(19, y, 20.75, y)])] : [];
  return mk(name, tags(name, zh, ...extraTags), [HOUSING, ...LAMPS, ...on, ...extra], {
    fill: (h) =>
      h.union(
        h.sub(h.rrect(6.25, 0.75, 11.5, 22.5, 4.25), LAMP_Y.map((y, i) => (i === lit ? h.sub(h.disc(12, y, 2), h.disc(12, y, 1.25)) : h.disc(12, y, 1.75)))),
        extra.length ? bands(h, extra, 2.5) : null,
        lit >= 0 && !extra.length ? bands(h, on.slice(1), 2.5) : null,
      ),
    sec: (h) => h.rrect(7.5, 2, 9, 20, 3),
  });
}
const light = signal("traffic-light", "红绿灯", ["traffic signal", "stoplight", "信号灯"]);
signal("traffic-light-red", "红灯", ["red light", "stop signal", "红灯停"], 0);
signal("traffic-light-yellow", "黄灯", ["amber light", "yellow signal", "黄灯等"], 1);
signal("traffic-light-green", "绿灯", ["green light", "go signal", "绿灯行"], 2);
signal("flashing-yellow", "黄闪", ["flashing amber", "caution signal", "黄灯闪烁"], 1, [P.d("M4.25 8.5a5 5 0 0 0 0 7"), P.d("M19.75 8.5a5 5 0 0 1 0 7")]);
badge(light, "clock", { name: "signal-countdown", tags: tags("signal countdown", "倒计时信号", "countdown timer", "signal timer", "红绿灯倒计时") });
badge(light, "settings", { name: "traffic-control", tags: tags("traffic control", "交通管制", "traffic management", "signal control", "交通控制") });
badge(light, "alert", { name: "traffic-light-fault", tags: tags("traffic light fault", "信号灯故障", "signal failure", "broken traffic light", "信号故障") });
slash(light, { name: "traffic-light-off", tags: tags("traffic light off", "信号灯关闭", "signals off", "signal outage", "信号灯熄灭") });
{
  const housing = P.rect(2, 7.5, 20, 9, 3);
  const lamps = [6.75, 12, 17.25].map((x) => P.circle(x, 12, 2.25));
  mk("horizontal-traffic-light", tags("horizontal traffic light", "横向信号灯", "horizontal signal", "横置红绿灯"), [housing, ...lamps], {
    fill: (h) => h.sub(h.rrect(0.75, 6.25, 22.5, 11.5, 4.25), [6.75, 12, 17.25].map((x) => h.disc(x, 12, 1.75))),
    sec: (h) => h.rrect(2, 7.5, 20, 9, 3),
  });
}

/** Single-aspect signal head: rounded housing with one round lamp holding a glyph. */
function aspect(name, zh, extraTags, glyph, { square = false } = {}) {
  const housing = P.rect(4.5, 2.5, 15, 17, 3.5);
  const lamp = square ? P.rect(7, 5, 10, 10, 2) : P.circle(12, 10, 5.25);
  const hood = P.line(4.5, 21.5, 19.5, 21.5);
  return mk(name, tags(name, zh, ...extraTags), [housing, lamp, ...glyph, hood], {
    fill: (h) => h.union(h.sub(h.rrect(3.25, 1.25, 17.5, 19.5, 4.75), h.sub(square ? h.rrect(7.75, 5.75, 8.5, 8.5, 1.25) : h.disc(12, 10, 4.5), bands(h, glyph, 2))), h.band(hood, 2.5)),
    sec: (h) => (square ? h.rrect(7, 5, 10, 10, 2) : h.disc(12, 10, 5.25)),
  });
}
aspect("arrow-signal", "箭头信号灯", ["turn arrow signal", "arrow light", "转向信号"], [P.d("M14 13v-2.5a2 2 0 0 0-2-2H9"), arrowHead(9, 8.5, "left", 1.75)]);
aspect("walk-signal", "可通行", ["walk", "pedestrian go", "绿灯行人"], tfAll(look("walking").stroke, { s: 0.45, at: [12, 5.25] }), { square: true });
aspect("dont-walk-signal", "禁止通行", ["don't walk", "pedestrian stop", "红灯行人"], [P.circle(12, 7, 1.1), P.line(12, 8.75, 12, 12), P.line(12, 12, 11, 14.5), P.line(12, 12, 13, 14.5), P.line(10, 9.5, 14, 9.5)], { square: true });
{
  const housing = P.rect(4.5, 2.5, 15, 17, 3.5);
  const bike = [P.circle(8.5, 12.5, 2.5), P.circle(15.5, 12.5, 2.5), P.poly([[8.5, 12.5], [10.75, 8.5], [14, 8.5], [15.5, 12.5]]), P.line(10.75, 8.5, 10.25, 6.75), P.line(14, 8.5, 13.75, 6.75)];
  const hood = P.line(4.5, 21.5, 19.5, 21.5);
  mk("bicycle-signal", tags("bicycle signal", "自行车信号灯", "bike signal", "cycle signal", "非机动车信号灯"), [housing, ...bike, hood], {
    fill: (h) => h.union(h.sub(h.rrect(3.25, 1.25, 17.5, 19.5, 4.75), bands(h, bike, 2)), h.band(hood, 2.5)),
    sec: (h) => h.rrect(4.5, 2.5, 15, 17, 3.5),
  });
}
aspect("tram-signal", "电车信号灯", ["tram light", "streetcar signal", "有轨电车信号"], [P.line(12, 6.75, 12, 13.25)]);
{
  const housing = P.rect(5.5, 2, 13, 20, 3);
  const lamps = [P.rect(7.75, 4.25, 8.5, 7, 1.5), P.rect(7.75, 12.75, 8.5, 7, 1.5)];
  const stand = [P.dot(12, 6, 0.4), P.line(12, 7.5, 12, 10), P.line(10.5, 8, 13.5, 8)];
  const walk = [P.dot(12.5, 14.5, 0.4), P.line(12.25, 16, 11.5, 18.5), P.line(11.75, 17, 10.25, 16.5), P.line(11.75, 17, 13.75, 17.5)];
  mk("pedestrian-signal", tags("pedestrian signal", "行人信号灯", "crossing signal", "walk signal light", "人行灯"), [housing, ...lamps, ...stand, ...walk], {
    fill: (h) => h.sub(h.rrect(4.25, 0.75, 15.5, 22.5, 4.25), h.sub(h.rrect(8.5, 5, 7, 5.5, 0.75), bands(h, stand, 1.5)), h.sub(h.rrect(8.5, 13.5, 7, 5.5, 0.75), bands(h, walk, 1.5))),
    sec: (h) => h.rrect(5.5, 2, 13, 20, 3),
  });
}
{
  const box = P.rect(6, 2.5, 12, 14, 2.5);
  const button = P.circle(12, 10.5, 3);
  const arrow = [P.line(12, 4.75, 12, 6), arrowHead(12, 6.25, "down", 1.25)];
  const pole = P.line(12, 16.5, 12, 21.5);
  mk("crossing-button", tags("crossing button", "过街按钮", "push button", "beg button", "行人按钮"), [box, button, ...arrow, pole], {
    fill: (h) => h.union(h.sub(h.rrect(4.75, 1.25, 14.5, 16.5, 3.75), h.sub(h.disc(12, 10.5, 3), h.disc(12, 10.5, 1.75)), bands(h, arrow, 1.25)), h.band(pole, 2.5)),
    sec: (h) => h.disc(12, 10.5, 3),
  });
}

module.exports = { defs, aliases };
