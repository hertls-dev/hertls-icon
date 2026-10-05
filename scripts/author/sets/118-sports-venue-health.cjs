// Set 118: Sports — Awards & Honors, Venue & Stadium, Sports Facilities, Equipment,
// Apparel & Wearables, Health & Conditioning, Recovery & Rehabilitation, Nutrition & Hydration
// (sports-icon-library §74–§81).
// Synonyms keep one drawing and alias the rest; variants reuse a base plus a corner glyph.
const fs = require("node:fs");
const path = require("node:path");
const { P, h: H, rpolyD, fmt: f, clipPrims, withBadge } = require("../lib.cjs");

const SPORTS = ["sports"];

// Existing icons by name, from the core file and the earlier (system) sets.
const lookup = new Map();
for (const file of ["../icons.cjs", ...fs.readdirSync(__dirname).filter((x) => /^\d+-/.test(x) && parseInt(x, 10) < 100).map((x) => `./${x}`)]) {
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
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
const solid = (h, p, w = 2.5) => h.union(h.area(p), h.band(p, w));

/**
 * Generic def: `body` closed shapes are filled solid, `lines` are stroked bands added on top,
 * `cut` strokes are knocked out of the silhouette, `over` bands are added back after the cut.
 */
function mk(name, tags, { body = [], lines = [], cut = [], over = [], sec, cutW = 1.75, lineW = 2.5, extra }) {
  return add({
    name,
    tags,
    stroke: [...body, ...lines, ...cut, ...over],
    fill: (h) => {
      let it = h.union([...body.map((p) => solid(h, p)), ...lines.map((p) => h.band(p, lineW)), ...(extra ? [extra(h)] : [])]);
      if (cut.length) it = h.sub(it, bands(h, cut, cutW));
      if (over.length) it = h.union(it, bands(h, over, lineW));
      return it;
    },
    secondary: sec ?? ((h) => h.union(body.map((p) => h.area(p)))),
  });
}

/** Path data of a paper item built at load time (outlines of unions etc.). */
const shapeD = (item) => {
  const d = item.getPathData(null, 2);
  item.remove();
  return d;
};
const ellD = (cx, cy, rx, ry, rot = 0) => {
  const e = new H.paper.Path.Ellipse({ center: [cx, cy], radius: [rx, ry] });
  if (rot) e.rotate(rot, H.pt(cx, cy));
  return shapeD(e);
};
/** Lens-shaped leaf from (x1,y1) to (x2,y2), half-width w. */
const leafD = (x1, y1, x2, y2, w = 1.1) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const L = Math.hypot(x2 - x1, y2 - y1);
  const nx = (-(y2 - y1) / L) * w * 2;
  const ny = ((x2 - x1) / L) * w * 2;
  return `M${f(x1)} ${f(y1)}Q${f(mx + nx)} ${f(my + ny)} ${f(x2)} ${f(y2)}Q${f(mx - nx)} ${f(my - ny)} ${f(x1)} ${f(y1)}Z`;
};
const rot = ([x, y], deg, cx = 12, cy = 12) => {
  const a = (deg * Math.PI) / 180;
  return [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)];
};
const rays = (list) => list.map(([a, b, c, d]) => P.line(a, b, c, d));
const bolt = (pts, r = 0.3) => P.d(rpolyD(pts, r));

/** Like lib withBadge, for a local glyph drawn around (18,18). glyph = prims or { stroke, fill }. */
function withGlyph(def, glyph, overrides) {
  const g = Array.isArray(glyph) ? { stroke: glyph } : glyph;
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(def.stroke, knock), ...g.stroke];
  knock.remove();
  return {
    ...def,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(def.fill(h), h.disc(18, 18, 6)), g.fill ? g.fill(h) : bands(h, g.stroke, 2.5)),
    secondary: (h) => h.sub(def.secondary(h), h.disc(18, 18, 5.5)),
  };
}
const badge = (def, b, overrides) => add(withBadge(def, b, overrides));
const glyph = (def, g, overrides) => add(withGlyph(def, g, overrides));

const G = {
  moon: [P.d("M21.25 19.25A3.6 3.6 0 1 1 16.75 14.75a2.75 2.75 0 0 0 4.5 4.5Z")],
  bars: [P.line(15, 21, 15, 19.5), P.line(18, 21, 18, 17.25), P.line(21, 21, 21, 15)],
  gauge: [P.d("M14.25 20a3.75 3.75 0 0 1 7.5 0"), P.line(18, 20, 19.75, 17.25)],
  percent: [P.line(15.25, 20.75, 20.75, 15.25), P.circle(15.75, 15.75, 0.75), P.circle(20.25, 20.25, 0.75)],
  medical: {
    stroke: [P.circle(18, 18, 3.75), P.line(18, 16.25, 18, 19.75), P.line(16.25, 18, 19.75, 18)],
    fill: (h) => h.sub(h.disc(18, 18, 5), bands(h, [P.line(18, 16.25, 18, 19.75), P.line(16.25, 18, 19.75, 18)], 1.5)),
  },
  forkKnife: [P.line(15.5, 14.5, 15.5, 21.5), P.d("M20.5 21.5v-7c-1.4.8-2 2.3-2 4.25h2")],
};

// =====================================================================
// §74 Awards & Honors
// =====================================================================

/** Numerals 1/2/3, about 5 tall, centered on (12, cy). */
const digit = (n, cy) => {
  const t = cy - 2.5;
  if (n === 1) return [P.poly([[10.5, t + 1.25], [12.25, t], [12.25, t + 5]])];
  if (n === 2) return [P.d(`M10 ${f(t + 1.4)}a2 2 0 0 1 3.9.6c0 1.4-3.9 2.2-3.9 3h4`)];
  return [P.d(`M10 ${f(t)}h3.75l-2 2.1c1.25 0 2.25.7 2.25 1.5s-1 1.4-2 1.4c-.8 0-1.5-.3-2-.8`)];
};

// ---------- medals: ribbon + disc + rank numeral ----------
const ribbonPts = [[9.6, 9.5], [7, 2.5], [17, 2.5], [14.4, 9.5]];
const medalDef = (name, tags, inner, innerFill) =>
  add({
    name,
    tags,
    stroke: [P.poly(ribbonPts), P.circle(12, 15, 6), ...inner],
    fill: (h) =>
      h.union(
        h.sub(h.disc(12, 15, 6.9), innerFill ? innerFill(h) : bands(h, inner, 1.75)),
        h.areaD(rpolyD(ribbonPts, 0.5)),
        h.band(P.poly(ribbonPts), 2.75),
      ),
    secondary: (h) => h.disc(12, 15, 6),
  });
medalDef("gold-medal", ["gold medal", "first", "champion", "金牌", "冠军奖牌"], digit(1, 15));
medalDef("silver-medal", ["silver medal", "second", "银牌", "亚军奖牌"], digit(2, 15));
medalDef("bronze-medal", ["bronze medal", "third", "铜牌", "季军奖牌"], digit(3, 15));

// ---------- rosettes (places / honour ribbons) ----------
const scallop = P.d(
  rpolyD(
    Array.from({ length: 32 }, (_, i) => {
      const r = i % 2 === 0 ? 7 : 6.1;
      const a = (i * Math.PI) / 16;
      return [12 + r * Math.cos(a), 9 + r * Math.sin(a)];
    }),
    0.9,
  ),
);
const tailL = [[8.6, 14.9], [6.75, 21.25], [8.75, 20.25], [10.25, 21.75], [11.2, 15.85]];
const tailR = tailL.map(([x, y]) => [24 - x, y]);
const rosette = (name, tags, inner, innerFill) =>
  add({
    name,
    tags,
    stroke: [scallop, P.poly(tailL), P.poly(tailR), ...inner],
    fill: (h) =>
      h.union(
        h.sub(solid(h, scallop), innerFill ? innerFill(h) : bands(h, inner, 1.75)),
        h.area(P.poly(tailL, true)),
        h.area(P.poly(tailR, true)),
        bands(h, [P.poly(tailL), P.poly(tailR)], 2.5),
      ),
    secondary: (h) => h.area(scallop),
  });
