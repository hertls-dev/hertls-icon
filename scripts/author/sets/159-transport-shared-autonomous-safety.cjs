// Transportation, Maps & Travel — sections 37-40: shared & rental mobility, autonomous mobility,
// accessible mobility, transport safety & rescue (docs/library-transport-travel-icon.md).
// Most entries are an established base (vehicle, car-key, racing-wheel, bus…) + a badge glyph;
// glyphs are chosen so no base+glyph pair repeats an existing icon.
// Synonyms and look-alikes are aliases, never redrawn copies.
const { clipPrims, h: H } = require("../lib.cjs");
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 159 });
const { P, rpolyD, mk, add, alias, badge, look, bands, tfAll, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const arrowHead = (x, y, dir, s = 2.25) => {
  const m = { up: [[-s, s], [0, 0], [s, s]], down: [[-s, -s], [0, 0], [s, -s]], left: [[s, -s], [0, 0], [s, s]], right: [[-s, -s], [0, 0], [-s, s]] }[dir];
  return P.poly(m.map(([dx, dy]) => [x + dx, y + dy]));
};
const lineDef = (name, zh, extraTags, prims, sec, w = 2.5) => mk(name, tags(name, zh, ...extraTags), prims, { fill: (h) => bands(h, prims, w), sec });

// ---------- badge glyphs (around 18, 18) ----------
const KEY_G = [P.circle(16.25, 18, 1.75), P.line(18, 18, 21.5, 18), P.line(20.25, 18, 20.25, 19.75)];
const PEOPLE_G = [P.circle(16, 15.75, 1.25), P.circle(20, 15.75, 1.25), P.d("M14.25 21a1.75 1.75 0 0 1 3.5 0"), P.d("M18.25 21a1.75 1.75 0 0 1 3.5 0")];
const IN_G = [P.line(14.75, 18, 19.5, 18), P.poly([[17.5, 16], [19.5, 18], [17.5, 20]]), P.line(21, 15, 21, 21)];
const RETURN = [P.d("M16 16h3a2 2 0 0 1 0 4h-3.5"), P.poly([[17.5, 14.25], [15.75, 16], [17.5, 17.75]])];
const BOOKMARK = [P.d("M15.5 14.5h5v7l-2.5-1.75L15.5 21.5Z")];
const DOLLAR = [P.d("M20 15.75h-2.6a1.3 1.3 0 0 0 0 2.6h1.2a1.3 1.3 0 0 1 0 2.6H16"), P.line(18, 14.5, 18, 21.5)];
const CYCLE = [P.d("M15 18a3 3 0 0 1 5.25-2"), P.poly([[20.75, 14], [20.5, 16.25], [18.25, 16]]), P.d("M21 18a3 3 0 0 1-5.25 2"), P.poly([[15.25, 22], [15.5, 19.75], [17.75, 20]])];
const WAVES_G = [P.d("M15 17.25a4 4 0 0 1 6 0"), P.d("M16.5 19a2 2 0 0 1 3 0"), P.dot(18, 21, 0.35)];
const CAMERA_G = [P.rect(14.75, 15.5, 6.5, 5, 1), P.circle(18, 18, 1.25)];
const AUTO_G = [P.d("M15.5 21l2.5-6.5 2.5 6.5"), P.line(16.5, 19, 19.5, 19)];
const LANE_G = [P.line(15.5, 21, 16.5, 15), P.line(20.5, 21, 19.5, 15), P.dot(18, 18, 0.4)];
const WHEELCHAIR_G = tfAll(look("wheelchair").stroke, { s: 0.36, at: [12, 12], dx: 6, dy: 6 });
const PHONE_G = [P.d("M15.5 14.75h1.5l.75 2-1 .75a5 5 0 0 0 2.25 2.25l.75-1 2 .75v1.5a1 1 0 0 1-1 1 7 7 0 0 1-6.25-6.25 1 1 0 0 1 1-1Z")];
const GLASS_G = [P.d("M16 14.5h4l-.5 2.5a1.5 1.5 0 0 1-3 0Z"), P.line(18, 18.5, 18, 21), P.line(16.5, 21, 19.5, 21)];
const MOBILE_G = [P.rect(16, 14.5, 4, 7, 1), P.dot(18, 19.75, 0.3)];

const vehicle = look("vehicle");
const carKey = look("car-key");
const wheel = look("racing-wheel");

// ======================================================================
// 37. Shared & rental mobility
// ======================================================================
alias("file-contract", "rental-agreement");
alias("car-key", "rental-key");

badge(vehicle, KEY_G, { name: "car-rental", tags: tags("car rental", "租车", "rent a car", "hire car", "汽车租赁") });
badge(vehicle, PEOPLE_G, { name: "car-sharing", tags: tags("car sharing", "汽车共享", "shared car", "car club", "共享汽车") });
badge(vehicle, IN_G, { name: "rental-pickup", tags: tags("rental pickup", "取车", "pick up car", "collect vehicle", "提车") });
badge(vehicle, RETURN, { name: "rental-return", tags: tags("rental return", "还车", "return car", "drop off car", "归还车辆") });
badge(vehicle, "unlock", { name: "unlock-vehicle", tags: tags("unlock vehicle", "解锁车辆", "unlock car", "open car", "开锁") });
badge(vehicle, "lock", { name: "lock-vehicle", tags: tags("lock vehicle", "锁车", "lock car", "secure vehicle", "上锁") });
badge(vehicle, BOOKMARK, { name: "vehicle-reservation", tags: tags("vehicle reservation", "预约车辆", "reserve car", "book vehicle", "订车") });
badge(vehicle, "shield", { name: "rental-insurance", tags: tags("rental insurance", "租车保险", "car hire insurance", "collision waiver", "车险") });
badge(vehicle, CYCLE, { name: "car-subscription", tags: tags("car subscription", "汽车订阅", "car membership", "monthly car", "订阅用车") });
badge(carKey, "clock", { name: "hourly-rental", tags: tags("hourly rental", "按时租赁", "rent by hour", "time based rental", "分时租赁") });
badge(carKey, DOLLAR, { name: "rental-deposit", tags: tags("rental deposit", "押金", "security deposit", "car hire deposit", "租车押金") });
badge(look("information-desk"), KEY_G, { name: "rental-counter", tags: tags("rental counter", "租车柜台", "car hire desk", "rental desk", "租车服务台") });
badge(look("car-rear"), "search", { name: "damage-check", tags: tags("damage check", "验车", "vehicle inspection", "check for scratches", "车况检查") });

// ---------- fleet: one car front behind another ----------
{
  const carFront = (dx, dy) => [P.d(`M${5 + dx} ${11 + dy}l1.6-4.6A2 2 0 0 1 ${8.5 + dx} ${5 + dy}h7a2 2 0 0 1 1.9 1.4L${19 + dx} ${11 + dy}`), P.rect(3 + dx, 11 + dy, 18, 6.5, 2), P.line(6 + dx, 17.5 + dy, 6 + dx, 19.5 + dy), P.line(18 + dx, 17.5 + dy, 18 + dx, 19.5 + dy)];
  const back = tfAll(carFront(0, 0), { s: 0.62, at: [22, 2] });
  const front = tfAll(carFront(0, 0), { s: 0.78, at: [1.5, 22] });
  const keep = H.rrect(1, 6.5, 16.5, 16, 2);
  const backShown = clipPrims(back, keep);
  keep.remove();
  mk("fleet", tags("fleet", "车队", "vehicle fleet", "company cars", "车辆管理"), [...backShown, ...front], {
    fill: (h) => h.union(bands(h, backShown, 2.25), h.scaled(vehicle.fill(h), 0.78, h.pt(1.5, 22))),
    sec: (h) => h.scaled(vehicle.secondary(h), 0.78, h.pt(1.5, 22)),
  });
}

// ======================================================================
// 38. Autonomous mobility
// ======================================================================
alias("autonomous-car", "self-driving");

{
  const cabin = P.d("M5 13l1.6-4.6A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.4L19 13");
  const base = P.rect(3, 13, 18, 6, 2);
  const lights = [P.dot(7, 16, 0.5), P.dot(17, 16, 0.5)];
  const legs = [P.line(6, 19, 6, 21.5), P.line(18, 19, 18, 21.5)];
  const waves = [P.d("M2.5 7.5a4.5 4.5 0 0 1 1.5-3.5"), P.d("M21.5 7.5a4.5 4.5 0 0 0-1.5-3.5"), P.dot(12, 3.75, 0.6)];
  mk("autonomous-car", tags("autonomous car", "自动驾驶汽车", "self-driving car", "driverless car", "无人驾驶汽车"), [cabin, base, ...lights, ...legs, ...waves], {
    fill: (h) => h.union(h.areaD("M3.9 13.6l2-5.8A2.75 2.75 0 0 1 8.5 6.25h7a2.75 2.75 0 0 1 2.6 1.55l2 5.8Z"), h.sub(h.rrect(2.25, 12.25, 19.5, 7.5, 2.75), h.disc(7, 16, 1.4), h.disc(17, 16, 1.4)), bands(h, [...legs, ...waves], 2.75)),
    sec: (h) => h.union(h.areaD("M5 13l1.6-4.6A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.4L19 13Z"), h.rrect(3, 13, 18, 6, 2)),
  });
}
badge(look("taxi"), WAVES_G, { name: "robotaxi", tags: tags("robotaxi", "自动驾驶出租车", "driverless taxi", "autonomous taxi", "无人出租车") });
badge(look("shuttle"), WAVES_G, { name: "autonomous-shuttle", tags: tags("autonomous shuttle", "自动驾驶接驳车", "driverless shuttle", "robo shuttle", "无人接驳车") });
badge(vehicle, WAVES_G, { name: "connected-car", tags: tags("connected car", "智能网联汽车", "smart car", "car connectivity", "车联网") });
badge(vehicle, CAMERA_G, { name: "vehicle-camera", tags: tags("vehicle camera", "车载摄像头", "dashcam", "car camera", "行车记录仪") });
badge(wheel, "shield", { name: "driver-assist", tags: tags("driver assist", "辅助驾驶", "ADAS", "driver assistance", "驾驶辅助") });
badge(wheel, AUTO_G, { name: "autopilot", tags: tags("autopilot", "自动导航驾驶", "auto steer", "pilot assist", "智驾") });
badge(wheel, "x", { name: "hands-free-driving", tags: tags("hands free driving", "脱手驾驶", "hands off", "hands-off driving", "解放双手") });
badge(wheel, WAVES_G, { name: "remote-driving", tags: tags("remote driving", "远程驾驶", "teleoperation", "remote control driving", "遥控驾驶") });
badge(wheel, "alert", { name: "takeover-request", tags: tags("takeover request", "接管请求", "take over", "driver takeover", "请接管") });
badge(look("map"), LANE_G, { name: "hd-map", tags: tags("hd map", "高精地图", "high definition map", "lane level map", "高精度地图") });

{
  const puck = P.rect(8, 4, 8, 5, 2);
  const stem = P.line(12, 9, 12, 13);
  const rays = [P.line(3, 6.5, 6, 6.5), P.line(18, 6.5, 21, 6.5), P.line(4, 2.5, 6.5, 4), P.line(20, 2.5, 17.5, 4), P.line(4, 10.5, 6.5, 9), P.line(20, 10.5, 17.5, 9)];
  const roof = P.d("M3 21.5v-3l2-4.5h14l2 4.5v3");
  mk("lidar", tags("lidar", "激光雷达", "LiDAR sensor", "laser scanner", "雷达扫描"), [puck, stem, ...rays, roof], {
    fill: (h) => h.union(h.rrect(6.75, 2.75, 10.5, 7.5, 3.25), bands(h, [stem, ...rays, roof], 2.5)),
    sec: (h) => h.rrect(8, 4, 8, 5, 2),
  });
}
{
  const src = P.circle(5, 12, 2);
  const arcs = [P.d("M9 8a6 6 0 0 1 0 8"), P.d("M12.5 5.5a10 10 0 0 1 0 13"), P.d("M16 3a14 14 0 0 1 0 18")];
  const target = P.dot(21, 12, 0.75);
  lineDef("radar-sensor", "毫米波雷达", ["radar", "mmwave radar", "雷达传感器", "毫米波"], [src, ...arcs, target], (h) => h.disc(5, 12, 2));
}
{
  const core = P.rect(9, 9, 6, 6, 1.5);
  const inputs = [P.line(3, 4, 9, 9.5), P.line(3, 20, 9, 14.5), P.line(2.5, 12, 9, 12)];
  const ends = [P.circle(3, 4, 1.25), P.circle(3, 20, 1.25)];
  const out = [P.line(15, 12, 20.5, 12), arrowHead(21, 12, "right", 2)];
  mk("sensor-fusion", tags("sensor fusion", "传感器融合", "multi-sensor", "perception fusion", "多传感器融合"), [core, ...inputs, ...ends, ...out], {
    fill: (h) => h.union(h.rrect(7.75, 7.75, 8.5, 8.5, 2.5), bands(h, [...inputs, ...out], 2.5), ends.map((e) => h.disc(e.cx, e.cy, 2.5))),
    sec: (h) => h.rrect(9, 9, 6, 6, 1.5),
  });
}

/** Detection frame: four corner brackets around the target. */
const FRAME = [P.d("M2.5 7V4a1.5 1.5 0 0 1 1.5-1.5h3"), P.d("M17 2.5h3A1.5 1.5 0 0 1 21.5 4v3"), P.d("M21.5 17v3a1.5 1.5 0 0 1-1.5 1.5h-3"), P.d("M7 21.5H4A1.5 1.5 0 0 1 2.5 20v-3")];
const detect = (name, zh, extraTags, target, solids = []) =>
  mk(name, tags(name, zh, ...extraTags), [...FRAME, ...target], {
    fill: (h) => h.union(bands(h, [...FRAME, ...target], 2.5), solids.map((p) => h.area(p))),
    sec: (h) => h.rrect(4, 4, 16, 16, 1),
  });
detect("lane-detection", "车道识别", ["lane recognition", "lane line detection", "车道线识别"], [P.line(8, 18, 10, 6), P.line(16, 18, 14, 6), P.line(12, 16, 12, 14), P.line(12, 10.5, 12, 8.5)]);
detect("obstacle-detection", "障碍物识别", ["obstacle recognition", "object detection", "障碍检测"], [P.poly([[12, 6.5], [16, 16.5], [8, 16.5]], true), P.line(9.75, 12.5, 14.25, 12.5)]);
detect("pedestrian-detection", "行人识别", ["pedestrian recognition", "person detection", "行人检测"], [P.circle(12, 7.5, 1.75), P.line(12, 10, 12, 14), P.line(12, 14, 9.75, 17.5), P.line(12, 14, 14.25, 17.5), P.line(9, 11.5, 15, 11.5)]);
{
  const car = [P.d("M3 18.5l1-2.75a1.5 1.5 0 0 1 1.4-1h5.2a1.5 1.5 0 0 1 1.4 1l1 2.75"), P.rect(2, 18.5, 12, 3, 1)];
  const mast = [P.line(19, 21.5, 19, 9), P.poly([[16.5, 21.5], [19, 15], [21.5, 21.5]])];
  const waves = [P.d("M15.5 6a5 5 0 0 1 7 0"), P.d("M17.25 7.75a2.5 2.5 0 0 1 3.5 0"), P.d("M4 11a6 6 0 0 1 6-3")];
  lineDef("v2x-communication", "车路协同", ["V2X", "vehicle to everything", "V2I", "车联万物"], [...car, ...mast, ...waves], (h) => h.rrect(2, 18.5, 12, 3, 1));
}
{
  const bars = [P.line(4, 20, 4, 17), P.line(8, 20, 8, 14.5), P.line(12, 20, 12, 12), P.line(16, 20, 16, 9), P.line(20, 20, 20, 5)];
  const base = P.line(2.5, 21.5, 21.5, 21.5);
  lineDef("driving-automation-level", "自动驾驶等级", ["SAE level", "autonomy level", "L0 to L5", "智驾等级"], [...bars, base], (h) => h.areaD("M2.5 21.5h19V5Z"), 2.75);
}

// ======================================================================
// 39. Accessible mobility
// ======================================================================
alias("megaphone", "audio-announcement");
alias("accessible-transit", "low-floor-bus");

badge(vehicle, WHEELCHAIR_G, { name: "accessible-vehicle", tags: tags("accessible vehicle", "无障碍车辆", "wheelchair accessible vehicle", "WAV", "无障碍专车") });
badge(look("entrance"), WHEELCHAIR_G, { name: "accessible-entrance", tags: tags("accessible entrance", "无障碍入口", "step free entrance", "wheelchair entrance", "无障碍通道") });
badge(look("elevator"), WHEELCHAIR_G, { name: "accessible-elevator", tags: tags("accessible elevator", "无障碍电梯", "wheelchair lift elevator", "accessible lift", "无障碍升降梯") });
badge(look("route"), WHEELCHAIR_G, { name: "step-free-route", tags: tags("step free route", "无台阶路线", "accessible route", "barrier free route", "无障碍路线") });
badge(look("accessibility"), "question", { name: "assistance-request", tags: tags("assistance request", "出行协助", "request help", "mobility assistance", "协助服务") });
{
  const chair = tfAll(look("wheelchair").stroke, { s: 0.6, at: [12, 12], dx: -2.5, dy: -3.5 });
  const ramp = P.d("M2 21.5h20V15Z");
  mk("wheelchair-ramp", tags("wheelchair ramp", "轮椅坡道", "access ramp", "ramp", "无障碍坡道"), [...chair, ramp], {
    fill: (h) => h.union(bands(h, chair, 2.25), h.union(h.areaD("M2 21.5h20V15Z"), h.band(ramp, 2.5))),
    sec: (h) => h.areaD("M2 21.5h20V15Z"),
  });
}
{
  const chair = tfAll(look("wheelchair").stroke, { s: 0.55, at: [12, 12], dx: -0.5, dy: -2 });
  const rails = [P.line(4, 2.5, 4, 21.5), P.line(20, 2.5, 20, 21.5)];
  const platform = P.line(4, 18.5, 20, 18.5);
  const arrows = [arrowHead(12, 3.5, "up", 1.75), arrowHead(12, 7, "down", 1.75)];
  lineDef("wheelchair-lift", "轮椅升降台", ["platform lift", "wheelchair platform", "stair lift", "升降平台"], [...rails, platform, ...chair, ...arrows], (h) => h.rrect(4, 9, 16, 9.5, 0), 2.25);
}
{
  const tile = P.rect(3, 3, 18, 18, 2);
  const bars = [P.line(8, 6.5, 8, 17.5), P.line(12, 6.5, 12, 17.5), P.line(16, 6.5, 16, 17.5)];
  mk("tactile-paving", tags("tactile paving", "盲道", "tactile path", "guidance strip", "导盲砖"), [tile, ...bars], {
    fill: (h) => h.sub(h.rrect(1.75, 1.75, 20.5, 20.5, 3.25), bands(h, bars, 1.5)),
    sec: (h) => h.rrect(3, 3, 18, 18, 2),
  });
}
{
  const body = rp([[5.5, 12], [15, 12], [16, 16], [5.5, 16]], 2);
  const head = P.d("M15 12.5V9.5a2.5 2.5 0 0 1 2.5-2.5H19l2.5 2-1 1.5H18v3");
  const ear = P.line(16.75, 7.25, 16, 10);
  const legs = [P.line(7, 16, 7, 21), P.line(14, 16, 14, 21)];
  const tail = P.d("M5.5 12.5c-1.5 0-2.5-1-3-2.5");
  const harness = P.d("M9.5 12l-1-5.5h-3");
  mk("guide-dog", tags("guide dog", "导盲犬", "service dog", "assistance dog", "导盲狗"), [body, head, ear, ...legs, tail, harness], {
    fill: (h) => h.union(h.union(h.area(body), h.band(body, 2.5)), bands(h, [head, ...legs, tail, harness], 2.5), h.sub(h.areaD("M15 12.5V9.5a2.5 2.5 0 0 1 2.5-2.5H19l2.5 2-1 1.5H18v3Z"), h.band(ear, 1.25))),
    sec: (h) => h.area(body),
  });
}

// ======================================================================
// 40. Transport safety & rescue
// ======================================================================
alias("seat-belt-reminder", "seat-belt");
alias("airbag-warning", "airbag");
alias("hazard-lights", "breakdown-triangle");
alias("accident", "car-crash");

badge(vehicle, "alert", { name: "breakdown", tags: tags("breakdown", "车辆故障", "car breakdown", "vehicle failure", "抛锚") });
badge(vehicle, PHONE_G, { name: "emergency-call-car", tags: tags("emergency call car", "车载紧急呼叫", "eCall", "SOS call", "一键救援") });
badge(vehicle, GLASS_G, { name: "drunk-driving", tags: tags("drunk driving", "酒驾", "drink driving", "DUI", "饮酒驾驶") });
badge(look("dashboard"), "alert", { name: "speeding", tags: tags("speeding", "超速", "over speed", "speed violation", "超速行驶") });
badge(wheel, MOBILE_G, { name: "distracted-driving", tags: tags("distracted driving", "分心驾驶", "phone while driving", "texting and driving", "开车玩手机") });
badge(look("maintenance"), PHONE_G, { name: "roadside-assistance", tags: tags("roadside assistance", "道路救援", "breakdown service", "road rescue", "拖车救援") });
badge(look("helicopter"), "plus", { name: "rescue-helicopter", tags: tags("rescue helicopter", "救援直升机", "air ambulance", "medevac", "医疗直升机") });
badge(look("ship"), "shield", { name: "coast-guard", tags: tags("coast guard", "海岸警卫", "maritime rescue", "coastguard", "海上救援") });
badge(look("hammer"), "alert", { name: "emergency-hammer", tags: tags("emergency hammer", "安全锤", "window breaker", "escape hammer", "破窗锤") });

{
  const lamps = [P.rect(8, 2, 3.5, 2, 0.75), P.rect(12.5, 2, 3.5, 2, 0.75)];
  const rays = [P.line(4.5, 2.25, 6, 3), P.line(19.5, 2.25, 18, 3)];
  add({
    name: "police-car",
    tags: tags("police car", "警车", "patrol car", "cop car", "巡逻车"),
    stroke: [...vehicle.stroke, ...lamps, ...rays],
    fill: (h) => h.union(vehicle.fill(h), h.rrect(7, 1, 5.5, 4, 1.25), h.rrect(11.5, 1, 5.5, 4, 1.25), bands(h, rays, 2.25)),
    secondary: (h) => h.union(vehicle.secondary(h), h.rrect(8, 2, 8, 2, 0.75)),
  });
}
{
  const truck = look("truck");
  const ladder = [P.line(3.5, 8, 12.5, 8), P.line(3.5, 12, 12.5, 12), P.line(6.5, 8, 6.5, 12), P.line(9.5, 8, 9.5, 12)];
  add({
    name: "fire-truck",
    tags: tags("fire truck", "消防车", "fire engine", "fire appliance", "救火车"),
    stroke: [...truck.stroke, ...ladder],
    fill: (h) => h.sub(truck.fill(h), bands(h, ladder, 1.25)),
    secondary: (h) => truck.secondary(h),
  });
}
{
  const shell = P.d("M7 3.5h5a2 2 0 0 1 2 2V13h3.5a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2H9a4 4 0 0 1-4-4V5.5a2 2 0 0 1 2-2Z");
  const strap = P.d("M9 8.5l2.5 3.5 2.5-3.5");
  const base = P.line(6, 21.5, 19, 21.5);
  mk("child-car-seat", tags("child car seat", "儿童安全座椅", "baby car seat", "booster seat", "宝宝座椅"), [shell, strap, base], {
    fill: (h) => h.union(h.sub(h.union(h.area(shell), h.band(shell, 2.5)), h.band(strap, 1.5)), h.band(base, 2.5)),
    sec: (h) => h.area(shell),
  });
}
{
  const cars = [P.rect(8.5, 2.5, 7, 6.5, 2), P.rect(8.5, 15, 7, 6.5, 2)];
  const span = [P.line(12, 10.75, 12, 13.25), arrowHead(12, 10.5, "up", 1.5), arrowHead(12, 13.5, "down", 1.5)];
  const lanes = [P.line(4.5, 2.5, 4.5, 21.5), P.line(19.5, 2.5, 19.5, 21.5)];
  lineDef("safe-distance", "安全车距", ["following distance", "keep distance", "gap", "保持车距"], [...cars, ...span, ...lanes], (h) => h.union(h.rrect(8.5, 2.5, 7, 6.5, 2), h.rrect(8.5, 15, 7, 6.5, 2)));
}

module.exports = { defs, aliases };
