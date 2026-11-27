"use client";

import React from "react";
import type { CohortCell } from "@/types/dashboard";
import { formatNumberID, formatPct } from "@/lib/formatters";

interface CohortHeatmapProps {
  cells: CohortCell[];
}

const LIMIT_TIERS = [
  "Rendah (<=50K)",
  "Menengah Bawah (50K–140K)",
  "Menengah Atas (140K–240K)",
  "Tinggi (>240K)",
];

const PAY_STATUSES = [
  { key: "Tidak Aktif (-2)", short: "Tidak Aktif (-2)" },
  { key: "Lunas Penuh (-1)", short: "Lunas Penuh (-1)" },
  { key: "Revolving Tepat Waktu (0)", short: "Revolving (0)" },
  { key: "Terlambat 1 Bulan (1)", short: "Telat 1 Bln (1)" },
  { key: "Terlambat 2+ Bulan (2+)", short: "Telat 2+ Bln (2+)" },
];

function getCellStyle(rate: number, clients: number): string {
  if (clients === 0) return "bg-slate-900/50 text-slate-600 border-slate-800/60";
  if (rate >= 60) return "bg-rose-500/30 text-rose-100 border-rose-500/45";
  if (rate >= 35) return "bg-orange-500/25 text-orange-100 border-orange-500/40";
  if (rate >= 22) return "bg-amber-500/20 text-amber-100 border-amber-500/35";
  if (rate >= 13) return "bg-sky-500/15 text-sky-100 border-sky-500/30";
  return "bg-emerald-500/15 text-emerald-100 border-emerald-500/30";
}

export default function CohortHeatmap({ cells }: CohortHeatmapProps) {
  const cellMap = new Map<string, CohortCell>();
  for (const c of cells) {
    cellMap.set(`${c.limit_tier}__${c.recent_pay_status}`, c);
  }

  return (
    <div className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5 flex flex-col justify-between">
      <div className="mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-100">
            Matriks Risiko Cohort: Tier Credit Limit × Status Pembayaran Terkini (M1)
          </h3>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/25">
            Default Rate &amp; Jumlah Nasabah
          </span>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Nasabah dengan status <span className="text-rose-300 font-medium">Terlambat 2+ Bulan</span> mencatat Default Rate ~69%–71% secara konsisten di seluruh tier limit kredit.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-1.5 text-xs">
          <thead>
            <tr>
              <th className="text-left text-[11px] font-semibold text-slate-400 px-2 py-1.5 min-w-[155px]">
                Tier Credit Limit
              </th>
              {PAY_STATUSES.map((ps) => (
                <th
                  key={ps.key}
                  className="text-center text-[11px] font-semibold text-slate-300 px-2 py-1.5 min-w-[100px]"
                >
                  {ps.short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LIMIT_TIERS.map((lt) => (
              <tr key={lt}>
                <td className="text-xs font-medium text-slate-200 px-2 py-2 bg-[#131D33] rounded-lg border border-slate-800/80">
                  {lt}
                </td>
                {PAY_STATUSES.map((ps) => {
                  const cell = cellMap.get(`${lt}__${ps.key}`);
                  const rate = cell?.default_rate_pct ?? 0;
                  const clients = cell?.clients ?? 0;
                  const defaults = cell?.defaults ?? 0;
                  return (
                    <td
                      key={ps.key}
                      className={`rounded-lg border px-2 py-2.5 text-center transition-colors ${getCellStyle(
                        rate,
                        clients
                      )}`}
                    >
                      {clients > 0 ? (
                        <div>
                          <div className="text-sm font-bold tabular-nums">
                            {formatPct(rate)}
                          </div>
                          <div className="text-[10px] opacity-80 tabular-nums mt-0.5">
                            {formatNumberID(defaults)} / {formatNumberID(clients)}
                          </div>
                        </div>
                      ) : (
                        <span className="text-[11px]">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
        <span className="font-medium text-slate-300">Skala Risiko:</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/40 border border-emerald-500/60" />
          &lt;13%
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-sky-500/40 border border-sky-500/60" />
          13%–21,9%
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-amber-500/40 border border-amber-500/60" />
          22%–34,9%
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-orange-500/45 border border-orange-500/70" />
          35%–59,9%
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-rose-500/50 border border-rose-500/80" />
          ≥60%
        </span>
      </div>
    </div>
  );
}
