// Transportation, Maps & Travel — sections 17-20: parking, driving actions, vehicle controls,
// vehicle status (docs/library-transport-travel-icon.md).
// Parking states are the parking sign + a badge. Dashboard lamps follow the ISO 2575 shapes:
// parenthesised circle (brake / parking brake / ABS), seated occupant (belt / airbag), D lamp
// with beams (high / low / fog). Lane manoeuvres use one top-view car.
// Synonyms and look-alikes are aliases, never redrawn copies.
const { clipPrims } = require("../lib.cjs");
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 154 });
const { P, H, rpolyD, mk, add, alias, badge, look, bands, tfAll, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const arrowHead = (x, y, dir, s = 2.25) => {
  const m = { up: [[-s, s], [0, 0], [s, s]], down: [[-s, -s], [0, 0], [s, -s]], left: [[s, -s], [0, 0], [s, s]], right: [[-s, -s], [0, 0], [-s, s]] }[dir];
  return P.poly(m.map(([dx, dy]) => [x + dx, y + dy]));
};
/** Line-art def: fill is the stroke bands, duotone the given area. */
const lineDef = (name, zh, extraTags, prims, sec, w = 2.5) =>
  mk(name, tags(name, zh, ...extraTags), prims, { fill: (h) => bands(h, prims, w), sec });

/** Top-view car body centred at (cx, cy). */
const carTop = (cx, cy, w = 4.5, hgt = 8) => [P.rect(cx - w / 2, cy - hgt / 2, w, hgt, 1.5), P.line(cx - w / 2 + 0.75, cy - hgt / 2 + 2.5, cx + w / 2 - 0.75, cy - hgt / 2 + 2.5)];

// ======================================================================
// 17. Parking
// ======================================================================
const parking = look("parking");
const PIN = [P.d("M18 21.5s-2.75-2.4-2.75-4.25a2.75 2.75 0 0 1 5.5 0c0 1.85-2.75 4.25-2.75 4.25Z")];
const DOLLAR = [P.d("M20 15.75h-2.6a1.3 1.3 0 0 0 0 2.6h1.2a1.3 1.3 0 0 1 0 2.6H16"), P.line(18, 14.5, 18, 21.5)];
const BOLT = [P.poly([[19, 14.75], [16, 18.25], [20, 18.25], [17, 21.5]])];
badge(parking, "check", { name: "parking-available", tags: tags("parking available", "有空位", "spaces available", "vacant parking", "空车位") });
badge(parking, "x", { name: "parking-full", tags: tags("parking full", "车位已满", "no vacancy", "lot full", "满位") });
badge(parking, "clock", { name: "parking-timer", tags: tags("parking timer", "停车计时", "parking duration", "time parked", "停车时长") });
badge(parking, DOLLAR, { name: "parking-fee", tags: tags("parking fee", "停车费", "parking charge", "parking rate", "停车收费") });
badge(parking, BOLT, { name: "ev-parking", tags: tags("ev parking", "充电车位", "charging bay", "electric vehicle parking", "新能源车位") });
badge(parking, [P.rect(15, 15.5, 6, 5.5, 1), P.line(15, 17.5, 21, 17.5), P.line(16.75, 14.5, 16.75, 16), P.line(19.25, 14.5, 19.25, 16)], {
  name: "parking-reservation",
  tags: tags("parking reservation", "预约车位", "reserve parking", "book a space", "车位预订"),
});
badge(parking, [P.line(14.75, 18, 19.5, 18), P.poly([[17.5, 16], [19.5, 18], [17.5, 20]]), P.line(21, 15, 21, 21)], {
  name: "parking-entrance",
  tags: tags("parking entrance", "停车场入口", "car park entry", "parking in", "入场"),
});
badge(parking, [P.line(15, 15, 15, 21), P.line(16.5, 18, 21, 18), P.poly([[19, 16], [21, 18], [19, 20]])], {
  name: "parking-exit",
  tags: tags("parking exit", "停车场出口", "car park exit", "parking out", "出场"),
});
badge(look("vehicle"), "search", { name: "find-my-car", tags: tags("find my car", "寻车", "locate car", "where did i park", "反向寻车") });
{
  const p = P.d("M16.75 21v-6.5h2.25a1.9 1.9 0 0 1 0 3.8h-2.25");
  badge(look("car-key"), [p], { name: "valet-parking", tags: tags("valet parking", "代客泊车", "valet", "parking attendant", "代泊") });
}

// ---------- parking-lot: a row of stalls with parked cars ----------
{
  const stalls = [3, 9, 15, 21].map((x) => P.line(x, 3, x, 16));
  const aisle = P.line(2.5, 20.5, 21.5, 20.5);
  const cars = [...carTop(6, 9.5, 4, 8), ...carTop(18, 9.5, 4, 8)];
  lineDef("parking-lot", "停车场", ["car park", "parking area", "surface lot", "露天停车场"], [...stalls, aisle, ...cars], (h) => h.union(h.rrect(4, 5.5, 4, 8, 1.5), h.rrect(16, 5.5, 4, 8, 1.5)));
}

// ---------- parking-structure: multi-storey garage with a P and a parked car ----------
{
  const shell = P.rect(3, 3, 18, 18.5, 1.5);
  const floors = [P.line(3, 10, 21, 10), P.line(3, 15.25, 21, 15.25)];
  const p = P.d("M10.5 8.25V4.75h1.75a1.25 1.25 0 0 1 0 2.5H10.5");
  const car = [P.d("M8.5 21.5v-1.5l1-2a1 1 0 0 1 .9-.55h3.2a1 1 0 0 1 .9.55l1 2v1.5")];
  mk("parking-structure", tags("parking structure", "立体停车库", "parking garage", "multi-storey car park", "停车楼"), [shell, ...floors, p, ...car], {
    fill: (h) => h.sub(h.rrect(1.75, 1.75, 20.5, 21, 2.75), bands(h, [...floors, p, ...car], 1.5)),
    sec: (h) => h.rrect(3, 3, 18, 18.5, 1.5),
  });
}

// ---------- parking-meter: domed head on a post ----------
{
  const head = P.d("M7 11.5V7a5 5 0 0 1 10 0v4.5Z");
  const display = P.rect(9.25, 6.25, 5.5, 2.5, 0.5);
  const post = P.line(12, 11.5, 12, 21.5);
  const foot = P.line(9, 21.5, 15, 21.5);
  mk("parking-meter", tags("parking meter", "停车计时器", "pay meter", "meter", "咪表"), [head, display, post, foot], {
    fill: (h) => h.union(h.sub(h.union(h.area(head), h.band(head, 2.5)), h.rrect(9.75, 6.75, 4.5, 1.5, 0.25)), bands(h, [post, foot], 2.5)),
    sec: (h) => h.area(head),
  });
}

// ---------- parking-ticket: ticket with a P ----------
{
  const ticket = P.d("M2.5 7a1.5 1.5 0 0 1 1.5-1.5h16A1.5 1.5 0 0 1 21.5 7v2.5a2.5 2.5 0 0 0 0 5V17a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17v-2.5a2.5 2.5 0 0 0 0-5Z");
  const p = P.d("M8 15.5v-7h2.75a2.25 2.25 0 0 1 0 4.5H8");
  const perf = [P.dot(16, 8.5, 0.3), P.dot(16, 12, 0.3), P.dot(16, 15.5, 0.3)];
  mk("parking-ticket", tags("parking ticket", "停车票", "parking stub", "car park ticket", "停车小票"), [ticket, p, ...perf], {
    fill: (h) => h.sub(h.union(h.area(ticket), h.band(ticket, 2.5)), h.band(p, 1.75), perf.map((d) => h.disc(d.x, d.y, 0.9))),
    sec: (h) => h.area(ticket),
  });
}

// ---------- accessible-parking: square sign with the wheelchair symbol ----------
{
  const sign = P.rect(2.5, 2.5, 19, 19, 3);
  const chair = tfAll(look("wheelchair").stroke, { s: 0.62, at: [12, 12] });
  mk("accessible-parking", tags("accessible parking", "无障碍车位", "disabled parking", "handicap parking", "残疾人车位"), [sign, ...chair], {
    fill: (h) => h.sub(h.rrect(1.25, 1.25, 21.5, 21.5, 4.25), bands(h, chair, 1.75)),
    sec: (h) => h.rrect(2.5, 2.5, 19, 19, 3),
  });
}

// ---------- park-and-ride: P sign next to a train front ----------
{
  const sign = P.rect(2, 6, 9, 11, 2);
  const p = P.d("M5 14.5v-6h2.25a1.9 1.9 0 0 1 0 3.8H5");
  const train = P.rect(13.5, 5.5, 8, 10, 2.25);
  const glass = P.line(15.25, 8.5, 19.75, 8.5);
  const legs = [P.line(15.25, 15.5, 14.5, 18), P.line(19.75, 15.5, 20.5, 18)];
  const link = P.line(3, 20.5, 21, 20.5);
  mk("park-and-ride", tags("park and ride", "停车换乘", "P+R", "park & ride", "换乘停车场"), [sign, p, train, glass, ...legs, link], {
    fill: (h) => h.union(h.sub(h.rrect(0.75, 4.75, 11.5, 13.5, 3.25), h.band(p, 1.5)), h.sub(h.rrect(12.25, 4.25, 10.5, 12.5, 3.5), h.band(glass, 1.25)), bands(h, [...legs, link], 2.5)),
    sec: (h) => h.union(h.rrect(2, 6, 9, 11, 2), h.rrect(13.5, 5.5, 8, 10, 2.25)),
  });
}

// ======================================================================
// 18. Driving actions
// ======================================================================
alias("racing-wheel", "drive");
alias("arrow-up", "go-straight");
alias("corner-up-left", "turn-left");
alias("corner-up-right", "turn-right");
alias("highway-ramp", "exit-highway");
alias("yield-sign", "yield");

lineDef("u-turn", "掉头", ["make a u-turn", "turn around", "回转"], [P.d("M8 21.5V10a4 4 0 0 1 8 0v6"), arrowHead(16, 17.5, "down", 3)], (h) => h.areaD("M8 21.5V10a4 4 0 0 1 8 0v6Z"));
lineDef("keep-left", "靠左行驶", ["keep left sign", "pass on left", "靠左"], [P.circle(12, 12, 9.5), P.line(15.5, 8.5, 8.5, 15.5), P.poly([[8.5, 11], [8.5, 15.5], [13, 15.5]])], (h) => h.disc(12, 12, 9.5));
lineDef("keep-right", "靠右行驶", ["keep right sign", "pass on right", "靠右"], [P.circle(12, 12, 9.5), P.line(8.5, 8.5, 15.5, 15.5), P.poly([[15.5, 11], [15.5, 15.5], [11, 15.5]])], (h) => h.disc(12, 12, 9.5));
{
  const lanes = [P.line(3, 2.5, 3, 21.5), P.line(12, 3, 12, 6), P.line(12, 10.5, 12, 13.5), P.line(12, 18, 12, 21), P.line(21, 2.5, 21, 21.5)];
  const path = P.d("M7.5 20c0-4 9-4.5 9-9V7");
  lineDef("lane-change", "变道", ["change lanes", "switch lane", "并道"], [...lanes, path, arrowHead(16.5, 5.5, "up", 2.25)], (h) => h.rrect(3, 2.5, 18, 19, 0));
}
{
  const fast = carTop(7.5, 7, 5, 9);
  const slow = carTop(16.5, 15, 5, 9);
  const lane = P.line(12, 2.5, 12, 21.5);
  const motion = [P.line(5.5, 14.5, 5.5, 17), P.line(9.5, 14.5, 9.5, 19.5), P.line(7.5, 15, 7.5, 21)];
  lineDef("overtake", "超车", ["overtaking", "pass a car", "passing", "超越"], [...fast, ...slow, lane, ...motion], (h) => h.union(h.rrect(5, 2.5, 5, 9, 1.5), h.rrect(14, 10.5, 5, 9, 1.5)));
}
{
  const car = [P.rect(9, 8.5, 12, 5, 1.5), P.d("M11 8.5l1-2.5h4.5l1.5 2.5"), P.circle(12, 14.5, 1.5), P.circle(18, 14.5, 1.5)];
  const arrow = [P.line(9, 19.5, 2.5, 19.5), arrowHead(2.5, 19.5, "left", 2.25)];
  lineDef("reverse", "倒车", ["reversing", "back up", "reverse gear", "后退"], [...car, ...arrow], (h) => h.rrect(9, 8.5, 12, 5, 1.5));
}
{
  const curb = P.line(21.5, 2.5, 21.5, 21.5);
  const parked = [...carTop(17.5, 5, 4.5, 6.5), ...carTop(17.5, 19, 4.5, 6.5)];
  const mover = carTop(8, 13, 4.5, 6.5);
  const path = P.d("M10.25 16.5c2 0 3.5-1 5-3.5");
  lineDef("parallel-parking", "侧方停车", ["parallel park", "kerbside parking", "侧方位停车"], [curb, ...parked, ...mover, path, arrowHead(15.25, 13, "right", 1.75)], (h) => h.rrect(15.25, 9, 4.5, 6.5, 1.5));
}
{
  const gauge = look("dashboard");
  badge(gauge, [P.line(18, 14.5, 18, 21), arrowHead(18, 21.25, "down", 2.25)], { name: "slow-down", tags: tags("slow down", "减速", "decelerate", "reduce speed", "慢行") });
  badge(gauge, [P.line(18, 21.5, 18, 15), arrowHead(18, 14.75, "up", 2.25)], { name: "accelerate", tags: tags("accelerate", "加速", "speed up", "throttle", "提速") });
}

// ======================================================================
// 19. Vehicle controls
// ======================================================================
alias("brake-pedal", "clutch-pedal", "brake");
alias("low-beam", "headlights");
alias("horn", "honk");

// ---------- gear selector: P R N D keys and the shift lever ----------
const KEY = P.rect(3.5, 3.5, 17, 17, 4);
const letterKey = (name, zh, extraTags, letter) =>
  mk(name, tags(name, zh, ...extraTags), [KEY, letter], {
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 5.25), h.band(letter, 2)),
    sec: (h) => h.rrect(3.5, 3.5, 17, 17, 4),
  });
