"use client";
export default function EconomicCalendarPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Economic Calendar</h1>
        <p className="text-sm text-neutral-400">Jadwal event ekonomi.</p>
      </div>
      <div className='overflow-x-auto text-sm text-neutral-400'><pre>Date | Event | Country | Impact | Forecast
-- | -- | -- | -- | --</pre></div>
    </div>
  );
}