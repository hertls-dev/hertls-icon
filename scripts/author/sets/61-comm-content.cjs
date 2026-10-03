// Communication (doc §8) and Content (doc §10).
// Bubbles share one square / round outline; comment-* and email-* are badge variants.
// reply / forward / send / page / template reuse existing icons through aliases.
const { P, h: H, rpolyD, clipPrims, withBadge, withSlash } = require("../lib.cjs");
const core = require("../icons.cjs");

const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => coreDefs.find((d) => d.name === name);
const SYS = ["system"];

const defs = [];
const add = (def) => {
  const full = { categories: SYS, ...def };
  defs.push(full);
  return full;
};
const bands = (h, prims, w) => h.union(prims.map((p) => h.band(p, w)));
const glyphFill = (prims, w = 3) => (h) => bands(h, prims, w);
const head = (h, pts, r = 1.25) => h.areaD(rpolyD(pts, r));

// =====================================================================
// Communication
// =====================================================================

// ---------- square bubble / comment ----------
const SQ = "M3.5 5.5A2.5 2.5 0 0 1 6 3h12a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 18 17H8l-4.5 3.5Z";
const sqFill = (h) => h.scaled(h.areaD(SQ), 1.08, h.pt(12, 11.5));
add({
  name: "message-square",
  tags: ["message", "chat", "bubble", "消息", "聊天", "对话"],
  stroke: [P.d(SQ)],
  fill: sqFill,
  secondary: (h) => h.areaD(SQ),
});
const commentLines = [P.line(8, 8, 16, 8), P.line(8, 12, 13, 12)];
const comment = add({
  name: "comment",
  tags: ["comment", "feedback", "remark", "评论", "备注", "反馈"],
  stroke: [P.d(SQ), ...commentLines],
  fill: (h) => h.sub(sqFill(h), bands(h, commentLines, 1.75)),
  secondary: (h) => h.areaD(SQ),
});
add(withBadge(comment, "plus", { name: "comment-add", tags: ["add comment", "new comment", "添加评论", "新建评论"] }));
add(withBadge(comment, "edit", { name: "comment-edit", tags: ["edit comment", "modify remark", "编辑评论", "修改备注"] }));
add(withBadge(comment, "minus", { name: "comment-remove", tags: ["remove comment", "delete comment", "删除评论", "移除评论"] }));

// ---------- round bubble / faq ----------
const RD = "M7.88 19.43A8.5 8.5 0 1 0 4.57 16.12L3 21Z";
const rdFill = (h) => h.scaled(h.areaD(RD), 1.08);
add({
  name: "message-circle",
  tags: ["message", "chat", "conversation", "消息", "聊天", "会话"],
  stroke: [P.d(RD)],
  fill: rdFill,
  secondary: (h) => h.areaD(RD),
});
{
  const q = P.d("M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.25-1 .8-1 1.45v.5");
  add({
    name: "faq",
    tags: ["faq", "questions", "help", "常见问题", "问答", "帮助"],
    stroke: [P.d(RD), q, P.dot(12, 16.5)],
    fill: (h) => h.sub(rdFill(h), h.band(q, 1.75), h.disc(12, 16.5, 1.15)),
    secondary: (h) => h.areaD(RD),
  });
}

// ---------- chats (two bubbles) ----------
{
  const front = "M3 5a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2H7l-4 3.5Z";
  const back = "M18.5 9h.5a2 2 0 0 1 2 2v10l-3.5-3H11a2 2 0 0 1-2-2v-.5";
  const backArea = "M11 9h8a2 2 0 0 1 2 2v10l-3.5-3H11a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z";
  add({
    name: "chats",
    tags: ["conversations", "messages", "discussion", "多人聊天", "会话列表", "讨论"],
    stroke: [P.d(front), P.d(back)],
    fill: (h) =>
      h.union(
        h.sub(h.scaled(h.areaD(backArea), 1.08, h.pt(15, 15)), h.scaled(h.areaD(front), 1.3, h.pt(9.25, 9))),
        h.scaled(h.areaD(front), 1.1, h.pt(9.25, 9.5)),
      ),
    secondary: (h) => h.areaD(front),
  });
}

