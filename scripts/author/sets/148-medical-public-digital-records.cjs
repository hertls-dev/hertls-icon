// Medical & Healthcare — sections 36-39: public health, telemedicine, medical records, and insurance & billing.
const kit = require("../home-kit.cjs")({ category: "medical", lookBelow: 143 });
const { P, mk, alias, badge, look, defs, aliases, T, rp, bands, areaOf, withGlyph, add } = kit;

const { clipPrims } = require("../lib.cjs");

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const cross = (cx, cy, r = 1.6) => [P.line(cx - r, cy, cx + r, cy), P.line(cx, cy - r, cx, cy + r)];
const check = (x, y, s = 1) => P.poly([[x - 2 * s, y], [x - 0.5 * s, y + 1.5 * s], [x + 2.5 * s, y - 2 * s]]);

// Heart centred near (12, 12) at s = 1 (x 4–20, y 4.7–19.5); scaled about its centre and moved to (cx, cy).
const heartD = "M12 19.5C9 17.6 4 14.2 4 9.6A4.1 4.1 0 0 1 12 8.1 4.1 4.1 0 0 1 20 9.6C20 14.2 15 17.6 12 19.5Z";
const heart = (cx = 12, cy = 12, s = 1) => T(heartD, { s, at: [12, 12.1], dx: cx - 12, dy: cy - 12.1 });
// Two signal arcs radiating up-right from (cx, cy).
const signal = (cx, cy, r1 = 2.5, r2 = 5) => [
  P.d(`M${cx} ${cy - r1}a${r1} ${r1} 0 0 1 ${r1} ${r1}`),
  P.d(`M${cx} ${cy - r2}a${r2} ${r2} 0 0 1 ${r2} ${r2}`),
];
// Rx glyph: R stem + bowl, a leg, and the crossing stroke.
const rx = (x, y, s = 1) => [
  P.line(x, y, x, y + 8 * s),
  P.d(`M${x} ${y}h${2.5 * s}a${2.25 * s} ${2.25 * s} 0 0 1 0 ${4.5 * s}H${x}`),
  P.line(x + 2 * s, y + 4.5 * s, x + 6 * s, y + 8.5 * s),
  P.line(x + 6 * s, y + 4.75 * s, x + 2.5 * s, y + 8.5 * s),
];
const pageD = "M14 3H7a2.5 2.5 0 0 0-2.5 2.5v13A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5V8.5Z";
const foldD = "M14 3v4a1.5 1.5 0 0 0 1.5 1.5h4";
const shieldD = "M11.3 2.75a2 2 0 0 1 1.4 0l5.8 2.1a1.5 1.5 0 0 1 1 1.4v5c0 4.7-3.2 8.2-7.5 9.9-4.3-1.7-7.5-5.2-7.5-9.9v-5a1.5 1.5 0 0 1 1-1.4Z";
const scanCorners = [
  P.d("M3.5 8V6A2.5 2.5 0 0 1 6 3.5h2"),
  P.d("M16 3.5h2A2.5 2.5 0 0 1 20.5 6v2"),
  P.d("M20.5 16v2a2.5 2.5 0 0 1-2.5 2.5h-2"),
  P.d("M8 20.5H6A2.5 2.5 0 0 1 3.5 18v-2"),
];

/**
 * mk with one extra: `holes` are cut out of the fill as whole areas (a heart or head punched through a
 * solid body), where `knock` only cuts a thin 1.5px line.
 */
function draw(name, zh, extra, stroke, o = {}) {
  const solid = o.solid ?? [];
  const knock = o.knock ?? [];
  const holes = o.holes ?? [];
  const fill = holes.length
    ? (h) => {
        const lines = stroke.filter((p) => !knock.includes(p) && !holes.includes(p));
        let f = h.union(bands(h, lines, 2.5), ...solid.map((p) => areaOf(h, p)));
        if (knock.length) f = h.sub(f, bands(h, knock, 1.5));
        return h.sub(f, holes.map((p) => areaOf(h, p)));
      }
    : undefined;
  return mk(name, tags(name, zh, ...extra), stroke, { ...o, fill: o.fill ?? fill });
}
/** A def that is only used as the base of badge variants, never published itself. */
function base(...args) {
  const d = draw(...args);
  defs.pop();
  return d;
}

// Same 16px concept: a medical consent form is the consent form.
alias("consent", "medical-consent");

// =====================================================================
// 36. Public Health
// =====================================================================
{
  const globe = P.circle(12, 12, 9);
  const meridian = P.d("M12 3c-2.75 2.5-4 5.5-4 9s1.25 6.5 4 9c2.75-2.5 4-5.5 4-9s-1.25-6.5-4-9Z");
  const equator = P.line(3, 12, 21, 12);
  const g = base("public-health", "公共卫生", [], [globe, meridian, equator], {
    solid: [globe],
    knock: [meridian, equator],
    sec: (h) => h.area(globe),
  });
  add(withGlyph(g, cross(18, 18, 2.75), { name: "public-health", tags: tags("public-health", "公共卫生", "population health", "global health") }));
}