letterKey("gear-park", "P 挡", ["park", "gear p", "驻车挡"], P.d("M9.5 17V7h3a3 3 0 0 1 0 6h-3"));
letterKey("gear-reverse", "R 挡", ["reverse", "gear r", "倒挡"], P.d("M9.5 17V7h3a3 3 0 0 1 0 6h-3l5 4"));
letterKey("gear-neutral", "N 挡", ["neutral", "gear n", "空挡"], P.d("M9 17V7l6 10V7"));
letterKey("gear-drive", "D 挡", ["drive", "gear d", "前进挡"], P.d("M9.5 7v10h2a5 5 0 0 0 0-10Z"));
{
  const knob = P.circle(12, 6, 3.25);
  const stick = P.line(12, 9.25, 12, 16.5);
  const boot = rp([[8, 16.5], [16, 16.5], [17.75, 21.5], [6.25, 21.5]], 1);
  mk("gear-shift", tags("gear shift", "挡杆", "gear lever", "shifter", "换挡杆"), [knob, stick, boot], {
    fill: (h) => h.union(h.disc(12, 6, 4.5), h.band(stick, 2.75), h.union(h.area(boot), h.band(boot, 2.5))),
    sec: (h) => h.disc(12, 6, 3.25),
  });
}
{
  const gates = [P.line(6, 5, 6, 19), P.line(12, 5, 12, 19), P.line(18, 5, 18, 19), P.line(6, 12, 18, 12)];
  const knobs = [P.dot(6, 5, 0.75), P.dot(12, 5, 0.75), P.dot(18, 5, 0.75), P.dot(6, 19, 0.75), P.dot(12, 19, 0.75), P.dot(18, 19, 0.75)];
  lineDef("manual-gearbox", "手动挡", ["manual transmission", "stick shift", "H pattern", "手动变速箱"], [...gates, ...knobs], (h) => h.rrect(6, 5, 12, 14, 0));
}

