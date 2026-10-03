// Set 63: Time (时间) + Task & Project (任务项目).
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");
const core = require("../icons.cjs");

const SYS = ["system"];
const base = (name) => core.find((d) => d.name === name);
const glyphFill = (prims, w = 3) => (h) => h.union(prims.map((p) => h.band(p, w)));
/** Solid arrowhead: rounded triangle. */
const head = (h, pts, r = 1) => h.areaD(rpolyD(pts, r));

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};

// ======================================================================
// Time
// ======================================================================
const calendar = base("calendar");
const clock = base("clock");

// calendar-day / week / month: what the body highlights
{
  const day = P.rect(9.75, 13, 4.5, 4.5, 1.25);
  add({
    name: "calendar-day",
    tags: ["day", "today", "single day", "日视图", "今天", "某天"],
    stroke: [...calendar.stroke, day],
    fill: (h) => h.sub(calendar.fill(h), h.rrect(9.5, 12.75, 5, 5, 1.25)),
    secondary: calendar.secondary,
  });
  const week = P.rect(6.75, 13, 10.5, 4.5, 1.25);
  add({
    name: "calendar-week",
    tags: ["week", "weekly", "week view", "周视图", "本周", "每周"],
    stroke: [...calendar.stroke, week],
    fill: (h) => h.sub(calendar.fill(h), h.rrect(6.5, 12.75, 11, 5, 1.25)),
    secondary: calendar.secondary,
  });
  const grid = [P.line(3.5, 15.25, 20.5, 15.25), P.line(9.25, 10, 9.25, 20.5), P.line(14.75, 10, 14.75, 20.5)];
  add({
    name: "calendar-month",
    tags: ["month", "monthly", "month view", "月视图", "本月", "每月"],
    stroke: [...calendar.stroke, ...grid],
    fill: (h) =>
      h.sub(
        calendar.fill(h),
        h.band(P.line(5, 15.25, 19, 15.25), 1.5),
        h.band(P.line(9.25, 11.5, 9.25, 19), 1.5),
        h.band(P.line(14.75, 11.5, 14.75, 19), 1.5),
      ),
    secondary: calendar.secondary,
  });
}
add(withBadge(calendar, "plus", { name: "calendar-add", tags: ["add event", "new event", "schedule", "添加日程", "新建日程", "添加日期"] }));
add(withBadge(calendar, "minus", { name: "calendar-remove", tags: ["remove event", "delete event", "移除日程", "删除日程"] }));
add(withBadge(calendar, "check", { name: "calendar-check", tags: ["event done", "confirmed date", "booked", "日程已完成", "已预约", "确认日期"] }));
add(withBadge(calendar, "alert", { name: "deadline", tags: ["due date", "due", "time limit", "截止日期", "到期", "期限"] }));
add(withBadge(clock, "plus", { name: "clock-add", tags: ["add time", "new time slot", "add schedule", "添加时间", "新增时段"] }));

// stopwatch
{
  const hand = P.line(12, 14, 12, 10.75);
  const crown = [P.line(9.5, 2.75, 14.5, 2.75), P.line(12, 2.75, 12, 5)];
  const button = P.line(18.25, 6.25, 19.75, 4.75);
  add({
    name: "stopwatch",
    tags: ["timer", "stopwatch", "time it", "计时器", "秒表", "计时"],
    stroke: [P.circle(12, 14, 8), hand, ...crown, button],
    fill: (h) =>
      h.union(
        h.sub(h.disc(12, 14, 8.75), h.band(P.line(12, 14, 12, 10.5), 2.25)),
        crown.map((p) => h.band(p, 2.75)),
        h.band(button, 2.75),
      ),
    secondary: (h) => h.disc(12, 14, 8),
  });
}

