"use client";
import { IconCircleChevronRight } from "@tabler/icons-react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function NotApprovedPage() {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      const response = axios.get("/api/auth/logout");
      toast.promise(response, {
        loading: "Logging out...",
        success: () => {
          router.push("/");
          return "Logged out successfully";
        },
        error: "Error logging out",
      });
    } catch (error: any) {
      toast.error("Error logging out:", error.toString());
    }
    return (
      <>
        <section className="bg-base-300 h-[calc(100vh-64px)] flex items-center">
          <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
            <div className="mr-auto place-self-center lg:col-span-7">
              <h1 className="max-w-2xl mb-4 text-4xl text-base-content font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl">
                Your account is not approved yet.
              </h1>
              <p className="max-w-2xl mb-6 font-light text-base-content/70 lg:mb-8 md:text-lg lg:text-xl">
                SatyaChain is a blockchain-powered QR verification system that
                helps identify counterfeit products in real-time. It ensures
                product authenticity with immutable tracking, secure hashing,
                and consumer trust at every step of the supply chain.
              </p>
              <button
                className="btn btn-primary text-base font-medium text-center rounded-lg mr-4"
                onClick={handleLogout}
              >
                Log out
                <IconCircleChevronRight />
              </button>
              <Link
                href="/about"
                className="btn btn-outline text-base font-medium text-center rounded-lg mr-4"
              >
                Learn More
              </Link>
            </div>
            <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
              <img src="/bg.png" alt="SatyaChain Background" />
            </div>
          </div>
        </section>
      </>
    );
  };
}