// ---------- pedals and handbrake ----------
{
  const arm = P.line(12, 2.5, 12, 10);
  const pad = P.rect(5.5, 10, 13, 9, 2.5);
  const grips = [P.line(8.5, 13, 15.5, 13), P.line(8.5, 16, 15.5, 16)];
  mk("brake-pedal", tags("brake pedal", "刹车踏板", "brake", "foot brake", "制动踏板"), [arm, pad, ...grips], {
    fill: (h) => h.union(h.band(arm, 2.75), h.sub(h.rrect(4.25, 8.75, 15.5, 11.5, 3.75), bands(h, grips, 1.25))),
    sec: (h) => h.rrect(5.5, 10, 13, 9, 2.5),
  });
}
{
  const pad = P.rect(8.5, 2.5, 7, 15.5, 2.5);
  const grips = [P.line(11, 5.5, 11, 15), P.line(13, 5.5, 13, 15)];
  const hinge = [P.line(12, 18, 12, 20), P.line(7.5, 21.5, 16.5, 21.5)];
  mk("accelerator-pedal", tags("accelerator pedal", "油门踏板", "gas pedal", "throttle pedal", "油门"), [pad, ...grips, ...hinge], {
    fill: (h) => h.union(h.sub(h.rrect(7.25, 1.25, 9.5, 18, 3.75), bands(h, grips, 1.25)), bands(h, hinge, 2.5)),
    sec: (h) => h.rrect(8.5, 2.5, 7, 15.5, 2.5),
  });
}
{
  const base = P.rect(2.5, 16, 10, 5.5, 1.5);
  const lever = rp([[6, 16], [17, 5.5], [19.5, 8], [9.5, 16]], 1.25);
  const button = P.dot(18.25, 6.75, 0.5);
  mk("handbrake", tags("handbrake", "手刹", "parking brake lever", "emergency brake", "驻车制动"), [base, lever, button], {
    fill: (h) => h.union(h.rrect(1.25, 14.75, 12.5, 8, 2.75), h.sub(h.union(h.area(lever), h.band(lever, 2.5)), h.disc(18.25, 6.75, 1))),
    sec: (h) => h.area(lever),
  });
}

