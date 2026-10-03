// Set 93: Low-code / Builder (低代码) + Visual Builder / Design + Import / Export (数据交换).
// Design-tool concepts use the industry metaphors (layers stack, # frame, cropped artboard, single
// diamond instance, paint bucket…). File-format and data-exchange names that already have a picture
// (file-csv, data-map, data-transform, validation, import/export…) are aliases, not redraws.
const { P, h: H, rpolyD, withBadge, withSlash } = require("../lib.cjs");
const core = require("../icons.cjs");

const SYS = ["system"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const find = (list, name) => {
  const d = list.find((x) => x.name === name);
  if (!d) throw new Error(`base ${name} not found`);
  return d;
};
const base = (name) => find(coreDefs, name);
const setDefs = (file) => require(file).defs;

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
const rectArea = (h, r, grow = 0.75) => h.rrect(r.x - grow, r.y - grow, r.w + 2 * grow, r.h + 2 * grow, r.r + grow);

// ======================================================================
// Low-code / Builder
// ======================================================================

// ---------- builder: three bricks stacked into a pyramid ----------
{
  const bricks = [P.rect(2.5, 13.5, 8, 7, 1.5), P.rect(13.5, 13.5, 8, 7, 1.5), P.rect(8, 3.5, 8, 7, 1.5)];
  add({
    name: "builder",
    tags: ["builder", "low code", "build app", "blocks", "低代码", "搭建", "构建器"],
    stroke: bricks,
    fill: (h) => h.union(bricks.map((b) => rectArea(h, b))),
    secondary: (h) => h.union(bricks.map((b) => h.area(b))),
  });
}

// ---------- canvas: painting canvas on an easel ----------
{
  const board = P.rect(3.5, 3, 17, 12, 2);
  const legs = [P.line(12, 15, 12, 18), P.line(8, 15, 5.5, 21), P.line(16, 15, 18.5, 21)];
  add({
    name: "canvas",
    tags: ["canvas", "easel", "drawing board", "work area", "画布", "画板", "工作区"],
    stroke: [board, ...legs],
    fill: (h) => h.union(rectArea(h, board), bands(h, legs, 2.75)),
    secondary: (h) => h.area(board),
  });
}

// ---------- drop: arrow coming down into a drop-zone (corner brackets) ----------
{
  const zone = [
    P.d("M3 14V12.5A2.5 2.5 0 0 1 5.5 10H7"),
    P.d("M17 10h1.5A2.5 2.5 0 0 1 21 12.5V14"),
    P.d("M21 17.5v1A2.5 2.5 0 0 1 18.5 21H17"),
    P.d("M7 21H5.5A2.5 2.5 0 0 1 3 18.5v-1"),
    P.line(10.5, 21, 13.5, 21),
  ];
  const arrow = [P.line(12, 2.5, 12, 15.5), P.poly([[8.75, 12.25], [12, 15.5], [15.25, 12.25]])];
  add({
    name: "drop",
    tags: ["drop", "drag and drop", "drop zone", "place", "拖放", "放置", "拖拽区域"],
    stroke: [...zone, ...arrow],
    fill: (h) => h.union(bands(h, zone, 2.75), bands(h, arrow, 2.75)),
    secondary: (h) => h.rrect(3, 10, 18, 11, 2.5),
  });
}

// ---------- layers: diamond sheet on two chevron layers ----------
const LAYERS = (() => {
  const sheet = rpolyD([[12, 3], [21, 7.5], [12, 12], [3, 7.5]], 1.5);
  const mid = P.d("M3.5 12.25L11.1 16.05Q12 16.5 12.9 16.05L20.5 12.25");
  const low = P.d("M3.5 16.75L11.1 20.55Q12 21 12.9 20.55L20.5 16.75");
  return add({
    name: "layers",
    tags: ["layers", "stack", "layer panel", "图层", "层级", "图层面板"],
    stroke: [P.d(sheet), mid, low],
    fill: (h) => h.union(h.scaled(h.areaD(sheet), 1.17, h.pt(12, 7.5)), h.band(mid, 2.75), h.band(low, 2.75)),
    secondary: (h) => h.areaD(sheet),
  });
})();
add(withBadge(LAYERS, "plus", { name: "layer-add", tags: ["add layer", "new layer", "新建图层", "添加图层"] }));
add(withSlash(LAYERS, { name: "layer-hide", tags: ["hide layer", "layer hidden", "invisible", "隐藏图层", "图层不可见"] }));
add(withBadge(LAYERS, "lock", { name: "layer-lock", tags: ["lock layer", "locked layer", "锁定图层", "图层锁定"] }));

// ---------- properties: panel with label / value rows ----------
{
  const panel = P.rect(3, 3.5, 18, 17, 2.5);
  const rows = [8.5, 12, 15.5].flatMap((y) => [P.line(6.5, y, 8.5, y), P.line(11.5, y, 17.5, y)]);
  add({
    name: "properties",
    tags: ["properties", "inspector", "attributes", "property panel", "属性", "属性面板", "检查器"],
    stroke: [panel, ...rows],
    fill: (h) => h.sub(rectArea(h, panel), bands(h, rows, 1.75)),
    secondary: (h) => h.area(panel),
  });
}

// ---------- data-binding: { link } ----------
{
  const pill = (h, cx, cy, w, ht, r) => {
    const p = h.rrect(cx - w / 2, cy - ht / 2, w, ht, r);
    p.rotate(-45, h.pt(cx, cy));
    return p;
  };
  const A = [10.15, 13.85];
  const B = [13.85, 10.15];
  const a = pill(H, ...A, 7.5, 4, 2).getPathData(null, 2);
  const b = pill(H, ...B, 7.5, 4, 2).getPathData(null, 2);
  const left = P.d("M6.5 4h-.5A2 2 0 0 0 4 6v3.75L2.75 12 4 14.25V18a2 2 0 0 0 2 2h.5");
  const right = P.d("M17.5 4h.5A2 2 0 0 1 20 6v3.75L21.25 12 20 14.25V18a2 2 0 0 1-2 2h-.5");
  add({
    name: "data-binding",
    tags: ["data binding", "bind", "bind data", "variable binding", "数据绑定", "绑定", "绑定变量"],
    stroke: [left, right, P.d(a), P.d(b)],
    fill: (h) =>
      h.union(
        bands(h, [left, right], 2.75),
        h.sub(pill(h, ...A, 9.5, 6, 3), pill(h, ...A, 4, 1, 0.5)),
        h.sub(pill(h, ...B, 9.5, 6, 3), pill(h, ...B, 4, 1, 0.5)),
      ),
    secondary: (h) => h.union(h.areaD(a), h.areaD(b)),
  });
}

// ---------- publish: app window with an arrow going up ----------
{
  const win = P.rect(3, 3.5, 18, 17, 2.5);
  const bar = P.line(3, 8, 21, 8);
  const arrow = [P.line(12, 17.5, 12, 11.5), P.poly([[9, 14.5], [12, 11.5], [15, 14.5]])];
  add({
    name: "publish",
    tags: ["publish", "go live", "release app", "上线", "发布", "发布应用"],
    stroke: [win, bar, ...arrow],
    fill: (h) => h.sub(rectArea(h, win), h.band(bar, 1.5), bands(h, arrow, 1.75)),
    secondary: (h) => h.rrect(3, 8, 18, 12.5, 2.5),
  });
}

// ======================================================================
// Visual builder / Design
// ======================================================================

// ---------- frame: # (frame tool) ----------
{
  const lines = [P.line(8, 3, 8, 21), P.line(16, 3, 16, 21), P.line(3, 8, 21, 8), P.line(3, 16, 21, 16)];
  add({
    name: "frame",
    tags: ["frame", "frame tool", "container", "画框", "框架", "容器"],
    stroke: lines,
    fill: (h) => bands(h, lines, 3),
    secondary: (h) => h.rrect(8, 8, 8, 8, 0.01),
  });
}

// ---------- artboard: board with crop marks at its corners ----------
{
  const board = P.rect(8, 8, 8, 8, 1.5);
  const ticks = [
    P.line(8, 2.75, 8, 5), P.line(16, 2.75, 16, 5),
    P.line(8, 19, 8, 21.25), P.line(16, 19, 16, 21.25),
    P.line(2.75, 8, 5, 8), P.line(2.75, 16, 5, 16),
    P.line(19, 8, 21.25, 8), P.line(19, 16, 21.25, 16),
  ];
  add({
    name: "artboard",
    tags: ["artboard", "board", "page", "design surface", "画板", "设计板", "页面"],
    stroke: [board, ...ticks],
    fill: (h) => h.union(rectArea(h, board), bands(h, ticks, 2.75)),
    secondary: (h) => h.area(board),
  });
}

// ---------- instance: single diamond (component has four) ----------
{
  const gem = rpolyD([[12, 3], [21, 12], [12, 21], [3, 12]], 2);
  add({
    name: "instance",
    tags: ["instance", "component instance", "symbol", "实例", "组件实例"],
    stroke: [P.d(gem)],
    fill: (h) => h.scaled(h.areaD(gem), 1.09),
    secondary: (h) => h.areaD(gem),
  });
}

// ---------- ungroup: two shapes pulled apart, with dashed group corners ----------
{
  const a = P.rect(3, 3, 9.5, 8, 2);
  const b = P.rect(11.5, 13, 9.5, 8, 2);
  const marks = [P.dot(20.5, 4.5), P.dot(16.5, 4.5), P.dot(3.5, 19.5), P.dot(7.5, 19.5)];
  add({
    name: "ungroup",
    tags: ["ungroup", "split group", "separate", "取消编组", "解组", "拆分"],
    stroke: [a, b, ...marks],
    fill: (h) => h.union(rectArea(h, a), rectArea(h, b), ...marks.map((m) => h.disc(m.x, m.y, 1.5))),
    secondary: (h) => h.union(h.area(a), h.area(b)),
  });
}

// ---------- distribute-horizontal / vertical: two guides + centered block ----------
const DIST = (() => {
  const guides = [P.line(3.5, 3, 3.5, 21), P.line(20.5, 3, 20.5, 21)];
  const block = rpolyD([[8.5, 6.5], [15.5, 6.5], [15.5, 17.5], [8.5, 17.5]], 1.5);
  return add({
    name: "distribute-horizontal",
    tags: ["distribute horizontally", "horizontal spacing", "even spacing", "水平分布", "水平等距", "分布"],
    stroke: [...guides, P.d(block)],
    fill: (h) => h.union(bands(h, guides, 2.75), h.scaled(h.areaD(block), 1.18)),
    secondary: (h) => h.areaD(block),
  });
})();
{
  const { rotateDef } = require("../lib.cjs");
  add(rotateDef(DIST, 90, { name: "distribute-vertical", tags: ["distribute vertically", "vertical spacing", "垂直分布", "垂直等距", "分布"] }));
}

// ---------- size: box with width and height dimension lines ----------
{
  const box = P.rect(3, 9, 12, 12, 2);
  const dims = [
    P.line(3, 4.5, 15, 4.5), P.line(3, 3, 3, 6), P.line(15, 3, 15, 6),
    P.line(19.5, 9, 19.5, 21), P.line(18, 9, 21, 9), P.line(18, 21, 21, 21),
  ];
  add({
    name: "size",
    tags: ["size", "dimensions", "width height", "resize", "尺寸", "大小", "宽高"],
    stroke: [box, ...dims],
    fill: (h) => h.union(rectArea(h, box), bands(h, dims, 2.75)),
    secondary: (h) => h.area(box),
  });
}

// ---------- rotate: shape with a rotation arrow ----------
{
  const box = P.rect(3, 10, 11, 11, 2);
  const arc = P.d("M8.5 6h4.5a6 6 0 0 1 6 6v1.5");
  const head = P.poly([[16.25, 11], [19, 13.75], [21.75, 11]]);
  add({
    name: "rotate",
    tags: ["rotate", "rotation", "turn", "旋转", "转动", "角度"],
    stroke: [box, arc, head],
    fill: (h) => h.union(rectArea(h, box), h.band(arc, 2.75), h.band(head, 2.75)),
    secondary: (h) => h.area(box),
  });
}

// ---------- scale: small box growing toward the outer corners ----------
{
  const box = P.rect(3, 13, 8, 8, 1.5);
  const corners = [P.d("M3 9.5V5.5A2.5 2.5 0 0 1 5.5 3H9"), P.d("M21 15v3.5a2.5 2.5 0 0 1-2.5 2.5H15")];
  const arrow = [P.line(13.75, 10.25, 20.5, 3.5), P.poly([[15, 3.5], [20.5, 3.5], [20.5, 9]])];
  add({
    name: "scale",
    tags: ["scale", "resize", "enlarge", "scaling", "缩放", "等比缩放", "调整大小"],
    stroke: [box, ...corners, ...arrow],
    fill: (h) => h.union(rectArea(h, box), bands(h, [...corners, ...arrow], 2.75)),
    secondary: (h) => h.area(box),
  });
}

// ---------- crop: two interlocking corners ----------
{
  const a = P.d("M6.5 2.5V15a2.5 2.5 0 0 0 2.5 2.5h12.5");
  const b = P.d("M2.5 6.5H15a2.5 2.5 0 0 1 2.5 2.5v12.5");
  add({
    name: "crop",
    tags: ["crop", "trim", "cut image", "裁剪", "裁切", "剪裁"],
    stroke: [a, b],
    fill: (h) => h.union(h.band(a, 3), h.band(b, 3)),
    secondary: (h) => h.rrect(6.5, 6.5, 11, 11, 2),
  });
}

// ---------- border: solid outer edge, dotted inner guides ----------
{
  const box = P.rect(3, 3, 18, 18, 2.5);
  const dots = [[12, 7.5], [12, 12], [12, 16.5], [7.5, 12], [16.5, 12]].map(([x, y]) => P.dot(x, y));
  add({
    name: "border",
    tags: ["border", "outline", "border style", "边框", "描边", "外框"],
    stroke: [box, ...dots],
    fill: (h) => h.union(h.band(box, 3), ...dots.map((d) => h.disc(d.x, d.y, 1.5))),
    secondary: (h) => h.area(box),
  });
}

// ---------- radius: a rounded corner + corner point ----------
{
  const corner = P.d("M4.5 20.5V13a8.5 8.5 0 0 1 8.5-8.5h7.5");
  const pin = P.dot(4.25, 4.25);
  add({
    name: "radius",
    tags: ["corner radius", "rounded corner", "border radius", "圆角", "圆角半径", "倒角"],
    stroke: [corner, pin],
    fill: (h) => h.union(h.band(corner, 3), h.disc(4.25, 4.25, 1.6)),
    secondary: (h) => h.areaD("M4.5 20.5V13a8.5 8.5 0 0 1 8.5-8.5h7.5V20.5Z"),
  });
}

// ---------- shadow: box with an offset shadow edge ----------
{
  const box = P.rect(3, 3, 13, 13, 2);
  const edge = P.d("M20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-9");
  add({
    name: "shadow",
    tags: ["shadow", "drop shadow", "elevation", "阴影", "投影", "层次"],
    stroke: [box, edge],
    fill: (h) => h.union(rectArea(h, box), h.band(edge, 3)),
    secondary: (h) => h.area(box),
  });
}

// ---------- opacity: half-full droplet ----------
{
  const drop = "M12 3s-6.5 7-6.5 11.5a6.5 6.5 0 0 0 13 0C18.5 10 12 3 12 3Z";
  const level = [P.line(5.6, 14, 18.4, 14), P.line(7.25, 17.25, 16.75, 17.25)];
  const lower = "M5.55 14h12.9a6.5 6.5 0 0 1-12.9 0Z";
  add({
    name: "opacity",
    tags: ["opacity", "transparency", "alpha", "透明度", "不透明度", "透明"],
    stroke: [P.d(drop), ...level],
    fill: (h) => h.union(h.band(P.d(drop), 2.75), h.areaD(lower)),
    secondary: (h) => h.areaD(lower),
  });
}

// ---------- fill: paint bucket with a drip ----------
{
  const bucket = rpolyD([[10.5, 3.5], [18.5, 11.5], [10.5, 19.5], [2.5, 11.5]], 1.5);
  const level = P.line(3.5, 11.5, 17.5, 11.5);
  const drip = "M19.75 14.75s-1.75 2.1-1.75 3.45a1.75 1.75 0 0 0 3.5 0c0-1.35-1.75-3.45-1.75-3.45Z";
  const lowerHalf = "M3.5 11.5H17.5L10.5 18.5Z";
  add({
    name: "fill",
    tags: ["fill", "paint bucket", "fill color", "填充", "油漆桶", "填充色"],
    stroke: [P.d(bucket), level, P.d(drip)],
    fill: (h) =>
      h.union(
        h.band(P.d(bucket), 2.75),
        h.areaD(lowerHalf),
        h.scaled(h.areaD(drip), 1.3, h.pt(19.75, 17.75)),
      ),
    secondary: (h) => h.areaD(lowerHalf),
  });
}

// ---------- stroke: line weights getting heavier ----------
{
  const thin = P.line(3.5, 4.5, 20.5, 4.5);
  const mid = P.rect(3.5, 9, 17, 2.5, 1.25);
  const heavy = P.rect(3.5, 15.5, 17, 5, 2);
  add({
    name: "stroke",
    tags: ["stroke", "line weight", "stroke width", "border width", "描边", "线宽", "线条粗细"],
    stroke: [thin, mid, heavy],
    fill: (h) => h.union(h.band(thin, 2.5), rectArea(h, mid, 1), rectArea(h, heavy)),
    secondary: (h) => h.area(heavy),
  });
}

// ======================================================================
// Import / Export
// ======================================================================

// ---------- migration: two boxes with an arc arrow moving across ----------
{
  const from = P.rect(2.5, 12.5, 7.5, 8.5, 1.5);
  const to = P.rect(14, 12.5, 7.5, 8.5, 1.5);
  const arc = P.d("M6.25 9.5C6.25 5.75 9 3.5 12 3.5s5.75 2.25 5.75 6");
  const head = P.poly([[15.25, 7], [17.75, 9.5], [20.25, 7]]);
  add({
    name: "migration",
    tags: ["migration", "migrate", "move data", "transfer system", "迁移", "数据迁移", "系统迁移"],
    stroke: [from, to, arc, head],
    fill: (h) => h.union(rectArea(h, from), rectArea(h, to), h.band(arc, 2.75), h.band(head, 2.75)),
    secondary: (h) => h.union(h.area(from), h.area(to)),
  });
}

// ---------- error-file: file + alert ----------
add(withBadge(base("file"), "alert", { name: "error-file", tags: ["error file", "error report", "failed rows", "错误文件", "错误报告", "导入失败"] }));

// ---------- template-download: template file + arrow down ----------
add(
  withBadge(find(setDefs("./50-files-table.cjs"), "file-template"), "arrow-down", {
    name: "template-download",
    tags: ["download template", "import template", "sample file", "下载模板", "导入模板", "模板下载"],
  }),
);

// ---------- batch-import: stack + arrow down ----------
add(
  withBadge(find(setDefs("./20-actions.cjs"), "batch"), "arrow-down", {
    name: "batch-import",
    tags: ["batch import", "bulk import", "bulk upload", "批量导入", "批量上传", "批量"],
  }),
);

module.exports = {
  defs,
  aliases: {
    component: ["components"],
    properties: ["inspector"],
    "column-width": ["width"],
    "row-height": ["height"],
    "data-import": ["migrate-in"],
    "data-export": ["migrate-out"],
    "file-csv": ["csv"],
    "file-excel": ["excel"],
    "file-json": ["json"],
    "file-xml": ["xml"],
    "data-map": ["mapping", "field-map"],
    "data-transform": ["transform"],
    validation: ["validate"],
  },
};
