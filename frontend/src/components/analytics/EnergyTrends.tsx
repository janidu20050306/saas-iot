"use client";

import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { time: "00:00", power: 65, predicted: 68, baseline: 70 },
  { time: "02:00", power: 58, predicted: 60, baseline: 65 },
  { time: "04:00", power: 52, predicted: 54, baseline: 60 },
  { time: "06:00", power: 68, predicted: 70, baseline: 75 },
  { time: "08:00", power: 92, predicted: 95, baseline: 95 },
  { time: "10:00", power: 105, predicted: 108, baseline: 110 },
  { time: "12:00", power: 118, predicted: 120, baseline: 115 },
  { time: "14:00", power: 125, predicted: 128, baseline: 120 },
  { time: "16:00", power: 115, predicted: 118, baseline: 115 },
  { time: "18:00", power: 98, predicted: 100, baseline: 105 },
  { time: "20:00", power: 85, predicted: 88, baseline: 95 },
  { time: "22:00", power: 72, predicted: 75, baseline: 80 },
];

export function EnergyTrends() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Energy Consumption Trends</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time vs predicted vs baseline consumption (kW)
        </p>
      </div>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(16, 185, 129)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="rgb(16, 185, 129)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(59, 130, 246)" stopOpacity={0.2} />
                <stop offset="95%" stopColor="rgb(59, 130, 246)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="time" 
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
            <Area
              type="monotone"
              dataKey="baseline"
              stroke="rgb(161, 161, 170)"
              strokeWidth={1}
              strokeDasharray="5 5"
              fill="transparent"
              name="Baseline"
            />
            <Area
              type="monotone"
              dataKey="predicted"
              stroke="rgb(59, 130, 246)"
              strokeWidth={2}
              fill="url(#colorPredicted)"
              name="ML Predicted"
            />
            <Area
              type="monotone"
              dataKey="power"
              stroke="rgb(16, 185, 129)"
              strokeWidth={3}
              fill="url(#colorPower)"
              name="Actual Power"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Indicators */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="rounded-lg bg-emerald-500/10 p-4 text-center">
          <p className="text-sm text-muted-foreground">Avg. Efficiency</p>
          <p className="text-2xl font-bold text-emerald-500">94.2%</p>
        </div>
        <div className="rounded-lg bg-blue-500/10 p-4 text-center">
          <p className="text-sm text-muted-foreground">Prediction Accuracy</p>
          <p className="text-2xl font-bold text-blue-500">97.8%</p>
        </div>
        <div className="rounded-lg bg-amber-500/10 p-4 text-center">
          <p className="text-sm text-muted-foreground">Cost Savings</p>
          <p className="text-2xl font-bold text-amber-500">$3.2K</p>
        </div>
      </div>
    </div>
  );
}
