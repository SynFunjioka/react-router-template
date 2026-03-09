import type { Route } from "./+types/dashboard";
import { AuthGuard } from "~/components/auth/auth-guard";
import { DashboardLayout } from "~/components/layout/dashboard-layout";
import { Card, CardHeader, CardContent } from "~/components/ui/card";
import { ThemeToggle } from "~/components/ui/theme-toggle";
import { StatsCard } from "~/components/dashboard/stats-card";
import { SidebarUserProfile } from "~/components/ui/sidebar-user-profile";
import { defaultNavigationItems } from "~/lib/navigation";
import { LuActivity, LuDollarSign, LuUsers } from "react-icons/lu";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard - Overview" },
    { name: "description", content: "Dashboard overview with key metrics and statistics" },
  ];
}

export default function Dashboard() {
  return (
    <AuthGuard>
      <DashboardLayout
        headerVariant="dense"
        navItems={defaultNavigationItems}
        showBreadcrumbs={true}
        breadcrumbs={[{ label: "Dashboard" }]}
        slots={{
          headerRight: <ThemeToggle />,
          sidebarFooter: <SidebarUserProfile />,
        }}
      >
        <div className="space-y-6">
          {/* Page header */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
            <p className="text-muted-foreground mt-2">
              Welcome to your dashboard. Here's an overview of your key metrics.
            </p>
          </div>

          {/* Stats cards grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Total Users"
              value="2,543"
              change="+12.5% from last month"
              icon={ <LuUsers /> }
            />

            <StatsCard
              title="Revenue"
              value="$45,231"
              change="+8.2% from last month"
              icon={ <LuDollarSign /> }
            />

            <StatsCard
              title="Active Sessions"
              value="573"
              change="+4.1% from last hour"
              icon={ <LuActivity /> }
            />

            <StatsCard
              title="Conversion Rate"
              value="3.24%"
              change="-0.3% from last month"
              icon={ <LuActivity /> }
            />
          </div>

          {/* Additional content section */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Recent Activity</h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Recent activity feed will be displayed here.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Quick Actions</h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Quick action buttons will be displayed here.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  );
}