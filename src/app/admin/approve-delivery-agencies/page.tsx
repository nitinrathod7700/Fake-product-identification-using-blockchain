"use client";

import Loading from "@/components/Loading";
import { Company, DeliveryAgency } from "@/Types";
import { IconCheck, IconX } from "@tabler/icons-react";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ApproveDeliveryAgencies() {
  const [deliveryAgencies, setDeliveryAgencies] = useState<DeliveryAgency[]>(
    []
  );
  const [loading, setLoading] = useState(false);
  const fetchDeliveryAgencies = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/api/delivery-agencies");
      setDeliveryAgencies(res.data.deliveryAgencies);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const approveDeliveryAgency = async (id: string, approved: boolean) => {
    try {
      const res = axios.put(`/api/delivery-agencies/approve?id=${id}`, {
        approved,
      });
      toast.promise(res, {
        loading: "Processing...",
        success: "Action completed successfully!",
        error: "Action failed. Please try again.",
      });
      fetchDeliveryAgencies();
    } catch (error) {
      console.error("Approval failed:", error);
    }
  };

  useEffect(() => {
    fetchDeliveryAgencies();
  }, []);
  if (loading) return <Loading className="h-[calc(100vh-4rem)]" />;
  return (
    <>
      <h1 className="text-3xl font-bold mb-6 text-center">
        Manage Delivery Agencies
      </h1>

      {deliveryAgencies.length === 0 ? (
        <p className="text-center text-base-content/60">
          No pending delivery agencies to approve 🎉
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {deliveryAgencies.map((agency) => (
            <div
              key={agency._id}
              className="card bg-base-300 w-96 shadow-sm hover:shadow-lg transition-shadow mx-auto"
            >
              <figure className="">
                <img
                  src={
                    agency.profileImage ||
                    "https://via.placeholder.com/150x150.png?text=Company"
                  }
                  alt={agency.name}
                  className="h-48 w-full object-cover"
                />
              </figure>

              <div className="card-body">
                <h2 className="card-title text-lg">{agency.name}</h2>
                <p className="text-sm">
                  <strong>Email:</strong> {agency.email}
                </p>
                <p className="text-sm">
                  <strong>Phone:</strong> {agency.phone}
                </p>
                <p className="text-sm">
                  <strong>Address:</strong>{" "}
                  {`${agency?.address?.street}, ${agency?.address?.taluka}, ${agency?.address?.district}, ${agency?.address?.state} - ${agency?.address?.pincode}`}
                </p>
                {agency.website && (
                  <p className="text-sm">
                    <strong>Website:</strong>{" "}
                    <a
                      href={agency.website}
                      target="_blank"
                      className="link link-primary"
                    >
                      {agency.website}
                    </a>
                  </p>
                )}

                <p className="text-sm">
                  <strong>Is Verified:</strong>{" "}
                  {agency.isVerified ? "Yes" : "No"}
                </p>

                <div className="grid grid-cols-2 gap-2 mt-4">
                  <button
                    onClick={() => approveDeliveryAgency(agency._id, true)}
                    className="btn btn-success btn-sm flex items-center gap-1"
                    disabled={agency.isVerified}
                  >
                    <IconCheck size={18} /> Approve
                  </button>
                  <button
                    className="btn btn-error btn-sm flex items-center gap-1"
                    onClick={() => approveDeliveryAgency(agency._id, false)}
                    disabled={!agency.isVerified}
                  >
                    <IconX size={18} /> Reject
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
