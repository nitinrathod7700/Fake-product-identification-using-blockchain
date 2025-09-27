import DeliveryAgency from "@/models/DeliveryAgency";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const id = searchParams.get("id");
    const { approved } = await req.json();
    if (!id) {
      return NextResponse.json(
        { error: "Delivery Agency ID is required" },
        { status: 400 }
      );
    }
    const res = await DeliveryAgency.findByIdAndUpdate(
      id,
      { isVerified: approved },
      { new: true }
    );
    if (!res) {
      return NextResponse.json(
        { error: "Delivery Agency not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      {
        message: "Delivery Agency approval status updated",
        deliveryAgency: res,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error in approving delivery agency:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
