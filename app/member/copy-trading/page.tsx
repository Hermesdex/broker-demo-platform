"use client";
export default function CopyTradingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Copy Trading</h1>
        <p className="text-sm text-neutral-400">Mirror strategi trader unggulan.</p>
      </div>
      <div className='overflow-x-auto text-sm text-neutral-400'><pre>Trader | ROI | Win Rate | Copiers
-- | -- | -- | --</pre></div>
    </div>
  );
}