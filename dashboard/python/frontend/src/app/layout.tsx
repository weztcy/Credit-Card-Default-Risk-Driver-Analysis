import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Credit Card Default Risk Driver Analysis",
  description:
    "Dashboard analisis risiko gagal bayar nasabah kartu kredit berbasis riwayat pembayaran 6 bulan dan utilisasi kredit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-screen bg-[#070b14] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
