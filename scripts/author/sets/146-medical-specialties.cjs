// Medical & Healthcare — sections 24, 25, 27, 28, 29: maternal & reproductive health, pediatrics, dental,
// vision & ophthalmology, ENT & hearing.
const kit = require("../home-kit.cjs")({ category: "medical", lookBelow: 143 });
const { P, H, mk, alias, badge, look, add, tfAll, T, ell, defs, aliases } = kit;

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
/** Split an open path into dashes: `ranges` are [from, to] fractions of its length. */
const dashes = (d, ranges) => {
  const path = new H.paper.Path(d);
  const L = path.length;
  const out = ranges.map(([a, b]) => {
    const n = Math.max(2, Math.ceil(((b - a) * L) / 0.3));
    return P.poly(Array.from({ length: n + 1 }, (_, i) => {
      const p = path.getPointAt(L * (a + ((b - a) * i) / n));
      return [+p.x.toFixed(2), +p.y.toFixed(2)];
    }));
  });
  path.remove();
  return out;
};

const eyeD = "M2.5 12c2-4.1 5.4-6.5 9.5-6.5s7.5 2.4 9.5 6.5c-2 4.1-5.4 6.5-9.5 6.5S4.5 16.1 2.5 12Z";
const toothD =
  "M7.5 3.5c-2.5 0-4 2-4 4.75 0 2.5 1 4 1.75 6.25.6 1.9.9 6 2.75 6 1.6 0 1.8-3.2 2.4-4.6.35-.8.9-1.15 1.6-1.15s1.25.35 1.6 1.15c.6 1.4.8 4.6 2.4 4.6 1.85 0 2.15-4.1 2.75-6 .75-2.25 1.75-3.75 1.75-6.25 0-2.75-1.5-4.75-4-4.75-1.9 0-2.9 1-4.5 1s-2.6-1-4.5-1Z";
const headProfileD = "M7 20v-3.25c0-1.5-1.5-2.75-1.5-5.5C5.5 6.5 8.25 3.5 12.5 3.5c4 0 6.5 2.5 6.5 6.1 0 1.95-.9 3.35-2.5 4.45l.5 3-3 .5V21";
const noseD = "M10 3.5c0 4-.6 6.6-2.4 9-1.4 1.9-1.9 3.6-.9 4.8.9 1.1 2.5.9 3.3.2.8.7 3.2.7 4 0 .8.7 2.4.9 3.3-.2 1-1.2.5-2.9-.9-4.8-1.8-2.4-2.4-5-2.4-9";
const ear = () => look("hearing-accessibility");

// Same 16px concept: the manifest exposes a second term, not a second drawing.
alias("color-blind", "color-blindness");
alias("eye-off", "blindness");
alias("hearing-accessibility", "ear", "hearing");

// =====================================================================
// 24. Maternal & Reproductive Health
// =====================================================================
let pregnancy;
{
  const head = P.circle(11.5, 3.75, 2);
  const bodyD = "M8.5 21v-4.25C7.4 15 7 13 7.3 11c.25-1.65 1.45-2.5 3.2-2.5h1.75c1.6 0 2.7.9 2.9 2.4l.15 1.1c2.6.75 4.2 2.7 4.2 5 0 2.25-1.5 3.6-3.75 3.75V21";
  const body = P.d(bodyD);
  const arm = P.d("M10.25 11.75c.25 2.5 1.75 4 4.5 4.5");
  pregnancy = mk("pregnancy", tags("pregnancy", "怀孕", "pregnant", "expecting mother", "pregnant person", "孕妇"), [head, body, arm], {
    fill: (h) => h.union(h.area(head), h.sub(h.areaD(`${bodyD}Z`), h.band(arm, 1.5))),
    sec: (h) => h.areaD(`${bodyD}Z`),
  });
}
alias("pregnancy", "pregnant-person");

{
  const womb = P.circle(12, 12, 9);
  const head = P.circle(13.75, 8.5, 2.75);
  const body = P.d("M11.25 10.5c-2.75 1.25-3.5 4.5-1.5 6.5 1.75 1.75 5 1.5 6.25-1");
  const cord = P.d("M14 14.5c.75-.75 1.75-.75 2.5 0");
  mk("fetus", tags("fetus", "胎儿", "unborn baby", "fetal development"), [womb, head, body, cord], {
    fill: (h) => h.sub(h.disc(12, 12, 10), h.area(head), h.band(body, 2.25), h.band(cord, 1.25)),
    sec: (h) => h.disc(12, 12, 9),
  });
}

badge(pregnancy, "heart", {
  name: "prenatal-care",
  tags: tags("prenatal-care", "产前护理", "antenatal care", "pregnancy care"),
});

{
  const monitor = P.rect(2.5, 2.5, 19, 15, 2.5);
  const stand = [P.line(12, 17.5, 12, 21), P.line(8, 21, 16, 21)];
  const sectorD = "M12 5 6.5 12a7 7 0 0 0 11 0Z";
  const sector = P.d(sectorD);
  const head = P.circle(12.75, 11, 1.5);
  const body = P.d("M11 12.25c-.9.75-1 1.75-.25 2.5");
  mk("pregnancy-ultrasound", tags("pregnancy-ultrasound", "孕期超声", "prenatal ultrasound", "obstetric sonogram"), [monitor, ...stand, sector, head, body], {
    solid: [monitor],
    fill: (h) => h.union(h.sub(h.area(monitor), h.band(sector, 1.5)), h.sub(h.areaD(sectorD), h.disc(12.75, 11, 2.25), h.band(body, 2.25)), h.disc(12.75, 11, 1.5), h.band(body, 1), ...stand.map((p) => h.band(p, 2.5))),
    sec: (h) => h.area(monitor),
  });
}

