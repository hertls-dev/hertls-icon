// Editor (doc §12), Search & Query (§14) and Data (§15).
// Editor glyphs are stroke letterforms / text-line diagrams; the database family is the core
// `storage` cylinder + a badge. Synonyms are aliases (see bottom); only distinct concepts are drawn.
const { P, h: H, rpolyD, rotateDef, withBadge, clipPrims } = require("../lib.cjs");
const core = require("../icons.cjs");

const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => coreDefs.find((d) => d.name === name);
const SYS = ["system"];

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};
const bands = (h, prims, w = 3) => h.union(prims.map((p) => h.band(p, w)));
const glyphDisc = (h) => h.disc(12, 12, 10);
/** Pure line-art glyph: fill = thick strokes, duotone surface = soft disc. */
const glyph = (name, tags, prims, extra = {}) =>
  add({
    name,
    tags,
    stroke: prims,
    fill: (h) => bands(h, prims, 3),
    secondary: glyphDisc,
    ...extra,
  });

/** Like withBadge, but with a custom glyph drawn around (18, 18). */
function withGlyph(baseDef, glyphPrims, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(baseDef.stroke, knock), ...glyphPrims];
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), bands(h, glyphPrims, 2.5)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}

// =====================================================================
// Editor
// =====================================================================
{
  const top = "M7 4.5h5.5a3.75 3.75 0 0 1 0 7.5H7Z";
  const bot = "M7 12h6.5a3.75 3.75 0 0 1 0 7.5H7Z";
  add({
    name: "bold",
    tags: ["bold", "strong", "text weight", "加粗", "粗体"],
    stroke: [P.d(top), P.d(bot)],
    fill: (h) => h.sub(h.union(h.scaled(h.areaD(top), 1.18, h.pt(10, 8.25)), h.scaled(h.areaD(bot), 1.16, h.pt(10.5, 15.75))), h.rrect(9.25, 7.25, 3.5, 2, 1), h.rrect(9.25, 14.75, 4.5, 2, 1)),
    secondary: (h) => h.union(h.areaD(top), h.areaD(bot)),
  });
}
glyph("italic", ["italic", "slanted", "emphasis", "斜体", "倾斜"], [P.line(10, 4.5, 19, 4.5), P.line(5, 19.5, 14, 19.5), P.line(14.75, 4.5, 9.25, 19.5)]);
glyph("underline", ["underline", "underlined text", "下划线", "底线"], [P.d("M6.5 4v6.5a5.5 5.5 0 0 0 11 0V4"), P.line(4.5, 20.5, 19.5, 20.5)]);
glyph("strikethrough", ["strikethrough", "strike", "deleted text", "删除线", "划线"], [
  P.d("M16.5 7c-.75-1.5-2.4-2.5-4.5-2.5-2.6 0-4.5 1.4-4.5 3.5 0 1.3.7 2.3 2 3"),
  P.d("M15.25 14.5c.8.6 1.25 1.4 1.25 2.4 0 1.9-1.9 3.1-4.5 3.1-2.2 0-4-.9-4.75-2.5"),
  P.line(4, 12, 20, 12),
]);
{
  const x = [P.line(4, 8, 11, 17), P.line(11, 8, 4, 17)];
  const two = (dy) => P.d(`M15 ${5.5 + dy}a2.1 2.1 0 1 1 3.6 1.5L15 ${10.5 + dy}h5`);
  glyph("superscript", ["superscript", "exponent", "power", "上标", "幂"], [...x, two(-1)]);
  glyph("subscript", ["subscript", "index", "chemical", "下标"], [...x, two(9.5)]);
}
{
  const H_ = [P.line(3.5, 6, 3.5, 18), P.line(11, 6, 11, 18), P.line(3.5, 12, 11, 12)];
  glyph("heading-1", ["heading 1", "h1", "title", "一级标题", "标题"], [...H_, P.poly([[15, 9], [18, 6.5], [18, 18]])]);
  glyph("heading-2", ["heading 2", "h2", "subtitle", "二级标题", "副标题"], [...H_, P.d("M14.75 9a2.75 2.75 0 0 1 5.5.25c0 1.4-.9 2.4-2 3.4L14.75 18h5.75")]);
  glyph("heading-3", ["heading 3", "h3", "section title", "三级标题", "小标题"], [...H_, P.d("M14.75 6.5h5.25l-3 4a3.6 3.6 0 1 1-2.6 6")]);
}
{
  const bowl = "M13 4.5H9.5a4 4 0 0 0 0 8H13Z";
  add({
    name: "paragraph",
    tags: ["paragraph", "pilcrow", "text block", "段落", "正文"],
    stroke: [P.d(bowl), P.line(13, 4.5, 13, 20), P.line(17.5, 4.5, 17.5, 20), P.line(13, 4.5, 19.5, 4.5)],
    fill: (h) => h.union(h.scaled(h.areaD(bowl), 1.2, h.pt(10, 8.5)), bands(h, [P.line(13, 4.5, 13, 20), P.line(17.5, 4.5, 17.5, 20), P.line(13, 4.5, 19.5, 4.5)])),
    secondary: (h) => h.areaD(bowl),
  });
}
const tGlyph = [P.poly([[4.5, 7], [4.5, 4.5], [19.5, 4.5], [19.5, 7]]), P.line(12, 4.5, 12, 19.5), P.line(9, 19.5, 15, 19.5)];
glyph("font", ["font", "typeface", "type", "text", "字体", "文字"], tGlyph);
glyph("font-size", ["font size", "text size", "scale text", "字号", "字体大小"], [
  P.poly([[3, 7], [3, 4.5], [13, 4.5], [13, 7]]),
  P.line(8, 4.5, 8, 19.5),
  P.line(15, 11, 21, 11),
  P.line(18, 11, 18, 19.5),
]);
{
  const a = [P.poly([[6, 15.5], [12, 3.5], [18, 15.5]]), P.line(8.25, 11, 15.75, 11)];
  const bar = P.line(4, 20, 20, 20);
  add({
    name: "text-color",
    tags: ["text color", "font color", "foreground", "文字颜色", "字体颜色"],
    stroke: [...a, bar],
    fill: (h) => h.union(bands(h, a), h.band(bar, 3.5)),
    secondary: (h) => h.rrect(3, 18.5, 18, 3, 1.5),
  });
  const frame = P.rect(3, 3, 18, 18, 2.5);
  const a2 = [P.poly([[8, 17], [12, 7.5], [16, 17]]), P.line(9.5, 13.5, 14.5, 13.5)];
  add({
    name: "background-color",
    tags: ["background color", "highlight", "fill color", "背景色", "高亮", "底色"],
    stroke: [frame, ...a2],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.25), bands(h, a2, 1.75)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
  });
}
{
  const Y = [5, 9.75, 14.25, 19];
  const align = (name, tags, spans) => glyph(name, tags, Y.map((y, i) => P.line(spans[i][0], y, spans[i][1], y)));
  align("align-left", ["align left", "left align", "左对齐", "居左"], [[4, 20], [4, 14], [4, 20], [4, 14]]);
  align("align-center", ["align center", "center", "居中对齐", "居中"], [[4, 20], [7.5, 16.5], [4, 20], [7.5, 16.5]]);
  align("align-right", ["align right", "right align", "右对齐", "居右"], [[4, 20], [10, 20], [4, 20], [10, 20]]);
  align("align-justify", ["justify", "justified", "两端对齐", "分散对齐"], [[4, 20], [4, 20], [4, 20], [4, 20]]);
}
{
  const bars = [P.rect(6, 7, 4.5, 13, 1.5), P.rect(13.5, 7, 4.5, 8, 1.5)];
  const top = {
    name: "align-top",
    tags: ["align top", "top", "vertical align", "顶部对齐", "顶端对齐"],
    categories: SYS,
    stroke: [P.line(3.5, 3.75, 20.5, 3.75), ...bars],
    fill: (h) => h.union(h.band(P.line(3.5, 3.75, 20.5, 3.75), 3), h.rrect(5.25, 6.25, 6, 14.5, 2.25), h.rrect(12.75, 6.25, 6, 9.5, 2.25)),
    secondary: (h) => h.union(h.rrect(6, 7, 4.5, 13, 1.5), h.rrect(13.5, 7, 4.5, 8, 1.5)),
  };
  defs.push(top);
  // The bar set is rotated as path data, so rects become paths.
  const rd = (x, y, w, hh, r) => `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + hh - r}a${r} ${r} 0 0 1-${r} ${r}H${x + r}a${r} ${r} 0 0 1-${r}-${r}V${y + r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
  const topD = { ...top, stroke: [P.line(3.5, 3.75, 20.5, 3.75), P.d(rd(6, 7, 4.5, 13, 1.5)), P.d(rd(13.5, 7, 4.5, 8, 1.5))] };
  add(rotateDef(topD, 180, { name: "align-bottom", tags: ["align bottom", "bottom", "vertical align", "底部对齐", "底端对齐"] }));
  const mid = [P.rect(6, 4, 4.5, 16, 1.5), P.rect(13.5, 7.5, 4.5, 9, 1.5)];
  const ticks = [P.line(3, 12, 6, 12), P.line(10.5, 12, 13.5, 12), P.line(18, 12, 21, 12)];
  add({
    name: "align-middle",
    tags: ["align middle", "vertical center", "垂直居中", "居中对齐"],
    stroke: [...mid, ...ticks],
    fill: (h) => h.union(h.rrect(5.25, 3.25, 6, 17.5, 2.25), h.rrect(12.75, 6.75, 6, 10.5, 2.25), bands(h, ticks)),
    secondary: (h) => h.union(h.rrect(6, 4, 4.5, 16, 1.5), h.rrect(13.5, 7.5, 4.5, 9, 1.5)),
  });
}
glyph("list-ordered", ["ordered list", "numbered list", "numbers", "有序列表", "编号列表"], [
  P.poly([[3.5, 3.75], [5, 2.75], [5, 6.5]]),
  P.d("M3.5 11a1.25 1.25 0 0 1 2.5.1c0 .5-.3.8-.7 1.2L3.5 13.75H6"),
  P.d("M3.5 17.75H6l-1.25 1.4a1.15 1.15 0 1 1-1.25 1.75"),
  P.line(10, 4.75, 20.5, 4.75),
  P.line(10, 12, 20.5, 12),
  P.line(10, 19.25, 20.5, 19.25),
]);
{
  const lines = [P.line(3, 4.5, 21, 4.5), P.line(11, 9.5, 21, 9.5), P.line(11, 14.5, 21, 14.5), P.line(3, 19.5, 21, 19.5)];
  glyph("indent", ["indent", "increase indent", "缩进", "增加缩进"], [...lines, P.poly([[3.5, 9], [6.5, 12], [3.5, 15]])]);
  glyph("outdent", ["outdent", "decrease indent", "减少缩进", "取消缩进"], [...lines, P.poly([[7, 9], [4, 12], [7, 15]])]);
}
{
  const mark = (dx) => `M${4 + dx} 12h3a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1h-2.5a1 1 0 0 1-1-1V11c0-2.75 1.25-4.5 4-5`;
  const box = (h, dx) => h.rrect(3.25 + dx, 11.25, 5.5, 7, 1.75);
  add({
    name: "quote",
    tags: ["quote", "blockquote", "citation", "引用", "引号"],
    stroke: [P.d(mark(0)), P.d(mark(10))],
    fill: (h) => h.union(box(h, 0), box(h, 10), h.band(P.d(mark(0)), 3), h.band(P.d(mark(10)), 3)),
    secondary: (h) => h.union(h.rrect(4, 12, 4, 5.5, 1), h.rrect(14, 12, 4, 5.5, 1)),
  });
}
const codePrims = [P.poly([[8, 7], [3, 12], [8, 17]]), P.poly([[16, 7], [21, 12], [16, 17]]), P.line(13.75, 4.5, 10.25, 19.5)];
glyph("code", ["code", "source", "developer", "html", "代码", "源码"], codePrims);
{
  const inner = [P.poly([[10, 9.25], [7.25, 12], [10, 14.75]]), P.poly([[14, 9.25], [16.75, 12], [14, 14.75]])];
  add({
    name: "code-block",
    tags: ["code block", "snippet", "pre", "代码块", "代码片段"],
    stroke: [P.rect(3, 4, 18, 16, 2.5), ...inner],
    fill: (h) => h.sub(h.rrect(2.25, 3.25, 19.5, 17.5, 3.25), bands(h, inner, 1.75)),
    secondary: (h) => h.rrect(3, 4, 18, 16, 2.5),
  });
}
{
  const blocks = [P.rect(5, 3, 14, 4.5, 1.5), P.rect(5, 16.5, 14, 4.5, 1.5)];
  const line = P.line(3, 12, 21, 12);
  add({
    name: "divider",
    tags: ["divider", "separator", "horizontal rule", "hr", "分割线", "分隔符"],
    stroke: [...blocks, line],
    fill: (h) => h.union(h.rrect(4.25, 2.25, 15.5, 6, 2.25), h.rrect(4.25, 15.75, 15.5, 6, 2.25), h.band(line, 3)),
    secondary: (h) => h.union(h.rrect(5, 3, 14, 4.5, 1.5), h.rrect(5, 16.5, 14, 4.5, 1.5)),
  });
}
glyph("special-character", ["special character", "symbol", "omega", "特殊字符", "符号"], [P.d("M4 20h5v-1.6a7 7 0 1 1 6 0V20h5")]);
{
  const t = [P.poly([[4, 7], [4, 4.5], [17, 4.5], [17, 7]]), P.line(10.5, 4.5, 10.5, 19.5)];
  const tDef = { name: "_t", tags: [], categories: SYS, stroke: t, fill: (h) => bands(h, t), secondary: glyphDisc };
  add(withBadge(tDef, "x", { name: "clear-format", tags: ["clear format", "remove formatting", "plain text", "清除格式", "清除样式"] }));
}
{
  const head = P.rect(3.5, 3, 13, 6, 1.5);
  const arm = P.d("M16.5 6h2.5a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-6.5a1.5 1.5 0 0 0-1.5 1.5v2");
  const grip = P.rect(9.5, 15.5, 3, 5.5, 1);
  add({
    name: "format-painter",
    tags: ["format painter", "copy format", "paint roller", "格式刷", "复制格式"],
    stroke: [head, arm, grip],
    fill: (h) => h.union(h.rrect(2.75, 2.25, 14.5, 7.5, 2.25), h.band(arm, 3), h.rrect(8.75, 14.75, 4.5, 7, 1.75)),
    secondary: (h) => h.rrect(3.5, 3, 13, 6, 1.5),
  });
}

// =====================================================================
// Search & Query
// =====================================================================
const lens = (inner, tags, name) =>
  add({
    name,
    tags,
    stroke: [P.circle(10.5, 10.5, 6.5), P.line(15.25, 15.25, 20, 20), ...inner],
    fill: (h) => h.union(h.sub(h.disc(10.5, 10.5, 8), bands(h, inner, 1.75)), h.band(P.line(15.5, 15.5, 20, 20), 3.5)),
    secondary: (h) => h.disc(10.5, 10.5, 6.5),
  });
lens([P.poly([[10.5, 7.5], [10.5, 10.5], [12.75, 12]])], ["search history", "recent searches", "搜索历史", "最近搜索"], "search-history");
lens([P.poly([[9, 8.25], [7, 10.5], [9, 12.75]]), P.poly([[12, 8.25], [14, 10.5], [12, 12.75]])], ["search code", "code search", "grep", "搜索代码", "代码检索"], "search-code");
{
  const sliders = [P.line(3, 5, 12.75, 5), P.circle(15, 5, 2.25), P.line(17.25, 5, 21, 5), P.line(3, 11, 4.75, 11), P.circle(7, 11, 2.25), P.line(9.25, 11, 10, 11), P.line(3, 17, 8.5, 17)];
  const glass = [P.circle(15.5, 15, 3.75), P.line(18.25, 17.75, 20.75, 20.25)];
  add({
    name: "advanced-search",
    tags: ["advanced search", "search options", "refine search", "高级搜索", "组合搜索"],
    stroke: [...sliders, ...glass],
    fill: (h) =>
      h.union(
        bands(h, [P.line(3, 5, 21, 5), P.line(3, 11, 10, 11), P.line(3, 17, 8.5, 17)]),
        h.disc(15, 5, 3),
        h.disc(7, 11, 3),
        h.sub(h.disc(15.5, 15, 4.75), h.disc(15.5, 15, 2.25)),
        h.band(P.line(18.5, 18, 20.75, 20.25), 3.5),
      ),
    secondary: (h) => h.union(h.disc(15.5, 15, 3.75), h.disc(15, 5, 2.25), h.disc(7, 11, 2.25)),
  });
}
{
  const lines = [P.line(3, 5, 21, 5), P.line(3, 11, 9, 11), P.line(3, 17, 8, 17)];
  const glass = [P.circle(15.5, 14.5, 3.75), P.line(18.25, 17.25, 20.75, 19.75)];
  add({
    name: "keyword",
    tags: ["keyword", "text search", "search term", "关键词", "关键字", "全文检索"],
    stroke: [...lines, ...glass],
    fill: (h) => h.union(bands(h, lines), h.sub(h.disc(15.5, 14.5, 4.75), h.disc(15.5, 14.5, 2.25)), h.band(P.line(18.5, 17.5, 20.75, 19.75), 3.5)),
    secondary: (h) => h.disc(15.5, 14.5, 3.75),
  });
}
{
  const blocks = [P.rect(3, 3, 13, 4, 1.5), P.rect(8, 10, 13, 4, 1.5), P.rect(3, 17, 13, 4, 1.5)];
  add({
    name: "query-builder",
    tags: ["query builder", "visual query", "rule builder", "查询构建器", "可视化查询"],
    stroke: blocks,
    fill: (h) => h.union(blocks.map((r) => h.rrect(r.x - 0.75, r.y - 0.75, r.w + 1.5, r.h + 1.5, r.r + 0.75))),
    secondary: (h) => h.union(blocks.map((r) => h.rrect(r.x, r.y, r.w, r.h, r.r))),
  });
}
{
  const lid = "M4 5.5a8 2.75 0 1 0 16 0a8 2.75 0 1 0-16 0";
  const body = "M4 5.5v13a8 2.75 0 0 0 16 0v-13";
  const inner = [P.poly([[10, 10.5], [7.75, 13.25], [10, 16]]), P.poly([[14, 10.5], [16.25, 13.25], [14, 16]])];
  add({
    name: "sql",
    tags: ["sql", "query", "database query", "statement", "SQL语句", "查询语句"],
    stroke: [P.d(lid), P.d(body), ...inner],
    fill: (h) =>
      h.sub(h.scaled(h.union(h.areaD(`${body}Z`), h.areaD(lid)), 1.08, h.pt(12, 12)), h.bandD("M3 5.5a9 3.25 0 0 0 18 0", 1.5), bands(h, inner, 1.75)),
    secondary: (h) => h.areaD(`${body}Z`),
  });
}
glyph("command", ["command", "cmd", "shortcut", "keyboard", "命令", "快捷键"], [
  P.d("M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"),
], { secondary: (h) => h.rrect(9, 9, 6, 6, 0.5) });
{
  const prompt = [P.poly([[6.5, 5], [8, 6.5], [6.5, 8]]), P.line(10.5, 6.5, 17.5, 6.5)];
  const items = [P.line(6.5, 14, 17.5, 14), P.line(6.5, 17.5, 13, 17.5)];
  add({
    name: "command-palette",
    tags: ["command palette", "quick open", "launcher", "spotlight", "命令面板", "快速搜索"],
    stroke: [P.rect(3, 3, 18, 18, 2.5), P.line(3, 10, 21, 10), ...prompt, ...items],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.25), h.band(P.line(4.5, 10, 19.5, 10), 1.5), bands(h, [...prompt, ...items], 1.75)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
  });
}
add(withBadge(base("filter"), "star", { name: "saved-filter", tags: ["saved filter", "favorite filter", "filter preset", "保存的筛选", "常用筛选"] }));
{
  const diamond = rpolyD([[12, 2.5], [17, 7.5], [12, 12.5], [7, 7.5]], 1.25);
  const branches = [P.poly([[7, 7.5], [4, 7.5], [4, 20]]), P.poly([[17, 7.5], [20, 7.5], [20, 20]])];
  const heads = [P.poly([[2, 18], [4, 20], [6, 18]]), P.poly([[18, 18], [20, 20], [22, 18]])];
  add({
    name: "condition",
    tags: ["condition", "if else", "branch", "decision", "条件", "判断", "分支"],
    stroke: [P.d(diamond), ...branches, ...heads],
    fill: (h) => h.union(h.scaled(h.areaD(diamond), 1.2, h.pt(12, 7.5)), bands(h, [...branches, ...heads])),
    secondary: (h) => h.areaD(diamond),
  });
}
{
  const bracket = P.d("M7 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H7");
  const pills = [P.rect(9.5, 4, 11.5, 5, 2.5), P.rect(9.5, 15, 11.5, 5, 2.5)];
  const link = P.line(11, 12, 15, 12);
  add({
    name: "condition-group",
    tags: ["condition group", "and or", "logic group", "条件组", "逻辑组合"],
    stroke: [bracket, ...pills, link],
    fill: (h) => h.union(h.band(bracket, 3), h.rrect(8.75, 3.25, 13, 6.5, 3.25), h.rrect(8.75, 14.25, 13, 6.5, 3.25), h.band(link, 3)),
    secondary: (h) => h.union(h.rrect(9.5, 4, 11.5, 5, 2.5), h.rrect(9.5, 15, 11.5, 5, 2.5)),
  });
}
{
  const star = [P.line(15, 4.5, 15, 13.5), P.line(11.1, 6.75, 18.9, 11.25), P.line(11.1, 11.25, 18.9, 6.75)];
  glyph("regex", ["regex", "regular expression", "pattern", "正则", "正则表达式"], [...star, P.circle(7.5, 17.5, 1.25), P.dot(7.5, 17.5)], {
    fill: (h) => h.union(bands(h, star), h.disc(7.5, 17.5, 3.25)),
  });
}

// =====================================================================
// Data
// =====================================================================
const storage = base("storage");
for (const [b, name, tags] of [
  ["plus", "database-add", ["add database", "new database", "新建数据库", "添加数据库"]],
  ["edit", "database-edit", ["edit database", "modify database", "编辑数据库", "修改数据库"]],
  ["minus", "database-remove", ["remove database", "delete database", "删除数据库", "移除数据库"]],
  ["search", "database-search", ["search database", "query data", "查询数据", "搜索数据库"]],
  ["lock", "database-lock", ["locked database", "secure data", "数据库加密", "数据库锁定"]],
  ["arrow-down", "data-import", ["import data", "load data", "导入数据", "数据导入"]],
  ["arrow-right", "data-export", ["export data", "dump data", "导出数据", "数据导出"]],
  ["check", "data-quality", ["data quality", "validated data", "数据质量", "数据校验"]],
]) {
  add(withBadge(storage, b, { name, tags }));
}
{
  const syncG = [
    P.d("M14.75 18A3.25 3.25 0 0 1 20.3 15.7"),
    P.poly([[20.3, 14.1], [20.3, 15.7], [18.7, 15.7]]),
    P.d("M21.25 18A3.25 3.25 0 0 1 15.7 20.3"),
    P.poly([[15.7, 21.9], [15.7, 20.3], [17.3, 20.3]]),
  ];
  add(withGlyph(storage, syncG, { name: "database-sync", tags: ["database sync", "replication", "数据库同步", "数据同步"] }));
  const xfer = [P.line(14.5, 15.5, 21, 15.5), P.poly([[19, 13.5], [21, 15.5], [19, 17.5]]), P.line(21, 20.5, 14.5, 20.5), P.poly([[16.5, 18.5], [14.5, 20.5], [16.5, 22.5]])];
  add(withGlyph(storage, xfer, { name: "data-transfer", tags: ["data transfer", "exchange data", "migrate", "数据传输", "数据迁移"] }));
  const spark = [P.d("M18 13.5c.4 2.3 1.2 3.1 3.5 3.5-2.3.4-3.1 1.2-3.5 3.5-.4-2.3-1.2-3.1-3.5-3.5 2.3-.4 3.1-1.2 3.5-3.5Z")];
  add(withGlyph(storage, spark, { name: "data-clean", tags: ["data cleaning", "cleanse", "deduplicate", "数据清洗", "数据治理"] }));
}
{
  const lid = "M3 5.5a5 2 0 1 0 10 0a5 2 0 1 0-10 0";
  const body = "M3 5.5v11a5 2 0 0 0 10 0v-11";
  const seam = "M3 11a5 2 0 0 0 10 0";
  const cable = P.d("M13 11h2.5a3 3 0 0 1 3 3v2");
  add({
    name: "data-source",
    tags: ["data source", "connection", "connector", "数据源", "数据连接"],
    stroke: [P.d(lid), P.d(body), P.d(seam), cable, P.circle(18.5, 18.5, 2.5)],
    fill: (h) =>
      h.union(
        h.sub(h.scaled(h.union(h.areaD(`${body}Z`), h.areaD(lid)), 1.1, h.pt(8, 11.5)), h.bandD("M2 5.5a6 2.5 0 0 0 12 0", 1.5), h.bandD("M2 11a6 2.5 0 0 0 12 0", 1.5)),
        h.band(cable, 2.5),
        h.disc(18.5, 18.5, 3.25),
      ),
    secondary: (h) => h.union(h.areaD(`${body}Z`), h.disc(18.5, 18.5, 2.5)),
  });
}
{
  const back = P.d("M3.5 16.5V6A2.5 2.5 0 0 1 6 3.5h10.5");
  const lines = [P.line(7.5, 12, 21, 12), P.line(7.5, 16.5, 21, 16.5), P.line(14.25, 12, 14.25, 21)];
  add({
    name: "dataset",
    tags: ["dataset", "data collection", "tables", "数据集", "数据集合"],
    stroke: [back, P.rect(7.5, 7.5, 13.5, 13.5, 2), ...lines],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(6.75, 6.75, 15, 15, 2.75), bands(h, [P.line(9, 12, 19.5, 12), P.line(9, 16.5, 19.5, 16.5), P.line(14.25, 12, 14.25, 19.5)], 1.5)),
        h.sub(h.band(back, 2.75), h.rrect(5.5, 5.5, 18, 18, 3.5)),
      ),
    secondary: (h) => h.rrect(7.5, 7.5, 13.5, 13.5, 2),
  });
}
{
  const a = P.rect(3, 3, 10, 7.5, 1.5);
  const b = P.rect(11, 13.5, 10, 7.5, 1.5);
  const heads = [P.line(3, 6.75, 13, 6.75), P.line(11, 17.25, 21, 17.25)];
  const link = P.d("M13 6.75h2.5a2 2 0 0 1 2 2v4.75");
  add({
    name: "data-model",
    tags: ["data model", "entity relationship", "er diagram", "数据模型", "实体关系"],
    stroke: [a, b, ...heads, link],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(2.25, 2.25, 11.5, 9, 2.25), h.band(P.line(4, 6.75, 12, 6.75), 1.5)),
        h.sub(h.rrect(10.25, 12.75, 11.5, 9, 2.25), h.band(P.line(12, 17.25, 20, 17.25), 1.5)),
        h.band(link, 2.5),
      ),
    secondary: (h) => h.union(h.rrect(3, 3, 10, 7.5, 1.5), h.rrect(11, 13.5, 10, 7.5, 1.5)),
  });
}
{
  const cols = [P.rect(3, 4, 5, 16, 1.5), P.rect(16, 4, 5, 16, 1.5)];
  const maps = [P.d("M8 8c4 0 4 8 8 8"), P.d("M8 16c4 0 4-8 8-8")];
  add({
    name: "data-map",
    tags: ["data mapping", "field mapping", "map fields", "数据映射", "字段映射"],
    stroke: [...cols, ...maps],
    fill: (h) => h.union(h.rrect(2.25, 3.25, 6.5, 17.5, 2.25), h.rrect(15.25, 3.25, 6.5, 17.5, 2.25), bands(h, maps, 2.5)),
    secondary: (h) => h.union(h.rrect(3, 4, 5, 16, 1.5), h.rrect(16, 4, 5, 16, 1.5)),
  });
}
{
  const boxes = [P.rect(3, 3, 6, 6, 1.5), P.rect(15, 15, 6, 6, 1.5)];
  const path = [P.d("M9 6h6a3 3 0 0 1 3 3v3.5"), P.poly([[15.75, 10.25], [18, 12.5], [20.25, 10.25]]), P.d("M6 9v6a3 3 0 0 0 3 3h3")];
  add({
    name: "data-flow",
    tags: ["data flow", "stream", "flow", "数据流", "流转"],
    stroke: [...boxes, ...path],
    fill: (h) => h.union(h.rrect(2.25, 2.25, 7.5, 7.5, 2.25), h.rrect(14.25, 14.25, 7.5, 7.5, 2.25), bands(h, path, 2.75)),
    secondary: (h) => h.union(h.rrect(3, 3, 6, 6, 1.5), h.rrect(15, 15, 6, 6, 1.5)),
  });
}
{
  const nodes = [2.5, 9.75, 17].map((x) => P.rect(x, 9.75, 4.5, 4.5, 1.25));
  const links = [P.line(7, 12, 9.75, 12), P.line(14.25, 12, 17, 12)];
  add({
    name: "data-pipeline",
    tags: ["data pipeline", "etl", "stages", "数据管道", "数据管线", "ETL"],
    stroke: [...nodes, ...links],
    fill: (h) => h.union(nodes.map((r) => h.rrect(r.x - 0.75, r.y - 0.75, r.w + 1.5, r.h + 1.5, r.r + 0.75)), bands(h, links, 2.5)),
    secondary: (h) => h.union(nodes.map((r) => h.rrect(r.x, r.y, r.w, r.h, r.r))),
  });
}
{
  const circle = P.circle(7, 7, 3.75);
  const square = P.rect(13.25, 13.25, 7.5, 7.5, 1.5);
  const arrows = [
    P.d("M13 5.5h2.5a3 3 0 0 1 3 3V10.5"),
    P.poly([[16.25, 8.75], [18.5, 11], [20.75, 8.75]]),
    P.d("M11 18.5H8.5a3 3 0 0 1-3-3V13.5"),
    P.poly([[3.25, 15.25], [5.5, 13], [7.75, 15.25]]),
  ];
  add({
    name: "data-transform",
    tags: ["transform", "convert", "data conversion", "数据转换", "转换"],
    stroke: [circle, square, ...arrows],
    fill: (h) => h.union(h.disc(7, 7, 4.5), h.rrect(12.5, 12.5, 9, 9, 2.25), bands(h, arrows, 2.75)),
    secondary: (h) => h.union(h.disc(7, 7, 3.75), h.rrect(13.25, 13.25, 7.5, 7.5, 1.5)),
  });
}
{
  const rows = [P.dot(7, 12.5, 0.4), P.line(10, 12.5, 17, 12.5), P.dot(7, 16.75, 0.4), P.line(10, 16.75, 17, 16.75)];
  add({
    name: "schema",
    tags: ["schema", "table structure", "fields definition", "表结构", "数据结构", "模式"],
    stroke: [P.rect(3, 3, 18, 18, 2.5), P.line(3, 8, 21, 8), ...rows],
    fill: (h) =>
      h.sub(
        h.rrect(2.25, 2.25, 19.5, 19.5, 3.25),
        h.band(P.line(4.5, 8, 19.5, 8), 1.5),
        h.disc(7, 12.5, 1.25),
        h.disc(7, 16.75, 1.25),
        bands(h, [P.line(10, 12.5, 17, 12.5), P.line(10, 16.75, 17, 16.75)], 1.75),
      ),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
  });
}
{
  const kv = (y0) => [P.line(6.5, y0, 9.5, y0), P.line(12.5, y0, 17.5, y0), P.line(6.5, y0 + 4, 9.5, y0 + 4), P.line(12.5, y0 + 4, 15.5, y0 + 4)];
  const card = (r, kvs, extra = []) => ({
    stroke: [P.rect(...r), ...kvs, ...extra],
    fill: (h) => h.union(h.sub(h.rrect(r[0] - 0.75, r[1] - 0.75, r[2] + 1.5, r[3] + 1.5, r[4] + 0.75), bands(h, kvs, 1.75)), extra.map((p) => h.band(p, 2.5))),
    secondary: (h) => h.rrect(...r),
  });
  add({ name: "record", tags: ["record", "row", "entry", "item", "记录", "条目"], ...card([3, 5.5, 18, 13, 2.5], kv(10)) });
  add({ name: "records", tags: ["records", "entries", "rows", "多条记录", "记录集"], ...card([3, 7.5, 18, 13.5, 2.5], kv(12.25), [P.line(5.5, 4, 18.5, 4)]) });
}
{
  const vA = (h, r) => h.disc(9, 12, r);
  const vB = (h, r) => h.disc(15, 12, r);
  add({
    name: "join",
    tags: ["join", "inner join", "intersection", "relation", "关联", "连接", "交集"],
    stroke: [P.circle(9, 12, 6), P.circle(15, 12, 6)],
    fill: (h) => h.union(h.sub(vA(h, 6.75), vB(h, 7.25)), h.sub(vB(h, 6.75), vA(h, 7.25)), vA(h, 4.75).intersect(vB(h, 4.75))),
    secondary: (h) => vA(h, 6).intersect(vB(h, 6)),
  });
}
{
  const tabs = [P.d("M16.5 5.5H19a1.5 1.5 0 0 1 1.5 1.5v2A1.5 1.5 0 0 1 19 10.5h-2.5"), P.d("M16.5 13.5H19a1.5 1.5 0 0 1 1.5 1.5v2a1.5 1.5 0 0 1-1.5 1.5h-2.5")];
  const lines = [P.line(7, 8, 13, 8), P.line(7, 12, 13, 12), P.line(7, 16, 11, 16)];
  add({
    // Not "index": its Index.tsx would clash with generated/index.ts on case-insensitive disks.
    name: "database-index",
    aliases: ["index"],
    tags: ["index", "catalog", "lookup", "table of contents", "索引", "目录"],
    stroke: [P.rect(3.5, 3, 13, 18, 2), ...tabs, ...lines],
    fill: (h) => h.union(h.sub(h.rrect(2.75, 2.25, 14.5, 19.5, 2.75), bands(h, lines, 1.75)), h.rrect(14, 4.75, 7.25, 6.5, 2.25), h.rrect(14, 12.75, 7.25, 6.5, 2.25)),
    secondary: (h) => h.rrect(3.5, 3, 13, 18, 2),
  });
}
{
  const ell = "M11 3H5.5A2.5 2.5 0 0 0 3 5.5v13A2.5 2.5 0 0 0 5.5 21h13a2.5 2.5 0 0 0 2.5-2.5V13H11Z";
  const piece = P.rect(14, 3, 7, 7, 1.5);
  add({
    name: "partition",
    tags: ["partition", "shard", "segment", "分区", "分片"],
    stroke: [P.d(rpolyD([[11, 3], [3, 3], [3, 21], [21, 21], [21, 13], [11, 13]], 2)), piece],
    fill: (h) => h.union(h.areaD(rpolyD([[11.75, 2.25], [2.25, 2.25], [2.25, 21.75], [21.75, 21.75], [21.75, 12.25], [11.75, 12.25]], 2.5)), h.rrect(13.25, 2.25, 8.5, 8.5, 2.25)),
    secondary: (h) => h.areaD(ell),
  });
}
{
  const shell = rpolyD([[3, 20.5], [3, 8.5], [12, 3.5], [21, 8.5], [21, 20.5]], 1.5);
  const shelves = [P.poly([[7.5, 20.5], [7.5, 12], [16.5, 12], [16.5, 20.5]]), P.line(7.5, 16.25, 16.5, 16.25)];
  add({
    name: "warehouse-data",
    tags: ["data warehouse", "warehouse", "dwh", "数据仓库", "数仓"],
    stroke: [P.d(shell), ...shelves],
    fill: (h) => h.sub(h.scaled(h.areaD(shell), 1.08, h.pt(12, 12.5)), bands(h, [P.poly([[7.5, 23], [7.5, 12], [16.5, 12], [16.5, 23]]), P.line(7.5, 16.25, 16.5, 16.25)], 1.75)),
    secondary: (h) => h.areaD(shell),
  });
}
{
  const lid = "M4 6a8 2.75 0 1 0 16 0a8 2.75 0 1 0-16 0";
  const wave = (y) => `M3 ${y}c1.5-1.4 3-1.4 4.5 0s3 1.4 4.5 0 3-1.4 4.5 0 3 1.4 4.5 0`;
  const waves = [P.d(wave(13)), P.d(wave(18.5))];
  add({
    name: "lake",
    tags: ["data lake", "lake", "raw data", "数据湖", "原始数据"],
    stroke: [P.d(lid), ...waves],
    fill: (h) => h.union(h.scaled(h.areaD(lid), 1.12, h.pt(12, 6)), bands(h, waves, 3)),
    secondary: (h) => h.areaD(lid),
  });
}
{
  const hex = rpolyD([[12, 2.5], [20.5, 7], [20.5, 17], [12, 21.5], [3.5, 17], [3.5, 7]], 1.5);
  const inner = [P.poly([[3.75, 7.25], [12, 11.75], [20.25, 7.25]]), P.line(12, 11.75, 12, 21.25)];
  add({
    name: "cube",
    tags: ["cube", "olap", "3d", "multidimensional", "数据立方体", "多维分析"],
    stroke: [P.d(hex), ...inner],
    fill: (h) => h.sub(h.scaled(h.areaD(hex), 1.08), bands(h, [P.poly([[2.5, 6.75], [12, 11.75], [21.5, 6.75]]), P.line(12, 11.75, 12, 23)], 1.5)),
    secondary: (h) => h.areaD(rpolyD([[12, 2.5], [20.5, 7], [12, 11.75], [3.5, 7]], 1.5)),
  });
}

module.exports = {
  defs,
  aliases: {
    list: ["list-unordered"],
    "file-search": ["search-file"],
    "user-search": ["search-user"],
    "database-search": ["search-data", "query"],
    filter: ["filter-funnel"],
    storage: ["database", "data"],
    table: ["data-table"],
    input: ["field"],
    merge: ["data-merge"],
    split: ["data-split"],
  },
};
