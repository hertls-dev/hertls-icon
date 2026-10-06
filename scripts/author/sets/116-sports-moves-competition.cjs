// Set 116: Sports — Pilates, Dance, Jump Rope, Roller Sports, Skateboarding, Extreme Sports,
// Esports, Mind Sports, Referee & Officiating, Match & Competition, Tournament Management
// (sports-icon-library §56–§66).
// People share one pictogram language: a round head (r≈2) plus 2px limbs, filled at 3px.
// Synonyms and look-alikes alias one drawing; generic objects alias existing catalog icons.
const { P, h: H, rpolyD, clipPrims, withBadge, withSlash } = require("../lib.cjs");
const core = require("../icons.cjs");

const SPORTS = ["sports"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => {
  const d = coreDefs.find((x) => x.name === name);
  if (!d) throw new Error(`missing base ${name}`);
  return d;
};

const defs = [];
const add = (def) => {
  const { aliases: _aliases, ...rest } = def;
  const full = { ...rest, categories: SPORTS };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
const rp = (pts, r = 0.75) => P.d(rpolyD(pts, r));
/** Fill silhouette of a closed rounded polygon, grown by g. */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));
/** Area of a stroke prim grown by half a stroke (so fills match the stroke's outer edge). */
const solid = (h, p, g = 1.25) => h.union(h.area(p), h.band(p, g * 2));

/**
 * Generic def builder.
 *  stroke  – centerline prims
 *  solids  – closed prims whose interior is filled solid (grown to the stroke edge)
 *  knock   – inner detail prims knocked out of the fill
 *  heads   – circles drawn as person heads (filled as discs)
 *  sec     – prims (areas) or a function returning the duotone surface
 */
function mk({ name, tags, stroke, solids = [], knock = [], knockW = 1.5, w = 2.5, limbW = 3, limbs = [], heads = [], sec, fill }) {
  const all = [...heads, ...limbs, ...stroke];
  return add({
    name,
    tags,
    stroke: all,
    fill:
      fill ||
      ((h) => {
        const parts = [];
        if (stroke.length) parts.push(bands(h, stroke, w));
        if (limbs.length) parts.push(bands(h, limbs, limbW));
        for (const c of heads) parts.push(h.disc(c.cx, c.cy, c.r + 1.25));
        for (const s of solids) parts.push(solid(h, s));
        const f = h.union(parts);
        return knock.length ? h.sub(f, bands(h, knock, knockW)) : f;
      }),
    secondary: typeof sec === "function" ? sec : (h) => h.union(sec.map((s) => (s.t === "circle" && heads.includes(s) ? h.disc(s.cx, s.cy, s.r) : h.area(s)))),
  });
}
const head = (x, y, r = 2) => P.circle(x, y, r);

// Badge-zone glyphs not in the shared BADGES table (drawn around 18,18).
const G = {
  repeat: [
    P.d("M14.75 18v-.5a2 2 0 0 1 2-2h4.25"),
    P.poly([[19.5, 14], [21, 15.5], [19.5, 17]]),
    P.d("M21.25 18v.5a2 2 0 0 1-2 2H15"),
    P.poly([[16.5, 19], [15, 20.5], [16.5, 22]]),
  ],
  ball: [P.circle(18, 18, 3.5), P.poly([[18, 16.6], [19.3, 17.55], [18.8, 19.1], [17.2, 19.1], [16.7, 17.55]], true)],
  whistle: [P.d("M14.5 17.25a2.75 2.75 0 1 0 5.4-.75h1.6v-2h-4.75a2.75 2.75 0 0 0-2.25 2.75Z")],
};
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
const badge = (def, b, overrides) => add((Array.isArray(b) ? withGlyph(def, b, overrides) : withBadge(def, b, overrides)));

const aliases = {};
const alias = (name, ...names) => (aliases[name] ??= []).push(...names);

// =====================================================================
// §56 Pilates
// =====================================================================
{
  // teaser: V-sit on a mat
  const torso = P.line(11.5, 17, 8.6, 9.75);
  const legs = P.line(11.5, 17, 20.5, 9);
  const arms = P.line(9.4, 11.6, 15.5, 6.6);
  const mat = P.line(3, 20, 21, 20);
  mk({
    name: "pilates",
    tags: ["pilates", "teaser", "core", "普拉提", "普拉提训练", "核心"],
    heads: [head(7.5, 6.4)],
    limbs: [torso, legs, arms],
    stroke: [mat],
    sec: [P.poly([[8.6, 9.75], [11.5, 17], [20.5, 9]], true)],
  });
}
{
  // forearm plank
  const body = P.line(7.5, 12.5, 20.5, 17.5);
  const forearm = P.poly([[7.5, 12.5], [7.5, 17.5], [11, 17.5]]);
  mk({
    name: "core-training",
    tags: ["core training", "plank", "abs", "核心训练", "平板支撑", "腹肌"],
    heads: [head(4.75, 10.75)],
    limbs: [body, forearm],
    stroke: [],
    sec: [P.poly([[7.5, 12.5], [20.5, 17.5], [7.5, 17.5]], true)],
  });
}
{
  const roll = P.circle(7.5, 12.5, 5);
  const spiral = P.d("M7.5 15a2.5 2.5 0 1 1 2.5-2.5");
  const flat = P.poly([[7.5, 17.5], [21, 17.5]]);
  mk({
    name: "pilates-mat",
    tags: ["pilates mat", "exercise mat", "rolled mat", "普拉提垫", "瑜伽垫", "训练垫"],
    stroke: [roll, spiral, flat],
    solids: [roll],
    knock: [spiral],
    sec: [roll],
  });
}
{
  const frame = P.rect(2.5, 13.5, 19, 3.5, 1.5);
  const carriage = P.rect(5.5, 9.5, 7, 4, 1);
  const legs = [P.line(5, 17, 5, 20.5), P.line(19, 17, 19, 20.5)];
  const footbar = P.poly([[16.5, 13.5], [18, 7.5], [20.5, 7.5]]);
  mk({
    name: "pilates-reformer",
    tags: ["pilates reformer", "reformer", "pilates machine", "普拉提床", "核心床", "普拉提器械"],
    stroke: [frame, carriage, ...legs, footbar],
    solids: [frame, carriage],
    sec: [frame, carriage],
  });
}
{
  const ring = P.circle(12, 12, 7);
  const pads = [P.rect(3.25, 8.5, 3.5, 7, 1.75), P.rect(17.25, 8.5, 3.5, 7, 1.75)];
  mk({
    name: "pilates-ring",
    tags: ["pilates ring", "magic circle", "resistance ring", "普拉提圈", "魔力圈", "健身环"],
    stroke: [ring, ...pads],
    solids: pads,
    sec: [ring],
  });
}
{
  const ball = P.circle(12, 11.25, 8.25);
  const shine = P.d("M7.25 9.75a5.25 5.25 0 0 1 3-3.5");
  const shadow = P.line(8, 21.5, 16, 21.5);
  mk({
    name: "pilates-ball",
    tags: ["pilates ball", "exercise ball", "gym ball", "swiss ball", "普拉提球", "健身球", "瑜伽球"],
    stroke: [ball, shine, shadow],
    solids: [ball],
    knock: [shine],
    sec: [ball],
  });
}
{
  const band = P.d("M3 12.5c3-2 6-2 9 0s6 2 9 0v4.5c-3 2-6 2-9 0s-6-2-9 0Z");
  const arrow = [P.line(5, 5.5, 19, 5.5), P.poly([[7.5, 3], [5, 5.5], [7.5, 8]]), P.poly([[16.5, 3], [19, 5.5], [16.5, 8]])];
  mk({
    name: "stretch-band",
    tags: ["stretch band", "resistance band", "elastic band", "弹力带", "拉力带", "阻力带"],
    stroke: [band, ...arrow],
    solids: [band],
    sec: [band],
  });
}

