// Authoring tool: turns the geometry definitions in ./icons.cjs into source SVGs.
//
//   npm run author                 create icons that don't exist yet in icons/
//   npm run author -- trash edit   (re)write these icons from their definitions
//
// icons/ stays the source of truth. Existing icons are never overwritten unless named,
// and catalog metadata is only added for new icons (categories edited in the playground
// are kept). Always writes a review sheet to dist/author/sheet.html.
const fs = require("node:fs");
const path = require("node:path");
const { renderIcon } = require("./lib.cjs");
const defs = require("./icons.cjs");

const WEIGHTS = ["thin", "light", "regular", "bold", "fill", "duotone"];
const root = path.resolve(__dirname, "..", "..");
const iconsDir = path.join(root, "icons");
const catalogPath = path.join(root, "catalog", "icons.json");
const sheetPath = path.join(root, "dist", "author", "sheet.html");

async function main() {
  const { toPascalCase } = await import("../lib/svg.mjs");
  const requested = new Set(process.argv.slice(2));
  const known = new Set(defs.map((def) => def.name));
  for (const name of requested) {
    if (!known.has(name)) throw new Error(`No definition for "${name}" in scripts/author/icons.cjs`);
  }

  const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  const written = [];
  const rows = [];

  for (const def of defs) {
    const svgs = renderIcon(def);
    rows.push({ name: def.name, svgs });

    const exists = fs.existsSync(path.join(iconsDir, def.name));
    if (exists && !requested.has(def.name)) continue;

    fs.mkdirSync(path.join(iconsDir, def.name), { recursive: true });
    for (const weight of WEIGHTS) {
      fs.writeFileSync(path.join(iconsDir, def.name, `${weight}.svg`), svgs[weight]);
    }
    if (!catalog.icons[def.name]) {
      catalog.icons[def.name] = {
        name: def.name,
        pascalName: toPascalCase(def.name),
        categories: def.categories,
        tags: def.tags,
        aliases: [],
        weights: WEIGHTS,
        introducedIn: catalog.version,
        deprecated: false,
      };
    }
    written.push(def.name);
  }

  if (written.length) {
    catalog.icons = Object.fromEntries(
      Object.entries(catalog.icons).sort(([a], [b]) => a.localeCompare(b)),
    );
    fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
  }

  writeSheet(rows);
  console.log(
    written.length
      ? `Wrote ${written.length} icon(s): ${written.join(", ")}. Next: npm run generate && npm run validate`
      : "No new icons to write (name existing icons to regenerate them).",
  );
  console.log(`Review sheet: ${path.relative(root, sheetPath)}`);
}

function writeSheet(rows) {
  const at = (svg, size) => svg.replace('width="24" height="24"', `width="${size}" height="${size}"`);
  const head = [...WEIGHTS, "bold@48", "fill@48", "duotone@48", "regular@16"];
  const html = `<!doctype html><meta charset="utf-8"><title>Icon authoring sheet</title><style>
body{font:12px system-ui;margin:16px;color:#111;background:#fff}
table{border-collapse:collapse}td,th{padding:6px 10px;border-bottom:1px solid #eee;text-align:center}
td svg{display:block;margin:auto}th{color:#666;font-weight:600}td.n{text-align:left;font-family:monospace}
</style><table><tr><th></th>${head.map((h) => `<th>${h}</th>`).join("")}</tr>
${rows
  .map(
    (r) =>
      `<tr><td class="n">${r.name}</td>${WEIGHTS.map((w) => `<td>${at(r.svgs[w], 24)}</td>`).join("")}` +
      `<td>${at(r.svgs.bold, 48)}</td><td>${at(r.svgs.fill, 48)}</td><td>${at(r.svgs.duotone, 48)}</td><td>${at(r.svgs.regular, 16)}</td></tr>`,
  )
  .join("\n")}
</table>`;
  fs.mkdirSync(path.dirname(sheetPath), { recursive: true });
  fs.writeFileSync(sheetPath, html);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
