import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

import { parseSections, parseSeries } from "./lib/taxonomy.mjs";

const root = process.cwd();
const require = createRequire(import.meta.url);
const outputJson = path.join(root, "validation", "icon-library-coverage.json");
const outputMarkdown = path.join(root, "validation", "icon-library-coverage.md");
const checkOnly = process.argv.includes("--check");
let generatedAt = new Date().toISOString();
if (checkOnly && fs.existsSync(outputJson)) {
  try {
    const existing = JSON.parse(fs.readFileSync(outputJson, "utf8"));
    if (typeof existing.generated_at === "string") generatedAt = existing.generated_at;
  } catch {
    // The exact comparison below will report an invalid or stale artifact.
  }
}
const requiredWeights = ["thin", "light", "regular", "bold", "fill", "duotone"];

const domainConfigs = [
  { id: "system", label: "System & Product UI", priority: "ACTIVE", parent: "system", document: "docs/library-admin-icon.md", heading: "## ", series: true, assetType: "functional" },
  { id: "media", label: "Media & Creative", priority: "ACTIVE", parent: "media", document: "docs/library-media-icon.md", heading: "## ", textBlocks: true, assetType: "functional" },
  { id: "sports", label: "Sports & Fitness", priority: "ACTIVE", parent: "sports", document: "docs/library-sports-icon.md", heading: "# ", textBlocks: true, assetType: "functional" },
  { id: "home", label: "Home & Living", priority: "ACTIVE", parent: "home", document: "docs/library-home-icon.md", heading: "## ", assetType: "functional" },
  { id: "industrial", label: "Industrial & Manufacturing", priority: "ACTIVE", parent: "devices", document: "docs/library-industrial-equipment-icon.md", heading: "## ", assetType: "functional" },
  { id: "brands", label: "Brand Logos", priority: "ACTIVE", parent: "logos", document: "docs/library-brand-icon.md", heading: "### ", assetType: "brand" },
  { id: "medical", label: "Medical & Healthcare", priority: "P0", parent: "medical", document: "docs/library-medical-healthcare-icon.md", heading: "## ", assetType: "functional" },
  { id: "transport", label: "Transportation, Maps & Travel", priority: "P0", parent: "transport", document: "docs/library-transport-travel-icon.md", heading: "## ", assetType: "functional" },
  { id: "education", label: "Education, Knowledge & Science", priority: "P0", parent: "education", document: "docs/library-education-science-icon.md", heading: "## ", assetType: "functional" },
  { id: "nature", label: "Nature, Animals & Environment", priority: "P0", parent: "nature", document: "docs/library-nature-environment-icon.md", heading: "## ", assetType: "functional" },
  { id: "food", label: "Food, Beverage & Hospitality", priority: "P1", parent: "food", document: "docs/library-food-hospitality-icon.md", heading: "## ", assetType: "functional" },
  { id: "city", label: "City, Architecture & Public Services", priority: "P1", parent: "city", document: "docs/library-city-public-service-icon.md", heading: "## ", assetType: "functional" },
  { id: "people", label: "People, Occupations & Society", priority: "P1", parent: "people", document: "docs/library-people-society-icon.md", heading: "## ", assetType: "functional" },
  { id: "commerce", label: "Commerce, Finance & Logistics", priority: "P1", parent: "commerce", document: "docs/library-commerce-finance-icon.md", heading: "## ", assetType: "functional" },
  { id: "agriculture", label: "Agriculture, Forestry & Fisheries", priority: "P2", parent: "agriculture", document: "docs/library-agriculture-icon.md", heading: "## ", assetType: "functional" },
  { id: "fashion", label: "Fashion, Beauty & Personal Care", priority: "P2", parent: "fashion", document: "docs/library-fashion-beauty-icon.md", heading: "## ", assetType: "functional" },
  { id: "culture", label: "Culture, Arts & Events", priority: "P2", parent: "culture", document: "docs/library-culture-events-icon.md", heading: "## ", assetType: "functional" },
];

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8"));
}

const catalog = readJson("catalog/icons.json");
const brandCatalog = readJson("catalog/brands.json");
const generatedIndex = fs.readFileSync(path.join(root, "packages/react/src/icons/generated/index.ts"), "utf8");

const aliasOwners = new Map();
for (const meta of Object.values(catalog.icons)) {
  for (const alias of meta.aliases) {
    const owners = aliasOwners.get(alias) ?? [];
    owners.push(meta.name);
    aliasOwners.set(alias, owners);
  }
}

function loadAuthorDefinitions() {
  const files = [
    path.join(root, "scripts/author/icons.cjs"),
    ...fs
      .readdirSync(path.join(root, "scripts/author/sets"))
      .filter((file) => file.endsWith(".cjs"))
      .sort()
      .map((file) => path.join(root, "scripts/author/sets", file)),
  ];
  const definitions = new Set();
  for (const file of files) {
    const moduleValue = require(file);
    const list = Array.isArray(moduleValue) ? moduleValue : (moduleValue.defs ?? []);
    for (const definition of list) definitions.add(definition.name);
  }
  return definitions;
}

