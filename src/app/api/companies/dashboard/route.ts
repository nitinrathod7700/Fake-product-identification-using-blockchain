import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Order from "@/models/Order";
import mongoose from "mongoose";
import Company from "@/models/Company";
import DeliveryAgency from "@/models/DeliveryAgency";

interface DashboardData {
  products: number;
  orders: number;
  revenue: number;
  agencies: number;
  revenueData: { month: string; revenue: number }[];
  orderStatusData: { name: string; value: number }[];
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  try {
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const decodedId = jwt.verify(token, process.env.JWT_SECRET!) as {
      id: string;
    };
    if (!decodedId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const company = await Company.findById(decodedId.id);
    if (!company) {
      return NextResponse.json({ error: "Company not found" }, { status: 404 });
    }

    const products = company.products.length;

    const orders = await Order.find({
      company: new mongoose.Types.ObjectId(company._id),
    });

    const totalOrders = orders.length;
    const revenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

    const agencies = await DeliveryAgency.countDocuments();

    const revenueData = [];
    for (let i = 0; i < 12; i++) {
      const startOfMonth = new Date(new Date().getFullYear(), i, 1);
      const endOfMonth = new Date(new Date().getFullYear(), i + 1, 0);

      const monthlyOrders = orders.filter((order) => {
        const orderDate = new Date(order.createdAt);
        return orderDate >= startOfMonth && orderDate <= endOfMonth;
      });

      const monthlyRevenue = monthlyOrders.reduce(
        (acc, order) => acc + order.totalPrice,
        0
      );
      revenueData.push({
        month: startOfMonth.toLocaleString("default", { month: "long" }),
        revenue: monthlyRevenue,
      });
    }

    const orderStatusData = [
      {
        name: "Pending",
        value: orders.filter((order) => order.status === "Pending").length,
      },
      {
        name: "Shipped",
        value: orders.filter((order) => order.status === "Shipped").length,
      },
      {
        name: "Delivered",
        value: orders.filter((order) => order.status === "Delivered").length,
      },
      {
        name: "Dispatched",
        value: orders.filter((order) => order.status === "Dispatched").length,
      },
    ];

    const dashboardData: DashboardData = {
      products,
      orders: totalOrders,
      revenue,
      agencies,
      revenueData,
      orderStatusData,
    };

    return NextResponse.json(dashboardData);
  } catch (error) {
    console.log("Error fetching dashboard data:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
