// Medical & Healthcare — sections 30-35: mental health, rehabilitation, accessibility, nutrition,
// wellness & preventive care, and infection prevention.
const kit = require("../home-kit.cjs")({ category: "medical", lookBelow: 143 });
const { P, mk, alias, badge, look, T, primD, tfAll, ell, defs, aliases } = kit;

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const cross = (cx, cy, r = 1.6) => [P.line(cx - r, cy, cx + r, cy), P.line(cx, cy - r, cx, cy + r)];
const solid = (name, zh, outer, details = [], options = {}) =>
  mk(name, tags(name, zh, ...(options.extra ?? [])), [outer, ...details], {
    solid: [outer],
    knock: options.knock ?? [],
    sec: options.sec,
    fill: options.fill,
  });
const polar = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
/** Arc of a circle as path data, from angle a0 to a1 (degrees, clockwise on screen). */
const arcD = (cx, cy, r, a0, a1) => {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const sweep = a1 > a0 ? 1 : 0;
  return `M${x0.toFixed(3)} ${y0.toFixed(3)}A${r} ${r} 0 ${large} ${sweep} ${x1.toFixed(3)} ${y1.toFixed(3)}`;
};
const headProfileD = "M7 20v-3.25c0-1.5-1.5-2.75-1.5-5.5C5.5 6.5 8.25 3.5 12.5 3.5c4 0 6.5 2.5 6.5 6.1 0 1.95-.9 3.35-2.5 4.45l.5 3-3 .5V21";
const heartD = "M18 21.25s-3.25-1.9-3.25-4.3a1.75 1.75 0 0 1 3.25-.85 1.75 1.75 0 0 1 3.25.85c0 2.4-3.25 4.3-3.25 4.3Z";
const heart = (cx, cy, s = 1) => T(heartD, { s, at: [18, 18.25], dx: cx - 18, dy: cy - 18.25 });
const dropD = "M12 2.75c3.6 4.2 6.25 7.6 6.25 11.25a6.25 6.25 0 0 1-12.5 0C5.75 10.35 8.4 6.95 12 2.75Z";
const drop = (cx, cy, s = 1) => T(dropD, { s, at: [12, 12.5], dx: cx - 12, dy: cy - 12.5 });
const leafD = (x, y, s = 1) => T("M7 17c0-5 3.5-9 10-9 0 6.5-4 10-10 9Z", { s, at: [12, 12.5], dx: x - 12, dy: y - 12.5 });
const virus = (cx, cy, r = 2.5, spike = 1.5, knob = 0.5) => [
  P.circle(cx, cy, r),
  ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => P.line(...polar(cx, cy, r, a - 90), ...polar(cx, cy, r + spike, a - 90))),
  ...(knob ? [0, 45, 90, 135, 180, 225, 270, 315].map((a) => P.dot(...polar(cx, cy, r + spike, a - 90), knob)) : []),
];
const rotRect = (x, y, w, h, r, deg, at) => T(primD(P.rect(x, y, w, h, r)), { r: deg, at });
/** Prohibition ring + slash (top-left to bottom-right). */
const noSign = () => ({
  ring: P.circle(12, 12, 9.25),
  slash: P.line(5.5, 5.5, 18.5, 18.5),
});

// Same 16px concept: the manifest exposes a second term, not a second drawing.
alias("wheelchair", "wheelchair-user");
alias("medical-screening", "health-screening");
alias("healthy-food", "healthy-diet");
alias("sanitizer", "hand-sanitizer");
alias("disinfectant", "disinfection");
alias("prosthetic-leg", "prosthetic-limb");

// =====================================================================
// 30. Mental Health
// =====================================================================
{
  const profile = P.d(headProfileD);
  const care = heart(12.25, 10, 0.95);
  mk("mental-health", tags("mental-health", "心理健康", "mental wellbeing", "emotional health"), [profile, care], {
    solid: [care],
    sec: (h) => h.area(care),
  });
}

// The psi disc already is psychiatry (set 143): one drawing, two keys.
alias("psychiatry", "psychology");

{
  const seat = P.rect(3, 13, 18, 4, 1.5);
  const back = P.d("M3.5 13V9.75a2.25 2.25 0 0 1 4.1-1.3L10.5 13");
  const legs = [P.line(5.5, 17, 5.5, 20.5), P.line(18.5, 17, 18.5, 20.5)];
  const bubble = P.d("M14 2.75h6a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3l-2 1.75V8.75H14a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5Z");
  const dots = [P.dot(15, 5.75, 0.2), P.dot(17, 5.75, 0.2), P.dot(19, 5.75, 0.2)];
  mk("therapy-session", tags("therapy-session", "心理治疗", "psychotherapy", "therapy couch"), [seat, back, ...legs, bubble, ...dots], {
    solid: [seat, bubble],
    knock: dots,
    sec: (h) => h.union(h.area(seat), h.area(bubble)),
  });
}

