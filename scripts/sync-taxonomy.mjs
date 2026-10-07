// Derives top-level categories' sections from the plan docs and files each entry under the
// sections that list it:
//   system <- docs/library-admin-icon.md ("## N. Title" sections + the series chapter), icons
//   media  <- docs/library-media-icon.md  ("## N. Title" sections listing ```text blocks), icons
//   sports <- docs/library-sports-icon.md ("# N. Title" sections listing ```text blocks), icons
//   home    <- docs/library-home-icon.md      ("## N. Title" bilingual bullet sections), icons
//   devices <- docs/library-industrial-equipment-icon.md ("## N. Title" bilingual bullet sections), icons
//   medical <- docs/library-medical-healthcare-icon.md ("## N. Title" bilingual bullet sections), icons
//   transport <- docs/library-transport-travel-icon.md ("## N. Title" bilingual bullet sections), icons
//   nature  <- docs/library-nature-environment-icon.md ("## N. Title" bilingual bullet sections), icons
//   logos   <- docs/library-brand-icon.md     ("### N. Title" sections), brands in catalog/brands.json
// The section registry lives in catalog/icons.json for both.
//
//   node scripts/sync-taxonomy.mjs           update catalog/icons.json
//   node scripts/sync-taxonomy.mjs --check   exit 1 if the catalog is out of sync
//
// A section lists an icon when it names the icon or one of its aliases. Doc sections are
// authoritative for `<parent>-*` categories; other top-level categories are left alone.
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { parseSections, parseSeries } from "./lib/taxonomy.mjs";

const root = process.cwd();
const catalogPath = path.join(root, "catalog", "icons.json");
const brandsPath = path.join(root, "catalog", "brands.json");
const raw = fs.readFileSync(catalogPath, "utf8");
const catalog = JSON.parse(raw);
const brandsRaw = fs.existsSync(brandsPath) ? fs.readFileSync(brandsPath, "utf8") : null;
const brandCatalog = brandsRaw ? JSON.parse(brandsRaw) : { brands: {} };

// Brand logos live apart from UI icons (x, signal and docker exist in both), so each tree only
// files its own entries.
const TREES = [
  { parent: "system", doc: "docs/library-admin-icon.md", heading: "## ", series: true, entries: catalog.icons },
  { parent: "media", doc: "docs/library-media-icon.md", heading: "## ", textBlocks: true, entries: catalog.icons },
  { parent: "sports", doc: "docs/library-sports-icon.md", heading: "# ", textBlocks: true, entries: catalog.icons },
  { parent: "home", doc: "docs/library-home-icon.md", heading: "## ", entries: catalog.icons },
  {
    parent: "devices",
    doc: "docs/library-industrial-equipment-icon.md",
    heading: "## ",
    retainOrphans: false,
    entries: catalog.icons,
  },
  {
    parent: "medical",
    doc: "docs/library-medical-healthcare-icon.md",
    heading: "## ",
    retainOrphans: false,
    entries: catalog.icons,
  },
  {
    parent: "transport",
    doc: "docs/library-transport-travel-icon.md",
    heading: "## ",
    retainOrphans: false,
    entries: catalog.icons,
  },
  {
    parent: "nature",
    doc: "docs/library-nature-environment-icon.md",
    heading: "## ",
    retainOrphans: false,
    entries: catalog.icons,
  },
  { parent: "logos", doc: "docs/library-brand-icon.md", heading: "### ", entries: brandCatalog.brands },
];

// Lookup by any icon key (name or alias), so a series base like "customer" (an alias of user)
// resolves to the section that lists the user icon.
const keysOf = new Map();
for (const meta of Object.values(catalog.icons)) for (const k of [meta.name, ...meta.aliases]) keysOf.set(k, [meta.name, ...meta.aliases]);

