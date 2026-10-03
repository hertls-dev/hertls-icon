// Derives the "system" sub-categories from docs/admin-icon-library.md (the plan that defines
// every icon in the system category) and files each icon under the sections that list it.
//
//   node scripts/sync-taxonomy.mjs           update catalog/icons.json
//   node scripts/sync-taxonomy.mjs --check   exit 1 if the catalog is out of sync
//
// A section lists an icon when it names the icon or one of its aliases. Doc sections are
// authoritative for `system-*` categories; other top-level categories are left alone.
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const docPath = path.join(root, "docs", "admin-icon-library.md");
const catalogPath = path.join(root, "catalog", "icons.json");
const PARENT = "system";

export function parseSections(markdown) {
  const sections = [];
  for (const block of markdown.split(/\n## /)) {
    const title = block.split("\n", 1)[0].trim();
    const match = /^(\d+)\.\s+(.+)$/.exec(title);
    if (!match) continue;
    const label = match[2].trim();
    // "Search & Query 搜索查询" -> "search-query"; ids are namespaced under the parent.
    const english = label.replace(/[^\x00-\x7f]/g, " ").trim();
    const slug = english.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const names = [...block.matchAll(/^- ([a-z0-9-]+)\s*$/gm)].map((m) => m[1]);
    sections.push({ id: `${PARENT}-${slug}`, label, description: `${match[1].padStart(2, "0")} · ${english}`, names });
  }
  return sections;
}

/**
 * The doc's "组合变体策略" chapter lists series like order / order-add / order-refund in code
 * blocks. Each variant joins the section that lists its base (the longest series member it
 * extends, e.g. order-refund -> order -> Commerce). Returns [{ names, base }...].
 */
export function parseSeries(markdown) {
  const start = markdown.indexOf("\n# 组合变体策略");
  if (start < 0) return [];
  const chapter = markdown.slice(start + 1).split(/\n# /, 1)[0];
  return [...chapter.matchAll(/```text\n([\s\S]*?)```/g)].flatMap((m) => {
    const names = m[1].split("\n").map((s) => s.trim()).filter((s) => /^[a-z][a-z0-9-]*$/.test(s));
    return names.map((name) => ({
      name,
      base: names.filter((b) => name.startsWith(`${b}-`)).sort((a, b) => b.length - a.length)[0] ?? name,
    }));
  });
}

const markdown = fs.readFileSync(docPath, "utf8");
const sections = parseSections(markdown);
const raw = fs.readFileSync(catalogPath, "utf8");
const catalog = JSON.parse(raw);

// Section lookup by any icon key (name or alias), so a base like "customer" (an alias of user)
// resolves to the section that lists the user icon.
const keysOf = new Map();
for (const meta of Object.values(catalog.icons)) for (const k of [meta.name, ...meta.aliases]) keysOf.set(k, [meta.name, ...meta.aliases]);
// A section named after the base (Device, Permission) wins over other sections that list it.
const sectionOf = (name) =>
  sections.find((s) => s.id.split("-").includes(name)) ??
  sections.find((s) => (keysOf.get(name) ?? [name]).some((k) => s.names.includes(k)));
const docNames = new Set(sections.flatMap((s) => s.names));
for (const { name, base } of parseSeries(markdown)) {
  const section = sectionOf(name) ?? sectionOf(base);
  if (section && !section.names.includes(name)) (section.extra ??= []).push(name);
}
for (const s of sections) s.names = [...s.names, ...(s.extra ?? [])];
const isChild = (id) => catalog.categories[id]?.parent === PARENT || id.startsWith(`${PARENT}-`);

// Rebuild the registry: section children go right after their parent, in doc order.
const categories = {};
for (const [id, meta] of Object.entries(catalog.categories)) {
  if (isChild(id)) continue;
  categories[id] = meta;
  if (id !== PARENT) continue;
  for (const section of sections) {
    const existing = catalog.categories[section.id];
    categories[section.id] = {
      label: existing?.label ?? section.label,
      description: existing?.description ?? section.description,
      parent: PARENT,
      // Doc order; entries may be icon names or aliases, and may not be drawn yet.
      members: [...new Set(section.names)],
    };
  }
}
if (!categories[PARENT]) throw new Error(`catalog has no "${PARENT}" category`);

const orphans = [];
const covered = new Set();
for (const meta of Object.values(catalog.icons)) {
  const keys = new Set([meta.name, ...meta.aliases]);
  const found = sections.filter((s) => s.names.some((n) => keys.has(n))).map((s) => s.id);
  for (const s of sections) for (const n of s.names) if (keys.has(n)) covered.add(n);
  const others = meta.categories.filter((id) => id !== PARENT && !isChild(id));
  const wasSystem = meta.categories.some((id) => id === PARENT || isChild(id));
  if (found.length) meta.categories = [...others, ...found];
  else if (wasSystem) {
    orphans.push(meta.name);
    meta.categories = [...others, PARENT];
  }
}
catalog.categories = categories;

const next = `${JSON.stringify(catalog, null, 2)}\n`;
const allNames = new Set(sections.flatMap((s) => s.names));
const seriesCount = [...allNames].filter((n) => !docNames.has(n)).length;
console.log(
  `Taxonomy: ${sections.length} sections, ${covered.size}/${allNames.size} names covered by ${Object.keys(catalog.icons).length} icons ` +
    `(${docNames.size} section names + ${seriesCount} series variants).`,
);
if (orphans.length) console.log(`Not in the doc (still filed under "${PARENT}"): ${orphans.join(", ")}`);

if (process.argv.includes("--check")) {
  if (next !== raw) {
    console.error("catalog/icons.json is out of sync with docs/admin-icon-library.md; run npm run taxonomy");
    process.exit(1);
  }
} else if (next !== raw) {
  fs.writeFileSync(catalogPath, next);
  console.log("Updated catalog/icons.json");
}
