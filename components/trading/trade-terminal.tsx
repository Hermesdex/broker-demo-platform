"use client";

import { useMemo, useState } from "react";
import { LineChart } from "@/components/charts/line-chart";
import { Table } from "@/components/tables/table";

const PAIRS = ["BTC/USDT", "ETH/USDT", "EUR/USD", "GBP/USD", "XAU/USD", "SOL/USDT"];
const TYPES = ["Market", "Limit", "Stop Loss", "Take Profit"];

type OrderRow = { time: string; pair: string; side: "Buy" | "Sell"; price: string; amount: string };

export function TradeTerminal() {
  const [pair, setPair] = useState("BTC/USDT");
  const [type, setType] = useState("Market");
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [trades, setTrades] = useState<OrderRow[]>([
    { time: "13:01", pair: "BTC/USDT", side: "Buy", price: "64,220.00", amount: "0.1200" },
    { time: "13:05", pair: "ETH/USDT", side: "Sell", price: "3,410.00", amount: "2.50" },
    { time: "13:12", pair: "XAU/USD", side: "Buy", price: "2,345.00", amount: "1.00" },
  ]);

  const livePrice = useMemo(() => {
    const base = {
      "BTC/USDT": 64231.5,
      "ETH/USDT": 3412.8,
      "EUR/USD": 1.0842,
      "GBP/USD": 1.2714,
      "XAU/USD": 2341.2,
      "SOL/USDT": 142.6,
    };
    return (
      (base[pair as keyof typeof base] ?? 100) +
      (Math.sin(Date.now() / 1000 + pair.length * 10) * 0.002 * (base[pair as keyof typeof base] ?? 100))
    );
  }, [pair]);

  const series = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => {
        const t = i / 60;
        const trend = 64200 + t * 200;
        const noise = Math.sin(t * 20 + pair.length) * 80 + Math.cos(t * 40) * 40;
        return trend + noise;
      }),
    [pair]
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const row: OrderRow = {
      time,
      pair,
      side: side === "buy" ? "Buy" : "Sell",
      price: (type === "Market" ? livePrice.toFixed(2) : price || livePrice.toFixed(2)),
      amount,
    };
    setTrades((prev) => [row, ...prev.slice(0, 9)]);
    setStatus(`Order executed: ${row.side} ${row.amount} ${pair} @ ${row.pair.startsWith("XAU") ? "$" : ""}${row.price}`);
    setAmount("");
    setTimeout(() => setStatus(null), 2500);
  };

  const bids = useMemo(() => Array.from({ length: 5 }, (_, i) => ({ p: (livePrice - 20 - i * 10).toFixed(2), v: (Math.random() * 1.8).toFixed(4) })), [livePrice]);
  const asks = useMemo(() => Array.from({ length: 5 }, (_, i) => ({ p: (livePrice + 20 + i * 10).toFixed(2), v: (Math.random() * 1.8).toFixed(4) })), [livePrice]);

  return (
    <div className="space-y-6">
      {status && (
        <div className="rounded-lg border border-green-500/40 bg-green-500/10 px-4 py-3 text-sm text-green-300">
          {status}
        </div>
      )}
      <form onSubmit={submit} className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4 lg:col-span-1">
          <h2 className="text-sm font-medium text-neutral-300">Order</h2>
          <div className="mt-4 space-y-3">
            <label className="block text-sm">
              <span className="text-neutral-300">Pair</span>
              <select value={pair} onChange={(e) => setPair(e.target.value)} className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white">
                {PAIRS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-neutral-300">Jenis Order</span>
              <select value={type} onChange={(e) => setType(e.target.value)} className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white">
                {TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="text-neutral-300">Side</span>
              <div className="mt-1 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setSide("buy")} className={`rounded-md py-2 text-sm font-medium transition ${side === "buy" ? "bg-green-500 text-black" : "border border-neutral-800 bg-neutral-950 text-neutral-300 hover:bg-neutral-800"}`}>
                  Buy
                </button>
                <button type="button" onClick={() => setSide("sell")} className={`rounded-md py-2 text-sm font-medium transition ${side === "sell" ? "bg-red-500 text-black" : "border border-neutral-800 bg-neutral-950 text-neutral-300 hover:bg-neutral-800"}`}>
                  Sell
                </button>
              </div>
            </label>
            {type !== "Market" && (
              <label className="block text-sm">
                <span className="text-neutral-300">Harga</span>
                <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white" placeholder="0.00" />
              </label>
            )}
            <label className="block text-sm">
              <span className="text-neutral-300">Jumlah</span>
              <input type="text" value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white" placeholder="0.00" />
            </label>
            <button type="submit" className="w-full rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200 transition">
              {side === "buy" ? "Buy" : "Sell"} {pair.split("/")[0]}
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-neutral-300">{pair}</h2>
            <div className="text-xl font-semibold text-white">
              {(pair.startsWith("XAU") ? "$" : "") + livePrice.toFixed(2)}
            </div>
          </div>
          <div className="mt-4">
            <LineChart data={series.map((y, i) => ({ x: i, y }))} width={640} height={220} colorIndex={pair.includes("BTC") ? 1 : pair.includes("ETH") ? 2 : 0} />
          </div>
          <div className="mt-4 overflow-x-auto">
            <Table
              title="Order Book"
              headers={["Bid", "Size", "Ask", "Size"]}
              rows={bids.map((b, i) => [
                <span key={b.p} className="text-green-400">{b.p}</span>,
                b.v,
                <span key={asks[i]?.p} className="text-red-400">{asks[i]?.p}</span>,
                asks[i]?.v ?? "",
              ])}
            />
          </div>
        </div>
      </form>

      <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
        <h2 className="text-sm font-medium text-neutral-300 mb-3">Recent Trades</h2>
        <div className="overflow-x-auto text-sm">
          <Table
            headers={["Time", "Pair", "Side", "Price", "Amount"]}
            rows={trades.map((r) => [
              <span key={r.time + r.pair} className="text-white">{r.time}</span>,
              r.pair,
              <span key={r.time + r.side} className={r.side === "Buy" ? "text-green-400" : "text-red-400"}>{r.side}</span>,
              <span key={r.time + r.price} className="text-white">{r.price}</span>,
              r.amount,
            ])}
          />
        </div>
      </div>
    </div>
  );
}
