// Set 128: Home — Scenes & Automation, Home Controls, Device States, Environment, Home Safety,
// Health & Care at Home, Sleep, Household Tasks (home-icon-library §41–§48).
// Triggers, states and task kinds are badge-zone variants of one base; synonyms are aliases.
const kit = require("../home-kit.cjs")();
const { P, mk, rp, T, ell, tfAll, primD, head, look, badge, slash, alias, defs, aliases } = kit;

/** A base drawing that only exists to be badged (not published itself). */
const base = (...a) => {
  const d = mk(...a);
  defs.pop();
  return d;
};

// ---------- badge-zone glyphs, drawn around (18, 18) ----------
const G = {
  bolt: [P.poly([[18.75, 14], [15.5, 18.75], [18, 18.75], [17.25, 22], [20.5, 17.25], [18, 17.25]], true)],
  moon: [P.d("M20.75 19.5a3.75 3.75 0 1 1-4-5.25 3 3 0 0 0 4 5.25Z")],
  cloud: [P.d("M15.75 21h4.75a1.75 1.75 0 0 0 .25-3.5 2.75 2.75 0 0 0-5.25-.5 2 2 0 0 0 .25 4Z")],
  flame: [P.d("M18 14.25c1.75 1.9 3 3.4 3 5a3 3 0 0 1-6 0c0-1 .5-2 1.25-2.75.25 1 .75 1.5 1.25 1.5-.25-1.4.1-2.6.5-3.75Z")],
  // A hammer reads more clearly than a wrench at badge size.
  wrench: [P.line(15, 21.5, 18.25, 18.25), T(primD(P.rect(16.5, 14.25, 5.5, 2.5, 0.75)), { r: 45, at: [19.25, 15.5] })],
  refresh: [
    P.d("M15 18a3 3 0 0 1 5.4-1.8"),
    P.poly([[20.75, 14.25], [20.75, 16.5], [18.5, 16.5]]),
    P.d("M21 18a3 3 0 0 1-5.4 1.8"),
    P.poly([[15.25, 21.75], [15.25, 19.5], [17.5, 19.5]]),
  ],
  down: [P.line(18, 14.25, 18, 19.25), P.poly([[15.75, 17], [18, 19.25], [20.25, 17]]), P.line(15, 21.5, 21, 21.5)],
  house: [P.poly([[14.5, 18], [18, 14.75], [21.5, 18]]), P.poly([[15.75, 17], [15.75, 21.5], [20.25, 21.5], [20.25, 17]])],
  repeat: [
    P.d("M14.75 18v-.5a2 2 0 0 1 2-2h4.25"),
    P.poly([[19.5, 14], [21, 15.5], [19.5, 17]]),
    P.d("M21.25 18v.5a2 2 0 0 1-2 2H15"),
    P.poly([[16.5, 19], [15, 20.5], [16.5, 22]]),
  ],
  cart: [P.poly([[14.25, 14.75], [15.5, 14.75], [16.5, 19.25], [20.5, 19.25], [21.5, 16.25], [16, 16.25]]), P.dot(17, 21.5, 0.5), P.dot(20, 21.5, 0.5)],
  pot: [P.d("M15 17.25h6v2.25a1.75 1.75 0 0 1-1.75 1.75h-2.5A1.75 1.75 0 0 1 15 19.5Z"), P.line(14, 17.25, 22, 17.25), P.line(18, 14.25, 18, 15.25)],
  broom: [P.line(21, 14, 18.5, 17.5), P.poly([[16.25, 17.5], [20, 18.25], [19, 21.75], [15, 20.75]], true)],
  shirt: [rp([[16.5, 14.5], [19.5, 14.5], [21.5, 16], [20.5, 17.75], [19.75, 17.25], [19.75, 21.5], [16.25, 21.5], [16.25, 17.25], [15.5, 17.75], [14.5, 16]], 0.4)],
  drop: [P.d("M18 14.25c1.5 1.9 2.75 3.4 2.75 4.75a2.75 2.75 0 0 1-5.5 0c0-1.35 1.25-2.85 2.75-4.75Z")],
  paw: [P.circle(18, 19.75, 1.75), P.dot(15.5, 16.75, 0.6), P.dot(18, 15.25, 0.6), P.dot(20.5, 16.75, 0.6)],
  trash: [P.line(14.75, 15.75, 21.25, 15.75), P.line(17, 14.25, 19, 14.25), P.d("M15.75 15.75l.5 5.75h3.5l.5-5.75")],
  user: [P.circle(18, 16, 1.75), P.d("M14.75 21.75a3.25 3.25 0 0 1 6.5 0")],
  users: [P.circle(16.25, 16.5, 1.25), P.circle(20, 16.5, 1.25), P.d("M14.25 21.25a2 2 0 0 1 4 0"), P.d("M18 21.25a2 2 0 0 1 4 0")],
  wifi: [P.d("M14.75 17.25a4.5 4.5 0 0 1 6.5 0"), P.d("M16.25 19.25a2.25 2.25 0 0 1 3.5 0"), P.dot(18, 21.25, 0.5)],
  updown: [P.poly([[15.5, 16.75], [18, 14.25], [20.5, 16.75]]), P.poly([[15.5, 19.25], [18, 21.75], [20.5, 19.25]])],
};

