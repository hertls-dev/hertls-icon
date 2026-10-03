// Set 91: Analytics 数据分析 + Dashboard Widget 仪表盘组件.
// Chart icons share the L-shaped axes of `metric` / `usage` / `performance` (81, 73), so the
// family reads as one system. Dashboard cards share one landscape frame and differ by content.
// Synonyms reuse existing drawings as aliases (chart-column -> metric, trend-up -> growth...).
const { P, rpolyD, clipPrims, withBadge } = require("../lib.cjs");
const monitoring = require("./81-monitoring-quota.cjs");

const SYS = ["system"];
const from = (set, name) => set.defs.find((d) => d.name === name);

const defs = [];
const add = (def) => {
  const full = { categories: SYS, ...def };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 3) => h.union(prims.map((p) => h.band(p, w)));
const head = (h, pts, r = 1.25) => h.areaD(rpolyD(pts, r));

// ======================================================================
// Charts on axes
// ======================================================================
const AXES = "M3.5 3.5v15a2 2 0 0 0 2 2h15";
const axes = P.d(AXES);
const plotArea = (h) => h.areaD("M3.5 3.5h17v17h-17Z");
/** Axes chart: fill = thick axes + thick content (dots become discs). */
const onAxes = (name, tags, content, extra = {}) =>
  add({
    name,
    tags,
    stroke: [axes, ...content],
    fill: (h) =>
      h.union(
        h.bandD(AXES, 3),
        content.map((p) => (p.t === "dot" ? h.disc(p.x, p.y, p.r + 1.4) : h.band(p, 3))),
      ),
    secondary: plotArea,
    ...extra,
  });

// chart-line: a wavy series without an arrow (performance = rising line + arrow)
onAxes("chart-line", ["line chart", "series", "trend line", "折线图", "曲线图", "趋势线"], [
  P.poly([[7.5, 14], [10.75, 9.5], [14.25, 14.5], [19.5, 7.5]]),
], {
  secondary: (h) => h.areaD("M3.5 20.5V16L7.5 14 10.75 9.5 14.25 14.5 19.5 7.5 20.5 7.5V20.5Z"),
});

// chart-line-down: performance mirrored
onAxes("chart-line-down", ["declining chart", "downtrend", "decrease", "下降趋势", "下跌", "折线下降"], [
  P.poly([[7.5, 7.5], [11, 11.5], [14, 9], [19.5, 15.5]]),
  P.poly([[15.5, 15.5], [19.5, 15.5], [19.5, 11.5]]),
], {
  secondary: (h) => h.areaD("M3.5 20.5V5l4 2.5 3.5 4 3-2.5 5.5 6.5v5Z"),
});

// chart-area: closed filled series
{
  const AREA = rpolyD([[7, 16.5], [7, 13], [11, 8.5], [14.5, 12], [19.5, 6.5], [19.5, 16.5]], 1);
  add({
    name: "chart-area",
    tags: ["area chart", "filled series", "volume", "面积图", "区域图", "堆积面积"],
    stroke: [axes, P.d(AREA)],
    fill: (h) => h.union(h.bandD(AXES, 3), h.areaD(AREA), h.bandD(AREA, 2)),
    secondary: (h) => h.areaD(AREA),
  });
}

// chart-scatter: points
onAxes("chart-scatter", ["scatter plot", "points", "correlation", "散点图", "分布", "相关性"], [
  P.dot(7.5, 15.5, 0.5),
  P.dot(11, 11, 0.5),
  P.dot(14.5, 14.5, 0.5),
  P.dot(16, 7.5, 0.5),
  P.dot(18.5, 12, 0.5),
]);

// chart-bubble: circles of different sizes
{
  const bubbles = [P.circle(9, 14.5, 2), P.circle(15.5, 8.5, 3), P.circle(18, 16, 1.5)];
  add({
    name: "chart-bubble",
    tags: ["bubble chart", "bubbles", "volume", "气泡图", "气泡", "分布"],
    stroke: [axes, ...bubbles],
    fill: (h) => h.union(h.bandD(AXES, 3), bubbles.map((c) => h.disc(c.cx, c.cy, c.r + 0.75))),
    secondary: (h) => h.union(bubbles.map((c) => h.disc(c.cx, c.cy, c.r))),
  });
}

