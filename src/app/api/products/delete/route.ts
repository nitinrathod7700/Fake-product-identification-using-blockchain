import Company from "@/models/Company";
import Product from "@/models/Product";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { message: "Product ID is required" },
      { status: 400 }
    );
  }
  try {
    const company = await Company.findOne({ products: id });
    if (company) {
      company.products = company.products.filter(
        (pid: string) => pid.toString() !== id
      );
      await company.save();
    }
    await Product.findByIdAndDelete(id);
    return NextResponse.json(
      { message: "Product deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error in deleting product", error);
    return NextResponse.json(
      { message: "Error in deleting product" },
      { status: 500 }
    );
  }
}
