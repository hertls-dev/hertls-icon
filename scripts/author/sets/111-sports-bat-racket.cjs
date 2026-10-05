// Set 111: Sports — bat, racket & club sports (sports-icon-library §05–§12):
// baseball, softball, volleyball, tennis, badminton, table tennis, golf, field hockey.
// Shared pieces: one athlete pictogram (round head + stick limbs), ball patterns per sport,
// racket / paddle builders, and a side-view "rally scene" (ground + net + flight path + object)
// that the shot names (lob, clear, drop, drive, smash…) vary only by path and object.
// Softball reuses the baseball drawings by alias, since the two would look identical.
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");

const paper = H.paper;
const SPORTS = ["sports"];
const defs = [];
const add = (def) => {
  const { aliases: _a, ...rest } = def;
  const full = { ...rest, categories: SPORTS };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 2.75) => (prims.length ? h.union(prims.map((p) => h.band(p, w))) : null);

// ---------- geometry utilities ----------
const toD = (item) => {
  const d = item.getPathData(null, 2);
  item.remove();
  return d;
};
/** Transform a stroke primitive by a paper.Matrix (uniform scale only for circles). */
function xf(p, m) {
  const tp = (x, y) => {
    const q = m.transform(new paper.Point(x, y));
    return [q.x, q.y];
  };
  const s = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c));
  switch (p.t) {
    case "poly":
      return { ...p, pts: p.pts.map(([x, y]) => tp(x, y)) };
    case "circle": {
      const [cx, cy] = tp(p.cx, p.cy);
      return { ...p, cx, cy, r: p.r * s };
    }
    case "dot": {
      const [x, y] = tp(p.x, p.y);
      return { ...p, x, y };
    }
    case "rect": {
      const it = H.rrect(p.x, p.y, p.w, p.h, p.r);
      it.transform(m);
      return { t: "d", d: toD(it) };
    }
    case "d": {
      const it = paper.PathItem.create(p.d);
      it.transform(m);
      return { t: "d", d: toD(it) };
    }
    default:
      throw new Error(p.t);
  }
}
const MIRROR = () => new paper.Matrix(-1, 0, 0, 1, 24, 0);
/** Mirror a whole def left-right. */
function mirrorDef(def, overrides) {
  return {
    ...def,
    ...overrides,
    stroke: def.stroke.map((p) => xf(p, MIRROR())),
    fill: (h) => {
      const it = def.fill(h);
      it.transform(MIRROR());
      return it;
    },
    secondary: (h) => {
      const it = def.secondary(h);
      it.transform(MIRROR());
      return it;
    },
  };
}
/** Matrix: rotate `deg` about the origin, then move the origin to (x, y). */
const place = (x, y, deg = 0, s = 1) => {
  const m = new paper.Matrix();
  m.translate(x, y);
  m.rotate(deg);
  m.scale(s);
  return m;
};
/** Grown solid area of a closed primitive (fill silhouettes). */
function grown(h, p, g = 1.1) {
  switch (p.t) {
    case "circle":
      return h.disc(p.cx, p.cy, p.r + g);
    case "dot":
      return h.disc(p.x, p.y, p.r + g + 0.25);
    case "rect":
      return h.rrect(p.x - g, p.y - g, p.w + 2 * g, p.h + 2 * g, p.r + g);
    default:
      return h.union(h.area(p), h.band(p, 2 * g));
  }
}
const areaOf = (h, p) => (p.t === "dot" ? h.disc(p.x, p.y, p.r + 1) : h.area(p));

/**
 * Generic def: `solid` closed shapes become filled silhouettes, `inner` details are knocked out
 * of them, `lines` are open strokes banded in the fill. `knock` adds extra fill knockouts.
 */
function mk({ name, tags, solid = [], inner = [], lines = [], top = [], fill, secondary, innerW = 1.6, lineW = 2.75, knock }) {
  return add({
    name,
    tags,
    stroke: [...solid, ...inner, ...lines, ...top],
    fill:
      fill ??
      ((h) => {
        const parts = [];
        if (solid.length) {
          const s = h.union(solid.map((p) => grown(h, p)));
          parts.push(h.sub(s, inner.map((p) => h.band(p, innerW)), knock ? knock(h) : null));
        }
        const l = bands(h, lines, lineW);
        if (l) parts.push(knock && !solid.length ? h.sub(l, knock(h)) : l);
        if (top.length) parts.push(...top.map((p) => (p.t === "circle" ? h.disc(p.cx, p.cy, p.r + 1.1) : h.band(p, lineW))));
        return h.union(parts);
      }),
    secondary: secondary ?? ((h) => (solid.length ? h.union(solid.map((p) => areaOf(h, p))) : h.rrect(4, 4, 16, 16, 3))),
  });
}

// ---------- balls ----------
const quadAt = (a, c, b, t) => [
  (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
];
const qd = (a, c, b) => `M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`;
const polar = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];

/** Baseball: "( )" seams that bulge toward the middle, with stitch ticks when large enough. */
function baseballSeams(cx, cy, r) {
  const out = [];
  for (const side of [-1, 1]) {
    const a = polar(cx, cy, r, side < 0 ? 228 : -48);
    const b = polar(cx, cy, r, side < 0 ? 132 : 48);
    const c = [cx + side * 0.12 * r, cy];
    out.push(P.d(qd(a, c, b)));
    if (r >= 6) {
      for (const t of [0.33, 0.67]) {
        const p = quadAt(a, c, b, t);
        const tl = 0.17 * r;
        out.push(P.line(p[0] - tl, p[1], p[0] + tl, p[1]));
      }
    }
  }
  return out;
}
/** Tennis: two seams swinging between quadrants. */
const tennisSeams = (cx, cy, r) => [
  P.d(qd(polar(cx, cy, r, -90), [cx - 0.25 * r, cy - 0.25 * r], polar(cx, cy, r, 180))),
  P.d(qd(polar(cx, cy, r, 0), [cx + 0.25 * r, cy + 0.25 * r], polar(cx, cy, r, 90))),
];
/** Volleyball: three curved panel seams from the centre. */
const volleySeams = (cx, cy, r) =>
  [-90, 30, 150].map((deg) => P.d(qd([cx, cy], polar(cx, cy, r * 0.62, deg - 38), polar(cx, cy, r, deg + 10))));
/** Golf: dimples. */
const golfDimples = (cx, cy, r) =>
  [
    [0, -0.42],
    [-0.38, -0.05],
    [0.38, -0.05],
    [0, 0.32],
    [-0.36, 0.55],
    [0.36, 0.55],
    [-0.0, 0.0],
  ]
    .slice(0, 6)
    .map(([x, y]) => P.dot(cx + x * r, cy + y * r, 0.3));

/** A ball def with a pattern; pattern details are knocked out of the fill. */
const ballDef = (name, tags, seams, cx = 12, cy = 12, r = 9) =>
  mk({ name, tags, solid: [P.circle(cx, cy, r)], inner: seams(cx, cy, r) });

// ---------- athlete pictogram ----------
const HEAD_R = 2;
/** head [x, y] + limb polylines (+ optional extra prims). */
function figure({ name, tags, head, limbs, solid = [], inner = [], lines = [], top = [], fill, secondary, knock }) {
  return mk({
    name,
    tags,
    solid: [P.circle(head[0], head[1], HEAD_R), ...solid],
    inner,
    lines: [...limbs.map((pts) => P.poly(pts)), ...lines],
    top,
    fill,
    knock,
    secondary: secondary ?? ((h) => h.disc(head[0], head[1], HEAD_R)),
  });
}

// ---------- rackets, paddles, clubs ----------
/**
 * Racket in local coords (head centre at origin, handle down +y), then placed.
 * Returns stroke prims + a fill builder + the head area for duotone.
 */
function racket({ x, y, deg, rx, ry, len, strings = [2, 2], throat = true }) {
  const m = () => place(x, y, deg);
  const head = (() => {
    const e = new paper.Path.Ellipse({ center: [0, 0], radius: [rx, ry] });
    e.transform(m());
    return toD(e);
  })();
  const loc = [];
  const [nv, nh] = strings;
  for (let i = 1; i <= nv; i++) {
    const u = -rx + (2 * rx * i) / (nv + 1);
    const v = ry * Math.sqrt(1 - (u / rx) ** 2) - 0.2;
    loc.push(P.line(u, -v, u, v));
  }
  for (let i = 1; i <= nh; i++) {
    const v = -ry + (2 * ry * i) / (nh + 1);
    const u = rx * Math.sqrt(1 - (v / ry) ** 2) - 0.2;
    loc.push(P.line(-u, v, u, v));
  }
  const strs = loc.map((p) => xf(p, m()));
  const shaft = throat
    ? [xf(P.poly([[-rx * 0.62, ry * 0.78], [0, ry + 2.4], [rx * 0.62, ry * 0.78]]), m()), xf(P.line(0, ry + 2.4, 0, ry + len), m())]
    : [xf(P.line(0, ry, 0, ry + len), m())];
  const grip = xf(P.line(0, ry + len - Math.min(4.5, len * 0.4), 0, ry + len), m());
  return {
    head: P.d(head),
    strings: strs,
    shaft,
    grip,
    stroke: [P.d(head), ...strs, ...shaft],
    fill: (h) =>
      h.union(
        h.sub(h.union(h.areaD(head), h.bandD(head, 2.6)), strs.length ? bands(h, strs, 1.3) : null),
        bands(h, shaft, 2.5),
        h.band(grip, 3.5),
      ),
    area: (h) => h.areaD(head),
  };
}
const tennisRacket = (x = 14.5, y = 9.5, deg = 45, s = 1) =>
  racket({ x, y, deg, rx: 4.7 * s, ry: 5.7 * s, len: 8 * s, strings: s < 0.8 ? [1, 1] : [2, 2] });
