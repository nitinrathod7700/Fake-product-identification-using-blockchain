import DeliveryAgency from "@/models/DeliveryAgency";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const deliveryAgencies = await DeliveryAgency.find();
    return NextResponse.json({ deliveryAgencies }, { status: 200 });
  } catch (error) {
    console.log("Error while fetching delivery agencies: ", error);
    return NextResponse.json(
      { message: "Error while fetching delivery agencies" },
      { status: 500 }
    );
  }
}
