// Set 73: Customer Service 客服 (doc §25) + HR 人力资源 (doc §26).
// ticket-* are badge variants of one ticket stub; HR in/out states share two small
// "enter" / "leave" glyphs (arrow into / out of a door bracket) in the badge corner.
// helpdesk / case / feedback / bot / human-service / employee-add / recruitment are aliases.
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");
const core = require("../icons.cjs");
const org = require("./60-org-permission.cjs");
const comm = require("./61-comm-content.cjs");
const userSet = require("./30-user-notification.cjs");

const SYS = ["system"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => coreDefs.find((d) => d.name === name);
const from = (set, name) => set.defs.find((d) => d.name === name);

const defs = [];
const add = (def) => {
  const full = { categories: SYS, ...def };
  defs.push(full);
  return full;
};
const bands = (h, prims, w) => h.union(prims.map((p) => h.band(p, w)));

/** Like withBadge, but with a custom glyph (stroke prims) in the bottom-right badge zone. */
function withGlyph(def, glyph, overrides, clip = 6.25) {
  const knock = H.disc(18, 18, clip);
  const stroke = [...clipPrims(def.stroke, knock), ...glyph];
  knock.remove();
  return {
    ...def,
    ...overrides,
    stroke,
    fill: (h) => h.union(h.sub(def.fill(h), h.disc(18, 18, clip - 0.25)), bands(h, glyph, 2.5)),
    secondary: (h) => h.sub(def.secondary(h), h.disc(18, 18, clip - 0.75)),
  };
}
// Arrow entering a door bracket (clock-in / onboarding) and leaving one (clock-out / offboarding / leave).
const IN = [P.line(14.5, 18, 18.25, 18), P.poly([[16.5, 16.25], [18.25, 18], [16.5, 19.75]]), P.line(21.25, 15, 21.25, 21)];
const OUT = [P.line(14.75, 15, 14.75, 21), P.line(17.75, 18, 21.5, 18), P.poly([[19.75, 16.25], [21.5, 18], [19.75, 19.75]])];
// Crescent moon (overtime): built once with paper, used as a stroke outline.
const MOON = (() => {
  const m = H.sub(H.disc(18, 18, 3.5), H.disc(20.25, 16, 2.9));
  const d = m.getPathData(null, 2);
  m.remove();
  return [P.d(d)];
})();

const starD = (cx, cy, ro, ri, r) =>
  rpolyD(
    Array.from({ length: 10 }, (_, i) => {
      const rr = i % 2 === 0 ? ro : ri;
      const a = ((-90 + i * 36) * Math.PI) / 180;
      return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
    }),
    r,
  );

// ======================================================================
// Customer Service
// ======================================================================

// ---------- ticket: stub with side notches and a perforation ----------
const TICKET = "M4.5 5.5h15a2 2 0 0 1 2 2V10a2 2 0 0 0 0 4v2.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V14a2 2 0 0 0 0-4V7.5a2 2 0 0 1 2-2Z";
const perf = [P.dot(9, 8.5, 0.1), P.dot(9, 12, 0.1), P.dot(9, 15.5, 0.1)];
const ticket = add({
  name: "ticket",
  tags: ["ticket", "support ticket", "issue", "case", "工单", "票据", "服务单"],
  stroke: [P.d(TICKET), ...perf],
  fill: (h) => h.sub(h.scaled(h.areaD(TICKET), 1.07), h.disc(9, 8.5, 1.05), h.disc(9, 12, 1.05), h.disc(9, 15.5, 1.05)),
  secondary: (h) => h.areaD(TICKET),
});
add(withBadge(ticket, "plus", { name: "ticket-add", tags: ["new ticket", "create ticket", "submit ticket", "新建工单", "提交工单"] }));
add(withBadge(ticket, "dot", { name: "ticket-open", tags: ["open ticket", "active ticket", "in progress", "待处理工单", "打开工单", "进行中"] }));
add(withBadge(ticket, "x", { name: "ticket-close", tags: ["close ticket", "closed", "关闭工单", "已关闭"] }));
add(withBadge(ticket, "check", { name: "ticket-resolved", tags: ["resolved", "solved", "ticket done", "已解决", "工单完成"] }));
add(withBadge(ticket, "clock", { name: "ticket-pending", tags: ["pending ticket", "awaiting", "on hold", "挂起工单", "等待中", "待回复"] }));

// ---------- bubbles ----------
const message = from(comm, "message-square");
const SQ = "M3.5 5.5A2.5 2.5 0 0 1 6 3h12a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 18 17H8l-4.5 3.5Z";
const sqFill = (h) => h.scaled(h.areaD(SQ), 1.08, h.pt(12, 11.5));
{
  const bang = [P.line(12, 6.75, 12, 10.25), P.dot(12, 13.5)];
  add({
    name: "complaint",
    tags: ["complaint", "report issue", "grievance", "投诉", "举报", "申诉"],
    stroke: [P.d(SQ), ...bang],
    fill: (h) => h.sub(sqFill(h), h.band(P.line(12, 6.5, 12, 10.5), 2), h.disc(12, 13.5, 1.3)),
    secondary: (h) => h.areaD(SQ),
  });
}
{
  const star = P.d(starD(12, 10.5, 4.7, 2.1, 0.5));
  add({
    name: "rating",
    tags: ["rating", "review", "score", "stars", "评分", "评价", "打分"],
    stroke: [P.d(SQ), star],
    fill: (h) => h.sub(sqFill(h), h.band(star, 1.75)),
    secondary: (h) => h.areaD(SQ),
  });
}
add(withBadge(message, "clock", { name: "response-time", tags: ["response time", "reply time", "first response", "响应时间", "回复时长"] }));
{
  const RD = "M7.88 19.43A8.5 8.5 0 1 0 4.57 16.12L3 21Z";
  const dots = [P.dot(8, 12), P.dot(12, 12), P.dot(16, 12)];
  add({
    name: "live-chat",
    tags: ["live chat", "online chat", "typing", "在线客服", "在线咨询", "实时聊天"],
    stroke: [P.d(RD), ...dots],
    fill: (h) => h.sub(h.scaled(h.areaD(RD), 1.08), h.disc(8, 12, 1.3), h.disc(12, 12, 1.3), h.disc(16, 12, 1.3)),
    secondary: (h) => h.areaD(RD),
  });
}

// ---------- satisfaction: smiley ----------
{
  const smile = P.d("M8.25 14.25c.9 1.5 2.2 2.25 3.75 2.25s2.85-.75 3.75-2.25");
  add({
    name: "satisfaction",
    tags: ["satisfaction", "happy", "csat", "smile", "满意度", "满意", "笑脸"],
    stroke: [P.circle(12, 12, 9), P.dot(9, 9.5, 0.4), P.dot(15, 9.5, 0.4), smile],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.disc(9, 9.5, 1.4), h.disc(15, 9.5, 1.4), h.band(smile, 1.75)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

// ---------- sla: guarantee shield + clock ----------
add(withBadge(from(org, "shield"), "clock", { name: "sla", tags: ["sla", "service level", "guarantee", "服务等级", "服务协议", "时效"] }));

// ======================================================================
// HR
// ======================================================================
const user = base("user");
const clock = base("clock");
const calendar = base("calendar");

// ---------- interview: person + speech bubble ----------
{
  const head = P.circle(8, 10.5, 3.5);
  const body = P.d("M2.5 21c.5-3.1 2.8-5 5.5-5s5 1.9 5.5 5");
  const bubble = "M16 2.5h4a1.5 1.5 0 0 1 1.5 1.5v3.5A1.5 1.5 0 0 1 20 9h-2.5l-3 2.5V4A1.5 1.5 0 0 1 16 2.5Z";
  add({
    name: "interview",
    tags: ["interview", "talk", "candidate", "面试", "面谈", "候选人"],
    stroke: [head, body, P.d(bubble)],
    fill: (h) =>
      h.union(
        h.disc(8, 10.5, 4.25),
        h.areaD("M1.75 20.75c.6-3.6 3.2-5.5 6.25-5.5s5.65 1.9 6.25 5.5a1 1 0 0 1-1 1.25h-10.5a1 1 0 0 1-1-1.25Z"),
        h.scaled(h.areaD(bubble), 1.15, h.pt(18, 6.5)),
      ),
    secondary: (h) => h.disc(8, 10.5, 3.5),
  });
}

add(withBadge(base("mail"), "check", { name: "offer", tags: ["offer", "offer letter", "job offer", "录用通知", "发放offer", "录用"] }));
add(withGlyph(user, IN, { name: "onboarding", tags: ["onboarding", "new hire", "join", "入职", "新员工", "入职办理"] }, 7));
add(withGlyph(user, OUT, { name: "offboarding", tags: ["offboarding", "resign", "leave company", "离职", "离职办理", "辞职"] }, 7));
// attendance: id card + clock (punch card); user + clock is already `guest`.
add(withBadge(from(userSet, "id-card"), "clock", { name: "attendance", tags: ["attendance", "time tracking", "shift", "考勤", "出勤", "打卡记录"] }));
add(withGlyph(clock, IN, { name: "clock-in", tags: ["clock in", "check in", "punch in", "上班打卡", "签到"] }, 7));
add(withGlyph(clock, OUT, { name: "clock-out", tags: ["clock out", "check out", "punch out", "下班打卡", "签退"] }, 7));
add(withGlyph(clock, MOON, { name: "overtime", tags: ["overtime", "extra hours", "night shift", "加班", "加班时长", "夜班"] }));
add(withGlyph(calendar, OUT, { name: "leave", tags: ["leave", "time off", "absence", "请假", "休假", "缺勤"] }, 7));

// ---------- vacation: beach umbrella ----------
{
  const tilt = (d) => {
    const p = new H.paper.Path(d);
    p.rotate(-16, H.pt(12, 21));
    const out = p.getPathData(null, 2);
    p.remove();
    return out;
  };
  const canopy = tilt("M3.75 11.5a8.25 8.25 0 0 1 16.5 0Z");
  const pole = tilt("M12 11.5V21");
  add({
    name: "vacation",
    tags: ["vacation", "holiday", "beach", "annual leave", "度假", "年假", "假期"],
    stroke: [P.d(canopy), P.d(pole), P.line(4, 21, 20, 21)],
    fill: (h) => h.union(h.scaled(h.areaD(canopy), 1.1, h.pt(10, 8)), h.bandD(pole, 2.75), h.band(P.line(4, 21, 20, 21), 2.75)),
    secondary: (h) => h.areaD(canopy),
  });
}

// ---------- business-trip: rolling suitcase ----------
{
  const handle = "M9.5 6.5V4.5A1.5 1.5 0 0 1 11 3h2a1.5 1.5 0 0 1 1.5 1.5v2";
  const stripes = [P.line(10, 10, 10, 15), P.line(14, 10, 14, 15)];
  const wheels = [P.dot(9, 21.25), P.dot(15, 21.25)];
  add({
    name: "business-trip",
    tags: ["business trip", "travel", "luggage", "suitcase", "出差", "差旅", "行李箱"],
    stroke: [P.rect(6, 6.5, 12, 12, 2.5), P.d(handle), ...stripes, ...wheels],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(5.25, 5.75, 13.5, 13.5, 3.25), bands(h, stripes, 1.75)),
        h.bandD(handle, 2.75),
        h.disc(9, 21.25, 1.4),
        h.disc(15, 21.25, 1.4),
      ),
    secondary: (h) => h.rrect(6, 6.5, 12, 12, 2.5),
  });
}

// ---------- money: salary (banknote), bonus, payroll (payslip) ----------
const salary = (() => {
  const corners = [P.dot(6, 12), P.dot(18, 12)];
  return add({
    name: "salary",
    tags: ["salary", "pay", "wage", "cash", "薪资", "工资", "薪酬"],
    stroke: [P.rect(2.5, 6, 19, 12, 2.5), P.circle(12, 12, 2.5), ...corners],
    fill: (h) => h.sub(h.rrect(1.75, 5.25, 20.5, 13.5, 3.25), h.band(P.circle(12, 12, 2.5), 1.75), h.disc(6, 12, 1.15), h.disc(18, 12, 1.15)),
    secondary: (h) => h.rrect(2.5, 6, 19, 12, 2.5),
  });
})();
add(withBadge(salary, "plus", { name: "bonus", tags: ["bonus", "incentive", "extra pay", "奖金", "绩效奖金", "激励"] }));
{
  const sheet = P.rect(4.5, 2.5, 15, 19, 2.5);
  const S = "M14.75 9.25c-.45-1-1.45-1.75-2.75-1.75-1.6 0-2.75.85-2.75 2.1s1.1 1.75 2.75 2.15 2.75.95 2.75 2.2-1.15 2.05-2.75 2.05c-1.3 0-2.3-.7-2.75-1.75";
  const bar = [P.line(12, 5.5, 12, 7.5), P.line(12, 16, 12, 18.5)];
  add({
    name: "payroll",
    tags: ["payroll", "payslip", "pay stub", "工资单", "薪资单", "发薪"],
    stroke: [sheet, P.d(S), ...bar],
    fill: (h) => h.sub(h.rrect(3.75, 1.75, 16.5, 20.5, 3.25), h.bandD(S, 1.75), bands(h, bar, 1.75)),
    secondary: (h) => h.rrect(4.5, 2.5, 15, 19, 2.5),
  });
  // Same payslip with ¥ (one bar, like `cny`) for RMB payroll.
  const yen = [P.poly([[8.5, 6.5], [12, 11], [15.5, 6.5]]), P.line(12, 11, 12, 17.5), P.line(9, 13.5, 15, 13.5)];
  add({
    name: "payroll-cny",
    tags: ["payroll", "payslip", "rmb", "yuan", "工资单", "人民币工资", "发薪"],
    stroke: [sheet, ...yen],
    fill: (h) => h.sub(h.rrect(3.75, 1.75, 16.5, 20.5, 3.25), bands(h, yen, 1.75)),
    secondary: (h) => h.rrect(4.5, 2.5, 15, 19, 2.5),
  });
}

// ---------- benefit: gift box ----------
{
  const lid = P.rect(3, 7.5, 18, 4.5, 1.5);
  const body = "M5 12v6.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V12";
  const ribbon = P.line(12, 7.5, 12, 20.5);
  const bowL = "M12 7.5c-.9-2.6-2.9-4.1-4.3-3.3-1.3.8-.6 3.3 4.3 3.3";
  const bowR = "M12 7.5c.9-2.6 2.9-4.1 4.3-3.3 1.3.8.6 3.3-4.3 3.3";
  add({
    name: "benefit",
    tags: ["benefit", "perks", "welfare", "gift", "福利", "员工福利", "礼品"],
    stroke: [lid, P.d(body), ribbon, P.d(bowL), P.d(bowR)],
    fill: (h) =>
      h.union(
        h.sub(
          h.union(h.rrect(2.25, 6.75, 19.5, 6, 2), h.rrect(4.25, 11, 15.5, 10.25, 2.5)),
          h.band(P.line(2, 12.75, 22, 12.75), 1.5),
          h.band(P.line(12, 6, 12, 22), 1.5),
        ),
        h.bandD(bowL, 2.5),
        h.bandD(bowR, 2.5),
      ),
    secondary: (h) => h.union(h.rrect(3, 7.5, 18, 4.5, 1.5), h.rrect(5, 12, 14, 8.5, 2)),
  });
}

// ---------- performance: rising trend on axes ----------
{
  const axes = "M3.5 3.5v15a2 2 0 0 0 2 2h15";
  const trend = P.poly([[7.5, 15.5], [11, 11.5], [14, 14], [19.5, 7.5]]);
  const head = P.poly([[15.5, 7.5], [19.5, 7.5], [19.5, 11.5]]);
  add({
    name: "performance",
    tags: ["performance", "kpi", "growth", "trend", "绩效", "业绩", "增长"],
    stroke: [P.d(axes), trend, head],
    fill: (h) => h.union(h.bandD(axes, 3), h.band(trend, 3), h.band(head, 3)),
    secondary: (h) => h.areaD("M3.5 20.5V18l4-2.5 3.5-4 3 2.5 5.5-6.5v13Z"),
  });
}

add(withBadge(from(comm, "clipboard"), "star", { name: "evaluation", tags: ["evaluation", "appraisal", "assessment", "review", "考核", "评估", "绩效评估"] }));

// ---------- training: graduation cap ----------
{
  const cap = rpolyD([[12, 5], [22, 10], [12, 15], [2, 10]], 1);
  const body = "M6 12.2v4.3c0 1.65 2.7 3 6 3s6-1.35 6-3v-4.3";
  const tassel = P.line(21, 10.5, 21, 15.5);
  add({
    name: "training",
    tags: ["training", "learning", "course", "education", "培训", "学习", "课程"],
    stroke: [P.d(cap), P.d(body), tassel],
    fill: (h) =>
      h.union(
        h.sub(h.areaD("M5.25 11v5.5c0 2.1 3 3.75 6.75 3.75s6.75-1.65 6.75-3.75V11Z"), h.scaled(h.areaD(cap), 1.3, h.pt(12, 10))),
        h.scaled(h.areaD(cap), 1.08, h.pt(12, 10)),
        h.band(tassel, 2.75),
      ),
    secondary: (h) => h.areaD(cap),
  });
}

module.exports = {
  defs,
  aliases: {
    headset: ["helpdesk"],
    ticket: ["case"],
    comment: ["feedback"],
    robot: ["bot"],
    agent: ["human-service"],
    "user-add": ["employee-add"],
    "user-search": ["recruitment"],
  },
};
