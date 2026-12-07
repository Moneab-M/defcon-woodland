describe("Batch 2A with native local audio", () => {
  it("uses the corrected published file for the held local Chronicle recording", () => {
    cy.viewport(390, 844);
    cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500, body: {} });
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "fr");
        cy.spy(win.HTMLMediaElement.prototype, "play").as("nativePlay");
        cy.spy(win.speechSynthesis, "speak").as("speak");
      },
    });
    const hero = "[data-cy=section-audio-home-hero]";
    const subsection = "[data-cy=chronicle-listen-btn]";
    cy.get(hero).click({ scrollBehavior: "center" });
    cy.get(hero, { timeout: 10000 }).should("have.attr", "data-narration-state", "playing");
    cy.get("@nativePlay", { timeout: 10000 }).should((spy) => {
      const media = spy.firstCall.thisValue;
      expect(media.currentTime).to.be.greaterThan(0.15);
      expect(media.currentSrc).to.include("/local-audio/sections/home_hero_fr.mp3");
    });
    cy.get(subsection).should("have.attr", "data-section-audio-id", "section:chronicle:chapter-2022-overview")
      .click({ scrollBehavior: "center" });
    cy.get(subsection).should("have.attr", "data-narration-state", "playing");
    cy.get(hero).should("have.attr", "aria-pressed", "false");
    cy.get("@nativePlay").should((spy) => {
      expect(spy).to.have.been.calledTwice;
      expect(spy.firstCall.thisValue.paused).to.equal(true);
      expect(spy.firstCall.thisValue.getAttribute("src")).to.equal(null);
      expect(spy.secondCall.thisValue.currentSrc).to.include("/audio/sections/chronicle_chapter-2022-overview_fr.mp3");
    });
    cy.contains('[data-cy="year-chronicle-spotlight"] [role="tab"]', "Dans la communauté").click();
    cy.get(subsection).click().should("have.attr", "data-narration-state", "playing");
    cy.get("@nativePlay", { timeout: 10000 }).should((spy) => {
      expect(spy).to.have.been.calledThrice;
      const media = spy.thirdCall.thisValue;
      expect(media.currentSrc).to.include("/local-audio/sections/chronicle_chapter-2022-people_fr.mp3");
      expect(media.currentTime).to.be.greaterThan(0.15);
    });
    cy.get('[data-cy="year-chronicle-spotlight"] button[aria-label="2027"]').click();
    cy.get(subsection).should("have.attr", "data-narration-state", "ready");
    cy.get("@nativePlay").then((spy) => expect(spy.thirdCall.thisValue.paused).to.equal(true));
    cy.get("@speak").should("not.have.been.called");
    cy.document().its("documentElement").should((html) => {
      expect(html.scrollWidth).to.be.at.most(html.clientWidth);
    });
  });
});