const badmintonRacket = (x = 16, y = 8, deg = 45, s = 1) =>
  racket({ x, y, deg, rx: 3.4 * s, ry: 4.3 * s, len: 11 * s, strings: [1, 1], throat: false });
/** Table-tennis paddle: round blade + short handle. */
function paddle(x = 14, y = 10, deg = 45, r = 6) {
  const m = () => place(x, y, deg);
  const handle = (() => {
    const it = H.rrect(-1.4, r - 0.6, 2.8, 6.2, 1.2);
    it.transform(m());
    return toD(it);
  })();
  const blade = (() => {
    const it = H.disc(0, 0, r);
    it.transform(m());
    return it;
  })();
  const c = blade.position;
  blade.remove();
  const bladeP = P.circle(c.x, c.y, r);
  const knock = H.disc(c.x, c.y, r + 1);
  const handleClipped = clipPrims([P.d(handle)], knock);
  knock.remove();
  return {
    stroke: [bladeP, ...handleClipped],
    fill: (h) => h.union(h.disc(c.x, c.y, r + 1.1), h.union(h.areaD(handle), h.bandD(handle, 2.2))),
    area: (h) => h.disc(c.x, c.y, r),
    c: [c.x, c.y],
  };
}

// ---------- shuttlecock (small, oriented) ----------
/** Shuttle with cork at (x, y), skirt trailing opposite to `deg` (direction of travel). */
function shuttle(x, y, deg, s = 1) {
  const m = () => place(x, y, deg + 180, s);
  const skirt = xf(P.d(rpolyD([[1.2, -1.15], [5.6, -2.9], [5.6, 2.9], [1.2, 1.15]], 0.5)), m());
  const cork = xf(P.circle(0, 0, 1.3), m());
  return {
    stroke: [cork, skirt],
    fill: (h) => h.union(h.disc(cork.cx, cork.cy, cork.r + 1.1), grown(h, skirt, 1.05)),
    area: (h) => h.union(h.disc(cork.cx, cork.cy, cork.r), h.area(skirt)),
  };
}

// ---------- rally scene: ground + net + flight path + object ----------
const GROUND = P.line(2.5, 20.5, 21.5, 20.5);
const NET = P.line(12, 20.5, 12, 14.5);
/** `path` is the flight (open d); `obj` is { stroke, fill, area }. */
function scene(name, tags, path, obj, extra = []) {
  return add({
    name,
    tags,
    stroke: [GROUND, NET, P.d(path), ...extra, ...obj.stroke],
    fill: (h) => h.union(h.band(GROUND, 2.75), h.band(NET, 2.75), h.bandD(path, 2.4), bands(h, extra, 2.4), obj.fill(h)),
    secondary: (h) => obj.area(h),
  });
}
const ballObj = (x, y, r = 2.25) => ({
  stroke: [P.circle(x, y, r)],
  fill: (h) => h.disc(x, y, r + 1.1),
  area: (h) => h.disc(x, y, r),
});

// ---------- local corner glyphs (around 18, 18) ----------
const GLYPHS = {
  equal: [P.line(15, 16.5, 21, 16.5), P.line(15, 20, 21, 20)],
  "not-equal": [P.line(15, 16.5, 21, 16.5), P.line(15, 20, 21, 20), P.line(19.5, 14.5, 16.5, 22)],
  bolt: [P.d(rpolyD([[18.75, 14.25], [15.25, 18.75], [18, 18.75], [17.25, 21.75], [20.75, 17.25], [18, 17.25]], 0.3))],
  flag: [P.d("M15.5 21.5v-7h5l-1.25 2 1.25 2h-5")],
};
function withGlyph(def, glyphName, overrides) {
  const glyph = GLYPHS[glyphName];
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(def.stroke, knock), ...glyph];
  knock.remove();
  return add({
    ...def,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(def.fill(h), h.disc(18, 18, 6)), bands(h, glyph, 2.5)),
    secondary: (h) => h.sub(def.secondary(h), h.disc(18, 18, 5.5)),
  });
}


/** Tapered bat outline from knob (ax, ay) to barrel end (bx, by). */
function batD(ax, ay, bx, by, R = 2.3) {
  const L = Math.hypot(bx - ax, by - ay);
  const deg = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
  const body = new paper.Path({
    segments: [[0.6, -0.8], [L * 0.4, -0.8], [L - R, -R], [L - R, R], [L * 0.4, 0.8], [0.6, 0.8]],
    closed: true,
  });
  const it = H.union(body, H.disc(L - R, 0, R), H.disc(1, 0, 1.35));
  it.transform(place(ax, ay, deg));
  return toD(it);
}
const BS = baseballSeams;

// =====================================================================
// §05 Baseball (+ §06 Softball by alias)
// =====================================================================
ballDef("baseball", ["baseball", "ball", "mlb", "棒球", "球"], BS);
{
  const d = batD(4, 20, 20, 4, 2.4);
  mk({ name: "baseball-bat", tags: ["baseball bat", "bat", "slugger", "球棒", "棒球棒"], solid: [P.d(d)] });
}

// ---------- glove ----------
const gloveD = (() => {
  const it = H.union(
    H.stadium([10, 5], [10, 12], 3.25),
    H.stadium([13.25, 4.25], [13.25, 12], 3.25),
    H.stadium([16.5, 5.5], [16.5, 12], 3.25),
    H.rrect(8.25, 9, 10, 10, 3.5),
    H.stadium([9.5, 15.5], [5, 10.75], 3.4),
    H.rrect(9.25, 17.5, 7.5, 3.5, 1),
  );
  return toD(it);
})();
const gloveInner = [P.line(11.6, 6.25, 11.6, 11), P.line(14.9, 6.25, 14.9, 11), P.line(9.25, 18.25, 16.75, 18.25)];
const gloveWeb = P.line(5.75, 8.25, 8.25, 5.75);
mk({
  name: "baseball-glove",
  tags: ["baseball glove", "mitt", "glove", "棒球手套", "手套"],
  solid: [P.d(gloveD)],
  inner: gloveInner,
  lines: [gloveWeb],
});
{
  const ball = P.circle(17.5, 6.5, 3.25);
  const knock = H.disc(17.5, 6.5, 4.6);
  const glove = clipPrims([P.d(gloveD), ...gloveInner], knock);
  knock.remove();
  add({
    name: "baseball-catch",
    tags: ["catch", "fielding", "glove catch", "接球", "接杀"],
    stroke: [...glove, gloveWeb, ball, ...BS(17.5, 6.5, 3.25)],
    fill: (h) =>
      h.union(
        h.sub(h.union(grown(h, P.d(gloveD)), h.band(gloveWeb, 2.75)), bands(h, gloveInner, 1.6), h.disc(17.5, 6.5, 5.1)),
        h.sub(h.disc(17.5, 6.5, 4.3), bands(h, BS(17.5, 6.5, 3.25), 1.3)),
      ),
    secondary: (h) => h.areaD(gloveD),
  });
}

// ---------- cap ----------
{
  const crown = P.d("M3.5 16.25V13.5a7.5 7.5 0 0 1 15 0v2.75Z");
  const brim = P.d(rpolyD([[3.5, 16.25], [18.5, 16.25], [21.75, 18], [21.75, 19.25], [3.5, 19.25]], 1));
  mk({
    name: "baseball-cap",
    tags: ["baseball cap", "cap", "hat", "棒球帽", "帽子"],
    solid: [crown, brim],
    inner: [P.d("M11 6.25c-2 2.5-2.75 6-2.5 10"), P.line(3.5, 16.25, 18.5, 16.25)],
    top: [],
    secondary: (h) => h.area(crown),
  });
}

// ---------- field / diamond / base / plate / mound ----------
mk({
  name: "baseball-field",
  tags: ["baseball field", "ballpark", "outfield", "棒球场", "球场"],
  solid: [P.d("M12 20.5L3 11.5A12.73 12.73 0 0 1 21 11.5Z")],
  inner: [P.poly([[12, 20.5], [8, 16.5], [12, 12.5], [16, 16.5]], true)],
});
{
  const pts = [[12, 3.5], [20.5, 12], [12, 20.5], [3.5, 12]];
  const k = 2.6;
  const segs = pts.map((a, i) => {
    const b = pts[(i + 1) % 4];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const L = Math.hypot(dx, dy);
    return P.line(a[0] + (dx / L) * k, a[1] + (dy / L) * k, b[0] - (dx / L) * k, b[1] - (dy / L) * k);
  });
  const bases = pts.map(([x, y]) => P.d(rpolyD([[x, y - 1.8], [x + 1.8, y], [x, y + 1.8], [x - 1.8, y]], 0.4)));
  mk({
    name: "baseball-diamond",
    tags: ["baseball diamond", "infield", "bases", "内场", "棒球内场", "垒包"],
    solid: [...bases, P.circle(12, 12, 1.25)],
    lines: segs,
    secondary: (h) => h.areaD(rpolyD(pts, 1)),
  });
}
mk({
  name: "baseball-base",
  tags: ["base", "bag", "first base", "垒", "垒包"],
  solid: [P.d(rpolyD([[3, 11.5], [12, 7.5], [21, 11.5], [21, 13.75], [12, 17.75], [3, 13.75]], 1))],
  inner: [P.poly([[3.5, 11.75], [12, 15.5], [20.5, 11.75]])],
});
mk({
  name: "baseball-home-plate",
  tags: ["home plate", "plate", "本垒", "本垒板"],
  solid: [P.d(rpolyD([[5, 5], [19, 5], [19, 12.5], [12, 19.5], [5, 12.5]], 1.5))],
});
mk({
  name: "baseball-pitcher-mound",
  tags: ["pitcher's mound", "mound", "rubber", "投手丘", "投手板"],
  solid: [P.d("M4 19.5c2.5-5 13.5-5 16 0Z"), P.circle(12, 7, 3.5)],
  inner: BS(12, 7, 3.5),
  lines: [P.line(2.5, 19.5, 21.5, 19.5)],
  secondary: (h) => h.areaD("M4 19.5c2.5-5 13.5-5 16 0Z"),
});

