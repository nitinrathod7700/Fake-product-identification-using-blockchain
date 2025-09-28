import Order from "@/models/Order";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const orderId = searchParams.get("id");
  if (!orderId) {
    return NextResponse.json({ error: "Order ID is missing" }, { status: 400 });
  }
  try {
    const order = await Order.findById({ _id: orderId })
      .populate("product")
      .populate("user")
      .populate("company")
      .populate("delivery_agency");
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    return NextResponse.json({ order }, { status: 200 });
  } catch (error) {
    console.log("Error fetching order:", error);
    return NextResponse.json(
      { error: "Error fetching order" },
      { status: 500 }
    );
  }
}
