import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import cls from "~/lib/cls";
import { ANIMATION_DURATION, ANIMATION_EASING } from "~/lib/constants";
import { SidebarNavItem } from "~/components/ui/sidebar-nav-item";
import { SidebarSection } from "~/components/ui/sidebar-section";

/**
 * Navigation item configuration for the Sidebar.
 */
export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  children?: NavItem[];
}

/**
 * CVA variants for Sidebar styling.
 * 
 * Variants:
 * - default: Full-width sidebar (280px) with icons and labels
 * - compact: Narrow sidebar (80px) with icons only, labels on hover
 * - floating: Elevated sidebar with shadow and rounded corners
 */
const sidebarVariants = cva(
  "flex flex-col border-r bg-card transition-colors",
  {
    variants: {
      variant: {
        default: "border-border",
        compact: "border-border",
        floating: "m-4 rounded-lg border shadow-lg",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface SidebarProps extends VariantProps<typeof sidebarVariants> {
  /**
   * Visual variant of the sidebar.
   */
  variant?: "default" | "compact" | "floating";
  
  /**
   * Whether the sidebar is collapsed.
   */
  collapsed?: boolean;
  
  /**
   * Callback when collapse state changes.
   */
  onCollapsedChange?: (collapsed: boolean) => void;
  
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

const STORAGE_KEY = "sidebar-collapsed";

/**
 * Sidebar component for desktop navigation.
 * 
 * Features:
 * - Collapse/expand functionality with localStorage persistence
 * - Multiple visual variants (default, compact, floating)
 * - Smooth Motion animations for width and opacity transitions
 * - Renders navigation items using SidebarNavItem and SidebarSection
 * - Optional footer slot for additional content
 * 
 * @example
 * ```tsx
 * <Sidebar
 *   variant="default"
 *   collapsed={false}
 *   navItems={navigationItems}
 *   footer={<UserProfile />}
 * />
 * ```
 */
const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
  (
    {
      variant = "default",
      collapsed: controlledCollapsed,
      onCollapsedChange,
      navItems,
      footer,
      className,
      ...props
    },
    ref
  ) => {
    // Internal state for collapsed, with localStorage persistence
    const [internalCollapsed, setInternalCollapsed] = React.useState<boolean>(() => {
      if (typeof window === "undefined") return false;
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : false;
    });

    // Use controlled or uncontrolled collapsed state
    const collapsed = controlledCollapsed ?? internalCollapsed;

    // Handle collapse toggle
    const handleToggle = React.useCallback(() => {
      const newCollapsed = !collapsed;
      
      // Update internal state
      setInternalCollapsed(newCollapsed);
      
      // Persist to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newCollapsed));
      }
      
      // Call external handler if provided
      onCollapsedChange?.(newCollapsed);
    }, [collapsed, onCollapsedChange]);

    // Sync localStorage when controlled collapsed changes
    React.useEffect(() => {
      if (controlledCollapsed !== undefined && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(controlledCollapsed));
      }
    }, [controlledCollapsed]);

    // Calculate width based on collapsed state and variant
    const getWidth = () => {
      if (collapsed) return 80;
      if (variant === "compact") return 80;
      return 280;
    };

    // Render navigation items recursively
    const renderNavItems = (items: NavItem[]) => {
      return items.map((item) => {
        if (item.children && item.children.length > 0) {
          return (
            <SidebarSection key={item.id} label={collapsed ? undefined : item.label}>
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
      <motion.div
        ref={ref}
        data-testid="sidebar"
        data-collapsed={collapsed}
        data-variant={variant}
        className={cls(sidebarVariants({ variant }), className)}
        initial={false}
        animate={{
          width: getWidth(),
        }}
        transition={{
          duration: ANIMATION_DURATION.slow / 1000,
          ease: ANIMATION_EASING.default,
        }}
        {...props}
      >
        {/* Navigation content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4">
          <motion.div
            initial={false}
            animate={{
              opacity: collapsed ? 0.8 : 1,
            }}
            transition={{
              duration: ANIMATION_DURATION.normal / 1000,
              ease: ANIMATION_EASING.default,
            }}
            className="space-y-4"
          >
            {renderNavItems(navItems)}
          </motion.div>
        </div>

        {/* Footer slot */}
        {footer && (
          <div className="border-t border-border p-4">
            <motion.div
              initial={false}
              animate={{
                opacity: collapsed ? 0.8 : 1,
              }}
              transition={{
                duration: ANIMATION_DURATION.normal / 1000,
                ease: ANIMATION_EASING.default,
              }}
            >
              {footer}
            </motion.div>
          </div>
        )}

        {/* Collapse toggle button */}
        <div className="border-t border-border p-2">
          <button
            type="button"
            onClick={handleToggle}
            className={cls(
              "flex w-full items-center justify-center rounded-md p-2 text-sm font-medium transition-colors",
              "hover:bg-accent hover:text-accent-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            )}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cls(
                "transition-transform",
                collapsed ? "rotate-180" : ""
              )}
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        </div>
      </motion.div>
    );
  }
);

Sidebar.displayName = "Sidebar";

export { Sidebar, sidebarVariants };
