import { notFound } from "next/navigation";
import { dictionaries } from "@/i18n/dictionaries";

export default async function DesignSystemPage() {
  // Inlined at build time, so the showcase does not exist in a normal build.
  if (process.env.LAB_ENABLED === "1") {
    const { default: Showcase } = await import("./Showcase");
    return <Showcase nav={dictionaries.es.nav} />;
  }
  notFound();
}
