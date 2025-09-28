"use client";

import { Product } from "@/Types";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

export default function ProductPage() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("id");
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`/api/products/product?id=${productId}`);
      const data = await res.json();
      setProduct(data.product);
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (productId) fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Product not found
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto h-[calc(100vh-64px)] flex justify-center items-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-base-100 rounded-xl shadow-lg p-6">
        {/* Image Gallery */}
        <div className="flex flex-col space-y-4">
          <div className="w-full h-96 overflow-hidden rounded-lg border">
            <img
              src={product.images?.[0] || "/placeholder.png"}
              alt={product.name}
              className="object-cover w-full h-full"
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.slice(1).map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Preview ${idx}`}
                  className="w-full h-24 object-cover rounded-lg border hover:scale-105 transition-transform"
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-base-content/60 mb-4">
              Category: {product.category}{" "}
              {product.sub_category && (
                <span className="text-base-content/50">
                  | {product.sub_category}
                </span>
              )}
            </p>
            <p className="text-lg mb-6">{product.description}</p>

            <div className="flex items-center mb-4">
              <span className="text-3xl font-bold text-success">
                ₹{product.price}
              </span>
              {product.stock > 0 ? (
                <span className="ml-4 text-sm text-base-content/70 font-semibold">
                  In Stock: {product.stock}
                </span>
              ) : (
                <span className="ml-4 text-sm text-error font-semibold">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          <button
            disabled={product.stock === 0}
            className={`btn btn-primary w-full text-lg ${
              product.stock === 0 ? "btn-disabled" : ""
            }`}
          >
            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
