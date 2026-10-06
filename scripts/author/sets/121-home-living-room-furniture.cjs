// Set 121: Home — Living Room Furniture, Bedroom, Dining Room, Kitchen (home-icon-library §3–§6).
// Furniture is drawn front-on with short legs; size and style variants share one drawing where
// they would read the same at 24px, and synonyms are aliases.
const kit = require("../home-kit.cjs")();
const { P, mk, rp, ell, T, tfAll, head, badge, alias, look, bands, primD, defs, aliases } = kit;
/** A prim as path data, so stroke output is always <path>. */
const asD = (p) => P.d(primD(p));

/** Short legs under a piece of furniture. */
const legs = (y0, y1, ...xs) => xs.map((x) => P.line(x, y0, x, y1));
/** A tiny flame drawn around (cx, cy). */
const flameD = (cx, cy, s = 1) =>
  `M${cx} ${cy - 3 * s}c${1.5 * s} ${1.6 * s} ${2.25 * s} ${2.6 * s} ${2.25 * s} ${3.6 * s}a${2.25 * s} ${2.25 * s} 0 0 1-${4.5 * s} 0c0-${1 * s} ${0.75 * s}-${2 * s} ${2.25 * s}-${3.6 * s}Z`;

// =====================================================================
// §3 Living Room Furniture
// =====================================================================
/** Front-on sofa between x0 and x1 with `seats` cushions. */
function sofaParts(x0 = 2.5, x1 = 21.5, seats = 3, top = 6) {
  const armW = 3.5;
  const arms = [P.rect(x0, 10, armW, 8, 1.75), P.rect(x1 - armW, 10, armW, 8, 1.75)];
  const back = P.d(`M${x0 + armW - 0.5} 11V${top + 2}a2 2 0 0 1 2-2h${x1 - x0 - 2 * armW - 3}a2 2 0 0 1 2 2v3`);
  const seat = P.rect(x0 + armW, 13, x1 - x0 - 2 * armW, 5, 1);
  const w = (x1 - x0 - 2 * armW) / seats;
  const divs = [];
  for (let i = 1; i < seats; i++) divs.push(P.line(+(x0 + armW + i * w).toFixed(2), 13.5, +(x0 + armW + i * w).toFixed(2), 17.5));
  const lg = legs(18.5, 20.5, x0 + 1.5, x1 - 1.5);
  return { arms, back, seat, divs, lg };
}
const sofa = (() => {
  const { arms, back, seat, divs, lg } = sofaParts();
  return mk("sofa", ["sofa", "couch", "settee", "living room", "沙发", "客厅沙发"], [back, ...arms, seat, ...divs, ...lg], {
    solid: [...arms, seat],
    knock: divs,
    sec: (h) => h.union(h.areaD("M5.5 13V8a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v5Z"), h.area(seat)),
  });
})();
{
  // Rounded, low-armed style on tall tapered legs.
  const body = P.d("M3 12.5a2 2 0 0 1 4 0V14h10v-1.5a2 2 0 0 1 4 0V17a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17Z");
  const back = P.d("M5.5 10.5V8.5A2.5 2.5 0 0 1 8 6h8a2.5 2.5 0 0 1 2.5 2.5v2");
  const lg = [P.line(5, 18.5, 4.25, 21), P.line(19, 18.5, 19.75, 21)];
  const seam = P.line(12, 14.5, 12, 17.5);
  mk("sofa-2", ["sofa", "couch", "modern sofa", "settee", "现代沙发"], [body, back, ...lg, seam], { solid: [body], knock: [seam] });
}
{
  const { arms, back, seat, lg } = sofaParts();
  const bed = P.rect(4.5, 15.5, 15, 3, 1);
  const pillow = P.rect(7.5, 9.5, 4, 2.5, 1);
  mk("sofa-bed", ["sofa bed", "sleeper sofa", "futon", "pull out bed", "沙发床"], [back, ...arms, P.rect(6, 13, 12, 2.5, 1), pillow, ...lg, P.line(2, 21.5, 22, 21.5)], {
    solid: [...arms, pillow],
    sec: (h) => h.area(seat),
  });
}
{
  // L-shaped corner sofa seen from above-front.
  const body = rp([[2.5, 9], [21.5, 9], [21.5, 20], [15.5, 20], [15.5, 15], [2.5, 15]], 1.5);
  const back = P.poly([[2.5, 6], [19, 6], [21.5, 8.5]]);
  const divs = [P.line(8, 9.5, 8, 14.5), P.line(14, 9.5, 14, 14.5), P.line(16, 15, 21, 15)];
  mk("sectional-sofa", ["sectional sofa", "corner sofa", "l shaped sofa", "modular sofa", "转角沙发"], [back, body, ...divs], {
    solid: [body],
    knock: divs,
  });
}
{
  const { arms, back, seat, divs, lg } = sofaParts(4, 20, 2);
  mk("loveseat", ["loveseat", "two seater", "small sofa", "couch", "双人沙发", "双人座"], [back, ...arms, seat, ...divs, ...lg], {
    solid: [...arms, seat],
    knock: divs,
  });
}
const armchair = (() => {
  const { arms, back, seat, lg } = sofaParts(5, 19, 1, 5);
  return mk("armchair", ["armchair", "easy chair", "club chair", "seat", "扶手椅", "单人沙发"], [back, ...arms, seat, ...lg], { solid: [...arms, seat] });
})();
{
  // Side view: tilted back, raised footrest.
  const back = P.d("M4 4.5l2.5 9");
  const seat = P.d("M6.5 13.5h8l5.5-3");
  const arm = P.line(7.5, 10.5, 13.5, 10.5);
  const base = P.poly([[8, 13.5], [7, 19.5], [16.5, 19.5], [15, 13.5]], true);
  const head0 = P.rect(2.75, 3, 3.5, 3.5, 1.25);
  mk("recliner", ["recliner", "reclining chair", "lounger", "lazy boy", "躺椅", "可调躺椅"], [back, seat, arm, base, head0], {
    solid: [base, head0],
  });
}
{
  const back = P.line(7, 3.5, 8.5, 13);
  const seat = P.line(7.5, 13, 17, 13);
  const arm = P.d("M8 8.5h6.5v4.5");
  const lg = [P.line(9, 13, 8, 18.5), P.line(16, 13, 17, 18.5)];
  const rocker = P.d("M3 17c4 3 14 3 19-1.5");
  mk("rocking-chair", ["rocking chair", "rocker", "chair", "porch chair", "摇椅"], [back, seat, arm, ...lg, rocker]);
}
{
  // Low side profile: deep curved shell on splayed legs.
  const shell = P.d("M4.5 4.5c-1 4.5-.5 8 2 10.5h13.5v-2.5H9c-1.25-2-1.5-4.5-1-8Z");
  const lg = [P.line(8, 15, 6, 20.5), P.line(18, 15, 19.5, 20.5)];
  mk("lounge-chair", ["lounge chair", "accent chair", "leisure chair", "chair", "休闲椅", "单人休闲椅"], [shell, ...lg], { solid: [shell] });
}
const ottoman = (() => {
  const top = P.rect(3.5, 7, 17, 4, 2);
  const body = P.rect(4.5, 11, 15, 7, 1.5);
  const tufts = [P.dot(8, 14.5, 0.5), P.dot(12, 14.5, 0.5), P.dot(16, 14.5, 0.5)];
  const lg = legs(18, 20.5, 6.5, 17.5);
  return mk("ottoman", ["ottoman", "footstool", "foot rest", "footrest", "脚凳", "搁脚凳"], [top, body, ...tufts, ...lg], {
    solid: [top, body],
    knock: tufts,
  });
})();
{
  const body = P.d("M4 9.5c0-2 3.5-3 8-3s8 1 8 3v7.5c0 2-3.5 3-8 3s-8-1-8-3Z");
  const rim = P.d("M4 9.5c0 2 3.5 3 8 3s8-1 8-3");
  const seams = [P.line(9, 13, 9, 19), P.line(15, 13, 15, 19)];
  mk("pouf", ["pouf", "pouffe", "floor cushion", "hassock", "坐墩", "蒲团"], [body, rim, ...seams], { solid: [body], knock: [rim, ...seams] });
}
const stool = (() => {
  const seat = P.rect(5, 6, 14, 3.5, 1.75);
  const lg = [P.line(7.5, 9.5, 5.5, 20.5), P.line(16.5, 9.5, 18.5, 20.5), P.line(12, 9.5, 12, 20.5)];
  const rung = P.line(7, 15.5, 17, 15.5);
  return mk("stool", ["stool", "seat", "footstool", "step stool", "凳子", "板凳"], [seat, ...lg, rung], { solid: [seat] });
})();
/** A low table top with legs; `shelf` adds a lower shelf. */
function tableParts(x0, x1, top, y1, shelf) {
  const t = P.rect(x0, top, x1 - x0, 3, 1.25);
  const lg = legs(top + 3, y1, x0 + 1.5, x1 - 1.5);
  const s = shelf ? [P.line(x0 + 1.5, shelf, x1 - 1.5, shelf)] : [];
  return { t, lg, s };
}
{
  const { t, lg, s } = tableParts(2.5, 21.5, 10, 19.5, 16);
  const cup = P.d("M9 6.5h4v1.5a2 2 0 0 1-4 0Z");
  const steam = P.line(11, 3, 11, 4);
  mk("coffee-table", ["coffee table", "cocktail table", "center table", "living room", "茶几"], [t, ...lg, ...s, cup, steam], { solid: [t] });
}
const sideTable = (() => {
  const top = P.rect(5, 6.5, 14, 3, 1.25);
  const box = P.rect(6.5, 9.5, 11, 5, 0.75);
  const pull = P.line(10.5, 12, 13.5, 12);
  const lg = legs(14.5, 20.5, 7.5, 16.5);
  return mk("side-table", ["side table", "end table", "accent table", "lamp table", "边几", "小边桌"], [top, box, pull, ...lg], { solid: [top, box], knock: [pull] });
})();

