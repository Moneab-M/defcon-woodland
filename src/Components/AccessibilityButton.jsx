/* @author Rakuzhuwo
/Add a functionality feature to allow the 
/button to be scaled to each page
*/
import React, { useState } from "react";
import AccessibilityTab from "./AccessibilityTab";
import { FiSettings } from "react-icons/fi";
import { useText } from "../i18n/useText";

const AccessibilityButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const t = useText();

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        aria-label={t(isOpen ? "common.accessibility.closeSettings" : "common.accessibility.openSettings")}
        aria-expanded={isOpen}
        aria-controls="accessibility-panel"
        data-cy="settings-button"
        onClick={() => setIsOpen((open) => !open)}
        className="fixed bottom-5 right-5 z-50 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 border border-white/20 dark:border-black/15 p-3.5 rounded-full shadow-xl hover:scale-105 transition"
      >
        <FiSettings size={22} aria-hidden="true" />
      </button>

      {/* Accessibility Panel */}
      <div id="accessibility-panel" hidden={!isOpen}>
        {isOpen && <AccessibilityTab />}
      </div>
    </>
  );
};

export default AccessibilityButton;
