// Set 112: Sports — Ice Hockey, Rugby, Cricket, Handball, Squash, Bowling, Billiards & Snooker,
// Darts, Archery, Shooting, Boxing, MMA (sports-icon-library §13–§24).
// Athletes share one pictogram: a round head (r 2) and simple 2px limbs.
// Synonyms and near look-alikes keep one drawing and alias the rest.
const { P, h: H, rpolyD, clipPrims, withBadge, paper } = require("../lib.cjs");

const SPORTS = ["sports"];
const defs = [];

// ---------------------------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------------------------
const bands = (h, prims, w) => h.union(prims.map((p) => h.band(p, w)));

/** Solid silhouette of one closed stroke primitive, grown to the outer edge of the stroke. */
function grow(h, p) {
  switch (p.t) {
    case "circle":
      return h.disc(p.cx, p.cy, p.r + 0.75);
    case "rect":
      return h.rrect(p.x - 0.75, p.y - 0.75, p.w + 1.5, p.h + 1.5, p.r + 0.75);
    case "dot":
      return h.disc(p.x, p.y, p.r + 1.25);
    case "poly":
      return h.union(h.area(p), h.band(p, 1.5));
    case "d":
      return h.union(h.areaD(p.d), h.band(p, 1.5));
    default:
      throw new Error(p.t);
  }
}

/**
 * Build a def from three groups of stroke primitives:
 *   solid: closed shapes, filled in the fill weight and tinted in duotone
 *   lines: open strokes, banded in the fill weight
 *   inner: details drawn on top of a solid, knocked out of the fill
 */
function mk(name, tags, { solid = [], lines = [], inner = [], sec, fill, knockW = 1.75 }) {
  const def = {
    name,
    tags,
    categories: SPORTS,
    stroke: [...solid, ...lines, ...inner],
    fill:
      fill ??
      ((h) => {
        let f = h.union([...solid.map((p) => grow(h, p)), ...lines.map((p) => h.band(p, 2.75))]);
        if (inner.length) f = h.sub(f, inner.map((p) => (p.t === "dot" ? h.disc(p.x, p.y, p.r + 0.9) : h.band(p, knockW))));
        return f;
      }),
    secondary: sec ?? ((h) => (solid.length ? h.union(solid.map((p) => h.area(p))) : bands(h, lines, 2))),
  };
  defs.push(def);
  return def;
}
/** Push an already built def (badge variants etc). */
const put = (def) => {
  const { aliases: _a, ...rest } = def;
  const full = { ...rest, categories: SPORTS };
  defs.push(full);
  return full;
};

// ---- affine transforms of stroke primitives (place one drawing inside another) ----
const M = () => new paper.Matrix();
function xfPt(m, [x, y]) {
  const q = m.transform(new paper.Point(x, y));
  return [q.x, q.y];
}
function xf(prims, m) {
  const s = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c));
  return prims.map((p) => {
    switch (p.t) {
      case "poly":
        return { ...p, pts: p.pts.map((q) => xfPt(m, q)) };
      case "circle": {
        const [cx, cy] = xfPt(m, [p.cx, p.cy]);
        return { ...p, cx, cy, r: p.r * s };
      }
      case "dot": {
        const [x, y] = xfPt(m, [p.x, p.y]);
        return { ...p, x, y };
      }
      case "rect": {
        // Only axis-preserving transforms keep a rect; otherwise turn it into a path.
        const item = new paper.Path.Rectangle({ point: [p.x, p.y], size: [p.w, p.h], radius: p.r });
        item.transform(m);
        const d = item.getPathData(null, 3);
        item.remove();
        return { t: "d", d };
      }
      case "d": {
        const item = paper.PathItem.create(p.d);
        item.transform(m);
        const d = item.getPathData(null, 3);
        item.remove();
        return { t: "d", d };
      }
      default:
        throw new Error(p.t);
    }
  });
}
const xfGroup = (g, m) => ({ solid: xf(g.solid ?? [], m), lines: xf(g.lines ?? [], m), inner: xf(g.inner ?? [], m) });
/**
 * Layered drawing: later groups sit in front. Back layers are clipped (stroke) and knocked out
 * (fill) around the front ones, leaving a clean gap.
 */
function layered(name, tags, groups, { sec } = {}) {
  const Ls = groups.map((g) => ({ solid: g.solid ?? [], lines: g.lines ?? [], inner: g.inner ?? [], knockW: g.knockW ?? 1.75 }));
  const layerFill = (h, L) => {
    let f = h.union([...L.solid.map((p) => grow(h, p)), ...L.lines.map((p) => h.band(p, 2.75))]);
    if (L.inner.length) f = h.sub(f, L.inner.map((p) => (p.t === "dot" ? h.disc(p.x, p.y, p.r + 0.9) : h.band(p, L.knockW))));
    return f;
  };
  const halo = (h, F, w) => h.union(F.flatMap((L) => [...L.solid.map((p) => h.union(h.area(p), h.band(p, w))), ...L.lines.map((p) => h.band(p, w))]));
  const stroke = [];
  Ls.forEach((L, i) => {
    const F = Ls.slice(i + 1);
    const all = [...L.solid, ...L.lines, ...L.inner];
    if (!F.length) return stroke.push(...all);
    const k = halo(H, F, 5.5);
    stroke.push(...clipPrims(all, k));
    k.remove();
  });
  const def = {
    name,
    tags,
    categories: SPORTS,
    stroke,
    fill: (h) => h.union(Ls.map((L, i) => (i < Ls.length - 1 ? h.sub(layerFill(h, L), halo(h, Ls.slice(i + 1), 4.25)) : layerFill(h, L)))),
    secondary: sec ?? ((h) => h.union(Ls.flatMap((L) => L.solid.map((p) => h.area(p))))),
  };
  defs.push(def);
  return def;
}

/** Rounded bar along a segment (bat blades, cue sticks). */
function blade([x1, y1], [x2, y2], w1, w2 = w1, r = 0.75) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy);
  const nx = -dy / L;
  const ny = dx / L;
  return P.d(
    rpolyD(
      [
        [x1 + (nx * w1) / 2, y1 + (ny * w1) / 2],
        [x2 + (nx * w2) / 2, y2 + (ny * w2) / 2],
        [x2 - (nx * w2) / 2, y2 - (ny * w2) / 2],
        [x1 - (nx * w1) / 2, y1 - (ny * w1) / 2],
      ],
      r,
    ),
  );
}
/** Arrowhead (open chevron) at `tip`, pointing along from->tip. */
function head([fx, fy], [tx, ty], len = 2.75, spread = 40) {
  const a = Math.atan2(ty - fy, tx - fx);
  const s = (spread * Math.PI) / 180;
  return P.poly([
    [tx - len * Math.cos(a - s), ty - len * Math.sin(a - s)],
    [tx, ty],
    [tx - len * Math.cos(a + s), ty - len * Math.sin(a + s)],
  ]);
}
const polar = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];

// ---- athlete pictogram ----
const HEAD_R = 2;
/** head: [x, y]; limbs: polylines. more: extra solids / lines / inner. */
function athlete(name, tags, headAt, limbs, more = {}) {
  return mk(name, tags, {
    solid: [P.circle(headAt[0], headAt[1], HEAD_R), ...(more.solid ?? [])],
    lines: [...limbs.map((l) => P.poly(l)), ...(more.lines ?? [])],
    inner: more.inner ?? [],
    sec: more.sec,
  });
}

// ---------------------------------------------------------------------------------------------
// shared objects (canonical drawings, placed with xf)
// ---------------------------------------------------------------------------------------------
// Rugby ball: a pointed oval along the diagonal, with the long seam and two panel seams.
const RUGBY = (() => {
  const g = {
    solid: [P.d("M3 12C6 5.25 18 5.25 21 12C18 18.75 6 18.75 3 12Z")],
    inner: [P.line(7.75, 12, 16.25, 12), P.d("M7.25 9.6c-.6 1.6-.6 3.2 0 4.8"), P.d("M16.75 9.6c.6 1.6.6 3.2 0 4.8")],
  };
  return xfGroup(g, M().rotate(-45, 12, 12));
})();
const rugbyAt = (cx, cy, s, deg = 0) => xfGroup(RUGBY, M().translate(cx - 12, cy - 12).rotate(deg, 12, 12).scale(s, H.pt(12, 12)));
/** Small plain rugby ball (no seams) for figures. */
const miniRugby = (cx, cy, deg = -30, len = 6, wid = 3.6) => {
  const hl = len / 2;
  const hw = wid / 2;
  const d = `M${-hl} 0C${-hl * 0.55} ${-hw * 1.35} ${hl * 0.55} ${-hw * 1.35} ${hl} 0C${hl * 0.55} ${hw * 1.35} ${-hl * 0.55} ${hw * 1.35} ${-hl} 0Z`;
  return xf([P.d(d)], M().translate(cx, cy).rotate(deg, 0, 0))[0];
};

// Hockey puck (side view).
const PUCK = {
  solid: [P.d("M3.5 9.5c0-1.93 3.8-3.5 8.5-3.5s8.5 1.57 8.5 3.5v5c0 1.93-3.8 3.5-8.5 3.5s-8.5-1.57-8.5-3.5Z")],
  inner: [P.d("M3.5 9.5c0 1.93 3.8 3.5 8.5 3.5s8.5-1.57 8.5-3.5")],
};
// Hockey stick: shaft from the top right, blade to the bottom left.
const STICK = {
  solid: [P.d(rpolyD([[11.1, 15.4], [9.4, 19.75], [3.25, 19.75], [3.25, 17.6], [8.1, 17.6]], 0.6))],
  lines: [P.line(18.75, 2.75, 10.55, 16.4)],
};

