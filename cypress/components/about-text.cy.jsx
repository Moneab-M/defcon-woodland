/**
 * @file about-text.cy.jsx
 * @description Component tests for the About page Page Text in English and French.
 *
 * Author: Moneab Milad (DEFCON)
 * Jira: SCRUM-47 | SRS: [ID 101], [ID 201]
 *
 * COTS (Commercial Off-The-Shelf Software):
 * - Cypress component testing: https://docs.cypress.io/app/core-concepts/testing-types
 */

import React from "react";
import { mount } from "cypress/react";
import About from "../../src/pages/About.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";

/**
 * Purpose: Mount the About page inside the language provider.
 *
 * Parameters:
 * - None
 *
 * Returns: the Cypress mount chain
 */
function mountAbout() {
  return mount(
    <LanguageProvider>
      <PrerecordedAudioProvider>
        <About />
      </PrerecordedAudioProvider>
    </LanguageProvider>
  );
}

describe("About page text", () => {
  beforeEach(() => {
    cy.window().then((win) => win.localStorage.removeItem("wc_selected_language"));
  });

  it("shows English heading, button and alt text", () => {
    mountAbout();
    cy.contains("h1", "About St. Margaret’s Bay Woodland Conservation").should("exist");
    cy.contains("button", "Dyslexia Font").should("exist");
    cy.get('img[alt="Tall, slender trees with golden autumn leaves stand above a forest floor covered in fallen leaves. Moss-covered rocks and fallen branches are scattered among the trunks."]').should("exist");
    cy.contains("h3", "Species Spotlight").should("exist");
  });

  it("shows French heading, button and alt text", () => {
    cy.window().then((win) => win.localStorage.setItem("wc_selected_language", "fr"));
    mountAbout();
    cy.contains("h1", "À propos de la conservation boisée de la baie St. Margaret").should("exist");
    cy.contains("button", "Police dyslexie").should("exist");
    cy.get('img[alt="De grands arbres élancés aux feuilles dorées se dressent au-dessus d’un sol couvert de feuilles mortes. Des rochers couverts de mousse et des branches tombées sont dispersés entre les troncs."]').should("exist");
    cy.contains("h3", "Pleins feux sur les espèces").should("exist");
    cy.contains("About Us").should("not.exist");
  });
});
