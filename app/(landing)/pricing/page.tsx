export default function PricingPage() {
  const plans = [
    { name: "Starter", price: "$0", features: ["1 Demo Account", "Basic Charts", "5 Open Positions"] },
    { name: "Pro", price: "$29", features: ["5 Demo Accounts", "Advanced Charts", "Unlimited Positions", "AI Analysis"] },
    { name: "Institutional", price: "$99", features: ["Unlimited Accounts", "API Access", "Dedicated Support", "Custom Reports"] },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-semibold text-white">Pricing</h1>
        <p className="text-neutral-400">Pilih paket demo yang sesuai kebutuhan Anda.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.name} className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-6">
            <div className="text-sm font-medium text-neutral-300">{plan.name}</div>
            <div className="mt-2 text-3xl font-semibold text-white">{plan.price}<span className="text-sm text-neutral-500">/mo</span></div>
            <ul className="mt-4 space-y-2 text-sm text-neutral-400">
              {plan.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <a
              href="/register"
              className="mt-6 block w-full rounded-md bg-white px-4 py-2 text-center text-sm font-medium text-black hover:bg-neutral-200 transition"
            >
              Get Started
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