// Boxing glove, upright (cuff at the bottom, thumb on the left).
const GLOVE = {
  solid: [
    P.d("M7.5 14.5V8.25A5.25 5.25 0 0 1 12.75 3h.5a5.25 5.25 0 0 1 5.25 5.25V13a3.5 3.5 0 0 1-3.5 3.5h-5.5a2 2 0 0 1-2-2Z"),
    P.rect(8.75, 17.75, 8, 3.75, 1),
  ],
  lines: [P.d("M7.5 13a2.6 2.6 0 0 1 0-5.2")],
  inner: [P.d("M7.5 10.5h2.5a1.5 1.5 0 0 1 1.5 1.5v1")],
};

// Bowling pin.
const PIN_D =
  "M12 2.5c1.55 0 2.35 1.25 2.35 2.8 0 1.55-.95 2.35-.95 3.55 0 1.4 3.1 3.6 3.1 7.4 0 2.35-.75 3.95-1.75 4.95h-5.5c-1-1-1.75-2.6-1.75-4.95 0-3.8 3.1-6 3.1-7.4 0-1.2-.95-2-.95-3.55 0-1.55.8-2.8 2.35-2.8Z";
const PIN = { solid: [P.d(PIN_D)], inner: [P.line(10.9, 8, 13.1, 8)] };
const pinAt = (cx, cy, s, deg = 0) => xfGroup(PIN, M().translate(cx - 12, cy - 12).rotate(deg, 12, 12).scale(s, H.pt(12, 12)));

// Squash racket: closed teardrop head with a short handle.
const SQ_HEAD = "M12 2.5c3.5 0 5.75 2.7 5.75 6.3 0 3.4-2.4 6.2-4.6 8.2h-2.3c-2.2-2-4.6-4.8-4.6-8.2 0-3.6 2.25-6.3 5.75-6.3Z";
const SQ_RACKET = (() => {
  const strings = [P.line(9.5, 3, 9.5, 16), P.line(12, 2, 12, 17), P.line(14.5, 3, 14.5, 16), P.line(6, 6.5, 18, 6.5), P.line(6, 10, 18, 10), P.line(6, 13.5, 18, 13.5)];
  const inside = H.scaled(H.areaD(SQ_HEAD), 0.78, H.pt(12, 9));
  const outside = H.sub(H.rrect(0, 0, 24, 24, 0), inside);
  const g = { solid: [P.d(SQ_HEAD)], lines: [P.line(12, 17, 12, 21.5)], inner: clipPrims(strings, outside) };
  outside.remove();
  inside.remove();
  return xfGroup(g, M().rotate(35, 12, 12));
})();

// Dart, pointing to the bottom left.
const DART = xfGroup(
  {
    solid: [P.rect(6.25, 10.75, 6, 2.5, 1.25), P.d(rpolyD([[15, 12], [17.75, 8.75], [21.5, 8.75], [19.25, 12], [21.5, 15.25], [17.75, 15.25]], 0.6))],
    lines: [P.line(2.75, 12, 6.25, 12), P.line(12.25, 12, 15, 12)],
  },
  M().rotate(-45, 12, 12),
);

// Archery bow (recurve-free longbow) and arrow.
const ARROW = xfGroup(
  {
    solid: [P.d(rpolyD([[16.25, 9.25], [21, 12], [16.25, 14.75]], 0.5))],
    lines: [P.line(3, 12, 16.25, 12), P.line(2.75, 9.25, 5.25, 12), P.line(2.75, 14.75, 5.25, 12), P.line(5.5, 9.25, 8, 12), P.line(5.5, 14.75, 8, 12)],
  },
  M().rotate(-45, 12, 12),
);

// Whistle.
const WHISTLE_D = "M14 14.5a5 5 0 1 1-5-5h11.5a1 1 0 0 1 1 1V13a1 1 0 0 1-1 1H14Z";

// ---------------------------------------------------------------------------------------------
// §13 Ice Hockey
// ---------------------------------------------------------------------------------------------
mk("hockey-puck", ["hockey puck", "puck", "冰球饼", "冰球"], { ...PUCK });
const stick = mk("ice-hockey-stick", ["hockey stick", "ice hockey stick", "冰球杆", "球杆"], { ...STICK });
layered("ice-hockey", ["ice hockey", "hockey", "冰球", "冰上曲棍球"], [STICK, { solid: [P.rect(14.25, 18, 6.5, 2.75, 1.375)] }]);
{
  // Puck in flight with speed lines.
  const puck = xfGroup(PUCK, M().translate(3, 0).scale(0.62, H.pt(12, 12)));
  mk("ice-hockey-shot", ["hockey shot", "slapshot", "shoot", "射门", "击球", "大力射门"], {
    ...puck,
    lines: [P.line(2.5, 8.5, 7.5, 8.5), P.line(3.5, 12, 8.25, 12), P.line(2.5, 15.5, 7.5, 15.5)],
  });
}
mk("ice-hockey-rink", ["ice rink", "hockey rink", "冰球场", "冰场"], {
  solid: [P.rect(2.5, 5, 19, 14, 5.5)],
  inner: [P.line(12, 5, 12, 9.25), P.line(12, 14.75, 12, 19), P.circle(12, 12, 2.25), P.line(6.25, 7.5, 6.25, 16.5), P.line(17.75, 7.5, 17.75, 16.5)],
});
{
  // A goal cage seen in 3/4: the front frame, the net's back frame and the joining lines.
  mk("ice-hockey-goal", ["hockey goal", "hockey net", "冰球门", "球门"], {
    lines: [P.d("M3 20V7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5V20"), P.line(2, 20, 22, 20)],
    inner: [P.d("M6 6l2.5 4h7L18 6"), P.line(8.5, 10, 8.5, 20), P.line(15.5, 10, 15.5, 20), P.line(8.5, 15, 15.5, 15)],
    sec: (h) => h.rrect(3, 6, 18, 14, 1.5),
    fill: (h) =>
      h.union(
        bands(h, [P.d("M3 20V7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5V20"), P.line(2, 20, 22, 20)], 2.75),
        bands(h, [P.d("M6 6l2.5 4h7L18 6"), P.line(8.5, 10, 8.5, 20), P.line(15.5, 10, 15.5, 20), P.line(8.5, 15, 15.5, 15)], 2.25),
      ),
  });
}
mk("ice-hockey-helmet", ["hockey helmet", "cage helmet", "冰球头盔", "头盔"], {
  solid: [P.d("M4.5 12.5a7.5 7.5 0 0 1 15 0Z")],
  lines: [P.d("M6.5 12.5v4a4 4 0 0 0 4 4h3a4 4 0 0 0 4-4v-4")],
  inner: [],
  sec: (h) => h.areaD("M4.5 12.5a7.5 7.5 0 0 1 15 0Z"),
  fill: (h) =>
    h.union(
      grow(h, P.d("M4.5 12.5a7.5 7.5 0 0 1 15 0Z")),
      bands(h, [P.d("M6.5 12.5v4a4 4 0 0 0 4 4h3a4 4 0 0 0 4-4v-4"), P.line(10, 12.5, 10, 20.5), P.line(14, 12.5, 14, 20.5), P.line(6.5, 16.5, 17.5, 16.5)], 2.5),
    ),
});
// Cage bars belong to the stroke drawing too.
defs.at(-1).stroke.push(P.line(10, 12.5, 10, 20.5), P.line(14, 12.5, 14, 20.5), P.line(6.5, 16.5, 17.5, 16.5));
mk("ice-hockey-gloves", ["hockey gloves", "gauntlet", "冰球手套", "护手"], {
  solid: [P.d(rpolyD([[7, 3], [18, 3], [18, 13.5], [7, 13.5]], 2.5)), P.rect(7.75, 15.25, 9.5, 6, 1.25)],
  lines: [P.d("M7 6.5H5.5A1.5 1.5 0 0 0 4 8v3a1.5 1.5 0 0 0 1.5 1.5H7")],
  inner: [P.line(10.75, 3, 10.75, 8.5), P.line(14.25, 3, 14.25, 8.5)],
});
mk("ice-hockey-skates", ["ice skates", "hockey skates", "冰刀鞋", "冰鞋", "溜冰鞋"], {
  solid: [P.d("M5 3.5h4.5v6l7.5 2.5a3 3 0 0 1 2 2.85V16H5Z")],
  lines: [P.line(6.5, 16, 6.5, 19), P.line(16.5, 16, 16.5, 19), P.d("M3 19h16a2 2 0 0 0 2-2")],
  inner: [P.line(9.5, 8, 7.5, 8)],
});
{
  // Faceoff: two blades facing each other, the puck dropping between them.
  const left = P.d("M3.5 3.5l5.4 12.4a1.9 1.9 0 0 0 1.75 1.1H10.75");
  const right = P.d("M20.5 3.5l-5.4 12.4a1.9 1.9 0 0 1-1.75 1.1H13.25");
  mk("ice-hockey-faceoff", ["faceoff", "puck drop", "争球", "开球"], {
    solid: [P.rect(10, 9.75, 4, 2, 1)],
    lines: [left, right, P.line(12, 3.5, 12, 6.25)],
    sec: (h) => h.rrect(10, 9.75, 4, 2, 1),
  });
}
athlete(
  "ice-hockey-check",
  ["body check", "hockey check", "check", "身体冲撞", "阻截", "冲撞"],
  [15.5, 5],
  [
    [[14, 8], [9.5, 13]],
    [[9.5, 13], [12.5, 16.5], [12, 21]],
    [[9.5, 13], [6, 16.5], [3, 17.5]],
    [[13.5, 9], [16.5, 11.5]],
  ],
  { lines: [P.line(20.5, 3, 20.5, 21), P.line(18.5, 9.5, 17.25, 8.5), P.line(18.5, 13.25, 17, 13.75)] },
);
{
  // Goalie mask: an oval face shield with eye holes and breathing slots.
  const mask = "M12 2.75c4 0 6.5 3 6.5 7.5 0 5.5-2.75 11-6.5 11s-6.5-5.5-6.5-11c0-4.5 2.5-7.5 6.5-7.5Z";
  mk("ice-hockey-goalie", ["goalie", "goalie mask", "goaltender", "守门员", "门将", "守门员面罩"], {
    solid: [P.d(mask)],
    inner: [P.d("M8.5 10h2.25"), P.d("M13.25 10h2.25"), P.line(10.5, 14.5, 10.5, 17), P.line(13.5, 14.5, 13.5, 17)],
    knockW: 2,
  });
}
{
  // Penalty box: a bench booth behind glass, with a timer badge.
  const box = mk("ice-hockey-penalty-box", ["penalty box", "sin bin", "受罚席", "罚球区", "处罚席"], {
    solid: [P.rect(3, 4, 18, 16, 2)],
    inner: [P.line(3, 11, 21, 11), P.line(6.5, 15.5, 17.5, 15.5)],
  });
  void box;
}
{
  // Power play: a puck with a lightning bolt.
  const bolt = P.d(rpolyD([[13.5, 2.5], [8, 12], [12, 12], [10.5, 21.5], [16, 11], [12, 11]], 0.5));
  mk("ice-hockey-power-play", ["power play", "man advantage", "以多打少", "强攻", "多打少"], {
    solid: [bolt],
    lines: [P.d("M8 7.5c-3 .6-4.75 1.6-4.75 2.75v3.5c0 1.6 3.4 2.9 7.75 3.2"), P.d("M16 7.5c3 .6 4.75 1.6 4.75 2.75v3.5c0 1.6-3.4 2.9-7.75 3.2")],
  });
}

