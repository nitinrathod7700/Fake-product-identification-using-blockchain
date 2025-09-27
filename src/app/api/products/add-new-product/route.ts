import dbConfig from "@/config/db.config";
import Company from "@/models/Company";
import Product from "@/models/Product";
import { NextRequest, NextResponse } from "next/server";

dbConfig();

export async function POST(req: NextRequest) {
  try {
    const { newProduct } = await req.json();
    const product = await Product.create(newProduct);
    const company = await Company.findById(newProduct.company);
    if (company) {
      company.products.push(product._id);
      await company.save();
    }
    return NextResponse.json(
      { message: "Product added successfully", product: product },
      { status: 201 }
    );
  } catch (error) {
    console.log("Error in adding new product", error);
    return NextResponse.json(
      { message: "Error in adding new product" },
      { status: 500 }
    );
  }
}
