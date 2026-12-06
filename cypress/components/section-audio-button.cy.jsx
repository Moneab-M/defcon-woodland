import { useState } from "react";
import { mount } from "cypress/react";
import { Link, MemoryRouter } from "react-router-dom";
import SectionAudioButton from "../../src/Components/SectionAudioButton";
import ImageAudioButton from "../../src/Components/ImageAudioButton";
import TreeAudio from "../../src/Components/TreeAudio";
import { getSectionAudioId, getSectionAudioSrc } from "../../src/audio/sectionAudio";
import { LanguageProvider, useLanguage } from "../../src/context/LanguageContext";
import { PrerecordedAudioProvider, usePrerecordedAudio } from "../../src/context/PrerecordedAudioContext";
import { TALKING_TREES } from "../../src/talkingTrees/trees";

const recordings = {
  home: { hero: ["en", "fr"], conservation: ["en"] },
  about: { "spotlight-deer-detail": ["fr"] },
  naturalburial: { modal_types: ["en", "fr"] },
};

const hero = () => cy.get('[data-cy="section-audio-home-hero"]');
const conservation = () => cy.get('[data-cy="section-audio-home-conservation"]');
const notice = (control) => control().parent().find('[role="status"]');
const image = () => cy.get('[data-cy="image-audio-button-about"]');
const tree = () => cy.get('[data-cy="tree-audio-button"]');
const dialog = () => cy.get('[data-cy="section-audio-naturalburial-modal_types"]');

function LanguageSwitch() {
  const { setLanguage } = useLanguage();
  return (
    <>
      <button onClick={() => setLanguage("fr")}>Français</button>
      <button onClick={() => setLanguage("mic")}>Mi’kmaq</button>
    </>
  );
}

function WelcomeAudio() {
  const { language } = useLanguage();
  const title = language === "fr" ? "Bienvenue" : "Welcome";
  return <SectionAudioButton pageId="home" sectionId="hero" sectionTitle={title} recordings={recordings} />;
}

function mountInSite(children) {
  return mount(
    <MemoryRouter>
      <LanguageProvider>
        <PrerecordedAudioProvider>{children}</PrerecordedAudioProvider>
      </LanguageProvider>
    </MemoryRouter>
  );
}

function mockAudio() {
  const attempts = [];
  const media = { attempts, play: () => Promise.resolve() };

  class FakeAudio {
    constructor() {
      this.currentTime = 0;
      this.paused = true;
      attempts.push(this);
    }
    play() {
      expect(attempts.every((audio) => audio.paused), "previous playback was stopped").to.equal(true);
      this.paused = false;
      return media.play();
    }
    pause() {
      this.paused = true;
    }
    removeAttribute(name) {
      expect(name).to.equal("src");
      this.src = "";
    }
    load() {}
  }

  cy.window().then((win) => {
    cy.stub(win, "Audio").callsFake(() => new FakeAudio()).as("audio");
  });
  return media;
}

function watchSpeech() {
  cy.window().then((win) => {
    cy.spy(win.speechSynthesis, "speak").as("speak");
  });
}

beforeEach(() => {
  cy.window().then((win) => win.localStorage.removeItem("wc_selected_language"));
});

