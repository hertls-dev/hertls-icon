# Medical 09–12 Visual Review

Scope: Medical & Healthcare manifest sections 09–12 — Examination & Diagnosis, Medical Imaging, Laboratory Tests, and Samples & Collection.

## Batch

- Public manifest keys: 52
- New canonical author definitions: 48
- Existing direct or alias-backed keys: 4
- New SVG assets: 288 (48 canonical icons × 6 weights)
- Website-visible medical keys after the batch: 213 / 620

## Evidence

- Six-weight author sheet: `dist/visual-review/medical-diagnostics-labs/review.html`
- Six-weight PNG chunks: `dist/visual-review/medical-diagnostics-labs/chunks/chunk-01.png` through `chunk-04.png`
- Duotone light/dark sheets: `dist/visual-review/medical-diagnostics-labs/duotone/chunk-01.png` through `chunk-04.png`
- Cross-domain search grid: `dist/visual-review/medical-diagnostics-labs/mixed-grid.png`
- Hertls website, Medical expanded: `dist/visual-review/medical-diagnostics-labs/website-medical-expanded.png`
- Hertls website sections: `website-examination.png`, `website-imaging.png`, `website-laboratory.png`, and `website-samples.png`
- Hertls website alias searches: `website-search-clinical-examination.png` and `website-search-medical-centrifuge.png`
- Hertls website direct search: `website-search-pcr-test.png`
- Hertls website detail drawer: `website-x-ray-detail.png`
- Automated website evidence: `dist/visual-review/medical-diagnostics-labs/website-smoke.json`

## Review Coverage

Every new canonical definition was reviewed across thin, light, regular, bold, fill, duotone, bold@48, fill@48, duotone@48, and regular@16. Duotone was additionally reviewed at 24px and 48px on light and dark backgrounds. Representative icons from every section were placed in a mixed 24px regular grid with existing System, Media, Industrial, and Medical anchors.

Website verification covered the 5,335-entry total, the Medical top-level count of 213, all four section counts, all 52 manifest rows, alias-preserving Chinese search, direct Chinese search, canonical detail metadata, all six weight controls, and browser console/page errors.

## Repairs Made During Review

- Rebuilt `ct-scan` with a gantry and patient-bed silhouette so it no longer resembles a gender symbol.
- Rebuilt `radiology` as a circular three-sector radiation mark so it no longer resembles a bow or fan.
- Moved and contracted `ct-scan`, `medical-swab`, `pcr-test`, and `sample-rack` source geometry after deterministic painted-bounds failures.
- Preserved `clinical-examination` and `medical-centrifuge` as documented aliases while keeping one canonical drawing each.
- Added the canonical kebab-case key to the website detail drawer; the drawer now shows Chinese name, React component name, canonical name, category, weights, aliases, tags, and code example.

## Findings

- BLOCKER: 0
- MAJOR: 0
- MINOR: 0 unresolved

## Decision

PASS. The batch is visually consistent with the Hertls professional-neutral, soft-geometric system. Regular@16 remains identifiable, bold retains usable negative space, fill uses intentional silhouettes and knockouts, and duotone preserves a clear semantic primary/secondary hierarchy on light and dark backgrounds. Website category, search, alias, and detail behavior match the repository contract.
