/**
 * @file tapiwa-proximity-e2e.cy.js
 * @description E2E validation for the Map -> Proximity Prompt -> Talking Tree page flow.
 * Author: Tapiwa Tokonyai 
 */

describe("Talking Trees Proximity E2E Flow (Tapiwa)", () => {
  it("detects a nearby Talking Tree on the Map page and navigates to its page", () => {
    cy.intercept("https://*.tile.openstreetmap.org/**", { statusCode: 204 });

    cy.visit("http://localhost:5173/map", {
      onBeforeLoad(win) {
        cy.stub(win.navigator.geolocation, "getCurrentPosition").callsFake((ok) =>
          ok({ coords: { latitude: 44.62464, longitude: -63.920329 } })
        );
      },
    });

    cy.contains("button", "Show where I am").click();
    cy.get("[data-cy=tree-nearby-prompt]")
      .should("be.visible")
      .and("contain.text", "Yellow birch");

    cy.get("[data-cy=tree-nearby-meet]").click();
    cy.url().should("include", "/trees/yellow-birch-1");
  });
});