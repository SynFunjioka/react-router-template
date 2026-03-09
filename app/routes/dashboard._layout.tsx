import { Outlet, useMatches } from "react-router";
import { AuthGuard } from "~/components/auth/auth-guard";
import { DashboardLayout, type Breadcrumb } from "~/components/layout/dashboard-layout";
import { ThemeToggle } from "~/components/ui/theme-toggle";
import { SidebarUserProfile } from "~/components/ui/sidebar-user-profile";
import { defaultNavigationItems } from "~/lib/navigation";

interface RouteHandle {
  breadcrumbs?: Breadcrumb[];
}

/**
 * Layout compartido para todas las rutas del dashboard.
 * Incluye AuthGuard, DashboardLayout con sidebar, header y configuración común.
 * 
 * Las rutas hijas pueden exportar un `handle` con breadcrumbs:
 * ```tsx
 * export const handle = {
 *   breadcrumbs: [
 *     { label: "Dashboard", href: "/dashboard" },
 *     { label: "Analytics" }
 *   ]
 * };
 * ```
 */
export default function DashboardLayoutRoute() {
  const matches = useMatches();
  
  // Obtener breadcrumbs de todas las rutas que los definan
  const breadcrumbs = matches
    .filter((match): match is typeof match & { handle: RouteHandle } => {
      return Boolean((match.handle as RouteHandle)?.breadcrumbs);
    })
    .flatMap((match) => match.handle.breadcrumbs!);

  return (
    <AuthGuard>
      <DashboardLayout
        navItems={defaultNavigationItems}
        showBreadcrumbs={breadcrumbs.length > 0}
        breadcrumbs={breadcrumbs}
        slots={{
          headerRight: <ThemeToggle />,
          sidebarFooter: <SidebarUserProfile />,
        }}
      >
        <Outlet />
      </DashboardLayout>
    </AuthGuard>
  );
}
