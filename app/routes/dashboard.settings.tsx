import type { Route } from "./+types/dashboard.settings";
import { AuthGuard } from "~/components/auth/auth-guard";
import { DashboardLayout } from "~/components/layout/dashboard-layout";
import { ThemeToggle } from "~/components/ui/theme-toggle";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "~/components/ui/tabs";
import { Card, CardHeader, CardContent } from "~/components/ui/card";
import { defaultNavigationItems } from "~/lib/navigation";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Settings - Dashboard" },
    { name: "description", content: "Manage your dashboard settings and preferences" },
  ];
}

export default function Settings() {
  return (
    <AuthGuard>
      <DashboardLayout
        navItems={defaultNavigationItems}
        showBreadcrumbs={true}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Settings" },
        ]}
        slots={{
          headerRight: <ThemeToggle />,
        }}
      >
      <div className="space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-2">
            Manage your account settings and preferences.
          </p>
        </div>

        {/* Settings tabs */}
        <Tabs defaultValue="general" className="w-full">
          <TabsList>
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">General Settings</h3>
                <p className="text-sm text-muted-foreground">
                  Configure general application settings and preferences.
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Language</h4>
                    <p className="text-sm text-muted-foreground">
                      Select your preferred language for the interface.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">Time Zone</h4>
                    <p className="text-sm text-muted-foreground">
                      Set your local time zone for accurate timestamps.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="account">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Account Settings</h3>
                <p className="text-sm text-muted-foreground">
                  Manage your account information and security settings.
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Profile Information</h4>
                    <p className="text-sm text-muted-foreground">
                      Update your name, email, and profile picture.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">Password</h4>
                    <p className="text-sm text-muted-foreground">
                      Change your password to keep your account secure.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">Two-Factor Authentication</h4>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appearance">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Appearance Settings</h3>
                <p className="text-sm text-muted-foreground">
                  Customize the look and feel of your dashboard.
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Theme</h4>
                    <p className="text-sm text-muted-foreground">
                      Choose between light and dark mode, or use system preference.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">Sidebar Layout</h4>
                    <p className="text-sm text-muted-foreground">
                      Select your preferred sidebar style and behavior.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">Density</h4>
                    <p className="text-sm text-muted-foreground">
                      Adjust the spacing and density of UI elements.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Notification Settings</h3>
                <p className="text-sm text-muted-foreground">
                  Control how and when you receive notifications.
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Email Notifications</h4>
                    <p className="text-sm text-muted-foreground">
                      Choose which email notifications you want to receive.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">Push Notifications</h4>
                    <p className="text-sm text-muted-foreground">
                      Enable or disable browser push notifications.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2">Notification Frequency</h4>
                    <p className="text-sm text-muted-foreground">
                      Set how often you want to receive notification digests.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
    </AuthGuard>
  );
}