rosette("first-place", ["first place", "1st", "winner", "第一名", "冠军"], digit(1, 9));
rosette("second-place", ["second place", "2nd", "runner-up", "第二名", "亚军"], digit(2, 9));
rosette("third-place", ["third place", "3rd", "第三名", "季军"], digit(3, 9));
{
  const sparkle = P.d(
    rpolyD(
      Array.from({ length: 8 }, (_, i) => {
        const r = i % 2 === 0 ? 3.4 : 1.2;
        const a = ((-90 + i * 45) * Math.PI) / 180;
        return [12 + r * Math.cos(a), 9 + r * Math.sin(a)];
      }),
      0.35,
    ),
  );
  rosette("rookie-award", ["rookie award", "rookie of the year", "newcomer", "最佳新人", "新秀奖"], [sparkle]);
  const heart = P.d("M12 12s-3.25-1.9-3.25-4.1a1.6 1.6 0 0 1 3.25-.75 1.6 1.6 0 0 1 3.25.75C15.25 10.1 12 12 12 12Z");
  rosette("fair-play-award", ["fair play award", "sportsmanship", "公平竞赛奖", "体育道德风尚奖"], [heart]);
}

// ---------- hall of fame: temple front with a star ----------
{
  const star = P.d(
    rpolyD(
      Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 === 0 ? 3.5 : 1.5;
        const a = ((-90 + i * 36) * Math.PI) / 180;
        return [12 + r * Math.cos(a), 14.75 + r * Math.sin(a)];
      }),
      0.4,
    ),
  );
  mk("hall-of-fame", ["hall of fame", "legend", "honor", "名人堂", "荣誉殿堂"], {
    body: [P.d(rpolyD([[3, 8.5], [12, 3.5], [21, 8.5]], 0.75))],
    lines: [P.line(5.5, 11.5, 5.5, 18), P.line(18.5, 11.5, 18.5, 18), P.line(3, 20.5, 21, 20.5), star],
    extra: (h) => h.area(star),
    sec: (h) => h.rrect(5.5, 11.5, 13, 7, 0),
  });
}

// ---------- championship ring ----------
{
  const gem = [[9, 4], [15, 4], [17, 7], [12, 10.5], [7, 7]];
  mk("championship-ring", ["championship ring", "title ring", "冠军戒指", "总冠军戒指"], {
    body: [P.d(rpolyD(gem, 0.5))],
    lines: [P.d("M9.4 10.65A5.5 5.5 0 1 0 14.6 10.65")],
    cut: [P.line(7.5, 7, 16.5, 7)],
    over: [],
    sec: (h) => h.union(h.areaD(rpolyD(gem, 0.5)), h.disc(12, 15.5, 4.5)),
  });
}

// ---------- laurel wreath ----------
{
  const stemL = [];
  const leaves = [];
  const P0 = (deg, r = 8) => [12 + r * Math.cos((deg * Math.PI) / 180), 11.5 + r * Math.sin((deg * Math.PI) / 180)];
  for (const side of [1, -1]) {
    const mirror = ([x, y]) => (side === 1 ? [x, y] : [24 - x, y]);
    const pts = [];
    for (let a = 100; a <= 232; a += 6) pts.push(mirror(P0(a)));
    stemL.push(P.poly(pts));
    for (const a of [138, 172, 206]) {
      const [sx, sy] = P0(a);
      const t = (a * Math.PI) / 180;
      const out = [Math.cos(t), Math.sin(t)];
      const up = [-Math.sin(t), Math.cos(t)];
      const tip = [sx + out[0] * 1.6 + up[0] * 3.4, sy + out[1] * 1.6 + up[1] * 3.4];
      const s2 = mirror([sx, sy]);
      const t2 = mirror(tip);
      leaves.push(P.d(leafD(s2[0], s2[1], t2[0], t2[1], 0.9)));
    }
  }
  mk("laurel", ["laurel", "wreath", "victory", "honor", "桂冠", "月桂花环", "荣誉"], {
    body: leaves,
    lines: stemL,
    sec: (h) => h.union(leaves.map((p) => h.area(p))),
  });
}

// ---------- jersey / ball / boot / glove based awards come after their bases ----------

// =====================================================================
// §75 Venue & Stadium
// =====================================================================

mk("sports-hall", ["sports hall", "gymnasium", "gym", "indoor arena", "体育馆", "室内场馆"], {
  body: [P.d("M3 20.5V11.5C3 7.5 7 4.5 12 4.5S21 7.5 21 11.5v9Z")],
  cut: [P.line(3, 11.5, 21, 11.5), P.d("M9.5 21v-5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v5")],
});

mk("pitch", ["pitch", "football pitch", "soccer field", "球场", "足球场"], {
  body: [P.rect(2.5, 5, 19, 14, 1.5)],
  cut: [P.line(12, 5, 12, 19), P.circle(12, 12, 2.5), P.d("M2.5 8.5H6v7H2.5"), P.d("M21.5 8.5H18v7h3.5")],
});

mk("rink", ["ice rink", "rink", "hockey rink", "skating", "冰场", "溜冰场"], {
  body: [P.rect(2.5, 5, 19, 14, 5.5)],
  cut: [P.line(12, 5, 12, 19), P.line(8, 5, 8, 19), P.line(16, 5, 16, 19)],
});

{
  const wave = (y) => `M2.5 ${y}q1.58-1.3 3.17 0t3.17 0t3.17 0t3.17 0t3.17 0t3.17 0`;
  mk("pool", ["pool", "swimming pool", "swim", "游泳池", "泳池"], {
    lines: [
      P.d("M7.5 14V6a2 2 0 0 1 4 0"),
      P.d("M14.5 14V6a2 2 0 0 1 4 0"),
      P.line(7.5, 8.5, 14.5, 8.5),
      P.line(7.5, 11.5, 14.5, 11.5),
      P.d(wave(17)),
      P.d(wave(20.5)),
    ],
    sec: (h) => h.rrect(3, 16.5, 18, 4, 1),
  });
}

{
  const cone = (cx, cy) => P.d(rpolyD([[cx - 1.75, cy + 1.75], [cx, cy - 2], [cx + 1.75, cy + 1.75]], 0.4));
  mk("training-ground", ["training ground", "practice field", "drills", "训练场", "训练基地"], {
    body: [P.rect(2.5, 4.5, 19, 15, 2)],
    cut: [cone(7, 14), cone(12, 9), cone(17, 14)],
    cutW: 1.5,
  });
}

{
  const steps = P.poly([[3, 20.5], [3, 16.5], [9, 16.5], [9, 12], [15, 12], [15, 7.5], [21, 7.5], [21, 20.5]], true);
  mk("stands", ["stands", "grandstand", "tribune", "bleachers", "spectators", "看台", "观众席"], {
    body: [steps],
    lines: [P.circle(6, 13.25, 1), P.circle(12, 8.75, 1), P.circle(18, 4.25, 1)],
  });
}

mk("entrance", ["entrance", "enter", "way in", "入口", "进场"], {
  lines: [P.d("M13 3.5h5.5A1.5 1.5 0 0 1 20 5v14a1.5 1.5 0 0 1-1.5 1.5H13"), P.line(3.5, 12, 13.5, 12), P.poly([[10, 8.5], [13.5, 12], [10, 15.5]])],
  sec: (h) => h.rrect(13, 3.5, 7, 17, 1.5),
});
mk("exit", ["exit", "way out", "leave", "出口", "离场"], {
  lines: [P.d("M11 3.5H5.5A1.5 1.5 0 0 0 4 5v14a1.5 1.5 0 0 0 1.5 1.5H11"), P.line(9, 12, 20.5, 12), P.poly([[17, 8.5], [20.5, 12], [17, 15.5]])],
  sec: (h) => h.rrect(4, 3.5, 7, 17, 1.5),
});

{
  const arch = P.d("M3.5 9.5C7.5 6.25 16.5 6.25 20.5 9.5");
  mk("gate", ["gate", "stadium gate", "turnstile", "闸门", "大门", "检票口"], {
    lines: [
      P.line(3.5, 5, 3.5, 20.5),
      P.line(20.5, 5, 20.5, 20.5),
      arch,
      P.line(3.5, 18, 20.5, 18),
      P.line(8, 7.75, 8, 18),
      P.line(12, 7.1, 12, 18),
      P.line(16, 7.75, 16, 18),
    ],
    sec: (h) => h.areaD("M3.5 9.5C7.5 6.25 16.5 6.25 20.5 9.5V18H3.5Z"),
  });
}

