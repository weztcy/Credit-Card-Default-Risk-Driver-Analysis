export function formatNumberID(val: number, decimals = 0): string {
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(val);
}

export function formatCurrencyCompact(val: number): string {
  const abs = Math.abs(val);
  const sign = val < 0 ? "-" : "";
  if (abs >= 1_000_000_000) {
    return `${sign}NT$${formatNumberID(abs / 1_000_000_000, 2)} M`;
  }
  if (abs >= 1_000_000) {
    return `${sign}NT$${formatNumberID(abs / 1_000_000, 1)} Jt`;
  }
  if (abs >= 1_000) {
    return `${sign}NT$${formatNumberID(abs / 1_000, 1)} Rb`;
  }
  return `${sign}NT$${formatNumberID(abs, 0)}`;
}

export function formatCurrencyFull(val: number): string {
  return `NT$${formatNumberID(val, 0)}`;
}

export function formatPct(val: number, decimals = 2): string {
  return `${formatNumberID(val, decimals)}%`;
}

export const FEATURE_LABELS: Record<string, string> = {
  PAY_1: "Status Bayar Terkini (M1)",
  max_delinquency: "Tunggakan Maks (6 Bln)",
  delinquent_months_count: "Frekuensi Bulan Tunggak",
  PAY_2: "Status Bayar Bulan M2",
  avg_utilization: "Rata-rata Utilisasi Kredit",
  BILL_AMT1: "Saldo Tagihan (M1)",
  PAY_AMT1: "Nominal Bayar (M1)",
  PAY_3: "Status Bayar Bulan M3",
  LIMIT_BAL: "Batas Kredit (Limit)",
  PAY_4: "Status Bayar Bulan M4",
  AGE: "Usia Nasabah",
  PAY_5: "Status Bayar Bulan M5",
  PAY_6: "Status Bayar Bulan M6",
  EDUCATION: "Tingkat Pendidikan",
  SEX: "Jenis Kelamin",
  MARRIAGE: "Status Pernikahan",
  avg_pay_amt: "Rata-rata Pembayaran",
  payment_to_bill_ratio: "Rasio Bayar / Tagihan",
  utilization_m1: "Utilisasi Terkini (M1)",
  avg_bill_amt: "Rata-rata Tagihan",
};

export function getRiskBadgeClasses(risk: string): string {
  switch (risk) {
    case "Risiko Kritis":
      return "bg-rose-500/15 text-rose-300 border border-rose-500/35";
    case "Risiko Tinggi":
      return "bg-orange-500/15 text-orange-300 border border-orange-500/35";
    case "Risiko Menengah":
      return "bg-amber-500/15 text-amber-300 border border-amber-500/35";
    default:
      return "bg-emerald-500/15 text-emerald-300 border border-emerald-500/35";
  }
}