{
  const t = P.rect(2.5, 8, 19, 2.5, 1.25);
  const lg = [P.line(4.5, 10.5, 4.5, 20.5), P.line(19.5, 10.5, 19.5, 20.5)];
  const shelf = P.line(4.5, 17, 19.5, 17);
  const decor = [P.rect(6, 3.5, 3, 4.5, 1), P.circle(15, 6, 2)];
  mk("console-table", ["console table", "hall table", "entry table", "sofa table", "玄关桌"], [t, ...lg, shelf, ...decor], { solid: [t, ...decor] });
}
{
  const big = P.d("M3 9.5h13v11");
  const bigL = P.line(4.5, 9.5, 4.5, 20.5);
  const small = P.d("M9 13.5h12v7");
  const smallL = P.line(10.5, 13.5, 10.5, 20.5);
  mk("nesting-table", ["nesting tables", "nest of tables", "stacking tables", "side tables", "子母几"], [big, bigL, small, smallL], {
    sec: (h) => h.union(h.areaD("M3 9.5h13v1.5H3Z"), h.areaD("M9 13.5h12V15H9Z")),
  });
}
{
  const body = P.rect(2.5, 13, 19, 6.5, 1.5);
  const doors = [P.line(9, 13.5, 9, 19), P.line(15, 13.5, 15, 19)];
  const lg = legs(19.5, 21, 4.5, 19.5);
  const tv = P.rect(5.5, 3, 13, 7.5, 1.5);
  const stand = P.line(12, 10.5, 12, 13);
  mk("media-console", ["media console", "tv stand", "tv cabinet", "entertainment unit", "电视柜"], [body, ...doors, ...lg, tv, stand], {
    solid: [body],
    knock: doors,
    sec: (h) => h.union(h.area(body), h.area(tv)),
  });
}
const bookshelf = (() => {
  const frame = P.rect(4, 2.5, 16, 19, 1.5);
  const shelves = [P.line(4, 9, 20, 9), P.line(4, 15.5, 20, 15.5)];
  const books = [P.line(7, 4.5, 7, 9), P.line(9.5, 4.5, 9.5, 9), P.line(12.5, 5, 14.5, 9), P.line(7, 11, 7, 15.5), P.line(16.5, 11, 16.5, 15.5), P.line(14, 11, 14, 15.5), P.line(7, 17.5, 7, 21.5), P.line(9.5, 17.5, 9.5, 21.5)];
  return mk("bookshelf", ["bookshelf", "bookcase", "shelving", "library", "书架", "书柜"], [frame, ...shelves, ...books], {
    sec: (h) => h.area(frame),
  });
})();
alias("bookshelf", "bookcase");
alias("side-table", "end-table");
const displayCabinet = (() => {
  const body = P.rect(5, 2.5, 14, 18, 1.5);
  const glass = P.line(12, 3, 12, 20);
  const shelves = [P.line(5.5, 8.5, 18.5, 8.5), P.line(5.5, 14.5, 18.5, 14.5)];
  const items = [P.circle(8.5, 6.25, 1.25), P.rect(14, 5, 2.5, 3, 0.5), P.circle(15.25, 12, 1.25), P.rect(7.5, 11, 2.5, 3, 0.5)];
  const lg = legs(20.5, 21.75, 6.5, 17.5);
  return mk("display-cabinet", ["display cabinet", "curio cabinet", "vitrine", "glass cabinet", "展示柜"], [body, glass, ...shelves, ...items, ...lg], {
    sec: (h) => h.area(body),
  });
})();
alias("display-cabinet", "china-cabinet");
const cabinet = (() => {
  const body = P.rect(4, 3, 16, 16.5, 1.5);
  const split = P.line(12, 3.5, 12, 19);
  const knobs = [P.line(10, 10, 10, 12.5), P.line(14, 10, 14, 12.5)];
  const lg = legs(19.5, 21.5, 6, 18);
  return mk("cabinet", ["cabinet", "cupboard", "storage cabinet", "closet", "柜子", "储物柜"], [body, split, ...knobs, ...lg], { solid: [body], knock: [split, ...knobs] });
})();
alias("cabinet", "storage-cabinet");
{
  const lid = P.d("M3 10V8.5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4V10Z");
  const body = P.rect(3, 10, 18, 9.5, 1.25);
  const strap = [P.line(8, 5, 8, 19.5), P.line(16, 5, 16, 19.5)];
  const lock = P.rect(10.75, 9, 2.5, 3, 0.75);
  mk("chest", ["chest", "trunk", "storage chest", "blanket box", "箱柜", "储物箱"], [lid, body, ...strap, lock], {
    solid: [lid, body],
    knock: strap,
    fill: (h) => h.union(h.sub(h.union(h.area(lid), h.area(body), bands(h, [lid, body])), bands(h, strap, 1.5), h.rrect(10, 8.25, 4, 4.5, 1)), h.rrect(10.75, 9, 2.5, 3, 0.75)),
  });
}
const drawer = (() => {
  const box = P.d("M3 10h18v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19Z");
  const front = P.line(2.5, 10, 21.5, 10);
  const pull = P.line(9.5, 14.5, 14.5, 14.5);
  const items = [P.d("M6 10V6.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V10"), P.d("M13.5 10V4.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V10")];
  return mk("drawer", ["drawer", "pull out drawer", "storage", "open drawer", "抽屉", "拉开抽屉"], [box, front, pull, ...items], { solid: [box], knock: [pull] });
})();
alias("drawer", "kitchen-drawer");
const chestOfDrawers = (() => {
  const body = P.rect(4, 3, 16, 16.5, 1.5);
  const rows = [P.line(4.5, 8.5, 19.5, 8.5), P.line(4.5, 14, 19.5, 14)];
  const pulls = [P.line(10.5, 5.75, 13.5, 5.75), P.line(10.5, 11.25, 13.5, 11.25), P.line(10.5, 16.75, 13.5, 16.75)];
  const lg = legs(19.5, 21.5, 6, 18);
  return mk("chest-of-drawers", ["chest of drawers", "dresser", "drawers", "bureau", "五斗柜"], [body, ...rows, ...pulls, ...lg], {
    solid: [body],
    knock: [...rows, ...pulls],
  });
})();
alias("chest-of-drawers", "dresser");
const sideboard = (() => {
  const body = P.rect(2.5, 8, 19, 10.5, 1.5);
  const splits = [P.line(8.75, 8.5, 8.75, 18), P.line(15.25, 8.5, 15.25, 18)];
  const knobs = [P.dot(7, 13.25, 0.5), P.dot(10.5, 13.25, 0.5), P.dot(17, 13.25, 0.5)];
  const lg = legs(18.5, 21, 4.5, 19.5);
  const vase = P.d("M7 8V6.5a1.25 1.25 0 0 1 .5-1V3.5h2v2a1.25 1.25 0 0 1 .5 1V8");
  return mk("sideboard", ["sideboard", "buffet", "credenza", "server", "餐边柜", "矮柜"], [body, ...splits, ...knobs, ...lg, vase], {
    solid: [body],
    knock: [...splits, ...knobs],
  });
})();
alias("sideboard", "credenza", "buffet-cabinet");
const roomDivider = (() => {
  const panels = [rp([[2.5, 4], [8, 6], [8, 20], [2.5, 18]], 0.75), rp([[8, 6], [16, 4], [16, 18], [8, 20]], 0.75), rp([[16, 4], [21.5, 6], [21.5, 20], [16, 18]], 0.75)];
  return mk("room-divider", ["room divider", "folding screen", "partition", "privacy screen", "屏风"], panels, { sec: (h) => h.area(panels[1]) });
})();
alias("room-divider", "screen-divider");
const rug = (() => {
  const body = P.rect(4, 5, 16, 14, 1);
  const inner = P.rect(7, 8, 10, 8, 0.75);
  const fringe = [7, 10, 14, 17].flatMap((x) => [P.line(x, 2.5, x, 5), P.line(x, 19, x, 21.5)]);
  return mk("rug", ["rug", "carpet", "area rug", "floor covering", "地毯", "块毯"], [body, inner, ...fringe], { solid: [body], knock: [inner] });
})();
alias("rug", "carpet");
{
  const mat = P.rect(2.5, 8, 19, 9, 2);
  const word = [P.line(7, 12.5, 17, 12.5)];
  mk("floor-mat", ["floor mat", "door mat", "doormat", "welcome mat", "地垫"], [mat, ...word], { solid: [mat], knock: word });
}
{
  const rod = P.line(2, 3, 22, 3);
  const left = P.d("M4 3v17.5c2.5 0 3.5-1 4-3.5-1-3-1.5-8 0-14");
  const right = P.d("M20 3v17.5c-2.5 0-3.5-1-4-3.5 1-3 1.5-8 0-14");
  const ties = [P.line(4, 14.5, 8, 14.5), P.line(16, 14.5, 20, 14.5)];
  mk("curtain", ["curtain", "drapes", "window curtain", "drapery", "窗帘", "布帘"], [rod, left, right, ...ties], {
    sec: (h) => h.union(h.areaD("M4 3v17.5c2.5 0 3.5-1 4-3.5-1-3-1.5-8 0-14Z"), h.areaD("M20 3v17.5c-2.5 0-3.5-1-4-3.5 1-3 1.5-8 0-14Z")),
  });
}
{
  const head0 = P.rect(3, 3, 18, 3, 1);
  const slats = [9, 12, 15, 18].map((y) => P.line(4, y, 20, y));
  const cord = P.line(17, 6, 17, 21);
  const pull = P.circle(17, 21, 0.75);
  mk("blinds", ["blinds", "venetian blinds", "window blinds", "slats", "百叶帘", "百叶窗"], [head0, ...slats, cord], { solid: [head0] });
}
{
  const roll = P.rect(3, 3, 18, 3, 1.5);
  const shade = P.d("M4.5 6v10.5h15V6");
  const bar = P.line(4, 16.5, 20, 16.5);
  const pull = [P.line(12, 16.5, 12, 19.5), P.circle(12, 20.5, 1)];
  mk("shades", ["shades", "roller blind", "blackout shade", "window shade", "遮光帘", "卷帘"], [roll, shade, bar, ...pull], {
    solid: [roll],
    sec: (h) => h.areaD("M4.5 6v10.5h15V6Z"),
  });
}
{
  const body = P.d("M5 5c2.5 1 11.5 1 14 0-1 2.5-1 11.5 0 14-2.5-1-11.5-1-14 0 1-2.5 1-11.5 0-14Z");
  const tuft = P.dot(12, 12, 0.6);
  const seams = [P.d("M8 9c1.5 2 1.5 4 0 6"), P.d("M16 9c-1.5 2-1.5 4 0 6")];
  mk("cushion", ["cushion", "throw pillow", "scatter cushion", "sofa cushion", "坐垫", "靠垫"], [body, tuft], { solid: [body], knock: [tuft], kw: 2 });
}
const pillow = (() => {
  const body = P.d("M3.5 9c0-1.5 1-2.5 2.5-2.5 3 .75 9 .75 12 0 1.5 0 2.5 1 2.5 2.5 -.75 2-.75 4 0 6 0 1.5-1 2.5-2.5 2.5-3-.75-9-.75-12 0-1.5 0-2.5-1-2.5-2.5.75-2 .75-4 0-6Z");
  const crease = P.d("M8 12c2.5-.75 5.5-.75 8 0");
  return mk("pillow", ["pillow", "bed pillow", "head rest", "sleep", "枕头", "睡枕"], [body, crease], { solid: [body], knock: [crease] });
})();
alias("pillow", "pillow-2");
{
  const blanket = P.d("M4 4h16v12.5c-2 1.5-4 1.5-5.5 0-1.5-1.5-3.5-1.5-5 0S5.5 18 4 16.5Z");
  const fold = P.line(4, 9, 20, 9);
  const fringe = [6, 9, 12, 15, 18].map((x) => P.line(x, 19, x, 21.5));
  mk("throw-blanket", ["throw blanket", "throw", "sofa blanket", "fleece", "沙发毯"], [blanket, fold, ...fringe.slice(1, 4)], { solid: [blanket], knock: [fold] });
}
{
  const frame = P.rect(3, 4, 18, 14, 1.25);
  const hill = P.poly([[5.5, 15.5], [10, 10], [13, 13], [15, 11], [18.5, 15.5]], true);
  const sun = P.circle(16, 7.5, 1.25);
  const nail = P.poly([[9, 4], [12, 1.75], [15, 4]]);
  mk("wall-art", ["wall art", "painting", "artwork", "canvas", "挂画"], [frame, hill, sun, nail], { solid: [frame], knock: [hill, sun] });
}
{
  const frame = P.rect(4.5, 2.5, 15, 19, 1.5);
  const mat = P.rect(7.5, 5.5, 9, 13, 0.75);
  const person = [P.circle(12, 10, 1.75), P.d("M9 16.5a3 3 0 0 1 6 0")];
  mk("photo-frame", ["photo frame", "picture frame", "frame", "portrait", "相框", "照片框"], [frame, mat, ...person], {
    solid: [frame],
    knock: [mat],
    fill: (h) => h.union(h.sub(h.union(h.area(frame), bands(h, [frame])), h.rrect(6.75, 4.75, 10.5, 14.5, 1.25)), h.disc(12, 10, 2.25), h.band(person[1], 2.5)),
    sec: (h) => h.area(mat),
  });
}
{
  // Pendulum wall clock, so it doesn't read as a plain clock face.
  const body = P.rect(6, 2.5, 12, 19, 5);
  const face = P.circle(12, 8.5, 3.5);
  const hands = P.poly([[12, 6.75], [12, 8.5], [13.5, 9.25]]);
  const pendulum = [P.line(12, 13, 12, 16.5), P.circle(12, 17.75, 1.25)];
  mk("clock-wall", ["wall clock", "pendulum clock", "clock", "time", "挂钟", "壁钟"], [body, face, hands, ...pendulum], {
    solid: [body],
    knock: [face, hands, ...pendulum],
  });
}
const VASE = "M9 3h6v2.5c0 1-1 1.75-1 3 0 1.5 3.5 3.5 3.5 7.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5c0-4 3.5-6 3.5-7.5 0-1.25-1-2-1-3Z";
const vase = (() => {
  const body = P.d(VASE);
  const band = P.line(8.5, 14.5, 15.5, 14.5);
  return mk("vase", ["vase", "flower vase", "decor", "pottery", "花瓶", "瓶子"], [body, band], { solid: [body], knock: [band] });
})();
{
  const pot = P.d("M5.5 12.5h13l-1.75 8a1 1 0 0 1-1 .75h-7.5a1 1 0 0 1-1-.75Z");
  const rim = P.line(4.5, 12.5, 19.5, 12.5);
  const leaves = [P.d("M12 12.5V7"), P.d("M12 9c-3 0-5-1.5-5.5-5 3 0 5 1.75 5.5 5Z"), P.d("M12 10.5c2.5 0 4.5-1.25 5-4.25-2.75 0-4.5 1.5-5 4.25Z")];
  mk("planter", ["planter", "plant pot", "flower pot", "pot plant", "花盆", "盆栽"], [pot, rim, ...leaves], { solid: [pot, leaves[1], leaves[2]] });
}
{
  const candle = P.rect(9.5, 10, 5, 7, 1);
  const flame = P.d(flameD(12, 6.25, 0.85));
  const holder = P.d("M5 17h14l-1.5 2.5h-11Z");
  const stem = P.line(12, 19.5, 12, 21.5);
  mk("candle-holder", ["candle holder", "candlestick", "candle", "candelabra", "烛台"], [candle, flame, holder, P.line(8, 21.5, 16, 21.5), stem], {
    solid: [flame, holder],
    sec: (h) => h.area(candle),
  });
}

