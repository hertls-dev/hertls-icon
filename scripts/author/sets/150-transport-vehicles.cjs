// Transportation, Maps & Travel — sections 01-04: overview, passenger cars, EV charging,
// trucks and freight vehicles (docs/library-transport-travel-icon.md).
// Side-view vehicles face right and share one wheel baseline: cars r2.25 at y16.5 (like
// sports-car), trucks r2 at y17.5 (like truck). Synonyms and look-alikes are aliases.
const { clipPrims } = require("../lib.cjs");
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 150 });
const { P, H, rpolyD, mk, add, alias, badge, withGlyph, look, bands, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const bolt = (pts) => P.poly(pts);

/**
 * Side-view vehicle. `body` is the closed outline (arches are cut around the wheels), `cabin`
 * the greenhouse polygon whose glass is knocked out of the fill, `lines` the beltline/pillars.
 */
function side(name, zh, extraTags, o) {
  const { body, r = 1, wheels, cabin, lines = [], knock = [], extra = [], extraFill } = o;
  const outline = rp(body, r);
  const arches = H.union(wheels.map(([x, y, wr]) => H.disc(x, y, wr + 1)));
  const bodyStroke = clipPrims([outline], arches);
  arches.remove();
  const wheelPrims = wheels.map(([x, y, wr]) => P.circle(x, y, wr));
  const clearance = (h, grow) => wheels.map(([x, y, wr]) => h.disc(x, y, wr + grow));
  return add({
    name,
    tags: tags(name, zh, ...extraTags),
    stroke: [...bodyStroke, ...lines, ...knock, ...wheelPrims, ...extra],
    fill: (h) => {
      const solid = h.union(h.areaD(rpolyD(body, r)), h.band(P.poly(body, true), 2.5));
      const glass = cabin ? h.sub(h.area(P.poly(cabin, true)), h.band(P.poly(body, true), 2.5), bands(h, lines, 2.5)) : null;
      return h.union(
        h.sub(solid, glass, knock.length ? bands(h, knock, 1.25) : null, clearance(h, 1.15)),
        clearance(h, 0.85),
        extra.length ? bands(h, extra, 2.5) : null,
        extraFill ? extraFill(h) : null,
      );
    },
    secondary: (h) => h.sub(h.areaD(rpolyD(body, r)), clearance(h, 1)),
  });
}

const CAR = [[7, 16.5, 2.25], [17, 16.5, 2.25]];
const TRUCK = [[6.5, 17.5, 2], [17.5, 17.5, 2]];

// ======================================================================
// 01. Transportation overview
// ======================================================================
alias("vehicle", "car", "car-front");
alias("team-bus", "bus");
alias("flight", "airplane");
alias("walking", "pedestrian");
alias("business-trip", "travel");

// ---------- metro: train front inside a tunnel portal ----------
{
  const portal = P.d("M2.5 21.5V12a9.5 9.5 0 0 1 19 0v9.5");
  const car = P.rect(7.5, 8.5, 9, 10.5, 2.5);
  const glass = P.rect(9.5, 10.5, 5, 3, 0.75);
  const lights = [P.dot(10, 16.25, 0.4), P.dot(14, 16.25, 0.4)];
  const legs = [P.line(9.5, 19, 8.5, 21.5), P.line(14.5, 19, 15.5, 21.5)];
  mk("metro", tags("metro", "地铁", "subway", "underground", "地下铁"), [portal, car, glass, ...lights, ...legs], {
    fill: (h) =>
      h.union(
        h.band(portal, 2.5),
        h.sub(h.rrect(6.25, 7.25, 11.5, 13, 3.25), h.rrect(9.75, 10.75, 4.5, 2.5, 0.5), h.disc(10, 16.25, 0.8), h.disc(14, 16.25, 0.8)),
        bands(h, legs, 2.5),
      ),
    sec: (h) => h.sub(h.areaD("M2.5 21.5V12a9.5 9.5 0 0 1 19 0v9.5Z"), h.rrect(6.5, 7.5, 11, 12.5, 3)),
  });
}
alias("metro", "subway");

// ---------- tram: front view with pantograph and overhead wire ----------
{
  const wire = P.line(3, 2.5, 21, 2.5);
  const pantograph = P.poly([[12, 7], [10, 4.75], [12, 2.5], [14, 4.75], [12, 7]], true);
  const body = P.rect(5.5, 7, 13, 12.5, 2.5);
  const glass = P.rect(7.5, 9, 9, 4, 1);
  const lights = [P.dot(8.75, 16.5, 0.4), P.dot(15.25, 16.5, 0.4)];
  const legs = [P.line(8, 19.5, 7, 21.5), P.line(16, 19.5, 17, 21.5)];
  mk("tram", tags("tram", "有轨电车", "streetcar", "trolley", "电车"), [wire, pantograph, body, glass, ...lights, ...legs], {
    fill: (h) =>
      h.union(
        h.band(wire, 2.5),
        h.band(pantograph, 2.5),
        h.sub(h.rrect(4.25, 5.75, 15.5, 15, 3.25), h.rrect(7.75, 9.25, 8.5, 3.5, 0.75), h.disc(8.75, 16.5, 0.8), h.disc(15.25, 16.5, 0.8)),
        bands(h, legs, 2.5),
      ),
    sec: (h) => h.rrect(5.5, 7, 13, 12.5, 2.5),
  });
}

// ---------- motorcycle: side view, upright standard bike ----------
{
  const wheels = [P.circle(5, 16.5, 3), P.circle(19, 16.5, 3)];
  const frame = P.poly([[5, 16.5], [9, 11.5], [15.75, 11.5]]);
  const tank = P.d("M10.5 11.5l1.25-2.25h3.5l1 2.25");
  const engine = P.rect(10, 13.75, 4.5, 3.25, 1);
  const fork = P.line(19, 16.5, 16, 8.5);
  const bar = P.line(15.5, 8.25, 18, 7.5);
  mk("motorcycle", tags("motorcycle", "摩托车", "motorbike", "机车"), [...wheels, frame, tank, engine, fork, bar], {
    fill: (h) =>
      h.union(
        h.band(wheels[0], 2.5),
        h.band(wheels[1], 2.5),
        h.sub(
          h.union(h.band(frame, 2.5), h.areaD("M9.75 12.75 11 8h5.25l1.5 4.75Z"), h.rrect(8.75, 12.5, 7, 5.75, 2.25), h.band(fork, 2.5), h.band(bar, 2.5)),
          h.sub(h.disc(5, 16.5, 4.75), h.band(frame, 2.5)),
          h.sub(h.disc(19, 16.5, 4.75), h.band(fork, 2.5)),
        ),
        h.disc(5, 16.5, 0.9),
        h.disc(19, 16.5, 0.9),
      ),
    sec: (h) => h.union(h.disc(5, 16.5, 3), h.disc(19, 16.5, 3)),
  });
}
alias("motorcycle", "motorbike");

// ---------- helicopter: side view, cabin bubble, tail boom, skids ----------
{
  const rotor = P.line(2.5, 4, 17.5, 4);
  const mast = P.line(10, 4, 10, 7);
  const cabin = P.d("M3.5 12a5 5 0 0 1 5-5h4a4.5 4.5 0 0 1 4.5 4.5V13a3 3 0 0 1-3 3H7.5a4 4 0 0 1-4-4Z");
  const glass = P.d("M3.75 11.5H9V7.25");
  const boom = P.line(17, 11, 21, 10);
  const fin = P.line(21.25, 7.5, 21.25, 12.5);
  const skids = [P.line(3.5, 19.5, 15.5, 19.5), P.line(7, 16, 7, 19.5), P.line(13, 16, 13, 19.5)];
  mk("helicopter", tags("helicopter", "直升机", "chopper", "rotorcraft"), [rotor, mast, cabin, glass, boom, fin, ...skids], {
    fill: (h) =>
      h.union(
        h.sub(h.union(h.area(cabin), h.band(cabin, 2.5)), h.band(glass, 1.25)),
        bands(h, [rotor, mast, boom, fin, ...skids], 2.5),
      ),
    sec: (h) => h.area(cabin),
  });
}

// ---------- ship: hull, bridge at the stern, funnel ----------
{
  const hull = rp([[2, 13.5], [22, 13.5], [19.5, 19.5], [4.5, 19.5]], 1);
  const bridge = P.d("M5.5 13.5V9a1 1 0 0 1 1-1H12a1 1 0 0 1 1 1v4.5");
  const funnel = P.d("M8 8V4.5h3V8");
  const portholes = [P.dot(10, 16.5, 0.4), P.dot(14, 16.5, 0.4), P.dot(18, 16.5, 0.4)];
  mk("ship", tags("ship", "轮船", "vessel", "steamship", "船舶"), [hull, bridge, funnel, ...portholes], {
    fill: (h) =>
      h.union(
        h.sub(h.union(h.area(hull), h.band(hull, 2.5)), h.disc(10, 16.5, 0.85), h.disc(14, 16.5, 0.85), h.disc(18, 16.5, 0.85)),
        h.union(h.rrect(4.25, 6.75, 10, 7.5, 2), h.band(funnel, 2.5)),
      ),
    sec: (h) => h.area(hull),
  });
}

// ---------- ferry: long two-deck superstructure with a window row ----------
{
  const hull = rp([[2, 14], [22, 14], [20, 19.5], [4, 19.5]], 1);
  const deck = P.d("M4 14v-3.5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1V14");
  const bridge = P.d("M8.5 9.5V6.5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v3");
  const windows = [P.line(6.5, 11.75, 8, 11.75), P.line(11.25, 11.75, 12.75, 11.75), P.line(16, 11.75, 17.5, 11.75)];
  mk("ferry", tags("ferry", "渡轮", "ferry boat", "passenger ship", "客轮"), [hull, deck, bridge, ...windows], {
    fill: (h) =>
      h.union(
        h.union(h.area(hull), h.band(hull, 2.5)),
        h.sub(h.union(h.rrect(2.75, 8.25, 18.5, 6.5, 2), h.rrect(7.25, 4.25, 9.5, 5.5, 2)), bands(h, windows, 1.25)),
      ),
    sec: (h) => h.area(hull),
  });
}

// ---------- taxi: front-view car with a roof sign ----------
{
  const cabin = P.d("M5 12.5l1.6-4.6A2 2 0 0 1 8.5 6.5h7a2 2 0 0 1 1.9 1.4L19 12.5");
  const base = P.rect(3, 12.5, 18, 6, 2);
  const sign = P.rect(9.5, 2.5, 5, 2, 0.75);
  const lights = [P.dot(7, 15.5, 0.5), P.dot(17, 15.5, 0.5)];
  const wheels = [P.line(6, 18.5, 6, 21), P.line(18, 18.5, 18, 21)];
  mk("taxi", tags("taxi", "出租车", "cab", "taxicab", "的士"), [cabin, base, sign, ...lights, ...wheels], {
    fill: (h) =>
      h.union(
        h.areaD("M3.9 13.1l2-5.8A2.75 2.75 0 0 1 8.5 5.75h7a2.75 2.75 0 0 1 2.6 1.55l2 5.8Z"),
        h.sub(h.rrect(2.25, 11.75, 19.5, 7.5, 2.75), h.disc(7, 15.5, 1.4), h.disc(17, 15.5, 1.4)),
        h.rrect(8.5, 1.5, 7, 3.5, 1.5),
        bands(h, wheels, 3),
      ),
    sec: (h) => h.union(h.areaD("M5 12.5l1.6-4.6A2 2 0 0 1 8.5 6.5h7a2 2 0 0 1 1.9 1.4L19 12.5Z"), h.rrect(3, 12.5, 18, 6, 2)),
  });
}

// ======================================================================
// 02. Passenger cars (side views face right)
// ======================================================================
alias("racing-wheel", "steering-wheel");
alias("sports-car", "coupe");
alias("rally-car", "hatchback");

const SEDAN = {
  body: [[2, 16.5], [2, 12.75], [3, 11.5], [7, 11], [9.25, 7], [14.75, 7], [17.75, 11], [21, 11.75], [22, 13], [22, 16.5]],
  cabin: [[7, 11], [9.25, 7], [14.75, 7], [17.75, 11]],
};
side("sedan", "轿车", ["saloon", "car side", "三厢车"], {
  body: SEDAN.body,
  wheels: CAR,
  cabin: SEDAN.cabin,
  lines: [P.line(7, 11, 17.75, 11), P.line(12, 7, 12, 11)],
});
alias("sedan", "car-side");

side("compact-car", "小型车", ["city car", "small car", "mini car", "微型车"], {
  body: [[4.5, 16.5], [4.5, 10.5], [6.75, 6.5], [13.25, 6.5], [16, 10.75], [18.75, 11.5], [19.5, 12.75], [19.5, 16.5]],
  wheels: [[8, 16.5, 2.25], [16, 16.5, 2.25]],
  cabin: [[4.5, 10.75], [6.75, 6.5], [13.25, 6.5], [16, 10.75]],
  lines: [P.line(4.5, 10.75, 16, 10.75), P.line(10.75, 6.5, 10.75, 10.75)],
});

side("station-wagon", "旅行车", ["estate car", "wagon", "shooting brake"], {
  body: [[2, 16.5], [2, 9.25], [3, 8.25], [14.5, 8.25], [17.5, 11.25], [21, 12], [22, 13.25], [22, 16.5]],
  wheels: CAR,
  cabin: [[2, 11.25], [2, 8.25], [14.5, 8.25], [17.5, 11.25]],
  lines: [P.line(2, 11.25, 17.5, 11.25), P.line(8.5, 8.25, 8.5, 11.25)],
});

side("suv", "SUV", ["sport utility vehicle", "crossover", "运动型多用途车"], {
  body: [[2, 15.75], [2, 6.75], [3, 5.5], [14.5, 5.5], [17.5, 9.75], [21, 10.5], [22, 11.75], [22, 15.75]],
  wheels: [[7, 16, 2.5], [17, 16, 2.5]],
  cabin: [[2, 10], [2, 5.5], [14.5, 5.5], [17.5, 10]],
  lines: [P.line(2, 10, 17.5, 10), P.line(7, 5.5, 7, 10), P.line(11.5, 5.5, 11.5, 10)],
});

side("minivan", "MPV", ["mpv", "people carrier", "van", "商务车", "保姆车"], {
  body: [[2, 16.5], [2, 6.5], [3, 5.25], [12.5, 5.25], [19.5, 10.25], [21.25, 11], [22, 12.25], [22, 16.5]],
  wheels: CAR,
  cabin: [[2, 10.25], [2, 5.25], [12.5, 5.25], [19.5, 10.25]],
  lines: [P.line(2, 10.25, 19.5, 10.25), P.line(6.5, 5.25, 6.5, 10.25), P.line(11, 5.25, 11, 10.25)],
  knock: [P.line(11, 12.5, 11, 15)],
});

side("limousine", "豪华轿车", ["limo", "stretch limousine", "加长轿车"], {
  body: [[1.5, 16.5], [1.5, 12.75], [2.5, 11.5], [5, 11], [6.75, 7.5], [17, 7.5], [19.25, 11], [21.5, 11.75], [22.5, 13], [22.5, 16.5]],
  wheels: [[5.5, 16.5, 2.25], [18.5, 16.5, 2.25]],
  cabin: [[5, 11], [6.75, 7.5], [17, 7.5], [19.25, 11]],
  lines: [P.line(5, 11, 19.25, 11), P.line(10.25, 7.5, 10.25, 11), P.line(13.75, 7.5, 13.75, 11)],
});

side("convertible", "敞篷车", ["cabriolet", "roadster", "open top", "跑车"], {
  body: [[2, 16.5], [2, 12.75], [3, 11.5], [21, 11.75], [22, 13], [22, 16.5]],
  wheels: CAR,
  lines: [],
  extra: [P.line(15.5, 11.5, 13.5, 7.5), P.line(9.5, 11.5, 9, 8.5), rp([[3.25, 11.5], [4.25, 9.75], [7, 9.75], [7.75, 11.5]], 0.75)],
});

side("off-road-vehicle", "越野车", ["4x4", "jeep", "all terrain", "四驱车"], {
  body: [[4.5, 14.5], [4.5, 6.75], [5.5, 5.5], [13.5, 5.5], [15, 9.25], [20.5, 9.75], [21.5, 10.75], [21.5, 14.5]],
  wheels: [[8.5, 16, 2.75], [17.5, 16, 2.75]],
  cabin: [[4.5, 9.25], [4.5, 5.5], [13.5, 5.5], [15, 9.25]],
  lines: [P.line(4.5, 9.25, 15, 9.25), P.line(9.25, 5.5, 9.25, 9.25)],
  extra: [P.rect(1.75, 7.5, 2.75, 6, 1.25)],
});

side("pickup-truck", "皮卡", ["pickup", "ute", "light truck", "皮卡车"], {
  body: [[2, 16.5], [2, 10.5], [10.5, 10.5], [10.5, 6.5], [11.5, 5.5], [15, 5.5], [17.75, 10], [21, 10.75], [22, 12], [22, 16.5]],
  wheels: CAR,
  cabin: [[10.5, 10], [10.5, 5.5], [15, 5.5], [17.75, 10]],
  lines: [P.line(10.5, 10, 17.75, 10)],
  knock: [P.line(4, 12.75, 8.5, 12.75)],
});

// ---------- car-rear: rear view, taillight bars and plate ----------
{
  const cabin = P.d("M5 11l1.6-4.6A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.4L19 11");
  const base = P.rect(3, 11, 18, 6.5, 2);
  const tail = [P.line(5.5, 13.75, 7.5, 13.75), P.line(16.5, 13.75, 18.5, 13.75)];
  const plate = P.rect(10, 13.5, 4, 2, 0.5);
  const wheels = [P.line(6, 17.5, 6, 20), P.line(18, 17.5, 18, 20)];
  mk("car-rear", tags("car rear", "车尾", "car back", "rear view", "尾灯"), [cabin, base, ...tail, plate, ...wheels], {
    fill: (h) =>
      h.union(
        h.areaD("M3.9 11.6l2-5.8A2.75 2.75 0 0 1 8.5 4.25h7a2.75 2.75 0 0 1 2.6 1.55l2 5.8Z"),
        h.sub(h.rrect(2.25, 10.25, 19.5, 8, 2.75), bands(h, tail, 1.5), h.rrect(9.5, 13, 5, 3, 0.75)),
        bands(h, wheels, 3),
      ),
    sec: (h) => h.union(h.areaD("M5 11l1.6-4.6A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.4L19 11Z"), h.rrect(3, 11, 18, 6.5, 2)),
  });
}

// ---------- car-door: side door with window and handle ----------
{
  const door = P.d("M4.5 5.5a1 1 0 0 1 1-1h7.6a2 2 0 0 1 1.45.62l4.9 5.15a2 2 0 0 1 .55 1.38V19.5a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1Z");
  const glass = rp([[7, 7], [12.5, 7], [16, 10.75], [7, 10.75]], 0.75);
  const handle = P.line(13.5, 14.5, 16, 14.5);
  mk("car-door", tags("car door", "车门", "vehicle door"), [door, glass, handle], {
    fill: (h) => h.sub(h.union(h.area(door), h.band(door, 2.5)), h.sub(h.area(glass), h.band(glass, 1.25)), h.band(handle, 1.5)),
    sec: (h) => h.area(door),
  });
}

// ---------- car-trunk: side view hatchback with the tailgate raised ----------
{
  const wheels = [[8.5, 16.5, 2.25], [17, 16.5, 2.25]];
  const body = P.d("M5 11.25V15.5a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1v-2.5a1 1 0 0 0-.8-1L18.5 11.5 15.25 7.1a1 1 0 0 0-.8-.35H8");
  const gate = P.line(8, 6.75, 5.25, 3);
  const arches = H.union(wheels.map(([x, y, r]) => H.disc(x, y, r + 1)));
  const bodyStroke = clipPrims([body], arches);
  arches.remove();
  const belt = P.line(8, 11.25, 18.5, 11.5);
  mk("car-trunk", tags("car trunk", "后备箱", "boot", "tailgate", "尾门"), [...bodyStroke, gate, belt, ...wheels.map(([x, y, r]) => P.circle(x, y, r))], {
    fill: (h) =>
      h.union(
        h.sub(
          h.union(h.areaD("M5 11.25V15.5a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1v-2.5a1 1 0 0 0-.8-1L18.5 11.5 15.25 7.1a1 1 0 0 0-.8-.35H8V11.25Z"), h.band(body, 2.5)),
          h.disc(8.5, 16.5, 3.4),
          h.disc(17, 16.5, 3.4),
          h.sub(h.areaD("M8 11.25V6.75h6.45l3.05 4.25Z"), h.band(body, 2.5), h.band(belt, 2.5)),
        ),
        h.disc(8.5, 16.5, 3.1),
        h.disc(17, 16.5, 3.1),
        h.band(gate, 2.5),
      ),
    sec: (h) => h.sub(h.areaD("M5 11.25V15.5a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1v-2.5a1 1 0 0 0-.8-1L18.5 11.5 15.25 7.1a1 1 0 0 0-.8-.35H8V11.25Z"), h.disc(8.5, 16.5, 3.25), h.disc(17, 16.5, 3.25)),
  });
}

// ---------- car-key: remote fob with a key blade ----------
{
  const fob = P.rect(2.5, 6.5, 10, 11, 3.5);
  const buttons = [P.dot(7.5, 9.75, 0.6), P.dot(7.5, 14.25, 0.6)];
  const blade = P.d("M12.5 10.5h7.25l1.75 1.5-1.75 1.5H18l-1 1-1-1h-3.5");
  mk("car-key", tags("car key", "车钥匙", "key fob", "remote key", "遥控钥匙"), [fob, ...buttons, blade], {
    fill: (h) => h.union(h.sub(h.rrect(1.25, 5.25, 12.5, 13.5, 4.75), h.disc(7.5, 9.75, 1.25), h.disc(7.5, 14.25, 1.25)), h.band(blade, 2.5)),
    sec: (h) => h.rrect(2.5, 6.5, 10, 11, 3.5),
  });
}

// ---------- car-seat: side view bucket seat with headrest ----------
{
  const head = P.rect(6.5, 2.5, 4.5, 3, 1.25);
  const back = rp([[6, 7.5], [11, 7.5], [10, 15.5], [6, 15.5]], 1.25);
  const cushion = P.rect(6, 15.5, 12.5, 3.5, 1.5);
  const rail = P.line(7.5, 21.5, 17, 21.5);
  mk("car-seat", tags("car seat", "汽车座椅", "vehicle seat", "driver seat", "座椅"), [head, back, cushion, rail], {
    fill: (h) =>
      h.union(
        h.rrect(5.25, 1.25, 7, 5.5, 2.5),
        h.sub(h.union(h.area(back), h.band(back, 2.5), h.rrect(4.75, 14.25, 15, 6, 2.75)), h.band(P.line(5.5, 15.5, 10.5, 15.5), 1.25)),
        h.band(rail, 2.5),
      ),
    sec: (h) => h.union(h.area(back), h.rrect(6, 15.5, 12.5, 3.5, 1.5)),
  });
}

// ---------- license-plate: wide plate, two screws, characters ----------
{
  const plate = P.rect(2, 6.5, 20, 11, 2);
  const screws = [P.dot(5.25, 9.25, 0.4), P.dot(18.75, 9.25, 0.4)];
  const chars = [P.line(6.5, 13.5, 10.5, 13.5), P.line(13.5, 13.5, 17.5, 13.5), P.dot(12, 13.5, 0.4)];
  mk("license-plate", tags("license plate", "车牌", "number plate", "registration plate", "号牌"), [plate, ...screws, ...chars], {
    fill: (h) => h.sub(h.rrect(0.75, 5.25, 22.5, 13.5, 3.25), h.disc(5.25, 9.25, 0.9), h.disc(18.75, 9.25, 0.9), bands(h, chars, 1.5)),
    sec: (h) => h.rrect(2, 6.5, 20, 11, 2),
  });
}

// ---------- sunroof: top view car with an open roof panel ----------
{
  const body = P.rect(6, 2, 12, 20, 4.5);
  const windshield = P.d("M7.75 8.5q4.25-1.75 8.5 0");
  const rear = P.d("M7.75 17.75q4.25 1.5 8.5 0");
  const roof = P.rect(9.5, 10.5, 5, 4.5, 1);
  mk("sunroof", tags("sunroof", "天窗", "moonroof", "panoramic roof", "全景天窗"), [body, windshield, rear, roof], {
    fill: (h) => h.sub(h.rrect(4.75, 0.75, 14.5, 22.5, 5.75), h.band(windshield, 1.25), h.band(rear, 1.25), h.rrect(10, 11, 4, 3.5, 0.5)),
    sec: (h) => h.rrect(6, 2, 12, 20, 4.5),
  });
}

// ======================================================================
// 03. Electric vehicles & charging
// ======================================================================
alias("industrial-charger", "charging-station");
alias("charging-station-home", "home-charger");

const vehicle = look("vehicle");
badge(vehicle, [bolt([[19, 14.75], [16, 18.25], [20, 18.25], [17, 21.5]])], {
  name: "electric-car",
  tags: tags("electric car", "电动汽车", "ev", "electric vehicle", "新能源车"),
});
badge(vehicle, [P.d("M15.25 21.25c0-3.75 2.25-6 6.25-6.25-.25 3.75-2.5 6-6.25 6.25Z"), P.line(15.25, 21.25, 18.25, 18.25)], {
  name: "hybrid-car",
  tags: tags("hybrid car", "混合动力车", "hybrid", "phev", "油电混动"),
});

// ---------- charging-port: Type 2 socket face ----------
{
  const face = P.d("M7.34 5h9.32A8 8 0 1 1 7.34 5Z");
  const pins = [P.dot(9.5, 9, 0.6), P.dot(14.5, 9, 0.6), P.dot(12, 12.5, 0.6), P.dot(9, 15.75, 0.6), P.dot(15, 15.75, 0.6)];
  mk("charging-port", tags("charging port", "充电口", "charge port", "ev socket", "充电插座"), [face, ...pins], {
    fill: (h) => h.sub(h.union(h.area(face), h.band(face, 2.5)), pins.map((p) => h.disc(p.x, p.y, 1.15))),
    sec: (h) => h.area(face),
  });
}

// ---------- ev-plug: Type 2 connector face (charging-port family) with its cable ----------
{
  const face = P.d("M5.9 3.5h7.2A6.5 6.5 0 1 1 5.9 3.5Z");
  const pins = [P.dot(7.5, 6.75, 0.5), P.dot(11.5, 6.75, 0.5), P.dot(9.5, 9.5, 0.5), P.dot(7.25, 12.25, 0.5), P.dot(11.75, 12.25, 0.5)];
  const cable = P.d("M14 14.5l2.25 2.25a3 3 0 0 0 2.12.88h.38a2.75 2.75 0 0 1 2.75 2.75v1.12");
  mk("ev-plug", tags("ev plug", "充电枪", "charging gun", "charging connector", "充电插头"), [face, ...pins, cable], {
    fill: (h) =>
      h.union(
        h.sub(h.union(h.area(face), h.band(face, 2.5)), pins.map((p) => h.disc(p.x, p.y, 1.05))),
        h.band(cable, 2.5),
      ),
    sec: (h) => h.area(face),
  });
}

// ---------- charging-cable: connector head and coiled lead with a plug ----------
{
  const head = P.rect(13.5, 5, 7.5, 6, 2);
  const pins = [P.line(15.75, 2.5, 15.75, 5), P.line(18.75, 2.5, 18.75, 5)];
  const lead = P.d("M17.25 11v1.5a3 3 0 0 1-3 3h-5a3 3 0 0 0-3 3v.5");
  const plug = P.rect(3.5, 19, 6, 2.5, 1);
  mk("charging-cable", tags("charging cable", "充电线", "ev cable", "charge cable", "充电电缆"), [head, ...pins, lead, plug], {
    fill: (h) =>
      h.union(
        h.rrect(12.25, 3.75, 10, 8.5, 3.25),
        bands(h, pins, 2.5),
        h.band(lead, 2.5),
        h.rrect(2.25, 17.75, 8.5, 5, 2.25),
      ),
    sec: (h) => h.rrect(13.5, 5, 7.5, 6, 2),
  });
}

// ---------- car-charging: charger post connected to a compact car ----------
{
  const post = P.rect(2.5, 4.5, 4.5, 16.5, 1.25);
  const postBolt = bolt([[5.25, 8], [4, 10.25], [5.5, 10.25], [4.25, 12.5]]);
  const lead = P.d("M7 7.5h1.5a1.5 1.5 0 0 1 1.5 1.5v2");
  const wheels = [[12.25, 17.5, 2], [19, 17.5, 2]];
  const bodyPts = [[9.5, 17.5], [9.5, 12.5], [11.25, 9.5], [16.25, 9.5], [18.25, 12.25], [21, 13], [21.5, 14], [21.5, 17.5]];
  const outline = rp(bodyPts, 1);
  const arches = H.union(wheels.map(([x, y, r]) => H.disc(x, y, r + 1)));
  const bodyStroke = clipPrims([outline], arches);
  arches.remove();
  const glass = P.line(11, 12.5, 18.25, 12.5);
  mk("car-charging", tags("car charging", "汽车充电", "ev charging", "charging car", "正在充电"), [post, postBolt, lead, ...bodyStroke, glass, ...wheels.map(([x, y, r]) => P.circle(x, y, r))], {
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.25, 3.25, 7, 19, 2.5), h.band(postBolt, 1.25)),
        h.band(lead, 2.5),
        h.sub(h.union(h.areaD(rpolyD(bodyPts, 1)), h.band(P.poly(bodyPts, true), 2.5)), h.band(glass, 1.25), wheels.map(([x, y, r]) => h.disc(x, y, r + 1.15))),
        wheels.map(([x, y, r]) => h.disc(x, y, r + 0.85)),
      ),
    sec: (h) => h.union(h.rrect(2.5, 4.5, 4.5, 16.5, 1.25), h.sub(h.areaD(rpolyD(bodyPts, 1)), wheels.map(([x, y, r]) => h.disc(x, y, r + 1)))),
  });
}

