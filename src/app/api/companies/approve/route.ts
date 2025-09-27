import Company from "@/models/Company";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const id = searchParams.get("id");
    const { approved } = await req.json();
    if (!id) {
      return NextResponse.json(
        { error: "Company ID is required" },
        { status: 400 }
      );
    }
    const res = await Company.findByIdAndUpdate(
      id,
      { isVerified: approved },
      { new: true }
    );
    if (!res) {
      return NextResponse.json({ error: "Company not found" }, { status: 404 });
    }
    return NextResponse.json(
      { message: "Company approval status updated", company: res },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error in approving company:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
