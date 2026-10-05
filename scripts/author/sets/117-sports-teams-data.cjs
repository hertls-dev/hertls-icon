// Set 117: Sports — Teams & Clubs, Athletes, Coaching & Training, Tactics, Sports Analytics,
// Score & Timing, Ranking & Standings (sports-icon-library §67–§73).
// Families share one base each (jersey, runner, user, pitch, score panel, table, stopwatch…)
// plus a corner glyph; synonyms are aliases.
const path = require("node:path");
const { P, h: H, rpolyD, clipPrims, rotateDef, withBadge, BADGES, paper } = require("../lib.cjs");

const SPORTS = ["sports"];

// Existing icons used as bases (core file and earlier system / media sets).
const lookup = (file, name) => {
  const mod = require(path.resolve(__dirname, file));
  const d = (Array.isArray(mod) ? mod : mod.defs).find((x) => x.name === name);
  if (!d) throw new Error(`missing base ${name}`);
  return d;
};
const core = (name) => lookup("../icons.cjs", name);

const defs = [];
/** Sports icons never inherit a base's categories or its aliases. */
const add = (def) => {
  const { aliases: _aliases, ...rest } = def;
  const full = { ...rest, categories: SPORTS };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
/** Rounded polygon grown by `g` (fill silhouettes). */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));
const knock = (h, prims, w = 1.75) => h.union(prims.map((p) => (p.t === "dot" ? h.disc(p.x, p.y, p.r + 1) : h.band(p, w))));
const rp = (pts, r = 0.75) => P.d(rpolyD(pts, r));
/** Short dashes along a path (centerline segments, each a small polyline). */
function dashes(d, dash, gap) {
  const p = new paper.Path(d);
  const L = p.length;
  const out = [];
  for (let s = 0; s < L - 0.2; s += dash + gap) {
    const e = Math.min(L, s + dash);
    const pts = [];
    const n = 4;
    for (let i = 0; i <= n; i++) {
      const q = p.getPointAt(s + ((e - s) * i) / n);
      pts.push([q.x, q.y]);
    }
    out.push(P.poly(pts));
  }
  p.remove();
  return out;
}
const star = (cx, cy, R, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const rr = i % 2 === 0 ? R : r;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  });
const polygon = (cx, cy, r, n, rot = -90) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((rot + (i * 360) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });

/** Like withBadge, for a glyph that isn't in the shared BADGES table (drawn around 18,18). */
function withGlyph(def, glyph, overrides) {
  const knockItem = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(def.stroke, knockItem), ...glyph];
  knockItem.remove();
  return {
    ...def,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(def.fill(h), h.disc(18, 18, 6)), bands(h, glyph, 2.5)),
    secondary: (h) => h.sub(def.secondary(h), h.disc(18, 18, 5.5)),
  };
}
/** Badge variant: a lib BADGES name or a local glyph (array of prims). */
const badge = (b, g, name, tags) => add((typeof g === "string" ? withBadge : withGlyph)(b, g, { name, tags }));
const mk = (name, tags, stroke, fill, secondary) => add({ name, tags, stroke, fill, secondary });

// ---------- corner glyphs (around 18,18) ----------
const G = {
  sprout: [P.line(18, 21.75, 18, 17.25), P.d("M18 18.5c-2.4 0-3.5-1.3-3.5-3.5 2.2 0 3.5 1.2 3.5 3.5"), P.d("M18 17.25c0-2.2 1.3-3.5 3.5-3.5 0 2.2-1.3 3.5-3.5 3.5")],
  chevrons: [P.poly([[15, 17], [18, 14.75], [21, 17]]), P.poly([[15, 21], [18, 18.75], [21, 21]])],
  play: [rp([[15.75, 14.75], [21, 18], [15.75, 21.25]], 0.6)],
  bandage: [rp([[14.4, 19.2], [19.2, 14.4], [21.6, 16.8], [16.8, 21.6]], 1.2), P.dot(18, 18, 0.3)],
  card: [rp([[15.6, 14.6], [19.9, 15.4], [18.9, 21.4], [14.6, 20.6]], 0.6)],
  exit: [P.poly([[17, 14.75], [15, 14.75], [15, 21.25], [17, 21.25]]), P.line(17.75, 18, 21.5, 18), P.poly([[19.75, 16.25], [21.5, 18], [19.75, 19.75]])],
  bars: [P.line(15, 21, 15, 18.5), P.line(18, 21, 18, 15), P.line(21, 21, 21, 17)],
  zigzag: [P.poly([[14.5, 20.5], [16.5, 16.75], [18.5, 19.25], [21.5, 15]])],
  coin: [P.circle(18, 18, 3.25), P.line(18, 16.5, 18, 19.5)],
  exchange: [
    P.line(15, 16, 21, 16),
    P.poly([[19.5, 14.5], [21, 16], [19.5, 17.5]]),
    P.line(21, 20, 15, 20),
    P.poly([[16.5, 18.5], [15, 20], [16.5, 21.5]]),
  ],
  whistle: [P.circle(16.75, 19, 2.5), P.poly([[16.75, 16.5], [21.5, 16.5], [21.5, 18.5], [19.25, 18.5]])],
  briefcase: [P.rect(14.5, 16.5, 7, 5, 1), P.d("M16.5 16.5v-1a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1")],
  idBadge: [P.rect(15, 15, 6, 7, 1), P.dot(18, 17.4, 0.3), P.line(17, 19.9, 19, 19.9)],
  clipboard: [P.rect(14.75, 15.5, 6.5, 6.25, 1), P.line(16.75, 14.5, 19.25, 14.5)],
  stopwatch: [P.circle(18, 18.75, 2.9), P.line(16.75, 14.25, 19.25, 14.25), P.line(18, 18.75, 18, 17.25)],
  pulse: [P.poly([[14.25, 18.5], [15.75, 18.5], [16.9, 15.75], [18.9, 20.75], [20, 18.5], [21.75, 18.5]])],
  dumbbell: [P.line(15.5, 18, 20.5, 18), P.line(15, 15.75, 15, 20.25), P.line(21, 15.75, 21, 20.25)],
  goal: [P.poly([[14.5, 21.5], [14.5, 15], [21.5, 15], [21.5, 21.5]]), P.line(18, 15, 18, 21.5)],
  pie: [P.circle(18, 18, 3.25), P.poly([[18, 14.75], [18, 18], [21.25, 18]])],
  binoculars: [P.circle(15.6, 19.6, 1.85), P.circle(20.4, 19.6, 1.85), P.line(14.5, 17.5, 15.25, 14.75), P.line(21.5, 17.5, 20.75, 14.75), P.line(17.5, 19.25, 18.5, 19.25)],
  cone: [P.line(14.5, 21.25, 21.5, 21.25), P.poly([[15.9, 21.25], [17.4, 14.75], [18.6, 14.75], [20.1, 21.25]])],
  restore: [P.d("M15 18a3 3 0 1 0 .9-2.15"), P.poly([[15.5, 13.75], [15.5, 16], [17.75, 16]])],
  bolt: [rp([[18.75, 14.25], [15.25, 18.75], [18, 18.75], [17.25, 21.75], [20.75, 17.25], [18, 17.25]], 0.3)],
  upDown: [P.line(16, 21, 16, 15), P.poly([[14.5, 16.5], [16, 15], [17.5, 16.5]]), P.line(20, 15, 20, 21), P.poly([[18.5, 19.5], [20, 21], [21.5, 19.5]])],
  percent: [P.line(15, 21, 21, 15), P.dot(15.5, 15.75, 0.45), P.dot(20.5, 20.25, 0.45)],
  equal: [P.line(15, 16.5, 21, 16.5), P.line(15, 19.75, 21, 19.75)],
  plusMinus: [P.line(18, 14.25, 18, 18.75), P.line(15.75, 16.5, 20.25, 16.5), P.line(15.5, 21.25, 20.5, 21.25)],
  bracket: [P.poly([[14.75, 15], [17.75, 15], [17.75, 21], [14.75, 21]]), P.line(17.75, 18, 21.5, 18)],
  globe: [P.circle(18, 18, 3.25), P.line(14.75, 18, 21.25, 18), P.d("M18 14.75c-1.4 1.8-1.4 4.7 0 6.5")],
  flag: [P.d("M15.5 21.75v-7.25h5l-1.25 2 1.25 2h-5")],
  home: [rp([[15, 21.25], [15, 17.5], [18, 15], [21, 17.5], [21, 21.25]], 0.6)],
  droplet: [P.d("M18 14.5c-1.6 2-2.75 3.6-2.75 4.9a2.75 2.75 0 0 0 5.5 0c0-1.3-1.15-2.9-2.75-4.9Z")],
  two: [P.d("M15.75 16.25a2.25 2.25 0 1 1 3.9 1.5l-3.9 3.5h4.5")],
  ball: [P.circle(18, 18, 3.4), rp(polygon(18, 18, 1.1, 5), 0.2)],
};

