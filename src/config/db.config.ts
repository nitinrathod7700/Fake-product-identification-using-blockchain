import Company from "@/models/Company";
import DeliveryAgency from "@/models/DeliveryAgency";
import Order from "@/models/Order";
import Product from "@/models/Product";
import mongoose from "mongoose";

// Database Connection

const dbConfig = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    const connection = mongoose.connection;
    Company;
    Product;
    Order;
    DeliveryAgency;
    connection.on("connected", () => {
      console.log("Connected to the Database");
    });
    connection.on("error", (error) => {
      console.log("Error: ", error);
    });
  } catch (error) {
    console.log("Error: ", error);
  }
};

export default dbConfig;
