"use client";

import Loading from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import axios from "axios";
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

interface DashboardData {
  totalOrders: number;
  totalSpent: number;
  monthlySpending: { month: string; amount: number }[];
  ordersThisWeek: { date: string; orders: number }[];
}

export default function UserDashboard() {
  const { user } = useAuth();
  const { items } = useCart();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  if (!user) return <Loading />;
  const fetchDashboardData = async () => {
    try {
      const res = await axios.get("/api/consumer/dashboard");
      setDashboardData(res.data);
    } catch (error) {
      console.log("Error fetching dashboard data:", error);
    }
  };
  useEffect(() => {
    fetchDashboardData();
  }, []);
  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">
        Welcome back, {user.name}!
      </h1>

      {/* === STATS SECTION === */}
      <div className="stats shadow w-full bg-base-300">
        <div className="stat">
          <div className="stat-title">Total Orders</div>
          <div className="stat-value text-primary">
            {dashboardData?.totalOrders}
          </div>
          <div className="stat-desc">+8% this month</div>
        </div>

        <div className="stat">
          <div className="stat-title">Items in Cart</div>
          <div className="stat-value text-secondary">{items.length}</div>
          <div className="stat-desc">Don’t forget to checkout!</div>
        </div>

        <div className="stat">
          <div className="stat-title">Total Spent</div>
          <div className="stat-value">₹{dashboardData?.totalSpent}</div>
          <div className="stat-desc text-secondary">Lifetime purchases</div>
        </div>
      </div>

      {/* === CHARTS === */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Monthly Spending */}
        <div className="bg-base-300 shadow p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">Monthly Spending (₹)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dashboardData?.monthlySpending || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#36A2EB" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Orders This Week */}
        <div className="bg-base-300 shadow p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">Orders This Week</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dashboardData?.ordersThisWeek || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#4CAF50"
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
