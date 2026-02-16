"use client";

import { useState } from "react";
import DashboardLayout from "../dashboard-layout";
import { PricingPlans } from "@/components/subscription/PricingPlans";
import { UsageLimits } from "@/components/subscription/UsageLimits";
import { UpgradeModal } from "@/components/subscription/UpgradeModal";
import { SubscriptionTier } from "@/lib/subscriptions";

export default function SubscriptionPage() {
  // Mock current subscription data
  const [currentTier, setCurrentTier] = useState<SubscriptionTier>("professional");
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [targetTier, setTargetTier] = useState<SubscriptionTier>("professional");

  const mockUsage = {
    devices: 78,
    users: 7,
    apiCalls: 8234,
    alerts: 3421,
  };

  const handleSelectPlan = (tier: SubscriptionTier) => {
    setTargetTier(tier);
    setIsUpgradeModalOpen(true);
  };

  const handleUpgradeClick = () => {
    // Default to next tier
    const tiers: SubscriptionTier[] = ["free", "starter", "professional", "enterprise"];
    const currentIndex = tiers.indexOf(currentTier);
    if (currentIndex < tiers.length - 1) {
      setTargetTier(tiers[currentIndex + 1]);
      setIsUpgradeModalOpen(true);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Subscription & Billing</h2>
          <p className="text-muted-foreground mt-1">
            Manage your subscription plan and monitor usage
          </p>
        </div>

        {/* Usage Limits */}
        <UsageLimits
          currentTier={currentTier}
          usage={mockUsage}
          onUpgrade={handleUpgradeClick}
        />

        {/* Pricing Plans */}
        <div>
          <h3 className="text-2xl font-bold mb-6">Available Plans</h3>
          <PricingPlans
            currentTier={currentTier}
            onSelectPlan={handleSelectPlan}
          />
        </div>

        {/* FAQ Section */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-xl font-bold mb-4">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Can I change my plan at any time?</h4>
              <p className="text-sm text-muted-foreground">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately,
                and billing is prorated.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">What happens if I exceed my limits?</h4>
              <p className="text-sm text-muted-foreground">
                If you approach your plan limits, we'll notify you. You can upgrade to avoid service
                interruptions. Temporary overages may be allowed with additional charges.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Do you offer refunds?</h4>
              <p className="text-sm text-muted-foreground">
                We offer a 30-day money-back guarantee for annual plans. Monthly plans can be canceled
                anytime without penalty.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Is there a discount for annual billing?</h4>
              <p className="text-sm text-muted-foreground">
                Yes! Annual billing saves you 20% compared to monthly billing. Switch to annual billing
                to maximize your savings.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      <UpgradeModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
        targetTier={targetTier}
        currentTier={currentTier}
      />
    </DashboardLayout>
  );
}
