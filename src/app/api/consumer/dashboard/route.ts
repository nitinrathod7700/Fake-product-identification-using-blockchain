import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Order from "@/models/Order";
import mongoose from "mongoose";
import dbConfig from "@/config/db.config";

dbConfig();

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
    const orders = await Order.find({
      user: new mongoose.Types.ObjectId(decodedId.id),
    });
    const totalOrders = orders.length;

    const totalSpent = orders.reduce((acc, order) => acc + order.totalPrice, 0);
    const monthlySpendingMap: { [key: string]: number } = {};
    const ordersThisWeekMap: { [key: string]: number } = {};
    const now = new Date();
    orders.forEach((order) => {
      const month = order.createdAt.toLocaleString("default", {
        month: "short",
        year: "numeric",
      });
      monthlySpendingMap[month] =
        (monthlySpendingMap[month] || 0) + order.totalPrice;
      const diffTime = Math.abs(now.getTime() - order.createdAt.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays <= 7) {
        const date = order.createdAt.toLocaleDateString();
        ordersThisWeekMap[date] = (ordersThisWeekMap[date] || 0) + 1;
      }
    });
    const monthlySpending = Object.entries(monthlySpendingMap).map(
      ([month, amount]) => ({ month, amount })
    );
    const ordersThisWeek = Object.entries(ordersThisWeekMap).map(
      ([date, orders]) => ({ date, orders })
    );

    return NextResponse.json({
      totalOrders,
      totalSpent,
      monthlySpending,
      ordersThisWeek,
    });
  } catch (error) {
    console.log("Error fetching dashboard data:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
