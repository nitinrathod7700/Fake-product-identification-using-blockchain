"use client";

import { useEffect, useState } from "react";
import { Product } from "@/Types";
import axios, { AxiosResponse } from "axios";
import Loading from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
import { CATEGORIES, SUB_CATEGORIES } from "@/constant";
import toast from "react-hot-toast";
import { getContract, web3 } from "@/config/blockchain.config";

export default function ManageProductsPage() {
  const productDialog =
    typeof window !== "undefined"
      ? (document.getElementById("addProductModal") as HTMLDialogElement)
      : null;
  const { user } = useAuth();
  const [images, setImages] = useState<File[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState({
    search: "",
    category: "",
    sub_category: "",
  });
  const [loading, setLoading] = useState(false);

  const [newProduct, setNewProduct] = useState<Product>({
    name: "",
    description: "",
    category: "",
    sub_category: "",
    stock: 0,
    price: 0,
    batch: "",
    company: user?._id as string,
    images: [],
  });

  // Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `/api/products/get-company-products?companyId=${user?._id}`
      );
      setProducts(res.data.products || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async () => {
    try {
      productDialog?.close();

      const resPromise = axios.post("/api/products/add-new-product", {
        newProduct,
      });

      toast.promise(resPromise, {
        loading: "Adding Product...",
        success: async (data: AxiosResponse) => {
          const productId = data.data.product._id;
          const companyId = data.data.product.company;
          const batch = newProduct.batch;
          const timestamp = Math.floor(Date.now() / 1000);
          const contract = await getContract();
          const accounts = await web3.eth.getAccounts();
          if (contract) {
            const tx = await contract.methods
              .addNewProduct(productId, companyId, batch, timestamp)
              .send({ from: accounts[0], gas: "3000000" });

            console.log("Transaction Object:", tx);
          }
          return "Product added successfully";
        },
        error: (err) => {
          console.log(err);
          return "Error in adding product";
        },
      });
    } catch (err) {
      console.error("Error in handleAddProduct:", err);
      toast.error("Unexpected error while adding product");
    } finally {
      fetchProducts();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = axios.delete(`/api/products/delete?id=${id}`);
      toast.promise(res, {
        loading: "Deleting Product...",
        success: "Product deleted successfully",
        error: "Error in deleting product",
      });
    } catch (err) {
      console.error(err);
    } finally {
      fetchProducts();
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.search.toLowerCase()) &&
      (search.category ? p.category === search.category : true) &&
      (search.sub_category ? p.sub_category === search.sub_category : true)
  );

  const handleUploadImages = async (folderName: string, imageName: string) => {
    if (!newProduct.name) {
      toast.error("Name is required for images");
      return;
    }
    productDialog?.close();
    if (images.length > 0 && images.length <= 5) {
      for (let i = 0; i < images.length; i++) {
        const imageResponse = axios.postForm("/api/helper/upload-img", {
          file: images[i],
          name: imageName + "" + i,
          folderName: folderName,
        });
        toast.promise(imageResponse, {
          loading: "Uploading Image...",
          success: (data: AxiosResponse) => {
            setNewProduct((prev) => ({
              ...prev,
              images: [...(prev.images || []), data.data.path],
            }));
            return "Image Uploaded Successfully";
          },
          error: (err: unknown) => `This just happened: ${err}`,
        });
      }
      productDialog?.showModal();
    }
  };
  if (loading) return <Loading />;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">Manage Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 mx-auto w-full">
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

        <button
          className="btn btn-primary lg:mt-8"
          onClick={() => {
            productDialog?.showModal();
          }}
        >
          + Add Product
        </button>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <p className="text-center text-base-content/60 mt-6">
          No products found.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product._id} className="card bg-base-300 shadow-xl">
              <figure className="hover-gallery">
                {product.images &&
                  product.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={product.name + " " + idx}
                      className="h-48 w-full object-cover"
                    />
                  ))}
              </figure>
              <div className="card-body">
                <h2 className="card-title">{product.name}</h2>
                <p className="text-sm text-base-content/70">
                  {product.category} • {product.sub_category}
                </p>
                <p className="mt-2 text-base-content/90">
                  {product.description}
                </p>
                <p className="mt-2 font-semibold">
                  Price: ₹{product.price.toLocaleString()}
                </p>
                <p className="text-sm">Stock: {product.stock}</p>

                <div className="card-actions justify-end mt-4">
                  <button
                    className="btn btn-sm btn-outline btn-warning"
                    onClick={() => alert("Implement Edit Modal")}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-error"
                    onClick={() => handleDelete(product._id!)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <dialog id="addProductModal" className="modal">
        <div className="modal-box w-11/12 max-w-2xl">
          <h3 className="font-bold text-lg mb-4 text-center uppercase">
            Add New Product
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Product Name <span className="text-error">*</span>
              </legend>
              <input
                className="input input-bordered"
                placeholder="Name"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Category <span className="text-error">*</span>
              </legend>
              <select
                className="select select-bordered"
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    category: e.target.value,
                    sub_category: "",
                  })
                }
              >
                <option value="">Select Category</option>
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
                className="select select-bordered"
                value={newProduct.sub_category}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    sub_category: e.target.value,
                  })
                }
                disabled={!newProduct.category} // Disable if no category selected
              >
                <option value="">Select Sub-Category</option>
                {SUB_CATEGORIES[
                  newProduct.category as keyof typeof SUB_CATEGORIES
                ]?.map((sub) => (
                  <option key={sub.id} value={sub.name}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Price (₹) <span className="text-error">*</span>
              </legend>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Price"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    price: Number(e.target.value),
                  })
                }
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Batch <span className="text-error">*</span>
              </legend>
              <input
                type="text"
                className="input input-bordered"
                placeholder="Batch"
                value={newProduct.batch}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    batch: e.target.value,
                  })
                }
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">
                Stock <span className="text-error">*</span>
              </legend>
              <input
                type="number"
                className="input input-bordered"
                placeholder="Stock"
                value={newProduct.stock}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    stock: Number(e.target.value),
                  })
                }
              />
            </fieldset>
          </div>
          <fieldset className="fieldset join">
            <legend className="fieldset-legend">
              Product Images <span className="text-error">*</span>
            </legend>
            <input
              type="file"
              className="file-input file-input-bordered w-full join-item"
              accept="image/png, image/jpeg image/webp image/avif"
              disabled={!newProduct.name}
              multiple
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                setImages(files);
              }}
            />
            <button
              className="btn btn-primary join-item"
              onClick={() => {
                handleUploadImages(
                  "productsImages",
                  newProduct.name.replace(/\s+/g, "_")
                );
              }}
            >
              Upload
            </button>
            <p className="fieldset-label">Max 5 images (JPEG, PNG)</p>
          </fieldset>

          <textarea
            className="textarea textarea-bordered w-full mt-4"
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
          />

          <div className="modal-action">
            <button className="btn btn-primary" onClick={handleAddProduct}>
              Save
            </button>
            <button className="btn">Cancel</button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
