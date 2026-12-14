import type { AnchorHTMLAttributes } from "react";
import { ArrowUpRightIcon } from "./icons";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  /** Localised "opens in a new tab"; giving it makes the link external. */
  externalLabel?: string;
};

export function TextLink({ externalLabel, className = "", children, ...props }: Props) {
  return (
    <a
      {...props}
      {...(externalLabel && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center gap-1 text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent ${className}`}
    >
      {children}
      {externalLabel && (
        <>
          <ArrowUpRightIcon width="14" height="14" />
          <span className="sr-only"> ({externalLabel})</span>
        </>
      )}
    </a>
  );
}
