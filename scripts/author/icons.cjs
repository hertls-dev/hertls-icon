const { P, rotateDef, rpolyD, paper } = require("./lib.cjs");

const SYS = ["system"];
const glyphFill = (prims, w = 3) => (h) => h.union(prims.map((p) => h.band(p, w)));
const glyphDisc = (h) => h.disc(12, 12, 10);
/** Solid arrowhead: rounded triangle, so the fill head reads heavier than the stroke chevron. */
const head = (h, pts, r = 1.25) => h.areaD(rpolyD(pts, r));

const defs = [];
const add = (def) => defs.push(def);

// ---------- arrows ----------
const arrowLeft = {
  name: "arrow-left",
  tags: ["back", "previous", "返回", "左箭头", "上一步"],
  categories: SYS,
  stroke: [P.line(19, 12, 5, 12), P.poly([[11, 6], [5, 12], [11, 18]])],
  fill: (h) => h.union(h.band(P.line(19.5, 12, 9, 12), 3), head(h, [[3.5, 12], [12, 4], [12, 20]])),
  secondary: (h) => head(h, [[5, 12], [11, 6], [11, 18]], 0.5),
};
add(arrowLeft);
add(rotateDef(arrowLeft, 90, { name: "arrow-up", tags: ["up", "top", "上", "向上", "上箭头"] }));
add(rotateDef(arrowLeft, 180, { name: "arrow-right", tags: ["next", "forward", "前进", "右箭头", "下一步"] }));
add(rotateDef(arrowLeft, 270, { name: "arrow-down", tags: ["down", "bottom", "下", "向下", "下箭头"] }));

// ---------- chevrons ----------
const chevronLeftPrims = [P.poly([[15, 5.5], [8.5, 12], [15, 18.5]])];
const chevronLeft = {
  name: "chevron-left",
  tags: ["caret", "back", "previous", "左", "返回", "折叠"],
  categories: SYS,
  stroke: chevronLeftPrims,
  fill: glyphFill(chevronLeftPrims, 3.25),
  secondary: (h) => h.areaD(rpolyD([[15, 5.5], [8.5, 12], [15, 18.5]], 0.5)),
};
add(chevronLeft);
add(rotateDef(chevronLeft, 90, { name: "chevron-up", tags: ["caret", "collapse", "上", "收起"] }));
add(rotateDef(chevronLeft, 180, { name: "chevron-right", tags: ["caret", "next", "右", "进入", "更多"] }));
add(rotateDef(chevronLeft, 270, { name: "chevron-down", tags: ["caret", "expand", "dropdown", "下", "展开", "下拉"] }));

// ---------- basic glyphs ----------
for (const [name, tags, prims] of [
  ["plus", ["add", "create", "new", "添加", "新增", "加号"], [P.line(12, 5, 12, 19), P.line(5, 12, 19, 12)]],
  ["minus", ["remove", "subtract", "减少", "减号"], [P.line(5, 12, 19, 12)]],
  ["x", ["close", "cancel", "dismiss", "关闭", "取消", "叉"], [P.line(6, 6, 18, 18), P.line(18, 6, 6, 18)]],
  ["check", ["done", "ok", "confirm", "确认", "完成", "勾选", "对勾"], [P.poly([[5, 12.5], [9.75, 17.25], [19, 7.5]])]],
  ["menu", ["hamburger", "navigation", "菜单", "导航"], [P.line(4, 6, 20, 6), P.line(4, 12, 20, 12), P.line(4, 18, 20, 18)]],
]) {
  add({ name, tags, categories: SYS, stroke: prims, fill: glyphFill(prims), secondary: glyphDisc });
}

const moreH = {
  name: "more-horizontal",
  tags: ["dots", "ellipsis", "options", "更多", "省略"],
  categories: SYS,
  stroke: [P.dot(5.5, 12, 0.5), P.dot(12, 12, 0.5), P.dot(18.5, 12, 0.5)],
  fill: (h) => h.union(h.disc(5.5, 12, 2.1), h.disc(12, 12, 2.1), h.disc(18.5, 12, 2.1)),
  secondary: glyphDisc,
};
add(moreH);
add(rotateDef(moreH, 90, { name: "more-vertical", tags: ["dots", "kebab", "options", "更多", "竖向更多"] }));

// ---------- search ----------
add({
  name: "search",
  tags: ["find", "magnifier", "lookup", "搜索", "查找", "放大镜"],
  categories: SYS,
  stroke: [P.circle(10.5, 10.5, 6.5), P.line(15.25, 15.25, 20, 20)],
  fill: (h) =>
    h.union(h.sub(h.disc(10.5, 10.5, 8), h.disc(10.5, 10.5, 4.25)), h.band(P.line(15.5, 15.5, 20, 20), 3.5)),
  secondary: (h) => h.disc(10.5, 10.5, 6.5),
});

// ---------- settings (gear) ----------
function gear(h, body, toothOuter, toothW, toothR) {
  const teeth = [];
  for (let i = 0; i < 6; i++) {
    const t = h.rrect(12 - toothW / 2, 12 - toothOuter, toothW, toothOuter - body + 2, toothR);
    t.rotate(i * 60, h.C);
    teeth.push(t);
  }
  return h.union(h.disc(12, 12, body), teeth);
}
{
  const { h } = require("./lib.cjs");
  const outline = gear(h, 6.75, 10, 3.6, 1.1).getPathData(null, 2);
  add({
    name: "settings",
    tags: ["gear", "cog", "preferences", "config", "设置", "齿轮", "配置"],
    categories: SYS,
    stroke: [P.d(outline), P.circle(12, 12, 3)],
    fill: (hh) => hh.sub(gear(hh, 7.75, 11, 4.6, 1.4), hh.disc(12, 12, 3.25)),
    secondary: (hh) => hh.areaD(outline),
  });
}

// ---------- edit ----------
{
  const body = "M4 20l1-4.5L15.6 4.9a2.4 2.4 0 0 1 3.5 3.5L8.5 19Z";
  add({
    name: "edit",
    tags: ["pencil", "write", "modify", "编辑", "修改", "铅笔"],
    categories: SYS,
    stroke: [P.d(body), P.line(13.5, 7, 17, 10.5)],
    fill: (h) => h.sub(h.scaled(h.areaD(body), 1.1), h.band(P.line(13.4, 6.9, 17.1, 10.6), 1.75)),
    secondary: (h) => h.areaD(body),
  });
}

