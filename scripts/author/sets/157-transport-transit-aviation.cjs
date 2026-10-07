// Transportation, Maps & Travel — sections 29-32: public transit services, aircraft, airport &
// terminal, flight & boarding (docs/library-transport-travel-icon.md).
// Families: transit services are the bus + a glyph; flight states are `flight` + a badge;
// side-view aircraft face right on one fuselage axis (y≈12).
// Synonyms and look-alikes are aliases, never redrawn copies.
const { clipPrims } = require("../lib.cjs");
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 157 });
const { P, H, rpolyD, mk, add, alias, badge, look, bands, tfAll, ell, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const arrowHead = (x, y, dir, s = 2.25) => {
  const m = { up: [[-s, s], [0, 0], [s, s]], down: [[-s, -s], [0, 0], [s, -s]], left: [[s, -s], [0, 0], [s, s]], right: [[-s, -s], [0, 0], [-s, s]] }[dir];
  return P.poly(m.map(([dx, dy]) => [x + dx, y + dy]));
};
const lineDef = (name, zh, extraTags, prims, sec, w = 2.5) => mk(name, tags(name, zh, ...extraTags), prims, { fill: (h) => bands(h, prims, w), sec });
const glyphOf = (name, s = 0.33) => tfAll(look(name).stroke, { s, at: [12, 12], dx: 6, dy: 6 });

const MOON = [P.d("M19.5 14.75a3.25 3.25 0 1 0 2 5.75 3.75 3.75 0 0 1-2-5.75Z")];
const BOLT = [P.poly([[19, 14.75], [16, 18.25], [20, 18.25], [17, 21.5]])];
const PAUSE = [P.line(16.5, 15.5, 16.5, 20.5), P.line(19.5, 15.5, 19.5, 20.5)];
const INFO = [P.circle(18, 18, 3.25), P.dot(18, 16.5, 0.3), P.line(18, 18, 18, 19.75)];
const WAVES = [P.d("M15 17.25a4 4 0 0 1 6 0"), P.d("M16.5 19a2 2 0 0 1 3 0"), P.dot(18, 21, 0.35)];
const DOLLAR = [P.d("M20 15.75h-2.6a1.3 1.3 0 0 0 0 2.6h1.2a1.3 1.3 0 0 1 0 2.6H16"), P.line(18, 14.5, 18, 21.5)];
const CAL = [P.rect(15, 15.5, 6, 5.5, 1), P.line(15, 17.5, 21, 17.5), P.line(16.75, 14.5, 16.75, 16), P.line(19.25, 14.5, 19.25, 16)];
const SWAP = [P.line(15, 16, 20.5, 16), P.poly([[19, 14.5], [20.5, 16], [19, 17.5]]), P.line(21, 20, 15.5, 20), P.poly([[17, 18.5], [15.5, 20], [17, 21.5]])];
/** Simple stroke plane (fuselage, swept wings, tail) heading top-right, centred at (cx, cy), size k. */
const planeGlyph = (cx, cy, k = 1) =>
  tfAll(
    [P.line(cx, cy - 3.5 * k, cx, cy + 3.5 * k), P.poly([[cx - 3.5 * k, cy + 1 * k], [cx, cy - 1.25 * k], [cx + 3.5 * k, cy + 1 * k]]), P.line(cx - 1.5 * k, cy + 3.25 * k, cx + 1.5 * k, cy + 3.25 * k)],
    { r: 45, at: [cx, cy] },
  );
const PLANE_G = planeGlyph(18, 18, 0.95);

// ======================================================================
// 29. Public transit services
// ======================================================================
alias("metro-card", "transit-card", "contactless-fare");
alias("e-ticket", "mobile-ticket");
alias("transfer-station", "transit-transfer");

const bus = look("team-bus");
badge(bus, glyphOf("wheelchair", 0.36), { name: "accessible-transit", tags: tags("accessible transit", "无障碍公交", "wheelchair accessible bus", "low floor bus", "无障碍乘车") });
badge(bus, glyphOf("bicycle", 0.36), { name: "bike-on-transit", tags: tags("bike on transit", "自行车随车", "bikes allowed", "bike rack bus", "单车上车") });
badge(bus, MOON, { name: "night-service", tags: tags("night service", "夜间服务", "night bus", "late service", "夜间运营") });
badge(bus, BOLT, { name: "express-service", tags: tags("express service", "快线", "express bus", "limited stop", "直达快线") });
badge(bus, "alert", { name: "service-alert", tags: tags("service alert", "运营通知", "transit alert", "service notice", "运营公告") });
badge(bus, PAUSE, { name: "service-suspended", tags: tags("service suspended", "停运", "no service", "suspended line", "暂停运营") });
badge(bus, WAVES, { name: "real-time-arrival", tags: tags("real time arrival", "实时到站", "live arrival", "next bus", "实时公交") });
const card = look("metro-card");
badge(card, "plus", { name: "transit-card-top-up", tags: tags("transit card top up", "卡充值", "recharge card", "add value", "充值") });
badge(card, CAL, { name: "transit-pass", tags: tags("transit pass", "乘车月票", "monthly pass", "season pass", "月票") });
badge(look("ticket"), DOLLAR, { name: "fare", tags: tags("fare", "票价", "ticket price", "transit fare", "车费价格") });
badge(look("users"), [P.line(15.5, 21, 15.5, 19.5), P.line(18, 21, 18, 17.5), P.line(20.5, 21, 20.5, 15.5)], { name: "crowd-level", tags: tags("crowd level", "拥挤程度", "occupancy", "how busy", "满载率") });

// ---------- public-transport: bus and train fronts together ----------
{
  const busFront = [P.rect(2, 4, 9, 14, 2), P.line(3.5, 8, 9.5, 8), P.dot(4.5, 14.5, 0.35), P.dot(8.5, 14.5, 0.35), P.line(4, 18, 4, 20.5), P.line(9, 18, 9, 20.5)];
  const train = [P.rect(13, 4, 9, 14, 3), P.rect(14.75, 6.5, 5.5, 3, 0.75), P.dot(15.5, 14.5, 0.35), P.dot(19.5, 14.5, 0.35), P.line(15, 18, 14, 20.5), P.line(20, 18, 21, 20.5)];
  mk("public-transport", tags("public transport", "公共交通", "public transit", "mass transit", "公交出行"), [...busFront, ...train], {
    fill: (h) =>
      h.union(
        h.sub(h.rrect(0.75, 2.75, 11.5, 16.5, 3.25), h.band(busFront[1], 1.25), h.disc(4.5, 14.5, 0.8), h.disc(8.5, 14.5, 0.8)),
        h.sub(h.rrect(11.75, 2.75, 11.5, 16.5, 4.25), h.rrect(15.25, 7, 4.5, 2, 0.25), h.disc(15.5, 14.5, 0.8), h.disc(19.5, 14.5, 0.8)),
        bands(h, [busFront[4], busFront[5], train[4], train[5]], 2.5),
      ),
    sec: (h) => h.union(h.rrect(2, 4, 9, 14, 2), h.rrect(13, 4, 9, 14, 3)),
  });
}

// ---------- timetable: table rows with times ----------
{
  const sheet = P.rect(3, 3, 18, 18, 2.5);
  const head = P.line(3, 8, 21, 8);
  const col = P.line(9, 8, 9, 21);
  const rows = [P.line(11.5, 11.5, 18, 11.5), P.line(11.5, 14.75, 18, 14.75), P.line(11.5, 18, 16, 18)];
  const times = [P.dot(6, 11.5, 0.35), P.dot(6, 14.75, 0.35), P.dot(6, 18, 0.35)];
  mk("timetable", tags("timetable", "时刻表", "schedule", "departure times", "班次表"), [sheet, head, col, ...rows, ...times], {
    fill: (h) => h.sub(h.rrect(1.75, 1.75, 20.5, 20.5, 3.75), bands(h, [head, col, ...rows], 1.25), times.map((d) => h.disc(d.x, d.y, 0.8))),
    sec: (h) => h.rrect(3, 3, 18, 18, 2.5),
  });
}

// ---------- route-number: route sign with a line number ----------
{
  const sign = P.rect(3, 5, 18, 14, 7);
  const one = P.d("M8.5 9.5 10.5 8.5v7");
  const two = P.d("M13 9.75a2 2 0 0 1 3.75.5c0 1.75-3.75 3.5-3.75 5.25h4");
  mk("route-number", tags("route number", "线路编号", "line number", "bus number", "路线号"), [sign, one, two], {
    fill: (h) => h.sub(h.rrect(1.75, 3.75, 20.5, 16.5, 8.25), h.band(one, 1.75), h.band(two, 1.75)),
    sec: (h) => h.rrect(3, 5, 18, 14, 7),
  });
}

// ---------- ticket-validator: post-mounted card reader ----------
{
  const box = P.rect(6, 2.5, 12, 11, 2.5);
  const screen = P.rect(8.5, 5, 7, 3.5, 0.75);
  const waves = [P.d("M10.5 10.75a2 2 0 0 1 3 0")];
  const post = P.line(12, 13.5, 12, 21.5);
  const foot = P.line(9, 21.5, 15, 21.5);
  mk("ticket-validator", tags("ticket validator", "刷卡验票", "card reader", "validator", "验票机"), [box, screen, ...waves, post, foot], {
    fill: (h) => h.union(h.sub(h.rrect(4.75, 1.25, 14.5, 13.5, 3.75), h.rrect(9, 5.5, 6, 2.5, 0.25), bands(h, waves, 1.25)), bands(h, [post, foot], 2.5)),
    sec: (h) => h.rrect(6, 2.5, 12, 11, 2.5),
  });
}

// ======================================================================
// 30. Aircraft (side views face right)
// ======================================================================
alias("flight", "airliner", "jet");

const BODY = [[2.5, 6], [4.5, 6], [7.5, 10.25], [18.5, 10.25], [21.75, 12.5], [18.5, 14.75], [4.5, 14.75], [2.5, 12.75]];
function sidePlane(name, zh, extraTags, { body = BODY, windows = true, extra = [], solids = [] } = {}) {
  const outline = rp(body, 1);
  const wins = windows ? [P.line(9.5, 12.25, 16.5, 12.25)] : [];
  const wing = P.line(11.5, 12.75, 8.5, 19);
  return mk(name, tags(name, zh, ...extraTags), [outline, ...wins, wing, ...extra], {
    fill: (h) => h.union(h.sub(h.union(h.areaD(rpolyD(body, 1)), h.band(outline, 2.5)), bands(h, wins, 1.25), h.band(wing, 4.5)), h.band(wing, 2.5), extra.length ? bands(h, extra, 2.5) : null, solids.map((p) => h.area(p))),
    sec: (h) => h.areaD(rpolyD(body, 1)),
  });
}
const privateJet = sidePlane("private-jet", "私人飞机", ["business jet", "bizjet", "公务机"], {
  body: [[2.5, 7], [4, 7], [6.5, 10.75], [17.5, 10.75], [21.5, 12.75], [17.5, 14.5], [4.5, 14.5], [2.5, 12.75]],
  extra: [P.rect(5.5, 8, 4.5, 2, 1)],
});
sidePlane("propeller-plane", "螺旋桨飞机", ["prop plane", "light aircraft", "Cessna", "小飞机"], {
  body: [[2.5, 7], [4, 7], [6.5, 10.5], [17, 10.5], [20.5, 11.5], [20.5, 14], [17, 14.75], [4.5, 14.75], [2.5, 12.75]],
  windows: false,
  extra: [P.line(22, 8.5, 22, 17), P.line(13, 10.5, 16, 7.5), P.line(10, 7.5, 18, 7.5)],
});
sidePlane("cargo-plane", "货机", ["freighter", "air freighter", "cargo aircraft", "运输机"], {
  body: [[2.5, 4.5], [4.5, 4.5], [7, 8.5], [18, 8.5], [21.75, 12], [18, 15.5], [4.5, 15.5], [2.5, 13]],
  windows: false,
  extra: [P.line(14, 10.5, 14, 13.5)],
});
{
  const floats = [P.line(5, 20.5, 17, 20.5), P.line(7.5, 14.75, 7.5, 20.5), P.line(15, 14.75, 15, 20.5)];
  sidePlane("seaplane", "水上飞机", ["floatplane", "flying boat", "water plane", "水上飞行器"], {
    body: [[2.5, 4.5], [4, 4.5], [6.5, 8.5], [17, 8.5], [20.5, 9.5], [20.5, 12], [17, 13], [4.5, 13], [2.5, 11]],
    windows: false,
    extra: [P.line(22, 6.5, 22, 15), ...floats],
  });
}
lineDef("glider", "滑翔机", ["sailplane", "unpowered aircraft", "滑翔飞机"], [P.line(1.5, 9, 22.5, 9), P.line(12, 3.5, 12, 20.5), P.line(9, 19.5, 15, 19.5), P.dot(12, 6, 0.6)], (h) => h.rrect(1.5, 8, 21, 2, 0));

{
  const envelope = P.d("M12 2.5c-4.5 0-7.5 3.25-7.5 7 0 3 2.25 5 4 6.5h7c1.75-1.5 4-3.5 4-6.5 0-3.75-3-7-7.5-7Z");
  const gores = [P.d("M12 2.5c-2 1.5-2.75 4-2.75 7s.75 5 0 6.5"), P.d("M12 2.5c2 1.5 2.75 4 2.75 7s-.75 5 0 6.5")];
  const ropes = [P.line(8.5, 16, 9.5, 18.5), P.line(15.5, 16, 14.5, 18.5)];
  const basket = P.rect(9, 18.5, 6, 3, 0.75);
  mk("hot-air-balloon", tags("hot air balloon", "热气球", "balloon ride", "balloon flight", "气球"), [envelope, ...gores, ...ropes, basket], {
    fill: (h) => h.union(h.sub(h.union(h.area(envelope), h.band(envelope, 2.5)), bands(h, gores, 1.25)), bands(h, ropes, 2), h.rrect(7.75, 17.25, 8.5, 5.5, 1.5)),
    sec: (h) => h.area(envelope),
  });
}
{
  const hull = ell(11.5, 9.5, 9, 4.75);
  const fins = [P.poly([[3.5, 7], [1.75, 4], [4.5, 6]]), P.poly([[3.5, 12], [1.75, 15], [4.5, 13]])];
  const gondola = P.rect(9, 15.75, 5, 3, 1);
  const strut = P.line(11.5, 14.25, 11.5, 15.75);
  mk("airship", tags("airship", "飞艇", "blimp", "zeppelin", "软式飞艇"), [hull, ...fins, gondola, strut], {
    fill: (h) => h.union(h.union(h.area(hull), h.band(hull, 2.5)), bands(h, [...fins, strut], 2.5), h.rrect(7.75, 14.5, 7.5, 5.5, 2)),
    sec: (h) => h.area(hull),
  });
}
{
  const plane = privateJet;
  /** The jet's fill/duotone surface scaled, tilted by `deg` and lifted by `dy`. */
  const tilted = (h, item, deg, dy) => {
    const it = h.scaled(item, 0.85);
    it.rotate(deg, h.C);
    it.translate(h.pt(0, dy));
    return it;
  };
  const climb = tfAll(plane.stroke, { r: -22, s: 0.85, at: [12, 12], dy: -2 });
  const ground = P.line(2.5, 21.5, 21.5, 21.5);
  mk("takeoff", tags("takeoff", "起飞", "departure", "plane taking off", "离港"), [...climb, ground], {
    fill: (h) => h.union(tilted(h, plane.fill(h), -22, -2), h.band(ground, 2.5)),
    sec: (h) => tilted(h, plane.secondary(h), -22, -2),
  });
  const descend = tfAll(plane.stroke, { r: 18, s: 0.85, at: [12, 12], dy: -2.5 });
  mk("landing", tags("landing", "降落", "arrival", "plane landing", "到港"), [...descend, ground], {
    fill: (h) => h.union(tilted(h, plane.fill(h), 18, -2.5), h.band(ground, 2.5)),
    sec: (h) => tilted(h, plane.secondary(h), 18, -2.5),
  });
}
alias("takeoff", "departures", "flight-departure");
alias("landing", "arrivals", "flight-arrival");

// ---------- airplane-front: front view with wings and engines ----------
{
  const body = P.circle(12, 11, 3.5);
  const wings = [P.line(1.5, 12.5, 8.5, 11.5), P.line(15.5, 11.5, 22.5, 12.5)];
  const engines = [P.circle(5.5, 14.75, 1.75), P.circle(18.5, 14.75, 1.75)];
  const fin = P.line(12, 7.5, 12, 3);
  const gear = [P.line(12, 14.5, 12, 18.5)];
  mk("airplane-front", tags("airplane front", "飞机正面", "aircraft front view", "plane head on", "飞机正视"), [body, ...wings, ...engines, fin, ...gear], {
    fill: (h) => h.union(h.sub(h.disc(12, 11, 4.75), h.disc(12, 11, 1.25)), bands(h, [...wings, fin, ...gear], 2.5), h.disc(5.5, 14.75, 3), h.disc(18.5, 14.75, 3)),
    sec: (h) => h.disc(12, 11, 3.5),
  });
}
{
  const wing = rp([[2.5, 8], [21.5, 15.5], [21.5, 18.5], [6, 13.5]], 1);
  const engine = P.rect(10, 15, 6, 3, 1.5);
  const pylon = P.line(13, 12.5, 13, 15);
  mk("airplane-wing", tags("airplane wing", "机翼", "wing view", "aircraft wing", "机翼视角"), [wing, engine, pylon], {
    fill: (h) => h.union(h.union(h.area(wing), h.band(wing, 2.5)), h.rrect(8.75, 13.75, 8.5, 5.5, 2.75), h.band(pylon, 2.5)),
    sec: (h) => h.area(wing),
  });
}
{
  const glass = rp([[2.5, 4], [21.5, 4], [19.5, 11], [4.5, 11]], 1.25);
  const pillar = P.line(12, 4, 12, 11);
  const panel = P.line(2.5, 14, 21.5, 14);
  const yoke = [P.d("M8 19.5v-2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"), P.line(12, 16.5, 12, 14)];
  mk("cockpit", tags("cockpit", "驾驶舱", "flight deck", "pilot seat", "机舱驾驶"), [glass, pillar, panel, ...yoke], {
    fill: (h) => h.union(h.sub(h.union(h.area(glass), h.band(glass, 2.5)), h.band(pillar, 1.5)), bands(h, [panel, ...yoke], 2.5)),
    sec: (h) => h.area(glass),
  });
}
{
  const nacelle = P.circle(12, 12, 9.5);
  const hub = P.circle(12, 12, 2);
  const blades = [0, 60, 120, 180, 240, 300].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.line(12 + 2.5 * Math.cos(r), 12 + 2.5 * Math.sin(r), 12 + 7 * Math.cos(r + 0.3), 12 + 7 * Math.sin(r + 0.3));
  });
  mk("jet-engine", tags("jet engine", "喷气发动机", "turbofan", "aircraft engine", "航空发动机"), [nacelle, hub, ...blades], {
    fill: (h) => h.union(h.band(nacelle, 3), h.disc(12, 12, 2.75), bands(h, blades, 2)),
    sec: (h) => h.disc(12, 12, 9.5),
  });
}

