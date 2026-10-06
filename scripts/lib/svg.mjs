export const ICON_WEIGHTS = ["thin", "light", "regular", "bold", "fill", "duotone"];
export const ALLOWED_TAGS = new Set(["path", "circle", "ellipse", "line", "polyline", "polygon", "rect"]);

// Must stay in sync with DEFAULT_STROKE_WIDTH in packages/core/src/types.ts.
export const DEFAULT_STROKE_WIDTH = { thin: 1, light: 1.5, regular: 2, bold: 2.5 };

export function parseAttrs(input) {
  const attrs = {};
  const re = /([:\w-]+)=(?:"([^"]*)"|'([^']*)')/g;
  for (const match of input.matchAll(re)) {
    const key = match[1];
    const value = match[2] ?? match[3] ?? "";
    attrs[key] = /^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value) ? Number(value) : value;
  }
  return attrs;
}

export function parseRootAttrs(svg, file) {
  const svgOpen = svg.match(/<svg\b([^>]*)>/i);
  if (!svgOpen) throw new Error(`${file}: missing <svg>`);
  return parseAttrs(svgOpen[1]);
}

export function parseSvg(svg, file) {
  const rootAttrs = parseRootAttrs(svg, file);
  if (rootAttrs.viewBox !== "0 0 24 24") throw new Error(`${file}: viewBox must be 0 0 24 24`);

  const nodes = [];
  const tagRe = /<(path|circle|ellipse|line|polyline|polygon|rect)\b([^>]*)\/?\s*>/gi;
  for (const match of svg.matchAll(tagRe)) {
    nodes.push([match[1].toLowerCase(), parseAttrs(match[2])]);
  }
  if (!nodes.length) throw new Error(`${file}: no supported icon nodes found`);
  return { rootAttrs, nodes };
}

const COMPONENT_NAME_OVERRIDES = {
  stockout: "StockoutState",
};

export function toPascalCase(name) {
  if (COMPONENT_NAME_OVERRIDES[name]) return COMPONENT_NAME_OVERRIDES[name];
  const pascal = name.replace(/(^|-)([a-z0-9])/g, (_, __, ch) => ch.toUpperCase());
  // Every component is also exported as <Name>Icon. A literal "-icon" key therefore needs a
  // distinct component identifier or it collides with the base icon's convenience export.
  if (name.endsWith("-icon")) return `${pascal}Mark`;
  // Direct icon keys may follow established technical names such as 3d-camera or 5g-gateway.
  // Prefix numeric-leading component names so generated TypeScript identifiers stay valid.
  return /^\d/.test(pascal) ? `Icon${pascal}` : pascal;
}
