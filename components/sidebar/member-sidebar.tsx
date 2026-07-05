"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/member/dashboard", label: "Dashboard" },
  { href: "/member/portfolio", label: "Portfolio" },
  { href: "/member/trade", label: "Trade" },
  { href: "/member/wallet", label: "Wallet" },
  { href: "/member/settings", label: "Settings" },
];

export function MemberSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-neutral-800 bg-neutral-950 lg:block">
      <div className="h-14 flex items-center px-6 border-b border-neutral-800">
        <span className="text-sm font-semibold text-white">DEMOBROKER</span>
      </div>
      <nav className="p-3 space-y-1">
        {links.map((item) => {
          const active = pathname === item.href || pathname?.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-md px-3 py-2 text-sm ${
                active ? "bg-neutral-900 text-white" : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
