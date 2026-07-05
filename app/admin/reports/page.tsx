"use client";

import { Table } from "@/components/tables/table";

const reports = [
  { id: "REP-001", name: "Daily Volume", format: "CSV", date: "2026-07-05", size: "1.2 MB" },
  { id: "REP-002", name: "User Activity", format: "PDF", date: "2026-07-04", size: "3.4 MB" },
  { id: "REP-003", name: "P&L Summary", format: "XLSX", date: "2026-07-03", size: "0.9 MB" },
];

const rows = reports.map((r) => [r.id, r.name, r.format, r.date, r.size]);

export default function ReportsAdmin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Reports</h1>
        <p className="text-sm text-neutral-400">Generate dan ekspor laporan.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">ID</th>
              <th className="pb-2 font-normal">Name</th>
              <th className="pb-2 font-normal">Format</th>
              <th className="pb-2 font-normal">Date</th>
              <th className="pb-2 font-normal">Size</th>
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
