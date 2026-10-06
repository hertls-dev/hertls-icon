// Set 100: Media — Playback Controls, Audio & Volume, Timeline & Progress, Video, Camera & Photography
// (media-icon-library §01–05).
const { P, h: H, rpolyD, clipPrims, rotateDef, withBadge, withSlash, paper } = require("../lib.cjs");
const core = require("../icons.cjs");

const MEDIA = ["media"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const find = (list, name) => {
  const d = list.find((x) => x.name === name);
  if (!d) throw new Error(`missing base ${name}`);
  return d;
};
const base = (name) => find(coreDefs, name);
const setDef = (file, name) => find(require(file).defs, name);

const defs = [];
const add = (def) => {
  defs.push({ ...def, categories: MEDIA });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 2.75) => h.union(prims.map((p) => h.band(p, w)));
/** Rounded polygon grown by `g` (fill silhouettes). */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));
/** A closed primitive's area plus its stroke band: what a knockout of it removes. */
const solid = (h, p, w = 1.75) => (p.t === "poly" && !p.closed) || p.t === "dot" ? h.band(p, w) : h.union(h.area(p), h.band(p, w));
const grow = (r, g = 0.75) => H.rrect(r.x - g, r.y - g, r.w + 2 * g, r.h + 2 * g, r.r + g);
const rectArea = (r) => (h) => h.rrect(r.x, r.y, r.w, r.h, r.r);

// ---- mirror (left/right) ----
const C = new paper.Point(12, 12);
function mirrorPrim(p) {
  switch (p.t) {
    case "poly":
      return { ...p, pts: p.pts.map(([x, y]) => [24 - x, y]) };
    case "circle":
      return { ...p, cx: 24 - p.cx };
    case "dot":
      return { ...p, x: 24 - p.x };
    case "rect":
      return { ...p, x: 24 - p.x - p.w };
    case "d": {
      const item = paper.PathItem.create(p.d);
      item.scale(-1, 1, C);
      return { t: "d", d: item.getPathData(null, 2) };
    }
    default:
      throw new Error(p.t);
  }
}
const mirrorItem = (item) => {
  const c = item.clone();
  c.scale(-1, 1, C);
  return c;
};
const mirrorDef = (def, overrides) => ({
  ...def,
  ...overrides,
  stroke: def.stroke.map(mirrorPrim),
  fill: (h) => mirrorItem(def.fill(h)),
  secondary: (h) => mirrorItem(def.secondary(h)),
});

// ---- custom badges at (18, 18), same knockout zone as lib withBadge ----
function badge(baseDef, glyph, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(baseDef.stroke, knock), ...glyph.stroke];
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), glyph.fill ? glyph.fill(h) : bands(h, glyph.stroke, 2.5)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}
const GLYPH = {
  "arrow-left": { stroke: [P.line(21, 18, 14.5, 18), P.poly([[17.75, 15.25], [15, 18], [17.75, 20.75]])] },
  play: {
    stroke: [P.d(rpolyD([[15.75, 14.75], [21, 18], [15.75, 21.25]], 0.75))],
    fill: (h) => grown(h, [[15.75, 14.75], [21, 18], [15.75, 21.25]], 0.75, 1),
  },
  eye: {
    stroke: [P.d("M14.25 18Q18 13.5 21.75 18Q18 22.5 14.25 18"), P.dot(18, 18, 0.3)],
    fill: (h) => h.sub(h.areaD("M13.5 18Q18 12.5 22.5 18Q18 23.5 13.5 18Z"), h.disc(18, 18, 1)),
  },
  flash: {
    stroke: [P.poly([[18.75, 14], [16, 18.25], [20, 18.25], [17.25, 22.5]])],
  },
};

// ---- tiny stroked type for monogram glyphs (HD, ISO, 1.5x, 10 …) ----
const WIDTH = { 1: 0.4, I: 0, ".": 0, ":": 0, M: 0.8, W: 0.85, x: 0.5 };
function glyphPrims(ch, x, y, w, hh) {
  const r = w / 2;
  const b = hh / 4; // bowl radius of P / R
  switch (ch) {
    case "H":
      return [P.line(x, y, x, y + hh), P.line(x + w, y, x + w, y + hh), P.line(x, y + hh / 2, x + w, y + hh / 2)];
    case "D":
      return [P.line(x, y, x, y + hh), P.d(`M${x} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + hh - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + hh}H${x}`)];
    case "R":
      return [P.line(x, y, x, y + hh), P.d(`M${x} ${y}H${x + w - b}A${b} ${b} 0 0 1 ${x + w - b} ${y + 2 * b}H${x}`), P.line(x + w * 0.45, y + 2 * b, x + w, y + hh)];
    case "P":
      return [P.line(x, y, x, y + hh), P.d(`M${x} ${y}H${x + w - b}A${b} ${b} 0 0 1 ${x + w - b} ${y + 2 * b}H${x}`)];
    case "B":
      return [
        P.line(x, y, x, y + hh),
        P.d(`M${x} ${y}H${x + w - b - 0.4}A${b} ${b} 0 0 1 ${x + w - b - 0.4} ${y + 2 * b}H${x}`),
        P.d(`M${x} ${y + 2 * b}H${x + w - b}A${b} ${b} 0 0 1 ${x + w - b} ${y + hh}H${x}`),
      ];
    case "S":
      return [
        P.d(
          `M${x + w} ${y + hh * 0.18}C${x + w * 0.8} ${y - hh * 0.06} ${x} ${y - hh * 0.04} ${x} ${y + hh * 0.26}C${x} ${y + hh * 0.56} ${x + w} ${y + hh * 0.44} ${x + w} ${y + hh * 0.74}C${x + w} ${y + hh * 1.04} ${x + w * 0.2} ${y + hh * 1.06} ${x} ${y + hh * 0.82}`,
        ),
      ];
    case "F":
      return [P.poly([[x + w, y], [x, y], [x, y + hh]]), P.line(x, y + hh / 2, x + w * 0.8, y + hh / 2)];
    case "L":
      return [P.poly([[x, y], [x, y + hh], [x + w, y + hh]])];
    case "I":
      return [P.line(x, y, x, y + hh)];
    case "A":
      return [P.poly([[x, y + hh], [x + w / 2, y], [x + w, y + hh]]), P.line(x + w * 0.2, y + hh * 0.62, x + w * 0.8, y + hh * 0.62)];
    case "V":
      return [P.poly([[x, y], [x + w / 2, y + hh], [x + w, y]])];
    case "W":
      return [P.poly([[x, y], [x + w * 0.25, y + hh], [x + w / 2, y + hh * 0.35], [x + w * 0.75, y + hh], [x + w, y]])];
    case "M":
      return [P.poly([[x, y + hh], [x, y], [x + w / 2, y + hh * 0.6], [x + w, y], [x + w, y + hh]])];
    case "J":
      return [P.d(`M${x + w} ${y}V${y + hh - r}A${r} ${r} 0 0 1 ${x} ${y + hh - r}`)];
    case "G":
      return [P.d(`M${x + w} ${y + r}A${r} ${r} 0 0 0 ${x} ${y + r}V${y + hh - r}A${r} ${r} 0 0 0 ${x + w} ${y + hh - r}V${y + hh * 0.55}H${x + w * 0.55}`)];
    case "O":
    case "0":
      return [P.rect(x, y, w, hh, r)];
    case "1":
      return [P.poly([[x, y + hh * 0.22], [x + w, y], [x + w, y + hh]])];
    case "2":
      return [P.d(`M${x} ${y + r}A${r} ${r} 0 0 1 ${x + w} ${y + r}C${x + w} ${y + hh * 0.5} ${x + w * 0.4} ${y + hh * 0.62} ${x} ${y + hh}H${x + w}`)];
    case "3":
      return [
        P.d(
          `M${x} ${y}H${x + w}L${x + w * 0.35} ${y + hh * 0.42}C${x + w * 1.15} ${y + hh * 0.36} ${x + w * 1.15} ${y + hh} ${x + w * 0.45} ${y + hh}C${x + w * 0.2} ${y + hh} ${x} ${y + hh * 0.95} ${x} ${y + hh * 0.85}`,
        ),
      ];
    case "4":
      return [P.poly([[x + w * 0.8, y], [x, y + hh * 0.62], [x + w, y + hh * 0.62]]), P.line(x + w * 0.8, y, x + w * 0.8, y + hh)];
    case "5":
      return [
        P.d(
          `M${x + w} ${y}H${x}V${y + hh * 0.45}C${x + w * 0.35} ${y + hh * 0.33} ${x + w * 1.05} ${y + hh * 0.38} ${x + w} ${y + hh * 0.72}C${x + w * 0.95} ${y + hh * 1.04} ${x + w * 0.2} ${y + hh * 1.04} ${x} ${y + hh * 0.85}`,
        ),
      ];
    case "8":
      return [P.rect(x, y, w, hh * 0.46, r), P.rect(x, y + hh * 0.54, w, hh * 0.46, r)];
    case "K":
      return [P.line(x, y, x, y + hh), P.line(x, y + hh * 0.5, x + w, y), P.line(x, y + hh * 0.5, x + w, y + hh)];
    case "X":
      return [P.line(x, y, x + w, y + hh), P.line(x + w, y, x, y + hh)];
    case "x":
      return [P.line(x, y + hh * 0.38, x + w, y + hh), P.line(x + w, y + hh * 0.38, x, y + hh)];
    case ".":
      return [P.dot(x, y + hh - 0.1, 0.1)];
    case ":":
      return [P.dot(x, y + hh * 0.28, 0.1), P.dot(x, y + hh * 0.78, 0.1)];
    case "+":
      return [P.line(x, y + hh / 2, x + w, y + hh / 2), P.line(x + w / 2, y + hh / 2 - w / 2, x + w / 2, y + hh / 2 + w / 2)];
    default:
      throw new Error(`no glyph ${ch}`);
  }
}
/** Centered text: `hh` cap height, glyph width 0.6·hh unless listed in WIDTH. */
function text(str, cx, cy, hh = 6, gap = hh * 0.3) {
  const ws = [...str].map((ch) => hh * (WIDTH[ch] ?? 0.6));
  const total = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
  let x = cx - total / 2;
  const out = [];
  [...str].forEach((ch, i) => {
    out.push(...glyphPrims(ch, x, cy - hh / 2, ws[i], hh));
    x += ws[i] + gap;
  });
  return out;
}