// ---------- trash ----------
{
  const handle = "M9 6.5V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v1.5";
  const bodyStroke = "M5.5 6.5l1 12.6A2 2 0 0 0 8.5 21h7a2 2 0 0 0 2-1.9l1-12.6";
  add({
    name: "trash",
    tags: ["delete", "remove", "bin", "删除", "垃圾桶", "移除"],
    categories: SYS,
    stroke: [P.line(3.5, 6.5, 20.5, 6.5), P.d(handle), P.d(bodyStroke), P.line(10, 10.5, 10, 17), P.line(14, 10.5, 14, 17)],
    fill: (h) =>
      h.union(
        h.sub(
          h.areaD("M5 8.25h14l-1 11a2.5 2.5 0 0 1-2.5 2.25h-7A2.5 2.5 0 0 1 6 19.25Z"),
          h.band(P.line(10, 11.5, 10, 17.5), 1.75),
          h.band(P.line(14, 11.5, 14, 17.5), 1.75),
        ),
        h.band(P.line(3.25, 6, 20.75, 6), 2.5),
        h.band(P.d("M9 6V4.75a1.75 1.75 0 0 1 1.75-1.75h2.5A1.75 1.75 0 0 1 15 4.75V6"), 2.25),
      ),
    secondary: (h) => h.areaD(`${bodyStroke}Z`),
  });
}

// ---------- copy ----------
add({
  name: "copy",
  tags: ["duplicate", "clipboard", "复制", "拷贝"],
  categories: SYS,
  stroke: [P.rect(8, 8, 12, 12, 2), P.d("M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2")],
  fill: (h) =>
    h.union(h.rrect(7.5, 7.5, 13.5, 13.5, 2.5), h.sub(h.rrect(3, 3, 13.5, 13.5, 2.5), h.rrect(5.75, 5.75, 18, 18, 4))),
  secondary: (h) => h.rrect(8, 8, 12, 12, 2),
});

// ---------- download / upload ----------
const tray = "M4 15.5V18a2.5 2.5 0 0 0 2.5 2.5h11A2.5 2.5 0 0 0 20 18v-2.5";
const trayArea = (h) => h.areaD(`${tray}Z`);
add({
  name: "download",
  tags: ["save", "export", "下载", "保存", "导出"],
  categories: SYS,
  stroke: [P.line(12, 3.5, 12, 14.5), P.poly([[7.5, 10], [12, 14.5], [16.5, 10]]), P.d(tray)],
  fill: (h) =>
    h.union(h.band(P.line(12, 3, 12, 11), 3), head(h, [[6, 9.5], [12, 15.5], [18, 9.5]]), h.band(P.d(tray), 3)),
  secondary: trayArea,
});
add({
  name: "upload",
  tags: ["import", "send", "上传", "导入"],
  categories: SYS,
  stroke: [P.line(12, 14.5, 12, 3.5), P.poly([[7.5, 8], [12, 3.5], [16.5, 8]]), P.d(tray)],
  fill: (h) =>
    h.union(h.band(P.line(12, 15, 12, 7), 3), head(h, [[6, 8.5], [12, 2.5], [18, 8.5]]), h.band(P.d(tray), 3)),
  secondary: trayArea,
});

// ---------- share ----------
{
  const nodes = [[18, 5.5], [6, 12], [18, 18.5]];
  const links = [P.line(8.45, 13.3, 15.55, 17.2), P.line(15.55, 6.8, 8.45, 10.7)];
  add({
    name: "share",
    tags: ["network", "send", "social", "分享", "转发"],
    categories: SYS,
    stroke: [...nodes.map(([x, y]) => P.circle(x, y, 2.75)), ...links],
    fill: (h) => h.union(nodes.map(([x, y]) => h.disc(x, y, 3.5)), links.map((l) => h.band(l, 2.5))),
    secondary: (h) => h.union(nodes.map(([x, y]) => h.disc(x, y, 2.75))),
  });
}

// ---------- filter ----------
{
  const funnel = rpolyD([[3.5, 4.5], [20.5, 4.5], [14, 12.5], [14, 19], [10, 21], [10, 12.5]], 1);
  add({
    name: "filter",
    tags: ["funnel", "sort", "refine", "筛选", "过滤", "漏斗"],
    categories: SYS,
    stroke: [P.d(funnel)],
    fill: (h) => h.scaled(h.areaD(funnel), 1.08),
    secondary: (h) => h.areaD(funnel),
  });
}

// ---------- refresh ----------
{
  const arc = "M20 12a8 8 0 1 1-2.34-5.66L20 9";
  add({
    name: "refresh",
    tags: ["reload", "sync", "retry", "rotate", "刷新", "重新加载", "同步"],
    categories: SYS,
    stroke: [P.d(arc), P.poly([[20, 4], [20, 9], [15, 9]])],
    fill: (h) =>
      h.union(
        h.bandD("M20.5 12a8.5 8.5 0 1 1-2.65-6.15", 3),
        head(h, [[21, 2.75], [21, 10], [13.75, 10]], 1),
      ),
    secondary: (h) => h.disc(12, 12, 8),
  });
}

// ---------- external link ----------
{
  const box = "M18.5 13.5v5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h5";
  add({
    name: "external-link",
    tags: ["open", "new window", "outbound", "外部链接", "新窗口", "跳转"],
    categories: SYS,
    stroke: [P.d(box), P.line(11, 13, 20.5, 3.5), P.poly([[14.5, 3.5], [20.5, 3.5], [20.5, 9.5]])],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(2.75, 4.75, 16.5, 16.5, 3), h.rrect(10, 1, 14, 12.25, 3.5)),
        h.band(P.line(11, 13, 19, 5), 2.75),
        head(h, [[13, 3], [21, 3], [21, 11]], 1),
      ),
    secondary: (h) => h.sub(h.areaD(`${box}Z`), h.rrect(11.5, 2, 12, 10, 0)),
  });
}

// ---------- link ----------
{
  const pill = (h, cx, cy, w, ht, r) => {
    const p = h.rrect(cx - w / 2, cy - ht / 2, w, ht, r);
    p.rotate(-45, h.pt(cx, cy));
    return p;
  };
  const { h } = require("./lib.cjs");
  const a = pill(h, 8.9, 15.1, 11, 6, 3).getPathData(null, 2);
  const b = pill(h, 15.1, 8.9, 11, 6, 3).getPathData(null, 2);
  add({
    name: "link",
    tags: ["chain", "url", "hyperlink", "链接", "超链接"],
    categories: SYS,
    stroke: [P.d(a), P.d(b)],
    fill: (hh) =>
      hh.union(
        hh.sub(pill(hh, 8.9, 15.1, 13, 8, 4), pill(hh, 8.9, 15.1, 7.5, 2.5, 1.25)),
        hh.sub(pill(hh, 15.1, 8.9, 13, 8, 4), pill(hh, 15.1, 8.9, 7.5, 2.5, 1.25)),
      ),
    secondary: (hh) => hh.union(hh.areaD(a), hh.areaD(b)),
  });
}

