// Set 119: Sports — Weather & Conditions, Sports Media, Live & Broadcast, Community & Fans,
// Ticketing & Entry, Sports Commerce, Sports Travel, Safety & Protection, Sports Status
// (sports-icon-library §82–§90).
// Variants reuse their base with a badge or a local glyph; synonyms are aliases.
const fs = require("node:fs");
const path = require("node:path");
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");

const SPORTS = ["sports"];

// Existing icons by name: the core file plus the system (<100) and media (100–109) sets.
const lookup = new Map();
for (const file of [
  "../icons.cjs",
  ...fs
    .readdirSync(__dirname)
    .filter((f) => /^\d+-/.test(f) && parseInt(f, 10) < 110)
    .map((f) => `./${f}`),
]) {
  const mod = require(path.resolve(__dirname, file));
  for (const def of Array.isArray(mod) ? mod : mod.defs) lookup.set(def.name, def);
}
const base = (name) => {
  const def = lookup.get(name);
  if (!def) throw new Error(`missing base ${name}`);
  return def;
};

const defs = [];
/** Sports icons never inherit a base's categories or its aliases. */
const add = (def) => {
  const { aliases: _aliases, ...rest } = def;
  const full = { ...rest, categories: SPORTS };
  defs.push(full);
  return full;
};

// ---------- geometry helpers ----------
const bands = (h, prims, w) => (prims.length ? h.union(prims.map((p) => h.band(p, w))) : null);
/** Solid silhouette of a closed stroke primitive (area grown by half the stroke). */
const grow = (h, p, g = 1) => {
  switch (p.t) {
    case "rect":
      return h.rrect(p.x - g, p.y - g, p.w + 2 * g, p.h + 2 * g, p.r + g);
    case "circle":
      return h.disc(p.cx, p.cy, p.r + g);
    case "poly":
      return h.union(h.area(p), h.band({ ...p, closed: true }, 2 * g));
    default:
      return h.union(h.area(p), h.band(p, 2 * g));
  }
};
/** Transform path data (scale / rotate about c, then translate). */
function tf(d, { s = 1, rot = 0, dx = 0, dy = 0, c = [12, 12] } = {}) {
  const p = H.paper.PathItem.create(d);
  if (s !== 1) p.scale(s, H.pt(...c));
  if (rot) p.rotate(rot, H.pt(...c));
  if (dx || dy) p.translate(H.pt(dx, dy));
  const out = p.getPathData(null, 2);
  p.remove();
  return out;
}
const rectD = (x, y, w, hh, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${hh - 2 * r}a${r} ${r} 0 0 1-${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1-${r}-${r}v-${hh - 2 * r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
/** Ticket outline with a half-round notch in the middle of each short side. */
const ticketD = (x, y, w, hh, r = 2, n = 2) => {
  const v = hh / 2 - r - n;
  return `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${v}a${n} ${n} 0 0 0 0 ${2 * n}v${v}a${r} ${r} 0 0 1-${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1-${r}-${r}v-${v}a${n} ${n} 0 0 0 0-${2 * n}v-${v}a${r} ${r} 0 0 1 ${r}-${r}Z`;
};
const waveD = (x0, x1, y, a, n) => {
  const w = (x1 - x0) / (2 * n);
  let d = `M${x0} ${y}Q${x0 + w / 2} ${y - a} ${x0 + w} ${y}`;
  for (let i = 2; i <= 2 * n; i++) d += `T${x0 + i * w} ${y}`;
  return d;
};
const heartD = (cx, cy, s) =>
  `M${cx} ${cy + 2.4 * s}s${-3.5 * s}-${2 * s}-${3.5 * s}-${4.5 * s}a${1.75 * s} ${1.75 * s} 0 0 1 ${3.5 * s}-${0.9 * s} ${1.75 * s} ${1.75 * s} 0 0 1 ${3.5 * s} ${0.9 * s}c0 ${2.5 * s}-${3.5 * s} ${4.5 * s}-${3.5 * s} ${4.5 * s}Z`;
const starPts = (cx, cy, ro, ri, n = 5) =>
  Array.from({ length: 2 * n }, (_, i) => {
    const r = i % 2 === 0 ? ro : ri;
    const a = ((-90 + (i * 180) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });

/** Soccer ball: ring + center pentagon (+ spokes when large). */
function ball(cx, cy, r) {
  const big = r >= 6.5;
  const pr = big ? r * 0.36 : Math.max(0.6, r * 0.36 - 0.35);
  const pts = Array.from({ length: 5 }, (_, i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    return [cx + pr * Math.cos(a), cy + pr * Math.sin(a)];
  });
  const ring = P.circle(cx, cy, r);
  const pent = P.d(rpolyD(pts, big ? 0.4 : 0.2));
  const spokes = big
    ? pts.map(([x, y]) => {
        const dx = x - cx;
        const dy = y - cy;
        const l = Math.hypot(dx, dy);
        return P.line(x + (dx / l) * 0.2, y + (dy / l) * 0.2, cx + (dx / l) * r, cy + (dy / l) * r);
      })
    : [];
  return {
    ring,
    pent,
    stroke: [ring, pent, ...spokes],
    /** Solid ball with the pattern cut in. */
    fill: (h, g = 1) => h.sub(h.disc(cx, cy, r + g), h.band(pent, big ? 1.5 : 1.25), bands(h, spokes, 1.5)),
    disc: (h, g = 0) => h.disc(cx, cy, r + g),
  };
}

/** Generic def: closed `solid` outlines (filled), `knock` details cut from them, open `lines` added. */
function mk(name, tags, { solid = [], knock = [], lines = [], knockW = 1.6, lineW = 2.75, sec, extra, cut }) {
  return {
    name,
    tags,
    stroke: [...solid, ...knock, ...lines],
    fill: (h) => {
      const body = solid.length ? h.sub(h.union(solid.map((p) => grow(h, p))), bands(h, knock, knockW), cut?.(h)) : null;
      return h.union(body, bands(h, lines, lineW), extra?.(h));
    },
    secondary: sec ?? ((h) => (solid.length ? h.union(solid.map((p) => h.area(p))) : h.disc(12, 12, 6))),
  };
}

/** Like withBadge, for a local glyph drawn around (18, 18). */
function withGlyph(def, glyph, overrides) {
  const strokes = glyph.stroke ?? glyph;
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(def.stroke, knock), ...strokes];
  knock.remove();
  return {
    ...def,
    ...overrides,
    stroke,
    // Plain arrays inherit Array.prototype.fill, so only object glyphs carry a custom fill.
    fill: (h) => h.union(h.sub(def.fill(h), h.disc(18, 18, 6)), !Array.isArray(glyph) && glyph.fill ? glyph.fill(h) : bands(h, strokes, 2.5)),
    secondary: (h) => h.sub(def.secondary(h), h.disc(18, 18, 5.5)),
  };
}

// ---------- badge-zone glyphs ----------
const smallBall = ball(18, 18, 3.4);
const planeOutline = [[12, 2.5], [13.5, 4.75], [13.5, 9.5], [21, 13.5], [21, 15.75], [13.5, 13.75], [13.5, 18], [16.5, 20], [16.5, 21.75], [12, 20.75], [7.5, 21.75], [7.5, 20], [10.5, 18], [10.5, 13.75], [3, 15.75], [3, 13.5], [10.5, 9.5], [10.5, 4.75]];
const planeD = tf(rpolyD(planeOutline, 0.8), { rot: 45 });
const G = {
  ball: { stroke: smallBall.stroke, fill: (h) => smallBall.fill(h, 1.25) },
  play: [P.d(rpolyD([[15.75, 14.75], [21, 18], [15.75, 21.25]], 0.75))],
  eye: [P.d("M14.25 18s1.4-2.75 3.75-2.75 3.75 2.75 3.75 2.75-1.4 2.75-3.75 2.75-3.75-2.75-3.75-2.75Z"), P.dot(18, 18)],
  history: [P.d("M14.75 18a3.25 3.25 0 1 0 1.05-2.4"), P.poly([[15.25, 13.75], [15.6, 15.75], [17.6, 15.5]])],
  bars: [P.line(15, 21, 15, 18.5), P.line(18, 21, 18, 15), P.line(21, 21, 21, 17)],
  gauge: [P.d("M14.25 20.5a3.75 3.75 0 0 1 7.5 0"), P.line(18, 20.5, 19.75, 17.75)],
  drop: [P.d("M18 14.25s-3 3.25-3 5.25a3 3 0 0 0 6 0c0-2-3-5.25-3-5.25Z")],
  sun: [
    P.circle(18, 18, 1.75),
    ...Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return P.dot(18 + 4 * Math.cos(a), 18 + 4 * Math.sin(a), 0.1);
    }),
  ],
  bag: [P.rect(15, 16.5, 6, 4.75, 1), P.d("M16.5 16.5v-.5a1.5 1.5 0 0 1 3 0v.5")],
  tag: [P.d(rpolyD([[14.75, 15.25], [18.75, 15.25], [21.5, 18], [18.75, 20.75], [14.75, 20.75]], 0.6)), P.dot(17, 18, 0.1)],
  refund: [P.d("M21 21v-1.25A2.75 2.75 0 0 0 18.25 17H15.5"), P.poly([[17.5, 15], [15.5, 17], [17.5, 19]])],
  plane: { stroke: [P.d(tf(planeD, { s: 0.36, dx: 6, dy: 6 }))], fill: (h) => grow(h, P.d(tf(planeD, { s: 0.36, dx: 6, dy: 6 })), 1.25) },
  stadium: [P.d("M14.25 18a3.75 2.6 0 1 0 7.5 0a3.75 2.6 0 1 0-7.5 0Z"), P.line(16.75, 18, 19.25, 18)],
};

// =====================================================================
// §82 Weather & Conditions
// =====================================================================
const rays = (cx, cy, r1, r2, n = 8) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((i * 360) / n) * (Math.PI / 180);
    return P.line(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), cx + r2 * Math.cos(a), cy + r2 * Math.sin(a));
  });
