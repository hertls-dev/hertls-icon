# Hertls Icons

Hertls Icons is a 24x24 expressive icon family with six visual weights:

- thin
- light
- regular
- bold
- fill
- duotone

The source of truth is `icons/`. React components are generated from source SVGs and rendered as inline `<svg>` elements in HTML.

## Architecture

```text
icons/<name>/<weight>.svg
          |
          v
catalog/icons.json
          |
          v
scripts/generate-icons.mjs
          |
          v
packages/react/src/icons/generated
          |
          v
IconBase + WeightsMap
          |
          v
apps/playground/index.html -> React -> inline SVG DOM
```

## Start

```bash
npm install
npm run dev
```

Open the URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Validate icon sources

```bash
npm run validate
```

## Add an icon

1. Create `icons/<icon-name>/`.
2. Add `thin.svg`, `light.svg`, `regular.svg`, `bold.svg`, `fill.svg`, and `duotone.svg`.
3. Add the icon to `catalog/icons.json`.
4. Run `npm run generate`.
5. Run `npm run validate`.

Stroke weights render with fixed default stroke widths (thin 1, light 1.5, regular 2, bold 2.5). A source SVG's root `stroke-width` must match its weight's value, or validation fails. To get a different visual weight, change the geometry, not the stroke width.

Never edit files under `packages/react/src/icons/generated/` manually.

Every icon is exported twice, as `<Name>` and `<Name>Icon` (for example `Image` and `ImageIcon`), so names that match browser globals can be imported without shadowing them.

## Author icons from geometry definitions

`scripts/author/icons.cjs` defines icons once (regular stroke geometry, fill silhouette, duotone surface) and renders all six weights, including fill knockouts via path booleans.

```bash
npm run author                 # create defined icons that don't exist yet in icons/
npm run author -- trash edit   # rewrite these icons from their definitions
```

Existing icons are only overwritten when named. Catalog entries are added for new icons only, so categories and tags edited later are kept. Review every weight in `dist/author/sheet.html`, then run `npm run generate` and `npm run validate`.

## HTML rendering

The React playground mounts through `apps/playground/index.html`. `IconBase` renders icons as inline SVG, so the browser DOM contains real `<svg>` and child geometry nodes rather than `<img>` tags.

For a zero-dependency visual check, run `npm run generate` and open `apps/playground/static-preview.html` directly in a browser.
