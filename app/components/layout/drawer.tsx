import * as React from "react";
import cls from "~/lib/cls";
import { Sheet } from "~/components/ui/sheet";
import { SidebarNavItem } from "~/components/ui/sidebar-nav-item";
import { SidebarSection } from "~/components/ui/sidebar-section";

/**
 * Navigation item configuration for the Drawer.
 */
export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  children?: NavItem[];
}

export interface DrawerProps {
  /**
   * Whether the drawer is open.
   */
  open: boolean;
  
  /**
   * Callback when open state changes.
   */
  onOpenChange: (open: boolean) => void;
  
  /**
   * Navigation items to render.
   */
  navItems: NavItem[];
  
  /**
   * Optional footer content.
   */
  footer?: React.ReactNode;
  
  /**
   * Additional CSS classes.
   */
  className?: string;
}

/**
 * Drawer component for mobile navigation.
 * 
 * Features:
 * - Built on Sheet component (Radix Dialog)
 * - Slide-in animation from left using Motion
 * - Backdrop overlay that closes drawer on click
 * - Renders navigation items using SidebarNavItem and SidebarSection
 * - Optional footer slot for additional content
 * 
 * @example
 * ```tsx
 * <Drawer
 *   open={drawerOpen}
 *   onOpenChange={setDrawerOpen}
 *   navItems={navigationItems}
 *   footer={<UserProfile />}
 * />
 * ```
 */
const Drawer = React.forwardRef<HTMLDivElement, DrawerProps>(
  ({ open, onOpenChange, navItems, footer, className }, ref) => {
    // Render navigation items recursively
    const renderNavItems = (items: NavItem[]) => {
      return items.map((item) => {
        if (item.children && item.children.length > 0) {
          return (
            <SidebarSection key={item.id} label={item.label}>
              {item.children.map((child) => (
                <SidebarNavItem
                  key={child.id}
                  label={child.label}
                  href={child.href}
                  icon={child.icon}
                  badge={child.badge}
                />
              ))}
            </SidebarSection>
          );
        }

        return (
          <SidebarNavItem
            key={item.id}
            label={item.label}
            href={item.href}
            icon={item.icon}
            badge={item.badge}
          />
        );
      });
    };

    return (
      <Sheet
        open={open}
        onOpenChange={onOpenChange}
        side="left"
        title="Navigation"
      >
        <div ref={ref} className={cls("flex flex-col h-full", className)}>
          {/* Navigation content */}
          <div className="flex-1 overflow-y-auto space-y-4">
            {renderNavItems(navItems)}
          </div>

          {/* Footer slot */}
          {footer && (
            <div className="border-t border-border pt-4 mt-4">
              {footer}
            </div>
          )}
        </div>
      </Sheet>
    );
  }
);

Drawer.displayName = "Drawer";

export { Drawer };
