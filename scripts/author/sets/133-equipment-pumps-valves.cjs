// Set 133: Equipment — Pumps, Compressors & Fans, Valves & Piping (library-industrial-equipment-icon §5–§6).
// Valves share one side-on bow-tie body (the ISA valve symbol) and differ by what sits on the
// stem: handwheel, lever, coil, diaphragm dome, spring. Piping fittings are drawn as tube outlines.
const kit = require("../home-kit.cjs")({ category: "devices", lookBelow: 130 });
const { P, mk, rp, ell, tf, alias, defs, aliases } = kit;

const r2 = (v) => +v.toFixed(2);
const polar = (cx, cy, r, deg) => [r2(cx + r * Math.cos((deg * Math.PI) / 180)), r2(cy + r * Math.sin((deg * Math.PI) / 180))];

// =====================================================================
// §5 Pumps, Compressors & Fans
// =====================================================================
{
  const water = P.d("M3 5.5q1.5-1.5 3 0t3 0 3 0 3 0 3 0 3 0");
  const body = P.rect(8.5, 9, 7, 12.5, 2.5);
  const intake = P.line(8.5, 15, 15.5, 15);
  const cable = P.line(12, 9, 12, 7.5);
  mk("submersible-pump", ["submersible pump", "sewage pump", "well pump", "潜水泵", "污水泵", "深井泵"], [water, body, intake, cable], {
    solid: [body],
    knock: [intake],
  });
  alias("submersible-pump", "sewage-pump", "well-pump");
}
{
  const motor = P.rect(2.5, 8, 9, 9, 2);
  const head = P.circle(16.5, 12.5, 4.5);
  const diaphragm = P.circle(16.5, 12.5, 1.25);
  const discharge = P.line(16.5, 8, 16.5, 3);
  const suction = P.line(16.5, 17, 16.5, 21.5);
  const knob = [P.line(7, 8, 7, 5), P.line(5, 5, 9, 5)];
  const base = [P.line(7, 17, 7, 20.5), P.line(3.5, 20.5, 10.5, 20.5)];
  mk("metering-pump", ["metering pump", "dosing pump", "chemical pump", "计量泵", "加药泵"], [motor, head, diaphragm, discharge, suction, ...knob, ...base], {
    solid: [motor, head],
    knock: [diaphragm],
  });
  alias("metering-pump", "dosing-pump", "chemical-dosing-pump");
}
{
  // Rotary-vane pump: housing with an off-centre rotor and one vane, exhaust stack on top.
  const housing = P.circle(12, 13.5, 7);
  const rotor = P.circle(10.5, 14.5, 2.5);
  const vane = P.line(13, 14.5, 18.5, 14.5);
  const port = [P.line(12, 6.5, 12, 3), P.line(9, 3, 15, 3)];
  const feet = P.line(6, 21.5, 18, 21.5);
  mk("vacuum-pump", ["vacuum pump", "rotary vane pump", "真空泵", "抽真空"], [housing, rotor, vane, ...port, feet], {
    solid: [housing],
    knock: [rotor, vane],
  });
}
{
  const tank = P.rect(2.5, 11.5, 19, 7, 3.5);
  const head = P.rect(4.5, 5, 8, 6.5, 1.5);
  const fin = P.line(4.5, 8.25, 12.5, 8.25);
  const gauge = P.circle(17.5, 6.5, 2.25);
  const gaugeStem = P.line(17.5, 8.75, 17.5, 11.5);
  const wheels = [P.line(6, 18.5, 6, 21), P.line(18, 18.5, 18, 21)];
  mk("air-compressor", ["air compressor", "compressor", "compressed air", "空压机", "空气压缩机"], [tank, head, fin, gauge, gaugeStem, ...wheels], {
    solid: [tank, head],
    knock: [fin],
  });
  alias("air-compressor", "screw-compressor", "reciprocating-compressor", "compressed-air-station");
}
{
  const tank = P.rect(6.5, 3, 10, 16.5, 5);
  const seam = P.line(6.5, 11.25, 16.5, 11.25);
  const gauge = [P.line(16.5, 8, 18.5, 8), P.circle(20, 8, 1.5)];
  const legs = [P.line(8.5, 18, 7.5, 21.5), P.line(14.5, 18, 15.5, 21.5)];
  mk("air-receiver", ["air receiver", "air tank", "pressure tank", "储气罐", "气罐"], [tank, seam, ...gauge, ...legs], {
    solid: [tank],
    knock: [seam],
  });
  alias("air-receiver", "air-tank");
}
{
  // Centrifugal blower: snail-shell volute with a square outlet, impeller hub inside.
  const volute = P.d("M11 6A7 7 0 1 0 18 13V3.5h-7Z");
  const hub = P.circle(11, 13, 2.5);
  const foot = P.line(6, 21.5, 16, 21.5);
  mk("blower", ["blower", "centrifugal fan", "roots blower", "鼓风机", "离心风机", "罗茨风机"], [volute, hub, foot], {
    solid: [volute],
    knock: [hub],
  });
  alias("blower", "roots-blower", "centrifugal-fan");
}
const petal = "M12 10c-1.9-1.3-2.4-4.2-.7-6 1.9.4 2.8 3.3.7 6Z";
{
  const guard = P.circle(12, 10, 7.5);
  const blades = [0, 120, 240].map((r) => P.d(tf(petal, { r, at: [12, 10] })));
  const hub = P.circle(12, 10, 1);
  const stand = P.poly([[7, 21.5], [12, 17.5], [17, 21.5]]);
  mk("industrial-fan", ["industrial fan", "drum fan", "floor fan", "工业风扇", "落地扇"], [guard, ...blades, hub, stand], {
    solid: blades,
  });
  alias("industrial-fan", "drum-fan");
}
{
  // Axial duct fan: flanged tube, the blade seen edge-on inside, airflow leaving to the right.
  const tube = P.rect(3.5, 7, 11, 10, 1);
  const flanges = [P.line(3.5, 5, 3.5, 19), P.line(14.5, 5, 14.5, 19)];
  const blade = ell(9, 12, 1.75, 3.5);
  const flow = [P.line(17.5, 12, 21, 12), P.poly([[19, 10], [21, 12], [19, 14]])];
  mk("axial-fan", ["axial fan", "duct fan", "inline fan", "轴流风机", "管道风机"], [tube, ...flanges, blade, ...flow], {
    solid: [tube],
    knock: [blade],
  });
  alias("axial-fan", "axial-flow-fan", "duct-fan");
}

