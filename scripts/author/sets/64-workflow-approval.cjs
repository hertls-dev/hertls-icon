// Set 64: Workflow (§19 工作流) + Approval (§41 审批).
const { P, h: H, rpolyD, clipPrims, withBadge, withSlash } = require("../lib.cjs");
const core = require("../icons.cjs");

const SYS = ["system"];
const coreDefs = Array.isArray(core) ? core : core.defs;
const base = (name) => coreDefs.find((d) => d.name === name);
const user = base("user");

const defs = [];
const add = (def) => {
  defs.push({ categories: SYS, ...def });
  return defs[defs.length - 1];
};
/** Solid version of open strokes. */
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));

/** Like withBadge, but with a custom glyph at the bottom-right badge zone. */
function customBadge(baseDef, stroke, overrides) {
  const knock = H.disc(18, 18, 6.25);
  const clipped = clipPrims(baseDef.stroke, knock);
  knock.remove();
  return {
    ...baseDef,
    ...overrides,
    stroke: [...clipped, ...stroke],
    fill: (h) => h.union(h.sub(baseDef.fill(h), h.disc(18, 18, 6)), bands(h, stroke)),
    secondary: (h) => h.sub(baseDef.secondary(h), h.disc(18, 18, 5.5)),
  };
}
const GLYPH = {
  play: [P.d(rpolyD([[16, 15.25], [21, 18], [16, 20.75]], 0.6))],
  // Mirror of the share badge: a curved arrow pointing back (left).
  undo: [P.d("M21 21v-1.5a3 3 0 0 0-3-3h-3.5"), P.poly([[16.75, 14.25], [14.5, 16.5], [16.75, 18.75]])],
};

// ======================================================================
// 19. Workflow
// ======================================================================

// ---------- workflow: square -> circle -> square -> circle chain ----------
{
  const prims = [
    P.rect(3, 3, 6, 6, 1.5),
    P.line(9, 6, 15, 6),
    P.circle(18, 6, 3),
    P.line(18, 9, 18, 15),
    P.rect(15, 15, 6, 6, 1.5),
    P.line(15, 18, 9, 18),
    P.circle(6, 18, 3),
  ];
  add({
    name: "workflow",
    tags: ["flow", "pipeline", "flowchart", "工作流", "流程", "流程图"],
    stroke: prims,
    fill: (h) =>
      h.union(
        h.rrect(2.25, 2.25, 7.5, 7.5, 2.25),
        h.disc(18, 6, 3.75),
        h.rrect(14.25, 14.25, 7.5, 7.5, 2.25),
        h.disc(6, 18, 3.75),
        bands(h, [P.line(9, 6, 15, 6), P.line(18, 9, 18, 15), P.line(15, 18, 9, 18)]),
      ),
    secondary: (h) => h.union(h.rrect(3, 3, 6, 6, 1.5), h.disc(18, 6, 3), h.rrect(15, 15, 6, 6, 1.5), h.disc(6, 18, 3)),
  });
}

// ---------- node / node-add / node-remove ----------
{
  const stubs = [P.line(12, 2.5, 12, 6.5), P.line(12, 17.5, 12, 21.5)];
  const node = add({
    name: "node",
    tags: ["step", "block", "flow node", "节点", "步骤", "流程节点"],
    stroke: [P.rect(4.5, 6.5, 15, 11, 2.5), ...stubs],
    fill: (h) => h.union(h.rrect(3.75, 5.75, 16.5, 12.5, 3.25), bands(h, stubs)),
    secondary: (h) => h.rrect(4.5, 6.5, 15, 11, 2.5),
  });
  add(withBadge(node, "plus", { name: "node-add", tags: ["add node", "add step", "insert node", "添加节点", "新增步骤"] }));
  add(withBadge(node, "minus", { name: "node-remove", tags: ["remove node", "delete step", "删除节点", "移除步骤"] }));
}

