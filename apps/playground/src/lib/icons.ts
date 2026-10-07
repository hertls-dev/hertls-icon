import { createElement, type ComponentType } from "react";
import type { IconWeight } from "@hertls/icons-core";
import * as Icons from "@hertls/icons-react";
import { BrandIcon, type BrandName, type IconProps } from "@hertls/icons-react";

import brandCatalog from "../../../../catalog/brands.json";
import catalog from "../../../../catalog/icons.json";
import equipmentZhNames from "../../../../catalog/equipment.names.zh.json";
import medicalZhNames from "../../../../catalog/medical.names.zh.json";
import transportZhNames from "../../../../catalog/transport.names.zh.json";
import natureZhNames from "../../../../catalog/nature.names.zh.json";
import zhNames from "../../../../catalog/names.zh.json";

const ZH_ICONS = zhNames.icons as Record<string, string | undefined>;
const ZH_BRANDS = zhNames.brands as Record<string, string | undefined>;
const ZH_EQUIPMENT = equipmentZhNames.icons as Record<string, string | undefined>;
const ZH_MEDICAL = medicalZhNames.icons as Record<string, string | undefined>;
const ZH_TRANSPORT = transportZhNames.icons as Record<string, string | undefined>;
const ZH_NATURE = natureZhNames.icons as Record<string, string | undefined>;

function isDomainSection(sectionId: string | undefined, parentId: string) {
  return sectionId === parentId || Boolean(sectionId?.startsWith(`${parentId}-`));
}

/** Chinese display name of a tile; plan-doc sections may provide domain-specific terminology. */
export function zhName(name: string, brand: boolean, sectionId?: string): string | undefined {
  if (brand) return ZH_BRANDS[name];
  if (isDomainSection(sectionId, "devices")) return ZH_EQUIPMENT[name] ?? ZH_ICONS[name];
  if (isDomainSection(sectionId, "medical")) return ZH_MEDICAL[name] ?? ZH_ICONS[name];
  if (isDomainSection(sectionId, "transport")) return ZH_TRANSPORT[name] ?? ZH_ICONS[name];
  if (isDomainSection(sectionId, "nature")) return ZH_NATURE[name] ?? ZH_ICONS[name];
  return ZH_ICONS[name];
}

export interface CategoryInfo {
  id: string;
  label: string;
  description?: string;
  /** Set on sections: the top-level category this one belongs to. */
  parent?: string;
  /** Planned icon names in display order (from the plan doc); may include aliases and undrawn names. */
  members?: string[];
}

export interface IconEntry {
  name: string;
  pascalName: string;
  /** Category ids, in registry order. */
  categories: string[];
  /** `categories` plus the parents of any sections in it: what a category filter matches. */
  memberOf: string[];
  tags: string[];
  aliases: string[];
  weights: IconWeight[];
  deprecated: boolean;
  Component: ComponentType<IconProps>;
  /** Lower-cased name, tags, aliases and category ids/labels, for substring search. */
  keywords: string;
  /** Set on brand logos (rendered by BrandIcon, not a weighted icon). */
  brand?: { name: string; title: string; hex: string; source: string; guidelines?: string };
}

const registry = catalog.categories as Record<string, Omit<CategoryInfo, "id">>;

/** Registry order is display order. */
export const CATEGORIES: CategoryInfo[] = Object.entries(registry).map(([id, category]) => ({
  id,
  ...category,
}));

const categoryOrder = new Map(CATEGORIES.map((category, index) => [category.id, index]));

/** Section ids per top-level category, in registry order. */
export const CATEGORY_CHILDREN = new Map<string, string[]>();
for (const category of CATEGORIES) {
  if (!category.parent) continue;
  const list = CATEGORY_CHILDREN.get(category.parent) ?? [];
  list.push(category.id);
  CATEGORY_CHILDREN.set(category.parent, list);
}

const components = Icons as unknown as Record<string, ComponentType<IconProps> | undefined>;

