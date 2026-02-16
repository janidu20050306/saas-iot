import DashboardLayout from "./dashboard-layout";
import { StatCards } from "@/components/dashboard/StatCards";
import { PowerChart } from "@/components/dashboard/PowerChart";
import { RecentAlerts } from "@/components/dashboard/RecentAlerts";
import { EnergyOverview } from "@/components/dashboard/EnergyOverview";
import { DeviceSummary } from "@/components/dashboard/DeviceSummary";
import { FleetMap } from "@/components/dashboard/FleetMap";

export default function Home() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>
            <p className="text-muted-foreground mt-1">
              Fleet monitoring and real-time energy insights
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select className="px-4 py-2 rounded-lg border border-border bg-card text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500">
              <option>Real-time</option>
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
        </div>

        {/* Global Overview Section */}
        <div className="grid gap-6">
          <FleetMap />
        </div>

        {/* Key Metrics */}
        <StatCards />

        {/* Analytics Section */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <div className="lg:col-span-4">
            <PowerChart />
          </div>
          <div className="lg:col-span-3">
            <RecentAlerts />
          </div>
        </div>

        {/* Bottom Metrics */}
        <div className="grid gap-6 md:grid-cols-2">
          <EnergyOverview />
          <DeviceSummary />
        </div>
      </div>
    </DashboardLayout>
  );
}
