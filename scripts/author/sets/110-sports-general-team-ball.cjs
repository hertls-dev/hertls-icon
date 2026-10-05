// Set 110: Sports — General Sports, Football & Soccer, Basketball, American Football
// (sports-icon-library §01–§04).
// Balls, fields and equipment are drawn faithfully; athletes share one pictogram (solid round
// head + limb strokes); field positions are a pitch / gridiron map with one marked player.
// Synonyms and look-alikes are aliases of a single drawing.
const { P, h: H, rpolyD, clipPrims, withBadge, BADGES } = require("../lib.cjs");

const SPORTS = ["sports"];
const lookup = (file, name) => {
  const mod = require(file);
  const d = (Array.isArray(mod) ? mod : mod.defs).find((x) => x.name === name);
  if (!d) throw new Error(`missing base ${name}`);
  return d;
};
const core = (name) => lookup("../icons.cjs", name);

const defs = [];
const add = (def) => {
  const { aliases: _a, ...rest } = def;
  const full = { ...rest, categories: SPORTS };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 2.75) => h.union(prims.map((p) => h.band(p, w)));
const grownArea = (h, p, g = 2.5) => h.union(h.area(p), h.band(p, g));

/**
 * Generic def: `solid` closed prims become filled areas (with `knock` details cut out),
 * everything else in the stroke becomes a band.
 */
function mk({ name, tags, stroke, solid = [], knock = [], fill, secondary }) {
  const rest = stroke.filter((p) => !solid.includes(p) && !knock.includes(p));
  return add({
    name,
    tags,
    stroke,
    fill:
      fill ??
      ((h) => {
        let base = solid.length ? h.union(solid.map((p) => grownArea(h, p))) : null;
        if (base && knock.length) base = h.sub(base, bands(h, knock, 1.6));
        return h.union([base, rest.length ? bands(h, rest) : null].filter(Boolean));
      }),
    secondary: secondary ?? ((h) => (solid.length ? h.union(solid.map((p) => h.area(p))) : bands(h, stroke, 1))),
  });
}

/** Like lib withBadge, with a local glyph drawn around (18, 18). */
function withGlyph(b, glyph, overrides, glyphFill) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(b.stroke, knock), ...glyph];
  knock.remove();
  return {
    ...b,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(b.fill(h), h.disc(18, 18, 6)), glyphFill ? glyphFill(h) : bands(h, glyph, 2.5)),
    secondary: (h) => h.sub(b.secondary(h), h.disc(18, 18, 5.5)),
  };
}
const badge = (b, name, overrides) => add(withBadge(b, name, overrides));
const glyph = (b, g, overrides, gf) => add(withGlyph(b, g, overrides, gf));

// ---------- shape helpers ----------
const ellipseD = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
const rot = ([x, y], [cx, cy], deg) => {
  const a = (deg * Math.PI) / 180;
  const dx = x - cx;
  const dy = y - cy;
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
};
const ngon = (cx, cy, r, n, start = -90) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((start + (i * 360) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
const starPts = (cx, cy, R, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const rr = i % 2 === 0 ? R : r;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  });
/** Arrow head (open chevron) at `tip`, pointing along angle `deg` (0 = right). */
const head = ([x, y], deg, s = 2.5) => P.poly([rot([x - s, y - s], [x, y], deg), [x, y], rot([x - s, y + s], [x, y], deg)]);
/** Dashed straight line. */
const dashed = ([x1, y1], [x2, y2], n) => {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = (2 * i) / (2 * n - 1);
    const b = (2 * i + 1) / (2 * n - 1);
    out.push(P.line(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a, x1 + (x2 - x1) * b, y1 + (y2 - y1) * b));
  }
  return out;
};

// ---------- balls ----------
/** Soccer ball: center pentagon + spokes (spokes omitted when small). */
function soccer(cx, cy, r) {
  const pent = ngon(cx, cy, r * 0.38, 5);
  const ring = P.circle(cx, cy, r);
  const patch = P.poly(pent, true);
  const spokes =
    r >= 5
      ? pent.map(([x, y]) => {
          const dx = x - cx;
          const dy = y - cy;
          const k = r / Math.hypot(dx, dy);
          return P.line(x, y, cx + dx * k, cy + dy * k);
        })
      : [];
  return {
    stroke: [ring, patch, ...spokes],
    fill: (h) => h.sub(h.disc(cx, cy, r + 1), r >= 5 ? h.union(bands(h, spokes, 1.5), h.band(patch, 1.5)) : null),
    area: (h) => h.disc(cx, cy, r),
  };
}
/** Basketball: two cross seams + two side curves. */
function bball(cx, cy, r) {
  const s = r / 9;
  const k = 6.36 * s;
  const seams = [
    P.line(cx, cy - r, cx, cy + r),
    P.line(cx - r, cy, cx + r, cy),
    P.d(`M${cx - k} ${cy - k}Q${cx - 0.6 * s} ${cy} ${cx - k} ${cy + k}`),
    P.d(`M${cx + k} ${cy - k}Q${cx + 0.6 * s} ${cy} ${cx + k} ${cy + k}`),
  ];
  return {
    stroke: [P.circle(cx, cy, r), ...seams],
    fill: (h) => h.sub(h.disc(cx, cy, r + 1), bands(h, seams, r > 5 ? 1.5 : 1.25)),
    area: (h) => h.disc(cx, cy, r),
  };
}
/** Small basketball (badge size): ring + cross seams. */
function bballSmall(cx, cy, r) {
  const seams = [P.line(cx, cy - r, cx, cy + r), P.line(cx - r, cy, cx + r, cy)];
  return {
    stroke: [P.circle(cx, cy, r), ...seams],
    fill: (h) => h.sub(h.disc(cx, cy, r + 1), bands(h, seams, 1.1)),
    area: (h) => h.disc(cx, cy, r),
  };
}
/** American football: pointed lens along `deg` (0 = horizontal), with laces. */
function amball(cx, cy, L, W, deg = -45, laces = true) {
  const R = (p) => rot(p, [cx, cy], deg);
  const f = (n) => Math.round(n * 100) / 100;
  const [a, b, c1, c2] = [R([cx - L, cy]), R([cx + L, cy]), R([cx, cy - 2 * W]), R([cx, cy + 2 * W])];
  const d = `M${f(a[0])} ${f(a[1])}Q${f(c1[0])} ${f(c1[1])} ${f(b[0])} ${f(b[1])}Q${f(c2[0])} ${f(c2[1])} ${f(a[0])} ${f(a[1])}Z`;
  const lace = [];
  if (laces) {
    const ll = L * 0.32;
    const tick = W * 0.36;
    const p1 = R([cx - ll, cy]);
    const p2 = R([cx + ll, cy]);
    lace.push(P.line(p1[0], p1[1], p2[0], p2[1]));
    for (const t of [-ll * 0.7, 0, ll * 0.7]) {
      const q1 = R([cx + t, cy - tick]);
      const q2 = R([cx + t, cy + tick]);
      lace.push(P.line(q1[0], q1[1], q2[0], q2[1]));
    }
  }
  const outline = P.d(d);
  return {
    stroke: [outline, ...lace],
    fill: (h) => h.sub(h.union(h.areaD(d), h.band(outline, 2.25)), lace.length ? bands(h, lace, 1.4) : null),
    area: (h) => h.areaD(d),
  };
}
/** Solid pictogram head: ring + center dot (solid at every weight). */
const headP = (x, y) => [P.circle(x, y, 1.25), P.dot(x, y)];
/** Athlete pictogram def: head + limb strokes (+ optional extra parts with their own fill). */
function figure({ name, tags, hx, hy, limbs, extra = [], extraFill, secondary }) {
  return add({
    name,
    tags,
    stroke: [...headP(hx, hy), ...limbs, ...extra],
    fill: (h) =>
      h.union([h.disc(hx, hy, 2.4), bands(h, limbs, 2.75), extra.length ? (extraFill ? extraFill(h) : bands(h, extra)) : null].filter(Boolean)),
    secondary: secondary ?? ((h) => h.disc(hx, hy, 2.25)),
  });
}

// ---------- badge-zone glyphs (around 18, 18) ----------
const G = {
  ball: [P.circle(18, 18, 3.25), P.poly(ngon(18, 18, 1.1, 5), true)],
  clipboard: [P.rect(14.75, 15.25, 6.5, 6.5, 1), P.line(16.75, 14.25, 19.25, 14.25)],
  flag: [P.d("M15.5 21.5v-7h5l-1.25 2 1.25 2h-5")],
  captain: [P.d("M20.1 15.85A3 3 0 1 0 20.1 20.15")],
  swap: [P.line(15, 16, 21, 16), P.poly([[19.5, 14.5], [21, 16], [19.5, 17.5]]), P.line(21, 20, 15, 20), P.poly([[16.5, 18.5], [15, 20], [16.5, 21.5]])],
  grab: [P.d("M15 20.5h3.5a2.75 2.75 0 0 0 0-5.5H15"), P.poly([[16.5, 13.5], [15, 15], [16.5, 16.5]])],
};
const ballGlyphFill = (h) => h.sub(h.disc(18, 18, 4.5), h.band(P.circle(18, 18, 2.25), 0.9));

const user = core("user");
const calendar = core("calendar");
const clock = core("clock");
const video = lookup("./90-media-device.cjs", "video");
const stopwatch = lookup("./63-time-task.cjs", "stopwatch");

const aliases = {
  tournament: ["competition"],
  ranking: ["podium"],
  trophy: ["champion"],
};

// =====================================================================
// §01 General Sports
// =====================================================================

// ---------- sport: basketball behind a soccer ball ----------
{
  const front = soccer(14.75, 14.75, 6.75);
  const back = bball(8.25, 8.25, 5.5);
  const knock = H.disc(14.75, 14.75, 8.5);
  const backStroke = clipPrims(back.stroke, knock);
  knock.remove();
  const sport = add({
    name: "sport",
    tags: ["sport", "sports", "ball games", "athletics", "体育", "运动", "球类"],
    stroke: [...backStroke, ...front.stroke],
    fill: (h) => h.union(h.sub(back.fill(h), h.disc(14.75, 14.75, 8.25)), front.fill(h)),
    secondary: (h) => h.union(front.area(h), back.area(h)),
  });
  aliases[sport.name] = ["sports"];
}

// ---------- athlete: runner ----------
figure({
  name: "athlete",
  tags: ["athlete", "runner", "sportsman", "running", "运动员", "跑步", "田径"],
  hx: 14.5,
  hy: 4.25,
  limbs: [
    P.line(13.5, 7.75, 11, 13),
    P.poly([[12.95, 8.9], [15.75, 10.75], [17.75, 8.5]]),
    P.poly([[12.95, 8.9], [9.75, 9.25], [7.5, 11.75]]),
    P.poly([[11, 13], [14.5, 15.25], [13.5, 20.5]]),
    P.poly([[11, 13], [9.5, 17], [5.5, 18.25]]),
  ],
});

// ---------- people busts with a corner glyph ----------
glyph(user, G.ball, { name: "player", tags: ["player", "team member", "athlete", "球员", "选手", "队员"] }, ballGlyphFill);
const coach = glyph(user, G.clipboard, { name: "coach", tags: ["coach", "manager", "trainer", "教练", "主教练", "教练员"] });
aliases[coach.name] = ["basketball-coach", "football-coach-us"];
glyph(user, G.flag, { name: "supporter", tags: ["supporter", "fan", "cheer", "ultras", "支持者", "球迷", "助威"] });

