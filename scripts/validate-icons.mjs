import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const catalog = JSON.parse(await fs.readFile(path.join(root, "catalog", "icons.json"), "utf8"));
const allowedWeights = new Set(["thin", "light", "regular", "bold", "fill", "duotone"]);
const forbidden = [/<script\b/i, /\son\w+\s*=/i, /<filter\b/i, /<mask\b/i, /<text\b/i, /<defs\b/i, /\stransform\s*=/i, /\sstyle\s*=/i, /\sid\s*=/i];
let checked = 0;

for (const [name, meta] of Object.entries(catalog.icons)) {
  if (meta.name !== name) throw new Error(`${name}: catalog name must match key`);
  for (const weight of meta.weights) {
    if (!allowedWeights.has(weight)) throw new Error(`${name}: unsupported weight ${weight}`);
    const file = path.join(root, "icons", name, `${weight}.svg`);
    const svg = await fs.readFile(file, "utf8");
    if (!/<svg\b/i.test(svg)) throw new Error(`${name}/${weight}: missing svg root`);
    if (!/viewBox=["']0 0 24 24["']/.test(svg)) throw new Error(`${name}/${weight}: viewBox must be 0 0 24 24`);
    if (!/width=["']24["']/.test(svg) || !/height=["']24["']/.test(svg)) {
      throw new Error(`${name}/${weight}: width and height must be 24`);
    }
    for (const pattern of forbidden) {
      if (pattern.test(svg)) throw new Error(`${name}/${weight}: contains forbidden SVG feature ${pattern}`);
    }
    const tags = [...svg.matchAll(/<\/?([a-zA-Z][\w:-]*)\b/g)].map((match) => match[1].toLowerCase());
    const allowedTags = new Set(["svg", "path", "circle", "ellipse", "line", "polyline", "polygon", "rect"]);
    for (const tag of tags) {
      if (!allowedTags.has(tag)) throw new Error(`${name}/${weight}: unsupported element <${tag}>`);
    }
    if (weight === "duotone") {
      if (!/data-layer=["']secondary["']/.test(svg) || !/data-layer=["']primary["']/.test(svg)) {
        throw new Error(`${name}/${weight}: duotone requires primary and secondary layers`);
      }
    }
    checked += 1;
  }
}

console.log(`Validated ${Object.keys(catalog.icons).length} icon(s), ${checked} SVG weight file(s).`);