// =====================================================================
// §57 Dance
// =====================================================================
{
  mk({
    name: "dance",
    tags: ["dance", "dancer", "dancing", "舞蹈", "跳舞", "舞者"],
    heads: [head(13, 4.25)],
    limbs: [
      P.line(12.6, 7.25, 11.75, 13),
      P.poly([[12.5, 8.5], [15.75, 7], [18, 3.75]]),
      P.poly([[12.5, 8.5], [8.75, 10.25], [5.5, 9.25]]),
      P.poly([[11.75, 13], [11.25, 17], [12.25, 21]]),
      P.poly([[11.75, 13], [15.5, 15], [19.5, 14.25]]),
    ],
    stroke: [],
    sec: [P.circle(13, 4.25, 2)],
  });
  alias("dance", "dancer");
}
{
  const arms = P.d("M10.75 10.25C7.25 9.25 7.75 2.25 12 2.25s4.75 7 1.25 8");
  const tutu = P.line(6.5, 14.25, 17.5, 14.25);
  mk({
    name: "ballet",
    tags: ["ballet", "ballerina", "pointe", "芭蕾", "芭蕾舞", "芭蕾舞者"],
    heads: [head(12, 7, 1.75)],
    limbs: [P.line(12, 9.75, 12, 14.25), P.line(12, 14.25, 12, 21.5), P.poly([[12, 14.25], [16, 16.75], [12.5, 18.25]])],
    stroke: [arms, tutu],
    sec: [P.circle(12, 7, 1.75)],
  });
}
{
  const shoe = [[3, 19], [3, 16], [7.5, 14], [16.5, 12], [20.75, 13.5], [20.25, 17], [16.5, 19]];
  const opening = P.d("M8.5 14.25c1.75-1 4.75-1.75 7-1.9");
  const ribbons = [P.d("M10 13.75C9 10 7 6.5 4.5 4"), P.d("M13.5 12.75c.5-3.5 2.5-6.5 5.5-9")];
  mk({
    name: "ballet-shoes",
    tags: ["ballet shoes", "pointe shoes", "ballet slippers", "芭蕾舞鞋", "足尖鞋", "舞鞋"],
    stroke: [rp(shoe, 2), opening, ...ribbons],
    solids: [rp(shoe, 2)],
    knock: [opening],
    sec: [rp(shoe, 2)],
  });
}
{
  mk({
    name: "hip-hop-dance",
    tags: ["hip hop dance", "street dance", "breaking", "嘻哈舞", "街舞", "霹雳舞"],
    heads: [head(12, 5)],
    limbs: [
      P.line(12, 8, 12, 13.5),
      P.poly([[12, 9.25], [8, 10.75], [7, 6.75]]),
      P.poly([[12, 9.25], [16, 11.75], [19.25, 10.25]]),
      P.poly([[12, 13.5], [8, 16.5], [7.5, 21]]),
      P.poly([[12, 13.5], [16, 16.5], [16.5, 21]]),
    ],
    stroke: [P.line(13.75, 3.6, 16.75, 3.9)],
    sec: [P.circle(12, 5, 2)],
  });
  alias("hip-hop-dance", "street-dance");
}
{
  const dress = [[15.75, 11], [19.75, 20.5], [12, 20.5]];
  mk({
    name: "ballroom-dance",
    tags: ["ballroom dance", "couple dance", "latin dance", "waltz", "国标舞", "交谊舞", "拉丁舞"],
    heads: [head(7.75, 4.25), head(16.25, 4.25)],
    limbs: [
      P.line(7.75, 7.25, 8.25, 13.5),
      P.line(8.25, 13.5, 6.25, 21),
      P.line(8.25, 13.5, 9.75, 21),
      P.line(16.25, 7.25, 15.75, 11),
      P.poly([[7.9, 9], [12, 6.75], [16.1, 9]]),
    ],
    stroke: [rp(dress, 1)],
    solids: [rp(dress, 1)],
    sec: [rp(dress, 1)],
  });
  alias("ballroom-dance", "latin-dance");
}
// pom-pom burst (shared by cheerleading)
const burst = (cx, cy, ro, ri, n, r = 0.4) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const rr = i % 2 === 0 ? ro : ri;
    const a = ((-90 + (i * 180) / n) * Math.PI) / 180;
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  });
{
  const poms = [rp(burst(5.75, 5, 3, 1.9, 7), 0.4), rp(burst(18.25, 5, 3, 1.9, 7), 0.4)];
  const skirt = [[10, 14.75], [14, 14.75], [15.75, 18.25], [8.25, 18.25]];
  mk({
    name: "cheerleading",
    tags: ["cheerleading", "cheerleader", "cheer", "pom poms", "啦啦队", "啦啦操", "啦啦队员"],
    heads: [head(12, 7.5, 1.9)],
    limbs: [P.line(12, 10.4, 12, 14.75), P.line(12, 11, 7.5, 7), P.line(12, 11, 16.5, 7), P.line(10.5, 18.25, 10.5, 21.5), P.line(13.5, 18.25, 13.5, 21.5)],
    stroke: [...poms, rp(skirt, 0.75)],
    solids: [...poms, rp(skirt, 0.75)],
    sec: [rp(skirt, 0.75)],
  });
}
{
  const pom = rp(burst(12, 9.25, 7, 5.25, 11), 0.6);
  const strands = [P.line(12, 9.25, 12, 6), P.line(12, 9.25, 9.25, 11), P.line(12, 9.25, 14.75, 11)];
  const handle = P.line(12, 16.25, 12, 21.5);
  mk({
    name: "pom-pom",
    tags: ["pom pom", "pompom", "cheer pom", "彩球", "啦啦球", "花球"],
    stroke: [pom, ...strands, handle],
    solids: [pom],
    knock: strands,
    sec: [pom],
  });
}

// =====================================================================
// §58 Jump Rope
// =====================================================================
/** A capsule (thick rounded bar) from a to b, as a closed outline. */
function capsule([x1, y1], [x2, y2], w) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy);
  const nx = (-dy / L) * (w / 2);
  const ny = (dx / L) * (w / 2);
  return rpolyD(
    [
      [x1 + nx, y1 + ny],
      [x2 + nx, y2 + ny],
      [x2 - nx, y2 - ny],
      [x1 - nx, y1 - ny],
    ],
    w / 2,
  );
}
{
  const handles = [P.d(capsule([4.25, 3], [6.25, 9.75], 3)), P.d(capsule([19.75, 3], [17.75, 9.75], 3))];
  const rope = P.d("M6.5 10.5C7.5 23 16.5 23 17.5 10.5");
  mk({
    name: "jump-rope",
    tags: ["jump rope", "skipping rope", "跳绳", "绳子", "跳绳器材"],
    stroke: [...handles, rope],
    solids: handles,
    sec: handles,
  });
  alias("jump-rope", "skipping-rope");
}
const jumper = (s = 1, dy = 0) => {
  const T = ([x, y]) => [12 + (x - 12) * s, 12 + (y - 12) * s + dy];
  const ln = (pts) => P.poly(pts.map(T));
  const [hx, hy] = T([12, 4.25]);
  return {
    head: head(hx, hy, 2 * s),
    limbs: [
      ln([[12, 7.25], [12, 12.5]]),
      ln([[12, 8.25], [8.25, 11], [5.25, 12]]),
      ln([[12, 8.25], [15.75, 11], [18.75, 12]]),
      ln([[12, 12.5], [9.75, 15.25], [10.5, 18]]),
      ln([[12, 12.5], [14.25, 15.25], [13.5, 18]]),
    ],
    T,
  };
};
{
  const j = jumper();
  const rope = P.d("M5.25 12C4 24 20 24 18.75 12");
  mk({
    name: "rope-jump",
    tags: ["rope jump", "jumping rope", "skipping", "jump rope workout", "跳绳运动", "跳绳训练"],
    heads: [j.head],
    limbs: j.limbs,
    stroke: [rope],
    sec: [P.circle(j.head.cx, j.head.cy, j.head.r)],
  });
  alias("rope-jump", "jump-rope-workout");
}
{
  const T = ([x, y]) => [12 + (x - 12) * 0.75, 2 + (y - 2) * 0.75];
  const jj = jumper();
  const j = {
    head: head(...T([12, 4.25]), 1.6),
    limbs: jj.limbs.map((l) => P.poly(l.pts.map(T))),
  };
  const inner = P.d("M6.95 9.5C6 19 18 19 17.05 9.5");
  const outer = P.d("M4.25 10.5C3 24.25 21 24.25 19.75 10.5");
  mk({
    name: "double-under",
    tags: ["double under", "double jump rope", "双摇", "双摇跳绳", "二连跳"],
    heads: [j.head],
    limbs: j.limbs,
    stroke: [inner, outer],
    sec: [P.circle(j.head.cx, j.head.cy, j.head.r)],
  });
}

// ---------- geometry transform for reused drawings ----------
/** Stroke prim -> path data. */
function primD(p) {
  const { paper } = H;
  switch (p.t) {
    case "poly":
      return new paper.Path({ segments: p.pts, closed: p.closed }).getPathData(null, 3);
    case "circle":
      return new paper.Path.Circle([p.cx, p.cy], p.r).getPathData(null, 3);
    case "rect":
      return new paper.Path.Rectangle({ point: [p.x, p.y], size: [p.w, p.h], radius: p.r }).getPathData(null, 3);
    case "d":
      return p.d;
    default:
      throw new Error(p.t);
  }
}
/** Rotate (deg, about cx,cy), scale, then translate a prim. Returns a "d" prim. */
function tf(p, { rot = 0, s = 1, cx = 12, cy = 12, dx = 0, dy = 0 } = {}) {
  const item = H.paper.PathItem.create(primD(p));
  if (s !== 1) item.scale(s, H.pt(cx, cy));
  if (rot) item.rotate(rot, H.pt(cx, cy));
  item.translate(H.pt(dx, dy));
  const d = item.getPathData(null, 2);
  item.remove();
  return P.d(d);
}

// =====================================================================
// §59 Roller Sports
// =====================================================================
const bootPts = [[5.5, 3], [11, 3], [11.5, 9.25], [18, 11.25], [20, 13.5], [20, 15.5], [5, 15.5]];
const boot = rp(bootPts, 1.5);
const bootLaces = [P.line(11.5, 6.25, 14, 6.25)];
const quad = [boot, P.circle(8.5, 19, 2.25), P.circle(16.5, 19, 2.25)];
const inline = [boot, P.line(5.5, 17.25, 19.5, 17.25), ...[6.5, 10.5, 14.5, 18.5].map((x) => P.circle(x, 20.25, 1.5))];
{
  mk({
    name: "roller-skates",
    tags: ["roller skates", "quad skates", "roller skating", "旱冰鞋", "双排轮滑鞋", "轮滑"],
    stroke: quad,
    solids: [boot, quad[1], quad[2]],
    sec: [boot],
  });
  alias("roller-skates", "roller-skating");
  mk({
    name: "inline-skates",
    tags: ["inline skates", "rollerblades", "inline skating", "直排轮滑鞋", "直排轮", "轮滑"],
    stroke: inline,
    solids: [boot, ...inline.slice(2)],
    sec: [boot],
  });
  alias("inline-skates", "inline-skating");
}
{
  const t = { s: 0.6, cx: 20, cy: 21, dx: 1, dy: 0.25 };
  const skate = inline.map((p) => tf(p, t));
  const stick = P.d("M13 2.5L6.5 17.5a2 2 0 0 1-1.85 1.25H2.5");
  mk({
    name: "roller-hockey",
    tags: ["roller hockey", "inline hockey", "hockey stick", "轮滑球", "轮滑冰球", "旱地冰球"],
    stroke: [stick, ...skate],
    solids: [skate[0], ...skate.slice(2)],
    sec: [skate[0]],
  });
}
{
  mk({
    name: "speed-roller-skating",
    tags: ["speed roller skating", "speed skating", "roller racing", "速度轮滑", "速滑", "轮滑竞速"],
    heads: [head(16.75, 4.75)],
    limbs: [
      P.line(14.75, 6.5, 8.5, 9.5),
      P.poly([[13.5, 7.25], [15.75, 10.75], [19, 11.5]]),
      P.poly([[12, 8], [8.5, 6], [5, 5.75]]),
      P.poly([[8.5, 9.5], [12.75, 13], [11.25, 17]]),
      P.poly([[8.5, 9.5], [5.75, 14], [3, 16.75]]),
    ],
    stroke: [P.line(8.5, 18.75, 14, 18.75), P.dot(9.75, 21, 0.5), P.dot(12.75, 21, 0.5)],
    sec: [P.circle(16.75, 4.75, 2)],
  });
}
const shell = P.d("M3.5 16.25a8.5 8.5 0 0 1 17 0v.25a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5Z");
const strap = P.poly([[6, 18], [12, 21.5], [18, 18]]);
{
  const star = rp(burst(12, 12.25, 3.4, 1.5, 5), 0.35);
  mk({
    name: "roller-derby",
    tags: ["roller derby", "jammer", "star helmet", "轮滑德比", "轮滑对抗赛", "干扰手"],
    stroke: [shell, strap, star],
    solids: [shell],
    knock: [star],
    sec: [shell],
  });
}

