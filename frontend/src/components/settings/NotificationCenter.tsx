"use client";

import { useState } from "react";
import { 
  Bell, 
  Mail, 
  MessageSquare, 
  Smartphone, 
  AlertTriangle,
  TrendingUp,
  Activity,
  Settings as SettingsIcon
} from "lucide-react";

interface NotificationPreference {
  id: string;
  title: string;
  description: string;
  icon: any;
  channels: {
    email: boolean;
    push: boolean;
    sms: boolean;
    inApp: boolean;
  };
}

export function NotificationCenter() {
  const [preferences, setPreferences] = useState<NotificationPreference[]>([
    {
      id: "critical-alerts",
      title: "Critical System Alerts",
      description: "Device failures, security breaches, system outages",
      icon: AlertTriangle,
      channels: { email: true, push: true, sms: true, inApp: true },
    },
    {
      id: "anomaly-detection",
      title: "AI Anomaly Detection",
      description: "Unusual patterns, predictive maintenance alerts",
      icon: Activity,
      channels: { email: true, push: true, sms: false, inApp: true },
    },
    {
      id: "usage-limits",
      title: "Usage & Billing Alerts",
      description: "Approaching limits, payment issues, invoices",
      icon: TrendingUp,
      channels: { email: true, push: false, sms: false, inApp: true },
    },
    {
      id: "device-updates",
      title: "Device Status Updates",
      description: "Device online/offline, configuration changes",
      icon: SettingsIcon,
      channels: { email: false, push: true, sms: false, inApp: true },
    },
  ]);

  const [quietHours, setQuietHours] = useState({
    enabled: true,
    start: "22:00",
    end: "08:00",
  });

  const toggleChannel = (prefId: string, channel: keyof NotificationPreference["channels"]) => {
    setPreferences(
      preferences.map((pref) =>
        pref.id === prefId
          ? {
              ...pref,
              channels: { ...pref.channels, [channel]: !pref.channels[channel] },
            }
          : pref
      )
    );
  };

  const channelIcons = {
    email: Mail,
    push: Bell,
    sms: Smartphone,
    inApp: MessageSquare,
  };

  const channelLabels = {
    email: "Email",
    push: "Push",
    sms: "SMS",
    inApp: "In-App",
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Notification Center</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Manage how you receive alerts and updates
        </p>
      </div>

      {/* Notification Preferences */}
      <div className="space-y-4 mb-6">
        {preferences.map((pref) => {
          const Icon = pref.icon;
          return (
            <div
              key={pref.id}
              className="rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <Icon className="h-5 w-5 text-emerald-500" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">{pref.title}</h4>
                  <p className="text-sm text-muted-foreground">{pref.description}</p>
                </div>
              </div>

              {/* Channel Toggles */}
              <div className="grid grid-cols-4 gap-2 ml-14">
                {(Object.keys(pref.channels) as Array<keyof typeof pref.channels>).map(
                  (channel) => {
                    const ChannelIcon = channelIcons[channel];
                    const isEnabled = pref.channels[channel];
                    return (
                      <button
                        key={channel}
                        onClick={() => toggleChannel(pref.id, channel)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all text-sm ${
                          isEnabled
                            ? "border-emerald-500 bg-emerald-500/10 text-emerald-500"
                            : "border-border hover:border-emerald-500/50"
                        }`}
                      >
                        <ChannelIcon className="h-4 w-4" />
                        <span className="font-medium">{channelLabels[channel]}</span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Quiet Hours */}
      <div className="rounded-lg border border-border p-4 bg-muted/50">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h4 className="font-semibold">Quiet Hours</h4>
            <p className="text-sm text-muted-foreground">
              Pause non-critical notifications during specific hours
            </p>
          </div>
          <button
            onClick={() => setQuietHours({ ...quietHours, enabled: !quietHours.enabled })}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              quietHours.enabled ? "bg-emerald-500" : "bg-muted"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                quietHours.enabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {quietHours.enabled && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium mb-2 block">Start Time</label>
              <input
                type="time"
                value={quietHours.start}
                onChange={(e) => setQuietHours({ ...quietHours, start: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">End Time</label>
              <input
                type="time"
                value={quietHours.end}
                onChange={(e) => setQuietHours({ ...quietHours, end: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>
        )}
      </div>

      {/* Save Button */}
      <div className="flex justify-end mt-6">
        <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors shadow-lg shadow-emerald-500/20">
          Save Preferences
        </button>
      </div>
    </div>
  );
}