describe("Section audio registry and button (SCRUM-119 evidence)", () => {
  it("resolves only the approved language for an exact page and section ID", () => {
    expect(getSectionAudioId("about", "spotlight-deer-detail")).to.equal("section:about:spotlight-deer-detail");
    expect(getSectionAudioSrc("home", "hero", "en", recordings)).to.equal("/audio/sections/home_hero_en.mp3");
    expect(getSectionAudioSrc("home", "hero", "fr", recordings)).to.equal("/audio/sections/home_hero_fr.mp3");
    expect(getSectionAudioSrc("about", "spotlight-deer-detail", "fr", recordings))
      .to.equal("/audio/sections/about_spotlight-deer-detail_fr.mp3");
    expect(getSectionAudioSrc("naturalburial", "modal_types", "en", recordings))
      .to.equal("/audio/sections/naturalburial_modal_types_en.mp3");
    expect(getSectionAudioSrc("home", "conservation", "fr", recordings)).to.equal(null);
    expect(getSectionAudioSrc("about", "hero", "en", recordings)).to.equal(null);
    expect(getSectionAudioSrc("unknown", "hero", "en", recordings)).to.equal(null);
    expect(getSectionAudioSrc("toString", "hero", "en", recordings)).to.equal(null);
    expect(getSectionAudioSrc("home", "hero", "mic", recordings)).to.equal(null);
    expect(getSectionAudioSrc("home", "hero", "fr-CA", recordings)).to.equal(null);
    expect(getSectionAudioSrc("home", "hero", "en")).to.equal("/audio/sections/home_hero_en.mp3");
    expect(getSectionAudioSrc("home", "hero", "fr")).to.equal("/audio/sections/home_hero_fr.mp3");
    expect(getSectionAudioSrc("home", "hero", "en", {})).to.equal(null);
    expect(getSectionAudioSrc("home", "full", "en", { home: { full: ["en"] } })).to.equal(null);
  });

  it("is keyboard operable with a visible focus outline and localized play and stop names", () => {
    const media = mockAudio();
    mountInSite(
      <>
        <WelcomeAudio />
        <LanguageSwitch />
      </>
    );
    hero().should("match", 'button[type="button"]').and("have.attr", "aria-label", "Read aloud: Welcome");
    hero().should("have.text", "").and("have.attr", "data-narration-state", "ready");
    hero().find('svg[aria-hidden="true"][width="20"][height="20"] path').should("have.length", 1);
    hero().invoke("outerHeight").should("be.gte", 44);
    hero().invoke("outerWidth").should("be.gte", 44);
    cy.get("@audio").should("not.have.been.called");
    cy.press(Cypress.Keyboard.Keys.TAB);
    hero().should("have.focus").and("have.css", "outline-width", "3px");
    cy.press(Cypress.Keyboard.Keys.SPACE);
    hero().should("have.focus").and("have.attr", "aria-label", "Stop reading: Welcome");
    hero().should("have.text", "").and("have.attr", "data-narration-state", "playing");
    hero().find("svg rect").should("have.length", 1);
    // Electron's cy.press sends Enter without the text used for native button activation.
    cy.then(async () => {
      const enter = { key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 };
      await Cypress.automation("remote:debugger:protocol", {
        command: "Input.dispatchKeyEvent",
        params: { ...enter, type: "keyDown", text: "\r" },
      });
      await Cypress.automation("remote:debugger:protocol", {
        command: "Input.dispatchKeyEvent",
        params: { ...enter, type: "keyUp" },
      });
    });
    hero().should("have.attr", "aria-label", "Read aloud: Welcome").and("have.attr", "aria-pressed", "false");
    cy.contains("button", "Français").click();
    hero().should("have.attr", "aria-label", "Écouter cette section: Bienvenue").click();
    hero().should("have.attr", "aria-label", "Arrêter la lecture: Bienvenue");
    cy.then(() => expect(media.attempts[1].src).to.equal("/audio/sections/home_hero_fr.mp3"));
  });

  it("shows known unavailable audio immediately without media or speech fallback", () => {
    mockAudio();
    watchSpeech();
    mountInSite(
      <>
        <SectionAudioButton pageId="home" sectionId="hero" recordings={{}} />
        <SectionAudioButton pageId="home" sectionId="conservation" recordings={recordings} />
        <LanguageSwitch />
      </>
    );
    hero().should("have.attr", "aria-disabled", "true").and("have.attr", "aria-pressed", "false");
    hero().should("have.text", "").and("have.attr", "data-narration-state", "unavailable");
    hero().find("svg line").should("have.length", 2);
    notice(hero).should("be.visible").and("have.text", "This section's audio recording is not ready yet.")
      .invoke("attr", "id").then((id) => hero().should("have.attr", "aria-describedby", id));
    hero().focus().should("have.focus");
    cy.press(Cypress.Keyboard.Keys.SPACE);

    cy.contains("button", "Français").click();
    conservation().should("have.attr", "aria-label", "Écouter cette section").and("have.attr", "aria-disabled", "true")
      .click();
    notice(conservation).should("be.visible")
      .and("have.text", "L'enregistrement audio de cette section n'est pas encore prêt.");

    cy.contains("button", "Mi’kmaq").click();
    conservation().should("have.attr", "aria-label", "Read aloud").and("have.attr", "aria-disabled", "true")
      .click();
    notice(conservation).should("be.visible").and("have.text", "This section's audio recording is not ready yet.");
    cy.get("@audio").should("not.have.been.called");
    cy.get("@speak").should("not.have.been.called");
  });

  it("announces a real HTTP 404 from the browser media element without speech fallback", () => {
    watchSpeech();
    cy.intercept("GET", "/audio/sections/home_hero_fr.mp3", { statusCode: 404 }).as("missingRecording");
    cy.window().then((win) => win.localStorage.setItem("wc_selected_language", "fr"));
    mountInSite(<SectionAudioButton pageId="home" sectionId="hero" recordings={recordings} />);
    notice(hero).should("be.empty");
    hero().should("not.have.attr", "aria-disabled");
    hero().click();
    cy.wait("@missingRecording").its("response.statusCode").should("eq", 404);
    notice(hero).should("be.visible")
      .and("have.text", "L'enregistrement audio de cette section n'est pas encore prêt.");
    hero().should("have.attr", "aria-pressed", "false").and("not.have.attr", "aria-disabled");
    hero().should("have.attr", "data-narration-state", "unavailable");
    cy.get("@speak").should("not.have.been.called");
  });
});

