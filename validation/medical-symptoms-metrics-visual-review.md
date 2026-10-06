# Medical 05–08 Visual Review

Scope: Medical & Healthcare manifest sections 05–08 — Symptoms, Diseases & Conditions, Vital Signs, and Health Metrics.

## Batch

- Public manifest keys: 60
- New canonical author definitions: 44
- Reused or alias-backed keys: 16
- New SVG assets: 264 (44 canonical icons × 6 weights)
- Website-visible medical keys after the batch: 163 / 620

## Evidence

- Six-weight author sheet: `dist/visual-review/medical-symptoms-metrics/review.html`
- Six-weight PNG chunks: `dist/visual-review/medical-symptoms-metrics/chunks/chunk-01.png` through `chunk-04.png`
- Duotone light/dark sheets: `dist/visual-review/medical-symptoms-metrics/duotone/chunk-01.png` through `chunk-04.png`
- Cross-domain search grid: `dist/visual-review/medical-symptoms-metrics/mixed-grid.png`
- Hertls website, Medical expanded: `dist/visual-review/medical-symptoms-metrics/website-medical-expanded.png`
- Hertls website, Symptoms 18/18: `dist/visual-review/medical-symptoms-metrics/website-symptoms.png`
- Hertls website, Chinese search for 发热: `dist/visual-review/medical-symptoms-metrics/website-search-fever.png`

## Review Coverage

Every new canonical definition was reviewed across thin, light, regular, bold, fill, duotone, bold@48, fill@48, duotone@48, and regular@16. Duotone was additionally reviewed at 24px and 48px on light and dark backgrounds. Representative icons from every section were placed in a mixed 24px regular grid with System, Media, Sports, Home, and Industrial icons.

Website verification covered the Medical top-level count, all section counts, sections 05–08, alias-backed entries, Chinese display names, and Chinese search.

## Repairs Made During Review

- Replaced emoji-like dizziness, depression, and anxiety constructions with neutral clinical profile metaphors.
- Replaced protection-like infection geometry with an infected tissue patch and germ marker.
- Replaced generic sun-like swelling geometry with a swollen limb and outward pressure arrows.
- Added intentional fill knockouts to chest-pain and abdominal-pain.
- Rebuilt capillary-refill as a finger plus time badge.
- Rebuilt cholesterol as an asymmetric vessel cross-section with plaque.
- Removed a duplicate `sore throat` catalog tag found by deterministic validation.

## Findings

- BLOCKER: 0
- MAJOR: 0
- MINOR: 0 unresolved

## Decision

PASS. The batch is visually consistent with the Hertls soft-geometric, professional-neutral system. Regular@16 remains identifiable, bold retains usable negative space, fill remains semantically aligned with stroke forms, and duotone preserves a clear primary/secondary hierarchy on both themes.
