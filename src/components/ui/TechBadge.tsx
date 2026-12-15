type Props = {
  children: React.ReactNode;
  /** SVG path (24 × 24) of a technology logo, drawn small and in the text colour. */
  icon?: string;
};

export function TechBadge({ children, icon }: Props) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface/70 px-2.5 py-1 font-mono text-xs text-muted">
      {icon && (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-3.5 shrink-0 opacity-80">
          <path d={icon} />
        </svg>
      )}
      {children}
    </span>
  );
}
