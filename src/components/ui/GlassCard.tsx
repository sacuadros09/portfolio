import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLElement> & { as?: "div" | "article" | "li" };

export function GlassCard({ as: Element = "div", className = "", ...props }: Props) {
  return <Element {...props} className={`glass rounded-card p-6 ${className}`} />;
}