mk("seat", ["seat", "stadium seat", "chair", "座位", "座椅"], {
  body: [P.rect(6.5, 3, 11, 8.5, 3), P.rect(4.5, 13.5, 15, 3.5, 1.75)],
  lines: [P.line(12, 17, 12, 20.5), P.line(8.5, 20.5, 15.5, 20.5)],
});

{
  const backs = [2.5, 9.5, 16.5].map((x) => P.rect(x, 6, 5, 6.5, 1.75));
  const seats = [2, 9, 16].map((x) => P.line(x + 0.5, 15, x + 5.5, 15));
  mk("row-seat", ["row seat", "seat row", "seating row", "排座", "座位排"], {
    body: backs,
    lines: [...seats, P.line(2, 19.5, 22, 19.5), P.line(5, 15, 5, 19.5), P.line(12, 15, 12, 19.5), P.line(19, 15, 19, 19.5)],
  });
}

{
  const C0 = [12, 23.5];
  const arc = (r, a1, a2) => {
    const p = (a) => [C0[0] + r * Math.cos((a * Math.PI) / 180), C0[1] + r * Math.sin((a * Math.PI) / 180)];
    const [x1, y1] = p(a1);
    const [x2, y2] = p(a2);
    return { x1, y1, x2, y2, d: `M${f(x1)} ${f(y1)}A${r} ${r} 0 0 1 ${f(x2)} ${f(y2)}` };
  };
  const o = arc(17, 235, 305);
  const i = arc(5, 235, 305);
  const sector = P.d(`M${f(o.x1)} ${f(o.y1)}A17 17 0 0 1 ${f(o.x2)} ${f(o.y2)}L${f(i.x2)} ${f(i.y2)}A5 5 0 0 0 ${f(i.x1)} ${f(i.y1)}Z`);
  mk("seating-section", ["seating section", "stand section", "block", "seat map", "看台分区", "座位区"], {
    body: [sector],
    cut: [P.d(arc(9.25, 239, 301).d), P.d(arc(13.25, 237, 303).d)],
  });
}

mk("scoreboard-screen", ["scoreboard screen", "jumbotron", "video board", "big screen", "大屏幕", "比分大屏"], {
  body: [P.rect(2.5, 3.5, 19, 11, 2)],
  lines: [P.line(7, 14.5, 7, 20.5), P.line(17, 14.5, 17, 20.5)],
  cut: [P.d(rpolyD([[10.5, 6.75], [14.5, 9], [10.5, 11.25]], 0.5))],
  cutW: 1.5,
});

mk("floodlight", ["floodlight", "stadium light", "lighting", "泛光灯", "球场灯光"], {
  body: [P.rect(5, 2.5, 14, 7, 1.5)],
  lines: [P.line(12, 9.5, 12, 21), P.line(8.5, 21, 15.5, 21)],
  cut: [P.line(9.67, 2.5, 9.67, 9.5), P.line(14.33, 2.5, 14.33, 9.5), P.line(5, 6, 19, 6)],
  cutW: 1.25,
});

mk("roof", ["roof", "stadium roof", "canopy", "covered", "顶棚", "屋顶"], {
  body: [P.d("M2.5 11.5C5 5.5 19 5.5 21.5 11.5L19 11.5C16.5 8.5 7.5 8.5 5 11.5Z")],
  lines: [P.line(4, 11.5, 4, 20.5), P.line(20, 11.5, 20, 20.5), P.line(2.5, 20.5, 21.5, 20.5), P.poly([[7.5, 20.5], [7.5, 17.5], [12, 17.5], [12, 15], [16.5, 15]])],
});

mk("parking", ["parking", "car park", "停车场", "停车"], {
  body: [P.rect(3, 3, 18, 18, 4)],
  cut: [P.d("M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5")],
});

// =====================================================================
// §76 Sports Facilities
// =====================================================================

mk("goalpost", ["goalpost", "goal posts", "rugby posts", "uprights", "球门柱", "门柱"], {
  lines: [P.line(6, 3, 6, 21), P.line(18, 3, 18, 21), P.line(6, 13.5, 18, 13.5)],
  sec: (h) => h.rrect(6, 3, 12, 10.5, 0),
});

{
  const lines = [];
  for (const c of [9, 15, 21, 27, 33, 39]) {
    // x + y = c clipped to the square 3..21
    const x1 = Math.max(3, c - 21);
    const x2 = Math.min(21, c - 3);
    lines.push(P.line(x1, c - x1, x2, c - x2));
  }
  for (const c of [-15, -9, -3, 3, 9, 15]) {
    // x - y = c
    const x1 = Math.max(3, 3 + c);
    const x2 = Math.min(21, 21 + c);
    lines.push(P.line(x1, x1 - c, x2, x2 - c));
  }
  mk("net", ["net", "mesh", "netting", "球网", "网"], {
    lines: [P.rect(3, 3, 18, 18, 2), ...lines],
    lineW: 2.25,
    sec: (h) => h.rrect(3, 3, 18, 18, 2),
  });
}

mk("lane-marker", ["lane marker", "lane rope", "lane line", "floats", "泳道线", "分道线"], {
  body: [4.5, 9.5, 14.5, 19.5].map((x) => P.rect(x - 1.5, 9, 3, 6, 1.5)),
  lines: [P.line(2, 12, 22, 12)],
});

mk("track-lane", ["track lane", "running lane", "lane", "跑道", "赛道分道"], {
  lines: [
    P.line(3, 21, 8.5, 3),
    P.line(9, 21, 10.83, 3),
    P.line(15, 21, 13.17, 3),
    P.line(21, 21, 15.5, 3),
    P.line(4.25, 17, 19.75, 17),
  ],
  sec: (h) => h.area(P.poly([[3, 21], [8.5, 3], [15.5, 3], [21, 21]], true)),
});

mk("pool-lane", ["pool lane", "swim lane", "lanes", "泳道", "游泳道"], {
  body: [P.rect(2.5, 4, 19, 16, 2)],
  cut: [P.line(2.5, 9.33, 21.5, 9.33), P.line(2.5, 14.67, 21.5, 14.67)],
  over: [6, 9.5, 13, 16.5].flatMap((x) => [P.dot(x, 9.33, 0.5), P.dot(x + 1.75, 14.67, 0.5)]),
  lineW: 2,
});

mk("gym-equipment", ["gym equipment", "dumbbell", "weights", "fitness", "健身器材", "哑铃"], {
  body: [P.rect(4.5, 6, 3.5, 12, 1.5), P.rect(16, 6, 3.5, 12, 1.5)],
  lines: [P.line(8, 12, 16, 12), P.line(2.5, 10, 2.5, 14), P.line(21.5, 10, 21.5, 14)],
});

mk("locker", ["locker", "cabinet", "storage locker", "储物柜", "更衣柜"], {
  body: [P.rect(6, 2.5, 12, 19, 2)],
  cut: [P.line(9, 6, 15, 6), P.line(9, 8.75, 15, 8.75), P.line(15, 12.5, 15, 15.5)],
});

mk("shower", ["shower", "bath", "wash", "淋浴", "冲凉"], {
  body: [P.d("M10 11.5a4 4 0 0 1 8 0Z")],
  lines: [
    P.d("M5 21V7.5a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4"),
    P.dot(11, 15, 0.4),
    P.dot(14, 15, 0.4),
    P.dot(17, 15, 0.4),
    P.dot(12.5, 18.25, 0.4),
    P.dot(15.5, 18.25, 0.4),
    P.dot(14, 21.25, 0.4),
  ],
});

{
  const stones = shapeD(
    H.sub(H.union(H.disc(7, 17.75, 3.25), H.disc(12, 16.25, 3.75), H.disc(17, 17.75, 3.25)), H.rrect(0, 20.5, 24, 4, 0)),
  );
  const steam = [8, 12, 16].map((x) => P.d(`M${x} 10.5c-1-1.1-1-2.15 0-3.25s1-2.15 0-3.25`));
  mk("sauna", ["sauna", "steam", "steam room", "桑拿", "蒸汽房"], {
    body: [P.d(stones)],
    lines: steam,
  });
}

mk("recovery-room", ["recovery room", "rest room", "bed", "恢复室", "休息室"], {
  body: [P.d("M10.5 16.5V12.5h8.5a2 2 0 0 1 2 2v2Z")],
  lines: [P.line(3, 6, 3, 20.5), P.d("M3 16.5h18v4"), P.rect(5.5, 12.5, 2.75, 2, 1)],
  sec: (h) => h.areaD("M10.5 16.5V12.5h8.5a2 2 0 0 1 2 2v2Z"),
});

