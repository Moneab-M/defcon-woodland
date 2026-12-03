describe("Gallery Page (E2E)", () => {
  it("loads successfully", () => {
    cy.visit("/gallery");
    cy.contains("Gallery").should("exist");
  });

  it("loads at least one gallery image", () => {
    cy.visit("/gallery");
    cy.get("img").should("exist");
  });
});
