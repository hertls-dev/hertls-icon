// Set 124: Home — Electricity & Power, HVAC & Climate, Smart Home, Home Sensors, Home Security
// (home-icon-library §16–§20).
// Device families share one base drawing; states and connectivity are badge variants, sensors
// carry the same signal glyph, and synonyms are aliases.
const kit = require("../home-kit.cjs")();
const { P, H, defs, aliases, alias, mk, bands, rp, T, ell, ellD, tfAll, head, look, badge, slash } = kit;

// ---------- shared pieces ----------
const HOUSE = "M3.5 10.5 12 3.5l8.5 7V20a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 20Z";
const house = () => P.d(HOUSE);
const BOLT = (x, y, s = 1) =>
  `M${x + 1 * s} ${y - 4.5 * s}L${x - 2.5 * s} ${y + 0.75 * s}H${x + 0.25 * s}L${x - 1 * s} ${y + 4.5 * s}L${x + 2.5 * s} ${y - 0.75 * s}H${x - 0.25 * s}Z`;
const bolt = (x, y, s) => P.d(BOLT(x, y, s));
const arcD = (cx, cy, r, a0, a1) => {
  const pt = (a) => [+(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(2), +(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(2)];
  const [x0, y0] = pt(a0);
  const [x1, y1] = pt(a1);
  return `M${x0} ${y0}A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${x1} ${y1}`;
};
const arc = (...a) => P.d(arcD(...a));
/** Three wavy rising lines (heat). */
const heatLines = (xs, y0, y1) => xs.map((x) => P.d(`M${x} ${y1}c-1.5-1.5 1.5-2.5 0-4s1.5-2.5 0-4`.replace(/c-1\.5/, "c-1.5")).d && P.d(`M${x} ${y1}c-1.25-1.25-1.25-2.5 0-3.75s1.25-2.5 0-3.75${y1 - y0 > 8 ? "s-1.25-2.5 0-3.75" : ""}`));
/** Fan rotor: three blades around a hub. */
const rotor = (cx, cy, r, rot = 0) => {
  const blades = [0, 120, 240].map((a) => {
    const rad = ((a + rot) * Math.PI) / 180;
    return ell(+(cx + Math.cos(rad) * r * 0.55).toFixed(2), +(cy + Math.sin(rad) * r * 0.55).toFixed(2), r * 0.45, r * 0.22, a + rot);
  });
  return [...blades, P.circle(cx, cy, r * 0.18 + 0.4)];
};
const flake = (cx, cy, r) => {
  const out = [];
  for (const a of [90, 30, -30]) {
    const rad = (a * Math.PI) / 180;
    out.push(P.line(+(cx - Math.cos(rad) * r).toFixed(2), +(cy - Math.sin(rad) * r).toFixed(2), +(cx + Math.cos(rad) * r).toFixed(2), +(cy + Math.sin(rad) * r).toFixed(2)));
  }
  for (let a = 0; a < 360; a += 60) {
    const rad = (a * Math.PI) / 180;
    const k = r * 0.6;
    const w = r * 0.3;
    const tip = [+(cx + Math.cos(rad) * (k + w * 0.75)).toFixed(2), +(cy + Math.sin(rad) * (k + w * 0.75)).toFixed(2)];
    const side = (sgn) => {
      const b = rad + sgn * (Math.PI / 2);
      return [+(cx + Math.cos(rad) * k + Math.cos(b) * w).toFixed(2), +(cy + Math.sin(rad) * k + Math.sin(b) * w).toFixed(2)];
    };
    out.push(P.poly([side(-1), tip, side(1)]));
  }
  return out;
};
/** Person standing (head r1.75 + 2px limbs). */
const standing = (x, y = 4.5) => ({
  h0: head(x, y),
  body: [P.line(x, y + 2.25, x, y + 9), P.poly([[x - 2.5, y + 15], [x, y + 9], [x + 2.5, y + 15]]), P.poly([[x - 3, y + 7], [x, y + 4.25], [x + 3, y + 7]])],
});
/** Person walking right. */
const walking = (x, y = 4) => ({
  h0: head(x + 1, y),
  body: [P.line(x + 0.5, y + 2.25, x - 0.5, y + 8.5), P.poly([[x - 0.5, y + 8.5], [x + 2.5, y + 11.5], [x + 3, y + 15.5]]), P.poly([[x - 0.5, y + 8.5], [x - 2, y + 12], [x - 4.5, y + 14.5]]), P.poly([[x + 0.25, y + 4], [x + 3.5, y + 6.25]]), P.poly([[x + 0.25, y + 4], [x - 3, y + 6.5]])],
});

// Badge-zone glyphs drawn around (18, 18).
const G = {
  wifi: [P.d(arcD(18, 21.25, 5, -135, -45)), P.d(arcD(18, 21.25, 2.5, -135, -45)), P.dot(18, 21.25, 0.5)],
  waves: [P.dot(15.25, 20.75, 0.6), P.d(arcD(15.25, 20.75, 3, -90, 0)), P.d(arcD(15.25, 20.75, 6, -90, 0))],
  up: [P.line(18, 21.5, 18, 14.75), P.poly([[15.25, 17.5], [18, 14.75], [20.75, 17.5]])],
  down: [P.line(18, 14.5, 18, 21.25), P.poly([[15.25, 18.5], [18, 21.25], [20.75, 18.5]])],
  bell: [P.d("M15 19.75c.6-.6.75-1.4.75-3a2.25 2.25 0 0 1 4.5 0c0 1.6.15 2.4.75 3Z"), P.line(17.25, 21.75, 18.75, 21.75)],
  leaf: [P.d("M14.75 21.25c0-4 2.5-6.5 6.75-6.75 0 4.25-2.5 6.75-6.75 6.75Z"), P.line(14.75, 21.25, 18, 18)],
  auto: [P.poly([[15, 21.5], [18, 14.5], [21, 21.5]]), P.line(16.25, 19, 19.75, 19)],
  battery: [P.rect(14.5, 15.75, 6.5, 4.5, 1), P.line(22, 17.25, 22, 18.75)],
  bars: [P.line(15, 21.5, 15, 19.5), P.line(18, 21.5, 18, 17), P.line(21, 21.5, 21, 14.5)],
  bolt: [P.d(BOLT(18, 18, 0.8))],
  link: [P.d("M16.75 16.25l1-1a2 2 0 0 1 2.85 2.85l-1 1"), P.d("M19.25 19.75l-1 1a2 2 0 0 1-2.85-2.85l1-1"), P.line(17, 19, 19, 17)],
  siren: [P.d("M15 21v-2.5a3 3 0 0 1 6 0V21Z"), P.line(14.25, 21.5, 21.75, 21.5), P.line(18, 13.75, 18, 14.5)],
};

// =====================================================================
// §16 Electricity & Power
// =====================================================================
{
  const c = P.circle(12, 12, 9.5);
  const b = bolt(12, 12, 1.25);
  mk("electricity", ["electricity", "power", "electric", "用电", "电力", "电"], [c, b], { solid: [c], knock: [b] });
}
const powerOn = (() => {
  const ring = arc(12, 13, 8, -55, 235);
  const stem = P.line(12, 2.5, 12, 11);
  return mk("power-on", ["power on", "turn on", "power button", "开机", "电源开"], [ring, stem], { sec: (h) => h.disc(12, 13, 8) });
})();
slash(powerOn, { name: "power-off", tags: ["power off", "turn off", "shut down", "关机", "电源关"] });

const plugParts = () => [
  P.line(9.5, 2.5, 9.5, 6.5),
  P.line(14.5, 2.5, 14.5, 6.5),
  rp([[6.5, 6.5], [17.5, 6.5], [17.5, 11], [14.5, 15], [9.5, 15], [6.5, 11]], 1.25),
  P.d("M12 15v2.5a3.5 3.5 0 0 0 3.5 3.5h4"),
];
const plug = (() => {
  const parts = plugParts();
  return mk("plug", ["plug", "power plug", "electric plug", "插头", "电源插头", "插电"], parts, { solid: [parts[2]] });
})();
{
  // Horizontal plug pushed into a wall socket on the right.
  const parts = tfAll(plugParts(), { r: 90, s: 0.85, at: [12, 12], dx: 1 });
  const wall = P.d("M21.5 6v12");
  mk("plug-in", ["plug in", "connect power", "insert plug", "插入", "接通电源"], [...parts, wall], { solid: [parts[2]] });
  const out = tfAll(plugParts(), { r: 90, s: 0.8, at: [12, 12], dx: -2.75 });
  mk("plug-out", ["plug out", "unplug", "disconnect power", "拔出", "断开电源"], [...out, P.d("M21.5 6v12")], { solid: [out[2]] });
}
const socketHoles = (cx, cy, s = 1) => [
  P.line(cx - 3 * s, cy - 2 * s, cx - 2 * s, cy - 0.75 * s),
  P.line(cx + 3 * s, cy - 2 * s, cx + 2 * s, cy - 0.75 * s),
  P.line(cx, cy + 1.5 * s, cx, cy + 3 * s),
];
const socket = (() => {
  const plate = P.rect(3, 3, 18, 18, 4);
  const holes = socketHoles(12, 11.5, 1.2);
  return mk("socket", ["socket", "outlet", "power socket", "插座", "电源插座", "墙插"], [plate, ...holes], { solid: [plate], knock: holes });
})();
alias("socket", "wall-socket");
{
  const body = P.rect(5, 10, 14, 11.5, 3);
  const holes = socketHoles(12, 15.5, 1);
  const waves = [arc(12, 9, 2.75, -150, -30), arc(12, 9, 5.5, -145, -35)];
  mk("smart-plug", ["smart plug", "wifi plug", "smart outlet", "智能插座", "联网插座"], [body, ...holes, ...waves], { solid: [body], knock: holes });
}
{
  const plugMini = tfAll(plugParts(), { s: 0.55, at: [12, 2.5], dx: -7, dy: 0.5 });
  const cord = P.d("M5 11.75v2.75a3 3 0 0 0 3 3h5");
  const box = P.rect(13, 14, 8.5, 7, 2);
  const holes = [P.line(16, 16.5, 16, 18.5), P.line(18.5, 16.5, 18.5, 18.5)];
  mk("extension-cord", ["extension cord", "extension lead", "cord", "延长线", "接线"], [...plugMini, cord, box, ...holes], {
    solid: [plugMini[2], box],
    knock: holes,
  });
}
{
  const bar = P.rect(2.5, 8.5, 19, 7, 2);
  const holes = [P.circle(7, 12, 1.25), P.circle(12, 12, 1.25)];
  const sw = P.line(16.5, 11, 18.5, 11);
  const cord = P.d("M4.5 15.5v2.5a3 3 0 0 0 3 3h3");
  mk("power-strip", ["power strip", "power bar", "multi socket", "排插", "插线板"], [bar, ...holes, P.rect(15.75, 10.5, 3.5, 3, 1), cord], {
    solid: [bar],
    knock: [...holes, P.rect(15.75, 10.5, 3.5, 3, 1)],
  });
}
{
  const brick = P.rect(5, 6, 14, 11, 3);
  const prongs = [P.line(9.5, 2.5, 9.5, 6), P.line(14.5, 2.5, 14.5, 6)];
  const b = bolt(12, 11.5, 0.75);
  const cord = P.d("M12 17v1.5a2.5 2.5 0 0 0 2.5 2.5H20");
  mk("charger", ["charger", "power adapter", "charging brick", "充电器", "电源适配器", "充电头"], [brick, ...prongs, b, cord], { solid: [brick], knock: [b] });
}
{
  const pad = ell(12, 18.5, 9, 3);
  const phone = P.rect(8, 2.5, 8, 12.5, 2);
  const b = bolt(12, 8.75, 0.6);
  mk("wireless-charger", ["wireless charger", "charging pad", "qi charger", "无线充", "充电板"], [pad, phone, b], {
    solid: [phone],
    knock: [b],
    sec: (h) => h.union(h.area(pad), h.area(phone)),
  });
}
{
  const h = house();
  const cell = P.rect(8, 12, 8, 5, 1);
  const tip = P.line(17.5, 13.75, 17.5, 15.25);
  const fill = P.line(10, 14.5, 12.5, 14.5);
  mk("battery-home", ["home battery", "powerwall", "energy storage", "家用储能", "储能电池"], [h, cell, tip, fill], {
    sec: (hh) => hh.areaD(HOUSE),
  });
}
{
  const traces = [P.poly([[2.5, 7], [8, 7], [11, 10]]), P.poly([[2.5, 17], [8, 17], [11, 14]]), P.poly([[13, 12], [21.5, 12]]), P.poly([[16, 12], [16, 6], [19.5, 6]]), P.poly([[16, 12], [16, 18], [19.5, 18]])];
  const nodes = [P.circle(12, 12, 1.75), P.circle(20.25, 6, 1.25), P.circle(20.25, 18, 1.25)];
  mk("circuit", ["circuit", "wiring", "electric circuit", "电路", "线路", "电气回路"], [...traces, ...nodes], { solid: nodes, sep: [] });
}
{
  const box = rp([[3.5, 3], [20.5, 3], [20.5, 21], [3.5, 21]], 2.5);
  const slots = [8, 12, 16].map((x) => P.rect(x - 1.25, 7, 2.5, 10, 1.25));
  const toggles = [P.line(8, 8.5, 8, 11), P.line(12, 13, 12, 15.5), P.line(16, 8.5, 16, 11)];
  mk("circuit-breaker", ["circuit breaker", "breaker", "trip switch", "断路器", "空气开关"], [box, ...slots], {
    fill: (h) => h.union(h.sub(h.area(box), h.union(slots.map((s) => h.area(s)))), bands(h, toggles, 2)),
    sec: (h) => h.area(box),
  });
}
{
  const glass = P.rect(6.5, 8.5, 11, 7, 1.5);
  const caps = [P.rect(2.5, 9, 4, 6, 1), P.rect(17.5, 9, 4, 6, 1)];
  const wire = P.poly([[8.5, 12], [10, 10.5], [12, 13.5], [14, 10.5], [15.5, 12]]);
  mk("fuse", ["fuse", "cartridge fuse", "electric fuse", "保险丝", "熔断器", "保险管"], [glass, ...caps, wire], { solid: caps, sec: (h) => h.area(glass) });
}
{
  const cab = P.rect(4, 2.5, 16, 19, 2.5);
  const b = bolt(12, 11, 1);
  const handle = P.line(16.5, 16.5, 16.5, 18.5);
  mk("electrical-panel", ["electrical panel", "fuse box", "distribution board", "配电箱", "电箱"], [cab, b, handle], { solid: [cab], knock: [b, handle] });
}
const meterElectric = (() => {
  const body = P.rect(3.5, 2.5, 17, 19, 3);
  const win = P.rect(6.5, 6, 11, 5, 1);
  const b = bolt(12, 16, 0.65);
  return mk("meter-electric", ["electric meter", "power meter", "kwh meter", "电表", "电能表"], [body, win, b], { solid: [body], knock: [win, b] });
})();
alias("meter-electric", "energy-meter");
badge(meterElectric, G.wifi, { name: "smart-meter", tags: ["smart meter", "connected meter", "utility meter", "智能电表", "远程抄表"] });
{
  const bars = [P.line(5, 20.5, 5, 14), P.line(10, 20.5, 10, 10), P.line(15, 20.5, 15, 15.5)];
  const base = P.line(2.5, 21.5, 21.5, 21.5);
  const b = bolt(18, 6.5, 0.9);
  mk("electricity-usage", ["electricity usage", "power consumption", "kwh", "用电量", "耗电统计"], [...bars, base, b], {
    solid: [b],
    w: 2.5,
    fill: (h) => h.union(bands(h, bars, 3), h.band(base, 2.5), h.area(b), h.band(b, 1.5)),
  });
}
{
  const leaf = P.d("M4 20c0-9 5-15.5 16.5-16 0 11.5-6 16-16.5 16Z");
  const vein = P.line(4, 20, 10, 14);
  const b = bolt(13.5, 11, 0.8);
  mk("energy-saving", ["energy saving", "eco energy", "green power", "节能", "省电"], [leaf, vein, b], { solid: [leaf], knock: [b, vein] });
}
{
  const panel = rp([[2.5, 19], [6.5, 9.5], [21.5, 9.5], [17.5, 19]], 0.75);
  const grid = [P.line(4.5, 14.25, 19.5, 14.25), P.line(11.5, 9.5, 9.5, 19), P.line(16.5, 9.5, 14.5, 19)];
  const stand = P.line(10, 19, 10, 21.5);
  const sun = [P.circle(5.5, 4.5, 1.75), P.line(9, 4.5, 10.5, 4.5), P.line(8, 1.75, 8.75, 1)];
  mk("solar-power", ["solar power", "solar panel", "photovoltaic", "太阳能", "光伏"], [panel, ...grid, stand, P.circle(5.5, 4.5, 1.75)], {
    solid: [panel, P.circle(5.5, 4.5, 1.75)],
    knock: grid,
  });
}
{
  const box = P.rect(3, 3, 18, 18, 3);
  const diag = P.line(4, 20, 20, 4);
  const dc = [P.line(6.5, 8, 11, 8), P.line(6.5, 10.5, 11, 10.5)];
  const ac = P.d("M13 16c.75-1.5 1.5-1.5 2.25 0s1.5 1.5 2.25 0");
  mk("inverter", ["inverter", "dc to ac", "power inverter", "逆变器", "变流器", "电源逆变"], [box, diag, ...dc, ac], { solid: [box], knock: [diag, ...dc, ac] });
}
badge(look("battery-full"), "shield", { name: "backup-power", tags: ["backup power", "ups", "standby power", "备用电源", "不间断电源"] });

// =====================================================================
// §17 HVAC & Climate
// =====================================================================
const thermostat = (() => {
  const ring = P.circle(12, 12, 9.5);
  const scale = arc(12, 12, 5.5, 135, 405);
  const knob = P.dot(15.9, 8.1, 0.6);
  return mk("thermostat", ["thermostat", "climate dial", "temperature control", "恒温器", "温控器", "温控"], [ring, scale, knob], {
    fill: (h) => h.sub(h.disc(12, 12, 10.75), h.band(scale, 1.75), h.disc(15.9, 8.1, 1.4)),
    sec: (h) => h.disc(12, 12, 9.5),
  });
})();
badge(thermostat, G.wifi, { name: "smart-thermostat", tags: ["smart thermostat", "wifi thermostat", "connected thermostat", "智能温控", "联网温控器"] });
badge(look("temperature"), G.up, { name: "temperature-high", tags: ["temperature high", "hot", "overheat", "高温", "温度过高"] });
badge(look("temperature"), G.down, { name: "temperature-low", tags: ["temperature low", "cold", "freezing", "低温", "温度过低"] });
const heatWave = (x) => P.d(`M${x} 15.5c-1.5-1.5-1.5-3 0-4.5s1.5-3 0-4.5`);
{
  const lines = [heatWave(7), heatWave(12), heatWave(17)];
  const base = P.line(3, 20, 21, 20);
  mk("heating", ["heating", "heat on", "warm", "供暖", "制热", "暖气"], [...lines, base], { sec: (h) => h.rrect(3, 4, 18, 14, 2) });
}
const heater = (() => {
  const body = P.rect(3, 9, 18, 10, 2.5);
  const fins = [P.line(7, 12, 7, 16), P.line(10.5, 12, 10.5, 16), P.line(14, 12, 14, 16)];
  const knob = P.circle(17.75, 14, 1);
  const feet = [P.line(6, 19, 6, 21), P.line(18, 19, 18, 21)];
  const waves = [P.d("M8 6c-.75-.75-.75-1.5 0-2.25"), P.d("M12 6c-.75-.75-.75-1.5 0-2.25"), P.d("M16 6c-.75-.75-.75-1.5 0-2.25")];
  return mk("heater", ["heater", "space heater", "electric heater", "加热器", "取暖器", "电暖器"], [body, ...fins, knob, ...feet, ...waves], {
    solid: [body],
    knock: [...fins, knob],
  });
})();
alias("heater", "space-heater");
{
  const cols = [5.5, 9.5, 13.5, 17.5].map((x) => P.rect(x - 1.5, 4, 3, 16, 1.5));
  const pipes = [P.line(2.5, 17, 4, 17), P.line(20, 17, 21.5, 17), P.line(2.5, 7, 4, 7)];
  mk("radiator", ["radiator", "heating radiator", "convector", "散热器", "暖气片", "暖气"], [...cols, ...pipes], { solid: cols, sec: (h) => h.union(cols.map((c) => h.area(c))) });
}
{
  const floor = P.line(2.5, 15, 21.5, 15);
  const pipe = P.d("M3 18.5h15a1.5 1.5 0 0 1 0 3H5");
  const waves = [P.d("M7 12.5c-1.25-1.25-1.25-2.5 0-3.75s1.25-2.5 0-3.75"), P.d("M12 12.5c-1.25-1.25-1.25-2.5 0-3.75s1.25-2.5 0-3.75"), P.d("M17 12.5c-1.25-1.25-1.25-2.5 0-3.75s1.25-2.5 0-3.75")];
  mk("floor-heating", ["floor heating", "underfloor heating", "radiant floor", "地暖", "地热"], [floor, pipe, ...waves], {
    sec: (h) => h.rrect(2.5, 15, 19, 7, 1),
  });
}
{
  const tank = P.rect(6, 2.5, 12, 16, 3);
  const gauge = P.circle(12, 7.5, 2);
  const flame = P.d("M12 11.25c1.25 1.5 2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 .75-2 2-3.5Z");
  const pipes = [P.line(9, 18.5, 9, 21.5), P.line(15, 18.5, 15, 21.5)];
  mk("boiler", ["boiler", "water heater", "combi boiler", "锅炉", "热水炉", "壁挂炉"], [tank, gauge, flame, ...pipes], { solid: [tank], knock: [gauge, flame] });
}
{
  const cab = P.rect(4, 2.5, 16, 19, 2);
  const win = P.rect(8, 11, 8, 6.5, 1.25);
  const flame = P.d("M12 12c1 1.25 1.75 2 1.75 2.75a1.75 1.75 0 0 1-3.5 0c0-.75.75-1.5 1.75-2.75Z");
  const vents = [P.line(7.5, 5.5, 16.5, 5.5), P.line(7.5, 8, 16.5, 8)];
  mk("furnace", ["furnace", "gas furnace", "heating furnace", "暖炉", "火炉", "燃气炉"], [cab, win, flame, ...vents], {
    fill: (h) => h.union(h.sub(h.area(cab), h.band(win, 1.5), bands(h, vents, 1.5)), h.area(flame)),
    sec: (h) => h.area(cab),
  });
}
const airConditioner = (() => {
  const unit = P.rect(2.5, 4, 19, 9, 2.5);
  const vent = P.line(5.5, 10, 18.5, 10);
  const flow = [P.d("M7 16.5c-.5 1.5-.5 3 0 4.5"), P.d("M12 16.5v4.5"), P.d("M17 16.5c.5 1.5.5 3 0 4.5")];
  return mk("air-conditioner", ["air conditioner", "ac unit", "split ac", "空调", "冷气机", "空气调节器"], [unit, vent, ...flow], { solid: [unit], knock: [vent] });
})();
{
  const ceil = P.line(5, 2.5, 19, 2.5);
  const rod = P.line(12, 2.5, 12, 7);
  const motor = P.rect(9.5, 7, 5, 3.5, 1.5);
  const blades = [ell(5.5, 10.25, 4, 1.1), ell(18.5, 10.25, 4, 1.1)];
  const light = P.d("M10 10.5v1a2 2 0 0 0 4 0v-1");
  mk("ceiling-fan", ["ceiling fan", "fan", "overhead fan", "吊扇", "天花扇"], [ceil, rod, motor, ...blades, light], { solid: [motor, ...blades] });
}
{
  const cage = P.circle(12, 9.5, 7.5);
  const rot = rotor(12, 9.5, 6);
  const stand = [P.line(12, 17, 12, 20), P.line(7.5, 21, 16.5, 21)];
  mk("desk-fan", ["desk fan", "table fan", "electric fan", "台扇", "电风扇"], [cage, ...rot, ...stand], {
    fill: (h) => h.union(h.band(cage, 2.5), ...rot.map((p) => h.area(p)), bands(h, stand)),
    sec: (h) => h.disc(12, 9.5, 7.5),
  });
}
{
  const tower = P.rect(8, 2.5, 8, 16, 4);
  const slats = [P.line(10.75, 6.5, 10.75, 14.5), P.line(13.25, 6.5, 13.25, 14.5)];
  const base = P.rect(6, 19.5, 12, 2, 1);
  const flow = [P.d("M17.5 8c1.5.5 2.75.5 4 0"), P.d("M17.5 12c1.5.5 2.75.5 4 0")];
  mk("tower-fan", ["tower fan", "column fan", "bladeless fan", "塔扇", "落地扇"], [tower, ...slats, base, ...flow], {
    solid: [tower, base],
    knock: slats,
  });
}
{
  const frame = P.rect(3, 3, 18, 18, 3);
  const rot = rotor(12, 12, 7, 15);
  mk("exhaust-fan", ["exhaust fan", "extractor fan", "vent fan", "排气扇", "换气扇"], [frame, ...rot], {
    fill: (h) => h.union(h.band(frame, 2.5), ...rot.map((p) => h.area(p))),
    sec: (h) => h.rrect(3, 3, 18, 18, 3),
  });
}
const airVent = (() => {
  const grille = P.rect(3, 4, 18, 16, 2.5);
  const slats = [8, 12, 16].map((y) => P.line(6.5, y, 17.5, y));
  return mk("air-vent", ["air vent", "vent grille", "register", "出风口", "风口"], [grille, ...slats], { solid: [grille], knock: slats });
})();
{
  const grille = P.rect(2.5, 6, 9, 12, 2);
  const slats = [9.5, 12, 14.5].map((y) => P.line(4.75, y, 9.25, y));
  const flow = [P.d("M14 8.5h4.5a2 2 0 1 0-2-2"), P.d("M14 12h7"), P.d("M14 15.5h4.5a2 2 0 1 1-2 2")];
  mk("ventilation", ["ventilation", "airflow", "air circulation", "通风", "换气", "空气流通"], [grille, ...slats, ...flow], { solid: [grille], knock: slats });
}
{
  const h = house();
  const loop = [P.d("M8 12.5a4 4 0 0 1 7.5-1.5"), P.poly([[15.75, 8.75], [15.5, 11], [13.25, 10.75]]), P.d("M16 15a4 4 0 0 1-7.5 1.5"), P.poly([[8.25, 18.75], [8.5, 16.5], [10.75, 16.75]])];
  mk("fresh-air-system", ["fresh air system", "air exchanger", "erv", "新风系统", "新风机"], [h, ...loop], { sec: (hh) => hh.areaD(HOUSE) });
}
alias("air-quality", "fresh-air");
{
  const body = P.d("M7.5 10.5h9l1.5 9a2 2 0 0 1-2 2.25H8a2 2 0 0 1-2-2.25Z");
  const drop = P.d("M12 13.25c1.25 1.5 2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 .75-2 2-3.5Z");
  const mist = [P.d("M9.5 8c-1-1-1-2 0-3s1-2 0-3"), P.d("M14.5 8c-1-1-1-2 0-3s1-2 0-3")];
  mk("humidifier", ["humidifier", "mist maker", "air humidifier", "加湿器", "加湿机", "增湿器"], [body, drop, ...mist], { solid: [body], knock: [drop] });
}
{
  const box = P.rect(4.5, 2.5, 15, 19, 3);
  const grille = [P.line(8, 6, 16, 6), P.line(8, 8.5, 16, 8.5)];
  const drop = P.d("M12 11.5c1.5 1.75 2.5 3 2.5 4.25a2.5 2.5 0 0 1-5 0c0-1.25 1-2.5 2.5-4.25Z");
  mk("dehumidifier", ["dehumidifier", "moisture remover", "dryer", "除湿器", "除湿机", "抽湿机"], [box, ...grille, drop], { solid: [box], knock: [...grille, drop] });
}
{
  const body = P.rect(6, 6.5, 12, 15, 3);
  const dots = [];
  for (const [x, y] of [[10, 11.5], [14, 11.5], [10, 16], [14, 16]]) dots.push(P.dot(x, y, 0.75));
  const flow = [P.d("M8.5 4c1-1 2-1 3 0s2 1 3 0"), P.d("M10 1.75c.75-.5 1.25-.5 2 0")];
  mk("air-purifier", ["air purifier", "air cleaner", "hepa", "净化器", "空气净化"], [body, ...dots, flow[0]], {
    fill: (h) => h.union(h.sub(h.area(body), h.union(dots.map((d) => h.disc(d.x, d.y, 1.1)))), h.band(flow[0], 2.5)),
    sec: (h) => h.area(body),
  });
}
badge(look("humidity"), G.up, { name: "humidity-high", tags: ["humidity high", "humid", "damp", "高湿", "潮湿"] });
badge(look("humidity"), G.down, { name: "humidity-low", tags: ["humidity low", "dry", "low moisture", "低湿", "干燥"] });
slash(look("humidity"), { name: "dry-air", tags: ["dry air", "dryness", "arid", "空气干燥", "干燥空气"] });
alias("wind", "breeze");
const cooling = (() => {
  const f = flake(12, 12, 9);
  return mk("cooling", ["cooling", "cool mode", "snowflake", "制冷", "冷风", "制冷模式"], f, { sec: (h) => h.disc(12, 12, 5) });
})();
{
  const sun = P.circle(12, 12, 4);
  const rays = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.line(+(12 + Math.cos(r) * 7).toFixed(2), +(12 + Math.sin(r) * 7).toFixed(2), +(12 + Math.cos(r) * 9.25).toFixed(2), +(12 + Math.sin(r) * 9.25).toFixed(2));
  });
  mk("heating-mode", ["heating mode", "heat mode", "warm mode", "制热模式", "暖风"], [sun, ...rays], { solid: [sun] });
}
badge(thermostat, G.auto, { name: "auto-climate", tags: ["auto climate", "auto mode", "climate control", "自动温控", "智能控温"] });
badge(thermostat, G.leaf, { name: "eco-climate", tags: ["eco climate", "eco mode", "energy saving climate", "节能温控", "经济模式"] });

