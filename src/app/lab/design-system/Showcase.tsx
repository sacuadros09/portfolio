"use client";

import { useState } from "react";
import { LogoBoard } from "@/app/lab/logos/LogoBoard";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBadge } from "@/components/ui/TechBadge";
import { TextLink } from "@/components/ui/TextLink";
import { Tooltip } from "@/components/ui/Tooltip";
import { sectionIds, type Dictionary } from "@/i18n/dictionaries";

const colours = ["canvas", "surface", "depth", "ink", "muted", "accent", "line-strong"] as const;

const swatch: Record<(typeof colours)[number], string> = {
  canvas: "bg-canvas",
  surface: "bg-surface",
  depth: "bg-depth",
  ink: "bg-ink",
  muted: "bg-muted",
  accent: "bg-accent",
  "line-strong": "bg-line-strong",
};

type BlockProps = { id: string; eyebrow: string; title: string; children: React.ReactNode };

function Block({ id, eyebrow, title, children }: BlockProps) {
  return (
    <section id={id} tabIndex={-1} aria-label={title} className="flex flex-col gap-6 border-t border-line py-12">
      <SectionHeading title={title} eyebrow={eyebrow} />
      {children}
    </section>
  );
}

/** Every component on one page. The navbar is the real one, pointed at these blocks. */
export default function Showcase({ nav }: { nav: Dictionary["nav"] }) {
  const [open, setOpen] = useState(false);

  return (
    <MotionProvider>
      <Navbar locale="es" nav={nav} />
      <main className="mx-auto max-w-page px-6 pt-28 pb-24">
        <section id={sectionIds[0]} tabIndex={-1} aria-label="Introducción" className="flex flex-col gap-4 pb-12">
          <h1 className="text-display font-bold">Sistema de diseño</h1>
          <p className="max-w-2xl text-muted">
            Premium Glass Motion: Arctic Blue y Obsidian Silver. Cambia el tema desde la barra. Los enlaces de la
            barra recorren los bloques de esta página.
          </p>
        </section>

        <Block id={sectionIds[1]} eyebrow="Tokens" title="Color y materiales">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {colours.map((name) => (
              <li key={name} className="flex flex-col gap-2">
                <span className={`h-16 rounded-xl border border-line ${swatch[name]}`} />
                <span className="font-mono text-xs text-muted">{name}</span>
              </li>
            ))}
          </ul>
          <div className="relative grid gap-4 overflow-hidden rounded-card p-4 sm:grid-cols-3">
            {/* Busy backdrop, to judge the glass materials. */}
            <span aria-hidden="true" className="absolute top-2 left-10 size-40 rounded-full bg-accent/50" />
            <span aria-hidden="true" className="absolute right-16 bottom-0 h-24 w-56 rotate-12 bg-depth" />
            <GlassCard className="relative">
              <h3 className="font-bold">Cristal</h3>
              <p className="text-sm text-muted">Tarjetas y paneles.</p>
            </GlassCard>
            <div className="glass glass-bar relative rounded-card p-6">
              <h3 className="font-bold">Cristal denso</h3>
              <p className="text-sm text-muted">Barra y modal, sobre cualquier fondo.</p>
            </div>
            <div className="relative rounded-card border border-line bg-surface p-6 shadow-glass">
              <h3 className="font-bold">Sólido</h3>
              <p className="text-sm text-muted">Respaldo sin desenfoque.</p>
            </div>
          </div>
        </Block>

        <Block id={sectionIds[2]} eyebrow="Fuentes" title="Tipografía">
          <div className="flex flex-col gap-4">
            <p className="font-heading text-display font-bold">Space Grotesk</p>
            <p className="font-heading text-title font-medium">Título de sección · ¿Ñandú, acción?</p>
            <p className="max-w-2xl text-lg">Geist para el texto: claro, sobrio y legible en párrafos largos.</p>
            <p className="max-w-2xl text-muted">Texto secundario en plata. 0123456789 · áéíóú ¡¿</p>
            <p className="font-mono text-sm text-accent">JetBrains Mono · npm run build · 2026-12-14</p>
          </div>
        </Block>

        <Block id={sectionIds[3]} eyebrow="Interfaz" title="Componentes">
          <div className="flex flex-wrap items-center gap-4">
            <Button>Botón primario</Button>
            <Button variant="secondary">Botón secundario</Button>
            <Button href="#home" variant="secondary">
              Enlace como botón
            </Button>
            <Button disabled>Desactivado</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {["TypeScript", "React", "Next.js", "Tailwind CSS"].map((name) => (
              <TechBadge key={name}>{name}</TechBadge>
            ))}
          </div>
          <p className="flex flex-wrap gap-6">
            <TextLink href="#home">Enlace interno</TextLink>
            <TextLink href="https://nextjs.org" externalLabel="se abre en una pestaña nueva">
              Enlace externo
            </TextLink>
          </p>
          <div>
            <Tooltip text="Pista breve. Escape la oculta.">
              <Button variant="secondary">Con tooltip</Button>
            </Tooltip>
          </div>
        </Block>

        <Block id={sectionIds[4]} eyebrow="Diálogo" title="Modal">
          <div>
            <Button onClick={() => setOpen(true)}>Abrir modal</Button>
          </div>
          <Modal open={open} onClose={() => setOpen(false)} title="Base de modal" closeLabel="Cerrar">
            <p className="text-muted">
              Usa el diálogo nativo: el resto de la página queda inerte, Escape lo cierra y el foco vuelve al
              botón que lo abrió.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setOpen(false)}>Entendido</Button>
            </div>
          </Modal>
        </Block>

        <Block id={sectionIds[5]} eyebrow="Marca" title="Logos">
          <LogoBoard />
        </Block>
      </main>
    </MotionProvider>
  );
}
