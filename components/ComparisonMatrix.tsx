"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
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
                    : "bg-ink-1 text-ice-200 border-ink-3 hover:border-ice-500/60 hover:text-ice-50"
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

      {/* Lightweight table (no nested backdrop-blur on sticky cells for smooth scrolling) */}
      <div className="rounded-2xl bg-ink-1/95 border border-ink-3 overflow-hidden shadow-[0_12px_40px_-20px_rgba(0,0,0,0.65)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-ink-3 bg-ink-2">
                <th
                  scope="col"
                  className="sticky left-0 z-10 bg-ink-2 py-3 px-4 font-semibold text-ice-100"
                >
                  Capability
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 font-semibold text-ice-50 bg-ice-700/30 border-x border-ice-500/25"
                >
                  WI-Safe
                </th>
                <th scope="col" className="py-3 px-4 font-medium text-ice-300">
                  Fing
                </th>
                <th scope="col" className="py-3 px-4 font-medium text-ice-300">
                  NetSpot
                </th>
                <th scope="col" className="py-3 px-4 font-medium text-ice-300">
                  Cloudflare WARP
                </th>
                <th scope="col" className="py-3 px-4 font-medium text-ice-300">
                  Google VPN
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-3/70">
              {rows.map((row, idx) => {
                const wiVal = pick(row.wiSafe, lang);
                const highlight = isCoreValue(wiVal);
                return (
                  <tr
                    key={`${row.category}-${idx}`}
                    className="hover:bg-ink-2/50 transition-colors"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-ink-1 py-2.5 px-4 font-medium text-ice-100 border-r border-ink-3/50"
                    >
                      {pick(row.capability, lang)}
                    </th>
                    <td className="py-2.5 px-4 bg-ice-700/15 border-x border-ice-500/20">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          highlight
                            ? "bg-ice-300/20 text-ice-50 border border-ice-400/40"
                            : "text-ice-100"
                        }`}
                      >
                        {wiVal}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-ice-300">
                      {pick(row.fing, lang)}
                    </td>
                    <td className="py-2.5 px-4 text-ice-300">
                      {pick(row.netSpot, lang)}
                    </td>
                    <td className="py-2.5 px-4 text-ice-300">
                      {pick(row.warp, lang)}
                    </td>
                    <td className="py-2.5 px-4 text-ice-300">
                      {pick(row.googleVpn, lang)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