{
  const head = P.circle(12, 5.5, 2.75);
  const bundle = P.rect(7.5, 10, 9, 5, 2.5);
  const hands = [P.d("M2.5 11.5 4.75 16c.9 1.75 2.4 2.75 4.25 2.75h2"), P.d("M21.5 11.5 19.25 16c-.9 1.75-2.4 2.75-4.25 2.75h-2")];
  const wrists = [P.line(8.5, 18.75, 8, 21.5), P.line(15.5, 18.75, 16, 21.5)];
  mk("childbirth", tags("childbirth", "分娩", "giving birth", "delivery", "labor and delivery", "产程"), [head, bundle, ...hands, ...wrists], {
    solid: [head, bundle],
    sec: (h) => h.union(h.area(head), h.area(bundle)),
  });
}
alias("childbirth", "labor-delivery");

let maternity;
{
  const mom = P.circle(15.5, 4.5, 2.25);
  const body = P.d("M21 21v-3.5c0-3.75-2.25-6.25-5.5-6.25-1.5 0-2.75.5-3.75 1.5");
  const babyHead = P.circle(6.5, 11.75, 2);
  const bundle = P.d("M4 15.5h9.5a2.75 2.75 0 0 1 0 5.5H7a3 3 0 0 1-3-3Z");
  maternity = mk("maternity-care", tags("maternity-care", "产科护理", "maternity", "mother and baby", "obstetric care"), [mom, body, babyHead, bundle], {
    solid: [mom, babyHead, bundle],
    sep: [bundle],
    sec: (h) => h.union(h.area(mom), h.area(babyHead), h.area(bundle)),
  });
}

badge(maternity, "heart", {
  name: "postpartum-care",
  tags: tags("postpartum-care", "产后护理", "postnatal care", "after birth care"),
});

{
  const mom = P.circle(14.5, 4.5, 2.25);
  const body = P.d("M8.5 21v-3.25c0-4 2.5-6.5 6-6.5s6 2.5 6 6.5V21");
  const babyHead = P.circle(7.5, 14.5, 2.5);
  const arm = P.line(6, 19.25, 16, 19.25);
  const drop = P.d("M5 4c1.1 1.3 1.75 2.2 1.75 2.95a1.75 1.75 0 1 1-3.5 0C3.25 6.2 3.9 5.3 5 4Z");
  mk("breastfeeding", tags("breastfeeding", "母乳喂养", "nursing", "breast milk"), [mom, body, babyHead, arm, drop], {
    solid: [mom, babyHead, drop],
    sep: [babyHead, arm],
    sec: (h) => h.union(h.area(mom), h.area(babyHead), h.area(drop)),
  });
}

{
  const egg = P.circle(14.5, 9.5, 6.5);
  const nucleus = P.circle(14.5, 9.5, 2.25);
  const head = ell(6, 18, 2, 1.4, -45);
  const tail = P.d("M4.6 19.4c-.8.8-.2 1.6-1 2.4");
  const motion = P.d("M8.5 15.5 9.5 14.5");
  mk("fertility", tags("fertility", "生育力", "conception", "fertilization", "egg and sperm"), [egg, nucleus, P.d(head.d), tail, motion], {
    fill: (h) => h.union(h.sub(h.disc(14.5, 9.5, 7.25), h.disc(14.5, 9.5, 3)), h.disc(14.5, 9.5, 1.5), h.scaled(h.areaD(head.d), 1.35, h.pt(6, 18)), h.band(tail, 2.5), h.band(motion, 2.5)),
    sec: (h) => h.disc(14.5, 9.5, 6.5),
  });
}

{
  const head = ell(16, 8, 3.5, 2.5, -45);
  const tail = P.d("M13.5 10.5c-2 2 .5 3.5-1.5 5.5s-4.5-.5-6.5 1.5-.5 3.25-2 4.25");
  mk("sperm", tags("sperm", "精子", "sperm cell", "male fertility"), [head, tail], {
    solid: [head],
    sec: (h) => h.area(head),
  });
}

{
  const shell = P.circle(12, 12, 9);
  const cells = [P.circle(9.25, 9.25, 2.6), P.circle(14.75, 9.25, 2.6), P.circle(9.25, 14.75, 2.6), P.circle(14.75, 14.75, 2.6)];
  mk("embryo", tags("embryo", "胚胎", "early embryo", "cell division"), [shell, ...cells], {
    fill: (h) => h.union(h.sub(h.disc(12, 12, 10), h.disc(12, 12, 8)), ...cells.map((c) => h.disc(c.cx, c.cy, 2.25))),
    sec: (h) => h.disc(12, 12, 9),
  });
}

let newborn;
{
  const bundleD = "M12 2.75c3.6 0 6 2.9 6 6.75v5.25c0 4-2.6 6.5-6 6.5s-6-2.5-6-6.5V9.5c0-3.85 2.4-6.75 6-6.75Z";
  const bundle = P.d(bundleD);
  const face = P.circle(12, 8.25, 2.6);
  const wrap = [P.d("M6 13c3 .25 5.5 1.5 7.5 4"), P.d("M18 13.25c-1.5.25-2.75.9-3.75 1.75")];
  newborn = mk("newborn", tags("newborn", "新生儿", "neonate", "swaddled baby"), [bundle, face, ...wrap], {
    fill: (h) => h.union(h.sub(h.scaled(h.areaD(bundleD), 1.08), h.disc(12, 8.25, 3.35), ...wrap.map((p) => h.band(p, 1.5))), h.disc(12, 8.25, 1.85)),
    sec: (h) => h.sub(h.areaD(bundleD), h.disc(12, 8.25, 2.6)),
  });
}

{
  const pack = P.circle(12, 12, 9);
  const pills = Array.from({ length: 7 }, (_, i) => {
    const a = ((-90 + 30 + i * (300 / 6)) * Math.PI) / 180;
    return P.circle(+(12 + 5.5 * Math.cos(a)).toFixed(2), +(12 + 5.5 * Math.sin(a)).toFixed(2), 1.1);
  });
  const start = P.poly([[10.5, 5], [12, 6.5], [10.5, 8]]);
  mk("contraception", tags("contraception", "避孕", "birth control", "contraceptive pill pack"), [pack, ...pills, start], {
    fill: (h) => h.sub(h.disc(12, 12, 10), ...pills.map((p) => h.disc(p.cx, p.cy, 1.5)), h.band(start, 1.5)),
    sec: (h) => h.disc(12, 12, 9),
  });
}

