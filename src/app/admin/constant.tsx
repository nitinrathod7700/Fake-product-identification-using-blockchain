import { SideNavItem } from "@/Types";
import {
  IconUsers,
  IconSettings,
  IconLayoutDashboard,
  IconBuildingStore,
  IconTruck,
} from "@tabler/icons-react";

export const SIDENAV_ITEMS: SideNavItem[] = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: <IconLayoutDashboard width="24" height="24" />,
  },
  {
    title: "Approve Companies",
    path: "/admin/approve-companies",
    icon: <IconBuildingStore width="24" height="24" />,
  },
  {
    title: "Approve Delivery Agencies",
    path: "/admin/approve-delivery-agencies",
    icon: <IconTruck width="24" height="24" />,
  },
  {
    title: "Manage Users",
    path: "/admin/manage-users",
    icon: <IconUsers width="24" height="24" />,
  },
  {
    title: "Settings",
    path: "/admin/settings",
    icon: <IconSettings width="24" height="24" />,
  },
];
