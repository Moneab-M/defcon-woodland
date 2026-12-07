const treeIds = ["yellow-birch-1", "red-maple-1", "red-spruce-1", "white-pine-1"];
const species = ["yellowBirch", "redMaple", "redSpruce", "whitePine"];
const birch = [44.62464, -63.920329];
const beyond = [44.62474, -63.920329];
const trailhead = [44.626556, -63.923382];
const art = (tree = "yellowBirch") => cy.get(`[data-cy=tree-character-${tree}]`);
const button = "[data-cy=tree-audio-button]";

function visit(path, language, setup) {
  cy.viewport(1280, 930);
  cy.intercept("GET", "**/*.tile.openstreetmap.org/**", { statusCode: 204 });
  const attempts = [];
  cy.visit(path, {
    timeout: 60000,
    onBeforeLoad(win) {
      win.localStorage.setItem("wc_selected_language", language);
      cy.spy(win.speechSynthesis, "speak").as("speak");
      const nativePlay = win.HTMLMediaElement.prototype.play;
      cy.stub(win.HTMLMediaElement.prototype, "play").callsFake(function () {
        attempts.push({ media: this, initialSrc: this.src });
        return nativePlay.call(this);
      }).as("nativePlay");
      setup?.(win);
    },
  });
  return attempts;
}

function playing(attempts, file, count) {
  cy.wrap(attempts, { timeout: 15000 }).should((items) => {
    expect(items).to.have.length(count);
    const current = items.at(-1);
    expect(current.initialSrc).to.include(file);
    expect(current.media.error).to.equal(null);
    expect(current.media.paused).to.equal(false);
    expect(current.media.currentTime).to.be.greaterThan(0.12);
  });
}

function setSlider(selector, value) {
  cy.get(selector).then(($input) => {
    const input = $input[0];
    const win = input.ownerDocument.defaultView;
    Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, "value").set.call(input, value);
    input.dispatchEvent(new win.Event("input", { bubbles: true }));
  });
  cy.get(selector).should("have.value", String(value));
}

for (const language of ["en", "fr"]) {
  for (const [index, tree] of treeIds.entries()) {
    it(`plays the native ${language} first-person recording for ${tree}`, () => {
      const attempts = visit(`/trees/${tree}`, language);
      cy.get("@nativePlay").should("not.have.been.called");
      cy.get(button, { timeout: 12000 }).click({ scrollBehavior: "center" });
      playing(attempts, `/local-audio/trees/${tree}_${language}.mp3`, 1);
      art(species[index]).should("have.attr", "data-gesture", "speaking");
      cy.get("[data-cy=tree-audio-pause]").click();
      art(species[index]).should("have.attr", "data-gesture", "paused");
      cy.wrap(attempts).should((items) => expect(items[0].media.paused).to.equal(true));
      cy.get("@speak").should("not.have.been.called");
    });
  }
}

it("resumes, replays, adjusts volume, celebrates native completion, and releases audio on language and route changes", () => {
  const attempts = visit("/trees/yellow-birch-1", "en");
  cy.get(button).click();
  playing(attempts, "yellow-birch-1_en.mp3", 1);
  setSlider("[data-cy=tree-audio-volume]", 0.35);
  cy.wrap(attempts).should((items) => expect(items[0].media.volume).to.be.closeTo(0.35, 0.001));
  cy.get("[data-cy=tree-audio-pause]").click();
  art().should("have.attr", "data-gesture", "paused");
  cy.get("[data-cy=tree-audio-pause]").should("have.text", "Resume").click();
  playing(attempts, "yellow-birch-1_en.mp3", 2);
  cy.then(() => expect(attempts[1].media).to.equal(attempts[0].media));
  art().should("have.attr", "data-gesture", "speaking");
  cy.get("[data-cy=tree-audio-replay]").click();
  playing(attempts, "yellow-birch-1_en.mp3", 3);
  cy.then(() => {
    expect(attempts[2].media).not.to.equal(attempts[1].media);
    expect(attempts[1].media.getAttribute("src")).to.equal(null);
    const media = attempts[2].media;
    media.currentTime = media.duration - 0.08;
  });
  art().should("have.attr", "data-gesture", "complete");
  cy.get("[data-cy=tree-story-complete]").should("include.text", "end of my story");
  art().should("have.attr", "data-gesture", "idle");
  cy.get(button).click();
  playing(attempts, "yellow-birch-1_en.mp3", 4);
  cy.get("[data-cy=language-option-fr]").click();
  cy.then(() => expect(attempts[3].media.getAttribute("src")).to.equal(null));
  cy.get(button).click();
  playing(attempts, "yellow-birch-1_fr.mp3", 5);
  cy.get("[data-cy=tree-back-link]").click({ scrollBehavior: "center" });
  cy.location("pathname").should("eq", "/trees");
  cy.then(() => expect(attempts[4].media.getAttribute("src")).to.equal(null));
  cy.get("@speak").should("not.have.been.called");
});

