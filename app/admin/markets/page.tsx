"use client";

import { Table } from "@/components/tables/table";

const markets = [
  { pair: "BTC/USDT", status: "Active", leverage: "100x", minOrder: "0.001", fee: "0.05%" },
  { pair: "ETH/USDT", status: "Active", leverage: "100x", minOrder: "0.01", fee: "0.05%" },
  { pair: "SOL/USDT", status: "Active", leverage: "50x", minOrder: "0.1", fee: "0.08%" },
  { pair: "XAU/USD", status: "Maintenance", leverage: "200x", minOrder: "0.01", fee: "0.03%" },
];

const rows = markets.map((m) => [m.pair, m.status, m.leverage, m.minOrder, m.fee]);

export default function MarketsAdmin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Markets</h1>
        <p className="text-sm text-neutral-400">Kelola pasar trading.</p>
      </div>
      <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">Pair</th>
              <th className="pb-2 font-normal">Status</th>
              <th className="pb-2 font-normal">Leverage</th>
              <th className="pb-2 font-normal">Min Order</th>
              <th className="pb-2 font-normal">Fee</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-neutral-800">
                {r.map((c, j) => (
                  <td key={j} className="py-2">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
