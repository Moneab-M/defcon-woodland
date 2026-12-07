/*
 * Author: Sharwen Ahmed
 * AI tool: ChatGPT
 *
 * Prompt:
 * Generate a Cypress component test for AccessibilityTab
 * that verifies text size, contrast and line spacing
 * settings are applied to the document, saved in
 * localStorage and restored after remounting.
 *
 * AI quality evaluation:
 * The generated test passed all five cases on its first run.
 * It correctly verified document classes, localStorage
 * persistence and restoration after remounting.
 * Its limitation is that it verifies applied settings rather
 * than independently measuring visual contrast or font size.
 */

import { mount } from "cypress/react";
import AccessibilityTab from "../../src/Components/AccessibilityTab";
import { LanguageProvider } from "../../src/context/LanguageContext";

function mountPanel() {
  mount(
    <LanguageProvider>
      <AccessibilityTab />
    </LanguageProvider>
  );
}

const textSize = 'select[id$="-text-size"]';
const contrast = 'select[id$="-contrast"]';
const spacing = 'select[id$="-line-spacing"]';

describe("AccessibilityTab AI component test", () => {
  beforeEach(() => {
    cy.window().then((win) => {
      ["textSize", "contrast", "lineSpace", "theme",
       "wc_selected_language"].forEach((key) => {
        win.localStorage.removeItem(key);
      });
    });
  });

  it("shows the default accessibility settings", () => {
    mountPanel();

    cy.get(textSize).should("have.value", "medium");
    cy.get(contrast).should("have.value", "default");
    cy.get(spacing).should("have.value", "default");
  });

  it("applies and saves the selected text size", () => {
    mountPanel();

    cy.get(textSize).select("large");

    cy.get("html")
      .should("have.class", "text-large")
      .and("not.have.class", "text-medium");

    cy.window().should((win) => {
      expect(win.localStorage.getItem("textSize"))
        .to.equal("large");
    });
  });

  it("applies and saves the selected contrast", () => {
    mountPanel();

    cy.get(contrast).select("dark");

    cy.get("html")
      .should("have.class", "contrast-dark")
      .and("have.class", "dark");

    cy.window().should((win) => {
      expect(win.localStorage.getItem("contrast"))
        .to.equal("dark");
    });
  });

  it("applies and saves the selected line spacing", () => {
    mountPanel();

    cy.get(spacing).select("2");

    cy.get("html")
      .should("have.class", "linespace-2")
      .and("not.have.class", "linespace-default");

    cy.window().should((win) => {
      expect(win.localStorage.getItem("lineSpace"))
        .to.equal("2");
    });
  });

  it("restores all preferences after remounting", () => {
    mountPanel();

    cy.get(textSize).select("large");
    cy.get(contrast).select("dark");
    cy.get(spacing).select("3");

    mount(<div>Accessibility panel unmounted</div>);

    cy.document().then((doc) => {
      doc.documentElement.classList.remove(
        "text-large",
        "contrast-dark",
        "dark",
        "linespace-3"
      );
    });

    mountPanel();

    cy.get(textSize).should("have.value", "large");
    cy.get(contrast).should("have.value", "dark");
    cy.get(spacing).should("have.value", "3");

    cy.get("html")
      .should("have.class", "text-large")
      .and("have.class", "contrast-dark")
      .and("have.class", "dark")
      .and("have.class", "linespace-3");
  });

  afterEach(() => {
    cy.window().then((win) => {
      ["textSize", "contrast", "lineSpace", "theme",
       "wc_selected_language"].forEach((key) => {
        win.localStorage.removeItem(key);
      });

      const html = win.document.documentElement;

      Array.from(html.classList).forEach((name) => {
        if (
          /^(text-|contrast-|linespace-)/.test(name) ||
          name === "dark"
        ) {
          html.classList.remove(name);
        }
      });
    });
  });
});