mk("medical-room", ["medical room", "clinic", "infirmary", "医务室", "医疗室"], {
  body: [P.d("M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16Z")],
  lines: [P.line(2.5, 21, 21.5, 21)],
  cut: [P.line(12, 5.75, 12, 10.25), P.line(9.75, 8, 14.25, 8), P.d("M9 21v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6")],
});

// =====================================================================
// §77 Equipment
// =====================================================================

const ball = mk("ball", ["ball", "sports ball", "球", "运动球"], {
  body: [P.circle(12, 12, 9)],
  cut: [P.d("M6.6 10.1a5.75 5.75 0 0 1 3.5-3.5")],
});

{
  // Tennis racket: oval head on the diagonal, strings, throat + handle.
  const cx = 14.25;
  const cy = 9.75;
  const a = 4.75; // half-width (minor)
  const b = 6.25; // half-length (major), along the handle direction
  const ang = 135; // major axis points down-left toward the handle
  const toG = (u, v) => {
    // u along minor, v along major
    const t = (ang * Math.PI) / 180;
    const mx = Math.cos(t);
    const my = Math.sin(t);
    return [cx + v * mx - u * my, cy + v * my + u * mx];
  };
  const strings = [];
  for (const c of [-1.75, 1.75]) {
    const uMax = a * Math.sqrt(1 - (c * c) / (b * b));
    strings.push(P.line(...toG(-uMax, c), ...toG(uMax, c)));
    const vMax = b * Math.sqrt(1 - (c * c) / (a * a));
    strings.push(P.line(...toG(c, -vMax), ...toG(c, vMax)));
  }
  const head = P.d(ellD(cx, cy, a, b, ang - 90));
  const neck = toG(0, b);
  mk("racket", ["racket", "tennis racket", "badminton racket", "球拍", "网球拍"], {
    lines: [head, P.line(neck[0], neck[1], 3.5, 20.5), ...strings],
    lineW: 2.5,
    sec: (h) => h.area(head),
  });
}

{
  const bat = shapeD(
    H.union(
      H.stadium([5.5, 18.5], [11, 13], 2.5),
      H.areaD(`M${f(10.3)} ${f(12.3)}L${f(16.2)} ${f(4.6)}L${f(19.4)} ${f(7.8)}L${f(11.7)} ${f(13.7)}Z`),
      H.disc(17.8, 6.2, 2.26),
      H.disc(4.6, 19.4, 1.6),
    ),
  );
  mk("bat", ["bat", "baseball bat", "cricket bat", "球棒", "棒球棒"], { body: [P.d(bat)] });
}

{
  const stick = shapeD(H.union(H.stadium([7, 3], [13.5, 17.5], 2.5), H.stadium([13.25, 19], [20, 19.5], 3)));
  mk("stick", ["stick", "hockey stick", "球杆", "曲棍球杆", "冰球杆"], { body: [P.d(stick)] });
}

{
  const paddle = shapeD(H.union(H.disc(14.25, 9.75, 6.5), H.stadium([9.5, 14.5], [4.75, 19.25], 3.25)));
  mk("paddle", ["paddle", "ping pong", "table tennis bat", "乒乓球拍", "球拍"], {
    body: [P.d(paddle)],
    lines: [P.circle(4.75, 5, 1.5)],
    sec: (h) => h.disc(14.25, 9.75, 6.5),
  });
}

{
  const shell = "M4.5 17V12.5A8 8 0 0 1 12.5 4.5h1A7.5 7.5 0 0 1 21 12v1.5h-6.5l-2 4.5H5.5a1 1 0 0 1-1-1Z";
  mk("helmet", ["helmet", "football helmet", "head protection", "头盔", "护头"], {
    body: [P.d(shell)],
    lines: [P.poly([[14.5, 13.5], [14.5, 19.5], [21, 19.5]]), P.line(14.5, 16.5, 21, 16.5)],
    cut: [P.circle(9.5, 12.5, 1.25)],
    sec: (h) => h.areaD(shell),
  });
}

const gloveD =
  "M7 21V7a1.25 1.25 0 0 1 2.5 0V5.5a1.25 1.25 0 0 1 2.5 0V5a1.25 1.25 0 0 1 2.5 0V6.5a1.25 1.25 0 0 1 2.5 0V12l1.6-1.6a1.3 1.3 0 0 1 1.85 1.85L17 16.1V21Z";
const gloves = mk("gloves", ["gloves", "goalkeeper gloves", "sports gloves", "手套", "守门员手套"], {
  body: [P.d(gloveD)],
  cut: [P.line(9.5, 7, 9.5, 11), P.line(12, 5.5, 12, 11), P.line(14.5, 6.5, 14.5, 11), P.line(7, 17.5, 17, 17.5)],
  cutW: 1.4,
});

const pads = mk("pads", ["pads", "shin pads", "shin guards", "guards", "护腿板", "护具"], {
  body: [P.d("M7 4.5h10a1 1 0 0 1 1 1v8.5c0 4-2.5 6.5-6 7.5-3.5-1-6-3.5-6-7.5V5.5a1 1 0 0 1 1-1Z")],
  lines: [P.line(3.5, 8, 6, 8), P.line(18, 8, 20.5, 8)],
  cut: [P.line(12, 8, 12, 16.5)],
});

const goalNet = mk("goal-net", ["goal net", "goal", "soccer goal", "球门", "球门网"], {
  lines: [
    P.d("M3 20.5V5h18v15.5"),
    P.line(1.5, 20.5, 22.5, 20.5),
    P.line(9, 5, 9, 20.5),
    P.line(15, 5, 15, 20.5),
    P.line(3, 10.25, 21, 10.25),
    P.line(3, 15.5, 21, 15.5),
  ],
  lineW: 2.25,
  sec: (h) => h.rrect(3, 5, 18, 15.5, 0),
});

mk("cone", ["cone", "training cone", "marker cone", "锥桶", "标志桶"], {
  body: [P.d(rpolyD([[8, 18], [10.75, 4], [13.25, 4], [16, 18]], 0.75))],
  lines: [P.line(4, 19.5, 20, 19.5)],
  cut: [P.line(9.4, 11.5, 14.6, 11.5)],
});

mk("hurdle", ["hurdle", "hurdles", "barrier", "跨栏", "栏架"], {
  body: [P.rect(3, 5, 18, 4.5, 1)],
  lines: [P.line(5.5, 9.5, 5.5, 20.5), P.line(18.5, 9.5, 18.5, 20.5), P.line(5.5, 20.5, 9, 20.5), P.line(18.5, 20.5, 15, 20.5)],
  cut: [P.line(9, 5, 9, 9.5), P.line(12, 5, 12, 9.5), P.line(15, 5, 15, 9.5)],
  cutW: 1.25,
});

mk("pump", ["pump", "ball pump", "inflator", "打气筒", "充气泵"], {
  body: [P.rect(9, 7, 6, 12, 1.5)],
  lines: [P.line(12, 7, 12, 3.5), P.line(8.5, 3.5, 15.5, 3.5), P.line(6.5, 20.5, 15.5, 20.5), P.line(12, 19, 12, 20.5), P.d("M15 15.5h2.5a2 2 0 0 1 2 2V21")],
  cut: [P.line(9, 11, 12, 11)],
});

mk("water-bottle", ["water bottle", "sports bottle", "squeeze bottle", "水壶", "运动水杯"], {
  body: [P.d("M7.5 10a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v9.5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5Z"), P.rect(9.25, 4.75, 5.5, 3.25, 1)],
  lines: [P.line(12, 4.75, 12, 2.5)],
  cut: [P.line(7.5, 13.5, 16.5, 13.5), P.line(7.5, 16, 16.5, 16)],
  cutW: 1.4,
});

mk("towel", ["towel", "sports towel", "毛巾", "运动毛巾"], {
  body: [P.rect(6, 4.5, 12, 15.5, 1.5)],
  lines: [P.line(3, 4.5, 21, 4.5)],
  cut: [P.line(6, 14.5, 18, 14.5), P.line(6, 17, 18, 17)],
  cutW: 1.25,
});