// ---------- referee: striped shirt ----------
{
  const shirt = P.d("M4.5 21v-1.25a7.5 6 0 0 1 15 0V21Z");
  const stripes = [P.line(9.5, 15.25, 9.5, 21), P.line(14.5, 15.25, 14.5, 21)];
  const ref = add({
    name: "referee",
    tags: ["referee", "umpire", "official", "judge", "裁判", "裁判员", "主裁"],
    stroke: [P.circle(12, 7.5, 3.75), shirt, ...stripes],
    fill: (h) => h.union(h.disc(12, 7.5, 4.5), h.sub(h.areaD("M3.75 21.5v-1.75a8.25 6.75 0 0 1 16.5 0v1.75Z"), bands(h, stripes, 1.5))),
    secondary: (h) => h.areaD("M4.5 21v-1.25a7.5 6 0 0 1 15 0V21Z"),
  });
  aliases[ref.name] = ["basketball-referee", "football-referee-us"];
}

// ---------- crests: club / league / match ----------
const shieldD = (x0, y0, w, hgt) => {
  const f = (n) => Math.round(n * 100) / 100;
  const cx = x0 + w / 2;
  return `M${f(cx)} ${f(y0)}L${f(x0 + w)} ${f(y0 + hgt * 0.15)}V${f(y0 + hgt * 0.5)}C${f(x0 + w)} ${f(y0 + hgt * 0.78)} ${f(cx + w * 0.25)} ${f(y0 + hgt * 0.92)} ${f(cx)} ${f(y0 + hgt)}C${f(cx - w * 0.25)} ${f(y0 + hgt * 0.92)} ${f(x0)} ${f(y0 + hgt * 0.78)} ${f(x0)} ${f(y0 + hgt * 0.5)}V${f(y0 + hgt * 0.15)}Z`;
};
{
  const sh = P.d(shieldD(4, 2.5, 16, 19));
  const ball = soccer(12, 11.25, 3.75);
  mk({
    name: "club",
    tags: ["club", "team crest", "badge", "emblem", "俱乐部", "队徽", "球会"],
    stroke: [sh, ...ball.stroke],
    fill: (h) => h.sub(grownArea(h, sh, 1.5), h.band(P.circle(12, 11.25, 3.75), 1.5)),
    secondary: (h) => h.areaD(shieldD(4, 2.5, 16, 19)),
  });
  const star = P.d(rpolyD(starPts(12, 11, 4.25, 1.9), 0.5));
  mk({
    name: "league",
    tags: ["league", "division", "conference", "联赛", "联盟", "赛区"],
    stroke: [sh, star],
    fill: (h) => h.sub(grownArea(h, sh, 1.5), h.band(star, 1.5)),
    secondary: (h) => h.areaD(shieldD(4, 2.5, 16, 19)),
  });
  const l = P.d(shieldD(2.5, 5, 7.5, 13));
  const r = P.d(shieldD(14, 5, 7.5, 13));
  const dots = [P.dot(12, 9.75, 0.4), P.dot(12, 13.75, 0.4)];
  const match = mk({
    name: "match",
    tags: ["match", "versus", "game", "fixture", "比赛", "对阵", "对决"],
    stroke: [l, r, ...dots],
    solid: [l, r],
  });
  badge(match, "clock", { name: "fixture", tags: ["fixture", "scheduled match", "kick-off time", "赛程", "比赛安排", "场次"] });
}

// ---------- championship: laurel + star ----------
{
  const star = P.d(rpolyD(starPts(12, 10.5, 4.25, 1.9), 0.5));
  const laurel = [
    P.d("M8.75 20.5C4.75 19.5 2.75 15.5 3.5 10.5"),
    P.d("M15.25 20.5c4-1 6-5 5.25-10"),
    P.line(3.75, 15.25, 1.75, 14),
    P.line(5.5, 18.25, 3.75, 18.25),
    P.line(20.25, 15.25, 22.25, 14),
    P.line(18.5, 18.25, 20.25, 18.25),
  ];
  mk({
    name: "championship",
    tags: ["championship", "title", "cup final", "laurel", "锦标赛", "冠军赛", "总冠军"],
    stroke: [star, ...laurel],
    solid: [star],
  });
}

// ---------- winner: arms raised ----------
figure({
  name: "winner",
  tags: ["winner", "victory", "celebrate", "胜利者", "获胜", "庆祝"],
  hx: 12,
  hy: 4.25,
  limbs: [
    P.line(12, 8.25, 12, 14),
    P.poly([[12, 9], [8, 8], [6.75, 3.75]]),
    P.poly([[12, 9], [16, 8], [17.25, 3.75]]),
    P.poly([[9, 21], [12, 14], [15, 21]]),
  ],
});

// ---------- scoreboard ----------
{
  const board = P.rect(2.5, 3.5, 19, 13.5, 2.5);
  const panels = [P.rect(5.75, 7, 4.5, 6.5, 1), P.rect(13.75, 7, 4.5, 6.5, 1)];
  const colon = [P.dot(12, 8.75, 0.3), P.dot(12, 11.75, 0.3)];
  const legs = [P.line(7, 17, 7, 21), P.line(17, 17, 17, 21)];
  const sb = add({
    name: "scoreboard",
    tags: ["scoreboard", "score", "result", "比分牌", "记分牌", "比分"],
    stroke: [board, ...panels, ...colon, ...legs],
    fill: (h) =>
      h.union(h.sub(h.rrect(1.75, 2.75, 20.5, 15, 3.25), bands(h, panels, 1.6), h.disc(12, 8.75, 0.9), h.disc(12, 11.75, 0.9)), bands(h, legs)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 13.5, 2.5),
  });
  aliases[sb.name] = ["score", "basketball-scoreboard"];
}

// ---------- score-clock: game clock display ----------
{
  const box = P.rect(2.5, 5.5, 19, 13, 2.5);
  const face = P.circle(8.5, 12, 3.25);
  const hands = P.poly([[8.5, 10.25], [8.5, 12], [9.75, 12.75]]);
  const digits = [P.line(14, 10, 18, 10), P.line(14, 14, 18, 14)];
  const top = P.line(10, 3, 14, 3);
  const sc = add({
    name: "score-clock",
    tags: ["game clock", "shot clock", "match clock", "比赛计时", "进攻时间", "计时牌"],
    stroke: [box, face, hands, ...digits, top],
    fill: (h) =>
      h.union(h.sub(h.rrect(1.75, 4.75, 20.5, 14.5, 3.25), h.band(face, 1.5), h.band(hands, 1.4), bands(h, digits, 1.6)), h.band(top, 2.75)),
    secondary: (h) => h.rrect(2.5, 5.5, 19, 13, 2.5),
  });
  aliases[sc.name] = ["basketball-shot-clock"];
}

// ---------- standings table ----------
{
  const frame = P.rect(3, 3, 18, 18, 2.5);
  const header = P.line(3, 8, 21, 8);
  const rows = [11.5, 14.75, 18].flatMap((y) => [P.dot(7, y, 0.3), P.line(10, y, 17.5, y)]);
  mk({
    name: "standings",
    tags: ["standings", "league table", "table", "points table", "积分榜", "排名表", "积分"],
    stroke: [frame, header, ...rows],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.25), bands(h, [P.line(2, 8, 22, 8), ...rows], 1.6)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
  });
}

// ---------- sports-record: stopwatch + star ----------
badge(stopwatch, "star", { name: "sports-record", tags: ["record", "best time", "personal best", "纪录", "最佳成绩", "破纪录"] });

// ---------- practice: training cone + ball ----------
{
  const cone = P.d(rpolyD([[8.25, 4], [12.25, 19], [4.25, 19]], 1));
  const base = P.line(2.75, 20.5, 13.75, 20.5);
  const stripe = P.line(6.6, 12.5, 9.9, 12.5);
  const ball = soccer(17.75, 17.25, 3.25);
  mk({
    name: "practice",
    tags: ["practice", "drill", "training session", "cone", "练习", "训练", "训练课"],
    stroke: [cone, stripe, base, ...ball.stroke],
    fill: (h) => h.union(h.sub(grownArea(h, cone, 2), h.band(stripe, 1.5)), h.band(base, 2.75), h.sub(h.disc(17.75, 17.25, 4.25), h.band(P.circle(17.75, 17.25, 2.25), 0.9))),
    secondary: (h) => h.union(h.area(cone), ball.area(h)),
  });
}

// ---------- venues ----------
{
  const rim = P.d(ellipseD(12, 8.5, 9.5, 3.5));
  const bowl = P.d("M2.5 8.5v6.5a9.5 3.5 0 0 0 19 0V8.5");
  const pitch = P.d(ellipseD(12, 8.5, 5, 1.5));
  const tier = P.d("M2.5 12a9.5 3.5 0 0 0 19 0");
  mk({
    name: "stadium",
    tags: ["stadium", "ground", "venue", "bowl", "体育场", "球场", "场馆"],
    stroke: [rim, bowl, tier, pitch],
    fill: (h) =>
      h.sub(h.union(h.areaD("M1.75 8.5a10.25 4.25 0 0 1 20.5 0v6.5a10.25 4.25 0 0 1-20.5 0Z")), h.band(pitch, 1.5), h.band(tier, 1.5), h.band(P.d(ellipseD(12, 8.5, 9.5, 3.5)), 1.1)),
    secondary: (h) => h.areaD("M2.5 8.5a9.5 3.5 0 0 1 19 0v6.5a9.5 3.5 0 0 1-19 0Z"),
  });
  const dome = P.d("M3.5 13a8.5 8.5 0 0 1 17 0");
  const walls = P.poly([[3.5, 13], [3.5, 20.5], [20.5, 20.5], [20.5, 13]]);
  const eave = P.line(2.5, 13, 21.5, 13);
  const ribs = [P.line(12, 4.5, 12, 13), P.d("M12 4.5c-2.75 1.5-4 4.5-4 8.5"), P.d("M12 4.5c2.75 1.5 4 4.5 4 8.5")];
  const door = P.poly([[10, 20.5], [10, 16.5], [14, 16.5], [14, 20.5]]);
  mk({
    name: "arena",
    tags: ["arena", "indoor stadium", "gym", "dome", "体育馆", "室内场馆", "竞技馆"],
    stroke: [dome, walls, eave, ...ribs, door],
    fill: (h) =>
      h.union(h.sub(h.union(h.areaD("M2.75 13a9.25 9.25 0 0 1 18.5 0Z"), h.rrect(2.75, 13, 18.5, 8.25, 0.75)), bands(h, [P.line(2, 13, 22, 13), ...ribs], 1.5), h.rrect(10.75, 17.25, 2.5, 4, 0.25)), h.band(eave, 2.75)),
    secondary: (h) => h.union(h.areaD("M3.5 13a8.5 8.5 0 0 1 17 0Z"), h.rrect(3.5, 13, 17, 7.5, 0)),
  });
  const outer = P.rect(2.5, 5, 19, 14, 7);
  const inner = P.rect(7, 9.5, 10, 5, 2.5);
  const lane = P.rect(4.75, 7.25, 14.5, 9.5, 4.75);
  mk({
    name: "running-track",
    tags: ["running track", "track", "oval", "athletics", "跑道", "田径场", "环形跑道"],
    stroke: [outer, lane, inner],
    fill: (h) => h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 7.75), h.band(lane, 1.4), h.rrect(7.75, 10.25, 8.5, 3.5, 1.75)),
    secondary: (h) => h.sub(h.rrect(2.5, 5, 19, 14, 7), h.rrect(7, 9.5, 10, 5, 2.5)),
  });
}

