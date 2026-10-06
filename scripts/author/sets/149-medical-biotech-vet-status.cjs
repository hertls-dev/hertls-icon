// Medical & Healthcare — sections 40-42: biotechnology & genomics, veterinary care, and medical status & alerts.
const kit = require("../home-kit.cjs")({ category: "medical", lookBelow: 143 });
const { P, H, mk, badge, look, ell, T, tfAll, rpolyD, defs, aliases } = kit;
const { clipPrims } = require("../lib.cjs");

const tags = (name, zh, ...extra) => [name.replaceAll("-", " "), zh, ...extra];
const r2 = (n) => Math.round(n * 100) / 100;
const cross = (cx, cy, r = 1.6) => [P.line(cx - r, cy, cx + r, cy), P.line(cx, cy - r, cx, cy + r)];
/** Outlined medical cross (a closed plus shape), half-arm `a`, half-length `l`. */
const crossShape = (cx, cy, l = 3.4, a = 1.4) =>
  P.d(rpolyD([[-a, -l], [a, -l], [a, -a], [l, -a], [l, a], [a, a], [a, l], [-a, l], [-a, a], [-l, a], [-l, -a], [-a, -a]].map(([x, y]) => [cx + x, cy + y]), 0.45));
/** A def used only as a badge base — built with mk, then taken back out of the export list. */
const base = (stroke, o = {}) => {
  const d = mk("__base", [], stroke, o);
  defs.pop();
  return d;
};

// ---- DNA double helix ------------------------------------------------------------------------
// One twist: the strands run parallel at both ends (the ladder) and cross once in the middle,
// along a cubic with vertical tangents. Rungs are fractions of the length (top half, mirrored below).
const hx = (t) => 3 * t * t - 2 * t * t * t;
const hy = (t) => 1.5 * t * (1 - t) + t * t * t;
const tAt = (f) => {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 40; i++) {
    const m = (lo + hi) / 2;
    if (hy(m) < f) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
};
function helix({ x0, x1, y0, y1, ext = 0.2, rungs = [0.09, 0.27], inset = 0, horizontal = false }) {
  const w = x1 - x0;
  const len = y1 - y0;
  const ya = y0 + ext * len;
  const yb = y1 - ext * len;
  const map = horizontal ? ([u, v]) => [r2(v), r2(u)] : ([u, v]) => [r2(u), r2(v)];
  const xA = (v) => (v <= ya ? x0 : v >= yb ? x1 : x0 + w * hx(tAt((v - ya) / (yb - ya))));
  const strand = (from, to) => {
    const pts = [[from, y0], [from, ya], [from, (ya + yb) / 2], [to, (ya + yb) / 2], [to, yb], [to, y1]].map(map);
    return P.d(`M${pts[0].join(" ")}L${pts[1].join(" ")}C${pts[2].join(" ")} ${pts[3].join(" ")} ${pts[4].join(" ")}L${pts[5].join(" ")}`);
  };
  const rs = [];
  for (const f of rungs) {
    for (const v of [y0 + f * len, y1 - f * len]) {
      const a = Math.min(xA(v), x0 + x1 - xA(v)) + inset;
      const b = Math.max(xA(v), x0 + x1 - xA(v)) - inset;
      if (b - a > 0.6) rs.push(P.line(...map([a, v]), ...map([b, v])));
    }
  }
  // The two triangles-ish areas between the strands, for duotone.
  const lobes = [];
  const yc = (y0 + y1) / 2;
  for (const [s, e] of [[y0, yc], [yc, y1]]) {
    const A = [];
    const B = [];
    for (let i = 0; i <= 16; i++) {
      const v = s + ((e - s) * i) / 16;
      A.push(map([xA(v), v]));
      B.push(map([x0 + x1 - xA(v), v]));
    }
    lobes.push(P.poly([...A, ...B.reverse()], true));
  }
  return { a: strand(x0, x1), b: strand(x1, x0), rungs: rs, lobes };
}
const lobeArea = (h, hel) => h.union(hel.lobes.map((p) => h.area(p)));

