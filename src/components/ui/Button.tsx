import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition duration-200 motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-accent text-on-accent hover:shadow-[0_10px_30px_-12px_var(--accent)]",
  secondary: "glass border-line-strong! text-ink hover:border-accent!",
};

type Variant = { variant?: keyof typeof variants };

/** A link when it has `href`, a button otherwise. */
export function Button(
  props:
    | (Variant & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
    | (Variant & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }),
) {
  const { variant = "primary", className = "", ...rest } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  return rest.href === undefined ? (
    <button type="button" {...rest} className={classes} />
  ) : (
    <a {...rest} className={classes} />
  );
}
