// Derive section-specific Chinese display names for the transport taxonomy.
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const docPath = path.join(root, "docs", "library-transport-travel-icon.md");
const outputPath = path.join(root, "catalog", "transport.names.zh.json");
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
    console.error(`${relative} is out of sync with docs/library-transport-travel-icon.md; run npm run taxonomy`);
    process.exitCode = 1;
  } else {
    fs.writeFileSync(outputPath, next);
    console.log(`Updated ${relative} (${labels.size} transport keys).`);
  }
} else {
  console.log(`Transport names: ${labels.size} keys in sync.`);
}
