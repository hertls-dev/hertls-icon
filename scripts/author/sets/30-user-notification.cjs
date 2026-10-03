// User (§3) and Notification (§7) icons.
const { P, h: H, rpolyD, paper, clipPrims, withBadge, withSlash } = require("../lib.cjs");
const core = require("../icons.cjs");

const SYS = ["system"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => coreDefs.find((d) => d.name === name);
const user = base("user");
const bell = base("bell");
const mail = base("mail");

const defs = [];
const add = (def) => defs.push(def);

/**
 * Like withBadge, but with a custom glyph and badge position (for glyphs not in lib's BADGES,
 * or badges that sit top-right).
 */
function customBadge(baseDef, { cx = 18, cy = 18, clip = 6.25, fillClip = 6, secClip = 5.5, stroke, fill }, overrides) {
  const knock = H.disc(cx, cy, clip);
  const clipped = clipPrims(baseDef.stroke, knock);
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke: [...clipped, ...stroke],
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(cx, cy, fillClip)), fill ? fill(h) : h.union(stroke.map((p) => h.band(p, 2.5)))),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(cx, cy, secClip)),
  };
}

// ======================================================================
// 3. User
// ======================================================================

// ---------- user-circle / user-square ----------
{
  const head = P.circle(12, 9.75, 3);
  const shoulders = P.d("M6.6 18.55c1.25-2.15 3.1-3.3 5.4-3.3s4.15 1.15 5.4 3.3");
  add({
    name: "user-circle",
    tags: ["avatar", "account", "profile", "头像", "账户", "个人资料"],
    categories: SYS,
    stroke: [P.circle(12, 12, 9), head, shoulders],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.band(head, 1.75), h.band(shoulders, 1.75)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}
{
  const head = P.circle(12, 9.5, 3);
  const shoulders = P.d("M6.75 21c.6-3.1 2.7-5 5.25-5s4.65 1.9 5.25 5");
  add({
    name: "user-square",
    tags: ["avatar", "profile", "contact", "头像", "用户卡片", "方形头像"],
    categories: SYS,
    stroke: [P.rect(3, 3, 18, 18, 3), head, shoulders],
    fill: (h) => h.sub(h.rrect(2.25, 2.25, 19.5, 19.5, 3.75), h.band(head, 1.75), h.band(shoulders, 1.75)),
    secondary: (h) => h.rrect(3, 3, 18, 18, 3),
  });
}

// ---------- user + badge ----------
for (const [name, badge, tags] of [
  ["user-add", "plus", ["add user", "invite", "new member", "添加用户", "邀请", "新增成员"]],
  ["user-remove", "minus", ["remove user", "delete member", "移除用户", "删除成员"]],
  ["user-edit", "edit", ["edit user", "edit profile", "编辑用户", "修改资料"]],
  ["user-check", "check", ["verified user", "approved", "confirm member", "已认证用户", "审核通过"]],
  ["user-x", "x", ["remove user", "block", "reject user", "删除用户", "拒绝", "拉黑"]],
  ["user-lock", "lock", ["locked user", "user locked", "frozen account", "锁定用户", "冻结账户"]],
  ["user-unlock", "unlock", ["unlock user", "unfreeze account", "解锁用户", "解冻账户"]],
  ["user-search", "search", ["find user", "search member", "lookup", "查找用户", "搜索成员"]],
  ["user-settings", "settings", ["user settings", "account settings", "operator", "用户设置", "账户设置", "操作员"]],
  ["user-star", "star", ["vip", "favorite user", "starred member", "重要用户", "星标用户"]],
  ["user-heart", "heart", ["follow", "favorite user", "loyal customer", "关注用户", "喜欢"]],
  ["user-shield", "shield", ["administrator", "admin", "protected user", "管理员", "用户安全"]],
  ["user-warning", "alert", ["user warning", "risky user", "abnormal account", "用户警告", "异常账户"]],
  ["user-question", "question", ["unknown user", "user help", "未知用户", "用户帮助"]],
  ["user-switch", "share", ["switch user", "switch account", "transfer", "切换用户", "切换账号"]],
  ["guest", "clock", ["guest", "visitor", "temporary user", "访客", "游客", "临时用户"]],
]) {
  add(withBadge(user, badge, { name, tags }));
}

/** A solid dot at every stroke weight (a single stroked dot turns into a ring at large radii). */
const solidDot = (x, y) => [P.circle(x, y, 1.25), P.dot(x, y, 0.25)];

add(
  customBadge(
    user,
    { stroke: solidDot(18, 18), fill: (h) => h.disc(18, 18, 2.75) },
    { name: "user-online", tags: ["online", "active user", "available", "在线", "活跃用户"] },
  ),
);
add(
  customBadge(
    user,
    { stroke: [P.circle(18, 18, 2.5)], fill: (h) => h.band(P.circle(18, 18, 2.5), 2.5) },
    { name: "user-offline", tags: ["offline", "inactive user", "away", "离线", "不在线"] },
  ),
);

{
  const crown = rpolyD(
    [
      [15, 21],
      [14.6, 15.25],
      [16.6, 17],
      [18, 14.75],
      [19.4, 17],
      [21.4, 15.25],
      [21, 21],
    ],
    0.5,
  );
  add(
    customBadge(
      user,
      { stroke: [P.d(crown)], fill: (h) => h.union(h.areaD(crown), h.band(P.d(crown), 1)) },
      { name: "super-admin", tags: ["super admin", "owner", "root", "超级管理员", "所有者", "最高权限"] },
    ),
  );
}

// ---------- users-three ----------
{
  const centerHead = P.circle(12, 7.25, 2.75);
  const centerBody = P.d("M6.75 20.5c.45-3.2 2.55-5.25 5.25-5.25s4.8 2.05 5.25 5.25");
  const leftHead = P.circle(4.75, 9.25, 1.75);
  const rightHead = P.circle(19.25, 9.25, 1.75);
  const leftBody = P.d("M2.25 18.5c.2-2 1.3-3.3 2.9-3.6");
  const rightBody = P.d("M21.75 18.5c-.2-2-1.3-3.3-2.9-3.6");
  add({
    name: "users-three",
    tags: ["group", "team", "department", "community", "团队", "部门", "群组"],
    categories: SYS,
    stroke: [centerHead, centerBody, leftHead, rightHead, leftBody, rightBody],
    fill: (h) =>
      h.union(
        h.disc(12, 7.25, 3.5),
        h.areaD("M6 20.25c.5-3.6 2.9-5.75 6-5.75s5.5 2.15 6 5.75a1 1 0 0 1-1 1.25H7a1 1 0 0 1-1-1.25Z"),
        h.disc(4.75, 9.25, 2.4),
        h.disc(19.25, 9.25, 2.4),
        h.band(leftBody, 2.75),
        h.band(rightBody, 2.75),
      ),
    secondary: (h) => h.disc(12, 7.25, 2.75),
  });
}

// ---------- id-card ----------
{
  const head = P.circle(8.25, 10.25, 1.75);
  const shoulders = P.d("M5.25 15.5c.45-1.45 1.55-2.25 3-2.25s2.55.8 3 2.25");
  const l1 = P.line(14.5, 10, 18, 10);
  const l2 = P.line(14.5, 14, 17, 14);
  add({
    name: "id-card",
    tags: ["identity", "contact card", "credential", "身份证", "名片", "证件"],
    categories: SYS,
    stroke: [P.rect(2.5, 5, 19, 14, 2.5), head, shoulders, l1, l2],
    fill: (h) =>
      h.sub(
        h.rrect(1.75, 4.25, 20.5, 15.5, 3),
        h.band(head, 1.75),
        h.disc(8.25, 10.25, 0.9),
        h.band(shoulders, 1.75),
        h.band(l1, 1.75),
        h.band(l2, 1.75),
      ),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 2.5),
  });
}

// ---------- contacts (address book) ----------
{
  const head = P.circle(13, 9.75, 2.5);
  const shoulders = P.d("M9 17c.5-1.95 2-3.1 4-3.1s3.5 1.15 4 3.1");
  const tabs = [P.line(4, 7.5, 6, 7.5), P.line(4, 12, 6, 12), P.line(4, 16.5, 6, 16.5)];
  add({
    name: "contacts",
    tags: ["address book", "contact list", "phonebook", "通讯录", "联系人", "地址簿"],
    categories: SYS,
    stroke: [P.rect(6, 3, 14, 18, 2.5), head, shoulders, ...tabs],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(5.25, 2.25, 15.5, 19.5, 3), h.band(head, 1.75), h.disc(13, 9.75, 1.2), h.band(shoulders, 1.75)),
        ...tabs.map((p) => h.band(p, 2.75)),
      ),
    secondary: (h) => h.rrect(6, 3, 14, 18, 2.5),
  });
}

