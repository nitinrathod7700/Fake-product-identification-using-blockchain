import { SideNavItem } from "@/Types";
import {
  IconLayoutDashboard,
  IconPackage,
  IconClipboardList,
  IconTruckDelivery,
  IconSettings,
} from "@tabler/icons-react";

export const SIDENAV_ITEMS: SideNavItem[] = [
  {
    title: "Dashboard",
    path: "/company/dashboard",
    icon: <IconLayoutDashboard width="24" height="24" />,
  },
  {
    title: "Manage Products",
    path: "/company/manage-products",
    icon: <IconPackage width="24" height="24" />,
  },
  {
    title: "Manage Orders",
    path: "/company/manage-orders",
    icon: <IconClipboardList width="24" height="24" />,
  },
  {
    title: "Delivery Agencies",
    path: "/company/delivery-agencies",
    icon: <IconTruckDelivery width="24" height="24" />,
  },
  {
    title: "Settings",
    path: "/company/settings",
    icon: <IconSettings width="24" height="24" />,
  },
];
