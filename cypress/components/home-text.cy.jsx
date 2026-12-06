/**
 * @file home-text.cy.jsx
 * @description Component tests for the Home page Page Text in English and French.
 *
 * Author: Moneab Milad (DEFCON)
 * Jira: SCRUM-46 | SRS: [ID 101], [ID 201]
 *
 * COTS (Commercial Off-The-Shelf Software):
 * - Cypress component testing: https://docs.cypress.io/app/core-concepts/testing-types
 */

import React from "react";
import { mount } from "cypress/react";
import Home from "../../src/pages/Home.jsx";
import LanguageSelector from "../../src/Components/LanguageSelector.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";

/**
 * Purpose: Mount the Home page and the Language Selector in the provider.
 *
 * Returns: the Cypress mount chain
 */
function mountHome() {
  return mount(
    <LanguageProvider>
      <header className="relative z-20 min-h-20"><LanguageSelector /></header>
      <PrerecordedAudioProvider><Home /></PrerecordedAudioProvider>
    </LanguageProvider>
  );
}

describe("Home Page Text (SCRUM-46)", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    // No network: the weather request is stubbed with a failure.
    cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500, body: {} });
  });

  it("shows English heading, button and alt text by default", () => {
    mountHome();
    cy.contains("h2", "What We Do").should("exist");
    cy.contains("button", "Learn More").should("exist");
    cy.get('[data-cy^="section-audio-home-"]').should("have.length", 6);
    cy.get('[data-cy="section-audio-home-hero"]')
      .should("have.attr", "aria-label", "Read aloud: Welcome to the Woodland Conservation Site");
    cy.get('img[alt="Roots crossing a narrow path between trees"]').should("exist");
    cy.contains("Weather unavailable. Showing fallback.").should("exist");
  });

  it("shows French text after clicking Français", () => {
    mountHome();
    cy.get('[data-cy="language-option-fr"]').click();
    cy.contains("h2", "Ce que nous faisons").should("exist");
    cy.contains("button", "En savoir plus").should("exist");
    cy.get('[data-cy^="section-audio-home-"]').should("have.length", 6);
    cy.get('[data-cy="section-audio-home-hero"]')
      .should("have.attr", "aria-label", "Écouter cette section: Bienvenue sur le Site de conservation Woodland");
    cy.get("[data-cy=detail-open-featured-yellow-birch]").click({ scrollBehavior: "center" });
    cy.get("[data-cy=featured-dialog]").within(() => {
      cy.get("h2").should("have.text", "Bouleau jaune");

      cy.get("img")
        .should("have.attr", "alt",
          "De fines lanières d’écorce s’enroulent en se détachant du tronc d’un bouleau jaune");

      cy.get("img").should(($image) => {
        expect($image[0].naturalWidth).to.be.greaterThan(0);
      });
    });
    cy.contains("button", "Fermer").click();
    cy.contains("Météo indisponible").should("exist");
    cy.contains("What We Do").should("not.exist");
  });

  it("starts in French when the saved language is 'fr'", () => {
    cy.window().then((win) => win.localStorage.setItem("wc_selected_language", "fr"));
    mountHome();
    cy.contains("h2", "Espèce vedette").should("exist");
  });
});