// =====================================================================
// §18 Smart Home
// =====================================================================
const smartHome = (() => {
  const h = house();
  const wifi = [P.d(arcD(12, 17.5, 5, -135, -45)), P.d(arcD(12, 17.5, 2.5, -135, -45)), P.dot(12, 17.5, 0.6)];
  return mk("smart-home", ["smart home", "connected home", "iot home", "智能家居", "全屋智能"], [h, ...wifi], {
    solid: [h],
    knock: wifi,
  });
})();
{
  const h = house();
  const loop = [P.d("M8.5 15a3.5 3.5 0 0 1 6.5-1.75"), P.poly([[15.25, 11], [15, 13.25], [12.75, 13]]), P.d("M15.5 15a3.5 3.5 0 0 1-6.5 1.75"), P.poly([[8.75, 19], [9, 16.75], [11.25, 17]])];
  mk("home-automation", ["home automation", "automation", "smart routine", "家庭自动化", "自动化"], [h, ...loop], {
    solid: [h],
    knock: loop,
  });
}
const smartHub = (() => {
  const puck = ell(12, 16, 8.5, 4.5);
  const light = P.line(8, 15.5, 16, 15.5);
  const waves = [arc(12, 9, 3, -150, -30), arc(12, 9, 6.5, -145, -35)];
  return mk("smart-hub", ["smart hub", "home hub", "zigbee hub", "智能网关", "中控"], [puck, light, ...waves], { solid: [puck], knock: [light] });
})();
alias("smart-hub", "home-hub");
badge(look("device"), G.wifi, { name: "smart-device", tags: ["smart device", "iot device", "wifi device", "智能硬件", "物联网设备"] });
badge(look("device"), G.link, { name: "connected-device", tags: ["connected device", "linked device", "paired device", "已连接", "设备连接"] });
badge(look("device"), "dot", { name: "device-online", tags: ["device online", "online", "active device", "在线", "设备在线"] });
alias("device-off", "device-offline");
{
  const h = house();
  const spark = P.d("M12 10.5c.4 2.1 1 2.7 3 3-2 .4-2.6 1-3 3-.4-2-1-2.6-3-3 2-.3 2.6-.9 3-3Z");
  mk("scene-home", ["home scene", "scene", "mood", "家居场景", "情景模式"], [h, spark], { solid: [h], knock: [spark] });
}
{
  const loop = P.d("M19.5 12a7.5 7.5 0 1 1-2.2-5.3");
  const tip = P.poly([[18, 3.5], [17.5, 6.75], [14.25, 6.5]]);
  const dots = [P.dot(9, 12, 0.6), P.dot(12, 12, 0.6), P.dot(15, 12, 0.6)];
  mk("routine", ["routine", "daily routine", "sequence", "例程", "日常流程", "惯例"], [loop, tip, ...dots], { sec: (h) => h.disc(12, 12, 7.5) });
}
badge(look("home"), "clock", { name: "schedule-home", tags: ["home schedule", "timer", "scheduled scene", "家居定时", "定时任务"] });
{
  const hand = P.d("M10 21.5v-5.75l-2.6-2.6a1.5 1.5 0 0 1 2.1-2.15L10.5 12V5.5a1.5 1.5 0 0 1 3 0V11h3a2.25 2.25 0 0 1 2.2 2.6l-.7 4.4a4.25 4.25 0 0 1-4.2 3.5Z");
  const arcs = [P.d("M6 6.5a6 6 0 0 1 2.5-3.5"), P.d("M18 6.5a6 6 0 0 0-2.5-3.5")];
  mk("gesture-control", ["gesture control", "hand gesture", "touchless", "手势控制", "隔空手势"], [hand, ...arcs], { solid: [hand] });
}
{
  const phone = P.rect(6, 2.5, 12, 19, 2.5);
  const roof = P.poly([[8.75, 11.5], [12, 8.5], [15.25, 11.5], [15.25, 15], [8.75, 15]], true);
  const bar = P.line(10.5, 18.5, 13.5, 18.5);
  mk("app-control", ["app control", "phone control", "mobile app", "手机控制", "应用控制"], [phone, roof, bar], { solid: [phone], knock: [roof, bar] });
}
{
  const plate = P.rect(3, 3, 18, 18, 4);
  const rocker = P.rect(8.5, 7, 7, 10, 1.5);
  const waves = [arc(18.5, 5.5, 1.5, 90, 180)];
  mk("smart-switch", ["smart switch", "wall switch", "light switch", "智能面板", "墙壁开关"], [plate, rocker, P.line(8.5, 12, 15.5, 12)], {
    fill: (h) => h.union(h.sub(h.area(plate), h.band(rocker, 1.5)), h.sub(h.area(P.rect(9.25, 7.75, 5.5, 4.25, 0.5)), h.disc(0, 0, 0.01))),
    sec: (h) => h.area(plate),
  });
}
{
  const ring = P.circle(12, 13.5, 8);
  const btn = P.circle(12, 13.5, 4);
  const waves = [arc(12, 13.5, 10.5, -125, -55)];
  mk("smart-button", ["smart button", "wireless button", "scene button", "无线按钮", "一键场景"], [ring, btn, ...waves], { solid: [btn], sec: (h) => h.disc(12, 13.5, 8) });
}
{
  const box = P.rect(4, 6, 16, 12, 2.5);
  const pins = [P.line(7.5, 18, 7.5, 21), P.line(12, 18, 12, 21), P.line(16.5, 18, 16.5, 21), P.line(7.5, 3, 7.5, 6), P.line(16.5, 3, 16.5, 6)];
  const b = bolt(12, 12, 0.75);
  mk("smart-relay", ["smart relay", "relay module", "switch module", "智能继电器", "通断器"], [box, ...pins, b], { solid: [box], knock: [b] });
}
alias("sensor", "smart-sensor");
{
  const screen = P.rect(2.5, 3.5, 19, 13, 2.5);
  const roof = P.poly([[9, 11], [12, 8], [15, 11], [15, 13.5], [9, 13.5]], true);
  const foot = P.d("M7 16.5l-1.5 5h13l-1.5-5");
  mk("smart-display", ["smart display", "smart screen", "hub display", "智能屏", "带屏音箱"], [screen, roof, foot], { solid: [screen], knock: [roof] });
}
{
  const body = P.d("M6.5 6.5a5.5 2 0 0 1 11 0V19a5.5 2 0 0 1-11 0Z");
  const ringTop = ell(12, 6.5, 5.5, 2);
  const grille = [P.dot(10, 12.5, 0.6), P.dot(14, 12.5, 0.6), P.dot(10, 16.5, 0.6), P.dot(14, 16.5, 0.6)];
  mk("smart-speaker", ["smart speaker", "voice speaker", "echo", "智能音箱", "语音音箱"], [body, ringTop, ...grille], {
    fill: (h) => h.sub(h.union(h.area(body), h.band(body, 2.5)), h.band(ringTop, 1.5), h.union(grille.map((d) => h.disc(d.x, d.y, 1.1)))),
    sec: (h) => h.area(body),
  });
}
const voiceAssistant = (() => {
  const puck = ell(12, 17, 7.5, 3.5);
  const ring = P.line(7.5, 16.5, 16.5, 16.5);
  const waves = [P.line(5.5, 7.5, 5.5, 9.5), P.line(9, 5.5, 9, 10), P.line(12, 3, 12, 10), P.line(15, 5.5, 15, 10), P.line(18.5, 7.5, 18.5, 9.5)];
  return mk("voice-assistant", ["voice assistant", "assistant", "voice ai", "语音助手", "智能助手"], [puck, ring, ...waves], { solid: [puck], knock: [ring] });
})();
alias("voice-assistant", "home-assistant");
alias("gateway", "bridge");
alias("remote-control", "controller");
const pairing = (() => {
  const a = P.rect(2.5, 6, 6.5, 12, 2);
  const b = P.rect(15, 6, 6.5, 12, 2);
  const dots = [P.dot(10.75, 12, 0.6), P.dot(12, 12, 0.6), P.dot(13.25, 12, 0.6)];
  return mk("pairing", ["pairing", "pair devices", "bluetooth pair", "配对", "设备配对", "绑定"], [a, b, P.dot(11, 12, 0.5), P.dot(13, 12, 0.5)], { solid: [a, b] });
})();
badge(pairing, "check", { name: "paired", tags: ["paired", "pairing done", "bound", "已配对", "已绑定"] });
badge(pairing, "x", { name: "unpaired", tags: ["unpaired", "not paired", "unbound", "未配对", "未绑定"] });
badge(look("chip"), "settings", { name: "firmware", tags: ["firmware", "device software", "embedded", "固件", "固件版本", "设备固件"] });
badge(look("chip"), G.up, { name: "firmware-update", tags: ["firmware update", "ota update", "upgrade", "固件升级", "OTA"] });
badge(look("automation"), "check", { name: "automation-on", tags: ["automation on", "enabled", "auto on", "自动化开", "启用自动化"] });
slash(look("automation"), { name: "automation-off", tags: ["automation off", "disabled", "auto off", "自动化关", "停用自动化"] });

