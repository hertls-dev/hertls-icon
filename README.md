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

Never edit files under `packages/react/src/icons/generated/` manually.

## HTML rendering

The React playground mounts through `apps/playground/index.html`. `IconBase` renders icons as inline SVG, so the browser DOM contains real `<svg>` and child geometry nodes rather than `<img>` tags.

For a zero-dependency visual check, run `npm run generate` and open `apps/playground/static-preview.html` directly in a browser.
