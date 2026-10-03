import { GearSixIcon } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface CategoryNavItem {
  value: string;
  label: string;
  count: number;
  /** Sections of this category; listed under it while it or one of them is active. */
  children?: CategoryNavItem[];
}

export function CategoryNav({
  items,
  value,
  onValueChange,
  onManage,
}: {
  items: CategoryNavItem[];
  value: string;
  onValueChange: (value: string) => void;
  /** Omit to hide the manage button (e.g. in the static build). */
  onManage?: () => void;
}) {
  function renderItem(item: CategoryNavItem, nested = false) {
    const active = item.value === value;
    return (
      <Button
        key={item.value}
        variant={active ? "secondary" : "ghost"}
        size="sm"
        className={cn("justify-between font-normal", nested && "pl-5")}
        aria-current={active ? "page" : undefined}
        onClick={() => onValueChange(item.value)}
      >
        <span className="truncate">{item.label}</span>
        <span className="text-xs text-muted-foreground tabular-nums">{item.count}</span>
      </Button>
    );
  }

  return (
    <nav aria-label="Categories" className="flex flex-col gap-1">
      <div className="flex h-7 items-center justify-between px-2">
        <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Categories
        </span>
        {onManage && (
          <Button variant="ghost" size="icon-xs" aria-label="Manage categories" onClick={onManage}>
            <GearSixIcon />
          </Button>
        )}
      </div>
      {items.map((item) => {
        const expanded =
          item.children?.length &&
          (item.value === value || item.children.some((child) => child.value === value));
        return (
          <div key={item.value} className="flex flex-col gap-1">
            {renderItem(item)}
            {expanded ? (
              <div className="ml-2 flex flex-col gap-0.5 border-l pl-1">
                {item.children!.map((child) => renderItem(child, true))}
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
