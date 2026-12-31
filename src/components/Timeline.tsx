"use client";

// Academic path (the former timeline): degrees, most recent first, each with
// its team projects. FarmWise is an academic project, listed under ESPRIT.

import { ArrowUpRight, Code2, GraduationCap } from "lucide-react";
import { useLocale } from "@/lib/i18n";

export default function Timeline() {
  const { t } = useLocale();
  const a = t.academic;
  return (
    <div>
    <ol className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_0.65fr]">
      {a.degrees.map((d, di) => (
        <li key={d.school} className={`card p-6 sm:p-8 ${di === 0 ? "border-gradient" : ""}`}>
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-panel-2">
              <GraduationCap size={20} className="text-primary-2" />
            </span>
            <div>
              <div className="font-mono text-[11px] text-primary-2">{d.period}</div>
              <h3 className="mt-1 font-display text-2xl font-bold leading-tight">{d.school}</h3>
              <div className="mt-1 text-[15px] font-medium text-secondary-2">{d.degree}</div>
            </div>
          </div>
          <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-muted">{d.text}</p>
          {"role" in d && d.role && (
            <p className="mt-4 max-w-[62ch] border-l-2 border-secondary pl-4 text-[15px] leading-relaxed text-text">{d.role}</p>
          )}

          <div className="mt-6 font-mono text-[11px] text-dim">{a.projectsLabel}</div>
          <ul className={`mt-3 grid gap-3 ${d.projects.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {d.projects.map((p, pi) => {
              const featured = di === 0 && pi === 0;
              return (
                <li key={p.name} className={`rounded-xl border border-border bg-panel-2/40 p-4 ${featured ? "sm:col-span-2" : ""}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className={`font-display font-bold ${featured ? "text-lg" : "text-[15px]"}`}>{p.name}</span>
                    {p.period && <span className="font-mono text-[10.5px] text-dim">{p.period}</span>}
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{p.text}</p>
                  <div className="mt-2 flex flex-wrap gap-4">
                    {p.slug && (
                      <a href={`#project-${p.slug}`} className="inline-flex items-center gap-1 font-mono text-[11px] text-primary-2 hover:underline">
                        {a.open} <ArrowUpRight size={11} />
                      </a>
                    )}
                    {"repo" in p && p.repo && (
                      <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-[11px] text-primary-2 hover:underline">
                        <Code2 size={11} /> GitHub
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ol>
    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div className="card p-5">
        <div className="mb-3 font-mono text-[11px] text-dim">{t.hero.certLabel}</div>
        <ul className="space-y-1.5 text-[14px] text-muted">
          {t.certificates.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
      <div className="card p-5">
        <div className="mb-3 font-mono text-[11px] text-dim">{t.hero.langLabel}</div>
        <div className="flex flex-wrap gap-1.5">
          {t.languages.map((l) => (
            <span key={l.name} className="chip">
              {l.name} ({l.level})
            </span>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}
