const narration = "button[data-narration-state]";
const chronicle = '[data-cy="year-chronicle-spotlight"]';
const chronicleButton = '[data-cy="chronicle-listen-btn"]';

function checkIconButtons(selector, count) {
  cy.get(selector).should("have.length", count).each(($button) => {
    const button = $button[0];
    const box = button.getBoundingClientRect();
    const icon = button.querySelector('svg[aria-hidden="true"][focusable="false"]');
    const viewport = button.ownerDocument.defaultView;
    expect(button.textContent.trim()).to.equal("");
    expect(button.getAttribute("aria-label")).to.be.a("string").and.not.be.empty;
    expect(button.type).to.equal("button");
    expect(box.width).to.be.at.least(44);
    expect(box.height).to.equal(box.width);
    expect(box.left).to.be.at.least(0);
    expect(box.right).to.be.at.most(viewport.innerWidth);
    expect(parseFloat(viewport.getComputedStyle(button).borderTopLeftRadius)).to.be.at.least(box.width / 2);
    expect(icon).to.exist;
    expect(icon.getBoundingClientRect().width).to.equal(20);
    expect(icon.getBoundingClientRect().height).to.equal(20);
  });
}

describe("Website narration buttons", () => {
  for (const [width, theme, focusColor, textColor] of [
    [1440, "light", "rgb(37, 99, 235)", "rgb(0, 0, 0)"],
    [320, "dark", "rgb(147, 197, 253)", "rgb(255, 244, 176)"],
  ]) {
    it(`preserves the selected Chronicle narration at ${width}px in ${theme} mode`, () => {
      cy.viewport(width, 900);
      cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500, body: {} });
      cy.intercept("GET", "/audio/sections/chronicle_chapter-2055-people_en.mp3", { statusCode: 404 }).as("missingPassage");
      cy.visit("/", {
        onBeforeLoad(win) {
          win.localStorage.setItem("theme", theme);
          win.localStorage.setItem("wc_selected_language", "en");
          cy.stub(win.speechSynthesis, "speak").as("speak");
        },
      });
      checkIconButtons(`main ${narration}`, 11);
      cy.document().its("documentElement").should((html) => {
        expect(html.scrollWidth).to.be.at.most(html.clientWidth);
      });
      cy.get(chronicleButton).should("have.css", "color", textColor);
      cy.get(`${chronicle} [role="tablist"]`).first().find('[role="tab"]').should("have.length", 6)
        .last().click({ scrollBehavior: "center" }).should("have.attr", "aria-selected", "true");
      cy.get(`${chronicle} button[aria-current="true"]`).should("have.attr", "aria-label", "2055");
      cy.contains(`${chronicle} [role="tab"]`, "In the community").click({ scrollBehavior: "center" })
        .should("have.attr", "aria-selected", "true");
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.get(chronicleButton).should("have.focus").and("have.css", "outline-width", "3px")
        .and("have.css", "outline-color", focusColor)
        .and("have.attr", "aria-label", "Read aloud: Old-Growth Acadian Forest & Wetland Harmony · In the community");
      cy.press(Cypress.Keyboard.Keys.SPACE);
      cy.wait("@missingPassage").its("response.statusCode").should("eq", 404);
      cy.get(chronicleButton).should("have.attr", "data-narration-state", "unavailable").and("have.text", "");
      cy.get(chronicleButton).should("have.attr", "data-section-audio-id", "section:chronicle:chapter-2055-people")
        .parent().find("[role=status]").should("have.text", "This section's audio recording is not ready yet.");
      cy.get(`${chronicle} [role="tabpanel"]`).should("not.be.empty");
      cy.contains("button", "Listen to Live Forest Wind").should(($button) => {
        expect($button).not.to.have.attr("data-narration-state");
      })
        .click({ scrollBehavior: "center" });
      cy.contains("button", "Mute Forest Soundscape").click().should("not.have.attr", "data-narration-state");
      cy.contains("button", "Auto-Play 80-Year Story").should("not.have.attr", "data-narration-state");
      cy.get("@speak").should("not.have.been.called");
      cy.get('#main-content button[data-cy^="section-audio-"]').should("have.length", 9)
        .each(($button) => expect($button).not.to.have.attr("aria-disabled"));
    });
  }

  it("standardizes existing French controls and keeps ambient sound and dialogs separate", () => {
    cy.viewport(390, 844);
    const started = [];
    cy.intercept("GET", "/audio/images/about_fr.mp3", { statusCode: 404 }).as("missingDescription");
    cy.intercept("GET", "/audio/forest-ambient.mp3", { statusCode: 404 }).as("missingAmbient");
    cy.visit("/about", {
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "fr");
        const nativePlay = win.HTMLMediaElement.prototype.play;
        cy.stub(win.HTMLMediaElement.prototype, "play").callsFake(function () {
          started.push({ media: this, src: this.src });
          return nativePlay.call(this);
        }).as("play");
        cy.stub(win.HTMLMediaElement.prototype, "pause").as("pause");
      },
    });
    checkIconButtons(`main ${narration}`, 14);
    cy.get('[data-cy="image-audio-button-about"]').should("have.attr", "aria-label",
      "Écouter la description de l'image: À propos de nous").click({ scrollBehavior: "center" });
    cy.get("@play").should("have.been.calledOnce");
    cy.wait("@missingDescription");
    cy.get('[data-cy="image-audio-unavailable-about"]').should("be.visible");
    cy.then(() => expect(started[0].src).to.match(/\/audio\/images\/about_fr\.mp3$/));
    cy.contains("button", "Jouer le son de la forêt").should(($button) => {
      expect($button).not.to.have.attr("data-narration-state");
    })
      .click({ scrollBehavior: "center" });
    cy.get("@play").should("have.been.calledTwice");
    cy.then(() => expect(started[1].src).to.match(/\/audio\/forest-ambient\.mp3$/));
    cy.wait("@missingAmbient");
    cy.contains("[role=status]", "L’enregistrement des sons de la forêt est indisponible.").should("be.visible");
    cy.contains("button", "Jouer le son de la forêt").should("have.attr", "aria-pressed", "false");
    cy.get("@pause").should((pause) => expect(pause.calledOn(started[1].media)).to.be.true);

    cy.viewport(320, 844);
    cy.visit("/ecosystem");
    checkIconButtons(`main ${narration}`, 10);
    cy.get('button[aria-label="Écouter cette section: Écosystème"]').should("be.visible");
    cy.document().its("documentElement").should((html) => {
      expect(html.scrollWidth).to.be.at.most(html.clientWidth);
    });
    cy.visit("/naturalburial");
    checkIconButtons(`main ${narration}`, 4);
    cy.get("[data-cy=card-image-button]").first().click({ scrollBehavior: "center" });
    cy.get("[data-cy=burial-dialog]").should("be.visible").find(narration).should("have.length", 1);
    cy.contains("button", "Fermer").click({ scrollBehavior: "center" });
    cy.get("[data-cy=burial-dialog]").should("not.exist");

    cy.intercept("**/cms-api/v2/images/*", { items: [] });
    for (const route of ["/gallery", "/contacts"]) {
      cy.visit(route);
      cy.get(`main ${narration}`).should("have.length", 1);
    }
    cy.visit("/trees");
    cy.get(`main ${narration}`).should("not.exist");
  });

  it("keeps the nearby Map point visible and shows the shared unavailable feedback", () => {
    cy.viewport(390, 844);
    cy.intercept("https://*.tile.openstreetmap.org/**", { statusCode: 204 });
    cy.intercept("GET", "/audio/sections/map_trailhead_en.mp3", { statusCode: 404 }).as("missingLandmark");
    cy.visit("/map", {
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "en");
        cy.stub(win.navigator.geolocation, "watchPosition").callsFake((success) => {
          success({ coords: { latitude: 44.626556, longitude: -63.923382 } });
          return 1;
        }).as("gpsWatch");
        cy.stub(win.navigator.geolocation, "clearWatch").as("clearGps");
        cy.stub(win.speechSynthesis, "speak").as("speak");
      },
    });
    cy.get(`main ${narration}`).should("not.exist");
    cy.contains("button", "YOU ARE HERE").click({ scrollBehavior: "center" });
    checkIconButtons(`main ${narration}`, 1);
    cy.get("@gpsWatch").should("have.been.calledOnce");
    cy.get('[data-cy="map-nearby-info"]')
      .should("be.visible")
      .find("h2")
      .should("have.text", "Trailhead");
    cy.get('[data-cy="map-poi-narration"]').should("have.attr", "aria-label", "Read aloud: Trailhead")
      .click();
    cy.wait("@missingLandmark").its("response.statusCode").should("eq", 404);
    cy.get('[data-cy="map-poi-narration"]').should("have.attr", "data-narration-state", "unavailable")
      .parent().find("[role=status]").should("have.text", "This section's audio recording is not ready yet.");
    cy.get("@speak").should("not.have.been.called");
  });
});
