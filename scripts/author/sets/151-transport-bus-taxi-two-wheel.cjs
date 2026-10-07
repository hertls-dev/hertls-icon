// Transportation, Maps & Travel — sections 05-08: bus & coach, taxi & ride hailing,
// motorcycles, bicycles (docs/library-transport-travel-icon.md).
// Side-view buses face right on the truck wheel baseline (r2 at y17.5). Ride-hailing states
// are the vehicle front + a canonical badge; shared mobility uses the "share" badge.
// Synonyms and look-alikes are aliases, never redrawn copies.
const { clipPrims } = require("../lib.cjs");
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 151 });
const { P, H, rpolyD, mk, add, alias, badge, look, bands, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const BOLT = (x, y, hgt = 6.5) => P.poly([[x + 1, y], [x - 1, y + hgt / 2], [x + 1.5, y + hgt / 2], [x - 0.5, y + hgt]]);
const PIN_GLYPH = [P.d("M18 21.5s-2.75-2.4-2.75-4.25a2.75 2.75 0 0 1 5.5 0c0 1.85-2.75 4.25-2.75 4.25Z")];

// ======================================================================
// 05. Bus & coach
// ======================================================================
alias("shuttle", "minibus");

const BUS_WHEELS = [[6.5, 17.5, 2], [17.5, 17.5, 2]];

/**
 * Side-view bus: closed body outline cut around the wheels, window rows knocked out of the
 * fill, optional knock seams (doors, bays) and extra prims (poles, glyphs).
 */
function busSide(name, zh, extraTags, o) {
  const { body, wheels = BUS_WHEELS, windows = [], pillars = [], knock = [], extra = [], extraKnock = [] } = o;
  const outline = rp(body, 1);
  const arches = H.union(wheels.map(([x, y, r]) => H.disc(x, y, r + 1)));
  const bodyStroke = clipPrims([outline], arches);
  arches.remove();
  const wheelPrims = wheels.map(([x, y, r]) => P.circle(x, y, r));
  const clearance = (h, grow) => wheels.map(([x, y, r]) => h.disc(x, y, r + grow));
  return add({
    name,
    tags: tags(name, zh, ...extraTags),
    stroke: [...bodyStroke, ...windows, ...pillars, ...knock, ...extraKnock, ...wheelPrims, ...extra],
    fill: (h) =>
      h.union(
        h.sub(
          h.union(h.areaD(rpolyD(body, 1)), h.band(P.poly(body, true), 2.5)),
          h.sub(h.union(windows.map((w) => h.rrect(w.x + 0.6, w.y + 0.6, w.w - 1.2, w.h - 1.2, 0.25))), bands(h, pillars, 1.25)),
          knock.length ? bands(h, knock, 1.25) : null,
          extraKnock.length ? bands(h, extraKnock, 1.5) : null,
          clearance(h, 1.15),
        ),
        clearance(h, 0.85),
        extra.length ? bands(h, extra, 2.5) : null,
      ),
    secondary: (h) => h.sub(h.areaD(rpolyD(body, 1)), clearance(h, 1)),
  });
}

const CITY_BODY = [[1.5, 17.5], [1.5, 6], [2.5, 5], [20.5, 5], [22, 6.5], [22, 17.5]];
const CITY_ROW = P.rect(3.5, 7.25, 17, 3.5, 0.75);
const CITY_PILLARS = [P.line(8.5, 7.25, 8.5, 10.75), P.line(13.5, 7.25, 13.5, 10.75)];

busSide("city-bus", "城市公交", ["transit bus", "public bus", "公交车", "巴士"], {
  body: CITY_BODY,
  windows: [CITY_ROW],
  pillars: CITY_PILLARS,
  knock: [P.line(11, 12.75, 11, 15.75)],
});
busSide("electric-bus", "电动公交", ["e-bus", "battery bus", "新能源公交"], {
  body: CITY_BODY,
  windows: [CITY_ROW],
  pillars: CITY_PILLARS,
  extraKnock: [BOLT(12, 11.75, 4.5)],
});
busSide("night-bus", "夜班公交", ["night service", "late bus", "夜间巴士"], {
  body: CITY_BODY,
  windows: [CITY_ROW],
  pillars: CITY_PILLARS,
  extraKnock: [P.d("M13 12.25a2.25 2.25 0 1 0 1.25 4 2.75 2.75 0 0 1-1.25-4Z")],
});
busSide("trolleybus", "无轨电车", ["trolley bus", "trackless trolley", "电车"], {
  body: CITY_BODY,
  windows: [CITY_ROW],
  pillars: CITY_PILLARS,
  knock: [P.line(11, 12.75, 11, 15.75)],
  extra: [P.line(4, 5, 8.5, 1.5), P.line(7, 5, 11.5, 1.5)],
});

busSide("double-decker-bus", "双层巴士", ["double decker", "two-storey bus", "观光巴士"], {
  body: [[1.5, 17.5], [1.5, 3.5], [2.5, 2.5], [20.5, 2.5], [22, 4], [22, 17.5]],
  windows: [P.rect(3.5, 4.5, 17, 3, 0.75), P.rect(3.5, 9.5, 17, 3, 0.75)],
  pillars: [P.line(9, 4.5, 9, 7.5), P.line(14.5, 4.5, 14.5, 7.5), P.line(9, 9.5, 9, 12.5), P.line(14.5, 9.5, 14.5, 12.5)],
});

busSide("articulated-bus", "铰接公交", ["bendy bus", "accordion bus", "BRT"], {
  body: [[1.5, 17.5], [1.5, 6], [2.5, 5], [21, 5], [22.5, 6.5], [22.5, 17.5]],
  wheels: [[5, 17.5, 1.75], [15.5, 17.5, 1.75], [20, 17.5, 1.5]],
  windows: [P.rect(3, 7.25, 6.5, 3.5, 0.75), P.rect(14.5, 7.25, 6.5, 3.5, 0.75)],
  pillars: [],
  knock: [P.line(10.75, 5, 10.75, 17.5), P.line(13.25, 5, 13.25, 17.5)],
  extraKnock: [P.poly([[10.75, 8], [13.25, 9.5], [10.75, 11], [13.25, 12.5], [10.75, 14]])],
});

busSide("coach-bus", "长途客车", ["coach", "intercity bus", "tour bus", "大巴", "旅游大巴"], {
  body: [[1.5, 17.5], [1.5, 5], [2.5, 4], [18.5, 4], [21.75, 8], [22, 9.25], [22, 17.5]],
  windows: [P.rect(3.5, 6, 15.5, 4.5, 0.75)],
  pillars: [P.line(8.5, 6, 8.5, 10.5), P.line(13.5, 6, 13.5, 10.5)],
  knock: [P.line(9.5, 13, 9.5, 15.75), P.line(14.25, 13, 14.25, 15.75)],
});

busSide("school-bus", "校车", ["student transport", "学生巴士", "黄色校车"], {
  body: [[1.5, 17.5], [1.5, 6], [2.5, 5], [16, 5], [17, 6], [17, 10.75], [20.75, 11.25], [22, 12.5], [22, 17.5]],
  windows: [P.rect(3.5, 7, 12, 3, 0.75)],
  pillars: [P.line(7.5, 7, 7.5, 10), P.line(11.5, 7, 11.5, 10)],
  knock: [P.line(3.5, 13, 14.5, 13)],
});

{
  const shuttle = look("shuttle");
  const plane = [P.line(15, 18, 21.25, 18), P.poly([[17.25, 15], [19.25, 18], [17.25, 21]]), P.poly([[15, 16.5], [15.75, 18], [15, 19.5]])];
  badge(shuttle, plane, { name: "airport-shuttle", tags: tags("airport shuttle", "机场大巴", "airport bus", "airport transfer bus", "机场巴士") });
}

// ---------- bus-stop: shelter with bench and a stop sign ----------
{
  const roof = P.line(2.5, 4.5, 15.5, 4.5);
  const posts = [P.line(4, 4.5, 4, 21), P.line(14, 4.5, 14, 21)];
  const bench = [P.line(6, 15, 12, 15), P.line(7, 15, 7, 18), P.line(11, 15, 11, 18)];
  const sign = P.circle(19.5, 6.5, 2.5);
  const pole = P.line(19.5, 9, 19.5, 21.5);
  mk("bus-stop", tags("bus stop", "公交站", "bus shelter", "transit stop", "候车亭"), [roof, ...posts, ...bench, sign, pole], {
    fill: (h) => h.union(bands(h, [roof, ...posts, ...bench, pole], 2.5), h.disc(19.5, 6.5, 3.75)),
    sec: (h) => h.union(h.rrect(4, 4.5, 10, 16.5, 0), h.disc(19.5, 6.5, 2.5)),
  });
}

// ---------- bus-station: canopy over a bus front ----------
{
  const canopy = P.poly([[2.5, 8], [12, 3.5], [21.5, 8]]);
  const posts = [P.line(4, 8, 4, 21.5), P.line(20, 8, 20, 21.5)];
  const bus = P.rect(7.5, 10, 9, 9, 2);
  const glass = P.rect(9.25, 11.75, 5.5, 2.75, 0.5);
  const lights = [P.dot(9.75, 16.75, 0.35), P.dot(14.25, 16.75, 0.35)];
  const legs = [P.line(9.5, 19, 9.5, 21), P.line(14.5, 19, 14.5, 21)];
  mk("bus-station", tags("bus station", "公交总站", "bus terminal", "coach station", "客运站"), [canopy, ...posts, bus, glass, ...lights, ...legs], {
    fill: (h) =>
      h.union(
        bands(h, [canopy, ...posts, ...legs], 2.5),
        h.sub(h.rrect(6.25, 8.75, 11.5, 11.5, 3.25), h.rrect(9.75, 12.25, 4.5, 1.75, 0.25), h.disc(9.75, 16.75, 0.8), h.disc(14.25, 16.75, 0.8)),
      ),
    sec: (h) => h.rrect(7.5, 10, 9, 9, 2),
  });
}

// ---------- bus-route: bus front with a route through stops ----------
{
  const bus = P.rect(2.5, 2.5, 7, 8, 2);
  const glass = P.line(4.5, 5.25, 7.5, 5.25);
  const leg1 = P.d("M6 10.5v6a2 2 0 0 0 2 2h3.25");
  const stop = P.circle(13, 18.5, 1.75);
  const leg2 = P.d("M14.75 18.5h2.75a2 2 0 0 0 2-2V8.25");
  const end = P.circle(19.5, 6, 2.25);
  mk("bus-route", tags("bus route", "公交线路", "bus line", "transit route", "线路"), [bus, glass, leg1, stop, leg2, end], {
    fill: (h) => h.union(h.sub(h.rrect(1.25, 1.25, 9.5, 10.5, 3.25), h.band(glass, 1.25)), bands(h, [leg1, leg2], 2.5), h.disc(13, 18.5, 3), h.disc(19.5, 6, 3.5)),
    sec: (h) => h.union(h.rrect(2.5, 2.5, 7, 8, 2), h.disc(13, 18.5, 1.75), h.disc(19.5, 6, 2.25)),
  });
}

const teamBus = look("team-bus");
badge(teamBus, "clock", { name: "bus-schedule", tags: tags("bus schedule", "公交时刻表", "bus timetable", "departure times", "发车时间") });
badge(teamBus, PIN_GLYPH, { name: "bus-arrival", tags: tags("bus arrival", "公交到站", "bus arriving", "real time bus", "到站提醒") });

// ---------- bus-ticket: ticket with a bus front and a perforation ----------
{
  const ticket = P.d("M2.5 7a1.5 1.5 0 0 1 1.5-1.5h16A1.5 1.5 0 0 1 21.5 7v2.5a2.5 2.5 0 0 0 0 5V17a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17v-2.5a2.5 2.5 0 0 0 0-5Z");
  const bus = P.rect(6.5, 8.5, 6, 7, 1.5);
  const glass = P.line(8, 10.75, 11, 10.75);
  const perf = [P.dot(16, 8.5, 0.3), P.dot(16, 12, 0.3), P.dot(16, 15.5, 0.3)];
  mk("bus-ticket", tags("bus ticket", "公交车票", "bus fare ticket", "coach ticket", "车票"), [ticket, bus, glass, ...perf], {
    fill: (h) =>
      h.sub(h.union(h.area(ticket), h.band(ticket, 2.5)), h.sub(h.rrect(5.25, 7.25, 8.5, 9.5, 2.75), h.rrect(7.25, 9.25, 4.5, 5.5, 0.75)), h.band(glass, 1.25), perf.map((p) => h.disc(p.x, p.y, 0.9))),
    sec: (h) => h.area(ticket),
  });
}

// ---------- bus-door: folding double door with windows and grab rails ----------
{
  const frame = P.rect(4, 2.5, 16, 19, 1.5);
  const split = P.line(12, 2.5, 12, 21.5);
  const glass = [P.rect(6.25, 4.5, 3.5, 10, 1), P.rect(14.25, 4.5, 3.5, 10, 1)];
  const rails = [];
  mk("bus-door", tags("bus door", "公交车门", "folding door", "vehicle door", "上下车门"), [frame, split, ...glass, ...rails], {
    fill: (h) => h.sub(h.rrect(2.75, 1.25, 18.5, 21.5, 2.75), h.band(split, 1.25), glass.map((g) => h.rrect(g.x + 0.5, g.y + 0.5, g.w - 1, g.h - 1, 0.5)), bands(h, rails, 1.25)),
    sec: (h) => h.rrect(4, 2.5, 16, 19, 1.5),
  });
}

badge(look("car-seat"), "heart", { name: "priority-seat", tags: tags("priority seat", "爱心座", "courtesy seat", "reserved seat", "老弱病残孕专座") });

// ======================================================================
// 06. Taxi & ride hailing
// ======================================================================
alias("ride-sharing", "carpool");
alias("limousine", "private-car-service");
alias("receipt", "ride-receipt");

const vehicle = look("vehicle");
badge(vehicle, "share", { name: "ride-sharing", tags: tags("ride sharing", "拼车", "shared ride", "carpool", "顺风车") });
badge(vehicle, "clock", { name: "ride-eta", tags: tags("ride eta", "预计到达", "arrival time", "eta", "到达时间") });
badge(vehicle, PIN_GLYPH, { name: "driver-arriving", tags: tags("driver arriving", "司机即将到达", "car arriving", "pickup soon", "车辆到达") });
badge(vehicle, "star", { name: "ride-rating", tags: tags("ride rating", "行程评价", "rate driver", "trip rating", "司机评分") });
badge(vehicle, "x", { name: "ride-cancel", tags: tags("ride cancel", "取消行程", "cancel trip", "cancel ride", "取消订单") });
badge(vehicle, [P.d("M20 15.75h-2.6a1.3 1.3 0 0 0 0 2.6h1.2a1.3 1.3 0 0 1 0 2.6H16"), P.line(18, 14.5, 18, 21.5)], { name: "ride-fare", tags: tags("ride fare", "车费", "trip fare", "fare estimate", "打车费用") });

// ---------- taxi-sign: lit roof lamp ----------
{
  const lamp = rp([[6, 14.5], [7.5, 9], [16.5, 9], [18, 14.5]], 1);
  const roof = P.d("M2.5 20.5q9.5-6 19 0");
  const band = P.line(8.5, 11.75, 15.5, 11.75);
  const rays = [P.line(12, 3, 12, 5.5), P.line(6.5, 4.5, 7.75, 6.5), P.line(17.5, 4.5, 16.25, 6.5)];
  mk("taxi-sign", tags("taxi sign", "出租车顶灯", "taxi light", "roof light", "空车灯"), [lamp, roof, band, ...rays], {
    fill: (h) => h.union(h.sub(h.union(h.area(lamp), h.band(lamp, 2.5)), h.band(band, 1.25)), h.band(roof, 2.5), bands(h, rays, 2.5)),
    sec: (h) => h.area(lamp),
  });
}

// ---------- taxi-stand: pole sign showing a taxi ----------
{
  const board = P.rect(3, 2, 18, 12, 2);
  const cabin = P.d("M8 9l.9-2.4a1.25 1.25 0 0 1 1.17-.85h3.86a1.25 1.25 0 0 1 1.17.85L16 9");
  const base = P.rect(6.5, 9, 11, 2.5, 1);
  const pole = P.line(12, 14, 12, 21.5);
  const foot = P.line(9, 21.5, 15, 21.5);
  mk("taxi-stand", tags("taxi stand", "出租车候客点", "taxi rank", "cab stand", "打车点"), [board, cabin, base, pole, foot], {
    fill: (h) => h.union(h.sub(h.rrect(1.75, 0.75, 20.5, 14.5, 3.25), h.band(cabin, 1.5), h.band(base, 1.5)), bands(h, [pole, foot], 2.5)),
    sec: (h) => h.rrect(3, 2, 18, 12, 2),
  });
}

// ---------- taxi-meter: meter box with display and flag lever ----------
{
  const box = P.rect(3, 8, 18, 12, 2);
  const display = P.rect(5.5, 10.5, 9, 4.5, 1);
  const buttons = [P.dot(17.75, 11.25, 0.4), P.dot(17.75, 14.75, 0.4)];
  const flag = P.d("M15.5 8V3.5h4");
  const slots = P.line(5.5, 17.5, 9.5, 17.5);
  mk("taxi-meter", tags("taxi meter", "计价器", "taximeter", "fare meter", "打表"), [box, display, ...buttons, flag, slots], {
    fill: (h) => h.union(h.sub(h.rrect(1.75, 6.75, 20.5, 14.5, 3.25), h.rrect(6, 11, 8, 3.5, 0.5), h.disc(17.75, 11.25, 0.9), h.disc(17.75, 14.75, 0.9), h.band(slots, 1.25)), h.band(flag, 2.5)),
    sec: (h) => h.rrect(5.5, 10.5, 9, 4.5, 1),
  });
}

// ---------- ride-hailing: phone with a car on screen ----------
{
  const phone = P.rect(6, 2, 12, 20, 2.5);
  const speaker = P.line(10.5, 4.75, 13.5, 4.75);
  const cabin = P.d("M8.75 12.5l.85-2.3a1.25 1.25 0 0 1 1.17-.82h2.46a1.25 1.25 0 0 1 1.17.82l.85 2.3");
  const base = P.rect(8, 12.5, 8, 3, 1);
  const wheels = [P.line(9.5, 15.5, 9.5, 17), P.line(14.5, 15.5, 14.5, 17)];
  mk("ride-hailing", tags("ride hailing", "网约车", "ride app", "book a ride", "打车软件"), [phone, speaker, cabin, base, ...wheels], {
    fill: (h) =>
      h.sub(
        h.rrect(4.75, 0.75, 14.5, 22.5, 3.75),
        h.band(speaker, 1.25),
        h.band(cabin, 1.5),
        h.band(base, 1.5),
        bands(h, wheels, 1.5),
      ),
    sec: (h) => h.rrect(6, 2, 12, 20, 2.5),
  });
}

// ---------- ride-request: figure hailing with a raised arm ----------
{
  const head = P.circle(8.5, 5.5, 2.25);
  const body = P.d("M4.5 21.5v-6a4 4 0 0 1 8 0v6");
  const arm = P.line(11.5, 12.75, 16, 6.5);
  const waves = [P.d("M18 3.5a3.5 3.5 0 0 1 2 2.5"), P.d("M17.75 8.5a2.5 2.5 0 0 0 1.5-1.25")];
  mk("ride-request", tags("ride request", "叫车", "hail a ride", "request car", "招手打车"), [head, body, arm, ...waves], {
    solid: [head],
    sep: [head],
  });
}

// ---------- people: driver, passenger, chauffeur ----------
const bust = (headX = 12) => ({
  head: P.circle(headX, 6, 3),
  shoulders: P.d(`M${headX - 7} 21.5v-1.25a7 7 0 0 1 14 0v1.25`),
});
{
  const { head } = bust();
  const shoulders = [P.d("M3.5 21.5v-1A7 7 0 0 1 7.25 14.3"), P.d("M20.5 21.5v-1a7 7 0 0 0-3.75-6.2")];
  const wheel = P.circle(12, 17, 4.5);
  const spoke = P.line(7.5, 17, 16.5, 17);
  const hub = P.dot(12, 17, 0.5);
  mk("driver", tags("driver", "司机", "car driver", "motorist", "驾驶员"), [head, ...shoulders, wheel, spoke, hub], {
    fill: (h) => h.union(h.area(head), bands(h, shoulders, 2.5), h.band(wheel, 2.5), h.band(spoke, 2.5), h.disc(12, 17, 1.25)),
    sec: (h) => h.union(h.area(head), h.disc(12, 17, 4.5)),
  });
}
{
  const { head, shoulders } = bust();
  const belt = P.line(8, 14.5, 16.5, 21.5);
  mk("passenger", tags("passenger", "乘客", "rider", "traveller", "乘车人"), [head, shoulders, belt], {
    fill: (h) => h.union(h.area(head), h.sub(h.areaD("M5 21.5v-1.25a7 7 0 0 1 14 0v1.25Z"), h.band(belt, 1.5))),
    sec: (h) => h.union(h.area(head), h.areaD("M5 21.5v-1.25a7 7 0 0 1 14 0v1.25Z")),
  });
}
{
  const head = P.circle(10, 6, 3);
  const shoulders = P.d("M3 21.5v-1.25a7 7 0 0 1 12.5-4.35");
  const base = {
    name: "chauffeur-base",
    tags: [],
    stroke: [head, shoulders],
    fill: (h) => h.union(h.area(head), h.areaD("M3 21.5v-1.25a7 7 0 0 1 12.5-4.35L17 21.5Z")),
    secondary: (h) => h.union(h.area(head), h.areaD("M3 21.5v-1.25a7 7 0 0 1 12.5-4.35L17 21.5Z")),
  };
  const key = [P.circle(16.75, 16.75, 1.75), P.line(18, 18, 21, 21), P.line(19.75, 19.75, 20.75, 18.75)];
  badge(base, key, { name: "chauffeur", tags: tags("chauffeur", "代驾", "designated driver", "private driver", "司机服务") });
}

// ---------- pickup / drop-off: map pin family ----------
{
  const pin = P.d("M12 21.5s-7-6.25-7-11.75a7 7 0 0 1 14 0C19 15.25 12 21.5 12 21.5Z");
  const head = P.circle(12, 7.75, 1.5);
  const shoulders = P.d("M9 13.25a3 3 0 0 1 6 0");
  mk("pickup-point", tags("pickup point", "上车点", "pick up location", "meeting point", "接驾点"), [pin, head, shoulders], {
    fill: (h) => h.sub(h.union(h.area(pin), h.band(pin, 2.5)), h.disc(12, 7.75, 2.25), h.band(shoulders, 1.5)),
    sec: (h) => h.area(pin),
  });
  const flag = P.d("M10.25 13.5V6h4.25l-1 1.6 1 1.6h-4.25");
  mk("drop-off-point", tags("drop off point", "下车点", "drop off location", "destination point", "送达点"), [pin, flag], {
    fill: (h) => h.sub(h.union(h.area(pin), h.band(pin, 2.5)), h.band(flag, 1.5)),
    sec: (h) => h.area(pin),
  });
}

// ======================================================================
// 07. Motorcycles
// ======================================================================
alias("race-bike", "sport-bike");
alias("race-helmet", "motorcycle-helmet");
alias("motocross", "dirt-bike");

/** Two-wheeler with ring wheels; body parts are kept clear of the wheels in the fill. */
function twoWheeler(name, zh, extraTags, { wheels, parts, solids = [], knock = [], sec }) {
  const rings = wheels.map(([x, y, r]) => P.circle(x, y, r));
  return add({
    name,
    tags: tags(name, zh, ...extraTags),
    stroke: [...rings, ...parts, ...knock],
    fill: (h) =>
      h.union(
        rings.map((w) => h.band(w, 2.5)),
        h.sub(
          h.union(bands(h, parts, 2.5), solids.map((p) => h.area(p))),
          wheels.map(([x, y, r]) => h.sub(h.disc(x, y, r + 1.75), bands(h, parts.filter((p) => p.touchesWheel), 2.5))),
          knock.length ? bands(h, knock, 1.25) : null,
        ),
        wheels.map(([x, y]) => h.disc(x, y, 0.9)),
      ),
    secondary: sec ?? ((h) => h.union(wheels.map(([x, y, r]) => h.disc(x, y, r)))),
  });
}
const touching = (p) => Object.assign(p, { touchesWheel: true });

// ---------- motor-scooter: step-through body, front shield, small wheels ----------
{
  const rear = rp([[2.5, 15.5], [3.5, 12], [11, 12], [12.5, 15.5]], 1);
  const seat = P.rect(4, 9.75, 7, 2.25, 1.1);
  const floor = P.line(12.5, 15.5, 14.5, 15.5);
  const shield = P.d("M14.5 15.5 17 7.5");
  const bar = P.line(15.5, 6.75, 19, 6.75);
  const fork = touching(P.line(17, 7.5, 19, 17.5));
  twoWheeler("motor-scooter", "踏板摩托", ["scooter", "vespa", "moped", "小绵羊", "踏板车"], {
    wheels: [[5, 18, 2.5], [19, 18, 2.5]],
    parts: [rear, seat, floor, shield, bar, fork],
    solids: [rear, seat],
    sec: (h) => h.union(h.area(rear), h.area(seat)),
  });
}
alias("motor-scooter", "moped");

const MOTO = {
  wheels: [[5, 16.5, 3], [19, 16.5, 3]],
  frame: touching(P.poly([[5, 16.5], [9, 11.5], [15.75, 11.5]])),
  tank: P.d("M10.5 11.5l1.25-2.25h3.5l1 2.25"),
  engine: P.rect(10, 13.75, 4.5, 3.25, 1),
  fork: touching(P.line(19, 16.5, 16, 8.5)),
  bar: P.line(15.5, 8.25, 18, 7.5),
};
const MOTO_PARTS = [MOTO.frame, MOTO.tank, MOTO.engine, MOTO.fork, MOTO.bar];

twoWheeler("electric-motorcycle", "电动摩托", ["e-motorcycle", "electric motorbike", "电摩"], {
  wheels: MOTO.wheels,
  parts: [...MOTO_PARTS, BOLT(5, 3)],
});

twoWheeler("motorcycle-taxi", "摩的", ["moto taxi", "bike taxi", "boda boda", "摩托出租"], {
  wheels: MOTO.wheels,
  parts: [...MOTO_PARTS, P.circle(7.5, 7.25, 1.75), P.circle(12, 5.25, 1.75)],
});

twoWheeler("touring-motorcycle", "旅行摩托", ["touring bike", "tourer", "adventure motorcycle", "长途摩托"], {
  wheels: MOTO.wheels,
  parts: [...MOTO_PARTS, P.line(16.5, 7.25, 15.25, 3.5), P.rect(1.75, 7, 5, 4, 1)],
});

twoWheeler("cruiser-motorcycle", "巡航摩托", ["cruiser", "chopper", "harley", "太子车"], {
  wheels: [[5, 16.5, 3], [19.5, 16.5, 3]],
  parts: [
    touching(P.poly([[5, 16.5], [8.5, 12.5], [11, 12.5]])),
    P.d("M11 12.5l1.5-2h3l1 1.5"),
    P.rect(9.5, 14, 5, 3, 1),
    touching(P.line(19.5, 16.5, 15, 6)),
    P.poly([[13.25, 3.5], [15, 6], [17, 4.5]]),
  ],
});

{
  const bike = [[11, 17.5, 2.5], [19.5, 17.5, 2.5]];
  twoWheeler("sidecar", "边车", ["sidecar motorcycle", "motorcycle with sidecar", "三轮摩托", "挎斗"], {
    wheels: [...bike, [5.5, 18.5, 2]],
    parts: [
      touching(P.poly([[11, 17.5], [13, 13.5], [17.25, 13.5]])),
      touching(P.line(19.5, 17.5, 17.5, 10.5)),
      P.line(16.75, 10.25, 19, 9.5),
      rp([[1.5, 11], [10, 11], [9.25, 15.5], [3, 15.5]], 1.5),
      P.line(3.5, 11, 4.5, 8.5),
    ],
  });
}

{
  const scooterRear = rp([[2.5, 15.5], [3.5, 12], [11, 12], [12.5, 15.5]], 1);
  const box = P.rect(2.5, 3.5, 7, 6, 1);
  const tape = P.line(6, 3.5, 6, 9.5);
  twoWheeler("motorcycle-delivery", "摩托配送", ["delivery scooter", "courier motorbike", "外卖摩托", "配送摩托"], {
    wheels: [[5, 18, 2.5], [19, 18, 2.5]],
    parts: [scooterRear, box, P.line(12.5, 15.5, 14.5, 15.5), P.d("M14.5 15.5 17 7.5"), P.line(15.5, 6.75, 19, 6.75), touching(P.line(17, 7.5, 19, 17.5))],
    solids: [scooterRear],
    knock: [tape],
  });
}

// ---------- handlebar: front view with grips, mirrors and stem ----------
{
  const bar = P.d("M2.5 12c3.5 0 4.5-2 9.5-2s6 2 9.5 2");
  const grips = [P.line(2.5, 12, 5, 12), P.line(19, 12, 21.5, 12)];
  const mirrors = [P.line(6.5, 10.75, 5.5, 6.5), P.circle(5, 4.5, 2), P.line(17.5, 10.75, 18.5, 6.5), P.circle(19, 4.5, 2)];
  const stem = P.line(12, 10, 12, 20.5);
  const clamp = P.rect(9.5, 13, 5, 3, 1);
  mk("handlebar", tags("handlebar", "摩托车把手", "handlebars", "bike bars", "车把"), [bar, ...grips, ...mirrors, stem, clamp], {
    fill: (h) => h.union(h.band(bar, 2.5), bands(h, grips, 3.5), bands(h, mirrors, 2.5), h.disc(5, 4.5, 2), h.disc(19, 4.5, 2), h.band(stem, 2.5), h.rrect(8.25, 11.75, 7.5, 5.5, 2.25)),
    sec: (h) => h.union(h.disc(5, 4.5, 2), h.disc(19, 4.5, 2), h.rrect(9.5, 13, 5, 3, 1)),
  });
}

// ---------- motorcycle-license: card with a motorcycle and text lines ----------
{
  const card = P.rect(2, 4.5, 20, 15, 2);
  const moto = [P.circle(6.25, 14.5, 1.75), P.circle(11.75, 14.5, 1.75), P.poly([[6.25, 14.5], [8, 11.5], [10.25, 11.5], [11.75, 14.5]])];
  const text = [P.line(15, 9.5, 19, 9.5), P.line(15, 13, 18, 13)];
  mk("motorcycle-license", tags("motorcycle license", "摩托驾照", "motorbike licence", "class m license", "摩托车驾驶证"), [card, ...moto, ...text], {
    fill: (h) => h.sub(h.rrect(0.75, 3.25, 22.5, 17.5, 3.25), bands(h, [...moto, ...text], 1.5)),
    sec: (h) => h.rrect(2, 4.5, 20, 15, 2),
  });
}

// ======================================================================
// 08. Bicycles (bicycle family: W wheels r3.75 at y16.5, fill = 2.75 bands)
// ======================================================================
alias("e-bike", "electric-bike");

function bike(name, zh, extraTags, prims, secWheels) {
  return add({
    name,
    tags: tags(name, zh, ...extraTags),
    stroke: prims,
    fill: (h) => bands(h, prims, 2.75),
    secondary: (h) => h.union(secWheels.map(([x, y, r]) => h.disc(x, y, r))),
  });
}
const W = [[5.5, 16.5, 3.75], [18.5, 16.5, 3.75]];
const ring = ([x, y, r]) => P.circle(x, y, r);
const SADDLE = [P.line(9.5, 10, 8.75, 7.75), P.line(7.25, 7.75, 10.25, 7.75)];

bike("city-bike", "城市自行车", ["city bicycle", "step-through", "commuter bike", "淑女车", "通勤车"], [
  ...W.map(ring),
  P.line(5.5, 16.5, 11.5, 16.5),
  P.line(11.5, 16.5, 9.5, 10),
  P.d("M11.5 16.5c2.5 0 1.75-6.5 3.5-6.5"),
  P.line(15, 10, 18.5, 16.5),
  P.line(15, 10, 14.5, 7),
  P.line(13.25, 7, 15.75, 7),
  P.rect(17.5, 9, 4, 3, 0.75),
  ...SADDLE,
], W);

bike("cargo-bike", "载货自行车", ["bakfiets", "box bike", "freight bicycle", "货运单车"], [
  ring([4.5, 16.5, 3]),
  ring([19.5, 18, 2.25]),
  P.poly([[4.5, 16.5], [8.5, 16.5], [7.5, 11], [4.5, 16.5]]),
  P.line(8.5, 16.5, 17.5, 17.5),
  P.line(7.5, 11, 6.75, 8.75),
  P.line(5.25, 8.75, 8.25, 8.75),
  P.line(10.5, 15.5, 10.5, 7),
  P.line(9.25, 7, 11.75, 7),
  P.rect(12, 9.75, 7, 5.5, 1),
], [[4.5, 16.5, 3], [19.5, 18, 2.25]]);

bike("tandem-bicycle", "双人自行车", ["tandem", "bicycle built for two", "双人单车"], [
  ring([4.5, 16.5, 3]),
  ring([19.5, 16.5, 3]),
  P.poly([[4.5, 16.5], [7, 10.5], [16.5, 10.5], [19.5, 16.5]]),
  P.line(7, 10.5, 9.5, 16.5),
  P.line(9.5, 16.5, 12, 10.5),
  P.line(12, 10.5, 14.25, 16.5),
  P.line(9.5, 16.5, 14.25, 16.5),
  P.line(7, 10.5, 6.5, 8.25), P.line(5, 8.25, 8, 8.25),
  P.line(12, 10.5, 11.5, 8.25), P.line(10, 8.25, 13, 8.25),
  P.line(16.5, 10.5, 16, 7.5), P.line(15, 7.5, 17.5, 7.5),
], [[4.5, 16.5, 3], [19.5, 16.5, 3]]);

bike("kids-bike", "儿童自行车", ["children's bike", "training wheels", "balance bike", "童车"], [
  ring([9, 15.5, 3]),
  ring([18.5, 15.5, 3]),
  ring([3.75, 19.5, 1.5]),
  P.line(5, 18.5, 9, 15.5),
  P.poly([[9, 15.5], [11.25, 11.5], [15.5, 11.5], [13.25, 15.5], [9, 15.5]]),
  P.line(15.5, 11.5, 18.5, 15.5),
  P.line(11.25, 11.5, 10.75, 9.5), P.line(9.5, 9.5, 12, 9.5),
  P.line(15.5, 11.5, 15, 8.5), P.line(13.75, 8.5, 16.75, 8.5),
], [[9, 15.5, 3], [18.5, 15.5, 3], [3.75, 19.5, 1.5]]);

bike("tricycle", "三轮车", ["trike", "three wheeler", "adult tricycle", "三轮自行车"], [
  ring([4.5, 18, 2.5]),
  ring([10, 18, 2.5]),
  ring([18.5, 16.5, 4]),
  P.line(4.5, 18, 10, 18),
  P.poly([[10, 18], [11.5, 11], [15, 11], [18.5, 16.5]]),
  P.line(11.5, 11, 11, 8.75), P.line(9.5, 8.75, 12.5, 8.75),
  P.line(15, 11, 14.5, 7.5), P.line(13.25, 7.5, 16, 7.5),
  P.rect(2.5, 11, 7, 4, 1),
], [[4.5, 18, 2.5], [10, 18, 2.5], [18.5, 16.5, 4]]);

// ---------- bike-lane: converging lane edges with a bicycle ----------
{
  const edges = [P.line(2.5, 21.5, 7, 2.5), P.line(21.5, 21.5, 17, 2.5)];
  const dashes = [P.line(12, 3, 12, 5), P.line(12, 7.5, 12, 9.5)];
  const mini = [P.circle(8.75, 17, 2.25), P.circle(15.25, 17, 2.25), P.poly([[8.75, 17], [10.75, 13.75], [13.5, 13.75], [15.25, 17]]), P.line(10.75, 13.75, 10.25, 12.5)];
  mk("bike-lane", tags("bike lane", "自行车道", "cycle lane", "bicycle path", "非机动车道"), [...edges, ...dashes, ...mini], {
    fill: (h) => bands(h, [...edges, ...dashes, ...mini], 2.75),
    sec: (h) => h.areaD("M2.5 21.5 7 2.5h10l4.5 19Z"),
  });
}

// ---------- bike-parking: bicycle parked inside one inverted-U rack ----------
{
  const wheels = [P.circle(8.25, 18, 2.75), P.circle(15.75, 18, 2.75)];
  const frame = [P.poly([[8.25, 18], [10.5, 14], [14, 14], [12, 18], [8.25, 18]]), P.line(14, 14, 15.75, 18), P.line(10.5, 14, 10, 12.5), P.line(9, 12.5, 11.25, 12.5), P.line(14, 14, 13.5, 12), P.line(12.5, 12, 15, 12)];
  const keep = H.union(H.disc(8.25, 18, 4.25), H.disc(15.75, 18, 4.25));
  const rack = clipPrims([P.d("M4 21.5V10a8 8 0 0 1 16 0v11.5")], keep);
  keep.remove();
  mk("bike-parking", tags("bike parking", "自行车停放", "bicycle rack", "bike stand", "单车停放点"), [...rack, ...wheels, ...frame], {
    fill: (h) => bands(h, [...rack, ...wheels, ...frame], 2.75),
    sec: (h) => h.areaD("M4 21.5V10a8 8 0 0 1 16 0v11.5Z"),
  });
}

badge(look("bicycle"), "share", { name: "bike-share", tags: tags("bike share", "共享单车", "bike sharing", "shared bicycle", "公共自行车") });

// ---------- bike-lock: U-lock with crossbar and keyhole ----------
{
  const shackle = P.d("M7 6.5v7a5 5 0 0 0 10 0v-7");
  const bar = P.rect(4.5, 3, 15, 4, 1.75);
  const hole = P.dot(12, 5, 0.4);
  mk("bike-lock", tags("bike lock", "车锁", "u-lock", "d-lock", "自行车锁"), [shackle, bar, hole], {
    fill: (h) => h.union(h.band(shackle, 2.75), h.sub(h.rrect(3.25, 1.75, 17.5, 6.5, 3), h.disc(12, 5, 0.9))),
    sec: (h) => h.rrect(4.5, 3, 15, 4, 1.75),
  });
}

// ---------- bike-bell: dome bell on a handlebar clamp, ringing ----------
{
  const dome = P.d("M6.5 14a5.5 6.5 0 0 1 11 0");
  const rim = P.line(5, 14, 19, 14);
  const stem = P.line(12, 14, 12, 16.25);
  const bar = P.circle(12, 18.75, 2.5);
  const lever = P.poly([[15.5, 15.75], [19.5, 17.75]]);
  const rings = [P.d("M4.25 5.5a6 6 0 0 0-1.5 3.75"), P.d("M19.75 5.5a6 6 0 0 1 1.5 3.75")];
  mk("bike-bell", tags("bike bell", "车铃", "bicycle bell", "ring bell", "单车铃"), [dome, rim, stem, bar, lever, ...rings], {
    fill: (h) => h.union(h.areaD("M6.5 14a5.5 6.5 0 0 1 11 0Z"), bands(h, [dome, rim, stem, lever, ...rings], 2.5), h.band(bar, 2.5)),
    sec: (h) => h.areaD("M6.5 14a5.5 6.5 0 0 1 11 0Z"),
  });
}

// ---------- bike-light: front lamp with beam rays ----------
{
  const lamp = P.rect(3, 8.5, 10, 7, 2.5);
  const lens = P.line(10.5, 10, 10.5, 14);
  const strap = P.d("M6 15.5v2.5a1.5 1.5 0 0 0 1.5 1.5h1A1.5 1.5 0 0 0 10 18v-2.5");
  const rays = [P.line(15.5, 12, 21.5, 12), P.line(15.5, 8.75, 20.5, 6.25), P.line(15.5, 15.25, 20.5, 17.75)];
  mk("bike-light", tags("bike light", "车灯", "bicycle light", "headlight", "前灯"), [lamp, lens, strap, ...rays], {
    fill: (h) => h.union(h.sub(h.rrect(1.75, 7.25, 12.5, 9.5, 3.75), h.band(lens, 1.25)), h.band(strap, 2.5), bands(h, rays, 2.5)),
    sec: (h) => h.rrect(3, 8.5, 10, 7, 2.5),
  });
}

module.exports = { defs, aliases };
