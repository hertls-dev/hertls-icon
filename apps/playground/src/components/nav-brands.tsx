import type { NavItem } from "@/components/nav-main";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

/** sidebar-08's NavProjects: a flat list, here the brand-logo sections. */
export function NavBrands({
  label,
  parent,
  items,
  value,
  onSelect,
}: {
  label: string;
  /** The brand-logo category itself; its label selects every logo. */
  parent: NavItem;
  items: NavItem[];
  value: string;
  onSelect: (value: string) => void;
}) {
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel
        render={<button type="button" onClick={() => onSelect(parent.value)} />}
        className="cursor-pointer hover:text-sidebar-foreground"
      >
        {label}
      </SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const active = item.value === value;
          return (
            <SidebarMenuItem key={item.value}>
              <SidebarMenuButton
                isActive={active}
                aria-current={active ? "page" : undefined}
                className="pr-10"
                onClick={() => onSelect(item.value)}
              >
                {item.icon}
                <span>{item.label}</span>
              </SidebarMenuButton>
              <SidebarMenuBadge>{item.count}</SidebarMenuBadge>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
