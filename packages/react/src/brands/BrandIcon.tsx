import * as React from "react";

import { BRAND_ALIASES, BRANDS, type BrandData, type BrandName } from "./generated";

export type BrandMode = "original" | "monochrome";

export interface BrandIconProps extends Omit<React.SVGProps<SVGSVGElement>, "name" | "mode" | "color"> {
  name: BrandName;
  size?: number | string;
  /** `original` uses the official brand colour; `monochrome` uses `color` (currentColor by default). */
  mode?: BrandMode;
  color?: string;
  disabled?: boolean;
  title?: string;
}

/** Resolves a brand name or alias to its logo data. */
export function getBrand(name: BrandName): BrandData & { name: keyof typeof BRANDS } {
  const key = (BRAND_ALIASES as Record<string, keyof typeof BRANDS>)[name] ?? (name as keyof typeof BRANDS);
  return { name: key, ...BRANDS[key] };
}

/**
 * Third-party brand logo, kept apart from the functional `Icon` family. The path is the
 * brand's own mark and is never re-stroked; only colour mode and size change.
 */
export const BrandIcon = React.forwardRef<SVGSVGElement, BrandIconProps>(
  ({ name, size = "1em", mode = "original", color = "currentColor", disabled = false, title, style, ...rest }, ref) => {
    const brand = getBrand(name);
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill={mode === "original" ? brand.hex : color}
        role={title ? "img" : undefined}
        aria-hidden={title ? undefined : true}
        aria-disabled={disabled || undefined}
        style={disabled ? { opacity: 0.4, ...style } : style}
        {...rest}
      >
        {title ? <title>{title}</title> : null}
        <path d={brand.path} />
      </svg>
    );
  },
);
BrandIcon.displayName = "BrandIcon";
