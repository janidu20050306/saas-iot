// Subscription tier definitions and limitations

export type SubscriptionTier = "free" | "starter" | "professional" | "enterprise";

export interface SubscriptionLimits {
  maxDevices: number;
  maxUsers: number;
  dataRetentionDays: number;
  apiCallsPerDay: number;
  alertsPerMonth: number;
  customReports: boolean;
  advancedAnalytics: boolean;
  mlPredictions: boolean;
  prioritySupport: boolean;
  whiteLabel: boolean;
  apiAccess: boolean;
  webhooks: boolean;
  ssoEnabled: boolean;
}

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: string;
  description: string;
  price: number;
  billingPeriod: "month" | "year";
  popular?: boolean;
  limits: SubscriptionLimits;
  features: string[];
}

export const SUBSCRIPTION_PLANS: Record<SubscriptionTier, SubscriptionPlan> = {
  free: {
    id: "free",
    name: "Free",
    description: "Perfect for testing and small projects",
    price: 0,
    billingPeriod: "month",
    limits: {
      maxDevices: 5,
      maxUsers: 1,
      dataRetentionDays: 7,
      apiCallsPerDay: 100,
      alertsPerMonth: 50,
      customReports: false,
      advancedAnalytics: false,
      mlPredictions: false,
      prioritySupport: false,
      whiteLabel: false,
      apiAccess: false,
      webhooks: false,
      ssoEnabled: false,
    },
    features: [
      "Up to 5 devices",
      "7 days data retention",
      "Basic analytics",
      "Email support",
      "100 API calls/day",
      "Community access",
    ],
  },
  starter: {
    id: "starter",
    name: "Starter",
    description: "Great for small businesses and startups",
    price: 49,
    billingPeriod: "month",
    limits: {
      maxDevices: 25,
      maxUsers: 3,
      dataRetentionDays: 30,
      apiCallsPerDay: 1000,
      alertsPerMonth: 500,
      customReports: false,
      advancedAnalytics: true,
      mlPredictions: false,
      prioritySupport: false,
      whiteLabel: false,
      apiAccess: true,
      webhooks: true,
      ssoEnabled: false,
    },
    features: [
      "Up to 25 devices",
      "30 days data retention",
      "Advanced analytics",
      "API access",
      "1,000 API calls/day",
      "Email & chat support",
      "Webhooks",
      "Custom alerts",
    ],
  },
  professional: {
    id: "professional",
    name: "Professional",
    description: "For growing teams and businesses",
    price: 149,
    billingPeriod: "month",
    popular: true,
    limits: {
      maxDevices: 100,
      maxUsers: 10,
      dataRetentionDays: 90,
      apiCallsPerDay: 10000,
      alertsPerMonth: 5000,
      customReports: true,
      advancedAnalytics: true,
      mlPredictions: true,
      prioritySupport: true,
      whiteLabel: false,
      apiAccess: true,
      webhooks: true,
      ssoEnabled: true,
    },
    features: [
      "Up to 100 devices",
      "90 days data retention",
      "AI/ML predictions",
      "Custom reports",
      "10,000 API calls/day",
      "Priority support (24/7)",
      "SSO authentication",
      "Advanced webhooks",
      "Team collaboration",
      "Custom dashboards",
    ],
  },
  enterprise: {
    id: "enterprise",
    name: "Enterprise",
    description: "Unlimited scale for large organizations",
    price: 499,
    billingPeriod: "month",
    limits: {
      maxDevices: -1, // Unlimited
      maxUsers: -1, // Unlimited
      dataRetentionDays: 365,
      apiCallsPerDay: -1, // Unlimited
      alertsPerMonth: -1, // Unlimited
      customReports: true,
      advancedAnalytics: true,
      mlPredictions: true,
      prioritySupport: true,
      whiteLabel: true,
      apiAccess: true,
      webhooks: true,
      ssoEnabled: true,
    },
    features: [
      "Unlimited devices",
      "Unlimited users",
      "1 year data retention",
      "Unlimited API calls",
      "White-label solution",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee (99.9%)",
      "On-premise deployment",
      "Advanced security",
      "Custom training",
      "Account manager",
    ],
  },
};

export interface UserSubscription {
  tier: SubscriptionTier;
  status: "active" | "canceled" | "past_due" | "trialing";
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  usage: {
    devices: number;
    users: number;
    apiCalls: number;
    alerts: number;
  };
}

// Helper functions
export function isFeatureAvailable(
  subscription: UserSubscription,
  feature: keyof SubscriptionLimits
): boolean {
  const plan = SUBSCRIPTION_PLANS[subscription.tier];
  return plan.limits[feature] as boolean;
}

export function checkLimit(
  subscription: UserSubscription,
  limitType: "devices" | "users" | "apiCalls" | "alerts",
  currentValue: number
): { allowed: boolean; limit: number; remaining: number } {
  const plan = SUBSCRIPTION_PLANS[subscription.tier];
  let limit: number;

  switch (limitType) {
    case "devices":
      limit = plan.limits.maxDevices;
      break;
    case "users":
      limit = plan.limits.maxUsers;
      break;
    case "apiCalls":
      limit = plan.limits.apiCallsPerDay;
      break;
    case "alerts":
      limit = plan.limits.alertsPerMonth;
      break;
  }

  // -1 means unlimited
  if (limit === -1) {
    return { allowed: true, limit: -1, remaining: -1 };
  }

  const remaining = limit - currentValue;
  return {
    allowed: currentValue < limit,
    limit,
    remaining: Math.max(0, remaining),
  };
}

export function getUpgradeRecommendation(
  currentTier: SubscriptionTier,
  usage: UserSubscription["usage"]
): SubscriptionTier | null {
  const currentPlan = SUBSCRIPTION_PLANS[currentTier];

  // Check if user is hitting limits
  const deviceCheck = checkLimit(
    { tier: currentTier } as UserSubscription,
    "devices",
    usage.devices
  );
  const userCheck = checkLimit(
    { tier: currentTier } as UserSubscription,
    "users",
    usage.users
  );

  if (!deviceCheck.allowed || !userCheck.allowed) {
    // Recommend next tier
    const tiers: SubscriptionTier[] = ["free", "starter", "professional", "enterprise"];
    const currentIndex = tiers.indexOf(currentTier);
    if (currentIndex < tiers.length - 1) {
      return tiers[currentIndex + 1];
    }
  }

  return null;
}
