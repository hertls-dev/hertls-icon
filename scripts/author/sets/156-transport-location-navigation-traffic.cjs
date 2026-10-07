// Transportation, Maps & Travel — sections 25-28: location & coordinates, navigation &
// direction, route planning, traffic & road conditions (docs/library-transport-travel-icon.md).
// Families: map-pin states and route states take a badge; traffic conditions sit on one
// perspective road; "avoid" options use the prohibition ring.
// Synonyms and look-alikes are aliases, never redrawn copies.
const { clipPrims } = require("../lib.cjs");
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 156 });
const { P, H, rpolyD, mk, add, alias, badge, slash, look, bands, tfAll, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const arrowHead = (x, y, dir, s = 2.25) => {
  const m = { up: [[-s, s], [0, 0], [s, s]], down: [[-s, -s], [0, 0], [s, -s]], left: [[s, -s], [0, 0], [s, s]], right: [[-s, -s], [0, 0], [-s, s]] }[dir];
  return P.poly(m.map(([dx, dy]) => [x + dx, y + dy]));
};
const lineDef = (name, zh, extraTags, prims, sec, w = 2.5) => mk(name, tags(name, zh, ...extraTags), prims, { fill: (h) => bands(h, prims, w), sec });

const BOOKMARK = [P.d("M15.5 14.5h5v7l-2.5-1.75L15.5 21.5Z")];
const REFRESH = [P.d("M15 18a3 3 0 0 1 5.25-2"), P.poly([[20.75, 14], [20.5, 16.25], [18.25, 16]]), P.d("M21 18a3 3 0 0 1-5.25 2"), P.poly([[15.25, 22], [15.5, 19.75], [17.75, 20]])];
const LEAF = [P.d("M15.25 21.25c0-3.75 2.25-6 6.25-6.25-.25 3.75-2.5 6-6.25 6.25Z"), P.line(15.25, 21.25, 18.25, 18.25)];
const BOLT = [P.poly([[19, 14.75], [16, 18.25], [20, 18.25], [17, 21.5]])];
const PLAY = [P.poly([[16, 15], [21, 18], [16, 21]], true)];
const INFO = [P.circle(18, 18, 3.25), P.dot(18, 16.5, 0.3), P.line(18, 18, 18, 19.75)];
const DOLLAR_C = [P.d("M14 9.5h-3a1.5 1.5 0 0 0 0 3h2a1.5 1.5 0 0 1 0 3h-3.5"), P.line(12, 7.5, 12, 17)];

// ======================================================================
// 25. Location & coordinates
// ======================================================================
alias("gps", "my-location", "current-location", "crosshair-location");
alias("nearby", "live-location");
alias("recent-place", "location-history");
alias("domain", "latitude-longitude");
alias("location-scout", "location-search");
alias("visit", "location-check");

const pin = look("map-pin");
badge(pin, "share", { name: "location-share", tags: tags("location share", "共享位置", "share location", "send location", "位置共享") });
badge(pin, "plus", { name: "location-add", tags: tags("location add", "添加地点", "add place", "new location", "新增地点") });
slash(pin, { name: "location-off", tags: tags("location off", "定位关闭", "location disabled", "no location", "关闭定位") });
const gps = look("gps");
slash(gps, { name: "gps-off", tags: tags("gps off", "GPS 关闭", "gps disabled", "no gps", "卫星定位关闭") });
badge(gps, [P.line(15.5, 20.5, 15.5, 19), P.line(18, 20.5, 18, 17), P.line(20.5, 20.5, 20.5, 15)], { name: "gps-signal", tags: tags("gps signal", "GPS 信号", "satellite signal", "gps strength", "定位信号") });
{
  const p = P.d("M12 21.5s-6-5.4-6-10.1a6 6 0 0 1 12 0C18 16.1 12 21.5 12 21.5Z");
  const dot = P.dot(12, 11.25, 0.75);
  const waves = [P.d("M3.5 8a7.5 7.5 0 0 0 0 7"), P.d("M20.5 8a7.5 7.5 0 0 1 0 7")];
  mk("location-on", tags("location on", "定位开启", "location enabled", "locating", "开启定位"), [p, dot, ...waves], {
    fill: (h) => h.union(h.sub(h.union(h.area(p), h.band(p, 2.5)), h.disc(12, 11.25, 1.5)), bands(h, waves, 2.5)),
    sec: (h) => h.area(p),
  });
}
{
  const arcs = [];
  for (let i = 0; i < 8; i++) {
    const a0 = ((i * 45 - 90 + 9) * Math.PI) / 180;
    const a1 = ((i * 45 - 90 + 36) * Math.PI) / 180;
    const pt = (a) => `${(12 + 9.5 * Math.cos(a)).toFixed(2)} ${(12 + 9.5 * Math.sin(a)).toFixed(2)}`;
    arcs.push(P.d(`M${pt(a0)}A9.5 9.5 0 0 1 ${pt(a1)}`));
  }
  const core = P.circle(12, 12, 2.5);
  const ticks = [P.line(12, 5.5, 12, 7.5), P.line(12, 16.5, 12, 18.5), P.line(5.5, 12, 7.5, 12), P.line(16.5, 12, 18.5, 12)];
  mk("location-accuracy", tags("location accuracy", "定位精度", "accuracy radius", "precision", "定位误差"), [...arcs, core, P.dot(12, 12, 0.5), ...ticks], {
    fill: (h) => h.union(bands(h, [...arcs, ...ticks], 2.5), h.disc(12, 12, 3.75)),
    sec: (h) => h.disc(12, 12, 9.5),
  });
}

// ======================================================================
// 26. Navigation & direction
// ======================================================================
alias("checkered-flag", "arrival-flag");
alias("drop-off-point", "travel-destination");
alias("lane", "keep-lane");

const nav = look("navigation");
badge(nav, PLAY, { name: "navigation-start", tags: tags("navigation start", "开始导航", "start route", "go", "出发导航") });
badge(nav, "x", { name: "navigation-stop", tags: tags("navigation stop", "结束导航", "end route", "exit navigation", "退出导航") });
{
  const sign = P.rect(3, 3, 18, 18, 3.5);
  const arrow = [P.d("M9.5 17v-5a2.5 2.5 0 0 1 2.5-2.5h3.5"), arrowHead(15.75, 9.5, "right", 2.25)];
  mk("turn-by-turn", tags("turn by turn", "逐向导航", "next turn", "turn instruction", "转向提示"), [sign, ...arrow], {
    fill: (h) => h.sub(h.rrect(1.75, 1.75, 20.5, 20.5, 4.75), bands(h, arrow, 1.75)),
    sec: (h) => h.rrect(3, 3, 18, 18, 3.5),
  });
}
{
  const ring = P.circle(12, 12, 9);
  const star = rp([[12, 3.5], [13.75, 10.25], [20.5, 12], [13.75, 13.75], [12, 20.5], [10.25, 13.75], [3.5, 12], [10.25, 10.25]], 0.5);
  mk("compass-rose", tags("compass rose", "罗盘", "wind rose", "cardinal directions", "方位玫瑰"), [ring, star], {
    fill: (h) => h.union(h.band(ring, 2), h.union(h.area(star), h.band(star, 2))),
    sec: (h) => h.disc(12, 12, 9),
  });
}
{
  const arrow = rp([[12, 8], [17, 21], [12, 18], [7, 21]], 0.75);
  const n = P.d("M9.5 6V1.75l5 4.25V1.75");
  mk("north-arrow", tags("north arrow", "指北针", "north", "true north", "正北"), [arrow, n], {
    fill: (h) => h.union(h.union(h.area(arrow), h.band(arrow, 2.5)), h.band(n, 2)),
    sec: (h) => h.area(arrow),
  });
}
alias("north-arrow", "north-direction");
{
  const post = P.line(12, 2.5, 12, 21.5);
  const right = rp([[12, 4], [18.5, 4], [21, 6.5], [18.5, 9], [12, 9]], 0.75);
  const left = rp([[12, 11.5], [5.5, 11.5], [3, 14], [5.5, 16.5], [12, 16.5]], 0.75);
  mk("signpost", tags("signpost", "路标", "direction post", "fingerpost", "指路牌"), [post, right, left, P.line(9, 21.5, 15, 21.5)], {
    fill: (h) => h.union(bands(h, [post, P.line(9, 21.5, 15, 21.5)], 2.5), h.union(h.area(right), h.band(right, 2.5)), h.union(h.area(left), h.band(left, 2.5))),
    sec: (h) => h.union(h.area(right), h.area(left)),
  });
}
alias("signpost", "direction-sign");

const turnArrow = (name, zh, extraTags, path, head) => lineDef(name, zh, extraTags, [P.d(path), head], (h) => h.band(P.d(path), 4), 2.75);
turnArrow("bear-left", "稍向左", ["slight left", "keep slightly left", "向左前方"], "M14 21.5V13l-5.5-5.5", P.poly([[8, 11.5], [7.25, 6.75], [12, 7.5]]));
turnArrow("bear-right", "稍向右", ["slight right", "keep slightly right", "向右前方"], "M10 21.5V13l5.5-5.5", P.poly([[16, 11.5], [16.75, 6.75], [12, 7.5]]));
turnArrow("sharp-left", "急左转", ["sharp left turn", "hard left", "向左后方"], "M15 21.5V8.5a2.5 2.5 0 0 0-4.25-1.75L6 11.5", P.poly([[5.25, 7.5], [5.25, 12.25], [10, 12.25]]));
turnArrow("sharp-right", "急右转", ["sharp right turn", "hard right", "向右后方"], "M9 21.5V8.5a2.5 2.5 0 0 1 4.25-1.75L18 11.5", P.poly([[18.75, 7.5], [18.75, 12.25], [14, 12.25]]));
{
  const loop = P.d("M12 21.5V15.5M12 15.5a3.5 3.5 0 1 1 3.5-3.5H21");
  const head = arrowHead(21, 12, "right", 2.25);
  lineDef("roundabout-exit", "环岛出口", ["take exit", "环岛驶出", "出环岛"], [loop, head, P.circle(12, 12, 1)], (h) => h.disc(12, 12, 3.5), 2.75);
}
{
  const arrow = rp([[3, 11], [13, 6.5], [9.5, 17], [8.25, 12.25]], 0.75);
  const waves = [P.d("M15.5 10a4 4 0 0 1 0 5"), P.d("M18.5 7.5a7.5 7.5 0 0 1 0 10")];
  mk("voice-guidance", tags("voice guidance", "语音导航", "voice navigation", "spoken directions", "语音播报导航"), [arrow, ...waves], {
    fill: (h) => h.union(h.union(h.area(arrow), h.band(arrow, 2.5)), bands(h, waves, 2.5)),
    sec: (h) => h.area(arrow),
  });
}
{
  const dial = P.circle(12, 12, 9.5);
  const ticks = [P.line(12, 2.5, 12, 4.5), P.line(21.5, 12, 19.5, 12), P.line(12, 21.5, 12, 19.5), P.line(2.5, 12, 4.5, 12)];
  const needle = rp([[16.5, 7.5], [13.25, 16], [12, 12], [8, 10.75]], 0.5);
  mk("heading", tags("heading", "航向", "bearing", "course", "方位角"), [dial, ...ticks, needle], {
    fill: (h) => h.union(h.sub(h.disc(12, 12, 10.75), bands(h, ticks, 1.25), h.union(h.area(needle), h.band(needle, 1.75))), h.sub(h.area(needle), h.rrect(0, 0, 0.1, 0.1, 0))),
    sec: (h) => h.disc(12, 12, 9.5),
  });
}

// ======================================================================
// 27. Route planning
// ======================================================================
const route = look("route");
badge(route, "edit", { name: "route-planning", tags: tags("route planning", "路线规划", "plan route", "trip planner", "规划路线") });
badge(route, "plus", { name: "add-stop", tags: tags("add stop", "添加途经点", "add waypoint", "extra stop", "增加途经") });
badge(route, BOOKMARK, { name: "saved-route", tags: tags("saved route", "保存路线", "bookmarked route", "favourite route", "收藏路线") });
badge(route, "share", { name: "route-share", tags: tags("route share", "分享路线", "share route", "send route", "路线分享") });
badge(route, REFRESH, { name: "recalculate-route", tags: tags("recalculate route", "重新规划", "reroute", "rerouting", "重算路线") });
badge(route, LEAF, { name: "eco-route", tags: tags("eco route", "节能路线", "green route", "fuel saving route", "环保路线") });
badge(route, BOLT, { name: "fastest-route", tags: tags("fastest route", "最快路线", "quickest route", "time saving route", "最短时间") });
badge(route, "clock", { name: "travel-time", tags: tags("travel time", "行程时间", "journey time", "trip duration", "耗时") });
{
  const clock = look("clock");
  badge(clock, [P.line(15.5, 20.5, 20.5, 15.5), P.poly([[16.75, 15.5], [20.5, 15.5], [20.5, 19.25]])], { name: "departure-time", tags: tags("departure time", "出发时间", "leave at", "departs", "发车时间") });
  badge(clock, [P.line(15.5, 15.5, 20.5, 20.5), P.poly([[16.75, 20.5], [20.5, 20.5], [20.5, 16.75]])], { name: "arrival-time", tags: tags("arrival time", "到达时间", "arrive by", "arrives", "抵达时间") });
  badge(look("checkered-flag"), "clock", { name: "estimated-arrival", tags: tags("estimated arrival", "预计到达时间", "ETA", "arrival estimate", "预估到达") });
}
{
  const path = P.d("M5 18.5c3 0 3.5-9.5 7-9.5s3.5 7 7 7");
  const stops = [P.circle(5, 18.5, 1.75), P.circle(12, 9, 1.75), P.circle(19, 16, 1.75)];
  const keep = H.union(stops.map((s) => H.disc(s.cx, s.cy, 1.75)));
  const shown = clipPrims([path], keep);
  keep.remove();
  lineDef("multi-stop-route", "多站路线", ["multi stop", "several stops", "route with waypoints", "多途经点"], [...shown, ...stops], (h) => h.union(stops.map((s) => h.disc(s.cx, s.cy, 1.75))));
}
{
  const start = P.circle(12, 19.5, 2);
  const a = P.d("M12 17.5v-4c0-3-6-3.5-6-8.5V4");
  const b = P.d("M12 13.5c0-3 6-3.5 6-8.5V4");
  lineDef("alternative-route", "备选路线", ["route options", "other route", "替代路线"], [start, a, b, arrowHead(6, 3.75, "up", 2), arrowHead(18, 3.75, "up", 2)], (h) => h.disc(12, 19.5, 2));
}
{
  const a = P.circle(4.5, 19.5, 2);
  const b = P.circle(19.5, 4.5, 2);
  const straight = P.line(6, 18, 18, 6);
  const curve = [P.dot(4.5, 13.5, 0.3), P.dot(5.5, 9.5, 0.3), P.dot(8.5, 6, 0.3), P.dot(12.5, 4.5, 0.3)];
  lineDef("shortest-route", "最短路线", ["shortest path", "direct route", "最短距离"], [a, b, straight, ...curve], (h) => h.union(h.disc(4.5, 19.5, 2), h.disc(19.5, 4.5, 2)));
}
{
  const pins = [P.d("M4.5 11s-2.5-2.2-2.5-4a2.5 2.5 0 0 1 5 0c0 1.8-2.5 4-2.5 4Z"), P.d("M19.5 11s-2.5-2.2-2.5-4a2.5 2.5 0 0 1 5 0c0 1.8-2.5 4-2.5 4Z")];
  const measure = [P.line(4.5, 17.5, 19.5, 17.5), P.line(4.5, 15, 4.5, 20), P.line(19.5, 15, 19.5, 20), arrowHead(6.5, 17.5, "left", 1.5), arrowHead(17.5, 17.5, "right", 1.5)];
  mk("route-distance", tags("route distance", "路线距离", "trip distance", "distance between", "里程"), [...pins, ...measure], {
    fill: (h) => h.union(pins.map((p) => h.union(h.area(p), h.band(p, 2.5))), bands(h, measure, 2.5)),
    sec: (h) => h.union(pins.map((p) => h.area(p))),
  });
}
{
  const top = P.d("M4.5 10a7.5 5 0 0 1 14-2.5");
  const bottom = P.d("M19.5 14a7.5 5 0 0 1-14 2.5");
  lineDef("round-trip", "往返", ["return trip", "there and back", "round journey", "来回"], [top, arrowHead(18.75, 8, "right", 2), bottom, arrowHead(5.25, 16, "left", 2)], (h) => h.disc(12, 12, 4));
  lineDef("one-way-trip", "单程", ["one way", "single journey", "单向行程"], [P.circle(4.5, 12, 2), P.line(6.5, 12, 19.5, 12), arrowHead(20, 12, "right", 2.75)], (h) => h.disc(4.5, 12, 2));
}

// ---------- avoid options: prohibition ring ----------
const RING = P.circle(12, 12, 9.5);
const SLASH = P.line(5.3, 5.3, 18.7, 18.7);
function avoid(name, zh, extraTags, glyph) {
  const shown = clipPrims(glyph, H.band(SLASH, 4.5));
  return mk(name, tags(name, zh, ...extraTags), [RING, ...shown, SLASH], {
    fill: (h) => h.union(h.band(RING, 3), bands(h, [...shown, SLASH], 2.5)),
    sec: (h) => h.disc(12, 12, 9.5),
  });
}
avoid("avoid-tolls", "避开收费", ["no tolls", "toll free route", "免收费"], DOLLAR_C);
avoid("avoid-highways", "避开高速", ["no highways", "avoid motorways", "不走高速"], [P.line(7.5, 18, 10, 6), P.line(16.5, 18, 14, 6), P.line(12, 15.5, 12, 17.5)]);
avoid("avoid-ferries", "避开轮渡", ["no ferries", "avoid boats", "不坐轮渡"], [P.d("M6.5 13.5h11l-1.75 3.5h-7.5Z"), P.d("M9 13.5V11h5v2.5")]);

// ======================================================================
// 28. Traffic & road conditions
// ======================================================================
alias("traffic-jam", "heavy-traffic");
alias("road-work", "construction-zone");
alias("speed-camera", "speed-trap");

const EDGES = [P.line(2.5, 21.5, 8.5, 2.5), P.line(21.5, 21.5, 15.5, 2.5)];
const ROAD_AREA = "M2.5 21.5 8.5 2.5h7l6 19Z";
const CAR_REAR = [P.d("M5 11l1.6-4.6A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.4L19 11"), P.rect(3, 11, 18, 6.5, 2), P.line(6, 17.5, 6, 20), P.line(18, 17.5, 18, 20)];
/** Small box car (rear view) centred at (cx, cy), width w. */
const car = (cx, cy, w) => [P.rect(cx - w / 2, cy - w * 0.3, w, w * 0.6, w * 0.18)];
const roadDef = (name, zh, extraTags, extra) => lineDef(name, zh, extraTags, [...EDGES, ...extra], (h) => h.areaD(ROAD_AREA));

const roadTraffic = roadDef("road-traffic", "路况", ["traffic", "traffic conditions", "交通状况"], [...car(12, 15, 6), ...car(12, 7, 3.5)]);
roadDef("light-traffic", "畅通", ["free flowing", "clear road", "no traffic", "道路畅通"], [...car(12, 7, 3.5), P.line(12, 12, 12, 14), P.line(12, 17.5, 12, 20.5)]);
roadDef("traffic-jam", "交通拥堵", ["congestion", "traffic queue", "gridlock", "堵车"], [...car(12, 18, 7), ...car(12, 12.25, 5), ...car(12, 6.75, 3.25)]);
roadDef("traffic-flow", "车流", ["moving traffic", "flow speed", "交通流"], [P.line(9.5, 20, 10.5, 9), arrowHead(10.6, 8, "up", 1.75), P.line(14.5, 20, 13.75, 13), arrowHead(13.65, 12, "up", 1.75)]);
const liveBase = {
  name: "live-traffic-base",
  tags: [],
  stroke: [...EDGES, ...car(12, 6.5, 3.5), ...car(11, 11.5, 5)],
  fill: (h) => bands(h, [...EDGES, ...car(12, 6.5, 3.5), ...car(11, 11.5, 5)], 2.5),
  secondary: (h) => h.areaD(ROAD_AREA),
};
badge(liveBase, [P.d("M15 17.25a4 4 0 0 1 6 0"), P.d("M16.5 19a2 2 0 0 1 3 0"), P.dot(18, 21, 0.35)], { name: "live-traffic", tags: tags("live traffic", "实时路况", "real-time traffic", "traffic now", "实况交通") });
badge(liveBase, "clock", { name: "traffic-delay", tags: tags("traffic delay", "交通延误", "slow traffic", "delay", "缓行") });
alias("traffic-delay", "slow-traffic");
const road = {
  name: "road-badge-base",
  tags: [],
  stroke: [...EDGES, P.line(12, 3.5, 12, 5.25), P.line(12, 8.5, 12, 11.25)],
  fill: (h) => bands(h, [...EDGES, P.line(12, 3.5, 12, 5.25), P.line(12, 8.5, 12, 11.25)], 2.75),
  secondary: (h) => h.areaD(ROAD_AREA),
};
badge(road, "alert", { name: "road-hazard", tags: tags("road hazard", "道路危险", "hazard ahead", "danger on road", "路面危险") });
badge(road, INFO, { name: "road-condition", tags: tags("road condition", "路面状况", "road status", "surface condition", "路况信息") });
badge(road, [P.line(18, 14.5, 18, 21.5), P.line(15, 16.25, 21, 19.75), P.line(15, 19.75, 21, 16.25)], { name: "icy-road", tags: tags("icy road", "道路结冰", "ice on road", "black ice", "路面结冰") });
roadDef("flooded-road", "道路积水", ["water on road", "flooding", "积水"], [P.d("M2.5 17q2.4-1.5 4.75 0t4.75 0 4.75 0 4.75 0"), P.d("M2.5 21q2.4-1.5 4.75 0t4.75 0 4.75 0 4.75 0")].map((p) => p));
roadDef("foggy-road", "大雾", ["fog", "low visibility", "mist", "能见度低"], [P.line(4.5, 9, 10, 9), P.line(14, 9, 19.5, 9), P.line(3.5, 13, 20.5, 13), P.line(5, 17, 11, 17), P.line(14, 17, 19, 17)]);
{
  const barrier = P.rect(9.5, 10.5, 9, 3.5, 1);
  const stripes = [P.line(12, 14, 13.5, 10.5), P.line(15, 14, 16.5, 10.5)];
  const path = P.d("M14 21.5v-3c0-1.5-8.5-1-8.5-6.25S14 7.5 14 6V4.5");
  mk("detour", tags("detour", "绕行", "diversion", "bypass", "改道"), [barrier, ...stripes, path, arrowHead(14, 3.75, "up", 2.25)], {
    fill: (h) => h.union(h.sub(h.rrect(8.25, 9.25, 11.5, 6, 2), bands(h, stripes, 1.25)), h.band(path, 2.5), h.band(arrowHead(14, 3.75, "up", 2.25), 2.5)),
    sec: (h) => h.rrect(9.5, 10.5, 9, 3.5, 1),
  });
}
{
  const left = tfAll(CAR_REAR, { s: 0.45, r: 20, at: [12, 12], dx: -5, dy: 3 });
  const right = tfAll(CAR_REAR, { s: 0.45, r: -20, at: [12, 12], dx: 5, dy: 3 });
  const burst = [P.line(12, 3, 12, 6), P.line(8.75, 4.25, 10, 6.5), P.line(15.25, 4.25, 14, 6.5)];
  lineDef("accident", "交通事故", ["car crash", "collision", "traffic accident", "车祸事故"], [...left, ...right, ...burst], (h) => h.disc(12, 14, 4));
}
badge(look("map"), [P.d("M15 17.5l.6-1.6a1 1 0 0 1 .95-.65h2.9a1 1 0 0 1 .95.65l.6 1.6"), P.rect(14.25, 17.5, 7.5, 2.75, 0.75), P.line(15.5, 20.25, 15.5, 21.5), P.line(20.5, 20.25, 20.5, 21.5)], {
  name: "congestion-map",
  tags: tags("congestion map", "拥堵地图", "traffic map", "heat map traffic", "路况地图"),
});
badge(look("alert-triangle"), "edit", { name: "incident-report", tags: tags("incident report", "事件上报", "report incident", "report hazard", "上报事故") });
badge(look("road-barrier"), "shield", { name: "police-checkpoint", tags: tags("police checkpoint", "警察检查", "police stop", "roadblock", "检查点") });

module.exports = { defs, aliases };
