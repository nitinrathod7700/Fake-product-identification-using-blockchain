import Company from "@/models/Company";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const totalProducts = await Product.countDocuments();
    const totalCompanies = await Company.countDocuments();
    const totalUsers = await User.countDocuments();

    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: "$totalPrice" } } },
    ]);

    const revenueAmount = totalRevenue[0]?.total || 0;
    const revenueInLakhs = (revenueAmount / 100000).toFixed(2);

    const productData = [];
    for (let i = 0; i < 12; i++) {
      const startOfMonth = new Date(new Date().getFullYear(), i, 1);
      const endOfMonth = new Date(new Date().getFullYear(), i + 1, 0);

      const monthlyProducts = await Product.countDocuments({
        createdAt: { $gte: startOfMonth, $lte: endOfMonth },
      });

      productData.push({
        month: startOfMonth.toLocaleString("default", { month: "long" }),
        products: monthlyProducts,
      });
    }

    const revenueData = [];
    for (let i = 0; i < 12; i++) {
      const startOfMonth = new Date(new Date().getFullYear(), i, 1);
      const endOfMonth = new Date(new Date().getFullYear(), i + 1, 0);

      const monthlyRevenue = await Order.aggregate([
        {
          $match: {
            createdAt: { $gte: startOfMonth, $lte: endOfMonth },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: "$totalPrice" },
          },
        },
      ]);

      const revenueInMonth = monthlyRevenue[0]?.total || 0;
      revenueData.push({
        month: startOfMonth.toLocaleString("default", { month: "long" }),
        revenue: (revenueInMonth / 100000).toFixed(2),
      });
    }

    return NextResponse.json({
      totalProducts,
      totalCompanies,
      totalUsers,
      totalRevenue: revenueInLakhs,
      productData,
      revenueData,
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