// ---------- circle status ----------
for (const [name, tags, prims, knock] of [
  [
    "info",
    ["information", "about", "details", "信息", "说明", "提示"],
    [P.line(12, 11, 12, 16.5), P.dot(12, 7.75)],
    (h) => [h.band(P.line(12, 11, 12, 16.5), 2.25), h.disc(12, 7.75, 1.4)],
  ],
  [
    "alert-circle",
    ["warning", "error", "attention", "警告", "错误", "注意"],
    [P.line(12, 7.5, 12, 12.5), P.dot(12, 16.25)],
    (h) => [h.band(P.line(12, 7.5, 12, 12.5), 2.25), h.disc(12, 16.25, 1.4)],
  ],
  [
    "check-circle",
    ["success", "done", "complete", "成功", "完成", "通过"],
    [P.poly([[8, 12.25], [10.75, 15], [16, 9.5]])],
    (h) => [h.band(P.poly([[8, 12.25], [10.75, 15], [16, 9.5]]), 2.25)],
  ],
  [
    "x-circle",
    ["error", "failed", "cancel", "clear", "失败", "错误", "清除"],
    [P.line(9, 9, 15, 15), P.line(15, 9, 9, 15)],
    (h) => [h.band(P.line(9, 9, 15, 15), 2.25), h.band(P.line(15, 9, 9, 15), 2.25)],
  ],
  [
    "help-circle",
    ["question", "support", "faq", "帮助", "问题", "疑问"],
    [P.d("M9.25 9.75a2.75 2.75 0 1 1 3.9 2.5c-.7.33-1.15 1-1.15 1.78v.47"), P.dot(12, 17)],
    (h) => [h.bandD("M9.25 9.75a2.75 2.75 0 1 1 3.9 2.5c-.7.33-1.15 1-1.15 1.78v.47", 2.25), h.disc(12, 17, 1.4)],
  ],
]) {
  add({
    name,
    tags,
    categories: SYS,
    stroke: [P.circle(12, 12, 9), ...prims],
    fill: (h) => h.sub(h.disc(12, 12, 10), knock(h)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

{
  const tri = rpolyD([[12, 3.5], [21.5, 20], [2.5, 20]], 2.25);
  add({
    name: "alert-triangle",
    tags: ["warning", "caution", "danger", "警告", "危险", "注意"],
    categories: SYS,
    stroke: [P.d(tri), P.line(12, 9.5, 12, 13.5), P.dot(12, 16.75)],
    fill: (h) =>
      h.sub(h.scaled(h.areaD(tri), 1.08, h.pt(12, 13)), h.band(P.line(12, 9.5, 12, 13.5), 2.25), h.disc(12, 16.75, 1.4)),
    secondary: (h) => h.areaD(tri),
  });
}

// ---------- bell ----------
{
  const body = "M6 10a6 6 0 0 1 12 0c0 4.4 1.2 6.2 2.3 7.2a.5.5 0 0 1-.3.8H4a.5.5 0 0 1-.3-.8C4.8 16.2 6 14.4 6 10Z";
  add({
    name: "bell",
    tags: ["notification", "alert", "reminder", "通知", "提醒", "消息", "铃铛"],
    categories: SYS,
    stroke: [P.d(body), P.d("M10 20.75c.5.85 1.2 1.25 2 1.25s1.5-.4 2-1.25")],
    fill: (h) =>
      h.union(h.scaled(h.areaD(body), 1.07, h.pt(12, 11)), h.areaD("M9.25 20.25h5.5c-.55 1.3-1.55 2-2.75 2s-2.2-.7-2.75-2Z")),
    secondary: (h) => h.areaD(body),
  });
}

// ---------- lock / unlock ----------
for (const [name, tags, shackle, fillShackle] of [
  ["lock", ["secure", "private", "password", "锁定", "加密", "安全", "密码"], "M8 10.5V7.5a4 4 0 0 1 8 0v3", "M8 10V7.5a4 4 0 0 1 8 0V10"],
  ["unlock", ["open", "unsecure", "public", "解锁", "公开"], "M8 10.5V7.5a4 4 0 0 1 7.7-1.5", "M8 10V7.5a4 4 0 0 1 7.7-1.5"],
]) {
  add({
    name,
    tags,
    categories: SYS,
    stroke: [P.rect(4.5, 10.5, 15, 10.5, 2.5), P.d(shackle), P.line(12, 14.5, 12, 16.5)],
    fill: (h) =>
      h.union(h.sub(h.rrect(3.75, 9.75, 16.5, 12, 3), h.band(P.line(12, 14.25, 12, 16.75), 2.25)), h.bandD(fillShackle, 2.75)),
    secondary: (h) => h.rrect(4.5, 10.5, 15, 10.5, 2.5),
  });
}

// ---------- eye / eye-off ----------
{
  const eye = "M2.5 12c2-4.1 5.4-6.5 9.5-6.5s7.5 2.4 9.5 6.5c-2 4.1-5.4 6.5-9.5 6.5S4.5 16.1 2.5 12Z";
  const eyeFill = (h) => h.union(h.sub(h.scaled(h.areaD(eye), 1.08), h.disc(12, 12, 4.25)), h.disc(12, 12, 2.5));
  add({
    name: "eye",
    tags: ["view", "show", "visible", "preview", "查看", "显示", "可见", "预览"],
    categories: SYS,
    stroke: [P.d(eye), P.circle(12, 12, 3)],
    fill: eyeFill,
    secondary: (h) => h.areaD(eye),
  });
  add({
    name: "eye-off",
    tags: ["hide", "hidden", "invisible", "隐藏", "不可见"],
    categories: SYS,
    stroke: [P.d(eye), P.circle(12, 12, 3), P.line(4, 4, 20, 20)],
    fill: (h) => h.union(h.sub(eyeFill(h), h.band(P.line(3, 3, 21, 21), 5)), h.band(P.line(4, 4, 20, 20), 2.5)),
    secondary: (h) => h.sub(h.areaD(eye), h.band(P.line(3, 3, 21, 21), 4)),
  });
}

// ---------- home ----------
{
  const house = rpolyD([[3.5, 10], [12, 3], [20.5, 10], [20.5, 20.5], [3.5, 20.5]], 1.75);
  add({
    name: "home",
    tags: ["house", "dashboard", "main", "首页", "主页", "房子"],
    categories: SYS,
    stroke: [P.d(house), P.d("M9.75 20.5v-5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75v5")],
    fill: (h) => h.sub(h.scaled(h.areaD(house), 1.07, h.pt(12, 12)), h.rrect(9.75, 14.25, 4.5, 9, 1)),
    secondary: (h) => h.areaD(house),
  });
}

// ---------- user / users ----------
add({
  name: "user",
  tags: ["person", "account", "profile", "avatar", "用户", "个人", "账号", "头像"],
  categories: SYS,
  stroke: [P.circle(12, 8, 4), P.d("M4.5 20.5c.6-3.7 3.7-6 7.5-6s6.9 2.3 7.5 6")],
  fill: (h) =>
    h.union(h.disc(12, 8, 4.75), h.areaD("M3.75 20.25c.7-4.1 4-6.75 8.25-6.75s7.55 2.65 8.25 6.75a1 1 0 0 1-1 1.25H4.75a1 1 0 0 1-1-1.25Z")),
  secondary: (h) => h.disc(12, 8, 4),
});
add({
  name: "users",
  tags: ["people", "group", "team", "members", "用户组", "团队", "成员", "多人"],
  categories: SYS,
  stroke: [
    P.circle(9, 8, 3.5),
    P.d("M2.5 20c.5-3.4 3.1-5.5 6.5-5.5s6 2.1 6.5 5.5"),
    P.d("M15.5 4.75a3.5 3.5 0 0 1 0 6.5"),
    P.d("M17.75 14.75c2.1.7 3.4 2.6 3.75 5.25"),
  ],
  fill: (h) =>
    h.union(
      h.disc(9, 8, 4.25),
      h.areaD("M1.75 19.75c.6-3.8 3.4-6 7.25-6s6.65 2.2 7.25 6a1 1 0 0 1-1 1.25H2.75a1 1 0 0 1-1-1.25Z"),
      h.bandD("M15.75 4.5a3.75 3.75 0 0 1 0 7", 2.5),
      h.bandD("M18 14.5c2.2.75 3.5 2.75 3.9 5.5", 2.5),
    ),
  secondary: (h) => h.disc(9, 8, 3.5),
});

// ---------- calendar ----------
add({
  name: "calendar",
  tags: ["date", "schedule", "event", "日历", "日期", "日程"],
  categories: SYS,
  stroke: [P.rect(3.5, 5, 17, 15.5, 2.5), P.line(3.5, 10, 20.5, 10), P.line(8, 3, 8, 7), P.line(16, 3, 16, 7)],
  fill: (h) =>
    h.union(
      h.sub(h.rrect(2.75, 4.25, 18.5, 17, 3), h.band(P.line(2, 10.25, 22, 10.25), 1.5)),
      h.band(P.line(8, 2.5, 8, 5), 2.75),
      h.band(P.line(16, 2.5, 16, 5), 2.75),
    ),
  secondary: (h) => h.rrect(3.5, 5, 17, 15.5, 2.5),
});

// ---------- clock ----------
add({
  name: "clock",
  tags: ["time", "history", "pending", "时间", "历史", "等待"],
  categories: SYS,
  stroke: [P.circle(12, 12, 9), P.poly([[12, 7], [12, 12], [15.5, 14]])],
  fill: (h) => h.sub(h.disc(12, 12, 10), h.band(P.poly([[12, 6.75], [12, 12], [15.75, 14.25]]), 2.25)),
  secondary: (h) => h.disc(12, 12, 9),
});

// ---------- mail ----------
add({
  name: "mail",
  tags: ["email", "message", "envelope", "inbox", "邮件", "邮箱", "信封"],
  categories: SYS,
  stroke: [P.rect(3, 5.5, 18, 13, 2.5), P.poly([[3.5, 7.5], [12, 13], [20.5, 7.5]])],
  fill: (h) => h.sub(h.rrect(2.25, 4.75, 19.5, 14.5, 3), h.band(P.poly([[3.5, 7.75], [12, 13.25], [20.5, 7.75]]), 1.75)),
  secondary: (h) => h.rrect(3, 5.5, 18, 13, 2.5),
});

// ---------- smartphone ----------
add({
  name: "smartphone",
  tags: ["phone", "mobile", "device", "手机", "移动端", "设备"],
  categories: ["system", "devices"],
  stroke: [P.rect(6, 2.5, 12, 19, 2.5), P.line(11, 18, 13, 18)],
  fill: (h) => h.sub(h.rrect(5.25, 1.75, 13.5, 20.5, 3), h.band(P.line(10.75, 18, 13.25, 18), 1.75)),
  secondary: (h) => h.rrect(6, 2.5, 12, 19, 2.5),
});

// ---------- image ----------
add({
  name: "image",
  tags: ["picture", "photo", "gallery", "图片", "照片", "相册"],
  categories: ["system", "media"],
  stroke: [P.rect(3.5, 4, 17, 16, 2.5), P.circle(9, 9.5, 1.75), P.poly([[20.5, 15], [15.5, 10.5], [5, 20]])],
  fill: (h) =>
    h.sub(h.rrect(2.75, 3.25, 18.5, 17.5, 3), h.disc(9, 9.5, 2.25), h.band(P.poly([[22, 16.25], [15.5, 10.5], [4, 21]]), 1.75)),
  secondary: (h) => h.rrect(3.5, 4, 17, 16, 2.5),
});

// ---------- file / folder ----------
{
  const file = "M14 3H7a2.5 2.5 0 0 0-2.5 2.5v13A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5V8.5Z";
  const fold = "M14 3v4a1.5 1.5 0 0 0 1.5 1.5h4";
  add({
    name: "file",
    tags: ["document", "page", "paper", "文件", "文档"],
    categories: SYS,
    stroke: [P.d(file), P.d(fold)],
    fill: (h) => h.sub(h.scaled(h.areaD(file), 1.07), h.bandD("M14 1.5V7a1.75 1.75 0 0 0 1.75 1.75H21", 1.75)),
    secondary: (h) => h.areaD(file),
  });
}
{
  const folder = "M3.5 7a2 2 0 0 1 2-2h3.7a2 2 0 0 1 1.5.7l1.3 1.6h6.5a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z";
  add({
    name: "folder",
    tags: ["directory", "category", "collection", "文件夹", "目录"],
    categories: SYS,
    stroke: [P.d(folder)],
    fill: (h) => h.scaled(h.areaD(folder), 1.08),
    secondary: (h) => h.areaD(folder),
  });
}

// ---------- star / heart / bookmark ----------
{
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 9.5 : 4.1;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    pts.push([12 + r * Math.cos(a), 12.75 + r * Math.sin(a)]);
  }
  const star = rpolyD(pts, 1);
  add({
    name: "star",
    tags: ["favorite", "rating", "bookmark", "收藏", "星标", "评分"],
    categories: SYS,
    stroke: [P.d(star)],
    fill: (h) => h.scaled(h.areaD(star), 1.07, h.pt(12, 12.5)),
    secondary: (h) => h.areaD(star),
  });
}
{
  const heart = "M12 20.5S3.5 15.6 3.5 9.5A4.5 4.5 0 0 1 12 7.4a4.5 4.5 0 0 1 8.5 2.1c0 6.1-8.5 11-8.5 11Z";
  add({
    name: "heart",
    tags: ["like", "love", "favorite", "喜欢", "点赞", "爱心"],
    categories: SYS,
    stroke: [P.d(heart)],
    fill: (h) => h.scaled(h.areaD(heart), 1.08),
    secondary: (h) => h.areaD(heart),
  });
}
{
  const bm = rpolyD([[6, 3.5], [18, 3.5], [18, 20.5], [12, 16.5], [6, 20.5]], 1.5);
  add({
    name: "bookmark",
    tags: ["save", "favorite", "read later", "书签", "收藏", "稍后阅读"],
    categories: SYS,
    stroke: [P.d(bm)],
    fill: (h) => h.scaled(h.areaD(bm), 1.08),
    secondary: (h) => h.areaD(bm),
  });
}

// ---------- map pin ----------
{
  const pin = "M12 21.5s-7-6.4-7-12a7 7 0 0 1 14 0c0 5.6-7 12-7 12Z";
  add({
    name: "map-pin",
    tags: ["location", "place", "address", "marker", "位置", "地点", "地址", "定位"],
    categories: SYS,
    stroke: [P.d(pin), P.circle(12, 9.5, 2.5)],
    fill: (h) => h.sub(h.scaled(h.areaD(pin), 1.07, h.pt(12, 11.5)), h.disc(12, 9.5, 3)),
    secondary: (h) => h.areaD(pin),
  });
}

// ======================================================================
// System infrastructure (system-icon-library §30 System)
// ======================================================================
const HW = ["system", "devices"];
/** Rounded polygon grown by `g` for fill silhouettes. */
const grownPoly = (h, pts, r, g = 0.75) => h.union(h.areaD(rpolyD(pts, r)), h.band(P.poly(pts, true), g * 2));

// ---------- system (layers) ----------
{
  const top = [[12, 3], [21, 7.75], [12, 12.5], [3, 7.75]];
  const mid = P.poly([[3, 12], [12, 16.5], [21, 12]]);
  const bot = P.poly([[3, 16.25], [12, 20.75], [21, 16.25]]);
  add({
    name: "system",
    tags: ["layers", "architecture", "stack", "platform", "系统", "架构", "层级", "平台"],
    categories: SYS,
    stroke: [P.d(rpolyD(top, 1)), mid, bot],
    fill: (h) => h.union(grownPoly(h, top, 1), h.band(mid, 2.75), h.band(bot, 2.75)),
    secondary: (h) => h.areaD(rpolyD(top, 1)),
  });
}

// ---------- configuration (sliders) ----------
{
  const tracks = [
    [P.line(3.5, 6, 13, 6), P.line(17, 6, 20.5, 6)],
    [P.line(3.5, 12, 6, 12), P.line(10, 12, 20.5, 12)],
    [P.line(3.5, 18, 11, 18), P.line(15, 18, 20.5, 18)],
  ].flat();
  const knobs = [[15, 6], [8, 12], [13, 18]];
  add({
    name: "configuration",
    tags: ["config", "sliders", "tune", "options", "配置", "参数", "调节"],
    categories: SYS,
    stroke: [...tracks, ...knobs.map(([x, y]) => P.circle(x, y, 2))],
    fill: (h) =>
      h.union(
        [6, 12, 18].map((y) => h.band(P.line(3.5, y, 20.5, y), 2.5)),
        knobs.map(([x, y]) => h.disc(x, y, 3)),
      ),
    secondary: (h) => h.union(knobs.map(([x, y]) => h.disc(x, y, 2))),
  });
}

// ---------- control panel ----------
{
  const inner = [P.circle(8.5, 8.5, 2.25), P.line(14, 8.5, 17.5, 8.5), P.line(6.5, 15.5, 10, 15.5), P.circle(15.5, 15.5, 2.25)];
  add({
    name: "control-panel",
    tags: ["controls", "panel", "toggles", "控制面板", "控制台", "开关"],
    categories: SYS,
    stroke: [P.rect(3, 3, 18, 18, 3), ...inner],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.75), inner.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.rrect(3, 3, 18, 18, 3),
  });
}

// ---------- console (terminal) ----------
{
  const prompt = P.poly([[6.5, 9], [9.5, 12], [6.5, 15]]);
  const cursor = P.line(12, 15, 17, 15);
  add({
    name: "console",
    tags: ["terminal", "shell", "command line", "cli", "控制台", "终端", "命令行"],
    categories: SYS,
    stroke: [P.rect(2.5, 4, 19, 16, 2.5), prompt, cursor],
    fill: (h) => h.sub(h.rrect(1.75, 3.25, 20.5, 17.5, 3), h.band(prompt, 1.75), h.band(cursor, 1.75)),
    secondary: (h) => h.rrect(2.5, 4, 19, 16, 2.5),
  });
}

// ---------- dashboard (gauge) ----------
{
  const arc = "M4.21 18.5A9 9 0 1 1 19.79 18.5";
  add({
    name: "dashboard",
    tags: ["gauge", "speedometer", "overview", "metrics", "仪表盘", "概览", "看板"],
    categories: SYS,
    stroke: [P.d(arc), P.line(12, 14, 15.75, 10.25), P.dot(12, 14, 0.5)],
    fill: (h) =>
      h.sub(h.areaD("M3.34 19A10 10 0 1 1 20.66 19Z"), h.band(P.line(12, 14, 16.25, 9.75), 2), h.disc(12, 14, 2.5)),
    secondary: (h) => h.areaD(`${arc}Z`),
  });
}

// ---------- server / servers ----------
{
  const unit = (y) => [P.dot(7, y), P.line(10.5, y, 16.5, y)];
  const unitKnock = (h, y) => [h.disc(7, y, 1.4), h.band(P.line(10.5, y, 16.5, y), 1.75)];
  add({
    name: "server",
    tags: ["host", "backend", "rack", "服务器", "后端", "机架"],
    categories: SYS,
    stroke: [P.rect(3.5, 3.5, 17, 7, 2), P.rect(3.5, 13.5, 17, 7, 2), ...unit(7), ...unit(17)],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(2.75, 2.75, 18.5, 8.5, 2.75), unitKnock(h, 7)),
        h.sub(h.rrect(2.75, 12.75, 18.5, 8.5, 2.75), unitKnock(h, 17)),
      ),
    secondary: (h) => h.union(h.rrect(3.5, 3.5, 17, 7, 2), h.rrect(3.5, 13.5, 17, 7, 2)),
  });
  add({
    name: "servers",
    tags: ["server rack", "cabinet", "data center", "服务器组", "机柜", "机房", "数据中心"],
    categories: SYS,
    stroke: [P.rect(3.5, 3, 17, 18, 2), P.line(3.5, 9, 20.5, 9), P.line(3.5, 15, 20.5, 15), ...unit(6), ...unit(12), ...unit(18)],
    fill: (h) =>
      h.sub(
        h.rrect(2.75, 2.25, 18.5, 19.5, 2.75),
        h.band(P.line(1, 9, 23, 9), 1.5),
        h.band(P.line(1, 15, 23, 15), 1.5),
        unitKnock(h, 6),
        unitKnock(h, 12),
        unitKnock(h, 18),
      ),
    secondary: (h) => h.rrect(3.5, 3, 17, 18, 2),
  });
}

