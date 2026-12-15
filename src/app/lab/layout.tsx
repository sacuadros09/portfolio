import type { Metadata } from "next";
import { fontVariables } from "@/app/fonts";
import { ThemeScript } from "@/components/layout/ThemeScript";
import { defaultTheme } from "@/lib/theme";
import "../globals.css";
import "../hero.css";
import "../motion.css";

export const metadata: Metadata = {
  title: "Lab",
  robots: { index: false, follow: false },
};

// Development tools: written in Spanish, outside the dictionaries.
export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={fontVariables} data-theme={defaultTheme} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
