// Set 113: Sports — Martial Arts, Fencing, Wrestling, Athletics, Running, Walking, Cycling,
// Swimming, Diving, Water Polo (sports-icon-library §25–§34).
// Athletes share one pictogram language: a round head (r 2) plus stick limbs, solid in fill.
// Water is always the same wave line. Synonyms and look-alike events are aliases.
const path = require("node:path");
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");

const SPORTS = ["sports"];
const stopwatch = require(path.resolve(__dirname, "63-time-task.cjs")).defs.find((d) => d.name === "stopwatch");

const defs = [];
/** Sports icons never inherit a base's categories or aliases. */
const add = (def) => {
  const { aliases: _aliases, ...rest } = def;
  const full = { ...rest, categories: SPORTS };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 2.75) => h.union(prims.map((p) => h.band(p, w)));
const pl = (pts, closed = false) => P.poly(pts, closed);
const isClosed = (p) => p.t === "circle" || p.t === "rect" || (p.t === "poly" && p.closed) || (p.t === "d" && /z\s*$/i.test(p.d));

/** Solid silhouette of a closed primitive, grown by half a stroke. */
function solidOf(h, p) {
  switch (p.t) {
    case "circle":
      return h.disc(p.cx, p.cy, p.r + 0.9);
    case "rect":
      return h.rrect(p.x - 0.9, p.y - 0.9, p.w + 1.8, p.h + 1.8, p.r + 0.9);
    case "dot":
      return h.disc(p.x, p.y, p.r + 1.375);
    default:
      return h.union(h.area(p), h.band(p, 1.8));
  }
}
function areaOf(h, p) {
  if (p.t === "circle") return h.disc(p.cx, p.cy, p.r);
  if (p.t === "rect") return h.rrect(p.x, p.y, p.w, p.h, p.r);
  return h.area(p);
}

/**
 * Generic def builder.
 *  solid: closed prims drawn solid in fill (heads, bodies)
 *  lines: open prims banded at 2.75 in fill (limbs, rails)
 *  inner: detail prims knocked out of the fill at `knock` width
 *  sec:   duotone surface (defaults to the closed solids' areas)
 */
function make({ name, tags, solid = [], lines = [], inner = [], knock = 1.5, lineW = 2.75, extraFill, sec, stroke }) {
  return add({
    name,
    tags,
    stroke: stroke ?? [...solid, ...lines, ...inner],
    fill: (h) => {
      const parts = [...solid.map((p) => solidOf(h, p)), ...lines.map((p) => h.band(p, p.t === "dot" ? 2.75 : lineW))];
      if (extraFill) parts.push(extraFill(h));
      const f = h.union(parts);
      return inner.length ? h.sub(f, bands(h, inner, knock)) : f;
    },
    secondary:
      sec ??
      ((h) => {
        const closed = solid.filter(isClosed);
        if (!closed.length) throw new Error(`${name}: needs sec`);
        return h.union(closed.map((p) => areaOf(h, p)));
      }),
  });
}

/** Athlete pictogram: head circle + limb polylines. */
const head = (x, y, r = 2) => P.circle(x, y, r);
const limbs = (...ls) => ls.map((l) => (Array.isArray(l) ? pl(l) : l));

/** Water line: a sine-ish wave from x1 to x2 made of n half-waves. */
function waveD(y, x1 = 2.5, x2 = 21.5, n = 6, a = 1.1) {
  const w = (x2 - x1) / n;
  let d = `M${x1} ${y}`;
  for (let i = 0; i < n; i++) {
    const s = i % 2 ? a : -a;
    d += `c${(w / 3).toFixed(3)} ${s} ${((2 * w) / 3).toFixed(3)} ${s} ${w.toFixed(3)} 0`;
  }
  return P.d(d);
}
const ellipseD = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
/** Rotated ellipse / rect path data (paper does the math). */
function rotEllipseD(cx, cy, rx, ry, deg) {
  const e = new H.paper.Path.Ellipse({ center: [cx, cy], radius: [rx, ry] });
  e.rotate(deg, H.pt(cx, cy));
  const d = e.getPathData(null, 2);
  e.remove();
  return d;
}
function rotRectD(cx, cy, w, hh, r, deg) {
  const rr = new H.paper.Path.Rectangle({ point: [cx - w / 2, cy - hh / 2], size: [w, hh], radius: r });
  rr.rotate(deg, H.pt(cx, cy));
  const d = rr.getPathData(null, 2);
  rr.remove();
  return d;
}