// =====================================================================
// §19 Home Sensors
// =====================================================================
const sensorOf = (base, name, tags) => badge(base, G.waves, { name, tags });
const motionFig = (() => {
  const { h0, body } = walking(9, 4);
  const lines = [P.line(2.5, 11, 4.5, 11), P.line(2.5, 15, 4, 15)];
  return { h0, body, lines };
})();
const motionBase = (() => {
  const { h0, body, lines } = motionFig;
  return { stroke: [h0, ...body, ...lines], fill: (h) => h.union(h.disc(h0.cx, h0.cy, 2.75), bands(h, body, 2.75), bands(h, lines)), secondary: (h) => h.disc(h0.cx, h0.cy, 1.75) };
})();
const motionSensor = sensorOf(motionBase, "motion-sensor", ["motion sensor", "pir sensor", "movement detector", "人体感应", "移动侦测"]);
{
  const { h0, body } = standing(9, 4);
  const base = { stroke: [h0, ...body], fill: (h) => h.union(h.disc(h0.cx, h0.cy, 2.75), bands(h, body, 2.75)), secondary: (h) => h.disc(h0.cx, h0.cy, 1.75) };
  sensorOf(base, "presence-sensor", ["presence sensor", "mmwave sensor", "human presence", "人在感应", "人体存在"]);
  alias("presence-sensor", "occupancy-sensor");
}
const doorShape = (() => {
  const frame = P.poly([[4, 21.5], [4, 3], [16, 3], [16, 21.5]]);
  const knob = P.dot(13, 12.5, 0.75);
  const floor = P.line(2.5, 21.5, 17.5, 21.5);
  return { stroke: [frame, knob, floor], fill: (h) => h.union(h.sub(h.areaD("M4 3h12v18.5H4Z"), h.disc(13, 12.5, 1.25)), h.band(frame, 2.5), h.band(floor, 2.5)), secondary: (h) => h.areaD("M4 3h12v18.5H4Z") };
})();
sensorOf(doorShape, "door-sensor", ["door sensor", "door contact", "entry sensor", "门磁", "门窗感应"]);
const windowShape = (() => {
  const frame = P.rect(3, 3, 14, 16, 1.5);
  const bars = [P.line(10, 3, 10, 19), P.line(3, 11, 17, 11)];
  return { stroke: [frame, ...bars], fill: (h) => h.union(h.band(frame, 2.5), bands(h, bars)), secondary: (h) => h.rrect(3, 3, 14, 16, 1.5) };
})();
sensorOf(windowShape, "window-sensor", ["window sensor", "window contact", "window alarm", "窗磁", "窗户感应"]);
{
  const a = P.rect(3, 4, 6, 16, 1.5);
  const b = P.rect(11.5, 7, 4.5, 10, 1.5);
  const base = { stroke: [a, b], fill: (h) => h.union(h.area(a), h.band(a, 2.5), h.area(b), h.band(b, 2.5)), secondary: (h) => h.union(h.area(a), h.area(b)) };
  sensorOf(base, "contact-sensor", ["contact sensor", "magnetic contact", "reed sensor", "磁感应器", "门窗磁"]);
}
sensorOf(look("temperature"), "temperature-sensor", ["temperature sensor", "thermo sensor", "temp probe", "温度计", "温感"]);
sensorOf(look("humidity"), "humidity-sensor", ["humidity sensor", "hygrometer", "moisture sensor", "湿度计", "湿感"]);
{
  const sun = P.circle(9, 9, 3.5);
  const rays = [[9, 2.5, 9, 3.75], [9, 14.25, 9, 15.5], [2.5, 9, 3.75, 9], [14.25, 9, 15.5, 9], [4.4, 4.4, 5.3, 5.3], [12.7, 12.7, 13.6, 13.6], [13.6, 4.4, 12.7, 5.3], [4.4, 13.6, 5.3, 12.7]].map((c) => P.line(...c));
  const base = { stroke: [sun, ...rays], fill: (h) => h.union(h.disc(9, 9, 4.75), bands(h, rays)), secondary: (h) => h.disc(9, 9, 3.5) };
  sensorOf(base, "light-sensor", ["light sensor", "lux sensor", "ambient light", "光感", "光线感应"]);
  alias("light-sensor", "illuminance-sensor");
}
{
  const disc = P.d("M3 6.5h18a8 4 0 0 1-8 4h-2a8 4 0 0 1-8-4Z");
  const ceil = P.line(5, 3, 19, 3);
  const smoke = [P.d("M8 20c-1-1-1-2 0-3s1-2 0-3"), P.d("M12 21.5c-1-1-1-2 0-3s1-2 0-3"), P.d("M16 20c-1-1-1-2 0-3s1-2 0-3")];
  mk("smoke-detector", ["smoke detector", "smoke alarm", "fire alarm", "烟感", "烟雾报警器"], [ceil, disc, ...smoke], { solid: [disc] });
  alias("smoke-detector", "smoke-sensor");
}
{
  const unit = P.rect(4.5, 2.5, 15, 19, 3);
  const flame = P.d("M12 7.5c2 2.25 3.25 4 3.25 5.75a3.25 3.25 0 0 1-6.5 0c0-1.75 1.25-3.5 3.25-5.75Z");
  const led = P.line(10.5, 18.25, 13.5, 18.25);
  mk("gas-detector", ["gas detector", "gas alarm", "leak detector", "燃气报警器", "可燃气体探测"], [unit, flame, led], { solid: [unit], knock: [flame, led] });
  alias("gas-detector", "gas-sensor");
}
{
  const plate = P.rect(2.5, 4, 19, 16, 3);
  const c = P.d("M10.25 9.75a2.75 2.75 0 1 0 0 4.5");
  const o = P.circle(15, 12, 2.5);
  mk("carbon-monoxide", ["carbon monoxide", "co detector", "co alarm", "一氧化碳", "CO报警器", "一氧化碳检测"], [plate, c, o], { solid: [plate], knock: [c, o] });
}
{
  const drop = P.d("M10 3c3 3.5 5 6.25 5 8.5a5 5 0 0 1-10 0c0-2.25 2-5 5-8.5Z");
  const puddle = P.d("M2.5 20.5c2-1 4-1 6 0s4 1 6 0");
  const base = { stroke: [drop, puddle], fill: (h) => h.union(h.areaD("M10 3c3 3.5 5 6.25 5 8.5a5 5 0 0 1-10 0c0-2.25 2-5 5-8.5Z"), h.band(drop, 2.5), h.band(puddle, 2.5)), secondary: (h) => h.areaD("M10 3c3 3.5 5 6.25 5 8.5a5 5 0 0 1-10 0c0-2.25 2-5 5-8.5Z") };
  sensorOf(base, "water-leak-sensor", ["water leak sensor", "leak detector", "water sensor", "漏水感应", "水浸传感器"]);
  alias("water-leak-sensor", "flood-sensor");
}
{
  const dev = P.rect(8, 6, 8, 12, 2);
  const zl = P.poly([[5, 6.5], [3, 9], [5, 12], [3, 15], [5, 17.5]]);
  const zr = P.poly([[19, 6.5], [21, 9], [19, 12], [21, 15], [19, 17.5]]);
  mk("vibration-sensor", ["vibration sensor", "shock sensor", "tremor", "震动感应", "震动传感器"], [dev, zl, zr], { solid: [dev] });
}
{
  const bars = [[4, 10, 14], [8, 6.5, 17.5], [12, 4, 20], [16, 7.5, 16.5]].map(([x, a, b]) => P.line(x, a, x, b));
  const base = { stroke: bars, fill: (h) => bands(h, bars, 2.5), secondary: (h) => h.rrect(3, 4, 14, 16, 2) };
  sensorOf(base, "sound-sensor", ["sound sensor", "audio sensor", "microphone sensor", "声音感应", "声控"]);
  alias("sound-sensor", "noise-sensor");
}
sensorOf(look("air-quality"), "air-quality-sensor", ["air quality sensor", "aqi sensor", "pm2.5 monitor", "空气检测仪", "空气质量监测"]);
{
  const dial = P.circle(12, 12, 9.5);
  const needle = P.line(12, 12, 16, 8);
  const hub = P.circle(12, 12, 1.5);
  const ticks = [P.line(6, 15, 7.25, 14.25), P.line(12, 5.5, 12, 7), P.line(18, 15, 16.75, 14.25)];
  mk("pressure-sensor", ["pressure sensor", "pressure gauge", "manometer", "压力表", "气压计"], [dial, needle, hub, ...ticks], {
    solid: [hub],
    sec: (h) => h.disc(12, 12, 9.5),
  });
}
sensorOf(look("rain"), "rain-sensor", ["rain sensor", "rain detector", "precipitation", "雨量感应", "雨滴传感器"]);
{
  const pole = P.line(12, 9, 12, 21.5);
  const arms = [P.line(12, 7, 5, 7), P.line(12, 7, 19, 7)];
  const cups = [P.d("M2.5 7a2.5 2.5 0 0 0 5 0Z"), P.d("M16.5 7a2.5 2.5 0 0 1 5 0Z")];
  const hub = P.circle(12, 7, 1.75);
  const base = P.line(8, 21.5, 16, 21.5);
  mk("wind-sensor", ["wind sensor", "anemometer", "wind gauge", "风速计", "风速仪"], [pole, ...arms, ...cups, hub, base], { solid: [...cups, hub] });
}
{
  const soil = P.line(2.5, 15, 21.5, 15);
  const probe = rp([[10, 4], [14, 4], [14, 17], [12, 20.5], [10, 17]], 0.75);
  const drop = P.d("M18.5 5.5c1.25 1.5 2 2.5 2 3.5a2 2 0 0 1-4 0c0-1 .75-2 2-3.5Z");
  const dots = [P.dot(4.5, 18.5, 0.6), P.dot(7.5, 20.5, 0.6), P.dot(17.5, 19, 0.6)];
  mk("soil-moisture-sensor", ["soil moisture sensor", "soil sensor", "plant sensor", "土壤湿度传感器", "土壤检测"], [soil, probe, drop, ...dots], {
    solid: [probe, drop],
    fill: (h) => h.union(h.sub(h.band(soil, 2.5), h.band(probe, 4.5)), h.area(probe), h.band(probe, 2.5), h.area(drop), h.band(drop, 2), ...dots.map((d) => h.disc(d.x, d.y, 1.1))),
  });
}
{
  const plate = P.rect(3, 6, 18, 3, 1.5);
  const body = P.d("M5 9h14l1 10.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z");
  const dial = P.circle(12, 15, 3);
  const needle = P.line(12, 15, 13.5, 13.5);
  mk("weight-sensor", ["weight sensor", "load cell", "scale", "称重传感器", "体重秤"], [plate, body, dial, needle], {
    solid: [plate, body],
    knock: [dial, needle],
  });
}
badge(look("sensor"), G.battery, { name: "sensor-battery", tags: ["sensor battery", "battery level", "low battery sensor", "传感器电量", "电池电量"] });
badge(look("sensor"), G.bars, { name: "sensor-signal", tags: ["sensor signal", "signal strength", "rssi", "传感器信号", "信号强度"] });

