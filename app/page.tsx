"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/SectionNav";
import SeasonPicker from "@/components/SeasonPicker";
import LifecycleFlow from "@/components/LifecycleFlow";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import LayerScrollLock from "@/components/LayerScrollLock";
import { useLanguage } from "@/components/LanguageProvider";
import { useIsMobile } from "@/lib/useIsMobile";
import { SKILLS_FLAT } from "@/lib/skills";
import { PILLARS, type Localised } from "@/lib/wisafe-data";
import type { Lang } from "@/lib/i18n";
import type { ProjectDetail } from "@/components/ProjectModal";

const FrozenKeyboard = dynamic(() => import("@/components/FrozenKeyboard"), {
  ssr: false,
});
const ProjectModal = dynamic(() => import("@/components/ProjectModal"), {
  ssr: false,
});
const TechText = dynamic(() => import("@/components/TechText"), {
  ssr: false,
});

function pick(loc: Localised, lang: Lang): string {
  return loc[lang];
}

export default function Home() {
  const { t, lang } = useLanguage();
  const isMobile = useIsMobile();
  const [activeProject, setActiveProject] = useState<ProjectDetail | null>(
    null
  );

  const scrollToSection = (section: string) => {
    document
      .querySelector<HTMLElement>(`[data-kb-section="${section}"]`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <SmoothScroll>
      <LayerScrollLock />
      <div className="relative">
        {/* Desktop: persistent 3D scene fullscreen behind content */}
        {!isMobile && (
          <div className="fixed inset-0 z-10">
            <FrozenKeyboard />
          </div>
        )}

        {/* Header */}
        <header className="fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <span
              data-cursor="hover"
              className="text-sm font-semibold tracking-tight text-ice-100 whitespace-nowrap"
            >
              WI-Safe
            </span>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <SeasonPicker />
            <span className="hidden md:inline-flex gap-2">
              <button
                type="button"
                onClick={() => scrollToSection("experience")}
                data-cursor="hover"
                className="frost-btn !py-1.5 !px-3 !text-xs"
              >
                {t("header.architectureBtn")}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("comparison")}
                data-cursor="hover"
                className="frost-btn !py-1.5 !px-3 !text-xs"
              >
                {t("header.compareBtn")}
              </button>
              <Link
                href="/contact"
                data-cursor="hover"
                className="frost-btn frost-btn--primary !py-1.5 !px-3 !text-xs"
              >
                {t("header.contactBtn")}
              </Link>
            </span>
          </div>
        </header>

        <SectionNav />

        <main className="relative pointer-events-none">
          {/* Hero */}
          <section
            data-kb-section="hero"
            className="relative min-h-screen flex flex-col items-center justify-between pt-10 sm:pt-14 pb-8 px-6 sm:px-10 md:px-14 overflow-hidden"
          >
            {/* Subtle architectural radar reticle behind the 3D centerpiece */}
            <svg
              aria-hidden
              viewBox="0 0 800 800"
              className="pointer-events-none absolute z-0 left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[560px] sm:w-[740px] md:w-[860px] h-[560px] sm:h-[740px] md:h-[860px] text-ice-400/20"
            >
              <circle
                cx="400"
                cy="400"
                r="360"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 10"
              />
              <circle
                cx="400"
                cy="400"
                r="270"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle
                cx="400"
                cy="400"
                r="180"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="2 6"
              />
              <line x1="20" y1="400" x2="780" y2="400" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 8" />
              <line x1="400" y1="20" x2="400" y2="780" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 8" />
            </svg>

            <div className="relative z-0 w-full max-w-7xl flex flex-col items-center text-center mt-0">
              <div className="w-full h-[240px] sm:h-[320px] md:h-[400px] text-ice-50 pointer-events-auto">
                <TechText
                  text="WI-Safe"
                  fontWeight={900}
                  fontSize={440}
                  align="center"
                  color="currentColor"
                  accentColor="currentColor"
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick
                  guides={false}
                  speed={0.8}
                  bounce={0.5}
                />
              </div>

              {isMobile && (
                <div className="w-full h-[36vh] mt-2 pointer-events-auto">
                  <FrozenKeyboard mobile />
                </div>
              )}
            </div>

            {/* Bottom architectural bar: left specs · center arrow · right specs */}
            <div className="relative z-20 w-full max-w-7xl flex items-end justify-center md:justify-between gap-6 fade-in-up" style={{ ["--d" as string]: "750ms" }}>
              <div className="hidden md:flex flex-col gap-1 text-left font-mono text-[10px] uppercase tracking-[0.24em] text-ice-400">
                <span className="text-ice-200">Observe · Measure · Protect</span>
                <span>Android · iOS · Cross-Layer</span>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection("stack")}
                data-cursor="hover"
                data-magnetic
                className="pointer-events-auto inline-flex items-center justify-center p-2 bg-transparent border-0 text-ice-200 hover:text-ice-50 cursor-pointer transition-colors"
                aria-label="Scroll down"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                  className="animate-bounce"
                  aria-hidden
                >
                  {/* Top dotted chevron pointing down */}
                  <circle cx="4" cy="4" r="1.1" />
                  <circle cx="6" cy="6" r="1.1" />
                  <circle cx="8" cy="8" r="1.1" />
                  <circle cx="10" cy="10" r="1.1" />
                  <circle cx="12" cy="12" r="1.1" />
                  <circle cx="14" cy="10" r="1.1" />
                  <circle cx="16" cy="8" r="1.1" />
                  <circle cx="18" cy="6" r="1.1" />
                  <circle cx="20" cy="4" r="1.1" />
                  {/* Bottom dotted chevron pointing down */}
                  <circle cx="4" cy="9.5" r="1.1" />
                  <circle cx="6" cy="11.5" r="1.1" />
                  <circle cx="8" cy="13.5" r="1.1" />
                  <circle cx="10" cy="15.5" r="1.1" />
                  <circle cx="12" cy="17.5" r="1.1" />
                  <circle cx="14" cy="15.5" r="1.1" />
                  <circle cx="16" cy="13.5" r="1.1" />
                  <circle cx="18" cy="11.5" r="1.1" />
                  <circle cx="20" cy="9.5" r="1.1" />
                </svg>
              </button>

              <div className="hidden md:flex flex-col gap-1 text-right font-mono text-[10px] uppercase tracking-[0.24em] text-ice-400">
                <span className="text-ice-200">15 Engines · 8-Stage Loop</span>
                <span>Vendici Studios</span>
              </div>
            </div>
          </section>

          {/* 15 Core Engines (3D Keyboard interactive showcase) */}
          <section
            data-kb-section="stack"
            className="relative z-20 md:min-h-[220vh] p-6 sm:p-10 md:p-14"
          >
            <div className="relative md:h-[160vh]">
              <div className="md:sticky md:top-28 text-center">
                <Reveal>
                  <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                    {t("stack.title")}
                  </h2>
                </Reveal>
                <Reveal delay={120}>
                  <p className="mt-3 text-sm sm:text-base text-ice-400">
                    <span className="hidden md:inline">{t("stack.hint")}</span>
                    <span className="md:hidden">{t("stack.hintMobile")}</span>
                  </p>
                </Reveal>
              </div>

              {isMobile && (
                <div className="md:hidden mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pointer-events-auto">
                  {SKILLS_FLAT.map((s) => (
                    <div
                      key={s.slug}
                      className="flex items-start gap-3 rounded-xl bg-ink-1/70 backdrop-blur-sm border border-ink-3 p-4"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill={`#${s.hex}`}
                        className="flex-none mt-0.5"
                        aria-hidden
                      >
                        <path d={s.path} />
                      </svg>
                      <div>
                        <p className="text-ice-50 font-medium text-sm">
                          {s.title}
                        </p>
                        <p className="text-ice-400 text-xs mt-0.5 leading-snug">
                          {t(`keyboard.taglines.${s.slug}`)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* The Lifecycle (8-stage pipeline + REASSESS loop) */}
          <section
            data-kb-section="experience"
            className="relative z-20 min-h-screen flex flex-col justify-start pt-28 sm:pt-32 pb-12"
          >
            <div className="text-center mb-2 px-6 sm:px-10 md:px-14 relative z-10">
              <Reveal>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("experience.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-2 text-xs sm:text-sm text-ice-300 max-w-2xl mx-auto">
                  {t("experience.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 w-full">
              <LifecycleFlow />
            </div>
          </section>

          {/* 4 Architecture Pillars */}
          {PILLARS.map((p) => (
            <section
              key={p.num}
              data-kb-section={p.section}
              data-kb-highlights={p.highlights.join(",")}
              className="relative z-20 py-20 md:min-h-screen flex items-center p-6 sm:p-10 md:p-14 overflow-hidden"
            >
              <span
                aria-hidden
                className={`watermark hidden md:block top-1/2 -translate-y-1/2 ${
                  p.align === "left" ? "right-[-2vw]" : "left-[-2vw]"
                }`}
              >
                {p.num}
              </span>

              <div
                className={
                  p.align === "left"
                    ? "max-w-xl relative"
                    : "max-w-xl relative md:ml-auto md:text-right md:mr-16 lg:mr-24"
                }
              >
                <Reveal>
                  <p className="font-mono text-sm text-ice-400 mb-3">
                    {p.num} · {t("projects.kicker")}
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ice-50 leading-[1.05] mb-4">
                    {pick(p.name, lang)}
                  </h2>
                </Reveal>
                {p.badge ? (
                  <Reveal delay={140}>
                    <span className="inline-block text-[10px] uppercase tracking-widest text-ice-300 border border-ice-700 rounded-full px-2.5 py-0.5 mb-4">
                      {pick(p.badge, lang)}
                    </span>
                  </Reveal>
                ) : null}
                <Reveal delay={180}>
                  <p className="text-base sm:text-lg text-ice-200 leading-relaxed mb-6">
                    {pick(p.desc, lang)}
                  </p>
                </Reveal>
                <Reveal delay={260}>
                  <ul
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-ice-500/20 pointer-events-auto mb-7 ${
                      p.align === "right" ? "md:text-right" : "text-left"
                    }`}
                  >
                    {p.stack.map((s, idx) => (
                      <li
                        key={s}
                        className={`flex items-center gap-3 py-2.5 border-b border-ice-500/15 text-xs sm:text-sm text-ice-200 ${
                          p.align === "right" ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="text-[11px] text-ice-400/80 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate">{s}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={320}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex md:justify-end pointer-events-auto"
                        : "flex pointer-events-auto"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      data-cursor="hover"
                      data-magnetic
                      className="group inline-flex items-center gap-3 pb-1.5 border-b border-ice-300/60 hover:border-ice-50 text-sm sm:text-base text-ice-100 hover:text-ice-50 transition-colors cursor-pointer bg-transparent"
                    >
                      <span>{t("projects.viewMore")}</span>
                      <svg
                        viewBox="0 0 24 24"
                        width="15"
                        height="15"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </Reveal>
              </div>
            </section>
          ))}

          {/* Competitive Comparison Matrix */}
          <section
            data-kb-section="comparison"
            className="relative z-20 py-24 p-6 sm:p-10 md:p-14"
          >
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">
                  {t("comparison.kicker")}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ice-50 mb-4">
                  {t("comparison.title")}
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="text-ice-200 max-w-3xl mb-10 leading-relaxed">
                  {t("comparison.subtitle")}
                </p>
              </Reveal>

              <ComparisonMatrix />
            </div>
          </section>

          {/* Platform & Trust Closing Section */}
          <section
            data-kb-section="contact"
            className="relative z-20 py-24 md:min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14 overflow-hidden"
          >
            <div className="max-w-xl relative">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">
                  {t("contact.kicker")}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ice-50 mb-6">
                  {t("contact.title")}
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="text-ice-200 mb-8 leading-relaxed">
                  {t("contact.body")}
                </p>
              </Reveal>

              <Reveal delay={200}>
                <div className="flex flex-wrap gap-1.5 mb-8">
                  {[
                    "Home Wi-Fi",
                    "University",
                    "Hotels",
                    "Airports",
                    "Cafés",
                    "Public Hotspots",
                    "Cellular",
                  ].map((env) => (
                    <span key={env} className="frost-chip">
                      {env}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={240}>
                <div className="flex flex-wrap gap-3 pointer-events-auto">
                  <Link
                    href="/contact"
                    data-cursor="hover"
                    data-magnetic
                    className="frost-btn frost-btn--primary"
                  >
                    {t("contact.contactCta")}
                  </Link>
                  <button
                    type="button"
                    onClick={() => scrollToSection("experience")}
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.exploreLifecycle")}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("comparison")}
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.viewMatrix")}
                  </button>
                </div>
              </Reveal>
            </div>
            <Reveal delay={320}>
              <p className="mt-14 text-[11px] uppercase tracking-[0.25em] text-ice-400">
                {t("contact.footer")}
              </p>
            </Reveal>
          </section>
        </main>

        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </div>
    </SmoothScroll>
  );
}