// ---------- pitches ----------
figure({
  name: "baseball-pitch",
  tags: ["pitch", "pitcher", "throw", "投球", "投手"],
  head: [9.5, 4.5],
  limbs: [
    [[10.25, 7], [12, 13]],
    [[12, 13], [8.5, 16], [7, 20.5]],
    [[12, 13], [15.5, 16.5], [18, 20]],
    [[10.75, 8.5], [14.75, 8.75], [17, 5.5]],
    [[10.75, 8.5], [7.5, 10.75], [4.75, 9.5]],
  ],
  top: [P.circle(18.75, 3.25, 1.5)],
});
{
  const lines = [P.line(3, 8.5, 7.5, 8.5), P.line(2.5, 12, 8, 12), P.line(3, 15.5, 7.5, 15.5)];
  mk({
    name: "baseball-fastball",
    tags: ["fastball", "heater", "speed pitch", "快速球", "直球"],
    solid: [P.circle(15.5, 12, 5.75)],
    inner: BS(15.5, 12, 5.75),
    lines,
  });
  mk({
    name: "baseball-curveball",
    tags: ["curveball", "breaking ball", "curve", "曲球", "弧线球"],
    solid: [P.circle(16.5, 17.25, 3.75)],
    inner: BS(16.5, 17.25, 3.75),
    lines: [P.d("M3 5c6.5-1.75 12.25.75 13.25 7")],
  });
  mk({
    name: "baseball-slider",
    tags: ["slider", "breaking pitch", "sweeper", "滑球"],
    solid: [P.circle(18, 7.75, 3.75)],
    inner: BS(18, 7.75, 3.75),
    lines: [P.d("M2.5 16.5h6.5c2.75 0 4.75-1.25 6.25-3.75")],
  });
  mk({
    name: "baseball-changeup",
    tags: ["changeup", "off-speed", "slow pitch", "变速球", "慢速球"],
    solid: [P.circle(15.5, 12, 5.75)],
    inner: BS(15.5, 12, 5.75),
    lines: [P.dot(3.25, 12, 0.5), P.dot(6.25, 12, 0.5)],
  });
}

// ---------- batting ----------
figure({
  name: "baseball-batter",
  tags: ["batter", "hitter", "at bat", "击球手", "打者"],
  head: [9.5, 4.5],
  limbs: [
    [[10, 7], [11, 13]],
    [[11, 13], [8, 16.5], [7.5, 20.5]],
    [[11, 13], [14, 16.5], [14.5, 20.5]],
    [[10.25, 8.5], [13, 10.5], [14.5, 9]],
  ],
  lines: [P.line(14.5, 9, 19.5, 3.5)],
});
figure({
  name: "baseball-swing",
  tags: ["swing", "batting swing", "挥棒", "挥击"],
  head: [8, 4.5],
  limbs: [
    [[8.5, 7], [10, 13]],
    [[10, 13], [6.5, 20.5]],
    [[10, 13], [13.5, 16], [14, 20.5]],
    [[9, 8.75], [13.5, 10.25]],
  ],
  lines: [P.line(13.5, 10.25, 21, 9.25), P.d("M14 4.25c2.75.25 5.25 1.5 7 3.25")],
});
{
  const d = batD(3.5, 20.5, 14.5, 9.5, 2.25);
  const rays = [P.line(14.5, 5.5, 14, 3.75), P.line(17.5, 9.5, 19.25, 10), P.line(17.75, 12.75, 19, 14)];
  mk({
    name: "baseball-hit",
    tags: ["hit", "base hit", "contact", "击中", "安打"],
    solid: [P.d(d), P.circle(18.5, 5.5, 2.5)],
    lines: rays,
    secondary: (h) => h.disc(18.5, 5.5, 2.5),
  });
}
{
  const posts = [15.5, 18.5, 21].map((x) => P.line(x, 14, x, 20.5));
  mk({
    name: "baseball-home-run",
    tags: ["home run", "homer", "over the fence", "本垒打", "全垒打"],
    solid: [P.circle(19.5, 4.5, 2.25)],
    lines: [P.line(2.5, 20.5, 21.5, 20.5), ...posts, P.line(15.5, 16.25, 21, 16.25), P.d("M3.5 18C6 10 11 5.5 16.25 4.5")],
  });
}
{
  const d = batD(3, 8.5, 21, 8.5, 2.2);
  mk({
    name: "baseball-bunt",
    tags: ["bunt", "sacrifice bunt", "触击", "短打"],
    solid: [P.d(d), P.circle(14, 15, 2.5)],
    lines: [P.line(3, 20.5, 21, 20.5)],
    secondary: (h) => h.disc(14, 15, 2.5),
  });
}

// ---------- base running ----------
const runnerLimbs = (dx = 0, dy = 0) =>
  [
    [[12.5, 7.25], [10.5, 13]],
    [[10.5, 13], [13.5, 15.75], [12.75, 20.5]],
    [[10.5, 13], [7.5, 16.5], [4.25, 16]],
    [[12, 9], [15, 11], [17, 9.25]],
    [[12, 9], [9, 10], [7.25, 8]],
  ].map((pts) => pts.map(([x, y]) => [x + dx, y + dy]));
const smallBase = (x, y, r = 2) => P.d(rpolyD([[x, y - r], [x + r * 1.4, y], [x, y + r], [x - r * 1.4, y]], 0.4));
figure({
  name: "baseball-steal-base",
  tags: ["steal base", "stolen base", "base runner", "盗垒", "跑垒"],
  head: [12, 4.5],
  limbs: runnerLimbs(-1.5, 0),
  solid: [smallBase(18.75, 19.5, 1.6)],
});
figure({
  name: "baseball-tag",
  tags: ["tag out", "tag", "slide", "触杀", "滑垒"],
  head: [4.5, 11],
  limbs: [
    [[6.25, 12.5], [10.5, 16.25]],
    [[10.5, 16.25], [15.5, 17.5], [18, 17.5]],
    [[10.5, 16.25], [13.5, 14.25], [16, 15]],
    [[6.75, 13.5], [4.25, 17], [3, 19.5]],
  ],
  solid: [smallBase(20, 20.25, 1.4), P.circle(18.75, 7, 2.5)],
  lines: [P.line(18.75, 10.5, 18.75, 12.5)],
});

// ---------- calls ----------
{
  const zone = P.rect(5.5, 3.5, 13, 17, 2);
  const grid = [P.line(9.83, 3.5, 9.83, 20.5), P.line(14.17, 3.5, 14.17, 20.5), P.line(5.5, 9.17, 18.5, 9.17), P.line(5.5, 14.83, 18.5, 14.83)];
  const knock = H.disc(12, 12, 3.75);
  const gridClipped = clipPrims(grid, knock);
  knock.remove();
  add({
    name: "baseball-strike",
    tags: ["strike", "strike zone", "called strike", "好球", "好球区"],
    stroke: [zone, ...gridClipped, P.circle(12, 12, 2.5)],
    fill: (h) => h.union(h.sub(grown(h, zone), bands(h, grid, 1.4), h.disc(12, 12, 4.6)), h.disc(12, 12, 3.6)),
    secondary: (h) => h.area(zone),
  });
  const zone2 = P.rect(3, 3.5, 11, 17, 2);
  const grid2 = [P.line(6.67, 3.5, 6.67, 20.5), P.line(10.33, 3.5, 10.33, 20.5), P.line(3, 9.17, 14, 9.17), P.line(3, 14.83, 14, 14.83)];
  mk({
    name: "baseball-ball-call",
    tags: ["ball", "called ball", "outside the zone", "坏球", "四坏球"],
    solid: [zone2],
    inner: grid2,
    top: [P.circle(18.75, 17.75, 2.5)],
    innerW: 1.4,
  });
}
const STAND = [
  [[12, 7], [12, 13.5]],
  [[12, 13.5], [9.5, 20.5]],
  [[12, 13.5], [14.5, 20.5]],
];
figure({
  name: "baseball-out",
  tags: ["out", "you're out", "umpire out call", "出局", "判出局"],
  head: [12, 4.5],
  limbs: [...STAND, [[12, 9], [16.5, 9.5], [17.25, 5]], [[12, 9], [8.75, 12.5], [8.25, 15]]],
  top: [P.dot(17.4, 4, 0.6)],
});
figure({
  name: "baseball-safe",
  tags: ["safe", "safe call", "umpire safe", "安全上垒", "判安全"],
  head: [12, 4.5],
  limbs: [...STAND, [[3, 9.25], [21, 9.25]]],
});

