/* @author Rakhuzuwo
/ Added functionality to the button by allowing for dark mode,
/ line spacing, and font size increase
*/
import React, { useEffect, useId, useState } from "react";
import { usePageText } from "../context/LanguageContext";
import { useText } from "../i18n/useText";
import useSlideshowPreference from "./useSlideshowPreference";

const AccessibilityTab = () => {
  const { commonText } = usePageText("common");
  const acc = commonText.accessibility || {};
  const id = useId();
  const t = useText();
  const { paused, toggle } = useSlideshowPreference();

  // Load saved settings from localStorage or fallback to defaults
  const [textSize, setTextSize] = useState(
    localStorage.getItem("textSize") || "medium"
  );
  const [contrast, setContrast] = useState(
    localStorage.getItem("contrast") || "default"
  );
  const [lineSpace, setLineSpace] = useState(
    localStorage.getItem("lineSpace") || "default"
  );

  useEffect(() => {
    const html = document.documentElement;

    // Apply TEXT SIZE classes
    html.classList.remove(
      "text-small",
      "text-medium",
      "text-large",
      "text-massive"
    );
    html.classList.add(`text-${textSize}`);

    // Apply CONTRAST classes
    html.classList.remove(
      "contrast-default",
      "contrast-dark",
      "contrast-greyscale",
      "contrast-inverted"
    );
    html.classList.add(`contrast-${contrast}`);

    // Sync with Tailwind's built-in dark mode toggle
    if (contrast === "dark") {
      html.classList.add("dark");
    } else if (localStorage.getItem("theme") !== "dark") {
      html.classList.remove("dark");
    }

    // Apply LINE SPACING classes
    html.classList.remove(
      "linespace-default",
      "linespace-2",
      "linespace-3",
      "linespace-4"
    );
    html.classList.add(`linespace-${lineSpace}`);

    // Save user preferences so they persist on reload
    localStorage.setItem("textSize", textSize);
    localStorage.setItem("contrast", contrast);
    localStorage.setItem("lineSpace", lineSpace);
  }, [textSize, contrast, lineSpace]);

  return (
    <div className="woodland-settings fixed bottom-20 right-4 p-5 shadow-2xl rounded-2xl z-50">
      <h3 className="font-normal mb-3 tracking-wide">
        {acc.settingsTitle || "Accessibility Settings"}
      </h3>

      {/* TEXT SIZE SELECTOR */}
      <label htmlFor={`${id}-text-size`} className="block mb-1">
        {acc.textSize || "Text Size:"}
      </label>
      <select
        id={`${id}-text-size`}
        value={textSize}
        onChange={(e) => setTextSize(e.target.value)}
        className="mb-3 border rounded-lg px-3 py-1.5 w-full"
      >
        <option value="small">{acc.small || "Small"}</option>
        <option value="medium">{acc.medium || "Medium"}</option>
        <option value="large">{acc.large || "Large"}</option>
        <option value="massive">{acc.massive || "Massive"}</option>
      </select>

      {/* CONTRAST SELECTOR */}
      <label htmlFor={`${id}-contrast`} className="block mb-1">
        {acc.contrast || "Contrast:"}
      </label>
      <select
        id={`${id}-contrast`}
        value={contrast}
        onChange={(e) => setContrast(e.target.value)}
        className="mb-3 border rounded-lg px-3 py-1.5 w-full"
      >
        <option value="default">{acc.default || "Default"}</option>
        <option value="dark">{acc.darkMode || "Dark Mode"}</option>
        <option value="greyscale">{acc.greyscale || "Grey Scale Mode"}</option>
        <option value="inverted">{acc.inverted || "Inverted"}</option>
      </select>

      {/* LINE SPACING SELECTOR */}
      <label htmlFor={`${id}-line-spacing`} className="block mb-1">
        {acc.lineSpacing || "Line Spacing:"}
      </label>
      <select
        id={`${id}-line-spacing`}
        value={lineSpace}
        onChange={(e) => setLineSpace(e.target.value)}
        className="border rounded-lg px-3 py-1.5 w-full"
      >
        <option value="default">{acc.default || "Default"}</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
      </select>

      {/* Home slideshow playback preference */}
      <div className="mt-4 pt-3 border-t woodland-line">
        <button
          type="button"
          data-cy="slideshow-toggle"
          onClick={toggle}
          className="w-full rounded-lg px-3 py-2 woodland-action"
        >
          {paused
            ? t("home.slideshow.play")
            : t("home.slideshow.pause")}
        </button>
      </div>
    </div>
  );
};

export default AccessibilityTab;