// ---------------------------------------------------------------------------------------------
// §14 Rugby
// ---------------------------------------------------------------------------------------------
const rugbyBall = mk("rugby-ball", ["rugby ball", "rugby", "oval ball", "橄榄球", "英式橄榄球"], { ...RUGBY });
mk("rugby-field", ["rugby field", "rugby pitch", "橄榄球场", "球场"], {
  solid: [P.rect(2.5, 5, 19, 14, 1.5)],
  inner: [P.line(12, 5, 12, 19), P.line(6, 5, 6, 19), P.line(18, 5, 18, 19)],
  lines: [],
});
const GOALPOST = [P.line(7, 2.5, 7, 21.5), P.line(17, 2.5, 17, 21.5), P.line(7, 13, 17, 13)];
mk("rugby-goalpost", ["goalpost", "rugby posts", "h posts", "橄榄球门柱", "门柱"], {
  lines: GOALPOST,
  sec: (h) => h.rrect(7, 2.5, 10, 10.5, 0),
});
{
  // Conversion: the ball sails between the uprights, above the crossbar.
  const posts = [P.line(5, 3, 5, 21.5), P.line(19, 3, 19, 21.5), P.line(5, 15, 19, 15)];
  mk("rugby-conversion", ["conversion", "conversion kick", "drop goal", "附加踢", "定位踢", "踢球得分"], {
    solid: [miniRugby(12, 7.5, -35, 6.5, 4)],
    lines: [...posts, P.line(12, 18.5, 12, 21.5)],
    sec: (h) => h.areaD(miniRugby(12, 7.5, -35, 6.5, 4).d),
  });
}
athlete(
  "rugby-player",
  ["rugby player", "ball carrier", "橄榄球运动员", "持球跑"],
  [12, 4.25],
  [
    [[11.5, 7.75], [10, 13.5]],
    [[10, 13.5], [13.5, 16.5], [12.5, 21]],
    [[10, 13.5], [7.5, 17], [4.5, 18.25]],
    [[11.25, 8.75], [8.25, 10.75], [6.5, 9]],
    [[11.25, 8.75], [13.5, 12]],
  ],
  { solid: [miniRugby(16.75, 11, -35)] },
);
athlete(
  "rugby-kick",
  ["rugby kick", "punt", "kick", "踢球", "橄榄球踢球"],
  [8.5, 4.25],
  [
    [[9, 7.75], [9.5, 13.5]],
    [[9.5, 13.5], [8.5, 21]],
    [[9.5, 13.5], [13.5, 16.5], [16.75, 15.25]],
    [[9.1, 8.75], [5.5, 11.5]],
    [[9.1, 8.75], [12.75, 10.5]],
  ],
  { solid: [miniRugby(18.25, 9.5, -45, 5.5, 3.4)] },
);
athlete(
  "rugby-try",
  ["try", "score a try", "touch down", "达阵", "触地得分"],
  [16.5, 8.25],
  [
    [[14.25, 10.25], [8.75, 13]],
    [[8.75, 13], [3.5, 12.25]],
    [[8.75, 13], [4.75, 16.25]],
    [[14.25, 10.5], [17, 14], [16.5, 15.75]],
  ],
  { solid: [miniRugby(18.25, 17.75, 0, 6, 3.4)], lines: [P.line(2.5, 21, 21.5, 21)] },
);
athlete(
  "rugby-tackle",
  ["tackle", "rugby tackle", "擒抱", "扑搂", "抱摔"],
  [15, 3.75],
  [
    [[14.75, 7.25], [14.25, 12.5]],
    [[14.25, 12.5], [16.75, 16.25], [16.5, 21]],
    [[14.25, 12.5], [12.5, 16.5], [13.25, 21]],
    [[14.75, 8.25], [17.5, 10.25]],
    // tackler: diving in from the left, arms around the legs
    [[8, 16.25], [3, 18]],
    [[8, 16.25], [3.5, 14]],
  ],
  {
    solid: [P.circle(9.25, 13, 1.85), miniRugby(19.25, 8.5, -30, 5, 3.2)],
    lines: [P.poly([[8.25, 16], [12, 15.25], [16, 15.25]])],
  },
);
athlete(
  "rugby-scrum",
  ["scrum", "ruck", "scrummage", "争球", "司克兰", "拉克"],
  [9.25, 9.5],
  [
    [[7, 10], [3.25, 10.25]],
    [[3.25, 10.25], [4.5, 15], [3, 20]],
    [[7, 10.5], [8.5, 14.5]],
    [[17, 10], [20.75, 10.25]],
    [[20.75, 10.25], [19.5, 15], [21, 20]],
    [[17, 10.5], [15.5, 14.5]],
  ],
  { solid: [P.circle(14.75, 9.5, 2), miniRugby(12, 18.75, 0, 5.5, 3.2)] },
);
athlete(
  "rugby-maul",
  ["maul", "rugby maul", "冒尔", "抱球推进"],
  [6.75, 6.5],
  [
    [[7, 10], [7.25, 15]],
    [[7.25, 15], [4.75, 21]],
    [[7.25, 15], [9.25, 21]],
    [[7.5, 10.75], [10.75, 9]],
    [[17, 10], [16.75, 15]],
    [[16.75, 15], [19.25, 21]],
    [[16.75, 15], [14.75, 21]],
    [[16.5, 10.75], [13.25, 9]],
  ],
  { solid: [P.circle(17.25, 6.5, 2), miniRugby(12, 4.25, 0, 5.5, 3.2)] },
);
athlete(
  "rugby-lineout",
  ["lineout", "line out", "throw in", "边线球", "列队争球"],
  [12, 9],
  [
    [[12, 12.25], [12, 16.75]],
    [[12, 16.75], [10.5, 21]],
    [[12, 16.75], [13.5, 21]],
    [[11.25, 12.25], [8.75, 9.5], [9.5, 6.25]],
    [[12.75, 12.25], [15.25, 9.5], [14.5, 6.25]],
  ],
  { solid: [miniRugby(12, 3.25, 0, 5.5, 3.2)], lines: [P.line(3.5, 14, 6, 14), P.line(18, 14, 20.5, 14)] },
);
{
  // Rugby pass: a ball tossed backwards along an arc.
  const ball = rugbyAt(16.5, 16.5, 0.48);
  const arc = P.d("M13 13.5C11 8 7 5.5 3.5 5.5");
  mk("rugby-pass", ["rugby pass", "lateral pass", "传球", "橄榄球传球"], {
    solid: ball.solid,
    inner: [],
    lines: [arc, head([5.5, 5.4], [3.5, 5.5])],
  });
}
mk("rugby-referee", ["referee", "whistle", "rugby referee", "裁判", "哨子", "橄榄球裁判"], {
  solid: [P.d(WHISTLE_D)],
  inner: [P.circle(9, 14.5, 1.5)],
  lines: [P.line(14.5, 6, 14.5, 9.5)],
  knockW: 1.5,
});