// ---- small paw (the shared veterinary cue) -----------------------------------------------------
function paw(cx, cy, s = 1) {
  const q = (n) => r2(n * s);
  const pad = P.d(`M${r2(cx - 2.5 * s)} ${r2(cy + 2.6 * s)}c0-${q(1.6)} ${q(1.1)}-${q(2.9)} ${q(2.5)}-${q(2.9)}s${q(2.5)} ${q(1.3)} ${q(2.5)} ${q(2.9)}c0 ${q(1)}-${q(0.9)} ${q(1.6)}-${q(2.5)} ${q(1.6)}s-${q(2.5)}-${q(0.6)}-${q(2.5)}-${q(1.6)}Z`);
  // Toes keep a minimum spread so they stay separate dots on small paws (the stroke does not scale).
  const ts = Math.max(s, 0.92);
  const toes = [[-4, -1.1], [-1.6, -3.4], [1.6, -3.4], [4, -1.1]].map(([x, y]) => P.dot(r2(cx + x * ts), r2(cy + y * ts), 0.3));
  return { pad, toes, all: [pad, ...toes] };
}
const pawArea = (h, p) => h.union(h.area(p.pad), ...p.toes.map((t) => h.disc(t.x, t.y, t.r + 0.75)));
const pawKnock = (h, p) => h.union(h.band(p.pad, 1.5), h.area(p.pad), ...p.toes.map((t) => h.disc(t.x, t.y, t.r + 0.75)));

// =====================================================================
// 40. Biotechnology & Genomics
// =====================================================================
{
  const dna = helix({ x0: 6, x1: 18, y0: 2.5, y1: 21.5 });
  mk("dna", tags("dna", "DNA", "double helix", "deoxyribonucleic acid"), [dna.a, dna.b, ...dna.rungs], {
    sec: (h) => lobeArea(h, dna),
  });
}

{
  const g = helix({ x0: 8, x1: 16, y0: 2.5, y1: 21.5, rungs: [0.08, 0.26], horizontal: true });
  const top = P.poly([[8.5, 5.5], [8.5, 3.5], [15.5, 3.5], [15.5, 5.5]]);
  const bottom = P.poly([[8.5, 18.5], [8.5, 20.5], [15.5, 20.5], [15.5, 18.5]]);
  mk("gene", tags("gene", "基因", "gene segment", "dna locus"), [g.a, g.b, ...g.rungs, top, bottom], {
    sec: (h) => h.rrect(8.5, 3.5, 7, 17, 1),
  });
}

{
  // Two stacked helix turns between round brackets: the whole sequence, not a single twist
  // (which in a ring read as an hourglass) and not the horizontal bracketed `gene`.
  const top = helix({ x0: 8, x1: 16, y0: 2.5, y1: 12, ext: 0.12, rungs: [0.12] });
  const bot = helix({ x0: 16, x1: 8, y0: 12, y1: 21.5, ext: 0.12, rungs: [0.12] });
  const strands = [top.a, top.b, bot.a, bot.b];
  const rungs = [top.rungs[0], P.line(8, 12, 16, 12), bot.rungs[1]];
  const brackets = [P.d("M5 3.5C2.5 7 2.5 17 5 20.5"), P.d("M19 3.5c2.5 3.5 2.5 13.5 0 17")];
  mk("genome", tags("genome", "基因组", "full genome", "genetic map"), [...brackets, ...strands, ...rungs], {
    sec: (h) => h.union(lobeArea(h, top), lobeArea(h, bot)),
  });
}

{
  const chromatid = (flip) => {
    const x = (v) => (flip ? 24 - v : v);
    const c = H.band(P.d(`M${x(6.5)} 4.5Q${x(12.5)} 12 ${x(6.5)} 19.5`), 4.6);
    const out = P.d(c.getPathData(null, 2));
    c.remove();
    return out;
  };
  const left = chromatid(false);
  const right = chromatid(true);
  const bandsL = [P.line(6.6, 8, 9.4, 7.1), P.line(6.6, 16, 9.4, 16.9)];
  const bandsR = [P.line(17.4, 8, 14.6, 7.1), P.line(17.4, 16, 14.6, 16.9)];
  mk("chromosome", tags("chromosome", "染色体", "chromatid", "karyotype"), [left, right, ...bandsL, ...bandsR], {
    solid: [left, right],
    knock: [...bandsL, ...bandsR],
    sec: (h) => h.union(h.area(left), h.area(right)),
  });
}

{
  const g = helix({ x0: 2.5, x1: 10, y0: 3, y1: 21, rungs: [0.08, 0.26] });
  const lens = P.circle(16.75, 10, 4);
  const handle = P.line(19.6, 12.85, 21.75, 15);
  const pair = [P.line(15.25, 8.85, 18.25, 8.85), P.line(15.25, 11.15, 18.25, 11.15)];
  mk("genetic-test", tags("genetic-test", "基因检测", "dna test", "genetic screening"), [g.a, g.b, ...g.rungs, lens, handle, ...pair], {
    solid: [lens],
    knock: pair,
    sec: (h) => h.union(h.disc(16.75, 10, 4), lobeArea(h, g)),
  });
}

