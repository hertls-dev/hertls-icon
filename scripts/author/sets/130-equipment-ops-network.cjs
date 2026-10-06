// Set 130: Equipment — Maintenance & Monitoring, IIoT & Network (library-industrial-equipment-icon §19–§20),
// plus every equipment key that an existing drawing already answers.
// The equipment library is curated: one hand-drawn icon per recognizable object, look-alikes
// are aliases. Sets 131–139 hold the other sections.
const kit = require("../home-kit.cjs")({ category: "devices", lookBelow: 130 });
const { P, H, mk, badge, look, tfAll, alias, defs, aliases } = kit;
const { clipPrims } = require("../lib.cjs");

// ---------- existing drawings that answer equipment keys ----------
alias("electric-drill", "power-drill");
alias("goggles", "safety-goggles");
alias("gloves", "safety-gloves");
alias("router", "industrial-router");
alias("firewall", "industrial-firewall");
alias("network-switch", "industrial-switch");
alias("risk", "hazard-sign");
alias("temperature-high", "overheat");
alias("review", "inspection-round");
alias("vibration-sensor", "vibration-monitoring");

// =====================================================================
// §19 Maintenance & Monitoring
// =====================================================================
const DROP = [P.d("M18 13.75c1.6 2 3.25 3.6 3.25 5.25a3.25 3.25 0 0 1-6.5 0c0-1.65 1.65-3.25 3.25-5.25Z")];
const TREND = [P.poly([[14.5, 21], [17, 18.25], [18.75, 19.75], [21.5, 16.5]]), P.poly([[19.25, 16.5], [21.5, 16.5], [21.5, 18.75]])];

badge(look("maintenance"), TREND, {
  name: "predictive-maintenance",
  tags: ["predictive maintenance", "condition based", "forecast", "预测性维护", "预测维护"],
});
badge(look("gear"), DROP, {
  name: "lubrication",
  tags: ["lubrication", "lubricate", "oil", "grease", "润滑", "加油"],
});
badge(look("dashboard"), "check", {
  name: "calibration",
  tags: ["calibration", "calibrate", "metrology", "gauge", "校准", "标定", "计量"],
});
badge(look("gear"), "alert", {
  name: "equipment-fault",
  tags: ["equipment fault", "machine fault", "failure", "breakdown", "设备故障", "故障"],
});
{
  // Three-segment dial (availability × performance × quality) with a needle.
  const arc = (a0, a1) => {
    const r = 8.5;
    const pt = (a) => [12 + r * Math.cos((a * Math.PI) / 180), 16.5 + r * Math.sin((a * Math.PI) / 180)].map((v) => +v.toFixed(2));
    const [x0, y0] = pt(a0);
    const [x1, y1] = pt(a1);
    return P.d(`M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`);
  };
  const segs = [arc(180, 222), arc(247, 293), arc(318, 360)];
  const needle = P.line(12, 16.5, 15.75, 11.5);
  const hub = P.circle(12, 16.5, 1.5);
  mk("oee", ["oee", "overall equipment effectiveness", "efficiency", "设备综合效率", "OEE"], [...segs, needle, hub], {
    solid: [hub],
  });
}

// =====================================================================
// §20 IIoT & Network
// =====================================================================
{
  const box = P.rect(3, 10, 18, 9, 2);
  const antennas = [P.line(7, 10, 7, 4), P.line(17, 10, 17, 4)];
  const leds = [P.dot(7.5, 14.5), P.dot(10.5, 14.5)];
  const port = P.line(14, 14.5, 16.5, 14.5);
  mk("industrial-gateway", ["industrial gateway", "edge gateway", "iiot gateway", "protocol converter", "工业网关", "边缘网关"], [box, ...antennas, ...leds, port], {
    solid: [box],
    knock: [...leds, port],
  });
  alias("industrial-gateway", "edge-gateway", "iiot-gateway", "protocol-converter", "wireless-gateway");
}
{
  const screen = P.rect(2, 3, 20, 14, 2);
  const stand = P.line(12, 17, 12, 20.5);
  const base = P.line(8, 20.5, 16, 20.5);
  const tank = P.circle(7.5, 10, 2);
  const pipe = P.line(9.5, 10, 13, 10);
  const vessel = P.rect(13, 7.5, 4.5, 5, 1);
  mk("scada", ["scada", "supervisory control", "process display", "监控系统", "组态监控"], [screen, stand, base, tank, pipe, vessel], {
    solid: [screen],
    knock: [tank, pipe, vessel],
  });
  alias("scada", "scada-software");
}
{
  // A physical cube in front of its digital copy; the copy is cut where the front cube hides it.
  const hex = (cx, cy, r) =>
    [-90, -30, 30, 90, 150, 210].map((a) => [+(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(2), +(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(2)]);
  const a = hex(9, 14.5, 6);
  const front = P.poly(a, true);
  const cube = [front, P.poly([a[5], [9, 14.5], a[1]]), P.line(9, 14.5, 9, 20.5)];
  const b = hex(15, 9.5, 6);
  const hide = new H.paper.Path({ segments: hex(9, 14.5, 8.25), closed: true });
  const copy = clipPrims([P.poly(b, true), P.poly([b[5], [15, 9.5], b[1]]), P.line(15, 9.5, 15, 15.5)], hide);
  hide.remove();
  mk("digital-twin", ["digital twin", "virtual model", "simulation", "数字孪生"], [...cube, ...copy], {
    solid: [front],
    knock: cube.slice(1),
  });
}
{
  const wrench = tfAll(look("maintenance").stroke, { s: 0.8, at: [2.5, 21.5] });
  const waves = [P.d("M15.5 2.5a6 6 0 0 1 6 6"), P.d("M15.5 6a2.5 2.5 0 0 1 2.5 2.5")];
  mk("remote-maintenance", ["remote maintenance", "remote service", "remote support", "远程运维", "远程维护"], [...wrench, ...waves]);
}
badge(look("cloud"), "settings", {
  name: "equipment-cloud",
  tags: ["equipment cloud", "device cloud", "iiot cloud", "设备上云", "工业云"],
});
{
  const trunk = P.line(2.5, 7, 21.5, 7);
  const ends = [P.line(2.5, 4.75, 2.5, 9.25), P.line(21.5, 4.75, 21.5, 9.25)];
  const drops = [5, 12, 19].map((x) => P.line(x, 7, x, 13.5));
  const nodes = [5, 12, 19].map((x) => P.circle(x, 16.25, 1.75));
  mk("fieldbus", ["fieldbus", "profibus", "profinet", "modbus", "can bus", "现场总线"], [trunk, ...ends, ...drops, ...nodes], {
    solid: nodes,
  });
  alias("fieldbus", "profibus", "profinet", "ethercat", "modbus", "can-bus");
}
{
  const wave = P.d("M2 12c1-3.5 2.25-3.5 3.25 0s2.25 3.5 3.25 0");
  const box = P.rect(11.5, 5.5, 10, 13, 2);
  const lead = P.line(8.5, 12, 11.5, 12);
  const dots = [
    [15, 9.5],
    [18, 9.5],
    [15, 14.5],
    [18, 14.5],
  ].map(([x, y]) => P.dot(x, y, 0.35));
  mk("data-acquisition-unit", ["data acquisition", "daq", "data logger", "数据采集", "采集器"], [wave, lead, box, ...dots], {
    solid: [box],
    knock: dots,
  });
  alias("data-acquisition-unit", "data-acquisition");
}

module.exports = { defs, aliases };
