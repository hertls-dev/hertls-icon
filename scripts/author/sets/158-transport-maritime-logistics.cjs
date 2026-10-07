// Transportation, Maps & Travel — sections 33-36: ships & maritime, port & harbor, freight &
// logistics, delivery & last mile (docs/library-transport-travel-icon.md).
// Ships face right over one waterline hull (like `ship`); freight and delivery states are the
// package + a badge. Synonyms and look-alikes are aliases, never redrawn copies.
const { clipPrims, h: H } = require("../lib.cjs");
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 158 });
const { P, rpolyD, mk, add, alias, badge, look, bands, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const lineDef = (name, zh, extraTags, prims, sec, w = 2.5) => mk(name, tags(name, zh, ...extraTags), prims, { fill: (h) => bands(h, prims, w), sec });

const BOX_G = [P.rect(15, 15.5, 6, 5.5, 1), P.line(15, 17.75, 21, 17.75)];
const ANCHOR_G = [P.circle(18, 14.75, 1), P.line(18, 15.75, 18, 21.25), P.d("M15 18.5a3 3 0 0 0 6 0"), P.line(16.5, 16.75, 19.5, 16.75)];
const PIN_G = [P.d("M18 21.5s-2.75-2.4-2.75-4.25a2.75 2.75 0 0 1 5.5 0c0 1.85-2.75 4.25-2.75 4.25Z")];
const BUILDING_G = [P.rect(15, 17, 6, 4.5, 0.5), P.poly([[14.5, 17], [18, 14.5], [21.5, 17]])];
const DOLLAR = [P.d("M20 15.75h-2.6a1.3 1.3 0 0 0 0 2.6h1.2a1.3 1.3 0 0 1 0 2.6H16"), P.line(18, 14.5, 18, 21.5)];
const CAL = [P.rect(15, 15.5, 6, 5.5, 1), P.line(15, 17.5, 21, 17.5), P.line(16.75, 14.5, 16.75, 16), P.line(19.25, 14.5, 19.25, 16)];
const SWAP = [P.line(15, 16, 20.5, 16), P.poly([[19, 14.5], [20.5, 16], [19, 17.5]]), P.line(21, 20, 15.5, 20), P.poly([[17, 18.5], [15.5, 20], [17, 21.5]])];
const RETURN = [P.d("M16 16h3a2 2 0 0 1 0 4h-3.5"), P.poly([[17.5, 14.25], [15.75, 16], [17.5, 17.75]])];
const WEIGHT = [P.d("M15.5 21.25l.75-4.75h3.5l.75 4.75Z"), P.circle(18, 15, 1.25)];
const WAVES_G = [P.d("M15 17.25a4 4 0 0 1 6 0"), P.d("M16.5 19a2 2 0 0 1 3 0"), P.dot(18, 21, 0.35)];
const STAMP = [P.line(15, 21.25, 21, 21.25), P.d("M15.5 21.25v-1.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5"), P.line(18, 18.75, 18, 16.5), P.circle(18, 15.5, 1.25)];
const FLAG = [P.line(16, 21.5, 16, 14.5), P.d("M16 14.5h5l-1.25 1.75L21 18h-5")];
const FORK = [P.line(16, 17.5, 16, 21.5), P.d("M15 14.5v2a1 1 0 0 0 2 0v-2"), P.line(20, 14.5, 20, 21.5), P.d("M20 14.5c-1.25.75-1.25 3 0 3.75")];

// ======================================================================
// 33. Ships & maritime (side views face right)
// ======================================================================
alias("motorboat", "speedboat");

const HULL = [[2, 14], [22, 14], [19.5, 19.5], [4.5, 19.5]];
/** Ship on the shared hull with superstructure prims (solids are filled, knocks cut out). */
function vessel(name, zh, extraTags, { hull = HULL, parts = [], knock = [] }) {
  const outline = rp(hull, 1);
  return mk(name, tags(name, zh, ...extraTags), [outline, ...parts, ...knock], {
    fill: (h) => h.sub(h.union(h.areaD(rpolyD(hull, 1)), h.band(outline, 2.5), parts.map((p) => (p.t === "rect" ? h.rrect(p.x - 1.25, p.y - 1.25, p.w + 2.5, p.h + 2.5, p.r + 1.25) : h.band(p, 2.5)))), knock.length ? bands(h, knock, 1.25) : null),
    sec: (h) => h.areaD(rpolyD(hull, 1)),
  });
}
const cruise = vessel("cruise-ship", "邮轮", ["cruise liner", "ocean liner", "cruise", "游轮"], {
  parts: [P.rect(4.5, 10, 14, 4, 1), P.rect(6.5, 6.5, 9, 3.5, 1), P.rect(13, 3, 2.5, 3.5, 0.5)],
  knock: [P.line(6.5, 12, 16.5, 12), P.line(8.5, 8.25, 13.5, 8.25)],
});
vessel("cargo-ship", "货船", ["freighter", "cargo vessel", "bulk carrier", "散货船"], {
  parts: [P.rect(3.5, 7.5, 4, 6.5, 0.75), P.line(11, 14, 11, 6), P.line(11, 6, 14.5, 10), P.line(17, 14, 17, 7), P.line(17, 7, 20, 11)],
});
const containerShip = vessel("container-ship", "集装箱船", ["box ship", "container vessel", "货柜船"], {
  parts: [P.rect(3.5, 7, 3.5, 7, 0.75), P.rect(8.5, 9.5, 11, 4.5, 0.5)],
  knock: [P.line(12.17, 9.5, 12.17, 14), P.line(15.83, 9.5, 15.83, 14)],
});
vessel("tanker-ship", "油轮", ["oil tanker", "tanker", "LNG carrier", "液货船"], {
  hull: [[2, 13], [22, 13], [20, 18.5], [4, 18.5]],
  parts: [P.rect(3.5, 7.5, 4, 5.5, 0.75), P.line(9, 11, 20, 11), P.line(11.5, 13, 11.5, 11), P.line(17, 13, 17, 11)],
});
vessel("fishing-boat", "渔船", ["trawler", "fishing vessel", "fishing trawler", "捕鱼船"], {
  hull: [[3, 15], [21, 13], [18.5, 19.5], [5, 19.5]],
  parts: [P.rect(5, 10, 5, 4.5, 0.75), P.line(14, 13.75, 14, 4), P.line(14, 4, 21, 11)],
});
vessel("motorboat", "摩托艇", ["speedboat", "powerboat", "motor boat", "快艇"], {
  hull: [[2.5, 13.5], [21.5, 12], [18, 17.5], [5, 17.5]],
  parts: [P.d("M8 13.25l2.5-4h3.5l1.5 3.75")],
});
{
  // top view: pointed hull, a thwart, oars out to both sides
  const hull = P.d("M12 2.5c3.5 3 4.5 6.5 4.5 10s-1 6-4.5 9c-3.5-3-4.5-5.5-4.5-9s1-7 4.5-10Z");
  const seat = P.line(8, 12, 16, 12);
  const oars = [P.line(7.5, 11, 2, 14.5), P.line(16.5, 11, 22, 14.5)];
  mk("rowboat", tags("rowboat", "划艇", "row boat", "dinghy", "小船"), [hull, seat, ...oars], {
    fill: (h) => h.union(h.sub(h.union(h.area(hull), h.band(hull, 2.5)), h.band(seat, 1.25)), bands(h, oars, 2.5)),
    sec: (h) => h.area(hull),
  });
}
{
  const body = P.rect(2, 11, 18.5, 7, 3.5);
  const sail = P.d("M9 11V7.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V11");
  const scope = P.d("M11.5 6.5V3.5h2");
  const prop = P.line(21.75, 12.5, 21.75, 16.5);
  const ports = [P.dot(6, 14.5, 0.4), P.dot(15.5, 14.5, 0.4)];
  mk("submarine", tags("submarine", "潜艇", "sub", "u-boat", "潜水艇"), [body, sail, scope, prop, ...ports], {
    fill: (h) => h.union(h.sub(h.rrect(0.75, 9.75, 21, 9.5, 4.75), ports.map((d) => h.disc(d.x, d.y, 0.9))), h.union(h.areaD("M9 11V7.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V11Z"), h.band(sail, 2.5)), bands(h, [scope, prop], 2.5)),
    sec: (h) => h.rrect(2, 11, 18.5, 7, 3.5),
  });
}
vessel("tugboat", "拖船", ["tug", "towboat", "harbor tug", "拖轮"], {
  hull: [[2.5, 14], [21.5, 14], [19, 19.5], [5, 19.5]],
  parts: [P.rect(6.5, 7, 7, 7, 1), P.rect(9, 3, 2.5, 4, 0.5)],
  knock: [P.line(8.25, 9.5, 11.75, 9.5)],
});
{
  const hull = rp([[2.5, 14], [21.5, 14], [19, 19.5], [5, 19.5]], 1);
  const canopy = P.d("M4.5 14v-1.5c0-3 3.5-5 7.5-5s7.5 2 7.5 5V14");
  const windows = [P.dot(8.5, 11, 0.4), P.dot(12, 10.25, 0.4), P.dot(15.5, 11, 0.4)];
  mk("lifeboat", tags("lifeboat", "救生艇", "rescue boat", "survival craft", "救援艇"), [hull, canopy, ...windows], {
    fill: (h) => h.union(h.union(h.area(hull), h.band(hull, 2.5)), h.sub(h.union(h.areaD("M4.5 14v-1.5c0-3 3.5-5 7.5-5s7.5 2 7.5 5V14Z"), h.band(canopy, 2.5)), windows.map((d) => h.disc(d.x, d.y, 0.9)))),
    sec: (h) => h.areaD("M4.5 14v-1.5c0-3 3.5-5 7.5-5s7.5 2 7.5 5V14Z"),
  });
}
{
  const rim = P.circle(12, 12, 6.5);
  const hub = P.circle(12, 12, 1.75);
  const spokes = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
    const r = (a * Math.PI) / 180;
    return P.line(12 + 1.75 * Math.cos(r), 12 + 1.75 * Math.sin(r), 12 + 9.5 * Math.cos(r), 12 + 9.5 * Math.sin(r));
  });
  lineDef("ship-wheel", "船舵", ["helm", "ship's wheel", "steering wheel boat", "舵轮"], [rim, hub, ...spokes], (h) => h.sub(h.disc(12, 12, 6.5), h.disc(12, 12, 1.75)));
}
{
  const tower = rp([[9, 21], [10, 9], [14, 9], [15, 21]], 0.5);
  const stripes = [P.line(9.6, 13, 14.4, 13), P.line(9.3, 17, 14.7, 17)];
  const lamp = P.rect(9.5, 5, 5, 4, 0.75);
  const roof = P.poly([[9, 5], [12, 2.5], [15, 5]]);
  const beams = [P.line(3, 4, 7, 6), P.line(21, 4, 17, 6), P.line(2.5, 9, 7, 7.75), P.line(21.5, 9, 17, 7.75)];
  const ground = P.line(4, 21.5, 20, 21.5);
  mk("lighthouse", tags("lighthouse", "灯塔", "beacon", "light tower", "航标灯塔"), [tower, ...stripes, lamp, roof, ...beams, ground], {
    fill: (h) => h.union(h.sub(h.union(h.area(tower), h.band(tower, 2.5)), bands(h, stripes, 1.25)), h.rrect(8.25, 3.75, 7.5, 6.5, 1.5), h.band(roof, 2.5), bands(h, [...beams, ground], 2.5)),
    sec: (h) => h.area(tower),
  });
}
{
  const body = rp([[7, 17], [9.5, 8], [14.5, 8], [17, 17]], 0.75);
  const top = [P.line(12, 8, 12, 4.5), P.circle(12, 3.5, 1)];
  const band = P.line(8.5, 12.5, 15.5, 12.5);
  const water = P.d("M2.5 19q2.4-1.5 4.75 0t4.75 0 4.75 0 4.75 0");
  mk("buoy", tags("buoy", "浮标", "navigation buoy", "marker buoy", "航标"), [body, ...top, band, water], {
    fill: (h) => h.union(h.sub(h.union(h.area(body), h.band(body, 2.5)), h.band(band, 1.25)), bands(h, [...top, water], 2.5)),
    sec: (h) => h.area(body),
  });
}
{
  const outer = P.circle(12, 12, 9);
  const inner = P.circle(12, 12, 4);
  const bandsP = [P.line(12, 3, 12, 8), P.line(12, 16, 12, 21), P.line(3, 12, 8, 12), P.line(16, 12, 21, 12)];
  mk("lifebuoy", tags("lifebuoy", "救生圈", "life ring", "life preserver", "救生浮圈"), [outer, inner, ...bandsP], {
    fill: (h) => h.sub(h.disc(12, 12, 10.25), h.disc(12, 12, 2.75), bands(h, bandsP, 1.25)),
    sec: (h) => h.sub(h.disc(12, 12, 9), h.disc(12, 12, 4)),
  });
}
badge(look("map"), ANCHOR_G, { name: "nautical-chart", tags: tags("nautical chart", "海图", "sea chart", "marine chart", "航海图") });

