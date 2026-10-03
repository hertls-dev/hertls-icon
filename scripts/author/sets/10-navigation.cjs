// Set 10 — Navigation & layout (导航与布局).
const { P, h: H, rotateDef, rpolyD, paper } = require("../lib.cjs");
const core = require("../icons.cjs");

const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => coreDefs.find((d) => d.name === name);

const SYS = ["system"];
const C = new paper.Point(12, 12);
const glyphFill = (prims, w = 3) => (h) => h.union(prims.map((p) => h.band(p, w)));
const glyphDisc = (h) => h.disc(12, 12, 10);
const head = (h, pts, r = 1.25) => h.areaD(rpolyD(pts, r));
/** Rounded rect as path data, so it can be rotated / mirrored with rotateDef / mirrorDef. */
const rectD = (x, y, w, ht, r) => H.rrect(x, y, w, ht, r).getPathData(null, 2);

const defs = [];
const add = (def) => defs.push(def);

// ---- horizontal mirror (x -> 24 - x) ----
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
      const path = paper.PathItem.create(p.d);
      path.scale(-1, 1, C);
      const d = path.getPathData(null, 2);
      path.remove();
      return { t: "d", d };
    }
    default:
      throw new Error(p.t);
  }
}
const mirrored = (item) => {
  const c = item.clone();
  c.scale(-1, 1, C);
  return c;
};
function mirrorDef(def, overrides) {
  return {
    ...def,
    ...overrides,
    stroke: def.stroke.map(mirrorPrim),
    fill: (h) => mirrored(def.fill(h)),
    secondary: (h) => mirrored(def.secondary(h)),
  };
}

// ======================================================================
// Shared window frame for layout / panel / grid icons
// ======================================================================
const FRAME = { x: 3, y: 3, s: 18, r: 2.5 };
const frameD = rectD(FRAME.x, FRAME.y, FRAME.s, FRAME.s, FRAME.r);
const frameArea = (h) => h.rrect(3, 3, 18, 18, 2.5);
const frameSolid = (h) => h.rrect(2.25, 2.25, 19.5, 19.5, 3.25);
/** Fill style for divided frames: the solid frame split into tiles by the divider lines. */
const tiles = (lines) => (h) => h.sub(frameSolid(h), lines.map((l) => h.band(l, 1.75)));

// ---------- grids ----------
for (const [name, tags, cuts] of [
  ["grid-2", ["grid", "2x2", "tiles", "网格", "四宫格", "宫格视图"], [12]],
  ["grid-3", ["grid", "3x3", "tiles", "网格", "九宫格", "宫格视图"], [9, 15]],
  ["grid-4", ["grid", "4x4", "tiles", "dense", "网格", "十六宫格", "密集网格"], [7.5, 12, 16.5]],
]) {
  const inner = cuts.flatMap((c) => [P.line(c, 3, c, 21), P.line(3, c, 21, c)]);
  const knocks = cuts.flatMap((c) => [P.line(c, -1, c, 25), P.line(-1, c, 25, c)]);
  add({ name, tags, categories: SYS, stroke: [P.d(frameD), ...inner], fill: tiles(knocks), secondary: frameArea });
}

// ---------- columns / rows ----------
const columns = {
  name: "columns",
  tags: ["columns", "layout", "three columns", "分栏", "列", "多列布局"],
  categories: SYS,
  stroke: [P.d(frameD), P.line(9, 3, 9, 21), P.line(15, 3, 15, 21)],
  fill: tiles([P.line(9, -1, 9, 25), P.line(15, -1, 15, 25)]),
  secondary: frameArea,
};
add(columns);
add(rotateDef(columns, 90, { name: "rows", tags: ["rows", "layout", "stack", "行", "分行", "多行布局"] }));

// ---------- split (single divider that runs through the frame) ----------
{
  const splitV = {
    name: "split-vertical",
    tags: ["split", "side by side", "divide", "左右分屏", "分屏", "拆分"],
    categories: SYS,
    stroke: [P.d(rectD(3, 4.5, 18, 15, 2.5)), P.line(12, 2, 12, 22)],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(2.25, 3.75, 19.5, 16.5, 3.25), h.rrect(9.75, 0, 4.5, 24, 0)),
        h.band(P.line(12, 2, 12, 22), 2.5),
      ),
    secondary: (h) => h.rrect(3, 4.5, 18, 15, 2.5),
  };
  add(splitV);
  add(rotateDef(splitV, 90, { name: "split-horizontal", tags: ["split", "top and bottom", "divide", "上下分屏", "分屏", "拆分"] }));
}

