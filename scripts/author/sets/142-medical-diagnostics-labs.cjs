// Medical & Healthcare — sections 09-12: diagnosis, imaging, laboratory tests, and sample collection.
const kit = require("../home-kit.cjs")({ category: "medical", lookBelow: 142 });
const { P, mk, alias, badge, look, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const cross = (cx, cy, r = 1.6) => [P.line(cx - r, cy, cx + r, cy), P.line(cx, cy - r, cx, cy + r)];
const check = (x, y, s = 1) => P.poly([[x - 2 * s, y], [x - 0.5 * s, y + 1.5 * s], [x + 2.5 * s, y - 2 * s]]);
const question = (x, y, s = 1) => [
  P.d(`M${x - 1.5 * s} ${y - 1.25 * s}a${1.75 * s} ${1.75 * s} 0 1 1 ${2.2 * s} ${1.65 * s}c-${0.7 * s} ${0.3 * s}-${0.9 * s} ${0.75 * s}-${0.9 * s} ${1.25 * s}`),
  P.dot(x + 0.7 * s, y + 2.3 * s, 0.18 * s),
];
const snowflake = (cx, cy, r = 3.2) => [0, 60, 120].flatMap((deg) => {
  const a = (deg * Math.PI) / 180;
  const dx = r * Math.cos(a);
  const dy = r * Math.sin(a);
  return [P.line(cx - dx, cy - dy, cx + dx, cy + dy)];
});
const scanCorners = [
  P.d("M3.5 8V6A2.5 2.5 0 0 1 6 3.5h2"),
  P.d("M16 3.5h2A2.5 2.5 0 0 1 20.5 6v2"),
  P.d("M20.5 16v2a2.5 2.5 0 0 1-2.5 2.5h-2"),
  P.d("M8 20.5H6A2.5 2.5 0 0 1 3.5 18v-2"),
];
const torsoD = "M7 4.25 4.5 8.75V21h15V8.75L17 4.25c-1.5 1.25-3.2 1.75-5 1.75s-3.5-.5-5-1.75Z";
const lungsD = [
  "M11 8c-1.8-2.8-4.8-2.3-6 1-1.2 3.4-.4 8.7 3.5 10.4 2.2.95 3.5-.8 3.5-3.15Z",
  "M13 8c1.8-2.8 4.8-2.3 6 1 1.2 3.4.4 8.7-3.5 10.4-2.2.95-3.5-.8-3.5-3.15Z",
];
const dropD = "M12 2.75c3.6 4.2 6.25 7.6 6.25 11.25a6.25 6.25 0 0 1-12.5 0C5.75 10.35 8.4 6.95 12 2.75Z";
const solid = (name, zh, outer, details = [], options = {}) =>
  mk(name, tags(name, zh, ...(options.extra ?? [])), [outer, ...details], {
    solid: [outer],
    knock: options.knock ?? [],
    sec: options.sec,
    fill: options.fill,
  });
const tubeAt = (x = 8.5, width = 7, top = 3, bottom = 21, liquid = 13) => {
  const r = width / 2;
  const d = `M${x} ${top}V${bottom - r}a${r} ${r} 0 0 0 ${width} 0V${top}`;
  return {
    body: P.d(d),
    area: P.d(`${d}Z`),
    rim: P.line(x - 1.25, top, x + width + 1.25, top),
    level: P.line(x, liquid, x + width, liquid),
  };
};

// Same 16px concept: the manifest exposes a second term, not a second drawing.
alias("physical-exam", "clinical-examination");
alias("centrifuge", "medical-centrifuge");

// =====================================================================
// 09. Examination & Diagnosis
// =====================================================================
{
  const head = P.circle(12, 4.75, 2.15);
  const shoulders = P.d("M5.5 21v-4.5c0-3.5 2.5-5.75 6.5-5.75s6.5 2.25 6.5 5.75V21");
  const scope = P.d("M8.5 13v2.5a3.5 3.5 0 0 0 7 0V13M15.5 15.5h1.5v1.5");
  const chest = P.circle(17, 18.25, 1.25);
  mk("physical-exam", tags("physical-exam", "体格检查", "physical examination", "medical exam"), [head, shoulders, scope, chest], {
    solid: [head, chest],
    sep: [head],
    sec: (h) => h.union(h.area(head), h.band(shoulders, 2.5)),
  });
}

{
  const board = P.rect(3.5, 4.5, 17, 16, 2.5);
  const clip = P.rect(8.5, 2.5, 7, 4, 1.5);
  const medical = cross(9, 11, 1.8);
  const result = check(15.5, 15.5, 0.9);
  mk("diagnosis", tags("diagnosis", "诊断", "clinical diagnosis", "medical finding"), [board, clip, ...medical, result], {
    solid: [board, clip],
    knock: [...medical, result],
    sec: (h) => h.area(board),
  });
}

{
  const origin = P.circle(12, 5, 2.5);
  const medical = cross(12, 5, 1.25);
  const branch = [P.line(12, 7.5, 12, 11), P.poly([[12, 11], [7, 15], [7, 17]]), P.poly([[12, 11], [17, 15], [17, 17]])];
  const left = P.circle(7, 19, 2.5);
  const right = P.circle(17, 19, 2.5);
  const yes = check(7, 19, 0.55);
  const maybe = question(16.6, 18.6, 0.55);
  mk("differential-diagnosis", tags("differential-diagnosis", "鉴别诊断", "differential", "diagnostic alternatives"), [origin, ...medical, ...branch, left, right, yes, ...maybe], {
    solid: [origin, left, right],
    knock: [...medical, yes, ...maybe],
    sec: (h) => h.union(h.area(origin), h.area(left), h.area(right)),
  });
}

badge(look("medical-record"), "clock", {
  name: "medical-history",
  tags: tags("medical-history", "病史", "clinical history", "patient history"),
});

{
  const board = P.rect(3.5, 4.5, 17, 16, 2.5);
  const clip = P.rect(8.5, 2.5, 7, 4, 1.5);
  const rows = [P.circle(7, 10, 0.8), P.circle(7, 14, 0.8), P.circle(7, 18, 0.8), P.line(10, 10, 17, 10), P.line(10, 14, 15, 14)];
  const done = check(15.5, 18, 0.75);
  mk("symptom-checker", tags("symptom-checker", "症状检查器", "symptom assessment", "triage questionnaire"), [board, clip, ...rows, done], {
    solid: [board, clip],
    knock: [...rows, done],
    sec: (h) => h.area(board),
  });
}

{
  const torso = P.d(torsoD);
  const navel = P.circle(12, 13.5, 0.65);
  const leftHand = P.d("M3 12c2.5-1.5 4.5-.5 6 1.25l2 2.25-2.25 2.25-2-1.75-3.75 1");
  const rightHand = P.d("M21 12c-2.5-1.5-4.5-.5-6 1.25l-2 2.25 2.25 2.25 2-1.75 3.75 1");
  mk("palpation", tags("palpation", "触诊", "physical touch examination", "abdominal palpation"), [torso, navel, leftHand, rightHand], {
    solid: [torso],
    knock: [navel, leftHand, rightHand],
    sec: (h) => h.area(torso),
  });
}

{
  const lungs = lungsD.map((d) => P.d(d));
  const airway = [P.line(12, 3, 12, 9), P.d("M12 8 9.5 11"), P.d("M12 8 14.5 11")];
  const scope = [P.d("M4.5 3.5v3a3 3 0 0 0 6 0v-3"), P.line(7.5, 9.5, 7.5, 13), P.d("M7.5 13c0 4 3 6 6.5 6"), P.circle(16.5, 19, 2)];
  mk("auscultation", tags("auscultation", "听诊", "listen with stethoscope", "chest sounds"), [...airway, ...lungs, ...scope], {
    solid: [...lungs, scope[3]],
    sec: (h) => h.union(h.area(lungs[0]), h.area(lungs[1]), h.area(scope[3])),
  });
}

{
  const head = P.circle(12, 8, 2.25);
  const body = P.d("M8 17.5v-2c0-2.5 1.5-4 4-4s4 1.5 4 4v2Z");
  const medical = cross(12, 17.5, 1.2);
  mk("medical-screening", tags("medical-screening", "医学筛查", "health screening", "screening exam"), [...scanCorners, head, body, ...medical], {
    solid: [head, body],
    knock: medical,
    sep: [head],
    sec: (h) => h.union(h.area(head), h.area(body)),
  });
}

{
  const head = P.circle(7.5, 6, 2.1);
  const coat = P.d("M2.5 19v-4c0-3.2 2-5.25 5-5.25s5 2.05 5 5.25v4");
  const bubble = P.d("M12.5 5h6.5a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2.5l-2.5 2v-2h-1.5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z");
  const dots = [P.dot(14, 9, 0.25), P.dot(17, 9, 0.25), P.dot(20, 9, 0.25)];
  mk("medical-consultation", tags("medical-consultation", "医疗咨询", "doctor consultation", "clinical advice"), [head, coat, bubble, ...dots], {
    solid: [head, bubble],
    knock: dots,
    sep: [head],
    sec: (h) => h.union(h.area(head), h.area(bubble)),
  });
}

{
  const heads = [P.circle(7, 7, 2.5), P.circle(17, 7, 2.5)];
  const shoulders = [P.d("M2.5 15.5c.5-3.2 2.25-5 4.5-5s4 1.8 4.5 5"), P.d("M12.5 15.5c.5-3.2 2.25-5 4.5-5s4 1.8 4.5 5")];
  const left = P.circle(7, 19, 2.25);
  const right = P.circle(17, 19, 2.25);
  const yes = check(7, 19, 0.5);
  const maybe = question(16.6, 18.6, 0.5);
  mk("second-opinion", tags("second-opinion", "第二诊疗意见", "second medical opinion", "consult another doctor"), [...heads, ...shoulders, left, right, yes, ...maybe], {
    solid: [...heads, left, right],
    knock: [yes, ...maybe],
    sec: (h) => h.union(...heads.map((p) => h.area(p)), h.area(left), h.area(right)),
  });
}

badge(look("medical-record"), "check", {
  name: "diagnosis-result",
  tags: tags("diagnosis-result", "诊断结果", "diagnostic result", "clinical finding"),
});

// =====================================================================
// 10. Medical Imaging
// =====================================================================
{
  const film = P.rect(3, 3, 18, 18, 2.5);
  const spine = P.line(12, 6, 12, 18);
  const ribs = [
    P.d("M12 7c-3-2-5-1.5-6 .5"), P.d("M12 7c3-2 5-1.5 6 .5"),
    P.d("M12 10c-3.5-2-5.5-1.25-6.5.75"), P.d("M12 10c3.5-2 5.5-1.25 6.5.75"),
    P.d("M12 13c-3.5-1.75-5.5-1-6.5 1"), P.d("M12 13c3.5-1.75 5.5-1 6.5 1"),
  ];
  mk("x-ray", tags("x-ray", "X 光", "radiograph", "xray image"), [film, spine, ...ribs], {
    solid: [film],
    knock: [spine, ...ribs],
    sec: (h) => h.area(film),
  });
}

{
  const outer = P.circle(12, 9.5, 8.25);
  const inner = P.circle(12, 9.5, 4.25);
  const bed = P.d("M8.5 13.75h7l2.1 7.5H6.4Z");
  const channel = P.line(8, 17.75, 16, 17.75);
  mk("ct-scan", tags("ct-scan", "CT 扫描", "computed tomography", "ct scanner"), [outer, inner, bed, channel], {
    fill: (h) => h.union(h.sub(h.disc(12, 9.5, 9), h.disc(12, 9.5, 3.5)), h.sub(h.area(bed), h.band(channel, 1.5))),
    sec: (h) => h.union(h.sub(h.disc(12, 9.5, 8.25), h.disc(12, 9.5, 4.25)), h.area(bed)),
  });
}

{
  const shell = P.rect(2.5, 4, 19, 12, 6);
  const bore = P.rect(5, 6.5, 14, 7, 3.5);
  const table = P.line(2.5, 19, 21.5, 19);
  const head = P.circle(7, 15.75, 1.2);
  const body = P.line(8.5, 15.75, 18.5, 15.75);
  mk("mri", tags("mri", "磁共振成像", "magnetic resonance imaging", "mri scanner"), [shell, bore, table, head, body], {
    fill: (h) => h.union(h.sub(h.rrect(1.75, 3.25, 20.5, 13.5, 6.75), h.rrect(5, 6.5, 14, 7, 3.5)), h.band(table, 2.75), h.area(head), h.band(body, 2.5)),
    sec: (h) => h.sub(h.area(shell), h.area(bore)),
  });
}

{
  const monitor = P.rect(2.5, 3.5, 14, 11, 2);
  const wave = P.d("M5 9h2l1.25-2.5 2 5 1.5-2.5H14");
  const stand = [P.line(9.5, 14.5, 9.5, 18), P.line(6.5, 18, 12.5, 18)];
  const probe = P.d("M18 12.5c2-1 4 .5 3.5 2.5l-1.5 5.5-3.5-1 1.5-5.5Z");
  const cable = P.d("M16.5 9c3 0 3 2 2.5 3.5");
  mk("ultrasound", tags("ultrasound", "超声检查", "sonography", "ultrasound probe"), [monitor, wave, ...stand, cable, probe], {
    solid: [monitor, probe],
    knock: [wave],
    sec: (h) => h.union(h.area(monitor), h.area(probe)),
  });
}

{
  const column = P.line(5, 3, 5, 21);
  const base = P.line(2.5, 21, 8, 21);
  const head = P.rect(5, 4, 10, 4, 1.5);
  const plates = [P.line(9, 11, 18, 11), P.line(9, 14, 18, 14)];
  const breast = P.d("M15 8.5c4 .5 5.5 2.5 5.5 5s-2 4-5 4");
  const handle = P.line(8, 8, 8, 17.5);
  mk("mammography", tags("mammography", "乳腺摄影", "mammogram", "breast imaging"), [column, base, head, handle, ...plates, breast], {
    solid: [head],
    sec: (h) => h.area(head),
  });
}

{
  const outer = P.circle(12, 9.5, 8.25);
  const inner = P.circle(12, 9.5, 4.5);
  const head = P.circle(12, 7.5, 1.25);
  const body = P.d("M9.5 13.5v-1.5c0-1.7 1-2.6 2.5-2.6s2.5.9 2.5 2.6v1.5Z");
  const spots = [P.circle(11, 11.5, 0.45), P.circle(13.2, 12.5, 0.55), P.circle(12.5, 9.8, 0.4)];
  const table = P.line(4, 19, 20, 19);
  mk("pet-scan", tags("pet-scan", "PET 扫描", "positron emission tomography", "pet imaging"), [outer, inner, head, body, ...spots, table], {
    fill: (h) => h.union(h.sub(h.disc(12, 9.5, 9), h.disc(12, 9.5, 3.75)), h.area(head), h.sub(h.area(body), ...spots.map((p) => h.area(p))), h.band(table, 2.5)),
    sec: (h) => h.union(h.sub(h.disc(12, 9.5, 8.25), h.disc(12, 9.5, 4.5)), h.area(body)),
  });
}

{
  const arm = P.d("M18.5 4.5A8.5 8.5 0 1 0 18.5 19.5");
  const source = P.rect(16.5, 2.5, 4, 4, 1);
  const detector = P.rect(16.5, 17.5, 4, 4, 1);
  const table = P.line(3, 13.5, 17, 13.5);
  const patient = [P.circle(6, 11.5, 1.1), P.line(7.25, 11.5, 14.5, 11.5)];
  mk("fluoroscopy", tags("fluoroscopy", "透视检查", "c-arm imaging", "real-time x-ray"), [arm, source, detector, table, ...patient], {
    solid: [source, detector, patient[0]],
    sec: (h) => h.union(h.area(source), h.area(detector)),
  });
}

{
  const monitor = P.rect(2.5, 3, 12, 9, 2);
  const view = P.circle(8.5, 7.5, 2.25);
  const cable = P.d("M8.5 12v2c0 4 2.5 6.5 6.5 6.5 3.5 0 5-2 5-4.5 0-1.5-.75-2.5-2-3.25");
  const tip = P.circle(17.25, 12.25, 1.25);
  const light = [P.line(19.2, 10.5, 21, 9), P.line(19.75, 12.5, 22, 12.5)];
  mk("endoscopy", tags("endoscopy", "内窥镜检查", "endoscope", "scope examination"), [monitor, view, cable, tip, ...light], {
    solid: [monitor, tip],
    knock: [view],
    sec: (h) => h.union(h.area(monitor), h.area(tip)),
  });
}

{
  const point = (r, deg) => {
    const a = (deg * Math.PI) / 180;
    return [+(12 + r * Math.cos(a)).toFixed(2), +(12 + r * Math.sin(a)).toFixed(2)];
  };
  const sector = (center) => {
    const a0 = center - 29;
    const a1 = center + 29;
    const p0 = point(7, a0);
    const p1 = point(7, a1);
    const q1 = point(3.25, a1);
    const q0 = point(3.25, a0);
    return P.d(`M${p0[0]} ${p0[1]}A7 7 0 0 1 ${p1[0]} ${p1[1]}L${q1[0]} ${q1[1]}A3.25 3.25 0 0 0 ${q0[0]} ${q0[1]}Z`);
  };
  const ring = P.circle(12, 12, 9);
  const blades = [-90, 30, 150].map(sector);
  const hub = P.circle(12, 12, 1.55);
  mk("radiology", tags("radiology", "放射科", "radiological imaging", "medical radiation"), [ring, ...blades, hub], {
    fill: (h) => h.sub(h.disc(12, 12, 10), ...blades.map((p) => h.area(p)), h.area(hub)),
    sec: (h) => h.disc(12, 12, 9),
  });
}

badge(look("image"), "check", {
  name: "imaging-result",
  tags: tags("imaging-result", "影像结果", "scan result", "radiology report"),
});

{
  const bottle = P.d("M7 3h7v3l2 2v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8l2-2Z");
  const level = P.line(6, 14, 15, 14);
  const drop = P.d("M19 7c1.7 2 2.75 3.5 2.75 5a2.75 2.75 0 1 1-5.5 0c0-1.5 1.05-3 2.75-5Z");
  const scan = [P.line(18.5, 17, 22, 17), P.line(18.5, 20, 21, 20)];
  mk("contrast-media", tags("contrast-media", "造影剂", "contrast agent", "imaging dye"), [bottle, level, drop, ...scan], {
    solid: [bottle, drop],
    knock: [level],
    sec: (h) => h.union(h.area(bottle), h.area(drop)),
  });
}

{
  const film = P.rect(3, 3, 18, 18, 2.5);
  const lungs = [P.d(lungsD[0]), P.d(lungsD[1])];
  const airway = [P.line(12, 5, 12, 10), P.d("M12 8.5 10 11"), P.d("M12 8.5 14 11")];
  mk("medical-image", tags("medical-image", "医学影像", "clinical image", "diagnostic image"), [film, ...airway, ...lungs], {
    solid: [film],
    fill: (h) => h.sub(h.area(film), h.area(lungs[0]), h.area(lungs[1]), ...airway.map((p) => h.band(p, 1.4))),
    sec: (h) => h.area(film),
  });
}

// =====================================================================
// 11. Laboratory Tests
// =====================================================================
{
  const tube = tubeAt(4.5, 6.5, 3.5, 21, 13.5);
  const drop = P.d("M17 5.5c2 2.3 3.25 4.1 3.25 5.8a3.25 3.25 0 1 1-6.5 0c0-1.7 1.25-3.5 3.25-5.8Z");
  const cells = [P.circle(16, 10.5, 0.45), P.circle(18, 12.25, 0.55)];
  mk("blood-test", tags("blood-test", "血液检查", "blood analysis", "blood laboratory test"), [tube.body, tube.rim, tube.level, drop, ...cells], {
    solid: [tube.area, drop],
    knock: [tube.level, ...cells],
    sec: (h) => h.union(h.area(tube.area), h.area(drop)),
  });
}

{
  const cup = P.d("M4.5 7h10l-1 13H5.5Z");
  const lid = P.line(3.5, 7, 15.5, 7);
  const sample = P.line(5.5, 15, 13.5, 15);
  const strip = P.rect(16, 3, 3.5, 16, 1);
  const indicator = P.rect(16.75, 13, 2, 2.5, 0.4);
  mk("urine-test", tags("urine-test", "尿液检查", "urinalysis", "urine dipstick"), [cup, lid, sample, strip, indicator], {
    solid: [cup, strip],
    knock: [sample, indicator],
    sec: (h) => h.union(h.area(cup), h.area(strip)),
  });
}

{
  const cup = P.d("M5 7h14l-1.5 13h-11Z");
  const lid = [P.line(3.5, 7, 20.5, 7), P.line(6, 4.5, 18, 4.5)];
  const sample = P.d("M8 15c1.5-2 3.5-2 5 0s3.5 2 4.5 0");
  const checkMark = check(12, 18.5, 0.6);
  mk("stool-test", tags("stool-test", "粪便检查", "fecal test", "stool analysis"), [cup, ...lid, sample, checkMark], {
    solid: [cup],
    knock: [sample, checkMark],
    sec: (h) => h.area(cup),
  });
}

{
  const tissue = P.circle(16, 15, 5.25);
  const core = P.circle(16, 15, 1.75);
  const needle = [P.line(3, 4, 13.25, 14.25), P.rect(3, 2.5, 5, 3, 1), P.line(13.25, 14.25, 18.5, 19.5)];
  mk("biopsy", tags("biopsy", "活检", "tissue biopsy", "tissue sampling"), [tissue, core, ...needle], {
    solid: [tissue, needle[1]],
    knock: [core],
    sec: (h) => h.area(tissue),
  });
}

{
  const dish = P.circle(12, 12, 8.5);
  const lid = P.d("M4.5 9.5c5 2 10 2 15 0");
  const colonies = [P.circle(8, 13, 0.9), P.circle(13, 9, 0.7), P.circle(16.5, 14, 1), P.circle(11.5, 16.5, 0.6)];
  mk("culture-test", tags("culture-test", "培养检查", "microbial culture", "petri dish test"), [dish, lid, ...colonies], {
    solid: [dish],
    knock: [lid, ...colonies],
    sec: (h) => h.disc(12, 12, 8.5),
  });
}

{
  const tube = tubeAt(3.5, 5.5, 4, 21, 14);
  const helixA = P.d("M13 4C21 6 21 10 13 12C21 14 21 18 13 20");
  const helixB = P.d("M21 4C13 6 13 10 21 12C13 14 13 18 21 20");
  const rungs = [6, 9, 12, 15, 18].map((y, i) => P.line(i % 2 ? 15 : 14, y, i % 2 ? 19 : 20, y));
  mk("pcr-test", tags("pcr-test", "PCR 检测", "polymerase chain reaction", "molecular test"), [tube.body, tube.rim, tube.level, helixA, helixB, ...rungs], {
    solid: [tube.area],
    knock: [tube.level],
    sec: (h) => h.area(tube.area),
  });
}

{
  const tube = tubeAt(7, 10, 3, 21, 14);
  const antibody = [P.line(12, 9, 12, 17), P.line(12, 12, 8.5, 8), P.line(12, 12, 15.5, 8)];
  const bindings = [P.circle(8.5, 8, 0.75), P.circle(15.5, 8, 0.75)];
  mk("antibody-test", tags("antibody-test", "抗体检测", "serology test", "antibody assay"), [tube.body, tube.rim, tube.level, ...antibody, ...bindings], {
    solid: [tube.area],
    knock: [tube.level, ...antibody, ...bindings],
    sec: (h) => h.area(tube.area),
  });
}

badge(look("microscope"), [
  P.rect(14.5, 17, 7, 3.5, 0.8),
  P.circle(18, 18.75, 0.7),
], {
  name: "pathology",
  tags: tags("pathology", "病理学", "pathology slide", "tissue microscopy"),
});

badge(look("test-tube"), "check", {
  name: "lab-result",
  tags: tags("lab-result", "检验结果", "laboratory result", "test report"),
});

{
  const flask = P.d("M9 3v5L4.5 17.5A2.25 2.25 0 0 0 6.5 21h11a2.25 2.25 0 0 0 2-3.5L15 8V3Z");
  const rim = P.line(7.5, 3, 16.5, 3);
  const liquid = P.line(6.5, 15, 17.5, 15);
  const molecule = [P.circle(10, 12, 0.85), P.circle(14.5, 10, 0.85), P.circle(15, 13.5, 0.85), P.line(10.75, 11.5, 13.75, 10.5), P.line(10.75, 12.5, 14.25, 13.25)];
  mk("biochemistry-test", tags("biochemistry-test", "生化检验", "biochemistry analysis", "chemistry panel"), [flask, rim, liquid, ...molecule], {
    solid: [flask],
    knock: [liquid, ...molecule],
    sec: (h) => h.area(flask),
  });
}

{
  const drop = P.d("M8 3c3 3.5 5 6 5 8.75a5 5 0 1 1-10 0C3 9 5 6.5 8 3Z");
  const cells = [P.circle(6.5, 10.5, 0.65), P.circle(9.5, 12, 0.75), P.circle(7.5, 15, 0.55)];
  const bars = [P.line(16, 8, 21, 8), P.line(16, 12, 19.5, 12), P.line(16, 16, 21, 16)];
  mk("blood-count", tags("blood-count", "血细胞计数", "complete blood count", "cbc"), [drop, ...cells, ...bars], {
    solid: [drop],
    knock: cells,
    sec: (h) => h.area(drop),
  });
}

// =====================================================================
// 12. Samples & Collection
// =====================================================================
{
  const vial = P.d("M7 3h8v3l1.5 2v11a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V8L7 6Z");
  const cap = P.line(6, 6, 16, 6);
  const label = P.rect(7.5, 11, 7, 5, 1);
  const drop = P.d("M11 11.75c1.2 1.4 2 2.4 2 3.3a2 2 0 1 1-4 0c0-.9.8-1.9 2-3.3Z");
  mk("blood-sample", tags("blood-sample", "血液样本", "blood specimen", "blood collection vial"), [vial, cap, label, drop], {
    solid: [vial],
    knock: [label, drop],
    sec: (h) => h.area(vial),
  });
}

{
  const cup = P.d("M5 7h14l-1.5 13h-11Z");
  const lid = [P.line(3.5, 7, 20.5, 7), P.line(6, 4.5, 18, 4.5)];
  const level = P.line(6.25, 15.5, 17.75, 15.5);
  const drop = P.d("M12 9c1.5 1.75 2.5 3 2.5 4a2.5 2.5 0 1 1-5 0c0-1 .9-2.25 2.5-4Z");
  mk("urine-sample", tags("urine-sample", "尿液样本", "urine specimen", "urine collection cup"), [cup, ...lid, level, drop], {
    solid: [cup],
    knock: [level, drop],
    sec: (h) => h.area(cup),
  });
}

{
  const vial = P.d("M14 8h6v11a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2Z");
  const rim = P.line(13, 8, 21, 8);
  const stick = P.line(5.25, 17.75, 16.5, 6.5);
  const swab = P.circle(4, 19, 1.45);
  const tip = P.circle(17.25, 5.75, 1.25);
  mk("medical-swab", tags("medical-swab", "医用拭子", "swab collection", "specimen swab"), [vial, rim, stick, swab, tip], {
    solid: [vial, swab, tip],
    sec: (h) => h.union(h.area(vial), h.area(swab), h.area(tip)),
  });
}

{
  const cup = P.d("M5 7h14l-1.5 13h-11Z");
  const lid = [P.line(3.5, 7, 20.5, 7), P.line(6, 4.5, 18, 4.5)];
  const label = P.rect(8, 11.5, 8, 4.5, 1);
  const mark = P.line(10, 13.75, 14, 13.75);
  mk("specimen-cup", tags("specimen-cup", "样本杯", "sample cup", "specimen container"), [cup, ...lid, label, mark], {
    solid: [cup],
    knock: [label, mark],
    sec: (h) => h.area(cup),
  });
}

{
  const barrel = P.rect(5, 8, 11, 6, 1.25);
  const plunger = [P.line(2.5, 11, 5, 11), P.line(2.5, 8.5, 2.5, 13.5)];
  const flanges = [P.line(5, 6.5, 5, 15.5), P.line(16, 7, 16, 15)];
  const needle = [P.line(16, 11, 22, 5), P.line(21, 6, 22, 5)];
  const ticks = [P.line(8, 8, 8, 10), P.line(11, 8, 11, 10), P.line(14, 8, 14, 10)];
  mk("syringe", tags("syringe", "注射器", "medical syringe", "injection"), [barrel, ...plunger, ...flanges, ...needle, ...ticks], {
    solid: [barrel],
    knock: ticks,
    sec: (h) => h.area(barrel),
  });
}

{
  const hub = P.rect(3.5, 15, 5.5, 4.5, 1);
  const collar = P.line(7.5, 13, 11, 16.5);
  const shaft = P.line(9, 15.5, 20.5, 4);
  const bevel = P.poly([[19.25, 3.5], [21.25, 3.5], [20.5, 5]]);
  const guard = P.line(3, 20.5, 10, 13.5);
  mk("medical-needle", tags("medical-needle", "医用针头", "hypodermic needle", "injection needle"), [hub, collar, shaft, bevel, guard], {
    solid: [hub],
    sec: (h) => h.area(hub),
  });
}

{
  const device = P.rect(4, 3.5, 9, 17, 4.5);
  const window = P.rect(6.5, 7, 4, 5, 1);
  const tip = [P.line(13, 12, 17, 12), P.poly([[16, 10.5], [18, 12], [16, 13.5]])];
  const drop = P.d("M19 15c1.5 1.75 2.5 3 2.5 4a2.5 2.5 0 1 1-5 0c0-1 1-2.25 2.5-4Z");
  mk("lancet", tags("lancet", "采血针", "finger prick lancet", "blood lancet"), [device, window, ...tip, drop], {
    solid: [device, drop],
    knock: [window],
    sec: (h) => h.union(h.area(device), h.area(drop)),
  });
}

badge(look("test-tube"), [
  P.d("M14.5 16h4l3 3-3 3h-4Z"),
  P.dot(17, 18.5, 0.25),
], {
  name: "sample-label",
  tags: tags("sample-label", "样本标签", "specimen label", "sample identification"),
});

{
  const box = P.rect(3, 9, 18, 11, 2.5);
  const lid = P.d("M4 9V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3");
  const tubes = [
    P.d("M6 8v6a2 2 0 0 0 4 0V8"),
    P.d("M10 8v6a2 2 0 0 0 4 0V8"),
    P.d("M14 8v6a2 2 0 0 0 4 0V8"),
  ];
  const rack = P.line(5, 12, 19, 12);
  mk("sample-storage", tags("sample-storage", "样本存储", "specimen storage", "laboratory sample box"), [box, lid, ...tubes, rack], {
    solid: [box],
    knock: [rack],
    sec: (h) => h.area(box),
  });
}

{
  const caseBody = P.rect(3, 7, 18, 13, 2.5);
  const handle = P.d("M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2");
  const tube = P.d("M6.5 10v5a2 2 0 0 0 4 0v-5");
  const route = [P.line(13, 12, 18, 12), P.poly([[16, 10], [18, 12], [16, 14]]), P.dot(13, 12, 0.35)];
  mk("sample-transport", tags("sample-transport", "样本运输", "specimen transport", "sample courier case"), [caseBody, handle, tube, ...route], {
    solid: [caseBody],
    knock: [tube, ...route],
    sec: (h) => h.area(caseBody),
  });
}

{
  const bag = P.d("M6 4h12l2 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Z");
  const seal = P.line(5, 8, 19, 8);
  const hub = P.circle(12, 15, 1.2);
  const lobes = [P.circle(12, 11.5, 2.2), P.circle(8.9, 16.5, 2.2), P.circle(15.1, 16.5, 2.2)];
  const gaps = [P.line(12, 12.8, 12, 14), P.line(10.9, 15.6, 9.8, 16.2), P.line(13.1, 15.6, 14.2, 16.2)];
  mk("biohazard-bag", tags("biohazard-bag", "生物危害袋", "biohazard specimen bag", "infectious waste bag"), [bag, seal, hub, ...lobes, ...gaps], {
    solid: [bag],
    fill: (h) => h.sub(h.area(bag), h.band(seal, 1.5), h.area(hub), ...lobes.map((p) => h.area(p)), ...gaps.map((p) => h.band(p, 1.2))),
    sec: (h) => h.area(bag),
  });
}

{
  const kitBody = P.rect(3, 7, 18, 13, 2.5);
  const handle = P.d("M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2");
  const tube = P.d("M6 10v6a2 2 0 0 0 4 0v-6");
  const swab = [P.line(13, 17, 18.5, 10.5), P.circle(19, 10, 0.9)];
  const medical = cross(15.5, 17, 1.3);
  mk("collection-kit", tags("collection-kit", "采集套件", "specimen collection kit", "sampling kit"), [kitBody, handle, tube, ...swab, ...medical], {
    solid: [kitBody],
    knock: [tube, ...swab, ...medical],
    sec: (h) => h.area(kitBody),
  });
}

{
  const rack = P.d("M3.5 12h17v8h-17Z");
  const top = P.line(2.5, 12, 21.5, 12);
  const tubeXs = [3.5, 8, 12.5, 17];
  const tubes = tubeXs.map((x, i) => P.d(`M${x} 3v${6 + (i % 2)}a2 2 0 0 0 4 0V3`));
  const rims = tubeXs.map((x) => P.line(x - 0.5, 3, x + 4.5, 3));
  mk("sample-rack", tags("sample-rack", "样本架", "test tube rack", "specimen rack"), [...tubes, ...rims, rack, top], {
    solid: [rack],
    knock: [top],
    sec: (h) => h.area(rack),
  });
}

badge(look("test-tube"), snowflake(18, 18, 3.4), {
  name: "cold-sample",
  tags: tags("cold-sample", "低温样本", "refrigerated specimen", "cold chain sample"),
});

module.exports = { defs, aliases };
