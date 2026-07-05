"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/member/dashboard");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="text-xl font-semibold">Buat Akun</h1>
        <p className="text-sm text-neutral-400">
          Daftar untuk mengakses demo trading.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm">
          <span className="text-neutral-300">Nama Lengkap</span>
          <input
            type="text"
            required
            className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-600 outline-none focus:border-neutral-600"
            placeholder="Nama Anda"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          />
        </label>
        <label className="block text-sm">
          <span className="text-neutral-300">Email</span>
          <input
            type="email"
            required
            className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-600 outline-none focus:border-neutral-600"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>
        <label className="block text-sm">
          <span className="text-neutral-300">Password</span>
          <input
            type="password"
            required
            className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-600 outline-none focus:border-neutral-600"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200 transition"
        >
          Daftar
        </button>
      </form>
      <p className="text-center text-sm text-neutral-500">
        Sudah punya akun?{" "}
        <Link href="/login" className="text-neutral-300 underline underline-offset-4">
          Masuk
        </Link>
      </p>
    </div>
  );
}
