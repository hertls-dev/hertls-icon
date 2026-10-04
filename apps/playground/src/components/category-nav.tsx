import { GearSixIcon } from "@phosphor-icons/react";

import {
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";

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
  const { isMobile, setOpenMobile } = useSidebar();

  function select(next: string) {
    onValueChange(next);
    // On mobile the sidebar is a sheet; close it so the grid shows.
    if (isMobile) setOpenMobile(false);
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Categories</SidebarGroupLabel>
      {onManage && (
        <SidebarGroupAction title="Manage categories" onClick={onManage}>
          <GearSixIcon />
          <span className="sr-only">Manage categories</span>
        </SidebarGroupAction>
      )}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            const active = item.value === value;
            const expanded =
              item.children?.length &&
              (active || item.children.some((child) => child.value === value));
            return (
              <SidebarMenuItem key={item.value}>
                <SidebarMenuButton
                  isActive={active}
                  className="pr-8"
                  aria-current={active ? "page" : undefined}
                  onClick={() => select(item.value)}
                >
                  <span>{item.label}</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>{item.count}</SidebarMenuBadge>
                {expanded ? (
                  <SidebarMenuSub>
                    {item.children!.map((child) => {
                      const childActive = child.value === value;
                      return (
                        <SidebarMenuSubItem key={child.value}>
                          <SidebarMenuSubButton
                            render={<button type="button" />}
                            isActive={childActive}
                            aria-current={childActive ? "page" : undefined}
                            onClick={() => select(child.value)}
                            className="w-full pr-8"
                          >
                            <span>{child.label}</span>
                          </SidebarMenuSubButton>
                          <SidebarMenuBadge className="top-1.5">{child.count}</SidebarMenuBadge>
                        </SidebarMenuSubItem>
                      );
                    })}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
