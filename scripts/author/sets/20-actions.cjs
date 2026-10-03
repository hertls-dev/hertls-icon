// §2 General Actions 通用操作. Synonyms are aliases (see bottom); only distinct concepts are drawn.
const { P, rpolyD, rotateDef, withBadge, withSlash, paper } = require("../lib.cjs");
const core = require("../icons.cjs");

const SYS = ["system"];
const base = (name) => core.find((d) => d.name === name);
/** Solid rounded arrowhead / triangle. */
const head = (h, pts, r = 1.25) => h.areaD(rpolyD(pts, r));
/** Rounded polygon grown by `g` (fill silhouettes and knockouts). */
const grown = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));
const bands = (h, prims, w = 3) => h.union(prims.map((p) => h.band(p, w)));
/** Transform path data with paper (scale / translate / rotate) and return new path data. */
const xf = (d, fn) => {
  const p = paper.PathItem.create(d);
  fn(p);
  const out = p.getPathData(null, 2);
  p.remove();
  return out;
};

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};

// ---------- add-circle / add-square ----------
{
  const plus = [P.line(12, 8, 12, 16), P.line(8, 12, 16, 12)];
  add({
    name: "add-circle",
    tags: ["plus circle", "create", "new", "添加", "新增", "圆形加号"],
    stroke: [P.circle(12, 12, 9), ...plus],
    fill: (h) => h.sub(h.disc(12, 12, 10), bands(h, plus, 2.25)),
    secondary: (h) => h.disc(12, 12, 9),
  });
  add({
    name: "add-square",
    tags: ["plus square", "create", "new", "添加", "新建", "方形加号"],
    stroke: [P.rect(3.5, 3.5, 17, 17, 3), ...plus],
    fill: (h) => h.sub(h.rrect(2.75, 2.75, 18.5, 18.5, 3.75), bands(h, plus, 2.25)),
    secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 3),
  });
}

// ---------- edit-line / edit-box / rename ----------
{
  const pencil = "M4 20l1-4.5L15.6 4.9a2.4 2.4 0 0 1 3.5 3.5L8.5 19Z";
  const shrink = (d) => xf(d, (p) => { p.scale(0.9, new paper.Point(4, 20)); p.translate(new paper.Point(-0.25, -0.75)); });
  const body = shrink(pencil);
  const inner = shrink("M13.5 7L17 10.5");
  const innerF = shrink("M13.3 6.8L17.2 10.7");
  add({
    name: "edit-line",
    tags: ["pen line", "write", "annotate", "编辑", "书写", "修改"],
    stroke: [P.d(body), P.d(inner), P.line(12.5, 20.5, 20.5, 20.5)],
    fill: (h) =>
      h.union(h.sub(h.scaled(h.areaD(body), 1.1, h.pt(9.5, 13.5)), h.bandD(innerF, 1.75)), h.band(P.line(12.5, 20.5, 20.5, 20.5), 3)),
    secondary: (h) => h.areaD(body),
  });

  const box = "M11 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V13";
  const pen = "M17.6 3.9a2 2 0 0 1 2.8 2.8L12 15.1l-3.8 1 1-3.8Z";
  add({
    name: "edit-box",
    tags: ["square pen", "edit", "compose", "编辑", "修改", "撰写"],
    stroke: [P.d(box), P.d(pen)],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(3.25, 3.25, 17.5, 17.5, 3.25), h.areaD(pen), h.bandD(`${pen}`, 4.5)),
        h.areaD(pen),
        h.bandD(pen, 1.25),
      ),
    secondary: (h) => h.rrect(4, 4, 16, 16, 2.5),
  });

  const fieldL = "M12.5 7H5a2.5 2.5 0 0 0-2.5 2.5v5A2.5 2.5 0 0 0 5 17h7.5";
  const fieldR = "M19 7a2.5 2.5 0 0 1 2.5 2.5v5A2.5 2.5 0 0 1 19 17";
  const beam = [P.line(16, 3.5, 16, 20.5), P.line(14, 3.5, 18, 3.5), P.line(14, 20.5, 18, 20.5)];
  add({
    name: "rename",
    tags: ["text cursor", "input", "edit name", "重命名", "改名", "文本输入"],
    stroke: [P.d(fieldL), P.d(fieldR), ...beam],
    fill: (h) =>
      h.union(h.sub(h.rrect(1.75, 6.25, 20.5, 11.5, 3), h.band(P.line(16, 2, 16, 22), 5.5)), bands(h, beam, 2.75)),
    secondary: (h) => h.sub(h.rrect(2.5, 7, 19, 10, 2.5), h.band(P.line(16, 2, 16, 22), 4)),
  });
}

// ---------- clean (broom) ----------
{
  const headPts = [[8, 12], [16, 12], [19, 20.5], [5, 20.5]];
  const bristles = [P.line(10, 15.5, 9.5, 20.5), P.line(14, 15.5, 14.5, 20.5)];
  add({
    name: "clean",
    tags: ["broom", "sweep", "tidy", "清理", "清扫", "扫把"],
    stroke: [P.line(12, 2.5, 12, 8.5), P.rect(8.5, 8.5, 7, 3.5, 1), P.d(rpolyD(headPts, 1.5)), ...bristles],
    fill: (h) =>
      h.union(
        h.band(P.line(12, 2, 12, 8), 3),
        h.rrect(7.75, 7.75, 8.5, 3.5, 1.5),
        h.sub(grown(h, [[7.75, 12.25], [16.25, 12.25], [19, 20.5], [5, 20.5]], 1.5), bands(h, bristles, 1.75)),
      ),
    secondary: (h) => h.areaD(rpolyD(headPts, 1.5)),
  });
}