it("leaves the character silent when the native media request fails", () => {
  cy.intercept("GET", "/local-audio/trees/red-maple-1_fr.mp3", { statusCode: 404 }).as("missing");
  visit("/trees/red-maple-1", "fr");
  cy.get(button).click();
  cy.wait("@missing");
  cy.get("[data-cy=tree-audio-unavailable]").should("include.text", "Tu peux lire son histoire");
  art("redMaple").should("have.attr", "data-gesture", "idle");
  cy.get("[data-cy=tree-story-complete]").should("be.empty");
  cy.get("@speak").should("not.have.been.called");
});

it("starts the native forest sound only on request, ducks and restores it, and closes without restarting it", () => {
  const gains = [];
  const attempts = visit("/trees/yellow-birch-1", "en", (win) => {
    const Original = win.AudioContext;
    cy.stub(win, "AudioContext").callsFake(() => {
      const context = new Original();
      const createGain = context.createGain.bind(context);
      cy.stub(context, "createGain").callsFake(() => {
        const gain = createGain();
        gains.push(gain);
        return gain;
      });
      cy.spy(context, "close").as("ambientClose");
      return context;
    }).as("ambientContext");
  });
  cy.get("@ambientContext").should("not.have.been.called");
  cy.get("[data-cy=tree-ambient]").click().should("have.attr", "aria-pressed", "true");
  setSlider("[data-cy=tree-ambient-volume]", 0.65);
  cy.wrap(gains).should((items) => expect(items[1].gain.value).to.be.closeTo(0.65, 0.001));
  cy.get(button).click();
  playing(attempts, "yellow-birch-1_en.mp3", 1);
  cy.wrap(gains).should((items) => expect(items[1].gain.value).to.be.closeTo(0.13, 0.001));
  cy.get("[data-cy=tree-audio-pause]").click();
  cy.wrap(gains).should((items) => expect(items[1].gain.value).to.be.closeTo(0.65, 0.001));
  cy.get("[data-cy=tree-ambient]").click().should("have.attr", "aria-pressed", "false");
  cy.get("[data-cy=tree-audio-pause]").click();
  playing(attempts, "yellow-birch-1_en.mp3", 2);
  cy.get("@ambientClose").should("have.been.calledOnce");
  cy.get("@ambientContext").should("have.been.calledOnce");
  cy.get("[data-cy=tree-ambient]").should("have.attr", "aria-pressed", "false").click();
  cy.get("[data-cy=tree-back-link]").click({ scrollBehavior: "center" });
  cy.get("@ambientContext").should("have.been.calledTwice");
});

function simulatedGps(win) {
  cy.stub(win.navigator.geolocation, "watchPosition").callsFake((success, error) => {
    win.testGps = { success, error };
    return 501;
  }).as("watch");
  cy.stub(win.navigator.geolocation, "clearWatch").as("clearWatch");
}
function position([latitude, longitude]) {
  cy.window().then((win) => win.testGps.success({ coords: { latitude, longitude } }));
}
function startTrail() {
  cy.get("[data-cy=trail-start]").click();
  cy.get("@watch").should("have.been.calledOnce");
}