{
  const heads = [P.circle(5.75, 9, 2.25), P.circle(18.25, 9, 2.25)];
  const bodies = [P.d("M2 20v-1.5c0-2.75 1.6-4.75 3.75-4.75s3.75 2 3.75 4.75V20"), P.d("M14.5 20v-1.5c0-2.75 1.6-4.75 3.75-4.75S22 15.75 22 18.5V20")];
  const care = heart(12, 7, 0.85);
  mk("counseling", tags("counseling", "心理咨询", "counselling", "talk therapy"), [...heads, ...bodies, care], {
    solid: [...heads, care],
    sec: (h) => h.union(h.area(care), ...heads.map((p) => h.area(p))),
  });
}

{
  const face = P.circle(11, 13, 8.25);
  const eyes = [P.circle(8, 11, 1.25), P.circle(14, 11, 1.25)];
  const mouth = ell(11, 16.5, 1.5, 1.9);
  const sweat = drop(19.5, 4.5, 0.32);
  mk("panic-attack", tags("panic-attack", "惊恐发作", "panic", "acute fear"), [face, ...eyes, P.d(mouth.d), sweat], {
    solid: [face, sweat],
    knock: [...eyes, P.d(mouth.d)],
    sec: (h) => h.area(face),
  });
}

{
  const face = P.circle(12, 9, 6.5);
  const eyes = [P.dot(9.75, 8, 0.3), P.dot(14.25, 8, 0.3)];
  const smile = P.d("M9.5 10.75c1.4 1.6 3.6 1.6 5 0");
  const track = P.line(3, 20, 21, 20);
  const knob = P.circle(16, 20, 1.75);
  mk("mood", tags("mood", "情绪", "emotion", "mood tracker"), [face, ...eyes, smile, track, knob], {
    solid: [face, knob],
    knock: [...eyes, smile],
    sec: (h) => h.area(face),
  });
}

{
  const moon = P.d("M11 3.5a8.5 8.5 0 1 0 9.5 9.5A6.75 6.75 0 0 1 11 3.5Z");
  const eye = P.d("M13.5 6.5c1.75-2 5.25-2 7 0-1.75 2-5.25 2-7 0Z");
  const pupil = P.dot(17, 6.5, 0.45);
  mk("sleep-disorder", tags("sleep-disorder", "睡眠障碍", "insomnia", "sleeplessness"), [moon, eye, pupil], {
    solid: [moon],
    sep: [eye],
    sec: (h) => h.area(moon),
  });
}

{
  // A large capsule chained at its lower end: two interlocking links trail off to the corner.
  const capsule = rotRect(8.5, 4.5, 14, 7, 3.5, -45, [15.5, 8]);
  const split = P.line(13.05, 5.55, 17.95, 10.45);
  const linkA = ell(7.75, 15.75, 3.4, 2, -45);
  const linkB = ell(4.6, 19.4, 2.9, 1.8, 45);
  mk("addiction", tags("addiction", "成瘾", "substance dependence", "dependency"), [capsule, split, linkA, linkB], {
    solid: [capsule],
    knock: [split],
    sec: (h) => h.area(capsule),
  });
}

// A lifebuoy, identical to the existing `lifeguard` drawing: alias, not a copy.
alias("lifeguard", "crisis-support");

{
  const handset = P.d("M5 2.75h2.5l1.5 4-2 1.25a11 11 0 0 0 5 5l1.25-2 4 1.5V15a2 2 0 0 1-2 2A13.5 13.5 0 0 1 3 4.75a2 2 0 0 1 2-2Z");
  const care = heart(17.5, 7, 0.95);
  const waves = [P.d("M5.5 20.5h6"), P.d("M14 20.5h4.5")];
  mk("mental-health-hotline", tags("mental-health-hotline", "精神健康热线", "crisis hotline", "helpline"), [T(handset.d, { s: 1.05, at: [4, 4], dy: 1.5 }), care], {
    solid: [care],
    sec: (h) => h.area(care),
  });
  void waves;
}

// =====================================================================
// 31. Rehabilitation & Physiotherapy
// =====================================================================
{
  // A standing patient curling a small dumbbell, with a medical cross: exercise as treatment.
  const head = P.circle(6.5, 5, 2);
  const torso = P.line(6.5, 9, 6.5, 15);
  const legs = P.poly([[3.5, 21], [6.5, 15], [9.5, 21]]);
  const armDown = P.line(6.5, 10.5, 3.25, 13.5);
  const armUp = P.poly([[6.5, 10.5], [11, 12], [14.5, 6.5]]);
  const plates = [P.rect(11.5, 2, 2, 5, 0.75), P.rect(16.5, 2, 2, 5, 0.75)];
  const bar = P.line(13.5, 4.5, 16.5, 4.5);
  const medCross = P.d(kit.rpolyD([[-1.4, -3.5], [1.4, -3.5], [1.4, -1.4], [3.5, -1.4], [3.5, 1.4], [1.4, 1.4], [1.4, 3.5], [-1.4, 3.5], [-1.4, 1.4], [-3.5, 1.4], [-3.5, -1.4], [-1.4, -1.4]].map(([x, y]) => [18, 17 + y].map((v, k) => (k ? v : 18 + x))), 0.45));
  mk("exercise-therapy", tags("exercise-therapy", "运动疗法", "therapeutic exercise", "rehab exercise", "dumbbell rehab"), [head, torso, legs, armDown, armUp, ...plates, bar, medCross], {
    solid: [head, ...plates, medCross],
    sec: (h) => h.area(medCross),
  });
}