// ---------- assistance: cruise control, adaptive cruise, lane keeping ----------
{
  const dial = P.d("M4 15a8 8 0 0 1 16 0");
  const needle = P.line(12, 15, 15.5, 10.5);
  const arrow = [P.line(6, 20, 17, 20), arrowHead(18, 20, "right", 2)];
  lineDef("cruise-control", "定速巡航", ["cruise", "speed control", "巡航"], [dial, needle, P.dot(12, 15, 0.5), ...arrow], (h) => h.areaD("M4 15a8 8 0 0 1 16 0Z"));
}
{
  const car = [P.d("M6 21v-3l1.25-3.25a1.5 1.5 0 0 1 1.4-1h6.7a1.5 1.5 0 0 1 1.4 1L18 18v3"), P.line(6, 18, 18, 18)];
  const gaps = [P.line(8, 10, 16, 10), P.line(9, 6.5, 15, 6.5), P.line(10, 3, 14, 3)];
  lineDef("adaptive-cruise-control", "自适应巡航", ["ACC", "adaptive cruise", "distance control", "跟车巡航"], [...car, ...gaps], (h) => h.areaD("M6 21v-3l1.25-3.25a1.5 1.5 0 0 1 1.4-1h6.7a1.5 1.5 0 0 1 1.4 1L18 18v3Z"));
}
{
  const lanes = [P.line(3, 21.5, 7.5, 2.5), P.line(21, 21.5, 16.5, 2.5)];
  const car = [P.d("M8.5 21v-2.5l1-2.5a1.25 1.25 0 0 1 1.15-.75h2.7a1.25 1.25 0 0 1 1.15.75l1 2.5V21"), P.line(8.5, 18.5, 15.5, 18.5)];
  lineDef("lane-keep-assist", "车道保持", ["lane keeping", "LKA", "lane departure", "车道偏离"], [...lanes, ...car, P.line(12, 5, 12, 7.5), P.line(12, 10.5, 12, 13)], (h) => h.areaD("M3 21.5 7.5 2.5h9l4.5 19Z"));
}

