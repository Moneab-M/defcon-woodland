// AI-assisted reference implementation — ChatGPT
// Covers the SectionAudioButton module testing plan in STPP Section 2.5.

import { mount } from "cypress/react";
import { MemoryRouter } from "react-router-dom";
import SectionAudioButton from "../../src/Components/SectionAudioButton";
import {
  LanguageProvider,
  useLanguage
} from "../../src/context/LanguageContext";
import {
  PrerecordedAudioProvider
} from "../../src/context/PrerecordedAudioContext";

const recordings = {
  home: {
    hero: ["en", "fr"]
  }
};

const selector = '[data-cy="section-audio-home-hero"]';

function TestComponent({ available = true }) {
  const { language, setLanguage } = useLanguage();

  return (
    <>
      <SectionAudioButton
        pageId="home"
        sectionId="hero"
        sectionTitle={language === "fr" ? "Bienvenue" : "Welcome"}
        recordings={available ? recordings : {}}
      />

      <button onClick={() => setLanguage("fr")}>
        Français
      </button>
    </>
  );
}

function mountComponent(available = true) {
  mount(
    <MemoryRouter>
      <LanguageProvider>
        <PrerecordedAudioProvider>
          <TestComponent available={available} />
        </PrerecordedAudioProvider>
      </LanguageProvider>
    </MemoryRouter>
  );
}

describe("SectionAudioButton component", () => {
  beforeEach(() => {
    cy.window().then((win) => {
      win.localStorage.removeItem("wc_selected_language");

      cy.stub(win, "Audio").callsFake(() => ({
        currentTime: 0,
        play: cy.stub().resolves().as("playAudio"),
        pause: cy.stub().as("pauseAudio"),
        removeAttribute: cy.stub(),
        load: cy.stub()
      })).as("audioConstructor");
    });
  });

  it("has the correct identifier and initial play state", () => {
    mountComponent();

    cy.get(selector)
      .should("be.visible")
      .and("have.attr", "type", "button")
      .and("have.attr", "aria-label", "Read aloud: Welcome")
      .and("have.attr", "aria-pressed", "false");
  });

  it("changes to the stop state during playback", () => {
    mountComponent();

    cy.get(selector).click();

    cy.get("@playAudio").should("have.been.calledOnce");

    cy.get(selector)
      .should("have.attr", "aria-label", "Stop reading: Welcome")
      .and("have.attr", "aria-pressed", "true");

    cy.get(selector).click();

    cy.get("@pauseAudio").should("have.been.calledOnce");

    cy.get(selector)
      .should("have.attr", "aria-pressed", "false");
  });

  it("shows an unavailable message when no recording exists", () => {
    mountComponent(false);

    cy.get(selector)
      .should("have.attr", "aria-disabled", "true")
      .click();

    cy.get(selector).parent().find('[role="status"]')
      .should("be.visible")
      .and(
        "have.text",
        "This section's audio recording is not ready yet."
      );

    cy.get("@audioConstructor")
      .should("not.have.been.called");

    cy.get(selector)
      .should("have.attr", "aria-pressed", "false");
  });

  it("stops playback when the selected language changes", () => {
    mountComponent();

    cy.get(selector).click()
      .should("have.attr", "aria-pressed", "true");

    cy.contains("button", "Français").click();

    cy.get("@pauseAudio").should("have.been.calledOnce");

    cy.get(selector)
      .should("have.attr", "aria-pressed", "false")
      .and(
        "have.attr",
        "aria-label",
        "Écouter cette section: Bienvenue"
      );
  });
});
