"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useLanguage } from "@/components/LanguageProvider";
import { useSeason } from "@/components/SeasonProvider";
import {
  LIFECYCLE_STAGES,
  type LifecycleStage,
  type Localised,
} from "@/lib/wisafe-data";
import type { Lang } from "@/lib/i18n";

const FlexCarousel = dynamic(() => import("@/components/FlexCarousel"), {
  ssr: false,
});

function pick(loc: Localised, lang: Lang): string {
  return loc[lang];
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

type StagePalette = {
  ink: string;
  mid: string;
  paper: string;
  accentStroke: string;
  grid: string;
  pillFill: string;
  divider: string;
  titleInk: string;
};

const STAGE_THEMES: Record<"blue" | "green", StagePalette> = {
  blue: {
    ink: "#0f294d",
    mid: "#2b5b8c",
    paper: "#cbe6fa",
    accentStroke: "#0369a1",
    grid: "#9ec9eb",
    pillFill: "#e6f4fe",
    divider: "#7fb3dc",
    titleInk: "#0b1f3a",
  },
  green: {
    ink: "#0c2e19",
    mid: "#23663d",
    paper: "#cff5da",
    accentStroke: "#065f46",
    grid: "#9be0b1",
    pillFill: "#e8fbf0",
    divider: "#74c78f",
    titleInk: "#082413",
  },
};

// Bespoke 2D architectural / engineering line-art sketches themed to Blue or Green paper.
function getStageSketch(id: string, theme: StagePalette): string {
  const { ink, mid, paper, accentStroke } = theme;

  switch (id) {
    case "mobile":
      return `
        <rect x="132" y="88" width="96" height="168" rx="14" fill="none" stroke="${ink}" stroke-width="2" />
        <line x1="164" y1="100" x2="196" y2="100" stroke="${mid}" stroke-width="1.5" stroke-linecap="round" />
        <rect x="144" y="114" width="72" height="114" rx="4" fill="none" stroke="${accentStroke}" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="180" y="176" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${ink}">ANDROID</text>
        <circle cx="180" cy="242" r="4" fill="none" stroke="${mid}" stroke-width="1.5" />

        <rect x="292" y="88" width="96" height="168" rx="14" fill="none" stroke="${ink}" stroke-width="2" />
        <rect x="326" y="96" width="28" height="6" rx="3" fill="${mid}" fill-opacity="0.55" />
        <rect x="304" y="114" width="72" height="114" rx="4" fill="none" stroke="${accentStroke}" stroke-width="1.3" stroke-dasharray="4 3" />
        <text x="340" y="176" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${ink}">iOS</text>
        <line x1="324" y1="244" x2="356" y2="244" stroke="${mid}" stroke-width="2" stroke-linecap="round" />

        <path d="M228 152 L292 152" stroke="${accentStroke}" stroke-width="1.6" stroke-dasharray="5 4" />
        <path d="M228 192 L292 192" stroke="${mid}" stroke-width="1.4" stroke-dasharray="3 3" />
        <circle cx="260" cy="152" r="5" fill="${paper}" stroke="${accentStroke}" stroke-width="1.8" />
        <circle cx="260" cy="192" r="5" fill="${paper}" stroke="${mid}" stroke-width="1.5" />
      `;
    case "observation":
      return `
        <path d="M126 196 A134 134 0 0 1 394 196" fill="none" stroke="${accentStroke}" stroke-width="1.6" stroke-dasharray="6 4" />
        <path d="M162 206 A98 98 0 0 1 358 206" fill="none" stroke="${ink}" stroke-width="1.6" />
        <path d="M198 216 A62 62 0 0 1 322 216" fill="none" stroke="${accentStroke}" stroke-width="2" />
        <circle cx="260" cy="236" r="10" fill="none" stroke="${ink}" stroke-width="2" />
        <circle cx="260" cy="236" r="3.5" fill="${accentStroke}" />

        <rect x="94" y="96" width="84" height="36" rx="6" fill="${paper}" stroke="${ink}" stroke-width="1.5" />
        <text x="136" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${ink}">SSID/RSSI</text>
        <rect x="342" y="96" width="84" height="36" rx="6" fill="${paper}" stroke="${ink}" stroke-width="1.5" />
        <text x="384" y="118" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${ink}">GATEWAY</text>
        <line x1="178" y1="114" x2="246" y2="226" stroke="${mid}" stroke-width="1.3" stroke-dasharray="3 3" />
        <line x1="342" y1="114" x2="274" y2="226" stroke="${mid}" stroke-width="1.3" stroke-dasharray="3 3" />
      `;
    case "performance":
      return `
        <line x1="88" y1="230" x2="432" y2="230" stroke="${mid}" stroke-width="1.5" />
        <line x1="88" y1="100" x2="88" y2="230" stroke="${mid}" stroke-width="1.5" />
        <line x1="88" y1="165" x2="432" y2="165" stroke="${mid}" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="4 4" />
        <path d="M92 182 L134 176 L160 124 L188 202 L222 146 L254 168 L286 112 L318 194 L352 152 L392 162 L428 158" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" />
        <circle cx="160" cy="124" r="4.5" fill="${paper}" stroke="${accentStroke}" stroke-width="2" />
        <circle cx="286" cy="112" r="4.5" fill="${paper}" stroke="${accentStroke}" stroke-width="2" />
        <text x="160" y="108" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${ink}">JITTER</text>
        <text x="286" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${ink}">PEAK</text>
        <rect x="348" y="196" width="80" height="24" rx="4" fill="${paper}" stroke="${accentStroke}" stroke-width="1.4" />
        <text x="388" y="212" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${accentStroke}">18ms RTT</text>
      `;
    case "security":
      return `
        <path d="M260 88 L330 118 L330 176 C330 218 296 244 260 258 C224 244 190 218 190 176 L190 118 Z" fill="none" stroke="${ink}" stroke-width="2" />
        <path d="M260 104 L314 128 L314 174 C314 206 288 228 260 240 C232 228 206 206 206 174 L206 128 Z" fill="none" stroke="${accentStroke}" stroke-width="1.4" stroke-dasharray="5 3" />
        <rect x="242" y="162" width="36" height="28" rx="4" fill="none" stroke="${ink}" stroke-width="1.8" />
        <path d="M249 162 V151 A11 11 0 0 1 271 151 V162" fill="none" stroke="${ink}" stroke-width="1.8" />
        <rect x="92" y="116" width="76" height="28" rx="5" fill="${paper}" stroke="${mid}" stroke-width="1.4" />
        <text x="130" y="134" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${ink}">WI-FI/PMF</text>
        <rect x="92" y="192" width="76" height="28" rx="5" fill="${paper}" stroke="${mid}" stroke-width="1.4" />
        <text x="130" y="210" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${ink}">DNS/TLS</text>
        <rect x="352" y="154" width="76" height="28" rx="5" fill="${paper}" stroke="${accentStroke}" stroke-width="1.4" />
        <text x="390" y="172" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${accentStroke}">PORTAL</text>
        <line x1="168" y1="130" x2="190" y2="140" stroke="${mid}" stroke-width="1.3" stroke-dasharray="3 3" />
        <line x1="168" y1="206" x2="190" y2="196" stroke="${mid}" stroke-width="1.3" stroke-dasharray="3 3" />
        <line x1="330" y1="168" x2="352" y2="168" stroke="${accentStroke}" stroke-width="1.3" stroke-dasharray="3 3" />
      `;
    case "identity":
      return `
        <circle cx="184" cy="172" r="64" fill="none" stroke="${mid}" stroke-width="1.4" stroke-dasharray="8 5" />
        <circle cx="184" cy="172" r="46" fill="none" stroke="${accentStroke}" stroke-width="1.8" stroke-dasharray="16 6" />
        <circle cx="184" cy="172" r="28" fill="none" stroke="${ink}" stroke-width="1.8" stroke-dasharray="12 5" />
        <circle cx="184" cy="172" r="10" fill="none" stroke="${accentStroke}" stroke-width="2" />

        <rect x="284" y="112" width="144" height="120" rx="8" fill="${paper}" stroke="${mid}" stroke-width="1.5" />
        <line x1="300" y1="184" x2="412" y2="184" stroke="${mid}" stroke-width="1.4" stroke-dasharray="4 4" />
        <path d="M300 184 L334 184 L350 142 L368 184 L412 184" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round" />
        <text x="356" y="132" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${ink}">BASELINE Δ</text>
        <text x="356" y="216" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${accentStroke}">CHANGE DETECTED</text>
      `;
    case "evidence":
      return `
        <rect x="90" y="100" width="96" height="34" rx="6" fill="${paper}" stroke="${ink}" stroke-width="1.6" />
        <text x="138" y="121" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${ink}">EVIDENCE</text>
        <rect x="90" y="156" width="96" height="34" rx="6" fill="${paper}" stroke="${ink}" stroke-width="1.6" />
        <text x="138" y="177" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${ink}">SIGNALS</text>
        <rect x="90" y="212" width="96" height="34" rx="6" fill="${paper}" stroke="${ink}" stroke-width="1.6" />
        <text x="138" y="233" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${ink}">HISTORY</text>

        <path d="M186 117 L228 173 M186 173 L228 173 M186 229 L228 173" stroke="${mid}" stroke-width="1.5" />
        <polygon points="260,136 304,173 260,210 216,173" fill="${paper}" stroke="${accentStroke}" stroke-width="2" />
        <text x="260" y="177" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${accentStroke}">RISK</text>

        <line x1="304" y1="173" x2="342" y2="173" stroke="${accentStroke}" stroke-width="1.8" />
        <rect x="342" y="148" width="92" height="50" rx="8" fill="${paper}" stroke="${ink}" stroke-width="1.8" />
        <text x="388" y="177" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${ink}">ACTION</text>
      `;
    case "protection":
      return `
        <rect x="90" y="142" width="340" height="60" rx="30" fill="none" stroke="${accentStroke}" stroke-width="2" stroke-dasharray="8 4" />
        <line x1="120" y1="172" x2="400" y2="172" stroke="${ink}" stroke-width="2" />
        <rect x="148" y="152" width="76" height="40" rx="6" fill="${paper}" stroke="${ink}" stroke-width="1.6" />
        <text x="186" y="176" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${ink}">DNS SEC</text>
        <rect x="296" y="152" width="84" height="40" rx="6" fill="${paper}" stroke="${accentStroke}" stroke-width="1.6" />
        <text x="338" y="176" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${accentStroke}">KILL SWITCH</text>
        <text x="260" y="120" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${mid}">ENCRYPTED TUNNEL</text>
      `;
    default:
      return `
        <circle cx="260" cy="172" r="70" fill="none" stroke="${accentStroke}" stroke-width="1.6" stroke-dasharray="6 5" />
        <path d="M322 140 L330 156 L312 152" fill="none" stroke="${accentStroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="260" cy="102" r="16" fill="${paper}" stroke="${ink}" stroke-width="1.8" />
        <circle cx="320" cy="206" r="16" fill="${paper}" stroke="${ink}" stroke-width="1.8" />
        <circle cx="200" cy="206" r="16" fill="${paper}" stroke="${ink}" stroke-width="1.8" />
        <circle cx="260" cy="172" r="22" fill="${paper}" stroke="${accentStroke}" stroke-width="2" />
        <text x="260" y="176" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${accentStroke}">LOOP</text>
        <line x1="260" y1="118" x2="260" y2="150" stroke="${mid}" stroke-width="1.4" />
        <line x1="306" y1="196" x2="278" y2="182" stroke="${mid}" stroke-width="1.4" />
        <line x1="214" y1="196" x2="242" y2="182" stroke="${mid}" stroke-width="1.4" />
      `;
  }
}

function makeStageCardSrc(
  stage: LifecycleStage,
  lang: Lang,
  isGreen: boolean
): string {
  const theme = isGreen ? STAGE_THEMES.green : STAGE_THEMES.blue;
  const title = escapeXml(pick(stage.title, lang));
  const subtitle = escapeXml(pick(stage.subtitle, lang));
  const sketch = getStageSketch(stage.id, theme);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="400" viewBox="0 0 520 400">
  <defs>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${theme.grid}" stroke-width="0.8" />
    </pattern>
  </defs>

  <!-- 2D Drafting Sheet Background -->
  <rect width="520" height="400" rx="22" fill="${theme.paper}" />
  <rect width="520" height="400" rx="22" fill="url(#grid)" />
  <rect x="8" y="8" width="504" height="384" rx="16" fill="none" stroke="${theme.mid}" stroke-opacity="0.4" stroke-width="1.5" />

  <!-- Corner drafting ticks -->
  <path d="M24 32 V24 H32 M488 24 H496 V32 M24 368 V376 H32 M488 376 H496 V368" fill="none" stroke="${theme.mid}" stroke-width="1.4" />

  <!-- Stage tag -->
  <rect x="34" y="28" width="110" height="24" rx="12" fill="${theme.pillFill}" stroke="${theme.accentStroke}" stroke-opacity="0.7" stroke-width="1.2" />
  <text x="89" y="44" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${theme.ink}">STAGE ${stage.step} / 08</text>

  <!-- Hand-crafted 2D technical sketch -->
  ${sketch}

  <!-- Bottom title block -->
  <line x1="34" y1="292" x2="486" y2="292" stroke="${theme.divider}" stroke-width="1.4" />
  <text x="34" y="330" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="${theme.titleInk}">${title}</text>
  <text x="34" y="358" font-family="ui-monospace, monospace" font-size="13" font-weight="600" fill="${theme.accentStroke}">${subtitle}</text>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function LifecycleFlow() {
  const { lang } = useLanguage();
  const { id: seasonId } = useSeason();
  const isGreen = seasonId === "spring";
  const hostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || mounted) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          obs.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [mounted]);

  const carouselItems = useMemo(
    () =>
      LIFECYCLE_STAGES.map((stage) => ({
        src: makeStageCardSrc(stage, lang, isGreen),
        alt: `${stage.step} ${pick(stage.title, lang)}: ${pick(stage.subtitle, lang)}`,
        title: `${stage.step} · ${pick(stage.title, lang)}`,
        subtitle: pick(stage.subtitle, lang),
      })),
    [lang, isGreen]
  );

  return (
    <div ref={hostRef} className="pointer-events-auto">
      <div className="relative w-full h-[68vh] min-h-[460px] max-h-[680px] overflow-hidden">
        {mounted && (
          <FlexCarousel
            items={carouselItems}
            preset="liquid"
            intro="rise"
            fit="landscape"
            cardHeight={0.5}
            gap={16}
            radius={18}
            squeeze={0.18}
            loop={false}
            focusOnClick
            captions
          />
        )}
      </div>
    </div>
  );
}
