"use client";

import { Table } from "@/components/tables/table";

const history = [
  { date: "2026-07-01", event: "Deposit", amount: "+$10,000.00", method: "Bank Transfer" },
  { date: "2026-07-01", event: "Trade", amount: "+$340.00", method: "BTC/USDT" },
  { date: "2026-07-02", event: "Withdraw", amount: "-$2,500.00", method: "Crypto" },
  { date: "2026-07-03", event: "Transfer", amount: "$5,000.00", method: "Internal" },
  { date: "2026-07-03", event: "Trade", amount: "+$915.75", method: "BTC/USDT" },
  { date: "2026-07-04", event: "Trade", amount: "+$531.20", method: "ETH/USDT" },
];

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">History</h1>
        <p className="text-sm text-neutral-400">Riwayat aktivitas trading Anda.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">Date</th>
              <th className="pb-2 font-normal">Event</th>
              <th className="pb-2 font-normal">Amount</th>
              <th className="pb-2 font-normal">Method</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h, i) => (
              <tr key={i} className="border-t border-neutral-800">
                <td className="py-3 text-white">{h.date}</td>
                <td className="py-3">{h.event}</td>
                <td className={`py-3 ${h.amount.startsWith("+") ? "text-green-400" : h.amount.startsWith("-") ? "text-red-400" : "text-white"}`}>{h.amount}</td>
                <td className="py-3">{h.method}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