// ---------- save / save-as ----------
const disk = [[3.5, 3.5], [16.5, 3.5], [20.5, 7.5], [20.5, 20.5], [3.5, 20.5]];
const save = add({
  name: "save",
  tags: ["floppy", "disk", "store", "保存", "存储", "软盘"],
  stroke: [
    P.d(rpolyD(disk, 2.5)),
    P.d("M8 3.5V7a1 1 0 0 0 1 1h5.5a1 1 0 0 0 1-1V3.5"),
    P.d("M7 20.5V15a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v5.5"),
  ],
  fill: (h) =>
    h.sub(grown(h, disk, 2.5), h.rrect(7.75, 13.75, 8.5, 5, 1), h.band(P.line(9.25, 6, 14.25, 6), 1.75)),
  secondary: (h) => h.areaD(rpolyD(disk, 2.5)),
});
add(withBadge(save, "edit", { name: "save-as", tags: ["save copy", "save new", "另存为", "保存副本"] }));

// ---------- cut (scissors) ----------
{
  const blades = [P.line(8.6, 15.75, 17, 4), P.line(15.4, 15.75, 7, 4)];
  add({
    name: "cut",
    tags: ["scissors", "clip", "剪切", "剪刀"],
    stroke: [P.circle(7, 18, 2.75), P.circle(17, 18, 2.75), ...blades],
    fill: (h) =>
      h.union(
        h.sub(h.disc(7, 18, 3.6), h.disc(7, 18, 1.4)),
        h.sub(h.disc(17, 18, 3.6), h.disc(17, 18, 1.4)),
        bands(h, blades, 2.75),
      ),
    secondary: (h) => h.union(h.disc(7, 18, 2.75), h.disc(17, 18, 2.75)),
  });
}

// ---------- paste (clipboard) ----------
{
  const board = "M8.5 4.5H7A2.5 2.5 0 0 0 4.5 7v12A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 17 4.5h-1.5";
  add({
    name: "paste",
    tags: ["clipboard", "insert", "粘贴", "剪贴板"],
    stroke: [P.d(board), P.rect(8.5, 2.5, 7, 4, 1.25), P.line(8.5, 12, 15.5, 12), P.line(8.5, 16, 13, 16)],
    fill: (h) =>
      h.union(
        h.sub(
          h.rrect(3.75, 3.75, 16.5, 18.5, 3),
          h.rrect(6.75, 0.75, 10.5, 7.5, 2.25),
          h.band(P.line(8.5, 12, 15.5, 12), 1.75),
          h.band(P.line(8.5, 16, 13, 16), 1.75),
        ),
        h.rrect(7.75, 1.75, 8.5, 5.5, 1.75),
      ),
    secondary: (h) => h.rrect(4.5, 4.5, 15, 17, 2.5),
  });
}

// ---------- undo / redo ----------
add({
  name: "undo",
  tags: ["back", "revert", "撤销", "撤回"],
  stroke: [P.poly([[9, 14], [4, 9], [9, 4]]), P.d("M4 9h10.5a5.5 5.5 0 0 1 0 11H11")],
  fill: (h) => h.union(h.bandD("M8 9h6.5a5.5 5.5 0 0 1 0 11H11", 3), head(h, [[2.5, 9], [10, 1.75], [10, 16.25]])),
  secondary: (h) => h.areaD("M9 9h5.5a5.5 5.5 0 0 1 0 11H9Z"),
});
add({
  name: "redo",
  tags: ["forward", "repeat", "重做", "恢复"],
  stroke: [P.poly([[15, 14], [20, 9], [15, 4]]), P.d("M20 9H9.5a5.5 5.5 0 0 0 0 11H13")],
  fill: (h) => h.union(h.bandD("M16 9H9.5a5.5 5.5 0 0 0 0 11H13", 3), head(h, [[21.5, 9], [14, 1.75], [14, 16.25]])),
  secondary: (h) => h.areaD("M15 9H9.5a5.5 5.5 0 0 0 0 11H15Z"),
});

// ---------- reset / restore (counter-clockwise) ----------
{
  const arc = "M4 12a8 8 0 1 0 2.34-5.66L4 9";
  const arrow = [P.d(arc), P.poly([[4, 4], [4, 9], [9, 9]])];
  const arcFill = (h) => h.union(h.bandD("M3.5 12a8.5 8.5 0 1 0 2.65-6.15", 3), head(h, [[3, 2.75], [3, 10], [10.25, 10]], 1));
  add({
    name: "reset",
    tags: ["rotate ccw", "revert", "default", "重置", "复位", "恢复默认"],
    stroke: arrow,
    fill: arcFill,
    secondary: (h) => h.disc(12, 12, 8),
  });
  const hands = P.poly([[12, 8], [12, 12], [15, 14]]);
  add({
    name: "restore",
    tags: ["history", "recover", "version", "还原", "恢复", "历史版本"],
    stroke: [...arrow, hands],
    fill: (h) => h.union(arcFill(h), h.band(hands, 2.75)),
    secondary: (h) => h.disc(12, 12, 8),
  });
}

