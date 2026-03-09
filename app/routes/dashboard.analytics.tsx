import type { Route } from "./+types/dashboard.analytics";
import { AuthGuard } from "~/components/auth/auth-guard";
import { DashboardLayout } from "~/components/layout/dashboard-layout";
import { ThemeToggle } from "~/components/ui/theme-toggle";
import { defaultNavigationItems } from "~/lib/navigation";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Analytics - Dashboard" },
    { name: "description", content: "Analytics and insights for your dashboard" },
  ];
}

export default function Analytics() {
  return (
    <AuthGuard>
      <DashboardLayout
        navItems={defaultNavigationItems}
        showBreadcrumbs={true}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Analytics" },
        ]}
        slots={{
          headerRight: <ThemeToggle />,
        }}
      >
        <div className="space-y-6">
          {/* Page header */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
            <p className="text-muted-foreground mt-2">
              View detailed analytics and insights about your application performance and user behavior.
            </p>
          </div>

          {/* Placeholder content */}
          <div className="text-muted-foreground">
            Analytics charts and data visualizations will be displayed here.
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  );
}
