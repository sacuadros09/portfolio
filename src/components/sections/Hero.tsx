import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { TextLink } from "@/components/ui/TextLink";
import type { Profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { HeroScene } from "./HeroScene";

type Props = { locale: Locale; t: Dictionary["hero"]; profile: Profile };

/** Delay, in the CSS entrance, of each line of text. */
const at = (seconds: number) => ({ animationDelay: `${seconds}s` });

/**
 * Text on the left, sculpture on the right, one shared dark stage in both themes.
 * The text is server rendered and usable before any script runs.
 */
export function Hero({ locale, t, profile }: Props) {
  const { github, linkedin, email } = profile.links;
  const cv = profile.cv[locale];
  const links = [
    github && { href: github, label: "GitHub" },
    linkedin && { href: linkedin, label: "LinkedIn" },
  ].filter((link) => !!link);

  return (
    <section id="home" tabIndex={-1} aria-labelledby="home-title" data-theme="dark" data-stage className="hero-stage relative text-ink outline-none">
      <div aria-hidden="true" className="hero-light" />

      <div className="mx-auto flex max-w-page flex-col px-6 lg:min-h-svh lg:justify-center">
        <div className="relative z-10 flex flex-col items-start pt-28 lg:max-w-[38rem] lg:py-28">
          <p className="hero-rise flex items-center gap-3 text-lg text-ink sm:text-xl" style={at(0)}>
            <span aria-hidden="true" className="h-2 w-6 bg-accent [clip-path:polygon(0_100%,100%_0,70%_100%)]" />
            {t.greeting}
          </p>
          <h1 id="home-title" className="hero-title hero-rise mt-4 font-bold" style={at(0.08)}>
            {t.title}
          </h1>
          <p className="hero-rise mt-6 border-l-2 border-accent pl-4 font-heading text-lg font-medium text-accent sm:text-xl" style={at(0.2)}>
            {t.role}
          </p>
          <p className="hero-rise mt-5 max-w-[34rem] text-pretty text-base leading-relaxed text-muted sm:text-lg" style={at(0.3)}>
            {t.description}
          </p>

          <div className="hero-settle mt-8 flex flex-wrap gap-3" style={at(0.4)}>
            <Magnetic>
              <Button href="#projects">
                {t.viewProjects}
                <span aria-hidden="true" className="nudge-down">↓</span>
              </Button>
            </Magnetic>
            {cv && (
              <Magnetic>
                <Button href={cv} download variant="secondary">
                  {t.downloadCv}
                </Button>
              </Magnetic>
            )}
          </div>

          {(links.length > 0 || email) && (
            <ul aria-label={t.links} className="hero-settle mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm" style={at(0.5)}>
              {links.map((link) => (
                <li key={link.label} className="flex min-h-11 items-center">
                  <TextLink href={link.href} externalLabel={t.newTab}>
                    {link.label}
                  </TextLink>
                </li>
              ))}
              {email && (
                <li className="flex min-h-11 items-center">
                  <TextLink href={`mailto:${email}`}>{t.email}</TextLink>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>

      <HeroScene labels={{ pause: t.pause, play: t.play }} />
    </section>
  );
}