// Driven by the catalog, so new icons show up here after `npm run generate`.
export const ICONS: IconEntry[] = Object.values(catalog.icons)
  .flatMap((meta) => {
    const Component = components[meta.pascalName];
    if (!Component) return [];
    const categories = [...meta.categories].sort(
      (a, b) => (categoryOrder.get(a) ?? Infinity) - (categoryOrder.get(b) ?? Infinity),
    );
    const parents = categories.flatMap((id) => registry[id]?.parent ?? []);
    return [
      {
        name: meta.name,
        pascalName: meta.pascalName,
        categories,
        memberOf: [...new Set([...categories, ...parents])],
        tags: meta.tags,
        aliases: meta.aliases,
        weights: meta.weights as IconWeight[],
        deprecated: meta.deprecated,
        Component,
        keywords: [
          meta.name,
          ...meta.tags,
          ...meta.aliases,
          ...[meta.name, ...meta.aliases].flatMap((key) =>
            [ZH_ICONS[key], ZH_EQUIPMENT[key], ZH_MEDICAL[key], ZH_TRANSPORT[key], ZH_NATURE[key]].filter(
              (value): value is string => Boolean(value),
            ),
          ),
          ...categories,
          ...categories.map((id) => registry[id]?.label ?? ""),
          ...parents.map((id) => registry[id]?.label ?? ""),
        ]
          .join(" ")
          .toLowerCase(),
      },
    ];
  })
  .sort((a, b) => a.name.localeCompare(b.name));

/** Icon by name or alias. */
export const ICON_BY_KEY = new Map<string, IconEntry>();
for (const icon of ICONS) {
  ICON_BY_KEY.set(icon.name, icon);
  for (const alias of icon.aliases) ICON_BY_KEY.set(alias, icon);
}

type BrandMeta = { name: string; title: string; hex: string; source: string; guidelines?: string; aliases: string[]; categories: string[] };

function isNearBlack(hex: string) {
  // Every channel dark: catches black/near-black, not deep brand blues like Visa's.
  return [1, 3, 5].every((i) => parseInt(hex.slice(i, i + 2), 16) < 0x30);
}

// Brand logos: same entry shape so the grid can show them, but keyed "brand:<name>" because
// names like x, signal and docker also exist as UI icons.
export const BRAND_ICONS: IconEntry[] = Object.values(brandCatalog.brands as Record<string, BrandMeta>)
  .map((meta) => {
    const categories = [...meta.categories];
    const parents = categories.flatMap((id) => registry[id]?.parent ?? []);
    // Near-black marks (X, TikTok, Honor…) vanish on the dark theme, so the preview shows them
    // in the ink colour instead; the library itself always defaults to the official colour.
    const mode = isNearBlack(meta.hex) ? "monochrome" : "original";
    const Component = ({ size, className, color }: IconProps) =>
      createElement(BrandIcon, { name: meta.name as BrandName, size, className, mode, color });
    return {
      name: `brand:${meta.name}`,
      pascalName: meta.title,
      categories,
      memberOf: [...new Set([...categories, ...parents])],
      tags: [],
      aliases: meta.aliases,
      weights: [],
      deprecated: false,
      Component,
      keywords: [meta.name, meta.title, ...meta.aliases, ...[meta.name, ...meta.aliases].flatMap((key) => ZH_BRANDS[key] ?? []), ...categories.map((id) => registry[id]?.label ?? "")]
        .join(" ")
        .toLowerCase(),
      brand: { name: meta.name, title: meta.title, hex: meta.hex, source: meta.source, guidelines: meta.guidelines },
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

/** Brand logo by doc name or alias. */
export const BRAND_BY_KEY = new Map<string, IconEntry>();
for (const entry of BRAND_ICONS) {
  BRAND_BY_KEY.set(entry.brand!.name, entry);
  for (const alias of entry.aliases) BRAND_BY_KEY.set(alias, entry);
}

/** UI icons and brand logos together (what "All icons" and the counts cover). */
export const ALL_ENTRIES: IconEntry[] = [...ICONS, ...BRAND_ICONS];

export function isBrandSection(sectionId: string) {
  return (registry[sectionId]?.parent ?? sectionId) === "logos";
}

/** Brand sections resolve names against logos, everything else against UI icons. */
export function lookupFor(sectionId: string) {
  return isBrandSection(sectionId) ? BRAND_BY_KEY : ICON_BY_KEY;
}

export const CATALOG_VERSION = catalog.version;
