// Set 139: Equipment — Safety & PPE, Tools & Fasteners (library-industrial-equipment-icon §17–§18).
// Each icon draws the object itself; keys already answered by existing drawings (goggles,
// gloves, hazard, electric-drill, wrench, bolt, nut…) are aliased in set 130.
const kit = require("../home-kit.cjs")({ category: "devices", lookBelow: 130 });
const { P, mk, rp, alias, defs, aliases } = kit;

const hexPts = (cx, cy, r, start = -90) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = ((start + i * 60) * Math.PI) / 180;
    return [+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)];
  });

// =====================================================================
// §17 Safety & PPE
// =====================================================================
{
  // Hard hat: dome, raised centre ridge, full-width brim.
  const dome = P.d("M4.5 17.5C4.5 11 7.5 7 12 7s7.5 4 7.5 10.5Z");
  const ridge = [P.line(10, 9.5, 10, 14), P.line(14, 9.5, 14, 14)];
  const brim = P.line(2, 17.5, 22, 17.5);
  mk("safety-helmet", ["safety helmet", "hard hat", "construction helmet", "安全帽", "安全头盔"], [dome, ...ridge, brim], {
    solid: [dome],
    knock: ridge,
  });
  alias("safety-helmet", "hard-hat");
}
{
  const band = P.d("M6 13v-2a6 6 0 0 1 12 0v2");
  const cups = [P.rect(3, 12.5, 5, 8, 2.5), P.rect(16, 12.5, 5, 8, 2.5)];
  mk("earmuffs", ["earmuffs", "ear muffs", "hearing protection", "耳罩", "防噪耳罩"], [band, ...cups], { solid: cups });
  alias("earmuffs", "ear-muffs");
}
{
  const face = P.d("M5 9.5C5 5.5 8 3 12 3s7 2.5 7 6.5c0 3-1.5 5-3.5 6h-7C6.5 14.5 5 12.5 5 9.5Z");
  const eyes = [P.circle(9, 9, 1.75), P.circle(15, 9, 1.75)];
  const filter = P.circle(12, 18.25, 2.75);
  mk("gas-mask", ["gas mask", "respirator", "breathing protection", "防毒面具", "呼吸器"], [face, ...eyes, filter], {
    solid: [face, filter],
    knock: eyes,
  });
  alias("gas-mask", "respirator");
}
{
  // Work boot, side view: high collar, steel toe seam, thick sole.
  const upper = P.d("M5 3.5h6v7l6.5 2.2A3.5 3.5 0 0 1 20 16v4.5H5Z");
  const toe = P.d("M15 12.4c-.8 1.2-.9 2.6-.5 4.1");
  const sole = P.line(5, 17, 20, 17);
  mk("safety-shoes", ["safety shoes", "safety boots", "steel toe", "安全鞋", "劳保鞋"], [upper, toe, sole], {
    solid: [upper],
    knock: [toe, sole],
  });
  alias("safety-shoes", "safety-boots");
}
{
  const vest = P.d("M8.5 3 12 8l3.5-5h2c0 3 1.5 4.5 2.5 5v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8c1-.5 2.5-2 2.5-5Z");
  const stripes = [P.line(4, 13, 20, 13), P.line(4, 17, 20, 17)];
  mk("high-visibility-vest", ["high visibility vest", "hi-vis", "reflective vest", "反光背心", "反光衣"], [vest, ...stripes], {
    solid: [vest],
    knock: stripes,
  });
  alias("high-visibility-vest", "reflective-vest");
}
{
  // Full-body harness: shoulder straps, chest strap, waist belt, leg loops, back D-ring.
  // A torso wearing the harness: two shoulder straps joined by a chest strap.
  const head = P.circle(12, 5.5, 3);
  const torso = P.d("M4 21v-2.5a6.5 6.5 0 0 1 6.5-6.5h3a6.5 6.5 0 0 1 6.5 6.5V21");
  const straps = [P.line(9, 12.5, 9, 21), P.line(15, 12.5, 15, 21)];
  const chest = P.line(9, 16.5, 15, 16.5);
  mk("safety-harness", ["safety harness", "fall arrest", "body harness", "安全带", "全身式安全带"], [head, torso, ...straps, chest], {
    solid: [head, P.d("M4 21v-2.5a6.5 6.5 0 0 1 6.5-6.5h3a6.5 6.5 0 0 1 6.5 6.5V21Z")],
    knock: [...straps, chest],
  });
  alias("safety-harness", "fall-arrest-device");
}
{
  const shell = P.d("M5 9c0-4 3-6 7-6s7 2 7 6v6.5c0 3.5-3 5.5-7 5.5s-7-2-7-5.5Z");
  const visor = P.rect(8, 9, 8, 4, 1);
  const pivots = [P.line(2.5, 12, 5, 12), P.line(19, 12, 21.5, 12)];
  mk("welding-helmet", ["welding helmet", "welding mask", "welding shield", "焊接面罩", "电焊面罩"], [shell, visor, ...pivots], {
    solid: [shell],
    knock: [visor],
  });
}
{
  const posts = [P.rect(3, 3, 4, 18, 1.5), P.rect(17, 3, 4, 18, 1.5)];
  const beams = [7.5, 12, 16.5].map((y) => P.line(10, y, 14, y));
  mk("safety-light-curtain", ["safety light curtain", "light barrier", "light grid", "安全光幕", "安全光栅"], [...posts, ...beams], {
    solid: posts,
  });
}
{
  // Striped safety barrier on two legs.
  const board = P.rect(2.5, 5.5, 19, 7, 1.5);
  const stripes = [P.line(6.5, 11, 9, 7), P.line(11, 11, 13.5, 7), P.line(15.5, 11, 18, 7)];
  const legs = [P.line(6, 12.5, 6, 20), P.line(18, 12.5, 18, 20)];
  const feet = [P.line(3.5, 20, 8.5, 20), P.line(15.5, 20, 20.5, 20)];
  mk("guardrail", ["guardrail", "safety railing", "barrier", "handrail", "防护栏", "护栏"], [board, ...stripes, ...legs, ...feet], {
    solid: [board],
    knock: stripes,
  });
  alias("guardrail", "industrial-guardrail");
}
{
  // Lockout padlock: tall narrow body, long shackle, a warning mark instead of a keyhole.
  const shackle = P.d("M9 10V5.5a3 3 0 0 1 6 0V10");
  const body = P.rect(6.5, 10, 11, 11.5, 2);
  const bang = [P.line(12, 13, 12, 16), P.dot(12, 18.75)];
  mk("safety-padlock", ["safety padlock", "lockout padlock", "loto", "安全挂锁", "上锁挂牌"], [shackle, body, ...bang], {
    solid: [body],
    knock: bang,
  });
  alias("safety-padlock", "loto", "lockout-padlock");
}
{
  const tag = P.d(rpPath([[8, 2.5], [16, 2.5], [18.5, 5.5], [18.5, 21], [5.5, 21], [5.5, 5.5]], 1));
  const hole = P.circle(12, 6.5, 1.25);
  const bang = [P.line(12, 11, 12, 14.5), P.dot(12, 17.5)];
  mk("loto-tag", ["loto tag", "lockout tag", "danger tag", "tagout", "警示挂牌", "挂牌"], [tag, hole, ...bang], {
    solid: [tag],
    knock: [hole, ...bang],
  });
  alias("loto-tag", "tagout");
}
{
  const bowl = P.d("M4 10h16a8 4.5 0 0 1-16 0Z");
  const jets = [P.d("M8.5 7.5c-.5-2 .25-3.5 2-4.5"), P.d("M15.5 7.5c.5-2-.25-3.5-2-4.5")];
  const pipe = P.line(12, 14.5, 12, 20.5);
  const base = P.line(8, 20.5, 16, 20.5);
  mk("eyewash-station", ["eyewash station", "eye wash", "emergency eyewash", "洗眼器", "紧急洗眼"], [bowl, ...jets, pipe, base], {
    solid: [bowl],
  });
}
{
  const dome = P.d("M8 7.5a4 4 0 0 1 8 0");
  const cap = P.line(12, 3.5, 12, 2.5);
  const collar = P.line(6, 7.5, 18, 7.5);
  const body = P.rect(8, 7.5, 8, 12, 1);
  const base = P.line(5.5, 19.5, 18.5, 19.5);
  const outlets = [P.line(4.5, 13, 8, 13), P.line(4.5, 11.5, 4.5, 14.5), P.line(16, 13, 19.5, 13), P.line(19.5, 11.5, 19.5, 14.5)];
  const port = P.circle(12, 13.5, 1.5);
  mk("fire-hydrant", ["fire hydrant", "hydrant", "fire water", "消防栓", "消火栓"], [dome, cap, collar, body, base, ...outlets, port], {
    solid: [body, P.d("M8 7.5a4 4 0 0 1 8 0Z")],
    knock: [port],
  });
}
{
  const body = P.rect(7, 3, 10, 18, 2.5);
  const grille = P.circle(12, 8.5, 2.25);
  const display = P.line(10, 15.5, 14, 15.5);
  const waves = [P.d("M3.75 8.5a6 6 0 0 0 0 7"), P.d("M20.25 8.5a6 6 0 0 1 0 7")];
  mk("gas-alarm-detector", ["gas alarm detector", "gas alarm", "combustible gas detector", "气体报警器", "可燃气体报警"], [body, grille, display, ...waves], {
    solid: [body],
    knock: [grille, display],
  });
  alias("gas-alarm-detector", "combustible-gas-detector");
}
{
  const hex = P.d(rpPath(hexPts(12, 12, 10), 1.25));
  const E = [P.d("M10.5 8.25H6.75v7.5h3.75"), P.line(6.75, 12, 10, 12)];
  const x = [P.line(13, 10.5, 17.25, 15.75), P.line(17.25, 10.5, 13, 15.75)];
  mk("atex-equipment", ["atex", "explosion proof", "ex mark", "hazardous area", "防爆设备", "防爆"], [hex, ...E, ...x], {
    solid: [hex],
    knock: [...E, ...x],
    kw: 1.75,
  });
  alias("atex-equipment", "explosion-proof", "hazardous-area");
}

