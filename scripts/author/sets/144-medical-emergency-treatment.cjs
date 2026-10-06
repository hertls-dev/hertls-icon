// Medical & Healthcare — sections 17-20: emergency & first aid, surgery & anesthesia,
// treatment & therapy, and medication & pharmacy.
const kit = require("../home-kit.cjs")({ category: "medical", lookBelow: 143 });
const { P, mk, alias, look, defs, aliases, rp, T, ell, primD, tfAll, withGlyph, add } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const cross = (cx, cy, r = 1.6) => [P.line(cx - r, cy, cx + r, cy), P.line(cx, cy - r, cx, cy + r)];
/** Outline of a plus/cross shape: arm half-width w, half-length l. */
const plusShape = (cx, cy, l, w, r = 0.75) => rp([
  [cx - w, cy - l], [cx + w, cy - l], [cx + w, cy - w], [cx + l, cy - w], [cx + l, cy + w], [cx + w, cy + w],
  [cx + w, cy + l], [cx - w, cy + l], [cx - w, cy + w], [cx - l, cy + w], [cx - l, cy - w], [cx - w, cy - w],
], r);
/** Heart of width ~2s centered horizontally on cx, top notch near cy - 0.55s. */
const heartD = "M12 20.5c-1.2-.7-8.5-5-8.5-10.25a4.25 4.25 0 0 1 8.5-1.6 4.25 4.25 0 0 1 8.5 1.6C20.5 15.5 13.2 19.8 12 20.5Z";
const heartAt = (cx, cy, s) => T(heartD, { s, at: [12, 14], dx: cx - 12, dy: cy - 14 });
/** Rotate prims about (cx, cy). */
const rot = (prims, r, cx = 12, cy = 12) => prims.map((p) => (p.t === "dot" ? p : T(primD(p), { r, at: [cx, cy] })));
/** Head profile facing right (lucide-like), used by anesthesia and speech therapy. */
const profileD = "M5 21v-3.2A7.5 7.5 0 0 1 9.5 4c3.8 0 6.5 2.8 6.5 6.5l1.75 3-1.75.75v2.25a2 2 0 0 1-2 2H12V21";
const lungsD = [
  "M11 8c-1.8-2.8-4.8-2.3-6 1-1.2 3.4-.4 8.7 3.5 10.4 2.2.95 3.5-.8 3.5-3.15Z",
  "M13 8c1.8-2.8 4.8-2.3 6 1 1.2 3.4.4 8.7-3.5 10.4-2.2.95-3.5-.8-3.5-3.15Z",
];
const bolt = (pts) => P.poly(pts);

// Same 16px concept: the manifest exposes a second term, not a second drawing.
alias("medicine", "capsule"); // existing drawing is a two-tone capsule
alias("massage", "physical-therapy"); // "physiotherapy" already resolves to this drawing
alias("ice-pack", "cold-therapy"); // cold compress
alias("medical-treatment", "medical-therapy");

// =====================================================================
// 17. Emergency & First Aid
// =====================================================================
{
  const heart = heartAt(12, 16, 0.8);
  const arms = [P.line(9.5, 2.5, 9.5, 7.5), P.line(14.5, 2.5, 14.5, 7.5)];
  const hands = P.rect(7.5, 7.5, 9, 3.5, 1.75);
  const pulse = P.poly([[7.5, 15.5], [9.75, 15.5], [10.75, 13.75], [12.75, 17.5], [14, 15.5], [16.5, 15.5]]);
  mk("cpr", tags("cpr", "心肺复苏", "cardiopulmonary resuscitation", "chest compressions"), [heart, pulse, ...arms, hands], {
    fill: (h) => h.union(
      h.sub(h.union(h.area(heart), h.band(heart, 2.5)), h.band(pulse, 1.5), h.rrect(5.75, 5.75, 12.5, 7, 3.5)),
      h.rrect(6.25, 6.25, 11.5, 6, 3), ...arms.map((a) => h.band(a, 2.5)),
    ),
    sec: (h) => h.area(heart),
  });
}

{
  const body = P.rect(3, 6.5, 18, 14, 2.5);
  const handle = P.d("M9 6.5V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5");
  const heart = heartAt(8.5, 13.6, 0.42);
  const zap = bolt([[17, 9.5], [14.5, 13.5], [17.5, 13.5], [15, 17.5]]);
  mk("defibrillator", tags("defibrillator", "自动除颤器", "aed", "automated external defibrillator"), [body, handle, heart, zap], {
    solid: [body],
    knock: [heart, zap],
    sec: (h) => h.area(body),
  });
}

{
  // A casualty lying face-up (head and shoulders, crown left), with a rescue breath blown down into the mouth.
  const patient = P.d("M21.5 20.5H8.5a5.25 5.25 0 0 1-.6-10.47L9.75 9.75 11 6.5l1.6 3h1.65c.6 0 .9.35.95 1 .2 1.9 1.1 3 2.8 3h3.5");
  const breath = [P.line(18.25, 2.5, 14.5, 6.75), P.poly([[14.1, 3.9], [14.5, 6.75], [17.35, 6.4]])];
  mk("rescue-breathing", tags("rescue-breathing", "人工呼吸", "mouth to mouth", "rescue breaths"), [patient, ...breath], {
    fill: (h) => h.union(h.area(P.d(`${patient.d}V20.5Z`)), h.band(patient, 2.5), ...breath.map((p) => h.band(p, 2.5))),
    sec: (h) => h.area(P.d(`${patient.d}V20.5Z`)),
  });
}

