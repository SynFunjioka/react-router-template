import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
  // Root redirect to dashboard
  index("routes/home.tsx"),
  
  // Public routes
  route("auth/login", "routes/auth.login.tsx"),
  
  // Protected dashboard routes with shared layout
  layout("routes/dashboard._layout.tsx", [
    route("dashboard", "routes/dashboard._index.tsx"),
    route("dashboard/analytics", "routes/dashboard.analytics.tsx"),
    route("dashboard/settings", "routes/dashboard.settings.tsx"),
  ]),
] satisfies RouteConfig;