{
  const g = helix({ x0: 2.5, x1: 10, y0: 2.5, y1: 21.5, rungs: [0.08, 0.26], horizontal: true });
  const reads = [
    P.line(3, 14, 9, 14), P.line(12, 14, 21, 14),
    P.line(3, 17.5, 14, 17.5), P.line(17, 17.5, 21, 17.5),
    P.line(3, 21, 6.5, 21), P.line(9.5, 21, 18, 21),
  ];
  mk("gene-sequencing", tags("gene-sequencing", "基因测序", "dna sequencing", "genome sequencing"), [g.a, g.b, ...g.rungs, ...reads], {
    sec: (h) => lobeArea(h, g),
  });
}

{
  const cellBody = P.circle(8, 12, 5.5);
  const nucleus = P.circle(8, 12, 1.9);
  const daughters = [P.circle(18.75, 5.25, 2.75), P.circle(18.75, 18.75, 2.75)];
  const dn = [P.dot(18.75, 5.25, 0.35), P.dot(18.75, 18.75, 0.35)];
  const paths = [P.line(12.9, 9.3, 16.2, 7), P.line(12.9, 14.7, 16.2, 17)];
  mk("stem-cell", tags("stem-cell", "干细胞", "stem cell differentiation", "pluripotent cell"), [cellBody, nucleus, ...daughters, ...dn, ...paths], {
    solid: [cellBody, ...daughters],
    knock: [nucleus, ...dn],
    sec: (h) => h.union(h.disc(8, 12, 5.5), ...daughters.map((p) => h.area(p))),
  });
}

{
  const core = P.circle(10.5, 13, 3.25);
  const a = P.circle(4.75, 5.25, 2);
  const b = P.circle(19, 8.5, 2.25);
  const c = P.circle(15.5, 20, 1.75);
  const bonds = [P.line(6.1, 6.8, 8.4, 10.3), P.line(13.7, 11.9, 16.9, 9.3), P.line(12.1, 15.9, 14.3, 18.6)];
  mk("molecule", tags("molecule", "分子", "ball and stick", "chemical structure"), [core, a, b, c, ...bonds], {
    solid: [core, a, b, c],
    sec: (h) => h.union([core, a, b, c].map((p) => h.area(p))),
  });
}

{
  const flask = P.d("M9.5 10v2.5L4.75 19.25A1.6 1.6 0 0 0 6.1 21.5h11.8a1.6 1.6 0 0 0 1.35-2.25L14.5 12.5V10");
  const flaskArea = P.d("M9.5 10v2.5L4.75 19.25A1.6 1.6 0 0 0 6.1 21.5h11.8a1.6 1.6 0 0 0 1.35-2.25L14.5 12.5V10Z");
  const rim = P.line(8, 10, 16, 10);
  const liquid = P.line(7.25, 17, 16.75, 17);
  const stem = P.line(12, 13.5, 12, 6);
  const leafR = P.d("M12 6.5c0-2.6 1.9-4.25 5-4.25 0 2.6-1.9 4.25-5 4.25Z");
  const leafL = P.d("M12 7.5c0-2-1.6-3.25-4-3.25 0 2 1.6 3.25 4 3.25Z");
  mk("biotechnology", tags("biotechnology", "生物技术", "biotech", "bioengineering"), [flask, rim, liquid, stem, leafR, leafL], {
    fill: (h) => h.union(h.sub(h.union(h.area(flaskArea), h.band(flask, 2.5), h.band(rim, 2.5)), h.band(liquid, 1.5), h.band(stem, 1.5)), h.area(leafR), h.band(leafR, 2.5), h.area(leafL), h.band(leafL, 2.5), h.band(P.line(12, 9, 12, 6), 2.5)),
    sec: (h) => h.union(h.area(flaskArea), h.area(leafR), h.area(leafL)),
  });
}

{
  const g = helix({ x0: 2.5, x1: 10.5, y0: 3, y1: 21, rungs: [0.08, 0.26] });
  const barrel = P.rect(14.5, 6.5, 5.5, 9.5, 1.25);
  const plunger = [P.line(17.25, 2.75, 17.25, 6.5), P.line(15, 2.75, 19.5, 2.75)];
  const needle = P.line(17.25, 16, 17.25, 21.25);
  const ticks = [P.line(14.5, 9.5, 16.25, 9.5), P.line(14.5, 12.5, 16.25, 12.5)];
  mk("gene-therapy", tags("gene-therapy", "基因治疗", "genetic therapy", "gene delivery"), [g.a, g.b, ...g.rungs, barrel, ...plunger, needle, ...ticks], {
    solid: [barrel],
    knock: ticks,
    sec: (h) => h.union(h.area(barrel), lobeArea(h, g)),
  });
}

