import { mount } from "cypress/react";
import { MemoryRouter } from "react-router-dom";

import SectionAudioButton from "../../src/Components/SectionAudioButton";

import {
  LanguageProvider,
  useLanguage,
} from "../../src/context/LanguageContext";

import {
  PrerecordedAudioProvider,
} from "../../src/context/PrerecordedAudioContext";

const recordings = {
  home: {
    hero: ["en", "fr"],
  },
};

function LanguageSwitch() {
  const { setLanguage } = useLanguage();

  return (
    <button onClick={() => setLanguage("fr")}>
      Français
    </button>
  );
}

describe("Section Audio Button - Manual Component Test", () => {
  it("identifies the button, plays and stops audio, handles unavailable recordings and language changes", () => {

    const audio = {
      currentTime: 0,
      paused: true,

      play() {
        this.paused = false;
        return Promise.resolve();
      },

      pause() {
        this.paused = true;
      },

      removeAttribute() {},
      load() {},
    };

    cy.window().then((win) => {
      win.localStorage.removeItem("wc_selected_language");

      cy.spy(audio, "play").as("playAudio");
      cy.spy(audio, "pause").as("pauseAudio");

      cy.stub(win, "Audio").callsFake(() => audio);
    });

    mount(
      <MemoryRouter>
        <LanguageProvider>
          <PrerecordedAudioProvider>

            <SectionAudioButton
              pageId="home"
              sectionId="hero"
              sectionTitle="Welcome"
              recordings={recordings}
            />

            <SectionAudioButton
              pageId="home"
              sectionId="conservation"
              recordings={recordings}
            />

            <LanguageSwitch />

          </PrerecordedAudioProvider>
        </LanguageProvider>
      </MemoryRouter>
    );

    // 1. Correct button identification
    const heroButton = '[data-cy="section-audio-home-hero"]';

    cy.get(heroButton)
      .should("have.length", 1)
      .and("match", 'button[type="button"]')
      .and("have.attr", "aria-label", "Read aloud: Welcome");

    // 2. Initial inactive state
    cy.get(heroButton)
      .should("have.attr", "aria-pressed", "false");

    cy.get("@playAudio")
      .should("not.have.been.called");

    // 3. Play and stop behaviour
    cy.get(heroButton).click();

    cy.get(heroButton)
      .should("have.attr", "aria-pressed", "true")
      .and("have.attr", "aria-label", "Stop reading: Welcome");

    cy.get("@playAudio")
      .should("have.been.calledOnce");

    cy.get(heroButton).click();

    cy.get(heroButton)
      .should("have.attr", "aria-pressed", "false")
      .and("have.attr", "aria-label", "Read aloud: Welcome");

    cy.get("@pauseAudio")
      .should("have.been.called");

    // 4. Unavailable recording feedback
    cy.get('[data-cy="section-audio-home-conservation"]')
      .should("have.attr", "aria-disabled", "true")
      .and("have.attr", "aria-pressed", "false")
      .click();

    cy.get('[data-cy="section-audio-home-conservation"]')
      .parent()
      .find('[role="status"]')
      .should("be.visible")
      .and(
        "contain.text",
        "This section's audio recording is not ready yet."
      );

    cy.get("@playAudio")
      .should("have.been.calledOnce");

    // 5. Playback stops when the language changes
    cy.get(heroButton).click();

    cy.get(heroButton)
      .should("have.attr", "aria-pressed", "true");

    cy.then(() => {
      expect(audio.paused).to.equal(false);
    });

    cy.contains("button", "Français").click();

    cy.get(heroButton)
      .should("have.attr", "aria-pressed", "false")
      .and(
        "have.attr",
        "aria-label",
        "Écouter cette section: Welcome"
      );

    cy.then(() => {
      expect(audio.paused).to.equal(true);
    });
  });
});