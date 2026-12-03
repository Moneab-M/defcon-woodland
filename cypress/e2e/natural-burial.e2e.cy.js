describe("Natural Burial Page (E2E)", () => {
  it("loads successfully", () => {
    cy.visit("/natural-burial");
    cy.contains("Natural Burial").should("exist");
  });

  it("shows burial-related content", () => {
    cy.visit("/natural-burial");
    cy.get("img").should("exist");
  });
});
