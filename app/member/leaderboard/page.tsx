"use client";
export default function LeaderboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Leaderboard</h1>
        <p className="text-sm text-neutral-400">Peringkat trader demo.</p>
      </div>
      <div className='overflow-x-auto text-sm text-neutral-400'><pre>Rank | User | ROI | Win Rate | Trades
-- | -- | -- | -- | --</pre></div>
    </div>
  );
}