// ======================================================================
// 31. Airport & terminal
// ======================================================================
alias("baggage-claim", "baggage-carousel");

// ---------- control tower and airport ----------
const TOWER = [rp([[6, 3], [18, 3], [16.5, 8.5], [7.5, 8.5]], 0.75), P.line(9, 8.5, 9.5, 21.5), P.line(15, 8.5, 14.5, 21.5), P.line(6.5, 21.5, 17.5, 21.5), P.line(9.5, 3, 9.5, 8.5), P.line(14.5, 3, 14.5, 8.5)];
const tower = mk("control-tower", tags("control tower", "塔台", "air traffic control", "ATC tower", "指挥塔"), TOWER, {
  fill: (h) => h.union(h.sub(h.union(h.area(TOWER[0]), h.band(TOWER[0], 2.5)), bands(h, TOWER.slice(4), 1.25)), bands(h, TOWER.slice(1, 4), 2.5)),
  sec: (h) => h.area(TOWER[0]),
});
badge(tower, PLANE_G, { name: "airport", tags: tags("airport", "机场", "aerodrome", "air terminal", "航空港") });
{
  const roof = P.d("M2 8.5c3.5-2 6.5-3 10-3s6.5 1 10 3");
  const body = P.rect(3, 8.5, 18, 12.5, 1);
  const band = P.line(3, 14, 21, 14);
  const mullions = [P.line(7.5, 8.5, 7.5, 21), P.line(12, 8.5, 12, 21), P.line(16.5, 8.5, 16.5, 21)];
  const base = {
    name: "terminal-base",
    tags: [],
    stroke: [roof, body, band, ...mullions],
    fill: (h) => h.union(h.band(roof, 2.5), h.sub(h.rrect(1.75, 7.25, 20.5, 15, 2), bands(h, [band, ...mullions], 1.25))),
    secondary: (h) => h.rrect(3, 8.5, 18, 12.5, 1),
  };
  badge(base, PLANE_G, { name: "airport-terminal", tags: tags("airport terminal", "航站楼", "terminal building", "concourse", "候机楼") });
}
{
  const edges = [P.line(4, 21.5, 9, 2.5), P.line(20, 21.5, 15, 2.5)];
  const center = [P.line(12, 4, 12, 6.5), P.line(12, 9.5, 12, 12.5)];
  const threshold = [P.line(7.5, 19, 7.25, 21), P.line(10, 19, 9.85, 21), P.line(14, 19, 14.15, 21), P.line(16.5, 19, 16.75, 21)];
  lineDef("runway", "跑道", ["airstrip", "landing strip", "runway markings", "飞机跑道"], [...edges, ...center, ...threshold], (h) => h.areaD("M4 21.5 9 2.5h6l5 19Z"));
}
{
  const frame = P.d("M4 21.5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16.5");
  const arrow = [P.line(7, 11, 13.5, 11), arrowHead(14, 11, "right", 2.25)];
  const base = {
    name: "gate-base",
    tags: [],
    stroke: [frame, ...arrow],
    fill: (h) => h.union(h.band(frame, 2.5), bands(h, arrow, 2.5)),
    secondary: (h) => h.areaD("M4 21.5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16.5Z"),
  };
  badge(base, PLANE_G, { name: "boarding-gate", tags: tags("boarding gate", "登机口", "gate", "departure gate", "闸口") });
}
{
  const counter = P.rect(2.5, 13, 13, 8.5, 1.5);
  const top = P.line(1.5, 13, 16.5, 13);
  const bag = [P.rect(17, 11, 5, 8.5, 1.25), P.d("M18.25 11V9.25h2.5V11"), P.line(18, 19.5, 18, 21), P.line(21, 19.5, 21, 21)];
  const head = P.circle(9, 6, 2.25);
  const shoulders = P.d("M5 13a4 4 0 0 1 8 0");
  mk("check-in-counter", tags("check in counter", "值机柜台", "check-in desk", "airline counter", "登机手续"), [counter, top, ...bag, head, shoulders], {
    fill: (h) => h.union(h.rrect(1.25, 13.75, 15.5, 9, 2.25), h.sub(h.rrect(15.75, 9.75, 7.5, 11, 2), h.rrect(18, 12, 3, 6.5, 0.5)), bands(h, bag.slice(1), 2.5), h.disc(9, 6, 2.75), h.band(shoulders, 2.5)),
    sec: (h) => h.rrect(2.5, 13, 13, 8.5, 1.5),
  });
}
{
  const arch = P.d("M4 21.5V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16.5");
  const shield = P.d("M12 7.5l4 1.5v3.25c0 2.6-1.75 4.4-4 5.25-2.25-.85-4-2.65-4-5.25V9Z");
  const check = P.poly([[10.25, 12.25], [11.5, 13.5], [13.75, 11]]);
  mk("airport-security", tags("airport security", "安检", "security check", "security screening", "安全检查"), [arch, shield, check], {
    fill: (h) => h.union(h.band(arch, 2.5), h.sub(h.union(h.area(shield), h.band(shield, 2.5)), h.band(check, 1.5))),
    sec: (h) => h.area(shield),
  });
}
{
  const belt = P.rect(2, 16.5, 20, 5, 2.5);
  const rollers = [P.dot(6.5, 19, 0.5), P.dot(12, 19, 0.5), P.dot(17.5, 19, 0.5)];
  const bag = [P.rect(7.5, 6, 9, 10.5, 1.75), P.d("M10 6V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2"), P.line(10.5, 9, 10.5, 13.5), P.line(13.5, 9, 13.5, 13.5)];
  mk("baggage-claim", tags("baggage claim", "行李提取", "luggage pickup", "baggage carousel", "取行李"), [belt, ...rollers, ...bag], {
    fill: (h) => h.union(h.sub(h.rrect(0.75, 15.25, 22.5, 7.5, 3.75), rollers.map((d) => h.disc(d.x, d.y, 1))), h.sub(h.rrect(6.25, 4.75, 11.5, 12.25, 2.75), bands(h, bag.slice(2), 1.25)), h.band(bag[1], 2.5)),
    sec: (h) => h.rrect(7.5, 6, 9, 10.5, 1.75),
  });
}
badge(look("sofa"), PLANE_G, { name: "airport-lounge", tags: tags("airport lounge", "贵宾休息室", "VIP lounge", "business lounge", "候机贵宾厅") });
badge(look("shopping-bag"), PLANE_G, { name: "duty-free", tags: tags("duty free", "免税店", "tax free shop", "airport shopping", "免税购物") });
badge(look("information-desk"), SWAP, { name: "transfer-desk", tags: tags("transfer desk", "中转柜台", "transit desk", "connections desk", "转机服务") });
badge(look("departure-board"), PLANE_G, { name: "flight-board", tags: tags("flight board", "航班信息屏", "flight information display", "FIDS", "航显") });
badge(look("parking"), PLANE_G, { name: "airport-parking", tags: tags("airport parking", "机场停车", "airport car park", "long stay parking", "机场停车场") });
badge(look("train"), PLANE_G, { name: "airport-train", tags: tags("airport train", "机场快线", "airport express", "airport rail link", "机场轨道") });
{
  const terminal = P.rect(2.5, 6, 6, 15.5, 1);
  const tube = P.rect(8.5, 10, 9.5, 4.5, 1);
  const ribs = [P.line(11.5, 10, 11.5, 14.5), P.line(14.5, 10, 14.5, 14.5)];
  const leg = P.line(15, 14.5, 15, 21.5);
  const door = P.d("M18 8.5h2.5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H18");
  mk("jet-bridge", tags("jet bridge", "廊桥", "jetway", "boarding bridge", "登机桥"), [terminal, tube, ...ribs, leg, door], {
    fill: (h) => h.union(h.rrect(1.25, 4.75, 8.5, 18, 2), h.sub(h.rrect(7.25, 8.75, 12, 7, 2), bands(h, ribs, 1.25)), bands(h, [leg, door], 2.5)),
    sec: (h) => h.rrect(8.5, 10, 9.5, 4.5, 1),
  });
}