// ---------- agent (person with headset) ----------
{
  const head = P.circle(12, 9, 3);
  const headset = P.d("M6 12.5V9a6 6 0 0 1 12 0v3.5");
  const mic = P.d("M18 12.5c0 1.3-1 2.1-2.75 2.1");
  const body = P.d("M5 21c.6-2.8 3.5-4.6 7-4.6s6.4 1.8 7 4.6");
  add({
    name: "agent",
    tags: ["customer service", "support", "operator", "headset", "客服", "坐席", "人工服务"],
    categories: SYS,
    stroke: [head, headset, mic, body],
    fill: (h) =>
      h.union(
        h.disc(12, 9, 3.75),
        h.band(headset, 2.75),
        h.band(mic, 2.75),
        h.areaD("M4.3 20.8c.7-3.2 3.8-5.15 7.7-5.15s7 1.95 7.7 5.15a1 1 0 0 1-1 1.2H5.3a1 1 0 0 1-1-1.2Z"),
      ),
    secondary: (h) => h.disc(12, 9, 3),
  });
}

// ======================================================================
// 7. Notification
// ======================================================================

add(withSlash(bell, { name: "bell-off", tags: ["mute", "notifications off", "silent", "免打扰", "关闭通知", "静音"] }));
add(withBadge(bell, "plus", { name: "notification-add", tags: ["add notification", "subscribe", "new alert", "添加通知", "订阅提醒"] }));