// =====================================================================
// §6 Valves & Piping
// =====================================================================
const BOW_Y = 16.5;
const bowtie = [P.poly([[3, 12.5], [12, BOW_Y], [3, 20.5]], true), P.poly([[21, 12.5], [12, BOW_Y], [21, 20.5]], true)];
const valve = (name, tags, top, o = {}) =>
  mk(name, tags, [...bowtie, ...top], { solid: [...bowtie, ...(o.solid ?? [])], knock: o.knock ?? [] });

valve("gate-valve", ["gate valve", "sluice valve", "handwheel valve", "闸阀", "闸板阀"], [P.line(12, BOW_Y, 12, 7), ell(12, 6.5, 6, 2.25)]);
valve("ball-valve", ["ball valve", "quarter turn valve", "球阀"], [P.line(12, BOW_Y, 12, 9), P.line(12, 9, 20.5, 6.5)]);
{
  // Butterfly valve, end-on: ring body, disc seen on edge, lever on top.
  const ring = P.circle(12, 14.5, 6.5);
  const disc = ell(12, 14.5, 2.25, 6.5);
  const stem = P.line(12, 8, 12, 4);
  const lever = P.line(12, 4, 20, 4);
  const lugs = [P.line(3, 14.5, 5.5, 14.5), P.line(18.5, 14.5, 21, 14.5)];
  mk("butterfly-valve", ["butterfly valve", "wafer valve", "蝶阀"], [ring, disc, stem, lever, ...lugs], {
    solid: [ring],
    knock: [disc],
  });
}
valve("check-valve", ["check valve", "non-return valve", "one-way valve", "止回阀", "单向阀"], [
  P.line(5, 6.5, 18, 6.5),
  P.poly([[15, 3.5], [18, 6.5], [15, 9.5]]),
]);
alias("check-valve", "non-return-valve");
{
  // Angle-body safety valve: inlet below, outlet to the side, spring on top.
  const inlet = P.poly([[8, 21.5], [12, 15], [16, 21.5]], true);
  const outlet = P.poly([[21.5, 11], [12, 15], [21.5, 19]], true);
  const spring = P.poly([[12, 13], [9, 11.5], [15, 9.25], [9, 7], [15, 4.75], [12, 3.5]]);
  const cap = P.line(9.5, 2.5, 14.5, 2.5);
  mk("safety-valve", ["safety valve", "relief valve", "pressure relief", "安全阀", "泄压阀"], [inlet, outlet, spring, cap], {
    solid: [inlet, outlet],
  });
  alias("safety-valve", "relief-valve", "pressure-relief-valve");
}
valve("solenoid-valve", ["solenoid valve", "electric valve", "电磁阀"], [P.line(12, BOW_Y, 12, 10.5), P.rect(7.5, 3, 9, 7.5, 1.5), P.line(10, 6.75, 14, 6.75)], {
  solid: [P.rect(7.5, 3, 9, 7.5, 1.5)],
  knock: [P.line(10, 6.75, 14, 6.75)],
});
valve("control-valve", ["control valve", "regulating valve", "actuated valve", "调节阀", "控制阀"], [P.line(12, BOW_Y, 12, 9), P.d("M5.5 9a6.5 6.5 0 0 1 13 0Z")], {
  solid: [P.d("M5.5 9a6.5 6.5 0 0 1 13 0Z")],
});
alias("control-valve", "regulating-valve", "valve-actuator");