// ---------- sync ----------
{
  const arcA = "M4 11a8 8 0 0 1 14.6-4.5L20 8";
  const arcB = "M20 13a8 8 0 0 1-14.6 4.5L4 16";
  const half = (h) => h.union(h.bandD("M3.5 11a8.5 8.5 0 0 1 14.75-5.1", 3), head(h, [[21, 2.25], [21, 9], [14.25, 9]], 1));
  add({
    name: "sync",
    tags: ["synchronize", "two-way", "update", "同步", "双向同步"],
    stroke: [P.d(arcA), P.poly([[20, 3.5], [20, 8], [15.5, 8]]), P.d(arcB), P.poly([[4, 20.5], [4, 16], [8.5, 16]])],
    fill: (h) => h.union(half(h), h.rotated(half(h), 180)),
    secondary: (h) => h.disc(12, 12, 8),
  });
}

// ---------- search-plus / search-minus ----------
for (const [name, tags, glyph] of [
  ["search-plus", ["zoom in", "magnify", "enlarge", "放大", "放大镜"], [P.line(10.5, 8, 10.5, 13), P.line(8, 10.5, 13, 10.5)]],
  ["search-minus", ["zoom out", "shrink", "reduce", "缩小"], [P.line(8, 10.5, 13, 10.5)]],
]) {
  add({
    name,
    tags,
    stroke: [P.circle(10.5, 10.5, 6.5), P.line(15.25, 15.25, 20, 20), ...glyph],
    fill: (h) => h.union(h.sub(h.disc(10.5, 10.5, 8), bands(h, glyph, 2)), h.band(P.line(15.5, 15.5, 20, 20), 3.5)),
    secondary: (h) => h.disc(10.5, 10.5, 6.5),
  });
}

// ---------- filter variants (funnel shifted up-left to clear the badge) ----------
{
  const pts = [[2.5, 4], [17.5, 4], [11.5, 11], [11.5, 16.25], [8, 18.5], [8, 11]];
  const funnel = rpolyD(pts, 1);
  const small = {
    name: "filter-small",
    tags: [],
    categories: SYS,
    stroke: [P.d(funnel)],
    fill: (h) => grown(h, pts, 1),
    secondary: (h) => h.areaD(funnel),
  };
  // Solid indicator dot: an inner dot fills the octagon's hollow centre at thin weights.
  add({
    ...small,
    name: "filter-active",
    tags: ["filtered", "applied", "已筛选", "筛选中", "过滤"],
    stroke: [P.d(funnel), P.dot(18, 17.5, 1.5), P.dot(18, 17.5, 0.25)],
    fill: (h) => h.union(grown(h, pts, 1), h.disc(18, 17.5, 3)),
  });
  add(withBadge(small, "plus", { name: "filter-add", tags: ["add filter", "new filter", "添加筛选", "新增过滤"] }));
  add(withBadge(small, "x", { name: "filter-remove", tags: ["clear filter", "reset filter", "清除筛选", "移除过滤"] }));
}

// ---------- sort family ----------
{
  const upHead = (x) => P.poly([[x - 3.5, 7.5], [x, 4], [x + 3.5, 7.5]]);
  const downHead = (x) => P.poly([[x - 3.5, 16.5], [x, 20], [x + 3.5, 16.5]]);
  const upFill = (h, x) => head(h, [[x - 4.5, 8.5], [x, 3], [x + 4.5, 8.5]], 1);
  const downFill = (h, x) => head(h, [[x - 4.5, 15.5], [x, 21], [x + 4.5, 15.5]], 1);
  add({
    name: "sort",
    tags: ["order", "arrange", "up down", "排序", "顺序"],
    stroke: [P.line(8, 20, 8, 4), upHead(8), P.line(16, 4, 16, 20), downHead(16)],
    fill: (h) => h.union(h.band(P.line(8, 20.5, 8, 7), 3), upFill(h, 8), h.band(P.line(16, 3.5, 16, 17), 3), downFill(h, 16)),
    secondary: (h) => h.union(h.areaD(rpolyD([[4.5, 7.5], [8, 4], [11.5, 7.5]], 0.5)), h.areaD(rpolyD([[12.5, 16.5], [16, 20], [19.5, 16.5]], 0.5))),
  });

  const arrowDown = [P.line(6, 4, 6, 20), P.poly([[3, 17], [6, 20], [9, 17]])];
  const arrowDownFill = (h) => h.union(h.band(P.line(6, 3.5, 6, 17), 3), head(h, [[2.25, 16], [6, 21], [9.75, 16]], 1));
  for (const [name, tags, lens] of [
    ["sort-asc", ["ascending", "low to high", "升序", "从小到大"], [3, 6, 9]],
    ["sort-desc", ["descending", "high to low", "降序", "从大到小"], [9, 6, 3]],
  ]) {
    const bars = lens.map((l, i) => P.line(12, 6 + i * 6, 12 + l, 6 + i * 6));
    add({
      name,
      tags,
      stroke: [...arrowDown, ...bars],
      fill: (h) => h.union(arrowDownFill(h), bands(h, bars)),
      secondary: (h) => h.areaD(rpolyD([[3, 17], [6, 20], [9, 17]], 0.5)),
    });
  }

  const alpha = [
    P.poly([[13, 10.5], [16, 3.5], [19, 10.5]]),
    P.line(14.3, 8.25, 17.7, 8.25),
    P.poly([[13, 13.5], [19, 13.5], [13, 20.5], [19, 20.5]]),
  ];
  add({
    name: "sort-alpha",
    tags: ["a-z", "alphabetical", "name order", "字母排序", "按名称排序"],
    stroke: [...arrowDown, ...alpha],
    fill: (h) => h.union(arrowDownFill(h), bands(h, alpha, 2.75)),
    secondary: (h) => h.areaD(rpolyD([[3, 17], [6, 20], [9, 17]], 0.5)),
  });

  const num = [
    P.poly([[14.25, 5], [16.25, 3.5], [16.25, 10.5]]),
    P.line(14.25, 10.5, 18.25, 10.5),
    P.circle(16, 15.75, 2.25),
    P.d("M18.25 15.75v2.5a2.25 2.25 0 0 1-2.25 2.25h-1"),
  ];
  add({
    name: "sort-number",
    tags: ["1-9", "numeric", "number order", "数字排序", "按数值排序"],
    stroke: [...arrowDown, ...num],
    fill: (h) => h.union(arrowDownFill(h), bands(h, num, 2.75)),
    secondary: (h) => h.areaD(rpolyD([[3, 17], [6, 20], [9, 17]], 0.5)),
  });
}

