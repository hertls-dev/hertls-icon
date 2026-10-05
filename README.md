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

`scripts/author/icons.cjs` defines icons once (regular stroke geometry, fill silhouette, duotone surface) and renders all six weights, including fill knockouts via path booleans. More definitions live in `scripts/author/sets/*.cjs`; `withBadge` and `withSlash` compose variants such as `user-add` or `bell-off`. Synonyms are catalog aliases (exported as components too), never second drawings.

```bash
npm run author                 # create defined icons that don't exist yet in icons/
npm run author -- trash edit   # rewrite these icons from their definitions
npm run author -- --preview sets/20-actions.cjs   # review sheet only, writes nothing else
```

Existing icons are only overwritten when named. Catalog entries are added for new icons only, so categories and tags edited later are kept. Review every weight in `dist/author/sheet.html`, then run `npm run generate` and `npm run validate`.

Category sections come from the plan docs: `system` from `docs/system-icon-library.md`, `media` from `docs/media-icon-library.md`, `sports` from `docs/sports-icon-library.md` and `logos` (brand logos) from `docs/brand-icon-library.md`. `npm run taxonomy` (also run by `npm run author`) files each icon under every section that lists its name or an alias, and `npm run validate` fails if the catalog is out of sync. Brand sections only match brand logos (`catalog/brands.json`), so UI icons such as `x` or `signal` never become brand logos.

## Brand logos

Third-party logos are kept apart from the weighted icon family, as `docs/brand-icon-library.md` requires: `brands/<name>.svg` holds the official mark (one 24×24 path, never redrawn), `catalog/brands.json` records its title, official colour, source and usage guidelines, and React renders it with `BrandIcon`.

```tsx
import { BrandIcon } from "@hertls/icons-react";

<BrandIcon name="github" size={24} />                // official colour
<BrandIcon name="github" mode="monochrome" />        // currentColor, only where the brand allows it
```

`npm run brands` imports every doc name that the [simple-icons](https://simpleicons.org) package covers (its marks are traced from each brand's official assets; check each brand's guidelines before use), then files them into sections and regenerates `BrandIcon` data. Brands without an entry there stay as placeholders until an official SVG is added to `brands/` with a catalog entry by hand.

## HTML rendering

The React playground mounts through `apps/playground/index.html`. `IconBase` renders icons as inline SVG, so the browser DOM contains real `<svg>` and child geometry nodes rather than `<img>` tags.

For a zero-dependency visual check, run `npm run generate` and open `apps/playground/static-preview.html` directly in a browser.
