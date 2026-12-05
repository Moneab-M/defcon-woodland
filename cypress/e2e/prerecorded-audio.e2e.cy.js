describe("Rooted prerecorded audio availability (SRS ID106 evidence)", () => {
  it("offers the transcript when a Talking Tree recording is unavailable in either language", () => {
    cy.viewport(1440, 900);
    cy.visit("/trees/yellow-birch-1", {
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "en");
        cy.spy(win, "Audio").as("audio");
        cy.spy(win.speechSynthesis, "speak").as("speak");
      },
    });

    const audio = () => cy.get('[data-cy="tree-audio-button"]');
    const status = () => cy.get('[data-cy="tree-audio-status"]');
    audio().should("have.attr", "aria-disabled", "true").and("have.attr", "aria-label", "Hear this tree: Yellow birch")
      .focus().should("have.focus");
    cy.press(Cypress.Keyboard.Keys.SPACE);
    status().should("have.attr", "role", "status")
      .and("have.text", "This tree has not found its voice yet. You can read its story below.");
    audio().should("have.focus").and("have.attr", "aria-pressed", "false");
    cy.get('[data-cy="tree-transcript"] summary').click();
    cy.get('[data-cy="tree-transcript-line"]').first().should("be.visible")
      .invoke("text").as("englishGreeting", { type: "static" });

    cy.get('[data-cy="language-option-fr"]').click();
    audio().should("have.attr", "aria-disabled", "true").and("have.attr", "aria-label", "Écouter cet arbre: Bouleau jaune").click();
    status().should("have.text", "Cet arbre n'a pas encore trouvé sa voix. Tu peux lire son histoire plus bas.");
    audio().should("have.attr", "aria-pressed", "false");
    cy.get("@englishGreeting").then((greeting) => {
      cy.get('[data-cy="tree-transcript-line"]').first().should("be.visible").and("not.have.text", greeting);
    });
    cy.get("@audio").should("not.have.been.called");
    cy.get("@speak").should("not.have.been.called");
  });
});
