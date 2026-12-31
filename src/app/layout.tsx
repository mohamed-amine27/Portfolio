import type { Metadata } from "next";
import "@fontsource/syne/600.css";
import "@fontsource/syne/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";
import { LocaleProvider } from "@/lib/i18n";
import { content, profile } from "@/lib/data";

const fr = content.fr.meta;
const en = content.en.meta;

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: fr.title,
  description: fr.description,
  keywords: [
    "AI Engineer",
    "Ingénieur IA",
    "Machine Learning Engineer",
    "Data Scientist",
    "Software Engineer",
    "IA générative",
    "Generative AI",
    "AI agents",
    "multi-agent systems",
    "RAG",
    "LLM",
    "LLMOps",
    "MLOps",
    "LangGraph",
    "Python",
    "Tunis",
    profile.name,
  ],
  authors: [{ name: profile.name, url: profile.site }],
  alternates: {
    canonical: "/",
    languages: { fr: "/?lang=fr", en: "/?lang=en" },
  },
  openGraph: {
    title: fr.title,
    description: fr.description,
    type: "profile",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    url: profile.site,
  },
  twitter: { card: "summary_large_image", title: en.title, description: en.description },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "AI Engineer",
  url: profile.site,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Ariana", addressCountry: "TN" },
  alumniOf: [{ "@type": "CollegeOrUniversity", name: "ESPRIT" }],
  knowsAbout: ["Generative AI", "AI Agents", "Retrieval-Augmented Generation", "LLM Evaluation", "Machine Learning", "MLOps", "Python"],
  knowsLanguage: ["ar", "fr", "en"],
  sameAs: [profile.linkedin, `https://github.com/${profile.github}`],
};

// Runs before paint to avoid a light/dark flash. Dark is the default look.
const themeInitScript = `
(function() {
  try {
    var stored = window.localStorage.getItem('theme');
    var theme = stored || 'dark';
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <LocaleProvider>{children}</LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