{
  const ring = P.d("M19.4 8.5A8.25 8.25 0 1 1 15.5 4.5");
  const head = P.poly([[15.25, 1.75], [18.5, 4.5], [15.25, 7.25]]);
  const drop = P.d("M12 8c1.8 2.1 3 3.7 3 5.1a3 3 0 1 1-6 0c0-1.4 1.2-3 3-5.1Z");
  mk("menstrual-cycle", tags("menstrual-cycle", "月经周期", "period cycle", "menstruation"), [ring, head, drop], {
    solid: [drop],
    sec: (h) => h.area(drop),
  });
}

// =====================================================================
// 25. Pediatrics
// =====================================================================
{
  const head = P.circle(8, 5.5, 2.5);
  const coat = P.d("M2 21v-3.5C2 14 4.5 11.5 8 11.5s6 2.5 6 6V21");
  const scope = P.d("M5.5 13.5v1.75a2.5 2.5 0 0 0 5 0V13.5");
  const kid = P.circle(18.5, 12.5, 2);
  const kidBody = P.d("M15.5 21v-1c0-2 1.25-3.25 3-3.25s3 1.25 3 3.25v1");
  mk("pediatrician", tags("pediatrician", "儿科医生", "children's doctor", "paediatrician"), [head, coat, scope, kid, kidBody], {
    solid: [head, kid],
    knock: [scope],
    fill: (h) => h.union(h.area(head), h.area(kid), h.sub(h.areaD("M2 21v-3.5C2 14 4.5 11.5 8 11.5s6 2.5 6 6V21Z"), h.band(scope, 1.25)), h.band(coat, 2.5), h.areaD("M15.5 21v-1c0-2 1.25-3.25 3-3.25s3 1.25 3 3.25v1Z"), h.band(kidBody, 2.5)),
    sec: (h) => h.union(h.areaD("M2 21v-3.5C2 14 4.5 11.5 8 11.5s6 2.5 6 6V21Z"), h.area(kid)),
  });
}

badge(look("baby"), "heart", {
  name: "pediatric-care",
  tags: tags("pediatric-care", "儿科护理", "child care", "paediatric care"),
});

{
  const face = P.circle(8.5, 9, 5.75);
  const eyes = [P.dot(6.75, 8.5, 0.3), P.dot(10.25, 8.5, 0.3)];
  const smile = P.d("M7 11.25c1 .75 2 .75 3 0");
  const curl = P.d("M8.5 3.25c0-1 1-1.5 1.75-.75");
  const syringe = tfAll([
    P.rect(12.5, 15.25, 7, 3.5, 1),
    P.line(19.5, 17, 22, 17),
    P.line(10.5, 17, 12.5, 17),
    P.line(10.5, 15.25, 10.5, 18.75),
    P.line(15, 15.25, 15, 16.5),
  ], { r: -45, at: [16.25, 17] });
  mk("child-vaccine", tags("child-vaccine", "儿童疫苗", "childhood immunization", "pediatric vaccination"), [face, ...eyes, smile, curl, ...syringe], {
    solid: [face, syringe[0]],
    knock: [...eyes, smile, syringe[4]],
    sec: (h) => h.union(h.area(face), h.area(syringe[0])),
  });
}

{
  const axes = P.d("M3 3v18h18");
  const curves = [P.d("M6.5 17.5c4-.75 8-3.5 13-10"), P.d("M6.5 19c4.5-.5 9-2 13-5.5")];
  const point = P.circle(13, 14.75, 1.5);
  mk("growth-chart", tags("growth-chart", "生长曲线", "growth percentile chart", "child growth"), [axes, ...curves, point], {
    solid: [point],
    sep: [point],
    sec: (h) => h.areaD("M3 17.5h3.5c4-.75 8-3.5 13-10V21H3Z"),
  });
}

{
  const tray = P.d("M2.5 10.5h19c0 2.5-2 4.5-4.5 4.5H7c-2.5 0-4.5-2-4.5-4.5Z");
  const base = P.rect(5, 15, 14, 6, 1.5);
  const dial = P.line(10.5, 18, 13.5, 18);
  const head = P.circle(7, 6.75, 2);
  const body = P.rect(9.75, 5.25, 9, 3, 1.5);
  mk("baby-weight", tags("baby-weight", "婴儿体重", "baby scale", "infant weighing"), [tray, base, dial, head, body], {
    solid: [tray, base, head, body],
    knock: [dial],
    sec: (h) => h.union(h.area(tray), h.area(base)),
  });
}

{
  const face = P.circle(8.5, 12.5, 5.75);
  const eyes = [P.dot(6.75, 12, 0.3), P.dot(10.25, 12, 0.3)];
  const mouth = P.d("M7.25 14.75c.8.5 1.7.5 2.5 0");
  const curl = P.d("M8.5 6.75c0-1 1-1.5 1.75-.75");
  const thermoD = "M17.5 3a2 2 0 0 1 2 2v9.4a3.25 3.25 0 1 1-4 0V5a2 2 0 0 1 2-2Z";
  const thermo = P.d(thermoD);
  const level = P.line(17.5, 9, 17.5, 16.75);
  mk("baby-temperature", tags("baby-temperature", "婴儿体温", "infant temperature", "baby fever"), [face, ...eyes, mouth, curl, thermo, level], {
    solid: [face, thermo],
    knock: [...eyes, mouth, level],
    sec: (h) => h.union(h.area(face), h.areaD(thermoD)),
  });
}

{
  const hoodD = "M3.5 13V8.5a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4V13";
  const hood = P.d(hoodD);
  const tray = P.rect(2.5, 13, 19, 3, 1);
  const baby = [P.circle(8, 10.5, 1.25), P.line(10.25, 10.75, 15.5, 10.75)];
  const legs = [P.line(6, 16, 6, 19.25), P.line(18, 16, 18, 19.25)];
  const wheels = [P.circle(6, 20.75, 1), P.circle(18, 20.75, 1)];
  mk("medical-incubator", tags("medical-incubator", "医用保温箱", "infant incubator", "neonatal incubator"), [hood, tray, ...baby, ...legs, ...wheels], {
    fill: (h) => h.union(h.sub(h.union(h.areaD(`${hoodD}Z`), h.band(hood, 2.5)), h.disc(8, 10.5, 2), h.band(baby[1], 3)), h.disc(8, 10.5, 1), h.band(baby[1], 1.5), h.rrect(1.75, 12.25, 20.5, 4.5, 1.75), ...legs.map((p) => h.band(p, 2.5)), ...wheels.map((p) => h.disc(p.cx, p.cy, 1.6))),
    sec: (h) => h.union(h.areaD(`${hoodD}Z`), h.area(tray)),
  });
}