{
  // An arm ending in a hand, the strap cinched round it and the windlass rod lying across the strap.
  const arm = [P.line(7.5, 2.5, 7.6, 4.25), P.line(16.5, 2.5, 16.4, 4.25), P.d("M7.75 11.75 8 13v4.5a4 4 0 0 0 8 0v-1l2-1.6a1.3 1.3 0 0 0-.2-2.15L16 13l.25-1.25")];
  const band = P.d("M5.5 4.5q6.5 2 13 0v5.25q-6.5 2-13 0Z");
  const rod = P.line(2.5, 10.25, 21.5, 4.25);
  const ends = [P.line(2.5, 10.25, 5.5, 9.3), P.line(18.5, 5.2, 21.5, 4.25)];
  mk("tourniquet", tags("tourniquet", "止血带", "bleeding control", "windlass tourniquet"), [...arm, band, ...ends], {
    fill: (h) => h.union(...arm.map((p) => h.band(p, 2.5)), h.sub(h.union(h.area(band), h.band(band, 2.5)), h.band(rod, 4.75)), h.band(rod, 2.5)),
    sec: (h) => h.area(band),
  });
}

{
  const limb = P.rect(2.5, 6, 19, 6.5, 3.25);
  const board = P.rect(2.5, 15, 19, 3, 1);
  const straps = [P.line(7, 4, 7, 20), P.line(17, 4, 17, 20)];
  mk("medical-splint", tags("medical-splint", "夹板", "splint", "immobilization"), [limb, board, ...straps], {
    fill: (h) => h.union(h.sub(h.union(h.area(limb), h.band(limb, 2.5), h.area(board), h.band(board, 2.5)), ...straps.map((s) => h.band(s, 4.5))), ...straps.map((s) => h.band(s, 2.5))),
    sec: (h) => h.area(limb),
  });
}

{
  const mattress = P.rect(5, 7.5, 14, 3.5, 1.25);
  const poles = P.line(2, 12.5, 22, 12.5);
  const frame = [P.line(7.5, 12.5, 16.5, 19), P.line(16.5, 12.5, 7.5, 19)];
  const wheels = [P.circle(6, 20.5, 1.25), P.circle(18, 20.5, 1.25)];
  mk("stretcher", tags("stretcher", "担架", "gurney", "ambulance cot"), [mattress, poles, ...frame, ...wheels], {
    solid: [mattress, ...wheels],
    sec: (h) => h.area(mattress),
  });
}

{
  const head = P.circle(12, 5.5, 2.75);
  const cape = P.d("M4 21.5 7.5 12c.8-2 2.4-3 4.5-3s3.7 1 4.5 3l3.5 9.5Z");
  const folds = [P.line(12, 12, 10, 18.5), P.line(15, 13, 16, 18)];
  mk("emergency-blanket", tags("emergency-blanket", "急救毯", "foil blanket", "space blanket"), [head, cape, ...folds], {
    solid: [head, cape],
    knock: folds,
    sep: [head],
    sec: (h) => h.area(cape),
  });
}

{
  const tag = rp([[8, 2.5], [16, 2.5], [19, 5.5], [19, 21.5], [5, 21.5], [5, 5.5]], 1.5);
  const hole = P.circle(12, 5.75, 1);
  const medical = cross(12, 10.5, 1.75);
  const strips = [P.line(5, 14.5, 19, 14.5), P.line(5, 18, 19, 18)];
  mk("medical-triage", tags("medical-triage", "分诊", "triage tag", "patient priority"), [tag, hole, ...medical, ...strips], {
    solid: [tag],
    knock: [hole, ...medical, ...strips],
    sec: (h) => h.area(tag),
  });
}

{
  const head = P.circle(12, 5, 2.5);
  const body = P.d("M4.5 21.5v-5c0-3.5 2.75-6 7.5-6s7.5 2.5 7.5 6v5");
  const sling = rp([[7, 14.5], [17, 14.5], [12, 19.5]], 1);
  const strap = P.line(16.5, 14.5, 15.25, 10.75);
  mk("trauma-care", tags("trauma-care", "创伤护理", "injury care", "arm sling"), [head, body, sling, strap], {
    solid: [head, sling],
    sep: [head, sling],
    sec: (h) => h.union(h.area(head), h.area(sling)),
  });
}

{
  const bottle = P.d("M9.5 2.5h5v3l2.5 2.5v11.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2.5-2.5Z");
  const skull = P.circle(12, 11.5, 2);
  const bones = [P.line(9.5, 15.5, 14.5, 19), P.line(14.5, 15.5, 9.5, 19)];
  mk("poison-control", tags("poison-control", "中毒控制", "poison", "toxic substance"), [bottle, skull, ...bones], {
    solid: [bottle],
    knock: [skull, ...bones],
    sec: (h) => h.area(bottle),
  });
}

{
  const big = ell(5.5, 15, 3.25, 2.25, -30);
  const small = ell(9.5, 19.5, 1.75, 2.25, -15);
  const arms = [P.line(8.25, 13.5, 11.5, 11.5), P.line(10.1, 17.25, 11.5, 11.5)];
  const blades = [P.poly([[11.5, 11.5], [15.5, 9.5], [20.5, 4]]), P.poly([[11.5, 11.5], [16, 10.75], [21.25, 7]])];
  const pivot = P.dot(11.5, 11.5, 0.3);
  mk("trauma-shears", tags("trauma-shears", "急救剪", "bandage scissors", "tuff cut shears"), [big, small, ...arms, ...blades, pivot], {
    solid: [big, small],
    sec: (h) => h.union(h.area(big), h.area(small)),
  });
}

