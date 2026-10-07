import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

import { parseSections } from "./lib/taxonomy.mjs";

const root = process.cwd();
const require = createRequire(import.meta.url);
const weights = ["thin", "light", "regular", "bold", "fill", "duotone"];
const manifestPath = path.join(root, "docs", "library-transport-travel-icon.md");
const catalog = JSON.parse(fs.readFileSync(path.join(root, "catalog", "icons.json"), "utf8"));
const transportNames = JSON.parse(fs.readFileSync(path.join(root, "catalog", "transport.names.zh.json"), "utf8"));
const generatedIndex = fs.readFileSync(path.join(root, "packages", "react", "src", "icons", "generated", "index.ts"), "utf8");
const playgroundIconsSource = fs.readFileSync(path.join(root, "apps", "playground", "src", "lib", "icons.ts"), "utf8");
const playgroundAppSource = fs.readFileSync(path.join(root, "apps", "playground", "src", "App.tsx"), "utf8");
const completedSectionCount = 24;
const scope = `01-${String(completedSectionCount).padStart(2, "0")}`;
const sections = parseSections(fs.readFileSync(manifestPath, "utf8"), "transport", "## ").slice(0, completedSectionCount);

const authorDefinitions = new Set();
for (const file of [
  path.join(root, "scripts", "author", "icons.cjs"),
  ...fs.readdirSync(path.join(root, "scripts", "author", "sets")).filter((name) => name.endsWith(".cjs")).sort().map((name) => path.join(root, "scripts", "author", "sets", name)),
]) {
  const moduleValue = require(file);
  for (const definition of (Array.isArray(moduleValue) ? moduleValue : moduleValue.defs ?? [])) authorDefinitions.add(definition.name);
}

const aliasOwners = new Map();
for (const meta of Object.values(catalog.icons)) {
  for (const alias of meta.aliases) {
    const owners = aliasOwners.get(alias) ?? [];
    owners.push(meta.name);
    aliasOwners.set(alias, owners);
  }
}

const problems = [];
let direct = 0;
let alias = 0;

for (const [file, source, fragment] of [
  ["apps/playground/src/lib/icons.ts", playgroundIconsSource, "catalog/transport.names.zh.json"],
  ["apps/playground/src/lib/icons.ts", playgroundIconsSource, 'isDomainSection(sectionId, "transport")'],
  ["apps/playground/src/lib/icons.ts", playgroundIconsSource, "ZH_TRANSPORT[key]"],
  ["apps/playground/src/App.tsx", playgroundAppSource, "transport: CarIcon"],
  ["apps/playground/src/App.tsx", playgroundAppSource, "availableManifestKeyCount"],
]) {
  if (!source.includes(fragment)) problems.push(`${file}: missing ${fragment}`);
}

for (const section of sections) {
  const registry = catalog.categories[section.id];
  if (!registry) {
    problems.push(`${section.id}: category missing`);
    continue;
  }
  if (registry.parent !== "transport") problems.push(`${section.id}: parent is ${registry.parent ?? "missing"}`);
  if (JSON.stringify(registry.members ?? []) !== JSON.stringify(section.names)) {
    problems.push(`${section.id}: manifest and catalog member order differ`);
  }

  for (const key of section.names) {
    let canonical = key;
    if (catalog.icons[key]) {
      direct += 1;
    } else {
      const owners = aliasOwners.get(key) ?? [];
      if (owners.length !== 1) {
        problems.push(`${section.id}/${key}: expected one alias owner, found ${owners.length}`);
        continue;
      }
      [canonical] = owners;
      alias += 1;
    }

    const meta = catalog.icons[canonical];
    if (!authorDefinitions.has(canonical)) problems.push(`${section.id}/${key}: ${canonical} has no author definition`);
    if (!meta.categories.includes(section.id)) {
      problems.push(`${section.id}/${key}: ${canonical} is not filed in the section`);
    }
    for (const weight of weights) {
      if (!fs.existsSync(path.join(root, "icons", canonical, `${weight}.svg`))) {
        problems.push(`${section.id}/${key}: missing ${canonical}/${weight}.svg`);
      }
    }
    const componentPath = path.join(root, "packages", "react", "src", "icons", "generated", `${meta.pascalName}.tsx`);
    if (!fs.existsSync(componentPath)) problems.push(`${section.id}/${key}: missing ${meta.pascalName}.tsx`);
    if (!generatedIndex.includes(`export { ${meta.pascalName}, ${meta.pascalName} as ${meta.pascalName}Icon`)) {
      problems.push(`${section.id}/${key}: missing React export for ${meta.pascalName}`);
    }
    if (typeof transportNames.icons[key] !== "string" || !transportNames.icons[key].trim()) {
      problems.push(`${section.id}/${key}: missing Chinese display name`);
    }
  }
}

const total = sections.reduce((sum, section) => sum + section.names.length, 0);
if (problems.length) {
  console.error(`Transport ${scope} failed: ${problems.length} problem(s).`);
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}

console.log(`Transport ${scope}: ${total}/${total} keys ready (${direct} direct, ${alias} alias).`);
console.log(`Assets: ${new Set(sections.flatMap((section) => section.names.map((key) => catalog.icons[key]?.name ?? aliasOwners.get(key)?.[0]))).size} canonical icons, six weights each.`);
console.log("Catalog sections, React exports, Chinese names and Playground transport search/category wiring are in sync.");