// ---------- connection: two nodes joined by an edge ----------
add({
  name: "connection",
  tags: ["edge", "link nodes", "connector", "连线", "连接", "关联"],
  stroke: [P.circle(6, 18, 3.5), P.line(8.47, 15.53, 15.53, 8.47), P.circle(18, 6, 3.5)],
  fill: (h) => h.union(h.disc(6, 18, 4.25), h.disc(18, 6, 4.25), h.band(P.line(8, 16, 16, 8), 2.5)),
  secondary: (h) => h.union(h.disc(6, 18, 3.5), h.disc(18, 6, 3.5)),
});

// ---------- fork: one node splits into two ----------
{
  const lines = [
    P.line(12, 8, 12, 10.5),
    P.d("M12 10.5c0 1.1-.9 2-2 2H8a2 2 0 0 0-2 2V16"),
    P.d("M12 10.5c0 1.1.9 2 2 2h2a2 2 0 0 1 2 2V16"),
  ];
  add({
    name: "fork",
    tags: ["split", "parallel", "diverge", "分叉", "并行", "分流"],
    stroke: [P.circle(12, 5.5, 2.5), ...lines, P.circle(6, 18.5, 2.5), P.circle(18, 18.5, 2.5)],
    fill: (h) => h.union(h.disc(12, 5.5, 3.25), h.disc(6, 18.5, 3.25), h.disc(18, 18.5, 3.25), bands(h, lines)),
    secondary: (h) => h.union(h.disc(12, 5.5, 2.5), h.disc(6, 18.5, 2.5), h.disc(18, 18.5, 2.5)),
  });
}

// ---------- route: winding path between two points ----------
{
  const path = P.d("M8 18.5h8.75a3.25 3.25 0 0 0 0-6.5h-9.5a3.25 3.25 0 0 1 0-6.5H16");
  add({
    name: "route",
    tags: ["path", "routing", "itinerary", "路由", "路径", "路线"],
    stroke: [P.circle(5.5, 18.5, 2.5), path, P.circle(18.5, 5.5, 2.5)],
    fill: (h) => h.union(h.disc(5.5, 18.5, 3.25), h.disc(18.5, 5.5, 3.25), h.band(path, 2.5)),
    secondary: (h) => h.union(h.disc(5.5, 18.5, 2.5), h.disc(18.5, 5.5, 2.5)),
  });
}

// ---------- trigger: lightning bolt ----------
const boltPts = [[13.5, 2.5], [4.5, 13.5], [11.5, 13.5], [10.5, 21.5], [19.5, 10.5], [12.5, 10.5]];
add({
  name: "trigger",
  tags: ["event", "zap", "fire", "触发器", "触发", "事件"],
  stroke: [P.d(rpolyD(boltPts, 1))],
  fill: (h) => h.scaled(h.areaD(rpolyD(boltPts, 1)), 1.12, h.pt(12, 12)),
  secondary: (h) => h.areaD(rpolyD(boltPts, 1)),
});

// ---------- automation: cycle arrows around a bolt ----------
{
  const arcs = [
    P.d("M20.5 10.5A8.75 8.75 0 0 0 5.5 6.25"),
    P.poly([[5.25, 3], [5.25, 6.5], [8.75, 6.5]]),
    P.d("M3.5 13.5A8.75 8.75 0 0 0 18.5 17.75"),
    P.poly([[18.75, 21], [18.75, 17.5], [15.25, 17.5]]),
  ];
  const bolt = [[12.75, 7], [8.75, 12.5], [12, 12.5], [11.25, 17], [15.25, 11.5], [12, 11.5]];
  add({
    name: "automation",
    tags: ["automate", "auto", "auto trigger", "自动化", "自动执行", "自动触发"],
    stroke: [...arcs, P.d(rpolyD(bolt, 0.6))],
    fill: (h) => h.union(bands(h, arcs), h.sub(h.disc(12, 12, 6.5), h.scaled(h.areaD(rpolyD(bolt, 0.6)), 1.1, h.pt(12, 12)))),
    secondary: (h) => h.disc(12, 12, 7.75),
  });
}

