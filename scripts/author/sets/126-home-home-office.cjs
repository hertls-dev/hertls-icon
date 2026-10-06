// Set 126: Home — Home Office, Reading & Study, Home Fitness, Balcony & Outdoor Living,
// Garden & Plants, Repair & Tools (home-icon-library §28–§33).
// People share one pictogram (round head r1.75 + 2px limbs); synonyms and look-alikes are
// aliases, of one drawing here or of an existing catalog icon.
const kit = require("../home-kit.cjs")();

const { P, H, mk, rp, ell, ellD, T, tfAll, primD, head, water, badge, alias, look, bands, defs, aliases } = kit;

/** Arc path data on a circle, angles in degrees (0 = +x, clockwise on screen). */
const arcD = (cx, cy, r, a0, a1) => {
  const pt = (a) => [+(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(2), +(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(2)];
  const [x0, y0] = pt(a0);
  const [x1, y1] = pt(a1);
  return `M${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};
const arc = (...a) => P.d(arcD(...a));
/** Wi-Fi arcs above (cx, cy): the "smart" mark. */
const wifi = (cx, cy, r = 3) => [arc(cx, cy, r, 225, 315), arc(cx, cy, r * 1.8, 225, 315)];

// =====================================================================
// §28 Home Office
// =====================================================================
const desk = (() => {
  const top = P.rect(2.5, 7, 19, 2.5, 1);
  const leg = P.line(4.5, 9.5, 4.5, 20.5);
  const unit = P.rect(13, 9.5, 7, 11, 1);
  const drawers = [P.line(13.5, 13.25, 19.5, 13.25), P.line(13.5, 16.75, 19.5, 16.75)];
  return mk("desk", ["desk", "work desk", "table", "书桌", "办公桌", "桌子"], [top, leg, unit, ...drawers], {
    solid: [top, unit],
    knock: drawers,
  });
})();
{
  const top = P.rect(2.5, 12, 19, 2.5, 1);
  const legs = [P.line(4.5, 14.5, 4.5, 21), P.line(19.5, 14.5, 19.5, 21)];
  const screen = P.rect(7, 2.5, 10, 6.5, 1);
  const stand = P.line(12, 9, 12, 12);
  mk("office-desk", ["office desk", "workstation", "computer desk", "办公桌", "电脑桌", "工位"], [top, ...legs, screen, stand], {
    solid: [top, screen],
  });
}
{
  const top = P.rect(6, 5.5, 15.5, 2.5, 1);
  const column = P.rect(12.25, 8, 3, 11.5, 1);
  const feet = P.line(8.5, 20.5, 19, 20.5);
  const arrows = [P.line(3.5, 9, 3.5, 19), P.poly([[2, 10.5], [3.5, 9], [5, 10.5]]), P.poly([[2, 17.5], [3.5, 19], [5, 17.5]])];
  mk("standing-desk", ["standing desk", "sit stand desk", "height adjustable desk", "升降桌", "站立办公桌", "电动升降桌"], [top, column, feet, ...arrows], {
    solid: [top, column],
  });
}
const chairBase = () => [P.line(12, 15, 12, 18.25), P.poly([[6.5, 21], [12, 18.25], [17.5, 21]])];
const officeChair = (() => {
  const back = P.rect(7.5, 2.5, 7, 9.5, 2);
  const seat = P.rect(6, 12.5, 12, 2.5, 1.25);
  const arm = P.poly([[16.5, 12.5], [16.5, 10], [19, 10]]);
  return mk("office-chair", ["office chair", "swivel chair", "desk chair", "办公椅", "转椅", "电脑椅"], [back, seat, arm, ...chairBase()], {
    solid: [back, seat],
  });
})();
alias("office-chair", "desk-chair");
{
  const headrest = P.rect(8, 2, 5, 2.25, 1.1);
  const neck = P.line(10.5, 4.25, 10.5, 5.5);
  const back = P.d("M8.25 5.75h4.5a1.5 1.5 0 0 1 1.5 1.65c-.2 1.85-1.1 2.35-1.1 4.6H8.85c0-2.25-.9-2.75-1.1-4.6a1.5 1.5 0 0 1 .5-1.65Z");
  const seat = P.rect(6, 12.5, 12, 2.5, 1.25);
  const arm = P.poly([[16.5, 12.5], [16.5, 10], [19, 10]]);
  mk("ergonomic-chair", ["ergonomic chair", "lumbar support", "headrest chair", "人体工学椅", "护腰椅", "工学椅"], [headrest, neck, back, seat, arm, ...chairBase()], {
    solid: [headrest, back, seat],
  });
}
{
  const screen = P.rect(2.5, 3.5, 13, 9.5, 1.5);
  const stand = [P.line(9, 13, 9, 16.75), P.line(6, 17.25, 12, 17.25)];
  const tower = P.rect(17.5, 6, 4, 15, 1);
  const leds = [P.line(19.5, 9, 19.5, 9.01), P.line(18.75, 12, 20.25, 12)];
  mk("desktop-computer", ["desktop computer", "pc", "tower", "台式电脑", "台式机", "电脑主机"], [screen, ...stand, tower, ...leds], {
    solid: [screen, tower],
    knock: leds,
  });
}
{
  const tray = (y) => rp([[3, y], [7, y], [8, y + 2], [16, y + 2], [17, y], [21, y], [21, y + 4.5], [3, y + 4.5]], 0.75);
  const trays = [tray(8), tray(15.5)];
  const sheet = P.poly([[6, 8], [6, 3.5], [18, 3.5], [18, 8]]);
  mk("document-tray", ["document tray", "paper tray", "in tray", "文件盘", "文件托盘", "文件架"], [sheet, ...trays], { solid: trays });
}
{
  const cab = P.rect(5, 2.5, 14, 19, 1.5);
  const splits = [P.line(5.5, 9, 18.5, 9), P.line(5.5, 15.25, 18.5, 15.25)];
  const handles = [P.line(10.5, 5.75, 13.5, 5.75), P.line(10.5, 12, 13.5, 12), P.line(10.5, 18.25, 13.5, 18.25)];
  mk("file-cabinet", ["file cabinet", "filing cabinet", "drawers", "文件柜", "档案柜", "资料柜"], [cab, ...splits, ...handles], {
    solid: [cab],
    knock: [...splits, ...handles],
  });
}
/** Upright pencil (rotate it with tfAll): body, cone, eraser line, lead. */
const pencilParts = () => [P.rect(10, 2.5, 4, 13.5, 0.75), P.poly([[10, 16], [12, 21.5], [14, 16]], true), P.line(10.5, 5.5, 13.5, 5.5)];
/** Ruler body and its ticks, laid along x. */
const rulerParts = () => [P.rect(2.5, 9, 19, 6, 1), ...[5.5, 8.5, 11.5, 14.5, 17.5].map((x, i) => P.line(x, 9.5, x, i % 2 ? 11.5 : 12.5))];
{
  const rul = [P.rect(3, 2.5, 5.5, 19, 1), ...[5.5, 9, 12.5, 16].map((y, i) => P.line(3.5, y, i % 2 ? 5 : 6, y))];
  const pencil = tfAll(pencilParts(), { s: 0.82, at: [12, 2.5], dx: 1 });
  const eraser = P.rect(16.75, 15, 4.5, 6.5, 1);
  mk("stationery", ["stationery", "pencil", "ruler", "文具", "办公文具", "学习用品"], [...rul, ...pencil, eraser], {
    solid: [rul[0], pencil[0], eraser],
    knock: [...rul.slice(1), pencil[2]],
  });
}
{
  const cup = rp([[6, 11.5], [18, 11.5], [17, 21], [7, 21]], 1);
  const pens = [P.line(9, 11.5, 7, 3.5), P.line(12, 11.5, 12, 2.75), P.line(15, 11.5, 17.5, 4.25)];
  mk("pen-holder", ["pen holder", "pencil cup", "pen pot", "笔筒", "笔架", "收纳笔筒"], [...pens, cup], { solid: [cup] });
}
{
  const face = rp([[5, 7], [19, 7], [21, 20.5], [3, 20.5]], 1);
  const rings = [P.line(8.5, 3.5, 8.5, 8), P.line(15.5, 3.5, 15.5, 8)];
  const header = P.line(5, 11, 19.25, 11);
  const day = [P.line(10.5, 14.5, 13.5, 14.5), P.line(9.5, 17.5, 14.5, 17.5)];
  mk("calendar-desk", ["desk calendar", "table calendar", "flip calendar", "台历", "桌面日历", "日历"], [face, ...rings, header, ...day], {
    solid: [face],
    knock: [header, ...day],
  });
}
{
  const frame = P.rect(2.5, 4, 19, 14.5, 1.5);
  const notes = [P.rect(5.25, 7, 5, 4.5, 0.5), P.rect(12.75, 6.75, 6, 4.25, 0.5), P.rect(9, 13, 6, 3, 0.5)];
  const legs = [P.line(6, 18.5, 4.5, 21.5), P.line(18, 18.5, 19.5, 21.5)];
  mk("corkboard", ["corkboard", "pin board", "notice board", "软木板", "留言板", "便签板"], [frame, ...notes, ...legs], {
    solid: notes,
    sec: (h) => h.area(frame),
  });
}
{
  const plat = rp([[3, 14.5], [21, 9.5], [21, 12.75], [3, 17.75]], 1);
  const legs = [P.line(6, 16.75, 5, 21), P.line(18, 11.5, 19, 21)];
  const floor = P.line(2.5, 21.25, 21.5, 21.25);
  mk("footrest", ["footrest", "foot rest", "foot stool", "脚踏", "搁脚凳", "脚托"], [plat, ...legs, floor], { solid: [plat] });
}
{
  const screen = P.rect(5, 3, 14, 9, 1.25);
  const base = P.line(3, 13.5, 21, 13.5);
  const stand = [P.line(7.5, 13.5, 9.5, 20.75), P.line(16.5, 13.5, 14.5, 20.75), P.line(6.5, 21, 17.5, 21)];
  mk("laptop-stand", ["laptop stand", "notebook riser", "laptop riser", "笔记本支架", "电脑支架", "散热支架"], [screen, base, ...stand], {
    solid: [screen],
  });
}
{
  const screen = P.rect(10, 3, 11.5, 8, 1.25);
  const arm = P.poly([[15.75, 11], [10, 14.5], [5, 11.5], [5, 18.5]]);
  const joints = [P.circle(10, 14.5, 1), P.circle(5, 11.5, 1)];
  const desk1 = P.line(2, 18.5, 22, 18.5);
  const clamp = P.poly([[3.5, 18.5], [3.5, 21.5], [6.5, 21.5]]);
  mk("monitor-arm", ["monitor arm", "monitor mount", "screen arm", "显示器支架", "显示器臂", "屏幕支架"], [screen, arm, ...joints, desk1, clamp], {
    solid: [screen, ...joints],
  });
}
alias("headset", "headset-office");
alias("microphone", "microphone-office");
alias("shelf", "bookshelf-office");
{
  const cables = [P.d("M8 2.5v5c0 3-1.5 4-1.5 7v7"), P.line(12, 2.5, 12, 21.5), P.d("M16 2.5v5c0 3 1.5 4 1.5 7v7")];
  const bands1 = [P.rect(6, 6.5, 12, 3, 1), P.rect(6, 14.5, 12, 3, 1)];
  mk("cable-management", ["cable management", "cable organizer", "wire tidy", "理线", "理线器", "线缆收纳"], [...cables, ...bands1], {
    solid: bands1,
  });
}

// =====================================================================
// §29 Reading & Study
// =====================================================================
const BOOK_OPEN = "M3 14.25c3-1.5 6-1.5 9 0 3-1.5 6-1.5 9 0v6.5c-3-1.5-6-1.5-9 0-3-1.5-6-1.5-9 0Z";
{
  const h0 = head(12, 4.75);
  const shoulders = P.d("M7.5 11.5a4.5 3.5 0 0 1 9 0");
  const book = P.d(BOOK_OPEN);
  const spine = P.line(12, 14.75, 12, 20.25);
  mk("reading", ["reading", "read a book", "reader", "阅读", "看书", "读书"], [h0, shoulders, book, spine], {
    solid: [h0, book],
    knock: [spine],
    sec: (h) => h.area(book),
  });
}
{
  const back = P.rect(4.5, 5, 9.5, 9.5, 2);
  const arms = [P.rect(2.5, 10.5, 3.5, 8, 1.5), P.rect(12.5, 10.5, 3.5, 8, 1.5)];
  const seat = P.line(6, 15, 12.5, 15);
  const legs = [P.line(4.25, 18.5, 4.25, 21), P.line(14.25, 18.5, 14.25, 21)];
  const pole = P.line(20, 6.5, 20, 21);
  const shade = rp([[17.5, 6.5], [22, 6.5], [21, 2.5], [18.5, 2.5]], 0.5);
  const base = P.line(18, 21, 22, 21);
  mk("reading-chair", ["reading chair", "armchair", "reading nook", "阅读椅", "单人沙发", "阅读角"], [back, ...arms, seat, ...legs, pole, shade, base], {
    solid: [back, ...arms, shade],
  });
}
{
  const cover = P.rect(5, 2.5, 13.5, 19, 1.5);
  const spine = P.line(8, 3, 8, 21);
  const strap = P.line(15.25, 3, 15.25, 21);
  mk("journal", ["journal", "diary", "notebook", "手账", "日记本", "笔记本"], [cover, spine, strap], { solid: [cover], knock: [spine, strap] });
}
{
  const parts = tfAll([P.rect(10.5, 2.5, 3, 13.5, 1.5), P.poly([[10.5, 16], [12, 21], [13.5, 16]], true), P.line(13.75, 4, 13.75, 9), P.line(10.75, 13, 13.25, 13)], { r: 45 });
  mk("pen", ["pen", "ballpoint", "write", "笔", "圆珠笔", "签字笔"], parts, { solid: [parts[0]], knock: [parts[3]] });
}
{
  const parts = tfAll(pencilParts(), { r: 45 });
  mk("pencil", ["pencil", "draw", "sketch", "铅笔", "绘图", "书写"], parts, { solid: [parts[0]], knock: [parts[2]] });
}
const ruler = (() => {
  const parts = tfAll(rulerParts(), { r: -45 });
  return mk("ruler", ["ruler", "measure", "straightedge", "尺子", "直尺", "刻度尺"], parts, { solid: [parts[0]], knock: parts.slice(1) });
})();
alias("ruler", "ruler-tool");
{
  const back = P.poly([[8.5, 3.5], [8.5, 2.5], [20, 2.5], [20, 17.5], [19, 17.5]]);
  const front = P.rect(4, 6, 13, 15.5, 1);
  const lines = [P.line(7, 10.5, 14, 10.5), P.line(7, 14, 14, 14), P.line(7, 17.5, 11.5, 17.5)];
  mk("paper", ["paper", "sheets", "paper stack", "纸张", "纸", "白纸"], [back, front, ...lines], { solid: [front], knock: lines });
}
alias("folder", "folder-study");
alias("backpack", "school-bag");
{
  const body = P.rect(5, 2.5, 14, 19, 2);
  const display = P.rect(7.75, 5.25, 8.5, 3.5, 0.75);
  const keys = [];
  for (const y of [12, 15, 18]) for (const x of [9, 12, 15]) keys.push(P.dot(x, y, 0.6));
  mk("calculator", ["calculator", "calculate", "math", "计算器", "计算", "算术"], [body, display, ...keys], {
    fill: (h) => h.sub(h.area(body), h.band(display, 1.5), h.union(keys.map((k) => h.disc(k.x, k.y, 1.1)))),
    sec: (h) => h.area(body),
  });
}
{
  const globe = P.circle(11.5, 9.5, 6.5);
  const lines = [P.line(5.5, 9.5, 17.5, 9.5), ell(11.5, 9.5, 2.75, 6.25)];
  const ring = P.d(arcD(11.5, 9.5, 9, -20, 150));
  const stem = P.line(12, 18.5, 12, 21);
  const base = P.line(8, 21.25, 16, 21.25);
  mk("globe-study", ["desk globe", "globe", "world", "地球仪", "地球", "地理"], [globe, ...lines, ring, stem, base], {
    solid: [globe],
    knock: lines,
  });
}
{
  const top = P.rect(2.5, 12.5, 19, 2.5, 1);
  const legs = [P.line(4.5, 15, 4.5, 21), P.line(19.5, 15, 19.5, 21)];
  const lamp = [P.poly([[15.5, 12.5], [13.5, 7.75], [16.5, 4.5]]), P.line(13.5, 12.5, 17.5, 12.5)];
  const shade = rp([[15.25, 3], [19.5, 5.75], [18, 7.5]], 0.5);
  const book = P.rect(5, 9.5, 5.5, 3, 0.5);
  mk("desk-study", ["study desk", "writing desk", "student desk", "书桌", "学习桌", "写字台"], [top, ...legs, ...lamp, shade, book], {
    solid: [top, shade, book],
  });
}
{
  const sheet = P.rect(4, 2.5, 12, 19, 1.5);
  const lines = [P.line(6.5, 7, 13.5, 7), P.line(6.5, 10.5, 13.5, 10.5), P.line(6.5, 14, 10, 14)];
  const pencil = tfAll(pencilParts(), { r: 45, s: 0.62, at: [12, 12], dx: 5, dy: 4.5 });
  mk("homework", ["homework", "assignment", "exercise book", "作业", "家庭作业", "功课"], [sheet, ...lines, ...pencil], {
    solid: [sheet, pencil[0]],
    knock: [...lines, pencil[2]],
    sep: pencil,
    sec: (h) => h.area(sheet),
  });
}
{
  const screen = P.rect(4, 4, 16, 11, 1.5);
  const base = P.d("M2 18.5h20l-.75 1.5a1 1 0 0 1-.9.5H3.65a1 1 0 0 1-.9-.5Z");
  const cap = P.poly([[7.5, 9], [12, 7], [16.5, 9], [12, 11]], true);
  const tassel = P.line(15, 9.75, 15, 12.25);
  mk("online-learning", ["online learning", "e-learning", "online class", "在线学习", "网课", "远程教育"], [screen, base, cap, tassel], {
    solid: [cap, base],
    sec: (h) => h.area(screen),
  });
}

// =====================================================================
// §30 Home Fitness
// =====================================================================
alias("fitness-center", "home-gym");
alias("treadmill-running", "treadmill");
alias("pilates-ball", "exercise-ball");
alias("boxing-bag", "punching-bag");
{
  const base = P.line(3.5, 21, 20.5, 21);
  const seat = P.line(5, 7.5, 9.5, 7.5);
  const post = P.poly([[7.5, 7.5], [9.5, 15], [6, 21]]);
  const wheel = P.circle(14.5, 16, 3.25);
  const bar = P.poly([[9.5, 15], [14.5, 16], [17.5, 21]]);
  const stem = P.poly([[16.25, 13.5], [17.75, 5.5], [20.5, 5.5]]);
  mk("exercise-bike", ["exercise bike", "stationary bike", "spin bike", "健身单车", "动感单车", "室内单车"], [base, seat, post, bar, stem, wheel], {
    solid: [wheel],
  });
}
{
  const base = P.line(3, 21, 21, 21);
  const post = P.line(16, 21, 16, 8.5);
  const handles = [P.line(16, 9, 12.5, 2.75), P.line(16, 9, 20, 3)];
  const arm = P.line(3.5, 17.5, 16, 12.5);
  const pad = P.line(4.5, 15.5, 9, 13.75);
  const wheel = P.circle(19.25, 17.5, 2);
  mk("elliptical", ["elliptical", "cross trainer", "elliptical machine", "椭圆机", "交叉训练机", "漫步机"], [base, post, ...handles, arm, pad, wheel], {
    solid: [wheel],
    w: 2.5,
  });
}
{
  const pad = P.rect(2.5, 9.5, 19, 3.5, 1.75);
  const legs = [P.line(6, 13, 6, 20), P.line(18, 13, 18, 20)];
  const feet = [P.line(3.5, 20.5, 8.5, 20.5), P.line(15.5, 20.5, 20.5, 20.5)];
  mk("bench-fitness", ["weight bench", "workout bench", "flat bench", "健身凳", "哑铃凳", "卧推凳"], [pad, ...legs, ...feet], { solid: [pad] });
}
{
  const frame = P.poly([[3.5, 21.5], [3.5, 3], [20.5, 3], [20.5, 21.5]]);
  const bar = P.line(2, 6.5, 22, 6.5);
  const h0 = head(12, 10.25);
  const body = [P.poly([[8.75, 6.5], [9.75, 12.5], [14.25, 12.5], [15.25, 6.5]]), P.line(12, 12.5, 12, 16.5), P.poly([[10, 21], [12, 16.5], [14, 21]])];
  mk("pull-up-bar", ["pull up bar", "chin up bar", "doorway bar", "单杠", "引体向上杆", "门框单杠"], [frame, bar, h0, ...body], {
    sep: [h0, ...body.slice(1)],
    sec: (h) => h.disc(12, 10.25, 1.75),
  });
}
{
  const mirror = P.rect(5.5, 2.5, 13, 19, 2);
  const h0 = head(12, 7);
  const body = [P.line(12, 9.25, 12, 13.75), P.poly([[9, 10], [12, 11.5], [15, 10]]), P.poly([[9.75, 18.5], [12, 13.75], [14.25, 18.5]])];
  mk("fitness-mirror", ["fitness mirror", "smart mirror", "workout mirror", "健身镜", "智能健身镜", "镜子"], [mirror, h0, ...body], {
    sec: (h) => h.area(mirror),
  });
}
{
  const plates = [P.rect(2.5, 12, 3, 8, 1), P.rect(18.5, 12, 3, 8, 1), P.rect(5.5, 13.5, 2, 5, 0.5), P.rect(16.5, 13.5, 2, 5, 0.5)];
  const barLine = P.line(7.5, 16, 16.5, 16);
  const waves = wifi(12, 10.5, 2.75);
  const dot = P.dot(12, 10, 0.75);
  mk("smart-fitness", ["smart fitness", "connected fitness", "smart gym", "智能健身", "智能器械", "联网健身"], [...plates, barLine, ...waves, dot], {
    solid: plates,
  });
}
{
  const roof = P.poly([[2.5, 11], [12, 3], [21.5, 11]]);
  const walls = [P.line(5, 9.25, 5, 21), P.line(19, 9.25, 19, 21)];
  const h0 = head(12, 9.75);
  const body = [P.line(12, 12, 12, 16), P.poly([[8.5, 10], [12, 13], [15.5, 10]]), P.poly([[9.5, 20.5], [12, 16], [14.5, 20.5]])];
  mk("workout-home", ["home workout", "work out at home", "indoor exercise", "居家锻炼", "在家健身", "室内运动"], [roof, ...walls, h0, ...body], {
    sep: [h0, ...body],
  });
}
{
  const h0 = head(8.5, 5);
  const body = [P.d("M9 7.25c1.25 3 2 6 2 9"), P.d("M9.25 8.25c2.5-3 6.75-4.25 10.25-3"), P.poly([[8, 20.5], [11, 16.25], [14.5, 20.5]])];
  const mat = P.line(3.5, 21.5, 20.5, 21.5);
  mk("stretch-home", ["home stretching", "stretch", "flexibility", "居家拉伸", "拉伸", "伸展"], [h0, ...body, mat], { solid: [h0], sep: [h0, ...body] });
}

// =====================================================================
// §31 Balcony & Outdoor Living
// =====================================================================
alias("camp-lamp", "lantern");
alias("camp-chair", "outdoor-chair");
alias("camp-table", "outdoor-table");
alias("bench", "garden-bench");
{
  const floor = P.poly([[2, 21.5], [5, 15.5], [19, 15.5], [22, 21.5]], true);
  const joints = [P.line(9.5, 15.5, 8.75, 21.5), P.line(14.5, 15.5, 15.25, 21.5), P.line(3.75, 18.5, 20.25, 18.5)];
  const canopy = P.d("M5 9a7 4.5 0 0 1 14 0Z");
  const pole = P.line(12, 9, 12, 15.5);
  mk("patio", ["patio", "terrace", "paved yard", "露台", "庭院", "平台"], [floor, ...joints, canopy, pole], {
    solid: [floor, canopy],
    knock: joints,
  });
}
{
  const boards = P.rect(2.5, 12, 14, 3, 0.5);
  const planks = [P.line(7, 12.5, 7, 14.5), P.line(12, 12.5, 12, 14.5)];
  const posts = [P.line(4, 12, 4, 5.5), P.line(9.5, 12, 9.5, 5.5), P.line(15, 12, 15, 5.5)];
  const rail = P.line(2.5, 5.5, 16.5, 5.5);
  const legs = [P.line(4.5, 15, 4.5, 21.5), P.line(14.5, 15, 14.5, 21.5)];
  const stairs = P.poly([[16.5, 12], [16.5, 15], [19, 15], [19, 18], [21.5, 18], [21.5, 21.5]]);
  mk("deck", ["deck", "wooden deck", "decking", "木平台", "露天平台", "木地台"], [boards, ...planks, ...posts, rail, ...legs, stairs], {
    solid: [boards],
    knock: planks,
  });
}
{
  const wall = P.line(3, 21.5, 3, 3);
  const canopy = P.line(3, 6, 21.5, 10);
  const post = P.line(19.5, 9.75, 19.5, 21.5);
  const floor = P.line(3, 21.5, 21.5, 21.5);
  const door = P.rect(6, 12.5, 5, 9, 1);
  mk("veranda", ["veranda", "porch", "covered porch", "门廊", "游廊", "外廊"], [wall, canopy, post, floor, door], {
    solid: [door],
    sec: (h) => h.areaD("M3 6 19.5 9.6V21.5H3Z"),
  });
}
{
  const top = P.rect(7, 9.5, 10, 2.5, 1);
  const ped = [P.line(12, 12, 12, 20.5), P.line(9.5, 20.75, 14.5, 20.75)];
  const chairL = [P.poly([[2.5, 7], [2.5, 21]]), P.poly([[2.5, 14.5], [6, 14.5], [6, 21]])];
  const chairR = [P.poly([[21.5, 7], [21.5, 21]]), P.poly([[21.5, 14.5], [18, 14.5], [18, 21]])];
  mk("patio-set", ["patio set", "garden furniture", "outdoor dining set", "户外桌椅", "庭院桌椅", "露台家具"], [top, ...ped, ...chairL, ...chairR], {
    solid: [top],
  });
}
const sunUmbrella = (() => {
  const canopy = P.d("M3 11a9 6.5 0 0 1 18 0c-1.5-1-3-1-4.5 0-1.5-1-3-1-4.5 0-1.5-1-3-1-4.5 0-1.5-1-3-1-4.5 0Z");
  const pole = P.line(12, 3, 12, 20);
  const base = P.line(8.5, 21, 15.5, 21);
  return mk("sun-umbrella", ["sun umbrella", "patio umbrella", "parasol", "遮阳伞", "太阳伞", "庭院伞"], [canopy, pole, base], { solid: [canopy] });
})();
alias("sun-umbrella", "parasol");
{
  const posts = [P.line(3, 4, 3, 21.5), P.line(21, 4, 21, 21.5)];
  const bed = P.d("M3 8.5c3 9 15 9 18 0c-3 5.5-15 5.5-18 0Z");
  mk("hammock", ["hammock", "relax", "swing bed", "吊床", "休闲吊床", "户外吊床"], [...posts, bed], { solid: [bed] });
}
{
  const hook = P.line(12, 2.5, 12, 5);
  const shell = P.d("M12 5c4.5 0 6.5 4 6.5 8.5S15.5 20 12 20s-6.5-2.5-6.5-6.5S7.5 5 12 5Z");
  const cushion = ell(12, 14.5, 3.5, 3);
  const stand = [P.line(12, 20, 12, 21.5), P.line(8.5, 21.5, 15.5, 21.5)];
  mk("swing-chair", ["swing chair", "egg chair", "hanging chair", "吊椅", "秋千椅", "蛋椅"], [hook, shell, cushion, ...stand], {
    solid: [cushion],
    sec: (h) => h.area(shell),
  });
}
{
  const base = P.rect(2.5, 13, 19, 5, 1);
  const backs = [P.rect(4, 7.5, 7.5, 5.5, 1.5), P.rect(12.5, 7.5, 7.5, 5.5, 1.5)];
  const legs = [P.line(4, 18, 4, 21), P.line(20, 18, 20, 21)];
  const slats = [P.line(9, 13.5, 9, 17.5), P.line(15, 13.5, 15, 17.5)];
  mk("outdoor-sofa", ["outdoor sofa", "patio sofa", "lounge", "户外沙发", "庭院沙发", "休闲沙发"], [base, ...backs, ...legs, ...slats], {
    solid: [base],
    knock: slats,
  });
}
{
  const counter = P.rect(2.5, 12, 19, 9.5, 1);
  const divider = P.line(12, 12.5, 12, 21);
  const hood = P.d("M3.5 12a4.25 3.75 0 0 1 8.5 0");
  const tap = P.d("M16 12V8a1.75 1.75 0 0 1 3.5 0v1");
  const smoke = P.d("M7.75 6.5c-.75-1 .75-2 0-3.5");
  mk("outdoor-kitchen", ["outdoor kitchen", "bbq station", "garden kitchen", "户外厨房", "露天厨房", "烧烤台"], [counter, divider, hood, tap, smoke], {
    solid: [counter],
    knock: [divider],
  });
}
{
  const bowl = P.d("M4 10h16a8 6.5 0 0 1-16 0Z");
  const grate = P.line(3, 10, 21, 10);
  const legs = [P.line(7.5, 15, 5.5, 21.5), P.line(16.5, 15, 18.5, 21.5), P.line(12, 16.5, 12, 21.5)];
  const smoke = [P.d("M9 7c-.75-1 .75-2 0-3.5"), P.d("M15 7c-.75-1 .75-2 0-3.5")];
  mk("barbecue", ["barbecue", "bbq", "kettle grill", "烧烤", "烧烤炉", "烤炉"], [bowl, grate, ...legs, ...smoke], { solid: [bowl] });
}
{
  const grate = P.rect(3, 4.5, 18, 7, 1);
  const bars = [P.line(7.5, 5, 7.5, 11), P.line(12, 5, 12, 11), P.line(16.5, 5, 16.5, 11)];
  const FLAME = "M12 2.5c2 2.5 4 4.5 4 7a4 4 0 0 1-8 0c0-1.5.5-2.5 1.5-3.5.25 1.25.75 2 1.5 2-.25-2 0-3.75 1-5.5Z";
  const flames = [-4.5, 0, 4.5].map((dx) => T(FLAME, { s: 0.5, at: [12, 2.5], dx, dy: 12.5 }));
  mk("grill", ["grill", "grill grate", "griddle", "烤架", "烧烤架", "炭烤"], [grate, ...bars, ...flames], {
    solid: [grate, ...flames],
    knock: bars,
  });
}
{
  const bowl = P.d("M3 14h18l-2 4.5a2 2 0 0 1-1.8 1.25H6.8A2 2 0 0 1 5 18.5Z");
  const flame = P.d("M12 2.5c2 2.5 4 4.5 4 7a4 4 0 0 1-8 0c0-1.5.5-2.5 1.5-3.5.25 1.25.75 2 1.5 2-.25-2 0-3.75 1-5.5Z");
  const legs = [P.line(7, 19.75, 6, 21.5), P.line(17, 19.75, 18, 21.5)];
  mk("fire-pit", ["fire pit", "firepit", "bonfire bowl", "火盆", "篝火盆", "户外火炉"], [bowl, flame, ...legs], { solid: [bowl, flame] });
}
{
  const cap = rp([[4, 6.5], [20, 6.5], [16, 3], [8, 3]], 0.75);
  const pole = P.line(12, 6.5, 12, 18);
  const base = rp([[8, 21.5], [16, 21.5], [15, 18], [9, 18]], 0.5);
  const heat = [P.d("M6.5 9.5c-1 1.25 1 2.25 0 3.5s1 2.25 0 3.5"), P.d("M17.5 9.5c-1 1.25 1 2.25 0 3.5s1 2.25 0 3.5")];
  mk("outdoor-heater", ["outdoor heater", "patio heater", "heat lamp", "户外取暖器", "庭院取暖器", "伞形取暖器"], [cap, pole, base, ...heat], {
    solid: [cap, base],
  });
}
{
  const picket = (x) => rp([[x, 7], [x + 1.5, 4.5], [x + 3, 7], [x + 3, 20.5], [x, 20.5]], 0.4);
  const pickets = [3, 8, 13, 18].map(picket);
  const rails = [P.line(2, 10.5, 22, 10.5), P.line(2, 16.5, 22, 16.5)];
  mk("fence", ["fence", "picket fence", "garden fence", "栅栏", "围栏", "篱笆"], [...rails, ...pickets], { solid: pickets });
}
{
  const arch = P.d("M4 21.5V9.5a8 6 0 0 1 16 0v12");
  const bars = [P.line(8, 11, 8, 21.5), P.line(12, 9, 12, 21.5), P.line(16, 11, 16, 21.5)];
  const rail = P.line(4, 15, 20, 15);
  mk("gate-garden", ["garden gate", "gate", "yard gate", "花园门", "庭院门", "院门"], [arch, ...bars, rail], {
    sec: (h) => h.areaD("M4 21.5V9.5a8 6 0 0 1 16 0v12Z"),
  });
}
{
  const body = rp([[3, 10], [12, 3.5], [21, 10], [21, 21], [3, 21]], 0.75);
  const door = P.poly([[9, 21], [9, 13], [15, 13], [15, 21]]);
  mk("shed", ["shed", "garden shed", "tool shed", "工具棚", "储物棚", "小棚屋"], [body, door], { solid: [body], knock: [door] });
}
{
  const posts = [P.line(5, 8, 5, 21.5), P.line(19, 8, 19, 21.5)];
  const beams = [P.line(2, 8, 22, 8), P.line(2, 4.5, 22, 4.5)];
  const slats = [4, 8, 12, 16, 20].map((x) => P.line(x, 3, x, 9.5));
  mk("pergola", ["pergola", "garden arbor", "trellis", "凉棚", "花架", "藤架"], [...posts, ...beams, ...slats], {
    sec: (h) => h.areaD("M2 4.5h20V8H2Z"),
  });
}
{
  const roof = rp([[2.5, 10], [12, 3], [21.5, 10]], 0.75);
  const finial = P.line(12, 3, 12, 2.25);
  const posts = [P.line(5, 10, 5, 20.5), P.line(19, 10, 19, 20.5)];
  const rail = P.line(5, 16.5, 19, 16.5);
  const floor = P.line(3, 21, 21, 21);
  mk("gazebo", ["gazebo", "pavilion", "summer house", "凉亭", "亭子", "花园亭"], [roof, finial, ...posts, rail, floor], { solid: [roof] });
}
{
  const tub = P.rect(2.5, 12.5, 19, 8.5, 2);
  const wv = water(16, 5, 19, 0.9, 3.5);
  const steam = [P.d("M8 9.5c-1-1.25 1-2 0-3.5s1-2 0-3"), P.d("M12 9.5c-1-1.25 1-2 0-3.5s1-2 0-3"), P.d("M16 9.5c-1-1.25 1-2 0-3.5s1-2 0-3")];
  mk("hot-tub", ["hot tub", "jacuzzi", "spa pool", "热水浴缸", "按摩浴缸", "户外温泉"], [tub, wv, ...steam], { solid: [tub], knock: [wv] });
}
alias("hot-tub", "jacuzzi");

// =====================================================================
// §32 Garden & Plants
// =====================================================================
/** Almond leaf from (x1, y1) to (x2, y2), w wide at its middle. */
const leafD = (x1, y1, x2, y2, w = 1.75) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const nx = (-(y2 - y1) / len) * w;
  const ny = ((x2 - x1) / len) * w;
  const f = (n) => +n.toFixed(2);
  return `M${x1} ${y1}Q${f(mx + nx * 2)} ${f(my + ny * 2)} ${x2} ${y2}Q${f(mx - nx * 2)} ${f(my - ny * 2)} ${x1} ${y1}Z`;
};
const leaf = (...a) => P.d(leafD(...a));
const POT = [[6.5, 14.5], [17.5, 14.5], [16, 21.5], [8, 21.5]];
{
  const flowers = [P.circle(7, 7.5, 2.25), P.circle(16.5, 5.5, 2.25)];
  const stems = [P.line(7, 9.75, 7, 18), P.line(16.5, 7.75, 16.5, 18)];
  const leaves = [leaf(7, 15, 3.5, 12.5, 1), leaf(16.5, 13, 20, 10.5, 1)];
  const bush = P.d("M9.5 18.5a2.75 2.75 0 0 1 2.5-4 2.75 2.75 0 0 1 2.5 4Z");
  const ground = P.line(2.5, 18.5, 21.5, 18.5);
  const soil = P.line(4.5, 21.5, 19.5, 21.5);
  mk("garden", ["garden", "flower bed", "yard", "花园", "庭院花园", "花圃"], [...flowers, ...stems, ...leaves, bush, ground, soil], {
    solid: [...flowers, ...leaves, bush],
  });
}
{
  const stem = P.line(12, 21.5, 12, 7);
  const leaves = [leaf(12, 16, 5, 11.5, 1.5), leaf(12, 12, 19, 8, 1.5), leaf(12, 8, 9, 2.5, 1.25)];
  mk("plant", ["plant", "leaves", "greenery", "植物", "绿植", "叶子"], [stem, ...leaves], { solid: leaves });
}
const pottedPlant = (() => {
  const pot = rp(POT, 0.75);
  const leaves = [leaf(12, 14.5, 12, 3, 1.75), leaf(11.5, 14.5, 4.5, 8, 1.5), leaf(12.5, 14.5, 19.5, 8, 1.5)];
  return mk("potted-plant", ["potted plant", "house plant", "indoor plant", "盆栽", "室内绿植", "盆景"], [pot, ...leaves], { solid: [pot, ...leaves] });
})();
alias("potted-plant", "indoor-plant");
// The existing seed drawing is already a sprout.
alias("seed", "seedling", "sprout");
{
  const petals = [];
  for (let a = 0; a < 360; a += 72) {
    const r = (a - 90) * (Math.PI / 180);
    petals.push(P.circle(+(12 + Math.cos(r) * 3.25).toFixed(2), +(7.5 + Math.sin(r) * 3.25).toFixed(2), 2));
  }
  const center = P.circle(12, 7.5, 1.25);
  const stem = P.line(12, 11.5, 12, 21.5);
  const lf = leaf(12, 18, 17.5, 14, 1.25);
  mk("flower", ["flower", "blossom", "bloom", "花", "花朵", "鲜花"], [...petals, center, stem, lf], {
    fill: (h) => h.union(h.sub(h.union(petals.map((p) => h.disc(p.cx, p.cy, p.r + 1))), h.disc(12, 7.5, 1.5)), h.disc(12, 7.5, 0.75), bands(h, [stem]), h.area(lf)),
    sec: (h) => h.union(petals.map((p) => h.disc(p.cx, p.cy, p.r))),
  });
}
{
  const pot = rp(POT, 0.75);
  const bloom = P.circle(12, 5.5, 3);
  const stem = P.line(12, 8.5, 12, 14.5);
  const leaves = [leaf(12, 12.5, 7.5, 10, 1.1), leaf(12, 12.5, 16.5, 10, 1.1)];
  mk("flower-pot", ["flower pot", "potted flower", "planter", "花盆", "盆花", "盆栽花"], [pot, bloom, stem, ...leaves], {
    solid: [pot, ...leaves],
    fill: (h) => h.union(h.area(pot), h.sub(h.disc(12, 5.5, 4), h.disc(12, 5.5, 1)), bands(h, [stem]), ...leaves.map((l) => h.area(l))),
  });
}
{
  const bush = P.d("M5.5 17.5a3.5 3.5 0 0 1 0-7A4.5 4.5 0 0 1 12 5.5a4.5 4.5 0 0 1 6.5 5 3.5 3.5 0 0 1 0 7Z");
  const trunk = P.line(12, 17.5, 12, 21.5);
  const ground = P.line(6, 21.5, 18, 21.5);
  mk("shrub", ["shrub", "bush", "hedge", "灌木", "灌木丛", "绿篱"], [bush, trunk, ground], { solid: [bush] });
}
{
  const blades = [P.d("M5 21c0-4-1-7-2.5-9"), P.d("M9 21c0-5 0-9 1.25-12.5"), P.d("M13.5 21c0-4 1.5-8 4.5-10.5"), P.d("M17.5 21c0-3 1.5-5 4-6.5")];
  const ground = P.line(2.5, 21.25, 21.5, 21.25);
  mk("grass", ["grass", "blades of grass", "turf", "草", "草地", "青草"], [...blades, ground], {
    sec: (h) => h.areaD("M2.5 21.25 3 12l7 -3.5 8 2.5 3.5 4v6.25Z"),
  });
}
{
  const turf = P.poly([[2, 20.5], [5, 9], [19, 9], [22, 20.5]], true);
  const stripes = [P.line(9.75, 9.5, 9, 20), P.line(14.25, 9.5, 15, 20)];
  const tufts = [P.poly([[5, 9], [5.75, 6.5], [6.5, 9]]), P.poly([[17.5, 9], [18.25, 6.5], [19, 9]])];
  mk("lawn", ["lawn", "turf", "yard grass", "草坪", "草地", "绿地"], [turf, ...stripes, ...tufts], { solid: [turf], knock: stripes });
}
{
  const stem = P.line(12, 21.5, 12, 3.5);
  const leaves = [leaf(12, 7, 8, 5, 0.9), leaf(12, 7, 16, 5, 0.9), leaf(12, 11.5, 7.5, 9.5, 0.9), leaf(12, 11.5, 16.5, 9.5, 0.9), leaf(12, 16, 7.5, 14, 0.9), leaf(12, 16, 16.5, 14, 0.9)];
  mk("herb", ["herb", "basil", "mint", "香草", "香料植物", "薄荷"], [stem, ...leaves], { solid: leaves });
}
{
  const bed = P.rect(2.5, 15, 19, 6.5, 1);
  const sprouts = [6, 12, 18].flatMap((x) => [P.line(x, 15, x, 11.5), leaf(x, 12, x - 3, 9.5, 0.85), leaf(x, 12, x + 3, 9.5, 0.85)]);
  const rows = [P.line(5, 18.25, 19, 18.25)];
  mk("vegetable-garden", ["vegetable garden", "veggie patch", "kitchen garden", "菜园", "菜地", "种菜"], [bed, ...sprouts, ...rows], {
    solid: [bed, ...sprouts.filter((p, i) => i % 3)],
    knock: rows,
  });
}
{
  const house = P.d("M3 21V11.5a9 7.5 0 0 1 18 0V21Z");
  const panes = [P.line(12, 4.5, 12, 21), P.line(3.5, 13.5, 20.5, 13.5), P.line(7, 6.5, 7, 21), P.line(17, 6.5, 17, 21)];
  mk("greenhouse", ["greenhouse", "glasshouse", "hothouse", "温室", "暖房", "大棚"], [house, ...panes], { solid: [house], knock: panes });
}
{
  const box = P.rect(3, 13, 18, 8.5, 1);
  const slat = P.line(3.5, 17.25, 20.5, 17.25);
  const plants = [7, 12, 17].flatMap((x) => [leaf(x, 13, x - 2.5, 8, 0.9), leaf(x, 13, x + 2.5, 8, 0.9)]);
  mk("planter-box", ["planter box", "window box", "raised bed", "种植箱", "花箱", "种植槽"], [box, slat, ...plants], {
    solid: [box, ...plants],
    knock: [slat],
  });
}
{
  const ring = P.circle(12, 3.25, 1);
  const hangers = [P.line(11.4, 4.1, 6.25, 11.5), P.line(12.6, 4.1, 17.75, 11.5)];
  const pot = P.d("M5.5 11.5h13a6.5 5.5 0 0 1-13 0Z");
  const vines = [P.d("M7 15.5c-1 1.5-1 3.5-1.75 6"), P.d("M17 15.5c1 1.5 1 3.5 1.75 6")];
  const leaves = [leaf(5.75, 18.5, 3, 17.25, 0.8), leaf(18.25, 18.5, 21, 17.25, 0.8)];
  mk("hanging-plant", ["hanging plant", "hanging basket", "trailing plant", "吊篮", "垂吊植物", "吊兰"], [ring, ...hangers, pot, ...vines, ...leaves], {
    solid: [pot, ...leaves],
  });
}
{
  const body = P.d("M5 10h10.5v8.5a2.5 2.5 0 0 1-2.5 2.5H7.5A2.5 2.5 0 0 1 5 18.5Z");
  const handle = P.d("M7.5 10V7.5a2.75 2.75 0 0 1 5.5 0V10");
  const spout = P.line(15.5, 17, 20, 9.5);
  const rose = P.line(18.75, 8.25, 21.5, 10);
  mk("watering-can", ["watering can", "water plants", "sprinkling can", "浇水壶", "洒水壶", "浇花"], [body, handle, spout, rose], { solid: [body] });
}
{
  const drum = P.rect(3.5, 4.5, 11, 11.5, 2);
  const coils = [P.line(4, 8.25, 14, 8.25), P.line(4, 12.25, 14, 12.25)];
  const legs = [P.line(5, 16, 3.5, 21.5), P.line(13, 16, 14.5, 21.5)];
  const hose = P.d("M14.5 13.5c3 0 4.5 1.75 4.5 4.5v1");
  const nozzle = P.line(19, 19, 19, 21.75);
  mk("garden-hose", ["garden hose", "hose reel", "water hose", "水管", "浇水软管", "水管卷盘"], [drum, ...coils, ...legs, hose, nozzle], {
    solid: [drum],
    knock: coils,
  });
}
const sprayParts = () => [
  rp([[9.5, 21.5], [14.5, 21.5], [13.5, 17.5], [10.5, 17.5]], 0.5),
  P.line(12, 17.5, 12, 15),
];
const sprinkler = (() => {
  const [base, nozzle] = sprayParts();
  const arcs = [P.d("M12 15C9 10.5 6 9.5 3 10"), P.d("M12 15c3-4.5 6-5.5 9-5")];
  const drops = [P.dot(3.5, 14, 0.75), P.dot(20.5, 13.5, 0.75), P.dot(7, 6, 0.75), P.dot(17, 5.5, 0.75), P.dot(12, 4, 0.75)];
  return mk("sprinkler", ["sprinkler", "lawn sprinkler", "water spray", "喷灌", "洒水器", "喷头"], [base, nozzle, ...arcs, ...drops], { solid: [base] });
})();
{
  const [base, nozzle] = sprayParts();
  const arcs = [P.d("M12 15c-3-3-6-3.5-9-2.5"), P.d("M12 15c3-3 6-3.5 9-2.5")];
  const waves = wifi(12, 9, 2.75);
  const dot = P.dot(12, 8.5, 0.75);
  mk("smart-sprinkler", ["smart sprinkler", "wifi sprinkler", "connected irrigation", "智能喷灌", "智能洒水器", "联网喷头"], [base, nozzle, ...arcs, ...waves, dot], {
    solid: [base],
  });
}
{
  const pipe = P.line(2, 6, 22, 6);
  const emitters = [6, 12, 18].map((x) => P.line(x, 6, x, 8.5));
  const drops = [6, 12, 18].map((x) => P.d(`M${x} 11c.9 1.1 1.5 2 1.5 2.75a1.5 1.5 0 0 1-3 0c0-.75.6-1.65 1.5-2.75Z`));
  const ground = P.line(2, 19.5, 22, 19.5);
  const sprouts = [P.poly([[8, 19.5], [9, 17]]), P.poly([[15, 19.5], [16, 17]])];
  mk("irrigation", ["irrigation", "drip irrigation", "watering system", "灌溉", "滴灌", "灌溉系统"], [pipe, ...emitters, ...drops, ground, ...sprouts], {
    solid: drops,
  });
}
{
  const parts = tfAll([P.line(9.5, 2.5, 14.5, 2.5), P.line(12, 2.5, 12, 13), P.d("M8.5 13h7v3.5c0 2.5-1.5 4.25-3.5 5.25-2-1-3.5-2.75-3.5-5.25Z")], { r: 40 });
  mk("shovel", ["shovel", "spade", "dig", "铲子", "铁锹", "园艺铲"], parts, { solid: [parts[2]] });
}
alias("shovel", "spade");
{
  const shaft = P.line(12, 2.5, 12, 14.5);
  const head1 = P.line(4.5, 14.5, 19.5, 14.5);
  const tines = [5.5, 9, 12, 15, 18.5].map((x) => P.line(x, 14.5, x, 20.5));
  mk("rake", ["rake", "garden rake", "leaf rake", "耙子", "钉耙", "园艺耙"], [shaft, head1, ...tines], {
    sec: (h) => h.areaD("M4.5 14.5h15v6h-15Z"),
  });
}
{
  const shaft = P.line(4, 21, 16, 5);
  const blade = rp([[14.5, 3.5], [21, 6], [20, 10], [15.25, 7.5]], 0.5);
  mk("hoe", ["hoe", "garden hoe", "weeding", "锄头", "锄", "除草"], [shaft, blade], { solid: [blade] });
}
{
  const blades = [P.d("M12 10.5C10.5 7 11 4 14.5 2.5c.5 3.25-.5 6.25-2.5 8"), P.d("M12 10.5C10 8.5 9.5 6 10.5 3.5")];
  const pivot = P.circle(12, 10.5, 1.25);
  const handles = [P.d("M11.5 11.5 6.5 21"), P.d("M12.5 11.5 17.5 21")];
  const spring = P.poly([[9, 15], [10.5, 14], [12, 15], [13.5, 14], [15, 15]]);
  mk("pruning-shears", ["pruning shears", "secateurs", "garden scissors", "修枝剪", "园艺剪", "剪枝剪"], [...blades, pivot, ...handles, spring], {
    fill: (h) => h.union(bands(h, [...blades, spring]), h.disc(12, 10.5, 2.25), bands(h, handles, 3.25)),
    sec: (h) => bands(h, handles, 3.25),
  });
}
alias("pruning-shears", "garden-scissors");
{
  const deck = rp([[3.5, 17], [4.5, 12.5], [15.5, 12.5], [17.5, 17]], 0.75);
  const wheels = [P.circle(6.5, 18.75, 2.25), P.circle(15.5, 18.75, 2.25)];
  const handle = P.line(14.5, 12.5, 20, 4);
  const grip = P.line(18.5, 3.25, 21.5, 5.25);
  mk("lawn-mower", ["lawn mower", "mower", "grass cutter", "割草机", "剪草机", "推式割草机"], [deck, ...wheels, handle, grip], {
    solid: [deck, ...wheels],
    sep: wheels,
  });
}
{
  const body = P.d("M3 17.5a9 6.5 0 0 1 18 0Z");
  const wheels = [P.circle(7, 19, 1.75), P.circle(17, 19, 1.75)];
  const sensor = P.line(10, 14, 14, 14);
  const waves = wifi(12, 9, 2.75);
  mk("robotic-mower", ["robotic mower", "robot lawn mower", "automatic mower", "割草机器人", "智能割草机", "自动割草机"], [body, ...wheels, sensor, ...waves], {
    solid: [body, ...wheels],
    knock: [sensor],
    sep: wheels,
  });
}
{
  const body = P.rect(2.5, 9.5, 9, 7, 2);
  const handle = P.d("M4.5 9.5V7h5v2.5");
  const tube = P.line(11.5, 13, 18.5, 17);
  const air = [P.line(19.5, 13, 21.5, 13.75), P.line(20, 19.5, 21.75, 20.75)];
  const leaves = [leaf(16.5, 8.5, 20.5, 6.5, 0.9), leaf(15, 21, 18.5, 22, 0.8)];
  mk("leaf-blower", ["leaf blower", "blower", "yard blower", "吹叶机", "鼓风机", "落叶清扫"], [body, handle, tube, ...air, ...leaves], {
    solid: [body, ...leaves],
  });
}
{
  const bin = rp([[4.5, 7.5], [19.5, 7.5], [18, 21.5], [6, 21.5]], 1);
  const lid = P.line(3, 5, 21, 5);
  const knob = P.line(10.5, 2.75, 13.5, 2.75);
  const lf = leaf(9, 17.5, 15, 11.5, 1.5);
  mk("compost", ["compost", "compost bin", "organic waste", "堆肥", "堆肥箱", "有机肥"], [bin, lid, knob, lf], {
    solid: [bin],
    knock: [lf],
  });
}
{
  const bag = rp([[5, 6], [19, 6], [19.5, 21.5], [4.5, 21.5]], 1);
  const crimp = P.poly([[5, 3.5], [7.5, 5], [10, 3.5], [12.5, 5], [15, 3.5], [17.5, 5], [19, 4]]);
  const lf = leaf(9, 17.5, 15, 11, 1.5);
  mk("fertilizer", ["fertilizer", "plant food", "fertiliser bag", "肥料", "化肥", "营养土"], [bag, crimp, lf], { solid: [bag], knock: [lf] });
}
const SOIL = "M2 21.5c1-5 5-8 10-8s9 3 10 8Z";
{
  const mound = P.d(SOIL);
  const pebbles = [P.dot(8, 18.5, 0.75), P.dot(12.5, 16.5, 0.75), P.dot(16, 19, 0.75), P.dot(11, 20, 0.6)];
  const sprout = [P.line(12, 13.5, 12, 9), leaf(12, 10, 8.5, 7, 1), leaf(12, 10, 15.5, 7, 1)];
  mk("soil", ["soil", "earth", "dirt", "土壤", "泥土", "种植土"], [mound, ...pebbles, ...sprout], {
    fill: (h) => h.union(h.sub(h.area(mound), h.union(pebbles.map((p) => h.disc(p.x, p.y, p.r + 0.5)))), bands(h, [sprout[0]]), h.area(sprout[1]), h.area(sprout[2])),
    sec: (h) => h.area(mound),
  });
}
{
  const mound = P.d(SOIL);
  const drop = P.d("M12 2.5c1.75 2.25 3 3.75 3 5.25a3 3 0 0 1-6 0c0-1.5 1.25-3 3-5.25Z");
  const lines = [P.line(7, 18.5, 10, 18.5), P.line(13.5, 17, 17, 17)];
  mk("soil-moisture", ["soil moisture", "moisture sensor", "wet soil", "土壤湿度", "土壤水分", "湿度监测"], [mound, drop, ...lines], {
    solid: [mound, drop],
    knock: lines,
  });
}
badge(pottedPlant, "heart", { name: "plant-care", tags: ["plant care", "care for plants", "gardening", "植物养护", "养花", "护理植物"] });

// =====================================================================
// §33 Repair & Tools
// =====================================================================
alias("tape", "tape-measure");
alias("light", "work-light");
{
  const box = P.rect(2.5, 9, 19, 12, 1.5);
  const handle = P.d("M8 9V5.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1V9");
  const lid = P.line(3, 13.5, 21, 13.5);
  const latch = P.line(10.5, 16.5, 13.5, 16.5);
  mk("toolbox", ["toolbox", "tool kit", "tool box", "工具箱", "工具包", "维修箱"], [box, handle, lid, latch], { solid: [box], knock: [lid, latch] });
}
const screwdriverParts = (tip) => [P.rect(9.5, 2.5, 5, 8, 2), P.line(12, 10.5, 12, 18.5), tip, P.line(11, 5, 11, 8), P.line(13, 5, 13, 8)];
const screwdriver = (() => {
  const parts = tfAll(screwdriverParts(P.line(10.75, 19.5, 13.25, 19.5)), { r: 45 });
  return mk("screwdriver", ["screwdriver", "flat screwdriver", "slotted screwdriver", "螺丝刀", "一字螺丝刀", "改锥"], parts, {
    solid: [parts[0]],
    knock: parts.slice(3),
  });
})();
alias("screwdriver", "screwdriver-flat");
{
  const parts = tfAll(screwdriverParts(P.poly([[11, 18.5], [12, 21], [13, 18.5]])), { r: 45 });
  // Base drawing only; the published icon carries the cross-head screw glyph.
  const base = {
    stroke: parts,
    fill: (h) => h.sub(h.union(h.area(parts[0]), bands(h, parts.slice(0, 3))), bands(h, parts.slice(3), 1.5)),
    secondary: (h) => h.area(parts[0]),
  };
  badge(base, [P.circle(18, 18, 3.5), P.line(16.5, 18, 19.5, 18), P.line(18, 16.5, 18, 19.5)], {
    name: "screwdriver-phillips",
    tags: ["phillips screwdriver", "cross screwdriver", "cross head", "十字螺丝刀", "十字起子", "螺丝刀"],
  });
}
{
  const parts = tfAll(
    [P.rect(10.5, 9.5, 3, 12, 1.5), P.d("M8.5 10V4.75C8.5 3.5 9.5 2.5 10.5 2.5V6h3V2.5c1 0 2 1 2 2.25V10Z"), P.line(10.25, 8.25, 13.75, 8.25)],
    { r: 45 },
  );
  mk("adjustable-wrench", ["adjustable wrench", "spanner", "monkey wrench", "活动扳手", "扳手", "活扳手"], parts, {
    solid: [parts[0], parts[1]],
    knock: [parts[2]],
  });
}
const pliersHandles = () => [P.d("M11.5 10c-1.5 3-3 7-3.5 11.5"), P.d("M12.5 10c1.5 3 3 7 3.5 11.5")];
{
  const jaws = [rp([[12, 10], [9, 6.5], [10, 2.5], [12, 5]], 0.5), rp([[12, 10], [15, 6.5], [14, 2.5], [12, 5]], 0.5)];
  const pivot = P.circle(12, 10, 1.25);
  mk("pliers", ["pliers", "combination pliers", "grip", "钳子", "老虎钳", "钢丝钳"], [...jaws, pivot, ...pliersHandles()], {
    solid: jaws,
    fill: (h) => h.union(...jaws.map((j) => h.area(j)), bands(h, jaws), h.disc(12, 10, 2.25), bands(h, pliersHandles(), 3.25)),
    sec: (h) => bands(h, pliersHandles(), 3.25),
  });
}
{
  const jaws = [P.line(11.25, 10, 11, 2.5), P.line(12.75, 10, 13, 2.5)];
  const pivot = P.circle(12, 10.5, 1.25);
  mk("needle-nose-pliers", ["needle nose pliers", "long nose pliers", "precision pliers", "尖嘴钳", "尖嘴钳子", "长嘴钳"], [...jaws, pivot, ...pliersHandles()], {
    fill: (h) => h.union(bands(h, jaws, 2.25), h.disc(12, 10.5, 2.25), bands(h, pliersHandles(), 3.25)),
    sec: (h) => bands(h, pliersHandles(), 3.25),
  });
}
{
  const body = P.rect(3, 4.5, 13, 6.5, 2);
  const chuck = P.rect(16, 5.75, 3, 4, 0.5);
  const bit = P.line(19, 7.75, 21.75, 7.75);
  const grip = rp([[7, 11], [11.5, 11], [10.5, 18.5], [6.5, 18.5]], 0.75);
  const battery = P.rect(4.5, 18.5, 8.5, 3, 0.75);
  const trigger = P.line(12, 12.5, 12.5, 14.5);
  mk("electric-drill", ["electric drill", "power drill", "cordless drill", "电钻", "手电钻", "冲击钻"], [body, chuck, bit, grip, battery, trigger], {
    solid: [body, grip, battery, chuck],
  });
}
{
  const parts = tfAll([P.rect(10.5, 2.5, 3, 6, 0.5), P.d("M10.5 9h3v9l-1.5 3.5L10.5 18Z"), P.line(11, 11.5, 13, 10.25), P.line(11, 14.5, 13, 13.25), P.line(11, 17.5, 13, 16.25)], { r: 45 });
  mk("drill-bit", ["drill bit", "bit", "twist drill", "钻头", "麻花钻", "电钻头"], parts, { solid: parts.slice(0, 2), knock: parts.slice(2) });
}
{
  const blade = P.poly([[2.5, 13], [15, 7.5], [15, 15.5], [2.5, 15.5]], true);
  const teeth = P.poly([[3, 15.5], [4, 17], [5, 15.5], [6, 17], [7, 15.5], [8, 17], [9, 15.5], [10, 17], [11, 15.5], [12, 17], [13, 15.5], [14, 17], [15, 15.5]]);
  const handle = P.rect(15, 6, 6.5, 11, 2.5);
  const hole = ell(18.25, 11.5, 1.25, 2.5);
  mk("saw", ["saw", "hand saw", "wood saw", "锯", "手锯", "木工锯"], [blade, teeth, handle, hole], {
    fill: (h) => h.union(h.area(blade), bands(h, [blade, teeth]), h.sub(h.union(h.area(handle), h.band(handle, 2.5)), h.area(hole))),
    sec: (h) => h.area(blade),
  });
}
alias("saw", "hand-saw");
{
  const blade = P.circle(10, 14, 6.75);
  const hub = P.circle(10, 14, 1.25);
  const guard = P.d("M3.25 14a6.75 6.75 0 0 1 13.5 0Z");
  const handle = rp([[13, 6.5], [20.5, 3], [21.5, 5.5], [15, 9.5]], 1);
  mk("circular-saw", ["circular saw", "power saw", "saw blade", "电圆锯", "圆锯", "切割锯"], [blade, hub, guard, handle], {
    solid: [guard, handle],
    sec: (h) => h.disc(10, 14, 6.75),
  });
}
{
  const body = rp([[3, 14], [15.5, 9.5], [17.5, 12.5], [5, 17.5]], 1);
  const blade = rp([[15.5, 9.5], [21.5, 7.5], [19, 11.75]], 0.4);
  const knob = P.dot(9, 14, 0.75);
  mk("utility-knife", ["utility knife", "box cutter", "cutter", "美工刀", "壁纸刀", "裁纸刀"], [body, blade, knob], {
    solid: [body],
    fill: (h) => h.union(h.sub(h.union(h.area(body), h.band(body, 2.5)), h.disc(9, 14, 1)), bands(h, [blade]), h.area(blade)),
  });
}
alias("utility-knife", "cutter");
{
  const frame = P.d("M16.5 3.5H9a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h5.5");
  const pad = P.line(16.5, 3.5, 16.5, 6.5);
  const screw = P.line(14, 20.5, 14, 11.5);
  const jaw = P.line(12, 11, 16.5, 11);
  const tbar = P.line(11.5, 21.5, 16.5, 21.5);
  mk("clamp", ["clamp", "c clamp", "g clamp", "夹钳", "C形夹", "木工夹"], [frame, pad, screw, jaw, tbar], {
    w: 2.75,
    sec: (h) => h.areaD("M6 6.5a3 3 0 0 1 3-3h7.5V11H6Z"),
  });
}
{
  const base = P.rect(3, 17, 18, 4.5, 1);
  const jaws = [P.rect(4, 8, 5, 9, 1), P.rect(11, 8, 5, 9, 1)];
  const screw = P.line(16, 12.5, 20.5, 12.5);
  const bar = P.line(20.5, 9, 20.5, 16);
  mk("vice", ["vice", "bench vise", "vise", "台钳", "虎钳", "老虎台钳"], [base, ...jaws, screw, bar], { solid: [base, ...jaws] });
}
{
  const rails = [P.line(7, 2.5, 7, 21.5), P.line(17, 2.5, 17, 21.5)];
  const rungs = [6.5, 11, 15.5, 20].map((y) => P.line(7, y, 17, y));
  mk("ladder", ["ladder", "straight ladder", "climb", "梯子", "直梯", "爬梯"], [...rails, ...rungs], {
    sec: (h) => h.areaD("M7 2.5h10v19H7Z"),
  });
}
{
  const front = P.line(9, 3, 4.5, 21.5);
  const back = P.line(12.5, 3, 19, 21.5);
  const top = P.rect(8, 2.25, 5.5, 2, 0.75);
  const steps = [P.line(7.75, 8.5, 11, 8.5), P.line(6.5, 13.5, 10, 13.5), P.line(5.25, 18.5, 9, 18.5)];
  const spread = P.line(9, 15.5, 15.5, 15.5);
  mk("step-ladder", ["step ladder", "a frame ladder", "folding ladder", "人字梯", "折叠梯", "梯凳"], [front, back, top, ...steps, spread], {
    solid: [top],
    sec: (h) => h.areaD("M9 3h3.5L19 21.5H4.5Z"),
  });
}
{
  const nail = (x, r) => tfAll([P.line(x - 2.25, 4, x + 2.25, 4), P.line(x, 4, x, 17.5), P.poly([[x - 1, 17.5], [x, 20.5], [x + 1, 17.5]], true)], { r, at: [x, 12] });
  const a = nail(8, -12);
  const b = nail(16, 12);
  mk("nails", ["nails", "nail", "carpentry", "钉子", "铁钉", "钉"], [...a, ...b], { solid: [a[2], b[2]] });
}
{
  const head1 = P.d("M8 6.5a4 4 0 0 1 8 0Z");
  const slot = P.line(12, 3.5, 12, 6);
  const shank = P.line(12, 6.5, 12, 18);
  const threads = [P.line(10, 9, 14, 10.5), P.line(10, 12, 14, 13.5), P.line(10, 15, 14, 16.5)];
  const tip = P.poly([[10.5, 18], [12, 21.5], [13.5, 18]], true);
  mk("screws", ["screws", "screw", "wood screw", "螺丝", "螺钉", "木螺丝"], [head1, slot, shank, ...threads, tip], {
    solid: [head1, tip],
    knock: [slot],
    sec: (h) => h.areaD("M10 6.5h4V18h-4Z"),
  });
}
{
  const hd = P.rect(6.5, 2.5, 11, 4.5, 0.75);
  const faces = [P.line(10, 3, 10, 6.5), P.line(14, 3, 14, 6.5)];
  const shaft = P.rect(9.5, 7, 5, 14.5, 0.75);
  const threads = [10.5, 14, 17.5].map((y) => P.line(10, y + 1, 14, y));
  mk("bolt", ["bolt", "hex bolt", "fastener", "螺栓", "六角螺栓", "紧固件"], [hd, ...faces, shaft, ...threads], {
    solid: [hd, shaft],
    knock: [...faces, ...threads],
  });
}
{
  const hexPts = [];
  for (let a = 0; a < 360; a += 60) hexPts.push([+(12 + 9 * Math.cos((a * Math.PI) / 180)).toFixed(2), +(12 + 9 * Math.sin((a * Math.PI) / 180)).toFixed(2)]);
  const hex = rp(hexPts, 1);
  const hole = P.circle(12, 12, 3.75);
  mk("nut", ["nut", "hex nut", "fastener", "螺母", "六角螺母", "螺帽"], [hex, hole], {
    fill: (h) => h.sub(h.union(h.area(hex), h.band(hex, 2.5)), h.disc(12, 12, 4.75)),
    sec: (h) => h.sub(h.area(hex), h.disc(12, 12, 3.75)),
  });
}
{
  const wall = P.line(3.5, 2.5, 3.5, 21.5);
  const hatch = [P.line(2, 6, 3.5, 4.5), P.line(2, 11, 3.5, 9.5), P.line(2, 16, 3.5, 14.5), P.line(2, 21, 3.5, 19.5)];
  const plug = rp([[3.5, 9.5], [15.5, 10.5], [15.5, 13.5], [3.5, 14.5]], 0.75);
  const ribs = [P.line(7, 10, 7, 14), P.line(10.5, 10.25, 10.5, 13.75)];
  const screw = [P.line(15.5, 12, 19.5, 12), P.line(19.5, 8.5, 19.5, 15.5)];
  mk("wall-anchor", ["wall anchor", "wall plug", "rawlplug", "膨胀管", "膨胀螺丝", "墙塞"], [wall, ...hatch, plug, ...ribs, ...screw], {
    solid: [plug],
    knock: ribs,
  });
}
{
  const body = P.rect(7, 9.5, 10, 12, 2);
  const shoulder = rp([[8.5, 9.5], [15.5, 9.5], [13.5, 6], [10.5, 6]], 0.5);
  const nozzle = P.line(12, 6, 12, 2.5);
  const label = P.line(9.5, 15.5, 14.5, 15.5);
  mk("glue", ["glue", "adhesive", "glue bottle", "胶水", "胶粘剂", "粘合剂"], [body, shoulder, nozzle, label], {
    solid: [body, shoulder],
    knock: [label],
  });
}
alias("glue", "adhesive");
{
  const outer = P.circle(11, 11, 8);
  const core = P.circle(11, 11, 3.5);
  const tail = P.d("M19 11v9.5l-1.5-1-1.5 1v-4");
  mk("duct-tape", ["duct tape", "tape roll", "gaffer tape", "胶带", "布基胶带", "封箱胶带"], [outer, core, tail], {
    fill: (h) => h.union(h.sub(h.disc(11, 11, 9.25), h.disc(11, 11, 4.5)), bands(h, [tail])),
    sec: (h) => h.sub(h.disc(11, 11, 8), h.disc(11, 11, 3.5)),
  });
}
{
  const parts = tfAll([P.rect(3, 9.5, 12.5, 6, 1.5), P.poly([[15.5, 10.75], [21.5, 12.5], [15.5, 14.25]], true), P.line(6.5, 10, 6.5, 15)], { r: -30 });
  mk("silicone", ["silicone", "sealant", "silicone tube", "玻璃胶", "密封胶", "硅胶"], parts, { solid: parts.slice(0, 2), knock: [parts[2]] });
}
{
  const tube = P.rect(8, 7, 12, 5, 1);
  const rod = P.line(2.75, 9.5, 8, 9.5);
  const plate = P.line(2.75, 7.25, 2.75, 11.75);
  const nozzle = P.poly([[20, 8.25], [22, 9.5], [20, 10.75]], true);
  const handle = rp([[9.5, 12], [8.25, 20.5], [11, 20.5], [12, 12]], 0.6);
  const trigger = P.line(13, 12, 14.5, 18.5);
  mk("caulk-gun", ["caulk gun", "caulking gun", "sealant gun", "胶枪", "玻璃胶枪", "打胶枪"], [tube, rod, plate, nozzle, handle, trigger], {
    solid: [handle, nozzle],
    sec: (h) => h.area(tube),
  });
}
{
  const wall = P.line(3.5, 2.5, 3.5, 21.5);
  const hatch = [P.line(2, 6, 3.5, 4.5), P.line(2, 11, 3.5, 9.5), P.line(2, 16, 3.5, 14.5), P.line(2, 21, 3.5, 19.5)];
  const panel = P.rect(10, 4.5, 11.5, 15, 1.5);
  const screws = [P.dot(13, 7.5, 0.6), P.dot(18.5, 7.5, 0.6), P.dot(13, 16.5, 0.6), P.dot(18.5, 16.5, 0.6)];
  const arrow = [P.line(9, 12, 5.5, 12), P.poly([[7.25, 10.25], [5.5, 12], [7.25, 13.75]])];
  mk("installation", ["installation", "mount", "install on wall", "安装", "上门安装", "壁挂安装"], [wall, ...hatch, panel, ...screws, ...arrow], {
    fill: (h) => h.union(bands(h, [wall, ...hatch, ...arrow]), h.sub(h.union(h.area(panel), h.band(panel, 2.5)), h.union(screws.map((p) => h.disc(p.x, p.y, 1.1))))),
    sec: (h) => h.area(panel),
  });
}

module.exports = { defs, aliases };