badge(newborn, "heart", {
  name: "neonatal-care",
  tags: tags("neonatal-care", "新生儿护理", "newborn care", "nicu care"),
});

{
  const heads = [P.circle(4.5, 14, 1.5), P.circle(11, 10, 1.85), P.circle(18.25, 5.25, 2.25)];
  const bodies = [
    P.d("M2.25 21v-1.5c0-1.4 1-2.25 2.25-2.25s2.25.85 2.25 2.25V21"),
    P.d("M8.25 21v-4c0-1.75 1.1-3 2.75-3s2.75 1.25 2.75 3v4"),
    P.d("M15 21v-8c0-2 1.3-3.5 3.25-3.5s3.25 1.5 3.25 3.5v8"),
  ];
  mk("child-development", tags("child-development", "儿童发育", "developmental milestones", "child growth stages"), [...heads, ...bodies], {
    solid: heads,
    sec: (h) => h.union(...heads.map((p) => h.area(p)), ...bodies.map((p) => h.areaD(`${p.d}Z`))),
  });
}

{
  const bottleD = "M5.5 6.5h7l1.5 2.5v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Z";
  const bottle = P.d(bottleD);
  const cap = P.rect(6, 2.5, 6, 4, 1);
  const label = P.rect(6.5, 12, 5, 5, 1);
  const medical = cross(9, 14.5, 1.1);
  const cup = P.d("M15.5 13h6l-1 7.5h-4Z");
  const tick = P.line(17, 16, 19.75, 16);
  mk("pediatric-medication", tags("pediatric-medication", "儿童药物", "children's medicine", "liquid medicine dose"), [bottle, cap, label, ...medical, cup, tick], {
    solid: [bottle, cap, cup],
    knock: [label, ...medical, tick],
    fill: (h) => h.union(h.sub(h.union(h.areaD(bottleD), h.band(bottle, 2.5), h.area(cap), h.band(cap, 2.5)), h.rrect(6.25, 11.75, 5.5, 5.5, 1.1), h.band(P.line(6, 6.5, 12, 6.5), 1.5)), ...cross(9, 14.5, 1.1).map((p) => h.band(p, 1.5)), h.areaD("M15.5 13h6l-1 7.5h-4Z"), h.band(cup, 2.5)).subtract(h.band(tick, 1.5)),
    sec: (h) => h.union(h.areaD(bottleD), h.areaD("M15.5 13h6l-1 7.5h-4Z")),
  });
}

{
  const frame = P.rect(3, 5, 18, 10, 1.5);
  const bars = [P.line(7.5, 5, 7.5, 15), P.line(12, 5, 12, 15), P.line(16.5, 5, 16.5, 15)];
  const legs = [P.line(5, 15, 5, 18.5), P.line(19, 15, 19, 18.5)];
  const wheels = [P.circle(5, 20.25, 1.25), P.circle(19, 20.25, 1.25)];
  mk("pediatric-bed", tags("pediatric-bed", "儿科病床", "hospital crib", "children's hospital bed"), [frame, ...bars, ...legs, ...wheels], {
    fill: (h) => h.union(h.band(frame, 2.5), ...bars.map((p) => h.band(p, 2.5)), ...legs.map((p) => h.band(p, 2.5)), ...wheels.map((p) => h.disc(p.cx, p.cy, 2))),
    sec: (h) => h.area(frame),
  });
}

// =====================================================================
// 27. Dental
// =====================================================================
let tooth;
{
  const outline = P.d(toothD);
  const shine = P.d("M7 8c.3-1.2 1-1.9 2-2.1");
  tooth = mk("tooth", tags("tooth", "牙齿", "molar", "dental"), [outline, shine], {
    solid: [outline],
    knock: [shine],
    sec: (h) => h.areaD(toothD),
  });
}

{
  const left = T(toothD, { s: 0.62, dx: -4.5 });
  const right = T(toothD, { s: 0.62, dx: 4.5 });
  mk("teeth", tags("teeth", "牙列", "dentition", "row of teeth"), [left, right], {
    solid: [left, right],
    sec: (h) => h.union(h.area(left), h.area(right)),
  });
}

badge(tooth, "search", {
  name: "dental-check",
  tags: tags("dental-check", "牙科检查", "dental checkup", "dental exam"),
});

{
  const t = T(toothD, { s: 0.78, at: [12, 12], dx: -2.5, dy: 2 });
  const sparkle = P.d("M18.5 2.5c.3 1.9 1.1 2.7 3 3-1.9.3-2.7 1.1-3 3-.3-1.9-1.1-2.7-3-3 1.9-.3 2.7-1.1 3-3Z");
  const small = [P.line(20.5, 11.25, 20.5, 13.75), P.line(19.25, 12.5, 21.75, 12.5)];
  mk("dental-cleaning", tags("dental-cleaning", "洗牙", "teeth cleaning", "scale and polish"), [t, sparkle, ...small], {
    solid: [t, sparkle],
    sec: (h) => h.union(h.area(t), h.area(sparkle)),
  });
}

{
  const body = tfAll([P.rect(1.5, 13.5, 14, 4, 2)], { r: -45, at: [8.5, 15.5] })[0];
  const neck = P.d("M14 10 16.5 7.5");
  const head = P.rect(15, 3, 6, 4, 1.25);
  const bur = P.line(18, 7, 18, 11);
  const grip = tfAll([P.line(5, 14.25, 5, 16.75), P.line(7.5, 14.25, 7.5, 16.75)], { r: -45, at: [8.5, 15.5] });
  mk("dental-drill", tags("dental-drill", "牙钻", "dental handpiece", "dentist drill"), [body, neck, head, bur, ...grip], {
    solid: [body, head],
    knock: grip,
    sec: (h) => h.union(h.area(body), h.area(head)),
  });
}