// chart-waterfall: floating steps up, then one down
onAxes("chart-waterfall", ["waterfall chart", "bridge chart", "cumulative", "瀑布图", "增减", "累计"], [
  P.line(8, 16.5, 8, 12),
  P.line(12.5, 12, 12.5, 7),
  P.line(17, 7, 17, 11),
]);

// chart-combo: columns + line
onAxes("chart-combo", ["combo chart", "mixed chart", "bar and line", "组合图", "混合图", "柱线图"], [
  P.line(8.5, 16.5, 8.5, 14),
  P.line(13, 16.5, 13, 12),
  P.line(17.5, 16.5, 17.5, 13.5),
  P.poly([[7, 9.5], [11, 6.5], [15, 8.5], [19.5, 5]]),
]);

// benchmark: columns under a dashed reference line
onAxes("benchmark", ["benchmark", "baseline", "reference line", "基准", "对标", "参考线"], [
  P.line(8.5, 16.5, 8.5, 14),
  P.line(13, 16.5, 13, 12.5),
  P.line(17.5, 16.5, 17.5, 13.5),
  P.line(6.5, 8.5, 7.5, 8.5),
  P.line(10.75, 8.5, 11.75, 8.5),
  P.line(15, 8.5, 16, 8.5),
  P.line(19.25, 8.5, 20.25, 8.5),
]);

// analysis: column chart + search
add(withBadge(from(monitoring, "metric"), "search", { name: "analysis", tags: ["analysis", "analyze", "drill down", "数据分析", "分析", "洞察分析"] }));

// ======================================================================
// Round charts
// ======================================================================

// chart-pie: whole pie, one 120° slice marked (segment / quota are exploded pies)
{
  const radii = [P.poly([[12, 3], [12, 12], [19.79, 16.5]])];
  const slice = "M12 3A9 9 0 0 1 19.79 16.5L12 12Z";
  add({
    name: "chart-pie",
    tags: ["pie chart", "proportion", "share", "饼图", "占比", "比例"],
    stroke: [P.circle(12, 12, 9), ...radii],
    fill: (h) => h.sub(h.disc(12, 12, 9.75), bands(h, radii, 1.75)),
    secondary: (h) => h.areaD(slice),
  });
}

// chart-donut: ring split into segments
{
  const seps = [P.line(12, 7.5, 12, 3), P.line(15.9, 14.25, 19.79, 16.5)];
  const seg = "M12 3A9 9 0 0 1 19.79 16.5L15.9 14.25A4.5 4.5 0 0 0 12 7.5Z";
  add({
    name: "chart-donut",
    tags: ["donut chart", "ring chart", "proportion", "环形图", "圆环图", "占比"],
    stroke: [P.circle(12, 12, 9), P.circle(12, 12, 4.5), ...seps],
    fill: (h) => h.sub(h.disc(12, 12, 9.75), h.disc(12, 12, 3.75), bands(h, [P.line(12, 8, 12, 1), P.line(15.47, 14, 21.53, 17.5)], 1.75)),
    secondary: (h) => h.areaD(seg),
  });
}

// chart-radar: outer pentagon + irregular data polygon
{
  const at = (r, i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    return [12 + r * Math.cos(a), 12.5 + r * Math.sin(a)];
  };
  const OUT = rpolyD([0, 1, 2, 3, 4].map((i) => at(9, i)), 1.25);
  const IN = rpolyD([5.25, 5, 2.5, 4.25, 3.5].map((r, i) => at(r, i)), 0.75);
  add({
    name: "chart-radar",
    tags: ["radar chart", "spider chart", "dimensions", "雷达图", "蛛网图", "多维"],
    stroke: [P.d(OUT), P.d(IN)],
    fill: (h) => h.union(h.sub(h.union(h.areaD(OUT), h.bandD(OUT, 1.5)), h.bandD(IN, 4.5)), h.areaD(IN), h.bandD(IN, 1)),
    secondary: (h) => h.areaD(IN),
  });
}