/** Corner glyphs not in lib BADGES, drawn around (18, 18). */
const GLYPHS = {
  bolt: [P.d(rpolyD([[18.75, 14.25], [15.25, 18.75], [18, 18.75], [17.25, 21.75], [20.75, 17.25], [18, 17.25]], 0.3))],
  wrench: [P.line(15, 21, 18.5, 17.5), P.d("M18.5 17.5a2.4 2.4 0 1 1 2.95-1.25l-1.3-1.3-1.2 1.2 1.3 1.3a2.4 2.4 0 0 1-1.75.05Z")],
};
function withGlyph(def, glyphName, overrides) {
  const glyph = GLYPHS[glyphName];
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

// =====================================================================
// §25 Martial Arts
// =====================================================================

// side kick: standing leg, the other straight out at head height
make({
  name: "martial-arts-kick",
  tags: ["kick", "side kick", "martial arts", "taekwondo", "踢腿", "侧踢", "武术", "跆拳道"],
  solid: [head(6.5, 5)],
  lines: limbs([[7.4, 8.1], [9.5, 13]], [[9.5, 13], [7.5, 21]], [[9.5, 13], [21, 9.5]], [[8.1, 9.7], [4.5, 11.5], [3.5, 9]], [[8.1, 9.7], [11, 8.5], [12, 5.5]]),
});

// straight punch: arm fully extended, the other chambered at the hip
make({
  name: "martial-arts-punch",
  tags: ["punch", "strike", "karate", "fist", "出拳", "拳击", "空手道"],
  solid: [head(7.5, 4.5), P.circle(19.75, 9.5, 1.25)],
  lines: limbs([[8, 7.9], [8.75, 14]], [[8.75, 14], [5, 17.5], [3.5, 21]], [[8.75, 14], [12.5, 17], [13.5, 21]], [[8.2, 9.5], [17.5, 9.5]], [[8.2, 9.5], [5, 11.25], [6, 13.5]]),
});

// kung fu: front view, horse stance, open palm pushed out
make({
  name: "kung-fu",
  tags: ["kung fu", "wushu", "chinese martial arts", "horse stance", "功夫", "武术", "马步"],
  solid: [head(12, 4)],
  lines: limbs(
    [[12, 7.5], [12, 13.5]],
    [[12, 13.5], [7, 15], [6, 20.5]],
    [[12, 13.5], [17, 15], [18, 20.5]],
    [[12, 9], [18.5, 9]],
    [[18.5, 6.75], [18.5, 10.25]],
    [[12, 9], [7.5, 10.5], [8.25, 12.75]],
  ),
});

// muay thai / kickboxing: knee strike behind a gloved guard
make({
  name: "muay-thai",
  tags: ["muay thai", "kickboxing", "knee strike", "thai boxing", "泰拳", "踢拳", "膝击"],
  solid: [head(8.5, 4.5), P.circle(14, 5.75, 1.5)],
  lines: limbs([[8.9, 8], [9, 13.5]], [[9, 13.5], [8.5, 21]], [[9, 13.5], [15, 12], [14.5, 18]], [[9, 9.5], [12.5, 9.75], [13.6, 7.6]], [[9, 9.5], [5.75, 11], [4.75, 8.5]]),
});

// bow: legs straight, upper body tipped forward, arms at the sides
make({
  name: "martial-arts-bow",
  tags: ["bow", "rei", "salute", "respect", "dojo", "鞠躬", "行礼", "礼仪"],
  solid: [head(17.25, 4.5)],
  lines: limbs([[10, 21], [10, 12.5]], [[10, 12.5], [15.25, 6.75]], [[14.25, 7.75], [15, 13.5]]),
});

// belt: square knot with two tails
{
  const knot = P.rect(10, 6, 4, 7, 1.25);
  const bandL = P.d("M10 7.5H4.25a1.75 1.75 0 0 0-1.75 1.75v.5a1.75 1.75 0 0 0 1.75 1.75H10");
  const bandR = P.d("M14 7.5h5.75a1.75 1.75 0 0 1 1.75 1.75v.5a1.75 1.75 0 0 1-1.75 1.75H14");
  const tailL = [[10.5, 13], [7.75, 20], [10.25, 20.75], [12, 13]];
  const tailR = [[13.5, 13], [16.25, 20], [13.75, 20.75], [12, 13]];
  add({
    name: "martial-arts-belt",
    tags: ["belt", "black belt", "rank", "grade", "dan", "腰带", "黑带", "段位"],
    stroke: [knot, bandL, bandR, pl(tailL), pl(tailR)],
    fill: (h) =>
      h.sub(
        h.union(
          h.rrect(9.1, 5.1, 5.8, 8.8, 2),
          h.rrect(1.6, 6.6, 20.8, 6.3, 2.6),
          h.union(h.area(pl(tailL, true)), h.band(pl(tailL, true), 1.8)),
          h.union(h.area(pl(tailR, true)), h.band(pl(tailR, true), 1.8)),
        ),
        bands(h, [P.line(8.6, 7.3, 8.6, 11.7), P.line(15.4, 7.3, 15.4, 11.7), P.line(9.2, 14.5, 14.8, 14.5)], 1),
        h.band(P.line(12, 15.5, 12, 22), 1),
      ),
    secondary: (h) => h.union(h.rrect(10, 6, 4, 7, 1.25), h.rrect(2.5, 7.5, 19, 4.25, 1.75)),
  });
}

// uniform (gi): long sleeves, crossed lapels, belt
{
  const body = [[8, 3], [2.5, 7], [4, 13.5], [6.5, 12.75], [6.5, 21], [17.5, 21], [17.5, 12.75], [20, 13.5], [21.5, 7], [16, 3]];
  const lapels = [pl([[8, 3], [14.5, 12.5]]), pl([[16, 3], [12.25, 9.25]])];
  const belt = [P.line(6.5, 15, 17.5, 15)];
  make({
    name: "martial-arts-uniform",
    tags: ["gi", "dobok", "uniform", "judo", "jiu-jitsu", "道服", "柔道服", "武术服"],
    solid: [P.d(rpolyD(body, 1))],
    inner: [...lapels, ...belt, P.line(11, 15, 10, 18.5), P.line(13, 15, 14, 18.5)],
  });
}

// =====================================================================
// §26 Fencing
// =====================================================================

/** A fencing blade from the guard at (gx, gy) running up-right at 45°. */
const FOIL_TIP = [20.5, 3.5];
make({
  name: "fencing-foil",
  tags: ["foil", "fencing sword", "blade", "花剑", "击剑", "剑"],
  lines: [pl([[8.5, 15.5], FOIL_TIP]), P.d("M6.6 13.6Q6.6 17.4 10.4 17.4"), pl([[8.5, 15.5], [4, 20]]), P.dot(3.6, 20.4, 0.6)],
  sec: (h) => h.areaD("M6.6 13.6Q6.6 17.4 10.4 17.4Z"),
});
{
  const bowl = "M6.4 12.4Q3.3 20.7 11.6 17.6Z";
  make({
    name: "fencing-epee",
    tags: ["epee", "épée", "fencing sword", "重剑", "击剑"],
    solid: [P.d(bowl)],
    lines: [pl([[9, 15], [21, 3]]), pl([[6.9, 17.1], [3.5, 20.5]])],
  });
}
make({
  name: "fencing-sabre",
  tags: ["sabre", "saber", "fencing sword", "佩剑", "击剑", "军刀"],
  lines: [P.d("M9 15C13.5 10.5 17.5 6.25 21 3"), pl([[7.6, 13.6], [10.6, 16.6]]), pl([[9, 15], [4.5, 19.5]]), P.d("M10.6 16.6C10 20 7.5 21.5 4.5 19.5")],
  sec: (h) => h.areaD("M9 15L4.5 19.5C7.5 21.5 10 20 10.6 16.6Z"),
});

// crossed foils
{
  const foil = (gx, gy, tx, ty, hx, hy, u) => [pl([[gx, gy], [tx, ty]]), pl([[gx - u[0], gy - u[1]], [gx + u[0], gy + u[1]]]), pl([[gx, gy], [hx, hy]])];
  make({
    name: "fencing",
    tags: ["fencing", "crossed swords", "parry", "duel", "击剑", "格挡", "对决"],
    lines: [...foil(7, 17, 20.5, 3.5, 3.5, 20.5, [1.8, 1.8]), ...foil(17, 17, 3.5, 3.5, 20.5, 20.5, [1.8, -1.8])],
    sec: (h) => h.disc(12, 12, 3),
  });
}

make({
  name: "fencing-lunge",
  tags: ["lunge", "attack", "fencer", "弓步", "冲刺", "击剑运动员"],
  solid: [head(8.5, 5)],
  lines: limbs([[8.6, 8.5], [9, 14]], [[9, 14], [14, 14.5], [14.5, 20.5]], [[9, 14], [3.5, 20.5]], [[8.8, 10], [12.5, 10]], [[12.5, 10], [21.5, 8.5]], [[12.4, 8.4], [12.6, 11.6]], [[8.8, 10], [5.75, 9.5], [4.75, 6.5]]),
});

{
  const mask = "M12 2.5c3.6 0 6 2.4 6 5.75v4.5c0 3.4-2.6 5.75-6 5.75s-6-2.35-6-5.75v-4.5C6 4.9 8.4 2.5 12 2.5Z";
  const mesh = [P.line(10, 5.5, 10, 16), P.line(14, 5.5, 14, 16), P.line(7.5, 8.5, 16.5, 8.5), P.line(7.5, 12.5, 16.5, 12.5)];
  const bib = pl([[7.6, 16.8], [4.5, 21], [19.5, 21], [16.4, 16.8]]);
  make({
    name: "fencing-mask",
    tags: ["fencing mask", "mesh mask", "headgear", "击剑面罩", "护面"],
    solid: [P.d(mask)],
    lines: [bib],
    inner: mesh,
    extraFill: (h) => h.union(h.area(pl([[7.6, 16.8], [4.5, 21], [19.5, 21], [16.4, 16.8]], true)), h.band(bib, 2.75)),
    sec: (h) => h.areaD(mask),
  });
}

{
  const body = [[9.5, 4.5], [3, 7.5], [4, 13.5], [6.5, 12.75], [6.5, 21], [17.5, 21], [17.5, 12.75], [20, 13.5], [21, 7.5], [14.5, 4.5]];
  make({
    name: "fencing-jacket",
    tags: ["fencing jacket", "lame", "fencing uniform", "击剑服", "击剑上衣"],
    solid: [P.d(rpolyD(body, 1)), P.rect(9.5, 2, 5, 2.5, 0.75)],
    inner: [P.poly([[14.5, 4.5], [15.25, 9], [15.25, 21]])],
    sec: (h) => h.areaD(rpolyD(body, 1)),
  });
}

// strip (piste) in perspective with centre and on-guard lines
{
  const piste = [[6.5, 6], [17.5, 6], [21.5, 18], [2.5, 18]];
  make({
    name: "fencing-strip",
    tags: ["piste", "fencing strip", "fencing court", "剑道", "击剑场", "比赛台"],
    solid: [P.d(rpolyD(piste, 1))],
    inner: [P.line(12, 6, 12, 18), P.line(9.5, 6, 8, 18), P.line(14.5, 6, 16, 18)],
  });
}

make({
  name: "fencing-score",
  tags: ["scoring box", "fencing score", "touch light", "hit", "计分器", "得分", "亮灯"],
  solid: [P.rect(2.5, 5, 19, 14, 2.5)],
  inner: [P.circle(8, 10, 2), P.circle(16, 10, 2), P.line(7, 15.5, 17, 15.5)],
});

// =====================================================================
// §27 Wrestling
// =====================================================================

make({
  name: "wrestling-grapple",
  tags: ["wrestling", "grapple", "clinch", "jiu-jitsu", "摔跤", "缠斗", "抱摔"],
  solid: [head(8.5, 5), head(15.5, 5)],
  lines: limbs([[8.8, 8.5], [7, 14]], [[15.2, 8.5], [17, 14]], [[7, 14], [4, 21]], [[7, 14], [8.5, 21]], [[17, 14], [20, 21]], [[17, 14], [15.5, 21]], [[8.3, 10], [12, 12.25], [15.7, 10]]),
});

make({
  name: "wrestling-mat",
  tags: ["wrestling mat", "mat", "circle", "摔跤垫", "比赛垫"],
  solid: [P.rect(2.5, 2.5, 19, 19, 3)],
  inner: [P.circle(12, 12, 6.5), P.dot(12, 12, 0.6)],
  knock: 1.5,
});

make({
  name: "wrestling-throw",
  tags: ["throw", "takedown", "hip toss", "摔投", "过肩摔", "抱摔"],
  solid: [head(7.5, 9)],
  lines: [
    ...limbs([[7.6, 12.5], [8, 16.5]], [[8, 16.5], [5.5, 21]], [[8, 16.5], [10.5, 21]], [[7.7, 13.5], [11, 11.5]], [[7.7, 13.5], [4.5, 15]]),
    P.d("M3.5 6.5C6 2.5 14 1.5 19 8"),
    pl([[16.5, 8.5], [19.5, 8.5], [19.5, 5.25]]),
  ],
});

make({
  name: "wrestling-pin",
  tags: ["pin", "fall", "hold down", "压制", "压肩", "摔跤"],
  solid: [head(4.5, 16.5), head(10, 5)],
  lines: limbs([[2.5, 20.5], [21.5, 20.5]], [[7, 17], [20, 17]], [[10.8, 8.4], [15.5, 11.5]], [[11.4, 9.5], [9.5, 15]], [[15.5, 11.5], [18.5, 15]]),
});

make({
  name: "wrestling-referee",
  tags: ["referee", "official", "judge", "signal", "裁判", "判罚", "手势"],
  solid: [head(12, 4.5)],
  lines: limbs([[12, 8], [12, 14.5]], [[12, 14.5], [9.5, 21]], [[12, 14.5], [14.5, 21]], [[12, 9.5], [17.5, 4]], [[12, 9.5], [5.5, 9.5]]),
});

// =====================================================================
// §28 Athletics
// =====================================================================

make({
  name: "hurdles",
  tags: ["hurdles", "athletics", "track and field", "hurdler", "跨栏", "田径", "田径赛"],
  solid: [head(9.5, 3.75)],
  lines: limbs(
    [[9.2, 7.25], [8, 12]],
    [[8, 12], [17, 11.5]],
    [[8, 12], [4.25, 14.25], [2.75, 11]],
    [[9, 8.5], [14, 8]],
    [[9, 8.5], [6, 9.5], [4.75, 7.25]],
    [[11, 15.5], [21, 15.5]],
    [[13, 15.5], [13, 21]],
    [[19, 15.5], [19, 21]],
  ),
  sec: (h) => h.disc(9.5, 3.75, 2),
});

{
  const baton = rotRectD(13.5, 10.5, 13, 4.5, 2.25, -45);
  make({
    name: "relay-baton",
    tags: ["relay baton", "relay", "baton", "handoff", "接力棒", "接力", "交接棒"],
    solid: [P.d(baton)],
    lines: [P.line(2.75, 17.25, 5, 15), P.line(6.75, 21.25, 9, 19)],
  });
}

make({
  name: "starting-block",
  tags: ["starting block", "blocks", "start", "起跑器", "起跑"],
  solid: [P.d(rpolyD([[4.5, 18.5], [9.75, 11], [9.75, 18.5]], 0.75)), P.d(rpolyD([[12.5, 18.5], [17.75, 11], [17.75, 18.5]], 0.75))],
  lines: [P.line(2.5, 20.5, 21.5, 20.5)],
});

make({
  name: "running-start",
  tags: ["crouch start", "on your marks", "set", "start", "蹲踞式起跑", "起跑", "预备"],
  solid: [head(18.25, 14.5)],
  lines: limbs([[9.5, 11.5], [15.75, 14]], [[15.75, 14], [16.5, 20.5]], [[9.5, 11.5], [12.5, 16], [10.5, 20.5]], [[9.5, 11.5], [6, 16.5], [3, 20.5]]),
});

make({
  name: "long-jump",
  tags: ["long jump", "jump", "sand pit", "跳远", "沙坑"],
  solid: [head(9.5, 4.5)],
  lines: limbs([[9.6, 8], [11, 13]], [[11, 13], [19.5, 14]], [[10, 9.5], [16, 10]], P.d("M4 20.5c2.5-1.75 13.5-1.75 16 0"), P.dot(2.75, 13), P.dot(3.75, 9.5), P.dot(5.5, 6.75)),
});

make({
  name: "triple-jump",
  tags: ["triple jump", "hop step jump", "三级跳", "三级跳远"],
  lines: [P.d("M2.5 19q2.25-5 4.5 0"), P.d("M7 19q3-7.5 6 0"), P.d("M13 19q3.75-10 7.5 0"), P.line(2.5, 21, 21.5, 21)],
  sec: (h) => h.areaD("M13 19q3.75-10 7.5 0Z"),
});

make({
  name: "high-jump",
  tags: ["high jump", "fosbury flop", "bar", "跳高", "背越式"],
  solid: [head(17.75, 9.75, 1.8)],
  lines: limbs([[3, 11], [3, 21]], [[21, 11], [21, 21]], [[3, 13.5], [21, 13.5]], P.d("M16.25 7.75C14.75 5 11.5 4.25 9 5.5"), [[9, 5.5], [5.75, 6.5], [5, 9.75]], [[15.75, 7.25], [14, 10.25]]),
});

make({
  name: "pole-vault",
  tags: ["pole vault", "vault", "pole", "撑竿跳", "撑杆跳高"],
  solid: [head(14, 12.25, 1.8)],
  lines: limbs(P.d("M3.5 21C8.5 17 11 11.5 11 5"), [[11, 5.5], [15, 9]], [[15, 9], [17.75, 5.25]], [[17.75, 5.25], [18.5, 2.5]], [[17.75, 5.25], [21, 4]]),
});

make({
  name: "shot-put",
  tags: ["shot put", "shot", "throw", "铅球", "推铅球"],
  solid: [head(9, 5), P.circle(15.5, 6, 1.75)],
  lines: limbs([[9.2, 8.5], [10, 14]], [[10, 14], [6, 21]], [[10, 14], [14, 17], [14.5, 21]], [[9.4, 9.75], [13, 10.5], [14.5, 8.5]], [[9.4, 9.75], [5.5, 9]]),
});

{
  const disc = rotEllipseD(13, 11.5, 7.5, 3.75, -25);
  const hub = rotEllipseD(13, 11.5, 2.25, 1.1, -25);
  make({
    name: "discus",
    tags: ["discus", "discus throw", "铁饼", "掷铁饼"],
    solid: [P.d(disc)],
    lines: [P.line(2.5, 19, 6.5, 17.25), P.line(5.5, 21, 9.5, 19.25)],
    inner: [P.d(hub)],
  });
}

make({
  name: "javelin",
  tags: ["javelin", "spear", "javelin throw", "标枪", "掷标枪"],
  lines: [P.line(4, 20, 21, 3), P.line(10, 12.5, 11.5, 14), P.line(12.5, 10, 14, 11.5), P.line(2.75, 16.75, 4.75, 14.75), P.line(7.25, 21.25, 9.25, 19.25)],
  sec: (h) => h.band(P.line(10.5, 13.5, 13.5, 10.5), 3.5),
});

{
  const handle = rpolyD([[7.75, 7.75], [3, 5.25], [5.25, 3]], 0.75);
  make({
    name: "hammer-throw",
    tags: ["hammer throw", "hammer", "链球", "掷链球"],
    solid: [P.circle(16, 16, 4)],
    lines: [P.line(8, 8, 13.2, 13.2), P.d(handle)],
    sec: (h) => h.disc(16, 16, 4),
  });
}

make({
  name: "photo-finish",
  tags: ["photo finish", "finish camera", "close finish", "终点摄影", "冲线判定"],
  lines: [
    ...limbs([[2.5, 6.5], [2.5, 3.5], [5.5, 3.5]], [[18.5, 3.5], [21.5, 3.5], [21.5, 6.5]], [[2.5, 17.5], [2.5, 20.5], [5.5, 20.5]], [[18.5, 20.5], [21.5, 20.5], [21.5, 17.5]]),
    P.circle(12, 12, 3.5),
    P.line(12, 3.5, 12, 6.5),
    P.line(12, 17.5, 12, 20.5),
  ],
  sec: (h) => h.disc(12, 12, 3.5),
});

// =====================================================================
// §29 Running / §30 Walking
// =====================================================================

const runner = make({
  name: "runner",
  tags: ["runner", "running", "jogging", "run", "跑步", "跑者", "慢跑"],
  solid: [head(15, 4.5)],
  lines: limbs([[14, 8], [11, 13.5]], [[11, 13.5], [14.5, 16], [17, 20]], [[11, 13.5], [9, 17.5], [4.5, 18.5]], [[13.3, 9.4], [16, 10.75], [18.5, 8.75]], [[13.3, 9.4], [9.75, 9.5], [7.5, 12]]),
});

make({
  name: "sprint-running",
  tags: ["sprint", "sprinter", "dash", "fast run", "冲刺", "短跑", "疾跑"],
  solid: [head(17.25, 5)],
  lines: limbs(
    [[15.75, 8.25], [12, 13]],
    [[12, 13], [16.5, 14.5], [17, 19.5]],
    [[12, 13], [9.75, 16.75], [6, 18]],
    [[15, 9.25], [17.75, 11.5], [20.5, 10]],
    [[15, 9.25], [11.5, 9], [9.75, 11]],
    [[3, 7], [8, 7]],
    [[2.5, 11], [6, 11]],
  ),
});

{
  const pins = [P.dot(7, 8), P.dot(17, 8), P.dot(7, 16), P.dot(17, 16)];
  make({
    name: "marathon",
    tags: ["marathon", "race bib", "long distance", "half marathon", "马拉松", "号码布", "长跑"],
    solid: [P.rect(3.5, 4.5, 17, 15, 2.5)],
    inner: [...pins, P.line(9.5, 10.5, 14.5, 10.5), P.line(9.5, 13.5, 14.5, 13.5)],
  });
}

make({
  name: "trail-running",
  tags: ["trail running", "trail", "mountain run", "越野跑", "山地跑", "越野"],
  solid: [P.d(rpolyD([[2.5, 20], [9, 7.5], [13, 13.5], [16, 9.5], [21.5, 20]], 1))],
  inner: [P.dot(13.5, 18.5), P.dot(11.25, 16.5), P.dot(13, 14.75)],
  knock: 1.6,
});

make({
  name: "treadmill-running",
  tags: ["treadmill", "running machine", "indoor run", "跑步机", "室内跑"],
  solid: [P.rect(2.5, 16.5, 17, 3.5, 1.75)],
  lines: [pl([[18.5, 16.5], [20, 7], [15.5, 6]]), P.line(4, 20, 3.5, 21.5)],
  inner: [P.dot(5, 18.25), P.dot(17, 18.25)],
  sec: (h) => h.rrect(2.5, 16.5, 17, 3.5, 1.75),
});

{
  const shoe = "M3 18.5V8.6c0-.8.65-1.3 1.4-1.05L8 8.6c.9 2 2.3 3 4 3.5l6.1 1.9c2.1.65 3.4 1.8 3.4 3.5v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z";
  make({
    name: "running-shoe",
    tags: ["running shoe", "sneaker", "trainer", "walking shoe", "跑鞋", "运动鞋", "健步鞋"],
    solid: [P.d(shoe)],
    inner: [P.line(3, 16, 21.5, 16), P.line(10.75, 12.25, 12, 10.75), P.line(13.75, 13.25, 15, 11.75)],
  });
  make({
    name: "cycling-shoes",
    tags: ["cycling shoes", "bike shoes", "cleats", "骑行鞋", "锁鞋"],
    solid: [P.d(shoe)],
    lines: [P.line(10.5, 21.5, 14.5, 21.5)],
    inner: [P.line(3, 16, 21.5, 16), P.line(7, 9.5, 9, 15.5), P.line(12.5, 12.5, 13.5, 15.5)],
  });
}

make({
  name: "running-finish",
  tags: ["finish", "finish tape", "win", "breaking the tape", "冲线", "撞线", "终点"],
  solid: [head(12, 4.5)],
  lines: limbs([[12, 8], [12, 14]], [[12, 9.5], [6.75, 6.75]], [[12, 9.5], [17.25, 6.75]], [[12, 14], [9.5, 21]], [[12, 14], [15, 17.5], [14.5, 21]], [[2.5, 10.5], [8.5, 12.5]], [[15.5, 12.5], [21.5, 10.5]]),
});

// lap: a loop around the track with a start/finish mark
{
  const loop = P.d("M10.5 6.5H17a5.5 5.5 0 0 1 0 11H7a5.5 5.5 0 0 1 0-11");
  make({
    name: "lap",
    tags: ["lap", "loop", "circuit", "lap count", "圈数", "一圈", "计圈"],
    lines: [loop, pl([[5.25, 4.25], [7.5, 6.5], [5.25, 8.75]]), P.line(12, 15, 12, 20)],
    sec: (h) => h.rrect(1.5, 6.5, 21, 11, 5.5),
  });
}

add(withBadge(stopwatch, "star", { name: "personal-best", tags: ["personal best", "PB", "record", "best time", "个人最佳", "最好成绩", "纪录"] }));

/** Shoe print: sole ellipse + heel ellipse. */
const footprint = (cx, cy) => [P.d(ellipseD(cx, cy, 2.25, 3.25)), P.d(ellipseD(cx, cy + 5.75, 1.75, 1.75))];
make({
  name: "step-count",
  tags: ["steps", "step count", "footprints", "步数", "脚印", "计步"],
  solid: [...footprint(8, 5.75), ...footprint(16, 10)],
});
make({
  name: "stride",
  tags: ["stride", "stride length", "step length", "步幅", "步长", "跨步"],
  solid: [...footprint(6.5, 4.75), ...footprint(17.5, 4.75)],
  lines: [P.line(4, 18.5, 20, 18.5), pl([[6.25, 16.25], [4, 18.5], [6.25, 20.75]]), pl([[17.75, 16.25], [20, 18.5], [17.75, 20.75]])],
});
make({
  name: "pedometer",
  tags: ["pedometer", "step counter", "fitness tracker", "计步器", "步数统计"],
  solid: [P.rect(5, 2.5, 14, 19, 4)],
  inner: [P.d(ellipseD(11, 8.5, 1.6, 2.4)), P.d(ellipseD(11, 13, 1.2, 1.2)), P.line(9, 17.5, 15, 17.5)],
  knock: 1.4,
});

make({
  name: "walking",
  tags: ["walking", "walker", "walk", "pedestrian", "步行", "走路", "健走"],
  solid: [head(12, 4)],
  lines: limbs([[12, 7.5], [11.5, 13.5]], [[11.5, 13.5], [14, 17], [15, 21]], [[11.5, 13.5], [10.5, 17.5], [8, 21]], [[11.9, 9], [14.5, 12.5]], [[11.9, 9], [9.5, 12.5]]),
});
make({
  name: "power-walking",
  tags: ["power walking", "race walk", "speed walking", "快走", "竞走", "健步走"],
  solid: [head(14, 4)],
  lines: limbs([[13.2, 7.5], [11, 13.5]], [[11, 13.5], [15.5, 20.5]], [[11, 13.5], [6.5, 20.5]], [[12.6, 9.2], [15.5, 10.5], [16.75, 7.75]], [[12.6, 9.2], [9.25, 10.5], [8, 13.25]]),
});

// =====================================================================
// §31 Cycling
// =====================================================================

/** Bicycle parts; wheels stay rings in fill so the frame reads. */
function bikeDef({ name, tags, wheels, frame, extra = [] }) {
  const all = [...wheels, ...frame, ...extra];
  return add({
    name,
    tags,
    stroke: all,
    fill: (h) => bands(h, all, 2.75),
    secondary: (h) => h.union(wheels.filter((w) => w.t === "circle").map((w) => h.disc(w.cx, w.cy, w.r))),
  });
}
const W = [P.circle(5.5, 16.5, 3.75), P.circle(18.5, 16.5, 3.75)];
const FRAME = [pl([[5.5, 16.5], [9.5, 10], [15.5, 10], [11.5, 16.5], [5.5, 16.5]]), P.line(11.5, 16.5, 9.5, 10), P.line(15.5, 10, 18.5, 16.5), P.line(9.5, 10, 8.75, 7.75), P.line(7.25, 7.75, 10.25, 7.75)];
const bicycle = bikeDef({
  name: "bicycle",
  tags: ["bicycle", "bike", "cycle", "folding bike", "自行车", "单车", "折叠车"],
  wheels: W,
  frame: [...FRAME, pl([[15.5, 10], [15, 7.5], [17.25, 7.5]])],
});
bikeDef({
  name: "road-bike",
  tags: ["road bike", "racing bike", "track bike", "drop bars", "公路车", "场地车", "赛车"],
  wheels: W,
  frame: [...FRAME, P.d("M15.5 10l.5-2.75h1.75a1.75 1.75 0 0 1 0 3.5h-.5")],
});
bikeDef({
  name: "mountain-bike",
  tags: ["mountain bike", "MTB", "off-road bike", "山地车", "越野车"],
  wheels: [P.circle(5.5, 16.5, 4), P.circle(18.5, 16.5, 4), P.dot(5.5, 16.5, 0.5), P.dot(18.5, 16.5, 0.5)],
  frame: [pl([[5.5, 16.5], [9, 11], [16, 9], [11.5, 16.5], [5.5, 16.5]]), P.line(11.5, 16.5, 9, 11), P.line(16, 9, 18.5, 16.5), P.line(9, 11, 8.25, 8.25), P.line(6.75, 8.25, 9.75, 8.25), pl([[16, 9], [15.5, 6.75]]), P.line(13.75, 6.75, 18.25, 6.75)],
});
bikeDef({
  name: "bmx",
  tags: ["BMX", "stunt bike", "freestyle bike", "小轮车", "特技车"],
  wheels: [P.circle(5.5, 18, 3), P.circle(18.5, 18, 3)],
  frame: [pl([[5.5, 18], [9.5, 13.5], [15.5, 12.5], [11.5, 18], [5.5, 18]]), P.line(15.5, 12.5, 18.5, 18), P.line(9.5, 13.5, 9, 12), P.line(7.5, 12, 10.5, 12), pl([[15.5, 12.5], [14.5, 6.5]]), P.line(12.5, 6.5, 16.5, 6.5), P.line(16.5, 6.5, 16.5, 8.5), P.line(12.5, 6.5, 12.5, 8.5)],
});
add(withGlyph(bicycle, "bolt", { name: "e-bike", tags: ["e-bike", "electric bike", "ebike", "电动自行车", "电助力车"] }));
add(withBadge(bicycle, "clock", { name: "time-trial", tags: ["time trial", "TT", "against the clock", "计时赛", "个人计时"] }));
add(withGlyph(bicycle, "wrench", { name: "bike-repair", tags: ["bike repair", "bike service", "bike maintenance", "自行车维修", "修车"] }));

// cyclist on a bike
{
  const wheels = [P.circle(5.5, 17, 3.5), P.circle(18.5, 17, 3.5)];
  const frame = [pl([[5.5, 17], [11.5, 17], [15.5, 11.5], [18.5, 17]]), P.line(11.5, 17, 9.25, 11)];
  const rider = limbs([[9.25, 11], [14.25, 7.5]], [[13.75, 8], [16.25, 11.25]], [[9.25, 11], [13, 13], [11.5, 17]]);
  const riderHead = head(16.25, 5.25, 1.8);
  const cyc = (name, tags, extra = []) =>
    add({
      name,
      tags,
      stroke: [...wheels, ...frame, riderHead, ...rider, ...extra],
      fill: (h) => h.union(bands(h, [...wheels, ...frame, ...rider, ...extra], 2.75), h.disc(16.25, 5.25, 2.7)),
      secondary: (h) => h.union(h.disc(5.5, 17, 3.5), h.disc(18.5, 17, 3.5)),
    });
  cyc("cycling", ["cycling", "cyclist", "bike ride", "骑行", "骑车", "自行车运动"]);
  cyc("cycling-sprint", ["cycling sprint", "sprint finish", "fast ride", "冲刺", "骑行冲刺"], [P.line(2.5, 7, 7, 7), P.line(2.5, 10.5, 5.5, 10.5)]);
}

// climb: a small bike riding up a slope
{
  const slope = P.line(2.5, 21, 21.5, 11.5);
  const bike = [P.circle(8, 15.25, 2.5), P.circle(16.25, 11.25, 2.5), pl([[8, 15.25], [11, 9.75], [16.25, 11.25]]), P.line(11, 9.75, 10.5, 8.25), P.line(14.5, 7, 16.25, 11.25)];
  make({
    name: "cycling-climb",
    tags: ["climb", "hill climb", "uphill", "gradient", "爬坡", "上坡", "坡度"],
    lines: [slope, ...bike, pl([[17, 3], [21, 3], [21, 7]]), P.line(21, 3, 17.75, 6.25)],
    sec: (h) => h.union(h.disc(8, 15.25, 2.5), h.disc(16.25, 11.25, 2.5)),
  });
}

// peloton: a pack of riders seen from above, moving right
{
  const rider = (x, y) => P.d(ellipseD(x, y, 2.25, 1.5));
  const pack = [rider(18.5, 12), rider(13.5, 8.5), rider(13.5, 15.5), rider(8.5, 5), rider(8.5, 12), rider(8.5, 19)];
  make({
    name: "peloton",
    tags: ["peloton", "pack", "cycling race", "bunch", "大集团", "骑行赛", "车队"],
    solid: pack,
    lines: [P.line(2.5, 9, 4, 9), P.line(2.5, 15, 4, 15)],
  });
}

make({
  name: "bike-helmet",
  tags: ["bike helmet", "cycling helmet", "helmet", "骑行头盔", "头盔"],
  solid: [P.d("M3.5 16c.3-5.5 4.5-9.5 10-9.5 4.2 0 7.5 2.9 7.5 7 0 1.4-1 2.5-2.4 2.5Z")],
  lines: [pl([[8, 16], [10.5, 20], [14, 16]])],
  inner: [P.line(8, 9.75, 10, 13), P.line(12.75, 8.25, 13.5, 13), P.line(17, 9, 16.75, 13)],
});

{
  const spokes = [0, 60, 120, 180, 240, 300].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.line(12 + 2.5 * Math.cos(r), 12 + 2.5 * Math.sin(r), 12 + 8 * Math.cos(r), 12 + 8 * Math.sin(r));
  });
  make({
    name: "bike-wheel",
    tags: ["bike wheel", "wheel", "rim", "spokes", "车轮", "轮毂"],
    lines: [P.circle(12, 12, 9), P.circle(12, 12, 1.5), ...spokes],
    sec: (h) => h.disc(12, 12, 9),
  });
}

