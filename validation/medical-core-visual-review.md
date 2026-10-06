# Medical Core 01-04 Visual Review

## Scope

- Manifest sections: 01 Healthcare Overview, 02 Human Anatomy, 03 Organs & Body Systems, 04 Bones & Joints.
- Planned keys: 67 (66 canonical, 1 alias).
- Newly authored definitions: 58; each reviewed in thin, light, regular, bold, fill and duotone.
- Reused existing canonical icons: medical, medical-cross, ambulance, first-aid-kit, health-check, heart, brain and skeleton.

## Evidence

- Weight and size sheets: `dist/visual-review/medical-core/chunks/chunk-01.png` through `chunk-04.png`.
- Light/dark duotone sheets: `dist/visual-review/medical-core/duotone/chunk-01.png` through `chunk-04.png`.
- Cross-domain 24px regular grid: `dist/visual-review/medical-core/mixed-grid.png`.
- Full editable HTML previews: `dist/author/140-medical-core-anatomy.html` and the corresponding HTML files beside each screenshot.

## Checks

- Regular at 16px: silhouettes and essential semantic markers remain visible.
- Weight progression: thin through bold retain negative space without clipping.
- Fill identity: the object remains the same icon; details use deliberate knockouts where required.
- Duotone: secondary surfaces remain visible on light and dark backgrounds.
- Family consistency: anatomy, organs and joints share the 24px Hertls grid, round caps and comparable optical weight.
- Cross-domain consistency: new icons do not appear imported, oversized or underweighted beside existing System, Media, Sports, Home and Industrial icons.

## Corrections made during review

- Restored clinical detail in doctor fill; separated thyroid and respiratory fill lobes.
- Reworked digestive and nervous systems from object-like/insect-like silhouettes into body-system diagrams.
- Preserved rib-cage negative space and differentiated all six joint locator icons at 16px.
- Rebuilt liver, pelvis and bone-density silhouettes after mixed-grid semantic collisions.
- Moved the lowest anatomy/joint points into the painted-bounds safe area after deterministic validation.
- Verified final duotone contrast and optical scale in both themes.

## Final result

- BLOCKER: 0
- MAJOR: 0
- MINOR: small isolated organs such as pancreas and gallbladder intentionally rely on their category/name at 16px; their 24px and 48px silhouettes remain distinct.
- Recommendation: pass to deterministic validation and package build.
