"use client";
export default function SignalsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Signals</h1>
        <p className="text-sm text-neutral-400">Sinyal trading demo.</p>
      </div>
      <div className='overflow-x-auto text-sm text-neutral-400'><pre>Pair | Signal | Confidence | Time
-- | -- | -- | --</pre></div>
    </div>
  );
}