{
  const mirror = P.circle(16.5, 7.5, 4);
  const shine = P.d("M14.5 7c.2-1 .9-1.7 1.9-1.9");
  const neck = P.line(13.75, 10.25, 11, 13);
  const handle = tfAll([P.rect(1.25, 16.25, 13, 2.5, 1.25)], { r: -45, at: [7.75, 17.5] })[0];
  mk("dental-mirror", tags("dental-mirror", "牙科镜", "mouth mirror", "dental inspection mirror"), [mirror, shine, neck, handle], {
    solid: [mirror, handle],
    knock: [shine],
    sec: (h) => h.area(mirror),
  });
}

{
  const chair = P.d("M3.5 3.5 6 13.5h7.5l3.5 3.5h3.5");
  const post = P.line(10, 13.5, 10, 19.5);
  const foot = P.line(6, 20.5, 14, 20.5);
  const arm = P.d("M19.5 13.5V3.5h-4");
  const lamp = P.d("M13 7.5a2.5 2.5 0 0 1 5 0Z");
  mk("dental-chair", tags("dental-chair", "牙科椅", "dentist chair", "dental unit"), [chair, post, foot, arm, lamp], {
    solid: [lamp],
    sec: (h) => h.union(h.areaD("M4.5 3.5h0L7 12.5h6.5l3.5 3.5h3.5V17.5H6Z"), h.areaD("M13 7.5a2.5 2.5 0 0 1 5 0Z")),
  });
}

{
  const film = P.rect(3, 3, 18, 18, 3);
  const t = T(toothD, { s: 0.6 });
  mk("dental-x-ray", tags("dental-x-ray", "牙科 X 光", "dental radiograph", "tooth x-ray"), [film, t], {
    solid: [film],
    knock: [t],
    sec: (h) => h.area(film),
  });
}

{
  const t = T(toothD, { s: 0.88, dy: 1 });
  const wire = [P.line(2, 9.5, 9.75, 9.5), P.line(14.25, 9.5, 22, 9.5)];
  const bracket = P.rect(9.75, 7.5, 4.5, 4, 1);
  mk("dental-braces", tags("dental-braces", "牙套", "orthodontic braces", "braces"), [t, ...wire, bracket], {
    fill: (h) => h.union(h.sub(h.union(h.area(t), h.band(t, 2.5)), h.band(P.line(0, 9.5, 24, 9.5), 4.25), h.rrect(8.5, 6.25, 7, 6.5, 2)), ...wire.map((p) => h.band(p, 1.75)), h.rrect(9.5, 7.25, 5, 4.5, 1.1)),
    sec: (h) => h.area(t),
  });
}

{
  const crown = P.d("M7 3h10c1.65 0 3 1.35 3 3 0 2.5-1.75 4.5-4.25 4.5h-7.5C5.75 10.5 4 8.5 4 6c0-1.65 1.35-3 3-3Z");
  const screw = P.d("M8.5 13h7l-.75 6L12 21.5 9.25 19Z");
  const threads = [P.line(9.25, 15.5, 14.75, 14.5), P.line(9.5, 18, 14.5, 17)];
  const post = P.line(12, 10.5, 12, 13);
  mk("dental-implant", tags("dental-implant", "种植牙", "tooth implant", "implant crown"), [crown, post, screw, ...threads], {
    solid: [crown, screw],
    knock: threads,
    sec: (h) => h.union(h.area(crown), h.area(screw)),
  });
}

{
  const t = T(toothD, { s: 0.62, dy: -4.5 });
  const socket = P.d("M2.5 20.5h5c1 0 1.5-1.75 4.5-1.75s3.5 1.75 4.5 1.75h5");
  const arrows = [P.line(3.5, 14, 3.5, 7.5), P.poly([[2, 9], [3.5, 7.5], [5, 9]]), P.line(20.5, 14, 20.5, 7.5), P.poly([[19, 9], [20.5, 7.5], [22, 9]])];
  mk("tooth-extraction", tags("tooth-extraction", "拔牙", "tooth removal", "dental extraction"), [t, socket, ...arrows], {
    solid: [t],
    sec: (h) => h.area(t),
  });
}

{
  const outline = P.d(toothD);
  const canals = [P.d("M10 9.5c-.25 3-.8 5.75-1.75 8.5"), P.d("M14 9.5c.25 3 .8 5.75 1.75 8.5"), P.d("M10 9.5c1.3-1 2.7-1 4 0")];
  mk("root-canal", tags("root-canal", "根管治疗", "endodontic treatment", "root canal therapy"), [outline, ...canals], {
    solid: [outline],
    knock: canals,
    sec: (h) => h.areaD(toothD),
  });
}

{
  const outline = P.d(toothD);
  const hole = P.d("M13.25 6.75c1.25-.6 2.6.2 2.5 1.5-.1 1.4-1.75 2-2.75 1.2-.9-.7-.8-2.2.25-2.7Z");
  mk("dental-cavity", tags("dental-cavity", "龋齿", "tooth decay", "caries"), [outline, hole], {
    solid: [outline, hole],
    fill: (h) => h.union(h.sub(h.union(h.areaD(toothD), h.band(outline, 2.5)), h.scaled(h.areaD(hole.d), 1.6, h.pt(14.25, 8.1))), h.areaD(hole.d)),
    sec: (h) => h.areaD(toothD),
  });
}

{
  const gumD = "M2.5 3.5h19v4.25c0 1.5-1 2.5-2.25 2.5-1.5 0-1.75-1.5-3.25-1.5S14 10.25 12 10.25 9.5 8.75 8 8.75 6.25 10.25 4.75 10.25C3.5 10.25 2.5 9.25 2.5 7.75Z";
  const gum = P.d(gumD);
  const teeth = [P.d("M4.75 10.25v5.25a2 2 0 0 0 4 0V9"), P.d("M10 10.25v7.25a2 2 0 0 0 4 0v-7.25"), P.d("M15.25 9v6.5a2 2 0 0 0 4 0v-5.25")];
  mk("gum", tags("gum", "牙龈", "gums", "gingiva"), [gum, ...teeth], {
    solid: [gum],
    sec: (h) => h.areaD(gumD),
  });
}

