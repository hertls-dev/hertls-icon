import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import {
  AppWindowIcon,
  ArrowCounterClockwiseIcon,
  CarIcon,
  DevicesIcon,
  HouseIcon,
  LeafIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  PaletteIcon,
  PlayCircleIcon,
  QuestionIcon,
  SoccerBallIcon,
  SquaresFourIcon,
  StethoscopeIcon,
  SunIcon,
  TranslateIcon,
  type Icon as PhosphorIcon,
} from "@phosphor-icons/react";
import {
  DEFAULT_STROKE_WIDTH,
  ICON_WEIGHTS,
  type IconWeight,
  type StrokeIconWeight,
} from "@hertls/icons-core";

import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { AppSidebar } from "@/components/app-sidebar";
import { CategoryManager } from "@/components/category-manager";
import type { NavItem } from "@/components/nav-main";
import { IconExportActions } from "@/components/icon-export-actions";
import { IconCategoriesField } from "@/components/icon-categories-field";
import { CAN_EDIT_CATALOG } from "@/lib/catalog-api";
import { useI18n, type MessageKey } from "@/lib/i18n";
import { BRANDS, BrandIcon, type BrandName } from "@hertls/icons-react";
import {
  CATALOG_VERSION,
  CATEGORIES,
  ALL_ENTRIES,
  CATEGORY_CHILDREN,
  ICONS,
  isBrandSection,
  lookupFor,
  zhName,
  type CategoryInfo,
  type IconEntry,
} from "@/lib/icons";
import { cn } from "@/lib/utils";

const WEIGHT_KIND: Record<IconWeight, MessageKey> = {
  thin: "kind.stroke",
  light: "kind.stroke",
  regular: "kind.stroke",
  bold: "kind.stroke",
  fill: "kind.surface",
  duotone: "kind.two-tone",
};

const STROKE_MIN = 0.5;
const STROKE_MAX = 4;
const STROKE_STEP = 0.25;

function isStrokeWeight(weight: IconWeight): weight is StrokeIconWeight {
  return weight in DEFAULT_STROKE_WIDTH;
}

function clampStroke(value: number) {
  return Math.min(STROKE_MAX, Math.max(STROKE_MIN, Math.round(value * 100) / 100));
}

// 24 is the design grid; the rest are common UI sizes.
type Linecap = "butt" | "round" | "square";
const LINECAPS: Linecap[] = ["butt", "round", "square"];

const SIZE_ITEMS = [16, 20, 24, 32, 40, 48].map((px) => ({
  value: String(px),
  label: px === 24 ? "24px (1:1)" : `${px}px`,
}));

// Matches IconBase / HERTLS_ICON_SPEC default; only overrides go into snippets.
const LIBRARY_SECONDARY_OPACITY = 0.2;

const ALL_CATEGORIES = "all";
// Category ids are kebab-case, so this can't collide with a real one.
const UNCATEGORIZED = "__uncategorized";
// The brand-logo tree; it gets its own sidebar group (sidebar-08's "Projects" slot).
const LOGOS = "logos";

const CATEGORY_ICONS: Record<string, PhosphorIcon> = {
  [ALL_CATEGORIES]: SquaresFourIcon,
  system: AppWindowIcon,
  sports: SoccerBallIcon,
  home: HouseIcon,
  media: PlayCircleIcon,
  devices: DevicesIcon,
  medical: StethoscopeIcon,
  transport: CarIcon,
  nature: LeafIcon,
  [UNCATEGORIZED]: QuestionIcon,
};

function categoryIcon(id: string) {
  const Icon = CATEGORY_ICONS[id];
  return Icon ? <Icon /> : undefined;
}

/** A brand-logo section is marked by the first of its brands that has a logo. */
function brandSectionIcon(category: CategoryInfo) {
  const name = category.members?.find((member) => member in BRANDS);
  return name ? <BrandIcon name={name as BrandName} mode="monochrome" /> : undefined;
}

