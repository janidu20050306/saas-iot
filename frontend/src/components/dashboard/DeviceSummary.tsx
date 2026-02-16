"use client";

import { Server, Circle } from "lucide-react";

export function DeviceSummary() {
  const deviceTypes = [
    { type: "HVAC Systems", count: 42, status: "online", color: "emerald" },
    { type: "Lighting", count: 128, status: "online", color: "blue" },
    { type: "Manufacturing", count: 18, status: "warning", color: "amber" },
    { type: "Server & IT", count: 34, status: "online", color: "violet" },
    { type: "Utilities", count: 26, status: "online", color: "sky" },
  ];

  const statusColors = {
    online: "bg-emerald-500",
    warning: "bg-amber-500",
    offline: "bg-red-500",
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <Server className="h-5 w-5 text-emerald-500" />
        <h3 className="text-lg font-semibold">Device Summary</h3>
      </div>

      <div className="space-y-3">
        {deviceTypes.map((device, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`h-2 w-2 rounded-full ${statusColors[device.status as keyof typeof statusColors]}`} />
              <span className="font-medium text-sm">{device.type}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{device.count}</span>
              <span className="text-xs text-muted-foreground">devices</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-6 border-t border-border grid grid-cols-2 gap-2">
        <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors text-sm">
          Add Device
        </button>
        <button className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors text-sm">
          View All
        </button>
      </div>
    </div>
  );
}