// ---------- email variants (on the core mail envelope) ----------
const mail = base("mail");
{
  const env = rpolyD([[3, 10], [12, 3.5], [21, 10], [21, 20.5], [3, 20.5]], 2);
  const v = P.poly([[3.5, 11], [12, 16], [20.5, 11]]);
  add({
    name: "email-open",
    tags: ["opened mail", "read mail", "envelope open", "已读邮件", "打开邮件"],
    stroke: [P.d(env), v],
    fill: (h) => h.sub(h.scaled(h.areaD(env), 1.08, h.pt(12, 12.5)), h.band(P.poly([[2, 10.75], [12, 16.25], [22, 10.75]]), 1.75)),
    secondary: (h) => h.areaD(env),
  });
}
add(withBadge(mail, "arrow-right", { name: "email-send", tags: ["send mail", "outgoing mail", "发送邮件", "发件"] }));
add(withBadge(mail, "arrow-down", { name: "email-receive", tags: ["receive mail", "incoming mail", "接收邮件", "收件"] }));
add(withBadge(mail, "edit", { name: "email-draft", tags: ["compose", "mail draft", "write email", "写邮件", "邮件草稿"] }));

// ---------- reply-all (double head on the corner-up-left shaft) ----------
{
  const shaft = P.d("M20.5 20v-6.5A4.5 4.5 0 0 0 16 9H8.5");
  const tipA = P.poly([[12.5, 5], [8.5, 9], [12.5, 13]]);
  const tipB = P.poly([[7.5, 5], [3.5, 9], [7.5, 13]]);
  add({
    name: "reply-all",
    tags: ["reply all", "respond all", "全部回复", "回复全部"],
    stroke: [shaft, tipA, tipB],
    fill: glyphFill([shaft, tipA, tipB], 3),
    secondary: (h) => h.areaD(rpolyD([[12.5, 5], [8.5, 9], [12.5, 13]], 0.5)),
  });
}

// ---------- at-sign ----------
{
  const ring = P.circle(12, 12, 3.75);
  const tail = P.d("M15.75 8.25v4.5a2.75 2.75 0 0 0 5.5 0V12a9.25 9.25 0 1 0-3.6 7.3");
  add({
    name: "at-sign",
    tags: ["at", "mention", "email address", "艾特", "提及", "@"],
    stroke: [ring, tail],
    fill: glyphFill([ring, tail], 2.75),
    secondary: (h) => h.disc(12, 12, 3.75),
  });
}

// ---------- phone family ----------
const PH =
  "M5 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 7 7l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5.5a2 2 0 0 1 2-2Z";
