import Order from "@/models/Order";
import Product from "@/models/Product";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const userId = searchParams.get("id");
    if (!userId) {
      return NextResponse.json(
        { message: "User ID is required" },
        { status: 400 }
      );
    }
    Product;
    const orders = await Order.find({ delivery_agency: userId })
      .sort({
        createdAt: -1,
      })
      .populate("product")
      .populate("user")
      .populate("company")
      .populate("delivery_agency");
    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.log("Error in fetching orders", error);
    return NextResponse.json(
      { message: "Error in fetching orders" },
      { status: 500 }
    );
  }
}
