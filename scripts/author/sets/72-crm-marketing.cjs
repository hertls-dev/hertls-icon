// CRM (客户关系) and Marketing (营销) icons.
// Customer variants reuse `user` / `users` with badges; synonyms are aliases (customer -> user,
// contract -> file-contract, marketing / campaign -> megaphone...).
const { P, h: H, rpolyD, clipPrims, withBadge } = require("../lib.cjs");
const core = require("../icons.cjs");
const userSet = require("./30-user-notification.cjs");
const comm = require("./61-comm-content.cjs");

const SYS = ["system"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => coreDefs.find((d) => d.name === name) || userSet.defs.find((d) => d.name === name) || comm.defs.find((d) => d.name === name);
const user = base("user");
const users = base("users");
const mapPin = base("map-pin");
const smartphone = base("smartphone");
const megaphone = base("megaphone");
const phone = base("phone");

const defs = [];
const add = (def) => {
  const full = { categories: SYS, ...def };
  defs.push(full);
  return full;
};
const bands = (h, prims, w) => h.union(prims.map((p) => h.band(p, w)));
const head = (h, pts, r = 1.25) => h.areaD(rpolyD(pts, r));
/** A dot that stays solid at every weight. */
const solidDot = (x, y, r = 1) => [P.circle(x, y, r), P.dot(x, y, 0.25)];

/** Badge with a custom glyph / position (top-right notification dot etc.). */
function customBadge(baseDef, { cx = 18, cy = 18, clip = 6.25, fillClip = 6, secClip = 5.5, stroke, fill }, overrides) {
  const knock = H.disc(cx, cy, clip);
  const clipped = clipPrims(baseDef.stroke, knock);
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke: [...clipped, ...stroke],
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(cx, cy, fillClip)), fill ? fill(h) : bands(h, stroke, 2.5)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(cx, cy, secClip)),
  };
}

// ======================================================================
// CRM
// ======================================================================

// lead: a person coming in
// lead: user + small funnel badge (a prospect entering the sales funnel)
{
  const funnel = rpolyD([[14.75, 15], [21.25, 15], [19, 18], [19, 21], [17, 20], [17, 18]], 0.5);
  const knock = H.disc(18, 18, 6.25);
  const clipped = clipPrims(user.stroke, knock);
  knock.remove();
  add({
    ...user,
    name: "lead",
    tags: ["lead", "prospect", "sales lead", "线索", "潜在客户", "商机线索"],
    stroke: [...clipped, P.d(funnel)],
    fill: (h) => h.union(h.sub(user.fill(h), h.disc(18, 18, 6)), h.areaD(funnel), h.band(P.d(funnel), 1.75)),
    secondary: (h) => h.sub(user.secondary(h), h.disc(18, 18, 5.5)),
  });
}

// ---------- opportunity (gem) ----------
const GEM = rpolyD([[7, 4], [17, 4], [21, 9], [12, 20.5], [3, 9]], 1);
const gemLines = [P.line(3.5, 9, 20.5, 9), P.poly([[8.75, 9], [12, 4.25], [15.25, 9]])];
const gem = add({
  name: "opportunity",
  tags: ["opportunity", "gem", "value", "diamond", "商机", "机会", "钻石"],
  stroke: [P.d(GEM), ...gemLines],
  fill: (h) => h.sub(h.scaled(h.areaD(GEM), 1.08, h.pt(12, 11)), h.band(P.line(2, 9, 22, 9), 1.6), h.band(P.poly([[8.75, 9], [12, 3.75], [15.25, 9]]), 1.6)),
  secondary: (h) => h.areaD(GEM),
});
add(withBadge(gem, "plus", { name: "opportunity-add", tags: ["add opportunity", "new opportunity", "新建商机", "添加商机"] }));

