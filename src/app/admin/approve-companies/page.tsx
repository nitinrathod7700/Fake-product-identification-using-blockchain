"use client";

import Loading from "@/components/Loading";
import { Company } from "@/Types";
import { IconCheck, IconX } from "@tabler/icons-react";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ApproveCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/api/companies");
      setCompanies(res.data.companies);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const approveCompany = async (id: string, approved: boolean) => {
    try {
      const res = axios.put(`/api/companies/approve?id=${id}`, { approved });
      toast.promise(res, {
        loading: "Processing...",
        success: "Action completed successfully!",
        error: "Action failed. Please try again.",
      });
      fetchCompanies();
    } catch (error) {
      console.error("Approval failed:", error);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);
  if (loading) return <Loading className="min-h-[calc(100vh-4rem)]" />;
  return (
    <>
      <h1 className="text-3xl font-bold mb-6 text-center">Manage Companies</h1>

      {companies.length === 0 ? (
        <p className="text-center text-base-content/60">
          No pending companies to approve 🎉
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((company) => (
            <div
              key={company._id}
              className="card bg-base-300 w-96 shadow-sm hover:shadow-lg transition-shadow mx-auto"
            >
              <figure className="">
                <img
                  src={
                    company.profileImage ||
                    "https://via.placeholder.com/150x150.png?text=Company"
                  }
                  alt={company.name}
                  className="h-48 w-full object-cover"
                />
              </figure>

              <div className="card-body">
                <h2 className="card-title text-lg">{company.name}</h2>
                <p className="text-sm">
                  <strong>Email:</strong> {company.email}
                </p>
                <p className="text-sm">
                  <strong>Phone:</strong> {company.phone}
                </p>
                <p className="text-sm">
                  <strong>Address:</strong>{" "}
                  {`${company?.address?.street}, ${company?.address?.taluka}, ${company?.address?.district}, ${company?.address?.state} - ${company?.address?.pincode}`}
                </p>
                {company.website && (
                  <p className="text-sm">
                    <strong>Website:</strong>{" "}
                    <a
                      href={company.website}
                      target="_blank"
                      className="link link-primary"
                    >
                      {company.website}
                    </a>
                  </p>
                )}

                <p className="text-sm">
                  <strong>Is Verified:</strong>{" "}
                  {company.isVerified ? "Yes" : "No"}
                </p>

                <div className="grid grid-cols-2 gap-2 mt-4">
                  <button
                    onClick={() => approveCompany(company._id, true)}
                    className="btn btn-success btn-sm flex items-center gap-1"
                    disabled={company.isVerified}
                  >
                    <IconCheck size={18} /> Approve
                  </button>
                  <button
                    className="btn btn-error btn-sm flex items-center gap-1"
                    onClick={() => approveCompany(company._id, false)}
                    disabled={!company.isVerified}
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
