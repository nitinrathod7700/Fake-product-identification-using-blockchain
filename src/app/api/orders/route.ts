import Order from "@/models/Order";
import Product from "@/models/Product";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const companyId = searchParams.get("companyId");
  const deliveryAgencyId = searchParams.get("deliveryAgencyId");
  Product;
  try {
    if (!companyId && !deliveryAgencyId) {
      return NextResponse.json(
        { message: "companyId or deliveryAgencyId is required" },
        { status: 400 }
      );
    }
    if (!companyId && deliveryAgencyId) {
      const orders = await Order.find({ delivery_agency: deliveryAgencyId })
        .populate("product")
        .populate("user")
        .populate("company")
        .populate("delivery_agency");
      return NextResponse.json(orders, { status: 200 });
    }
    const orders = await Order.find({ company: companyId })
      .populate("product")
      .populate("user")
      .populate("company")
      .populate("delivery_agency");
    return NextResponse.json(orders, { status: 200 });
  } catch (error) {
    console.log("Error in fetching orders", error);
    return NextResponse.json(
      { message: "Error in fetching orders" },
      { status: 500 }
    );
  }
}
