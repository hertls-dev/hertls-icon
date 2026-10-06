// Authoring helpers: one geometry definition -> 6 weight SVGs.
const paper = require("paper/dist/paper-core.js");
paper.setup(new paper.Size(24, 24));

const C = new paper.Point(12, 12);
const STROKE_WIDTHS = { thin: 1, light: 1.5, regular: 2, bold: 2.5 };

const fmt = (n) => {
  const s = (Math.round(n * 100) / 100).toFixed(2).replace(/\.?0+$/, "");
  return s === "-0" ? "0" : s;
};

// ---- primitives (stroke geometry, regular weight) ----
const P = {
  poly: (pts, closed = false) => ({ t: "poly", pts, closed }),
  line: (x1, y1, x2, y2) => ({ t: "poly", pts: [[x1, y1], [x2, y2]], closed: false }),
  circle: (cx, cy, r) => ({ t: "circle", cx, cy, r }),
  rect: (x, y, w, h, r) => ({ t: "rect", x, y, w, h, r }),
  d: (d) => ({ t: "d", d }),
  dot: (x, y, r = 0.25) => ({ t: "dot", x, y, r }),
};

function rotPoint([x, y], deg) {
  const a = (deg * Math.PI) / 180;
  const dx = x - 12;
  const dy = y - 12;
  return [12 + dx * Math.cos(a) - dy * Math.sin(a), 12 + dx * Math.sin(a) + dy * Math.cos(a)];
}

function rotatePrim(p, deg) {
  switch (p.t) {
    case "poly":
      return { ...p, pts: p.pts.map((pt) => rotPoint(pt, deg)) };
    case "circle": {
      const [cx, cy] = rotPoint([p.cx, p.cy], deg);
      return { ...p, cx, cy };
    }
    case "dot": {
      const [x, y] = rotPoint([p.x, p.y], deg);
      return { ...p, x, y };
    }
    case "d": {
      const path = new paper.Path(p.d);
      path.rotate(deg, C);
      return { t: "d", d: path.getPathData(null, 2) };
    }
    default:
      throw new Error(`cannot rotate ${p.t}`);
  }
}

function primToSvg(p, extra = "") {
  switch (p.t) {
    case "poly":
      return `<path${extra} d="M${p.pts.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join("L")}${p.closed ? "Z" : ""}"/>`;
    case "circle":
      return `<circle${extra} cx="${fmt(p.cx)}" cy="${fmt(p.cy)}" r="${fmt(p.r)}"/>`;
    case "rect":
      return `<rect${extra} x="${fmt(p.x)}" y="${fmt(p.y)}" width="${fmt(p.w)}" height="${fmt(p.h)}" rx="${fmt(p.r)}"/>`;
    case "d":
      return `<path${extra} d="${p.d}"/>`;
    case "dot":
      // A tiny stroked octagon, not a <circle>: Chrome renders a circle whose stroke is wider
      // than its diameter as a hollow ring. The polygon's interior is always covered.
      return `<path${extra} d="M${Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return `${fmt(p.x + p.r * Math.cos(a))} ${fmt(p.y + p.r * Math.sin(a))}`;
      }).join("L")}Z"/>`;
    default:
      throw new Error(p.t);
  }
}

// ---- paper geometry helpers (fill + duotone surfaces) ----
const pt = (x, y) => new paper.Point(x, y);

