"use client";
export default function APIKeysPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">API Keys</h1>
        <p className="text-sm text-neutral-400">Kelola API keys untuk integrasi.</p>
      </div>
      <div className='max-w-sm space-y-3'><div className='text-sm text-neutral-400'>Label</div>
<div className='text-sm text-neutral-400'>Permissions</div>
<div className='text-sm text-neutral-400'>Expired</div></div>
    </div>
  );
}