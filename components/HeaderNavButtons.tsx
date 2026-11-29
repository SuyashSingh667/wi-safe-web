"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type NavKey = "lifecycle" | "compare";

export default function HeaderNavButtons({
  onScrollToSection,
}: {
  onScrollToSection: (section: string) => void;
}) {
  const [selected, setSelected] = useState<NavKey | null>(null);

  useEffect(() => {
    const syncOnScroll = () => {
      const vh = window.innerHeight;
      const expEl = document.querySelector<HTMLElement>(
        '[data-kb-section="experience"]'
      );
      const cmpEl = document.querySelector<HTMLElement>(
        '[data-kb-section="comparison"]'
      );

      if (cmpEl) {
        const r = cmpEl.getBoundingClientRect();
        if (r.top <= vh * 0.5 && r.bottom >= vh * 0.35) {
          setSelected("compare");
          return;
        }
      }
      if (expEl) {
        const r = expEl.getBoundingClientRect();
        if (r.top <= vh * 0.5 && r.bottom >= vh * 0.35) {
          setSelected("lifecycle");
          return;
        }
      }
      setSelected(null);
    };

    syncOnScroll();
    window.addEventListener("scroll", syncOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncOnScroll);
  }, []);

  const linkClass = (active: boolean) =>
    `text-sm tracking-wide transition-colors cursor-pointer bg-transparent border-0 p-0 ${
      active
        ? "text-ice-50 underline underline-offset-4"
        : "text-ice-200/80 hover:text-ice-50"
    }`;

  return (
    <nav
      aria-label="Primary navigation"
      className="flex items-center gap-7"
    >
      <button
        type="button"
        onClick={() => {
          setSelected("lifecycle");
          onScrollToSection("experience");
        }}
        data-cursor="hover"
        className={linkClass(selected === "lifecycle")}
      >
        Lifecycle
      </button>

      <button
        type="button"
        onClick={() => {
          setSelected("compare");
          onScrollToSection("comparison");
        }}
        data-cursor="hover"
        className={linkClass(selected === "compare")}
      >
        Compare
      </button>

      <Link
        href="/contact"
        data-cursor="hover"
        className={linkClass(false)}
      >
        Contact Me
      </Link>
    </nav>
  );
}