function union(...items) {
  const flat = items.flat().filter(Boolean);
  return flat.slice(1).reduce((acc, it) => acc.unite(it), flat[0]);
}
function sub(a, ...bs) {
  const knock = bs.flat().filter(Boolean);
  return knock.length ? a.subtract(union(knock)) : a;
}
function disc(cx, cy, r) {
  return new paper.Path.Circle(pt(cx, cy), r);
}
function rrect(x, y, w, h, r) {
  return new paper.Path.Rectangle({ point: [x, y], size: [w, h], radius: r });
}
function stadium([x1, y1], [x2, y2], w) {
  const a = pt(x1, y1);
  const b = pt(x2, y2);
  const len = b.subtract(a).length;
  if (len < 1e-6) return disc(x1, y1, w / 2);
  const body = new paper.Path.Rectangle({ point: [0, -w / 2], size: [len, w] });
  body.rotate(b.subtract(a).angle, pt(0, 0));
  body.translate(a);
  return union(body, disc(x1, y1, w / 2), disc(x2, y2, w / 2));
}
function segBody([x1, y1], [x2, y2], w) {
  const a = pt(x1, y1);
  const b = pt(x2, y2);
  const len = b.subtract(a).length;
  const body = new paper.Path.Rectangle({ point: [0, -w / 2], size: [len, w] });
  body.rotate(b.subtract(a).angle, pt(0, 0));
  body.translate(a);
  return body;
}
/** Rounded polygon path data (quadratic corners), used for both stroke and area. */
function rpolyD(pts, r) {
  const n = pts.length;
  const out = [];
  for (let i = 0; i < n; i++) {
    const p = pt(...pts[i]);
    const prev = pt(...pts[(i - 1 + n) % n]);
    const next = pt(...pts[(i + 1) % n]);
    const t1 = Math.min(r, prev.subtract(p).length / 2);
    const t2 = Math.min(r, next.subtract(p).length / 2);
    const a = p.add(prev.subtract(p).normalize(t1));
    const b = p.add(next.subtract(p).normalize(t2));
    out.push(`${i === 0 ? "M" : "L"}${fmt(a.x)} ${fmt(a.y)}Q${fmt(p.x)} ${fmt(p.y)} ${fmt(b.x)} ${fmt(b.y)}`);
  }
  return `${out.join("")}Z`;
}
function areaD(d) {
  const item = paper.PathItem.create(d);
  item.closed = true;
  return item;
}
/** Outline of an open smooth path stroked at width w with round caps. */
function bandD(d, w) {
  const path = new paper.Path(d);
  const L = path.length;
  const n = Math.max(24, Math.ceil(L / 0.2));
  const left = [];
  const right = [];
  for (let i = 0; i <= n; i++) {
    const off = Math.min(L, (L * i) / n);
    const p = path.getPointAt(off);
    const nr = path.getNormalAt(off).normalize(w / 2);
    left.push(p.add(nr));
    right.push(p.subtract(nr));
  }
  const shape = new paper.Path({ segments: left, closed: false });
  const end = path.getPointAt(L);
  const t1 = path.getTangentAt(L).normalize(w / 2);
  shape.arcTo(end.add(t1), right[n]);
  for (let i = n - 1; i >= 0; i--) shape.add(right[i]);
  const start = path.getPointAt(0);
  const t0 = path.getTangentAt(0).normalize(w / 2);
  shape.arcTo(start.subtract(t0), left[0]);
  shape.closed = true;
  shape.simplify(0.04);
  return shape.unite(new paper.Path());
}
function band(p, w) {
  switch (p.t) {
    case "poly": {
      const parts = [];
      const pts = p.closed ? [...p.pts, p.pts[0]] : p.pts;
      for (let i = 0; i < pts.length - 1; i++) parts.push(segBody(pts[i], pts[i + 1], w));
      // Slightly oversized joints keep body corners strictly inside (tangency confuses booleans).
      for (const q of p.pts) parts.push(disc(q[0], q[1], w / 2 + 0.01));
      return union(parts);
    }
    case "circle":
      return sub(disc(p.cx, p.cy, p.r + w / 2), disc(p.cx, p.cy, Math.max(0.01, p.r - w / 2)));
    case "rect":
      return sub(
        rrect(p.x - w / 2, p.y - w / 2, p.w + w, p.h + w, p.r + w / 2),
        rrect(p.x + w / 2, p.y + w / 2, p.w - w, p.h - w, Math.max(0, p.r - w / 2)),
      );
    case "d":
      return bandD(p.d, w);
    case "dot":
      return disc(p.x, p.y, p.r + w / 2);
    default:
      throw new Error(p.t);
  }
}
function area(p) {
  switch (p.t) {
    case "poly":
      return new paper.Path({ segments: p.pts.map((q) => pt(...q)), closed: true });
    case "circle":
      return disc(p.cx, p.cy, p.r);
    case "rect":
      return rrect(p.x, p.y, p.w, p.h, p.r);
    case "d":
      return areaD(p.d);
    default:
      throw new Error(p.t);
  }
}
function scaled(item, s, center = C) {
  const c = item.clone();
  c.scale(s, center);
  return c;
}
function rotated(item, deg) {
  const c = item.clone();
  c.rotate(deg, C);
  return c;
}

const h = { paper, pt, union, sub, disc, rrect, stadium, rpolyD, areaD, bandD, band, area, scaled, rotated, C };

// ---- SVG writers ----
function pathData(item) {
  return item.getPathData(null, 2);
}

function strokeSvg(prims, w) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${prims.map((p) => primToSvg(p)).join("")}</svg>`;
}
function fillSvg(item) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="${pathData(item)}"/></svg>`;
}
function duotoneSvg(secondary, prims) {
  const primary = ` data-layer="primary" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path data-layer="secondary" d="${pathData(secondary)}" fill="currentColor" opacity="0.2"/>${prims.map((p) => primToSvg(p, primary)).join("")}</svg>`;
}