// ---------- cloud family ----------
{
  const { h } = require("./lib.cjs");
  const cloudShape = (hh) => hh.union(hh.rrect(3, 12, 18, 7.5, 3.75), hh.disc(10, 10.5, 5.5), hh.disc(16.25, 12.75, 4));
  const outline = cloudShape(h).getPathData(null, 2);
  const solid = (hh) => hh.scaled(hh.areaD(outline), 1.08, hh.pt(12, 12.5));
  const cloud = (name, tags, inner) =>
    add({
      name,
      tags,
      categories: SYS,
      stroke: [P.d(outline), ...inner],
      fill: (hh) => hh.sub(solid(hh), inner.map((p) => hh.band(p, 2))),
      secondary: (hh) => hh.areaD(outline),
    });
  cloud("cloud", ["cloud", "online", "saas", "云", "云端", "在线"], []);
  cloud("cloud-upload", ["upload", "backup", "sync up", "上传到云", "云上传", "备份"], [
    P.line(12, 17, 12, 10.5),
    P.poly([[9.25, 13.25], [12, 10.5], [14.75, 13.25]]),
  ]);
  cloud("cloud-download", ["download", "restore", "从云下载", "云下载", "恢复"], [
    P.line(12, 10.5, 12, 17),
    P.poly([[9.25, 14.25], [12, 17], [14.75, 14.25]]),
  ]);
  cloud("cloud-sync", ["sync", "transfer", "replication", "云同步", "同步", "传输"], [
    P.line(9.5, 16.5, 9.5, 10.5),
    P.poly([[7.5, 12.5], [9.5, 10.5], [11.5, 12.5]]),
    P.line(14.5, 10.5, 14.5, 16.5),
    P.poly([[12.5, 14.5], [14.5, 16.5], [16.5, 14.5]]),
  ]);
}