// ---------------------------------------------------------------------------------------------
// §15 Cricket
// ---------------------------------------------------------------------------------------------
const CRICKET_BALL = { solid: [P.circle(12, 12, 8.5)], inner: [P.line(7.4, 5.2, 18.8, 16.6), P.line(5.2, 7.4, 16.6, 18.8)] };
mk("cricket-ball", ["cricket ball", "leather ball", "板球", "板球球"], { ...CRICKET_BALL, knockW: 1.5 });
const BAT = xfGroup(
  {
    solid: [P.d(rpolyD([[10.5, 8], [13.5, 8], [14.5, 9.5], [14.5, 20.25], [13.5, 21.25], [10.5, 21.25], [9.5, 20.25], [9.5, 9.5]], 0.75))],
    lines: [P.line(12, 2.75, 12, 8)],
  },
  M().rotate(45, 12, 12),
);
const bat = mk("cricket-bat", ["cricket bat", "bat", "板球拍", "球板"], { ...BAT });
layered("cricket", ["cricket", "bat and ball", "板球", "板球运动"], [xfGroup(BAT, M().translate(-1.5, -1.5).scale(0.95, H.pt(12, 12))), { solid: [P.circle(17.5, 17.5, 3)] }]);
mk("cricket-wicket", ["wicket", "stumps", "bails", "三柱门", "球门柱", "横木"], {
  lines: [P.line(8, 7, 8, 21.5), P.line(12, 7, 12, 21.5), P.line(16, 7, 16, 21.5), P.line(7.75, 3.75, 10.75, 3.75), P.line(13.25, 3.75, 16.25, 3.75)],
  sec: (h) => h.rrect(8, 7, 8, 14.5, 0),
});
mk("cricket-out", ["out", "bowled", "wicket down", "出局", "击倒三柱门"], {
  lines: [
    P.line(7.5, 10, 7.5, 21.5),
    P.line(12, 21.5, 13.5, 10),
    P.line(16.5, 10, 16.5, 21.5),
    P.line(5, 6.5, 7.75, 4.25),
    P.line(16.25, 4.25, 19, 6.5),
    P.line(11.25, 2.75, 10.75, 5.25),
  ],
  sec: (h) => h.areaD("M7.5 10H16.5V21.5H7.5Z"),
});
mk("cricket-pitch", ["cricket pitch", "pitch", "wicket strip", "板球场", "投球区"], {
  solid: [P.rect(7, 2.5, 10, 19, 1)],
  inner: [P.line(7, 7, 17, 7), P.line(7, 17, 17, 17), P.line(10, 4.5, 14, 4.5), P.line(10, 19.5, 14, 19.5)],
  knockW: 1.5,
});
athlete(
  "cricket-batsman",
  ["batsman", "batter", "batting", "击球手", "击球员", "击球"],
  [9, 4.5],
  [
    [[9.5, 8], [10.25, 14]],
    [[10.25, 14], [7.75, 21]],
    [[10.25, 14], [13, 21]],
    [[9.6, 9], [13.25, 11.25]],
  ],
  { solid: [blade([14.25, 13], [18.5, 20.75], 3, 3.25, 0.75)], lines: [P.line(13.25, 11.25, 14.25, 13)] },
);
athlete(
  "cricket-bowler",
  ["bowler", "bowling", "bowl", "投球手", "投手", "投球"],
  [10.5, 5.5],
  [
    [[10.75, 9], [10.25, 14.5]],
    [[10.25, 14.5], [13.75, 17.5], [13.75, 21.5]],
    [[10.25, 14.5], [7, 17.75], [4.5, 17.25]],
    [[11, 9.75], [14.5, 6.5], [15.25, 3.5]],
    [[10.5, 9.75], [6.75, 8.75], [5.25, 6.25]],
  ],
  { solid: [P.circle(18.5, 3.75, 1.6)] },
);
athlete(
  "cricket-wicketkeeper",
  ["wicketkeeper", "keeper", "wicket keeper", "守门员", "捕手", "三柱门守卫"],
  [12, 6.5],
  [
    [[12, 10], [12, 14]],
    [[12, 14], [8, 15.75], [8.5, 20.5]],
    [[12, 14], [16, 15.75], [15.5, 20.5]],
    [[11.25, 10.75], [7.75, 12.75]],
    [[12.75, 10.75], [16.25, 12.75]],
  ],
  { solid: [P.circle(5.75, 13.25, 1.9), P.circle(18.25, 13.25, 1.9)] },
);
athlete(
  "cricket-fielder",
  ["fielder", "fielding", "外场手", "守场员"],
  [7.5, 6.5],
  [
    [[8.25, 9.75], [10, 14.75]],
    [[10, 14.75], [13.25, 17.5], [12.75, 21.5]],
    [[10, 14.75], [7, 18], [4, 19.25]],
    [[8.75, 10.75], [12.75, 9], [15.75, 7.25]],
    [[8.5, 11], [5, 13]],
  ],
  { solid: [P.circle(18.5, 4.75, 1.75)] },
);
mk("cricket-catch", ["catch", "caught", "接球", "接杀"], {
  solid: [P.d("M4.5 11h15v2.75a7.5 7.5 0 0 1-15 0Z"), P.circle(12, 5.25, 2.75)],
  inner: [P.line(12, 13.5, 12, 21.25), P.line(8, 11, 8, 13.5), P.line(16, 11, 16, 13.5)],
  sec: (h) => h.disc(12, 5.25, 2.75),
});
mk("cricket-six", ["six", "six runs", "maximum", "六分", "六分球"], {
  solid: [P.circle(18, 6, 2.5)],
  lines: [P.circle(9, 16, 4.5), P.d("M13.5 4.5C8.5 5 4.5 9 4.5 16")],
  sec: (h) => h.disc(9, 16, 4.5),
});
mk("cricket-four", ["four", "four runs", "boundary", "四分", "四分球", "边界球"], {
  solid: [P.circle(18.25, 18.25, 2.5)],
  lines: [P.poly([[11, 20.5], [11, 3.5], [3.5, 15.5], [14.5, 15.5]]), P.line(15.5, 21.5, 21.5, 21.5)],
  sec: (h) => h.areaD("M11 5.5L5.25 14.75H11Z"),
});
athlete(
  "cricket-run",
  ["run", "running between wickets", "跑分", "得分跑"],
  [12, 4.25],
  [
    [[11.5, 7.75], [10, 13.5]],
    [[10, 13.5], [13.5, 16.5], [12.5, 21]],
    [[10, 13.5], [7.5, 17], [4.5, 18.25]],
    [[11.25, 8.75], [8.25, 10.75], [6.5, 9]],
    [[11.25, 8.75], [14.5, 11.5]],
  ],
  { solid: [blade([15.75, 12.5], [20.75, 16], 2.5, 2.75, 0.6)] },
);
put(withBadge(bat, "clock", { name: "cricket-innings", tags: ["innings", "turn at bat", "局", "击球局"] }));
athlete(
  "cricket-umpire",
  ["umpire", "cricket umpire", "out signal", "板球裁判", "裁判"],
  [11, 7.25],
  [
    [[11, 10.5], [11, 15.5]],
    [[11, 15.5], [9, 21.5]],
    [[11, 15.5], [13, 21.5]],
    [[12, 11], [16, 8.5], [16.5, 3]],
    [[10, 11], [7.5, 15]],
  ],
  { lines: [P.line(7.5, 4.5, 14.5, 4.5), P.d("M9 4.5c0-1.5.9-2.25 2-2.25s2 .75 2 2.25")] },
);
{
  const shell = "M4.5 16.5V12a7.5 7.5 0 0 1 14.7-2.1l2.3 1.6H12v5Z";
  mk("cricket-helmet", ["cricket helmet", "helmet", "batting helmet", "板球头盔", "头盔"], {
    solid: [P.d(shell)],
    lines: [P.line(12, 14.25, 18.5, 14.25), P.d("M12 18h5.5a1.5 1.5 0 0 0 1.5-1.4l.4-5.1")],
    inner: [P.circle(8, 13, 1)],
    knockW: 1.5,
  });
}
mk("cricket-pads", ["batting pads", "leg guards", "pads", "护腿", "护垫", "板球护腿"], {
  solid: [P.rect(7, 2.75, 10, 18.75, 3)],
  inner: [P.line(7, 7, 17, 7), P.line(10.33, 9.5, 10.33, 18.5), P.line(13.67, 9.5, 13.67, 18.5)],
  knockW: 1.5,
});

