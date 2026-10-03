# Validation Results

Last run: 2026-10-03, Node 25.9.0, npm 11.19.0.

- `npm ci` — pass
- `npm run build` (validate → generate → `tsc --noEmit` → `vite build`) — pass
- `node scripts/validate-icons.mjs` — pass (1 icon, 6 SVG weights)
- Regenerating `packages/react/src/icons/generated/` and `apps/playground/static-preview.html` produces no diff (deterministic)

Validator negative checks (each correctly rejected):

- catalog fails `schemas/catalog.schema.json`
- `pascalName` not derived from `name`, or colliding with another icon
- stroke-weight root `stroke-width` differs from its default token
- root `width`/`height` not 24
- `fill` source renders stroke only
- SVG file or icon directory on disk that the catalog does not declare

React runtime checks (server-rendered):

- `aria-label` / `aria-labelledby` / `title` → `role="img"`; none → `aria-hidden="true"`
- `strokeWidth` overrides stroke weights and duotone primary strokes
- duotone secondary opacity: `secondaryOpacity` prop → source `opacity` → 0.2
- `mirrored` composes with a user-supplied `style.transform`
