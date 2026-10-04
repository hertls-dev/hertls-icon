import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowCounterClockwiseIcon,
  CheckIcon,
  CopyIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  PaletteIcon,
  SunIcon,
} from "@phosphor-icons/react";
import {
  DEFAULT_STROKE_WIDTH,
  ICON_WEIGHTS,
  type IconWeight,
  type StrokeIconWeight,
} from "@hertls/icons-core";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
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
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { CategoryManager } from "@/components/category-manager";
import { CategoryNav, type CategoryNavItem } from "@/components/category-nav";
import { IconCategoriesField } from "@/components/icon-categories-field";
import { CAN_EDIT_CATALOG } from "@/lib/catalog-api";
import { BrandIcon, type BrandName } from "@hertls/icons-react";
import {
  CATALOG_VERSION,
  CATEGORIES,
  ALL_ENTRIES,
  CATEGORY_CHILDREN,
  ICONS,
  lookupFor,
  type CategoryInfo,
  type IconEntry,
} from "@/lib/icons";
import { cn } from "@/lib/utils";

const WEIGHT_KIND: Record<IconWeight, string> = {
  thin: "stroke",
  light: "stroke",
  regular: "stroke",
  bold: "stroke",
  fill: "surface",
  duotone: "two-tone",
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
const SIZE_ITEMS = [16, 20, 24, 32, 40, 48].map((px) => ({
  value: String(px),
  label: px === 24 ? "24px (1:1)" : `${px}px`,
}));

// Matches IconBase / HERTLS_ICON_SPEC default; only overrides go into snippets.
const LIBRARY_SECONDARY_OPACITY = 0.2;

const ALL_CATEGORIES = "all";
// Category ids are kebab-case, so this can't collide with a real one.
const UNCATEGORIZED = "__uncategorized";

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
}

const CATEGORY_BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));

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