const sunny = add(
  mk("sunny", ["sunny", "sun", "clear sky", "fine weather", "晴天", "晴朗", "太阳"], {
    solid: [P.circle(12, 12, 4)],
    lines: rays(12, 12, 7, 9.25),
  }),
);

// Base cloud: x 3.3..21.25, y 3.1..16.
const CLOUD = "M7 16h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 6.6 9.1 3.5 3.5 0 0 0 7 16Z";
const topCloud = P.d(tf(CLOUD, { s: 0.85, c: [12, 3], dx: 0.25, dy: 0 }));
{
  const front = P.d(tf(CLOUD, { s: 0.85, c: [12, 16], dx: -1, dy: 4.5 }));
  const backFull = P.d(tf(CLOUD, { s: 0.62, c: [21.5, 3], dx: 0.25, dy: 0.25 }));
  const knock = H.union(H.area(front), H.band(front, 4.5));
  const back = clipPrims([backFull], knock);
  knock.remove();
  add({
    name: "cloudy",
    tags: ["cloudy", "clouds", "overcast", "多云", "阴天", "云"],
    stroke: [front, ...back],
    fill: (h) => h.union(grow(h, front), h.sub(grow(h, backFull), h.union(h.area(front), h.band(front, 5)))),
    secondary: (h) => h.area(front),
  });
}
{
  const drops = [P.line(8.5, 17, 7.75, 19), P.line(12.5, 17, 11.75, 19), P.line(16.5, 17, 15.75, 19)];
  add(mk("rain", ["rain", "rainy", "shower", "下雨", "雨天", "小雨"], { solid: [topCloud], lines: drops }));
  const heavy = [P.line(7, 16.75, 5.5, 21.25), P.line(10.5, 16.75, 9, 21.25), P.line(14, 16.75, 12.5, 21.25), P.line(17.5, 16.75, 16, 21.25)];
  add(mk("heavy-rain", ["heavy rain", "downpour", "rainstorm", "大雨", "暴雨", "强降雨"], { solid: [topCloud], lines: heavy }));
}
// Snowflake
const flake = (cx, cy, r, v) => {
  const out = [];
  for (let i = 0; i < 3; i++) {
    const a = ((90 + i * 60) * Math.PI) / 180;
    out.push(P.line(cx - r * Math.cos(a), cy - r * Math.sin(a), cx + r * Math.cos(a), cy + r * Math.sin(a)));
  }
  if (v)
    for (let i = 0; i < 6; i++) {
      const a = ((90 + i * 60) * Math.PI) / 180;
      const tx = cx + (r - v * 1.6) * Math.cos(a);
      const ty = cy + (r - v * 1.6) * Math.sin(a);
      const e1 = a + (Math.PI / 180) * 135;
      const e2 = a - (Math.PI / 180) * 135;
      out.push(P.poly([[tx + v * Math.cos(e1) * -1, ty + v * Math.sin(e1) * -1], [tx, ty], [tx + v * Math.cos(e2) * -1, ty + v * Math.sin(e2) * -1]]));
    }
  return out;
};
add(mk("snow", ["snow", "snowy", "snowflake", "下雪", "雪天", "雪花"], { lines: flake(12, 12, 9.25, 2.4), sec: (h) => h.disc(12, 12, 5) }));
{
  const lines = [P.d("M3 7.5h11a2.5 2.5 0 1 0-2.5-2.5"), P.d("M3 12h15a2.5 2.5 0 1 1-2.5 2.5"), P.d("M3 16.5h6.5a2 2 0 1 1-2 2")];
  add(mk("wind", ["wind", "windy", "breeze", "gust", "风", "大风", "风力"], { lines, sec: (h) => h.union(h.disc(14, 5, 2.5), h.disc(18, 14.5, 2.5), h.disc(9.5, 18.5, 2)) }));
}
// Thermometer at x=7.5
const thermo = (cx, top, bulbY) => P.d(`M${cx - 2} ${bulbY - 3.46}V${top + 2}a2 2 0 0 1 4 0v${bulbY - 3.46 - top - 2}a4 4 0 1 1-4 0Z`);
{
  const tube = thermo(7.5, 3, 17);
  const level = P.line(7.5, 17, 7.5, 14.5);
  add(
    mk("cold", ["cold", "freezing", "low temperature", "寒冷", "低温", "冰冻"], {
      solid: [tube],
      knock: [level],
      lines: flake(17, 8, 4.25, 0),
      knockW: 1.5,
    }),
  );
  const tube2 = thermo(7.5, 2.5, 15.5);
  const level2 = P.line(7.5, 15.5, 7.5, 10);
  add(
    mk("water-temperature", ["water temperature", "pool temperature", "水温", "泳池水温"], {
      solid: [tube2],
      knock: [level2],
      lines: [P.d(waveD(13, 21.5, 15, 1.4, 2)), P.d(waveD(3, 21.5, 20.5, 1.4, 4))],
      knockW: 1.5,
    }),
  );
}
{
  const drop = P.d("M12 2.75s-6.75 7-6.75 11.75a6.75 6.75 0 0 0 13.5 0C18.75 9.75 12 2.75 12 2.75Z");
  const pct = [P.line(14.25, 12.75, 9.75, 18.25), P.dot(9.75, 13.25, 0.35), P.dot(14.25, 17.75, 0.35)];
  add(mk("humidity", ["humidity", "humid", "moisture", "湿度", "潮湿", "相对湿度"], { solid: [drop], knock: pct, knockW: 1.5 }));
}
{
  const eye = P.d("M3 9.5c2-3.6 5.2-5.75 9-5.75s7 2.15 9 5.75c-2 3.6-5.2 5.75-9 5.75S5 13.1 3 9.5Z");
  const pupil = P.circle(12, 9.5, 2.25);
  const haze = [P.line(3.5, 19.5, 9.5, 19.5), P.line(13, 19.5, 20.5, 19.5)];
  add(
    mk("visibility", ["visibility", "fog", "mist", "haze", "能见度", "雾", "视野"], {
      solid: [eye],
      knock: [pupil],
      lines: haze,
      cut: (h) => h.disc(12, 9.5, 1.25),
      sec: (h) => h.area(eye),
    }),
  );
}
{
  const leaf = P.d("M21 3c-7 0-10.5 3-10.5 7.75 0 1.25.4 2.1.85 2.6.5.45 1.35.9 2.6.9C18.7 14.25 21 10.75 21 3Z");
  const vein = P.line(11.75, 13.25, 16.75, 8);
  const wind = [P.line(3, 16.5, 9.5, 16.5), P.d("M3 20.5h13a1.75 1.75 0 1 0-1.75-1.75")];
  add(mk("air-quality", ["air quality", "aqi", "clean air", "pollution", "空气质量", "空气指数", "清新空气"], { solid: [leaf], knock: [vein], lines: wind, knockW: 1.4 }));
}
const vArrow = (x, y1, y2) => [P.line(x, y1, x, y2), P.poly([[x - 2.25, y1 + 2.25], [x, y1], [x + 2.25, y1 + 2.25]]), P.poly([[x - 2.25, y2 - 2.25], [x, y2], [x + 2.25, y2 - 2.25]])];
add(
  mk("wave-height", ["wave height", "surf", "swell", "浪高", "海浪", "波浪高度"], {
    lines: [...vArrow(12, 2.75, 12), P.d(waveD(2.5, 21.5, 16, 1.6, 3)), P.d(waveD(2.5, 21.5, 20.5, 1.6, 3))],
    sec: (h) => h.rrect(3, 16, 18, 5, 2),
  }),
);
{
  const ruler = P.rect(3.5, 3, 4.5, 18, 1.25);
  const ticks = [P.line(3.5, 7.5, 5.5, 7.5), P.line(3.5, 12, 5.5, 12), P.line(3.5, 16.5, 5.5, 16.5)];
  const drift = P.d("M8 21v-6.5c4.25-3 9-3 13 0V21Z");
  const flakes = [P.dot(14, 5, 0.5), P.dot(18.5, 7, 0.5), P.dot(13, 9.5, 0.5), P.dot(19.5, 3, 0.3)];
  add(
    mk("snow-depth", ["snow depth", "snowfall", "snowpack", "积雪深度", "雪深", "积雪"], {
      solid: [ruler, drift],
      knock: ticks,
      lines: flakes,
      knockW: 1.4,
      sec: (h) => h.area(drift),
    }),
  );
}
// Running track and pitch bases.
const track = mk("track-base", [], {
  solid: [P.rect(2.5, 5, 19, 14, 7)],
  knock: [P.rect(7, 9.5, 10, 5, 2.5)],
  cut: (h) => h.rrect(7.75, 10.25, 8.5, 3.5, 1.75),
  knockW: 1.5,
});
// The track is two lanes: the inner oval is a hole, the band between is the track.
track.fill = (h) => h.sub(h.rrect(1.5, 4, 21, 16, 8), h.rrect(5.5, 8, 13, 8, 4), h.band(P.rect(4.75, 7.25, 14.5, 9.5, 4.75), 0.9));
track.stroke = [P.rect(2.5, 5, 19, 14, 7), P.rect(7, 9.5, 10, 5, 2.5)];
track.secondary = (h) => h.sub(h.rrect(2.5, 5, 19, 14, 7), h.rrect(7, 9.5, 10, 5, 2.5));
add(withGlyph(track, G.gauge, { name: "track-condition", tags: ["track condition", "track surface", "running track", "跑道状况", "赛道状况", "跑道"] }));
const field = mk("field-base", [], {
  solid: [P.rect(2.5, 4.5, 19, 15, 2)],
  knock: [P.line(12, 4.5, 12, 19.5), P.circle(12, 12, 2.75), P.poly([[2.5, 8.5], [5.5, 8.5], [5.5, 15.5], [2.5, 15.5]]), P.poly([[21.5, 8.5], [18.5, 8.5], [18.5, 15.5], [21.5, 15.5]])],
  knockW: 1.4,
});
add(withGlyph(field, G.gauge, { name: "field-condition", tags: ["field condition", "pitch condition", "playing surface", "场地状况", "球场状况", "草皮状况"] }));
add(withGlyph(field, G.drop, { name: "wet-field", tags: ["wet field", "wet pitch", "waterlogged", "湿滑场地", "积水场地", "湿场"] }));
add(withGlyph(field, G.sun, { name: "dry-field", tags: ["dry field", "dry pitch", "firm ground", "干燥场地", "干场", "硬地"] }));
{
  const dome = P.d("M3.5 20.5v-9a8.5 8.5 0 0 1 17 0v9");
  const floor = P.line(2.5, 20.5, 21.5, 20.5);
  const b = [P.circle(12, 15, 3.5), P.line(12, 11.5, 12, 18.5), P.line(8.5, 15, 15.5, 15)];
  add({
    name: "indoor",
    tags: ["indoor", "indoor arena", "gym", "hall", "室内", "室内场馆", "体育馆"],
    stroke: [dome, floor, ...b],
    fill: (h) =>
      h.union(
        h.sub(h.union(h.area(P.d("M3.5 20.5v-9a8.5 8.5 0 0 1 17 0v9Z")), h.band(dome, 2.75), h.band(floor, 2.75)), h.disc(12, 15, 5.25)),
        h.sub(h.disc(12, 15, 4.25), bands(h, b.slice(1), 1.25)),
      ),
    secondary: (h) => h.area(P.d("M3.5 20.5v-9a8.5 8.5 0 0 1 17 0v9Z")),
  });
}