/** Text in a rounded frame (HD, ISO, RAW …): fill knocks the letters out of a solid plate. */
const PLATE = P.rect(2.5, 5, 19, 14, 3);
function plate(name, tags, str, hh = 6.5, gap) {
  const t = text(str, 12, 12, hh, gap);
  return add({
    name,
    tags,
    stroke: [PLATE, ...t],
    fill: (h) => h.sub(grow(PLATE), bands(h, t, 1.75)),
    secondary: rectArea(PLATE),
  });
}

// =====================================================================
// 01 Playback Controls
// =====================================================================
const RING = P.circle(12, 12, 9);
const ringFill = (h) => h.disc(12, 12, 9.75);
const ringSec = (h) => h.disc(12, 12, 9);
{
  const tri = [[10, 8.25], [16, 12], [10, 15.75]];
  add({
    name: "play-circle",
    tags: ["play", "start", "play button", "播放", "开始播放", "圆形播放"],
    stroke: [RING, P.d(rpolyD(tri, 1))],
    fill: (h) => h.sub(ringFill(h), grown(h, tri, 1, 0.9)),
    secondary: ringSec,
  });
  const sq = P.rect(3, 3, 18, 18, 4);
  add({
    name: "play-square",
    tags: ["play", "play button", "video play", "播放", "方形播放"],
    stroke: [sq, P.d(rpolyD(tri, 1))],
    fill: (h) => h.sub(grow(sq), grown(h, tri, 1, 0.9)),
    secondary: rectArea(sq),
  });
  const bars = [P.line(9.75, 8.5, 9.75, 15.5), P.line(14.25, 8.5, 14.25, 15.5)];
  add({
    name: "pause-circle",
    tags: ["pause", "hold", "暂停", "圆形暂停"],
    stroke: [RING, ...bars],
    fill: (h) => h.sub(ringFill(h), bands(h, bars, 2.25)),
    secondary: ringSec,
  });
  const box = P.rect(8.75, 8.75, 6.5, 6.5, 1.25);
  add({
    name: "stop-circle",
    tags: ["stop", "end", "停止", "圆形停止"],
    stroke: [RING, box],
    fill: (h) => h.sub(ringFill(h), solid(h, box)),
    secondary: ringSec,
  });
  add({
    name: "record-circle",
    tags: ["record", "rec", "recording", "录制", "录像", "录音"],
    stroke: [RING, P.circle(12, 12, 2.25), P.dot(12, 12, 0.5)],
    fill: (h) => h.sub(ringFill(h), h.sub(h.disc(12, 12, 5.25), h.disc(12, 12, 3.5))),
    secondary: ringSec,
  });
}

// ---------- circular arrows: replay (ccw) / forward (cw) with seconds ----------
function circArrow(dir) {
  // ccw arrow: head at the top pointing left, arc sweeps clockwise round to the upper left.
  const arcD = "M12 4.25A8.5 8.5 0 1 1 4.64 8.5";
  const arc = P.d(arcD);
  const head = P.poly([[14.5, 1.75], [12, 4.25], [14.5, 6.75]]);
  const def = {
    stroke: [arc, head],
    fill: (h) => h.union(h.bandD(arcD, 3), h.areaD(rpolyD([[15.25, 0.75], [11, 4.25], [15.25, 7.75]], 1))),
    secondary: (h) => h.disc(12, 12.75, 8.5),
  };
  return dir === "ccw" ? def : mirrorDef(def);
}
function circArrowWith(dir, inner, name, tags) {
  const arrow = circArrow(dir);
  return add({
    name,
    tags,
    stroke: [...arrow.stroke, ...inner.stroke],
    fill: (h) => h.union(arrow.fill(h), inner.fill(h)),
    secondary: arrow.secondary,
  });
}
const secondsText = (n) => {
  const t = text(String(n), 12, 13, 5.5, 1.6);
  return { stroke: t, fill: (h) => bands(h, t, 2.5) };
};
const ccw = circArrow("ccw");
add({ ...ccw, name: "replay", tags: ["replay", "play again", "repeat", "重播", "重新播放"] });
{
  const tri = [[10.25, 9.75], [15.5, 13], [10.25, 16.25]];
  circArrowWith("ccw", { stroke: [P.d(rpolyD(tri, 0.75))], fill: (h) => grown(h, tri, 0.75, 1) }, "restart", [
    "restart",
    "play from start",
    "start over",
    "重新开始",
    "从头播放",
  ]);
}
for (const n of [10, 15, 30]) circArrowWith("ccw", secondsText(n), `replay-${n}`, [`replay ${n}`, `back ${n} seconds`, `后退${n}秒`, `回放${n}秒`]);
circArrowWith("ccw", secondsText(5), "rewind-5", ["rewind 5", "back 5 seconds", "后退5秒", "快退5秒"]);
for (const n of [5, 10, 15, 30])
  circArrowWith("cw", secondsText(n), `forward-${n}`, [`forward ${n}`, `skip ${n} seconds`, `快进${n}秒`, `前进${n}秒`]);

// ---------- step (frame by frame) ----------
{
  const tri = [[9.5, 5], [20, 12], [9.5, 19]];
  const bar = P.line(4.5, 5, 4.5, 19);
  const step = add({
    name: "step-forward",
    tags: ["step forward", "next frame", "frame advance", "逐帧前进", "下一帧"],
    stroke: [bar, P.d(rpolyD(tri, 2))],
    fill: (h) => h.union(h.band(bar, 3), grown(h, tri, 2)),
    secondary: (h) => h.areaD(rpolyD(tri, 2)),
  });
  add(mirrorDef(step, { name: "step-back", tags: ["step back", "previous frame", "frame back", "逐帧后退", "上一帧"] }));
}

// ---------- playback speed (gauge) + speed presets ----------
{
  const arc = "M4.64 18.25A8.5 8.5 0 1 1 19.36 18.25";
  const needle = P.line(12, 14, 15.75, 10.25);
  add({
    name: "playback-speed",
    tags: ["playback speed", "speed", "rate", "播放速度", "倍速"],
    stroke: [P.d(arc), needle, P.dot(12, 14, 0.75)],
    fill: (h) => h.union(h.bandD(arc, 3), h.band(needle, 3), h.disc(12, 14, 2.25)),
    secondary: (h) => h.sub(h.disc(12, 14, 8.5), h.rrect(2, 18.25, 20, 6, 0)),
  });
}
for (const [name, str, zh] of [
  ["speed-0-5x", "0.5x", "0.5倍速"],
  ["speed-1x", "1x", "1倍速"],
  ["speed-1-5x", "1.5x", "1.5倍速"],
  ["speed-2x", "2x", "2倍速"],
]) {
  const shortPreset = str === "1x" || str === "2x";
  const t = text(str, 12, 12, shortPreset ? 8.5 : 7, shortPreset ? 2.8 : 2.6);
  add({
    name,
    tags: [`${str} speed`, "playback rate", zh, "播放速度"],
    stroke: t,
    fill: (h) => bands(h, t, 2.5),
    secondary: (h) => h.rrect(2, 6.5, 20, 11, 3),
  });
}

// ---------- repeat-one / shuffle / queue-play ----------
{
  const repeat = setDef("./63-time-task.cjs", "repeat");
  const one = text("1", 12, 12, 5);
  add({
    name: "repeat-one",
    tags: ["repeat one", "loop one", "single loop", "单曲循环", "重复一首"],
    stroke: [...repeat.stroke, ...one],
    fill: (h) => h.union(repeat.fill(h), bands(h, one, 2.5)),
    secondary: repeat.secondary,
  });
}
{
  const a = P.d("M3 17H6C10.5 17 12.5 7 17 7H20.5");
  const b = P.d("M3 7H6C10.5 7 12.5 17 17 17H20.5");
  const heads = [P.poly([[18, 4.5], [20.5, 7], [18, 9.5]]), P.poly([[18, 14.5], [20.5, 17], [18, 19.5]])];
  add({
    name: "shuffle",
    tags: ["shuffle", "random", "random play", "随机播放", "乱序"],
    stroke: [a, b, ...heads],
    fill: (h) =>
      h.union(
        bands(h, [a, b], 3),
        h.areaD(rpolyD([[17.25, 3.25], [21.75, 7], [17.25, 10.75]], 0.75)),
        h.areaD(rpolyD([[17.25, 13.25], [21.75, 17], [17.25, 20.75]], 0.75)),
      ),
    secondary: (h) => h.areaD("M6 7C10.5 7 12.5 17 17 17 12.5 17 10.5 7 6 7Z"),
  });
}
{
  const lines = [P.line(3, 5.5, 19, 5.5), P.line(3, 10.5, 19, 10.5), P.line(3, 15.5, 9, 15.5)];
  const tri = [[13.5, 13], [20.5, 17], [13.5, 21]];
  add({
    name: "queue-play",
    tags: ["play queue", "play all", "up next", "播放队列", "全部播放"],
    stroke: [...lines, P.d(rpolyD(tri, 1))],
    fill: (h) => h.union(bands(h, lines, 3), grown(h, tri, 1)),
    secondary: (h) => h.areaD(rpolyD(tri, 1)),
  });
}

// ---------- autoplay (toggle with a play mark) ----------
{
  const pill = P.rect(2.5, 6.5, 19, 11, 5.5);
  const knob = P.circle(16, 12, 2.75);
  const tri = [[6.75, 9.75], [10.5, 12], [6.75, 14.25]];
  const autoplay = add({
    name: "autoplay",
    tags: ["autoplay", "auto play", "play next", "自动播放", "连播"],
    stroke: [pill, knob, P.d(rpolyD(tri, 0.75))],
    fill: (h) => h.union(h.sub(grow(pill), h.disc(16, 12, 4.5), grown(h, tri, 0.75, 0.9)), h.disc(16, 12, 2.75)),
    secondary: rectArea(pill),
  });
  add(withSlash(autoplay, { name: "autoplay-off", tags: ["autoplay off", "disable autoplay", "关闭自动播放", "停止连播"] }));
}

