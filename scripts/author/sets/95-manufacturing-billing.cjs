// Set 95: Manufacturing (制造) + Billing / SaaS.
const { P, h: H, rpolyD, withBadge } = require("../lib.cjs");
const find = (file, name) => require(file).defs.find((d) => d.name === name);
const cube = find("./62-editor-search-data.cjs", "cube");
const clipboard = find("./61-comm-content.cjs", "clipboard");
const repeat = find("./63-time-task.cjs", "repeat");

const SYS = ["system"];
const defs = [];
const add = (def) => {
  const full = { categories: SYS, ...def };
  defs.push(full);
  return full;
};
const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
void H;

// ======================================================================
// Manufacturing
// ======================================================================

// ---------- production-line: conveyor belt carrying two boxes ----------
{
  const belt = P.rect(2.5, 14.5, 19, 6.5, 3.25);
  const rollers = [P.dot(6.25, 17.75), P.dot(12, 17.75), P.dot(17.75, 17.75)];
  const boxes = [P.rect(4, 4.5, 7, 7, 1.5), P.rect(14, 7, 6, 4.5, 1.5)];
  add({
    name: "production-line",
    tags: ["production line", "conveyor", "assembly line", "生产线", "流水线", "传送带"],
    stroke: [belt, ...rollers, ...boxes],
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.75, 13.75, 20.5, 8, 4), rollers.map((p) => h.disc(p.x, p.y, 1))),
        h.rrect(3.25, 3.75, 8.5, 8.5, 2.25),
        h.rrect(13.25, 6.25, 7.5, 6, 2.25),
      ),
    secondary: (h) => h.union(h.area(belt), h.area(boxes[0]), h.area(boxes[1])),
  });
}

// ---------- assembly: two stacked building bricks ----------
{
  const bottom = P.rect(3, 15, 18, 6, 1.5);
  const top = P.rect(3, 7, 11, 5, 1.5);
  const stud = (x, yb) => P.poly([[x, yb], [x, yb - 2.5], [x + 2.5, yb - 2.5], [x + 2.5, yb]]);
  const studs = [stud(4.75, 7), stud(9.75, 7), stud(17, 15)];
  add({
    name: "assembly",
    tags: ["assembly", "assemble", "build", "parts", "装配", "组装", "组件装配"],
    stroke: [bottom, top, ...studs],
    fill: (h) =>
      h.union(
        h.rrect(2.25, 14.25, 19.5, 7.5, 2.25),
        h.rrect(2.25, 6.25, 12.5, 6.5, 2.25),
        h.rrect(4, 3.25, 4, 4, 1),
        h.rrect(9, 3.25, 4, 4, 1),
        h.rrect(16, 11.25, 4.5, 4, 1),
      ),
    secondary: (h) => h.union(h.area(bottom), h.area(top)),
  });
}

// ---------- quality: medal with a check ----------
{
  const ring = P.circle(12, 9.5, 6.5);
  const ribbonPts = [[8.5, 15], [7.5, 21.5], [12, 19.25], [16.5, 21.5], [15.5, 15]];
  const ribbon = P.poly(ribbonPts);
  const check = P.poly([[9.25, 9.75], [11.25, 11.75], [14.75, 8]]);
  add({
    name: "quality",
    tags: ["quality", "qc", "quality control", "award", "质量", "质检", "品质"],
    stroke: [ring, ribbon, check],
    fill: (h) =>
      h.union(
        h.sub(h.disc(12, 9.5, 7.75), h.band(check, 1.75)),
        h.sub(h.union(h.area(P.poly(ribbonPts, true)), h.band(ribbon, 2.5)), h.disc(12, 9.5, 8.75)),
      ),
    secondary: (h) => h.disc(12, 9.5, 6.5),
  });
}

// ---------- defect: part (cube) with an alert ----------
add(withBadge(cube, "alert", { name: "defect", tags: ["defect", "defective", "nonconformance", "缺陷", "不良品", "次品"] }));

// ---------- work-order: clipboard with a gear ----------
add(withBadge(clipboard, "settings", { name: "work-order", tags: ["work order", "job order", "manufacturing order", "工单", "生产工单", "派工单"] }));

