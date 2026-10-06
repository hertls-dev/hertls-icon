// Medical & Healthcare — sections 01-04: overview, anatomy, organs, bones and joints.
const kit = require("../home-kit.cjs")({ category: "medical", lookBelow: 140 });
const { P, mk, alias, badge, look, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const cross = (cx, cy, r = 2) => [P.line(cx - r, cy, cx + r, cy), P.line(cx, cy - r, cx, cy + r)];
const solid = (name, zh, outer, details = [], options = {}) =>
  mk(name, tags(name, zh, ...(options.extra ?? [])), [outer, ...details], {
    solid: [outer],
    knock: options.knock ?? [],
    sec: options.sec,
    fill: options.fill,
  });

const jointBody = (name, zh, x, y) => {
  const head = P.circle(12, 3.5, 1.5);
  const points = {
    neck: [12, 5.5],
    shoulderL: [8.5, 8.5],
    shoulderR: [15.5, 8.5],
    elbowL: [6.5, 12],
    elbowR: [17.5, 12],
    wristL: [4.5, 15],
    wristR: [19.5, 15],
    hipL: [10, 16.5],
    hipR: [14, 16.5],
    kneeL: [9, 19.2],
    kneeR: [15, 19.2],
    ankleL: [8.5, 21.25],
    ankleR: [15.5, 21.25],
  };
  const edges = [
    [points.neck, [12, 16.5]],
    [points.shoulderL, points.shoulderR],
    [points.hipL, points.hipR],
    [points.shoulderL, points.elbowL],
    [points.elbowL, points.wristL],
    [points.shoulderR, points.elbowR],
    [points.elbowR, points.wristR],
    [points.hipL, points.kneeL],
    [points.kneeL, points.ankleL],
    [points.hipR, points.kneeR],
    [points.kneeR, points.ankleR],
  ];
  const radius = 1.5;
  const near = ([px, py]) => Math.hypot(px - x, py - y) < 0.05;
  const shorten = (a, b) => {
    const [ax, ay] = a;
    const [bx, by] = b;
    if (!near(a) && !near(b)) return P.line(ax, ay, bx, by);
    if (near(a)) {
      const d = Math.hypot(bx - x, by - y);
      return P.line(x + ((bx - x) / d) * radius, y + ((by - y) / d) * radius, bx, by);
    }
    const d = Math.hypot(ax - x, ay - y);
    return P.line(ax, ay, x + ((ax - x) / d) * radius, y + ((ay - y) / d) * radius);
  };
  const skeleton = edges.map(([a, b]) => shorten(a, b));
  const joint = P.circle(x, y, radius);
  mk(name, tags(name, zh), [head, ...skeleton, joint], {
    fill: (h) =>
      h.sub(
        h.union(h.area(head), ...skeleton.map((p) => h.band(p, 2.15)), h.disc(x, y, radius + 0.35)),
        h.disc(x, y, 0.65),
      ),
    sec: (h) => h.disc(x, y, radius + 0.2),
  });
}

// 01. Healthcare overview
alias("medical", "healthcare");

{
  const body = P.rect(3, 5, 18, 16, 2);
  const roof = P.d("M5 5V3h14v2");
  const door = P.rect(9.5, 15, 5, 6, 1);
  const windows = [P.rect(5.5, 8, 3, 3, 0.5), P.rect(15.5, 8, 3, 3, 0.5)];
  mk("hospital", tags("hospital", "医院"), [body, roof, door, ...windows, ...cross(12, 10, 2)], {
    solid: [body],
    knock: [door, ...windows, ...cross(12, 10, 2)],
  });
}

{
  const house = P.d("M3.5 11.5 12 4l8.5 7.5V21h-17Z");
  const door = P.rect(9.5, 15.5, 5, 5.5, 1);
  mk("clinic", tags("clinic", "诊所"), [house, door, ...cross(12, 10.5, 1.8)], {
    solid: [house],
    knock: [door, ...cross(12, 10.5, 1.8)],
  });
}

{
  const head = P.circle(12, 5.25, 2.25);
  const coat = P.d("M5 21v-4.5c0-3.5 2.5-5.5 7-5.5s7 2 7 5.5V21");
  const coatFill = P.d("M3.75 22v-5.25c0-4.45 3.2-7 8.25-7s8.25 2.55 8.25 7V22Z");
  const lapels = [P.line(8, 12.5, 12, 17), P.line(16, 12.5, 12, 17)];
  const scope = P.d("M8.5 13v2.5a3.5 3.5 0 0 0 7 0V13M15.5 15.5h2v2");
  const chest = P.circle(17.5, 18, 0.75);
  mk("doctor", tags("doctor", "医生"), [head, coat, ...lapels, scope, chest], {
    solid: [head],
    sep: [head],
    fill: (h) => {
      const details = h.union(
        h.band(lapels[0], 1.25),
        h.band(lapels[1], 1.25),
        h.band(scope, 1.15),
        h.disc(17.5, 18, 0.55),
      );
      return h.union(h.area(head), h.sub(h.area(coatFill), details));
    },
    sec: (h) => h.area(coatFill),
  });
}

{
  const head = P.circle(12, 6.25, 2.25);
  const cap = P.d("M8.5 4.5 10 2.5h4l1.5 2");
  const body = P.d("M5.5 21v-4c0-3.5 2.5-5.5 6.5-5.5s6.5 2 6.5 5.5v4");
  mk("nurse", tags("nurse", "护士"), [head, cap, body, ...cross(12, 4.25, 0.9)], {
    solid: [head],
    sep: [head],
  });
}

{
  const head = P.circle(12, 5.5, 2.4);
  const shoulders = P.d("M4.5 21v-3.5c0-4 3-6.5 7.5-6.5s7.5 2.5 7.5 6.5V21");
  const wrist = P.d("M6.5 16.5h4");
  mk("patient", tags("patient", "患者"), [head, shoulders, wrist, ...cross(8.5, 16.5, 0.8)], {
    solid: [head],
    sep: [head],
  });
}

{
  const ears = [P.d("M5 4v6a5 5 0 0 0 10 0V4"), P.circle(5, 3.5, 1.25), P.circle(15, 3.5, 1.25)];
  const tube = P.d("M10 15v2.5a3.5 3.5 0 0 0 7 0V14");
  const chest = P.circle(18.25, 12.5, 1.75);
  mk("stethoscope", tags("stethoscope", "听诊器"), [...ears, tube, chest], {
    sec: (h) => h.disc(18.25, 12.5, 1.75),
  });
}

badge(look("calendar"), [...cross(18, 18, 1.75)], {
  name: "medical-appointment",
  tags: tags("medical-appointment", "医疗预约", "appointment", "healthcare schedule"),
});

{
  const shop = P.d("M4 9h16v12H4ZM3 9l2-5h14l2 5");
  const door = P.rect(9.5, 15.5, 5, 5.5, 1);
  const pill = P.d("M8 11.5a2 2 0 0 1 2.8 0l1.7 1.7-2.8 2.8L8 14.3a2 2 0 0 1 0-2.8Z");
  mk("pharmacy", tags("pharmacy", "药房"), [shop, door, pill, ...cross(16.5, 13, 1.5)], {
    solid: [shop],
    knock: [door, pill, ...cross(16.5, 13, 1.5)],
  });
}

badge(look("file-text"), [...cross(18, 18, 1.75)], {
  name: "medical-record",
  tags: tags("medical-record", "医疗记录", "health record", "clinical file"),
});

// 02. Human anatomy
{
  const head = P.circle(12, 3.75, 1.75);
  const torso = P.d("M8.5 7.5h7l1 6-2 7.5h-5l-2-7.5Z");
  const limbs = [P.line(8.5, 8.5, 4.5, 14), P.line(15.5, 8.5, 19.5, 14), P.line(10, 20.5, 8.5, 22.5), P.line(14, 20.5, 15.5, 22.5)];
  mk("human-body", tags("human-body", "人体"), [head, torso, ...limbs], { solid: [head, torso], sep: [head] });
}

{
  const profile = P.d("M7 20c-1-3-1.5-6.5-1-9.5C6.7 5.5 9 3 12.5 3c4.5 0 7 3 7 7 0 2-1 3.5-2.5 4.5l.5 3-3 .5V21");
  const face = [P.dot(15.5, 9.5, 0.35), P.d("M18.5 12.5h-2"), P.d("M14.5 16c1 .7 2 .7 3 0")];
  mk("human-head", tags("human-head", "头部"), [profile, ...face], { solid: [], sec: (h) => h.areaD("M7 20c-1-3-1.5-6.5-1-9.5C6.7 5.5 9 3 12.5 3c4.5 0 7 3 7 7 0 2-1 3.5-2.5 4.5l.5 3-3 .5V21Z") });
}

{
  const face = P.d("M12 2.75c4.5 0 7 3.4 7 8.2 0 5.5-3 9.8-7 9.8s-7-4.3-7-9.8c0-4.8 2.5-8.2 7-8.2Z");
  const details = [P.dot(9.25, 10, 0.45), P.dot(14.75, 10, 0.45), P.d("M12 10.5v3l-1 1"), P.d("M9.5 16.5c1.5 1 3.5 1 5 0")];
  solid("human-face", "面部", face, details, { knock: details });
}

{
  const neck = P.d("M9 4v5c0 2-1 3-3 4l-2 1.5V21h16v-6.5L18 13c-2-1-3-2-3-4V4");
  const center = P.line(12, 11, 12, 18);
  solid("neck", "颈部", neck, [center], { knock: [center] });
}

{
  const torso = P.d("M7 3.5 4.5 8v13h15V8L17 3.5c-1.5 1.5-3 2-5 2s-3.5-.5-5-2Z");
  const waist = P.d("M6.5 15c3.5 1.5 7.5 1.5 11 0");
  solid("torso", "躯干", torso, [waist], { knock: [waist] });
}

{
  const chest = P.d("M7 4.5 4.5 9v11.5h15V9L17 4.5c-1.5 1-3 1.5-5 1.5s-3.5-.5-5-1.5Z");
  const sternum = P.line(12, 7, 12, 17.5);
  const ribs = [P.d("M12 9c-2.5-1-4-.5-5 1.5"), P.d("M12 12c-3-1.25-4.5-.5-5.5 1.5"), P.d("M12 9c2.5-1 4-.5 5 1.5"), P.d("M12 12c3-1.25 4.5-.5 5.5 1.5")];
  solid("human-chest", "胸部", chest, [sternum, ...ribs], { knock: [sternum, ...ribs] });
}

{
  const abdomen = P.d("M7 3.5h10l1.5 6-2 11h-9l-2-11Z");
  const lines = [P.d("M8 8c2 1 6 1 8 0"), P.dot(12, 13, 0.45), P.d("M8.5 17c2 1 5 1 7 0")];
  solid("abdomen", "腹部", abdomen, lines, { knock: lines });
}

{
  const back = P.d("M7 3.5 4.5 8v13h15V8L17 3.5c-1.5 1.5-3 2-5 2s-3.5-.5-5-2Z");
  const spine = P.d("M12 6v12");
  const blades = [P.d("M7.5 8c1.5 2 2.5 3 4.5 3"), P.d("M16.5 8c-1.5 2-2.5 3-4.5 3")];
  solid("human-back", "背部", back, [spine, ...blades], { knock: [spine, ...blades] });
}

{
  const arm = P.d("M6 4c2-1 4 .5 4 2.5v5l4 3.5 2-2 3 2.5-4.5 4.5c-1.25 1.25-3.25 1.25-4.5 0l-6-5.5C7 12.5 6 10.5 6 8Z");
  const elbow = P.circle(10, 12, 1);
  solid("human-arm", "手臂", arm, [elbow], { knock: [elbow] });
}

{
  const upper = P.d("M5 5c2-1.5 4.5-.5 5 1.5l1.5 5.5 5 2 1.5-2 2 1.5-3 5-7-2.5C7.5 14 6 12 6 9Z");
  const joint = P.circle(11.5, 12, 1.4);
  solid("human-elbow", "手肘", upper, [joint], { knock: [joint] });
}

{
  const palm = P.d("M7 20V9c0-1.5 2-1.5 2 0V5c0-1.5 2-1.5 2 0v3-1V4c0-1.5 2-1.5 2 0v4-1V5c0-1.5 2-1.5 2 0v7l1-3c.5-1.5 2.5-1 2.25.5L18 15c-.5 4-3 7-6.5 7H10c-1.5 0-3-.5-3-2Z");
  const crease = P.d("M9 15c2-1 4-1 6 0");
  solid("human-hand", "手部", palm, [crease], { knock: [crease] });
}

{
  const finger = P.d("M9.5 21V7c0-2 1-3.5 2.5-3.5S14.5 5 14.5 7v7l1.5-2c1-1.25 3-.5 2.5 1.25L17 18c-.75 2.5-2.5 3.5-4.5 3.5Z");
  const jointLines = [P.line(10, 10, 14, 10), P.line(10, 14, 14, 14)];
  solid("human-finger", "手指", finger, jointLines, { knock: jointLines });
}

{
  const leg = P.d("M8 3.5h6l1 8-2 5.5v4.5H9.5L9 16l1-5Z");
  const knee = P.circle(12.5, 12.5, 1.2);
  solid("human-leg", "腿部", leg, [knee], { knock: [knee] });
}

{
  const leg = P.d("M8 3.5h6l.5 8.5 4 3-2 3-5-3-2 6.5H6L8.5 14Z");
  const joint = P.circle(11.5, 13, 1.5);
  solid("human-knee", "膝部", leg, [joint], { knock: [joint] });
}

{
  const foot = P.d("M7 3.5h6v10l6 3c2 1 1.5 4-.5 4.5H7c-2 0-3-1.5-2-3.5l2-4Z");
  const ankle = P.circle(11, 14.5, 1);
  solid("human-foot", "足部", foot, [ankle], { knock: [ankle] });
}

{
  const patch = P.d("M4 7c3-3 13-3 16 0v10c-3 3-13 3-16 0Z");
  const layers = [P.d("M4 11c4 2 12 2 16 0"), P.d("M4 15c4 2 12 2 16 0"), P.d("M8 7l-1.5-3"), P.d("M15 7l1-3")];
  solid("skin", "皮肤", patch, layers, { knock: layers.slice(0, 2) });
}

{
  const muscle = P.d("M5 17c1-3 3-4 5-4l2-7 3 1-1 4c3 0 5 2 5 5 0 3.5-3 6.5-7 6.5H7c-2 0-3-1-2-2Z");
  const fibers = [P.d("M9 15c2-1.5 5-1.5 7 0"), P.d("M10 18c2-1 4-1 6 0")];
  solid("muscle", "肌肉", muscle, fibers, { knock: fibers });
}

{
  const trunk = P.d("M12 21V9");
  const branches = [P.d("M12 12 7 8V4"), P.d("M12 15 17 11V5"), P.d("M12 18 7 16v-4"), P.circle(7, 4, 1), P.circle(17, 5, 1), P.circle(7, 12, 1)];
  mk("blood-vessel", tags("blood-vessel", "血管"), [trunk, ...branches], {
    sec: (h) => h.union(h.band(trunk, 2.5), ...branches.filter((p) => p.t === "circle").map((p) => h.area(p))),
  });
}

// 03. Organs and body systems
{
  const left = P.d("M11 6c-1.5-2-4-2-5 0-2 4-2 10 1 13 2 2 4 1 4-1Z");
  const right = P.d("M13 6c1.5-2 4-2 5 0 2 4 2 10-1 13-2 2-4 1-4-1Z");
  const airway = [P.line(12, 2.5, 12, 9), P.d("M12 7 9 10"), P.d("M12 7 15 10")];
  solid("lungs", "肺", left, [right, ...airway], { sec: (h) => h.union(h.area(left), h.area(right)) });
}

{
  const liver = P.d("M3 10.5C4.5 5.7 9 3.8 14.2 4.5c4.2.5 6.7 2.7 7.3 6.3-1.8 1.8-4.3 2.6-7 2.4-1.4-.1-2.7-.4-3.9-.8-.5 2.4-2 4.2-4.1 4.6-2.2.4-4.1-1.2-4.4-3.4-.2-1 .2-2.1.9-3.1Z");
  const fissure = P.d("M14.2 5.3c-1.7 2.5-2.6 4.8-3.6 7.1");
  solid("liver", "肝脏", liver, [fissure], { knock: [fissure] });
}

{
  const left = P.d("M8.5 4c-3 0-4.5 3-4 6 .5 4 3 7 6.5 8 1-2 1-5-.5-7-1-1-1.5-2.5-1-4Z");
  const right = P.d("M15.5 4c3 0 4.5 3 4 6-.5 4-3 7-6.5 8-1-2-1-5 .5-7 1-1 1.5-2.5 1-4Z");
  const ureters = [P.d("M9.5 15c1 2 1.5 4 1.5 6"), P.d("M14.5 15c-1 2-1.5 4-1.5 6")];
  mk("kidneys", tags("kidneys", "肾脏"), [left, right, ...ureters], {
    solid: [left, right],
    sec: (h) => h.union(h.area(left), h.area(right)),
  });
}

{
  const stomach = P.d("M9 3v6c0 2-2 3-3 4-2 2-1 6 2 8 4 2 10-1 11-6 1-4-2-6-5-6-2 0-3-1-3-3V3Z");
  const fold = P.d("M8 16c2-2 5-2 8 0");
  solid("stomach", "胃", stomach, [fold], { knock: [fold] });
}

{
  const outer = P.rect(3.5, 4, 17, 16, 4);
  const maze = [
    P.d("M7 8h6c2 0 2 3 0 3H9c-2 0-2 3 0 3h6c2 0 2 3 0 3H8"),
    P.d("M17 7v3"),
  ];
  mk("intestines", tags("intestines", "肠道"), [outer, ...maze], {
    solid: [outer],
    knock: maze,
    sec: (h) => h.area(outer),
  });
}

{
  const pancreas = P.d("M3 13.3c1.7-3.8 5.1-6.2 8.8-5.4 2.8-2.2 6.7-1.2 9.2 1.8-.8 4-4.8 6.3-9 5.3-3.7 1.4-7 .8-9-1.7Z");
  const duct = P.d("M5.5 13.2c4.1-1.4 8.6-1.5 13-.2");
  solid("pancreas", "胰腺", pancreas, [duct], { knock: [duct] });
}

{
  const spleen = P.d("M9 3.5c4-1 8 2 8 6.5 0 4-3 8-7 10-2-4-4-8-3-12 .5-2 1-3 2-4.5Z");
  const vein = P.d("M9 8c3 1 5 4 5 7");
  solid("spleen", "脾脏", spleen, [vein], { knock: [vein] });
}

{
  const sac = P.d("M10 5c1.8-1.6 4.9-1.3 6 .8 1 2 .3 4-.4 5.5 1.2 4.5-.8 8.1-3.9 10.2-3.2-2.7-4.7-6.1-4-9.9.2-2 1-3.8 2.3-5.1Z");
  const duct = P.d("M13 4.5V2.5m0 .8h3");
  solid("gallbladder", "胆囊", sac, [duct]);
}

{
  const bladder = P.d("M8 11c0-3 2-5 4-5s4 2 4 5c0 5-1.5 9-4 9s-4-4-4-9Z");
  const tubes = [P.d("M8.5 9 5 4"), P.d("M15.5 9 19 4"), P.line(12, 20, 12, 22)];
  solid("bladder", "膀胱", bladder, tubes, { sec: (h) => h.area(bladder) });
}

{
  const womb = P.d("M8 9c0 4 1 8 4 11 3-3 4-7 4-11-2 1-6 1-8 0Z");
  const tubes = [P.d("M8 10 5 7 3.5 8"), P.d("M16 10 19 7 20.5 8")];
  const ovaries = [P.circle(3.5, 8, 1.25), P.circle(20.5, 8, 1.25)];
  mk("uterus", tags("uterus", "子宫"), [womb, ...tubes, ...ovaries, P.line(12, 20, 12, 22)], {
    solid: [womb],
    sec: (h) => h.area(womb),
  });
}

{
  const center = P.d("M10 9c-1-3-4-4-6-2 0 4 2 7 6 8v5h4v-5c4-1 6-4 6-8-2-2-5-1-6 2-1-2-3-3-5-3Z");
  const tubes = [P.d("M8 10 5 7"), P.d("M16 10 19 7")];
  const eggs = [P.circle(4, 6.5, 1.5), P.circle(20, 6.5, 1.5)];
  mk("ovaries", tags("ovaries", "卵巢"), [center, ...tubes, ...eggs], {
    solid: [center, ...eggs],
    sec: (h) => h.union(h.area(center), ...eggs.map((egg) => h.area(egg))),
  });
}

{
  const left = P.d("M11.5 10c-2-5-6-5-7-1 0 4 3 7 7 8Z");
  const right = P.d("M12.5 10c2-5 6-5 7-1 0 4-3 7-7 8Z");
  const trachea = P.line(12, 3, 12, 10);
  const bridge = P.line(10.8, 10.5, 13.2, 10.5);
  const centerGap = P.line(12, 11, 12, 18);
  mk("thyroid", tags("thyroid", "甲状腺"), [left, right, trachea, bridge], {
    solid: [left, right],
    fill: (h) =>
      h.union(
        h.sub(h.union(h.area(left), h.area(right), h.band(bridge, 1.8)), h.band(centerGap, 1.1)),
        h.band(trachea, 2.1),
      ),
    sec: (h) => h.union(h.area(left), h.area(right)),
  });
}

{
  const lungs = [P.d("M11 8c-2-3-5-2-6 1-1 4 0 9 4 11 2 1 3-1 3-3Z"), P.d("M13 8c2-3 5-2 6 1 1 4 0 9-4 11-2 1-3-1-3-3Z")];
  const airway = [P.d("M8 3c2 1 4 1 6 0"), P.line(12, 4, 12, 11), P.d("M12 9 9 12"), P.d("M12 9 15 12")];
  const centerGap = P.line(12, 9.5, 12, 19.5);
  mk("respiratory-system", tags("respiratory-system", "呼吸系统"), [...airway, ...lungs], {
    solid: lungs,
    fill: (h) =>
      h.union(
        h.sub(h.union(h.area(lungs[0]), h.area(lungs[1])), h.band(centerGap, 1.25)),
        ...airway.map((p) => h.band(p, 2.1)),
      ),
    sec: (h) => h.union(h.area(lungs[0]), h.area(lungs[1])),
  });
}

{
  const body = P.d("M7 3.5 4.5 8v13h15V8L17 3.5c-1.5 1.5-3 2-5 2s-3.5-.5-5-2Z");
  const esophagus = P.line(12, 6, 12, 9);
  const stomach = P.d("M12 9c-2.5 0-3.3 1.6-2.7 3 .5 1.3 2 1.8 3.2 1.2 1.5-.8 1.7-2.3.9-3.5-.5-.8-1.3-1-2.2-.7Z");
  const bowel = P.rect(8.3, 14, 7.4, 5.5, 1.6);
  const maze = P.d("M10 16h3.2c1.2 0 1.2 1.5 0 1.5h-2.4c-1 0-1 1.3 0 1.3h3");
  mk("digestive-system", tags("digestive-system", "消化系统"), [body, esophagus, stomach, bowel, maze], {
    solid: [body],
    fill: (h) =>
      h.sub(
        h.area(body),
        h.union(h.band(esophagus, 1.15), h.area(stomach), h.band(maze, 1.05)),
      ),
    sec: (h) => h.area(body),
  });
}

{
  const head = P.circle(12, 3.75, 1.75);
  const torso = P.d("M8.5 7.5h7l1 6-2 7.5h-5l-2-7.5Z");
  const limbs = [P.line(8.5, 8.5, 4.5, 14), P.line(15.5, 8.5, 19.5, 14), P.line(10, 20.5, 8.5, 22.5), P.line(14, 20.5, 15.5, 22.5)];
  const cord = P.line(12, 5.5, 12, 20);
  const nerves = [P.d("M12 9 8.5 11 5.5 13.5"), P.d("M12 9 15.5 11 18.5 13.5"), P.d("M12 15 10.5 18.5 9 21.5"), P.d("M12 15 13.5 18.5 15 21.5")];
  mk("nervous-system", tags("nervous-system", "神经系统"), [head, torso, ...limbs, cord, ...nerves], {
    solid: [head, torso],
    fill: (h) =>
      h.sub(
        h.union(h.area(head), h.area(torso), ...limbs.map((p) => h.band(p, 2.2))),
        h.union(h.band(cord, 1.05), ...nerves.map((p) => h.band(p, 0.95))),
      ),
    sec: (h) => h.union(h.area(head), h.area(torso)),
  });
}

{
  const heart = P.d("M12 20C5 15 3 11 5 7c2-4 6-3 7 0 1-3 5-4 7 0 2 4 0 8-7 13Z");
  const vessels = [P.d("M12 7V3"), P.d("M12 5 8 3"), P.d("M12 5 16 3"), P.d("M7 12 3 10"), P.d("M17 12 21 10")];
  mk("circulatory-system", tags("circulatory-system", "循环系统"), [heart, ...vessels], {
    solid: [heart],
    sec: (h) => h.area(heart),
  });
}

// 04. Bones and joints
{
  const skull = P.d("M5 10c0-5 3-8 7-8s7 3 7 8c0 4-2 6-4 7v4H9v-4c-2-1-4-3-4-7Z");
  const eyes = [P.circle(9, 10.5, 1.25), P.circle(15, 10.5, 1.25), P.d("M12 13.5l-1 1.5h2Z")];
  const teeth = [P.line(10, 18, 10, 21), P.line(12, 18, 12, 21), P.line(14, 18, 14, 21)];
  solid("skull", "头骨", skull, [...eyes, ...teeth], { knock: eyes });
}

{
  const spine = P.d("M12 2.5c-2 3 2 5 0 8s-2 5 0 11");
  const discs = Array.from({ length: 7 }, (_, i) => P.line(9.5 + (i % 2 ? 0.5 : 0), 5 + i * 2.35, 14.5 - (i % 2 ? 0.5 : 0), 5 + i * 2.35));
  mk("spine", tags("spine", "脊柱"), [spine, ...discs], {
    sec: (h) => h.band(spine, 3),
  });
}

{
  const sternum = P.line(12, 4, 12, 20);
  const ribs = [];
  for (let i = 0; i < 5; i++) {
    const y = 6.5 + i * 2.8;
    ribs.push(P.d("M12 " + y + "c-3-2.1-6-1.4-7 1.5"), P.d("M12 " + y + "c3-2.1 6-1.4 7 1.5"));
  }
  const clavicles = [P.d("M6 5c1-2 3-3 6-1"), P.d("M18 5c-1-2-3-3-6-1")];
  mk("rib-cage", tags("rib-cage", "肋骨"), [sternum, ...ribs, ...clavicles], {
    fill: (h) =>
      h.union(
        h.band(sternum, 1.9),
        ...ribs.map((p) => h.band(p, 1.45)),
        ...clavicles.map((p) => h.band(p, 1.55)),
      ),
    sec: (h) => h.band(sternum, 3),
  });
}

{
  const leftWing = P.d("M10.8 9C9.4 5.4 6.8 3.7 4.8 5.5c-.8 3.6.4 6.8 3 9l1.7 3.5h2l1-4c-2.1-1.6-2.6-3.7-1.7-6Z");
  const rightWing = P.d("M13.2 9c1.4-3.6 4-5.3 6-3.5.8 3.6-.4 6.8-3 9L14.5 18h-2l-1-4c2.1-1.6 2.6-3.7 1.7-6Z");
  const sacrum = P.d("M10.5 8h3l1 5-2.5 3-2.5-3Z");
  const arch = P.d("M9.5 16.5 10.5 21h3l1-4.5");
  mk("pelvis", tags("pelvis", "骨盆"), [leftWing, rightWing, sacrum, arch], {
    solid: [leftWing, rightWing, sacrum],
    fill: (h) => h.union(h.area(leftWing), h.area(rightWing), h.area(sacrum), h.band(arch, 2.2)),
    sec: (h) => h.union(h.area(leftWing), h.area(rightWing), h.area(sacrum)),
  });
}

{
  jointBody("shoulder-joint", "肩关节", 8.5, 8.5);
}

{
  jointBody("elbow-joint", "肘关节", 6.5, 12);
}

{
  jointBody("wrist-joint", "腕关节", 4.5, 15);
}

{
  jointBody("hip-joint", "髋关节", 10, 16.5);
}

{
  jointBody("knee-joint", "膝关节", 9, 19.2);
}

{
  jointBody("ankle-joint", "踝关节", 8.5, 21.25);
}

{
  const palm = P.rect(8, 11, 8, 9, 2);
  const fingers = [
    P.d("M8.5 12 5 7 6.5 6 10 11"),
    P.d("M10 11 9 4h2l1 7"),
    P.d("M12 11V3h2v8"),
    P.d("M14 11l2-7h2l-2 9"),
  ];
  const joints = [P.line(9, 15, 15, 15), P.line(10, 18, 14, 18)];
  mk("hand-bones", tags("hand-bones", "手骨"), [palm, ...fingers, ...joints], {
    sec: (h) => h.area(palm),
  });
}

{
  const heel = P.rect(7, 5, 6, 13, 2);
  const toes = [P.d("M10 18h8c2 0 2 3 0 3H8c-2 0-2-2-1-3"), P.line(13, 18, 13, 21), P.line(16, 18, 16, 21)];
  const bones = [P.d("M8 8 12 12 17 15"), P.d("M9 12 13 15 19 17")];
  mk("foot-bones", tags("foot-bones", "足骨"), [heel, ...toes, ...bones], {
    sec: (h) => h.area(heel),
  });
}

{
  const upper = P.d("M7 4c-2-1-3 1-2 3l5 5-2 2 6 6c2 1 4-1 3-3l-5-5 2-2Z");
  const crack = P.d("M10 10l2 1-1 2 2 1");
  solid("bone-fracture", "骨折", upper, [crack], { knock: [crack] });
}

{
  const bones = [P.d("M5 5 11 11"), P.d("M19 5 13 11"), P.d("M12 14v7")];
  const joint = P.circle(12, 12, 2.2);
  const rays = [P.line(4, 12, 2, 12), P.line(20, 12, 22, 12), P.line(6, 18, 4.5, 19.5), P.line(18, 18, 19.5, 19.5)];
  mk("joint-pain", tags("joint-pain", "关节疼痛"), [...bones, joint, ...rays], {
    sec: (h) => h.disc(12, 12, 2.2),
  });
}

{
  const bone = P.d("M6.5 8.5c-1.6-2-4.1-1.8-4.8.2-.6 1.8 1 3.3 2.9 3.1l-.1.8c-1.8 0-3.2 1.6-2.6 3.4.7 2 3.2 2.2 4.8.2.5-.6.9-.9 1.5-.9h7.8c.6 0 1 .3 1.5.9 1.6 2 4.1 1.8 4.8-.2.6-1.8-.8-3.4-2.6-3.4l-.1-.8c1.9-.2 3.5-1.7 2.9-3.5-.7-2-3.2-2.2-4.8-.2-.5.6-.9.9-1.5.9H8c-.6 0-1-.3-1.5-.9Z");
  const dots = [P.dot(9, 12, 0.55), P.dot(12, 11, 0.55), P.dot(15, 12, 0.55), P.dot(10.5, 14.5, 0.55), P.dot(13.5, 14.5, 0.55)];
  solid("bone-density", "骨密度", bone, dots, {
    knock: dots,
    sec: (h) => h.area(bone),
  });
}

module.exports = { defs, aliases };
