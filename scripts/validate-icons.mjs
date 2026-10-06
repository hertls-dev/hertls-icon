import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import paper from "paper";
import { checkCatalog } from "./lib/catalog.mjs";
import { ALLOWED_TAGS, DEFAULT_STROKE_WIDTH, ICON_WEIGHTS, parseSvg } from "./lib/svg.mjs";

const root = process.cwd();
const iconsDir = path.join(root, "icons");
const catalog = JSON.parse(await fs.readFile(path.join(root, "catalog", "icons.json"), "utf8"));
const schema = JSON.parse(await fs.readFile(path.join(root, "schemas", "catalog.schema.json"), "utf8"));
const allowedWeights = new Set(ICON_WEIGHTS);
const allowedElements = new Set(["svg", ...ALLOWED_TAGS]);
const forbidden = [/<script\b/i, /\son\w+\s*=/i, /<filter\b/i, /<mask\b/i, /<text\b/i, /<defs\b/i, /\stransform\s*=/i, /\sstyle\s*=/i, /\sid\s*=/i, /\shref\s*=/i, /url\(/i];
const errors = checkCatalog(catalog, schema);
let checked = 0;

// Visual-canvas invariant from docs/spec-icon-drawing-system.md. Paper.js boolean/path
// serialization can leave sub-pixel floating noise, so keep a 0.1-unit numerical tolerance;
// anything larger is a real 24x24 overflow and should be fixed in author geometry.
paper.setup(new paper.Size(24, 24));
const BOUNDS_EPSILON = 0.1;

function points(value) {
  return String(value)
    .trim()
    .split(/\s+/)
    .map((pair) => pair.split(",").map(Number));
}

function nodeItem(tag, attrs) {
  switch (tag) {
    case "path":
      return paper.PathItem.create(String(attrs.d));
    case "circle":
      return new paper.Path.Circle(new paper.Point(Number(attrs.cx), Number(attrs.cy)), Number(attrs.r));
    case "ellipse":
      return new paper.Path.Ellipse({
        center: [Number(attrs.cx), Number(attrs.cy)],
        radius: [Number(attrs.rx), Number(attrs.ry)],
      });
    case "line":
      return new paper.Path.Line(
        new paper.Point(Number(attrs.x1), Number(attrs.y1)),
        new paper.Point(Number(attrs.x2), Number(attrs.y2)),
      );
    case "polyline":
      return new paper.Path({ segments: points(attrs.points), closed: false });
    case "polygon":
      return new paper.Path({ segments: points(attrs.points), closed: true });
    case "rect": {
      const rectangle = new paper.Rectangle(
        Number(attrs.x),
        Number(attrs.y),
        Number(attrs.width),
        Number(attrs.height),
      );
      const rx = Number(attrs.rx ?? 0);
      const ry = Number(attrs.ry ?? attrs.rx ?? 0);
      return rx || ry
        ? new paper.Path.Rectangle({ rectangle, radius: new paper.Size(rx, ry) })
        : new paper.Path.Rectangle(rectangle);
    }
    default:
      throw new Error(`unsupported node ${tag}`);
  }
}

function checkBounds(rootAttrs, nodes, id) {
  for (const [tag, attrs] of nodes) {
    let item;
    try {
      item = nodeItem(tag, attrs);
      const bounds = item.bounds;
      const stroke = attrs.stroke ?? rootAttrs.stroke;
      const width = Number(attrs["stroke-width"] ?? rootAttrs["stroke-width"] ?? 0);
      const half = stroke && stroke !== "none" ? width / 2 : 0;
      const painted = {
        left: bounds.left - half,
        top: bounds.top - half,
        right: bounds.right + half,
        bottom: bounds.bottom + half,
      };
      const outside =
        painted.left < -BOUNDS_EPSILON ||
        painted.top < -BOUNDS_EPSILON ||
        painted.right > 24 + BOUNDS_EPSILON ||
        painted.bottom > 24 + BOUNDS_EPSILON;
      if (outside) {
        errors.push(
          `${id}: ${tag} painted bounds ${painted.left.toFixed(2)},${painted.top.toFixed(2)}–${painted.right.toFixed(2)},${painted.bottom.toFixed(2)} exceed 0–24`,
        );
      }
    } catch (error) {
      errors.push(`${id}: cannot inspect ${tag} bounds: ${error.message}`);
    } finally {
      item?.remove();
    }
  }
}

for (const [name, meta] of Object.entries(catalog.icons)) {
  for (const weight of meta.weights) {
    if (!allowedWeights.has(weight)) {
      errors.push(`${name}: unsupported weight ${weight}`);
      continue;
    }
    const id = `${name}/${weight}`;
    let svg;
    try {
      svg = await fs.readFile(path.join(iconsDir, name, `${weight}.svg`), "utf8");
    } catch {
      errors.push(`${id}: catalog declares weight but SVG file is missing`);
      continue;
    }

    let parsed;
    try {
      parsed = parseSvg(svg, id);
    } catch (err) {
      errors.push(err.message);
      continue;
    }
    const { rootAttrs, nodes } = parsed;

    if (rootAttrs.width !== 24 || rootAttrs.height !== 24) errors.push(`${id}: root width and height must be 24`);
    checkBounds(rootAttrs, nodes, id);
    for (const pattern of forbidden) {
      if (pattern.test(svg)) errors.push(`${id}: contains forbidden SVG feature ${pattern}`);
    }
    for (const [, tag] of svg.matchAll(/<\/?([a-zA-Z][\w:-]*)\b/g)) {
      if (!allowedElements.has(tag.toLowerCase())) errors.push(`${id}: unsupported element <${tag}>`);
    }

    if (weight in DEFAULT_STROKE_WIDTH) {
      // React renders stroke weights with the token value, so the source must agree with it.
      const expected = DEFAULT_STROKE_WIDTH[weight];
      if (rootAttrs["stroke-width"] !== undefined && rootAttrs["stroke-width"] !== expected) {
        errors.push(`${id}: root stroke-width ${rootAttrs["stroke-width"]} differs from ${weight} token ${expected}`);
      }
      if (nodes.some(([, attrs]) => attrs["stroke-width"] !== undefined)) {
        errors.push(`${id}: stroke weights must not set per-element stroke-width`);
      }
    }

    if (weight === "fill") {
      const rootFill = rootAttrs.fill ?? "black";
      const paintsFill = nodes.some(([, attrs]) => (attrs.fill ?? rootFill) !== "none");
      if (!paintsFill) errors.push(`${id}: fill source relies on stroke-only rendering`);
    }

    if (weight === "duotone") {
      const layers = new Set(nodes.map(([, attrs]) => attrs["data-layer"]));
      if (!layers.has("primary") || !layers.has("secondary")) {
        errors.push(`${id}: duotone requires primary and secondary layers`);
      }
    }
    checked += 1;
  }
}

// Every source SVG on disk must be declared in the catalog.
for (const entry of await fs.readdir(iconsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const meta = catalog.icons[entry.name];
  if (!meta) {
    errors.push(`icons/${entry.name}/: directory is not declared in catalog`);
    continue;
  }
  for (const file of await fs.readdir(path.join(iconsDir, entry.name))) {
    const weight = file.replace(/\.svg$/, "");
    if (!file.endsWith(".svg") || !meta.weights.includes(weight)) {
      errors.push(`icons/${entry.name}/${file}: file is not declared in catalog weights`);
    }
  }
}

if (errors.length) {
  console.error(errors.map((err) => `✗ ${err}`).join("\n"));
  console.error(`\n${errors.length} validation error(s).`);
  process.exit(1);
}

console.log(`Validated ${Object.keys(catalog.icons).length} icon(s), ${checked} SVG weight file(s).`);