// =====================================================================
// §41 Scenes & Automation
// =====================================================================
const scene = look("scene");
const automation = look("automation");
badge(scene, "edit", { name: "scene-edit", tags: ["scene edit", "edit scene", "modify scene", "编辑场景", "场景编辑", "修改场景"] });
badge(scene, "x", { name: "scene-delete", tags: ["scene delete", "delete scene", "remove scene", "删除场景", "场景删除", "移除场景"] });
badge(scene, "star", { name: "favorite-scene", tags: ["favorite scene", "starred scene", "saved scene", "收藏场景", "常用场景", "星标场景"] });
badge(automation, "plus", { name: "automation-add", tags: ["automation add", "new automation", "create rule", "添加自动化", "新建自动化", "创建规则"] });
badge(automation, "edit", { name: "automation-edit", tags: ["automation edit", "edit rule", "modify automation", "编辑自动化", "自动化编辑", "修改规则"] });
alias("stopwatch", "timer-home");
alias("shortcut", "shortcut-home");
alias("sync", "synchronized", "sync-home");
{
  const top = P.line(6.5, 3, 17.5, 3);
  const bottom = P.line(6.5, 21, 17.5, 21);
  const glass = [P.d("M8 3v3.5l4 5.5-4 5.5V21"), P.d("M16 3v3.5L12 12l4 5.5V21")];
  const sand = rp([[9.25, 21], [12, 17.25], [14.75, 21]], 0.5);
  mk("countdown-home", ["countdown", "hourglass", "time left", "倒计时", "沙漏", "剩余时间"], [top, bottom, ...glass, sand], { solid: [sand] });
}
{
  const bolt = rp([[13.5, 2.5], [5.5, 13.5], [11.5, 13.5], [10.5, 21.5], [18.5, 10.5], [12.5, 10.5]], 0.75);
  mk("action-home", ["action", "run action", "execute", "动作", "执行动作", "触发动作"], [bolt], { solid: [bolt] });
}
{
  const cond = rp([[6.5, 2.5], [11, 7], [6.5, 11.5], [2, 7]], 0.75);
  const flow = P.poly([[11, 7], [17, 7], [17, 11.5]]);
  const tip = P.poly([[15, 9.75], [17, 11.75], [19, 9.75]]);
  const act = P.rect(12.5, 14, 9, 7.5, 1.75);
  mk("if-then", ["if then", "condition", "rule logic", "条件规则", "如果就", "条件执行"], [cond, flow, tip, act], { solid: [cond, act] });
}
const deviceGroup = (() => {
  const front = P.rect(3, 10, 11.5, 11.5, 2.5);
  const back = P.d("M7 10V8.5A2.5 2.5 0 0 1 9.5 6h8A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5H14.5");
  const rear = P.d("M11 6v-.5A2.5 2.5 0 0 1 13.5 3h5A2.5 2.5 0 0 1 21 5.5");
  const dot = P.circle(8.75, 15.75, 2);
  return mk("device-group", ["device group", "devices", "grouped devices", "设备分组", "设备组", "多设备"], [front, back, rear, dot], {
    solid: [front],
    knock: [dot],
  });
})();
badge(deviceGroup, "settings", { name: "group-control", tags: ["group control", "control all", "batch control", "分组控制", "群组控制", "批量控制"] });
{
  const a = P.rect(2.5, 2.5, 8, 8, 2);
  const b = P.rect(13.5, 13.5, 8, 8, 2);
  const links = [P.poly([[10.5, 6.5], [17.5, 6.5], [17.5, 13.5]]), P.poly([[6.5, 10.5], [6.5, 17.5], [13.5, 17.5]])];
  mk("linked-devices", ["linked devices", "paired devices", "device link", "联动设备", "设备联动", "关联设备"], [a, b, ...links], { solid: [a, b] });
}
{
  const finger = P.d(
    "M10 13.5V8.75a1.75 1.75 0 0 1 3.5 0V14l3.25.5a2 2 0 0 1 1.65 2.3l-.6 3.4a1.75 1.75 0 0 1-1.7 1.3H11.25a2 2 0 0 1-1.55-.75L7 17.5a1.4 1.4 0 0 1 2.1-1.85L10 16.75",
  );
  const ripples = [P.d("M8.25 8.5a3.5 3.5 0 0 1 7 0"), P.d("M5.75 8.5a6 6 0 0 1 12 0")];
  mk("one-tap", ["one tap", "single tap", "quick action", "一键", "一键操作", "一键执行"], [finger, ...ripples], {
    sep: [finger],
    sec: (h) => h.areaD("M10 13.5V8.75a1.75 1.75 0 0 1 3.5 0V14l3.25.5a2 2 0 0 1 1.65 2.3l-.6 3.4a1.75 1.75 0 0 1-1.7 1.3H11.25a2 2 0 0 1-1.55-.75L7 17.5a1.4 1.4 0 0 1 2.1-1.85L10 16.75Z"),
  });
}
badge(look("sunrise"), G.bolt, { name: "sunrise-trigger", tags: ["sunrise trigger", "at sunrise", "dawn automation", "日出触发", "日出时", "清晨自动化"] });
badge(look("sunset"), G.bolt, { name: "sunset-trigger", tags: ["sunset trigger", "at sunset", "dusk automation", "日落触发", "日落时", "傍晚自动化"] });
badge(look("user"), G.bolt, { name: "presence-trigger", tags: ["presence trigger", "arrive home", "occupancy", "在家触发", "人在触发", "到家触发"] });
badge(look("temperature"), G.bolt, { name: "temperature-trigger", tags: ["temperature trigger", "temperature rule", "too hot", "温度触发", "温度条件", "温控触发"] });
badge(look("humidity"), G.bolt, { name: "humidity-trigger", tags: ["humidity trigger", "humidity rule", "too humid", "湿度触发", "湿度条件", "湿度自动化"] });

