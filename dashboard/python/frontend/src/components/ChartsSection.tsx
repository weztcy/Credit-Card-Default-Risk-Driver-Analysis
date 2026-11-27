"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  DriverRanking,
  MonthlyTrajectoryPoint,
  SegmentItem,
} from "@/types/dashboard";
import {
  FEATURE_LABELS,
  formatCurrencyCompact,
  formatNumberID,
  formatPct,
} from "@/lib/formatters";

interface TrendChartsProps {
  trajectory: MonthlyTrajectoryPoint[];
}

export function TrendCharts({ trajectory }: TrendChartsProps) {
  return (
    <section id="tren" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-100">
            Tren Perilaku Pembayaran &amp; Keterlambatan (M6 → M1)
          </h2>
          <p className="text-xs text-slate-400">
            Perbandingan lintasan 6 bulan antara kelompok nasabah gagal bayar (Default) dan lancar (Non-Default)
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Chart 1: Monthly Delinquency Rate Trajectory */}
        <div className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-100">
              Eskalasi Tingkat Keterlambatan Bulanan (≥1 Bulan Terlambat)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Proporsi menunggak pada nasabah Default meningkat tajam dari 24,3% (M6) ke 51,7% (M1)
            </p>
          </div>
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <LineChart
                data={trajectory}
                margin={{ top: 10, right: 16, left: 0, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis
                  dataKey="month_code"
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  unit="%"
                  domain={[0, 60]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0B1120",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#F1F5F9",
                  }}
                  formatter={(value: number, name: string) => [
                    `${formatPct(value)}`,
                    name,
                  ]}
                />
                <Legend
                  wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
                />
                <Line
                  type="monotone"
                  dataKey="default_delinquent_rate_pct"
                  name="Kelompok Default"
                  stroke="#F43F5E"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#F43F5E" }}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="overall_delinquent_rate_pct"
                  name="Rata-rata Portofolio"
                  stroke="#38BDF8"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={{ r: 3, fill: "#38BDF8" }}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="non_default_delinquent_rate_pct"
                  name="Kelompok Non-Default"
                  stroke="#10B981"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#10B981" }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Average Bill vs Average Payment Trajectory */}
        <div className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-100">
              Rata-rata Saldo Tagihan vs Pembayaran Bulanan (NT$)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Pembayaran bulanan Non-Default (~NT$5,2K–6,6K) hampir 2× lipat kelompok Default (~NT$3,2K–3,4K)
            </p>
          </div>
          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <ComposedChart
                data={trajectory}
                margin={{ top: 10, right: 16, left: 4, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis
                  dataKey="month_code"
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1000)}K`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0B1120",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#F1F5F9",
                  }}
                  formatter={(value: number, name: string) => [
                    formatCurrencyCompact(value),
                    name,
                  ]}
                />
                <Legend
                  wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
                />
                <Bar
                  dataKey="default_avg_bill"
                  name="Tagihan (Default)"
                  fill="#6366F1"
                  fillOpacity={0.75}
                  radius={[4, 4, 0, 0]}
                  barSize={16}
                  isAnimationActive={false}
                />
                <Bar
                  dataKey="non_default_avg_bill"
                  name="Tagihan (Non-Default)"
                  fill="#38BDF8"
                  fillOpacity={0.45}
                  radius={[4, 4, 0, 0]}
                  barSize={16}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="non_default_avg_pay"
                  name="Pembayaran (Non-Default)"
                  stroke="#10B981"
                  strokeWidth={2.5}
                  dot={{ r: 3.5, fill: "#10B981" }}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="default_avg_pay"
                  name="Pembayaran (Default)"
                  stroke="#F43F5E"
                  strokeWidth={2.5}
                  dot={{ r: 3.5, fill: "#F43F5E" }}
                  isAnimationActive={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SegmentChartsProps {
  recentPayStatus: SegmentItem[];
  delinquentMonths: SegmentItem[];
  limitTier: SegmentItem[];
  utilizationBuckets: SegmentItem[];
}

export function SegmentCharts({
  recentPayStatus,
  delinquentMonths,
  limitTier,
  utilizationBuckets,
}: SegmentChartsProps) {
  const statusShortData = recentPayStatus.map((item) => ({
    ...item,
    shortLabel: item.segment
      .replace("Revolving Tepat Waktu (0)", "Revolving (0)")
      .replace("Terlambat 1 Bulan (1)", "Telat 1 Bln (1)")
      .replace("Terlambat 2+ Bulan (2+)", "Telat 2+ Bln (2+)")
      .replace("Lunas Penuh (-1)", "Lunas (-1)")
      .replace("Tidak Aktif (-2)", "Nonaktif (-2)"),
  }));

  const delinquentMonthsData = delinquentMonths.map((item) => ({
    ...item,
    label: `${item.segment} Bln`,
  }));

  const limitTierData = limitTier.map((item) => ({
    ...item,
    shortLabel: item.segment
      .replace("Rendah (<=50K)", "≤50K")
      .replace("Menengah Bawah (50K–140K)", "50K–140K")
      .replace("Menengah Atas (140K–240K)", "140K–240K")
      .replace("Tinggi (>240K)", ">240K"),
  }));

  const utilBucketsData = utilizationBuckets.map((item) => ({
    ...item,
    shortLabel: item.segment
      .replace("<=0% (Nol/Kredit)", "≤0%")
      .replace(">100% (Over-Limit)", ">100%"),
  }));

  return (
    <section id="segmen" className="space-y-4">
      <div>
        <h2 className="text-base font-semibold text-slate-100">
          Analisis Komparatif Segmen &amp; Distribusi Risiko
        </h2>
        <p className="text-xs text-slate-400">
          Evaluasi konsentrasi Default Rate berdasarkan status pembayaran terkini, frekuensi tunggakan, tier limit kredit, dan utilisasi
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Chart 3: Default Rate by Recent Payment Status */}
        <div className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-100">
              Default Rate Berdasarkan Status Pembayaran Terkini (M1)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Status terlambat ≥2 bulan melonjak ke 69,55% dibanding revolving tepat waktu (12,81%)
            </p>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart
                data={statusShortData}
                margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis
                  dataKey="shortLabel"
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  unit="%"
                  domain={[0, 80]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0B1120",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#F1F5F9",
                  }}
                  formatter={(value: number, _name: string, props) => [
                    `${formatPct(value)} (${formatNumberID(
                      props.payload.defaults
                    )} / ${formatNumberID(props.payload.clients)} nasabah)`,
                    "Default Rate",
                  ]}
                />
                <Bar
                  dataKey="default_rate_pct"
                  radius={[6, 6, 0, 0]}
                  barSize={38}
                  isAnimationActive={false}
                >
                  {statusShortData.map((entry) => {
                    const color =
                      entry.default_rate_pct >= 60
                        ? "#F43F5E"
                        : entry.default_rate_pct >= 30
                          ? "#FB923C"
                          : "#38BDF8";
                    return <Cell key={entry.segment} fill={color} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Default Rate by Number of Delinquent Months */}
        <div className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-100">
              Eskalasi Default Rate Menurut Jumlah Bulan Menunggak (0–6 Bln)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Kenaikan risiko bersifat monotonik: dari 11,71% (0 bulan) menjadi 70,32% (6 bulan berturut-turut)
            </p>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <ComposedChart
                data={delinquentMonthsData}
                margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis
                  dataKey="label"
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  unit="%"
                  domain={[0, 80]}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#64748B"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1000)}K`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0B1120",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#F1F5F9",
                  }}
                  formatter={(value: number, name: string) => [
                    name.includes("Rate")
                      ? formatPct(value)
                      : formatNumberID(value),
                    name,
                  ]}
                />
                <Legend
                  wrapperStyle={{ fontSize: "11px", paddingTop: "6px" }}
                />
                <Bar
                  yAxisId="right"
                  dataKey="clients"
                  name="Jumlah Nasabah"
                  fill="#334155"
                  radius={[4, 4, 0, 0]}
                  barSize={26}
                  isAnimationActive={false}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="default_rate_pct"
                  name="Default Rate (%)"
                  stroke="#F43F5E"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#F43F5E" }}
                  isAnimationActive={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 5: Credit Limit Tier vs Default Rate & Utilization */}
        <div className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-100">
              Default Rate &amp; Rata-rata Utilisasi per Tier Credit Limit
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Tier limit rendah (≤50K) menghadapi Default Rate 31,79% dan utilisasi 56,97%, lebih dari 2× lipat tier tinggi (&gt;240K)
            </p>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <ComposedChart
                data={limitTierData}
                margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis
                  dataKey="shortLabel"
                  stroke="#94A3B8"
                  fontSize={11}
                  interval={0}
                  tickLine={false}
                />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  unit="%"
                  domain={[0, 70]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0B1120",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#F1F5F9",
                  }}
                  formatter={(value: number, name: string) => [
                    formatPct(value),
                    name,
                  ]}
                />
                <Legend
                  wrapperStyle={{ fontSize: "11px", paddingTop: "6px" }}
                />
                <Bar
                  dataKey="default_rate_pct"
                  name="Default Rate (%)"
                  fill="#F59E0B"
                  radius={[6, 6, 0, 0]}
                  barSize={36}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="avg_util_pct"
                  name="Rata-rata Utilisasi (%)"
                  stroke="#38BDF8"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#38BDF8" }}
                  isAnimationActive={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 6: Utilization Buckets */}
        <div className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-100">
              Distribusi Default Rate Menurut Kelompok Rasio Utilisasi Kredit
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Tekanan limit di atas 50%–100% berkorelasi dengan lonjakan gagal bayar dibanding pengguna utilisasi moderat (0%–25%)
            </p>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart
                data={utilBucketsData}
                margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis
                  dataKey="shortLabel"
                  stroke="#94A3B8"
                  fontSize={11}
                  interval={0}
                  tickLine={false}
                />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  unit="%"
                  domain={[0, 45]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0B1120",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#F1F5F9",
                  }}
                  formatter={(value: number, _name: string, props) => [
                    `${formatPct(value)} (${formatNumberID(
                      props.payload.clients
                    )} nasabah)`,
                    "Default Rate",
                  ]}
                />
                <Bar
                  dataKey="default_rate_pct"
                  radius={[6, 6, 0, 0]}
                  barSize={34}
                  isAnimationActive={false}
                >
                  {utilBucketsData.map((entry) => {
                    const color =
                      entry.default_rate_pct >= 28
                        ? "#F43F5E"
                        : entry.default_rate_pct >= 22
                          ? "#F59E0B"
                          : "#10B981";
                    return <Cell key={entry.segment} fill={color} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

interface DriverChartProps {
  drivers: DriverRanking[];
}

export function DriverRankingsChart({ drivers }: DriverChartProps) {
  const chartData = drivers.slice(0, 8).map((d) => ({
    label: FEATURE_LABELS[d.feature] ?? d.feature,
    importancePct: Number((d.rf_importance * 100).toFixed(1)),
    oddsRatio: d.odds_ratio_per_1sd,
  }));

  return (
    <div className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5 flex flex-col justify-between">
      <div className="mb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-100">
            Peringkat Pengaruh Faktor Risiko (Top 8)
          </h3>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/25">
            Asosiasi Multivariat
          </span>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Riwayat keterlambatan terkini (M1) dan intensitas tunggakan mendominasi daya pembeda risiko gagal bayar dibandingkan faktor demografis.
        </p>
      </div>

      <div className="h-[285px] w-full">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <BarChart
            layout="vertical"
            data={chartData}
            margin={{ top: 4, right: 24, left: 8, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" horizontal={false} />
            <XAxis
              type="number"
              stroke="#94A3B8"
              fontSize={11}
              unit="%"
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="label"
              stroke="#CBD5E1"
              fontSize={11}
              width={165}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0B1120",
                border: "1px solid #334155",
                borderRadius: "10px",
                fontSize: "12px",
                color: "#F1F5F9",
              }}
              formatter={(value: number, _name: string, props) => [
                `Kontribusi ${value}% · Odds Ratio/1SD: ${props.payload.oddsRatio}×`,
                "Pengaruh Relatif",
              ]}
            />
            <Bar
              dataKey="importancePct"
              radius={[0, 6, 6, 0]}
              barSize={18}
              isAnimationActive={false}
            >
              {chartData.map((entry, idx) => (
                <Cell
                  key={entry.label}
                  fill={idx < 3 ? "#F43F5E" : idx < 5 ? "#38BDF8" : "#6366F1"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