// timeline: vertical track with two event nodes, each with a title + detail line
{
  const nodes = [P.circle(6, 6.5, 2), P.circle(6, 15.5, 2)];
  const track = [P.line(6, 8.5, 6, 13.5), P.line(6, 17.5, 6, 21)];
  const lines = [P.line(11, 6.5, 20.5, 6.5), P.line(11, 10, 16.5, 10), P.line(11, 15.5, 20.5, 15.5), P.line(11, 19, 16.5, 19)];
  add({
    name: "timeline",
    tags: ["activity log", "events", "history", "时间线", "时间轴", "动态"],
    stroke: [...nodes, ...track, ...lines],
    fill: (h) =>
      h.union(
        h.disc(6, 6.5, 3),
        h.disc(6, 15.5, 3),
        h.band(P.line(6, 6.5, 6, 21), 2.5),
        lines.map((p) => h.band(p, 3)),
      ),
    secondary: (h) => h.union(h.disc(6, 6.5, 2), h.disc(6, 15.5, 2)),
  });
}

// timezone: globe + clock
add(withBadge(base("domain"), "clock", { name: "timezone", tags: ["time zone", "world time", "utc", "时区", "世界时间", "国际时间"] }));

// repeat / recurring: loop of two arrows
{
  const top = "M3.5 11.5V10a3.5 3.5 0 0 1 3.5-3.5h12.5";
  const bot = "M20.5 12.5V14a3.5 3.5 0 0 1-3.5 3.5H4.5";
  const headTop = P.poly([[17, 3.5], [20, 6.5], [17, 9.5]]);
  const headBot = P.poly([[7, 14.5], [4, 17.5], [7, 20.5]]);
  add({
    name: "repeat",
    tags: ["loop", "recurring", "repeat", "循环", "重复", "周期"],
    stroke: [P.d(top), headTop, P.d(bot), headBot],
    fill: (h) =>
      h.union(
        h.bandD("M3.5 11.5V10a3.5 3.5 0 0 1 3.5-3.5h11", 3),
        h.bandD("M20.5 12.5V14a3.5 3.5 0 0 1-3.5 3.5h-11", 3),
        head(h, [[16.25, 2.25], [21, 6.5], [16.25, 10.75]]),
        head(h, [[7.75, 13.25], [3, 17.5], [7.75, 21.75]]),
      ),
    secondary: (h) => h.areaD("M3.5 10a3.5 3.5 0 0 1 3.5-3.5h10a3.5 3.5 0 0 1 3.5 3.5v4a3.5 3.5 0 0 1-3.5 3.5H7A3.5 3.5 0 0 1 3.5 14Z"),
  });
}

// ======================================================================
// Task & Project
// ======================================================================

// clipboard family
const board = "M8.5 4.25H7a2.5 2.5 0 0 0-2.5 2.5v12.75a2.5 2.5 0 0 0 2.5 2.5h10a2.5 2.5 0 0 0 2.5-2.5V6.75a2.5 2.5 0 0 0-2.5-2.5h-1.5";
const tab = P.rect(8.5, 2.5, 7, 3.5, 1.25);
const boardArea = (h, g = 0) => h.rrect(4.5 - g, 4.25 - g, 15 + 2 * g, 17.75 + 2 * g, 2.5 + g);
const task = (() => {
  const tick = P.poly([[8.75, 13.75], [11, 16], [15.25, 11.25]]);
  return add({
    name: "task",
    tags: ["task", "to do", "done", "assignment", "任务", "待办", "完成"],
    stroke: [P.d(board), tab, tick],
    fill: (h) => h.union(h.sub(boardArea(h, 0.75), h.rrect(7.75, 1.75, 8.5, 5, 1.75), h.band(tick, 2)), h.rrect(9.25, 1.75, 5.5, 3.5, 1)),
    secondary: (h) => boardArea(h),
  });
})();
add(withBadge(task, "plus", { name: "task-add", tags: ["add task", "new task", "create task", "添加任务", "新建任务"] }));
add(withBadge(task, "edit", { name: "task-edit", tags: ["edit task", "modify task", "编辑任务", "修改任务"] }));
add(withBadge(task, "x", { name: "task-x", tags: ["cancel task", "failed task", "remove task", "取消任务", "任务失败", "删除任务"] }));