{
  const shape = plusShape(14.5, 12, 7, 2.5);
  const speed = [P.line(2, 8.5, 5.5, 8.5), P.line(2.5, 12, 6, 12), P.line(2, 15.5, 5.5, 15.5)];
  mk("emergency-response-medical", tags("emergency-response-medical", "急救响应", "medical emergency response", "rapid response"), [shape, ...speed], {
    solid: [shape],
    sec: (h) => h.area(shape),
  });
}

// =====================================================================
// 18. Surgery & Anesthesia
// =====================================================================
// `surgery` is the scalpel mark in set 143; a masked head would duplicate `surgeon`.
{
  const handle = P.rect(2.5, 11, 10, 2, 1);
  const blade = P.d("M12.5 10.25h2.5c3 0 5.5 1 6.5 1.75-1.75 1.25-4.75 1.75-9 1.75Z");
  const [h1, b1] = rot([handle, blade], -45);
  mk("scalpel", tags("scalpel", "手术刀", "surgical knife", "lancet blade"), [h1, b1], {
    solid: [h1, b1],
    sec: (h) => h.area(b1),
  });
}

{
  const rings = [P.circle(4.5, 8, 2.25), P.circle(4.5, 16, 2.25)];
  const halves = [P.poly([[6.5, 9], [12, 12], [21.5, 12.75]]), P.poly([[6.5, 15], [12, 12], [21.5, 11.25]])];
  const prims = rot([...rings, ...halves], -45);
  mk("surgical-scissors", tags("surgical-scissors", "手术剪", "operating scissors", "mayo scissors"), prims, {
    sec: (h) => h.union(h.area(prims[0]), h.area(prims[1])),
  });
}

{
  const arms = [P.d("M2.5 12 20 9l1.5 1.25"), P.d("M2.5 12 20 15l1.5-1.25")];
  const grips = [P.line(9, 9.25, 9.5, 10.75), P.line(11, 8.9, 11.5, 10.4), P.line(9, 14.75, 9.5, 13.25), P.line(11, 15.1, 11.5, 13.6)];
  const prims = rot([...arms, ...grips], -45);
  mk("surgical-forceps", tags("surgical-forceps", "手术钳", "tweezers", "thumb forceps"), prims.slice(0, 2), {
    sec: (h) => h.union(prims.slice(0, 2).map((p) => h.band(p, 2.5))),
  });
}

{
  const head = T(profileD, { s: 0.85, at: [5, 21] });
  const eye = P.d("M10 11.5c.5.75 1.5.75 2 0");
  const z1 = P.poly([[15.5, 3], [18.5, 3], [15.5, 6], [18.5, 6]]);
  const z2 = P.poly([[19.5, 7.5], [21.5, 7.5], [19.5, 9.5], [21.5, 9.5]]);
  mk("anesthesia", tags("anesthesia", "麻醉", "anaesthesia", "sedation"), [head, eye, z1, z2], {
    fill: (h) => h.union(h.sub(h.area(P.d(`${T(profileD, { s: 0.85, at: [5, 21] }).d}Z`)), h.band(eye, 1.5)), h.band(head, 2.5), h.band(z1, 2.5), h.band(z2, 2.5)),
    sec: (h) => h.area(P.d(`${head.d}Z`)),
  });
}

{
  const mask = P.d("M12 2.5c2.75 0 7 7.5 7 11.25 0 3.5-3 5.25-7 5.25s-7-1.75-7-5.25C5 10 9.25 2.5 12 2.5Z");
  const rim = P.d("M12 6.5c1.5 0 4 4.5 4 7 0 1.75-1.75 2.5-4 2.5s-4-.75-4-2.5c0-2.5 2.5-7 4-7Z");
  const hose = P.d("M12 19v1a1.5 1.5 0 0 0 1.5 1.5h8");
  const straps = [P.line(2.5, 11, 6.25, 11), P.line(17.75, 11, 21.5, 11)];
  mk("anesthesia-mask", tags("anesthesia-mask", "麻醉面罩", "breathing mask", "face mask"), [mask, rim, hose, ...straps], {
    solid: [mask],
    knock: [rim],
    sec: (h) => h.area(mask),
  });
}

{
  const arm = P.line(12, 2.5, 12, 6);
  const dome = P.d("M3 13a9 7 0 0 1 18 0Z");
  const bulbs = [P.circle(7.75, 11, 1.1), P.circle(12, 9.5, 1.1), P.circle(16.25, 11, 1.1)];
  const rays = [P.line(7, 16, 6, 19.5), P.line(12, 16, 12, 20.5), P.line(17, 16, 18, 19.5)];
  mk("surgical-light", tags("surgical-light", "手术灯", "operating lamp", "surgical lamp"), [arm, dome, ...bulbs, ...rays], {
    solid: [dome],
    knock: bulbs,
    sec: (h) => h.area(dome),
  });
}

{
  const top = P.rect(2.5, 7, 19, 3.5, 1.25);
  const seams = [P.line(7, 7, 7, 10.5), P.line(16, 7, 16, 10.5)];
  const column = P.rect(10, 10.5, 4, 8);
  const base = P.rect(5.5, 18.5, 13, 3, 1.25);
  mk("surgical-table", tags("surgical-table", "手术台", "operating table", "surgery table"), [top, ...seams, column, base], {
    solid: [top, column, base],
    knock: seams,
    sec: (h) => h.area(top),
  });
}