// =====================================================================
// §42 Home Controls
// =====================================================================
const power = mk("turn-on", ["turn on", "power", "power on", "开启", "打开电源", "开机"], [P.d("M7.25 6.75a7.5 7.5 0 1 0 9.5 0"), P.line(12, 2.75, 12, 11)]);
slash(power, { name: "turn-off", tags: ["turn off", "power off", "shut down", "关闭", "关闭电源", "关机"] });
{
  const top = P.rect(3, 3.5, 18, 7, 3.5);
  const knobOn = P.circle(17.5, 7, 2);
  const bottom = P.rect(3, 13.5, 18, 7, 3.5);
  const knobOff = P.circle(6.5, 17, 2);
  mk("toggle", ["toggle", "switch state", "flip", "切换", "开关切换", "状态切换"], [top, knobOn, bottom, knobOff], {
    fill: (h) => h.union(h.sub(h.rrect(1.75, 2.25, 20.5, 9.5, 4.75), h.disc(17.5, 7, 3)), h.disc(17.5, 7, 2), kit.bands(h, [bottom]), h.disc(6.5, 17, 3)),
    sec: (h) => h.rrect(3, 3.5, 18, 7, 3.5),
  });
}
alias("switch-on", "on");
alias("switch-off", "off");
{
  const up = [P.poly([[5.5, 12.5], [12, 6], [18.5, 12.5]]), P.poly([[5.5, 18.5], [12, 12], [18.5, 18.5]])];
  mk("increase", ["increase", "raise", "step up", "增加", "调高", "升高"], up);
  const down = [P.poly([[5.5, 11.5], [12, 18], [18.5, 11.5]]), P.poly([[5.5, 5.5], [12, 12], [18.5, 5.5]])];
  mk("decrease", ["decrease", "lower", "step down", "减少", "调低", "降低"], down);
}
{
  const mid = P.line(12, 3, 12, 21);
  const left = [P.line(9.25, 12, 2.75, 12), P.poly([[5.25, 9.5], [2.75, 12], [5.25, 14.5]])];
  const right = [P.line(14.75, 12, 21.25, 12), P.poly([[18.75, 9.5], [21.25, 12], [18.75, 14.5]])];
  mk("open", ["open", "open up", "part", "打开", "开启", "展开"], [mid, ...left, ...right]);
}
alias("play-circle", "start");
{
  const dial = P.circle(12, 12, 8.75);
  const pointer = P.line(12, 12, 15.25, 8.75);
  const hub = P.circle(12, 12, 1.5);
  const marks = [P.dot(7.25, 15.5, 0.6), P.dot(12, 17.5, 0.6), P.dot(16.75, 15.5, 0.6)];
  mk("mode", ["mode", "mode select", "dial", "模式", "模式选择", "旋钮"], [dial, pointer, hub, ...marks], {
    solid: [hub],
    sec: (h) => h.disc(12, 12, 8.75),
  });
}
{
  const arc = P.d("M19.75 12a7.75 7.75 0 1 1-2.3-5.5");
  const tip = P.poly([[17.75, 3.25], [17.75, 6.75], [14.25, 6.75]]);
  const a = [P.poly([[8.75, 16.25], [12, 8], [15.25, 16.25]]), P.line(10, 13.25, 14, 13.25)];
  mk("auto", ["auto", "automatic", "auto mode", "自动", "自动模式", "智能模式"], [arc, tip, ...a], { sec: (h) => h.disc(12, 12, 7.75) });
}
{
  const palm = P.d(
    "M8 14.5V6.75a1.5 1.5 0 0 1 3 0V11M11 11V4.75a1.5 1.5 0 0 1 3 0V11M14 11V6.25a1.5 1.5 0 0 1 3 0V15a6.25 6.25 0 0 1-6.25 6.25h-.25a6 6 0 0 1-4.6-2.15L4.4 15.85a1.6 1.6 0 0 1 2.45-2.05L8 15",
  );
  mk("manual", ["manual", "hand control", "manual mode", "手动", "手动模式", "手动控制"], [palm], { sec: (h) => h.rrect(8, 9.5, 9, 11.75, 4) });
}
badge(look("calendar"), "settings", { name: "schedule-control", tags: ["schedule control", "schedule settings", "timed control", "定时控制", "日程控制", "定时设置"] });
badge(look("stopwatch"), "settings", { name: "timer-control", tags: ["timer control", "timer settings", "countdown control", "计时控制", "定时器设置", "计时器控制"] });
{
  const gauge = (deg, name, tags) => {
    const arc = P.d("M3.75 17.5a8.25 8.25 0 0 1 16.5 0");
    const rad = (deg * Math.PI) / 180;
    const needle = P.line(12, 17.5, +(12 + Math.cos(rad) * 6).toFixed(2), +(17.5 + Math.sin(rad) * 6).toFixed(2));
    const hub = P.circle(12, 17.5, 1.75);
    const ticks = [P.dot(6.25, 11.75, 0.6), P.dot(12, 9.25, 0.6), P.dot(17.75, 11.75, 0.6)];
    mk(name, tags, [arc, needle, hub, ...ticks], { solid: [hub], sec: (h) => h.areaD("M3.75 17.5a8.25 8.25 0 0 1 16.5 0Z") });
  };
  gauge(215, "speed-low", ["speed low", "low speed", "level 1", "低速", "低档", "一档"]);
  gauge(270, "speed-medium", ["speed medium", "medium speed", "level 2", "中速", "中档", "二档"]);
  gauge(325, "speed-high", ["speed high", "high speed", "level 3", "高速", "高档", "三档"]);
}
badge(look("temperature"), G.updown, { name: "temperature-control", tags: ["temperature control", "adjust temperature", "set temperature", "温度控制", "调节温度", "温控"] });
alias("volume-max", "volume-home");
alias("volume-off", "mute-home");
{
  const arc = P.d("M4.5 13.5a8.5 8.5 0 0 1 15 0");
  const tips = [P.poly([[3, 10.75], [4.5, 13.5], [7.25, 12.75]]), P.poly([[21, 10.75], [19.5, 13.5], [16.75, 12.75]])];
  const vane = P.line(5.5, 18.5, 18.5, 18.5);
  const pivot = P.circle(12, 18.5, 1.75);
  const housing = P.line(4, 21.75, 20, 21.75);
  mk("swing", ["swing", "air swing", "louver swing", "摆风", "扫风", "导风摆动"], [arc, ...tips, vane, pivot, housing], {
    solid: [pivot],
    sec: (h) => h.areaD("M4.5 13.5a8.5 8.5 0 0 1 15 0Z"),
  });
}
{
  const blades = [0, 120, 240].map((r) => T(kit.ellD(12, 11.25, 1.6, 3, 0), { r, at: [12, 14.75] }));
  const hub = P.circle(12, 14.75, 1.25);
  const arc = P.d("M4.5 11.25a8.25 8.25 0 0 1 15 0");
  const tips = [P.poly([[3.25, 8.75], [4.5, 11.5], [7.25, 10.5]]), P.poly([[20.75, 8.75], [19.5, 11.5], [16.75, 10.5]])];
  const stand = P.line(12, 18.5, 12, 21.5);
  mk("oscillate", ["oscillate", "fan oscillation", "rotate fan", "摇头", "风扇摇头", "左右摆动"], [...blades, hub, arc, ...tips, stand], {
    solid: [...blades, hub],
  });
}
{
  const axes = [P.line(12, 3, 12, 21), P.line(3, 12, 21, 12)];
  const heads = [
    P.poly([[9.5, 5.5], [12, 3], [14.5, 5.5]]),
    P.poly([[9.5, 18.5], [12, 21], [14.5, 18.5]]),
    P.poly([[5.5, 9.5], [3, 12], [5.5, 14.5]]),
    P.poly([[18.5, 9.5], [21, 12], [18.5, 14.5]]),
  ];
  mk("direction", ["direction", "airflow direction", "move", "方向", "风向调节", "方向控制"], [...axes, ...heads], { sec: (h) => h.disc(12, 12, 4) });
}

// =====================================================================
// §43 Device States
// =====================================================================
const device = base("__device", [], [P.rect(3.5, 3.5, 17, 17, 4), P.circle(12, 12, 3.5)], { sec: (h) => h.rrect(3.5, 3.5, 17, 17, 4) });
badge(device, G.moon, { name: "sleep-device", tags: ["device sleep", "sleep mode", "dormant", "设备休眠", "休眠", "睡眠模式"] });
badge(device, G.wrench, { name: "maintenance-needed", tags: ["maintenance needed", "needs service", "service due", "需要保养", "待维护", "需维修"] });
badge(device, G.down, { name: "update-available", tags: ["update available", "new firmware", "upgrade", "有可用更新", "固件更新", "待升级"] });
badge(device, G.refresh, { name: "updating", tags: ["updating", "upgrading", "installing update", "更新中", "升级中", "正在更新"] });
{
  const box = P.rect(3.5, 3.5, 17, 17, 4);
  const pulse = P.poly([[6.5, 12], [9, 12], [10.5, 8.5], [13.5, 15.5], [15, 12], [17.5, 12]]);
  mk("working", ["working", "running", "in operation", "运行中", "工作中", "正在运行"], [box, pulse], { solid: [box], knock: [pulse] });
}
alias("battery-low", "low-battery");
alias("battery-full", "full-battery");
alias("signal-low", "weak-signal");
alias("signal", "strong-signal");
const closedDoor = (() => {
  const door = P.rect(5.5, 2.5, 13, 18.5, 1.5);
  const knob = P.dot(15.25, 12, 0.75);
  const floor = P.line(3, 21.5, 21, 21.5);
  return mk("closed-state", ["closed", "closed state", "shut", "已关闭", "关闭状态", "关着"], [door, knob, floor], {
    fill: (h) => h.union(h.sub(h.rrect(4.25, 1.25, 15.5, 21, 2.75), h.disc(15.25, 12, 1.25)), kit.bands(h, [floor])),
    sec: (h) => h.rrect(5.5, 2.5, 13, 18.5, 1.5),
  });
})();
{
  const frame = P.poly([[5.5, 21.5], [5.5, 2.5], [18.5, 2.5], [18.5, 21.5]]);
  const panel = rp([[5.5, 2.5], [12, 5], [12, 19.5], [5.5, 21.5]], 0.6);
  const floor = P.line(3, 21.5, 21, 21.5);
  mk("open-state", ["open", "open state", "ajar", "已打开", "开启状态", "开着"], [frame, panel, floor], { solid: [panel] });
}
badge(closedDoor, G.bolt, { name: "door-trigger", tags: ["door trigger", "door opened", "door automation", "开门触发", "门磁触发", "门触发"] });