// ---------- fast-charging: bolt with speed lines ----------
{
  const shape = rp([[16, 2.5], [9, 12.5], [13.5, 12.5], [11.5, 21.5], [19.5, 10.5], [15, 10.5]], 0.75);
  const speed = [P.line(2.5, 8.5, 6.5, 8.5), P.line(2.5, 13, 5.5, 13), P.line(4.5, 17.5, 7.5, 17.5)];
  mk("fast-charging", tags("fast charging", "快充", "rapid charging", "dc fast charge", "超充"), [shape, ...speed], {
    solid: [shape],
    sec: (h) => h.area(shape),
  });
}

// ---------- charging-location: map pin with a bolt ----------
{
  const pin = P.d("M12 21.5s-7-6.25-7-11.75a7 7 0 0 1 14 0C19 15.25 12 21.5 12 21.5Z");
  const mark = bolt([[13, 6.25], [10.5, 10], [13.5, 10], [11, 13.75]]);
  mk("charging-location", tags("charging location", "充电站位置", "charger map", "find charger", "附近充电"), [pin, mark], {
    fill: (h) => h.sub(h.union(h.area(pin), h.band(pin, 2.5)), h.band(mark, 1.5)),
    sec: (h) => h.area(pin),
  });
}

// ---------- charging status: the charging-station family + canonical badges ----------
const station = look("industrial-charger");
badge(station, "clock", { name: "charging-time", tags: tags("charging time", "充电时长", "charge duration", "剩余充电时间") });
badge(station, "check", { name: "charging-complete", tags: tags("charging complete", "充电完成", "fully charged", "charged") });
badge(station, "alert", { name: "charging-error", tags: tags("charging error", "充电故障", "charging fault", "charger error") });

