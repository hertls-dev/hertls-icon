import type { ComponentType } from "react";
import type { IconWeight } from "@hertls/icons-core";
import * as Icons from "@hertls/icons-react";
import type { IconProps } from "@hertls/icons-react";

import catalog from "../../../../catalog/icons.json";

export interface CategoryInfo {
  id: string;
  label: string;
  description?: string;
}

export interface IconEntry {
  name: string;
  pascalName: string;
  /** Category ids, in registry order. */
  categories: string[];
  tags: string[];
  aliases: string[];
  weights: IconWeight[];
  deprecated: boolean;
  Component: ComponentType<IconProps>;
  /** Lower-cased name, tags, aliases and category ids/labels, for substring search. */
  keywords: string;
}

const registry = catalog.categories as Record<string, Omit<CategoryInfo, "id">>;

/** Registry order is display order. */
export const CATEGORIES: CategoryInfo[] = Object.entries(registry).map(([id, category]) => ({
  id,
  ...category,
}));

const categoryOrder = new Map(CATEGORIES.map((category, index) => [category.id, index]));

const components = Icons as unknown as Record<string, ComponentType<IconProps> | undefined>;

// Driven by the catalog, so new icons show up here after `npm run generate`.
export const ICONS: IconEntry[] = Object.values(catalog.icons)
  .flatMap((meta) => {
    const Component = components[meta.pascalName];
    if (!Component) return [];
    const categories = [...meta.categories].sort(
      (a, b) => (categoryOrder.get(a) ?? Infinity) - (categoryOrder.get(b) ?? Infinity),
    );
    return [
      {
        name: meta.name,
        pascalName: meta.pascalName,
        categories,
        tags: meta.tags,
        aliases: meta.aliases,
        weights: meta.weights as IconWeight[],
        deprecated: meta.deprecated,
        Component,
        keywords: [
          meta.name,
          ...meta.tags,
          ...meta.aliases,
          ...categories,
          ...categories.map((id) => registry[id]?.label ?? ""),
        ]
          .join(" ")
          .toLowerCase(),
      },
    ];
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const CATALOG_VERSION = catalog.version;
