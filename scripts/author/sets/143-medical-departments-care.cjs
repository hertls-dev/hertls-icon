// Medical & Healthcare — sections 13-16: clinical departments, hospital & clinic spaces, medical professionals,
// and patient care.
const kit = require("../home-kit.cjs")({ category: "medical", lookBelow: 143 });
const { P, H, mk, alias, badge, look, rpolyD, T, tfAll, bands, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const cross = (cx, cy, r = 1.6) => [P.line(cx - r, cy, cx + r, cy), P.line(cx, cy - r, cx, cy + r)];
const solid = (name, zh, outer, details = [], options = {}) =>
  mk(name, tags(name, zh, ...(options.extra ?? [])), [outer, ...details], {
    solid: [outer],
    knock: options.knock ?? [],
    sep: options.sep,
    sec: options.sec,
    fill: options.fill,
  });
/** A def that is only a base for a variant: built with mk, then taken back out of the export list. */
const base = (...args) => {
  const def = mk(...args);
  defs.pop();
  return def;
};
/** Rounded medical-cross outline (a plus with real arm width) centered at (cx, cy). */
const medCross = (cx, cy, arm = 3.25, half = 1.15, r = 0.4) =>
  P.d(
    rpolyD(
      [
        [cx - half, cy - arm], [cx + half, cy - arm], [cx + half, cy - half], [cx + arm, cy - half],
        [cx + arm, cy + half], [cx + half, cy + half], [cx + half, cy + arm], [cx - half, cy + arm],
        [cx - half, cy + half], [cx - arm, cy + half], [cx - arm, cy - half], [cx - half, cy - half],
      ],
      r,
    ),
  );
/** Radiation trefoil sectors around (cx, cy). */
const trefoil = (cx, cy, ro, ri) => {
  const pt = (r, deg) => {
    const a = (deg * Math.PI) / 180;
    return [+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)];
  };
  return [-90, 30, 150].map((c) => {
    const [a0, a1] = [c - 30, c + 30];
    const p0 = pt(ro, a0);
    const p1 = pt(ro, a1);
    const q1 = pt(ri, a1);
    const q0 = pt(ri, a0);
    return P.d(`M${p0[0]} ${p0[1]}A${ro} ${ro} 0 0 1 ${p1[0]} ${p1[1]}L${q1[0]} ${q1[1]}A${ri} ${ri} 0 0 0 ${q0[0]} ${q0[1]}Z`);
  });
};
const heartD = (cx, cy, s = 1) =>
  `M${cx} ${cy + 3 * s}s-${3.25 * s}-${1.9 * s}-${3.25 * s}-${4.3 * s}a${1.75 * s} ${1.75 * s} 0 0 1 ${3.25 * s}-${0.85 * s} ${1.75 * s} ${1.75 * s} 0 0 1 ${3.25 * s} ${0.85 * s}c0 ${2.4 * s}-${3.25 * s} ${4.3 * s}-${3.25 * s} ${4.3 * s}Z`;

// Same 16px concept as an existing drawing: the manifest exposes a second term, not a second drawing.
alias("cancer", "oncology"); // the awareness ribbon is the oncology mark
alias("radiology", "radiology-department"); // radiology is already tagged 放射科
alias("hospital", "hospital-building");
alias("pharmacy", "hospital-pharmacy");
alias("medical-bed", "patient-bed"); // already tagged hospital bed / 病床

// =====================================================================
// 13. Clinical Departments
// =====================================================================
{
  // Anatomical heart with the great vessels: the cardiology mark (heart + ECG is already `healthy`).
  const body = P.d("M11 21.25S3.25 17.1 3.25 11.6a4.1 4.1 0 0 1 7.75-1.9 4.1 4.1 0 0 1 7.75 1.9c0 5.5-7.75 9.65-7.75 9.65Z");
  const aorta = P.d("M11 9.7V6a3 3 0 0 1 6 0v1.5");
  const vessel = P.d("M14 6.25V2.75");
  const branch = P.line(7.25, 7.6, 5.75, 4.25);
  const septum = P.d("M12.5 12.25c.9 2 .6 4.25-1 6");
  mk("cardiology", tags("cardiology", "心内科", "cardiac department", "heart clinic"), [body, aorta, vessel, branch, septum], {
    solid: [body],
    knock: [septum],
    sec: (h) => h.area(body),
  });
}

{
  // Neuron: cell body, dendrites, axon and terminals.
  const soma = P.circle(8.5, 8.5, 3.75);
  const dendrites = [P.line(5.85, 5.85, 3, 3), P.line(4.75, 8.75, 2, 10), P.line(8.75, 4.75, 10, 2), P.line(2.5, 5.75, 3.75, 3.75)];
  const axon = P.d("M11.15 11.15 17.5 17.5");
  const terminals = [P.line(17.5, 17.5, 21.5, 17), P.line(17.5, 17.5, 17, 21.5), P.line(17.5, 17.5, 20.75, 20.75)];
  const nucleus = P.circle(8.5, 8.5, 1.1);
  mk("neurology", tags("neurology", "神经科", "neuron", "nerve cell", "neurological department"), [soma, nucleus, ...dendrites, axon, ...terminals], {
    solid: [soma],
    knock: [nucleus],
    sec: (h) => h.disc(8.5, 8.5, 3.75),
  });
}

