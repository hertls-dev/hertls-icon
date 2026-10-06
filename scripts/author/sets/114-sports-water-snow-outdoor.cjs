// Set 114: Sports — water, snow & outdoor (sports-icon-library §35–§47):
// surfing, sailing, rowing, canoe & kayak, water sports, skiing, snowboarding, skating,
// curling, snow sports, climbing, hiking and camping.
// People share one pictogram (round head r1.75 + 2px limbs); synonyms are aliases.
const { P, h: H, rpolyD, withBadge } = require("../lib.cjs");

const SPORTS = ["sports"];
const paper = H.paper;

const defs = [];
const add = (def) => {
  const { aliases: _aliases, ...rest } = def;
  const full = { ...rest, categories: SPORTS };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
const areaOf = (h, p) => (p.t === "dot" ? h.disc(p.x, p.y, p.r) : h.area(p));
const rp = (pts, r = 0.75) => P.d(rpolyD(pts, r));

/** Transform path data: scale, then rotate about `at`, then translate. */
function tf(d, { r = 0, s = 1, at = [12, 12], dx = 0, dy = 0 } = {}) {
  const p = paper.PathItem.create(d);
  if (s !== 1) p.scale(s, H.pt(...at));
  if (r) p.rotate(r, H.pt(...at));
  if (dx || dy) p.translate(H.pt(dx, dy));
  const out = p.getPathData(null, 2);
  p.remove();
  return out;
}
const T = (d, o) => P.d(tf(d, o));
const ellD = (cx, cy, rx, ry, rot = 0) => {
  const e = new paper.Path.Ellipse({ center: [cx, cy], radius: [rx, ry] });
  if (rot) e.rotate(rot, H.pt(cx, cy));
  const out = e.getPathData(null, 2);
  e.remove();
  return out;
};
const ell = (...a) => P.d(ellD(...a));
const lineD = (x1, y1, x2, y2) => `M${x1} ${y1}L${x2} ${y2}`;
/** Transform a list of prims (lines / circles / d) into d prims. */
const primD = (p) => {
  switch (p.t) {
    case "poly":
      return `M${p.pts.map(([x, y]) => `${x} ${y}`).join("L")}${p.closed ? "Z" : ""}`;
    case "circle":
      return ellD(p.cx, p.cy, p.r, p.r);
    case "rect":
      return new paper.Path.Rectangle({ point: [p.x, p.y], size: [p.w, p.h], radius: p.r }).getPathData(null, 2);
    case "d":
      return p.d;
    default:
      throw new Error(p.t);
  }
};
const tfAll = (prims, o) => prims.map((p) => (p.t === "dot" ? p : T(primD(p), o)));

/**
 * Generic def: fill = bands of the strokes + areas of `solid` prims, minus `knock` details;
 * secondary = the solid areas (or `sec`).
 */
function mk(name, tags, stroke, o = {}) {
  const solid = o.solid ?? [];
  const knock = o.knock ?? [];
  const sep = o.sep ?? [];
  const lines = stroke.filter((p) => !knock.includes(p) && !sep.includes(p));
  return add({
    name,
    tags,
    stroke,
    fill:
      o.fill ??
      ((h) => {
        let f = h.union(bands(h, lines, o.w ?? 2.5), ...solid.map((p) => areaOf(h, p)));
        if (knock.length) f = h.sub(f, bands(h, knock, o.kw ?? 1.5));
        // `sep` prims (a rider) get a clear gap from everything else.
        if (sep.length) f = h.union(h.sub(f, bands(h, sep, 4.75)), bands(h, sep, 2.5), ...sep.filter((p) => p.t === "circle").map((p) => areaOf(h, p)));
        return f;
      }),
    // Without solid parts, the duotone layer falls back to the round heads.
    secondary: o.sec ?? ((h) => h.union((solid.length ? solid : stroke.filter((p) => p.t === "circle")).map((p) => areaOf(h, p)))),
  });
}
const head = (x, y) => P.circle(x, y, 1.75);
const wavesD = (y, x0 = 2, x1 = 22, amp = 1.25, step = 4) => {
  let d = `M${x0} ${y}`;
  for (let x = x0; x < x1 - 0.01; x += step) d += `q${step / 4} ${-amp} ${step / 2} 0t${step / 2} 0`;
  return d;
};
const water = (y, x0, x1, amp, step) => P.d(wavesD(y, x0, x1, amp, step));

// =====================================================================
// §35 Surfing
// =====================================================================
const BOARD = "M3.5 12C3.5 9.75 8 8.75 12 8.75S21 10.25 21 12s-5 3.25-9 3.25S3.5 14.25 3.5 12Z";
const surfboard = (() => {
  const board = T(BOARD, { r: -45 });
  const stringer = T("M6.5 12H18", { r: -45 });
  return mk("surfboard", ["surfboard", "board", "surf", "冲浪板", "冲浪"], [board, stringer], { solid: [board], knock: [stringer] });
})();

{
  const curl = P.d("M2 19c3 0 5-2 6.5-5S12 6.5 16 6.5c2.75 0 4.5 1.75 4.5 4 0 1.75-1.25 3-2.75 3-1.25 0-2.25-.9-2.25-2.1 0-.9.6-1.6 1.4-1.6");
  const sea = P.line(2, 21.5, 22, 21.5);
  const back = P.d("M20.5 10.5c0 4 .5 6.5 1.5 8.5");
  mk("wave", ["wave", "ocean wave", "surf wave", "sea", "海浪", "浪", "波浪"], [curl, back, sea], {
    sec: (h) => h.areaD("M2 19c3 0 5-2 6.5-5S12 6.5 16 6.5c2.75 0 4.5 1.75 4.5 4 0 4 .5 6.5 1.5 8.5Z"),
  });
}

{
  const board = P.d("M2.5 20h15.25a3.25 3.25 0 0 0 3.25-2.5");
  const body = [
    P.line(13, 7.25, 11, 12.25),
    P.poly([[6, 10.75], [12.5, 8.75], [18, 10.5]]),
    P.poly([[7, 18], [8, 14.75], [11, 12.25], [14.25, 14.25], [15, 18]]),
  ];
  const h0 = head(13.75, 4.75);
  mk("surfer", ["surfer", "surfing", "ride wave", "冲浪者", "冲浪", "冲浪运动"], [h0, board, ...body], {
    solid: [h0],
    sec: (h) => h.union(h.disc(13.75, 4.75, 1.75), h.areaD("M2.5 20h15.25a3.25 3.25 0 0 0 3.25-2.5L21 21.5H2.5Z")),
  });
}

{
  const board = P.d("M2.5 16.75h16a3 3 0 0 0 3-2.5");
  const h0 = head(17.25, 11);
  const body = [P.line(15, 13.75, 5, 13.75), P.poly([[13.25, 13.75], [11.75, 19.25]])];
  const sea = water(21, 2, 22, 0.9, 5);
  mk("surf-paddle", ["surf paddle", "paddle out", "prone paddle", "划水", "冲浪划水", "趴板"], [h0, board, ...body, sea], {
    solid: [h0],
  });
}

{
  const board = T(BOARD, { s: 0.72, r: -20, dy: -1.5 });
  const arc = P.d("M4 15.5A8.5 8.5 0 0 1 18.5 5.5");
  const head1 = P.poly([[16, 3.75], [18.75, 5.75], [16.5, 8.25]]);
  const sea = water(20.5, 2, 22, 1.1, 5);
  mk("surf-trick", ["surf trick", "aerial", "air", "冲浪特技", "空中动作", "冲浪花式"], [board, arc, head1, sea], { solid: [board] });
}

{
  const board = T(BOARD, { s: 0.68, r: -45, dx: 3.25, dy: -3.25 });
  const cuff = P.circle(5.75, 18.25, 2.5);
  const cord = P.d("M10.75 13.25c-1.75 0-1.25 1.75-2.5 2s-1.25-1-2.25.25");
  mk("surf-leash", ["surf leash", "leg rope", "leash", "脚绳", "冲浪脚绳", "冲浪绳"], [board, cord, cuff], { solid: [board] });
}

{
  const pts = [[9, 3], [15, 3], [19.5, 5.5], [20, 13], [18, 13], [17, 8.5], [16.5, 21], [13, 21], [12, 13], [11, 21], [7.5, 21], [7, 8.5], [6, 13], [4, 13], [4.5, 5.5]];
  const suit = rp(pts, 0.75);
  const zip = P.line(12, 3.5, 12, 9);
  mk("wetsuit", ["wetsuit", "diving suit", "surf suit", "潜水服", "湿式防寒衣", "冲浪服"], [suit, zip], { solid: [suit], knock: [zip] });
}

// =====================================================================
// §36 Sailing
// =====================================================================
const boatParts = () => [
  rp([[3, 16.5], [21, 16.5], [18.25, 20.5], [5.75, 20.5]], 1),
  rp([[12.25, 2.5], [12.25, 14], [19.5, 14]], 0.75),
  rp([[10.25, 5.5], [10.25, 14], [4.5, 14]], 0.75),
  P.line(12.25, 14, 12.25, 16.5),
];
const sailboat = (() => {
  const parts = boatParts();
  return mk("sailboat", ["sailboat", "sailing", "boat", "帆船", "航海", "帆船运动"], parts, { solid: parts.slice(0, 3) });
})();
{
  const parts = boatParts().map((p) => T(primD(p), { s: 0.52, at: [0, 0], dx: 0.25, dy: 9.75 }));
  const parts2 = boatParts().map((p) => T(primD(p), { s: 0.52, at: [0, 0], dx: 10.25, dy: 1.5 }));
  const all = [...parts, ...parts2];
  mk("regatta", ["regatta", "sailing race", "yacht race", "帆船赛", "帆船比赛", "赛帆"], all, {
    solid: [...parts.slice(0, 3), ...parts2.slice(0, 3)],
  });
}
{
  const hull = P.d("M2.5 15h19l-2.6 4.6a1.5 1.5 0 0 1-1.3.65H6.4a1.5 1.5 0 0 1-1.3-.65Z");
  const cabin = rp([[5.5, 15], [7.5, 10.5], [16, 10.5], [18.5, 15]], 0.75);
  const top = rp([[9, 10.5], [10.25, 7], [14, 7], [15.25, 10.5]], 0.6);
  const mast = P.line(12, 7, 12, 3);
  const wins = [P.line(9.5, 12.75, 10.5, 12.75), P.line(13.5, 12.75, 14.5, 12.75)];
  mk("yacht", ["yacht", "motor yacht", "boat", "游艇", "快艇", "船"], [hull, cabin, top, mast, ...wins], {
    solid: [hull, cabin, top],
    knock: wins,
  });
}
{
  const sail = P.d("M9 3.25c5 3 9 8.25 10.5 14.25H9");
  const mast = P.line(9, 2.5, 9, 21.5);
  const boom = P.line(5.5, 17.5, 19.5, 17.5);
  mk("sail", ["sail", "mainsail", "canvas", "帆", "船帆", "主帆"], [sail, mast, boom], {
    sec: (h) => h.areaD("M9 3.25c5 3 9 8.25 10.5 14.25H9Z"),
    fill: (h) => h.union(h.areaD("M9 3.25c5 3 9 8.25 10.5 14.25H9Z"), bands(h, [sail, mast, boom])),
  });
}
{
  const mast = P.line(12, 2.75, 12, 20.5);
  const spreader = P.line(7.5, 9, 16.5, 9);
  const shrouds = [P.poly([[12, 3.5], [7.5, 9], [5.5, 20.5]]), P.poly([[12, 3.5], [16.5, 9], [18.5, 20.5]])];
  const deck = P.line(3.5, 20.5, 20.5, 20.5);
  const flag = rp([[12, 2.75], [16, 4], [12, 5.25]], 0.4);
  mk("mast", ["mast", "rigging", "spar", "桅杆", "船桅", "索具"], [mast, spreader, ...shrouds, deck, flag], {
    solid: [flag],
    sec: (h) => h.areaD("M12 3.5L7.5 9 5.5 20.5h13L16.5 9Z"),
  });
}
{
  const hull = P.d("M2.5 8.5h13l-1.4 5.1a1.2 1.2 0 0 1-1.15.9H5.05a1.2 1.2 0 0 1-1.15-.9Z");
  const stock = P.line(17, 5, 17, 9.5);
  const tiller = P.line(17, 5, 11, 5);
  const blade = rp([[15.75, 9.5], [19.25, 9.5], [21, 15.5], [17.5, 20.5], [15.75, 20.5]], 1);
  const pin = P.line(17.25, 12, 17.25, 18);
  const sea = water(17.5, 2.5, 14.5, 0.9, 4);
  mk("rudder", ["rudder", "tiller", "steering", "舵", "船舵", "舵柄"], [hull, stock, tiller, blade, pin, sea], { solid: [hull, blade], knock: [pin] });
}
{
  const pole = P.line(5, 3, 5, 21);
  const sock = rp([[5, 4.5], [20, 7], [20, 11], [5, 13.5]], 0.75);
  const stripes = [P.line(10, 6, 10, 12), P.line(15, 6.75, 15, 11.25)];
  mk("wind-direction", ["wind direction", "windsock", "wind", "风向", "风向袋", "风向标"], [pole, sock, ...stripes], {
    solid: [sock],
    knock: stripes,
  });
}

// =====================================================================
// §37 Rowing
// =====================================================================
const oar = (x1, y1, x2, y2, blade = 2.6, bw = 1.5) => {
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const k = (len - blade) / len;
  const sx = x1 + (x2 - x1) * k;
  const sy = y1 + (y2 - y1) * k;
  return [P.line(x1, y1, sx, sy), ell((sx + x2) / 2 + (x2 - sx) * 0.1, (sy + y2) / 2 + (y2 - sy) * 0.1, blade, bw, ang)];
};
{
  const hull = rp([[2.5, 17.5], [21.5, 17.5], [19.5, 20], [4.5, 20]], 0.75);
  const h0 = head(7.5, 5.5);
  const body = [P.line(8.25, 7.75, 11, 14.5), P.poly([[11, 14.5], [15, 12], [18, 15.25]]), P.poly([[8.75, 9.25], [13, 11]])];
  const o = oar(13, 11, 4.5, 21.25, 0);
  mk("rower", ["rower", "rowing", "oarsman", "赛艇运动员", "赛艇", "划船"], [h0, hull, ...body, P.line(14.75, 9.5, 3.5, 21)], {
    solid: [hull],
    sep: [h0, ...body],
  });
}
{
  const hull = P.d("M2.5 12.5h19l-2.4 5.6a2 2 0 0 1-1.85 1.2H6.75a2 2 0 0 1-1.85-1.2Z");
  const oars = [...oar(9, 12.5, 3, 4), ...oar(15, 12.5, 21, 4)];
  const seat = P.line(8, 15.5, 16, 15.5);
  mk("rowing-boat", ["rowing boat", "rowboat", "dinghy", "划艇", "小船", "手划船"], [hull, seat, ...oars], {
    solid: [hull, oars[1], oars[3]],
    knock: [seat],
  });
}
{
  const o = oar(4, 20, 18, 6, 4);
  const collar = P.line(8.25, 14, 10, 15.75);
  mk("rowing-oar", ["rowing oar", "oar", "blade", "桨", "赛艇桨", "船桨"], [...o, collar], { solid: [o[1]] });
}
{
  const o = [...oar(4, 21, 18, 5, 3.6), ...oar(20, 21, 6, 5, 3.6)];
  mk("scull", ["scull", "sculling", "sculls", "双桨", "单人双桨", "双桨赛艇"], o, { solid: [o[1], o[3]] });
}
const shellParts = () => {
  const shell = P.d("M2 12c4-2 16-2 20 0-4 2-16 2-20 0Z");
  const oars = [...oar(8, 12, 5.5, 3, 2.2, 1), ...oar(8, 12, 10.5, 21, 2.2, 1), ...oar(16, 12, 13.5, 3, 2.2, 1), ...oar(16, 12, 18.5, 21, 2.2, 1)];
  return [shell, ...oars];
};
{
  const parts = shellParts();
  mk("rowing-shell", ["rowing shell", "racing shell", "eight", "赛艇艇身", "赛艇", "竞赛艇"], parts, {
    solid: [parts[0], parts[2], parts[4], parts[6], parts[8]],
  });
}
{
  const shell = shellParts();
  const selected = [shell[0], shell[1], shell[2], shell[7], shell[8]].map((p) => T(primD(p), { s: 0.8 }));
  const lanes = [4, 12, 20].flatMap((x) => [P.dot(x, 3.5, 0.5), P.dot(x, 20.5, 0.5)]);
  mk("rowing-race", ["rowing race", "regatta lane", "rowing regatta", "赛艇比赛", "划船比赛", "赛艇竞速"], [...selected, ...lanes], {
    solid: [selected[0]],
  });
}
{
  const h0 = P.circle(6.5, 7.5, 2.5);
  const body = P.d("M2 20v-1.75A4.25 4.25 0 0 1 6.25 14H8");
  const horn = rp([[10, 8.25], [19.5, 4], [19.5, 15], [10, 10.75]], 0.75);
  const grip = P.line(13.5, 11.5, 13, 15);
  mk("coxswain", ["coxswain", "cox", "megaphone", "舵手", "赛艇舵手", "指挥"], [h0, body, horn, grip], { solid: [h0, horn] });
}

// =====================================================================
// §38 Canoe & Kayak
// =====================================================================
{
  const hull = T("M2.5 12C5 8.25 8.5 8.5 12 8.5s7 -.25 9.5 3.5c-2.5 3.75-6 3.5-9.5 3.5s-7 .25-9.5-3.5Z", { r: -45 });
  const thwarts = [T("M8 9v6", { r: -45 }), T("M16 9v6", { r: -45 }), T("M12 8.75v6.5", { r: -45 })];
  mk("canoe", ["canoe", "open canoe", "boat", "独木舟", "划艇", "皮艇"], [hull, ...thwarts], { solid: [hull], knock: thwarts });
}
{
  const hull = T("M2.5 12c3-2.25 6-2.5 9.5-2.5s6.5.25 9.5 2.5c-3 2.25-6 2.5-9.5 2.5S5.5 14.25 2.5 12Z", { r: -45 });
  const cockpit = P.d(ellD(12, 12, 1.4, 2.5, 45));
  const pad = [T("M12 5.5V18.5", { r: -45 }), T(ellD(12, 3.75, 1.3, 2.25), { r: -45 }), T(ellD(12, 20.25, 1.3, 2.25), { r: -45 })];
  mk("kayak", ["kayak", "sea kayak", "paddle", "皮艇", "皮划艇", "单人艇"], [hull, cockpit, ...pad], {
    solid: [hull, pad[1], pad[2]],
    knock: [cockpit],
    kw: 1.2,
  });
}
{
  const parts = [P.line(10, 3, 14, 3), P.line(12, 3, 12, 11.75), P.d("M12 11.25c2 0 3 2.25 3 4.75s-1.5 5-3 5-3-2.5-3-5 1-4.75 3-4.75Z")];
  const all = tfAll(parts, { r: 30 });
  mk("canoe-paddle", ["canoe paddle", "single blade paddle", "paddle", "单叶桨", "划艇桨", "独木舟桨"], all, { solid: [all[2]] });
}
{
  const parts = [P.line(6.5, 17.5, 17.5, 6.5), ell(4.75, 19.25, 1.6, 3.25, 45), ell(19.25, 4.75, 1.6, 3.25, 45)];
  mk("kayak-paddle", ["kayak paddle", "double blade paddle", "paddle", "双叶桨", "皮艇桨", "双头桨"], parts, { solid: parts.slice(1) });
}
{
  const hull = P.d("M4 15h17.5c-.75 2.75-3.5 4.75-8 4.75S4.75 17.75 4 15Z");
  const h0 = head(13.5, 4.25);
  const body = [P.line(13, 6.5, 11.5, 11.5), P.poly([[11.5, 11.5], [14, 12.75], [14, 15]]), P.poly([[12.75, 8], [16, 10.5]])];
  const pad = [P.line(17.75, 6, 15.25, 15), ell(14.6, 18, 1.2, 2.25, 15)];
  const speed = [P.line(2, 9, 6, 9), P.line(2, 12, 5, 12)];
  mk("canoe-sprint", ["canoe sprint", "canoe race", "sprint canoe", "划艇竞速", "皮划艇静水", "划艇比赛"], [hull, h0, ...body, ...pad, ...speed], {
    solid: [hull, pad[1]],
    sep: [h0, ...body],
  });
}
{
  const hull = P.d("M3 15.5c3 2.25 15 2.25 18.5 0-3.5-1.5-7-2-9-2s-6 .5-9.5 2Z");
  const h0 = head(12.75, 6);
  const body = [P.line(12.5, 8.25, 12, 13), P.poly([[12.5, 9.5], [15, 11.5]])];
  const pad = [P.line(10, 15.5, 20.5, 5), ell(9, 17, 1.2, 2.25, 45), ell(20.5, 4.75, 1.2, 2.25, 45)];
  const speed = [P.line(2, 8.5, 6.5, 8.5), P.line(2, 11.5, 5, 11.5)];
  mk("kayak-sprint", ["kayak sprint", "kayak race", "sprint kayak", "皮艇竞速", "静水皮艇", "皮艇比赛"], [hull, h0, ...body, ...pad.slice(0, 1), pad[2], ...speed], {
    solid: [hull, pad[2]],
    sep: [h0, ...body],
  });
}
{
  const wire = P.line(2.5, 3, 21.5, 3);
  const poles = [P.line(8, 3, 8, 10), P.line(16, 3, 16, 10)];
  const hull = P.d("M2.5 17.5c3 2 16 2 19 0-3-1.5-6.5-2-9.5-2s-6.5.5-9.5 2Z");
  const h0 = head(12, 11.75);
  const pad = P.line(5, 19.5, 19, 12.5);
  mk("slalom-kayak", ["slalom kayak", "canoe slalom", "gate", "激流回旋", "皮艇回旋", "回旋赛"], [wire, ...poles, hull, h0, pad], { solid: [hull], sep: [h0] });
}
{
  const hull = T("M2.5 13c3 2 15 2 18.5 0-3.5-1.5-7-2-9.5-2s-6 .5-9 2Z", { r: -15, dy: -1 });
  const h0 = head(12, 6.25);
  const pad = P.line(4.5, 4.5, 19, 14);
  const rough = [P.d("M2 18.5l2.5-2 2.5 2 2.5-2 2.5 2 2.5-2 2.5 2 2.5-2 2.5 2"), P.d("M4 21.5h16")];
  mk("whitewater-kayak", ["whitewater kayak", "white water", "rapids", "激流皮艇", "急流", "白水皮划艇"], [hull, h0, pad, ...rough], {
    solid: [hull],
    sep: [h0],
  });
}

// =====================================================================
// §39 Water Sports
// =====================================================================
{
  const drop = P.d("M12 2.5c3.75 4.25 6.75 7.75 6.75 11.75a6.75 6.75 0 0 1-13.5 0C5.25 10.25 8.25 6.75 12 2.5Z");
  const wv = water(15, 7, 17, 1.1, 5);
  mk("water-sports", ["water sports", "aquatics", "water", "水上运动", "水上项目", "水运动"], [drop, wv], { solid: [drop], knock: [wv] });
}
{
  const h0 = head(8.5, 5.5);
  const body = [P.line(8.75, 7.75, 7.5, 13), P.poly([[8.5, 9.25], [13, 10.25]]), P.poly([[7.5, 13], [10.75, 15.25], [9.75, 18.5]])];
  const rope = P.line(13, 10.25, 21.5, 7);
  const ski = P.line(3.5, 19, 15.5, 19);
  const sea = water(21.5, 2, 22, 0.9, 5);
  mk("waterski", ["waterski", "water skiing", "water ski", "滑水", "滑水运动", "水橇"], [h0, ...body, rope, ski, sea], { sep: [h0, ...body] });
}
{
  const board = T(primD(P.rect(4, 16.25, 13, 3.5, 1.75)), { r: -12, at: [10.5, 18] });
  const h0 = head(10, 4.75);
  const body = [P.line(10, 7, 10.25, 11.5), P.poly([[9.5, 8.75], [15, 9.5]]), P.poly([[7, 16.75], [7.75, 13.5], [10.25, 11.5], [13.25, 13], [13.5, 16]])];
  const rope = P.line(15, 9.5, 21.5, 5.5);
  const wake = P.d("M17.5 21.5c1.5-1.25 3-1.5 4.5-1.5");
  mk("wakeboard", ["wakeboard", "wakeboarding", "wake", "尾波板", "尾波滑水", "滑水板"], [board, h0, ...body, rope, wake], {
    solid: [board],
    sep: [h0, ...body],
  });
}
{
  const board = P.d("M2.5 20h16.25a2.75 2.75 0 0 0 2.75-2");
  const mast = P.line(7.5, 18, 12.5, 2.5);
  const sail = P.d("M12.5 2.5c4.25 4 7.25 8.75 7.75 13.75L7.5 18");
  const boom = P.line(9.25, 12.5, 17, 11);
  mk("windsurfing", ["windsurfing", "windsurf", "sailboard", "帆板", "风帆冲浪", "帆板运动"], [board, mast, sail, boom], {
    sec: (h) => h.areaD("M12.5 2.5c4.25 4 7.25 8.75 7.75 13.75L7.5 18Z"),
    fill: (h) => h.sub(h.union(h.areaD("M12.5 2.5c4.25 4 7.25 8.75 7.75 13.75L7.5 18Z"), bands(h, [board, mast, sail])), bands(h, [boom], 1.5)),
  });
}
{
  const kite = P.d("M2.5 7C4.5 3.25 13 3.25 15 7c-2-.75-4-1.25-6.25-1.25S4.5 6.25 2.5 7Z");
  const lines = [P.line(3, 7, 15, 13.5), P.line(14.5, 7, 15, 13.5)];
  const h0 = head(18.75, 10);
  const body = [P.line(18.5, 12.25, 17.25, 16.75), P.line(18.25, 13.5, 15, 13.5), P.poly([[15, 20], [17.25, 16.75], [19.5, 20]])];
  const board = P.line(12.5, 21, 21.5, 21);
  mk("kitesurfing", ["kitesurfing", "kiteboarding", "kite surf", "风筝冲浪", "风筝板", "风筝滑水"], [kite, ...lines, h0, ...body, board], {
    solid: [kite],
    sep: [h0],
  });
}
{
  const board = P.d("M2.5 12c0-2.25 4.5-3.25 9.5-3.25S21.5 9.5 21.5 12s-4.5 3.25-9.5 3.25S2.5 14.25 2.5 12Z");
  const grip = P.line(10, 12, 14, 12);
  const pad = [P.line(4.5, 21, 16, 5.25), ell(17, 4, 1, 2, 36)];
  mk("paddleboard", ["paddleboard", "paddle board", "board", "桨板", "划桨板", "冲浪桨板"], [board, grip, ...pad], {
    solid: [board],
    knock: [grip],
    sep: [pad[0]],
  });
}
{
  const board = P.line(3, 19, 17, 19);
  const h0 = head(10, 4);
  const body = [P.line(10, 6.25, 10, 12), P.poly([[8.75, 19], [10, 12], [11.5, 19]]), P.poly([[10, 8], [14.25, 9.75]]), P.poly([[10, 9.5], [13.5, 7.5]])];
  const pad = [P.line(15.5, 4.5, 19.5, 18), ell(20, 19.5, 1, 2, -16)];
  const sea = water(21.75, 2, 22, 0.9, 5);
  mk("sup", ["sup", "stand up paddle", "paddle boarding", "站立式桨板", "立式桨板", "站立划桨"], [board, h0, ...body, ...pad, sea], {
    solid: [pad[1]],
    sep: [h0, ...body],
  });
}
{
  const hull = P.d("M2.5 15.5h11l3.25-3h3.5c.6 0 1 .5.9 1.1l-.75 3.65a2.5 2.5 0 0 1-2.45 2H5A2.5 2.5 0 0 1 2.5 16.75Z");
  const seat = rp([[5.5, 15.5], [6.5, 12.5], [11, 12.5], [12, 15.5]], 0.6);
  const bar = P.poly([[14.5, 12.5], [13.25, 8.5], [11.5, 8.5]]);
  const sea = water(21.75, 2, 22, 0.9, 5);
  mk("jet-ski", ["jet ski", "personal watercraft", "waverunner", "摩托艇", "水上摩托", "水上摩托车"], [hull, seat, bar, sea], { solid: [hull, seat] });
}
{
  const raft = P.rect(2.5, 13.25, 19, 5, 2.5);
  const heads = [head(7.5, 6.5), head(14, 6.5)];
  const bodies = [P.line(7.5, 8.75, 7.5, 13.25), P.line(14, 8.75, 14, 13.25)];
  const pad = [P.line(10.5, 12, 18.75, 4.75), ell(19.75, 3.75, 1.1, 2, 49)];
  const sea = water(21.5, 2, 22, 0.9, 5);
  mk("rafting", ["rafting", "white water rafting", "raft", "漂流", "激流漂流", "橡皮艇"], [raft, ...heads, ...bodies, ...pad, sea], {
    solid: [raft, pad[1]],
    sep: heads,
  });
}
{
  const mask = P.d("M3 9.5A2.5 2.5 0 0 1 5.5 7h9A2.5 2.5 0 0 1 17 9.5v3a3 3 0 0 1-3 3h-1.5L11 13.5H9l-1.5 2H6a3 3 0 0 1-3-3Z");
  const tube = P.d("M17 14.5h1.25a1.75 1.75 0 0 0 1.75-1.75V3");
  const mouth = P.line(18.5, 3, 21.5, 3);
  const div = P.line(10, 7.5, 10, 11);
  mk("snorkeling", ["snorkeling", "snorkel", "mask", "浮潜", "浮潜面镜", "呼吸管"], [mask, tube, mouth, div, water(19.5, 2, 22, 1, 5)], {
    solid: [mask],
    knock: [div],
  });
}
{
  const h0 = head(4.75, 12.5);
  const body = [P.line(6.75, 12.5, 14.5, 12.5), P.poly([[19.25, 10.25], [14.5, 12.5], [19.25, 14.75]]), P.line(8, 13, 6.75, 16.5)];
  const tank = P.rect(8, 7.75, 7, 2.75, 1.375);
  const fins = [ell(20, 9.5, 1.1, 1.9, 60), ell(20, 15.5, 1.1, 1.9, -60)];
  const bubbles = [P.circle(4.5, 7, 1.25), P.circle(6.5, 3.75, 0.75)];
  mk("scuba-diving", ["scuba diving", "scuba", "diver", "水肺潜水", "潜水", "深潜"], [h0, ...body, tank, ...fins, ...bubbles], {
    solid: [h0, tank, ...fins],
  });
}
{
  const line = P.line(3.5, 2.5, 3.5, 21.5);
  const h0 = head(9.5, 18);
  const body = [P.line(10.75, 16.25, 15.5, 9.5), P.line(10.25, 14.75, 8, 12.25)];
  const fin = rp([[15.5, 9.5], [14.25, 3.5], [21, 8.25]], 0.75);
  const bubbles = [P.circle(14.5, 19.5, 1), P.circle(17.5, 17.5, 0.6)];
  mk("freediving", ["freediving", "free diving", "apnea", "自由潜水", "屏气潜水", "闭气潜水"], [line, h0, ...body, fin, ...bubbles], {
    solid: [h0, fin],
  });
}

// =====================================================================
// §40 Skiing
// =====================================================================
/** Downhill skier on a falling ski line; `o.tuck` folds them into a racing crouch. */
const skierParts = () => {
  const h0 = head(15, 4.25);
  const body = [P.line(14.25, 6.5, 11, 11.25), P.poly([[11, 11.25], [14.25, 13.75], [12.25, 17.5]]), P.poly([[13.75, 8], [17.25, 10.25]])];
  const pole = P.line(17.25, 10.25, 15.5, 17);
  const ski = P.line(3.5, 15.5, 21, 20.75);
  return { h0, body, pole, ski };
};
const skier = (() => {
  const { h0, body, pole, ski } = skierParts();
  return mk("skiing", ["skiing", "skier", "ski", "滑雪", "滑雪者", "滑雪运动"], [h0, ...body, pole, ski], { sep: [h0, ...body] });
})();
{
  const ski = (dx) => P.d(`M${5 + dx} 21L${15 + dx} 4.75a2 2 0 0 1 2.4-1.05`);
  const skis = [ski(-1.5), ski(3)];
  const bind = [P.line(7.5, 13.5, 10.5, 15.25), P.line(12, 13.5, 15, 15.25)];
  mk("skis", ["skis", "pair of skis", "ski", "滑雪板", "双板", "滑雪橇"], [...skis, ...bind], { sec: (h) => bands(h, skis, 2) });
}
{
  const poles = [P.line(6, 3.5, 16.5, 20.5), P.line(18, 3.5, 7.5, 20.5)];
  const grips = [P.line(5, 2, 6.5, 4.25), P.line(19, 2, 17.5, 4.25)];
  const baskets = [ell(15.5, 18.75, 2, 0.75, 32), ell(8.5, 18.75, 2, 0.75, -32)];
  mk("ski-poles", ["ski poles", "poles", "ski sticks", "滑雪杖", "雪杖", "滑雪手杖"], [...poles, ...grips, ...baskets], {
    sec: (h) => h.union(baskets.map((p) => h.area(p))),
  });
}
{
  const boot = rp([[6, 3], [14.5, 3], [15, 9.5], [20, 13], [20.5, 18], [3.5, 18], [5, 11]], 1);
  const sole = P.line(3, 21, 21, 21);
  const buckles = [P.line(8, 7, 13, 7), P.line(8, 11, 14, 11), P.line(14, 14.5, 18, 14.5)];
  mk("ski-boots", ["ski boots", "ski boot", "boot", "滑雪靴", "雪靴", "双板鞋"], [boot, sole, ...buckles], { solid: [boot], knock: buckles });
}
const GOGGLE = "M3.5 9.5A2.5 2.5 0 0 1 6 7h12a2.5 2.5 0 0 1 2.5 2.5v3.5a3 3 0 0 1-3 3h-3L13 13.5h-2L9.5 16h-3a3 3 0 0 1-3-3Z";
{
  const lens = P.d(GOGGLE);
  const strap = [P.line(2, 10, 3.5, 10), P.line(20.5, 10, 22, 10), P.line(2, 13, 3.5, 13), P.line(20.5, 13, 22, 13)];
  const glare = P.line(6.5, 10, 9, 10);
  mk("ski-goggles", ["ski goggles", "snow goggles", "goggles", "滑雪护目镜", "雪镜", "护目镜"], [lens, ...strap, glare], { solid: [lens], knock: [glare] });
}
{
  const shell = P.d("M3.5 16.5a8.5 8.5 0 0 1 17 0v1a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5Z");
  const visor = rp([[12, 10.5], [20.25, 10.5], [20.5, 15], [12, 15]], 1);
  const ear = P.line(6.5, 19, 6.5, 21);
  mk("ski-helmet", ["ski helmet", "snow helmet", "helmet", "滑雪头盔", "雪盔", "头盔"], [shell, visor, ear], {
    fill: (h) => h.union(h.sub(h.area(shell), h.band(visor, 4.5)), h.area(visor), h.band(ear, 2.5)),
    sec: (h) => h.area(visor),
  });
}
{
  const cable = P.line(2, 5, 22, 2.5);
  const hanger = P.line(12, 3.75, 12, 10.5);
  const chair = P.d("M7.5 10.5v7a1.5 1.5 0 0 0 1.5 1.5h8.5");
  const bar = P.line(6, 10.5, 18, 10.5);
  const foot = P.poly([[15, 13.5], [15, 21], [18, 21]]);
  mk("ski-lift", ["ski lift", "chairlift", "chair lift", "滑雪缆车", "缆车", "吊椅"], [cable, hanger, bar, chair, foot], {
    sec: (h) => h.areaD("M7.5 10.5v7a1.5 1.5 0 0 0 1.5 1.5h8.5V10.5Z"),
  });
}
{
  const slope = rp([[2.5, 6], [21.5, 20.5], [2.5, 20.5]], 1);
  const path1 = P.d("M5 11.5c3 1 1 3 4 4.25s1.5 2.75 4.5 3.25");
  const flag = P.line(17, 3, 17, 10.5);
  const pennant = rp([[17, 3], [21, 4.5], [17, 6]], 0.4);
  mk("ski-slope", ["ski slope", "piste", "run", "滑雪坡道", "雪道", "滑雪道"], [slope, path1, flag, pennant], {
    solid: [slope, pennant],
    knock: [path1],
  });
}
{
  const peaks = rp([[2, 21], [8.5, 11], [12, 15.5], [15.5, 10], [22, 21]], 0.75);
  const cap = P.poly([[6.5, 14], [8.5, 15], [10, 13.5]]);
  const cable = P.line(2, 8, 22, 3);
  const hanger = P.line(12, 5.5, 12, 7.25);
  const chair = P.line(10, 7.5, 14, 7.5);
  mk("ski-resort", ["ski resort", "ski area", "mountain resort", "滑雪场", "滑雪度假村", "雪场"], [peaks, cap, cable, hanger, chair], {
    solid: [peaks],
    knock: [cap],
  });
}
{
  const { h0, body, pole, ski } = skierParts();
  const peak = rp([[2, 10], [5.5, 3.5], [9, 10]], 0.6);
  mk("alpine-skiing", ["alpine skiing", "downhill skiing", "downhill", "高山滑雪", "滑降", "速降滑雪"], [peak, h0, ...body, pole, ski], {
    solid: [peak],
    sep: [h0, ...body],
  });
}
const xcSkier = (x = 0) => ({
  h0: head(12 + x, 3.75),
  body: [
    P.line(11.75 + x, 6, 11 + x, 12),
    P.poly([[11 + x, 12], [14 + x, 15.5], [15.5 + x, 19.5]]),
    P.poly([[11 + x, 12], [8.5 + x, 15.25], [5 + x, 18]]),
    P.poly([[11.5 + x, 8], [14.75 + x, 10.25]]),
    P.poly([[11.5 + x, 8], [8 + x, 10.5]]),
  ],
  pole: P.line(8 + x, 10.5, 3 + x, 18.5),
  skis: [P.line(2, 20.5, 8.5, 18.75), P.line(11, 20.5, 22, 20.5)],
});
{
  const { h0, body, pole, skis } = xcSkier();
  mk("cross-country-skiing", ["cross country skiing", "nordic skiing", "xc ski", "越野滑雪", "北欧滑雪", "长距离滑雪"], [h0, ...body, pole, ...skis], {
    sep: [h0, ...body],
  });
}
{
  const { h0, body, pole, ski } = skierParts();
  const fig = tfAll([h0, ...body, pole, ski], { r: -150, s: 0.8, at: [12, 12], dy: 0.5 });
  const arc = P.d("M3 9.5A9.5 9.5 0 0 1 14.5 3");
  const snow = P.line(2, 21.5, 22, 21.5);
  mk("freestyle-skiing", ["freestyle skiing", "aerials", "ski trick", "自由式滑雪", "空中技巧", "滑雪特技"], [...fig, arc, snow], {
    solid: [fig[0]],
  });
}
{
  const ramp = P.d("M2 3.5c2.5 0 4 2 5.5 5.75S10.25 15 12.5 15");
  const h0 = head(19.75, 8);
  const body = [P.line(18, 8.75, 12.5, 11)];
  const skis = [P.line(12, 12.75, 21.5, 11.75), P.line(12, 12.75, 20.5, 15.25)];
  const hill = P.line(13, 21.5, 22, 18);
  mk("ski-jump", ["ski jump", "ski jumping", "jump hill", "跳台滑雪", "跳台", "滑雪跳台"], [ramp, h0, ...body, ...skis, hill], {
    solid: [h0],
    sep: [h0, ...body],
  });
}
{
  const gates = [P.line(6, 2.5, 6, 11), P.line(18, 13, 18, 21.5)];
  const flags = [rp([[6, 2.5], [10, 4.25], [6, 6]], 0.4), rp([[18, 13], [14, 14.75], [18, 16.5]], 0.4)];
  const dots = [P.dot(10.5, 9, 0.5), P.dot(12.5, 11, 0.5), P.dot(12.5, 13.5, 0.5), P.dot(10.5, 16, 0.5), P.dot(8, 18, 0.5), P.dot(13.75, 7, 0.5)];
  mk("slalom", ["slalom", "slalom gates", "giant slalom", "回转", "大回转", "回转赛"], [...gates, ...flags, ...dots], { solid: flags });
}
{
  const h0 = head(16, 8);
  const body = [P.line(14, 9.25, 8.5, 11.5), P.poly([[8.5, 11.5], [12.5, 13.5], [11.5, 17]]), P.poly([[13, 10.75], [11, 13]])];
  const pole = P.line(11, 13, 4.5, 10.5);
  const ski = P.line(5, 17.25, 21, 19.75);
  const speed = [P.line(2, 14, 5.5, 14), P.line(2, 20.5, 4, 20.5)];
  mk("super-g", ["super g", "super giant slalom", "speed skiing", "超级大回转", "超大回转", "速度滑雪"], [h0, ...body, pole, ski, ...speed], {
    solid: [h0],
    sep: [h0, ...body],
  });
}
{
  const { h0, body, pole, skis } = xcSkier();
  const rifle = P.line(7, 12.5, 17, 5);
  mk("biathlon", ["biathlon", "ski shooting", "rifle ski", "冬季两项", "滑雪射击", "两项"], [rifle, h0, ...body, pole, ...skis], {
    sep: [h0, ...body],
  });
}

// =====================================================================
// §41 Snowboarding
// =====================================================================
const boardAt = (x, y, w, r = 0, t = 3) => T(primD(P.rect(x - w / 2, y - t / 2, w, t, t / 2)), { r, at: [x, y] });
{
  const board = boardAt(12, 18.75, 18, -12, 3.5);
  const h0 = head(12.5, 4.25);
  const body = [P.line(12.25, 6.5, 11.5, 11.5), P.poly([[6.5, 10], [12, 7.75], [17.5, 9.5]]), P.poly([[8, 17.5], [8.5, 14.25], [11.5, 11.5], [14.75, 13.5], [15.25, 16.5]])];
  mk("snowboarding", ["snowboarding", "snowboarder", "board", "单板滑雪", "单板", "滑板滑雪"], [board, h0, ...body], { solid: [board], sep: [h0, ...body] });
}
{
  const board = boardAt(12, 12, 19.5, -45, 5.5);
  const binds = [T("M9 9.75v4.5", { r: -45 }), T("M15 9.75v4.5", { r: -45 })];
  mk("snowboard", ["snowboard", "board", "deck", "单板滑雪板", "单板", "雪板"], [board, ...binds], { solid: [board], knock: binds });
}
{
  const boot = rp([[6, 3], [13.5, 3], [14, 10], [19.5, 12.75], [20.5, 16.5], [20, 18], [4, 18], [4.5, 10]], 1.25);
  const sole = P.line(3.5, 21, 20.5, 21);
  const laces = [P.line(7, 6.5, 11.5, 6.5), P.line(7, 9.5, 11.5, 9.5), P.line(12.5, 13, 16, 15.25)];
  mk("snowboard-boots", ["snowboard boots", "snowboard boot", "soft boot", "单板滑雪靴", "单板鞋", "滑雪鞋"], [boot, sole, ...laces], {
    solid: [boot],
    knock: laces,
  });
}
{
  const ramp = P.d("M2 21h9.5v-6.5C7 14.5 4.25 17 2 21Z");
  const h0 = head(17, 3.5);
  const body = [P.line(16.75, 5.75, 16.25, 9), P.poly([[13.75, 11], [14.5, 8.75], [16.25, 9], [18.75, 10.5]]), P.poly([[13.25, 6.5], [16.5, 6.75], [20, 5.5]])];
  const board = boardAt(16.5, 12.75, 10, -15, 2.75);
  const ground = P.line(14, 21, 22, 21);
  mk("snowboard-jump", ["snowboard jump", "kicker", "big air", "单板滑雪跳跃", "单板跳台", "大跳台"], [ramp, h0, ...body, board, ground], {
    solid: [ramp, board],
    sep: [h0, ...body],
  });
}
{
  const rail = P.line(2.5, 15.75, 21.5, 13.25);
  const posts = [P.line(5, 15.5, 5, 21), P.line(19, 13.5, 19, 21)];
  const board = boardAt(12, 12.25, 12, -7.5, 2.5);
  const h0 = head(12, 3.25);
  const body = [P.line(12, 5.5, 12, 8.5), P.poly([[9.5, 11], [10.25, 8.75], [13.75, 8.5], [14.5, 10.5]]), P.poly([[7.5, 6.75], [12, 6.5], [16.5, 5.75]])];
  mk("snowboard-rail", ["snowboard rail", "rail slide", "jib", "单板滑雪护栏", "道具滑杆", "滑杆"], [rail, ...posts, board, h0, ...body], {
    solid: [board],
    sep: [h0, ...body],
  });
}
{
  const pipe = P.d("M2.5 8.5v1.5a9.5 9.5 0 0 0 19 0V8.5");
  const path1 = [P.dot(5.5, 7, 0.5), P.dot(7.5, 4.75, 0.5), P.dot(10, 3.5, 0.5)];
  const board = boardAt(15.5, 4.5, 7, 25, 2.5);
  mk("snowboard-halfpipe", ["snowboard halfpipe", "halfpipe", "half pipe", "单板滑雪U型池", "U型场地", "U型池"], [pipe, ...path1, board], {
    solid: [board],
    sec: (h) => h.union(h.areaD("M2.5 10a9.5 9.5 0 0 0 19 0Z"), h.area(board)),
  });
}
{
  const ground = P.d("M2 21c3 0 4-2.5 6.5-2.5S12 21 15 21s4-2.5 7-2.5");
  const rider = (x, y) => [head(x, y), P.line(x - 0.25, y + 2.25, x - 0.75, y + 5.75), boardAt(x - 0.75, y + 7.25, 7, -8, 2.25)];
  const r1 = rider(7, 5.25);
  const r2 = rider(17, 3.5);
  mk("snowboard-cross", ["snowboard cross", "boardercross", "sbx", "单板滑雪障碍追逐", "单板追逐", "障碍追逐"], [ground, ...r1, ...r2], {
    solid: [r1[2], r2[2]],
    sep: [r1[0], r1[1], r2[0], r2[1]],
  });
}

// =====================================================================
// §42 Skating
// =====================================================================
{
  const h0 = head(9.5, 4);
  const body = [P.line(9.75, 6.25, 11, 11.5), P.poly([[4.5, 9.5], [10, 8], [15, 9.25]]), P.line(11, 11.5, 11.5, 18.5), P.line(11, 11.5, 18.5, 14.5)];
  const blade = P.line(8.5, 20.5, 15, 20.5);
  mk("ice-skating", ["ice skating", "skater", "skating", "滑冰", "溜冰", "滑冰运动"], [h0, ...body, blade], { sep: [h0, ...body] });
}
{
  const h0 = head(6.5, 6);
  const body = [P.line(8.5, 7, 12.75, 10.5), P.line(12.75, 10.5, 20.5, 5.5), P.line(12.75, 10.5, 12.5, 18.5), P.poly([[9.5, 8], [7, 12.5]]), P.poly([[10.75, 9], [14, 4.5]])];
  const blade = P.line(9.5, 20.5, 15.5, 20.5);
  mk("figure-skating", ["figure skating", "figure skater", "spiral", "花样滑冰", "花滑", "花样滑冰运动员"], [h0, ...body, blade], { sep: [h0, ...body] });
}
{
  const h0 = head(7.5, 6.5);
  const body = [P.line(9.5, 7.5, 15, 9.5), P.poly([[15, 9.5], [11.5, 13.5], [12.5, 18]]), P.line(15, 9.5, 20.5, 15), P.poly([[10.5, 8.5], [13, 6.75]])];
  const blades = [P.line(9, 20, 16, 20), P.line(19, 17.5, 22, 14.5)];
  const speed = [P.line(2, 12, 6, 12), P.line(2, 15.5, 4.5, 15.5)];
  mk("speed-skating", ["speed skating", "speed skater", "long track", "速度滑冰", "速滑", "大道速滑"], [h0, ...body, ...blades, ...speed], {
    sep: [h0, ...body],
  });
}
{
  const h0 = head(9, 6);
  const body = [P.line(10.75, 7.25, 15.5, 10), P.line(11, 8, 6.5, 14.5), P.poly([[15.5, 10], [13.5, 14], [15.5, 17]]), P.line(15.5, 10, 20.5, 14)];
  const lane = P.d("M2 21.5c6-3 14-3 20 0");
  mk("short-track", ["short track", "short track speed skating", "track skating", "短道速滑", "短道", "短道速度滑冰"], [h0, ...body, lane], {
    sep: [h0, ...body],
  });
}
{
  const boot = rp([[5, 3], [12, 3], [12.5, 10], [18.5, 12.5], [19.5, 16.5], [4.5, 16.5]], 1);
  const blade = P.line(3, 20.5, 21, 20.5);
  const posts = [P.line(7, 16.5, 7, 20.5), P.line(16, 16.5, 16, 20.5)];
  const laces = [P.line(7, 7, 10.5, 7), P.line(7, 10.5, 11, 10.5)];
  mk("ice-skates", ["ice skates", "skates", "skate", "冰刀鞋", "冰鞋", "冰刀"], [boot, blade, ...posts, ...laces], { solid: [boot], knock: laces });
}
{
  const boot = rp([[6, 2.5], [12.5, 2.5], [13, 9.5], [18.5, 11.75], [19.5, 16], [6.5, 16], [5, 12.5]], 1);
  const blade = P.d("M3.5 20.5h14.75a2.75 2.75 0 0 0 2.25-4.5");
  const pick = P.poly([[19.5, 18], [21.25, 18.5], [20.5, 20], [22, 20.75]]);
  const posts = [P.line(7.5, 16, 7.5, 20.5), P.line(16.5, 16, 16.5, 20.5)];
  const laces = [P.line(8, 6.5, 11, 6.5), P.line(8, 10, 11.5, 10)];
  mk("figure-skate", ["figure skate", "figure skating boot", "toe pick", "花样滑冰鞋", "花滑冰鞋", "花样冰鞋"], [boot, blade, pick, ...posts, ...laces], {
    solid: [boot],
    knock: laces,
  });
}
{
  const shoe = rp([[5, 9.5], [11.5, 9.5], [12.5, 12], [18, 13.25], [19, 16.5], [4.5, 16.5]], 1);
  const blade = P.line(2, 20.5, 22, 20.5);
  const posts = [P.line(7, 16.5, 7, 20.5), P.line(16.5, 16.5, 16.5, 20.5)];
  mk("speed-skate", ["speed skate", "long blade", "clap skate", "速滑冰刀", "速滑鞋", "大道冰刀"], [shoe, blade, ...posts], { solid: [shoe] });
}
{
  const rink = P.rect(2.5, 5.5, 19, 13, 5);
  const loop = P.d("M8 9h8a3 3 0 0 1 0 6H8a3 3 0 0 1-3-3");
  const arrow = P.poly([[3.25, 13.5], [5, 11.75], [6.75, 13.5]]);
  mk("skating-rink", ["skating rink", "ice rink", "rink", "溜冰场", "滑冰场", "冰场"], [rink, loop, arrow], {
    solid: [rink],
    knock: [loop, arrow],
  });
}
{
  const h0 = head(12, 3.5);
  const body = [P.line(12, 5.75, 12, 13), P.poly([[9.25, 7.25], [12, 9.25], [14.75, 7.25]]), P.line(12, 13, 12, 19)];
  const blade = P.line(9.5, 20.5, 14.5, 20.5);
  const spin = P.d("M4.5 14c0 1.65 3.35 3 7.5 3s7.5-1.35 7.5-3S16.15 11 12 11");
  const tip = P.poly([[11.75, 9.25], [9.75, 11], [11.75, 12.75]]);
  mk("skating-spin", ["skating spin", "spin", "pirouette", "滑冰旋转", "旋转", "原地旋转"], [h0, ...body, blade, spin, tip], { sep: [h0, ...body] });
}
{
  const h0 = head(13, 3.75);
  const body = [P.line(12.75, 6, 11.75, 12), P.poly([[9.5, 8.25], [12.25, 9.75], [15, 8.5]]), P.line(11.75, 12, 11, 17)];
  const blade = P.line(8.5, 18.5, 13, 18.5);
  const arcs = [P.d("M6.5 6a8 8 0 0 0-.5 8.5"), P.d("M17.5 10a8 8 0 0 1 .25 7.5")];
  const ice = P.line(3, 21.5, 21, 21.5);
  mk("skating-jump", ["skating jump", "axel", "spin jump", "滑冰跳跃", "跳跃", "阿克塞尔跳"], [h0, ...body, blade, ...arcs, ice], { sep: [h0, ...body] });
}

// =====================================================================
// §43 Curling
// =====================================================================
const stoneParts = () => [
  P.d("M3 15.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z"),
  P.line(5.5, 16.5, 18.5, 16.5),
  P.d("M8.5 12.5V10A1.5 1.5 0 0 1 10 8.5h7.5"),
];
const curlingStone = (() => {
  const [body, band, handle] = stoneParts();
  return mk("curling-stone", ["curling stone", "stone", "rock", "冰壶石", "冰壶", "壶"], [body, band, handle], { solid: [body], knock: [band] });
})();
{
  const [body, band, handle] = tfAll(stoneParts(), { s: 0.78, at: [21, 21], dx: 0.5 });
  const speed = [P.line(2, 14.5, 6, 14.5), P.line(2, 18, 4.5, 18)];
  const ice = P.line(2, 21.5, 22, 21.5);
  mk("curling", ["curling", "curling sport", "slide stone", "冰壶", "冰壶运动", "冰上溜石"], [body, band, handle, ...speed, ice], {
    solid: [body],
    knock: [band],
  });
}
const broomHead = (x, y, r) => T(primD(P.rect(x - 5.5, y - 1.75, 11, 3.5, 1.75)), { r, at: [x, y] });
{
  const handle = P.line(18.5, 2.5, 9.5, 16);
  const hd = broomHead(8.5, 17.75, -34);
  mk("curling-broom", ["curling broom", "brush", "sweeper", "冰壶刷", "冰刷", "刷子"], [handle, hd], { solid: [hd] });
}
{
  const rings = [P.circle(12, 12, 9.5), P.circle(12, 12, 6), P.circle(12, 12, 2.75)];
  const tees = [P.line(2, 12, 22, 12), P.line(12, 2, 12, 22)];
  mk("curling-house", ["curling house", "house", "button", "冰壶营垒", "营垒", "大本营"], [...rings, ...tees], {
    fill: (h) => h.union(h.sub(h.disc(12, 12, 10.5), h.disc(12, 12, 6.75)), h.disc(12, 12, 3.75), bands(h, tees)),
    sec: (h) => h.sub(h.disc(12, 12, 9.5), h.disc(12, 12, 6)),
  });
}
{
  const sheet = P.rect(6.5, 2.5, 11, 19, 1.5);
  const rings = [P.circle(12, 7.5, 3.25), P.circle(12, 7.5, 1)];
  const hog = P.line(6.5, 13.5, 17.5, 13.5);
  const center = P.line(12, 13.5, 12, 21.5);
  mk("curling-sheet", ["curling sheet", "curling lane", "sheet", "冰壶赛道", "冰壶场地", "冰道"], [sheet, ...rings, hog, center], {
    solid: [sheet],
    knock: [...rings, hog, center],
  });
}
{
  const h0 = head(5.5, 4);
  const body = [P.line(6, 6.25, 7.5, 12), P.poly([[7.5, 12], [6, 16], [6.5, 20.5]]), P.poly([[7.5, 12], [10, 16], [10.5, 20.5]]), P.line(6.75, 8.5, 11.25, 10.5)];
  const handle = P.line(9.5, 8, 15.5, 16.5);
  const hd = broomHead(16.25, 18.5, 0);
  const ice = P.line(2, 21.5, 22, 21.5);
  mk("curling-sweep", ["curling sweep", "sweeping", "brushing", "冰壶刷冰", "刷冰", "擦冰"], [h0, ...body, handle, hd], {
    solid: [hd],
    sep: [h0, ...body],
  });
}
{
  const [body, band, handle] = tfAll(stoneParts(), { s: 0.42, at: [2, 21] });
  const h0 = head(10, 7.5);
  const fig = [P.line(11, 9.5, 14, 13), P.poly([[14, 13], [10.5, 15.5], [11, 19.5]]), P.line(14, 13, 22, 19.5), P.line(11.5, 11, 7, 15)];
  const ice = P.line(2, 21.5, 22, 21.5);
  mk("curling-throw", ["curling throw", "delivery", "stone release", "冰壶投掷", "投壶", "掷壶"], [body, band, handle, h0, ...fig], {
    solid: [body],
    sep: [h0, ...fig],
  });
}

// =====================================================================
// §44 Snow Sports
// =====================================================================
const flake = (cx, cy, r) => {
  const out = [];
  for (const a of [90, 30, -30]) {
    const rad = (a * Math.PI) / 180;
    const dx = Math.cos(rad) * r;
    const dy = Math.sin(rad) * r;
    out.push(P.line(cx - dx, cy - dy, cx + dx, cy + dy));
  }
  for (let a = 0; a < 360; a += 60) {
    const rad = (a * Math.PI) / 180;
    const k = r * 0.62;
    const bx = cx + Math.cos(rad) * k;
    const by = cy + Math.sin(rad) * k;
    const w = r * 0.32;
    const pts = [-1, 1].map((sgn) => {
      const b = rad + Math.PI + (sgn * Math.PI) / 4;
      return [+(bx + Math.cos(b + Math.PI) * -w).toFixed(2), +(by + Math.sin(b + Math.PI) * -w).toFixed(2)];
    });
    out.push(P.poly([pts[0], [+(cx + Math.cos(rad) * (k + w * 0.7)).toFixed(2), +(cy + Math.sin(rad) * (k + w * 0.7)).toFixed(2)], pts[1]]));
  }
  return out;
};
{
  const f = flake(12, 8.75, 6.5);
  const skis = [P.d("M3 18.5h16.5a2 2 0 0 0 2-2"), P.d("M2.5 21.5h16.5a2 2 0 0 0 2-2")];
  mk("snow-sports", ["snow sports", "winter sports", "snow", "冰雪运动", "冬季运动", "雪上运动"], [...f, ...skis], {
    sec: (h) => h.disc(12, 8.75, 4),
  });
}
const sledParts = () => [
  P.d("M2.5 19h15.5a3 3 0 0 0 3-3"),
  P.rect(4, 12, 14, 2.5, 1.25),
  P.line(7, 14.5, 7, 19),
  P.line(15, 14.5, 15, 19),
];
{
  const parts = sledParts();
  const rope = P.d("M18 12.5c2 0 3-1.5 3.5-4");
  mk("sled", ["sled", "sledge", "toboggan", "雪橇", "雪橇车", "爬犁"], [...parts, rope], { solid: [parts[1]] });
}
{
  const parts = sledParts();
  const h0 = head(8, 4.25);
  const body = [P.line(8.25, 6.5, 9, 11.75), P.poly([[9, 11.75], [14.5, 11.75], [16.5, 9.5]]), P.line(8.75, 8.5, 14, 9.5)];
  const all = tfAll([...parts, h0, ...body], { r: 14, at: [12, 14] });
  mk("sledding", ["sledding", "sledging", "tobogganing", "雪橇运动", "滑雪橇", "坐雪橇"], all, {
    solid: [all[1]],
    sep: all.slice(4),
  });
}
{
  const sled = [P.d("M6 18.5h13.5"), P.d("M6 18.5c-1.5 0-3-.75-3.5-2.25")];
  const h0 = head(18.75, 11.5);
  const body = [P.line(16.75, 12.75, 5, 15.25), P.line(5, 15.25, 3, 13.25)];
  mk("luge", ["luge", "luge sled", "feet first sled", "雪橇", "无舵雪橇", "仰卧雪橇"], [...sled, h0, ...body], {
    sep: [h0, ...body],
  });
}
{
  const sled = P.line(4.5, 18.5, 17.5, 18.5);
  const h0 = head(4.5, 13.5);
  const body = [P.line(6.5, 14.25, 20.5, 15.5)];
  const speed = [P.line(18, 11, 22, 11), P.line(20, 21.5, 22, 21.5)];
  mk("skeleton", ["skeleton", "skeleton sled", "head first sled", "俯式冰橇", "钢架雪车", "俯卧雪橇"], [sled, h0, ...body, ...speed], {
    sep: [h0, ...body],
  });
}
{
  const capsule = P.d("M2.5 16.5c.5-3.5 3.5-5 7.5-5h7.5c2.25 0 3.75 1.25 4.25 3.25l.5 1.75Z");
  const heads = [head(10, 7.5), head(15, 7.5)];
  const runner = P.d("M4 20h15.5a2 2 0 0 0 2-1.5");
  mk("bobsleigh", ["bobsleigh", "bobsled", "bob", "雪车", "有舵雪橇", "长雪橇"], [capsule, ...heads, runner], {
    solid: [capsule, ...heads],
    sep: heads,
  });
}
{
  const frame = ell(12, 12, 5.25, 9.25, -30);
  const lace = [T("M12 5.5v13", { r: -30 }), T("M8 9.5h8", { r: -30 }), T("M8.5 14.5h7", { r: -30 })];
  mk("snowshoe", ["snowshoe", "snow shoe", "raquette", "雪鞋", "踏雪鞋", "雪地鞋"], [frame, ...lace], {
    sec: (h) => h.area(frame),
  });
}
{
  const body = rp([[4.5, 13.5], [10.5, 13.5], [13.5, 9.5], [17, 9.5], [21, 13.5], [21, 16.5], [4.5, 16.5]], 1);
  const shield = P.line(13.5, 9.5, 12, 5.5);
  const track = P.rect(10, 17.5, 11.5, 4, 2);
  const ski = P.d("M2 18c0 1.5.75 2.5 2.25 2.5H8.5");
  const strut = P.line(6, 16.5, 6, 20.5);
  mk("snowmobile", ["snowmobile", "snow scooter", "skidoo", "雪地摩托", "雪地车", "摩托雪橇"], [body, shield, track, ski, strut], {
    solid: [body],
    sec: (h) => h.union(h.area(body), h.area(track)),
  });
}
{
  const ramp = P.d("M2 20.5h8v-5.5C7 15 4.25 17 2 20.5Z");
  const rail = P.line(12.5, 15, 21.5, 15);
  const posts = [P.line(14, 15, 14, 20.5), P.line(20, 15, 20, 20.5)];
  const pole = P.line(16, 3, 16, 11);
  const pennant = rp([[16, 3], [20.5, 4.75], [16, 6.5]], 0.4);
  mk("snow-park", ["snow park", "terrain park", "fun park", "雪地公园", "滑雪公园", "地形公园"], [ramp, rail, ...posts, pole, pennant], {
    solid: [ramp, pennant],
  });
}
{
  const mtn = rp([[2, 20.5], [8, 4], [21.5, 20.5]], 0.75);
  const crack = P.poly([[5.25, 11], [7, 9.75], [8.5, 11.25], [10.25, 10]]);
  const chunks = [P.circle(16, 8.5, 1.25), P.circle(19.5, 11.5, 1.75), P.circle(20.5, 6.5, 1)];
  mk("avalanche", ["avalanche", "snow slide", "snowslide", "雪崩", "雪崩预警", "雪坡崩塌"], [mtn, crack, ...chunks], {
    solid: [mtn, ...chunks],
    knock: [crack],
  });
}

// =====================================================================
// §45 Climbing & Mountaineering
// =====================================================================
{
  const holds = [P.circle(6.75, 4, 1.25), P.circle(17.5, 9.5, 1.25), P.circle(18, 17, 1.25), P.circle(6.5, 20, 1.25)];
  const h0 = head(11.25, 7.5);
  const body = [
    P.line(11.75, 9.75, 12.5, 14.25),
    P.poly([[11.5, 10.5], [8.5, 8.5], [7.25, 5.5]]),
    P.poly([[12, 11], [16.25, 10]]),
    P.poly([[12.5, 14.25], [9, 16.5], [7.5, 19]]),
    P.poly([[12.5, 14.25], [15.5, 18.5], [17, 17.5]]),
  ];
  mk("climbing", ["climbing", "rock climbing", "climber", "攀岩", "攀登", "攀岩运动"], [...holds, h0, ...body], {
    solid: holds,
    sep: [h0, ...body],
    sec: (h) => h.union(holds.map((p) => h.area(p))),
  });
}
{
  const roof = P.poly([[2.5, 9.5], [12, 3], [21.5, 9.5]]);
  const walls = [P.line(4.5, 8.5, 4.5, 21), P.line(19.5, 8.5, 19.5, 21)];
  const rope = P.line(12, 6, 12, 21);
  const holds = [P.circle(8.25, 11.5, 1.1), P.circle(15.75, 10.5, 1.1), P.circle(15.5, 16.75, 1.1), P.circle(8.5, 18, 1.1)];
  mk("indoor-climbing", ["indoor climbing", "climbing gym", "gym wall", "室内攀岩", "攀岩馆", "室内攀岩馆"], [roof, ...walls, rope, ...holds], {
    solid: holds,
    sec: (h) => h.areaD("M4.5 8.5 12 3.5l7.5 5V21h-15Z"),
  });
}
{
  const wall = rp([[3.5, 21], [8, 3], [20.5, 3], [20.5, 21]], 1);
  const holds = [P.circle(10.5, 7, 1.1), P.circle(16, 6.5, 1.1), P.circle(13, 11.5, 1.1), P.circle(9, 16, 1.1), P.circle(16.5, 15.5, 1.1)];
  mk("climbing-wall", ["climbing wall", "bouldering wall", "holds", "攀岩墙", "岩壁", "攀岩板"], [wall, ...holds], {
    fill: (h) => h.sub(h.area(wall), h.union(holds.map((p) => h.disc(p.cx, p.cy, 1.6)))),
    sec: (h) => h.area(wall),
  });
}
{
  const rock = rp([[2.5, 17], [4, 9.5], [9, 4.5], [15.5, 5], [20.5, 10.5], [21.5, 17]], 2);
  const holds = [P.circle(9, 9.5, 1.1), P.circle(14.5, 9, 1.1), P.circle(12, 13.5, 1.1)];
  const pad = P.rect(3, 19, 18, 2.5, 1.25);
  mk("bouldering", ["bouldering", "boulder", "crash pad", "抱石", "抱石攀岩", "攀石"], [rock, ...holds, pad], {
    fill: (h) => h.union(h.sub(h.area(rock), h.union(holds.map((p) => h.disc(p.cx, p.cy, 1.6)))), h.area(pad)),
    sec: (h) => h.area(rock),
  });
}
{
  const slope = P.line(2, 21.5, 22, 13.5);
  const h0 = head(12.5, 4.25);
  const pack = P.rect(5.75, 5.75, 3.25, 6.25, 1.25);
  const body = [P.line(11.75, 6.5, 10.25, 12.5), P.poly([[10.25, 12.5], [13, 14], [13.75, 16.75]]), P.poly([[10.25, 12.5], [8.5, 18.75]]), P.line(11.5, 8.5, 15, 8)];
  const axe = [P.line(15, 8, 17.5, 14.25), P.poly([[13.25, 8.5], [15, 7.75], [16.25, 6]])];
  mk("mountaineering", ["mountaineering", "alpinism", "mountaineer", "登山", "高山攀登", "登山运动"], [slope, h0, pack, ...body, ...axe], {
    solid: [pack],
    sep: [h0, ...body],
  });
}
{
  const rope = [P.circle(12, 11.5, 8), P.circle(12, 11.5, 4.5)];
  const wrap = P.rect(10.25, 2, 3.5, 6.5, 1);
  const tails = [P.line(10.5, 19.5, 9.5, 22), P.line(13.5, 19.5, 14.5, 22)];
  mk("climbing-rope", ["climbing rope", "rope", "coiled rope", "攀岩绳", "登山绳", "绳索"], [...rope, wrap, ...tails], {
    solid: [wrap],
    sep: [wrap],
    sec: (h) => h.sub(h.disc(12, 11.5, 8), h.disc(12, 11.5, 4.5)),
  });
}
{
  const belt = P.d("M2.5 5.5c3 3 16 3 19 0");
  const legs = [ell(7.5, 15.5, 3.75, 4.25, 20), ell(16.5, 15.5, 3.75, 4.25, -20)];
  const belay = P.circle(12, 11.5, 1.75);
  const ties = [P.line(12, 8, 12, 9.75), P.line(10.5, 12.5, 9.5, 12)];
  const gear = [P.dot(4.5, 9.5, 0.5), P.dot(19.5, 9.5, 0.5)];
  mk("climbing-harness", ["climbing harness", "harness", "sit harness", "攀岩安全带", "安全带", "坐式安全带"], [belt, ...legs, belay, P.line(12, 8, 12, 9.75), ...gear], {
    sec: (h) => h.union(legs.map((p) => h.area(p))),
  });
}
{
  const dome = P.d("M3.5 15a8.5 8.5 0 0 1 17 0Z");
  const brim = P.line(2.5, 15, 21.5, 15);
  const strap = P.d("M7 15v2a5 5 0 0 0 10 0v-2");
  const vents = [P.line(9.5, 8.5, 9.5, 11), P.line(14.5, 8.5, 14.5, 11)];
  mk("climbing-helmet", ["climbing helmet", "helmet", "mountaineering helmet", "攀岩头盔", "登山头盔", "头盔"], [dome, brim, strap, ...vents], {
    solid: [dome],
    knock: vents,
  });
}
const carabinerParts = () => [
  P.d("M16.5 8V6.5A3.5 3.5 0 0 0 13 3h-2a3.5 3.5 0 0 0-3.5 3.5v11A3.5 3.5 0 0 0 11 21h2a3.5 3.5 0 0 0 3.5-3.5V17"),
  P.line(14.75, 8.5, 16.5, 16.5),
];
{
  const parts = tfAll(carabinerParts(), { r: 30 });
  mk("carabiner", ["carabiner", "karabiner", "snap link", "登山扣", "锁扣", "快挂扣"], parts, {
    sec: (h) => h.area(P.d(tf("M11 3h2a3.5 3.5 0 0 1 3.5 3.5v11A3.5 3.5 0 0 1 13 21h-2a3.5 3.5 0 0 1-3.5-3.5v-11A3.5 3.5 0 0 1 11 3Z", { r: 30 }))),
  });
}
{
  const top = tfAll(carabinerParts(), { s: 0.4, at: [12, 3] });
  const bot = tfAll(tfAll(carabinerParts(), { s: 0.4, at: [12, 21] }), { r: 180, at: [12, 17.4] });
  const sling = P.rect(10, 9.75, 4, 4.5, 1.5);
  mk("quickdraw", ["quickdraw", "draw", "express sling", "快挂", "快挂绳", "快扣"], [...top, sling, ...bot], { solid: [sling] });
}
{
  const body = rp([[5, 3.5], [19, 3.5], [17, 15], [7, 15]], 1.5);
  const slots = [P.line(9.5, 7, 10, 11.5), P.line(14.5, 7, 14, 11.5)];
  const wire = P.d("M9.5 15v3a2.5 2.5 0 0 0 5 0v-3");
  mk("belay-device", ["belay device", "atc", "belay", "保护器", "下降器", "确保器"], [body, ...slots, wire], { solid: [body], knock: slots });
}
{
  const bag = P.d("M5.5 9h13v8.5a3.5 3.5 0 0 1-3.5 3.5H9a3.5 3.5 0 0 1-3.5-3.5Z");
  const rim = P.line(4.5, 9, 19.5, 9);
  const string = P.d("M14.5 9.5c.25 2 1.75 3 3.25 2.75");
  const puffs = [P.circle(9, 4.5, 1), P.circle(13.25, 3.75, 1.25), P.circle(16.5, 5.5, 0.75)];
  mk("chalk-bag", ["chalk bag", "chalk", "magnesia", "镁粉袋", "粉袋", "攀岩粉袋"], [bag, rim, string, ...puffs], { solid: [bag], knock: [string] });
}
{
  const shoe = P.d("M3 15c0-2 1-4 2.5-5.5L8.5 6.5h4l1.5 2.5c2.5.5 4.75 1.25 6.5 2.75a2 2 0 0 1 .5 2.75L20 16.5H4.5A1.5 1.5 0 0 1 3 15Z");
  const sole = P.d("M3.5 19.5h14.25c1.5 0 2.75-.75 3.25-2");
  const straps = [P.line(7.5, 10.5, 11.5, 13.5), P.line(10, 8.5, 14.25, 11.25)];
  mk("climbing-shoe", ["climbing shoe", "rock shoe", "climbing shoes", "攀岩鞋", "攀爬鞋", "岩鞋"], [shoe, sole, ...straps], { solid: [shoe], knock: straps });
}
{
  const parts = tfAll(
    [P.line(12, 6, 12, 20.5), P.d("M12 4.5c3 0 6 .75 8.5 3"), rp([[12, 3.25], [5, 3.25], [5, 6], [12, 5.75]], 0.5), P.poly([[11, 20], [12, 22], [13, 20]])],
    { r: -25 },
  );
  mk("ice-axe", ["ice axe", "ice pick", "piolet", "冰镐", "冰斧", "登山镐"], parts, { solid: [parts[2]] });
}
{
  const bar = P.line(3, 12.5, 19, 12.5);
  const spikes = [4.5, 8.5, 12.5, 16.5].map((x) => P.poly([[x - 1.25, 12.5], [x, 17.5], [x + 1.25, 12.5]], true));
  const front = P.poly([[19, 12.5], [22, 15.5]]);
  const straps = [P.d("M5 12.5V8h3.5"), P.d("M17 12.5V8h-3.5")];
  mk("crampons", ["crampons", "crampon", "ice spikes", "冰爪", "冰爪钉", "防滑钉"], [bar, ...spikes, front, ...straps], { solid: spikes });
}
{
  const mtn = rp([[2, 20.5], [10, 7], [13, 11.5], [15.5, 9], [22, 20.5]], 0.75);
  const cap = P.poly([[7.5, 11.25], [9.5, 12.5], [11.25, 11.25]]);
  const pole = P.line(10, 7, 10, 2.5);
  const pennant = rp([[10, 2.5], [14, 3.75], [10, 5]], 0.4);
  mk("summit", ["summit", "peak", "mountain top", "山顶", "顶峰", "登顶"], [mtn, cap, pole, pennant], { solid: [mtn, pennant], knock: [cap] });
}
{
  const mtn = P.poly([[7.5, 13], [14.5, 3.5], [22, 16]]);
  const tent = rp([[2, 20.5], [8, 10], [14, 20.5]], 0.75);
  const door = P.poly([[8, 14.5], [6.75, 20.5]]);
  const ground = P.line(14, 20.5, 22, 20.5);
  mk("base-camp", ["base camp", "basecamp", "camp", "大本营", "营地", "登山营地"], [mtn, tent, door, ground], {
    fill: (h) => h.union(h.sub(bands(h, [mtn, ground]), h.band(tent, 4.75)), h.sub(h.area(tent), h.band(door, 1.5))),
    sec: (h) => h.area(tent),
  });
}
{
  const arrow = [P.line(4.5, 21, 4.5, 3), P.poly([[2.25, 5.25], [4.5, 3], [6.75, 5.25]])];
  const mtn = rp([[8.5, 20.5], [15, 7.5], [21.5, 20.5]], 0.75);
  const level = [P.dot(7.5, 7.5, 0.5), P.dot(10, 7.5, 0.5), P.dot(12.5, 7.5, 0.5)];
  const ticks = [P.line(4.5, 13, 6.5, 13), P.line(4.5, 17, 6.5, 17)];
  mk("altitude", ["altitude", "elevation", "height", "海拔", "高度", "海拔高度"], [...arrow, mtn, ...level, ...ticks], { solid: [mtn] });
}

// =====================================================================
// §46 Hiking & Trekking
// =====================================================================
{
  const h0 = head(11.25, 3.75);
  const pack = P.rect(5, 6.5, 3.75, 6.5, 1.25);
  const body = [P.line(11, 6, 10.25, 12.5), P.poly([[10.25, 12.5], [12.75, 16], [13.5, 20.5]]), P.poly([[10.25, 12.5], [8.75, 16.5], [7, 20.5]]), P.line(11, 8.25, 14.5, 10.5)];
  const pole = P.line(14.5, 10.5, 17, 20.5);
  mk("hiking", ["hiking", "hiker", "trekking", "徒步", "徒步者", "远足"], [h0, pack, ...body, pole], { solid: [pack], sep: [h0, ...body] });
}
{
  const boot = rp([[5.5, 3], [12.5, 3], [13, 9], [19, 11.5], [20.5, 15], [20, 17], [4, 17], [4.5, 9]], 1.25);
  const sole = P.poly([[3.5, 19.5], [5.25, 21.5], [7.5, 19.5], [9.75, 21.5], [12, 19.5], [14.25, 21.5], [16.5, 19.5], [18.75, 21.5], [20.5, 19.5]]);
  const laces = [P.line(8, 6, 11, 6), P.line(8, 9, 11.5, 9), P.line(12.5, 12, 15, 13.5)];
  mk("hiking-boot", ["hiking boot", "trail boot", "boot", "登山靴", "徒步鞋", "登山鞋"], [boot, sole, ...laces], { solid: [boot], knock: laces });
}
{
  const body = P.rect(5, 5, 14, 16.5, 3.5);
  const lid = P.d("M5 10c2.5-1.75 11.5-1.75 14 0");
  const pocket = P.rect(8.5, 13.5, 7, 4.5, 1.5);
  const handle = P.d("M10 5V3.75a2 2 0 0 1 4 0V5");
  mk("hiking-backpack", ["hiking backpack", "backpack", "rucksack", "徒步背包", "登山包", "背包"], [body, lid, pocket, handle], {
    solid: [body],
    knock: [lid, pocket],
  });
}
{
  const shaft = P.line(8.5, 7, 15.5, 20.5);
  const grip = P.line(6.5, 2.75, 8.5, 7);
  const strap = P.d("M6.75 3.5C3.5 4 3 7.5 5.5 9");
  const basket = ell(14.25, 18, 2.5, 0.85, 27);
  mk("trekking-pole", ["trekking pole", "hiking pole", "walking stick", "登山杖", "徒步杖", "手杖"], [shaft, grip, strap, basket], {
    w: 2.5,
    fill: (h) => h.union(bands(h, [shaft, strap, basket]), h.band(grip, 3.5)),
    sec: (h) => h.area(basket),
  });
}
{
  const dots = [[4, 20.5], [7, 19], [9.75, 17], [11.5, 14.25], [10.75, 11.25], [9, 8.5], [9.5, 5.5], [12, 3.5]].map(([x, y]) => P.dot(x, y, 0.75));
  const tree = rp([[17.75, 6], [21.5, 14], [14, 14]], 0.75);
  const trunk = P.line(17.75, 14, 17.75, 18);
  mk("trail", ["trail", "path", "footpath", "越野步道", "步道", "小径"], [...dots, tree, trunk], { solid: [tree] });
}
{
  const post = P.line(8, 4, 8, 21.5);
  const boards = [rp([[8, 4.5], [18, 4.5], [20.5, 7.25], [18, 10], [8, 10]], 0.75), rp([[16, 12.5], [16, 17.5], [5.5, 17.5], [3, 15], [5.5, 12.5]], 0.75)];
  const ground = P.line(4.5, 21.5, 11.5, 21.5);
  mk("trail-marker", ["trail marker", "signpost", "trail sign", "步道标记", "路标", "指示牌"], [post, ...boards, ground], { solid: boards });
}
{
  const mtn = rp([[2, 20.5], [9, 7], [12.5, 12], [16, 8.5], [22, 20.5]], 0.75);
  const path1 = P.d("M12 20.5c-3.5-1.25-.75-3.5-3.5-5s-.5-3.5.5-6");
  mk("mountain-trail", ["mountain trail", "mountain path", "trail", "山地径", "山路", "山间小道"], [mtn, path1], {
    solid: [mtn],
    knock: [path1],
  });
}
{
  const map = P.d("M3 6l5.5-2.5 7 2.5 5.5-2.5V18l-5.5 2.5-7-2.5L3 20.5Z");
  const folds = [P.line(8.5, 3.5, 8.5, 18), P.line(15.5, 6, 15.5, 20.5)];
  const route = [P.dot(5.5, 16, 0.6), P.dot(7.5, 13.5, 0.6), P.dot(10.5, 12.5, 0.6), P.dot(13, 10.5, 0.6)];
  const pin = P.circle(17.5, 9, 1.5);
  mk("route-map", ["route map", "trail map", "map route", "路线图", "地图路线", "徒步地图"], [map, ...folds, ...route, pin], {
    solid: [pin],
    sec: (h) => h.area(map),
  });
}
{
  const pin = P.d("M12 14.5s5-4.25 5-8a5 5 0 0 0-10 0c0 3.75 5 8 5 8Z");
  const hole = P.circle(12, 6.5, 1.5);
  const ends = [P.circle(4, 19.5, 1.5), P.circle(20, 19.5, 1.5), P.circle(12, 18, 1)];
  const dots = [P.dot(7, 19, 0.5), P.dot(9.25, 18.5, 0.5), P.dot(14.75, 18.5, 0.5), P.dot(17, 19, 0.5)];
  mk("waypoint", ["waypoint", "checkpoint", "route point", "路径点", "途经点", "航点"], [pin, hole, ...ends, ...dots], {
    solid: [pin, ends[2]],
    knock: [hole],
  });
}
{
  const mtn = rp([[2, 20.5], [12, 7], [22, 20.5]], 0.75);
  const route = P.poly([[7.5, 20.5], [12.5, 17.5], [9.5, 14], [12, 10.5]]);
  const pole = P.line(12, 7, 12, 2.5);
  const pennant = rp([[12, 2.5], [16, 3.75], [12, 5]], 0.4);
  mk("summit-route", ["summit route", "ascent route", "climbing route", "登顶路线", "攀登路线", "登山路线"], [mtn, route, pole, pennant], {
    solid: [mtn, pennant],
    knock: [route],
  });
}
{
  const start = P.circle(4.5, 19, 1.75);
  const dots = [[7.75, 18.5], [10.5, 17], [11.75, 14.5], [13.25, 12.5]].map(([x, y]) => P.dot(x, y, 0.6));
  const tent = rp([[13.5, 12.5], [17.75, 5], [22, 12.5]], 0.6);
  const poles = P.poly([[16.25, 2.5], [17.75, 5], [19.25, 2.5]]);
  const door = [[16.5, 12.5], [17.75, 9.25], [19, 12.5]];
  mk("camp-route", ["camp route", "route to camp", "campsite route", "露营路线", "营地路线", "露营导航"], [start, ...dots, tent, poles, P.poly(door)], {
    fill: (h) => h.union(h.area(start), bands(h, [...dots, poles]), h.sub(h.area(tent), h.area(P.poly(door, true)))),
    sec: (h) => h.union(h.area(start), h.area(tent)),
  });
}

// =====================================================================
// §47 Camping
// =====================================================================
const tentArea = (h, pts, door) => h.sub(h.area(rp(pts, 0.75)), h.area(P.poly(door, true)));
{
  const tent = rp([[2, 20], [9, 7.5], [16, 20]], 0.75);
  const door = P.poly([[9, 12.5], [6.75, 20], [11.25, 20]]);
  const tree = rp([[19, 8], [22, 16], [16, 16]], 0.6);
  const trunk = P.line(19, 16, 19, 20);
  mk("camping", ["camping", "camp", "outdoors", "露营", "野营", "户外露营"], [tent, door, tree, trunk], {
    fill: (h) => h.union(tentArea(h, [[2, 20], [9, 7.5], [16, 20]], [[9, 12.5], [6.75, 20], [11.25, 20]]), bands(h, [tent, tree, trunk]), h.area(tree)),
    sec: (h) => h.union(h.area(tent), h.area(tree)),
  });
}
{
  const tent = rp([[2.5, 20], [12, 4.5], [21.5, 20]], 1);
  const door = P.poly([[12, 11], [9, 20], [15, 20]]);
  const peak = P.line(12, 4.5, 12, 2.5);
  mk("tent", ["tent", "camping tent", "shelter", "帐篷", "帐篷营地", "野营帐篷"], [tent, door, peak], {
    fill: (h) => h.union(tentArea(h, [[2.5, 20], [12, 4.5], [21.5, 20]], [[12, 11], [9, 20], [15, 20]]), bands(h, [tent, door, peak])),
    sec: (h) => h.area(tent),
  });
}
{
  const flame = P.d("M12 2.5c2.5 3 4.75 5.25 4.75 8a4.75 4.75 0 0 1-9.5 0c0-1.75.75-3 1.75-4.25.25 1.5 1 2.25 2 2.25-.5-2.25 0-4.25 1-6Z");
  const logs = [P.line(4, 21, 20, 16.5), P.line(4, 16.5, 20, 21)];
  mk("campfire", ["campfire", "bonfire", "fire", "篝火", "营火", "火堆"], [flame, ...logs], { solid: [flame], sep: [flame] });
}
{
  const bag = P.rect(6, 2.5, 12, 19, 5);
  const face = ell(12, 7, 3, 2.25);
  const zip = P.line(15, 11.5, 15, 18.5);
  mk("sleeping-bag", ["sleeping bag", "bedroll", "mummy bag", "睡袋", "露营睡袋", "保暖睡袋"], [bag, face, zip], { solid: [bag], knock: [face, zip] });
}
{
  const sling = P.d("M4.5 11.5c3 1.5 7 1.5 10 0");
  const back = P.line(14.5, 11.5, 17.5, 3);
  const legs = [P.line(5, 21, 14, 12), P.line(14, 21, 5, 12)];
  const arm = P.line(4.5, 8.5, 16, 8.5);
  mk("camp-chair", ["camp chair", "folding chair", "camping chair", "露营椅", "折叠椅", "户外椅"], [sling, back, ...legs, arm], {
    sec: (h) => h.areaD("M4.5 11.5c3 1.5 7 1.5 10 0L17.5 3 16 8.5H4.5Z"),
  });
}
{
  const top = P.rect(2.5, 6.5, 19, 3.5, 1.5);
  const legs = [P.line(6, 10, 16, 21), P.line(18, 10, 8, 21)];
  mk("camp-table", ["camp table", "folding table", "camping table", "露营桌", "折叠桌", "户外桌"], [top, ...legs], { solid: [top] });
}
{
  const handle = P.d("M8.5 6a3.5 3.5 0 0 1 7 0");
  const cap = rp([[7, 6], [17, 6], [16, 8.5], [8, 8.5]], 0.5);
  const glass = P.rect(8, 8.5, 8, 9, 1.5);
  const glow = P.d("M12 10.75c1 1.25 1.75 2 1.75 3a1.75 1.75 0 0 1-3.5 0c0-1 .75-1.75 1.75-3Z");
  const base = P.rect(6.5, 17.5, 11, 3.5, 1);
  mk("camp-lamp", ["camp lamp", "lantern", "camping light", "露营灯", "营灯", "马灯"], [handle, cap, glass, glow, base], {
    solid: [cap, glow, base],
    sec: (h) => h.area(glass),
  });
}
{
  const parts = tfAll(
    [
      rp([[6.5, 7.75], [11, 9.5], [11, 14.5], [6.5, 16.25]], 0.75),
      P.rect(11, 10, 9, 4, 1.25),
      P.line(14, 12, 16.5, 12),
      P.line(2.5, 7, 4.5, 8.5),
      P.line(2, 12, 4.5, 12),
      P.line(2.5, 17, 4.5, 15.5),
    ],
    { r: 45 },
  );
  mk("flashlight", ["flashlight", "torch", "light", "手电筒", "电筒", "手电"], parts, { solid: [parts[0], parts[1]], knock: [parts[2]] });
}
{
  const strap = ell(8, 13, 5.75, 4);
  const lamp = P.rect(12.5, 10, 4.5, 6, 1.25);
  const beams = [P.line(18.75, 10, 21.5, 8.5), P.line(19.25, 13, 22, 13), P.line(18.75, 16, 21.5, 17.5)];
  mk("headlamp", ["headlamp", "head torch", "head light", "头灯", "头戴灯", "额灯"], [strap, lamp, ...beams], { solid: [lamp], sep: [lamp] });
}
{
  const can = P.rect(7, 14.5, 10, 7, 2);
  const burner = P.line(8.5, 12.25, 15.5, 12.25);
  const stem = P.line(12, 12.25, 12, 14.5);
  const arms = [P.line(5.5, 10, 8.5, 12.25), P.line(18.5, 10, 15.5, 12.25)];
  const fl = (x) => P.d(`M${x} 3.5c1 1.25 1.5 2.25 1.5 3.25a1.5 1.5 0 0 1-3 0c0-1 .5-2 1.5-3.25Z`);
  const flames = [fl(9), fl(12), fl(15)];
  mk("camp-stove", ["camp stove", "gas stove", "camping stove", "露营炉", "炉头", "户外炉"], [can, burner, stem, ...arms, ...flames], {
    solid: [can, ...flames],
  });
}
{
  const pot = P.d("M3 11h12v6.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z");
  const lid = P.line(2, 8.5, 16, 8.5);
  const knob = P.line(9, 8.5, 9, 6.5);
  const handle = P.line(15, 13, 21.5, 13);
  const steam = [P.d("M6 4.75c0-1 1-1 1-2"), P.d("M11.5 4.75c0-1 1-1 1-2")];
  mk("camp-cookware", ["camp cookware", "mess kit", "camping pot", "露营炊具", "套锅", "户外锅具"], [pot, lid, knob, handle, ...steam], { solid: [pot] });
}
{
  const jug = P.rect(3.5, 7, 13, 14, 2.5);
  const handle = P.d("M7.5 7V4.5h5V7");
  const tap = P.poly([[16.5, 15], [19.5, 15], [19.5, 16.5]]);
  const drop = P.d("M19.5 18.75c.6.75 1 1.35 1 1.85a1 1 0 0 1-2 0c0-.5.4-1.1 1-1.85Z");
  const wv = water(12, 5.5, 14.5, 0.75, 3);
  mk("camp-water", ["camp water", "water jug", "water container", "露营用水", "水桶", "储水桶"], [jug, handle, tap, drop, wv], {
    solid: [jug, drop],
    knock: [wv],
  });
}
{
  const pin = P.d("M12 21.5s7.5-6.25 7.5-12a7.5 7.5 0 0 0-15 0c0 5.75 7.5 12 7.5 12Z");
  const tent = P.poly([[8.25, 13], [12, 6.5], [15.75, 13]], true);
  const poles = P.poly([[10.75, 4.5], [12, 6.5], [13.25, 4.5]]);
  const door = P.poly([[10.75, 13], [12, 10], [13.25, 13]]);
  mk("camp-site", ["camp site", "campsite", "campground", "营地", "露营地", "营区"], [pin, tent, poles, door], {
    fill: (h) => h.sub(h.area(pin), h.union(h.band(tent, 1.5), h.band(poles, 1.5), h.area(P.poly([[10.75, 13], [12, 10], [13.25, 13]], true)))),
    sec: (h) => h.area(pin),
  });
}
{
  const body = P.d("M2.5 7.5a2 2 0 0 1 2-2H16a4.5 4.5 0 0 1 4.5 4.5v6.5a1 1 0 0 1-1 1h-16a1 1 0 0 1-1-1Z");
  const win = P.rect(5, 8.5, 5, 3.5, 0.75);
  const door = P.line(15, 9.5, 15, 14.5);
  const wheel = P.circle(9.5, 18.5, 2.25);
  const hitch = P.line(20.5, 15.5, 22, 15.5);
  mk("caravan", ["caravan", "travel trailer", "camper", "房车", "旅行拖车", "露营车"], [body, win, door, wheel, hitch], {
    solid: [body, wheel],
    knock: [win, door],
    sep: [wheel],
  });
}


{
  const body = P.d("M2.5 9a2 2 0 0 1 2-2h11.25a2 2 0 0 1 1.7.95L20 12l1 1.25a2 2 0 0 1 .5 1.3V16.5a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1Z");
  const roof = P.d("M5 7l1.5-3.5h8L16 7");
  const win = P.poly([[14.5, 9], [17, 9], [18.75, 12], [14.5, 12]], true);
  const side = P.rect(5, 9.5, 6, 3, 0.75);
  const wheels = [P.circle(7, 18.5, 2.25), P.circle(17, 18.5, 2.25)];
  mk("campervan", ["campervan", "camper van", "motorhome", "露营车", "房车", "旅居车"], [body, roof, win, side, ...wheels], {
    solid: [body, ...wheels],
    knock: [win, side],
    sep: wheels,
  });
}

// Synonyms and look-alikes resolve to one drawing.
const aliases = {
  surfer: ["surfing", "surf-ride"],
  wave: ["surf-wave"],
  sailboat: ["sailing"],
  regatta: ["sailing-race"],
  "rowing-shell": ["rowing"],
  "canoe-sprint": ["canoe-race"],
  "alpine-skiing": ["downhill-ski"],
  "ski-helmet": ["snowboard-helmet"],
  "ski-goggles": ["snowboard-goggles"],
  climbing: ["rock-climbing", "climber"],
  altitude: ["elevation"],
  hiking: ["trekking", "hiker"],
};

module.exports = { defs, aliases };