{
  const socket = P.d("M7.5 3h9l-1.5 7.5H9Z");
  const strap = P.line(8.75, 6.5, 15.25, 6.5);
  const knee = P.circle(12, 12.75, 1.75);
  const pylon = P.line(12, 14.5, 12, 18.5);
  const foot = P.d("M10.25 18.5h3l5.5 1.4c.5.15.75.5.75 1V21.5H10.25Z");
  mk("prosthetic-leg", tags("prosthetic-leg", "下肢假肢", "leg prosthesis", "artificial leg", "prosthetic limb"), [socket, strap, knee, pylon, foot], {
    solid: [socket, knee, foot],
    knock: [strap],
    sec: (h) => h.union(h.area(socket), h.area(foot)),
  });
}

{
  const shell = P.d("M7.5 2.75h6V14l5.25 2.6c1 .5 1.75 1.4 1.75 2.4v2.25H7.5Z");
  const straps = [P.line(7.5, 6.5, 13.5, 6.5), P.line(7.5, 10.5, 13.5, 10.5)];
  const hinge = P.circle(10.5, 15.5, 1.1);
  mk("orthotic", tags("orthotic", "矫形器", "orthosis", "ankle foot orthosis", "brace"), [shell, ...straps, hinge], {
    solid: [shell],
    knock: [...straps, hinge],
    sec: (h) => h.area(shell),
  });
}

{
  const crutch = (cx) => [
    P.rect(cx - 2.75, 2.25, 5.5, 2, 1),
    P.poly([[cx - 2, 4.25], [cx, 15.5], [cx + 2, 4.25]]),
    P.line(cx, 15.5, cx, 21.5),
    P.line(cx - 1.35, 10.5, cx + 1.35, 10.5),
  ];
  const left = tfAll(crutch(7.5), { r: -6, at: [7.5, 12] });
  const right = tfAll(crutch(16.5), { r: 6, at: [16.5, 12] });
  mk("crutches", tags("crutches", "拐杖", "underarm crutches", "walking crutch"), [...left, ...right], {
    solid: [left[0], right[0]],
    sec: (h) => h.union(h.area(left[0]), h.area(right[0]), h.band(left[1], 2.5), h.band(right[1], 2.5)),
  });
}

{
  const rail = P.line(2.5, 11, 21.5, 11);
  const posts = [P.line(4, 11, 4, 21), P.line(20, 11, 20, 21)];
  const head = P.circle(12, 4, 2);
  const body = P.line(12, 6.5, 12, 14.5);
  const arms = P.poly([[8.5, 11], [12, 8.5], [15.5, 11]]);
  const legs = P.poly([[9.5, 21], [12, 14.5], [14.5, 21]]);
  mk("medical-parallel-bars", tags("medical-parallel-bars", "医疗平行杠", "rehab parallel bars", "walking bars"), [rail, ...posts, arms, body, legs, head], {
    solid: [head],
    sec: (h) => h.union(h.band(rail, 2.5), ...posts.map((p) => h.band(p, 2.5))),
  });
}

{
  const sole = (cx, cy) => P.d(kit.ellD(cx, cy, 2.25, 3.25));
  const heel = (cx, cy) => P.circle(cx, cy, 1.4);
  const feet = [sole(7.5, 10.5), heel(7.5, 16.25), sole(16.5, 5.75), heel(16.5, 11.5)];
  const ahead = P.poly([[14.25, 18.5], [16.5, 16.25], [18.75, 18.5]]);
  const path = P.line(16.5, 16.25, 16.5, 21.5);
  mk("gait-training", tags("gait-training", "步态训练", "walking training", "footsteps"), [...feet, path, ahead], {
    solid: feet,
    sec: (h) => h.union(feet.map((p) => h.area(p))),
  });
}

{
  const head = P.circle(12, 3.75, 2);
  const body = P.line(12, 6.25, 12, 13);
  const arms = P.poly([[4.5, 9.5], [12, 8], [19.5, 9.5]]);
  const stand = P.line(12, 13, 12, 17);
  const raised = P.poly([[12, 13], [15.75, 13.75], [17, 16.5]]);
  const dome = P.d("M5.5 21.25a6.5 4.25 0 0 1 13 0Z");
  mk("balance-training", tags("balance-training", "平衡训练", "balance exercise", "stability training"), [head, body, arms, stand, raised, dome], {
    solid: [head, dome],
    sec: (h) => h.union(h.area(head), h.area(dome)),
  });
}

