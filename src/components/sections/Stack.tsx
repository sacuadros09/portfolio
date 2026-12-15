import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Shards } from "@/components/ui/Shards";
import type { Category, CategoryId, Skill } from "@/content/stack";
import { techIcons } from "@/content/tech-icons";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Labels = Dictionary["stack"];

/** The grid from 1024 px, out of 12 columns. */
const places: Record<CategoryId, string> = {
  frontend: "md:col-span-2 lg:col-span-7",
  ai: "md:col-span-2 lg:col-span-5 lg:row-span-2",
  backend: "md:col-span-2 lg:col-span-7",
  agents: "lg:col-span-4",
  design: "lg:col-span-5",
  testing: "md:col-span-2 lg:col-span-3",
};

/** Logo, two letters, or for ideas without either, a pair of shards. */
function SkillIcon({ skill, size }: { skill: Skill; size: string }) {
  if (skill.icon) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={`${size} shrink-0 text-ink`}>
        <path d={techIcons[skill.icon]} />
      </svg>
    );
  }
  if (skill.monogram) {
    return (
      <span aria-hidden="true" className={`${size} grid shrink-0 place-items-center rounded border border-line-strong font-mono text-[0.625rem] text-ink`}>
        {skill.monogram}
      </span>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`${size} shrink-0 fill-accent`}>
      <path d="M3 16 21 3l-7 11Z" />
      <path d="M5 20 15 14l-3 8Z" fillOpacity="0.6" />
    </svg>
  );
}

function SkillList({ skills, locale, prominent, label }: { skills: readonly Skill[]; locale: Locale; prominent?: boolean; label: string }) {
  return (
    <ul
      aria-label={label}
      className={prominent ? "grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2" : "flex flex-wrap gap-2"}
    >
      {skills.map((skill) => {
        const name = typeof skill.name === "string" ? skill.name : skill.name[locale];
        const learning = skill.learning ? " skill-learning" : "";
        return prominent ? (
          <li key={name} className={`skill-tile${learning} flex min-h-24 flex-col justify-between gap-3 rounded-xl p-3`}>
            <SkillIcon skill={skill} size="size-7" />
            <span className="text-sm leading-tight">{name}</span>
          </li>
        ) : (
          <li key={name} className={`skill-chip${learning} inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm`}>
            <SkillIcon skill={skill} size="size-5" />
            {name}
          </li>
        );
      })}
    </ul>
  );
}

type Props = { locale: Locale; t: Labels; title: string; categories: readonly Category[] };

export function Stack({ locale, t, title, categories }: Props) {
  return (
    <section id="stack" tabIndex={-1} aria-labelledby="stack-title" className="relative scroll-mt-4! py-section outline-none">
      <Shards className="top-20 right-4" />
      <SectionHeading id="stack-title" title={title} description={t.intro} />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {categories.map((category) => {
          const known = category.skills.filter((skill) => !skill.learning);
          const learning = category.skills.filter((skill) => skill.learning);
          const name = t.categories[category.id];
          return (
            <GlassCard key={category.id} data-light="" className={`reveal flex flex-col gap-5 ${places[category.id]}`}>
              <h3 className={category.prominent ? "text-2xl font-bold" : "text-lg font-bold"}>{name}</h3>
              <SkillList skills={known} locale={locale} prominent={category.prominent} label={name} />
              {learning.length > 0 && (
                <div className="flex flex-col gap-3 border-t border-line pt-4">
                  <p className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-muted uppercase">
                    <span aria-hidden="true" className="status-mark status-planned" />
                    {t.learning}
                  </p>
                  <SkillList skills={learning} locale={locale} prominent={category.prominent} label={`${name}: ${t.learning}`} />
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
