export default function FAQPage() {
  const items = [
    { q: "Apakah ini uang asli?", a: "Tidak, ini adalah platform demo dengan simulated balance." },
    { q: "Market apa saja tersedia?", a: "Crypto, forex, stocks, dan commodities." },
    { q: "Apakah ada mobile app?", a: "Saat ini responsive web app, native app coming soon." },
    { q: "Bagaimana cara reset balance?", a: "Gunakan tombol reset di halaman wallet." },
  ];

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 space-y-6">
      <h1 className="text-3xl font-semibold text-white text-center">Frequently Asked Questions</h1>
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.q} className="group rounded-lg border border-neutral-800 bg-neutral-900/60 px-4 py-3 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-neutral-200">
              {item.q}
              <span className="transition group-open:rotate-180 text-neutral-500">▾</span>
            </summary>
            <p className="mt-2 text-sm text-neutral-400">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