// =====================================================================
// §44 Environment
// =====================================================================
const thermo = (level) => [P.d("M6 14.25V5a2.5 2.5 0 0 1 5 0v9.25a4 4 0 1 1-5 0Z"), P.line(8.5, level, 8.5, 17.25)];
{
  const t = thermo(10);
  const heat = [P.d("M14.5 7c1 1 1 2 0 3s-1 2 0 3 1 2 0 3"), P.d("M18.5 7c1 1 1 2 0 3s-1 2 0 3 1 2 0 3")];
  mk("warm", ["warm", "warmth", "mild heat", "温暖", "暖和", "温热"], [...t, ...heat], { sec: (h) => h.areaD("M6 14.25V5a2.5 2.5 0 0 1 5 0v9.25a4 4 0 1 1-5 0Z") });
}
{
  const t = thermo(14);
  const wind = [P.d("M14 8h5a1.75 1.75 0 1 0-1.75-1.75"), P.line(14, 12, 21, 12), P.d("M14 16h4a1.75 1.75 0 1 1-1.75 1.75")];
  mk("cool", ["cool", "cool air", "chilly", "凉爽", "清凉", "微凉"], [...t, ...wind], { sec: (h) => h.areaD("M6 14.25V5a2.5 2.5 0 0 1 5 0v9.25a4 4 0 1 1-5 0Z") });
}
const DROP = "M12 2.75c4 4.5 6.75 8 6.75 11.5a6.75 6.75 0 0 1-13.5 0C5.25 10.75 8 7.25 12 2.75Z";
const dropBase = base("__drop", [], [P.d(DROP)], { sec: (h) => h.areaD(DROP) });
slash(dropBase, { name: "dry", tags: ["dry", "dryness", "low humidity", "干燥", "干爽", "空气干燥"] });
{
  const big = P.d("M9.5 6c3 3.4 5 6 5 8.6a5 5 0 0 1-10 0c0-2.6 2-5.2 5-8.6Z");
  const small = [P.d("M17.5 3c1.4 1.6 2.4 2.9 2.4 4.1a2.4 2.4 0 0 1-4.8 0c0-1.2 1-2.5 2.4-4.1Z"), P.d("M18 13.5c1.2 1.4 2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 .8-2.1 2-3.5Z")];
  mk("wet", ["wet", "moist", "damp", "潮湿", "湿润", "受潮"], [big, ...small], { solid: [big] });
}
const airQuality = look("air-quality");
badge(airQuality, "check", { name: "air-quality-good", tags: ["air quality good", "clean air", "fresh air", "空气质量优", "空气良好", "空气清新"] });
badge(airQuality, "minus", { name: "air-quality-medium", tags: ["air quality medium", "moderate air", "fair air", "空气质量中", "空气一般", "轻度污染"] });
badge(airQuality, "alert", { name: "air-quality-poor", tags: ["air quality poor", "polluted air", "bad air", "空气质量差", "空气污染", "重度污染"] });
{
  const plumes = [P.d("M7 21c-2-2.5 2-4.5 0-7s2-4.5 0-7"), P.d("M12 21c-2-2.5 2-4.5 0-7s2-4.5 0-7-2-2.25 0-4.25"), P.d("M17 21c-2-2.5 2-4.5 0-7s2-4.5 0-7")];
  mk("smoke", ["smoke", "fumes", "smoky", "烟雾", "烟", "冒烟"], plumes);
}
slash(look("noise"), { name: "quiet", tags: ["quiet", "silent", "low noise", "安静", "静音环境", "低噪"] });
alias("brightness-high", "bright");
alias("brightness-low", "dark");
alias("sunny", "daylight");
alias("night-mode", "night");
alias("rain", "rainy");
alias("wind", "windy");
badge(look("home"), G.cloud, { name: "weather-home", tags: ["home weather", "local weather", "weather at home", "家庭天气", "本地天气", "居家天气"] });

