import fs from "fs";
import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";
import QRCode from "qrcode";
import dbConfig from "@/config/db.config";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import Company from "@/models/Company";
import cloudinary from "@/config/cloudinary.config";
import ejs from "ejs";
import path from "path";
import { Order as OrderType } from "@/Types";

dbConfig();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  auth: {
    user: process.env.SMTP_EMAIL || "hello.novacops@gmail.com",
    pass: process.env.SMTP_PASSWORD || "vghbbajgeqoutrtg",
  },
});

export async function POST(req: NextRequest) {
  try {
    const { orders } = await req.json();
    const savedOrders: any[] = [];

    for (const order of orders) {
      const qrData = JSON.stringify({
        product: order.product,
        batch: order.batch,
        user: order.user,
        orderDate: order.orderDate,
      });
      const qrCodeDataUrl = await QRCode.toDataURL(qrData);

      const cloudinaryRes = await cloudinary.uploader.upload(qrCodeDataUrl, {
        folder: "orders/qr-codes",
        public_id: `${order.product}-${Date.now()}`,
      });
      order.qrCode = cloudinaryRes.secure_url;
      const newOrder = await Order.create({
        ...order,
        qrCode: cloudinaryRes.secure_url,
      });

      savedOrders.push(newOrder);
    }

    const user = await User.findById(orders[0].user);
    if (user && user.email) {
      await sendOrderEmail(user.email, orders);
    }

    return NextResponse.json({
      message: "Order placed successfully",
      orders: savedOrders,
    });
  } catch (error) {
    console.error("Something went wrong in placing order", error);
    return NextResponse.json(
      { message: "Something went wrong in placing order" },
      { status: 500 }
    );
  }
}

async function sendOrderEmail(
  email: string,
  orders: OrderType[]
): Promise<boolean> {
  const templatePath = path.join(
    process.cwd(),
    "src/helper/orderConfirmationMail.ejs"
  );
  const template = fs.readFileSync(templatePath, "utf-8");
  const mailOptions = {
    from: "SatyaChain | No Reply <",
    to: email,
    subject: "Order Confirmation - SatyaChain",
    html: ejs.render(template, { orders }),
  };
  try {
    await new Promise<void>((resolve, reject) => {
      transporter.sendMail(mailOptions, (err, info) => {
        if (err) {
          console.error(err);
          reject(err);
        } else {
          console.log("Email sent:", info.response);
          resolve();
        }
      });
    });
    return true;
  } catch (error) {
    console.error("Failed to send email:", error);
    return false;
  }
}
