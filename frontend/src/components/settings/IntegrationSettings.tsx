"use client";

import { Plug, Database, Cloud, Webhook } from "lucide-react";

export function IntegrationSettings() {
  const integrations = [
    {
      name: "AWS IoT Core",
      description: "Connect to AWS IoT services",
      icon: Cloud,
      status: "connected",
      color: "amber",
    },
    {
      name: "TimescaleDB",
      description: "Time-series data storage",
      icon: Database,
      status: "connected",
      color: "blue",
    },
    {
      name: "Webhooks",
      description: "Event-driven integrations",
      icon: Webhook,
      status: "inactive",
      color: "violet",
    },
    {
      name: "MQTT Broker",
      description: "Real-time device messaging",
      icon: Plug,
      status: "connected",
      color: "emerald",
    },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Integrations</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Connect third-party services and platforms
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {integrations.map((integration) => {
          const Icon = integration.icon;
          return (
            <div
              key={integration.name}
              className="p-4 rounded-lg border border-border hover:border-emerald-500/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className={`rounded-lg p-2 bg-${integration.color}-500/10 text-${integration.color}-500`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium">{integration.name}</p>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        integration.status === "connected"
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {integration.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {integration.description}
                  </p>
                  <button
                    className={`px-3 py-1.5 rounded-lg font-medium text-sm transition-colors ${
                      integration.status === "connected"
                        ? "bg-muted hover:bg-muted/80"
                        : "bg-emerald-500 hover:bg-emerald-600 text-white"
                    }`}
                  >
                    {integration.status === "connected" ? "Configure" : "Connect"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Integration */}
      <div className="mt-6 pt-6 border-t border-border">
        <button className="w-full p-4 rounded-lg border-2 border-dashed border-border hover:border-emerald-500 hover:bg-emerald-500/5 transition-colors flex items-center justify-center gap-2 text-muted-foreground hover:text-emerald-500 font-medium">
          <Plug className="h-5 w-5" />
          Add New Integration
        </button>
      </div>
    </div>
  );
}
