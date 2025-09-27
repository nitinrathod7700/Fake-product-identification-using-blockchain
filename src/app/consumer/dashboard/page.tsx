"use client";

import Loading from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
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

export default function UserDashboard() {
  const { user } = useAuth();
  if (!user) return <Loading />;

  const spendingData = [
    { month: "Jan", amount: 240 },
    { month: "Feb", amount: 320 },
    { month: "Mar", amount: 180 },
    { month: "Apr", amount: 400 },
    { month: "May", amount: 260 },
    { month: "Jun", amount: 350 },
  ];

  const ordersData = [
    { date: "Mon", orders: 3 },
    { date: "Tue", orders: 2 },
    { date: "Wed", orders: 5 },
    { date: "Thu", orders: 4 },
    { date: "Fri", orders: 6 },
    { date: "Sat", orders: 3 },
    { date: "Sun", orders: 4 },
  ];

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">
        Welcome back, {user.name}!
      </h1>

      {/* === STATS SECTION === */}
      <div className="stats shadow w-full bg-base-300">
        <div className="stat">
          <div className="stat-title">Total Orders</div>
          <div className="stat-value text-primary">42</div>
          <div className="stat-desc">+8% this month</div>
        </div>

        <div className="stat">
          <div className="stat-title">Items in Cart</div>
          <div className="stat-value text-secondary">7</div>
          <div className="stat-desc">Don’t forget to checkout!</div>
        </div>

        <div className="stat">
          <div className="stat-title">Total Spent</div>
          <div className="stat-value">₹12,480</div>
          <div className="stat-desc text-secondary">Lifetime purchases</div>
        </div>
      </div>

      {/* === CHARTS === */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Monthly Spending */}
        <div className="bg-base-300 shadow p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">Monthly Spending (₹)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={spendingData}>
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
            <LineChart data={ordersData}>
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