{
  // A single bone (diaphysis with double condyles), laid on the diagonal.
  const bone = T("M7.5 10.25h9a2.4 2.4 0 1 1 3.25 1.75 2.4 2.4 0 1 1-3.25 1.75h-9a2.4 2.4 0 1 1-3.25-1.75 2.4 2.4 0 1 1 3.25-1.75Z", { r: -45 });
  solid("orthopedics", "骨科", bone, [], { extra: ["bone", "orthopaedics", "skeletal department"] });
}

badge(look("baby"), [medCross(18, 18, 3.25, 1.15)], {
  name: "pediatrics",
  tags: tags("pediatrics", "儿科", "paediatrics", "child health", "children's clinic"),
});

{
  // Pregnant silhouette in profile.
  const head = P.circle(10.25, 4.25, 2.4);
  const body = P.d("M8 8.75h3.75c1.1 0 1.85.75 1.95 1.85l.05.5c2.6.55 4.5 2.45 4.5 4.65 0 2.35-1.95 3.75-4.5 3.75h-.25V21.5H7.5l.25-5.25-.75-3.5C6.55 10.6 6.9 9.15 8 8.75Z");
  const bump = P.d("M13.75 13.25c1.5.4 2.5 1.35 2.6 2.6");
  mk("obstetrics", tags("obstetrics", "产科", "pregnancy", "maternity", "prenatal care"), [head, body, bump], {
    solid: [head, body],
    knock: [bump],
    sep: [head],
    sec: (h) => h.area(body),
  });
}

{
  // Venus mark with a medical cross inside the ring.
  const ring = P.circle(12, 9, 6);
  const stem = P.line(12, 15, 12, 22);
  const bar = P.line(8.75, 18.75, 15.25, 18.75);
  const med = cross(12, 9, 2);
  mk("gynecology", tags("gynecology", "妇科", "gynaecology", "women's health"), [ring, stem, bar, ...med], {
    solid: [ring],
    knock: med,
    sec: (h) => h.disc(12, 9, 6),
  });
}

badge(look("skin"), "search", {
  name: "dermatology",
  tags: tags("dermatology", "皮肤科", "skin clinic", "skin examination"),
});

badge(look("eye"), [medCross(18, 18, 3.25, 1.15)], {
  name: "ophthalmology",
  tags: tags("ophthalmology", "眼科", "eye clinic", "eye care"),
});

{
  // Ear with a medical cross: ear, nose & throat.
  const ear = P.d("M8.5 10a5.75 5.75 0 0 1 11.5 0c0 3.25-2.5 4.5-3.25 7-.55 1.9-2 3.5-4.25 3.5-1.75 0-3-1-3.5-2.5");
  const helix = P.d("M11.75 10.25a2.5 2.5 0 0 1 5 0c0 1.6-1.6 2.2-1.6 3.6");
  const med = cross(4.75, 6, 2);
  mk("ent-department", tags("ent-department", "耳鼻喉科", "ear nose throat", "otolaryngology", "ENT"), [ear, helix, ...med], {
    sec: (h) => h.areaD("M8.5 10a5.75 5.75 0 0 1 11.5 0c0 3.25-2.5 4.5-3.25 7-.55 1.9-2 3.5-4.25 3.5-1.75 0-3-1-3.5-2.5Z"),
  });
}

// The department mark is the tooth itself (drawn in the dental section): one drawing, two keys.
alias("tooth", "dentistry");

{
  // Psi in a disc: the psychiatry / psychology mark.
  const disc = P.circle(12, 12, 9);
  const cup = P.d("M7.75 7.5v2.25a4.25 4.25 0 0 0 8.5 0V7.5");
  const stem = P.line(12, 6.5, 12, 17.5);
  solid("psychiatry", "精神科", disc, [cup, stem], { knock: [cup, stem], extra: ["psychiatric department", "mental health", "psi"] });
}

{
  // Scalpel on the diagonal, with a medical cross: surgery, and the surgery department (alias).
  const handle = P.d("M3.5 20.5 10 14");
  const blade = P.d("M10 14 16.25 7.75c1.6-1.6 3.6-2.85 4.5-2.5.35.9-.9 2.9-2.5 4.5L12 16Z");
  const med = cross(6, 6, 2.25);
  mk("surgery", tags("surgery", "手术", "surgical operation", "外科", "scalpel"), [handle, blade, ...med], {
    solid: [blade],
    w: 3,
    sec: (h) => h.area(blade),
  });
}