const authorDefinitions = loadAuthorDefinitions();

function functionalImplementation(name) {
  const meta = catalog.icons[name];
  if (!meta) return { assets: false, component: false, export: false };
  return {
    assets: requiredWeights.every((weight) => fs.existsSync(path.join(root, "icons", name, `${weight}.svg`))),
    component: fs.existsSync(path.join(root, "packages/react/src/icons/generated", `${meta.pascalName}.tsx`)),
    export: generatedIndex.includes(`export { ${meta.pascalName}, ${meta.pascalName} as ${meta.pascalName}Icon`),
  };
}

function addAdminSeries(sections, markdown) {
  const keysOf = new Map();
  for (const meta of Object.values(catalog.icons)) {
    for (const key of [meta.name, ...meta.aliases]) keysOf.set(key, [meta.name, ...meta.aliases]);
  }
  const sectionOf = (name) =>
    sections.find((section) => section.id.split("-").includes(name)) ??
    sections.find((section) => (keysOf.get(name) ?? [name]).some((key) => section.names.includes(key)));
  for (const { name, base } of parseSeries(markdown)) {
    const section = sectionOf(name) ?? sectionOf(base);
    if (section && !section.names.includes(name)) section.names.push(name);
  }
}

function emptyDomain(config) {
  return {
    id: config.id,
    label: config.label,
    priority: config.priority,
    document: config.document,
    registered: false,
    section_count: 0,
    document_rows: 0,
    unique_desired_keys: 0,
    duplicate_rows: 0,
    implemented_direct: 0,
    implemented_alias: 0,
    defined_not_built: 0,
    asset_incomplete: 0,
    package_missing: 0,
    site_missing: 0,
    missing: 0,
    invalid_input: 0,
    naming_conflicts: 0,
    six_weight_complete: 0,
    react_components: 0,
    react_exports: 0,
    website_visible_keys: 0,
    website_visible_sections: 0,
    status: "ABSENT",
    next_action: "create_manifest",
    problem_keys: [],
  };
}