// ---------- chapters ----------
{
  const segs = [P.line(3, 19, 7.5, 19), P.line(10.5, 19, 13.5, 19), P.line(16.5, 19, 21, 19)];
  const tri = [[7, 4], [14, 8.75], [7, 13.5]];
  const bar = P.line(17.5, 4, 17.5, 13.5);
  const next = add({
    name: "chapter-next",
    tags: ["next chapter", "skip chapter", "下一章节", "下一段"],
    stroke: [...segs, P.d(rpolyD(tri, 1.25)), bar],
    fill: (h) => h.union(bands(h, segs, 3), grown(h, tri, 1.25), h.band(bar, 3)),
    secondary: (h) => h.areaD(rpolyD(tri, 1.25)),
  });
  add(mirrorDef(next, { name: "chapter-previous", tags: ["previous chapter", "chapter back", "上一章节", "上一段"] }));
}

// =====================================================================
// 02 Audio & Volume
// =====================================================================
const CONE = rpolyD([[3, 9], [7, 9], [12, 4.5], [12, 19.5], [7, 15], [3, 15]], 1.25);
const coneFill = (h) => h.scaled(h.areaD(CONE), 1.1, h.pt(7.5, 12));
const coneSec = (h) => h.areaD(CONE);
const cone = (name, tags, extra, extraFill = (h) => bands(h, extra, 2.75)) =>
  add({ name, tags, stroke: [P.d(CONE), ...extra], fill: (h) => h.union(coneFill(h), extraFill(h)), secondary: coneSec });
{
  const arcAt = (r) => {
    const x = 11 + r * 0.669;
    return P.d(`M${x} ${12 - r * 0.743}A${r} ${r} 0 0 1 ${x} ${12 + r * 0.743}`);
  };
  cone("volume-max", ["volume max", "loudest", "full volume", "最大音量", "音量最大"], [arcAt(4.5), arcAt(7.5), arcAt(10.5)], (h) =>
    bands(h, [arcAt(4.5), arcAt(7.5), arcAt(10.5)], 2.5),
  );
  cone("volume-up", ["volume up", "louder", "increase volume", "调高音量", "增大音量"], [P.line(15, 12, 21, 12), P.line(18, 9, 18, 15)]);
  cone("volume-down", ["volume down", "quieter", "decrease volume", "调低音量", "减小音量"], [P.line(15, 12, 21, 12)]);
  add(withSlash(setDef("./61-comm-content.cjs", "speaker"), { name: "speaker-off", tags: ["speaker off", "sound off", "disable audio", "关闭扬声器", "关闭声音"] }));
}

// ---------- speaker cabinets: left / right / stereo / mono / surround ----------
function cabinet(x, y, w, hh) {
  const cx = x + w / 2;
  const woofR = Math.min(w / 2 - 1.75, 3.25);
  const woofY = y + hh - woofR - 2.25;
  return {
    stroke: [P.rect(x, y, w, hh, 2), P.circle(cx, woofY, woofR), P.circle(cx, y + 3.75, 0.9)],
    fill: (h) => h.sub(h.rrect(x - 0.75, y - 0.75, w + 1.5, hh + 1.5, 2.75), h.sub(h.disc(cx, woofY, woofR + 0.875), h.disc(cx, woofY, Math.max(0.01, woofR - 0.875))), h.disc(cx, y + 3.75, 1.4)),
    secondary: (h) => h.rrect(x, y, w, hh, 2),
  };
}
{
  for (const [name, letter, tags] of [
    ["speaker-left", "L", ["left speaker", "left channel speaker", "左声道音箱", "左扬声器"]],
    ["speaker-right", "R", ["right speaker", "right channel speaker", "右声道音箱", "右扬声器"]],
  ]) {
    const cab = cabinet(2.5, 3, 9.5, 18);
    const t = text(letter, 18, 12, 7.5);
    add({ name, tags, stroke: [...cab.stroke, ...t], fill: (h) => h.union(cab.fill(h), bands(h, t, 3)), secondary: cab.secondary });
  }
  const l = cabinet(2.5, 4, 8.5, 16);
  const r = cabinet(13, 4, 8.5, 16);
  add({
    name: "stereo",
    tags: ["stereo", "two channel", "speakers", "立体声", "双声道"],
    stroke: [...l.stroke, ...r.stroke],
    fill: (h) => h.union(l.fill(h), r.fill(h)),
    secondary: (h) => h.union(l.secondary(h), r.secondary(h)),
  });
  const m = cabinet(6.5, 2.5, 11, 19);
  add({ name: "mono", tags: ["mono", "single channel", "单声道"], ...m });
  const boxes = [[2.5, 2.5], [17, 2.5], [2.5, 17], [17, 17]].map(([x, y]) => P.rect(x, y, 4.5, 4.5, 1.25));
  add({
    name: "surround",
    tags: ["surround sound", "5.1", "spatial", "环绕声", "多声道"],
    stroke: [...boxes, P.circle(12, 12, 3.5), P.dot(12, 12, 0.3)],
    fill: (h) => h.union(boxes.map((b) => grow(b)), h.sub(h.disc(12, 12, 4.5), h.disc(12, 12, 2.5)), h.disc(12, 12, 1.25)),
    secondary: (h) => h.disc(12, 12, 3.5),
  });
}

// ---------- waves ----------
const SINE = "M2.5 12C4 7 5.75 7 7.25 12S10.5 17 12 12 15.25 7 16.75 12 20 17 21.5 12";
const audioWave = add({
  name: "audio-wave",
  tags: ["audio wave", "sine wave", "sound wave", "音频波形", "声波"],
  stroke: [P.d(SINE)],
  fill: (h) => h.bandD(SINE, 3),
  secondary: (h) => h.areaD(`${SINE}Z`),
});
{
  const bars = [P.line(8, 10.5, 8, 13.5), P.line(12, 7.5, 12, 16.5), P.line(16, 9.5, 16, 14.5)];
  add({
    name: "waveform-circle",
    tags: ["waveform", "voice", "audio", "声纹", "音频", "圆形波形"],
    stroke: [RING, ...bars],
    fill: (h) => h.sub(ringFill(h), bands(h, bars, 2)),
    secondary: ringSec,
  });
}
{
  const jag = P.poly([[2.5, 12], [4.5, 8], [6.25, 15.5], [8.25, 5.5], [10.25, 17.5], [12.25, 8.5], [14, 14.5], [15.75, 6.5], [17.75, 17], [19.75, 10], [21.5, 12]]);
  add({ name: "noise", tags: ["noise", "static", "hiss", "噪音", "杂音"], stroke: [jag], fill: (h) => h.band(jag, 2.75), secondary: (h) => h.rrect(4, 9, 16, 6, 3) });
  const fade = P.poly([[2.5, 12], [4, 7], [5.75, 17], [7.5, 8.5], [9.25, 15.5], [11, 10], [12.5, 13.75], [14, 11.25], [15.25, 12.5], [16.25, 12], [21.5, 12]]);
  add({
    name: "noise-reduction",
    tags: ["noise reduction", "denoise", "noise cancel", "降噪", "去噪"],
    stroke: [fade],
    fill: (h) => h.band(fade, 2.75),
    secondary: (h) => h.areaD("M2.5 12L4 6.5 6 17.5 8 8 10 16 12 11 16 12Z"),
  });
}

// ---------- clefs ----------
{
  const curve = P.d("M6 8.5A4 4 0 0 1 14 8.25C14 13.75 10.5 17.75 4.5 20.5");
  add({
    name: "bass",
    tags: ["bass", "bass clef", "low frequency", "低音", "低音谱号"],
    stroke: [curve, P.circle(6.25, 8.75, 1), P.dot(18, 7, 0.4), P.dot(18, 12.5, 0.4)],
    fill: (h) => h.union(h.band(curve, 3), h.disc(6.25, 8.75, 2.5), h.disc(18, 7, 1.75), h.disc(18, 12.5, 1.75)),
    secondary: (h) => h.areaD("M6 8.5A4 4 0 0 1 14 8.25C14 13.75 10.5 17.75 4.5 20.5Z"),
  });
  const clef = P.d(
    "M11 21.25C12.75 22 14.25 20.5 13.5 18.75L10.75 4.25C10.5 2.5 13 2 13.5 3.75 14.25 6.25 12.25 8.5 10 10.25 7.25 12.5 6.75 14.5 7 16 7.5 18.25 9.75 19.25 11.75 19 14.25 18.5 15.5 16.5 15 14.5 14.5 12.5 12.25 11.75 10.5 12.5 9.25 13.25 9.25 15 10.5 15.75",
  );
  add({
    name: "treble",
    tags: ["treble", "treble clef", "high frequency", "高音", "高音谱号"],
    stroke: [clef],
    fill: (h) => h.band(clef, 3),
    secondary: (h) => h.disc(11.25, 15, 4.25),
  });
}

// ---------- gain knob ----------
{
  const pointer = P.line(12, 13, 14.75, 10.25);
  const ticks = [135, 180, 225, 270, 315, 0, 45].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.dot(12 + 9.25 * Math.cos(r), 13 + 9.25 * Math.sin(r) - 0.75, 0.35);
  });
  add({
    name: "gain",
    tags: ["gain", "knob", "input level", "trim", "增益", "旋钮"],
    stroke: [P.circle(12, 13, 5.75), pointer, ...ticks],
    fill: (h) => h.union(h.sub(h.disc(12, 13, 6.5), h.band(pointer, 1.75)), ticks.map((t) => h.disc(t.x, t.y, 1.35))),
    secondary: (h) => h.disc(12, 13, 5.75),
  });
}

// ---------- level meters ----------
{
  const segL = [19.5, 15.75, 12, 8.25, 4.5].map((y) => P.line(4.5, y, 9.5, y));
  const segR = [19.5, 15.75, 12, 8.25].map((y) => P.line(14.5, y, 19.5, y));
  add({
    name: "audio-level",
    tags: ["audio level", "level meter", "peak", "音频电平", "电平表"],
    stroke: [...segL, ...segR],
    fill: (h) => bands(h, [...segL, ...segR], 3),
    secondary: (h) => h.union(h.rrect(3, 3, 8, 18, 1.5), h.rrect(13, 6.75, 8, 14.25, 1.5)),
  });
  const box = P.rect(2.5, 4, 19, 16, 2.5);
  const arc = P.d("M6.5 13.5A6.25 6.25 0 0 1 17.5 13.5");
  const needle = P.line(12, 16.5, 14.75, 9.75);
  add({
    name: "audio-meter",
    tags: ["vu meter", "audio meter", "loudness", "音量表", "响度计"],
    stroke: [box, arc, needle],
    fill: (h) => h.sub(grow(box), bands(h, [arc, needle], 1.75)),
    secondary: rectArea(box),
  });
}

