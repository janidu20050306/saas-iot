"use client";

import { useState } from "react";
import { CreditCard, Download, TrendingUp, Calendar, Database, FileText, ArrowRight } from "lucide-react";
import { InvoiceHistoryModal } from "@/components/subscription/InvoiceHistoryModal";

export function BillingSettings() {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Billing & Subscription</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your plan and payment methods
        </p>
      </div>

      <div className="space-y-6">
        {/* Current Plan */}
        <div className="relative overflow-hidden rounded-2xl border-2 border-emerald-500 bg-gradient-to-br from-emerald-500/10 to-transparent p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-emerald-500 text-white px-2 py-0.5 rounded-full">Pro Tier</span>
                <p className="text-sm text-emerald-600 font-bold">Recommended for Growth</p>
              </div>
              <h4 className="text-2xl font-black">Professional Plan</h4>
              <p className="text-sm text-muted-foreground mt-2 max-w-sm">
                Advanced IoT management with ML-driven predictive maintenance and global fleet tracking.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 text-xs font-black uppercase tracking-wider border border-emerald-500/20">
              Active
            </span>
          </div>
          
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-4xl font-black">$149</span>
            <span className="text-muted-foreground font-medium">/month</span>
          </div>

          <div className="flex gap-3">
            <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-all text-sm shadow-lg shadow-emerald-500/20">
              Change Plan
            </button>
            <button className="px-4 py-2 bg-card border border-border hover:bg-muted rounded-xl font-bold transition-all text-sm">
              Manage Add-ons
            </button>
          </div>
        </div>

        {/* Payment Method */}
        <div className="p-5 rounded-2xl border border-border bg-muted/20">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="rounded-xl p-3 bg-blue-500 text-white shadow-lg shadow-blue-500/20">
              <CreditCard className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <p className="font-bold">Visa Ending in 4242</p>
              <p className="text-xs text-muted-foreground uppercase font-bold tracking-tight">
                Expires 12 / 2028 • Default Payment Method
              </p>
            </div>
            <button className="px-4 py-2 bg-card border border-border hover:bg-muted rounded-xl font-bold transition-all text-sm">
              Update Info
            </button>
          </div>
        </div>

        {/* Usage Stats (Billing Specific) */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Device Slots</span>
            </div>
            <p className="text-2xl font-black">78 / 100</p>
            <div className="mt-2 h-1.5 bg-muted rounded-full">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '78%' }} />
            </div>
          </div>
          <div className="p-4 rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 mb-3">
              <Database className="h-4 w-4 text-blue-500" />
              <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">API Quota</span>
            </div>
            <p className="text-2xl font-black">8.2k / 10k</p>
            <div className="mt-2 h-1.5 bg-muted rounded-full">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: '82%' }} />
            </div>
          </div>
          <div className="p-4 rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="h-4 w-4 text-violet-500" />
              <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Renewal Date</span>
            </div>
            <p className="text-2xl font-black">March 14</p>
            <p className="text-[10px] font-bold text-muted-foreground mt-2">Next invoice: $149.00</p>
          </div>
        </div>

        {/* Invoices Component Integration */}
        <div className="pt-6 border-t border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold">Billing History</h4>
              <p className="text-xs text-muted-foreground">Download your recent transactions and tax documentation</p>
            </div>
            <button 
              onClick={() => setIsHistoryOpen(true)}
              className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 rounded-xl font-bold transition-all text-xs flex items-center gap-2"
            >
              Full Invoicing History
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          
          <div className="space-y-3">
            {[
              { id: "INV-2026-001", date: "Jan 14, 2026", amount: "$149.00", status: "Paid" },
              { id: "INV-2025-012", date: "Dec 14, 2025", amount: "$149.00", status: "Paid" },
            ].map((invoice) => (
              <div
                key={invoice.id}
                className="group flex items-center justify-between p-4 rounded-2xl bg-muted/40 hover:bg-muted transition-all border border-transparent hover:border-border"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-card border border-border group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{invoice.id}</p>
                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{invoice.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-sm font-black">{invoice.amount}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-tighter">
                      {invoice.status}
                    </span>
                    <button className="p-2 rounded-lg hover:bg-card transition-colors text-muted-foreground">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <InvoiceHistoryModal 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
      />
    </div>
  );
}
