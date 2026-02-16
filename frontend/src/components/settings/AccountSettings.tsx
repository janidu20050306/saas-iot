"use client";

import { User, Mail, Building, Phone } from "lucide-react";

export function AccountSettings() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Account Settings</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your personal information
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Photo */}
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold">
            JD
          </div>
          <div className="flex-1">
            <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors text-sm">
              Change Photo
            </button>
            <button className="ml-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors text-sm">
              Remove
            </button>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <User className="h-4 w-4 text-muted-foreground" />
              Full Name
            </label>
            <input
              type="text"
              defaultValue="John Doe"
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              Email Address
            </label>
            <input
              type="email"
              defaultValue="john.doe@energypulse.com"
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <Building className="h-4 w-4 text-muted-foreground" />
              Company
            </label>
            <input
              type="text"
              defaultValue="Acme Corporation"
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              Phone Number
            </label>
            <input
              type="tel"
              defaultValue="+1 (555) 123-4567"
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        {/* Role Badge */}
        <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
          <div>
            <p className="text-sm font-medium">Account Role</p>
            <p className="text-xs text-muted-foreground mt-0.5">Your current access level</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-sm font-medium">
            Administrator
          </span>
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-2 pt-4 border-t border-border">
          <button className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors text-sm">
            Cancel
          </button>
          <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors text-sm shadow-lg shadow-emerald-500/20">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
