"use client";

import Loading from "@/components/Loading";
import { Company, DeliveryAgency, User } from "@/Types";
import { IconCheck, IconX } from "@tabler/icons-react";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ManageCustomers() {
  const [customers, setCustomers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/api/customers");
      setCustomers(res.data.customers);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const approveCustomer = async (id: string, approved: boolean) => {
    try {
      const res = axios.put(`/api/customers/approve?id=${id}`, {
        approved,
      });
      toast.promise(res, {
        loading: "Processing...",
        success: "Action completed successfully!",
        error: "Action failed. Please try again.",
      });
      fetchCustomers();
    } catch (error) {
      console.error("Approval failed:", error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);
  if (loading) return <Loading className="h-[calc(100vh-4rem)]" />;
  return (
    <>
      <h1 className="text-3xl font-bold mb-6 text-center">Manage Customers</h1>

      {customers.length === 0 ? (
        <p className="text-center text-base-content/60">
          No pending customers to approve 🎉
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {customers.map((customer) => (
            <div
              key={customer._id}
              className="card bg-base-300 w-96 shadow-sm hover:shadow-lg transition-shadow mx-auto"
            >
              <figure className="">
                <img
                  src={
                    customer.profileImage ||
                    "https://via.placeholder.com/150x150.png?text=Company"
                  }
                  alt={customer.name}
                  className="h-48 w-full object-cover"
                />
              </figure>

              <div className="card-body">
                <h2 className="card-title text-lg">{customer.name}</h2>
                <p className="text-sm">
                  <strong>Email:</strong> {customer.email}
                </p>
                <p className="text-sm">
                  <strong>Phone:</strong> {customer.phone}
                </p>
                <p className="text-sm">
                  <strong>Address:</strong>{" "}
                  {`${customer?.address?.street}, ${customer?.address?.taluka}, ${customer?.address?.district}, ${customer?.address?.state} - ${customer?.address?.pincode}`}
                </p>

                <p className="text-sm">
                  <strong>Is Blocked:</strong>{" "}
                  {!customer.isVerified ? "Yes" : "No"}
                </p>

                <div className="grid grid-cols-2 gap-2 mt-4">
                  <button
                    onClick={() => approveCustomer(customer._id, true)}
                    className="btn btn-success btn-sm flex items-center gap-1"
                    disabled={customer.isVerified}
                  >
                    <IconCheck size={18} /> Unblock
                  </button>
                  <button
                    className="btn btn-error btn-sm flex items-center gap-1"
                    onClick={() => approveCustomer(customer._id, false)}
                    disabled={!customer.isVerified}
                  >
                    <IconX size={18} /> Block
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
