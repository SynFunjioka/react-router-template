import * as React from "react";
import cls from "~/lib/cls";
import { LayoutProvider, useLayout } from "~/lib/layout-context";
import { Sidebar, type NavItem } from "./sidebar";
import { Drawer } from "./drawer";
import { Topbar, type Breadcrumb } from "./topbar";

/**
 * Slot content for custom injection points in the layout.
 */
export interface DashboardLayoutSlots {
  /**
   * Content to render in the right side of the header (e.g., ThemeToggle, UserMenu).
   */
  headerRight?: React.ReactNode;
  
  /**
   * Content to render in the sidebar footer.
   */
  sidebarFooter?: React.ReactNode;
  
  /**
   * Content to render above the main content area.
   */
  contentHeader?: React.ReactNode;
}

export interface DashboardLayoutProps {
  /**
   * Visual variant of the sidebar.
   * @default "default"
   */
  sidebarVariant?: "default" | "compact" | "floating";
  
  /**
   * Initial collapsed state of the sidebar.
   * @default false
   */
  sidebarCollapsed?: boolean;
  
  /**
   * Visual variant of the header/topbar.
   * @default "default"
   */
  headerVariant?: "default" | "dense" | "transparent";
  
  /**
   * Padding applied to the main content area.
   * @default "md"
   */
  contentPadding?: "none" | "sm" | "md" | "lg";
  
  /**
   * Whether to show the footer.
   * @default false
   */
  showFooter?: boolean;
  
  /**
   * Whether to show breadcrumb navigation in the header.
   * @default false
   */
  showBreadcrumbs?: boolean;
  
  /**
   * Breadcrumb items to display.
   */
  breadcrumbs?: Breadcrumb[];
  
  /**
   * Navigation items for the sidebar and drawer.
   */
  navItems?: NavItem[];
  
  /**
   * Slot content for custom injection points.
   */
  slots?: DashboardLayoutSlots;
  
  /**
   * Main content to render.
   */
  children: React.ReactNode;
  
  /**
   * Additional CSS classes for the layout container.
   */
  className?: string;
}

/**
 * Internal component that uses the layout context.
 */
const DashboardLayoutInner = React.forwardRef<HTMLDivElement, DashboardLayoutProps>(
  (
    {
      sidebarVariant = "default",
      sidebarCollapsed: initialSidebarCollapsed = false,
      headerVariant = "default",
      contentPadding = "md",
      showFooter = false,
      showBreadcrumbs = false,
      breadcrumbs = [],
      navItems = [],
      slots = {},
      children,
      className,
    },
    ref
  ) => {
    const { sidebarCollapsed, setSidebarCollapsed, drawerOpen, setDrawerOpen } = useLayout();

    // Initialize sidebar collapsed state only once on mount if explicitly provided
    const hasInitialized = React.useRef(false);
    React.useEffect(() => {
      if (!hasInitialized.current && initialSidebarCollapsed !== false) {
        setSidebarCollapsed(initialSidebarCollapsed);
        hasInitialized.current = true;
      }
    }, []);

    // Get content padding classes
    const getContentPaddingClass = () => {
      switch (contentPadding) {
        case "none":
          return "";
        case "sm":
          return "p-4";
        case "md":
          return "p-6";
        case "lg":
          return "p-8";
        default:
          return "p-6";
      }
    };

    return (
      <div
        ref={ref}
        data-testid="dashboard-layout"
        className={cls(
          "grid min-h-screen",
          "grid-rows-[auto_1fr_auto]",
          "md:grid-cols-[auto_1fr]",
          className
        )}
      >
        {/* Sidebar - Desktop only (md+) */}
        <aside className="hidden md:flex md:row-span-2">
          <Sidebar
            variant={sidebarVariant}
            collapsed={sidebarCollapsed}
            onCollapsedChange={setSidebarCollapsed}
            navItems={navItems}
            footer={slots.sidebarFooter}
          />
        </aside>

        {/* Drawer - Mobile only (below md) */}
        <Drawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          navItems={navItems}
          footer={slots.sidebarFooter}
        />

        {/* Topbar - spans full width on mobile, right column on desktop */}
        <Topbar
          variant={headerVariant}
          showBreadcrumbs={showBreadcrumbs}
          breadcrumbs={breadcrumbs}
          rightContent={slots.headerRight}
          onMenuClick={() => setDrawerOpen(true)}
          sidebarCollapsed={sidebarCollapsed}
          onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="md:col-start-2"
        />

        {/* Main content area */}
        <main
          className={cls(
            "flex flex-col",
            "md:col-start-2",
            getContentPaddingClass()
          )}
        >
          {/* Content header slot */}
          {slots.contentHeader && (
            <div className="mb-6">
              {slots.contentHeader}
            </div>
          )}

          {/* Main content */}
          <div className="flex-1">
            {children}
          </div>
        </main>

        {/* Footer - conditionally rendered */}
        {showFooter && (
          <footer
            className={cls(
              "border-t border-border bg-card",
              "p-4 text-center text-sm text-muted-foreground",
              "md:col-start-2"
            )}
          >
            <p>&copy; {new Date().getFullYear()} Dashboard Template. All rights reserved.</p>
          </footer>
        )}
      </div>
    );
  }
);

DashboardLayoutInner.displayName = "DashboardLayoutInner";

/**
 * DashboardLayout component - the central layout orchestrator.
 * 
 * Features:
 * - Prop-based configuration for all layout aspects
 * - Responsive behavior: Sidebar on desktop (md+), Drawer on mobile
 * - Multiple variants for sidebar and header
 * - Configurable content padding
 * - Optional footer and breadcrumbs
 * - Slot-based content injection (headerRight, sidebarFooter, contentHeader)
 * - CSS Grid-based layout structure
 * - Integrated with LayoutProvider for state management
 * 
 * @example
 * ```tsx
 * <DashboardLayout
 *   sidebarVariant="default"
 *   headerVariant="default"
 *   contentPadding="md"
 *   showBreadcrumbs={true}
 *   breadcrumbs={[
 *     { label: "Dashboard", href: "/dashboard" },
 *     { label: "Analytics" }
 *   ]}
 *   navItems={navigationItems}
 *   slots={{
 *     headerRight: (
 *       <>
 *         <ThemeToggle />
 *         <UserMenu user={currentUser} />
 *       </>
 *     ),
 *     sidebarFooter: <UserProfile />,
 *     contentHeader: <PageHeader title="Analytics" />
 *   }}
 * >
 *   <YourContent />
 * </DashboardLayout>
 * ```
 */
export const DashboardLayout = React.forwardRef<HTMLDivElement, DashboardLayoutProps>(
  (props, ref) => {
    return (
      <LayoutProvider>
        <DashboardLayoutInner ref={ref} {...props} />
      </LayoutProvider>
    );
  }
);

DashboardLayout.displayName = "DashboardLayout";

export type { NavItem, Breadcrumb };
