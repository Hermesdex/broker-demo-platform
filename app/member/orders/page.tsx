"use client";

import { Table } from "@/components/tables/table";

const orders = [
  { id: "ORD-001", time: "13:01", pair: "BTC/USDT", type: "Market", side: "Buy", price: "64,220.00", amount: "0.12", status: "Filled" },
  { id: "ORD-002", time: "13:05", pair: "ETH/USDT", type: "Limit", side: "Sell", price: "3,410.00", amount: "2.50", status: "Open" },
  { id: "ORD-003", time: "13:12", pair: "XAU/USD", type: "Market", side: "Buy", price: "2,345.00", amount: "1.00", status: "Filled" },
  { id: "ORD-004", time: "13:18", pair: "BTC/USDT", type: "Stop Loss", side: "Sell", price: "63,800.00", amount: "0.50", status: "Pending" },
];

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Orders</h1>
        <p className="text-sm text-neutral-400">Semua order Anda.</p>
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
              <th className="pb-2 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-neutral-800">
                <td className="py-2 text-white">{o.id}</td>
                <td className="py-2">{o.time}</td>
                <td className="py-2">{o.pair}</td>
                <td className="py-2">{o.type}</td>
                <td className={`py-2 ${o.side === "Buy" ? "text-green-400" : "text-red-400"}`}>{o.side}</td>
                <td className="py-2">{o.price}</td>
                <td className="py-2">{o.amount}</td>
                <td className="py-2">
                  <span className={`rounded-md border px-2 py-0.5 text-xs ${
                    o.status === "Filled" ? "border-green-500/40 text-green-300" :
                    o.status === "Open" ? "border-blue-500/40 text-blue-300" :
                    "border-amber-500/40 text-amber-300"
                  }`}>{o.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
