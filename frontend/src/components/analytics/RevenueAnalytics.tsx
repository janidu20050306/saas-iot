"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Zap, Users, Calendar } from "lucide-react";

const revenueData = [
  { month: "Aug", revenue: 12400, users: 28, mrr: 12400 },
  { month: "Sep", revenue: 15800, users: 35, mrr: 15800 },
  { month: "Oct", revenue: 19200, users: 42, mrr: 19200 },
  { month: "Nov", revenue: 23600, users: 51, mrr: 23600 },
  { month: "Dec", revenue: 28900, users: 63, mrr: 28900 },
  { month: "Jan", revenue: 34200, users: 74, mrr: 34200 },
  { month: "Feb", revenue: 41500, users: 89, mrr: 41500 },
];

const planDistribution = [
  { name: "Free", value: 45, color: "#6b7280" },
  { name: "Starter", value: 28, color: "#3b82f6" },
  { name: "Professional", value: 18, color: "#10b981" },
  { name: "Enterprise", value: 9, color: "#8b5cf6" },
];

const churnData = [
  { month: "Aug", churn: 3.2, retention: 96.8 },
  { month: "Sep", churn: 2.8, retention: 97.2 },
  { month: "Oct", churn: 2.5, retention: 97.5 },
  { month: "Nov", churn: 2.1, retention: 97.9 },
  { month: "Dec", churn: 1.8, retention: 98.2 },
  { month: "Jan", churn: 1.5, retention: 98.5 },
  { month: "Feb", churn: 1.2, retention: 98.8 },
];

export function RevenueAnalytics() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d" | "1y">("30d");

  const currentMRR = revenueData[revenueData.length - 1].mrr;
  const previousMRR = revenueData[revenueData.length - 2].mrr;
  const mrrGrowth = ((currentMRR - previousMRR) / previousMRR) * 100;

  const totalUsers = revenueData[revenueData.length - 1].users;
  const arpu = currentMRR / totalUsers;

  const currentChurn = churnData[churnData.length - 1].churn;
  const ltv = arpu / (currentChurn / 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Revenue Analytics</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Track your business performance and growth metrics
          </p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value as any)}
          className="px-4 py-2 rounded-lg border border-border bg-card text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">Monthly Recurring Revenue</span>
            <DollarSign className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">${(currentMRR / 1000).toFixed(1)}K</span>
            <span className="flex items-center text-sm font-medium text-emerald-500">
              <TrendingUp className="h-4 w-4 mr-1" />
              {mrrGrowth.toFixed(1)}%
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">vs. last month</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">Total Customers</span>
            <Users className="h-5 w-5 text-blue-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">{totalUsers}</span>
            <span className="flex items-center text-sm font-medium text-emerald-500">
              <TrendingUp className="h-4 w-4 mr-1" />
              20.3%
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Active subscribers</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">Avg Revenue Per User</span>
            <Zap className="h-5 w-5 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">${arpu.toFixed(0)}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Per month</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">Customer Lifetime Value</span>
            <Calendar className="h-5 w-5 text-violet-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">${ltv.toFixed(0)}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Estimated LTV</p>
        </div>
      </div>

      {/* Revenue Trend */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h4 className="font-semibold mb-4">Revenue Growth Trend</h4>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <XAxis
                dataKey="month"
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: "12px" }}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: "12px" }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value: any) => [`$${value.toLocaleString()}`, "Revenue"]}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="rgb(16, 185, 129)"
                strokeWidth={3}
                dot={{ fill: "rgb(16, 185, 129)", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Plan Distribution & Churn */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Plan Distribution */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h4 className="font-semibold mb-4">Customer Distribution by Plan</h4>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={planDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {planDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {planDistribution.map((plan) => (
              <div key={plan.name} className="flex items-center gap-2 text-sm">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: plan.color }}
                />
                <span className="text-muted-foreground">{plan.name}:</span>
                <span className="font-medium">{plan.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Churn Rate */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h4 className="font-semibold mb-4">Churn Rate & Retention</h4>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={churnData}>
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: "12px" }}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: "12px" }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: any) => [`${value}%`, ""]}
                />
                <Bar dataKey="churn" fill="#ef4444" name="Churn Rate" />
                <Bar dataKey="retention" fill="#10b981" name="Retention Rate" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-500">{currentChurn}%</div>
              <div className="text-xs text-muted-foreground">Current Churn</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-500">
                {churnData[churnData.length - 1].retention}%
              </div>
              <div className="text-xs text-muted-foreground">Retention Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
