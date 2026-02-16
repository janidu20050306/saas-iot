"use client";

import { 
  Activity, 
  Database, 
  Globe, 
  Cpu, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw,
  HardDrive
} from "lucide-react";

export function SystemHealth() {
  const systems = [
    {
      name: "API Gateway",
      status: "operational",
      latency: "24ms",
      uptime: "99.99%",
      icon: Globe
    },
    {
      name: "TimescaleDB Cluster",
      status: "operational",
      latency: "12ms",
      uptime: "99.95%",
      icon: Database
    },
    {
      name: "ML Processing Engine",
      status: "operational",
      latency: "256ms",
      uptime: "99.90%",
      icon: Cpu
    },
    {
      name: "Edge Connector v2",
      status: "warning",
      latency: "1.2s",
      uptime: "98.50%",
      icon: Activity
    },
    {
      name: "Storage (S3/MinIO)",
      status: "operational",
      latency: "45ms",
      uptime: "100%",
      icon: HardDrive
    }
  ];

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Activity className="h-5 w-5 text-emerald-500" />
            System Health
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Real-time status of core infrastructure</p>
        </div>
        <button className="p-2 rounded-lg border border-border hover:bg-muted transition-all">
          <RefreshCw className="h-5 w-5 text-muted-foreground" />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {systems.map((sys) => {
          const Icon = sys.icon;
          const isWarning = sys.status === 'warning';
          
          return (
            <div key={sys.name} className="p-4 rounded-xl border border-border bg-muted/20 hover:bg-muted/40 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${isWarning ? 'bg-amber-500/10' : 'bg-emerald-500/10'}`}>
                  <Icon className={`h-5 w-5 ${isWarning ? 'text-amber-500' : 'text-emerald-500'}`} />
                </div>
                <div className="flex items-center gap-1.5">
                  {isWarning ? (
                    <AlertCircle className="h-4 w-4 text-amber-500" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  )}
                  <span className={`text-xs font-bold uppercase tracking-wider ${isWarning ? 'text-amber-500' : 'text-emerald-500'}`}>
                    {sys.status}
                  </span>
                </div>
              </div>
              
              <h4 className="font-bold text-sm mb-3">{sys.name}</h4>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <p className="text-[10px] text-muted-foreground font-black uppercase">Latency</p>
                  <p className="text-xs font-mono font-bold">{sys.latency}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-muted-foreground font-black uppercase">Uptime</p>
                  <p className="text-xs font-mono font-bold">{sys.uptime}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Connectivity Map Placeholder / Fleet Stats */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-1">
            <h4 className="font-bold text-sm">Global Fleet Connectivity</h4>
            <p className="text-xs text-muted-foreground">Average connection success rate</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black text-emerald-500">99.2%</p>
            <p className="text-[10px] text-muted-foreground font-bold uppercase">Average</p>
          </div>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500" style={{ width: '99.2%' }} />
        </div>
      </div>
    </div>
  );
}