// ======================================================================
// 32. Flight & boarding
// ======================================================================
alias("seat-map", "seat-selection");
alias("meal", "in-flight-meal");
alias("suitcase-home", "carry-on");
alias("boarding-pass", "flight-ticket");

const flight = look("flight");
badge(flight, CAL, { name: "flight-booking", tags: tags("flight booking", "预订航班", "book flight", "air booking", "订机票") });
badge(flight, "search", { name: "flight-search", tags: tags("flight search", "搜索航班", "find flights", "search flights", "查航班") });
badge(flight, INFO, { name: "flight-status", tags: tags("flight status", "航班状态", "flight info", "flight tracker", "航班动态") });
badge(flight, "clock", { name: "flight-delayed", tags: tags("flight delayed", "航班延误", "delayed flight", "delay", "晚点") });
badge(flight, "x", { name: "flight-cancelled", tags: tags("flight cancelled", "航班取消", "cancelled flight", "canceled", "取消航班") });
badge(flight, "check", { name: "flight-on-time", tags: tags("flight on time", "航班准点", "on schedule", "punctual", "准时") });
badge(flight, SWAP, { name: "flight-change", tags: tags("flight change", "改签", "rebook flight", "change flight", "更改航班") });
badge(flight, "star", { name: "frequent-flyer", tags: tags("frequent flyer", "常旅客", "miles", "loyalty program", "里程会员") });
badge(flight, WAVES, { name: "in-flight-wifi", tags: tags("in flight wifi", "机上 Wi-Fi", "onboard wifi", "inflight internet", "机上网络") });
badge(flight, [P.line(14.75, 18, 20.5, 18), P.poly([[18.5, 16], [20.5, 18], [18.5, 20]]), P.line(21.5, 15, 21.5, 21)], { name: "boarding", tags: tags("boarding", "登机", "board plane", "boarding now", "上飞机") });
badge(flight, [P.line(15, 15, 15, 21), P.line(16.5, 18, 21, 18), P.poly([[19, 16], [21, 18], [19, 20]])], { name: "deplaning", tags: tags("deplaning", "下机", "disembark", "leave plane", "下飞机") });

