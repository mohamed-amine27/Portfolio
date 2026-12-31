"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowDown, Code2, FileDown, Link2, Mail, MapPin, MousePointer2 } from "lucide-react";
import { profile } from "@/lib/data";
import { useLocale } from "@/lib/i18n";
import HeroFallback from "./HeroFallback";

export default function Hero() {
  const { t, locale } = useLocale();
  const h = t.hero;
  const root = useRef<HTMLElement>(null);

  // Entrance choreography, once: eyebrow, headline lines, then the rest.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero='eyebrow']", { y: 12, autoAlpha: 0, duration: 0.6 })
        .from("[data-hero='title']", { yPercent: 40, autoAlpha: 0, duration: 0.9 }, "-=0.3")
        .from("[data-hero='rest'] > *", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, "-=0.5")
        .from("[data-hero='photo']", { scale: 0.9, autoAlpha: 0, duration: 0.8 }, 0.6);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-4">
          {/* Headline + bio + CTAs */}
          <div className="relative z-10">
            <div data-hero="eyebrow" className="mb-7 flex flex-wrap items-center gap-3">
              <span className="font-display text-[15px] font-bold tracking-tight text-text">{h.role}</span>
              <span className="h-4 w-px bg-border" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[10.5px] text-primary-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary shadow-[0_0_6px_var(--primary)]" />
                {h.availability}
              </span>
            </div>

            <div className="overflow-hidden pb-1">
              <h1
                data-hero="title"
                className="max-w-[18ch] font-display text-[clamp(2.2rem,3.9vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.025em]"
              >
                {h.statement}
              </h1>
            </div>

            <div data-hero="rest">
              <p className="mt-6 max-w-[58ch] text-[16px] leading-relaxed text-muted">{h.detail}</p>

              <div className="mt-6">
                <div className="mb-2 font-mono text-[10.5px] text-dim">{h.rolesLabel}</div>
                <div className="flex flex-wrap gap-2">
                  {t.roles.map((r) => (
                    <a
                      key={r.role}
                      href="#roles"
                      className="rounded-full border border-secondary/40 bg-secondary/10 px-3 py-1 font-mono text-[11px] text-secondary-2 transition-colors hover:border-secondary hover:text-text"
                    >
                      {r.role}
                    </a>
                  ))}
                </div>
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-4">
                {h.stats.map((s) => (
                  <div key={s.label}>
                    <dd className="font-display text-[1.75rem] font-bold leading-none text-gradient">{s.value}</dd>
                    <dt className="mt-1.5 font-mono text-[10.5px] leading-snug text-dim">{s.label}</dt>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#mokai" className="glow-btn rounded-lg bg-gradient-brand px-5 py-3 font-mono text-sm font-medium text-white transition-transform">
                  {h.ctaProjects}
                </a>
                <a
                  href={profile.cv[locale]}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 font-mono text-sm transition-all hover:-translate-y-0.5 hover:border-primary"
                >
                  <FileDown size={14} /> {h.secondary}
                </a>
                <span className="ml-1 flex items-center gap-1">
                  <a
                    href={`https://github.com/${profile.github}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-panel hover:text-text"
                  >
                    <Code2 size={18} />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-panel hover:text-text"
                  >
                    <Link2 size={18} />
                  </a>
                  <a
                    href="#contact"
                    aria-label={h.primary}
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-panel hover:text-text"
                  >
                    <Mail size={18} />
                  </a>
                </span>
              </div>
            </div>
          </div>

          {/* 3D stage: the WebGL constellation anchors itself to this box. */}
          <div className="relative">
            <div
              id="hero-stage"
              role="img"
              aria-label={h.sceneLabel}
              className="relative mx-auto aspect-square w-full max-w-[360px] sm:max-w-[520px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[18%] rounded-full bg-gradient-to-br from-primary/20 via-secondary/15 to-transparent blur-[70px]"
              />
              <HeroFallback />
              <span className="pointer-events-none absolute right-2 top-4 hidden items-center gap-1.5 font-mono text-[10.5px] text-dim lg:flex">
                <MousePointer2 size={11} /> MOKAI · 11 agents
              </span>
            </div>

            <div
              data-hero="photo"
              className="card absolute bottom-2 left-0 z-10 flex w-fit items-center gap-3 rounded-2xl p-2.5 pr-4 sm:bottom-6"
            >
              <div className="relative h-14 w-14 overflow-hidden rounded-xl">
                <Image src={profile.photo} alt={h.photoAlt} fill sizes="56px" className="object-cover object-[50%_25%]" priority />
              </div>
              <div className="leading-tight">
                <div className="font-display text-sm font-semibold">{profile.name}</div>
                <div className="mt-1 flex items-center gap-1 font-mono text-[10.5px] text-dim">
                  <MapPin size={11} className="text-primary" /> {t.card.location}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#roles" aria-label={h.scroll} className="mx-auto mt-8 flex w-fit items-center justify-center text-dim hover:text-text">
        <ArrowDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
