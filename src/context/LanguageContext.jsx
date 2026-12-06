/**
 * @file LanguageContext.jsx
 * @description Stores the visitor's Selected Language (English, French or Mi'kmaq) for the
 * whole website, remembers it when the visitor changes pages or reloads, and provides
 * hooks for Localized Page & Tree Text Lookup.
 *
 * Author: Moneab Milad (DEFCON)
 * Jira: SCRUM-6, SCRUM-8 | SRS: [ID 101], [ID 201], [ID 304], [ID 410]
 *
 * COTS (Commercial Off-The-Shelf Software):
 * - React Context: https://react.dev/reference/react/createContext
 */

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  getLocalizedPageText,
  getLocalizedTreeText,
  isLanguageVerified,
  lookupLocalizedText,
  MIKMAQ_DIALECT_VERIFIED,
  MIKMAQ_UNVERIFIED_NOTICE,
  MULTILINGUAL_CONTENT_STORE,
  setMikmaqDialectVerified,
} from "../content/multilingualContentStore";

// ---------- Global constants ----------
export const SUPPORTED_LANGUAGES = ["en", "fr", "mic"]; // English, French, Mi'kmaq
export const DEFAULT_LANGUAGE = "en";                   // [ID 101]: English on first visit
export const STORAGE_KEY = "wc_selected_language";      // localStorage key

export {
  getLocalizedPageText,
  getLocalizedTreeText,
  isLanguageVerified,
  lookupLocalizedText,
  MIKMAQ_DIALECT_VERIFIED,
  MIKMAQ_UNVERIFIED_NOTICE,
  MULTILINGUAL_CONTENT_STORE,
  setMikmaqDialectVerified,
};

const LanguageContext = createContext(null);

/**
 * Purpose: Read the saved language from localStorage, falling back to the default.
 */
export function getStoredLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(saved) ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE; // storage blocked, e.g. private browsing
  }
}

/**
 * Purpose: Return the appropriate Web Speech API BCP-47 voice tag for the
 * current Selected Language.
 */
export function getSpeechLang(language) {
  if (language === "fr") return "fr-CA";
  if (language === "mic") return "en-CA";
  return "en-CA";
}

/**
 * Purpose: Provide the Selected Language to every component inside it.
 */
export function LanguageProvider({ children, initialMikmaqVerified }) {
  const [language, setLanguageState] = useState(getStoredLanguage);
  const [mikmaqVerified, setMikmaqVerifiedState] = useState(() => {
    if (typeof initialMikmaqVerified === "boolean") {
      setMikmaqDialectVerified(initialMikmaqVerified);
      return initialMikmaqVerified;
    }
    return isLanguageVerified("mic");
  });

  // Change the language; ignore anything that is not a supported code
  const setLanguage = (lang) => {
    if (SUPPORTED_LANGUAGES.includes(lang)) setLanguageState(lang);
  };

  const setMikmaqVerified = (verified) => {
    const next = Boolean(verified);
    setMikmaqDialectVerified(next);
    setMikmaqVerifiedState(next);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      /* storage unavailable: language still works for this visit */
    }
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => {
    const isVerified = language === "mic" ? mikmaqVerified : isLanguageVerified(language);
    const isMikmaqUnverified = language === "mic" && !isVerified;

    return {
      language,
      setLanguage,
      isVerified,
      mikmaqVerified,
      setMikmaqVerified,
      isMikmaqUnverified,
      speechLang: getSpeechLang(language),
      getPageText: (pageKey) => getLocalizedPageText(pageKey, language),
      getTreeText: (treeId) => getLocalizedTreeText(treeId, language),
      t: (path) => lookupLocalizedText(path, language),
    };
  }, [language, mikmaqVerified]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Purpose: Let any component read or change the Selected Language.
 * Falls back gracefully to the stored/default language if a component is mounted
 * standalone in a unit/component test without <LanguageProvider>.
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    const fallbackLang = getStoredLanguage();
    const isVerified = isLanguageVerified(fallbackLang);
    return {
      language: fallbackLang,
      setLanguage: () => {},
      isVerified,
      mikmaqVerified: isLanguageVerified("mic"),
      setMikmaqVerified: setMikmaqDialectVerified,
      isMikmaqUnverified: fallbackLang === "mic" && !isVerified,
      speechLang: getSpeechLang(fallbackLang),
      getPageText: (pageKey) => getLocalizedPageText(pageKey, fallbackLang),
      getTreeText: (treeId) => getLocalizedTreeText(treeId, fallbackLang),
      t: (path) => lookupLocalizedText(path, fallbackLang),
    };
  }
  return context;
}

/**
 * Purpose: Convenience hook for a page or component to read its localized
 * Page Text slice and common UI strings in the Selected Language.
 */
export function usePageText(pageKey) {
  const ctx = useLanguage();
  const pageText = useMemo(
    () => getLocalizedPageText(pageKey, ctx.language),
    [pageKey, ctx.language, ctx.mikmaqVerified]
  );
  const commonText = useMemo(
    () => getLocalizedPageText("common", ctx.language),
    [ctx.language, ctx.mikmaqVerified]
  );
  return {
    ...ctx,
    pageText,
    commonText,
  };
}