// ---------- tracks & channels ----------
{
  const lane = P.rect(2.5, 6, 19, 12, 2.5);
  const bars = [[6.5, 1.5], [9.5, 3], [12.5, 2], [15.5, 3.5], [18, 1]].map(([x, a]) => P.line(x, 12 - a, x, 12 + a));
  add({
    name: "audio-track",
    tags: ["audio track", "audio clip", "sound track", "音轨", "音频轨道"],
    stroke: [lane, ...bars],
    fill: (h) => h.sub(grow(lane), bands(h, bars, 1.75)),
    secondary: rectArea(lane),
  });
  const wave = (y) => `M2.5 ${y}C4 ${y - 3.5} 5.75 ${y - 3.5} 7.25 ${y}S10.5 ${y + 3.5} 12 ${y} 15.25 ${y - 3.5} 16.75 ${y} 20 ${y + 3.5} 21.5 ${y}`;
  add({
    name: "audio-channel",
    tags: ["audio channel", "channels", "multitrack", "声道", "音频通道"],
    stroke: [P.d(wave(7)), P.d(wave(17))],
    fill: (h) => h.union(h.bandD(wave(7), 3), h.bandD(wave(17), 3)),
    secondary: (h) => h.union(h.areaD(`${wave(7)}Z`), h.areaD(`${wave(17)}Z`)),
  });
  for (const [name, letter, tags] of [
    ["left-channel", "L", ["left channel", "left audio", "左声道"]],
    ["right-channel", "R", ["right channel", "right audio", "右声道"]],
  ]) {
    const t = text(letter, 12, 12, 8);
    add({ name, tags, stroke: [RING, ...t], fill: (h) => h.sub(ringFill(h), bands(h, t, 1.75)), secondary: ringSec });
  }
}

// ---------- fades / normalize ----------
{
  const amps = [0.75, 2.5, 4.5, 6.25, 8];
  const xs = [4, 8.25, 12.5, 16.75, 21];
  const fadeIn = add({
    name: "fade-in-audio",
    tags: ["fade in", "audio fade in", "ramp up", "淡入", "音频淡入"],
    stroke: xs.map((x, i) => P.line(x, 12 - amps[i], x, 12 + amps[i])),
    fill: (h) => bands(h, xs.map((x, i) => P.line(x, 12 - amps[i], x, 12 + amps[i])), 3),
    secondary: (h) => h.areaD("M3 12L21 3.5V20.5Z"),
  });
  add(mirrorDef(fadeIn, { name: "fade-out-audio", tags: ["fade out", "audio fade out", "ramp down", "淡出", "音频淡出"] }));
  const shape = [P.line(3, 19.5, 21, 19.5), P.poly([[3, 19.5], [3, 5], [17, 19.5]]), P.poly([[21, 19.5], [21, 5], [7, 19.5]])];
  add({
    name: "crossfade-audio",
    tags: ["crossfade", "audio crossfade", "blend", "交叉淡化", "音频交叉渐变"],
    stroke: shape,
    fill: (h) => bands(h, shape, 2.75),
    secondary: (h) => h.areaD("M7 19.5L12 14.3 17 19.5Z"),
  });
  const limits = [P.line(2.5, 4, 21.5, 4), P.line(2.5, 20, 21.5, 20)];
  const bars = [[5, 3], [9.5, 5.5], [14, 4], [18.5, 5.5]].map(([x, a]) => P.line(x, 12 - a, x, 12 + a));
  add({
    name: "normalize-audio",
    tags: ["normalize", "normalize audio", "loudness", "标准化", "音频归一化"],
    stroke: [...limits, ...bars],
    fill: (h) => bands(h, [...limits, ...bars], 3),
    secondary: (h) => h.rrect(2.5, 4, 19, 16, 0),
  });
}

// ---------- enhance / filter / effects ----------
const SPARKLE = (cx, cy, r) =>
  `M${cx} ${cy - r}C${cx + r * 0.15} ${cy - r * 0.15} ${cx + r * 0.15} ${cy - r * 0.15} ${cx + r} ${cy}C${cx + r * 0.15} ${cy + r * 0.15} ${cx + r * 0.15} ${cy + r * 0.15} ${cx} ${cy + r}C${cx - r * 0.15} ${cy + r * 0.15} ${cx - r * 0.15} ${cy + r * 0.15} ${cx - r} ${cy}C${cx - r * 0.15} ${cy - r * 0.15} ${cx - r * 0.15} ${cy - r * 0.15} ${cx} ${cy - r}Z`;
{
  const bars = [[4, 14.5, 2.5], [8, 14.5, 6], [12, 14.5, 4], [16, 14.5, 1.75]].map(([x, y, a]) => P.line(x, y - a, x, y + a));
  const spark = SPARKLE(18, 6.5, 4);
  add({
    name: "audio-enhance",
    tags: ["audio enhance", "enhance voice", "clean audio", "音频增强", "人声增强"],
    stroke: [...bars, P.d(spark)],
    fill: (h) => h.union(bands(h, bars, 3), h.scaled(h.areaD(spark), 1.25, h.pt(18, 6.5))),
    secondary: (h) => h.areaD(spark),
  });
  const funnel = [[14.5, 14.25], [21.5, 14.25], [19, 18], [19, 21.25], [17, 20.5], [17, 18]];
  add(
    badge(audioWave, { stroke: [P.d(rpolyD(funnel, 0.5))], fill: (h) => grown(h, funnel, 0.5, 1) }, {
      name: "audio-filter",
      tags: ["audio filter", "eq filter", "high pass", "音频滤波", "滤波器"],
    }),
  );
  const wave = "M2.5 8C4 4 5.75 4 7.25 8S10.5 12 12 8 15.25 4 16.75 8 20 12 21.5 8";
  const fx = text("FX", 12, 17, 6);
  add({
    name: "audio-effects",
    tags: ["audio effects", "fx", "sound effects", "音效", "音频特效"],
    stroke: [P.d(wave), ...fx],
    fill: (h) => h.union(h.bandD(wave, 3), bands(h, fx, 3)),
    secondary: (h) => h.areaD(`${wave}Z`),
  });
}

// =====================================================================
// 03 Timeline & Progress
// =====================================================================
{
  const nodes = [5, 12, 19].map((x) => P.circle(x, 12, 2));
  const track = [P.line(7, 12, 10, 12), P.line(14, 12, 17, 12)];
  const labels = [P.line(3, 6, 7, 6), P.line(17, 6, 21, 6), P.line(10, 18, 14, 18)];
  add({
    name: "timeline-horizontal",
    tags: ["horizontal timeline", "timeline", "milestones", "横向时间轴", "时间线"],
    stroke: [...nodes, ...track, ...labels],
    fill: (h) => h.union([5, 12, 19].map((x) => h.disc(x, 12, 3)), h.band(P.line(5, 12, 19, 12), 2.5), bands(h, labels, 3)),
    secondary: (h) => h.union([5, 12, 19].map((x) => h.disc(x, 12, 2))),
  });
}
{
  const head = [[8.5, 3], [15.5, 3], [15.5, 7.5], [12, 10.5], [8.5, 7.5]];
  const stem = P.line(12, 10.5, 12, 21);
  const ruler = [P.line(2.5, 16, 8.5, 16), P.line(15.5, 16, 21.5, 16)];
  add({
    name: "playhead",
    tags: ["playhead", "current time", "cursor", "播放头", "时间指针"],
    stroke: [P.d(rpolyD(head, 1)), stem, ...ruler],
    fill: (h) => h.union(grown(h, head, 1), h.band(stem, 2.75), bands(h, ruler, 2.75)),
    secondary: (h) => h.areaD(rpolyD(head, 1)),
  });
}
{
  const t = text("0:00", 12, 12, 7.5, 2.1);
  add({
    name: "timecode",
    tags: ["timecode", "smpte", "time display", "时间码", "时码"],
    stroke: t,
    fill: (h) => bands(h, t, 2.5),
    secondary: (h) => h.rrect(2, 6.5, 20, 11, 3),
  });
}
{
  const sector = P.d("M12 12V6.5A5.5 5.5 0 0 1 16.76 14.75L12 12");
  add({
    name: "elapsed-time",
    tags: ["elapsed time", "time played", "current position", "已播放时间", "已用时间"],
    stroke: [RING, sector],
    fill: (h) => h.union(h.sub(ringFill(h), h.disc(12, 12, 8.25)), h.areaD("M12 12V5.5A6.5 6.5 0 0 1 17.63 15.25Z")),
    secondary: ringSec,
  });
}

