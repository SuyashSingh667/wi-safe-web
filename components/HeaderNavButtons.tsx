/* From Uiverse.io by m1her - https://uiverse.io/m1her/orange-horse-8
 * MIT License, Copyright (c) m1her (Maher Nas) */

"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import "./HeaderNavButtons.css";

type NavKey = "lifecycle" | "compare" | "contact";

export default function HeaderNavButtons({
  onScrollToSection,
}: {
  onScrollToSection: (section: string) => void;
}) {
  const router = useRouter();
  const groupId = useId();
  const [selected, setSelected] = useState<NavKey | null>(null);

  // Sync active key when scrolling into Lifecycle or Compare sections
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

    window.addEventListener("scroll", syncOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncOnScroll);
  }, []);

  const handleSelect = (key: NavKey) => {
    setSelected(key);
    if (key === "lifecycle") {
      onScrollToSection("experience");
    } else if (key === "compare") {
      onScrollToSection("comparison");
    } else {
      router.push("/contact");
    }
  };

  return (
    <div className="hdr-deck" role="radiogroup" aria-label="Primary navigation">
      <label className="hdr-key" data-cursor="hover">
        <div className="hdr-key__back" />
        <input
          type="radio"
          name={`hdr-nav-${groupId}`}
          value="lifecycle"
          checked={selected === "lifecycle"}
          onChange={() => handleSelect("lifecycle")}
        />
        <span className="hdr-key__text">Lifecycle</span>
        <span className="hdr-key__line" />
      </label>

      <label className="hdr-key" data-cursor="hover">
        <div className="hdr-key__back" />
        <input
          type="radio"
          name={`hdr-nav-${groupId}`}
          value="compare"
          checked={selected === "compare"}
          onChange={() => handleSelect("compare")}
        />
        <span className="hdr-key__text">Compare</span>
        <span className="hdr-key__line" />
      </label>

      <label className="hdr-key" data-cursor="hover">
        <div className="hdr-key__back" />
        <input
          type="radio"
          name={`hdr-nav-${groupId}`}
          value="contact"
          checked={selected === "contact"}
          onChange={() => handleSelect("contact")}
        />
        <span className="hdr-key__text">Contact Me</span>
        <span className="hdr-key__line" />
      </label>
    </div>
  );
}
