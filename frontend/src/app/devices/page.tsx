"use client";

import { useState } from "react";
import DashboardLayout from "../dashboard-layout";
import { DeviceGrid } from "@/components/devices/DeviceGrid";
import { DeviceStats } from "@/components/devices/DeviceStats";
import { DeviceFilters } from "@/components/devices/DeviceFilters";
import { AddDeviceModal } from "@/components/devices/AddDeviceModal";
import { DeviceDetailModal } from "@/components/devices/DeviceDetailModal";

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

export default function DevicesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);

  const handleDeviceClick = (device: Device) => {
    setSelectedDevice(device);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Devices</h2>
            <p className="text-muted-foreground mt-1">
              Manage and monitor your IoT devices
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-emerald-500/20"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Device
          </button>
        </div>

        <DeviceStats />
        <DeviceFilters />
        <DeviceGrid onDeviceClick={handleDeviceClick} />
      </div>

      <AddDeviceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <DeviceDetailModal 
        isOpen={selectedDevice !== null} 
        onClose={() => setSelectedDevice(null)}
        device={selectedDevice}
      />
    </DashboardLayout>
  );
}
