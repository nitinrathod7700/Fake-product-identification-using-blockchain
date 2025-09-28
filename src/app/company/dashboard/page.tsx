"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import Loading from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";

interface DashboardData {
  products: number;
  orders: number;
  revenue: number;
  agencies: number;
  revenueData: { month: string; revenue: number }[];
  orderStatusData: { name: string; value: number }[];
}

const COLORS = ["#f97316", "#3b82f6", "#22c55e", "#eab308", "#8b5cf6"];

export default function CompanyDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardData>({
    products: 0,
    orders: 0,
    revenue: 0,
    agencies: 0,
    revenueData: [],
    orderStatusData: [],
  });

  const fetchDashboardData = async () => {
    try {
      const res = await axios.get("/api/companies/dashboard");
      setStats(res.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (!user) return <Loading />;

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">Welcome, {user.name}!</h1>

      {/* Stats Cards */}
      <div className="stats shadow w-full bg-base-200 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat">
          <div className="stat-title">Total Products</div>
          <div className="stat-value text-primary">{stats.products}</div>
          <div className="stat-desc">Active Listings</div>
        </div>

        <div className="stat">
          <div className="stat-title">Total Orders</div>
          <div className="stat-value text-secondary">{stats.orders}</div>
          <div className="stat-desc">All-time Orders</div>
        </div>

        <div className="stat">
          <div className="stat-title">Revenue</div>
          <div className="stat-value text-success">
            ₹{stats.revenue.toLocaleString()}
          </div>
          <div className="stat-desc">Lifetime</div>
        </div>

        <div className="stat">
          <div className="stat-title">Delivery Agencies</div>
          <div className="stat-value">{stats.agencies}</div>
          <div className="stat-desc">Registered Partners</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 grid-cols-1 gap-6">
        {/* Revenue Bar Chart */}
        <div className="p-4 bg-base-200 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-center">
            Monthly Revenue
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Order Status Pie Chart */}
        <div className="p-4 bg-base-200 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-center">
            Orders Status
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats.orderStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {stats.orderStatusData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