// ---------- game ----------
mk({
  name: "baseball-inning",
  tags: ["inning", "top of the inning", "linescore", "局", "局数"],
  solid: [P.rect(2.5, 8.5, 19, 11, 2)],
  inner: [P.line(7.25, 8.5, 7.25, 19.5), P.line(12, 8.5, 12, 19.5), P.line(16.75, 8.5, 16.75, 19.5), P.line(2.5, 14, 21.5, 14)],
  top: [P.d(rpolyD([[2.75, 5.5], [5, 2.75], [7.25, 5.5]], 0.5))],
  innerW: 1.4,
});
mk({
  name: "baseball-dugout",
  tags: ["dugout", "bench", "team bench", "球员席", "休息区"],
  lines: [
    P.line(2.5, 7.5, 21.5, 7.5),
    P.line(4.5, 7.5, 4.5, 20.5),
    P.line(19.5, 7.5, 19.5, 20.5),
    P.line(2.5, 20.5, 21.5, 20.5),
    P.line(7.5, 15, 16.5, 15),
    P.line(8.5, 15, 8.5, 20.5),
    P.line(15.5, 15, 15.5, 20.5),
  ],
  secondary: (h) => h.rrect(4.5, 7.5, 15, 13, 0.5),
});
mk({
  name: "baseball-scoreboard",
  tags: ["scoreboard", "score", "board", "记分牌", "比分牌"],
  solid: [P.rect(2.5, 3, 19, 12.5, 2)],
  inner: [P.rect(5.5, 6, 5, 6.5, 1), P.rect(13.5, 6, 5, 6.5, 1)],
  lines: [P.line(7, 15.5, 7, 21), P.line(17, 15.5, 17, 21)],
});
mk({
  name: "baseball-umpire",
  tags: ["umpire", "ump", "home plate umpire", "裁判", "主审"],
  solid: [P.circle(12, 6.75, 4), P.d("M5 21v-2.5a7 6 0 0 1 14 0V21Z")],
  inner: [P.line(9, 7.25, 15, 7.25), P.line(9.5, 9.25, 14.5, 9.25), P.line(12, 4.25, 12, 10.5)],
  secondary: (h) => h.areaD("M5 21v-2.5a7 6 0 0 1 14 0V21Z"),
  innerW: 1.3,
});
mk({
  name: "baseball-lineup",
  tags: ["lineup", "batting order", "roster", "阵容", "击球顺序"],
  solid: [5.5, 12, 18.5].map((y) => P.circle(5.25, y, 1.75)),
  lines: [5.5, 12, 18.5].map((y) => P.line(10, y, 20.5, y)),
});

// ---------- softball: only the underhand pitch differs from baseball ----------
figure({
  name: "softball-underhand-pitch",
  tags: ["underhand pitch", "windmill pitch", "softball pitch", "下手投球", "风车投法", "垒球投球"],
  head: [11, 4.5],
  limbs: [
    [[11.25, 7], [11.75, 13]],
    [[11.75, 13], [15, 16.5], [16.5, 20.5]],
    [[11.75, 13], [8.25, 16.5], [7, 20.5]],
    [[11.5, 8.75], [14.25, 12], [16.5, 14]],
    [[11.5, 8.75], [8.5, 11], [7.5, 13]],
  ],
  lines: [P.d(`M${polar(11.5, 8.75, 6.5, 240).join(" ")}A6.5 6.5 0 0 0 ${polar(11.5, 8.75, 6.5, 165).join(" ")}`)],
  top: [P.circle(18.25, 15.5, 1.5)],
});

// =====================================================================
// §07 Volleyball
// =====================================================================
const volleyball = ballDef("volleyball", ["volleyball", "ball", "排球", "球"], volleySeams);
{
  const wave = P.d("M2.5 20c1.6-1.5 3.15-1.5 4.75 0s3.15 1.5 4.75 0 3.15-1.5 4.75 0 3.15 1.5 4.75 0");
  mk({
    name: "beach-volleyball",
    tags: ["beach volleyball", "sand volleyball", "沙滩排球", "沙排"],
    solid: [P.circle(12, 9, 6.75)],
    inner: volleySeams(12, 9, 6.75),
    lines: [wave],
  });
  const mesh = [P.line(7.75, 4.5, 7.75, 11), P.line(12, 4.5, 12, 11), P.line(16.25, 4.5, 16.25, 11), P.line(3.5, 7.75, 20.5, 7.75)];
  mk({
    name: "volleyball-net",
    tags: ["volleyball net", "net", "排球网", "球网"],
    solid: [P.rect(3.5, 4.5, 17, 6.5, 0.5)],
    inner: mesh,
    lines: [P.line(3.5, 3, 3.5, 21), P.line(20.5, 3, 20.5, 21)],
    innerW: 1.3,
  });
  mk({
    name: "beach-volleyball-net",
    tags: ["beach volleyball net", "beach net", "沙滩排球网", "沙排网"],
    solid: [P.rect(3.5, 4.5, 17, 6.5, 0.5)],
    inner: mesh,
    lines: [P.line(3.5, 3, 3.5, 17.5), P.line(20.5, 3, 20.5, 17.5), wave],
    innerW: 1.3,
  });
}
mk({
  name: "volleyball-court",
  tags: ["volleyball court", "court", "排球场", "球场"],
  solid: [P.rect(5, 2.5, 14, 19, 1.5)],
  inner: [P.line(5, 8.5, 19, 8.5), P.line(5, 15.5, 19, 15.5)],
  lines: [P.line(2.75, 12, 21.25, 12)],
  knock: (h) => h.band(P.line(2, 12, 22, 12), 4.25),
  innerW: 1.4,
});
figure({
  name: "volleyball-serve",
  tags: ["serve", "volleyball serve", "float serve", "发球", "排球发球"],
  head: [9, 9],
  limbs: [
    [[9.25, 11.5], [9.75, 16.25]],
    [[9.75, 16.25], [7.25, 21]],
    [[9.75, 16.25], [12.5, 21]],
    [[9.5, 12.75], [12.75, 10.5], [14.5, 7]],
    [[9.5, 12.75], [6, 14.5]],
  ],
  top: [P.circle(16.75, 4, 2.25)],
});
figure({
  name: "volleyball-jump-serve",
  tags: ["jump serve", "jump float", "跳发球", "跳发"],
  head: [9.5, 7.5],
  limbs: [
    [[10, 10], [10.75, 14.75]],
    [[10.75, 14.75], [8.25, 17], [9.25, 20]],
    [[10.75, 14.75], [13.75, 16.75], [12.75, 19.75]],
    [[10.25, 11.5], [13, 8.25], [15, 6]],
    [[10.25, 11.5], [7, 10]],
  ],
  lines: [P.line(17.5, 21, 21, 21), P.line(3, 21, 6.5, 21)],
  top: [P.circle(17.75, 3.75, 2.25)],
});
{
  const net = P.rect(17, 9.5, 3, 6.5, 0.5);
  figure({
    name: "volleyball-spike",
    tags: ["spike", "attack", "kill", "扣球", "进攻"],
    head: [7, 6.5],
    limbs: [
      [[7.5, 9], [8.25, 13.75]],
      [[8.25, 13.75], [5.75, 16.25], [6.75, 19.25]],
      [[8.25, 13.75], [11, 16], [9.75, 19]],
      [[7.75, 10.5], [10.75, 7], [12.75, 5]],
      [[7.75, 10.5], [4.5, 9.5]],
    ],
    solid: [net],
    inner: [P.line(17, 12.75, 20, 12.75)],
    lines: [P.line(18.5, 16, 18.5, 21)],
    top: [P.circle(16, 4.5, 2.25)],
  });
}
{
  const netR = P.rect(2.5, 13.5, 19, 5.5, 0.5);
  figure({
    name: "volleyball-block",
    tags: ["block", "blocking", "net block", "拦网"],
    head: [12, 6.75],
    limbs: [
      [[12, 9], [12, 13.5]],
      [[12, 10.25], [9, 7.5], [8.5, 3]],
      [[12, 10.25], [15, 7.5], [15.5, 3]],
    ],
    solid: [netR],
    inner: [P.line(7.25, 13.5, 7.25, 19), P.line(12, 13.5, 12, 19), P.line(16.75, 13.5, 16.75, 19)],
    lines: [P.line(2.5, 19, 2.5, 21.5), P.line(21.5, 19, 21.5, 21.5)],
    innerW: 1.3,
    secondary: (h) => h.area(netR),
  });
}
figure({
  name: "volleyball-dig",
  tags: ["dig", "bump", "forearm pass", "receive", "垫球", "接发球", "一传"],
  head: [10, 7.5],
  limbs: [
    [[9.5, 10], [7, 14.5]],
    [[7, 14.5], [10.5, 17], [10, 20.75]],
    [[7, 14.5], [5, 17.5], [3.5, 20.75]],
    [[9, 11.25], [15.25, 14]],
  ],
  top: [P.circle(17.5, 10, 2.25)],
});
figure({
  name: "volleyball-set",
  tags: ["set", "setter", "overhead pass", "二传", "传球"],
  head: [12, 10],
  limbs: [
    [[12, 12.5], [12, 16.75]],
    [[12, 16.75], [9.5, 21]],
    [[12, 16.75], [14.5, 21]],
    [[12, 13], [8.75, 10.75], [9.5, 7.75]],
    [[12, 13], [15.25, 10.75], [14.5, 7.75]],
  ],
  top: [P.circle(12, 4.5, 2.25)],
});
{
  const dots = Array.from({ length: 6 }, (_, i) => polar(12, 12, 4, -90 + i * 60)).map(([x, y]) => P.dot(x, y, 0.5));
  const arcs = [P.d(`M${polar(12, 12, 8.75, 200).join(" ")}A8.75 8.75 0 0 1 ${polar(12, 12, 8.75, 320).join(" ")}`), P.d(`M${polar(12, 12, 8.75, 20).join(" ")}A8.75 8.75 0 0 1 ${polar(12, 12, 8.75, 140).join(" ")}`)];
  const tip = (deg, dir) => {
    const [x, y] = polar(12, 12, 8.75, deg);
    const t = ((deg + 90 * dir) * Math.PI) / 180;
    const back = [x - 2.4 * Math.cos(t), y - 2.4 * Math.sin(t)];
    const n = ((deg) * Math.PI) / 180;
    return P.poly([[back[0] + 1.6 * Math.cos(n), back[1] + 1.6 * Math.sin(n)], [x, y], [back[0] - 1.6 * Math.cos(n), back[1] - 1.6 * Math.sin(n)]]);
  };
  mk({
    name: "volleyball-rotation",
    tags: ["rotation", "rotate positions", "轮转", "轮换"],
    lines: [...arcs, tip(320, 1), tip(140, 1)],
    top: [],
    fill: (h) => h.union(bands(h, [...arcs, tip(320, 1), tip(140, 1)], 2.75), dots.map((d) => h.disc(d.x, d.y, 1.6))),
    secondary: (h) => h.disc(12, 12, 8.75),
  }).stroke.push(...dots);
}
{
  const shirt = P.d(rpolyD([[8.5, 3], [10, 3], [12, 5], [14, 3], [15.5, 3], [21, 7], [18.75, 10.75], [17, 9.75], [17, 21], [7, 21], [7, 9.75], [5.25, 10.75], [3, 7]], 1));
  mk({
    name: "volleyball-libero",
    tags: ["libero", "defensive specialist", "jersey", "自由人", "球衣"],
    solid: [shirt],
    inner: [P.poly([[10.5, 10.5], [10.5, 17], [14, 17]])],
  });
}
{
  const stand = [P.line(7, 12.5, 17, 12.5), P.line(8.25, 12.5, 7, 21), P.line(15.75, 12.5, 17, 21), P.line(7.75, 16.75, 16.25, 16.75)];
  figure({
    name: "volleyball-referee",
    tags: ["referee", "umpire stand", "first referee", "chair umpire", "裁判", "主裁判", "裁判椅"],
    head: [11, 4],
    limbs: [
      [[11, 6.5], [11, 10.5]],
      [[11, 8], [8.5, 10]],
      [[11, 8], [14.5, 6.5], [16, 3.25]],
    ],
    lines: stand,
    secondary: (h) => h.rrect(7, 12.5, 10, 8.5, 0.5),
  });
}

