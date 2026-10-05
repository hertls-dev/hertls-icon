import { useEffect, useState, type ReactNode } from "react";
import { CaretRightIcon } from "@phosphor-icons/react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { useI18n } from "@/lib/i18n";

export interface NavItem {
  value: string;
  label: string;
  count: number;
  icon?: ReactNode;
  /** Sections of this category, shown in a collapsible sub-menu. */
  children?: NavItem[];
}

const containsValue = (item: NavItem, value: string) =>
  item.value === value || Boolean(item.children?.some((child) => child.value === value));

/** sidebar-08's NavMain, driven by the category filter instead of links. */
export function NavMain({
  label,
  items,
  value,
  onSelect,
}: {
  label: string;
  items: NavItem[];
  value: string;
  onSelect: (value: string) => void;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(
    () => new Set(items.filter((item) => containsValue(item, value)).map((item) => item.value)),
  );

  // Reveal the active category's sections, e.g. after picking one from the breadcrumb.
  useEffect(() => {
    const parent = items.find((item) => item.children?.length && containsValue(item, value));
    if (parent) setOpen((current) => (current.has(parent.value) ? current : new Set(current).add(parent.value)));
  }, [items, value]);

  function setItemOpen(id: string, next: boolean) {
    setOpen((current) => {
      const copy = new Set(current);
      if (next) copy.add(id);
      else copy.delete(id);
      return copy;
    });
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const active = item.value === value;
          const hasChildren = Boolean(item.children?.length);
          return (
            <Collapsible
              key={item.value}
              open={hasChildren && open.has(item.value)}
              onOpenChange={(next) => setItemOpen(item.value, next)}
              render={<SidebarMenuItem />}
            >
              <SidebarMenuButton
                tooltip={item.label}
                isActive={active}
                aria-current={active ? "page" : undefined}
                className={hasChildren ? "pr-16" : "pr-10"}
                onClick={() => {
                  onSelect(item.value);
                  if (hasChildren) setItemOpen(item.value, true);
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </SidebarMenuButton>
              {/* Leave room for the caret on collapsible rows. */}
              <SidebarMenuBadge className={hasChildren ? "right-8" : undefined}>
                {item.count}
              </SidebarMenuBadge>
              {hasChildren ? (
                <>
                  <CollapsibleTrigger
                    render={<SidebarMenuAction className="aria-expanded:rotate-90" />}
                  >
                    <CaretRightIcon />
                    <span className="sr-only">{t("nav.toggle", { label: item.label })}</span>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.children!.map((child) => {
                        const childActive = child.value === value;
                        return (
                          <SidebarMenuSubItem key={child.value}>
                            <SidebarMenuSubButton
                              render={<button type="button" />}
                              isActive={childActive}
                              aria-current={childActive ? "page" : undefined}
                              className="w-full pr-8"
                              onClick={() => onSelect(child.value)}
                            >
                              <span>{child.label}</span>
                            </SidebarMenuSubButton>
                            <SidebarMenuBadge className="top-1.5">{child.count}</SidebarMenuBadge>
                          </SidebarMenuSubItem>
                        );
                      })}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </>
              ) : null}
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