make({
  name: "bike-pedal",
  tags: ["pedal", "crank", "bike pedal", "脚踏", "曲柄", "踏板"],
  solid: [P.circle(7, 7, 3), P.rect(11.5, 15, 10, 4.5, 1.5)],
  lines: [P.line(9.1, 9.1, 15.5, 15.5)],
  inner: [P.dot(7, 7, 0.4)],
});

{
  const link = (cx) => rotRectD(cx, 12, 9.5, 5, 2.5, 0);
  const prims = [P.d(link(7.25)), P.d(link(16.75))];
  const rollers = [P.dot(5, 12, 0.5), P.dot(19, 12, 0.5)];
  const rot = (p) => {
    const it = H.paper.PathItem.create(p.d);
    it.rotate(-45, H.C);
    const d = it.getPathData(null, 2);
    it.remove();
    return P.d(d);
  };
  const rp = (x, y) => {
    const a = (-45 * Math.PI) / 180;
    return [12 + (x - 12) * Math.cos(a) - (y - 12) * Math.sin(a), 12 + (x - 12) * Math.sin(a) + (y - 12) * Math.cos(a)];
  };
  const links = prims.map(rot);
  const dots = rollers.map((r) => P.dot(...rp(r.x, r.y), 0.5));
  make({
    name: "bike-chain",
    tags: ["bike chain", "chain", "drivetrain", "链条", "自行车链"],
    lines: [...links, ...dots],
    sec: (h) => h.union(links.map((l) => h.areaD(l.d))),
  });
}