{
  const skin = P.rect(2.5, 11, 19, 10, 2.5);
  const cut = P.line(6, 16, 15, 16);
  const handle = P.rect(15.5, 2.5, 2.5, 7.5, 1.25);
  const blade = P.d("M15.5 10h2.5l-1.25 3.5Z");
  const [h1, b1] = rot([handle, blade], 30, 16.75, 9);
  mk("surgical-incision", tags("surgical-incision", "切口", "incision", "surgical cut"), [skin, cut, h1, b1], {
    fill: (h) => h.union(h.sub(h.area(skin), h.band(cut, 1.5), h.band(b1, 4), h.band(h1, 4)), h.area(h1), h.area(b1), h.band(h1, 2.5), h.band(b1, 2.5)),
    sec: (h) => h.area(skin),
  });
}

{
  const cut = P.line(2.5, 15, 15.5, 15);
  const stitches = [P.line(4.5, 12, 6.5, 18), P.line(8.5, 12, 10.5, 18), P.line(12.5, 12, 14.5, 18)];
  const thread = P.d("M14.5 12c1.5-2 2.5-3 4-3");
  const needle = P.d("M18.5 9a3 3 0 0 0 3-3V4.5");
  mk("surgical-sutures", tags("surgical-sutures", "缝合", "stitches", "suture"), [cut, ...stitches, thread, needle], {
    sec: (h) => h.band(cut, 4),
  });
}

{
  const glove = P.d("M7.5 21.5v-3.75l-3.2-4.3a1.6 1.6 0 0 1 2.6-1.9L8.5 13V5a2 2 0 0 1 4 0 2 2 0 0 1 4 0v8.5c0 2.5-.75 3.5-1.5 4.5v3.5");
  const split = P.line(12.5, 5, 12.5, 10.5);
  const cuff = P.line(7.5, 18, 15, 18);
  const spark = P.d("M19.5 2.5c.3 1.6.9 2.2 2.5 2.5-1.6.3-2.2.9-2.5 2.5-.3-1.6-.9-2.2-2.5-2.5 1.6-.3 2.2-.9 2.5-2.5Z");
  mk("sterile-gloves", tags("sterile-gloves", "无菌手套", "surgical gloves", "sterile glove"), [glove, split, cuff, spark], {
    fill: (h) => h.union(h.sub(h.union(h.area(P.d(`${glove.d}Z`)), h.band(glove, 2.5)), h.band(split, 1.5), h.band(cuff, 1.5)), h.area(spark), h.band(spark, 1.5)),
    sec: (h) => h.area(P.d(`${glove.d}Z`)),
  });
}

{
  const housing = P.rect(2.5, 4.5, 13, 6.5, 3.25);
  const grip = P.d("M6.5 11 5.5 19a1.5 1.5 0 0 0 1.5 1.75h2.5A1.5 1.5 0 0 0 11 19.5l.75-8.5");
  const chuck = P.rect(15.5, 6, 2.5, 3.5, 0.75);
  const bit = P.line(18, 7.75, 21.5, 7.75);
  const medical = cross(8.5, 7.75, 1.4);
  mk("surgical-drill", tags("surgical-drill", "外科钻", "bone drill", "orthopedic drill"), [housing, grip, chuck, bit, ...medical], {
    solid: [housing, chuck],
    knock: medical,
    sec: (h) => h.area(housing),
  });
}

{
  const belly = P.d("M2.5 21c0-5.5 4.25-9 9.5-9s9.5 3.5 9.5 9Z");
  const tools = [P.line(4, 3, 9.5, 17), P.line(20, 3, 14.5, 17)];
  const tips = [P.poly([[8.5, 18], [9.5, 17], [10.75, 17.5]]), P.circle(14.25, 17.75, 0.9)];
  const ports = [P.line(5.5, 12.5, 8.5, 11.25), P.line(15.5, 11.25, 18.5, 12.5)];
  mk("laparoscopy", tags("laparoscopy", "腹腔镜", "keyhole surgery", "minimally invasive surgery"), [belly, ...tools, ...tips, ...ports], {
    fill: (h) => h.union(h.sub(h.area(belly), h.band(P.line(5.6, 12.6, 9.5, 17), 1.5), h.band(P.line(18.4, 12.6, 14.5, 17), 1.5), h.band(tips[0], 1.5), h.disc(14.25, 17.75, 1.5)), h.band(P.line(4, 3, 5.4, 11.8), 2.5), h.band(P.line(20, 3, 18.6, 11.8), 2.5), h.band(ports[0], 2.5), h.band(ports[1], 2.5)),
    sec: (h) => h.area(belly),
  });
}

{
  const torso = P.d("M3 21.5v-2.5c0-4 3-6.5 6.5-7h5c3.5.5 6.5 3 6.5 7v2.5Z");
  const heart = heartAt(12, 17.25, 0.38);
  const arrow = [P.line(12, 2.5, 12, 9), P.poly([[9.5, 6.75], [12, 9.25], [14.5, 6.75]])];
  mk("organ-transplant", tags("organ-transplant", "器官移植", "transplant", "organ donation"), [torso, heart, ...arrow], {
    solid: [torso],
    knock: [heart],
    sec: (h) => h.area(torso),
  });
}

{
  const head = P.circle(6, 13.5, 1.75);
  const body = P.d("M9.5 15.5v-1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1");
  const frame = [P.line(2.5, 10, 2.5, 21), P.line(2.5, 15.5, 21.5, 15.5), P.line(21.5, 15.5, 21.5, 21), P.line(2.5, 18.5, 21.5, 18.5)];
  const trend = [P.poly([[8, 8], [11, 5], [13.5, 7], [18, 3]]), P.poly([[15.5, 3], [18, 3], [18, 5.5]])];
  mk("postoperative-recovery", tags("postoperative-recovery", "术后恢复", "post-op recovery", "surgical recovery"), [head, body, ...frame, ...trend], {
    solid: [head, body],
    sec: (h) => h.union(h.area(head), h.area(P.d(`${body.d}Z`))),
  });
}