function inspectDomain(config) {
  const absoluteDocument = path.join(root, config.document);
  if (!fs.existsSync(absoluteDocument)) return emptyDomain(config);

  const markdown = fs.readFileSync(absoluteDocument, "utf8");
  const sections = parseSections(markdown, config.parent, config.heading, config.textBlocks);
  if (config.series) addAdminSeries(sections, markdown);

  const rows = sections.flatMap((section) => section.names);
  const uniqueKeys = [...new Set(rows)];
  const validPattern = config.assetType === "brand" ? /^[a-z0-9][a-z0-9-]*$/ : /^[a-z][a-z0-9-]*$/;
  const invalidKeys = new Set(uniqueKeys.filter((key) => !validPattern.test(key)));
  const metrics = {
    implemented_direct: 0,
    implemented_alias: 0,
    defined_not_built: 0,
    asset_incomplete: 0,
    package_missing: 0,
    site_missing: 0,
    missing: 0,
    naming_conflicts: 0,
    six_weight_complete: 0,
    react_components: 0,
    react_exports: 0,
    website_visible_keys: 0,
  };
  const problemKeys = [];
  const resolvedKeys = new Set();

  for (const key of uniqueKeys) {
    if (invalidKeys.has(key)) {
      problemKeys.push({ key, status: "INVALID_INPUT" });
      continue;
    }

    if (config.assetType === "brand") {
      const direct = brandCatalog.brands[key];
      const owners = Object.values(brandCatalog.brands).filter((meta) => meta.aliases.includes(key));
      if (direct && fs.existsSync(path.join(root, "brands", `${key}.svg`))) {
        metrics.implemented_direct += 1;
        metrics.website_visible_keys += 1;
        resolvedKeys.add(key);
      } else if (owners.length === 1 && fs.existsSync(path.join(root, "brands", `${owners[0].name}.svg`))) {
        metrics.implemented_alias += 1;
        metrics.website_visible_keys += 1;
        resolvedKeys.add(key);
      } else if (owners.length > 1) {
        metrics.naming_conflicts += 1;
        problemKeys.push({ key, status: "NAMING_CONFLICT", owners: owners.map((owner) => owner.name) });
      } else {
        metrics.missing += 1;
        problemKeys.push({ key, status: "MISSING" });
      }
      continue;
    }

    const direct = catalog.icons[key];
    const owners = aliasOwners.get(key) ?? [];
    const sectionIds = sections.filter((section) => section.names.includes(key)).map((section) => section.id);

    if (direct) {
      const implementation = functionalImplementation(key);
      if (!implementation.assets) {
        metrics.asset_incomplete += 1;
        problemKeys.push({ key, status: "ASSET_INCOMPLETE" });
        continue;
      }
      metrics.six_weight_complete += 1;
      if (!implementation.component || !implementation.export) {
        metrics.package_missing += 1;
        if (implementation.component) metrics.react_components += 1;
        if (implementation.export) metrics.react_exports += 1;
        problemKeys.push({ key, status: "PACKAGE_MISSING" });
        continue;
      }
      metrics.react_components += 1;
      metrics.react_exports += 1;
      if (!sectionIds.some((id) => direct.categories.includes(id))) {
        metrics.site_missing += 1;
        problemKeys.push({ key, status: "SITE_MISSING" });
        continue;
      }
      metrics.implemented_direct += 1;
      metrics.website_visible_keys += 1;
      resolvedKeys.add(key);
      continue;
    }

    if (owners.length === 1) {
      const owner = owners[0];
      const implementation = functionalImplementation(owner);
      if (!implementation.assets) {
        metrics.asset_incomplete += 1;
        problemKeys.push({ key, status: "ASSET_INCOMPLETE", owner });
        continue;
      }
      if (!implementation.component || !implementation.export) {
        metrics.package_missing += 1;
        problemKeys.push({ key, status: "PACKAGE_MISSING", owner });
        continue;
      }
      if (!sectionIds.some((id) => catalog.icons[owner].categories.includes(id))) {
        metrics.site_missing += 1;
        problemKeys.push({ key, status: "SITE_MISSING", owner });
        continue;
      }
      metrics.implemented_alias += 1;
      metrics.website_visible_keys += 1;
      resolvedKeys.add(key);
      continue;
    }

    if (owners.length > 1) {
      metrics.naming_conflicts += 1;
      problemKeys.push({ key, status: "NAMING_CONFLICT", owners });
    } else if (authorDefinitions.has(key)) {
      metrics.defined_not_built += 1;
      problemKeys.push({ key, status: "DEFINED_NOT_BUILT" });
    } else {
      metrics.missing += 1;
      problemKeys.push({ key, status: "MISSING" });
    }
  }

  const registered = Boolean(catalog.categories[config.parent]) && sections.every((section) => catalog.categories[section.id]);
  const visibleSections = sections.filter((section) => section.names.some((name) => resolvedKeys.has(name))).length;
  let status = "COMPLETE";
  let nextAction = "none";

  if (!sections.length || invalidKeys.size) {
    status = "DOC_DRAFT";
    nextAction = "repair_manifest";
  } else if (!registered) {
    status = "MANIFEST_READY";
    nextAction = "register_taxonomy";
  } else if (
    metrics.missing ||
    metrics.defined_not_built ||
    metrics.asset_incomplete ||
    metrics.package_missing ||
    metrics.site_missing ||
    metrics.naming_conflicts
  ) {
    status = "IMPLEMENTATION_PARTIAL";
    nextAction = metrics.naming_conflicts
      ? "resolve_conflicts"
      : metrics.asset_incomplete
        ? "repair_assets"
        : metrics.package_missing
          ? "generate_package"
          : metrics.site_missing
            ? "integrate_site"
            : metrics.defined_not_built
              ? "build_definitions"
              : "author_missing";
  }

  return {
    id: config.id,
    label: config.label,
    priority: config.priority,
    document: config.document,
    registered,
    section_count: sections.length,
    document_rows: rows.length,
    unique_desired_keys: uniqueKeys.length,
    duplicate_rows: rows.length - uniqueKeys.length,
    ...metrics,
    invalid_input: invalidKeys.size,
    website_visible_sections: visibleSections,
    status,
    next_action: nextAction,
    problem_keys: problemKeys,
  };
}

function exactRegularGeometryGroups() {
  const groups = new Map();
  for (const name of fs.readdirSync(path.join(root, "icons"))) {
    const file = path.join(root, "icons", name, "regular.svg");
    if (!fs.existsSync(file)) continue;
    const hash = crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
    const names = groups.get(hash) ?? [];
    names.push(name);
    groups.set(hash, names);
  }
  return [...groups.entries()]
    .filter(([, names]) => names.length > 1)
    .map(([hash, names]) => ({ hash, names: names.sort() }))
    .sort((a, b) => b.names.length - a.names.length || a.names[0].localeCompare(b.names[0]));
}

function domainCoverage(domain) {
  if (!domain.unique_desired_keys) return 0;
  return Number((((domain.implemented_direct + domain.implemented_alias) / domain.unique_desired_keys) * 100).toFixed(2));
}

const domains = domainConfigs.map(inspectDomain);
for (const domain of domains) domain.coverage_percent = domainCoverage(domain);