// =====================================================================
// Shared bases (not exported themselves)
// =====================================================================
const user = core("user");
const calendar = core("calendar");
const heart = core("heart");
const stopwatch = lookup("./63-time-task.cjs", "stopwatch");
const trophy = lookup("./92-geo-calendar-objects.cjs", "trophy");
const hot = lookup("./40-status-forms.cjs", "hot");
const ranking = lookup("./91-analytics-dashboard.cjs", "ranking");

// ---------- jersey (V-neck shirt) ----------
const jerseyPts = (dx = 0, dy = 0, s = 1) =>
  [[8.5, 3.5], [3, 6], [2.25, 10.75], [6, 11.5], [6, 20.5], [18, 20.5], [18, 11.5], [21.75, 10.75], [21, 6], [15.5, 3.5], [12, 6.5]].map(([x, y]) => [
    12 + (x - 12) * s + dx,
    12 + (y - 12) * s + dy,
  ]);
const JERSEY = jerseyPts();
const jersey = {
  stroke: [P.d(rpolyD(JERSEY, 1))],
  fill: (h) => grown(h, JERSEY, 1, 0.75),
  secondary: (h) => h.areaD(rpolyD(JERSEY, 1)),
};

// ---------- squad: two jerseys, the back one peeking out ----------
const squad = (() => {
  const front = jerseyPts(-2.5, 2, 0.78);
  const back = jerseyPts(3, -2.25, 0.72);
  const frontD = rpolyD(front, 0.9);
  const backD = rpolyD(back, 0.9);
  const k = H.union(H.areaD(frontD), H.band(P.d(frontD), 3.5));
  const backStroke = clipPrims([P.d(backD)], k);
  k.remove();
  return {
    stroke: [P.d(frontD), ...backStroke],
    fill: (h) => h.union(grown(h, front, 0.9, 0.75), h.sub(grown(h, back, 0.9, 0.75), grown(h, front, 0.9, 2))),
    secondary: (h) => h.areaD(frontD),
  };
})();

// ---------- runner (athlete pictogram, kept up-left so a badge fits) ----------
const runner = (() => {
  const limbs = [
    P.line(12.5, 8.75, 10.5, 13.5),
    P.poly([[6.75, 11.25], [8.75, 8.5], [12.5, 8.75], [14.5, 11.5], [17, 11]]),
    P.poly([[10.5, 13.5], [13.25, 16], [11.5, 20.5]]),
    P.poly([[10.5, 13.5], [8, 17], [4, 17.75]]),
  ];
  return {
    stroke: [P.circle(14, 4.75, 2), ...limbs],
    fill: (h) => h.union(h.disc(14, 4.75, 2.9), bands(h, limbs, 2.9)),
    secondary: (h) => h.disc(14, 4.75, 2),
  };
})();

// ---------- player card (vertical trading card with a bust) ----------
const playerCard = (() => {
  const bust = [P.circle(12, 9, 2.75), P.d("M7.75 17.5a4.25 4.25 0 0 1 8.5 0")];
  return {
    stroke: [P.rect(4.5, 2.5, 15, 19, 2.5), ...bust],
    fill: (h) => h.sub(h.rrect(3.75, 1.75, 16.5, 20.5, 3.25), knock(h, bust)),
    secondary: (h) => h.rrect(4.5, 2.5, 15, 19, 2.5),
  };
})();

// ---------- soccer ball ----------
function ballParts(cx, cy, r) {
  const pent = polygon(cx, cy, r * 0.37, 5);
  const spokes = pent.map(([x, y]) => {
    const dx = x - cx;
    const dy = y - cy;
    const l = Math.hypot(dx, dy);
    return P.line(x, y, cx + (dx / l) * r, cy + (dy / l) * r);
  });
  const inner = [rp(pent, 0.3), ...spokes];
  return {
    stroke: [P.circle(cx, cy, r), ...inner],
    fill: (h) => h.sub(h.disc(cx, cy, r + 0.75), knock(h, spokes, 1.5), h.band(inner[0], 1.5)),
    secondary: (h) => h.disc(cx, cy, r),
    inner,
  };
}
const ball = ballParts(12, 12, 9);

// ---------- clipboard ----------
const clipboardBase = (inner) => ({
  stroke: [P.rect(4.5, 4, 15, 17.5, 2.5), P.rect(8.5, 2.5, 7, 3.5, 1.25), ...inner],
  fill: (h) => h.sub(h.union(h.rrect(3.75, 3.25, 16.5, 19, 3.25), h.rrect(7.75, 1.75, 8.5, 5, 1.75)), knock(h, inner), h.band(P.line(9.5, 6.75, 14.5, 6.75), 1.25)),
  secondary: (h) => h.rrect(4.5, 4, 15, 17.5, 2.5),
});

// ---------- landscape pitch ----------
const PITCH = P.rect(2.5, 4.5, 19, 15, 2);
const HALF = P.line(12, 4.5, 12, 19.5);
const pitch = (inner, secondary) => ({
  stroke: [PITCH, ...inner],
  fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 2.75), knock(h, inner, 1.5)),
  secondary: secondary ?? ((h) => h.rrect(2.5, 4.5, 19, 15, 2)),
});

// ---------- score panel "1:0" ----------
const scorePanel = (() => {
  const inner = [P.poly([[6.5, 8], [8.25, 6.75], [8.25, 13]]), P.dot(12, 8.5, 0.35), P.dot(12, 11.25, 0.35), P.rect(14.75, 6.75, 3.5, 6.25, 1.75)];
  return {
    stroke: [P.rect(2.5, 3.5, 19, 13, 2.5), ...inner],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 14.5, 3.25), knock(h, inner)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 13, 2.5),
  };
})();

// ---------- standings table ----------
const table = (() => {
  const inner = [P.line(3, 8, 21, 8), P.dot(7, 12, 0.35), P.line(10, 12, 17, 12), P.dot(7, 16.25, 0.35), P.line(10, 16.25, 15, 16.25)];
  return {
    stroke: [P.rect(3, 3, 18, 18, 2.5), ...inner],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.25), knock(h, inner)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
  };
})();

// ---------- stats chart (axes + bars) ----------
const stats = (() => {
  const bars = [P.line(8, 16.5, 8, 12), P.line(12.5, 16.5, 12.5, 7), P.line(17, 16.5, 17, 10)];
  const axes = P.poly([[3.5, 3.5], [3.5, 20.5], [20.5, 20.5]]);
  return {
    stroke: [axes, ...bars],
    fill: (h) => h.union(h.band(axes, 2.75), bands(h, bars, 3.25)),
    secondary: (h) => h.rrect(3.5, 6, 17, 14.5, 0.5),
  };
})();

// ---------- goal frame with net ----------
const goal = (() => {
  const frame = P.poly([[2.5, 19.5], [2.5, 5.5], [21.5, 5.5], [21.5, 19.5]]);
  const net = [P.line(8.75, 5.5, 8.75, 19.5), P.line(15.25, 5.5, 15.25, 19.5), P.line(2.5, 12.5, 21.5, 12.5)];
  return {
    stroke: [frame, ...net],
    fill: (h) => h.union(h.sub(h.rrect(1.25, 4.25, 21.5, 15.25, 1.25), knock(h, net, 1.25)), h.band(frame, 2.75)),
    secondary: (h) => h.rrect(2.5, 5.5, 19, 14, 0.5),
  };
})();

// ---------- board on a handle (substitution / added-time board) ----------
const board = (inner) => ({
  stroke: [P.rect(2.5, 3, 19, 13, 2.5), P.line(12, 16, 12, 21), ...inner],
  fill: (h) => h.union(h.sub(h.rrect(1.75, 2.25, 20.5, 14.5, 3.25), knock(h, inner)), h.band(P.line(12, 16, 12, 21), 3)),
  secondary: (h) => h.rrect(2.5, 3, 19, 13, 2.5),
});