// =====================================================================
// §20 Home Security
// =====================================================================
{
  const sh = P.d("M12 2.5l8.5 3v6.25c0 5-3.6 8.6-8.5 10-4.9-1.4-8.5-5-8.5-10V5.5Z");
  const roof = P.poly([[8, 12.5], [12, 9], [16, 12.5], [16, 16.5], [8, 16.5]], true);
  mk("shield-home", ["home shield", "home protection", "secure home", "家庭防护", "安全守护"], [sh, roof], { solid: [sh], knock: [roof] });
}
badge(look("home"), G.siren, { name: "alarm-home", tags: ["home alarm", "house alarm", "security alarm", "家庭报警", "防盗报警"] });
alias("emergency", "siren");
badge(look("emergency"), "check", { name: "alarm-on", tags: ["alarm on", "alarm armed", "siren on", "报警开启", "警报开"] });
const cctv = () => {
  const body = T("M3 6.5h13l3 3v3H3Z", { r: 15, at: [10, 9] });
  const lens = P.line(18.5, 12.25, 21, 13);
  const mount = P.poly([[9, 13], [9, 17], [4, 17]]);
  const wall = P.line(3, 14, 3, 20);
  return [body, mount, wall];
};
const cameraSecurity = (() => {
  const parts = cctv();
  return mk("camera-security", ["security camera", "cctv", "surveillance camera", "监控摄像头", "安防摄像机"], parts, { solid: [parts[0]] });
})();
alias("camera-security", "outdoor-camera");
{
  const cube = P.rect(5.5, 3, 13, 12.5, 3.5);
  const lens = P.circle(12, 9.25, 3);
  const led = P.dot(15.5, 6, 0.5);
  const stand = [P.line(12, 15.5, 12, 19), P.line(7.5, 20.5, 16.5, 20.5)];
  mk("indoor-camera", ["indoor camera", "home camera", "baby cam", "室内摄像头", "家用摄像机"], [cube, lens, ...stand], {
    solid: [cube],
    knock: [lens],
  });
}
const doorbellCam = (() => {
  const body = rp([[7, 2.5], [17, 2.5], [17, 21.5], [7, 21.5]], 4.5);
  const lens = P.circle(12, 8, 2.25);
  const btn = P.circle(12, 15.5, 2);
  return mk("doorbell-camera", ["doorbell camera", "video doorbell", "door cam", "可视门铃", "门铃摄像机"], [body, lens, btn], {
    solid: [body],
    knock: [lens, btn],
  });
})();
badge(look("bell"), G.wifi, { name: "smart-doorbell", tags: ["smart doorbell", "wifi doorbell", "connected bell", "智能门铃", "无线门铃"] });
{
  const door = P.rect(5, 2.5, 14, 19, 1.5);
  const hole = P.circle(12, 8, 2.5);
  const knob = P.dot(16, 13, 0.75);
  mk("peephole-camera", ["peephole camera", "door viewer", "smart peephole", "猫眼摄像头", "电子猫眼"], [door, hole, knob], {
    fill: (h) => h.sub(h.area(door), h.band(hole, 1.5), h.disc(16, 13, 1)),
    sec: (h) => h.area(door),
  });
}
{
  const panel = P.rect(5, 2.5, 14, 19, 2.5);
  const screen = P.rect(7.75, 5.25, 8.5, 6.5, 1);
  const keys = [P.dot(9.5, 15, 0.6), P.dot(12, 15, 0.6), P.dot(14.5, 15, 0.6), P.dot(9.5, 18, 0.6), P.dot(12, 18, 0.6), P.dot(14.5, 18, 0.6)];
  mk("video-intercom", ["video intercom", "door phone", "entry panel", "可视对讲", "楼宇对讲"], [panel, screen, ...keys], {
    fill: (h) => h.sub(h.area(panel), h.band(screen, 1.5), h.union(keys.map((k) => h.disc(k.x, k.y, 1)))),
    sec: (h) => h.area(panel),
  });
}
badge(look("lock"), G.wifi, { name: "smart-lock", tags: ["smart lock", "wifi lock", "connected lock", "智能门锁", "电子锁"] });
const lockBody = () => [P.rect(4.5, 10, 15, 11.5, 2.5), P.d("M8 10V7a4 4 0 0 1 8 0v3")];
{
  const [body, shackle] = lockBody();
  const keys = [9, 12, 15].flatMap((x) => [P.dot(x, 13.5, 0.6), P.dot(x, 17.5, 0.6)]);
  mk("keypad-lock", ["keypad lock", "code lock", "pin lock", "密码锁", "按键锁"], [body, shackle, ...keys], {
    fill: (h) => h.union(h.sub(h.union(h.area(body), h.band(body, 2.5)), h.union(keys.map((k) => h.disc(k.x, k.y, 1)))), h.band(shackle, 2.5)),
    sec: (h) => h.area(body),
  });
}
{
  const [body, shackle] = lockBody();
  const fp = [P.d("M9.5 19.5v-3a2.5 2.5 0 0 1 5 0v1"), P.d("M12 19v-2.5")];
  mk("fingerprint-lock", ["fingerprint lock", "biometric lock", "touch lock", "指纹锁", "生物识别锁"], [body, shackle, ...fp], {
    solid: [body],
    knock: fp,
  });
}
badge(look("face-id"), "lock", { name: "face-lock", tags: ["face lock", "face recognition lock", "face unlock", "人脸锁", "刷脸开锁"] });
badge(look("key"), "lock", { name: "key-lock", tags: ["key lock", "mechanical lock", "keyed lock", "钥匙锁", "机械锁"] });
{
  const plate = P.rect(3, 3, 7, 18, 2);
  const bolt1 = P.rect(10, 10, 9.5, 4, 1);
  const strike = P.line(21.5, 7, 21.5, 17);
  const turn = P.line(6.5, 9, 6.5, 15);
  mk("deadbolt", ["deadbolt", "bolt lock", "door bolt", "插销锁", "门栓"], [plate, bolt1, strike, turn], { solid: [plate, bolt1], knock: [turn] });
}
const keycard = (() => {
  const card = P.rect(2, 6, 13, 12, 2);
  const chip = P.rect(4.75, 9, 4, 3.5, 0.75);
  const waves = [arc(15, 12, 2.5, -60, 60), arc(15, 12, 5, -55, 55)];
  return mk("keycard", ["keycard", "access card", "rfid card", "门卡", "房卡"], [card, chip, ...waves], { solid: [card], knock: [chip] });
})();
{
  const reader = P.rect(12.5, 2.5, 9, 19, 2.5);
  const led = P.line(15.5, 6, 18.5, 6);
  const card = T("M2.5 11h9a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 1 18.5v-6A1.5 1.5 0 0 1 2.5 11Z", { r: -20, at: [7, 15.5], dx: 2.5, dy: -0.5 });
  mk("access-control", ["access control", "card reader", "entry control", "门禁", "刷卡门禁"], [reader, led, card], {
    fill: (h) => h.union(h.sub(h.area(reader), h.band(led, 1.5), h.union(h.area(card), h.band(card, 4.5))), h.area(card), h.band(card, 2.5)),
    sec: (h) => h.area(reader),
  });
}
badge(look("gate"), G.wifi, { name: "gate-control", tags: ["gate control", "gate opener", "remote gate", "大门控制", "电动门"] });
const garage = (() => {
  const shell = P.d("M2.5 9.5 12 3l9.5 6.5V21.5");
  const left = P.line(2.5, 9.5, 2.5, 21.5);
  const door = [P.line(6, 12, 18, 12), P.line(6, 15, 18, 15), P.line(6, 18, 18, 18)];
  return { stroke: [shell, left, ...door], fill: (h) => h.union(bands(h, [shell, left]), bands(h, door, 2)), secondary: (h) => h.areaD("M2.5 9.5 12 3l9.5 6.5v12h-19Z") };
})();
badge(garage, "shield", { name: "garage-security", tags: ["garage security", "garage alarm", "secure garage", "车库安防", "车库防盗"] });
badge(motionBase, "alert", { name: "motion-alert", tags: ["motion alert", "movement alert", "motion detected", "移动报警", "移动侦测告警"] });
{
  const fence = P.d("M3 12V5.5a2.5 2.5 0 0 1 2.5-2.5H18.5A2.5 2.5 0 0 1 21 5.5V12");
  const { h0, body } = walking(11.5, 6);
  mk("intrusion", ["intrusion", "intruder", "trespass", "入侵", "非法闯入"], [fence, h0, ...body], {
    sep: [h0, ...body],
    fill: (h) => h.union(h.sub(h.band(fence, 2.5), h.union(h.disc(h0.cx, h0.cy, 4), bands(h, body, 5))), h.disc(h0.cx, h0.cy, 2.75), bands(h, body, 2.75)),
    sec: (h) => h.disc(h0.cx, h0.cy, 1.75),
  });
}
{
  const door = P.rect(4, 2.5, 13, 19, 1.5);
  const crack = P.poly([[10, 2.5], [8.5, 7], [11.5, 9.5], [9, 14], [11, 17]]);
  const bar = P.line(13, 21.5, 21, 7);
  mk("break-in", ["break in", "burglary", "forced entry", "入室盗窃", "撬门"], [door, crack, bar], {
    fill: (h) => h.union(h.sub(h.area(door), h.band(crack, 1.5), h.band(bar, 4.75)), h.band(bar, 2.5)),
    sec: (h) => h.area(door),
  });
}
{
  const pane = P.rect(3, 3, 18, 18, 2);
  const cracks = [P.poly([[12, 12], [9.5, 8], [7, 3.5]]), P.poly([[12, 12], [16, 10.5], [20.5, 8]]), P.poly([[12, 12], [13, 16.5], [16, 20.5]]), P.poly([[12, 12], [7.5, 13], [3.5, 15]])];
  mk("glass-break", ["glass break", "glass break sensor", "shattered window", "玻璃破碎", "碎玻璃"], [pane, ...cracks], { solid: [pane], knock: cracks });
}
{
  const btn = P.circle(12, 13, 7);
  const mark = [P.line(12, 9.5, 12, 13.5), P.dot(12, 16.5, 0.6)];
  const rays = [P.line(12, 2.5, 12, 4), P.line(4, 5.5, 5.25, 6.75), P.line(20, 5.5, 18.75, 6.75)];
  mk("panic-button", ["panic button", "sos button", "emergency button", "紧急按钮", "SOS"], [btn, ...mark, ...rays], {
    fill: (h) => h.union(h.sub(h.disc(12, 13, 8.25), bands(h, [mark[0]], 2), h.disc(12, 16.5, 1.2)), bands(h, rays)),
    sec: (h) => h.disc(12, 13, 7),
  });
  alias("panic-button", "emergency-button");
}
{
  const plan = P.rect(3, 3, 18, 18, 2.5);
  const walls = [P.line(12, 3, 12, 21), P.line(3, 12, 12, 12)];
  const zone = P.rect(14.5, 5.5, 4, 4, 0.5);
  mk("security-zone", ["security zone", "alarm zone", "protected area", "防区", "安防区域"], [plan, ...walls], {
    fill: (h) => h.union(h.band(plan, 2.5), bands(h, walls), h.rrect(12, 3, 9, 9, 0)),
    sec: (h) => h.rrect(12, 12, 9, 9, 0),
  });
}
badge(look("shield"), "lock", { name: "armed", tags: ["armed", "arm alarm", "security on", "布防", "已布防"] });
badge(look("shield"), "unlock", { name: "disarmed", tags: ["disarmed", "disarm alarm", "security off", "撤防", "已撤防"] });
{
  const h = house();
  const hd = head(12, 11);
  const body = P.d("M8 20.5v-1a4 4 0 0 1 8 0v1");
  mk("home-mode", ["home mode", "at home", "stay mode", "在家模式", "居家模式"], [h, hd, body], {
    solid: [h],
    fill: (hh) => hh.sub(hh.union(hh.areaD(HOUSE), hh.band(h, 2.5)), hh.disc(12, 11, 2.25), hh.band(body, 1.75)),
    sec: (hh) => hh.areaD(HOUSE),
  });
}
{
  const h = P.d("M2.5 10 9 4.5l6.5 5.5");
  const wallL = P.line(4, 9, 4, 21);
  const doorFrame = P.poly([[14, 12], [14, 21]]);
  const floor = P.line(2.5, 21, 15.5, 21);
  const arrow = [P.line(10, 16, 21.5, 16), P.poly([[18.5, 13], [21.5, 16], [18.5, 19]])];
  mk("away-mode", ["away mode", "leave home", "vacation mode", "离家模式", "外出模式"], [h, wallL, doorFrame, floor, ...arrow], {
    sec: (hh) => hh.areaD("M2.5 10 9 4.5l5 4.25V21H4Z"),
  });
}
{
  const h = P.d("M8 12.5 12 9l4 3.5V16H8Z");
  const corners = [
    P.d("M3 7V5.5A2.5 2.5 0 0 1 5.5 3H7"),
    P.d("M17 3h1.5A2.5 2.5 0 0 1 21 5.5V7"),
    P.d("M21 17v1.5a2.5 2.5 0 0 1-2.5 2.5H17"),
    P.d("M7 21H5.5A2.5 2.5 0 0 1 3 18.5V17"),
  ];
  const mids = [P.line(10, 3, 14, 3), P.line(21, 10, 21, 14), P.line(10, 21, 14, 21), P.line(3, 10, 3, 14)];
  mk("perimeter", ["perimeter", "boundary", "fence line", "周界", "电子围栏", "周界防护"], [h, ...corners, ...mids], { solid: [h] });
}
{
  const corners = [P.d("M3 8V5a2 2 0 0 1 2-2h3"), P.d("M16 3h3a2 2 0 0 1 2 2v3"), P.d("M21 16v3a2 2 0 0 1-2 2h-3"), P.d("M8 21H5a2 2 0 0 1-2-2v-3")];
  const eye = P.d("M5.5 12s2.5-4 6.5-4 6.5 4 6.5 4-2.5 4-6.5 4-6.5-4-6.5-4Z");
  const pupil = P.circle(12, 12, 1.75);
  mk("surveillance", ["surveillance", "monitoring", "watch", "监控", "视频监控", "安防监视"], [...corners, eye, pupil], {
    fill: (h) => h.union(bands(h, corners), h.sub(h.union(h.area(eye), h.band(eye, 2.5)), h.band(pupil, 1.5))),
    sec: (h) => h.area(eye),
  });
}
badge(cameraSecurity, "dot", { name: "recording-security", tags: ["security recording", "nvr", "cctv recording", "监控录像", "安防录像"] });

module.exports = { defs, aliases };
