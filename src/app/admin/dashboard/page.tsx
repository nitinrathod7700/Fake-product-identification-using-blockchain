"use client";

import Loading from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
  Legend,
} from "recharts";
import {
  IconPackage,
  IconCoin,
  IconUsers,
  IconBuildingStore,
} from "@tabler/icons-react";
import { JSX } from "react";

export default function AdminDashboard() {
  const { user } = useAuth();

  if (!user) return <Loading />;

  // 🔹 Sample Data (Replace with API fetched stats)
  const productData = [
    { month: "Jan", products: 120 },
    { month: "Feb", products: 150 },
    { month: "Mar", products: 200 },
    { month: "Apr", products: 180 },
    { month: "May", products: 250 },
  ];

  const revenueData = [
    { month: "Jan", revenue: 12 },
    { month: "Feb", revenue: 18 },
    { month: "Mar", revenue: 25 },
    { month: "Apr", revenue: 20 },
    { month: "May", revenue: 32 },
  ];

  const stats = {
    totalProducts: 856,
    totalCompanies: 42,
    totalUsers: 1560,
    totalRevenue: "₹12.4L",
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-center mb-4">
        Welcome, {user.name}!
      </h1>

      {/* ---- Summary Stats Cards ---- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Products Listed"
          value={stats.totalProducts}
          icon={<IconPackage size={32} className="text-primary" />}
        />
        <StatCard
          title="Companies Approved"
          value={stats.totalCompanies}
          icon={<IconBuildingStore size={32} className="text-success" />}
        />
        <StatCard
          title="Registered Users"
          value={stats.totalUsers}
          icon={<IconUsers size={32} className="text-warning" />}
        />
        <StatCard
          title="Revenue Generated"
          value={stats.totalRevenue}
          icon={<IconCoin size={32} className="text-accent" />}
        />
      </div>

      {/* ---- Charts Section ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Products Listed Over Time */}
        <div className="card bg-base-300 shadow-xl p-6">
          <h2 className="text-lg font-semibold mb-4">
            Products Added (Monthly)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="products" fill="#36CFC9" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Trend */}
        <div className="card bg-base-300 shadow-xl p-6">
          <h2 className="text-lg font-semibold mb-4">
            Revenue Trend (in Lakhs)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#FB923C"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* ✅ Reusable Stat Card */
function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string | number;
  icon: JSX.Element;
}) {
  return (
    <div className="stat bg-base-300 shadow rounded-xl p-6 flex flex-col justify-between">
      <div className="flex items-center gap-4">
        <div className="p-2 bg-base-200 rounded-full">{icon}</div>
        <div>
          <div className="stat-title text-sm opacity-70">{title}</div>
          <div className="stat-value text-2xl font-bold">{value}</div>
        </div>
      </div>
    </div>
  );
}
