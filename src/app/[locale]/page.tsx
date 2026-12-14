import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Santiago Cuadros</h1>
      <p>{dictionaries[locale].placeholder.status}</p>
    </main>
  );
}
