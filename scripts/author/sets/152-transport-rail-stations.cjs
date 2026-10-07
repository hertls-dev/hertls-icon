// Transportation, Maps & Travel — sections 09-12: micromobility, rail & trains, metro & urban
// rail, stations & platforms (docs/library-transport-travel-icon.md).
// Zones share the geofence dashed ring. Side-view trains face right over one rail line (y21)
// with wheels under the body; X-stations are a canopy over the vehicle front (like bus-station).
// Synonyms and look-alikes are aliases, never redrawn copies.
const { clipPrims, BADGES } = require("../lib.cjs");
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 152 });
const { P, H, rpolyD, mk, add, alias, badge, look, bands, tfAll, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const BOLT = (x, y, hgt = 6.5) => P.poly([[x + 1, y], [x - 1, y + hgt / 2], [x + 1.5, y + hgt / 2], [x - 0.5, y + hgt]]);
const PIN_GLYPH = [P.d("M18 21.5s-2.75-2.4-2.75-4.25a2.75 2.75 0 0 1 5.5 0c0 1.85-2.75 4.25-2.75 4.25Z")];

/** Dashed ring like geofence: eight arcs. */
function dashedRing(cx, cy, R) {
  const arcs = [];
  for (let i = 0; i < 8; i++) {
    const a0 = ((i * 45 - 90 + 9) * Math.PI) / 180;
    const a1 = ((i * 45 - 90 + 36) * Math.PI) / 180;
    const p = (a) => `${(cx + R * Math.cos(a)).toFixed(2)} ${(cy + R * Math.sin(a)).toFixed(2)}`;
    arcs.push(P.d(`M${p(a0)}A${R} ${R} 0 0 1 ${p(a1)}`));
  }
  return arcs;
}

// ======================================================================
// 09. Micromobility
// ======================================================================
alias("battery", "scooter-battery");

const KICK = [
  P.circle(5, 19, 2),
  P.circle(19, 19, 2),
  P.poly([[4.5, 16.5], [15.5, 16.5], [17.75, 13.25]]),
  P.line(19, 19, 16.25, 4.5),
  P.line(14.25, 4.5, 18.25, 4.5),
];
const kickDef = (name, zh, extraTags, extra = []) =>
  mk(name, tags(name, zh, ...extraTags), [...KICK, ...extra], {
    fill: (h) => h.union(bands(h, [...KICK.slice(2), ...extra], 2.5), h.disc(5, 19, 2.85), h.disc(19, 19, 2.85)),
    sec: (h) => h.union(h.disc(5, 19, 2), h.disc(19, 19, 2)),
  });
const kick = kickDef("kick-scooter", "滑板车", ["push scooter", "踏板车", "手推滑板车"]);
kickDef("electric-scooter", "电动滑板车", ["e-scooter", "electric kick scooter", "电滑"], [BOLT(6, 3.5)]);
const TOP_LEFT = (prims) => tfAll(prims, { dx: -12, dy: -11 });
kickDef("scooter-sharing", "共享滑板车", ["shared scooter", "e-scooter rental"], TOP_LEFT(BADGES.share.stroke));
kickDef("scooter-unlock", "扫码解锁", ["unlock scooter", "start ride"], TOP_LEFT(BADGES.unlock.stroke));
kickDef("scooter-charging", "滑板车充电", ["charge scooter", "e-scooter charging"], TOP_LEFT([P.line(16.75, 14.75, 16.75, 16.25), P.line(19.25, 14.75, 19.25, 16.25), P.rect(15.25, 16.25, 5.5, 3, 1), P.line(18, 19.25, 18, 21.5)]));
{
  const small = tfAll(KICK, { s: 0.68, at: [2, 21.5] });
  const sign = P.d("M17 21V13.5h2.75a2.25 2.25 0 0 1 0 4.5H17");
  mk("scooter-parking", tags("scooter parking", "滑板车停放", "e-scooter parking", "scooter dock", "停放点"), [...small, sign], {
    fill: (h) => bands(h, [...small, sign], 2.5),
    sec: (h) => h.union(h.disc(4.04, 19.73, 1.36), h.disc(13.56, 19.73, 1.36)),
  });
}

// ---------- hoverboard: board bridging two round wheels, foot pads on top ----------
{
  const wheels = [P.circle(5.5, 15.5, 3.5), P.circle(18.5, 15.5, 3.5)];
  const keep = H.union(H.disc(5.5, 15.5, 4.5), H.disc(18.5, 15.5, 4.5));
  const board = clipPrims([P.d("M3.5 11a2.5 2.5 0 0 1 2.5-2.5h12a2.5 2.5 0 0 1 2.5 2.5")], H.rrect(0, 0, 0.01, 0.01, 0));
  const body = clipPrims([P.d("M5.5 11.5h13")], keep);
  const pads = [P.line(7.5, 8.5, 10.5, 8.5), P.line(13.5, 8.5, 16.5, 8.5)];
  const hubs = [P.dot(5.5, 15.5, 0.5), P.dot(18.5, 15.5, 0.5)];
  mk("hoverboard", tags("hoverboard", "平衡车", "self-balancing board", "two-wheel board", "扭扭车"), [...board, ...body, ...pads, ...wheels, ...hubs], {
    fill: (h) => h.union(h.sub(h.union(h.areaD("M3.5 11a2.5 2.5 0 0 1 2.5-2.5h12a2.5 2.5 0 0 1 2.5 2.5V12H3.5Z"), h.band(board[0], 2.5)), h.disc(5.5, 15.5, 4.75), h.disc(18.5, 15.5, 4.75)), wheels.map((w) => h.band(w, 2.5)), hubs.map((d) => h.disc(d.x, d.y, 1.1))),
    sec: (h) => h.union(h.disc(5.5, 15.5, 3.5), h.disc(18.5, 15.5, 3.5)),
  });
}

// ---------- personal-transporter: two wheels, platform, stem and T bar (front view) ----------
{
  const wheels = [P.rect(2.5, 12, 4.5, 9.5, 2.25), P.rect(17, 12, 4.5, 9.5, 2.25)];
  const deck = P.line(7, 17, 17, 17);
  const stem = P.line(12, 17, 12, 5);
  const bar = P.line(7.5, 4.5, 16.5, 4.5);
  mk("personal-transporter", tags("personal transporter", "两轮平衡车", "segway", "self-balancing scooter", "体感车"), [...wheels, deck, stem, bar], {
    fill: (h) => h.union(h.rrect(1.25, 10.75, 7, 12, 3.5), h.rrect(15.75, 10.75, 7, 12, 3.5), bands(h, [deck, stem, bar], 2.5)),
    sec: (h) => h.union(h.rrect(2.5, 12, 4.5, 9.5, 2.25), h.rrect(17, 12, 4.5, 9.5, 2.25)),
  });
}

// ---------- electric-unicycle: tall shell around a single wheel, side pedals ----------
{
  const shell = P.rect(7, 2.5, 10, 18, 5);
  const wheel = P.circle(12, 15, 3.25);
  const slot = P.line(10.25, 6, 13.75, 6);
  const pedals = [P.line(2.5, 16.5, 7, 16.5), P.line(17, 16.5, 21.5, 16.5)];
  mk("electric-unicycle", tags("electric unicycle", "独轮平衡车", "EUC", "monowheel", "电动独轮车"), [shell, wheel, slot, ...pedals], {
    fill: (h) => h.union(h.sub(h.rrect(5.75, 1.25, 12.5, 20.5, 6.25), h.sub(h.disc(12, 15, 3.25), h.disc(12, 15, 1)), h.band(slot, 1.25)), bands(h, pedals, 2.5)),
    sec: (h) => h.rrect(7, 2.5, 10, 18, 5),
  });
}

// ---------- electric-skateboard: the skateboard + a bolt ----------
{
  const board = look("skateboard");
  const mark = BOLT(12, 3.5, 7);
  add({
    name: "electric-skateboard",
    tags: tags("electric skateboard", "电动滑板", "e-skateboard", "e-board", "电滑板"),
    stroke: [...board.stroke, mark],
    fill: (h) => h.union(board.fill(h), h.band(mark, 2.5)),
    secondary: (h) => board.secondary(h),
  });
}

// ---------- mobility-scooter: seat, tiller and basket on a low four-wheel base ----------
{
  const wheels = [P.circle(5.5, 19, 2), P.circle(17.5, 19, 2)];
  const base = rp([[3, 16.75], [3, 15], [20.5, 15], [21.25, 16.75]], 0.75);
  const seat = P.d("M5.5 15v-2.5h6V15");
  const back = P.d("M5.5 12.5V7.5a1 1 0 0 1 1-1h.5");
  const tiller = P.line(17.5, 15, 15.5, 7);
  const bar = P.line(14, 6.75, 17, 6.25);
  const basket = P.rect(17.5, 8.5, 4, 3, 0.75);
  const keep = H.union(H.disc(5.5, 19, 3), H.disc(17.5, 19, 3));
  const baseStroke = clipPrims([base], keep);
  keep.remove();
  mk("mobility-scooter", tags("mobility scooter", "老年代步车", "senior scooter", "disability scooter", "电动代步车"), [...wheels, ...baseStroke, seat, back, tiller, bar, basket], {
    fill: (h) =>
      h.union(
        h.sub(h.union(h.areaD(rpolyD([[3, 16.75], [3, 15], [20.5, 15], [21.25, 16.75]], 0.75)), h.band(base, 2.5), h.rrect(4.25, 11.25, 8.5, 5, 1.5), h.band(back, 2.5), h.band(tiller, 2.5), h.band(bar, 2.5), h.rrect(16.25, 7.25, 6.5, 5.5, 1.5)), h.disc(5.5, 19, 3.15), h.disc(17.5, 19, 3.15)),
        h.disc(5.5, 19, 2.85),
        h.disc(17.5, 19, 2.85),
      ),
    sec: (h) => h.rrect(4.25, 11.25, 8.5, 5, 1.5),
  });
}

// ---------- zones: geofence ring family ----------
{
  const ring = dashedRing(12, 12, 9.5);
  const mini = tfAll(KICK, { s: 0.5, at: [12, 12], dx: 0, dy: -0.5 });
  mk("micromobility-zone", tags("micromobility zone", "微出行区域", "scooter zone", "operating area", "可骑行区域"), [...ring, ...mini], {
    fill: (h) => h.union(bands(h, ring, 2.75), bands(h, mini, 2.25)),
    sec: (h) => h.disc(12, 12, 9.5),
  });
}
{
  const ring = P.circle(12, 12, 9.5);
  const slash = P.line(5.3, 5.3, 18.7, 18.7);
  const mini = clipPrims(tfAll(KICK, { s: 0.5, at: [12, 12], dy: -0.5 }), H.band(slash, 4));
  mk("no-scooter-zone", tags("no scooter zone", "禁止滑板车", "no e-scooters", "scooters prohibited", "禁停区"), [ring, slash, ...mini], {
    fill: (h) => h.union(h.band(ring, 2.75), h.band(slash, 2.75), bands(h, mini, 2.25)),
    sec: (h) => h.disc(12, 12, 9.5),
  });
}
{
  const ring = dashedRing(12, 12, 9.5);
  const gauge = P.d("M7 15a5 5 0 0 1 10 0");
  const needle = P.line(12, 15, 9, 12.5);
  const hub = P.dot(12, 15, 0.5);
  mk("slow-zone", tags("slow zone", "限速区域", "speed limited area", "reduced speed zone", "慢行区"), [...ring, gauge, needle, hub], {
    fill: (h) => h.union(bands(h, ring, 2.75), h.band(gauge, 2.5), h.band(needle, 2.5), h.disc(12, 15, 1.25)),
    sec: (h) => h.disc(12, 12, 9.5),
  });
}

// ======================================================================
// 10. Rail & trains (side views face right, rail line at y21)
// ======================================================================
alias("high-speed-train", "bullet-train");
alias("locomotive", "diesel-train");
alias("railway", "railway-track");
alias("cable-car", "gondola-lift");

const RAIL = P.line(1.5, 22, 22.5, 22);

/**
 * Side-view rail vehicle: body outlines, window rows knocked from the fill, small wheels under
 * the body on the rail line.
 */
function railSide(name, zh, extraTags, o) {
  const { bodies, windows = [], pillars = [], knock = [], wheels = [], wheelR = 1.5, wheelY = 18.25, extra = [], rail = true } = o;
  const outlines = bodies.map((b) => (Array.isArray(b) ? rp(b, 1) : b));
  const wheelPrims = wheels.map((x) => P.circle(x, wheelY, wheelR));
  const railPrims = rail ? [RAIL] : [];
  const areaOf = (h, b) => (Array.isArray(b) ? h.areaD(rpolyD(b, 1)) : h.area(b));
  const bandOf = (h, b) => (Array.isArray(b) ? h.band(P.poly(b, true), 2.5) : h.band(b, 2.5));
  return add({
    name,
    tags: tags(name, zh, ...extraTags),
    stroke: [...outlines, ...windows, ...pillars, ...knock, ...wheelPrims, ...railPrims, ...extra],
    fill: (h) =>
      h.union(
        h.sub(
          h.union(bodies.map((b) => h.union(areaOf(h, b), bandOf(h, b)))),
          h.sub(h.union(windows.map((w) => h.rrect(w.x + 0.6, w.y + 0.6, w.w - 1.2, w.h - 1.2, 0.25))), bands(h, pillars, 1.25)),
          knock.length ? bands(h, knock, 1.25) : null,
        ),
        wheels.map((x) => h.disc(x, wheelY, wheelR + 1.1)),
        rail ? h.band(RAIL, 2.5) : null,
        extra.length ? bands(h, extra, 2.5) : null,
      ),
    secondary: (h) => h.union(bodies.map((b) => areaOf(h, b))),
  });
}

railSide("high-speed-train", "高铁", ["bullet train", "shinkansen", "TGV", "动车", "子弹头列车"], {
  bodies: [[[1.5, 15.5], [1.5, 7.5], [2.5, 6.5], [11.5, 6.5], [18.5, 10], [22.5, 14], [22.5, 15.5]]],
  windows: [P.rect(3.5, 8.5, 8, 2.75, 0.75)],
  pillars: [P.line(7.5, 8.5, 7.5, 11.25)],
  knock: [P.line(2.5, 13.25, 19.5, 13.25), P.line(14, 9, 17, 11.25)],
  wheels: [5, 11.5, 18],
});

railSide("locomotive", "机车", ["diesel locomotive", "engine", "train engine", "火车头", "内燃机车"], {
  bodies: [[[1.5, 15.5], [1.5, 9.5], [2.5, 8.5], [14, 8.5], [14, 5.5], [15, 4.5], [21.5, 4.5], [22.5, 5.5], [22.5, 15.5]]],
  windows: [P.rect(16, 6.5, 4.5, 3, 0.75)],
  knock: [P.line(5, 11, 5, 13.25), P.line(8.25, 11, 8.25, 13.25), P.line(11.5, 11, 11.5, 13.25)],
  wheels: [5, 11.5, 18.5],
});

{
  const cab = [[1.5, 15.5], [1.5, 5.5], [2.5, 4.5], [9, 4.5], [9, 15.5]];
  const boiler = P.rect(9, 8.5, 12, 7, 3.25);
  railSide("steam-locomotive", "蒸汽机车", ["steam engine", "steam train", "vintage train", "蒸汽火车"], {
    bodies: [cab, boiler],
    windows: [P.rect(3.25, 6.5, 4, 3.25, 0.75)],
    wheels: [5, 11.5, 17.5],
    wheelR: 2,
    wheelY: 18.25,
    extra: [P.rect(16, 3.5, 2.75, 5, 0.75), P.line(21, 15.5, 22.5, 18)],
  });
}

railSide("freight-train", "货运列车", ["goods train", "boxcar", "货车车厢"], {
  bodies: [P.rect(1.5, 6, 9.5, 9.5, 1), P.rect(13, 6, 9.5, 9.5, 1)],
  knock: [P.line(4.5, 8.5, 4.5, 13), P.line(8, 8.5, 8, 13), P.line(16, 8.5, 16, 13), P.line(19.5, 8.5, 19.5, 13)],
  wheels: [3.75, 8.75, 15.25, 20.25],
  wheelR: 1.25,
  extra: [P.line(11, 13.5, 13, 13.5)],
});

railSide("passenger-train", "客运列车", ["intercity train", "regional train", "普速列车"], {
  bodies: [[[1.5, 15.5], [1.5, 6.5], [2.5, 5.5], [18.5, 5.5], [22.5, 9.5], [22.5, 15.5]]],
  windows: [P.rect(3.5, 7.5, 14, 3.5, 0.75)],
  pillars: [P.line(8, 7.5, 8, 11), P.line(12.75, 7.5, 12.75, 11)],
  knock: [P.line(19.5, 10.5, 19.5, 14)],
  wheels: [5, 11.5, 18.5],
});

const CARRIAGE = {
  bodies: [P.rect(3, 5.5, 18, 10, 1.5)],
  windows: [P.rect(5, 7.5, 14, 3.5, 0.75)],
  pillars: [P.line(9.75, 7.5, 9.75, 11), P.line(14.25, 7.5, 14.25, 11)],
  wheels: [6.5, 17.5],
  extra: [P.line(1.5, 13.5, 3, 13.5), P.line(21, 13.5, 22.5, 13.5)],
};
railSide("train-carriage", "车厢", ["railcar", "coach car", "train car", "列车车厢"], CARRIAGE);
alias("train-carriage", "metro-car");
railSide("sleeper-train", "卧铺列车", ["night train", "sleeper car", "overnight train", "卧铺车"], {
  ...CARRIAGE,
  windows: [P.rect(11, 7.5, 8, 3.5, 0.75)],
  pillars: [P.line(15, 7.5, 15, 11)],
  knock: [P.d("M7.5 7.5a2.75 2.75 0 1 0 2.5 4 3.25 3.25 0 0 1-2.5-4Z")],
});

railSide("maglev", "磁悬浮", ["magnetic levitation train", "maglev train", "磁浮列车"], {
  bodies: [[[1.5, 15], [1.5, 7.5], [2.5, 6.5], [11.5, 6.5], [18.5, 10], [22.5, 14], [22.5, 15]]],
  windows: [P.rect(3.5, 8.5, 8, 2.75, 0.75)],
  knock: [P.line(14, 9, 17, 11.25)],
  rail: false,
  extra: [P.rect(2, 18.5, 20, 3, 1), P.dot(6, 16.75, 0.35), P.dot(12, 16.75, 0.35), P.dot(18, 16.75, 0.35)],
});

// ---------- railway: perspective track with sleepers ----------
{
  const rails = [P.line(4.5, 21.5, 10, 2.5), P.line(19.5, 21.5, 14, 2.5)];
  const ties = [P.line(2.5, 18.5, 21.5, 18.5), P.line(4.5, 13, 19.5, 13), P.line(6.5, 8.25, 17.5, 8.25), P.line(8.25, 4.5, 15.75, 4.5)];
  mk("railway", tags("railway", "铁路", "railroad", "rail track", "铁轨"), [...rails, ...ties], {
    fill: (h) => bands(h, [...rails, ...ties], 2.75),
    sec: (h) => h.areaD("M4.5 21.5 10 2.5h4l5.5 19Z"),
  });
}

// ---------- railroad-crossing: crossbuck with lights on a post ----------
{
  const boards = [
    kit.T("M3.5 6.5h17a1.25 1.25 0 0 1 0 2.5h-17a1.25 1.25 0 0 1 0-2.5Z", { r: 30, at: [12, 7.75] }),
    kit.T("M3.5 6.5h17a1.25 1.25 0 0 1 0 2.5h-17a1.25 1.25 0 0 1 0-2.5Z", { r: -30, at: [12, 7.75] }),
  ];
  const post = P.line(12, 12, 12, 21.5);
    const foot = P.line(9, 21.5, 15, 21.5);
  mk("railroad-crossing", tags("railroad crossing", "铁路道口", "level crossing sign", "crossbuck", "道口"), [...boards, post, foot], {
    fill: (h) => h.union(boards.map((b) => h.union(h.area(b), h.band(b, 1.5))), bands(h, [post, foot], 2.5)),
    sec: (h) => h.union(boards.map((b) => h.area(b))),
  });
}
alias("railroad-crossing", "level-crossing");

// ---------- train-ticket: ticket with a train front ----------
{
  const ticket = P.d("M2.5 7a1.5 1.5 0 0 1 1.5-1.5h16A1.5 1.5 0 0 1 21.5 7v2.5a2.5 2.5 0 0 0 0 5V17a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17v-2.5a2.5 2.5 0 0 0 0-5Z");
  const train = P.rect(6.75, 8, 5.5, 6.5, 2);
  const glass = P.line(8, 10.25, 11, 10.25);
  const legs = [P.line(8, 14.5, 7.25, 16), P.line(11, 14.5, 11.75, 16)];
  const perf = [P.dot(16, 8.5, 0.3), P.dot(16, 12, 0.3), P.dot(16, 15.5, 0.3)];
  mk("train-ticket", tags("train ticket", "火车票", "rail ticket", "railway ticket", "车票"), [ticket, train, glass, ...legs, ...perf], {
    fill: (h) => h.sub(h.union(h.area(ticket), h.band(ticket, 2.5)), h.band(train, 1.5), h.band(glass, 1.25), bands(h, legs, 1.5), perf.map((p) => h.disc(p.x, p.y, 0.9))),
    sec: (h) => h.area(ticket),
  });
}

// ---------- train-seat: facing seats with a table ----------
{
  const backs = [rp([[3, 4.5], [5.75, 4.5], [5.75, 14], [3, 14]], 1), rp([[18.25, 4.5], [21, 4.5], [21, 14], [18.25, 14]], 1)];
  const cushions = [P.rect(3, 14, 6.5, 2.75, 1), P.rect(14.5, 14, 6.5, 2.75, 1)];
  const legs = [P.line(5, 16.75, 5, 21), P.line(19, 16.75, 19, 21)];
  const table = [P.line(10, 11, 14, 11), P.line(12, 11, 12, 21)];
  mk("train-seat", tags("train seat", "火车座位", "rail seat", "facing seats", "座席"), [...backs, ...cushions, ...legs, ...table], {
    fill: (h) => h.union(backs.map((b) => h.union(h.area(b), h.band(b, 2.5))), cushions.map((c) => h.rrect(c.x - 1.25, c.y - 1.25, c.w + 2.5, c.h + 2.5, 2.25)), bands(h, [...legs, ...table], 2.5)),
    sec: (h) => h.union(backs.map((b) => h.area(b))),
  });
}

badge(look("train"), "clock", { name: "train-schedule", tags: tags("train schedule", "列车时刻表", "train timetable", "departures", "车次时刻") });

// ---------- train-door: sliding leaves opening outward ----------
{
  const frame = P.rect(3, 2.5, 18, 19, 1.5);
  const leaves = [P.rect(3, 2.5, 6.5, 19, 1.5), P.rect(14.5, 2.5, 6.5, 19, 1.5)];
  const glass = [P.rect(4.75, 4.75, 3, 6, 0.75), P.rect(16.25, 4.75, 3, 6, 0.75)];
  const arrows = [P.line(10.75, 15, 13.25, 15), P.poly([[11.75, 13.5], [10.75, 15], [11.75, 16.5]]), P.poly([[12.25, 13.5], [13.25, 15], [12.25, 16.5]])];
  mk("train-door", tags("train door", "列车车门", "sliding door", "carriage door", "车门开启"), [frame, ...leaves, ...glass, ...arrows], {
    fill: (h) => h.union(h.sub(h.union(h.rrect(1.75, 1.25, 9, 21.5, 2.5), h.rrect(13.25, 1.25, 9, 21.5, 2.5)), glass.map((g) => h.rrect(g.x + 0.5, g.y + 0.5, g.w - 1, g.h - 1, 0.25))), h.band(frame, 2.5), bands(h, arrows, 2.25)),
    sec: (h) => h.union(h.rrect(3, 2.5, 6.5, 19, 1.5), h.rrect(14.5, 2.5, 6.5, 19, 1.5)),
  });
}

// ---------- rail-signal: two-aspect signal head on a post ----------
{
  const head = P.rect(8, 2.5, 8, 12, 4);
  const lamps = [P.circle(12, 6.25, 1.75), P.circle(12, 10.75, 1.75)];
  const post = P.line(12, 14.5, 12, 21.5);
  const foot = P.line(9, 21.5, 15, 21.5);
  const hood = P.line(16, 5, 18, 5);
  mk("rail-signal", tags("rail signal", "铁路信号", "railway signal", "train signal", "信号机"), [head, ...lamps, post, foot, hood], {
    fill: (h) => h.union(h.sub(h.rrect(6.75, 1.25, 10.5, 14.5, 5.25), h.sub(h.disc(12, 6.25, 1.75), h.disc(12, 6.25, 0.6)), h.disc(12, 10.75, 1)), bands(h, [post, foot, hood], 2.5)),
    sec: (h) => h.rrect(8, 2.5, 8, 12, 4),
  });
}

// ---------- cable-car: cabin hanging from a cable ----------
{
  const cable = P.line(2, 4.5, 22, 2.5);
  const hanger = P.line(12, 3.5, 12, 8);
  const cabin = P.rect(5, 8, 14, 12, 2.5);
  const glass = P.rect(7, 10.5, 10, 4, 0.75);
  const pillar = P.line(12, 10.5, 12, 14.5);
  mk("cable-car", tags("cable car", "缆车", "gondola", "aerial tramway", "索道"), [cable, hanger, cabin, glass, pillar], {
    fill: (h) => h.union(bands(h, [cable, hanger], 2.5), h.sub(h.rrect(3.75, 6.75, 16.5, 14.5, 3.75), h.sub(h.rrect(7.6, 11.1, 8.8, 2.8, 0.25), h.band(pillar, 1.25)))),
    sec: (h) => h.rrect(5, 8, 14, 12, 2.5),
  });
}

// ---------- funicular: stepped car on an inclined track ----------
{
  const track = P.line(2, 21.5, 22, 10.5);
  const car = rp([[5.5, 18.5], [5.5, 12.25], [17.5, 5.5], [17.5, 11.75]], 1);
  const windows = [P.line(8, 12.25, 10, 11.1), P.line(12.25, 9.9, 14.75, 8.5)];
  const wheels = [P.dot(8, 18.25, 0.5), P.dot(15, 14.25, 0.5)];
  mk("funicular", tags("funicular", "登山缆车", "incline railway", "cliff railway", "缆索铁路"), [track, car, ...windows, ...wheels], {
    fill: (h) => h.union(h.band(track, 2.5), h.sub(h.union(h.area(car), h.band(car, 2.5)), bands(h, windows, 1.25)), h.disc(8, 18.25, 1.1), h.disc(15, 14.25, 1.1)),
    sec: (h) => h.area(car),
  });
}

// ======================================================================
// 11. Metro & urban rail
// ======================================================================
alias("metro", "metro-station");

railSide("light-rail", "轻轨", ["LRT", "light rail transit", "城市轻轨"], {
  bodies: [[[1.5, 15.5], [1.5, 8], [2.5, 7], [20.5, 7], [22.5, 9.5], [22.5, 15.5]]],
  windows: [P.rect(3.25, 9, 7, 3.25, 0.75), P.rect(13.75, 9, 7, 3.25, 0.75)],
  knock: [P.line(12, 7, 12, 15.5)],
  wheels: [5, 12, 19],
  extra: [P.poly([[10, 7], [12, 4.5], [14, 7]]), P.line(4, 2.5, 20, 2.5), P.line(12, 4.5, 12, 2.5)],
});

{
  const body = [[2.5, 13], [2.5, 6], [3.5, 5], [18.5, 5], [21.5, 8.5], [21.5, 13]];
  const beam = P.rect(1.5, 14.5, 21, 2.5, 1);
  const pillar = P.rect(10.25, 17, 3.5, 4.5, 0.75);
  const foot = P.line(7.5, 21.5, 16.5, 21.5);
  railSide("monorail", "单轨", ["monorail train", "straddle monorail", "跨座式单轨"], {
    bodies: [body],
    windows: [P.rect(4.5, 7, 13, 3, 0.75)],
    pillars: [P.line(9, 7, 9, 10), P.line(13.25, 7, 13.25, 10)],
    rail: false,
    extra: [beam, pillar, foot],
  });
}

// ---------- line diagrams: metro-line, metro-map, transfer-station ----------
{
  const stops = [P.circle(6.5, 12, 1.5), P.circle(12, 12, 1.5), P.circle(17.5, 12, 1.5)];
  const keep = H.union(stops.map((r) => H.disc(r.cx, r.cy, 1.5)));
  const line = clipPrims([P.line(2.5, 12, 21.5, 12)], keep);
  keep.remove();
  const ends = [P.line(2.5, 9, 2.5, 15), P.line(21.5, 9, 21.5, 15)];
  mk("metro-line", tags("metro line", "地铁线路", "subway line", "transit line", "线路图"), [...line, ...stops, ...ends], {
    fill: (h) => h.union(h.sub(h.band(P.line(2.5, 12, 21.5, 12), 2.5), stops.map((r) => h.disc(r.cx, r.cy, 1.5))), stops.map((r) => h.sub(h.disc(r.cx, r.cy, 2.75), h.disc(r.cx, r.cy, 0.6))), bands(h, ends, 2.5)),
    sec: (h) => h.union(stops.map((r) => h.disc(r.cx, r.cy, 1.5))),
  });
}
{
  const ring = P.circle(12, 10, 2.5);
  const keep = H.disc(12, 10, 3.5);
  const lines = clipPrims([P.poly([[2.5, 6.5], [8.5, 6.5], [15, 13], [21.5, 13]]), P.line(12, 2.5, 12, 21.5)], keep);
  keep.remove();
  const ends = [P.dot(2.5, 6.5, 0.6), P.dot(21.5, 13, 0.6), P.dot(12, 2.5, 0.6), P.dot(12, 21.5, 0.6)];
  mk("metro-map", tags("metro map", "地铁线路图", "subway map", "transit map", "轨交图"), [...lines, ring, ...ends], {
    fill: (h) => h.union(bands(h, lines, 2.5), h.band(ring, 2.5), ends.map((d) => h.disc(d.x, d.y, 1.5))),
    sec: (h) => h.disc(12, 10, 2.5),
  });
}
{
  const rings = [P.circle(6.5, 12, 3.5), P.circle(17.5, 12, 3.5)];
  const bar = P.rect(10, 10.25, 4, 3.5, 0.5);
  const legs = [P.line(6.5, 2.5, 6.5, 8.5), P.line(6.5, 15.5, 6.5, 21.5), P.line(17.5, 2.5, 17.5, 8.5), P.line(17.5, 15.5, 17.5, 21.5)];
  mk("transfer-station", tags("transfer station", "换乘站", "interchange", "transfer", "换乘"), [...rings, bar, ...legs], {
    fill: (h) => h.union(rings.map((r) => h.band(r, 2.5)), h.rrect(9.5, 9.75, 5, 4.5, 0.75), bands(h, legs, 2.5)),
    sec: (h) => h.union(h.disc(6.5, 12, 3.5), h.disc(17.5, 12, 3.5)),
  });
}

// ---------- metro-entrance / metro-exit: stairs with a direction arrow ----------
{
  const down = P.d("M2.5 7h4v4h4v4h4v4h7");
  const downArrow = [P.line(13, 4, 19, 10), P.poly([[19, 6], [19, 10], [15, 10]])];
  mk("metro-entrance", tags("metro entrance", "地铁入口", "subway entrance", "underground entrance", "进站"), [down, ...downArrow], {
    fill: (h) => h.union(h.band(down, 2.5), bands(h, downArrow, 2.5)),
    sec: (h) => h.areaD("M2.5 7h4v4h4v4h4v4h7V21.5H2.5Z"),
  });
  const up = P.d("M2.5 19h7v-4h4v-4h4V7h4");
  const upArrow = [P.line(3, 11, 9, 5), P.poly([[5, 5], [9, 5], [9, 9]])];
  mk("metro-exit", tags("metro exit", "地铁出口", "subway exit", "way out", "出站"), [up, ...upArrow], {
    fill: (h) => h.union(h.band(up, 2.5), bands(h, upArrow, 2.5)),
    sec: (h) => h.areaD("M2.5 19h7v-4h4v-4h4V7h4V21.5H2.5Z"),
  });
}

// ---------- metro-card: contactless transit card ----------
{
  const card = P.rect(2.5, 5, 19, 14, 2);
  const waves = [P.d("M7 9.5a3.5 3.5 0 0 1 0 5"), P.d("M9.75 7.75a6 6 0 0 1 0 8.5")];
  const dot = P.dot(4.75, 12, 0.5);
  const text = [P.line(14, 10, 18.5, 10), P.line(14, 14, 17, 14)];
  mk("metro-card", tags("metro card", "地铁卡", "transit card", "smart card", "交通卡"), [card, ...waves, dot, ...text], {
    fill: (h) => h.sub(h.rrect(1.25, 3.75, 21.5, 16.5, 3.25), bands(h, [...waves, ...text], 1.5), h.disc(4.75, 12, 1)),
    sec: (h) => h.rrect(2.5, 5, 19, 14, 2),
  });
}

// ---------- platform-screen-door: two glass door pairs on the platform edge ----------
{
  const header = P.line(2, 3.5, 22, 3.5);
  const doors = [P.rect(3, 6, 8, 12.5, 1), P.rect(13, 6, 8, 12.5, 1)];
  const splits = [P.line(7, 6, 7, 18.5), P.line(17, 6, 17, 18.5)];
  const edge = P.line(2, 21.5, 22, 21.5);
  mk("platform-screen-door", tags("platform screen door", "站台门", "platform doors", "PSD", "屏蔽门"), [header, ...doors, ...splits, edge], {
    fill: (h) => h.union(bands(h, [header, edge], 2.5), h.sub(h.union(doors.map((d) => h.band(d, 2.5))), h.rrect(0, 0, 0.1, 0.1, 0)), bands(h, splits, 2.5)),
    sec: (h) => h.union(h.rrect(3, 6, 8, 12.5, 1), h.rrect(13, 6, 8, 12.5, 1)),
  });
}

{
  const metro = look("metro");
  const sun = [P.line(14.75, 20, 21.25, 20), P.d("M15 20a3 3 0 0 1 6 0")];
  badge(metro, sun, { name: "first-train", tags: tags("first train", "首班车", "first service", "earliest train", "头班车") });
  badge(metro, [P.d("M19.5 14.75a3.25 3.25 0 1 0 2 5.75 3.75 3.75 0 0 1-2-5.75Z")], { name: "last-train", tags: tags("last train", "末班车", "last service", "final train", "尾班车") });
  badge(metro, [P.line(14.75, 18, 21, 18), P.poly([[18.5, 15.5], [21, 18], [18.5, 20.5]])], { name: "metro-direction", tags: tags("metro direction", "列车方向", "train direction", "towards", "开往") });
}

// ======================================================================
// 12. Stations & platforms
// ======================================================================
alias("platform-number", "track-number");
alias("turnstile", "ticket-gate");
alias("locker", "luggage-storage");
alias("entrance", "station-entrance");
alias("exit", "station-exit");

// ---------- station: building with a central clock tower and arched doors ----------
{
  const tower = P.rect(9, 2.5, 6, 6.5, 1);
  const clock = P.circle(12, 5.75, 1.5);
  const body = P.rect(2.5, 9, 19, 12.5, 1.5);
  const doors = [P.d("M5.5 21.5v-4a1.75 1.75 0 0 1 3.5 0v4"), P.d("M10.25 21.5v-4a1.75 1.75 0 0 1 3.5 0v4"), P.d("M15 21.5v-4a1.75 1.75 0 0 1 3.5 0v4")];
  const cornice = P.line(2.5, 12.5, 21.5, 12.5);
  mk("station", tags("station", "车站", "transit station", "terminal building", "站房"), [tower, clock, body, ...doors, cornice], {
    fill: (h) => h.union(h.sub(h.rrect(7.75, 1.25, 8.5, 9, 2), h.disc(12, 5.75, 1)), h.sub(h.rrect(1.25, 7.75, 21.5, 15, 2.75), bands(h, [...doors, cornice], 1.25))),
    sec: (h) => h.rrect(2.5, 9, 19, 12.5, 1.5),
  });
}

// ---------- train-station: canopy over a train front (bus-station family) ----------
{
  const canopy = P.poly([[2.5, 8], [12, 3.5], [21.5, 8]]);
  const posts = [P.line(4, 8, 4, 21.5), P.line(20, 8, 20, 21.5)];
  const train = P.rect(7.5, 9.5, 9, 9.5, 2.5);
  const glass = P.rect(9.25, 11.25, 5.5, 2.75, 0.5);
  const lights = [P.dot(9.75, 16.5, 0.35), P.dot(14.25, 16.5, 0.35)];
  const legs = [P.line(9.5, 19, 8.5, 21.5), P.line(14.5, 19, 15.5, 21.5)];
  mk("train-station", tags("train station", "火车站", "railway station", "rail station", "高铁站"), [canopy, ...posts, train, glass, ...lights, ...legs], {
    fill: (h) => h.union(bands(h, [canopy, ...posts, ...legs], 2.5), h.sub(h.rrect(6.25, 8.25, 11.5, 12, 3.75), h.rrect(9.75, 11.75, 4.5, 1.75, 0.25), h.disc(9.75, 16.5, 0.8), h.disc(14.25, 16.5, 0.8))),
    sec: (h) => h.rrect(7.5, 9.5, 9, 9.5, 2.5),
  });
}

// ---------- platform: train front beside a raised platform with a standing passenger ----------
{
  const train = look("train");
  const at = [1.5, 21.5];
  const small = tfAll(train.stroke, { s: 0.65, at });
  const slab = P.rect(15, 17, 7.5, 4.5, 1);
  const head = P.circle(18.75, 7.5, 1.75);
  const body = P.d("M16 15v-1.5a2.75 2.75 0 0 1 5.5 0V15");
  mk("platform", tags("platform", "站台", "railway platform", "boarding platform", "月台"), [...small, slab, head, body], {
    fill: (h) => h.union(h.scaled(train.fill(h), 0.65, h.pt(...at)), h.rrect(13.75, 15.75, 10, 7, 2.25), h.disc(18.75, 7.5, 2.75), h.union(h.areaD("M16 15v-1.5a2.75 2.75 0 0 1 5.5 0V15Z"), h.band(body, 2.5))),
    sec: (h) => h.union(h.scaled(train.secondary(h), 0.65, h.pt(...at)), h.rrect(15, 17, 7.5, 4.5, 1)),
  });
}

// ---------- platform-number: hanging platform sign with a numeral ----------
{
  const ceiling = P.line(3, 3, 21, 3);
  const hangers = [P.line(7, 3, 7, 6), P.line(17, 3, 17, 6)];
  const board = P.rect(3.5, 6, 17, 10, 2);
  const one = P.d("M10.5 9.5 12.5 8.5v5");
  const edge = P.line(3, 21, 21, 21);
  mk("platform-number", tags("platform number", "站台编号", "track number", "platform sign", "几站台"), [ceiling, ...hangers, board, one, edge], {
    fill: (h) => h.union(bands(h, [ceiling, ...hangers, edge], 2.5), h.sub(h.rrect(2.25, 4.75, 19.5, 12.5, 3.25), h.band(one, 1.75))),
    sec: (h) => h.rrect(3.5, 6, 17, 10, 2),
  });
}

// ---------- ticket-office: booth with a service window and clerk ----------
{
  const roof = rp([[2.5, 8], [4, 4], [20, 4], [21.5, 8]], 0.75);
  const booth = P.rect(3.5, 8, 17, 13.5, 1);
  const window_ = P.rect(6.5, 10, 11, 7, 1);
  const head = P.circle(12, 12.75, 1.5);
  const counter = P.line(5.5, 17, 18.5, 17);
  mk("ticket-office", tags("ticket office", "售票处", "box office", "ticket booth", "售票窗口"), [roof, booth, window_, head, counter], {
    fill: (h) => h.union(h.union(h.area(roof), h.band(roof, 2.5)), h.sub(h.rrect(2.25, 6.75, 19.5, 16, 2.25), h.sub(h.rrect(7.5, 11, 9, 5.25, 0.25), h.disc(12, 12.75, 2.25))), h.band(counter, 2.5)),
    sec: (h) => h.rrect(6.5, 10, 11, 7, 1),
  });
}

// ---------- ticket-machine: kiosk with screen, slot and a ticket ----------
{
  const kiosk = P.rect(5.5, 2, 13, 19.5, 2);
  const screen = P.rect(7.75, 4.25, 8.5, 6, 1);
  const keys = [P.dot(9, 13, 0.35), P.dot(12, 13, 0.35), P.dot(15, 13, 0.35)];
  const slot = P.line(9, 16, 15, 16);
  const ticket = P.d("M10 16v3.5h4V16");
  mk("ticket-machine", tags("ticket machine", "自助售票机", "ticket vending machine", "TVM", "购票机"), [kiosk, screen, ...keys, slot, ticket], {
    fill: (h) => h.sub(h.rrect(4.25, 0.75, 15.5, 22, 3.25), h.rrect(8.75, 5.25, 6.5, 4, 0.25), keys.map((d) => h.disc(d.x, d.y, 0.85)), h.band(slot, 1.25), h.band(ticket, 1.25)),
    sec: (h) => h.rrect(7.75, 4.25, 8.5, 6, 1),
  });
}

badge(look("bench"), "clock", { name: "waiting-room", tags: tags("waiting room", "候车室", "waiting area", "lounge", "候车厅") });

// ---------- departure / arrival boards: information board + direction arrow ----------
{
  const board = P.rect(2.5, 3, 19, 12.5, 2);
  const rows = [P.line(5.5, 6.75, 15, 6.75), P.line(5.5, 9.75, 13, 9.75), P.line(5.5, 12.75, 11, 12.75)];
  const legs = [P.line(6, 15.5, 6, 21.5), P.line(18, 15.5, 18, 21.5)];
  const base = {
    name: "board-base",
    tags: [],
    stroke: [board, ...rows, ...legs],
    fill: (h) => h.union(h.sub(h.rrect(1.25, 1.75, 21.5, 15, 3.25), bands(h, rows, 1.25)), bands(h, legs, 2.5)),
    secondary: (h) => h.rrect(2.5, 3, 19, 12.5, 2),
  };
  badge(base, [P.line(15.5, 20.5, 20.5, 15.5), P.poly([[16.75, 15.5], [20.5, 15.5], [20.5, 19.25]])], {
    name: "departure-board",
    tags: tags("departure board", "出发信息屏", "departures display", "departure screen", "发车信息"),
  });
  badge(base, [P.line(15.5, 15.5, 20.5, 20.5), P.poly([[16.75, 20.5], [20.5, 20.5], [20.5, 16.75]])], {
    name: "arrival-board",
    tags: tags("arrival board", "到达信息屏", "arrivals display", "arrival screen", "到站信息"),
  });
}

// ---------- information-desk: counter under an info sign ----------
{
  const sign = P.circle(12, 6.5, 4);
  const i = [P.dot(12, 4.75, 0.35), P.line(12, 6.75, 12, 8.75)];
  const top = P.line(1.5, 13, 22.5, 13);
  const counter = P.d("M3 13v7.5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V13");
  const panel = P.line(12, 15.5, 12, 19);
  mk("information-desk", tags("information desk", "问询处", "info desk", "help desk", "服务台"), [sign, ...i, top, counter, panel], {
    fill: (h) => h.union(h.sub(h.disc(12, 6.5, 5.25), h.disc(12, 4.75, 0.85), h.band(i[1], 1.5)), h.band(top, 2.5), h.sub(h.union(h.areaD("M3 13v7.5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V13Z"), h.band(counter, 2.5)), h.band(panel, 1.25))),
    sec: (h) => h.disc(12, 6.5, 4),
  });
}

badge(look("business-trip"), "question", { name: "lost-and-found", tags: tags("lost and found", "失物招领", "lost property", "lost item", "遗失物品") });
badge(look("map"), PIN_GLYPH, { name: "station-map", tags: tags("station map", "车站地图", "station layout", "you are here", "站内导览") });

module.exports = { defs, aliases };
