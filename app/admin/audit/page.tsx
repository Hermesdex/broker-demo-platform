"use client";

import { Table } from "@/components/tables/table";

const audit = [
  { id: "LOG-001", actor: "Admin", action: "APPROVE_DEPOSIT", target: "DEP-001", at: "2026-07-05 14:21" },
  { id: "LOG-002", actor: "System", action: "TRADE_FILLED", target: "ORD-001", at: "2026-07-05 13:01" },
  { id: "LOG-003", actor: "Admin", action: "REJECT_KYC", target: "KYC-003", at: "2026-07-04 09:12" },
  { id: "LOG-004", actor: "Bot", action: "PRICE_UPDATE", target: "BTC/USDT", at: "2026-07-05 13:05" },
];

const rows = audit.map((a) => [a.id, a.actor, a.action, a.target, a.at]);

export default function AuditAdmin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Audit</h1>
        <p className="text-sm text-neutral-400">Activity audit trail.</p>
      </div>
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              <th className="pb-2 font-normal">ID</th>
              <th className="pb-2 font-normal">Actor</th>
              <th className="pb-2 font-normal">Action</th>
              <th className="pb-2 font-normal">Target</th>
              <th className="pb-2 font-normal">At</th>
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