{
  const pivot = P.circle(6.5, 17, 2);
  const fixed = P.line(8.5, 17, 21, 17);
  const moving = P.line(...polar(6.5, 17, 2, -60), ...polar(6.5, 17, 12, -60));
  const sweep = P.d(arcD(6.5, 17, 9.5, -6, -48));
  const [tx, ty] = polar(6.5, 17, 9.5, -48);
  const t = [-Math.sin((-48 * Math.PI) / 180) * -1, Math.cos((-48 * Math.PI) / 180) * -1];
  const n = [Math.cos((-48 * Math.PI) / 180), Math.sin((-48 * Math.PI) / 180)];
  const head = P.poly([
    [tx - 1.75 * t[0] + 1.5 * n[0], ty - 1.75 * t[1] + 1.5 * n[1]],
    [tx, ty],
    [tx - 1.75 * t[0] - 1.5 * n[0], ty - 1.75 * t[1] - 1.5 * n[1]],
  ]);
  mk("range-of-motion", tags("range-of-motion", "关节活动度", "rom", "joint angle", "flexibility"), [pivot, fixed, moving, sweep, head], {
    solid: [pivot],
    sec: (h) => h.union(h.area(pivot), h.area(P.d(`M6.5 17${arcD(6.5, 17, 9.5, -6, -48).replace("M", "L")}Z`))),
  });
}

{
  const board = P.rect(4, 4.5, 16, 17, 2.5);
  const clip = P.rect(9, 2.5, 6, 3.75, 1.25);
  const steps = P.poly([[7.5, 18], [10, 18], [10, 15.5], [12.5, 15.5], [12.5, 13], [15, 13], [15, 10.5], [16.5, 10.5]]);
  const flag = P.poly([[14.75, 10.5], [16.5, 8.75], [16.5, 10.5]]);
  void flag;
  mk("rehabilitation-plan", tags("rehabilitation-plan", "康复计划", "rehab plan", "recovery plan", "treatment plan"), [board, clip, steps], {
    solid: [board, clip],
    knock: [steps],
    sec: (h) => h.area(board),
  });
}

{
  const head = P.circle(6.5, 6.5, 2.5);
  const body = P.d("M2.5 16.5v-1.25c0-2.6 1.8-4.5 4-4.5s4 1.9 4 4.5v1.25");
  const rows = [P.line(13.5, 5, 21, 5), P.line(13.5, 11, 21, 11), P.line(13.5, 17, 21, 17)];
  const knobs = [P.circle(19, 5, 1.6), P.circle(16, 11, 1.6), P.circle(18, 17, 1.6)];
  const base = P.line(2.5, 20.5, 10.5, 20.5);
  mk("functional-assessment", tags("functional-assessment", "功能评估", "functional evaluation", "capacity assessment"), [head, body, base, ...rows, ...knobs], {
    solid: [head, ...knobs],
    sep: knobs,
    sec: (h) => h.union(h.area(head), ...knobs.map((p) => h.area(p))),
  });
  void base;
}

// =====================================================================
// 32. Accessibility & Assistive Technology
// =====================================================================
{
  const raised = [[5, 5], [9.5, 5], [5, 12], [14.5, 5], [19, 12], [14.5, 19]].map(([x, y]) => P.circle(x, y, 1.6));
  const flat = [[9.5, 12], [5, 19], [9.5, 19], [19, 5], [14.5, 12], [19, 19]].map(([x, y]) => P.dot(x, y, 0.55));
  mk("braille", tags("braille", "盲文", "braille cells", "tactile writing"), [...raised, ...flat], {
    solid: raised,
    sec: (h) => h.union(raised.map((p) => h.area(p))),
  });
}

{
  const fingers = [P.line(9.75, 3.25, 9.75, 6.5), P.line(12, 2.5, 12, 6.5), P.line(14.25, 3.25, 14.25, 6.5)];
  const thumb = P.line(8, 9.5, 5.5, 7);
  const palm = P.rect(8, 6.5, 8, 5, 1.5);
  const wrist = P.circle(12, 13.25, 1.25);
  const socket = P.d("M9 15h6l-.5 6.5h-5Z");
  const strap = P.line(9.25, 18, 14.75, 18);
  mk("prosthetic-arm", tags("prosthetic-arm", "上肢假肢", "arm prosthesis", "bionic hand"), [...fingers, thumb, palm, wrist, socket, strap], {
    solid: [palm, wrist, socket],
    knock: [strap],
    sec: (h) => h.union(h.area(palm), h.area(socket)),
  });
}

{
  const body = P.d(kit.rpolyD([[19.5, 10.5], [10, 10.5], [8.75, 5], [6.25, 4.25], [4.5, 5.75], [2.25, 6.75], [2.25, 8.75], [6.25, 9.5], [7.25, 15.25], [19.5, 15.25]], 0.9));
  const ear = P.line(7.75, 5.5, 7.25, 8.25);
  const legs = [P.line(8.75, 15.25, 8.75, 21), P.line(17.75, 15.25, 17.75, 21)];
  const tail = P.d("M19.5 11.25c1.4-.4 2.25-1.6 2.25-3.25");
  const handle = P.poly([[11.75, 10.5], [12.75, 5.25], [17, 5.25], [16.25, 10.5]]);
  const harness = P.line(12, 10.5, 12, 15.25);
  const eye = P.dot(6, 6.5, 0.3);
  mk("service-dog", tags("service-dog", "服务犬", "guide dog", "assistance dog"), [body, ear, ...legs, tail, handle, harness, eye], {
    solid: [body],
    knock: [ear, harness, eye],
    sec: (h) => h.area(body),
  });
}

