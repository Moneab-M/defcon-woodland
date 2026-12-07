const pages = {
  home: ["hero", "conservation", "sustainable", "wildlife", "what-we-do", "featured-yellow-birch"],
  about: [
    "about", "mission", "vision", "intro",
    "spotlight-red-maple", "spotlight-chickadee", "spotlight-deer", "spotlight-fern",
    "timeline-early", "timeline-growth", "timeline-today",
  ],
};
describe("Home and About production narration", () => {
  for (const [page, sections] of Object.entries(pages)) {
    it(`offers bilingual ${page} recordings and excludes the local audio directory`, () => {
      cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 503 });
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
          const stem = `${page}_${section}_${language}.mp3`;
          cy.get(`[data-cy="section-audio-${page}-${section}"]`).should(($button) => {
            expect($button).not.to.have.attr("aria-disabled");
            expect($button).to.have.attr("data-narration-state", "ready");
          });
          cy.request({ url: `/audio/sections/${stem}`, headers: { Range: "bytes=0-255" }, encoding: "binary" })
            .should(({ status, headers, body }) => {
              expect(status).to.equal(206);
              expect(headers["content-type"]).to.match(/^audio\//);
              expect(body).to.have.length(256);
              expect(body).not.to.include("<!doctype");
            });
          cy.request({
            url: `/local-audio/sections/${stem}`,
            headers: { Accept: "audio/mpeg" },
            failOnStatusCode: false,
          }).should(({ status, headers }) => {
            expect(status).to.equal(404);
            expect(headers["content-type"] || "").not.to.match(/^audio\//);
          });
        }
      }
      cy.get("@nativePlay").should("not.have.been.called");
      cy.get("@speak").should("not.have.been.called");
    });
  }
});