// gear: chainring + rear cog wrapped by the chain
{
  const chain = "M11.55 4.6L20.52 8.3A4 4 0 0 1 20.52 15.7L11.55 19.4A8 8 0 1 1 11.55 4.6Z";
  make({
    name: "bike-gear",
    tags: ["bike gear", "chainring", "sprocket", "cog", "drivetrain", "变速", "齿盘", "飞轮"],
    lines: [P.d(chain), P.circle(8.5, 12, 4.5), P.circle(19, 12, 1), P.dot(8.5, 12, 0.4)],
    sec: (h) => h.disc(8.5, 12, 4.5),
  });
}

make({
  name: "bike-pump",
  tags: ["bike pump", "floor pump", "inflate", "打气筒", "充气"],
  solid: [P.rect(10, 7, 4, 11.5, 1.5)],
  lines: [P.line(7, 3.5, 17, 3.5), P.line(12, 3.5, 12, 7), P.line(6.5, 20.5, 17.5, 20.5), P.line(12, 18.5, 12, 20.5), P.d("M14 16.5h2a2.5 2.5 0 0 0 2.5-2.5V9.5")],
});

make({
  name: "bike-bottle",
  tags: ["water bottle", "bidon", "bike bottle", "水壶", "骑行水壶"],
  solid: [P.d("M8 9h8v10.5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Z"), P.rect(9, 5.5, 6, 3.5, 1)],
  lines: [P.line(12, 2.75, 12, 5.5)],
  inner: [P.line(8, 13, 16, 13), P.line(8, 16.5, 16, 16.5)],
  sec: (h) => h.areaD("M8 9h8v10.5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Z"),
});