// =====================================================================
// §08 Tennis
// =====================================================================
const tennisBall = ballDef("tennis-ball", ["tennis ball", "ball", "网球", "球"], tennisSeams);
{
  const r = tennisRacket();
  add({
    name: "tennis-racket",
    tags: ["tennis racket", "racquet", "网球拍", "球拍"],
    stroke: r.stroke,
    fill: r.fill,
    secondary: r.area,
  });
  add({
    name: "tennis",
    tags: ["tennis", "racket and ball", "网球", "网球运动"],
    stroke: [...r.stroke, P.circle(18.5, 18.5, 2.5)],
    fill: (h) => h.union(r.fill(h), h.disc(18.5, 18.5, 3.6)),
    secondary: r.area,
  });
}
mk({
  name: "tennis-court",
  tags: ["tennis court", "court", "网球场", "球场"],
  solid: [P.rect(5, 2.5, 14, 19, 1)],
  inner: [P.line(7.25, 2.5, 7.25, 21.5), P.line(16.75, 2.5, 16.75, 21.5), P.line(7.25, 7.25, 16.75, 7.25), P.line(7.25, 16.75, 16.75, 16.75), P.line(12, 7.25, 12, 16.75)],
  lines: [P.line(2.75, 12, 21.25, 12)],
  knock: (h) => h.band(P.line(2, 12, 22, 12), 4.25),
  innerW: 1.3,
});
mk({
  name: "tennis-net",
  tags: ["tennis net", "net", "网球网", "球网"],
  solid: [P.rect(3, 9.5, 18, 8, 0.5)],
  inner: [P.line(7.5, 9.5, 7.5, 17.5), P.line(12, 9.5, 12, 17.5), P.line(16.5, 9.5, 16.5, 17.5), P.line(3, 13.5, 21, 13.5)],
  lines: [P.line(3, 9, 3, 20.5), P.line(21, 9, 21, 20.5), P.line(2, 20.5, 22, 20.5)],
  innerW: 1.3,
});
{
  const rk = racket({ x: 16.5, y: 5.5, deg: 50, rx: 2.7, ry: 3.3, len: 1.5, strings: [1, 1], throat: false });
  const base = figure({
    name: "tennis-serve",
    tags: ["serve", "tennis serve", "发球", "网球发球"],
    head: [8, 9],
    limbs: [
      [[8.5, 11.5], [9, 16.25]],
      [[9, 16.25], [6.5, 21]],
      [[9, 16.25], [12, 20.75]],
      [[8.75, 13], [11.75, 10.75], [13.75, 8.25]],
      [[8.5, 12.75], [5.75, 9.5]],
    ],
    top: [P.circle(4.75, 4.25, 1.6)],
  });
  base.stroke.push(...rk.stroke);
  const f = base.fill;
  base.fill = (h) => h.union(f(h), rk.fill(h));
}
{
  const rays = [P.line(16.5, 7.5, 18.5, 5.5), P.line(12.25, 5.25, 12, 2.75), P.line(18.75, 11.75, 21.25, 11.75)];
  mk({
    name: "tennis-ace",
    tags: ["ace", "service ace", "unreturnable serve", "发球得分", "爱司球"],
    solid: [P.circle(10, 14, 6.5)],
    inner: tennisSeams(10, 14, 6.5),
    lines: rays,
  });
}
/** Racket (or paddle) with a swing arrow sweeping up on the right; mirror for the backhand. */
function swingPair(names, tagsF, tagsB, rk) {
  const arc = P.d("M8.5 21c4.75.5 9.25-1.75 12-6.5");
  const head = P.poly([[18, 14.75], [20.75, 14.25], [21.5, 17]]);
  const fh = add({
    name: names[0],
    tags: tagsF,
    stroke: [...rk.stroke, arc, head],
    fill: (h) => h.union(rk.fill(h), h.bandD("M8.5 21c4.75.5 9.25-1.75 12-6.5", 2.6), h.band(head, 2.6)),
    secondary: rk.area,
  });
  add(mirrorDef(fh, { name: names[1], tags: tagsB }));
}
swingPair(["tennis-forehand", "tennis-backhand"], ["forehand", "tennis forehand", "正手", "正手击球"], ["backhand", "tennis backhand", "反手", "反手击球"], tennisRacket(11.5, 8.75, 45, 0.85));
{
  const rk = racket({ x: 6.5, y: 7.5, deg: 20, rx: 3.3, ry: 4, len: 4.5, strings: [1, 1] });
  const path = "M10.5 7.25c2.5-.75 4.5 0 5.75 1.75";
  add({
    name: "tennis-volley",
    tags: ["volley", "net volley", "截击", "网前截击"],
    stroke: [GROUND, NET, ...rk.stroke, P.d(path), P.circle(17.5, 11, 2.25)],
    fill: (h) => h.union(h.band(GROUND, 2.75), h.band(NET, 2.75), rk.fill(h), h.bandD(path, 2.4), h.disc(17.5, 11, 3.35)),
    secondary: rk.area,
  });
}
scene("tennis-smash", ["smash", "overhead", "tennis smash", "高压球", "扣杀"], "M4 3.5L14.25 14.5", ballObj(16.25, 16.75));
{
  const arc = "M19.5 17.25c-3.5 3-9 3-12.5 0";
  const headA = P.poly([[6.25, 14.25], [6.75, 17.5], [10, 17.25]]);
  add({
    name: "tennis-slice",
    tags: ["slice", "backspin", "underspin", "切削", "下旋球"],
    stroke: [P.circle(13, 9.5, 6), ...tennisSeams(13, 9.5, 6), P.d(arc), headA],
    fill: (h) => h.union(h.sub(h.disc(13, 9.5, 7.1), bands(h, tennisSeams(13, 9.5, 6), 1.6)), h.bandD(arc, 2.6), h.band(headA, 2.6)),
    secondary: (h) => h.disc(13, 9.5, 6),
  });
}
scene("tennis-lob", ["lob", "high ball", "tennis lob", "挑高球", "高吊球"], "M3 17.5C5.5 4.5 14.5 2.5 18.25 13.25", ballObj(19, 16.5));
scene("tennis-drop-shot", ["drop shot", "short ball", "放小球", "放短球"], "M3 8.5c4.75-1 8.25 1.5 10.75 6.75", ballObj(15.5, 18));
{
  const arrows = [P.line(4, 5.5, 19.5, 5.5), P.poly([[17, 3], [19.5, 5.5], [17, 8]]), P.line(20, 18.5, 4.5, 18.5), P.poly([[7, 16], [4.5, 18.5], [7, 21]])];
  mk({
    name: "tennis-rally",
    tags: ["rally", "exchange", "back and forth", "回合", "多拍相持"],
    solid: [P.circle(12, 12, 2.75)],
    lines: arrows,
  });
}
withGlyph(tennisBall, "equal", { name: "tennis-deuce", tags: ["deuce", "tied score", "40-40", "平分", "局末平分"] });
withGlyph(tennisBall, "bolt", { name: "tennis-break-point", tags: ["break point", "break serve", "破发点", "破发"] });
withGlyph(tennisBall, "flag", { name: "tennis-match-point", tags: ["match point", "final point", "赛点", "决胜分"] });
withGlyph(tennisBall, "not-equal", { name: "tennis-tiebreak", tags: ["tiebreak", "tie-break", "抢七", "决胜局"] });
figure({
  name: "tennis-line-judge",
  tags: ["line judge", "linesman", "out call", "司线", "司线员"],
  head: [7.5, 4.5],
  limbs: [
    [[7.5, 7], [7.5, 13.5]],
    [[7.5, 13.5], [5, 20.5]],
    [[7.5, 13.5], [10, 20.5]],
    [[7.5, 9], [18, 9]],
    [[7.5, 9], [5, 12.25], [4.75, 14.75]],
  ],
  lines: [P.line(13.5, 20.5, 21.5, 20.5)],
});
mk({
  name: "tennis-bag",
  tags: ["tennis bag", "racket bag", "kit bag", "网球包", "球拍包"],
  solid: [P.rect(2.5, 8.5, 19, 11, 5)],
  inner: [P.line(6, 11.75, 18, 11.75), P.circle(16.5, 15.25, 1.6)],
  lines: [P.d("M8.5 8.5V7a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5")],
});
{
  const shoe = P.d("M3 17.25V8a1.5 1.5 0 0 1 1.5-1.5h3.25L10 9.5l4.5 3.25 4.75 1.25a2.4 2.4 0 0 1 1.75 2.35v1.4a1.75 1.75 0 0 1-1.75 1.75H4.75A1.75 1.75 0 0 1 3 17.75Z");
  mk({
    name: "tennis-shoes",
    tags: ["tennis shoes", "sneakers", "court shoes", "网球鞋", "运动鞋"],
    solid: [shoe],
    inner: [P.line(3, 15.75, 21, 15.75), P.line(9.5, 11.75, 10.75, 10.5), P.line(12, 13.25, 13.25, 12)],
  });
}