{
  const axes = P.poly([[3, 3], [3, 20.5], [21, 20.5]]);
  const curve = P.d("M5.5 20.5C9.5 20.5 10 8 13.5 8S17.5 20.5 21 20.5");
  const bars = [P.line(9.5, 20.5, 9.5, 16.5), P.line(13.5, 20.5, 13.5, 11.5), P.line(17.5, 20.5, 17.5, 16.5)];
  const virus = P.circle(18.5, 5.5, 1.6);
  const spikes = [0, 90, 180, 270].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return P.line(18.5 + 1.6 * Math.cos(a), 5.5 + 1.6 * Math.sin(a), 18.5 + 2.9 * Math.cos(a), 5.5 + 2.9 * Math.sin(a));
  });
  draw("epidemiology", "流行病学", ["epidemic curve", "disease pattern"], [axes, curve, ...bars, virus, ...spikes], {
    solid: [virus],
    sec: (h) => h.area(P.d("M5.5 20.5C9.5 20.5 10 8 13.5 8S17.5 20.5 21 20.5Z")),
  });
}

badge(look("virus"), "alert", {
  name: "disease-outbreak",
  tags: tags("disease-outbreak", "疫情暴发", "epidemic outbreak", "infection alert"),
});

{
  const lens = P.circle(10, 10, 7);
  const handle = P.line(15.25, 15.25, 20.5, 20.5);
  const core = P.circle(10, 10, 2.25);
  const spikes = [0, 60, 120, 180, 240, 300].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return P.line(10 + 2.25 * Math.cos(a), 10 + 2.25 * Math.sin(a), 10 + 3.75 * Math.cos(a), 10 + 3.75 * Math.sin(a));
  });
  draw("disease-surveillance", "疾病监测", ["disease monitoring", "outbreak detection"], [lens, handle, core, ...spikes], {
    solid: [lens],
    knock: spikes,
    holes: [core],
    sec: (h) => h.area(lens),
  });
}

{
  const horn = T(look("megaphone").stroke[0].d, { s: 0.8, at: [3, 3] });
  const grip = P.line(6.6, 14.2, 7.8, 17.8);
  const syr = (d) => T(d, { r: -45, at: [17.5, 17.5] });
  const barrel = syr("M14 16.25h6v2.5h-6Z");
  const plunger = syr("M20 17.5h2.25");
  const cap = syr("M22.25 16v3");
  const needle = syr("M14 17.5h-2.5");
  draw("vaccination-campaign", "疫苗行动", ["immunization drive", "vaccine campaign"], [horn, grip, barrel, plunger, cap, needle], {
    solid: [horn, barrel],
    sep: [barrel],
    sec: (h) => h.union(h.area(horn), h.area(barrel)),
  });
}

{
  const love = heart(12, 7.25, 0.55);
  const heads = [P.circle(6, 13.5, 1.9), P.circle(18, 13.5, 1.9)];
  const bodies = [P.d("M2.5 21a3.5 3.5 0 0 1 7 0Z"), P.d("M14.5 21a3.5 3.5 0 0 1 7 0Z")];
  draw("community-health", "社区健康", ["community care", "neighborhood health"], [love, ...heads, ...bodies], {
    solid: [love, ...heads, ...bodies],
    sec: (h) => h.area(love),
  });
}

{
  const book = P.d("M12 7.5C10 6.25 7 5.75 3 6.25V19c4-.5 7 0 9 1.25 2-1.25 5-1.75 9-1.25V6.25c-4-.5-7 0-9 1.25Z");
  const spine = P.line(12, 7.5, 12, 20.25);
  const medical = cross(16.5, 12.75, 2);
  const text = [P.line(6, 10.5, 9, 10.5), P.line(6, 14, 9, 14)];
  draw("health-education", "健康教育", ["health literacy", "medical learning"], [book, spine, ...medical, ...text], {
    solid: [book],
    knock: [spine, ...medical, ...text],
    sec: (h) => h.area(book),
  });
}

{
  const soap = P.rect(3, 12.5, 14, 8, 3);
  const shine = P.line(6.5, 16.5, 9.5, 16.5);
  const bubbles = [P.circle(16, 6.5, 3), P.circle(20.25, 12.5, 1.25), P.circle(8.5, 7.5, 1.75)];
  draw("sanitation", "卫生设施", ["hygiene", "soap washing"], [soap, shine, ...bubbles], {
    solid: [soap],
    knock: [shine],
    sec: (h) => h.area(soap),
  });
}