// ======================================================================
// 34. Port & harbor
let shippingContainer;
// ======================================================================
alias("seaport", "harbor");
alias("pier", "boat-dock", "berth");

{
  const crane = [P.line(4, 21, 4, 5), P.line(4, 5, 14, 5), P.line(10, 5, 10, 9), P.line(4, 9, 7, 5)];
  const boxes = [P.rect(12, 14, 4, 3.5, 0.5), P.rect(16, 14, 4, 3.5, 0.5), P.rect(14, 10.5, 4, 3.5, 0.5)];
  const water = P.d("M2.5 21q2.4-1.5 4.75 0t4.75 0 4.75 0 4.75 0");
  mk("seaport", tags("seaport", "港口", "port", "harbour", "海港"), [...crane, ...boxes, water], {
    fill: (h) => h.union(bands(h, [...crane, water], 2.5), boxes.map((b) => h.rrect(b.x - 1, b.y - 1, b.w + 2, b.h + 2, 1))),
    sec: (h) => h.union(boxes.map((b) => h.rrect(b.x, b.y, b.w, b.h, b.r))),
  });
}
{
  const deck = P.rect(2, 7.5, 20, 3, 1);
  const posts = [P.line(5, 10.5, 5, 21), P.line(12, 10.5, 12, 21), P.line(19, 10.5, 19, 21)];
  const water = clipPrims([P.d("M2 16q2.5-1.5 5 0t5 0 5 0 5 0")], H.union(posts.map((p) => H.band(p, 4))));
  mk("pier", tags("pier", "栈桥", "jetty", "wharf", "码头栈桥"), [deck, ...posts, ...water], {
    fill: (h) => h.union(h.rrect(0.75, 6.25, 22.5, 5.5, 2.25), bands(h, [...posts, ...water], 2.5)),
    sec: (h) => h.rrect(2, 7.5, 20, 3, 1),
  });
}
{
  const sails = [P.d("M7 14V4l-4.5 10Z"), P.d("M16 14V3.5l5 10.5Z")];
  const hulls = [P.d("M2 14h8l-1 2.5H3Z"), P.d("M13 14h9l-1 2.5h-7Z")];
  const pier = [P.line(2, 20.5, 22, 20.5), P.line(6, 16.5, 6, 20.5), P.line(18, 16.5, 18, 20.5)];
  lineDef("marina", "游艇码头", ["yacht harbor", "boat harbour", "marina berth", "游艇港"], [...sails, ...hulls, ...pier], (h) => h.union(sails.map((p) => h.area(p))));
}
badge(look("ferry"), BUILDING_G, { name: "ferry-terminal", tags: tags("ferry terminal", "渡轮码头", "ferry port", "ferry pier", "轮渡码头") });
badge(cruise, BUILDING_G, { name: "cruise-terminal", tags: tags("cruise terminal", "邮轮码头", "cruise port", "cruise pier", "邮轮港") });
badge(look("gantry-crane"), BOX_G, { name: "container-terminal", tags: tags("container terminal", "集装箱码头", "container port", "box terminal", "货柜码头") });
{
  const box = P.rect(2, 6, 20, 12, 1);
  const ribs = [P.line(6, 8.5, 6, 15.5), P.line(9.5, 8.5, 9.5, 15.5), P.line(13, 8.5, 13, 15.5), P.line(16.5, 8.5, 16.5, 15.5)];
  shippingContainer = mk("shipping-container", tags("shipping container", "集装箱", "container box", "intermodal container", "货柜"), [box, ...ribs], {
    fill: (h) => h.sub(h.rrect(0.75, 4.75, 22.5, 14.5, 2.25), bands(h, ribs, 1.25)),
    sec: (h) => h.rrect(2, 6, 20, 12, 1),
  });
}
{
  const post = P.d("M8 21.5V12a4 4 0 0 1 8 0v9.5");
  const cap = P.line(6.5, 12, 17.5, 12);
  const rope = P.d("M8 15.5c-3 0-4.5 1.5-5.5 4");
  const quay = P.line(2.5, 21.5, 21.5, 21.5);
  mk("mooring", tags("mooring", "系泊", "mooring bollard", "moor", "缆桩"), [post, cap, rope, quay], {
    fill: (h) => h.union(h.union(h.areaD("M8 21.5V12a4 4 0 0 1 8 0v9.5Z"), h.band(post, 2.5)), bands(h, [cap, rope, quay], 2.5)),
    sec: (h) => h.areaD("M8 21.5V12a4 4 0 0 1 8 0v9.5Z"),
  });
}
badge(look("road-barrier"), ANCHOR_G, { name: "port-gate", tags: tags("port gate", "港口闸口", "harbor gate", "terminal gate", "港区入口") });
{
  const wall = P.d("M12 21.5V9l4-2.5h5.5v15");
  const waves = [P.d("M2.5 12c2 0 3 2 5 2s2.5-2 4.5-2"), P.d("M2.5 17c2 0 3 2 5 2s2.5-2 4.5-2")];
  mk("breakwater", tags("breakwater", "防波堤", "seawall", "jetty wall", "海堤"), [wall, ...waves], {
    fill: (h) => h.union(h.union(h.areaD("M12 21.5V9l4-2.5h5.5v15Z"), h.band(wall, 2.5)), bands(h, waves, 2.5)),
    sec: (h) => h.areaD("M12 21.5V9l4-2.5h5.5v15Z"),
  });
}
{
  const hull = rp([[2, 16], [22, 16], [20, 21], [4, 21]], 1);
  const cable = P.line(12, 2.5, 12, 7);
  const box = P.rect(8, 7, 8, 5, 0.75);
  const arrow = P.poly([[10.5, 13.25], [12, 14.75], [13.5, 13.25]]);
  mk("ship-loading", tags("ship loading", "装船", "loading vessel", "cargo loading", "上船装货"), [hull, cable, box, arrow], {
    fill: (h) => h.union(h.union(h.area(hull), h.band(hull, 2.5)), h.band(cable, 2.5), h.rrect(6.75, 5.75, 10.5, 7.5, 2), h.band(arrow, 2.25)),
    sec: (h) => h.rrect(8, 7, 8, 5, 0.75),
  });
}
{
  const basin = P.d("M2 6v15.5h20V6");
  const hull = P.d("M5 11h14l-2 5H7Z");
  const blocks = [P.line(9, 16, 9, 19), P.line(15, 16, 15, 19)];
  mk("dry-dock", tags("dry dock", "干船坞", "graving dock", "ship repair dock", "船坞"), [basin, hull, ...blocks], {
    fill: (h) => h.union(h.band(basin, 2.5), h.union(h.areaD("M5 11h14l-2 5H7Z"), h.band(hull, 2.5)), bands(h, blocks, 2.5)),
    sec: (h) => h.areaD("M5 11h14l-2 5H7Z"),
  });
}

