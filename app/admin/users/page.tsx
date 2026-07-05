"use client";

import { Table } from "@/components/tables/table";

const users = [
  { id: "USR-001", name: "Alice Tan", email: "alice@example.com", role: "Member", kyc: "Verified", status: "Active" },
  { id: "USR-002", name: "Bryan Lee", email: "bryan@example.com", role: "Member", kyc: "Pending", status: "Active" },
  { id: "USR-003", name: "Charlie Ng", email: "charlie@example.com", role: "Trader", kyc: "Verified", status: "Suspended" },
  { id: "USR-004", name: "Diana Lim", email: "diana@example.com", role: "Member", kyc: "Verified", status: "Active" },
];

const rows = users.map((u) => [
  u.id,
  u.name,
  u.email,
  u.role,
  u.kyc,
  u.status,
]);

export default function UsersAdmin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Users</h1>
        <p className="text-sm text-neutral-400">Kelola pengguna.</p>
      </div>
      <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">ID</th>
              <th className="pb-2 font-normal">Name</th>
              <th className="pb-2 font-normal">Email</th>
              <th className="pb-2 font-normal">Role</th>
              <th className="pb-2 font-normal">KYC</th>
              <th className="pb-2 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-neutral-800">
                {r.map((c, j) => (
                  <td key={j} className="py-2">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
