/**
 * SCRUM-20 — Section Audio (end-to-end)
 *
 * Branch / head under test: main at 2d5e593 (PR #43 merged Dec 7, 2026).
 * Run: npm run dev:frontend (http://localhost:5173), then
 *   npx cypress run --e2e --spec cypress/e2e/scrum-20-section-audio.e2e.cy.js
 *
 * Only the genuinely new cases from SCRUM-20-section-audio-execution-pack-2026-12-08.md.
 * Already covered elsewhere (do NOT re-test here): Home playback + shared
 * player + language release (prerecorded-audio.e2e.cy.js), bilingual
 * availability Home + About (home-about-section-audio.e2e.cy.js), per-page
 * narration counts (narration-buttons.e2e.cy.js), component level, ID 106.
 *
 * - S1: Ecosystem section plays and stops (EN + FR).
 * - S2: Natural Burial section plays in French, and a section button inside
 *   a burial-card dialog plays.
 * - S4: Mi'kmaq section buttons are unavailable on About.
 * - S3: Chronicle present passage (1995, On the land) plays.
 *
 * Unavailable strings are verbatim from src/i18n/en.js:62 and fr.js:72.
 * In Mi'kmaq the section-audio notice falls back to English (mic.js has no
 * sectionAudio key), so S4 asserts the English text the app actually renders.
 */

const EN_SECTION_UNAVAILABLE = "This section's audio recording is not ready yet.";
const FR_SECTION_UNAVAILABLE = "L'enregistrement audio de cette section n'est pas encore prêt.";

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

describe("SCRUM-20 — section audio (e2e)", () => {
  it("S1 — Ecosystem heron section plays and stops, in English and French", () => {
    visitWithSpies("/ecosystem");
    // The Ecosystem page renders 10 narration buttons; heron is one of them.
    cy.get('[data-cy^="section-audio-ecosystem-"]').should("have.length", 10);
    const heron = () => cy.get('[data-cy="section-audio-ecosystem-heron"]');
    heron()
      .scrollIntoView()
      .click({ scrollBehavior: "center" })
      .should("have.attr", "data-narration-state", "playing");
    verifyPlayback(0, "/audio/sections/ecosystem_heron_en.mp3");
    heron()
      .click({ scrollBehavior: "center" })
      .should("have.attr", "data-narration-state", "ready");
    verifyReleased(0);

    cy.get('[data-cy="language-option-fr"]').click().should("have.attr", "aria-pressed", "true");
    heron()
      .scrollIntoView()
      .click({ scrollBehavior: "center" })
      .should("have.attr", "data-narration-state", "playing");
    verifyPlayback(1, "/audio/sections/ecosystem_heron_fr.mp3");
    cy.get("@speak").should("not.have.been.called");
  });

  it("S2 — Natural Burial description plays in French, and a dialog section button plays", () => {
    visitWithSpies("/naturalburial", "fr");
    cy.get('[data-cy="language-option-fr"]').should("have.attr", "aria-pressed", "true");
    const description = () => cy.get('[data-cy="section-audio-naturalburial-description"]');
    description()
      .scrollIntoView()
      .click({ scrollBehavior: "center" })
      .should("have.attr", "data-narration-state", "playing");
    verifyPlayback(0, "/audio/sections/naturalburial_description_fr.mp3");

    // Open the first burial card dialog (Types of Burial) and play its
    // section button: modal_types.
    cy.get("[data-cy=card-image-button]").first().scrollIntoView().click({ scrollBehavior: "center" });
    const modalButton = () => cy.get('[data-cy="section-audio-naturalburial-modal_types"]');
    modalButton()
      .scrollIntoView()
      .click({ scrollBehavior: "center" })
      .should("have.attr", "data-narration-state", "playing");
    verifyPlayback(1, "/audio/sections/naturalburial_modal_types_fr.mp3");

    // Closing the dialog releases playback.
    cy.get('[data-cy="burial-dialog"]').contains("Fermer").click();
    cy.get('[data-cy="section-audio-naturalburial-modal_types"]').should("not.exist");
    verifyReleased(1);
    cy.get("@speak").should("not.have.been.called");
  });

  it("S3 — Chronicle: a present passage (1995, On the land) plays", () => {
    visitWithSpies("/");
    const spotlight = '[data-cy="year-chronicle-spotlight"]';
    const listenButton = () => cy.get('[data-cy="chronicle-listen-btn"]');
    // First year tab is the 1995 chapter.
    cy.get(`${spotlight} [role="tablist"]`).first().find('[role="tab"]').should("have.length", 6)
      .first().click({ scrollBehavior: "center" }).should("have.attr", "aria-selected", "true");
    cy.get(`${spotlight} button[aria-current="true"]`).should("have.attr", "aria-label", "1995");
    // Land passage tab.
    cy.contains(`${spotlight} [role="tab"]`, "On the land").click({ scrollBehavior: "center" })
      .should("have.attr", "aria-selected", "true");
    listenButton()
      .should("have.attr", "data-section-audio-id", "section:chronicle:chapter-1995-land")
      .scrollIntoView()
      .click({ scrollBehavior: "center" })
      .should("have.attr", "data-narration-state", "playing");
    verifyPlayback(0, "/audio/sections/chronicle_chapter-1995-land_en.mp3");
    listenButton()
      .click({ scrollBehavior: "center" })
      .should("have.attr", "data-narration-state", "ready");
    verifyReleased(0);
    cy.get("@speak").should("not.have.been.called");
  });

  it("S4 — in Mi'kmaq the About section buttons are unavailable and play nothing", () => {
    visitWithSpies("/about", "mic");
    cy.get('[data-cy="language-option-mic"]').should("have.attr", "aria-pressed", "true");
    const aboutButton = () => cy.get('[data-cy="section-audio-about-about"]');
    aboutButton()
      .scrollIntoView()
      .should("have.attr", "aria-disabled", "true")
      .click({ scrollBehavior: "center" });
    // The unavailable notice is the section-audio <p role="status"> linked
    // from the button by aria-describedby; in Mi'kmaq its text falls back
    // to English.
    aboutButton().invoke("attr", "aria-describedby").then((noticeId) => {
      cy.get(`[id="${noticeId}"]`)
        .should("be.visible")
        .and("have.attr", "role", "status")
        .and("contain.text", EN_SECTION_UNAVAILABLE);
    });
    cy.get("@nativePlay").should("not.have.been.called");
    cy.get("@speak").should("not.have.been.called");
  });
});