// ======================================================================
// 35. Freight & logistics
// ======================================================================
alias("truck", "freight", "road-freight");
alias("package", "cargo");
alias("freight-train", "rail-freight");
alias("fragile", "fragile-cargo");
alias("cold", "temperature-controlled");

const box = look("package");
badge(look("cargo-plane"), BOX_G, { name: "air-cargo", tags: tags("air cargo", "空运", "air freight", "airfreight", "航空货运") });
badge(containerShip, BOX_G, { name: "sea-freight", tags: tags("sea freight", "海运", "ocean freight", "shipping by sea", "海上运输") });
badge(shippingContainer, SWAP, { name: "intermodal", tags: tags("intermodal", "多式联运", "multimodal", "combined transport", "联运") });
badge(look("package"), "share", { name: "distribution-center", tags: tags("distribution center", "配送中心", "DC", "fulfilment centre", "分拨中心") });
{
  const shed = P.rect(8, 3, 8, 18, 1.5);
  const arrows = [P.line(2, 8, 6, 8), P.poly([[4.5, 6.25], [6.25, 8], [4.5, 9.75]]), P.line(18, 16, 22, 16), P.poly([[20.5, 14.25], [22.25, 16], [20.5, 17.75]])];
  const lane = P.line(10.5, 8, 13.5, 16);
  mk("cross-dock", tags("cross dock", "越库", "cross docking", "flow through", "直接转运"), [shed, lane, ...arrows], {
    fill: (h) => h.union(h.sub(h.rrect(6.75, 1.75, 10.5, 20.5, 2.75), h.band(lane, 1.5)), bands(h, arrows, 2.5)),
    sec: (h) => h.rrect(8, 3, 8, 18, 1.5),
  });
}
badge(box, PIN_G, { name: "shipment-tracking", tags: tags("shipment tracking", "货物追踪", "track package", "parcel tracking", "物流追踪") });
alias("shipment-tracking", "delivery-tracking");
badge(look("file-text"), ANCHOR_G, { name: "bill-of-lading", tags: tags("bill of lading", "提单", "B/L", "shipping document", "海运提单") });
badge(box, STAMP, { name: "customs-clearance", tags: tags("customs clearance", "清关", "customs", "import clearance", "报关") });
badge(box, WEIGHT, { name: "freight-weight", tags: tags("freight weight", "货物重量", "shipment weight", "gross weight", "计重") });
badge(box, DOLLAR, { name: "freight-quote", tags: tags("freight quote", "运费报价", "shipping rate", "freight rate", "运价") });
{
  const diamond = rp([[12, 2], [22, 12], [12, 22], [2, 12]], 1.25);
  const flame = P.line(12, 7.5, 12, 13);
  const dot = P.dot(12, 16.25, 0.4);
  mk("dangerous-goods", tags("dangerous goods", "危险品", "hazmat", "hazardous cargo", "危化品"), [diamond, flame, dot], {
    fill: (h) => h.sub(h.union(h.area(diamond), h.band(diamond, 2.5)), h.band(flame, 2), h.disc(12, 16.25, 1.1)),
    sec: (h) => h.area(diamond),
  });
}

