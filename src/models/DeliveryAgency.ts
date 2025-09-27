import mongoose, { Schema } from "mongoose";

const DeliveryAgencySchema = new Schema(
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
    isVerified: { type: Boolean, default: false },
    website: { type: String },
    deliveryAreas: [{ type: String }],
  },
  { timestamps: true }
);

const DeliveryAgency =
  mongoose.models.DeliveryAgency ||
  mongoose.model("DeliveryAgency", DeliveryAgencySchema);
export default DeliveryAgency;
