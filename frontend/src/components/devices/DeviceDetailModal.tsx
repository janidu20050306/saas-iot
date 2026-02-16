"use client";

import { useState } from "react";
import { X, Zap, Activity, MapPin, Clock, AlertCircle, TrendingUp, Settings, FileText } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { DeviceActivityLogs, DeviceLog } from "./DeviceActivityLogs";

interface DeviceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  device: {
    id: string;
    name: string;
    type: string;
    location: string;
    status: "online" | "offline" | "warning";
    power: number;
    temperature: number;
    lastSeen: string;
    alerts: number;
  } | null;
}

const mockHistoricalData = [
  { time: "00:00", power: 10.2, temp: 22.1 },
  { time: "04:00", power: 9.8, temp: 21.8 },
  { time: "08:00", power: 12.5, temp: 23.2 },
  { time: "12:00", power: 14.1, temp: 24.5 },
  { time: "16:00", power: 13.2, temp: 23.8 },
  { time: "20:00", power: 11.5, temp: 22.9 },
  { time: "23:59", power: 10.8, temp: 22.3 },
];

const mockLogs: DeviceLog[] = [
  {
    id: "l1",
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    type: "info",
    action: "Telemetry Received",
    message: "Power usage stabilized at 10.8kW. All sensors reporting normal ranges.",
  },
  {
    id: "l2",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    type: "config",
    action: "Configuration Updated",
    message: "Threshold for temperature alert increased from 25°C to 28°C.",
    user: "John Doe (Admin)",
    data: { previous: 25, current: 28, unit: "C" }
  },
  {
    id: "l3",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    type: "warning",
    action: "High Load Warning",
    message: "Device load exceeded 90% for 5 consecutive minutes.",
  },
  {
    id: "l4",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    type: "success",
    action: "Firmware Update",
    message: "Firmware successfully updated to v2.4.1-stable.",
    user: "System Auth",
  },
  {
    id: "l5",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    type: "error",
    action: "Connection Lost",
    message: "Device failed to heartbeat for 120 seconds. Automatic reconnect triggered.",
  },
];