// =====================================================================
// §4 Bedroom
// =====================================================================
/** Front-on bed: headboard, mattress, `pillows` pillows, legs. */
function bedParts(x0 = 2.5, x1 = 21.5, pillows = 2) {
  const head0 = P.d(`M${x0} 13V6.5a2 2 0 0 1 2-2h${x1 - x0 - 4}a2 2 0 0 1 2 2V13`);
  const mattress = P.rect(x0, 13, x1 - x0, 5, 1.25);
  const lg = legs(18, 20.5, x0 + 1, x1 - 1);
  const w = (x1 - x0 - 3) / pillows;
  const pls = [];
  for (let i = 0; i < pillows; i++) pls.push(P.rect(+(x0 + 1.5 + i * w + 0.5).toFixed(2), 9, +(w - 1).toFixed(2), 2.5, 1));
  return { head0, mattress, lg, pls };
}
const bedDef = (name, tags, x0, x1, pillows) => {
  const { head0, mattress, lg, pls } = bedParts(x0, x1, pillows);
  return mk(name, tags, [head0, mattress, ...pls, ...lg], { solid: [mattress, ...pls] });
};
{
  // Side view with a sleeper, the generic "bed".
  const frame = [P.line(2.5, 6, 2.5, 20.5), P.poly([[2.5, 15.5], [21.5, 15.5], [21.5, 20.5]])];
  const mattress = P.rect(2.5, 12, 19, 3.5, 1);
  const pl = P.rect(4.5, 9.5, 4, 2.5, 1);
  const blanket = P.d("M10 12c0-1.5 1-2.5 2.5-2.5h7a2 2 0 0 1 2 2v.5");
  mk("bed", ["bed", "bedroom", "sleep", "rest", "床", "睡床"], [...frame, mattress, pl, blanket], { solid: [mattress, pl] });
}
bedDef("single-bed", ["single bed", "twin bed", "one person bed", "bed", "单人床"], 6, 18, 1);
const doubleBed = bedDef("double-bed", ["double bed", "full bed", "two person bed", "bed", "双人床"], 2.5, 21.5, 2);
// Queen reads the same as double at 24px (alias); king adds a crown in the badge zone.
alias("double-bed", "queen-bed");
badge(doubleBed, [rp([[14.5, 21], [14.5, 15], [16.5, 17], [18, 14.5], [19.5, 17], [21.5, 15], [21.5, 21]], 0.4)], {
  name: "king-bed",
  tags: ["king bed", "king size", "bed", "extra large bed", "特大床"],
});
{
  const posts = [P.line(4, 2.5, 4, 21.5), P.line(20, 2.5, 20, 21.5)];
  const bunks = [P.rect(4, 7.5, 16, 3, 1), P.rect(4, 16, 16, 3, 1)];
  const pls = [P.rect(6, 5, 3.5, 2.5, 1), P.rect(6, 13.5, 3.5, 2.5, 1)];
  const ladder = [P.line(16, 10.5, 16, 16)];
  mk("bunk-bed", ["bunk bed", "double decker", "kids bed", "dorm bed", "上下铺"], [...posts, ...bunks, ...pls], { solid: [...bunks, ...pls] });
}
{
  const posts = [P.line(4, 2.5, 4, 21.5), P.line(20, 2.5, 20, 21.5)];
  const bunk = P.rect(4, 7, 16, 3, 1);
  const pl = P.rect(6, 4.5, 3.5, 2.5, 1);
  const desk = P.d("M7 15h8.5v6.5");
  const ladder = [P.line(17, 10, 17, 21.5), P.line(17, 13.5, 20, 13.5), P.line(17, 17.5, 20, 17.5)];
  mk("loft-bed", ["loft bed", "high sleeper", "bed with desk", "mezzanine bed", "高架床"], [...posts, bunk, pl, desk, ...ladder.slice(1)], {
    solid: [bunk, pl],
  });
}
{
  const frame = P.rect(3, 6, 18, 11, 1.5);
  const bars = [7, 10, 14, 17].map((x) => P.line(x, 6.5, x, 16.5));
  const lg = legs(17, 21, 4.5, 19.5);
  const mobile = [P.line(12, 2, 12, 4), P.circle(12, 4.5, 0.01)];
  mk("crib", ["crib", "cot", "baby bed", "nursery", "婴儿床"], [frame, ...bars, ...lg], { sec: (h) => h.area(frame) });
  alias("crib", "baby-bed");
}
const mattress = (() => {
  const top = P.d("M2.5 10l4-3h11l4 3Z");
  const body = P.rect(2.5, 10, 19, 7, 1.25);
  const quilt = [P.dot(7, 13.5, 0.5), P.dot(12, 13.5, 0.5), P.dot(17, 13.5, 0.5)];
  return mk("mattress", ["mattress", "bed mattress", "spring mattress", "bed", "床垫", "弹簧床垫"], [top, body, ...quilt], {
    solid: [body],
    knock: quilt,
  });
})();
{
  const topper = P.rect(2.5, 7.5, 19, 3, 1.5);
  const body = P.rect(2.5, 12.5, 19, 6.5, 1.25);
  const quilt = [P.dot(7, 15.75, 0.5), P.dot(12, 15.75, 0.5), P.dot(17, 15.75, 0.5)];
  mk("mattress-topper", ["mattress topper", "mattress pad", "memory foam", "topper", "床垫垫层"], [topper, body, ...quilt], {
    solid: [topper],
    sec: (h) => h.area(topper),
  });
}
{
  const body = P.d("M3 6.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12.5c-1.5 1-3 1-4.5 0s-3-1-4.5 0-3 1-4.5 0-3-1-4.5 0Z");
  const seams = [P.line(3.5, 10.5, 20.5, 10.5), P.line(3.5, 15, 20.5, 15)];
  mk("duvet", ["duvet", "comforter", "doona", "down quilt", "羽绒被", "被芯"], [body, ...seams], { solid: [body], knock: seams });
}
{
  const body = P.rect(3, 3, 18, 18, 1.5);
  const grid = [P.line(9, 3.5, 9, 20.5), P.line(15, 3.5, 15, 20.5), P.line(3.5, 9, 20.5, 9), P.line(3.5, 15, 20.5, 15)];
  const diag = [P.line(9, 9, 15, 15), P.line(15, 9, 9, 15)];
  mk("quilt", ["quilt", "patchwork", "bedspread", "coverlet", "被子", "拼布被"], [body, ...grid, ...diag], { solid: [body], knock: [...grid, ...diag] });
}
const blanket = (() => {
  const layers = [P.rect(3, 14.5, 18, 5, 1.5), P.rect(4.5, 9.5, 15, 5, 1.5), P.rect(6, 4.5, 12, 5, 1.5)].map(asD);
  return mk("blanket", ["blanket", "folded blanket", "wool blanket", "bedding", "毯子", "毛毯"], layers, { solid: layers, kw: 1.5 });
})();
{
  const sheet = P.d("M3 6h18v8.5H8.5a2.5 2.5 0 0 0 0 5H21");
  const fold = P.d("M3 6v11a2.5 2.5 0 0 0 2.5 2.5h3");
  mk("bed-sheet", ["bed sheet", "flat sheet", "linen", "bedding", "床单"], [sheet, fold], {
    sec: (h) => h.areaD("M3 6h18v8.5H8.5a2.5 2.5 0 0 0 0 5H5.5A2.5 2.5 0 0 1 3 17Z"),
  });
}
{
  const top = P.rect(3, 8, 18, 6, 2);
  const elastic = P.d("M3.5 13c0 3.5 1 5 2.5 5.5h12c1.5-.5 2.5-2 2.5-5.5");
  const gathers = [P.line(5.5, 16, 6, 18), P.line(18.5, 16, 18, 18)];
  mk("fitted-sheet", ["fitted sheet", "elastic sheet", "bed linen", "mattress cover", "床笠"], [top, elastic, ...gathers], {
    solid: [top],
    sec: (h) => h.area(top),
  });
}
{
  const { head0, lg } = bedParts();
  const cover = P.d("M2.5 11h19v7.5c-2 1-4 1-6 0s-4-1-6 0-4 1-7 0Z");
  mk("bed-cover", ["bed cover", "bedspread", "coverlet", "bed throw", "床罩"], [head0, cover, ...lg], { solid: [cover] });
}
{
  const board = P.d("M3 13V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6Z");
  const tufts = [P.dot(8, 8.5, 0.5), P.dot(12, 8.5, 0.5), P.dot(16, 8.5, 0.5)];
  const legs0 = legs(13, 16, 4.5, 19.5);
  const floor = P.line(2, 20, 22, 20);
  const mattressL = P.d("M6 16h12");
  mk("headboard", ["headboard", "bed head", "upholstered headboard", "bed frame", "床头板", "床头"], [board, ...tufts, ...legs0, mattressL], {
    solid: [board],
    knock: tufts,
  });
}
const bedsideTable = (() => {
  const body = P.rect(5, 10, 14, 9, 1.25);
  const split = P.line(5.5, 14.5, 18.5, 14.5);
  const pulls = [P.line(10.5, 12.25, 13.5, 12.25), P.line(10.5, 16.75, 13.5, 16.75)];
  const lg = legs(19, 21.5, 6.5, 17.5);
  const lamp = P.d("M8.5 7.5 9.5 3.5h5l1 4Z");
  const lampL = P.line(12, 7.5, 12, 10);
  return mk("bedside-table", ["bedside table", "nightstand", "night table", "bedside", "床头柜"], [body, split, ...pulls, ...lg, lamp, lampL], {
    solid: [body, lamp],
    knock: [split, ...pulls],
  });
})();
alias("bedside-table", "nightstand");
{
  const shade = P.d("M7.5 3h9l2.5 7h-14Z");
  const stem = P.line(12, 10, 12, 18);
  const base = P.rect(7.5, 18, 9, 3, 1.5);
  const glow = [P.line(4, 13, 2.5, 14.5), P.line(20, 13, 21.5, 14.5)];
  mk("bedside-lamp", ["bedside lamp", "table lamp", "night lamp", "reading lamp", "台灯"], [shade, stem, base, ...glow], { solid: [shade, base] });
}
const wardrobe = (() => {
  const body = P.rect(4, 2.5, 16, 17, 1.5);
  const split = P.line(12, 3, 12, 19);
  const knobs = [P.line(10, 9.5, 10, 12), P.line(14, 9.5, 14, 12)];
  const lg = legs(19.5, 21.5, 6, 18);
  return mk("wardrobe", ["wardrobe", "closet", "armoire", "clothes cabinet", "衣橱", "衣柜"], [body, split, ...knobs, ...lg], { solid: [body], knock: [split, ...knobs] });
})();
alias("wardrobe", "closet");
{
  const body = P.rect(6.5, 2.5, 11, 17, 1);
  const doors = [P.poly([[6.5, 3], [2.5, 4.5], [2.5, 18.5], [6.5, 19]], true), P.poly([[17.5, 3], [21.5, 4.5], [21.5, 18.5], [17.5, 19]], true)];
  const rail = P.line(7, 6, 17, 6);
  const clothes = [P.d("M9 6v8"), P.d("M12 6v10"), P.d("M15 6v6")];
  mk("open-closet", ["open closet", "open wardrobe", "clothes", "closet doors", "打开衣柜"], [body, ...doors, rail, ...clothes], {
    sec: (h) => h.union(doors.map((d) => h.area(d))),
  });
}
{
  const room = P.d("M3 21.5V6l9-3.5L21 6v15.5");
  const rails = [P.line(6, 9, 18, 9)];
  const hangers = [8, 12, 16].map((x) => P.d(`M${x} 9v1.5l-2 2.5h4l-2-2.5`));
  const shelf = P.line(6, 17, 18, 17);
  const boxes = [P.rect(7, 18.5, 3, 3, 0.5), P.rect(14, 18.5, 3, 3, 0.5)];
  mk("walk-in-closet", ["walk in closet", "dressing room", "closet room", "wardrobe room", "衣帽间"], [room, ...rails, ...hangers, shelf, ...boxes], {
    solid: boxes,
    sec: (h) => h.areaD("M3 21.5V6l9-3.5L21 6v15.5Z"),
  });
}
const hangerD = (cx, y, w) => `M${cx - 1.5} ${y - 3.5}a1.5 1.5 0 1 1 1.5 1.5v1.5L${cx + w} ${y + 3}H${cx - w}L${cx} ${y - 0.5}`;
{
  const frame = P.d("M4 21.5V3.5h16v18");
  const feet = [P.line(2.5, 21.5, 5.5, 21.5), P.line(18.5, 21.5, 21.5, 21.5)];
  const clothes = [P.d("M7 3.5v3l-1.5 2v6h4v-6l-1.5-2"), P.d("M13 3.5v3l-1.5 2v8h4v-8l-1.5-2")];
  mk("clothes-rack", ["clothes rack", "garment rack", "clothing rail", "coat rack", "衣架"], [frame, ...feet, P.line(7, 3.5, 7, 6.5), P.line(13, 3.5, 13, 6.5), P.rect(5.5, 7, 3.5, 7, 1), P.rect(11.5, 7, 3.5, 9, 1)], {
    sec: (h) => h.union(h.rrect(5.5, 7, 3.5, 7, 1), h.rrect(11.5, 7, 3.5, 9, 1)),
  });
}
{
  const hk = P.d("M10 6.5a2 2 0 1 1 2 2v2");
  const body = P.poly([[12, 10.5], [21.5, 17], [2.5, 17]], true);
  const bar = P.line(5, 17, 19, 17);
  mk("hanger", ["hanger", "coat hanger", "clothes hanger", "wardrobe", "衣架", "挂衣架"], [hk, body], { sec: (h) => h.area(body) });
}
{
  const mirror = P.d("M7 11V7a5 5 0 0 1 10 0v4");
  const top = P.rect(2.5, 11, 19, 3, 1.25);
  const body = P.rect(4, 14, 16, 5, 1);
  const split = P.line(12, 14.5, 12, 18.5);
  const lg = legs(19, 21.5, 5.5, 18.5);
  mk("vanity", ["vanity", "dressing table", "makeup table", "vanity table", "梳妆台", "化妆台"], [mirror, top, body, split, ...lg], {
    solid: [top, body],
    knock: [split],
    sec: (h) => h.union(h.areaD("M7 11V7a5 5 0 0 1 10 0v4Z"), h.area(body)),
  });
  alias("vanity", "dressing-table");
}
{
  const lid = P.d("M3.5 10.5l2-5h13l2 5Z");
  const box = P.rect(3.5, 10.5, 17, 9, 1.25);
  const clasp = P.rect(10.5, 9.5, 3, 3, 0.75);
  const gem = P.poly([[10, 15], [12, 13.25], [14, 15], [12, 17.5]], true);
  mk("jewelry-box", ["jewelry box", "jewellery box", "trinket box", "ring box", "首饰盒"], [lid, box, clasp, gem], {
    solid: [lid, box],
    knock: [gem],
    fill: (h) => h.union(h.sub(h.union(h.area(lid), h.area(box), bands(h, [lid, box])), h.rrect(9.75, 8.75, 4.5, 4.5, 1), bands(h, [gem], 1.5)), h.rrect(10.5, 9.5, 3, 3, 0.75)),
  });
}
alias("alarm", "alarm-clock");
{
  const mask = P.d("M2.5 10c0-2 2-3 4.5-3 2.5 0 3.5 1.5 5 1.5S14.5 7 17 7c2.5 0 4.5 1 4.5 3 0 3.5-2 5.5-4.5 5.5-2.5 0-3.5-2-5-2s-2.5 2-5 2c-2.5 0-4.5-2-4.5-5.5Z");
  const lashes = [P.d("M5.5 11.5c1 1 2.5 1 3.5 0"), P.d("M15 11.5c1 1 2.5 1 3.5 0")];
  const z = P.poly([[16, 18], [19.5, 18], [16, 21.5], [19.5, 21.5]]);
  mk("sleep-mask", ["sleep mask", "eye mask", "blindfold", "eyeshade", "眼罩"], [mask, ...lashes, z], { solid: [mask], knock: lashes });
}
{
  const net = P.d("M12 2.5 4 10v11.5h16V10Z");
  const mesh = [P.line(8, 10, 8, 21), P.line(12, 6, 12, 21), P.line(16, 10, 16, 21), P.line(4.5, 15, 19.5, 15)];
  const bed = P.line(2.5, 21.5, 21.5, 21.5);
  mk("mosquito-net", ["mosquito net", "bed net", "canopy net", "insect net", "蚊帐"], [net, ...mesh, bed], {
    sec: (h) => h.areaD("M12 2.5 4 10v11.5h16V10Z"),
  });
}
alias("bench", "bedroom-bench");
{
  const basket = P.d("M4 9h16l-1.75 10.5a1.5 1.5 0 0 1-1.5 1.25H7.25a1.5 1.5 0 0 1-1.5-1.25Z");
  const weave = [P.line(6, 13, 18, 13), P.line(6.5, 16.5, 17.5, 16.5)];
  const clothes = P.d("M7 9c.5-2.5 2-4 4-4 1.5 0 2 1 3 1s1.5-1.5 3-1c1 .5 1.5 2 1.5 4");
  mk("laundry-basket", ["laundry basket", "hamper", "clothes basket", "laundry", "脏衣篮"], [basket, ...weave, clothes], {
    solid: [basket],
    knock: weave,
  });
}