{
  const g = helix({ x0: 2.5, x1: 10.5, y0: 3, y1: 21, rungs: [0.08, 0.26] });
  const gap = H.rrect(1, 10.6, 11, 2.8, 0);
  const helixCut = clipPrims([g.a, g.b, ...g.rungs], gap);
  gap.remove();
  const rings = [P.circle(19, 6.25, 2.25), P.circle(19, 17.75, 2.25)];
  const blades = [P.line(17.6, 8, 12.25, 13.75), P.line(17.6, 16, 12.25, 10.25)];
  mk("crispr", tags("crispr", "基因编辑", "gene editing", "genome editing"), [...helixCut, ...rings, ...blades], {
    sec: (h) => h.union(h.sub(lobeArea(h, g), h.rrect(1, 10.6, 11, 2.8, 0)), ...rings.map((p) => h.area(p))),
  });
}

{
  const hex = P.d(rpolyD([[10, 8], [15.2, 11], [15.2, 17], [10, 20], [4.8, 17], [4.8, 11]], 0.6));
  const ring = P.circle(10, 14, 2.4);
  const pin = P.d("M17.75 12.5s-3.5-3.2-3.5-5.75a3.5 3.5 0 0 1 7 0c0 2.55-3.5 5.75-3.5 5.75Z");
  const pinDot = P.circle(17.75, 6.75, 1);
  mk("biomarker", tags("biomarker", "生物标志物", "biological marker", "molecular marker"), [hex, ring, pin, pinDot], {
    solid: [hex, pin],
    knock: [ring, pinDot],
    sec: (h) => h.union(h.area(hex), h.area(pin)),
  });
}

{
  const g = helix({ x0: 8.25, x1: 15.75, y0: 3, y1: 21, rungs: [0.08, 0.26] });
  const lt = P.poly([[5.25, 8], [2.25, 12], [5.25, 16]]);
  const gt = P.poly([[18.75, 8], [21.75, 12], [18.75, 16]]);
  mk("bioinformatics", tags("bioinformatics", "生物信息学", "computational biology", "genomic data"), [g.a, g.b, ...g.rungs, lt, gt], {
    sec: (h) => lobeArea(h, g),
  });
}

{
  const body = P.rect(2.5, 9, 12.5, 11.5, 2);
  const neck = [P.line(15, 11, 17.25, 8.75), P.line(15, 14.5, 19, 10.5)];
  const cap = T(kit.primD(P.rect(16.35, 7.35, 5.5, 2.5, 0.75)), { r: 45, at: [19.1, 8.6] });
  const medium = P.line(4.5, 13, 13, 13);
  const cells = [P.dot(6, 16.75, 0.6), P.dot(9.25, 18, 0.6), P.dot(11.75, 15.75, 0.6)];
  mk("cell-culture", tags("cell-culture", "细胞培养", "tissue culture flask", "cell growth"), [body, ...neck, cap, medium, ...cells], {
    solid: [body, cap],
    knock: [medium, ...cells],
    sec: (h) => h.union(h.area(body), h.area(cap)),
  });
}

// =====================================================================
// 41. Veterinary Care — every icon carries a paw (or an animal head) plus its own object.
// =====================================================================
{
  const big = tfAll(look("paw").stroke, { s: 0.75, at: [12, 12], dx: -2.75, dy: -2.5 });
  const plus = crossShape(18, 17.75, 3.5, 1.45);
  mk("veterinary-care", tags("veterinary-care", "兽医医疗", "vet care", "animal healthcare"), [...big, plus], {
    solid: [...big.filter((p) => p.t !== "dot"), plus],
    sec: (h) => h.union(h.area(big[0]), h.area(plus)),
  });
}

