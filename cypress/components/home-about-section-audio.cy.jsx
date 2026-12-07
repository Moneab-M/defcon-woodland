import { MULTILINGUAL_CONTENT_STORE } from "../../src/content/multilingualContentStore";
import { mount } from "cypress/react";
import { Link, MemoryRouter, Route, Routes } from "react-router-dom";
import LanguageSelector from "../../src/Components/LanguageSelector";
import { LanguageProvider } from "../../src/context/LanguageContext";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext";
import Home from "../../src/pages/Home";
import About from "../../src/pages/About";
import verification from "../../docs/audio/phase-2-recording-verification.md?raw";

const recordings = {
  home: { hero: ["en", "fr"], conservation: ["en", "fr"], sustainable: ["en", "fr"], wildlife: ["en", "fr"] },
  about: { about: ["en", "fr"], mission: ["en", "fr"], vision: ["en", "fr"] },
};
const copy = {
  en: {
    play: "Read aloud", stop: "Stop reading", about: "About Us",
    unavailable: "This section's audio recording is not ready yet.",
  },
  fr: {
    play: "Écouter cette section", stop: "Arrêter la lecture", about: "À propos de nous",
    unavailable: "L'enregistrement audio de cette section n'est pas encore prêt.",
  },
};

// Current species and stewardship passages for bilingual narration.
const aboutStory = {
  "spotlight-red-maple": {
    en: ["Red Maple", "A hardy tree known for bright red leaves in autumn."],
    fr: ["Érable rouge", "Un arbre robuste connu pour ses feuilles d'un rouge éclatant à l'automne."],
  },
  "spotlight-chickadee": {
    en: ["Black-Capped Chickadee", "A small songbird often found in mixed woodlands."],
    fr: ["Mésange à tête noire", "Un petit oiseau chanteur qu'on trouve souvent dans les boisés mixtes."],
  },
  "spotlight-deer": {
    en: ["White-Tailed Deer", "Common in forest edges where they browse on plants."],
    fr: ["Cerf de Virginie", "Fréquent en bordure de forêt, où il broute les plantes."],
  },
  "spotlight-fern": {
    en: ["Bracken Fern", "A fern that grows in sunny clearings and paths."],
    fr: ["Fougère aigle", "Une fougère qui pousse dans les clairières ensoleillées et le long des sentiers."],
  },
  "timeline-early": {
    en: ["Trail care", "Stay on marked trails, take litter home and join organised clean-ups when available."],
    fr: ["Entretien des sentiers", "Restez sur les sentiers balisés, rapportez vos déchets et participez aux corvées lorsqu’elles sont organisées."],
  },
  "timeline-growth": {
    en: ["Volunteering", "Volunteer groups can help protect woodland habitats and share what they learn."],
    fr: ["Bénévolat", "Des groupes bénévoles peuvent aider à protéger les habitats forestiers et partager leurs connaissances."],
  },
  "timeline-today": {
    en: ["Exploring", "Walk, observe wildlife and learn how small choices can support conservation."],
    fr: ["Découverte", "Marchez, observez la faune et découvrez comment de petits gestes peuvent soutenir la conservation."],
  },
};
const storyRecordings = {
  ...recordings,
  about: {
    ...recordings.about,
    ...Object.fromEntries(Object.keys(aboutStory).map((id) => [id, ["en", "fr"]])),
  },
};
const narrationFaq = {
  en: {
    question: "How does the Read Aloud feature work?",
    answer: "On this page, use the speaker buttons to listen to prerecorded narration. Click or tap a button, or focus it and press Enter or Space. Activate the same button again to stop. When you play it again, the recording starts from the beginning. Starting another section stops the current recording.",
  },
  fr: {
    question: "Comment fonctionne la lecture à haute voix ?",
    answer: "Sur cette page, utilisez les boutons avec une icône de haut-parleur pour écouter une narration préenregistrée. Cliquez ou touchez un bouton, ou placez-y le focus et appuyez sur Entrée ou sur la barre d’espace. Activez de nouveau le même bouton pour arrêter la lecture. Si vous relancez la lecture, l’enregistrement reprend depuis le début. Le lancement d’une autre section arrête l’enregistrement en cours.",
  },
};

const control = (page, section) => cy.get(`[data-cy="section-audio-${page}-${section}"]`);