// =====================================================================
// §67 Teams & Clubs
// =====================================================================
add({ name: "squad", tags: ["squad", "team kit", "players", "阵容", "球队阵容", "队员"], ...squad });
badge(squad, G.two, "reserve-team", ["reserve team", "b team", "second team", "预备队", "二队", "替补队"]);
badge(squad, G.bars, "team-stats", ["team stats", "team statistics", "球队数据", "团队统计"]);
badge(jersey, G.sprout, "youth-team", ["youth team", "junior team", "u21", "青年队", "梯队", "青训队"]);
badge(jersey, G.droplet, "team-color", ["team color", "kit color", "club colors", "球队颜色", "队服颜色", "主色"]);
badge(jersey, G.home, "home-team", ["home team", "home side", "hosts", "主队", "主场球队"]);
badge(jersey, "arrow-right", "away-team", ["away team", "visitors", "away side", "客队", "客场球队"]);
badge(jersey, G.zigzag, "team-form", ["team form", "recent form", "form guide", "球队状态", "近期战绩"]);
{
  const seven = P.poly([[9.5, 10.5], [14.5, 10.5], [11.25, 17]]);
  mk("player-number", ["player number", "shirt number", "jersey number", "球衣号码", "号码"], [...jersey.stroke, seven], (h) => h.sub(jersey.fill(h), h.band(seven, 1.75)), jersey.secondary);
}
{
  const vest = [[9, 3.5], [6.5, 3.5], [6, 8.5], [4.75, 11], [4.75, 20.5], [19.25, 20.5], [19.25, 11], [18, 8.5], [17.5, 3.5], [15, 3.5], [12, 7.75]];
  const hem = P.line(4.75, 16.5, 19.25, 16.5);
  mk(
    "training-bib",
    ["training bib", "pinnie", "vest", "训练背心", "分队服", "号码背心"],
    [rp(vest, 1), hem],
    (h) => h.sub(grown(h, vest, 1, 0.75), h.band(hem, 1.5)),
    (h) => h.areaD(rpolyD(vest, 1)),
  );
}

// roster: a sheet of players; starting-lineup checks it
{
  const rows = [P.dot(8, 8, 0.6), P.line(11, 8, 16.5, 8), P.dot(8, 12, 0.6), P.line(11, 12, 16.5, 12), P.dot(8, 16, 0.6), P.line(11, 16, 14.5, 16)];
  const roster = mk(
    "roster",
    ["roster", "team sheet", "player list", "名单", "球员名单", "花名册"],
    [P.rect(3.5, 3, 17, 18, 2.5), ...rows],
    (h) => h.sub(h.rrect(2.75, 2.25, 18.5, 19.5, 3.25), knock(h, rows)),
    (h) => h.rrect(3.5, 3, 17, 18, 2.5),
  );
  badge(roster, "check", "starting-lineup", ["starting lineup", "first team", "starters", "首发阵容", "首发名单", "首发"]);
}

// bench
{
  const back = P.rect(3.5, 4.5, 17, 4, 1.5);
  const seat = P.rect(2.5, 11.5, 19, 3, 1.5);
  const legs = [P.line(6, 8.5, 6, 11.5), P.line(18, 8.5, 18, 11.5), P.line(6, 14.5, 6, 20), P.line(18, 14.5, 18, 20)];
  mk(
    "bench",
    ["bench", "substitutes bench", "dugout", "替补席", "板凳", "长椅"],
    [back, seat, ...legs],
    (h) => h.union(h.rrect(2.5, 3.5, 19, 6, 2.25), h.rrect(1.5, 10.5, 21, 5, 2.25), bands(h, legs, 2.75)),
    (h) => h.union(h.rrect(3.5, 4.5, 17, 4, 1.5), h.rrect(2.5, 11.5, 19, 3, 1.5)),
  );
}

// substitute: the fourth official's board, one in / one out
{
  const arrows = [P.line(8.5, 13, 8.5, 6), P.poly([[6, 8.5], [8.5, 6], [11, 8.5]]), P.line(15.5, 6, 15.5, 13), P.poly([[13, 10.5], [15.5, 13], [18, 10.5]])];
  add({ name: "substitute", tags: ["substitute", "substitution", "sub", "player change", "替补", "换人", "替换球员"], ...board(arrows) });
  const plus3 = [P.line(5.5, 9.5, 10, 9.5), P.line(7.75, 7.25, 7.75, 11.75), P.d("M13.25 6.25h4.25l-2.25 2.75a2 2 0 1 1-2 3.4")];
  add({ name: "added-time", tags: ["added time", "injury time", "extra minutes", "补时", "伤停补时", "补时牌"], ...board(plus3) });
}

// academy: mortarboard over a ball
{
  const cap = rp([[12, 2.5], [21.5, 6.75], [12, 11], [2.5, 6.75]], 0.6);
  const tassel = P.line(19, 8, 19, 11.5);
  const b = ballParts(12, 16.75, 4.5);
  const k = H.union(H.areaD(rpolyD([[12, 2.5], [21.5, 6.75], [12, 11], [2.5, 6.75]], 0.6)), H.band(cap, 3));
  const ballStroke = clipPrims([P.circle(12, 16.75, 4.5)], k);
  k.remove();
  mk(
    "academy",
    ["academy", "youth academy", "training school", "青训学院", "足球学校", "学院"],
    [cap, tassel, ...ballStroke, b.inner[0]],
    (h) => h.union(h.sub(h.disc(12, 16.75, 5.25), h.band(b.inner[0], 1.5), grown(h, [[12, 2.5], [21.5, 6.75], [12, 11], [2.5, 6.75]], 0.6, 1.75)), grown(h, [[12, 2.5], [21.5, 6.75], [12, 11], [2.5, 6.75]], 0.6, 0.75), h.band(tassel, 2.75)),
    (h) => h.areaD(rpolyD([[12, 2.5], [21.5, 6.75], [12, 11], [2.5, 6.75]], 0.6)),
  );
}

// captain armbands
{
  const band = "M3.5 7.25c5.7-1.6 11.3-1.6 17 0v9.5c-5.7-1.6-11.3-1.6-17 0Z";
  const arm = (name, tags, letter) =>
    mk(name, tags, [P.d(band), letter], (h) => h.sub(h.union(h.areaD(band), h.band(P.d(band), 1.5)), h.band(letter, 1.75)), (h) => h.areaD(band));
  arm("team-captain", ["captain", "armband", "skipper", "队长", "队长袖标", "袖标"], P.d("M14.25 9.6a3 3 0 1 0 0 4.8"));
  arm("vice-captain", ["vice captain", "deputy captain", "副队长", "副队长袖标"], P.poly([[9.25, 9], [12, 15], [14.75, 9]]));
}

// staff roles: person + role glyph
badge(user, G.briefcase, "team-manager", ["team manager", "manager", "club manager", "球队经理", "领队", "经理"]);
badge(user, G.whistle, "team-coach", ["team coach", "head coach", "coach", "主教练", "教练"]);
badge(user, G.idBadge, "team-staff", ["team staff", "staff", "backroom staff", "工作人员", "球队职员", "教练组"]);

// team-logo-placeholder: crest with a dashed inner slot
{
  const crest = "M12 2.75l8 2.75v5.75c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V5.5Z";
  const inner = dashes("M12 7.25l4 1.4v2.85c0 2.6-1.7 4.4-4 5.25-2.3-.85-4-2.65-4-5.25V8.65Z", 1.4, 1.5);
  mk(
    "team-logo-placeholder",
    ["team logo", "crest placeholder", "club badge", "队徽占位", "队徽", "俱乐部徽章"],
    [P.d(crest), ...inner],
    (h) => h.sub(h.union(h.areaD(crest), h.band(P.d(crest), 1.5)), knock(h, inner, 1.5)),
    (h) => h.areaD(crest),
  );
}

// clubhouse: house with a pennant
{
  const house = [[4, 21], [4, 13], [12, 7.5], [20, 13], [20, 21]];
  const pole = P.line(12, 7.5, 12, 2.5);
  const pennant = rp([[12, 2.5], [16.5, 4], [12, 5.5]], 0.5);
  const door = P.poly([[10, 21], [10, 16], [14, 16], [14, 21]]);
  mk(
    "clubhouse",
    ["clubhouse", "club house", "pavilion", "俱乐部会所", "会所", "球队会所"],
    [rp(house, 1), pole, pennant, door],
    (h) => h.union(h.sub(grown(h, house, 1, 0.75), h.rrect(10.75, 16.75, 2.5, 6, 0.5)), h.band(pole, 2.5), grown(h, [[12, 2.5], [16.5, 4], [12, 5.5]], 0.5, 0.75)),
    (h) => h.areaD(rpolyD(house, 1)),
  );
}