// todo: one checked box + one empty box
{
  const box1 = P.rect(3, 3.5, 6.5, 6.5, 1.5);
  const tick = P.poly([[4.75, 6.75], [5.9, 7.9], [7.85, 5.75]]);
  const box2 = P.rect(3, 14, 6.5, 6.5, 1.5);
  const lines = [P.line(13, 6.75, 21, 6.75), P.line(13, 17.25, 21, 17.25)];
  add({
    name: "todo",
    tags: ["to-do list", "pending items", "tasks", "待办", "待办事项", "任务清单"],
    stroke: [box1, tick, box2, ...lines],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(2.25, 2.75, 8, 8, 2), h.band(tick, 1.5)),
        h.sub(h.rrect(2.25, 13.25, 8, 8, 2), h.rrect(4.75, 15.75, 3, 3, 0.5)),
        lines.map((p) => h.band(p, 3)),
      ),
    secondary: (h) => h.union(h.rrect(3, 3.5, 6.5, 6.5, 1.5), h.rrect(3, 14, 6.5, 6.5, 1.5)),
  });
}

// checklist: tick marks + lines
{
  const ticks = [5, 12, 19].map((y) => P.poly([[3, y], [4.75, y + 1.75], [8, y - 1.75]]));
  const lines = [5, 12, 19].map((y) => P.line(12, y, 21, y));
  add({
    name: "checklist",
    tags: ["list checks", "done list", "completed items", "清单", "核对清单", "检查清单"],
    stroke: [...ticks, ...lines],
    fill: glyphFill([...ticks, ...lines]),
    secondary: (h) => h.rrect(10.5, 3, 11.5, 18, 2),
  });
}

// project: folder with kanban bars
const project = (() => {
  const folder = base("folder");
  const bars = [P.line(8, 11, 8, 16.5), P.line(12, 11, 12, 14), P.line(16, 11, 16, 15.25)];
  return add({
    name: "project",
    tags: ["project", "workspace", "folder", "项目", "工程", "项目空间"],
    stroke: [...folder.stroke, ...bars],
    fill: (h) => h.sub(folder.fill(h), bars.map((p) => h.band(p, 1.75))),
    secondary: folder.secondary,
  });
})();
add(withBadge(project, "plus", { name: "project-add", tags: ["new project", "create project", "add project", "新建项目", "添加项目"] }));

// milestone: diamond on a line
{
  const diamond = rpolyD([[12, 5.5], [18.5, 12], [12, 18.5], [5.5, 12]], 1.5);
  const ends = [P.line(2.5, 12, 6.5, 12), P.line(17.5, 12, 21.5, 12)];
  add({
    name: "milestone",
    tags: ["milestone", "key point", "goal", "里程碑", "节点", "关键节点"],
    stroke: [P.d(diamond), ...ends],
    fill: (h) => h.union(h.scaled(h.areaD(diamond), 1.12), ends.map((p) => h.band(p, 3))),
    secondary: (h) => h.areaD(diamond),
  });
}

// roadmap: signpost with two direction boards (plan ahead / which way)
{
  const top = rpolyD([[5, 3.5], [17, 3.5], [19.75, 6.25], [17, 9], [5, 9]], 1.25);
  const low = rpolyD([[19, 12.5], [7, 12.5], [4.25, 15.25], [7, 18], [19, 18]], 1.25);
  const pole = [P.line(12, 9, 12, 12.5), P.line(12, 18, 12, 21.5)];
  add({
    name: "roadmap",
    tags: ["route", "plan", "path", "路线图", "规划", "路线"],
    stroke: [P.d(top), P.d(low), ...pole],
    fill: (h) =>
      h.union(
        h.areaD(top),
        h.band(P.d(top), 1.5),
        h.areaD(low),
        h.band(P.d(low), 1.5),
        h.band(P.line(12, 9, 12, 21.5), 2.75),
      ),
    secondary: (h) => h.union(h.areaD(top), h.areaD(low)),
  });
}

// sprint: one-way cycle arrow around a small goal flag (time-boxed iteration toward a goal)
{
  const arc = "M18.93 8a8 8 0 1 1-6.93-4";
  const arrow = P.poly([[10, 2], [12, 4], [10, 6]]);
  const pole = P.line(10.25, 8.25, 10.25, 15.75);
  const pennant = rpolyD([[10.25, 8.25], [15, 10.5], [10.25, 12.75]], 0.5);
  add({
    name: "sprint",
    tags: ["iteration", "cycle", "agile", "冲刺", "迭代", "敏捷"],
    stroke: [P.d(arc), arrow, pole, P.d(pennant)],
    fill: (h) =>
      h.union(
        h.bandD(arc, 3),
        h.band(arrow, 3),
        h.band(pole, 2.5),
        h.areaD(pennant),
        h.band(P.d(pennant), 1.5),
      ),
    secondary: (h) => h.disc(12, 12, 8),
  });
}

