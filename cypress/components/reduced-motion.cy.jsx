/**
 * @file reduced-motion.cy.jsx
 * @description Component tests: the Home slideshow has a pause/play button and
 * starts paused when the visitor prefers reduced motion; the global CSS rule exists.
 *
 * Author: Moneab Milad (DEFCON)
 * Jira: SCRUM-68 | SRS: WCAG 2.2.2, 2.3.3
 *
 * COTS (Commercial Off-The-Shelf Software):
 * - Cypress component testing: https://docs.cypress.io/app/core-concepts/testing-types
 */

import React from "react";
import { mount } from "cypress/react";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";
import Home from "../../src/pages/Home.jsx";
import AccessibilityButton from "../../src/Components/AccessibilityButton.jsx";
import LivingForestTwin from "../../src/Components/LivingForestTwin.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";

// Purpose: index of the slide that is currently visible (opacity-100).
function activeSlide(win) {
  const imgs = Array.from(win.document.querySelectorAll('[data-cy="hero-slideshow"] img'));
  return imgs.findIndex((img) => img.classList.contains("opacity-100"));
}

// Purpose: stub matchMedia so the reduced-motion query answers `reduce`.
function stubMatchMedia(win, reduce) {
  cy.stub(win, "matchMedia").callsFake((q) => ({
    matches: /prefers-reduced-motion/.test(q) ? reduce : false,
    media: q,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
  }));
}

function mountPage() {
  mount(
    <LanguageProvider>
      <PrerecordedAudioProvider>
        <Home />
        <AccessibilityButton />
      </PrerecordedAudioProvider>
    </LanguageProvider>
  );
}

function toggleSettings() {
  cy.get('[data-cy="settings-button"]').click();
}

describe("Reduced motion and slideshow pause control", () => {
  beforeEach(() => {
    window.localStorage.removeItem("wc_selected_language");
    window.localStorage.removeItem("wc_slideshow_preference");
    window.speechSynthesis.getVoices = () => [];
  });

  it("advances by itself, pauses on request and plays again", () => {
    cy.clock();
    cy.window().then((win) => stubMatchMedia(win, false));
    mountPage();
    cy.get('[data-cy="hero-slideshow"]').should("be.visible");
    cy.get('[data-cy="home-page"]')
      .find('[data-cy="slideshow-toggle"]')
      .should("not.exist");

    cy.window().should((win) => expect(activeSlide(win)).to.eq(0));
    cy.wait(100);
    cy.tick(6000);
    cy.window().should((win) => expect(activeSlide(win)).to.eq(1));
    toggleSettings();

    cy.get("[data-cy=slideshow-toggle]")
      .scrollIntoView()
      .should("be.visible")
      .and("contain", "Pause the pictures")
      .click();

    cy.get("[data-cy=slideshow-toggle]")
      .should("contain", "Play the pictures");

    cy.window().should((win) => {
      expect(win.localStorage.getItem("wc_slideshow_preference"))
        .to.eq("paused");
    });

    toggleSettings();

    cy.tick(20000);
    cy.window().should((win) => expect(activeSlide(win)).to.eq(1));

    toggleSettings();

    cy.get("[data-cy=slideshow-toggle]")
      .should("contain", "Play the pictures")
      .click();

    toggleSettings();
    cy.tick(6000);
    cy.window().should((win) => expect(activeSlide(win)).to.eq(2));
  });

  it("starts paused when the visitor prefers reduced motion, and can still play", () => {
    cy.clock();
    cy.window().then((win) => stubMatchMedia(win, true));
    mountPage();
    toggleSettings();
    cy.get("[data-cy=slideshow-toggle]").should("contain", "Play the pictures");
    toggleSettings();
    cy.tick(20000);
    cy.window().should((win) => expect(activeSlide(win)).to.eq(0));
    toggleSettings();
    cy.get("[data-cy=slideshow-toggle]").click();
    toggleSettings();
    cy.tick(6000);
    cy.window().should((win) => expect(activeSlide(win)).to.eq(1));
  });

  it("button is at least 44 px tall and labelled in French", () => {
    cy.window().then((win) => win.localStorage.setItem("wc_selected_language", "fr"));
    mountPage();
    toggleSettings();
    cy.get("[data-cy=slideshow-toggle]")
      .should("contain", "Mettre les images en pause")
      .invoke("outerHeight")
      .should("be.gte", 44);
  });

  it("restores a saved paused preference when Home mounts", () => {
    cy.clock();
    cy.window().then((win) => {
      stubMatchMedia(win, false);
      win.localStorage.setItem("wc_slideshow_preference", "paused");
    });

    mountPage();

    cy.tick(20000);
    cy.window().should((win) => expect(activeSlide(win)).to.eq(0));

    toggleSettings();
    cy.get("[data-cy=slideshow-toggle]")
      .should("contain", "Play the pictures");
  });

  it("the global stylesheet has the reduced-motion rule", () => {
    cy.readFile("src/index.css").then((css) => {
      expect(css).to.match(/@media \(prefers-reduced-motion: reduce\)\s*\{\s*\*,\s*\*::before,\s*\*::after/);
      expect(css).to.include("transition-duration: 0.001ms !important");
    });
  });

  it("draws the twin for a newly selected year without scheduling animation in reduced motion", () => {
    cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500, body: {} });
    cy.window().then((win) => {
      stubMatchMedia(win, true);
      cy.spy(win.CanvasRenderingContext2D.prototype, "fillRect").as("paint");
      cy.spy(win, "requestAnimationFrame").as("frames");
    });
    mount(<PrerecordedAudioProvider><LivingForestTwin sectionRecordings={{}} /></PrerecordedAudioProvider>);
    cy.get("@paint").should("have.been.called");
    cy.get("@paint").then((paint) => paint.resetHistory());
    cy.contains('[aria-label="Jump to a simulation year"] button', "2055").click();
    cy.get('[data-cy="simulation-year"]').should("have.value", "2055");
    cy.get("@paint").should("have.been.called");
    cy.get("@frames").should((frames) => {
      expect(frames.getCalls().some(({ args }) => args[0].name === "render")).to.equal(false);
    });
  });
});
