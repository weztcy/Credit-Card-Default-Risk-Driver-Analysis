"use client";

import React from "react";
import {
  Activity,
  BarChart3,
  Grid,
  LayoutDashboard,
  Lightbulb,
  ShieldAlert,
  Table2,
} from "lucide-react";

interface SidebarProps {
  activeSection: string;
  selectedRiskSegment: string;
  onSelectRiskSegment: (seg: string) => void;
  totalClients: number;
  defaultRate: number;
}

const NAV_ITEMS = [
  { id: "ringkasan", label: "Ringkasan KPI", icon: LayoutDashboard },
  { id: "tren", label: "Tren 6 Bulan (M6–M1)", icon: Activity },
  { id: "segmen", label: "Analisis Segmen", icon: BarChart3 },
  { id: "driver", label: "Matriks & Faktor Risiko", icon: Grid },
  { id: "tabel", label: "Detail Profil Nasabah", icon: Table2 },
  { id: "insights", label: "Insight & Rekomendasi", icon: Lightbulb },
];

const QUICK_RISKS = [
  { key: "ALL", label: "Semua Segmen", dot: "bg-sky-400" },
  { key: "Risiko Kritis", label: "Risiko Kritis", dot: "bg-rose-500" },
  { key: "Risiko Tinggi", label: "Risiko Tinggi", dot: "bg-orange-400" },
  { key: "Risiko Menengah", label: "Risiko Menengah", dot: "bg-amber-400" },
  { key: "Risiko Rendah", label: "Risiko Rendah", dot: "bg-emerald-400" },
];

export default function Sidebar({
  activeSection,
  selectedRiskSegment,
  onSelectRiskSegment,
  totalClients,
  defaultRate,
}: SidebarProps) {
  return (
    <aside
      data-testid="dashboard-sidebar"
      className="w-[248px] shrink-0 bg-[#0B1120] border-r border-slate-800/80 hidden lg:flex flex-col"
    >
      <div className="sticky top-0 flex flex-col justify-between min-h-screen p-5">
        <div className="space-y-6">
          {/* Brand Block */}
          <div className="flex items-start gap-3 pb-4 border-b border-slate-800/80">
            <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldAlert className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Portfolio Risk Desk
              </p>
              <p className="text-sm font-semibold text-slate-100 leading-snug">
                Kartu Kredit Ritel
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Periode Evaluasi 2026
              </p>
            </div>
          </div>

          {/* Section Navigation */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2.5 px-2">
              Navigasi Analisis
            </p>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-sky-500/15 text-sky-300 border border-sky-500/30"
                        : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Quick Risk Tier Switcher */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2.5 px-2">
              Fokus Segmen Risiko
            </p>
            <div className="space-y-1">
              {QUICK_RISKS.map((rk) => {
                const active = selectedRiskSegment === rk.key;
                return (
                  <button
                    key={rk.key}
                    type="button"
                    onClick={() => onSelectRiskSegment(rk.key)}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors ${
                      active
                        ? "bg-slate-800 text-slate-100 border border-slate-700"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${rk.dot}`} />
                    <span>{rk.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Portfolio Baseline Footer Card */}
        <div className="pt-4 border-t border-slate-800/80 space-y-2.5">
          <div className="rounded-xl bg-[#11192C] border border-slate-800/90 p-3.5 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Cakupan Aktif
            </p>
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-slate-400">Nasabah</span>
              <span className="text-sm font-semibold text-slate-100 tabular-nums">
                {new Intl.NumberFormat("id-ID").format(totalClients)}
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-slate-400">Default Rate</span>
              <span
                className={`text-sm font-semibold tabular-nums ${
                  defaultRate >= 30
                    ? "text-rose-400"
                    : defaultRate >= 22.12
                      ? "text-amber-400"
                      : "text-emerald-400"
                }`}
              >
                {new Intl.NumberFormat("id-ID", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }).format(defaultRate)}
                %
              </span>
            </div>
            <div className="pt-1.5 border-t border-slate-800 text-[11px] text-slate-500">
              Baseline Portofolio: 22,12%
            </div>
          </div>
          <p className="text-[11px] text-slate-500 px-1 leading-relaxed">
            Sumber: UCI Credit Card Clients Portfolio (30.000 rekaman)
          </p>
        </div>
      </div>
    </aside>
  );
}