export function DeviceDetailModal({ isOpen, onClose, device }: DeviceDetailModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "activity" | "settings">("overview");

  if (!isOpen || !device) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-3xl rounded-xl border border-border bg-card shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-card border-b border-border p-6 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold">{device.name}</h2>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                device.status === 'online' ? 'bg-emerald-500/10 text-emerald-500' :
                device.status === 'warning' ? 'bg-amber-500/10 text-amber-500' : 'bg-red-500/10 text-red-500'
              }`}>
                {device.status}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1 font-mono">{device.id}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-muted transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 border-b border-border bg-muted/20 shrink-0">
          <div className="flex gap-6">
            <button 
              onClick={() => setActiveTab("overview")}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'overview' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
            >
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Overview
              </div>
            </button>
            <button 
              onClick={() => setActiveTab("activity")}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'activity' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
            >
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Activity
              </div>
            </button>
            <button 
              onClick={() => setActiveTab("settings")}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'settings' ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
            >
              <div className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Settings
              </div>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
          {activeTab === "overview" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-muted/40 border border-border/50">
                  <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                    <Zap className="h-4 w-4 text-emerald-500" />
                    <span className="text-xs font-medium uppercase">Power</span>
                  </div>
                  <p className="text-2xl font-bold">{device.power} <span className="text-sm font-normal text-muted-foreground">kW</span></p>
                </div>
                <div className="p-4 rounded-xl bg-muted/40 border border-border/50">
                  <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                    <Activity className="h-4 w-4 text-blue-500" />
                    <span className="text-xs font-medium uppercase">Temp</span>
                  </div>
                  <p className="text-2xl font-bold">{device.temperature}<span className="text-sm font-normal text-muted-foreground">°C</span></p>
                </div>
                <div className="p-4 rounded-xl bg-muted/40 border border-border/50">
                  <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 text-violet-500" />
                    <span className="text-xs font-medium uppercase">Location</span>
                  </div>
                  <p className="text-sm font-semibold truncate" title={device.location}>{device.location}</p>
                </div>
                <div className="p-4 rounded-xl bg-muted/40 border border-border/50">
                  <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                    <Clock className="h-4 w-4 text-amber-500" />
                    <span className="text-xs font-medium uppercase">Last Seen</span>
                  </div>
                  <p className="text-sm font-semibold">{device.lastSeen}</p>
                </div>
              </div>

              {/* Historical Chart */}
              <div className="rounded-xl border border-border p-4 bg-muted/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-sm">24-Hour Power Consumption</h3>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" /> Real-time
                    </span>
                  </div>
                </div>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockHistoricalData}>
                      <XAxis 
                        dataKey="time" 
                        stroke="hsl(var(--muted-foreground))"
                        style={{ fontSize: '10px' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis 
                        stroke="hsl(var(--muted-foreground))"
                        style={{ fontSize: '10px' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="power"
                        stroke="rgb(16, 185, 129)"
                        strokeWidth={2.5}
                        dot={false}
                        animationDuration={1500}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Device Info & Performance */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-border p-4">
                  <h3 className="font-semibold text-sm mb-4">Lifecycle Details</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center py-1 border-b border-border/50">
                      <span className="text-muted-foreground">Firmware Version</span>
                      <span className="font-mono text-xs">v2.4.1-stable</span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-border/50">
                      <span className="text-muted-foreground">Mac Address</span>
                      <span className="font-mono text-xs uppercase">00:1A:2B:3C:4D:5E</span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-border/50">
                      <span className="text-muted-foreground">Installation Date</span>
                      <span className="font-medium text-xs">Nov 12, 2025</span>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <span className="text-muted-foreground">Manufacturer</span>
                      <span className="font-medium text-xs">EnergyPulse Systems</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border p-4">
                  <h3 className="font-semibold text-sm mb-4">Health Overview</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-muted-foreground">Reliability Score</span>
                        <span className="font-bold text-emerald-500">98.2%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: '98.2%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-muted-foreground">Connectivity Stable</span>
                        <span className="font-bold text-blue-500">99.5%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: '99.5%' }} />
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex items-center gap-3">
                      <div className="p-2 rounded-full bg-emerald-500/20">
                        <Activity className="h-4 w-4 text-emerald-500" />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase text-emerald-500 tracking-wider">Device Health</div>
                        <div className="text-xs font-medium">Optimal Performance</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "activity" && (
            <div className="animate-in slide-in-from-right-4 duration-300">
              <DeviceActivityLogs deviceId={device.id} logs={mockLogs} />
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="rounded-xl border border-border p-5 space-y-4">
                <h3 className="font-semibold">Device Configuration</h3>
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Display Name</label>
                    <input 
                      type="text" 
                      defaultValue={device.name}
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Max Temperature Threshold</label>
                      <div className="flex items-center gap-2">
                        <input type="number" defaultValue={28} className="w-full px-3 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-emerald-500/20 outline-none" />
                        <span className="text-sm text-muted-foreground">°C</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Reporting Interval</label>
                      <select className="w-full px-3 py-2 rounded-lg border border-border bg-background focus:ring-2 focus:ring-emerald-500/20 outline-none">
                        <option>30 seconds</option>
                        <option>1 minute</option>
                        <option>5 minutes</option>
                        <option>15 minutes</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
                <h3 className="font-semibold text-red-500 mb-4">Danger Zone</h3>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="font-medium text-sm">Factory Reset</div>
                    <p className="text-xs text-muted-foreground">Permanently delete all data and configuration for this device.</p>
                  </div>
                  <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-xs font-bold transition-colors shadow-lg shadow-red-500/20">
                    Reset Device
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-border bg-muted/10 shrink-0 flex flex-col sm:flex-row gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-all text-sm shadow-lg shadow-emerald-500/30 active:scale-[0.98]">
            {activeTab === 'settings' ? 'Save Changes' : 'Quick Actions'}
          </button>
          <div className="flex gap-2">
            <button className="px-4 py-2.5 bg-muted hover:bg-muted/80 rounded-xl font-medium transition-colors text-sm border border-border">
              Report Issue
            </button>
            <button className="px-4 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl font-bold transition-colors text-sm border border-red-500/20">
              Emergency Shutdown
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