// ---------- gear ----------
{
  const body = P.rect(2.5, 9, 19, 11.5, 4);
  const ends = [P.line(7, 9, 7, 20.5), P.line(17, 9, 17, 20.5)];
  const handle = P.d("M8.75 9V7.5a1.5 1.5 0 0 1 1.5-1.5h3.5a1.5 1.5 0 0 1 1.5 1.5V9");
  const zip = P.line(9.5, 12.5, 14.5, 12.5);
  mk({
    name: "sports-bag",
    tags: ["sports bag", "gym bag", "duffel", "kit bag", "运动包", "健身包", "旅行袋"],
    stroke: [body, ...ends, handle, zip],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 8.25, 20.5, 13, 4.75), bands(h, [...ends, zip], 1.5)), h.band(handle, 2.75)),
    secondary: (h) => h.rrect(2.5, 9, 19, 11.5, 4),
  });

  const tee = "M8.5 3.5L3 6.75l1.75 4 2.25-1V20.5h10V9.75l2.25 1 1.75-4L15.5 3.5c-.5 1.6-1.9 2.5-3.5 2.5s-3-.9-3.5-2.5Z";
  const shirt = add({
    name: "sports-shirt",
    tags: ["sports shirt", "jersey", "kit", "t-shirt", "球衣", "运动衫", "队服"],
    stroke: [P.d(tee)],
    fill: (h) => h.union(h.areaD(tee), h.band(P.d(tee), 2.25)),
    secondary: (h) => h.areaD(tee),
  });
  aliases[shirt.name] = ["football-jersey"];

  const tank = "M8.5 3.5c0 2.5 1.5 4 3.5 4s3.5-1.5 3.5-4h2c0 2.75.75 4.75 2.5 5.75V20.5H4V9.25C5.75 8.25 6.5 6.25 6.5 3.5Z";
  const num = P.poly([[10.75, 12.5], [12.25, 11.5], [12.25, 17]]);
  add({
    name: "basketball-jersey",
    tags: ["basketball jersey", "tank top", "vest", "篮球服", "球衣", "背心"],
    stroke: [P.d(tank), num],
    fill: (h) => h.sub(h.union(h.areaD(tank), h.band(P.d(tank), 2.25)), h.band(num, 1.5)),
    secondary: (h) => h.areaD(tank),
  });

  // Shoes face right: low trainer, studded boot, high-top.
  const low = rpolyD([[3, 18], [3, 11.5], [6.25, 11], [8, 7.5], [12.5, 10], [18.5, 11.25], [21, 14], [21, 18]], 1.25);
  const lowLaces = [P.line(9.5, 10.5, 11, 8.75), P.line(12.25, 11.25, 13.5, 9.75)];
  const sole = P.line(3, 15, 21, 15);
  mk({
    name: "sports-shoes",
    tags: ["sports shoes", "sneakers", "trainers", "running shoes", "运动鞋", "跑鞋", "球鞋"],
    stroke: [P.d(low), sole, ...lowLaces],
    fill: (h) => h.union(h.sub(grownArea(h, P.d(low), 2), h.band(sole, 1.4)), bands(h, lowLaces, 2.75)),
    secondary: (h) => h.areaD(low),
  });
  const boot = rpolyD([[3, 16.5], [3, 10], [6.25, 9.5], [8, 6], [12.5, 8.5], [18.5, 9.75], [21, 12.5], [21, 16.5]], 1.25);
  const studs = [P.line(5.5, 16.5, 5.5, 19.5), P.line(9.5, 16.5, 9.5, 19.5), P.line(14.5, 16.5, 14.5, 19.5), P.line(18.5, 16.5, 18.5, 19.5)];
  const bootLaces = [P.line(9.5, 9, 11, 7.25), P.line(12.25, 9.75, 13.5, 8.25)];
  mk({
    name: "football-cleats",
    tags: ["football boots", "cleats", "studs", "soccer shoes", "足球鞋", "钉鞋", "球鞋"],
    stroke: [P.d(boot), ...studs, ...bootLaces],
    fill: (h) => h.union(grownArea(h, P.d(boot), 2), bands(h, [...studs, ...bootLaces])),
    secondary: (h) => h.areaD(boot),
  });
  const high = rpolyD([[3.5, 18.5], [3.5, 4], [9.5, 4], [10.5, 10.5], [17.5, 11.5], [21, 14.5], [21, 18.5]], 1.25);
  const highSole = P.line(3.5, 15.5, 21, 15.5);
  const highLaces = [P.line(7, 7, 9.75, 7), P.line(7, 10, 10, 10)];
  mk({
    name: "basketball-shoes",
    tags: ["basketball shoes", "high-tops", "sneakers", "篮球鞋", "高帮鞋", "球鞋"],
    stroke: [P.d(high), highSole, ...highLaces],
    fill: (h) => h.sub(grownArea(h, P.d(high), 2), bands(h, [highSole, ...highLaces], 1.4)),
    secondary: (h) => h.areaD(high),
  });

  const bottle = P.rect(7, 8.5, 10, 13, 2.5);
  const cap = P.rect(9, 5, 6, 3.5, 1);
  const spout = P.line(12, 2.5, 12, 5);
  const grip = [P.line(10, 13, 14, 13), P.line(10, 16.5, 14, 16.5)];
  mk({
    name: "sports-bottle",
    tags: ["water bottle", "sports bottle", "drink", "hydration", "运动水壶", "水瓶", "补水"],
    stroke: [bottle, cap, spout, ...grip],
    fill: (h) => h.union(h.sub(h.rrect(6.25, 7.75, 11.5, 14.5, 3.25), bands(h, grip, 1.5)), h.rrect(8.25, 4.25, 7.5, 5, 1.5), h.band(spout, 2.75)),
    secondary: (h) => h.rrect(7, 8.5, 10, 13, 2.5),
  });
}

// ---------- whistle ----------
const whistleD = "M8.5 9H19.5a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5H13.4A5 5 0 1 1 8.5 9Z";
const whistle = add({
  name: "whistle",
  tags: ["whistle", "referee", "blow", "signal", "哨子", "口哨", "吹哨"],
  stroke: [P.d(whistleD), P.circle(8.5, 14, 1.5), P.line(4.5, 6.5, 6.5, 8.5)],
  fill: (h) => h.union(h.sub(h.union(h.areaD(whistleD), h.band(P.d(whistleD), 2.25)), h.disc(8.5, 14, 1.75)), h.band(P.line(4.5, 6.5, 6.5, 8.5), 2.75)),
  secondary: (h) => h.areaD(whistleD),
});

// ---------- finish / start lines ----------
{
  const pole = P.line(5, 3, 5, 21);
  const flag = P.rect(5, 3.5, 14, 9, 1);
  const cw = 14 / 3;
  const cells = [[0, 0], [2, 0], [1, 1]].map(([i, j]) => P.rect(5 + i * cw + 1.15, 3.5 + j * 4.5 + 1.15, cw - 2.3, 4.5 - 2.3, 0.3));
  const white = [[1, 0], [0, 1], [2, 1]].map(([i, j]) => [5 + i * cw, 3.5 + j * 4.5]);
  mk({
    name: "finish-line",
    tags: ["finish line", "finish", "checkered flag", "end", "终点线", "终点", "方格旗"],
    stroke: [pole, flag, ...cells],
    fill: (h) =>
      h.union(h.sub(h.rrect(4.25, 2.75, 15.5, 10.5, 1.75), white.map(([x, y]) => h.rrect(x + (x === 5 ? 0.75 : 0), y + (y === 3.5 ? 0.75 : 0), cw - (x === 5 || x > 13 ? 0.75 : 0), 3.75, 0.25))), h.band(pole, 2.75)),
    secondary: (h) => h.rrect(5, 3.5, 14, 9, 1),
  });
  const line = P.line(6, 3, 6, 21);
  const lanes = [P.line(6, 7, 21, 7), P.line(6, 17, 21, 17)];
  const arrow = [P.line(9.5, 12, 18.5, 12), head([18.5, 12], 0, 2.75)];
  mk({
    name: "start-line",
    tags: ["start line", "start", "starting line", "go", "起跑线", "起点", "出发"],
    stroke: [line, ...lanes, ...arrow],
    secondary: (h) => h.rrect(6, 7, 15, 10, 0),
  });
}

// ---------- calendar / video / live ----------
const sportsCal = glyph(calendar, G.ball, { name: "sports-calendar", tags: ["sports calendar", "season", "match schedule", "赛历", "体育日历", "赛季"] }, ballGlyphFill);
aliases[sportsCal.name] = ["sports-season"];
glyph(video, G.ball, { name: "sports-video", tags: ["sports video", "highlights", "match video", "体育视频", "比赛视频", "集锦"] }, ballGlyphFill);
{
  const ball = soccer(12, 12, 3.75);
  const waves = [P.d("M7.58 7.58a6.25 6.25 0 0 0 0 8.84"), P.d("M16.42 7.58a6.25 6.25 0 0 1 0 8.84"), P.d("M4.6 4.6a10.25 10.25 0 0 0 0 14.8"), P.d("M19.4 4.6a10.25 10.25 0 0 1 0 14.8")];
  mk({
    name: "sports-live",
    tags: ["live sports", "live match", "broadcast", "直播", "体育直播", "比赛直播"],
    stroke: [...ball.stroke, ...waves],
    fill: (h) => h.union(h.sub(h.disc(12, 12, 4.75), h.band(P.circle(12, 12, 2.6), 0.9)), bands(h, waves)),
    secondary: ball.area,
  });
}

// =====================================================================
// §02 Football & Soccer
// =====================================================================
{
  const b = soccer(12, 12, 9);
  const fb = add({
    name: "football",
    tags: ["football", "soccer", "soccer ball", "足球", "英式足球", "足球赛"],
    stroke: b.stroke,
    fill: b.fill,
    secondary: b.area,
  });
  aliases[fb.name] = ["football-ball"];
}

// ---------- goal ----------
{
  const frame = P.poly([[2.5, 20.5], [2.5, 4.5], [21.5, 4.5], [21.5, 20.5]]);
  const net = [P.line(7.25, 4.5, 7.25, 20.5), P.line(12, 4.5, 12, 20.5), P.line(16.75, 4.5, 16.75, 20.5), P.line(2.5, 10, 21.5, 10), P.line(2.5, 15.25, 21.5, 15.25)];
  const goal = add({
    name: "football-goal",
    tags: ["goal", "goalpost", "net", "soccer goal", "球门", "足球门", "球网"],
    stroke: [frame, ...net],
    fill: (h) => h.union(h.band(frame, 3.25), bands(h, net, 1.75)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 16, 0),
  });
  aliases[goal.name] = ["football-goalpost", "football-net"];
}

// ---------- pitch ----------
{
  const frame = P.rect(2.5, 4.5, 19, 15, 2);
  const inner = [P.line(12, 4.5, 12, 19.5), P.circle(12, 12, 2.75), P.poly([[2.5, 8.5], [6, 8.5], [6, 15.5], [2.5, 15.5]]), P.poly([[21.5, 8.5], [18, 8.5], [18, 15.5], [21.5, 15.5]])];
  const field = mk({
    name: "football-field",
    tags: ["football pitch", "soccer field", "field", "pitch", "足球场", "球场", "场地"],
    stroke: [frame, ...inner],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 2.75), bands(h, [P.line(12, 4, 12, 20), P.circle(12, 12, 2.75), P.poly([[1.5, 8.5], [6, 8.5], [6, 15.5], [1.5, 15.5]]), P.poly([[22.5, 8.5], [18, 8.5], [18, 15.5], [22.5, 15.5]])], 1.5)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 2),
  });
  aliases[field.name] = ["football-pitch", "sports-field"];
}

