import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="text-center space-y-6">
              <span className="inline-block rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 text-xs text-neutral-400">
                Enterprise Demo Platform
              </span>
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Institutional-Grade{" "}
                <span className="bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
                  Trading
                </span>
              </h1>
              <p className="mx-auto max-w-2xl text-neutral-400 text-lg">
                Experience institutional-grade liquidity, real-time execution, and advanced
                risk tools across crypto, forex, stocks, and commodities.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Link
                  href="/member/dashboard"
                  className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-neutral-200 transition"
                >
                  Start Trading
                </Link>
                <Link
                  href="/pricing"
                  className="rounded-md border border-neutral-700 bg-neutral-900 px-5 py-2.5 text-sm font-medium text-neutral-200 hover:bg-neutral-800 transition"
                >
                  Learn More
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 pt-12 text-center">
                {[
                  { value: "18K+", label: "Traders" },
                  { value: "$45M+", label: "24h Volume" },
                  { value: "500+", label: "Assets" },
                  { value: "99.7%", label: "Uptime" },
                ].map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="text-2xl font-semibold text-white">{item.value}</div>
                    <div className="text-xs text-neutral-500">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
