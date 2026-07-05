"use client";

import { ReactNode } from "react";

type TableProps = {
  headers: string[];
  rows: (string | number | ReactNode)[][];
  title?: string;
};

export function Table({ headers, rows, title }: TableProps) {
  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
      {title && <h2 className="text-sm font-medium text-neutral-300 mb-3">{title}</h2>}
      <div className="overflow-x-auto text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-neutral-500">
              {headers.map((h) => (
                <th key={h} className="pb-2 font-normal">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t border-neutral-800">
                {row.map((cell, j) => (
                  <td key={j} className="py-2 text-neutral-300">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