// =====================================================================
// §83 Sports Media
// =====================================================================
const bigBall = ball(12, 12, 9);
const ballDef = { name: "ball-base", tags: [], stroke: bigBall.stroke, fill: (h) => bigBall.fill(h), secondary: (h) => bigBall.disc(h) };
add(withGlyph(ballDef, G.play, { name: "sports-media", tags: ["sports media", "sports content", "sports video", "体育媒体", "体育内容", "体育视频"] }));
const video = base("video");
add(withGlyph(video, G.eye, { name: "match-preview", tags: ["match preview", "game preview", "pre-match", "赛前前瞻", "比赛预告", "前瞻"] }));
add(withGlyph(video, G.history, { name: "match-recap", tags: ["match recap", "game recap", "summary", "赛后回顾", "比赛回顾", "集锦回顾"] }));
add(withGlyph(video, G.bars, { name: "analysis-video", tags: ["analysis video", "video analysis", "tactics video", "分析视频", "战术分析", "视频分析"] }));
{
  const camera = base("camera");
  const lb = ball(12, 13, 4);
  add({
    name: "sports-photo",
    tags: ["sports photo", "sports photography", "action shot", "体育照片", "体育摄影", "比赛照片"],
    stroke: [camera.stroke[0], ...lb.stroke],
    fill: (h) => h.union(h.sub(grow(h, camera.stroke[0]), h.disc(12, 13, 5.75)), lb.fill(h)),
    secondary: (h) => h.area(camera.stroke[0]),
  });
}
{
  const dashes = Array.from({ length: 12 }, (_, i) => {
    const a = ((i * 30 - 90) * Math.PI) / 180;
    const da = (9 * Math.PI) / 180;
    return P.line(12 + 9 * Math.cos(a - da), 12 + 9 * Math.sin(a - da), 12 + 9 * Math.cos(a + da), 12 + 9 * Math.sin(a + da));
  });
  const tri = P.d(rpolyD([[9.75, 8], [16.25, 12], [9.75, 16]], 0.9));
  add(
    mk("slow-motion", ["slow motion", "slow-mo", "slow playback", "慢动作", "慢镜头", "慢放"], {
      solid: [tri],
      lines: dashes,
      lineW: 2.6,
      sec: (h) => h.disc(12, 12, 8),
    }),
  );
}
const commentary = mk("commentary", ["commentary", "match commentary", "commentate", "解说", "赛事解说", "评述"], {
  solid: [P.d("M4.5 3h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9.25l-4.5 3.75V17H4.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z")],
  knock: [P.rect(10.5, 5.75, 3, 5.25, 1.5), P.d("M8.5 9.5a3.5 3.5 0 0 0 7 0"), P.line(12, 13, 12, 14.5)],
  knockW: 1.5,
});
add(commentary);
const magazine = add(
  (() => {
    const mb = ball(12, 14, 4);
    return {
      name: "sports-magazine",
      tags: ["sports magazine", "magazine", "periodical", "体育杂志", "杂志", "期刊"],
      stroke: [P.rect(4.5, 2.5, 15, 19, 2), P.line(8, 6.25, 16, 6.25), ...mb.stroke],
      fill: (h) => h.union(h.sub(h.rrect(3.5, 1.5, 17, 21, 3), h.band(P.line(8, 6.25, 16, 6.25), 1.5), h.disc(12, 14, 5.75)), mb.fill(h)),
      secondary: (h) => h.rrect(4.5, 2.5, 15, 19, 2),
    };
  })(),
);
add(withBadge(magazine, "edit", { name: "sports-blog", tags: ["sports blog", "blog", "column", "write", "体育博客", "博客", "专栏"] }));
add(
  mk("press-pass", ["press pass", "media pass", "accreditation", "lanyard", "记者证", "采访证", "媒体证件"], {
    solid: [P.rect(5.5, 8.5, 13, 13, 2)],
    knock: [P.line(10.5, 11.25, 13.5, 11.25), P.circle(12, 14.75, 1.6), P.d("M9.25 19.25c.4-1.3 1.5-2.1 2.75-2.1s2.35.8 2.75 2.1")],
    lines: [P.poly([[8.5, 8.5], [8.5, 7], [12, 2.5], [15.5, 7], [15.5, 8.5]])],
    knockW: 1.4,
  }),
);
{
  const body = P.rect(3, 11.5, 18, 9.5, 2.5);
  const lens = P.circle(12, 16.25, 2.5);
  const head = P.circle(12, 5.25, 2.75);
  const shoulders = P.d("M6.75 11.5c.9-1.6 2.9-2.75 5.25-2.75s4.35 1.15 5.25 2.75");
  add(
    mk("photographer", ["photographer", "cameraman", "press photographer", "摄影师", "摄影记者", "拍摄"], {
      solid: [body, head],
      knock: [lens],
      lines: [shoulders],
      knockW: 1.5,
      sec: (h) => h.rrect(3, 11.5, 18, 9.5, 2.5),
    }),
  );
}

