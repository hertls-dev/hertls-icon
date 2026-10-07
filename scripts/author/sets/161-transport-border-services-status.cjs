// Transportation, Maps & Travel — sections 45-47: passport, visa & border, travel services,
// travel status & disruption (docs/library-transport-travel-icon.md). Completes the domain.
// Almost every entry is an established base (passport, id-card, stamp, suitcase, flight…) + a
// badge glyph. Synonyms and look-alikes are aliases, never redrawn copies.
const kit = require("../home-kit.cjs")({ category: "transport", lookBelow: 161 });
const { P, mk, add, alias, badge, slash, look, bands, tfAll, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const glyphOf = (name, s = 0.36) => tfAll(look(name).stroke, { s, at: [12, 12], dx: 6, dy: 6 });
const planeGlyph = (cx, cy, k = 1) =>
  tfAll(
    [P.line(cx, cy - 3.5 * k, cx, cy + 3.5 * k), P.poly([[cx - 3.5 * k, cy + 1 * k], [cx, cy - 1.25 * k], [cx + 3.5 * k, cy + 1 * k]]), P.line(cx - 1.5 * k, cy + 3.25 * k, cx + 1.5 * k, cy + 3.25 * k)],
    { r: 45, at: [cx, cy] },
  );

const PLANE_G = planeGlyph(18, 18, 0.95);
const IN_G = [P.line(14.75, 18, 19.5, 18), P.poly([[17.5, 16], [19.5, 18], [17.5, 20]]), P.line(21, 15, 21, 21)];
const OUT_G = [P.line(15, 15, 15, 21), P.line(16.5, 18, 21, 18), P.poly([[19, 16], [21, 18], [19, 20]])];
const SWAP = [P.line(15, 16, 20.5, 16), P.poly([[19, 14.5], [20.5, 16], [19, 17.5]]), P.line(21, 20, 15.5, 20), P.poly([[17, 18.5], [15.5, 20], [17, 21.5]])];
const RETURN = [P.d("M16 16h3a2 2 0 0 1 0 4h-3.5"), P.poly([[17.5, 14.25], [15.75, 16], [17.5, 17.75]])];
const CYCLE = [P.d("M15 18a3 3 0 0 1 5.25-2"), P.poly([[20.75, 14], [20.5, 16.25], [18.25, 16]]), P.d("M21 18a3 3 0 0 1-5.25 2"), P.poly([[15.25, 22], [15.5, 19.75], [17.75, 20]])];
const WAVES_G = [P.d("M15 17.25a4 4 0 0 1 6 0"), P.d("M16.5 19a2 2 0 0 1 3 0"), P.dot(18, 21, 0.35)];
const HOURGLASS = [P.line(15.25, 14.75, 20.75, 14.75), P.line(15.25, 21.25, 20.75, 21.25), P.d("M16 14.75c0 2 4 2.25 4 3.25s-4 1.25-4 3.25"), P.d("M20 14.75c0 2-4 2.25-4 3.25s4 1.25 4 3.25")];
const PLAY = [P.poly([[16, 15], [21, 18], [16, 21]], true)];
const NEXT = [P.line(14.75, 18, 20.5, 18), P.poly([[18.5, 16], [20.5, 18], [18.5, 20]])];
const HOUSE_G = [P.d("M15 21.25v-3.5L18 15l3 2.75v3.5Z")];
const STAMP_G = [P.line(15, 21.25, 21, 21.25), P.d("M15.5 21.25v-1.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5"), P.line(18, 18.75, 18, 16.5), P.circle(18, 15.5, 1.25)];

const passport = look("passport");
const idCard = look("id-card");
const stamp = look("stamp");
const suitcase = look("business-trip");
const domain = look("domain");
const flight = look("flight");

// ======================================================================
// 45. Passport, visa & border
// ======================================================================
alias("visa", "visa-approved");

badge(passport, "search", { name: "passport-control", tags: tags("passport control", "护照查验", "passport check", "immigration check", "验证护照") });
badge(passport, "x", { name: "visa-rejected", tags: tags("visa rejected", "签证拒签", "visa refused", "visa denied", "拒签") });
badge(passport, "edit", { name: "visa-application", tags: tags("visa application", "签证申请", "apply for visa", "visa form", "办签证") });
badge(passport, IN_G, { name: "immigration", tags: tags("immigration", "出入境", "arrival immigration", "entry control", "入境") });
badge(passport, glyphOf("headset"), { name: "visa-service", tags: tags("visa service", "签证服务", "visa agency", "visa help", "签证代办") });
badge(idCard, "search", { name: "id-check", tags: tags("id check", "身份核验", "identity check", "verify id", "查验证件") });
badge(idCard, HOUSE_G, { name: "residence-permit", tags: tags("residence permit", "居留许可", "resident card", "residency", "居留证") });
badge(idCard, PLANE_G, { name: "travel-permit", tags: tags("travel permit", "通行证", "entry permit", "travel pass", "出行许可") });
badge(stamp, IN_G, { name: "entry-stamp", tags: tags("entry stamp", "入境章", "arrival stamp", "passport stamp in", "入境印章") });
badge(stamp, OUT_G, { name: "exit-stamp", tags: tags("exit stamp", "出境章", "departure stamp", "passport stamp out", "出境印章") });
badge(domain, "shield", { name: "border-control", tags: tags("border control", "边境管制", "border security", "frontier control", "边检") });
badge(domain, SWAP, { name: "border-crossing", tags: tags("border crossing", "过境", "cross border", "frontier crossing", "跨境") });
badge(look("shopping-bag"), "shield", { name: "customs", tags: tags("customs", "海关", "customs check", "duty check", "海关检查") });
badge(look("file-text"), STAMP_G, { name: "customs-declaration", tags: tags("customs declaration", "海关申报", "declaration form", "declare goods", "报关单") });
badge(look("turnstile"), glyphOf("face-id"), { name: "e-gate", tags: tags("e-gate", "自助通关", "automated border gate", "smart gate", "电子通道") });

// ======================================================================
// 46. Travel services
// ======================================================================
alias("refund", "refund-request");

badge(look("store"), PLANE_G, { name: "travel-agency", tags: tags("travel agency", "旅行社", "travel agent", "tour operator", "旅游代理") });
badge(look("currency"), SWAP, { name: "currency-exchange", tags: tags("currency exchange", "货币兑换", "money exchange", "forex", "换汇") });
badge(domain, WAVES_G, { name: "roaming", tags: tags("roaming", "漫游", "international roaming", "data roaming", "国际漫游") });
badge(look("plug"), PLANE_G, { name: "travel-adapter", tags: tags("travel adapter", "转换插头", "plug adapter", "power adapter", "旅行插头") });
badge(look("package"), PLANE_G, { name: "tour-package", tags: tags("tour package", "旅游套餐", "holiday package", "travel bundle", "打包游") });
badge(look("headset"), PLANE_G, { name: "travel-support", tags: tags("travel support", "旅行客服", "travel help", "trip support", "出行客服") });
badge(look("vehicle"), PLANE_G, { name: "airport-transfer", tags: tags("airport transfer", "接送机", "airport pickup", "airport ride", "机场接送") });
badge(look("wallet"), PLANE_G, { name: "travel-wallet", tags: tags("travel wallet", "旅行钱包", "travel money", "travel card wallet", "出行钱包") });
badge(look("tax"), RETURN, { name: "tax-refund", tags: tags("tax refund", "退税", "VAT refund", "tax free refund", "购物退税") });
badge(suitcase, glyphOf("truck"), { name: "luggage-delivery", tags: tags("luggage delivery", "行李配送", "bag delivery", "luggage shipping", "行李托运到家") });
badge(suitcase, "check", { name: "booking-confirmation", tags: tags("booking confirmation", "预订确认", "booking confirmed", "reservation confirmed", "订单确认") });
{
  const card = P.d("M6 2.5h8.5l3.5 3.5v14.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z");
  const chip = P.rect(8, 11, 7, 7, 1);
  const lines = [P.line(11.5, 11, 11.5, 18), P.line(8, 14.5, 15, 14.5)];
  const base = {
    name: "sim-base",
    tags: [],
    stroke: [card, chip, ...lines],
    fill: (h) => h.sub(h.union(h.area(card), h.band(card, 2.5)), h.sub(h.rrect(8.6, 11.6, 5.8, 5.8, 0.5), bands(h, lines, 1.25))),
    secondary: (h) => h.area(card),
  };
  badge(base, PLANE_G, { name: "travel-sim", tags: tags("travel sim", "旅行电话卡", "travel SIM card", "eSIM", "境外流量卡") });
}

// ======================================================================
// 47. Travel status & disruption
// ======================================================================
badge(look("timetable"), "check", { name: "on-time", tags: tags("on time", "准点", "punctual", "on schedule", "准时") });
badge(suitcase, HOURGLASS, { name: "trip-delayed", tags: tags("trip delayed", "行程延误", "delayed trip", "running late", "延误") });
badge(suitcase, "x", { name: "trip-cancelled", tags: tags("trip cancelled", "行程取消", "cancelled trip", "trip canceled", "取消出行") });
badge(suitcase, PLAY, { name: "trip-in-progress", tags: tags("trip in progress", "行程进行中", "on the trip", "travelling now", "旅途中") });
badge(suitcase, NEXT, { name: "trip-upcoming", tags: tags("trip upcoming", "即将出行", "upcoming trip", "next trip", "待出行") });
badge(suitcase, "star", { name: "trip-completed", tags: tags("trip completed", "行程完成", "finished trip", "trip done", "已完成行程") });
badge(look("route"), "alert", { name: "service-disruption", tags: tags("service disruption", "服务中断", "disruption", "service outage", "运营中断") });
badge(look("team-bus"), glyphOf("megaphone"), { name: "transport-strike", tags: tags("transport strike", "罢工", "strike action", "walkout", "交通罢工") });
badge(look("weather"), "alert", { name: "weather-disruption", tags: tags("weather disruption", "天气影响", "weather delay", "storm disruption", "恶劣天气") });
badge(look("transfer-station"), "x", { name: "missed-connection", tags: tags("missed connection", "错过换乘", "missed transfer", "missed flight", "误机") });
badge(look("ticket"), CYCLE, { name: "rebooking", tags: tags("rebooking", "重新预订", "rebook", "reschedule booking", "改订") });
badge(look("seat"), "plus", { name: "overbooked", tags: tags("overbooked", "超售", "oversold", "overbooking", "座位超售") });
badge(look("gate"), SWAP, { name: "gate-change", tags: tags("gate change", "登机口变更", "new gate", "gate changed", "换登机口") });
badge(look("platform-number"), SWAP, { name: "platform-change", tags: tags("platform change", "站台变更", "track change", "new platform", "换站台") });
badge(flight, RETURN, { name: "diversion", tags: tags("diversion", "备降", "diverted flight", "flight diverted", "改航") });
badge(look("timetable"), SWAP, { name: "schedule-change", tags: tags("schedule change", "时刻变更", "timetable change", "time change", "改点") });
badge(look("alert-triangle"), PLANE_G, { name: "travel-advisory", tags: tags("travel advisory", "旅行提醒", "travel warning", "travel alert", "出行警示") });
slash(flight, { name: "travel-ban", tags: tags("travel ban", "旅行限制", "no travel", "flight ban", "禁止出行") });
badge(look("list-ordered"), "clock", { name: "waitlist", tags: tags("waitlist", "候补", "waiting list", "standby list", "排队候补") });

module.exports = { defs, aliases };