// =====================================================================
// §09 Badminton
// =====================================================================
{
  const skirt = P.d(rpolyD([[9.25, 17.5], [5, 3.5], [19, 3.5], [14.75, 17.5]], 1));
  const cork = P.d("M9 17.5h6v.75a3 3 0 0 1-6 0Z");
  mk({
    name: "badminton-shuttlecock",
    tags: ["shuttlecock", "shuttle", "birdie", "羽毛球", "毽球"],
    solid: [skirt, cork],
    inner: [P.line(11, 17, 10, 4), P.line(13, 17, 14, 4), P.line(7.25, 10.5, 16.75, 10.5)],
    innerW: 1.4,
    secondary: (h) => h.area(skirt),
  });
}
{
  const r = badmintonRacket();
  add({ name: "badminton-racket", tags: ["badminton racket", "racquet", "羽毛球拍", "球拍"], stroke: r.stroke, fill: r.fill, secondary: r.area });
  const s = shuttle(15.5, 16, -135, 0.95);
  add({
    name: "badminton",
    tags: ["badminton", "racket and shuttlecock", "羽毛球", "羽毛球运动"],
    stroke: [...r.stroke, ...s.stroke],
    fill: (h) => h.union(r.fill(h), s.fill(h)),
    secondary: r.area,
  });
}
mk({
  name: "badminton-court",
  tags: ["badminton court", "court", "羽毛球场", "球场"],
  solid: [P.rect(5, 2.5, 14, 19, 1)],
  inner: [P.line(5, 8.75, 19, 8.75), P.line(5, 15.25, 19, 15.25), P.line(12, 2.5, 12, 8.75), P.line(12, 15.25, 12, 21.5), P.line(5, 4.5, 19, 4.5), P.line(5, 19.5, 19, 19.5)],
  lines: [P.line(2.75, 12, 21.25, 12)],
  knock: (h) => h.band(P.line(2, 12, 22, 12), 4.25),
  innerW: 1.3,
});
{
  const rk = racket({ x: 8.5, y: 15, deg: -55, rx: 3, ry: 3.8, len: 7, strings: [1, 1], throat: false });
  const s = shuttle(15.5, 7.5, 90, 1);
  const arc = "M5.5 9.5c.75-3 2.75-5 5.5-5.75";
  const headA = P.poly([[8.75, 2.5], [11, 3.75], [9.5, 6]]);
  add({
    name: "badminton-serve",
    tags: ["serve", "badminton serve", "short serve", "发球", "羽毛球发球"],
    stroke: [...rk.stroke, ...s.stroke, P.d(arc), headA],
    fill: (h) => h.union(rk.fill(h), s.fill(h), h.bandD(arc, 2.5), h.band(headA, 2.5)),
    secondary: rk.area,
  });
}
scene("badminton-smash", ["smash", "badminton smash", "杀球", "扣杀"], "M3.5 3L11.25 11.5", shuttle(15, 15.5, 47, 0.95));
scene("badminton-clear", ["clear", "high clear", "lob", "高远球", "挑高球"], "M3 17.5C5 5 14 1.75 18.5 7.75", shuttle(19.5, 11.5, 75, 0.95));
scene("badminton-drop", ["drop shot", "drop", "吊球", "放网前"], "M3 5.5c4.25-.25 6.75 1.5 8.25 4.5", shuttle(14.25, 16.5, 65, 0.95));
scene("badminton-drive", ["drive", "flat shot", "平抽", "平高球"], "M2.5 10.5H12", shuttle(19.75, 10.5, 0, 0.95));
scene("badminton-net-shot", ["net shot", "net kill", "tumble", "搓球", "放网"], "M7.5 17C8.25 12.5 11 11 13 12.25", shuttle(15.25, 15.25, 70, 0.9));
swingPair(["badminton-forehand", "badminton-backhand"], ["forehand", "badminton forehand", "正手", "羽毛球正手"], ["backhand", "badminton backhand", "反手", "羽毛球反手"], badmintonRacket(13.5, 7, 45, 0.85));
{
  const court = P.rect(6, 2.5, 12, 19, 1);
  const net = P.line(3.5, 12, 20.5, 12);
  const knock = (h) => h.band(P.line(2, 12, 22, 12), 4.25);
  mk({
    name: "badminton-singles",
    tags: ["singles", "one on one", "单打"],
    solid: [court],
    inner: [P.dot(12, 7, 0.9), P.dot(12, 17, 0.9)],
    lines: [net],
    knock,
    innerW: 2.4,
  });
  mk({
    name: "badminton-doubles",
    tags: ["doubles", "pairs", "双打"],
    solid: [court],
    inner: [P.dot(9.25, 7, 0.9), P.dot(14.75, 7, 0.9), P.dot(9.25, 17, 0.9), P.dot(14.75, 17, 0.9)],
    lines: [net],
    knock,
    innerW: 2.4,
  });
}

// =====================================================================
// §10 Table Tennis
// =====================================================================
{
  const pd = paddle(13.5, 9.5, 45, 5.75);
  add({ name: "ping-pong-paddle", tags: ["ping pong paddle", "table tennis bat", "乒乓球拍", "球拍"], stroke: pd.stroke, fill: pd.fill, secondary: pd.area });
  add({
    name: "table-tennis",
    tags: ["table tennis", "ping pong", "乒乓球", "乒乓"],
    stroke: [...pd.stroke, P.circle(18.5, 18.5, 2.25)],
    fill: (h) => h.union(pd.fill(h), h.disc(18.5, 18.5, 3.35)),
    secondary: pd.area,
  });
}
mk({
  name: "table-tennis-ball",
  tags: ["ping pong ball", "table tennis ball", "乒乓球", "小球"],
  solid: [P.circle(12, 10, 6.5)],
  inner: [P.d(`M${polar(12, 10, 3.75, 195).join(" ")}A3.75 3.75 0 0 1 ${polar(12, 10, 3.75, 255).join(" ")}`)],
  lines: [P.line(4, 20, 20, 20)],
});
{
  const top = P.d(rpolyD([[6, 7.5], [18, 7.5], [21.5, 13.5], [2.5, 13.5]], 0.75));
  mk({
    name: "ping-pong-table",
    tags: ["ping pong table", "table tennis table", "乒乓球台", "球台"],
    solid: [top],
    inner: [],
    lines: [P.line(12, 4.5, 12, 13.5), P.line(5, 13.5, 5, 20.5), P.line(19, 13.5, 19, 20.5)],
    knock: (h) => h.band(P.line(12, 5, 12, 14), 4.5),
  });
}
mk({
  name: "ping-pong-net",
  tags: ["ping pong net", "table tennis net", "乒乓球网", "球网"],
  solid: [P.rect(4.5, 8.5, 15, 6.5, 0.5)],
  inner: [P.line(8.25, 8.5, 8.25, 15), P.line(12, 8.5, 12, 15), P.line(15.75, 8.5, 15.75, 15), P.line(4.5, 11.75, 19.5, 11.75)],
  lines: [P.line(2, 15.5, 22, 15.5), P.poly([[4.5, 8], [4.5, 18.5], [6.5, 18.5]]), P.poly([[19.5, 8], [19.5, 18.5], [17.5, 18.5]])],
  innerW: 1.3,
});
{
  const pd = paddle(8, 15, 135, 4.25);
  const arrow = [P.line(16, 17, 16, 10), P.poly([[13.75, 12.25], [16, 10], [18.25, 12.25]])];
  add({
    name: "table-tennis-serve",
    tags: ["serve", "toss serve", "table tennis serve", "发球", "乒乓发球"],
    stroke: [...pd.stroke, ...arrow, P.circle(16, 5, 2.25)],
    fill: (h) => h.union(pd.fill(h), bands(h, arrow, 2.6), h.disc(16, 5, 3.35)),
    secondary: pd.area,
  });
}
{
  const pd = paddle(8, 8, 135, 4.5);
  const speed = [P.line(12.5, 15.5, 14.25, 17.25), P.line(15.5, 12.5, 17.25, 14.25)];
  add({
    name: "table-tennis-smash",
    tags: ["smash", "kill shot", "table tennis smash", "扣杀", "扣球"],
    stroke: [...pd.stroke, ...speed, P.circle(18.25, 18.25, 2.25)],
    fill: (h) => h.union(pd.fill(h), bands(h, speed, 2.6), h.disc(18.25, 18.25, 3.35)),
    secondary: pd.area,
  });
}
{
  const R = 8.75;
  const arcs = [P.d(`M${polar(12, 12, R, 195).join(" ")}A${R} ${R} 0 0 1 ${polar(12, 12, R, 300).join(" ")}`), P.d(`M${polar(12, 12, R, 15).join(" ")}A${R} ${R} 0 0 1 ${polar(12, 12, R, 120).join(" ")}`)];
  const tipAt = (deg) => {
    const [x, y] = polar(12, 12, R, deg);
    const tang = ((deg + 90) * Math.PI) / 180;
    const bx = x - 2.3 * Math.cos(tang);
    const by = y - 2.3 * Math.sin(tang);
    const n = (deg * Math.PI) / 180;
    return P.poly([[bx + 1.7 * Math.cos(n), by + 1.7 * Math.sin(n)], [x, y], [bx - 1.7 * Math.cos(n), by - 1.7 * Math.sin(n)]]);
  };
  mk({
    name: "table-tennis-spin",
    tags: ["spin", "topspin", "sidespin", "旋转", "上旋", "弧圈"],
    solid: [P.circle(12, 12, 4)],
    lines: [...arcs, tipAt(300), tipAt(120)],
  });
}
swingPair(["table-tennis-forehand", "table-tennis-backhand"], ["forehand", "table tennis forehand", "正手", "乒乓正手"], ["backhand", "table tennis backhand", "反手", "乒乓反手"], paddle(11.5, 8.5, 45, 5));