{
  const lipsD = "M2.5 12c2.5-3 5-4.5 7-4.5 1 0 1.75.5 2.5.5s1.5-.5 2.5-.5c2 0 4.5 1.5 7 4.5-2.5 3-5.5 4.5-9.5 4.5S5 15 2.5 12Z";
  const lips = P.d(lipsD);
  const line = P.d("M5 12c2.5.5 4.75.75 7 .75s4.5-.25 7-.75");
  mk("mouth", tags("mouth", "口腔", "lips", "oral"), [lips, line], {
    solid: [lips],
    knock: [line],
    sec: (h) => h.areaD(lipsD),
  });
}

// =====================================================================
// 28. Vision & Ophthalmology
// =====================================================================
{
  const chart = P.rect(4, 2.5, 16, 19, 2);
  const letterE = [P.poly([[14.5, 5.75], [9.5, 5.75], [9.5, 11.75], [14.5, 11.75]]), P.line(9.5, 8.75, 13.5, 8.75)];
  const rows = [P.line(8, 15, 16, 15), P.line(9.5, 18.25, 14.5, 18.25)];
  mk("eye-test", tags("eye-test", "视力检查", "eye chart", "vision test", "snellen chart"), [chart, ...letterE, ...rows], {
    solid: [chart],
    knock: [...letterE, ...rows],
    sec: (h) => h.area(chart),
  });
}

{
  const lenses = [P.circle(6.5, 14, 3.75), P.circle(17.5, 14, 3.75)];
  const bridge = P.d("M10.25 13.5c1-.9 2.5-.9 3.5 0");
  const temples = [P.d("M2.75 13.25 4 7.5l2-1"), P.d("M21.25 13.25 20 7.5l-2-1")];
  const shine = [P.d("M5 13c.25-.8.8-1.35 1.6-1.6"), P.d("M16 13c.25-.8.8-1.35 1.6-1.6")];
  mk("eyeglasses", tags("eyeglasses", "眼镜", "glasses", "spectacles"), [...lenses, bridge, ...temples, ...shine], {
    solid: lenses,
    knock: shine,
    sec: (h) => h.union(...lenses.map((p) => h.area(p))),
  });
}

{
  // A hand pointing up with the shallow lens dish balanced on the index fingertip.
  const handD = "M7 15.5V9.75a2.25 2.25 0 0 1 4.5 0V13a1.75 1.75 0 0 1 3.5 0v.5a1.75 1.75 0 0 1 3.5 0V17.5c0 2.75-2 4.75-4.75 4.75H12c-2 0-3.5-1-4.5-2.5L4.5 16c-.6-.9.5-2 1.4-1.4Z";
  const hand = P.d(handD);
  const knucks = [P.line(11.5, 13, 11.5, 16), P.line(15, 13.5, 15, 16)];
  const bowlD = "M3.75 4.25c0 1.6 2.45 2.75 5.5 2.75s5.5-1.15 5.5-2.75";
  const bowl = P.d(bowlD);
  const rim = ell(9.25, 4.25, 5.5, 1.5);
  mk("contact-lens", tags("contact-lens", "隐形眼镜", "contact lenses", "soft lens"), [bowl, rim, hand, ...knucks], {
    fill: (h) =>
      h.union(
        h.sub(h.union(h.areaD(`${bowlD}Z`), h.band(bowl, 2.5), h.band(rim, 2.5)), h.sub(h.area(rim), h.band(rim, 2.5))),
        h.sub(h.union(h.areaD(handD), h.band(hand, 2.5)), h.band(bowl, 4.5), ...knucks.map((p) => h.band(p, 1.5))),
      ),
    sec: (h) => h.union(h.areaD(`${bowlD}Z`), h.area(rim)),
  });
}

{
  const globe = P.circle(12, 12, 9);
  const disc = P.circle(9, 12, 1.75);
  const vessels = [
    P.d("M10.25 10.75c2-2.5 4.5-3.5 7.75-3.75"),
    P.d("M10.25 13.25c2 2.5 4.5 3.5 7.75 3.75"),
    P.d("M13 9c.25-1.75 1-3 2-4"),
    P.d("M13 15c.25 1.75 1 3 2 4"),
    P.d("M7.25 12H4.5"),
  ];
  const macula = P.dot(16, 12, 0.35);
  mk("retina", tags("retina", "视网膜", "fundus", "eye fundus"), [globe, disc, ...vessels, macula], {
    solid: [globe],
    knock: [disc, ...vessels, macula],
    sec: (h) => h.disc(12, 12, 9),
  });
}

{
  const outline = P.d(eyeD);
  const iris = P.circle(12, 12, 3.75);
  const cloud = P.d("M9.75 13.25h4.5a1.25 1.25 0 0 0 .1-2.5 2 2 0 0 0-3.75-.5 1.5 1.5 0 0 0-.85 3Z");
  mk("cataract", tags("cataract", "白内障", "clouded lens", "cataract eye"), [outline, iris, cloud], {
    fill: (h) => h.union(h.sub(h.scaled(h.areaD(eyeD), 1.08), h.disc(12, 12, 4.5)), h.sub(h.disc(12, 12, 3), h.band(cloud, 1.25))),
    sec: (h) => h.areaD(eyeD),
  });
}

{
  const frame = P.rect(3, 3, 18, 18, 3.5);
  const view = P.circle(12, 12, 4.5);
  const pupil = P.dot(12, 12, 0.35);
  const hatch = [P.line(4.5, 9, 9, 4.5), P.line(15, 4.5, 19.5, 9), P.line(4.5, 15, 9, 19.5), P.line(15, 19.5, 19.5, 15)];
  mk("glaucoma", tags("glaucoma", "青光眼", "tunnel vision", "optic nerve damage"), [frame, view, pupil, ...hatch], {
    fill: (h) => h.union(h.sub(h.rrect(1.75, 1.75, 20.5, 20.5, 4.75), h.disc(12, 12, 5.25)), h.disc(12, 12, 1.1)),
    sec: (h) => h.sub(h.area(frame), h.disc(12, 12, 4.5)),
  });
}

