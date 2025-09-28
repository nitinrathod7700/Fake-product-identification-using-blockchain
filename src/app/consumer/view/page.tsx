"use client";
import { Order } from "@/Types";
import axios from "axios";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function ConsumerPage() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const orderId = searchParams.get("id");
  if (!orderId) {
    return (
      <span className="p-6">
        <span className="text-3xl font-bold text-center">
          Order ID is missing
        </span>
      </span>
    );
  }
  const [order, setOrder] = useState<Order | null>(null);
  const fetchOrder = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`/api/orders/order?id=${orderId}`);
      setOrder(res.data.order);
    } catch (error) {
      console.log("Error fetching order:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchOrder();
  }, []);
  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-base-200 rounded-lg shadow">
        <h1 className="text-3xl font-bold mb-6 text-center">Order Details</h1>

        {/* QR Code Skeleton */}
        <div className="flex justify-center mb-6">
          <Skeleton height="200px" width="200px" />
        </div>

        {/* Product Details Skeleton */}
        <div className="bg-base-100 rounded-lg shadow p-4 mb-6">
          <h2 className="text-xl font-semibold mb-3">
            <Skeleton height="20px" width="150px" />
          </h2>
          <div className="flex flex-col md:flex-row gap-4">
            <Skeleton height="160px" width="160px" />
            <div>
              <Skeleton height="20px" width="250px" />
              <Skeleton height="15px" width="300px" />
            </div>
          </div>
        </div>

        {/* Order Info Skeleton */}
        <div className="bg-base-100 rounded-lg shadow p-4 mb-6">
          <h2 className="text-xl font-semibold mb-3">
            <Skeleton height="20px" width="150px" />
          </h2>
          <ul className="space-y-1">
            <li>
              <Skeleton height="15px" width="200px" />
            </li>
            <li>
              <Skeleton height="15px" width="200px" />
            </li>
            <li>
              <Skeleton height="15px" width="200px" />
            </li>
            <li>
              <Skeleton height="15px" width="200px" />
            </li>
            <li>
              <Skeleton height="15px" width="200px" />
            </li>
          </ul>
        </div>

        {/* Parties Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-base-100 rounded-lg shadow p-4">
            <h2 className="text-xl font-semibold mb-3">
              <Skeleton height="20px" width="150px" />
            </h2>
            <p>
              <Skeleton height="15px" width="250px" />
            </p>
            <p>
              <Skeleton height="15px" width="250px" />
            </p>
          </div>

          <div className="bg-base-100 rounded-lg shadow p-4">
            <h2 className="text-xl font-semibold mb-3">
              <Skeleton height="20px" width="150px" />
            </h2>
            <p>
              <Skeleton height="15px" width="250px" />
            </p>
            <p>
              <Skeleton height="15px" width="250px" />
            </p>
          </div>
        </div>

        {/* Delivery Agency Skeleton */}
        <div className="bg-base-100 rounded-lg shadow p-4 mt-6">
          <h2 className="text-xl font-semibold mb-3">
            <Skeleton height="20px" width="150px" />
          </h2>
          <p>
            <Skeleton height="15px" width="250px" />
          </p>
          <p>
            <Skeleton height="15px" width="250px" />
          </p>
        </div>

        {/* Back Button Skeleton */}
        <div className="text-center mt-8">
          <Skeleton height="40px" width="200px" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-base-200 rounded-lg shadow">
      <h1 className="text-3xl font-bold mb-6 text-center">Order Details</h1>

      {/* QR Code */}
      <div className="flex justify-center mb-6">
        <Image
          src={order?.qrCode || "/qr-placeholder.png"}
          alt="Order QR Code"
          width={200}
          height={200}
          className="border rounded-md"
        />
      </div>

      {/* Product Details */}
      <div className="bg-base-100 rounded-lg shadow p-4 mb-6">
        <h2 className="text-xl font-semibold mb-3">Product Information</h2>
        <div className="flex flex-col md:flex-row gap-4">
          {order?.product?.images[0] && (
            <Image
              src={order?.product?.images[0] || "/product-placeholder.png"}
              alt={order?.product?.name}
              width={160}
              height={160}
              className="rounded-md object-cover"
            />
          )}
          <div>
            <p className="text-lg font-bold">{order?.product.name}</p>
            {order?.product.description && (
              <p className="text-base-content/70 mt-2">
                {order?.product.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Order Info */}
      <div className="bg-base-100 rounded-lg shadow p-4 mb-6">
        <h2 className="text-xl font-semibold mb-3">Order Information</h2>
        <ul className="space-y-1">
          <li>
            <strong>Status:</strong>{" "}
            <span
              className={`px-2 py-1 rounded text-base-content ${
                order?.status === "Delivered"
                  ? "bg-success"
                  : order?.status === "Shipped"
                  ? "bg-primary"
                  : "bg-warning"
              }`}
            >
              {order?.status}
            </span>
          </li>
          <li>
            <strong>Quantity:</strong> {order?.quantity}
          </li>
          <li>
            <strong>Total Price:</strong> ₹{order?.totalPrice.toFixed(2)}
          </li>
          <li>
            <strong>Order Date:</strong>{" "}
            {dayjs(order?.orderDate).format("DD MMM YYYY")}
          </li>
          {order?.deliveryDate && (
            <li>
              <strong>Delivery Date:</strong>{" "}
              {dayjs(order.deliveryDate).format("DD MMM YYYY")}
            </li>
          )}
        </ul>
      </div>

      {/* Parties */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-base-100 rounded-lg shadow p-4">
          <h2 className="text-xl font-semibold mb-3">Customer</h2>
          <p>
            <strong>Name:</strong> {order?.user.name}
          </p>
          <p>
            <strong>Email:</strong> {order?.user.email}
          </p>
        </div>

        <div className="bg-base-100 rounded-lg shadow p-4">
          <h2 className="text-xl font-semibold mb-3">Company</h2>
          <p>
            <strong>Name:</strong> {order?.company.name}
          </p>
          <p>
            <strong>Email:</strong> {order?.company.email}
          </p>
        </div>
      </div>

      {order?.delivery_agency && (
        <div className="bg-base-100 rounded-lg shadow p-4 mt-6">
          <h2 className="text-xl font-semibold mb-3">Delivery Agency</h2>
          <p>
            <strong>Name:</strong> {order?.delivery_agency.name}
          </p>
          <p>
            <strong>Email:</strong> {order?.delivery_agency.email}
          </p>
        </div>
      )}

      {/* Back Button */}
      <div className="text-center mt-8">
        <Link href={`/consumer/dashboard`} className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

const Skeleton = ({ height, width }: { height: string; width: string }) => (
  <span
    className="animate-pulse skeleton rounded-md"
    style={{ height, width }}
  ></span>
);
