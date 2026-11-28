/* From Uiverse.io by mahiatlinux - https://uiverse.io/mahiatlinux/stupid-vampirebat-53
 * MIT License, Copyright (c) Cksunandh (Sunandh ck), mahiatlinux (Maheswar Kumar) */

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
    <div
      className="hdr-band-group"
      role="radiogroup"
      aria-label="Primary navigation"
    >
      <div className="hdr-band-rack">
        <label className="hdr-band-label" data-cursor="hover">
          <input
            type="radio"
            name={`hdr-band-${groupId}`}
            value="lifecycle"
            className="hdr-band-input"
            checked={selected === "lifecycle"}
            onChange={() => handleSelect("lifecycle")}
          />
          <span>Lifecycle</span>
        </label>

        <label className="hdr-band-label" data-cursor="hover">
          <input
            type="radio"
            name={`hdr-band-${groupId}`}
            value="compare"
            className="hdr-band-input"
            checked={selected === "compare"}
            onChange={() => handleSelect("compare")}
          />
          <span>Compare</span>
        </label>

        <label className="hdr-band-label" data-cursor="hover">
          <input
            type="radio"
            name={`hdr-band-${groupId}`}
            value="contact"
            className="hdr-band-input"
            checked={selected === "contact"}
            onChange={() => handleSelect("contact")}
          />
          <span>Contact Me</span>
        </label>
      </div>
    </div>
  );
}