// locker-room: two lockers with vents
{
  const inner = [P.line(12, 3, 12, 21), P.line(6, 6.5, 9.5, 6.5), P.line(6, 9, 9.5, 9), P.line(14.5, 6.5, 18, 6.5), P.line(14.5, 9, 18, 9), P.line(9.25, 13, 9.25, 15), P.line(14.75, 13, 14.75, 15)];
  mk(
    "locker-room",
    ["locker room", "changing room", "dressing room", "lockers", "更衣室", "储物柜"],
    [P.rect(3.5, 3, 17, 18, 2), ...inner],
    (h) => h.sub(h.rrect(2.75, 2.25, 18.5, 19.5, 2.75), knock(h, inner, 1.5)),
    (h) => h.rrect(3.5, 3, 17, 18, 2),
  );
}

// team-bus: front view
{
  const inner = [P.rect(7, 6, 10, 5.5, 1), P.dot(8, 15, 0.5), P.dot(16, 15, 0.5)];
  const wheels = [P.line(7.5, 18.5, 7.5, 21), P.line(16.5, 18.5, 16.5, 21)];
  const mirrors = [P.line(4.5, 8, 2.75, 8), P.line(19.5, 8, 21.25, 8)];
  mk(
    "team-bus",
    ["team bus", "coach bus", "bus", "球队大巴", "大巴", "巴士"],
    [P.rect(4.5, 3, 15, 15.5, 3), ...inner, ...wheels, ...mirrors],
    (h) => h.union(h.sub(h.rrect(3.75, 2.25, 16.5, 17, 3.75), knock(h, inner, 1.5)), bands(h, wheels, 3), bands(h, mirrors, 2.75)),
    (h) => h.rrect(4.5, 3, 15, 15.5, 3),
  );
}

// =====================================================================
// §68 Athletes — the runner with a status glyph, players with data glyphs
// =====================================================================
badge(runner, "star", "professional-athlete", ["professional athlete", "pro", "elite athlete", "职业运动员", "职业选手"]);
badge(runner, "heart", "amateur-athlete", ["amateur athlete", "amateur", "hobbyist", "业余运动员", "业余选手"]);
badge(runner, G.sprout, "rookie", ["rookie", "newcomer", "debut", "新秀", "新人", "菜鸟"]);
badge(runner, G.chevrons, "veteran", ["veteran", "experienced", "senior player", "老将", "资深球员"]);
badge(runner, G.play, "starter", ["starter", "starting player", "首发球员", "主力"]);
badge(runner, G.bandage, "injured-player", ["injured player", "injury", "伤病球员", "伤员", "受伤"]);
badge(runner, G.card, "suspended-player", ["suspended player", "suspension", "red card", "停赛球员", "停赛", "禁赛"]);
badge(runner, "dot", "active-player", ["active player", "active", "playing", "现役球员", "在役", "活跃球员"]);
badge(runner, G.exit, "retired-player", ["retired player", "retirement", "退役球员", "退役"]);
badge(runner, "unlock", "free-agent", ["free agent", "unattached", "out of contract", "自由球员", "自由身"]);

add({ name: "player-card", tags: ["player card", "trading card", "球员卡", "球星卡"], ...playerCard });
badge(playerCard, G.bars, "player-statistics", ["player statistics", "player stats", "球员数据", "球员统计"]);
badge(playerCard, "star", "player-rating", ["player rating", "player score", "球员评分", "评分"]);
badge(user, G.zigzag, "player-form", ["player form", "form", "condition", "球员状态", "竞技状态"]);
badge(user, G.coin, "player-value", ["player value", "market value", "transfer value", "身价", "球员身价", "市场价值"]);
badge(user, G.exchange, "player-transfer", ["player transfer", "transfer", "signing", "球员转会", "转会"]);

// =====================================================================
// §69 Coaching & Training
// =====================================================================
badge(user, G.clipboard, "assistant-coach", ["assistant coach", "assistant", "助理教练", "助教"]);
badge(user, G.stopwatch, "trainer", ["trainer", "personal trainer", "训练师", "教练员"]);
badge(user, G.pulse, "fitness-coach", ["fitness coach", "conditioning coach", "体能教练", "健身教练"]);
badge(user, G.dumbbell, "strength-coach", ["strength coach", "strength and conditioning", "力量教练"]);
badge(user, G.goal, "goalkeeper-coach", ["goalkeeper coach", "keeper coach", "门将教练", "守门员教练"]);
badge(user, G.pie, "analyst", ["analyst", "performance analyst", "data analyst", "分析师", "数据分析师"]);
badge(user, G.binoculars, "scout", ["scout", "talent scout", "scouting", "球探", "选材"]);

// training cone
const cone = (() => {
  const body = [[10.5, 3.5], [13.5, 3.5], [17.5, 19.5], [6.5, 19.5]];
  const stripe = P.line(8.75, 11.5, 15.25, 11.5);
  const base = P.line(3.5, 20, 20.5, 20);
  return {
    stroke: [rp(body, 1), stripe, base],
    fill: (h) => h.union(h.sub(grown(h, body, 1, 0.75), h.band(P.line(5, 11.5, 19, 11.5), 1.75)), h.band(base, 3)),
    secondary: (h) => h.areaD(rpolyD(body, 1)),
  };
})();
add({ name: "training-cone", tags: ["training cone", "traffic cone", "cone", "训练锥", "标志桶", "锥桶"], ...cone });
badge(cone, "clock", "training-session", ["training session", "practice session", "训练课", "训练时段"]);

// marker cone: low saucer dome
{
  const dome = "M5 17.5C5.5 13 8 10 10.5 9.5h3c2.5.5 5 3.5 5.5 8Z";
  const brim = P.rect(2.5, 17.5, 19, 3, 1.5);
  mk(
    "marker-cone",
    ["marker cone", "disc cone", "saucer cone", "标志碟", "标志盘", "碟形标志"],
    [P.d(dome), brim],
    (h) => h.union(h.areaD(dome), h.band(P.d(dome), 1.5), h.rrect(1.5, 16.5, 21, 5, 2.5)),
    (h) => h.areaD(dome),
  );
}

// training ladder
{
  const rails = [P.line(7, 3, 7, 21), P.line(17, 3, 17, 21)];
  const rungs = [P.line(7, 6.5, 17, 6.5), P.line(7, 10.25, 17, 10.25), P.line(7, 14, 17, 14), P.line(7, 17.75, 17, 17.75)];
  mk(
    "training-ladder",
    ["training ladder", "agility ladder", "speed ladder", "敏捷梯", "绳梯", "训练梯"],
    [...rails, ...rungs],
    (h) => bands(h, [...rails, ...rungs], 2.75),
    (h) => h.rrect(7, 6.5, 10, 11.25, 0),
  );
}

// training hurdle
{
  const legs = [P.poly([[6, 9.5], [6, 20], [9.5, 20]]), P.poly([[18, 9.5], [18, 20], [21.5, 20]])];
  mk(
    "training-hurdle",
    ["training hurdle", "hurdle", "agility hurdle", "训练栏架", "栏架", "跨栏"],
    [P.rect(3, 5.5, 18, 4, 1.5), ...legs],
    (h) => h.union(h.rrect(2, 4.5, 20, 6, 2.25), bands(h, legs, 2.75)),
    (h) => h.rrect(3, 5.5, 18, 4, 1.5),
  );
}

// training ball
badge(ball, G.cone, "training-ball", ["training ball", "practice ball", "训练球", "练习球"]);

// drill: a zigzag run between cones
{
  const run = P.poly([[3.5, 19], [8, 9], [12.5, 17], [17.5, 6]]);
  const head = P.poly([[14.6, 6.9], [17.5, 6], [18.3, 8.9]]);
  const cones = [rp([[6.75, 21], [9.25, 21], [8, 18.25]], 0.4), rp([[15.25, 21], [17.75, 21], [16.5, 18.25]], 0.4), rp([[11.25, 6.5], [13.75, 6.5], [12.5, 3.75]], 0.4)];
  mk(
    "drill",
    ["drill", "exercise", "practice drill", "训练项目", "练习", "折返跑"],
    [run, head, ...cones],
    (h) => h.union(bands(h, [run, head], 2.75), bands(h, cones, 2.5)),
    (h) => h.areaD(rpolyD([[3.5, 19], [8, 9], [12.5, 17], [17.5, 6], [20, 20]], 0.5)),
  );
}

// training plan / substitution plan: clipboard bases
badge(clipboardBase([P.line(8, 10, 16, 10), P.line(8, 14, 13, 14)]), G.cone, "training-plan", ["training plan", "practice plan", "program", "训练计划", "训练方案"]);
add({
  name: "substitution-plan",
  tags: ["substitution plan", "sub plan", "changes", "换人计划", "换人安排"],
  ...clipboardBase([P.line(9.5, 17.5, 9.5, 10), P.poly([[7.5, 12], [9.5, 10], [11.5, 12]]), P.line(14.5, 10, 14.5, 17.5), P.poly([[12.5, 15.5], [14.5, 17.5], [16.5, 15.5]])]),
});
badge(calendar, G.cone, "training-calendar", ["training calendar", "training schedule", "训练日历", "训练日程"]);