// =====================================================================
// 19. Treatment & Therapy
// =====================================================================
{
  const heart = heartAt(12, 12.5, 0.95);
  const strip = rot([P.rect(5.5, 10, 13, 4.5, 1.5)], -40, 12, 12.25)[0];
  const pad = rot([P.rect(10, 10.75, 4, 3, 0.5)], -40, 12, 12.25)[0];
  mk("medical-treatment", tags("medical-treatment", "治疗", "treatment", "therapy", "healing"), [heart, strip, pad], {
    fill: (h) => h.union(h.sub(h.union(h.area(heart), h.band(heart, 2.5)), h.band(strip, 1.5)), h.sub(h.area(strip), h.area(pad))),
    sec: (h) => h.area(heart),
  });
}

{
  const pole = P.line(19, 3, 19, 21.5);
  const base = P.line(16, 21.5, 22, 21.5);
  const hanger = P.line(19, 3, 10, 3);
  const hook = P.line(10, 3, 10, 4.5);
  const bag = P.rect(6, 4.5, 8, 9, 2);
  const level = P.line(6, 9, 14, 9);
  const chamber = P.rect(8.75, 14.75, 2.5, 3, 0.75);
  const tube = [P.line(10, 13.5, 10, 14.75), P.d("M10 17.75V19.5a2 2 0 0 0 2 2h1.5")];
  mk("infusion", tags("infusion", "输液", "iv drip", "drip stand"), [pole, base, hanger, hook, bag, level, chamber, ...tube], {
    solid: [bag, chamber],
    knock: [level],
    sec: (h) => h.area(bag),
  });
}

{
  const syr = [
    P.rect(10.5, 3, 5, 9.5, 1.25),
    P.line(13, 3, 13, 1.75),
    P.line(9, 12.5, 17, 12.5),
    P.line(13, 12.5, 13, 16.5),
  ];
  const ticks = [P.line(10.5, 6.5, 12.5, 6.5), P.line(10.5, 9.5, 12.5, 9.5)];
  const prims = rot([...syr, ...ticks], 25, 13, 16.5);
  const arm = P.d("M2.5 17h16a2.5 2.5 0 0 1 0 5h-16");
  mk("injection", tags("injection", "注射", "shot", "intramuscular injection"), [...prims.slice(0, 4), arm, ...prims.slice(4)], {
    solid: [prims[0]],
    knock: prims.slice(4),
    sec: (h) => h.union(h.area(prims[0]), h.area(P.d(`${arm.d}Z`))),
  });
}

{
  const bag = P.rect(3.5, 2.5, 6.5, 7.5, 2);
  const level = P.line(3.5, 6, 10, 6);
  const tube = P.d("M6.75 10v3.25a2.25 2.25 0 0 0 2.25 2.25h2");
  const tape = P.rect(11, 14.5, 5, 4, 1);
  const arm = P.d("M2.5 18h16.5a2 2 0 0 1 0 4H2.5");
  mk("intravenous-therapy", tags("intravenous-therapy", "静脉治疗", "iv therapy", "intravenous line"), [bag, level, tube, arm, tape], {
    solid: [bag, tape],
    knock: [level],
    sep: [tape],
    sec: (h) => h.union(h.area(bag), h.area(P.d(`${arm.d}Z`))),
  });
}

{
  const kidney = P.d("M7 3.5C4.25 3.5 2.75 6.5 2.75 10S4.25 16.5 7 16.5c2 0 3-1.25 3-2.75 0-1.25-1-1.75-1-3.75s1-2.5 1-3.75c0-1.5-1-2.75-3-2.75Z");
  const filter = P.rect(16, 3, 5, 18, 2);
  const caps = [P.line(16, 6.5, 21, 6.5), P.line(16, 17.5, 21, 17.5)];
  const tubes = [P.line(10, 7.5, 16, 7.5), P.d("M9.75 13.25H12a1.5 1.5 0 0 1 1.5 1.5v.5a1.5 1.5 0 0 0 1.5 1.5h1")];
  mk("dialysis", tags("dialysis", "透析", "hemodialysis", "kidney dialysis"), [kidney, filter, ...caps, ...tubes], {
    solid: [kidney, filter],
    knock: caps,
    sec: (h) => h.union(h.area(kidney), h.area(filter)),
  });
}

{
  const gantry = P.d("M21 21.5V5.5A3 3 0 0 0 18 2.5h-3");
  const head = P.rect(8, 2.5, 7, 4.5, 1.5);
  const beam = [P.line(10, 7, 8.5, 12.5), P.line(13, 7, 14.5, 12.5)];
  const table = P.line(2.5, 17.5, 17.5, 17.5);
  const patient = [P.circle(4.5, 14.5, 1.5), P.line(7.5, 14.5, 16, 14.5)];
  const legs = P.line(10, 17.5, 10, 21.5);
  mk("radiation-therapy", tags("radiation-therapy", "放射治疗", "radiotherapy", "linear accelerator"), [gantry, head, ...beam, table, ...patient, legs], {
    solid: [head, patient[0]],
    sec: (h) => h.union(h.area(head), h.area(P.d("M10 7 8.5 12.5h6L13 7Z"))),
  });
}

