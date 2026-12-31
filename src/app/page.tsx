"use client";

import dynamic from "next/dynamic";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import SignalRail from "@/components/SignalRail";
import Competencies from "@/components/Competencies";
import MokaiStory from "@/components/MokaiStory";
import ClaimsAgent from "@/components/ClaimsAgent";
import Projects from "@/components/Projects";
import RoleFit from "@/components/RoleFit";
import SkillGraph from "@/components/SkillGraph";
import Timeline from "@/components/Timeline";
import Experience from "@/components/Experience";
import GithubProjects from "@/components/GithubProjects";
import BackgroundFallback from "@/components/BackgroundFallback";
import Footer from "@/components/Footer";
import { profile } from "@/lib/data";
import { useLocale } from "@/lib/i18n";

// The WebGL layer is client-only and loaded after the page shell.
const AgentScene = dynamic(() => import("@/components/three/AgentScene"), { ssr: false });

export default function Home() {
  const { t, locale } = useLocale();
  const s = t.sections;
  return (
    <>
      <AgentScene />
      <BackgroundFallback />
      <a
        href="#roles"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-panel focus:px-3 focus:py-2"
      >
        {t.nav.skip}
      </a>
      <Nav />
      <SignalRail />
      <main>
        <Hero />

        <Section id="roles" title={s.roles.title} description={s.roles.lead}>
          <RoleFit />
        </Section>

        <Section id="expertise" title={t.expertise.title} description={t.expertise.lead}>
          <Competencies />
        </Section>

        <Section id="mokai" title={t.story.title} description={t.story.lead}>
          <MokaiStory />
        </Section>

        <Section id="claims" title={t.claims.title} description={t.claims.lead}>
          <ClaimsAgent />
        </Section>

        <Section id="experience" title={t.experience.title} description={t.experience.lead}>
          <Experience />
        </Section>

        <Section id="timeline" title={s.path.title} description={s.path.lead}>
          <Timeline />
        </Section>

        <Section id="projects" title={s.projects.title} description={s.projects.lead}>
          <Projects />
        </Section>

        <Section id="skills" title={s.graph.title} description={s.graph.lead}>
          <SkillGraph />
        </Section>

        <Section id="github-projects" title={s.github.title} description={s.github.lead}>
          <GithubProjects />
        </Section>

        <Section id="contact" title={s.contact.title}>
          <div className="relative">
            {/* Last anchor: the constellation re-forms behind the card. */}
            <div
              id="contact-stage"
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(560px,95vw)] -translate-x-1/2 -translate-y-1/2"
            />
            <div className="card border-gradient relative overflow-hidden !bg-bg/75 p-8 text-center backdrop-blur-md sm:p-14">
              <p className="mx-auto mb-6 max-w-md text-muted">{s.contact.lead}</p>
              <a
                href={`mailto:${profile.email}`}
                className="mb-8 inline-block font-display text-xl font-semibold transition-colors hover:text-primary-2 sm:text-2xl"
              >
                {profile.email}
              </a>
              <div className="flex flex-wrap justify-center gap-3">
                <a href={`mailto:${profile.email}`} className="glow-btn rounded-lg bg-gradient-brand px-5 py-3 font-mono text-sm font-medium text-white">
                  {t.contact.email}
                </a>
                <a
                  href={profile.cv[locale]}
                  download
                  className="rounded-lg border border-border px-5 py-3 font-mono text-sm transition-colors hover:border-secondary hover:text-secondary-2"
                >
                  {t.contact.cv}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-border px-5 py-3 font-mono text-sm transition-colors hover:border-secondary hover:text-secondary-2"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://github.com/${profile.github}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-border px-5 py-3 font-mono text-sm transition-colors hover:border-secondary hover:text-secondary-2"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
