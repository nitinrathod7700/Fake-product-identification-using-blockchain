import { Product } from "@/Types";
import {
  IconCurrencyEthereum,
  IconMenu3,
  IconSearch,
} from "@tabler/icons-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const Links = [
  { name: "About Us", href: "/about" },
  { name: "Shop", href: "/shop" },
  { name: "Features", href: "/features" },
];

export default function Navbar() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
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

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="navbar bg-base-300 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <IconMenu3 size={20} />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-300 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {Links.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="btn btn-ghost text-base">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="navbar-center">
          <Link href={"/"} className="btn btn-ghost text-3xl">
            <IconCurrencyEthereum size={32} className="" />
            SatyaChain
          </Link>
        </div>
        <div className="navbar-end gap-4">
          <div className="join">
            <input
              type="text"
              className="input input-bordered"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm.length > 0 && (
              <div className="absolute mt-16 bg-base-100 shadow-lg rounded-lg max-h-60 overflow-y-auto w-64">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <Link
                      key={product._id}
                      href={`/product?id=${product._id}`}
                      className="block px-4 py-2 hover:bg-base-200"
                      onClick={() => setSearchTerm("")}
                    >
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="mask mask-squircle h-12 w-12">
                            <img src={product.images[0]} alt={product.name} />
                          </div>
                        </div>
                        <div>
                          <div className="font-bold">{product.name}</div>
                          <div className="text-sm opacity-50">
                            {product.category} - ₹{product.price}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="px-4 py-2 text-base-content/60">
                    No products found
                  </div>
                )}
              </div>
            )}

            <button className="btn join-item btn-primary">
              <IconSearch size={16} />{" "}
            </button>
          </div>
          <Link href="/sign-up" className="btn btn-primary">
            Sign Up
          </Link>
          <Link href="/login" className="btn btn-secondary">
            Log In
          </Link>
        </div>
      </div>
    </>
  );
}