// ---------------------------------------------------------------------------------------------
// §16 Handball
// ---------------------------------------------------------------------------------------------
const HANDBALL = {
  solid: [P.circle(12, 12, 8.5)],
  inner: [P.d("M12 3.5c-3 3-3 14 0 17"), P.d("M12 3.5c3 3 3 14 0 17"), P.d("M3.5 12c2.5 1.25 5 1.6 5.6 1.6"), P.d("M20.5 12c-2.5 1.25-5 1.6-5.6 1.6")],
};
mk("handball-ball", ["handball", "handball ball", "手球"], { ...HANDBALL, knockW: 1.5 });
{
  const frame = P.d("M3 20V6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5V20");
  const net = [P.line(8, 5, 8, 20), P.line(12, 5, 12, 20), P.line(16, 5, 16, 20), P.line(3, 10, 21, 10), P.line(3, 15, 21, 15)];
  const ball = P.circle(15.5, 16.25, 3.25);
  const knock = H.disc(15.5, 16.25, 4.75);
  const netC = clipPrims(net, knock);
  knock.remove();
  mk("handball-goal", ["handball goal", "goal", "手球门", "球门"], {
    solid: [ball],
    lines: [frame, P.line(2, 20, 22, 20)],
    inner: [],
    sec: (h) => h.rrect(3, 5, 18, 15, 1.5),
    fill: (h) =>
      h.union(bands(h, [frame, P.line(2, 20, 22, 20)], 2.75), h.sub(bands(h, net, 1.75), h.disc(15.5, 16.25, 5)), h.disc(15.5, 16.25, 4)),
  });
  defs.at(-1).stroke.push(...netC);
}
mk("handball-court", ["handball court", "court", "手球场", "球场"], {
  solid: [P.rect(2.5, 5, 19, 14, 1.5)],
  inner: [P.line(12, 5, 12, 19), P.d("M2.5 7.5a4.5 4.5 0 0 1 0 9"), P.d("M21.5 7.5a4.5 4.5 0 0 0 0 9")],
});
athlete(
  "handball-jump-shot",
  ["jump shot", "handball throw", "throw", "跳起射门", "投掷", "射门"],
  [12.5, 4.5],
  [
    [[12, 8], [11, 13.25]],
    [[11, 13.25], [14.75, 14.75], [13.5, 18.5]],
    [[11, 13.25], [8.75, 16.75], [9.25, 20.5]],
    [[12.5, 8.75], [15.75, 7.25], [16.25, 5.5]],
    [[11.75, 8.75], [8.25, 9.75], [6.75, 8.25]],
  ],
  { solid: [P.circle(17.75, 3, 1.75)] },
);
athlete(
  "handball-player",
  ["handball player", "dribble", "手球运动员", "运球"],
  [9.5, 4.5],
  [
    [[10, 8], [10.5, 14]],
    [[10.5, 14], [8, 21]],
    [[10.5, 14], [13.25, 17.25], [13, 21]],
    [[10.1, 9], [14, 12]],
    [[9.9, 9], [6.5, 12]],
  ],
  { solid: [P.circle(17.5, 16, 2)] },
);
{
  const ball = xfGroup(HANDBALL, M().translate(-5.5, 4.5).scale(0.42, H.pt(12, 12)));
  mk("handball-pass", ["handball pass", "pass", "传球", "手球传球"], {
    ...ball,
    lines: [P.d("M9.75 13.75C11.5 9 15.5 6 20.5 5.75"), head([18.25, 5.6], [20.5, 5.75])],
    knockW: 1.25,
  });
}
athlete(
  "handball-goalkeeper",
  ["goalkeeper", "save", "handball goalkeeper", "守门员", "扑救", "门将"],
  [12, 4.5],
  [
    [[12, 8], [12, 14]],
    [[12, 14], [6.5, 20.5]],
    [[12, 14], [17.5, 20.5]],
    [[11.25, 9], [4.5, 6]],
    [[12.75, 9], [19.5, 6]],
  ],
);

// ---------------------------------------------------------------------------------------------
// §17 Squash
// ---------------------------------------------------------------------------------------------
mk("squash-racket", ["squash racket", "racquet", "壁球拍", "球拍"], { ...SQ_RACKET, knockW: 1.25 });
mk("squash-ball", ["squash ball", "壁球", "小球"], {
  solid: [P.circle(12, 12, 7.5)],
  inner: [P.dot(10, 9.25, 0.35), P.dot(14, 9.25, 0.35)],
});
mk("squash-court", ["squash court", "court", "壁球场", "球场"], {
  solid: [P.rect(5, 2.5, 14, 19, 1)],
  inner: [P.line(5, 12, 19, 12), P.line(12, 12, 12, 21.5), P.poly([[8.75, 12], [8.75, 15.75], [5, 15.75]]), P.poly([[15.25, 12], [15.25, 15.75], [19, 15.75]])],
  knockW: 1.5,
});
mk("squash-wall", ["front wall", "squash wall", "前墙", "壁球墙"], {
  solid: [P.rect(5, 3.5, 14, 13.5, 1)],
  inner: [P.line(5, 8.5, 19, 8.5), P.line(5, 13.5, 19, 13.5)],
  lines: [P.line(5, 17, 2.5, 21), P.line(19, 17, 21.5, 21)],
  knockW: 1.5,
});
{
  const racket = xfGroup(SQ_RACKET, M().translate(-3, 3).scale(0.72, H.pt(12, 12)));
  mk("squash-serve", ["serve", "squash serve", "发球", "壁球发球"], {
    solid: [...racket.solid, P.circle(17.5, 5.5, 2)],
    lines: [...racket.lines, P.line(15.5, 9.5, 17, 8.25)],
    inner: racket.inner,
    knockW: 1,
    sec: (h) => h.disc(17.5, 5.5, 2),
  });
}
mk("squash-shot", ["squash shot", "rebound", "boast", "击球", "反弹球"], {
  solid: [P.circle(5, 6, 2)],
  lines: [P.line(21, 3, 21, 21), P.poly([[7.25, 7], [18.75, 12], [8, 18.5]]), head([10.2, 17.2], [8, 18.5])],
  sec: (h) => h.disc(5, 6, 2),
});

// ---------------------------------------------------------------------------------------------
// §18 Bowling
// ---------------------------------------------------------------------------------------------
const BOWL_BALL = { solid: [P.circle(12, 12, 8.5)], inner: [P.dot(9.75, 8.75, 0.4), P.dot(13.75, 8.25, 0.4), P.dot(12.75, 12.75, 0.4)] };
mk("bowling-ball", ["bowling ball", "保龄球"], { ...BOWL_BALL });
mk("bowling-pin", ["bowling pin", "skittle", "保龄球瓶", "球瓶"], { ...PIN, knockW: 1.5 });
layered("bowling-pins", ["bowling pins", "pin set", "保龄球瓶", "球瓶组"], [pinAt(6.75, 11, 0.78), pinAt(17.25, 11, 0.78), pinAt(12, 12.5, 0.9)],
);
layered("bowling", ["bowling", "ten pin", "保龄球", "保龄球运动"], [pinAt(8.5, 11.75, 0.95), xfGroup(BOWL_BALL, M().translate(4.75, 5).scale(0.52, H.pt(12, 12)))],
);
mk("bowling-lane", ["bowling lane", "alley", "球道", "保龄球道"], {
  solid: [P.d(rpolyD([[9, 2.5], [15, 2.5], [20.5, 21.5], [3.5, 21.5]], 1))],
  inner: [
    P.dot(10.5, 5.25, 0.3),
    P.dot(13.5, 5.25, 0.3),
    P.dot(12, 7.5, 0.3),
    P.poly([[8.75, 17.25], [9.75, 15.5], [10.75, 17.25]]),
    P.poly([[13.25, 17.25], [14.25, 15.5], [15.25, 17.25]]),
  ],
  knockW: 1.5,
});
layered("bowling-strike", ["strike", "bowling strike", "全中", "一击全倒"], [
    pinAt(15.5, 9.25, 0.62, 28),
    pinAt(18.25, 13.5, 0.52, 60),
    xfGroup(BOWL_BALL, M().translate(-5, 4.5).scale(0.5, H.pt(12, 12))),
  ],
);
mk("bowling-spare", ["spare", "bowling spare", "补中", "补全中"], {
  solid: [P.rect(3, 3, 18, 18, 2.5)],
  inner: [P.poly([[13, 3], [13, 11], [21, 11]]), P.line(15, 9.25, 19, 4.75)],
  knockW: 1.5,
});
mk("bowling-score", ["bowling score", "scorecard", "frames", "保龄球计分", "计分表"], {
  solid: [P.rect(2.5, 6, 19, 12, 1.5)],
  inner: [P.line(8.83, 6, 8.83, 18), P.line(15.17, 6, 15.17, 18), P.poly([[5.66, 6], [5.66, 9.5], [8.83, 9.5]]), P.poly([[12, 6], [12, 9.5], [15.17, 9.5]]), P.poly([[18.33, 6], [18.33, 9.5], [21.5, 9.5]])],
  knockW: 1.25,
});
mk("bowling-gutter", ["gutter", "gutter ball", "边沟", "洗沟球"], {
  solid: [P.rect(4, 2.5, 16, 19, 1.5)],
  inner: [P.line(8, 2.5, 8, 21.5), P.line(16, 2.5, 16, 21.5), P.circle(6, 15.5, 0.5), P.dot(10.5, 5.25, 0.25), P.dot(13.5, 5.25, 0.25)],
  knockW: 1.5,
});
mk("bowling-shoes", ["bowling shoes", "shoe", "保龄球鞋", "球鞋"], {
  solid: [P.d("M3 17V9.5A1.5 1.5 0 0 1 4.5 8h4l1.5 2.5h3l6.4 3c1.5.7 2.6 2 2.6 3.5v.5a1.5 1.5 0 0 1-1.5 1.5h-16A1.5 1.5 0 0 1 3 17.5Z")],
  inner: [P.d("M8.5 8l1.25 4.5h4"), P.line(3, 16, 21, 16)],
  knockW: 1.5,
});

