"use client";

import { useState } from "react";
import { MapPin, Info, ArrowUpRight, Signal, SignalLow, SignalZero } from "lucide-react";

interface FleetLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: "online" | "warning" | "offline";
  devices: number;
  energy: string;
}

const mockLocations: FleetLocation[] = [
  { id: "loc-1", name: "NYC Headquarters", lat: 40.7128, lng: -74.0060, status: "online", devices: 42, energy: "1.2 MWh" },
  { id: "loc-2", name: "Chicago Data Center", lat: 41.8781, lng: -87.6298, status: "warning", devices: 28, energy: "840 kWh" },
  { id: "loc-3", name: "SF Innovation Lab", lat: 37.7749, lng: -122.4194, status: "online", devices: 15, energy: "320 kWh" },
  { id: "loc-4", name: "London Office", lat: 51.5074, lng: -0.1278, status: "offline", devices: 8, energy: "0 kWh" },
  { id: "loc-5", name: "Tokyo Hub", lat: 35.6762, lng: 139.6503, status: "online", devices: 33, energy: "910 kWh" },
];

export function FleetMap() {
  const [selectedLocation, setSelectedLocation] = useState<FleetLocation | null>(mockLocations[0]);

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden h-[500px] flex flex-col md:flex-row">
      {/* Map Content (Abstract Mock) */}
      <div className="flex-1 bg-muted/30 relative overflow-hidden group">
        {/* Abstract Map Grid */}
        <div className="absolute inset-0 opacity-10" 
             style={{ 
               backgroundImage: 'radial-gradient(circle, #10b981 1px, transparent 1px)', 
               backgroundSize: '30px 30px' 
             }} 
        />
        
        {/* Abstract Continent Shapes */}
        <svg className="absolute inset-0 w-full h-full text-emerald-500/5 fill-current" viewBox="0 0 800 400">
          <path d="M150,100 Q200,50 300,80 T450,120 T600,100 T700,200 T600,300 T400,350 T200,300 T150,100 Z" />
        </svg>

        {/* Location Markers */}
        {mockLocations.map((loc) => (
          <button
            key={loc.id}
            onClick={() => setSelectedLocation(loc)}
            className={`absolute transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 group-hover:scale-110 ${
              selectedLocation?.id === loc.id ? "z-20 scale-125" : "z-10"
            }`}
            style={{ 
              left: `${((loc.lng + 180) / 360) * 100}%`, 
              top: `${((90 - loc.lat) / 180) * 100}%` 
            }}
          >
            <div className={`relative flex items-center justify-center`}>
              {/* Outer Glow */}
              <div className={`absolute inset-0 rounded-full animate-ping opacity-20 ${
                loc.status === 'online' ? 'bg-emerald-500' : 
                loc.status === 'warning' ? 'bg-amber-500' : 'bg-red-500'
              }`} />
              
              {/* Marker Pin */}
              <div className={`h-6 w-6 rounded-full border-2 border-white shadow-xl flex items-center justify-center ${
                loc.status === 'online' ? 'bg-emerald-500' : 
                loc.status === 'warning' ? 'bg-amber-500' : 'bg-red-500'
              }`}>
                <MapPin className="h-3.5 w-3.5 text-white" />
              </div>

              {/* Tooltip on Hover */}
              <div className={`absolute bottom-full mb-2 whitespace-nowrap px-2 py-1 bg-background border border-border rounded text-[10px] font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}>
                {loc.name}
              </div>
            </div>
          </button>
        ))}

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-md border border-border p-3 rounded-xl space-y-2 shadow-xl">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Operational</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Warning</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Critical</span>
          </div>
        </div>
      </div>

      {/* Details Sidebar */}
      <div className="w-full md:w-80 border-l border-border bg-card p-6 flex flex-col gap-6">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Signal className="h-5 w-5 text-emerald-500" />
            Global Fleet
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Cross-regional monitoring</p>
        </div>

        {selectedLocation ? (
          <div className="space-y-6 animate-in slide-in-from-right-2 duration-300">
            <div className="p-4 rounded-2xl bg-muted/40 border border-border">
              <h4 className="font-bold text-lg mb-1">{selectedLocation.name}</h4>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {selectedLocation.lat.toFixed(4)}, {selectedLocation.lng.toFixed(4)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl border border-border bg-background">
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Devices</p>
                <p className="text-xl font-black">{selectedLocation.devices}</p>
              </div>
              <div className="p-3 rounded-xl border border-border bg-background">
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Energy</p>
                <p className="text-xl font-black text-emerald-500">{selectedLocation.energy}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl border border-border bg-muted/20">
                <div className="flex items-center gap-2">
                  <Signal className="h-4 w-4 text-emerald-500" />
                  <span className="text-sm font-medium">Connectivity</span>
                </div>
                <span className="text-xs font-bold text-emerald-500">99.9%</span>
              </div>
              
              <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Regional Health</span>
                  <span className="font-bold">Excellent</span>
                </div>
                <div className="h-1.5 bg-background rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: '92%' }} />
                </div>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-all text-sm shadow-lg shadow-emerald-500/30">
              Manage Site
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
            <Info className="h-12 w-12 mb-2" />
            <p className="text-sm font-medium">Select a location to view regional data</p>
          </div>
        )}

        <div className="mt-auto pt-6 border-t border-border">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase text-muted-foreground mb-3">
            <span>Recent Sites</span>
            <span>Status</span>
          </div>
          <div className="space-y-2">
            {mockLocations.slice(0, 3).map(loc => (
              <button 
                key={loc.id}
                onClick={() => setSelectedLocation(loc)}
                className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors ${selectedLocation?.id === loc.id ? 'bg-muted' : 'hover:bg-muted/50'}`}
              >
                <span className="text-xs font-medium">{loc.name}</span>
                <div className={`w-1.5 h-1.5 rounded-full ${loc.status === 'online' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