// ---------- deal (handshake) ----------
{
  const overHand =
    "M20.75 6h-2.4a3 3 0 0 1-1.5-.4l-.6-.35a5 5 0 0 0-6 .75L7.5 8.75a1.3 1.3 0 0 0 1.85 1.85l1.4-1.4a2.5 2.5 0 0 1 3.5 0l4.25 4.25a1.3 1.3 0 0 1-1.85 1.85l-2.15-2.15";
  const prims = [
    P.line(3.25, 4.5, 2.25, 13.5),
    P.line(20.75, 4.5, 21.75, 13.5),
    P.line(3.25, 5.5, 9.5, 5.5),
    P.d(overHand),
    P.d("M16.65 15.35a1.3 1.3 0 0 1-1.85 1.85l-1.9-1.9"),
    P.d("M2.25 13.5l6.4 6.4a1.3 1.3 0 0 0 1.85-1.85"),
    P.d("M10.5 18.05l.6.6a1.3 1.3 0 0 0 1.85-1.85l-.6-.6"),
  ];
  const body = [[3.25, 5.5], [10, 5.5], [13, 4.6], [16.25, 5.25], [18.35, 6], [20.75, 6], [21.75, 13.5], [18.6, 13.5], [16.65, 15.35], [12.95, 16.8], [10.5, 18.05], [8.65, 19.9], [2.25, 13.5]];
  const deal = add({
    name: "deal",
    tags: ["deal", "handshake", "agreement", "partnership", "成交", "交易", "握手"],
    stroke: prims,
    fill: (h) =>
      h.sub(
        h.union(new h.paper.Path({ segments: body.map((q) => h.pt(...q)), closed: true }), bands(h, prims, 2.75)),
        h.band(P.d("M14.25 5.15a5 5 0 0 0-4.1.85L7.5 8.75a1.3 1.3 0 0 0 1.85 1.85l1.4-1.4a2.5 2.5 0 0 1 3.5 0l4.25 4.25"), 1.25),
      ),
    secondary: (h) => new h.paper.Path({ segments: body.map((q) => h.pt(...q)), closed: true }),
  });
  add(withBadge(deal, "check", { name: "deal-won", tags: ["deal won", "closed won", "success", "赢单", "成交成功"] }));
  add(withBadge(deal, "x", { name: "deal-lost", tags: ["deal lost", "closed lost", "failed deal", "输单", "丢单"] }));
}

// ---------- sales (bars + trend) ----------
{
  const bars = [P.line(5, 20.5, 5, 16.5), P.line(12, 20.5, 12, 14), P.line(19, 20.5, 19, 11.5)];
  const trend = P.poly([[3.5, 11], [9, 6], [13, 9], [19.5, 3.5]]);
  const tip = P.poly([[15.5, 3.5], [19.5, 3.5], [19.5, 7.5]]);
  add({
    name: "sales",
    tags: ["sales", "revenue", "performance", "销售", "业绩", "营收"],
    stroke: [...bars, trend, tip],
    fill: (h) => h.union(bands(h, bars, 3), h.band(trend, 3), head(h, [[14.5, 2.5], [20.5, 2.5], [20.5, 8.5]], 1)),
    secondary: (h) => h.union(bars.map((p) => h.band(p, 3))),
  });
}

// ---------- pipeline (stage path) ----------
{
  const dividers = [P.poly([[8, 6], [10.5, 12], [8, 18]]), P.poly([[14, 6], [16.5, 12], [14, 18]])];
  add({
    name: "pipeline",
    tags: ["sales pipeline", "stages", "path", "销售管道", "阶段", "流程"],
    stroke: [P.rect(2.5, 6, 19, 12, 3), ...dividers],
    fill: (h) => h.sub(h.rrect(1.75, 5.25, 20.5, 13.5, 3.5), bands(h, [P.poly([[8, 4.5], [10.5, 12], [8, 19.5]]), P.poly([[14, 4.5], [16.5, 12], [14, 19.5]])], 1.75)),
    secondary: (h) => h.rrect(2.5, 6, 19, 12, 3),
  });
}

// ---------- funnel (sales funnel tiers) ----------
{
  const FUN = rpolyD([[3, 4], [21, 4], [14.5, 20], [9.5, 20]], 1.25);
  const tiers = [P.line(5.25, 9.5, 18.75, 9.5), P.line(7.5, 15, 16.5, 15)];
  add({
    name: "funnel",
    tags: ["sales funnel", "conversion funnel", "funnel chart", "漏斗", "销售漏斗", "转化漏斗"],
    stroke: [P.d(FUN), ...tiers],
    fill: (h) => h.sub(h.scaled(h.areaD(FUN), 1.08, h.pt(12, 11.5)), bands(h, [P.line(4, 9.5, 20, 9.5), P.line(6, 15, 18, 15)], 1.75)),
    secondary: (h) => h.areaD(FUN),
  });
}

