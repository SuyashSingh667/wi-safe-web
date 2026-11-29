"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { useSeason } from "@/components/SeasonProvider";
import { CloudShader } from "@/components/ui/cloud-shader";
import {
  COMPARISON_ROWS,
  type ComparisonCategory,
  type Localised,
} from "@/lib/wisafe-data";
import type { Lang } from "@/lib/i18n";

function pick(loc: Localised, lang: Lang): string {
  return loc[lang];
}

const CATEGORIES: Array<{ id: ComparisonCategory; label: Localised }> = [
  { id: "all", label: { en: "Key Highlights (8)", es: "Resumen Clave (8)" } },
  { id: "observation", label: { en: "Observation", es: "Observación" } },
  { id: "security", label: { en: "Security", es: "Seguridad" } },
  { id: "performance", label: { en: "Performance", es: "Rendimiento" } },
  { id: "reasoning", label: { en: "Reasoning", es: "Razonamiento" } },
  { id: "protection", label: { en: "Protection", es: "Protección" } },
];

// Concise subset of 8 high-signal capabilities shown by default so the matrix
// stays scannable and scroll-smooth; users can expand all 26 on demand.
const HIGHLIGHT_INDICES = new Set([0, 4, 7, 8, 9, 15, 21, 25]);

function isCoreValue(val: string): boolean {
  const lower = val.toLowerCase();
  return (
    lower.includes("core") ||
    lower.includes("núcleo") ||
    lower === "yes" ||
    lower === "sí"
  );
}

export default function ComparisonMatrix() {
  const { lang } = useLanguage();
  const { id } = useSeason();
  const isGreen = id === "spring";
  const [category, setCategory] = useState<ComparisonCategory>("all");
  const [showAll, setShowAll] = useState(false);

  const rows =
    category === "all"
      ? showAll
        ? COMPARISON_ROWS
        : COMPARISON_ROWS.filter((_, i) => HIGHLIGHT_INDICES.has(i))
      : COMPARISON_ROWS.filter((r) => r.category === category);

  return (
    <div className="pointer-events-auto space-y-4">
      {/* Filter pills + expand toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter capabilities"
        >
          {CATEGORIES.map((c) => {
            const active = category === c.id;
            const label =
              c.id === "all" && showAll
                ? "All (26)"
                : pick(c.label, lang);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                aria-pressed={active}
                data-cursor="hover"
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors duration-200 ${
                  active
                    ? "bg-ice-200 text-ink-0 border-ice-100"
                    : "bg-transparent text-ice-200 border-ice-400/25 hover:border-ice-400/60 hover:text-ice-50"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {category === "all" && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            data-cursor="hover"
            className="text-xs font-mono text-ice-300 hover:text-ice-50 underline underline-offset-4 transition-colors"
          >
            {showAll ? "Show concise view (8)" : "Show all 26 capabilities"}
          </button>
        )}
      </div>

      {/* Elevated 3D glass + CloudShader card matching the Contact Me page */}
      <CloudShader
        speed={1.05}
        count={6}
        skyTopColor={isGreen ? "#102e1d" : "#12315f"}
        skyBottomColor={isGreen ? "#26613e" : "#2e68a6"}
        cloudColor={isGreen ? "#cbeed5" : "#d8ebff"}
        className="rounded-3xl border border-white/30 bg-[#0a1d3a] ring-1 ring-inset ring-white/20 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.88),0_0_40px_-10px_rgba(166,197,228,0.18),inset_0_1px_0_rgba(255,255,255,0.35)]"
      >
        <div
          className={`w-full overflow-x-auto backdrop-blur-[2px] [text-shadow:0_1px_10px_rgba(3,8,18,0.85)] ${
            isGreen
              ? "bg-gradient-to-br from-white/[0.10] via-[#05140b]/45 to-[#040d07]/65"
              : "bg-gradient-to-br from-white/[0.10] via-[#050f20]/45 to-[#040a16]/65"
          }`}
        >
          <table className="w-full min-w-[780px] text-left border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b border-ice-200/20">
                <th
                  scope="col"
                  className="sticky left-0 z-10 py-4 sm:py-5 px-5 sm:px-6 font-semibold text-ice-50"
                >
                  Capability
                </th>
                <th
                  scope="col"
                  className="py-4 sm:py-5 px-5 sm:px-6 font-semibold text-ice-50 bg-ice-300/10 border-x border-ice-200/20"
                >
                  WI-Safe
                </th>
                <th scope="col" className="py-4 sm:py-5 px-5 sm:px-6 font-medium text-ice-200">
                  Fing
                </th>
                <th scope="col" className="py-4 sm:py-5 px-5 sm:px-6 font-medium text-ice-200">
                  NetSpot
                </th>
                <th scope="col" className="py-4 sm:py-5 px-5 sm:px-6 font-medium text-ice-200">
                  Cloudflare WARP
                </th>
                <th scope="col" className="py-4 sm:py-5 px-5 sm:px-6 font-medium text-ice-200">
                  Google VPN
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ice-200/15">
              {rows.map((row, idx) => {
                const wiVal = pick(row.wiSafe, lang);
                const highlight = isCoreValue(wiVal);
                return (
                  <tr
                    key={`${row.category}-${idx}`}
                    className="hover:bg-white/5 transition-colors"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 py-3.5 sm:py-4 px-5 sm:px-6 font-medium text-ice-50 border-r border-ice-200/15"
                    >
                      {pick(row.capability, lang)}
                    </th>
                    <td className="py-3.5 sm:py-4 px-5 sm:px-6 bg-ice-300/10 border-x border-ice-200/15">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                          highlight
                            ? "bg-ice-200/20 text-ice-50 border border-ice-200/40"
                            : "text-ice-50"
                        }`}
                      >
                        {wiVal}
                      </span>
                    </td>
                    <td className="py-3.5 sm:py-4 px-5 sm:px-6 text-ice-100">
                      {pick(row.fing, lang)}
                    </td>
                    <td className="py-3.5 sm:py-4 px-5 sm:px-6 text-ice-100">
                      {pick(row.netSpot, lang)}
                    </td>
                    <td className="py-3.5 sm:py-4 px-5 sm:px-6 text-ice-100">
                      {pick(row.warp, lang)}
                    </td>
                    <td className="py-3.5 sm:py-4 px-5 sm:px-6 text-ice-100">
                      {pick(row.googleVpn, lang)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CloudShader>
    </div>
  );
}
