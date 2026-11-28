/* From Uiverse.io by njesenberger - https://uiverse.io/njesenberger/brave-firefox-90
 * MIT License, Copyright (c) njesenberger (Nicolas Jesenberger) */

"use client";

import { useSeason } from "@/components/SeasonProvider";
import { useLanguage } from "@/components/LanguageProvider";
import "./SeasonPicker.css";

export default function SeasonPicker({ className = "" }: { className?: string }) {
  const { id, setSeason } = useSeason();
  const { t } = useLanguage();
  const isGreen = id === "spring";

  const toggleTheme = () => {
    setSeason(isGreen ? "winter" : "spring");
  };

  return (
    <div
      className={`season-lever-container ${className}`.trim()}
      title={isGreen ? "Green theme (switch to Blue)" : "Blue theme (switch to Green)"}
      data-cursor="hover"
    >
      <input
        className="season-lever-input"
        type="checkbox"
        checked={isGreen}
        onChange={toggleTheme}
        aria-label={t("picker.season")}
      />
      <div className="season-lever-handle-wrapper">
        <div className="season-lever-handle">
          <div className="season-lever-knob" />
          <div className="season-lever-bar-wrapper">
            <div className="season-lever-bar" />
          </div>
        </div>
      </div>
      <div className="season-lever-base">
        <div className="season-lever-base-inside" />
      </div>
    </div>
  );
}
