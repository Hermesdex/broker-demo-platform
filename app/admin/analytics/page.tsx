"use client";

import { Table } from "@/components/tables/table";
import { LineChart } from "@/components/charts/line-chart";

const metrics = [
  { label: "Total Users", value: "18,423" },
  { label: "Active Today", value: "3,210" },
  { label: "24h Volume", value: "$45.2M" },
  { label: "New Signups", value: "84" },
];

const series = Array.from({ length: 30 }, (_, i) => 40 + i * 0.8 + Math.sin(i * 0.5) * 3);

const topPairs = [
  { pair: "BTC/USDT", volume: "$2.1B", trades: 14200, avgSize: "0.12" },
  { pair: "ETH/USDT", volume: "$840M", trades: 9800, avgSize: "1.4" },
  { pair: "XAU/USD", volume: "$180B", trades: 6200, avgSize: "1.8" },
  { pair: "EUR/USD", volume: "$1.2T", trades: 5400, avgSize: "100k" },
];

export default function AnalyticsAdmin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Analytics</h1>
        <p className="text-sm text-neutral-400">Metrik performa platform.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
            <div className="text-xs text-neutral-500">{m.label}</div>
            <div className="mt-1 text-xl font-semibold text-white">{m.value}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <h2 className="text-sm font-medium text-neutral-300">Volume Trend</h2>
          <div className="mt-3">
            <LineChart data={series.map((v, i) => ({ x: i, y: v }))} width={600} height={220} colorIndex={2} />
          </div>
        </div>
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <h2 className="text-sm font-medium text-neutral-300">Top Pairs</h2>
          <div className="mt-3 overflow-x-auto text-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs text-neutral-500">
                  <th className="pb-2 font-normal">Pair</th>
                  <th className="pb-2 font-normal">Volume</th>
                  <th className="pb-2 font-normal">Trades</th>
                  <th className="pb-2 font-normal">Avg Size</th>
                </tr>
              </thead>
              <tbody>
                {topPairs.map((tp) => (
                  <tr key={tp.pair} className="border-t border-neutral-800">
                    <td className="py-2 text-white">{tp.pair}</td>
                    <td className="py-2">{tp.volume}</td>
                    <td className="py-2">{tp.trades}</td>
                    <td className="py-2">{tp.avgSize}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