/** One tile: the name the plan doc uses, and the icon drawn for it (if any yet). */
interface SectionEntry {
  name: string;
  icon: IconEntry | null;
}

interface IconSection {
  id: string;
  label: string;
  description?: string;
  entries: SectionEntry[];
  /** Planned entries in the section (drawn or not), when it follows the plan doc. */
  planned?: number;
  /** A brand-logo section: its names are logo keys. */
  brand: boolean;
}

const CATEGORY_BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));

// Doc-driven taxonomies keep aliases as separately named public entries. Count only manifest
// keys that currently resolve to a drawing, so an in-progress domain never advertises planned
// icons as already available while complete domains still retain alias-aware counts.
function availableManifestKeyCount(categoryId: string) {
  const category = CATEGORY_BY_ID.get(categoryId);
  const sectionIds = CATEGORY_CHILDREN.get(categoryId) ?? (category?.members ? [categoryId] : []);
  if (!sectionIds.length) return undefined;
  const names = sectionIds.flatMap((id) => {
    const lookup = lookupFor(id);
    return (CATEGORY_BY_ID.get(id)?.members ?? []).filter((name) => lookup.has(name));
  });
  return new Set(names).size;
}

/**
 * The content area is split into titled sections: a category with sections shows each of
 * them (plus icons filed directly on it), "All icons" shows every leaf, a leaf shows itself.
 */
function sectionIdsFor(filter: string): string[] {
  const expand = (category: CategoryInfo) => {
    const children = CATEGORY_CHILDREN.get(category.id);
    return children ? [...children, category.id] : [category.id];
  };
  if (filter === ALL_CATEGORIES) {
    return [...CATEGORIES.filter((c) => !c.parent).flatMap(expand), UNCATEGORIZED];
  }
  const category = CATEGORY_BY_ID.get(filter);
  return category && !category.parent ? expand(category) : [filter];
}

function sectionInfo(id: string, i18n: ReturnType<typeof useI18n>): Omit<IconSection, "entries" | "brand"> {
  const { t, categoryLabel, categoryDescription } = i18n;
  if (id === UNCATEGORIZED) return { id, label: t("category.uncategorized") };
  const category = CATEGORY_BY_ID.get(id);
  if (!category) return { id, label: id };
  // Icons filed on a parent itself (not in any of its sections).
  if (CATEGORY_CHILDREN.has(id)) {
    return {
      id,
      label: t("category.other", { label: categoryLabel(category) }),
      description: t("category.otherDesc"),
    };
  }
  return { id, label: categoryLabel(category), description: categoryDescription(category) };
}

// content.primary from the Figma bundle, per theme.
const INK = { light: "#010201", dark: "#eaece9" } as const;
const THEME_KEY = "hertls-playground-theme";

type Theme = keyof typeof INK;