{
  const bag = P.d("M5.5 4.5h13v9.5a4 4 0 0 1-4 4h-5a4 4 0 0 1-4-4Z");
  const hanger = P.circle(12, 2.75, 1);
  const outlet = P.line(12, 18, 12, 21.5);
  const cell = P.circle(12, 10.75, 2);
  const spikes = [P.line(12, 6.75, 12, 7.25), P.line(12, 14.25, 12, 14.75), P.line(8, 10.75, 8.5, 10.75), P.line(15.5, 10.75, 16, 10.75)];
  mk("chemotherapy", tags("chemotherapy", "化疗", "chemo", "cancer drug infusion"), [bag, hanger, outlet, cell, ...spikes], {
    solid: [bag],
    knock: [cell, ...spikes],
    sec: (h) => h.area(bag),
  });
}

{
  const tank = P.d("M3.5 21.5V11a3.5 3.5 0 0 1 7 0v10.5Z");
  const valve = P.rect(5.5, 4.5, 3, 3, 0.75);
  const ring = P.line(3.5, 15, 10.5, 15);
  const tube = P.d("M8.5 6h4.5c2 0 3 1 3 3v3");
  const mask = rp([[16, 12], [20.5, 19.5], [11.5, 19.5]], 1.75);
  mk("oxygen-therapy", tags("oxygen-therapy", "氧疗", "oxygen cylinder"), [tank, valve, ring, tube, mask], {
    solid: [tank, valve],
    knock: [ring],
    sec: (h) => h.union(h.area(tank), h.area(mask)),
  });
}

{
  const pad = P.rect(4.5, 4.5, 15, 15, 3);
  const medical = cross(12, 12, 2.75);
  const tapes = [P.line(2.5, 8, 8, 2.5), P.line(16, 21.5, 21.5, 16)];
  mk("wound-care", tags("wound-care", "伤口护理", "wound dressing", "gauze pad"), [pad, ...medical, ...tapes], {
    solid: [pad],
    knock: medical,
    sep: tapes,
    sec: (h) => h.area(pad),
  });
}

{
  const hand = [
    P.d("M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"),
    P.d("m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.9l-4.2 3.9"),
    P.line(2, 16, 7, 21),
  ];
  const piece = P.d("M9 3.5h2.25a1.5 1.5 0 1 1 3 0h2.25v2.25a1.5 1.5 0 1 1 0 3V9H9V6.75a1.5 1.5 0 1 0 0-3Z");
  mk("occupational-therapy", tags("occupational-therapy", "作业治疗", "daily living skills"), [...hand, piece], {
    solid: [piece],
    sec: (h) => h.area(piece),
  });
}

{
  const head = T(profileD, { s: 0.85, at: [5, 21] });
  const bubble = P.d("M15 2.5h5a1.75 1.75 0 0 1 1.75 1.75v4a1.75 1.75 0 0 1-1.75 1.75h-2.5l-2.5 2v-2a1.75 1.75 0 0 1-1.75-1.75v-4A1.75 1.75 0 0 1 15 2.5Z");
  const bars = [P.line(15.75, 5.25, 15.75, 7.25), P.line(17.5, 4.5, 17.5, 8), P.line(19.25, 5.25, 19.25, 7.25)];
  mk("speech-therapy", tags("speech-therapy", "言语治疗", "speech-language therapy", "speech pathology"), [head, bubble, ...bars], {
    fill: (h) => h.union(h.area(P.d(`${head.d}Z`)), h.band(head, 2.5), h.sub(h.union(h.area(bubble), h.band(bubble, 2.5)), ...bars.map((b) => h.band(b, 1.25)))),
    sec: (h) => h.union(h.area(P.d(`${head.d}Z`)), h.area(bubble)),
  });
}

{
  const lungs = lungsD.map((d) => T(d, { s: 0.8, at: [12, 20], dx: -3.5 }));
  const airway = [P.line(8.5, 3.5, 8.5, 9.5)];
  const wind = [P.d("M15 7h4.5a2 2 0 1 0-2-2"), P.d("M15 11h6"), P.d("M15 15h3.5a2 2 0 1 1-2 2")];
  mk("respiratory-therapy", tags("respiratory-therapy", "呼吸治疗", "breathing therapy", "pulmonary therapy"), [...airway, ...lungs, ...wind], {
    solid: lungs,
    sec: (h) => h.union(h.area(lungs[0]), h.area(lungs[1])),
  });
}

{
  const bottle = P.rect(4.5, 8, 15, 13.5, 3);
  const neck = P.rect(9.5, 4.5, 5, 3.5, 0.75);
  const cap = P.line(8.5, 3, 15.5, 3);
  const waves = [9, 12, 15].map((x) => P.d(`M${x} 11.5c-1 1 -1 2 0 3s1 2 0 3`));
  mk("heat-therapy", tags("heat-therapy", "热疗", "heat pack", "hot water bottle"), [bottle, neck, cap, ...waves], {
    solid: [bottle, neck],
    knock: waves,
    sec: (h) => h.area(bottle),
  });
}

// =====================================================================
// 20. Medication & Pharmacy
// =====================================================================
const capsuleAt = (cx, cy, len, w, r) => {
  const body = T(primD(P.rect(cx - len / 2, cy - w / 2, len, w, w / 2)), { r, at: [cx, cy] });
  const mid = T(`M${cx} ${cy - w / 2}V${cy + w / 2}`, { r, at: [cx, cy] });
  return { body, mid };
};