// ---------- start / ignition ----------
{
  const ring = P.circle(12, 12, 9.5);
  const power = [P.d("M8.5 8.75a5 5 0 1 0 7 0"), P.line(12, 6.5, 12, 12)];
  mk("start-stop-button", tags("start stop button", "一键启动", "engine start", "push start", "启动按钮"), [ring, ...power], {
    fill: (h) => h.sub(h.disc(12, 12, 10.75), bands(h, power, 2)),
    sec: (h) => h.disc(12, 12, 9.5),
  });
}
{
  const slot = P.circle(12, 12, 9.5);
  const bow = P.circle(8.5, 12, 2.5);
  const blade = P.d("M11 12h6.5l1.5 1.5M15 12v2");
  const turn = [P.d("M14.5 5a7.5 7.5 0 0 1 4.25 3.25"), P.poly([[16.25, 8.75], [18.75, 8.25], [18.75, 5.75]])];
  lineDef("ignition", "点火", ["ignition key", "key switch", "启动钥匙"], [slot, bow, blade, ...turn], (h) => h.disc(12, 12, 9.5));
}

// ---------- lights ----------
const LAMP = P.d("M13.5 5.5c4 0 7 2.75 7 6.5s-3 6.5-7 6.5Z");
const lampDef = (name, zh, extraTags, beams) =>
  mk(name, tags(name, zh, ...extraTags), [LAMP, ...beams], {
    fill: (h) => h.union(h.union(h.area(LAMP), h.band(LAMP, 2.5)), bands(h, beams, 2.5)),
    sec: (h) => h.area(LAMP),
  });
lampDef("high-beam", "远光灯", ["main beam", "full beam", "远光"], [P.line(3, 7.5, 10, 7.5), P.line(3, 10.5, 10, 10.5), P.line(3, 13.5, 10, 13.5), P.line(3, 16.5, 10, 16.5)]);
lampDef("low-beam", "近光灯", ["dipped beam", "headlights", "近光"], [P.line(3.5, 9.5, 10, 7.5), P.line(3.5, 12.5, 10, 10.5), P.line(3.5, 15.5, 10, 13.5), P.line(3.5, 18.5, 10, 16.5)]);
lampDef("fog-light", "雾灯", ["fog lamp", "front fog light", "前雾灯"], [P.line(3, 8.5, 9.5, 7.5), P.line(3, 12.5, 9.5, 11.5), P.line(3, 16.5, 9.5, 15.5), P.d("M6.5 5c-1 2.5 1 4.5 0 7s1 4.5 0 7")]);
{
  const arrows = [rp([[2.5, 12], [7.5, 7], [7.5, 10], [10, 10], [10, 14], [7.5, 14], [7.5, 17]], 0.5), rp([[21.5, 12], [16.5, 7], [16.5, 10], [14, 10], [14, 14], [16.5, 14], [16.5, 17]], 0.5)];
  mk("turn-signal", tags("turn signal", "转向灯", "indicator", "blinker", "方向灯"), arrows, {
    fill: (h) => h.union(arrows.map((a) => h.union(h.area(a), h.band(a, 2.5)))),
    sec: (h) => h.union(arrows.map((a) => h.area(a))),
  });
}
{
  const outer = rp([[12, 3], [21.5, 19.5], [2.5, 19.5]], 1.5);
  const inner = rp([[12, 9.5], [16, 16.5], [8, 16.5]], 0.75);
  mk("hazard-lights", tags("hazard lights", "双闪", "hazard warning", "emergency flashers", "危险报警灯"), [outer, inner], {
    fill: (h) => h.sub(h.union(h.area(outer), h.band(outer, 2.5)), h.band(inner, 1.75)),
    sec: (h) => h.area(outer),
  });
}

// ---------- glass: wiper and defrosters ----------
const SCREEN = P.d("M3 18c0-6.5 4-10.5 9-10.5S21 11.5 21 18Z");
lineDef("windshield-wiper", "雨刷", ["wiper", "windscreen wiper", "雨刮"], [SCREEN, P.line(12, 18, 6.5, 11), P.dot(12, 18, 0.6)], (h) => h.area(SCREEN));
{
  const waves = [P.d("M8.5 16c-1-1.25 1-2.25 0-3.5"), P.d("M12 16c-1-1.25 1-2.25 0-3.5"), P.d("M15.5 16c-1-1.25 1-2.25 0-3.5")];
  lineDef("front-defrost", "前窗除雾", ["windshield defrost", "front demister", "前挡除霜"], [SCREEN, ...waves], (h) => h.area(SCREEN));
  const rear = P.rect(3, 6, 18, 12, 2.5);
  const rearWaves = [P.d("M8.5 15c-1-1.25 1-2.25 0-3.5s1-2.25 0-3"), P.d("M12 15c-1-1.25 1-2.25 0-3.5s1-2.25 0-3"), P.d("M15.5 15c-1-1.25 1-2.25 0-3.5s1-2.25 0-3")];
  lineDef("rear-defrost", "后窗除雾", ["rear demister", "rear window heater", "后挡除霜"], [rear, ...rearWaves], (h) => h.rrect(3, 6, 18, 12, 2.5));
}
{
  const drop = P.d("M12 10.25s-2.75 2.9-2.75 4.9a2.75 2.75 0 0 0 5.5 0c0-2-2.75-4.9-2.75-4.9Z");
  mk("washer-fluid-low", tags("washer fluid low", "玻璃水不足", "windscreen washer", "washer fluid", "清洗液"), [SCREEN, drop], {
    fill: (h) => h.sub(h.union(h.area(SCREEN), h.band(SCREEN, 2.5)), h.band(drop, 1.5)),
    sec: (h) => h.area(SCREEN),
  });
}

