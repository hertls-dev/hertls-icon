// Nature, Animals & Environment — sections 01-04: overview, earth & landforms, mountains &
// highlands, plains, hills & canyons (docs/library-nature-environment-icon.md).
// Landforms are side profiles on one ground line (y≈20); water is the shared wave stroke.
// Synonyms and look-alikes are aliases, never redrawn copies.
const kit = require("../home-kit.cjs")({ category: "nature", lookBelow: 162 });
const { P, rpolyD, mk, alias, badge, bands, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const lineDef = (name, zh, extraTags, prims, sec, w = 2.5) => mk(name, tags(name, zh, ...extraTags), prims, { fill: (h) => bands(h, prims, w), sec });
/** Closed outline filled solid, with optional knock-out details. */
const solidDef = (name, zh, extraTags, shape, knock = [], extra = []) =>
  mk(name, tags(name, zh, ...extraTags), [shape, ...knock, ...extra], {
    fill: (h) => h.union(h.sub(h.union(h.area(shape), h.band(shape, 2.5)), knock.length ? bands(h, knock, 1.5) : null), extra.length ? bands(h, extra, 2.5) : null),
    sec: (h) => h.area(shape),
  });
const WAVE = (y, x0 = 2, x1 = 22) => {
  let d = `M${x0} ${y}`;
  for (let x = x0; x < x1 - 0.01; x += 5) d += `q1.25-1.25 2.5 0t2.5 0`;
  return P.d(d);
};
const GROUND = P.line(2, 20.5, 22, 20.5);

let planetEarth;

// ======================================================================
// 01. Nature overview
// ======================================================================
alias("sunny", "sun");
alias("eco-mode", "eco-friendly");
alias("sustainability", "ecology");
alias("paw", "animal");
alias("mountain", "mountain-peak");

const LEAF = P.d("M5 19C5 10 10.5 4.5 20 4c-.5 9.5-6 15-15 15Z");
solidDef("leaf", "叶子", ["foliage", "green leaf", "树叶"], LEAF, [P.d("M5 19 14.5 9.5")]);

{
  const crown = P.d("M8 15.5a4 4 0 0 1-2.25-7.3 5 5 0 0 1 9.5-2.7 4.25 4.25 0 0 1 3.5 7.25A3.5 3.5 0 0 1 16 15.5Z");
  const trunk = P.line(12, 13, 12, 21.5);
  const branches = [P.line(12, 16.5, 9.75, 14.25)];
  mk("tree-plant", tags("tree plant", "树", "tree", "deciduous tree", "树木"), [crown, trunk, ...branches], {
    fill: (h) => h.union(h.sub(h.union(h.area(crown), h.band(crown, 2.5)), bands(h, [P.line(12, 13, 12, 15.5)], 1.25)), bands(h, [P.line(12, 15.5, 12, 21.5), ...branches], 2.5)),
    sec: (h) => h.area(crown),
  });
}

{
  const globe = P.circle(12, 12, 9.5);
  const lands = [P.d("M5 7.5c2 0 3 1.5 4.5 1.5S11 10.5 10 12s-3 1-3.5 3S4.5 16 3.5 14"), P.d("M14.5 3.5c0 2 2 2.5 3 4s3.5 1 4 2.5"), P.d("M13 21c.5-2 2.5-2.5 3-4.5s2.5-2 3.5-1.5")];
  planetEarth = mk("planet-earth", tags("planet earth", "地球", "earth", "world globe", "蓝色星球"), [globe, ...lands], {
    fill: (h) => h.sub(h.disc(12, 12, 10.75), bands(h, lands, 1.5)),
    sec: (h) => h.disc(12, 12, 9.5),
  });
}
badge(planetEarth, [P.d("M15 21c0-3.5 2-5.75 6-6-.25 3.75-2.25 6-6 6Z"), P.line(15, 21, 18, 18)], {
  name: "natural-environment",
  tags: tags("natural environment", "环境", "environment", "earth environment", "自然环境"),
});

{
  const hill = P.d("M2 20.5c3-5 6.5-7 10-7s7 2 10 7");
  const crown = P.circle(15, 7, 3.5);
  const trunk = P.line(15, 10.5, 15, 14.25);
  const sun = [P.circle(6, 6, 2), P.line(6, 2.25, 6, 2.75), P.line(2.25, 6, 2.75, 6), P.line(9.25, 6, 9.75, 6), P.line(3.5, 3.5, 3.85, 3.85), P.line(8.5, 3.5, 8.15, 3.85)];
  mk("nature", tags("nature", "自然", "natural", "outdoors", "大自然"), [hill, crown, trunk, ...sun, GROUND], {
    fill: (h) => h.union(h.union(h.areaD("M2 20.5c3-5 6.5-7 10-7s7 2 10 7Z"), h.band(hill, 2.5)), h.disc(15, 7, 4.75), h.band(trunk, 2.5), h.disc(6, 6, 3.25), bands(h, sun.slice(1), 2.25)),
    sec: (h) => h.areaD("M2 20.5c3-5 6.5-7 10-7s7 2 10 7Z"),
  });
}

{
  const waves = [WAVE(8), WAVE(13), WAVE(18)];
  lineDef("ocean", "海洋", ["sea", "open sea", "大海"], waves, (h) => h.rrect(2, 8, 20, 10, 0));
}
{
  const moon = P.d("M14.5 3.5a8.5 8.5 0 1 0 6 13.75A8.5 8.5 0 0 1 14.5 3.5Z");
  solidDef("moon", "月亮", ["crescent moon", "lunar", "月牙"], moon);
}
{
  const cloud = P.d("M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 3.75 3.75 0 0 1-.5 7.5Z");
  solidDef("cloud-weather", "云", ["cloud", "weather cloud", "云朵"], cloud);
}

// ======================================================================
// 02. Earth & landforms
// ======================================================================
{
  const back = P.d("M2 20.5 8 9l3.5 5 3-4 7.5 10.5");
  const front = P.d("M5 20.5c2.5-3 4.5-4 7-4s4.5 1 7 4");
  lineDef("landform", "地貌", ["landscape", "land shape", "地形地貌"], [back, front, GROUND], (h) => h.areaD("M2 20.5 8 9l3.5 5 3-4 7.5 10.5Z"));
}
{
  const profile = P.d("M2 16c3-6 5-7 7.5-5s3.5 4 6 1 4.5-5 6.5-4");
  const grid = [P.line(2, 20.5, 22, 20.5), P.line(6, 14, 6, 20.5), P.line(12, 13.5, 12, 20.5), P.line(18, 10.5, 18, 20.5)];
  lineDef("terrain", "地形", ["topography", "relief", "地势"], [profile, ...grid], (h) => h.areaD("M2 16c3-6 5-7 7.5-5s3.5 4 6 1 4.5-5 6.5-4v12.5H2Z"));
}
solidDef("continent", "大陆", ["landmass", "mainland", "洲"], P.d("M5 6c3-2.5 6-1.5 8.5-3s5 0 6 2.5-1 4.5 0 7-1 5.5-4 6.5-3.5 2.5-6 1.5-2.5-3.5-5-4.5-3.5-3-3-5.5S2.5 8 5 6Z"));
{
  const land = P.d("M2 21.5V15c3 0 5-1 6.5-3.5s2.5-6.5 5.5-8 4.5.5 4 2.5-3 3.5-4.5 6.5-2 9-2 9Z");
  const waves = [P.d("M16 13q1.25-1.25 2.5 0t2.5 0"), P.d("M15 18q1.25-1.25 2.5 0t2.5 0"), P.d("M3 7q1.25-1.25 2.5 0t2.5 0")];
  solidDef("peninsula", "半岛", ["promontory", "headland", "伸入海中的陆地"], land, [], waves);
}
{
  const land = P.d("M2 3.5h12l-1.5 3 1 3.5-2 4-2.5 1.5L2 20.5Z");
  const waves = [P.d("M14 15q1.25-1.25 2.5 0t2.5 0 2.5 0"), P.d("M11 19.5q1.25-1.25 2.5 0t2.5 0 2.5 0 2.5 0")];
  solidDef("cape", "海角", ["headland point", "promontory point", "岬角"], land, [], waves);
}
{
  const land = P.d("M6 2.5h12a2 2 0 0 1 2 2V8c0 1.5-4.5 2.5-4.5 4s4.5 2.5 4.5 4v3.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V16c0-1.5 4.5-2.5 4.5-4S4 9.5 4 8V4.5a2 2 0 0 1 2-2Z");
  const waves = [P.d("M1.5 12q1-1 2 0t2 0"), P.d("M18.5 12q1-1 2 0t2 0")];
  solidDef("isthmus", "地峡", ["land bridge", "narrow land", "陆桥"], land, [], waves);
}
{
  const boundary = rp([[4, 4], [11, 2.5], [19, 4.5], [21.5, 11], [18, 18.5], [12, 21.5], [5.5, 18], [2.5, 11]], 2);
  const river = [P.line(12, 21.5, 12, 12), P.line(12, 12, 7, 7), P.line(12, 12, 17, 7.5), P.line(12, 15.5, 17.5, 13.5)];
  mk("river-basin", tags("river basin", "盆地", "basin", "drainage basin", "watershed", "流域"), [boundary, ...river], {
    fill: (h) => h.sub(h.union(h.area(boundary), h.band(boundary, 2.5)), bands(h, river, 1.5)),
    sec: (h) => h.area(boundary),
  });
}
{
  const trunk = P.d("M12 2.5v8");
  const branches = [P.d("M12 10.5c-1 3-4 5-7 9.5"), P.d("M12 10.5c0 3.5-.5 6 0 9.5"), P.d("M12 10.5c1 3 4 5 7 9.5")];
  const coast = P.line(2, 21.5, 22, 21.5);
  lineDef("delta", "三角洲", ["river delta", "estuary fan", "冲积三角洲"], [trunk, ...branches, coast], (h) => h.areaD("M12 10.5 5 20h14Z"));
}
{
  const cliff = P.d("M2 3.5h9.5v4l-1 3 1.5 3-1 3 1 4");
  const waves = [P.d("M14 15q1.25-1.25 2.5 0t2.5 0 2.5 0"), P.d("M14 19.5q1.25-1.25 2.5 0t2.5 0 2.5 0")];
  mk("cliff", tags("cliff", "悬崖", "precipice", "sea cliff", "峭壁"), [cliff, ...waves], {
    fill: (h) => h.union(h.union(h.areaD("M2 3.5h9.5v4l-1 3 1.5 3-1 3 1 4H2Z"), h.band(cliff, 2.5)), bands(h, waves, 2.5)),
    sec: (h) => h.areaD("M2 3.5h9.5v4l-1 3 1.5 3-1 3 1 4H2Z"),
  });
}
solidDef("natural-arch", "拱石", ["rock arch", "stone arch", "天然石拱"], P.d("M2.5 20.5V11c0-4.5 4-7.5 9.5-7.5s9.5 3 9.5 7.5v9.5H16v-6a4 4 0 0 0-8 0v6Z"));
{
  const ground = [P.line(2, 9, 6.5, 9), P.line(17.5, 9, 22, 9)];
  const mouth = P.d("M6.5 9c0-1 2.5-2 5.5-2s5.5 1 5.5 2-2.5 2-5.5 2-5.5-1-5.5-2Z");
  const shaft = P.d("M7 10c.5 5 2 10.5 5 10.5s4.5-5.5 5-10.5");
  lineDef("sinkhole", "天坑", ["doline", "collapse pit", "落水洞"], [...ground, mouth, shaft], (h) => h.areaD("M7 10c.5 5 2 10.5 5 10.5s4.5-5.5 5-10.5Z"));
}
{
  const dunes = [P.d("M2 16c3-5 6-6.5 9-6.5s5 2 6.5 4"), P.d("M7 20.5c3-4 6-5.5 9-5.5s4.5 2.5 6 5.5")];
  lineDef("sand-dune", "沙丘", ["dune", "sand hill", "沙山"], [...dunes, GROUND], (h) => h.areaD("M7 20.5c3-4 6-5.5 9-5.5s4.5 2.5 6 5.5Z"));
}
{
  const trunk = P.d("M9 16c0-3 .5-5.5 2-8");
  const fronds = [P.d("M11 8c-2-2-4.5-2.25-7-1"), P.d("M11 8c.25-2.5 1.75-4.25 4.25-5"), P.d("M11 8c2.25-.5 4.5 0 6 1.75")];
  const pond = P.d("M7 18c0-1.25 3-2 7-2s7 .75 7 2-3 2.5-7 2.5-7-1.25-7-2.5Z");
  const sand = P.line(2, 20.5, 5, 20.5);
  mk("oasis", tags("oasis", "绿洲", "desert oasis", "spring in desert", "沙漠绿洲"), [trunk, ...fronds, pond, sand], {
    fill: (h) => h.union(bands(h, [trunk, ...fronds, sand], 2.5), h.union(h.area(pond), h.band(pond, 2.5))),
    sec: (h) => h.area(pond),
  });
}
{
  const block = P.rect(2.5, 4, 19, 16.5, 2);
  const layers = [P.d("M2.5 8.5c4 1 8 -1 12 0s5 .5 7 0"), P.d("M2.5 13c4-1 8 1 12 0s5-.5 7 0"), P.d("M2.5 17c4 1 8-1 12 0s5 .5 7 0")];
  mk("rock-strata", tags("rock strata", "地层", "rock layers", "sedimentary layers", "岩层"), [block, ...layers], {
    fill: (h) => h.sub(h.rrect(1.25, 2.75, 21.5, 19, 3.25), bands(h, layers, 1.5)),
    sec: (h) => h.rrect(2.5, 4, 19, 16.5, 2),
  });
}
{
  const line = P.line(2, 15, 22, 15);
  const hills = P.d("M3 15l3-3 2.5 2 3-3.5 3.5 4.5");
  const sky = [P.line(5, 6, 9, 6), P.line(13, 8, 19, 8)];
  const ground = [P.line(6, 19, 18, 19)];
  lineDef("horizon", "地平线", ["skyline", "horizon line", "天际线"], [line, hills, ...sky, ...ground], (h) => h.rrect(2, 15, 20, 4, 0));
}

// ======================================================================
// 03. Mountains & highlands
// ======================================================================
alias("plateau", "mesa");

{
  const range = P.d("M2 20.5 7 11l3 4 4.5-9.5 7.5 15");
  const snow = P.d("M12.5 9.75 14.5 11l2-1.25");
  lineDef("mountain-range", "山脉", ["mountains", "range", "群山"], [range, snow, GROUND], (h) => h.areaD("M2 20.5 7 11l3 4 4.5-9.5 7.5 15Z"));
}
{
  const peak = rp([[2.5, 20.5], [12, 4], [21.5, 20.5]], 1);
  const cap = P.d("M8.25 11 10 12.5l2-1.5 2 1.5 1.75-1.5");
  solidDef("snow-mountain", "雪山", ["snow capped mountain", "snowy peak", "雪峰"], peak, [cap]);
}
{
  const cone = P.d("M2.5 20.5 8.5 10h7l6 10.5Z");
  const crater = P.line(8.5, 10, 15.5, 10);
  const smoke = [P.d("M10 7c-1-1.5 1-2.5 0-4"), P.d("M14 7c-1-1.5 1-2.5 0-4")];
  mk("volcano", tags("volcano", "火山", "volcanic mountain", "crater", "火山口"), [cone, crater, ...smoke], {
    fill: (h) => h.union(h.union(h.areaD("M2.5 20.5 8.5 10h7l6 10.5Z"), h.band(cone, 2.5)), bands(h, smoke, 2.5)),
    sec: (h) => h.areaD("M2.5 20.5 8.5 10h7l6 10.5Z"),
  });
}
solidDef("plateau", "高原", ["tableland", "mesa", "highland plateau", "台地"], P.d("M2 20.5 6 9.5h12l4 11Z"), [P.line(7, 13, 17, 13)]);
{
  const sides = P.d("M2 5.5c2.5 4 4.5 9 7.5 13 1.25 1.5 3.75 1.5 5 0 3-4 5-9 7.5-13");
  const river = P.d("M10.5 17q.75-.75 1.5 0t1.5 0");
  lineDef("valley", "山谷", ["dale", "vale", "谷地"], [sides, river], (h) => h.areaD("M2 5.5c2.5 4 4.5 9 7.5 13 1.25 1.5 3.75 1.5 5 0 3-4 5-9 7.5-13Z"));
}
{
  const peaks = P.d("M2 18 7 6l4 8.5h2L17 6l5 12");
  const path = [P.dot(12, 17, 0.35), P.dot(12, 20, 0.35)];
  lineDef("mountain-pass", "山口", ["col", "saddle", "pass", "垭口"], [peaks, ...path], (h) => h.areaD("M2 18 7 6l4 8.5h2L17 6l5 12Z"));
}
lineDef("ridge", "山脊", ["ridgeline", "crest", "岭"], [P.d("M2 16 6 11l2.5 2L12 7l3 4 2.5-2 4.5 7"), GROUND], (h) => h.areaD("M2 16 6 11l2.5 2L12 7l3 4 2.5-2 4.5 7v4.5H2Z"));
{
  const slope = P.d("M2.5 20.5 21.5 5.5v15Z");
  const arrow = [P.line(8, 11.5, 13, 7.5), P.poly([[10.5, 7.25], [13, 7.5], [12.5, 10]])];
  mk("slope", tags("slope", "山坡", "incline", "gradient", "坡度"), [slope, ...arrow], {
    fill: (h) => h.union(h.union(h.area(slope), h.band(slope, 2.5)), bands(h, arrow, 2.25)),
    sec: (h) => h.area(slope),
  });
}
solidDef("rocky-mountain", "石山", ["rocky peak", "crag", "岩山"], rp([[2, 20.5], [6.5, 12], [8.5, 13.5], [12, 4], [15, 10], [17, 9], [22, 20.5]], 0.75), [P.line(12, 8, 10.5, 12.5), P.line(16, 12, 15, 15)]);
{
  const peak = rp([[2, 20.5], [9, 4], [15, 4], [22, 20.5]], 1);
  const bowl = P.d("M9 8c.75 4.5 1.75 7 3 7s2.25-2.5 3-7");
  const ice = P.line(10.75, 12.5, 13.25, 12.5);
  solidDef("cirque", "冰斗", ["corrie", "glacial bowl", "围谷"], peak, [bowl, ice]);
}

// ======================================================================
// 04. Plains, hills & canyons
// ======================================================================
alias("canyon", "gorge");

{
  const lines = [P.line(2, 13, 22, 13), P.line(4, 17, 20, 17), P.line(7, 20.5, 17, 20.5)];
  const grass = [P.d("M6 13v-2.5"), P.d("M12 13v-3"), P.d("M18 13v-2.5")];
  lineDef("plain", "平原", ["flatland", "lowland", "平地"], [...lines, ...grass], (h) => h.areaD("M2 13h20l-2 4H4Z"));
}
{
  const hills = [P.d("M2 20.5c2-5 4.5-7.5 7-7.5s5 2.5 7 7.5"), P.d("M11 15c2-3.5 4-5 6-5s3.5 1.75 5 5")];
  lineDef("hills", "丘陵", ["rolling hills", "hillside", "小山"], [...hills, GROUND], (h) => h.areaD("M2 20.5c2-5 4.5-7.5 7-7.5s5 2.5 7 7.5Z"));
}
solidDef("butte", "平顶山", ["isolated hill", "flat top hill", "孤峰"], P.d("M5 20.5 8 7h8l3 13.5Z"), [P.line(9, 11, 15, 11)], [P.line(2, 20.5, 22, 20.5)]);
lineDef("terraced-hills", "梯田", ["terraces", "rice terraces", "梯级坡地"], [P.d("M2 20.5h5v-4h4v-4h4V8.5h4V5h3"), P.d("M2 20.5h20")], (h) => h.areaD("M2 20.5h5v-4h4v-4h4V8.5h4V5h3v15.5Z"));
{
  const apex = P.circle(12, 4.5, 1.5);
  const rays = [P.line(11, 6, 3.5, 19.5), P.line(12, 6, 12, 20.5), P.line(13, 6, 20.5, 19.5), P.line(11.5, 6, 7.5, 20.25), P.line(12.5, 6, 16.5, 20.25)];
  const arc = P.d("M3 19.5c3 1.25 15 1.25 18 0");
  lineDef("alluvial-fan", "冲积扇", ["outwash fan", "debris fan", "洪积扇"], [apex, ...rays, arc], (h) => h.areaD("M12 6 3.5 19.5c3 1.25 14 1.25 17 0Z"), 2);
}
{
  const ground = P.d("M2 9h4c1.5 0 2 7 6 7s4.5-7 6-7h4");
  const arrow = [P.line(12, 3, 12, 10), P.poly([[9.75, 7.75], [12, 10], [14.25, 7.75]])];
  lineDef("depression-land", "洼地", ["depression", "low ground", "lowland basin", "凹地"], [ground, ...arrow, GROUND], (h) => h.areaD("M6 9c1.5 0 2 7 6 7s4.5-7 6-7v11.5H6Z"));
}
{
  const grass = [P.d("M3 20.5c0-3 1-5 2.5-6.5"), P.d("M6 20.5c0-3.5-1-5.5-2.5-7"), P.d("M17 20.5c0-3 1-5 2.5-6.5"), P.d("M20 20.5c0-3.5-1-5.5-2.5-7")];
  const flower = [P.circle(12, 9, 2.25), P.line(12, 11.25, 12, 20.5), P.d("M12 16.5c1.5-1.5 3-1.75 4-1.5")];
  mk("meadow", tags("meadow", "草甸", "grassland flowers", "field", "草地"), [...grass, ...flower, GROUND], {
    fill: (h) => h.union(bands(h, [...grass, flower[1], flower[2], GROUND], 2.5), h.disc(12, 9, 3.5)),
    sec: (h) => h.disc(12, 9, 2.25),
  });
}

module.exports = { defs, aliases };
