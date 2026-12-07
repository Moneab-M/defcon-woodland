/**
 * @file LanguageNotice.jsx
 * @description Announces the verification and narration status of Mi'kmaq drafts.
 * Author: Moneab Milad (DEFCON)
 * Final release corrections: Sharwen Ahmed (DEFCON)
 * SRS: [ID 410], [ID 316]
 * COTS: React (https://react.dev/)
 */

import { MIKMAQ_UNVERIFIED_NOTICE, useLanguage } from "../context/LanguageContext";

export default function LanguageNotice() {
  const { isMikmaqUnverified } = useLanguage();

  return (
    <div role="status" aria-atomic="true">
      {isMikmaqUnverified && (
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-4 sm:px-6" data-cy="language-notice">
          <div className="space-y-2 rounded-xl border woodland-status woodland-surface p-4">
            {Object.entries(MIKMAQ_UNVERIFIED_NOTICE).map(([lang, { title, body }]) => (
              <p key={lang} lang={lang} className="woodland-copy">
                <strong>{title}</strong>{" "}{body}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