{
  const cap = capsuleAt(8.5, 8.5, 11, 5, -45);
  const tab = P.circle(16, 16, 4.75);
  const score = P.line(12.6, 19.4, 19.4, 12.6);
  mk("medication", tags("medication", "药物", "medicine", "drugs"), [cap.body, cap.mid, tab, score], {
    fill: (h) => h.union(h.sub(h.union(h.area(cap.body), h.band(cap.body, 2.5)), h.band(cap.mid, 1.5), h.disc(16, 16, 6.5)), h.sub(h.disc(16, 16, 5.75), h.band(score, 1.5))),
    sec: (h) => h.union(h.area(cap.body), h.area(tab)),
  });
}

{
  // An oval tablet scored across its short axis, with a small round pill beside it.
  const oval = ell(9.5, 9.5, 7, 4.5, -35);
  const score = P.line(7.6, 6.75, 11.4, 12.25);
  const small = P.circle(17.5, 17.5, 3.5);
  mk("pill", tags("pill", "药丸", "round pill", "tablet"), [oval, score, small], {
    solid: [oval, small],
    knock: [score],
    sec: (h) => h.union(h.area(oval), h.area(small)),
  });
}

{
  const top = ell(12, 9, 9, 4.5);
  const side = P.d("M3 9v5c0 2.5 4 4.5 9 4.5s9-2 9-4.5V9");
  const score = P.line(8, 9, 16, 9);
  mk("medical-tablet", tags("medical-tablet", "片剂", "tablet", "pill tablet"), [top, side, score], {
    fill: (h) => h.sub(h.union(h.area(P.d("M3 9a9 4.5 0 0 1 18 0v5c0 2.5-4 4.5-9 4.5S3 16.5 3 14Z")), h.band(side, 2.5), h.band(top, 2.5)), h.band(P.d("M3 9.25c0 2.5 4 4.5 9 4.5s9-2 9-4.5"), 1.5), h.band(score, 1.5)),
    sec: (h) => h.area(top),
  });
}

const prescriptionDef = (() => {
  const doc = P.d("M6.5 2.5h8l4.5 4.5v12.5a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z");
  const r = P.d("M8 18.5v-9h3.25a2.25 2.25 0 0 1 0 4.5H8");
  const x = [P.line(10.5, 14, 15.5, 19), P.line(16, 15, 12.5, 18.5)];
  return mk("prescription", tags("prescription", "处方", "rx", "prescription form"), [doc, r, ...x], {
    solid: [doc],
    knock: [r, ...x],
    sec: (h) => h.area(doc),
  });
})();

{
  const cap = P.rect(5.5, 2.5, 13, 4, 1);
  const body = P.rect(6.5, 6.5, 11, 15, 2);
  const label = P.rect(8.5, 10, 7, 7.5, 1);
  const medical = cross(12, 13.75, 1.6);
  mk("medicine-bottle", tags("medicine-bottle", "药瓶", "pill bottle", "prescription bottle"), [cap, body, label, ...medical], {
    solid: [cap, body],
    knock: [label, ...medical],
    sep: [cap],
    sec: (h) => h.area(body),
  });
}

{
  const card = P.rect(4.5, 2.5, 15, 19, 2.5);
  const blisters = [7, 12, 17].flatMap((y) => [P.circle(9, y, 1.75), P.circle(15, y, 1.75)]);
  mk("blister-pack", tags("blister-pack", "泡罩包装", "blister strip", "pill blister"), [card, ...blisters], {
    solid: [card],
    knock: blisters,
    sec: (h) => h.area(card),
  });
}

{
  const cup = P.d("M4.5 8.5h12l-1.5 13H6Z");
  const ticks = [P.line(11, 12, 13.75, 12), P.line(11, 15, 13.75, 15), P.line(11, 18, 13.75, 18)];
  const pill = capsuleAt(17.5, 4.5, 7, 3.5, -35);
  mk("medical-dose", tags("medical-dose", "剂量", "dose", "dosage cup"), [cup, ...ticks, pill.body, pill.mid], {
    fill: (h) => h.union(h.sub(h.union(h.area(cup), h.band(cup, 2.5)), ...ticks.map((t) => h.band(t, 1.5))), h.sub(h.union(h.area(pill.body), h.band(pill.body, 2.5)), h.band(pill.mid, 1.25))),
    knock: ticks,
    sec: (h) => h.area(cup),
  });
}

{
  const cal = P.rect(3, 4.5, 18, 17, 2.5);
  const rings = [P.line(8, 2.5, 8, 6), P.line(16, 2.5, 16, 6)];
  const header = P.line(3, 9.5, 21, 9.5);
  const cap = capsuleAt(12, 15.5, 9, 4, -30);
  mk("dosage-schedule", tags("dosage-schedule", "用药计划", "medication schedule", "dosing calendar"), [cal, ...rings, header, cap.body, cap.mid], {
    fill: (h) => h.union(h.sub(h.union(h.area(cal), h.band(cal, 2.5)), h.band(header, 1.5), h.band(cap.body, 1.5), h.band(cap.mid, 1.5)), h.band(rings[0], 2.5), h.band(rings[1], 2.5)),
    sec: (h) => h.area(cal),
  });
}

{
  const glyph = [P.d("M21.25 18a3.25 3.25 0 1 1-1.1-2.45"), P.poly([[20.5, 13.25], [20.5, 15.75], [18, 15.75]])];
  add(withGlyph(prescriptionDef, glyph, { name: "prescription-refill", tags: tags("prescription-refill", "续方", "refill", "repeat prescription") }));
}

