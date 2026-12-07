/**
 * @file tapiwa-tree-nearby-manual.cy.jsx
 * @description Manually written component tests for TreeNearbyPrompt.
 * Author: Tapiwa Tokonyai 
 */

import React from "react";
import { mount } from "cypress/react";
import { MemoryRouter } from "react-router-dom";
import TreeNearbyPrompt from "../../src/components/TreeNearbyPrompt.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";

const MOCK_TREE = { id: "yellow-birch-1", species: "yellow-birch" };

function mountPrompt(tree = MOCK_TREE, onDismiss = cy.stub().as("onDismiss")) {
  mount(
    <MemoryRouter>
      <LanguageProvider>
        <TreeNearbyPrompt tree={tree} onDismiss={onDismiss} />
      </LanguageProvider>
    </MemoryRouter>
  );
}

describe("TreeNearbyPrompt — Manual Component Tests (Tapiwa)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders nothing when no tree prop is provided", () => {
    mountPrompt(null);
    cy.get("[data-cy=tree-nearby-prompt]").should("not.exist");
  });

  it("renders with polite live-region accessibility and correct navigation links", () => {
    mountPrompt();
    cy.get("[data-cy=tree-nearby-prompt]")
      .should("be.visible")
      .and("have.attr", "role", "status")
      .and("have.attr", "aria-live", "polite");

    cy.get("[data-cy=tree-nearby-scan]").should("have.attr", "href", "/trees#scan");
    cy.get("[data-cy=tree-nearby-meet]").should("have.attr", "href", "/trees/yellow-birch-1");
  });

  it("invokes onDismiss when the dismiss button is clicked", () => {
    const onDismiss = cy.stub().as("onDismiss");
    mountPrompt(MOCK_TREE, onDismiss);
    cy.get("[data-cy=tree-nearby-dismiss]").click();
    cy.get("@onDismiss").should("have.been.calledOnce");
  });
});