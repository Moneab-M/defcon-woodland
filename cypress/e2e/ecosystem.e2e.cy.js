describe("Ecosystem Page (E2E)", () => {
  it("loads successfully", () => {
    cy.visit("/ecosystem");
    cy.contains("Ecosystem").should("exist");
  });

  it("shows at least one ecosystem section", () => {
    cy.visit("/ecosystem");
    cy.get("img").should("exist");
  });
});