// ---------- sensor: device emitting a signal upward ----------
{
  const body = P.rect(6.5, 12.5, 11, 8.5, 2);
  const lens = P.circle(12, 16.75, 1);
  const arcs = [P.d("M9 9.25a4.25 4.25 0 0 1 6 0"), P.d("M6.5 6a7.75 7.75 0 0 1 11 0")];
  add({
    name: "sensor",
    tags: ["sensor", "detector", "probe", "传感器", "感应器", "探测器"],
    stroke: [body, lens, ...arcs],
    fill: (h) => h.union(h.sub(h.rrect(5.75, 11.75, 12.5, 10, 2.75), h.band(lens, 1.5)), bands(h, arcs, 2.75)),
    secondary: (h) => h.area(body),
  });
}

// ---------- iot: chip with a wireless symbol ----------
{
  const body = P.rect(4.5, 4.5, 15, 15, 2.5);
  const pins = [9.5, 14.5].flatMap((v) => [P.line(v, 2.5, v, 4.5), P.line(v, 19.5, v, 21.5), P.line(2.5, v, 4.5, v), P.line(19.5, v, 21.5, v)]);
  const arc = (r) => {
    const a1 = (-125 * Math.PI) / 180;
    const a2 = (-55 * Math.PI) / 180;
    const f = (n) => Math.round(n * 100) / 100;
    return P.d(`M${f(12 + r * Math.cos(a1))} ${f(15.5 + r * Math.sin(a1))}A${r} ${r} 0 0 1 ${f(12 + r * Math.cos(a2))} ${f(15.5 + r * Math.sin(a2))}`);
  };
  const wifi = [arc(3.5), arc(7)];
  const dot = P.dot(12, 15.5);
  add({
    name: "iot",
    tags: ["iot", "internet of things", "smart device", "connected device", "物联网", "智能设备", "联网设备"],
    stroke: [body, ...pins, ...wifi, dot],
    fill: (h) => h.union(h.sub(h.rrect(3.75, 3.75, 16.5, 16.5, 3.25), bands(h, wifi, 1.75), h.disc(12, 15.5, 1.1)), bands(h, pins, 2.75)),
    secondary: (h) => h.area(body),
  });
}

// ---------- temperature: thermometer with scale ticks ----------
{
  const tube = "M7.75 14.1V5.25a2.25 2.25 0 0 1 4.5 0V14.1a4 4 0 1 1-4.5 0Z";
  const ticks = [P.line(15.5, 5, 18.5, 5), P.line(15.5, 8.25, 18.5, 8.25), P.line(15.5, 11.5, 18.5, 11.5)];
  add({
    name: "temperature",
    tags: ["temperature", "thermometer", "heat", "温度", "温度计", "测温"],
    stroke: [P.d(tube), ...ticks],
    fill: (h) =>
      h.union(h.sub(h.union(h.areaD(tube), h.bandD(tube, 2.5)), h.band(P.line(10, 9, 10, 17.4), 1.75)), bands(h, ticks, 2.75)),
    secondary: (h) => h.areaD(tube),
  });
}

// ======================================================================
// Billing / SaaS
// ======================================================================

// ---------- subscription: recurring arrow around a card ----------
const subArc = P.d("M20.5 12a8.5 8.5 0 1 1-2.49-6.01L20.5 7.5");
const subHead = P.poly([[20.5, 3], [20.5, 7.5], [16, 7.5]]);
const subCard = P.rect(8, 10.5, 8, 5.5, 1.5);
const subscription = add({
  name: "subscription",
  tags: ["subscription", "recurring billing", "membership", "订阅", "续费订阅", "会员订阅"],
  stroke: [subArc, subHead, subCard],
  fill: (h) => h.union(h.band(subArc, 2.75), h.band(subHead, 2.75), h.rrect(7.5, 10, 9, 6.5, 1.75)),
  secondary: (h) => h.disc(12, 12, 7.5),
});
add(withBadge(subscription, "x", { name: "cancel-subscription", tags: ["cancel subscription", "unsubscribe", "取消订阅", "退订"] }));
add(withBadge(subscription, "clock", { name: "trial", tags: ["trial", "free trial", "evaluation period", "试用", "免费试用", "试用期"] }));

