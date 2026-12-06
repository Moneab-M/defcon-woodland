/*
 * Test owner: Sharwen Ahmed
 * AI tool: ChatGPT
 * Requirement: SRS ID 106
 *
 * Prompt:
 * Generate a Cypress end-to-end validation test that
 * intercepts the Home hero section recording with
 * an HTTP 404 response, verifies the accessible
 * unavailable-recording message, and confirms that
 * neither audio playback nor text-to-speech starts.
 *
 * Environment:
 * Run against the local-audio development server.
 *
 * AI quality evaluation:
 * The initial test failed because a chained Cypress
 * attribute assertion changed the assertion subject.
 * Separating the assertions corrected the test.
 * The revised test passed, verifying an actual HTTP 404,
 * the unavailable-recording message and no playback.
 * Validation was performed in local-audio development mode.
 * The test must be repeated on the final integration branch.
 */

describe("SRS ID 106 - Unavailable section recording", () => {
  it("handles an unavailable Home hero recording gracefully", () => {
    const attempts = [];
    const playingEvents = [];

    cy.viewport(1440, 900);

    cy.intercept(
      "GET",
      "**/local-audio/sections/home_hero_en.mp3",
      { statusCode: 404 }
    ).as("missingRecording");

    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          "wc_selected_language",
          "en"
        );

        cy.spy(win.speechSynthesis, "speak")
          .as("speech");

        const nativePlay =
          win.HTMLMediaElement.prototype.play;

        cy.stub(
          win.HTMLMediaElement.prototype,
          "play"
        ).callsFake(function () {
          attempts.push({
            element: this,
            src: this.src
          });

          this.addEventListener("playing", () => {
            playingEvents.push(this.src);
          });

          return nativePlay.call(this);
        });
      }
    });

    const hero =
      '[data-cy="section-audio-home-hero"]';

    cy.get(hero).should("be.visible");

    cy.get(hero).should(($button) => {
      expect($button).not.to.have.attr("aria-disabled");
      expect($button).to.have.attr("aria-pressed", "false");
    });

    cy.get(hero).click();

    cy.wait("@missingRecording")
      .its("response.statusCode")
      .should("equal", 404);

    cy.get(hero).parent().find('[role="status"]')
      .should("be.visible")
      .and(
        "have.text",
        "This section's audio recording is not ready yet."
      );

    cy.get(hero)
      .should("have.attr", "aria-pressed", "false")
      .and("have.attr", "data-narration-state", "unavailable");

    cy.then(() => {
      expect(attempts).to.have.length(1);

      expect(attempts[0].src).to.include(
        "/local-audio/sections/home_hero_en.mp3"
      );

      expect(attempts[0].element.paused)
        .to.equal(true);

      expect(attempts[0].element.currentTime)
        .to.equal(0);

      expect(playingEvents)
        .to.have.length(0);
    });

    cy.get("@speech")
      .should("not.have.been.called");
  });
});
