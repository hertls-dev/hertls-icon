// Set 134: Equipment — Motors & Transmission, Hydraulics & Pneumatics
// (library-industrial-equipment-icon §7–§8). Machines are drawn side-on, parts face-on.
const kit = require("../home-kit.cjs")({ category: "devices", lookBelow: 130 });
const { P, mk, ell, alias, defs, aliases } = kit;

const f2 = (v) => +v.toFixed(2);

// =====================================================================
// §7 Motors & Transmission
// =====================================================================
{
  const body = P.rect(3, 6, 13, 11, 2);
  const box = P.d("M7.5 6V3.5h4V6");
  const shaft = P.line(16, 11.5, 21, 11.5);
  const feet = [P.line(6, 17, 6, 20), P.line(13, 17, 13, 20), P.line(3.5, 20, 15.5, 20)];
  const fins = [P.line(7, 9.5, 7, 13.5), P.line(12, 9.5, 12, 13.5)];
  mk("electric-motor", ["electric motor", "motor", "ac motor", "induction motor", "电机", "电动机", "马达"], [body, box, shaft, ...feet, ...fins], {
    solid: [body],
    knock: fins,
  });
  alias("electric-motor", "ac-motor", "dc-motor", "induction-motor", "synchronous-motor");
}
{
  const body = P.rect(7, 6, 11, 12, 1.5);
  const encoder = P.d("M7 8.5H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2");
  const flange = P.line(18, 4.5, 18, 19.5);
  const shaft = P.line(18, 12, 21.5, 12);
  const plug = P.d("M10 6V3h5v3");
  const label = P.line(10.5, 12, 14.5, 12);
  mk("servo-motor", ["servo motor", "servo", "stepper motor", "伺服电机", "步进电机"], [body, encoder, flange, shaft, plug, label], {
    solid: [body],
    knock: [label],
  });
  alias("servo-motor", "stepper-motor", "spindle-motor");
}
{
  const motor = P.rect(2, 8, 10, 8, 2);
  const fins = [P.line(5.5, 10.5, 5.5, 13.5), P.line(8.5, 10.5, 8.5, 13.5)];
  const box = P.rect(12, 5, 8, 14, 1.5);
  const gear = P.circle(16, 12, 1.75);
  const shaft = P.line(20, 12, 22, 12);
  mk("geared-motor", ["geared motor", "gear motor", "reducer motor", "减速电机", "齿轮电机"], [motor, ...fins, box, gear, shaft], {
    solid: [motor, box],
    knock: [...fins, gear],
  });
}
{
  const body = P.rect(5, 2.5, 14, 19, 2);
  const wave = P.d("M8 8c1.33-2.5 2.67-2.5 4 0s2.67 2.5 4 0");
  const knob = P.circle(12, 15.5, 2.5);
  mk("variable-frequency-drive", ["variable frequency drive", "vfd", "inverter", "frequency converter", "servo drive", "变频器", "驱动器"], [body, wave, knob], {
    solid: [body],
    knock: [wave, knob],
  });
  alias("variable-frequency-drive", "servo-drive", "motor-controller");
}
{
  // Rotary encoder disc: eight radial slots around a hub.
  const rim = P.circle(12, 12, 8.5);
  const slots = Array.from({ length: 8 }, (_, i) => {
    const a = ((i * 45 + 22.5) * Math.PI) / 180;
    const p = (r) => [+(12 + r * Math.cos(a)).toFixed(2), +(12 + r * Math.sin(a)).toFixed(2)];
    return P.line(...p(4.5), ...p(6.5));
  });
  const hub = P.circle(12, 12, 1.5);
  mk("motor-encoder", ["motor encoder", "encoder", "rotary encoder", "feedback", "编码器", "旋转编码器"], [rim, ...slots, hub], {
    solid: [rim],
    knock: [...slots, hub],
  });
  alias("motor-encoder", "rotary-encoder");
}
{
  const box = P.rect(5, 4, 14, 16, 2);
  const g1 = P.circle(9.75, 9, 2);
  const g2 = P.circle(14.25, 15, 2);
  const shafts = [P.line(2, 9, 5, 9), P.line(19, 15, 22, 15)];
  mk("gearbox", ["gearbox", "reducer", "gear reducer", "transmission", "齿轮箱", "减速机", "变速箱"], [box, g1, g2, ...shafts], {
    solid: [box],
    knock: [g1, g2],
  });
  alias("gearbox", "reducer", "planetary-gearbox", "gear-reducer");
}
{
  // Roller chain: waisted link plates over three pins.
  const plates = P.d(
    "M5.5 8.75C7 8.75 7.5 9.75 8.75 9.75S10.5 8.75 12 8.75 13.75 9.75 15.25 9.75 17 8.75 18.5 8.75a3.25 3.25 0 0 1 0 6.5c-1.5 0-2-1-3.25-1s-1.75 1-3.25 1-2-1-3.25-1-1.75 1-3.25 1a3.25 3.25 0 0 1 0-6.5Z",
  );
  const rot = -35;
  const turn = ([x, y]) => {
    const a = (rot * Math.PI) / 180;
    return [f2(12 + (x - 12) * Math.cos(a) - (y - 12) * Math.sin(a)), f2(12 + (x - 12) * Math.sin(a) + (y - 12) * Math.cos(a))];
  };
  const pins = [5.5, 12, 18.5].map((x) => P.dot(...turn([x, 12]), 0.5));
  const link = kit.T(plates.d, { r: rot });
  mk("chain", ["chain", "roller chain", "drive chain", "sprocket", "链条", "链轮"], [link, ...pins], {
    solid: [link],
    knock: pins,
  });
  alias("chain", "sprocket", "roller-chain");
}
{
  // Belt drive: outer belt loop around a large and a small pulley.
  const [c1, r1, c2, r2] = [[7.5, 15], 5, [17.25, 7.25], 3.25];
  const th = Math.atan2(c2[1] - c1[1], c2[0] - c1[0]);
  const d = Math.hypot(c2[0] - c1[0], c2[1] - c1[1]);
  const al = Math.acos((r1 - r2) / d);
  const at = (c, r, a) => `${f2(c[0] + r * Math.cos(a))} ${f2(c[1] + r * Math.sin(a))}`;
  const loop = P.d(
    `M${at(c1, r1, th + al)}L${at(c2, r2, th + al)}A${r2} ${r2} 0 0 0 ${at(c2, r2, th - al)}L${at(c1, r1, th - al)}A${r1} ${r1} 0 1 0 ${at(c1, r1, th + al)}Z`,
  );
  const hubs = [P.circle(...c1, 1.75), P.circle(...c2, 1)];
  mk("belt", ["belt drive", "belt", "pulley", "timing belt", "皮带传动", "皮带", "皮带轮"], [loop, ...hubs], {
    solid: [loop],
    knock: hubs,
  });
  alias("belt", "pulley", "timing-belt", "belt-drive");
}
{
  const body = P.rect(7, 5, 10, 14, 2);
  const split = P.line(12, 5, 12, 19);
  const bolts = [
    [9.5, 8],
    [14.5, 8],
    [9.5, 16],
    [14.5, 16],
  ].map(([x, y]) => P.dot(x, y, 0.4));
  const shafts = [P.line(2, 12, 7, 12), P.line(17, 12, 22, 12)];
  mk("coupling", ["coupling", "shaft coupling", "flange coupling", "联轴器"], [body, split, ...bolts, ...shafts], {
    solid: [body],
    knock: [split, ...bolts],
  });
  alias("coupling", "shaft-coupling", "flange-coupling");
}
{
  const outer = P.circle(12, 12, 9.5);
  const inner = P.circle(12, 12, 3);
  const balls = Array.from({ length: 8 }, (_, i) => {
    const a = ((i * 45 + 22.5) * Math.PI) / 180;
    return P.dot(f2(12 + 6.25 * Math.cos(a)), f2(12 + 6.25 * Math.sin(a)), 0.6);
  });
  mk("bearing", ["bearing", "ball bearing", "roller bearing", "轴承", "滚珠轴承"], [outer, inner, ...balls]);
  alias("bearing", "ball-bearing", "roller-bearing", "thrust-bearing");
}
{
  // Screw shaft drawn as a rod with diagonal threads, running through a ball nut.
  const nut = P.rect(9.5, 6, 5, 12, 1.5);
  const rods = [P.rect(2, 9.5, 7.5, 5, 1), P.rect(14.5, 9.5, 7.5, 5, 1)];
  const threads = [3.5, 7, 16, 19.5].map((x) => P.line(x, 14.5, x + 1.5, 9.5));
  mk("ball-screw", ["ball screw", "lead screw", "screw drive", "滚珠丝杠", "丝杠"], [nut, ...rods, ...threads], {
    solid: [nut, ...rods],
    knock: threads,
  });
  alias("ball-screw", "lead-screw");
}
{
  const rail = P.rect(2, 15, 20, 4.5, 1.25);
  const block = P.rect(6.5, 7.5, 11, 7.5, 1.5);
  const holes = [P.dot(4.25, 17.25, 0.35), P.dot(19.75, 17.25, 0.35)];
  const bolts = [P.dot(9.5, 11.25, 0.4), P.dot(14.5, 11.25, 0.4)];
  const motion = [P.line(5, 3.5, 19, 3.5), P.poly([[6.75, 1.75], [5, 3.5], [6.75, 5.25]]), P.poly([[17.25, 1.75], [19, 3.5], [17.25, 5.25]])];
  mk("linear-guide", ["linear guide", "linear rail", "linear bearing", "slide", "直线导轨", "线性导轨", "滑块"], [rail, block, ...holes, ...bolts, ...motion], {
    solid: [rail, block],
    knock: [...holes, ...bolts],
    fill: (h) => {
      const solid = h.union(h.area(rail), h.area(block), h.band(rail, 2), h.band(block, 2));
      const sep = h.band(P.line(6.5, 15, 17.5, 15), 1.25);
      const f = h.sub(solid, sep, [...holes, ...bolts].map((p) => h.disc(p.x, p.y, 1)));
      return h.union(f, ...motion.map((p) => h.band(p, 2.5)));
    },
  });
  alias("linear-guide", "linear-block", "linear-rail");
}
{
  const outer = ell(12, 12, 9.5, 6);
  const inner = ell(12, 12.5, 5, 2.25);
  mk("o-ring", ["o-ring", "o ring", "seal ring", "gasket", "seal", "O型圈", "密封圈"], [outer, inner], {
    fill: (h) => h.sub(h.area(ell(12, 12, 10.5, 7)), h.area(ell(12, 12.5, 4, 1.25))),
    sec: (h) => h.sub(h.area(outer), h.area(inner)),
  });
  alias("o-ring", "seal-ring", "gasket");
}