// ---------- ev-battery: traction pack with terminals and a bolt ----------
{
  const pack = P.rect(2.5, 7.5, 19, 12, 2.5);
  const posts = [P.line(6, 5, 9, 5), P.line(15, 5, 18, 5)];
  const mark = bolt([[13, 9.75], [10.5, 13.5], [13.5, 13.5], [11, 17.25]]);
  mk("ev-battery", tags("ev battery", "动力电池", "battery pack", "traction battery", "电池包"), [pack, ...posts, mark], {
    fill: (h) => h.union(h.sub(h.rrect(1.25, 6.25, 21.5, 14.5, 3.75), h.band(mark, 1.5)), bands(h, posts, 2.5)),
    sec: (h) => h.rrect(2.5, 7.5, 19, 12, 2.5),
  });
}

// ---------- driving-range: span arrow over a battery ----------
{
  const span = [P.line(3, 5.5, 21, 5.5), P.poly([[5.25, 3.25], [3, 5.5], [5.25, 7.75]]), P.poly([[18.75, 3.25], [21, 5.5], [18.75, 7.75]])];
  const cell = P.rect(3, 11, 15.5, 9, 2);
  const nub = P.line(21, 14, 21, 17);
  const level = P.line(6.5, 15.5, 12, 15.5);
  mk("driving-range", tags("driving range", "续航里程", "ev range", "range estimate", "续航"), [...span, cell, nub, level], {
    fill: (h) => h.union(bands(h, span, 2.5), h.sub(h.rrect(1.75, 9.75, 18, 11.5, 3.25), h.band(level, 1.5)), h.band(nub, 2.5)),
    sec: (h) => h.rrect(3, 11, 15.5, 9, 2),
  });
}

