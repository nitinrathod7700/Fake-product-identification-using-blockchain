import mongoose, { Schema } from "mongoose";
const CompanySchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    profileImage: { type: String },
    password: { type: String, required: true },
    address: {
      street: { type: String, required: true },
      taluka: { type: String, required: true },
      district: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    website: { type: String },
    products: [{ type: Schema.Types.ObjectId, ref: "Product" }],
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Company =
  mongoose.models.Company || mongoose.model("Company", CompanySchema);
export default Company;