// ---------------------------------------------------------------------------------------------
// §19 Billiards & Snooker
// ---------------------------------------------------------------------------------------------
mk("pool-ball", ["pool ball", "eight ball", "stripe ball", "台球", "花球", "桌球"], {
  solid: [P.circle(12, 12, 8.5)],
  inner: [P.line(4.25, 8.5, 19.75, 8.5), P.line(4.25, 15.5, 19.75, 15.5), P.circle(12, 12, 1.6)],
  knockW: 1.5,
});
mk("cue-ball", ["cue ball", "white ball", "snooker ball", "母球", "白球", "斯诺克球"], {
  solid: [P.circle(12, 12, 8.5)],
  inner: [P.d("M7.5 10.5a4.75 4.75 0 0 1 3-3.25")],
  knockW: 1.5,
});
const CUE = { solid: [blade([3.25, 20.75], [20.5, 3.5], 1.5, 3.25, 0.6)], inner: [P.line(16.25, 7.75, 18.25, 9.75)] };
mk("billiards-cue", ["cue", "cue stick", "pool cue", "snooker cue", "球杆", "台球杆"], { ...CUE, knockW: 1 });
mk("billiards", ["billiards", "pool", "snooker", "台球", "桌球", "斯诺克"], {
  solid: [P.circle(16, 8, 3), P.circle(18.25, 16.25, 2.75)],
  lines: [P.line(3, 21, 11.75, 12.25)],
});
const TABLE = { solid: [P.rect(2.5, 5.5, 19, 13, 2)], inner: [P.dot(5, 8, 0.45), P.dot(12, 7.75, 0.45), P.dot(19, 8, 0.45), P.dot(5, 16, 0.45), P.dot(12, 16.25, 0.45), P.dot(19, 16, 0.45)] };
mk("billiards-table", ["pool table", "billiards table", "台球桌", "球台"], { ...TABLE });
mk("snooker-table", ["snooker table", "baulk", "斯诺克球台", "球台"], {
  solid: TABLE.solid,
  inner: [...TABLE.inner, P.line(8, 5.5, 8, 18.5), P.d("M8 9.75a2.25 2.25 0 0 0 0 4.5")],
  knockW: 1.5,
});
mk("billiards-rack", ["rack", "triangle", "pool rack", "三角框", "置球架"], {
  solid: [P.d(rpolyD([[12, 2.5], [21.5, 19.5], [2.5, 19.5]], 2))],
  inner: [P.dot(12, 10.25, 0.6), P.dot(9.4, 15, 0.6), P.dot(14.6, 15, 0.6)],
  sec: (h) => h.areaD(rpolyD([[12, 2.5], [21.5, 19.5], [2.5, 19.5]], 2)),
});
mk("billiards-pocket", ["pocket", "corner pocket", "球袋", "袋口", "角袋"], {
  solid: [P.circle(6.5, 6.5, 3), P.circle(16, 16, 2.75)],
  lines: [P.line(11.5, 3.5, 21, 3.5), P.line(3.5, 11.5, 3.5, 21), P.line(13.75, 13.75, 10.75, 10.75), head([12.5, 12.5], [10.75, 10.75], 2.5)],
  sec: (h) => h.disc(6.5, 6.5, 3),
});
mk("break-shot", ["break", "break shot", "开球", "冲球"], {
  solid: [P.circle(5, 12, 2.5), P.circle(15, 12, 2), P.circle(19, 8.25, 2), P.circle(19, 15.75, 2)],
  lines: [P.line(8.5, 12, 11.5, 12), P.line(13.25, 6.75, 14.5, 8), P.line(13.25, 17.25, 14.5, 16)],
});
mk("bank-shot", ["bank shot", "cushion shot", "rebound", "翻袋", "吃库球"], {
  solid: [P.circle(4.75, 18.25, 2.25)],
  lines: [P.line(2.5, 3.5, 21.5, 3.5), P.poly([[6.5, 15.75], [12, 7], [18.5, 17.5]]), head([17.25, 15.5], [18.5, 17.5])],
  sec: (h) => h.disc(4.75, 18.25, 2.25),
});

// ---------------------------------------------------------------------------------------------
// §20 Darts
// ---------------------------------------------------------------------------------------------
mk("dart", ["dart", "飞镖", "镖"], { ...DART });
const BOARD_RADIALS = Array.from({ length: 8 }, (_, i) => P.line(...polar(12, 12, 2.75, i * 45 + 22.5), ...polar(12, 12, 9.25, i * 45 + 22.5)));
const dartboard = mk("dartboard", ["dartboard", "dart board", "飞镖盘", "镖盘"], {
  solid: [P.circle(12, 12, 9.25)],
  inner: [P.circle(12, 12, 5.75), P.dot(12, 12, 0.5), ...BOARD_RADIALS],
  knockW: 1.25,
});
{
  const d = xfGroup(DART, M().translate(5, -5).scale(0.62, H.pt(12, 12)));
  const board = { solid: [P.circle(10.5, 13.5, 8)], inner: [P.circle(10.5, 13.5, 4)] };
  layered("darts", ["darts", "dart game", "飞镖", "掷飞镖"], [board, { ...d, solid: d.solid, lines: [...d.lines, P.line(10.5, 13.5, 12.5, 11.5)] }]);
}
{
  const d = xfGroup(DART, M().translate(-2.5, 2.5).scale(0.8, H.pt(12, 12)));
  mk("darts-throw", ["dart throw", "throw", "掷镖", "投掷"], {
    ...d,
    lines: [...d.lines, P.line(14.5, 3, 18, 3), P.line(21, 6, 21, 9.5), P.line(18.5, 4.75, 19.25, 4)],
  });
}
put(withBadge(dartboard, "plus", { name: "darts-score", tags: ["darts score", "score", "飞镖计分", "得分"] }));
{
  /** Board with one ring segment outlined (r1..r2, a1..a2 degrees). */
  const segment = (r1, r2, a1, a2) => {
    const [x1, y1] = polar(12, 12, r2, a1);
    const [x2, y2] = polar(12, 12, r2, a2);
    const [x3, y3] = polar(12, 12, r1, a2);
    const [x4, y4] = polar(12, 12, r1, a1);
    return `M${x1} ${y1}A${r2} ${r2} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 0 0 ${x4} ${y4}Z`;
  };
  const triple = segment(3.75, 6.75, -115, -65);
  mk("triple-ring", ["triple ring", "treble", "三倍区", "三倍环"], {
    solid: [P.circle(12, 12, 9.25)],
    inner: [P.d(triple), P.dot(12, 12, 0.5)],
    knockW: 1.5,
    fill: (h) => h.union(h.sub(h.disc(12, 12, 10), h.areaD(triple), h.band(P.d(triple), 1.5), h.disc(12, 12, 1.5)), h.areaD(triple)),
    sec: (h) => h.areaD(triple),
  });
  const dbl = segment(6, 9.25, -115, -65);
  mk("double-ring", ["double ring", "double", "双倍区", "双倍环"], {
    solid: [P.circle(12, 12, 9.25)],
    inner: [P.d(dbl), P.dot(12, 12, 0.5)],
    knockW: 1.5,
    fill: (h) => h.union(h.sub(h.disc(12, 12, 10), h.areaD(dbl), h.band(P.d(dbl), 1.5), h.disc(12, 12, 1.5)), h.areaD(h.scaled ? dbl : dbl)),
    sec: (h) => h.areaD(dbl),
  });
}

// ---------------------------------------------------------------------------------------------
// §21 Archery
// ---------------------------------------------------------------------------------------------
mk("arrow", ["arrow", "archery arrow", "箭", "箭矢"], { ...ARROW });
{
  const limb = P.d("M8 2.5c6 2.5 8.5 6 8.5 9.5S14 19 8 21.5");
  mk("bow", ["bow", "longbow", "弓", "长弓"], {
    lines: [limb, P.line(8, 2.5, 8, 21.5)],
    sec: (h) => h.areaD("M8 2.5c6 2.5 8.5 6 8.5 9.5S14 19 8 21.5Z"),
  });
  const pulled = P.poly([[8, 2.5], [4, 12], [8, 21.5]]);
  mk("archery", ["archery", "bow and arrow", "射箭", "弓箭"], {
    solid: [P.d(rpolyD([[18, 9.5], [21.5, 12], [18, 14.5]], 0.5))],
    lines: [limb, pulled, P.line(4, 12, 18, 12)],
    sec: (h) => h.areaD("M8 2.5c6 2.5 8.5 6 8.5 9.5S14 19 8 21.5L4 12Z"),
  });
  const recurve = P.d("M5.5 3.5c1.75-.5 3 0 3.75 1.25C11 7.5 14.5 8.25 14.5 12s-3.5 4.5-5.25 7.25C8.5 20.5 7.25 21 5.5 20.5");
  mk("recurve-bow", ["recurve bow", "olympic bow", "反曲弓", "弓"], {
    lines: [recurve, P.line(7.5, 4.25, 7.5, 19.75), P.line(14.5, 10, 14.5, 14)],
    solid: [P.rect(13.75, 9.75, 2.5, 4.5, 1)],
    sec: (h) => h.areaD("M7.5 4.25C11 7.5 14.5 8.25 14.5 12s-3.5 4.5-7 7.75Z"),
  });
  mk("compound-bow", ["compound bow", "cam bow", "复合弓", "滑轮弓"], {
    solid: [P.circle(9, 4.75, 2), P.circle(9, 19.25, 2), P.rect(14.25, 8.5, 3, 7, 1.25)],
    lines: [P.line(10.75, 5.75, 14.75, 9), P.line(10.75, 18.25, 14.75, 15), P.line(7, 4.75, 7, 19.25), P.line(10.25, 6.5, 10.25, 17.5)],
    sec: (h) => h.rrect(7, 4.75, 8, 14.5, 0),
  });
}
{
  // Quiver: a tube with three fletched arrows fanning out.
  const tops = [[7.5, 3.75], [12, 2.75], [16.5, 3.75]];
  const bases = [[10, 9.5], [12, 9.5], [14, 9.5]];
  const arrows = tops.flatMap((t, i) => {
    const b = bases[i];
    const a = Math.atan2(t[1] - b[1], t[0] - b[0]);
    const f = (deg) => [t[0] + 2 * Math.cos(a + Math.PI + (deg * Math.PI) / 180), t[1] + 2 * Math.sin(a + Math.PI + (deg * Math.PI) / 180)];
    return [P.line(...b, ...t), P.poly([f(-35), t, f(35)])];
  });
  mk("quiver", ["quiver", "arrow case", "箭筒", "箭袋"], {
    solid: [P.d(rpolyD([[7.5, 9.5], [16.5, 9.5], [15.5, 21.5], [8.5, 21.5]], 1.5))],
    lines: arrows,
    inner: [P.line(8, 13, 16, 13)],
    knockW: 1.5,
  });
}
mk("archery-target", ["archery target", "target stand", "range", "射箭靶", "靶", "箭靶"], {
  solid: [P.circle(12, 9.5, 7)],
  inner: [P.circle(12, 9.5, 3.25), P.dot(12, 9.5, 0.4)],
  lines: [P.line(8, 15.5, 5.25, 21.5), P.line(16, 15.5, 18.75, 21.5)],
  knockW: 1.5,
});

