import { SideNavItem } from "@/Types";
import {
  IconLayoutDashboard,
  IconShoppingBag,
  IconShoppingCart,
  IconClipboardList,
  IconHistory,
  IconSettings,
} from "@tabler/icons-react";

export const SIDENAV_ITEMS: SideNavItem[] = [
  {
    title: "Dashboard",
    path: "/delivery-agency/dashboard",
    icon: <IconLayoutDashboard width="24" height="24" />,
  },
  {
    title: "Order History",
    path: "/delivery-agency/order-history",
    icon: <IconHistory width="24" height="24" />,
  },
  {
    title: "Settings",
    path: "/delivery-agency/settings",
    icon: <IconSettings width="24" height="24" />,
  },
];