{
  const body = [[8.5, 3], [3, 6], [4.5, 10.5], [7, 9.75], [7, 21], [17, 21], [17, 9.75], [19.5, 10.5], [21, 6], [15.5, 3]];
  make({
    name: "cycling-jersey",
    tags: ["cycling jersey", "jersey", "kit", "骑行服", "车衣"],
    solid: [P.d(rpolyD(body, 1))],
    inner: [P.line(12, 3.5, 12, 12), P.line(7, 17, 17, 17)],
  });
}

// =====================================================================
// §32 Swimming
// =====================================================================

const WAVE_LO = waveD(19.5);
const WAVE_LO2 = waveD(17, 2.5, 21.5);
const WAVE_BOT = waveD(20.75);

make({
  name: "swimmer",
  tags: ["swimming", "swimmer", "freestyle", "front crawl", "游泳", "自由泳", "泳者"],
  solid: [head(7, 11)],
  lines: [P.d("M9.5 13.5C11 8.75 15 6.75 19.5 10.25"), P.line(9.5, 13.5, 15.5, 13.5), WAVE_LO],
});
make({
  name: "backstroke",
  tags: ["backstroke", "back crawl", "仰泳"],
  solid: [head(17.5, 12)],
  lines: [P.line(15, 14, 9, 14), P.line(13.5, 14, 11.5, 4.5), WAVE_LO],
});
make({
  name: "breaststroke",
  tags: ["breaststroke", "frog stroke", "蛙泳"],
  solid: [head(12, 11)],
  lines: [pl([[9.5, 14], [6.5, 13], [3, 14]]), pl([[14.5, 14], [17.5, 13], [21, 14]]), WAVE_LO],
});
make({
  name: "butterfly-stroke",
  tags: ["butterfly", "butterfly stroke", "fly", "蝶泳"],
  solid: [head(12, 12)],
  lines: [P.d("M10 14.5C9 8.5 6 6.5 3 9"), P.d("M14 14.5C15 8.5 18 6.5 21 9"), WAVE_LO],
});

