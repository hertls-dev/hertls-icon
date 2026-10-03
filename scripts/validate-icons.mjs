import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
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
