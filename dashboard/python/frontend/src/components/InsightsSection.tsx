"use client";

import React from "react";
import { AlertCircle, CheckCircle2, Info, Target } from "lucide-react";

const INSIGHTS = [
  {
    badge: "Temuan Utama #1",
    title: "Riwayat Keterlambatan M1 adalah Sinyal Risiko Terkuat",
    body: "Sebanyak 3.130 nasabah (10,43% portofolio) yang terlambat 2+ bulan pada tagihan terbaru (M1) mencatat Default Rate 69,55% dan menyumbang 32,81% dari total gagal bayar, bahkan tetap ~69% pada limit kredit tinggi (>240K).",
    tone: "rose",
  },
  {
    badge: "Temuan Utama #2",
    title: "Efek Akumulasi Tunggakan & Kesenjangan Rasio Bayar",
    body: "Default Rate meningkat monotonik dari 11,71% (0 bulan tunggakan) hingga 70,32% (6 bulan menunggak). Median rasio pembayaran terhadap tagihan kelompok Default (5,97%) hanya separuh dari kelompok lancar (11,97%).",
    tone: "amber",
  },
  {
    badge: "Temuan Utama #3",
    title: "Limit Kredit Rendah & Utilisasi Tinggi Memperbesar Kerentanan",
    body: "Tier Credit Limit ≤50K (25,59% populasi) memiliki Default Rate 31,79% dan rata-rata utilisasi 56,97%—kontras dengan tier >240K (Default Rate 13,98%; utilisasi 19,93%). Variabel perilaku jauh lebih kuat dibanding demografi.",
    tone: "sky",
  },
];

const RECOMMENDATIONS = [
  {
    priority: "Prioritas Tinggi",
    title: "Intervensi Dini Otomatis pada Keterlambatan Bulan Pertama (PAY_1 = 1)",
    action:
      "Terapkan pengingat proaktif, restrukturisasi cicilan jangka pendek, dan pembekuan sementara kenaikan limit begitu nasabah masuk keterlambatan 1 bulan (Default Rate melonjak dari 12,81% ke 33,95%).",
    target: "Menahan eskalasi ke keterlambatan 2+ bulan (69,55% risiko).",
  },
  {
    priority: "Prioritas Tinggi",
    title: "Peringatan Dini Berbasis Ambang Utilisasi (≥50%) & Rasio Bayar Rendah (<8%)",
    action:
      "Pantau nasabah yang rutin membayar minimum dengan utilisasi di atas 50% pada tier limit rendah-menengah (≤140K), terutama bila tren tagihan 6 bulan terus menanjak.",
    target: "Menekan konsentrasi gagal bayar di segmen limit ≤140K (65,1% dari total default).",
  },
  {
    priority: "Prioritas Menengah",
    title: "Kalibrasi Penetapan Limit & Penilaian Risiko Berbasis Perilaku Dinamis",
    action:
      "Kurangi bobot faktor demografis statis (usia, status pernikahan, jenis kelamin) dan prioritaskan skor riwayat keterlambatan 6 bulan serta kapasitas pelunasan aktual dalam kebijakan kredit.",
    target: "Alokasi eksposur limit lebih akurat ke nasabah berkapasitas bayar sehat.",
  },
];

export default function InsightsSection() {
  return (
    <section id="insights" className="space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Key Insights */}
        <div className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400" />
            <h2 className="text-base font-semibold text-slate-100">
              Key Findings &amp; Business Insights
            </h2>
          </div>
          <div className="space-y-3">
            {INSIGHTS.map((ins) => (
              <div
                key={ins.title}
                className="rounded-lg bg-[#11192C] border border-slate-800/90 p-3.5 space-y-1.5"
              >
                <span
                  className={`inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    ins.tone === "rose"
                      ? "bg-rose-500/15 text-rose-300"
                      : ins.tone === "amber"
                        ? "bg-amber-500/15 text-amber-300"
                        : "bg-sky-500/15 text-sky-300"
                  }`}
                >
                  {ins.badge}
                </span>
                <h3 className="text-xs font-semibold text-slate-100">
                  {ins.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {ins.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Strategic Recommendations */}
        <div className="rounded-xl bg-[#0F172A]/95 border border-slate-800/90 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-emerald-400" />
            <h2 className="text-base font-semibold text-slate-100">
              Rekomendasi Strategis &amp; Rencana Aksi
            </h2>
          </div>
          <div className="space-y-3">
            {RECOMMENDATIONS.map((rec) => (
              <div
                key={rec.title}
                className="rounded-lg bg-[#11192C] border border-slate-800/90 p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      rec.priority === "Prioritas Tinggi"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-indigo-500/15 text-indigo-300"
                    }`}
                  >
                    {rec.priority}
                  </span>
                </div>
                <h3 className="text-xs font-semibold text-slate-100">
                  {rec.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {rec.action}
                </p>
                <p className="text-[11px] text-emerald-300/90 flex items-center gap-1.5 pt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Target Dampak: {rec.target}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Definitions, Assumptions & Limitations Footer */}
      <footer className="rounded-xl bg-[#0B1120] border border-slate-800/90 p-5 text-xs text-slate-400 space-y-2">
        <div className="flex items-center gap-2 text-slate-200 font-semibold">
          <Info className="w-4 h-4 text-sky-400" />
          <span>Konteks Data, Definisi Operasional &amp; Batasan Analisis</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1 leading-relaxed">
          <div>
            <p className="text-slate-300 font-medium mb-1">Cakupan &amp; Periode</p>
            <p>
              30.000 nasabah kartu kredit dengan riwayat tagihan dan pembayaran 6 bulan berurutan (M6 hingga M1 sebagai bulan terbaru) serta status gagal bayar bulan berikutnya.
            </p>
          </div>
          <div>
            <p className="text-slate-300 font-medium mb-1">Definisi &amp; Penyesuaian Data</p>
            <p>
              Kode pendidikan tidak terdokumentasi (0, 5, 6; 1,15%) dan pernikahan (0; 0,18%) dikonsolidasikan ke kategori Lainnya. Nilai tagihan negatif dipertahankan sebagai saldo kredit/kelebihan bayar.
            </p>
          </div>
          <div>
            <p className="text-slate-300 font-medium mb-1">Batasan Interpretasi</p>
            <p>
              Temuan menunjukkan hubungan asosiatif dan statistik deskriptif, bukan hubungan kausal. Dataset tidak menyertakan pendapatan nasabah, suku bunga, skor biro kredit eksternal, maupun kondisi makroekonomi.
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
