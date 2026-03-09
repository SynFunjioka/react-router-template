import * as React from "react";
import { NavLink } from "react-router";
import cls from "~/lib/cls";
import { Badge } from "./badge";

export interface SidebarNavItemProps {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  active?: boolean;
  collapsed?: boolean;
}

const SidebarNavItem = React.forwardRef<HTMLAnchorElement, SidebarNavItemProps>(
  ({ label, href, icon: Icon, badge, active, collapsed, ...props }, ref) => {
    return (
      <NavLink
        ref={ref}
        to={href}
        className={({ isActive }) =>
          cls(
            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
            "hover:bg-accent hover:text-accent-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            (isActive || active)
              ? "bg-accent text-accent-foreground"
              : "text-muted-foreground",
            collapsed && "justify-center"
          )
        }
        title={collapsed ? label : undefined}
        {...props}
        end
      >
        {Icon && <Icon className="h-5 w-5 shrink-0" />}
        {!collapsed && (
          <>
            <span className="flex-1">{label}</span>
            {badge !== undefined && (
              <Badge variant="secondary" className="ml-auto">
                {badge}
              </Badge>
            )}
          </>
        )}
      </NavLink>
    );
  }
);

SidebarNavItem.displayName = "SidebarNavItem";

export { SidebarNavItem };
