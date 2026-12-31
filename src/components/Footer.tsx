"use client";

import { Code2, FileDown, Link2, Mail } from "lucide-react";
import Logo from "./Logo";
import { profile } from "@/lib/data";
import { useLocale } from "@/lib/i18n";

export default function Footer() {
  const { t, locale } = useLocale();
  const NAV_LINKS = t.nav.links.filter((l) => l.href !== "#contact");
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo size={26} />
              <span className="font-display text-sm font-semibold">
                {profile.name}
              </span>
            </div>
            <p className="mt-3 max-w-[36ch] text-sm text-muted">
              {t.footer.line}
            </p>
            <a
              href={profile.cv[locale]}
              download
              className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 font-mono text-xs text-muted transition-colors hover:border-primary hover:text-text"
            >
              <FileDown size={13} /> {t.hero.secondary}
            </a>
          </div>

          <div>
            <div className="font-mono text-[11px] text-dim mb-3">
              {t.nav.links.length ? "Navigation" : ""}
            </div>
            <ul className="space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] text-dim mb-3">
              contact
            </div>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
                >
                  <Mail size={14} /> {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
                >
                  <Link2 size={14} /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`https://github.com/${profile.github}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
                >
                  <Code2 size={14} /> GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        
      </div>
    </footer>
  );
}