// ---------- panels (one master, rotated) ----------
const panelLeft = {
  name: "panel-left",
  tags: ["panel", "side panel", "sidebar", "layout", "左侧面板", "侧边栏", "面板"],
  categories: SYS,
  stroke: [P.d(frameD), P.line(9, 3, 9, 21)],
  fill: (h) => h.sub(frameSolid(h), h.rrect(10.25, 4.75, 9, 14.5, 1)),
  secondary: (h) => h.sub(frameArea(h), h.rrect(9, 0, 20, 24, 0)),
};
add(panelLeft);
add(rotateDef(panelLeft, 90, { name: "panel-top", tags: ["panel", "header", "top bar", "layout", "顶部面板", "顶栏", "面板"] }));
add(rotateDef(panelLeft, 180, { name: "panel-right", tags: ["panel", "side panel", "inspector", "layout", "右侧面板", "侧边栏", "面板"] }));
add(rotateDef(panelLeft, 270, { name: "panel-bottom", tags: ["panel", "footer", "bottom bar", "layout", "底部面板", "底栏", "面板"] }));

// ---------- layout (header + sidebar + content) ----------
add({
  name: "layout",
  tags: ["layout", "template", "page structure", "布局", "页面布局", "模板"],
  categories: SYS,
  stroke: [P.d(frameD), P.line(3, 9, 21, 9), P.line(9, 9, 9, 21)],
  fill: (h) => h.sub(frameSolid(h), h.rrect(10.25, 10.25, 9, 9, 1)),
  secondary: (h) => h.sub(frameArea(h), h.rrect(9, 9, 20, 20, 0)),
});

// ---------- overview (dashboard tiles) ----------
{
  const cells = [
    [3, 3, 7.25, 9.25],
    [13.75, 3, 7.25, 5.25],
    [13.75, 11.75, 7.25, 9.25],
    [3, 15.75, 7.25, 5.25],
  ];
  add({
    name: "overview",
    tags: ["overview", "summary", "dashboard", "widgets", "概览", "总览", "工作台"],
    categories: SYS,
    stroke: cells.map(([x, y, w, ht]) => P.rect(x, y, w, ht, 1.5)),
    fill: (h) => h.union(cells.map(([x, y, w, ht]) => h.rrect(x - 0.75, y - 0.75, w + 1.5, ht + 1.5, 2.25))),
    secondary: (h) => h.union(cells.map(([x, y, w, ht]) => h.rrect(x, y, w, ht, 1.5))),
  });
}

// ---------- app window ----------
{
  const bar = P.line(2.5, 10, 21.5, 10);
  add({
    name: "app-window",
    tags: ["window", "application", "browser", "应用窗口", "窗口", "浏览器"],
    categories: SYS,
    stroke: [P.rect(2.5, 3.5, 19, 17, 2.5), bar, P.dot(6.5, 7), P.dot(9.5, 7)],
    fill: (h) => h.sub(h.rrect(1.75, 2.75, 20.5, 18.5, 3.25), h.band(P.line(-1, 10, 25, 10), 1.5), h.disc(6.5, 6.75, 1.1), h.disc(9.5, 6.75, 1.1)),
    secondary: (h) => h.sub(h.rrect(2.5, 3.5, 19, 17, 2.5), h.rrect(0, 0, 24, 10, 0)),
  });
}

// ---------- tabs ----------
{
  add({
    name: "tabs",
    tags: ["tabs", "tab bar", "browser tabs", "标签页", "选项卡", "多标签"],
    categories: SYS,
    stroke: [P.rect(3, 4, 18, 16, 2.5), P.d("M10 4v5h11"), P.line(15.5, 4, 15.5, 9)],
    fill: (h) =>
      h.sub(h.rrect(2.25, 3.25, 19.5, 17.5, 3.25), h.band(P.d("M10 1v8h14"), 1.75), h.band(P.line(15.5, 1, 15.5, 9), 1.75)),
    secondary: (h) => h.rrect(3, 4, 18, 16, 2.5),
  });
  const tabD = "M5 19V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v10";
  add({
    name: "tab",
    tags: ["tab", "single tab", "page tab", "标签", "页签", "选项卡"],
    categories: SYS,
    stroke: [P.d(tabD), P.line(2.5, 19, 21.5, 19)],
    fill: (h) =>
      h.union(h.sub(h.rrect(4.25, 5.25, 15.5, 16, 3.75), h.rrect(0, 19, 24, 5, 0)), h.band(P.line(2.5, 19, 21.5, 19), 2.75)),
    secondary: (h) => h.areaD(`${tabD}Z`),
  });
}

