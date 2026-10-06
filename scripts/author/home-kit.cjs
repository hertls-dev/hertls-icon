// Shared toolkit for the home sets (scripts/author/sets/12x-home-*.cjs, docs/library-home-icon.md).
//
//   const kit = require("../home-kit.cjs")();
//   const { P, mk, head, rp, badge, alias, look, defs, aliases } = kit;
//   ...
//   module.exports = { defs, aliases };
//
// Every def is filed under "home" (or the `category` passed in, e.g. the equipment sets use
// `require("../home-kit.cjs")({ category: "devices", lookBelow: 130 })`); sync-taxonomy then places it in the
// doc's sections.
// Synonyms and look-alikes are aliases of one drawing, never redrawn copies.
const fs = require("node:fs");
const path = require("node:path");
const { P, h: H, rpolyD, clipPrims, withBadge, withSlash } = require("./lib.cjs");

const paper = H.paper;

/** Existing defs (core + every set numbered below `below`), by name or alias; loaded on first use. */
const lookups = new Map();
function lookIn(below, name) {
  let lookup = lookups.get(below);
  if (!lookup) {
    lookup = new Map();
    const index = (mod) => {
      const list = Array.isArray(mod) ? mod : mod.defs;
      for (const d of list) lookup.set(d.name, d);
      for (const d of list) for (const a of d.aliases ?? []) if (!lookup.has(a)) lookup.set(a, d);
      for (const [base, names] of Object.entries(Array.isArray(mod) ? {} : mod.aliases ?? {})) {
        for (const a of names) if (!lookup.has(a) && lookup.has(base)) lookup.set(a, lookup.get(base));
      }
    };
    index(require("./icons.cjs"));
    const dir = path.join(__dirname, "sets");
    for (const f of fs.readdirSync(dir).filter((f) => /^\d+-/.test(f) && parseInt(f, 10) < below).sort()) {
      index(require(path.join(dir, f)));
    }
    lookups.set(below, lookup);
  }
  const d = lookup.get(name);
  if (!d) throw new Error(`missing base ${name}`);
  return d;
}

/** Transform path data: scale, then rotate about `at`, then translate. */
function tf(d, { r = 0, s = 1, at = [12, 12], dx = 0, dy = 0 } = {}) {
  const p = paper.PathItem.create(d);
  if (s !== 1) p.scale(s, H.pt(...at));
  if (r) p.rotate(r, H.pt(...at));
  if (dx || dy) p.translate(H.pt(dx, dy));
  const out = p.getPathData(null, 2);
  p.remove();
  return out;
}
const ellD = (cx, cy, rx, ry, rot = 0) => {
  const e = new paper.Path.Ellipse({ center: [cx, cy], radius: [rx, ry] });
  if (rot) e.rotate(rot, H.pt(cx, cy));
  const out = e.getPathData(null, 2);
  e.remove();
  return out;
};
/** Path data of any prim (dots excluded). */
function primD(p) {
  switch (p.t) {
    case "poly":
      return `M${p.pts.map(([x, y]) => `${x} ${y}`).join("L")}${p.closed ? "Z" : ""}`;
    case "circle":
      return ellD(p.cx, p.cy, p.r, p.r);
    case "rect": {
      const it = new paper.Path.Rectangle({ point: [p.x, p.y], size: [p.w, p.h], radius: p.r || 0 });
      const out = it.getPathData(null, 2);
      it.remove();
      return out;
    }
    case "d":
      return p.d;
    default:
      throw new Error(`primD: ${p.t}`);
  }
}
const wavesD = (y, x0 = 2, x1 = 22, amp = 1.25, step = 4) => {
  let d = `M${x0} ${y}`;
  for (let x = x0; x < x1 - 0.01; x += step) d += `q${step / 4} ${-amp} ${step / 2} 0t${step / 2} 0`;
  return d;
};

module.exports = function createKit({ category = "home", lookBelow = 120 } = {}) {
  const look = (name) => lookIn(lookBelow, name);
  const defs = [];
  const aliases = {};
  const alias = (name, ...names) => (aliases[name] ??= []).push(...names);
  /** Kit icons never inherit a base's categories or aliases. */
  const add = (def) => {
    const { aliases: _aliases, ...rest } = def;
    const full = { ...rest, categories: [category] };
    defs.push(full);
    return full;
  };

  const bands = (h, prims, w = 2.5) => h.union(prims.map((p) => h.band(p, w)));
  const areaOf = (h, p) => (p.t === "dot" ? h.disc(p.x, p.y, p.r) : h.area(p));
  const rp = (pts, r = 0.75) => P.d(rpolyD(pts, r));
  const T = (d, o) => P.d(tf(d, o));
  const ell = (...a) => P.d(ellD(...a));
  const tfAll = (prims, o) => prims.map((p) => (p.t === "dot" ? p : T(primD(p), o)));
  const head = (x, y, r = 1.75) => P.circle(x, y, r);
  const water = (y, x0, x1, amp, step) => P.d(wavesD(y, x0, x1, amp, step));

  /**
   * Generic def. Fill = 2.5px bands of the strokes + areas of `solid` prims, minus 1.5px `knock`
   * details; `sep` prims (a figure in front) get a clear gap from everything else.
   * Duotone = the solid areas (or `sec`), falling back to the round heads.
   */
  function mk(name, tags, stroke, o = {}) {
    const solid = o.solid ?? [];
    const knock = o.knock ?? [];
    const sep = o.sep ?? [];
    const lines = stroke.filter((p) => !knock.includes(p) && !sep.includes(p));
    return add({
      name,
      tags,
      stroke,
      fill:
        o.fill ??
        ((h) => {
          let f = h.union(bands(h, lines, o.w ?? 2.5), ...solid.map((p) => areaOf(h, p)));
          if (knock.length) f = h.sub(f, bands(h, knock, o.kw ?? 1.5));
          if (sep.length) {
            f = h.union(h.sub(f, bands(h, sep, 4.75)), bands(h, sep, 2.5), ...sep.filter((p) => p.t === "circle").map((p) => areaOf(h, p)));
          }
          return f;
        }),
      secondary:
        o.sec ??
        ((h) => {
          const src = solid.length ? solid : stroke.filter((p) => p.t === "circle");
          // Nothing solid and no heads: tint the strokes' footprint so duotone is never empty.
          return src.length ? h.union(src.map((p) => areaOf(h, p))) : bands(h, stroke.filter((p) => p.t !== "dot"), 2.5);
        }),
    });
  }

  /** A local glyph drawn around (18, 18) in the badge zone, like withBadge. */
  function withGlyph(def, glyph, overrides) {
    const knock = H.disc(18, 18, 6.25);
    const stroke = [...clipPrims(def.stroke, knock), ...glyph];
    knock.remove();
    return {
      ...def,
      ...overrides,
      stroke,
      fill: (h) => h.union(h.sub(def.fill(h), h.disc(18, 18, 6)), bands(h, glyph, 2.5)),
      secondary: (h) => h.sub(def.secondary(h), h.disc(18, 18, 5.5)),
    };
  }
  /** Variant of `base`: a shared badge name (plus, check, x, lock, settings…) or a glyph array. */
  const badge = (base, b, overrides) => add(Array.isArray(b) ? withGlyph(base, b, overrides) : withBadge(base, b, overrides));
  /** Variant of `base` with a diagonal slash (off / disabled). */
  const slash = (base, overrides) => add(withSlash(base, overrides));

  return { P, H, paper, rpolyD, defs, aliases, alias, add, mk, bands, areaOf, rp, T, tf, ell, ellD, primD, tfAll, head, water, look, badge, slash, withGlyph };
};
