"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { DollarSign, TrendingDown } from "lucide-react";

const data = [
  { name: "HVAC Systems", value: 4200, percentage: 42 },
  { name: "Manufacturing", value: 3100, percentage: 31 },
  { name: "Lighting", value: 1500, percentage: 15 },
  { name: "Server & IT", value: 800, percentage: 8 },
  { name: "Other", value: 400, percentage: 4 },
];

const COLORS = [
  "rgb(16, 185, 129)",   // Emerald
  "rgb(59, 130, 246)",   // Blue
  "rgb(245, 158, 11)",   // Amber
  "rgb(239, 68, 68)",    // Red
  "rgb(139, 92, 246)",   // Violet
];

export function CostAnalysis() {
  const totalCost = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Cost Breakdown</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Monthly energy costs by category
        </p>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label={(entry: any) => `${entry.percentage}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value: any) => `$${Number(value).toLocaleString()}`}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-6 space-y-2">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div 
                className="h-3 w-3 rounded-full" 
                style={{ backgroundColor: COLORS[index] }}
              />
              <span className="text-muted-foreground">{item.name}</span>
            </div>
            <span className="font-semibold">${item.value.toLocaleString()}</span>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-6 flex items-center justify-between rounded-lg bg-muted p-4">
        <div className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-muted-foreground" />
          <span className="font-medium">Total Monthly Cost</span>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold">${totalCost.toLocaleString()}</p>
          <p className="text-xs text-emerald-500 flex items-center gap-1">
            <TrendingDown className="h-3 w-3" />
            8.2% vs last month
          </p>
        </div>
      </div>
    </div>
  );
}