{
  // A tall building with a door, so it never reads as the emergency kit.
  const building = P.d("M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16");
  const ground = P.line(2.5, 21, 21.5, 21);
  const door = P.d("M9.75 21v-4.5a1 1 0 0 1 1-1h2.5a1 1 0 0 1 1 1V21");
  const p = paw(12, 8.75, 0.8);
  mk("animal-hospital", tags("animal-hospital", "动物医院", "vet clinic", "veterinary hospital"), [building, ground, door, ...p.all], {
    fill: (h) => h.union(h.sub(h.union(h.rrect(3, 2, 18, 19.75, 3)), pawKnock(h, p), h.rrect(10.5, 16.25, 3, 5, 0.5)), h.band(ground, 2.5)),
    sec: (h) => h.rrect(4, 3, 16, 18, 2),
  });
}

{
  // A small syringe on the rising diagonal, the paw in the free corner.
  const syr = [
    P.rect(5, 9.25, 9.5, 5.5, 1.25),
    P.line(2.75, 12, 5, 12), P.line(2.75, 9.75, 2.75, 14.25),
    P.line(14.5, 12, 20.5, 12),
    P.line(8, 9.25, 8, 11), P.line(11, 9.25, 11, 11),
  ];
  const rot = (p) => T(kit.primD(p), { r: -45, at: [12, 12], dx: -2, dy: -2 });
  const [barrel, rod, grip, needle, t1, t2] = syr.map(rot);
  const p = paw(17.75, 17.25, 0.85);
  mk("pet-vaccine", tags("pet-vaccine", "宠物疫苗", "animal vaccination", "pet shot"), [barrel, rod, grip, needle, t1, t2, ...p.all], {
    solid: [barrel, p.pad],
    knock: [t1, t2],
    sec: (h) => h.union(h.area(barrel), pawArea(h, p)),
  });
}

{
  const pill = tfAll(look("medicine").stroke, { s: 0.85, at: [12, 12], dx: -2.25, dy: -2.25 });
  const p = paw(17.75, 17.25, 0.85);
  mk("pet-medication", tags("pet-medication", "宠物药物", "pet medicine", "animal medication"), [...pill, ...p.all], {
    solid: [pill[0], p.pad],
    knock: [pill[1]],
    sec: (h) => h.union(h.area(pill[0]), pawArea(h, p)),
  });
}

{
  const film = P.rect(3, 3, 18, 18, 2.5);
  const p = paw(12, 12.25, 1.2);
  mk("animal-x-ray", tags("animal-x-ray", "动物 X 光", "pet radiograph", "veterinary x-ray"), [film, ...p.all], {
    fill: (h) => h.sub(h.union(h.area(film), h.band(film, 2.5)), pawKnock(h, p)),
    sec: (h) => h.area(film),
  });
}

{
  const handle = P.line(3, 21, 10.25, 13.75);
  const blade = P.d("M10.25 13.75 17.5 6.5c1.4-1.4 3.6-1.6 4 0 .4 1.75-1.5 4.25-4.75 7.5l-3.25 3Z");
  const p = paw(6.75, 6.75, 0.85);
  mk("animal-surgery", tags("animal-surgery", "动物手术", "veterinary surgery", "pet operation"), [handle, blade, ...p.all], {
    solid: [blade, p.pad],
    sec: (h) => h.union(h.area(blade), pawArea(h, p)),
  });
}

{
  const dx = -2;
  const dy = -1.25;
  const m = (d) => kit.tf(d, { dx, dy });
  const face = P.d(m("M8 8.5h8l-.5 6.5h-7Z"));
  const muzzle = ell(12 + dx, 17 + dy, 4.25, 3);
  const ears = [P.d(m("M8 9.5 3.25 8.5c0 2 1.6 3 4.9 3.25")), P.d(m("M16 9.5l4.75-1c0 2-1.6 3-4.9 3.25"))];
  const horns = [P.d(m("M9 8.5C7.5 7.5 7.25 5.75 8 4.25")), P.d(m("M15 8.5c1.5-1 1.75-2.75 1-4.25"))];
  const nostrils = [P.dot(10.5 + dx, 17.25 + dy, 0.3), P.dot(13.5 + dx, 17.25 + dy, 0.3)];
  const plus = crossShape(18.25, 18.25, 3.25, 1.35);
  mk("livestock-health", tags("livestock-health", "畜牧健康", "cattle health", "farm animal health"), [face, muzzle, ...ears, ...horns, ...nostrils, plus], {
    solid: [face, muzzle, plus],
    knock: nostrils,
    sec: (h) => h.union(h.area(face), h.area(muzzle), h.area(plus)),
  });
}