{
  // Star of life with the staff: the emergency-medicine mark (the siren is `emergency`).
  const hw = 2.4;
  const len = 9.75;
  const pts = [];
  for (let k = 0; k < 6; k++) {
    const a = ((-90 + 60 * k) * Math.PI) / 180;
    const [ux, uy, px, py] = [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a)];
    pts.push([12 + len * ux - hw * px, 12 + len * uy - hw * py], [12 + len * ux + hw * px, 12 + len * uy + hw * py]);
    const b = ((-60 + 60 * k) * Math.PI) / 180;
    pts.push([12 + 2 * hw * Math.cos(b), 12 + 2 * hw * Math.sin(b)]);
  }
  const star = P.d(rpolyD(pts.map(([x, y]) => [+x.toFixed(2), +y.toFixed(2)]), 0.6));
  const staff = P.line(12, 6, 12, 18);
  solid("emergency-department", "急诊科", star, [staff], { knock: [staff], extra: ["emergency medicine", "star of life", "A&E"] });
}

{
  // Torso with a stethoscope draped over the chest: the internist's exam (organs-in-torso is `digestive-system`).
  const torsoD = "M7.5 3.5 3.5 8V21h17V8l-4-4.5c-1.25 1.5-2.75 2.25-4.5 2.25S8.75 5 7.5 3.5Z";
  const torso = P.d(torsoD);
  const tubes = P.d("M8.5 6.5v4a3.5 3.5 0 0 0 7 0v-4");
  const hose = P.d("M12 14v2.5a2 2 0 0 0 2 2h.5");
  const piece = P.circle(16.5, 17.5, 1.5);
  mk("internal-medicine", tags("internal-medicine", "内科", "general medicine", "internist"), [torso, tubes, hose, piece], {
    fill: (h) =>
      h.union(
        h.sub(h.union(h.areaD(torsoD), h.band(torso, 2.5)), h.band(tubes, 1.5), h.band(hose, 1.5), h.disc(16.5, 17.5, 2.5)),
        h.disc(16.5, 17.5, 1.5),
      ),
    sec: (h) => h.areaD(torsoD),
  });
}

// =====================================================================
// 14. Hospital & Clinic
// =====================================================================
{
  // Domed community building with a heart.
  const building = P.d("M3.5 21V11a8.5 7.5 0 0 1 17 0v10Z");
  const heart = P.d(heartD(12, 9.75, 0.95));
  const door = P.rect(9.75, 16, 4.5, 5, 1);
  mk("health-center", tags("health-center", "健康中心", "health centre", "community health", "wellness center"), [building, heart, door], {
    solid: [building],
    knock: [heart, door],
  });
}

{
  // Bed under a flashing emergency light.
  const head = P.line(3, 8.5, 3, 20.5);
  const mattress = P.line(3, 16, 21, 16);
  const foot = P.line(21, 16, 21, 20.5);
  const pillow = P.circle(6.75, 13, 1.75);
  const blanket = P.d("M10 16v-2.5a1.5 1.5 0 0 1 1.5-1.5H19a2 2 0 0 1 2 2v2");
  const light = P.d("M13.25 9.5V7a2.75 2.75 0 0 1 5.5 0v2.5Z");
  const rays = [P.line(16, 1.5, 16, 2.25), P.line(11.5, 3.5, 12.1, 4.1), P.line(20.5, 3.5, 19.9, 4.1)];
  mk("emergency-room", tags("emergency-room", "急诊室", "ER", "emergency ward", "casualty"), [head, mattress, foot, pillow, blanket, light, ...rays], {
    solid: [light, pillow],
    sec: (h) => h.union(h.area(light), h.areaD("M10 16v-2.5a1.5 1.5 0 0 1 1.5-1.5H19a2 2 0 0 1 2 2v2Z")),
  });
}

{
  // Surgical lamp over the operating table.
  const mount = P.line(12, 2.5, 12, 5.5);
  const lamp = P.d("M5 9.5a7 4.5 0 0 1 14 0Z");
  const bulbs = [P.dot(9.25, 7.9, 0.3), P.dot(12, 7.25, 0.3), P.dot(14.75, 7.9, 0.3)];
  const head = P.circle(6, 14.25, 1.5);
  const body = P.d("M9 16.5v-.75a1.5 1.5 0 0 1 1.5-1.5h7.5a2 2 0 0 1 2 2v.25");
  const table = P.line(3, 16.5, 21, 16.5);
  const post = P.line(12, 16.5, 12, 21);
  const feet = P.line(8.5, 21, 15.5, 21);
  mk("operating-room", tags("operating-room", "手术室", "operating theatre", "OR", "surgical light"), [mount, lamp, ...bulbs, head, body, table, post, feet], {
    solid: [lamp],
    knock: bulbs,
    sec: (h) => h.area(lamp),
  });
}