const phFill = (h) => h.scaled(h.areaD(PH), 1.08, h.pt(11.75, 12.25));
const phone = add({
  name: "phone",
  tags: ["phone", "call", "telephone", "电话", "通话", "呼叫"],
  stroke: [P.d(PH)],
  fill: phFill,
  secondary: (h) => h.areaD(PH),
});
function phoneWith(name, tags, extra, extraFill) {
  add({
    name,
    tags,
    stroke: [P.d(PH), ...extra],
    fill: (h) => h.union(phFill(h), extraFill ? extraFill(h) : bands(h, extra, 2.75)),
    secondary: (h) => h.areaD(PH),
  });
}
phoneWith("phone-call", ["calling", "ringing", "active call", "通话中", "来电响铃"], [
  P.d("M14 3a7 7 0 0 1 7 7"),
  P.d("M14 6.75a3.25 3.25 0 0 1 3.25 3.25"),
]);
phoneWith("phone-in", ["incoming call", "received call", "来电", "呼入"], [
  P.line(20.5, 3.5, 14.5, 9.5),
  P.poly([[14.5, 5], [14.5, 9.5], [19, 9.5]]),
]);
phoneWith("phone-out", ["outgoing call", "dial", "去电", "呼出", "拨打"], [
  P.line(14.5, 9.5, 20.5, 3.5),
  P.poly([[16, 3.5], [20.5, 3.5], [20.5, 8]]),
]);
phoneWith("phone-missed", ["missed call", "unanswered", "未接来电", "漏接"], [
  P.line(15.25, 3.5, 20.5, 8.75),
  P.line(20.5, 3.5, 15.25, 8.75),
]);
// The handset runs along the main diagonal, so the slash goes the other way.
{
  const channel = H.band(P.line(22, 2, 2, 22), 4.5);
  const stroke = [...clipPrims(phone.stroke, channel), P.line(20, 4, 4, 20)];
  channel.remove();
  add({
    name: "phone-off",
    tags: ["hang up", "call disabled", "no calls", "挂断", "禁止通话"],
    stroke,
    fill: (h) => h.union(h.sub(phFill(h), h.band(P.line(22.5, 1.5, 1.5, 22.5), 5)), h.band(P.line(20, 4, 4, 20), 2.5)),
    secondary: (h) => h.sub(h.areaD(PH), h.band(P.line(22.5, 1.5, 1.5, 22.5), 4)),
  });
}

// ---------- headset ----------
{
  const band = P.d("M3.5 13.5V12a8.5 8.5 0 0 1 17 0v1.5");
  const cupL = P.rect(3.5, 12, 4.5, 6.5, 1.5);
  const cupR = P.rect(16, 12, 4.5, 6.5, 1.5);
  const boom = P.d("M18.25 18.5v.5a2.5 2.5 0 0 1-2.5 2.5H12.5");
  add({
    name: "headset",
    tags: ["headset", "support", "customer service", "耳麦", "客服", "支持"],
    stroke: [band, cupL, cupR, boom],
    fill: (h) =>
      h.union(h.band(band, 2.75), h.rrect(2.75, 11.25, 6, 8, 2), h.rrect(15.25, 11.25, 6, 8, 2), h.band(boom, 2.75)),
    secondary: (h) => h.union(h.rrect(3.5, 12, 4.5, 6.5, 1.5), h.rrect(16, 12, 4.5, 6.5, 1.5)),
  });
}

// ---------- video call ----------
{
  const body = P.rect(2.5, 6.5, 13, 11, 2.5);
  const lens = "M15.5 10.25l4.75-3a.8.8 0 0 1 1.25.7v8.1a.8.8 0 0 1-1.25.7l-4.75-3Z";
  add({
    name: "video-call",
    tags: ["video call", "video meeting", "camera", "视频通话", "视频会议"],
    stroke: [body, P.d(lens)],
    fill: (h) => h.union(h.rrect(1.75, 5.75, 14.5, 12.5, 3), h.scaled(h.areaD(lens), 1.12, h.pt(18.5, 12))),
    secondary: (h) => h.rrect(2.5, 6.5, 13, 11, 2.5),
  });
}

// ---------- microphone ----------
{
  const capsule = P.rect(9, 2.5, 6, 11.5, 3);
  const cup = P.d("M5.5 11a6.5 6.5 0 0 0 13 0");
  const stem = P.line(12, 17.5, 12, 21);
  const mic = add({
    name: "microphone",
    tags: ["mic", "voice", "record", "audio input", "麦克风", "语音", "录音"],
    stroke: [capsule, cup, stem],
    fill: (h) => h.union(h.rrect(8.25, 1.75, 7.5, 13, 3.75), h.band(cup, 2.75), h.band(stem, 2.75)),
    secondary: (h) => h.rrect(9, 2.5, 6, 11.5, 3),
  });
  add(withSlash(mic, { name: "microphone-off", tags: ["mute", "mic off", "muted", "静音", "关闭麦克风"] }));
}

