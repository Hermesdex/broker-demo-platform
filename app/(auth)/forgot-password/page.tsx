"use client";
import { useState } from "react";

export default function Forgot PasswordPage() {
  const [form, setForm] = useState({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    alert("Forgot Password demo submit");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="text-xl font-semibold">Forgot Password</h1>
        <p className="text-sm text-neutral-400">Kirim link reset password ke email Anda.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm">
          <span className="text-neutral-300">Input</span>
          <input
            className="mt-1 w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-white"
            value={form.value ?? ""}
            onChange={(e) => setForm({ ...form, value: e.target.value })}
          />
        </label>
        <button type="submit" className="w-full rounded-md bg-white px-4 py-2 text-sm font-medium text-black">
          Submit
        </button>
      </form>
    </div>
  );
}