{
  const drop = P.d("M12 2.75c3.6 4.2 6.25 7.6 6.25 11.25a6.25 6.25 0 0 1-12.5 0C5.75 10.35 8.4 6.95 12 2.75Z");
  const ok = check(11.75, 14.75, 0.9);
  draw("clean-water-health", "清洁饮水", ["safe drinking water", "clean water"], [drop, ok], {
    solid: [drop],
    knock: [ok],
    sec: (h) => h.area(drop),
  });
}

{
  const momHead = P.circle(8.5, 4.75, 2);
  const dress = P.d("M4.5 21l1.35-8.4C6.1 11 7.2 10 8.5 10s2.4 1 2.65 2.6L12.5 21Z");
  const kidHead = P.circle(17, 12.25, 1.75);
  const kidBody = P.d("M14.5 21v-2.75a2.5 2.5 0 0 1 5 0V21Z");
  const love = heart(17.5, 5.5, 0.35);
  draw("maternal-child-health", "妇幼健康", ["mother and child health", "maternal health"], [momHead, dress, kidHead, kidBody, love], {
    solid: [momHead, dress, kidHead, kidBody, love],
    sec: (h) => h.union(h.area(dress), h.area(kidBody)),
  });
}

badge(look("first-aid-kit"), "check", {
  name: "health-emergency-preparedness",
  tags: tags("health-emergency-preparedness", "应急准备", "emergency readiness", "preparedness kit"),
});

{
  const big = P.d("M10.5 5.5A8 8 0 1 0 18.5 13.5H10.5Z");
  const wedge = P.d("M13.5 3A7.5 7.5 0 0 1 21 10.5H13.5Z");
  const medical = cross(9, 15, 2);
  draw("health-statistics", "健康统计", ["health data chart", "medical statistics"], [big, wedge, ...medical], {
    solid: [big, wedge],
    knock: medical,
    sec: (h) => h.area(wedge),
  });
}

{
  // Two people joined by a dotted trail over their heads: tracing who met whom.
  const people = [
    P.circle(6, 10, 2.25), P.d("M1.75 20a4.25 4.25 0 0 1 8.5 0"),
    P.circle(18, 10, 2.25), P.d("M13.75 20a4.25 4.25 0 0 1 8.5 0"),
  ];
  const trail = [[7.5, 5.5], [9.75, 3.5], [12, 2.75], [14.25, 3.5], [16.5, 5.5]].map(([x, y]) => P.dot(x, y, 0.3));
  draw("contact-tracing", "接触者追踪", ["exposure tracing", "contact network"], [...people, ...trail], {
    solid: [people[0], people[2]],
    sec: (h) => h.union(h.area(people[0]), h.area(people[2])),
  });
}

{
  const center = [P.circle(12, 9, 2), P.d("M8.75 16.5a3.25 3.25 0 0 1 6.5 0Z")];
  const left = [P.circle(7.25, 10.25, 1.5), P.d("M5 16.5a2.25 2.25 0 0 1 4.25-1")];
  const right = [P.circle(16.75, 10.25, 1.5), P.d("M19 16.5a2.25 2.25 0 0 0-4.25-1")];
  draw("population-screening", "人群筛查", ["mass screening", "community screening"], [...scanCorners, ...left, ...right, ...center], {
    solid: [...center, left[0], right[0]],
    sep: center,
    sec: (h) => h.union(h.area(center[0]), h.area(center[1])),
  });
}

{
  const box = P.d("M3.5 8.5h17v11a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5Z");
  const lid = P.d("M3.5 8.5 5.5 4h13l2 4.5");
  const seam = P.line(12, 4, 12, 8.5);
  const medical = cross(12, 14.75, 2.5);
  draw("public-health-supplies", "防疫物资", ["medical supplies", "relief supplies"], [box, lid, seam, ...medical], {
    solid: [box],
    knock: medical,
    sec: (h) => h.area(box),
  });
}

{
  const roof = P.d("M3 9.5 12 3.5l9 6Z");
  const cols = [6, 10, 14, 18].map((x) => P.line(x, 12.5, x, 17.5));
  const floor = P.line(3, 20.5, 21, 20.5);
  const medical = cross(12, 7, 1.25);
  draw("health-policy", "卫生政策", ["health regulation", "government health"], [roof, ...cols, floor, ...medical], {
    solid: [roof],
    knock: medical,
    sec: (h) => h.area(roof),
  });
}

// =====================================================================
// 37. Telemedicine
// =====================================================================
{
  const screen = P.rect(4.5, 5, 15, 10.5, 1.5);
  const deck = P.line(2.5, 18.5, 21.5, 18.5);
  const medical = cross(12, 10.25, 2.5);
  draw("telemedicine", "远程医疗", ["telehealth", "online doctor"], [screen, deck, ...medical], {
    solid: [screen],
    knock: medical,
    sec: (h) => h.area(screen),
  });
}

