import * as React from "react";
import { Link } from "react-router";
import { cva, type VariantProps } from "class-variance-authority";
import cls from "~/lib/cls";

/**
 * Breadcrumb item configuration for the Topbar.
 */
export interface Breadcrumb {
  label: string;
  href?: string;
}

/**
 * CVA variants for Topbar styling.
 * 
 * Variants:
 * - default: Standard height (64px) with solid background
 * - dense: Reduced height (48px) for compact layouts
 * - transparent: Transparent background with border-bottom only
 */
const topbarVariants = cva(
  "sticky top-0 z-40 w-full border-b bg-background transition-colors",
  {
    variants: {
      variant: {
        default: "h-16 border-border",
        dense: "h-12 border-border",
        transparent: "border-border bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface TopbarProps extends VariantProps<typeof topbarVariants> {
  /**
   * Visual variant of the topbar.
   */
  variant?: "default" | "dense" | "transparent";
  
  /**
   * Whether to show breadcrumb navigation.
   */
  showBreadcrumbs?: boolean;
  
  /**
   * Breadcrumb items to render.
   */
  breadcrumbs?: Breadcrumb[];
  
  /**
   * Content to render on the right side (typically ThemeToggle and UserMenu).
   */
  rightContent?: React.ReactNode;
  
  /**
   * Callback when mobile menu button is clicked.
   */
  onMenuClick?: () => void;
  
  /**
   * Whether the sidebar is collapsed (desktop only).
   */
  sidebarCollapsed?: boolean;
  
  /**
   * Callback when sidebar collapse toggle is clicked (desktop only).
   */
  onSidebarToggle?: () => void;
  
  /**
   * Additional CSS classes.
   */
  className?: string;
}

const MenuIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </svg>
);

const ChevronRightIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

/**
 * Topbar component for the dashboard header.
 * 
 * Features:
 * - Multiple visual variants (default, dense, transparent)
 * - Optional breadcrumb navigation
 * - Mobile menu button for drawer toggle
 * - Right content slot for actions (theme toggle, user menu, etc.)
 * - Responsive layout with mobile-first design
 * 
 * @example
 * ```tsx
 * <Topbar
 *   variant="default"
 *   showBreadcrumbs={true}
 *   breadcrumbs={[
 *     { label: "Dashboard", href: "/dashboard" },
 *     { label: "Analytics" }
 *   ]}
 *   rightContent={
 *     <>
 *       <ThemeToggle />
 *       <UserMenu user={currentUser} />
 *     </>
 *   }
 *   onMenuClick={() => setDrawerOpen(true)}
 * />
 * ```
 */
const Topbar = React.forwardRef<HTMLElement, TopbarProps>(
  (
    {
      variant = "default",
      showBreadcrumbs = false,
      breadcrumbs = [],
      rightContent,
      onMenuClick,
      sidebarCollapsed,
      onSidebarToggle,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <header
        ref={ref}
        data-testid="topbar"
        data-variant={variant}
        className={cls(topbarVariants({ variant }), className)}
        {...props}
      >
        <div className="flex h-full items-center justify-between px-4 md:px-6">
          {/* Left section: Mobile menu button + Desktop sidebar toggle + Breadcrumbs */}
          <div className="flex items-center gap-4">
            {/* Mobile menu button - only visible on mobile */}
            {onMenuClick && (
              <button
                type="button"
                onClick={onMenuClick}
                className={cls(
                  "inline-flex items-center justify-center rounded-md p-2",
                  "text-foreground transition-colors",
                  "hover:bg-accent hover:text-accent-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  "md:hidden"
                )}
                aria-label="Open navigation menu"
              >
                <MenuIcon />
              </button>
            )}

            {/* Desktop sidebar toggle - only visible on desktop */}
            {onSidebarToggle && (
              <button
                type="button"
                onClick={onSidebarToggle}
                className={cls(
                  "hidden md:inline-flex items-center justify-center rounded-md p-2",
                  "text-foreground transition-colors",
                  "hover:bg-accent hover:text-accent-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                )}
                aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                <MenuIcon />
              </button>
            )}

            {/* Breadcrumbs */}
            {showBreadcrumbs && breadcrumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="flex items-center">
                <ol className="flex items-center gap-2">
                  {breadcrumbs.map((breadcrumb, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    
                    return (
                      <li key={index} className="flex items-center gap-2">
                        {index > 0 && (
                          <ChevronRightIcon className="text-muted-foreground" />
                        )}
                        {breadcrumb.href && !isLast ? (
                          <Link
                            to={breadcrumb.href}
                            className={cls(
                              "text-sm font-medium transition-colors",
                              "text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {breadcrumb.label}
                          </Link>
                        ) : (
                          <span
                            className={cls(
                              "text-sm font-medium",
                              isLast ? "text-foreground" : "text-muted-foreground"
                            )}
                            aria-current={isLast ? "page" : undefined}
                          >
                            {breadcrumb.label}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}
          </div>

          {/* Right section: Custom content slot */}
          {rightContent && (
            <div className="flex items-center gap-2">
              {rightContent}
            </div>
          )}
        </div>
      </header>
    );
  }
);

Topbar.displayName = "Topbar";

export { Topbar, topbarVariants };