make({
  name: "swimming-pool",
  tags: ["swimming pool", "pool", "pool ladder", "泳池", "游泳池"],
  lines: [P.d("M9 13.75V4.5a2 2 0 0 0-4 0"), P.d("M16 13.75V4.5a2 2 0 0 0-4 0"), P.line(9, 7.5, 16, 7.5), P.line(9, 11, 16, 11), WAVE_LO2, WAVE_BOT],
  sec: (h) => h.rrect(9, 7.5, 7, 3.5, 0),
});

make({
  name: "swimming-lane",
  tags: ["swimming lane", "lane", "lane line", "泳道", "泳道线"],
  lines: [...[3, 7.5, 12, 16.5, 21].flatMap((x) => [P.dot(x, 4.5, 0.5), P.dot(x, 19.5, 0.5)]), P.line(3.5, 12, 18, 12), P.line(18, 9, 18, 15)],
  sec: (h) => h.rrect(2.5, 4.5, 19, 15, 0),
});

{
  const floats = [6.5, 12, 17.5].map((x) => P.rect(x - 1.75, 7.5, 3.5, 9, 1.75));
  make({
    name: "lane-rope",
    tags: ["lane rope", "lane divider", "float line", "分道线", "浮标线"],
    solid: floats,
    lines: [P.line(2.5, 12, 4.75, 12), P.line(8.25, 12, 10.25, 12), P.line(13.75, 12, 15.75, 12), P.line(19.25, 12, 21.5, 12)],
  });
}