// =====================================================================
// §45 Home Safety
// =====================================================================
const flame = P.d("M12 2.5c3.5 3.5 6.5 6.75 6.5 10.5a6.5 6.5 0 0 1-13 0c0-2.5 1.25-4.5 3-6 .25 2 1.25 3.25 2.5 3.25-.5-3 .25-5.5 1-7.75Z");
{
  const inner = P.d("M12 13c1.25 1.25 2 2.25 2 3.25a2 2 0 0 1-4 0c0-1 .75-2 2-3.25Z");
  const ground = [P.line(3, 21.5, 8, 21.5), P.line(16, 21.5, 21, 21.5)];
  mk("fire", ["fire", "blaze", "fire hazard", "火灾", "火情", "着火"], [flame, inner, ...ground], { solid: [flame], knock: [inner] });
}
badge(look("bell"), G.flame, { name: "fire-alarm", tags: ["fire alarm", "fire bell", "fire alert", "火灾报警", "火警", "消防警铃"] });
{
  const unit = P.rect(4, 3, 16, 5.5, 2.75);
  const led = P.dot(12, 5.75, 0.6);
  const smoke = [P.d("M8 21c-1.5-1.75 1.5-3.25 0-5s1.5-3.25 0-5"), P.d("M12 21c-1.5-1.75 1.5-3.25 0-5s1.5-3.25 0-5"), P.d("M16 21c-1.5-1.75 1.5-3.25 0-5s1.5-3.25 0-5")];
  mk("smoke-alarm", ["smoke alarm", "smoke detector", "smoke sensor", "烟雾报警器", "烟感", "烟雾探测器"], [unit, led, ...smoke], {
    fill: (h) => h.union(h.sub(h.rrect(2.75, 1.75, 18.5, 8, 4), h.disc(12, 5.75, 1.25)), kit.bands(h, smoke)),
    sec: (h) => h.rrect(4, 3, 16, 5.5, 2.75),
  });
}
{
  const disc = P.circle(12, 12, 9.25);
  const c = P.d("M10.75 9.5a2.75 2.75 0 1 0 0 5");
  const o = P.circle(14.75, 12, 2.25);
  mk("carbon-monoxide-warning", ["carbon monoxide", "co alarm", "co detector", "一氧化碳报警", "一氧化碳", "煤气中毒预警"], [disc, c, o], {
    solid: [disc],
    knock: [c, o],
  });
}
{
  const roof = P.poly([[3, 11], [12, 3.5], [21, 11]]);
  const walls = [P.line(5.5, 9.25, 5.5, 13.5), P.line(18.5, 9.25, 18.5, 13.5)];
  const waves = [kit.water(17, 2.5, 21.5, 1.25, 4.75), kit.water(21, 2.5, 21.5, 1.25, 4.75)];
  mk("flood-warning", ["flood warning", "water leak", "flooding", "漏水警告", "水浸报警", "水淹"], [roof, ...walls, ...waves], {
    sec: (h) => h.areaD("M5.5 9.25L12 3.5l6.5 5.75v4.25h-13Z"),
  });
}
{
  const tri = rp([[12, 3], [21.5, 20], [2.5, 20]], 1.5);
  const bolt = P.poly([[13, 8.5], [10, 13.5], [13, 13.5], [11, 17.5]]);
  mk("electrical-warning", ["electrical warning", "high voltage", "electric hazard", "电气警告", "高压危险", "当心触电"], [tri, bolt], { solid: [tri], knock: [bolt] });
}
const plug = base(
  "__plug",
  [],
  [P.line(7.5, 2.5, 7.5, 6.5), P.line(13.5, 2.5, 13.5, 6.5), P.d("M4.5 6.5h12v4a6 6 0 0 1-12 0Z"), P.line(10.5, 16.5, 10.5, 21.5)],
  {},
);
plug.fill = (h) => h.union(kit.bands(h, [plug.stroke[0], plug.stroke[1], plug.stroke[3]]), h.areaD("M3.25 5.25h14.5v5.25a7.25 7.25 0 0 1-14.5 0Z"));
plug.secondary = (h) => h.areaD("M4.5 6.5h12v4a6 6 0 0 1-12 0Z");
badge(plug, "alert", { name: "overload", tags: ["overload", "power overload", "too much load", "过载", "电路过载", "负荷过大"] });
{
  const wires = [P.line(2.5, 8, 8, 8), P.line(16, 16, 21.5, 16)];
  const spark = rp([[13.5, 4.5], [8.75, 12.75], [12.25, 12.75], [10.5, 19.5], [15.5, 11], [12, 11]], 0.6);
  const sparks = [P.dot(18, 6.5, 0.6), P.dot(6, 17.5, 0.6)];
  mk("short-circuit", ["short circuit", "electrical short", "spark", "短路", "电路短路", "电火花"], [...wires, spark, ...sparks], { solid: [spark] });
}
{
  const hd = P.circle(9, 6, 2.5);
  const limbs = [P.line(9, 9, 9, 14.5), P.poly([[5.25, 12.25], [9, 10.25], [12.75, 12.25]]), P.poly([[6.25, 20.5], [9, 14.5], [11.75, 20.5]])];
  const kid = base("__child", [], [hd, ...limbs], { solid: [hd] });
  badge(kid, "shield", { name: "child-safety", tags: ["child safety", "child lock", "kid safe", "儿童安全", "儿童防护", "儿童锁"] });
}
{
  const sole = T("M12 2.5c2.75 0 4.5 2.5 4.5 6.5 0 3-1 4.5-1 6.5s1 2.5 1 3.5a3.5 3.5 0 0 1-7 0c0-1.5.5-2.5.25-5S9 2.5 12 2.5Z", { r: 12, s: 0.88 });
  const grip = [T("M10 6.5l2 1.25 2-1.25", { r: 12, s: 0.88 }), T("M9.75 10l2.25 1.25L14.25 10", { r: 12, s: 0.88 }), T("M10.25 17.5l1.75 1 1.75-1", { r: 12, s: 0.88 })];
  mk("anti-slip", ["anti slip", "non slip", "slip resistant", "防滑", "防滑鞋底", "防跌倒"], [sole, ...grip], { solid: [sole], knock: grip });
}
{
  const body = P.rect(7.5, 8.5, 8.5, 13, 2.75);
  const valve = P.rect(9.75, 5.5, 4, 3, 0.75);
  const lever = P.line(9.5, 4.5, 15.5, 3);
  const hose = P.d("M13.75 7c3.5 0 5.75 1.75 5.75 5v4");
  const band = P.line(9.5, 13, 14, 13);
  mk("fire-extinguisher", ["fire extinguisher", "extinguisher", "fire safety", "灭火器", "消防灭火器", "灭火"], [body, valve, lever, hose, band], {
    solid: [body, valve],
    knock: [band],
  });
}
{
  const pouch = P.rect(4.5, 2.5, 15, 13, 2);
  const fl = P.d("M12 5.5c1.75 1.75 3 3.25 3 4.75a3 3 0 0 1-6 0c0-1.25.75-2.25 1.5-3 .25 1 .75 1.5 1.25 1.5-.25-1.25 0-2.25.25-3.25Z");
  const tabs = [P.poly([[8.5, 15.5], [7, 20.5], [9.5, 20.5]]), P.poly([[15.5, 15.5], [17, 20.5], [14.5, 20.5]])];
  mk("fire-blanket", ["fire blanket", "fire safety blanket", "smother", "灭火毯", "防火毯", "消防毯"], [pouch, fl, ...tabs], {
    solid: [pouch],
    knock: [fl],
  });
}
const runner = (dx = 0) => {
  const h0 = head(14.5 + dx, 4.25);
  const body = [
    P.line(13.5 + dx, 6.5, 11 + dx, 12),
    P.poly([[16.5 + dx, 10.25], [13 + dx, 8], [9.5 + dx, 8.75], [8 + dx, 11]]),
    P.poly([[11 + dx, 12], [14 + dx, 14.5], [13.5 + dx, 19]]),
    P.poly([[11 + dx, 12], [8.5 + dx, 15.25], [5 + dx, 15.75]]),
  ];
  return [h0, body];
};
{
  // Defined with the runner below; the motion trigger badges the same figure.
  const [h0, body] = runner(-2);
  const fig = base("__runner", [], [h0, ...body], { fill: (h) => h.union(kit.bands(h, body), h.disc(h0.cx, h0.cy, 3)) });
  badge(fig, G.bolt, { name: "motion-trigger", tags: ["motion trigger", "movement detected", "motion automation", "移动触发", "人体移动触发", "动作感应"] });
}
{
  const [h0, body] = runner(-2.5);
  const arrow = [P.line(15.5, 18.5, 21, 18.5), P.poly([[18.75, 16.25], [21, 18.5], [18.75, 20.75]])];
  const dots = [P.dot(15.5, 13.75, 0.6), P.dot(18.25, 13.75, 0.6)];
  mk("escape-route", ["escape route", "evacuation route", "way out", "逃生路线", "疏散路线", "逃生通道"], [h0, ...body, ...arrow, ...dots], { sep: [h0, ...body] });
}
{
  const [h0, body] = runner(-3);
  const doorway = P.poly([[15.5, 21.5], [15.5, 2.5], [21.5, 2.5], [21.5, 21.5]]);
  const ground = P.line(2.5, 21.5, 15.5, 21.5);
  mk("emergency-exit", ["emergency exit", "fire exit", "exit sign", "紧急出口", "安全出口", "逃生出口"], [h0, ...body, doorway, ground], {
    sep: [h0, ...body],
    sec: (h) => h.areaD("M15.5 21.5V2.5h6v19Z"),
  });
}
{
  const unit = P.rect(4, 10, 16, 7, 2);
  const cross = [P.line(12, 11.75, 12, 15.25), P.line(10.25, 13.5, 13.75, 13.5)];
  const rays = [P.line(12, 3, 12, 6.25), P.line(6, 4.5, 7.5, 7.25), P.line(18, 4.5, 16.5, 7.25)];
  const mount = P.line(7, 20.5, 17, 20.5);
  mk("emergency-light", ["emergency light", "backup light", "exit light", "应急灯", "应急照明", "紧急照明"], [unit, ...cross, ...rays, mount], {
    solid: [unit],
    knock: cross,
  });
}
{
  const dashes = [
    P.line(2.5, 6, 2.5, 9),
    P.line(2.5, 15, 2.5, 18),
    P.line(21.5, 6, 21.5, 9),
    P.line(21.5, 15, 21.5, 18),
    P.line(6, 2.5, 9, 2.5),
    P.line(15, 2.5, 18, 2.5),
    P.line(6, 21.5, 9, 21.5),
    P.line(15, 21.5, 18, 21.5),
  ];
  const shield = P.d("M12 6.5l5 2v3.75c0 3.25-2.25 5.25-5 6.25-2.75-1-5-3-5-6.25V8.5Z");
  const check = P.poly([[9.75, 12.25], [11.5, 14], [14.5, 10.75]]);
  mk("safe-zone", ["safe zone", "safe area", "protected area", "安全区", "安全区域", "防护区"], [...dashes, shield, check], {
    solid: [shield],
    knock: [check],
  });
}
alias("alert-triangle", "caution");

