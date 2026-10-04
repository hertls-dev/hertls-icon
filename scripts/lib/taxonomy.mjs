// Parsers for the plan docs (docs/*-icon-library.md), shared by the taxonomy and import scripts.

/** Numbered "<heading>N. Title" blocks with "- name" lists; blocks without names are skipped. */
export function parseSections(markdown, parent, heading = "## ") {
  const sections = [];
  for (const block of markdown.split(`\n${heading}`)) {
    const title = block.split("\n", 1)[0].trim();
    const match = /^(\d+)\.\s+(.+)$/.exec(title);
    if (!match) continue;
    const names = [...block.matchAll(/^- ([a-z0-9-]+)\s*$/gm)].map((m) => m[1]);
    if (!names.length) continue;
    const label = match[2].trim();
    // "Search & Query 搜索查询" -> "search-query"; ids are namespaced under the parent.
    const english = label.replace(/[^\x00-\x7f]/g, " ").trim();
    const slug = english.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    sections.push({ id: `${parent}-${slug}`, label, description: `${match[1].padStart(2, "0")} · ${english}`, names });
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