{
  // Patient in bed with a bedside monitor above.
  const head = P.line(3, 9.5, 3, 20.5);
  const mattress = P.line(3, 16.5, 21, 16.5);
  const foot = P.line(21, 13.5, 21, 20.5);
  const pillow = P.circle(6.5, 13.75, 1.6);
  const blanket = P.d("M9.75 16.5v-2a1.5 1.5 0 0 1 1.5-1.5h6.25");
  const screen = P.rect(10.5, 2.5, 11, 7.5, 1.5);
  const ecg = P.poly([[12.5, 6.25], [14, 6.25], [15, 4.5], [16.5, 8], [17.5, 6.25], [19.5, 6.25]]);
  mk("intensive-care-unit", tags("intensive-care-unit", "重症监护室", "ICU", "critical care", "intensive care"), [head, mattress, foot, pillow, blanket, screen, ecg], {
    solid: [screen, pillow],
    knock: [ecg],
    sec: (h) => h.area(screen),
  });
}

{
  // Two beds side by side.
  const bed = (x) => [
    P.line(x, 9, x, 20.5),
    P.line(x, 16, x + 9, 16),
    P.line(x + 9, 13.5, x + 9, 20.5),
    P.circle(x + 2.6, 13.4, 1.3),
    P.d(`M${x + 5} 16v-1a1 1 0 0 1 1-1h3`),
  ];
  const left = bed(2);
  const right = bed(13);
  const med = cross(12, 5, 1.75);
  mk("hospital-ward", tags("hospital-ward", "病房", "ward", "patient ward", "hospital room"), [...left, ...right, ...med], {
    solid: [left[3], right[3]],
    sec: (h) => h.union(h.rrect(2, 13.5, 9, 3.5, 0.5), h.rrect(13, 13.5, 9, 3.5, 0.5)),
  });
}

{
  // Erlenmeyer flask beside a test tube.
  const flask = P.d("M6.5 3.5v5.25L2.9 17.7A2 2 0 0 0 4.75 20.5h7.5a2 2 0 0 0 1.85-2.8L10.5 8.75V3.5");
  const flaskArea = P.d("M6.5 3.5v5.25L2.9 17.7A2 2 0 0 0 4.75 20.5h7.5a2 2 0 0 0 1.85-2.8L10.5 8.75V3.5Z");
  const lip = P.line(5, 3.5, 12, 3.5);
  const level = P.line(4.75, 14.5, 12.25, 14.5);
  const tube = P.d("M16.5 3.5v14.25a2 2 0 0 0 4 0V3.5");
  const tubeLip = P.line(15.25, 3.5, 21.75, 3.5);
  const tubeLevel = P.line(16.5, 12, 20.5, 12);
  mk("medical-laboratory", tags("medical-laboratory", "医学实验室", "clinical lab", "laboratory", "medical lab"), [flask, lip, level, tube, tubeLip, tubeLevel], {
    sec: (h) => h.union(h.sub(h.area(flaskArea), h.rrect(0, 0, 24, 14.5, 0)), h.rrect(16.5, 12, 4, 7.75, 1.75)),
  });
}

{
  // Door with the radiation trefoil.
  const door = P.rect(5, 2.5, 14, 19, 1.75);
  const blades = trefoil(12, 9.5, 4.25, 1.6);
  const hub = P.dot(12, 9.5, 0.35);
  const knob = P.dot(15.75, 15.5, 0.35);
  mk("radiology-room", tags("radiology-room", "放射室", "x-ray room", "radiation area", "imaging room"), [door, ...blades, hub, knob], {
    solid: [door],
    knock: [...blades, hub, knob],
    fill: (h) => h.sub(h.area(door), h.union(blades.map((b) => h.area(b)), h.disc(12, 9.5, 0.75), h.disc(15.75, 15.5, 0.85))),
    sec: (h) => h.area(door),
  });
}

{
  // Receptionist behind a counter, service bell on top, cross on the front panel.
  const head = P.circle(15.5, 5.5, 2.25);
  const shoulders = P.d("M11.5 13c.5-2.3 2-3.5 4-3.5s3.5 1.2 4 3.5");
  const counter = P.rect(2.5, 13, 19, 8, 1.75);
  const bell = P.d("M4.5 13a2.75 2.75 0 0 1 5.5 0Z");
  const knob = P.line(7.25, 8.75, 7.25, 9.25);
  const med = cross(12, 17, 1.6);
  mk("medical-reception", tags("medical-reception", "医疗接待处", "reception desk", "front desk", "check-in"), [head, shoulders, counter, bell, knob, ...med], {
    solid: [head, counter, bell],
    knock: med,
    sep: [head],
    sec: (h) => h.area(counter),
  });
}