// =====================================================================
// §84 Live & Broadcast
// =====================================================================
{
  const tv = base("tv");
  const tb = ball(12, 13.5, 4);
  add({
    name: "live-match",
    tags: ["live match", "live game", "watch live", "直播比赛", "比赛直播", "现场直播"],
    stroke: [...tv.stroke, ...tb.stroke],
    fill: (h) => h.union(h.sub(tv.fill(h), h.disc(12, 13.5, 5.75)), tb.fill(h)),
    secondary: (h) => h.rrect(2.5, 7, 19, 13, 2),
  });
}
add(
  mk("live-score", ["live score", "scoreboard", "real-time score", "实时比分", "比分直播", "记分牌"], {
    solid: [P.rect(2.5, 9.5, 19, 11, 2)],
    knock: [P.poly([[6.25, 13.5], [7.75, 12.5], [7.75, 17.5]]), P.dot(12, 13.5, 0.3), P.dot(12, 16.5, 0.3), P.rect(15.25, 12.5, 3, 5, 1.5)],
    lines: [P.dot(12, 5, 0.6), P.d("M9.5 2.5a3.5 3.5 0 0 0 0 5"), P.d("M14.5 2.5a3.5 3.5 0 0 1 0 5")],
    knockW: 1.4,
  }),
);
{
  const sb = ball(12, 12, 4.5);
  const arcs = [P.d("M5.94 8.5a7 7 0 0 0 0 7"), P.d("M3.81 6.26a10 10 0 0 0 0 11.48"), P.d("M18.06 8.5a7 7 0 0 1 0 7"), P.d("M20.19 6.26a10 10 0 0 1 0 11.48")];
  add({
    name: "sports-broadcast",
    tags: ["sports broadcast", "broadcasting", "on air", "体育转播", "赛事转播", "转播"],
    stroke: [...sb.stroke, ...arcs],
    fill: (h) => h.union(sb.fill(h), bands(h, arcs, 2.75)),
    secondary: (h) => sb.disc(h),
  });
}
add(
  mk("radio-broadcast", ["radio broadcast", "radio commentary", "sports radio", "电台转播", "广播直播", "体育电台"], {
    solid: [P.rect(3, 9, 18, 11.5, 2.5)],
    knock: [P.circle(8.5, 14.75, 2.5), P.line(14.25, 12.75, 17.75, 12.75), P.line(14.25, 16.75, 17.75, 16.75)],
    lines: [P.line(6.5, 9, 17.5, 3.25)],
    knockW: 1.5,
  }),
);
add(withBadge(commentary, "dot", { name: "commentary-live", tags: ["live commentary", "commentary live", "实时解说", "直播解说", "现场解说"] }));
add(
  mk("play-by-play", ["play by play", "live text", "match events", "timeline", "文字直播", "比赛进程", "逐场记录"], {
    solid: [P.circle(5.5, 5, 1.75), P.circle(5.5, 12, 1.75), P.circle(5.5, 19, 1.75)],
    lines: [P.line(5.5, 6.75, 5.5, 10.25), P.line(5.5, 13.75, 5.5, 17.25), P.line(10, 5, 20.5, 5), P.line(10, 12, 18, 12), P.line(10, 19, 20, 19)],
    sec: (h) => h.union(h.disc(5.5, 5, 1.75), h.disc(5.5, 12, 1.75), h.disc(5.5, 19, 1.75)),
  }),
);
{
  const fBody = P.rect(2.5, 11, 11, 8.5, 2);
  const fLens = P.d(rpolyD([[13.5, 13.75], [17.5, 11.75], [17.5, 18.75], [13.5, 16.75]], 0.6));
  const bBody = P.rect(6.5, 4, 11, 8.5, 2);
  const bLens = P.d(rpolyD([[17.5, 6.75], [21.5, 4.75], [21.5, 11.75], [17.5, 9.75]], 0.6));
  const knock = H.union(H.rrect(0.5, 9, 15, 12.5, 4), H.area(fLens), H.band(fLens, 4));
  const back = clipPrims([bBody, bLens], knock);
  knock.remove();
  add({
    name: "multi-camera",
    tags: ["multi camera", "multicam", "camera angles", "多机位", "多镜头", "多角度"],
    stroke: [fBody, fLens, ...back],
    fill: (h) =>
      h.union(grow(h, fBody), grow(h, fLens), h.sub(h.union(grow(h, bBody), grow(h, bLens)), h.rrect(0, 8.5, 16, 13.5, 4.5), h.area(fLens), h.band(fLens, 5))),
    secondary: (h) => h.union(h.area(fBody), h.area(fLens)),
  });
}
add(
  mk("replay-system", ["replay system", "video review", "var", "review monitor", "回放系统", "视频裁判", "回看"], {
    solid: [P.rect(2.5, 3, 19, 13.5, 2)],
    knock: [P.d("M8.75 9.75a3.25 3.25 0 1 0 1.05-2.4"), P.poly([[9.25, 5.5], [9.6, 7.5], [11.6, 7.25]])],
    lines: [P.line(12, 16.5, 12, 20.5), P.line(8, 20.5, 16, 20.5)],
    knockW: 1.5,
  }),
);
add(
  mk("score-overlay", ["score overlay", "score bug", "scoreboard graphic", "比分条", "比分叠加", "比分角标"], {
    solid: [P.rect(2.5, 4, 19, 16, 2.5)],
    knock: [P.rect(5.5, 7, 9, 4, 1.25), P.line(10, 7, 10, 11)],
    knockW: 1.4,
  }),
);
{
  const box = P.d("M5 19H3.5a1 1 0 0 1-1-1V9.5A1.5 1.5 0 0 1 4 8h8.5A1.5 1.5 0 0 1 14 9.5V19");
  const mid = P.line(9, 19, 15, 19);
  const cab = P.d("M14 11h3.4a1 1 0 0 1 .8.4l2.6 3.4a1 1 0 0 1 .2.6V18a1 1 0 0 1-1 1H19");
  const wheels = [P.circle(7, 19, 2), P.circle(17, 19, 2)];
  const dish = P.d("M5.75 2.25a3.25 3.25 0 0 0 4.6 4.6Z");
  const mast = P.line(8.5, 5, 8.5, 8);
  add({
    name: "broadcast-truck",
    tags: ["broadcast truck", "ob van", "outside broadcast", "satellite truck", "转播车", "直播车", "卫星车"],
    stroke: [box, mid, cab, ...wheels, dish, mast],
    fill: (h) =>
      h.union(
        h.sub(h.union(h.rrect(1.5, 7, 13.5, 13, 2.25), h.areaD("M13 10h4.4a2 2 0 0 1 1.6.8l2.6 3.4a2 2 0 0 1 .4 1.2V20H13Z")), h.disc(7, 19, 3.25), h.disc(17, 19, 3.25)),
        bands(h, wheels, 2.5),
        grow(h, dish),
        h.band(mast, 2.5),
      ),
    secondary: (h) => h.rrect(2.5, 8, 11.5, 11, 1.5),
  });
}
{
  const head = P.circle(12, 8.5, 3.25);
  const band = P.d("M6.75 9.5a5.25 5.25 0 0 1 10.5 0");
  const cups = [P.rect(5.5, 8.5, 2.5, 4, 1.25), P.rect(16, 8.5, 2.5, 4, 1.25)];
  const mic = P.d("M17.25 12.5c0 1.6-1.25 2.5-3.5 2.5");
  const shoulders = P.d("M4.5 21c.6-2.9 3.6-4.75 7.5-4.75s6.9 1.85 7.5 4.75");
  add(
    mk("commentator", ["commentator", "announcer", "caster", "headset", "解说员", "评论员", "播音员"], {
      solid: [head, ...cups],
      lines: [band, mic, shoulders],
      sec: (h) => h.disc(12, 8.5, 3.25),
    }),
  );
}

// =====================================================================
// §85 Community & Fans
// =====================================================================
add(withBadge(base("users-three"), "heart", { name: "fans", tags: ["fans", "fanbase", "supporters", "crowd", "粉丝", "球迷", "粉丝群"] }));
const shieldD = base("shield").stroke[0].d;
add(
  mk("fan-club", ["fan club", "supporters club", "club crest", "球迷会", "粉丝俱乐部", "后援会"], {
    solid: [P.d(shieldD)],
    cut: (h) => h.areaD(heartD(12, 10.6, 1.05)),
    knock: [P.d(heartD(12, 10.6, 1.05))],
    knockW: 0.01,
  }),
);
{
  const head = P.circle(12, 4.75, 2.25);
  const limbs = [P.poly([[6, 3], [8.75, 9], [12, 9.5], [15.25, 9], [18, 3]]), P.line(12, 9.5, 12, 15), P.poly([[8.25, 21], [12, 15], [15.75, 21]])];
  add(mk("cheer", ["cheer", "celebrate", "hooray", "fan cheering", "欢呼", "加油", "喝彩"], { solid: [head], lines: limbs, lineW: 3, sec: (h) => h.disc(12, 4.75, 2.25) }));
}
{
  const mitten = H.rrect(5.75, 7.5, 5.25, 12.5, 2.6);
  mitten.rotate(17, H.pt(8.4, 20));
  const leftD = mitten.getPathData(null, 2);
  mitten.remove();
  const rightD = tf(leftD, { s: 1, c: [12, 12] });
  const right = P.d(tf(rightD, {}).replace(/^/, ""));
  // mirror the left mitten for the right hand
  const m = H.paper.PathItem.create(leftD);
  m.scale(-1, 1, H.pt(12, 12));
  const rD = m.getPathData(null, 2);
  m.remove();
  void right;
  const R = P.d(rD);
  const L = P.d(leftD);
  const knock = H.union(H.areaD(rD), H.band(R, 4));
  const leftClipped = clipPrims([L], knock);
  knock.remove();
  const burst = [P.line(12, 1.75, 12, 3.5), P.line(7.5, 3, 8.4, 4.4), P.line(16.5, 3, 15.6, 4.4)];
  add({
    name: "applause",
    tags: ["applause", "clap", "clapping", "bravo", "鼓掌", "掌声", "拍手"],
    stroke: [R, ...leftClipped, ...burst],
    fill: (h) => h.union(grow(h, R), h.sub(grow(h, L), h.areaD(rD), h.band(R, 4.5)), bands(h, burst, 2.75)),
    secondary: (h) => h.union(h.areaD(rD), h.areaD(leftD)),
  });
}
{
  const head = P.circle(7.5, 8.5, 3);
  const shoulders = P.d("M2.5 20.5c.5-3.25 2.5-5.25 5-5.25s4.5 2 5 5.25");
  const waves = [P.d("M13 5.25a5 5 0 0 1 0 6.5"), P.d("M16.25 3a8.5 8.5 0 0 1 0 11")];
  const note = [P.circle(18, 19, 1.5), P.poly([[19.5, 19], [19.5, 14.75], [21.5, 15.5]])];
  add(
    mk("chant", ["chant", "sing", "fan chant", "terrace song", "助威", "合唱", "口号"], {
      solid: [head, note[0]],
      lines: [shoulders, ...waves, note[1]],
      sec: (h) => h.disc(7.5, 8.5, 3),
    }),
  );
}
{
  const canopy = P.d("M2.5 10.5 12 5l9.5 5.5c-1.6 1.3-3.2 1.3-4.75 0-1.6 1.3-3.2 1.3-4.75 0-1.6 1.3-3.2 1.3-4.75 0-1.6 1.3-3.15 1.3-4.75 0Z");
  const poles = [P.line(4, 12, 4, 21), P.line(20, 12, 20, 21)];
  const flagP = [P.line(12, 5, 12, 2), P.poly([[12, 2], [14.75, 2.75], [12, 3.5]])];
  const heart = P.d(heartD(12, 15.25, 0.85));
  add(
    mk("fan-zone", ["fan zone", "fan fest", "fan village", "球迷区", "粉丝区", "球迷广场"], {
      solid: [canopy, heart],
      lines: [...poles, ...flagP, P.line(2.5, 21, 21.5, 21)],
      sec: (h) => h.union(h.area(canopy), h.areaD(heartD(12, 15.25, 0.85))),
    }),
  );
}
const card = P.rect(2.5, 5, 19, 14, 2.5);
add(
  mk("fan-card", ["fan card", "supporter card", "fan id", "粉丝卡", "球迷卡", "会员卡"], {
    solid: [card],
    knock: [P.line(2.5, 9.25, 21.5, 9.25), P.d(heartD(7.5, 13, 0.7)), P.line(12.5, 14.75, 17.5, 14.75)],
    cut: (h) => h.areaD(heartD(7.5, 13, 0.7)),
    knockW: 1.5,
  }),
);
const crestSmall = P.d(tf(shieldD, { s: 0.36, c: [12, 12], dx: -4, dy: 0 }));
const clubCard = mk("club-member", ["club member", "club membership", "member card", "俱乐部会员", "会员", "会籍"], {
  solid: [card],
  knock: [crestSmall, P.line(12.5, 10, 18, 10), P.line(12.5, 14, 16.5, 14)],
  knockW: 1.5,
});
add(clubCard);
{
  const box = P.d("M3.5 11.5h17v7.75a1.75 1.75 0 0 1-1.75 1.75H5.25a1.75 1.75 0 0 1-1.75-1.75Z");
  const slot = P.line(6.75, 14.5, 17.25, 14.5);
  const paper = P.d("M8 11.5V4.25A1.25 1.25 0 0 1 9.25 3h5.5A1.25 1.25 0 0 1 16 4.25v7.25");
  const tick = P.poly([[10, 7.25], [11.5, 8.75], [14, 6]]);
  add({
    name: "vote",
    tags: ["vote", "ballot", "fan vote", "voting", "投票", "选票", "票选"],
    stroke: [box, slot, paper, tick],
    fill: (h) => h.union(h.sub(grow(h, box), h.band(slot, 1.5)), h.sub(h.rrect(7, 2, 10, 10.5, 2.25), h.band(tick, 1.5))),
    secondary: (h) => h.union(h.area(box), h.rrect(8, 3, 8, 8.5, 1.25)),
  });
}
add(
  withBadge(
    mk("fantasy-base", [], {
      solid: [P.rect(5, 2.5, 14, 19, 2.5)],
      knock: [P.circle(12, 8.75, 2.5), P.d("M7.75 16.5c.6-2.3 2.2-3.6 4.25-3.6s3.65 1.3 4.25 3.6")],
      knockW: 1.5,
    }),
    "star",
    { name: "fantasy-sports", tags: ["fantasy sports", "fantasy league", "fantasy team", "梦幻体育", "梦幻联赛", "虚拟球队"] },
  ),
);
{
  const podium = P.d(rpolyD([[3, 21], [3, 15], [9, 15], [9, 11], [15, 11], [15, 17], [21, 17], [21, 21]], 0.75));
  const dividers = [P.line(9, 15, 9, 21), P.line(15, 17, 15, 21)];
  const heart = P.d(heartD(12, 5.6, 0.9));
  add(
    mk("fan-ranking", ["fan ranking", "top fans", "fan leaderboard", "粉丝排行", "粉丝榜", "球迷排名"], {
      solid: [podium, heart],
      knock: dividers,
      knockW: 1.4,
      sec: (h) => h.area(podium),
    }),
  );
}
{
  const ring = P.circle(12, 9, 6.25);
  const heart = P.d(heartD(12, 7.9, 0.75));
  const tails = [P.poly([[8.25, 14], [7, 21], [9.75, 19.5], [12, 21.25]]), P.poly([[15.75, 14], [17, 21], [14.25, 19.5], [12, 21.25]])];
  add(
    mk("fan-badge", ["fan badge", "supporter badge", "fan level", "粉丝徽章", "粉丝勋章", "球迷徽章"], {
      solid: [ring],
      knock: [heart],
      cut: (h) => h.areaD(heartD(12, 7.9, 0.75)),
      lines: tails,
      knockW: 0.01,
      lineW: 2.5,
      sec: (h) => h.disc(12, 9, 6.25),
    }),
  );
}