it("plays the proximity story once, keeps it out of range, and releases GPS and audio on exit", () => {
  const attempts = visit("/map", "en", simulatedGps);
  cy.get("@nativePlay").should("not.have.been.called");
  cy.get("@watch").should("not.have.been.called");
  startTrail();
  cy.get("@nativePlay").should("have.been.calledOnce");
  cy.then(() => expect(attempts[0].initialSrc).to.match(/^data:audio\/wav/));
  position(beyond);
  cy.get("[data-cy=trail-story]").should("not.exist");
  position(birch);
  playing(attempts, "yellow-birch-1_en.mp3", 2);
  cy.get("[data-cy=trail-tree-scene]").should("be.visible");
  art().should("have.attr", "data-gesture", "speaking");
  position(beyond);
  art().should("have.attr", "data-gesture", "speaking");
  position(birch);
  cy.get("@nativePlay").should("have.been.calledTwice");

  cy.get("[data-cy=trail-pause]").click();
  art().should("have.attr", "data-gesture", "paused");
  cy.get("[data-cy=trail-pause]").should("have.text", "Resume").click();
  playing(attempts, "yellow-birch-1_en.mp3", 3);
  setSlider("[data-cy=trail-volume]", 0.45);
  cy.wrap(attempts).should((items) => expect(items[2].media.volume).to.be.closeTo(0.45, 0.001));
  cy.get("[data-cy=trail-stop]").click();
  position(beyond);
  position(birch);
  cy.get("@nativePlay").should("have.callCount", 3);
  cy.get("[data-cy=trail-replay]").click();
  playing(attempts, "yellow-birch-1_en.mp3", 4);
  cy.get("[data-cy=trail-exit]").click();
  cy.get("[data-cy=trail-start]").should("have.focus");
  cy.get("@clearWatch").should("have.been.calledWith", 501);
  cy.then(() => expect(attempts[3].media.getAttribute("src")).to.equal(null));
  cy.get("@speak").should("not.have.been.called");
});

it("queues optional landmark narration only if the landmark remains nearby", () => {
  const attempts = visit("/map", "en", simulatedGps);
  cy.get("[data-cy=trail-landmarks]").check();
  startTrail();
  position(birch);
  playing(attempts, "yellow-birch-1_en.mp3", 2);
  position(trailhead);
  position(beyond);
  cy.then(() => {
    const media = attempts[1].media;
    media.currentTime = media.duration - 0.05;
  });
  art().should("have.attr", "data-gesture", "complete");
  cy.get("@nativePlay").should("have.been.calledTwice");
  position(trailhead);
  playing(attempts, "map_trailhead_en.mp3", 3);
  cy.get("[data-cy=trail-story]").should("include.text", "Trailhead");
  cy.get("[data-cy=trail-tree-scene]").should("not.exist");
});

it("offers manual replay after autoplay rejection and keeps the GPS denial fallback", () => {
  visit("/map", "fr", (win) => {
    simulatedGps(win);
    const play = win.HTMLMediaElement.prototype.play;
    play.onSecondCall().rejects(new win.DOMException("Blocked autoplay", "NotAllowedError"));
  });
  startTrail();
  position(birch);
  cy.get("[data-cy=trail-playback-state]").should("include.text", "Lecture indisponible");
  art().should("not.have.attr", "data-gesture", "speaking");
  cy.get("[data-cy=trail-replay]").click();
  art().should("have.attr", "data-gesture", "speaking");
  cy.window().then((win) => win.testGps.error({ code: 1 }));
  cy.get("[data-cy=location-fallback-list]").should("be.visible");
  cy.get("[data-cy=trail-start]").should("be.visible");
  cy.get("@clearWatch").should("have.been.calledWith", 501);
  cy.get("@speak").should("not.have.been.called");
});

it("keeps regular Map mode manual and uses the existing nearest-point recording", () => {
  const attempts = visit("/map", "en", simulatedGps);
  cy.contains("button", "YOU ARE HERE").click();
  cy.get("@watch").should("have.been.calledOnce");
  position(trailhead);
  cy.contains("[data-cy=map-nearby-info]", "Trailhead").should("be.visible");
  cy.get("[data-cy=trail-story]").should("not.exist");
  cy.get("@nativePlay").should("not.have.been.called");
  cy.get("[data-cy=map-poi-narration]").click();
  playing(attempts, "map_trailhead_en.mp3", 1);
  cy.get("[data-cy=map-stop-location]").click();
  cy.get("@clearWatch").should("have.been.calledWith", 501);
  cy.get("[data-cy=map-nearby-info]").should("not.exist");
  cy.then(() => expect(attempts[0].media.getAttribute("src")).to.equal(null));
});