{
  // Nurse (capped) behind a station counter.
  const head = P.circle(12, 6.75, 2.5);
  const cap = P.d("M8.75 4.5 10.25 2.25h3.5l1.5 2.25");
  const shoulders = P.d("M5.5 13.25c.75-2.5 3.25-3.75 6.5-3.75s5.75 1.25 6.5 3.75");
  const counter = P.rect(2.5, 13.25, 19, 7.75, 1.75);
  const med = cross(12, 17.1, 1.5);
  mk("nurse-station", tags("nurse-station", "护士站", "nurses station", "nursing desk"), [head, cap, shoulders, counter, ...med], {
    solid: [head, counter],
    knock: med,
    sep: [head],
    sec: (h) => h.area(counter),
  });
}

{
  // Row of seats under a wall clock.
  const clock = P.circle(12, 4.5, 2.75);
  const hands = P.poly([[12, 3.25], [12, 4.5], [13, 5.25]]);
  const backs = [P.rect(2.5, 10, 5.5, 6, 1.25), P.rect(9.25, 10, 5.5, 6, 1.25), P.rect(16, 10, 5.5, 6, 1.25)];
  const seat = P.line(2.5, 18, 21.5, 18);
  const legs = [P.line(4.5, 18, 4.5, 21), P.line(19.5, 18, 19.5, 21)];
  mk("medical-waiting-room", tags("medical-waiting-room", "医疗候诊室", "waiting room", "waiting area", "lobby"), [clock, hands, ...backs, seat, ...legs], {
    solid: [clock, ...backs],
    knock: [hands],
    sec: (h) => h.union(backs.map((b) => h.area(b))),
  });
}

{
  // A bed inside a dashed boundary: the isolated room.
  const dashes = [
    P.d("M2.5 6V4.5a2 2 0 0 1 2-2H6"), P.line(10, 2.5, 14, 2.5), P.d("M18 2.5h1.5a2 2 0 0 1 2 2V6"),
    P.line(21.5, 10, 21.5, 14), P.d("M21.5 18v1.5a2 2 0 0 1-2 2H18"), P.line(14, 21.5, 10, 21.5),
    P.d("M6 21.5H4.5a2 2 0 0 1-2-2V18"), P.line(2.5, 14, 2.5, 10),
  ];
  const head = P.line(6.5, 9, 6.5, 17.5);
  const mattress = P.line(6.5, 14.5, 17.5, 14.5);
  const foot = P.line(17.5, 12.5, 17.5, 17.5);
  const pillow = P.circle(9, 12, 1.25);
  mk("isolation-room", tags("isolation-room", "隔离病房", "isolation ward", "quarantine room"), [...dashes, head, mattress, foot, pillow], {
    solid: [pillow],
    sec: (h) => h.rrect(6.5, 11, 11, 3.5, 0.75),
  });
}

{
  // Multi-storey hospital block, shared by the outpatient / inpatient departments.
  const block = P.rect(3, 3, 18, 18, 2);
  const med = cross(12, 8, 2);
  const door = P.rect(5.5, 15, 4.5, 6, 0.75);
  const block2 = base("hospital-block", [], [block, ...med, door], {
    solid: [block],
    knock: [...med, door],
  });
  badge(block2, "clock", {
    name: "outpatient-clinic",
    tags: tags("outpatient-clinic", "门诊部", "outpatient department", "day clinic", "OPD"),
  });
  const bed = [P.line(13.5, 14.5, 13.5, 21.5), P.line(13.5, 19, 22, 19), P.line(22, 17, 22, 21.5), P.circle(16, 16.75, 1)];
  badge(block2, bed, {
    name: "inpatient-department",
    tags: tags("inpatient-department", "住院部", "inpatient ward", "IPD", "admissions ward"),
  });
}

// =====================================================================
// 15. Medical Professionals
// =====================================================================
// One white-coat bust (V lapels, no stethoscope) with the profession's tool in the badge corner.
const coatBust = (() => {
  const head = P.circle(10, 6.5, 3.25);
  const bodyD = "M2.5 21.5v-1.5c0-4.25 3.25-7 7.5-7s7.5 2.75 7.5 7v1.5";
  const body = P.d(bodyD);
  const lapels = [P.line(7, 13.6, 10, 17.25), P.line(13, 13.6, 10, 17.25)];
  return base("coat-bust", [], [head, body, ...lapels], {
    fill: (h) => h.union(h.area(head), h.sub(h.areaD(`${bodyD}Z`), h.union(lapels.map((l) => h.band(l, 1.25))))),
    sec: (h) => h.areaD(`${bodyD}Z`),
  });
})();
const pro = (name, zh, glyph, ...extra) => badge(coatBust, glyph, { name, tags: tags(name, zh, ...extra) });