{
  const body = P.rect(2.5, 6.5, 13, 11, 2.5);
  const lens = P.d("M15.5 10.25l4.75-3a.8.8 0 0 1 1.25.7v8.1a.8.8 0 0 1-1.25.7l-4.75-3Z");
  const medical = cross(9, 12, 2.5);
  draw("video-consultation", "视频问诊", ["video visit", "virtual consultation"], [body, lens, ...medical], {
    solid: [body, lens],
    knock: medical,
    sec: (h) => h.area(body),
  });
}

{
  const love = heart(10, 14, 0.75);
  const pulse = P.poly([[2.5, 14], [6, 14], [7.5, 11.5], [10, 17], [11.75, 14], [17.5, 14]]);
  const waves = signal(16.5, 7.5, 2.25, 4.75);
  draw("remote-patient-monitoring", "远程监护", ["remote monitoring", "rpm"], [love, pulse, ...waves], {
    solid: [love],
    knock: [pulse],
    sec: (h) => h.area(love),
  });
}

{
  const chip = P.rect(6, 6, 12, 12, 2);
  const pins = [9.5, 14.5].flatMap((v) => [P.line(v, 6, v, 3), P.line(v, 18, v, 21), P.line(6, v, 3, v), P.line(18, v, 21, v)]);
  const medical = cross(12, 12, 2.5);
  draw("digital-health", "数字健康", ["health tech", "medical chip"], [chip, ...pins, ...medical], {
    solid: [chip],
    knock: medical,
    sec: (h) => h.area(chip),
  });
}

{
  const tiles = [P.rect(13.5, 3.5, 7, 7, 2), P.rect(3.5, 13.5, 7, 7, 2), P.rect(13.5, 13.5, 7, 7, 2)];
  const love = heart(7, 7.25, 0.45);
  draw("health-app", "健康应用", ["health application", "wellness app"], [love, ...tiles], {
    solid: [love, ...tiles],
    sec: (h) => h.area(love),
  });
}

{
  const handle = P.poly([[2.5, 3.5], [5, 3.5], [7.5, 15.5]]);
  const basket = P.d("M6.1 6.5h14.4l-2 9h-11Z");
  const wheels = [P.circle(9, 19.5, 1.5), P.circle(17, 19.5, 1.5)];
  const pill = T("M10.5 9.25h5a1.75 1.75 0 0 1 0 3.5h-5a1.75 1.75 0 0 1 0-3.5ZM13 9.25v3.5", { r: -20, at: [13, 11] });
  draw("online-pharmacy", "在线药房", ["pharmacy shop", "order medicine online"], [handle, basket, ...wheels, pill], {
    solid: [basket, ...wheels],
    knock: [pill],
    sec: (h) => h.area(basket),
  });
}

{
  const phone = P.rect(5.5, 2.5, 13, 19, 2.5);
  const script = rx(9, 7, 0.95);
  draw("e-prescription", "电子处方", ["digital prescription", "erx"], [phone, ...script], {
    solid: [phone],
    knock: script,
    sec: (h) => h.area(phone),
  });
}

{
  const face = P.rect(6, 6, 12, 12, 3);
  const straps = [P.poly([[8.5, 6], [9, 2.5], [15, 2.5], [15.5, 6]]), P.poly([[8.5, 18], [9, 21.5], [15, 21.5], [15.5, 18]])];
  const love = heart(12, 12.25, 0.38);
  draw("health-wearable", "健康穿戴设备", ["fitness tracker", "smartwatch health"], [face, ...straps, love], {
    solid: [face],
    holes: [love],
    sec: (h) => h.area(face),
  });
}

{
  const device = P.rect(4, 8, 11, 13, 2.5);
  const screen = P.rect(6.5, 10.5, 6, 3.5, 0.75);
  const medical = cross(9.5, 17.5, 1.5);
  const waves = signal(16.75, 7, 2.5, 5);
  draw("connected-medical-device", "联网医疗设备", ["iot medical device", "smart medical device"], [device, screen, ...medical, ...waves], {
    solid: [device],
    knock: [screen, ...medical],
    sec: (h) => h.area(device),
  });
}

{
  const bubble = P.d("M6 3.5h12A2.5 2.5 0 0 1 20.5 6v9a2.5 2.5 0 0 1-2.5 2.5h-7L6 21v-3.5A2.5 2.5 0 0 1 3.5 15V6A2.5 2.5 0 0 1 6 3.5Z");
  const medical = cross(12, 10.5, 2.75);
  draw("medical-chat", "医疗聊天", ["health chat", "message a doctor"], [bubble, ...medical], {
    solid: [bubble],
    knock: medical,
    sec: (h) => h.area(bubble),
  });
}

