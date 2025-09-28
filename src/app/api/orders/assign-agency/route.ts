import DeliveryAgency from "@/models/DeliveryAgency";
import Order from "@/models/Order";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest) {
  try {
    const { orderId, agencyId } = await req.json();
    if (!orderId || !agencyId) {
      return NextResponse.json(
        { message: "orderId and agencyId are required" },
        { status: 400 }
      );
    }
    const order = await Order.findById(orderId);
    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }
    const agency = await DeliveryAgency.findById(agencyId);
    if (!agency) {
      return NextResponse.json(
        { message: "Delivery Agency not found" },
        { status: 404 }
      );
    }
    order.delivery_agency = agencyId;
    await order.save();
    return NextResponse.json(
      { message: "Delivery agency assigned to order successfully", order },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error in assigning delivery agency to order", error);
    return NextResponse.json(
      { message: "Error in assigning delivery agency to order" },
      { status: 500 }
    );
  }
}
