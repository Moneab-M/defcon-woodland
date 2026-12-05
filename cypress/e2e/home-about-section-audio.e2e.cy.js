const pages = {
  home: ["hero", "conservation", "sustainable", "wildlife", "what-we-do", "featured-yellow-birch"],
  about: [
    "about", "mission", "vision", "intro",
    "spotlight-red-maple", "spotlight-chickadee", "spotlight-deer", "spotlight-fern",
    "timeline-early", "timeline-growth", "timeline-today",
  ],
};
const messages = {
  en: "This section's audio recording is not ready yet.",
  fr: "L'enregistrement audio de cette section n'est pas encore prêt.",
};

describe("Home and About narration with the default publishing registry", () => {
  for (const [page, sections] of Object.entries(pages)) {
    it(`shows localized unavailable feedback for all ${page} sections and serves no staged MP3s`, () => {
      cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500, body: {} });
      cy.visit(page === "home" ? "/" : "/about", {
        onBeforeLoad(win) {
          win.localStorage.setItem("wc_selected_language", "en");
          cy.spy(win.HTMLMediaElement.prototype, "play").as("nativePlay");
          cy.spy(win.speechSynthesis, "speak").as("speak");
        },
      });
      for (const language of ["en", "fr"]) {
        cy.get(`[data-cy="language-option-${language}"]`).click();
        cy.get(`[data-cy^="section-audio-${page}-"]`).should("have.length", sections.length);
        for (const section of sections) {
          const selector = `[data-cy="section-audio-${page}-${section}"]`;
          cy.get(selector).should("have.attr", "aria-disabled", "true");
          cy.get(selector).parent().find('[role="status"]').should("be.visible").and("have.text", messages[language]);
          cy.get(selector).focus();
          cy.press(Cypress.Keyboard.Keys.SPACE);
          for (const directory of ["audio/sections", "local-audio/sections"]) {
            cy.request({
              url: `/${directory}/${page}_${section}_${language}.mp3`,
              headers: { Accept: "audio/mpeg" },
              failOnStatusCode: false,
            }).then(({ status, headers }) => {
              expect(status).to.be.oneOf([403, 404]);
              expect(headers["content-type"] || "").not.to.match(/^audio\//);
            });
          }
        }
      }
      cy.get("@nativePlay").should("not.have.been.called");
      cy.get("@speak").should("not.have.been.called");
    });
  }
});