// ---------- battery-swap: two batteries exchanged ----------
{
  const top = P.rect(2.5, 3, 11, 6.5, 1.75);
  const topNub = P.line(15.75, 5.25, 15.75, 7.25);
  const bottom = P.rect(8.5, 14.5, 11, 6.5, 1.75);
  const bottomNub = P.line(21.75, 16.75, 21.75, 18.75);
  const down = [P.line(19, 3.5, 19, 10.5), P.poly([[17, 8.5], [19, 10.5], [21, 8.5]])];
  const up = [P.line(5, 20.5, 5, 13.5), P.poly([[3, 15.5], [5, 13.5], [7, 15.5]])];
  mk("battery-swap", tags("battery swap", "换电", "battery exchange", "swap station", "换电站"), [top, topNub, bottom, bottomNub, ...down, ...up], {
    fill: (h) => h.union(h.rrect(1.25, 1.75, 13.5, 9, 3), h.rrect(7.25, 13.25, 13.5, 9, 3), bands(h, [topNub, bottomNub, ...down, ...up], 2.5)),
    sec: (h) => h.union(h.rrect(2.5, 3, 11, 6.5, 1.75), h.rrect(8.5, 14.5, 11, 6.5, 1.75)),
  });
}

// ---------- charging-card: RFID card with a bolt ----------
{
  const card = P.rect(2.5, 5, 19, 14, 2);
  const mark = bolt([[9, 8], [6.5, 12], [10, 12], [7.5, 16]]);
  const text = [P.line(13, 10, 18.5, 10), P.line(13, 14, 16.5, 14)];
  mk("charging-card", tags("charging card", "充电卡", "rfid card", "charge card", "充电会员卡"), [card, mark, ...text], {
    fill: (h) => h.sub(h.rrect(1.25, 3.75, 21.5, 16.5, 3.25), h.band(mark, 1.5), bands(h, text, 1.5)),
    sec: (h) => h.rrect(2.5, 5, 19, 14, 2),
  });
}