{
  const bed = look("medical-bed").stroke;
  const waves = signal(14, 7.5, 2, 4.25);
  const dot = P.dot(14, 7.5, 0.4);
  draw("tele-icu", "远程重症监护", ["remote icu", "virtual intensive care"], [...bed, ...waves, dot], {
    fill: look("medical-bed").fill && ((h) => h.union(look("medical-bed").fill(h), bands(h, [...waves, dot], 2.5))),
    sec: look("medical-bed").secondary,
  });
}

{
  const scope = look("stethoscope").stroke.map((p) =>
    p.t === "circle" ? P.circle(3 + (p.cx - 3) * 0.85, 21 + (p.cy - 21) * 0.85, p.r * 0.85) : T(p.d, { s: 0.85, at: [3, 21] }),
  );
  const waves = signal(17, 6.5, 2.25, 4.5);
  draw("remote-diagnosis", "远程诊断", ["telediagnosis", "remote assessment"], [...scope, ...waves], {
    solid: scope.filter((p) => p.t === "circle"),
  });
}

{
  const house = P.d("M3.5 10.5 12 3.5l8.5 7V19a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z");
  const pulse = P.poly([[6, 14.5], [8.75, 14.5], [10.25, 11.5], [12.75, 18], [14.25, 14.5], [18, 14.5]]);
  draw("home-health-monitoring", "家庭监测", ["home monitoring", "at-home vitals"], [house, pulse], {
    solid: [house],
    knock: [pulse],
    sec: (h) => h.area(house),
  });
}

{
  const page = P.rect(3.5, 5, 17, 15.5, 2.5);
  const header = P.line(3.5, 10, 20.5, 10);
  const rings = [P.line(8, 3, 8, 7), P.line(16, 3, 16, 7)];
  const loop = P.d("M15 15.25a3 3 0 1 1-.9-2.15");
  const head = P.poly([[14.5, 11.25], [14.5, 13.25], [12.5, 13.25]]);
  draw("remote-follow-up", "远程随访", ["follow-up visit", "recurring check-in"], [page, header, ...rings, loop, head], {
    solid: [page],
    knock: [header, loop, head],
    sec: (h) => h.area(page),
  });
}

{
  const top = P.d("M4 11a8 8 0 0 1 14.3-4.9");
  const topHead = P.poly([[18.5, 2.75], [18.5, 6.5], [14.75, 6.5]]);
  const bottom = P.d("M20 13a8 8 0 0 1-14.3 4.9");
  const bottomHead = P.poly([[5.5, 21.25], [5.5, 17.5], [9.25, 17.5]]);
  const love = heart(12, 12, 0.42);
  draw("health-data-sync", "医疗数据同步", ["sync health data", "health records sync"], [top, topHead, bottom, bottomHead, love], {
    solid: [love],
    sec: (h) => h.area(love),
  });
}

{
  const love = heart(10.5, 8.5, 0.5);
  const palm = P.d("M2.5 14h2.75l4.5 2.5H13.5a1.5 1.5 0 0 0 0-3H10.5");
  const hand = P.d("M13.5 16.5l4.5-2.5a1.5 1.5 0 0 1 2 2.25L14.5 20.5H9L5.5 19H2.5");
  const waves = signal(16, 6, 2, 4);
  draw("remote-care", "远程护理", ["remote caregiving", "virtual care"], [love, palm, hand, ...waves], {
    solid: [love],
    sec: (h) => h.area(love),
  });
}

// =====================================================================
// 38. Medical Records
// =====================================================================
{
  const top = P.d("M4 5.5a8 2.75 0 1 0 16 0a8 2.75 0 1 0-16 0");
  const body = P.d("M4 5.5v13a8 2.75 0 0 0 16 0v-13");
  const rim = P.d("M4 5.5a8 2.75 0 0 0 16 0");
  const can = P.d("M4 5.5a8 2.75 0 0 1 16 0v13a8 2.75 0 0 1-16 0Z");
  const medical = cross(12, 13.75, 2.75);
  draw("electronic-health-record", "电子健康档案", ["ehr", "emr", "medical database"], [top, body, ...medical], {
    fill: (h) => h.sub(h.union(h.area(can), bands(h, [top, body], 2.5)), bands(h, [rim, ...medical], 1.5)),
    sec: (h) => h.area(can),
  });
}

{
  const folder = P.d("M3.5 7a2 2 0 0 1 2-2h3.7a2 2 0 0 1 1.5.7l1.3 1.6h6.5a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z");
  const head = P.circle(12, 11.5, 1.75);
  const shoulders = P.d("M8.5 17.5a3.5 3.5 0 0 1 7 0");
  draw("patient-chart", "患者病历", ["patient file", "medical chart"], [folder, head, shoulders], {
    solid: [folder],
    knock: [shoulders],
    holes: [head],
    sec: (h) => h.area(folder),
  });
}