{
  const board = P.rect(4, 4.5, 16, 16.5, 2.5);
  const clip = P.rect(8.5, 2.5, 7, 4, 1.5);
  const p = paw(12, 13, 1);
  mk("pet-checkup", tags("pet-checkup", "宠物体检", "pet health check", "animal checkup"), [board, clip, ...p.all], {
    fill: (h) => h.union(h.sub(h.union(h.area(board), h.band(board, 2.5)), pawKnock(h, p)), h.area(clip), h.band(clip, 2.5)),
    sec: (h) => h.area(board),
  });
}

{
  const flask = P.d("M9 3v5L4.5 17.5A2.25 2.25 0 0 0 6.5 21h11a2.25 2.25 0 0 0 2-3.5L15 8V3Z");
  const rim = P.line(7.5, 3, 16.5, 3);
  const p = paw(12, 15.25, 0.7);
  mk("animal-laboratory", tags("animal-laboratory", "动物实验室", "veterinary lab", "animal research lab"), [flask, rim, ...p.all], {
    fill: (h) => h.union(h.sub(h.union(h.area(flask), h.band(flask, 2.5)), pawKnock(h, p)), h.band(rim, 2.5)),
    sec: (h) => h.area(flask),
  });
}

{
  const file = P.d("M14 3H7a2.5 2.5 0 0 0-2.5 2.5v13A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5V8.5Z");
  const fold = P.d("M14 3v4a1.5 1.5 0 0 0 1.5 1.5h4");
  const p = paw(11, 11.5, 0.72);
  const lines = [P.line(8.5, 17.5, 15.5, 17.5)];
  mk("veterinary-record", tags("veterinary-record", "兽医记录", "pet medical record", "animal health record"), [file, fold, ...p.all, ...lines], {
    fill: (h) => h.sub(h.union(h.area(file), h.band(file, 2.5)), h.band(fold, 1.5), pawKnock(h, p), h.band(lines[0], 1.5)),
    sec: (h) => h.area(file),
  });
}

{
  const box = P.rect(2.5, 7, 19, 13.5, 2.5);
  const handle = P.d("M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2");
  const p = paw(12, 13.5, 0.85);
  mk("animal-emergency", tags("animal-emergency", "动物急救", "pet first aid", "veterinary emergency"), [box, handle, ...p.all], {
    fill: (h) => h.union(h.sub(h.union(h.area(box), h.band(box, 2.5)), pawKnock(h, p)), h.band(handle, 2.5)),
    sec: (h) => h.area(box),
  });
}

{
  const binaural = P.d("M4 3v4a4 4 0 0 0 8 0V3");
  const tips = [P.dot(4, 3, 0.4), P.dot(12, 3, 0.4)];
  const tube = P.d("M8 11v3.5a4 4 0 0 0 4 4h1.25");
  const p = paw(17.5, 16.5, 0.85);
  mk("animal-stethoscope", tags("animal-stethoscope", "动物听诊", "vet stethoscope", "pet auscultation"), [binaural, ...tips, tube, ...p.all], {
    solid: [p.pad],
    sec: (h) => pawArea(h, p),
  });
}

{
  const p = paw(13, 7.25, 0.9);
  const palm = P.d("M2.5 20.5h5.25l6.25-1.25 6-4.25a1.6 1.6 0 0 0-1.9-2.55L14 15.5");
  const thumb = P.d("M2.5 14.75h3.25l3.75-1.5h3.25a1.5 1.5 0 0 1 0 3H10");
  mk("animal-care-medical", tags("animal-care-medical", "动物护理", "animal nursing", "pet care medical"), [...p.all, palm, thumb], {
    solid: [p.pad],
    sec: (h) => h.union(pawArea(h, p), h.area(P.d("M2.5 14.75h3.25l3.75-1.5h3.25L18 12.5a1.6 1.6 0 0 1 2.25 2.5l-6.25 4.25-6.25 1.25H2.5Z"))),
  });
}

{
  const cap = P.rect(5.5, 2.5, 13, 4, 1);
  const bottle = P.d("M7 6.5h10v12.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z");
  const p = paw(12, 13.75, 0.75);
  mk("veterinary-pharmacy", tags("veterinary-pharmacy", "兽医药房", "vet pharmacy", "animal medicine"), [cap, bottle, ...p.all], {
    fill: (h) => h.union(h.area(cap), h.band(cap, 2.5), h.sub(h.union(h.area(bottle), h.band(bottle, 2.5)), pawKnock(h, p), h.band(P.line(5, 6.5, 19, 6.5), 1.5))),
    sec: (h) => h.union(h.area(cap), h.area(bottle)),
  });
}

