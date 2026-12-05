/**
 * @file dialogs-keyboard.cy.jsx
 * @description Component tests: the Home and Natural Burial pop-ups are real
 * dialogs that open and close from the keyboard, and card images are buttons.
 *
 * Author: Moneab Milad (DEFCON)
 * Jira: SCRUM-67 | SRS: WCAG 2.1.1, 2.4.3, 4.1.2, 1.1.1
 *
 * COTS (Commercial Off-The-Shelf Software):
 * - Cypress component testing: https://docs.cypress.io/app/core-concepts/testing-types
 */

import React from "react";
import { mount } from "cypress/react";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";
import About from "../../src/pages/About.jsx";
import Ecosystem from "../../src/pages/Ecosystem.jsx";
import Home from "../../src/pages/Home.jsx";
import NaturalBurial from "../../src/pages/NaturalBurial.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";

describe("Pop-up dialogs and keyboard cards", () => {
  beforeEach(() => {
    window.localStorage.removeItem("wc_selected_language");
    window.speechSynthesis.getVoices = () => [];
  });

  it("Home: Featured Species dialog opens and closes from the keyboard", () => {
    mount(<LanguageProvider><PrerecordedAudioProvider><Home /></PrerecordedAudioProvider></LanguageProvider>);
    cy.get("[data-cy=detail-open-featured-yellow-birch]").as("opener")
      .scrollIntoView().focus().should("have.focus");
    cy.press(Cypress.Keyboard.Keys.SPACE);
    cy.get("[data-cy=featured-dialog]")
      .should("match", "dialog:modal")
      .and("have.attr", "aria-modal", "true");
    cy.focused().should("match", "h2").and("have.text", "Yellow Birch");
    cy.press(Cypress.Keyboard.Keys.ESC);
    cy.get("[data-cy=featured-dialog]").should("not.exist");
    cy.get("@opener").should("have.focus");
  });

  it("Natural Burial: card button opens the dialog, Close returns focus", () => {
    mount(<LanguageProvider><PrerecordedAudioProvider><NaturalBurial /></PrerecordedAudioProvider></LanguageProvider>);
    cy.get("[data-cy=card-image-button]").should("have.length", 3);
    cy.get("[data-cy=card-image-button]").first()
      .should("have.attr", "aria-label", "More about Types of Burial")
      .as("opener").click({ scrollBehavior: "center" });
    cy.get("[data-cy=burial-dialog]")
      .should("match", "dialog:modal")
      .and("have.attr", "aria-modal", "true");
    cy.focused().should("match", "h2").and("have.text", "Types of Natural Burial");
    cy.contains("[data-cy=burial-dialog] button", "Close").click();
    cy.get("[data-cy=burial-dialog]").should("not.exist");
    cy.get("@opener").should("have.focus");
  });

  it("Natural Burial: Escape closes the dialog and every card image has alt text", () => {
    mount(<LanguageProvider><PrerecordedAudioProvider><NaturalBurial /></PrerecordedAudioProvider></LanguageProvider>);
    cy.get(".card-image").should("have.length", 3).each(($img) => {
      expect($img.attr("alt")).to.be.a("string").and.not.be.empty;
    });
    cy.get("[data-cy=card-image-button]").eq(1).click({ scrollBehavior: "center" });
    cy.get("[data-cy=burial-dialog]").should("exist");
    cy.press(Cypress.Keyboard.Keys.ESC);
    cy.get("[data-cy=burial-dialog]").should("not.exist");
  });

  [false, true].forEach((dark) => {
    it(`Natural Burial: image buttons keep no card button styling (${dark ? "dark" : "light"})`, () => {
      document.documentElement.classList.toggle("dark", dark);
      mount(<LanguageProvider><PrerecordedAudioProvider><NaturalBurial /></PrerecordedAudioProvider></LanguageProvider>);
      cy.get("[data-cy=card-image-button]").should("have.length", 3).each(($btn) => {
        const btn = $btn[0];
        const cs = btn.ownerDocument.defaultView.getComputedStyle(btn);
        expect(cs.backgroundColor).to.eq("rgba(0, 0, 0, 0)");
        expect(cs.padding).to.eq("0px");
        expect(cs.boxShadow).to.eq("none");
        const img = btn.querySelector("img");
        const imgWidth = img.getBoundingClientRect().width;
        expect(imgWidth).to.be.greaterThan(100);
        expect(Math.abs(btn.getBoundingClientRect().width - imgWidth)).to.be.at.most(1);
      }).then(() => {
        document.documentElement.classList.remove("dark");
      });
    });
  });
});

