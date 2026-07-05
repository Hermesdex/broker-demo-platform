"use client";

import { Table } from "@/components/tables/table";

const transactions = [
  { id: "TX-001", date: "2026-07-05", type: "Deposit", method: "Bank Transfer", amount: "+$10,000.00", status: "Completed" },
  { id: "TX-002", date: "2026-07-04", type: "Withdraw", method: "Crypto", amount: "-$2,500.00", status: "Completed" },
  { id: "TX-003", date: "2026-07-04", type: "Trade", method: "BTC/USDT", amount: "+$340.00", status: "Settled" },
  { id: "TX-004", date: "2026-07-03", type: "Transfer", method: "Internal", amount: "$5,000.00", status: "Completed" },
  { id: "TX-005", date: "2026-07-02", type: "Withdraw", method: "Bank", amount: "-$500.00", status: "Completed" },
];

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Transactions</h1>
        <p className="text-sm text-neutral-400">Semua transaksi Anda.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">ID</th>
              <th className="pb-2 font-normal">Date</th>
              <th className="pb-2 font-normal">Type</th>
              <th className="pb-2 font-normal">Method</th>
              <th className="pb-2 font-normal">Amount</th>
              <th className="pb-2 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} className="border-t border-neutral-800">
                <td className="py-2 text-white">{t.id}</td>
                <td className="py-2">{t.date}</td>
                <td className="py-2">{t.type}</td>
                <td className="py-2">{t.method}</td>
                <td className={`py-2 ${t.amount.startsWith("+") ? "text-green-400" : t.amount.startsWith("-") ? "text-red-400" : "text-white"}`}>{t.amount}</td>
                <td className="py-2">
                  <span className="rounded-md border border-neutral-800 bg-neutral-950 px-2 py-0.5 text-xs text-neutral-300">{t.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
