"use client";

import { Server, Zap, AlertTriangle, WifiOff } from "lucide-react";

const stats = [
  {
    name: "Total Devices",
    value: "248",
    change: "+12",
    changeType: "positive",
    icon: Server,
    color: "emerald",
  },
  {
    name: "Active",
    value: "234",
    change: "94.4%",
    changeType: "positive",
    icon: Zap,
    color: "blue",
  },
  {
    name: "Alerts",
    value: "23",
    change: "+5",
    changeType: "warning",
    icon: AlertTriangle,
    color: "amber",
  },
  {
    name: "Offline",
    value: "14",
    change: "-3",
    changeType: "positive",
    icon: WifiOff,
    color: "red",
  },
];

const colorClasses = {
  emerald: "bg-emerald-500/10 text-emerald-500",
  blue: "bg-blue-500/10 text-blue-500",
  amber: "bg-amber-500/10 text-amber-500",
  red: "bg-red-500/10 text-red-500",
};

export function DeviceStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.name}
            className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-emerald-500/30"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.name}
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold">{stat.value}</h3>
                  <span
                    className={`text-sm font-medium ${
                      stat.changeType === "positive"
                        ? "text-emerald-500"
                        : stat.changeType === "warning"
                        ? "text-amber-500"
                        : "text-red-500"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
              <div
                className={`rounded-full p-3 ${
                  colorClasses[stat.color as keyof typeof colorClasses]
                }`}
              >
                <Icon className="h-6 w-6" />
              </div>
            </div>
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-emerald-500/5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        );
      })}
    </div>
  );
}