// ---------- horn: steering wheel sounding ----------
{
  const wheel = P.circle(12, 12, 6.5);
  const hub = P.circle(12, 12, 2);
  const spokes = [P.line(5.5, 12, 10, 12), P.line(14, 12, 18.5, 12), P.line(12, 14, 12, 18.5)];
  const waves = [P.d("M3.5 8a7 7 0 0 0 0 8"), P.d("M20.5 8a7 7 0 0 1 0 8")];
  lineDef("horn", "喇叭", ["car horn", "honk", "鸣笛"], [wheel, hub, ...spokes, ...waves], (h) => h.disc(12, 12, 6.5));
}

// ---------- cabin comfort ----------
badge(look("vehicle"), [P.line(18, 14.5, 18, 21.5), P.line(15, 16.25, 21, 19.75), P.line(15, 19.75, 21, 16.25)], {
  name: "car-climate",
  tags: tags("car climate", "车内空调", "car air conditioning", "climate control", "车载空调"),
});
{
  const seat = tfAll(look("car-seat").stroke, { s: 0.85, at: [3, 21.5] });
  const heat = [P.d("M17 12c-1-1.5 1-2.5 0-4s1-2.5 0-4"), P.d("M20.5 12c-1-1.5 1-2.5 0-4s1-2.5 0-4")];
  mk("seat-heater", tags("seat heater", "座椅加热", "heated seat", "seat warmer", "加热座椅"), [...seat, ...heat], {
    fill: (h) => h.union(h.scaled(look("car-seat").fill(h), 0.85, h.pt(3, 21.5)), bands(h, heat, 2.5)),
    sec: (h) => h.scaled(look("car-seat").secondary(h), 0.85, h.pt(3, 21.5)),
  });
}
{
  const mirror = rp([[3, 6], [16, 4.5], [18.5, 7], [18, 15], [4.5, 16], [2.5, 13.5]], 2);
  const stalk = P.line(18, 12, 21.5, 14);
  const arrows = [P.line(10.5, 7.75, 10.5, 12.75), arrowHead(10.5, 7.5, "up", 1.25), arrowHead(10.5, 13, "down", 1.25), P.line(8, 10.25, 13, 10.25), arrowHead(7.75, 10.25, "left", 1.25), arrowHead(13.25, 10.25, "right", 1.25)];
  mk("mirror-adjust", tags("mirror adjust", "后视镜调节", "side mirror", "wing mirror", "调节后视镜"), [mirror, stalk, ...arrows], {
    fill: (h) => h.union(h.sub(h.union(h.area(mirror), h.band(mirror, 2.5)), bands(h, arrows, 1.25)), h.band(stalk, 2.5)),
    sec: (h) => h.area(mirror),
  });
}
badge(look("car-door"), "lock", { name: "car-child-lock", tags: tags("car child lock", "儿童锁", "child safety lock", "rear door lock", "车门儿童锁") });

// ======================================================================
// 20. Vehicle status (ISO-style dashboard lamps)
// ======================================================================
alias("engine", "check-engine");
alias("oiler", "oil-pressure");
alias("fuel", "low-fuel");
alias("car-trunk", "trunk-open");
alias("traction-control", "stability-control");

/** Parenthesised-circle lamp: brake, parking brake, ABS. */
const PAREN = [P.circle(12, 12, 6), P.d("M4.25 6.5a9.5 9.5 0 0 0 0 11"), P.d("M19.75 6.5a9.5 9.5 0 0 1 0 11")];
const parenLamp = (name, zh, extraTags, glyph) =>
  mk(name, tags(name, zh, ...extraTags), [...PAREN, ...glyph], {
    fill: (h) => h.union(h.sub(h.disc(12, 12, 7.25), bands(h, glyph, 1.5)), bands(h, PAREN.slice(1), 2.5)),
    sec: (h) => h.disc(12, 12, 6),
  });