// =====================================================================
// §46 Health & Care at Home
// =====================================================================
badge(look("home"), "heart", { name: "health-home", tags: ["home health", "family health", "health at home", "家庭健康", "居家健康", "健康管理"] });
{
  const cab = P.rect(3.5, 2.5, 17, 19, 2);
  const cross = [P.line(12, 6, 12, 12), P.line(9, 9, 15, 9)];
  const shelf = P.line(3.5, 15.5, 20.5, 15.5);
  mk("medicine-cabinet", ["medicine cabinet", "first aid cabinet", "pharmacy box", "药箱", "药柜", "医药柜"], [cab, ...cross, shelf], {
    solid: [cab],
    knock: [...cross, shelf],
  });
}
{
  const cap = T("M9 7.5h6a4.5 4.5 0 0 1 0 9H9a4.5 4.5 0 0 1 0-9Z", { r: -45 });
  const split = T("M12 7.5v9", { r: -45 });
  mk("medicine", ["medicine", "pill", "capsule", "药物", "药品", "胶囊"], [cap, split], {
    solid: [cap],
    knock: [split],
    sec: (h) => h.areaD(kit.tf("M12 7.5H9a4.5 4.5 0 0 0 0 9h3Z", { r: -45 })),
  });
}
const thermometer = (() => {
  const parts = tfAll([P.d("M9.5 4.75a2.5 2.5 0 0 1 5 0V15h-5Z"), P.d("M11 15v3.75a1 1 0 0 0 2 0V15"), P.line(12, 6, 12, 10.5)], { r: 40, at: [12, 12] });
  return mk("thermometer", ["thermometer", "body temperature", "fever", "体温计", "温度计", "测体温"], parts, { solid: [parts[0]], knock: [parts[2]] });
})();
{
  const lower = P.rect(3.5, 11, 17, 8.5, 3);
  const upper = P.d("M5.5 11V8.5A3.5 3.5 0 0 1 9 5h6a3.5 3.5 0 0 1 3.5 3.5V11");
  const pulse = P.poly([[6.5, 15.25], [9, 15.25], [10.5, 13.25], [12.5, 17.25], [14, 15.25], [17.5, 15.25]]);
  mk("blood-oxygen", ["blood oxygen", "pulse oximeter", "spo2", "血氧", "血氧仪", "血氧饱和度"], [lower, upper, pulse], { solid: [lower], knock: [pulse] });
}
{
  const meter = P.rect(4, 2.5, 11.5, 17, 2.5);
  const screen = P.rect(6.5, 5, 6.5, 5, 0.75);
  const strip = P.line(9.75, 19.5, 9.75, 22);
  const blood = P.d("M18.75 11.5c1.5 1.75 2.5 3 2.5 4.25a2.5 2.5 0 0 1-5 0c0-1.25 1-2.5 2.5-4.25Z");
  mk("glucose-meter", ["glucose meter", "blood sugar", "glucometer", "血糖仪", "血糖", "测血糖"], [meter, screen, strip, blood], {
    solid: [meter, blood],
    knock: [screen],
  });
}
const bodyScale = (() => {
  const plate = P.rect(3, 3, 18, 18, 4);
  const display = P.rect(8.5, 6, 7, 3.5, 1);
  const feet = [P.line(8, 14, 8, 17), P.line(16, 14, 16, 17)];
  return mk("body-scale", ["body scale", "bathroom scale", "weigh", "体重秤", "人体秤", "称体重"], [plate, display, ...feet], { solid: [plate], knock: [display, ...feet] });
})();
badge(bodyScale, G.wifi, { name: "smart-scale", tags: ["smart scale", "body fat scale", "connected scale", "智能秤", "智能体脂秤", "体脂秤"] });
{
  const back = P.poly([[4, 4], [7, 14.5], [16.5, 14.5], [20.5, 19]]);
  const arm = P.line(8.5, 10.5, 14.5, 10.5);
  const baseL = [P.line(9, 14.5, 9, 20.5), P.line(5.5, 20.5, 13, 20.5)];
  const bumps = [P.dot(5.25, 8.25, 0.6), P.dot(6.25, 11.25, 0.6)];
  mk("massage-chair", ["massage chair", "recliner", "massage", "按摩椅", "按摩躺椅", "电动按摩椅"], [back, arm, ...baseL, ...bumps]);
}
{
  const barrel = P.rect(7.5, 4.5, 12.5, 6, 3);
  const headD = P.circle(5, 7.5, 2.5);
  const grip = P.rect(12.5, 10.5, 4.5, 10.5, 2);
  const vib = [P.line(2, 12.5, 4, 14), P.line(2, 2.5, 4, 1.5)];
  mk("massager", ["massager", "massage gun", "percussion massager", "按摩器", "筋膜枪", "按摩枪"], [barrel, headD, grip, P.line(2, 12, 3.5, 13.5)], {
    solid: [barrel, headD, grip],
  });
}
{
  const body = P.rect(5.5, 9, 13, 12.5, 4);
  const nozzle = P.rect(9.5, 6.25, 5, 2.75, 1);
  const mist = [P.d("M9 4.5c-.75-.75-.75-1.5 0-2.25"), P.d("M12 3.75c-.75-.75-.75-1.5 0-2"), P.d("M15 4.5c.75-.75.75-1.5 0-2.25")];
  const hum = base("__humidifier", [], [body, nozzle, ...mist], { solid: [body, nozzle] });
  badge(hum, "heart", { name: "humidifier-care", tags: ["humidifier care", "humidifier", "moisture care", "加湿护理", "加湿器", "加湿保养"] });
}
{
  const tower = P.rect(6, 2.5, 12, 19, 3);
  const fan = P.circle(12, 7.5, 2.5);
  const grille = [P.line(8.75, 12.5, 15.25, 12.5), P.line(8.75, 15.25, 15.25, 15.25), P.line(8.75, 18, 15.25, 18)];
  const pur = base("__purifier", [], [tower, fan, ...grille], { solid: [tower], knock: [fan, ...grille] });
  badge(pur, "heart", { name: "air-purifier-care", tags: ["air purifier care", "air purifier", "clean air care", "空气净化护理", "空气净化器", "净化保养"] });
}
{
  const screen = P.rect(2.5, 3.5, 19, 13, 2);
  const pulse = P.poly([[5, 10], [8, 10], [9.5, 7], [12, 13], [13.5, 10], [16, 10]]);
  const stand = [P.line(12, 16.5, 12, 20.5), P.line(8.5, 20.5, 15.5, 20.5)];
  const mon = base("__monitor", [], [screen, pulse, ...stand], { solid: [screen], knock: [pulse] });
  badge(mon, G.moon, { name: "sleep-monitor", tags: ["sleep monitor", "sleep tracker", "sleep sensor", "睡眠监测", "睡眠监测仪", "睡眠检测"] });
}
{
  const h0 = head(8.5, 4.25);
  const body = [P.line(9, 6.5, 8, 13), P.line(8.75, 8.5, 13.5, 10.5), P.poly([[8, 13], [10, 16.5], [9.5, 21]]), P.line(8, 13, 5.75, 21)];
  const cane = P.d("M13 10.5c0-1.75 2.5-1.75 2.5 0V21");
  const elder = base("__elder", [], [h0, ...body, cane], { sep: [h0, ...body] });
  badge(elder, "heart", { name: "elder-care", tags: ["elder care", "senior care", "elderly", "老人看护", "养老照护", "长者关怀"] });
}
badge(look("phone"), "alert", { name: "emergency-call", tags: ["emergency call", "sos call", "help call", "紧急呼叫", "一键呼救", "SOS"] });
{
  const box = P.rect(2.5, 8, 19, 10, 2);
  const lid = P.line(2.5, 5.5, 21.5, 5.5);
  const dividers = [P.line(7.25, 8, 7.25, 18), P.line(12, 8, 12, 18), P.line(16.75, 8, 16.75, 18)];
  mk("pill-box", ["pill box", "pill organizer", "medicine box", "药盒", "分药盒", "周药盒"], [box, lid, ...dividers], { solid: [box], knock: dividers });
}
{
  const headboard = P.line(3, 5.5, 3, 18.5);
  const foot = P.line(21, 11, 21, 18.5);
  const mattress = P.poly([[3, 15], [9.5, 15], [21, 15]]);
  const back = P.poly([[3.5, 10.5], [8.5, 8.5], [11.5, 15]]);
  const rail = P.line(13, 11.5, 18.5, 11.5);
  const wheels = [P.circle(6, 20.25, 1.25), P.circle(18, 20.25, 1.25)];
  mk("medical-bed", ["medical bed", "hospital bed", "care bed", "医疗床", "护理床", "病床"], [headboard, foot, mattress, back, rail, ...wheels], {
    sec: (h) => h.areaD("M3.5 15h17.5v3.5H3.5Z"),
  });
}
{
  const wheel = P.circle(10, 15.5, 5.75);
  const frame = P.poly([[6, 3.5], [7.5, 10.5], [15, 10.5], [17.5, 16], [20.5, 16]]);
  const caster = P.circle(18.5, 20, 1.5);
  mk("wheelchair", ["wheelchair", "accessible", "mobility", "轮椅", "无障碍", "代步轮椅"], [wheel, frame, caster], { sec: (h) => h.disc(10, 15.5, 5.75) });
}
{
  const cane = P.d("M9 21.5V7.25a3.75 3.75 0 0 1 7.5 0v1.5");
  const tip = P.line(7.5, 21.5, 10.5, 21.5);
  const grip = P.line(9, 11, 9, 14);
  mk("cane", ["cane", "walking stick", "crutch", "手杖", "拐杖", "助行杖"], [cane, tip, grip], {
    fill: (h) => h.union(kit.bands(h, [cane, tip]), h.band(grip, 3.75)),
    sec: (h) => h.band(grip, 3.75),
  });
}