// ---------- bell-ring ----------
{
  const scale = (d, s, cx, cy) => {
    const p = paper.PathItem.create(d);
    p.scale(s, new paper.Point(cx, cy));
    const out = p.getPathData(null, 2);
    p.remove();
    return out;
  };
  const body = scale(
    "M6 10a6 6 0 0 1 12 0c0 4.4 1.2 6.2 2.3 7.2a.5.5 0 0 1-.3.8H4a.5.5 0 0 1-.3-.8C4.8 16.2 6 14.4 6 10Z",
    0.85,
    12,
    13,
  );
  const clapper = "M10.25 20.5c.45.75 1.05 1.1 1.75 1.1s1.3-.35 1.75-1.1";
  const ringL = P.d("M2.5 9.25c.15-2.15 1-4 2.5-5.5");
  const ringR = P.d("M21.5 9.25c-.15-2.15-1-4-2.5-5.5");
  add({
    name: "bell-ring",
    tags: ["ringing", "alert", "reminder", "new notification", "响铃", "提醒", "新通知"],
    categories: SYS,
    stroke: [P.d(body), P.d(clapper), ringL, ringR],
    fill: (h) =>
      h.union(
        h.scaled(h.areaD(body), 1.07, h.pt(12, 12)),
        h.areaD("M9.6 20.1h4.8c-.5 1.15-1.35 1.75-2.4 1.75s-1.9-.6-2.4-1.75Z"),
        h.band(ringL, 2.75),
        h.band(ringR, 2.75),
      ),
    secondary: (h) => h.areaD(body),
  });
}

// ---------- alarm clock ----------
const alarm = (() => {
  const hands = P.poly([[12, 9.5], [12, 13], [14.5, 14.5]]);
  const bellsL = P.line(2.75, 6, 5.75, 3);
  const bellsR = P.line(18.25, 3, 21.25, 6);
  const legL = P.line(6.75, 18.5, 5, 20.5);
  const legR = P.line(17.25, 18.5, 19, 20.5);
  return {
    name: "alarm",
    tags: ["alarm clock", "wake up", "reminder", "deadline", "闹钟", "提醒", "定时"],
    categories: SYS,
    stroke: [P.circle(12, 13, 7.5), hands, bellsL, bellsR, legL, legR],
    fill: (h) =>
      h.union(
        h.sub(h.disc(12, 13, 8.25), h.band(P.poly([[12, 9.25], [12, 13], [14.75, 14.6]]), 2)),
        h.band(bellsL, 2.75),
        h.band(bellsR, 2.75),
        h.band(legL, 2.75),
        h.band(legR, 2.75),
      ),
    secondary: (h) => h.disc(12, 13, 7.5),
  };
})();
add(alarm);
add(withBadge(alarm, "plus", { name: "alarm-add", tags: ["add alarm", "new reminder", "添加闹钟", "新建提醒"] }));
add(withSlash(alarm, { name: "alarm-off", tags: ["alarm off", "snooze", "disable reminder", "关闭闹钟", "取消提醒"] }));