// ---------- auto-renew: repeat loop with an "A" ----------
{
  const letter = [P.poly([[10, 14.5], [12, 9.5], [14, 14.5]]), P.line(10.8, 12.75, 13.2, 12.75)];
  add({
    ...repeat,
    name: "auto-renew",
    tags: ["auto renew", "auto-renewal", "automatic renewal", "自动续费", "自动续订"],
    stroke: [...repeat.stroke, ...letter],
    fill: (h) => h.union(repeat.fill(h), bands(h, letter, 2.5)),
    secondary: repeat.secondary,
  });
}


// ---------- pricing: price tag with a dollar sign ----------
{
  const tag = rpolyD([[8.5, 5], [21, 5], [21, 19], [8.5, 19], [2.5, 12]], 2);
  const hole = P.circle(7.75, 12, 1);
  const dollar = [
    P.d("M17.25 9h-3a1.5 1.5 0 0 0 0 3h1.5a1.5 1.5 0 0 1 0 3h-3"),
    P.line(15, 7.75, 15, 9),
    P.line(15, 15, 15, 16.25),
  ];
  add({
    name: "pricing",
    tags: ["pricing", "price", "price tag", "cost", "定价", "价格", "价目"],
    stroke: [P.d(tag), hole, ...dollar],
    fill: (h) => h.sub(h.union(h.areaD(tag), h.bandD(tag, 1.5)), h.disc(7.75, 12, 1.5), bands(h, dollar, 1.75)),
    secondary: (h) => h.areaD(tag),
  });
}

// ---------- upgrade / downgrade: arrow in a circle ----------
{
  const ring = P.circle(12, 12, 9);
  const shaft = P.line(12, 16.5, 12, 7.5);
  const head = P.poly([[8, 11.5], [12, 7.5], [16, 11.5]]);
  const up = add({
    name: "upgrade",
    tags: ["upgrade", "upgrade plan", "level up", "升级", "升级套餐", "提升"],
    stroke: [ring, shaft, head],
    fill: (h) => h.sub(h.disc(12, 12, 10), h.band(shaft, 1.75), h.band(head, 1.75)),
    secondary: (h) => h.disc(12, 12, 9),
  });
  const rot = (p) => (p.t === "poly" ? { ...p, pts: p.pts.map(([x, y]) => [24 - x, 24 - y]) } : p);
  add({
    ...up,
    name: "downgrade",
    tags: ["downgrade", "downgrade plan", "lower tier", "降级", "降级套餐"],
    stroke: up.stroke.map(rot),
    fill: (h) => h.rotated(up.fill(h), 180),
  });
}

// ---------- seats: office chair ----------
{
  const back = P.rect(6.5, 2.5, 11, 8, 2.5);
  const seat = P.rect(4, 13.5, 16, 3.5, 1.75);
  const legs = [P.line(12, 17, 12, 21), P.line(8, 21, 16, 21)];
  const seats = add({
    name: "seats",
    tags: ["seats", "seat", "licenses", "user seats", "席位", "座席", "账号席位"],
    stroke: [back, seat, ...legs],
    fill: (h) => h.union(h.rrect(5.75, 1.75, 12.5, 9.5, 3.25), h.rrect(3.25, 12.75, 17.5, 5, 2.5), bands(h, legs, 2.75)),
    secondary: (h) => h.union(h.area(back), h.area(seat)),
  });
  add(withBadge(seats, "plus", { name: "add-seat", tags: ["add seat", "buy seats", "more seats", "增加席位", "添加席位"] }));
}

module.exports = {
  defs,
  aliases: {
    equipment: ["machine"],
    material: ["raw-material"],
    // Tiers as stacked layers and a crown, both drawn elsewhere already.
    layers: ["plan"],
    crown: ["enterprise-plan"],
    process: ["operation"],
    repeat: ["renew"],
    expired: ["trial-expired"],
    // Same bolt as the workflow trigger.
    trigger: ["energy"],
  },
};