function mountPages(path, language, sectionRecordings = recordings) {
  cy.window().then((win) => win.localStorage.setItem("wc_selected_language", language));
  mount(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <PrerecordedAudioProvider>
          <header className="relative z-50">
            <LanguageSelector />
            <Link to="/about">Go to About</Link>
            <Link to="/">Go to Home</Link>
          </header>
          <Routes>
            <Route path="/" element={<Home sectionRecordings={sectionRecordings} />} />
            <Route path="/about" element={<About sectionRecordings={sectionRecordings} />} />
          </Routes>
        </PrerecordedAudioProvider>
      </LanguageProvider>
    </MemoryRouter>
  );
}

function mockMedia(failingSource) {
  const attempts = [];
  cy.window().then((win) => {
    cy.spy(win.speechSynthesis, "speak").as("speak");
    cy.stub(win, "Audio").callsFake(() => {
      const audio = {
        currentTime: 0,
        paused: true,
        src: "",
        play() {
          expect(attempts.every((attempt) => attempt.paused), "only one active recording").to.equal(true);
          if (this.src === failingSource) return Promise.reject(new Error("Missing recording"));
          this.paused = false;
          return Promise.resolve();
        },
        pause() { this.paused = true; },
        removeAttribute(name) { expect(name).to.equal("src"); this.src = ""; },
        load() {},
      };
      attempts.push(audio);
      return audio;
    }).as("audio");
  });
  return attempts;
}

function generationInput(page, section, language) {
  const passage = verification.split(`### \`${page}_${section}\`\n`)[1];
  return passage.split(`**${language.toUpperCase()}**\n\n\`\`\`text\n`)[1].split("\n```")[0];
}

function assertSection(page, section, language) {
  const input = generationInput(page, section, language);
  let title;
  if (page === "home") {
    const boundary = input.indexOf(". ");
    title = input.slice(0, boundary);
    const paragraph = input.slice(boundary + 2);
    if (section === "hero") {
      cy.get('[data-cy="home-welcome"]').should("be.visible").and("have.text", title);
      cy.get('[data-cy="home-welcome-introduction"]').should("be.visible").and("have.text", paragraph);
    } else {
      cy.get(`[data-cy="home-card-${section}"]`).within(() => {
        cy.get("h3").should("be.visible").and("have.text", title);
        cy.get("h3 + p").should("be.visible").and("have.text", paragraph);
      });
    }
  } else {
    title = { about: copy[language].about, mission: "Mission", vision: "Vision" }[section];
    cy.get(`article#${section}`).within(() => {
      cy.get("h2").should("have.text", title);
      cy.get('[data-cy="about-section-text"]').should("be.visible").and("have.text", input);
    });
  }

  control(page, section).should(($button) => {
    expect($button).to.have.attr("aria-label", `${copy[language].play}: ${title}`);
    expect($button.outerHeight()).to.be.gte(44);
    expect($button.outerWidth()).to.be.gte(44);
    expect($button.parent().closest("button, a")).to.have.length(0);
  });
}

function expectReleased(attempts, index) {
  cy.then(() => expect(attempts[index]).to.include({ paused: true, src: "" }));
}

beforeEach(() => {
  cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500, body: {} });
});

