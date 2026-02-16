"use client";

import { Activity, TrendingUp, TrendingDown, Zap } from "lucide-react";

export function EnergyOverview() {
  const metrics = [
    {
      label: "Peak Demand",
      value: "125.8 kW",
      change: "+8.2%",
      trend: "up",
      time: "Today at 2:15 PM",
    },
    {
      label: "Off-Peak Usage",
      value: "52.3 kW",
      change: "-12.4%",
      trend: "down",
      time: "Last night avg.",
    },
    {
      label: "Power Factor",
      value: "0.94",
      change: "+2.1%",
      trend: "up",
      time: "Current",
    },
    {
      label: "Load Balance",
      value: "87%",
      change: "-3.5%",
      trend: "down",
      time: "Across all zones",
    },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Zap className="h-5 w-5 text-emerald-500" />
        <h3 className="text-lg font-semibold">Energy Overview</h3>
      </div>

      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
          >
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
              <p className="text-2xl font-bold">{metric.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{metric.time}</p>
            </div>
            <div className="text-right">
              <div
                className={`flex items-center gap-1 text-sm font-medium ${
                  metric.trend === "up" ? "text-emerald-500" : "text-blue-500"
                }`}
              >
                {metric.trend === "up" ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                {metric.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Real-time indicator */}
      <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </div>
          Live Data
        </div>
        <p className="text-xs text-muted-foreground">Updated 2 seconds ago</p>
      </div>
    </div>
  );
}