// =====================================================================
// §5 Dining Room
// =====================================================================
const diningTable = (() => {
  const top = P.rect(2.5, 9, 19, 3, 1.25);
  const lg = legs(12, 20.5, 4.5, 19.5);
  const apron = P.line(4.5, 14.5, 19.5, 14.5);
  return mk("dining-table", ["dining table", "dinner table", "table", "kitchen table", "餐桌"], [top, ...lg, apron], { solid: [top] });
})();
const chairParts = (dx = 0, flip = false) => {
  const s = flip ? -1 : 1;
  const x = (v) => +(12 + (v - 12) * s + dx).toFixed(2);
  return [P.line(x(7), 2.5, x(7), 21), P.line(x(7), 12.5, x(17), 12.5), P.line(x(16), 12.5, x(16), 21), P.line(x(7), 6.5, x(7), 6.5)];
};
const diningChair = (() => {
  const back = P.rect(6, 3, 3, 9.5, 1.5);
  const seat = P.rect(6, 11.5, 12, 3, 1.25);
  const lg = [P.line(7.5, 14.5, 7.5, 21), P.line(16.5, 14.5, 16.5, 21)];
  return mk("dining-chair", ["dining chair", "chair", "kitchen chair", "side chair", "餐椅"], [back, seat, ...lg], { solid: [back, seat] });
})();
{
  const top = P.rect(7, 10, 10, 2.5, 1.25);
  const tl = legs(12.5, 20.5, 8.5, 15.5);
  const chairL = [P.line(2.5, 6, 2.5, 20.5), P.line(2.5, 13, 5.5, 13), P.line(5.5, 13, 5.5, 20.5)];
  const chairR = [P.line(21.5, 6, 21.5, 20.5), P.line(21.5, 13, 18.5, 13), P.line(18.5, 13, 18.5, 20.5)];
  mk("dining-set", ["dining set", "table and chairs", "dinette", "dining furniture", "餐桌椅"], [top, ...tl, ...chairL, ...chairR], { solid: [top] });
}
{
  const top = ell(12, 9, 9.5, 3);
  const stem = P.line(12, 12, 12, 19.5);
  const base = P.line(7.5, 20.5, 16.5, 20.5);
  mk("round-table", ["round table", "circular table", "pedestal table", "table", "圆桌"], [top, stem, base], { solid: [top] });
}
{
  const top = P.poly([[5, 7], [22, 7], [19, 12], [2, 12]], true);
  const lg = [P.line(3.5, 12, 3.5, 20), P.line(17.5, 12, 17.5, 20), P.line(20.5, 9.5, 20.5, 16.5)];
  mk("rectangular-table", ["rectangular table", "long table", "table", "oblong table", "长桌"], [top, ...lg], { solid: [top] });
}
{
  const top = ell(12, 5.5, 7.5, 2.5);
  const stem = P.line(12, 8, 12, 19.5);
  const rest = P.line(8.5, 14.5, 15.5, 14.5);
  const base = P.line(7, 21, 17, 21);
  mk("bar-table", ["bar table", "high table", "pub table", "bistro table", "高脚桌"], [top, stem, rest, base], { solid: [top] });
}
{
  const seat = ell(12, 4.5, 6, 2);
  const lg = [P.line(8.5, 6, 6.5, 21.5), P.line(15.5, 6, 17.5, 21.5)];
  const rings = [P.line(7.25, 15, 16.75, 15)];
  const backrest = P.line(12, 6.5, 12, 9);
  mk("bar-stool", ["bar stool", "counter stool", "high stool", "stool", "吧凳"], [seat, ...lg, ...rings], { solid: [seat] });
}
{
  const back = P.d("M7 11V4.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2V11");
  const tray = P.rect(4, 10, 16, 3, 1.25);
  const lg = [P.line(7, 13, 4.5, 21.5), P.line(17, 13, 19.5, 21.5)];
  const rung = P.line(6, 17.5, 18, 17.5);
  mk("high-chair", ["high chair", "baby chair", "feeding chair", "toddler seat", "儿童餐椅"], [back, tray, ...lg, rung], {
    solid: [tray],
    sec: (h) => h.areaD("M7 11V4.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2V11Z"),
  });
}
{
  const { t, lg } = tableParts(2.5, 21.5, 11, 20.5);
  const runner = P.rect(8.5, 8, 7, 7.5, 0.5);
  const tassels = [P.line(10, 15.5, 10, 18.5), P.line(14, 15.5, 14, 18.5)];
  mk("table-runner", ["table runner", "runner", "table linen", "table decor", "桌旗"], [t, ...lg, runner, ...tassels], {
    solid: [runner],
    sep: [runner],
  });
}
{
  const cloth = P.d("M2.5 9h19l-1.5 9.5c-1 1-2 1-3 0s-2-1-3 0-2 1-3 0-2-1-3 0-2 1-3 0Z");
  const lg = legs(18.5, 21.5, 5.5, 18.5);
  const fold = P.line(12, 9.5, 12, 17.5);
  mk("tablecloth", ["tablecloth", "table cloth", "table linen", "table cover", "桌布", "台布"], [cloth, ...lg, fold], { solid: [cloth], knock: [fold] });
}
{
  const mat = P.rect(2.5, 5, 19, 14, 2);
  const plate = P.circle(12, 12, 4);
  const fork = P.line(5.5, 8.5, 5.5, 15.5);
  const knife = P.line(18.5, 8.5, 18.5, 15.5);
  mk("placemat", ["placemat", "place mat", "table mat", "dining mat", "餐垫", "桌垫"], [mat, plate, fork, knife], { solid: [mat], knock: [plate, fork, knife] });
}
{
  const napkin = P.poly([[3, 6], [21, 6], [12, 20]], true);
  const fold = P.line(12, 6.5, 12, 19);
  mk("napkin", ["napkin", "serviette", "table napkin", "cloth napkin", "餐巾", "餐巾布"], [napkin, fold], { solid: [napkin], knock: [fold] });
}
{
  const roll = P.rect(2.5, 9, 19, 6, 3);
  const ring = P.rect(9.5, 6.5, 5, 11, 1.75);
  const tails = [P.line(5.5, 15, 4, 19), P.line(18.5, 15, 20, 19)];
  mk("napkin-ring", ["napkin ring", "serviette ring", "napkin holder", "table setting", "餐巾扣", "餐巾环"], [roll, ring, ...tails], {
    fill: (h) => h.union(h.sub(h.union(h.area(roll), bands(h, [roll, ...tails])), h.rrect(8, 5, 8, 14, 2.5)), h.rrect(8.75, 5.75, 6.5, 12.5, 2.25)),
    sec: (h) => h.area(roll),
  });
}
const servingCart = (() => {
  const shelves = [P.line(4, 7, 18, 7), P.line(4, 14, 18, 14)];
  const posts = [P.line(4.5, 7, 4.5, 18), P.line(17.5, 4, 17.5, 18)];
  const handle = P.line(17.5, 4, 20.5, 4);
  const wheels = [P.circle(6, 19.5, 1.75), P.circle(16, 19.5, 1.75)];
  const items = [P.rect(7, 3.5, 3, 3.5, 0.75), P.circle(13, 11.5, 2)];
  return mk("serving-cart", ["serving cart", "bar cart", "trolley", "tea cart", "餐车"], [...shelves, ...posts, handle, ...wheels, ...items], {
    solid: [...wheels, ...items],
  });
})();
alias("serving-cart", "trolley");
{
  const bowl = P.d("M2.5 12h19a9.5 8 0 0 1-19 0Z");
  const fruit = [P.circle(8, 9, 2.5), P.circle(13.5, 8, 3), P.circle(17.5, 10, 1.75)];
  const stem = P.line(13.5, 5, 14.5, 3);
  mk("fruit-bowl", ["fruit bowl", "bowl of fruit", "fruit", "centerpiece", "果盘"], [bowl, ...fruit, stem], {
    solid: [bowl],
    sep: [],
    sec: (h) => h.union(fruit.map((f) => h.area(f))),
  });
}
{
  const { t, lg } = tableParts(2.5, 21.5, 14, 21);
  const v = T("M9 3h6v2.5c0 1-1 1.75-1 3 0 1.5 3.5 3.5 3.5 7.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5c0-4 3.5-6 3.5-7.5 0-1.25-1-2-1-3Z", { s: 0.5, at: [12, 13.75] });
  const flower = [P.line(12, 5.5, 12, 8), P.circle(12, 3.75, 1.75)];
  mk("vase-table", ["vase on table", "table vase", "flower arrangement", "centerpiece", "桌面花瓶", "插花"], [t, ...lg, v, ...flower], { solid: [t, v, flower[1]] });
}
{
  const { t, lg } = tableParts(2.5, 21.5, 15, 21);
  const candles = [P.rect(7, 9, 3, 6, 0.75), P.rect(14, 7, 3, 8, 0.75)];
  const flames = [P.d(flameD(8.5, 6.25, 0.6)), P.d(flameD(15.5, 4.25, 0.6))];
  mk("candle-table", ["candles on table", "candlelight dinner", "table candles", "romantic dinner", "烛光晚餐"], [t, ...lg, ...candles, ...flames], {
    solid: [t, ...flames],
    sec: (h) => h.union(candles.map((c) => h.area(c))),
  });
}
{
  const plate = P.circle(12, 12, 6.5);
  const inner = P.circle(12, 12, 3.5);
  const fork = [P.line(3, 4, 3, 20.5), P.d("M1.75 4v3.5a1.25 1.25 0 0 0 2.5 0V4")];
  const knife = P.d("M21 20.5V4c-1.5 1-2 3-2 6h2");
  mk("dinner-setting", ["dinner setting", "place setting", "plate and cutlery", "table setting", "餐具摆台"], [plate, inner, P.line(3, 4, 3, 20.5), knife], {
    sec: (h) => h.sub(h.disc(12, 12, 6.5), h.disc(12, 12, 3.5)),
  });
}