function SharedControls() {
  const { currentTime, stop } = usePrerecordedAudio();
  const [showDialogAudio, setShowDialogAudio] = useState(true);
  return (
    <>
      <SectionAudioButton pageId="home" sectionId="hero" recordings={recordings} />
      <ImageAudioButton imageId="about" />
      <TreeAudio tree={TALKING_TREES[0]} audioOverride={{ src: "/audio/trees/test_en.mp3" }} />
      {showDialogAudio && <SectionAudioButton pageId="naturalburial" sectionId="modal_types" recordings={recordings} />}
      <button onClick={() => stop(getSectionAudioId("naturalburial", "modal_types"))}>Close dialog audio</button>
      <button onClick={() => setShowDialogAudio(false)}>Unmount dialog audio</button>
      <LanguageSwitch />
      <Link to="/about">About route</Link>
      <Link to="/ecosystem">Ecosystem route</Link>
      <output data-cy="audio-time">{currentTime}</output>
    </>
  );
}

describe("Shared prerecorded player integration (SCRUM-119 evidence)", () => {
  it("shares one stream between section, image and tree controls, and restarts from zero", () => {
    const { attempts } = mockAudio();
    mountInSite(<SharedControls />);
    hero().click().should("have.attr", "aria-pressed", "true");
    image().click().should("have.attr", "aria-pressed", "true");
    hero().should("have.attr", "aria-pressed", "false");
    tree().click().should("have.attr", "aria-pressed", "true");
    image().should("have.attr", "aria-pressed", "false");
    cy.then(() => {
      attempts[2].currentTime = 4;
      attempts[2].ontimeupdate();
    });
    cy.get('[data-cy="audio-time"]').should("have.text", "4");
    tree().click().should("have.attr", "aria-pressed", "false");
    cy.get('[data-cy="audio-time"]').should("have.text", "0");
    tree().click().should("have.attr", "aria-pressed", "true");
    cy.then(() => {
      expect(attempts[3].currentTime).to.equal(0);
      attempts[3].onended();
    });
    tree().should("have.attr", "aria-pressed", "false");
    cy.get('[data-cy="audio-time"]').should("have.text", "0");
    cy.then(() => expect(attempts.every((audio) => audio.paused)).to.equal(true));
  });

  it("stops and releases media on French selection and across public routes with persistent controls", () => {
    const { attempts } = mockAudio();
    mountInSite(<SharedControls />);
    hero().click().should("have.attr", "aria-pressed", "true");
    cy.contains("button", "Français").click();
    hero().should("have.attr", "aria-pressed", "false");
    cy.then(() => expect(attempts[0]).to.include({ paused: true, src: "" }));
    hero().click().should("have.attr", "aria-pressed", "true");
    cy.then(() => expect(attempts[1].src).to.equal("/audio/sections/home_hero_fr.mp3"));
    cy.contains("a", "About route").click();
    hero().should("have.attr", "aria-pressed", "false");
    cy.then(() => expect(attempts[1]).to.include({ paused: true, src: "" }));
    image().click().should("have.attr", "aria-pressed", "true");
    cy.contains("a", "Ecosystem route").click();
    image().should("have.attr", "aria-pressed", "false");
    cy.then(() => expect(attempts[2]).to.include({ paused: true, src: "" }));
  });

  it("scopes dialog close cleanup and stops the recording when the control unmounts", () => {
    const { attempts } = mockAudio();
    mountInSite(<SharedControls />);
    hero().click().should("have.attr", "aria-pressed", "true");
    cy.contains("button", "Close dialog audio").click();
    hero().should("have.attr", "aria-pressed", "true");
    dialog().click().should("have.attr", "aria-pressed", "true");
    cy.contains("button", "Close dialog audio").click();
    dialog().should("have.attr", "aria-pressed", "false");
    cy.then(() => expect(attempts[1]).to.include({ paused: true, src: "" }));
    dialog().click().should("have.attr", "aria-pressed", "true");
    cy.contains("button", "Unmount dialog audio").click();
    dialog().should("not.exist");
    cy.then(() => expect(attempts[2]).to.include({ paused: true, src: "" }));
  });

  it("releases an active attempt when the provider unmounts", () => {
    const { attempts } = mockAudio();
    function Wrapper() {
      const [show, setShow] = useState(true);
      return (
        <>
          <button onClick={() => setShow(false)}>Unmount provider</button>
          {show && (
            <PrerecordedAudioProvider>
              <SectionAudioButton pageId="home" sectionId="hero" recordings={recordings} />
            </PrerecordedAudioProvider>
          )}
        </>
      );
    }
    mount(<Wrapper />);
    hero().click().should("have.attr", "aria-pressed", "true");
    cy.contains("button", "Unmount provider").click();
    hero().should("not.exist");
    cy.then(() => expect(attempts[0]).to.include({ paused: true, src: "" }));
  });

  it("isolates late errors, timing events and rejections after switching and restarting", () => {
    const media = mockAudio();
    let reject;
    let lateEnd;
    let lateError;
    let lateTime;
    cy.then(() => {
      media.play = () => new Promise((_, rejectPlay) => { reject = rejectPlay; });
    });
    mountInSite(<SharedControls />);
    hero().click().should("have.attr", "aria-pressed", "true");
    cy.then(() => {
      const [earlier] = media.attempts;
      lateEnd = earlier.onended;
      lateError = earlier.onerror;
      lateTime = earlier.ontimeupdate;
      media.play = () => Promise.resolve();
    });
    image().click();
    hero().click().should("have.attr", "aria-pressed", "true");
    cy.then(() => {
      expect(media.attempts[0].onerror).to.equal(null);
      media.attempts[0].currentTime = 4;
      lateTime();
      lateEnd();
      lateError();
      reject(new Error("First play was interrupted"));
    });
    hero().should("have.attr", "aria-pressed", "true");
    notice(hero).should("be.empty");
    cy.get('[data-cy="audio-time"]').should("have.text", "0");
  });

  for (const failure of ["rejected promise", "synchronous exception"]) {
    it(`reports a ${failure} and lets the visitor retry without speech fallback`, () => {
      const media = mockAudio();
      watchSpeech();
      cy.then(() => {
        media.play = () => {
          const error = new Error("Playback blocked");
          if (failure === "synchronous exception") throw error;
          return Promise.reject(error);
        };
      });
      mountInSite(<SharedControls />);
      hero().click().should("have.attr", "aria-pressed", "false");
      notice(hero).should("be.visible").and("have.text", "This section's audio recording is not ready yet.");
      cy.then(() => {
        expect(media.attempts[0]).to.include({ paused: true, src: "" });
        media.play = () => Promise.resolve();
      });
      hero().click().should("have.attr", "aria-pressed", "true");
      notice(hero).should("be.empty");
      cy.get("@speak").should("not.have.been.called");
    });
  }
});