{
  const pad = P.rect(3.5, 4.5, 13, 16.5, 2.5);
  const rings = [P.line(7, 2.75, 7, 6.25), P.line(10, 2.75, 10, 6.25), P.line(13, 2.75, 13, 6.25)];
  const medical = cross(7.75, 11, 1.5);
  const text = [P.line(10.75, 11, 13, 11), P.line(6.5, 15, 10, 15)];
  const pen = P.poly([[18.75, 8.25], [21, 10.5], [14.25, 17.25], [11.25, 18.25], [12.25, 15.25]], true);
  draw("clinical-note", "临床记录", ["doctor note", "progress note"], [pad, ...rings, ...medical, ...text, pen], {
    solid: [pad, pen],
    knock: [...medical, ...text],
    sep: [pen],
    sec: (h) => h.area(pad),
  });
}

{
  const page = P.d(pageD);
  const fold = P.d(foldD);
  const script = rx(8.5, 10, 1);
  draw("prescription-record", "处方记录", ["prescription history", "rx record"], [page, fold, ...script], {
    solid: [page],
    knock: [fold, ...script],
    sec: (h) => h.area(page),
  });
}

{
  const page = P.d(pageD);
  const fold = P.d(foldD);
  const flask = P.d("M10 10v2.75l-3.25 4.75a1.25 1.25 0 0 0 1.05 1.95h8.4a1.25 1.25 0 0 0 1.05-1.95L14 12.75V10");
  const rim = P.line(9, 10, 15, 10);
  draw("lab-report", "实验室报告", ["laboratory report", "test report"], [page, fold, flask, rim], {
    solid: [page],
    knock: [fold, flask, rim],
    sec: (h) => h.area(page),
  });
}

{
  const page = P.d(pageD);
  const fold = P.d(foldD);
  const frame = P.rect(7.5, 11, 9, 7, 1);
  const hills = P.poly([[7.5, 17], [10.5, 14], [12.75, 16.25], [14, 15], [16.5, 17.5]]);
  const sun = P.dot(9.75, 13, 0.35);
  draw("imaging-report", "影像报告", ["radiology report", "scan report"], [page, fold, frame, hills, sun], {
    solid: [page],
    knock: [fold, frame, hills, sun],
    sec: (h) => h.area(page),
  });
}

// Shared base for the record variants below: a page with a medical cross and two text lines.
const recordPage = (() => {
  const page = P.d(pageD);
  const fold = P.d(foldD);
  const medical = cross(9.25, 9.75, 1.75);
  const text = [P.line(8.5, 14, 15.5, 14), P.line(8.5, 17.5, 12.5, 17.5)];
  return base("record-page", "医疗记录", [], [page, fold, ...medical, ...text], {
    solid: [page],
    knock: [fold, ...medical, ...text],
    sec: (h) => h.area(page),
  });
})();

badge(recordPage, [P.line(14.5, 18, 21, 18), P.poly([[18.25, 15.25], [21, 18], [18.25, 20.75]])], {
  name: "discharge-summary",
  tags: tags("discharge-summary", "出院小结", "discharge report", "hospital discharge"),
});

badge(recordPage, "alert", {
  name: "allergy-record",
  tags: tags("allergy-record", "过敏记录", "allergy history", "allergy alert"),
});

{
  const pills = [6, 12, 18].map((y) => P.rect(3, y - 1.5, 6, 3, 1.5));
  const text = [P.line(12, 6, 21, 6), P.line(12, 12, 21, 12), P.line(12, 18, 18, 18)];
  draw("medication-list", "用药清单", ["medicine list", "drug list"], [...pills, ...text], {
    solid: pills,
    sec: (h) => h.union(pills.map((p) => h.area(p))),
  });
}

{
  const board = P.d("M8.5 4.5H7a2.5 2.5 0 0 0-2.5 2.5v12A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 17 4.5h-1.5");
  const clip = P.rect(8.5, 2.5, 7, 4, 1.25);
  const area = P.d("M8.5 4.5H7a2.5 2.5 0 0 0-2.5 2.5v12A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 17 4.5Z");
  const hash = [P.line(10.75, 10, 10, 18), P.line(14.5, 10, 13.75, 18), P.line(8, 12.5, 16.5, 12.5), P.line(7.5, 15.75, 16, 15.75)];
  draw("diagnosis-code", "诊断编码", ["icd code", "diagnostic code"], [board, clip, ...hash], {
    fill: (h) => h.sub(h.union(h.area(area), h.area(clip), bands(h, [board, clip], 2.5)), bands(h, hash, 1.5)),
    sec: (h) => h.area(area),
  });
}

{
  const love = P.d(heartD);
  const bars = [P.line(9, 14.5, 9, 12.5), P.line(12, 14.5, 12, 10.5), P.line(15, 14.5, 15, 12)];
  draw("health-data", "健康数据", ["health metrics", "medical data"], [love, ...bars], {
    solid: [love],
    knock: bars,
    sec: (h) => h.area(love),
  });
}