// ---------- sliders / controls ----------
{
  const knobs = [[15, 6], [8, 12], [13, 18]];
  const lines = knobs.flatMap(([x, y]) => [P.line(3.5, y, x - 2.25, y), P.line(x + 2.25, y, 20.5, y)]);
  const sliders = add({
    name: "sliders",
    tags: ["adjust", "tune", "parameters", "调节", "参数", "滑块"],
    stroke: [...lines, ...knobs.map(([x, y]) => P.circle(x, y, 2.25))],
    fill: (h) => h.union(knobs.map(([, y]) => h.band(P.line(3.5, y, 20.5, y), 2.5)), knobs.map(([x, y]) => h.disc(x, y, 3.25))),
    secondary: (h) => h.union(knobs.map(([x, y]) => h.disc(x, y, 2.25))),
  });
  add(rotateDef(sliders, -90, { name: "controls", tags: ["mixer", "equalizer", "settings", "控制", "调控", "控制项"] }));
}

// ---------- import / export ----------
{
  const pageR = "M9 8.5V5.5A2.5 2.5 0 0 1 11.5 3h6A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-6A2.5 2.5 0 0 1 9 18.5v-3";
  const pageL = "M15 8.5V5.5A2.5 2.5 0 0 0 12.5 3h-6A2.5 2.5 0 0 0 4 5.5v13A2.5 2.5 0 0 0 6.5 21h6a2.5 2.5 0 0 0 2.5-2.5v-3";
  const arrowFill = (h, x1, x2) => {
    const pts = [[x2 - 4.5, 7.75], [x2 + 1, 12], [x2 - 4.5, 16.25]];
    return { body: h.union(h.band(P.line(x1, 12, x2 - 3, 12), 3), head(h, pts, 1)), knock: h.union(h.band(P.line(x1 - 2, 12, x2 - 3, 12), 5.5), grown(h, pts, 1, 1.25)) };
  };
  add({
    name: "import",
    tags: ["bring in", "load", "file in", "导入", "引入"],
    stroke: [P.d(pageR), P.line(3, 12, 14.5, 12), P.poly([[11.5, 9], [14.5, 12], [11.5, 15]])],
    fill: (h) => {
      const a = arrowFill(h, 2.5, 14.5);
      return h.union(h.sub(h.rrect(8.25, 2.25, 12.5, 19.5, 3.25), a.knock), a.body);
    },
    secondary: (h) => h.rrect(9, 3, 11, 18, 2.5),
  });
  add({
    name: "export",
    tags: ["send out", "output", "file out", "导出", "输出"],
    stroke: [P.d(pageL), P.line(9.5, 12, 21, 12), P.poly([[18, 9], [21, 12], [18, 15]])],
    fill: (h) => {
      const a = arrowFill(h, 9.5, 21);
      return h.union(h.sub(h.rrect(3.25, 2.25, 12.5, 19.5, 3.25), a.knock), a.body);
    },
    secondary: (h) => h.rrect(4, 3, 11, 18, 2.5),
  });
}

// ---------- print ----------
{
  const top = "M7 8V4.5a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 17 4.5V8";
  const body = "M7 17.5H5.5A2.5 2.5 0 0 1 3 15v-4.5A2.5 2.5 0 0 1 5.5 8h13a2.5 2.5 0 0 1 2.5 2.5V15a2.5 2.5 0 0 1-2.5 2.5H17";
  add({
    name: "print",
    tags: ["printer", "hard copy", "打印", "打印机"],
    stroke: [P.d(top), P.d(body), P.rect(7, 13.5, 10, 7.5, 1)],
    fill: (h) =>
      h.union(
        h.bandD(top, 2.75),
        h.sub(h.rrect(2.25, 7.25, 19.5, 11, 3), h.rrect(5.75, 12.25, 12.5, 10, 1.75)),
        h.rrect(6.75, 13.25, 10.5, 8.25, 1.25),
      ),
    secondary: (h) => h.rrect(3, 8, 18, 9.5, 2.5),
  });
}

