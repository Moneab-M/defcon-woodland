/**
 * Production browser media playback, language transitions and failure feedback.
 * Final release regression updates: Sharwen Ahmed (DEFCON)
 * COTS: Cypress (https://docs.cypress.io/)
 */
const treeButton = () => cy.get('[data-cy="tree-audio-button"]');
const treeStatus = () => cy.get('[data-cy="tree-audio-status"]');

describe("Production prerecorded audio", () => {
  it("keeps the localized transcript available if a tree recording fails in either language", () => {
    for (const language of ["en", "fr"]) {
      cy.intercept("GET", `/audio/trees/yellow-birch-1_${language}.mp3`, { statusCode: 404 }).as(`missing-${language}`);
    }
    cy.visit("/trees/yellow-birch-1", {
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "en");
        cy.spy(win.HTMLMediaElement.prototype, "play").as("nativePlay");
        cy.spy(win.speechSynthesis, "speak").as("speak");
      },
    });
    for (const [language, label, notice] of [
      ["en", "Hear this tree: Yellow birch", "You can read its story below."],
      ["fr", "Écouter cet arbre: Bouleau jaune", "Tu peux lire son histoire"],
    ]) {
      cy.get(`[data-cy="language-option-${language}"]`).click();
      treeButton().should(($button) => {
        expect($button).not.to.have.attr("aria-disabled");
        expect($button).to.have.attr("aria-label", label);
      }).focus().should("have.focus");
      cy.press(Cypress.Keyboard.Keys.SPACE);
      cy.wait(`@missing-${language}`).its("response.statusCode").should("equal", 404);
      treeStatus().should("have.attr", "role", "status").and("contain.text", notice);
      treeButton().should("have.focus").and("have.attr", "aria-pressed", "false");
      cy.get('[data-cy="tree-transcript"] summary').click();
      const greeting = cy.get('[data-cy="tree-transcript-line"]').first().should("be.visible");
      if (language === "en") {
        greeting.invoke("text").as("englishGreeting", { type: "static" });
        cy.get('[data-cy="tree-transcript"] summary').click();
      } else {
        cy.get("@englishGreeting").then((english) => {
          cy.get('[data-cy="tree-transcript-line"]').first().should("not.have.text", english);
        });
      }
    }
    cy.get("@nativePlay").should((spy) => {
      expect(spy).to.have.been.calledTwice;
      for (const { thisValue: media } of spy.getCalls()) {
        expect(media.paused).to.equal(true);
        expect(media.currentTime).to.equal(0);
      }
    });
    cy.get("@speak").should("not.have.been.called");
  });

  it("plays production section MP3s natively in English and French and releases the previous language", () => {
    cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 503 });
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "en");
        cy.spy(win.HTMLMediaElement.prototype, "play").as("nativePlay");
        cy.spy(win.speechSynthesis, "speak").as("speak");
      },
    });
    const hero = () => cy.get('[data-cy="section-audio-home-hero"]');
    const mission = () => cy.get('[data-cy="section-audio-home-what-we-do"]');
    hero().click().should("have.attr", "data-narration-state", "playing");
    verifyPlayback(0, "/audio/sections/home_hero_en.mp3");
    mission().click({ scrollBehavior: "center" }).should("have.attr", "data-narration-state", "playing");
    verifyPlayback(1, "/audio/sections/home_what-we-do_en.mp3");
    verifyReleased(0);
    cy.get('[data-cy="language-option-fr"]').click();
    mission().should("have.attr", "aria-pressed", "false");
    verifyReleased(1);
    hero().click().should("have.attr", "data-narration-state", "playing");
    verifyPlayback(2, "/audio/sections/home_hero_fr.mp3");
    hero().click().should("have.attr", "data-narration-state", "ready");
    verifyReleased(2);
    cy.get("@speak").should("not.have.been.called");
  });

  it("plays the French story and a topic through one native player", () => {
    cy.viewport(390, 844);
    cy.visit("/trees/yellow-birch-1", {
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "fr");
        cy.spy(win.HTMLMediaElement.prototype, "play").as("nativePlay");
        cy.spy(win.speechSynthesis, "speak").as("speak");
      },
    });
    treeButton().click();
    verifyPlayback(0, "/audio/trees/yellow-birch-1_fr.mp3");
    cy.get('[data-cy="tree-topic-habitat"]').click();
    verifyPlayback(1, "/audio/trees/yellow-birch-1_habitat_fr.mp3");
    verifyReleased(0);
    cy.get('[data-cy="tree-topic-pause"]').click();
    cy.get("@nativePlay").should((spy) => expect(spy.secondCall.thisValue.paused).to.be.true);
    cy.get('[data-cy="tree-topic-pause"]').click();
    verifyPlayback(2, "/audio/trees/yellow-birch-1_habitat_fr.mp3");
    cy.get("@speak").should("not.have.been.called");
  });
  it("shows saved Mi'kmaq drafts and releases English narration without playing a fallback", () => {
    cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 503 });
    cy.intercept("GET", "**/cms-api/v2/images/**", { body: { items: [] } });
    cy.on("window:before:load", (win) => {
      cy.spy(win.HTMLMediaElement.prototype, "play").as("nativePlay");
      cy.spy(win.speechSynthesis, "speak").as("speak");
    });
    cy.visit("/");
    const hero = () => cy.get("[data-cy=section-audio-home-hero]");
    const notice = () => cy.get("[data-cy=language-notice]");
    hero().click().should("have.attr", "data-narration-state", "playing");
    verifyPlayback(0, "/audio/sections/home_hero_en.mp3");
    cy.get("[data-cy=language-option-mic]").click().should("have.attr", "aria-pressed", "true");
    verifyReleased(0);
    notice().should("be.visible").and("contain.text", "unverified drafts");
    cy.get("[data-cy=home-welcome]").should("contain.text", "Pjila'si wla");
    hero().should("have.attr", "aria-disabled", "true").click({ scrollBehavior: "center" });
    cy.get("@nativePlay").should("have.been.calledOnce");
    cy.get("@speak").should("not.have.been.called");

    cy.visit("/about");
    cy.get("[data-cy=language-option-mic]").should("have.attr", "aria-pressed", "true");
    notice().should("be.visible");
    cy.get("[data-cy=image-audio-button-about]").should("have.attr", "aria-disabled", "true").click();
    cy.get("[data-cy=image-audio-unavailable-about]").should("be.visible");
    cy.get("@nativePlay").should("not.have.been.called");
    cy.get("@speak").should("not.have.been.called");

    cy.visit("/trees/yellow-birch-1");
    notice().should("be.visible");
    treeButton().should("have.attr", "aria-disabled", "true").click();
    treeStatus().should("not.be.empty");
    cy.get("@nativePlay").should("not.have.been.called");
    cy.get("@speak").should("not.have.been.called");
  });

});

function verifyPlayback(index, path) {
  cy.get("@nativePlay", { timeout: 12000 }).should((spy) => {
    const attempt = spy.getCall(index);
    expect(attempt, path).to.exist;
    const media = attempt.thisValue;
    expect(new URL(media.currentSrc).pathname).to.equal(path);
    expect(media.error).to.equal(null);
    expect(media.duration).to.be.greaterThan(0);
    expect(media.currentTime).to.be.greaterThan(0.15);
    expect(media.paused).to.equal(false);
  });
}

function verifyReleased(index) {
  cy.get("@nativePlay").should((spy) => {
    const media = spy.getCall(index).thisValue;
    expect(media.paused).to.equal(true);
    expect(media.getAttribute("src")).to.equal(null);
  });
}
