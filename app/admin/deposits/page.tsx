"use client";

import { Table } from "@/components/tables/table";

const deposits = [
  { id: "DEP-001", user: "Alice Tan", method: "Bank Transfer", amount: "$10,000.00", status: "Approved", date: "2026-07-05" },
  { id: "DEP-002", user: "Bryan Lee", method: "Crypto", amount: "$2,500.00", status: "Pending", date: "2026-07-05" },
  { id: "DEP-003", user: "Diana Lim", method: "E-Wallet", amount: "$500.00", status: "Approved", date: "2026-07-04" },
  { id: "DEP-004", user: "Evan Chua", method: "Bank Transfer", amount: "$15,000.00", status: "Pending", date: "2026-07-04" },
];

const rows = deposits.map((d) => [d.id, d.user, d.method, d.amount, d.status, d.date]);

export default function DepositsAdmin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Deposits</h1>
        <p className="text-sm text-neutral-400">Approve dan monitor deposits.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">ID</th>
              <th className="pb-2 font-normal">User</th>
              <th className="pb-2 font-normal">Method</th>
              <th className="pb-2 font-normal">Amount</th>
              <th className="pb-2 font-normal">Status</th>
              <th className="pb-2 font-normal">Date</th>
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
