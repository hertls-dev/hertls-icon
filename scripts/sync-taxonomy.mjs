// Derives the sub-categories of the doc-driven top-level categories from their plan docs and
// files each icon under the sections that list it:
//
//   system  <- docs/admin-icon-library.md  (sections list names as "- name" bullets)
//   media   <- docs/media-icon-library.md  (sections list names in a ```text block)
//
//   node scripts/sync-taxonomy.mjs           update catalog/icons.json
//   node scripts/sync-taxonomy.mjs --check   exit 1 if the catalog is out of sync
//
// A section lists an icon when it names the icon or one of its aliases. Doc sections are
// authoritative for `<parent>-*` categories; other top-level categories are left alone.
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const catalogPath = path.join(root, "catalog", "icons.json");
const TAXONOMIES = [
  { parent: "system", doc: "admin-icon-library.md" },
  { parent: "media", doc: "media-icon-library.md" },
];

export function parseSections(markdown, parent) {
  const sections = [];
  for (const block of markdown.split(/\n## /)) {
    const title = block.split("\n", 1)[0].trim();
    const match = /^(\d+)\.\s+(.+)$/.exec(title);
    if (!match) continue;
    // "Search & Query 搜索查询" / "DRM 与安全 DRM & Security" -> "<English> <中文>". The Chinese
    // part runs through the last CJK character when English follows it, else from the first.
    const heading = match[2].trim();
    const cjk = [...heading.matchAll(/[^\x00-\x7f]/g)].map((m) => m.index);
    const last = cjk.at(-1) ?? -1;
    const [chinese, english] = !cjk.length
      ? ["", heading]
      : heading.slice(last + 1).trim()
        ? [heading.slice(0, last + 1).trim(), heading.slice(last + 1).trim()]
        : [heading.slice(cjk[0]).trim(), heading.slice(0, cjk[0]).trim()];
    const label = chinese ? `${english} ${chinese}` : english;
    const slug = english.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const bullets = [...block.matchAll(/^- ([a-z0-9-]+)\s*$/gm)].map((m) => m[1]);
    const listed = [...block.matchAll(/```text\n([\s\S]*?)```/g)].flatMap((m) =>
      m[1].split("\n").map((s) => s.trim()).filter((s) => /^[a-z0-9][a-z0-9-]*$/.test(s)),
    );
    sections.push({
      id: `${parent}-${slug}`,
      label,
      description: `${match[1].padStart(2, "0")} · ${english}`,
      names: [...bullets, ...listed],
    });
  }
  return sections;
}

/**
 * The admin doc's "组合变体策略" chapter lists series like order / order-add / order-refund in
 * code blocks. Each variant joins the section that lists its base (the longest series member it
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

const raw = fs.readFileSync(catalogPath, "utf8");
const catalog = JSON.parse(raw);

// Section lookup by any icon key (name or alias), so a base like "customer" (an alias of user)
// resolves to the section that lists the user icon.
const keysOf = new Map();
for (const meta of Object.values(catalog.icons)) for (const k of [meta.name, ...meta.aliases]) keysOf.set(k, [meta.name, ...meta.aliases]);

const taxonomies = TAXONOMIES.map(({ parent, doc }) => {
  const markdown = fs.readFileSync(path.join(root, "docs", doc), "utf8");
  const sections = parseSections(markdown, parent);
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
  return { parent, doc, sections, docNames };
});

const isChildOf = (id, parent) => catalog.categories[id]?.parent === parent || id.startsWith(`${parent}-`);
const isDocChild = (id) => taxonomies.some(({ parent }) => isChildOf(id, parent));

// Rebuild the registry: section children go right after their parent, in doc order.
const categories = {};
for (const [id, meta] of Object.entries(catalog.categories)) {
  if (isDocChild(id)) continue;
  categories[id] = meta;
  const taxonomy = taxonomies.find(({ parent }) => parent === id);
  if (!taxonomy) continue;
  for (const section of taxonomy.sections) {
    const existing = catalog.categories[section.id];
    categories[section.id] = {
      label: existing?.label ?? section.label,
      description: existing?.description ?? section.description,
      parent: id,
      // Doc order; entries may be icon names or aliases, and may not be drawn yet.
      members: [...new Set(section.names)],
    };
  }
}
for (const { parent } of taxonomies) if (!categories[parent]) throw new Error(`catalog has no "${parent}" category`);

const report = [];
for (const { parent, doc, sections, docNames } of taxonomies) {
  const orphans = [];
  const covered = new Set();
  for (const meta of Object.values(catalog.icons)) {
    const keys = new Set([meta.name, ...meta.aliases]);
    const found = sections.filter((s) => s.names.some((n) => keys.has(n))).map((s) => s.id);
    for (const s of sections) for (const n of s.names) if (keys.has(n)) covered.add(n);
    const others = meta.categories.filter((id) => id !== parent && !isChildOf(id, parent));
    const wasHere = meta.categories.some((id) => id === parent || isChildOf(id, parent));
    if (found.length) meta.categories = [...others, ...found];
    else if (wasHere) {
      orphans.push(meta.name);
      meta.categories = [...others, parent];
    }
  }
  const allNames = new Set(sections.flatMap((s) => s.names));
  const seriesCount = [...allNames].filter((n) => !docNames.has(n)).length;
  report.push(
    `Taxonomy ${parent} (docs/${doc}): ${sections.length} sections, ${covered.size}/${allNames.size} names covered` +
      (seriesCount ? ` (${docNames.size} section names + ${seriesCount} series variants).` : "."),
  );
  if (orphans.length) report.push(`  Not in the doc (still filed under "${parent}"): ${orphans.join(", ")}`);
}
catalog.categories = categories;

const next = `${JSON.stringify(catalog, null, 2)}\n`;
console.log(report.join("\n"));

if (process.argv.includes("--check")) {
  if (next !== raw) {
    console.error("catalog/icons.json is out of sync with the plan docs; run npm run taxonomy");
    process.exit(1);
  }
} else if (next !== raw) {
  fs.writeFileSync(catalogPath, next);
  console.log("Updated catalog/icons.json");
}
