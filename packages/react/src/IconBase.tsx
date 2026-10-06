import * as React from "react";
import {
  DEFAULT_STROKE_WIDTH,
  type IconNode,
  type IconWeight,
  type WeightsMap,
} from "@hertls/icons-core";

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, "color"> {
  size?: number | string;
  color?: string;
  weight?: IconWeight;
  strokeWidth?: number;
  /** Line ends for stroke weights and the duotone outline; the icons are drawn with round caps. */
  strokeLinecap?: "butt" | "round" | "square";
  /** Corner joins for stroke weights and the duotone outline; the icons are drawn with round joins. */
  strokeLinejoin?: "miter" | "round" | "bevel";
  mirrored?: boolean;
  secondaryColor?: string;
  secondaryOpacity?: number;
  title?: string;
}

interface IconBaseProps extends IconProps {
  weights: WeightsMap;
}

const STROKE_WEIGHTS = new Set<IconWeight>(["thin", "light", "regular", "bold"]);
const DEFAULT_SECONDARY_OPACITY = 0.2;

const ATTRIBUTE_MAP: Record<string, string> = {
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "fill-rule": "fillRule",
  "clip-rule": "clipRule",
  "data-layer": "data-layer",
};

function toReactProps(attrs: Readonly<Record<string, string | number>>) {
  return Object.fromEntries(
    Object.entries(attrs).map(([key, value]) => [ATTRIBUTE_MAP[key] ?? key, value]),
  );
}

export const IconBase = React.forwardRef<SVGSVGElement, IconBaseProps>(
  (
    {
      weights,
      size = "1em",
      color = "currentColor",
      weight = "regular",
      strokeWidth,
      strokeLinecap,
      strokeLinejoin,
      mirrored = false,
      secondaryColor,
      secondaryOpacity,
      title,
      children,
      style,
      ...rest
    },
    ref,
  ) => {
    const nodes: IconNode = weights.get(weight) ?? weights.get("regular") ?? [];
    const isStrokeWeight = STROKE_WEIGHTS.has(weight);
    const resolvedStrokeWidth = isStrokeWeight
      ? strokeWidth ?? DEFAULT_STROKE_WIDTH[weight as keyof typeof DEFAULT_STROKE_WIDTH]
      : undefined;

    const mergedStyle: React.CSSProperties = {
      ...style,
      ...(mirrored
        ? {
            transform: style?.transform ? `${style.transform} scaleX(-1)` : "scaleX(-1)",
            transformOrigin: style?.transformOrigin ?? "center",
          }
        : {}),
    };

    const hasAccessibleName = Boolean(title || rest["aria-label"] || rest["aria-labelledby"]);
    const ariaProps = hasAccessibleName
      ? { role: "img", ...(title && !rest["aria-label"] ? { "aria-label": title } : {}) }
      : { "aria-hidden": true as const };

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={isStrokeWeight ? "none" : weight === "fill" ? color : undefined}
        stroke={isStrokeWeight ? color : undefined}
        strokeWidth={resolvedStrokeWidth}
        strokeLinecap={isStrokeWeight ? strokeLinecap ?? "round" : undefined}
        strokeLinejoin={isStrokeWeight ? strokeLinejoin ?? "round" : undefined}
        style={mergedStyle}
        {...ariaProps}
        {...rest}
      >
        {title ? <title>{title}</title> : null}
        {nodes.map(([tag, rawAttrs], index) => {
          const attrs = toReactProps(rawAttrs);
          const layer = rawAttrs["data-layer"];
          const isSecondary = layer === "secondary";
          const isSurfaceWeight = weight === "fill" || weight === "duotone";

          const nodeProps = {
            ...attrs,
            ...(strokeLinecap !== undefined && attrs.strokeLinecap !== undefined ? { strokeLinecap } : {}),
            ...(strokeLinejoin !== undefined && attrs.strokeLinejoin !== undefined ? { strokeLinejoin } : {}),
            ...(isSurfaceWeight
              ? {
                  fill: isSecondary
                    ? secondaryColor ?? color
                    : attrs.fill === "currentColor"
                      ? color
                      : attrs.fill,
                  stroke:
                    attrs.stroke === "currentColor"
                      ? isSecondary
                        ? secondaryColor ?? color
                        : color
                      : attrs.stroke,
                  opacity: isSecondary
                    ? secondaryOpacity ?? attrs.opacity ?? DEFAULT_SECONDARY_OPACITY
                    : attrs.opacity,
                  ...(strokeWidth !== undefined && attrs.strokeWidth !== undefined
                    ? { strokeWidth }
                    : {}),
                }
              : {}),
          } as React.SVGProps<SVGSVGElement>;

          return React.createElement(tag, { key: `${tag}-${index}`, ...nodeProps });
        })}
        {children}
      </svg>
    );
  },
);

IconBase.displayName = "HertlsIcon";