{
  // Surgeon: cap, mask and scrubs.
  const cap = P.d("M7.75 7.25h8.5c0-2.6-1.9-4.75-4.25-4.75S7.75 4.65 7.75 7.25Z");
  const face = P.d("M7.9 7.25c-.25 2.9 1.4 5 4.1 5s4.35-2.1 4.1-5");
  const mask = P.d("M8.4 9.25h7.2v.5c0 1.5-1.6 2.5-3.6 2.5s-3.6-1-3.6-2.5Z");
  const shoulders = P.d("M4.5 21.5v-1c0-3.5 3-5.75 7.5-5.75s7.5 2.25 7.5 5.75v1");
  const neck = P.poly([[9.5, 15], [12, 17.75], [14.5, 15]]);
  mk("surgeon", tags("surgeon", "外科医生", "surgical doctor", "operating surgeon"), [cap, face, mask, shoulders, neck], {
    fill: (h) =>
      h.union(
        h.area(cap),
        h.sub(h.areaD("M7.9 7.25c-.25 2.9 1.4 5 4.1 5s4.35-2.1 4.1-5Z"), h.band(mask, 1.25)),
        h.sub(h.areaD("M4.5 21.5v-1c0-3.5 3-5.75 7.5-5.75s7.5 2.25 7.5 5.75v1Z"), h.band(neck, 1.25)),
      ),
    sec: (h) => h.union(h.area(cap), h.area(mask)),
  });
}

pro("dentist", "牙医", [P.d("M16.1 14.5c-1.3 0-2.1 1-2.1 2.3 0 1.4.7 2.2 1 3.4.25 1.2.45 2.3 1.2 2.3s.85-2.2 1.8-2.2 1.05 2.2 1.8 2.2.95-1.1 1.2-2.3c.3-1.2 1-2 1-3.4 0-1.3-.8-2.3-2.1-2.3-1 0-1.3.55-1.9.55s-.9-.55-1.9-.55Z")], "dental surgeon", "orthodontist");
pro("pharmacist", "药剂师", [T("M15.5 16h5a2 2 0 0 1 0 4h-5a2 2 0 0 1 0-4Z", { r: -45, at: [18, 18] }), P.line(16.6, 16.6, 19.4, 19.4)], "chemist", "druggist");
pro("paramedic", "急救员", [P.line(18, 14.25, 18, 21.75), P.line(14.75, 16.1, 21.25, 19.9), P.line(14.75, 19.9, 21.25, 16.1)], "EMT", "emergency medical technician", "first responder");
pro("therapist", "治疗师", [P.d("M15.5 14.5h5a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-2.25L16 22v-1.5h-.5A1.5 1.5 0 0 1 14 19v-3a1.5 1.5 0 0 1 1.5-1.5Z")], "counselor", "talk therapy");
pro("radiologist", "放射技师", [...trefoil(18, 18, 4, 1.4), P.dot(18, 18, 0.3)], "radiographer", "x-ray technician");
pro("lab-technician", "检验技师", [P.d("M16.5 14.5v2.75l-2.4 3.9a.9.9 0 0 0 .75 1.35h6.3a.9.9 0 0 0 .75-1.35l-2.4-3.9V14.5"), P.line(15.5, 14.5, 20.5, 14.5)], "lab technologist", "medical technologist");
pro("midwife", "助产士", [P.circle(18, 18.75, 3.25), P.d("M18 15.5c-1-.9-.6-2.25.6-2.25"), P.dot(16.75, 18.5, 0.2), P.dot(19.25, 18.5, 0.2)], "birth attendant", "maternity nurse");
pro("nutritionist", "营养师", [P.d("M18 16.25c-.7-.5-1.5-.6-2.2-.35C14.6 16.3 14 17.5 14 19c0 2.1 1.4 3.5 2.45 3.5.6 0 .85-.25 1.55-.25s.95.25 1.55.25C20.6 22.5 22 21.1 22 19c0-1.5-.6-2.7-1.8-3.1-.7-.25-1.5-.15-2.2.35Z"), P.d("M18 16.25c0-1 .25-1.75 1-2.25")], "dietitian", "diet advisor");
pro("psychologist", "心理医生", [P.d("M14.75 14.75v1.75a3.25 3.25 0 0 0 6.5 0v-1.75"), P.line(18, 14, 18, 22)], "mental health professional", "counselling psychologist", "psi");
pro("veterinarian", "兽医", tfAll(look("paw").stroke, { s: 0.42, at: [12, 12], dx: 6, dy: 6 }), "vet", "animal doctor");
pro("medical-assistant", "医疗助理", [P.rect(14.5, 15, 7, 7, 1.25), P.rect(16.25, 14, 3.5, 2, 0.6), P.line(16.5, 19, 19.5, 19)], "clinical assistant", "healthcare assistant");

// =====================================================================
// 16. Patient & Care
// =====================================================================
{
  // Patient lying in a hospital bed.
  const head = P.line(3, 6, 3, 20.5);
  const mattress = P.line(3, 16, 21, 16);
  const foot = P.line(21, 13.5, 21, 20.5);
  const pillow = P.circle(6.75, 12.75, 1.85);
  const blanket = P.d("M10 16v-2.5a1.5 1.5 0 0 1 1.5-1.5H19a2 2 0 0 1 2 2v2");
  mk("inpatient", tags("inpatient", "住院患者", "hospitalized patient", "patient in bed"), [head, mattress, foot, pillow, blanket], {
    solid: [pillow],
    sec: (h) => h.union(h.disc(6.75, 12.75, 1.85), h.areaD("M10 16v-2.5a1.5 1.5 0 0 1 1.5-1.5H19a2 2 0 0 1 2 2v2Z")),
  });
}

