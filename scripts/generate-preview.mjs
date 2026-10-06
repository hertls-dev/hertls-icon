import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const catalog = JSON.parse(await fs.readFile(path.join(root, "catalog", "icons.json"), "utf8"));
const cards = [];

for (const [name, meta] of Object.entries(catalog.icons)) {
  for (const weight of meta.weights) {
    const svg = await fs.readFile(path.join(root, "icons", name, `${weight}.svg`), "utf8");
    cards.push(`<article class="card"><div class="stage">${svg}</div><strong>${meta.pascalName}</strong><span>${weight}</span></article>`);
  }
}

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/svg+xml" href="public/hertls-logo.svg" />
  <title>Hertls Icons Static Preview</title>
  <style>
    *{box-sizing:border-box}body{margin:0;font-family:Inter,ui-sans-serif,system-ui,sans-serif;background:#f4f2ec;color:#171717}.shell{max-width:1180px;margin:auto;padding:48px 24px 72px}.eyebrow{font-size:12px;letter-spacing:.18em;font-weight:700}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;margin-top:28px}.card{background:#fff;border:1px solid #ddd9cf;border-radius:18px;padding:16px}.stage{height:132px;display:grid;place-items:center;background:#faf9f5;border-radius:12px;margin-bottom:14px}.stage svg{width:72px;height:72px}.card strong,.card span{display:block}.card span{margin-top:4px;color:#777;text-transform:capitalize;font-size:13px}
  </style>
</head>
<body><main class="shell"><p class="eyebrow"><img src="public/hertls-logo.svg" alt="Hertls Logo" width="32" height="32" style="vertical-align:middle;margin-right:12px" />HERTLS / STATIC SVG PREVIEW</p><h1>24x24 expressive icon family</h1><p>This file is generated directly from <code>icons/</code> and requires no React runtime.</p><section class="grid">${cards.join("")}</section></main></body>
</html>`;

await fs.writeFile(path.join(root, "apps", "playground", "static-preview.html"), html);
console.log("Generated apps/playground/static-preview.html");