badge(recordPage, "share", {
  name: "medical-record-share",
  tags: tags("medical-record-share", "医疗记录共享", "share medical record", "record sharing"),
});

badge(recordPage, "lock", {
  name: "medical-privacy",
  tags: tags("medical-privacy", "医疗隐私", "patient privacy", "hipaa"),
});

// =====================================================================
// 39. Insurance & Billing
// =====================================================================
{
  const shield = P.d(shieldD);
  const medical = cross(12, 11.75, 3);
  draw("health-insurance", "医疗保险", ["medical insurance", "health cover plan"], [shield, ...medical], {
    solid: [shield],
    knock: medical,
    sec: (h) => h.area(shield),
  });
}

{
  const card = P.rect(2.5, 4.5, 19, 15, 2.5);
  const medical = cross(7.75, 10, 2);
  const text = [P.line(12.5, 9, 18, 9), P.line(12.5, 12, 16, 12), P.line(6, 15.75, 18, 15.75)];
  draw("insurance-card", "保险卡", ["health insurance card", "member card"], [card, ...medical, ...text], {
    solid: [card],
    knock: [...medical, ...text],
    sec: (h) => h.area(card),
  });
}

const claim = (() => {
  const page = P.d(pageD);
  const fold = P.d(foldD);
  const shield = T(shieldD, { s: 0.42, at: [12, 12], dx: -1.5, dy: -1.25 });
  const medical = cross(10.5, 10.5, 1.2);
  const text = [P.line(8.5, 17.5, 15.5, 17.5)];
  return draw("medical-claim", "医疗理赔", ["insurance claim", "claim form"], [page, fold, shield, ...medical, ...text], {
    solid: [page],
    knock: [fold, shield, ...medical, ...text],
    sec: (h) => h.area(page),
  });
})();

{
  const slip = P.d("M5 21.5V4.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17L16.67 20l-2.34 1.5L12 20l-2.33 1.5L7.33 20Z");
  const medical = cross(9.75, 8, 1.75);
  const text = [P.line(13, 8, 15.5, 8), P.line(8.5, 12.5, 15.5, 12.5), P.line(8.5, 16, 12.5, 16)];
  draw("medical-bill", "医疗账单", ["hospital bill", "medical receipt"], [slip, ...medical, ...text], {
    solid: [slip],
    knock: [...medical, ...text],
    sec: (h) => h.area(slip),
  });
}

{
  const page = P.d(pageD);
  const fold = P.d(foldD);
  const dollar = [P.d("M15.75 12h-2.5a1.6 1.6 0 0 0 0 3.2h.9a1.6 1.6 0 0 1 0 3.2h-2.4"), P.line(13.75, 10.75, 13.75, 12), P.line(13.75, 18.4, 13.75, 19.5)];
  const medical = cross(8.75, 8.25, 1.5);
  draw("medical-invoice", "医疗发票", ["healthcare invoice"], [page, fold, ...dollar, ...medical], {
    solid: [page],
    knock: [fold, ...dollar, ...medical],
    sec: (h) => h.area(page),
  });
}

{
  const front = P.circle(15, 15, 6);
  const back = clipPrims([P.circle(8.5, 8.5, 5.75)], kit.H.disc(15, 15, 7.75));
  const medical = cross(7.5, 7.5, 1.6);
  const dollar = [P.d("M17 12.75h-2.25a1.25 1.25 0 0 0 0 2.5h.5a1.25 1.25 0 0 1 0 2.5H13"), P.line(15, 11.5, 15, 12.75), P.line(15, 17.75, 15, 18.5)];
  draw("copay", "共付额", ["co-payment", "shared cost"], [front, ...back, ...medical, ...dollar], {
    solid: [front],
    knock: dollar,
    sec: (h) => h.area(front),
  });
}

{
  const coin = look("coin").stroke.map((p) =>
    p.t === "circle" ? P.circle(10, 10, 7.25) : P.d(T(p.t === "d" ? p.d : `M${p.pts.map((q) => q.join(" ")).join("L")}`, { s: 0.78, at: [12, 12], dx: -2, dy: -2 }).d),
  );
  const c = base("deductible", "免赔额", [], coin, {
    solid: [coin[0]],
    knock: coin.slice(1),
    sec: (h) => h.area(coin[0]),
  });
  badge(c, "minus", { name: "deductible", tags: tags("deductible", "免赔额", "insurance deductible", "out of pocket") });
}

{
  const loop = P.d("M4.5 12a7.5 7.5 0 1 0 2.2-5.3");
  const head = P.poly([[6.5, 2.75], [6.5, 6.75], [10.5, 6.75]]);
  const dollar = [P.d("M14.25 9.25h-2.75a1.6 1.6 0 0 0 0 3.2h1a1.6 1.6 0 0 1 0 3.2H9.75"), P.line(12, 8, 12, 9.25), P.line(12, 15.65, 12, 16.75)];
  draw("medical-reimbursement", "医疗报销", ["refund", "reimburse expenses"], [loop, head, ...dollar], {
    sec: (h) => h.disc(12, 12, 7.5),
  });
}

