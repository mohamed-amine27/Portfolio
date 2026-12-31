"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  BrainCircuit,
  CheckCircle2,
  Layers,
  LineChart,
  ChevronDown,
  Code2,
  ExternalLink,
  Lightbulb,
  Star,
  type LucideIcon,
} from "lucide-react";
import type { Project, ProjectCategory } from "@/lib/data";
import { useLocale } from "@/lib/i18n";

const categoryIcon: Record<Project["category"], LucideIcon> = {
  agents: Bot,
  ml: BrainCircuit,
  data: LineChart,
  mlops: Layers,
  software: Code2,
};


function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="font-mono text-[11px] text-primary-2 mb-2">{label}</div>
      {children}
    </div>
  );
}

function CaseStudy({ p }: { p: Project }) {
  const { t, locale } = useLocale();
  const ui = t.projectUi;
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="overflow-hidden"
    >
      <div className="flex flex-col gap-6 border-t border-border pt-6 mt-2">
        <Field label={ui.problem}>
          <p className="text-sm text-muted">{p.problem}</p>
        </Field>

        <Field label={ui.built}>
          <ul className="space-y-2">
            {p.built.map((h, i) => (
              <li key={i} className="flex gap-2 text-sm text-muted">
                <CheckCircle2 size={14} className="mt-[3px] shrink-0 text-primary" />
                {h}
              </li>
            ))}
          </ul>
        </Field>

        {p.architecture && (
          <Field label={ui.architecture}>
            <p className="text-sm text-muted">{p.architecture}</p>
          </Field>
        )}

        {p.challenges && p.challenges.length > 0 && (
          <Field label={ui.challenges}>
            <ul className="space-y-1.5">
              {p.challenges.map((c, i) => (
                <li key={i} className="text-sm text-muted flex gap-2">
                  <span className="text-amber shrink-0">▸</span>
                  {c}
                </li>
              ))}
            </ul>
          </Field>
        )}

        {p.solution && (
          <Field label={ui.solution}>
            <p className="text-sm text-muted">{p.solution}</p>
          </Field>
        )}

        {p.results.length > 0 && (
          <Field label={ui.results}>
            <div className="flex flex-wrap gap-6">
              {p.results.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-xl font-bold text-gradient">
                    {m.value}
                  </div>
                  <div className="font-mono text-[10px] text-dim">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </Field>
        )}

        {p.lesson && (
          <Field label={ui.lesson}>
            <p className="text-sm text-muted flex gap-2">
              <Lightbulb size={15} className="text-amber shrink-0 mt-0.5" />
              {p.lesson}
            </p>
          </Field>
        )}

        <div className="flex flex-wrap gap-3 border-t border-border pt-5">
          {p.repo ? (
            <a
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              className="glow-btn inline-flex items-center gap-1.5 rounded-lg bg-gradient-brand px-4 py-2.5 font-mono text-xs font-medium text-white"
            >
              <Code2 size={13} /> {ui.code}
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 font-mono text-xs text-dim">
              <Code2 size={13} /> {locale === "fr" ? "Code non public" : "Code not public"}
            </span>
          )}
          {p.demo ? (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 font-mono text-xs transition-colors hover:border-secondary hover:text-secondary-2"
            >
              <ExternalLink size={13} />{" "}
              {ui.demo}
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 font-mono text-xs text-dim">
              <ExternalLink size={13} /> {locale === "fr" ? "Pas de démo publique" : "No public demo"}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { t, locale } = useLocale();
  const ui = t.projectUi;
  const projects = t.projects;
  const projectCategories = ui.categories;
  const categoryLabel = Object.fromEntries(projectCategories.map((c) => [c.id, c.label])) as Record<string, string>;
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  // Deep links like #project-scelle (used by the "rôles" section) open the
  // matching case study and reset the filter so it is visible.
  useEffect(() => {
    const open = () => {
      const m = window.location.hash.match(/^#project-(.+)$/);
      if (!m) return;
      const slug = m[1];
      setFilter("all");
      setExpanded(slug);
      // Scroll once the opening has started, then correct the position after
      // any previously open project has finished collapsing.
      const scrollToCard = (behavior: ScrollBehavior) =>
        document.getElementById(`project-${slug}`)?.scrollIntoView({ behavior, block: "start" });
      setTimeout(() => {
        // Long jumps cross pinned sections: go straight there instead of
        // animating through several screens.
        const top = document.getElementById(`project-${slug}`)?.getBoundingClientRect().top ?? 0;
        scrollToCard(Math.abs(top) > window.innerHeight * 2.5 ? "instant" : "smooth");
      }, 380);
      // A long smooth scroll can be cut short by the pinned sections it
      // crosses: snap to the card if it is still not in place.
      const settle = () => {
        const top = document.getElementById(`project-${slug}`)?.getBoundingClientRect().top ?? 0;
        if (Math.abs(top - 96) > 40) scrollToCard("instant");
      };
      setTimeout(settle, 1000);
      setTimeout(settle, 1600);
    };
    open();
    window.addEventListener("hashchange", open);
    // Handle in-page project links ourselves, so the browser's own anchor
    // jump does not race with the card opening.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#project-"]');
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      history.replaceState(null, "", link.getAttribute("href"));
      open();
    };
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", open);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const filtered = useMemo(
    () => projects.filter((p) => filter === "all" || p.category === filter),
    [filter, projects]
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {projectCategories.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
            className={`font-mono text-xs rounded-full border px-4 py-2 transition-all ${
              filter === c.id
                ? "border-transparent bg-gradient-brand text-white shadow-[0_6px_18px_-8px_var(--primary)]"
                : "border-border text-muted hover:text-text hover:border-secondary"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <motion.div layout className="flex flex-col gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => {
            const isOpen = expanded === p.slug;
            const featured = p.slug === "mokai";
            const Icon = categoryIcon[p.category];
            return (
              <motion.article
                key={p.slug}
                id={`project-${p.slug}`}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className={`card card-hover scroll-mt-24 overflow-hidden ${
                  featured ? "border-gradient" : ""
                }`}
              >
                {/* Decorative header band — stands in for a screenshot area,
                    color-coded by project category. */}
                <div className="relative flex h-20 items-center justify-between overflow-hidden bg-gradient-to-br from-primary/15 via-secondary/10 to-transparent px-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-10 h-32 w-32 rounded-full bg-gradient-brand opacity-20 blur-2xl"
                  />
                  <Icon size={26} className="text-primary-2" strokeWidth={1.6} />
                  <span className="font-mono text-[10.5px] text-dim">
                    {categoryLabel[p.category]}
                  </span>
                </div>

                <div className="p-6 pt-5">
                  <button
                    onClick={() => setExpanded(isOpen ? null : p.slug)}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="font-mono text-[11px] text-dim">
                          {p.period ? `${p.period} · ${p.context}` : p.context}
                        </span>
                        {p.status && (
                          <span className="font-mono text-[10px] text-primary-2 border border-primary/40 rounded-full px-2.5 py-0.5">
                            {p.status}
                          </span>
                        )}
                        {featured && (
                          <span className="font-mono text-[10px] text-amber border border-amber/40 rounded-full px-2.5 py-0.5 flex items-center gap-1">
                            <Star size={9} /> {locale === "fr" ? "phare" : "flagship"}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-semibold">
                        {p.title}
                      </h3>
                      <div className="mb-2 text-sm text-secondary-2">
                        {p.subtitle}
                      </div>
                      <p className="text-muted text-sm max-w-[65ch]">
                        {p.summary}
                      </p>
                      {!isOpen && p.results.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                          {p.results.slice(0, 4).map((m) => (
                            <div key={m.label} className="flex items-baseline gap-1.5">
                              <span className="font-display text-base font-bold text-gradient">
                                {m.value}
                              </span>
                              <span className="font-mono text-[10px] text-dim">
                                {m.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0 mt-1 text-dim"
                    >
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                  </div>

                  <AnimatePresence>
                    {isOpen && <CaseStudy p={p} />}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