{
  const left = P.d("M12 5.5c-4.1 0-7.5 2.4-9.5 6.5 2 4.1 5.4 6.5 9.5 6.5");
  const right = [
    ...dashes("M12 5.5c4.1 0 7.5 2.4 9.5 6.5", [[0.15, 0.4], [0.62, 0.95]]),
    ...dashes("M21.5 12c-2 4.1-5.4 6.5-9.5 6.5", [[0.05, 0.38], [0.6, 0.85]]),
  ];
  const iris = P.d("M12 9a3 3 0 0 0 0 6");
  const irisDash = dashes("M12 9a3 3 0 0 1 0 6", [[0.3, 0.7]]);
  mk("low-vision", tags("low-vision", "低视力", "visual impairment", "partial sight"), [left, ...right, iris, ...irisDash], {
    fill: (h) => h.union(h.sub(h.areaD("M12 4.75c-4.6 0-8.3 2.75-10.4 7.25 2.1 4.5 5.8 7.25 10.4 7.25Z"), h.disc(12, 12, 3.75)), h.areaD("M12 9.75a2.25 2.25 0 0 0 0 4.5Z"), ...right.map((p) => h.band(p, 2.5)), ...irisDash.map((p) => h.band(p, 2.5))),
    sec: (h) => h.areaD("M12 5.5c-4.1 0-7.5 2.4-9.5 6.5 2 4.1 5.4 6.5 9.5 6.5Z"),
  });
}

{
  const field = P.circle(12, 12, 9);
  const axes = [P.line(12, 3, 12, 21), P.line(3, 12, 21, 12)];
  const center = P.circle(12, 12, 1.25);
  const points = [P.dot(7.5, 7.75, 0.4), P.dot(16.25, 8.5, 0.4), P.dot(8.5, 16.5, 0.4), P.dot(16, 15.75, 0.4)];
  mk("visual-field-test", tags("visual-field-test", "视野检查", "perimetry", "visual field"), [field, ...axes, center, ...points], {
    fill: (h) => h.sub(h.disc(12, 12, 10), ...axes.map((p) => h.band(p, 1.25)), h.band(center, 1.25), ...points.map((p) => h.disc(p.x, p.y, 0.95))),
    sec: (h) => h.disc(12, 12, 9),
  });
}

{
  const base = P.line(2.5, 21, 21.5, 21);
  const stage = P.rect(5, 17, 11, 4, 1);
  const scope = P.rect(2.5, 9, 9, 4, 1.5);
  const column = P.line(9, 13, 9, 17);
  const slit = P.rect(12.5, 3, 2.5, 9, 1);
  const beam = P.line(13.75, 12, 13.75, 15);
  const chinRest = [P.line(19, 21, 19, 4.5), P.line(19, 14, 17, 14)];
  mk("slit-lamp", tags("slit-lamp", "裂隙灯", "slit lamp microscope", "biomicroscope"), [base, stage, scope, column, slit, beam, ...chinRest], {
    solid: [stage, scope, slit],
    sec: (h) => h.union(h.area(stage), h.area(scope), h.area(slit)),
  });
}

badge(look("eye"), [P.d("M14.5 19.5a3.5 3.5 0 0 1 7 0"), P.line(18, 19.5, 19.75, 17.25)], {
  name: "eye-pressure",
  tags: tags("eye-pressure", "眼压", "intraocular pressure", "tonometry"),
});

// =====================================================================
// 29. ENT & Hearing
// =====================================================================
{
  const band = P.d("M4 14v-2a8 8 0 0 1 16 0v2");
  const cups = [P.rect(2.5, 13, 4, 7.5, 1.75), P.rect(17.5, 13, 4, 7.5, 1.75)];
  const wave = P.d("M9 17h1.25l1-2.5 1.5 5 1-2.5H15");
  mk("hearing-test", tags("hearing-test", "听力检查", "audiometry", "audiogram"), [band, ...cups, wave], {
    solid: cups,
    sec: (h) => h.union(...cups.map((p) => h.area(p))),
  });
}

{
  const e = ear();
  const shifted = tfAll(e.stroke, { dx: -2.5, dy: 1 });
  const coil = P.circle(18.5, 4.75, 2.25);
  const wire = P.d("M18.5 7v3.25c0 1.75-.75 3-2.25 3.75");
  mk("cochlear-implant", tags("cochlear-implant", "人工耳蜗", "cochlear implant processor", "bionic ear"), [...shifted, coil, wire], {
    fill: (h) => h.union(h.sub(h.union(h.band(shifted[0], 3), h.areaD(`${shifted[0].d}Z`)), h.band(shifted[1], 1.5)), h.sub(h.disc(18.5, 4.75, 3), h.disc(18.5, 4.75, 0.9)), h.band(wire, 2.5)),
    sec: (h) => h.union(h.areaD(`${shifted[0].d}Z`), h.disc(18.5, 4.75, 2.25)),
  });
}

{
  const handle = P.rect(4.5, 12.5, 5, 9, 2);
  const head = P.rect(3.5, 6.5, 9, 6, 2);
  const lens = P.circle(8, 9.5, 1.25);
  const speculum = P.d("M12.5 8 20.5 9v1L12.5 11");
  mk("otoscope", tags("otoscope", "耳镜", "ear scope", "auriscope"), [handle, head, lens, speculum], {
    solid: [handle, head, speculum],
    knock: [lens],
    sec: (h) => h.union(h.area(handle), h.area(head)),
  });
}

let nose;
{
  const outline = P.d(noseD);
  const nostrils = [P.d("M8.75 15.75c.5-.5 1.25-.5 1.5.25"), P.d("M15.25 15.75c-.5-.5-1.25-.5-1.5.25")];
  nose = mk("human-nose", tags("human-nose", "鼻部", "nose", "nasal"), [outline, ...nostrils], {
    fill: (h) => h.sub(h.union(h.areaD(`${noseD}Z`), h.band(outline, 2.5)), ...nostrils.map((p) => h.band(p, 1.5))),
    sec: (h) => h.areaD(`${noseD}Z`),
  });
}

