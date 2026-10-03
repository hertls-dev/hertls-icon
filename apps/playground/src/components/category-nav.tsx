import { GearSixIcon } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";

export interface CategoryNavItem {
  value: string;
  label: string;
  count: number;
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
        const active = item.value === value;
        return (
          <Button
            key={item.value}
            variant={active ? "secondary" : "ghost"}
            size="sm"
            className="justify-between font-normal"
            aria-current={active ? "page" : undefined}
            onClick={() => onValueChange(item.value)}
          >
            <span className="truncate">{item.label}</span>
            <span className="text-xs text-muted-foreground tabular-nums">{item.count}</span>
          </Button>
        );
      })}
    </nav>
  );
}