// backlog: a stack of cards
{
  const front = P.rect(2.5, 9.5, 12, 11, 2);
  const mid = P.d("M5.5 6.5h10a2 2 0 0 1 2 2v9");
  const back = P.d("M8.5 3.5h10a2 2 0 0 1 2 2v9");
  add({
    name: "backlog",
    tags: ["queue", "pending work", "stack", "待办池", "需求池", "积压"],
    stroke: [front, mid, back],
    fill: (h) => h.union(h.rrect(1.75, 8.75, 13.5, 12.5, 2.75), h.bandD("M5.5 6.5h10a2 2 0 0 1 2 2v9", 2.5), h.bandD("M8.5 3.5h10a2 2 0 0 1 2 2v9", 2.5)),
    secondary: (h) => h.rrect(2.5, 9.5, 12, 11, 2),
  });
}

// kanban board: frame + three top-aligned cards
{
  const cols = [P.line(8, 7.5, 8, 15.5), P.line(12, 7.5, 12, 11.5), P.line(16, 7.5, 16, 13.5)];
  add({
    name: "kanban",
    tags: ["board", "columns", "cards", "看板", "任务板", "泳道"],
    stroke: [P.rect(3.5, 3.5, 17, 17, 3), ...cols],
    fill: (h) => h.sub(h.rrect(2.75, 2.75, 18.5, 18.5, 3.75), cols.map((p) => h.band(p, 1.75))),
    secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 3),
  });
}

// gantt: axis + staggered bars
{
  const axis = P.poly([[3.5, 3.5], [3.5, 20.5], [20.5, 20.5]]);
  const bars = [P.line(7.5, 6.5, 12.5, 6.5), P.line(10.5, 11, 17, 11), P.line(14, 15.5, 19.5, 15.5)];
  add({
    name: "gantt",
    tags: ["gantt chart", "schedule", "timeline", "甘特图", "进度计划", "排期"],
    stroke: [axis, ...bars],
    fill: glyphFill([axis, ...bars]),
    secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 1),
  });
}

// dependency: A -> B
{
  const a = P.rect(2.5, 3, 7, 6, 2);
  const b = P.rect(14.5, 15, 7, 6, 2);
  const link = "M9.5 6H16a2 2 0 0 1 2 2v4";
  const arrow = P.poly([[15.5, 9.5], [18, 12], [20.5, 9.5]]);
  add({
    name: "dependency",
    tags: ["depends on", "relation", "prerequisite", "依赖", "前置任务", "关联"],
    stroke: [a, b, P.d(link), arrow],
    fill: (h) =>
      h.union(
        h.rrect(1.75, 2.25, 8.5, 7.5, 2.75),
        h.rrect(13.75, 14.25, 8.5, 7.5, 2.75),
        h.bandD("M9.5 6H16a2 2 0 0 1 2 2v2.5", 3),
        head(h, [[14.75, 9], [18, 12.75], [21.25, 9]]),
      ),
    secondary: (h) => h.union(h.rrect(2.5, 3, 7, 6, 2), h.rrect(14.5, 15, 7, 6, 2)),
  });
}

// priority: three ascending bars; inactive bars collapse to a dot on the baseline
{
  const X = [6, 12, 18];
  const TOP = [15, 9.5, 4];
  const BASE = 20;
  for (const [name, n, tags] of [
    ["priority-low", 1, ["low priority", "minor", "低优先级", "低", "次要"]],
    ["priority-medium", 2, ["medium priority", "normal", "中优先级", "中", "一般"]],
    ["priority-high", 3, ["high priority", "urgent", "important", "高优先级", "高", "紧急"]],
  ]) {
    const bars = X.slice(0, n).map((x, i) => P.line(x, BASE, x, TOP[i]));
    const dots = X.slice(n).map((x) => P.dot(x, BASE, 0.5));
    add({
      name,
      tags,
      stroke: [...bars, ...dots],
      fill: (h) => h.union(bars.map((p) => h.band(p, 3.5)), X.slice(n).map((x) => h.disc(x, BASE, 1.75))),
      // Duotone: inactive bars appear as faint full-height ghosts.
      secondary: (h) => h.union(X.map((x, i) => h.band(P.line(x, BASE, x, TOP[i]), i < n ? 2 : 3.5))),
    });
  }
}