// chart-heatmap: 3x3 cells, hot cells solid tiles, cold cells a small dot (grid-3 is one divided frame)
{
  const pos = [3.5, 10.25, 17];
  const hot = new Set(["0,0", "0,1", "1,1", "1,2", "2,0", "2,2"]);
  const cells = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push({ x: pos[c], y: pos[r], hot: hot.has(`${r},${c}`) });
  add({
    name: "chart-heatmap",
    tags: ["heatmap", "heat map", "density", "热力图", "热度", "密度"],
    stroke: cells.flatMap((c) =>
      c.hot ? [P.rect(c.x, c.y, 3.5, 3.5, 1), P.dot(c.x + 1.75, c.y + 1.75, 0.75)] : [P.dot(c.x + 1.75, c.y + 1.75, 0.25)],
    ),
    fill: (h) =>
      h.union(cells.map((c) => (c.hot ? h.rrect(c.x - 0.9, c.y - 0.9, 5.3, 5.3, 1.6) : h.disc(c.x + 1.75, c.y + 1.75, 1.4)))),
    secondary: (h) => h.union(cells.filter((c) => !c.hot).map((c) => h.rrect(c.x - 0.75, c.y - 0.75, 5, 5, 1.5))),
  });
}

// ======================================================================
// Trends
// ======================================================================

// trend-down: growth mirrored
{
  const line = P.poly([[3, 7], [9, 13], [13, 9], [21, 17]]);
  const tip = P.poly([[15.5, 17], [21, 17], [21, 11.5]]);
  add({
    name: "trend-down",
    tags: ["trending down", "decline", "decrease", "下降", "下滑", "趋势向下"],
    stroke: [line, tip],
    fill: (h) =>
      h.union(h.band(P.line(3, 7, 9, 13), 3), h.band(P.line(9, 13, 13, 9), 3), h.band(P.line(13, 9, 19, 15), 3), head(h, [[14.5, 18], [22, 18], [22, 10.5]], 1)),
    secondary: (h) => head(h, [[15.5, 17], [21, 17], [21, 11.5]], 0.5),
  });
}

// trend-flat: a wave that settles into a level arrow
{
  const line = P.poly([[3, 14], [7, 10], [11, 14], [14.5, 12], [21, 12]]);
  const tip = P.poly([[17.5, 8.5], [21, 12], [17.5, 15.5]]);
  add({
    name: "trend-flat",
    tags: ["flat trend", "stable", "no change", "持平", "平稳", "趋势持平"],
    stroke: [line, tip],
    fill: (h) => h.union(h.band(line, 3), h.band(tip, 3)),
    secondary: (h) => head(h, [[17.5, 8.5], [21, 12], [17.5, 15.5]], 0.5),
  });
}

// ranking: podium, winner in the middle
{
  const POD = rpolyD([[3, 20.5], [3, 12.5], [8.5, 12.5], [8.5, 6.5], [15.5, 6.5], [15.5, 15], [21, 15], [21, 20.5]], 1);
  const divs = [P.line(8.5, 12.5, 8.5, 20.5), P.line(15.5, 15, 15.5, 20.5)];
  const one = P.poly([[11, 10], [12, 9.5], [12, 13.5]]);
  add({
    name: "ranking",
    tags: ["ranking", "podium", "top three", "排名", "排行", "名次"],
    stroke: [P.d(POD), ...divs, one],
    fill: (h) => h.sub(h.union(h.areaD(POD), h.bandD(POD, 1.5)), bands(h, [P.line(8.5, 12.5, 8.5, 21), P.line(15.5, 15, 15.5, 21)], 1.5), h.band(one, 1.75)),
    secondary: (h) => h.rrect(8.5, 6.5, 7, 14, 0.5),
  });
}

