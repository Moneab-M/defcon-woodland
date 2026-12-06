import { mount } from "cypress/react";
import Home from "../../src/pages/Home";
import About from "../../src/pages/About";
import { getChronicleSectionId, getSectionAudioSrc } from "../../src/audio/sectionAudio";
import { LanguageProvider, useLanguage } from "../../src/context/LanguageContext";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext";

const homeHero = "[data-cy=section-audio-home-hero]";
const chronicle = "[data-cy=year-chronicle-spotlight]";
const subsection = "[data-cy=chronicle-listen-btn]";
const chapterTabs = `${chronicle} [role=tablist]`;
const control = (id) => `[data-section-audio-id="section:chronicle:${id}"]`;
const years = [1995, 2005, 2015, 2022, 2035, 2055];
const passages = ["title", "species", "overview", "land", "people"];
const heldSections = [
  "chapter-2005-overview", "chapter-2022-overview", "chapter-2035-land", "chapter-2055-overview",
];
const available = {
  home: { hero: ["en", "fr"] },
  about: { intro: ["en"] },
  chronicle: {
    "chapter-2022-people": ["en", "fr"],
    "chapter-2022-title": ["en"],
    "chapter-2022-land": ["en"],
  },
};

function FrenchButton() {
  const { setLanguage } = useLanguage();
  return <button className="relative z-10" onClick={() => setLanguage("fr")}>Switch to French</button>;
}

function mountPage(Page, recordings) {
  return mount(
    <LanguageProvider>
      <PrerecordedAudioProvider>
        <FrenchButton />
        <Page sectionRecordings={recordings} />
      </PrerecordedAudioProvider>
    </LanguageProvider>
  );
}

function mockMedia() {
  const media = { instances: [], play: () => Promise.resolve() };
  class FakeAudio {
    constructor(src = "") {
      this.src = src;
      this.paused = true;
      this.playCount = 0;
      media.instances.push(this);
    }
    play() {
      this.playCount += 1;
      this.paused = false;
      return media.play(this);
    }
    pause() { this.paused = true; }
    removeAttribute() { this.src = ""; }
    load() {}
  }
  cy.window().then((win) => {
    cy.stub(win, "Audio").callsFake((src) => new FakeAudio(src)).as("audio");
    cy.stub(win.speechSynthesis, "speak").as("speak");
  });
  return media;
}

beforeEach(() => {
  cy.window().then((win) => win.localStorage.removeItem("wc_selected_language"));
  cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500, body: {} });
});

it("maps all Chronicle passages and holds both recordings where the script has changed", () => {
  const sections = ["intro", ...years.flatMap((year) => passages.map((part) => getChronicleSectionId(year, part)))];
  const requested = Object.fromEntries(sections.map((id) => [id, ["en", "fr"]]));
  const files = sections.flatMap((id) => ["en", "fr"].map((language) => {
    expect(getSectionAudioSrc("chronicle", id, language)).to.equal(null);
    const src = getSectionAudioSrc("chronicle", id, language, { chronicle: requested });
    if (heldSections.includes(id)) expect(src).to.equal(null);
    else expect(src).to.equal(`/audio/sections/chronicle_${id}_${language}.mp3`);
    return src;
  }));
  expect(new Set(files.filter(Boolean)).size).to.equal(54);
  expect(files.filter((file) => file === null)).to.have.length(8);
  expect(getSectionAudioSrc("forest-twin", "intro", "fr", { "forest-twin": { intro: ["fr"] } }))
    .to.equal("/audio/sections/forest-twin_intro_fr.mp3");

  mockMedia();
  mountPage(Home, {});
  cy.get(control("intro")).should("have.attr", "data-narration-state", "unavailable");
  for (const [index, year] of years.entries()) {
    cy.get(chapterTabs).first().find("[role=tab]").eq(index).click();
    for (const part of ["title", "species"]) {
      cy.get(control(getChronicleSectionId(year, part))).should("have.attr", "data-narration-state", "unavailable");
    }
    for (const [tabIndex, part] of passages.slice(2).entries()) {
      cy.get(chapterTabs).last().find("[role=tab]").eq(tabIndex).click();
      cy.get(subsection).should("match", control(getChronicleSectionId(year, part)));
    }
  }
  cy.get("[data-cy=twin-subtitle-listen]").should("have.attr", "data-narration-state", "unavailable");
  cy.contains("button", "Switch to French").click();
  cy.get(subsection).should("have.attr", "aria-disabled", "true").click();
  cy.get(subsection).parent().find("[role=status]")
    .should("have.text", "L'enregistrement audio de cette section n'est pas encore prêt.");
  cy.get("@audio").should("not.have.been.called");
  cy.get("@speak").should("not.have.been.called");
});