{
  // Walking patient with a medical cross: comes in, goes home the same day.
  const head = P.circle(9.5, 4, 2);
  const torso = P.line(9.5, 7.5, 9, 13.5);
  const legs = [P.poly([[9, 13.5], [11.5, 17], [12.5, 21]]), P.poly([[9, 13.5], [8, 17.5], [5.5, 21]])];
  const arms = [P.line(9.4, 9, 12, 12.5), P.line(9.4, 9, 7, 12.5)];
  const med = cross(18, 6, 2.25);
  mk("outpatient", tags("outpatient", "门诊患者", "walk-in patient", "ambulatory patient"), [head, torso, ...legs, ...arms, ...med], {
    solid: [head],
    sec: (h) => h.union(h.disc(9.5, 4, 2), h.band(torso, 2.5)),
  });
}

{
  // Patient wristband: strap, label plate, barcode.
  const strapL = P.d("M7.5 9H4.5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h3");
  const strapR = P.d("M16.5 9h3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-3");
  const label = P.rect(7.5, 5.5, 9, 13, 2);
  const bars = [P.line(10, 9, 10, 15), P.line(12, 9, 12, 15), P.line(14, 9, 14, 15)];
  mk("patient-id", tags("patient-id", "患者身份", "patient wristband", "ID band", "patient identification"), [strapL, strapR, label, ...bars], {
    solid: [label],
    knock: bars,
    sec: (h) => h.area(label),
  });
}

{
  // Patient beside a vital-signs monitor.
  const head = P.circle(6.5, 11, 2.25);
  const body = P.d("M2 21v-.75c0-2.9 2-4.75 4.5-4.75S11 17.35 11 20.25V21");
  const screen = P.rect(11, 3, 10.5, 9, 1.75);
  const ecg = P.poly([[13, 7.5], [14.75, 7.5], [15.75, 5.25], [17.25, 9.5], [18.25, 7.5], [19.5, 7.5]]);
  const stand = P.line(16.25, 12, 16.25, 21);
  mk("patient-monitoring", tags("patient-monitoring", "患者监护", "vital signs monitor", "bedside monitor"), [head, body, screen, ecg, stand], {
    solid: [head, screen],
    knock: [ecg],
    sep: [head],
    sec: (h) => h.area(screen),
  });
}

{
  // Patient on a wheeled stretcher, moving.
  const pad = P.rect(2.5, 12.5, 19, 3, 1.5);
  const legs = [P.line(6, 15.5, 6, 18), P.line(18, 15.5, 18, 18)];
  const wheels = [P.circle(6, 19.75, 1.5), P.circle(18, 19.75, 1.5)];
  const head = P.circle(6, 9.75, 1.75);
  const body = P.d("M9.5 12.5v-1a1.5 1.5 0 0 1 1.5-1.5h8a2 2 0 0 1 2 2v.5");
  const arrow = [P.line(10, 4.5, 20.5, 4.5), P.poly([[17.75, 2], [20.5, 4.5], [17.75, 7]])];
  mk("patient-transfer", tags("patient-transfer", "患者转运", "stretcher transport", "gurney", "patient transport"), [pad, ...legs, ...wheels, head, body, ...arrow], {
    solid: [head],
    sec: (h) => h.union(h.area(pad), h.disc(6, 9.75, 1.75)),
  });
}

{
  // A person held in an open hand.
  const head = P.circle(12, 4.5, 2.25);
  const shoulders = P.d("M7.75 12.75c0-3 1.9-4.75 4.25-4.75s4.25 1.75 4.25 4.75Z");
  const hand = P.d("M2.5 15h2.25l3.5 2.25h4.25a1.5 1.5 0 0 1 0 3H8.75");
  const palm = P.d("M2.5 21.5h11l6.5-4.5a1.6 1.6 0 0 0-1.75-2.6L13.5 17.25");
  mk("patient-care", tags("patient-care", "患者护理", "care", "nursing care", "patient support"), [head, shoulders, hand, palm], {
    solid: [head, shoulders],
    sep: [head],
    sec: (h) => h.union(h.disc(12, 4.5, 2.25), h.area(shoulders)),
  });
}

{
  // Clipboard with a heart and plan lines.
  const board = P.rect(4, 4.5, 16, 17, 2.5);
  const clip = P.rect(8.5, 2.5, 7, 4, 1.5);
  const heart = P.d(heartD(12, 9.5, 0.9));
  const lines = [P.line(8, 16, 16, 16), P.line(8, 19, 13.5, 19)];
  mk("care-plan", tags("care-plan", "护理计划", "nursing plan", "treatment plan"), [board, clip, heart, ...lines], {
    solid: [board, clip],
    knock: [heart, ...lines],
    sec: (h) => h.area(board),
  });
}