{
  const board = P.d("M5 2.75h14a2.5 2.5 0 0 1 2.5 2.5v10.5a2.5 2.5 0 0 1-2.5 2.5h-9.5l-4 3.25V18.25H5a2.5 2.5 0 0 1-2.5-2.5V5.25A2.5 2.5 0 0 1 5 2.75Z");
  const grid = [P.line(12, 2.75, 12, 18.25), P.line(2.5, 10.5, 21.5, 10.5)];
  const marks = [P.circle(7.25, 6.75, 1.5), heart(16.75, 6.75, 0.55), P.line(5.75, 14.5, 8.75, 14.5), P.poly([[15, 14.5], [16.25, 15.75], [18.5, 13.25]])];
  mk("communication-board", tags("communication-board", "沟通板", "aac board", "picture board", "symbol board"), [board, ...grid, ...marks], {
    solid: [board],
    knock: [...grid, ...marks],
    sec: (h) => h.area(board),
  });
}

badge(look("accessibility"), [P.d("M16.75 14.25h2.5v2.5h2.5v2.5h-2.5v2.5h-2.5v-2.5h-2.5v-2.5h2.5Z")], {
  name: "accessible-healthcare",
  tags: tags("accessible-healthcare", "无障碍医疗", "accessible care", "inclusive healthcare"),
});

// =====================================================================
// 33. Nutrition & Diet
// =====================================================================
{
  const plate = P.circle(12, 12, 5.5);
  const leaf = leafD(12, 12, 0.5);
  const fork = [P.d("M2.5 3.5v3.75a1.5 1.5 0 0 0 3 0V3.5"), P.line(4, 8.75, 4, 20.5), P.line(4, 3.5, 4, 6.5)];
  const knife = P.d("M21.5 20.5V3.5c-1.4.9-2 3-2 6 0 1.75.6 2.75 2 2.75");
  mk("diet", tags("diet", "饮食", "meal", "eating plan"), [plate, leaf, ...fork, knife], {
    solid: [plate],
    knock: [leaf],
    sec: (h) => h.area(plate),
  });
}

{
  const slice = P.circle(8.5, 15.5, 6);
  const segments = [0, 60, 120, 180, 240, 300].map((a) => P.line(8.5, 15.5, ...polar(8.5, 15.5, 3.5, a)));
  const at = [17, 7];
  const capsule = (rotRect(14.75, 2, 4.5, 10, 2.25, 45, at));
  const split = T("M14.75 7h4.5", { r: 45, at });
  mk("vitamin", tags("vitamin", "维生素", "vitamin c", "supplement"), [slice, ...segments, capsule, split], {
    solid: [slice, capsule],
    knock: [...segments, split],
    sec: (h) => h.union(h.area(slice), h.area(capsule)),
  });
}

{
  const main = P.poly([[9.5, 21], [9.5, 8.5], [12, 3], [14.5, 8.5], [14.5, 21]], true);
  const left = P.poly([[4.25, 21], [4, 14.25], [5.75, 11.5], [7.75, 13.75], [7.75, 21]], true);
  const right = P.poly([[19.75, 21], [20, 14.25], [18.25, 11.5], [16.25, 13.75], [16.25, 21]], true);
  const facet = P.line(12, 3, 12, 21);
  const base = P.line(2.5, 21, 21.5, 21);
  mk("mineral", tags("mineral", "矿物质", "crystal", "trace mineral"), [main, left, right, facet, base], {
    solid: [main, left, right],
    knock: [facet],
    sec: (h) => h.union(h.area(main), h.area(left), h.area(right)),
  });
}

{
  const stem = P.line(12, 21.5, 12, 7);
  const grains = [
    ell(12, 4.75, 1.5, 2.5),
    ell(9.5, 8.5, 1.4, 2.5, -40), ell(14.5, 8.5, 1.4, 2.5, 40),
    ell(9.5, 12.5, 1.4, 2.5, -40), ell(14.5, 12.5, 1.4, 2.5, 40),
    ell(9.5, 16.5, 1.4, 2.5, -40), ell(14.5, 16.5, 1.4, 2.5, 40),
  ];
  mk("dietary-fiber", tags("dietary-fiber", "膳食纤维", "fibre", "whole grain", "wheat"), [stem, ...grains], {
    solid: grains,
    sec: (h) => h.union(grains.map((p) => h.area(p))),
  });
}

{
  const { ring, slash } = noSign();
  const fork = [P.d("M7.25 6.5v3a1.5 1.5 0 0 0 3 0v-3"), P.line(8.75, 11, 8.75, 18)];
  const knife = P.d("M15.25 18V6.5c1.4.8 2 2.6 2 5 0 1.5-.75 2.5-2 2.5");
  mk("dietary-restriction", tags("dietary-restriction", "饮食限制", "food restriction", "no food", "fasting"), [ring, ...fork, knife, slash], {
    sep: [slash],
    sec: (h) => h.disc(12, 12, 9.25),
  });
}