// =====================================================================
// §6 Kitchen
// =====================================================================
{
  const top = P.poly([[5, 6], [21.5, 6], [19, 10], [2.5, 10]], true);
  const body = P.rect(3.5, 10, 15, 9.5, 1);
  const side = P.poly([[18.5, 10], [21, 6.5], [21, 15.5], [18.5, 19.5]]);
  const doors = [P.line(8.5, 10.5, 8.5, 19), P.line(13.5, 10.5, 13.5, 19)];
  const stools = [P.line(6, 21.5, 6, 19.5)];
  mk("kitchen-island", ["kitchen island", "island", "breakfast bar", "kitchen counter", "中岛"], [top, body, side, ...doors], {
    solid: [top, body],
    knock: doors,
  });
}
const kitchenCounter = (() => {
  const top = P.rect(2, 10, 20, 2.5, 1);
  const base = P.rect(3, 12.5, 18, 8.5, 1);
  const doors = [P.line(9, 13, 9, 20.5), P.line(15, 13, 15, 20.5)];
  const items = [P.rect(5, 6, 3, 4, 0.75), P.d("M12.5 10V7.5h5V10")];
  return mk("kitchen-counter", ["kitchen counter", "countertop", "worktop", "counter", "操作台"], [top, base, ...doors, ...items], {
    solid: [top, base],
    knock: doors,
  });
})();
alias("kitchen-counter", "countertop");
{
  const wall = P.rect(2.5, 3, 19, 11, 1);
  const tiles = [P.line(3, 6.75, 21, 6.75), P.line(3, 10.25, 21, 10.25), P.line(8, 3.5, 8, 6.75), P.line(14, 3.5, 14, 6.75), P.line(11, 6.75, 11, 10.25), P.line(17, 6.75, 17, 10.25), P.line(8, 10.25, 8, 13.5), P.line(14, 10.25, 14, 13.5)];
  const counter = P.rect(2, 14, 20, 2.5, 1);
  const base = P.d("M3 16.5v5h18v-5");
  mk("backsplash", ["backsplash", "splashback", "kitchen tiles", "wall tiles", "挡水板", "厨房墙砖"], [wall, ...tiles, counter, base], {
    solid: [wall, counter],
    knock: tiles,
  });
}
{
  const upper = P.rect(3, 2.5, 18, 6.5, 1);
  const base = P.rect(3, 12.5, 18, 9, 1);
  const splits = [P.line(12, 3, 12, 8.5), P.line(12, 13, 12, 21)];
  const knobs = [P.dot(10, 6.5, 0.5), P.dot(14, 6.5, 0.5), P.dot(10, 15, 0.5), P.dot(14, 15, 0.5)];
  mk("kitchen-cabinet", ["kitchen cabinet", "kitchen cupboard", "cabinets", "kitchen units", "橱柜"], [upper, base, ...splits, ...knobs], {
    solid: [upper, base],
    knock: [...splits, ...knobs],
  });
}
{
  const wall = P.line(2, 3, 22, 3);
  const body = P.rect(3.5, 3, 17, 9, 1);
  const splits = [P.line(12, 3.5, 12, 11.5)];
  const knobs = [P.line(10, 8, 10, 10), P.line(14, 8, 14, 10)];
  const counter = P.d("M2 19h20");
  mk("upper-cabinet", ["upper cabinet", "wall cabinet", "wall cupboard", "overhead cabinet", "吊柜"], [wall, body, ...splits, ...knobs, counter], {
    solid: [body],
    knock: [...splits, ...knobs],
  });
}
{
  const top = P.line(2, 9.5, 22, 9.5);
  const body = P.rect(3.5, 9.5, 17, 11, 1);
  const drawerL = P.line(4, 13, 20, 13);
  const splits = [P.line(12, 13, 12, 20)];
  const knobs = [P.line(10.5, 11.25, 13.5, 11.25), P.line(10, 15, 10, 17), P.line(14, 15, 14, 17)];
  mk("lower-cabinet", ["lower cabinet", "base cabinet", "floor cabinet", "kitchen base unit", "地柜"], [top, body, drawerL, ...splits, ...knobs], {
    solid: [body],
    knock: [drawerL, ...splits, ...knobs],
  });
}
{
  const frame = P.d("M3.5 21.5V2.5h17v19");
  const shelves = [P.line(3.5, 8.5, 20.5, 8.5), P.line(3.5, 15, 20.5, 15)];
  const jars = [P.rect(6, 4, 3.5, 4.5, 1), P.rect(12, 5, 3, 3.5, 0.75), P.rect(6, 11, 3, 4, 0.75), P.rect(11, 10.5, 6, 4.5, 1), P.rect(7, 17, 4, 4.5, 1), P.rect(14, 18, 3.5, 3.5, 0.75)];
  mk("pantry-shelf", ["pantry shelf", "pantry", "food shelf", "larder", "储物架"], [frame, ...shelves, ...jars], { sec: (h) => h.union(jars.map((j) => h.area(j))) });
}
{
  const rails = [P.line(3, 4, 21, 4), P.line(3, 13, 21, 13)];
  const jars = [5.5, 10, 14.5, 19].flatMap((x) => [P.rect(x - 1.75, 5.5, 3.5, 7.5, 1)]);
  const jars2 = [5.5, 10, 14.5, 19].map((x) => P.rect(x - 1.75, 14.5, 3.5, 7, 1));
  const caps = [5.5, 10, 14.5, 19].map((x) => P.line(x - 1.25, 4, x + 1.25, 4));
  mk("spice-rack", ["spice rack", "spice jars", "seasoning rack", "condiments", "调料架", "香料架"], [...rails, ...jars, ...jars2], {
    sec: (h) => h.union([...jars, ...jars2].map((j) => h.area(j))),
  });
}
{
  const rack = P.d("M2.5 13v5.5a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2V13");
  const plates = [5.5, 9, 12.5].map((x) => P.d(`M${x} 18V9a2 2 0 0 1 4 0`));
  const pls = [ell(7.5, 12, 2, 6.5), ell(11.5, 12, 2, 6.5)];
  const cup = P.rect(15.5, 9, 4, 5, 1);
  mk("dish-rack", ["dish rack", "drying rack", "dish drainer", "plate rack", "沥水架"], [rack, ...pls, cup], { solid: [...pls, cup], sep: [] });
}
const sink = (() => {
  const counter = P.line(2, 11, 22, 11);
  const basin = P.d("M4.5 11v4.5a4 4 0 0 0 4 4h7a4 4 0 0 0 4-4V11");
  const tap = P.d("M12 11V5a2.5 2.5 0 0 1 5 0v1");
  const drain = P.dot(12, 15.5, 0.6);
  return mk("sink-kitchen", ["kitchen sink", "sink", "basin", "wash basin", "水槽"], [counter, basin, tap, drain], {
    sec: (h) => h.areaD("M4.5 11v4.5a4 4 0 0 0 4 4h7a4 4 0 0 0 4-4V11Z"),
    fill: (h) => h.union(h.sub(h.areaD("M3.5 10h17v5.5a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5Z"), h.disc(12, 15.5, 1.25)), bands(h, [counter, tap])),
  });
})();
{
  const neck = P.d("M7 20.5V9a5.5 5.5 0 0 1 11 0v2.5");
  const base = P.rect(4, 19.5, 6, 2, 1);
  const handle = P.line(9.5, 15.5, 13, 13.5);
  const drops = [P.d("M18 15c.6.8 1 1.4 1 2a1 1 0 0 1-2 0c0-.6.4-1.2 1-2Z")];
  mk("faucet-kitchen", ["kitchen faucet", "tap", "mixer tap", "faucet", "厨房水龙头"], [neck, base, handle, ...drops], { solid: [base, ...drops] });
}
{
  const chimney = P.rect(9.5, 2.5, 5, 6, 0.5);
  const hood = P.d("M9.5 8.5h5l6 6h-17Z");
  const lights = [P.dot(8, 16.5, 0.5), P.dot(16, 16.5, 0.5)];
  const pot = P.d("M8.5 19h7v1.5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1Z");
  mk("range-hood", ["range hood", "extractor hood", "cooker hood", "vent hood", "油烟机"], [chimney, hood, ...lights], {
    solid: [chimney, hood],
  });
}
const stove = (() => {
  const body = P.rect(3.5, 6, 17, 15.5, 1.5);
  const panel = P.line(4, 10, 20, 10);
  const knobs = [P.dot(7, 8, 0.6), P.dot(10, 8, 0.6), P.dot(14, 8, 0.6), P.dot(17, 8, 0.6)];
  const oven = P.rect(6.5, 12.5, 11, 6.5, 1);
  const burners = [P.line(6, 3.5, 10, 3.5), P.line(14, 3.5, 18, 3.5)];
  return mk("stove", ["stove", "range", "cooker", "oven range", "灶", "炉灶"], [body, panel, ...knobs, oven, ...burners], {
    solid: [body],
    knock: [panel, ...knobs, oven],
  });
})();
{
  const top = asD(P.rect(2.5, 4, 19, 16, 2));
  const burners = [P.circle(8, 9.5, 2.5), P.circle(16, 9.5, 2.5), P.circle(8, 15.5, 2), P.circle(16, 15.5, 2)].map(asD);
  mk("cooktop", ["cooktop", "hob", "stovetop", "burners", "灶台", "炉盘"], [top, ...burners], { solid: [top], knock: burners });
}
{
  const grate = P.d("M3 13h18");
  const body = P.rect(2.5, 15, 19, 5.5, 1.25);
  const knobs = [P.dot(7, 17.75, 0.6), P.dot(17, 17.75, 0.6)];
  const flame = [P.d(flameD(12, 8.5, 1.1))];
  const supports = [P.line(6, 13, 6, 11), P.line(18, 13, 18, 11)];
  mk("gas-stove", ["gas stove", "gas burner", "gas hob", "flame", "燃气灶"], [grate, body, ...knobs, ...flame, ...supports], {
    solid: [body, ...flame],
    knock: knobs,
  });
}
{
  const plate = P.d("M4 7h16a1.5 1.5 0 0 1 1.5 1.5L20 19.5H4L2.5 8.5A1.5 1.5 0 0 1 4 7Z");
  const coil = [P.circle(12, 12.5, 3.5), P.circle(12, 12.5, 1)];
  const panel = P.line(7, 17, 17, 17);
  mk("induction-cooker", ["induction cooker", "induction hob", "electric hob", "hot plate", "电磁炉"], [plate, ...coil, panel], {
    solid: [plate],
    knock: [...coil, panel],
  });
}
const oven = (() => {
  const body = P.rect(3, 3, 18, 18, 2);
  const panel = P.line(3.5, 7.5, 20.5, 7.5);
  const knobs = [P.dot(7, 5.25, 0.6), P.dot(10.5, 5.25, 0.6), P.dot(17, 5.25, 0.6)];
  const door = P.rect(6, 10.5, 12, 7.5, 1);
  const handle = P.line(8, 12.5, 16, 12.5);
  return mk("oven", ["oven", "baking oven", "electric oven", "roast", "烤箱", "电烤箱"], [body, panel, ...knobs, door, handle], {
    solid: [body],
    knock: [panel, ...knobs, door],
  });
})();
const microwave = (() => {
  const body = P.rect(2.5, 5, 19, 14, 2);
  const door = P.rect(5, 7.5, 10, 9, 1);
  const panel = [P.line(17.5, 8, 17.5, 9.5), P.dot(17.5, 12.5, 0.6), P.dot(17.5, 15.5, 0.6)];
  return mk("microwave", ["microwave", "microwave oven", "reheat", "kitchen appliance", "微波炉", "微波"], [body, door, ...panel], {
    solid: [body],
    knock: [door, ...panel],
  });
})();
alias("microwave", "microwave-oven");
const fridge = (() => {
  const body = P.rect(5, 2.5, 14, 19, 2);
  const split = P.line(5.5, 9, 18.5, 9);
  const handles = [P.line(8, 5, 8, 7), P.line(8, 11.5, 8, 15)];
  return mk("refrigerator", ["refrigerator", "fridge", "icebox", "cooler", "冰箱", "电冰箱"], [body, split, ...handles], {
    solid: [body],
    knock: [split, ...handles],
  });
})();
alias("refrigerator", "fridge");
{
  const lid = P.rect(2.5, 7, 19, 3.5, 1.25);
  const body = P.rect(3, 10.5, 18, 10, 1.25);
  const handle = P.line(9.5, 12.5, 14.5, 12.5);
  const snow = [P.line(12, 15, 12, 19), P.line(10.25, 16, 13.75, 18), P.line(13.75, 16, 10.25, 18)];
  mk("freezer", ["freezer", "chest freezer", "deep freezer", "frozen", "冷冻柜", "冰柜"], [lid, body, handle, ...snow], {
    solid: [lid, body],
    knock: [handle, ...snow],
  });
}
{
  const body = P.rect(5, 6.5, 14, 15, 2);
  const handle = P.line(8, 9.5, 8, 13.5);
  const top = [P.rect(8, 2.5, 3, 4, 0.75), P.circle(15, 4.5, 1.75)];
  mk("mini-fridge", ["mini fridge", "compact fridge", "bar fridge", "small fridge", "小冰箱"], [body, handle, ...top], { solid: [body, ...top], knock: [handle] });
}
{
  const body = P.rect(5, 2.5, 14, 19, 2);
  const glass = P.rect(7.5, 5, 9, 14, 1);
  const bottles = [P.line(9, 8, 15, 8), P.line(9, 12, 15, 12), P.line(9, 16, 15, 16)];
  mk("wine-fridge", ["wine fridge", "wine cooler", "wine cellar", "beverage cooler", "酒柜"], [body, glass, ...bottles], { solid: [body], knock: [glass, ...bottles] });
}
{
  const body = P.rect(3.5, 3, 17, 18, 2);
  const panel = P.line(4, 7.5, 20, 7.5);
  const dot = P.dot(16.5, 5.25, 0.6);
  const handle = P.line(9, 5.25, 12, 5.25);
  const bubbles = [P.circle(9.5, 14.5, 2.5), P.circle(14.5, 12.5, 1.5), P.circle(15, 17, 1)];
  mk("dishwasher", ["dishwasher", "dish washer", "washing dishes", "kitchen appliance", "洗碗机", "洗碗"], [body, panel, dot, handle, ...bubbles], {
    solid: [body],
    knock: [panel, dot, handle, ...bubbles],
  });
}
{
  const sinkB = P.d("M3 4h18l-2 4H5Z");
  const pipe = P.line(12, 8, 12, 10);
  const unit = P.rect(7, 10, 10, 9, 2);
  const blades = [P.line(9.5, 14.5, 14.5, 14.5), P.line(12, 12, 12, 17)];
  const outlet = P.d("M17 15h2.5v6.5");
  mk("garbage-disposal", ["garbage disposal", "waste disposer", "food waste disposer", "insinkerator", "厨余处理器"], [sinkB, pipe, unit, ...blades, outlet], {
    solid: [sinkB, unit],
    knock: blades,
  });
}
{
  const bowl = P.d("M5 8h14a7 4 0 0 1-14 0Z");
  const body = P.d("M4 13h16l1.5 7.5h-19Z");
  const display = P.rect(9, 15.5, 6, 2.5, 0.75);
  const stem = P.line(12, 12, 12, 13);
  mk("kitchen-scale", ["kitchen scale", "food scale", "weighing scale", "scale", "厨房秤"], [bowl, stem, body, display], {
    solid: [bowl, body],
    knock: [display],
  });
}
{
  const cart = P.rect(7, 3, 10, 18.5, 3);
  const bands0 = [P.line(7.5, 7.5, 16.5, 7.5), P.line(7.5, 17, 16.5, 17)];
  const drop = P.d("M12 9.75c1.25 1.5 2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 .75-2 2-3.5Z");
  mk("water-filter", ["water filter", "filter cartridge", "filtration", "carbon filter", "滤芯"], [cart, ...bands0, drop], {
    solid: [cart],
    knock: [...bands0, drop],
  });
}
{
  const body = P.rect(5, 2.5, 14, 19, 2.5);
  const tap = P.d("M12 8.5V11h3");
  const drop = P.d("M12 13c1.5 1.75 2.25 3 2.25 4a2.25 2.25 0 0 1-4.5 0c0-1 .75-2.25 2.25-4Z");
  const panel = P.line(8.5, 5.5, 15.5, 5.5);
  mk("water-purifier", ["water purifier", "ro system", "purified water", "water cleaner", "净水器"], [body, panel, drop], {
    solid: [body],
    knock: [panel, drop],
  });
}
{
  const bottle = P.d("M8 2.5h8v1.5c1.5.5 2 1.5 2 3V10H6V7c0-1.5.5-2.5 2-3Z");
  const body = P.rect(5.5, 10, 13, 11.5, 1.5);
  const taps = [P.poly([[10, 13.5], [12, 13.5], [12, 15.5]])];
  const tray = P.line(8, 18.5, 16, 18.5);
  mk("water-dispenser", ["water dispenser", "water cooler", "drinking fountain", "water bottle", "饮水机"], [bottle, body, ...taps, tray], {
    solid: [body],
    knock: [...taps, tray],
    sec: (h) => h.areaD("M8 2.5h8v1.5c1.5.5 2 1.5 2 3V10H6V7c0-1.5.5-2.5 2-3Z"),
  });
}
{
  const body = P.rect(4, 2.5, 16, 12, 2);
  const slot = P.line(7.5, 11, 16.5, 11);
  const cubes = [P.rect(5, 16.5, 4, 4, 1), P.rect(10, 17.5, 4, 4, 1), P.rect(15, 16.5, 4, 4, 1)];
  const glint = P.line(7, 5.5, 9, 5.5);
  mk("ice-maker", ["ice maker", "ice machine", "ice cubes", "icemaker", "制冰机"], [body, slot, glint, ...cubes], {
    solid: [body],
    knock: [slot, glint],
    sec: (h) => h.union(cubes.map((c) => h.area(c))),
  });
}

module.exports = { defs, aliases };
