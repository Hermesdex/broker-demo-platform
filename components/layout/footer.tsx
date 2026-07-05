import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950">
      <div className="mx-auto max-w-6xl px-6 py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <div className="text-sm font-semibold text-white">DEMOBROKER</div>
          <p className="mt-2 text-xs text-neutral-500">
            Enterprise-grade demo trading platform. Institutional liquidity. Real-time execution.
          </p>
        </div>
        <div>
          <div className="text-sm font-medium text-neutral-300">Platform</div>
          <ul className="mt-2 space-y-1 text-xs text-neutral-500">
            <li><Link href="/member/trade" className="hover:text-white">Trading</Link></li>
            <li><Link href="/member/wallet" className="hover:text-white">Wallet</Link></li>
            <li><Link href="/member/dashboard" className="hover:text-white">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-medium text-neutral-300">Legal</div>
          <ul className="mt-2 space-y-1 text-xs text-neutral-500">
            <li><Link href="/legal/terms" className="hover:text-white">Terms</Link></li>
            <li><Link href="/legal/privacy" className="hover:text-white">Privacy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