// ---------- share-2 (box + arrow up) ----------
{
  const box = "M8.5 9.5H7A2.5 2.5 0 0 0 4.5 12v6.5A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5V12A2.5 2.5 0 0 0 17 9.5h-1.5";
  add({
    name: "share-2",
    tags: ["share out", "send", "ios share", "分享", "发送"],
    stroke: [P.d(box), P.line(12, 14.5, 12, 3), P.poly([[8.5, 6.5], [12, 3], [15.5, 6.5]])],
    fill: (h) =>
      h.union(h.bandD(box, 3), h.band(P.line(12, 15, 12, 6), 3), head(h, [[7.5, 7.5], [12, 2], [16.5, 7.5]], 1)),
    secondary: (h) => h.rrect(4.5, 9.5, 15, 11.5, 2.5),
  });
}

// ---------- attach / detach / unlink ----------
{
  const clip = "M17 8.5v7.5a5 5 0 0 1-10 0V6.5a3.5 3.5 0 0 1 7 0V16a1.75 1.75 0 0 1-3.5 0V8.5";
  const upright = {
    name: "attach",
    tags: ["paperclip", "attachment", "附件", "添加附件", "回形针"],
    categories: SYS,
    stroke: [P.d(clip)],
    fill: (h) => h.bandD(clip, 2.75),
    secondary: (h) => h.areaD("M17 8.5v7.5a5 5 0 0 1-10 0V6.5a3.5 3.5 0 0 1 7 0V16Z"),
  };
  const attach = add(rotateDef(upright, 40));
  add(withSlash(attach, { name: "detach", tags: ["remove attachment", "unattach", "移除附件", "取消附件"] }));
  // Broken chain: the two link halves pulled apart, with sparks at the break.
  const pill = (h, cx, cy, w, ht, r) => {
    const q = h.rrect(cx - w / 2, cy - ht / 2, w, ht, r);
    q.rotate(-45, h.pt(cx, cy));
    return q;
  };
  const { h: hh } = require("../lib.cjs");
  const A = [7.2, 16.8];
  const B = [16.8, 7.2];
  const pa = pill(hh, ...A, 9.5, 6, 3).getPathData(null, 2);
  const pb = pill(hh, ...B, 9.5, 6, 3).getPathData(null, 2);
  const sparks = [P.line(9, 3, 9, 5.5), P.line(3, 9, 5.5, 9), P.line(15, 18.5, 15, 21), P.line(18.5, 15, 21, 15)];
  add({
    name: "unlink",
    tags: ["break link", "disconnect", "broken link", "取消链接", "断开链接"],
    stroke: [P.d(pa), P.d(pb), ...sparks],
    fill: (h) =>
      h.union(
        h.sub(pill(h, ...A, 11.5, 8, 4), pill(h, ...A, 6, 2.5, 1.25)),
        h.sub(pill(h, ...B, 11.5, 8, 4), pill(h, ...B, 6, 2.5, 1.25)),
        bands(h, sparks, 2.75),
      ),
    secondary: (h) => h.union(h.areaD(pa), h.areaD(pb)),
  });
}

// ---------- pin / unpin ----------
{
  const pts = [[9.5, 3.5], [14.5, 3.5], [14.5, 9], [17.5, 12.5], [17.5, 15], [6.5, 15], [6.5, 12.5], [9.5, 9]];
  const pin = add({
    name: "pin",
    tags: ["pushpin", "stick", "keep on top", "固定", "置顶", "图钉"],
    stroke: [P.d(rpolyD(pts, 0.75)), P.line(8, 3.5, 16, 3.5), P.line(12, 15, 12, 21)],
    fill: (h) => h.union(grown(h, pts, 0.75), h.band(P.line(8, 3.25, 16, 3.25), 3), h.band(P.line(12, 15, 12, 21.25), 2.75)),
    secondary: (h) => h.areaD(rpolyD(pts, 0.75)),
  });
  add(withSlash(pin, { name: "unpin", tags: ["unstick", "remove pin", "取消固定", "取消置顶"] }));
}

// ---------- unfavorite ----------
add(withSlash(base("star"), { name: "unfavorite", tags: ["remove favorite", "unstar", "取消收藏", "取消星标"] }));

// ---------- archive / unarchive ----------
{
  const boxD = "M4.5 8.5v10a2.5 2.5 0 0 0 2.5 2.5h10a2.5 2.5 0 0 0 2.5-2.5v-10";
  const shell = (h, knock) =>
    h.union(h.rrect(1.75, 2.75, 20.5, 6.5, 2), h.sub(h.areaD("M3.75 10.25h16.5v8.25a3.25 3.25 0 0 1-3.25 3.25H7a3.25 3.25 0 0 1-3.25-3.25Z"), knock));
  const slot = P.line(10, 12.5, 14, 12.5);
  add({
    name: "archive",
    tags: ["box", "store", "file away", "归档", "存档", "收纳"],
    stroke: [P.rect(2.5, 3.5, 19, 5, 1.5), P.d(boxD), slot],
    fill: (h) => shell(h, h.band(P.line(10, 13.5, 14, 13.5), 1.75)),
    secondary: (h) => h.areaD(`${boxD}Z`),
  });
  const up = [P.line(12, 18, 12, 12), P.poly([[9.5, 14.5], [12, 12], [14.5, 14.5]])];
  add({
    name: "unarchive",
    tags: ["restore from archive", "unpack", "取消归档", "恢复归档"],
    stroke: [P.rect(2.5, 3.5, 19, 5, 1.5), P.d(boxD), ...up],
    fill: (h) => shell(h, bands(h, [P.line(12, 18.25, 12, 12.75), P.poly([[9.75, 15], [12, 12.75], [14.25, 15]])], 1.75)),
    secondary: (h) => h.areaD(`${boxD}Z`),
  });
}

