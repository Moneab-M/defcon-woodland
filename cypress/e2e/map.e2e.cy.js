describe("Map Page (E2E)", () => {
  it("loads successfully", () => {
    cy.visit("/map");
    cy.contains("YOU ARE HERE").should("exist");
  });

  it("renders at least one marker or map element", () => {
    cy.visit("/map");
    cy.get(".leaflet-container").should("exist");
  });
});
