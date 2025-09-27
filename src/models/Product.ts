import mongoose, { Schema } from "mongoose";

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    sub_category: { type: String },
    stock: { type: Number, required: true },
    company: { type: Schema.Types.ObjectId, ref: "Company", required: true },
    images: [{ type: String }],
  },
  { timestamps: true }
);

const Product =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);
export default Product;
