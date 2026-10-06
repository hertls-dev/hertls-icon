// Set 137: Equipment — Sensors & Instruments, Vision & Quality (library-industrial-equipment-icon §13–§14).
// Each instrument is drawn as the object itself; look-alike synonyms are aliases.
const kit = require("../home-kit.cjs")({ category: "devices", lookBelow: 130 });
const { P, mk, rp, ell, T, primD, alias, defs, aliases } = kit;

// =====================================================================
// §13 Sensors & Instruments
// =====================================================================
{
  // Threaded M-barrel, hex nut, cable out the back.
  const front = P.d("M9.5 8H4A1.5 1.5 0 0 0 2.5 9.5v5A1.5 1.5 0 0 0 4 16h5.5");
  const thread = P.line(6, 8, 6, 16);
  const nut = P.rect(9.5, 5, 3.5, 14, 1);
  const back = P.d("M13 8h3v8h-3");
  const cable = P.d("M16 12h1.5a3 3 0 0 1 3 3v6");
  mk("proximity-sensor", ["proximity sensor", "inductive sensor", "capacitive sensor", "proximity switch", "接近开关", "接近传感器"], [front, thread, nut, back, cable], {
    solid: [nut],
  });
  alias("proximity-sensor", "inductive-sensor", "capacitive-sensor");
}
{
  const box = P.rect(2.5, 4.5, 10, 15, 2.5);
  const lens = P.circle(7.5, 12, 2.5);
  const beam = [P.dot(15.5, 12, 0.4), P.dot(18.25, 12, 0.4)];
  const reflector = P.line(21.25, 7, 21.25, 17);
  mk("photoelectric-sensor", ["photoelectric sensor", "photo eye", "light barrier", "光电传感器", "光电开关"], [box, lens, ...beam, reflector], {
    solid: [box],
    knock: [lens],
  });
}
{
  const body = P.rect(2, 7, 9, 10, 2);
  const thread = P.line(6.5, 7, 6.5, 17);
  const arc = (r) => {
    const d = +(r * Math.SQRT1_2).toFixed(2);
    return P.d(`M${10 + d} ${12 - d}A${r} ${r} 0 0 1 ${10 + d} ${12 + d}`);
  };
  mk("ultrasonic-sensor", ["ultrasonic sensor", "sonar", "distance sensor", "超声波传感器"], [body, thread, arc(5), arc(9.5)], {
    solid: [body],
    knock: [thread],
  });
}
{
  const tank = P.d("M5 7v11.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V7");
  const cap = P.line(9, 3, 15, 3);
  const rod = P.line(12, 3, 12, 17.5);
  const float = P.circle(12, 13, 2);
  const surface = [P.line(5, 13, 8.5, 13), P.line(15.5, 13, 19, 13)];
  mk("level-sensor", ["level sensor", "level transmitter", "float switch", "液位传感器", "液位计"], [tank, cap, rod, float, ...surface], {
    solid: [float],
  });
  alias("level-sensor", "level-gauge", "level-transmitter");
}
{
  // Beam load cell under a downward force, strain holes in the beam.
  const arrow = [P.line(12, 2.5, 12, 7.5), P.poly([[9.5, 5], [12, 7.5], [14.5, 5]])];
  const beam = P.rect(2.5, 10.5, 19, 6.5, 2);
  const holes = [P.dot(8.5, 13.75, 0.75), P.dot(15.5, 13.75, 0.75)];
  const base = P.line(4, 20.5, 20, 20.5);
  mk("load-cell", ["load cell", "force sensor", "weighing sensor", "称重传感器", "测力传感器"], [...arrow, beam, ...holes, base], {
    solid: [beam],
    knock: holes,
  });
  alias("load-cell", "force-sensor");
}
{
  const flanges = [P.line(3, 10, 3, 19), P.line(21, 10, 21, 19)];
  const stubs = [P.line(3, 12, 6.5, 12), P.line(3, 17, 6.5, 17), P.line(17.5, 12, 21, 12), P.line(17.5, 17, 21, 17)];
  const body = P.rect(6.5, 10, 11, 9, 1.5);
  const arrow = [P.line(9.5, 14.5, 14.5, 14.5), P.poly([[12.75, 12.75], [14.5, 14.5], [12.75, 16.25]])];
  const head = P.circle(12, 5, 2.5);
  const stem = P.line(12, 7.5, 12, 10);
  mk("flow-meter", ["flow meter", "flowmeter", "flow sensor", "流量计", "流量传感器"], [...flanges, ...stubs, body, ...arrow, head, stem], {
    solid: [body],
    knock: arrow,
  });
  alias("flow-meter", "flow-sensor");
}
{
  // Round dial on a hex nut and threaded stem.
  const dial = P.circle(12, 9, 6.75);
  const needle = P.line(12, 9, 15, 6);
  const hub = P.dot(12, 9, 0.5);
  const neck = P.line(12, 15.75, 12, 17);
  const nut = P.rect(8, 17, 8, 2.5, 0.75);
  const stem = P.line(12, 19.5, 12, 22);
  mk("pressure-gauge", ["pressure gauge", "manometer", "pressure meter", "压力表", "压力计"], [dial, needle, hub, neck, nut, stem], {
    solid: [dial, nut],
    knock: [needle, hub],
  });
  alias("pressure-gauge", "manometer", "hydraulic-pressure-gauge", "vacuum-gauge");
}
{
  const body = P.rect(5, 2.5, 14, 19, 2.5);
  const screen = P.rect(8, 5.5, 8, 4, 1);
  const dial = P.circle(12, 15, 3);
  const pointer = P.line(12, 15, 13.6, 13.4);
  mk("multimeter", ["multimeter", "voltmeter", "ammeter", "electrical tester", "万用表", "电表"], [body, screen, dial, pointer], {
    solid: [body],
    knock: [screen, dial, pointer],
  });
  alias("multimeter", "voltmeter", "ammeter");
}
{
  // Vernier caliper: beam, fixed jaw, sliding jaw with thumb grip.
  const beam = P.rect(2.5, 5, 19, 4, 1);
  const fixed = P.poly([[3, 9], [6.5, 20], [6.5, 9]]);
  const slider = P.poly([[10, 9], [10, 20], [13.5, 9]]);
  const grip = P.line(13.5, 9, 16.5, 9);
  mk("caliper", ["caliper", "vernier caliper", "measuring tool", "游标卡尺", "卡尺"], [beam, fixed, slider, grip], {
    solid: [P.poly([[3, 9], [6.5, 20], [6.5, 9]], true), P.poly([[10, 9], [10, 20], [13.5, 9]], true)],
  });
  alias("caliper", "vernier-caliper");
}
{
  // C-frame with anvil, spindle and thimble.
  const frame = P.d("M3 4.5v8a7.5 7.5 0 0 0 7.5 7.5H12.5V10");
  const spindle = P.line(6.25, 7, 12.5, 7);
  const sleeve = P.rect(12.5, 4.5, 3.5, 5, 0.75);
  const thimble = P.rect(16, 3, 5.5, 8, 1.5);
  mk("micrometer", ["micrometer", "screw gauge", "outside micrometer", "千分尺", "螺旋测微器"], [frame, spindle, sleeve, thimble], {
    solid: [thimble],
  });
}
{
  // Dial indicator measuring a part: round dial, stem and plunger whose tip rests on the surface.
  const bezel = P.circle(12, 9, 6.5);
  const needle = P.line(12, 9, 12, 4.75);
  const hub = P.dot(12, 9, 0.5);
  const stem = P.line(12, 15.5, 12, 19.5);
  const surface = P.line(4, 21.5, 20, 21.5);
  mk("dial-indicator", ["dial indicator", "dial gauge", "test indicator", "百分表", "千分表"], [bezel, needle, hub, stem, surface], {
    solid: [bezel],
    knock: [needle, hub],
  });
  alias("dial-indicator", "dial-gauge");
}

