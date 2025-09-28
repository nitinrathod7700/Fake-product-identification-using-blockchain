"use client";

import { getContract } from "@/config/blockchain.config";
import { Product } from "@/Types";
import { useState } from "react";
import toast from "react-hot-toast";

export default function VerifyProduct() {
  const [productId, setProductId] = useState("");
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const contract = await getContract();
      const productOnChain: { batch: string } = await contract.methods
        .verifyProduct(productId)
        .call();
      if (!productOnChain?.batch) {
        toast.error("Product not found on blockchain");
        setLoading(false);
        return;
      }
      const response = await fetch(`/api/products/product?id=${productId}`);
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      setProduct(data.product);
      setProduct((prev) =>
        prev ? { ...prev, batch: productOnChain.batch } : prev
      );
    } catch (error) {
      console.error("Error fetching product details:", error);
      toast.error("Failed to fetch product details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <h1 className="text-3xl font-bold mb-6 text-center">Verify Product</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-base-100 rounded-xl shadow-lg p-6">
          <div className="flex flex-col space-y-4">
            <div className="w-full h-96 overflow-hidden rounded-lg border">
              <SkeletonUI height="100%" width="100%" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <SkeletonUI height="100%" width="100%" />
              <SkeletonUI height="100%" width="100%" />
              <SkeletonUI height="100%" width="100%" />
              <SkeletonUI height="100%" width="100%" />
            </div>
            <div className="space-y-4 mt-4">
              <SkeletonUI height="24px" width="50%" />
              <SkeletonUI height="16px" width="80%" />
              <SkeletonUI height="16px" width="60%" />
            </div>
            <div className="flex items-center mt-4 space-x-4">
              <SkeletonUI height="40px" width="120px" />
              <SkeletonUI height="20px" width="100px" />
            </div>
          </div>
        </div>
      </>
    );
  }
  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">Verify Product</h1>
      <div className="mb-4 w-full max-w-4xl mx-auto flex">
        <input
          type="text"
          placeholder="Enter Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="input input-bordered w-full"
        />
        <button onClick={fetchProductDetails} className="btn btn-primary ml-2">
          Verify
        </button>
      </div>
      {product && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-base-100 rounded-xl shadow-lg p-6">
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
                {product.batch && (
                  <span className="ml-4 text-sm text-base-content/70 font-semibold">
                    Batch: {product.batch}
                  </span>
                )}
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
            <p className="text-sm">
              <ol className="list-inside list-disc mb-4 text-base-content/70">
                <li>Product authenticity is verified on the blockchain.</li>
                <li>Ensure the product ID matches the packaging.</li>
                <li>
                  To verify your product, match the batch{" "}
                  <strong>{product.batch}</strong> with the packaging.
                </li>
                <li>
                  We have sent a <strong>QR code</strong> to your registered
                  email. Match the QR code with the one on the product.
                </li>
                <li>Contact support for any discrepancies.</li>
              </ol>
            </p>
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
      )}
    </div>
  );
}

const SkeletonUI = ({ height, width }: { height: string; width: string }) => (
  <span
    className="animate-pulse skeleton rounded-md"
    style={{ height, width }}
  ></span>
);
