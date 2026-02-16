"use client";

import DashboardLayout from "../dashboard-layout";
import AlertsDashboard from "@/components/alerts/AlertsDashboard";

export default function AlertsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Alert Center</h2>
          <p className="text-muted-foreground mt-1">
            Real-time critical events and system notifications across your fleet
          </p>
        </div>

        <AlertsDashboard />
      </div>
    </DashboardLayout>
  );
}