it("switches between Home and Chronicle and pauses the timeline when playback really begins", () => {
  const media = mockMedia();
  cy.clock(0, ["setInterval", "clearInterval"]);
  let resolvePlay;
  cy.then(() => {
    media.play = ({ src }) => src.endsWith("chapter-2022-people_en.mp3")
      ? new Promise((resolve) => { resolvePlay = resolve; })
      : Promise.resolve();
  });
  mountPage(Home, available);
  cy.contains(`${chronicle} [role=tab]`, "In the community").click();
  cy.get(homeHero).click().should("have.attr", "data-narration-state", "playing");
  cy.contains("button", "Auto-Play 80-Year Story").click();
  cy.get(subsection).click().should("have.attr", "data-narration-state", "loading");
  cy.get(homeHero).should("have.attr", "aria-pressed", "false");
  cy.contains("button", "Pause Timeline").should("be.visible");
  cy.then(() => {
    expect(media.instances[0]).to.include({ paused: true, src: "" });
    expect(media.instances[1].src).to.equal("/audio/sections/chronicle_chapter-2022-people_en.mp3");
    resolvePlay();
  });
  cy.get(subsection).should("have.attr", "data-narration-state", "playing");
  cy.contains("button", "Auto-Play 80-Year Story").should("be.visible");
  cy.tick(520);
  cy.get(`${chronicle} [aria-current=true]`).should("have.attr", "aria-label", "2026");

  cy.get(homeHero).click().should("have.attr", "data-narration-state", "playing");
  cy.get(subsection).should("have.attr", "aria-pressed", "false");
  cy.get(control("chapter-2022-species")).click().should("have.attr", "data-narration-state", "unavailable");
  cy.get(homeHero).should("have.attr", "aria-pressed", "false");
  cy.then(() => {
    expect(media.instances).to.have.length(3);
    expect(media.instances.every((audio) => audio.paused)).to.equal(true);
  });
  cy.get("@speak").should("not.have.been.called");
});

it("releases the correct attempt on tab, same-chapter year, chapter and language changes", () => {
  const media = mockMedia();
  let resolveOld;
  let latePlaying;
  cy.then(() => {
    media.play = (audio) => {
      if (media.instances.length !== 1) return Promise.resolve();
      latePlaying = audio.onplaying;
      return new Promise((resolve) => { resolveOld = resolve; });
    };
  });
  mountPage(Home, available);
  cy.contains(`${chronicle} [role=tab]`, "In the community").click();
  cy.get(subsection).click().should("have.attr", "data-narration-state", "loading");
  cy.contains(`${chronicle} [role=tab]`, "On the land").click();
  cy.get(subsection).click().should("have.attr", "data-narration-state", "playing");
  cy.then(() => {
    latePlaying();
    resolveOld();
    expect(media.instances[0]).to.include({ paused: true, src: "" });
  });
  cy.get(subsection).should("have.attr", "data-narration-state", "playing");
  cy.get(`${chronicle} button[aria-label="2027"]`).click();
  cy.get(subsection).should("have.attr", "data-narration-state", "ready");
  cy.then(() => expect(media.instances[1]).to.include({ paused: true, src: "" }));

  cy.get(control("chapter-2022-title")).click().should("have.attr", "data-narration-state", "playing");
  cy.contains(`${chronicle} [role=tab]`, "In the community").click();
  cy.get(control("chapter-2022-title")).should("have.attr", "data-narration-state", "ready").click();
  cy.contains(`${chronicle} button`, "2035").click();
  cy.then(() => expect(media.instances[3]).to.include({ paused: true, src: "" }));
  cy.contains(`${chronicle} button`, "2022").click();
  cy.get(subsection).click().should("have.attr", "data-narration-state", "playing");
  cy.contains("button", "Switch to French").click();
  cy.get(subsection).should("have.attr", "data-narration-state", "ready");
  cy.then(() => expect(media.instances[4]).to.include({ paused: true, src: "" }));
  cy.get(subsection).click().should("have.attr", "data-narration-state", "playing");
  cy.then(() => expect(media.instances[5].src).to.equal("/audio/sections/chronicle_chapter-2022-people_fr.mp3"));
  cy.get("@speak").should("not.have.been.called");
});

