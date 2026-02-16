"use client";

import { useState } from "react";
import { Check, X, Zap, TrendingUp, Crown, Rocket } from "lucide-react";
import { SUBSCRIPTION_PLANS, SubscriptionTier } from "@/lib/subscriptions";
import { useToast } from "@/components/ToastProvider";

interface PricingPlansProps {
  currentTier?: SubscriptionTier;
  onSelectPlan?: (tier: SubscriptionTier) => void;
}

export function PricingPlans({ currentTier = "free", onSelectPlan }: PricingPlansProps) {
  const { showToast } = useToast();
  const [billingPeriod, setBillingPeriod] = useState<"month" | "year">("month");

  const tierIcons = {
    free: Zap,
    starter: Rocket,
    professional: TrendingUp,
    enterprise: Crown,
  };

  const tierColors = {
    free: "border-border",
    starter: "border-blue-500/50",
    professional: "border-emerald-500/50 ring-2 ring-emerald-500/20",
    enterprise: "border-violet-500/50",
  };

  const handleSelectPlan = (tier: SubscriptionTier) => {
    if (tier === currentTier) {
      showToast("info", "You are already on this plan");
      return;
    }

    if (onSelectPlan) {
      onSelectPlan(tier);
    } else {
      showToast("success", `Upgrading to ${SUBSCRIPTION_PLANS[tier].name} plan...`);
    }
  };

  const getYearlyPrice = (monthlyPrice: number) => {
    return Math.floor(monthlyPrice * 12 * 0.8); // 20% discount for yearly
  };

  return (
    <div className="space-y-6">
      {/* Billing Toggle */}
      <div className="flex items-center justify-center gap-4">
        <span className={`text-sm font-medium ${billingPeriod === "month" ? "text-foreground" : "text-muted-foreground"}`}>
          Monthly
        </span>
        <button
          onClick={() => setBillingPeriod(billingPeriod === "month" ? "year" : "month")}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            billingPeriod === "year" ? "bg-emerald-500" : "bg-muted"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              billingPeriod === "year" ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
        <span className={`text-sm font-medium ${billingPeriod === "year" ? "text-foreground" : "text-muted-foreground"}`}>
          Yearly
          <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold">
            Save 20%
          </span>
        </span>
      </div>

      {/* Plans Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {(Object.keys(SUBSCRIPTION_PLANS) as SubscriptionTier[]).map((tier) => {
          const plan = SUBSCRIPTION_PLANS[tier];
          const Icon = tierIcons[tier];
          const isCurrentPlan = tier === currentTier;
          const monthlyPrice = plan.price;
          const displayPrice = billingPeriod === "year" ? getYearlyPrice(monthlyPrice) : monthlyPrice;

          return (
            <div
              key={tier}
              className={`relative rounded-xl border-2 ${tierColors[tier]} bg-card p-6 shadow-sm transition-all hover:shadow-lg ${
                plan.popular ? "scale-105" : ""
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-semibold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Current Plan Badge */}
              {isCurrentPlan && (
                <div className="absolute -top-3 right-4">
                  <span className="px-3 py-1 rounded-full bg-blue-500 text-white text-xs font-semibold shadow-lg">
                    Current Plan
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-6 w-6 text-emerald-500" />
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">${displayPrice}</span>
                  <span className="text-muted-foreground">
                    /{billingPeriod === "year" ? "year" : "month"}
                  </span>
                </div>
                {billingPeriod === "year" && monthlyPrice > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    ${monthlyPrice}/month billed annually
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => handleSelectPlan(tier)}
                disabled={isCurrentPlan}
                className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
                  isCurrentPlan
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : plan.popular
                    ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20"
                    : "bg-muted hover:bg-muted/80"
                }`}
              >
                {isCurrentPlan ? "Current Plan" : tier === "free" ? "Get Started" : "Upgrade"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Feature Comparison Link */}
      <div className="text-center">
        <button className="text-sm text-emerald-500 hover:underline">
          Compare all features →
        </button>
      </div>
    </div>
  );
}
