import DashboardLayout from "../dashboard-layout";
import { AccountSettings } from "@/components/settings/AccountSettings";
import { NotificationSettings } from "@/components/settings/NotificationSettings";
import { IntegrationSettings } from "@/components/settings/IntegrationSettings";
import { SecuritySettings } from "@/components/settings/SecuritySettings";
import { BillingSettings } from "@/components/settings/BillingSettings";
import { APIDocs } from "@/components/settings/APIDocs";
import { DataExport } from "@/components/settings/DataExport";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
          <p className="text-muted-foreground mt-1">
            Manage your account and system preferences
          </p>
        </div>

        <div className="grid gap-6">
          <AccountSettings />
          <NotificationSettings />
          <SecuritySettings />
          <IntegrationSettings />
          <BillingSettings />
          <APIDocs />
          <DataExport />
        </div>
      </div>
    </DashboardLayout>
  );
}
