import type { SVGProps } from "react";
import { personalMark } from "./mark";

type Props = SVGProps<SVGSVGElement> & {
  /** Paint the accent piece with the text colour too. */
  mono?: boolean;
};

/** Decorative: whatever wraps it must carry the accessible name. */
export function Logo({ mono, ...props }: Props) {
  return (
    <svg viewBox={personalMark.viewBox} width="48" height="48" fill="currentColor" aria-hidden="true" {...props}>
      {personalMark.pieces.map((piece) => (
        <path key={piece.id} d={piece.d} fill={piece.accent && !mono ? "var(--accent)" : undefined} />
      ))}
    </svg>
  );
}