// ---------- recycle (three arrows chasing round a loop) ----------
{
  const f = (n) => Math.round(n * 100) / 100;
  const R = 7.5;
  const at = (deg, r = R) => [12 + r * Math.cos((deg * Math.PI) / 180), 12 + r * Math.sin((deg * Math.PI) / 180)];
  const arc = (a0, a1) => {
    const p0 = at(a0);
    const p1 = at(a1);
    return `M${f(p0[0])} ${f(p0[1])}A${R} ${R} 0 0 1 ${f(p1[0])} ${f(p1[1])}`;
  };
  // Clockwise arrows; the head sits at the arc end, pointing along the tangent.
  const arrows = [-90, 30, 150].map((s0) => {
    const a0 = s0 + 22;
    const a1 = s0 + 112;
    const e = at(a1);
    const t = [-Math.sin((a1 * Math.PI) / 180), Math.cos((a1 * Math.PI) / 180)];
    const n = [Math.cos((a1 * Math.PI) / 180), Math.sin((a1 * Math.PI) / 180)];
    const wing = (k, sgn) => [f(e[0] - t[0] * k + sgn * n[0] * k), f(e[1] - t[1] * k + sgn * n[1] * k)];
    return {
      stroke: [P.d(arc(a0, a1)), P.poly([wing(2.75, 1), e, wing(2.75, -1)])],
      fill: (h) =>
        h.union(h.bandD(arc(a0, a1 - 12), 3), head(h, [wing(3.4, 1), [f(e[0] + t[0] * 1.25), f(e[1] + t[1] * 1.25)], wing(3.4, -1)], 1)),
    };
  });
  add({
    name: "recycle",
    tags: ["recycle bin", "reuse", "loop", "回收", "回收站", "循环利用"],
    stroke: arrows.flatMap((a) => a.stroke),
    fill: (h) => h.union(arrows.map((a) => a.fill(h))),
    secondary: (h) => h.disc(12, 12, 8),
  });
}

// ---------- move-to / copy-to ----------
add(withBadge(base("folder"), "arrow-right", { name: "move-to", tags: ["move", "relocate", "transfer", "移动到", "移动"] }));
add(withBadge(base("copy"), "arrow-right", { name: "copy-to", tags: ["copy into", "duplicate to", "复制到"] }));

// ---------- merge / split ----------
{
  const mergeLines = [P.poly([[6, 21], [6, 16.5], [12, 10.5]]), P.poly([[18, 21], [18, 16.5], [12, 10.5]]), P.line(12, 10.5, 12, 3.5)];
  add({
    name: "merge",
    tags: ["combine", "join", "converge", "合并", "汇合"],
    stroke: [...mergeLines, P.poly([[8.5, 7], [12, 3.5], [15.5, 7]])],
    fill: (h) => h.union(bands(h, mergeLines.slice(0, 2)), h.band(P.line(12, 11, 12, 7), 3), head(h, [[7.5, 8], [12, 2.5], [16.5, 8]], 1)),
    secondary: (h) => h.areaD(rpolyD([[6, 21], [6, 16.5], [12, 10.5], [18, 16.5], [18, 21]], 1)),
  });
  const splitLines = [P.line(12, 21, 12, 13.5), P.poly([[12, 13.5], [6, 7.5], [6, 3.5]]), P.poly([[12, 13.5], [18, 7.5], [18, 3.5]])];
  add({
    name: "split",
    tags: ["divide", "fork", "branch", "拆分", "分流", "分割"],
    stroke: [...splitLines, P.poly([[3, 6.5], [6, 3.5], [9, 6.5]]), P.poly([[15, 6.5], [18, 3.5], [21, 6.5]])],
    fill: (h) =>
      h.union(
        h.band(P.line(12, 21, 12, 13.5), 3),
        h.band(P.poly([[12, 13.5], [6, 7.5], [6, 6]]), 3),
        h.band(P.poly([[12, 13.5], [18, 7.5], [18, 6]]), 3),
        head(h, [[2.25, 7.25], [6, 2.5], [9.75, 7.25]], 1),
        head(h, [[14.25, 7.25], [18, 2.5], [21.75, 7.25]], 1),
      ),
    secondary: (h) => h.areaD(rpolyD([[12, 13.5], [6, 7.5], [6, 4.5], [18, 4.5], [18, 7.5]], 1)),
  });
}

