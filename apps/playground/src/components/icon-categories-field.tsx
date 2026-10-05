import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { CAN_EDIT_CATALOG, saveCategories } from "@/lib/catalog-api";
import { useI18n } from "@/lib/i18n";
import type { CategoryInfo, IconEntry } from "@/lib/icons";

/** Category assignment for one icon: checkboxes in dev, read-only badges in the static build. */
export function IconCategoriesField({
  icon,
  categories,
  icons,
}: {
  icon: IconEntry;
  categories: CategoryInfo[];
  icons: IconEntry[];
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t, categoryLabel } = useI18n();

  if (!CAN_EDIT_CATALOG) {
    const labels = new Map(categories.map((category) => [category.id, categoryLabel(category)]));
    return (
      <div className="flex flex-wrap gap-1.5">
        {icon.categories.map((id) => (
          <Badge key={id} variant="outline">
            {labels.get(id) ?? id}
          </Badge>
        ))}
      </div>
    );
  }

  async function toggle(id: string, checked: boolean) {
    const next = categories
      .map((category) => category.id)
      .filter((cid) => (cid === id ? checked : icon.categories.includes(cid)));
    setPending(true);
    setError(null);
    try {
      await saveCategories(
        categories,
        icons.map((entry) => (entry.name === icon.name ? { ...entry, categories: next } : entry)),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setPending(false);
    }
  }

  function renderCheckbox(category: CategoryInfo) {
    const id = `icon-category-${category.id}`;
    return (
      <Field key={category.id} orientation="horizontal" data-disabled={pending || undefined}>
        <Checkbox
          id={id}
          checked={icon.categories.includes(category.id)}
          disabled={pending}
          onCheckedChange={(checked) => void toggle(category.id, checked)}
        />
        <FieldLabel htmlFor={id} className="font-normal">
          {categoryLabel(category)}
        </FieldLabel>
      </Field>
    );
  }

  const topLevel = categories.filter((category) => !category.parent);
  return (
    <FieldSet>
      <FieldLegend variant="label">{t("field.categories")}</FieldLegend>
      <FieldGroup data-slot="checkbox-group" className="grid grid-cols-2 gap-3">
        {topLevel.map(renderCheckbox)}
      </FieldGroup>
      {topLevel.map((parent) => {
        const sections = categories.filter((category) => category.parent === parent.id);
        if (!sections.length) return null;
        return (
          <FieldSet key={parent.id}>
            <FieldLegend variant="label">{t("field.sections", { label: categoryLabel(parent) })}</FieldLegend>
            <FieldGroup data-slot="checkbox-group" className="grid grid-cols-2 gap-3">
              {sections.map(renderCheckbox)}
            </FieldGroup>
          </FieldSet>
        );
      })}
      {error && <FieldError className="whitespace-pre-line">{error}</FieldError>}
    </FieldSet>
  );
}
