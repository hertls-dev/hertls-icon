// Set 135: Equipment — Conveying & Lifting, Warehouse & Vehicles (library-industrial-equipment-icon §9–§10).
// Vehicles are drawn side-on facing right with wheels on one baseline (bottom ≈ 20.5); each
// keeps its signature part (mast + forks, boom + bucket, blade, drum, tipper bed) dominant.
const kit = require("../home-kit.cjs")({ category: "devices", lookBelow: 130 });
const { P, mk, rp, ell, alias, defs, aliases } = kit;

const hookAt = (x, y, r = 1.75) => P.d(`M${x} ${y}v2.5a${r} ${r} 0 1 1-${2 * r} 0`);

// =====================================================================
// §9 Conveying & Lifting
// =====================================================================
{
  const belt = P.rect(2.5, 10.5, 19, 6, 3);
  const rollers = [P.dot(5.5, 13.5, 0.75), P.dot(18.5, 13.5, 0.75)];
  const legs = [P.line(6.5, 16.5, 6.5, 21), P.line(17.5, 16.5, 17.5, 21)];
  const box = P.rect(8.5, 3.5, 7, 7, 1.25);
  mk("conveyor", ["conveyor", "belt conveyor", "transport", "输送机", "皮带输送机", "传送带"], [belt, ...rollers, ...legs, box], {
    solid: [box],
  });
  alias("conveyor", "belt-conveyor", "conveyor-belt", "transfer-conveyor");
}
{
  const box = P.rect(6.5, 3.5, 11, 6.5, 1.25);
  const rollers = [4, 9.33, 14.67, 20].map((x) => P.circle(x, 13, 1));
  const frame = P.line(2.5, 17, 21.5, 17);
  const legs = [P.line(5, 17, 5, 21), P.line(19, 17, 19, 21)];
  mk("roller-conveyor", ["roller conveyor", "roller line", "辊道输送机", "滚筒线"], [box, ...rollers, frame, ...legs], {
    solid: [box, ...rollers],
  });
  alias("roller-conveyor", "conveyor-roller", "warehouse-roller-line");
}
{
  const tube = P.rect(2, 7.5, 20, 9, 2.5);
  const flights = P.poly([[5, 14], [7, 10], [9, 14], [11, 10], [13, 14], [15, 10], [17, 14], [19, 10]]);
  const inlet = P.d("M4.5 7.5V3.5h5v4");
  const outlet = P.d("M14.5 16.5v4h5v-4");
  mk("screw-conveyor", ["screw conveyor", "auger", "螺旋输送机", "绞龙"], [tube, flights, inlet, outlet], {
    solid: [tube],
    knock: [flights],
  });
  alias("screw-conveyor", "screw-feeder");
}
{
  const pulleys = [P.circle(10, 5.5, 2.5), P.circle(10, 18.5, 2.5)];
  const belt = [P.line(7.5, 5.5, 7.5, 18.5), P.line(12.5, 5.5, 12.5, 18.5)];
  const buckets = [9.5, 14].map((y) => P.d(`M12.5 ${y}h4l-1 2.5h-3`));
  const chute = P.line(14.5, 4, 20.5, 8);
  mk("bucket-elevator", ["bucket elevator", "bucket lifter", "斗式提升机", "斗提机"], [...pulleys, ...belt, ...buckets, chute], {
    solid: buckets,
  });
  alias("bucket-elevator", "bucket-lifter", "grain-elevator");
}
{
  const posts = [P.line(3.5, 4, 3.5, 21), P.line(20.5, 4, 20.5, 21)];
  const bridge = P.rect(2, 4, 20, 3.5, 1);
  const trolley = P.rect(9, 7.5, 6, 3, 1);
  const rope = P.line(12, 10.5, 12, 13.5);
  const hook = hookAt(12, 13.5);
  mk("overhead-crane", ["overhead crane", "bridge crane", "eot crane", "桥式起重机", "行车", "天车"], [...posts, bridge, trolley, rope, hook], {
    solid: [bridge, trolley],
  });
  alias("overhead-crane", "crane", "bridge-crane");
}
{
  const girder = P.rect(2, 3.5, 20, 3, 1);
  const legs = [P.poly([[3, 20], [5.5, 6.5], [8, 20]]), P.poly([[16, 20], [18.5, 6.5], [21, 20]])];
  const sills = [P.line(2.5, 20.5, 8.5, 20.5), P.line(15.5, 20.5, 21.5, 20.5)];
  const rope = P.line(12, 6.5, 12, 11);
  const hook = hookAt(12, 11);
  mk("gantry-crane", ["gantry crane", "goliath crane", "rtg", "龙门吊", "门式起重机"], [girder, ...legs, ...sills, rope, hook], {
    solid: [girder],
  });
  alias("gantry-crane", "rubber-tyred-gantry", "rail-mounted-gantry");
}
{
  const pillar = P.line(5.5, 3, 5.5, 20.5);
  const base = P.line(2.5, 20.5, 8.5, 20.5);
  const arm = P.rect(5.5, 3.5, 16, 2.5, 1);
  const brace = P.line(5.5, 11, 12, 6);
  const trolley = P.rect(15, 6, 4, 2, 0.75);
  const rope = P.line(17, 8, 17, 12);
  const hook = hookAt(17, 12);
  mk("jib-crane", ["jib crane", "cantilever crane", "pillar crane", "悬臂吊", "旋臂起重机"], [pillar, base, arm, brace, trolley, rope, hook], {
    solid: [arm, trolley],
  });
}
{
  const mast = [P.line(8, 7, 8, 21), P.line(11.5, 7, 11.5, 21)];
  const lattice = P.poly([[8, 10], [11.5, 13.5], [8, 17], [11.5, 20.5]]);
  const base = P.line(5, 21, 14.5, 21);
  const jib = P.line(2.5, 7, 21.5, 7);
  const apex = P.poly([[8, 7], [9.75, 2.5], [11.5, 7]]);
  const ties = [P.line(9.75, 2.5, 2.5, 7), P.line(9.75, 2.5, 21.5, 7)];
  const weight = P.rect(2.5, 8.5, 3, 2.5, 0.5);
  const rope = P.line(18.5, 7, 18.5, 12);
  const hook = hookAt(18.5, 12);
  mk("tower-crane", ["tower crane", "construction crane", "塔吊", "塔式起重机"], [...mast, lattice, base, jib, apex, ...ties, weight, rope, hook], {
    solid: [weight],
  });
  alias("tower-crane", "tower-crane-construction", "construction-crane");
}
{
  const rail = P.line(2.5, 3.5, 21.5, 3.5);
  const hanger = P.line(12, 3.5, 12, 6.5);
  const body = P.rect(5, 6.5, 14, 6.5, 2);
  const rib = P.line(8.5, 9.75, 15.5, 9.75);
  const chain = P.line(12, 13, 12, 15.5);
  const hook = P.d("M12 15.5v2.5a2 2 0 1 1-4 0");
  mk("electric-hoist", ["electric hoist", "chain hoist", "hoist", "电动葫芦", "葫芦", "提升机"], [rail, hanger, body, rib, chain, hook], {
    solid: [body],
    knock: [rib],
  });
  alias("electric-hoist", "chain-hoist", "hoist");
}
{
  const ropes = [P.line(10.5, 2, 10.5, 4.5), P.line(15.5, 2, 15.5, 4.5)];
  const block = rp([[8, 4.5], [18, 4.5], [16.5, 11], [9.5, 11]], 1);
  const sheave = P.circle(13, 7.75, 1.25);
  const shank = P.line(13, 11, 13, 14);
  const hook = P.d("M13 14v2.5a3.5 3.5 0 0 1-7 0V15");
  const latch = P.line(6, 15, 9, 13.5);
  mk("crane-hook", ["crane hook", "hook block", "lifting hook", "吊钩", "起重钩"], [...ropes, block, sheave, shank, hook, latch], {
    solid: [block],
    knock: [sheave],
  });
}
{
  // Rope drum between two flanges on a stand; the rope pays out over the top to a hook.
  const flanges = [P.line(4, 4, 4, 16), P.line(14, 4, 14, 16)];
  const drum = P.rect(4, 6.5, 10, 7, 0);
  const wraps = [P.line(7.5, 6.5, 7.5, 13.5), P.line(10.5, 6.5, 10.5, 13.5)];
  const legs = [P.line(4, 16, 3, 20.5), P.line(14, 16, 15, 20.5)];
  const base = P.line(2, 20.5, 16, 20.5);
  const rope = P.d("M14 6.5h6.5v8");
  const hook = P.d("M20.5 14.5v1.5a1.75 1.75 0 0 1-3.5 0");
  mk("winch", ["winch", "windlass", "capstan", "绞车", "卷扬机", "绞盘"], [...flanges, drum, ...wraps, ...legs, base, rope, hook], {
    solid: [drum],
    knock: wraps,
  });
  alias("winch", "mooring-winch", "windlass");
}
{
  const rail = P.poly([[4.5, 9], [4.5, 4], [19.5, 4], [19.5, 9]]);
  const deck = P.line(3, 9, 21, 9);
  const x1 = [P.line(6, 9, 18, 13.5), P.line(18, 9, 6, 13.5)];
  const x2 = [P.line(6, 13.5, 18, 18), P.line(18, 13.5, 6, 18)];
  const chassis = P.line(3, 18, 21, 18);
  const wheels = [P.circle(6.5, 20.25, 1.25), P.circle(17.5, 20.25, 1.25)];
  mk("scissor-lift", ["scissor lift", "lifting platform", "lift table", "剪叉升降台", "升降平台"], [rail, deck, ...x1, ...x2, chassis, ...wheels], {
    solid: wheels,
  });
  alias("scissor-lift", "lifting-platform");
}
{
  const cable = P.line(9.25, 2, 9.25, 4.5);
  const car = P.rect(2.5, 4.5, 13.5, 17, 2);
  const crate = P.rect(5.5, 12, 7.5, 6.5, 1);
  const up = P.poly([[17.5, 10], [19.5, 7.5], [21.5, 10]], true);
  const down = P.poly([[17.5, 14], [19.5, 16.5], [21.5, 14]], true);
  mk("freight-elevator", ["freight elevator", "cargo lift", "goods lift", "货梯", "载货电梯"], [cable, car, crate, up, down], {
    solid: [car, up, down],
    knock: [crate],
  });
  alias("freight-elevator", "cargo-lift", "goods-lift", "warehouse-lift");
}