// ---------- stage (steps) ----------
{
  const STEPS = rpolyD([[3, 20.5], [3, 15], [9, 15], [9, 9.5], [15, 9.5], [15, 4], [21, 4], [21, 20.5]], 1);
  add({
    name: "stage",
    tags: ["stage", "step", "level", "milestone", "阶段", "步骤", "层级"],
    stroke: [P.d(STEPS)],
    fill: (h) => h.union(h.areaD(STEPS), h.band(P.d(STEPS), 1.5)),
    secondary: (h) => h.areaD(STEPS),
  });
}

// follow-up: call back later
add(withBadge(phone, "clock", { name: "follow-up", tags: ["follow up", "callback", "回访", "跟进", "回电"] }));
// visit: checked-in location
add(withBadge(mapPin, "check", { name: "visit", tags: ["customer visit", "check in", "field visit", "拜访", "签到", "上门"] }));

// ---------- meeting (people at a table) ----------
{
  const heads = [P.circle(5, 7.5, 2), P.circle(12, 6, 2), P.circle(19, 7.5, 2)];
  const table = P.rect(2.5, 12, 19, 4, 1.5);
  const legs = [P.line(6, 16, 6, 20.5), P.line(18, 16, 18, 20.5)];
  add({
    name: "meeting",
    tags: ["meeting", "conference", "discussion", "会议", "会面", "洽谈"],
    stroke: [...heads, table, ...legs],
    fill: (h) => h.union(h.disc(5, 7.5, 2.75), h.disc(12, 6, 2.75), h.disc(19, 7.5, 2.75), h.rrect(1.75, 11.25, 20.5, 5.5, 2), bands(h, legs, 2.75)),
    secondary: (h) => h.rrect(2.5, 12, 19, 4, 1.5),
  });
}

// ---------- proposal (presentation easel) ----------
{
  const board = P.rect(3, 3.5, 18, 12, 2);
  const chart = P.poly([[7, 11.5], [10, 8.5], [12.5, 10.5], [17, 7]]);
  const legs = [P.line(10.5, 15.5, 8.5, 21), P.line(13.5, 15.5, 15.5, 21)];
  add({
    name: "proposal",
    tags: ["proposal", "presentation", "pitch", "方案", "提案", "演示"],
    stroke: [board, chart, ...legs],
    fill: (h) => h.union(h.sub(h.rrect(2.25, 2.75, 19.5, 13.5, 2.75), h.band(chart, 1.75)), bands(h, legs, 2.75)),
    secondary: (h) => h.rrect(3, 3.5, 18, 12, 2),
  });
}

// ---------- activity (pulse) ----------
{
  const pulse = P.poly([[2.5, 12], [6.5, 12], [9.5, 5], [14.5, 19], [17.5, 12], [21.5, 12]]);
  add({
    name: "activity",
    tags: ["activity", "pulse", "heartbeat", "monitor", "活动", "动态", "脉搏"],
    stroke: [pulse],
    fill: (h) => h.band(pulse, 3),
    secondary: (h) => h.union(head(h, [[6.5, 12], [9.5, 5], [12, 12]], 0.5), head(h, [[12, 12], [14.5, 19], [17.5, 12]], 0.5)),
  });
}

// ---------- customer-success (smile) ----------
{
  const smile = P.d("M8 14a4.5 4.5 0 0 0 8 0");
  const eyes = [P.dot(9, 9.5, 0.5), P.dot(15, 9.5, 0.5)];
  add({
    name: "customer-success",
    tags: ["satisfaction", "happy customer", "smile", "客户成功", "满意度", "笑脸"],
    stroke: [P.circle(12, 12, 9), smile, ...eyes],
    fill: (h) => h.sub(h.disc(12, 12, 9.75), h.band(smile, 1.75), h.disc(9, 9.5, 1.25), h.disc(15, 9.5, 1.25)),
    secondary: (h) => h.disc(12, 12, 9),
  });
}

