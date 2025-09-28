import { JSX } from "react";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "Admin" | "Company" | "Delivery Agency" | "Consumer";
  phone: string;
  profileImage?: string;
  address?: {
    street: string;
    taluka: string;
    district: string;
    state: string;
    pincode: string;
  };
  createdAt: string;
  updatedAt: string;
  isVerified: boolean;
}

export interface Company extends User {
  name: string;
  website?: string;
  products: string[];
}
export interface DeliveryAgency extends User {
  name: string;
  website?: string;
}

export type SideNavItem = {
  title: string;
  path: string;
  icon?: JSX.Element;
  submenu?: boolean;
  subMenuItems?: SideNavItem[];
};

export interface Product {
  _id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  sub_category?: string;
  quantity?: number;
  stock: number;
  company: string | Company;
  images: string[];
  batch?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Order {
  _id?: string;
  product: Product;
  user: User;
  delivery_agency: DeliveryAgency;
  company: Company;
  quantity: number;
  totalPrice: number;
  status: "Pending" | "Shipped" | "Delivered";
  qrCode: string;
  orderDate?: string;
  deliveryDate?: string | null;
  createdAt?: string;
  updatedAt?: string;
}