// ======================================================================
// Dashboard cards: one landscape frame, content tells them apart
// ======================================================================
const FRAME = P.rect(2.5, 4, 19, 16, 2.5);
const frameSolid = (h) => h.rrect(1.75, 3.25, 20.5, 17.5, 3.25);
const frameArea = (h) => h.rrect(2.5, 4, 19, 16, 2.5);
const knock = (h, p) => (p.t === "dot" ? h.disc(p.x, p.y, p.r + 1) : h.band(p, 1.75));
const card = (name, tags, content, extra = {}) =>
  add({
    name,
    tags,
    stroke: [FRAME, ...content],
    fill: (h) => h.sub(frameSolid(h), content.map((p) => knock(h, p))),
    secondary: frameArea,
    ...extra,
  });

card("card", ["card", "panel", "tile", "卡片", "面板", "信息卡"], [
  P.line(6.5, 8.5, 11.5, 8.5),
  P.line(6.5, 12.25, 17.5, 12.25),
  P.line(6.5, 16, 14, 16),
]);

card("number-card", ["number card", "statistic", "big number", "数字卡片", "数值", "统计卡"], [
  P.line(10.25, 8, 9.25, 16),
  P.line(14.75, 8, 13.75, 16),
  P.line(7, 10.5, 17.5, 10.5),
  P.line(6.5, 13.5, 17, 13.5),
]);

card("kpi", ["kpi", "key metric", "indicator", "关键指标", "KPI", "业绩指标"], [
  P.poly([[6.5, 16], [10, 12.5], [12.5, 14.5], [17.5, 8.5]]),
  P.poly([[14, 8.5], [17.5, 8.5], [17.5, 12]]),
]);

card("chart-card", ["chart card", "chart widget", "graph tile", "图表卡片", "图表组件", "统计图卡"], [
  P.line(8, 16.5, 8, 12),
  P.line(12, 16.5, 12, 8),
  P.line(16, 16.5, 16, 10.5),
]);

card("progress-card", ["progress card", "completion", "goal progress", "进度卡片", "完成率", "进度组件"], [
  P.line(6.5, 7.5, 11.5, 7.5),
  P.rect(5.5, 11, 13, 6, 3),
  P.line(8.5, 14, 11.5, 14),
], {
  fill: (h) => h.union(h.sub(frameSolid(h), h.band(P.line(6.5, 7.5, 11.5, 7.5), 1.75), h.rrect(4.75, 10.25, 14.5, 7.5, 3.75)), h.sub(h.rrect(6.5, 12, 11, 4, 2), h.rrect(12.25, 12.75, 4.5, 2.5, 1.25))),
});

{
  const POD = rpolyD([[6, 20], [6, 14], [9.5, 14], [9.5, 9.5], [14.5, 9.5], [14.5, 15.5], [18, 15.5], [18, 20]], 0.75);
  card("ranking-card", ["ranking card", "leaderboard widget", "top list", "排行卡片", "排行榜组件", "榜单"], [P.d(POD)], {
    stroke: [FRAME, P.d(POD)],
    fill: (h) => h.sub(frameSolid(h), h.sub(h.bandD(POD, 1.75), h.rrect(0, 19, 24, 5, 0))),
    secondary: (h) => h.areaD(POD),
  });
}

{
  const PIN = "M12 17s-3.5-3.1-3.5-6a3.5 3.5 0 0 1 7 0c0 2.9-3.5 6-3.5 6Z";
  card("map-card", ["map card", "map widget", "geo tile", "地图卡片", "地图组件", "区域分布"], [P.d(PIN), P.dot(12, 11, 0.5)], {
    fill: (h) => h.union(h.sub(frameSolid(h), h.scaled(h.areaD(PIN), 1.3, h.pt(12, 12))), h.sub(h.areaD(PIN), h.disc(12, 11, 1.25))),
    secondary: (h) => h.sub(frameArea(h), h.areaD(PIN)),
  });
}

card("activity-card", ["activity card", "live metric", "pulse widget", "动态卡片", "实时指标", "活跃度"], [
  P.poly([[6, 12], [8.75, 12], [10.5, 8], [13.5, 16], [15.25, 12], [18, 12]]),
]);

