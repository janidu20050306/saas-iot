"use client";

import { useState } from "react";
import { X, Download, Calendar, FileText, DollarSign } from "lucide-react";

interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: "paid" | "pending" | "failed";
  plan: string;
  period: string;
  downloadUrl?: string;
}

interface InvoiceHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockInvoices: Invoice[] = [
  {
    id: "INV-2026-001",
    date: "2026-02-01",
    amount: 149,
    status: "paid",
    plan: "Professional",
    period: "Feb 2026",
  },
  {
    id: "INV-2026-002",
    date: "2026-01-01",
    amount: 149,
    status: "paid",
    plan: "Professional",
    period: "Jan 2026",
  },
  {
    id: "INV-2025-012",
    date: "2025-12-01",
    amount: 149,
    status: "paid",
    plan: "Professional",
    period: "Dec 2025",
  },
  {
    id: "INV-2025-011",
    date: "2025-11-01",
    amount: 49,
    status: "paid",
    plan: "Starter",
    period: "Nov 2025",
  },
];

export function InvoiceHistoryModal({ isOpen, onClose }: InvoiceHistoryModalProps) {
  if (!isOpen) return null;

  const handleDownload = (invoice: Invoice) => {
    // TODO: Implement actual PDF download
    console.log("Downloading invoice:", invoice.id);
  };

  const getStatusColor = (status: Invoice["status"]) => {
    switch (status) {
      case "paid":
        return "bg-emerald-500/10 text-emerald-500";
      case "pending":
        return "bg-amber-500/10 text-amber-500";
      case "failed":
        return "bg-red-500/10 text-red-500";
    }
  };

  const totalPaid = mockInvoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-3xl rounded-xl border border-border bg-card shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Invoice History</h2>
            <p className="text-sm text-muted-foreground mt-1">
              View and download your billing invoices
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
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-lg border border-border p-4">
              <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                <FileText className="h-4 w-4" />
                <span className="text-sm">Total Invoices</span>
              </div>
              <p className="text-2xl font-bold">{mockInvoices.length}</p>
            </div>
            <div className="rounded-lg border border-border p-4">
              <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                <DollarSign className="h-4 w-4" />
                <span className="text-sm">Total Paid</span>
              </div>
              <p className="text-2xl font-bold">${totalPaid}</p>
            </div>
            <div className="rounded-lg border border-border p-4">
              <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">Since</span>
              </div>
              <p className="text-sm font-semibold">Nov 2025</p>
            </div>
          </div>

          {/* Invoice List */}
          <div className="space-y-3">
            {mockInvoices.map((invoice) => (
              <div
                key={invoice.id}
                className="rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold">{invoice.id}</h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                          invoice.status
                        )}`}
                      >
                        {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="block text-xs">Date</span>
                        <span className="font-medium text-foreground">
                          {new Date(invoice.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div>
                        <span className="block text-xs">Plan</span>
                        <span className="font-medium text-foreground">{invoice.plan}</span>
                      </div>
                      <div>
                        <span className="block text-xs">Period</span>
                        <span className="font-medium text-foreground">{invoice.period}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold">${invoice.amount}</div>
                      <div className="text-xs text-muted-foreground">USD</div>
                    </div>
                    <button
                      onClick={() => handleDownload(invoice)}
                      className="px-3 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2 text-sm"
                    >
                      <Download className="h-4 w-4" />
                      PDF
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Export All */}
          <div className="flex justify-center pt-4 border-t border-border">
            <button className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export All Invoices
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
