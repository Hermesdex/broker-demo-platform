"use client";

import { Table } from "@/components/tables/table";

const tickets = [
  { id: "TKT-001", user: "Alice Tan", subject: "Withdrawal delay", priority: "High", status: "Open", at: "2026-07-05 09:21" },
  { id: "TKT-002", user: "Bryan Lee", subject: "Login issue", priority: "Medium", status: "In Progress", at: "2026-07-04 11:05" },
  { id: "TKT-003", user: "Diana Lim", subject: "KYC rejection", priority: "High", status: "Resolved", at: "2026-07-03 08:45" },
];

const rows = tickets.map((t) => [t.id, t.user, t.subject, t.priority, t.status, t.at]);

export default function SupportAdmin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Support</h1>
        <p className="text-sm text-neutral-400">Ticket dan bantuan pengguna.</p>
      </div>
      <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">ID</th>
              <th className="pb-2 font-normal">User</th>
              <th className="pb-2 font-normal">Subject</th>
              <th className="pb-2 font-normal">Priority</th>
              <th className="pb-2 font-normal">Status</th>
              <th className="pb-2 font-normal">At</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-neutral-800">
                {r.map((c, j) => (
                  <td key={j} className="py-2">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
