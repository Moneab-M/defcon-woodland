/* @author Rakhuzuwo
/ Added functionality to the button by allowing for dark mode,
/ line spacing, and font size increase
*/
import React, { useEffect, useId, useState } from "react";
import { usePageText } from "../context/LanguageContext";

const AccessibilityTab = () => {
  const { commonText } = usePageText("common");
  const acc = commonText.accessibility || {};
  const id = useId();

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
    <div className="fixed bottom-20 right-4 p-5 bg-white text-neutral-950 border border-black/10 dark:bg-[#121413] dark:text-white dark:border-white/15 shadow-2xl rounded-2xl z-50 w-72">
      <h3 className="font-semibold text-base mb-3 tracking-wide">
        {acc.settingsTitle || "Accessibility Settings"}
      </h3>

      {/* TEXT SIZE SELECTOR */}
      <label htmlFor={`${id}-text-size`} className="block text-xs text-neutral-600 dark:text-neutral-300 mb-1">
        {acc.textSize || "Text Size:"}
      </label>
      <select
        id={`${id}-text-size`}
        value={textSize}
        onChange={(e) => setTextSize(e.target.value)}
        className="mb-3 border border-black/15 dark:border-white/20 rounded-lg px-3 py-1.5 w-full bg-[#f4f6f4] text-neutral-950 dark:bg-neutral-900 dark:text-white text-sm"
      >
        <option value="small">{acc.small || "Small"}</option>
        <option value="medium">{acc.medium || "Medium"}</option>
        <option value="large">{acc.large || "Large"}</option>
        <option value="massive">{acc.massive || "Massive"}</option>
      </select>

      {/* CONTRAST SELECTOR */}
      <label htmlFor={`${id}-contrast`} className="block text-xs text-neutral-600 dark:text-neutral-300 mb-1">
        {acc.contrast || "Contrast:"}
      </label>
      <select
        id={`${id}-contrast`}
        value={contrast}
        onChange={(e) => setContrast(e.target.value)}
        className="mb-3 border border-black/15 dark:border-white/20 rounded-lg px-3 py-1.5 w-full bg-[#f4f6f4] text-neutral-950 dark:bg-neutral-900 dark:text-white text-sm"
      >
        <option value="default">{acc.default || "Default"}</option>
        <option value="dark">{acc.darkMode || "Dark Mode"}</option>
        <option value="greyscale">{acc.greyscale || "Grey Scale Mode"}</option>
        <option value="inverted">{acc.inverted || "Inverted"}</option>
      </select>

      {/* LINE SPACING SELECTOR */}
      <label htmlFor={`${id}-line-spacing`} className="block text-xs text-neutral-600 dark:text-neutral-300 mb-1">
        {acc.lineSpacing || "Line Spacing:"}
      </label>
      <select
        id={`${id}-line-spacing`}
        value={lineSpace}
        onChange={(e) => setLineSpace(e.target.value)}
        className="border border-black/15 dark:border-white/20 rounded-lg px-3 py-1.5 w-full bg-[#f4f6f4] text-neutral-950 dark:bg-neutral-900 dark:text-white text-sm"
      >
        <option value="default">{acc.default || "Default"}</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
      </select>
    </div>
  );
};

export default AccessibilityTab;