// =====================================================================
// §86 Ticketing & Entry
// =====================================================================
const TICKET = ticketD(2.5, 5.5, 19, 13, 2, 2);
const perf = [P.dot(15.5, 8.5, 0.1), P.dot(15.5, 12, 0.1), P.dot(15.5, 15.5, 0.1)];
const tBall = ball(9, 12, 3.75);
const sportsTicket = add({
  name: "sports-ticket",
  tags: ["sports ticket", "match ticket", "game ticket", "体育门票", "比赛门票", "球票"],
  stroke: [P.d(TICKET), ...perf, ...tBall.stroke],
  fill: (h) => h.union(h.sub(grow(h, P.d(TICKET)), bands(h, perf, 1.75), h.disc(9, 12, 5.5)), tBall.fill(h)),
  secondary: (h) => h.areaD(TICKET),
});
{
  const phone = P.rect(5.5, 2.5, 13, 19, 2.5);
  const mini = P.d(ticketD(8.25, 8, 7.5, 7, 1, 1));
  add({
    name: "e-ticket",
    tags: ["e-ticket", "mobile ticket", "digital ticket", "电子票", "电子门票", "手机票"],
    stroke: [phone, mini, P.line(11, 18.5, 13, 18.5)],
    fill: (h) => h.union(h.sub(grow(h, phone), h.areaD(rectD(7.25, 7, 9.5, 9, 1.75)), h.band(P.line(11, 18.5, 13, 18.5), 1.5)), grow(h, mini, 0.85)),
    secondary: (h) => h.rrect(5.5, 2.5, 13, 19, 2.5),
  });
}
{
  const vt = P.d("M7 2.5h10a2 2 0 0 1 2 2v9.5a2 2 0 0 0 0 4V19.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V18a2 2 0 0 0 0-4V4.5a2 2 0 0 1 2-2Z");
  const finders = [P.rect(8, 5.5, 2.75, 2.75, 0.75), P.rect(13.25, 5.5, 2.75, 2.75, 0.75), P.rect(8, 10.75, 2.75, 2.75, 0.75)];
  const bits = [P.dot(14.6, 12.1, 0.35)];
  const perfH = [P.dot(9, 16, 0.1), P.dot(12, 16, 0.1), P.dot(15, 16, 0.1)];
  add(
    mk("ticket-qr", ["ticket qr", "qr ticket", "ticket code", "门票二维码", "二维码门票", "票码"], {
      solid: [vt],
      knock: [...finders, ...bits, ...perfH],
      knockW: 1.4,
    }),
  );
}
{
  const corners = base("scan").stroke.slice(0, 4);
  const mini = P.d(ticketD(6.5, 8.5, 11, 7, 1.5, 1.25));
  add(
    mk("scan-ticket", ["scan ticket", "ticket scan", "check in", "验票", "扫码验票", "扫票"], {
      solid: [mini],
      lines: corners,
      sec: (h) => h.areaD(ticketD(6.5, 8.5, 11, 7, 1.5, 1.25)),
    }),
  );
}
{
  const front = P.d(ticketD(2.5, 8.5, 16, 11.5, 2, 1.75));
  const back = P.d("M6 5.5h13.5a2 2 0 0 1 2 2v9");
  const fperf = [P.dot(13.5, 11.5, 0.1), P.dot(13.5, 14.25, 0.1), P.dot(13.5, 17, 0.1)];
  add(
    mk("season-ticket", ["season ticket", "season pass", "annual pass", "季票", "赛季套票", "年票"], {
      solid: [front],
      knock: fperf,
      lines: [back],
      knockW: 1.75,
    }),
  );
}
add(
  mk("entry", ["entry", "enter", "entrance", "admission", "入场", "进场", "入口"], {
    lines: [P.d("M13.5 3.5H18a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-4.5"), P.line(3.5, 12, 14, 12), P.poly([[10, 8], [14, 12], [10, 16]])],
    sec: (h) => h.rrect(13.5, 3.5, 6.5, 17, 2),
  }),
);
add(
  mk("turnstile", ["turnstile", "gate", "access gate", "entry gate", "闸机", "旋转闸门", "检票闸机"], {
    solid: [P.rect(3.5, 4, 6, 17, 1.5)],
    knock: [P.line(5.5, 7, 7.5, 7)],
    lines: [P.line(9.5, 11, 20.5, 11), P.line(9.5, 11, 15.5, 5.25), P.line(9.5, 11, 15, 15.75), P.line(2.5, 21, 21.5, 21)],
    knockW: 1.4,
  }),
);
{
  const seats = [];
  for (const [y, off] of [[10, 0], [14.25, 0.4], [18.5, 0.8]]) for (const x of [5.5, 9.83, 14.17, 18.5]) seats.push(P.dot(x, y + (x === 5.5 || x === 18.5 ? -off : 0), 0.7));
  add(
    mk("seat-map", ["seat map", "seating chart", "seating plan", "座位图", "座位分布", "选座"], {
      lines: [P.d("M4 5c5.25-2.25 10.75-2.25 16 0"), ...seats],
      sec: (h) => h.rrect(3, 8, 18, 12.5, 2),
    }),
  );
}
const chair = mk("chair-base", [], {
  solid: [P.rect(6.5, 3, 11, 10, 2.5), P.rect(4.5, 13, 15, 3.75, 1.5)],
  lines: [P.line(7, 16.75, 7, 21), P.line(17, 16.75, 17, 21)],
  sec: (h) => h.rrect(6.5, 3, 11, 10, 2.5),
});
add(withBadge(chair, "lock", { name: "reserved-seat", tags: ["reserved seat", "booked seat", "seat reserved", "已预订座位", "预留座位", "订座"] }));
add(
  mk("general-admission", ["general admission", "ga", "standing ticket", "free seating", "普通入场", "自由入座", "站票"], {
    solid: [P.d(TICKET)],
    knock: [...perf, P.circle(9, 10.25, 1.75), P.d("M5.5 15.75c.45-1.7 1.85-2.75 3.5-2.75s3.05 1.05 3.5 2.75")],
    knockW: 1.5,
  }),
);
add(withBadge(sportsTicket, "x", { name: "sold-out", tags: ["sold out", "no tickets", "fully booked", "售罄", "门票售罄", "已售完"] }));
add(withBadge(sportsTicket, "check", { name: "available-ticket", tags: ["available ticket", "tickets available", "on sale", "有票", "可购票", "余票"] }));
add(withGlyph(sportsTicket, G.refund, { name: "refund-ticket", tags: ["refund ticket", "ticket refund", "return ticket", "退票", "门票退款", "退款"] }));
add(withBadge(sportsTicket, "arrow-right", { name: "transfer-ticket", tags: ["transfer ticket", "ticket transfer", "give ticket", "转让门票", "转票", "门票转赠"] }));
add(
  mk("hospitality", ["hospitality", "vip lounge", "catering", "premium", "贵宾招待", "包厢服务", "餐饮"], {
    solid: [P.d("M4 17a8 8 0 0 1 16 0Z")],
    lines: [P.line(2.5, 20, 21.5, 20), P.line(12, 9, 12, 7.25), P.dot(12, 5.75, 0.6)],
    knock: [P.d("M7.25 14.5a5 5 0 0 1 3-3.75")],
    knockW: 1.3,
  }),
);

