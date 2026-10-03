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

// ---------- log-out ----------
{
  const door = "M9.5 20.5h-3A2.5 2.5 0 0 1 4 18V6a2.5 2.5 0 0 1 2.5-2.5h3";
  add({
    name: "log-out",
    tags: ["sign out", "exit", "leave", "退出", "登出", "注销"],
    categories: SYS,
    stroke: [P.d(door), P.line(10, 12, 20.5, 12), P.poly([[16.5, 8], [20.5, 12], [16.5, 16]])],
    fill: (h) =>
      h.union(h.band(P.d(door), 3), h.band(P.line(9.5, 12, 16, 12), 3), head(h, [[21.5, 12], [15, 5.75], [15, 18.25]])),
    secondary: (h) => h.areaD(`${door}Z`),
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

module.exports = defs;
