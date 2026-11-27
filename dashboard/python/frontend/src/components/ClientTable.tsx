"use client";

import React from "react";
import { ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
import type { ClientRow } from "@/types/dashboard";
import {
  formatCurrencyFull,
  formatPct,
  getRiskBadgeClasses,
} from "@/lib/formatters";

interface ClientTableProps {
  rows: ClientRow[];
  total: number;
  page: number;
  totalPages: number;
  search: string;
  sortBy: string;
  sortDir: string;
  onSearchChange: (val: string) => void;
  onSortChange: (col: string) => void;
  onPageChange: (page: number) => void;
}

export default function ClientTable({
  rows,
  total,
  page,
  totalPages,
  search,
  sortBy,
  sortDir,
  onSearchChange,
  onSortChange,
  onPageChange,
}: ClientTableProps) {
  const renderSortBtn = (col: string, label: string) => (
    <button
      type="button"
      onClick={() => onSortChange(col)}
      className={`inline-flex items-center gap-1 hover:text-sky-300 transition-colors ${
        sortBy === col ? "text-sky-400" : "text-slate-400"
      }`}
    >
      <span>{label}</span>
      <ArrowUpDown className="w-3 h-3" />
    </button>
  );

  return (
    <section
      id="tabel"
      className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-100">
            Detail Profil Risiko Nasabah
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Menampilkan{" "}
            <span className="text-slate-200 font-medium">
              {new Intl.NumberFormat("id-ID").format(total)}
            </span>{" "}
            nasabah sesuai filter aktif ({sortDir === "desc" ? "urut tertinggi" : "urut terendah"})
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari ID Nasabah..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#0B1120] border border-slate-700/80 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider">
              <th className="py-2.5 px-3">{renderSortBtn("ID", "ID")}</th>
              <th className="py-2.5 px-3 text-slate-400">Segmen Risiko</th>
              <th className="py-2.5 px-3">
                {renderSortBtn("LIMIT_BAL", "Credit Limit")}
              </th>
              <th className="py-2.5 px-3">
                {renderSortBtn("BILL_AMT1", "Tagihan M1")}
              </th>
              <th className="py-2.5 px-3">
                {renderSortBtn("PAY_AMT1", "Bayar M1")}
              </th>
              <th className="py-2.5 px-3">
                {renderSortBtn("avg_utilization", "Utilisasi")}
              </th>
              <th className="py-2.5 px-3 text-slate-400">Status Terkini</th>
              <th className="py-2.5 px-3">
                {renderSortBtn("delinquent_months_count", "Bln Tunggak")}
              </th>
              <th className="py-2.5 px-3">
                {renderSortBtn("default_next_month", "Hasil Aktual")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="py-8 text-center text-slate-400 text-xs"
                >
                  Tidak ada data nasabah yang sesuai dengan filter atau pencarian.
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr
                  key={r.id}
                  className="hover:bg-slate-800/35 transition-colors"
                >
                  <td className="py-2.5 px-3 font-mono text-slate-200 tabular-nums">
                    #{r.id}
                  </td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium ${getRiskBadgeClasses(
                        r.risk_segment
                      )}`}
                    >
                      {r.risk_segment}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-200 tabular-nums">
                    {formatCurrencyFull(r.limit_bal)}
                  </td>
                  <td className="py-2.5 px-3 text-slate-300 tabular-nums">
                    {formatCurrencyFull(r.bill_amt1)}
                  </td>
                  <td className="py-2.5 px-3 text-slate-300 tabular-nums">
                    {formatCurrencyFull(r.pay_amt1)}
                  </td>
                  <td className="py-2.5 px-3 tabular-nums">
                    <span
                      className={
                        r.avg_utilization_pct >= 75
                          ? "text-rose-300 font-semibold"
                          : r.avg_utilization_pct >= 50
                            ? "text-amber-300"
                            : "text-slate-300"
                      }
                    >
                      {formatPct(r.avg_utilization_pct, 1)}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-300">
                    {r.recent_pay_status}
                  </td>
                  <td className="py-2.5 px-3 tabular-nums text-slate-200">
                    {r.delinquent_months} / 6 bln
                  </td>
                  <td className="py-2.5 px-3">
                    {r.default_next_month === 1 ? (
                      <span className="inline-flex px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/35 text-[11px] font-semibold">
                        Default
                      </span>
                    ) : (
                      <span className="inline-flex px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-medium">
                        Lancar
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs text-slate-400">
        <span>
          Halaman <strong className="text-slate-200">{page}</strong> dari{" "}
          <strong className="text-slate-200">
            {new Intl.NumberFormat("id-ID").format(totalPages)}
          </strong>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1120] border border-slate-700/80 text-slate-200 disabled:opacity-40 hover:border-sky-500/60"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Sebelumnya
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1120] border border-slate-700/80 text-slate-200 disabled:opacity-40 hover:border-sky-500/60"
          >
            Berikutnya
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