// =====================================================================
// §11 Golf
// =====================================================================
{
  const flag = P.d(rpolyD([[11, 3], [18.5, 5.75], [11, 8.5]], 0.6));
  const pole = P.line(11, 3, 11, 18.25);
  const green = P.d("M4 18.25a8 2.75 0 1 0 16 0a8 2.75 0 1 0-16 0Z");
  add({
    name: "golf",
    tags: ["golf", "pin", "flagstick", "green", "高尔夫", "旗杆", "果岭"],
    stroke: [green, pole, flag],
    fill: (h) => h.union(h.band(green, 2.6), h.band(pole, 2.6), grown(h, flag, 1)),
    secondary: (h) => h.area(green),
  });
}
const golfBall = ballDef("golf-ball", ["golf ball", "ball", "高尔夫球", "球"], golfDimples);
{
  const tee = P.d(rpolyD([[7.5, 13.75], [16.5, 13.75], [13, 16], [12.6, 21], [11.4, 21], [11, 16]], 0.6));
  mk({
    name: "golf-tee",
    tags: ["tee", "golf tee", "tee up", "球座", "球钉"],
    solid: [tee, P.circle(12, 8, 4.25)],
    inner: [P.dot(10.75, 7, 0.3), P.dot(13.25, 7, 0.3), P.dot(12, 9.5, 0.3)],
    knock: (h) => h.sub(h.disc(12, 8, 6.25), h.disc(12, 8, 5.35)),
    secondary: (h) => h.disc(12, 8, 4.25),
  });
}
mk({
  name: "golf-hole",
  tags: ["hole", "cup", "hole in one", "球洞", "一杆进洞"],
  lines: [P.d("M2.5 13H8v6.5a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V13h5.5"), P.line(9.5, 6.75, 9.75, 8), P.line(14.5, 6.75, 14.25, 8)],
  top: [P.circle(12, 6, 2.5)],
  secondary: (h) => h.rrect(8, 13, 8, 7.5, 1),
});
/** Club: shaft from the grip end to the head's hosel, plus a head shape. */
function club(name, tags, shaft, head, inner = []) {
  const grip = P.line(shaft[0][0], shaft[0][1], shaft[0][0] + (shaft[1][0] - shaft[0][0]) * 0.27, shaft[0][1] + (shaft[1][1] - shaft[0][1]) * 0.27);
  const sh = P.poly(shaft);
  return add({
    name,
    tags,
    stroke: [sh, head, ...inner],
    fill: (h) => h.union(h.band(sh, 2.5), h.band(grip, 3.6), h.sub(grown(h, head, 1.1), bands(h, inner, 1.3))),
    secondary: (h) => h.area(head),
  });
}
{
  const ell = new paper.Path.Ellipse({ center: [7, 18], radius: [4.5, 2.75] });
  ell.rotate(-18);
  club("golf-driver", ["driver", "wood", "1 wood", "一号木", "开球木杆"], [[19, 2.5], [10.5, 16]], P.d(toD(ell)));
}
club("golf-iron", ["iron", "golf club", "铁杆", "球杆"], [[18.5, 2.5], [10, 17.5]], P.d(rpolyD([[9.5, 16.5], [11, 20.5], [3, 20.75], [3.5, 18.25]], 1)));
club(
  "golf-wedge",
  ["wedge", "sand wedge", "pitching wedge", "挖起杆", "沙坑杆"],
  [[18.5, 2.5], [10.5, 15.5]],
  P.d(rpolyD([[10, 14.5], [11.5, 20.75], [3, 20.75], [3.5, 16.5]], 1.25)),
  [P.line(5.25, 17.75, 9, 17.25), P.line(5, 19.5, 9.75, 19.25)],
);
club("golf-putter", ["putter", "putting club", "推杆"], [[15, 2.5], [10, 17.5]], P.rect(3, 17.5, 9, 3.25, 1));
{
  const body = P.d(rpolyD([[7, 9], [17, 9], [16.25, 21], [7.75, 21]], 2));
  const shafts = [P.line(9, 9, 7.25, 4), P.line(12, 9, 12, 3), P.line(15, 9, 16.75, 4)];
  const heads = [P.line(7.25, 4, 5.25, 3.25), P.line(12, 3, 10, 2.5), P.line(16.75, 4, 18.75, 3.5)];
  mk({
    name: "golf-bag",
    tags: ["golf bag", "club bag", "caddie bag", "高尔夫球包", "球杆包"],
    solid: [body],
    inner: [P.rect(9.25, 13, 5.5, 4.5, 1), P.line(6.75, 11.25, 17.25, 11.25)],
    lines: [...shafts, ...heads],
    innerW: 1.4,
  });
}
{
  const fairway = "M5 21C5.5 15 9 13.5 12 12.5s4.5-2.5 4.5-4.5";
  const shape = H.union(H.bandD(fairway, 6), H.disc(16.5, 7.5, 4));
  const outline = P.d(toD(shape));
  const pole = P.line(16.5, 9, 16.5, 2.5);
  const flag = P.poly([[16.5, 2.5], [20.5, 4], [16.5, 5.5]], true);
  mk({
    name: "golf-course",
    tags: ["golf course", "links", "hole layout", "高尔夫球场", "球场"],
    solid: [outline],
    lines: [pole, flag],
    knock: (h) => h.union(h.band(pole, 4.5), h.area(flag), h.band(flag, 4.5)),
  });
}
{
  const center = "M6.5 21.5C6.5 15 17.5 9 17.5 2.5";
  const outline = P.d(toD(H.bandD(center, 7.5)));
  const path = new paper.Path(center);
  const stripes = [0.3, 0.5, 0.7].map((t) => {
    const off = path.length * t;
    const p = path.getPointAt(off);
    const n = path.getNormalAt(off).normalize(3.75);
    return P.line(p.x - n.x, p.y - n.y, p.x + n.x, p.y + n.y);
  });
  path.remove();
  mk({
    name: "golf-fairway",
    tags: ["fairway", "mowed grass", "球道"],
    solid: [outline],
    inner: stripes,
    innerW: 1.4,
  });
}
{
  const blob = P.d("M3.5 15.5c0-3 2.5-4.25 5.25-3.75s3.75 1 5.75-.25 6-.25 6 2.75-2 6.25-8.25 6.25S3.5 18.5 3.5 15.5Z");
  const pole = P.line(17, 10.5, 17, 3);
  const flag = P.poly([[17, 3], [21, 4.5], [17, 6]], true);
  mk({
    name: "golf-bunker",
    tags: ["bunker", "sand trap", "hazard", "沙坑", "障碍"],
    solid: [blob],
    inner: [P.dot(8, 16, 0.35), P.dot(12, 17.5, 0.35), P.dot(15.5, 15.25, 0.35)],
    lines: [pole, flag],
    knock: (h) => h.band(pole, 4),
    innerW: 2.2,
  });
}
{
  const tuft = (x, top) => [P.line(x, 20.5, x - 1.75, top + 1), P.line(x, 20.5, x, top), P.line(x, 20.5, x + 1.75, top + 1)];
  const blades = [...tuft(4.5, 15), ...tuft(12, 16.5), ...tuft(19.5, 15)];
  mk({
    name: "golf-rough",
    tags: ["rough", "long grass", "长草区", "深草"],
    solid: [P.circle(12, 10.5, 3.5)],
    lines: blades,
  });
}
{
  const body = P.d("M4.75 18H3v-5.5h13l4.5 2.5v3h-1.25");
  const mid = P.line(9.25, 18, 14.75, 18);
  const roof = [P.line(3.5, 4.5, 18.5, 4.5), P.line(5, 4.5, 5, 12.5), P.line(16, 4.5, 16, 12.5)];
  const seat = P.poly([[8, 12.5], [8, 9.5], [11.5, 9.5]]);
  mk({
    name: "golf-cart",
    tags: ["golf cart", "golf buggy", "高尔夫球车", "球车"],
    solid: [P.circle(7, 18.5, 2), P.circle(17, 18.5, 2)],
    lines: [body, mid, ...roof, seat],
    secondary: (h) => h.rrect(3, 12.5, 17.5, 5.5, 0.5),
  });
}
figure({
  name: "golf-swing",
  tags: ["golf swing", "swing", "golfer", "挥杆", "高尔夫球手"],
  head: [9.5, 5.5],
  limbs: [
    [[10, 8], [11, 13.5]],
    [[11, 13.5], [8.5, 20.5]],
    [[11, 13.5], [13.5, 20.5]],
    [[10.25, 9.5], [12.75, 13.25]],
  ],
  lines: [P.line(12.75, 13.25, 16.5, 19.75), P.d("M14.25 4.25a10 10 0 0 1 6.75 7.75")],
  top: [P.circle(19.5, 20, 1.5)],
});
{
  const tee = P.d(rpolyD([[3, 16], [8.5, 16], [6.4, 17.5], [6.25, 21], [5.25, 21], [5.1, 17.5]], 0.5));
  mk({
    name: "golf-drive",
    tags: ["drive", "tee shot", "long drive", "开球", "远距离击球"],
    solid: [tee, P.circle(17, 7.5, 3)],
    inner: [],
    lines: [P.line(7.5, 12, 12, 9.75), P.line(9.5, 15, 13.5, 13)],
    secondary: (h) => h.disc(17, 7.5, 3),
  });
}
{
  const ground = P.d("M2.5 18.5h13.75v2.5h4V18.5h1.25");
  mk({
    name: "golf-putt",
    tags: ["putt", "putting", "roll in", "推杆", "推球"],
    solid: [P.rect(3, 13.5, 5.5, 3, 1), P.circle(13.5, 14.75, 2.25)],
    lines: [ground, P.line(8, 2.5, 6.5, 13.5), P.line(9.75, 13.75, 10.25, 13.75), P.line(9.75, 15.75, 10.25, 15.75)],
    secondary: (h) => h.disc(13.5, 14.75, 2.25),
  });
}
{
  const flag = P.poly([[19.5, 4], [15.5, 5.5], [19.5, 7]], true);
  mk({
    name: "golf-chip",
    tags: ["chip", "chip shot", "pitch", "切球", "短切"],
    solid: [P.circle(14.5, 18, 2.25)],
    lines: [P.line(2.5, 20.75, 21.5, 20.75), P.line(19.5, 4, 19.5, 20.75), flag, P.d("M3.5 18.5C5.5 9.5 10.5 8.5 13 14.75")],
    secondary: (h) => h.disc(14.5, 18, 2.25),
  });
}
withGlyph(golfBall, "equal", { name: "golf-par", tags: ["par", "even par", "标准杆", "平标准杆"] });
mk({
  name: "golf-birdie",
  tags: ["birdie", "one under par", "小鸟球", "低于标准杆一杆"],
  solid: [P.circle(12, 12, 4.5)],
  inner: golfDimples(12, 12, 4.5).slice(0, 3),
  lines: [P.circle(12, 12, 9.25)],
  innerW: 1.5,
  secondary: (h) => h.disc(12, 12, 9.25),
});
mk({
  name: "golf-eagle",
  tags: ["eagle", "two under par", "老鹰球", "低于标准杆两杆"],
  solid: [P.circle(12, 12, 3)],
  lines: [P.circle(12, 12, 9.25), P.circle(12, 12, 6.25)],
  secondary: (h) => h.disc(12, 12, 9.25),
});
mk({
  name: "golf-bogey",
  tags: ["bogey", "one over par", "柏忌", "高于标准杆一杆"],
  solid: [P.circle(12, 12, 4.5)],
  inner: golfDimples(12, 12, 4.5).slice(0, 3),
  lines: [P.rect(3, 3, 18, 18, 2.5)],
  innerW: 1.5,
  secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
});
{
  const card = P.rect(3.5, 2.5, 17, 19, 2);
  mk({
    name: "golf-scorecard",
    tags: ["scorecard", "score card", "strokes", "记分卡", "成绩卡"],
    solid: [card],
    inner: [
      P.line(3.5, 9, 20.5, 9),
      P.line(3.5, 13.25, 20.5, 13.25),
      P.line(3.5, 17.5, 20.5, 17.5),
      P.line(10, 9, 10, 21.5),
      P.line(15, 9, 15, 21.5),
      P.line(7, 7.25, 7, 4.25),
      P.poly([[7, 4.25], [9.75, 5.25], [7, 6.25]], true),
      P.line(12.5, 5.75, 17.5, 5.75),
    ],
    innerW: 1.3,
  });
}