// ---------- dock / undock (bottom panel + arrow) ----------
{
  const divider = P.line(3, 15.5, 21, 15.5);
  const dockLike = (name, tags, shaft, tip) => ({
    name,
    tags,
    categories: SYS,
    stroke: [P.d(frameD), divider, shaft, tip],
    fill: (h) => h.sub(frameSolid(h), h.band(P.line(-1, 15.5, 25, 15.5), 1.5), h.band(shaft, 1.75), h.band(tip, 1.75)),
    secondary: (h) => h.sub(frameArea(h), h.rrect(0, 0, 24, 15.5, 0)),
  });
  add(dockLike("dock", ["dock", "attach", "pin panel", "停靠", "固定面板", "吸附"], P.line(12, 6.5, 12, 12), P.poly([[9.25, 9.25], [12, 12], [14.75, 9.25]])));
  add(dockLike("undock", ["undock", "detach", "pop out", "取消停靠", "分离", "弹出面板"], P.line(12, 12, 12, 6.5), P.poly([[9.25, 9.25], [12, 6.5], [14.75, 9.25]])));
}

// ======================================================================
// Lists & structures
// ======================================================================
{
  const prims = [P.dot(4.5, 6, 0.5), P.dot(4.5, 12, 0.5), P.dot(4.5, 18, 0.5), P.line(9, 6, 20, 6), P.line(9, 12, 20, 12), P.line(9, 18, 20, 18)];
  add({
    name: "list",
    tags: ["list", "bullets", "items", "列表", "清单", "列表视图"],
    categories: SYS,
    stroke: prims,
    fill: (h) =>
      h.union(
        [6, 12, 18].map((y) => h.disc(4.5, y, 2)),
        [6, 12, 18].map((y) => h.band(P.line(9, y, 20, y), 3)),
      ),
    secondary: glyphDisc,
  });
}
{
  const prims = [P.line(4, 12, 20, 12), P.line(4, 6, 20, 6), P.line(4, 18, 13, 18)];
  add({
    name: "menu-alt",
    tags: ["menu", "hamburger", "navigation", "菜单", "导航", "侧边菜单"],
    categories: SYS,
    stroke: prims,
    fill: glyphFill(prims),
    secondary: glyphDisc,
  });
}
{
  const pts = [5, 12, 19];
  add({
    name: "apps",
    tags: ["apps", "launcher", "app switcher", "应用", "应用中心", "九宫格"],
    categories: SYS,
    stroke: pts.flatMap((y) => pts.map((x) => P.dot(x, y, 0.75))),
    fill: (h) => h.union(pts.flatMap((y) => pts.map((x) => h.disc(x, y, 2.4)))),
    secondary: (h) => h.rrect(3, 3, 18, 18, 4),
  });
}
{
  const prims = [P.line(4, 5, 20, 5), P.d("M6.5 8.5V17a2 2 0 0 0 2 2H10"), P.line(6.5, 12, 10, 12), P.line(13, 12, 20, 12), P.line(13, 19, 20, 19)];
  add({
    name: "list-tree",
    tags: ["tree list", "nested list", "outline", "树形列表", "层级列表", "大纲"],
    categories: SYS,
    stroke: prims,
    fill: (h) => h.union(prims.map((p) => h.band(p, 3))),
    secondary: glyphDisc,
  });
}
{
  const root = P.rect(2.5, 9.5, 6, 5, 1.5);
  const kids = [P.rect(14.5, 3, 7, 5, 1.5), P.rect(14.5, 16, 7, 5, 1.5)];
  const links = [P.line(8.5, 12, 11.5, 12), P.d("M14.5 5.5h-1a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1")];
  add({
    name: "tree",
    tags: ["tree", "tree structure", "nodes", "树", "树形结构", "节点"],
    categories: SYS,
    stroke: [root, ...kids, ...links],
    fill: (h) =>
      h.union(
        [root, ...kids].map((r) => h.rrect(r.x - 0.75, r.y - 0.75, r.w + 1.5, r.h + 1.5, r.r + 0.75)),
        links.map((l) => h.band(l, 2.5)),
      ),
    secondary: (h) => h.union([root, ...kids].map((r) => h.rrect(r.x, r.y, r.w, r.h, r.r))),
  });
}
{
  const top = P.rect(8.5, 2.5, 7, 5.5, 1.5);
  const kids = [2.5, 10, 17.5].map((x) => P.rect(x, 17, 4, 4, 1));
  const links = [P.line(12, 8, 12, 17), P.poly([[4.5, 17], [4.5, 12.5], [19.5, 12.5], [19.5, 17]])];
  add({
    name: "sitemap",
    tags: ["sitemap", "site structure", "pages", "站点地图", "网站结构", "页面结构"],
    categories: SYS,
    stroke: [top, ...kids, ...links],
    fill: (h) =>
      h.union(
        [top, ...kids].map((r) => h.rrect(r.x - 0.75, r.y - 0.75, r.w + 1.5, r.h + 1.5, r.r + 0.75)),
        links.map((l) => h.band(l, 2.5)),
      ),
    secondary: (h) => h.union([top, ...kids].map((r) => h.rrect(r.x, r.y, r.w, r.h, r.r))),
  });
}
{
  const nodes = [[12, 5.25], [5.5, 18.75], [18.5, 18.75]];
  const links = [P.line(12, 8, 12, 12), P.d("M5.5 16v-2a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2")];
  add({
    name: "hierarchy",
    tags: ["hierarchy", "org chart", "parent child", "层级", "组织架构", "上下级"],
    categories: SYS,
    stroke: [...nodes.map(([x, y]) => P.circle(x, y, 2.75)), ...links],
    fill: (h) => h.union(nodes.map(([x, y]) => h.disc(x, y, 3.5)), links.map((l) => h.band(l, 2.5))),
    secondary: (h) => h.union(nodes.map(([x, y]) => h.disc(x, y, 2.75))),
  });
}
{
  // Two breadcrumb segments: a pointed first crumb and a notched second crumb.
  const segA = rpolyD([[2.5, 7.5], [7.5, 7.5], [11, 12], [7.5, 16.5], [2.5, 16.5]], 1.5);
  const segB = rpolyD([[12.75, 7.5], [17.75, 7.5], [21.25, 12], [17.75, 16.5], [12.75, 16.5], [16.25, 12]], 1.25);
  add({
    name: "breadcrumb",
    tags: ["breadcrumb", "path", "navigation trail", "steps", "面包屑", "路径", "导航路径"],
    categories: SYS,
    stroke: [P.d(segA), P.d(segB)],
    fill: (h) => h.union(h.scaled(h.areaD(segA), 1.12, h.pt(7, 12)), h.scaled(h.areaD(segB), 1.12, h.pt(17, 12))),
    secondary: (h) => h.union(h.areaD(segA), h.areaD(segB)),
  });
}

