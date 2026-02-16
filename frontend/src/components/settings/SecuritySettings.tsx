"use client";

import { Shield, Key, Smartphone, Eye } from "lucide-react";

export function SecuritySettings() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Security & Privacy</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your security settings and access controls
        </p>
      </div>

      <div className="space-y-6">
        {/* Password Change */}
        <div className="p-4 rounded-lg border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-lg p-2 bg-blue-500/10 text-blue-500">
              <Key className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Change Password</p>
              <p className="text-sm text-muted-foreground">
                Last updated 3 months ago
              </p>
            </div>
            <button className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors text-sm">
              Update
            </button>
          </div>
        </div>

        {/* Two-Factor Authentication */}
        <div className="p-4 rounded-lg border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-lg p-2 bg-emerald-500/10 text-emerald-500">
              <Smartphone className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">
                Add an extra layer of security to your account
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-medium">
                Enabled
              </span>
              <button className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors text-sm">
                Configure
              </button>
            </div>
          </div>
        </div>

        {/* API Keys */}
        <div className="p-4 rounded-lg border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-lg p-2 bg-violet-500/10 text-violet-500">
              <Shield className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium">API Keys</p>
              <p className="text-sm text-muted-foreground">
                Manage API access tokens and integrations
              </p>
            </div>
            <button className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors text-sm">
              Manage
            </button>
          </div>
          <div className="space-y-2 mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <code className="px-2 py-1 rounded bg-muted text-xs font-mono">
                  ep_key_prod_***************
                </code>
                <span className="text-muted-foreground">Production</span>
              </div>
              <button className="text-red-500 hover:underline">Revoke</button>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <code className="px-2 py-1 rounded bg-muted text-xs font-mono">
                  ep_key_dev_***************
                </code>
                <span className="text-muted-foreground">Development</span>
              </div>
              <button className="text-red-500 hover:underline">Revoke</button>
            </div>
          </div>
        </div>

        {/* Activity Log */}
        <div className="p-4 rounded-lg border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-lg p-2 bg-amber-500/10 text-amber-500">
              <Eye className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Login Activity</p>
              <p className="text-sm text-muted-foreground">
                Review recent login attempts and active sessions
              </p>
            </div>
            <button className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors text-sm">
              View Logs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
