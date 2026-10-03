import { useState, type FormEvent } from "react";
import {
  CaretDownIcon,
  CaretUpIcon,
  PencilSimpleIcon,
  PlusIcon,
  TrashIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { CATEGORY_ID_PATTERN, saveCategories } from "@/lib/catalog-api";
import { cn } from "@/lib/utils";
import type { CategoryInfo, IconEntry } from "@/lib/icons";

type Draft = { label: string; description: string };

const EMPTY_NEW = { id: "", label: "", description: "" };

export function CategoryManager({
  open,
  onOpenChange,
  categories,
  icons,
  counts,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: CategoryInfo[];
  icons: IconEntry[];
  counts: Map<string, number>;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Draft>({ label: "", description: "" });
  const [newDraft, setNewDraft] = useState(EMPTY_NEW);
  const [deleteTarget, setDeleteTarget] = useState<CategoryInfo | null>(null);

  async function save(nextCategories: CategoryInfo[], nextIcons = icons) {
    setPending(true);
    setError(null);
    try {
      await saveCategories(nextCategories, nextIcons);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      return false;
    } finally {
      setPending(false);
    }
  }

  function move(index: number, delta: -1 | 1) {
    const next = [...categories];
    [next[index], next[index + delta]] = [next[index + delta], next[index]];
    void save(next);
  }

  async function commitEdit(id: string) {
    const label = editDraft.label.trim();
    if (!label) return;
    const description = editDraft.description.trim() || undefined;
    const ok = await save(
      categories.map((category) =>
        category.id === id ? { ...category, label, description } : category,
      ),
    );
    if (ok) setEditingId(null);
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const id = deleteTarget.id;
    const ok = await save(
      categories.filter((category) => category.id !== id),
      // Removing a category only detaches it; the icons stay in the catalog.
      icons.map((icon) => ({ ...icon, categories: icon.categories.filter((c) => c !== id) })),
    );
    if (ok) setDeleteTarget(null);
  }

  const newId = newDraft.id.trim();
  const idError = !newId
    ? null
    : !CATEGORY_ID_PATTERN.test(newId)
      ? "Use lowercase letters, numbers and single hyphens, e.g. outdoor-sports."
      : categories.some((category) => category.id === newId)
        ? `"${newId}" already exists.`
        : null;
  const canAdd = Boolean(newId && newDraft.label.trim() && !idError && !pending);

  async function addCategory(event: FormEvent) {
    event.preventDefault();
    if (!canAdd) return;
    const ok = await save([
      ...categories,
      {
        id: newId,
        label: newDraft.label.trim(),
        description: newDraft.description.trim() || undefined,
      },
    ]);
    if (ok) setNewDraft(EMPTY_NEW);
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Manage categories</DialogTitle>
            <DialogDescription>
              Changes are validated and saved to{" "}
              <code className="font-mono">catalog/icons.json</code>. Order here is the order in the
              sidebar.
            </DialogDescription>
          </DialogHeader>

          {error && (
            <Alert variant="destructive">
              <WarningCircleIcon />
              <AlertTitle>Couldn't save</AlertTitle>
              <AlertDescription className="whitespace-pre-line">{error}</AlertDescription>
            </Alert>
          )}

          <ul
            className="-mx-1 flex max-h-[45svh] flex-col gap-2 overflow-y-auto px-1"
            aria-label="Categories"
          >
            {categories.map((category, index) =>
              editingId === category.id ? (
                <li key={category.id} className="rounded-lg border p-3">
                  <form
                    className="flex flex-col gap-3"
                    onSubmit={(event) => {
                      event.preventDefault();
                      void commitEdit(category.id);
                    }}
                  >
                    <FieldGroup className="grid gap-3 sm:grid-cols-2">
                      <Field data-invalid={!editDraft.label.trim() || undefined}>
                        <FieldLabel htmlFor={`edit-label-${category.id}`}>Label</FieldLabel>
                        <Input
                          id={`edit-label-${category.id}`}
                          autoFocus
                          value={editDraft.label}
                          aria-invalid={!editDraft.label.trim() || undefined}
                          onChange={(event) =>
                            setEditDraft({ ...editDraft, label: event.target.value })
                          }
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor={`edit-desc-${category.id}`}>Description</FieldLabel>
                        <Input
                          id={`edit-desc-${category.id}`}
                          value={editDraft.description}
                          onChange={(event) =>
                            setEditDraft({ ...editDraft, description: event.target.value })
                          }
                        />
                      </Field>
                    </FieldGroup>
                    <div className="flex items-center justify-end gap-2">
                      <span className="mr-auto font-mono text-xs text-muted-foreground">
                        {category.id}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" size="sm" disabled={pending || !editDraft.label.trim()}>
                        {pending && <Spinner data-icon="inline-start" />}
                        Save
                      </Button>
                    </div>
                  </form>
                </li>
              ) : (
                <li
                  key={category.id}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border p-2",
                    category.parent && "ml-6",
                  )}
                >
                  <div className="flex flex-col">
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Move ${category.label} up`}
                      disabled={pending || index === 0}
                      onClick={() => move(index, -1)}
                    >
                      <CaretUpIcon />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Move ${category.label} down`}
                      disabled={pending || index === categories.length - 1}
                      onClick={() => move(index, 1)}
                    >
                      <CaretDownIcon />
                    </Button>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="truncate font-medium">{category.label}</span>
                      <span className="font-mono text-xs text-muted-foreground">{category.id}</span>
                    </div>
                    {category.description && (
                      <p className="truncate text-xs text-muted-foreground">
                        {category.description}
                      </p>
                    )}
                  </div>
                  <Badge variant="secondary" className="tabular-nums">
                    {counts.get(category.id) ?? 0}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Edit ${category.label}`}
                    disabled={pending}
                    onClick={() => {
                      setEditingId(category.id);
                      setEditDraft({
                        label: category.label,
                        description: category.description ?? "",
                      });
                    }}
                  >
                    <PencilSimpleIcon />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Delete ${category.label}`}
                    disabled={pending}
                    onClick={() => setDeleteTarget(category)}
                  >
                    <TrashIcon />
                  </Button>
                </li>
              ),
            )}
          </ul>

          <Separator />

          <form className="flex flex-col gap-3" onSubmit={addCategory}>
            <FieldGroup className="grid gap-3 sm:grid-cols-[1fr_1fr]">
              <Field data-invalid={Boolean(idError) || undefined}>
                <FieldLabel htmlFor="new-category-id">ID</FieldLabel>
                <Input
                  id="new-category-id"
                  placeholder="weather"
                  className="font-mono"
                  value={newDraft.id}
                  aria-invalid={Boolean(idError) || undefined}
                  onChange={(event) => setNewDraft({ ...newDraft, id: event.target.value })}
                />
                {idError && <FieldError>{idError}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="new-category-label">Label</FieldLabel>
                <Input
                  id="new-category-label"
                  placeholder="天气"
                  value={newDraft.label}
                  onChange={(event) => setNewDraft({ ...newDraft, label: event.target.value })}
                />
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="new-category-desc">Description</FieldLabel>
                <Input
                  id="new-category-desc"
                  placeholder="Optional"
                  value={newDraft.description}
                  onChange={(event) =>
                    setNewDraft({ ...newDraft, description: event.target.value })
                  }
                />
              </Field>
            </FieldGroup>
            <Button type="submit" className="self-end" disabled={!canAdd}>
              {pending ? (
                <Spinner data-icon="inline-start" />
              ) : (
                <PlusIcon data-icon="inline-start" />
              )}
              Add category
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(next) => !next && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete “{deleteTarget?.label}”?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget && (counts.get(deleteTarget.id) ?? 0) > 0
                ? `${counts.get(deleteTarget.id)} icon(s) will be removed from this category. The icons themselves are kept.`
                : "No icons use this category."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={pending}
              onClick={() => void confirmDelete()}
            >
              {pending && <Spinner data-icon="inline-start" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