// ---------- boarding-pass ----------
{
  const pass = P.rect(2, 5, 20, 14, 2);
  const tear = [P.dot(15.5, 7.5, 0.3), P.dot(15.5, 10.5, 0.3), P.dot(15.5, 13.5, 0.3), P.dot(15.5, 16.5, 0.3)];
  const plane = planeGlyph(8.5, 12, 1.35);
  mk("boarding-pass", tags("boarding pass", "登机牌", "flight ticket", "airline ticket", "机票"), [pass, ...tear, ...plane], {
    fill: (h) => h.sub(h.rrect(0.75, 3.75, 22.5, 16.5, 3.25), tear.map((d) => h.disc(d.x, d.y, 0.8)), bands(h, plane, 1.75)),
    sec: (h) => h.rrect(2, 5, 20, 14, 2),
  });
}

// ---------- connecting-flight / layover ----------
{
  const arc = P.d("M3 18c2-6.5 5.5-9.5 9-9.5s7 3 9 9.5");
  const stops = [P.circle(3, 18, 1.5), P.circle(21, 18, 1.5), P.circle(12, 8.5, 2)];
  const keep = H.union(stops.map((s) => H.disc(s.cx, s.cy, s.r)));
  const shown = clipPrims([arc], keep);
  keep.remove();
  const apexPlane = planeGlyph(12, 8.5, 0.95);
  mk("connecting-flight", tags("connecting flight", "转机航班", "connection", "transfer flight", "中转航班"), [...clipPrims([arc], H.disc(12, 8.5, 4)), stops[0], stops[1], ...apexPlane], {
    fill: (h) => h.union(bands(h, [...clipPrims([arc], H.disc(12, 8.5, 4)), stops[0], stops[1]], 2.5), bands(h, apexPlane, 2.5)),
    sec: (h) => h.union(h.disc(3, 18, 1.5), h.disc(21, 18, 1.5)),
  });
  const clock = [P.circle(12, 9, 4.5), P.poly([[12, 6.75], [12, 9], [13.75, 10]])];
  const keep2 = H.union(H.disc(3, 18, 1.5), H.disc(21, 18, 1.5), H.disc(12, 9, 4.5));
  const arc2 = clipPrims([arc], keep2);
  keep2.remove();
  lineDef("layover", "经停", ["stopover", "transit stop", "connection wait", "中转停留"], [...arc2, stops[0], stops[1], ...clock], (h) => h.disc(12, 9, 4.5));
}