function sectionInfo(id: string): Omit<IconSection, "entries"> {
  if (id === UNCATEGORIZED) return { id, label: "Uncategorized" };
  const category = CATEGORY_BY_ID.get(id);
  if (!category) return { id, label: id };
  // Icons filed on a parent itself (not in any of its sections).
  if (CATEGORY_CHILDREN.has(id)) {
    return { id, label: `${category.label} · 其他`, description: "Not listed in any section" };
  }
  return { id, label: category.label, description: category.description };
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

function useCopy() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  async function copy(key: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 1500);
  }

  return { copiedKey, copy };
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [weight, setWeight] = useState<IconWeight>("regular");
  // Icons are drawn on a 24x24 grid, so preview at 1:1 by default.
  const [size, setSize] = useState(24);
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
  // Show plan-doc names that have no drawing yet, as placeholders.
  const [showPlanned, setShowPlanned] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const { copiedKey, copy } = useCopy();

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

  const toNavItem = (c: CategoryInfo): CategoryNavItem => ({
    value: c.id,
    label: c.label,
    count: categoryCounts.get(c.id) ?? 0,
  });
  const categoryItems: CategoryNavItem[] = [
    { value: ALL_CATEGORIES, label: "All icons", count: ALL_ENTRIES.length },
    ...CATEGORIES.filter((c) => !c.parent).map((c) => ({
      ...toNavItem(c),
      children: CATEGORY_CHILDREN.get(c.id)?.map((id) => toNavItem(CATEGORY_BY_ID.get(id)!)),
    })),
    {
      value: UNCATEGORIZED,
      label: "Uncategorized",
      count: ICONS.filter((icon) => icon.categories.length === 0).length,
    },
  ];
  const flatCategoryItems = categoryItems.flatMap((item) => [item, ...(item.children ?? [])]);
  // If the active category was deleted, fall back to "All icons".
  const activeCategory =
    flatCategoryItems.find((item) => item.value === category) ?? categoryItems[0];

  const sections = useMemo(() => {
    const matches = ({ name, icon }: SectionEntry) =>
      !deferredQuery || name.includes(deferredQuery) || Boolean(icon?.keywords.includes(deferredQuery));
    return sectionIdsFor(activeCategory.value)
      .map((id): IconSection => {
        const members = CATEGORY_BY_ID.get(id)?.members;
        // Plan-doc sections list their doc names in doc order; synonyms share one drawing.
        const entries: SectionEntry[] = members
          ? members.map((name) => ({ name, icon: lookupFor(id).get(name) ?? null }))
          : ALL_ENTRIES.filter((icon) =>
              id === UNCATEGORIZED ? icon.categories.length === 0 : icon.categories.includes(id),
            ).map((icon) => ({ name: icon.name, icon }));
        return {
          ...sectionInfo(id),
          planned: members?.length,
          entries: entries.filter((entry) => (entry.icon || showPlanned) && matches(entry)),
        };
      })
      .filter((section) => section.entries.length > 0);
  }, [activeCategory.value, deferredQuery, showPlanned]);
  const visibleCount = new Set(
    sections.flatMap((s) => s.entries.flatMap((entry) => entry.icon?.name ?? [])),
  ).size;
  const categoryLabels = new Map(CATEGORIES.map((c) => [c.id, c.label]));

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
  };
  const snippetProps = [
    `weight="${weight}"`,
    `size={${size}}`,
    ...(strokeEnabled && strokeOverride !== null ? [`strokeWidth={${strokeOverride}}`] : []),
    ...(weight === "duotone"
      ? [
          `secondaryColor="${secondaryColor}"`,
          ...(secondaryOpacity !== LIBRARY_SECONDARY_OPACITY
            ? [`secondaryOpacity={${secondaryOpacity}}`]
            : []),
        ]
      : []),
  ].join(" ");
  const snippet = !selected
    ? ""
    : selected.brand
      ? `import { BrandIcon } from "@hertls/icons-react";\n\n<BrandIcon name="${selected.brand.name}" size={${size}} />`
      : `import { ${selected.pascalName} } from "@hertls/icons-react";\n\n<${selected.pascalName} ${snippetProps} />`;

  const themeToggle = (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            className="ml-auto"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          />
        }
      >
        {theme === "dark" ? <SunIcon /> : <MoonIcon />}
      </TooltipTrigger>
      <TooltipContent>{theme === "dark" ? "Light mode" : "Dark mode"}</TooltipContent>
    </Tooltip>
  );

  return (
    <div className="flex min-h-svh">
      <aside className="sticky top-0 hidden h-svh w-60 shrink-0 flex-col gap-5 overflow-y-auto border-r border-sidebar-border bg-sidebar px-3 py-5 text-sidebar-foreground md:flex">
        <div className="flex items-center gap-2 px-2">
          <h1 className="font-heading text-xl leading-7 font-bold">Hertls Icons</h1>
          <Badge variant="outline">v{CATALOG_VERSION}</Badge>
        </div>
        <CategoryNav
          items={categoryItems}
          value={activeCategory.value}
          onValueChange={setCategory}
          onManage={CAN_EDIT_CATALOG ? () => setManaging(true) : undefined}
        />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 px-4 pt-5 pb-3 sm:px-6">
          <h1 className="font-heading text-xl leading-7 font-bold md:hidden">Hertls Icons</h1>
          <h2 className="hidden font-heading text-xl leading-7 font-bold md:block">
            {activeCategory.label}
          </h2>
          <Badge variant="secondary" className="tabular-nums">
            {visibleCount} {visibleCount === 1 ? "icon" : "icons"}
          </Badge>
          <div className="ml-auto">{themeToggle}</div>
        </header>

        <div className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
          <div className="flex w-full flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
            <InputGroup className="min-w-48 flex-1">
              <InputGroupAddon>
                <MagnifyingGlassIcon />
              </InputGroupAddon>
              <InputGroupInput
                ref={searchRef}
                type="search"
                placeholder="Search icons  ( / )"
                aria-label="Search icons"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupText className="tabular-nums">{visibleCount}</InputGroupText>
              </InputGroupAddon>
            </InputGroup>

            {/* The sidebar replaces this on md+ screens. */}
            <Select
              items={flatCategoryItems.map(({ value, label }) => ({ value, label }))}
              value={activeCategory.value}
              onValueChange={(value) => setCategory(value ?? ALL_CATEGORIES)}
            >
              <SelectTrigger className="w-40 md:hidden" aria-label="Category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {categoryItems.flatMap((item) => [
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>,
                    ...(item.children ?? []).map((child) => (
                      <SelectItem key={child.value} value={child.value} className="pl-6">
                        {child.label}
                      </SelectItem>
                    )),
                  ])}
                </SelectGroup>
              </SelectContent>
            </Select>

            <ToggleGroup
              variant="outline"
              size="sm"
              spacing={0}
              aria-label="Weight"
              value={[weight]}
              onValueChange={(value) => {
                // Always keep one weight selected.
                if (value[0]) setWeight(value[0] as IconWeight);
              }}
            >
              {ICON_WEIGHTS.map((option) => (
                <ToggleGroupItem key={option} value={option} className="capitalize">
                  {option}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>

            <Field orientation="horizontal" className="w-auto shrink-0">
              <FieldLabel htmlFor="icon-size" className="shrink-0 text-xs">
                Size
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

            <Tooltip>
              <TooltipTrigger
                render={
                  <Field
                    orientation="horizontal"
                    className="w-auto shrink-0"
                    data-disabled={!strokeEnabled || undefined}
                  />
                }
              >
                <FieldLabel htmlFor="stroke-width-input" className="shrink-0 text-xs">
                  Stroke
                </FieldLabel>
                <Slider
                  aria-label="Stroke width"
                  className="w-24 shrink-0 data-horizontal:w-24"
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
                <InputGroup className="w-24 shrink-0">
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
                        aria-label="Reset to weight default"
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
              </TooltipTrigger>
              <TooltipContent>
                {strokeEnabled
                  ? strokeOverride === null
                    ? `${weight} default: ${DEFAULT_STROKE_WIDTH[weight]}px`
                    : `Overrides ${weight} default (${DEFAULT_STROKE_WIDTH[weight]}px)`
                  : "Fill and duotone are surface geometries; stroke width doesn't apply."}
              </TooltipContent>
            </Tooltip>

            <Field orientation="horizontal" className="w-auto shrink-0">
              <Switch id="show-planned" checked={showPlanned} onCheckedChange={setShowPlanned} />
              <FieldLabel htmlFor="show-planned" className="shrink-0 text-xs">
                待绘制
              </FieldLabel>
            </Field>

            <Popover>
              <PopoverTrigger render={<Button variant="outline" size="sm" />}>
                <PaletteIcon data-icon="inline-start" />
                Style
              </PopoverTrigger>
              <PopoverContent align="end" className="w-64">
                <PopoverHeader>
                  <PopoverTitle>Style</PopoverTitle>
                  <PopoverDescription>Applied to every icon in the grid.</PopoverDescription>
                </PopoverHeader>
                <FieldGroup className="gap-4">
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="icon-color">Primary</FieldLabel>
                    <Input
                      id="icon-color"
                      type="color"
                      className="w-14 cursor-pointer p-1"
                      value={color}
                      onChange={(event) => setColor(event.target.value)}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="icon-secondary">Secondary</FieldLabel>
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
                      Secondary opacity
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
                    <FieldLabel htmlFor="icon-mirrored">Mirror</FieldLabel>
                    <Switch id="icon-mirrored" checked={mirrored} onCheckedChange={setMirrored} />
                  </Field>
                </FieldGroup>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <main className="w-full flex-1 px-4 py-6 sm:px-6">
          {sections.length === 0 ? (
            <Empty className="border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <MagnifyingGlassIcon />
                </EmptyMedia>
                <EmptyTitle>No icons found</EmptyTitle>
                <EmptyDescription>Try another keyword or category.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <div className="flex flex-col gap-10">
              {sections.map((section) => (
                <section
                  key={section.id}
                  aria-labelledby={`section-${section.id}`}
                  className="flex flex-col gap-3"
                >
                  <div className="flex items-baseline gap-3">
                    <h3
                      id={`section-${section.id}`}
                      className="font-heading text-base leading-6 font-semibold"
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
                        ? `${section.entries.filter((entry) => entry.icon).length} / ${section.planned}`
                        : section.entries.length}
                    </Badge>
                  </div>
                  <Separator />
                  <ul className="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-2">
                    {section.entries.map(({ name, icon }) => (
                      // content-visibility skips layout/paint for off-screen tiles, so 1000+ icons stay cheap.
                      <li
                        key={name}
                        className="[contain-intrinsic-size:auto_6rem] [content-visibility:auto]"
                      >
                        {icon ? (
                          <button
                            type="button"
                            onClick={() => setSelectedName(icon.name)}
                            aria-label={name}
                            title={name === (icon.brand?.name ?? icon.name) ? name : `${name} → ${icon.brand?.name ?? icon.name}`}
                            className={cn(
                              "flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-lg border bg-card p-2 text-card-foreground transition-colors outline-none hover:bg-accent focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                              selected?.name === icon.name && "border-ring bg-accent",
                            )}
                          >
                            <span className="flex flex-1 items-center justify-center">
                              <icon.Component size={size} weight={weight} {...iconProps} />
                            </span>
                            <span className="w-full truncate text-center text-xs text-muted-foreground">
                              {name}
                            </span>
                          </button>
                        ) : (
                          <div
                            title={`${name} — not drawn yet`}
                            className="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-2 text-muted-foreground"
                          >
                            <span className="flex flex-1 items-center text-xs">待绘制</span>
                            <span className="w-full truncate text-center text-xs">{name}</span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </main>
      </div>

      <Sheet open={selected !== null} onOpenChange={(open) => !open && setSelectedName(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle>{selected.pascalName}</SheetTitle>
                <SheetDescription>
                  {selected.categories.map((id) => categoryLabels.get(id) ?? id).join(" · ") ||
                    "Uncategorized"}
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-6 px-4">
                <div className="grid aspect-[2/1] place-items-center rounded-lg bg-muted">
                  <selected.Component size={96} weight={weight} {...iconProps} />
                </div>

                {selected.brand ? (
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-2">
                      {(["original", "monochrome"] as const).map((mode) => (
                        <div key={mode} className="flex flex-col items-center gap-1 rounded-lg border py-3">
                          <BrandIcon name={selected.brand!.name as BrandName} mode={mode} size={32} />
                          <span className="text-xs capitalize">{mode}</span>
                          <span className="text-[10px] text-muted-foreground">
                            {mode === "original" ? selected.brand!.hex : "currentColor"}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Official mark from{" "}
                      <a className="underline" href={selected.brand.source} target="_blank" rel="noreferrer">
                        brand source
                      </a>
                      {selected.brand.guidelines && (
                        <>
                          {" · "}
                          <a className="underline" href={selected.brand.guidelines} target="_blank" rel="noreferrer">
                            usage guidelines
                          </a>
                        </>
                      )}
                      . Don't recolour or reshape it; monochrome only where the brand allows.
                    </p>
                  </div>
                ) : (
                  <ToggleGroup
                    variant="outline"
                    spacing={2}
                    aria-label="Weight"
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
                        aria-label={option}
                        className="h-auto flex-col gap-1 py-3"
                      >
                        {/* Toggle forces nested SVGs to size-4; this is a preview, so size it explicitly. */}
                        <selected.Component
                          size={32}
                          weight={option}
                          className="size-8"
                          {...iconProps}
                        />
                        <span className="text-xs capitalize">{option}</span>
                        <span className="text-[10px] text-muted-foreground">
                          {WEIGHT_KIND[option]}
                        </span>
                      </ToggleGroupItem>
                    ))}
                  </ToggleGroup>
                )}

                {!selected.brand && (
                  <IconCategoriesField icon={selected} categories={CATEGORIES} icons={ICONS} />
                )}

                {selected.aliases.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-medium">Also exported as</span>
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

                <Separator />

                <pre className="overflow-x-auto rounded-lg bg-muted p-4 font-mono text-xs leading-relaxed">
                  <code>{snippet}</code>
                </pre>
              </div>

              <SheetFooter className="flex-row">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => copy("name", selected.brand?.name ?? selected.pascalName)}
                >
                  {copiedKey === "name" ? (
                    <CheckIcon data-icon="inline-start" />
                  ) : (
                    <CopyIcon data-icon="inline-start" />
                  )}
                  Name
                </Button>
                <Button className="flex-1" onClick={() => copy("jsx", snippet)}>
                  {copiedKey === "jsx" ? (
                    <CheckIcon data-icon="inline-start" />
                  ) : (
                    <CopyIcon data-icon="inline-start" />
                  )}
                  Copy JSX
                </Button>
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
    </div>
  );
}