// =====================================================================
// §87 Sports Commerce
// =====================================================================
add(withGlyph(base("store"), G.ball, { name: "sports-store", tags: ["sports store", "sports shop", "sporting goods", "体育用品店", "运动商店", "体育商店"] }));
{
  const tag = base("tag");
  const mb = ball(13, 13, 3.5);
  add({
    name: "merchandise",
    tags: ["merchandise", "merch", "sports goods", "周边商品", "体育周边", "商品"],
    stroke: [tag.stroke[0], P.circle(7.5, 7.5, 1), ...mb.stroke],
    fill: (h) => h.union(h.sub(grow(h, tag.stroke[0]), h.disc(7.5, 7.5, 1.4), h.disc(13, 13, 5.25)), mb.fill(h)),
    secondary: (h) => h.area(tag.stroke[0]),
  });
}
const JERSEY = rpolyD([[9, 3], [12, 5.75], [15, 3], [19.5, 4.5], [21.75, 9.75], [18.5, 11], [17.75, 9.5], [17.75, 21], [6.25, 21], [6.25, 9.5], [5.5, 11], [2.25, 9.75], [4.5, 4.5]], 1);
const jersey = mk("jersey-base", [], {
  solid: [P.d(JERSEY)],
  knock: [P.poly([[10, 10.75], [14, 10.75], [11.5, 17]])],
  knockW: 1.5,
});
add(withGlyph(jersey, G.bag, { name: "jersey-shop", tags: ["jersey shop", "kit store", "buy jersey", "球衣商店", "球衣店", "队服购买"] }));
{
  const db = [P.line(7.5, 9, 16.5, 9), P.rect(3.75, 4.5, 3.75, 9, 1.25), P.rect(16.5, 4.5, 3.75, 9, 1.25)];
  const dumbbell = mk("dumbbell-base", [], { solid: [db[1], db[2]], lines: [db[0]] });
  add(withGlyph(dumbbell, G.bag, { name: "equipment-shop", tags: ["equipment shop", "gear store", "sports equipment", "装备商店", "器材店", "运动装备"] }));
}
{
  const shoe = P.d("M2.5 14.5V7.5a1 1 0 0 1 1-1h2.25a1 1 0 0 1 .9.55l.85 1.7h3l1.25-2.25 4.5 3.5 3.25.9A2.5 2.5 0 0 1 21.5 13.3v1.2Z");
  const sole = P.line(2.5, 17.5, 21.5, 17.5);
  const laces = [P.line(9.5, 10.25, 11, 11.75), P.line(12, 9.25, 13.5, 10.75)];
  const sneaker = mk("sneaker-base", [], { solid: [shoe], knock: laces, lines: [sole], knockW: 1.4 });
  add(withGlyph(sneaker, G.bag, { name: "sports-shoes-shop", tags: ["sports shoes shop", "sneaker store", "shoe shop", "运动鞋店", "球鞋店", "鞋店"] }));
}
add(withGlyph(base("package"), G.ball, { name: "sports-product", tags: ["sports product", "sports goods", "product", "体育产品", "运动产品", "体育商品"] }));
{
  const bag = base("shopping-bag");
  const crest = P.d(tf(shieldD, { s: 0.42, c: [12, 12], dx: 0, dy: 2.25 }));
  add({
    name: "team-merchandise",
    tags: ["team merchandise", "official merch", "club store", "球队周边", "官方周边", "俱乐部商品"],
    stroke: [...bag.stroke, crest],
    fill: (h) => h.sub(bag.fill(h), h.band(crest, 1.5)),
    secondary: bag.secondary,
  });
}
add(
  mk("fan-merchandise", ["fan merchandise", "foam finger", "fan gear", "粉丝周边", "球迷用品", "加油手"], {
    solid: [P.d("M9.5 9.5V4.5a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2v3.5a3 3 0 0 1-3 3H8.75a3 3 0 0 1-3-3v-3.5a2 2 0 0 1 2-2Z"), P.rect(7.75, 18, 9, 3.25, 1)],
    knock: [P.line(13.5, 12.25, 18.5, 12.25), P.line(13.5, 15, 18.5, 15)],
    knockW: 1.3,
    sec: (h) => h.areaD("M9.5 9.5V4.5a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2v3.5a3 3 0 0 1-3 3H8.75a3 3 0 0 1-3-3v-3.5a2 2 0 0 1 2-2Z"),
  }),
);
{
  const palm = [
    P.line(3, 13.5, 3, 20.5),
    P.d("M3 14.25h2.5l3.6-1.55a2.5 2.5 0 0 1 1.75-.1l3.4 1.05a1.45 1.45 0 0 1-.8 2.8l-2.7-.7"),
    P.d("M3 20h9.75l7.05-4.45a1.5 1.5 0 0 0-1.75-2.4l-4.3 2.6"),
  ];
  add(
    mk("pickup", ["pickup", "click and collect", "collect order", "store pickup", "自提", "到店自取", "取货"], {
      solid: [P.rect(9, 2.75, 9, 7.5, 1.25)],
      knock: [P.line(13.5, 2.75, 13.5, 5.25)],
      lines: palm,
      lineW: 2.5,
      knockW: 1.4,
    }),
  );
}
add(withGlyph(clubCard, G.tag, { name: "membership-price", tags: ["membership price", "member price", "member discount", "会员价", "会员价格", "会员折扣"] }));
{
  const seal = P.d(rpolyD(starPts(12, 12, 9.5, 8, 12), 0.7));
  const star = P.d(rpolyD(starPts(12, 12.4, 4, 1.8), 0.35));
  add(
    mk("limited-edition", ["limited edition", "exclusive", "collectible", "限量版", "限定款", "收藏版"], {
      solid: [seal],
      knock: [star],
      cut: (h) => h.areaD(rpolyD(starPts(12, 12.4, 4, 1.8), 0.35)),
      knockW: 1.4,
    }),
  );
}

// =====================================================================
// §88 Sports Travel
// =====================================================================
add(withGlyph(base("business-trip"), G.ball, { name: "sports-travel", tags: ["sports travel", "sports tourism", "sports trip", "体育旅行", "体育旅游", "观赛旅行"] }));
add(
  mk("flight", ["flight", "airplane", "plane", "fly", "航班", "飞机", "机票"], {
    solid: [P.d(planeD)],
  }),
);
{
  const home = P.d(rpolyD([[3, 21], [3, 16.5], [6.5, 13.5], [10, 16.5], [10, 21]], 0.6));
  const pin = P.d("M17.5 12.75s-4.25-3.85-4.25-7a4.25 4.25 0 0 1 8.5 0c0 3.15-4.25 7-4.25 7Z");
  const trail = [P.dot(12.75, 19, 0.1), P.dot(15.25, 17.75, 0.1), P.dot(16.9, 15.5, 0.1)];
  add(
    mk("away-trip", ["away trip", "away game", "away match", "road trip", "客场之旅", "客场出行", "客场"], {
      solid: [home, pin],
      knock: [P.circle(17.5, 5.75, 1.25)],
      lines: trail,
      knockW: 1.3,
      cut: (h) => h.disc(17.5, 5.75, 0.6),
      sec: (h) => h.union(h.area(home), h.area(pin)),
    }),
  );
}
add(withGlyph(base("trophy"), G.plane, { name: "tournament-trip", tags: ["tournament trip", "tournament travel", "cup trip", "赛事出行", "锦标赛旅行", "参赛行程"] }));
add(withGlyph(base("users"), G.plane, { name: "team-travel", tags: ["team travel", "squad travel", "team trip", "球队出行", "团队旅行", "球队行程"] }));
add(
  mk("train", ["train", "railway", "rail", "火车", "列车", "高铁"], {
    solid: [P.rect(5, 2.5, 14, 15.5, 3.5)],
    knock: [P.rect(7.75, 6, 8.5, 4.5, 1), P.dot(8.75, 14.25, 0.4), P.dot(15.25, 14.25, 0.4)],
    lines: [P.line(8, 18, 6, 21.25), P.line(16, 18, 18, 21.25)],
    knockW: 1.5,
    cut: (h) => h.rrect(8.5, 6.75, 7, 3, 0.5),
  }),
);
add(
  mk("hotel", ["hotel", "lodging", "stay", "酒店", "宾馆", "住宿"], {
    solid: [P.rect(4, 2.5, 16, 19, 2)],
    knock: [P.line(9, 7.5, 9, 16.5), P.line(15, 7.5, 15, 16.5), P.line(9, 12, 15, 12)],
    knockW: 1.6,
  }),
);
add(
  mk("accommodation", ["accommodation", "bed", "room", "overnight", "住宿安排", "床位", "客房"], {
    solid: [P.d("M11 16v-4.5a1 1 0 0 1 1-1h6.5a2.5 2.5 0 0 1 2.5 2.5V16Z"), P.rect(5.5, 10.75, 3.25, 2.75, 1.25)],
    lines: [P.line(3, 4.5, 3, 20), P.poly([[3, 16], [21, 16], [21, 20]])],
    sec: (h) => h.rrect(3, 10.5, 18, 5.5, 1),
  }),
);
add(withGlyph(base("map"), G.stadium, { name: "venue-map", tags: ["venue map", "stadium map", "venue location", "场馆地图", "场馆位置", "场地导览"] }));
add(withGlyph(base("calendar"), G.plane, { name: "travel-plan", tags: ["travel plan", "itinerary", "trip schedule", "行程计划", "出行计划", "行程"] }));
const passport = add(
  mk("passport", ["passport", "travel document", "id", "护照", "证件", "旅行证件"], {
    solid: [P.rect(5, 2.5, 14, 19, 2)],
    knock: [P.circle(12, 10, 3.5), P.line(8.5, 10, 15.5, 10), P.line(9.5, 17, 14.5, 17)],
    knockW: 1.4,
  }),
);
add(withBadge(passport, "check", { name: "visa", tags: ["visa", "entry permit", "travel visa", "签证", "入境许可", "签注"] }));
add(
  mk("transport", ["transport", "transportation", "car", "getting there", "交通", "交通工具", "出行方式"], {
    solid: [P.rect(3, 11.5, 18, 6.5, 2)],
    knock: [P.dot(6.75, 14.75, 0.4), P.dot(17.25, 14.75, 0.4)],
    lines: [P.d("M5 11.5l1.6-4.3A2 2 0 0 1 8.5 6h7a2 2 0 0 1 1.9 1.2L19 11.5"), P.line(6, 18, 6, 20.5), P.line(18, 18, 18, 20.5)],
    knockW: 1.4,
  }),
);
add(
  mk("shuttle", ["shuttle", "shuttle bus", "minibus", "transfer bus", "接驳车", "摆渡车", "班车"], {
    solid: [P.d("M2.5 16V7a2 2 0 0 1 2-2h11.25a2 2 0 0 1 1.5.68l3.75 4.32a2 2 0 0 1 .5 1.32V16a1 1 0 0 1-1 1h-.5V17H3.5a1 1 0 0 1-1-1Z")],
    knock: [P.line(2.5, 10.5, 21, 10.5), P.line(8, 5, 8, 10.5), P.line(13.5, 5, 13.5, 10.5)],
    lines: [P.circle(7, 17.5, 1.75), P.circle(17, 17.5, 1.75)],
    knockW: 1.4,
    lineW: 2.5,
    extra: (h) => h.union(h.disc(7, 17.5, 3), h.disc(17, 17.5, 3)),
    cut: (h) => h.union(h.disc(7, 17.5, 3.25), h.disc(17, 17.5, 3.25)),
  }),
);

