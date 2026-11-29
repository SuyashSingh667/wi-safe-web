"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { useLanguage } from "@/components/LanguageProvider";

const SECTION_IDS = [
  "hero",
  "stack",
  "experience",
  "project1",
  "project2",
  "project3",
  "project4",
  "comparison",
  "contact",
] as const;

export default function SectionNav() {
  const [active, setActive] = useState<string>("hero");
  const { t } = useLanguage();
  const lenis = useLenis();

  const SECTIONS = [
    { id: "hero", label: t("nav.home") },
    { id: "stack", label: t("nav.stack") },
    { id: "experience", label: t("nav.experience") },
    { id: "project1", label: `${t("nav.project")} 01` },
    { id: "project2", label: `${t("nav.project")} 02` },
    { id: "project3", label: `${t("nav.project")} 03` },
    { id: "project4", label: `${t("nav.project")} 04` },
    { id: "comparison", label: t("nav.comparison") },
    { id: "contact", label: t("nav.contact") },
  ];

  useEffect(() => {
    const updateActive = () => {
      const vh = window.innerHeight;
      const anchor = vh * 0.4;
      let bestId: string = SECTION_IDS[0];
      let bestScore = -Infinity;

      for (const id of SECTION_IDS) {
        const el = document.querySelector<HTMLElement>(
          `[data-kb-section="${id}"]`
        );
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        // Visible pixels of this section inside the viewport
        const visibleTop = Math.max(0, rect.top);
        const visibleBottom = Math.min(vh, rect.bottom);
        const visiblePx = Math.max(0, visibleBottom - visibleTop);
        // Bonus if the viewport anchor (40% down) falls inside this section
        const containsAnchor = rect.top <= anchor && rect.bottom >= anchor ? vh : 0;
        const score = visiblePx + containsAnchor;
        if (score > bestScore) {
          bestScore = score;
          bestId = id;
        }
      }

      setActive(bestId);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const goTo = (id: string) => {
    const target = document.querySelector<HTMLElement>(
      `[data-kb-section="${id}"]`
    );
    if (!target) return;
    window.dispatchEvent(new Event("wisafe:scroll-bypass"));
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.0, force: true });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label={t("nav.aria")}
      className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 pointer-events-auto"
    >
      {SECTIONS.map((s, idx) => {
        const isActive = active === s.id;
        const mid = (SECTIONS.length - 1) / 2;
        const u = (idx - mid) / mid;
        const curveX = (1 - u * u) * 24;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(s.id)}
            data-cursor="hover"
            style={{ transform: `translateX(-${curveX.toFixed(1)}px)` }}
            className="group relative flex items-center justify-end gap-3"
            aria-label={s.label}
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className={`text-[10px] uppercase tracking-[0.25em] text-ice-200 transition-all duration-300 whitespace-nowrap ${
                isActive
                  ? "opacity-100 -translate-x-1"
                  : "opacity-0 translate-x-2 group-hover:opacity-80 group-hover:translate-x-0"
              }`}
            >
              {s.label}
            </span>
            <span className="w-3 h-3 flex items-center justify-center flex-none">
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-2.5 h-2.5 bg-ice-100 shadow-[0_0_12px_rgba(234,242,251,0.6)]"
                    : "w-1.5 h-1.5 bg-ice-500/60 group-hover:bg-ice-200"
                }`}
              />
            </span>
          </button>
        );
      })}
    </nav>
  );
}
