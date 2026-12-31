"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { content, type Content, type Locale } from "./data";

type Ctx = { locale: Locale; t: Content; setLocale: (l: Locale) => void };

const LocaleContext = createContext<Ctx>({ locale: "fr", t: content.fr, setLocale: () => {} });

// Language priority: ?lang=en|fr in the URL (handy to send an English link
// to a recruiter), then the visitor's last choice, then the browser language.
function detect(): Locale {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "en" || fromUrl === "fr") return fromUrl;
  try {
    const stored = window.localStorage.getItem("lang");
    if (stored === "en" || stored === "fr") return stored;
  } catch {}
  return navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  useEffect(() => {
    // Client-only detection (URL, storage, navigator) can't run during SSR.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocaleState(detect());
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content[locale].meta.title;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem("lang", l);
    } catch {}
    const url = new URL(window.location.href);
    url.searchParams.set("lang", l);
    window.history.replaceState(null, "", url.toString());
  }, []);

  return (
    <LocaleContext.Provider value={{ locale, t: content[locale], setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export const useLocale = () => useContext(LocaleContext);