add(withBadge(users, "heart", { name: "relationship", tags: ["relationship", "customer relationship", "loyalty", "客户关系", "关系", "维系"] }));
add(withBadge(users, "share", { name: "referral", tags: ["referral", "refer a friend", "invite", "推荐", "转介绍", "邀请好友"] }));

// ======================================================================
// Marketing
// ======================================================================

add(withBadge(megaphone, "plus", { name: "campaign-add", tags: ["new campaign", "add campaign", "新建活动", "创建营销活动"] }));

// ---------- ads ----------
{
  const A = [P.poly([[5.5, 15.5], [7.75, 8.5], [10, 15.5]]), P.line(6.5, 13, 9, 13)];
  const D = P.d("M13.5 8.5v7h1.5a3.5 3.5 0 0 0 0-7Z");
  add({
    name: "ads",
    tags: ["ad", "advertising", "sponsored", "广告", "投放", "推广"],
    stroke: [P.rect(2.5, 5, 19, 14, 2.5), ...A, D],
    fill: (h) => h.sub(h.rrect(1.75, 4.25, 20.5, 15.5, 3), bands(h, A, 1.75), h.band(D, 1.75)),
    secondary: (h) => h.rrect(2.5, 5, 19, 14, 2.5),
  });
}

// ---------- target / conversion ----------
add({
  name: "target",
  tags: ["target", "goal", "bullseye", "aim", "目标", "靶心", "定位"],
  stroke: [P.circle(12, 12, 9), P.circle(12, 12, 5), ...solidDot(12, 12)],
  fill: (h) => h.union(h.sub(h.disc(12, 12, 9.75), h.band(P.circle(12, 12, 5), 1.75)), h.disc(12, 12, 2)),
  secondary: (h) => h.disc(12, 12, 9),
});
{
  const shaft = P.line(10.5, 13.5, 18.5, 5.5);
  const fletch = P.poly([[18.5, 2.5], [18.5, 5.5], [21.5, 5.5]]);
  const outer = P.circle(10.5, 13.5, 7.5);
  const inner = P.circle(10.5, 13.5, 3.5);
  add({
    name: "conversion",
    tags: ["conversion", "hit target", "goal reached", "转化", "命中", "达成"],
    stroke: [outer, inner, shaft, fletch],
    fill: (h) =>
      h.union(h.sub(h.disc(10.5, 13.5, 8.25), h.band(inner, 1.75), h.band(P.line(10.5, 13.5, 20, 4), 1.75)), h.band(shaft, 2.5), h.band(fletch, 2.75)),
    secondary: (h) => h.disc(10.5, 13.5, 7.5),
  });
}

// ---------- segment (exploded pie) ----------
{
  const pie = P.d("M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5Z");
  const slice = P.d("M13.5 3a7.5 7.5 0 0 1 7.5 7.5h-7.5Z");
  add({
    name: "segment",
    tags: ["segment", "segmentation", "slice", "group", "分群", "细分", "人群"],
    stroke: [pie, slice],
    fill: (h) => h.union(h.union(h.areaD(pie.d), h.band(pie, 1.5)), h.union(h.areaD(slice.d), h.band(slice, 1.5))),
    secondary: (h) => h.areaD(slice.d),
  });
}

// ---------- channel (radio tower) ----------
{
  const arcs = [
    P.d("M8.82 5.32a4.5 4.5 0 0 0 0 6.36"),
    P.d("M15.18 5.32a4.5 4.5 0 0 1 0 6.36"),
    P.d("M6.34 2.84a8 8 0 0 0 0 11.32"),
    P.d("M17.66 2.84a8 8 0 0 1 0 11.32"),
  ];
  const mast = P.poly([[8.5, 21], [12, 11.5], [15.5, 21]]);
  add({
    name: "channel",
    tags: ["channel", "distribution", "radio tower", "渠道", "通路", "投放渠道"],
    stroke: [...solidDot(12, 8.5, 1.25), ...arcs, mast],
    fill: (h) => h.union(h.disc(12, 8.5, 2.5), bands(h, arcs, 2.75), h.band(mast, 2.75)),
    secondary: (h) => head(h, [[12, 11.5], [15.5, 21], [8.5, 21]], 0.75),
  });
}