// ---------- seats and classes (front view airline seat) ----------
const SEAT = [P.rect(7, 3, 10, 13, 3), P.line(9.5, 5.5, 14.5, 5.5), P.rect(5, 15, 14, 3.5, 1.5), P.line(8, 18.5, 8, 21.5), P.line(16, 18.5, 16, 21.5)];
const seatFill = (h, s = 1, at = [12, 12]) => h.scaled(h.union(h.sub(h.rrect(5.75, 1.75, 12.5, 15.5, 4.25), h.band(SEAT[1], 1.25)), h.rrect(3.75, 13.75, 16.5, 6, 2.5), bands(h, SEAT.slice(3), 2.5)), s, h.pt(...at));
mk("economy-class", tags("economy class", "经济舱", "coach class", "economy seat", "经济座"), SEAT, { fill: (h) => seatFill(h), sec: (h) => h.rrect(7, 3, 10, 13, 3) });
badge({ name: "seat-base", tags: [], stroke: SEAT, fill: (h) => seatFill(h), secondary: (h) => h.rrect(7, 3, 10, 13, 3) }, "star", {
  name: "business-class",
  tags: tags("business class", "商务舱", "premium seat", "first class", "头等舱"),
});
{
  const big = tfAll(SEAT, { s: 0.75, at: [1.5, 21.5] });
  const small = tfAll(SEAT, { s: 0.55, at: [22.5, 21.5] });
  mk("cabin-class", tags("cabin class", "舱位", "seat class", "fare class", "舱等"), [...big, ...small], {
    fill: (h) => h.union(seatFill(h, 0.75, [1.5, 21.5]), seatFill(h, 0.55, [22.5, 21.5])),
    sec: (h) => h.union(h.scaled(h.rrect(7, 3, 10, 13, 3), 0.75, h.pt(1.5, 21.5)), h.scaled(h.rrect(7, 3, 10, 13, 3), 0.55, h.pt(22.5, 21.5))),
  });
}
{
  const seat = tfAll(SEAT, { s: 0.8, at: [22.5, 21.5] });
  const porthole = P.rect(2.5, 4, 6.5, 9, 3.25);
  mk("window-seat", tags("window seat", "靠窗座位", "seat by window", "window", "窗边座位"), [...seat, porthole], {
    fill: (h) => h.union(seatFill(h, 0.8, [22.5, 21.5]), h.sub(h.rrect(1.25, 2.75, 9, 11.5, 4.5), h.rrect(3.75, 5.25, 4, 6.5, 2))),
    sec: (h) => h.rrect(2.5, 4, 6.5, 9, 3.25),
  });
  const seatL = tfAll(SEAT, { s: 0.8, at: [1.5, 21.5] });
  const aisle = [P.line(19.5, 3, 19.5, 6), P.line(19.5, 9.5, 19.5, 12.5), P.line(19.5, 16, 19.5, 19)];
  mk("aisle-seat", tags("aisle seat", "过道座位", "seat by aisle", "aisle", "走廊座位"), [...seatL, ...aisle], {
    fill: (h) => h.union(seatFill(h, 0.8, [1.5, 21.5]), bands(h, aisle, 2.5)),
    sec: (h) => h.scaled(h.rrect(7, 3, 10, 13, 3), 0.8, h.pt(1.5, 21.5)),
  });
}

// ---------- checked-baggage: large suitcase with a tag ----------
{
  const bag = P.rect(4, 7, 13, 13.5, 2);
  const handle = P.d("M8 7V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V7");
  const ribs = [P.line(8, 10, 8, 17.5), P.line(13, 10, 13, 17.5)];
  const wheels = [P.dot(7, 21.5, 0.5), P.dot(14, 21.5, 0.5)];
  const tag = [P.line(17, 9, 19, 11), P.rect(18.25, 10.5, 3.5, 5, 1)];
  mk("checked-baggage", tags("checked baggage", "托运行李", "checked luggage", "hold luggage", "托运"), [bag, handle, ...ribs, ...wheels, ...tag], {
    fill: (h) => h.union(h.sub(h.rrect(2.75, 5.75, 15.5, 16, 3.25), bands(h, ribs, 1.25)), h.band(handle, 2.5), wheels.map((d) => h.disc(d.x, d.y, 1.25)), h.band(tag[0], 2), h.rrect(17, 9.25, 6, 7.5, 2)),
    sec: (h) => h.rrect(4, 7, 13, 13.5, 2),
  });
}

module.exports = { defs, aliases };