make({
  name: "swim-cap",
  tags: ["swim cap", "swimming cap", "泳帽"],
  solid: [P.d("M3.5 16.5C3.5 9.9 7.3 5.5 12 5.5s8.5 4.4 8.5 11c-2.7.9-5.5 1.3-8.5 1.3s-5.8-.4-8.5-1.3Z")],
  inner: [P.d("M12 5.5c-1.25 2.5-1.75 6-1.5 12.25")],
});

make({
  name: "swim-goggles",
  tags: ["swim goggles", "goggles", "泳镜", "护目镜"],
  solid: [P.rect(2.5, 10, 7.5, 6, 3), P.rect(14, 10, 7.5, 6, 3)],
  lines: [P.d("M10 12.5c1.3-1.2 2.7-1.2 4 0"), P.d("M3 11c1.5-4.5 16.5-4.5 18 0")],
  sec: (h) => h.union(h.rrect(2.5, 10, 7.5, 6, 3), h.rrect(14, 10, 7.5, 6, 3)),
});

make({
  name: "swimsuit",
  tags: ["swimsuit", "swimwear", "bathing suit", "泳衣", "泳装"],
  solid: [P.d("M8 2.5h1.5c.3 3.2 1.1 5 2.5 5s2.2-1.8 2.5-5H16c0 3.2-.6 5.4-1.6 7 1.2 1.3 2.1 2.8 2.6 4.5-2.3.9-3.6 2.8-4 6.5h-2c-.4-3.7-1.7-5.6-4-6.5.5-1.7 1.4-3.2 2.6-4.5-1-1.6-1.6-3.8-1.6-7Z")],
});

make({
  name: "swim-start",
  tags: ["swim start", "dive start", "starting block", "出发", "入水", "跳台出发"],
  solid: [head(15.5, 7), P.d(rpolyD([[2.5, 14], [8.5, 15.5], [8.5, 21], [2.5, 21]], 0.75))],
  lines: [pl([[7, 13.75], [11, 9.5], [14, 10]]), pl([[13.5, 10], [21, 12.5]]), waveD(19.5, 11, 21.5, 4)],
});

make({
  name: "swim-turn",
  tags: ["swim turn", "lap", "turn", "touch turn", "转身", "折返", "泳池往返"],
  lines: [P.d("M3.5 6.5h12a3.5 3.5 0 0 1 0 7H5"), pl([[7.5, 11], [5, 13.5], [7.5, 16]]), P.line(21.5, 3, 21.5, 21), waveD(19.5, 2.5, 18.5, 4)],
  sec: (h) => h.rrect(3.5, 6.5, 15.5, 7, 3.5),
});
make({
  name: "flip-turn",
  tags: ["flip turn", "tumble turn", "somersault", "翻滚转身", "前滚翻转身"],
  lines: [P.d("M8.5 13.5a5 5 0 1 0 1-6"), pl([[9.5, 4], [9.5, 7.5], [6, 7.5]]), P.line(21.5, 3, 21.5, 21), waveD(19.5, 2.5, 18.5, 4)],
  sec: (h) => h.disc(13, 10.5, 5),
});
make({
  name: "swim-finish",
  tags: ["swim finish", "touch pad", "wall touch", "触壁", "终点", "游泳冲刺"],
  solid: [head(9, 11.5)],
  lines: [pl([[11.25, 13.5], [16, 10.5], [19.5, 10.5]]), P.line(21.5, 3, 21.5, 21), P.line(4, 14, 11.5, 14), waveD(18.5, 2.5, 18.5, 4)],
});

make({
  name: "open-water-swimming",
  tags: ["open water", "sea swim", "lake swim", "公开水域", "海泳", "野泳"],
  solid: [head(5.5, 9.5), P.d(rpolyD([[18.5, 3], [21.5, 10.5], [15.5, 10.5]], 0.75))],
  lines: [P.d("M8 11.5C9.25 8 11.5 7 13.5 8.5"), waveD(15.5, 2.5, 21.5, 4, 1.3), waveD(20, 2.5, 21.5, 4, 1.3)],
});

{
  const gaps = [45, 135, 225, 315].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.line(12 + 4.5 * Math.cos(r), 12 + 4.5 * Math.sin(r), 12 + 9 * Math.cos(r), 12 + 9 * Math.sin(r));
  });
  add({
    name: "lifeguard",
    tags: ["lifeguard", "lifebuoy", "life ring", "rescue", "救生员", "救生圈", "救援"],
    stroke: [P.circle(12, 12, 9), P.circle(12, 12, 4.5), ...gaps],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.disc(12, 12, 3.6), bands(h, gaps, 1)),
    secondary: (h) => h.sub(h.disc(12, 12, 9), h.disc(12, 12, 4.5)),
  });
}

// =====================================================================
// §33 Diving
// =====================================================================

/** Head-down diver: hands lead, legs trail (tilted ~20°). */
const diver = (dx = 0, dy = 0) => ({
  solid: [head(16 + dx, 13.5 + dy, 1.8)],
  lines: limbs(
    [[15.25 + dx, 11 + dy], [12.5 + dx, 4 + dy]],
    [[15.5 + dx, 11.75 + dy], [17.75 + dx, 14 + dy], [17.5 + dx, 17 + dy]],
    [[15.5 + dx, 11.75 + dy], [13.75 + dx, 14 + dy], [17.5 + dx, 17 + dy]],
  ),
});
{
  const d = diver();
  make({
    name: "springboard-diving",
    tags: ["diving", "springboard", "diver", "跳水", "跳板跳水"],
    solid: d.solid,
    lines: [...d.lines, P.line(2.5, 13.5, 9.5, 12.5), pl([[4.5, 13.25], [4.5, 21]]), waveD(20.5, 11, 21.5, 4)],
  });
  make({
    name: "platform-diving",
    tags: ["platform diving", "high dive", "tower", "跳台跳水", "高台跳水"],
    solid: d.solid,
    lines: [...d.lines, P.line(2.5, 3.5, 9, 3.5), P.line(4.5, 3.5, 4.5, 21), P.line(4.5, 9, 7, 9), P.line(4.5, 15, 7, 15), waveD(20.5, 11, 21.5, 4)],
  });
}
make({
  name: "diving-board",
  tags: ["diving board", "springboard", "board", "跳板", "跳水板"],
  solid: [P.d(rotRectD(12.5, 8, 18, 2.5, 1.25, -5))],
  lines: [P.line(5, 9.5, 5, 20.5), P.line(2.5, 20.5, 14, 20.5), P.circle(12, 11.5, 1.5)],
  sec: (h) => h.areaD(rotRectD(12.5, 8, 18, 2.5, 1.25, -5)),
});
make({
  name: "dive-entry",
  tags: ["dive entry", "rip entry", "splash", "入水", "压水花"],
  solid: [head(12, 11, 1.8)],
  lines: limbs([[12, 8.5], [12, 2.5]], [[12, 9], [10, 11.25], [12, 15.5]], [[12, 9], [14, 11.25], [12, 15.5]], [[8, 16.5], [6.75, 14.25]], [[16, 16.5], [17.25, 14.25]], waveD(19, 2.5, 21.5, 6)),
});
make({
  name: "dive-tuck",
  tags: ["tuck", "tuck position", "somersault", "抱膝", "团身"],
  solid: [head(11, 9.5)],
  lines: [P.d("M13 7.75a5.25 5.25 0 1 1-2.5 7.5"), pl([[10.5, 15.25], [15, 13.5]]), P.d("M3.5 13.5a8.5 8.5 0 0 1 5-8.75"), pl([[5.75, 3.5], [8.5, 4.75], [7.25, 7.5]])],
});
make({
  name: "dive-pike",
  tags: ["pike", "pike position", "屈体", "跳水屈体"],
  solid: [head(15.5, 18)],
  lines: limbs([[14, 15.75], [5, 5]], [[5, 5], [20.5, 8.5]], [[14.25, 14.25], [17.5, 10]]),
});
make({
  name: "dive-twist",
  tags: ["twist", "twisting dive", "spin", "转体", "旋转"],
  solid: [head(12, 7.5)],
  lines: limbs([[12, 11], [12, 21.5]], [[11, 10.5], [9.75, 2.5]], [[13, 10.5], [14.25, 2.5]], P.d("M18.5 14.5c0 1.4-2.9 2.5-6.5 2.5s-6.5-1.1-6.5-2.5"), [[5, 12], [5.5, 14.5], [7.75, 13.75]]),
});
{
  const pair = (x) => limbs([[x, 8.5], [x, 2.5]], [[x, 9], [x - 1.75, 11.25], [x, 15.5]], [[x, 9], [x + 1.75, 11.25], [x, 15.5]]);
  make({
    name: "synchronized-diving",
    tags: ["synchronized diving", "synchro", "pair dive", "双人跳水", "同步跳水"],
    solid: [head(8, 11, 1.8), head(16, 11, 1.8)],
    lines: [...pair(8), ...pair(16), waveD(19, 2.5, 21.5, 6)],
  });
}