// =====================================================================
// §60 Skateboarding
// =====================================================================
const board = [P.d("M2.5 11.75c.75 1.5 1.75 2.25 3.5 2.25h12c1.75 0 2.75-.75 3.5-2.25"), P.circle(7, 17, 2), P.circle(17, 17, 2)];
const boardMk = (name, tags, prims, extra = [], solids) =>
  mk({ name, tags, stroke: [...prims, ...extra], solids: solids ?? prims.slice(1), sec: prims.slice(1) });
{
  boardMk("skateboard", ["skateboard", "skate deck", "board", "滑板", "滑板车", "板面"], board);
}
{
  const b = board.map((p) => tf(p, { s: 0.8, cx: 12, cy: 22 }));
  mk({
    name: "skateboarding",
    tags: ["skateboarding", "skater", "skateboarder", "滑板运动", "玩滑板", "滑手"],
    heads: [head(12.75, 4, 1.6)],
    limbs: [
      P.line(12.5, 6.4, 12, 10),
      P.line(12, 10, 8.75, 14.25),
      P.line(12, 10, 15.25, 14.25),
      P.poly([[12.4, 7.25], [9.25, 9], [6.5, 8.75]]),
      P.poly([[12.4, 7.25], [15.75, 8.25], [18, 7.25]]),
    ],
    stroke: b,
    solids: b.slice(1),
    sec: b.slice(1),
  });
}
{
  const pipe = P.d("M2.5 6.5h3.25c0 6.5 2.5 10 6.25 10s6.25-3.5 6.25-10h3.25v13H2.5Z");
  mk({
    name: "halfpipe",
    tags: ["halfpipe", "half pipe", "skate park", "vert ramp", "U型池", "U型台", "滑板公园"],
    stroke: [pipe],
    solids: [pipe],
    sec: [pipe],
  });
  alias("halfpipe", "skate-park");
}
{
  const ramp = P.d("M2.5 19.5h3c6.5 0 11-4.5 11-11v-3h5v14Z");
  mk({
    name: "skate-ramp",
    tags: ["skate ramp", "quarter pipe", "ramp", "滑板坡道", "四分之一管", "跳台"],
    stroke: [ramp],
    solids: [ramp],
    sec: [ramp],
  });
}
{
  const b = board.map((p) => tf(p, { s: 0.85, rot: -22, cx: 12, cy: 9, dx: 1, dy: -1 }));
  const motion = [P.d("M3 20.5c2-4 4.5-6.5 7.5-7.5"), P.line(2.5, 15, 5, 13.5)];
  mk({
    name: "ollie",
    tags: ["ollie", "skate jump", "skateboard trick", "豚跳", "滑板起跳", "滑板动作"],
    stroke: [...b, ...motion],
    solids: b.slice(1),
    sec: b.slice(1),
  });
}
{
  const b = board.map((p) => tf(p, { s: 0.72, rot: 180, cx: 12, cy: 12, dy: -1.25 }));
  const spin = [
    P.d("M5.5 7a4.25 4.25 0 0 0 0 8.5"),
    P.poly([[3.25, 14.25], [5.5, 15.5], [3.75, 17.25]]),
    P.d("M18.5 15.5a4.25 4.25 0 0 0 0-8.5"),
    P.poly([[20.75, 9.75], [18.5, 7], [20.25, 5.25]]),
  ];
  mk({
    name: "kickflip",
    tags: ["kickflip", "flip trick", "skateboard flip", "尖翻", "踢翻", "滑板花式"],
    stroke: [...b, ...spin],
    solids: b.slice(1),
    sec: b.slice(1),
  });
}
{
  const b = board.map((p) => tf(p, { s: 0.8, rot: 20.2, cx: 12, cy: 17, dx: 0.9, dy: -2.45 }));
  const rail = [P.line(2.5, 13.5, 21.5, 20.5), P.line(5.5, 14.6, 5.5, 21.5), P.line(17.5, 19, 17.5, 21.5)];
  mk({
    name: "grind",
    tags: ["grind", "rail grind", "skate rail", "滑杆", "磨杆", "滑板磨杆"],
    stroke: [...b, ...rail],
    solids: b.slice(1),
    sec: b.slice(1),
  });
}
{
  const vents = [P.line(9, 10, 9.5, 12.5), P.line(12, 9.25, 12, 12.5), P.line(15, 10, 14.5, 12.5)];
  mk({
    name: "skate-helmet",
    tags: ["skate helmet", "helmet", "protective gear", "滑板头盔", "头盔", "护具"],
    stroke: [shell, strap, ...vents],
    solids: [shell],
    knock: vents,
    sec: [shell],
  });
}

