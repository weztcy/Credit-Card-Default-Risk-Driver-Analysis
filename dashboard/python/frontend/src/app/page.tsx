"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Filter, RefreshCw, RotateCcw } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import KpiGrid from "@/components/KpiGrid";
import {
  DriverRankingsChart,
  SegmentCharts,
  TrendCharts,
} from "@/components/ChartsSection";
import CohortHeatmap from "@/components/CohortHeatmap";
import ClientTable from "@/components/ClientTable";
import InsightsSection from "@/components/InsightsSection";
import type {
  ActiveFilters,
  ClientsResponse,
  DashboardResponse,
  FilterOptions,
} from "@/types/dashboard";

const API_BASE =
  process.env.NEXT_PUBLIC_DATA_URL ?? "http://127.0.0.1:8000";

const INITIAL_FILTERS: ActiveFilters = {
  risk_segment: "ALL",
  limit_tier: "ALL",
  recent_pay_status: "ALL",
  education: "ALL",
  age_group: "ALL",
  sex: "ALL",
};

export default function DashboardPage() {
  const [filters, setFilters] = useState<ActiveFilters>(INITIAL_FILTERS);
  const [options, setOptions] = useState<FilterOptions | null>(null);
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [clients, setClients] = useState<ClientsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("max_delinquency");
  const [sortDir, setSortDir] = useState<string>("desc");
  const [page, setPage] = useState<number>(1);
  const [activeSection] = useState<string>("ringkasan");

  const buildFilterQuery = useCallback((f: ActiveFilters) => {
    const params = new URLSearchParams();
    Object.entries(f).forEach(([k, v]) => {
      if (v && v !== "ALL") params.set(k, v);
    });
    return params.toString();
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/api/filters`)
      .then((res) => {
        if (!res.ok) throw new Error("Gagal memuat opsi filter.");
        return res.json();
      })
      .then((data: FilterOptions) => setOptions(data))
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const qs = buildFilterQuery(filters);
    fetch(`${API_BASE}/api/dashboard${qs ? `?${qs}` : ""}`)
      .then((res) => {
        if (!res.ok) throw new Error("Gagal memuat data ringkasan analisis.");
        return res.json();
      })
      .then((data: DashboardResponse) => {
        setDashboard(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [filters, buildFilterQuery]);

  useEffect(() => {
    const qs = buildFilterQuery(filters);
    const params = new URLSearchParams(qs);
    if (search.trim()) params.set("search", search.trim());
    params.set("sort_by", sortBy);
    params.set("sort_dir", sortDir);
    params.set("page", String(page));
    params.set("page_size", "8");

    fetch(`${API_BASE}/api/clients?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error("Gagal memuat tabel nasabah.");
        return res.json();
      })
      .then((data: ClientsResponse) => setClients(data))
      .catch(() => {});
  }, [filters, search, sortBy, sortDir, page, buildFilterQuery]);

  const handleFilterChange = (key: keyof ActiveFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setSearch("");
    setPage(1);
  };

  const handleSortChange = (col: string) => {
    if (sortBy === col) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortBy(col);
      setSortDir("desc");
    }
    setPage(1);
  };

  const hasActiveFilters = Object.values(filters).some((v) => v !== "ALL");

  return (
    <div className="min-h-screen flex bg-[#070B14] text-slate-200">
      <Sidebar
        activeSection={activeSection}
        selectedRiskSegment={filters.risk_segment}
        onSelectRiskSegment={(seg) => handleFilterChange("risk_segment", seg)}
        totalClients={dashboard?.kpis.total_clients ?? 30000}
        defaultRate={dashboard?.kpis.default_rate_pct ?? 22.12}
      />

      <main className="flex-1 min-w-0 p-5 lg:p-7 space-y-6">
        {/* Top Executive Header */}
        <header className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
                Executive Summary · Risk Portfolio
              </span>
              <span className="text-[11px] text-slate-400">
                Periode Riwayat 6 Bulan (M6–M1) · Tahun Analisis 2026
              </span>
            </div>
            <h1 className="text-2xl lg:text-[26px] font-bold tracking-tight text-white">
              Credit Card Default Risk Driver Analysis
            </h1>
            <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
              Identifikasi pendorong utama risiko gagal bayar nasabah kartu kredit berdasarkan konsistensi pembayaran, tingkat utilisasi kredit, tier batas limit, dan karakteristik demografis.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="rounded-lg bg-[#0B1120] border border-slate-800 px-3 py-2 text-right">
              <p className="text-[10px] uppercase tracking-wider text-slate-500">
                Sumber Data
              </p>
              <p className="text-xs font-medium text-slate-200">
                UCI Credit Card Portfolio
              </p>
            </div>
            <div className="rounded-lg bg-[#0B1120] border border-slate-800 px-3 py-2 text-right">
              <p className="text-[10px] uppercase tracking-wider text-slate-500">
                Populasi Total
              </p>
              <p className="text-xs font-medium text-slate-200 tabular-nums">
                30.000 Nasabah
              </p>
            </div>
          </div>
        </header>

        {/* Global Interactive Filters */}
        <section
          aria-label="Filter Analisis Global"
          className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Filter className="w-3.5 h-3.5 text-sky-400" />
              <span>Filter Segmen Portofolio</span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-xs text-sky-300 hover:text-sky-200 px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-500/25"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Semua Filter
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
            {[
              {
                key: "risk_segment" as const,
                label: "Segmen Risiko",
                items: options?.risk_segments ?? [],
              },
              {
                key: "limit_tier" as const,
                label: "Tier Credit Limit",
                items: options?.limit_tiers ?? [],
              },
              {
                key: "recent_pay_status" as const,
                label: "Status Pembayaran (M1)",
                items: options?.recent_pay_statuses ?? [],
              },
              {
                key: "education" as const,
                label: "Pendidikan",
                items: options?.educations ?? [],
              },
              {
                key: "age_group" as const,
                label: "Kelompok Usia",
                items: options?.age_groups ?? [],
              },
              {
                key: "sex" as const,
                label: "Jenis Kelamin",
                items: options?.sexes ?? [],
              },
            ].map((cfg) => (
              <label key={cfg.key} className="block space-y-1">
                <span className="text-[11px] text-slate-400 font-medium block">
                  {cfg.label}
                </span>
                <select
                  value={filters[cfg.key]}
                  onChange={(e) => handleFilterChange(cfg.key, e.target.value)}
                  className="w-full rounded-lg bg-[#0B1120] border border-slate-700/80 px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                >
                  <option value="ALL">Semua</option>
                  {cfg.items.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </section>

        {/* Loading / Error / Content */}
        {error ? (
          <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-6 text-sm text-rose-200">
            Terjadi gangguan saat memuat data analisis: {error}
          </div>
        ) : loading && !dashboard ? (
          <div className="rounded-xl bg-[#0F172A] border border-slate-800 p-10 flex items-center justify-center gap-3 text-sm text-slate-400">
            <RefreshCw className="w-4 h-4 animate-spin text-sky-400" />
            <span>Memuat metrik risiko portofolio...</span>
          </div>
        ) : dashboard?.empty ? (
          <div className="rounded-xl bg-[#0F172A] border border-slate-800 p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-200">
              Tidak ada nasabah pada kombinasi filter ini
            </p>
            <p className="text-xs text-slate-400">
              Silakan ubah atau reset filter untuk menampilkan kembali profil risiko portofolio.
            </p>
          </div>
        ) : (
          dashboard && (
            <>
              <KpiGrid kpis={dashboard.kpis} />

              <TrendCharts trajectory={dashboard.monthly_trajectory} />

              <SegmentCharts
                recentPayStatus={dashboard.segments.recent_pay_status ?? []}
                delinquentMonths={dashboard.segments.delinquent_months ?? []}
                limitTier={dashboard.segments.limit_tier ?? []}
                utilizationBuckets={dashboard.utilization_buckets}
              />

              <section
                id="driver"
                className="grid grid-cols-1 xl:grid-cols-12 gap-5"
              >
                <div className="xl:col-span-7">
                  <CohortHeatmap cells={dashboard.cohort_matrix} />
                </div>
                <div className="xl:col-span-5">
                  <DriverRankingsChart drivers={dashboard.driver_rankings} />
                </div>
              </section>

              <ClientTable
                rows={clients?.rows ?? []}
                total={clients?.total ?? 0}
                page={clients?.page ?? 1}
                totalPages={clients?.total_pages ?? 1}
                search={search}
                sortBy={sortBy}
                sortDir={sortDir}
                onSearchChange={(val) => {
                  setSearch(val);
                  setPage(1);
                }}
                onSortChange={handleSortChange}
                onPageChange={setPage}
              />

              <InsightsSection />
            </>
          )
        )}
      </main>
    </div>
  );
}