{
  const tube = P.d("M2 10.5h8a2 2 0 0 0 2-2V3h6v5.5a8 8 0 0 1-8 8H2Z");
  const flanges = [P.line(2, 8.5, 2, 18.5), P.line(10, 3, 20, 3)];
  mk("pipe-elbow", ["pipe elbow", "elbow fitting", "bend", "弯头", "管道弯头"], [tube, ...flanges], { solid: [tube] });
}
{
  const tube = P.d("M2 11h7V5h6v6h7v6H2Z");
  const flanges = [P.line(2, 9, 2, 19), P.line(22, 9, 22, 19), P.line(7, 5, 17, 5)];
  mk("pipe-tee", ["pipe tee", "tee fitting", "branch", "三通", "管道三通"], [tube, ...flanges], { solid: [tube] });
  alias("pipe-tee", "pipe-cross");
}
{
  const body = P.circle(12, 12, 9.5);
  const bore = P.circle(12, 12, 3.25);
  const bolts = [0, 60, 120, 180, 240, 300].map((a) => P.dot(...polar(12, 12, 6.5, a - 90), 0.5));
  mk("flange", ["flange", "pipe flange", "blind flange", "法兰", "法兰盘"], [body, bore, ...bolts], {
    solid: [body],
    knock: [bore, ...bolts],
  });
  alias("flange", "blind-flange");
}
{
  // Flexible hose: a sweeping double-wall run between two fittings.
  const outer = P.d("M6 3a14 14 0 0 1 14 14");
  const inner = P.d("M6 7a10 10 0 0 1 10 10");
  const fitA = P.rect(2, 2, 4, 6, 1);
  const fitB = P.rect(15, 17, 6, 4, 1);
  mk("hose", ["hose", "flexible hose", "hydraulic hose", "软管", "胶管"], [outer, inner, fitA, fitB], { solid: [fitA, fitB] });
  alias("hose", "flexible-hose");
}
{
  const top = P.line(2, 6, 22, 6);
  const body = P.d("M22 12H12.5L18 17.5H13.5L8 12H2");
  const flanges = [P.line(2, 4.5, 2, 13.5), P.line(22, 4.5, 22, 13.5)];
  const cap = P.line(12, 20, 19.5, 20);
  mk("y-strainer", ["y strainer", "strainer", "pipe filter", "Y型过滤器", "过滤器"], [top, body, ...flanges, cap], {
    sec: (h) => h.area(P.poly([[2, 6], [22, 6], [22, 12], [12.5, 12], [18, 17.5], [13.5, 17.5], [8, 12], [2, 12]], true)),
  });
  alias("y-strainer", "strainer-fitting", "basket-strainer");
}
{
  // Socket half with a knurled collar, plug half with its hex, a hose tail on each side.
  const tailA = P.line(2, 12, 4.5, 12);
  const socket = P.rect(4.5, 6.5, 8, 11, 2);
  const collar = P.line(8.5, 6.5, 8.5, 17.5);
  const nipple = P.line(12.5, 12, 15, 12);
  const hex = P.rect(15, 8.5, 4, 7, 1.25);
  const tailB = P.line(19, 12, 22, 12);
  mk("quick-coupling", ["quick coupling", "quick connector", "quick disconnect", "快速接头", "快插接头"], [tailA, socket, collar, nipple, hex, tailB], {
    solid: [socket, hex],
    knock: [collar],
  });
  alias("quick-coupling", "quick-connector");
}

module.exports = { defs, aliases };
