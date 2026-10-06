// Set 132: Equipment — Tanks & Process, Thermal & Cooling (library-industrial-equipment-icon §3–§4).
// Vessels are told apart by proportion and support: squat domed tank on the ground, horizontal
// capsule on legs, tall silo on stilts, open hopper in a frame, slim tray column.
const kit = require("../home-kit.cjs")({ category: "devices", lookBelow: 130 });
const { P, mk, rp, ell, tfAll, alias, defs, aliases } = kit;

// =====================================================================
// §3 Tanks & Process
// =====================================================================
{
  const body = P.d("M5 9h14v7a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z");
  const flange = P.line(3.5, 9, 20.5, 9);
  const motor = P.rect(9, 2.5, 6, 3.5, 1);
  const shaft = P.line(12, 6, 12, 16);
  const blade = P.line(9, 16, 15, 16);
  mk("reactor", ["reactor", "reaction vessel", "agitated tank", "mixing tank", "反应釜", "反应器", "搅拌罐"], [body, flange, motor, shaft, blade], {
    solid: [body, motor],
    knock: [shaft, blade],
  });
  alias("reactor", "reaction-vessel", "agitated-tank", "mixing-tank", "jacketed-tank", "pharma-reactor", "lab-reactor");
}
{
  const body = P.d("M4 8.5c0-2.5 3.6-4 8-4s8 1.5 8 4V20H4Z");
  const rings = [P.line(4, 11.5, 20, 11.5), P.line(4, 15.75, 20, 15.75)];
  const ground = P.line(2, 20, 22, 20);
  mk("storage-tank", ["storage tank", "vertical tank", "tank", "储罐", "储存罐", "立式储罐"], [body, ...rings, ground], {
    solid: [body],
    knock: rings,
  });
  alias("storage-tank", "storage-vessel", "vertical-tank", "raw-water-tank", "crude-oil-tank", "buffer-tank");
}
{
  const shell = P.rect(2.5, 7, 19, 9, 4.5);
  const legs = [P.line(7, 16, 7, 20), P.line(17, 16, 17, 20)];
  const feet = [P.line(5, 20, 9, 20), P.line(15, 20, 19, 20)];
  const nozzle = P.line(12, 7, 12, 4);
  const cap = P.line(10, 4, 14, 4);
  mk("pressure-vessel", ["pressure vessel", "horizontal tank", "receiver", "压力容器", "卧式罐"], [shell, ...legs, ...feet, nozzle, cap], {
    solid: [shell],
  });
  alias("pressure-vessel", "horizontal-tank", "separator-vessel", "surge-tank");
}
{
  const body = rp([[7.5, 6.5], [12, 3], [16.5, 6.5], [16.5, 14], [13.25, 17.5], [10.75, 17.5], [7.5, 14]], 0.75);
  const ring = P.line(7.5, 10.25, 16.5, 10.25);
  const legs = [P.line(7.5, 14, 6, 21), P.line(16.5, 14, 18, 21)];
  const spout = P.line(12, 17.5, 12, 20);
  mk("silo", ["silo", "bulk storage", "bin", "料仓", "筒仓"], [body, ring, ...legs, spout], {
    solid: [body],
    knock: [ring],
  });
}
{
  const body = rp([[5.5, 5], [18.5, 5], [14, 12.5], [14, 17], [10, 17], [10, 12.5]], 0.75);
  const rim = P.line(2.5, 5, 21.5, 5);
  const level = P.line(7.75, 8.75, 16.25, 8.75);
  const legs = [P.line(3.5, 5, 3.5, 21), P.line(20.5, 5, 20.5, 21)];
  mk("hopper", ["hopper", "feed hopper", "material hopper", "料斗", "进料斗"], [body, rim, level, ...legs], {
    solid: [body],
    knock: [level],
  });
  alias("hopper", "collection-hopper", "material-hopper", "ash-hopper");
}
{
  const motor = P.rect(8, 2, 8, 5, 1.5);
  const mount = P.line(6.5, 9.5, 17.5, 9.5);
  const shaft = P.line(12, 7, 12, 18.5);
  const blades = [ell(7.75, 18.5, 3.5, 1.6, -15), ell(16.25, 18.5, 3.5, 1.6, 15)];
  mk("agitator", ["agitator", "mixer", "stirrer", "impeller", "搅拌器", "搅拌机"], [motor, mount, shaft, ...blades], {
    solid: [motor, ...blades],
  });
  alias("agitator", "top-entry-mixer", "side-entry-mixer", "process-mixer", "industrial-mixer");
}
{
  const column = P.rect(8, 2, 7, 20, 3.5);
  const trays = [7.5, 12, 16.5].map((y) => P.line(8, y, 15, y));
  const vapor = P.d("M15 5h4.5v4");
  const feed = P.line(3.5, 12, 8, 12);
  mk("distillation-column", ["distillation column", "tower", "tray column", "精馏塔", "蒸馏塔", "塔器"], [column, ...trays, vapor, feed], {
    solid: [column],
    knock: trays,
  });
  alias("distillation-column", "packed-column", "tray-column", "extraction-column", "absorption-column");
}
{
  // Centrifuge rotor from above: three tube buckets on the rotor, a spin arrow around the bowl.
  const r = 8.5;
  const at = (deg, rad = r) => [+(12 + rad * Math.cos((deg * Math.PI) / 180)).toFixed(2), +(12 + rad * Math.sin((deg * Math.PI) / 180)).toFixed(2)];
  const [sx, sy] = at(-60);
  const [ex, ey] = at(220);
  const bowl = P.d(`M${sx} ${sy}A${r} ${r} 0 1 1 ${ex} ${ey}`);
  const head = P.poly([at(206, 10.5), at(220), at(240, 7.75)]);
  const tubes = [-90, 30, 150].map((a) => P.circle(...at(a, 4.25), 1.75));
  const hub = P.dot(12, 12, 0.5);
  mk("centrifuge", ["centrifuge", "separator", "spin", "离心机", "离心分离机"], [bowl, head, ...tubes, hub], {
    solid: tubes,
  });
  alias("centrifuge", "industrial-centrifuge", "decanter-centrifuge");
}
{
  const tank = P.rect(4, 4.5, 16, 12.5, 2);
  const cage = [P.line(9.5, 4.5, 9.5, 17), P.line(14.5, 4.5, 14.5, 17), P.line(4, 10.75, 20, 10.75)];
  const cap = P.d("M10.5 4.5V2.5h3v2");
  const pallet = P.line(3, 20.5, 21, 20.5);
  const blocks = [5, 12, 19].map((x) => P.line(x, 17, x, 20.5));
  mk("ibc-container", ["ibc", "ibc container", "tote tank", "吨桶", "IBC吨桶", "中型散装容器"], [tank, ...cage, cap, pallet, ...blocks], {
    solid: [tank],
    knock: cage,
  });
}
{
  const drum = P.rect(5, 2.5, 14, 19, 2.5);
  const ribs = [P.d("M5 8.75q7 1.5 14 0"), P.d("M5 15.25q7 1.5 14 0")];
  mk("industrial-drum", ["industrial drum", "steel drum", "barrel", "oil drum", "工业桶", "铁桶", "油桶"], [drum, ...ribs], {
    solid: [drum],
    knock: ribs,
  });
  alias("industrial-drum", "oil-drum");
}

