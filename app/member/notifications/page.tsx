"use client";
export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Notifications</h1>
        <p className="text-sm text-neutral-400">Preferensi notifikasi.</p>
      </div>
      <div className='space-y-3'><div className='text-sm text-neutral-400'>Email</div>
<div className='text-sm text-neutral-400'>SMS</div>
<div className='text-sm text-neutral-400'>Push</div>
<div className='text-sm text-neutral-400'>Trade Alerts</div></div>
    </div>
  );
}