// =====================================================================
// §34 Water Polo
// =====================================================================

const wpBall = (cx, cy, r) => [P.circle(cx, cy, r), P.d(`M${cx - r + 0.4} ${cy - r * 0.3}c${r * 0.6} ${r * 0.35} ${r * 1.4} ${r * 0.35} ${2 * r - 0.8} 0`), P.d(`M${cx - r + 0.4} ${cy + r * 0.3}c${r * 0.6} ${-r * 0.35} ${r * 1.4} ${-r * 0.35} ${2 * r - 0.8} 0`)];
{
  const [ring, ...seams] = wpBall(12, 9.75, 7.25);
  make({
    name: "water-polo-ball",
    tags: ["water polo ball", "ball", "水球", "水球用球"],
    solid: [ring],
    lines: [waveD(20.5, 2.5, 21.5, 6)],
    inner: seams,
    sec: (h) => h.disc(12, 9.75, 7.25),
  });
}
make({
  name: "water-polo-goal",
  tags: ["water polo goal", "goal", "net", "水球球门", "球门"],
  lines: [pl([[3.5, 16], [3.5, 5], [20.5, 5], [20.5, 16]]), P.line(9.25, 5, 9.25, 14), P.line(14.75, 5, 14.75, 14), P.line(3.5, 10, 20.5, 10), waveD(19.5, 2.5, 21.5, 6)],
  sec: (h) => h.rrect(3.5, 5, 17, 11, 0),
});
make({
  name: "water-polo-cap",
  tags: ["water polo cap", "ear guard", "cap", "水球帽", "护耳帽"],
  solid: [P.d("M4.5 15C4.5 9 7.8 4.5 12 4.5s7.5 4.5 7.5 10.5"), P.circle(5, 15.5, 2.25), P.circle(19, 15.5, 2.25)],
  lines: [pl([[6.5, 17.25], [12, 21], [17.5, 17.25]])],
  sec: (h) => h.areaD("M4.5 15C4.5 9 7.8 4.5 12 4.5s7.5 4.5 7.5 10.5Z"),
});
{
  const ball = wpBall(17, 4.5, 2.25);
  make({
    name: "water-polo-player",
    tags: ["water polo", "water polo player", "水球", "水球运动员"],
    solid: [head(9.5, 10.5), ball[0]],
    lines: [pl([[11.5, 12.5], [15.25, 6.25]]), pl([[7.5, 13.5], [4, 14]]), WAVE_LO2, WAVE_BOT],
    sec: (h) => h.union(h.disc(9.5, 10.5, 2), h.disc(17, 4.5, 2.25)),
  });
}
{
  const ball = wpBall(9, 11.5, 2.75);
  make({
    name: "water-polo-shot",
    tags: ["water polo shot", "shot", "shoot", "射门", "水球射门"],
    solid: [ball[0]],
    lines: [pl([[13.5, 15.5], [13.5, 5.5], [21.5, 5.5], [21.5, 15.5]]), P.line(17.5, 5.5, 17.5, 14), P.line(13.5, 10.5, 21.5, 10.5), P.line(2.5, 10, 4.5, 10), P.line(2.5, 13, 4.5, 13), waveD(19.5, 2.5, 21.5, 6)],
    inner: ball.slice(1),
    knock: 1.2,
  });
}
make({
  name: "water-polo-pass",
  tags: ["water polo pass", "pass", "throw", "传球", "水球传球"],
  solid: [head(5, 13), head(19, 13), P.circle(12, 5.5, 2.25)],
  lines: [P.d("M6.5 9.75Q7.75 7.75 9.25 6.75"), P.d("M14.75 6.75Q16.25 7.75 17.5 9.75"), waveD(18.5, 2.5, 21.5, 6)],
});
make({
  name: "water-polo-goalkeeper",
  tags: ["water polo goalkeeper", "goalie", "keeper", "save", "守门员", "水球守门员"],
  solid: [head(12, 10)],
  lines: limbs([[2.5, 16], [2.5, 3.5], [21.5, 3.5], [21.5, 16]], [[10.25, 12], [6.5, 6.5]], [[13.75, 12], [17.5, 6.5]], waveD(17.5, 2.5, 21.5, 6), waveD(20.75, 2.5, 21.5, 6)),
});

module.exports = {
  defs,
  aliases: {
    "martial-arts-kick": ["martial-arts", "taekwondo"],
    "martial-arts-punch": ["karate"],
    "kung-fu": ["wushu"],
    "muay-thai": ["kickboxing"],
    "martial-arts-belt": ["black-belt"],
    "martial-arts-uniform": ["judo", "jiu-jitsu"],
    fencing: ["fencing-parry"],
    "wrestling-grapple": ["wrestling"],
    "wrestling-throw": ["wrestling-takedown"],
    hurdles: ["athletics", "track-field", "decathlon", "heptathlon"],
    "relay-baton": ["relay"],
    runner: ["jogging", "middle-distance", "road-running"],
    "sprint-running": ["sprinter"],
    marathon: ["half-marathon", "long-distance"],
    "running-shoe": ["walking-shoe"],
    watch: ["running-watch"],
    route: ["running-route", "walking-route", "cycling-route"],
    distance: ["walking-distance"],
    dashboard: ["pace"],
    metronome: ["cadence"],
    walking: ["walker"],
    "power-walking": ["race-walk"],
    bicycle: ["folding-bike"],
    "road-bike": ["track-bike"],
    peloton: ["cycling-race"],
    swimmer: ["swimming", "freestyle", "medley"],
    "swim-turn": ["swim-lap"],
    "springboard-diving": ["diving"],
    "water-polo-player": ["water-polo"],
  },
};
