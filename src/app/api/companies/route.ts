import Company from "@/models/Company";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const companies = await Company.find();
    return NextResponse.json({ companies }, { status: 200 });
  } catch (error) {
    console.log("Error while fetching companies: ", error);
    return NextResponse.json(
      { message: "Error while fetching companies" },
      { status: 500 }
    );
  }
}
