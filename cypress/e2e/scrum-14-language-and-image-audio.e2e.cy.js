/**
 * SCRUM-14 — Language Selector + Image Audio Button (end-to-end)
 *
 * Branch / head under test: main at 2d5e593 (PR #43 merged Dec 7, 2026).
 * Run: npm run dev:frontend (http://localhost:5173), then
 *   npx cypress run --e2e --spec cypress/e2e/scrum-14-language-and-image-audio.e2e.cy.js
 *
 * Covers the SCRUM-14 acceptance cases L1-L7 from
 * SCRUM-14-test-plan-2026-11-27.md, as corrected for the #43 line in
 * SCRUM-14-L6-correction-for-PR43-2026-12-07.md:
 * - L1-L4: language switching and persistence (pages, reload, Mi'kmaq, back).
 * - L5: exactly one image-audio button per described image on About.
 * - L6 (#43 variant): the About recordings are REAL mp3s on this line, so
 *   clicking play must PLAY (no unavailable notice), EN and FR; the notice
 *   case moves to Mi'kmaq (L6-mic), where there is still no recording.
 * - L7: the unavailable notice is per-image, not global (Mi'kmaq).
 */

const EN_HEADLINE = "Nurturing nature today, sustaining life tomorrow.";
const FR_HEADLINE = "Prendre soin de la nature aujourd’hui, préserver la vie demain.";
const EN_NOTICE = "This picture's audio description is not ready yet.";
const FR_NOTICE = "La description audio de cette image n'est pas encore prête.";

function visitWithSpies(path, language = "en") {
  cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 503 });
  cy.visit(path, {
    onBeforeLoad(win) {
      win.localStorage.setItem("wc_selected_language", language);
      cy.spy(win.HTMLMediaElement.prototype, "play").as("nativePlay");
      cy.spy(win.speechSynthesis, "speak").as("speak");
    },
  });
  cy.get('[data-cy="language-selector"]', { timeout: 15000 }).should("be.visible");
}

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