// =====================================================================
// §18 Tools & Fasteners
// =====================================================================
{
  // Click-type torque wrench: round ratchet head, slim shaft, thick grip with a scale window.
  const head = P.circle(17, 7, 3.5);
  const drive = P.dot(17, 7, 0.5);
  const shaft = P.line(14.5, 9.5, 10, 14);
  const grip = P.d(rpPath([[11.24, 15.24], [8.76, 12.76], [2.76, 18.76], [5.24, 21.24]], 1));
  mk("torque-wrench", ["torque wrench", "click wrench", "扭力扳手", "扭矩扳手"], [head, drive, shaft, grip], {
    solid: [head, grip],
    knock: [drive],
  });
}
{
  // Ratchet wrench at 45°: long grip into a round ratchet head holding a hex socket, direction lever on top.
  const grip = rp([[5.25, 21.25], [13.25, 13.25], [10.75, 10.75], [2.75, 18.75]], 1.25);
  const head = P.circle(15, 9, 4.5);
  const hex = P.poly(
    Array.from({ length: 6 }, (_, i) => {
      const a = ((i * 60 + 30) * Math.PI) / 180;
      return [+(15 + 2.25 * Math.cos(a)).toFixed(2), +(9 + 2.25 * Math.sin(a)).toFixed(2)];
    }),
    true,
  );
  const lever = P.line(18.25, 5.75, 20.5, 3.5);
  mk("socket-wrench", ["socket wrench", "ratchet", "socket", "套筒扳手", "棘轮扳手"], [grip, head, hex, lever], {
    solid: [grip, head],
    knock: [hex],
  });
}
{
  // Side view: grinding disc edge-on, gear head, motor body and the side handle.
  const disc = P.line(3, 4, 3, 20);
  const gearhead = P.rect(5.5, 8, 3.5, 8, 1);
  const body = P.rect(9, 9.5, 12, 5, 2.5);
  const handle = P.line(15, 9.5, 15, 4.5);
  mk("angle-grinder", ["angle grinder", "grinder", "disc grinder", "角磨机", "角向磨光机"], [disc, gearhead, body, handle], {
    solid: [gearhead, body],
  });
}
{
  const fixed = P.rect(3, 5, 6, 9, 0.75);
  const moving = P.rect(13, 5, 5, 9, 0.75);
  const slide = P.line(9, 12, 13, 12);
  const screw = P.line(18, 9.5, 21.5, 9.5);
  const bar = P.line(21.5, 6.5, 21.5, 12.5);
  const post = P.line(6, 14, 6, 17.5);
  const base = P.rect(2.5, 17.5, 13, 3, 1.5);
  mk("bench-vise", ["bench vise", "vise", "vice", "台虎钳", "虎钳"], [fixed, moving, slide, screw, bar, post, base], {
    solid: [fixed, moving, base],
  });
}
{
  const body = P.rect(3, 3.5, 15, 13, 2);
  const drawers = [P.line(3, 8, 18, 8), P.line(3, 12.25, 18, 12.25)];
  const handle = P.d("M18 5.5h2a1 1 0 0 1 1 1v3");
  const wheels = [P.circle(7, 20.25, 1.25), P.circle(14, 20.25, 1.25)];
  mk("tool-cart", ["tool cart", "tool trolley", "tool chest", "工具车", "工具推车"], [body, ...drawers, handle, ...wheels], {
    solid: [body, ...wheels],
    knock: drawers,
  });
  alias("tool-cart", "tool-trolley");
}
{
  const tube = P.rect(9, 6, 11.5, 7, 2);
  const head = P.rect(5, 5, 4, 9, 1);
  const nozzle = P.line(5, 11, 2.5, 16.5);
  const lever = P.line(8.5, 14, 13, 20.5);
  const plunger = P.line(20.5, 9.5, 22, 9.5);
  mk("grease-gun", ["grease gun", "lubrication gun", "黄油枪", "注油枪"], [tube, head, nozzle, lever, plunger], {
    solid: [tube, head],
  });
}
{
  const body = P.d(rpPath([[4, 21], [4, 14], [7, 11], [11, 11], [14, 14], [14, 21]], 1.5));
  const spout = P.line(12.5, 12.5, 20.5, 6);
  const pump = [P.line(9, 11, 9, 8), P.line(7, 8, 11, 8)];
  const drip = P.d("M20.5 9.5c.7.9 1.1 1.6 1.1 2.2a1.1 1.1 0 0 1-2.2 0c0-.6.4-1.3 1.1-2.2Z");
  mk("oiler", ["oiler", "oil can", "lubricating oil", "油壶", "加油壶"], [body, spout, ...pump, drip], {
    solid: [body, drip],
  });
  alias("oiler", "oil-can");
}
{
  // End mill: plain shank, wider fluted body with helical flutes.
  const shank = P.rect(9.5, 2.5, 5, 6, 1);
  const body = P.rect(8, 8.5, 8, 13, 1.5);
  const flutes = [P.d("M8 13.5c3 0 5.5-1 8-3"), P.d("M8 18c3 0 5.5-1 8-3")];
  mk("milling-cutter", ["milling cutter", "end mill", "cutter", "铣刀", "立铣刀"], [shank, body, ...flutes], {
    solid: [body],
    knock: flutes,
  });
  alias("milling-cutter", "end-mill");
}
{
  // Countersunk wood screw: wedge head, threaded shank tapering to a point.
  const head = P.d("M5 3.5h14l-4 4H9Z");
  const shank = P.d("M9.5 7.5V15l2.5 6 2.5-6V7.5");
  const threads = [P.line(8, 11.5, 16, 9.5), P.line(8, 15.5, 16, 13.5)];
  mk("screw", ["screw", "wood screw", "螺钉", "螺丝"], [head, shank, ...threads], { solid: [head] });
  alias("screw", "wood-screw");
}
{
  const outer = P.circle(12, 12, 8.5);
  const inner = P.circle(12, 12, 3.5);
  mk("washer", ["washer", "flat washer", "spacer", "垫圈", "垫片"], [outer, inner], {
    fill: (h) => h.sub(h.disc(12, 12, 9.5), h.disc(12, 12, 2.5)),
    sec: (h) => h.sub(h.disc(12, 12, 8.5), h.disc(12, 12, 3.5)),
  });
  alias("washer", "flat-washer");
}
{
  const head = P.d("M4.5 9.5a7.5 5.5 0 0 1 15 0Z");
  const shank = P.d("M9.5 9.5v10a1.5 1.5 0 0 0 1.5 1.5h2a1.5 1.5 0 0 0 1.5-1.5v-10");
  mk("rivet", ["rivet", "solid rivet", "铆钉"], [head, shank], { solid: [head] });
}

function rpPath(pts, r) {
  return kit.rpolyD(pts, r);
}

module.exports = { defs, aliases };