// =====================================================================
// §47 Sleep
// =====================================================================
const zz = (x, y, s = 1) => P.poly([[x, y], [x + 3.5 * s, y], [x, y + 3.5 * s], [x + 3.5 * s, y + 3.5 * s]]);
{
  const headboard = P.line(3, 5, 3, 20.5);
  const mattress = P.rect(3, 12.5, 18, 4.5, 1);
  const leg = P.line(21, 17, 21, 20.5);
  const pillow = P.rect(5, 9, 5, 3.5, 1.5);
  mk("bed-sleep", ["bed", "sleep", "go to bed", "床", "睡觉", "卧床睡眠"], [headboard, mattress, leg, pillow, zz(14.5, 3.5)], { solid: [mattress, pillow] });
}
{
  const pillow = P.d("M3 15.5c0-3 1-4.5 3-4.5h12c2 0 3 1.5 3 4.5S20 20 18 20H6c-2 0-3-1.5-3-4.5Z");
  const crease = P.d("M7 15.5h10");
  mk("pillow-sleep", ["pillow", "sleep pillow", "rest", "枕头", "睡眠枕", "安睡"], [pillow, crease, zz(13, 2.75), zz(17.5, 5.5, 0.7)], {
    solid: [pillow],
    knock: [crease],
  });
}
alias("sleep", "moon-sleep");
badge(look("home"), G.moon, { name: "night-sleep", tags: ["night sleep", "nighttime", "home at night", "夜间睡眠", "夜晚入睡", "夜间模式"] });
{
  const strap = [P.line(9, 2.5, 15, 2.5), P.line(9, 21.5, 15, 21.5)];
  const bands = [P.line(9, 2.5, 8.5, 5.5), P.line(15, 2.5, 15.5, 5.5), P.line(9, 21.5, 8.5, 18.5), P.line(15, 21.5, 15.5, 18.5)];
  const watch = P.rect(5.5, 5.5, 13, 13, 3);
  const moon = P.d("M14.25 13.75a3.25 3.25 0 1 1-3.5-4.5 2.5 2.5 0 0 0 3.5 4.5Z");
  mk("sleep-tracking", ["sleep tracking", "sleep watch", "wearable sleep", "睡眠追踪", "睡眠记录", "手环睡眠"], [...bands, watch, moon], {
    solid: [watch],
    knock: [moon],
  });
}
badge(look("sleep"), "star", { name: "sleep-quality", tags: ["sleep quality", "sleep score", "rest quality", "睡眠质量", "睡眠评分", "睡眠好坏"] });
{
  const h0 = head(5.5, 15.25);
  const body = P.line(7.75, 15.75, 21, 15.75);
  const bed = P.line(2.5, 19.5, 21.5, 19.5);
  const waves = [zz(9, 7.5), zz(14.5, 3.5, 0.75)];
  mk("snore", ["snore", "snoring", "sleep noise", "打鼾", "打呼噜", "鼾声"], [h0, body, bed, ...waves], { solid: [h0] });
}
{
  const hs = [5, 9, 13, 7, 11, 6, 9];
  const bars = hs.map((hh, i) => P.line(3.5 + i * 2.83, 12 - hh / 2, 3.5 + i * 2.83, 12 + hh / 2));
  mk("white-noise", ["white noise", "sleep sound", "noise machine", "白噪音", "助眠音", "白噪声"], bars, { sec: (h) => h.rrect(2.5, 5, 19, 14, 3) });
}
alias("alarm", "wake-up");
{
  const rod = P.line(2.5, 3.5, 21.5, 3.5);
  const left = rp([[3.5, 3.5], [11, 3.5], [11, 21], [3.5, 21]], 0.75);
  const right = rp([[13, 3.5], [20.5, 3.5], [20.5, 21], [13, 21]], 0.75);
  const folds = [P.line(7.25, 7, 7.25, 18), P.line(16.75, 7, 16.75, 18)];
  mk("blackout-curtain", ["blackout curtain", "drapes", "block light", "遮光帘", "遮光窗帘", "全遮光"], [rod, left, right, ...folds], {
    solid: [left, right],
    knock: folds,
  });
}
{
  const parts = [rp([[6, 4], [12, 4], [14, 11], [4, 11]], 0.75), P.line(9, 11, 9, 18.5), P.line(5.5, 19.5, 12.5, 19.5)];
  const lamp = base("__nightlamp", [], parts, { solid: [parts[0]] });
  badge(lamp, G.moon, { name: "sleep-light", tags: ["sleep light", "night light", "bedside lamp", "睡眠灯", "小夜灯", "床头灯"] });
}
badge(look("temperature"), G.moon, { name: "sleep-temperature", tags: ["sleep temperature", "bedroom temperature", "night temperature", "睡眠温度", "卧室温度", "夜间温度"] });
{
  const clock = P.circle(9, 14, 6.5);
  const hands = P.poly([[9, 10.5], [9, 14], [11.5, 15.5]]);
  mk("nap", ["nap", "short sleep", "siesta", "小睡", "午睡", "打盹"], [clock, hands, zz(15, 2.75), zz(19, 7, 0.7)], { sec: (h) => h.disc(9, 14, 6.5) });
}
badge(look("clock"), G.moon, { name: "bedtime", tags: ["bedtime", "sleep time", "time for bed", "就寝时间", "睡觉时间", "入睡时间"] });
badge(look("sunrise"), "clock", { name: "sunrise-alarm", tags: ["sunrise alarm", "wake up light", "dawn alarm", "日出闹钟", "唤醒灯", "晨光闹钟"] });

