"use client";
export default function ReferralsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Referrals</h1>
        <p className="text-sm text-neutral-400">Program referal dan hadiah.</p>
      </div>
      <div className='grid gap-4 sm:grid-cols-3'><div className='text-xl font-semibold text-white'>Total Referral</div><div className='text-xs text-neutral-500'>total referral</div>
<div className='text-xl font-semibold text-white'>Active Referral</div><div className='text-xs text-neutral-500'>active referral</div>
<div className='text-xl font-semibold text-white'>Earnings</div><div className='text-xs text-neutral-500'>earnings</div></div>
    </div>
  );
}