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
function mountPage() {
  return mount(
    <LanguageProvider>
      <PrerecordedAudioProvider>
        <LanguageSelector />
        <NaturalBurial />
      </PrerecordedAudioProvider>
    </LanguageProvider>
  );
}

describe("Natural Burial page text", () => {
  beforeEach(() => {
    window.localStorage.removeItem("wc_selected_language");
  });

  it("shows English text, alt text and aria-label", () => {
    mountPage();
    cy.contains("h2", "Description of Natural burial").should("exist");
    cy.contains("button", "Learn more").should("exist");
    cy.get('img[alt="A wooden heart-shaped grave marker"]').should("exist");
    cy.get('[data-cy="section-audio-naturalburial-description"]')
      .should("have.attr", "aria-label", "Read aloud: Description of Natural burial")
      .and("have.attr", "aria-pressed", "false");
  });

  it("shows French text, alt text and aria-label when French is selected", () => {
    window.localStorage.setItem("wc_selected_language", "fr");
    mountPage();
    cy.contains("h2", "Qu'est-ce que l'inhumation naturelle ?").should("exist");
    cy.contains("button", "En savoir plus").should("exist");
    cy.get('img[alt="Un marqueur de tombe en bois en forme de cœur"]').should("exist");
    cy.get('[data-cy="section-audio-naturalburial-description"]')
      .should("have.attr", "aria-label", "Écouter cette section: Qu'est-ce que l'inhumation naturelle ?")
      .and("have.attr", "aria-pressed", "false");
  });

  it("switches language without a reload", () => {
    mountPage();
    cy.contains("h2", "Description of Natural burial").should("exist");
    cy.get('[data-cy="language-option-fr"]').click();
    cy.contains("h2", "Qu'est-ce que l'inhumation naturelle ?").should("exist");
    cy.contains("button", "En savoir plus").first().click();
    cy.get(".modal-content h2").should("have.text", "Types d'inhumation naturelle");
    cy.contains("button", "Fermer").should("exist");
  });

  it("plays the French prerecorded description instead of browser speech", () => {
    window.localStorage.setItem("wc_selected_language", "fr");
    mountPage();
    cy.window().then((win) => {
      const player = { src: "", play: cy.stub().resolves(), pause: cy.stub() };
      cy.stub(win, "Audio").returns(player);
      cy.stub(win.speechSynthesis, "speak").as("browserSpeech");
      cy.wrap(player, { log: false }).as("player");
    });
    cy.get('[data-cy="section-audio-naturalburial-description"]').as("speaker").click();
    cy.get("@player").its("src").should("eq", "/audio/sections/naturalburial_description_fr.mp3");
    cy.get("@player").its("play").should("have.been.calledOnce");
    cy.get("@speaker").should("have.attr", "aria-pressed", "true");
    cy.get("@browserSpeech").should("not.have.been.called");
    cy.get("@speaker").click().should("have.attr", "aria-pressed", "false");
    cy.get("@player").its("pause").should("have.been.calledOnce");
  });

  it("plays the English prerecorded description by default", () => {
    mountPage();
    cy.window().then((win) => {
      const player = { src: "", play: cy.stub().resolves(), pause: cy.stub() };
      cy.stub(win, "Audio").returns(player);
      cy.stub(win.speechSynthesis, "speak").as("browserSpeech");
      cy.wrap(player, { log: false }).as("player");
    });
    cy.get('[data-cy="section-audio-naturalburial-description"]').click();
    cy.get("@player").its("src").should("eq", "/audio/sections/naturalburial_description_en.mp3");
    cy.get("@player").its("play").should("have.been.calledOnce");
    cy.get('[data-cy="section-audio-naturalburial-description"]').should("have.attr", "aria-pressed", "true");
    cy.get("@browserSpeech").should("not.have.been.called");
  });
});