// =====================================================================
// §61 Extreme Sports
// =====================================================================
{
  const mountain = rp([[2.5, 20.5], [8.5, 10.5], [12, 15.5], [14.5, 12.5], [21.5, 20.5]], 0.75);
  const bolt = rp([[20, 2.5], [15.5, 8], [18.25, 8], [16.5, 11.5], [21.25, 6], [18.5, 6]], 0.35);
  mk({
    name: "extreme-sports",
    tags: ["extreme sports", "action sports", "adrenaline", "极限运动", "刺激运动", "冒险运动"],
    stroke: [mountain, bolt],
    solids: [mountain, bolt],
    sec: [mountain],
  });
}
{
  mk({
    name: "bungee-jumping",
    tags: ["bungee jumping", "bungee", "bungee cord", "蹦极", "高空弹跳", "蹦极跳"],
    heads: [head(13.25, 19.5, 1.75)],
    limbs: [P.line(12, 9, 12.5, 13), P.line(12.5, 13, 13, 17), P.poly([[12.75, 15], [9.25, 17.75]]), P.poly([[12.75, 15], [16.75, 17.25]])],
    stroke: [P.line(2.5, 2.5, 8.5, 2.5), P.poly([[6, 2.5], [10, 3.75], [6.5, 5.5], [10.5, 7.25], [12, 9]])],
    sec: [P.circle(13.25, 19.5, 1.75)],
  });
}
{
  mk({
    name: "skydiving",
    tags: ["skydiving", "freefall", "sky dive", "跳伞", "高空跳伞", "自由落体"],
    heads: [head(12, 5)],
    limbs: [
      P.line(12, 8, 12, 13.5),
      P.poly([[12, 9.5], [7.5, 9], [5, 5.25]]),
      P.poly([[12, 9.5], [16.5, 9], [19, 5.25]]),
      P.poly([[12, 13.5], [8.25, 16], [6.75, 20.5]]),
      P.poly([[12, 13.5], [15.75, 16], [17.25, 20.5]]),
    ],
    stroke: [P.line(3, 12.5, 3, 15.5), P.line(21, 12.5, 21, 15.5)],
    sec: [P.circle(12, 5, 2)],
  });
}
{
  const wing = P.d("M2.5 8.5C5 3.5 19 3.5 21.5 8.5C18 7 6 7 2.5 8.5Z");
  const lines = [P.line(3.5, 8.25, 10.75, 15.5), P.line(20.5, 8.25, 13.25, 15.5)];
  mk({
    name: "paragliding",
    tags: ["paragliding", "paraglider", "parapente", "滑翔伞", "伞翼滑翔", "飞行伞"],
    heads: [head(12, 16, 1.6)],
    limbs: [P.poly([[12, 17.75], [12.5, 20.25], [15.25, 20.5]])],
    stroke: [wing, ...lines],
    solids: [wing],
    sec: [wing],
  });
}
{
  const wing = rp([[2.5, 10.5], [12, 5], [21.5, 10.5], [12, 8.5]], 0.6);
  mk({
    name: "hang-gliding",
    tags: ["hang gliding", "hang glider", "delta wing", "悬挂式滑翔", "滑翔翼", "三角翼"],
    heads: [head(17.25, 18.5, 1.6)],
    limbs: [P.line(7, 18.5, 14.75, 18.5)],
    stroke: [wing, P.poly([[9, 15.5], [12, 8.5], [15, 15.5]]), P.line(8.25, 15.5, 15.75, 15.5), P.line(12, 8.5, 12, 18.5)],
    solids: [wing],
    sec: [wing],
  });
}
{
  const canopy = P.d("M9 9.5a6 5.5 0 0 1 12 0c-1-.75-2-.75-3 0s-2 .75-3 0-2-.75-3 0-2 .75-3 0Z");
  mk({
    name: "base-jumping",
    tags: ["base jumping", "base jump", "parachute", "低空跳伞", "定点跳伞", "跳伞"],
    heads: [head(15, 16, 1.5)],
    limbs: [P.line(15, 17.75, 15, 21)],
    stroke: [P.poly([[2.5, 21.5], [2.5, 8], [6.5, 8]]), canopy, P.line(9.25, 10, 14, 14.75), P.line(20.75, 10, 16, 14.75)],
    solids: [canopy],
    sec: [canopy],
  });
}
{
  const cable = P.line(2.5, 4, 21.5, 9.5);
  mk({
    name: "zipline",
    tags: ["zipline", "zip line", "flying fox", "cable ride", "滑索", "飞索", "溜索"],
    heads: [head(11, 12.5, 1.5)],
    limbs: [P.poly([[9, 10.5], [10, 15]]), P.poly([[13, 10.5], [12, 15]]), P.line(11, 15, 11, 18.5), P.poly([[11, 18.5], [9.75, 21.5]]), P.poly([[11, 18.5], [12.5, 21.5]])],
    stroke: [cable, P.circle(11, 6.75, 1.25), P.line(11, 8, 11, 10.5), P.line(9, 10.5, 13, 10.5)],
    sec: [P.circle(11, 12.5, 1.5)],
  });
}
{
  const box = P.rect(12, 14.5, 9.5, 7, 1.25);
  mk({
    name: "parkour",
    tags: ["parkour", "freerunning", "vault", "跑酷", "自由奔跑", "翻越"],
    heads: [head(16, 7.5)],
    limbs: [P.poly([[14.5, 14.5], [13.5, 10.5]]), P.line(13.5, 10.5, 7.5, 9.75), P.poly([[7.5, 9.75], [4.5, 13], [2.75, 12]]), P.poly([[7.5, 9.75], [4.75, 7.25], [2.75, 8.25]])],
    stroke: [box],
    solids: [box],
    sec: [box],
  });
  alias("parkour", "freerunning");
}
{
  const bike = [
    P.circle(5.5, 16.5, 3.5),
    P.circle(18.5, 16.5, 3.5),
    P.poly([[5.5, 16.5], [9.5, 12], [14.5, 12.5], [18.5, 16.5]]),
    P.poly([[16.5, 7.5], [18.5, 16.5]]),
    P.line(15, 7.5, 18, 7),
    P.line(8, 10, 13, 10),
    P.d("M15.25 11.5c1.25-.75 3.5-.75 5 .75"),
    P.rect(9.5, 12.5, 4, 3, 0.75),
  ];
  const tilted = bike.map((p) => tf(p, { rot: -10, s: 0.96, cx: 12, cy: 13 }));
  mk({
    name: "motocross",
    tags: ["motocross", "dirt bike", "motorbike", "越野摩托", "摩托车越野", "摩托车"],
    stroke: tilted,
    fill: (h) => h.union(bands(h, tilted, 2.75), bands(h, tilted.slice(0, 2), 3.75), solid(h, tilted[7])),
    sec: tilted.slice(0, 2),
  });
}
{
  const bike = [
    P.circle(6, 15, 3.25),
    P.circle(18, 15, 3.25),
    P.poly([[6, 15], [11.5, 15], [9.5, 9.5]], true),
    P.poly([[9.5, 9.5], [16, 9.5], [11.5, 15]]),
    P.poly([[16, 9.5], [18, 15]]),
    P.poly([[15, 7], [16, 9.5]]),
    P.line(13.75, 7, 16.5, 7),
    P.line(8.25, 8.5, 10.75, 8.5),
  ];
  const tilted = bike.map((p) => tf(p, { rot: -20, s: 0.9, cx: 12, cy: 11, dy: -1 }));
  const arc = P.d("M3 21c3-2.5 6-3.5 9-3.5");
  mk({
    name: "bmx-trick",
    tags: ["bmx trick", "bmx", "bike stunt", "小轮车", "小轮车特技", "自行车特技"],
    stroke: [...tilted, arc],
    sec: tilted.slice(0, 2),
  });
}
{
  const cliff = rp([[2.5, 21.5], [2.5, 10], [8, 10], [9.25, 14.5], [10, 21.5]], 0.75);
  mk({
    name: "cliff-diving",
    tags: ["cliff diving", "high diving", "cliff jump", "悬崖跳水", "高台跳水", "跳崖"],
    heads: [head(16.6, 8.5, 1.6)],
    limbs: [P.poly([[9, 3], [14.5, 9.75], [18.75, 14]])],
    stroke: [cliff, P.d("M12.5 20c1.5-1 3-1 4.5 0s3 1 4.5 0")],
    solids: [cliff],
    sec: [cliff],
  });
}

// =====================================================================
// §62 Esports
// =====================================================================
alias("keyboard", "gaming-keyboard");
alias("mouse", "gaming-mouse");
alias("headset", "gaming-headset");
alias("tournament", "esports-tournament");
alias("game-stream", "streaming-game");
alias("map", "game-map");
/** Head-and-shoulders bust wearing a headset. */
function gamer(cx, cy, k = 1) {
  const r = 3 * k;
  const band = 5 * k;
  return {
    head: P.circle(cx, cy, r),
    gear: [
      P.d(`M${cx - band} ${cy + 0.5 * k}a${band} ${band} 0 0 1 ${2 * band} 0`),
      P.rect(cx - band - 1, cy, 2, 3.5 * k, 1),
      P.rect(cx + band - 1, cy, 2, 3.5 * k, 1),
    ],
  };
}
{
  const g = gamer(12, 8.25);
  const mic = P.d("M7 11.75c0 1.25 1 2 2.5 2");
  const body = P.d("M4.5 21c.6-3.7 3.7-5.75 7.5-5.75s6.9 2.05 7.5 5.75");
  mk({
    name: "esports-player",
    tags: ["esports player", "pro gamer", "gamer", "电竞选手", "职业玩家", "玩家"],
    stroke: [g.head, ...g.gear, mic, body],
    solids: [g.head, g.gear[1], g.gear[2]],
    sec: [g.head],
  });
}
{
  const g = gamer(12, 7.5, 0.8);
  const body = P.d("M6.75 20c.5-3 2.6-4.75 5.25-4.75s4.75 1.75 5.25 4.75");
  const side = [P.circle(4.75, 10.5, 1.9), P.circle(19.25, 10.5, 1.9), P.d("M2.25 18.5c.25-1.75 1.25-3 3-3.25"), P.d("M21.75 18.5c-.25-1.75-1.25-3-3-3.25")];
  mk({
    name: "esports-team",
    tags: ["esports team", "gaming team", "squad", "电竞战队", "战队", "电竞团队"],
    stroke: [g.head, ...g.gear, body, ...side],
    solids: [g.head, side[0], side[1]],
    sec: [g.head],
  });
}
{
  const screen = P.rect(3.5, 2.5, 17, 11, 2);
  const pad = P.d(capsule([9.5, 8], [14.5, 8], 3.5));
  const stage = rp([[2.5, 17.5], [21.5, 17.5], [20, 21], [4, 21]], 0.75);
  mk({
    name: "esports-stage",
    tags: ["esports stage", "esports arena", "gaming stage", "big screen", "电竞舞台", "电竞场馆", "电竞馆"],
    stroke: [screen, pad, P.line(8, 13.5, 8, 17.5), P.line(16, 13.5, 16, 17.5), stage],
    solids: [screen, stage],
    knock: [pad],
    sec: [screen],
  });
  alias("esports-stage", "esports-arena");
}
{
  const people = [P.circle(6, 13, 2), P.d("M2.5 20.75a3.5 3.5 0 0 1 7 0"), P.circle(18, 13, 2), P.d("M14.5 20.75a3.5 3.5 0 0 1 7 0")];
  const arrows = [P.line(6, 4, 17.5, 4), P.poly([[15.25, 1.75], [17.5, 4], [15.25, 6.25]]), P.line(18, 8.25, 6.5, 8.25), P.poly([[8.75, 6], [6.5, 8.25], [8.75, 10.5]])];
  mk({
    name: "matchmaking",
    tags: ["matchmaking", "find match", "pairing", "匹配", "匹配对手", "组队匹配"],
    stroke: [...people, ...arrows],
    solids: [people[0], people[2]],
    sec: [people[0], people[2]],
  });
}
{
  const star = rp(burst(12, 5.5, 3.5, 1.5, 5), 0.35);
  const chev = [P.poly([[5.5, 14], [12, 10], [18.5, 14]]), P.poly([[5.5, 19.5], [12, 15.5], [18.5, 19.5]])];
  mk({
    name: "ranked-match",
    tags: ["ranked match", "ranked", "rank", "competitive", "排位赛", "排位", "段位"],
    stroke: [star, ...chev],
    solids: [star],
    w: 3,
    sec: [star],
  });
}
/** A leaf (lens) from base b along angle a (deg), length L, width W. */
function leaf([bx, by], a, L = 3.75, W = 1.9) {
  const r = (a * Math.PI) / 180;
  const ux = Math.cos(r);
  const uy = Math.sin(r);
  const tx = bx + ux * L;
  const ty = by + uy * L;
  const mx = bx + ux * (L / 2);
  const my = by + uy * (L / 2);
  const f = (n) => n.toFixed(2);
  return P.d(`M${f(bx)} ${f(by)}Q${f(mx - uy * W)} ${f(my + ux * W)} ${f(tx)} ${f(ty)}Q${f(mx + uy * W)} ${f(my - ux * W)} ${f(bx)} ${f(by)}Z`);
}
{
  const stemL = P.d("M10 20.5C5 19 3 13.5 5.25 7");
  const stemR = P.d("M14 20.5C19 19 21 13.5 18.75 7");
  const leavesL = [leaf([5.25, 7.25], -110, 3.25, 1.6), leaf([4.75, 11.5], -150, 3.5), leaf([5.25, 15.75], 170), leaf([7.75, 18.75], 135)];
  const leavesR = leavesL.map((l) => tf(l, { s: 1 })).map((l) => {
    const item = H.paper.PathItem.create(l.d);
    item.scale(-1, 1, H.pt(12, 12));
    const d = item.getPathData(null, 2);
    item.remove();
    return P.d(d);
  });
  const star = rp(burst(12, 11, 3.6, 1.6, 5), 0.35);
  mk({
    name: "victory",
    tags: ["victory", "win", "laurel", "winner", "胜利", "获胜", "桂冠"],
    stroke: [stemL, stemR, ...leavesL, ...leavesR, star],
    solids: [...leavesL, ...leavesR, star],
    sec: [star],
  });
}
{
  const shield = P.d("M12 2.75l7.5 2.75v6c0 4.75-3.25 8.25-7.5 9.75-4.25-1.5-7.5-5-7.5-9.75v-6Z");
  const crack = P.poly([[12, 3], [10.25, 8.25], [13.75, 11.5], [11, 16], [12, 21]]);
  mk({
    name: "defeat",
    tags: ["defeat", "lose", "lost", "broken shield", "失败", "战败", "输了"],
    stroke: [shield, crack],
    solids: [shield],
    knock: [crack],
    knockW: 1.75,
    sec: [shield],
  });
}
const sword = (flip) => {
  const m = ([x, y]) => (flip ? [24 - x, y] : [x, y]);
  return [P.poly([m([3.5, 3.5]), m([15, 15])]), P.poly([m([12.75, 17.25]), m([17.25, 12.75])]), P.poly([m([15, 15]), m([19.5, 19.5])]), P.poly([m([3.5, 3.5]), m([3.5, 6]), m([14, 16.5])]), P.dot(...m([20.25, 20.25]), 0.5)];
};
{
  const sw = [...sword(false).slice(0, 3), ...sword(true).slice(0, 3)];
  mk({
    name: "score-kill",
    tags: ["kill", "score kill", "eliminate", "crossed swords", "击杀", "击杀数", "人头"],
    stroke: [P.poly([[3.5, 3.5], [15, 15]]), P.poly([[20.5, 3.5], [9, 15]]), P.line(12.75, 17.25, 17.25, 12.75), P.line(11.25, 17.25, 6.75, 12.75), P.line(15, 15, 19.75, 19.75), P.line(9, 15, 4.25, 19.75)],
    sec: (h) => h.union(h.band(P.line(3.5, 3.5, 15, 15), 3), h.band(P.line(20.5, 3.5, 9, 15), 3)),
  });
}
{
  const skull = P.d("M12 3a8 8 0 0 0-8 8c0 2.5 1.2 4.5 3 5.75v2.75a1.5 1.5 0 0 0 1.5 1.5h7a1.5 1.5 0 0 0 1.5-1.5v-2.75c1.8-1.25 3-3.25 3-5.75a8 8 0 0 0-8-8Z");
  const eyes = [P.circle(9, 11.5, 1.5), P.circle(15, 11.5, 1.5)];
  const teeth = [P.line(10.5, 18, 10.5, 21), P.line(13.5, 18, 13.5, 21)];
  mk({
    name: "death",
    tags: ["death", "dead", "skull", "deaths", "死亡", "阵亡", "骷髅"],
    stroke: [skull, ...eyes, ...teeth],
    fill: (h) => h.sub(solid(h, skull), h.disc(9, 11.5, 2.4), h.disc(15, 11.5, 2.4), bands(h, teeth, 1.5)),
    sec: [skull],
  });
}
{
  const a = P.circle(5.5, 17.5, 2.75);
  const b = P.circle(18.5, 6.5, 2.75);
  const pass = P.d("M8.75 16.25C12 15.5 14 13 14.75 8.25");
  const headA = P.poly([[12.5, 9.5], [14.75, 7], [17, 9.5]]);
  mk({
    name: "assist",
    tags: ["assist", "assists", "pass", "helper", "助攻", "助攻数", "传球"],
    stroke: [a, b, P.d("M8.5 16.75c4-.25 6.5-3.25 6.5-7.75"), P.poly([[12.75, 10.75], [15, 8.25], [17.25, 10.75]])],
    solids: [a, b],
    sec: [a, b],
  });
}

