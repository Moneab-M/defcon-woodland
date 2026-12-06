const pages = ["/", "/about", "/ecosystem", "/naturalburial", "/gallery", "/contacts", "/map", "/trees", "/trees/red-maple-1"];

describe("Rooted responsive and accessibility release checks", () => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    it(`fits all primary routes and a Talking Trees story at ${width}px`, () => {
      cy.viewport(width, 900);
      cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 503 });
      cy.intercept("GET", "https://*.tile.openstreetmap.org/**", { statusCode: 204 });
      cy.intercept("GET", "**/cms-api/v2/images/**", { body: { items: [] } });
      const theme = width === 390 || width === 1024 ? "dark" : "light";
      const language = [320, 390, 1024].includes(width) ? "fr" : "en";
      const color = theme === "dark" ? "rgb(255, 244, 176)" : "rgb(0, 0, 0)";
      for (const path of pages) {
        cy.visit(path, {
          onBeforeLoad(win) {
            win.localStorage.setItem("wc_selected_language", language);
            win.localStorage.setItem("theme", theme);
          },
        });
        cy.get("main h1").should("be.visible").and("have.css", "color", color);
        cy.document().should((doc) => {
          const { clientWidth, scrollWidth, lang } = doc.documentElement;
          const outside = [...doc.querySelectorAll("main *, footer *, header *")].filter(el => {
            if (el.closest(".leaflet-container")) return false;
            const box = el.getBoundingClientRect();
            return box.width > 0 && box.right > clientWidth + 1;
          }).slice(0, 6).map(el => el.getAttribute("data-cy") || el.tagName);
          expect(scrollWidth, `${path}: ${outside.join(", ")}`).to.be.at.most(clientWidth);
          expect(lang).to.equal(language);
          const style = doc.defaultView.getComputedStyle(doc.body);
          expect(parseFloat(style.fontSize)).to.be.at.least(18);
          expect(style.fontFamily).to.contain("Calibri");
          expect(style.fontWeight).to.equal("400");
        });
        cy.get('[data-cy="settings-button"]').should(($button) => {
          const { width, height } = $button[0].getBoundingClientRect();
          expect(width).to.be.at.least(44);
          expect(height).to.be.at.least(44);
        });
      }
    });
  }
});