// ---------- storage (cylinder) ----------
{
  const lid = "M4 5.5a8 2.75 0 1 0 16 0a8 2.75 0 1 0-16 0";
  const body = "M4 5.5v13a8 2.75 0 0 0 16 0v-13";
  const seam = "M4 12a8 2.75 0 0 0 16 0";
  add({
    name: "storage",
    tags: ["database", "disk", "volume", "persistence", "存储", "数据库", "磁盘", "存储卷"],
    categories: SYS,
    stroke: [P.d(lid), P.d(body), P.d(seam)],
    fill: (h) =>
      h.sub(
        h.scaled(h.union(h.areaD(`${body}Z`), h.areaD(lid)), 1.08, h.pt(12, 12)),
        h.bandD("M3 5.5a9 3.25 0 0 0 18 0", 1.5),
        h.bandD("M3 12a9 3.25 0 0 0 18 0", 1.5),
      ),
    secondary: (h) => h.areaD(`${body}Z`),
  });
}

// ---------- hard drive ----------
{
  const top = "M2.5 13.5L5.3 6.3A2 2 0 0 1 7.15 5h9.7a2 2 0 0 1 1.85 1.3l2.8 7.2";
  add({
    name: "hard-drive",
    tags: ["hdd", "disk", "drive", "storage", "硬盘", "磁盘", "驱动器"],
    categories: HW,
    stroke: [P.d(top), P.rect(2.5, 13.5, 19, 6.5, 2), P.dot(6.5, 16.75), P.dot(9.5, 16.75)],
    fill: (h) =>
      h.sub(
        h.union(h.rrect(1.75, 12.75, 20.5, 8, 2.75), h.areaD("M1.7 13.75L4.6 6A2.75 2.75 0 0 1 7.15 4.25h9.7A2.75 2.75 0 0 1 19.4 6l2.9 7.75Z")),
        h.disc(6.5, 16.75, 1.4),
        h.disc(9.5, 16.75, 1.4),
        h.band(P.line(1, 13.5, 23, 13.5), 1.5),
      ),
    secondary: (h) => h.rrect(2.5, 13.5, 19, 6.5, 2),
  });
}