// =====================================================================
// §63 Mind Sports
// =====================================================================
const pieceBase = P.rect(5.5, 17.75, 13, 3, 1.25);
const piece = (name, tags, outline, details = [], extra = []) =>
  mk({
    name,
    tags,
    stroke: [outline, ...extra, pieceBase, ...details],
    solids: [outline, ...extra.filter((p) => p.t !== "poly"), pieceBase],
    knock: details,
    sec: [outline, pieceBase],
  });
piece(
  "pawn",
  ["pawn", "chess pawn", "chess piece", "兵", "卒", "国际象棋兵", "棋子"],
  P.d("M9.75 11.5c0 2.75-.75 4.75-2 6.25h8.5c-1.25-1.5-2-3.5-2-6.25Z"),
  [],
  [P.circle(12, 7, 3), P.line(8.75, 11.25, 15.25, 11.25)],
);
alias("pawn", "chess-piece");
piece(
  "rook",
  ["rook", "castle", "chess rook", "车", "城堡", "国际象棋车"],
  rp([[6, 3.5], [8.75, 3.5], [8.75, 5.75], [10.6, 5.75], [10.6, 3.5], [13.4, 3.5], [13.4, 5.75], [15.25, 5.75], [15.25, 3.5], [18, 3.5], [18, 8], [15.75, 10], [15.75, 15.5], [17.25, 17.75], [6.75, 17.75], [8.25, 15.5], [8.25, 10], [6, 8]], 0.5),
  [P.line(9.5, 10, 14.5, 10)],
);
piece(
  "bishop",
  ["bishop", "chess bishop", "象", "主教", "国际象棋象"],
  P.d("M12 3.25c2.75 2 4.25 4.6 4.25 6.75a4.25 4.25 0 0 1-2.25 3.75c.1 1.6.85 2.9 2.25 4h-8.5c1.4-1.1 2.15-2.4 2.25-4A4.25 4.25 0 0 1 7.75 10c0-2.15 1.5-4.75 4.25-6.75Z"),
  [P.line(13.75, 6.5, 11.5, 9.25), P.line(10, 13.75, 14, 13.75)],
);
piece(
  "knight",
  ["knight", "horse", "chess", "chess knight", "mind sports", "马", "国际象棋", "棋类"],
  rp([[7.5, 17.75], [8, 15], [10.75, 12], [7, 13.25], [4.75, 11.5], [5.75, 9.25], [9.75, 5.5], [10.75, 2.75], [12.25, 4.25], [16, 6.25], [17.75, 10.5], [17, 17.75]], 0.9),
  [P.dot(11.25, 7.5, 0.4)],
);
alias("knight", "chess", "mind-sports");
piece(
  "queen-piece",
  ["queen", "queen piece", "chess queen", "后", "皇后", "国际象棋后"],
  rp([[7.25, 17.75], [5.25, 8], [9.25, 12], [12, 6], [14.75, 12], [18.75, 8], [16.75, 17.75]], 0.6),
  [P.line(8.5, 15, 15.5, 15)],
  [P.circle(5, 5.5, 1.25), P.circle(12, 3.5, 1.25), P.circle(19, 5.5, 1.25)],
);
piece(
  "king-piece",
  ["king", "king piece", "chess king", "王", "国王", "国际象棋王"],
  P.d("M7.75 17.75L6 11.25a2.5 2.5 0 0 1 2.4-3.25h7.2a2.5 2.5 0 0 1 2.4 3.25l-1.75 6.5Z"),
  [P.line(8.5, 14.5, 15.5, 14.5)],
  [P.line(12, 2.5, 12, 8), P.line(9.75, 4.75, 14.25, 4.75)],
);
{
  const cells = [];
  const c = 17 / 4;
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) if ((r + k) % 2 === 0) cells.push([3.5 + k * c, 3.5 + r * c]);
  const dark = cells.map(([x, y]) => P.rect(x + 1, y + 1, c - 2, c - 2, 0.25));
  const frame = P.rect(3.5, 3.5, 17, 17, 2);
  mk({
    name: "chess-board",
    tags: ["chess board", "chessboard", "checkerboard", "棋盘", "国际象棋棋盘", "跳棋盘"],
    stroke: [frame, ...dark],
    fill: (h) => {
      const light = [];
      for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) if ((r + k) % 2 === 1) light.push(h.rrect(3.5 + k * c + 0.25, 3.5 + r * c + 0.25, c - 0.5, c - 0.5, 0.25));
      return h.sub(h.rrect(2.5, 2.5, 19, 19, 3), h.union(light).intersect(h.rrect(4.5, 4.5, 15, 15, 1)));
    },
    sec: [frame],
  });
}
{
  const frame = P.rect(3, 3, 18, 18, 2);
  const grid = [P.line(9, 3, 9, 21), P.line(15, 3, 15, 5.75), P.line(15, 12.25, 15, 21), P.line(3, 15, 21, 15), P.line(3, 9, 11.75, 9), P.line(18.25, 9, 21, 9)];
  const white = P.circle(15, 9, 2.5);
  const black = [P.circle(9, 15, 2.25), P.dot(9, 15, 1)];
  mk({
    name: "go-board",
    tags: ["go board", "go game", "weiqi", "baduk", "围棋", "围棋棋盘", "棋盘"],
    stroke: [frame, ...grid, white, ...black],
    fill: (h) => h.sub(h.rrect(2, 2, 20, 20, 3), bands(h, grid, 1.25), h.disc(15, 9, 3.75), h.sub(h.disc(9, 15, 4.25), h.disc(9, 15, 3.25))),
    sec: [frame],
  });
  alias("go-board", "go-game");
}
{
  const front = P.circle(9.25, 14.5, 6.25);
  const backFull = P.circle(15.25, 9, 5.75);
  const gap = H.disc(9.25, 14.5, 8.25);
  const back = clipPrims([backFull], gap);
  gap.remove();
  const shine = P.d("M6 13a3.5 3.5 0 0 1 2.25-2.75");
  mk({
    name: "go-stone",
    tags: ["go stone", "weiqi stone", "black and white stones", "围棋子", "棋子", "黑白子"],
    stroke: [front, shine, ...back],
    fill: (h) => h.union(h.sub(h.disc(9.25, 14.5, 7.25), h.band(shine, 1.5)), h.sub(h.band(backFull, 2.5), h.disc(9.25, 14.5, 8.25))),
    sec: [front],
  });
}
{
  const chip = P.circle(12, 12, 9.25);
  const inner = P.circle(12, 12, 4.5);
  const marks = Array.from({ length: 6 }, (_, i) => {
    const a = ((i * 60 - 90) * Math.PI) / 180;
    return P.line(12 + 6.5 * Math.cos(a), 12 + 6.5 * Math.sin(a), 12 + 9.25 * Math.cos(a), 12 + 9.25 * Math.sin(a));
  });
  mk({
    name: "poker",
    tags: ["poker", "poker chip", "casino chip", "texas holdem", "扑克", "德州扑克", "筹码"],
    stroke: [chip, inner, ...marks],
    fill: (h) => h.sub(h.disc(12, 12, 10.25), h.band(inner, 1.5), bands(h, marks, 1.5)),
    sec: [chip],
  });
}
{
  const t1 = { rot: -12, cx: 9.5, cy: 12 };
  const t2 = { rot: 10, cx: 14.5, cy: 13 };
  const backCard = tf(P.rect(4, 3, 11, 16, 2), t1);
  const frontCard = tf(P.rect(9, 5, 11, 16, 2), t2);
  const heart = tf(P.d("M14.5 16s-2.75-1.6-2.75-3.6a1.5 1.5 0 0 1 2.75-.8 1.5 1.5 0 0 1 2.75.8c0 2-2.75 3.6-2.75 3.6Z"), t2);
  const gap = H.union(H.area(frontCard), H.band(frontCard, 4));
  const back = clipPrims([backCard], gap);
  gap.remove();
  mk({
    name: "playing-cards",
    tags: ["playing cards", "cards", "card game", "bridge", "扑克牌", "纸牌", "桥牌"],
    stroke: [frontCard, heart, ...back],
    fill: (h) => h.union(h.sub(solid(h, frontCard), solid(h, heart, 0.1).subtract(h.disc(0, 0, 0.01)) && h.band(heart, 1.5)), h.sub(solid(h, backCard), h.area(frontCard), h.band(frontCard, 4))),
    sec: [frontCard],
  });
  alias("playing-cards", "bridge-game");
}
{
  const face = P.rect(5, 2.5, 14, 16.5, 2.5);
  const edge = P.d("M5 16.5v2a2.5 2.5 0 0 0 2.5 2.5h9a2.5 2.5 0 0 0 2.5-2.5v-2");
  const zhong = [P.rect(8.5, 8, 7, 4.5, 0.75), P.line(12, 5.25, 12, 15.5)];
  mk({
    name: "mahjong-tile",
    tags: ["mahjong tile", "mahjong", "麻将", "麻将牌", "红中"],
    stroke: [face, edge, ...zhong],
    fill: (h) => h.sub(h.union(solid(h, face), h.band(edge, 2.5), h.rrect(4, 15, 16, 7, 3.25)), bands(h, zhong, 1.5), h.band(P.line(5.5, 19.25, 18.5, 19.25), 0.01)),
    sec: [face],
  });
  alias("mahjong-tile", "mahjong");
}
{
  const disc = P.circle(12, 12, 9.25);
  const ring = P.circle(12, 12, 6.5);
  const crown = rp([[8.5, 14.5], [7.75, 9.5], [10.25, 11.5], [12, 8.5], [13.75, 11.5], [16.25, 9.5], [15.5, 14.5]], 0.5);
  mk({
    name: "checkers",
    tags: ["checkers", "draughts", "checker king", "跳棋", "国际跳棋", "西洋跳棋"],
    stroke: [disc, ring, crown],
    fill: (h) => h.union(h.sub(h.disc(12, 12, 10.25), h.band(ring, 1.5)), h.sub(h.disc(12, 12, 5), solid(h, crown, 0.75)).subtract(h.disc(0, 0, 0.01)) && h.sub(h.disc(12, 12, 10.25), h.band(ring, 1.5), h.band(crown, 1.5))),
    sec: [disc],
  });
}
{
  const die = P.rect(2.5, 9, 11.5, 11.5, 2.5);
  const pips = [P.dot(5.5, 12, 0.6), P.dot(8.25, 14.75, 0.6), P.dot(11, 17.5, 0.6)];
  const token = [P.circle(18, 6.25, 2.5), P.d("M16.5 9.25l-2 11.25h7l-2-11.25")];
  mk({
    name: "board-game",
    tags: ["board game", "tabletop game", "dice", "game piece", "桌游", "棋盘游戏", "骰子"],
    stroke: [die, ...pips, ...token],
    fill: (h) => h.union(h.sub(solid(h, die), ...pips.map((d) => h.disc(d.x, d.y, 1.25))), solid(h, token[0]), solid(h, P.d("M16.5 9.25l-2 11.25h7l-2-11.25Z"))),
    sec: [die],
  });
}

