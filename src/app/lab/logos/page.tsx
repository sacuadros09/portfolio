import { notFound } from "next/navigation";

export default async function LogoLabPage() {
  // Inlined at build time, so the page does not exist in a normal build.
  if (process.env.LAB_ENABLED === "1") {
    const { LogoBoard } = await import("./LogoBoard");
    const { ThemeToggle } = await import("@/components/layout/ThemeToggle");

    return (
      <main className="mx-auto flex max-w-page flex-col gap-8 px-6 py-10">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-title font-bold">Conceptos de logo</h1>
          <ThemeToggle toLight="Cambiar a tema claro" toDark="Cambiar a tema oscuro" />
        </div>
        <p className="max-w-2xl text-muted">
          A es la marca provisional del sitio, hasta que llegue el logo original; B y C quedaron descartadas. Cada
          una se muestra en color y en una sola tinta, en ambos temas y hasta 16 px.
        </p>
        <h2 className="sr-only">Opciones</h2>
        <LogoBoard />
      </main>
    );
  }
  notFound();
}