// training load: kettlebell
{
  const body = "M7 20.5a6.25 6.25 0 1 1 10 0Z";
  const handle = P.d("M8.5 11.25V8a3.5 3.5 0 0 1 7 0v3.25");
  mk(
    "training-load",
    ["training load", "workload", "kettlebell", "load", "训练负荷", "负荷", "壶铃"],
    [P.d(body), handle],
    (h) => h.union(h.areaD(body), h.band(P.d(body), 1.5), h.band(handle, 2.75)),
    (h) => h.areaD(body),
  );
}

// training intensity: dumbbell + bolt
const dumbbell = rotateDef(
  (() => {
    const bar = P.line(7.5, 12, 16.5, 12);
    const plates = [rp([[5, 7], [8, 7], [8, 17], [5, 17]], 1), rp([[16, 7], [19, 7], [19, 17], [16, 17]], 1)];
    const stubs = [P.line(3, 10, 3, 14), P.line(21, 10, 21, 14)];
    return {
      stroke: [bar, ...plates, ...stubs],
      fill: (h) => h.union(h.band(bar, 2.75), h.rrect(4, 6, 5, 12, 1.75), h.rrect(15, 6, 5, 12, 1.75), bands(h, stubs, 2.75)),
      secondary: (h) => h.union(h.rrect(5, 7, 3, 10, 1), h.rrect(16, 7, 3, 10, 1)),
    };
  })(),
  -45,
);
badge(dumbbell, G.bolt, "training-intensity", ["training intensity", "intensity", "hard workout", "训练强度", "强度"]);

// training volume: stacked plates
{
  const rows = [P.rect(3.5, 16, 17, 4.5, 2), P.rect(5.5, 10, 13, 4.5, 2), P.rect(7.5, 4, 9, 4.5, 2)];
  mk(
    "training-volume",
    ["training volume", "volume", "total work", "训练量", "训练总量"],
    rows,
    (h) => h.union(h.rrect(2.5, 15, 19, 6.5, 2.75), h.rrect(4.5, 9, 15, 6.5, 2.75), h.rrect(6.5, 3, 11, 6.5, 2.75)),
    (h) => h.union(h.rrect(3.5, 16, 17, 4.5, 2), h.rrect(5.5, 10, 13, 4.5, 2), h.rrect(7.5, 4, 9, 4.5, 2)),
  );
}

badge(heart, G.restore, "recovery-session", ["recovery session", "recovery", "rest", "恢复训练", "恢复", "放松"]);

// video analysis: screen with a highlighted player and a telestrator arrow
{
  const inner = [P.circle(8, 11.5, 2), P.d("M10 9.75c1.75-2.25 4-3 6.75-2.75"), P.poly([[15, 5.25], [16.75, 7], [15, 8.75]])];
  const stand = [P.line(12, 16.5, 12, 20.5), P.line(8, 20.5, 16, 20.5)];
  mk(
    "video-analysis",
    ["video analysis", "match analysis", "telestrator", "视频分析", "录像分析", "比赛回放分析"],
    [P.rect(2.5, 3.5, 19, 13, 2.5), ...inner, ...stand],
    (h) => h.union(h.sub(h.rrect(1.75, 2.75, 20.5, 14.5, 3.25), knock(h, inner, 1.5)), bands(h, stand, 2.75)),
    (h) => h.rrect(2.5, 3.5, 19, 13, 2.5),
  );
}

// =====================================================================
// §70 Tactics
// =====================================================================
const X = (cx, cy, s) => [P.line(cx - s, cy - s, cx + s, cy + s), P.line(cx + s, cy - s, cx - s, cy + s)];

// tactics: X, O and a play arrow
{
  const prims = [...X(6.5, 6.5, 2.5), P.circle(17.5, 6.5, 2.75), P.d("M6.5 12.5c.75 5 5 7.5 11 6.75"), P.poly([[15.75, 16.75], [18, 19.1], [15.6, 21.25]])];
  mk(
    "tactics",
    ["tactics", "strategy", "game plan", "x and o", "战术", "策略", "打法"],
    prims,
    (h) => bands(h, prims, 2.75),
    (h) => h.disc(17.5, 6.5, 2.75),
  );
}
// tactics board: board on legs with X, O and an arrow
{
  const inner = [...X(7.5, 8, 1.75), P.circle(16.5, 12, 1.75), P.line(9.75, 9, 13.75, 11)];
  const legs = [P.line(8, 17.5, 6, 21), P.line(16, 17.5, 18, 21)];
  mk(
    "tactics-board",
    ["tactics board", "coach board", "whiteboard", "战术板", "教练板"],
    [P.rect(2.5, 3.5, 19, 14, 2), ...inner, ...legs],
    (h) => h.union(h.sub(h.rrect(1.75, 2.75, 20.5, 15.5, 2.75), knock(h, inner, 1.5)), bands(h, legs, 2.75)),
    (h) => h.rrect(2.5, 3.5, 19, 14, 2),
  );
}
// playbook
{
  const inner = [...X(13, 8, 1.6), P.circle(14.25, 15, 1.75), P.line(8.5, 3, 8.5, 21)];
  mk(
    "playbook",
    ["playbook", "plays", "game book", "战术手册", "战术本"],
    [P.rect(4.5, 3, 15, 18, 2.5), ...inner],
    (h) => h.sub(h.rrect(3.75, 2.25, 16.5, 19.5, 3.25), knock(h, inner, 1.5)),
    (h) => h.rrect(8.5, 3, 11, 18, 2),
  );
}

// formation
{
  const dots = [[6.5, 8.5], [6.5, 15.5], [12, 7.5], [12, 12], [12, 16.5], [17.5, 8.5], [17.5, 15.5]].map(([x, y]) => P.dot(x, y, 0.6));
  add({ name: "formation", tags: ["formation", "lineup shape", "4-4-2", "阵型", "站位", "排兵布阵"], ...pitch(dots) });
}
// player position: pitch + pin
{
  const pin = P.d("M15.5 15.75s-3-2.9-3-5.25a3 3 0 0 1 6 0c0 2.35-3 5.25-3 5.25Z");
  const k = H.union(H.areaD("M15.5 15.75s-3-2.9-3-5.25a3 3 0 0 1 6 0c0 2.35-3 5.25-3 5.25Z"), H.band(pin, 3.5));
  const half = clipPrims([HALF], k);
  k.remove();
  mk(
    "player-position",
    ["player position", "position", "role on pitch", "球员位置", "场上位置"],
    [PITCH, ...half, pin, P.dot(15.5, 10.5, 0.3)],
    (h) => h.union(h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 2.75), knock(h, half, 1.5), h.areaD("M15.5 17.25s-4.25-3.6-4.25-6.75a4.25 4.25 0 0 1 8.5 0c0 3.15-4.25 6.75-4.25 6.75Z")), h.sub(h.areaD("M15.5 16.25s-3.5-3-3.5-5.75a3.5 3.5 0 0 1 7 0c0 2.75-3.5 5.75-3.5 5.75Z"), h.disc(15.5, 10.5, 1.1))),
    (h) => h.rrect(2.5, 4.5, 19, 15, 2),
  );
}
// zone (and zone defense)
const zone = (() => {
  const inner = [HALF, P.rect(14.5, 7, 4.5, 6, 1), P.line(15.5, 11.5, 17.5, 8.5)];
  return pitch(inner, (h) => h.rrect(14.5, 7, 4.5, 6, 1));
})();
add({ name: "zone", tags: ["zone", "area", "pitch zone", "区域", "防区"], ...zone });
badge(zone, "shield", "zone-defense", ["zone defense", "zonal marking", "区域防守", "联防"]);