// ---------- speaker ----------
{
  const cone = rpolyD([[3, 9], [7, 9], [12, 4.5], [12, 19.5], [7, 15], [3, 15]], 1.25);
  const waves = [P.d("M15.5 9a4 4 0 0 1 0 6"), P.d("M18.5 6a8.5 8.5 0 0 1 0 12")];
  add({
    name: "speaker",
    tags: ["speaker", "sound", "volume", "audio", "扬声器", "声音", "音量"],
    stroke: [P.d(cone), ...waves],
    fill: (h) => h.union(h.scaled(h.areaD(cone), 1.1, h.pt(7.5, 12)), bands(h, waves, 2.75)),
    secondary: (h) => h.areaD(cone),
  });
}

// =====================================================================
// Content
// =====================================================================

// ---------- pages (stacked sheets) ----------
{
  const front = P.rect(4, 6.5, 12, 15, 2);
  const back = P.d("M8 2.5h9.5A2.5 2.5 0 0 1 20 5v12.5");
  const lines = [P.line(7.5, 11, 12.5, 11), P.line(7.5, 14.5, 12.5, 14.5), P.line(7.5, 18, 10.5, 18)];
  add({
    name: "pages",
    tags: ["pages", "documents", "page list", "页面", "多页", "页面管理"],
    stroke: [front, back, ...lines],
    fill: (h) => h.union(h.sub(h.rrect(3.25, 5.75, 13.5, 16.5, 2.5), bands(h, lines, 1.75)), h.band(back, 2.75)),
    secondary: (h) => h.rrect(4, 6.5, 12, 15, 2),
  });
}

// ---------- note (sticky note) ----------
{
  const note = "M5.5 3.5h13a2 2 0 0 1 2 2v9l-6 6h-9a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z";
  const fold = "M20.5 14.5h-4a2 2 0 0 0-2 2v4";
  const lines = [P.line(7.5, 8.5, 16.5, 8.5), P.line(7.5, 12.5, 12.5, 12.5)];
  add({
    name: "note",
    tags: ["note", "memo", "sticky note", "笔记", "便签", "备忘"],
    stroke: [P.d(note), P.d(fold), ...lines],
    fill: (h) =>
      h.sub(h.scaled(h.areaD(note), 1.08), h.bandD("M22.5 14.5h-6a2 2 0 0 0-2 2v6", 1.75), bands(h, lines, 1.75)),
    secondary: (h) => h.areaD(note),
  });
}

// ---------- clipboard family ----------
{
  const board = "M8.5 4.5H7a2.5 2.5 0 0 0-2.5 2.5v12A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 17 4.5h-1.5";
  const clip = P.rect(8.5, 2.5, 7, 4, 1.25);
  const solid = (h) =>
    h.union(h.sub(h.rrect(3.75, 3.75, 16.5, 18.5, 3), h.rrect(6.5, 0.5, 11, 8, 2.6)), h.rrect(7.75, 1.75, 8.5, 5.5, 1.75));
  const clipboard = (name, tags, glyph, knock) =>
    add({
      name,
      tags,
      stroke: [P.d(board), clip, ...glyph],
      fill: (h) => (glyph.length ? h.sub(solid(h), knock ? knock(h) : bands(h, glyph, 1.75)) : solid(h)),
      secondary: (h) => h.rrect(4.5, 4.5, 15, 17, 2.5),
    });
  clipboard("clipboard", ["clipboard", "paste board", "剪贴板", "记录板"], []);
  clipboard("clipboard-check", ["checklist done", "task complete", "verified", "已核对", "检查完成"], [
    P.poly([[9, 14], [11.25, 16.25], [15.5, 12]]),
  ]);
  const rows = [10.5, 14, 17.5];
  clipboard(
    "clipboard-list",
    ["checklist", "todo list", "inventory", "清单", "待办列表"],
    rows.flatMap((y) => [P.dot(8.5, y, 0.25), P.line(11.5, y, 15.5, y)]),
    (h) => h.union(rows.flatMap((y) => [h.disc(8.5, y, 1.2), h.band(P.line(11.5, y, 15.5, y), 1.75)])),
  );
  clipboard("clipboard-text", ["clipboard text", "notes", "report", "文本记录", "报告"], [
    P.line(8.5, 10.5, 15.5, 10.5),
    P.line(8.5, 14, 15.5, 14),
    P.line(8.5, 17.5, 12.5, 17.5),
  ]);
}