// ---------- inbox ----------
{
  const outer = rpolyD([[5.75, 4.5], [18.25, 4.5], [21.5, 12.5], [21.5, 19.5], [2.5, 19.5], [2.5, 12.5]], 2);
  const notch = P.poly([[2.5, 12.5], [7.5, 12.5], [9.25, 15.25], [14.75, 15.25], [16.5, 12.5], [21.5, 12.5]]);
  add({
    name: "inbox",
    tags: ["messages", "tray", "received", "收件箱", "消息", "待办"],
    categories: SYS,
    stroke: [P.d(outer), notch],
    fill: (h) => h.sub(h.scaled(h.areaD(outer), 1.08), h.band(notch, 1.75)),
    secondary: (h) => h.areaD(outer),
  });
}
{
  const tray = "M2.5 13.5v5a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-5";
  const notch = P.poly([[2.5, 13.5], [7.5, 13.5], [9, 16], [15, 16], [16.5, 13.5], [21.5, 13.5]]);
  const trayArea = "M2.5 13.5h5L9 16h6l1.5-2.5h5v5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2Z";
  for (const [name, tags, arrow] of [
    ["inbox-in", ["receive", "incoming", "import", "收件", "接收", "导入"], [P.line(12, 3, 12, 10.5), P.poly([[8.75, 7.25], [12, 10.5], [15.25, 7.25]])]],
    ["inbox-out", ["send", "outgoing", "export", "发件", "发出", "导出"], [P.line(12, 10.5, 12, 3), P.poly([[8.75, 6.25], [12, 3], [15.25, 6.25]])]],
  ]) {
    add({
      name,
      tags,
      categories: SYS,
      stroke: [P.d(tray), notch, ...arrow],
      fill: (h) =>
        h.union(
          h.areaD("M1.75 12.75h6.15L9.4 15.25h5.2l1.5-2.5h6.15v5.75a2.75 2.75 0 0 1-2.75 2.75h-15a2.75 2.75 0 0 1-2.75-2.75Z"),
          ...arrow.map((p) => h.band(p, 2.75)),
        ),
      secondary: (h) => h.areaD(trayArea),
    });
  }
}

// ---------- unread / read ----------
add(
  customBadge(
    mail,
    {
      cx: 19,
      cy: 5,
      clip: 4.75,
      fillClip: 4.5,
      secClip: 4,
      stroke: solidDot(19, 5),
      fill: (h) => h.disc(19, 5, 2.75),
    },
    { name: "unread", tags: ["unread", "new message", "mail unread", "未读", "新消息", "未读邮件"] },
  ),
);
{
  const env = "M3 10.25l7.55-5.6a2.4 2.4 0 0 1 2.9 0L21 10.25v8.25a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5Z";
  const flap = P.poly([[3.5, 10.75], [12, 16.25], [20.5, 10.75]]);
  add({
    name: "read",
    tags: ["read", "opened", "mail open", "已读", "已打开", "已读邮件"],
    categories: SYS,
    stroke: [P.d(env), flap],
    fill: (h) => h.sub(h.scaled(h.areaD(env), 1.08, h.pt(12, 12.75)), h.band(P.poly([[3.25, 11], [12, 16.5], [20.75, 11]]), 1.75)),
    secondary: (h) => h.areaD(env),
  });
}

