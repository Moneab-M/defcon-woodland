/**
 * @file LanguageSelector.jsx
 * @description The on-screen Language Selector the Website Visitor uses to choose
 * English, French or Mi'kmaq. Shown in the site header next to the Light/Dark button.
 *
 * Author: Moneab Milad (DEFCON)
 * Final release corrections: Sharwen Ahmed (DEFCON)
 * Jira: SCRUM-7, SCRUM-8 | SRS: [ID 201], [ID 304], [ID 308], [ID 309], [ID 316], [ID 317], [ID 410]
 * Architecture: Language & Theme Selection Input -> Language & Theme Controller
 *
 * COTS (Commercial Off-The-Shelf Software):
 * - React: https://react.dev
 * - Tailwind CSS utility classes: https://tailwindcss.com
 */

import {
  useLanguage,
  SUPPORTED_LANGUAGES,
} from "../context/LanguageContext";
import { useText } from "../i18n/useText";

// ---------- Global constants ----------
export const LANGUAGE_OPTIONS = [
  { code: "en", label: "English", short: "EN" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "mic", label: "Mi'kmaq", short: "MI'K" },
].filter((option) => SUPPORTED_LANGUAGES.includes(option.code));

// Same look as the Light/Dark button in navi.jsx ([ID 317]) with Rooted pill aesthetic
const BASE_BUTTON_CLASSES =
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-black/10 dark:border-white/20 " +
  "min-h-[44px] min-w-[44px] justify-center px-1.5 sm:px-3 py-1 text-xs sm:text-sm hover:bg-black/5 dark:hover:bg-white/10 transition " +
  "max-[420px]:w-[44px] max-[420px]:px-0";

const SELECTED_BUTTON_CLASSES =
  "bg-black text-white dark:bg-white dark:text-black hover:bg-black/90 dark:hover:bg-white/90 " +
  "underline underline-offset-4";

/**
 * Purpose: Display one button per supported language and change the
 * Selected Language when a button is activated.
 */
export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const t = useText();

  return (
    <div
      role="group"
      aria-label={t("common.languageSelector.label")}
      className="flex items-center gap-1 bg-black/[0.03] dark:bg-white/[0.05] p-1 rounded-full border border-black/5 dark:border-white/10 max-[420px]:gap-[3px] max-[420px]:p-[3px]"
      data-cy="language-selector"
    >
      {LANGUAGE_OPTIONS.map((option) => {
        const isSelected = option.code === language;
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            aria-label={option.label}
            aria-pressed={isSelected}
            title={option.label}
            onClick={() => setLanguage(option.code)}
            className={`${BASE_BUTTON_CLASSES} ${
              isSelected ? SELECTED_BUTTON_CLASSES : ""
            }`}
            data-cy={`language-option-${option.code}`}
          >
            <span className="hidden xl:inline">{option.label}</span>
            <span className="xl:hidden" aria-hidden="true">
              {option.short}
            </span>
          </button>
        );
      })}
    </div>
  );
}
