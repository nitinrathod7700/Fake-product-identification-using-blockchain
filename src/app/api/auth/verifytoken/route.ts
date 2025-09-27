import dbConfig from "@/config/db.config";
import Company from "@/models/Company";
import DeliveryAgency from "@/models/DeliveryAgency";
import User from "@/models/User";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

dbConfig();

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) {
    return NextResponse.json({ error: "No token found" });
  }
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET!) as {
      id: string;
      email: string;
      role: string;
    };
    if (!data) {
      return NextResponse.json({ error: "Invalid token" });
    }
    switch (data.role) {
      case "Admin":
        return NextResponse.json({ user: data, status: 200 });
      case "consumer":
        const consumer = await User.findById(data.id).select("-password");
        if (!consumer) {
          return NextResponse.json({ error: "Consumer not found" });
        }
        return NextResponse.json({ user: consumer, status: 200 });
      case "delivery-agency":
        const deliveryAgency = await DeliveryAgency.findById(data.id).select(
          "-password"
        );
        if (!deliveryAgency) {
          return NextResponse.json({ error: "Delivery Agency not found" });
        }
        return NextResponse.json({ user: deliveryAgency, status: 200 });
      case "company":
        const company = await Company.findById(data.id).select("-password");
        if (!company) {
          return NextResponse.json({
            error: "Company not found",
          });
        }
        return NextResponse.json({ user: company, status: 200 });
    }
  } catch (err) {
    console.log(err);
    return NextResponse.json({ err }, { status: 401 });
  }
}