function syncTree({ parent, doc, heading, textBlocks, series, retainOrphans = true, entries }) {
  const markdown = fs.readFileSync(path.join(root, doc), "utf8");
  const sections = parseSections(markdown, parent, heading, textBlocks);
  const docNames = new Set(sections.flatMap((s) => s.names));
  if (series) {
    // A section named after the base (Device, Permission) wins over other sections that list it.
    const sectionOf = (name) =>
      sections.find((s) => s.id.split("-").includes(name)) ??
      sections.find((s) => (keysOf.get(name) ?? [name]).some((k) => s.names.includes(k)));
    for (const { name, base } of parseSeries(markdown)) {
      const section = sectionOf(name) ?? sectionOf(base);
      if (section && !section.names.includes(name)) (section.extra ??= []).push(name);
    }
    for (const s of sections) s.names = [...s.names, ...(s.extra ?? [])];
  }
  const isChild = (id) => catalog.categories[id]?.parent === parent || id.startsWith(`${parent}-`);

  // Rebuild the registry: section children go right after their parent, in doc order.
  const categories = {};
  for (const [id, meta] of Object.entries(catalog.categories)) {
    if (isChild(id)) continue;
    categories[id] = id === parent ? { ...meta } : meta;
    if (id !== parent) continue;
    // A doc-driven parent is a container; its ordered entries live in the generated sections.
    delete categories[id].members;
    for (const section of sections) {
      const existing = catalog.categories[section.id];
      categories[section.id] = {
        label: existing?.label ?? section.label,
        description: existing?.description ?? section.description,
        parent,
        // Doc order; entries may be icon names or aliases, and may not be drawn yet.
        members: [...new Set(section.names)],
      };
    }
  }
  if (!categories[parent]) throw new Error(`catalog has no "${parent}" category`);

  const orphans = [];
  const covered = new Set();
  for (const meta of Object.values(entries)) {
    const others = meta.categories.filter((id) => id !== parent && !isChild(id));
    const wasInTree = meta.categories.some((id) => id === parent || isChild(id));
    const keys = new Set([meta.name, ...meta.aliases]);
    const found = sections.filter((s) => s.names.some((n) => keys.has(n))).map((s) => s.id);
    for (const s of sections) for (const n of s.names) if (keys.has(n)) covered.add(n);
    if (found.length) meta.categories = [...others, ...found];
    else if (wasInTree) {
      orphans.push(meta.name);
      meta.categories = retainOrphans ? [...others, parent] : others;
    }
  }
  catalog.categories = categories;

  const allNames = new Set(sections.flatMap((s) => s.names));
  const seriesCount = [...allNames].filter((n) => !docNames.has(n)).length;
  console.log(
    `Taxonomy ${parent}: ${sections.length} sections, ${covered.size}/${allNames.size} names covered` +
      (seriesCount ? ` (${docNames.size} section names + ${seriesCount} series variants).` : "."),
  );
  if (orphans.length) {
    const action = retainOrphans ? `still filed under "${parent}"` : `removed from "${parent}"`;
    console.log(`Not in ${doc} (${action}): ${orphans.join(", ")}`);
  }
}

for (const tree of TREES) syncTree(tree);
console.log(`Catalog: ${Object.keys(catalog.icons).length} icons, ${Object.keys(brandCatalog.brands).length} brand logos.`);

const outputs = [
  [catalogPath, raw, catalog],
  ...(brandsRaw ? [[brandsPath, brandsRaw, brandCatalog]] : []),
];
for (const [file, before, data] of outputs) {
  const next = `${JSON.stringify(data, null, 2)}\n`;
  if (next === before) continue;
  const rel = path.relative(root, file);
  if (process.argv.includes("--check")) {
    console.error(`${rel} is out of sync with ${TREES.map((t) => t.doc).join(" / ")}; run npm run taxonomy`);
    process.exitCode = 1;
  } else {
    fs.writeFileSync(file, next);
    console.log(`Updated ${rel}`);
  }
}