function renderIcon(def) {
  const out = {};
  for (const [weight, w] of Object.entries(STROKE_WIDTHS)) out[weight] = strokeSvg(def.stroke, w);

  const fillItem = def.fill(h);
  out.fill = fillSvg(fillItem);
  fillItem.remove();

  const secondaryItem = def.secondary(h);
  out.duotone = duotoneSvg(secondaryItem, def.stroke);
  secondaryItem.remove();
  return out;
}

/** Rotate a whole definition (stroke prims + fill + duotone surface) around the center. */
function rotateDef(def, deg, overrides) {
  return {
    ...def,
    ...overrides,
    // A variant is a new name: it never inherits its base's aliases.
    aliases: overrides?.aliases,
    stroke: def.stroke.map((p) => rotatePrim(p, deg)),
    fill: (hh) => rotated(def.fill(hh), deg),
    secondary: (hh) => rotated(def.secondary(hh), deg),
  };
}

// ---- modifiers: clip a stroke design around a knockout, then add a badge / slash ----
/** Stroke primitive -> paper path (centerline). Dots are kept as points via `null`. */
function primToPaper(p) {
  switch (p.t) {
    case "poly":
      return new paper.Path({ segments: p.pts.map((q) => pt(...q)), closed: p.closed });
    case "circle":
      return disc(p.cx, p.cy, p.r);
    case "rect":
      return rrect(p.x, p.y, p.w, p.h, p.r);
    case "d":
      return paper.PathItem.create(p.d);
    default:
      return null;
  }
}
/**
 * Cut the stroke centerlines of `prims` wherever they enter `knock` (a paper item).
 * Open fragments keep round caps, so the cut reads as a clean gap at every weight.
 */
function clipPrims(prims, knock) {
  const out = [];
  for (const p of prims) {
    if (p.t === "dot") {
      if (!knock.contains(pt(p.x, p.y))) out.push(p);
      continue;
    }
    const item = primToPaper(p);
    const inside = item.bounds.intersects(knock.bounds) ? item.subtract(knock, { trace: false }) : item;
    const d = inside.getPathData(null, 2);
    if (d) out.push({ t: "d", d });
  }
  return out;
}

/** Shared 24x24 keyline tokens for authoring and review tooling. */
const KEYLINE = {
  canvas: 24,
  cx: 12,
  cy: 12,
  preferredMin: 2,
  preferredMax: 22,
  absoluteMin: 0,
  absoluteMax: 24,
};

/** Badge zone: bottom-right, so the base silhouette still reads first. */
const BADGE = {
  cx: 18,
  cy: 18,
  clip: 6.25,
  fillClip: 6,
  secondaryClip: 5.5,
  glyphMin: 14.5,
  glyphMax: 21.5,
};

/** Canonical off-state slash and knockout channel. */
const SLASH = {
  x1: 4,
  y1: 4,
  x2: 20,
  y2: 20,
  channelX1: 2,
  channelY1: 2,
  channelX2: 22,
  channelY2: 22,
  channelWidth: 4.5,
  fillChannelWidth: 5,
  secondaryChannelWidth: 4,
};

/**
 * Badge glyphs drawn in the 24 grid around (18, 18). Each has stroke prims and a fill shape.
 * Fill shapes are solid so they stay legible when the base is filled.
 */