// =====================================================================
// §48 Household Tasks
// =====================================================================
const task = look("task");
const taskVar = (glyph, name, tags) => badge(task, glyph, { name, tags });
taskVar(G.house, "household-task", ["household task", "home task", "house chore", "家庭任务", "家务任务", "居家事项"]);
taskVar(G.broom, "cleaning-task", ["cleaning task", "cleaning chore", "tidy up", "清洁任务", "打扫任务", "清扫"]);
taskVar(G.shirt, "laundry-task", ["laundry task", "washing chore", "do laundry", "洗衣任务", "洗衣服", "洗涤"]);
taskVar(G.pot, "cooking-task", ["cooking task", "meal prep", "cook dinner", "做饭任务", "烹饪任务", "做饭"]);
taskVar(G.cart, "shopping-task", ["shopping task", "groceries", "buy list", "购物任务", "采购任务", "买菜"]);
taskVar(G.wrench, "repair-task", ["repair task", "fix", "repair job", "维修任务", "修理任务", "报修"]);
taskVar("settings", "maintenance-task", ["maintenance task", "upkeep", "service task", "保养任务", "维护任务", "定期保养"]);
taskVar(G.drop, "watering-task", ["watering task", "water plants", "plant care", "浇水任务", "浇花", "浇水"]);
taskVar(G.paw, "pet-care-task", ["pet care task", "feed pet", "walk dog", "宠物照顾任务", "喂宠物", "遛狗"]);
taskVar(G.users, "family-task", ["family task", "shared chore", "household members", "家庭成员任务", "家庭共同任务", "家人任务"]);
taskVar(G.user, "assign-task", ["assign task", "assignee", "delegate", "分配任务", "指派任务", "任务分配"]);
taskVar("check", "task-done", ["task done", "completed task", "finished", "任务完成", "已完成", "完成"]);
taskVar("clock", "task-pending", ["task pending", "to do", "waiting", "待办任务", "待处理", "未完成"]);
taskVar(G.repeat, "recurring-task", ["recurring task", "repeat task", "routine", "重复任务", "周期任务", "例行任务"]);
{
  const handle = P.line(15.5, 2.5, 9.5, 12.5);
  const bristle = rp([[6.25, 12], [12.75, 14.5], [10.5, 21.25], [3.5, 18.75]], 0.75);
  const lines = [P.line(7.75, 16, 7, 19.25), P.line(10.25, 16.75, 9.25, 20)];
  const bucket = P.d("M14.5 14h7l-1.1 6.4a1.5 1.5 0 0 1-1.5 1.1h-1.8a1.5 1.5 0 0 1-1.5-1.1Z");
  const bail = P.d("M15 14a3 3 0 0 1 6 0");
  mk("chore", ["chore", "housework", "chores", "家务", "家务活", "做家务"], [handle, bristle, ...lines, bucket, bail], {
    solid: [bristle, bucket],
    knock: lines,
  });
  alias("chore", "chores");
}
const calendar = look("calendar");
badge(calendar, G.trash, { name: "trash-day", tags: ["trash day", "garbage day", "bin collection", "垃圾日", "收垃圾日", "倒垃圾日"] });
badge(calendar, G.refresh, { name: "recycling-day", tags: ["recycling day", "recycle pickup", "recycling collection", "回收日", "垃圾回收日", "可回收日"] });
badge(calendar, G.house, { name: "calendar-home", tags: ["home calendar", "family calendar", "household schedule", "家庭日历", "家庭日程", "居家日历"] });
badge(look("bell"), G.house, { name: "reminder-home", tags: ["home reminder", "household reminder", "family reminder", "家庭提醒", "居家提醒", "家务提醒"] });
alias("checklist", "checklist-home");

module.exports = { defs, aliases };
