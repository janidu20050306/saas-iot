"use client";

import { useState } from "react";
import { 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Filter, 
  Search, 
  MoreHorizontal, 
  ChevronRight,
  ShieldAlert,
  Zap,
  Activity
} from "lucide-react";

export type AlertStatus = "active" | "resolved" | "acknowledged";
export type AlertSeverity = "critical" | "warning" | "info";

export interface AlertEvent {
  id: string;
  deviceId: string;
  deviceName: string;
  title: string;
  message: string;
  timestamp: string;
  status: AlertStatus;
  severity: AlertSeverity;
}

const mockAlerts: AlertEvent[] = [
  {
    id: "alt-1",
    deviceId: "dev_123",
    deviceName: "HVAC Unit - Building A",
    title: "Critical Overheat",
    message: "Core temperature reached 92°C, exceeding safety limit of 85°C.",
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    status: "active",
    severity: "critical",
  },
  {
    id: "alt-2",
    deviceId: "dev_456",
    deviceName: "Solar Array 04",
    title: "Efficiency Drop",
    message: "Output efficiency fell below 65% for 30 minutes. Maintenance recommended.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    status: "active",
    severity: "warning",
  },
  {
    id: "alt-3",
    deviceId: "dev_789",
    deviceName: "Battery Storage West",
    title: "Firmware Update Available",
    message: "A new security patch (v2.4.2) is available for deployment.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    status: "resolved",
    severity: "info",
  },
  {
    id: "alt-4",
    deviceId: "dev_123",
    deviceName: "HVAC Unit - Building A",
    title: "Connection Unstable",
    message: "Frequent disconnections detected over the last 2 hours.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString(),
    status: "acknowledged",
    severity: "warning",
  },
];

export default function AlertsDashboard() {
  const [filter, setFilter] = useState<{ status: AlertStatus | "all"; severity: AlertSeverity | "all" }>({
    status: "all",
    severity: "all",
  });
  const [search, setSearch] = useState("");

  const filteredAlerts = mockAlerts.filter(alert => {
    const matchesStatus = filter.status === "all" || alert.status === filter.status;
    const matchesSeverity = filter.severity === "all" || alert.severity === filter.severity;
    const matchesSearch = alert.deviceName.toLowerCase().includes(search.toLowerCase()) || 
                         alert.title.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSeverity && matchesSearch;
  });

  const severityColors = {
    critical: "bg-red-500 text-white",
    warning: "bg-amber-500 text-white",
    info: "bg-blue-500 text-white",
  };

  const statusIcons = {
    active: <AlertTriangle className="h-4 w-4 text-red-500" />,
    acknowledged: <ShieldAlert className="h-4 w-4 text-amber-500" />,
    resolved: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-red-600/80 uppercase tracking-wider">Critical Alerts</p>
            <h3 className="text-3xl font-black text-red-600 mt-1">2</h3>
          </div>
          <div className="p-3 rounded-xl bg-red-500 text-white shadow-lg shadow-red-500/30">
            <AlertTriangle className="h-6 w-6" />
          </div>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-amber-600/80 uppercase tracking-wider">Active Warnings</p>
            <h3 className="text-3xl font-black text-amber-600 mt-1">5</h3>
          </div>
          <div className="p-3 rounded-xl bg-amber-500 text-white shadow-lg shadow-amber-500/30">
            <ShieldAlert className="h-6 w-6" />
          </div>
        </div>
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-600/80 uppercase tracking-wider">Resolved Today</p>
            <h3 className="text-3xl font-black text-emerald-600 mt-1">12</h3>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
            <CheckCircle2 className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Main List */}
      <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border bg-muted/20 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search alerts or devices..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-background focus:ring-2 focus:ring-emerald-500/20 outline-none"
              />
            </div>
            
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="flex-1 sm:flex-none relative">
                <select 
                  value={filter.status}
                  onChange={(e) => setFilter({...filter, status: e.target.value as any})}
                  className="w-full pl-8 pr-4 py-2 rounded-xl border border-border bg-background text-sm font-medium appearance-none focus:ring-2 focus:ring-emerald-500/20 outline-none"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="acknowledged">Acknowledged</option>
                  <option value="resolved">Resolved</option>
                </select>
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
              
              <div className="flex-1 sm:flex-none relative">
                <select 
                  value={filter.severity}
                  onChange={(e) => setFilter({...filter, severity: e.target.value as any})}
                  className="w-full pl-8 pr-4 py-2 rounded-xl border border-border bg-background text-sm font-medium appearance-none focus:ring-2 focus:ring-emerald-500/20 outline-none"
                >
                  <option value="all">All Severities</option>
                  <option value="critical">Critical Only</option>
                  <option value="warning">Warnings Only</option>
                  <option value="info">Info Only</option>
                </select>
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        <div className="divide-y divide-border">
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => (
              <div key={alert.id} className="p-4 hover:bg-muted/30 transition-all flex flex-col sm:flex-row gap-4">
                {/* Severity Indicator */}
                <div className="shrink-0 pt-1">
                  <div className={`w-2.5 h-12 rounded-full ${severityColors[alert.severity].split(' ')[0]}`} />
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase tracking-tighter px-1.5 py-0.5 rounded ${severityColors[alert.severity]}`}>
                        {alert.severity}
                      </span>
                      <h4 className="font-bold text-lg">{alert.title}</h4>
                    </div>
                    <span className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(alert.timestamp).toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-emerald-600 font-semibold mb-2">
                    <Activity className="h-3 w-4" />
                    {alert.deviceName}
                    <span className="text-muted-foreground font-mono text-xs ml-1">({alert.deviceId})</span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                    {alert.message}
                  </p>
                </div>

                <div className="shrink-0 flex sm:flex-col items-center justify-between sm:justify-center gap-3">
                  <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-muted/60 text-xs font-bold border border-border">
                    {statusIcons[alert.status]}
                    <span className="uppercase tracking-wider">{alert.status}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg border border-border hover:bg-emerald-500 hover:text-white transition-all text-muted-foreground">
                      <CheckCircle2 className="h-5 w-5" />
                    </button>
                    <button className="p-2 rounded-lg border border-border hover:bg-muted transition-all text-muted-foreground">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                    <button className="p-2 bg-emerald-500 text-white rounded-lg shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-20 text-center">
              <ShieldAlert className="h-16 w-16 text-muted-foreground/20 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground">No alerts found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