// ---------- solar-carport: tilted panel roof on posts over a car ----------
{
  const panel = rp([[2.5, 7.5], [21.5, 3.5], [21.5, 6.75], [2.5, 10.75]], 0.75);
  const cells = [P.line(8.75, 6.2, 8.75, 9.4), P.line(15.25, 4.85, 15.25, 8.05)];
  const posts = [P.line(4.5, 10.5, 4.5, 21.5), P.line(19.5, 6.5, 19.5, 21.5)];
  const car = P.rect(7.5, 15.5, 9, 3.5, 1.25);
  const roof = P.d("M8.75 15.5l.75-2a1 1 0 0 1 .95-.75h3.1a1 1 0 0 1 .95.75l.75 2");
  const wheels = [P.line(9.5, 19, 9.5, 20.75), P.line(14.5, 19, 14.5, 20.75)];
  mk("solar-carport", tags("solar carport", "光伏车棚", "solar canopy", "pv carport", "太阳能车棚"), [panel, ...cells, ...posts, car, roof, ...wheels], {
    fill: (h) =>
      h.union(
        h.sub(h.union(h.area(panel), h.band(panel, 2.5)), bands(h, cells, 1.25)),
        bands(h, posts, 2.5),
        h.rrect(6.25, 14.25, 11.5, 6, 2.25),
        h.union(h.areaD("M8.75 15.5l.75-2a1 1 0 0 1 .95-.75h3.1a1 1 0 0 1 .95.75l.75 2Z"), h.band(roof, 2.5)),
        bands(h, wheels, 2.5),
      ),
    sec: (h) => h.area(panel),
  });
}

