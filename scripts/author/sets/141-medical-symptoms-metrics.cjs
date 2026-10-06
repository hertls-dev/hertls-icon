// Medical & Healthcare — sections 05-08: symptoms, conditions, vital signs, and health metrics.
const kit = require("../home-kit.cjs")({ category: "medical", lookBelow: 141 });
const { P, H, mk, alias, badge, look, add, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const cross = (cx, cy, r = 1.75) => [P.line(cx - r, cy, cx + r, cy), P.line(cx, cy - r, cx, cy + r)];
const rays = (cx, cy, inner = 3.5, outer = 5.5, count = 8, offset = -90) =>
  Array.from({ length: count }, (_, i) => {
    const a = ((offset + (360 / count) * i) * Math.PI) / 180;
    return P.line(
      cx + inner * Math.cos(a),
      cy + inner * Math.sin(a),
      cx + outer * Math.cos(a),
      cy + outer * Math.sin(a),
    );
  });
const star = (cx, cy, r1 = 3.2, r2 = 1.35, points = 8) =>
  P.poly(
    Array.from({ length: points * 2 }, (_, i) => {
      const r = i % 2 === 0 ? r1 : r2;
      const a = ((-90 + (180 / points) * i) * Math.PI) / 180;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    }),
    true,
  );
const dropD = "M12 2.75c3.6 4.2 6.25 7.6 6.25 11.25a6.25 6.25 0 0 1-12.5 0C5.75 10.35 8.4 6.95 12 2.75Z";
const headProfileD = "M7 20v-3.25c0-1.5-1.5-2.75-1.5-5.5C5.5 6.5 8.25 3.5 12.5 3.5c4 0 6.5 2.5 6.5 6.1 0 1.95-.9 3.35-2.5 4.45l.5 3-3 .5V21";
const lungsD = [
  "M11 8c-1.8-2.8-4.8-2.3-6 1-1.2 3.4-.4 8.7 3.5 10.4 2.2.95 3.5-.8 3.5-3.15Z",
  "M13 8c1.8-2.8 4.8-2.3 6 1 1.2 3.4.4 8.7-3.5 10.4-2.2.95-3.5-.8-3.5-3.15Z",
];
const torsoD = "M7 4.25 4.5 8.75V21h15V8.75L17 4.25c-1.5 1.25-3.2 1.75-5 1.75s-3.5-.5-5-1.75Z";

const solid = (name, zh, outer, details = [], options = {}) =>
  mk(name, tags(name, zh, ...(options.extra ?? [])), [outer, ...details], {
    solid: [outer],
    knock: options.knock ?? [],
    sec: options.sec,
    fill: options.fill,
  });

// Reuse one drawing when the public medical term is genuinely the same 16px metaphor.
alias("thermometer", "fever");
alias("joint-pain", "arthritis");
alias("glucose-meter", "blood-glucose");
alias("healthy", "pulse-medical");
alias("blood-oxygen", "oxygen-saturation");

// 05. Symptoms
{
  const profile = P.d(headProfileD);
  const breath = [P.d("M17.5 9.5c1.6-.8 3.1-.8 4.5 0"), P.d("M18 12c1.5 0 2.8.55 4 1.6")];
  mk("cough", tags("cough", "咳嗽"), [profile, ...breath], {
    sec: (h) => h.band(profile, 2.5),
  });
}

{
  const neck = P.d("M9 3v5.25c0 1.8-1 3-3 4L4 13.5V21h16v-7.5l-2-1.25c-2-1-3-2.2-3-4V3");
  const throat = P.circle(12, 11, 1.65);
  solid("sore-throat", "咽喉痛", neck, [throat, ...rays(12, 11, 2.5, 3.8, 4, 45)], {
    knock: [throat],
    extra: ["throat pain"],
  });
}

{
  const head = P.circle(10.5, 12.5, 6.75);
  const face = [P.dot(8.5, 11, 0.35), P.d("M8.5 15c1.3-.9 2.8-.9 4.1 0")];
  const pain = [star(17.25, 7.5, 2.8, 1.1, 6), ...rays(17.25, 7.5, 3.4, 4.4, 3, -55)];
  mk("headache", tags("headache", "头痛"), [head, ...face, ...pain], {
    solid: [head],
    knock: face,
    sec: (h) => h.disc(10.5, 12.5, 6.75),
  });
}

{
  const profile = P.d(headProfileD);
  const spiral = P.d("M8.5 7c1.75-2 5.75-2.75 8.5-.75 2.5 1.85 1.75 4.5-.25 5.5-1.8.9-4.25.35-5-.9");
  const orbit = P.d("M7 3.75c3-2 8-2 11 0M16.5 2.5 18 3.75l-1.75 1");
  mk("dizziness", tags("dizziness", "眩晕", "dizzy", "vertigo symptom"), [profile, spiral, orbit, star(19, 6.75, 1.35, 0.55, 5)], {
    sec: (h) => h.band(profile, 2.5),
  });
}

{
  const stomach = P.d("M9 3v6c0 2-2 3-3 4-2 2-1 6 2 8 4 2 10-1 11-6 1-4-2-6-5-6-2 0-3-1-3-3V3Z");
  const waves = [P.d("M7.5 15c1.5-1 3-1 4.5 0s3 1 4.5 0"), P.d("M9 18c1-.7 2-.7 3 0s2 .7 3 0")];
  solid("nausea", "恶心", stomach, waves, { knock: waves, extra: ["queasy", "upset stomach"] });
}

{
  const profile = P.d(headProfileD);
  const stream = P.d("M17.25 10.5c2 0 3.3.8 4.25 2.25M18 13.25c1.2.3 2 .9 2.75 1.75");
  const drops = [P.d("M19.5 17.25c1 1.15 1.6 2 1.6 2.75a1.6 1.6 0 1 1-3.2 0c0-.75.6-1.6 1.6-2.75Z")];
  mk("vomiting", tags("vomiting", "呕吐", "vomit", "throwing up"), [profile, stream, ...drops], {
    solid: drops,
    sec: (h) => h.union(drops.map((d) => h.area(d))),
  });
}

{
  const outer = P.rect(3.5, 3.5, 17, 14.5, 4);
  const maze = P.d("M7 7.5h7c2 0 2 2.75 0 2.75H9c-2 0-2 2.75 0 2.75h6");
  const arrow = [P.line(12, 16.5, 12, 22), P.poly([[9.5, 19.5], [12, 22], [14.5, 19.5]])];
  mk("diarrhea", tags("diarrhea", "腹泻"), [outer, maze, ...arrow], {
    solid: [outer],
    knock: [maze],
    sec: (h) => h.area(outer),
  });
}

{
  const outer = P.rect(3.5, 3.5, 17, 16, 4);
  const maze = P.d("M7 7.5h7c2 0 2 2.75 0 2.75H9c-2 0-2 2.75 0 2.75h6");
  const block = [P.line(8.5, 16.5, 15.5, 16.5), P.line(12, 15, 12, 18)];
  mk("constipation", tags("constipation", "便秘", "blocked bowel"), [outer, maze, ...block], {
    solid: [outer],
    knock: [maze, ...block],
    sec: (h) => h.area(outer),
  });
}

{
  const lungs = lungsD.map((d) => P.d(d));
  const airway = [P.line(12, 3, 12, 10), P.d("M12 8 9.5 11"), P.d("M12 8 14.5 11")];
  const breaths = [P.d("M18.5 8.5h3"), P.d("M19 12h2.5"), P.d("M18.5 15.5h3")];
  mk("shortness-of-breath", tags("shortness-of-breath", "呼吸短促", "breathless", "dyspnea"), [...airway, ...lungs, ...breaths], {
    solid: lungs,
    sec: (h) => h.union(lungs.map((p) => h.area(p))),
  });
}

{
  const chest = P.d(torsoD);
  const sternum = P.line(12, 7, 12, 17);
  const burst = star(16.25, 11.5, 2.35, 0.85, 6);
  const pain = [burst, ...rays(16.25, 11.5, 2.8, 4, 3, -60)];
  solid("chest-pain", "胸痛", chest, [sternum, ...pain], { knock: [sternum, burst], extra: ["thoracic pain"] });
}

{
  const abdomen = P.d("M7 3.5h10l1.5 6-2 11h-9l-2-11Z");
  const navel = P.circle(12, 12, 0.75);
  const burst = star(12, 16, 2.55, 0.9, 6);
  const pain = [burst, ...rays(12, 16, 3, 4.25, 3, 30)];
  solid("abdominal-pain", "腹痛", abdomen, [navel, ...pain], { knock: [navel, burst], extra: ["stomach pain"] });
}

{
  const patch = P.d("M4 7c3-3 13-3 16 0v10c-3 3-13 3-16 0Z");
  const spots = [P.circle(8, 10, 0.9), P.circle(13, 9, 0.75), P.circle(16.5, 12.5, 1), P.circle(10.5, 15, 0.85), P.circle(15, 16, 0.65)];
  solid("rash", "皮疹", patch, spots, { knock: spots, extra: ["skin rash", "irritation"] });
}

{
  const limb = P.d("M9 3h6v6c0 1.25 2 2.25 2 5s-2.25 4.5-5 4.5S7 16.75 7 14s2-3.75 2-5Z");
  const arrows = [
    P.line(6, 13, 2.5, 13), P.poly([[4, 11.5], [2.5, 13], [4, 14.5]]),
    P.line(18, 13, 21.5, 13), P.poly([[20, 11.5], [21.5, 13], [20, 14.5]]),
  ];
  mk("swelling", tags("swelling", "肿胀", "edema", "inflamed"), [limb, ...arrows], {
    solid: [limb],
    sec: (h) => h.area(limb),
  });
}

{
  const drop = P.d(dropD);
  const wound = P.d("M4 6.5h7l-1.5 2 2 1.5-2 2");
  const small = P.d("M17.5 13.5c1.5 1.8 2.5 3 2.5 4.5a2.5 2.5 0 0 1-5 0c0-1.5 1-2.7 2.5-4.5Z");
  mk("bleeding", tags("bleeding", "出血", "hemorrhage", "blood loss"), [wound, drop, small], {
    solid: [drop, small],
    sec: (h) => h.union(h.area(drop), h.area(small)),
  });
}

{
  const center = P.circle(12, 12, 2.6);
  mk("pain", tags("pain", "疼痛", "ache", "hurt"), [center, ...rays(12, 12, 4.2, 7.5, 8, -90)], {
    solid: [center],
    sec: (h) => h.disc(12, 12, 2.6),
  });
}

{
  const head = P.circle(12, 5, 2.1);
  const body = P.d("M6.5 21v-4.5c0-3.5 2.1-5.5 5.5-5.5s5.5 2 5.5 5.5V21Z");
  const shiver = [P.d("M3.5 8l1.5 1.5-1.5 1.5L5 12.5"), P.d("M19 8l1.5 1.5-1.5 1.5 1.5 1.5")];
  mk("chills", tags("chills", "畏寒", "shivering", "cold symptom"), [head, body, ...shiver, ...cross(12, 17, 1.25)], {
    solid: [head, body],
    knock: [...cross(12, 17, 1.25)],
    sep: [head],
    sec: (h) => h.area(body),
  });
}

// 06. Diseases & Conditions
{
  const patch = P.rect(3.5, 6, 17, 12, 4);
  const germ = P.circle(17, 9, 1.35);
  mk("infection", tags("infection", "感染", "infected"), [patch, ...cross(10, 12, 2.2), germ, ...rays(17, 9, 2, 2.85, 6)], {
    solid: [patch, germ],
    knock: [...cross(10, 12, 2.2)],
    sec: (h) => h.area(patch),
  });
}

{
  const core = P.circle(12, 12, 5.25);
  const spikes = rays(12, 12, 6.3, 8.5, 10, -90);
  const nodes = Array.from({ length: 10 }, (_, i) => {
    const a = ((-90 + i * 36) * Math.PI) / 180;
    return P.circle(12 + 9 * Math.cos(a), 12 + 9 * Math.sin(a), 0.75);
  });
  const dots = [P.circle(10, 10, 0.65), P.circle(14.5, 11, 0.8), P.circle(11.5, 14.5, 0.7)];
  mk("virus", tags("virus", "病毒", "viral"), [core, ...spikes, ...nodes, ...dots], {
    solid: [core, ...nodes],
    knock: dots,
    sec: (h) => h.disc(12, 12, 5.25),
  });
}

{
  const cell = P.d("M5.5 7c2.5-2.5 10.5-2.5 13 0s2.5 7.5 0 10-10.5 2.5-13 0-2.5-7.5 0-10Z");
  const dots = [P.circle(9, 10, 0.65), P.circle(14.5, 9, 0.7), P.circle(12, 14.5, 0.75), P.circle(16.5, 14, 0.5)];
  const flagella = [P.d("M5.5 9C2 7 1.5 5.5 2.5 4"), P.d("M18.5 15c3 1 3.5 3 2.5 4.5")];
  mk("bacteria", tags("bacteria", "细菌", "bacterial", "germ"), [cell, ...dots, ...flagella], {
    solid: [cell],
    knock: dots,
    sec: (h) => h.area(cell),
  });
}

{
  const profile = P.d(headProfileD);
  const pollen = [star(19, 9, 2.2, 0.85, 6), P.circle(19, 9, 0.65)];
  const sneeze = P.d("M17 12c1.5-.5 3-.25 4 .75");
  mk("allergy", tags("allergy", "过敏", "allergic reaction", "sneeze"), [profile, sneeze, ...pollen], {
    solid: [pollen[1]],
    sec: (h) => h.disc(19, 9, 2.2),
  });
}

{
  const lungs = lungsD.map((d) => P.d(d));
  const airway = [P.line(12, 3, 12, 9), P.d("M12 8 10.5 10"), P.d("M12 8 13.5 10")];
  const constrict = [P.poly([[8.5, 12], [10.5, 13.5], [8.5, 15]]), P.poly([[15.5, 12], [13.5, 13.5], [15.5, 15]])];
  mk("asthma", tags("asthma", "哮喘", "airway constriction"), [...airway, ...lungs, ...constrict], {
    solid: lungs,
    sec: (h) => h.union(lungs.map((p) => h.area(p))),
  });
}

{
  const drop = P.d(dropD);
  const molecule = [P.circle(10, 12.5, 1.1), P.circle(14.5, 10, 1.1), P.circle(15, 15.5, 1.1), P.line(11, 12, 13.5, 10.5), P.line(11, 13, 14, 15)];
  mk("diabetes", tags("diabetes", "糖尿病", "blood sugar", "glucose condition"), [drop, ...molecule], {
    solid: [drop],
    knock: molecule.slice(0, 3),
    sec: (h) => h.area(drop),
  });
}

badge(look("blood-pressure"), "arrow-up", {
  name: "hypertension",
  tags: tags("hypertension", "高血压", "high blood pressure"),
});

badge(look("heart"), "alert", {
  name: "heart-disease",
  tags: tags("heart-disease", "心脏病", "cardiac disease", "cardiovascular disease"),
});

badge(look("brain"), "alert", {
  name: "stroke-medical",
  tags: tags("stroke-medical", "中风", "stroke", "cerebrovascular accident"),
});

{
  const loop = P.d("M8 3c5 1 8 5 8 9 0 3-2 6-5 9M16 3c-5 1-8 5-8 9 0 3 2 6 5 9");
  const tails = [P.d("M10.5 13 6 21"), P.d("M13.5 13 18 21")];
  mk("cancer", tags("cancer", "癌症", "oncology", "awareness ribbon"), [loop, ...tails], {
    sec: (h) => h.band(loop, 2.5),
  });
}

{
  const lungs = lungsD.map((d) => P.d(d));
  const airway = [P.line(12, 3, 12, 9), P.d("M12 8 9.5 11"), P.d("M12 8 14.5 11")];
  const fluid = [P.d("M6.5 15c1.5-1 3-1 4.5 0"), P.d("M13 15c1.5-1 3-1 4.5 0"), P.circle(8.5, 17.5, 0.8), P.circle(15.5, 17.5, 0.8)];
  mk("pneumonia", tags("pneumonia", "肺炎", "lung infection"), [...airway, ...lungs, ...fluid], {
    solid: lungs,
    knock: fluid.slice(2),
    sec: (h) => h.union(lungs.map((p) => h.area(p))),
  });
}

{
  const head = P.d(headProfileD);
  const bolt = P.poly([[17.5, 5], [14.75, 9], [17, 9], [15, 13.5], [20, 8], [17.75, 8]]);
  mk("migraine", tags("migraine", "偏头痛", "severe headache"), [head, bolt, ...rays(17.25, 8.5, 3, 4.25, 3, -45)], {
    sec: (h) => h.band(head, 2.5),
  });
}

{
  const profile = P.d(headProfileD);
  const low = [P.d("M9 8c2-1.5 5-1.5 7 0"), P.line(12.5, 9.5, 12.5, 14.5), P.poly([[10.5, 12.5], [12.5, 14.5], [14.5, 12.5]])];
  const tear = P.d("M17.25 14.5c1 1.2 1.6 2 1.6 2.8a1.6 1.6 0 1 1-3.2 0c0-.8.6-1.6 1.6-2.8Z");
  mk("depression", tags("depression", "抑郁", "depressed", "low mood"), [profile, ...low, tear], {
    solid: [tear],
    sec: (h) => h.band(profile, 2.5),
  });
}

{
  const profile = P.d(headProfileD);
  const spiral = P.d("M9 8c2-2 6-2 7.5.25 1.5 2-.25 4.25-2.5 3.75-1.75-.4-2-2.5-.4-3.25 1.4-.65 2.5.6 1.9 1.35 1.55.9.4 1.75-.45 1.35");
  const tremor = [P.d("M3.25 7l1.5 1.5-1.5 1.5"), P.d("M20.75 7l-1.5 1.5 1.5 1.5"), P.d("M3.25 14l1.5 1.5-1.5 1.5"), P.d("M20.75 14l-1.5 1.5 1.5 1.5")];
  mk("anxiety", tags("anxiety", "焦虑", "anxious", "panic"), [profile, spiral, ...tremor], {
    sec: (h) => h.band(profile, 2.5),
  });
}

{
  const head = P.circle(12, 4.5, 2.2);
  const body = P.d("M5 21v-4.5c0-4.5 2.75-7 7-7s7 2.5 7 7V21Z");
  const waist = P.d("M7 15.5c3 1.5 7 1.5 10 0");
  solid("obesity", "肥胖", body, [head, waist], { knock: [waist], sec: (h) => h.area(body), extra: ["obese", "high body mass"] });
}

badge(look("hydration"), "arrow-down", {
  name: "dehydration",
  tags: tags("dehydration", "脱水", "low hydration", "fluid loss"),
});

{
  const drop = P.d(dropD);
  const down = [P.line(12, 8.5, 12, 16.5), P.poly([[9.5, 14], [12, 16.5], [14.5, 14]]), P.line(8.5, 19, 15.5, 19)];
  solid("anemia", "贫血", drop, down, { knock: down, extra: ["low blood", "low hemoglobin"] });
}

// 07. Vital Signs
badge(look("lungs"), "clock", {
  name: "respiratory-rate",
  tags: tags("respiratory-rate", "呼吸频率", "breaths per minute", "rpm"),
});

{
  const monitor = P.rect(3, 4, 18, 14, 2.5);
  const wave = P.poly([[5.5, 11.5], [8.5, 11.5], [10, 8.5], [12.25, 15], [14, 11.5], [18.5, 11.5]]);
  const feet = [P.line(8, 21, 16, 21), P.line(10, 18, 10, 21), P.line(14, 18, 14, 21)];
  mk("ecg", tags("ecg", "心电图", "electrocardiogram", "ekg"), [monitor, wave, ...feet], {
    solid: [monitor],
    knock: [wave],
    sec: (h) => h.area(monitor),
  });
}

{
  const board = P.rect(3.5, 4.5, 17, 16, 2.5);
  const clip = P.rect(8.5, 2.5, 7, 4, 1.5);
  const wave = P.poly([[6, 12], [9, 12], [10.5, 9], [12.5, 15], [14, 12], [18, 12]]);
  const temp = [P.line(7, 16, 7, 18), P.circle(7, 18.5, 1)];
  mk("vital-signs", tags("vital-signs", "生命体征", "vitals", "patient observations"), [board, clip, wave, ...temp], {
    solid: [board, clip],
    knock: [wave],
    sec: (h) => h.area(board),
  });
}

{
  const arc = P.d("M4 16a8 8 0 0 1 16 0");
  const ticks = [P.line(5.5, 13, 3.75, 12.25), P.line(8, 9.5, 7, 7.75), P.line(12, 8, 12, 5.75), P.line(16, 9.5, 17, 7.75), P.line(18.5, 13, 20.25, 12.25)];
  const needle = [P.line(12, 16, 16.5, 10.5), P.circle(12, 16, 1.1)];
  mk("pain-scale", tags("pain-scale", "疼痛评分", "pain score", "severity scale"), [arc, ...ticks, ...needle, star(18.5, 18, 1.6, 0.65, 6)], {
    solid: [needle[1]],
    sec: (h) => h.band(arc, 2.5),
  });
}

badge(look("human-finger"), "clock", {
  name: "capillary-refill",
  tags: tags("capillary-refill", "毛细血管再充盈", "crt", "capillary refill time"),
});

// 08. Health Metrics
{
  const head = P.circle(12, 4.5, 2);
  const body = P.d("M8.5 9h7l1 6-2 6h-5l-2-6Z");
  const ruler = [P.line(4, 3, 4, 21), P.poly([[2.5, 4.5], [4, 3], [5.5, 4.5]]), P.poly([[2.5, 19.5], [4, 21], [5.5, 19.5]]), P.line(4, 8, 6, 8), P.line(4, 12, 5.5, 12), P.line(4, 16, 6, 16)];
  mk("body-height", tags("body-height", "身高", "height", "stature"), [head, body, ...ruler], {
    solid: [head, body],
    sep: [head],
    sec: (h) => h.area(body),
  });
}

{
  const ring = P.circle(12, 12, 8.5);
  const head = P.circle(12, 8.25, 1.6);
  const body = P.d("M8.5 17.5v-2.5c0-2.4 1.4-3.8 3.5-3.8s3.5 1.4 3.5 3.8v2.5Z");
  const ticks = [P.line(12, 3.5, 12, 5.25), P.line(5.75, 6, 7, 7.25), P.line(18.25, 6, 17, 7.25)];
  mk("bmi", tags("bmi", "身体质量指数", "body mass index"), [ring, head, body, ...ticks], {
    solid: [head, body],
    sec: (h) => h.disc(12, 12, 8.5),
  });
}

{
  const torso = P.d(torsoD);
  const tape = [P.d("M5.5 14c4 1.75 9 1.75 13 0"), P.rect(16.5, 12.5, 3, 3, 0.75), P.line(8, 13.75, 8, 15.25), P.line(11, 14.25, 11, 15.75), P.line(14, 14, 14, 15.5)];
  solid("waist-circumference", "腰围", torso, tape, { knock: tape, extra: ["waist measurement", "body measurement"] });
}

{
  const drop = P.d(dropD);
  const tests = [P.circle(9.25, 12.5, 0.9), P.circle(14.75, 12.5, 0.9), ...cross(12, 16.5, 1.4)];
  solid("blood-type", "血型", drop, tests, { knock: tests, extra: ["blood group", "blood typing"] });
}

{
  const vessel = P.circle(12, 12, 8.25);
  const lumen = P.circle(10.25, 10.25, 4.5);
  const plaques = [P.circle(16.25, 13.75, 1.15), P.circle(14.75, 16.25, 0.9), P.d("M14.5 8.5c2 1 3 2.5 3 4")];
  mk("cholesterol", tags("cholesterol", "胆固醇", "arterial plaque", "lipids"), [vessel, lumen, ...plaques], {
    solid: [vessel],
    knock: [lumen],
    sec: (h) => h.sub(h.disc(12, 12, 8.25), h.disc(10.25, 10.25, 4.5)),
  });
}

{
  const ring = P.d("M12 3a9 9 0 1 1-7.8 4.5");
  const heart = P.d("M12 16.5s-4-2.25-4-5a2.2 2.2 0 0 1 4-1.25 2.2 2.2 0 0 1 4 1.25c0 2.75-4 5-4 5Z");
  const check = P.poly([[8.25, 19], [10.25, 21], [14.5, 17]]);
  mk("health-score", tags("health-score", "健康评分", "health rating", "wellness score"), [ring, heart, check], {
    solid: [heart],
    sec: (h) => h.disc(12, 12, 8),
  });
}

module.exports = { defs, aliases };
