import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  // Root redirect to dashboard
  index("routes/home.tsx"),
  
  // Public routes
  route("auth/login", "routes/auth.login.tsx"),
  
  // Protected dashboard routes
  route("dashboard", "routes/dashboard.tsx"),
  route("dashboard/analytics", "routes/dashboard.analytics.tsx"),
  route("dashboard/settings", "routes/dashboard.settings.tsx"),
] satisfies RouteConfig;