// ---------- cpu / chip / memory ----------
{
  const pins = [];
  for (const t of [9, 15]) {
    pins.push(P.line(t, 2, t, 4.5), P.line(t, 19.5, t, 22), P.line(2, t, 4.5, t), P.line(19.5, t, 22, t));
  }
  add({
    name: "cpu",
    tags: ["processor", "compute", "core", "处理器", "算力", "芯片", "计算"],
    categories: HW,
    stroke: [P.rect(4.5, 4.5, 15, 15, 2), P.rect(9, 9, 6, 6, 1), ...pins],
    fill: (h) =>
      h.union(h.sub(h.rrect(3.75, 3.75, 16.5, 16.5, 2.75), h.band(P.rect(9, 9, 6, 6, 1), 1.75)), pins.map((p) => h.band(p, 2.5))),
    secondary: (h) => h.rrect(4.5, 4.5, 15, 15, 2),
  });
}
{
  const pins = [];
  for (const y of [7.5, 12, 16.5]) pins.push(P.line(3.5, y, 7, y), P.line(17, y, 20.5, y));
  add({
    name: "chip",
    tags: ["integrated circuit", "ic", "semiconductor", "hardware", "芯片", "集成电路", "硬件"],
    categories: HW,
    stroke: [P.rect(7, 3.5, 10, 17, 2), P.d("M10 3.5a2 2 0 0 0 4 0"), ...pins],
    fill: (h) =>
      h.union(h.sub(h.rrect(6.25, 2.75, 11.5, 18.5, 2.75), h.disc(12, 2.75, 2.25)), pins.map((p) => h.band(p, 2.5))),
    secondary: (h) => h.rrect(7, 3.5, 10, 17, 2),
  });
}
{
  const marks = [7.5, 12, 16.5].map((x) => P.line(x, 9, x, 12.5));
  const pins = [6, 10, 14, 18].map((x) => P.line(x, 16, x, 19.5));
  add({
    name: "memory",
    tags: ["ram", "memory stick", "dimm", "内存", "内存条", "运行内存"],
    categories: HW,
    stroke: [P.rect(2.5, 5.5, 19, 10.5, 2), ...marks, ...pins],
    fill: (h) =>
      h.union(h.sub(h.rrect(1.75, 4.75, 20.5, 12, 2.75), marks.map((p) => h.band(p, 1.75))), pins.map((p) => h.band(p, 2.5))),
    secondary: (h) => h.rrect(2.5, 5.5, 19, 10.5, 2),
  });
}