{
  const flake = [0, 60, 120].map((a) => {
    const r = 2.6;
    const t = (a * Math.PI) / 180;
    return P.line(12 - r * Math.cos(t), 14.5 - r * Math.sin(t), 12 + r * Math.cos(t), 14.5 + r * Math.sin(t));
  });
  mk("ice-pack", ["ice pack", "cold pack", "ice bag", "冰袋", "冷敷"], {
    body: [P.d("M9.5 6h5l1.25 2c3 1.5 4.5 4 4.5 7a6 6 0 0 1-6 6h-4.5a6 6 0 0 1-6-6c0-3 1.5-5.5 4.5-7Z"), P.rect(9, 2.75, 6, 3.25, 1)],
    cut: flake,
    cutW: 1.4,
  });
}

// =====================================================================
// §78 Apparel & Wearables
// =====================================================================

const jersey = mk("jersey", ["jersey", "team jersey", "kit", "sportswear", "球衣", "运动服"], {
  body: [P.d("M8 3.5c0 2.25 1.75 3.5 4 3.5s4-1.25 4-3.5h2.5c-.5 2.5 0 4.5 1.5 6V20.5H4V9.5c1.5-1.5 2-3.5 1.5-6Z")],
  cut: [P.poly([[10.5, 12.25], [12.5, 11], [12.5, 17.5]])],
});

mk("shirt", ["shirt", "t-shirt", "tee", "短袖", "T恤"], {
  body: [P.d(rpolyD([[8.5, 3.5], [15.5, 3.5], [21.5, 7], [19.5, 11], [17, 10], [17, 20.5], [7, 20.5], [7, 10], [4.5, 11], [2.5, 7]], 1))],
  cut: [P.d("M9.25 3.75a2.75 2.25 0 0 0 5.5 0")],
});

mk("shorts", ["shorts", "sports shorts", "短裤", "运动短裤"], {
  body: [P.d(rpolyD([[5, 4], [19, 4], [20.5, 18.5], [13.5, 19.5], [12, 11], [10.5, 19.5], [3.5, 18.5]], 1))],
  cut: [P.line(4.5, 7.5, 19.5, 7.5)],
});

mk("pants", ["pants", "trousers", "track pants", "长裤", "运动裤"], {
  body: [P.d(rpolyD([[6.5, 2.5], [17.5, 2.5], [19.5, 21], [14, 21], [12, 9], [10, 21], [4.5, 21]], 1))],
  cut: [P.line(5.5, 6, 18.5, 6)],
});

mk("jacket", ["jacket", "track jacket", "tracksuit", "zip jacket", "夹克", "运动外套", "运动套装"], {
  body: [P.d(rpolyD([[8.5, 3], [15.5, 3], [19.5, 5], [21.5, 19.5], [18.5, 20], [17, 11], [17, 21], [7, 21], [7, 11], [5.5, 20], [2.5, 19.5], [4.5, 5]], 1))],
  cut: [P.line(12, 6.5, 12, 21), P.poly([[8.75, 3], [12, 6.5], [15.25, 3]])],
});

mk("sports-bra", ["sports bra", "bra top", "运动内衣", "运动文胸"], {
  body: [P.d("M7 3.5H9L9.5 7.5Q12 12 14.5 7.5L15 3.5H17L16.75 8C18.5 9 19 11 19 13V19.5H5V13C5 11 5.5 9 7.25 8Z")],
  cut: [P.line(5, 15.5, 19, 15.5)],
});

mk("compression-wear", ["compression wear", "compression sleeve", "compression gear", "压缩衣", "压缩护套"], {
  body: [P.d(rpolyD([[8, 3], [16, 3], [15, 21], [9, 21]], 1.5))],
  cut: [P.line(8, 7.5, 16, 7.5), P.line(8, 12, 16, 12), P.line(8, 16.5, 16, 16.5)],
  cutW: 1.4,
});

mk("socks", ["socks", "sports socks", "袜子", "运动袜"], {
  body: [P.d("M8 3h7v10l4.5 3.5a2.5 2.5 0 0 1-1.5 4.5h-4.5a4 4 0 0 1-2.4-.8l-1.4-1A3 3 0 0 1 8 15.7Z")],
  cut: [P.line(8, 6.5, 15, 6.5)],
});

const upper = "M3 16V10a1 1 0 0 1 1-1h3l2-3.5h4.5L14 9c1.25 1.25 3 1.75 5 2.25 1.75.4 2.5 1.5 2.5 3V16Z";
const cleats = mk("cleats", ["cleats", "football boots", "studs", "boots", "球鞋", "钉鞋", "足球鞋"], {
  body: [P.d(upper)],
  lines: [P.line(5, 16, 5, 19), P.line(9, 16, 9, 19), P.line(15, 16, 15, 19), P.line(19.5, 16, 19.5, 19)],
  cut: [P.line(9.5, 9, 10.75, 10.5), P.line(11.75, 8.5, 13, 10)],
  cutW: 1.4,
  sec: (h) => h.areaD(upper),
});

mk("running-shoes", ["running shoes", "runners", "sneakers", "trainers", "跑鞋", "运动鞋"], {
  body: [P.d(upper), P.d("M3 16h18.5v1.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z")],
  cut: [P.line(3, 16, 21.5, 16), P.line(9.5, 9, 10.75, 10.5), P.line(11.75, 8.5, 13, 10)],
  cutW: 1.4,
  sec: (h) => h.areaD(upper),
});

mk("swimwear", ["swimwear", "swimsuit", "swimming costume", "泳衣", "泳装"], {
  body: [P.d("M7.5 2.5H9V6.5Q12 10 15 6.5V2.5H16.5V7C18.5 9 18.5 11.5 17.5 14L18 18.5C16 18.5 13.5 19.5 12 21.5 10.5 19.5 8 18.5 6 18.5L6.5 14C5.5 11.5 5.5 9 7.5 7Z")],
});

mk("goggles", ["goggles", "swim goggles", "泳镜", "护目镜"], {
  body: [P.rect(3, 8.5, 7.5, 7, 3), P.rect(13.5, 8.5, 7.5, 7, 3)],
  lines: [P.d("M10.5 11.5c1-.75 2-.75 3 0")],
});

mk("cap", ["cap", "baseball cap", "hat", "帽子", "棒球帽"], {
  body: [P.d("M3 16.5V15a8 8 0 0 1 16 0v1.5Z")],
  lines: [P.d("M2.5 16.5h16.5c1.5 0 2.5-.5 3-1.5")],
  cut: [P.d("M11 7.5c-1.75 2-2.5 4.75-2.5 9")],
  cutW: 1.4,
});

mk("headband", ["headband", "sweatband", "head band", "头带", "发带"], {
  body: [P.circle(12, 10, 6.5)],
  lines: [P.d("M5 21.5c.8-2.5 3.6-4 7-4s6.2 1.5 7 4")],
  cut: [P.line(5.8, 7.5, 18.2, 7.5), P.line(5.6, 10.5, 18.4, 10.5)],
  cutW: 1.4,
});

mk("wristband", ["wristband", "sweatband", "wrist band", "护腕", "腕带"], {
  body: [P.d("M5 8a7 2.5 0 0 1 14 0v8a7 2.5 0 0 1-14 0Z")],
  lines: [P.d("M5 8a7 2.5 0 0 0 14 0")],
  cut: [P.d("M5 12a7 2.5 0 0 0 14 0")],
  over: [P.d("M5 8a7 2.5 0 0 0 14 0")],
  cutW: 1.4,
  lineW: 2,
});

mk("fitness-band", ["fitness band", "activity tracker", "fitness tracker", "手环", "运动手环"], {
  body: [P.rect(8.5, 5.5, 7, 13, 3.5)],
  lines: [P.d("M9.75 5.75V2.5h4.5v3.25"), P.d("M9.75 18.25V21.5h4.5v-3.25")],
  cut: [P.line(12, 10, 12, 14)],
});

{
  const unit = P.rect(7.5, 9.5, 9, 8, 2.5);
  const knock = H.rrect(7.5, 9.5, 9, 8, 2.5);
  const strap = clipPrims([P.d("M2.5 11c3 1.25 6 1.75 9.5 1.75S18.5 12.25 21.5 11"), P.d("M2.5 15.5c3 1.25 6 1.75 9.5 1.75s6.5-.5 9.5-1.75")], knock);
  knock.remove();
  const heart = P.d("M12 15.5s-2.25-1.3-2.25-2.9a1.15 1.15 0 0 1 2.25-.5 1.15 1.15 0 0 1 2.25.5c0 1.6-2.25 2.9-2.25 2.9Z");
  mk("heart-rate-strap", ["heart rate strap", "chest strap", "hr monitor", "心率带", "胸带"], {
    body: [unit],
    lines: strap,
    cut: [heart],
    cutW: 1.25,
  });
}

