// Transportation, Maps & Travel — sections 41-44: travel planning, luggage, hotel &
// accommodation, attractions & tourism (docs/library-transport-travel-icon.md).
// Families: travel states are the suitcase (`business-trip`) + a badge; hotel states are the
// H sign (`hotel`) + a badge. Synonyms and look-alikes are aliases, never redrawn copies.
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 160 });
const { P, rpolyD, mk, add, alias, badge, look, bands, tfAll, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const rp = (pts, r = 1) => P.d(rpolyD(pts, r));
const arrowHead = (x, y, dir, s = 2.25) => {
  const m = { up: [[-s, s], [0, 0], [s, s]], down: [[-s, -s], [0, 0], [s, -s]], left: [[s, -s], [0, 0], [s, s]], right: [[-s, -s], [0, 0], [-s, s]] }[dir];
  return P.poly(m.map(([dx, dy]) => [x + dx, y + dy]));
};
const lineDef = (name, zh, extraTags, prims, sec, w = 2.5) => mk(name, tags(name, zh, ...extraTags), prims, { fill: (h) => bands(h, prims, w), sec });
const glyphOf = (name, s = 0.36) => tfAll(look(name).stroke, { s, at: [12, 12], dx: 6, dy: 6 });
/** Simple stroke plane heading top-right, centred at (cx, cy) — same glyph as set 157. */
const planeGlyph = (cx, cy, k = 1) =>
  tfAll(
    [P.line(cx, cy - 3.5 * k, cx, cy + 3.5 * k), P.poly([[cx - 3.5 * k, cy + 1 * k], [cx, cy - 1.25 * k], [cx + 3.5 * k, cy + 1 * k]]), P.line(cx - 1.5 * k, cy + 3.25 * k, cx + 1.5 * k, cy + 3.25 * k)],
    { r: 45, at: [cx, cy] },
  );

const PLANE_G = planeGlyph(18, 18, 0.95);
const DOLLAR = [P.d("M20 15.75h-2.6a1.3 1.3 0 0 0 0 2.6h1.2a1.3 1.3 0 0 1 0 2.6H16"), P.line(18, 14.5, 18, 21.5)];
const CAL = [P.rect(15, 15.5, 6, 5.5, 1), P.line(15, 17.5, 21, 17.5), P.line(16.75, 14.5, 16.75, 16), P.line(19.25, 14.5, 19.25, 16)];
const IN_G = [P.line(14.75, 18, 19.5, 18), P.poly([[17.5, 16], [19.5, 18], [17.5, 20]]), P.line(21, 15, 21, 21)];
const OUT_G = [P.line(15, 15, 15, 21), P.line(16.5, 18, 21, 18), P.poly([[19, 16], [21, 18], [19, 20]])];
const WEIGHT = [P.d("M15.5 21.25l.75-4.75h3.5l.75 4.75Z"), P.circle(18, 15, 1.25)];
const TAG_G = [rp([[15, 15], [18.5, 15], [21.25, 17.75], [18, 21], [15, 18]], 0.5), P.dot(16.75, 16.75, 0.35)];
const EXPAND = [P.poly([[15, 17.25], [15, 15], [17.25, 15]]), P.line(15, 15, 17.5, 17.5), P.poly([[21, 18.75], [21, 21], [18.75, 21]]), P.line(21, 21, 18.5, 18.5)];
const CUP = [P.d("M14.75 15.5h5v2.75a2.5 2.5 0 0 1-5 0Z"), P.d("M19.75 16.25h.75a1 1 0 0 1 0 2h-.75"), P.line(14.5, 21.25, 20, 21.25)];
const KEY_G = [P.circle(16.25, 18, 1.75), P.line(18, 18, 21.5, 18), P.line(20.25, 18, 20.25, 19.75)];
const FLAG_G = [P.line(16, 21.5, 16, 14.5), P.d("M16 14.5h5l-1.25 1.75L21 18h-5")];
const PIN_G = [P.d("M18 21.5s-2.75-2.4-2.75-4.25a2.75 2.75 0 0 1 5.5 0c0 1.85-2.75 4.25-2.75 4.25Z")];
const INFO = [P.circle(18, 18, 3.25), P.dot(18, 16.5, 0.3), P.line(18, 18, 18, 19.75)];

const suitcase = look("business-trip");
const hotel = look("hotel");
const bed = look("bed");

// ======================================================================
// 41. Travel planning
// ======================================================================
alias("travel-plan", "itinerary", "trip", "travel-calendar");
alias("vacation", "holiday", "beach-holiday");

badge(suitcase, DOLLAR, { name: "travel-budget", tags: tags("travel budget", "旅行预算", "trip budget", "travel cost", "旅游预算") });
badge(suitcase, CAL, { name: "travel-booking", tags: tags("travel booking", "旅行预订", "book a trip", "trip reservation", "预订行程") });
badge(suitcase, "clock", { name: "trip-duration", tags: tags("trip duration", "行程时长", "trip length", "days away", "出行天数") });
badge(suitcase, "shield", { name: "travel-insurance", tags: tags("travel insurance", "旅行保险", "trip insurance", "travel cover", "旅游险") });
badge(look("checklist"), PLANE_G, { name: "travel-checklist", tags: tags("travel checklist", "旅行清单", "trip checklist", "before you go", "出行清单") });
badge(look("checklist"), glyphOf("business-trip"), { name: "packing-list", tags: tags("packing list", "打包清单", "what to pack", "packing checklist", "行李清单") });
badge(look("book"), PLANE_G, { name: "travel-guide", tags: tags("travel guide", "旅行指南", "guidebook", "travel book", "攻略") });
badge(look("file-text"), PLANE_G, { name: "travel-documents", tags: tags("travel documents", "旅行证件", "trip documents", "travel papers", "出行证件") });
badge(look("map-pin"), "heart", { name: "wishlist-destination", tags: tags("wishlist destination", "心愿目的地", "dream destination", "bucket list place", "想去的地方") });
badge(look("users"), PLANE_G, { name: "group-travel", tags: tags("group travel", "团体旅行", "group tour", "travel together", "跟团") });
badge(look("user"), PLANE_G, { name: "solo-travel", tags: tags("solo travel", "独自旅行", "travel alone", "solo trip", "一个人旅行") });
badge(look("family"), PLANE_G, { name: "family-travel", tags: tags("family travel", "家庭旅行", "family trip", "family holiday", "亲子游") });
{
  const car = look("sedan");
  const roofBox = [P.rect(8, 2.5, 8, 3.5, 1), P.line(9.5, 6, 9.5, 7), P.line(14.5, 6, 14.5, 7)];
  add({
    name: "road-trip",
    tags: tags("road trip", "自驾游", "driving holiday", "self-drive tour", "自驾旅行"),
    stroke: [...car.stroke, ...roofBox],
    fill: (h) => h.union(car.fill(h), h.rrect(6.75, 1.25, 10.5, 6, 2), bands(h, roofBox.slice(1), 2.5)),
    secondary: (h) => h.union(car.secondary(h), h.rrect(8, 2.5, 8, 3.5, 1)),
  });
}

// ======================================================================
// 42. Luggage
// ======================================================================
alias("business-trip", "suitcase");
alias("backpack", "travel-backpack");

badge(suitcase, TAG_G, { name: "luggage-tag", tags: tags("luggage tag", "行李牌", "bag tag", "name tag", "行李标签") });
badge(suitcase, "lock", { name: "luggage-lock", tags: tags("luggage lock", "行李锁", "TSA lock", "suitcase lock", "密码锁") });
badge(suitcase, "search", { name: "lost-luggage", tags: tags("lost luggage", "行李遗失", "missing bag", "lost baggage", "丢失行李") });
badge(suitcase, EXPAND, { name: "oversized-baggage", tags: tags("oversized baggage", "超大行李", "bulky luggage", "large item", "超规行李") });
badge(suitcase, WEIGHT, { name: "baggage-allowance", tags: tags("baggage allowance", "行李额度", "luggage allowance", "weight limit", "免费行李额") });
{
  const bag = P.rect(2.5, 9, 19, 10, 4);
  const handles = P.d("M8.5 9V7a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 7v2");
  const zip = P.line(6, 12.5, 18, 12.5);
  const ends = [P.line(6.5, 9.5, 6.5, 18.5), P.line(17.5, 9.5, 17.5, 18.5)];
  mk("duffel-bag", tags("duffel bag", "旅行袋", "holdall", "weekend bag", "行李袋"), [bag, handles, zip, ...ends], {
    fill: (h) => h.union(h.sub(h.rrect(1.25, 7.75, 21.5, 12.5, 5.25), bands(h, [zip, ...ends], 1.25)), h.band(handles, 2.5)),
    sec: (h) => h.rrect(2.5, 9, 19, 10, 4),
  });
}
{
  const grip = P.rect(4, 2.5, 16, 4, 2);
  const display = P.line(9.5, 4.5, 14.5, 4.5);
  const hook = P.d("M12 6.5v2.75a1.25 1.25 0 1 1-1.25 1.25");
  const bag = P.rect(6.5, 13, 11, 8.5, 1.75);
  const handle = P.d("M10 13v-1.25a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V13");
  const ribs = [P.line(10, 15.5, 10, 19), P.line(14, 15.5, 14, 19)];
  mk("luggage-scale", tags("luggage scale", "行李秤", "hanging scale", "bag weigher", "手提秤"), [grip, display, hook, bag, handle, ...ribs], {
    fill: (h) => h.union(h.sub(h.rrect(2.75, 1.25, 18.5, 6.5, 3.25), h.band(display, 1.25)), bands(h, [hook, handle], 2.5), h.sub(h.rrect(5.25, 11.75, 13.5, 11, 3), bands(h, ribs, 1.25))),
    sec: (h) => h.rrect(6.5, 13, 11, 8.5, 1.75),
  });
}
{
  const frame = P.d("M5 3h2l2 14h11");
  const deck = [P.rect(10, 7.5, 8, 7, 1.25), P.line(14, 7.5, 14, 14.5)];
  const wheels = [P.circle(10, 20, 1.5), P.circle(18, 20, 1.5)];
  mk("luggage-cart", tags("luggage cart", "行李推车", "baggage trolley", "luggage trolley", "行李车"), [frame, ...deck, ...wheels], {
    fill: (h) => h.union(h.band(frame, 2.5), h.sub(h.rrect(8.75, 6.25, 10.5, 9.5, 2.5), h.band(deck[1], 1.25)), wheels.map((w) => h.disc(w.cx, w.cy, 2.5))),
    sec: (h) => h.rrect(10, 7.5, 8, 7, 1.25),
  });
}
{
  const bag = P.rect(6, 5, 12, 16, 3.5);
  const wraps = [P.line(6, 9, 18, 13), P.line(6, 14, 18, 18), P.line(6, 18.5, 11, 20.25)];
  const handle = P.d("M10 5V3.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V5");
  mk("luggage-wrap", tags("luggage wrap", "行李打包", "baggage wrapping", "plastic wrap", "缠膜"), [bag, ...wraps, handle], {
    fill: (h) => h.union(h.sub(h.rrect(4.75, 3.75, 14.5, 18.5, 4.75), bands(h, wraps, 1.25)), h.band(handle, 2.5)),
    sec: (h) => h.rrect(6, 5, 12, 16, 3.5),
  });
}
{
  const hook = P.d("M12 4.5V3.5a1.25 1.25 0 1 1 1.25 1.25");
  const bag = rp([[8, 6.5], [16, 6.5], [18, 9], [18, 21.5], [6, 21.5], [6, 9]], 1.5);
  const zip = P.line(12, 9, 12, 19);
  mk("garment-bag", tags("garment bag", "西装袋", "suit bag", "dress bag", "衣物袋"), [hook, bag, zip, P.line(12, 4.75, 12, 6.5)], {
    fill: (h) => h.union(bands(h, [hook, P.line(12, 4.75, 12, 6.5)], 2.25), h.sub(h.union(h.area(bag), h.band(bag, 2.5)), h.band(zip, 1.25))),
    sec: (h) => h.area(bag),
  });
}
{
  const pouch = P.rect(3, 7, 18, 13, 4);
  const zip = P.d("M3.5 11c3-2 14-2 17 0");
  const pull = P.d("M15.5 9.75l1.5 3.75");
  mk("packing-cube", tags("packing cube", "收纳袋", "travel organizer", "packing pouch", "收纳包"), [pouch, zip, pull], {
    fill: (h) => h.sub(h.rrect(1.75, 5.75, 20.5, 15.5, 5.25), bands(h, [zip, pull], 1.5)),
    sec: (h) => h.rrect(3, 7, 18, 13, 4),
  });
}

// ======================================================================
// 43. Hotel & accommodation
// ======================================================================
alias("bunk-bed", "hostel");
alias("keycard", "room-key");
alias("single-bed", "single-room");
alias("double-bed", "double-room");
alias("information-desk", "reception");

badge(hotel, IN_G, { name: "hotel-check-in", tags: tags("hotel check in", "入住", "check-in", "arrive hotel", "办理入住") });
badge(hotel, OUT_G, { name: "hotel-check-out", tags: tags("hotel check out", "退房", "check-out", "leave hotel", "办理退房") });
badge(hotel, CAL, { name: "hotel-booking", tags: tags("hotel booking", "预订酒店", "book hotel", "room reservation", "订房") });
badge(hotel, "star", { name: "hotel-rating", tags: tags("hotel rating", "酒店评分", "star rating", "hotel stars", "星级") });
badge(hotel, "clock", { name: "late-checkout", tags: tags("late checkout", "延迟退房", "extended checkout", "late check-out", "延时退房") });
badge(hotel, CUP, { name: "breakfast-included", tags: tags("breakfast included", "含早餐", "with breakfast", "free breakfast", "含早") });
badge(bed, CUP, { name: "bed-and-breakfast", tags: tags("bed and breakfast", "住宿加早餐", "B&B", "guest breakfast", "民宿含早") });
badge(bed, glyphOf("vehicle"), { name: "motel", tags: tags("motel", "汽车旅馆", "motor lodge", "roadside motel", "公路旅馆") });
badge(look("house"), glyphOf("bed"), { name: "guesthouse", tags: tags("guesthouse", "民宿", "inn", "homestay", "客栈") });
badge(look("house"), KEY_G, { name: "vacation-rental", tags: tags("vacation rental", "度假租赁", "holiday home", "short let", "度假屋") });
badge(look("building"), glyphOf("bed"), { name: "serviced-apartment", tags: tags("serviced apartment", "公寓式酒店", "aparthotel", "apartment hotel", "服务式公寓") });
badge(look("double-bed"), glyphOf("crown"), { name: "suite", tags: tags("suite", "套房", "luxury suite", "presidential suite", "豪华套房") });
{
  const beds = [P.rect(2.5, 6, 8, 13, 1.5), P.rect(13.5, 6, 8, 13, 1.5)];
  const pillows = [P.rect(4, 7.5, 5, 2.5, 1), P.rect(15, 7.5, 5, 2.5, 1)];
  const legs = [P.line(4, 19, 4, 21), P.line(9, 19, 9, 21), P.line(15, 19, 15, 21), P.line(20, 19, 20, 21)];
  mk("twin-room", tags("twin room", "双床房", "two single beds", "twin beds", "标间"), [...beds, ...pillows, ...legs], {
    fill: (h) => h.union(beds.map((b) => h.sub(h.rrect(b.x - 1.25, b.y - 1.25, b.w + 2.5, b.h + 2.5, 2.75), h.band(P.rect(b.x + 1.5, 7.5, 5, 2.5, 1), 1.25))), bands(h, legs, 2.5)),
    sec: (h) => h.union(beds.map((b) => h.rrect(b.x, b.y, b.w, b.h, b.r))),
  });
}
{
  const dome = P.d("M5 15a7 7 0 0 1 14 0");
  const knob = P.circle(12, 6.5, 1);
  const tray = P.line(2.5, 15, 21.5, 15);
  const hand = P.d("M6 18.5h8l3-2");
  mk("room-service", tags("room service", "客房服务", "in-room dining", "food to room", "送餐服务"), [dome, knob, tray, hand], {
    fill: (h) => h.union(h.areaD("M5 15a7 7 0 0 1 14 0Z"), bands(h, [dome, tray, hand], 2.5), h.disc(12, 6.5, 2.25)),
    sec: (h) => h.areaD("M5 15a7 7 0 0 1 14 0Z"),
  });
}
{
  const trunk = P.d("M12 21.5c0-4 .5-7.5 2-10.5");
  const fronds = [P.d("M14 11c-2-2.5-5-3-8-2"), P.d("M14 11c0-3 1.5-5.5 4.5-6.5"), P.d("M14 11c2.5-1 5-.5 7 1.5")];
  const ground = P.line(4, 21.5, 20, 21.5);
  const hut = [P.d("M3 15.5 6.5 12l3.5 3.5"), P.line(4, 15.5, 4, 21.5), P.line(9, 15.5, 9, 21.5)];
  lineDef("resort", "度假村", ["holiday resort", "beach resort", "tropical resort", "度假酒店"], [trunk, ...fronds, ground, ...hut], (h) => h.areaD("M3 15.5 6.5 12l3.5 3.5V21.5H3Z"));
}

// ======================================================================
// 44. Attractions & tourism
// ======================================================================
alias("point-of-interest", "attraction");
alias("binoculars", "sightseeing", "observation-deck");
alias("double-decker-bus", "sightseeing-bus");
alias("gift", "souvenir");
alias("ticket", "entrance-ticket");

badge(look("users"), FLAG_G, { name: "guided-tour", tags: tags("guided tour", "跟团游", "tour group", "group tour", "导游带团") });
badge(look("user"), glyphOf("camera"), { name: "tourist", tags: tags("tourist", "游客", "visitor", "traveller", "观光客") });
badge(look("camera"), PIN_G, { name: "photo-spot", tags: tags("photo spot", "拍照点", "photo point", "scenic photo", "打卡点") });
badge(look("vehicle"), glyphOf("paw"), { name: "safari", tags: tags("safari", "野生动物观光", "game drive", "wildlife tour", "动物园游览") });
badge(look("city"), FLAG_G, { name: "city-tour", tags: tags("city tour", "城市游", "city walk", "urban tour", "城市观光") });
{
  const phones = look("headphones");
  const small = tfAll(phones.stroke, { s: 0.72, at: [2, 2] });
  add({
    name: "audio-guide",
    tags: tags("audio guide", "语音导览", "audio tour", "museum guide", "讲解器"),
    stroke: [...small, ...INFO],
    fill: (h) => h.union(h.scaled(phones.fill(h), 0.72, h.pt(2, 2)), h.sub(h.disc(18, 18, 4.5), h.disc(18, 16.5, 0.8), h.band(INFO[2], 1.5))),
    secondary: (h) => h.union(h.scaled(phones.secondary(h), 0.72, h.pt(2, 2)), h.disc(18, 18, 3.25)),
  });
}
{
  const pin = P.d("M12 21.5s-7-6.25-7-11.75a7 7 0 0 1 14 0C19 15.25 12 21.5 12 21.5Z");
  const i = [P.dot(12, 6.75, 0.35), P.line(12, 9.25, 12, 13)];
  mk("tourist-information", tags("tourist information", "游客中心", "visitor centre", "tourist info", "旅游咨询"), [pin, ...i], {
    fill: (h) => h.sub(h.union(h.area(pin), h.band(pin, 2.5)), h.disc(12, 6.75, 0.9), h.band(i[1], 1.75)),
    sec: (h) => h.area(pin),
  });
}
{
  const head = P.circle(9, 5, 2);
  const body = P.d("M5 21.5v-6a4 4 0 0 1 8 0v6");
  const pole = P.line(16.5, 21.5, 16.5, 4);
  const flag = P.d("M16.5 4h4.5l-1.25 1.75L21 7.5h-4.5");
  const arm = P.line(12.5, 12, 16.5, 10);
  mk("tour-guide", tags("tour guide", "导游", "guide", "tour leader", "领队"), [head, body, pole, flag, arm], {
    fill: (h) => h.union(h.disc(9, 5, 2.75), h.union(h.areaD("M5 21.5v-6a4 4 0 0 1 8 0v6Z"), h.band(body, 2.5)), bands(h, [pole, arm], 2.5), h.union(h.areaD("M16.5 4h4.5l-1.25 1.75L21 7.5h-4.5Z"), h.band(flag, 2.5))),
    sec: (h) => h.areaD("M5 21.5v-6a4 4 0 0 1 8 0v6Z"),
  });
}
{
  const wheel = P.circle(12, 10, 7.5);
  const hub = P.circle(12, 10, 1.25);
  const spokes = [0, 60, 120].map((a) => { const r = (a * Math.PI) / 180; return P.line(12 - 7.5 * Math.cos(r), 10 - 7.5 * Math.sin(r), 12 + 7.5 * Math.cos(r), 10 + 7.5 * Math.sin(r)); });
  const legs = [P.line(12, 10, 7.5, 21.5), P.line(12, 10, 16.5, 21.5), P.line(5, 21.5, 19, 21.5)];
  lineDef("ferris-wheel", "摩天轮", ["observation wheel", "big wheel", "giant wheel", "观光摩天轮"], [wheel, hub, ...spokes, ...legs], (h) => h.disc(12, 10, 7.5), 2.25);
}
{
  const track = P.d("M2 18c3 0 4-10 8-10s3 6 6 6 3-8 6-8");
  const posts = [P.line(4.5, 21.5, 4.5, 15.5), P.line(10, 21.5, 10, 8.5), P.line(16, 21.5, 16, 14), P.line(20.5, 21.5, 20.5, 7)];
  const ground = P.line(2, 21.5, 22, 21.5);
  lineDef("roller-coaster", "过山车", ["rollercoaster", "coaster", "thrill ride", "云霄飞车"], [track, ...posts, ground], (h) => h.areaD("M2 18c3 0 4-10 8-10s3 6 6 6 3-8 6-8v15.5H2Z"));
}
{
  const flags = [P.d("M7 6V2.5l2.5 1.25L7 5"), P.d("M17 6V2.5l2.5 1.25L17 5")];
  const castle = P.d("M3 21.5V9l2-1.5L7 9v3h3V9.5l2-2 2 2V12h3V9l2-1.5L21 9v12.5h-6.5V17a2.5 2.5 0 0 0-5 0v4.5Z");
  mk("theme-park", tags("theme park", "主题公园", "amusement park", "fun park", "游乐园"), [castle, ...flags], {
    fill: (h) => h.union(h.union(h.area(castle), h.band(castle, 2.5)), bands(h, flags, 2.25)),
    sec: (h) => h.area(castle),
  });
}
{
  const island = P.d("M3 19c2-2.5 5.5-3.5 9-3.5s7 1 9 3.5");
  const trunk = P.d("M12 16c0-3 .5-5.5 2-8");
  const fronds = [P.d("M14 8c-2-2-4.5-2.25-7-1"), P.d("M14 8c.25-2.5 1.75-4.25 4.25-5"), P.d("M14 8c2.25-.5 4.5 0 6 1.75")];
  const water = P.d("M2 21.5q2.5-1.5 5 0t5 0 5 0 5 0");
  lineDef("island", "海岛", ["tropical island", "desert island", "isle", "岛屿"], [island, trunk, ...fronds, water], (h) => h.areaD("M3 19c2-2.5 5.5-3.5 9-3.5s7 1 9 3.5Z"));
}

module.exports = { defs, aliases };