// =====================================================================
// §64–§66 shared: bases from earlier sets, glyphs and small shapes
// =====================================================================
const look = (() => {
  const fs = require("node:fs");
  const path = require("node:path");
  const map = new Map();
  for (const f of fs.readdirSync(__dirname).filter((f) => /^\d+-/.test(f) && parseInt(f, 10) < 116)) {
    const mod = require(path.resolve(__dirname, f));
    for (const d of Array.isArray(mod) ? mod : mod.defs) map.set(d.name, d);
  }
  for (const d of coreDefs) map.set(d.name, d);
  return (name) => {
    const d = map.get(name);
    if (!d) throw new Error(`missing base ${name}`);
    return d;
  };
})();
const referee = look("referee");
const whistle = look("whistle");
const match = look("match");
const calendar = look("calendar");
const stadium = look("stadium");
Object.assign(G, {
  flag: [P.line(15.25, 14.25, 15.25, 21.75), rp([[15.25, 14.5], [21.25, 16.75], [15.25, 19]], 0.5)],
  four: [P.poly([[19.5, 21.5], [19.5, 14.5], [15, 19.25], [21.5, 19.25]])],
  play: [P.poly([[16, 14.75], [21, 18], [16, 21.25]], true)],
  trophy: [P.d("M15.5 14.5h5v2a2.5 2.5 0 0 1-5 0Z"), P.line(18, 19, 18, 20.75), P.line(16, 21.25, 20, 21.25)],
  pin: [P.d("M18 21.5s3-2.5 3-5a3 3 0 0 0-6 0c0 2.5 3 5 3 5Z"), P.dot(18, 16.5, 0.5)],
  equal: [P.line(15, 16.5, 21, 16.5), P.line(15, 19.5, 21, 19.5)],
});
/** Rounded rect path data, rotated about its centre. */
const rrD = (cx, cy, w, hh, r, rot = 0) => {
  const it = new H.paper.Path.Rectangle({ point: [cx - w / 2, cy - hh / 2], size: [w, hh], radius: r });
  if (rot) it.rotate(rot, H.pt(cx, cy));
  const d = it.getPathData(null, 2);
  it.remove();
  return d;
};
const rotPrims = (prims, deg, at = [12, 12]) =>
  prims.map((p) => {
    if (p.t === "dot") {
      const q = H.pt(p.x, p.y).rotate(deg, H.pt(...at));
      return P.dot(+q.x.toFixed(2), +q.y.toFixed(2), p.r);
    }
    const it = p.t === "d" ? H.paper.PathItem.create(p.d) : new H.paper.Path({ segments: p.pts, closed: p.closed });
    it.rotate(deg, H.pt(...at));
    const d = it.getPathData(null, 2);
    it.remove();
    return P.d(d);
  });