// =====================================================================
// §79 Health & Conditioning
// =====================================================================

const heart = base("heart");
glyph(heart, G.bars, { name: "fitness-level", tags: ["fitness level", "fitness", "condition", "体能水平", "健康等级"] });
glyph(heart, G.moon, { name: "resting-heart-rate", tags: ["resting heart rate", "rhr", "静息心率"] });
badge(heart, "arrow-up", { name: "max-heart-rate", tags: ["max heart rate", "peak heart rate", "最大心率", "峰值心率"] });
glyph(heart, G.gauge, { name: "heart-rate-zone", tags: ["heart rate zone", "hr zone", "training zone", "心率区间", "心率区"] });

mk("oxygen", ["oxygen", "lungs", "spo2", "breathing", "血氧", "肺", "呼吸"], {
  body: [
    P.d("M9.75 8.5c-3 0-6.25 4-6.25 9.5 0 1.75.75 2.75 2.25 2.75 2.25 0 4-1.25 4-3.75Z"),
    P.d("M14.25 8.5c3 0 6.25 4 6.25 9.5 0 1.75-.75 2.75-2.25 2.75-2.25 0-4-1.25-4-3.75Z"),
  ],
  lines: [P.line(12, 3, 12, 10), P.poly([[9.75, 12.5], [12, 10], [14.25, 12.5]])],
});

mk("blood-pressure", ["blood pressure", "sphygmomanometer", "bp", "血压", "血压计"], {
  body: [P.circle(14.5, 9.5, 6), P.circle(5.5, 18.5, 2.5)],
  lines: [P.d("M14.5 15.5c0 3-2 3.5-6.5 3.25")],
  cut: [P.line(14.5, 9.5, 16.75, 7.25)],
  over: [P.dot(14.5, 9.5, 0.1)],
  lineW: 2.5,
});

mk("body-weight", ["body weight", "weight", "scale", "bathroom scale", "体重", "体重秤"], {
  body: [P.rect(3, 3, 18, 18, 4)],
  cut: [P.d("M8 10h8a4 4 0 0 0-8 0Z"), P.line(12, 10, 13.25, 7.75)],
  cutW: 1.4,
});

glyph(base("user"), G.percent, { name: "body-fat", tags: ["body fat", "fat percentage", "bmi", "体脂", "体脂率"] });

const muscleD = shapeD(
  H.sub(
    H.union(H.stadium([2, 18], [14, 17.25], 5), H.disc(9, 14.75, 3.5), H.stadium([14, 17.25], [16.5, 7.5], 4.5), H.disc(16.5, 6, 3)),
    H.rrect(0, 0, 3, 24, 0),
  ),
);
const muscle = mk("muscle-mass", ["muscle mass", "muscle", "strength", "biceps", "肌肉量", "肌肉", "力量"], {
  body: [P.d(muscleD)],
});

{
  const drop = "M12 2.75c3.5 4 6.5 7.75 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.5 8.5 6.75 12 2.75Z";
  const wave = P.d("M6 13.25c1.25-.9 2.5-.9 3.75 0s2.5.9 3.75 0 2.5-.9 3.75 0");
  add({
    name: "hydration",
    tags: ["hydration", "water intake", "hydrate", "补水", "水分"],
    stroke: [P.d(drop), wave],
    fill: (h) => h.sub(h.scaled(h.areaD(drop), 1.12, h.pt(12, 14)), h.band(wave, 1.5)),
    secondary: (h) => h.areaD(drop),
  });
  mk("water", ["water", "drink water", "drop", "饮水", "水"], {
    body: [P.d(drop)],
    cut: [P.d("M9 14.5a3 3 0 0 0 2.25 3")],
    cutW: 1.4,
  });
  mk("electrolyte", ["electrolyte", "electrolytes", "salts", "minerals", "电解质"], {
    body: [P.d(drop)],
    cut: [P.line(7.75, 15, 10.75, 15), P.line(9.25, 13.5, 9.25, 16.5), P.line(13.25, 15, 16.25, 15)],
    cutW: 1.4,
  });
}
// Duotone for hydration: only the water below the level line.
{
  const def = defs.find((d) => d.name === "hydration");
  def.secondary = (h) =>
    h.sub(
      h.areaD("M12 2.75c3.5 4 6.5 7.75 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.5 8.5 6.75 12 2.75Z"),
      h.rrect(0, 0, 24, 13.25, 0),
    );
}

mk("sleep", ["sleep", "rest", "night", "睡眠", "休息"], {
  body: [P.d("M19.5 15A8 8 0 1 1 9 4.5a6.25 6.25 0 0 0 10.5 10.5Z")],
  lines: [P.poly([[14.5, 3.5], [18, 3.5], [14.5, 7.5], [18, 7.5]])],
  sec: (h) => h.areaD("M19.5 15A8 8 0 1 1 9 4.5a6.25 6.25 0 0 0 10.5 10.5Z"),
});

{
  const ring = P.d("M12 3A9 9 0 1 1 3 12");
  const score = (name, tags, inner) =>
    add({
      name,
      tags,
      stroke: [ring, inner],
      fill: (h) => h.union(h.band(ring, 2.75), solid(h, inner, 2)),
      secondary: (h) => h.disc(12, 12, 8),
    });
  score("sleep-score", ["sleep score", "sleep quality", "睡眠评分", "睡眠质量"], P.d("M15.75 13.5A4 4 0 1 1 10.5 8.25a3 3 0 0 0 5.25 5.25Z"));
  score("recovery-score", ["recovery score", "recovery status", "恢复评分", "恢复指数"], P.d("M12 15.75s-3.5-2-3.5-4.5a1.75 1.75 0 0 1 3.5-.9 1.75 1.75 0 0 1 3.5.9c0 2.5-3.5 4.5-3.5 4.5Z"));
  score("readiness", ["readiness", "ready", "training readiness", "准备度", "训练准备度"], bolt([[13, 7.25], [9.25, 12.75], [12, 12.75], [11, 16.75], [14.75, 11.25], [12, 11.25]]));
}

mk("stress", ["stress", "stressed", "tension", "压力", "紧张"], {
  body: [P.circle(12, 12, 9.25)],
  cut: [P.line(7.5, 8, 10, 9.25), P.line(16.5, 8, 14, 9.25), P.poly([[7.5, 16], [9, 14.5], [10.5, 16], [12, 14.5], [13.5, 16], [15, 14.5], [16.5, 16]])],
  cutW: 1.6,
});

{
  const flameD =
    "M12 21.5a7 7 0 0 0 7-7c0-3.5-2-6-4-8 0 2.5-1.25 4-2.75 4.5C12.75 8 11.5 5 9 3c.5 3-1.5 5-2.75 6.75A7 7 0 0 0 5 14.5a7 7 0 0 0 7 7Z";
  const flame = { stroke: [P.d(flameD)], fill: (h) => solid(h, P.d(flameD)), secondary: (h) => h.areaD(flameD) };
  badge(flame, "arrow-down", { name: "calories-burned", tags: ["calories burned", "burn", "kcal", "消耗卡路里", "燃脂"] });
}

{
  const prints = [P.d(ellD(8, 8.5, 2.75, 4.25, -8)), P.d(ellD(8.5, 15.75, 2, 1.75)), P.d(ellD(16, 12.5, 2.75, 4.25, 8)), P.d(ellD(15.5, 19.75, 2, 1.75))];
  mk("steps", ["steps", "footsteps", "step count", "pedometer", "步数", "脚步"], { body: prints });
}

// =====================================================================
// §80 Recovery & Rehabilitation
// =====================================================================

mk("recovery", ["recovery", "recover", "restore", "恢复", "康复"], {
  lines: [P.d("M19.5 12A7.5 7.5 0 1 1 17.3 6.7"), P.poly([[14.3, 6.7], [17.3, 6.7], [17.3, 3.7]])],
  body: [P.d("M12 15.5s-3.5-2-3.5-4.5a1.75 1.75 0 0 1 3.5-.9 1.75 1.75 0 0 1 3.5.9c0 2.5-3.5 4.5-3.5 4.5Z")],
  sec: (h) => h.disc(12, 12, 7.5),
});