// =====================================================================
// §89 Safety & Protection
// =====================================================================
add(
  mk("protective-gear", ["protective gear", "chest protector", "body armor", "padding", "防护装备", "护具", "护甲"], {
    solid: [P.d(rpolyD([[7.5, 3], [9.5, 3], [12, 5.5], [14.5, 3], [16.5, 3], [19.75, 6], [19, 16.5], [12, 21], [5, 16.5], [4.25, 6]], 1.25))],
    knock: [P.line(7.5, 10, 16.5, 10), P.line(8, 14, 16, 14), P.line(12, 5.5, 12, 18)],
    knockW: 1.4,
  }),
);
{
  const guard = P.d("M5 4.5h4c-.5 3-.5 6.5 1 9 .6 1 1.3 1.5 2 1.5s1.4-.5 2-1.5c1.5-2.5 1.5-6 1-9h4c1 4 .9 9-1.5 12.5C16 19.5 14 20.5 12 20.5s-4-1-5.5-3.5C4.1 13.5 4 8.5 5 4.5Z");
  add(mk("mouthguard", ["mouthguard", "gum shield", "mouth protector", "护齿", "牙套", "护牙"], { solid: [guard] }));
}
{
  // Leg (thigh + shin) with a pad over the knee.
  const legL = P.d("M7 2.5c1 3 1.75 6 1.75 9.5S8 18.5 8 21.5");
  const legR = P.d("M14 2.5c.75 3 1.25 6 1.25 9.5s-.75 6.5-1 9.5");
  const pad = P.rect(5.75, 7.5, 12.5, 9, 3.25);
  const knock = H.rrect(4.25, 6, 15.5, 12, 4.5);
  const legs = clipPrims([legL, legR], knock);
  knock.remove();
  add({
    name: "knee-pad",
    tags: ["knee pad", "knee guard", "knee protector", "护膝", "膝盖护具", "护膝垫"],
    stroke: [pad, P.circle(12, 12, 2), ...legs],
    fill: (h) => h.union(h.sub(grow(h, pad), h.band(P.circle(12, 12, 2), 1.4)), h.sub(bands(h, [legL, legR], 2.75), h.rrect(4.25, 6, 15.5, 12, 4.5))),
    secondary: (h) => h.rrect(5.75, 7.5, 12.5, 9, 3.25),
  });
}
{
  // Bent arm (upper arm horizontal, forearm up) with a round pad at the elbow.
  const inner = P.d("M2.5 10.5H11V3");
  const outer = P.d("M2.5 17.5H13a5 5 0 0 0 5-5V3");
  const pad = P.circle(14.25, 13.75, 4.5);
  const knock = H.disc(14.25, 13.75, 6);
  const arm = clipPrims([inner, outer], knock);
  knock.remove();
  add({
    name: "elbow-pad",
    tags: ["elbow pad", "elbow guard", "elbow protector", "护肘", "肘部护具", "护肘垫"],
    stroke: [pad, ...arm],
    fill: (h) => h.union(h.disc(14.25, 13.75, 5.5), h.sub(bands(h, [inner, outer], 2.75), h.disc(14.25, 13.75, 6))),
    secondary: (h) => h.union(h.disc(14.25, 13.75, 4.5), h.rrect(2.5, 10.5, 9, 7, 0), h.rrect(11, 3, 7, 10, 0)),
  });
}
{
  const fingers = P.d("M7 13V6a1.25 1.25 0 0 1 2.5 0V4.5a1.25 1.25 0 0 1 2.5 0V5a1.25 1.25 0 0 1 2.5 0v1.5a1.25 1.25 0 0 1 2.5 0V13");
  const thumb = P.d("M7 11.5 5.6 10a1.25 1.25 0 0 0-1.85 1.7L6 14.25");
  const band = P.rect(6, 13, 12, 4.5, 1.25);
  const arm = [P.line(7.5, 17.5, 7.5, 21.5), P.line(16.5, 17.5, 16.5, 21.5)];
  add(
    mk("wrist-guard", ["wrist guard", "wrist support", "wristband", "护腕", "腕部护具", "护手腕"], {
      solid: [band],
      lines: [fingers, thumb, ...arm],
      knock: [P.line(9.5, 15.25, 14.5, 15.25)],
      knockW: 1.3,
    }),
  );
}
add(
  mk("shin-guard", ["shin guard", "shin pad", "leg guard", "护腿板", "护胫", "护腿"], {
    solid: [P.d(rpolyD([[6.5, 3], [17.5, 3], [18.25, 9.5], [16.25, 21], [7.75, 21], [5.75, 9.5]], 2.5))],
    knock: [P.line(12, 6.5, 12, 17.5), P.line(6.25, 7.5, 17.75, 7.5)],
    knockW: 1.4,
  }),
);
{
  const left = P.d(rpolyD([[10, 3], [5.5, 5], [4.25, 20.5], [11, 20.5], [11, 8.5]], 1));
  const right = P.d(rpolyD([[14, 3], [18.5, 5], [19.75, 20.5], [13, 20.5], [13, 8.5]], 1));
  add(
    mk("life-jacket", ["life jacket", "life vest", "buoyancy aid", "救生衣", "救生背心", "浮力衣"], {
      solid: [left, right],
      knock: [P.line(5, 12.5, 11, 12.5), P.line(13, 12.5, 19, 12.5), P.line(5, 16.5, 11, 16.5), P.line(13, 16.5, 19, 16.5)],
      lines: [P.line(11, 12.5, 13, 12.5), P.line(11, 16.5, 13, 16.5)],
      lineW: 1.75,
      knockW: 1.3,
    }),
  );
}
add(
  mk("emergency", ["emergency", "siren", "alarm", "urgent", "紧急", "紧急情况", "警报"], {
    solid: [P.d("M7 17v-5a5 5 0 0 1 10 0v5Z"), P.rect(5, 17, 14, 3.5, 1.25)],
    knock: [P.d("M9.5 13.5a2.5 2.5 0 0 1 2.5-2.5")],
    lines: [P.line(12, 2.5, 12, 4), P.line(4.75, 5.25, 5.85, 6.35), P.line(19.25, 5.25, 18.15, 6.35), P.line(2.5, 12, 4, 12), P.line(20, 12, 21.5, 12)],
    knockW: 1.3,
  }),
);
add(
  mk("medical", ["medical", "medical cross", "health", "medic", "医疗", "医务", "医疗救护"], {
    solid: [P.d(rpolyD([[9, 3], [15, 3], [15, 9], [21, 9], [21, 15], [15, 15], [15, 21], [9, 21], [9, 15], [3, 15], [3, 9], [9, 9]], 1.25))],
  }),
);
{
  const box = P.d("M5 17.5H3.5a1 1 0 0 1-1-1V7A1.5 1.5 0 0 1 4 5.5h10.5V17.5");
  const cab = P.d("M14.5 9h3.25a1 1 0 0 1 .8.4l2.75 3.6v3.5a1 1 0 0 1-1 1H19");
  const wheels = [P.circle(7, 17.5, 2), P.circle(17, 17.5, 2)];
  const cross = [P.line(8.5, 8.5, 8.5, 13.5), P.line(6, 11, 11, 11)];
  add({
    name: "ambulance",
    tags: ["ambulance", "medical vehicle", "emergency vehicle", "救护车", "急救车", "医疗车"],
    stroke: [box, cab, P.line(9, 17.5, 15, 17.5), ...wheels, ...cross],
    fill: (h) =>
      h.union(
        h.sub(h.union(h.rrect(1.5, 4.5, 14, 14, 2.25), h.areaD("M13.5 8h4.25a2 2 0 0 1 1.6.8l2.65 3.5V18.5H13.5Z")), h.disc(7, 17.5, 3.25), h.disc(17, 17.5, 3.25), bands(h, cross, 1.5)),
        bands(h, wheels, 2.5),
      ),
    secondary: (h) => h.rrect(2.5, 5.5, 12, 12, 1.5),
  });
}
// Bandage (diagonal strip with a center pad).
const bandage = (() => {
  const strip = P.d(tf(rectD(2, 8.25, 20, 7.5, 3.75), { rot: -45 }));
  const padL = P.d(tf("M9 8.25v7.5", { rot: -45 }));
  const padR = P.d(tf("M15 8.25v7.5", { rot: -45 }));
  const holes = [[11, 11], [13, 11], [11, 13], [13, 13]].map(([x, y]) => {
    const p = tf(`M${x} ${y}h0.01`, { rot: -45 });
    const m = /M([-\d.]+)[ ,]([-\d.]+)/.exec(p);
    return P.dot(+m[1], +m[2], 0.1);
  });
  return mk("injured", ["injured", "injury", "bandage", "hurt", "受伤", "伤病", "伤员"], {
    solid: [strip],
    knock: [padL, padR, ...holes],
    knockW: 1.4,
  });
})();
add(bandage);
add(withBadge(bandage, "alert", { name: "injury-warning", tags: ["injury warning", "injury risk", "injury alert", "伤病预警", "受伤警告", "伤病提醒"] }));
{
  const head = P.circle(12, 15, 5.75);
  const orbit = P.d("M4.5 5a7.5 2.25 0 1 0 15 0a7.5 2.25 0 1 0-15 0Z");
  const stars = [P.dot(4.5, 5, 0.75), P.dot(19.5, 5, 0.75), P.dot(12, 7.25, 0.5)];
  const concussion = mk("concussion-base", [], { solid: [head], lines: [orbit, ...stars], lineW: 2.5, sec: (h) => h.disc(12, 15, 5.75) });
  add(withBadge(concussion, "alert", { name: "concussion-warning", tags: ["concussion warning", "head injury", "concussion", "脑震荡警告", "头部受伤", "脑震荡"] }));
}
add(withBadge(sunny, "alert", { name: "heat-warning", tags: ["heat warning", "heatwave", "extreme heat", "高温预警", "酷热警告", "高温"] }));
{
  const bolt = P.poly([[10.25, 14.25], [7.75, 18], [11, 18], [8.75, 21.5]]);
  const storm = mk("storm-base", [], { solid: [topCloud], lines: [bolt], sec: (h) => h.area(topCloud) });
  add(withBadge(storm, "alert", { name: "storm-warning", tags: ["storm warning", "thunderstorm", "lightning alert", "雷暴预警", "暴风雨警告", "雷电预警"] }));
}
add(
  mk("restricted-area", ["restricted area", "barrier", "no entry", "closed zone", "限制区域", "禁区", "隔离区"], {
    solid: [P.rect(2.5, 7, 19, 6, 1.5)],
    knock: [P.line(8.75, 7, 6.25, 13), P.line(13.75, 7, 11.25, 13), P.line(18.75, 7, 16.25, 13)],
    lines: [P.line(6, 13, 6, 21), P.line(18, 13, 18, 21), P.line(4, 21, 8, 21), P.line(16, 21, 20, 21)],
    knockW: 1.5,
    cut: (h) => h.union(h.band(P.line(8.75, 7, 6.25, 13), 1.75), h.band(P.line(13.75, 7, 11.25, 13), 1.75), h.band(P.line(18.75, 7, 16.25, 13), 1.75)),
  }),
);
add(
  mk("crowd-control", ["crowd control", "queue barrier", "stanchion", "rope line", "人群管控", "排队护栏", "隔离带"], {
    solid: [P.circle(5, 6.5, 1.75), P.circle(19, 6.5, 1.75)],
    lines: [P.line(5, 8.25, 5, 20), P.line(19, 8.25, 19, 20), P.line(2.75, 20.5, 7.25, 20.5), P.line(16.75, 20.5, 21.25, 20.5), P.d("M5.5 10c3.5 4.25 9.5 4.25 13 0")],
    sec: (h) => h.union(h.disc(5, 6.5, 1.75), h.disc(19, 6.5, 1.75)),
  }),
);