// ======================================================================
// Widgets and widget actions
// ======================================================================
const DIAMOND = rpolyD([[17, 3], [21, 7], [17, 11], [13, 7]], 1);
const widgetSquares = [P.rect(3, 3, 7, 7, 1.75), P.rect(3, 14, 7, 7, 1.75), P.rect(14, 14, 7, 7, 1.75)];
const widget = add({
  name: "widget",
  tags: ["widget", "component", "module", "add-on", "小组件", "组件", "挂件"],
  stroke: [...widgetSquares, P.d(DIAMOND)],
  fill: (h) =>
    h.union(widgetSquares.map((r) => h.rrect(r.x - 0.75, r.y - 0.75, r.w + 1.5, r.h + 1.5, 2.5)), h.scaled(h.areaD(DIAMOND), 1.25, h.pt(17, 7))),
  secondary: (h) => h.areaD(DIAMOND),
});
add(withBadge(widget, "plus", { name: "add-widget", tags: ["add widget", "new widget", "添加组件", "新增卡片", "添加小组件"] }));
add(withBadge(widget, "minus", { name: "remove-widget", tags: ["remove widget", "delete widget", "移除组件", "删除卡片", "移除小组件"] }));
add(withBadge(widget, "settings", { name: "customize", tags: ["customize", "personalize", "configure dashboard", "自定义", "个性化", "定制看板"] }));

// refresh-widget: widget + small refresh arrow (no stock refresh badge)
{
  const glyph = [P.d("M21.4 18a3.4 3.4 0 1 1-1.06-2.46"), P.poly([[21.25, 13.75], [21.25, 16.5], [18.5, 16.5]])];
  const { h: H } = require("../lib.cjs");
  const knockDisc = H.disc(18, 18, 6.25);
  const stroke = [...clipPrims(widget.stroke, knockDisc), ...glyph];
  knockDisc.remove();
  add({
    name: "refresh-widget",
    tags: ["refresh widget", "reload card", "update data", "刷新组件", "刷新卡片", "更新数据"],
    stroke,
    fill: (h) => h.union(h.sub(widget.fill(h), h.disc(18, 18, 6)), bands(h, glyph, 2.5)),
    secondary: (h) => h.sub(widget.secondary(h), h.disc(18, 18, 5.5)),
  });
}

// resize: frame with a corner grip
{
  const grip = [P.line(19, 12, 12, 19), P.line(19, 16.5, 16.5, 19)];
  add({
    name: "resize",
    tags: ["resize", "scale", "drag corner", "调整大小", "缩放", "拖拽调整"],
    stroke: [P.rect(3, 3, 18, 18, 2.5), ...grip],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.25), bands(h, grip, 1.75)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 2.5),
  });
}

// shortcut: tile with a curved jump arrow
{
  const curve = P.d("M8 16.5v-1.5a4 4 0 0 1 4-4h4.5");
  const tip = P.poly([[13.75, 8], [16.5, 11], [13.75, 14]]);
  add({
    name: "shortcut",
    tags: ["shortcut", "quick link", "jump to", "快捷方式", "快捷入口", "跳转"],
    stroke: [P.rect(3, 3, 18, 18, 3), curve, tip],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.75), h.band(curve, 1.75), h.band(tip, 1.75)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 3),
  });
}

const aliases = {
  metric: ["analytics", "chart", "statistics", "chart-bar", "chart-column"],
  usage: ["chart-bar-horizontal"],
  // Same pictures as bulb and properties.
  bulb: ["insight"],
  properties: ["list-card"],
  performance: ["chart-line-up"],
  growth: ["trend-up"],
  funnel: ["chart-funnel"],
  dashboard: ["chart-gauge"],
  prediction: ["forecast"],
  "file-report": ["report", "reports"],
  target: ["goal"],
  kpi: ["indicator"],
  "number-card": ["stat"],
  ranking: ["leaderboard"],
  widget: ["widgets"],
  table: ["table-card"],
  trigger: ["quick-action"],
};

module.exports = { defs, aliases };