// =====================================================================
// §4 Thermal & Cooling
// =====================================================================
{
  const crucible = P.d("M6 8h12l-1.25 10.5a2 2 0 0 1-2 1.75h-5.5a2 2 0 0 1-2-1.75Z");
  const coils = [P.line(4, 12, 20, 12), P.line(4.5, 16, 19.5, 16)];
  const heat = [9.5, 14.5].map((x) => P.d(`M${x} 5.5c-1-1 1-1.6 0-2.75`));
  mk("melting-furnace", ["melting furnace", "induction furnace", "crucible", "熔炉", "熔化炉", "感应炉"], [crucible, ...coils, ...heat], {
    solid: [crucible],
    knock: coils,
  });
  alias("melting-furnace", "induction-furnace", "holding-furnace", "electric-arc-furnace");
}
{
  // Double-door batch oven with heat rising off the top.
  const cabinet = P.rect(4, 8, 16, 13, 2);
  const split = P.line(12, 9.5, 12, 19.5);
  const handles = [P.line(9.5, 12.5, 9.5, 16), P.line(14.5, 12.5, 14.5, 16)];
  const heat = [8, 12, 16].map((x) => P.d(`M${x} 5.5c-1-.75 1-1.5 0-3`));
  mk("industrial-oven", ["industrial oven", "drying oven", "curing oven", "工业烘箱", "烘箱", "干燥箱"], [cabinet, split, ...handles, ...heat], {
    solid: [cabinet],
    knock: [split, ...handles],
  });
  alias("industrial-oven", "drying-oven", "vacuum-oven");
}
{
  const housing = P.rect(2.5, 7.5, 8, 8, 2);
  const nozzle = P.line(10.5, 11.5, 13, 11.5);
  const flame = P.d("M13.5 11.5c2-3 5-4 8.25-3-1.5 1-1.75 2-1.75 3s.25 2 1.75 3c-3.25 1-6.25 0-8.25-3Z");
  const stand = P.line(6.5, 15.5, 6.5, 20);
  const foot = P.line(3.5, 20, 9.5, 20);
  const fan = P.dot(6.5, 11.5, 0.5);
  mk("burner", ["burner", "industrial burner", "gas burner", "flame", "燃烧器", "燃烧机"], [housing, nozzle, flame, stand, foot, fan], {
    solid: [housing, flame],
    knock: [fan],
  });
}
{
  const shell = P.rect(4, 7, 16, 10, 2);
  const ports = [P.line(8, 7, 8, 3.5), P.line(16, 17, 16, 20.5)];
  const ends = [P.line(2, 12, 4, 12), P.line(20, 12, 22, 12)];
  const coil = P.d("M6.5 12c1-2.5 2.25-2.5 2.75 0s1.75 2.5 2.75 0 1.75-2.5 2.75 0 1.75 2.5 2.75 0");
  mk("heat-exchanger", ["heat exchanger", "shell and tube", "exchanger", "换热器", "热交换器", "管壳式换热器"], [shell, ...ports, ...ends, coil], {
    solid: [shell],
    knock: [coil],
  });
  alias("heat-exchanger", "shell-tube-heat-exchanger");
}
{
  const heads = [P.rect(3, 5, 4, 14, 1), P.rect(17, 5, 4, 14, 1)];
  const bars = [P.line(2, 4, 22, 4), P.line(2, 20, 22, 20)];
  const plates = [P.line(10.5, 6.5, 10.5, 17.5), P.line(13.5, 6.5, 13.5, 17.5)];
  const ports = [P.dot(5, 8.5, 0.4), P.dot(5, 15.5, 0.4)];
  mk("plate-heat-exchanger", ["plate heat exchanger", "phe", "板式换热器", "板换"], [...heads, ...bars, ...plates, ...ports], {
    solid: heads,
    knock: ports,
  });
}
{
  const tower = P.d("M4.5 21C7 16.5 7 12.5 6 9h12c-1 3.5-1 7.5 1.5 12Z");
  const steam = P.d("M7.5 4.75a2 2 0 0 1 3.25-1.75 2.4 2.4 0 0 1 4.4.4A1.9 1.9 0 0 1 17 4.75");
  const band = P.line(6.75, 13.5, 17.25, 13.5);
  mk("cooling-tower", ["cooling tower", "evaporative cooling", "冷却塔", "凉水塔"], [tower, steam, band], {
    solid: [tower],
    knock: [band],
  });
  alias("cooling-tower", "closed-cooling-tower");
}
{
  const cabinet = P.rect(2, 4.5, 20, 13.5, 2);
  const fan = P.circle(8, 11.25, 3.5);
  const hub = P.dot(8, 11.25, 0.4);
  const snow = [90, 30, -30].map((a) => {
    const t = (a * Math.PI) / 180;
    const dx = +(Math.cos(t) * 3).toFixed(2);
    const dy = +(Math.sin(t) * 3).toFixed(2);
    return P.line(16.5 - dx, 11.25 - dy, 16.5 + dx, 11.25 + dy);
  });
  const legs = [P.line(5, 18, 5, 20.5), P.line(19, 18, 19, 20.5)];
  mk("industrial-chiller", ["industrial chiller", "chiller", "refrigeration", "冷水机", "冷水机组", "工业冷水机"], [cabinet, fan, hub, ...snow, ...legs], {
    solid: [cabinet],
    knock: [fan, hub, ...snow],
  });
  alias("industrial-chiller", "refrigeration-machine", "plastic-chiller");
}
{
  // Drawn level, then tilted so the discharge end sits lower.
  const level = [
    P.rect(2.5, 8.5, 19, 6, 3),
    P.line(8, 7, 8, 16),
    P.line(16, 7, 16, 16),
  ];
  const [body, ringA, ringB] = tfAll(level, { r: 8 });
  // Piers stand plumb under the riding rings.
  const piers = [P.line(7.48, 15.4, 7.48, 20.5), P.line(15.4, 16.52, 15.4, 20.5)];
  const ground = P.line(3, 20.5, 21, 20.5);
  mk("rotary-kiln", ["rotary kiln", "kiln", "cement kiln", "回转窑", "窑炉"], [body, ringA, ringB, ...piers, ground], {
    solid: [body],
    knock: [ringA, ringB],
  });
}

{
  // Foundry ladle: tapered refractory bucket with a pouring lip, hung from a crane bail.
  const bucket = rp([[5, 10], [19, 10], [17, 21], [7, 21]], 1);
  const lip = P.line(3, 10, 5, 10);
  const bail = P.d("M5.5 13.5V8a6.5 5 0 0 1 13 0v5.5");
  const melt = P.line(8.5, 13.5, 15.5, 13.5);
  mk("foundry-ladle", ["foundry ladle", "casting ladle", "steel ladle", "pouring ladle", "钢包", "铁水包", "浇包"], [bucket, lip, bail, melt], {
    solid: [bucket],
    knock: [melt],
  });
  alias("foundry-ladle", "casting-ladle", "steel-ladle");
}

module.exports = { defs, aliases };
