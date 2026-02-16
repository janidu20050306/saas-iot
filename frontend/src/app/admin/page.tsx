"use client";

import DashboardLayout from "../dashboard-layout";
import { RevenueAnalytics } from "@/components/analytics/RevenueAnalytics";
import { TeamManagement } from "@/components/settings/TeamManagement";
import { NotificationCenter } from "@/components/settings/NotificationCenter";
import { SystemHealth } from "@/components/dashboard/SystemHealth";

export default function AdminPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
          <p className="text-muted-foreground mt-1">
            Manage your organization, team, and business metrics
          </p>
        </div>

        {/* System Health */}
        <SystemHealth />

        {/* Revenue Analytics */}
        <RevenueAnalytics />

        {/* Team Management */}
        <TeamManagement />

        {/* Notification Center */}
        <NotificationCenter />
      </div>
    </DashboardLayout>
  );
}
