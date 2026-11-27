"use client";

import React from "react";
import {
  AlertTriangle,
  CreditCard,
  Gauge,
  Percent,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { DashboardKPIs } from "@/types/dashboard";
import {
  formatCurrencyCompact,
  formatNumberID,
  formatPct,
} from "@/lib/formatters";

interface KpiGridProps {
  kpis: DashboardKPIs;
}

export default function KpiGrid({ kpis }: KpiGridProps) {
  const deltaVsBaseline = kpis.default_rate_pct - kpis.portfolio_baseline_rate_pct;
  const deltaPrefix = deltaVsBaseline > 0 ? "+" : "";

  const cards = [
    {
      title: "Total Nasabah Aktif",
      value: formatNumberID(kpis.total_clients),
      sub: `${formatNumberID(kpis.total_defaults)} gagal bayar · ${formatNumberID(
        kpis.total_non_defaults
      )} lancar`,
      accent: "text-sky-400",
      border: "border-slate-800/90",
      icon: Users,
      iconBg: "bg-sky-500/10 text-sky-400",
    },
    {
      title: "Default Rate",
      value: formatPct(kpis.default_rate_pct),
      sub:
        Math.abs(deltaVsBaseline) < 0.05
          ? `Baseline portofolio: ${formatPct(kpis.portfolio_baseline_rate_pct)}`
          : `${deltaPrefix}${formatNumberID(deltaVsBaseline, 2)} pp vs baseline (${formatPct(
              kpis.portfolio_baseline_rate_pct
            )})`,
      accent:
        kpis.default_rate_pct >= 30
          ? "text-rose-400"
          : kpis.default_rate_pct > 22.12
            ? "text-amber-400"
            : "text-emerald-400",
      border:
        kpis.default_rate_pct >= 30
          ? "border-rose-500/35"
          : "border-slate-800/90",
      icon: AlertTriangle,
      iconBg: "bg-rose-500/10 text-rose-400",
    },
    {
      title: "Eksposur Limit Gagal Bayar",
      value: formatCurrencyCompact(kpis.default_limit_exposure),
      sub: `${formatPct(kpis.default_limit_share_pct)} dari total ${formatCurrencyCompact(
        kpis.total_limit_exposure
      )}`,
      accent: "text-amber-400",
      border: "border-slate-800/90",
      icon: CreditCard,
      iconBg: "bg-amber-500/10 text-amber-400",
    },
    {
      title: "Rata-rata Credit Utilization",
      value: formatPct(kpis.mean_avg_utilization_pct),
      sub: `Median Credit Limit: ${formatCurrencyCompact(kpis.median_limit_bal)}`,
      accent: "text-indigo-300",
      border: "border-slate-800/90",
      icon: Gauge,
      iconBg: "bg-indigo-500/10 text-indigo-400",
    },
    {
      title: "Median Rasio Bayar / Tagihan",
      value: formatPct(kpis.median_payment_ratio_pct),
      sub: "Total bayar 6 bln vs total tagihan 6 bln",
      accent: "text-emerald-400",
      border: "border-slate-800/90",
      icon: ShieldCheck,
      iconBg: "bg-emerald-500/10 text-emerald-400",
    },
    {
      title: "Pernah Menunggak (≥1 Bln)",
      value: formatPct(kpis.ever_delinquent_pct),
      sub: "Proporsi nasabah dengan keterlambatan ≥1x (M6–M1)",
      accent: "text-orange-400",
      border: "border-slate-800/90",
      icon: Percent,
      iconBg: "bg-orange-500/10 text-orange-400",
    },
  ];

  return (
    <section
      id="ringkasan"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
    >
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.title}
            className={`rounded-xl bg-[#0F172A]/95 border ${c.border} p-4 flex flex-col justify-between shadow-sm`}
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-slate-400 leading-snug">
                {c.title}
              </span>
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${c.iconBg}`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
            </div>
            <div>
              <p className={`text-2xl font-bold tracking-tight tabular-nums ${c.accent}`}>
                {c.value}
              </p>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-snug">
                {c.sub}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
