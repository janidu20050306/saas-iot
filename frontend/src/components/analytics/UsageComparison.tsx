"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { month: "Jan", thisYear: 145, lastYear: 162 },
  { month: "Feb", thisYear: 138, lastYear: 158 },
  { month: "Mar", thisYear: 152, lastYear: 175 },
  { month: "Apr", thisYear: 148, lastYear: 168 },
  { month: "May", thisYear: 155, lastYear: 182 },
  { month: "Jun", thisYear: 142, lastYear: 171 },
];

export function UsageComparison() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Year-over-Year Comparison</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Energy usage comparison (MWh)
        </p>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="month" 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
            />
            <Bar 
              dataKey="lastYear" 
              fill="rgb(161, 161, 170)" 
              name="Last Year"
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="thisYear" 
              fill="rgb(16, 185, 129)" 
              name="This Year"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary */}
      <div className="mt-6 flex items-center justify-between rounded-lg bg-emerald-500/10 p-4">
        <div>
          <p className="text-sm text-muted-foreground">Total Reduction</p>
          <p className="text-xl font-bold text-emerald-500">-12.8%</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Savings</p>
          <p className="text-xl font-bold">$18,450</p>
        </div>
      </div>
    </div>
  );
}
