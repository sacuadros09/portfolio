import type { SVGProps } from "react";
import { mark, type MarkVariant } from "./mark";

type Props = SVGProps<SVGSVGElement> & { variant?: MarkVariant; height?: number };

/** Painted with the mark colour of the theme. Decorative: whatever wraps it must carry the accessible name. */
export function Logo({ variant = "full", height = 48, ...props }: Props) {
  const logo = mark(variant);
  return (
    <svg
      viewBox={logo.viewBox}
      width={Math.round((height * logo.width) / logo.height)}
      height={height}
      fill="var(--mark)"
      fillRule="evenodd"
      aria-hidden="true"
      {...props}
    >
      {logo.pieces.map((piece) => (
        <path key={piece.id} d={piece.d} />
      ))}
    </svg>
  );
}
