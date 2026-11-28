"use client";

import { useEffect, useRef } from "react";

// Soft "ice halo" cursor: the native cursor stays visible, and a faint cold
// glow lerps after it as ambient theming. On interactive elements the halo
// expands and brightens so the user gets feedback without a hijacked cursor.
// Disabled on touch devices.
export default function CustomCursor() {
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    const halo = haloRef.current;
    if (!halo) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let hx = mx;
    let hy = my;
    let visible = false;
    let hovered = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        halo.style.opacity = "1";
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        '[data-cursor="hover"], a, button, [role="button"]'
      );
      const next = !!interactive;
      if (next !== hovered) {
        hovered = next;
        halo.dataset.hover = String(hovered);
      }
    };

    const onLeave = () => {
      visible = false;
      halo.style.opacity = "0";
    };

    const tick = () => {
      raf = 0;
      const dx = mx - hx;
      const dy = my - hy;
      hx += dx * 0.22;
      hy += dy * 0.22;
      halo.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%)`;
      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        raf = requestAnimationFrame(tick);
      }
    };

    const startTick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMoveScheduled = (e: MouseEvent) => {
      onMove(e);
      startTick();
    };

    window.addEventListener("mousemove", onMoveScheduled, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMoveScheduled);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <div ref={haloRef} className="cursor-halo" aria-hidden />;
}