// ---------- corner flag / corner kick ----------
{
  const pole = P.line(4, 20.5, 4, 3.5);
  const pennant = P.d(rpolyD([[4, 3.5], [12, 6.25], [4, 9]], 0.5));
  const ground = P.line(4, 20.5, 20.5, 20.5);
  const arc = P.d("M4 14.5a6 6 0 0 1 6 6");
  const cf = mk({
    name: "football-corner-flag",
    tags: ["corner flag", "corner", "corner arc", "角旗", "角球区", "角区"],
    stroke: [pole, pennant, ground, arc],
    solid: [pennant],
  });
  aliases[cf.name] = ["football-corner"];

  const pole2 = P.line(3.5, 20.5, 3.5, 9.5);
  const pen2 = P.d(rpolyD([[3.5, 9.5], [9, 11.5], [3.5, 13.5]], 0.5));
  const g2 = P.line(3.5, 20.5, 9, 20.5);
  const arc2 = P.d("M3.5 17a3.5 3.5 0 0 1 3.5 3.5");
  const ball = soccer(10.5, 17, 2.25);
  const path = P.d("M12 14C13 8 15.5 5 20.5 4.5");
  mk({
    name: "football-corner-kick",
    tags: ["corner kick", "corner", "set piece", "角球", "开角球", "定位球"],
    stroke: [pole2, pen2, g2, arc2, ...ball.stroke, path, head([20.5, 4.5], -8, 2.5)],
    fill: (h) => h.union(grownArea(h, pen2, 1.5), bands(h, [pole2, g2, arc2, path, head([20.5, 4.5], -8, 2.5)]), h.disc(10.5, 17, 3.25)),
    secondary: ball.area,
  });
}

// ---------- penalty area / center circle ----------
{
  const goalLine = P.line(2.5, 4.5, 21.5, 4.5);
  const box = P.poly([[5, 4.5], [5, 14], [19, 14], [19, 4.5]]);
  const six = P.poly([[9, 4.5], [9, 8], [15, 8], [15, 4.5]]);
  const spot = P.dot(12, 11, 0.4);
  const d = P.d("M9 14A4.25 4.25 0 0 0 15 14");
  const goal = P.poly([[10, 4.5], [10, 2.5], [14, 2.5], [14, 4.5]]);
  mk({
    name: "football-penalty-area",
    tags: ["penalty area", "penalty box", "18-yard box", "禁区", "罚球区", "大禁区"],
    stroke: [goalLine, box, six, spot, d, goal],
    secondary: (h) => h.rrect(5, 4.5, 14, 9.5, 0),
  });
  const frame = P.rect(3, 3, 18, 18, 2);
  const mid = P.line(12, 3, 12, 21);
  const ring = P.circle(12, 12, 5);
  mk({
    name: "football-center-circle",
    tags: ["center circle", "centre spot", "kick-off circle", "中圈", "中线", "开球点"],
    stroke: [frame, mid, ring, P.dot(12, 12, 0.5)],
    fill: (h) => h.union(h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 2.75), bands(h, [P.line(12, 2, 12, 22), ring], 1.5)), h.disc(12, 12, 1.5)),
    secondary: (h) => h.disc(12, 12, 5),
  });
}

// ---------- football actions with a ball ----------
{
  const ballAt = (x, y, r) => soccer(x, y, r);
  const ballFill = (h, x, y, r) => h.sub(h.disc(x, y, r + 1), h.band(P.circle(x, y, r * 0.66), 0.9));

  // pass: ball -> straight arrow -> teammate marker
  {
    const b = ballAt(5.75, 18.25, 3);
    const arrow = [P.line(8.5, 15.5, 16, 8), head([16, 8], -45, 2.5)];
    const mate = P.circle(19.5, 4.5, 1.75);
    add({
      name: "football-pass",
      tags: ["pass", "through ball", "assist", "传球", "传递", "助攻"],
      stroke: [...b.stroke, ...arrow, mate],
      fill: (h) => h.union(ballFill(h, 5.75, 18.25, 3), bands(h, arrow), h.disc(19.5, 4.5, 2.75)),
      secondary: b.area,
    });
  }
  // cross: ball -> high curved arrow
  {
    const b = ballAt(5.25, 18.5, 3);
    const path = P.d("M6.5 14.5C7.5 6 14 3 19.5 6.5");
    const arrow = [path, head([19.5, 6.5], 35, 2.5)];
    add({
      name: "football-cross",
      tags: ["cross", "centre", "lofted pass", "传中", "横传", "吊传"],
      stroke: [...b.stroke, ...arrow, P.line(15, 20.5, 21, 20.5)],
      fill: (h) => h.union(ballFill(h, 5.25, 18.5, 3), bands(h, [...arrow, P.line(15, 20.5, 21, 20.5)])),
      secondary: b.area,
    });
  }
  // shot: ball with speed lines
  {
    const b = ballAt(15, 12, 6);
    const speed = [P.line(2.5, 8.5, 6.5, 8.5), P.line(2, 12, 6, 12), P.line(2.5, 15.5, 6.5, 15.5)];
    add({
      name: "football-shot",
      tags: ["shot", "shoot", "strike", "射门", "打门", "射球"],
      stroke: [...b.stroke, ...speed],
      fill: (h) => h.union(b.fill(h), bands(h, speed)),
      secondary: b.area,
    });
  }
  // dribble: zigzag path to the ball
  {
    const b = ballAt(17.5, 17.5, 3.5);
    const path = [P.poly([[3.5, 3.5], [10, 6.5], [5.5, 10.5], [12.5, 13.5]]), head([12.5, 13.5], 23, 2.5)];
    add({
      name: "football-dribble",
      tags: ["dribble", "dribbling", "run with the ball", "盘带", "带球", "过人"],
      stroke: [...b.stroke, ...path],
      fill: (h) => h.union(ballFill(h, 17.5, 17.5, 3.5), bands(h, path)),
      secondary: b.area,
    });
  }
  // free kick: ball curling over a wall of three
  {
    const wall = [9.75, 14, 18.25].flatMap((x) => [P.dot(x, 11, 0.75), P.line(x, 14, x, 19.5)]);
    const b = ballAt(4.75, 18.75, 2.25);
    const path = [P.d("M5.5 15.5C6.5 7 12 3 20 5.5"), head([20, 5.5], 18, 2.25)];
    add({
      name: "football-free-kick",
      tags: ["free kick", "set piece", "wall", "任意球", "直接任意球", "人墙"],
      stroke: [...wall, ...b.stroke, ...path],
      fill: (h) => h.union(bands(h, wall), ballFill(h, 4.75, 18.75, 2.25), bands(h, path)),
      secondary: (h) => h.rrect(8.25, 12.5, 11.5, 7, 1.5),
    });
  }
  // penalty / shootout: goal + ball(s)
  {
    const goal = P.poly([[3.5, 12.5], [3.5, 4], [20.5, 4], [20.5, 12.5]]);
    const net = [P.line(9.17, 4, 9.17, 12.5), P.line(14.83, 4, 14.83, 12.5), P.line(3.5, 8.25, 20.5, 8.25)];
    const netFill = (h) => h.union(h.band(goal, 2.75), bands(h, net, 1.5));
    const b = ballAt(12, 18, 3);
    add({
      name: "football-penalty",
      tags: ["penalty", "penalty kick", "spot kick", "点球", "罚点球", "十二码"],
      stroke: [goal, ...net, ...b.stroke],
      fill: (h) => h.union(netFill(h), ballFill(h, 12, 18, 3)),
      secondary: (h) => h.rrect(3.5, 4, 17, 8.5, 0),
    });
    const balls = [5.5, 12, 18.5].map((x) => P.circle(x, 18.5, 2));
    const marks = [P.dot(5.5, 18.5, 0.5), P.dot(12, 18.5, 0.5)];
    add({
      name: "football-shootout",
      tags: ["penalty shootout", "shootout", "spot kicks", "点球大战", "互射点球", "决胜点球"],
      stroke: [goal, ...net, ...balls, ...marks],
      fill: (h) => h.union(netFill(h), h.disc(5.5, 18.5, 3), h.disc(12, 18.5, 3), h.band(balls[2], 2.5)),
      secondary: (h) => h.rrect(3.5, 4, 17, 8.5, 0),
    });
  }
  // goal kick: ball in the six-yard box, kicked out
  {
    const line = P.line(2.5, 20.5, 21.5, 20.5);
    const box = P.poly([[5.5, 20.5], [5.5, 13.5], [18.5, 13.5], [18.5, 20.5]]);
    const b = ballAt(12, 17.25, 1.75);
    const arrow = [P.line(12, 11, 12, 3.5), head([12, 3.5], -90, 2.75)];
    add({
      name: "football-goal-kick",
      tags: ["goal kick", "restart", "kick out", "球门球", "开球门球", "大脚"],
      stroke: [line, box, ...b.stroke, ...arrow],
      fill: (h) => h.union(bands(h, [line, box, ...arrow]), h.disc(12, 17.25, 2.75)),
      secondary: (h) => h.rrect(5.5, 13.5, 13, 7, 0),
    });
  }
}

