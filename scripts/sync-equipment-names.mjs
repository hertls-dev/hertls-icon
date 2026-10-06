// Derive section-specific Chinese display names for the industrial equipment taxonomy.
//
// Two source keys intentionally appear in more than one section with different Chinese labels
// (spinning-machine and commissioning). Preserve both source meanings in display order instead
// of silently choosing one global translation.
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const docPath = path.join(root, "docs", "library-industrial-equipment-icon.md");
const outputPath = path.join(root, "catalog", "equipment.names.zh.json");
const markdown = fs.readFileSync(docPath, "utf8");
const labels = new Map();

for (const match of markdown.matchAll(/^-\s+(.+?)\s*\/\s*`([a-z0-9-]+)`\s*$/gm)) {
  const label = match[1].trim();
  const name = match[2];
  const list = labels.get(name) ?? [];
  if (!list.includes(label)) list.push(label);
  labels.set(name, list);
}

const data = {
  icons: Object.fromEntries([...labels].map(([name, values]) => [name, values.join(" / ")])),
};
const next = `${JSON.stringify(data, null, 2)}\n`;
const before = fs.existsSync(outputPath) ? fs.readFileSync(outputPath, "utf8") : "";

if (before !== next) {
  const relative = path.relative(root, outputPath);
  if (process.argv.includes("--check")) {
    console.error(`${relative} is out of sync with docs/library-industrial-equipment-icon.md; run npm run taxonomy`);
    process.exitCode = 1;
  } else {
    fs.writeFileSync(outputPath, next);
    console.log(`Updated ${relative} (${labels.size} equipment keys).`);
  }
} else {
  console.log(`Equipment names: ${labels.size} keys in sync.`);
}