parenLamp("brake-warning", "制动故障", ["brake system warning", "brake light", "刹车故障"], [P.line(12, 9, 12, 12.75), P.dot(12, 15, 0.35)]);
parenLamp("parking-brake-on", "手刹已拉起", ["parking brake", "handbrake on", "驻车制动"], [P.d("M10.5 15.5v-7h2a2 2 0 0 1 0 4h-2")]);
parenLamp("abs-warning", "ABS 故障", ["anti-lock brakes", "ABS light", "防抱死故障"], [
  P.d("M7.75 14.5 9 9.5l1.25 5M8.25 13h1.5"),
  P.d("M11.25 14.5v-5h1a1.25 1.25 0 0 1 0 2.5h-1 1.25a1.25 1.25 0 0 1 0 2.5Z"),
  P.d("M16.25 10a1.2 1.2 0 0 0-2 .6c0 1.4 2.25 1 2.25 2.5a1.2 1.2 0 0 1-2.1.75"),
]);

{
  const box = P.rect(2.5, 8, 19, 12, 2);
  const posts = [P.rect(5, 5, 3.5, 3, 0.75), P.rect(15.5, 5, 3.5, 3, 0.75)];
  const signs = [P.line(5.25, 14, 8.75, 14), P.line(7, 12.25, 7, 15.75), P.line(15.25, 14, 18.75, 14)];
  mk("battery-warning", tags("battery warning", "蓄电池警告", "charging system fault", "car battery", "电瓶故障"), [box, ...posts, ...signs], {
    fill: (h) => h.union(h.sub(h.rrect(1.25, 6.75, 21.5, 14.5, 3.25), bands(h, signs, 1.5)), posts.map((p) => h.rrect(p.x - 1, p.y - 1, p.w + 2, p.h + 1.5, 1.25))),
    sec: (h) => h.rrect(2.5, 8, 19, 12, 2),
  });
}
alias("battery-warning", "car-battery");
{
  const stem = P.d("M10 12V4.5a2 2 0 1 1 4 0V12");
  const bulb = P.circle(12, 14.5, 2.75);
  const ticks = [P.line(14, 6, 16.5, 6), P.line(14, 9, 16.5, 9)];
  const wave = P.d("M2.5 20.5q2.4-1.5 4.75 0t4.75 0 4.75 0 4.75 0");
  mk("coolant-temperature", tags("coolant temperature", "冷却液温度", "engine temperature", "overheating", "水温"), [stem, bulb, ...ticks, wave], {
    fill: (h) => h.union(h.band(stem, 2.5), h.disc(12, 14.5, 4), bands(h, [...ticks, wave], 2.5)),
    sec: (h) => h.disc(12, 14.5, 2.75),
  });
}
{
  const tire = P.d("M7 4.5C4.5 6.5 3.5 9 3.5 12s1 5.5 3.5 7.5h10c2.5-2 3.5-4.5 3.5-7.5S19.5 6.5 17 4.5");
  const treads = [P.line(8.5, 19.5, 8.5, 21.5), P.line(12, 19.5, 12, 21.5), P.line(15.5, 19.5, 15.5, 21.5)];
  const mark = [P.line(12, 7.5, 12, 12.5), P.dot(12, 15.5, 0.35)];
  lineDef("tire-pressure", "胎压", ["TPMS", "low tire pressure", "tyre pressure", "胎压监测"], [tire, ...treads, ...mark], (h) => h.areaD("M7 4.5C4.5 6.5 3.5 9 3.5 12s1 5.5 3.5 7.5h10c2.5-2 3.5-4.5 3.5-7.5S19.5 6.5 17 4.5Z"));
}

// ---------- occupant lamps: seat belt, airbag ----------
const OCCUPANT = [P.circle(8.5, 5, 2), P.d("M8.75 8l1 7h5.25l1.5 6"), P.line(5.75, 8, 5.75, 15.5)];
lineDef("seat-belt-reminder", "安全带提醒", ["fasten seat belt", "seatbelt warning", "未系安全带"], [...OCCUPANT, P.line(6.5, 9, 13, 14.5)], (h) => h.disc(8.5, 5, 2));
lineDef("airbag-warning", "安全气囊故障", ["airbag light", "SRS warning", "气囊警告"], [...OCCUPANT, P.circle(16.5, 8.5, 3.5)], (h) => h.disc(16.5, 8.5, 3.5));