// ======================================================================
// Window states & movement
// ======================================================================
{
  // Master corner (top-left), rotated to the other three.
  const outCorner = P.d("M3 8.5V5a2 2 0 0 1 2-2h3.5");
  const inCorner = P.d("M8.5 3v3.5a2 2 0 0 1-2 2H3");
  const four = (prim) => [0, 90, 180, 270].map((deg) => rotateDef({ stroke: [prim], fill: () => null, secondary: () => null }, deg).stroke[0]);
  const outs = four(outCorner);
  // Solid L corners (3 wide) with round caps; built from rects, not bandD, so the inner corner stays clean.
  const outFill = (h) =>
    h.union(h.sub(h.rrect(1.5, 1.5, 14, 14, 3.5), h.rrect(4.5, 4.5, 10, 10, 0.5), h.rrect(8.5, 0, 20, 24, 0), h.rrect(0, 8.5, 24, 20, 0)), h.disc(3, 8.5, 1.5), h.disc(8.5, 3, 1.5));
  const inFill = (h) =>
    h.union(h.sub(h.rrect(-5, -5, 15, 15, 3.5), h.rrect(-5, -5, 12, 12, 0.5), h.rrect(-5, -5, 30, 8, 0), h.rrect(-5, -5, 8, 30, 0)), h.disc(8.5, 3, 1.5), h.disc(3, 8.5, 1.5));
  const ins = four(inCorner);
  add({
    name: "fullscreen",
    tags: ["fullscreen", "maximize", "enlarge", "全屏", "最大化", "放大"],
    categories: SYS,
    stroke: outs,
    fill: (h) => h.union([0, 90, 180, 270].map((deg) => h.rotated(outFill(h), deg))),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2),
  });
  add({
    name: "fullscreen-exit",
    tags: ["exit fullscreen", "minimize", "shrink", "退出全屏", "最小化", "缩小"],
    categories: SYS,
    stroke: ins,
    fill: (h) => h.union([0, 90, 180, 270].map((deg) => h.rotated(inFill(h), deg))),
    secondary: (h) => h.rrect(8.5, 8.5, 7, 7, 1),
  });
}
{
  const half = [P.line(14, 10, 20, 4), P.poly([[14.5, 4], [20, 4], [20, 9.5]])];
  const other = rotateDef({ stroke: half, fill: () => null, secondary: () => null }, 180).stroke;
  const fillHead = (h) => head(h, [[13, 3], [21, 3], [21, 11]], 1);
  add({
    name: "expand",
    tags: ["expand", "enlarge", "open up", "展开", "放大", "扩展"],
    categories: SYS,
    stroke: [...half, ...other],
    fill: (h) =>
      h.union(h.band(P.line(13.5, 10.5, 18, 6), 2.75), h.band(P.line(10.5, 13.5, 6, 18), 2.75), fillHead(h), h.rotated(fillHead(h), 180)),
    secondary: (h) => h.union(head(h, [[14.5, 4], [20, 4], [20, 9.5]], 0.5), head(h, [[9.5, 20], [4, 20], [4, 14.5]], 0.5)),
  });
  const inHalf = [P.line(14, 10, 20, 4), P.poly([[14, 4.5], [14, 10], [19.5, 10]])];
  const inOther = rotateDef({ stroke: inHalf, fill: () => null, secondary: () => null }, 180).stroke;
  const inHead = (h) => head(h, [[13, 3.5], [13, 11], [20.5, 11]], 1);
  add({
    name: "collapse",
    tags: ["collapse", "shrink", "fold", "收起", "折叠", "缩小"],
    categories: SYS,
    stroke: [...inHalf, ...inOther],
    fill: (h) => h.union(h.band(P.line(15, 9, 20, 4), 2.75), h.band(P.line(9, 15, 4, 20), 2.75), inHead(h), h.rotated(inHead(h), 180)),
    secondary: (h) => h.union(head(h, [[14, 4.5], [14, 10], [19.5, 10]], 0.5), head(h, [[10, 19.5], [10, 14], [4.5, 14]], 0.5)),
  });
}
{
  const arm = [P.line(12, 12, 12, 2.75), P.poly([[9.25, 5.5], [12, 2.75], [14.75, 5.5]])];
  const arms = [0, 90, 180, 270].flatMap((deg) => rotateDef({ stroke: arm, fill: () => null, secondary: () => null }, deg).stroke);
  const fillArm = (h) => h.union(h.band(P.line(12, 12, 12, 5), 2.75), head(h, [[8.5, 6.25], [12, 1.75], [15.5, 6.25]], 1));
  add({
    name: "move",
    tags: ["move", "drag", "reposition", "pan", "移动", "拖动", "平移"],
    categories: SYS,
    stroke: arms,
    fill: (h) => h.union([0, 90, 180, 270].map((deg) => h.rotated(fillArm(h), deg))),
    secondary: glyphDisc,
  });
}
{
  const dots = [6, 12, 18].flatMap((x) => [9, 15].map((y) => P.dot(x, y, 0.5)));
  const gripH = {
    name: "grip-horizontal",
    tags: ["grip", "drag handle", "handle", "拖拽手柄", "拖动", "把手"],
    categories: SYS,
    stroke: dots,
    fill: (h) => h.union([6, 12, 18].flatMap((x) => [9, 15].map((y) => h.disc(x, y, 2.1)))),
    secondary: (h) => h.rrect(2.5, 5.5, 19, 13, 4),
  };
  add(gripH);
  add(rotateDef(gripH, 90, { name: "grip-vertical", tags: ["grip", "drag handle", "reorder", "拖拽手柄", "排序", "把手"] }));
}