describe("Home and About bilingual section narration with mocked media", () => {
  for (const language of ["en", "fr"]) {
    for (const [page, sections] of Object.entries(recordings)) {
      it(`matches ${language} ${page} generation inputs and switches between exact recordings`, () => {
        const attempts = mockMedia();
        mountPages(page === "home" ? "/" : "/about", language);
        const expectedCount = Object.keys(sections).length + (page === "about" ? Object.keys(aboutStory).length + 1 : 2);
        cy.get(`[data-cy^="section-audio-${page}-"]`).should("have.length", expectedCount);

        Object.keys(sections).forEach((section, index, ids) => {
          assertSection(page, section, language);
          control(page, section).click().should("have.attr", "aria-pressed", "true");
          cy.then(() => {
            expect(attempts[index]).to.include({
              src: `/audio/sections/${page}_${section}_${language}.mp3`, paused: false,
            });
          });
          if (index > 0) {
            control(page, ids[index - 1]).should("have.attr", "aria-pressed", "false");
            expectReleased(attempts, index - 1);
          }
        });
        cy.get("@speak").should("not.have.been.called");
      });
    }
  }

  it("supports keyboard play, stop and restart, and releases media on language and route changes", () => {
    const attempts = mockMedia();
    mountPages("/", "en");
    control("home", "hero").focus();
    cy.press(Cypress.Keyboard.Keys.SPACE);
    control("home", "hero").should("have.focus").and("have.css", "outline-width", "3px")
      .and("have.attr", "aria-label", "Stop reading: Welcome to the Woodland Conservation Site");
    cy.then(() => { attempts[0].currentTime = 3; });
    cy.press(Cypress.Keyboard.Keys.SPACE);
    control("home", "hero").should("have.attr", "aria-pressed", "false");
    expectReleased(attempts, 0);
    cy.press(Cypress.Keyboard.Keys.SPACE);
    control("home", "hero").should("have.attr", "aria-pressed", "true");
    cy.then(() => expect(attempts[1].currentTime).to.equal(0));

    cy.get('[data-cy="language-option-fr"]').click();
    control("home", "hero").should("have.attr", "aria-pressed", "false");
    expectReleased(attempts, 1);
    control("home", "hero").click().should("have.attr", "aria-pressed", "true");
    cy.then(() => expect(attempts[2].src).to.equal("/audio/sections/home_hero_fr.mp3"));
    cy.contains("a", "Go to About").click();
    control("home", "hero").should("not.exist");
    expectReleased(attempts, 2);
    control("about", "about").focus();
    cy.press(Cypress.Keyboard.Keys.SPACE);
    control("about", "about").should("have.focus").and("have.css", "outline-width", "3px")
      .and("have.attr", "aria-label", "Arrêter la lecture: À propos de nous");
    cy.get("@speak").should("not.have.been.called");
  });

  for (const [route, page, section, language] of [["/", "home", "hero", "en"], ["/about", "about", "vision", "fr"]]) {
    it(`announces a failed ${language} ${page} file without browser speech`, () => {
      const attempts = mockMedia(`/audio/sections/${page}_${section}_${language}.mp3`);
      mountPages(route, language);
      control(page, section).click();
      control(page, section).parent().find('[role="status"]').should("be.visible").and("have.text", copy[language].unavailable)
        .invoke("attr", "id").then((id) => control(page, section).should("have.attr", "aria-describedby", id));
      control(page, section).should("have.attr", "aria-pressed", "false");
      expectReleased(attempts, 0);
      cy.get("@speak").should("not.have.been.called");
    });
  }
});