// ---------- block (cube) ----------
{
  const hex = rpolyD([[12, 2.5], [20.5, 7.25], [20.5, 16.75], [12, 21.5], [3.5, 16.75], [3.5, 7.25]], 1.5);
  const y = [P.poly([[3.9, 7.5], [12, 12], [20.1, 7.5]]), P.line(12, 12, 12, 21.1)];
  add({
    name: "block",
    tags: ["block", "content block", "cube", "区块", "内容块", "模块块"],
    stroke: [P.d(hex), ...y],
    fill: (h) =>
      h.sub(h.scaled(h.areaD(hex), 1.08), h.band(P.poly([[2, 6.7], [12, 12.25], [22, 6.7]]), 1.75), h.band(P.line(12, 12, 12, 23), 1.75)),
    secondary: (h) => h.areaD(rpolyD([[12, 2.5], [20.5, 7.25], [12, 12], [3.5, 7.25]], 1.5)),
  });
}

// ---------- blocks (three joined + one detached) ----------
{
  const ell = rpolyD([[3, 6], [11, 6], [11, 13], [18, 13], [18, 21], [3, 21]], 1.5);
  const inner = [P.line(3, 13, 11, 13), P.line(11, 13, 11, 21)];
  const lone = P.rect(14, 3, 7, 7, 1.5);
  add({
    name: "blocks",
    tags: ["blocks", "widgets", "building blocks", "区块", "积木", "组件库"],
    stroke: [P.d(ell), ...inner, lone],
    fill: (h) =>
      h.union(
        h.sub(h.union(h.areaD(ell), h.band(P.d(ell), 1.5)), h.band(P.line(2, 13, 11, 13), 1.75), h.band(P.line(11, 13, 11, 22), 1.75)),
        h.rrect(13.25, 2.25, 8.5, 8.5, 2),
      ),
    secondary: (h) => h.rrect(14, 3, 7, 7, 1.5),
  });
}

// ---------- component (four diamonds) ----------
{
  const centers = [[12, 6.25], [17.75, 12], [12, 17.75], [6.25, 12]];
  const dia = ([cx, cy]) => rpolyD([[cx, cy - 3.4], [cx + 3.4, cy], [cx, cy + 3.4], [cx - 3.4, cy]], 0.8);
  add({
    name: "component",
    tags: ["component", "ui component", "symbol", "组件", "元件"],
    stroke: centers.map((c) => P.d(dia(c))),
    fill: (h) => h.union(centers.map((c) => h.scaled(h.areaD(dia(c)), 1.25, h.pt(...c)))),
    secondary: (h) => h.union(centers.map((c) => h.areaD(dia(c)))),
  });
}

// ---------- module (puzzle piece) ----------
{
  const piece =
    "M4.5 7H8a2.5 2.5 0 1 1 4 0h3.5A1.5 1.5 0 0 1 17 8.5V12a2.5 2.5 0 1 1 0 4v3.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 19.5v-11A1.5 1.5 0 0 1 4.5 7Z";
  add({
    name: "module",
    tags: ["module", "plugin", "extension", "puzzle", "模块", "插件", "扩展"],
    stroke: [P.d(piece)],
    fill: (h) => h.scaled(h.areaD(piece), 1.08),
    secondary: (h) => h.areaD(piece),
  });
}