// =====================================================================
// §10 Warehouse & Vehicles
// =====================================================================
{
  const rim = P.rect(2, 5, 20, 3.5, 1);
  const body = rp([[3.5, 8.5], [20.5, 8.5], [19, 20.5], [5, 20.5]], 1);
  const slot = P.line(9.5, 12.5, 14.5, 12.5);
  mk("tote-bin", ["tote bin", "crate", "plastic box", "周转箱", "物流箱", "胶箱"], [rim, body, slot], {
    solid: [rim, body],
    knock: [slot],
  });
  alias("tote-bin", "crate", "returnable-container");
}
{
  const wheels = [P.circle(5.5, 18.5, 2), P.circle(11.5, 18.5, 2)];
  const body = P.rect(2.5, 10, 11.5, 4, 1);
  const guard = P.poly([[4, 10], [4, 4], [10, 4], [12.5, 10]]);
  const mast = P.line(16.5, 3, 16.5, 20.5);
  const link = P.line(14, 12, 16.5, 12);
  const forks = P.line(16.5, 20.5, 21.5, 20.5);
  mk("forklift", ["forklift", "fork truck", "lift truck", "叉车", "铲车"], [...wheels, body, guard, mast, link, forks], {
    solid: [body],
  });
  alias("forklift", "electric-forklift", "ic-forklift", "autonomous-forklift", "reach-truck", "stacker-truck");
}
{
  const handle = P.line(7.5, 13, 4.5, 4.5);
  const grip = P.line(2.5, 5.25, 6.5, 3.75);
  const pump = P.rect(5, 12.5, 5, 4.5, 1);
  const forks = P.rect(9.5, 15, 12, 2.5, 1);
  const wheel = P.circle(7.5, 19.5, 1.75);
  const roller = P.circle(19.5, 20, 0.75);
  mk("pallet-truck", ["pallet truck", "pallet jack", "hand pallet truck", "托盘搬运车", "地牛", "手动叉车"], [handle, grip, pump, forks, wheel, roller], {
    solid: [pump, forks, roller],
  });
  alias("pallet-truck", "pallet-jack", "hand-pallet-truck");
}
{
  const load = P.rect(4.5, 5, 10, 8, 1);
  const beacon = [P.line(18.5, 13, 18.5, 10.5), P.circle(18.5, 8.5, 1)];
  const body = P.rect(2.5, 13, 19, 5, 1.5);
  const chevrons = [P.poly([[13.5, 14.25], [15, 15.5], [13.5, 16.75]]), P.poly([[16.5, 14.25], [18, 15.5], [16.5, 16.75]])];
  const wheels = [P.circle(6.5, 20.25, 1.25), P.circle(17.5, 20.25, 1.25)];
  mk("agv", ["agv", "amr", "automated guided vehicle", "mobile robot", "AGV小车", "自动导引车", "搬运机器人"], [load, ...beacon, body, ...chevrons, ...wheels], {
    solid: [body, ...wheels, beacon[1]],
    knock: chevrons,
  });
  alias("agv", "amr", "assembly-agv", "transport-robot", "shuttle-car", "four-way-shuttle");
}
{
  const guide = P.line(4.5, 3, 13, 3);
  const mast = [P.line(6.5, 3, 6.5, 18), P.line(10, 3, 10, 18)];
  const carriage = P.rect(10, 8, 4.5, 5, 1);
  const forks = P.line(14.5, 13, 21.5, 13);
  const box = P.rect(16, 7, 5, 3.5, 0.75);
  const base = P.rect(3, 18, 13, 2.5, 1);
  const rail = P.line(2.5, 21.5, 21.5, 21.5);
  mk("stacker-crane", ["stacker crane", "asrs", "automated storage", "堆垛机", "立体库", "巷道堆垛机"], [guide, ...mast, carriage, forks, box, base, rail], {
    solid: [carriage, base, box],
  });
  alias("stacker-crane", "asrs", "automated-storage");
}
{
  const chassis = P.rect(2.5, 14.5, 11, 3, 1);
  const wheels = [P.circle(5, 19.5, 1.5), P.circle(11, 19.5, 1.5)];
  const joint = P.circle(8, 12.5, 1.5);
  const boom = P.line(9.25, 11.5, 16, 7.5);
  const basket = P.rect(15.5, 3, 6, 4.5, 1);
  mk("aerial-work-platform", ["aerial work platform", "boom lift", "cherry picker", "高空作业车", "高空作业平台", "曲臂车"], [chassis, ...wheels, joint, boom, basket], {
    solid: [chassis, joint, basket],
  });
  alias("aerial-work-platform", "boom-lift", "cherry-picker");
}
{
  const track = P.rect(2.5, 16.5, 11, 4, 2);
  const rollers = [5, 8, 11].map((x) => P.dot(x, 18.5, 0.25));
  const house = P.rect(2.5, 10, 9.5, 4, 1);
  const cab = P.poly([[3.5, 10], [3.5, 5.5], [7, 5.5], [8.5, 10]]);
  const boom = P.poly([[11, 10.5], [15, 4], [19.5, 9]]);
  const bucket = rp([[19, 9], [21.75, 11.5], [21, 14.5], [17.5, 13]], 0.75);
  mk("excavator", ["excavator", "digger", "backhoe", "挖掘机", "挖机", "勾机"], [track, ...rollers, house, cab, boom, bucket], {
    solid: [house, bucket],
    knock: rollers,
  });
  alias("excavator", "construction-excavator");
}
{
  const wheels = [P.circle(5.5, 18, 2.5), P.circle(13, 18, 2.5)];
  const body = rp([[2.5, 13.5], [2.5, 10], [6.5, 10], [6.5, 4.5], [11, 4.5], [12, 10], [15.5, 10], [15.5, 13.5]], 0.75);
  const arm = P.line(14.5, 10, 18.5, 13);
  const bucket = P.d("M21.75 12h-3.25l-1.5 8h4.75");
  mk("loader", ["loader", "wheel loader", "front loader", "装载机", "铲车"], [...wheels, body, arm, bucket], {
    solid: [body, bucket],
  });
  alias("loader", "wheel-loader", "lhd-loader");
}
{
  const track = P.rect(2.5, 16, 13, 4.5, 2.25);
  const rollers = [5.5, 9, 12.5].map((x) => P.dot(x, 18.25, 0.25));
  const body = P.rect(3, 10, 10, 4, 1);
  const cab = P.poly([[4, 10], [4, 4.5], [8.5, 4.5], [10, 10]]);
  const arm = P.line(13, 13, 18, 16);
  const blade = P.d("M18.5 7c1.5 3.5 1.5 10 0 13.5h3V7Z");
  mk("bulldozer", ["bulldozer", "dozer", "crawler", "推土机"], [track, ...rollers, body, cab, arm, blade], {
    solid: [body, blade],
    knock: rollers,
  });
  alias("bulldozer", "construction-bulldozer");
}
{
  const wheels = [P.circle(6, 18.5, 2), P.circle(17, 18.5, 2)];
  const chassis = P.line(3, 15.5, 14.5, 15.5);
  const cab = rp([[15, 15.5], [15, 8.5], [18.5, 8.5], [21, 12], [21, 15.5]], 0.75);
  const bed = rp([[2.5, 13.5], [3.5, 4.5], [13.5, 7.5], [12, 13.5]], 1);
  mk("dump-truck", ["dump truck", "tipper", "mine truck", "自卸车", "翻斗车", "矿卡"], [...wheels, chassis, cab, bed], {
    solid: [bed],
  });
  alias("dump-truck", "mine-truck", "tipper-truck");
}
{
  const rear = P.circle(7, 16.5, 4);
  const hub = P.circle(7, 16.5, 1);
  const front = P.circle(17.5, 18.5, 2);
  const cab = P.poly([[3.5, 10], [4.5, 3.5], [10.5, 3.5], [11, 10]], true);
  const hood = P.rect(11, 10, 8.5, 4, 1);
  const stack = P.line(16, 10, 16, 6.5);
  mk("tractor", ["tractor", "farm tractor", "agricultural", "拖拉机", "农用拖拉机"], [rear, hub, front, cab, hood, stack], {
    solid: [hub, hood],
  });
  alias("tractor", "agricultural-tractor", "tow-tractor");
}
{
  const drum = P.circle(16.75, 16.75, 3.75);
  const axle = P.circle(16.75, 16.75, 1);
  const rear = P.circle(5.5, 18.5, 2);
  const body = P.rect(2.5, 10.5, 9, 3.5, 1);
  const canopy = P.poly([[4, 10.5], [4, 4], [10, 4], [10, 10.5]]);
  const frame = P.line(11.5, 11.5, 17, 11.5);
  mk("road-roller", ["road roller", "compactor", "steam roller", "压路机", "压实机"], [drum, axle, rear, body, canopy, frame], {
    solid: [body, axle],
  });
  alias("road-roller", "compactor-roller", "soil-compactor");
}
{
  const wheels = [P.circle(6, 18.5, 2), P.circle(17.5, 18.5, 2)];
  const chassis = P.line(3, 15.5, 14.5, 15.5);
  const cab = rp([[15, 15.5], [15, 8.5], [18.5, 8.5], [21, 12], [21, 15.5]], 0.75);
  const drum = ell(8.5, 10, 6, 3.75, -15);
  const stripes = [P.line(6.5, 7.5, 7.75, 13), P.line(10.25, 6.75, 11.5, 12)];
  mk("concrete-mixer-truck", ["concrete mixer truck", "cement mixer", "transit mixer", "混凝土搅拌车", "水泥罐车"], [...wheels, chassis, cab, drum, ...stripes], {
    solid: [drum],
    knock: stripes,
  });
  alias("concrete-mixer-truck", "cement-mixer-truck", "transit-mixer");
}

module.exports = { defs, aliases };
