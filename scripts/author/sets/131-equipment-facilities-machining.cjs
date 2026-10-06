// Set 131: Equipment — Factory & Facilities, Machining & Fabrication (library-industrial-equipment-icon §1–§2).
// Machines are drawn side-on or front-on by their own silhouette; look-alikes are aliases.
const kit = require("../home-kit.cjs")({ category: "devices", lookBelow: 130 });
const { P, mk, rp, T, primD, alias, defs, aliases } = kit;

// =====================================================================
// §1 Factory & Facilities
// =====================================================================
{
  // A workbench with a monitor on an arm.
  const top = P.line(2, 14, 22, 14);
  const legs = [P.line(4.5, 14, 4.5, 21), P.line(19.5, 14, 19.5, 21)];
  const screen = P.rect(7, 3, 10, 7, 1.5);
  const stand = P.line(12, 10, 12, 14);
  const drawer = P.rect(11.5, 14, 5.5, 4, 1);
  mk("workstation", ["workstation", "workbench", "work cell", "工作站", "工位", "工作台"], [top, ...legs, screen, stand, drawer], {
    solid: [screen, drawer],
  });
  alias("workstation", "work-cell");
}
{
  // A room with a ceiling filter and laminar airflow arrows.
  const room = P.rect(3, 3, 18, 18, 2.5);
  const filter = P.line(3, 7.5, 21, 7.5);
  const arrows = [9, 15].flatMap((x) => [P.line(x, 10.5, x, 17), P.poly([[x - 2, 15], [x, 17], [x + 2, 15]])]);
  mk("cleanroom", ["cleanroom", "clean room", "laminar flow", "洁净室", "无尘车间"], [room, filter, ...arrows], {
    fill: (h) => h.sub(h.union(h.area(room)), h.union([filter, ...arrows].map((p) => h.band(p, 1.5)))),
    sec: (h) => h.area(P.rect(3, 3, 18, 4.5, 2.5)),
  });
}
{
  // A dock opening with a half-raised roller shutter and a box passing under it.
  const frame = P.poly([[3, 21], [3, 3], [21, 3], [21, 21]]);
  const shutter = P.rect(6, 6, 12, 6, 1);
  const slat = P.line(6, 9, 18, 9);
  const box = P.rect(8.5, 15.5, 7, 5.5, 1);
  const ground = P.line(2, 21, 22, 21);
  mk("dock-door", ["dock door", "loading dock", "roller shutter", "装卸门", "月台门", "卸货口"], [frame, shutter, slat, box, ground], {
    solid: [shutter, box],
    knock: [slat],
  });
  alias("dock-door", "loading-area");
}

