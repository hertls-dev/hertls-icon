import fs from "node:fs/promises";
import path from "node:path";
import paper from "paper";
import { parseSvg } from "./lib/svg.mjs";

const root = process.cwd();
const catalog = JSON.parse(await fs.readFile(path.join(root, "catalog", "icons.json"), "utf8"));
const iconsDir = path.join(root, "icons");
const outputPath = path.join(root, "validation", "icon-keyline-audit.json");

const CANVAS = 24;
const GEOMETRY_KEYLINE_MIN = 2;
const GEOMETRY_KEYLINE_MAX = 22;
const REGULAR_STROKE = 2;
const PREFERRED_PAINTED_MIN = GEOMETRY_KEYLINE_MIN - REGULAR_STROKE / 2;
const PREFERRED_PAINTED_MAX = GEOMETRY_KEYLINE_MAX + REGULAR_STROKE / 2;
const TIGHT_MARGIN = 0.75;

paper.setup(new paper.Size(CANVAS, CANVAS));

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

function aggregatePaintedBounds(rootAttrs, nodes) {
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;

  for (const [tag, attrs] of nodes) {
    let item;
    try {
      item = nodeItem(tag, attrs);
      const bounds = item.bounds;
      const stroke = attrs.stroke ?? rootAttrs.stroke;
      const width = Number(attrs["stroke-width"] ?? rootAttrs["stroke-width"] ?? 0);
      const half = stroke && stroke !== "none" ? width / 2 : 0;
      left = Math.min(left, bounds.left - half);
      top = Math.min(top, bounds.top - half);
      right = Math.max(right, bounds.right + half);
      bottom = Math.max(bottom, bounds.bottom + half);
    } finally {
      item?.remove();
    }
  }

  if (!Number.isFinite(left)) return null;
  return { left, top, right, bottom };
}

const rows = [];
for (const name of Object.keys(catalog.icons)) {
  const file = path.join(iconsDir, name, "regular.svg");
  try {
    const svg = await fs.readFile(file, "utf8");
    const { rootAttrs, nodes } = parseSvg(svg, `${name}/regular`);
    const bounds = aggregatePaintedBounds(rootAttrs, nodes);
    if (!bounds) continue;

    const margins = {
      left: bounds.left,
      top: bounds.top,
      right: CANVAS - bounds.right,
      bottom: CANVAS - bounds.bottom,
    };
    const minMargin = Math.min(...Object.values(margins));

    rows.push({
      name,
      bounds: Object.fromEntries(Object.entries(bounds).map(([k, v]) => [k, Number(v.toFixed(2))])),
      margins: Object.fromEntries(Object.entries(margins).map(([k, v]) => [k, Number(v.toFixed(2))])),
      minMargin: Number(minMargin.toFixed(2)),
      width: Number((bounds.right - bounds.left).toFixed(2)),
      height: Number((bounds.bottom - bounds.top).toFixed(2)),
      outsidePreferredKeyline:
        bounds.left < PREFERRED_PAINTED_MIN ||
        bounds.top < PREFERRED_PAINTED_MIN ||
        bounds.right > PREFERRED_PAINTED_MAX ||
        bounds.bottom > PREFERRED_PAINTED_MAX,
      tight: minMargin < TIGHT_MARGIN,
    });
  } catch {
    // Structural validation owns missing/invalid SVG failures.
  }
}

rows.sort((a, b) => a.minMargin - b.minMargin || a.name.localeCompare(b.name));
const tight = rows.filter((row) => row.tight);
const outsidePreferred = rows.filter((row) => row.outsidePreferredKeyline);

const report = {
  generatedAt: new Date().toISOString(),
  rules: {
    canvas: CANVAS,
    preferredGeometryKeyline: [GEOMETRY_KEYLINE_MIN, GEOMETRY_KEYLINE_MAX],
    preferredGeometryPadding: 2,
    regularStroke: REGULAR_STROKE,
    preferredRegularPaintedEnvelope: [PREFERRED_PAINTED_MIN, PREFERRED_PAINTED_MAX],
    tightPaintedMarginWarning: TIGHT_MARGIN,
    note: "This is an optical audit, not a hard validator. Geometry keylines and stroke-expanded painted bounds are intentionally distinct; 0..24 painted bounds remain the hard repository contract.",
  },
  summary: {
    auditedRegularIcons: rows.length,
    outsidePreferredKeyline: outsidePreferred.length,
    tightMarginWarnings: tight.length,
  },
  tightest: rows.slice(0, 100),
};

await fs.writeFile(outputPath, JSON.stringify(report, null, 2) + "\n");
console.log(
  `Keyline audit: ${rows.length} regular icons; ${outsidePreferred.length} outside preferred regular painted envelope ${PREFERRED_PAINTED_MIN}..${PREFERRED_PAINTED_MAX}; ${tight.length} with painted margin < ${TIGHT_MARGIN}.`,
);
console.log(`Report: ${path.relative(root, outputPath)}`);
