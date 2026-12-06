/**
 * @file use-text.cy.jsx
 * @description Component tests for the Localized Page Text Lookup (useText)
 * and the Mi'kmaq "not available yet" notice.
 *
 * Author: Moneab Milad (DEFCON)
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 410]
 *
 * COTS (Commercial Off-The-Shelf Software):
 * - Cypress component testing: https://docs.cypress.io/app/core-concepts/testing-types
 */

import React from "react";
import { mount } from "cypress/react";
import { LanguageProvider, useLanguage } from "../../src/context/LanguageContext.jsx";
import { useText, lookupText } from "../../src/i18n/useText.js";
import { LANGUAGE_STATUS } from "../../src/i18n/languageStatus.js";
import LanguageNotice from "../../src/Components/LanguageNotice.jsx";
import fr from "../../src/i18n/fr.js";
import { MULTILINGUAL_CONTENT_STORE } from "../../src/content/multilingualContentStore.js";

// ---------- Global constants ----------
const TEST_KEY = "common.nav.trees";
const ENGLISH_TEXT = "Talking Trees";
const FRENCH_TEXT = "Arbres parlants";

/**
 * Purpose: Small test-only component that shows t(TEST_KEY) and has one
 * button per language, so tests can switch language like the selector does.
 *
 * Parameters:
 * - None
 *
 * Returns: JSX.Element
 */
function TextProbe() {
  const t = useText();
  const { setLanguage } = useLanguage();
  return (
    <div>
      <p data-cy="probe-text">{t(TEST_KEY)}</p>
      <button type="button" data-cy="set-en" onClick={() => setLanguage("en")}>en</button>
      <button type="button" data-cy="set-fr" onClick={() => setLanguage("fr")}>fr</button>
      <button type="button" data-cy="set-mic" onClick={() => setLanguage("mic")}>mic</button>
    </div>
  );
}

/**
 * Purpose: Mount TextProbe and LanguageNotice inside the LanguageProvider.
 *
 * Parameters:
 * - None
 *
 * Returns: the Cypress mount chain
 */
function mountProbe() {
  return mount(
    <LanguageProvider>
      <LanguageNotice />
      <TextProbe />
    </LanguageProvider>
  );
}

describe("useText lookup (SCRUM-8)", () => {
  const savedFrench = fr.common.nav.trees;

  beforeEach(() => {
    cy.clearLocalStorage();
  });

  afterEach(() => {
    fr.common.nav.trees = savedFrench;
  });

  it("returns English by default", () => {
    mountProbe();
    cy.get("[data-cy=probe-text]").should("have.text", ENGLISH_TEXT);
  });

  it("returns French after setLanguage('fr')", () => {
    mountProbe();
    cy.get("[data-cy=set-fr]").click();
    cy.get("[data-cy=probe-text]").should("have.text", FRENCH_TEXT);
  });

  it("reads Rooted text first in English and French where both stores have a key", () => {
    for (const code of ["en", "fr"]) {
      expect(lookupText(code, "ecosystem.intro"))
        .to.equal(MULTILINGUAL_CONTENT_STORE[code].ecosystem.intro);
      expect(lookupText(code, "home.heroHeadline"))
        .to.equal(MULTILINGUAL_CONTENT_STORE[code].home.heroHeadline);
    }
  });

  it("falls back to English (and warns) when a French key is missing", () => {
    // Remove the French text for this test only; afterEach puts it back
    delete fr.common.nav.trees;

    cy.window().then((win) => cy.spy(win.console, "warn").as("warn"));
    mountProbe();
    cy.get("[data-cy=set-fr]").click();
    cy.get("[data-cy=probe-text]").should("have.text", ENGLISH_TEXT);
    cy.get("@warn").should("have.been.calledWithMatch", /Missing "fr" text for "common\.nav\.trees"/);
  });

  it("shows English, not Mi'kmaq, while Mi'kmaq is unverified ([ID 410])", () => {
    expect(LANGUAGE_STATUS.mic.verified).to.equal(false);

    mountProbe();
    cy.get("[data-cy=language-notice]").should("not.exist");

    cy.get("[data-cy=set-mic]").click();
    cy.get("[data-cy=probe-text]").should("have.text", ENGLISH_TEXT);
    cy.get("[data-cy=language-notice]")
      .should("have.text", "Mi'kmaq text is not available yet.")
      .and("have.attr", "lang", "en");

    cy.document().its("documentElement").should("have.attr", "lang", "mic");

    cy.get("[data-cy=set-en]").click();
    cy.get("[data-cy=language-notice]").should("not.exist");
    cy.document().its("documentElement").should("have.attr", "lang", "en");
  });

  describe("placeholders", () => {
    const original = fr.common.nav.trees;
    afterEach(() => {
      fr.common.nav.trees = original;
    });

    it("fills {name} in strings", () => {
      fr.common.nav.trees = "Bonjour {name}, {name}!";
      expect(lookupText("fr", TEST_KEY, { name: "Ana" })).to.equal("Bonjour Ana, Ana!");
    });

    it("leaves a placeholder with no matching value as written", () => {
      fr.common.nav.trees = "Bonjour {name} {other}";
      expect(lookupText("fr", TEST_KEY, { name: "Ana" })).to.equal("Bonjour Ana {other}");
      expect(lookupText("fr", TEST_KEY)).to.equal("Bonjour {name} {other}");
    });

    it("returns arrays and objects unchanged", () => {
      const list = ["{name}"];
      fr.common.nav.trees = list;
      expect(lookupText("fr", TEST_KEY, { name: "Ana" })).to.equal(list);
      const obj = { a: "{name}" };
      fr.common.nav.trees = obj;
      expect(lookupText("fr", TEST_KEY, { name: "Ana" })).to.equal(obj);
    });

    it("t(key, values) works through the hook", () => {
      fr.common.nav.trees = "Salut {name}";
      function Probe() {
        const t = useText();
        const { setLanguage } = useLanguage();
        return (
          <div>
            <p data-cy="p">{t(TEST_KEY, { name: "Ana" })}</p>
            <button type="button" data-cy="go" onClick={() => setLanguage("fr")}>fr</button>
          </div>
        );
      }
      mount(<LanguageProvider><Probe /></LanguageProvider>);
      cy.get("[data-cy=go]").click();
      cy.get("[data-cy=p]").should("have.text", "Salut Ana");
    });
  });
});
