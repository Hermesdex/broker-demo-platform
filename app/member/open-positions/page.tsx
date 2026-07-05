"use client";

import { Table } from "@/components/tables/table";

const openPositions = [
  { pair: "BTC/USDT", side: "Long", size: "0.5", entry: "62,400", mark: "64,231.50", pnl: "+$915.75", positive: true },
  { pair: "ETH/USDT", side: "Long", size: "4.0", entry: "3,280", mark: "3,412.80", pnl: "+$531.20", positive: true },
  { pair: "EUR/USD", side: "Short", size: "100k", entry: "1.0890", mark: "1.0842", pnl: "+$480.00", positive: true },
  { pair: "XAU/USD", side: "Long", size: "2", entry: "2,310", mark: "2,341.20", pnl: "+$62.40", positive: true },
];

export default function OpenPositionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Open Positions</h1>
        <p className="text-sm text-neutral-400">Posisi yang masih berjalan.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">Pair</th>
              <th className="pb-2 font-normal">Side</th>
              <th className="pb-2 font-normal">Size</th>
              <th className="pb-2 font-normal">Entry</th>
              <th className="pb-2 font-normal">Mark</th>
              <th className="pb-2 font-normal">P&L</th>
            </tr>
          </thead>
          <tbody>
            {openPositions.map((p) => (
              <tr key={p.pair} className="border-t border-neutral-800">
                <td className="py-3 text-white">{p.pair}</td>
                <td className={`py-3 ${p.side === "Long" ? "text-green-400" : "text-red-400"}`}>{p.side}</td>
                <td className="py-3">{p.size}</td>
                <td className="py-3">{p.entry}</td>
                <td className="py-3">{p.mark}</td>
                <td className={`py-3 ${p.positive ? "text-green-400" : "text-red-400"}`}>{p.pnl}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