// ---------- badge-dot / badge-count ----------
{
  const box = { stroke: [P.rect(3.5, 3.5, 17, 17, 3)], fill: (h) => h.rrect(2.75, 2.75, 18.5, 18.5, 3.75), secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 3) };
  add(
    customBadge(
      box,
      { cx: 18.5, cy: 5.5, clip: 4.75, fillClip: 4.5, secClip: 4, stroke: solidDot(18.5, 5.5), fill: (h) => h.disc(18.5, 5.5, 2.75) },
      { name: "badge-dot", tags: ["badge", "dot", "indicator", "new", "徽标", "红点", "小红点"], categories: SYS },
    ),
  );
  const ring = P.circle(17.5, 6.5, 4);
  const one = P.line(17.5, 5.25, 17.5, 7.75);
  add(
    customBadge(
      box,
      {
        cx: 17.5,
        cy: 6.5,
        clip: 6.75,
        fillClip: 6.5,
        secClip: 6,
        stroke: [ring, one],
        fill: (h) => h.sub(h.disc(17.5, 6.5, 4.75), h.band(one, 1.75)),
      },
      { name: "badge-count", tags: ["badge", "count", "number", "unread count", "徽标数", "计数", "未读数"], categories: SYS },
    ),
  );
}

// ---------- megaphone ----------
{
  const horn = rpolyD([[3.5, 9.5], [7, 9.5], [16.5, 5], [16.5, 19], [7, 14.5], [3.5, 14.5]], 1.25);
  const handle = P.line(8, 15, 9.5, 19.5);
  const wave = P.line(20, 9.75, 20, 14.25);
  add({
    name: "megaphone",
    tags: ["announcement", "notice", "promotion", "公告", "喇叭", "宣传"],
    categories: SYS,
    stroke: [P.d(horn), handle, wave],
    fill: (h) => h.union(h.scaled(h.areaD(horn), 1.1, h.pt(10, 12)), h.band(handle, 2.75), h.band(wave, 2.75)),
    secondary: (h) => h.areaD(horn),
  });
}

// ---------- broadcast ----------
{
  const arcs = [
    P.d("M8.46 8.46a5 5 0 0 0 0 7.08"),
    P.d("M15.54 8.46a5 5 0 0 1 0 7.08"),
    P.d("M5.64 5.64a9 9 0 0 0 0 12.72"),
    P.d("M18.36 5.64a9 9 0 0 1 0 12.72"),
  ];
  add({
    name: "broadcast",
    tags: ["broadcast", "signal", "live", "radio", "广播", "直播", "信号"],
    categories: SYS,
    stroke: [P.circle(12, 12, 1.75), ...arcs],
    fill: (h) => h.union(h.disc(12, 12, 2.75), ...arcs.map((p) => h.band(p, 2.75))),
    secondary: (h) => h.disc(12, 12, 5),
  });
}

// ---------- news ----------
{
  const pic = P.rect(7, 7.5, 4, 4, 0.75);
  const lines = [P.line(14.5, 8, 17, 8), P.line(14.5, 11.5, 17, 11.5), P.line(7, 15.5, 17, 15.5)];
  add({
    name: "news",
    tags: ["newspaper", "article", "bulletin", "新闻", "资讯", "报纸"],
    categories: SYS,
    stroke: [P.rect(3.5, 4, 17, 16, 2.5), pic, ...lines],
    fill: (h) =>
      h.sub(
        h.rrect(2.75, 3.25, 18.5, 17.5, 3),
        h.sub(h.rrect(6.1, 6.6, 5.8, 5.8, 1.25), h.rrect(7.9, 8.4, 2.2, 2.2, 0.25)),
        ...lines.map((p) => h.band(p, 1.75)),
      ),
    secondary: (h) => h.rrect(3.5, 4, 17, 16, 2.5),
  });
}

module.exports = {
  defs,
  aliases: {
    user: ["user-filled", "customer", "client", "member", "employee", "staff"],
    "user-circle": ["avatar", "account", "profile"],
    users: ["users-group"],
    "id-card": ["identity", "contact-card"],
    "user-shield": ["administrator"],
    "user-settings": ["operator"],
    guest: ["visitor"],
    bell: ["bell-filled", "notification"],
    "bell-off": ["notification-off"],
    "bell-ring": ["alert", "reminder"],
    "badge-dot": ["badge"],
    megaphone: ["announcement", "notice"],
  },
};