// ======================================================================
// 04. Trucks & freight vehicles (side views face right)
// ======================================================================
alias("truck", "box-truck");

/** Cab at the right; `cargo` prims sit behind it. */
const CAB = [[13.5, 17.5], [13.5, 7], [14.5, 6], [17, 6], [20, 10.5], [21.5, 11.25], [22, 12.25], [22, 17.5]];
const CAB_GLASS = [[13.5, 10.5], [13.5, 6], [17, 6], [20, 10.5]];

side("delivery-van", "送货面包车", ["van", "panel van", "courier van", "面包车", "厢式车"], {
  body: [[2, 17.5], [2, 6.5], [3, 5.5], [14.5, 5.5], [18.5, 10.5], [21, 11.25], [22, 12.5], [22, 17.5]],
  wheels: TRUCK,
  cabin: [[14.5, 10.5], [14.5, 5.5], [18.5, 10.5]],
  lines: [P.line(14.5, 5.5, 14.5, 10.5), P.line(14.5, 10.5, 18.5, 10.5)],
  knock: [P.line(10.5, 8, 10.5, 14.5)],
});
alias("delivery-van", "cargo-van");

side("semi-truck", "半挂卡车", ["semi", "articulated lorry", "18 wheeler", "tractor trailer", "半挂车"], {
  body: CAB,
  wheels: [[3.75, 17.5, 1.75], [8, 17.5, 1.75], [17.5, 17.5, 2]],
  cabin: CAB_GLASS,
  lines: [P.line(13.5, 10.5, 20, 10.5)],
  extra: [P.rect(1.5, 4, 10.5, 10.5, 1.25), P.line(12, 14.75, 13.5, 14.75)],
});

