"use client";

import { Table } from "@/components/tables/table";

const withdrawals = [
  { id: "WTH-001", user: "Alice Tan", method: "Crypto", amount: "$2,000.00", status: "Approved", date: "2026-07-05" },
  { id: "WTH-002", user: "Bryan Lee", method: "Bank Transfer", amount: "$5,000.00", status: "Pending", date: "2026-07-04" },
  { id: "WTH-003", user: "Charlie Ng", method: "Crypto", amount: "$12,000.00", status: "Flagged", date: "2026-07-03" },
];

const rows = withdrawals.map((w) => [w.id, w.user, w.method, w.amount, w.status, w.date]);

export default function WithdrawalsAdmin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Withdrawals</h1>
        <p className="text-sm text-neutral-400">Approve dan monitor withdrawals.</p>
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