// ---------- markers ----------
const MARKER = [[6.5, 3], [17.5, 3], [17.5, 12.5], [12, 17.5], [6.5, 12.5]];
const marker = add({
  name: "marker",
  tags: ["marker", "timeline marker", "mark", "标记", "时间线标记"],
  stroke: [P.d(rpolyD(MARKER, 1.5)), P.line(12, 17.5, 12, 21)],
  fill: (h) => h.union(grown(h, MARKER, 1.5), h.band(P.line(12, 17.5, 12, 21), 2.75)),
  secondary: (h) => h.areaD(rpolyD(MARKER, 1.5)),
});
add(withBadge(marker, "plus", { name: "marker-add", tags: ["add marker", "new marker", "添加标记"] }));
add(withBadge(marker, "minus", { name: "marker-remove", tags: ["remove marker", "delete marker", "删除标记", "移除标记"] }));
add(withBadge(marker, "arrow-right", { name: "marker-next", tags: ["next marker", "jump to marker", "下一个标记"] }));
add(badge(marker, GLYPH["arrow-left"], { name: "marker-previous", tags: ["previous marker", "back to marker", "上一个标记"] }));
{
  const pennant = [[9, 4.5], [17.5, 8], [9, 11.5]];
  const pole = P.line(9, 4.5, 9, 19.5);
  const base = [P.line(2.5, 19.5, 21.5, 19.5)];
  add({
    name: "cue-point",
    tags: ["cue point", "cue", "trigger point", "提示点", "触发点"],
    stroke: [pole, P.d(rpolyD(pennant, 1)), ...base],
    fill: (h) => h.union(h.band(pole, 2.75), grown(h, pennant, 1), bands(h, base, 2.75)),
    secondary: (h) => h.areaD(rpolyD(pennant, 1)),
  });
}
{
  const bracket = P.poly([[9, 4], [5, 4], [5, 20], [9, 20]]);
  const tri = [[11.5, 7.5], [19, 12], [11.5, 16.5]];
  const inPoint = add({
    name: "in-point",
    tags: ["in point", "mark in", "start point", "入点", "标记入点"],
    stroke: [bracket, P.d(rpolyD(tri, 1))],
    fill: (h) => h.union(h.band(bracket, 3), grown(h, tri, 1)),
    secondary: (h) => h.areaD(rpolyD(tri, 1)),
  });
  add(mirrorDef(inPoint, { name: "out-point", tags: ["out point", "mark out", "end point", "出点", "标记出点"] }));
}
{
  const range = setDef("./40-status-forms.cjs", "range");
  const start = add({
    ...range,
    name: "range-start",
    tags: ["range start", "from", "start handle", "范围起点", "起始"],
    stroke: [...range.stroke, P.dot(7.5, 12, 0.6)],
    fill: range.fill,
    secondary: (h) => h.disc(7.5, 12, 2.5),
  });
  add(mirrorDef(start, { name: "range-end", tags: ["range end", "to", "end handle", "范围终点", "结束"] }));
}
{
  const clip = P.rect(8.5, 6, 13, 12, 2);
  const bracket = P.poly([[6.5, 3.5], [3.5, 3.5], [3.5, 20.5], [6.5, 20.5]]);
  const arrow = [P.line(11.5, 12, 18, 12), P.poly([[15.5, 9.5], [18, 12], [15.5, 14.5]])];
  const trim = add({
    name: "trim-start",
    tags: ["trim start", "trim head", "cut in", "裁剪开头", "修剪起点"],
    stroke: [clip, bracket, ...arrow],
    fill: (h) => h.union(h.sub(grow(clip), bands(h, arrow, 1.75)), h.band(bracket, 3)),
    secondary: rectArea(clip),
  });
  add(mirrorDef(trim, { name: "trim-end", tags: ["trim end", "trim tail", "cut out", "裁剪结尾", "修剪终点"] }));
  const box = P.rect(7, 7, 10, 10, 2);
  const brackets = [P.poly([[5.5, 3.5], [2.75, 3.5], [2.75, 20.5], [5.5, 20.5]]), P.poly([[18.5, 3.5], [21.25, 3.5], [21.25, 20.5], [18.5, 20.5]])];
  add({
    name: "clip-range",
    tags: ["clip range", "selection", "in out range", "片段范围", "剪辑区间"],
    stroke: [box, ...brackets],
    fill: (h) => h.union(grow(box), bands(h, brackets, 3)),
    secondary: rectArea(box),
  });
  const loopArc = P.d("M12 9.5A4.25 4.25 0 1 1 7.75 13.75");
  const loopHead = P.poly([[10, 7.5], [12, 9.5], [10, 11.5]]);
  add({
    name: "loop-range",
    tags: ["loop range", "loop region", "cycle", "循环区间", "循环范围"],
    stroke: [...brackets, loopArc, loopHead],
    fill: (h) => h.union(bands(h, brackets, 3), h.band(loopArc, 3), grown(h, [[9.5, 6.5], [13, 9.5], [9.5, 12.5]], 0.75)),
    secondary: (h) => h.disc(12, 13.75, 4.25),
  });
}

// ---------- seek ----------
{
  const knob = P.circle(12, 17, 2.5);
  const track = [P.line(2.5, 17, 9.5, 17), P.line(14.5, 17, 21.5, 17)];
  const chevrons = [P.poly([[7.5, 4], [4.5, 7], [7.5, 10]]), P.poly([[16.5, 4], [19.5, 7], [16.5, 10]])];
  add({
    name: "seek",
    tags: ["seek", "scrub", "jump", "拖动进度", "定位"],
    stroke: [knob, ...track, ...chevrons],
    fill: (h) => h.union(h.disc(12, 17, 3.75), bands(h, [...track, ...chevrons], 3)),
    secondary: (h) => h.disc(12, 17, 2.5),
  });
  const k2 = P.circle(7.5, 17, 2.5);
  const t2 = [P.line(2.5, 17, 5, 17), P.line(10, 17, 21.5, 17)];
  const arrow = [P.line(6, 7, 18, 7), P.poly([[15, 4], [18, 7], [15, 10]])];
  const fwd = add({
    name: "seek-forward",
    tags: ["seek forward", "scrub forward", "skip ahead", "向前定位", "前进"],
    stroke: [k2, ...t2, ...arrow],
    fill: (h) => h.union(h.disc(7.5, 17, 3.75), bands(h, [...t2, ...arrow], 3)),
    secondary: (h) => h.disc(7.5, 17, 2.5),
  });
  add(mirrorDef(fwd, { name: "seek-back", tags: ["seek back", "scrub back", "go back", "向后定位", "后退"] }));
}
add(withBadge(base("clock"), "arrow-right", { name: "jump-to-time", tags: ["jump to time", "go to time", "seek to", "跳转到时间", "定位时间"] }));
{
  const sq = P.rect(3, 3, 18, 18, 3.5);
  const hash = [P.line(10, 7.5, 10, 16.5), P.line(14, 7.5, 14, 16.5), P.line(7.5, 10, 16.5, 10), P.line(7.5, 14, 16.5, 14)];
  add({
    name: "frame-number",
    tags: ["frame number", "frame count", "frame index", "帧号", "帧序号"],
    stroke: [sq, ...hash],
    fill: (h) => h.sub(grow(sq), bands(h, hash, 1.75)),
    secondary: rectArea(sq),
  });
}

// ---------- keyframes ----------
const KEY = [[12, 3], [21, 12], [12, 21], [3, 12]];
// Same diamond as `instance`, which "keyframe" aliases; kept only as the variants' base.
const keyframe = {
  name: "keyframe",
  tags: ["keyframe", "animation key", "diamond", "关键帧"],
  stroke: [P.d(rpolyD(KEY, 2))],
  fill: (h) => grown(h, KEY, 2),
  secondary: (h) => h.areaD(rpolyD(KEY, 2)),
};
add(withBadge(keyframe, "plus", { name: "keyframe-add", tags: ["add keyframe", "new keyframe", "添加关键帧"] }));
add(withBadge(keyframe, "minus", { name: "keyframe-remove", tags: ["remove keyframe", "delete keyframe", "删除关键帧"] }));
{
  const d = [[9.5, 5], [16.5, 12], [9.5, 19], [2.5, 12]];
  const tri = [[18.5, 8.5], [22, 12], [18.5, 15.5]];
  const next = add({
    name: "keyframe-next",
    tags: ["next keyframe", "jump keyframe", "下一关键帧"],
    stroke: [P.d(rpolyD(d, 1.5)), P.d(rpolyD(tri, 0.75))],
    fill: (h) => h.union(grown(h, d, 1.5), h.areaD(rpolyD(tri, 0.75))),
    secondary: (h) => h.areaD(rpolyD(d, 1.5)),
  });
  add(mirrorDef(next, { name: "keyframe-previous", tags: ["previous keyframe", "上一关键帧"] }));
}
{
  const ticks = [[4, 15], [8, 17.5], [12, 15], [16, 17.5], [20, 15]].map(([x, y]) => P.line(x, y, x, 20.5));
  const head = P.circle(10, 10, 2.25);
  const stem = P.poly([[12.25, 10], [12.25, 3], [16, 4.5]]);
  add({
    name: "beat-marker",
    tags: ["beat marker", "beat", "tempo", "rhythm", "节拍标记", "节拍"],
    stroke: [...ticks, head, stem],
    fill: (h) => h.union(bands(h, ticks, 2.75), h.disc(10, 10, 3.25), h.band(stem, 2.75)),
    secondary: (h) => h.disc(10, 10, 2.25),
  });
}
{
  const segs = [P.line(3, 19.5, 6.5, 19.5), P.line(11.5, 19.5, 21, 19.5)];
  const pent = [[5.5, 3], [12.5, 3], [12.5, 10], [9, 13.5], [5.5, 10]];
  add({
    name: "chapter-marker",
    tags: ["chapter marker", "chapter", "section", "章节标记", "章节"],
    stroke: [...segs, P.d(rpolyD(pent, 1.25)), P.line(9, 13.5, 9, 19.5)],
    fill: (h) => h.union(bands(h, segs, 3), grown(h, pent, 1.25), h.band(P.line(9, 13.5, 9, 19.5), 2.75)),
    secondary: (h) => h.areaD(rpolyD(pent, 1.25)),
  });
}

