// Set 138: Equipment — Power & Energy, Environment & Water (library-industrial-equipment-icon §15–§16).
// Each object is drawn as itself with its own silhouette; look-alike synonyms are aliases.
const kit = require("../home-kit.cjs")({ category: "devices", lookBelow: 130 });
const { P, mk, rp, T, water, alias, defs, aliases } = kit;

/** Lightning bolt as an open zigzag centred on (cx, cy), `s` = half height. */
const bolt = (cx, cy, s = 3) =>
  P.poly([
    [cx + s * 0.4, cy - s],
    [cx - s * 0.45, cy + s * 0.1],
    [cx + s * 0.45, cy + s * 0.1],
    [cx - s * 0.4, cy + s],
  ]);

// =====================================================================
// §15 Power & Energy
// =====================================================================
{
  // Oil-filled transformer: tank with two bushings and side cooling fins.
  const tank = P.rect(5.5, 9, 13, 11.5, 2);
  const bushings = [8.5, 15.5].map((x) => P.line(x, 9, x, 5));
  const caps = [8.5, 15.5].map((x) => P.line(x - 1.5, 4, x + 1.5, 4));
  const fins = [P.line(2.5, 12, 2.5, 17.5), P.line(21.5, 12, 21.5, 17.5)];
  const finLinks = [P.line(2.5, 14.75, 5.5, 14.75), P.line(18.5, 14.75, 21.5, 14.75)];
  const mark = bolt(12, 14.75, 3);
  mk("transformer", ["transformer", "power transformer", "substation", "变压器", "配电变压器"], [tank, ...bushings, ...caps, ...fins, ...finLinks, mark], {
    solid: [tank],
    knock: [mark],
  });
}
{
  // A line-up of three panel doors with handles.
  const body = P.rect(3, 3, 18, 17, 1.5);
  const doors = [P.line(9, 3, 9, 20), P.line(15, 3, 15, 20)];
  const handles = [6, 12, 18].map((x) => P.line(x, 10, x, 13));
  const plinth = P.line(2, 21.5, 22, 21.5);
  mk("switchgear", ["switchgear", "switchboard", "distribution panel", "electrical cabinet", "开关柜", "配电柜"], [body, ...doors, ...handles, plinth], {
    solid: [body],
    knock: [...doors, ...handles],
  });
  alias("switchgear", "switchboard", "distribution-panel", "high-voltage-cabinet", "low-voltage-cabinet");
}
{
  // Tower UPS: display window on top, bolt below.
  const tower = P.rect(6, 2.5, 12, 19, 2.5);
  const display = P.line(9.5, 6.5, 14.5, 6.5);
  const mark = bolt(12, 14, 3.5);
  mk("ups", ["ups", "uninterruptible power supply", "backup power", "UPS电源", "不间断电源"], [tower, display, mark], {
    solid: [tower],
    knock: [display, mark],
  });
}
{
  // Genset: housing on a skid, exhaust pipe on top, louvres and a bolt.
  const housing = P.rect(3, 7.5, 18, 10.5, 1.5);
  const exhaust = P.d("M6.5 7.5V4h3");
  const louvres = [P.line(6, 11, 10, 11), P.line(6, 14.5, 10, 14.5)];
  const mark = bolt(15.5, 12.75, 2.75);
  const feet = [P.line(5.5, 18, 5.5, 21), P.line(18.5, 18, 18.5, 21)];
  const skid = P.line(2.5, 21, 21.5, 21);
  mk("diesel-generator", ["diesel generator", "generator set", "genset", "backup generator", "发电机组", "柴油发电机"], [housing, exhaust, ...louvres, mark, ...feet, skid], {
    solid: [housing],
    knock: [...louvres, mark],
  });
  alias("diesel-generator", "generator-set");
}
{
  // Rotor of three slim blades on a tapered tower.
  const hub = P.circle(12, 8.5, 1.75);
  const blades = [-75, 45, 165].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.line(12 + 1.75 * Math.cos(r), 8.5 + 1.75 * Math.sin(r), 12 + 7.25 * Math.cos(r), 8.5 + 7.25 * Math.sin(r));
  });
  const tower = P.poly([[11.25, 10.25], [12.75, 10.25], [13.5, 21], [10.5, 21]], true);
  const base = P.line(8, 21, 16, 21);
  mk("wind-turbine", ["wind turbine", "wind power", "windmill", "renewable", "风力发电机", "风电"], [hub, ...blades, tower, base], {
    solid: [tower],
  });
}
{
  // Storage cabinet: a wide enclosure on feet holding a battery with level cells.
  const cabinet = P.rect(2.5, 4, 19, 14.5, 2);
  const cell = P.rect(6, 8, 10, 6.5, 1.25);
  const terminal = P.line(18.25, 10, 18.25, 12.5);
  const levels = [P.line(9, 10.25, 9, 12.25), P.line(12, 10.25, 12, 12.25)];
  const feet = [P.line(5.5, 18.5, 5.5, 21), P.line(18.5, 18.5, 18.5, 21)];
  mk("energy-storage-cabinet", ["energy storage cabinet", "battery storage", "ess", "battery rack", "储能柜", "储能"], [cabinet, cell, terminal, ...levels, ...feet], {
    solid: [cabinet],
    knock: [cell, terminal, ...levels],
  });
  alias("energy-storage-cabinet", "battery-rack", "battery-bank");
}
{
  // Battery block with +/− posts.
  const block = P.rect(3, 8, 18, 12, 2);
  const posts = [P.line(7.5, 8, 7.5, 5), P.line(16.5, 8, 16.5, 5)];
  const caps = [P.line(6, 5, 9, 5), P.line(15, 5, 18, 5)];
  const plus = [P.line(7.5, 12.5, 7.5, 15.5), P.line(6, 14, 9, 14)];
  const minus = P.line(15, 14, 18, 14);
  mk("battery-module", ["battery module", "battery pack", "accumulator", "cell module", "电池模组", "电池包"], [block, ...posts, ...caps, ...plus, minus], {
    solid: [block],
    knock: [...plus, minus],
  });
  alias("battery-module", "battery-pack");
}
{
  // Charging post with a hose and nozzle.
  const post = P.rect(3.5, 3, 10, 18, 2);
  const screen = P.line(6.5, 7, 10.5, 7);
  const mark = bolt(8.5, 14, 3);
  const base = P.line(2, 21, 15, 21);
  const hose = P.d("M13.5 12h1.5a1.5 1.5 0 0 1 1.5 1.5v4a2 2 0 0 0 4 0V9");
  const nozzle = P.rect(18.75, 4.5, 3.5, 4.5, 1);
  mk("industrial-charger", ["charger", "charging station", "ev charger", "charging pile", "充电桩", "充电站"], [post, screen, mark, base, hose, nozzle], {
    solid: [post, nozzle],
    knock: [screen, mark],
  });
  alias("industrial-charger", "ev-charger", "charging-pile");
}
{
  // Electricity meter: register window, bolt, and the terminal cover below.
  const box = P.rect(4, 2.5, 16, 14, 2.5);
  const window = P.rect(7.5, 5.75, 9, 4.5, 1);
  const mark = bolt(12, 13.25, 1.75);
  const cover = P.d("M7.5 16.5v3.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-3.5");
  mk("power-meter", ["power meter", "electricity meter", "kwh meter", "watt-hour meter", "电能表", "电表"], [box, window, mark, cover], {
    solid: [box],
    knock: [window, mark],
  });
  alias("power-meter", "electricity-meter");
}
{
  // Cable end with the jacket stripped back: a thick sheath and three conductors fanning out.
  const jacket = rp([[2, 18.5], [5.5, 22], [13, 14.5], [9.5, 11]], 1.25);
  const cut = P.line(9, 16.5, 7.5, 15);
  const cores = [P.d("M10.5 12.5C10 9 11 6.5 12.5 3.5"), P.d("M11.5 13.5L19 6"), P.d("M12.5 14.5C15.5 14 18 14 21 12.5")];
  mk("industrial-cable", ["industrial cable", "power cable", "multi-core cable", "electric cable", "电缆", "动力电缆"], [jacket, cut, ...cores], {
    solid: [jacket],
    knock: [cut],
  });
  alias("industrial-cable", "power-cable");
}
{
  // Tray in cross-section: a lipped U channel carrying a row of cables.
  const channel = P.d("M5 9H3v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9h-2");
  const cables = [7, 12, 17].map((x) => P.dot(x, 15, 1));
  const hangers = [P.line(3, 9, 3, 4), P.line(21, 9, 21, 4)];
  mk("cable-tray", ["cable tray", "cable ladder", "cable rack", "电缆桥架", "桥架"], [channel, ...cables, ...hangers]);
}
{
  // Junction box: lid screws and cable glands on two sides.
  const box = P.rect(5, 4, 14, 14, 2);
  const screws = [
    [8.25, 7.25],
    [15.75, 7.25],
    [8.25, 14.75],
    [15.75, 14.75],
  ].map(([x, y]) => P.dot(x, y, 0.35));
  const glands = [P.line(9, 18, 9, 21), P.line(15, 18, 15, 21), P.line(5, 11, 2.5, 11)];
  mk("junction-box", ["junction box", "terminal box", "connection box", "接线盒", "分线盒"], [box, ...screws, ...glands], {
    solid: [box],
    knock: screws,
  });
}
{
  // Industrial (CEE) plug face: round, keyed, five pins.
  const face = P.circle(12, 12, 9);
  const pins = [-90, -18, 54, 126, 198].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.dot(12 + 4.5 * Math.cos(r), 12.5 + 4.5 * Math.sin(r), 0.5);
  });
  const key = P.line(12, 3, 12, 5);
  mk("industrial-plug", ["industrial plug", "cee plug", "industrial socket", "connector", "工业插头", "工业插座"], [face, key, ...pins], {
    solid: [face],
    knock: [key, ...pins],
  });
  alias("industrial-plug", "industrial-socket", "industrial-connector");
}