// ---------- football figures ----------
figure({
  name: "football-kick",
  tags: ["kick", "kicking", "strike the ball", "踢球", "射门", "踢"],
  hx: 8,
  hy: 4.25,
  limbs: [
    P.line(8.5, 7.75, 9.5, 13),
    P.poly([[8.75, 9], [5.75, 10], [4, 12.5]]),
    P.poly([[8.75, 9], [11.5, 8.5], [13.25, 10.25]]),
    P.poly([[9.5, 13], [8.5, 17], [9.25, 21]]),
    P.poly([[9.5, 13], [13, 15.75], [15.25, 17.5]]),
  ],
  extra: [P.circle(18.75, 18.5, 2.5), P.dot(18.75, 18.5, 0.6)],
  extraFill: (h) => h.sub(h.disc(18.75, 18.5, 3.5), h.band(P.circle(18.75, 18.5, 1.9), 0.8)),
});
figure({
  name: "football-header",
  tags: ["header", "heading", "head the ball", "头球", "顶球", "争顶"],
  hx: 9,
  hy: 9.25,
  limbs: [
    P.line(9.5, 12.75, 10.5, 18),
    P.poly([[9.75, 13.75], [6.5, 15.25], [4.75, 17.5]]),
    P.poly([[9.75, 13.75], [13, 14.5], [15, 16.5]]),
    P.poly([[10.5, 18], [9, 21.5]]),
    P.poly([[10.5, 18], [13.5, 21.5]]),
  ],
  extra: [P.circle(15.25, 4.25, 2.5), P.dot(15.25, 4.25, 0.6), P.line(11.5, 6.25, 12.5, 7.25), P.line(9.25, 4.5, 9.25, 5.75)],
  extraFill: (h) => h.union(h.sub(h.disc(15.25, 4.25, 3.5), h.band(P.circle(15.25, 4.25, 1.9), 0.8)), bands(h, [P.line(11.5, 6.25, 12.5, 7.25), P.line(9.25, 4.5, 9.25, 5.75)])),
});
{
  const st = figure({
    name: "football-slide-tackle",
    tags: ["slide tackle", "tackle", "sliding", "铲球", "滑铲", "抢断"],
    hx: 5.25,
    hy: 9,
    limbs: [
      P.line(6.25, 12.25, 10, 16),
      P.poly([[7, 13], [4.5, 15.75], [3, 18.5]]),
      P.poly([[10, 16], [16, 18.5]]),
      P.poly([[10, 16], [13, 13], [15.75, 14]]),
    ],
    extra: [P.circle(19.25, 16, 2.25), P.dot(19.25, 16, 0.55), P.line(2.5, 21, 21.5, 21)],
    extraFill: (h) => h.union(h.sub(h.disc(19.25, 16, 3.25), h.band(P.circle(19.25, 16, 1.7), 0.8)), h.band(P.line(2.5, 21, 21.5, 21), 2.75)),
  });
  aliases[st.name] = ["football-tackle"];
}
figure({
  name: "football-save",
  tags: ["save", "dive", "goalkeeper save", "扑救", "扑球", "救险"],
  hx: 14.5,
  hy: 10,
  limbs: [
    P.line(12.5, 12.25, 8.25, 16),
    P.poly([[12.25, 12.5], [15.5, 8.5], [17.25, 6.75]]),
    P.poly([[8.25, 16], [4.75, 15.75], [2.75, 17.5]]),
    P.poly([[8.25, 16], [6.5, 19], [3.75, 20.5]]),
  ],
  extra: [P.circle(19.75, 4.25, 2.25), P.dot(19.75, 4.25, 0.55)],
  extraFill: (h) => h.sub(h.disc(19.75, 4.25, 3.25), h.band(P.circle(19.75, 4.25, 1.7), 0.8)),
});
figure({
  name: "football-goalkeeper",
  tags: ["goalkeeper", "keeper", "goalie", "守门员", "门将", "门卫"],
  hx: 12,
  hy: 8.25,
  limbs: [
    P.line(12, 11.25, 12, 16),
    P.poly([[12, 12], [8.75, 11.5], [7.5, 8]]),
    P.poly([[12, 12], [15.25, 11.5], [16.5, 8]]),
    P.poly([[9.5, 20.5], [12, 16], [14.5, 20.5]]),
  ],
  extra: [P.poly([[2.5, 21], [2.5, 3.5], [21.5, 3.5], [21.5, 21]])],
  secondary: (h) => h.rrect(2.5, 3.5, 19, 17.5, 0),
});
figure({
  name: "football-throw-in",
  tags: ["throw-in", "throw in", "restart", "界外球", "掷界外球", "边线球"],
  hx: 12,
  hy: 8.75,
  limbs: [
    P.line(12, 11.75, 12, 16.5),
    P.poly([[12, 12.5], [8.5, 10], [9.75, 5.25]]),
    P.poly([[12, 12.5], [15.5, 10], [14.25, 5.25]]),
    P.poly([[9.5, 21], [12, 16.5], [14.5, 21]]),
  ],
  extra: [P.circle(12, 3.5, 2.25), P.dot(12, 3.5, 0.55)],
  extraFill: (h) => h.sub(h.disc(12, 3.5, 3.25), h.band(P.circle(12, 3.5, 1.7), 0.8)),
});

// ---------- positions: pitch map with the player's spot marked ----------
{
  const frame = P.rect(4.5, 2.5, 15, 19, 2);
  const boxes = [P.poly([[8.5, 2.5], [8.5, 6], [15.5, 6], [15.5, 2.5]]), P.poly([[8.5, 21.5], [8.5, 18], [15.5, 18], [15.5, 21.5]])];
  const mid = P.line(4.5, 12, 19.5, 12);
  const pos = (name, tags, x, y) => {
    const knock = H.disc(x, y, 3.25);
    const lines = clipPrims([mid, ...boxes], knock);
    knock.remove();
    add({
      name,
      tags,
      stroke: [frame, ...lines, P.circle(x, y, 1.5), P.dot(x, y, 0.5)],
      fill: (h) => h.union(h.sub(h.rrect(3.75, 1.75, 16.5, 20.5, 2.75), bands(h, [P.line(4, 12, 20, 12), ...boxes], 1.4), h.disc(x, y, 3.25)), h.disc(x, y, 2)),
      secondary: (h) => h.rrect(4.5, 2.5, 15, 19, 2),
    });
  };
  pos("football-striker", ["striker", "forward", "centre forward", "前锋", "中锋", "射手"], 12, 8.75);
  pos("football-midfielder", ["midfielder", "midfield", "playmaker", "中场", "中场球员", "组织者"], 12, 12);
  pos("football-defender", ["defender", "centre back", "defence", "后卫", "中后卫", "防守球员"], 12, 15);
  pos("football-winger", ["winger", "wide player", "flank", "边锋", "边路球员", "边前卫"], 16.75, 9.25);
}

// ---------- captain / bench / substitution ----------
glyph(user, G.captain, { name: "football-captain", tags: ["captain", "armband", "skipper", "队长", "队长袖标", "领队"] });
{
  const shelter = P.d("M3 20.5V11a9 7 0 0 1 18 0v9.5");
  const seat = P.line(6, 15.5, 18, 15.5);
  const legs = [P.line(7.5, 15.5, 7.5, 20.5), P.line(16.5, 15.5, 16.5, 20.5)];
  mk({
    name: "football-bench",
    tags: ["bench", "dugout", "substitutes", "替补席", "教练席", "休息区"],
    stroke: [shelter, seat, ...legs],
    secondary: (h) => h.areaD("M3 20.5V11a9 7 0 0 1 18 0v9.5Z"),
  });
}
{
  const board = P.rect(3, 3, 18, 12, 2);
  const up = [P.line(8.5, 12, 8.5, 6), head([8.5, 6], -90, 2.25)];
  const down = [P.line(15.5, 6, 15.5, 12), head([15.5, 12], 90, 2.25)];
  const handle = P.line(12, 15, 12, 21);
  const sub = add({
    name: "football-substitution",
    tags: ["substitution", "sub", "player change", "换人", "替补", "换人牌"],
    stroke: [board, ...up, ...down, handle],
    fill: (h) => h.union(h.sub(h.rrect(2.25, 2.25, 19.5, 13.5, 2.75), bands(h, [...up, ...down], 1.6)), h.band(handle, 2.75)),
    secondary: (h) => h.rrect(3, 3, 18, 12, 2),
  });
  aliases[sub.name] = ["basketball-substitution"];
}

// ---------- offside flag ----------
{
  const stick = P.line(7, 21, 4, 3.5);
  const flagPts = [[4.25, 4.5], [17.5, 2.5], [18.75, 11], [5.6, 13]];
  const flag = P.d(rpolyD(flagPts, 0.75));
  const diag = P.line(4.75, 12.75, 17.75, 3);
  mk({
    name: "football-offside",
    tags: ["offside", "linesman flag", "assistant referee", "越位", "越位旗", "边裁"],
    stroke: [stick, flag, diag],
    fill: (h) => h.union(h.sub(grownArea(h, flag, 2), h.areaD("M5.75 13.5L18.25 3.5 19.25 11.5Z")), h.band(stick, 2.75), h.band(flag, 2)),
    secondary: (h) => h.areaD(rpolyD(flagPts, 0.75)),
  });
}

// ---------- foul ----------
{
  const foul = badge(whistle, "alert", { name: "football-foul", tags: ["foul", "infringement", "free kick awarded", "犯规", "侵犯", "违例"] });
  aliases[foul.name] = ["basketball-foul"];
}

// ---------- cards ----------
{
  const pts = [[6.5, 3], [17.5, 3], [17.5, 21], [6.5, 21]].map((p) => rot(p, [12, 12], 10));
  const card = P.d(rpolyD(pts, 2));
  const cardFill = (h) => h.union(h.areaD(rpolyD(pts, 2)), h.band(card, 2));
  const bang = [P.line(12.4, 7.5, 11.8, 13), P.dot(11.45, 16.5, 0.4)];
  add({
    name: "football-yellow-card",
    tags: ["yellow card", "booking", "caution", "黄牌", "警告", "黄牌警告"],
    stroke: [card, ...bang],
    fill: (h) => h.sub(cardFill(h), bands(h, bang, 1.75)),
    secondary: (h) => h.areaD(rpolyD(pts, 2)),
  });
  const x = [P.line(9.6, 9.6, 14.4, 14.4), P.line(14.4, 9.6, 9.6, 14.4)].map((p) => ({ ...p, pts: p.pts.map((q) => rot(q, [12, 12], 10)) }));
  add({
    name: "football-red-card",
    tags: ["red card", "sent off", "dismissal", "红牌", "罚下", "红牌罚下"],
    stroke: [card, ...x],
    fill: (h) => h.sub(cardFill(h), bands(h, x, 1.75)),
    secondary: (h) => h.areaD(rpolyD(pts, 2)),
  });
}

// ---------- VAR: monitor with a replay arrow ----------
{
  const screen = P.rect(2.5, 3.5, 19, 13, 2);
  const stand = [P.line(12, 16.5, 12, 20.5), P.line(8, 20.5, 16, 20.5)];
  const replay = [P.d("M12 6.75a3.25 3.25 0 1 1-3.1 2.3"), P.poly([[7.75, 7], [8.9, 9.05], [11, 8]])];
  mk({
    name: "football-var",
    tags: ["var", "video assistant referee", "video review", "视频助理裁判", "VAR", "回看"],
    stroke: [screen, ...stand, ...replay],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 2.75, 20.5, 14.5, 2.75), bands(h, replay, 1.5)), bands(h, stand)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 13, 2),
  });
}

badge(stopwatch, "plus", { name: "football-extra-time", tags: ["extra time", "added time", "stoppage time", "加时赛", "补时", "伤停补时"] });

// ---------- goalkeeper gloves ----------
{
  const hand = "M7.5 17.5L4.4 13.4a1.6 1.6 0 0 1 2.6-1.9L8.5 13.5V6a1.5 1.5 0 0 1 3 0V4.5a1.5 1.5 0 0 1 3 0V6a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0V14a5 5 0 0 1-3 4.6V17.5Z";
  const cuff = P.rect(7.5, 17.5, 10, 4, 1);
  const gaps = [P.line(11.5, 6, 11.5, 11), P.line(14.5, 6, 14.5, 11)];
  add({
    name: "football-gloves",
    tags: ["goalkeeper gloves", "gloves", "keeper gloves", "守门员手套", "手套", "门将手套"],
    stroke: [P.d(hand), cuff, ...gaps],
    fill: (h) => h.sub(h.union(h.scaled(h.areaD(hand), 1.07, h.pt(12.5, 11)), h.rrect(6.75, 16.75, 11.5, 5.5, 1.75)), bands(h, gaps, 1.5), h.band(P.line(7, 17.5, 18, 17.5), 1.2)),
    secondary: (h) => h.areaD(hand),
  });
}

// ---------- tactics board ----------
{
  const board = P.rect(2.5, 4, 19, 16, 2);
  const mid = P.line(12, 4, 12, 20);
  const xMark = [P.line(5.5, 7.5, 8, 10), P.line(8, 7.5, 5.5, 10)];
  const o = P.circle(17.25, 15.5, 1.5);
  const path = [P.d("M7 13.5c.5 3 3 4 6.5 3.25"), head([13.5, 16.75], -10, 1.75)];
  mk({
    name: "football-tactics",
    tags: ["tactics", "tactics board", "game plan", "战术", "战术板", "战术布置"],
    stroke: [board, mid, ...xMark, o, ...path],
    fill: (h) => h.sub(h.rrect(1.75, 3.25, 20.5, 17.5, 2.75), bands(h, [P.line(12, 3.5, 12, 20.5), ...xMark, o, ...path], 1.5)),
    secondary: (h) => h.rrect(2.5, 4, 19, 16, 2),
  });
}

