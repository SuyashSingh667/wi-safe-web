"use client";

import { CloudShader } from "@/components/ui/cloud-shader";
import { useSeason } from "@/components/SeasonProvider";

// Fixed full-viewport CloudShader background behind all pages (home + /contact),
// tinted subtly per theme (Blue vs Green) with a soft dark scrim so foreground
// typography and 3D elements remain crisp and legible.
export default function FrozenBackground() {
  const { id } = useSeason();
  const isGreen = id === "spring";

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <CloudShader
        className="h-full w-full"
        speed={0.85}
        count={6}
        skyTopColor={isGreen ? "#0b2416" : "#0b203f"}
        skyBottomColor={isGreen ? "#1d5233" : "#25578e"}
        cloudColor={isGreen ? "#9dd8b0" : "#b8d7f5"}
      />
      <div className="absolute inset-0 bg-[#050b16]/35" />
      <div className="frozen-vignette absolute inset-0" />
    </div>
  );
}
