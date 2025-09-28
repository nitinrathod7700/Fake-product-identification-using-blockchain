import dbConfig from "@/config/db.config";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

dbConfig();

export async function GET() {
  try {
    const products = await Product.find({}).populate("company");
    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    console.log("Error in fetching products", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
