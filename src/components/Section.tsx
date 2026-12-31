"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  const head = useRef<HTMLDivElement>(null);

  // Editorial reveal, once per section: the eyebrow rule draws, the title
  // rises out of its mask, the lead fades in.
  useEffect(() => {
    const el = head.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The text stays visible by default: the reveal tween is only created
    // when the heading enters the viewport, so a missed trigger can never
    // leave a section blank.
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: () => {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.from("[data-s='title']", { yPercent: 105, duration: 0.8 });
          if (el.querySelector("[data-s='lead']")) {
            tl.from("[data-s='lead']", { y: 10, autoAlpha: 0, duration: 0.6 }, "-=0.45");
          }
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id={id} className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={head} className="mb-14 grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="overflow-hidden pb-1">
              <h2 data-s="title" className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.015em] sm:text-[2.6rem]">
                {title}
              </h2>
            </div>
          </div>
          {description && (
            <p data-s="lead" className="max-w-[48ch] text-[15px] leading-relaxed text-muted lg:justify-self-end lg:pb-1">
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