// ---------- section ----------
{
  const prims = [P.line(3.5, 4, 20.5, 4), P.rect(3.5, 8, 17, 8, 2), P.line(3.5, 20, 20.5, 20)];
  add({
    name: "section",
    tags: ["section", "content section", "page section", "分区", "区段", "版块"],
    stroke: prims,
    fill: (h) => h.union(h.band(prims[0], 3), h.rrect(2.75, 7.25, 18.5, 9.5, 2.5), h.band(prims[2], 3)),
    secondary: (h) => h.rrect(3.5, 8, 17, 8, 2),
  });
}

// ---------- category (shapes) ----------
{
  const tri = rpolyD([[12, 3], [16.5, 10], [7.5, 10]], 1);
  const prims = [P.d(tri), P.circle(6.5, 17, 3.5), P.rect(14, 13.5, 7, 7, 1.5)];
  add({
    name: "category",
    tags: ["category", "classification", "type", "分类", "类别", "类目"],
    stroke: prims,
    fill: (h) =>
      h.union(h.scaled(h.areaD(tri), 1.2, h.pt(12, 7.5)), h.disc(6.5, 17, 4.25), h.rrect(13.25, 12.75, 8.5, 8.5, 2)),
    secondary: (h) => h.union(h.areaD(tri), h.disc(6.5, 17, 3.5), h.rrect(14, 13.5, 7, 7, 1.5)),
  });
}

// ---------- tag / tags ----------
{
  const tag = rpolyD([[3, 3], [11.5, 3], [21, 12.5], [12.5, 21], [3, 11.5]], 2);
  add({
    name: "tag",
    tags: ["tag", "label", "price tag", "标签", "标记"],
    stroke: [P.d(tag), P.circle(7.75, 7.75, 1.25)],
    fill: (h) => h.sub(h.scaled(h.areaD(tag), 1.08), h.disc(7.75, 7.75, 1.6)),
    secondary: (h) => h.areaD(tag),
  });
  const front = rpolyD([[6.5, 3], [13, 3], [21, 11], [14.5, 17.5], [6.5, 9.5]], 1.75);
  const back = P.poly([[3, 7], [3, 13], [10.5, 20.5]]);
  add({
    name: "tags",
    tags: ["tags", "labels", "metadata", "多标签", "标签管理", "元数据"],
    stroke: [P.d(front), P.circle(10.25, 6.75, 1), back],
    fill: (h) =>
      h.union(h.sub(h.scaled(h.areaD(front), 1.08, h.pt(13.25, 10)), h.disc(10.25, 6.75, 1.35)), h.band(back, 2.75)),
    secondary: (h) => h.areaD(front),
  });
}

// ---------- content (page with media block + text) ----------
{
  const pic = P.rect(7, 6.5, 10, 4, 1);
  const lines = [P.line(7, 14, 17, 14), P.line(7, 17.25, 13, 17.25)];
  add({
    name: "content",
    tags: ["content", "post", "entry", "内容", "内容管理", "条目"],
    stroke: [P.rect(3.5, 3.5, 17, 17, 2.5), pic, ...lines],
    fill: (h) =>
      h.sub(h.rrect(2.75, 2.75, 18.5, 18.5, 3), h.sub(h.rrect(6.1, 5.6, 11.8, 5.8, 1.5), h.rrect(7.9, 7.4, 8.2, 2.2, 0.4)), bands(h, lines, 1.75)),
    secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 2.5),
  });
}

// ---------- content-library (books on a shelf) ----------
{
  const spines = [P.line(4.5, 4, 4.5, 20), P.line(8.5, 7, 8.5, 20), P.line(12.5, 4, 12.5, 20), P.line(16, 6.5, 19.5, 19.5)];
  add({
    name: "content-library",
    tags: ["library", "content library", "collection", "内容库", "资料库", "合集"],
    stroke: spines,
    fill: glyphFill(spines, 3.25),
    secondary: (h) => h.rrect(4.5, 7, 4, 13, 0),
  });
}