function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const i18n = useI18n();
  const { lang, setLang, t, categoryLabel } = i18n;
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [weight, setWeight] = useState<IconWeight>("regular");
  // Icons are drawn on a 24x24 grid, so preview at 1:1 by default.
  const [size, setSize] = useState(24);
  // The icons are drawn with round caps and joins; "butt" is shown as "none", and "square"
  // also squares the corners (miter joins).
  const [linecap, setLinecap] = useState<Linecap>("round");
  // null = use the weight's designed stroke width.
  const [strokeOverride, setStrokeOverride] = useState<number | null>(null);
  const [strokeDraft, setStrokeDraft] = useState<string | null>(null);
  const [color, setColor] = useState<string>(INK[theme]);
  const [secondaryColor, setSecondaryColor] = useState("#9fe870");
  // The library default (0.2) nearly vanishes with the light brand green at 24px,
  // so the playground previews at full strength; snippets spell out the override.
  const [secondaryOpacity, setSecondaryOpacity] = useState(1);
  const [mirrored, setMirrored] = useState(false);
  // Store the name, not the entry: catalog edits hot-reload ICONS with fresh objects.
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [managing, setManaging] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  // Keep typing responsive while a large grid re-filters.
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const selected = ALL_ENTRIES.find((icon) => icon.name === selectedName) ?? null;

  // Parents count each icon once, even when it sits in several of their sections.
  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const icon of ALL_ENTRIES) {
      for (const id of icon.memberOf) counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    return counts;
  }, []);

  const toNavItem = (c: CategoryInfo): NavItem => ({
    value: c.id,
    label: categoryLabel(c),
    count: availableManifestKeyCount(c.id) ?? categoryCounts.get(c.id) ?? 0,
    icon: c.parent === LOGOS ? brandSectionIcon(c) : categoryIcon(c.id),
    children: CATEGORY_CHILDREN.get(c.id)?.map((id) => toNavItem(CATEGORY_BY_ID.get(id)!)),
  });
  const topLevel = CATEGORIES.filter((c) => !c.parent);
  const logoCategory = topLevel.find((c) => c.id === LOGOS);
  const brandItem = logoCategory ? toNavItem(logoCategory) : undefined;
  const categoryItems: NavItem[] = [
    {
      value: ALL_CATEGORIES,
      label: t("category.all"),
      count: ALL_ENTRIES.length,
      icon: categoryIcon(ALL_CATEGORIES),
    },
    ...topLevel.filter((c) => c.id !== LOGOS).map(toNavItem),
    {
      value: UNCATEGORIZED,
      label: t("category.uncategorized"),
      count: ICONS.filter((icon) => icon.categories.length === 0).length,
      icon: categoryIcon(UNCATEGORIZED),
    },
  ];
  const flatCategoryItems = [...categoryItems, ...(brandItem ? [brandItem] : [])].flatMap(
    (item) => [item, ...(item.children ?? [])],
  );
  // If the active category was deleted, fall back to "All icons".
  const activeCategory =
    flatCategoryItems.find((item) => item.value === category) ?? categoryItems[0];
  // Breadcrumb trail: the top-level category above the active section, if any.
  const activeParent = CATEGORY_BY_ID.get(activeCategory.value)?.parent;
  const parentItem = activeParent
    ? flatCategoryItems.find((item) => item.value === activeParent)
    : undefined;

  const sections = useMemo(() => {
    return sectionIdsFor(activeCategory.value)
      .map((id): IconSection => {
        const brand = isBrandSection(id);
        // Chinese names match in either language, so 搜索 finds search with the UI in English.
        const matches = ({ name, icon }: SectionEntry) =>
          !deferredQuery ||
          name.includes(deferredQuery) ||
          Boolean(zhName(name, brand, id)?.includes(deferredQuery)) ||
          Boolean(icon?.keywords.includes(deferredQuery));
        const members = CATEGORY_BY_ID.get(id)?.members;
        // Plan-doc sections list their doc names in doc order; synonyms share one drawing.
        const entries: SectionEntry[] = members
          ? members.map((name) => ({ name, icon: lookupFor(id).get(name) ?? null }))
          : ALL_ENTRIES.filter((icon) =>
              id === UNCATEGORIZED ? icon.categories.length === 0 : icon.categories.includes(id),
            ).map((icon) => ({ name: icon.name, icon }));
        return {
          ...sectionInfo(id, i18n),
          planned: members?.length,
          brand,
          entries: entries.filter((entry) => entry.icon && matches(entry)),
        };
      })
      .filter((section) => section.entries.length > 0);
  }, [activeCategory.value, deferredQuery, i18n]);
  const activeTree = activeParent ?? activeCategory.value;
  const countManifestKeys = CATEGORY_CHILDREN.has(activeTree);
  const visibleCount = new Set(
    sections.flatMap((section) =>
      section.entries.flatMap((entry) =>
        countManifestKeys ? entry.name : (entry.icon?.name ?? []),
      ),
    ),
  ).size;
  const selectedSection = selected?.categories.find(
    (id) => id.startsWith("devices-") || id.startsWith("medical-") || id.startsWith("transport-") || id.startsWith("nature-"),
  );
  const selectedLabel =
    (selected && lang === "zh"
      ? zhName(selected.brand?.name ?? selected.name, Boolean(selected.brand), selectedSection)
      : undefined) ?? selected?.pascalName;
  const weightItems = ICON_WEIGHTS.map((option) => ({ value: option, label: t(`weight.${option}`) }));
  const linecapItems = LINECAPS.map((option) => ({ value: option, label: t(`cap.${option}`) }));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
  }, [theme]);

  // "/" focuses search, like most large icon libraries.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (event.key !== "/" || target.closest("input, textarea, [contenteditable]")) return;
      event.preventDefault();
      searchRef.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    // Keep the default ink legible: only swap it if the user hasn't picked a custom color.
    if (color === INK[theme]) setColor(INK[next]);
    setTheme(next);
  }

  const strokeEnabled = isStrokeWeight(weight);
  const strokeWidth = strokeEnabled ? (strokeOverride ?? DEFAULT_STROKE_WIDTH[weight]) : null;

  function commitStrokeDraft() {
    const parsed = Number.parseFloat(strokeDraft ?? "");
    if (Number.isFinite(parsed)) setStrokeOverride(clampStroke(parsed));
    setStrokeDraft(null);
  }

  const iconProps = {
    color,
    secondaryColor,
    secondaryOpacity,
    mirrored,
    strokeWidth: strokeOverride ?? undefined,
    strokeLinecap: linecap === "round" ? undefined : linecap,
    strokeLinejoin: linecap === "square" ? ("miter" as const) : undefined,
  };
  const snippetProps = [
    `weight="${weight}"`,
    `size={${size}}`,
    `color="${color}"`,
    ...(mirrored ? ["mirrored"] : []),
    ...(strokeEnabled && strokeOverride !== null ? [`strokeWidth={${strokeOverride}}`] : []),
    ...(weight !== "fill" && linecap !== "round" ? [`strokeLinecap="${linecap}"`] : []),
    ...(weight !== "fill" && linecap === "square" ? [`strokeLinejoin="miter"`] : []),
    ...(weight === "duotone"
      ? [
          `secondaryColor="${secondaryColor}"`,
          ...(secondaryOpacity !== LIBRARY_SECONDARY_OPACITY
            ? [`secondaryOpacity={${secondaryOpacity}}`]
            : []),
        ]
      : []),
  ].join(" ");
  const brandMonochrome = selected?.brand && [1, 3, 5].every(
    (i) => parseInt(selected.brand!.hex.slice(i, i + 2), 16) < 0x30,
  );
  const snippet = !selected
    ? ""
    : selected.brand
      ? `import { BrandIcon } from "@hertls/icons-react";\n\n<BrandIcon name="${selected.brand.name}" size={${size}}${brandMonochrome ? ` mode="monochrome" color="${color}"` : ""} />`
      : `import { ${selected.pascalName} } from "@hertls/icons-react";\n\n<${selected.pascalName} ${snippetProps} />`;

  const themeToggle = (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={t("theme.toggle")}
          />
        }
      >
        {theme === "dark" ? <SunIcon /> : <MoonIcon />}
      </TooltipTrigger>
      <TooltipContent>{theme === "dark" ? t("theme.light") : t("theme.dark")}</TooltipContent>
    </Tooltip>
  );

  // Shows the language it switches to; the tooltip spells it out in that language.
  const languageToggle = (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            aria-label={t("lang.toggle")}
          />
        }
      >
        <TranslateIcon data-icon="inline-start" />
        <span className="min-w-5 text-center">{t("lang.short")}</span>
      </TooltipTrigger>
      <TooltipContent>{t("lang.switchTo")}</TooltipContent>
    </Tooltip>
  );

  return (
    <SidebarProvider>
      <AppSidebar
        version={CATALOG_VERSION}
        iconCount={ALL_ENTRIES.length}
        items={categoryItems}
        brands={brandItem}
        value={activeCategory.value}
        onValueChange={setCategory}
        onManage={CAN_EDIT_CATALOG ? () => setManaging(true) : undefined}
      />

      {/* sidebar-08: the content sits in an inset card; it doesn't scroll on its own. */}
      <SidebarInset className="min-w-0">
        {/* sidebar-08 header: trigger, divider, breadcrumb, the toolbar, actions on the right.
            Container query, not viewport: the open sidebar eats 256px of the viewport. Below
            88rem the toolbar drops to its own row under the breadcrumb. */}
        <header className="@container sticky top-0 z-10 flex min-h-16 shrink-0 flex-wrap items-center gap-x-2 gap-y-3 border-b bg-background/95 px-4 py-3 backdrop-blur sm:px-6">
          <SidebarTrigger size="icon" className="-ml-2" />
          <Separator orientation="vertical" className="mr-2 data-vertical:h-4 data-vertical:self-auto" />
          <Breadcrumb className="min-w-0">
            <BreadcrumbList className="flex-nowrap">
              {parentItem && (
                <>
                  <BreadcrumbItem className="hidden md:inline-flex">
                    <BreadcrumbLink
                      render={<button type="button" onClick={() => setCategory(parentItem.value)} />}
                    >
                      {parentItem.label}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="hidden md:block" />
                </>
              )}
              <BreadcrumbItem className="min-w-0">
                <BreadcrumbPage className="truncate font-medium">{activeCategory.label}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Badge variant="secondary" className="shrink-0 tabular-nums">
            {t(visibleCount === 1 ? "count.icon" : "count.icons", { n: visibleCount })}
          </Badge>
          <div className="order-last flex basis-full flex-wrap items-center gap-2 @5xl:flex-nowrap @5xl:gap-4 @[88rem]:order-none @[88rem]:ml-4 @[88rem]:flex-1 @[88rem]:basis-auto">
            <InputGroup className="basis-full @5xl:max-w-md @5xl:min-w-40 @5xl:flex-1 @5xl:basis-auto">
              <InputGroupAddon>
                <MagnifyingGlassIcon />
              </InputGroupAddon>
              <InputGroupInput
                ref={searchRef}
                type="search"
                placeholder={t("search.placeholder")}
                aria-label={t("search.label")}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </InputGroup>

            <ToggleGroup
              variant="segmented"
              className="shrink-0 @max-5xl:hidden @5xl:ml-auto"
              spacing={0.5}
              aria-label={t("weight.label")}
              value={[weight]}
              onValueChange={(value) => {
                // Always keep one weight selected.
                if (value[0]) setWeight(value[0] as IconWeight);
              }}
            >
              {ICON_WEIGHTS.map((option) => (
                <ToggleGroupItem key={option} value={option}>
                  {t(`weight.${option}`)}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            {/* Six segments don't fit a narrow toolbar; the same choice as a select. */}
            <Select
              items={weightItems}
              value={weight}
              onValueChange={(value) => value && setWeight(value as IconWeight)}
            >
              <SelectTrigger aria-label={t("weight.label")} className="min-w-0 flex-1 @5xl:hidden">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {weightItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Field orientation="horizontal" className="w-auto shrink-0">
              <FieldLabel htmlFor="icon-size" className="shrink-0 font-normal text-muted-foreground">
                {t("size.label")}
              </FieldLabel>
              <Select
                items={SIZE_ITEMS}
                value={String(size)}
                onValueChange={(value) => value && setSize(Number(value))}
              >
                <SelectTrigger id="icon-size" className="w-32 tabular-nums">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {SIZE_ITEMS.map((item) => (
                      <SelectItem key={item.value} value={item.value} className="tabular-nums">
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Field orientation="horizontal" className="w-auto shrink-0" data-disabled={weight === "fill" || undefined}>
              <FieldLabel htmlFor="icon-linecap" className="shrink-0 font-normal text-muted-foreground">
                {t("cap.label")}
              </FieldLabel>
              <Select
                items={linecapItems}
                value={linecap}
                disabled={weight === "fill"}
                onValueChange={(value) => value && setLinecap(value as Linecap)}
              >
                <SelectTrigger id="icon-linecap" className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {linecapItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Popover>
              <PopoverTrigger render={<Button variant="outline" className="shrink-0" />}>
                <PaletteIcon data-icon="inline-start" />
                <span className="max-sm:sr-only">{t("style.label")}</span>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-72">
                <PopoverHeader>
                  <PopoverTitle>{t("style.label")}</PopoverTitle>
                  <PopoverDescription>{t("style.description")}</PopoverDescription>
                </PopoverHeader>
                <FieldGroup className="gap-4">
                  <Field data-disabled={!strokeEnabled || undefined}>
                    <FieldLabel htmlFor="stroke-width-input">{t("style.stroke")}</FieldLabel>
                    <div className="flex items-center gap-3">
                      <Slider
                        aria-label={t("style.stroke")}
                        min={STROKE_MIN}
                        max={STROKE_MAX}
                        step={STROKE_STEP}
                        disabled={!strokeEnabled}
                        value={[strokeWidth ?? DEFAULT_STROKE_WIDTH.regular]}
                        onValueChange={(value) => {
                          setStrokeDraft(null);
                          setStrokeOverride(Array.isArray(value) ? value[0] : value);
                        }}
                      />
                      <InputGroup className="w-20 shrink-0">
                        <InputGroupInput
                          id="stroke-width-input"
                          type="number"
                          inputMode="decimal"
                          min={STROKE_MIN}
                          max={STROKE_MAX}
                          step={STROKE_STEP}
                          disabled={!strokeEnabled}
                          className="tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          value={strokeDraft ?? (strokeWidth === null ? "" : String(strokeWidth))}
                          onChange={(event) => {
                            setStrokeDraft(event.target.value);
                            const parsed = Number.parseFloat(event.target.value);
                            // Apply live while typing, but only once the value is in range.
                            if (parsed >= STROKE_MIN && parsed <= STROKE_MAX) setStrokeOverride(parsed);
                          }}
                          onBlur={commitStrokeDraft}
                          onKeyDown={(event) => {
                            if (event.key === "Enter") commitStrokeDraft();
                          }}
                        />
                        <InputGroupAddon align="inline-end">
                          {strokeOverride !== null && strokeEnabled ? (
                            <InputGroupButton
                              size="icon-xs"
                              aria-label={t("style.strokeReset")}
                              onClick={() => {
                                setStrokeDraft(null);
                                setStrokeOverride(null);
                              }}
                            >
                              <ArrowCounterClockwiseIcon />
                            </InputGroupButton>
                          ) : (
                            <InputGroupText>px</InputGroupText>
                          )}
                        </InputGroupAddon>
                      </InputGroup>
                    </div>
                    <FieldDescription>
                      {strokeEnabled
                        ? strokeOverride === null
                          ? t("style.strokeDefault", { weight: t(`weight.${weight}`), px: DEFAULT_STROKE_WIDTH[weight] })
                          : t("style.strokeOverride", { weight: t(`weight.${weight}`), px: DEFAULT_STROKE_WIDTH[weight] })
                        : t("style.strokeNA")}
                    </FieldDescription>
                  </Field>
                  <Separator />
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="icon-color">{t("style.primary")}</FieldLabel>
                    <Input
                      id="icon-color"
                      type="color"
                      className="w-14 cursor-pointer p-1"
                      value={color}
                      onChange={(event) => setColor(event.target.value)}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="icon-secondary">{t("style.secondary")}</FieldLabel>
                    <Input
                      id="icon-secondary"
                      type="color"
                      className="w-14 cursor-pointer p-1"
                      value={secondaryColor}
                      onChange={(event) => setSecondaryColor(event.target.value)}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="icon-secondary-opacity" className="shrink-0">
                      {t("style.secondaryOpacity")}
                    </FieldLabel>
                    <Slider
                      id="icon-secondary-opacity"
                      min={0.1}
                      max={1}
                      step={0.05}
                      value={[secondaryOpacity]}
                      onValueChange={(value) =>
                        setSecondaryOpacity(Array.isArray(value) ? value[0] : value)
                      }
                    />
                    <output
                      htmlFor="icon-secondary-opacity"
                      className="w-9 shrink-0 text-right text-xs text-muted-foreground tabular-nums"
                    >
                      {Math.round(secondaryOpacity * 100)}%
                    </output>
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="icon-mirrored">{t("style.mirror")}</FieldLabel>
                    <Switch id="icon-mirrored" checked={mirrored} onCheckedChange={setMirrored} />
                  </Field>
                </FieldGroup>
              </PopoverContent>
            </Popover>
          </div>
          <div className="ml-auto flex items-center gap-1">
            {languageToggle}
            {themeToggle}
          </div>
        </header>

        {/* styles.json page grid offsets: 16 / 24 / 48. */}
        <div className="w-full flex-1 px-4 py-8 sm:px-6 xl:px-12">
          {sections.length === 0 ? (
            <Empty className="border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <MagnifyingGlassIcon />
                </EmptyMedia>
                <EmptyTitle>{t("empty.title")}</EmptyTitle>
                <EmptyDescription>{t("empty.description")}</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <div className="flex flex-col gap-8">
              {sections.map((section) => (
                <section
                  key={section.id}
                  aria-labelledby={`section-${section.id}`}
                  className="flex flex-col gap-3"
                >
                  <div className="flex items-baseline gap-3">
                    <h3
                      id={`section-${section.id}`}
                      className="font-heading text-base leading-6 font-medium"
                    >
                      {section.label}
                    </h3>
                    {section.description && (
                      <span className="truncate text-xs text-muted-foreground">
                        {section.description}
                      </span>
                    )}
                    <Badge variant="secondary" className="ml-auto tabular-nums">
                      {section.planned
                        ? `${section.entries.length} / ${section.planned}`
                        : section.entries.length}
                    </Badge>
                  </div>
                  <Separator />
                  <ul className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-3">
                    {section.entries.map(({ name, icon }) => {
                      const label =
                        lang === "zh" ? (zhName(name, section.brand, section.id) ?? name) : name;
                      const target = icon?.brand?.name ?? icon?.name;
                      return (

                      // content-visibility skips layout/paint for off-screen tiles, so 1000+ icons stay cheap.
                      <li
                        key={name}
                        className="[contain-intrinsic-size:auto_6rem] [content-visibility:auto]"
                      >
                        {icon && (
                          <button
                            type="button"
                            onClick={() => setSelectedName(icon.name)}
                            aria-label={label}
                            // The code name, and what it renders when the doc name is a synonym.
                            title={name === target ? name : `${name} → ${target}`}
                            className={cn(
                              "flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-xl border bg-card p-2 text-card-foreground shadow-raised transition-colors outline-none hover:border-ring/40 hover:bg-accent focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                              selected?.name === icon.name && "border-ring bg-selection",
                            )}
                          >
                            <span className="flex flex-1 items-center justify-center">
                              <icon.Component size={size} weight={weight} {...iconProps} />
                            </span>
                            <span className="w-full truncate text-center text-xs text-muted-foreground">
                              {label}
                            </span>
                          </button>
                        )}
                      </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </SidebarInset>

      <Sheet open={selected !== null} onOpenChange={(open) => !open && setSelectedName(null)}>
        <SheetContent className="w-full gap-0 sm:max-w-md">
          {selected && (
            <>
              {/* components.json Drawer: bordered header and footer, only the body scrolls. */}
              <SheetHeader className="border-b pr-14">
                <SheetTitle className="flex min-w-0 items-baseline gap-2">
                  <span className="truncate">{selectedLabel}</span>
                  {selectedLabel !== selected.pascalName && (
                    <span className="truncate text-sm font-normal text-muted-foreground">
                      {selected.pascalName}
                    </span>
                  )}
                </SheetTitle>
                <SheetDescription className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-foreground">
                    {selected.brand?.name ?? selected.name}
                  </span>
                  <span>
                    {selected.categories
                      .map((id) => {
                        const category = CATEGORY_BY_ID.get(id);
                        return category ? categoryLabel(category) : id;
                      })
                      .join(" · ") || t("category.uncategorized")}
                  </span>
                </SheetDescription>
              </SheetHeader>

              <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-6 *:shrink-0">
                <div className="grid aspect-[2/1] place-items-center rounded-lg bg-muted">
                  <selected.Component size={96} weight={weight} {...iconProps} />
                </div>

                {selected.brand ? (
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-2">
                      {(["original", "monochrome"] as const).map((mode) => (
                        <div key={mode} className="flex flex-col items-center gap-1 rounded-lg border py-3">
                          <BrandIcon name={selected.brand!.name as BrandName} mode={mode} size={32} />
                          <span className="text-xs">{t(`brand.${mode}`)}</span>
                          <span className="text-xs text-muted-foreground">
                            {mode === "original" ? selected.brand!.hex : "currentColor"}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {t("brand.from")}
                      <a className="underline" href={selected.brand.source} target="_blank" rel="noreferrer">
                        {t("brand.source")}
                      </a>
                      {selected.brand.guidelines && (
                        <>
                          {" · "}
                          <a className="underline" href={selected.brand.guidelines} target="_blank" rel="noreferrer">
                            {t("brand.guidelines")}
                          </a>
                        </>
                      )}
                      {t("brand.rules")}
                    </p>
                  </div>
                ) : (
                  <ToggleGroup
                    variant="outline"
                    spacing={2}
                    aria-label={t("weight.label")}
                    className="grid w-full grid-cols-3"
                    value={[weight]}
                    onValueChange={(value) => {
                      if (value[0]) setWeight(value[0] as IconWeight);
                    }}
                  >
                    {selected.weights.map((option) => (
                      <ToggleGroupItem
                        key={option}
                        value={option}
                        aria-label={t(`weight.${option}`)}
                        className="h-auto flex-col gap-1 py-3"
                      >
                        {/* Toggle forces nested SVGs to size-4; this is a preview, so size it explicitly. */}
                        <selected.Component
                          size={32}
                          weight={option}
                          className="size-8"
                          {...iconProps}
                        />
                        <span className="text-xs">{t(`weight.${option}`)}</span>
                        <span className="text-xs text-muted-foreground">
                          {t(WEIGHT_KIND[option])}
                        </span>
                      </ToggleGroupItem>
                    ))}
                  </ToggleGroup>
                )}

                <pre className="overflow-x-auto rounded-lg bg-muted p-4 font-mono text-xs leading-5">
                  <code>{snippet}</code>
                </pre>

                {!selected.brand && (
                  <IconCategoriesField icon={selected} categories={CATEGORIES} icons={ICONS} />
                )}

                {selected.aliases.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-medium">{t("detail.aliases")}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.aliases.map((alias) => (
                        <Badge key={alias} variant="outline" className="font-mono">
                          {alias}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selected.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}

              </div>

              <SheetFooter className="border-t">
                <IconExportActions
                  key={selected.name}
                  icon={selected}
                  iconProps={{ ...iconProps, size, weight }}
                  snippet={snippet}
                />
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>

      {CAN_EDIT_CATALOG && (
        <CategoryManager
          open={managing}
          onOpenChange={setManaging}
          categories={CATEGORIES}
          icons={ICONS}
          counts={categoryCounts}
        />
      )}
    </SidebarProvider>
  );
}
