"use client";
export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Security</h1>
        <p className="text-sm text-neutral-400">Pengaturan keamanan akun.</p>
      </div>
      <div className='space-y-3'><div className='text-sm text-neutral-400'>2FA</div>
<div className='text-sm text-neutral-400'>Login Session</div>
<div className='text-sm text-neutral-400'>Change Password</div>
<div className='text-sm text-neutral-400'>Devices</div></div>
    </div>
  );
}