// ---------- swap / replace ----------
add({
  name: "swap",
  tags: ["exchange", "switch", "left right", "交换", "互换", "切换"],
  stroke: [P.line(4, 7.5, 20, 7.5), P.poly([[16.5, 4], [20, 7.5], [16.5, 11]]), P.line(20, 16.5, 4, 16.5), P.poly([[7.5, 13], [4, 16.5], [7.5, 20]])],
  fill: (h) =>
    h.union(
      h.band(P.line(3.5, 7.5, 17, 7.5), 3),
      head(h, [[15.5, 3], [21, 7.5], [15.5, 12]], 1),
      h.band(P.line(20.5, 16.5, 7, 16.5), 3),
      head(h, [[8.5, 12], [3, 16.5], [8.5, 21]], 1),
    ),
  secondary: (h) => h.rrect(4, 7.5, 16, 9, 2),
});
{
  const arcs = [P.d("M14 4.5h2.5a3 3 0 0 1 3 3V10"), P.d("M10 19.5H7.5a3 3 0 0 1-3-3V14")];
  const hds = [P.poly([[17.5, 8.5], [19.5, 10.5], [21.5, 8.5]]), P.poly([[2.5, 15.5], [4.5, 13.5], [6.5, 15.5]])];
  add({
    name: "replace",
    tags: ["substitute", "swap item", "exchange", "替换", "置换"],
    stroke: [P.rect(3, 3, 7, 7, 1.5), P.rect(14, 14, 7, 7, 1.5), ...arcs, ...hds],
    fill: (h) =>
      h.union(
        h.rrect(2.25, 2.25, 8.5, 8.5, 2),
        h.rrect(13.25, 13.25, 8.5, 8.5, 2),
        h.bandD("M14 4.5h2.5a3 3 0 0 1 3 3V9", 2.75),
        h.bandD("M10 19.5H7.5a3 3 0 0 1-3-3V15", 2.75),
        head(h, [[16.5, 8.5], [19.5, 11.75], [22.5, 8.5]], 0.75),
        head(h, [[1.5, 15.5], [4.5, 12.25], [7.5, 15.5]], 0.75),
      ),
    secondary: (h) => h.union(h.rrect(3, 3, 7, 7, 1.5), h.rrect(14, 14, 7, 7, 1.5)),
  });
}

// ---------- compare (before / after) ----------
{
  const chev = [P.poly([[8.5, 9.5], [6, 12], [8.5, 14.5]]), P.poly([[15.5, 9.5], [18, 12], [15.5, 14.5]])];
  add({
    name: "compare",
    tags: ["diff", "before after", "contrast", "对比", "比较", "差异"],
    stroke: [P.rect(3, 5, 18, 14, 2.5), P.line(12, 2.5, 12, 21.5), ...chev],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(2.25, 4.25, 19.5, 15.5, 3), h.band(P.line(12, 1, 12, 23), 4.5), bands(h, chev, 1.75)),
        h.band(P.line(12, 2.25, 12, 21.75), 2.5),
      ),
    secondary: (h) => h.rrect(3, 5, 9, 14, 2.5),
  });
}

// ---------- inspect ----------
{
  const frame = "M11.5 20.5H6A2.5 2.5 0 0 1 3.5 18V6A2.5 2.5 0 0 1 6 3.5h12A2.5 2.5 0 0 1 20.5 6v5.5";
  const ptr = [[12, 12], [21, 15], [17, 17], [15, 21]];
  add({
    name: "inspect",
    tags: ["inspect element", "examine", "pointer", "检查", "审查元素", "检视"],
    stroke: [P.d(frame), P.d(rpolyD(ptr, 0.75))],
    fill: (h) =>
      h.union(h.sub(h.rrect(2.75, 2.75, 18.5, 18.5, 3.25), grown(h, ptr, 0.75, 1.9)), grown(h, ptr, 0.75, 0.6)),
    secondary: (h) => h.sub(h.rrect(3.5, 3.5, 17, 17, 2.5), grown(h, ptr, 0.75, 1.5)),
  });
}

// ---------- scan / capture ----------
{
  const corners = [
    P.d("M3.5 8V6A2.5 2.5 0 0 1 6 3.5h2"),
    P.d("M16 3.5h2A2.5 2.5 0 0 1 20.5 6v2"),
    P.d("M20.5 16v2a2.5 2.5 0 0 1-2.5 2.5h-2"),
    P.d("M8 20.5H6A2.5 2.5 0 0 1 3.5 18v-2"),
  ];
  const line = P.line(7, 12, 17, 12);
  add({
    name: "scan",
    tags: ["scanner", "qr", "barcode", "扫描", "扫码"],
    stroke: [...corners, line],
    fill: (h) => h.union(bands(h, corners), h.band(P.line(6.5, 12, 17.5, 12), 3)),
    secondary: (h) => h.rrect(6, 6, 12, 12, 1.5),
  });
  add({
    name: "capture",
    tags: ["screenshot", "focus", "snapshot", "截图", "截取", "拍摄"],
    stroke: [...corners, P.circle(12, 12, 3.5)],
    fill: (h) => h.union(bands(h, corners), h.disc(12, 12, 4.5)),
    secondary: (h) => h.rrect(6, 6, 12, 12, 1.5),
  });
}

