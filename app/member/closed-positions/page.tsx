"use client";

import { Table } from "@/components/tables/table";

const closedPositions = [
  { date: "2026-07-03", pair: "BTC/USDT", side: "Long", closed: "63,100", pnl: "+$320.00", positive: true },
  { date: "2026-07-01", pair: "GBP/USD", side: "Short", closed: "1.2740", pnl: "-$120.00", positive: false },
  { date: "2026-06-29", pair: "ETH/USDT", side: "Long", closed: "3,350", pnl: "+$210.00", positive: true },
  { date: "2026-06-24", pair: "SOL/USDT", side: "Long", closed: "140.80", pnl: "-$45.00", positive: false },
];

export default function ClosedPositionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Closed Positions</h1>
        <p className="text-sm text-neutral-400">Riwayat posisi yang sudah ditutup.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">Date</th>
              <th className="pb-2 font-normal">Pair</th>
              <th className="pb-2 font-normal">Side</th>
              <th className="pb-2 font-normal">Closing Price</th>
              <th className="pb-2 font-normal">P&L</th>
            </tr>
          </thead>
          <tbody>
            {closedPositions.map((p) => (
              <tr key={p.date + p.pair} className="border-t border-neutral-800">
                <td className="py-3 text-white">{p.date}</td>
                <td className="py-3">{p.pair}</td>
                <td className={`py-3 ${p.side === "Long" ? "text-green-400" : "text-red-400"}`}>{p.side}</td>
                <td className="py-3">{p.closed}</td>
                <td className={`py-3 ${p.positive ? "text-green-400" : "text-red-400"}`}>{p.pnl}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