{
  // An enteral feeding bag whose tube runs down into the stomach (not an IV bag on a pole).
  const bag = P.d("M5.5 2.5h5a2 2 0 0 1 2 2v6l-2 2.5h-5l-2-2.5v-6a2 2 0 0 1 2-2Z");
  const level = P.line(6, 6.5, 10, 6.5);
  const tube = P.d("M8 13v3.5a2.5 2.5 0 0 0 2.5 2.5h2.75");
  const stomach = T("M9 3v6c0 2-2 3-3 4-2 2-1 6 2 8 4 2 10-1 11-6 1-4-2-6-5-6-2 0-3-1-3-3V3Z", { s: 0.6, at: [12, 12], dx: 5, dy: 3 });
  mk("feeding-tube", tags("feeding-tube", "喂养管", "nasogastric tube", "enteral feeding", "ng tube", "peg tube"), [bag, level, tube, stomach], {
    solid: [bag, stomach],
    knock: [level],
    sec: (h) => h.union(h.area(bag), h.area(stomach)),
  });
}

{
  const hanger = P.d("M10.5 4.5V2.5h3v2");
  const bag = P.rect(6, 4.5, 12, 11, 2.5);
  const leaf = leafD(12, 10, 0.5);
  const chamber = P.rect(10.75, 15.5, 2.5, 3, 0.75);
  const line = P.line(12, 18.5, 12, 21.5);
  mk("clinical-nutrition", tags("clinical-nutrition", "临床营养", "enteral nutrition", "nutrition bag", "medical nutrition"), [hanger, bag, leaf, chamber, line], {
    solid: [bag, chamber],
    knock: [leaf],
    sec: (h) => h.area(bag),
  });
}

// =====================================================================
// 34. Wellness & Preventive Care
// =====================================================================
{
  const outline = P.d("M12 20.5C6 17 3 13.5 3 9.5A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 9 2c0 4-3 7.5-9 11Z");
  const leaf = leafD(12, 12.75, 0.55);
  const vein = P.line(9.5, 15.25, 13, 11.75);
  mk("wellness", tags("wellness", "健康管理", "wellbeing", "holistic health"), [outline, leaf, vein], {
    solid: [outline],
    knock: [leaf, vein],
    sec: (h) => h.area(outline),
  });
}

{
  const canopy = P.d("M2.75 11a9.25 8 0 0 1 18.5 0Z");
  const handle = P.d("M12 11v7.5a1.75 1.75 0 0 1-3.5 0");
  const care = heart(17.25, 17.5, 0.75);
  mk("preventive-care", tags("preventive-care", "预防护理", "prevention", "preventive medicine"), [canopy, handle, care], {
    solid: [canopy, care],
    sec: (h) => h.union(h.area(canopy), h.area(care)),
  });
}

{
  const at = [11, 11];
  const barrel = (rotRect(6, 8.5, 10, 5, 1, -45, at));
  const needle = (T("M16 11h4.5", { r: -45, at }));
  const rod = (T("M2.75 11H6", { r: -45, at }));
  const thumb = (T("M2.75 8.75v4.5", { r: -45, at }));
  const marks = [(T("M9 8.5v2", { r: -45, at })), (T("M12 8.5v2", { r: -45, at }))];
  const cap = P.rect(15.25, 13.75, 4.5, 1.75, 0.6);
  const vial = P.rect(15, 15.5, 5, 6, 1.25);
  mk("vaccination", tags("vaccination", "疫苗接种", "vaccine", "immunization", "jab"), [barrel, ...marks, needle, rod, thumb, cap, vial], {
    solid: [barrel, vial, cap],
    knock: marks,
    sec: (h) => h.union(h.area(barrel), h.area(vial)),
  });
}

{
  const cy = 17;
  const dial = P.d(`${arcD(12, cy, 9.25, 180, 360)}Z`);
  const zone = P.d(arcD(12, cy, 6.25, 192, 238));
  const ticks = [P.line(...polar(12, cy, 7, 270), ...polar(12, cy, 5.75, 270)), P.line(...polar(12, cy, 7, 315), ...polar(12, cy, 5.75, 315))];
  const needle = P.line(12, cy, ...polar(12, cy, 5, 215));
  const hub = P.circle(12, cy, 1.4);
  const calm = P.d("M7 21.25c1.25-.75 2.5-.75 3.5 0s2.25.75 3.5 0");
  void calm;
  mk("stress-management", tags("stress-management", "压力管理", "stress relief", "stress level", "relaxation"), [dial, zone, ...ticks, needle, hub], {
    solid: [dial],
    knock: [zone, ...ticks, needle, hub],
    sec: (h) => h.area(dial),
  });
}

{
  const { ring, slash } = noSign();
  const cig = P.rect(4.75, 12.5, 12.5, 3, 0.75);
  const filter = P.line(8.25, 12.5, 8.25, 15.5);
  const smoke = P.d("M15.5 10.5c-1-1 1-2 0-3s1-2 0-3");
  mk("smoking-cessation", tags("smoking-cessation", "戒烟", "quit smoking", "no smoking"), [ring, cig, filter, smoke, slash], {
    solid: [cig],
    knock: [filter],
    sep: [slash],
    sec: (h) => h.disc(12, 12, 9.25),
  });
}