{
  // Carer standing at the side of an occupied bed.
  const carer = P.circle(18.5, 4.25, 2);
  const carerBody = P.d("M15 13v-2.5c0-2.1 1.5-3.5 3.5-3.5s3.5 1.4 3.5 3.5V13");
  const head = P.line(2.5, 10, 2.5, 21);
  const mattress = P.line(2.5, 17, 21.5, 17);
  const foot = P.line(21.5, 15.5, 21.5, 21);
  const pillow = P.circle(5.75, 14.5, 1.6);
  const blanket = P.d("M8.75 17v-1.5a1.5 1.5 0 0 1 1.5-1.5h8.5");
  mk("bedside-care", tags("bedside-care", "床旁护理", "bedside nursing", "point of care"), [carer, carerBody, head, mattress, foot, pillow, blanket], {
    solid: [carer, pillow],
    sep: [carer],
    sec: (h) => h.union(h.disc(18.5, 4.25, 2), h.areaD("M15 13v-2.5c0-2.1 1.5-3.5 3.5-3.5s3.5 1.4 3.5 3.5V13Z")),
  });
}

{
  // Hospital door with a cross; arrow out = discharge, arrow in = admission.
  const frame = P.d("M12.5 7V4.5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 4.5v15A1.5 1.5 0 0 0 5 21h6a1.5 1.5 0 0 0 1.5-1.5V17");
  const med = cross(7.75, 7.25, 1.5);
  const out = [P.line(8.5, 12, 20.5, 12), P.poly([[17.25, 8.75], [20.5, 12], [17.25, 15.25]])];
  const into = [P.line(21, 12, 8.5, 12), P.poly([[11.75, 8.75], [8.5, 12], [11.75, 15.25]])];
  mk("patient-discharge", tags("patient-discharge", "患者出院", "discharge", "leave hospital"), [frame, ...med, ...out], {
    sec: (h) => h.rrect(3.5, 3, 9, 18, 1.5),
  });
  mk("patient-admission", tags("patient-admission", "患者入院", "admission", "hospital admission", "check in"), [frame, ...med, ...into], {
    sec: (h) => h.rrect(3.5, 3, 9, 18, 1.5),
  });
}

{
  // Shield guarding a patient.
  const shield = P.d("M12 2.5 19.5 5.25v6c0 5-3.25 8.5-7.5 10.25C7.75 19.75 4.5 16.25 4.5 11.25v-6Z");
  const head = P.circle(12, 9, 2.25);
  const body = P.d("M8 17c.4-2.4 1.9-3.75 4-3.75s3.6 1.35 4 3.75");
  solid("patient-safety", "患者安全", shield, [head, body], { knock: [head, body], extra: ["patient protection", "safe care"] });
}

{
  // Open book with a medical cross above.
  const left = P.d("M12 9.5c-2-1.5-5-2-8.5-1.5v11.5c3.5-.5 6.5 0 8.5 1.5Z");
  const right = P.d("M12 9.5c2-1.5 5-2 8.5-1.5v11.5c-3.5-.5-6.5 0-8.5 1.5Z");
  const med = medCross(12, 4.25, 2.5, 0.95);
  mk("patient-education", tags("patient-education", "患者教育", "health education", "medical information", "patient guide"), [left, right, med], {
    solid: [med],
    fill: (h) => h.union(h.sub(h.union(h.area(left), h.area(right)), h.band(P.line(12, 9.5, 12, 21), 1.25)), h.area(med)),
    sec: (h) => h.union(h.area(left), h.area(right)),
  });
}

{
  // Parent and child talking with the care team.
  const adult = P.circle(6, 8.5, 2.5);
  const adultBody = P.d("M1.5 19v-.5a4.5 4.5 0 0 1 9 0v.5");
  const child = P.circle(16, 15.5, 1.75);
  const childBody = P.d("M13 21.5v-.25a3 3 0 0 1 6 0v.25");
  const bubble = P.d("M14 2.5h6a1.5 1.5 0 0 1 1.5 1.5v4.5a1.5 1.5 0 0 1-1.5 1.5h-2.5L15 12V10h-1a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 14 2.5Z");
  const med = cross(17, 6.25, 1.5);
  mk("family-consultation", tags("family-consultation", "家属沟通", "family meeting", "talk with relatives"), [adult, adultBody, child, childBody, bubble, ...med], {
    solid: [adult, child, bubble],
    knock: med,
    sec: (h) => h.union(h.disc(6, 8.5, 2.5), h.disc(16, 15.5, 1.75), h.area(bubble)),
  });
}

alias("surgery", "surgery-department");

module.exports = { defs, aliases };