// ---------- action: workflow action block (square + play) ----------
{
  const play = rpolyD([[10, 8.5], [15.5, 12], [10, 15.5]], 0.8);
  add({
    name: "action",
    tags: ["do", "execute step", "task", "动作", "操作", "执行"],
    stroke: [P.rect(3.5, 3.5, 17, 17, 3), P.d(play)],
    fill: (h) => h.sub(h.rrect(2.75, 2.75, 18.5, 18.5, 3.75), h.scaled(h.areaD(play), 1.2, h.pt(12, 12))),
    secondary: (h) => h.rrect(3.5, 3.5, 17, 17, 3),
  });
}

// ---------- condition-if: decision diamond with two branches ----------
{
  const diamond = rpolyD([[12, 3], [16.5, 7.5], [12, 12], [7.5, 7.5]], 1);
  const branches = [
    P.d("M7.5 7.5H6a2 2 0 0 0-2 2V20"),
    P.d("M16.5 7.5H18a2 2 0 0 1 2 2V20"),
    P.poly([[2, 18], [4, 20], [6, 18]]),
    P.poly([[18, 18], [20, 20], [22, 18]]),
  ];
  add({
    name: "condition-if",
    tags: ["if", "decision", "condition", "条件", "判断", "分支"],
    stroke: [P.d(diamond), ...branches],
    fill: (h) => h.union(h.scaled(h.areaD(diamond), 1.25, h.pt(12, 7.5)), bands(h, branches)),
    secondary: (h) => h.areaD(diamond),
  });
}

// ---------- loop: one-way rounded loop ----------
{
  const loop = P.d("M16 6a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h4");
  const head = P.poly([[9.5, 3.5], [12, 6], [9.5, 8.5]]);
  add({
    name: "loop",
    tags: ["iterate", "cycle", "for each", "循环", "迭代", "重复执行"],
    stroke: [loop, head],
    fill: (h) => bands(h, [loop, head], 3),
    secondary: (h) => h.rrect(4, 6, 16, 12, 4),
  });
}

// ---------- delay: stopwatch ----------
add({
  name: "delay",
  tags: ["timer", "postpone", "sleep", "延迟", "延时", "定时"],
  stroke: [P.circle(12, 13.5, 7.5), P.line(10, 2.5, 14, 2.5), P.line(12, 13.5, 12, 9.5), P.line(18, 6.5, 19.25, 5.25)],
  fill: (h) =>
    h.union(
      h.sub(h.disc(12, 13.5, 8.25), h.band(P.line(12, 13.5, 12, 9.5), 1.75)),
      bands(h, [P.line(10, 2.5, 14, 2.5), P.line(18, 6.5, 19.25, 5.25)]),
    ),
  secondary: (h) => h.disc(12, 13.5, 7.5),
});

// ---------- robot ----------
add({
  name: "robot",
  tags: ["bot", "automation bot", "assistant", "机器人", "自动化", "助手"],
  stroke: [
    P.rect(5, 8, 14, 12, 3),
    P.line(12, 8, 12, 5),
    P.dot(12, 3.75, 0.5),
    P.line(2, 12.5, 2, 15.5),
    P.line(22, 12.5, 22, 15.5),
    P.dot(9.25, 13.5, 0.5),
    P.dot(14.75, 13.5, 0.5),
  ],
  fill: (h) =>
    h.union(
      h.sub(h.rrect(4.25, 7.25, 15.5, 13.5, 3.75), h.disc(9.25, 13.5, 1.5), h.disc(14.75, 13.5, 1.5)),
      bands(h, [P.line(12, 8, 12, 5), P.line(2, 12.5, 2, 15.5), P.line(22, 12.5, 22, 15.5)]),
      h.disc(12, 3.75, 1.75),
    ),
  secondary: (h) => h.rrect(5, 8, 14, 12, 3),
});

