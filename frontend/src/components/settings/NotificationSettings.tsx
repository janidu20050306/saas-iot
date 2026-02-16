"use client";

import { useState } from "react";
import { Bell, Mail, MessageSquare, AlertTriangle } from "lucide-react";

interface NotificationToggle {
  id: string;
  label: string;
  description: string;
  icon: any;
  enabled: boolean;
}

export function NotificationSettings() {
  const [notifications, setNotifications] = useState<NotificationToggle[]>([
    {
      id: "email",
      label: "Email Notifications",
      description: "Receive email alerts for critical events",
      icon: Mail,
      enabled: true,
    },
    {
      id: "push",
      label: "Push Notifications",
      description: "Browser push notifications for real-time alerts",
      icon: Bell,
      enabled: true,
    },
    {
      id: "sms",
      label: "SMS Alerts",
      description: "Text messages for critical system failures",
      icon: MessageSquare,
      enabled: false,
    },
    {
      id: "alerts",
      label: "Anomaly Alerts",
      description: "AI-detected anomalies and unusual patterns",
      icon: AlertTriangle,
      enabled: true,
    },
  ]);

  const toggleNotification = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, enabled: !notif.enabled } : notif
      )
    );
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Notification Preferences</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Configure how you receive alerts and updates
        </p>
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => {
          const Icon = notif.icon;
          return (
            <div
              key={notif.id}
              className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-emerald-500/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className={`rounded-lg p-2 ${notif.enabled ? 'bg-emerald-500/10 text-emerald-500' : 'bg-muted text-muted-foreground'}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">{notif.label}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {notif.description}
                  </p>
                </div>
              </div>
              <button
                onClick={() => toggleNotification(notif.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notif.enabled ? 'bg-emerald-500' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notif.enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Alert Frequency */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="font-medium mb-4">Alert Frequency</h4>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium mb-2 block">
              Digest Frequency
            </label>
            <select className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20">
              <option>Real-time</option>
              <option>Hourly</option>
              <option>Daily</option>
              <option>Weekly</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">
              Quiet Hours
            </label>
            <select className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20">
              <option>None</option>
              <option>10 PM - 8 AM</option>
              <option>11 PM - 7 AM</option>
              <option>Custom</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