const priorityOrder = { ACTIVE: 0, P0: 1, P1: 2, P2: 3 };
const nextDomain = domains
  .filter((domain) => domain.status !== "COMPLETE")
  .sort(
    (a, b) =>
      priorityOrder[a.priority] - priorityOrder[b.priority] ||
      domainConfigs.findIndex((config) => config.id === a.id) - domainConfigs.findIndex((config) => config.id === b.id),
  )[0];

const duplicateGeometry = exactRegularGeometryGroups();
const report = {
  schema: "hertls/icon-library-coverage/v1",
  generated_at: generatedAt,
  catalog: {
    functional_icons: Object.keys(catalog.icons).length,
    brand_logos: Object.keys(brandCatalog.brands).length,
  },
  summary: {
    domains_total: domains.length,
    domains_complete: domains.filter((domain) => domain.status === "COMPLETE").length,
    active_complete: domains.filter((domain) => domain.priority === "ACTIVE" && domain.status === "COMPLETE").length,
    planned_absent: domains.filter((domain) => domain.status === "ABSENT").length,
    exact_regular_geometry_duplicate_groups: duplicateGeometry.length,
  },
  domains,
  quality: {
    exact_regular_geometry_groups: duplicateGeometry,
  },
  next_domain: nextDomain?.id ?? null,
  next_action: nextDomain?.next_action ?? null,
};

function renderMarkdown(data) {
  const rows = data.domains
    .map(
      (domain) =>
        `| ${domain.id} | ${domain.priority} | ${domain.status} | ${domain.section_count} | ${domain.document_rows} | ${domain.unique_desired_keys} | ${domain.implemented_direct} | ${domain.implemented_alias} | ${domain.missing} | ${domain.asset_incomplete} | ${domain.package_missing} | ${domain.site_missing} | ${domain.website_visible_keys} | ${domain.coverage_percent}% | ${domain.next_action} |`,
    )
    .join("\n");
  const issueLines = data.domains
    .filter((domain) => domain.problem_keys.length)
    .map((domain) => {
      const sample = domain.problem_keys
        .slice(0, 20)
        .map((item) => `${item.key}:${item.status}`)
        .join(", ");
      return `- **${domain.id}:** ${sample}${domain.problem_keys.length > 20 ? ` (+${domain.problem_keys.length - 20} more)` : ""}`;
    })
    .join("\n");
  const duplicateLines = data.quality.exact_regular_geometry_groups
    .map((group) => `- ${group.names.join(" / ")}`)
    .join("\n");

  return `# Hertls Icon Library Coverage\n\n` +
    `Generated: ${data.generated_at}\n\n` +
    `## Summary\n\n` +
    `- Functional icons: **${data.catalog.functional_icons}**\n` +
    `- Brand logos: **${data.catalog.brand_logos}**\n` +
    `- Complete domains: **${data.summary.domains_complete}/${data.summary.domains_total}**\n` +
    `- Active domains complete: **${data.summary.active_complete}/6**\n` +
    `- Planned domains absent: **${data.summary.planned_absent}**\n` +
    `- Next domain: **${data.next_domain ?? "none"}**\n` +
    `- Next action: **${data.next_action ?? "none"}**\n\n` +
    `## Domains\n\n` +
    `| Domain | Priority | Status | Sections | Rows | Unique | Direct | Alias | Missing | Asset gap | Package gap | Site gap | Visible | Coverage | Next action |\n` +
    `|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|\n` +
    `${rows}\n\n` +
    `## Problem Keys\n\n` +
    `${issueLines || "- None in registered manifests."}\n\n` +
    `## Exact Regular-Geometry Groups\n\n` +
    `These groups require review. Some are valid aliases or intentional family reuse; others may need differentiated geometry.\n\n` +
    `${duplicateLines || "- None."}\n`;
}

const jsonOutput = `${JSON.stringify(report, null, 2)}\n`;
const markdownOutput = renderMarkdown(report);
if (checkOnly) {
  let stale = false;
  for (const [file, expected] of [[outputJson, jsonOutput], [outputMarkdown, markdownOutput]]) {
    if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== expected) {
      console.error(`${path.relative(root, file)} is out of date; run npm run coverage`);
      stale = true;
    }
  }
  if (stale) process.exitCode = 1;
} else {
  fs.mkdirSync(path.dirname(outputJson), { recursive: true });
  fs.writeFileSync(outputJson, jsonOutput);
  fs.writeFileSync(outputMarkdown, markdownOutput);
  console.log(`Coverage: ${report.summary.domains_complete}/${report.summary.domains_total} domains complete.`);
  console.log(`Next: ${report.next_domain ?? "none"} -> ${report.next_action ?? "none"}.`);
  console.log(`Wrote ${path.relative(root, outputJson)} and ${path.relative(root, outputMarkdown)}.`);
}
