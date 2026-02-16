import { AlertTriangle, Thermometer } from "lucide-react";

export function RecentAlerts() {
  return (
    <div className="col-span-3 rounded-xl border bg-card text-card-foreground shadow glass">
      <div className="p-6">
        <h3 className="font-semibold leading-none tracking-tight">Recent Alerts</h3>
        <p className="text-sm text-muted-foreground">Latest system anomalies and warnings.</p>
        <div className="mt-4 space-y-4">
          <div className="flex items-center">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <div className="ml-2 space-y-1">
              <p className="text-sm font-medium leading-none">Voltage Spike Detected</p>
              <p className="text-xs text-muted-foreground">Device #421 - Industrial Pump A</p>
            </div>
            <div className="ml-auto font-medium text-xs text-muted-foreground">2m ago</div>
            <AlertTriangle className="ml-2 h-4 w-4 text-red-500" />
          </div>
          <div className="flex items-center">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <div className="ml-2 space-y-1">
              <p className="text-sm font-medium leading-none">High Temperature</p>
              <p className="text-xs text-muted-foreground">Device #103 - Server Rack B</p>
            </div>
            <div className="ml-auto font-medium text-xs text-muted-foreground">15m ago</div>
            <Thermometer className="ml-2 h-4 w-4 text-amber-500" />
          </div>
           <div className="flex items-center">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <div className="ml-2 space-y-1">
              <p className="text-sm font-medium leading-none">Routine Maintenance</p>
              <p className="text-xs text-muted-foreground">Device #007 - Cooling Unit</p>
            </div>
            <div className="ml-auto font-medium text-xs text-muted-foreground">1h ago</div>
          </div>
        </div>
      </div>
    </div>
  );
}
