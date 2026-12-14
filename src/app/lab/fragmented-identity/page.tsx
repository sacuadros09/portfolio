import { notFound } from "next/navigation";

export default async function LabPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // Inlined at build time (see next.config.ts): when the lab is off, the import
  // below is dead code and the prototype never reaches the production bundle.
  if (process.env.LAB_ENABLED === "1") {
    const { default: LabClient } = await import("./LabClient");
    const query = await searchParams;
    const text = (key: string) => (typeof query[key] === "string" ? query[key] : undefined);

    return (
      <LabClient
        tier={(["high", "medium", "low"] as const).find((tier) => tier === text("tier"))}
        fallback={text("fallback") === "1"}
        reduced={text("reduced") === "1"}
        panel={text("ui") !== "0"}
      />
    );
  }
  notFound();
}