// ---------------------------------------------------------------------------------------------
// §22 Shooting Sports
// ---------------------------------------------------------------------------------------------
const shootTarget = mk("shooting-target", ["shooting target", "target card", "shooting", "射击靶", "靶纸", "射击"], {
  solid: [P.rect(4, 2.5, 16, 19, 2)],
  inner: [P.circle(12, 12, 4.75), P.dot(12, 12, 0.5), P.line(12, 4.75, 12, 6.25), P.line(12, 17.75, 12, 19.25)],
  knockW: 1.5,
});
put(withBadge(shootTarget, "plus", { name: "shooting-score", tags: ["shooting score", "score", "射击成绩", "得分"] }));
mk("clay-target", ["clay target", "clay pigeon", "skeet", "trap", "飞碟", "泥鸽", "飞碟射击"], {
  solid: [P.d("M7 12.75c0-2.2 2.9-4 6.5-4s6.5 1.8 6.5 4c0 1.1-2.9 2.25-6.5 2.25S7 13.85 7 12.75Z")],
  inner: [P.d("M9.75 11.75c.75-.8 2.15-1.25 3.75-1.25s3 .45 3.75 1.25")],
  lines: [P.line(2.5, 17.5, 6, 15.5), P.line(5, 20, 8.5, 17.5), P.line(2.5, 13.5, 4.5, 12.75)],
  knockW: 1.25,
});
mk("shooting-range", ["shooting range", "range", "lanes", "射击场", "靶场"], {
  solid: [P.rect(9.5, 3, 5, 6, 1)],
  inner: [P.dot(12, 6, 0.4)],
  lines: [P.line(7, 9, 2.5, 21), P.line(17, 9, 21.5, 21), P.line(5, 15.25, 19, 15.25), P.line(12, 15.25, 12, 21)],
  sec: (h) => h.areaD("M7 9H17L21.5 21H2.5Z"),
});
mk("sport-pistol", ["sport pistol", "air pistol", "pistol", "运动手枪", "气手枪", "手枪"], {
  solid: [P.d("M3.5 6h17a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1H10.25l-1.5 9H4.5l1.25-9H3.5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z")],
  lines: [P.d("M10 10.5v1.75a1.5 1.5 0 0 0 1.5 1.5h1.25")],
  inner: [P.line(5.5, 8.25, 18.5, 8.25)],
  knockW: 1.25,
});
mk("sport-rifle", ["sport rifle", "air rifle", "rifle", "运动步枪", "气步枪", "步枪"], {
  solid: [P.d("M2.5 12.5l6-1.5h8v3H11l-1.5 1.5v3l-1.5.5-1-3L2.5 18Z"), P.rect(8.5, 6.5, 7, 2.25, 1.1)],
  lines: [P.line(16.5, 12.5, 21.5, 12.5), P.line(10, 8.75, 10, 11), P.line(14, 8.75, 14, 11)],
});
mk("biathlon-target", ["biathlon target", "five targets", "冬季两项靶", "冬季两项", "射击靶"], {
  solid: [P.rect(2.5, 6.5, 19, 9, 2)],
  inner: [4.8, 8.4, 12, 15.6, 19.2].map((x) => P.dot(x, 11, 0.45)),
  lines: [P.line(8, 15.5, 6.5, 20.5), P.line(16, 15.5, 17.5, 20.5)],
  knockW: 1.5,
});

// ---------------------------------------------------------------------------------------------
// §23 Boxing
// ---------------------------------------------------------------------------------------------
const glove = mk("boxing-glove", ["boxing glove", "glove", "拳击手套", "手套"], { ...GLOVE, knockW: 1.5 });
layered("boxing-gloves", ["boxing gloves", "pair of gloves", "boxing", "拳击手套", "拳击"], [xfGroup(GLOVE, M().translate(-4.25, -2).scale(0.8, H.pt(12, 12))), xfGroup(GLOVE, M().translate(4, 2).scale(-0.8, 0.8, 12, 12))],
);
mk("boxing-ring", ["boxing ring", "ring", "拳击台", "擂台"], {
  solid: [P.rect(2.5, 17, 19, 4, 1)],
  lines: [P.line(4.5, 3.5, 4.5, 17), P.line(19.5, 3.5, 19.5, 17), P.line(4.5, 6.5, 19.5, 6.5), P.line(4.5, 10, 19.5, 10), P.line(4.5, 13.5, 19.5, 13.5)],
  sec: (h) => h.rrect(4.5, 6.5, 15, 10.5, 0),
});
mk("boxing-bag", ["punching bag", "heavy bag", "沙袋", "拳击沙袋"], {
  solid: [P.rect(7.5, 7.5, 9, 14, 3.5)],
  lines: [P.line(12, 2.5, 12, 4.75), P.poly([[9, 7.5], [12, 4.75], [15, 7.5]])],
  inner: [P.line(7.5, 11, 16.5, 11), P.line(7.5, 18, 16.5, 18)],
  knockW: 1.5,
});
{
  const side = (dx, dy, deg, s = 0.78) => xfGroup(GLOVE, M().translate(dx, dy).rotate(deg, 12, 12).scale(s, H.pt(12, 12)));
  const g1 = side(3, 0, 90);
  mk("boxing-punch", ["punch", "jab", "strike", "出拳", "直拳", "击打"], {
    ...g1,
    lines: [...g1.lines, P.line(2.5, 8, 5.5, 8), P.line(2.5, 16, 5.5, 16), P.line(2, 12, 4.25, 12)],
    knockW: 1.25,
  });
  const g2 = side(3, -1.5, 90);
  mk("boxing-hook", ["hook", "hook punch", "勾拳", "摆拳"], {
    ...g2,
    lines: [...g2.lines, P.d("M2.75 20.5c.5-4 2.25-6.75 4.75-8.25"), P.d("M7 20.5c.6-2 1.6-3.5 3-4.5")],
    knockW: 1.25,
  });
  const g3 = side(2.5, -2.5, 20, 0.8);
  mk("boxing-uppercut", ["uppercut", "upper cut", "上勾拳", "上击拳"], {
    ...g3,
    lines: [...g3.lines, P.line(5, 15, 5, 21), P.line(8.5, 19.5, 8.5, 22)],
    knockW: 1.25,
  });
}
put(withBadge(glove, "shield", { name: "boxing-block", tags: ["block", "guard", "defend", "格挡", "防守"] }));
athlete(
  "boxing-dodge",
  ["dodge", "slip", "weave", "躲闪", "闪避"],
  [6.75, 7],
  [
    [[8.75, 9.75], [12, 15]],
    [[12, 15], [9.25, 21]],
    [[12, 15], [15.75, 21]],
    [[9.5, 11], [7.5, 13.75]],
  ],
  { lines: [P.line(21.5, 6, 12, 6), head([14.25, 6], [12, 6], 2.25)] },
);
athlete(
  "boxing-knockdown",
  ["knockdown", "knocked down", "击倒", "倒地"],
  [9, 8],
  [
    [[10, 11.25], [12.25, 15.75]],
    [[12.25, 15.75], [9, 19.75], [5, 19.75]],
    [[12.25, 15.75], [16, 16.25], [16.5, 20]],
    [[10.25, 12.25], [7.25, 15.5], [6.25, 19.75]],
  ],
  { lines: [P.line(2.5, 21.5, 21.5, 21.5), P.line(13.5, 4.5, 14.75, 3), P.line(15.5, 7, 17.5, 6.25)] },
);
athlete(
  "boxing-knockout",
  ["knockout", "ko", "k.o.", "击倒获胜", "KO"],
  [4.75, 17],
  [
    [[7.25, 17.5], [13.75, 17.5]],
    [[13.75, 17.5], [18, 15.5], [21.5, 17.5]],
    [[8.25, 17.5], [10.75, 14.75]],
  ],
  {
    lines: [P.line(2.5, 21, 21.5, 21), ...[[8, 8], [13, 5.5], [18, 8]].flatMap(([x, y]) => [P.line(x - 1.5, y, x + 1.5, y), P.line(x, y - 1.5, x, y + 1.5)])],
  },
);
mk("boxing-bell", ["boxing bell", "ring bell", "gong", "拳击铃", "比赛铃", "铃"], {
  solid: [P.circle(12, 10.5, 6.5)],
  inner: [P.dot(12, 10.5, 0.6)],
  lines: [P.line(12, 17, 12, 19), P.line(7.5, 20.5, 16.5, 20.5), P.d("M3.25 7c-.9 2.25-.9 4.75 0 7"), P.d("M20.75 7c.9 2.25.9 4.75 0 7")],
});
mk("boxing-round", ["round", "round card", "回合", "回合牌"], {
  solid: [P.rect(4.5, 2.5, 15, 11.5, 2)],
  lines: [P.line(12, 14, 12, 21.5)],
  inner: [P.poly([[10.75, 6], [12.5, 5.25], [12.5, 11]])],
  knockW: 1.5,
});
mk("boxing-corner", ["corner", "boxing corner", "拳台角", "角落"], {
  solid: [P.rect(10.75, 3, 2.5, 18.5, 1.25)],
  lines: [P.line(10.75, 6.5, 3, 9.5), P.line(10.75, 10.5, 3, 13.5), P.line(10.75, 14.5, 3, 17.5), P.line(13.25, 6.5, 21, 9.5), P.line(13.25, 10.5, 21, 13.5), P.line(13.25, 14.5, 21, 17.5)],
});
mk("boxing-headgear", ["headgear", "head guard", "护头", "拳击头盔"], {
  solid: [P.d("M4.5 12a7.5 7.5 0 0 1 15 0v4.5a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5Z")],
  inner: [P.rect(8.5, 9.5, 7, 9.25, 3)],
  knockW: 1.5,
  fill: (h) => h.sub(grow(h, P.d("M4.5 12a7.5 7.5 0 0 1 15 0v4.5a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5Z")), h.rrect(9.25, 10.25, 5.5, 7.75, 2.25)),
});
mk("boxing-mouthguard", ["mouthguard", "gum shield", "护齿", "牙套"], {
  solid: [P.d("M4.25 6.5c0 8.5 3.25 14 7.75 14s7.75-5.5 7.75-14H15.5c0 5.5-1.3 9.5-3.5 9.5S8.5 12 8.5 6.5Z")],
});
{
  const bow = P.d(rpolyD([[9.25, 15.5], [12, 16.9], [14.75, 15.5], [14.75, 19], [12, 17.6], [9.25, 19]], 0.5));
  mk("boxing-referee", ["referee", "boxing referee", "mma referee", "拳击裁判", "裁判"], {
    solid: [P.circle(12, 7, 3.75)],
    lines: [P.d("M4.5 21c.6-3.8 3.6-6.5 7.5-6.5s6.9 2.7 7.5 6.5")],
    inner: [],
    sec: (h) => h.disc(12, 7, 3.75),
    fill: (h) =>
      h.union(
        h.disc(12, 7, 4.5),
        h.sub(h.areaD("M3.75 21.25c.7-4.1 4-6.75 8.25-6.75s7.55 2.65 8.25 6.75Z"), h.band(bow, 1.5)),
        h.areaD(bow.d),
      ),
  });
  defs.at(-1).stroke.push(bow);
}

