describe("Home Page (E2E)", () => {
  it("loads successfully", () => {
    cy.visit("/");
    cy.contains("Welcome to the Woodland Conservation Site").should("exist");
  });

  it("shows the main navigation", () => {
    cy.visit("/");
    cy.contains("About").should("exist");
    cy.contains("Map").should("exist");
  });
});
