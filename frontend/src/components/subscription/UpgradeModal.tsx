"use client";

import { useState } from "react";
import { X, CreditCard, Lock, Check } from "lucide-react";
import { SUBSCRIPTION_PLANS, SubscriptionTier } from "@/lib/subscriptions";
import { useToast } from "@/components/ToastProvider";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetTier: SubscriptionTier;
  currentTier: SubscriptionTier;
}

export function UpgradeModal({ isOpen, onClose, targetTier, currentTier }: UpgradeModalProps) {
  const { showToast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal">("card");

  if (!isOpen) return null;

  const targetPlan = SUBSCRIPTION_PLANS[targetTier];
  const currentPlan = SUBSCRIPTION_PLANS[currentTier];

  const handleUpgrade = async () => {
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    showToast("success", `Successfully upgraded to ${targetPlan.name} plan!`);
    setIsProcessing(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl rounded-xl border border-border bg-card shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Upgrade to {targetPlan.name}</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Unlock more features and increase your limits
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-muted transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Plan Comparison */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Current Plan */}
            <div className="rounded-lg border border-border p-4">
              <div className="text-sm text-muted-foreground mb-2">Current Plan</div>
              <div className="text-xl font-bold mb-4">{currentPlan.name}</div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Devices</span>
                  <span className="font-medium">
                    {currentPlan.limits.maxDevices === -1 ? "Unlimited" : currentPlan.limits.maxDevices}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Users</span>
                  <span className="font-medium">
                    {currentPlan.limits.maxUsers === -1 ? "Unlimited" : currentPlan.limits.maxUsers}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Data Retention</span>
                  <span className="font-medium">{currentPlan.limits.dataRetentionDays} days</span>
                </div>
              </div>
            </div>

            {/* New Plan */}
            <div className="rounded-lg border-2 border-emerald-500 bg-emerald-500/5 p-4">
              <div className="text-sm text-emerald-500 mb-2">New Plan</div>
              <div className="text-xl font-bold mb-4">{targetPlan.name}</div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Devices</span>
                  <span className="font-medium text-emerald-500">
                    {targetPlan.limits.maxDevices === -1 ? "Unlimited" : targetPlan.limits.maxDevices}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Users</span>
                  <span className="font-medium text-emerald-500">
                    {targetPlan.limits.maxUsers === -1 ? "Unlimited" : targetPlan.limits.maxUsers}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Data Retention</span>
                  <span className="font-medium text-emerald-500">{targetPlan.limits.dataRetentionDays} days</span>
                </div>
              </div>
            </div>
          </div>

          {/* What You'll Get */}
          <div className="rounded-lg border border-border p-4">
            <h3 className="font-semibold mb-3">What you'll get:</h3>
            <div className="grid md:grid-cols-2 gap-2">
              {targetPlan.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-4">
            <h3 className="font-semibold">Payment Method</h3>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPaymentMethod("card")}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === "card"
                    ? "border-emerald-500 bg-emerald-500/5"
                    : "border-border hover:border-emerald-500/50"
                }`}
              >
                <CreditCard className="h-6 w-6 mb-2" />
                <div className="text-sm font-medium">Credit Card</div>
              </button>
              <button
                onClick={() => setPaymentMethod("paypal")}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === "paypal"
                    ? "border-emerald-500 bg-emerald-500/5"
                    : "border-border hover:border-emerald-500/50"
                }`}
              >
                <div className="h-6 w-6 mb-2 flex items-center justify-center font-bold text-blue-500">PP</div>
                <div className="text-sm font-medium">PayPal</div>
              </button>
            </div>

            {paymentMethod === "card" && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium mb-2 block">Card Number</label>
                  <input
                    type="text"
                    placeholder="4242 4242 4242 4242"
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">CVC</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Pricing Summary */}
          <div className="rounded-lg border border-border p-4 bg-muted/50">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Plan</span>
              <span className="font-medium">{targetPlan.name}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Billing Period</span>
              <span className="font-medium">Monthly</span>
            </div>
            <div className="border-t border-border my-3"></div>
            <div className="flex justify-between items-center">
              <span className="font-semibold">Total Due Today</span>
              <span className="text-2xl font-bold text-emerald-500">${targetPlan.price}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              You'll be charged ${targetPlan.price} every month. Cancel anytime.
            </p>
          </div>

          {/* Security Note */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Lock className="h-4 w-4" />
            <span>Your payment information is secure and encrypted</span>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              disabled={isProcessing}
              className="flex-1 px-4 py-3 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleUpgrade}
              disabled={isProcessing}
              className="flex-1 px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors shadow-lg shadow-emerald-500/20 disabled:opacity-50"
            >
              {isProcessing ? "Processing..." : `Upgrade to ${targetPlan.name}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