// =====================================================================
// §8 Hydraulics & Pneumatics
// =====================================================================
{
  // Heavy single barrel with two hose ports and a rod-end eye.
  const barrel = P.rect(2.5, 8, 12.5, 9, 1.5);
  const piston = P.line(9, 10.5, 9, 14.5);
  const rod = P.line(15, 12.5, 18.75, 12.5);
  const eye = P.circle(20.25, 12.5, 1.5);
  const ports = [P.line(5, 8, 5, 4.5), P.line(12.5, 8, 12.5, 4.5), P.line(3.75, 4.5, 6.25, 4.5), P.line(11.25, 4.5, 13.75, 4.5)];
  mk("hydraulic-cylinder", ["hydraulic cylinder", "hydraulic ram", "actuator", "液压缸", "油缸"], [barrel, piston, rod, eye, ...ports], {
    solid: [barrel],
    knock: [piston],
  });
  alias("hydraulic-cylinder", "double-acting-cylinder", "hydraulic-ram");
}
{
  // Profile cylinder: square end caps joined by a slim tube, push-in air fittings.
  const caps = [P.rect(2, 7.5, 4, 9, 1), P.rect(13, 7.5, 4, 9, 1)];
  const tube = [P.line(6, 9.5, 13, 9.5), P.line(6, 14.5, 13, 14.5)];
  const rod = P.line(17, 12, 21.5, 12);
  const fittings = [P.d("M4 7.5V4.5h3"), P.d("M15 7.5V4.5h3")];
  mk("pneumatic-cylinder", ["pneumatic cylinder", "air cylinder", "气缸", "气动缸"], [...caps, ...tube, rod, ...fittings], {
    solid: caps,
  });
  alias("pneumatic-cylinder", "air-cylinder", "rodless-cylinder");
}
{
  const tank = P.rect(3, 12, 18, 8.5, 1.5);
  const drop = P.d("M8 14.25c1 1.25 1.75 2 1.75 3a1.75 1.75 0 0 1-3.5 0c0-1 .75-1.75 1.75-3Z");
  const motor = P.rect(4, 5.5, 9, 6.5, 1.5);
  const fins = [P.line(7, 7.75, 7, 9.75), P.line(10, 7.75, 10, 9.75)];
  const gauge = P.circle(18, 6, 2.25);
  const stem = P.line(18, 8.25, 18, 12);
  mk("hydraulic-power-unit", ["hydraulic power unit", "hpu", "hydraulic station", "power pack", "液压站", "液压泵站"], [tank, drop, motor, ...fins, gauge, stem], {
    solid: [tank, motor],
    knock: [drop, ...fins],
  });
  alias("hydraulic-power-unit", "hydraulic-station", "power-pack");
}
{
  const shell = P.rect(7, 4, 10, 15, 5);
  const valve = P.line(12, 4, 12, 2);
  const bladder = P.d("M7 11.5c2 1.25 4 1.25 5 0s3-1.25 5 0");
  const port = [P.line(12, 19, 12, 21.5), P.line(9.5, 21.5, 14.5, 21.5)];
  mk("hydraulic-accumulator", ["hydraulic accumulator", "accumulator", "bladder accumulator", "蓄能器"], [shell, valve, bladder, ...port], {
    solid: [shell],
    knock: [bladder],
  });
}
{
  const base = P.rect(3.5, 18.5, 14, 2.5, 1);
  const body = P.rect(6.5, 9.5, 8, 9, 1.5);
  const ram = P.line(10.5, 9.5, 10.5, 5.5);
  const saddle = P.line(8, 4, 13, 4);
  const handle = [P.line(14.5, 15.5, 20.5, 11.5)];
  const band = P.line(8.5, 13, 12.5, 13);
  mk("hydraulic-jack", ["hydraulic jack", "bottle jack", "jack", "lifting jack", "液压千斤顶", "千斤顶"], [base, body, ram, saddle, ...handle, band], {
    solid: [base, body],
    knock: [band],
  });
  alias("hydraulic-jack", "bottle-jack");
}
{
  const block = P.rect(2, 6, 20, 4.5, 1.25);
  const dividers = [P.line(8.67, 6, 8.67, 10.5), P.line(15.33, 6, 15.33, 10.5)];
  const bowls = [5.33, 12, 18.67].map((cx) => kit.rp([[cx - 1.75, 10.5], [cx + 1.75, 10.5], [cx + 1, 19.5], [cx - 1, 19.5]], 0.75));
  const knob = [P.line(12, 6, 12, 3.5), P.line(10.25, 3.5, 13.75, 3.5)];
  mk("frl-unit", ["frl unit", "air preparation unit", "filter regulator lubricator", "air regulator", "气源三联件", "气源处理器"], [block, ...dividers, ...bowls, ...knob], {
    solid: [block, ...bowls],
    knock: dividers,
  });
  alias("frl-unit", "air-preparation-unit", "air-regulator");
}
{
  const fitting = P.rect(9.5, 2.5, 5, 4, 1);
  const neck = P.line(12, 6.5, 12, 10);
  const cup = kit.rp([[8.5, 10], [15.5, 10], [20.5, 17.5], [3.5, 17.5]], 1);
  const surface = P.line(2, 20.5, 22, 20.5);
  mk("vacuum-cup", ["vacuum cup", "suction cup", "vacuum gripper", "真空吸盘", "吸盘"], [fitting, neck, cup, surface], {
    solid: [fitting, cup],
  });
  alias("vacuum-cup", "suction-cup", "vacuum-gripper");
}
{
  const body = P.rect(4, 6, 10, 4.5, 1.5);
  const nozzle = P.line(14, 8.25, 18, 8.25);
  const grip = kit.rp([[6, 10.5], [10.5, 10.5], [9.5, 19], [5.5, 19]], 1);
  const trigger = P.d("M12 10.5c.6 1.4.6 2.6 0 3.75");
  const hose = P.line(7.5, 19, 7.5, 21.5);
  const air = [P.line(20, 5.75, 21.75, 4.5), P.line(20.5, 8.25, 22, 8.25), P.line(20, 10.75, 21.75, 12)];
  mk("air-blow-gun", ["air blow gun", "air gun", "blow gun", "气枪", "吹气枪"], [body, nozzle, grip, trigger, hose, ...air], {
    solid: [body, grip],
  });
  alias("air-blow-gun", "air-gun", "blow-gun");
}
{
  const housing = P.rect(2, 4, 20, 15, 1.5);
  const sep = P.line(2, 14.5, 22, 14.5);
  const dividers = [7, 12, 17].map((x) => P.line(x, 4, x, 14.5));
  const leds = [4.5, 9.5, 14.5, 19.5].map((x) => P.dot(x, 8, 0.4));
  const ports = [7, 12, 17].map((x) => P.line(x, 19, x, 21.5));
  mk("valve-island", ["valve island", "valve terminal", "valve manifold", "阀岛", "电磁阀组"], [housing, sep, ...dividers, ...leds, ...ports], {
    solid: [housing],
    knock: [sep, ...dividers, ...leds],
  });
  alias("valve-island", "valve-terminal");
}

module.exports = { defs, aliases };
