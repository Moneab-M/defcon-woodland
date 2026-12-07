const sections = {
  home: ["hero", "conservation", "sustainable", "wildlife"],
  about: ["about", "mission", "vision"],
};
// Container durations from the Phase 2 audit, in seconds.
const storyDurations = {
  "spotlight-red-maple": { en: 2.883, fr: 3.950 },
  "spotlight-chickadee": { en: 3.125, fr: 3.799 },
  "spotlight-deer": { en: 3.252, fr: 3.085 },
  "spotlight-fern": { en: 2.852, fr: 4.270 },
  "timeline-early": { en: 6.373, fr: 7.985 },
  "timeline-growth": { en: 6.725, fr: 6.749 },
  "timeline-today": { en: 5.999, fr: 6.280 },
};
const control = (page, section) => cy.get(`[data-cy="section-audio-${page}-${section}"]`);
const pathFor = (page, section, language) => `/local-audio/sections/${page}_${section}_${language}.mp3`;

function visitSite(language) {
  cy.viewport(1366, 900);
  cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500, body: {} });
  cy.visit("/", {
    onBeforeLoad(win) {
      win.localStorage.setItem("wc_selected_language", language);
      cy.spy(win.HTMLMediaElement.prototype, "play").as("nativePlay");
      cy.spy(win.speechSynthesis, "speak").as("speak");
    },
  });
}

function play(page, section, language, index, expectedDuration) {
  control(page, section).should("not.have.attr", "aria-disabled");
  control(page, section).click({ scrollBehavior: "center" }).should("have.attr", "aria-pressed", "true");
  cy.get("@nativePlay", { timeout: 10000 }).should((spy) => {
    expect(spy.callCount).to.equal(index + 1);
    const media = spy.getCall(index).thisValue;
    expect(media.tagName).to.equal("AUDIO");
    expect(new URL(media.currentSrc).pathname).to.equal(pathFor(page, section, language));
    expect(media.error).to.equal(null);
    expect(media.paused).to.equal(false);
    expect(media.readyState).to.be.gte(2);
    if (expectedDuration === undefined) {
      expect(media.duration).to.be.within(7, 15);
    } else {
      expect(media.duration).to.be.closeTo(expectedDuration, 0.15);
    }
    expect(media.currentTime, "decoded audio advances in the browser").to.be.greaterThan(0.2);
  });
}

function released(index) {
  cy.get("@nativePlay").should((spy) => {
    const media = spy.getCall(index).thisValue;
    expect(media.paused).to.equal(true);
    expect(media.getAttribute("src")).to.equal(null);
    expect(media.currentTime).to.equal(0);
  });
}

function navigate(path) {
  cy.get(`header nav ul:visible a[href="${path}"]`).click();
  cy.location("pathname").should("eq", path);
}

describe("Home and About opt-in native MP3 playback", () => {
  for (const language of ["en", "fr"]) {
    it(`decodes and advances all seven ${language} MP3s and releases each previous stream`, () => {
      visitSite(language);
      cy.request({ url: pathFor("home", "hero", language), headers: { Range: "bytes=0-1023" }, encoding: "binary" })
        .should(({ status, headers, body }) => {
          expect(status).to.equal(206);
          expect(headers["content-type"]).to.match(/^audio\/mpeg\b/);
          expect(body).to.have.length(1024);
        });
      sections.home.forEach((section, index) => {
        play("home", section, language, index);
        if (index > 0) released(index - 1);
      });
      navigate("/about");
      released(3);
      sections.about.forEach((section, index) => {
        play("about", section, language, index + 4);
        if (index > 0) released(index + 3);
      });
      control("about", "vision").click().should("have.attr", "aria-pressed", "false");
      released(6);
      cy.get("@speak").should("not.have.been.called");
    });

    it(`decodes and advances all seven ${language} About Story MP3s and shares playback with the main sections`, () => {
      visitSite(language);
      navigate("/about");
      play("about", "vision", language, 0);
      Object.entries(storyDurations).forEach(([section, durations], index) => {
        cy.request({
          url: pathFor("about", section, language),
          headers: { Range: "bytes=0-1023" },
          encoding: "binary",
        }).should(({ status, headers, body }) => {
          expect(status).to.equal(206);
          expect(headers["content-type"]).to.match(/^audio\/mpeg\b/);
          expect(body).to.have.length(1024);
        });
        play("about", section, language, index + 1, durations[language]);
        released(index);
      });
      play("about", "vision", language, 8);
      released(7);
      play("about", "timeline-today", language, 9, storyDurations["timeline-today"][language]);
      released(8);
      navigate("/");
      released(9);
      cy.get("@speak").should("not.have.been.called");
    });
  }

  it("stops on a language change, restarts on the selected recording and stops when leaving About", () => {
    visitSite("en");
    play("home", "hero", "en", 0);
    cy.get('[data-cy="language-option-fr"]').click();
    control("home", "hero").should("have.attr", "aria-pressed", "false");
    released(0);
    play("home", "hero", "fr", 1);
    control("home", "hero").click().should("have.attr", "aria-pressed", "false");
    released(1);
    play("home", "hero", "fr", 2);
    cy.get("@nativePlay").then((spy) => {
      expect(spy.getCall(2).thisValue).not.to.equal(spy.getCall(1).thisValue);
    });
    navigate("/about");
    released(2);
    play("about", "mission", "fr", 3);
    cy.get('[data-cy="language-option-en"]').click();
    control("about", "mission").should("have.attr", "aria-pressed", "false");
    released(3);
    play("about", "mission", "en", 4);
    navigate("/");
    released(4);
    cy.get("@speak").should("not.have.been.called");
  });

  it("announces a missing real-media response in French without browser speech", () => {
    visitSite("fr");
    navigate("/about");
    cy.intercept("GET", pathFor("about", "about", "fr"), { statusCode: 404 }).as("missing");
    control("about", "about").click();
    cy.wait("@missing").its("response.statusCode").should("eq", 404);
    control("about", "about").parent().find('[role="status"]').should("be.visible")
      .and("have.text", "L'enregistrement audio de cette section n'est pas encore prêt.");
    control("about", "about").should("have.attr", "aria-pressed", "false");
    released(0);
    cy.get("@speak").should("not.have.been.called");
  });
});
