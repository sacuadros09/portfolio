type Props = {
  title: string;
  /** Short technical label above the title. */
  eyebrow?: string;
  description?: string;
  id?: string;
};

export function SectionHeading({ title, eyebrow, description, id }: Props) {
  return (
    <div className="reveal flex max-w-2xl flex-col gap-3">
      {eyebrow && (
        <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-accent uppercase">
          {/* Small cut shard, the brand motif at its quietest. */}
          <span aria-hidden="true" className="h-2 w-6 bg-accent [clip-path:polygon(0_100%,100%_0,70%_100%)]" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="text-title font-bold">
        {title}
      </h2>
      {description && <p className="text-muted">{description}</p>}
    </div>
  );
}