{
  const knob = P.d("M9.5 13v-2.4a3.5 3.5 0 1 1 5 0V13");
  const plate = P.rect(4, 13, 16, 5, 1.5);
  const line = P.line(5, 21, 19, 21);
  const medical = cross(12, 8, 1.4);
  const knobArea = P.d("M9.5 13v-2.4a3.5 3.5 0 1 1 5 0V13Z");
  draw("medical-preauthorization", "预授权", ["prior authorization", "pre-approval"], [knob, plate, line, ...medical], {
    fill: (h) => h.sub(h.union(h.area(knobArea), h.area(plate), bands(h, [knob, plate, line], 2.5)), bands(h, medical, 1.5)),
    sec: (h) => h.union(h.area(knobArea), h.area(plate)),
  });
}

{
  const canopy = P.d("M2.5 12a9.5 9.5 0 0 1 19 0c-1.5-1-3.25-1-4.75 0-1.5-1-3.25-1-4.75 0-1.5-1-3.25-1-4.75 0-1.5-1-3.25-1-4.75 0Z");
  const handle = P.d("M12 11.5V19a2 2 0 0 1-4 0");
  const medical = cross(12, 7.25, 2);
  draw("health-coverage", "保险覆盖", ["insurance coverage", "covered care"], [canopy, handle, ...medical], {
    solid: [canopy],
    knock: medical,
    sec: (h) => h.area(canopy),
  });
}

{
  const lid = P.rect(3, 7.5, 18, 4, 1.25);
  const box = P.d("M4.75 11.5v7.75a1.75 1.75 0 0 0 1.75 1.75h11a1.75 1.75 0 0 0 1.75-1.75V11.5Z");
  const ribbon = P.line(12, 7.5, 12, 11.5);
  const bows = [P.d("M12 7.5H8.75a2.25 2.25 0 1 1 0-4.5C11 3 12 7.5 12 7.5"), P.d("M12 7.5h3.25a2.25 2.25 0 1 0 0-4.5C13 3 12 7.5 12 7.5")];
  const medical = cross(12, 16.25, 2.25);
  draw("health-benefit", "医疗福利", ["health perk", "employee health benefit"], [lid, box, ribbon, ...bows, ...medical], {
    solid: [lid, box],
    knock: [ribbon, ...medical],
    sec: (h) => h.union(h.area(lid), h.area(box)),
  });
}

{
  const tag = P.d("M3 5Q3 3 5 3L9.5 3Q11.5 3 12.91 4.41L19.59 11.09Q21 12.5 19.59 13.91L13.91 19.59Q12.5 21 11.09 19.59L4.41 12.91Q3 11.5 3 9.5Z");
  const hole = P.circle(7, 7, 1);
  const hash = [P.line(12, 10, 11.5, 15.5), P.line(15, 10, 14.5, 15.5), P.line(10.25, 11.75, 16.25, 11.75), P.line(10, 14.25, 16, 14.25)];
  draw("medical-billing-code", "医疗账单编码", ["billing code", "cpt code"], [tag, hole, ...hash], {
    solid: [tag],
    knock: hash,
    holes: [hole],
    sec: (h) => h.area(tag),
  });
}

{
  const wallet = P.rect(3, 6.5, 18, 14, 2.5);
  const flap = P.d("M6 6.5l8.6-3.3a1.5 1.5 0 0 1 2 1.4v1.9");
  const medical = cross(12, 13.5, 2.75);
  draw("medical-payment", "医疗支付", ["pay medical bill", "healthcare payment"], [wallet, flap, ...medical], {
    solid: [wallet],
    knock: medical,
    sec: (h) => h.area(wallet),
  });
}

{
  const body = P.rect(5, 2.5, 14, 19, 2);
  const screen = P.rect(7.5, 5, 9, 6, 1);
  const medical = cross(12, 8, 1.5);
  const keys = [9, 12, 15].flatMap((x) => [P.dot(x, 14.5, 0.6), P.dot(x, 18, 0.6)]);
  draw("medical-cost-estimate", "费用估算", ["cost estimate", "price estimate"], [body, screen, ...medical, ...keys], {
    solid: [body],
    knock: [screen, ...medical],
    holes: keys,
    sec: (h) => h.area(body),
  });
}

badge(claim, "x", {
  name: "claim-denied",
  tags: tags("claim-denied", "保险拒付", "denied claim", "claim rejected"),
});

badge(claim, "check", {
  name: "claim-approved",
  tags: tags("claim-approved", "保险批准", "approved claim", "claim accepted"),
});

module.exports = { defs, aliases };