// ---------- process-running / process-stop (process mirrored so the badge corner is free) ----------
{
  const proc = {
    name: "process-base",
    tags: [],
    stroke: [P.rect(3, 14.5, 6.5, 6.5, 1.5), P.rect(14.5, 3, 6.5, 6.5, 1.5), P.d("M6.25 14.5V8.25a2 2 0 0 1 2-2h6.25")],
    fill: (h) =>
      h.union(h.rrect(2.25, 13.75, 8, 8, 2.25), h.rrect(13.75, 2.25, 8, 8, 2.25), h.band(P.d("M6.25 14.5V8.25a2 2 0 0 1 2-2h6.25"), 2.5)),
    secondary: (h) => h.union(h.rrect(3, 14.5, 6.5, 6.5, 1.5), h.rrect(14.5, 3, 6.5, 6.5, 1.5)),
  };
  add(customBadge(proc, GLYPH.play, { name: "process-running", tags: ["process running", "in progress", "流程运行中", "进行中", "执行中"] }));
  add(withBadge(proc, "x", { name: "process-stop", tags: ["stop process", "terminate flow", "流程停止", "终止流程", "停止"] }));
}

// ======================================================================
// 41. Approval
// ======================================================================

// ---------- clipboard family ----------
const clipBody = P.d("M8.5 4.25H6a2 2 0 0 0-2 2V19.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6.25a2 2 0 0 0-2-2h-2.5");
const clipTab = P.rect(8.5, 2.5, 7, 3.5, 1);
const clipFill = (h) => h.union(h.sub(h.rrect(3.25, 3.5, 17.5, 18.75, 2.75), h.rrect(6.75, 0.75, 10.5, 7, 2.75)), h.rrect(7.75, 1.75, 8.5, 5, 1.75));
const clipSecondary = (h) => h.rrect(4, 4.25, 16, 17.25, 2);

{
  const check = P.poly([[8.5, 13.75], [11, 16.25], [15.5, 11.5]]);
  add({
    name: "approval",
    tags: ["approval form", "request", "审批", "审批单", "申请"],
    stroke: [clipBody, clipTab, check],
    fill: (h) => h.sub(clipFill(h), h.band(check, 1.75)),
    secondary: clipSecondary,
  });
}
const clipLines = {
  name: "clipboard-lines",
  tags: [],
  stroke: [clipBody, clipTab, P.line(8, 11, 16, 11), P.line(8, 15, 12, 15)],
  fill: (h) => h.sub(clipFill(h), h.band(P.line(8, 11, 16, 11), 1.75), h.band(P.line(8, 15, 12, 15), 1.75)),
  secondary: clipSecondary,
};
add(withBadge(clipLines, "clock", { name: "pending-approval", tags: ["awaiting approval", "pending review", "待审批", "审批中", "待审核"] }));
add(withBadge(clipLines, "search", { name: "review", tags: ["audit", "inspect", "check request", "审核", "复核", "评审"] }));
add(customBadge(clipLines, GLYPH.undo, { name: "withdraw", tags: ["recall", "retract", "take back", "撤回", "撤销申请", "收回"] }));

// ---------- approve / reject / revoke: seal badge ----------
{
  const sealPts = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? 9.5 : 7.9;
    const a = ((-90 + i * 22.5) * Math.PI) / 180;
    return [12 + r * Math.cos(a), 12 + r * Math.sin(a)];
  });
  const seal = rpolyD(sealPts, 1.2);
  const sealDef = (name, tags, marks) =>
    add({
      name,
      tags,
      stroke: [P.d(seal), ...marks],
      fill: (h) => h.sub(h.scaled(h.areaD(seal), 1.08), bands(h, marks, 1.75)),
      secondary: (h) => h.areaD(seal),
    });
  const approve = sealDef("approve", ["approved", "pass", "accept", "同意", "通过", "批准"], [P.poly([[8.5, 12.25], [11, 14.75], [15.5, 10]])]);
  sealDef("reject", ["deny", "decline", "refuse", "拒绝", "驳回", "不通过"], [P.line(9.5, 9.5, 14.5, 14.5), P.line(14.5, 9.5, 9.5, 14.5)]);
  add(withSlash(approve, { name: "revoke", tags: ["revoke approval", "rescind", "cancel authorization", "撤销", "撤销审批", "作废"] }));
}

