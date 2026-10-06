// Deterministic checks for the curated, hand-drawn industrial equipment icon set
// (docs/library-industrial-equipment-icon.md + scripts/author/sets/13x-equipment-*.cjs).
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { createRequire } from "node:module";
import paper from "paper";
import { parseSections } from "./lib/taxonomy.mjs";
import { DEFAULT_STROKE_WIDTH, ICON_WEIGHTS, parseSvg, toPascalCase } from "./lib/svg.mjs";

const require = createRequire(import.meta.url);
const root = process.cwd();
const docPath = path.join(root, "docs", "library-industrial-equipment-icon.md");
const catalog = JSON.parse(fs.readFileSync(path.join(root, "catalog", "icons.json"), "utf8"));
const equipmentNames = JSON.parse(
  fs.readFileSync(path.join(root, "catalog", "equipment.names.zh.json"), "utf8"),
);
const setsDir = path.join(root, "scripts", "author", "sets");
const equipmentSets = fs
  .readdirSync(setsDir)
  .filter((file) => /^13\d-equipment-.*\.cjs$/.test(file))
  .sort()
  .map((file) => require(path.join(setsDir, file)));
const markdown = fs.readFileSync(docPath, "utf8");
const sections = parseSections(markdown, "devices", "## ", false);
const rows = [...markdown.matchAll(/^-\s+(.+?)\s*\/\s*`([a-z0-9-]+)`\s*$/gm)].map((match) => ({
  label: match[1].trim(),
  name: match[2],
}));
const uniqueNames = [...new Set(rows.map((row) => row.name))];
const drawnNames = equipmentSets.flatMap((set) => (set.defs ?? []).map((definition) => definition.name));
const errors = [];

const fail = (message) => errors.push(message);
if (!sections.length) fail("equipment taxonomy: no sections");
// One drawing per entry: look-alikes are aliases and are not listed twice.
if (uniqueNames.length !== rows.length) fail(`equipment taxonomy: ${rows.length - uniqueNames.length} duplicate rows`);
if (new Set(drawnNames).size !== drawnNames.length) fail("equipment sets: duplicate definition names");

const keys = new Map();
for (const meta of Object.values(catalog.icons)) {
  keys.set(meta.name, meta.name);
  for (const alias of meta.aliases) keys.set(alias, meta.name);
}
const unresolved = uniqueNames.filter((name) => !keys.has(name));
if (unresolved.length) fail(`equipment taxonomy: ${unresolved.length} unresolved keys: ${unresolved.slice(0, 20).join(", ")}`);

const expectedLabels = new Map();
for (const row of rows) {
  const labels = expectedLabels.get(row.name) ?? [];
  if (!labels.includes(row.label)) labels.push(row.label);
  expectedLabels.set(row.name, labels);
}
for (const [name, labels] of expectedLabels) {
  const expected = labels.join(" / ");
  if (equipmentNames.icons?.[name] !== expected) {
    fail(`equipment names: ${name} should be "${expected}", got "${equipmentNames.icons?.[name] ?? ""}"`);
  }
}
if (Object.keys(equipmentNames.icons ?? {}).length !== expectedLabels.size) {
  fail(`equipment names: expected ${expectedLabels.size} keys, got ${Object.keys(equipmentNames.icons ?? {}).length}`);
}

paper.setup(new paper.Size(24, 24));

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

function checkBounds(svg, file) {
  const { rootAttrs, nodes } = parseSvg(svg, file);
  for (const [tag, attrs] of nodes) {
    let item;
    try {
      item = nodeItem(tag, attrs);
      const bounds = item.bounds;
      const stroke = attrs.stroke ?? rootAttrs.stroke;
      const width = Number(attrs["stroke-width"] ?? rootAttrs["stroke-width"] ?? 0);
      const half = stroke && stroke !== "none" ? width / 2 : 0;
      const outside =
        bounds.left - half < -0.01 ||
        bounds.top - half < -0.01 ||
        bounds.right + half > 24.01 ||
        bounds.bottom + half > 24.01;
      if (outside) {
        fail(
          `${file}: ${tag} bounds ${(bounds.left - half).toFixed(2)},${(bounds.top - half).toFixed(2)}–${(bounds.right + half).toFixed(2)},${(bounds.bottom + half).toFixed(2)} exceed 0–24`,
        );
      }
    } catch (error) {
      fail(`${file}: cannot inspect ${tag} bounds: ${error.message}`);
    } finally {
      item?.remove();
    }
  }
}

const regularHashes = new Map();
for (const name of drawnNames) {
  const meta = catalog.icons[name];
  if (!meta) {
    fail(`${name}: missing direct catalog entry`);
    continue;
  }
  if (meta.name !== name) fail(`${name}: catalog key/name mismatch`);
  if (meta.pascalName !== toPascalCase(name)) fail(`${name}: invalid pascalName ${meta.pascalName}`);
  if (!meta.categories.some((id) => id.startsWith("devices-"))) {
    fail(`${name}: not filed in an equipment section`);
  }
  const directory = path.join(root, "icons", name);
  const files = fs.existsSync(directory)
    ? fs.readdirSync(directory).filter((file) => file.endsWith(".svg")).sort()
    : [];
  const expectedFiles = ICON_WEIGHTS.map((weight) => `${weight}.svg`).sort();
  if (files.join("|") !== expectedFiles.join("|")) {
    fail(`${name}: expected ${expectedFiles.join(", ")}, got ${files.join(", ") || "no SVGs"}`);
    continue;
  }
  for (const weight of ICON_WEIGHTS) {
    const relative = path.join("icons", name, `${weight}.svg`);
    const svg = fs.readFileSync(path.join(root, relative), "utf8");
    checkBounds(svg, relative);
    if (weight === "regular") {
      const hash = crypto.createHash("sha256").update(svg).digest("hex");
      const owners = regularHashes.get(hash) ?? [];
      owners.push(name);
      regularHashes.set(hash, owners);
    }
  }
}

const duplicateGeometry = [...regularHashes.values()].filter((owners) => owners.length > 1);
for (const owners of duplicateGeometry) fail(`duplicate regular SVG geometry: ${owners.join(", ")}`);

if (errors.length) {
  console.error(`Equipment validation failed with ${errors.length} error(s):`);
  for (const error of errors.slice(0, 200)) console.error(`- ${error}`);
  if (errors.length > 200) console.error(`- ... ${errors.length - 200} more`);
  process.exit(1);
}

console.log(
  `Validated equipment taxonomy: ${sections.length} sections, ${rows.length} rows, ${uniqueNames.length}/${uniqueNames.length} keys resolved, ${drawnNames.length} hand-drawn equipment icons with ${drawnNames.length * ICON_WEIGHTS.length} SVGs.`,
);
console.log(`Equipment regular SVG geometry: ${regularHashes.size} unique hashes, no exact duplicates.`);
