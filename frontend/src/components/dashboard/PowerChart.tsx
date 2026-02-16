"use client";

import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { time: "00:00", value: 320 },
  { time: "04:00", value: 450 },
  { time: "08:00", value: 410 },
  { time: "12:00", value: 580 },
  { time: "16:00", value: 490 },
  { time: "20:00", value: 380 },
  { time: "23:59", value: 350 },
];

export function PowerChart() {
  return (
    <div className="col-span-4 rounded-xl border bg-card text-card-foreground shadow glass">
      <div className="p-6">
        <h3 className="font-semibold leading-none tracking-tight">Real-time Power Usage</h3>
        <p className="text-sm text-muted-foreground">Overview of power consumption across all devices.</p>
        <div className="h-[300px] mt-4 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <XAxis 
                        dataKey="time" 
                        stroke="#888888" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                    />
                    <YAxis
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}kW`}
                    />
                    <Tooltip 
                        contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", color: "#fafafa" }}
                        itemStyle={{ color: "#10b981" }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#10b981" 
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