// ---------- social (thumbs up) ----------
{
  const hand = "M7 10.5l3-6.25a2 2 0 0 1 3 .9V9.5h5a2 2 0 0 1 1.95 2.45l-1.6 7A2 2 0 0 1 16.4 20.5H7Z";
  const cuff = P.d("M7 10.5H4.5a1.5 1.5 0 0 0-1.5 1.5v7a1.5 1.5 0 0 0 1.5 1.5H7");
  add({
    name: "social",
    tags: ["social", "like", "thumbs up", "engagement", "社交", "点赞", "互动"],
    stroke: [P.d(hand), cuff],
    fill: (h) => h.sub(h.union(h.scaled(h.areaD(hand), 1.08, h.pt(13, 12.5)), h.rrect(2.25, 9.75, 5.5, 11.5, 2)), h.band(P.line(7, 10, 7, 21.5), 1.5)),
    secondary: (h) => h.areaD(hand),
  });
}

// ---------- email-marketing (bulk mail) ----------
{
  const front = P.rect(2, 8.5, 16, 11.5, 2);
  const flap = P.poly([[2.75, 10], [10, 14.75], [17.25, 10]]);
  const back = P.d("M6.5 4.5H20a2 2 0 0 1 2 2V15");
  add({
    name: "email-marketing",
    tags: ["email marketing", "email campaign", "bulk mail", "newsletter", "邮件营销", "群发邮件", "邮件活动"],
    stroke: [front, flap, back],
    fill: (h) => h.union(h.sub(h.rrect(1.25, 7.75, 17.5, 13, 2.75), h.band(P.poly([[2.75, 10.25], [10, 15], [17.25, 10.25]]), 1.75)), h.band(back, 2.75)),
    secondary: (h) => h.rrect(2, 8.5, 16, 11.5, 2),
  });
}

// ---------- sms (bubble with dots) ----------
{
  const SQ = "M3.5 5.5A2.5 2.5 0 0 1 6 3h12a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 18 17H8l-4.5 3.5Z";
  const dots = [P.dot(8, 10, 0.5), P.dot(12, 10, 0.5), P.dot(16, 10, 0.5)];
  add({
    name: "sms",
    tags: ["sms", "text message", "short message", "短信", "消息", "短消息"],
    stroke: [P.d(SQ), ...dots],
    fill: (h) => h.sub(h.scaled(h.areaD(SQ), 1.08, h.pt(12, 11.5)), h.disc(8, 10, 1.3), h.disc(12, 10, 1.3), h.disc(16, 10, 1.3)),
    secondary: (h) => h.areaD(SQ),
  });
}

// push: phone with a notification dot
add(
  customBadge(
    smartphone,
    { cx: 18, cy: 5, clip: 4, fillClip: 3.75, secClip: 3.5, stroke: solidDot(18, 5, 1.25), fill: (h) => h.disc(18, 5, 2.5) },
    { name: "push", tags: ["push notification", "mobile push", "app push", "推送", "消息推送", "通知"] },
  ),
);

// ---------- acquisition (magnet) ----------
{
  const MAG = "M5 4.5h4v7.5a3 3 0 0 0 6 0V4.5h4V12a7 7 0 0 1-14 0Z";
  const tips = [P.line(5, 8, 9, 8), P.line(15, 8, 19, 8)];
  add({
    name: "acquisition",
    tags: ["acquisition", "attract", "magnet", "lead generation", "获客", "拉新", "吸引"],
    stroke: [P.d(MAG), ...tips],
    fill: (h) => h.sub(h.union(h.areaD(MAG), h.band(P.d(MAG), 1.5)), bands(h, [P.line(4, 8, 10, 8), P.line(14, 8, 20, 8)], 1.5)),
    secondary: (h) => h.areaD(MAG),
  });
}

// ---------- growth (trending up) ----------
{
  const line = P.poly([[3, 17], [9, 11], [13, 15], [21, 7]]);
  const tip = P.poly([[15.5, 7], [21, 7], [21, 12.5]]);
  add({
    name: "growth",
    tags: ["growth", "trending up", "increase", "增长", "上升", "趋势"],
    stroke: [line, tip],
    fill: (h) => h.union(h.band(P.line(3, 17, 9, 11), 3), h.band(P.line(9, 11, 13, 15), 3), h.band(P.line(13, 15, 19, 9), 3), head(h, [[14.5, 6], [22, 6], [22, 13.5]], 1)),
    secondary: (h) => head(h, [[15.5, 7], [21, 7], [21, 12.5]], 0.5),
  });
}

