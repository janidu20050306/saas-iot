"use client";

import { useState } from "react";
import { 
  BrainCircuit, 
  TrendingUp, 
  AlertTriangle, 
  Zap, 
  Calendar,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Info
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const forecastData = [
  { time: 'Mon', actual: 420, predicted: 420 },
  { time: 'Tue', actual: 380, predicted: 390 },
  { time: 'Wed', actual: 510, predicted: 500 },
  { time: 'Thu', actual: 440, predicted: 450 },
  { time: 'Fri', actual: null, predicted: 480 },
  { time: 'Sat', actual: null, predicted: 350 },
  { time: 'Sun', actual: null, predicted: 310 },
];

export function PredictiveInsights() {
  const [activeInsight, setActiveInsight] = useState(0);

  const insights = [
    {
      title: "Potential Compressor Failure",
      device: "HVAC Unit - Building A",
      confidence: 89,
      urgency: "high",
      description: "Our AI detected a vibration pattern consistent with early-stage bearing wear. Maintenance recommended within 14 days.",
      saving: "$1,200 estimated",
      icon: <BrainCircuit className="h-5 w-5 text-red-500" />
    },
    {
      title: "Optimized Usage Window",
      device: "Main Grid - San Jose",
      confidence: 95,
      urgency: "medium",
      description: "Shifting water heating cycles to 2:00 AM - 5:00 AM could reduce monthly costs by 12% due to off-peak pricing.",
      saving: "$450/month",
      icon: <Sparkles className="h-5 w-5 text-amber-500" />
    }
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Forecast Chart */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-500" />
            <h3 className="font-bold">7-Day Energy Forecast</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-emerald-500/30 border border-emerald-500" /> Actual
            </span>
            <span className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-blue-500/30 border border-blue-500 border-dashed" /> AI Predicted
            </span>
          </div>
        </div>

        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '12px',
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="actual" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorActual)" 
                animationDuration={2000}
              />
              <Area 
                type="monotone" 
                dataKey="predicted" 
                stroke="#3b82f6" 
                strokeWidth={3}
                strokeDasharray="5 5"
                fillOpacity={1} 
                fill="url(#colorPred)" 
                animationDuration={2500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights Panel */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-violet-500" />
            AI Predictive Insights
          </h3>
          <span className="text-[10px] bg-violet-500/10 text-violet-600 px-2 py-0.5 rounded-full font-bold uppercase">Beta</span>
        </div>

        {insights.map((insight, idx) => (
          <div 
            key={idx}
            className={`group p-5 rounded-2xl border-2 transition-all cursor-pointer ${
              activeInsight === idx ? "border-violet-500 bg-violet-500/[0.03] shadow-lg shadow-violet-500/5" : "border-border hover:border-violet-300 bg-card"
            }`}
            onClick={() => setActiveInsight(idx)}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${activeInsight === idx ? "bg-violet-500 text-white" : "bg-muted text-muted-foreground"}`}>
                {insight.icon}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm group-hover:text-violet-600 transition-colors">{insight.title}</h4>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${
                    insight.urgency === 'high' ? 'text-red-500' : 'text-amber-500'
                  }`}>
                    {insight.urgency} Priority
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {insight.description}
                </p>
                
                <div className="pt-3 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground">
                      <ShieldCheck className="h-3 w-3 text-emerald-500" />
                      {insight.confidence}% confidence
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      <Zap className="h-3 w-3" />
                      {insight.saving}
                    </div>
                  </div>
                  <ChevronRight className={`h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform`} />
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-border text-xs font-medium text-muted-foreground hover:border-violet-500 hover:text-violet-500 transition-all">
          <BrainCircuit className="h-4 w-4" />
          Train custom ML model
        </button>
      </div>
    </div>
  );
}