// ---------- formations: rows of players on a vertical pitch ----------
{
  const frame = P.rect(3.5, 2.5, 17, 19, 2);
  const row = (n, y) => {
    const xs = n === 1 ? [12] : Array.from({ length: n }, (_, i) => 6.5 + (11 * i) / (n - 1));
    if (n === 2) return [9.5, 14.5].map((x) => [x, y]);
    if (n === 3) return [8, 12, 16].map((x) => [x, y]);
    if (n === 4) return [7, 10.33, 13.67, 17].map((x) => [x, y]);
    return xs.map((x) => [x, y]);
  };
  const formation = (name, tags, [d, m, f]) => {
    const spots = [[12, 19], ...row(d, 15.25), ...row(m, 11), ...row(f, 6.25)];
    return add({
      name,
      tags,
      stroke: [frame, ...spots.map(([x, y]) => P.dot(x, y, 0.3))],
      fill: (h) => h.sub(h.rrect(2.75, 1.75, 18.5, 20.5, 2.75), spots.map(([x, y]) => h.disc(x, y, 1.2))),
      secondary: (h) => h.rrect(3.5, 2.5, 17, 19, 2),
    });
  };
  const f442 = formation("football-4-4-2", ["4-4-2", "formation", "lineup", "阵型", "442阵型", "首发阵容"], [4, 4, 2]);
  aliases[f442.name] = ["football-formation"];
  formation("football-4-3-3", ["4-3-3", "formation", "attacking", "阵型", "433阵型", "三前锋"], [4, 3, 3]);
  formation("football-3-5-2", ["3-5-2", "formation", "wing backs", "阵型", "352阵型", "三中卫"], [3, 5, 2]);
}

// =====================================================================
// §03 Basketball
// =====================================================================
const bbMain = (() => {
  const b = bball(12, 12, 9);
  const d = add({
    name: "basketball",
    tags: ["basketball", "ball", "hoops", "篮球", "篮球运动", "打篮球"],
    stroke: b.stroke,
    fill: b.fill,
    secondary: b.area,
  });
  aliases[d.name] = ["basketball-ball"];
  return d;
})();

// ---------- hoop (on a stand) / net / backboard ----------
{
  const stand = [P.line(4, 21, 9, 21), P.poly([[6.5, 21], [6.5, 6.5], [12, 6.5]])];
  const board = P.line(12.5, 2.5, 12.5, 11);
  const rim = P.line(12.5, 9.5, 19.5, 9.5);
  const net = [P.poly([[13.75, 9.5], [14.75, 15], [18, 15], [19, 9.5]]), P.line(16.4, 9.5, 16.4, 15)];
  mk({
    name: "basketball-hoop",
    tags: ["hoop", "basketball stand", "goal", "篮球架", "篮筐", "球架"],
    stroke: [...stand, board, rim, ...net],
    fill: (h) => h.union(bands(h, [...stand, rim, ...net]), h.band(board, 3.25)),
    secondary: (h) => h.areaD("M13.75 9.5L14.75 15H18L19 9.5Z"),
  });

  const rimE = P.d(ellipseD(12, 5.5, 7.5, 2.25));
  const sides = [P.line(4.75, 6.25, 8, 20), P.line(19.25, 6.25, 16, 20)];
  const mesh = [P.line(9.5, 7.75, 10.75, 20), P.line(14.5, 7.75, 13.25, 20), P.line(5.75, 11, 18.25, 11), P.line(6.9, 15.5, 17.1, 15.5)];
  const netDef = mk({
    name: "basketball-net",
    tags: ["basketball net", "rim", "ring", "basket", "篮网", "篮圈", "篮筐"],
    stroke: [rimE, ...sides, ...mesh],
    fill: (h) => h.union(h.band(rimE, 3), bands(h, sides), bands(h, mesh, 1.75)),
    secondary: (h) => h.areaD("M4.75 6.25L8 20H16L19.25 6.25Z"),
  });
  aliases[netDef.name] = ["basketball-rim"];

  const bb = P.rect(2.5, 3, 19, 11.5, 2);
  const target = P.rect(8.5, 7, 7, 5, 0.5);
  const ring = P.d(ellipseD(12, 15.25, 4, 1.25));
  const strings = [P.line(8.5, 16, 9.75, 20.5), P.line(15.5, 16, 14.25, 20.5), P.line(12, 16.5, 12, 20.5)];
  mk({
    name: "basketball-backboard",
    tags: ["backboard", "board", "glass", "篮板", "篮球板", "篮板架"],
    stroke: [bb, target, ring, ...strings],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 2.25, 20.5, 13, 2.75), h.band(target, 1.5), h.areaD(ellipseD(12, 15.25, 5.25, 2.5))), h.band(ring, 2.5), bands(h, strings, 2.25)),
    secondary: (h) => h.rrect(2.5, 3, 19, 11.5, 2),
  });
}

// ---------- courts ----------
{
  const frame = P.rect(2.5, 4.5, 19, 15, 1.5);
  const mid = P.line(12, 4.5, 12, 19.5);
  const circ = P.circle(12, 12, 2.25);
  const arcs = [P.d("M2.5 6.75a5.5 5.25 0 0 1 0 10.5"), P.d("M21.5 6.75a5.5 5.25 0 0 0 0 10.5")];
  const keys = [P.poly([[2.5, 10], [5, 10], [5, 14], [2.5, 14]]), P.poly([[21.5, 10], [19, 10], [19, 14], [21.5, 14]])];
  const court = mk({
    name: "basketball-court",
    tags: ["basketball court", "court", "hardwood", "篮球场", "球场", "场地"],
    stroke: [frame, mid, circ, ...arcs, ...keys],
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 2.25), bands(h, [P.line(12, 4, 12, 20), circ, ...arcs, ...keys], 1.4)),
    secondary: (h) => h.rrect(2.5, 4.5, 19, 15, 1.5),
  });
  aliases[court.name] = ["court"];

  const hf = P.rect(3, 3, 18, 18, 1.5);
  const key = P.poly([[9, 3], [9, 10.5], [15, 10.5], [15, 3]]);
  const ft = P.d("M9 10.5a3 3 0 0 0 6 0");
  const three = P.d("M5 3v3.5a7 7 0 0 0 14 0V3");
  const center = P.d("M9.25 21a2.75 2.75 0 0 1 5.5 0");
  mk({
    name: "basketball-half-court",
    tags: ["half court", "half-court", "key", "半场", "半场篮球", "三秒区"],
    stroke: [hf, key, ft, three, center],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 2.25), bands(h, [P.poly([[9, 2], [9, 10.5], [15, 10.5], [15, 2]]), ft, P.d("M5 2v4.5a7 7 0 0 0 14 0V2"), P.d("M9.25 22v-1a2.75 2.75 0 0 1 5.5 0v1")], 1.4)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 1.5),
  });

  const base = P.line(2.5, 3.5, 21.5, 3.5);
  const arc3 = P.d("M4 3.5v3.25a8 8 0 0 0 16 0V3.5");
  const hoopC = P.circle(12, 6, 1.25);
  const ball = bballSmall(18, 18, 3.25);
  const tri = [P.d("M7.25 15.5a3.25 3.25 0 1 1 0 0")];
  void tri;
  add({
    name: "basketball-three-point",
    tags: ["three-pointer", "3-point line", "three point shot", "三分", "三分球", "三分线"],
    stroke: [base, arc3, hoopC, ...ball.stroke],
    fill: (h) => h.union(bands(h, [base, arc3]), h.disc(12, 6, 2.25), ball.fill(h)),
    secondary: (h) => h.areaD("M4 3.5v3.25a8 8 0 0 0 16 0V3.5Z"),
  });

  const lane = P.poly([[8, 3.5], [8, 13], [16, 13], [16, 3.5]]);
  const ftc = P.circle(12, 13, 4);
  const hoop2 = P.circle(12, 6, 1.25);
  const ftDef = mk({
    name: "basketball-free-throw",
    tags: ["free throw", "foul shot", "free-throw line", "罚球", "罚球线", "罚篮"],
    stroke: [P.line(2.5, 3.5, 21.5, 3.5), lane, ftc, hoop2],
    fill: (h) => h.union(bands(h, [P.line(2.5, 3.5, 21.5, 3.5), lane, ftc]), h.disc(12, 6, 2.25)),
    secondary: (h) => h.union(h.rrect(8, 3.5, 8, 9.5, 0), h.disc(12, 13, 4)),
  });
  aliases[ftDef.name] = ["basketball-free-throw-shot"];
}

