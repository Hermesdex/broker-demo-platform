"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LineChart } from "@/components/charts/line-chart";

function genSeries(base: number, len: number) {
  let b = base;
  return Array.from({ length: len }, () => {
    b = b + (Math.random() - 0.48) * base * 0.015;
    return b;
  });
}

type TradeRow = {
  time: string;
  pair: string;
  side: "Buy" | "Sell";
  price: string;
  amount: string;
};

export default function MemberDashboard() {
  const stats = [
    { label: "Saldo", value: "$125,430.00" },
    { label: "P&L Hari Ini", value: "+$1,240.50", positive: true },
    { label: "Open Positions", value: "12" },
    { label: "Win Rate", value: "68.2%" },
  ];

  const [chartPair, setChartPair] = useState("BTC/USDT");
  const series = useMemo(() => genSeries(64200, 60), [chartPair]);

  const [pendingOrders] = useState<TradeRow[]>([
    { time: "13:01", pair: "BTC/USDT", side: "Buy", price: "64,220.00", amount: "0.1200" },
    { time: "13:05", pair: "ETH/USDT", side: "Sell", price: "3,410.00", amount: "2.50" },
    { time: "13:12", pair: "XAU/USD", side: "Buy", price: "2,345.00", amount: "1.00" },
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-neutral-400">Ringkasan akun dan aktivitas trading Anda.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
            <div className="text-xs text-neutral-500">{item.label}</div>
            <div className={`mt-1 text-xl font-semibold ${item.positive ? "text-green-400" : "text-white"}`}>{item.value}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-neutral-300">Market Overview</h2>
            <select
              value={chartPair}
              onChange={(e) => setChartPair(e.target.value)}
              className="rounded-md border border-neutral-800 bg-neutral-950 px-2 py-1 text-xs text-white"
            >
              <option>BTC/USDT</option>
              <option>ETH/USDT</option>
              <option>XAU/USD</option>
              <option>EUR/USD</option>
            </select>
          </div>
          <div className="mt-3">
            <LineChart
              data={series.map((y, i) => ({ x: i, y }))}
              width={640}
              height={220}
              colorIndex={chartPair.includes("BTC") ? 1 : chartPair.includes("ETH") ? 2 : 0}
            />
          </div>
        </div>

        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <h2 className="text-sm font-medium text-neutral-300">Aksi Cepat</h2>
          <div className="mt-4 grid grid-cols-1 gap-3">
            {[
              { href: "/member/trade", label: "Trade Sekarang" },
              { href: "/member/wallet", label: "Deposit / Withdraw" },
              { href: "/member/orders", label: "Riwayat Orders" },
              { href: "/member/positions", label: "Open Positions" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-200 hover:bg-neutral-800 transition"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <h2 className="text-sm font-medium text-neutral-300">Pending Orders</h2>
          <div className="mt-3 text-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs text-neutral-500">
                    <th className="pb-2 font-normal">Time</th>
                    <th className="pb-2 font-normal">Pair</th>
                    <th className="pb-2 font-normal">Side</th>
                    <th className="pb-2 font-normal">Price</th>
                    <th className="pb-2 font-normal">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingOrders.map((r) => (
                    <tr key={r.time + r.pair} className="border-t border-neutral-800">
                      <td className="py-2 text-white">{r.time}</td>
                      <td className="py-2">{r.pair}</td>
                      <td className={`py-2 ${r.side === "Buy" ? "text-green-400" : "text-red-400"}`}>{r.side}</td>
                      <td className="py-2">{r.price}</td>
                      <td className="py-2">{r.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
          <h2 className="text-sm font-medium text-neutral-300">Watchlist</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
            <WatchlistItem pair="BTC/USDT" price="64,231.50" change="+1.2%" positive />
            <WatchlistItem pair="ETH/USDT" price="3,412.80" change="-0.4%" positive={false} />
            <WatchlistItem pair="EUR/USD" price="1.0842" change="+0.1%" positive />
            <WatchlistItem pair="XAU/USD" price="2,341.20" change="+0.6%" positive />
          </div>
        </div>
      </div>
    </div>
  );
}

function WatchlistItem({ pair, price, change, positive }: { pair: string; price: string; change: string; positive: boolean }) {
  return (
    <div className="rounded-md border border-neutral-800 bg-neutral-950 p-3">
      <div className="flex items-center justify-between text-neutral-300">
        <span className="text-xs">{pair}</span>
        <span className={`text-xs ${positive ? "text-green-400" : "text-red-400"}`}>{change}</span>
      </div>
      <div className="mt-1 text-white">{price}</div>
    </div>
  );
}
