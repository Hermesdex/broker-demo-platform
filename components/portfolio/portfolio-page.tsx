"use client";

import { useState } from "react";

const positions = [
  { pair: "BTC/USDT", side: "Long", size: "0.5", entry: "62,400", mark: "64,231.50", pnl: "+$915.75", positive: true },
  { pair: "ETH/USDT", side: "Long", size: "4.0", entry: "3,280", mark: "3,412.80", pnl: "+$531.20", positive: true },
  { pair: "EUR/USD", side: "Short", size: "100k", entry: "1.0890", mark: "1.0842", pnl: "+$480.00", positive: true },
  { pair: "XAU/USD", side: "Long", size: "2", entry: "2,310", mark: "2,341.20", pnl: "+$62.40", positive: true },
];

const history = [
  { date: "2026-07-03", pair: "BTC/USDT", side: "Long", closed: "63,100", pnl: "+$320", positive: true },
  { date: "2026-07-01", pair: "GBP/USD", side: "Short", closed: "1.2740", pnl: "-$120", positive: false },
  { date: "2026-06-29", pair: "ETH/USDT", side: "Long", closed: "3,350", pnl: "+$210", positive: true },
];

export function PortfolioPage() {
  const [tab, setTab] = useState<"open" | "history">("open");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Portfolio</h1>
        <p className="text-sm text-neutral-400">Ringkasan aset dan alokasi portfolio Anda.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <div className="text-xs text-neutral-500">Total Equity</div>
          <div className="mt-1 text-xl font-semibold text-white">$125,430.00</div>
        </div>
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <div className="text-xs text-neutral-500">Today P&L</div>
          <div className="mt-1 text-xl font-semibold text-green-400">+$1,240.50</div>
        </div>
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <div className="text-xs text-neutral-500">Unrealized P&L</div>
          <div className="mt-1 text-xl font-semibold text-green-400">+$1,989.35</div>
        </div>
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <div className="text-xs text-neutral-500">Win Rate</div>
          <div className="mt-1 text-xl font-semibold text-white">68.2%</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setTab("open")}
          className={`rounded-md px-3 py-1.5 text-sm transition ${tab === "open" ? "bg-neutral-900 text-white border border-neutral-800" : "text-neutral-400 hover:text-white"}`}
        >
          Open Positions
        </button>
        <button
          onClick={() => setTab("history")}
          className={`rounded-md px-3 py-1.5 text-sm transition ${tab === "history" ? "bg-neutral-900 text-white border border-neutral-800" : "text-neutral-400 hover:text-white"}`}
        >
          History
        </button>
      </div>

      <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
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
              {(tab === "open" ? positions : history).map((row, i) => (
                <tr key={i} className="border-t border-neutral-800">
                  <td className="py-2 text-white">{row.pair}</td>
                  <td className="py-2">{row.side}</td>
                  <td className="py-2">{row.size}</td>
                  <td className="py-2">{tab === "open" ? row.entry : row.date}</td>
                  <td className="py-2">{tab === "open" ? row.mark : row.closed}</td>
                  <td className={`py-2 ${row.positive ? "text-green-400" : "text-red-400"}`}>{row.pnl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
