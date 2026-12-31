"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, GitFork, Code2 } from "lucide-react";
import { profile, featuredRepoNames } from "@/lib/data";
import { useLocale } from "@/lib/i18n";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
};

const LANG_COLOR: Record<string, string> = {
  Python: "#4fe3c1",
  TypeScript: "#6a8dfc",
  JavaScript: "#f0d857",
  HTML: "#e0668f",
  CSS: "#8b85f0",
  Java: "#f0a857",
};

export default function GithubProjects() {
  const { t } = useLocale();
  const g = t.github;
  const [state, setState] = useState<
    { status: "loading" } | { status: "error" } | { status: "ready"; repos: Repo[] }
  >({ status: "loading" });
  const [lang, setLang] = useState<string>("all");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${profile.github}/repos?per_page=100&sort=updated`
        );
        if (!res.ok) throw new Error("fetch failed");
        const all: Repo[] = await res.json();
        const repos = all
          .filter((r) => !r.fork && !r.archived)
          .filter((r) => !featuredRepoNames.includes(r.name.toLowerCase()));
        if (!cancelled) setState({ status: "ready", repos });
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const languages = useMemo(() => {
    if (state.status !== "ready") return [];
    const set = new Set(state.repos.map((r) => r.language).filter(Boolean));
    return Array.from(set) as string[];
  }, [state]);

  const filtered = useMemo(() => {
    if (state.status !== "ready") return [];
    return state.repos.filter((r) => lang === "all" || r.language === lang);
  }, [state, lang]);

  if (state.status === "loading") {
    return (
      <div className="card p-6 text-sm text-muted animate-pulse">
        {g.loading}
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="card p-6 text-sm text-muted">
        {g.error}{" "}
        <a
          href={`https://github.com/${profile.github}`}
          target="_blank"
          rel="noreferrer"
          className="text-primary underline"
        >
          github.com/{profile.github}
        </a>
        .
      </div>
    );
  }

  if (state.repos.length === 0) {
    return (
      <div className="card p-6 text-sm text-muted">
        {g.empty}{" "}
        <a
          href={`https://github.com/${profile.github}`}
          target="_blank"
          rel="noreferrer"
          className="text-primary underline"
        >
          github.com/{profile.github}
        </a>
        .
      </div>
    );
  }

  return (
    <div>
      {languages.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setLang("all")}
            className={`font-mono text-xs rounded-full border px-4 py-2 transition-all ${
              lang === "all"
                ? "border-transparent bg-gradient-brand text-white shadow-[0_6px_18px_-8px_var(--primary)]"
                : "border-border text-muted hover:text-text hover:border-secondary"
            }`}
          >
            {g.all} ({state.repos.length})
          </button>
          {languages.map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`font-mono text-xs rounded-full border px-4 py-2 transition-all ${
                lang === l
                  ? "border-transparent bg-gradient-brand text-white shadow-[0_6px_18px_-8px_var(--primary)]"
                  : "border-border text-muted hover:text-text hover:border-secondary"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((r) => (
            <motion.a
              key={r.id}
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="card card-hover flex flex-col gap-3 p-5"
            >
              <div className="flex items-center gap-2">
                <Code2 size={15} className="text-primary shrink-0" />
                <h3 className="font-display text-base font-semibold truncate">
                  {r.name}
                </h3>
              </div>
              <p className="text-sm text-muted line-clamp-2 min-h-[2.6em]">
                {r.description || g.noDescription}
              </p>
              <div className="mt-auto flex items-center gap-4 pt-2 font-mono text-[11px] text-dim">
                {r.language && (
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        background: LANG_COLOR[r.language] ?? "var(--text-dim)",
                      }}
                    />
                    {r.language}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Star size={11} /> {r.stargazers_count}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork size={11} /> {r.forks_count}
                </span>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
