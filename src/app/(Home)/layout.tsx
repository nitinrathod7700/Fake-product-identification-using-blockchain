"use client";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import "../globals.css";

const Component = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" data-theme="light">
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
        <Navbar />
        {children}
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
      <Component>{children}</Component>
    </AuthProvider>
  );
}