{
  const R = 9;
  const pt = (deg) => [r2(12 + R * Math.cos((deg * Math.PI) / 180)), r2(12 + R * Math.sin((deg * Math.PI) / 180))];
  const s = pt(-55);
  const e = pt(-125);
  const arc = P.d(`M${s[0]} ${s[1]}A${R} ${R} 0 1 1 ${e[0]} ${e[1]}`);
  // Arrowhead at the arc's end, pointing along the clockwise tangent.
  const a = (-125 * Math.PI) / 180;
  const dir = [-Math.sin(a), Math.cos(a)];
  const back = (deg) => {
    const r = (deg * Math.PI) / 180;
    const bx = -dir[0] * Math.cos(r) + dir[1] * Math.sin(r);
    const by = -dir[0] * Math.sin(r) - dir[1] * Math.cos(r);
    return [r2(e[0] + 3 * bx), r2(e[1] + 3 * by)];
  };
  const head = P.poly([back(40), e, back(-40)]);
  const p = paw(12, 12.5, 0.95);
  mk("animal-rehabilitation", tags("animal-rehabilitation", "动物康复", "pet recovery", "veterinary rehabilitation"), [arc, head, ...p.all], {
    solid: [p.pad],
    sec: (h) => pawArea(h, p),
  });
}

// =====================================================================
// 42. Medical Status & Alerts
// Monochrome-safe codes: medical-alert = warning triangle + cross, code-blue = alarm beacon + heart
// (cardiac arrest), medical-code-red = flame + cross (fire).
// =====================================================================
{
  const tri = P.d("M10.88 4.45Q12 2.5 13.12 4.45L20.88 18.05Q22 20 19.75 20L4.25 20Q2 20 3.12 18.05Z");
  const mark = cross(12, 14, 2.4);
  mk("medical-alert", tags("medical-alert", "医疗警报", "medical warning", "health alert"), [tri, ...mark], {
    solid: [tri],
    knock: mark,
    kw: 1.75,
    sec: (h) => h.area(tri),
  });
}

{
  const dome = P.d("M6 18v-5.5a6 6 0 0 1 12 0V18");
  const domeArea = P.d("M6 18v-5.5a6 6 0 0 1 12 0V18Z");
  const baseBar = P.rect(3.5, 18, 17, 3.25, 1.25);
  const rays = [P.line(12, 1.75, 12, 3.5), P.line(4.5, 4.5, 5.75, 5.75), P.line(19.5, 4.5, 18.25, 5.75), P.line(1.75, 11.5, 3.25, 11.5), P.line(22.25, 11.5, 20.75, 11.5)];
  const heart = P.d("M12 16.25s-2.75-1.6-2.75-3.6a1.45 1.45 0 0 1 2.75-.7 1.45 1.45 0 0 1 2.75.7c0 2-2.75 3.6-2.75 3.6Z");
  mk("code-blue", tags("code-blue", "蓝色代码", "cardiac arrest alert", "resuscitation call"), [dome, baseBar, ...rays, heart], {
    fill: (h) => h.union(h.sub(h.union(h.area(domeArea), h.band(dome, 2.5)), h.area(heart), h.band(heart, 1.5)), h.area(baseBar), h.band(baseBar, 2.5), ...rays.map((p) => h.band(p, 2.5))),
    sec: (h) => h.union(h.area(domeArea), h.area(baseBar)),
  });
}

{
  const flame = P.d("M12 2.5c3.5 3.5 6.5 6.75 6.5 10.5a6.5 6.5 0 0 1-13 0c0-2.5 1.25-4.5 3-6 .25 2 1.25 3.25 2.5 3.25-.5-3 .25-5.5 1-7.75Z");
  const mark = cross(12, 15, 2.1);
  mk("medical-code-red", tags("medical-code-red", "医疗红色代码", "hospital fire code", "code red"), [flame, ...mark], {
    solid: [flame],
    knock: mark,
    kw: 1.75,
    sec: (h) => h.area(flame),
  });
}

badge(look("patient"), "alert", { name: "critical-patient", tags: tags("critical-patient", "危重患者", "critical condition", "patient in danger") });
badge(look("patient"), "arrow-right", { name: "stable-patient", tags: tags("stable-patient", "患者稳定", "stable condition", "patient steady") });
badge(look("patient"), "arrow-up", { name: "patient-improving", tags: tags("patient-improving", "患者好转", "condition improving", "patient recovering") });
badge(look("patient"), "arrow-down", { name: "patient-deteriorating", tags: tags("patient-deteriorating", "患者恶化", "condition worsening", "patient declining") });
badge(look("test-tube"), "alert", { name: "critical-lab-result", tags: tags("critical-lab-result", "实验室危急值", "critical value", "panic lab value") });

