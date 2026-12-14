import { TechBadge } from "@/components/ui/TechBadge";
import { TextLink } from "@/components/ui/TextLink";
import type { Project, ProjectStatus } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries";

type Labels = Dictionary["projects"];

/** Shape and words tell the status apart, not colour alone. */
export function ProjectStatusBadge({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs text-ink">
      <span aria-hidden="true" className={`status-mark status-${status}`} />
      {label}
    </span>
  );
}

/** Technologies, labelled as proposed while nothing is built. */
export function Technologies({ project, t }: { project: Project; t: Labels }) {
  const label = project.status === "planned" ? t.proposed : t.technologies;
  return (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">{label}</p>
      <ul aria-label={label} className="flex flex-wrap gap-2">
        {project.technologies.map((name) => (
          <li key={name}>
            <TechBadge>{name}</TechBadge>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Repository and demo, only when a real address exists. */
export function ProjectLinks({ project, t }: { project: Project; t: Labels }) {
  const { repository, demo } = project.links ?? {};
  if (!repository && !demo) return null;
  return (
    <p className="flex flex-wrap gap-6">
      {repository && (
        <TextLink href={repository} externalLabel={t.newTab}>
          {t.repository}
        </TextLink>
      )}
      {demo && (
        <TextLink href={demo} externalLabel={t.newTab}>
          {t.demo}
        </TextLink>
      )}
    </p>
  );
}
