import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import User from "@/models/User";
import DeliveryAgency from "@/models/DeliveryAgency";
import Company from "@/models/Company";
import dbConfig from "@/config/db.config";

dbConfig();

const ROLE_CONFIG = {
  Consumer: {
    model: User,
    route: "/consumer/dashboard",
  },
  "Delivery Agency": {
    model: DeliveryAgency,
    route: "/delivery-agency/dashboard",
  },
  Company: {
    model: Company,
    route: "/company/dashboard",
  },
};

const createTokenAndResponse = (data: object, route: string) => {
  const token = jwt.sign(data, process.env.JWT_SECRET!, { expiresIn: "7d" });
  const response = NextResponse.json({
    message: "Login successful",
    route,
    token,
  });
  response.cookies.set("token", token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7,
    sameSite: "strict",
  });
  return response;
};

export async function POST(req: NextRequest) {
  const { formData } = await req.json();
  const { email, password, role } = formData || {};
  type RoleKey = keyof typeof ROLE_CONFIG;
  if (!email || !password) {
    return NextResponse.json(
      { message: "Please fill all the fields" },
      { status: 400 }
    );
  }
  try {
    // Super admin shortcut
    if (email === "admin@satyachain.com" && password === "Admin@123") {
      return createTokenAndResponse(
        {
          id: "Admin",
          email,
          role: "Admin",
          name: "Admin",
          profileImage:
            "https://img.freepik.com/free-vector/illustration-businessman_53876-5856.jpg",
          isVerified: true,
        },
        "/admin/dashboard"
      );
    }

    const config = ROLE_CONFIG[role as RoleKey];
    if (!config) {
      return NextResponse.json({ message: "Invalid role" }, { status: 400 });
    }

    const account = await config.model.findOne({ email });
    if (!account) {
      return NextResponse.json(
        { message: `${role.replace("-", " ")} not found` },
        { status: 404 }
      );
    }

    if (!bcrypt.compareSync(password, account.password)) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const data = {
      id: account.id,
      name: account.name,
      profileImage: account.profileImage,
      email: account.email,
      role: role.split(" ").join("-").toLowerCase(),
      isVerified: account.isVerified ?? true,
    };

    return createTokenAndResponse(data, config.route);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "An error occurred while logging in" },
      { status: 500 }
    );
  }
}