// ---------- media-library (stacked pictures) ----------
{
  const front = P.rect(2.5, 7.5, 15, 13, 2.5);
  const back = P.d("M6.5 4H19a2.5 2.5 0 0 1 2.5 2.5v10");
  const sun = P.circle(7, 11.5, 1.25);
  const hills = P.poly([[17.5, 17], [13.5, 13.25], [5.5, 20.5]]);
  add({
    name: "media-library",
    tags: ["media library", "gallery", "assets", "媒体库", "素材库", "图库"],
    stroke: [front, back, sun, hills],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.75, 6.75, 16.5, 14.5, 3), h.disc(7, 11.5, 2), h.band(P.poly([[19, 18.4], [13.5, 13.25], [4.5, 21.6]]), 1.75)),
        h.band(back, 2.75),
      ),
    secondary: (h) => h.rrect(2.5, 7.5, 15, 13, 2.5),
  });
}

// ---------- knowledge-base (open book) ----------
{
  const book =
    "M12 7.5A4 4 0 0 0 8 4H3.5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1H9a3 3 0 0 1 3 2.5 3 3 0 0 1 3-2.5h5.5a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H16a4 4 0 0 0-4 3.5Z";
  add({
    name: "knowledge-base",
    tags: ["knowledge base", "wiki", "docs", "handbook", "知识库", "文档中心", "百科"],
    stroke: [P.d(book), P.line(12, 7.5, 12, 20.5)],
    fill: (h) => h.sub(h.scaled(h.areaD(book), 1.08, h.pt(12, 12.25)), h.band(P.line(12, 7.75, 12, 19.25), 1.75)),
    secondary: (h) => h.areaD(book),
  });
}

// ---------- rich-text ----------
{
  const prims = [
    P.line(3.5, 4, 12.5, 4),
    P.line(8, 4, 8, 12.5),
    P.line(15.5, 4, 20.5, 4),
    P.line(15.5, 8.25, 20.5, 8.25),
    P.line(15.5, 12.5, 20.5, 12.5),
    P.line(3.5, 16.5, 20.5, 16.5),
    P.line(3.5, 20, 14.5, 20),
  ];
  add({
    name: "rich-text",
    tags: ["rich text", "text editor", "formatting", "富文本", "文本编辑", "排版"],
    stroke: prims,
    fill: glyphFill(prims, 3),
    secondary: (h) => h.rrect(3.5, 16.5, 17, 3.5, 0),
  });
}

// ---------- markdown ----------
{
  const m = P.poly([[6, 15], [6, 9], [8.5, 12], [11, 9], [11, 15]]);
  const arrow = [P.line(16.5, 9, 16.5, 15), P.poly([[14.25, 12.75], [16.5, 15], [18.75, 12.75]])];
  add({
    name: "markdown",
    tags: ["markdown", "md", "markup", "Markdown", "标记语言"],
    stroke: [P.rect(2.5, 5.5, 19, 13, 2.5), m, ...arrow],
    fill: (h) => h.sub(h.rrect(1.75, 4.75, 20.5, 14.5, 3), bands(h, [m, ...arrow], 1.75)),
    secondary: (h) => h.rrect(2.5, 5.5, 19, 13, 2.5),
  });
}

// ======================================================================
// Synonyms (aliases, never redrawn)
// ======================================================================
const aliases = {
  "message-square": ["message"],
  "message-circle": ["chat"],
  chats: ["comments"],
  mail: ["email"],
  submit: ["send"],
  "corner-up-left": ["reply"],
  "corner-up-right": ["forward"],
  "at-sign": ["mention"],
  agent: ["customer-service"],
  headset: ["support"],
  "video-call": ["conference"],
  "file-text": ["document"],
  news: ["article"],
  file: ["page"],
  note: ["notes"],
  "file-template": ["template"],
  category: ["categories"],
  tag: ["label"],
  tags: ["metadata"],
  "knowledge-base": ["wiki"],
};

module.exports = { defs, aliases };