// ======================================================================
// 36. Delivery & last mile
// ======================================================================
alias("delivery-service", "courier", "delivery-person");
alias("cargo-bike", "delivery-bike");
alias("motorcycle-delivery", "delivery-scooter");
alias("dispatch", "express-delivery");

{
  const frame = P.rect(3, 3, 18, 18, 2);
  const grid = [P.line(9, 3, 9, 21), P.line(15, 3, 15, 21), P.line(3, 9, 21, 9), P.line(3, 15, 21, 15)];
  const knobs = [P.dot(7.25, 6, 0.35), P.dot(13.25, 12, 0.35), P.dot(19.25, 18, 0.35)];
  mk("parcel-locker", tags("parcel locker", "快递柜", "smart locker", "package locker", "自提柜"), [frame, ...grid, ...knobs], {
    fill: (h) => h.sub(h.rrect(1.75, 1.75, 20.5, 20.5, 3.25), bands(h, grid, 1.25), knobs.map((d) => h.disc(d.x, d.y, 0.8))),
    sec: (h) => h.rrect(3, 3, 18, 18, 2),
  });
}
{
  const awning = rp([[2.5, 8], [4, 3], [20, 3], [21.5, 8]], 0.75);
  const scallop = P.d("M2.5 8a2.4 2.4 0 0 0 4.75 0 2.4 2.4 0 0 0 4.75 0 2.4 2.4 0 0 0 4.75 0 2.4 2.4 0 0 0 4.75 0");
  const walls = P.d("M4 10v11.5h16V10");
  const parcel = [P.rect(8.5, 14, 7, 7.5, 1), P.line(8.5, 17, 15.5, 17)];
  mk("pickup-station", tags("pickup station", "自提点", "pickup point", "collection point", "驿站"), [awning, scallop, walls, ...parcel], {
    fill: (h) => h.union(h.union(h.area(awning), h.band(awning, 2.5)), h.band(scallop, 2.5), h.band(walls, 2.5), h.sub(h.rrect(7.25, 12.75, 9.5, 10, 2), h.band(parcel[1], 1.25))),
    sec: (h) => h.area(awning),
  });
}
{
  const door = P.d("M4 21.5V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17.5");
  const knob = P.dot(11.5, 12.5, 0.5);
  const parcel = [P.rect(14.5, 15, 7, 6.5, 1), P.line(14.5, 18, 21.5, 18)];
  const step = P.line(2.5, 21.5, 21.5, 21.5);
  mk("doorstep-delivery", tags("doorstep delivery", "送货上门", "home delivery", "delivered to door", "门口交付"), [door, knob, ...parcel, step], {
    fill: (h) => h.union(h.sub(h.union(h.areaD("M4 21.5V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17.5Z"), h.band(door, 2.5)), h.disc(11.5, 12.5, 1)), h.sub(h.rrect(13.25, 13.75, 9.5, 9, 2), h.band(parcel[1], 1.25)), h.band(step, 2.5)),
    sec: (h) => h.areaD("M4 21.5V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17.5Z"),
  });
}
badge(box, WAVES_G, { name: "contactless-delivery", tags: tags("contactless delivery", "无接触配送", "no contact delivery", "leave at door", "无接触") });
{
  const arms = [P.line(4, 4, 20, 4), P.line(12, 4, 12, 9)];
  const rotors = [P.line(2, 2.5, 6, 2.5), P.line(18, 2.5, 22, 2.5)];
  const bodyP = P.rect(9, 6.5, 6, 3, 1);
  const lines = [P.line(10, 9.5, 9, 13), P.line(14, 9.5, 15, 13)];
  const parcel = [P.rect(7.5, 13, 9, 8, 1), P.line(7.5, 16.5, 16.5, 16.5)];
  mk("delivery-drone", tags("delivery drone", "无人机配送", "drone delivery", "UAV delivery", "空中配送"), [...arms, ...rotors, bodyP, ...lines, ...parcel], {
    fill: (h) => h.union(bands(h, [...arms, ...rotors, ...lines], 2.5), h.rrect(7.75, 5.25, 8.5, 5.5, 2), h.sub(h.rrect(6.25, 11.75, 11.5, 10.5, 2), h.band(parcel[1], 1.25))),
    sec: (h) => h.rrect(7.5, 13, 9, 8, 1),
  });
}
{
  const bodyR = P.rect(4, 6, 16, 11, 2.5);
  const lid = P.line(4, 9.5, 20, 9.5);
  const flag = P.d("M17 6V2.5h3l-1 1 1 1h-3");
  const wheels = [P.circle(7.5, 19.5, 2), P.circle(16.5, 19.5, 2)];
  const eyes = [P.dot(9.5, 13, 0.5), P.dot(14.5, 13, 0.5)];
  mk("delivery-robot", tags("delivery robot", "配送机器人", "sidewalk robot", "autonomous delivery", "无人配送车"), [bodyR, lid, flag, ...wheels, ...eyes], {
    fill: (h) => h.union(h.sub(h.rrect(2.75, 4.75, 18.5, 13.5, 3.75), h.band(lid, 1.25), eyes.map((d) => h.disc(d.x, d.y, 1))), h.band(flag, 2.5), wheels.map((w) => h.disc(w.cx, w.cy, 3))),
    sec: (h) => h.rrect(4, 6, 16, 11, 2.5),
  });
}
badge(look("shopping-bag"), FORK, { name: "food-delivery", tags: tags("food delivery", "外卖", "meal delivery", "takeaway delivery", "送餐") });
badge(look("truck"), "clock", { name: "delivery-time", tags: tags("delivery time", "送达时间", "delivery window", "ETA delivery", "配送时效") });
badge(box, FLAG, { name: "delivered", tags: tags("delivered", "已送达", "delivery complete", "parcel delivered", "签收成功") });
badge(box, "x", { name: "delivery-failed", tags: tags("delivery failed", "配送失败", "failed delivery", "undelivered", "投递失败") });
badge(box, RETURN, { name: "return-package", tags: tags("return package", "退件", "return parcel", "send back", "退货") });
badge(box, "edit", { name: "delivery-signature", tags: tags("delivery signature", "签收", "sign for parcel", "proof of delivery", "电子签收") });
badge(box, CAL, { name: "same-day-delivery", tags: tags("same day delivery", "当日达", "same-day shipping", "today delivery", "当天送达") });

module.exports = { defs, aliases };
