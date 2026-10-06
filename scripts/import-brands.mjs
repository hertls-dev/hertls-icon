// Imports brand logos for docs/library-brand-icon.md from the simple-icons package, whose
// SVGs are traced from each brand's official assets and carry the official brand colour.
// Logos are never redrawn here: the path data is copied as-is.
//
//   node scripts/import-brands.mjs    write brands/<name>.svg and catalog/brands.json
//
// Doc names map to simple-icons slugs by normalised name/title, plus the overrides below.
// Doc names with no simple-icons entry (removed at the brand's request, or never added)
// stay as planned placeholders until official SVGs are added to brands/ by hand. Logos taken
// from an older simple-icons release count as hand-added (origin "simple-icons@<version>/<slug>").
// Where a brand only publishes raster logos, its official PNG is machine-traced (potrace) into the
// 24x24 path, never redrawn; such origins end in ", traced".
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { parseSections } from "./lib/taxonomy.mjs";

const root = process.cwd();
const docPath = path.join(root, "docs", "library-brand-icon.md");
const brandsDir = path.join(root, "brands");
const catalogPath = path.join(root, "catalog", "brands.json");
const si = JSON.parse(fs.readFileSync(path.join(root, "node_modules", "simple-icons", "data", "simple-icons.json"), "utf8"));
const siIcons = Array.isArray(si) ? si : si.icons;

/** Doc name -> simple-icons slug where the names differ. */
const SLUGS = {
  weibo: "sinaweibo",
  dianping: "dazhongdianping",
  chrome: "googlechrome",
  "arc-browser": "arc",
  "qq-zone": "qzone",
  "apple-tv-plus": "appletv",
};
/** Doc names that are the same mark as another brand: alias -> brand. */
const ALIASES = {
  twitter: "x", // rebranded; simple-icons lists Twitter as an aka of X
  "google-g": "google", // the Google logo in simple-icons is the G mark
  douyin: "tiktok", // Douyin and TikTok share the same note mark
  mi: "xiaomi", // Xiaomi's "mi" mark is the Xiaomi logo
  jianying: "capcut", // 剪映 uses the same glyph as CapCut
  "weibo-video": "weibo", // weibo.com/tv uses the Weibo logo
  "yahoo-news": "yahoo", // Yahoo News is the Yahoo wordmark plus "news"
  "baidu-tieba": "tieba", // the doc lists 百度贴吧 under both names
  "dragonfly-fm": "qingting-fm", // Dragonfly FM is 蜻蜓FM's English name
};

const norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "");
const bySlug = new Map(siIcons.map((icon) => [icon.slug, icon]));
const byTitle = new Map(siIcons.map((icon) => [norm(icon.title), icon]));
const find = (name) => bySlug.get(SLUGS[name] ?? norm(name)) ?? (SLUGS[name] ? undefined : byTitle.get(norm(name)));
const toPascal = (name) => name.split("-").map((p) => p[0].toUpperCase() + p.slice(1)).join("");

const docNames = [...new Set(parseSections(fs.readFileSync(docPath, "utf8"), "logos", "### ").flatMap((s) => s.names))];
const previous = fs.existsSync(catalogPath) ? JSON.parse(fs.readFileSync(catalogPath, "utf8")).brands : {};

const brands = {};
const missing = [];
for (const name of docNames) {
  if (ALIASES[name]) continue;
  const icon = find(name);
  if (!icon) {
    missing.push(name);
    continue;
  }
  const svgPath = path.join(root, "node_modules", "simple-icons", "icons", `${icon.slug}.svg`);
  fs.mkdirSync(brandsDir, { recursive: true });
  fs.copyFileSync(svgPath, path.join(brandsDir, `${name}.svg`));
  brands[name] = {
    name,
    pascalName: toPascal(name),
    title: icon.title,
    hex: `#${icon.hex}`,
    source: icon.source,
    ...(icon.guidelines ? { guidelines: icon.guidelines } : {}),
    ...(icon.license ? { license: icon.license } : {}),
    origin: `simple-icons/${icon.slug}`,
    aliases: [],
    categories: previous[name]?.categories ?? [],
  };
}
// Hand-added official SVGs (brands/<name>.svg with an entry already in the catalog) are kept.
for (const [name, meta] of Object.entries(previous)) {
  if (!brands[name] && !meta.origin?.startsWith("simple-icons/")) brands[name] = meta;
}
// After the hand-added logos, so an alias can point at one of them too.
for (const [alias, target] of Object.entries(ALIASES)) {
  if (brands[target] && !brands[target].aliases.includes(alias)) brands[target].aliases.push(alias);
}

const sorted = Object.fromEntries(Object.entries(brands).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(catalogPath, `${JSON.stringify({ version: "0.1.0", brands: sorted }, null, 2)}\n`);
console.log(`Imported ${Object.keys(sorted).length} brand logos (${Object.keys(ALIASES).length} doc names are aliases).`);
const planned = missing.filter((name) => !sorted[name]);
console.log(`No logo yet for ${planned.length} doc names (planned): ${planned.join(", ")}`);
