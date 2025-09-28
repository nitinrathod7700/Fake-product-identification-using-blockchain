import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Order from "@/models/Order";
import mongoose from "mongoose";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  try {
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const decodedId = jwt.verify(token, process.env.JWT_SECRET!) as {
      id: string;
    };
    const deliveryAgencyId = decodedId.id;

    const deliveries = await Order.find({ delivery_agency: deliveryAgencyId });

    const totalDeliveries = deliveries.length;
    const pendingDeliveries = deliveries.filter(
      (order) => order.status === "Pending"
    ).length;

    const deliveryTrends = await Order.aggregate([
      {
        $match: {
          delivery_agency: new mongoose.Types.ObjectId(deliveryAgencyId),
        },
      },
      {
        $project: {
          month: { $month: "$orderDate" },
          year: { $year: "$orderDate" },
        },
      },
      {
        $group: {
          _id: { month: "$month", year: "$year" },
          deliveries: { $sum: 1 },
        },
      },
      {
        $project: {
          month: {
            $concat: [
              { $toString: "$_id.month" },
              "-",
              { $toString: "$_id.year" },
            ],
          },
          deliveries: 1,
          _id: 0,
        },
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } },
    ]);
    const dailyDeliveries = await Order.aggregate([
      {
        $match: {
          delivery_agency: new mongoose.Types.ObjectId(deliveryAgencyId),
        },
      },
      {
        $project: {
          date: { $dateToString: { format: "%Y-%m-%d", date: "$orderDate" } },
        },
      },
      {
        $group: {
          _id: "$date",
          deliveries: { $sum: 1 },
        },
      },
      {
        $project: {
          date: "$_id",
          deliveries: 1,
          _id: 0,
        },
      },
      { $sort: { date: -1 } },
    ]);

    const deliveryTime = await Order.aggregate([
      {
        $match: {
          delivery_agency: new mongoose.Types.ObjectId(deliveryAgencyId),
          status: { $in: ["Delivered"] },
        },
      },
      {
        $project: {
          date: {
            $dateToString: { format: "%Y-%m-%d", date: "$deliveryDate" },
          },
          deliveryTime: {
            $subtract: ["$deliveryDate", "$orderDate"],
          },
        },
      },
      {
        $group: {
          _id: "$date",
          totalDeliveryTime: { $sum: "$deliveryTime" },
          deliveryCount: { $sum: 1 },
        },
      },
      {
        $project: {
          date: "$_id",
          avgDeliveryTime: {
            $divide: ["$totalDeliveryTime", { $multiply: [1000, 60, 60] }],
          },
          _id: 0,
        },
      },
      { $sort: { date: -1 } },
    ]);

    return NextResponse.json({
      totalDeliveries,
      pendingDeliveries,
      deliveryTrends,
      dailyDeliveries,
      deliveryTime,
    });
  } catch (error) {
    console.log("Error fetching dashboard data:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
