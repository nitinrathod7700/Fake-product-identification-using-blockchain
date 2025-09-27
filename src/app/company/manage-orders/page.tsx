"use client";
import { CATEGORIES, SUB_CATEGORIES } from "@/constant";
import { useAuth } from "@/context/AuthContext";
import { Order } from "@/Types";
import { IconCoinRupee } from "@tabler/icons-react";
import { useEffect, useState } from "react";

export default function ManageOrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState({
    search: "",
    category: "",
    sub_category: "",
  });
  const fetchOrders = async () => {
    try {
      const response = await fetch(`/api/orders?companyId=${user?._id}`);
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.product.name
      .toLowerCase()
      .includes(search.search.toLowerCase());
    const matchesCategory =
      order.product.category === search.category || search.category === "";
    const matchesSubCategory =
      order.product.sub_category === search.sub_category ||
      search.sub_category === "";
    return matchesSearch && matchesCategory && matchesSubCategory;
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">Manage Order</h1>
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
      <div className="overflow-x-auto">
        <table className="table table-zebra bg-base-300">
          {/* head */}
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Product</th>
              <th>Delivery Agency</th>
              <th>Quantity</th>
              <th>Total Price</th>
              <th>Status</th>
              <th>Order Date</th>
              <th>Delivery Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order, index) => (
                <tr key={order._id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={
                              order.user?.profileImage || "/default-avatar.png"
                            }
                            alt={order.user?.name || "User Avatar"}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{order.user?.name}</div>
                        <div className="text-sm opacity-50">
                          {order.user?.address?.state || "Unknown"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={
                              order.product.images[0] ||
                              "/product-placeholder.png"
                            }
                            alt={order.product.name || "Product Image"}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{order.product.name}</div>
                        <div className="text-sm opacity-50">
                          {order.product.category} -{" "}
                          {order.product.sub_category}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {order.delivery_agency ? (
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="mask mask-squircle h-12 w-12">
                            <img
                              src={
                                order.delivery_agency.profileImage ||
                                "/default-avatar.png"
                              }
                              alt={
                                order.delivery_agency.name || "Agency Avatar"
                              }
                            />
                          </div>
                        </div>
                        <div>
                          <div className="font-bold">
                            {order.delivery_agency.name}
                          </div>
                          <div className="text-sm opacity-50">
                            {order.delivery_agency.address?.state || "Unknown"}
                          </div>
                        </div>
                      </div>
                    ) : (
                      "Not Assigned"
                    )}
                  </td>
                  <td>{order.quantity}</td>
                  <td>
                    <IconCoinRupee /> {order.totalPrice}
                  </td>
                  <td>{order.status}</td>
                  <td>{order.orderDate}</td>
                  <td>{order.deliveryDate}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="text-center text-base-content/60">
                  No Orders Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