// ======================================================================
// Directional families
// ======================================================================
{
  const arrowLeft = base("arrow-left");
  add(rotateDef(arrowLeft, 45, { name: "arrow-up-left", tags: ["up left", "diagonal", "northwest", "左上", "左上箭头", "斜向"] }));
  add(rotateDef(arrowLeft, 135, { name: "arrow-up-right", tags: ["up right", "diagonal", "northeast", "trend", "右上", "右上箭头", "斜向"] }));
  add(rotateDef(arrowLeft, 225, { name: "arrow-down-right", tags: ["down right", "diagonal", "southeast", "右下", "右下箭头", "斜向"] }));
  add(rotateDef(arrowLeft, 315, { name: "arrow-down-left", tags: ["down left", "diagonal", "southwest", "左下", "左下箭头", "斜向"] }));
}
{
  const prims = [P.poly([[11.5, 5.5], [5, 12], [11.5, 18.5]]), P.poly([[18.5, 5.5], [12, 12], [18.5, 18.5]])];
  const chevronsLeft = {
    name: "chevrons-left",
    tags: ["double chevron", "rewind", "collapse", "双左箭头", "快退", "收起"],
    categories: SYS,
    stroke: prims,
    fill: glyphFill(prims, 3.25),
    secondary: (h) => h.areaD(rpolyD([[18.5, 5.5], [12, 12], [18.5, 18.5]], 0.5)),
  };
  add(chevronsLeft);
  add(rotateDef(chevronsLeft, 90, { name: "chevrons-up", tags: ["double chevron", "collapse", "top", "双上箭头", "收起", "置顶"] }));
  add(rotateDef(chevronsLeft, 180, { name: "chevrons-right", tags: ["double chevron", "fast forward", "expand", "双右箭头", "快进", "展开"] }));
  add(rotateDef(chevronsLeft, 270, { name: "chevrons-down", tags: ["double chevron", "expand", "bottom", "双下箭头", "展开", "置底"] }));
}
{
  const chev = P.poly([[17, 5.5], [10.5, 12], [17, 18.5]]);
  const bar = P.line(6.5, 5.5, 6.5, 18.5);
  const firstPage = {
    name: "first-page",
    tags: ["first page", "first", "skip back", "首页", "第一页", "跳到开头"],
    categories: SYS,
    stroke: [bar, chev],
    fill: glyphFill([bar, chev], 3.25),
    secondary: (h) => h.areaD(rpolyD([[17, 5.5], [10.5, 12], [17, 18.5]], 0.5)),
  };
  add(firstPage);
  add(rotateDef(firstPage, 180, { name: "last-page", tags: ["last page", "last", "skip forward", "末页", "最后一页", "跳到结尾"] }));
}
{
  const path = "M20 20v-6.5A4.5 4.5 0 0 0 15.5 9H4.5";
  const tip = P.poly([[9, 4.5], [4.5, 9], [9, 13.5]]);
  const cornerUpLeft = {
    name: "corner-up-left",
    tags: ["reply", "return", "turn left", "回复", "返回", "左转"],
    categories: SYS,
    stroke: [P.d(path), tip],
    fill: (h) =>
      h.union(
        h.band(P.line(20, 13.5, 20, 20.5), 3),
        h.sub(h.disc(15.5, 13.5, 6), h.disc(15.5, 13.5, 3), h.rrect(0, 13.49, 30, 20, 0), h.rrect(0, 0, 15.51, 30, 0)),
        h.band(P.line(15.5, 9, 8, 9), 3),
        head(h, [[3, 9], [10, 2], [10, 16]], 1.25),
      ),
    secondary: (h) => h.areaD(rpolyD([[9, 4.5], [4.5, 9], [9, 13.5]], 0.5)),
  };
  add(cornerUpLeft);
  add(mirrorDef(cornerUpLeft, { name: "corner-up-right", tags: ["forward", "redirect", "turn right", "转发", "跳转", "右转"] }));
}

// ======================================================================
// Synonyms (aliases, never redrawn)
// ======================================================================
const aliases = {
  "panel-left": ["sidebar-left"],
  "panel-right": ["sidebar-right"],
  fullscreen: ["maximize"],
  "fullscreen-exit": ["minimize"],
  "grip-vertical": ["drag"],
  "more-horizontal": ["ellipsis"],
  "external-link": ["open-new"],
  "chevron-left": ["previous-page"],
  "chevron-right": ["next-page"],
};

module.exports = { defs, aliases };
