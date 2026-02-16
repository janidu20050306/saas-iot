"use client";

import { AlertTriangle, TrendingUp, Users, Server, Zap } from "lucide-react";
import { SUBSCRIPTION_PLANS, checkLimit, SubscriptionTier } from "@/lib/subscriptions";

interface UsageLimitsProps {
  currentTier: SubscriptionTier;
  usage: {
    devices: number;
    users: number;
    apiCalls: number;
    alerts: number;
  };
  onUpgrade?: () => void;
}

export function UsageLimits({ currentTier, usage, onUpgrade }: UsageLimitsProps) {
  const plan = SUBSCRIPTION_PLANS[currentTier];

  const limits = [
    {
      name: "Devices",
      icon: Server,
      current: usage.devices,
      limit: plan.limits.maxDevices,
      type: "devices" as const,
    },
    {
      name: "Team Members",
      icon: Users,
      current: usage.users,
      limit: plan.limits.maxUsers,
      type: "users" as const,
    },
    {
      name: "API Calls (Today)",
      icon: Zap,
      current: usage.apiCalls,
      limit: plan.limits.apiCallsPerDay,
      type: "apiCalls" as const,
    },
    {
      name: "Alerts (This Month)",
      icon: TrendingUp,
      current: usage.alerts,
      limit: plan.limits.alertsPerMonth,
      type: "alerts" as const,
    },
  ];

  const getPercentage = (current: number, limit: number) => {
    if (limit === -1) return 0; // Unlimited
    return Math.min((current / limit) * 100, 100);
  };

  const getStatusColor = (percentage: number) => {
    if (percentage >= 90) return "bg-red-500";
    if (percentage >= 75) return "bg-amber-500";
    return "bg-emerald-500";
  };

  const getTextColor = (percentage: number) => {
    if (percentage >= 90) return "text-red-500";
    if (percentage >= 75) return "text-amber-500";
    return "text-emerald-500";
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">Usage & Limits</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Current plan: <span className="font-medium text-foreground">{plan.name}</span>
          </p>
        </div>
        {onUpgrade && (
          <button
            onClick={onUpgrade}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors text-sm"
          >
            Upgrade Plan
          </button>
        )}
      </div>

      <div className="space-y-4">
        {limits.map((item) => {
          const Icon = item.icon;
          const percentage = getPercentage(item.current, item.limit);
          const isUnlimited = item.limit === -1;
          const isNearLimit = percentage >= 75;

          return (
            <div key={item.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{item.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {isNearLimit && !isUnlimited && (
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                  )}
                  <span className={`text-sm font-semibold ${getTextColor(percentage)}`}>
                    {item.current} / {isUnlimited ? "∞" : item.limit.toLocaleString()}
                  </span>
                </div>
              </div>

              {!isUnlimited && (
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${getStatusColor(percentage)}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              )}

              {isNearLimit && !isUnlimited && (
                <p className="text-xs text-amber-500">
                  You're approaching your {item.name.toLowerCase()} limit
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Upgrade Suggestion */}
      {limits.some((item) => getPercentage(item.current, item.limit) >= 75) && (
        <div className="mt-6 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-500">
                You're approaching your plan limits
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Consider upgrading to avoid service interruptions
              </p>
            </div>
            {onUpgrade && (
              <button
                onClick={onUpgrade}
                className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition-colors text-xs"
              >
                Upgrade
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
