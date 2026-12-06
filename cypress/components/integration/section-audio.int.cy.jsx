/*
 * Test owner: Sharwen Ahmed
 * AI tool: ChatGPT
 *
 * Prompt:
 * Generate a bottom-up integration test for
 * SectionAudioButton, PrerecordedAudioProvider and
 * sectionAudio.js. Verify language-specific recording
 * selection, exclusive playback and language cleanup.
 *
 * Revision:
 * The initial HTMLMediaElement stubbing approach
 * passed 1/4 tests. Replaced native media objects
 * with deterministic FakeAudio stubs to isolate
 * playback coordination from native media loading.
 *
 * AI usefulness evaluation:
 * AI was useful for constructing the integration driver,
 * media stubs and language-specific assertions.
 * The initial native media approach passed only 1 of 4 tests.
 * Replacing native media objects with FakeAudio isolated
 * playback coordination from browser media loading.
 * The revised implementation passed all 4 tests.
 * This test does not verify actual audible playback.
 */

import { mount } from "cypress/react";
import { MemoryRouter } from "react-router-dom";
import SectionAudioButton from "../../../src/Components/SectionAudioButton";
import {
  LanguageProvider,
  useLanguage
} from "../../../src/context/LanguageContext";
import {
  PrerecordedAudioProvider
} from "../../../src/context/PrerecordedAudioContext";
import {
  getSectionAudioSrc
} from "../../../src/audio/sectionAudio";

const recordings = {
  home: {
    hero: ["en", "fr"],
    conservation: ["en", "fr"]
  }
};

const hero = '[data-cy="section-audio-home-hero"]';
const conservation =
  '[data-cy="section-audio-home-conservation"]';

let attempts;

function Driver() {
  const { setLanguage } = useLanguage();

  return (
    <>
      <SectionAudioButton
        pageId="home"
        sectionId="hero"
        recordings={recordings}
      />

      <SectionAudioButton
        pageId="home"
        sectionId="conservation"
        recordings={recordings}
      />

      <button onClick={() => setLanguage("fr")}>
        Français
      </button>
    </>
  );
}

function mountDriver() {
  mount(
    <MemoryRouter>
      <LanguageProvider>
        <PrerecordedAudioProvider>
          <Driver />
        </PrerecordedAudioProvider>
      </LanguageProvider>
    </MemoryRouter>
  );
}

describe("Section audio bottom-up integration", () => {
  beforeEach(() => {
    attempts = [];

    class FakeAudio {
      constructor() {
        this.currentTime = 0;
        this.paused = true;
        this.src = "";
        attempts.push(this);
      }

      play() {
        expect(
          attempts.every((audio) => audio.paused),
          "previous recording stopped before next starts"
        ).to.equal(true);

        this.paused = false;
        this.requestedSrc = this.src;

        return Promise.resolve();
      }

      pause() {
        this.paused = true;
      }

      removeAttribute(name) {
        if (name === "src") {
          this.src = "";
        }
      }

      load() {}
    }

    cy.window().then((win) => {
      win.localStorage.removeItem("wc_selected_language");

      cy.stub(win, "Audio")
        .callsFake(() => new FakeAudio())
        .as("audioConstructor");

      cy.spy(win.speechSynthesis, "speak")
        .as("speak");
    });
  });

  it("selects the correct English recording", () => {
    mountDriver();

    cy.get(hero).click()
      .should("have.attr", "aria-pressed", "true");

    cy.then(() => {
      expect(attempts).to.have.length(1);

      expect(attempts[0].requestedSrc)
        .to.equal("/audio/sections/home_hero_en.mp3");

      expect(attempts[0].paused).to.equal(false);
    });
  });

  it("stops the first recording before starting the second", () => {
    mountDriver();

    cy.get(hero).click()
      .should("have.attr", "aria-pressed", "true");

    cy.get(conservation).click()
      .should("have.attr", "aria-pressed", "true");

    cy.get(hero)
      .should("have.attr", "aria-pressed", "false");

    cy.then(() => {
      expect(attempts).to.have.length(2);

      expect(attempts[0].paused).to.equal(true);
      expect(attempts[0].src).to.equal("");

      expect(attempts[1].requestedSrc)
        .to.equal("/audio/sections/home_conservation_en.mp3");

      expect(attempts[1].paused).to.equal(false);

      expect(
        attempts.filter((audio) => !audio.paused)
      ).to.have.length(1);
    });
  });

  it("stops English playback and selects French audio", () => {
    mountDriver();

    cy.get(hero).click()
      .should("have.attr", "aria-pressed", "true");

    cy.contains("button", "Français").click();

    cy.get(hero)
      .should("have.attr", "aria-pressed", "false");

    cy.then(() => {
      expect(attempts[0].paused).to.equal(true);
      expect(attempts[0].src).to.equal("");
    });

    cy.get(hero).click()
      .should("have.attr", "aria-pressed", "true");

    cy.then(() => {
      expect(attempts).to.have.length(2);

      expect(attempts[1].requestedSrc)
        .to.equal("/audio/sections/home_hero_fr.mp3");

      expect(attempts[1].paused).to.equal(false);

      expect(
        attempts.filter((audio) => !audio.paused)
      ).to.have.length(1);
    });

    cy.get("@speak").should("not.have.been.called");
  });

  it("does not resolve an unapproved Mi'kmaq recording", () => {
    expect(
      getSectionAudioSrc(
        "home",
        "hero",
        "mic",
        recordings
      )
    ).to.equal(null);

    cy.get("@audioConstructor")
      .should("not.have.been.called");

    cy.get("@speak")
      .should("not.have.been.called");
  });
});
