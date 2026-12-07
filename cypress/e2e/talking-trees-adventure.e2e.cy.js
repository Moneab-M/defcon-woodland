/**
 * Production Talking Trees artwork, motion, narration and responsive controls.
 * Final release regression updates: Sharwen Ahmed (DEFCON)
 * COTS: Cypress (https://docs.cypress.io/)
 */
const characters = [
  ["yellow-birch-1", "yellowBirch"],
  ["red-maple-1", "redMaple"],
  ["red-spruce-1", "redSpruce"],
  ["white-pine-1", "whitePine"],
];

function visit(path, language, theme, width, height, reducedMotion) {
  cy.viewport(width, height);
  cy.visit(path, {
    onBeforeLoad(win) {
      win.localStorage.setItem("wc_selected_language", language);
      win.localStorage.setItem("theme", theme);
      if (reducedMotion !== undefined) {
        const matchMedia = win.matchMedia.bind(win);
        cy.stub(win, "matchMedia").callsFake((query) => query === "(prefers-reduced-motion: reduce)"
          ? { matches: reducedMotion, addEventListener() {}, removeEventListener() {} }
          : matchMedia(query));
      }
      cy.spy(win.speechSynthesis, "speak").as("speech");
      cy.spy(win.HTMLMediaElement.prototype, "play").as("play");
    },
  });
}

function noHorizontalOverflow() {
  cy.document().its("documentElement").should((html) => {
    const outside = [...html.querySelectorAll("main *, header *")].filter((node) => {
      const box = node.getBoundingClientRect();
      return box.width > 0 && box.right > html.clientWidth + 1;
    }).slice(0, 8).map((node) => node.getAttribute("data-cy") || node.classList.toString());
    expect(html.scrollWidth, outside.join(" | ")).to.be.at.most(html.clientWidth);
  });
}

function captureScene(name) {
  // The screenshot may be stitched across scroll positions. Keep the global
  // header in document flow and hide the floating site settings during capture.
  cy.document().then((doc) => {
    const style = doc.createElement("style");
    style.id = "scene-capture-style";
    style.textContent = ".woodland-header { position: static !important; } .woodland-settings-toggle { visibility: hidden !important; }";
    doc.head.append(style);
    doc.activeElement?.blur();
  });
  cy.get(".tree-adventure").screenshot(name, { disableTimersAndAnimations: false });
  cy.document().then((doc) => doc.getElementById("scene-capture-style")?.remove());
}

for (const [id, species] of characters) {
  it(`renders the ${id} desktop scene with readable light-mode controls`, () => {
    visit(`/trees/${id}`, "en", "light", 1440, 1080);
    cy.get(`[data-cy=tree-character-${species}]`).should("be.visible");
    cy.get("[data-cy=tree-scene]").should("be.visible");
    cy.get(".tree-dialogue").should("have.css", "color", "rgb(0, 0, 0)");
    cy.document().its("body").should(($body) => {
      expect(Number.parseFloat(getComputedStyle($body).fontSize)).to.be.at.least(18);
    });
    noHorizontalOverflow();
    cy.get("@play").should("not.have.been.called");
    cy.get("[data-cy=tree-topic-habitat]").click().should("have.attr", "aria-pressed", "true");
    cy.get("@play").should("have.been.calledOnce");
    cy.get("[data-cy=tree-motion]").uncheck();
    cy.get(`[data-cy=tree-character-${species}]`).should("have.attr", "data-motion", "off");
    cy.viewport(1180, 900);
    noHorizontalOverflow();
    cy.scrollTo("top");
    captureScene(`talking-trees-${id}-desktop`);
    cy.get("@play").should("have.been.calledOnce");
    cy.get("@speech").should("not.have.been.called");
  });
}

it("fits the French dark-mode adventure and controls at 390 px", () => {
  visit("/trees/red-maple-1", "fr", "dark", 390, 1000);
  cy.get("[data-cy=tree-character-redMaple]").should("be.visible");
  cy.get(".tree-dialogue").should("have.css", "color", "rgb(255, 244, 176)");
  noHorizontalOverflow();
  cy.get("[data-cy=tree-topic-fun-fact]").click().should("include.text", "quelque chose d’amusant");
  cy.get("[data-cy=tree-topic-response]").should("include.text", "hélicoptère");
  cy.get("[data-cy=tree-motion]").uncheck();
  cy.get("[data-cy=tree-scene]").should("have.attr", "data-motion", "off");
  cy.scrollTo("top");
  captureScene("talking-trees-red-maple-mobile-dark");
});

it("keeps the French Talking Trees roster and recording failure usable on mobile", () => {
  cy.intercept("GET", "/audio/trees/white-pine-1_fr.mp3", { statusCode: 404 }).as("missingStory");
  visit("/trees", "fr", "light", 320, 850);
  noHorizontalOverflow();
  cy.get("a[data-cy^=tree-link-]").should("have.length", 4);
  cy.get("[data-cy=tree-link-white-pine-1]").click();
  cy.location("pathname").should("eq", "/trees/white-pine-1");
  cy.get("[data-cy=tree-feature-foliage]").should("have.text", "Aiguilles").click();
  cy.get("[data-cy=tree-feature-text]").should("include.text", "faisceaux de cinq");
  cy.get("[data-cy=tree-audio-button]").should("not.have.attr", "aria-disabled");
  cy.get("[data-cy=tree-audio-button]").click();
  cy.wait("@missingStory");
  cy.get("[data-cy=tree-audio-status]").should("include.text", "Tu peux lire son histoire");
  cy.get("@play").should("have.been.calledOnce");
  for (const path of [
    "/local-audio/trees/white-pine-1_fr.mp3",
    "/local-audio/sections/home_hero_en.mp3", "/src/assets/review/yellow-birch-bark.jpg",
  ]) {
    cy.request({ url: path, failOnStatusCode: false, encoding: "binary" }).should((response) => {
      expect(response.headers["content-type"] || "").not.to.match(/^(audio|image)\//);
      expect(response.body).not.to.include("ID3");
    });
  }
  cy.get("@speech").should("not.have.been.called");
});

for (const language of ["en", "fr"]) {
  for (const reducedMotion of [true, false]) {
    it(`fits the adventure at every release width (${language}, motion ${reducedMotion ? "off" : "on"})`, () => {
      visit("/trees/red-spruce-1", language, "light", 320, 900, reducedMotion);
      cy.get("[data-cy=tree-scene]").should("have.attr", "data-motion", reducedMotion ? "off" : "on");
      cy.get(".tree-scenery-drift").should("have.css", "animation-name",
        reducedMotion ? "none" : "tree-scene-drift");
      cy.get("[data-cy=tree-feature-foliage]").click().should("have.attr", "aria-pressed", "true");
      for (const width of [320, 390, 768, 1024, 1440]) {
        cy.viewport(width, 900);
        noHorizontalOverflow();
        cy.get("[data-cy=tree-wave]").should("be.visible");
      }
      cy.get("@play").should("not.have.been.called");
    });
  }
}
