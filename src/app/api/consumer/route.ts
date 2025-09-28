import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const customers = await User.find();
    return NextResponse.json({ customers }, { status: 200 });
  } catch (error) {
    console.log("Error while fetching customers: ", error);
    return NextResponse.json(
      { message: "Error while fetching customers" },
      { status: 500 }
    );
  }
}