// man-marking: O tight on X
{
  const prims = [P.circle(7, 12, 3.25), ...X(17, 12, 2.75), P.line(10.75, 12, 13, 12)];
  mk(
    "man-marking",
    ["man marking", "man to man", "marking", "盯人", "人盯人", "盯防"],
    prims,
    (h) => h.union(h.disc(7, 12, 4.5), bands(h, prims.slice(1), 2.75)),
    (h) => h.disc(7, 12, 3.25),
  );
}
// pressing: arrows converging on the ball
{
  const arrows = [
    P.line(2.5, 12, 7.5, 12),
    P.poly([[5.5, 9.75], [7.75, 12], [5.5, 14.25]]),
    P.line(19.5, 4.5, 15.5, 8.5),
    P.poly([[15.25, 5.6], [15.3, 8.7], [18.4, 8.75]]),
    P.line(19.5, 19.5, 15.5, 15.5),
    P.poly([[18.4, 15.25], [15.3, 15.3], [15.25, 18.4]]),
  ];
  mk(
    "pressing",
    ["pressing", "press", "high press", "逼抢", "高位逼抢", "压迫"],
    [P.circle(12, 12, 2.5), ...arrows],
    (h) => h.union(h.disc(12, 12, 3.5), bands(h, arrows, 2.75)),
    (h) => h.disc(12, 12, 2.5),
  );
}
// counterattack: U-turn arrow with speed lines
{
  const prims = [P.d("M6 4v8a5.5 5.5 0 0 0 11 0V4.5"), P.poly([[13.75, 7.5], [17, 4.25], [20.25, 7.5]]), P.line(20.5, 11, 22, 11), P.line(20.5, 14.5, 22, 14.5)];
  mk(
    "counterattack",
    ["counterattack", "counter attack", "break", "反击", "防守反击"],
    prims,
    (h) => bands(h, prims, 2.75),
    (h) => h.areaD("M6 4v8a5.5 5.5 0 0 0 11 0V4Z"),
  );
}
// possession: ball inside a keep-it arrow
{
  const b = ballParts(12, 12, 4.75);
  const ring = [P.d("M20.5 12a8.5 8.5 0 1 1-2.5-6"), P.poly([[18.5, 2.75], [18.25, 6.25], [14.75, 6.25]])];
  mk(
    "possession",
    ["possession", "ball possession", "keep the ball", "控球", "控球率"],
    [...b.stroke, ...ring],
    (h) => h.union(b.fill(h), bands(h, ring, 2.75)),
    b.secondary,
  );
}
// play transition: defend -> attack
{
  const shield = "M7.25 6l4.25 1.5v3.75c0 3-2 5.25-4.25 6.25C5 16.5 3 14.25 3 11.25V7.5Z";
  const arrow = [P.line(14, 12, 21, 12), P.poly([[18, 9], [21, 12], [18, 15]])];
  mk(
    "play-transition",
    ["transition", "play transition", "switch play", "攻防转换", "转换"],
    [P.d(shield), ...arrow],
    (h) => h.union(h.areaD(shield), h.band(P.d(shield), 1.5), bands(h, arrow, 2.75)),
    (h) => h.areaD(shield),
  );
}
// offense: arrow into the goal
{
  const frame = P.poly([[4.5, 10], [4.5, 3.5], [19.5, 3.5], [19.5, 10]]);
  const arrow = [P.line(12, 21, 12, 7), P.poly([[8.5, 10.5], [12, 7], [15.5, 10.5]])];
  mk(
    "offense",
    ["offense", "attack", "attacking play", "进攻", "攻势"],
    [frame, ...arrow],
    (h) => bands(h, [frame, ...arrow], 2.75),
    (h) => h.rrect(4.5, 3.5, 15, 6.5, 0.5),
  );
}
// defense: shield guarding a ball
{
  const shield = "M12 2.75l8 2.75v5.75c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V5.5Z";
  const b = P.circle(12, 11.5, 3);
  mk(
    "defense",
    ["defense", "defence", "defending", "防守", "防御"],
    [P.d(shield), b],
    (h) => h.sub(h.union(h.areaD(shield), h.band(P.d(shield), 1.5)), h.band(b, 1.75)),
    (h) => h.areaD(shield),
  );
}
// set piece: corner flag and ball
{
  const pole = P.line(5.5, 21, 5.5, 3);
  const flag = rp([[5.5, 3], [12.5, 5.5], [5.5, 8]], 0.5);
  const arc = P.d("M2.5 17a4 4 0 0 1 3 4");
  const b = ballParts(16, 16.5, 4.25);
  mk(
    "set-piece",
    ["set piece", "corner kick", "free kick", "定位球", "角球", "任意球"],
    [pole, flag, arc, ...b.stroke],
    (h) => h.union(h.band(pole, 2.75), grown(h, [[5.5, 3], [12.5, 5.5], [5.5, 8]], 0.5, 0.75), h.band(arc, 2.5), b.fill(h)),
    b.secondary,
  );
}
// route play: receiver O, straight stem then a break
{
  const prims = [P.circle(6.5, 18, 2.5), P.poly([[6.5, 15], [6.5, 6.5], [17, 6.5]]), P.poly([[14.5, 4], [17.25, 6.5], [14.5, 9]])];
  mk(
    "route-play",
    ["route", "route play", "passing route", "跑位路线", "传球路线"],
    prims,
    (h) => h.union(h.disc(6.5, 18, 3.75), bands(h, prims.slice(1), 2.75)),
    (h) => h.disc(6.5, 18, 2.5),
  );
}
// screen play: O sets a screen (T bar) on X
{
  const prims = [P.circle(6, 18, 2.5), P.line(8, 16, 14.25, 9.75), P.line(12.5, 8, 16, 11.5), ...X(18.5, 5.5, 1.75)];
  mk(
    "screen-play",
    ["screen", "screen play", "pick", "pick and roll", "掩护", "挡拆"],
    prims,
    (h) => h.union(h.disc(6, 18, 3.75), bands(h, prims.slice(1), 2.75)),
    (h) => h.disc(6, 18, 2.5),
  );
}
// fast break: basketball with speed lines
const basketball = (cx, cy, r) => {
  const k = r * 0.707;
  const seams = [
    P.line(cx - r, cy, cx + r, cy),
    P.line(cx, cy - r, cx, cy + r),
    P.d(`M${cx - k} ${cy - k}C${cx - k + r * 0.3} ${cy - k + r * 0.3} ${cx - k + r * 0.3} ${cy + k - r * 0.3} ${cx - k} ${cy + k}`),
    P.d(`M${cx + k} ${cy - k}C${cx + k - r * 0.3} ${cy - k + r * 0.3} ${cx + k - r * 0.3} ${cy + k - r * 0.3} ${cx + k} ${cy + k}`),
  ];
  return {
    stroke: [P.circle(cx, cy, r), ...seams],
    fill: (h) => h.sub(h.disc(cx, cy, r + 0.75), knock(h, seams, 1.5)),
    secondary: (h) => h.disc(cx, cy, r),
  };
};
{
  const b = basketball(15, 12, 6.5);
  const lines = [P.line(2.5, 8, 6, 8), P.line(3.5, 12, 6.5, 12), P.line(2.5, 16, 6, 16)];
  mk(
    "fast-break",
    ["fast break", "breakaway", "quick attack", "快攻", "快速反击"],
    [...b.stroke, ...lines],
    (h) => h.union(b.fill(h), bands(h, lines, 2.75)),
    b.secondary,
  );
}
// rotation: six positions on a turning ring
{
  const dots = polygon(12, 12, 4.5, 6).map(([x, y]) => P.dot(x, y, 0.5));
  const ring = [P.d("M20.5 12a8.5 8.5 0 1 1-2.5-6"), P.poly([[18.5, 2.75], [18.25, 6.25], [14.75, 6.25]])];
  mk(
    "rotation",
    ["rotation", "rotate positions", "volleyball rotation", "轮转", "轮换", "换位"],
    [...dots, ...ring],
    (h) => h.union(knock(h, dots, 2.5), bands(h, ring, 2.75)),
    (h) => h.disc(12, 12, 6.5),
  );
}

