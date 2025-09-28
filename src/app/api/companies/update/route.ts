import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import Company from "@/models/Company";

export async function PUT(req: NextRequest) {
  const { formData } = await req.json();
  try {
    if (formData.password && formData.password.length < 6) {
      return NextResponse.json(
        { message: "Password must be at least 6 characters long" },
        { status: 400 }
      );
    }
    if (formData.password !== "") {
      const encryptedPassword = await bcrypt.hash(formData.password, 10);
      formData.password = encryptedPassword;
    }
    const company = await Company.findOneAndUpdate(
      { email: formData.email },
      {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        ...(formData.password ? { password: formData.password } : {}),
        profileImage: formData.profileImage,
      },
      { new: true }
    );
    if (!company) {
      return NextResponse.json(
        { message: "Company not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { message: "Company updated successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error updating company:", error);
    return NextResponse.json(
      { message: "Failed to update company" },
      { status: 500 }
    );
  }
}
