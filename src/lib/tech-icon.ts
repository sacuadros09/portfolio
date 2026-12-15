import { stack } from "@/content/stack";
import { techIcons, type TechIconName } from "@/content/tech-icons";

/** The icons the Tech Stack section already uses, found by the technology's name. */
const byName = new Map<string, TechIconName>(
  stack.flatMap((category) =>
    category.skills.flatMap((skill) =>
      skill.icon && typeof skill.name === "string" ? [[skill.name.toLowerCase(), skill.icon] as const] : [],
    ),
  ),
);

/** The SVG path of a technology's logo, or `undefined` when there is none (it then shows as text only). */
export function techIconPath(name: string): string | undefined {
  const icon = byName.get(name.toLowerCase());
  return icon ? techIcons[icon] : undefined;
}