{
  const tube = P.d(kit.rpolyD([[3.5, 3.5], [13.5, 3.5], [12, 17], [5, 17]], 1));
  const cap = P.rect(5, 17, 7, 4.5, 1);
  const label = P.line(6.5, 9, 10.5, 9);
  const sun = P.circle(18, 7.5, 2.25);
  const rays = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => P.line(...polar(18, 7.5, 3.6, a), ...polar(18, 7.5, 4.25, a)));
  mk("sun-protection", tags("sun-protection", "防晒", "sunscreen", "spf", "uv protection"), [tube, cap, label, sun, ...rays], {
    solid: [tube, cap, sun],
    knock: [label],
    sec: (h) => h.union(h.area(tube), h.area(sun)),
  });
}

{
  const tap = P.d("M3 4.5h7.5a2.5 2.5 0 0 1 2.5 2.5v.5");
  const valve = P.line(6.5, 2.5, 6.5, 4.5);
  const drops = [drop(13, 10, 0.2), drop(13, 13, 0.2)];
  const fingers = P.d("M2.5 15.5h3.25l2.5-1.25H13a1.5 1.5 0 0 1 0 3H9.5");
  const palm = P.d("M2.5 20.75h4.75l2 .75h6l5.25-4.25a1.5 1.5 0 0 0-2-2.25L15 17.25");
  mk("handwashing", tags("handwashing", "洗手", "hand washing", "wash hands", "hand hygiene"), [tap, valve, ...drops, fingers, palm], {
    solid: drops,
    sec: (h) => h.union(...drops.map((p) => h.area(p)), h.areaD("M2.5 15.5h3.25l2.5-1.25H13l2 3 3.5-2.5a1.5 1.5 0 0 1 2 2.25l-5.25 4.25h-6l-2-.75H2.5Z")),
  });
}

{
  const board = P.rect(3, 4.5, 18, 17, 2.5);
  const rings = [P.line(8, 2.5, 8, 6.5), P.line(16, 2.5, 16, 6.5)];
  const header = P.line(3, 9.5, 21, 9.5);
  const medical = cross(12, 15.25, 2.5);
  mk("annual-checkup", tags("annual-checkup", "年度体检", "yearly checkup", "annual physical"), [board, header, ...medical, ...rings], {
    solid: [board],
    knock: [header, ...medical],
    sep: rings,
    sec: (h) => h.area(board),
  });
}

{
  const pole = P.line(5, 21.5, 5, 2.5);
  const flag = P.d("M5 3.5h13.5l-3 4.75 3 4.75H5Z");
  const care = heart(10.75, 8.4, 0.6);
  mk("health-goal", tags("health-goal", "健康目标", "wellness goal", "health target"), [pole, flag, care], {
    solid: [flag],
    knock: [care],
    sec: (h) => h.area(flag),
  });
}

badge(look("bell"), "heart", {
  name: "wellness-reminder",
  tags: tags("wellness-reminder", "健康提醒", "health reminder", "wellness notification"),
});

// =====================================================================
// 35. Infection & Prevention
// =====================================================================
{
  const { ring, slash } = noSign();
  const germ = virus(12, 12, 3, 1.75);
  mk("infection-control", tags("infection-control", "感染控制", "germ control", "stop infection"), [ring, ...germ, slash], {
    solid: [germ[0]],
    sep: [slash],
    sec: (h) => h.disc(12, 12, 9.25),
  });
}

{
  const body = P.d("M5.5 8.25c3.5-1.5 9.5-1.5 13 0v6.5c-3.5 2.75-9.5 2.75-13 0Z");
  const pleats = [P.line(8, 10.5, 16, 10.5), P.line(8, 13.25, 16, 13.25)];
  const loops = [P.d("M5.5 9.25c-2 0-3.25 1-3.25 2.75s1.25 2.75 3.25 2.75"), P.d("M18.5 9.25c2 0 3.25 1 3.25 2.75s-1.25 2.75-3.25 2.75")];
  mk("medical-mask", tags("medical-mask", "医用口罩", "surgical mask", "face mask"), [body, ...pleats, ...loops], {
    solid: [body],
    knock: pleats,
    sec: (h) => h.area(body),
  });
}

{
  const glove = P.d("M7.5 21.5v-6L4.6 12.4a1.25 1.25 0 0 1 1.8-1.75L8 12.25V6.25a1.25 1.25 0 0 1 2.5 0V4.75a1.25 1.25 0 0 1 2.5 0v1a1.25 1.25 0 0 1 2.5 0v2.5a1.25 1.25 0 0 1 2.5 0v7.25c0 1.5-.5 2.5-1.5 3.25v2.75Z");
  const seams = [P.line(10.5, 6.5, 10.5, 10.5), P.line(13, 5.75, 13, 10.5), P.line(15.5, 8.25, 15.5, 10.5)];
  const cuff = P.line(7.5, 18.75, 16.5, 18.75);
  const medical = cross(12.5, 14.25, 1.5);
  mk("medical-gloves", tags("medical-gloves", "医用手套", "surgical gloves", "exam gloves", "nitrile gloves"), [glove, ...seams, cuff, ...medical], {
    solid: [glove],
    knock: [...seams, cuff, ...medical],
    sec: (h) => h.area(glove),
  });
}