it("ducks the About file only during active narration, restores on end and failure, and leaves muted audio stopped", () => {
  const media = mockMedia();
  const aboutIntro = "[data-cy=section-audio-about-intro]";
  let begin;
  cy.then(() => {
    media.play = ({ loop }) => loop ? Promise.resolve() : new Promise((resolve) => { begin = resolve; });
  });
  mountPage(About, available);
  cy.get("@audio").should("not.have.been.called");
  cy.contains("button", "Play Forest Sound").click();
  cy.then(() => expect(media.instances[0]).to.include({ volume: 0.15, loop: true, playCount: 1 }));
  cy.get(aboutIntro).click().should("have.attr", "data-narration-state", "loading");
  cy.then(() => {
    expect(media.instances[0].volume).to.equal(0.15);
    begin();
  });
  cy.get(aboutIntro).should("have.attr", "data-narration-state", "playing");
  cy.then(() => {
    expect(media.instances[0].volume).to.be.closeTo(0.03, 0.0001);
    media.instances[1].onended();
  });
  cy.get(aboutIntro).should("have.attr", "data-narration-state", "ready");
  cy.then(() => expect(media.instances[0].volume).to.equal(0.15));

  cy.get(aboutIntro).click();
  cy.then(() => begin());
  cy.get(aboutIntro).should("have.attr", "data-narration-state", "playing");
  cy.then(() => media.instances[2].onerror());
  cy.get(aboutIntro).should("have.attr", "data-narration-state", "unavailable");
  cy.then(() => expect(media.instances[0].volume).to.equal(0.15));

  cy.get(aboutIntro).click();
  cy.then(() => begin());
  cy.get(aboutIntro).should("have.attr", "data-narration-state", "playing");
  cy.contains("button", "Stop Forest Sound").click();
  cy.get(aboutIntro).click().should("have.attr", "data-narration-state", "ready");
  cy.then(() => expect(media.instances[0]).to.include({ paused: true, playCount: 1 }));
});

it("announces an unavailable ambient file and allows a retry", () => {
  const media = mockMedia();
  cy.then(() => { media.play = () => Promise.reject(new Error("missing file")); });
  mountPage(About, {});
  cy.contains("button", "Play Forest Sound").click().should("have.attr", "aria-pressed", "false");
  cy.contains("[role=status]", "The forest sound recording is unavailable.").should("be.visible");
  cy.contains("button", "Switch to French").click();
  cy.contains("[role=status]", "L’enregistrement des sons de la forêt est indisponible.").should("be.visible");
  cy.contains("button", "Jouer le son de la forêt").click();
  cy.get("@audio").should("have.been.calledTwice");
});

it("ducks the procedural soundscape through the output shared by wind and birds", () => {
  const media = mockMedia();
  const gains = [];
  cy.clock(0, ["setInterval", "clearInterval"]);
  cy.window().then((win) => {
    const connect = cy.stub();
    const parameter = () => ({
      value: 0, setValueAtTime() {}, setTargetAtTime() {},
      exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {},
    });
    const output = {
      sampleRate: 100,
      destination: {},
      createBuffer: (_, length) => ({ getChannelData: () => new Float32Array(length) }),
      createBufferSource: () => ({ connect() {}, start() {} }),
      createBiquadFilter: () => ({ connect() {}, frequency: parameter(), Q: parameter() }),
      createOscillator: () => ({ connect() {}, frequency: parameter(), start() {}, stop() {} }),
      createGain() {
        const node = { connect: connect.bind(null, gains.length), gain: parameter() };
        gains.push(node);
        return node;
      },
      close: cy.stub().resolves(),
    };
    cy.stub(win, "AudioContext").returns(output).as("soundscape");
    cy.wrap(output.close).as("close");
    cy.wrap(connect).as("connect");
  });
  mountPage(Home, available);
  cy.get("@soundscape").should("not.have.been.called");
  cy.contains("button", "Listen to Live Forest Wind").click();
  cy.then(() => expect(gains.map((node) => node.gain.value)).to.deep.equal([0.18, 1]));
  cy.get(homeHero).click().should("have.attr", "data-narration-state", "playing");
  cy.tick(3600);
  cy.get("@connect").should((connect) => {
    expect(connect).to.have.been.calledWith(0, gains[1]);
    expect(connect).to.have.been.calledWith(2, gains[1]);
    expect(gains[1].gain.value).to.equal(0.2);
  });
  cy.then(() => media.instances[0].onended());
  cy.get(homeHero).should("have.attr", "data-narration-state", "ready");
  cy.then(() => expect(gains[1].gain.value).to.equal(1));
  cy.contains("button", "Mute Forest Soundscape").click();
  cy.get(homeHero).click();
  cy.get("@soundscape").should("have.been.calledOnce");
  cy.get("@close").should("have.been.calledOnce");
});