// ---------- basketball shots / moves ----------
{
  // dunk: figure slamming the ball into a rim
  figure({
    name: "basketball-dunk",
    tags: ["dunk", "slam dunk", "jam", "扣篮", "灌篮", "暴扣"],
    hx: 9.5,
    hy: 8.75,
    limbs: [
      P.line(10, 12.25, 9.25, 16.75),
      P.poly([[10, 12.75], [12.75, 9.5], [14.75, 6.75]]),
      P.poly([[10, 12.75], [6.75, 13.75]]),
      P.poly([[9.25, 16.75], [12, 18.5], [10.75, 21]]),
      P.poly([[9.25, 16.75], [6.5, 18.5], [4.25, 17.75]]),
    ],
    extra: [P.line(21.5, 2.5, 21.5, 10), P.line(15.5, 8, 21.5, 8), P.poly([[16, 8], [16.75, 12], [19.75, 12], [20.5, 8]]), P.circle(16.75, 4.5, 1.75)],
    extraFill: (h) => h.union(bands(h, [P.line(21.5, 2.5, 21.5, 10), P.line(15.5, 8, 21.5, 8), P.poly([[16, 8], [16.75, 12], [19.75, 12], [20.5, 8]])]), h.disc(16.75, 4.5, 2.75)),
  });
  // layup: ball banked off the board into the rim
  {
    const board = P.line(20.5, 2.5, 20.5, 11.5);
    const rim = P.line(14.5, 9.5, 20.5, 9.5);
    const net = P.poly([[15, 9.5], [15.75, 14], [18.75, 14], [19.5, 9.5]]);
    const b = bballSmall(5.5, 17.5, 3);
    const path = [...dashed([7.5, 14.5], [18.75, 4.5], 3), P.line(19.75, 5.25, 17.75, 7.75)];
    add({
      name: "basketball-layup",
      tags: ["layup", "lay-up", "bank shot", "上篮", "三步上篮", "打板"],
      stroke: [board, rim, net, ...b.stroke, ...path],
      fill: (h) => h.union(h.band(board, 3.25), bands(h, [rim, net, ...path]), b.fill(h)),
      secondary: (h) => h.union(b.area(h), h.areaD("M15 9.5L15.75 14H18.75L19.5 9.5Z")),
    });
  }
  figure({
    name: "basketball-jump-shot",
    tags: ["jump shot", "jumper", "shooting", "跳投", "投篮", "跳起投篮"],
    hx: 10,
    hy: 8.5,
    limbs: [
      P.line(10.25, 11.75, 10, 16),
      P.poly([[10.25, 12.25], [12.75, 10.25], [13.25, 6.75]]),
      P.poly([[10.25, 12.25], [8, 9.5], [9.75, 5.75]]),
      P.poly([[10, 16], [12.5, 17.5], [11.25, 20]]),
      P.poly([[10, 16], [7.75, 17.75], [8.5, 20.25]]),
    ],
    extra: [P.circle(13.5, 3.75, 2.25), P.line(13.5, 1.5, 13.5, 6), P.line(16.5, 21.5, 21, 21.5), P.line(3, 21.5, 5, 21.5)],
    extraFill: (h) => h.union(h.sub(h.disc(13.5, 3.75, 3.25), h.band(P.line(13.5, 1, 13.5, 7), 1)), bands(h, [P.line(16.5, 21.5, 21, 21.5), P.line(3, 21.5, 5, 21.5)])),
  });
  figure({
    name: "basketball-hook-shot",
    tags: ["hook shot", "skyhook", "hook", "勾手", "勾手投篮", "天勾"],
    hx: 8.5,
    hy: 8.25,
    limbs: [
      P.line(8.75, 11.5, 8.75, 16.25),
      P.d("M9 12C10 7.25 12.5 4.75 15.75 5"),
      P.poly([[8.75, 12.5], [4.75, 13.5]]),
      P.poly([[8.75, 16.25], [6.75, 21]]),
      P.poly([[8.75, 16.25], [11.5, 17.25], [11, 20]]),
    ],
    extra: [P.circle(18.25, 6, 2.25), P.line(16, 6, 20.5, 6)],
    extraFill: (h) => h.sub(h.disc(18.25, 6, 3.25), h.band(P.line(15.5, 6, 21, 6), 1)),
  });
  figure({
    name: "basketball-dribble",
    tags: ["dribble", "dribbling", "bounce", "运球", "拍球", "带球"],
    hx: 9.5,
    hy: 4.25,
    limbs: [
      P.line(9.5, 7.75, 9.5, 13.5),
      P.poly([[9.5, 8.75], [12.5, 11.25], [14.75, 11.5]]),
      P.poly([[9.5, 8.75], [6.5, 11.25], [6, 13.5]]),
      P.poly([[9.5, 13.5], [7.5, 21]]),
      P.poly([[9.5, 13.5], [11.5, 21]]),
    ],
    extra: [P.circle(16.25, 18, 2.5), P.line(16.25, 15.5, 16.25, 20.5), P.line(18.75, 12.5, 18.75, 14.5), P.line(14, 13.75, 14, 14.75)],
    extraFill: (h) => h.union(h.sub(h.disc(16.25, 18, 3.5), h.band(P.line(16.25, 14.5, 16.25, 21.5), 1)), h.band(P.line(18.75, 12.5, 18.75, 14.5), 2.75)),
  });
  // pass: bounce pass to a ball
  {
    const b = bballSmall(18.25, 6.5, 3.25);
    const path = [P.poly([[3, 4.5], [9.5, 19.5], [13.5, 11.5]]), head([13.5, 11.5], -63, 2.5)];
    add({
      name: "basketball-pass",
      tags: ["pass", "bounce pass", "chest pass", "传球", "击地传球", "传递"],
      stroke: [...b.stroke, ...path],
      fill: (h) => h.union(b.fill(h), bands(h, path)),
      secondary: b.area,
    });
  }
  // rebound: ball bouncing up off the rim
  {
    const rimE = P.d(ellipseD(12, 13, 6, 1.75));
    const net = [P.poly([[6.5, 13.75], [8.5, 20.5], [15.5, 20.5], [17.5, 13.75]])];
    const b = bballSmall(12, 4.75, 2.75);
    const arrows = [P.d("M5 10.5c-.5-2.25 0-4.25 1.75-5.5"), head([6.75, 5], -45, 1.75), P.d("M19 10.5c.5-2.25 0-4.25-1.75-5.5"), head([17.25, 5], -135, 1.75)];
    add({
      name: "basketball-rebound",
      tags: ["rebound", "board", "offensive rebound", "篮板球", "抢篮板", "篮板"],
      stroke: [rimE, ...net, ...b.stroke, ...arrows],
      fill: (h) => h.union(h.band(rimE, 2.75), bands(h, net), b.fill(h), bands(h, arrows)),
      secondary: (h) => h.union(b.area(h), h.areaD("M6.5 13.75L8.5 20.5H15.5L17.5 13.75Z")),
    });
  }
  // block: open hand against the ball
  {
    const hand = H.paper.PathItem.create(
      "M8 14.5V6a1.5 1.5 0 0 1 3 0V4.5a1.5 1.5 0 0 1 3 0V6a1.5 1.5 0 0 1 3 0v3.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1.2a6 6 0 0 1-4.6-2.2L4 15a1.6 1.6 0 0 1 2.4-2.1Z",
    );
    hand.scale(0.78, H.pt(12, 12));
    hand.translate(H.pt(3, 2.25));
    const handD = hand.getPathData(null, 2);
    hand.remove();
    const b = bballSmall(5.75, 5.75, 3.25);
    const fingers = [P.line(11.85, 8.05, 11.85, 11.5), P.line(14.2, 8.05, 14.2, 11.5)];
    add({
      name: "basketball-block",
      tags: ["block", "blocked shot", "rejection", "盖帽", "封盖", "拦截"],
      stroke: [P.d(handD), ...fingers, ...b.stroke],
      fill: (h) => h.union(h.sub(h.scaled(h.areaD(handD), 1.09, h.pt(15, 14)), bands(h, fingers, 1.4)), b.fill(h)),
      secondary: (h) => h.areaD(handD),
    });
  }
  glyph(bbMain, G.grab, { name: "basketball-steal", tags: ["steal", "takeaway", "strip the ball", "抢断", "断球", "偷球"] });
  badge(bbMain, "arrow-right", { name: "basketball-assist", tags: ["assist", "dime", "set up", "助攻", "妙传", "传球助攻"] });
  glyph(bbMain, G.swap, { name: "basketball-turnover", tags: ["turnover", "lost ball", "giveaway", "失误", "丢球", "球权转换"] });
  {
    const t = "M5.5 3.5h13a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-4V18.5a2.5 2.5 0 0 1-5 0V8.5h-4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z";
    mk({
      name: "basketball-timeout",
      tags: ["timeout", "time out", "T signal", "暂停", "请求暂停", "叫暂停"],
      stroke: [P.d(t)],
      solid: [P.d(t)],
    });
  }
}

// ---------- playbook clipboard ----------
{
  const board = P.rect(4.5, 4, 15, 17.5, 2);
  const clip = P.rect(9, 2.5, 6, 3, 1);
  const x = [P.line(7.5, 9, 10, 11.5), P.line(10, 9, 7.5, 11.5)];
  const o = P.circle(15.25, 16.5, 1.5);
  const path = [P.d("M9 14.5c0 2.25 1.25 3 3.5 2.75"), head([12.5, 17.25], -10, 1.5)];
  const pb = add({
    name: "basketball-playbook",
    tags: ["playbook", "play diagram", "set play", "战术板", "战术手册", "战术图"],
    stroke: [board, clip, ...x, o, ...path],
    fill: (h) => h.union(h.sub(h.rrect(3.75, 3.25, 16.5, 19, 2.75), bands(h, [...x, o, ...path], 1.5)), h.rrect(8.25, 1.75, 7.5, 4.5, 1.5)),
    secondary: (h) => h.rrect(4.5, 4, 15, 17.5, 2),
  });
  aliases[pb.name] = ["basketball-tactics", "football-playbook-us"];
}

// =====================================================================
// §04 American Football
// =====================================================================
{
  const b = amball(12, 12, 10, 5.25);
  add({
    name: "american-football",
    tags: ["american football", "gridiron", "rugby ball", "NFL", "美式橄榄球", "橄榄球", "美式足球"],
    stroke: b.stroke,
    fill: b.fill,
    secondary: b.area,
  });
}

// ---------- helmet ----------
{
  const shell = "M3.5 13C3.5 7.5 7.5 3.5 13 3.5c4.5 0 8 3 8 7.5v1.5h-7l-1.25 6H8a4.5 4.5 0 0 1-4.5-4.5Z";
  const ear = P.circle(9, 12, 1.5);
  const mask = [P.poly([[14.5, 12.5], [21, 12.5], [21, 17.5], [13.5, 17.5]]), P.line(17.75, 12.5, 17.75, 17.5)];
  add({
    name: "football-helmet",
    tags: ["football helmet", "helmet", "gridiron helmet", "橄榄球头盔", "头盔", "护具"],
    stroke: [P.d(shell), ear, ...mask],
    fill: (h) => h.union(h.sub(h.union(h.areaD(shell), h.band(P.d(shell), 2)), h.disc(9, 12, 1.75)), bands(h, mask)),
    secondary: (h) => h.areaD(shell),
  });
}

// ---------- gridiron ----------
{
  const frame = P.rect(2.5, 5, 19, 14, 1.5);
  const zones = [P.line(5.5, 5, 5.5, 19), P.line(18.5, 5, 18.5, 19)];
  const yards = [P.line(9.25, 5, 9.25, 19), P.line(12, 5, 12, 19), P.line(14.75, 5, 14.75, 19)].map((p) => ({ ...p, pts: [[p.pts[0][0], 8], [p.pts[0][0], 16]] }));
  const us = mk({
    name: "football-field-us",
    tags: ["gridiron", "football field", "yard lines", "橄榄球场", "美式足球场", "码线"],
    stroke: [frame, ...zones, ...yards],
    fill: (h) => h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 2.25), bands(h, [P.line(5.5, 4.5, 5.5, 19.5), P.line(18.5, 4.5, 18.5, 19.5), ...yards], 1.4)),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 1.5),
  });
  aliases[us.name] = ["football-yard-line"];
}

// ---------- goalpost / field goal ----------
{
  const post = [P.line(12, 21, 12, 13), P.poly([[5, 3], [5, 13], [19, 13], [19, 3]])];
  mk({
    name: "football-goalpost-us",
    tags: ["goalpost", "uprights", "goal post", "球门柱", "橄榄球门", "门柱"],
    stroke: post,
    secondary: (h) => h.rrect(5, 3, 14, 10, 0),
  });
  const b = amball(12, 7, 3.25, 1.75, -30, false);
  const trail = [P.line(12, 15.5, 12, 17.5)];
  const fg = add({
    name: "football-field-goal",
    tags: ["field goal", "extra point", "kick through", "射门得分", "任意球得分", "附加分"],
    stroke: [P.line(12, 21, 12, 13), P.poly([[4, 2.5], [4, 13], [20, 13], [20, 2.5]]), ...b.stroke, P.line(10, 11, 10.75, 10.25), P.line(8, 10, 8.75, 9.25)],
    fill: (h) => h.union(bands(h, [P.line(12, 21, 12, 13), P.poly([[4, 2.5], [4, 13], [20, 13], [20, 2.5]]), P.line(10, 11, 10.75, 10.25), P.line(8, 10, 8.75, 9.25)]), b.fill(h)),
    secondary: (h) => h.rrect(4, 2.5, 16, 10.5, 0),
  });
  void trail;
  aliases[fg.name] = ["football-extra-point"];
}

// ---------- touchdown: ball crossing into the end zone ----------
{
  const frame = P.rect(2.5, 3, 19, 18, 2);
  const goal = P.line(14, 3, 14, 21);
  const hatch = [P.line(14, 8, 19, 3), P.line(14, 14, 21, 7), P.line(14, 20, 21, 13), P.line(18.5, 21, 21, 18.5)];
  const b = amball(9, 12, 4.25, 2.25, 0, false);
  const arrow = [P.line(9, 17.25, 16.5, 17.25)];
  void arrow;
  add({
    name: "football-touchdown",
    tags: ["touchdown", "end zone", "score", "达阵", "触地得分", "端区"],
    stroke: [frame, goal, ...hatch, ...b.stroke],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 2.25, 20.5, 19.5, 2.75), bands(h, [P.line(14, 2, 14, 22), ...hatch], 1.4), h.areaD("M3.25 12Q9 6 14.75 12Q9 18 3.25 12Z")), b.fill(h)),
    secondary: (h) => h.rrect(14, 3, 7.5, 18, 0),
  });
}