// ---------- open panels: door (top view), hood (side) ----------
{
  const body = P.rect(8, 2.5, 8, 19, 3.5);
  const glass = [P.line(9.5, 7, 14.5, 7), P.line(9.5, 17, 14.5, 17)];
  const keep = H.rrect(7, 9.5, 2, 5, 0);
  const shown = clipPrims([body], keep);
  keep.remove();
  const door = P.line(8, 9.5, 3, 13);
  lineDef("car-door-open", "车门未关", ["door ajar", "open door warning", "门未关"], [...shown, ...glass, door], (h) => h.rrect(8, 2.5, 8, 19, 3.5));
}
{
  const wheels = [[7, 16.5, 2.25], [15.5, 16.5, 2.25]];
  const body = P.d("M18.5 11.5V15.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V11.25L3.75 7.6a1 1 0 0 1 .9-.6H11l2.75 4.25");
  const arches = H.union(wheels.map(([x, y, r]) => H.disc(x, y, r + 1)));
  const bodyStroke = clipPrims([body], arches);
  arches.remove();
  const lid = rp([[13.75, 11.25], [15.25, 4.5], [18.25, 5], [17.5, 11.25]], 0.75);
  const belt = P.line(2, 11.25, 13.75, 11.25);
  mk("hood-open", tags("hood open", "引擎盖未关", "bonnet open", "hood ajar", "机盖未关"), [...bodyStroke, lid, belt, ...wheels.map(([x, y, r]) => P.circle(x, y, r))], {
    fill: (h) =>
      h.union(
        h.sub(h.union(h.areaD("M18.5 11.5V15.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V11.25L3.75 7.6a1 1 0 0 1 .9-.6H11l2.75 4.25Z"), h.band(body, 2.5)), wheels.map(([x, y, r]) => h.disc(x, y, r + 1.15)), h.sub(h.areaD("M2.75 11.25 4.25 8H10.75l2 3.25Z"), h.band(belt, 2.5))),
        wheels.map(([x, y, r]) => h.disc(x, y, r + 0.85)),
        h.union(h.area(lid), h.band(lid, 2.5)),
      ),
    sec: (h) => h.sub(h.areaD("M18.5 11.5V15.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V11.25L3.75 7.6a1 1 0 0 1 .9-.6H11l2.75 4.25Z"), wheels.map(([x, y, r]) => h.disc(x, y, r + 1))),
  });
}

// ---------- gauges and counters ----------
{
  const dial = P.d("M3.5 15a8.5 8.5 0 0 1 17 0");
  const ends = [P.line(3.5, 15, 5.5, 15), P.line(18.5, 15, 20.5, 15)];
  const needle = P.line(12, 15, 8, 9.5);
  const pump = [P.rect(9.75, 17.5, 3.5, 4, 0.75), P.d("M13.25 18.5h.75v2.5")];
  lineDef("fuel-level", "油量", ["fuel gauge", "tank level", "油表"], [dial, ...ends, needle, P.dot(12, 15, 0.5), ...pump], (h) => h.areaD("M3.5 15a8.5 8.5 0 0 1 17 0Z"));
}
{
  const dial = P.d("M3 14a9 9 0 0 1 18 0");
  const counter = P.rect(6, 14, 12, 5.5, 1.25);
  const cells = [P.line(9, 14, 9, 19.5), P.line(12, 14, 12, 19.5), P.line(15, 14, 15, 19.5)];
  const needle = P.line(12, 11, 15.5, 7.5);
  mk("odometer", tags("odometer", "里程表", "mileage", "total distance", "总里程"), [dial, counter, ...cells, needle], {
    fill: (h) => h.union(h.band(dial, 2.5), h.band(needle, 2.5), h.sub(h.rrect(4.75, 12.75, 14.5, 8, 2.25), bands(h, cells, 1.25))),
    sec: (h) => h.areaD("M3 14a9 9 0 0 1 18 0Z"),
  });
  const box = P.rect(3, 13.5, 18, 7, 1.75);
  const boxCells = [P.line(7.5, 13.5, 7.5, 20.5), P.line(12, 13.5, 12, 20.5), P.line(16.5, 13.5, 16.5, 20.5)];
  const route = [P.d("M5 10.5s-2.5-2.2-2.5-4a2.5 2.5 0 0 1 5 0c0 1.8-2.5 4-2.5 4Z"), P.dot(9.5, 7, 0.35), P.dot(12, 7, 0.35), P.dot(14.5, 7, 0.35), P.d("M17 10.5V3.5h3.5l-1 1.25 1 1.25H17")];
  mk("trip-meter", tags("trip meter", "小计里程", "trip odometer", "trip distance", "单程里程"), [box, ...boxCells, ...route], {
    fill: (h) => h.union(h.sub(h.rrect(1.75, 12.25, 20.5, 9.5, 3), bands(h, boxCells, 1.25)), h.union(h.areaD("M5 10.5s-2.5-2.2-2.5-4a2.5 2.5 0 0 1 5 0c0 1.8-2.5 4-2.5 4Z"), h.band(route[0], 2.5)), bands(h, route.slice(1), 2.5)),
    sec: (h) => h.rrect(3, 13.5, 18, 7, 1.75),
  });
}
badge(look("maintenance"), "clock", { name: "service-due", tags: tags("service due", "保养到期", "maintenance reminder", "service reminder", "保养提醒") });
{
  const car = [P.d("M6 13.5v-2l1.25-3.25a1.5 1.5 0 0 1 1.4-1h6.7a1.5 1.5 0 0 1 1.4 1L18 11.5v2"), P.rect(4.5, 11.5, 15, 4, 1.25)];
  const skids = [P.d("M7.5 21.5c-1.5-1.5 1.5-2 0-3.5"), P.d("M16.5 21.5c-1.5-1.5 1.5-2 0-3.5")];
  lineDef("traction-control", "牵引力控制", ["TCS", "ESC", "stability control", "electronic stability", "车身稳定"], [...car, ...skids], (h) => h.rrect(4.5, 11.5, 15, 4, 1.25));
}

module.exports = { defs, aliases };
