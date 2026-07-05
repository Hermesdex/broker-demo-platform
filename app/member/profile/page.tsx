"use client";
export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-sm text-neutral-400">Profil akun Anda.</p>
      </div>
      <div className='max-w-sm space-y-3'><div className='text-sm text-neutral-400'>Nama</div>
<div className='text-sm text-neutral-400'>Email</div>
<div className='text-sm text-neutral-400'>Telepon</div>
<div className='text-sm text-neutral-400'>Alamat</div></div>
    </div>
  );
}