/**
 * @file tapiwa-tree-nearby-ai.cy.jsx
 * @description AI-generated component tests for TreeNearbyPrompt edge cases and accessibility.
 * Author: Tapiwa Tokonyai 
 */

import React from "react";
import { mount } from "cypress/react";
import { MemoryRouter } from "react-router-dom";
import TreeNearbyPrompt from "../../src/components/TreeNearbyPrompt.jsx";
import { LanguageProvider, useLanguage } from "../../src/context/LanguageContext.jsx";

const MOCK_TREE = { id: "yellow-birch-1", species: "yellow-birch" };

function LanguageToggle() {
  const { setLanguage } = useLanguage();
  return <button data-cy="switch-fr" onClick={() => setLanguage("fr")}>FR</button>;
}

describe("TreeNearbyPrompt — AI-Generated Component Tests (Tapiwa)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("ensures all interactive controls meet the 44px minimum touch target height", () => {
    mount(
      <MemoryRouter>
        <LanguageProvider>
          <TreeNearbyPrompt tree={MOCK_TREE} onDismiss={() => {}} />
        </LanguageProvider>
      </MemoryRouter>
    );

    cy.get("[data-cy=tree-nearby-scan]").invoke("outerHeight").should("be.gte", 44);
    cy.get("[data-cy=tree-nearby-meet]").invoke("outerHeight").should("be.gte", 44);
    cy.get("[data-cy=tree-nearby-dismiss]").invoke("outerHeight").should("be.gte", 44);
  });

  it("never exposes raw coordinates or meter distances in the prompt text", () => {
    mount(
      <MemoryRouter>
        <LanguageProvider>
          <TreeNearbyPrompt tree={MOCK_TREE} onDismiss={() => {}} />
        </LanguageProvider>
      </MemoryRouter>
    );

    cy.get("[data-cy=tree-nearby-prompt]")
      .should("not.contain.text", "44.6")
      .and("not.contain.text", "-63.9")
      .and("not.contain.text", " m)");
  });

  it("updates button labels when language switches to French", () => {
    mount(
      <MemoryRouter>
        <LanguageProvider>
          <LanguageToggle />
          <TreeNearbyPrompt tree={MOCK_TREE} onDismiss={() => {}} />
        </LanguageProvider>
      </MemoryRouter>
    );

    cy.get("[data-cy=tree-nearby-dismiss]").invoke("text").then((enText) => {
      cy.get("[data-cy=switch-fr]").click();
      cy.get("[data-cy=tree-nearby-dismiss]").invoke("text").should("not.eq", enText);
    });
  });
});