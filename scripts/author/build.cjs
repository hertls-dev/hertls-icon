// Authoring tool: turns the geometry definitions in ./icons.cjs into source SVGs.
//
//   npm run author                 create icons that don't exist yet in icons/
//   npm run author -- trash edit   (re)write these icons from their definitions
//   npm run author -- --preview sets/user.cjs [--out file.html]
//                                  only render a review sheet for one set (writes nothing else)
//
// Definitions live in ./icons.cjs (core) and ./sets/*.cjs. A set exports either an array of
// defs or { defs, aliases }, where `aliases` maps an icon name to extra names it answers to
// (synonyms are aliases, never redrawn copies).
//
// icons/ stays the source of truth. Existing icons are never overwritten unless named,
// and catalog metadata is only added for new icons (categories edited in the playground
// are kept). Always writes a review sheet to dist/author/sheet.html.
const fs = require("node:fs");
const path = require("node:path");
const { renderIcon } = require("./lib.cjs");

function loadSet(file) {
  const mod = require(file);
  return Array.isArray(mod) ? { defs: mod, aliases: {} } : { defs: mod.defs ?? [], aliases: mod.aliases ?? {} };
}
const setsDir = path.join(__dirname, "sets");
const sets = [
  loadSet("./icons.cjs"),
  ...fs
    .readdirSync(setsDir)
    .filter((f) => f.endsWith(".cjs"))
    .sort()
    .map((f) => loadSet(path.join(setsDir, f))),
];
const defs = sets.flatMap((set) => set.defs);
const aliasMap = {};
for (const set of sets) {
  for (const [name, list] of Object.entries(set.aliases)) (aliasMap[name] ??= []).push(...list);
  for (const def of set.defs) if (def.aliases?.length) (aliasMap[def.name] ??= []).push(...def.aliases);
}

const WEIGHTS = ["thin", "light", "regular", "bold", "fill", "duotone"];
const root = path.resolve(__dirname, "..", "..");
const iconsDir = path.join(root, "icons");
const catalogPath = path.join(root, "catalog", "icons.json");
const sheetPath = path.join(root, "dist", "author", "sheet.html");

async function main() {
  const { toPascalCase } = await import("../lib/svg.mjs");
  const args = process.argv.slice(2);
  const previewAt = args.indexOf("--preview");
  if (previewAt !== -1) {
    const previewArg = args[previewAt + 1];
    if (!previewArg) throw new Error("--preview requires a set path");
    const file = previewArg.startsWith("scripts/author/")
      ? path.resolve(root, previewArg)
      : path.resolve(__dirname, previewArg);
    const outAt = args.indexOf("--out");
    const out = outAt !== -1 ? path.resolve(args[outAt + 1]) : path.join(root, "dist", "author", `${path.basename(file, ".cjs")}.html`);
    const set = loadSet(file);
    writeSheet(set.defs.map((def) => ({ name: def.name, svgs: renderIcon(def) })), out);
    console.log(`Preview: ${path.relative(root, out)} (${set.defs.length} icons)`);
    return;
  }
  const requested = new Set(args);
  const known = new Set();
  for (const def of defs) {
    if (known.has(def.name)) throw new Error(`Duplicate definition "${def.name}"`);
    known.add(def.name);
  }
  for (const name of requested) {
    if (!known.has(name)) throw new Error(`No definition for "${name}" in scripts/author/icons.cjs`);
  }

  const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  const written = [];
  const rows = [];

  for (const def of defs) {
    const exists = fs.existsSync(path.join(iconsDir, def.name));
    if (exists && !requested.has(def.name)) continue;

    // Rendering fill/duotone geometry is the expensive step. Only render icons that will be
    // written in this run; --preview remains the explicit way to render a whole source set.
    const svgs = renderIcon(def);
    rows.push({ name: def.name, svgs });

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

  // Aliases are merged into every catalog entry they name (existing icons included).
  let aliasesChanged = false;
  for (const [name, list] of Object.entries(aliasMap)) {
    const meta = catalog.icons[name];
    if (!meta) throw new Error(`Aliases given for unknown icon "${name}"`);
    const merged = [...new Set([...meta.aliases, ...list])].sort();
    if (merged.join() !== meta.aliases.join()) {
      meta.aliases = merged;
      aliasesChanged = true;
    }
  }

  if (written.length || aliasesChanged) {
    catalog.icons = Object.fromEntries(
      Object.entries(catalog.icons).sort(([a], [b]) => a.localeCompare(b)),
    );
    fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
  }

  writeSheet(rows, sheetPath);
  // File new icons and domain names under the authoritative plan documents after source/catalog updates.
  if (written.length || aliasesChanged) {
    const { execFileSync } = require("node:child_process");
    for (const script of ["sync-equipment-names.mjs", "sync-medical-names.mjs", "sync-transport-names.mjs", "sync-nature-names.mjs", "sync-taxonomy.mjs"]) {
      execFileSync(process.execPath, [path.join(root, "scripts", script)], {
        cwd: root,
        stdio: "inherit",
      });
    }
  }
  const writtenSample = written.length > 20 ? `${written.slice(0, 20).join(", ")}, ...` : written.join(", ");
  console.log(
    written.length
      ? `Wrote ${written.length} icon(s): ${writtenSample} Next: npm run generate && npm run validate`
      : "No new icons to write (name existing icons to regenerate them).",
  );
  console.log(`Review sheet: ${path.relative(root, sheetPath)}`);
}

function writeSheet(rows, out) {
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
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
