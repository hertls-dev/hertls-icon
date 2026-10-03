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
      return `<circle${extra} cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="${fmt(p.r)}"/>`;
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
  out.fill = fillSvg(def.fill(h));
  out.duotone = duotoneSvg(def.secondary(h), def.stroke);
  return out;
}

/** Rotate a whole definition (stroke prims + fill + duotone surface) around the center. */
function rotateDef(def, deg, overrides) {
  return {
    ...def,
    ...overrides,
    stroke: def.stroke.map((p) => rotatePrim(p, deg)),
    fill: (hh) => rotated(def.fill(hh), deg),
    secondary: (hh) => rotated(def.secondary(hh), deg),
  };
}

module.exports = { P, h, renderIcon, rotateDef, rpolyD, fmt, paper };