// =====================================================================
// §14 Vision & Quality
// =====================================================================
{
  // Boxy machine-vision camera with a C-mount lens and front element.
  const body = P.rect(2, 5, 11.5, 14, 2.5);
  const barrel = P.rect(13.5, 8.5, 3, 7, 0.75);
  const front = P.rect(16.5, 6, 5, 12, 1.5);
  const led = P.dot(6, 9, 0.4);
  mk("industrial-camera", ["industrial camera", "machine vision camera", "smart camera", "工业相机", "视觉相机"], [body, barrel, front, led], {
    solid: [body, front],
    knock: [led],
  });
  alias("industrial-camera", "smart-camera", "area-scan-camera", "line-scan-camera");
}
{
  const mount = P.rect(2.5, 8.5, 3, 7, 0.75);
  const barrel = P.rect(5.5, 6, 12, 12, 1.5);
  const rings = [P.line(9.5, 6, 9.5, 18), P.line(13.5, 6, 13.5, 18)];
  const front = P.rect(17.5, 3.5, 4, 17, 1.5);
  mk("machine-vision-lens", ["machine vision lens", "camera lens", "telecentric lens", "视觉镜头", "工业镜头"], [mount, barrel, ...rings, front], {
    solid: [barrel],
    knock: rings,
  });
  alias("machine-vision-lens", "telecentric-lens");
}
{
  // Handheld scan gun facing left, with a beam fan.
  const gun = P.d(kit.rpolyD([[7, 4.5], [20.5, 4.5], [20.5, 11], [16.5, 11], [18, 20], [14, 20], [11.5, 11], [7, 11]], 1.25));
  const beam = [P.line(4.5, 6, 2, 4), P.line(4.5, 9.5, 2, 11.5)];
  mk("barcode-reading", ["barcode reading", "barcode scanner", "scan gun", "code reader", "扫码枪", "条码识别"], [gun, ...beam], {
    solid: [gun],
  });
  alias("barcode-reading", "barcode-scanner", "scan-gun");
}
{
  // Coordinate measuring machine: bridge over a granite table, ram with ball probe.
  const bridge = P.poly([[5, 17.5], [5, 4], [19, 4], [19, 17.5]]);
  const ram = P.line(12, 4, 12, 11);
  const probe = P.circle(12, 13, 2);
  const table = P.rect(2, 17.5, 20, 3.5, 1);
  mk("cmm", ["cmm", "coordinate measuring machine", "3d measurement", "三坐标测量机", "三坐标"], [bridge, ram, probe, table], {
    solid: [probe, table],
  });
}
{
  // X-ray tunnel scanner over a conveyor belt, an X on the housing.
  const housing = P.rect(3.5, 3, 17, 11.5, 2);
  const mark = [P.line(9.25, 6, 14.75, 11.5), P.line(14.75, 6, 9.25, 11.5)];
  const belt = P.rect(2, 17.5, 20, 3.5, 1.75);
  mk("xray-inspection", ["x-ray inspection", "xray", "radiography", "X射线检测", "X光检测"], [housing, ...mark, belt], {
    solid: [housing],
    knock: mark,
  });
  alias("xray-inspection", "pcb-xray");
}
{
  // Box on a weighing belt, with a weight readout above.
  const belt = P.rect(2, 14, 20, 3.5, 1.75);
  const legs = [P.line(5, 17.5, 5, 21), P.line(19, 17.5, 19, 21)];
  const box = P.rect(8.5, 8, 7, 6, 1);
  const arrow = [P.line(12, 2.5, 12, 5.5), P.poly([[10, 4], [12, 6], [14, 4]])];
  mk("checkweigher", ["checkweigher", "check weigher", "weighing conveyor", "检重秤", "重量检测"], [belt, ...legs, box, ...arrow], {
    solid: [box],
  });
}
{
  // Handheld detector: search coil, shaft, grip and arm cuff.
  const coil = ell(7.5, 18.5, 5.5, 3);
  const shaft = P.line(9.5, 15.75, 16.5, 6);
  const grip = P.line(16.5, 6, 20, 2.5);
  const cuff = P.d("M18.5 8.75l2.75 1.75");
  mk("metal-detector", ["metal detector", "metal detection", "foreign body detection", "金属探测器", "金属检测"], [coil, shaft, grip, cuff], {
    solid: [coil],
  });
}
{
  const tube = T(primD(P.rect(8.5, 2, 4, 10, 1)), { r: -30, at: [10.5, 7] });
  const arm = P.d("M14.5 9.5a6 6 0 0 1 1 11.5");
  const stage = P.line(6, 15.5, 12.5, 15.5);
  const base = P.line(4, 21, 20, 21);
  mk("microscope", ["microscope", "lab microscope", "magnifier", "显微镜"], [tube, arm, stage, base], {
    solid: [tube],
  });
}
{
  const lens = P.circle(10, 10, 7);
  const handle = P.line(15, 15, 20.5, 20.5);
  const crack = P.poly([[8, 6.5], [10.75, 9.25], [8.75, 11], [12, 13.75]]);
  mk("defect-detection", ["defect detection", "flaw detection", "crack", "surface inspection", "缺陷检测", "瑕疵检测"], [lens, handle, crack], {
    solid: [lens],
    knock: [crack],
  });
  alias("defect-detection", "surface-inspection", "visual-inspection");
}
{
  const lens = P.circle(10, 10, 7);
  const handle = P.line(15, 15, 20.5, 20.5);
  const check = P.poly([[7, 10.25], [9.25, 12.5], [13.25, 8]]);
  mk("quality-inspection", ["quality inspection", "quality control", "qc", "inspection passed", "质量检验", "质检"], [lens, handle, check], {
    solid: [lens],
    knock: [check],
  });
  alias("quality-inspection", "inspection-station");
}

module.exports = { defs, aliases };