mk("rehabilitation", ["rehabilitation", "rehab", "crutch", "walking aid", "康复训练", "复健", "拐杖"], {
  lines: [
    P.circle(10.5, 4.5, 2),
    P.poly([[10.5, 8.5], [10, 14]]),
    P.poly([[10, 14], [7.5, 21]]),
    P.poly([[10, 14], [12, 17.5], [11.5, 21]]),
    P.poly([[10.25, 10], [14.5, 12.5]]),
    P.line(16, 7, 17, 21),
    P.line(14.5, 7, 17.5, 7),
    P.line(14.5, 12.5, 16.4, 12.5),
  ],
  sec: (h) => h.disc(10.5, 4.5, 2),
});

mk("massage", ["massage", "physiotherapy", "physio", "therapy", "按摩", "理疗"], {
  body: [P.rect(9, 10.5, 12, 3.5, 1.75)],
  lines: [
    P.circle(5.5, 12.25, 2),
    P.line(2.5, 16.5, 21.5, 16.5),
    P.line(4.5, 16.5, 4.5, 20.5),
    P.line(19.5, 16.5, 19.5, 20.5),
    P.d("M12.5 8V4.75a1.25 1.25 0 0 1 2.5 0V4a1.25 1.25 0 0 1 2.5 0v4"),
  ],
});

mk("foam-roller", ["foam roller", "roller", "myofascial", "泡沫轴", "筋膜滚轴"], {
  body: [P.d("M5.5 6.5h13a2.5 5.5 0 0 1 0 11h-13a2.5 5.5 0 0 1 0-11Z")],
  lines: [P.d(ellD(5.5, 12, 2.5, 5.5))],
  cut: [P.dot(10.5, 9.5, 0.3), P.dot(15, 9.5, 0.3), P.dot(12.75, 12, 0.3), P.dot(10.5, 14.5, 0.3), P.dot(15, 14.5, 0.3)],
  cutW: 1.5,
  over: [P.d(ellD(5.5, 12, 2.5, 5.5))],
  lineW: 2,
});

{
  const cube = (cx, cy, s, deg) => P.d(rpolyD([[-s, -s], [s, -s], [s, s], [-s, s]].map(([x, y]) => rot([cx + x, cy + y], deg, cx, cy)), 0.6));
  mk("ice-bath", ["ice bath", "cold plunge", "cryotherapy", "冰浴", "冷水浴"], {
    body: [P.d("M3 11.5h18v3a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Z")],
    lines: [cube(8.5, 6.75, 2, 15), cube(15, 6.25, 2, -12)],
    cut: [P.line(6.5, 14.5, 17.5, 14.5)],
    cutW: 1.4,
  });
}

mk("compression-boots", ["compression boots", "recovery boots", "normatec", "压缩靴", "气压恢复靴"], {
  body: [P.d("M9 2.5h7v12.25l4.25 2.1a2 2 0 0 1 1.25 1.85V21H9Z")],
  lines: [P.d("M9 4.5H6a2 2 0 0 0-2 2V21")],
  cut: [P.line(9, 6.5, 16, 6.5), P.line(9, 10.5, 16, 10.5), P.line(9, 14.5, 16, 14.5)],
  cutW: 1.4,
});

{
  const bone = H.sub(
    H.union(H.rrect(5, 10, 14, 4, 0), H.disc(5, 9.75, 2.25), H.disc(5, 14.25, 2.25), H.disc(19, 9.75, 2.25), H.disc(19, 14.25, 2.25)),
    H.band(P.poly([[11.25, 8], [12.75, 10.75], [11.25, 13.25], [12.75, 16]]), 1.75),
  );
  bone.rotate(-45, H.C);
  mk("injury", ["injury", "broken bone", "fracture", "sports injury", "受伤", "骨折", "运动损伤"], { body: [P.d(shapeD(bone))] });
}

{
  const leg = shapeD(H.union(H.stadium([6, 3], [12, 11.5], 4.5), H.stadium([12, 11.5], [8.5, 19.25], 4), H.stadium([8.25, 19.75], [13, 20.25], 3)));
  mk("knee-injury", ["knee injury", "knee pain", "acl", "joint injury", "膝伤", "膝盖受伤", "关节损伤"], {
    body: [P.d(leg)],
    lines: rays([[16.5, 9, 18.5, 7.25], [17, 12, 19.75, 12], [16.5, 15, 18.5, 16.75]]),
  });
}
{
  const foot = shapeD(H.union(H.stadium([11, 3], [11, 16], 4.5), H.stadium([10, 18.5], [18.5, 19], 4)));
  mk("ankle-injury", ["ankle injury", "sprained ankle", "ankle sprain", "脚踝受伤", "崴脚"], {
    body: [P.d(foot)],
    lines: rays([[6.5, 13, 4.5, 11.25], [6, 16, 3.5, 16], [6.25, 19.25, 4, 20.75]]),
  });
}
mk("shoulder-injury", ["shoulder injury", "shoulder pain", "肩伤", "肩部受伤"], {
  body: [P.circle(9.5, 7.5, 3.5), P.d("M2.5 20.5c.55-3.5 3.4-5.75 7-5.75s6.45 2.25 7 5.75Z")],
  lines: rays([[17, 12.5, 19, 10.75], [18.25, 15.5, 21, 15], [19, 18.5, 21.25, 19.75]]),
});
mk("back-injury", ["back injury", "back pain", "spine", "背伤", "腰背受伤", "脊柱"], {
  body: [0, 1, 2, 3].map((i) => P.rect(6.5, 3 + i * 4.75, 7, 3.25, 1.25)),
  lines: rays([[16, 10.5, 18.5, 8.75], [16.5, 13.75, 19.5, 13.75], [16, 17, 18.5, 18.75]]),
});
mk("muscle-injury", ["muscle injury", "strain", "pulled muscle", "肌肉拉伤", "肌肉损伤"], {
  body: [P.d(muscleD)],
  lines: rays([[6.75, 9.25, 5.25, 7.25], [10, 8.5, 10.25, 6], [4.5, 11.5, 2.5, 10.5]]),
});

{
  const star = (cx, cy) =>
    P.d(
      rpolyD(
        Array.from({ length: 8 }, (_, i) => {
          const r = i % 2 === 0 ? 2 : 0.7;
          const a = ((-90 + i * 45) * Math.PI) / 180;
          return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
        }),
        0.3,
      ),
    );
  mk("concussion", ["concussion", "head injury", "dizzy", "脑震荡", "头部受伤"], {
    body: [P.circle(12, 15, 6)],
    lines: [P.d("M4.5 6.5a7.5 2.25 0 0 0 15 0"), star(4.5, 5), star(19.5, 5), star(12, 3.25)],
  });
}

{
  const strip = new H.paper.Path.Rectangle({ point: [2, 8], size: [20, 8], radius: 4 });
  strip.rotate(-45, H.C);
  const pad = new H.paper.Path.Rectangle({ point: [9, 9], size: [6, 6], radius: 1 });
  pad.rotate(-45, H.C);
  const stripD = shapeD(strip);
  const padD = shapeD(pad);
  mk("bandage", ["bandage", "band-aid", "plaster", "wound", "创可贴", "绷带"], {
    body: [P.d(stripD)],
    cut: [P.d(padD)],
    cutW: 1.4,
  });
}

mk("sports-tape", ["sports tape", "athletic tape", "kinesiology tape", "k-tape", "运动胶布", "肌效贴"], {
  body: [P.circle(10, 11, 6.5)],
  lines: [P.d("M10 17.5h11l-1-1.25 1-1.25h-5.9")],
  cut: [P.circle(10, 11, 2.5)],
  cutW: 1.75,
  sec: (h) => h.sub(h.disc(10, 11, 6.5), h.disc(10, 11, 2.5)),
});

mk("medical-cross", ["medical cross", "first aid", "medical", "health care", "医疗十字", "急救", "医疗"], {
  body: [P.d(rpolyD([[9, 3.5], [15, 3.5], [15, 9], [20.5, 9], [20.5, 15], [15, 15], [15, 20.5], [9, 20.5], [9, 15], [3.5, 15], [3.5, 9], [9, 9]], 1))],
});

glyph(base("user"), G.medical, { name: "sports-doctor", tags: ["sports doctor", "team doctor", "physician", "physiotherapist", "队医", "运动医生", "理疗师"] });

// =====================================================================
// §81 Nutrition & Hydration
// =====================================================================

