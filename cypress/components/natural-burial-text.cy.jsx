/**
 * @file natural-burial-text.cy.jsx
 * @description Component tests for the Natural Burial page text in English and French.
 *
 * Author: Moneab Milad (DEFCON)
 * Jira: SCRUM-49 | SRS: [ID 101]
 *
 * COTS (Commercial Off-The-Shelf Software):
 * - Cypress component testing: https://docs.cypress.io/app/core-concepts/testing-types
 */

import React from "react";
import { mount } from "cypress/react";
import NaturalBurial from "../../src/pages/NaturalBurial.jsx";
import LanguageSelector from "../../src/Components/LanguageSelector.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";

/**
 * Purpose: Mount the page with the Language Selector beside it.
 *
 * Returns: the Cypress mount chain
 */
function mountPage(sectionRecordings) {
  return mount(
    <LanguageProvider>
      <header className="relative z-20 min-h-20"><LanguageSelector /></header>
      <PrerecordedAudioProvider>
        <NaturalBurial sectionRecordings={sectionRecordings} />
      </PrerecordedAudioProvider>
    </LanguageProvider>
  );
}

describe("Natural Burial page text", () => {
  beforeEach(() => {
    window.localStorage.removeItem("wc_selected_language");
    window.speechSynthesis.getVoices = () => [];
  });

  it("shows English text, alt text and aria-label", () => {
    mountPage();
    cy.contains("h2", "Description of Natural burial").should("exist");
    cy.contains("button", "Learn more").should("exist");
    cy.get('img[alt="A heart-shaped marker in a grassy clearing"]').should("exist");
    cy.get('button[aria-label="Read aloud: Description of Natural burial"]').should("exist");
  });

  it("shows French text, alt text and aria-label when French is selected", () => {
    window.localStorage.setItem("wc_selected_language", "fr");
    mountPage();
    cy.contains("h2", "Description de l'inhumation naturelle").should("exist");
    cy.contains("button", "En savoir plus").should("exist");
    cy.get('img[alt="Un marqueur en forme de cœur dans une clairière herbeuse"]').should("exist");
    cy.get(`button[aria-label="Écouter cette section: Description de l'inhumation naturelle"]`).should("exist");
  });

  it("switches language without a reload", () => {
    mountPage();
    cy.contains("h2", "Description of Natural burial").should("exist");
    cy.get('[data-cy="language-option-fr"]').click();
    cy.contains("h2", "Description de l'inhumation naturelle").should("exist");
    cy.get("[data-cy=card-image-button]").first().click({ scrollBehavior: "center" });
    cy.get("[data-cy=burial-dialog] h2").should("have.text", "Types d'inhumation naturelle");
    cy.contains("button", "Fermer").should("exist");
  });

  for (const language of ["en", "fr"]) {
    it(`uses the shared prerecorded description in ${language}`, () => {
      window.localStorage.setItem("wc_selected_language", language);
      cy.stub(window.speechSynthesis, "speak").as("speak");
      const audio = { pause() {}, play: cy.stub().resolves().as("play") };
      cy.stub(window, "Audio").returns(audio);
      mountPage({ naturalburial: { description: ["en", "fr"] } });
      cy.get("[data-cy=section-audio-naturalburial-description]").click({ scrollBehavior: "center" });
      cy.get("@play").should("have.been.calledOnce");
      cy.then(() => expect(audio.src).to.equal(`/audio/sections/naturalburial_description_${language}.mp3`));
      cy.get("@speak").should("not.have.been.called");
    });
  }
});
