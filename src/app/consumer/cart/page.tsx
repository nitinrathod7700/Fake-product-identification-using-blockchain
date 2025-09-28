"use client";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import Image from "next/image";
import { IconCheck, IconMinus, IconPlus, IconTrash } from "@tabler/icons-react";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { getContract, web3 } from "@/config/blockchain.config";
import Link from "next/link";

export default function CartPage() {
  const { items, removeItem, clearCart, updateQuantity } = useCart();
  const { user } = useAuth();
  const totalPrice = items.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity > 0) updateQuantity(itemId, newQuantity);
  };

  const handleOrder = async () => {
    try {
      const contract = await getContract();
      if (!contract) {
        toast.error("Blockchain contract not found");
        return;
      }
      const batchNumbers = await Promise.all(
        items.map(async (item) => {
          const productOnChain: { batch: string } = await contract.methods
            .verifyProduct(item._id)
            .call();
          return productOnChain?.batch;
        })
      );

      const orders = items.map((item, index) => ({
        product: item._id,
        name: item.name,
        batch: batchNumbers[index],
        quantity: item.quantity || 1,
        user: user?._id,
        company: item.company,
        delivery_agency: null,
        orderDate: new Date(),
        totalPrice: item.price * (item.quantity || 1),
        qrCode: "",
      }));

      const res = axios.post("/api/orders/place-order", { orders });

      toast.promise(res, {
        loading: "Placing order...",
        success: () => {
          clearCart();
          return "Order placed successfully";
        },
        error: "Error placing order",
      });
    } catch (error) {
      console.error(error);
      toast.error("Error placing order");
    }
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">🛒 Shopping Cart</h1>
      {items.length > 0 && (
        <div className="flex flex-col md:flex-row md:justify-between items-center mb-4 absolute top-28 z-50 right-10 gap-6">
          <button onClick={clearCart} className="btn btn-error btn-outline">
            <IconTrash size={18} /> Clear Cart
          </button>
          <button className="btn btn-primary btn-outline" onClick={handleOrder}>
            <IconCheck size={18} /> Checkout
          </button>
        </div>
      )}

      {items.length === 0 ? (
        <p className="text-center text-2xl font-semibold text-base-content/60">
          Your cart is empty.
          <br />
          <Link href="/consumer/shop" className="text-primary">
            Browse Products
          </Link>
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="card card-side bg-base-200 shadow-md hover:shadow-lg transition duration-200"
            >
              <figure className="w-40 h-40 relative">
                {item.images?.[0] ? (
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    className="object-cover rounded-l-lg"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full bg-base-300 text-base-content/60">
                    No Image
                  </div>
                )}
              </figure>

              <div className="card-body p-4 flex flex-col justify-between">
                <div>
                  <h2 className="card-title text-xl">{item.name}</h2>
                  <p className="text-base-content/60 text-sm">
                    {item.description}
                  </p>
                  <p className="mt-1 font-semibold text-primary">
                    ₹{item.price.toLocaleString()}
                  </p>
                </div>

                {/* === QUANTITY CONTROLS === */}
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        handleQuantityChange(
                          item._id!,
                          (item.quantity || 1) - 1
                        )
                      }
                      className="btn btn-xs btn-outline"
                    >
                      <IconMinus size={16} />
                    </button>

                    <span className="w-10 text-center font-medium">
                      {item.quantity || 1}
                    </span>

                    <button
                      onClick={() =>
                        handleQuantityChange(
                          item._id!,
                          (item.quantity || 1) + 1
                        )
                      }
                      className="btn btn-xs btn-outline"
                    >
                      <IconPlus size={16} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item._id!)}
                    className="btn btn-xs btn-error btn-outline flex items-center gap-1"
                  >
                    <IconTrash size={16} /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* === TOTAL SECTION === */}
          <div className="absolute top-28 left-10 border border-primary rounded-2xl p-2">
            <h2 className="text-xl font-bold">
              Total :{" "}
              <span className="text-2xl font-extrabold text-primary">
                ₹{totalPrice.toLocaleString()}
              </span>
            </h2>
          </div>
        </div>
      )}
    </div>
  );
}
