import { logoConcepts } from "@/components/brand/concepts";
import { GlassCard } from "@/components/ui/GlassCard";

function Swatch({ theme, children }: { theme: "dark" | "light"; children: React.ReactNode }) {
  return (
    <div data-theme={theme} className="flex flex-wrap items-center gap-5 rounded-xl border border-line bg-canvas p-4 text-ink">
      {children}
    </div>
  );
}

export function LogoBoard() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {logoConcepts.map(({ id, name, idea, Logo }) => (
        <GlassCard key={id} as="article" className="flex flex-col gap-4">
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-sm text-muted">{idea}</p>
          {(["dark", "light"] as const).map((theme) => (
            <div key={theme} className="flex flex-col gap-2">
              <Swatch theme={theme}>
                <Logo width={112} height={112} />
                <Logo width={56} height={56} mono />
              </Swatch>
              <Swatch theme={theme}>
                <Logo width={32} height={32} />
                <Logo width={24} height={24} />
                <Logo width={16} height={16} mono />
                <span className="flex items-center gap-2 font-heading font-bold">
                  <Logo width={28} height={28} />
                  Santiago Cuadros
                </span>
              </Swatch>
            </div>
          ))}
        </GlassCard>
      ))}
    </div>
  );
}