// =====================================================================
// 04 Video
// =====================================================================
const video = setDef("./90-media-device.cjs", "video");
const SCREEN = P.rect(2.5, 4.5, 19, 15, 2.5);
const screenFill = (h) => grow(SCREEN);
const screenSec = rectArea(SCREEN);
/** Screen frame with inner detail knocked out of the fill. */
const onScreen = (name, tags, inner, knock = (h) => bands(h, inner, 1.75)) =>
  add({ name, tags, stroke: [SCREEN, ...inner], fill: (h) => h.sub(screenFill(h), knock(h)), secondary: screenSec });
{
  const box = P.rect(2.5, 3.5, 19, 17, 2.5);
  const tri = [[10, 6.75], [15, 9.75], [10, 12.75]];
  const track = P.line(6, 16.5, 18, 16.5);
  add({
    name: "video-player",
    tags: ["video player", "player", "media player", "视频播放器", "播放器"],
    stroke: [box, P.d(rpolyD(tri, 0.75)), track, P.dot(10.5, 16.5, 0.6)],
    fill: (h) => h.sub(grow(box), grown(h, tri, 0.75, 0.9), h.band(track, 1.75), h.disc(10.5, 16.5, 1.75)),
    secondary: rectArea(box),
  });
}
{
  const thumbs = [3.5, 10, 16.5].map((y) => P.rect(2.5, y, 6.5, 4.5, 1.25));
  const lines = [5.75, 12.25, 18.75].map((y) => P.line(12.5, y, 21.5, y));
  add({
    name: "video-playlist",
    tags: ["video playlist", "video list", "episodes", "视频列表", "视频播放列表"],
    stroke: [...thumbs, ...lines],
    fill: (h) => h.union(thumbs.map((t) => grow(t)), bands(h, lines, 3)),
    secondary: (h) => h.union(thumbs.map((t) => h.rrect(t.x, t.y, t.w, t.h, t.r))),
  });
}
{
  const v = text("V", 4.75, 12, 6.5);
  const clips = [P.rect(9, 6.5, 5.5, 11, 1.5), P.rect(16.5, 6.5, 5, 11, 1.5)];
  add({
    name: "video-track",
    tags: ["video track", "video lane", "V1", "视频轨", "视频轨道"],
    stroke: [...v, ...clips],
    fill: (h) => h.union(bands(h, v, 3), clips.map((c) => grow(c))),
    secondary: (h) => h.union(clips.map((c) => h.rrect(c.x, c.y, c.w, c.h, c.r))),
  });
}
{
  const box = P.rect(5.5, 5, 13, 14, 2);
  const tri = [[10.25, 9], [14.75, 12], [10.25, 15]];
  const handles = [P.line(2.5, 8, 2.5, 16), P.line(21.5, 8, 21.5, 16)];
  add({
    name: "video-clip",
    tags: ["video clip", "clip", "segment", "视频片段", "剪辑片段"],
    stroke: [box, P.d(rpolyD(tri, 0.75)), ...handles],
    fill: (h) => h.union(h.sub(grow(box), grown(h, tri, 0.75, 0.9)), bands(h, handles, 3)),
    secondary: rectArea(box),
  });
}
{
  const body = P.rect(3, 3.5, 18, 17, 2.5);
  const split = P.line(3, 9.5, 21, 9.5);
  const stripes = [P.line(9.5, 3.5, 7.5, 9.5), P.line(15.5, 3.5, 13.5, 9.5)];
  add({
    name: "movie",
    tags: ["movie", "clapperboard", "film", "action", "电影", "场记板", "影片"],
    stroke: [body, split, ...stripes],
    fill: (h) => h.sub(grow(body), h.band(split, 1.75), bands(h, stripes, 1.75)),
    secondary: (h) => h.rrect(3, 9.5, 18, 11, 2.5),
  });
}
{
  const screen = P.d("M3 4.5Q12 2.75 21 4.5V10.5Q12 9 3 10.5Z");
  const rows = [P.d("M3.5 15.5Q12 13.5 20.5 15.5"), P.d("M5.5 20Q12 18 18.5 20")];
  add({
    name: "cinema",
    tags: ["cinema", "movie theater", "theatre", "screening", "影院", "电影院"],
    stroke: [screen, ...rows],
    fill: (h) => h.union(h.scaled(h.areaD("M3 4.5Q12 2.75 21 4.5V10.5Q12 9 3 10.5Z"), 1.08, h.pt(12, 7)), bands(h, rows, 3)),
    secondary: (h) => h.areaD("M3 4.5Q12 2.75 21 4.5V10.5Q12 9 3 10.5Z"),
  });
}
{
  const cells = [2.5, 9.75, 17].map((x) => P.rect(x, 7.5, 4.5, 9, 1.25));
  add({
    name: "frames",
    tags: ["frames", "frame sequence", "image sequence", "帧序列", "多帧"],
    stroke: cells,
    fill: (h) => h.union(cells.map((c) => grow(c))),
    secondary: (h) => h.union(cells.map((c) => h.rrect(c.x, c.y, c.w, c.h, c.r))),
  });
}
plate("fps", ["fps", "frame rate", "frames per second", "帧率", "每秒帧数"], "FPS");
{
  const diag = [P.line(7.5, 15.5, 16.5, 8.5), P.poly([[12.75, 8.5], [16.5, 8.5], [16.5, 12.25]]), P.poly([[7.5, 11.75], [7.5, 15.5], [11.25, 15.5]])];
  onScreen("resolution", ["resolution", "pixels", "dimensions", "分辨率", "画面尺寸"], diag);
  const corners = [P.poly([[13, 8], [17, 8], [17, 11.5]]), P.poly([[7, 12.5], [7, 16], [11, 16]])];
  onScreen("aspect-ratio", ["aspect ratio", "16:9", "ratio", "宽高比", "画面比例"], corners);
  const wide = P.rect(1.75, 6.5, 20.5, 11, 2);
  const arrow = [P.line(6, 12, 18, 12), P.poly([[8.5, 9.5], [6, 12], [8.5, 14.5]]), P.poly([[15.5, 9.5], [18, 12], [15.5, 14.5]])];
  add({
    name: "widescreen",
    tags: ["widescreen", "wide", "cinematic", "宽屏", "宽银幕"],
    stroke: [wide, ...arrow],
    fill: (h) => h.sub(grow(wide), bands(h, arrow, 1.75)),
    secondary: rectArea(wide),
  });
}
{
  const outer = P.rect(2.5, 4, 19, 16, 2.5);
  const inner = P.rect(12, 12, 6.5, 5, 1);
  const pip = (name, tags, extra = [], extraKnock = []) =>
    add({
      name,
      tags,
      stroke: [outer, inner, ...extra],
      fill: (h) => h.union(h.sub(grow(outer), h.rrect(10.25, 10.25, 10, 8.5, 1.75), bands(h, extra, 1.75)), h.rrect(12, 12, 6.5, 5, 1)),
      secondary: rectArea(outer),
    });
  pip("picture-in-picture", ["picture in picture", "pip", "floating video", "画中画", "小窗播放"]);
  pip("pip-enter", ["enter pip", "open picture in picture", "进入画中画", "小窗"], [P.line(6.5, 7.5, 10, 11), P.poly([[10, 7.75], [10, 11], [6.75, 11]])]);
  pip("pip-exit", ["exit pip", "close picture in picture", "退出画中画"], [P.line(10, 11, 6.5, 7.5), P.poly([[6.5, 10.75], [6.5, 7.5], [9.75, 7.5]])]);
  const bar = P.rect(2, 7, 20, 10, 3);
  const tri = [[5.75, 9.75], [9.25, 12], [5.75, 14.25]];
  const line = P.line(12.5, 12, 18.5, 12);
  add({
    name: "mini-player",
    tags: ["mini player", "compact player", "now playing bar", "迷你播放器", "小播放器"],
    stroke: [bar, P.d(rpolyD(tri, 0.75)), line],
    fill: (h) => h.sub(grow(bar), grown(h, tri, 0.75, 0.9), h.band(line, 1.75)),
    secondary: rectArea(bar),
  });
  const bands2 = [P.line(2.5, 8, 21.5, 8), P.line(2.5, 16, 21.5, 16)];
  const tri2 = [[10.5, 10], [14, 12], [10.5, 14]];
  onScreen("theater-mode", ["theater mode", "cinema mode", "wide view", "影院模式", "宽屏模式"], [...bands2, P.d(rpolyD(tri2, 0.5))], (h) =>
    h.union(bands(h, bands2, 1.75), grown(h, tri2, 0.5, 0.9)),
  );
}
add(withBadge(video, "settings", { name: "video-quality", tags: ["video quality", "quality settings", "清晰度", "视频画质"] }));
plate("hd", ["hd", "high definition", "720p", "高清"], "HD", 7);
plate("full-hd", ["full hd", "fhd", "1080p", "全高清"], "FHD");
plate("video-2k", ["2k", "2k video", "1440p", "2K 视频", "2K 画质"], "2K", 7);
plate("video-4k", ["4k", "4k video", "2160p", "uhd", "4K 视频", "4K 画质"], "4K", 7);
plate("video-8k", ["8k", "8k video", "4320p", "8K 视频", "8K 画质"], "8K", 7);
plate("hdr", ["hdr", "high dynamic range", "高动态范围"], "HDR");
plate("sdr", ["sdr", "standard dynamic range", "标准动态范围"], "SDR");
plate("dolby-vision", ["dolby vision", "dv", "hdr format", "杜比视界"], "DV", 7);
{
  const braces = [
    P.d("M9.5 8.5C8 8.5 7.5 9 7.5 10V11C7.5 11.6 7 12 6.25 12 7 12 7.5 12.4 7.5 13V14C7.5 15 8 15.5 9.5 15.5"),
    P.d("M14.5 8.5C16 8.5 16.5 9 16.5 10V11C16.5 11.6 17 12 17.75 12 17 12 16.5 12.4 16.5 13V14C16.5 15 16 15.5 14.5 15.5"),
  ];
  onScreen("video-codec", ["video codec", "encoding", "h.264", "视频编码", "编解码器"], braces);
}
{
  const box = P.rect(2.5, 9.5, 13, 11, 2);
  const tri = [[7.25, 12.25], [11, 15], [7.25, 17.75]];
  const waves = [P.d("M16 5.5A3.5 3.5 0 0 1 19.5 9"), P.d("M16 2.5A6.5 6.5 0 0 1 22 8.5")];
  add({
    name: "video-stream",
    tags: ["video stream", "streaming", "live video", "视频流", "流媒体"],
    stroke: [box, P.d(rpolyD(tri, 0.75)), ...waves],
    fill: (h) => h.union(h.sub(grow(box), grown(h, tri, 0.75, 0.9)), bands(h, waves, 2.75)),
    secondary: rectArea(box),
  });
}
add(badge(video, GLYPH.eye, { name: "video-preview", tags: ["video preview", "preview clip", "视频预览", "预览"] }));
add(badge(base("image"), GLYPH.play, { name: "video-thumbnail", tags: ["video thumbnail", "cover", "poster frame", "视频缩略图", "视频封面"] }));
const CORNERS = [
  P.d("M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8"),
  P.d("M16 3H18.5A2.5 2.5 0 0 1 21 5.5V8"),
  P.d("M21 16V18.5A2.5 2.5 0 0 1 18.5 21H16"),
  P.d("M8 21H5.5A2.5 2.5 0 0 1 3 18.5V16"),
];
{
  const tri = [[9.75, 8], [16, 12], [9.75, 16]];
  add({
    name: "video-snapshot",
    tags: ["video snapshot", "frame grab", "capture frame", "视频截图", "截取画面"],
    stroke: [...CORNERS, P.d(rpolyD(tri, 1))],
    fill: (h) => h.union(bands(h, CORNERS, 3), grown(h, tri, 1)),
    secondary: (h) => h.areaD(rpolyD(tri, 1)),
  });
  const divider = P.line(12, 2.5, 12, 21.5);
  const triL = [[5.75, 9.5], [9, 12], [5.75, 14.5]];
  const triR = [[15, 9.5], [18.25, 12], [15, 14.5]];
  onScreen(
    "video-compare",
    ["video compare", "side by side", "before after", "视频对比", "对比"],
    [divider, P.d(rpolyD(triL, 0.5)), P.d(rpolyD(triR, 0.5))],
    (h) => h.union(h.band(P.line(12, 2.5, 12, 21.5), 1.75), grown(h, triL, 0.5, 0.9), grown(h, triR, 0.5, 0.9)),
  );
}

