"use client";

import { useState } from "react";
import { Code, Copy, Check, Key, Book, Zap } from "lucide-react";
import { useToast } from "@/components/ToastProvider";

interface APIEndpoint {
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  description: string;
  auth: boolean;
  example: string;
  response: string;
}

const apiEndpoints: APIEndpoint[] = [
  {
    method: "GET",
    path: "/api/devices",
    description: "List all devices",
    auth: true,
    example: `curl -X GET "https://api.energypulse.com/v1/devices" \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
    response: `{
  "devices": [
    {
      "id": "dev_123",
      "name": "HVAC Unit - Building A",
      "type": "HVAC",
      "status": "online",
      "power": 12.4,
      "temperature": 22.5
    }
  ],
  "total": 78
}`,
  },
  {
    method: "POST",
    path: "/api/devices",
    description: "Create a new device",
    auth: true,
    example: `curl -X POST "https://api.energypulse.com/v1/devices" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "New Device",
    "type": "HVAC",
    "location": "Floor 1",
    "ipAddress": "192.168.1.100"
  }'`,
    response: `{
  "id": "dev_456",
  "name": "New Device",
  "type": "HVAC",
  "status": "pending",
  "createdAt": "2026-02-16T12:00:00Z"
}`,
  },
  {
    method: "GET",
    path: "/api/analytics/energy",
    description: "Get energy consumption data",
    auth: true,
    example: `curl -X GET "https://api.energypulse.com/v1/analytics/energy?period=7d" \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
    response: `{
  "period": "7d",
  "data": [
    {
      "timestamp": "2026-02-16T00:00:00Z",
      "consumption": 432.5,
      "cost": 52.3
    }
  ],
  "total": 3027.5
}`,
  },
  {
    method: "POST",
    path: "/api/alerts",
    description: "Create a custom alert",
    auth: true,
    example: `curl -X POST "https://api.energypulse.com/v1/alerts" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "deviceId": "dev_123",
    "condition": "temperature > 30",
    "action": "notify"
  }'`,
    response: `{
  "id": "alert_789",
  "deviceId": "dev_123",
  "status": "active",
  "createdAt": "2026-02-16T12:00:00Z"
}`,
  },
];

export function APIDocs() {
  const { showToast } = useToast();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [selectedEndpoint, setSelectedEndpoint] = useState<number>(0);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    showToast("success", "Copied to clipboard!");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const methodColors = {
    GET: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    POST: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    PUT: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    DELETE: "bg-red-500/10 text-red-500 border-red-500/20",
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">API Documentation</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Integrate EnergyPulse with your applications
          </p>
        </div>
        <a
          href="https://docs.energypulse.com"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <Book className="h-5 w-5" />
          Full Documentation
        </a>
      </div>

      {/* Quick Start */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="h-5 w-5 text-emerald-500" />
          <h4 className="font-semibold">Quick Start</h4>
        </div>
        <div className="space-y-3 text-sm">
          <div>
            <span className="font-medium">Base URL:</span>
            <code className="ml-2 px-2 py-1 bg-muted rounded text-emerald-500">
              https://api.energypulse.com/v1
            </code>
          </div>
          <div>
            <span className="font-medium">Authentication:</span>
            <span className="ml-2 text-muted-foreground">
              Bearer token in Authorization header
            </span>
          </div>
          <div>
            <span className="font-medium">Rate Limit:</span>
            <span className="ml-2 text-muted-foreground">
              10,000 requests/day (Professional plan)
            </span>
          </div>
        </div>
      </div>

      {/* API Endpoints */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Endpoint List */}
        <div className="space-y-2">
          {apiEndpoints.map((endpoint, index) => (
            <button
              key={index}
              onClick={() => setSelectedEndpoint(index)}
              className={`w-full text-left rounded-lg border p-3 transition-all ${
                selectedEndpoint === index
                  ? "border-emerald-500 bg-emerald-500/5"
                  : "border-border hover:border-emerald-500/50"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`px-2 py-0.5 rounded text-xs font-bold border ${
                    methodColors[endpoint.method]
                  }`}
                >
                  {endpoint.method}
                </span>
                {endpoint.auth && <Key className="h-3 w-3 text-muted-foreground" />}
              </div>
              <div className="text-sm font-mono text-muted-foreground">{endpoint.path}</div>
              <div className="text-xs text-muted-foreground mt-1">{endpoint.description}</div>
            </button>
          ))}
        </div>

        {/* Endpoint Details */}
        <div className="md:col-span-2 space-y-4">
          {apiEndpoints[selectedEndpoint] && (
            <>
              {/* Request Example */}
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-semibold flex items-center gap-2">
                    <Code className="h-4 w-4" />
                    Request Example
                  </h5>
                  <button
                    onClick={() => handleCopy(apiEndpoints[selectedEndpoint].example, selectedEndpoint)}
                    className="p-2 hover:bg-muted rounded-lg transition-colors"
                  >
                    {copiedIndex === selectedEndpoint ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <pre className="bg-muted p-3 rounded-lg overflow-x-auto text-xs font-mono">
                  {apiEndpoints[selectedEndpoint].example}
                </pre>
              </div>

              {/* Response Example */}
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-semibold flex items-center gap-2">
                    <Code className="h-4 w-4" />
                    Response Example
                  </h5>
                  <button
                    onClick={() =>
                      handleCopy(apiEndpoints[selectedEndpoint].response, selectedEndpoint + 100)
                    }
                    className="p-2 hover:bg-muted rounded-lg transition-colors"
                  >
                    {copiedIndex === selectedEndpoint + 100 ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <pre className="bg-muted p-3 rounded-lg overflow-x-auto text-xs font-mono">
                  {apiEndpoints[selectedEndpoint].response}
                </pre>
              </div>
            </>
          )}
        </div>
      </div>

      {/* SDK Libraries */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h4 className="font-semibold mb-4">Official SDKs</h4>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border border-border hover:border-emerald-500/50 transition-colors">
            <div className="font-medium mb-2">JavaScript / TypeScript</div>
            <code className="text-xs bg-muted px-2 py-1 rounded">npm install @energypulse/sdk</code>
          </div>
          <div className="p-4 rounded-lg border border-border hover:border-emerald-500/50 transition-colors">
            <div className="font-medium mb-2">Python</div>
            <code className="text-xs bg-muted px-2 py-1 rounded">pip install energypulse</code>
          </div>
          <div className="p-4 rounded-lg border border-border hover:border-emerald-500/50 transition-colors">
            <div className="font-medium mb-2">Go</div>
            <code className="text-xs bg-muted px-2 py-1 rounded">go get energypulse.com/sdk</code>
          </div>
        </div>
      </div>
    </div>
  );
}
