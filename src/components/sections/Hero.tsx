import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import type { Dictionary } from "@/i18n/dictionaries";
import { HeroScene } from "./HeroScene";

type Props = { t: Dictionary["hero"] };

/** Delay, in the CSS entrance, of each line of text. */
const at = (seconds: number) => ({ animationDelay: `${seconds}s` });

/**
 * Text on the left, sculpture on the right, one shared stage lit for the theme.
 * The text is server rendered and usable before any script runs.
 */
export function Hero({ t }: Props) {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="home-title" className="hero-stage relative text-ink outline-none">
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
          </div>

        </div>
      </div>

      <HeroScene labels={{ pause: t.pause, play: t.play, shatter: t.shatter }} />
    </section>
  );
}
