"use client";

import { useState } from "react";

const methods = ["Bank Transfer", "Crypto Wallet", "E-Wallet"];

export function DepositPage() {
  const [method, setMethod] = useState("Bank Transfer");
  const [amount, setAmount] = useState("");
  const [ref, setRef] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Deposit demo ${method} ${amount}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Deposit</h1>
        <p className="text-sm text-neutral-400">Simulasi deposit untuk akun demo.</p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-sm space-y-4">
        <label className="block text-sm">
          <span className="text-neutral-300">Metode</span>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white"
          >
            {methods.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-neutral-300">Jumlah (USD)</span>
          <input
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white"
            placeholder="0.00"
          />
        </label>
        <label className="block text-sm">
          <span className="text-neutral-300">Referensi</span>
          <input
            type="text"
            value={ref}
            onChange={(e) => setRef(e.target.value)}
            className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white"
            placeholder="Optional"
          />
        </label>
        <button type="submit" className="w-full rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200 transition">
          Deposit
        </button>
      </form>
    </div>
  );
}
