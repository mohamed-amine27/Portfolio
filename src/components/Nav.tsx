"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileDown, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";
import LangToggle from "./LangToggle";
import { profile } from "@/lib/data";
import { useLocale } from "@/lib/i18n";

export default function Nav() {
  const { t, locale } = useLocale();
  const LINKS = t.nav.links;
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = LINKS.map((l) =>
      document.getElementById(l.href.slice(1))
    ).filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    sections.forEach((el) => observer.observe(el));

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [LINKS]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-border bg-bg/85 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <Logo />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold">
              {profile.name}
            </span>
            <span className="hidden font-mono text-[10.5px] text-dim sm:block">
              {t.hero.role}
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative rounded-md px-2.5 py-2 font-mono text-xs transition-colors ${
                active === l.href
                  ? "text-text"
                  : "text-muted hover:text-text"
              }`}
            >
              {l.label}
              {active === l.href && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-gradient-brand"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LangToggle />
          <a
            href={profile.cv[locale]}
            download
            className="hidden items-center gap-1.5 rounded-md border border-border px-3 py-2 font-mono text-xs text-muted transition-colors hover:border-primary hover:text-text lg:flex"
          >
            <FileDown size={13} /> {t.nav.cv}
          </a>
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-primary hover:text-text lg:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-3 font-mono text-sm transition-colors ${
                    active === l.href
                      ? "bg-panel-2 text-text"
                      : "text-muted hover:bg-panel-2 hover:text-text"
                  }`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href={profile.cv[locale]}
                download
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center gap-2 rounded-lg border border-border px-3 py-3 font-mono text-sm text-muted transition-colors hover:border-primary hover:text-text"
              >
                <FileDown size={14} /> {t.hero.secondary}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
