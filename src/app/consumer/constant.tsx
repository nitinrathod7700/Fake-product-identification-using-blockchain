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
    path: "/consumer/dashboard",
    icon: <IconLayoutDashboard width="24" height="24" />,
  },
  {
    title: "Shop / Order Items",
    path: "/consumer/shop",
    icon: <IconShoppingBag width="24" height="24" />,
  },
  {
    title: "My Cart",
    path: "/consumer/cart",
    icon: <IconShoppingCart width="24" height="24" />,
  },
  {
    title: "Order History",
    path: "/consumer/order-history",
    icon: <IconHistory width="24" height="24" />,
  },
  {
    title: "Verify Product",
    path: "/consumer/verify-product",
    icon: <IconClipboardList width="24" height="24" />,
  },
  {
    title: "Settings",
    path: "/consumer/settings",
    icon: <IconSettings width="24" height="24" />,
  },
];
