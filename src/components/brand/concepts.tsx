import type { SVGProps } from "react";
import { Logo } from "./Logo";

// Lab only. "A" is the temporary mark in use; B and C are the discarded options.
type Props = SVGProps<SVGSVGElement> & {
  /** Paint the middle shard with the text colour too. */
  mono?: boolean;
};

function Mark({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="currentColor" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

const tone = (mono?: boolean) => (mono ? "currentColor" : "var(--accent)");

/** B · A cut gem: the fault lines leave a diagonal through the middle. */
export function LogoPrism({ mono, ...props }: Props) {
  return (
    <Mark {...props}>
      <path d="M24 3 39.5 19 17 15.5l-5.5.5Z" />
      <path d="M5 24l8.5-5L43 24l-8.5 5Z" fill={tone(mono)} />
      <path d="M24 45 8.5 29 31 32.5l5.5-.5Z" />
    </Mark>
  );
}

/** C · The sculpture reduced to three pieces: hair, jaw and hood. */
export function LogoBust({ mono, ...props }: Props) {
  return (
    <Mark {...props}>
      <path d="M10 18C12 8 22 3 33 4l-4 4c6 0 10 3 12 8-9-5-20-4-31 2Z" />
      <path d="M36 17c1 10-4 17-13 20 7-7 10-13 9-20Z" fill={tone(mono)} />
      <path d="M12 21c-.5 6 2 11 7 14-2-5-3-10-2.500-16Z" />
      <path d="m4 37 10-3c2 4 5 7 9 9l-1 4c-8-2-14-5-18-10Z" />
      <path d="m44 37-10-3c-2 4-5 7-9 9l1 4c8-2 14-5 18-10Z" />
    </Mark>
  );
}

export const logoConcepts = [
  { id: "blade", name: "A · Filo (en uso, provisional)", Logo, idea: "Dos hojas curvas y una esquirla dibujan una S." },
  { id: "prism", name: "B · Prisma", Logo: LogoPrism, idea: "Una gema partida en tres; las grietas cruzan en diagonal." },
  { id: "bust", name: "C · Silueta", Logo: LogoBust, idea: "La escultura en tres piezas: pelo, mandíbula y capucha." },
] as const;