// =====================================================================
// §71 Sports Analytics
// =====================================================================
badge(stats, G.ball, "sports-analytics", ["sports analytics", "sports data", "体育数据", "体育分析", "赛事分析"]);
badge(stats, "dot", "live-stats", ["live stats", "real-time stats", "实时数据", "实时统计"]);
// match stats: team-vs-team bars
{
  const prims = [P.line(12, 3, 12, 21), P.line(10, 6, 4, 6), P.line(14, 6, 17.5, 6), P.line(10, 12, 7, 12), P.line(14, 12, 20, 12), P.line(10, 18, 5, 18), P.line(14, 18, 16, 18)];
  mk(
    "match-stats",
    ["match stats", "match statistics", "head to head", "比赛数据", "技术统计"],
    prims,
    (h) => bands(h, prims, 3),
    (h) => h.union(h.rrect(4, 4.5, 6, 3, 1.5), h.rrect(14, 10.5, 6, 3, 1.5), h.rrect(5, 16.5, 5, 3, 1.5)),
  );
}
// heatmap: pitch with hot spots
{
  const blob = P.d("M6 12c0-3 2-4.5 4.5-4.5S15 9.5 15 12s-1.5 4.5-4.5 4.5S6 15 6 12Z");
  const core2 = P.circle(10.5, 12, 1.25);
  const spot = P.circle(17, 8.5, 1.25);
  add({
    name: "heatmap",
    tags: ["heatmap", "heat map", "player heatmap", "热区图", "热力图", "跑动热图"],
    ...pitch([blob, core2, spot], (h) => h.areaD("M6 12c0-3 2-4.5 4.5-4.5S15 9.5 15 12s-1.5 4.5-4.5 4.5S6 15 6 12Z")),
  });
}
// shot map: shots (X) toward the box
{
  const inner = [P.poly([[21.5, 8], [17.5, 8], [17.5, 16], [21.5, 16]]), ...X(7.5, 9, 1.4), ...X(10.5, 15.5, 1.4), ...X(13.5, 10, 1.4)];
  add({ name: "shot-map", tags: ["shot map", "shots", "shot chart", "射门图", "射门分布", "投篮图"], ...pitch(inner) });
}
// pass map: connected players
{
  const nodes = [[6.5, 9], [10, 15.5], [13.5, 8.5], [17.5, 14]];
  const links = [P.poly(nodes), P.line(6.5, 9, 13.5, 8.5)];
  const dots = nodes.map(([x, y]) => P.dot(x, y, 0.75));
  add({ name: "pass-map", tags: ["pass map", "passing network", "passes", "传球图", "传球网络"], ...pitch([...links, ...dots]) });
}
// possession map: territory split + push arrow
{
  const inner = [P.line(14.5, 4.5, 14.5, 19.5), P.line(5.5, 12, 10.5, 12), P.poly([[8.5, 10], [10.5, 12], [8.5, 14]])];
  add({
    name: "possession-map",
    tags: ["possession map", "territory", "field tilt", "控球分布", "控球区域"],
    ...pitch(inner, (h) => h.rrect(2.5, 4.5, 12, 15, 2)),
  });
}
// movement map
{
  const inner = [P.d("M5.5 15.5c2-4.5 4.25-4.5 6 0s4.25 4.5 6.75-3"), P.poly([[15.75, 12.75], [18.25, 12.5], [19, 14.9]])];
  add({ name: "movement-map", tags: ["movement map", "tracking", "running path", "跑动图", "跑动轨迹", "追踪数据"], ...pitch(inner) });
}
// speed: speedometer
{
  const arc = P.d("M4.64 17.75A8.5 8.5 0 1 1 19.36 17.75");
  const needle = P.line(12, 13.5, 15.75, 9);
  mk(
    "speed-data",
    ["speed data", "speed", "sprint speed", "km/h", "速度数据", "速度", "冲刺速度"],
    [arc, needle, P.dot(12, 13.5, 0.6)],
    (h) => h.union(h.band(arc, 2.75), h.band(needle, 2.75), h.disc(12, 13.5, 2)),
    (h) => h.areaD("M4.64 17.75A8.5 8.5 0 1 1 19.36 17.75Z"),
  );
}
// distance covered: start ring, dotted path, flag
{
  const trail = dashes("M6.5 16c4-.5 2.5-6.5 7-8", 1.5, 1.6);
  const prims = [P.circle(5, 18.5, 2), ...trail, P.line(16.5, 11, 16.5, 3), rp([[16.5, 3], [21.5, 4.75], [16.5, 6.5]], 0.5)];
  mk(
    "distance-data",
    ["distance data", "distance covered", "km run", "跑动距离", "距离数据"],
    prims,
    (h) => h.union(h.disc(5, 18.5, 3.25), bands(h, trail, 2.5), h.band(prims[prims.length - 2], 2.75), grown(h, [[16.5, 3], [21.5, 4.75], [16.5, 6.5]], 0.5, 0.75)),
    (h) => h.disc(5, 18.5, 2),
  );
}
// heart rate
{
  const d = "M12 20.5S3.5 15.6 3.5 9.5A4.5 4.5 0 0 1 12 7.4a4.5 4.5 0 0 1 8.5 2.1c0 6.1-8.5 11-8.5 11Z";
  const pulse = P.poly([[6.5, 12.5], [9, 12.5], [10.25, 10], [12.5, 15], [13.75, 12.5], [17.5, 12.5]]);
  mk(
    "heart-rate-data",
    ["heart rate", "heart rate data", "bpm", "pulse", "心率", "心率数据"],
    [P.d(d), pulse],
    (h) => h.sub(h.scaled(h.areaD(d), 1.08), h.band(pulse, 1.75)),
    (h) => h.areaD(d),
  );
}
badge(goal, G.percent, "expected-goals", ["expected goals", "xg", "goal probability", "预期进球", "xG"]);
badge(goal, G.plusMinus, "goal-difference", ["goal difference", "gd", "plus minus", "净胜球", "进失球差"]);
// expected assists: pass from O to a teammate
{
  const prims = [P.circle(5.5, 6.5, 2.5), P.d("M8 8c3.5.5 5 2.5 5.5 6"), P.poly([[11.4, 12.3], [13.6, 14.6], [15.4, 12]])];
  badge(
    { stroke: prims, fill: (h) => h.union(h.disc(5.5, 6.5, 3.75), bands(h, prims.slice(1), 2.75)), secondary: (h) => h.disc(5.5, 6.5, 2.5) },
    G.percent,
    "expected-assists",
    ["expected assists", "xa", "assist probability", "预期助攻", "xA"],
  );
}
badge(trophy, G.percent, "win-probability", ["win probability", "chance of winning", "odds", "胜率预测", "获胜概率"]);
// performance score: progress ring with a star
{
  const arc = P.d("M12 3.5a8.5 8.5 0 1 1-8.5 8.5");
  const s = rp(star(12, 12.4, 4, 1.8), 0.4);
  mk(
    "performance-score",
    ["performance score", "rating score", "score", "表现评分", "综合评分"],
    [arc, s],
    (h) => h.union(h.band(arc, 2.75), grown(h, star(12, 12.4, 4, 1.8), 0.4, 0.75)),
    (h) => h.disc(12, 12, 8.5),
  );
}
// form chart: diverging result bars
{
  const prims = [P.line(2.5, 12, 21.5, 12), P.line(4.5, 12, 4.5, 6.5), P.line(8.25, 12, 8.25, 8.5), P.line(12, 12, 12, 17), P.line(15.75, 12, 15.75, 5), P.line(19.5, 12, 19.5, 15)];
  mk(
    "form-chart",
    ["form chart", "results chart", "form", "战绩走势", "状态曲线"],
    prims,
    (h) => bands(h, prims, 3),
    (h) => h.rrect(2.5, 5, 19, 12, 1),
  );
}

// =====================================================================
// §72 Score & Timing
// =====================================================================
badge(scorePanel, G.home, "score-home", ["home score", "home goals", "主队比分", "主队得分"]);
badge(scorePanel, "arrow-right", "score-away", ["away score", "away goals", "客队比分", "客队得分"]);
badge(scorePanel, G.equal, "score-tie", ["tie", "level score", "draw score", "平局比分", "比分持平"]);
badge(scorePanel, "plus", "score-add", ["add score", "add point", "goal scored", "加分", "记分"]);
badge(scorePanel, "check", "score-correct", ["correct score", "confirmed score", "比分确认", "正确比分"]);
badge(scorePanel, "alert", "game-point", ["game point", "point to win game", "局点", "赛点局"]);
badge(trophy, "alert", "match-point", ["match point", "championship point", "赛点", "决胜分"]);

// match clock: face with the elapsed-time wedge
const matchClock = add({
  name: "match-clock",
  tags: ["match clock", "game clock", "running time", "比赛时钟", "比赛时间"],
  stroke: [P.circle(12, 12, 9), P.d("M12 12V6.5a5.5 5.5 0 0 1 3.89 9.39Z")],
  fill: (h) => h.union(h.sub(h.disc(12, 12, 9.75), h.disc(12, 12, 8.25)), h.areaD("M12 12V5.75a6.25 6.25 0 0 1 4.42 10.67Z")),
  secondary: (h) => h.areaD("M12 12V6.5a5.5 5.5 0 0 1 3.89 9.39Z"),
});
badge(matchClock, "plus", "extra-time", ["extra time", "overtime", "加时赛", "加时"]);
badge(basketball(12, 12, 9), "clock", "shot-clock", ["shot clock", "play clock", "24 seconds", "进攻计时", "24秒"]);