// =====================================================================
// §2 Machining & Fabrication
// =====================================================================
{
  // Headstock, workpiece between centers, tailstock, tool post, bed on legs.
  const head = P.rect(2.5, 5, 6, 11, 1.5);
  const work = P.line(8.5, 10, 16.5, 10);
  const tail = P.rect(16.5, 7, 4.5, 9, 1.5);
  const bed = P.line(2, 16, 22, 16);
  const legs = [P.line(4.5, 16, 4.5, 21), P.line(19.5, 16, 19.5, 21)];
  mk("lathe", ["lathe", "cnc lathe", "turning", "车床", "数控车床"], [head, work, tail, bed, ...legs], {
    solid: [head, tail],
  });
  alias("lathe", "cnc-lathe");
}
{
  // Enclosed CNC machine: cabinet with a window onto the spindle and part, side control panel.
  const cabinet = P.rect(2, 3, 14, 18, 2);
  const window = P.rect(5, 6, 8, 8.5, 1);
  const spindle = P.line(9, 6, 9, 9);
  const part = P.line(7, 12, 11, 12);
  const arm = P.line(16, 7.5, 18.5, 7.5);
  const panel = P.rect(18.5, 5, 3.5, 9, 1);
  const tray = P.line(5, 18, 13, 18);
  mk("cnc-milling-machine", ["cnc milling machine", "milling machine", "cnc machine", "machining center", "数控铣床", "铣床", "加工中心"], [cabinet, window, spindle, part, arm, panel, tray], {
    solid: [cabinet, panel],
    knock: [window, spindle, part, tray],
  });
  alias("cnc-milling-machine", "milling-machine", "machining-center", "vertical-machining-center");
}
{
  // Pillar drill: base, column, head, feed lever, tapered bit over a table.
  const column = P.line(6, 6, 6, 21);
  const base = P.line(3, 21, 15, 21);
  const head = P.rect(4, 3, 12, 5, 1.5);
  const bit = P.poly([[12.5, 8], [12.5, 11], [13.5, 13], [14.5, 11], [14.5, 8]]);
  const table = P.line(6, 16.5, 17, 16.5);
  const lever = P.line(16, 5.5, 21, 9);
  mk("drilling-machine", ["drilling machine", "drill press", "pillar drill", "钻床", "台钻"], [column, base, head, bit, table, lever], {
    solid: [head],
  });
  alias("drilling-machine", "boring-machine");
}
{
  // Bench grinder seen front-on: two wheels edge-on, motor, pedestal.
  const wheels = [P.rect(2.5, 5.5, 3, 11, 1.5), P.rect(18.5, 5.5, 3, 11, 1.5)];
  const motor = P.rect(8, 7, 8, 8, 2.5);
  const shafts = [P.line(5.5, 11, 8, 11), P.line(16, 11, 18.5, 11)];
  const post = P.line(12, 15, 12, 20);
  const foot = P.line(8, 20.5, 16, 20.5);
  mk("grinding-machine", ["grinding machine", "grinder", "bench grinder", "磨床", "砂轮机"], [...wheels, motor, ...shafts, post, foot], {
    solid: [...wheels, motor],
  });
  alias("grinding-machine", "bench-grinder", "surface-grinder", "cylindrical-grinder");
}
{
  // C-frame press: open throat, ram with punch over the bed, flywheel on top.
  const frame = rp([[4, 4], [16, 4], [16, 9], [10, 9], [10, 15], [20, 15], [20, 20.5], [4, 20.5]], 1.25);
  const punch = P.line(13.5, 9, 13.5, 12);
  const wheel = P.circle(18.5, 6.5, 2.5);
  mk("punch-press", ["punch press", "stamping press", "power press", "冲床", "冲压机"], [frame, punch, wheel], {
    solid: [frame],
  });
  alias("punch-press", "stamping-press", "mechanical-press", "press-machine");
}
{
  // Wide upper beam with a V punch over a V die, side housings.
  const beam = P.rect(2, 3.5, 20, 5.5, 1.5);
  const punch = P.poly([[9, 9], [12, 12], [15, 9]], true);
  const die = P.poly([[6, 15.5], [10.5, 15.5], [12, 17.5], [13.5, 15.5], [18, 15.5], [18, 18.5], [6, 18.5]], true);
  const sides = [P.line(3.5, 9, 3.5, 21), P.line(20.5, 9, 20.5, 21)];
  mk("press-brake", ["press brake", "bending machine", "folding", "折弯机", "折床"], [beam, punch, die, ...sides], {
    solid: [beam, punch, die],
  });
}
{
  // Four-post press: cylinder on the crown, ram on a rod, die on the base.
  const cylinder = P.rect(9, 2.5, 6, 3.5, 1);
  const crown = P.rect(3.5, 6, 17, 4, 1);
  const posts = [P.line(6, 10, 6, 21), P.line(18, 10, 18, 21)];
  const rod = P.line(12, 10, 12, 12);
  const ram = P.rect(8.5, 12, 7, 3, 1);
  const base = P.line(3, 21, 21, 21);
  mk("hydraulic-press", ["hydraulic press", "press", "forging press", "液压机", "油压机"], [cylinder, crown, ...posts, rod, ram, base], {
    solid: [cylinder, crown, ram],
  });
  alias("hydraulic-press", "forging-machine");
}
{
  // A pipe bent around a round die, with a bend arrow.
  const die = P.circle(9, 13, 3.5);
  const pipe = P.d("M2 19.5H9a6.5 6.5 0 0 0 6.5-6.5V3");
  const lever = P.line(9, 13, 3.5, 4);
  mk("tube-bender", ["tube bender", "pipe bender", "bending", "弯管机", "弯管"], [lever, die, P.dot(9, 13), pipe], {
    solid: [die],
    knock: [P.dot(9, 13)],
  });
  alias("tube-bender", "rebar-bender");
}
{
  // Clamp unit, barrel and hopper on a long base.
  const base = P.rect(2, 15.5, 20, 5, 1.5);
  const clamp = P.rect(3, 6, 6, 9.5, 1);
  const barrel = P.rect(9, 9.5, 10, 3, 1.5);
  const hopper = P.poly([[13.5, 3], [19.5, 3], [17.5, 7], [15.5, 7]], true);
  const neck = P.line(16.5, 7, 16.5, 9.5);
  mk("injection-molding-machine", ["injection molding machine", "injection moulding", "plastic", "注塑机", "注塑"], [base, clamp, barrel, hopper, neck], {
    solid: [base, barrel, hopper],
  });
}
{
  // Gantry rail, cutting head, straight beam and sparks on the plate.
  const rail = P.line(2, 3, 22, 3);
  const head = rp([[8.5, 3], [15.5, 3], [15.5, 8], [13.25, 10.5], [10.75, 10.5], [8.5, 8]], 1);
  const beam = P.line(12, 12.5, 12, 15.5);
  const plate = P.line(2, 19, 22, 19);
  const sparks = [P.line(8.5, 16.5, 7, 15), P.line(15.5, 16.5, 17, 15)];
  mk("laser-cutter", ["laser cutter", "laser cutting", "laser machine", "激光切割机", "激光切割"], [rail, head, beam, plate, ...sparks], {
    solid: [head],
  });
  alias("laser-cutter", "laser-machine");
}
{
  // Hand torch at an angle with a jagged arc to the plate.
  const torch = T(primD(P.rect(12.5, 1.5, 4, 11, 2)), { r: 40, at: [14.5, 7] });
  const nozzle = P.line(9.9, 11.1, 8.2, 13);
  const arc = P.poly([[7.5, 14], [8.5, 15.5], [6.25, 16.25], [7, 18]]);
  const plate = P.line(2, 20, 22, 20);
  const hose = P.d("M17.9 3.4c2 .8 3.6 2.6 3.6 5.6");
  mk("plasma-cutter", ["plasma cutter", "plasma cutting", "plasma torch", "等离子切割机", "等离子"], [torch, nozzle, arc, plate, hose], {
    solid: [torch],
  });
}
{
  // Nozzle with a water stream and splash droplets.
  const head = rp([[8, 2.5], [16, 2.5], [16, 7], [13.5, 10], [10.5, 10], [8, 7]], 1);
  const stream = P.line(12, 12, 12, 17);
  const drops = [P.d("M6.5 13.5c.9 1.1 1.6 1.9 1.6 2.8a1.6 1.6 0 0 1-3.2 0c0-.9.7-1.7 1.6-2.8Z"), P.d("M17.5 13.5c.9 1.1 1.6 1.9 1.6 2.8a1.6 1.6 0 0 1-3.2 0c0-.9.7-1.7 1.6-2.8Z")];
  const plate = P.line(2, 20.5, 22, 20.5);
  mk("waterjet-cutter", ["waterjet cutter", "water jet", "waterjet machine", "水刀切割机", "水刀"], [head, stream, ...drops, plate], {
    solid: [head, ...drops],
  });
  alias("waterjet-cutter", "waterjet-machine");
}
{
  // Vertical band saw: blade loop over two wheels, table, base.
  const loop = P.d("M10.5 5.5a3.5 3.5 0 0 1 7 0v9a3.5 3.5 0 0 1-7 0Z");
  const hubs = [P.dot(14, 5.5), P.dot(14, 14.5)];
  const table = P.line(3, 10, 13, 10);
  const post = P.line(14, 18, 14, 21);
  const base = P.line(9, 21, 19, 21);
  mk("band-saw", ["band saw", "bandsaw", "sawing machine", "带锯", "带锯床", "锯床"], [loop, ...hubs, table, post, base], {
    solid: [loop],
    knock: hubs,
  });
  alias("band-saw", "sawing-machine", "wood-band-saw");
}
{
  // Welding machine with a carry handle, a dial, and a lead to the electrode holder.
  const box = P.rect(2, 8, 13, 12, 2);
  const handle = P.d("M5.5 8V5.5h6V8");
  const dial = P.circle(6.75, 14, 2);
  const sockets = [P.dot(11.5, 12), P.dot(11.5, 16)];
  const lead = P.d("M15 16c3.5 0 2.5-6 4.5-8");
  const rod = P.line(19.5, 8, 21.5, 3.5);
  mk("welder", ["welder", "welding machine", "arc welder", "电焊机", "焊机"], [box, handle, dial, ...sockets, lead, rod], {
    solid: [box],
    knock: [dial, ...sockets],
  });
  alias("welder", "arc-welder");
}
{
  // MIG gun: grip, trigger, gooseneck to the nozzle, sparks at the tip.
  const grip = rp([[3, 19], [7, 9.5], [14, 9.5], [14, 12.5], [9.5, 12.5], [6.5, 19]], 1);
  const trigger = P.line(10, 12.5, 9.5, 15);
  const neck = P.d("M14 11h1a3 3 0 0 1 3 3v1.5");
  const nozzle = P.line(18, 15.5, 18, 17);
  const sparks = [P.line(15.25, 19.5, 14.25, 20.5), P.line(18, 20, 18, 21.5), P.line(20.75, 19.5, 21.75, 20.5)];
  mk("welding-gun", ["welding gun", "welding torch", "mig torch", "焊枪", "焊炬"], [grip, trigger, neck, nozzle, ...sparks], {
    solid: [grip],
  });
  alias("welding-gun", "welding-torch");
}
{
  // Station base with a display, and the iron resting at an angle with its cord.
  const base = P.rect(2, 15, 11, 6.5, 2);
  const display = P.line(5, 18.25, 7.5, 18.25);
  const knob = P.dot(10, 18.25);
  const iron = T(primD(P.rect(14.25, 2.5, 3.5, 9, 1.75)), { r: 45, at: [16, 7] });
  const tip = P.line(12.8, 10.2, 10.6, 12.4);
  const cord = P.d("M19.2 3.8c2.8 2.8 2.8 10.2-1.2 14.2H13");
  mk("soldering-station", ["soldering station", "soldering iron", "solder", "焊台", "烙铁", "电烙铁"], [base, display, knob, iron, tip, cord], {
    solid: [base, iron],
    knock: [display, knob],
  });
  alias("soldering-station", "soldering-iron");
}

module.exports = { defs, aliases };