// =====================================================================
// §16 Environment & Water
// =====================================================================
{
  // Baghouse: housing with filter bags, hopper and legs, side inlet.
  const housing = P.d("M6 3h12v10l-4 4.5h-4L6 13Z");
  const bags = [P.line(10, 6, 10, 11), P.line(14, 6, 14, 11)];
  const legs = [P.line(6, 13, 6, 21), P.line(18, 13, 18, 21)];
  const outlet = P.line(12, 17.5, 12, 20.5);
  const inlet = P.line(2, 8, 6, 8);
  mk("dust-collector", ["dust collector", "baghouse", "bag filter", "dust extraction", "除尘器", "布袋除尘器"], [housing, ...bags, ...legs, outlet, inlet], {
    solid: [housing],
    knock: bags,
  });
  alias("dust-collector", "baghouse", "cartridge-dust-collector");
}
{
  // Cyclone: barrel over a long cone, tangential inlet, top outlet, swirl.
  const body = P.d("M8 5h8v5l-3 8h-2l-3-8Z");
  const outlet = P.line(12, 5, 12, 2);
  const inlet = P.line(16, 7, 21, 7);
  const swirl = P.d("M10 11.5c1.3.8 2.7.8 4 0");
  const drop = P.line(12, 18, 12, 21.5);
  mk("cyclone-separator", ["cyclone separator", "cyclone", "cyclone dust collector", "旋风分离器", "旋风除尘器"], [body, outlet, inlet, swirl, drop], {
    solid: [body],
    knock: [swirl],
  });
  alias("cyclone-separator", "cyclone");
}
{
  // Tapered stack with a warning band and a smoke plume.
  const stack = P.poly([[8.5, 21], [10, 9], [14, 9], [15.5, 21]], true);
  const band = P.line(9.25, 15, 14.75, 15);
  const base = P.line(5, 21, 19, 21);
  const smoke = P.d("M12 6c0-2 1.75-3.5 3.75-3.25 1.25.15 2 1 2.75 1.5.75.5 1.75.5 2.5-.25");
  mk("exhaust-stack", ["exhaust stack", "chimney", "smokestack", "flue", "烟囱", "排气筒"], [stack, band, base, smoke], {
    solid: [stack],
    knock: [band],
  });
  alias("exhaust-stack", "chimney", "smoke-stack");
}
{
  // AHU: long casing with a pleated filter section and a fan section, on feet.
  const casing = P.rect(2, 6, 20, 12, 1.5);
  const divider = P.line(12, 6, 12, 18);
  const pleats = P.poly([[5, 9], [8.5, 10.5], [5, 12], [8.5, 13.5], [5, 15]]);
  const fan = P.circle(17, 12, 2.75);
  const hub = P.dot(17, 12, 0.35);
  const feet = [P.line(5, 18, 5, 20.5), P.line(19, 18, 19, 20.5)];
  mk("air-handling-unit", ["air handling unit", "ahu", "hvac unit", "fresh air unit", "空调机组", "空气处理机组"], [casing, divider, pleats, fan, hub, ...feet], {
    solid: [casing],
    knock: [divider, pleats, fan, hub],
  });
  alias("air-handling-unit", "ahu", "fresh-air-unit");
}
{
  // Rectangular duct run turning down through an elbow, flanged at both open ends.
  const duct = rp([[4, 6], [20, 6], [20, 20], [14, 20], [14, 12], [4, 12]], 1);
  const flanges = [P.line(4, 4.5, 4, 13.5), P.line(12.5, 20, 21.5, 20)];
  const seam = P.line(9.5, 6, 9.5, 12);
  mk("air-duct", ["air duct", "duct", "ductwork", "ventilation duct", "风管", "通风管道"], [duct, ...flanges, seam], {
    solid: [duct],
    knock: [seam],
  });
  alias("air-duct", "duct");
}
{
  // Lab fume hood: cabinet with a glass sash and an exhaust duct.
  const cabinet = P.rect(3, 6, 18, 15, 1.5);
  const duct = [P.line(10, 6, 10, 2.5), P.line(14, 6, 14, 2.5)];
  const sash = P.rect(6, 9, 12, 5.5, 1);
  const counter = P.line(3, 17.5, 21, 17.5);
  mk("fume-hood", ["fume hood", "fume cupboard", "lab hood", "exhaust hood", "通风柜", "通风橱"], [cabinet, ...duct, sash, counter], {
    solid: [cabinet],
    knock: [sash, counter],
  });
  alias("fume-hood", "lab-fume-hood", "fume-cupboard");
}
{
  // Pleated cylindrical cartridge with end caps.
  const body = P.rect(6.5, 3, 11, 18, 2);
  const caps = [P.line(6.5, 6.5, 17.5, 6.5), P.line(6.5, 17.5, 17.5, 17.5)];
  const pleats = [P.line(10.25, 6.5, 10.25, 17.5), P.line(13.75, 6.5, 13.75, 17.5)];
  mk("filter-cartridge", ["filter cartridge", "filter element", "cartridge filter", "滤芯", "过滤芯"], [body, ...caps, ...pleats], {
    solid: [body],
    knock: [...caps, ...pleats],
  });
  alias("filter-cartridge", "filter-element", "cartridge-filter");
}
{
  // Plate filter press: head block, plates hung from a beam, tail post, legs.
  const head = P.rect(2.5, 4, 3.5, 13, 1);
  const beam = P.line(6, 5, 20.5, 5);
  const tail = P.line(20.5, 4, 20.5, 21);
  const plates = [9.5, 13, 16.5].map((x) => P.line(x, 8, x, 16));
  const leg = P.line(4.25, 17, 4.25, 21);
  mk("filter-press", ["filter press", "plate filter", "sludge press", "压滤机", "板框压滤机"], [head, beam, tail, ...plates, leg], {
    solid: [head],
  });
}
{
  // Two membrane pressure vessels on a stand, with end caps.
  const vessels = [3.5, 10.5].map((y) => P.rect(2.5, y, 19, 4, 2));
  const caps = [3.5, 10.5].flatMap((y) => [P.line(6, y, 6, y + 4), P.line(18, y, 18, y + 4)]);
  const legs = [P.line(6, 14.5, 6, 21), P.line(18, 14.5, 18, 21)];
  const drop = P.d("M12 16c1 1.25 2 2.25 2 3.25a2 2 0 0 1-4 0c0-1 1-2 2-3.25Z");
  mk("reverse-osmosis-system", ["reverse osmosis", "ro system", "membrane", "water purification", "反渗透", "RO系统"], [...vessels, ...caps, ...legs, drop], {
    solid: [...vessels, drop],
    knock: caps,
  });
  alias("reverse-osmosis-system", "ro-system");
}
{
  // UV chamber with inlet/outlet nozzles and rays from the lamp.
  const chamber = P.rect(2.5, 10, 19, 6.5, 3.25);
  const lamp = P.line(7, 13.25, 17, 13.25);
  const nozzles = [P.line(5.5, 10, 5.5, 7), P.line(18.5, 16.5, 18.5, 19.5)];
  const rays = [P.line(10, 7, 9.25, 4.5), P.line(13, 6.75, 13, 4), P.line(16, 7, 16.75, 4.5)];
  mk("uv-sterilizer", ["uv sterilizer", "ultraviolet", "uv disinfection", "uv lamp", "紫外杀菌器", "紫外消毒"], [chamber, lamp, ...nozzles, ...rays], {
    solid: [chamber],
    knock: [lamp],
  });
  alias("uv-sterilizer", "uv-lamp");
}
{
  // Open clarifier: hopper-bottomed tank, water surface, settled solids.
  const tank = P.d("M2.5 6v8l7.5 6h4l7.5-6V6");
  const surface = water(9.5, 5.5, 18.5, 1, 4.5);
  const solids = [
    [9.5, 15],
    [14.5, 15],
    [12, 17.5],
  ].map(([x, y]) => P.dot(x, y, 0.5));
  mk("sedimentation-tank", ["sedimentation tank", "clarifier", "settling tank", "沉淀池", "澄清池"], [tank, surface, ...solids]);
  alias("sedimentation-tank", "clarifier");
}
{
  // Jaw crusher: two jaws closing in a V on a rock, crushed gravel dropping from the outlet.
  const jaws = [P.line(4, 3, 10.5, 15.5), P.line(20, 3, 13.5, 15.5)];
  const rock = rp([[8.5, 5], [15, 4.5], [14.5, 9.5], [10, 10]], 1);
  const gravel = [
    [9.5, 20.5],
    [14.5, 20.5],
    [12, 18.5],
  ].map(([x, y]) => P.dot(x, y, 0.5));
  mk("crusher", ["crusher", "jaw crusher", "rock crusher", "roll crusher", "破碎机", "粉碎机"], [...jaws, rock, ...gravel], {
    solid: [rock],
  });
  alias("crusher", "jaw-crusher", "stone-crusher");
}
{
  // Shredder: feed going in on top, cut strips coming out below.
  const sheet = P.d("M7 7.5V3h10v4.5");
  const body = P.rect(3, 7.5, 18, 6.5, 1.5);
  const slot = P.line(7, 10.75, 17, 10.75);
  const strips = [7, 10.33, 13.67, 17].map((x, i) => P.line(x, 14, x, i % 2 ? 21 : 19.5));
  mk("shredder", ["shredder", "industrial shredder", "waste shredder", "撕碎机", "粉碎机"], [sheet, body, slot, ...strips], {
    solid: [body],
    knock: [slot],
  });
  alias("shredder", "paper-shredder");
}
{
  // Baling press: frame, ram and platen over a strapped bale.
  const frame = P.poly([[3, 21], [3, 3], [21, 3], [21, 21]]);
  const ram = P.line(12, 3, 12, 6.5);
  const platen = P.line(6.5, 6.5, 17.5, 6.5);
  const bale = P.rect(6.5, 10, 11, 11, 1);
  const straps = [P.line(10.25, 10, 10.25, 21), P.line(13.75, 10, 13.75, 21)];
  const floor = P.line(2, 21, 22, 21);
  mk("baler", ["baler", "baling press", "waste baler", "compactor", "打包机", "压缩打包机"], [frame, ram, platen, bale, ...straps, floor], {
    solid: [bale],
    knock: straps,
  });
  alias("baler", "bale-press");
}

module.exports = { defs, aliases };
