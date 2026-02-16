"use client";

import { useState } from "react";
import { 
  Activity, 
  Settings, 
  AlertTriangle, 
  Zap, 
  RefreshCw, 
  User, 
  Clock,
  ChevronDown,
  Filter,
  Download
} from "lucide-react";

export type LogType = "info" | "success" | "warning" | "error" | "config";

export interface DeviceLog {
  id: string;
  timestamp: string;
  type: LogType;
  action: string;
  message: string;
  user?: string;
  data?: any;
}

interface DeviceActivityLogsProps {
  deviceId: string;
  logs: DeviceLog[];
}

export function DeviceActivityLogs({ deviceId, logs: initialLogs }: DeviceActivityLogsProps) {
  const [filter, setFilter] = useState<LogType | "all">("all");
  const [isExpanded, setIsExpanded] = useState<string | null>(null);

  const filteredLogs = initialLogs.filter(log => filter === "all" || log.type === filter);

  const typeIcons = {
    info: <Activity className="h-4 w-4 text-blue-500" />,
    success: <Zap className="h-4 w-4 text-emerald-500" />,
    warning: <AlertTriangle className="h-4 w-4 text-amber-500" />,
    error: <AlertTriangle className="h-4 w-4 text-red-500" />,
    config: <Settings className="h-4 w-4 text-violet-500" />,
  };

  const typeBg = {
    info: "bg-blue-500/10 border-blue-500/20",
    success: "bg-emerald-500/10 border-emerald-500/20",
    warning: "bg-amber-500/10 border-amber-500/20",
    error: "bg-red-500/10 border-red-500/20",
    config: "bg-violet-500/10 border-violet-500/20",
  };

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-emerald-500" />
          <h3 className="font-semibold">Activity Logs</h3>
          <span className="px-2 py-0.5 rounded-full bg-muted text-xs text-muted-foreground">
            {filteredLogs.length} events
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="pl-8 pr-4 py-1.5 rounded-lg border border-border bg-background text-xs font-medium outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none min-w-[120px]"
            >
              <option value="all">All Events</option>
              <option value="info">Info</option>
              <option value="success">Success</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
              <option value="config">Config</option>
            </select>
            <Filter className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
          
          <button className="p-1.5 rounded-lg border border-border hover:bg-muted transition-colors" title="Export Logs">
            <Download className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Logs List */}
      <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
        {filteredLogs.length > 0 ? (
          filteredLogs.map((log) => (
            <div key={log.id} className="hover:bg-muted/30 transition-colors">
              <div 
                className="p-3 flex items-start gap-3 cursor-pointer"
                onClick={() => setIsExpanded(isExpanded === log.id ? null : log.id)}
              >
                <div className={`p-1.5 rounded-lg border ${typeBg[log.type]} shrink-0`}>
                  {typeIcons[log.type]}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-medium text-sm truncate">{log.action}</span>
                    <span className="text-[10px] text-muted-foreground font-mono shrink-0">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{log.message}</p>
                </div>

                <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform shrink-0 mt-1 ${isExpanded === log.id ? "rotate-180" : ""}`} />
              </div>

              {/* Expanded Details */}
              {isExpanded === log.id && (
                <div className="px-14 pb-4 animate-in slide-in-from-top-2 duration-200">
                  <div className="rounded-lg bg-muted/50 p-3 space-y-2">
                    <div className="flex items-center gap-4 text-[11px]">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                      {log.user && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <User className="h-3 w-3" />
                          <span>{log.user}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed">{log.message}</p>
                    {log.data && (
                      <pre className="text-[10px] bg-background/50 p-2 rounded border border-border overflow-x-auto">
                        {JSON.stringify(log.data, null, 2)}
                      </pre>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="p-8 text-center">
            <Activity className="h-10 w-10 text-muted-foreground/20 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No events found for the selected filter.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-border bg-muted/20 flex items-center justify-between">
        <button className="text-xs text-emerald-500 font-medium hover:underline flex items-center gap-1">
          <RefreshCw className="h-3 w-3" />
          Refresh
        </button>
        <button className="text-xs text-muted-foreground hover:text-foreground">
          View full history
        </button>
      </div>
    </div>
  );
}
