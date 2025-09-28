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
import { JSX, useEffect, useState } from "react";

interface DashboardData {
  totalProducts: number;
  totalCompanies: number;
  totalUsers: number;
  totalRevenue: string;
  productData: { month: string; products: number }[];
  revenueData: { month: string; revenue: number }[];
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  const fetchDashboardData = async () => {
    try {
      const response = await fetch("/api/dashboard");
      const data = await response.json();
      setDashboardData(data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };
  useEffect(() => {
    fetchDashboardData();
  }, []);
  if (!user) return <Loading />;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-center mb-4">
        Welcome, {user.name}!
      </h1>

      {/* ---- Summary Stats Cards ---- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Products Listed"
          value={dashboardData?.totalProducts || 0}
          icon={<IconPackage size={32} className="text-primary" />}
        />
        <StatCard
          title="Companies Approved"
          value={dashboardData?.totalCompanies || 0}
          icon={<IconBuildingStore size={32} className="text-success" />}
        />
        <StatCard
          title="Registered Users"
          value={dashboardData?.totalUsers || 0}
          icon={<IconUsers size={32} className="text-warning" />}
        />
        <StatCard
          title="Revenue Generated"
          value={dashboardData?.totalRevenue * 100000 + "₹" || "₹0"}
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
            <BarChart data={dashboardData?.productData}>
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
            <LineChart data={dashboardData?.revenueData}>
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
