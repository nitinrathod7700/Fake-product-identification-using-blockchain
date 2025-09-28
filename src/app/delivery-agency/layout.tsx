"use client";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import "../globals.css";
import { useEffect } from "react";
import axios from "axios";
import SideNav from "./SideNav";
import { CartProvider } from "@/context/CartContext";

const Component = ({ children }: { children: React.ReactNode }) => {
  const { setUser } = useAuth();
  useEffect(() => {
    const fetchUser = async () => {
      const response = await axios.get("/api/auth/verifytoken");
      if (response.data) {
        setUser(response.data.user);
      }
    };
    fetchUser();
  }, []);
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <title>SatyaChain | Scan truth. Block fakes. Trust SatyaChain.</title>
        <meta
          name="description"
          content="SatyaChain is an advanced fake product detection system that uses blockchain-backed QR codes to ensure the authenticity of goods. Unlike traditional static QR codes or centralized databases, SatyaChain leverages decentralized trust and immutable records to prevent duplication and counterfeiting. With real-time verification, full supply chain traceability, and instant alerts on tampering, SatyaChain protects consumers, retailers, and manufacturers across industries like pharmaceuticals, electronics, luxury goods, and food.
"
        />
      </head>
      <body className={`antialiased alan-sans`}>
        <Toaster />
        <SideNav>{children}</SideNav>
      </body>
    </html>
  );
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <CartProvider>
        <Component>{children}</Component>
      </CartProvider>
    </AuthProvider>
  );
}