// flag: pole + swallowtail pennant
{
  const pennant = rpolyD([[5, 4], [19, 4], [15.5, 8.75], [19, 13.5], [5, 13.5]], 1);
  const pole = P.line(5, 3, 5, 21);
  add({
    name: "flag",
    tags: ["mark", "report", "flagged", "旗帜", "标记", "举报"],
    stroke: [pole, P.d(pennant)],
    fill: (h) => h.union(h.band(pole, 2.75), h.areaD(pennant), h.band(P.d(pennant), 1.5)),
    secondary: (h) => h.areaD(pennant),
  });
}

// assignee: user + pointer cursor badge (this person is picked / designated)
{
  const user = base("user");
  const cursor = rpolyD([[14.75, 14.75], [21.25, 17.25], [18.25, 18.25], [17.25, 21.25]], 0.6);
  const knock = H.disc(18, 18, 6.25);
  const clipped = clipPrims(user.stroke, knock);
  knock.remove();
  add({
    ...user,
    name: "assignee",
    tags: ["assign", "assigned to", "handler", "负责人", "指派", "经办人"],
    stroke: [...clipped, P.d(cursor)],
    fill: (h) => h.union(h.sub(user.fill(h), h.disc(18, 18, 6)), h.areaD(cursor), h.band(P.d(cursor), 1.75)),
    secondary: (h) => h.sub(user.secondary(h), h.disc(18, 18, 5.5)),
  });
}

// progress: bar with partial fill
{
  const inner = P.line(6, 12, 12.5, 12);
  add({
    name: "progress",
    tags: ["progress bar", "percent", "loading", "进度", "进度条", "完成度"],
    stroke: [P.rect(2.5, 8, 19, 8, 4), inner],
    fill: (h) => h.union(h.sub(h.rrect(1.75, 7.25, 20.5, 9.5, 4.75), h.rrect(4, 9.5, 16, 5, 2.5)), h.band(inner, 2.5)),
    secondary: (h) => h.rrect(2.5, 8, 19, 8, 4),
  });
}

// progress-circle: ring + half pie
{
  const pie = "M12 6.5a5.5 5.5 0 0 1 0 11Z";
  add({
    name: "progress-circle",
    tags: ["in progress", "percent", "half done", "进度环", "进行中", "完成度"],
    stroke: [P.circle(12, 12, 9), P.d(pie)],
    fill: (h) => h.union(h.sub(h.disc(12, 12, 10), h.disc(12, 12, 7.5)), h.areaD("M12 5.75a6.25 6.25 0 0 1 0 12.5Z")),
    secondary: (h) => h.areaD(pie),
  });
}

// briefcase
{
  const handle = "M9 6.5V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v1.5";
  const seam = P.line(3, 12.5, 21, 12.5);
  add({
    name: "briefcase",
    tags: ["work", "portfolio", "business", "公文包", "工作", "业务"],
    stroke: [P.rect(3, 6.5, 18, 14, 2.5), P.d(handle), seam],
    fill: (h) => h.union(h.sub(h.rrect(2.25, 5.75, 19.5, 15.5, 3.25), h.band(P.line(1.5, 12.5, 22.5, 12.5), 1.5)), h.bandD(handle, 2.75)),
    secondary: (h) => h.rrect(3, 6.5, 18, 14, 2.5),
  });
}

module.exports = {
  defs,
  aliases: {
    calendar: ["date"],
    expired: ["calendar-x"],
    upcoming: ["schedule"],
    restore: ["history", "recent", "clock-history", "refresh-time"],
    stopwatch: ["timer"],
    waiting: ["countdown", "duration"],
    repeat: ["recurring"],
    task: ["task-check"],
    checklist: ["checklist-done"],
    project: ["projects"],
    briefcase: ["portfolio", "work"],
    kanban: ["board"],
    blocked: ["blocker"],
    "priority-high": ["priority"],
    "user-star": ["owner"],
  },
};
