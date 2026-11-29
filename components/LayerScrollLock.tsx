"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { useIsMobile } from "@/lib/useIsMobile";

const LAYER_IDS = [
  "experience",
  "project1",
  "project2",
  "project3",
  "project4",
] as const;
const PREV_OF: Record<string, string> = {
  experience: "stack",
  project1: "experience",
  project2: "project1",
  project3: "project2",
  project4: "project3",
};
const NEXT_OF: Record<string, string> = {
  experience: "project1",
  project1: "project2",
  project2: "project3",
  project3: "project4",
  project4: "comparison",
};

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// Stops at each Architecture Layer (01–04) on desktop by snapping and cancelling
// Lenis inertia on entry, then requires 2 distinct wheel scroll gestures to
// advance to the next (or previous) section.
export default function LayerScrollLock() {
  const lenis = useLenis();
  const isMobile = useIsMobile();
  const stateRef = useRef({
    activeLayer: null as string | null,
    lastSnapped: null as string | null,
    dir: 0 as -1 | 0 | 1,
    count: 0,
    lastGestureAt: 0,
    cooldownUntil: 0,
  });

  useEffect(() => {
    if (isMobile) return;

    const getLayerEls = () =>
      LAYER_IDS.map((id) =>
        document.querySelector<HTMLElement>(`[data-kb-section="${id}"]`)
      ).filter((el): el is HTMLElement => Boolean(el));

    const snapToLayer = (id: string, duration = 0.85) => {
      const target = document.querySelector<HTMLElement>(
        `[data-kb-section="${id}"]`
      );
      if (!target) return;
      const st = stateRef.current;
      st.activeLayer = id;
      st.lastSnapped = id;
      st.count = 0;
      st.dir = 0;
      st.cooldownUntil = performance.now() + 850;
      if (lenis) {
        lenis.scrollTo(target, { duration, easing: easeInOutCubic, lock: true });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const detectAndSnapOnScroll = () => {
      const st = stateRef.current;
      const now = performance.now();
      const vh = window.innerHeight;
      const els = getLayerEls();

      let inZone: string | null = null;
      for (const el of els) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.45 && rect.bottom >= vh * 0.55) {
          inZone = el.dataset.kbSection ?? null;
          break;
        }
      }

      if (!inZone) {
        // Left the 4-layer stack (back to Lifecycle or down to Comparison)
        st.activeLayer = null;
        st.lastSnapped = null;
        st.count = 0;
        st.dir = 0;
        return;
      }

      if (inZone !== st.lastSnapped && now >= st.cooldownUntil) {
        snapToLayer(inZone, 0.5);
      } else {
        st.activeLayer = inZone;
      }
    };

    const advanceTo = (id: string) => {
      const target = document.querySelector<HTMLElement>(
        `[data-kb-section="${id}"]`
      );
      if (!target) return;
      const st = stateRef.current;
      const isTargetLayer = (LAYER_IDS as readonly string[]).includes(id);
      st.activeLayer = isTargetLayer ? id : null;
      st.lastSnapped = isTargetLayer ? id : null;
      st.count = 0;
      st.dir = 0;
      st.cooldownUntil = performance.now() + 1050;
      if (lenis) {
        lenis.scrollTo(target, {
          duration: 1.1,
          easing: easeInOutCubic,
          lock: true,
        });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (Math.abs(e.deltaY) < 6) return;

      const st = stateRef.current;
      const now = performance.now();

      // Re-check if we are currently inside a layer even if scroll event hasn't fired yet
      if (!st.activeLayer) {
        const vh = window.innerHeight;
        for (const el of getLayerEls()) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= vh * 0.6 && rect.bottom >= vh * 0.4) {
            st.activeLayer = el.dataset.kbSection ?? null;
            break;
          }
        }
      }

      if (!st.activeLayer) return;

      // Let FlexCarousel handle wheel scrubbing (01 -> 08) while hovered inside it.
      if (
        st.activeLayer === "experience" &&
        (e.target as HTMLElement | null)?.closest?.(".flex-carousel")
      ) {
        return;
      }

      // Block wheel during transition cooldown so momentum never skips a layer
      if (now < st.cooldownUntil) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      const dir: -1 | 1 = e.deltaY > 0 ? 1 : -1;

      e.preventDefault();
      e.stopPropagation();

      // Debounce rapid trackpad events so 1 physical swipe = 1 scroll
      if (now - st.lastGestureAt < 230) return;
      st.lastGestureAt = now;

      if (st.dir !== dir) {
        st.dir = dir;
        st.count = 1;
        return;
      }

      st.count += 1;
      if (st.count >= 2) {
        const nextId =
          dir > 0 ? NEXT_OF[st.activeLayer] : PREV_OF[st.activeLayer];
        if (nextId) advanceTo(nextId);
      }
    };

    const onBypass = () => {
      const st = stateRef.current;
      st.cooldownUntil = performance.now() + 1400;
      st.activeLayer = null;
      st.lastSnapped = null;
      st.count = 0;
      st.dir = 0;
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("scroll", detectAndSnapOnScroll, { passive: true });
    window.addEventListener("wisafe:scroll-bypass", onBypass);
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("scroll", detectAndSnapOnScroll);
      window.removeEventListener("wisafe:scroll-bypass", onBypass);
    };
  }, [lenis, isMobile]);

  return null;
}
