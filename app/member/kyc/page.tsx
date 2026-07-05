"use client";
export default function KYCPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">KYC</h1>
        <p className="text-sm text-neutral-400">Verifikasi identitas akun Anda.</p>
      </div>
      <div className='max-w-sm space-y-3'><div className='text-sm text-neutral-400'>Nama</div>
<div className='text-sm text-neutral-400'>No KTP</div>
<div className='text-sm text-neutral-400'>Upload Dokumen</div></div>
    </div>
  );
}