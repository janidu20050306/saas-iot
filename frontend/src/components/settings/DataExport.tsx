"use client";

import { useState } from "react";
import { Download, FileText, Calendar, Filter } from "lucide-react";
import { useToast } from "@/components/ToastProvider";

type ExportFormat = "csv" | "json" | "pdf" | "excel";
type DataType = "devices" | "analytics" | "alerts" | "users";

export function DataExport() {
  const { showToast } = useToast();
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>("csv");
  const [selectedDataType, setSelectedDataType] = useState<DataType>("devices");
  const [dateRange, setDateRange] = useState({
    start: "2026-02-01",
    end: "2026-02-16",
  });
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);

    // Simulate export process
    await new Promise((resolve) => setTimeout(resolve, 2000));

    showToast("success", `${selectedDataType} data exported as ${selectedFormat.toUpperCase()}`);
    setIsExporting(false);
  };

  const formats: { value: ExportFormat; label: string; icon: string }[] = [
    { value: "csv", label: "CSV", icon: "📊" },
    { value: "json", label: "JSON", icon: "{ }" },
    { value: "pdf", label: "PDF", icon: "📄" },
    { value: "excel", label: "Excel", icon: "📗" },
  ];

  const dataTypes: { value: DataType; label: string; description: string }[] = [
    { value: "devices", label: "Devices", description: "All device data and metrics" },
    { value: "analytics", label: "Analytics", description: "Energy consumption and trends" },
    { value: "alerts", label: "Alerts", description: "Alert history and notifications" },
    { value: "users", label: "Users", description: "Team members and activity logs" },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Data Export</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Export your data in various formats
        </p>
      </div>

      <div className="space-y-6">
        {/* Data Type Selection */}
        <div>
          <label className="text-sm font-medium mb-3 block">Select Data Type</label>
          <div className="grid grid-cols-2 gap-3">
            {dataTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setSelectedDataType(type.value)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  selectedDataType === type.value
                    ? "border-emerald-500 bg-emerald-500/5"
                    : "border-border hover:border-emerald-500/50"
                }`}
              >
                <div className="font-medium mb-1">{type.label}</div>
                <div className="text-xs text-muted-foreground">{type.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Format Selection */}
        <div>
          <label className="text-sm font-medium mb-3 block">Export Format</label>
          <div className="grid grid-cols-4 gap-3">
            {formats.map((format) => (
              <button
                key={format.value}
                onClick={() => setSelectedFormat(format.value)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedFormat === format.value
                    ? "border-emerald-500 bg-emerald-500/5"
                    : "border-border hover:border-emerald-500/50"
                }`}
              >
                <div className="text-2xl mb-2">{format.icon}</div>
                <div className="text-sm font-medium">{format.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Date Range */}
        <div>
          <label className="text-sm font-medium mb-3 block flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Date Range
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-muted-foreground mb-2 block">Start Date</label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-2 block">End Date</label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>
        </div>

        {/* Export Button */}
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="w-full px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Exporting...
            </>
          ) : (
            <>
              <Download className="h-5 w-5" />
              Export {selectedDataType.charAt(0).toUpperCase() + selectedDataType.slice(1)}
            </>
          )}
        </button>

        {/* Info */}
        <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
          <div className="flex items-start gap-2 text-sm text-blue-500">
            <FileText className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium mb-1">Export Information</div>
              <div className="text-xs text-muted-foreground">
                Exports are processed in the background and may take a few minutes for large datasets.
                You'll receive an email when your export is ready.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