// ---------- network / network-node ----------
{
  const boxes = [[9, 2.5], [2.5, 16], [15.5, 16]];
  const links = [P.line(12, 8, 12, 12), P.poly([[5.5, 16], [5.5, 12], [18.5, 12], [18.5, 16]])];
  add({
    name: "network",
    tags: ["topology", "lan", "connection", "网络", "拓扑", "局域网", "连接"],
    categories: SYS,
    stroke: [...boxes.map(([x, y]) => P.rect(x, y, 6, 5.5, 1.5)), ...links],
    fill: (h) =>
      h.union(boxes.map(([x, y]) => h.rrect(x - 0.75, y - 0.75, 7.5, 7, 2.25)), links.map((p) => h.band(p, 2.5))),
    secondary: (h) => h.union(boxes.map(([x, y]) => h.rrect(x, y, 6, 5.5, 1.5))),
  });
}
{
  const corners = [[5, 5], [19, 5], [5, 19], [19, 19]];
  const spokes = corners.map(([x, y]) => {
    const dx = Math.sign(x - 12);
    const dy = Math.sign(y - 12);
    return P.line(12 + dx * 2.12, 12 + dy * 2.12, x - dx * 1.41, y - dy * 1.41);
  });
  add({
    name: "network-node",
    tags: ["node", "hub", "mesh", "peer", "节点", "网络节点", "枢纽"],
    categories: SYS,
    stroke: [P.circle(12, 12, 3), ...corners.map(([x, y]) => P.circle(x, y, 2)), ...spokes],
    fill: (h) =>
      h.union(h.disc(12, 12, 3.75), corners.map(([x, y]) => h.disc(x, y, 2.75)), spokes.map((p) => h.band(p, 2.5))),
    secondary: (h) => h.union(h.disc(12, 12, 3), corners.map(([x, y]) => h.disc(x, y, 2))),
  });
}

// ---------- gateway ----------
add({
  name: "gateway",
  tags: ["api gateway", "proxy", "ingress", "entry", "网关", "代理", "入口"],
  categories: SYS,
  stroke: [P.rect(8, 4.5, 8, 15, 2), P.line(2.5, 12, 8, 12), P.line(16, 12, 21.5, 12), P.poly([[18.5, 9], [21.5, 12], [18.5, 15]])],
  fill: (h) =>
    h.union(
      h.rrect(7.25, 3.75, 9.5, 16.5, 2.75),
      h.band(P.line(2, 12, 8, 12), 2.75),
      h.band(P.line(16, 12, 19, 12), 2.75),
      head(h, [[22.25, 12], [17, 6.75], [17, 17.25]]),
    ),
  secondary: (h) => h.rrect(8, 4.5, 8, 15, 2),
});

// ---------- router ----------
{
  const waves = ["M15.23 6.73a2.5 2.5 0 0 1 3.54 0", "M13.46 4.96a5 5 0 0 1 7.08 0"];
  add({
    name: "router",
    tags: ["wifi", "wireless", "modem", "access point", "路由器", "无线", "网络设备"],
    categories: HW,
    stroke: [P.rect(2.5, 13, 19, 7.5, 2), P.dot(6.5, 16.75), P.dot(9.5, 16.75), P.line(17, 13, 17, 10), ...waves.map(P.d)],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.75, 12.25, 20.5, 9, 2.75), h.disc(6.5, 16.75, 1.4), h.disc(9.5, 16.75, 1.4)),
        h.band(P.line(17, 13, 17, 10), 2.75),
        waves.map((d) => h.bandD(d, 2.75)),
      ),
    secondary: (h) => h.rrect(2.5, 13, 19, 7.5, 2),
  });
}

// ---------- dns (signpost) ----------
{
  const signA = [[5, 4.5], [17.5, 4.5], [20, 7.25], [17.5, 10], [5, 10]];
  const signB = [[19, 12.5], [6.5, 12.5], [4, 15.25], [6.5, 18], [19, 18]];
  const post = [P.line(12, 2.5, 12, 4.5), P.line(12, 10, 12, 12.5), P.line(12, 18, 12, 21.5)];
  add({
    name: "dns",
    tags: ["name server", "resolve", "routing", "域名解析", "DNS", "解析", "路由"],
    categories: SYS,
    stroke: [P.d(rpolyD(signA, 1)), P.d(rpolyD(signB, 1)), ...post],
    fill: (h) => h.union(grownPoly(h, signA, 1), grownPoly(h, signB, 1), h.band(P.line(12, 2.25, 12, 21.75), 2.75)),
    secondary: (h) => h.union(h.areaD(rpolyD(signA, 1)), h.areaD(rpolyD(signB, 1))),
  });
}

