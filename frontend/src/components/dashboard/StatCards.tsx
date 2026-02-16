import { Activity, Server, Zap, CheckCircle } from "lucide-react";

const stats = [
  {
    name: "Total Devices",
    value: "128",
    change: "+4% from last month",
    icon: Server,
    color: "text-blue-500",
  },
  {
    name: "Active Alerts",
    value: "3",
    change: "2 critical, 1 warning",
    icon: Activity,
    color: "text-red-500",
  },
  {
    name: "Power Consumption",
    value: "432 kW",
    change: "-12% from last month",
    icon: Zap,
    color: "text-emerald-500",
  },
  {
    name: "System Status",
    value: "Healthy",
    change: "All services operational",
    icon: CheckCircle,
    color: "text-green-500",
  },
];

export function StatCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className="rounded-xl border bg-card text-card-foreground shadow p-6 glass flex flex-col justify-between"
        >
          <div className="flex items-center justify-between space-y-0 pb-2">
            <span className="text-sm font-medium text-muted-foreground">{stat.name}</span>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </div>
          <div>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
