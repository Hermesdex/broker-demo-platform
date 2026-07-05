"use client";

const balances = [
  { currency: "USD", amount: "125,430.00", change: "+$1,240.50", positive: true },
  { currency: "BTC", amount: "1.245", change: "+0.032", positive: true },
  { currency: "ETH", amount: "15.2", change: "-0.45", positive: false },
  { currency: "SOL", amount: "420", change: "+12.5", positive: true },
];

const recentTx = [
  { id: "TX-001", type: "Deposit", method: "Bank Transfer", amount: "+$10,000", status: "Completed", date: "2026-07-05" },
  { id: "TX-002", type: "Withdraw", method: "Crypto", amount: "-$2,500", status: "Completed", date: "2026-07-04" },
  { id: "TX-003", type: "Trade", method: "BTC/USDT", amount: "+$340", status: "Settled", date: "2026-07-04" },
  { id: "TX-004", type: "Transfer", method: "Internal", amount: "$5,000", status: "Completed", date: "2026-07-03" },
];

export function WalletPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Wallet</h1>
        <p className="text-sm text-neutral-400">Kelola saldo dan dompet Anda.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {balances.map((b) => (
          <div key={b.currency} className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
            <div className="text-xs text-neutral-500">{b.currency}</div>
            <div className="mt-1 text-xl font-semibold text-white">{b.amount}</div>
            <div className={`mt-1 text-xs ${b.positive ? "text-green-400" : "text-red-400"}`}>{b.change}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <a href="/member/deposit" className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4 hover:bg-neutral-800 transition">
          <h2 className="text-sm font-medium text-neutral-200">Deposit</h2>
          <p className="mt-1 text-xs text-neutral-500">Simulasi deposit demo.</p>
        </a>
        <a href="/member/withdraw" className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4 hover:bg-neutral-800 transition">
          <h2 className="text-sm font-medium text-neutral-200">Withdraw</h2>
          <p className="mt-1 text-xs text-neutral-500">Simulasi penarikan demo.</p>
        </a>
      </div>

      <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
        <h2 className="text-sm font-medium text-neutral-300">Recent Transactions</h2>
        <div className="mt-4 overflow-x-auto text-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-neutral-500">
                <th className="pb-2 font-normal">ID</th>
                <th className="pb-2 font-normal">Type</th>
                <th className="pb-2 font-normal">Method</th>
                <th className="pb-2 font-normal">Amount</th>
                <th className="pb-2 font-normal">Status</th>
                <th className="pb-2 font-normal">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentTx.map((tx) => (
                <tr key={tx.id} className="border-t border-neutral-800">
                  <td className="py-2 text-white">{tx.id}</td>
                  <td className="py-2">{tx.type}</td>
                  <td className="py-2">{tx.method}</td>
                  <td className={`py-2 ${tx.amount.startsWith("+") ? "text-green-400" : tx.amount.startsWith("-") ? "text-red-400" : "text-white"}`}>
                    {tx.amount}
                  </td>
                  <td className="py-2">
                    <span className="rounded-md border border-neutral-800 bg-neutral-950 px-2 py-0.5 text-xs text-neutral-300">{tx.status}</span>
                  </td>
                  <td className="py-2">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
