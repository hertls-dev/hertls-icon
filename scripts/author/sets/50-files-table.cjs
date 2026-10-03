// Files (doc §9) and table operations (doc §13).
// File actions are `file` / `folder` + badge; file types are the `file` page with a small glyph
// inside (no text). The table family derives from one `table` grid plus `row` / `column` bases.
const { P, rotateDef, rpolyD, withBadge, withSlash } = require("../lib.cjs");
const core = require("../icons.cjs");

const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => coreDefs.find((d) => d.name === name);
const SYS = ["system"];
const glyphDisc = (h) => h.disc(12, 12, 10);

const defs = [];
const add = (def) => defs.push({ categories: SYS, ...def });
/** Rounded rect as path data, so `rotateDef` can turn it. */
const rectD = (x, y, w, hh, r) =>
  `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + hh - r}a${r} ${r} 0 0 1-${r} ${r}H${x + r}a${r} ${r} 0 0 1-${r}-${r}V${y + r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
const badge = (b, name, tags, extra) => add(withBadge(b, name, { name: extra, tags }));

// =====================================================================
// Files
// =====================================================================
const fileDef = base("file");
const folderDef = base("folder");
const FILE = "M14 3H7a2.5 2.5 0 0 0-2.5 2.5v13A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5V8.5Z";
const FOLD = "M14 3v4a1.5 1.5 0 0 0 1.5 1.5h4";

for (const [b, name, tags] of [
  ["plus", "file-add", ["new file", "create document", "新建文件", "添加文件"]],
  ["minus", "file-remove", ["remove file", "delete document", "移除文件", "删除文件"]],
  ["edit", "file-edit", ["edit file", "modify document", "编辑文件", "修改文档"]],
  ["search", "file-search", ["find file", "search document", "查找文件", "搜索文档"]],
  ["check", "file-check", ["approved", "verified file", "文件已确认", "审核通过"]],
  ["x", "file-x", ["invalid file", "file error", "close file", "文件错误", "无效文件"]],
  ["lock", "file-lock", ["locked file", "protected", "encrypted", "加密文件", "文件锁定"]],
  ["arrow-down", "file-download", ["download file", "save", "下载文件", "保存文件"]],
  ["arrow-up", "file-upload", ["upload file", "attach", "上传文件", "附件"]],
]) {
  badge(fileDef, b, tags, name);
}

// Page with a fold; the fill knocks the glyph out of the solid page.
const fileFill = (h) => h.sub(h.scaled(h.areaD(FILE), 1.07), h.bandD("M14 1.5V7a1.75 1.75 0 0 0 1.75 1.75H21", 1.75));
function fileType(name, tags, glyph, knock) {
  add({
    name,
    tags,
    stroke: [P.d(FILE), P.d(FOLD), ...glyph],
    fill: (h) => h.sub(fileFill(h), knock ? knock(h) : glyph.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.areaD(FILE),
  });
}

fileType("file-text", ["document", "text file", "txt", "文本文件", "文档"], [
  P.line(8.5, 9, 10.5, 9),
  P.line(8.5, 13, 15.5, 13),
  P.line(8.5, 17, 15.5, 17),
]);
fileType("file-code", ["source", "script", "developer", "代码文件", "源码"], [
  P.poly([[10, 11], [7.75, 14], [10, 17]]),
  P.poly([[14, 11], [16.25, 14], [14, 17]]),
]);
{
  const sun = P.circle(9.75, 10.75, 1.5);
  const hills = P.poly([[7.5, 18], [11, 14], [13, 16.25], [14.25, 15], [16.5, 17.5]]);
  fileType("file-image", ["picture file", "photo", "jpg", "png", "图片文件", "照片"], [sun, hills], (h) =>
    h.union(h.disc(9.75, 10.75, 2.4), h.band(hills, 1.75)),
  );
}
{
  const play = rpolyD([[10, 10.75], [15.25, 14], [10, 17.25]], 1);
  fileType("file-video", ["video file", "movie", "mp4", "视频文件", "影片"], [P.d(play)], (h) =>
    h.scaled(h.areaD(play), 1.35, h.pt(11.75, 14)),
  );
}
{
  const head = P.dot(10.25, 16.75, 1);
  const stem = P.line(11.75, 16.75, 11.75, 10.5);
  const flag = P.line(11.75, 10.5, 15, 11.75);
  fileType("file-audio", ["audio file", "music", "mp3", "sound", "音频文件", "音乐"], [head, stem, flag], (h) =>
    h.union(h.disc(10.25, 16.75, 2.75), h.band(stem, 1.75), h.band(flag, 1.75)),
  );
}
{
  // Acrobat-like three-lobed loop.
  const loop = "M12 10.25c.6 3.4 1.9 5.6 4.25 7.25c-2.9-.9-5.6-.9-8.5 0c2.35-1.65 3.65-3.85 4.25-7.25Z";
  fileType("file-pdf", ["pdf", "portable document", "acrobat", "PDF文件", "电子文档"], [P.d(loop)], (h) =>
    h.scaled(h.areaD(loop), 1.45, h.pt(12, 15)),
  );
}
fileType("file-word", ["word", "doc", "docx", "Word文档", "文字处理"], [
  P.poly([[7.75, 11], [9.5, 17], [12, 12.5], [14.5, 17], [16.25, 11]]),
]);
fileType("file-excel", ["excel", "spreadsheet", "xls", "xlsx", "Excel表格", "电子表格"], [
  P.rect(8, 10.5, 8, 7.5, 1),
  P.line(8, 14.25, 16, 14.25),
  P.line(12, 10.5, 12, 18),
]);
fileType("file-ppt", ["powerpoint", "presentation", "slides", "pptx", "演示文稿", "幻灯片"], [
  P.circle(12, 14.5, 4),
  P.poly([[12, 10.5], [12, 14.5], [16, 14.5]]),
]);
fileType("file-csv", ["csv", "comma separated", "data export", "CSV文件", "数据文件"], [
  ...[11, 14, 17].flatMap((y) => [P.line(8.5, y, 10, y), P.line(13.5, y, 15.5, y)]),
]);
fileType("file-json", ["json", "data", "config data", "JSON文件", "数据"], [
  P.d("M10 10.5h-.25a1.25 1.25 0 0 0-1.25 1.25v1.25l-1 1 1 1v1.25a1.25 1.25 0 0 0 1.25 1.25H10"),
  P.d("M14 10.5h.25a1.25 1.25 0 0 1 1.25 1.25v1.25l1 1-1 1v1.25a1.25 1.25 0 0 1-1.25 1.25H14"),
]);
fileType("file-xml", ["xml", "markup", "tree", "structured data", "XML文件", "标记语言"], [
  P.dot(9, 10.25, 0.6),
  P.poly([[9, 12.75], [9, 17.5], [11, 17.5]]),
  P.line(9, 14, 11, 14),
  P.dot(14.75, 14, 0.6),
  P.dot(14.75, 17.5, 0.6),
], (h) =>
  h.union(
    [[9, 10.25], [14.75, 14], [14.75, 17.5]].map(([x, y]) => h.disc(x, y, 2.1)),
    h.band(P.poly([[9, 12.75], [9, 17.5], [11, 17.5]]), 1.75),
    h.band(P.line(9, 14, 11, 14), 1.75),
  ),
);
{
  const teeth = [P.line(8.5, 6, 10, 6), P.line(10, 9, 11.5, 9), P.line(8.5, 12, 10, 12)];
  const pull = P.rect(8, 14.5, 4, 4.5, 1.25);
  fileType("file-zip", ["zip", "archive", "compressed", "rar", "压缩包", "归档"], [...teeth, pull], (h) =>
    h.union(teeth.map((p) => h.band(p, 1.75)), h.sub(h.rrect(7.1, 13.6, 5.8, 6.3, 1.9), h.rrect(9.4, 15.9, 1.2, 1.7, 0.4))),
  );
}
fileType("file-log", ["log", "logs", "records", "history", "日志文件", "记录"], [
  ...[10.5, 14, 17.5].flatMap((y) => [P.dot(8.5, y, 0.25), P.line(11.5, y, 15.5, y)]),
]);
{
  const tracks = [P.line(8, 11.5, 16, 11.5), P.line(8, 16.5, 16, 16.5)];
  const knobs = [[13.5, 11.5], [10.5, 16.5]];
  fileType("file-config", ["config file", "settings file", "ini", "yaml", "配置文件", "设置"], [...tracks, ...knobs.map(([x, y]) => P.dot(x, y, 1.1))], (h) =>
    h.union(tracks.map((p) => h.band(p, 1.75)), knobs.map(([x, y]) => h.disc(x, y, 2.35))),
  );
}
fileType("file-template", ["template", "layout", "boilerplate", "模板文件", "模版"], [
  P.line(8.5, 10, 12, 10),
  P.rect(8.5, 13, 7, 5, 1),
], (h) => h.union(h.band(P.line(8.5, 10, 12, 10), 1.75), h.sub(h.rrect(7.6, 12.1, 8.8, 6.8, 1.9), h.rrect(10.4, 14.9, 3.2, 1.2, 0.3))));
fileType("file-contract", ["contract", "agreement", "signature", "sign", "合同", "协议", "签署"], [
  P.line(8.5, 10.5, 15.5, 10.5),
  P.line(8.5, 13.5, 13, 13.5),
  P.d("M8 17.75c.9-1.6 1.8-1.6 2.3-.3s1.4 1.3 2.2 0 1.6-1.2 3.25.1"),
]);
{
  const seal = P.circle(12, 13, 2.5);
  const ribbon = P.poly([[10.5, 15], [10, 18.75], [12, 17.75], [14, 18.75], [13.5, 15]]);
  fileType("file-certificate", ["certificate", "license", "award", "credential", "证书", "资质"], [seal, ribbon], (h) =>
    h.union(h.disc(12, 13, 3.4), h.band(ribbon, 1.75)),
  );
}
fileType("file-invoice", ["invoice", "bill", "receipt", "payment", "发票", "账单"], [
  P.d("M14.25 9.5h-2.75a2 2 0 0 0 0 4h1a2 2 0 0 1 0 4H9.75"),
  P.line(12, 8.25, 12, 9.5),
  P.line(12, 17.5, 12, 18.75),
]);
fileType("file-report", ["report", "chart", "analytics", "statistics", "报告", "报表", "统计"], [
  P.line(9, 15, 9, 17.75),
  P.line(12, 11, 12, 17.75),
  P.line(15, 13.5, 15, 17.75),
]);
{
  const back = "M4.5 17V5.5A2.5 2.5 0 0 1 7 3h6.5";
  const front = "M15.5 6.5H11a2.5 2.5 0 0 0-2.5 2.5v9.5A2.5 2.5 0 0 0 11 21h6.5a2.5 2.5 0 0 0 2.5-2.5V11Z";
  const fold = "M15.5 6.5v3a1.5 1.5 0 0 0 1.5 1.5h3";
  add({
    name: "file-copy",
    tags: ["duplicate file", "copy document", "files", "复制文件", "副本"],
    stroke: [P.d(back), P.d(front), P.d(fold)],
    fill: (h) =>
      h.union(
        h.sub(h.scaled(h.areaD(front), 1.08, h.pt(14.25, 13.75)), h.bandD("M15.5 5v4.25a1.75 1.75 0 0 0 1.75 1.75H21.5", 1.75)),
        h.sub(h.band(P.d(back), 2.75), h.rrect(7, 5, 15, 17.5, 3.5)),
      ),
    secondary: (h) => h.areaD(front),
  });
}

// ---------- folders ----------
for (const [b, name, tags] of [
  ["plus", "folder-add", ["new folder", "create directory", "新建文件夹", "添加目录"]],
  ["minus", "folder-remove", ["remove folder", "delete directory", "移除文件夹", "删除目录"]],
  ["edit", "folder-edit", ["rename folder", "edit directory", "编辑文件夹", "重命名"]],
  ["search", "folder-search", ["find in folder", "search directory", "搜索文件夹", "查找目录"]],
  ["lock", "folder-lock", ["private folder", "protected", "加密文件夹", "私密目录"]],
  ["share", "folder-shared", ["shared folder", "team folder", "共享文件夹", "共享目录"]],
  ["arrow-down", "folder-download", ["download folder", "save to folder", "下载文件夹", "下载目录"]],
  ["arrow-up", "folder-upload", ["upload folder", "import directory", "上传文件夹", "上传目录"]],
]) {
  badge(folderDef, b, tags, name);
}
{
  const back = "M3.5 18V7a2 2 0 0 1 2-2h3.7a2 2 0 0 1 1.5.7l1.3 1.6h5.5a2 2 0 0 1 2 2V11";
  const front = rpolyD([[3.5, 20], [6.5, 11], [21.5, 11], [18.5, 20]], 1.5);
  add({
    name: "folder-open",
    tags: ["open folder", "browse", "directory", "打开文件夹", "展开目录"],
    stroke: [P.d(back), P.d(front)],
    fill: (h) =>
      h.union(
        h.sub(h.scaled(h.areaD(`${back}V12H3.5Z`), 1.07), h.scaled(h.areaD(front), 1.22, h.pt(12.5, 15.5))),
        h.scaled(h.areaD(front), 1.08, h.pt(12.5, 15.5)),
      ),
    secondary: (h) => h.areaD(front),
  });
}
{
  const back = "M3 17V5.5a2 2 0 0 1 2-2h3l1.5 1.5h5.5";
  const front = "M6.5 10a2 2 0 0 1 2-2h3l1.5 1.6h6a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-10.5a2 2 0 0 1-2-2Z";
  add({
    name: "folders",
    tags: ["directories", "multiple folders", "collections", "多个文件夹", "目录组"],
    stroke: [P.d(back), P.d(front)],
    fill: (h) =>
      h.union(
        h.scaled(h.areaD(front), 1.08, h.pt(13.75, 14)),
        h.sub(h.band(P.d(back), 2.75), h.rrect(5.25, 6.25, 17.5, 15.5, 3)),
      ),
    secondary: (h) => h.areaD(front),
  });
}

// =====================================================================
// Table
// =====================================================================
// Inner lines in the fill stop short of the frame so the outer ring stays solid.
const knockLines = (h, lines, w = 1.5) => lines.map((p) => h.band(p, w));

// ---------- table (3 x 3 grid with header) ----------
const tableFrame = P.rect(3, 4, 18, 16, 2.5);
const tableLines = [P.line(3, 9.5, 21, 9.5), P.line(3, 14.75, 21, 14.75), P.line(9, 9.5, 9, 20), P.line(15, 9.5, 15, 20)];
const tableDef = {
  name: "table",
  tags: ["grid", "data table", "spreadsheet", "表格", "数据表", "网格"],
  categories: SYS,
  stroke: [tableFrame, ...tableLines],
  fill: (h) =>
    h.sub(
      h.rrect(2.25, 3.25, 19.5, 17.5, 3.25),
      knockLines(h, [P.line(4.5, 9.5, 19.5, 9.5), P.line(4.5, 14.75, 19.5, 14.75), P.line(9, 9.5, 9, 18.5), P.line(15, 9.5, 15, 18.5)]),
    ),
  secondary: (h) => h.rrect(3, 4, 18, 16, 2.5),
};
add(tableDef);
for (const [b, name, tags] of [
  ["plus", "table-add", ["add table", "new table", "新建表格", "添加表格"]],
  ["edit", "table-edit", ["edit table", "modify table", "编辑表格", "修改表格"]],
  ["x", "table-delete", ["delete table", "remove table", "删除表格", "移除表格"]],
  ["search", "table-search", ["search table", "find in table", "搜索表格", "查找数据"]],
  ["arrow-right", "export-table", ["export table", "export data", "导出表格", "导出数据"]],
  ["arrow-down", "import-table", ["import table", "import data", "导入表格", "导入数据"]],
]) {
  badge(tableDef, b, tags, name);
}

// ---------- row / column ----------
const rowDef = {
  name: "row",
  tags: ["table row", "record", "line", "行", "表格行", "记录"],
  categories: SYS,
  stroke: [P.d(rectD(3, 4, 18, 16, 2.5)), P.line(3, 9.5, 21, 9.5), P.line(3, 14.5, 21, 14.5)],
  fill: (h) => h.sub(h.rrect(2.25, 3.25, 19.5, 17.5, 3.25), knockLines(h, [P.line(4.5, 9.5, 19.5, 9.5), P.line(4.5, 14.5, 19.5, 14.5)])),
  secondary: (h) => h.rrect(3, 9.5, 18, 5, 0.01),
};
add(rowDef);
const columnDef = rotateDef(rowDef, 90, { name: "column", tags: ["table column", "field", "列", "表格列", "字段"] });
add(columnDef);
badge(rowDef, "plus", ["add row", "insert row", "新增行", "插入行"], "row-add");
badge(rowDef, "minus", ["remove row", "delete row", "删除行", "移除行"], "row-remove");
badge(columnDef, "plus", ["add column", "insert column", "新增列", "插入列"], "column-add");
badge(columnDef, "minus", ["remove column", "delete column", "删除列", "移除列"], "column-remove");
badge(rowDef, "check", ["select row", "selected row", "选择行", "选中行"], "select-row");
badge(columnDef, "check", ["select column", "selected column", "选择列", "选中列"], "select-column");

// ---------- row height / column width ----------
{
  const prims = [
    P.line(4, 3.5, 20, 3.5),
    P.line(4, 20.5, 20, 20.5),
    P.line(12, 6.5, 12, 17.5),
    P.poly([[9, 9.5], [12, 6.5], [15, 9.5]]),
    P.poly([[9, 14.5], [12, 17.5], [15, 14.5]]),
  ];
  const rowHeight = {
    name: "row-height",
    tags: ["row height", "resize row", "line height", "行高", "调整行高"],
    categories: SYS,
    stroke: prims,
    fill: (h) => h.union(prims.map((p) => h.band(p, 2.75))),
    secondary: (h) => h.rrect(4, 3.5, 16, 17, 1),
  };
  add(rowHeight);
  add(rotateDef(rowHeight, 90, { name: "column-width", tags: ["column width", "resize column", "列宽", "调整列宽"] }));
}

// ---------- freeze ----------
{
  const prims = [];
  for (const deg of [90, 30, -30]) {
    const a = (deg * Math.PI) / 180;
    const [ux, uy] = [Math.cos(a), Math.sin(a)];
    prims.push(P.line(12 - 9 * ux, 12 - 9 * uy, 12 + 9 * ux, 12 + 9 * uy));
  }
  for (let i = 0; i < 6; i++) {
    const a = ((i * 60 + 90) * Math.PI) / 180;
    const [ux, uy] = [Math.cos(a), Math.sin(a)];
    const [vx, vy] = [-uy, ux];
    const at = (r, s) => [12 + r * ux + s * vx, 12 + r * uy + s * vy];
    prims.push(P.poly([at(9, -2.1), at(6.75, 0), at(9, 2.1)]));
  }
  const freeze = {
    name: "freeze",
    tags: ["freeze panes", "pin", "snowflake", "lock position", "冻结", "冻结窗格", "固定"],
    categories: SYS,
    stroke: prims,
    fill: (h) => h.union(prims.map((p) => h.band(p, 2.75))),
    secondary: glyphDisc,
  };
  add(freeze);
  add(withSlash(freeze, { name: "unfreeze", tags: ["unfreeze panes", "unpin", "取消冻结", "解冻"] }));
}
{
  const frame = P.d(rectD(3, 3, 18, 18, 2.5));
  const lines = [P.line(3, 8, 21, 8), P.line(3, 11, 21, 11), P.line(12, 3, 12, 21)];
  const freezeRow = {
    name: "freeze-row",
    tags: ["freeze row", "sticky header", "pin row", "冻结行", "冻结首行", "固定表头"],
    categories: SYS,
    stroke: [frame, ...lines],
    fill: (h) =>
      h.sub(
        h.rrect(2.25, 2.25, 19.5, 19.5, 3.25),
        knockLines(h, [P.line(4.5, 8, 19.5, 8), P.line(4.5, 11, 19.5, 11), P.line(12, 4.5, 12, 8), P.line(12, 11, 12, 19.5)]),
      ),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
  };
  add(freezeRow);
  add(rotateDef(freezeRow, 270, { name: "freeze-column", tags: ["freeze column", "sticky column", "pin column", "冻结列", "冻结首列", "固定列"] }));
}

// ---------- merge / split ----------
{
  const frame = P.rect(3, 5, 18, 14, 2.5);
  const frameFill = (h) => h.rrect(2.25, 4.25, 19.5, 15.5, 3.25);
  const mergeArrows = [P.poly([[6.75, 9], [9.75, 12], [6.75, 15]]), P.poly([[17.25, 9], [14.25, 12], [17.25, 15]])];
  add({
    name: "merge-cell",
    tags: ["merge cells", "combine", "join", "合并单元格", "合并"],
    stroke: [frame, ...mergeArrows],
    fill: (h) => h.sub(frameFill(h), mergeArrows.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.rrect(3, 5, 18, 14, 2.5),
  });
  const splitArrows = [P.poly([[9, 9], [6, 12], [9, 15]]), P.poly([[15, 9], [18, 12], [15, 15]])];
  add({
    name: "split-cell",
    tags: ["split cells", "unmerge", "divide", "拆分单元格", "拆分"],
    stroke: [frame, P.line(12, 5, 12, 19), ...splitArrows],
    fill: (h) => h.sub(frameFill(h), h.band(P.line(12, 6.5, 12, 17.5), 1.5), splitArrows.map((p) => h.band(p, 1.5))),
    secondary: (h) => h.rrect(3, 5, 18, 14, 2.5),
  });
}

// ---------- cell ----------
{
  const lines = [P.line(7, 3, 7, 21), P.line(17, 3, 17, 21), P.line(3, 7, 21, 7), P.line(3, 17, 21, 17)];
  const cell = {
    name: "cell",
    tags: ["table cell", "grid cell", "single cell", "单元格", "格子"],
    categories: SYS,
    stroke: [P.rect(7, 7, 10, 10, 1.5), ...lines],
    fill: (h) => h.union(h.rrect(5.75, 5.75, 12.5, 12.5, 2.25), lines.map((p) => h.band(p, 2.5))),
    secondary: (h) => h.rrect(7, 7, 10, 10, 1.5),
  };
  add(cell);
  badge(cell, "check", ["select cell", "selected cell", "选择单元格", "选中"], "select-cell");
}

// ---------- expand / collapse / group ----------
{
  const bar = P.rect(3, 4, 18, 6, 2);
  for (const [name, tags, chev] of [
    ["expand-row", ["expand row", "show details", "unfold", "展开行", "展开详情"], [[8, 15], [12, 19], [16, 15]]],
    ["collapse-row", ["collapse row", "hide details", "fold", "收起行", "折叠"], [[8, 19], [12, 15], [16, 19]]],
  ]) {
    const c = P.poly(chev);
    add({
      name,
      tags,
      stroke: [bar, c],
      fill: (h) => h.union(h.rrect(2.25, 3.25, 19.5, 7.5, 2.75), h.band(c, 3)),
      secondary: (h) => h.rrect(3, 4, 18, 6, 2),
    });
  }
  const bracket = P.poly([[6, 4.5], [3.5, 4.5], [3.5, 19.5], [6, 19.5]]);
  const rows = [6, 12, 18].map((y) => P.line(9.5, y, 20.5, y));
  const group = {
    name: "group-row",
    tags: ["group rows", "row group", "outline", "分组", "行分组", "组合"],
    categories: SYS,
    stroke: [bracket, ...rows],
    fill: (h) => h.union([bracket, ...rows].map((p) => h.band(p, 2.75))),
    secondary: (h) => h.rrect(3.5, 4.5, 17, 15, 1),
  };
  add(group);
  const broken = [P.poly([[6, 4.5], [3.5, 4.5], [3.5, 7.5]]), P.poly([[3.5, 16.5], [3.5, 19.5], [6, 19.5]])];
  add({
    name: "ungroup-row",
    tags: ["ungroup rows", "remove group", "取消分组", "解除组合"],
    stroke: [...broken, ...rows],
    fill: (h) => h.union([...broken, ...rows].map((p) => h.band(p, 2.75))),
    secondary: (h) => h.rrect(9.5, 6, 11, 12, 1),
  });
}

// ---------- density ----------
{
  const prims = [
    P.line(6, 4, 6, 20),
    P.poly([[3.5, 6.5], [6, 4], [8.5, 6.5]]),
    P.poly([[3.5, 17.5], [6, 20], [8.5, 17.5]]),
    ...[6, 12, 18].map((y) => P.line(11.5, y, 20.5, y)),
  ];
  add({
    name: "density",
    tags: ["row density", "spacing", "line spacing", "密度", "行距", "显示密度"],
    stroke: prims,
    fill: (h) => h.union(prims.map((p) => h.band(p, 2.75))),
    secondary: (h) => h.rrect(11.5, 6, 9, 12, 1),
  });
  const lines = [4, 8, 12, 16, 20].map((y) => P.line(4, y, 20, y));
  add({
    name: "compact",
    tags: ["compact density", "dense", "tight rows", "紧凑", "紧凑模式"],
    stroke: lines,
    fill: (h) => h.union(lines.map((p) => h.band(p, 2.75))),
    secondary: (h) => h.rrect(4, 4, 16, 16, 1),
  });
  const rects = [P.rect(3, 3.5, 18, 7, 2), P.rect(3, 13.5, 18, 7, 2)];
  add({
    name: "comfortable",
    tags: ["comfortable density", "loose", "spacious rows", "宽松", "舒适模式"],
    stroke: rects,
    fill: (h) => h.union(h.rrect(2.25, 2.75, 19.5, 8.5, 2.75), h.rrect(2.25, 12.75, 19.5, 8.5, 2.75)),
    secondary: (h) => h.union(h.rrect(3, 3.5, 18, 7, 2), h.rrect(3, 13.5, 18, 7, 2)),
  });
}

// ---------- wrap / no-wrap ----------
{
  const prims = [
    P.line(4, 6, 20, 6),
    P.d("M4 12h12.5a3 3 0 0 1 0 6H12"),
    P.poly([[14, 16], [12, 18], [14, 20]]),
    P.line(4, 18, 8, 18),
  ];
  add({
    name: "wrap-text",
    tags: ["wrap text", "line wrap", "word wrap", "自动换行", "换行"],
    stroke: prims,
    fill: (h) => h.union(prims.map((p) => h.band(p, 2.75))),
    secondary: (h) => h.areaD("M4 12h12.5a3 3 0 0 1 0 6H4Z"),
  });
  const nowrap = [P.line(4, 6, 14, 6), P.line(4, 12, 20, 12), P.poly([[17, 9], [20, 12], [17, 15]]), P.line(4, 18, 14, 18)];
  add({
    name: "no-wrap",
    tags: ["no wrap", "single line", "overflow", "不换行", "单行显示"],
    stroke: nowrap,
    fill: (h) => h.union(nowrap.map((p) => h.band(p, 2.75))),
    secondary: (h) => h.rrect(4, 6, 10, 12, 1),
  });
}

// ---------- pivot table ----------
{
  const frame = P.rect(2.5, 2.5, 19, 19, 2.5);
  const lines = [P.line(2.5, 8, 21.5, 8), P.line(8, 2.5, 8, 21.5)];
  const arrow = [
    P.d("M11.5 11.5H14a3 3 0 0 1 3 3V18"),
    P.poly([[13.25, 9.75], [11.5, 11.5], [13.25, 13.25]]),
    P.poly([[15.25, 16.25], [17, 18], [18.75, 16.25]]),
  ];
  add({
    name: "pivot-table",
    tags: ["pivot", "crosstab", "transpose", "数据透视表", "透视", "交叉表"],
    stroke: [frame, ...lines, ...arrow],
    fill: (h) =>
      h.sub(
        h.rrect(1.75, 1.75, 20.5, 20.5, 3.25),
        knockLines(h, [P.line(4, 8, 20, 8), P.line(8, 4, 8, 20)]),
        arrow.map((p) => h.band(p, 1.5)),
      ),
    secondary: (h) => h.rrect(8, 8, 13.5, 13.5, 2.5),
  });
}

// ---------- formula / sigma ----------
{
  const prims = [
    P.d("M12.5 4.5h-1A2.5 2.5 0 0 0 9 7v10.5a2.5 2.5 0 0 1-2.5 2.5h-1"),
    P.line(6.5, 10.5, 11.5, 10.5),
    P.line(14, 12, 19, 18),
    P.line(19, 12, 14, 18),
  ];
  add({
    name: "formula",
    tags: ["fx", "function", "expression", "calculate", "公式", "函数", "计算"],
    stroke: prims,
    fill: (h) => h.union(prims.map((p) => h.band(p, 3))),
    secondary: glyphDisc,
  });
  const sigma = P.poly([[17.5, 7], [17.5, 4.5], [6.5, 4.5], [12.5, 12], [6.5, 19.5], [17.5, 19.5], [17.5, 17]]);
  add({
    name: "sigma",
    tags: ["sum", "total", "aggregate", "求和", "合计", "汇总"],
    stroke: [sigma],
    fill: (h) => h.band(sigma, 3),
    secondary: glyphDisc,
  });
}

// ---------- column filter / sort ----------
{
  const col = P.rect(3, 3, 5.5, 18, 2);
  const colFill = (h) => h.rrect(2.25, 2.25, 7, 19.5, 2.75);
  const funnel = rpolyD([[11.75, 5], [21, 5], [17.75, 11], [17.75, 18], [15, 19.5], [15, 11]], 0.75);
  add({
    name: "filter-column",
    tags: ["column filter", "filter field", "列筛选", "筛选列", "过滤"],
    stroke: [col, P.d(funnel)],
    fill: (h) => h.union(colFill(h), h.scaled(h.areaD(funnel), 1.12, h.pt(16.75, 11.5))),
    secondary: (h) => h.union(h.rrect(3, 3, 5.5, 18, 2), h.areaD(funnel)),
  });
  const arrows = [
    P.line(13.25, 4.5, 13.25, 19.5),
    P.poly([[11.5, 17.75], [13.25, 19.5], [15, 17.75]]),
    P.line(19.25, 19.5, 19.25, 4.5),
    P.poly([[17.5, 6.25], [19.25, 4.5], [21, 6.25]]),
  ];
  add({
    name: "sort-column",
    tags: ["sort column", "order by", "ascending", "descending", "列排序", "排序"],
    stroke: [col, ...arrows],
    fill: (h) => h.union(colFill(h), arrows.map((p) => h.band(p, 2.75))),
    secondary: (h) => h.rrect(3, 3, 5.5, 18, 2),
  });
}

module.exports = {
  defs,
  aliases: {
    formula: ["function"],
  },
};
