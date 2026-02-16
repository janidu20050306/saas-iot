"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

export function DeviceFilters() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Devices", count: 248 },
    { id: "active", label: "Active", count: 234 },
    { id: "alerts", label: "With Alerts", count: 23 },
    { id: "offline", label: "Offline", count: 14 },
  ];

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search devices by name, location, or ID..."
          className="w-full rounded-lg border border-border bg-card pl-10 pr-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
        />
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2">
        <div className="flex rounded-lg border border-border bg-card p-1">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                activeFilter === filter.id
                  ? "bg-emerald-500 text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {filter.label}
              <span
                className={`ml-2 text-xs ${
                  activeFilter === filter.id ? "text-emerald-100" : "text-muted-foreground"
                }`}
              >
                {filter.count}
              </span>
            </button>
          ))}
        </div>

        <button className="rounded-lg border border-border bg-card p-2.5 hover:bg-muted transition-colors">
          <SlidersHorizontal className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
