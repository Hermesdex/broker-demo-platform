"use client";

import { Table } from "@/components/tables/table";

const watchlist = [
  { pair: "BTC/USDT", price: "64,231.50", change: "+1.2%", positive: true },
  { pair: "ETH/USDT", price: "3,412.80", change: "-0.4%", positive: false },
  { pair: "SOL/USDT", price: "142.60", change: "+3.1%", positive: true },
  { pair: "EUR/USD", price: "1.0842", change: "+0.1%", positive: true },
  { pair: "GBP/USD", price: "1.2714", change: "-0.2%", positive: false },
  { pair: "XAU/USD", price: "2,341.20", change: "+0.6%", positive: true },
];

export default function WatchlistPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Watchlist</h1>
        <p className="text-sm text-neutral-400">Pair yang Anda pantau.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">Pair</th>
              <th className="pb-2 font-normal">Price</th>
              <th className="pb-2 font-normal">24h Change</th>
            </tr>
          </thead>
          <tbody>
            {watchlist.map((w) => (
              <tr key={w.pair} className="border-t border-neutral-800">
                <td className="py-3 text-white">{w.pair}</td>
                <td className="py-3">{w.price}</td>
                <td className={`py-3 ${w.positive ? "text-green-400" : "text-red-400"}`}>{w.change}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
