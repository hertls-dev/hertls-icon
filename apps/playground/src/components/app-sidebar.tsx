import type { ComponentProps } from "react";
import { GearSixIcon } from "@phosphor-icons/react";
import { Grid4 } from "@hertls/icons-react";

import { NavBrands } from "@/components/nav-brands";
import { NavMain, type NavItem } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { useI18n } from "@/lib/i18n";

/** sidebar-08 shell: brand header, collapsible categories, brand logos, secondary actions. */
export function AppSidebar({
  version,
  iconCount,
  items,
  brands,
  value,
  onValueChange,
  onManage,
  ...props
}: {
  version: string;
  iconCount: number;
  items: NavItem[];
  /** The brand-logo category with its sections as children. */
  brands?: NavItem;
  value: string;
  onValueChange: (value: string) => void;
  /** Omit to hide "Manage categories" (e.g. in the static build). */
  onManage?: () => void;
} & ComponentProps<typeof Sidebar>) {
  const { isMobile, setOpenMobile } = useSidebar();
  const { t } = useI18n();

  function select(next: string) {
    onValueChange(next);
    // On mobile the sidebar is a sheet; close it so the grid shows.
    if (isMobile) setOpenMobile(false);
  }

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="before:hidden" onClick={() => select(items[0].value)}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Grid4 size={20} weight="bold" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-heading font-semibold">Hertls Icons</span>
                <span className="truncate text-xs text-muted-foreground tabular-nums">
                  {t("header.meta", { version, n: iconCount })}
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain label={t("nav.icons")} items={items} value={value} onSelect={select} />
        {brands?.children?.length ? (
          <NavBrands
            label={brands.label}
            parent={brands}
            items={brands.children}
            value={value}
            onSelect={select}
          />
        ) : null}
        {onManage && (
          <NavSecondary
            className="mt-auto"
            items={[{ title: t("nav.manage"), icon: <GearSixIcon />, onClick: onManage }]}
          />
        )}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