{
  const vial = P.rect(2.5, 13.5, 7, 8, 1.5);
  const stopper = P.rect(3.5, 10.5, 5, 3, 0.75);
  const level = P.line(2.5, 17.5, 9.5, 17.5);
  const syr = [
    P.line(6, 11.5, 9.5, 11.5),
    P.rect(9.5, 9.5, 6.5, 4, 1),
    P.line(16, 11.5, 18.5, 11.5),
    P.line(18.5, 9.75, 18.5, 13.25),
    P.line(9.5, 8.75, 9.5, 14.25),
  ];
  const s = rot(syr, -45, 6, 11.5);
  mk("vaccine", tags("vaccine", "疫苗", "vaccination", "immunization"), [vial, stopper, level, ...s], {
    solid: [vial, stopper, s[1]],
    knock: [level],
    sep: [stopper],
    sec: (h) => h.union(h.area(vial), h.area(s[1])),
  });
}

{
  const body = P.rect(5.5, 9.5, 11, 5, 2);
  const cap = P.rect(2, 10, 3.5, 4, 1);
  const window = P.rect(8, 11, 3.5, 2, 0.5);
  const dial = P.rect(16.5, 10, 3, 4, 0.75);
  const button = P.line(19.5, 12, 21.75, 12);
  const prims = rot([body, cap, window, dial, button], -40);
  mk("insulin", tags("insulin", "胰岛素", "insulin pen", "diabetes injection"), prims, {
    solid: [prims[0], prims[1], prims[3]],
    knock: [prims[2]],
    sec: (h) => h.area(prims[0]),
  });
}

{
  const canister = P.rect(6.5, 2.5, 5, 7.5, 1.5);
  const body = P.d("M5 9h8.5v6.5h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z");
  const puff = [P.dot(21.5, 15.5, 0.3), P.dot(21.75, 19, 0.3)];
  mk("inhaler", tags("inhaler", "吸入器", "asthma inhaler", "metered dose inhaler"), [canister, body, ...puff], {
    solid: [canister, body],
    sep: [canister],
    sec: (h) => h.area(body),
  });
}

{
  const bottle = P.d("M9 2.5h6v4l-1.5 1.5L12 10.5 10.5 8 9 6.5Z");
  const drop = P.d("M12 12c.9 1 1.5 1.75 1.5 2.3a1.5 1.5 0 1 1-3 0c0-.55.6-1.3 1.5-2.3Z");
  const eye = P.d("M2.5 18.5c2.5-2.75 5.75-4 9.5-4s7 1.25 9.5 4c-2.5 2.5-5.75 3-9.5 3s-7-.5-9.5-3Z");
  const pupil = P.circle(12, 18.75, 1.5);
  mk("eye-drops", tags("eye-drops", "眼药水", "eye drop", "ophthalmic drops"), [bottle, drop, eye, pupil], {
    fill: (h) => h.union(h.area(bottle), h.band(bottle, 2.5), h.area(drop), h.sub(h.union(h.area(eye), h.band(eye, 2.5)), h.band(pupil, 1.5)), h.disc(12, 18.75, 0.6)),
    sec: (h) => h.union(h.area(bottle), h.area(eye)),
  });
}

{
  const tube = P.d("M3.5 7.5 13 8.5l3 2v3l-3 2-9.5 1Z");
  const crimp = P.line(3.5, 6.5, 3.5, 17.5);
  const nozzle = P.rect(16, 10.75, 1.5, 2.5, 0.5);
  const capR = P.rect(17.5, 9.5, 4, 5, 1);
  const medical = cross(9, 12, 1.6);
  const prims = rot([tube, crimp, nozzle, capR, ...medical], -20);
  mk("ointment", tags("ointment", "药膏", "cream", "topical medicine"), prims, {
    solid: [prims[0], prims[3]],
    knock: prims.slice(4),
    sec: (h) => h.area(prims[0]),
  });
}

{
  const cap = capsuleAt(9, 15, 12, 5.5, -45);
  const bug = P.circle(17, 7, 3.25);
  const dots = [P.dot(16, 6.5, 0.3), P.dot(18, 7.75, 0.3)];
  const cilia = [P.line(17, 2, 17, 2.5), P.line(21.75, 7, 22, 7), P.line(13.75, 3.75, 13.4, 3.4), P.line(20.25, 3.75, 20.6, 3.4)];
  mk("antibiotic", tags("antibiotic", "抗生素", "antibacterial", "antibiotics"), [cap.body, cap.mid, bug, ...dots, ...cilia], {
    fill: (h) => h.union(h.sub(h.union(h.area(cap.body), h.band(cap.body, 2.5)), h.band(cap.mid, 1.5)), h.sub(h.disc(17, 7, 4.5), h.disc(16, 6.5, 0.55), h.disc(18, 7.75, 0.55)), ...cilia.map((c) => h.band(c, 2.5))),
    sec: (h) => h.union(h.area(cap.body), h.area(bug)),
  });
}

{
  // A capsule with a pain bolt beside it.
  const cap = capsuleAt(8.5, 15.5, 12, 5.5, -45);
  const zap = bolt([[20.5, 2.5], [15.5, 8.5], [19.75, 8.5], [16.5, 13.75]]);
  mk("painkiller", tags("painkiller", "止痛药", "pain relief", "analgesic"), [cap.body, cap.mid, zap], {
    fill: (h) => h.union(h.sub(h.union(h.area(cap.body), h.band(cap.body, 2.5)), h.band(cap.mid, 1.5)), h.band(zap, 2.5)),
    sec: (h) => h.area(cap.body),
  });
}

module.exports = { defs, aliases };