// =====================================================================
// §90 Sports Status
// =====================================================================
{
  const mb = ball(14.5, 12, 7);
  const speed = [P.line(2.5, 8.5, 5, 8.5), P.line(2, 12, 5, 12), P.line(2.5, 15.5, 5, 15.5)];
  add({
    name: "in-progress",
    tags: ["in progress", "in play", "ongoing", "underway", "进行中", "比赛中", "正在进行"],
    stroke: [...mb.stroke, ...speed],
    fill: (h) => h.union(mb.fill(h), bands(h, speed, 2.75)),
    secondary: (h) => mb.disc(h),
  });
}
{
  const ring = P.circle(12, 13.5, 8);
  const half = P.d("M12 9v9a4.5 4.5 0 0 0 0-9Z");
  add(
    mk("halftime", ["halftime", "half time", "interval", "中场休息", "半场", "中场"], {
      solid: [ring],
      knock: [half],
      lines: [P.line(10, 2.5, 14, 2.5), P.line(12, 2.5, 12, 5.5)],
      knockW: 0.01,
      cut: (h) => h.sub(h.disc(12, 13.5, 6.5), grow(h, half, 1)),
      sec: (h) => h.disc(12, 13.5, 8),
    }),
  );
}
add(
  mk("break", ["break", "rest", "timeout", "pause", "休息", "暂歇", "茶歇"], {
    solid: [P.d("M4.5 9h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Z")],
    lines: [P.d("M16.5 10.5h1.25a2.5 2.5 0 0 1 0 5H16.25"), P.line(8.5, 3, 8.5, 5.5), P.line(12.5, 3, 12.5, 5.5)],
  }),
);
add(withBadge(base("clock"), "alert", { name: "delayed", tags: ["delayed", "delay", "late start", "延迟", "推迟开始", "延误"] }));
add(withBadge(base("calendar"), "arrow-right", { name: "postponed", tags: ["postponed", "rescheduled", "moved", "延期", "改期", "推迟"] }));
add(withBadge(base("flag"), "x", { name: "abandoned", tags: ["abandoned", "called off", "match abandoned", "比赛中止", "中止", "放弃"] }));
{
  const flagO = P.d(rpolyD([[5, 3.5], [19.5, 3.5], [19.5, 13.5], [5, 13.5]], 1));
  const cells = [
    [5, 3.5],
    [14.67, 3.5],
    [9.83, 8.5],
  ].map(([x, y]) => P.rect(x + 1, y + 1, 2.83, 3, 0.4));
  add({
    name: "finished",
    tags: ["finished", "full time", "checkered flag", "finish", "已结束", "完赛", "终点"],
    stroke: [P.line(5, 3.5, 5, 21), flagO, ...cells],
    fill: (h) =>
      h.union(
        h.band(P.line(5, 3.5, 5, 21), 3),
        h.sub(grow(h, flagO), h.rrect(10.33, 4.5, 3.83, 4, 0.3), h.rrect(5.5, 9, 3.83, 3.5, 0.3), h.rrect(15.17, 9, 3.83, 3.5, 0.3)),
      ),
    secondary: (h) => h.union(h.rrect(5, 3.5, 4.83, 5, 0.5), h.rrect(14.67, 3.5, 4.83, 5, 0.5), h.rrect(9.83, 8.5, 4.83, 5, 0.5)),
  });
}
{
  const goal = P.poly([[3, 14], [3, 4], [21, 4], [21, 14]]);
  const net = [P.line(9, 4, 9, 14), P.line(15, 4, 15, 14), P.line(3, 9, 21, 9)];
  const sb = ball(12, 18.25, 3);
  add({
    name: "shootout",
    tags: ["shootout", "penalty shootout", "penalties", "点球大战", "点球", "互射"],
    stroke: [goal, ...net, ...sb.stroke],
    fill: (h) => h.union(h.band(goal, 3), h.sub(bands(h, net, 1.75), h.disc(12, 18.25, 4.5)), sb.fill(h)),
    secondary: (h) => h.rrect(3, 4, 18, 10, 0),
  });
}
add(withBadge(base("medal"), "check", { name: "qualified", tags: ["qualified", "qualification", "through", "晋级资格", "已晋级", "获得资格"] }));
add(
  mk("advanced", ["advanced", "advance", "next round", "progress", "晋级", "进入下一轮", "淘汰赛晋级"], {
    lines: [P.poly([[3, 5], [9, 5], [9, 19], [3, 19]]), P.line(9, 12, 20.5, 12), P.poly([[17, 8.5], [20.5, 12], [17, 15.5]])],
    sec: (h) => h.rrect(3, 5, 6, 14, 0),
  }),
);
add(
  mk("relegated", ["relegated", "relegation", "drop down", "降级", "降级区", "保级失败"], {
    lines: [P.line(3, 6, 12, 6), P.line(3, 12, 12, 12), P.line(3, 18, 9, 18), P.line(18, 4, 18, 20), P.poly([[14.5, 16.5], [18, 20], [21.5, 16.5]])],
    sec: (h) => h.rrect(3, 4, 9, 16, 1),
  }),
);
{
  const small = P.d(tf(JERSEY, { s: 0.62, c: [12, 12], dy: 0.25 }));
  add(
    mk("retired", ["retired", "retired number", "retirement", "jersey retired", "退役", "退役球衣", "球衣退役"], {
      solid: [small],
      lines: [P.rect(2.5, 2.5, 19, 19, 2.5)],
      lineW: 2.75,
      sec: (h) => h.rrect(2.5, 2.5, 19, 19, 2.5),
    }),
  );
}
add(
  mk("record-broken", ["record broken", "new record", "world record", "breakthrough", "破纪录", "打破纪录", "新纪录"], {
    lines: [P.line(2.5, 10.5, 5.5, 10.5), P.line(8.5, 10.5, 11.5, 10.5), P.line(19.5, 10.5, 21.5, 10.5), P.poly([[3, 19.5], [8.5, 14], [12.5, 16.5], [20, 5]]), P.poly([[15.25, 5], [20, 5], [20, 9.75]])],
    sec: (h) => h.areaD("M3 19.5 8.5 14l4 2.5L20 5v16H3Z"),
  }),
);
add(withBadge(base("calendar"), "star", { name: "season-best", tags: ["season best", "sb", "best of season", "赛季最佳", "本季最佳", "赛季最好成绩"] }));

// Synonyms and look-alikes resolve to an existing drawing rather than a second copy.
const aliases = {
  "sports-ticket": ["match-ticket"],
  "live-camera": ["camera-live"],
  newsroom: ["media-center"],
  "user-check": ["following"],
  "user-x": ["eliminated"],
  "shield-check": ["safety"],
  "shield-x": ["unsafe-condition"],
  "pause-circle": ["suspended"],
  "business-trip": ["luggage"],
};

module.exports = { defs, aliases };
