"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { useLanguage } from "@/components/LanguageProvider";
import { useSeason } from "@/components/SeasonProvider";
import type { Lang } from "@/lib/i18n";
import type { PillarDetail, Localised } from "@/lib/wisafe-data";

export type ProjectDetail = PillarDetail;

type Props = {
  project: ProjectDetail | null;
  onClose: () => void;
};

function pick(loc: Localised, lang: Lang): string {
  return loc[lang];
}

export default function ProjectModal({ project, onClose }: Props) {
  const { t, lang } = useLanguage();
  const { id } = useSeason();
  const isGreen = id === "spring";
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = project !== null;
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [open, lenis]);

  useEffect(() => {
    if (open && dialogRef.current) {
      dialogRef.current.focus();
    }
  }, [open]);

  const jumpTo = (section: string) => {
    window.dispatchEvent(new Event("wisafe:scroll-bypass"));
    onClose();
    requestAnimationFrame(() => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      lenis?.start();
      const target = document.querySelector<HTMLElement>(
        `[data-kb-section="${section}"]`
      );
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.0, force: true });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  return (
    <div
      className={`project-modal ${open ? "project-modal--open" : ""}`}
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="project-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        data-lenis-prevent
      >
        {project && (
          <div
            className={`relative flex flex-col w-full h-full max-h-[90vh] min-h-0 rounded-3xl border border-white/25 ring-1 ring-inset ring-white/20 backdrop-blur-xl shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85),0_0_40px_-10px_rgba(166,197,228,0.16),inset_0_1px_0_rgba(255,255,255,0.3)] [text-shadow:0_1px_10px_rgba(3,8,18,0.85)] ${
              isGreen
                ? "bg-gradient-to-br from-white/[0.08] via-[#04140a]/45 to-[#030d06]/60"
                : "bg-gradient-to-br from-white/[0.08] via-[#061224]/45 to-[#040a16]/60"
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              data-cursor="hover"
              className="project-modal__close"
              aria-label={t("projects.close")}
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="project-modal__body">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="font-mono text-xs text-ice-300">
                  {project.num} · {t("projects.kicker")}
                </span>
                {project.badge ? (
                  <span className="text-[10px] uppercase tracking-widest text-ice-200 border border-white/25 bg-white/5 rounded-full px-2.5 py-0.5">
                    {pick(project.badge, lang)}
                  </span>
                ) : null}
              </div>

              <h2
                id="project-modal-title"
                className="text-2xl sm:text-4xl font-semibold tracking-tight text-ice-50 mb-4"
              >
                {pick(project.name, lang)}
              </h2>

              <p className="text-sm sm:text-base text-ice-100 leading-relaxed mb-6">
                {pick(project.details, lang)}
              </p>

              {/* Subsystem breakdown cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-7">
                {project.subsystems.map((sub, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-white/[0.05] border border-white/15 backdrop-blur-sm p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-ice-50 mb-1.5">
                        {pick(sub.title, lang)}
                      </h3>
                      <p className="text-xs text-ice-200 leading-relaxed mb-3">
                        {pick(sub.summary, lang)}
                      </p>
                      <ul className="space-y-1 mb-3">
                        {sub.components.map((comp) => (
                          <li
                            key={comp}
                            className="flex items-center gap-2 text-[11px] text-ice-100"
                          >
                            <span className="w-1 h-1 rounded-full bg-ice-300 flex-none" />
                            <span>{comp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {sub.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/10 border border-white/20 text-ice-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mb-7">
                <p className="text-[11px] uppercase tracking-[0.22em] text-ice-300 mb-2.5">
                  {t("projects.stackLabel")}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span key={s} data-cursor="hover" className="frost-chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => jumpTo("comparison")}
                  data-cursor="hover"
                  className="frost-btn frost-btn--primary"
                >
                  {t("projects.openSite")}
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => jumpTo("experience")}
                  data-cursor="hover"
                  className="frost-btn"
                >
                  {t("projects.viewCode")}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
