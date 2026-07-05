"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [role, setRole] = useState<"member" | "admin">("member");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    router.push(role === "admin" ? "/admin/dashboard" : "/member/dashboard");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="text-xl font-semibold">Masuk</h1>
        <p className="text-sm text-neutral-400">Masuk ke akun broker demo Anda.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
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
        <div className="grid grid-cols-2 gap-2 rounded-md border border-neutral-800 bg-neutral-900/60 p-1">
          <button
            type="button"
            onClick={() => setRole("member")}
            className={`rounded-md py-1.5 text-xs font-medium transition ${role === "member" ? "bg-white text-black" : "text-neutral-300 hover:text-white"}`}
          >
            Member
          </button>
          <button
            type="button"
            onClick={() => setRole("admin")}
            className={`rounded-md py-1.5 text-xs font-medium transition ${role === "admin" ? "bg-white text-black" : "text-neutral-300 hover:text-white"}`}
          >
            Admin
          </button>
        </div>
        <button
          type="submit"
          className="w-full rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200 transition"
        >
          Masuk
        </button>
      </form>
      <p className="text-center text-sm text-neutral-500">
        Belum punya akun?{" "}
        <Link href="/register" className="text-neutral-300 underline underline-offset-4">
          Daftar
        </Link>
      </p>
    </div>
  );
}