// ---------- approval-history: counter-clockwise arrow around a check ----------
{
  const arc = P.d("M4.5 12A7.5 7.5 0 1 0 6.7 6.7");
  const head = P.poly([[6.7, 4], [6.7, 6.7], [9.4, 6.7]]);
  const check = P.poly([[9, 12.25], [11.25, 14.5], [15.25, 10.25]]);
  add({
    name: "approval-history",
    tags: ["approval log", "approval record", "审批记录", "审批历史", "历史"],
    stroke: [arc, head, check],
    fill: (h) => h.union(h.sub(h.disc(12, 12, 8.25), h.band(check, 1.75)), h.band(head, 2.5)),
    secondary: (h) => h.disc(12, 12, 7.5),
  });
}

// ---------- transfer (user + arrow) ----------
add(withBadge(user, "arrow-right", { name: "transfer", tags: ["forward", "hand over", "reassign", "转交", "转办", "移交"] }));

// ---------- stamp ----------
{
  const knob = P.d("M9.5 13v-2.4a3.5 3.5 0 1 1 5 0V13");
  add({
    name: "stamp",
    tags: ["seal", "chop", "official stamp", "盖章", "印章", "公章"],
    stroke: [knob, P.rect(4, 13, 16, 5, 1.5), P.line(5, 21, 19, 21)],
    fill: (h) =>
      h.union(
        h.areaD("M8.75 13.5v-2.6a4.25 4.25 0 1 1 6.5 0v2.6Z"),
        h.rrect(3.25, 12.25, 17.5, 6.5, 2.25),
        h.band(P.line(5, 21, 19, 21), 2.5),
      ),
    secondary: (h) => h.union(h.rrect(4, 13, 16, 5, 1.5), h.areaD("M9.5 13v-2.4a3.5 3.5 0 1 1 5 0V13Z")),
  });
}

// ---------- signature / sign-off / add-sign / countersign ----------
{
  const scribble = P.d("M3 15.5c1.5-3 3.5-8.5 5.5-8.5 1.75 0 .25 8.5 2 8.5 1.5 0 2.25-4 3.75-4 1.25 0 .75 3.25 2 3.25 1 0 1.75-1.25 2.75-1.25");
  const baseLine = P.line(3, 20, 21, 20);
  const signature = add({
    name: "signature",
    tags: ["sign", "autograph", "e-signature", "签名", "签字", "电子签名"],
    stroke: [scribble, baseLine],
    fill: (h) => bands(h, [scribble, baseLine], 3),
    secondary: (h) => h.rrect(3, 5, 18, 12, 2.5),
  });
  add(withBadge(signature, "check", { name: "sign-off", tags: ["final approval", "signed", "签核", "签批", "已签署"] }));
  add(withBadge(signature, "plus", { name: "add-sign", tags: ["add signer", "add approver", "加签", "添加审批人"] }));

  const sc = (x, y) => P.d(`M${x} ${y}c1-2 2.25-5 3.5-5 1.1 0 .15 5 1.25 5 1 0 1.5-2.25 2.5-2.25.9 0 .5 2 1.5 2`);
  const s1 = sc(3, 8.5);
  const s2 = sc(11.25, 17);
  const l1 = P.line(3, 11.5, 10.5, 11.5);
  const l2 = P.line(11, 20.5, 21, 20.5);
  add({
    name: "countersign",
    tags: ["joint sign", "co-sign", "multi-party", "会签", "联签", "共同签署"],
    stroke: [s1, l1, s2, l2],
    fill: (h) => bands(h, [s1, l1, s2, l2], 2.75),
    secondary: (h) => h.union(h.rrect(2.5, 3, 10, 7, 2), h.rrect(9.5, 12, 11.5, 7, 2)),
  });
}

module.exports = {
  defs,
  aliases: {
    workflow: ["flow"],
    automation: ["automate", "trigger-auto"],
    waiting: ["wait"],
    signature: ["sign"],
    transfer: ["delegate", "handoff"],
    "user-check": ["reviewer"],
    "copy-to": ["cc"],
  },
};
