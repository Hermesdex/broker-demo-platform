"use client";

import { Table } from "@/components/tables/table";

const stats = [
  { label: "Total Users", value: "12,450" },
  { label: "Deposits (Today)", value: "$842,100" },
  { label: "Withdrawals", value: "$210,400" },
  { label: "Pending KYC", value: "87" },
];

const recentActivity = [
  { id: "LOG-001", actor: "Admin", action: "APPROVE_DEPOSIT", target: "DEP-001", at: "2026-07-05 14:21" },
  { id: "LOG-002", actor: "System", action: "TRADE_FILLED", target: "ORD-001", at: "2026-07-05 13:01" },
  { id: "LOG-003", actor: "Admin", action: "REJECT_KYC", target: "KYC-003", at: "2026-07-04 09:12" },
  { id: "LOG-004", actor: "Bot", action: "PRICE_UPDATE", target: "BTC/USDT", at: "2026-07-05 13:05" },
  { id: "LOG-005", actor: "Admin", action: "PAUSE_MARKET", target: "XAU/USD", at: "2026-07-05 12:58" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <p className="text-sm text-neutral-400">Ringkasan operasional platform.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4"
          >
            <div className="text-xs text-neutral-500">{item.label}</div>
            <div className="mt-1 text-xl font-semibold text-white">{item.value}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <h2 className="text-sm font-medium text-neutral-300">Recent Activity</h2>
          <div className="mt-3">
            <Table
              headers={["ID", "Actor", "Action", "Target", "At"]}
              rows={recentActivity.map((r) => [r.id, r.actor, r.action, r.target, r.at])}
            />
          </div>
        </div>
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <h2 className="text-sm font-medium text-neutral-300">Aksi Cepat</h2>
          <div className="mt-4 grid grid-cols-1 gap-3">
            {[
              { href: "/admin/kyc", label: "Review KYC" },
              { href: "/admin/deposits", label: "Approve Deposits" },
              { href: "/admin/users", label: "Kelola Users" },
              { href: "/admin/reports", label: "Lihat Reports" },
              { href: "/admin/settings", label: "System Settings" },
              { href: "/admin/maintenance", label: "Maintenance Mode" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-200 hover:bg-neutral-800 transition"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
