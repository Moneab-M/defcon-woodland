/**
 * @file tapiwa-proximity-integration.cy.jsx
 * @description Integration tests for MapView + Geolocation + LanguageProvider + TreeNearbyPrompt.
 * MapView renders ImmersiveTrail, which calls usePrerecordedAudio, so the mount is
 * wrapped in PrerecordedAudioProvider as well.
 * Author: Tapiwa Tokonyai 
 */

import React from "react";
import { mount } from "cypress/react";
import { MemoryRouter } from "react-router-dom";
import MapView from "../../src/pages/MapView.jsx";
import { LanguageProvider, useLanguage } from "../../src/context/LanguageContext.jsx";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";

function FrenchButton() {
  const { setLanguage } = useLanguage();
  return <button data-cy="to-fr" onClick={() => setLanguage("fr")}>fr</button>;
}

function mountMapWithPosition(lat, lng) {
  cy.intercept("https://*.tile.openstreetmap.org/**", { statusCode: 204 });
  mount(
    <MemoryRouter>
      <LanguageProvider>
        <PrerecordedAudioProvider>
          <FrenchButton />
          <MapView />
        </PrerecordedAudioProvider>
      </LanguageProvider>
    </MemoryRouter>
  ).then(() => {
    cy.window().then((win) => {
      const position = { coords: { latitude: lat, longitude: lng } };
      // MapView prefers watchPosition and only falls back to getCurrentPosition,
      // so both are stubbed here.
      cy.stub(win.navigator.geolocation, "watchPosition").callsFake((ok) => {
        ok(position);
        return 1;
      });
      cy.stub(win.navigator.geolocation, "getCurrentPosition").callsFake((ok) =>
        ok(position)
      );
    });
  });
}

describe("Talking Trees Proximity Integration (Tapiwa)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("triggers the nearby prompt inside 3m range and dismisses on click", () => {
    mountMapWithPosition(44.62464, -63.920329);
    cy.contains("button", "YOU ARE HERE").click();
    cy.get("[data-cy=tree-nearby-prompt]")
      .should("be.visible")
      .and("contain.text", "Yellow birch");
    cy.get("[data-cy=tree-nearby-dismiss]").click();
    cy.get("[data-cy=tree-nearby-prompt]").should("not.exist");
  });

  it("displays the localized French tree name when language changes", () => {
    mountMapWithPosition(44.62464, -63.920329);
    cy.get("[data-cy=to-fr]").click();
    cy.get("[data-cy=to-fr]").next("div").find("button").first().click();
    cy.get("[data-cy=tree-nearby-prompt]").should("contain.text", "Bouleau jaune");
  });

  it("does not trigger the prompt when outside the 3m proximity range", () => {
    mountMapWithPosition(44.63, -63.93);
    cy.contains("button", "YOU ARE HERE").click();
    cy.get("[data-cy=tree-nearby-prompt]").should("not.exist");
  });
});