{
  // Head in profile with the frontal (brow) and maxillary (cheek) sinus cavities filled in behind the nose.
  const profile = P.d("M7 21v-4.25c0-1.5-1.5-2.75-1.5-5.5C5.5 6.5 8.25 3 12.5 3c3.75 0 6 2.25 6.5 5.25l2.5 4.25-2 .75v2.25a2 2 0 0 1-2 2H16V21");
  const sinuses = [ell(15.5, 6.25, 1.75, 1), P.d("M13.25 10.25h4.25l-.75 2.75c-.5 1.25-1.75 1.5-2.75.5Z")];
  mk("sinus", tags("sinus", "鼻窦", "sinuses", "paranasal sinus"), [profile, ...sinuses], {
    solid: sinuses,
    sec: (h) => h.union(...sinuses.map((p) => h.areaD(p.d))),
  });
}

{
  const profile = P.d(headProfileD);
  const airway = P.d("M16.25 13.75H13.5c-1.25 0-2 .75-2 2V21");
  const eye = P.dot(15, 8.75, 0.35);
  mk("throat", tags("throat", "咽喉", "pharynx", "airway"), [profile, airway, eye], {
    fill: (h) => h.sub(h.union(h.areaD(`${headProfileD}H7Z`), h.band(profile, 2.5)), h.band(airway, 1.5), h.disc(15, 8.75, 0.9)),
    sec: (h) => h.band(airway, 3),
  });
}

{
  // Lips opened wide ("say ah"): the uvula hangs in the middle, a tonsil bulges from each side wall.
  const lipsD = "M2 11C4 7 7 4.75 9.5 4.75c1 0 1.75.5 2.5 1 .75-.5 1.5-1 2.5-1C17 4.75 20 7 22 11c-2.5 5.5-6 8.5-10 8.5S4.5 16.5 2 11Z";
  const lips = P.d(lipsD);
  const openD = "M5 11c1.75-2.5 4.25-3.75 7-3.75S17.25 8.5 19 11c-1.75 3.5-4.25 5.75-7 5.75S6.75 14.5 5 11Z";
  const open = P.d(openD);
  const uvula = P.d("M12 7.5v3");
  const lobes = [P.d("M6.5 9.75c1.25.5 2 1.4 2 2.5s-.75 2-1.75 2.4"), P.d("M17.5 9.75c-1.25.5-2 1.4-2 2.5s.75 2 1.75 2.4")];
  mk("tonsils", tags("tonsils", "扁桃体", "tonsil", "palatine tonsils"), [lips, open, uvula, ...lobes], {
    fill: (h) =>
      h.union(
        h.sub(h.union(h.areaD(lipsD), h.band(lips, 2.5)), h.areaD(openD)),
        h.band(uvula, 1.75),
        ...lobes.map((p) => h.union(h.areaD(`${p.d}Z`), h.band(p, 1.5))),
      ),
    sec: (h) => h.sub(h.areaD(lipsD), h.areaD(openD)),
  });
}

{
  const profile = T(headProfileD, { dx: -2.5 });
  const eye = P.dot(12.5, 8.75, 0.35);
  const waves = [P.d("M18.5 10a3 3 0 0 1 0 4"), P.d("M20.75 7.75a6.25 6.25 0 0 1 0 8.5")];
  mk("voice-health", tags("voice-health", "嗓音", "voice care", "vocal health"), [profile, eye, ...waves], {
    sec: (h) => h.areaD(`${profile.d}H4.5Z`),
  });
}

{
  const n = tfAll(nose.stroke, { s: 0.85, at: [12, 21], dx: -3.5 });
  const scents = [P.d("M16.5 11c-1-1.25 1-2.5 0-3.75s1-2.5 0-3.75"), P.d("M20 12.5c-1-1.25 1-2.5 0-3.75s1-2.5 0-3.75")];
  mk("sense-of-smell", tags("sense-of-smell", "嗅觉", "smell", "olfaction"), [...n, ...scents], {
    fill: (h) => h.union(h.sub(h.union(h.areaD(`${n[0].d}Z`), h.band(n[0], 2.5)), h.band(n[1], 1.5), h.band(n[2], 1.5)), ...scents.map((p) => h.band(p, 2.5))),
    sec: (h) => h.areaD(`${n[0].d}Z`),
  });
}

badge(ear(), [
  P.circle(18, 18, 2),
  P.line(18, 14.75, 18, 15.25),
  P.line(18, 20.75, 18, 21.25),
  P.line(14.75, 18, 15.25, 18),
  P.line(20.75, 18, 21.25, 18),
], {
  name: "ear-infection",
  tags: tags("ear-infection", "耳部感染", "otitis", "ear inflammation"),
});

{
  const e = ear();
  const shifted = tfAll(e.stroke, { dx: -3.5 });
  const rings = [P.line(17, 6.5, 19, 5), P.line(17.5, 10, 21, 10), P.line(17, 13.5, 19, 15)];
  const zig = P.poly([[18.75, 18], [19.75, 16.75], [20.75, 18], [21.75, 16.75]]);
  mk("tinnitus", tags("tinnitus", "耳鸣", "ringing in ears", "ear ringing"), [...shifted, ...rings, zig], {
    fill: (h) => h.union(h.sub(h.union(h.band(shifted[0], 3), h.areaD(`${shifted[0].d}Z`)), h.band(shifted[1], 1.5)), ...rings.map((p) => h.band(p, 2.5)), h.band(zig, 2.5)),
    sec: (h) => h.areaD(`${shifted[0].d}Z`),
  });
}

// Same 眩晕 concept as the section-05 symptom: one drawing, two keys.
alias("dizziness", "vertigo");

badge(nose, "x", {
  name: "nasal-congestion",
  tags: tags("nasal-congestion", "鼻塞", "stuffy nose", "blocked nose"),
});

module.exports = { defs, aliases };
