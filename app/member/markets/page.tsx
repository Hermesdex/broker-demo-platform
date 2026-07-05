"use client";

import { Table } from "@/components/tables/table";

const markets = [
  { pair: "BTC/USDT", price: "64,231.50", change24h: "+1.2%", volume24h: "$2.1B", high: "64,500", low: "63,100" },
  { pair: "ETH/USDT", price: "3,412.80", change24h: "-0.4%", volume24h: "$840M", high: "3,450", low: "3,280" },
  { pair: "SOL/USDT", price: "142.60", change24h: "+3.1%", volume24h: "$210M", high: "146.20", low: "138.50" },
  { pair: "EUR/USD", price: "1.0842", change24h: "+0.1%", volume24h: "$1.2T", high: "1.0890", low: "1.0812" },
  { pair: "GBP/USD", price: "1.2714", change24h: "-0.2%", volume24h: "$420M", high: "1.2780", low: "1.2640" },
  { pair: "XAU/USD", price: "2,341.20", change24h: "+0.6%", volume24h: "$180B", high: "2,360", low: "2,310" },
];

export default function MarketsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Markets</h1>
        <p className="text-sm text-neutral-400">Daftar pasar dan pair yang tersedia.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">Pair</th>
              <th className="pb-2 font-normal">Price</th>
              <th className="pb-2 font-normal">24h Change</th>
              <th className="pb-2 font-normal">24h Volume</th>
              <th className="pb-2 font-normal">24h High</th>
              <th className="pb-2 font-normal">24h Low</th>
            </tr>
          </thead>
          <tbody>
            {markets.map((m) => (
              <tr key={m.pair} className="border-t border-neutral-800">
                <td className="py-3 text-white">{m.pair}</td>
                <td className="py-3 text-white">{m.price}</td>
                <td className={`py-3 ${m.change24h.startsWith("+") ? "text-green-400" : "text-red-400"}`}>{m.change24h}</td>
                <td className="py-3">{m.volume24h}</td>
                <td className="py-3">{m.high}</td>
                <td className="py-3">{m.low}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