describe("About Story prerecorded narration", () => {
  for (const language of ["en", "fr"]) {
    it(`shows all seven ${language} comparison passages and plays their exact recordings`, () => {
      const attempts = mockMedia();
      cy.viewport(390, 844);
      mountPages("/about", language, storyRecordings);
      cy.get('[data-cy^="about-story-"]').should("have.length", 7);

      Object.entries(aboutStory).forEach(([id, passages], index, entries) => {
        const [title, text] = passages[language];
        cy.get(`[data-cy="about-story-${id}"]`).within(() => {
          cy.contains("div", title).should("be.visible").and("have.text", title);
          cy.contains("div", text).should("be.visible").and("have.text", text);
          control("about", id).should(($button) => {
            expect($button).to.match('button[type="button"]');
            expect($button).to.have.attr("aria-label", `${copy[language].play}: ${title}`);
            expect($button.outerHeight()).to.be.gte(44);
            expect($button.outerWidth()).to.be.gte(44);
            expect($button.parents("button, a, [role=button], [role=link]")).to.have.length(0);
          });
          control("about", id).click({ scrollBehavior: "center" }).should("have.attr", "aria-pressed", "true")
            .and("have.attr", "aria-label", `${copy[language].stop}: ${title}`);
        });
        cy.then(() => {
          expect(attempts[index]).to.include({
            src: `/audio/sections/about_${id}_${language}.mp3`, paused: false,
          });
        });
        if (index > 0) {
          control("about", entries[index - 1][0]).should("have.attr", "aria-pressed", "false");
          expectReleased(attempts, index - 1);
        }
      });
      cy.get("@speak").should("not.have.been.called");
    });

    it(`opens and closes the ${language} prerecorded narration FAQ`, () => {
      mountPages("/about", language);
      const { question, answer } = narrationFaq[language];
      cy.contains("p", answer).should("not.be.visible");
      cy.contains("button", question).click({ scrollBehavior: "center" });
      cy.contains("p", answer).should("be.visible").and("have.text", answer);
      cy.contains("button", question).focus();
      cy.press(Cypress.Keyboard.Keys.SPACE);
      cy.contains("p", answer).should("not.be.visible");
    });
  }

  it("stops and restarts by keyboard, switches with main narration, and cleans up on language and route changes", () => {
    const attempts = mockMedia();
    const story = () => control("about", "timeline-early");
    const mission = () => control("about", "mission");
    mountPages("/about", "en", storyRecordings);
    story().focus();
    cy.press(Cypress.Keyboard.Keys.SPACE);
    story().should("have.focus").and("have.css", "outline-width", "3px")
      .and("have.attr", "aria-pressed", "true");
    cy.then(() => { attempts[0].currentTime = 2; });
    // Electron needs the text field to activate a native button with Enter.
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
    story().should("have.attr", "aria-pressed", "false");
    expectReleased(attempts, 0);
    cy.press(Cypress.Keyboard.Keys.SPACE);
    story().should("have.attr", "aria-pressed", "true");
    cy.then(() => expect(attempts[1]).to.include({ currentTime: 0, src: "/audio/sections/about_timeline-early_en.mp3" }));

    mission().click({ scrollBehavior: "center" }).should("have.attr", "aria-pressed", "true");
    story().should("have.attr", "aria-pressed", "false");
    expectReleased(attempts, 1);
    story().click({ scrollBehavior: "center" }).should("have.attr", "aria-pressed", "true");
    mission().should("have.attr", "aria-pressed", "false");
    expectReleased(attempts, 2);

    cy.get('[data-cy="language-option-fr"]').click();
    story().should("have.attr", "aria-pressed", "false");
    expectReleased(attempts, 3);
    story().focus();
    cy.press(Cypress.Keyboard.Keys.SPACE);
    story().should("have.focus").and("have.css", "outline-width", "3px")
      .and("have.attr", "aria-label", "Arrêter la lecture: Entretien des sentiers");
    cy.then(() => expect(attempts[4].src).to.equal("/audio/sections/about_timeline-early_fr.mp3"));
    cy.contains("a", "Go to Home").click();
    story().should("not.exist");
    expectReleased(attempts, 4);
    cy.get("@speak").should("not.have.been.called");
  });

  it("announces missing entries and a failed About Story recording without browser speech", () => {
    const attempts = mockMedia("/audio/sections/about_spotlight-deer_fr.mp3");
    mountPages("/about", "fr", { ...recordings, about: { ...recordings.about, "spotlight-deer": ["fr"] } });
    const missing = () => control("about", "spotlight-red-maple");
    const failed = () => control("about", "spotlight-deer");

    missing().should("have.attr", "aria-disabled", "true").focus();
    cy.press(Cypress.Keyboard.Keys.SPACE);
    cy.get("@audio").should("not.have.been.called");
    missing().parent().find('[role="status"]').should("be.visible")
      .and("have.text", copy.fr.unavailable);

    failed().click({ scrollBehavior: "center" });
    failed().parent().find('[role="status"]').should("be.visible").and("have.text", copy.fr.unavailable)
      .invoke("attr", "id").then((id) => failed().should("have.attr", "aria-describedby", id));
    failed().should("have.attr", "aria-pressed", "false");
    expectReleased(attempts, 0);
    cy.get("@speak").should("not.have.been.called");
  });

  it("shows Mi'kmaq About Story drafts and stops the preceding recording", () => {
    const attempts = mockMedia();
    mountPages("/about", "en", storyRecordings);
    control("about", "spotlight-red-maple").click({ scrollBehavior: "center" })
      .should("have.attr", "aria-pressed", "true");

    cy.get('[data-cy="language-option-mic"]').click().should("have.attr", "aria-pressed", "true");
    cy.get('[data-cy^="about-story-"]').should("not.exist");
    cy.get('[data-cy^="section-audio-about-"]').should("have.length", 3);
    cy.contains(".woodland-copy", MULTILINGUAL_CONTENT_STORE.mic.about.species[0].name).should("be.visible");
    cy.get('[data-cy="image-audio-button-about"]')
      .should("have.attr", "aria-disabled", "true").click({ scrollBehavior: "center" });
    cy.get('[data-cy="image-audio-unavailable-about"]').should("be.visible");
    expectReleased(attempts, 0);
    cy.get("@audio").should("have.been.calledOnce");

    cy.get('[data-cy="language-option-fr"]').click();
    control("about", "spotlight-red-maple").should("have.attr", "aria-label", "Écouter cette section: Érable rouge")
      .and("have.attr", "aria-pressed", "false");
    cy.get("@speak").should("not.have.been.called");
  });
});