const pages = [
  {
    page: About,
    dialog: "about-species-dialog",
    cards: [
      ["spotlight-red-maple", "Red Maple", "early in the year", true],
      ["spotlight-chickadee", "Black-Capped Chickadee", "hiding places", true],
      ["spotlight-deer", "White-Tailed Deer", "fawn", true],
      ["spotlight-fern", "Bracken Fern", "spores", true],
    ],
  },
  {
    page: Ecosystem,
    dialog: "ecosystem-detail-dialog",
    cards: [
      ["heron", "Great Blue Heron", "pointed bill", true],
      ["deer", "White-Tailed Deer", "fawn", true],
      ["coyote", "Eastern Coyote", "carrion", true],
      ["flora", "Flora", "woodland plants", true],
      ["fauna", "Fauna", "tree cavities", true],
      ["fungi", "Fungi", "mycorrhizae", true],
    ],
  },
];

describe("Batch 1 detailed content", () => {
  for (const { page: Page, dialog, cards } of pages) {
    it(`opens the correct independent content for each ${dialog} card`, () => {
      cy.viewport(390, 700);
      mount(<LanguageProvider><PrerecordedAudioProvider><Page /></PrerecordedAudioProvider></LanguageProvider>);
      for (const [id, title, excerpt, hasPhoto] of cards) {
        const opener = `[data-cy=detail-open-${id}]`;
        cy.get(opener).should("have.attr", "aria-haspopup", "dialog").and(($button) => {
          const { height, width } = $button[0].getBoundingClientRect();
          expect(height).to.be.at.least(44);
          expect(width).to.be.at.least(44);
          expect($button.find("button, a, input")).to.have.length(0);
        });
        cy.get(opener).click({ scrollBehavior: "center" });
        cy.get(`[data-cy=${dialog}]`).should("match", "dialog:modal").within(() => {
          cy.get("h2").should("have.text", title);
          cy.contains("p", excerpt, { matchCase: false }).should("exist");
          cy.get('button[data-cy^="section-audio-"]').should("have.length", 1)
            .and("have.attr", "data-cy", id === "deer" ? "section-audio-about-spotlight-deer-detail" :
              `section-audio-${Page === About ? "about" : "ecosystem"}-${id}-detail`);
          if (hasPhoto) {
            cy.get("img").should(($image) => {
              expect($image.attr("alt")).not.to.be.empty;
              if (id === "spotlight-red-maple") {
                // The full-site native spec verifies loading from the production-style public root.
                expect($image.attr("src")).to.equal("/red-maple.jpg");
              } else {
                expect($image[0].naturalWidth).to.be.greaterThan(0);
              }
            });
          } else {
            cy.get("img").should("not.exist");
            cy.contains("Photo unavailable.").should("be.visible");
          }
          cy.contains("button", "Close").click();
        });
        cy.get(opener).should("have.focus");
      }
    });
  }

  for (const [width, dark] of [[320, true], [1280, false]]) {
    it(`traps keyboard focus and stays within the viewport at ${width}px`, () => {
      cy.viewport(width, 700);
      cy.document().then((doc) => doc.documentElement.classList.toggle("dark", dark));
      mount(<LanguageProvider><PrerecordedAudioProvider><NaturalBurial /></PrerecordedAudioProvider></LanguageProvider>);
      const opener = "[data-cy=card-image-button]";
      cy.get(opener).first().scrollIntoView().focus();
      cy.press(Cypress.Keyboard.Keys.SPACE);
      cy.get("[data-cy=burial-dialog]").should(($dialog) => {
        const box = $dialog[0].getBoundingClientRect();
        expect(box.left).to.be.greaterThan(0);
        expect(box.right).to.be.lessThan(width);
        expect(box.height).to.be.lessThan(700);
        expect($dialog.css("background-color")).to.equal(dark ? "rgb(21, 24, 22)" : "rgb(255, 255, 255)");
      });
      cy.focused().should("match", "[data-cy=burial-dialog] h2");
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.focused().should("have.text", "Close").and("have.css", "outline-width", "3px");
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.focused().should("have.attr", "data-cy", "section-audio-naturalburial-modal_types");
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.focused().should("have.text", "Close");
      cy.focused().trigger("keydown", { key: "Tab", shiftKey: true });
      cy.focused().should("have.attr", "data-cy", "section-audio-naturalburial-modal_types");
      cy.press(Cypress.Keyboard.Keys.ESC);
      cy.get("[data-cy=burial-dialog]").should("not.exist");
      cy.get(opener).first().should("have.focus");
      cy.document().then((doc) => doc.documentElement.classList.remove("dark"));
    });
  }
});