{
  const roof = P.d("M2.5 10.5 11 3.25l8.5 7.25");
  const walls = P.d("M4.75 8.75V21h8");
  const wallR = P.line(17.25, 8.75, 17.25, 12.5);
  const head = P.circle(11, 11.5, 2);
  const body = P.d("M7 21v-.75c0-2.3 1.8-4 4-4 1 0 1.9.35 2.6.95");
  const clock = P.d(primD(P.circle(18, 18, 3.75)));
  const hands = P.poly([[18, 16.25], [18, 18], [19.25, 19]]);
  mk("quarantine", tags("quarantine", "隔离检疫", "self isolation", "stay home", "quarantine period"), [roof, walls, wallR, head, body, clock, hands], {
    solid: [head],
    sep: [clock],
    sec: (h) => h.union(h.area(head), h.disc(18, 18, 3.75)),
  });
}

{
  const box = P.rect(3, 11.5, 18, 10, 2.5);
  const medical = cross(12, 16.5, 2.25);
  const steam = [8, 12, 16].map((x) => P.d(`M${x} 9c-1-1-1-2 0-3s1-2 0-3`));
  mk("sterilization", tags("sterilization", "灭菌", "sterilize", "autoclave", "steam sterilization"), [box, ...medical, ...steam], {
    solid: [box],
    knock: medical,
    sec: (h) => h.area(box),
  });
}

{
  const c = [12, 12.75];
  const lobes = [-90, 30, 150].map((a) => {
    const [px, py] = polar(...c, 4.5, a);
    return P.d(arcD(px, py, 4.5, a + 62, a + 298));
  });
  const ring = P.d(primD(P.circle(...c, 2.75)));
  mk("biohazard", tags("biohazard", "生物危害", "biological hazard", "biohazard symbol"), [...lobes, ring], {
    sec: (h) => h.union(lobes.map((p) => h.band(p, 2.5))),
  });
}

{
  const lid = P.rect(3.5, 9, 17, 3.25, 1.25);
  const body = P.d(kit.rpolyD([[5, 12.25], [19, 12.25], [18, 21.5], [6, 21.5]], 1.25));
  const slot = P.line(9.5, 10.6, 14.5, 10.6);
  const label = P.line(9, 16.75, 15, 16.75);
  const at = [12, 10.5];
  const syringe = [
    T("M12 10.5h2.75", { r: -45, at }),
    rotRect(14.75, 9.25, 5, 2.5, 0.6, -45, at),
    T("M19.75 10.5h1.25M21 9v3", { r: -45, at }),
  ];
  mk("sharps-container", tags("sharps-container", "锐器盒", "sharps bin", "needle disposal"), [lid, body, slot, label, ...syringe], {
    solid: [lid, body, syringe[1]],
    knock: [slot, label],
    sec: (h) => h.union(h.area(lid), h.area(body)),
  });
}

{
  const handD = "M5.5 21v-5.5L3.1 12.4a1.25 1.25 0 0 1 1.8-1.75L6.5 12V6.5a1.25 1.25 0 0 1 2.5 0V5a1.25 1.25 0 0 1 2.5 0v1a1.25 1.25 0 0 1 2.5 0v7.5c0 2.5-1 4-2.5 5V21";
  const hand = P.d(handD);
  const seams = [P.line(9, 6.5, 9, 10.5), P.line(11.5, 6, 11.5, 10.5)];
  const germ = virus(18.25, 17.75, 1.9, 1.1, 0.45);
  mk("contact-precautions", tags("contact-precautions", "接触隔离", "contact isolation", "touch transmission"), [hand, ...seams, ...germ], {
    solid: [hand, germ[0]],
    knock: seams,
    sec: (h) => h.union(h.areaD(`${handD}Z`), h.area(germ[0])),
  });
}

{
  const profile = T(headProfileD, { dx: -2.75 });
  const drops = [drop(18.75, 9.5, 0.28), drop(20.75, 13, 0.25), drop(18.5, 16.25, 0.28)];
  mk("droplet-precautions", tags("droplet-precautions", "飞沫隔离", "droplet isolation", "cough droplets"), [profile, ...drops], {
    solid: drops,
    sec: (h) => h.union(...drops.map((p) => h.area(p))),
  });
}

{
  const winds = [P.d("M2.5 9h9a2.5 2.5 0 1 0-2.5-2.5"), P.d("M2.5 13h13.5a2.5 2.5 0 1 1-2.5 2.5"), P.line(2.5, 17, 9, 17)];
  const particles = [P.circle(17.5, 5, 1.1), P.circle(20.5, 9.5, 1.1), P.circle(19, 20, 1.1), P.circle(8.5, 21, 0.9)];
  mk("airborne-precautions", tags("airborne-precautions", "空气隔离", "airborne isolation", "aerosol transmission"), [...winds, ...particles], {
    solid: particles,
    sec: (h) => h.union(winds.map((p) => h.band(p, 2.5))),
  });
}

{
  const shield = P.d("M12 2.5 19.5 5.5v6c0 5-3.25 8.5-7.5 10-4.25-1.5-7.5-5-7.5-10v-6Z");
  const germ = virus(12, 11.75, 2.25, 1.5);
  mk("infection-protection", tags("infection-protection", "感染防护", "infection prevention", "germ protection"), [shield, ...germ], {
    solid: [shield],
    knock: germ,
    sec: (h) => h.area(shield),
  });
}

module.exports = { defs, aliases };
