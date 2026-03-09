import { LuChartNoAxesCombined, LuLayoutGrid, LuCog } from "react-icons/lu";
import type { NavItem,  } from "~/components/layout/dashboard-layout";

// Default navigation configuration
export const defaultNavigationItems: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: LuLayoutGrid,
  },
  {
    id: "analytics",
    label: "Analytics",
    href: "/dashboard/analytics",
    icon: LuChartNoAxesCombined,
  },
  {
    id: "settings",
    label: "Settings",
    href: "/dashboard/settings",
    icon: LuCog,
  },
];