side("truck-tractor", "牵引车头", ["tractor unit", "prime mover", "semi tractor", "拖头"], {
  body: CAB.map(([x, y]) => [x - 1, y]),
  wheels: [[6, 17.5, 2], [17.5, 17.5, 2]],
  cabin: CAB_GLASS.map(([x, y]) => [x - 1, y]),
  lines: [P.line(12.5, 10.5, 19, 10.5)],
  extra: [P.line(2.5, 14, 12.5, 14), P.d("M4 14v-1.75h4.5V14")],
});

{
  const box = P.rect(2.5, 4.5, 14, 11, 1.5);
  const hitch = P.line(16.5, 13.5, 21.5, 13.5);
  const stand = P.line(14, 15.5, 14, 19.5);
  const wheels = [P.circle(5, 18.25, 2), P.circle(11, 18.25, 2)];
  mk("trailer", tags("trailer", "挂车", "cargo trailer", "semi trailer", "拖挂车"), [box, hitch, stand, ...wheels], {
    fill: (h) =>
      h.union(
        h.sub(h.rrect(1.25, 3.25, 16.5, 13.5, 2.75), h.disc(5, 18.25, 3.15), h.disc(11, 18.25, 3.15)),
        h.band(hitch, 2.5),
        h.band(stand, 2.5),
        h.disc(5, 18.25, 2.85),
        h.disc(11, 18.25, 2.85),
      ),
    sec: (h) => h.rrect(2.5, 4.5, 14, 11, 1.5),
  });
}

