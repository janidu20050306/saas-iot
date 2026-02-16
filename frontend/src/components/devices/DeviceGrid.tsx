"use client";

import { Server, Zap, Activity, MapPin, MoreVertical, AlertCircle, CheckCircle2 } from "lucide-react";

interface Device {
  id: string;
  name: string;
  type: string;
  location: string;
  status: "online" | "offline" | "warning";
  power: number;
  temperature: number;
  lastSeen: string;
  alerts: number;
}

const devices: Device[] = [
  {
    id: "DEV-001",
    name: "HVAC Unit - Building A",
    type: "HVAC",
    location: "Floor 1, Zone A",
    status: "online",
    power: 12.4,
    temperature: 22.5,
    lastSeen: "1 min ago",
    alerts: 0,
  },
  {
    id: "DEV-002",
    name: "Lighting System - Office",
    type: "Lighting",
    location: "Floor 2, Zone B",
    status: "online",
    power: 3.2,
    temperature: 21.0,
    lastSeen: "2 min ago",
    alerts: 0,
  },
  {
    id: "DEV-003",
    name: "Server Room Cooling",
    type: "HVAC",
    location: "Basement, Server Room",
    status: "warning",
    power: 18.7,
    temperature: 28.3,
    lastSeen: "1 min ago",
    alerts: 2,
  },
  {
    id: "DEV-004",
    name: "Manufacturing Line 1",
    type: "Industrial",
    location: "Factory Floor",
    status: "online",
    power: 45.2,
    temperature: 35.1,
    lastSeen: "30 sec ago",
    alerts: 0,
  },
  {
    id: "DEV-005",
    name: "Elevator System",
    type: "Transport",
    location: "Building Core",
    status: "offline",
    power: 0,
    temperature: 0,
    lastSeen: "15 min ago",
    alerts: 1,
  },
  {
    id: "DEV-006",
    name: "Water Pump Station",
    type: "Utilities",
    location: "Basement",
    status: "online",
    power: 8.9,
    temperature: 24.0,
    lastSeen: "1 min ago",
    alerts: 0,
  },
  {
    id: "DEV-007",
    name: "Solar Panel Array",
    type: "Energy",
    location: "Rooftop",
    status: "online",
    power: 32.1,
    temperature: 38.5,
    lastSeen: "1 min ago",
    alerts: 0,
  },
  {
    id: "DEV-008",
    name: "Ventilation System",
    type: "HVAC",
    location: "Floor 3",
    status: "online",
    power: 6.5,
    temperature: 23.0,
    lastSeen: "2 min ago",
    alerts: 0,
  },
];

const statusConfig = {
  online: {
    label: "Online",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    icon: CheckCircle2,
  },
  offline: {
    label: "Offline",
    color: "text-red-500",
    bg: "bg-red-500/10",
    icon: AlertCircle,
  },
  warning: {
    label: "Warning",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    icon: AlertCircle,
  },
};

interface DeviceGridProps {
  onDeviceClick?: (device: Device) => void;
}

export function DeviceGrid({ onDeviceClick }: DeviceGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {devices.map((device) => {
        const StatusIcon = statusConfig[device.status].icon;
        return (
          <div
            key={device.id}
            onClick={() => onDeviceClick?.(device)}
            className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-lg hover:border-emerald-500/30 cursor-pointer"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`rounded-lg p-2 ${statusConfig[device.status].bg}`}>
                  <Server className={`h-5 w-5 ${statusConfig[device.status].color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm truncate">{device.name}</h3>
                  <p className="text-xs text-muted-foreground">{device.id}</p>
                </div>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  // TODO: Show context menu
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-muted rounded"
              >
                <MoreVertical className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>

            {/* Status Badge */}
            <div className="flex items-center gap-2 mb-4">
              <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium ${statusConfig[device.status].bg} ${statusConfig[device.status].color}`}>
                <StatusIcon className="h-3 w-3" />
                {statusConfig[device.status].label}
              </div>
              {device.alerts > 0 && (
                <div className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500">
                  <AlertCircle className="h-3 w-3" />
                  {device.alerts}
                </div>
              )}
            </div>

            {/* Metrics */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Zap className="h-4 w-4" />
                  <span>Power</span>
                </div>
                <span className="text-sm font-semibold">{device.power} kW</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Activity className="h-4 w-4" />
                  <span>Temp</span>
                </div>
                <span className="text-sm font-semibold">{device.temperature}°C</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Location</span>
                </div>
                <span className="text-xs font-medium truncate max-w-[140px]" title={device.location}>
                  {device.location}
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground">
                Last seen: <span className="font-medium text-foreground">{device.lastSeen}</span>
              </p>
            </div>

            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        );
      })}
    </div>
  );
}