// ---------- selection family ----------
{
  const marquee = [
    P.d("M3.5 7V6A2.5 2.5 0 0 1 6 3.5h1"),
    P.d("M17 3.5h1A2.5 2.5 0 0 1 20.5 6v1"),
    P.d("M20.5 17v1a2.5 2.5 0 0 1-2.5 2.5h-1"),
    P.d("M7 20.5H6A2.5 2.5 0 0 1 3.5 18v-1"),
    P.line(10.5, 3.5, 13.5, 3.5),
    P.line(10.5, 20.5, 13.5, 20.5),
    P.line(3.5, 10.5, 3.5, 13.5),
    P.line(20.5, 10.5, 20.5, 13.5),
  ];
  const inner = (h) => h.rrect(7, 7, 10, 10, 2);
  add({
    name: "select",
    tags: ["marquee", "selection", "area", "选择", "选区", "框选"],
    stroke: marquee,
    fill: (h) => h.union(bands(h, marquee), inner(h)),
    secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 2.5),
  });
  const check = [P.poly([[8, 12.25], [10.75, 15], [16, 9.5]])];
  add({
    name: "select-all",
    tags: ["check all", "all", "全选", "选择全部"],
    stroke: [...marquee, ...check],
    fill: (h) => h.union(bands(h, marquee), h.sub(h.rrect(6.25, 6.25, 11.5, 11.5, 2), bands(h, [P.poly([[9, 12.25], [11, 14.25], [15, 10]])], 1.75))),
    secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 2.5),
  });
  const x = [P.line(9, 9, 15, 15), P.line(15, 9, 9, 15)];
  add({
    name: "deselect",
    tags: ["unselect", "clear selection", "取消选择", "取消全选"],
    stroke: [...marquee, ...x],
    fill: (h) => h.union(bands(h, marquee), h.sub(h.rrect(6.25, 6.25, 11.5, 11.5, 2), bands(h, [P.line(9.75, 9.75, 14.25, 14.25), P.line(14.25, 9.75, 9.75, 14.25)], 1.75))),
    secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 2.5),
  });

  const rows = [6, 12, 18];
  const ms = rows.flatMap((y) => [P.poly([[3, y], [4.75, y + 1.75], [8, y - 1.75]]), P.line(11.5, y, 21, y)]);
  add({
    name: "multi-select",
    tags: ["list check", "checklist", "multiple", "多选", "批量选择", "勾选列表"],
    stroke: ms,
    fill: (h) => bands(h, ms),
    secondary: (h) => h.rrect(2, 3, 8, 18, 2),
  });

  const mid = "M6.5 10V8.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H14";
  const back = "M10 6.5V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-1.5";
  add({
    name: "batch",
    tags: ["bulk", "stack", "multiple", "批量", "批处理", "批量操作"],
    stroke: [P.rect(3, 10, 11, 11, 2), P.d(mid), P.d(back)],
    fill: (h) => h.union(h.rrect(2.25, 9.25, 12.5, 12.5, 2.75), h.bandD(mid, 2.75), h.bandD(back, 2.75)),
    secondary: (h) => h.rrect(3, 10, 11, 11, 2),
  });
}

// ---------- run / pause / stop / submit ----------
{
  const tri = [[7.5, 4], [20, 12], [7.5, 20]];
  add({
    name: "run",
    tags: ["play", "start", "execute", "运行", "执行", "开始"],
    stroke: [P.d(rpolyD(tri, 2))],
    fill: (h) => grown(h, tri, 2),
    secondary: (h) => h.areaD(rpolyD(tri, 2)),
  });
  add({
    name: "pause",
    tags: ["hold", "suspend", "暂停", "挂起"],
    stroke: [P.rect(6, 4.5, 4, 15, 1.25), P.rect(14, 4.5, 4, 15, 1.25)],
    fill: (h) => h.union(h.rrect(5.25, 3.75, 5.5, 16.5, 1.75), h.rrect(13.25, 3.75, 5.5, 16.5, 1.75)),
    secondary: (h) => h.union(h.rrect(6, 4.5, 4, 15, 1.25), h.rrect(14, 4.5, 4, 15, 1.25)),
  });
  add({
    name: "stop",
    tags: ["halt", "end", "terminate", "停止", "终止"],
    stroke: [P.rect(5, 5, 14, 14, 2.5)],
    fill: (h) => h.rrect(4.25, 4.25, 15.5, 15.5, 3),
    secondary: (h) => h.rrect(5, 5, 14, 14, 2.5),
  });
  const plane = [[21, 3], [14.5, 21], [10.5, 13.5], [3, 9.5]];
  add({
    name: "submit",
    tags: ["send", "paper plane", "post", "提交", "发送", "纸飞机"],
    stroke: [P.d(rpolyD(plane, 1)), P.line(21, 3, 10.5, 13.5)],
    fill: (h) => h.sub(grown(h, plane, 1), h.band(P.line(22, 2, 11, 13), 1.75)),
    secondary: (h) => h.areaD(rpolyD(plane, 1)),
  });
}

module.exports = {
  defs,
  aliases: {
    plus: ["add"],
    minus: ["remove", "subtract"],
    trash: ["delete"],
    x: ["close", "cancel"],
    "x-circle": ["clear"],
    check: ["confirm"],
    refresh: ["reload"],
    sync: ["synchronize"],
    copy: ["duplicate", "clone"],
    sliders: ["tune"],
    star: ["star-filled", "favorite"],
    bookmark: ["bookmark-filled"],
    eye: ["view", "show", "preview"],
    "eye-off": ["hide"],
    run: ["execute", "resume"],
  },
};