// ---------------------------------------------------------------------------------------------
// §24 MMA
// ---------------------------------------------------------------------------------------------
mk("mma-glove", ["mma glove", "fingerless glove", "grappling glove", "综合格斗手套", "分指手套"], {
  solid: [P.rect(5.5, 7, 13, 7.5, 3), P.rect(7.5, 16.25, 9, 5, 1.25)],
  lines: [P.line(7.75, 3.5, 7.75, 5.25), P.line(10.75, 2.75, 10.75, 5.25), P.line(13.75, 2.75, 13.75, 5.25), P.line(16.5, 3.5, 16.5, 5.25)],
  inner: [P.line(8, 18.75, 16, 18.75)],
  knockW: 1.5,
});
mk("mma-cage", ["octagon", "cage", "mma cage", "八角笼", "格斗笼"], {
  solid: [P.d(rpolyD(Array.from({ length: 8 }, (_, i) => polar(12, 12, 9.75, i * 45 + 22.5)), 1))],
  inner: [P.line(7, 4, 20, 17), P.line(4, 7, 17, 20), P.line(17, 4, 4, 17), P.line(20, 7, 7, 20)],
  knockW: 1.5,
});
athlete(
  "mma-kick",
  ["kick", "high kick", "roundhouse", "踢腿", "高踢", "回旋踢"],
  [5.75, 5],
  [
    [[6.5, 8.5], [8.5, 13.5]],
    [[8.5, 13.5], [7.5, 21]],
    [[8.5, 13.5], [14.25, 11], [20.5, 8.25]],
    [[7, 9.5], [4, 12]],
    [[7.25, 9.25], [10.25, 8], [10.5, 5.75]],
  ],
);
athlete(
  "mma-knee",
  ["knee strike", "knee", "膝击", "顶膝"],
  [10, 4.5],
  [
    [[10.5, 8], [10.5, 13.5]],
    [[10.5, 13.5], [9.5, 21]],
    [[10.5, 13.5], [15.5, 12.5], [15.25, 18]],
    [[10.75, 9], [15, 7.75], [16.5, 9.5]],
    [[10.25, 9], [7, 11.5]],
  ],
  { lines: [P.line(18.5, 11, 20.5, 10), P.line(19, 13.75, 21.25, 14.25)] },
);
athlete(
  "mma-elbow",
  ["elbow strike", "elbow", "肘击"],
  [8.5, 5.5],
  [
    [[9, 9], [9.5, 14.5]],
    [[9.5, 14.5], [7, 21]],
    [[9.5, 14.5], [12.5, 21]],
    [[9.5, 9.75], [15, 9.25], [11.5, 6]],
    [[8.75, 10], [6, 13]],
  ],
  { lines: [P.line(17.75, 7, 19.75, 6), P.line(18, 9.5, 20.5, 9.5), P.line(17.75, 12, 19.75, 13)] },
);
athlete(
  "mma-takedown",
  ["takedown", "double leg", "throw", "抱摔", "摔投", "放倒"],
  [17.75, 4.5],
  [
    // opponent tipping backwards
    [[17, 7.75], [15.25, 12.75]],
    [[15.25, 12.75], [19, 15.5], [21.5, 13.5]],
    [[15.25, 12.75], [17, 17], [15.5, 21]],
    [[17, 8.5], [20.5, 10]],
    // attacker driving low into the hips
    [[9.75, 13.25], [4.5, 15.5]],
    [[4.5, 15.5], [4.75, 21]],
    [[9.75, 13.5], [14, 15.25]],
  ],
  { solid: [P.circle(11.5, 11, 1.85)] },
);
athlete(
  "mma-clinch",
  ["clinch", "grapple", "grappling", "缠抱", "缠斗", "抱摔"],
  [9.25, 5],
  [
    [[9.5, 8.5], [8.5, 14.5]],
    [[8.5, 14.5], [6, 21]],
    [[8.5, 14.5], [10, 21]],
    [[14.5, 8.5], [15.5, 14.5]],
    [[15.5, 14.5], [18, 21]],
    [[15.5, 14.5], [14, 21]],
    [[9.75, 9.5], [15.5, 11]],
    [[14.25, 9.5], [8.5, 11]],
  ],
  { solid: [P.circle(14.75, 5, 2)] },
);
{
  // Tap out: an open hand with tap marks.
  const outline =
    "M8 14.5V6a1.5 1.5 0 0 1 3 0V4.5a1.5 1.5 0 0 1 3 0V6a1.5 1.5 0 0 1 3 0v3.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1.2a6 6 0 0 1-4.6-2.2L4 15a1.6 1.6 0 0 1 2.4-2.1Z";
  const m = M().translate(2, 0).scale(0.82, H.pt(12, 13));
  const hand = xf([P.d(outline)], m)[0];
  const gaps = xf([P.line(11, 6, 11, 11.5), P.line(14, 6, 14, 11.5), P.line(17, 9.5, 17, 12)], m);
  mk("mma-submission", ["submission", "tap out", "choke", "armbar", "降服", "拍地认输", "锁技", "裸绞", "十字固"], {
    solid: [hand],
    inner: gaps,
    lines: [P.d("M3.5 4.5c-.9 1.3-1.25 2.6-1 4"), P.d("M6 2.75c-.6.6-1 1.25-1.2 2")],
    knockW: 1.25,
  });
}
athlete(
  "mma-ground-game",
  ["ground game", "ground and pound", "grappling on the ground", "地面技", "地面缠斗"],
  [14, 6.75],
  [
    // top fighter, kneeling over
    [[13.25, 10], [10.5, 14]],
    [[10.5, 14], [7.5, 16.25]],
    [[13.75, 10.5], [16.5, 14.25]],
    // bottom fighter, on their back
    [[18.75, 18.75], [8.5, 18.75]],
    [[8.5, 18.75], [5.5, 15.5], [2.75, 17]],
  ],
  { solid: [P.circle(21, 17, 1.6)], lines: [P.line(2.5, 21.5, 21.5, 21.5)] },
);

// ---------------------------------------------------------------------------------------------
// aliases: synonyms and near look-alikes keep one drawing
// ---------------------------------------------------------------------------------------------
const aliases = {
  "ice-hockey-shot": ["ice-hockey-slapshot"],
  "rugby-ball": ["rugby"],
  "rugby-scrum": ["rugby-ruck"],
  "rugby-conversion": ["rugby-drop-goal"],
  "cricket-wicket": ["cricket-stumps", "cricket-bails"],
  "cricket-batsman": ["cricket-batting"],
  "cricket-bowler": ["cricket-bowling"],
  "handball-ball": ["handball"],
  "handball-jump-shot": ["handball-throw"],
  "handball-goalkeeper": ["handball-save"],
  "squash-racket": ["squash"],
  "cue-ball": ["snooker-ball"],
  "billiards-cue": ["snooker-cue"],
  billiards: ["snooker"],
  "billiards-pocket": ["corner-pocket"],
  target: ["bullseye", "archery-bullseye", "target-ring"],
  "archery-target": ["archery-range"],
  conversion: ["archery-shot"],
  "shooting-target": ["shooting-sports"],
  "boxing-gloves": ["boxing"],
  "boxing-punch": ["boxing-jab", "mma-strike"],
  "boxing-referee": ["mma-referee"],
  "mma-cage": ["mma"],
  "mma-clinch": ["mma-grapple"],
  "mma-submission": ["mma-choke", "mma-armbar"],
  dartboard: ["darts-board-placeholder"].filter(() => false),
};
for (const k of Object.keys(aliases)) if (!aliases[k].length) delete aliases[k];

void stick;
void rugbyBall;
void GOALPOST;

module.exports = { defs, aliases };
