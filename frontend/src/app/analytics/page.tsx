import DashboardLayout from "../dashboard-layout";
import { EnergyTrends } from "@/components/analytics/EnergyTrends";
import { UsageComparison } from "@/components/analytics/UsageComparison";
import { PredictiveInsights } from "@/components/analytics/PredictiveInsights";
import { CostAnalysis } from "@/components/analytics/CostAnalysis";

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
            <p className="text-muted-foreground mt-1">
              Deep insights into energy consumption and patterns
            </p>
          </div>
          <div className="flex gap-2">
            <select className="px-4 py-2 rounded-lg border border-border bg-card text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Last year</option>
            </select>
            <button className="px-4 py-2 bg-card hover:bg-muted border border-border rounded-lg font-medium transition-colors flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export
            </button>
          </div>
        </div>

        <PredictiveInsights />
        <EnergyTrends />
        
        <div className="grid gap-6 md:grid-cols-2">
          <UsageComparison />
          <CostAnalysis />
        </div>
      </div>
    </DashboardLayout>
  );
}