side("flatbed-truck", "平板卡车", ["flatbed", "platform truck", "stake truck", "平板车"], {
  body: CAB,
  wheels: TRUCK,
  cabin: CAB_GLASS,
  lines: [P.line(13.5, 10.5, 20, 10.5)],
  extra: [P.line(2, 13, 13.5, 13), P.line(2, 13, 2, 9.5), P.line(11, 9.5, 11, 13), P.rect(4.5, 8.5, 4, 2.75, 0.75)],
});

side("tanker-truck", "油罐车", ["tanker", "fuel truck", "tank truck", "槽罐车"], {
  body: CAB,
  wheels: TRUCK,
  cabin: CAB_GLASS,
  lines: [P.line(13.5, 10.5, 20, 10.5)],
  extra: [P.rect(1.5, 6, 11, 8, 4), P.line(5.5, 4, 8.5, 4)],
});

// ---------- refrigerated-truck: the truck with a reefer unit and a snowflake ----------
{
  const truck = look("truck");
  const flake = [P.line(8, 7.75, 8, 14.25), P.line(5.2, 9.4, 10.8, 12.6), P.line(5.2, 12.6, 10.8, 9.4)];
  add({
    name: "refrigerated-truck",
    tags: tags("refrigerated truck", "冷藏车", "reefer truck", "cold chain", "冷链车"),
    stroke: [...truck.stroke, ...flake],
    fill: (h) => h.sub(truck.fill(h), bands(h, flake, 1.25)),
    secondary: (h) => truck.secondary(h),
  });
}

side("container-truck", "集装箱卡车", ["container lorry", "container chassis", "集卡"], {
  body: CAB,
  wheels: [[4, 17.5, 2], [9.25, 17.5, 2], [17.5, 17.5, 2]],
  cabin: CAB_GLASS,
  lines: [P.line(13.5, 10.5, 20, 10.5)],
  extra: [P.rect(1.5, 4.5, 11, 10, 1), P.line(4.5, 7, 4.5, 12), P.line(7, 7, 7, 12), P.line(9.5, 7, 9.5, 12)],
});

side("car-carrier", "轿运车", ["car transporter", "auto transporter", "car hauler", "汽车运输车"], {
  body: CAB,
  wheels: TRUCK,
  cabin: CAB_GLASS,
  lines: [P.line(13.5, 10.5, 20, 10.5)],
  extra: [
    P.line(2, 14, 12.5, 14),
    P.line(2, 8.25, 12.5, 8.25),
    P.d("M3 12.25v-1.5l1.25-.5.75-1h2.5l.75 1 1.25.5v1.5"),
    P.d("M3 6.5V5l1.25-.5.75-1h2.5l.75 1 1.25.5v1.5"),
  ],
});

side("tow-truck", "拖车", ["wrecker", "breakdown truck", "recovery vehicle", "清障车", "拖吊车"], {
  body: CAB,
  wheels: TRUCK,
  cabin: CAB_GLASS,
  lines: [P.line(13.5, 10.5, 20, 10.5)],
  extra: [P.line(2.5, 13.5, 13.5, 13.5), P.line(10.5, 13.5, 4, 5.5), P.line(4, 5.5, 4, 9), P.d("M4 9a1.5 1.5 0 1 1-1.5 1.5")],
});

const BIN = [P.line(5, 8, 10.5, 8), P.d("M5.75 8l.6 4.5h3.8l.6-4.5")];
side("garbage-truck", "垃圾车", ["refuse truck", "dustcart", "waste collection", "环卫车"], {
  body: CAB,
  wheels: TRUCK,
  cabin: CAB_GLASS,
  extra: [rp([[1.5, 15], [3, 6.5], [5, 5], [12.5, 5], [12.5, 15]], 1.25)],
  extraFill: (h) => h.sub(h.areaD(rpolyD([[1.5, 15], [3, 6.5], [5, 5], [12.5, 5], [12.5, 15]], 1.25)), bands(h, BIN, 1.25)),
  lines: [P.line(13.5, 10.5, 20, 10.5), ...BIN],
});

// ---------- truck-loading: box carried into an open cargo bay ----------
{
  const bay = P.rect(9.5, 3, 12, 15.5, 1.5);
  const opening = P.rect(12, 5.5, 7, 10.5, 0.75);
  const wheels = [P.line(12, 18.5, 12, 21), P.line(19, 18.5, 19, 21)];
  const crate = P.rect(2.5, 13, 5, 5, 1);
  const arrow = [P.line(2, 8, 7, 8), P.poly([[5, 6], [7, 8], [5, 10]])];
  mk("truck-loading", tags("truck loading", "装车", "loading dock", "load cargo", "装货"), [bay, opening, ...wheels, crate, ...arrow], {
    fill: (h) =>
      h.union(
        h.sub(h.rrect(8.25, 1.75, 14.5, 18, 2.75), h.rrect(12.75, 6.25, 5.5, 9, 0.25)),
        bands(h, wheels, 2.5),
        h.rrect(1.25, 11.75, 7.5, 7.5, 2.25),
        bands(h, arrow, 2.5),
      ),
    sec: (h) => h.union(h.rrect(12, 5.5, 7, 10.5, 0.75), h.rrect(2.5, 13, 5, 5, 1)),
  });
}

module.exports = { defs, aliases };
