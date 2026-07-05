"use client";

import { Table } from "@/components/tables/table";

const pending = [
  { id: "ORD-002", time: "13:05", pair: "ETH/USDT", type: "Limit", side: "Sell", price: "3,410.00", amount: "2.50" },
  { id: "ORD-004", time: "13:18", pair: "BTC/USDT", type: "Stop Loss", side: "Sell", price: "63,800.00", amount: "0.50" },
];

export default function PendingOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Pending Orders</h1>
        <p className="text-sm text-neutral-400">Order yang menunggu eksekusi.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">Order ID</th>
              <th className="pb-2 font-normal">Time</th>
              <th className="pb-2 font-normal">Pair</th>
              <th className="pb-2 font-normal">Type</th>
              <th className="pb-2 font-normal">Side</th>
              <th className="pb-2 font-normal">Price</th>
              <th className="pb-2 font-normal">Amount</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((o) => (
              <tr key={o.id} className="border-t border-neutral-800">
                <td className="py-2 text-white">{o.id}</td>
                <td className="py-2">{o.time}</td>
                <td className="py-2">{o.pair}</td>
                <td className="py-2">{o.type}</td>
                <td className={`py-2 ${o.side === "Buy" ? "text-green-400" : "text-red-400"}`}>{o.side}</td>
                <td className="py-2">{o.price}</td>
                <td className="py-2">{o.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