// =====================================================================
// 05 Camera & Photography
// =====================================================================
const BODY = rpolyD([[2.5, 7], [7, 7], [8.75, 4], [15.25, 4], [17, 7], [21.5, 7], [21.5, 19.5], [2.5, 19.5]], 2);
const bodyFill = (h) => h.scaled(h.areaD(BODY), 1.08, h.pt(12, 12));
const bodySec = (h) => h.areaD(BODY);
const camera = add({
  name: "camera",
  tags: ["camera", "photo", "take photo", "相机", "拍照", "照相"],
  stroke: [P.d(BODY), P.circle(12, 13, 3.75)],
  fill: (h) => h.sub(bodyFill(h), h.band(P.circle(12, 13, 3.75), 1.75)),
  secondary: bodySec,
});
add(withBadge(camera, "plus", { name: "camera-add", tags: ["add camera", "new camera", "添加相机", "添加摄像头"] }));
add(withBadge(camera, "settings", { name: "camera-settings", tags: ["camera settings", "camera options", "相机设置"] }));
add(withBadge(camera, "clock", { name: "timer-camera", tags: ["self timer", "camera timer", "countdown", "定时拍照", "自拍定时"] }));
{
  const a = P.d("M8.5 12.5A3.5 3.5 0 0 1 14.5 10.25");
  const b = P.d("M15.5 13.5A3.5 3.5 0 0 1 9.5 15.75");
  const ha = P.poly([[14.75, 8], [14.75, 10.5], [12.25, 10.5]]);
  const hb = P.poly([[9.25, 18], [9.25, 15.5], [11.75, 15.5]]);
  add({
    name: "camera-switch",
    tags: ["switch camera", "flip camera", "front rear", "切换摄像头", "翻转镜头"],
    stroke: [P.d(BODY), a, b, ha, hb],
    fill: (h) => h.sub(bodyFill(h), bands(h, [a, b, ha, hb], 1.75)),
    secondary: bodySec,
  });
}
{
  const phone = P.rect(5.5, 2.5, 13, 19, 2.5);
  const front = [P.dot(12, 5.25, 0.35), P.circle(12, 11, 2.25), P.d("M8.5 17.5A3.5 3.5 0 0 1 15.5 17.5")];
  add({
    name: "camera-front",
    tags: ["front camera", "selfie camera", "前置摄像头", "自拍"],
    stroke: [phone, ...front],
    fill: (h) => h.sub(grow(phone), h.disc(12, 5.25, 1.1), bands(h, front.slice(1), 1.75)),
    secondary: rectArea(phone),
  });
  const module = P.rect(8, 4.75, 5, 8, 1.75);
  const lenses = [P.circle(10.5, 7, 0.6), P.circle(10.5, 10.5, 0.6)];
  add({
    name: "camera-rear",
    tags: ["rear camera", "back camera", "后置摄像头", "主摄"],
    stroke: [phone, module, ...lenses, P.dot(15.5, 6, 0.35)],
    fill: (h) => h.sub(grow(phone), h.sub(h.rrect(7.25, 4, 6.5, 9.5, 2.5), h.rrect(8.75, 5.5, 3.5, 6.5, 1)), h.disc(15.5, 6, 1.1)),
    secondary: rectArea(phone),
  });
}
{
  const peaks = P.poly([[6.5, 16.5], [10, 12], [12.5, 14.75], [14, 13.25], [17.5, 16.5]]);
  add({
    name: "image-capture",
    tags: ["image capture", "take photo", "screenshot", "拍摄图片", "截图"],
    stroke: [...CORNERS, peaks, P.circle(14.5, 8.25, 1.25)],
    fill: (h) => h.union(bands(h, CORNERS, 3), h.band(peaks, 2.75), h.disc(14.5, 8.25, 2.25)),
    secondary: (h) => h.rrect(6, 6, 12, 12, 1.5),
  });
}
{
  // Six blades: each line starts on an inner hexagon vertex and runs to the rim.
  const blades = [];
  for (let k = 0; k < 6; k++) {
    const a = (k * 60 * Math.PI) / 180;
    const b = ((k * 60 + 120) * Math.PI) / 180;
    const v = [12 + 4 * Math.cos(a), 12 + 4 * Math.sin(a)];
    const dir = [Math.cos(b - Math.PI / 6 - Math.PI / 2), Math.sin(b - Math.PI / 6 - Math.PI / 2)];
    // advance to the ring (r=9)
    const bx = v[0] - 12;
    const by = v[1] - 12;
    const B = bx * dir[0] + by * dir[1];
    const t = -B + Math.sqrt(B * B - (bx * bx + by * by - 81));
    blades.push(P.line(v[0], v[1], v[0] + dir[0] * t, v[1] + dir[1] * t));
  }
  add({
    name: "aperture",
    tags: ["aperture", "f-stop", "iris", "光圈", "镜头光圈"],
    stroke: [RING, ...blades],
    fill: (h) => h.sub(ringFill(h), bands(h, blades, 1.75)),
    secondary: ringSec,
  });
}
plate("iso", ["iso", "sensitivity", "感光度"], "ISO");
plate("raw", ["raw", "raw photo", "原始格式", "RAW格式"], "RAW", 6, 1.5);
plate("jpeg", ["jpeg", "jpg", "photo format", "图片格式"], "JPG");
plate("white-balance", ["white balance", "wb", "color temperature", "白平衡", "色温"], "WB", 6.5);
{
  const sq = P.rect(3, 3, 18, 18, 3.5);
  const diag = P.line(4.5, 19.5, 19.5, 4.5);
  const marks = [P.line(6, 8.5, 11, 8.5), P.line(8.5, 6, 8.5, 11), P.line(13, 15.5, 18, 15.5)];
  add({
    name: "exposure",
    tags: ["exposure", "ev", "exposure compensation", "曝光", "曝光补偿"],
    stroke: [sq, diag, ...marks],
    fill: (h) => h.sub(grow(sq), h.band(diag, 1.75), bands(h, marks, 1.75)),
    secondary: (h) => h.areaD("M3 6.5A3.5 3.5 0 0 1 6.5 3H21L3 21Z"),
  });
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return P.line(12 + 7.25 * Math.cos(a), 12 + 7.25 * Math.sin(a), 12 + 9.25 * Math.cos(a), 12 + 9.25 * Math.sin(a));
  });
  const sun = (name, tags, sign) =>
    add({
      name,
      tags,
      stroke: [P.circle(12, 12, 4.75), ...rays, ...sign],
      fill: (h) => h.union(h.sub(h.disc(12, 12, 5.75), bands(h, sign, 1.5)), bands(h, rays, 2.75)),
      secondary: (h) => h.disc(12, 12, 4.75),
    });
  sun("exposure-plus", ["exposure plus", "brighter", "increase exposure", "增加曝光", "提亮"], [P.line(10, 12, 14, 12), P.line(12, 10, 12, 14)]);
  sun("exposure-minus", ["exposure minus", "darker", "decrease exposure", "降低曝光", "压暗"], [P.line(10, 12, 14, 12)]);
}
for (const [name, str, tags] of [
  ["autofocus", "AF", ["autofocus", "af", "auto focus", "自动对焦"]],
  ["manual-focus", "MF", ["manual focus", "mf", "手动对焦"]],
]) {
  const t = text(str, 12, 12, 6.5);
  add({ name, tags, stroke: [...CORNERS, ...t], fill: (h) => h.union(bands(h, CORNERS, 3), bands(h, t, 2.75)), secondary: (h) => h.rrect(6, 6, 12, 12, 1.5) });
}
{
  const ticks = [P.line(12, 2.5, 12, 6), P.line(12, 18, 12, 21.5), P.line(2.5, 12, 6, 12), P.line(18, 12, 21.5, 12)];
  add({
    name: "focus-point",
    tags: ["focus point", "crosshair", "af point", "对焦点", "准星"],
    stroke: [P.circle(12, 12, 6.5), ...ticks, P.dot(12, 12, 0.5)],
    fill: (h) => h.union(h.sub(h.disc(12, 12, 7.5), h.sub(h.disc(12, 12, 5.5), h.disc(12, 12, 2))), bands(h, ticks, 2.75)),
    secondary: (h) => h.disc(12, 12, 6.5),
  });
}
const BOLT = [[13.5, 2.5], [5.5, 13.5], [11.5, 13.5], [10.5, 21.5], [18.5, 10.5], [12.5, 10.5]];
const flash = add({
  name: "flash",
  tags: ["flash", "lightning", "flash on", "闪光灯", "闪光"],
  stroke: [P.d(rpolyD(BOLT, 1))],
  fill: (h) => grown(h, BOLT, 1),
  secondary: (h) => h.areaD(rpolyD(BOLT, 1)),
});
add(withSlash(flash, { name: "flash-off", tags: ["flash off", "no flash", "关闭闪光灯"] }));
{
  const bolt = [[10.5, 2.5], [3.5, 12], [8.5, 12], [7.5, 19.5], [14.5, 10], [9.5, 10]];
  const a = text("A", 18.5, 18, 6.5);
  add({
    name: "flash-auto",
    tags: ["auto flash", "flash auto", "自动闪光"],
    stroke: [P.d(rpolyD(bolt, 0.75)), ...a],
    fill: (h) => h.union(grown(h, bolt, 0.75), bands(h, a, 2.75)),
    secondary: (h) => h.areaD(rpolyD(bolt, 0.75)),
  });
}
{
  const box = P.rect(2.5, 4.5, 19, 15, 2.5);
  add({
    name: "metering",
    tags: ["metering", "light meter", "spot metering", "测光", "测光模式"],
    stroke: [box, P.circle(12, 12, 3.5), P.dot(12, 12, 0.3)],
    fill: (h) => h.union(h.sub(grow(box), h.disc(12, 12, 4.5)), h.sub(h.disc(12, 12, 2.75), h.disc(12, 12, 1.5)), h.disc(12, 12, 0.75)),
    secondary: rectArea(box),
  });
}
{
  const outline = P.poly([[3, 20.5], [3, 15], [6, 15], [6, 10], [9, 10], [9, 5], [12, 5], [12, 8.5], [15, 8.5], [15, 12.5], [18, 12.5], [18, 16], [21, 16], [21, 20.5]]);
  const baseLine = P.line(2.5, 20.5, 21.5, 20.5);
  add({
    name: "histogram",
    tags: ["histogram", "levels", "tonal range", "直方图", "色阶"],
    stroke: [outline, baseLine],
    fill: (h) => h.union(h.area({ ...outline, closed: true }), h.band(outline, 2.5), h.band(baseLine, 2.75)),
    secondary: (h) => h.area({ ...outline, closed: true }),
  });
}
{
  const box = P.rect(2.5, 4.5, 19, 15, 2);
  const grid = [P.line(8.83, 4.5, 8.83, 19.5), P.line(15.17, 4.5, 15.17, 19.5), P.line(2.5, 9.5, 21.5, 9.5), P.line(2.5, 14.5, 21.5, 14.5)];
  add({
    name: "grid-camera",
    tags: ["camera grid", "rule of thirds", "composition grid", "九宫格", "构图线"],
    stroke: [box, ...grid],
    fill: (h) => h.sub(grow(box), bands(h, grid, 1.5)),
    secondary: rectArea(box),
  });
}
{
  const tube = P.rect(2.5, 8, 19, 8, 4);
  const marks = [P.line(8.5, 9.5, 8.5, 14.5), P.line(15.5, 9.5, 15.5, 14.5)];
  add({
    name: "level",
    tags: ["level", "horizon", "spirit level", "水平仪", "水平线"],
    stroke: [tube, ...marks, P.circle(12, 12, 1.5)],
    fill: (h) => h.sub(grow(tube), bands(h, marks, 1.5), h.sub(h.disc(12, 12, 2.5), h.disc(12, 12, 1))),
    secondary: rectArea(tube),
  });
}
{
  const front = P.rect(2.5, 8, 13, 13, 2);
  const backs = [P.d("M5.5 5H16A2 2 0 0 1 18 7V17.5"), P.d("M8.5 2.5H19A2 2 0 0 1 21 4.5V14.5")];
  add({
    name: "burst",
    tags: ["burst", "continuous shooting", "burst mode", "连拍", "连续拍摄"],
    stroke: [front, ...backs],
    fill: (h) => h.union(grow(front), bands(h, backs, 2.75)),
    secondary: rectArea(front),
  });
}
{
  const bust = [P.circle(12, 9.5, 3.5), P.d("M6 20.5A6 6 0 0 1 18 20.5")];
  const bokeh = [[4, 4.5], [20, 4.5], [3.5, 13], [20.5, 13]].map(([x, y]) => P.dot(x, y, 0.35));
  add({
    name: "portrait-mode",
    tags: ["portrait mode", "bokeh", "background blur", "人像模式", "背景虚化"],
    stroke: [...bust, ...bokeh],
    fill: (h) => h.union(h.disc(12, 9.5, 4.5), h.areaD("M5 20.5A7 7 0 0 1 19 20.5Z"), bokeh.map((d) => h.disc(d.x, d.y, 1.4))),
    secondary: (h) => h.union(h.disc(12, 9.5, 3.5), h.areaD("M6 20.5A6 6 0 0 1 18 20.5Z")),
  });
}
{
  const moon = "M19.5 14.5A8 8 0 1 1 9.5 4.5 6 6 0 0 0 19.5 14.5Z";
  const star = SPARKLE(18, 5.5, 3);
  add({
    name: "night-mode",
    tags: ["night mode", "low light", "night shot", "夜景模式", "夜间拍摄"],
    stroke: [P.d(moon), P.d(star)],
    fill: (h) => h.union(h.scaled(h.areaD(moon), 1.08, h.pt(11, 13)), h.scaled(h.areaD(star), 1.3, h.pt(18, 5.5))),
    secondary: (h) => h.areaD(moon),
  });
}
{
  const head = "M7 4C7 8.25 9 10.75 12 10.75S17 8.25 17 4L14.5 6 12 3 9.5 6Z";
  const stem = P.line(12, 10.75, 12, 21);
  const leaf = P.d("M12 18C11 15.5 9 14.25 6 14.25 6 17 8.5 18.5 12 18");
  add({
    name: "macro",
    tags: ["macro", "close up", "flower", "微距", "近摄"],
    stroke: [P.d(head), stem, leaf],
    fill: (h) => h.union(h.scaled(h.areaD(head), 1.12, h.pt(12, 7)), h.band(stem, 2.75), h.areaD("M12 18C11 15.5 9 14.25 6 14.25 6 17 8.5 18.5 12 18Z"), h.band(leaf, 2.5)),
    secondary: (h) => h.areaD(head),
  });
}
{
  const band = "M2.5 6Q12 8.5 21.5 6V18Q12 15.5 2.5 18Z";
  const peaks = P.poly([[6, 14.5], [9.5, 10.5], [12.5, 13.5], [14.5, 11.5], [18, 14.25]]);
  add({
    name: "panorama",
    tags: ["panorama", "wide photo", "pano", "全景", "全景照片"],
    stroke: [P.d(band), peaks],
    fill: (h) => h.sub(h.union(h.areaD(band), h.band(P.d(band), 1.5)), h.band(peaks, 1.75)),
    secondary: (h) => h.areaD(band),
  });
}
{
  add({
    name: "lens",
    tags: ["lens", "camera lens", "optics", "镜头", "相机镜头"],
    stroke: [RING, P.circle(12, 12, 5), P.d("M9.75 10.25A2.75 2.75 0 0 1 12 9")],
    fill: (h) => h.sub(ringFill(h), h.sub(h.disc(12, 12, 6), h.disc(12, 12, 4)), h.band(P.d("M9.75 10.25A2.75 2.75 0 0 1 12 9"), 1.5)),
    secondary: ringSec,
  });
  const lensView = (name, tags, spread) => {
    const rays = [P.line(9, 10.5, 21.5, 12 - spread), P.line(9, 13.5, 21.5, 12 + spread)];
    return add({
      name,
      tags,
      stroke: [P.circle(5.5, 12, 3), ...rays],
      fill: (h) => h.union(h.disc(5.5, 12, 4), bands(h, rays, 2.75)),
      secondary: (h) => h.areaD(`M9 10.5L21.5 ${12 - spread}V${12 + spread}L9 13.5Z`),
    });
  };
  lensView("lens-wide", ["wide angle", "wide lens", "广角", "广角镜头"], 8.5);
  lensView("lens-telephoto", ["telephoto", "zoom lens", "long lens", "长焦", "长焦镜头"], 2.5);
}
{
  const head = P.rect(7.5, 2.5, 9, 5.5, 1.5);
  const legs = [P.line(12, 10, 5, 21), P.line(12, 10, 19, 21), P.line(12, 10, 12, 20)];
  add({
    name: "tripod",
    tags: ["tripod", "stand", "camera stand", "三脚架", "支架"],
    stroke: [head, P.line(12, 8, 12, 10), ...legs],
    fill: (h) => h.union(grow(head), bands(h, [P.line(12, 8, 12, 10), ...legs], 2.75)),
    secondary: rectArea(head),
  });
}
{
  const cam = P.rect(3, 3, 9, 6, 1.5);
  const arm = P.poly([[12, 6], [16.5, 6], [16.5, 11.5], [12.5, 11.5]]);
  const handle = P.rect(10.5, 14, 4, 7.5, 2);
  add({
    name: "gimbal",
    tags: ["gimbal", "stabilizer", "handheld", "云台", "稳定器"],
    stroke: [cam, arm, P.line(12.5, 11.5, 12.5, 14), handle],
    fill: (h) => h.union(grow(cam), h.band(arm, 2.75), h.band(P.line(12.5, 11.5, 12.5, 14), 2.75), grow(handle)),
    secondary: (h) => h.union(rectArea(cam)(h), rectArea(handle)(h)),
  });
}
{
  const body = P.rect(7, 4.5, 10, 15, 2);
  const cross = [P.line(12, 9.5, 12, 14.5), P.line(9.5, 12, 14.5, 12)];
  const shake = [P.d("M4 8.5A5 5 0 0 0 4 15.5"), P.d("M20 8.5A5 5 0 0 1 20 15.5")];
  add({
    name: "stabilization",
    tags: ["stabilization", "ois", "anti shake", "防抖", "画面稳定"],
    stroke: [body, ...cross, ...shake],
    fill: (h) => h.union(h.sub(grow(body), bands(h, cross, 1.75)), bands(h, shake, 2.75)),
    secondary: rectArea(body),
  });
}

module.exports = {
  defs,
  aliases: {
    // Drawn identically to `instance`, so these names alias it.
    instance: ["keyframe"],
    next: ["skip-next"],
    previous: ["skip-previous"],
    rewind: ["fast-rewind"],
    "replay-10": ["rewind-10"],
    "replay-15": ["rewind-15"],
    "replay-30": ["rewind-30"],
    // Audio: synonyms of the speaker family already drawn.
    speaker: ["volume-medium", "unmute", "sound", "sound-on"],
    "volume-off": ["mute"],
    "speaker-off": ["sound-off"],
    controls: ["equalizer"],
    sliders: ["equalizer-horizontal"],
    // Timeline
    progress: ["progress-bar"],
    slider: ["scrubber"],
    timeline: ["timeline-vertical"],
    waiting: ["remaining-time"],
    // Video
    "file-video": ["video-file"],
    "video-off": ["video-camera-off"],
    film: ["film-strip"],
    fullscreen: ["fullscreen-enter"],
    fps: ["frame-rate"],
    // Camera
    "video-call": ["camera-video"],
    "media-library": ["photos"],
    capture: ["focus"],
    "record-circle": ["shutter"],
    flash: ["flash-on"],
  },
};
