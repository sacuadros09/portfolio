import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview: name and role on the dark stage. Text only, no photo and no private asset. */
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "linear-gradient(135deg, #080a0f 0%, #162b40 100%)",
          color: "#f5f5f5",
        }}
      >
        <div style={{ display: "flex", width: 90, height: 8, background: "#72c7f0", marginBottom: 36 }} />
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>Santiago Cuadros Mateus</div>
        <div style={{ fontSize: 44, color: "#72c7f0", marginTop: 28 }}>{t.hero.title.replace(/\.$/, "")}</div>
        <div style={{ fontSize: 32, color: "#a8adb5", marginTop: 16 }}>{t.hero.role}</div>
      </div>
    ),
    size,
  );
}