const shieldD = (x0, y0, w, hgt) => {
  const f = (n) => Math.round(n * 100) / 100;
  const cx = x0 + w / 2;
  return `M${f(cx)} ${f(y0)}L${f(x0 + w)} ${f(y0 + hgt * 0.15)}V${f(y0 + hgt * 0.5)}C${f(x0 + w)} ${f(y0 + hgt * 0.78)} ${f(cx + w * 0.25)} ${f(y0 + hgt * 0.92)} ${f(cx)} ${f(y0 + hgt)}C${f(cx - w * 0.25)} ${f(y0 + hgt * 0.92)} ${f(x0)} ${f(y0 + hgt * 0.78)} ${f(x0)} ${f(y0 + hgt * 0.5)}V${f(y0 + hgt * 0.15)}Z`;
};
const arcD = (cx, cy, r, a0, a1) => {
  const pt = (a) => [+(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(2), +(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(2)];
  const [x0, y0] = pt(a0);
  const [x1, y1] = pt(a1);
  return `M${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};
/** A bracket arm: two entries joined and fed forward. */
const arm = (x0, x1, yA, yB) => P.poly([[x0, yA], [x1, yA], [x1, yB], [x0, yB]]);

// =====================================================================
// §64 Referee & Officiating
// =====================================================================
alias("referee", "umpire", "judge");
badge(referee, G.flag, { name: "line-judge", tags: ["line judge", "linesman", "flag", "边线裁判", "巡边员", "边裁"] });
alias("line-judge", "assistant-referee");
badge(referee, G.four, { name: "fourth-official", tags: ["fourth official", "board", "substitution board", "第四官员", "第四裁判", "换人牌"] });
{
  const card = (marks, name, tags) => {
    const c = P.d(rrD(12, 12, 11, 16, 1.75, 12));
    const m = rotPrims(marks, 12);
    mk({ name, tags, stroke: [c, ...m], solids: [c], knock: m, sec: [c] });
  };
  card([P.line(12, 7.5, 12, 12.5), P.dot(12, 16, 0.5)], "yellow-card", ["yellow card", "caution", "booking", "黄牌", "警告", "黄牌警告"]);
  card([P.line(9.5, 9.5, 14.5, 14.5), P.line(14.5, 9.5, 9.5, 14.5)], "red-card", ["red card", "sending off", "ejection", "红牌", "罚下", "红牌罚下"]);
  card([P.poly([[9, 12.25], [11.25, 14.5], [15, 10]])], "green-card", ["green card", "fair play", "temporary suspension", "绿牌", "公平竞赛", "绿牌示意"]);
}
{
  const goal = P.poly([[3, 13.5], [3, 4], [21, 4], [21, 13.5]]);
  const ball = P.circle(12, 17.5, 3);
  const spot = [P.line(5.5, 21.5, 8, 21.5), P.line(16, 21.5, 18.5, 21.5)];
  mk({ name: "penalty", tags: ["penalty", "penalty kick", "spot kick", "点球", "罚球", "点球大战"], stroke: [goal, ball, ...spot], solids: [ball], sec: [P.rect(3, 4, 18, 9.5, 0)] });
}
badge(whistle, "alert", { name: "foul", tags: ["foul", "infringement", "free kick", "犯规", "犯规判罚", "侵犯"] });
badge(whistle, "x", { name: "violation", tags: ["violation", "rule breach", "infraction", "违规", "违例", "违反规则"] });
add(withSlash(whistle, { name: "no-call", tags: ["no call", "play on", "no foul", "未判罚", "不判", "继续比赛"] }));
const tHands = (x, y, w, stem, t = 4.5) => {
  const top = P.rect(x, y, w, t, t / 2);
  const st = P.rect(x + w / 2 - t / 2, y + t - 0.5, t, stem, t / 2);
  return [top, st];
};
{
  const t = tHands(3, 3, 18, 15);
  mk({ name: "timeout-signal", tags: ["timeout signal", "time out", "t sign", "暂停手势", "暂停", "叫暂停"], stroke: t, solids: t, sec: t });
}
{
  const t = tHands(2.5, 2.5, 14, 11.5, 4);
  // A smaller T, kept clear of the badge zone; only the badged icon is published.
  const base = { stroke: t, fill: (h) => h.union(t.map((p) => solid(h, p))), secondary: (h) => h.union(t.map((p) => h.area(p))) };
  badge(base, G.whistle, { name: "technical-foul", tags: ["technical foul", "technical", "t foul", "技术犯规", "技犯", "技术性犯规"] });
}
{
  const limbs = [P.line(6, 7.5, 6, 14), P.poly([[4.5, 20.5], [6, 14], [8, 20.5]]), P.line(6, 9, 11.5, 11), P.line(6, 9, 11.5, 8)];
  const arrow = [P.line(14, 12, 21, 12), P.poly([[18, 9], [21, 12], [18, 15]])];
  const hd = head(6, 4.75);
  mk({ name: "advantage", tags: ["advantage", "play on", "advantage rule", "有利", "有利原则", "继续比赛"], heads: [hd], limbs, stroke: arrow, sec: [hd] });
}
{
  const screen = P.rect(2.5, 3.5, 15.5, 11, 2);
  const play = P.poly([[8.75, 6.5], [12.75, 9], [8.75, 11.5]], true);
  const stand = P.line(7, 18.5, 11, 18.5);
  const lens = P.circle(17, 16.5, 3.25);
  const handle = P.line(19.5, 19, 21.5, 21);
  mk({
    name: "video-review",
    tags: ["video review", "replay review", "monitor review", "视频回放复核", "视频复核", "回看"],
    stroke: [screen, play, stand, lens, handle],
    fill: (h) => h.union(h.sub(solid(h, screen), h.disc(17, 16.5, 5.75), bands(h, [play], 1.5)), bands(h, [stand, lens, handle])),
    sec: [screen],
  });
}
alias("replay", "instant-replay");
{
  const box = P.d("M4 8.5v-3A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 14.5v-2");
  const tip = P.poly([[2, 14.25], [4, 12.25], [6, 14.25]]);
  const hands = [P.line(8, 20.5, 16, 20.5)];
  mk({ name: "var-review", tags: ["var review", "var", "video assistant referee", "VAR 复核", "视频助理裁判", "VAR"], stroke: [box, tip, ...hands], sec: [P.rect(4, 4, 16, 12, 1.5)] });
}
const challenge = (() => {
  const pole = P.line(5, 3, 5, 21.5);
  const flag = P.d("M5 4c3-1.5 5 1 8 0s4-1 6-.5v8c-2-.5-3-.5-6 .5s-5-1.5-8 0Z");
  return mk({ name: "challenge", tags: ["challenge", "coach challenge", "review request", "挑战", "提出挑战", "申诉"], stroke: [pole, flag], solids: [flag], sec: [flag] });
})();
badge(challenge, "check", { name: "challenge-success", tags: ["challenge success", "challenge upheld", "overturned", "挑战成功", "改判", "申诉成功"] });
badge(challenge, "x", { name: "challenge-failed", tags: ["challenge failed", "call stands", "challenge lost", "挑战失败", "维持原判", "申诉失败"] });
{
  const hd = P.d(rrD(8.5, 8.5, 11, 5, 1.25, -45));
  const handle = P.line(10.75, 10.75, 19.5, 19.5);
  const block = P.rect(2.5, 18.5, 10, 3, 1);
  mk({ name: "decision", tags: ["decision", "ruling", "verdict", "判决", "裁决", "判定"], stroke: [hd, handle, block], solids: [hd, block], sec: [hd, block] });
}

// =====================================================================
// §65 Match & Competition
// =====================================================================
alias("tournament", "contest");
// The naming guide spells the live-match entity "match-live".
alias("live-match", "match-live");
{
  const arcs = [P.d(arcD(12, 12, 9, -80, 30)), P.d(arcD(12, 12, 9, 50, 150)), P.d(arcD(12, 12, 9, 170, 260))];
  const one = P.poly([[10.25, 9.25], [12.75, 7.5], [12.75, 16.5]]);
  mk({
    name: "round",
    tags: ["round", "stage", "matchday", "轮次", "回合", "比赛轮次"],
    stroke: [...arcs, one],
    fill: (h) => h.union(h.band(arcs[0], 3.5), bands(h, [arcs[1], arcs[2], one])),
    sec: (h) => h.disc(12, 12, 9),
  });
}
{
  const lanes = [P.line(7, 4, 21.5, 4), P.line(7, 9.33, 21.5, 9.33), P.line(7, 14.67, 21.5, 14.67), P.line(7, 20, 21.5, 20)];
  const brace = P.poly([[4.5, 4], [2.5, 4], [2.5, 20], [4.5, 20]]);
  const runners = [P.circle(11, 6.67, 1.25), P.circle(16, 12, 1.25), P.circle(13.5, 17.33, 1.25)];
  mk({ name: "heat", tags: ["heat", "preliminary heat", "race group", "预赛分组", "预赛", "分组赛"], stroke: [...lanes, brace, ...runners], solids: runners, sec: runners });
}
{
  const sq = P.rect(3, 3, 18, 18, 4.5);
  const q = [P.circle(12, 11.5, 4.25), P.line(13.75, 13.25, 16.5, 16)];
  mk({ name: "qualifier", tags: ["qualifier", "qualification", "qualifying round", "预选赛", "资格赛", "晋级赛"], stroke: [sq, ...q], solids: [sq], knock: q, sec: [sq] });
  alias("qualifier", "qualification");
}
{
  const boxes = [P.rect(2.5, 4, 8.5, 16, 2), P.rect(13, 4, 8.5, 16, 2)];
  const teams = [P.circle(6.75, 9, 1.5), P.circle(6.75, 15, 1.5), P.circle(17.25, 9, 1.5), P.circle(17.25, 15, 1.5)];
  mk({ name: "group-stage", tags: ["group stage", "groups", "pool", "小组赛", "分组", "小组"], stroke: [...boxes, ...teams], solids: teams, sec: boxes });
}
{
  const a = P.poly([[3, 6], [10, 6], [10, 18], [7.5, 18]]);
  const out = [P.line(10, 12, 20.5, 12), P.poly([[17.5, 9], [20.5, 12], [17.5, 15]])];
  const x = [P.line(2.5, 16.5, 5.5, 19.5), P.line(5.5, 16.5, 2.5, 19.5)];
  mk({ name: "knockout", tags: ["knockout", "elimination", "knockout stage", "淘汰赛", "淘汰", "淘汰阶段"], stroke: [a, ...out, ...x], sec: (h) => h.areaD("M3 6h7v12H3Z") });
}
{
  const br = [arm(2.5, 6.5, 4, 9), arm(2.5, 6.5, 15, 20), arm(6.5, 10.5, 6.5, 17.5), P.line(10.5, 12, 13, 12)];
  const cup = P.d("M14 5h7v4a3.5 3.5 0 0 1-7 0Z");
  const stem = [P.line(17.5, 12.5, 17.5, 16.5), P.line(15, 17.5, 20, 17.5)];
  mk({ name: "playoff", tags: ["playoff", "playoffs", "postseason", "季后赛", "附加赛", "季后赛季"], stroke: [...br, cup, ...stem], solids: [cup], sec: [cup] });
  alias("playoff", "postseason");
}
{
  const one = P.poly([[3.5, 5.5], [6, 3.5], [6, 11.5]]);
  const slash = P.line(8, 20.5, 16, 3.5);
  const four = P.poly([[19.5, 21], [19.5, 13], [14.5, 18.5], [21, 18.5]]);
  mk({ name: "quarterfinal", tags: ["quarterfinal", "quarter final", "last eight", "四分之一决赛", "八强赛", "1/4决赛"], stroke: [one, slash, four], sec: (h) => h.disc(17.5, 17, 3.5) });
  const two = P.d("M14.75 15.25a2.75 2.75 0 0 1 5.5 0c0 1.5-1 2.5-2.25 3.75L15 21h6");
  mk({ name: "semifinal", tags: ["semifinal", "semi final", "last four", "半决赛", "四强赛", "1/2决赛"], stroke: [one, slash, two], sec: (h) => h.disc(17.5, 17, 3.5) });
}
{
  const br = [arm(2.5, 7.5, 6, 18), P.line(7.5, 12, 11, 12)];
  const crown = rp([[12.5, 16.5], [12.5, 8], [15.25, 11], [17.25, 7], [19.25, 11], [21.5, 8], [21.5, 16.5]], 0.5);
  mk({ name: "final", tags: ["final", "grand final", "championship final", "决赛", "总决赛", "冠军争夺"], stroke: [...br, crown], solids: [crown], sec: [crown] });
}
{
  const ribbon = [P.line(7, 2.5, 10, 9), P.line(17, 2.5, 14, 9)];
  const medal = P.circle(12, 15, 6.25);
  const three = P.d("M10 12h3.75l-2 2.25c1.5 0 2.5.75 2.5 2s-1 2.25-2.25 2.25c-1 0-1.75-.5-2.25-1.25");
  mk({ name: "bronze-match", tags: ["bronze match", "third place", "third place playoff", "铜牌赛", "季军赛", "三四名决赛"], stroke: [...ribbon, medal, three], solids: [medal], knock: [three], sec: [medal] });
}
badge(match, G.repeat, { name: "match-series", tags: ["match series", "series", "multiple matches", "系列赛", "多场对决", "系列对决"] });
{
  const dots = [P.circle(4.75, 12, 2.75), P.circle(12, 12, 2.75), P.circle(19.25, 12, 2.75)];
  mk({ name: "best-of-three", tags: ["best of three", "bo3", "two out of three", "三局两胜", "三局两胜制", "BO3"], stroke: dots, solids: dots.slice(0, 2), sec: dots });
  const five = [P.circle(5, 8.5, 2.5), P.circle(12, 8.5, 2.5), P.circle(19, 8.5, 2.5), P.circle(8.5, 15.5, 2.5), P.circle(15.5, 15.5, 2.5)];
  mk({ name: "best-of-five", tags: ["best of five", "bo5", "three out of five", "五局三胜", "五局三胜制", "BO5"], stroke: five, solids: five.slice(0, 3), sec: five });
}
badge(look("home"), G.ball, { name: "home-match", tags: ["home match", "home game", "home fixture", "主场比赛", "主场", "主场作战"] });
badge(look("home"), "share", { name: "away-match", tags: ["away match", "away game", "road game", "客场比赛", "客场", "客场作战"] });
badge(stadium, G.equal, { name: "neutral-venue", tags: ["neutral venue", "neutral ground", "neutral site", "中立场地", "中立场", "第三方场地"] });
badge(match, "heart", { name: "friendly-match", tags: ["friendly match", "friendly", "exhibition game", "友谊赛", "热身赛", "友好比赛"] });
badge(match, "star", { name: "exhibition", tags: ["exhibition", "showcase", "all star game", "表演赛", "全明星赛", "展示赛"] });
badge(match, G.trophy, { name: "championship-match", tags: ["championship match", "title match", "title decider", "冠军赛", "争冠赛", "冠军争夺战"] });
badge(calendar, G.play, { name: "preseason", tags: ["preseason", "pre season", "warm up season", "季前赛", "季前", "热身赛季"] });
badge(calendar, G.ball, { name: "regular-season", tags: ["regular season", "season", "league season", "常规赛", "常规赛季", "联赛赛季"] });

// =====================================================================
// §66 Tournament Management
// =====================================================================
{
  const l = [arm(2.5, 6.5, 6, 18), P.line(6.5, 12, 9, 12)];
  const r = [P.poly([[21.5, 6], [17.5, 6], [17.5, 18], [21.5, 18]]), P.line(17.5, 12, 15, 12)];
  const box = P.rect(9, 9.5, 6, 5, 1.5);
  mk({ name: "bracket", tags: ["bracket", "tournament bracket", "draw sheet", "对阵图", "赛事对阵图", "签表"], stroke: [...l, ...r, box], solids: [box], sec: [box] });
  alias("bracket", "tournament-bracket");
}
{
  const tree = [arm(2.5, 7, 4, 9), arm(2.5, 7, 15, 20), arm(7, 12, 6.5, 17.5), P.line(12, 12, 21, 12), P.poly([[18, 9], [21, 12], [18, 15]])];
  mk({ name: "single-elimination", tags: ["single elimination", "sudden death", "one loss out", "单败淘汰", "单败淘汰赛", "一负淘汰"], stroke: tree, sec: (h) => h.areaD("M7 6.5h5v11H7Z") });
  const up = [arm(2.5, 8, 3, 9), P.line(8, 6, 14, 6)];
  const lo = [arm(2.5, 8, 15, 21), P.line(8, 18, 14, 18)];
  const merge = [P.poly([[14, 6], [14, 18]]), P.line(14, 12, 21.5, 12)];
  mk({ name: "double-elimination", tags: ["double elimination", "two loss out", "losers bracket", "双败淘汰", "双败淘汰赛", "败者组"], stroke: [...up, ...lo, ...merge], sec: (h) => h.union(h.areaD("M2.5 3H8v6H2.5Z"), h.areaD("M2.5 15H8v6H2.5Z")) });
}
{
  const pts = [[5, 5], [19, 5], [19, 19], [5, 19]];
  const nodes = pts.map(([x, y]) => P.circle(x, y, 2));
  const links = [];
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) links.push(P.line(...pts[i], ...pts[j]));
  mk({
    name: "round-robin",
    tags: ["round robin", "all play all", "league format", "循环赛", "单循环", "双循环"],
    stroke: [...links, ...nodes],
    fill: (h) => h.union(h.sub(bands(h, links, 2.5), h.union(pts.map(([x, y]) => h.disc(x, y, 4.25)))), ...pts.map(([x, y]) => h.disc(x, y, 3.25))),
    sec: nodes,
  });
}
{
  const rows = [[6, 21], [12, 17.5], [18, 14]];
  const seeds = rows.map(([y]) => P.circle(5, y, 2));
  const bars = rows.map(([y, x1]) => P.line(9.5, y, x1, y));
  mk({ name: "seeding", tags: ["seeding", "seeds", "seed ranking", "种子排位", "种子选手", "排位"], stroke: [...seeds, ...bars], solids: [seeds[0]], sec: seeds });
}
{
  const l = P.d(shieldD(2.5, 5, 7.5, 13));
  const r = P.d(shieldD(14, 5, 7.5, 13));
  const eq = [P.line(11, 10.25, 13, 10.25), P.line(11, 13.75, 13, 13.75)];
  mk({ name: "draw", tags: ["draw", "tie", "match draw", "平局", "打平", "平手"], stroke: [l, r, ...eq], solids: [l, r], sec: [l, r] });
  alias("draw", "match-draw");
}
{
  const page = P.rect(4, 2.5, 16, 19, 2.5);
  const rows = [7.5, 12, 16.5].flatMap((y) => [P.line(7.5, y, 10, y), P.line(14, y, 16.5, y)]);
  mk({ name: "fixture-list", tags: ["fixture list", "match list", "schedule list", "赛程表", "比赛列表", "赛程清单"], stroke: [page, ...rows], solids: [page], knock: rows, sec: [page] });
}
badge(calendar, G.repeat, { name: "reschedule", tags: ["reschedule", "rearrange", "new date", "改期", "重新安排", "调整赛程"] });
badge(calendar, "clock", { name: "postpone", tags: ["postpone", "delay", "postponed", "延期", "推迟", "延后"] });
badge(match, "x", { name: "cancel-match", tags: ["cancel match", "match cancelled", "called off", "取消比赛", "比赛取消", "取消赛事"] });
badge(stadium, G.pin, { name: "venue-assignment", tags: ["venue assignment", "assign venue", "venue allocation", "场地分配", "分配场地", "场馆安排"] });
badge(look("clipboard"), "plus", { name: "registration", tags: ["registration", "sign up", "entry form", "报名", "注册", "参赛报名"] });
badge(look("id-card"), "check", { name: "check-in", tags: ["check in", "arrival", "verify entry", "签到", "报到", "检录"] });
{
  const strap = P.poly([[7, 2.5], [12, 8], [17, 2.5]]);
  const card = P.rect(5.5, 9.5, 13, 12, 2);
  const photo = P.circle(9.5, 14.25, 1.75);
  const lines = [P.line(13, 13.5, 15.5, 13.5), P.line(13, 17, 15.5, 17), P.line(8, 18.5, 11, 18.5)];
  mk({ name: "accreditation", tags: ["accreditation", "credential", "lanyard pass", "赛事认证", "证件", "工作证"], stroke: [strap, card, photo, ...lines], solids: [card], knock: [photo, ...lines], sec: [card] });
}
{
  const ys = [6, 12, 18];
  const heads = ys.map((y) => P.circle(5, y, 1.75));
  const lines = ys.map((y) => P.line(9.5, y, 21, y));
  mk({ name: "participant-list", tags: ["participant list", "entrants", "athlete list", "参赛名单", "选手名单", "报名名单"], stroke: [...heads, ...lines], solids: heads, sec: heads });
  const crests = ys.map((y) => P.d(shieldD(2.75, y - 2.5, 4.5, 5)));
  mk({ name: "team-list", tags: ["team list", "teams", "club list", "球队名单", "参赛球队", "队伍列表"], stroke: [...crests, ...lines], solids: crests, sec: crests });
}
badge(referee, "check", { name: "referee-assignment", tags: ["referee assignment", "assign referee", "officials roster", "裁判指派", "裁判安排", "执法安排"] });
{
  const page = P.d("M5.5 2.5h8.5l5 5v12a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z");
  const marks = [P.circle(8.25, 10, 2), P.line(12, 9, 15.5, 9), P.line(12, 11.5, 14.5, 11.5), P.line(7, 15.5, 15.5, 15.5), P.line(7, 18.5, 12.5, 18.5)];
  mk({ name: "match-report", tags: ["match report", "game report", "recap", "比赛战报", "战报", "赛后报告"], stroke: [page, ...marks], solids: [page], knock: marks, sec: [page] });
}
badge(look("scoreboard"), "edit", { name: "result-entry", tags: ["result entry", "enter score", "score input", "录入成绩", "成绩录入", "录入比分"] });

module.exports = { defs, aliases };
