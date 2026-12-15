"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import type { Locale } from "@/i18n/config";
import { motion } from "@/lib/motion";
import { sectionIds, type Dictionary, type SectionId } from "@/i18n/dictionaries";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";

/**
 * The last section whose top has passed the upper middle of the screen. Read from
 * positions on every scroll, so it cannot fall behind after a jump, a small move
 * back and forth, or a section being rendered again.
 */
function useActiveSection() {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const measure = () => {
      const line = window.innerHeight * 0.45;
      const passed = sectionIds.filter((id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= line;
      });
      setActive(passed.at(-1) ?? "home");
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return active;
}

/** True while a dark stage, such as the hero, is what lies under the bar. */
function useOverStage(initial: boolean) {
  // The home page opens on the stage and other pages do not: start right, without a flash.
  const [over, setOver] = useState(initial);

  useEffect(() => {
    const measure = () => {
      const stage = document.querySelector("[data-stage]");
      setOver(!!stage && stage.getBoundingClientRect().bottom > 72);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return over;
}

export function Navbar({ locale, nav }: { locale: Locale; nav: Dictionary["nav"] }) {
  const scrolled = useActiveSection();
  const pathname = usePathname();
  // Pages under a language, such as a case study, do not contain the sections.
  const inner = pathname.startsWith(`/${locale}/`);
  const base = inner ? `/${locale}` : "";
  const active = inner && pathname.includes("/projects/") ? "projects" : scrolled;
  const overStage = useOverStage(!inner);
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState<{ x: number; width: number } | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const close = useCallback(() => setOpen(false), []);

  // Slide the highlight under the active link; re-measure when the layout changes.
  useEffect(() => {
    const element = list.current!;
    const measure = () => {
      // The list item, not the link, is positioned relative to the list.
      const item = element.querySelector<HTMLElement>("[aria-current]")?.parentElement;
      setPill(item?.offsetWidth ? { x: item.offsetLeft, width: item.offsetWidth } : null);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      menuButton.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", close);
    };
  }, [open, close]);

  const link = (id: SectionId, className: string) => (
    <a
      href={`${base}#${id}`}
      aria-current={active === id ? "location" : undefined}
      onClick={close}
      className={`flex min-h-11 items-center rounded-full text-sm text-muted transition-colors hover:text-ink aria-[current]:text-ink ${className}`}
    >
      {nav[id]}
    </a>
  );

  return (
    <header
      ref={header}
      className="fixed inset-x-0 top-0 z-40 px-3 pt-3"
      // Leaving the header with the keyboard closes the menu.
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <nav
        aria-label={nav.label}
        data-theme={overStage ? "dark" : undefined}
        className="glass glass-nav mx-auto max-w-page rounded-[1.75rem] px-2 py-1.5 text-ink [view-transition-name:site-nav]"
      >
        <div className="flex items-center justify-between gap-2">
          <a
            href={`${base}#home`}
            onClick={close}
            className="flex min-h-11 items-center gap-2 rounded-full px-3 font-heading text-sm leading-tight font-bold"
          >
            <Logo width={24} height={24} className="shrink-0" />
            {/* On narrow phones the mark stands alone; the name stays readable to assistive tech. */}
            <span className="max-[26rem]:sr-only">Santiago Cuadros</span>
          </a>

          <ul ref={list} className="relative hidden lg:flex">
            {pill && (
              <m.li
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 left-0 rounded-full border border-line bg-accent/12"
                initial={false}
                animate={{ x: pill.x, width: pill.width }}
                transition={motion.spring}
              />
            )}
            {sectionIds.map((id) => (
              <li key={id} className="relative">
                {link(id, "px-3.5")}
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-1">
            <LanguageSwitch locale={locale} label={nav.language} />
            <ThemeToggle toLight={nav.toLight} toDark={nav.toDark} />
            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? nav.closeMenu : nav.openMenu}
              onClick={() => setOpen((value) => !value)}
              className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-ink lg:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <div id={menuId} className="lg:hidden">
          <AnimatePresence>
            {open && (
              <m.ul
                className="mt-1.5 max-h-[calc(100svh-6rem)] overflow-y-auto border-t border-line pt-1.5"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: motion.menu }}
              >
                {sectionIds.map((id) => (
                  <li key={id}>{link(id, "px-4 aria-[current]:bg-accent/12")}</li>
                ))}
              </m.ul>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
}
