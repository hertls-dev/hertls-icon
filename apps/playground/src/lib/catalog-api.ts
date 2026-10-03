import type { CategoryUpdate } from "../../catalog-api";
import type { CategoryInfo } from "@/lib/icons";

/** Category edits are written to catalog/icons.json by a dev-server endpoint, so only in dev. */
export const CAN_EDIT_CATALOG = import.meta.env.DEV;

export const CATEGORY_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Saves the full category registry and every icon's category list. On success Vite
 * reloads the catalog module, so the UI picks up the change without local state.
 */
export async function saveCategories(
  categories: CategoryInfo[],
  icons: { name: string; categories: string[] }[],
) {
  const body: CategoryUpdate = {
    categories: Object.fromEntries(
      categories.map(({ id, label, description, parent, members }) => [
        id,
        {
          label,
          ...(description ? { description } : {}),
          ...(parent ? { parent } : {}),
          ...(members ? { members } : {}),
        },
      ]),
    ),
    iconCategories: Object.fromEntries(icons.map((icon) => [icon.name, icon.categories])),
  };

  const response = await fetch("/api/catalog/categories", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as { errors?: string[] } | null;
    throw new Error(data?.errors?.join("\n") ?? `Save failed (${response.status})`);
  }
}
