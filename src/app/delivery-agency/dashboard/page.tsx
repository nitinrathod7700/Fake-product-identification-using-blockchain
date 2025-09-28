"use client";

import Loading from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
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
  totalDeliveries: number;
  pendingDeliveries: number;
  deliveryTrends: { month: string; deliveries: number }[];
  dailyDeliveries: { date: string; deliveries: number }[];
  deliveryTime: { date: string; time: number }[];
}

export default function DeliveryAgencyDashboard() {
  const { user } = useAuth();
  const [avgDeliveryTime, setAvgDeliveryTime] = useState<number | null>(null);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );

  if (!user) return <Loading />;

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get("/api/delivery-agencies/dashboard");
      setDashboardData(response.data);
      console.log("Dashboard Data:", response.data);
      const avgDeliveryTime =
        response.data.deliveryTime.reduce(
          (acc: number, curr: { avgDeliveryTime: number }) =>
            acc + curr.avgDeliveryTime,
          0
        ) / response.data.deliveryTime.length;
      setAvgDeliveryTime(avgDeliveryTime);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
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
          <div className="stat-title">Total Deliveries</div>
          <div className="stat-value text-primary">
            {dashboardData?.totalDeliveries}
          </div>
          <div className="stat-desc">+12% this month</div>
        </div>

        <div className="stat">
          <div className="stat-title">Pending Deliveries</div>
          <div className="stat-value text-warning">
            {dashboardData?.pendingDeliveries}
          </div>
          <div className="stat-desc">Quick action required!</div>
        </div>

        <div className="stat">
          <div className="stat-title">Average Delivery Time</div>
          <div className="stat-value">{avgDeliveryTime?.toFixed(2)} hrs</div>
          <div className="stat-desc text-secondary">
            Average time for last 7 days
          </div>
        </div>
      </div>

      {/* === CHARTS === */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Monthly Deliveries */}
        <div className="bg-base-300 shadow p-4 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-center ">
            Monthly Deliveries
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dashboardData?.deliveryTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="deliveries" fill="#FF6384" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Deliveries This Week */}
        <div className="bg-base-300 shadow p-4 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-center ">
            Deliveries This Week
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dashboardData?.dailyDeliveries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="deliveries"
                stroke="#4CAF50"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Average Delivery Time */}
        <div className="bg-base-300 shadow p-4 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4 text-center ">
            Average Delivery Time (hrs)
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dashboardData?.deliveryTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="time"
                stroke="#FFBB33"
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
