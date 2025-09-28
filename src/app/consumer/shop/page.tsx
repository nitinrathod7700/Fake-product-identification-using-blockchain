"use client";

import { CATEGORIES, SUB_CATEGORIES } from "@/constant";
import { useCart } from "@/context/CartContext";
import { Product } from "@/Types";
import { IconBasket } from "@tabler/icons-react";
import { useEffect, useState } from "react";

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addItem, items } = useCart();
  const [search, setSearch] = useState({
    search: "",
    category: "",
    sub_category: "",
  });
  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.search.toLowerCase()) &&
      (search.category ? p.category === search.category : true) &&
      (search.sub_category ? p.sub_category === search.sub_category : true)
  );
  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">Shop / Order Items</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 mx-auto w-full">
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            Search <span className="text-error">*</span>
          </legend>
          <input
            type="text"
            placeholder="Search by name"
            className="input input-bordered w-full"
            value={search.search}
            onChange={(e) => setSearch({ ...search, search: e.target.value })}
          />
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            Category <span className="text-error">*</span>
          </legend>
          <select
            className="select select-bordered w-full"
            value={search.category}
            onChange={(e) => setSearch({ ...search, category: e.target.value })}
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            Sub-Category <span className="text-error">*</span>
          </legend>
          <select
            className="select select-bordered w-full"
            value={search.sub_category}
            onChange={(e) =>
              setSearch({ ...search, sub_category: e.target.value })
            }
          >
            <option value="">All Sub-Categories</option>
            {SUB_CATEGORIES[
              search.category as keyof typeof SUB_CATEGORIES
            ]?.map((sub) => (
              <option key={sub.id} value={sub.name}>
                {sub.name}
              </option>
            ))}
          </select>
        </fieldset>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length === 0 ? (
          <p className="text-center col-span-full">No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <div key={product._id} className="card bg-base-300 shadow-xl">
              <figure className="hover-gallery">
                {product.images &&
                  product.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={product.name + " " + idx}
                      className="h-48 w-full object-contain"
                    />
                  ))}
              </figure>
              <div className="card-body">
                <h2 className="card-title">{product.name}</h2>
                <p className="text-sm text-base-content/70 badge badge-accent">
                  {product.category} • {product.sub_category}
                </p>
                <p className="mt-2 text-base-content/90">
                  {product.description}
                </p>
                <div className="mt-4 flex flex-row gap-2">
                  <p className="font-semibold">
                    Price: ₹{product.price.toLocaleString()}
                  </p>
                  <p className="text-sm badge badge-primary">
                    {product.stock > 0
                      ? `In Stock (${product.stock})`
                      : "Out of Stock"}
                  </p>
                </div>

                <div className="card-actions mt-4">
                  <button
                    className="btn btn-sm btn-outline btn-primary w-full"
                    onClick={() => addItem(product)}
                    disabled={product.stock === 0}
                  >
                    <IconBasket className="mr-2" />
                    {product.stock === 0
                      ? "Out of Stock"
                      : items.find((i) => i._id === product._id)
                      ? "Added"
                      : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
