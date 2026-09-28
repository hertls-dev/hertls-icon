export const ICON_WEIGHTS = [
  "thin",
  "light",
  "regular",
  "bold",
  "fill",
  "duotone",
] as const;

export type IconWeight = (typeof ICON_WEIGHTS)[number];

export type StrokeIconWeight = Exclude<IconWeight, "fill" | "duotone">;

export type IconTag =
  | "path"
  | "circle"
  | "ellipse"
  | "line"
  | "polyline"
  | "polygon"
  | "rect";

export type IconAttributeValue = string | number;
export type IconAttrs = Readonly<Record<string, IconAttributeValue>>;
export type IconNode = readonly (readonly [IconTag, IconAttrs])[];
export type WeightsMap = ReadonlyMap<IconWeight, IconNode>;

export const DEFAULT_STROKE_WIDTH: Readonly<Record<StrokeIconWeight, number>> = {
  thin: 1,
  light: 1.5,
  regular: 2,
  bold: 2.5,
};