// ---------- kickoff: ball on a tee ----------
{
  const b = amball(12, 10, 7.25, 4, -90);
  const tee = P.d(rpolyD([[9.75, 17.25], [14.25, 17.25], [15.5, 20.75], [8.5, 20.75]], 0.5));
  const ko = add({
    name: "football-kickoff",
    tags: ["kickoff", "kick-off", "tee", "kicker", "开球", "开球发踢", "球托"],
    stroke: [...b.stroke, tee],
    fill: (h) => h.union(b.fill(h), grownArea(h, tee, 2)),
    secondary: b.area,
  });
  aliases[ko.name] = ["football-kicker"];
}

// ---------- American football figures ----------
{
  const smallBall = (cx, cy, deg) => amball(cx, cy, 3, 1.6, deg, false);
  const pb = smallBall(18, 4.5, -60);
  const punt = figure({
    name: "football-punt",
    tags: ["punt", "punter", "kick", "弃踢", "踢悬空球", "凌空踢"],
    hx: 7.25,
    hy: 5.25,
    limbs: [
      P.line(7.75, 8.75, 8.75, 14),
      P.poly([[8, 10], [4.75, 11.5]]),
      P.poly([[8, 10], [11, 11.25]]),
      P.poly([[8.75, 14], [7.75, 21]]),
      P.poly([[8.75, 14], [12.5, 12], [15, 8.75]]),
    ],
    extra: pb.stroke,
    extraFill: pb.fill,
  });
  aliases[punt.name] = ["football-punter"];

  const cb = smallBall(17.75, 4.5, -45);
  figure({
    name: "football-catch",
    tags: ["catch", "reception", "grab", "接球", "接住", "接传球"],
    hx: 10.5,
    hy: 9,
    limbs: [
      P.line(10.5, 12.5, 9.5, 17.25),
      P.poly([[10.5, 13], [13, 10.25], [14.75, 7.25]]),
      P.poly([[10.5, 13], [13.75, 12], [15.75, 9.25]]),
      P.poly([[9.5, 17.25], [12.25, 18.75], [11.25, 21.25]]),
      P.poly([[9.5, 17.25], [6.5, 19], [4, 18]]),
    ],
    extra: cb.stroke,
    extraFill: cb.fill,
  });

  const tackle = add({
    name: "football-tackle-us",
    tags: ["tackle", "sack", "bring down", "擒抱", "擒杀", "扑搂"],
    stroke: [
      ...headP(17.5, 4.5),
      P.line(17.5, 8, 17.25, 13.5),
      P.poly([[17.5, 9], [20.5, 11.5]]),
      P.poly([[17.25, 13.5], [15.75, 21]]),
      P.poly([[17.25, 13.5], [20, 20.5]]),
      ...headP(7, 9.5),
      P.line(8.5, 12.25, 4.5, 16.5),
      P.poly([[8.25, 12.5], [12, 14.5], [15.75, 15.25]]),
      P.poly([[4.5, 16.5], [3, 20.5]]),
    ],
    fill: (h) =>
      h.union(
        h.disc(17.5, 4.5, 2.4),
        h.disc(7, 9.5, 2.4),
        bands(h, [
          P.line(17.5, 8, 17.25, 13.5),
          P.poly([[17.5, 9], [20.5, 11.5]]),
          P.poly([[17.25, 13.5], [15.75, 21]]),
          P.poly([[17.25, 13.5], [20, 20.5]]),
          P.line(8.5, 12.25, 4.5, 16.5),
          P.poly([[8.25, 12.5], [12, 14.5], [15.75, 15.25]]),
          P.poly([[4.5, 16.5], [3, 20.5]]),
        ]),
      ),
    secondary: (h) => h.union(h.disc(17.5, 4.5, 2.25), h.disc(7, 9.5, 2.25)),
  });
  aliases[tackle.name] = ["football-sack"];

  figure({
    name: "football-block-us",
    tags: ["block", "blocking", "pass protection", "阻挡", "掩护", "护传"],
    hx: 9.5,
    hy: 6.25,
    limbs: [
      P.line(9, 9.5, 6.75, 14.75),
      P.poly([[8.75, 10.25], [12, 11.25], [15, 10.25]]),
      P.poly([[8.25, 11.25], [11.5, 13.5], [15, 13.25]]),
      P.poly([[6.75, 14.75], [9.5, 17.5], [8.75, 21]]),
      P.poly([[6.75, 14.75], [4, 21]]),
    ],
    extra: [P.rect(16.5, 5, 4, 14, 2)],
    extraFill: (h) => h.rrect(15.75, 4.25, 5.5, 15.5, 2.75),
  });
}

// ---------- ball actions ----------
{
  // pass: spiral arc trajectory
  const b = amball(18, 5.5, 3.5, 1.9, -35, false);
  const path = dashed([3.5, 20.5], [13, 9.5], 3).map((p, i) => (i === 2 ? P.d("M10.5 12.4Q11.75 10.75 13 9.6") : p));
  add({
    name: "football-pass-us",
    tags: ["forward pass", "throw", "pass", "传球", "向前传球", "长传"],
    stroke: [...b.stroke, ...path],
    fill: (h) => h.union(b.fill(h), bands(h, path)),
    secondary: b.area,
  });
  // run: ball with speed lines
  const rb = amball(14.5, 12, 7, 4, -20);
  const speed = [P.line(2.5, 9, 6, 9), P.line(2, 13, 5.5, 13), P.line(3, 17, 7, 17)];
  add({
    name: "football-run",
    tags: ["run", "rushing", "carry", "跑球", "持球跑", "冲球"],
    stroke: [...rb.stroke, ...speed],
    fill: (h) => h.union(rb.fill(h), bands(h, speed)),
    secondary: rb.area,
  });
  // interception: incoming pass turned back
  const ib = amball(16.5, 8.5, 4, 2.15, -30, false);
  const turn = [P.line(2.5, 8.5, 9.5, 8.5), head([9.5, 8.5], 0, 2.25), P.d("M16.5 13.5c0 4-2.5 6.5-7 6.5H4"), head([4, 20], 180, 2.25)];
  add({
    name: "football-interception",
    tags: ["interception", "pick", "turnover", "抄截", "拦截", "断球"],
    stroke: [...ib.stroke, ...turn],
    fill: (h) => h.union(ib.fill(h), bands(h, turn)),
    secondary: ib.area,
  });
  // fumble: loose ball bouncing
  const fbb = amball(13, 9.5, 6.5, 3.6, -60);
  const bounce = [P.line(4, 20.5, 20, 20.5), P.line(9, 17, 8, 18.25), P.line(13, 17.5, 13, 18.75), P.line(17, 17, 18, 18.25), P.line(4.5, 8.5, 3, 7.5), P.line(21, 11.5, 19.5, 10.5)];
  add({
    name: "football-fumble",
    tags: ["fumble", "loose ball", "drop", "掉球", "失球", "漏接"],
    stroke: [...fbb.stroke, ...bounce],
    fill: (h) => h.union(fbb.fill(h), bands(h, bounce)),
    secondary: fbb.area,
  });
}

// ---------- positions: line of scrimmage, offense O / defense X ----------
{
  const frame = P.rect(2.5, 4, 19, 16, 2);
  const los = dashed([12, 4.75], [12, 19.25], 4);
  const oLine = [P.dot(10, 9.25, 0.35), P.dot(10, 12, 0.35), P.dot(10, 14.75, 0.35)];
  const base = (h) => h.sub(h.rrect(1.75, 3.25, 20.5, 17.5, 2.75), bands(h, los, 1.4));
  const off = (name, tags, spots, withLine = true) =>
    add({
      name,
      tags,
      stroke: [frame, ...los, ...(withLine ? oLine : []), ...spots.map(([x, y]) => P.circle(x, y, 1.5))],
      fill: (h) => h.sub(base(h), withLine ? oLine.map((p) => h.disc(p.x, p.y, 1)) : null, spots.map(([x, y]) => h.band(P.circle(x, y, 1.5), 1.4))),
      secondary: (h) => h.rrect(2.5, 4, 19, 16, 2),
    });
  const def = (name, tags, [x, y]) => {
    const xm = [P.line(x - 1.4, y - 1.4, x + 1.4, y + 1.4), P.line(x + 1.4, y - 1.4, x - 1.4, y + 1.4)];
    return add({
      name,
      tags,
      stroke: [frame, ...los, ...xm],
      fill: (h) => h.sub(base(h), bands(h, xm, 1.5)),
      secondary: (h) => h.rrect(2.5, 4, 19, 16, 2),
    });
  };
  off("football-quarterback", ["quarterback", "QB", "passer", "四分卫", "传球手"], [[7, 12]]);
  off("football-running-back", ["running back", "RB", "halfback", "跑卫", "持球跑锋"], [[5, 16.25]]);
  off("football-wide-receiver", ["wide receiver", "WR", "receiver", "外接手", "接球员"], [[9.75, 6.5]]);
  off("football-tight-end", ["tight end", "TE", "end", "近端锋", "边锋"], [[7, 17]]);
  off("football-lineman", ["lineman", "offensive line", "O-line", "锋线球员", "进攻锋线", "线卫"], [[9.75, 8], [9.75, 12], [9.75, 16]], false);
  def("football-linebacker", ["linebacker", "LB", "defense", "线卫", "防守线卫"], [16, 12]);
  def("football-cornerback", ["cornerback", "CB", "corner", "角卫", "防守角卫"], [14.75, 6.75]);
  def("football-safety-player", ["safety", "free safety", "strong safety", "安全卫", "游卫", "后卫"], [19, 15.5]);
}

// ---------- chains / down marker ----------
{
  const poles = [P.line(4.5, 6, 4.5, 21), P.line(19.5, 6, 19.5, 21)];
  const tops = [P.rect(2.5, 2.5, 4, 3.5, 1), P.rect(17.5, 2.5, 4, 3.5, 1)];
  const chain = P.d("M4.5 12.5Q12 18.5 19.5 12.5");
  const links = [P.dot(8.25, 14.75, 0.35), P.dot(12, 15.5, 0.35), P.dot(15.75, 14.75, 0.35)];
  mk({
    name: "football-first-down",
    tags: ["first down", "chains", "chain crew", "首攻", "第一档", "码链"],
    stroke: [...poles, ...tops, chain],
    fill: (h) => h.union(bands(h, [...poles, chain]), h.rrect(1.75, 1.75, 5.5, 5, 1.5), h.rrect(16.75, 1.75, 5.5, 5, 1.5)),
    secondary: (h) => h.union(h.rrect(2.5, 2.5, 4, 3.5, 1), h.rrect(17.5, 2.5, 4, 3.5, 1)),
  });
  void links;
  const box = P.rect(6.5, 2.5, 11, 8, 1.5);
  const digit = P.poly([[10.75, 5.25], [12.25, 4.5], [12.25, 8.5]]);
  const pole = P.line(12, 10.5, 12, 21);
  const foot = P.line(9, 21, 15, 21);
  mk({
    name: "football-down-marker",
    tags: ["down marker", "down box", "down indicator", "档数牌", "进攻档数", "码数标"],
    stroke: [box, digit, pole, foot],
    fill: (h) => h.union(h.sub(h.rrect(5.75, 1.75, 12.5, 9.5, 2.25), h.band(digit, 1.5)), bands(h, [pole, foot])),
    secondary: (h) => h.rrect(6.5, 2.5, 11, 8, 1.5),
  });
}

void BADGES;
void clock;

module.exports = { defs, aliases };