const BADGES = {
  plus: { stroke: [P.line(18, 15, 18, 21), P.line(15, 18, 21, 18)] },
  minus: { stroke: [P.line(15, 18, 21, 18)] },
  check: { stroke: [P.poly([[15, 18.25], [17.25, 20.5], [21.25, 16]])] },
  x: { stroke: [P.line(15.5, 15.5, 20.5, 20.5), P.line(20.5, 15.5, 15.5, 20.5)] },
  "arrow-down": { stroke: [P.line(18, 14.5, 18, 21), P.poly([[15.25, 18.25], [18, 21], [20.75, 18.25]])] },
  "arrow-up": { stroke: [P.line(18, 21, 18, 14.5), P.poly([[15.25, 17.25], [18, 14.5], [20.75, 17.25]])] },
  "arrow-right": { stroke: [P.line(14.5, 18, 21, 18), P.poly([[18.25, 15.25], [21, 18], [18.25, 20.75]])] },
  alert: { stroke: [P.line(18, 14.75, 18, 18.25), P.dot(18, 21)] },
  question: { stroke: [P.d("M16 16.25a2 2 0 1 1 2.75 1.85c-.45.2-.75.6-.75 1.1v.3"), P.dot(18, 21.25)] },
  search: { stroke: [P.circle(17.25, 17.25, 2.5), P.line(19.1, 19.1, 21, 21)] },
  lock: { stroke: [P.rect(14.5, 17.5, 7, 4.5, 1), P.d("M16 17.5v-1.25a2 2 0 0 1 4 0v1.25")] },
  // Shackle lifted and open on the right, so it reads differently from lock at 16px.
  unlock: { stroke: [P.rect(14.5, 17.5, 7, 4.5, 1), P.d("M16 17.5v-2.75a2 2 0 0 1 3.85-.75")] },
  edit: { stroke: [P.d("M14.5 21.5l.4-2.1 4.6-4.6a1.2 1.2 0 0 1 1.7 1.7l-4.6 4.6Z")] },
  star: {
    stroke: [
      P.d(
        rpolyD(
          Array.from({ length: 10 }, (_, i) => {
            const r = i % 2 === 0 ? 3.6 : 1.6;
            const a = ((-90 + i * 36) * Math.PI) / 180;
            return [18 + r * Math.cos(a), 18.3 + r * Math.sin(a)];
          }),
          0.4,
        ),
      ),
    ],
  },
  heart: { stroke: [P.d("M18 21.25s-3.25-1.9-3.25-4.3a1.75 1.75 0 0 1 3.25-.85 1.75 1.75 0 0 1 3.25.85c0 2.4-3.25 4.3-3.25 4.3Z")] },
  clock: { stroke: [P.circle(18, 18, 3.5), P.poly([[18, 16.25], [18, 18], [19.25, 18.75]])] },
  settings: {
    stroke: [
      P.circle(18, 18, 2.25),
      ...Array.from({ length: 6 }, (_, i) => {
        const a = ((i * 60 - 90) * Math.PI) / 180;
        return P.dot(18 + 4 * Math.cos(a), 18 + 4 * Math.sin(a));
      }),
    ],
  },
  shield: { stroke: [P.d("M18 14.5l3 1.1v2.4c0 1.9-1.3 3.2-3 3.75-1.7-.55-3-1.85-3-3.75v-2.4Z")] },
  // A ring plus a center dot stays solid at every weight (a large stroked dot would not).
  dot: { stroke: [P.circle(18, 18, 1.25), P.dot(18, 18)] },
  share: { stroke: [P.d("M15 21v-1.5a3 3 0 0 1 3-3h3.5"), P.poly([[19.25, 14.25], [21.5, 16.5], [19.25, 18.75]])] },
};

/**
 * Compose `<base>-<modifier>`: clip the base around the badge zone and add the badge glyph.
 * `base` is a full def (stroke/fill/secondary); returns a new def.
 */
function withBadge(base, badgeName, overrides) {
  const glyph = BADGES[badgeName];
  if (!glyph) throw new Error(`unknown badge ${badgeName}`);
  const knock = disc(BADGE.cx, BADGE.cy, BADGE.clip);
  const stroke = [...clipPrims(base.stroke, knock), ...glyph.stroke];
  knock.remove();
  return {
    ...base,
    ...overrides,
    // A variant is a new name: it never inherits its base's aliases.
    aliases: overrides?.aliases,
    stroke,
    fill: (hh) =>
      union(sub(base.fill(hh), disc(BADGE.cx, BADGE.cy, BADGE.fillClip)), glyph.fill ? glyph.fill(hh) : union(glyph.stroke.map((p) => band(p, 2.5)))),
    secondary: (hh) => sub(base.secondary(hh), disc(BADGE.cx, BADGE.cy, BADGE.secondaryClip)),
  };
}

/** Compose `<base>-off`: a diagonal slash with a clear channel cut through the base. */
function withSlash(base, overrides) {
  const slash = P.line(SLASH.x1, SLASH.y1, SLASH.x2, SLASH.y2);
  const channel = band(P.line(SLASH.channelX1, SLASH.channelY1, SLASH.channelX2, SLASH.channelY2), SLASH.channelWidth);
  const stroke = [...clipPrims(base.stroke, channel), slash];
  channel.remove();
  return {
    ...base,
    ...overrides,
    // A variant is a new name: it never inherits its base's aliases.
    aliases: overrides?.aliases,
    stroke,
    fill: (hh) =>
      union(
        sub(base.fill(hh), band(P.line(1.5, 1.5, 22.5, 22.5), SLASH.fillChannelWidth)),
        band(P.line(SLASH.x1, SLASH.y1, SLASH.x2, SLASH.y2), 2.5),
      ),
    secondary: (hh) => sub(base.secondary(hh), band(P.line(1.5, 1.5, 22.5, 22.5), SLASH.secondaryChannelWidth)),
  };
}

module.exports = { P, h, renderIcon, rotateDef, rpolyD, fmt, paper, clipPrims, withBadge, withSlash, KEYLINE, BADGE, BADGES, SLASH };
