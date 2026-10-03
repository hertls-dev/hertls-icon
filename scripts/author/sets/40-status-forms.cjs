// Set 40: Status (状态) + Forms (表单).
const { P, rpolyD, withBadge, withSlash } = require("../lib.cjs");
const core = require("../icons.cjs");

const SYS = ["system"];
const base = (name) => core.find((d) => d.name === name);
const glyphFill = (prims, w = 3) => (h) => h.union(prims.map((p) => h.band(p, w)));

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};

// ---------- status: circle family ----------
const circleStatus = (name, tags, prims, knock) =>
  add({
    name,
    tags,
    stroke: [P.circle(12, 12, 9), ...prims],
    fill: (h) => h.sub(h.disc(12, 12, 10), knock(h)),
    secondary: (h) => h.disc(12, 12, 9),
  });

circleStatus(
  "pending",
  ["waiting", "queued", "in progress", "待处理", "等待中", "排队"],
  [P.dot(7.75, 12, 0.5), P.dot(12, 12, 0.5), P.dot(16.25, 12, 0.5)],
  (h) => [h.disc(7.75, 12, 1.4), h.disc(12, 12, 1.4), h.disc(16.25, 12, 1.4)],
);
{
  const play = rpolyD([[10, 8.25], [16.25, 12], [10, 15.75]], 1);
  circleStatus(
    "running",
    ["play", "in progress", "started", "运行中", "执行中", "启动"],
    [P.d(play)],
    (h) => [h.scaled(h.areaD(play), 1.15, h.pt(12, 12))],
  );
}
circleStatus(
  "paused",
  ["pause", "suspended", "hold", "已暂停", "暂停", "挂起"],
  [P.line(10, 9, 10, 15), P.line(14, 9, 14, 15)],
  (h) => [h.band(P.line(10, 8.75, 10, 15.25), 2.25), h.band(P.line(14, 8.75, 14, 15.25), 2.25)],
);
circleStatus(
  "stopped",
  ["stop", "halted", "terminated", "已停止", "停止", "终止"],
  [P.rect(9, 9, 6, 6, 1)],
  (h) => [h.rrect(8.75, 8.75, 6.5, 6.5, 1.25)],
);
add({
  name: "blocked",
  tags: ["ban", "forbidden", "not allowed", "禁止", "已屏蔽", "封禁"],
  stroke: [P.circle(12, 12, 9), P.line(5.64, 5.64, 18.36, 18.36)],
  fill: (h) => h.sub(h.disc(12, 12, 10), h.sub(h.disc(12, 12, 6.75), h.band(P.line(4, 4, 20, 20), 2.75))),
  secondary: (h) => h.disc(12, 12, 9),
});
circleStatus(
  "restricted",
  ["no entry", "limited", "access denied", "受限", "限制访问", "禁行"],
  [P.line(7.5, 12, 16.5, 12)],
  (h) => [h.band(P.line(7.25, 12, 16.75, 12), 2.5)],
);
{
  // Dormant: dashed ring.
  const dashes = Array.from({ length: 8 }, (_, i) => {
    const pp = (deg) => {
      const a = ((deg - 90) * Math.PI) / 180;
      return `${(12 + 9 * Math.cos(a)).toFixed(3)} ${(12 + 9 * Math.sin(a)).toFixed(3)}`;
    };
    return P.d(`M${pp(i * 45 - 10)}A9 9 0 0 1 ${pp(i * 45 + 10)}`);
  });
  add({
    name: "inactive",
    tags: ["dormant", "idle", "unavailable", "未激活", "闲置", "不可用"],
    stroke: dashes,
    fill: (h) => h.union(dashes.map((p) => h.band(p, 3))),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// ---------- status: square family ----------
for (const [name, tags, prims, knock] of [
  [
    "success-square",
    ["success", "passed", "approved", "成功", "通过", "已完成"],
    [P.poly([[8, 12.25], [10.75, 15], [16, 9.5]])],
    (h) => [h.band(P.poly([[8, 12.25], [10.75, 15], [16, 9.5]]), 2.25)],
  ],
  [
    "error-square",
    ["error", "failed", "rejected", "错误", "失败", "驳回"],
    [P.line(9, 9, 15, 15), P.line(15, 9, 9, 15)],
    (h) => [h.band(P.line(9, 9, 15, 15), 2.25), h.band(P.line(15, 9, 9, 15), 2.25)],
  ],
]) {
  add({
    name,
    tags,
    stroke: [P.rect(3, 3, 18, 18, 4), ...prims],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 4.5), knock(h)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 4),
  });
}

// ---------- status: misc ----------
{
  const spokes = Array.from({ length: 8 }, (_, i) => {
    const a = (i * 45 * Math.PI) / 180;
    return P.line(12 + 5 * Math.sin(a), 12 - 5 * Math.cos(a), 12 + 9.5 * Math.sin(a), 12 - 9.5 * Math.cos(a));
  });
  add({
    name: "loading",
    tags: ["loader", "spinner", "processing", "加载中", "加载", "处理中"],
    stroke: spokes,
    fill: glyphFill(spokes, 3),
    secondary: (h) => h.disc(12, 12, 5),
  });
}
{
  const glassTop = "M7.5 3v2.75c0 2.3 1.6 4.1 4.5 6.25 2.9-2.15 4.5-3.95 4.5-6.25V3";
  const glassBot = "M7.5 21v-2.75c0-2.3 1.6-4.1 4.5-6.25 2.9 2.15 4.5 3.95 4.5 6.25V21";
  const caps = [P.line(5.5, 3, 18.5, 3), P.line(5.5, 21, 18.5, 21)];
  add({
    name: "waiting",
    tags: ["hourglass", "wait", "timeout", "等待", "沙漏", "耗时"],
    stroke: [...caps, P.d(glassTop), P.d(glassBot)],
    fill: (h) =>
      h.union(
        h.areaD(`${glassTop}Z`),
        h.areaD(`${glassBot}Z`),
        h.band(P.d(glassTop), 2.5),
        h.band(P.d(glassBot), 2.5),
        caps.map((p) => h.band(p, 2.75)),
      ),
    secondary: (h) => h.union(h.areaD(`${glassTop}Z`), h.areaD(`${glassBot}Z`)),
  });
}
add({
  name: "active",
  tags: ["activity", "live", "pulse", "活跃", "激活", "运行"],
  stroke: [P.poly([[2.5, 12], [6.5, 12], [9.25, 5], [14.75, 19], [17.5, 12], [21.5, 12]])],
  fill: glyphFill([P.poly([[2.5, 12], [6.5, 12], [9.25, 5], [14.75, 19], [17.5, 12], [21.5, 12]])], 3),
  secondary: (h) => h.union(h.areaD("M6.5 12L9.25 5L12 12Z"), h.areaD("M12 12L14.75 19L17.5 12Z")),
});

// online / offline: signal arcs
{
  const arc = (r) => {
    const s = r * Math.SQRT1_2;
    return P.d(`M${(12 - s).toFixed(3)} ${(19 - s).toFixed(3)}A${r} ${r} 0 0 1 ${(12 + s).toFixed(3)} ${(19 - s).toFixed(3)}`);
  };
  const arcs = [arc(4.5), arc(9), arc(13.5)];
  const s = 13.5 * Math.SQRT1_2;
  const sector = `M12 19L${(12 - s).toFixed(3)} ${(19 - s).toFixed(3)}A13.5 13.5 0 0 1 ${(12 + s).toFixed(3)} ${(19 - s).toFixed(3)}Z`;
  const online = add({
    name: "online",
    tags: ["wifi", "connected", "signal", "在线", "联网", "信号"],
    stroke: [...arcs, P.dot(12, 19, 0.5)],
    fill: (h) => h.union(arcs.map((p) => h.band(p, 3)), h.disc(12, 19, 1.9)),
    secondary: (h) => h.areaD(sector),
  });
  add(withSlash(online, { name: "offline", tags: ["no signal", "disconnected", "wifi off", "离线", "断网", "无信号"] }));
}

// connected / disconnected: plug
{
  const body = "M6 7.5h12v3.5a6 6 0 0 1-12 0Z";
  const plug = add({
    name: "connected",
    tags: ["plug", "connection", "linked", "已连接", "连接", "插头"],
    stroke: [P.line(9, 3, 9, 7.5), P.line(15, 3, 15, 7.5), P.d(body), P.line(12, 17, 12, 21.5)],
    fill: (h) =>
      h.union(
        h.areaD("M5.25 6.75h13.5v4.25a6.75 6.75 0 0 1-13.5 0Z"),
        h.band(P.line(9, 2.75, 9, 7), 2.75),
        h.band(P.line(15, 2.75, 15, 7), 2.75),
        h.band(P.line(12, 16, 12, 21.75), 2.75),
      ),
    secondary: (h) => h.areaD(body),
  });
  add(withSlash(plug, { name: "disconnected", tags: ["unplug", "disconnect", "broken link", "已断开", "断开连接", "拔出"] }));
}

// healthy / unhealthy: heart
{
  const heart = "M12 20.5S3.5 15.6 3.5 9.5A4.5 4.5 0 0 1 12 7.4a4.5 4.5 0 0 1 8.5 2.1c0 6.1-8.5 11-8.5 11Z";
  const pulse = P.poly([[3.75, 12.5], [8, 12.5], [9.75, 9.75], [12.75, 15.25], [14.5, 12.5], [20.25, 12.5]]);
  const crack = P.poly([[12, 7.5], [10.25, 11], [13.5, 13.5], [11.75, 17]]);
  add({
    name: "healthy",
    tags: ["health", "heartbeat", "health check", "健康", "心跳", "健康检查"],
    stroke: [P.d(heart), pulse],
    fill: (h) => h.sub(h.scaled(h.areaD(heart), 1.08), h.band(pulse, 1.75)),
    secondary: (h) => h.areaD(heart),
  });
  add({
    name: "unhealthy",
    tags: ["broken", "degraded", "health fail", "不健康", "异常", "故障"],
    stroke: [P.d(heart), crack],
    fill: (h) => h.sub(h.scaled(h.areaD(heart), 1.08), h.band(P.poly([[12, 5], [10.25, 11], [13.5, 13.5], [11.75, 17.25]]), 1.75)),
    secondary: (h) => h.areaD(heart),
  });
}

// lifecycle (file / calendar / clock badges)
add(withBadge(base("calendar"), "clock", { name: "upcoming", tags: ["scheduled", "soon", "future", "即将开始", "计划中", "预定"] }));
add(withBadge(base("calendar"), "x", { name: "expired", tags: ["expiry", "ended", "invalid date", "已过期", "过期", "失效"] }));
add(withBadge(base("clock"), "alert", { name: "overdue", tags: ["late", "past due", "delayed", "逾期", "超时", "延期"] }));

// deprecated: sunset
{
  const sun = "M6.5 19a5.5 5.5 0 0 1 11 0";
  const prims = [P.line(3, 19, 21, 19), P.d(sun), P.line(12, 3, 12, 9.5), P.poly([[9, 6.5], [12, 9.5], [15, 6.5]])];
  add({
    name: "deprecated",
    tags: ["sunset", "obsolete", "legacy", "已废弃", "弃用", "下线"],
    stroke: prims,
    fill: (h) =>
      h.union(
        h.areaD("M5.75 19a6.25 6.25 0 0 1 12.5 0Z"),
        h.band(P.line(3, 19, 21, 19), 2.75),
        h.band(P.line(12, 2.75, 12, 9.5), 2.75),
        h.band(P.poly([[8.75, 6.25], [12, 9.5], [15.25, 6.25]]), 2.75),
      ),
    secondary: (h) => h.areaD(`${sun}Z`),
  });
}

// badges: new / hot / beta
{
  const sparkle = (cx, cy, R) => {
    const k = R * 0.18;
    return `M${cx} ${cy - R}Q${cx + k} ${cy - k} ${cx + R} ${cy}Q${cx + k} ${cy + k} ${cx} ${cy + R}Q${cx - k} ${cy + k} ${cx - R} ${cy}Q${cx - k} ${cy - k} ${cx} ${cy - R}Z`;
  };
  const big = sparkle(10, 13, 8);
  const small = sparkle(18, 6, 3.5);
  add({
    name: "new",
    tags: ["sparkle", "fresh", "new feature", "新", "新功能", "上新"],
    stroke: [P.d(big), P.d(small)],
    fill: (h) => h.union(h.scaled(h.areaD(big), 1.12, h.pt(10, 13)), h.scaled(h.areaD(small), 1.2, h.pt(18, 6))),
    secondary: (h) => h.areaD(big),
  });
}
{
  const flame =
    "M12 21.5c-3.6 0-6.5-2.7-6.5-6.5 0-2.6 1.3-4.6 2.9-6.2.2 1.6.9 2.7 2.1 3.2-.2-3.6 1.2-6.6 3.9-8.5.5 3 4.1 5.2 4.1 10.2 0 4.6-2.9 7.8-6.5 7.8Z";
  add({
    name: "hot",
    tags: ["flame", "trending", "popular", "热门", "火爆", "热点"],
    stroke: [P.d(flame)],
    fill: (h) => h.scaled(h.areaD(flame), 1.08, h.pt(12, 13)),
    secondary: (h) => h.areaD(flame),
  });
}
{
  const flask = "M10 3v5.5L4.8 17.6A2.3 2.3 0 0 0 6.8 21h10.4a2.3 2.3 0 0 0 2-3.4L14 8.5V3";
  add({
    name: "beta",
    tags: ["flask", "experimental", "lab", "测试版", "实验", "内测"],
    stroke: [P.line(8.5, 3, 15.5, 3), P.d(flask), P.line(6.75, 15, 17.25, 15)],
    fill: (h) =>
      h.union(
        h.sub(h.scaled(h.areaD(`${flask}Z`), 1.08, h.pt(12, 13)), h.band(P.line(2, 14.5, 22, 14.5), 1.5)),
        h.band(P.line(8.25, 3, 15.75, 3), 2.75),
      ),
    secondary: (h) => h.areaD("M6.75 15h10.5l1.95 2.6a2.3 2.3 0 0 1-2 3.4H6.8a2.3 2.3 0 0 1-2-3.4Z"),
  });
}

// ---------- forms ----------
{
  const page = P.rect(4, 2.5, 16, 19, 2.5);
  const form = add({
    name: "form",
    tags: ["fields", "survey", "application", "表单", "填写", "问卷"],
    stroke: [page, P.line(8, 6.5, 12.5, 6.5), P.rect(8, 10, 8, 3.5, 1), P.line(8, 17.5, 16, 17.5)],
    fill: (h) =>
      h.sub(
        h.rrect(3.25, 1.75, 17.5, 20.5, 3),
        h.band(P.line(8, 6.5, 12.5, 6.5), 1.75),
        h.rrect(7.25, 9.25, 9.5, 5, 1.5),
        h.band(P.line(8, 17.5, 16, 17.5), 1.75),
      ),
    secondary: (h) => h.rrect(4, 2.5, 16, 19, 2.5),
  });
  // Badged variants: content kept clear of the badge zone so nothing is chopped.
  const formB = {
    ...form,
    stroke: [page, P.line(8, 6.5, 12.5, 6.5), P.rect(8, 10, 5.5, 3.25, 1), P.line(8, 17, 11, 17)],
    fill: (h) =>
      h.sub(
        h.rrect(3.25, 1.75, 17.5, 20.5, 3),
        h.band(P.line(8, 6.5, 12.5, 6.5), 1.75),
        h.rrect(7.25, 9.25, 7, 4.75, 1.5),
        h.band(P.line(8, 17, 11, 17), 1.75),
      ),
  };
  add(withBadge(formB, "x", { name: "form-error", tags: ["invalid", "form failed", "表单错误", "校验失败", "填写错误"] }));
  add(withBadge(formB, "check", { name: "form-success", tags: ["valid", "submitted", "表单成功", "校验通过", "提交成功"] }));
}

// field-shaped controls share one box
const FIELD = { x: 2.5, y: 6.5, w: 19, h: 11, r: 3 };
const field = P.rect(FIELD.x, FIELD.y, FIELD.w, FIELD.h, FIELD.r);
const fieldFill = (h) => h.rrect(FIELD.x - 0.75, FIELD.y - 0.75, FIELD.w + 1.5, FIELD.h + 1.5, FIELD.r + 0.75);
const fieldArea = (h) => h.rrect(FIELD.x, FIELD.y, FIELD.w, FIELD.h, FIELD.r);

const input = add({
  name: "input",
  tags: ["text field", "text box", "cursor", "输入框", "文本框", "输入"],
  stroke: [field, P.line(7, 9.5, 7, 14.5)],
  fill: (h) => h.sub(fieldFill(h), h.band(P.line(7, 9.5, 7, 14.5), 1.75)),
  secondary: fieldArea,
});
add(withSlash(input, { name: "hidden-field", tags: ["hidden input", "invisible field", "隐藏字段", "隐藏域", "不可见"] }));
{
  const dots = [P.dot(7.5, 12, 0.6), P.dot(12, 12, 0.6), P.dot(16.5, 12, 0.6)];
  add({
    name: "password-field",
    tags: ["password", "secret", "masked input", "密码框", "密码", "隐私输入"],
    stroke: [field, ...dots],
    fill: (h) => h.sub(fieldFill(h), h.disc(7.5, 12, 1.5), h.disc(12, 12, 1.5), h.disc(16.5, 12, 1.5)),
    secondary: fieldArea,
  });
}
{
  const chev = P.poly([[14.5, 10.75], [16.5, 12.75], [18.5, 10.75]]);
  add({
    name: "dropdown",
    tags: ["select", "picker", "combobox", "下拉框", "下拉选择", "选择器"],
    stroke: [field, P.line(6.5, 12, 10.5, 12), chev],
    fill: (h) => h.sub(fieldFill(h), h.band(P.line(6.5, 12, 10.5, 12), 1.75), h.band(chev, 1.75)),
    secondary: fieldArea,
  });
}
{
  const wave = "M6 12.75c1-2.2 2-2.2 3 0s2 2.2 3 0 2-2.2 3 0 2 2.2 3 0";
  add({
    name: "captcha",
    tags: ["verification code", "human check", "anti-bot", "验证码", "人机验证", "图形验证"],
    stroke: [field, P.d(wave)],
    fill: (h) => h.sub(fieldFill(h), h.bandD(wave, 1.75)),
    secondary: fieldArea,
  });
}
{
  const grip = [P.line(17.75, 13.5, 13.5, 17.75), P.line(18.25, 17, 17, 18.25)];
  const lines = [P.line(7, 8, 17, 8), P.line(7, 11.5, 12, 11.5)];
  add({
    name: "textarea",
    tags: ["multiline", "text area", "paragraph", "多行文本", "文本域", "备注"],
    stroke: [P.rect(3, 3.5, 18, 17, 3), ...lines, ...grip],
    fill: (h) => h.sub(h.rrect(2.25, 2.75, 19.5, 18.5, 3.75), [...lines, ...grip].map((p) => h.band(p, 1.75))),
    secondary: (h) => h.rrect(3, 3.5, 18, 17, 3),
  });
}

// checkbox / radio
{
  const box = P.rect(4, 4, 16, 16, 3);
  const tick = P.poly([[8.25, 12.25], [10.75, 14.75], [15.75, 9.5]]);
  add({
    name: "checkbox",
    tags: ["unchecked", "check box", "tick box", "复选框", "多选", "未勾选"],
    stroke: [box],
    fill: (h) => h.sub(h.rrect(3.25, 3.25, 17.5, 17.5, 3.75), h.rrect(6.5, 6.5, 11, 11, 1)),
    secondary: (h) => h.rrect(4, 4, 16, 16, 3),
  });
  add({
    name: "checkbox-checked",
    tags: ["checked", "ticked", "selected", "已勾选", "选中", "复选框"],
    stroke: [box, tick],
    fill: (h) => h.sub(h.rrect(3.25, 3.25, 17.5, 17.5, 3.75), h.band(tick, 2.25)),
    secondary: (h) => h.rrect(4, 4, 16, 16, 3),
  });
  add({
    name: "radio",
    tags: ["radio button", "option", "single choice", "单选框", "单选", "未选中"],
    stroke: [P.circle(12, 12, 8.5)],
    fill: (h) => h.sub(h.disc(12, 12, 9.25), h.disc(12, 12, 5.75)),
    secondary: (h) => h.disc(12, 12, 8.5),
  });
  add({
    name: "radio-selected",
    tags: ["radio checked", "selected option", "chosen", "单选已选", "已选中", "选中"],
    stroke: [P.circle(12, 12, 8.5), P.circle(12, 12, 2.25), P.circle(12, 12, 1.25), P.dot(12, 12, 0.5)],
    fill: (h) => h.union(h.sub(h.disc(12, 12, 9.25), h.disc(12, 12, 6.75)), h.disc(12, 12, 4)),
    secondary: (h) => h.disc(12, 12, 8.5),
  });
}

// switch on / off
for (const [name, tags, kx] of [
  ["switch-on", ["toggle on", "enabled", "on", "开关开", "开启", "启用"], 16],
  ["switch-off", ["toggle off", "disabled", "off", "开关关", "关闭", "停用"], 8],
]) {
  add({
    name,
    tags,
    stroke: [P.rect(2, 6, 20, 12, 6), P.circle(kx, 12, 2.75)],
    fill: (h) => h.union(h.sub(h.rrect(1.25, 5.25, 21.5, 13.5, 6.75), h.disc(kx, 12, 4.25)), h.disc(kx, 12, 2.5)),
    secondary: (h) => h.rrect(2, 6, 20, 12, 6),
  });
}

// slider / range
{
  const slider = [P.line(2.5, 12, 11, 12), P.circle(14, 12, 3), P.line(17, 12, 21.5, 12)];
  add({
    name: "slider",
    tags: ["range slider", "volume", "adjust", "滑块", "滑动条", "调节"],
    stroke: slider,
    fill: (h) => h.union(h.band(P.line(2.5, 12, 21.5, 12), 3), h.disc(14, 12, 4.25)),
    secondary: (h) => h.disc(14, 12, 3),
  });
  const range = [
    P.line(2.5, 12, 5, 12),
    P.circle(7.5, 12, 2.5),
    P.line(10, 12, 14, 12),
    P.circle(16.5, 12, 2.5),
    P.line(19, 12, 21.5, 12),
  ];
  add({
    name: "range",
    tags: ["range slider", "min max", "interval", "范围", "区间", "双滑块"],
    stroke: range,
    fill: (h) => h.union(h.band(P.line(2.5, 12, 21.5, 12), 3), h.disc(7.5, 12, 3.75), h.disc(16.5, 12, 3.75)),
    secondary: (h) => h.union(h.disc(7.5, 12, 2.5), h.disc(16.5, 12, 2.5)),
  });
}

// date / time pickers
{
  const cal = base("calendar");
  const days = [];
  for (const y of [14, 17.5]) for (const x of [8, 12, 16]) days.push([x, y]);
  add({
    name: "date-picker",
    tags: ["date", "choose date", "calendar picker", "日期选择", "选择日期", "日期"],
    stroke: [...cal.stroke, ...days.map(([x, y]) => P.dot(x, y, 0.4))],
    fill: (h) => h.sub(cal.fill(h), days.map(([x, y]) => h.disc(x, y, 1.25))),
    secondary: cal.secondary,
  });
  const ticks = [[12, 5.5], [18.5, 12], [12, 18.5], [5.5, 12]];
  const hands = P.poly([[12, 8.75], [12, 12], [14.5, 13.5]]);
  add({
    name: "time-picker",
    tags: ["time", "choose time", "clock picker", "时间选择", "选择时间", "时间"],
    stroke: [P.circle(12, 12, 9), hands, ...ticks.map(([x, y]) => P.dot(x, y, 0.4))],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.band(hands, 2), ticks.map(([x, y]) => h.disc(x, y, 1.2))),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// upload field: drop zone with arrow
{
  const arrow = [P.line(12, 16, 12, 8.5), P.poly([[8.75, 11.75], [12, 8.5], [15.25, 11.75]])];
  add({
    name: "upload-field",
    tags: ["file input", "drop zone", "attachment", "上传框", "文件上传", "拖拽上传"],
    stroke: [P.rect(3, 3.5, 18, 17, 3), ...arrow],
    fill: (h) => h.sub(h.rrect(2.25, 2.75, 19.5, 18.5, 3.75), arrow.map((p) => h.band(p, 2))),
    secondary: (h) => h.rrect(3, 3.5, 18, 17, 3),
  });
}

// required / optional / validation
{
  const star = [P.line(12, 4.5, 12, 19.5), P.line(5.5, 8.25, 18.5, 15.75), P.line(18.5, 8.25, 5.5, 15.75)];
  add({
    name: "required",
    tags: ["asterisk", "mandatory", "must fill", "必填", "必选", "星号"],
    stroke: star,
    fill: glyphFill(star, 3.25),
    secondary: (h) => h.disc(12, 12, 9),
  });
}
{
  const prims = [
    P.d("M3.5 7.5v-1a3 3 0 0 1 3-3h1"),
    P.line(10.75, 3.5, 13.25, 3.5),
    P.d("M16.5 3.5h1a3 3 0 0 1 3 3v1"),
    P.line(20.5, 10.75, 20.5, 13.25),
    P.d("M20.5 16.5v1a3 3 0 0 1-3 3h-1"),
    P.line(13.25, 20.5, 10.75, 20.5),
    P.d("M7.5 20.5h-1a3 3 0 0 1-3-3v-1"),
    P.line(3.5, 13.25, 3.5, 10.75),
  ];
  add({
    name: "optional",
    tags: ["not required", "dashed", "skippable", "选填", "可选", "非必填"],
    stroke: prims,
    fill: glyphFill(prims, 3),
    secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 3),
  });
}
{
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 9.75 : 7.9;
    const a = ((-90 + i * 22.5) * Math.PI) / 180;
    pts.push([12 + r * Math.cos(a), 12 + r * Math.sin(a)]);
  }
  const seal = rpolyD(pts, 1.1);
  const tick = P.poly([[8.5, 12.25], [11, 14.75], [15.5, 9.75]]);
  add({
    name: "validation",
    tags: ["verified", "validate", "rule check", "校验", "验证", "认证"],
    stroke: [P.d(seal), tick],
    fill: (h) => h.sub(h.scaled(h.areaD(seal), 1.08), h.band(tick, 2.25)),
    secondary: (h) => h.areaD(seal),
  });
}

module.exports = {
  defs,
  aliases: {
    "check-circle": ["success", "success-circle", "completed", "normal", "available"],
    "x-circle": ["error", "error-circle", "failed", "cancelled"],
    "alert-triangle": ["warning", "warning-triangle"],
    "alert-circle": ["abnormal"],
    info: ["info-circle"],
    "help-circle": ["question", "help"],
    loading: ["spinner", "processing"],
    blocked: ["prohibited", "unavailable"],
    "switch-on": ["switch", "enabled"],
    "switch-off": ["disabled"],
    // Same pictures as the file badges, so the status names are synonyms of those icons.
    "file-edit": ["draft"],
    "file-check": ["published"],
    "file-remove": ["unpublished"],
  },
};