// ---------- a-b-test (A | B) ----------
{
  const A = [P.poly([[2.5, 18.5], [5.5, 5.5], [8.5, 18.5]]), P.line(3.6, 14, 7.4, 14)];
  const B = "M15 5.5h1.75a3.25 3.25 0 0 1 0 6.5H15Zm0 6.5h2.25a3.25 3.25 0 0 1 0 6.5H15Z";
  const div = P.line(12, 3.5, 12, 20.5);
  const prims = [...A, div, P.d("M15 5.5h1.75a3.25 3.25 0 0 1 0 6.5H15Z"), P.d("M15 12h2.25a3.25 3.25 0 0 1 0 6.5H15Z")];
  add({
    name: "a-b-test",
    tags: ["a/b test", "split test", "variant", "ab测试", "对比实验", "分流"],
    stroke: prims,
    fill: (h) => bands(h, prims, 3),
    secondary: (h) => h.areaD(B),
  });
}

// ---------- experiment (flask) ----------
{
  const FLASK = "M10 3.5v6L4.6 18.4A1.75 1.75 0 0 0 6.1 21h11.8a1.75 1.75 0 0 0 1.5-2.6L14 9.5v-6";
  const lip = P.line(8.5, 3.5, 15.5, 3.5);
  const liquid = P.line(7.25, 15, 16.75, 15);
  const body = "M10 3.5v6L4.6 18.4A1.75 1.75 0 0 0 6.1 21h11.8a1.75 1.75 0 0 0 1.5-2.6L14 9.5v-6Z";
  add({
    name: "experiment",
    tags: ["experiment", "lab", "flask", "test", "实验", "试验", "烧瓶"],
    stroke: [P.d(FLASK), lip, liquid],
    fill: (h) => h.sub(h.union(h.areaD(body), h.band(P.d(body), 1.5), h.band(lip, 2.75)), h.band(P.line(5, 15, 19, 15), 1.5)),
    secondary: (h) => h.areaD("M6.4 15h11.2l1.8 3.4A1.75 1.75 0 0 1 17.9 21H6.1a1.75 1.75 0 0 1-1.5-2.6Z"),
  });
}

// ---------- seo / sem (magnifier with trend / dollar) ----------
function lens(name, tags, inner) {
  const ring = P.circle(10.5, 10.5, 7);
  const handle = P.line(15.75, 15.75, 20.5, 20.5);
  add({
    name,
    tags,
    stroke: [ring, handle, ...inner],
    fill: (h) => h.union(h.sub(h.disc(10.5, 10.5, 7.75), bands(h, inner, 1.75)), h.band(handle, 3)),
    secondary: (h) => h.disc(10.5, 10.5, 7),
  });
}
lens("seo", ["seo", "search ranking", "organic search", "搜索优化", "自然排名", "SEO"], [
  P.poly([[7, 12.75], [9.25, 10.25], [11.25, 12], [14, 8.5]]),
]);
lens("sem", ["sem", "paid search", "search ads", "搜索营销", "竞价推广", "SEM"], [
  P.d("M12.75 7.75H10a1.625 1.625 0 0 0 0 3.25h1a1.625 1.625 0 0 1 0 3.25H8.25"),
  P.line(10.5, 6.5, 10.5, 7.75),
  P.line(10.5, 14.25, 10.5, 15.5),
]);

const aliases = {
  lead: ["leads", "prospect"],
  "user-add": ["customer-add"],
  users: ["customer-group"],
  contacts: ["contact"],
  "file-contract": ["contract"],
  "file-invoice": ["quotation"],
  "user-heart": ["retention"],
  megaphone: ["marketing", "campaign"],
  ads: ["advertisement"],
  "users-three": ["audience"],
  "user-square": ["persona"],
  link: ["affiliate"],
  "user-star": ["influencer"],
  // Same bolt as the workflow trigger.
  trigger: ["activation"],
};

module.exports = { defs, aliases };
