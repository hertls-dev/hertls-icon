// Parsers for the plan docs (docs/*-icon-library.md), shared by the taxonomy and import scripts.

/**
 * Numbered "<heading>N. Title" blocks with "- name" lists, plus lines of ```text blocks when
 * `textBlocks` is set (docs whose text blocks are examples leave it off). Blocks without names
 * are skipped.
 */
export function parseSections(markdown, parent, heading = "## ", textBlocks = false) {
  const sections = [];
  for (const block of markdown.split(`\n${heading}`)) {
    const title = block.split("\n", 1)[0].trim();
    const match = /^(\d+)\.\s+(.+)$/.exec(title);
    if (!match) continue;
    // "- home", or bilingual "- 主页 / `home`".
    const bullets = [...block.matchAll(/^- (?:.* \/ `([a-z0-9-]+)`|([a-z0-9-]+))\s*$/gm)].map((m) => m[1] ?? m[2]);
    const listed = !textBlocks ? [] : [...block.matchAll(/```text\n([\s\S]*?)```/g)].flatMap((m) =>
      m[1].split("\n").map((s) => s.trim()).filter((s) => /^[a-z0-9][a-z0-9-]*$/.test(s)),
    );
    const names = [...bullets, ...listed];
    if (!names.length) continue;
    // "Search & Query 搜索查询" / "DRM 与安全 DRM & Security" -> "<English> <中文>". The Chinese
    // part runs through the last CJK character when English follows it, else from the first.
    const text = match[2].trim();
    const cjk = [...text.matchAll(/[^\x00-\x7f]/g)].map((m) => m.index);
    const last = cjk.at(-1) ?? -1;
    // "通用体育 / General Sports": the slash only separates the two halves.
    const [chinese, english] = (
      !cjk.length
        ? ["", text]
        : text.slice(last + 1).trim()
          ? [text.slice(0, last + 1), text.slice(last + 1)]
          : [text.slice(cjk[0]), text.slice(0, cjk[0])]
    ).map((part) => part.trim().replace(/^\/\s*|\s*\/$/g, ""));
    const label = chinese ? `${english} ${chinese}` : english;
    // Ids are namespaced under the parent: "search-query" -> "system-search-query".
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