// ---------- domain (globe) ----------
{
  const meridians = ["M12 3c-2.5 2.5-3.75 5.5-3.75 9s1.25 6.5 3.75 9", "M12 3c2.5 2.5 3.75 5.5 3.75 9s-1.25 6.5-3.75 9"];
  add({
    name: "domain",
    tags: ["globe", "website", "internet", "url", "www", "域名", "网站", "互联网", "地球"],
    categories: SYS,
    stroke: [P.circle(12, 12, 9), ...meridians.map(P.d), P.line(3, 12, 21, 12)],
    fill: (h) => h.sub(h.disc(12, 12, 10), meridians.map((d) => h.bandD(d, 1.75)), h.band(P.line(1.5, 12, 22.5, 12), 1.75)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// ---------- host / virtual machine ----------
{
  const stand = [P.line(12, 16.5, 12, 20.5), P.line(8, 20.5, 16, 20.5)];
  const standFill = (h) => [h.band(P.line(12, 16, 12, 20.5), 2.75), h.band(P.line(7.5, 20.5, 16.5, 20.5), 2.75)];
  add({
    name: "host",
    tags: ["computer", "desktop", "machine", "monitor", "主机", "电脑", "终端设备", "显示器"],
    categories: HW,
    stroke: [P.rect(2.5, 3.5, 19, 13, 2), ...stand],
    fill: (h) => h.union(h.rrect(1.75, 2.75, 20.5, 14.5, 2.75), standFill(h)),
    secondary: (h) => h.rrect(2.5, 3.5, 19, 13, 2),
  });
  add({
    name: "virtual-machine",
    tags: ["vm", "virtualization", "instance", "ecs", "虚拟机", "虚拟化", "实例", "云主机"],
    categories: SYS,
    stroke: [P.rect(2.5, 3.5, 19, 13, 2), P.rect(7, 7, 10, 6, 1), ...stand],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 2.75, 20.5, 14.5, 2.75), h.band(P.rect(7, 7, 10, 6, 1), 1.75)), standFill(h)),
    secondary: (h) => h.rrect(7, 7, 10, 6, 1),
  });
}

// ---------- port (ethernet jack) ----------
{
  const jack = [[3.5, 8], [7.5, 8], [7.5, 5], [16.5, 5], [16.5, 8], [20.5, 8], [20.5, 19.5], [3.5, 19.5]];
  const pins = [8.5, 12, 15.5].map((x) => P.line(x, 12, x, 15.5));
  add({
    name: "port",
    tags: ["ethernet", "socket", "rj45", "interface", "端口", "网口", "接口"],
    categories: SYS,
    stroke: [P.d(rpolyD(jack, 1.25)), ...pins],
    fill: (h) => h.sub(grownPoly(h, jack, 1.25), pins.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.areaD(rpolyD(jack, 1.25)),
  });
}

// ---------- load balancer ----------
{
  const trunk = [P.line(12, 8, 12, 19.5), P.poly([[5, 19.5], [5, 12.5], [19, 12.5], [19, 19.5]])];
  const heads = [5, 12, 19].map((x) => P.poly([[x - 2, 17.5], [x, 19.5], [x + 2, 17.5]]));
  add({
    name: "load-balancer",
    tags: ["balancer", "distribute", "traffic", "slb", "负载均衡", "分流", "流量分发"],
    categories: SYS,
    stroke: [P.rect(8.5, 2.5, 7, 5.5, 1.5), ...trunk, ...heads],
    fill: (h) =>
      h.union(
        h.rrect(7.75, 1.75, 8.5, 7, 2.25),
        h.band(P.line(12, 8, 12, 17), 2.75),
        h.band(P.poly([[5, 17], [5, 12.5], [19, 12.5], [19, 17]]), 2.75),
        [5, 12, 19].map((x) => head(h, [[x, 21.25], [x - 2.75, 16.5], [x + 2.75, 16.5]], 0.75)),
      ),
    secondary: (h) => h.rrect(8.5, 2.5, 7, 5.5, 1.5),
  });
}

// ---------- cluster ----------
{
  const nodes = [[12, 7.25], [6.5, 16.75], [17.5, 16.75]];
  add({
    name: "cluster",
    tags: ["nodes", "group", "kubernetes", "集群", "节点组", "分布式"],
    categories: SYS,
    stroke: nodes.map(([x, y]) => P.circle(x, y, 3.5)),
    fill: (h) => h.union(nodes.map(([x, y]) => h.disc(x, y, 4.25))),
    secondary: (h) => h.union(nodes.map(([x, y]) => h.disc(x, y, 3.5))),
  });
}

// ---------- container (cube) / service (hexagon) ----------
{
  const hex = (start) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = ((start + i * 60) * Math.PI) / 180;
      return [12 + 9 * Math.cos(a), 12 + 9 * Math.sin(a)];
    });
  const cube = hex(-90);
  const yJoint = [P.poly([[4.6, 7.75], [12, 12], [19.4, 7.75]]), P.line(12, 12, 12, 20.5)];
  add({
    name: "container",
    tags: ["docker", "package", "box", "image", "容器", "镜像", "包"],
    categories: SYS,
    stroke: [P.d(rpolyD(cube, 1.25)), ...yJoint],
    fill: (h) =>
      h.sub(grownPoly(h, cube, 1.25), h.band(P.poly([[3, 6.85], [12, 12], [21, 6.85]]), 1.75), h.band(P.line(12, 12, 12, 23), 1.75)),
    secondary: (h) => h.areaD(rpolyD([cube[5], cube[0], cube[1], [12, 12]], 1)),
  });
  const nut = hex(0);
  add({
    name: "service",
    tags: ["microservice", "component", "module", "服务", "微服务", "组件", "模块"],
    categories: SYS,
    stroke: [P.d(rpolyD(nut, 1.25)), P.circle(12, 12, 3)],
    fill: (h) => h.sub(grownPoly(h, nut, 1.25), h.disc(12, 12, 3.25)),
    secondary: (h) => h.areaD(rpolyD(nut, 1.25)),
  });
}

// ---------- process (flow) ----------
{
  const flow = "M6.25 9.5v6.25a2 2 0 0 0 2 2h6.25";
  add({
    name: "process",
    tags: ["workflow", "flow", "pipeline", "task", "进程", "流程", "工作流"],
    categories: SYS,
    stroke: [P.rect(3, 3, 6.5, 6.5, 1.5), P.rect(14.5, 14.5, 6.5, 6.5, 1.5), P.d(flow)],
    fill: (h) => h.union(h.rrect(2.25, 2.25, 8, 8, 2.25), h.rrect(13.75, 13.75, 8, 8, 2.25), h.bandD(flow, 2.75)),
    secondary: (h) => h.union(h.rrect(3, 3, 6.5, 6.5, 1.5), h.rrect(14.5, 14.5, 6.5, 6.5, 1.5)),
  });
}

// ---------- daemon (background loop) ----------
{
  const prims = [
    P.d("M4.76 10.06A7.5 7.5 0 0 1 17.3 6.7"),
    P.poly([[14.3, 6.7], [17.3, 6.7], [17.3, 3.7]]),
    P.d("M19.24 13.94A7.5 7.5 0 0 1 6.7 17.3"),
    P.poly([[9.7, 17.3], [6.7, 17.3], [6.7, 20.3]]),
    P.dot(12, 12, 0.5),
  ];
  add({
    name: "daemon",
    tags: ["background", "service", "loop", "worker", "守护进程", "后台服务", "常驻"],
    categories: SYS,
    stroke: prims,
    fill: glyphFill(prims, 2.75),
    secondary: (h) => h.disc(12, 12, 7.5),
  });
}

// ---------- environment (braces) ----------
{
  const left = "M8 3.5H7a2 2 0 0 0-2 2V10a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4.5a2 2 0 0 0 2 2h1";
  const right = "M16 3.5h1a2 2 0 0 1 2 2V10a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4.5a2 2 0 0 1-2 2h-1";
  add({
    name: "environment",
    tags: ["env", "variables", "config", "stage", "环境", "环境变量", "部署环境"],
    categories: SYS,
    stroke: [P.d(left), P.d(right), P.dot(12, 12, 0.5)],
    fill: (h) => h.union(h.bandD(left, 2.75), h.bandD(right, 2.75), h.disc(12, 12, 2)),
    secondary: (h) => h.rrect(5, 3.5, 14, 17, 2),
  });
}

module.exports = defs;