// =====================================================================
// §12 Hockey (field hockey)
// =====================================================================
const STICK = "M18 2.5 9.25 16.5c-1.25 2-3 3.5-5 3.25-1.25-.15-1.6-1.4-.6-2.25";
const stickParts = (d = STICK) => ({
  stroke: [P.d(d)],
  fill: (h) => h.union(h.bandD(d, 2.75), h.band(P.line(18, 2.5, 16.25, 5.25), 3.75)),
});
{
  const st = stickParts();
  add({ name: "hockey-stick", tags: ["hockey stick", "field hockey stick", "曲棍球杆", "球杆"], stroke: st.stroke, fill: st.fill, secondary: (h) => h.rrect(3, 15, 9, 6, 3) });
  add({
    name: "hockey",
    tags: ["hockey", "field hockey", "stick and ball", "曲棍球", "曲棍球运动"],
    stroke: [...st.stroke, P.circle(14.5, 19, 2.25)],
    fill: (h) => h.union(st.fill(h), h.disc(14.5, 19, 3.35)),
    secondary: (h) => h.disc(14.5, 19, 2.25),
  });
}
{
  const front = P.poly([[3, 20.5], [3, 5.5], [21, 5.5], [21, 20.5]]);
  const back = P.poly([[6, 8.5], [18, 8.5], [18, 17.5], [6, 17.5]], true);
  const links = [P.line(3, 5.5, 6, 8.5), P.line(21, 5.5, 18, 8.5), P.line(3, 20.5, 6, 17.5), P.line(21, 20.5, 18, 17.5)];
  const mesh = [P.line(10, 8.5, 10, 17.5), P.line(14, 8.5, 14, 17.5), P.line(6, 13, 18, 13)];
  mk({
    name: "hockey-goal",
    tags: ["goal", "hockey goal", "net", "球门", "曲棍球门"],
    lines: [front, back, ...links, ...mesh],
    lineW: 2.5,
    secondary: (h) => h.rrect(6, 8.5, 12, 9, 0.5),
  });
}
mk({
  name: "hockey-field",
  tags: ["hockey pitch", "hockey field", "shooting circle", "曲棍球场", "球场"],
  solid: [P.rect(2.5, 4.5, 19, 15, 1.5)],
  inner: [P.line(12, 4.5, 12, 19.5), P.d("M2.5 7.5a4.5 4.5 0 0 1 0 9"), P.d("M21.5 7.5a4.5 4.5 0 0 0 0 9")],
  innerW: 1.4,
});
figure({
  name: "hockey-player",
  tags: ["hockey player", "field hockey player", "曲棍球运动员", "球员"],
  head: [8, 4.5],
  limbs: [
    [[8.75, 7], [11.5, 12.5]],
    [[11.5, 12.5], [9.5, 16.5], [10, 20.5]],
    [[11.5, 12.5], [15, 16], [15, 20.5]],
    [[9.5, 8.5], [13.5, 10.5]],
    [[9.5, 8.5], [12, 13]],
  ],
  lines: [P.d("M12 7.5l6.5 11.75c.6 1.1 1.75 1.5 2.75.75")],
});
figure({
  name: "hockey-goalkeeper",
  tags: ["goalkeeper", "goalie", "keeper", "守门员", "门将"],
  head: [12, 7],
  limbs: [
    [[12, 9.5], [12, 14]],
    [[12, 14], [8, 21]],
    [[12, 14], [16, 21]],
    [[12, 11], [7.5, 13.5]],
    [[12, 11], [16.5, 13.5]],
  ],
  lines: [P.poly([[2.5, 21.5], [2.5, 2.5], [21.5, 2.5], [21.5, 21.5]])],
});
{
  const d = "M9 2.5 6.25 15c-.4 1.9-1.5 3.25-3 3.25";
  mk({
    name: "hockey-shot",
    tags: ["shot", "hit", "shoot", "射门", "击球"],
    solid: [P.circle(18.5, 15.5, 2.5)],
    lines: [P.d(d), P.line(10, 12.5, 14.5, 12.5), P.line(9.5, 15.5, 14.5, 15.5), P.line(10, 18.5, 14.5, 18.5)],
  });
}
{
  const d = "M5 2.5V16.5a2.5 2.5 0 0 0 5 0";
  const arrow = [P.d("M14.5 16C17 13.5 19 11 20 7"), P.poly([[17.5, 8], [20, 7], [21, 9.5]])];
  mk({
    name: "hockey-pass",
    tags: ["pass", "push pass", "传球"],
    solid: [P.circle(12.75, 18.5, 2)],
    lines: [P.d(d), ...arrow],
  });
}
{
  const L = "M3.5 2.5 10.5 16.5c.7 1.4 1.9 2 3 1.5";
  const R = "M20.5 2.5 13.5 16.5c-.7 1.4-1.9 2-3 1.5";
  mk({
    name: "hockey-tackle",
    tags: ["tackle", "challenge", "steal ball", "抢断", "铲球"],
    solid: [P.circle(12, 20.25, 1.75)],
    lines: [P.d(L), P.d(R)],
    knock: undefined,
  });
}
{
  const goal = P.poly([[4.5, 12], [4.5, 3.5], [19.5, 3.5], [19.5, 12]]);
  const mesh = [P.line(9.5, 3.5, 9.5, 12), P.line(14.5, 3.5, 14.5, 12), P.line(4.5, 7.75, 19.5, 7.75)];
  mk({
    name: "hockey-penalty",
    tags: ["penalty", "penalty stroke", "penalty spot", "点球", "判罚"],
    solid: [P.circle(12, 18.5, 2.5)],
    lines: [goal, ...mesh, P.line(2.5, 12, 21.5, 12)],
    lineW: 2.5,
  });
}

const ALIASES = {
  baseball: ["baseball-ball", "softball", "softball-ball"],
  "baseball-bat": ["softball-bat"],
  "baseball-glove": ["softball-glove"],
  "baseball-field": ["softball-field"],
  "baseball-base": ["softball-base"],
  "baseball-home-run": ["softball-home-run"],
  "baseball-catch": ["softball-catch"],
  "baseball-batter": ["softball-batter"],
  "baseball-umpire": ["softball-umpire"],
  "baseball-pitch": ["baseball-throw"],
  "softball-underhand-pitch": ["softball-pitch"],
  "baseball-steal-base": ["softball-runner"],
  volleyball: ["volleyball-ball"],
  "volleyball-dig": ["volleyball-receive", "volleyball-pass"],
  "volleyball-set": ["volleyball-setter"],
  "volleyball-spike": ["volleyball-attacker"],
  "volleyball-net": ["badminton-net"],
  "volleyball-referee": ["tennis-chair-umpire"],
  "tennis-rally": ["table-tennis-rally"],
  golf: ["golf-flag", "golf-green"],
  "golf-iron": ["golf-club"],
  hockey: ["hockey-ball"],
};

module.exports = { defs, aliases: ALIASES };
