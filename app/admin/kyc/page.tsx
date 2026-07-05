"use client";

import { Table } from "@/components/tables/table";

const kycQueue = [
  { id: "KYC-001", user: "Alice Tan", type: "Passport", submitted: "2026-07-05", status: "Verified" },
  { id: "KYC-002", user: "Bryan Lee", type: "National ID", submitted: "2026-07-04", status: "Pending" },
  { id: "KYC-003", user: "Charlie Ng", type: "Passport", submitted: "2026-07-03", status: "Rejected" },
];

const rows = kycQueue.map((k) => [k.id, k.user, k.type, k.submitted, k.status]);

export default function KYCReviewAdmin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">KYC Review</h1>
        <p className="text-sm text-neutral-400">Review dokumen KYC.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">ID</th>
              <th className="pb-2 font-normal">User</th>
              <th className="pb-2 font-normal">Type</th>
              <th className="pb-2 font-normal">Submitted</th>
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