// halves / quarters / periods / innings / sets
{
  const ring = (h) => h.sub(h.disc(12, 12, 10), h.disc(12, 12, 8));
  const seg = (name, tags, lines, sector) =>
    mk(name, tags, [P.circle(12, 12, 9), ...lines], (h) => h.union(ring(h), bands(h, lines, 2.5), h.areaD(sector)), (h) => h.areaD(sector));
  seg("half", ["half", "half time", "first half", "半场", "上半场"], [P.line(12, 3, 12, 21)], "M12 3a9 9 0 0 0 0 18Z");
  seg("quarter", ["quarter", "q1", "节", "第一节", "小节"], [P.line(12, 3, 12, 21), P.line(3, 12, 21, 12)], "M12 12V3a9 9 0 0 1 9 9Z");
  seg("period", ["period", "game period", "局", "阶段", "比赛阶段"], [P.line(12, 12, 12, 3), P.line(12, 12, 19.79, 16.5), P.line(12, 12, 4.21, 16.5)], "M12 12V3a9 9 0 0 1 7.79 13.5Z");
}
{
  const dia = [[12, 3.5], [20.5, 12], [12, 20.5], [3.5, 12]];
  const bases = [[12, 6], [18, 12], [6, 12]].map(([x, y]) => rp([[x, y - 1.1], [x + 1.1, y], [x, y + 1.1], [x - 1.1, y]], 0.2));
  mk(
    "inning",
    ["inning", "innings", "baseball", "局", "棒球局"],
    [rp(dia, 1), ...bases, P.dot(12, 12.5, 0.5)],
    (h) => h.sub(grown(h, dia, 1, 0.75), h.disc(12, 12.5, 1.4)),
    (h) => h.areaD(rpolyD(dia, 1)),
  );
}
const setBase = (() => {
  const inner = [P.line(2.5, 12, 21.5, 12), P.line(11, 5, 11, 19), P.line(16.25, 5, 16.25, 19), P.dot(6.25, 8.5, 0.5)];
  return {
    stroke: [P.rect(2.5, 5, 19, 14, 2.5), ...inner],
    fill: (h) => h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 3.25), knock(h, inner, 1.5)),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 2.5),
  };
})();
add({ name: "set", tags: ["set", "sets", "tennis set", "盘", "局分", "一盘"], ...setBase });
badge(setBase, "check", "sets-won", ["sets won", "won sets", "胜盘", "赢盘"]);
badge(setBase, "x", "sets-lost", ["sets lost", "lost sets", "负盘", "输盘"]);

badge(stopwatch, G.flag, "split-time", ["split time", "split", "lap split", "分段计时", "分段时间"]);
badge(stopwatch, "check", "finish-time", ["finish time", "final time", "完赛时间", "最终成绩"]);
badge(stopwatch, G.globe, "world-record-time", ["world record", "record time", "世界纪录", "纪录成绩"]);

// =====================================================================
// §73 Ranking & Standings
// =====================================================================
// table position: one row highlighted
{
  const rows = [P.dot(6.5, 5, 0.35), P.line(10, 5, 17.5, 5), P.dot(6.5, 12, 0.35), P.line(10, 12, 17.5, 12), P.dot(6.5, 19, 0.35), P.line(10, 19, 15.5, 19)];
  const hl = P.rect(3, 8.75, 18, 6.5, 3.25);
  mk(
    "table-position",
    ["table position", "league position", "place", "排名位置", "积分榜位置", "名次"],
    [hl, ...rows],
    (h) => h.union(h.sub(h.rrect(2.25, 8, 19.5, 8, 4), knock(h, rows.slice(2, 4))), bands(h, [rows[0], rows[1], rows[4], rows[5]], 2.75)),
    (h) => h.rrect(3, 8.75, 18, 6.5, 3.25),
  );
}
badge(table, "arrow-up", "qualification-zone", ["qualification zone", "promotion zone", "qualify", "晋级区", "资格区", "升级区"]);
badge(table, "arrow-down", "relegation-zone", ["relegation zone", "drop zone", "降级区", "保级"]);
badge(table, G.bracket, "playoff-zone", ["playoff zone", "playoffs", "附加赛区", "季后赛区"]);

// rank movement
{
  const tri = [[12, 4.5], [19.5, 15], [4.5, 15]];
  const base = P.line(6, 19.5, 18, 19.5);
  const up = mk(
    "rank-up",
    ["rank up", "moved up", "position up", "排名上升", "名次上升"],
    [rp(tri, 1.5), base],
    (h) => h.union(grown(h, tri, 1.5, 0.75), h.band(base, 2.75)),
    (h) => h.areaD(rpolyD(tri, 1.5)),
  );
  add(rotateDef(up, 180, { name: "rank-down", tags: ["rank down", "moved down", "position down", "排名下降", "名次下降"] }));
  const eq = [P.line(5, 9, 19, 9), P.line(5, 15, 19, 15)];
  mk("rank-same", ["rank same", "no change", "unchanged", "排名不变", "持平"], eq, (h) => bands(h, eq, 3), (h) => h.rrect(5, 9, 14, 6, 0));
}

// points: coin with a star
const points = (() => {
  const s = rp(star(12, 12.4, 5, 2.2), 0.5);
  return {
    stroke: [P.circle(12, 12, 9), s],
    fill: (h) => h.sub(h.disc(12, 12, 9.75), h.band(s, 1.5)),
    secondary: (h) => h.disc(12, 12, 9),
  };
})();
add({ name: "points", tags: ["points", "league points", "pts", "积分", "得分"], ...points });
badge(points, G.plusMinus, "point-difference", ["point difference", "points difference", "plus minus", "净胜分", "得失分差"]);

// W / L / D form tiles
const tile = (name, tags, letter) => {
  const t = {
    stroke: [P.rect(3.5, 3.5, 17, 17, 3.5), letter],
    fill: (h) => h.sub(h.rrect(2.75, 2.75, 18.5, 18.5, 4.25), h.band(letter, 1.75)),
    secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 3.5),
  };
  add({ name, tags, ...t });
  return t;
};
const winTile = tile("win", ["win", "wins", "victory", "w", "胜", "胜场", "获胜"], P.poly([[7, 8], [9.25, 16], [12, 10], [14.75, 16], [17, 8]]));
tile("losses", ["losses", "loss", "defeats", "l", "负", "负场", "败场"], P.poly([[9, 7.5], [9, 16.5], [15.5, 16.5]]));
tile("draws", ["draws", "ties", "d", "平", "平局", "平局场次"], P.d("M9 7.5v9h2.25a4.5 4.5 0 0 0 0-9Z"));
badge(winTile, G.percent, "win-rate", ["win rate", "win percentage", "胜率", "获胜比例"]);

badge(hot, "arrow-up", "winning-streak", ["winning streak", "win streak", "on fire", "连胜"]);
badge(hot, "arrow-down", "losing-streak", ["losing streak", "losing run", "连败"]);

// seed ranking: bracket into a numbered seed
{
  const lines = [
    P.poly([[2.5, 4.5], [7, 4.5], [7, 9.5], [2.5, 9.5]]),
    P.poly([[2.5, 14.5], [7, 14.5], [7, 19.5], [2.5, 19.5]]),
    P.poly([[7, 7], [11, 7], [11, 17], [7, 17]]),
    P.line(11, 12, 13.75, 12),
  ];
  const one = P.poly([[16.9, 10.6], [18.25, 9.75], [18.25, 14.25]]);
  mk(
    "seed-ranking",
    ["seed", "seeding", "seed ranking", "种子排名", "种子选手", "种子"],
    [...lines, P.circle(18, 12, 4.25), one],
    (h) => h.union(bands(h, lines, 2.75), h.sub(h.disc(18, 12, 5), h.band(one, 1.5))),
    (h) => h.disc(18, 12, 4.25),
  );
}
badge(ranking, G.globe, "world-ranking", ["world ranking", "global ranking", "world no. 1", "世界排名", "全球排名"]);

module.exports = {
  defs,
  aliases: {
    "starting-lineup": ["starting-five", "starting-eleven"],
    "team-captain": ["captain"],
    "id-card": ["player-profile"],
    "file-contract": ["player-contract"],
    tactics: ["strategy"],
    "tactics-board": ["coach-board"],
    "screen-play": ["pick-and-roll"],
    performance: ["performance-data"],
    "player-statistics": ["player-stats"],
    "chart-radar": ["advanced-stats"],
    "movement-map": ["tracking-data"],
    "training-load": ["workload"],
    "expected-goals": ["xg"],
    compare: ["comparison"],
    "match-clock": ["game-clock"],
    "shot-clock": ["play-clock"],
    "added-time": ["stoppage-time"],
    points: ["league-points"],
    win: ["wins"],
    hot: ["streak"],
  },
};