describe("SCRUM-14 — language selector and image audio (e2e)", () => {
  it("L1 — switching to French changes the page text", () => {
    visitWithSpies("/");
    cy.contains(EN_HEADLINE).should("be.visible");
    cy.get('[data-cy="language-option-fr"]').click().should("have.attr", "aria-pressed", "true");
    cy.get('[data-cy="language-option-en"]').should("have.attr", "aria-pressed", "false");
    cy.get("html").should("have.attr", "lang", "fr");
    cy.contains(FR_HEADLINE).should("be.visible");
    cy.contains(EN_HEADLINE).should("not.exist");
    cy.get("@speak").should("not.have.been.called");
  });

  it("L2 — the selected language persists across pages", () => {
    cy.viewport(1440, 900);
    visitWithSpies("/");
    cy.get('[data-cy="language-option-fr"]').click().should("have.attr", "aria-pressed", "true");
    cy.get('header a[href="/about"]').first().click();
    cy.url().should("include", "/about");
    cy.get('[data-cy="language-option-fr"]').should("have.attr", "aria-pressed", "true");
    cy.get("html").should("have.attr", "lang", "fr");
    cy.contains("À propos de nous").should("be.visible");
    cy.contains("About Us").should("not.exist");
  });

  it("L3 — the selected language persists across a reload, including Mi'kmaq", () => {
    visitWithSpies("/");
    cy.get('[data-cy="language-option-fr"]').click().should("have.attr", "aria-pressed", "true");
    cy.reload();
    cy.get('[data-cy="language-option-fr"]', { timeout: 15000 }).should("have.attr", "aria-pressed", "true");
    cy.get("html").should("have.attr", "lang", "fr");
    cy.contains(FR_HEADLINE).should("be.visible");
    cy.get('[data-cy="language-option-mic"]').click().should("have.attr", "aria-pressed", "true");
    cy.reload();
    cy.get('[data-cy="language-option-mic"]', { timeout: 15000 }).should("have.attr", "aria-pressed", "true");
    cy.get("html").should("have.attr", "lang", "mic");
    cy.window().its("localStorage").invoke("getItem", "wc_selected_language").should("eq", "mic");
    cy.get('[data-cy="language-notice"]').should("be.visible").and("contain.text", "unverified drafts");
  });

  it("L4 — switching back restores English", () => {
    visitWithSpies("/");
    cy.get('[data-cy="language-option-fr"]').click().should("have.attr", "aria-pressed", "true");
    cy.get('[data-cy="language-option-en"]').click().should("have.attr", "aria-pressed", "true");
    cy.get('[data-cy="language-option-fr"]').should("have.attr", "aria-pressed", "false");
    cy.get("html").should("have.attr", "lang", "en");
    cy.window().its("localStorage").invoke("getItem", "wc_selected_language").should("eq", "en");
    cy.contains(EN_HEADLINE).should("be.visible");
    cy.contains(FR_HEADLINE).should("not.exist");
  });

  it("L5 — exactly one image-audio button per described image on About", () => {
    visitWithSpies("/about");
    cy.get('[data-cy^="image-audio-button-"]').should("have.length", 3);
    for (const imageId of ["about", "mission", "vision"]) {
      cy.get(`[data-cy="image-audio-button-${imageId}"]`).should("have.length", 1);
    }
  });

  it("L6 — About image descriptions play in English (real mp3s, #43 line)", () => {
    visitWithSpies("/about");
    const cases = [
      ["about", "/audio/images/about_en.mp3"],
      ["mission", "/audio/images/mission_en.mp3"],
      ["vision", "/audio/images/vision_en.mp3"],
    ];
    cases.forEach(([imageId, path], index) => {
      cy.get(`[data-cy="image-audio-button-${imageId}"]`)
        .scrollIntoView()
        .click({ scrollBehavior: "center" })
        .should("have.attr", "aria-pressed", "true")
        .and("have.attr", "data-narration-state", "playing");
      cy.get(`[data-cy="image-audio-unavailable-${imageId}"]`).should("not.exist");
      verifyPlayback(index, path);
      // Second click stops it again.
      cy.get(`[data-cy="image-audio-button-${imageId}"]`)
        .click({ scrollBehavior: "center" })
        .should("have.attr", "aria-pressed", "false")
        .and("have.attr", "data-narration-state", "ready");
      verifyReleased(index);
    });
    cy.get("@speak").should("not.have.been.called");
  });

  it("L6-fr — About image description plays in French, with no unavailable notice", () => {
    visitWithSpies("/about", "fr");
    cy.get('[data-cy="language-option-fr"]').should("have.attr", "aria-pressed", "true");
    cy.get('[data-cy="image-audio-button-about"]')
      .scrollIntoView()
      .click({ scrollBehavior: "center" })
      .should("have.attr", "aria-pressed", "true")
      .and("have.attr", "data-narration-state", "playing");
    cy.get('[data-cy="image-audio-unavailable-about"]').should("not.exist");
    verifyPlayback(0, "/audio/images/about_fr.mp3");
    cy.get("@speak").should("not.have.been.called");
  });

  it("L6-mic — in Mi'kmaq the About image shows the unavailable notice and plays nothing", () => {
    visitWithSpies("/about", "mic");
    cy.get('[data-cy="language-option-mic"]').should("have.attr", "aria-pressed", "true");
    cy.get('[data-cy="image-audio-button-about"]')
      .should("have.attr", "aria-disabled", "true")
      .scrollIntoView()
      .click({ scrollBehavior: "center" });
    cy.get('[data-cy="image-audio-unavailable-about"]')
      .should("be.visible")
      .and("have.attr", "role", "status")
      .and("contain.text", EN_NOTICE);
    cy.get("@nativePlay").should("not.have.been.called");
    cy.get("@speak").should("not.have.been.called");
  });

  it("L7 — the unavailable notice is per-image, not global (Mi'kmaq)", () => {
    visitWithSpies("/about", "mic");
    cy.get('[data-cy="image-audio-button-about"]')
      .scrollIntoView()
      .click({ scrollBehavior: "center" });
    cy.get('[data-cy="image-audio-unavailable-about"]').should("be.visible");
    cy.get('[data-cy="image-audio-unavailable-mission"]').should("not.exist");
    cy.get('[data-cy="image-audio-unavailable-vision"]').should("not.exist");
  });
});