mk("nutrition", ["nutrition", "apple", "diet", "sports nutrition", "营养", "苹果", "饮食"], {
  body: [P.d("M12 7.5c-1.5-1-3-1.25-4.5-.75C5 7.5 3.75 10 3.75 13c0 4.5 3 8 5.25 8 1.25 0 1.75-.5 3-.5s1.75.5 3 .5c2.25 0 5.25-3.5 5.25-8 0-3-1.25-5.5-3.75-6.25-1.5-.5-3-.25-4.5.75Z")],
  lines: [P.d("M12 7.5c0-2 .5-3.5 2-4.5")],
});

mk("healthy-food", ["healthy food", "salad", "vegetables", "健康食品", "沙拉", "蔬菜"], {
  body: [P.d("M3 12.5h18c0 4.5-4 8-9 8s-9-3.5-9-8Z")],
  lines: [P.d(leafD(7.5, 12.5, 9.5, 5.5, 1.5)), P.d(leafD(13, 12.5, 17.5, 6.5, 1.5)), P.line(12, 12.5, 12, 8)],
  sec: (h) => h.areaD("M3 12.5h18c0 4.5-4 8-9 8s-9-3.5-9-8Z"),
});

mk("meal", ["meal", "food", "plate", "dining", "餐食", "用餐", "餐盘"], {
  body: [P.circle(12, 12, 5.25)],
  lines: [P.line(3.5, 3, 3.5, 21), P.d("M2 3v4a1.5 1.5 0 0 0 3 0V3"), P.d("M20.5 21V3c-1.5 1-2 3.5-2 7.5h2")],
  cut: [P.circle(12, 12, 2.75)],
  cutW: 1.4,
});

glyph(base("clipboard"), G.forkKnife, { name: "meal-plan", tags: ["meal plan", "diet plan", "nutrition plan", "膳食计划", "饮食计划", "营养计划"] });

{
  const meat = new H.paper.Path.Ellipse({ center: [14.25, 9.75], radius: [6, 4.75] });
  meat.rotate(-45, H.pt(14.25, 9.75));
  const drum = shapeD(H.union(meat, H.stadium([11, 13], [6, 18], 2.25), H.disc(5.5, 20, 1.6), H.disc(4, 18.5, 1.6)));
  mk("protein", ["protein", "meat", "drumstick", "chicken", "蛋白质", "肉类", "鸡腿"], { body: [P.d(drum)] });
}

mk("carbohydrate", ["carbohydrate", "carbs", "bread", "toast", "碳水化合物", "碳水", "面包"], {
  body: [P.d("M5 10.5a4 4 0 0 1 2-7.5h10a4 4 0 0 1 2 7.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z")],
  cut: [P.d("M8.5 11.5c0-1 .5-2 1.25-2.5")],
  cutW: 1.4,
});

mk("fat", ["fat", "healthy fat", "avocado", "脂肪", "牛油果"], {
  body: [P.d("M12 2.75c2 0 3.5 1.75 4.25 4.75.5 2 3 4 3 7.5a7.25 6.75 0 0 1-14.5 0c0-3.5 2.5-5.5 3-7.5C8.5 4.5 10 2.75 12 2.75Z")],
  cut: [P.circle(12, 15, 2.5)],
  cutW: 1.75,
});

{
  const cap = new H.paper.Path.Rectangle({ point: [3, 8.5], size: [18, 7], radius: 3.5 });
  cap.rotate(-45, H.C);
  mk("supplement", ["supplement", "capsule", "pill", "vitamin", "补剂", "胶囊", "维生素"], {
    body: [P.d(shapeD(cap))],
    cut: [P.line(9.53, 9.53, 14.47, 14.47)],
  });
}

mk("protein-shake", ["protein shake", "shaker", "recovery drink", "蛋白奶昔", "摇摇杯", "恢复饮料"], {
  body: [P.d(rpolyD([[6.75, 8.5], [17.25, 8.5], [16, 21], [8, 21]], 1.5)), P.rect(7, 5, 10, 3.5, 1)],
  lines: [P.d("M10 5V3.5h4V5")],
  cut: [P.line(8, 12.5, 10.5, 12.5), P.line(8.25, 15.5, 10.5, 15.5), P.line(6.75, 8.5, 17.25, 8.5)],
  cutW: 1.4,
});

mk("energy-gel", ["energy gel", "gel", "sports gel", "能量胶", "运动能量胶"], {
  body: [P.d("M10.5 2.5h3v3l3.5 2.5v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8l3.5-2.5Z")],
  cut: [bolt([[12.75, 10], [9.75, 14.25], [12, 14.25], [11.25, 18], [14.25, 13.5], [12, 13.5]])],
  cutW: 1.4,
});

{
  const R = (pts) => pts.map((p) => rot(p, -30));
  const body = P.d(rpolyD(R([[5.5, 8.5], [18.5, 8.5], [18.5, 15.5], [5.5, 15.5]]), 0.75));
  const crimpL = P.poly(R([[5.5, 8.5], [3, 9.5], [4.25, 12], [3, 14.5], [5.5, 15.5]]));
  const crimpR = P.poly(R([[18.5, 8.5], [21, 9.5], [19.75, 12], [21, 14.5], [18.5, 15.5]]));
  const label = [P.line(...R([[9.5, 8.5]])[0], ...R([[9.5, 15.5]])[0]), P.line(...R([[14.5, 8.5]])[0], ...R([[14.5, 15.5]])[0])];
  mk("energy-bar", ["energy bar", "protein bar", "snack bar", "能量棒", "蛋白棒"], {
    body: [body],
    lines: [crimpL, crimpR],
    cut: label,
    cutW: 1.4,
    extra: (h) => h.union(h.area(P.poly(crimpL.pts, true)), h.area(P.poly(crimpR.pts, true))),
  });
}

mk("sports-drink", ["sports drink", "isotonic", "energy drink", "运动饮料", "功能饮料"], {
  body: [P.d(rpolyD([[6.5, 9], [17.5, 9], [16, 21], [8, 21]], 1)), P.rect(5.5, 7, 13, 2, 1)],
  lines: [P.poly([[12.5, 7], [13.5, 3.5], [17, 2.5]])],
  cut: [bolt([[12.75, 11.5], [9.75, 15.5], [12, 15.5], [11.25, 19], [14.25, 14.75], [12, 14.75]]), P.line(5.5, 9, 18.5, 9)],
  cutW: 1.4,
});

// =====================================================================
// Award variants built on equipment / apparel bases
// =====================================================================

badge(jersey, "star", { name: "best-player", tags: ["best player", "mvp", "most valuable player", "最佳球员", "MVP"] });
badge(goalNet, "star", { name: "best-scorer", tags: ["best scorer", "top scorer", "最佳射手", "金靴射手"] });
badge(cleats, "star", { name: "golden-boot", tags: ["golden boot", "top scorer award", "金靴奖", "金靴"] });
badge(gloves, "star", { name: "golden-glove", tags: ["golden glove", "best goalkeeper", "金手套", "最佳门将"] });
badge(base("domain"), "star", { name: "world-record", tags: ["world record", "wr", "世界纪录"] });
badge(base("stopwatch"), "star", { name: "personal-record", tags: ["personal record", "personal best", "pr", "pb", "个人纪录", "个人最佳"] });
badge(ball, "check", { name: "return-to-play", tags: ["return to play", "cleared to play", "back in action", "伤愈复出", "重返赛场"] });

// Drawn identically (or nearly so) to another icon, so these names alias it.
const aliases = {
  trophy: ["cup"],
  "second-place": ["runner-up"],
  "sports-hall": ["gymnasium", "sports-facility"],
  "training-ground": ["practice-field"],
  "press-conference": ["press-room"],
  stands: ["tribune", "bleachers"],
  "gym-equipment": ["sports-equipment"],
  pads: ["guards"],
  jersey: ["sportswear"],
  jacket: ["tracksuit"],
  watch: ["smartwatch"],
  temperature: ["body-temperature"],
  "battery-low": ["fatigue"],
  trigger: ["power"],
  rehabilitation: ["rehab"],
  massage: ["physiotherapy"],
  "sports-doctor": ["physiotherapist"],
  "knee-injury": ["joint-injury"],
  "medical-cross": ["first-aid"],
  "sports-tape": ["kinesiology-tape"],
  nutrition: ["sports-nutrition"],
  "meal-plan": ["nutrition-plan"],
  "protein-shake": ["recovery-drink"],
};

module.exports = { defs, aliases };
