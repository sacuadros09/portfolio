import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Lab — Fragmented Identity",
  robots: { index: false, follow: false },
};

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-[#080A0F] text-[#F5F5F5]">{children}</body>
    </html>
  );
}