{
  const pill = tfAll(look("medicine").stroke, { dx: -1.75, dy: -1.75 });
  const pillBase = base(pill, { solid: [pill[0]], knock: [pill[1]] });
  badge(pillBase, "clock", { name: "medication-due", tags: tags("medication-due", "用药到期", "dose due", "medication reminder") });
  badge(pillBase, "x", { name: "medication-missed", tags: tags("medication-missed", "漏服药物", "missed dose", "skipped medication") });
}

// Virus is shrunk toward the top-left so the badge does not eat the spikes. Allergy alert uses a
// simple flower (pollen allergen) instead of the shrunk allergy head, which turned to mush at 16px.
{
  const fc = 9.25, R = 3.6;
  const pts = [0, 1, 2, 3, 4].map((i) => [fc + R * Math.cos(((i * 72 - 90) * Math.PI) / 180), fc + R * Math.sin(((i * 72 - 90) * Math.PI) / 180)]);
  const petals = P.d(pts.map(([x, y], i) => {
    const [nx, ny] = pts[(i + 1) % 5];
    return `${i ? "" : `M${r2(x)} ${r2(y)}`}A2.35 2.35 0 1 1 ${r2(nx)} ${r2(ny)}`;
  }).join("") + "Z");
  const heart = P.circle(fc, fc, 1.5);
  const flowerBase = base([petals, heart], { solid: [petals], sep: [heart] });
  badge(flowerBase, "alert", { name: "allergy-alert", tags: tags("allergy-alert", "过敏警报", "allergy warning", "allergic reaction alert", "pollen allergy") });

  const v = tfAll(look("virus").stroke, { s: 0.85, at: [12, 12], dx: -1.75, dy: -1.75 });
  const inner = v.slice(-3); // the three dots inside the body
  const virusBase = base(v, { solid: [v[0]], knock: inner });
  badge(virusBase, "alert", { name: "infection-alert", tags: tags("infection-alert", "感染警报", "infection warning", "infectious disease alert") });
}

{
  const frame = P.rect(3, 3, 18, 18, 3);
  const head = P.circle(12, 8.75, 2.5);
  const body = P.d("M6.75 17.5c.5-2.9 2.4-4.5 5.25-4.5s4.75 1.6 5.25 4.5");
  const room = base([frame, head, body], {
    fill: (h) => h.sub(h.union(h.area(frame), h.band(frame, 2.5)), h.disc(12, 8.75, 3.25), h.band(body, 1.5)),
    sec: (h) => h.area(frame),
  });
  badge(room, "lock", { name: "isolation-required", tags: tags("isolation-required", "需要隔离", "isolation room", "quarantine required") });
}

{
  const door = P.d("M12.5 21V4.5A1.5 1.5 0 0 0 11 3H5.5A1.5 1.5 0 0 0 4 4.5V21");
  const floor = P.line(2.5, 21, 14, 21);
  const knob = P.dot(10, 12.5, 0.4);
  const arrow = [P.line(8.5, 8.5, 20.5, 8.5), P.poly([[17.75, 5.75], [20.5, 8.5], [17.75, 11.25]])];
  const exitBase = base([door, floor, knob, ...arrow], {
    fill: (h) => h.union(h.sub(h.union(h.rrect(3, 2, 10.5, 19.5, 2), h.band(floor, 2.5)), h.band(arrow[0], 4.5), h.disc(10, 12.5, 1.1)), h.band(arrow[0], 2.5), h.band(arrow[1], 2.5)),
    sec: (h) => h.rrect(4, 3, 8.5, 18, 1.5),
  });
  badge(exitBase, "check", { name: "discharge-ready", tags: tags("discharge-ready", "可出院", "ready for discharge", "patient discharge") });
}

{
  const screen = P.rect(2.5, 3, 19, 13, 2);
  const ecg = P.d("M5.5 10h3l1.5-3 2.5 6 1.5-3h4.5");
  const stand = [P.line(12, 16, 12, 19.5), P.line(8, 20.5, 16, 20.5)];
  const monitorBase = base([screen, ecg, ...stand], { solid: [screen], knock: [ecg] });
  badge(monitorBase, "alert", { name: "medical-device-alert", tags: tags("medical-device-alert", "医疗设备警报", "device alarm", "equipment alert") });
}

module.exports = { defs, aliases };
