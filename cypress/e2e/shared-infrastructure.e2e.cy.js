const publicPages = [
  ["/", "home", "Home", "Accueil"],
  ["/about", "about", "About", "À propos"],
  ["/ecosystem", "ecosystem", "Ecosystem", "Écosystème"],
  ["/gallery", "gallery", "Gallery", "Galerie"],
  ["/naturalburial", "natural-burial", "Natural Burial", "Inhumation naturelle"],
  ["/map", "map", "Map", "Carte"],
  ["/contacts", "contact", "Contact", "Contact"],
];

const title = (name) => `${name} | Woodland Conservation Area`;
const language = (code) => cy.get(`[data-cy="language-option-${code}"]`);
const main = "#main-content";

describe("Rooted shared infrastructure", () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.intercept("https://*.tile.openstreetmap.org/**", { statusCode: 204 });
    cy.intercept("http://127.0.0.1:8001/cms-api/v2/images/*", { items: [] });
  });

  it("navigates the seven public pages through the Rooted header in both languages", () => {
    cy.visit("/");
    for (const [path, page, en] of publicPages) {
      cy.get(`header nav li a[href="${path}"]:visible`)
        .should("have.length", 1).click().should("have.attr", "aria-current", "page");
      cy.get(`${main} [data-cy="${page}-page"]`).should("be.visible");
      cy.get(`${main} h1`).should("be.visible");
      cy.title().should("eq", title(en));
    }
    language("fr").click();
    cy.get('[data-cy="language-status"]').should("contain.text", "Les bois parlent maintenant français.");
    cy.get('header nav[aria-label="Navigation principale"]').should("be.visible");
    cy.get('[data-cy="language-selector"]').should("have.attr", "aria-label", "Langue");
    for (const [path, page, , fr] of publicPages) {
      cy.get(`header nav li a[href="${path}"]:visible`).should("have.text", fr).click();
      cy.get(`${main} [data-cy="${page}-page"]`).should("be.visible");
      cy.title().should("eq", title(fr));
    }
    cy.document().its("documentElement").should("have.attr", "lang", "fr");
  });

  for (const [path, page, , fr] of [
    ...publicPages,
    ["/NaturalBurial", "natural-burial", "", "Inhumation naturelle"],
    ["/natural-burial/", "natural-burial", "", "Inhumation naturelle"],
  ]) {
    it(`opens ${path} directly in the saved language with one main landmark`, () => {
      cy.visit(path, {
        onBeforeLoad(win) { win.localStorage.setItem("wc_selected_language", "fr"); },
      });
      cy.get("main").should("have.length", 1);
      cy.get(`${main} [data-cy="${page}-page"]`).should("be.visible");
      cy.title().should("eq", title(fr));
      cy.get('[data-cy="language-status"]').should("be.empty");
    });
  }

  // Verify language switching through the real production header.
  for (const width of [320, 1440]) {
    for (const [path, page, en, fr] of publicPages.filter(
      ([path]) => ["/", "/contacts", "/gallery", "/naturalburial"].includes(path)
    )) {
      it(`switches languages on ${path} at ${width}px`, () => {
        cy.viewport(width, 900);

        cy.visit(path, {
          onBeforeLoad(win) {
            win.localStorage.setItem("wc_selected_language", "en");
          },
        });

        cy.title().should("eq", title(en));

        language("fr").should("be.visible").click();
        language("fr").should("have.attr", "aria-pressed", "true");
        cy.title().should("eq", title(fr));
        cy.document().its("documentElement")
          .should("have.attr", "lang", "fr");

        language("en").should("be.visible").click();
        language("en").should("have.attr", "aria-pressed", "true");
        cy.title().should("eq", title(en));
        cy.document().its("documentElement")
          .should("have.attr", "lang", "en");

        cy.get(`${main} [data-cy="${page}-page"]`)
          .should("be.visible");
      });
    }
  }

  it("discovers the Talking Trees from the Map and localizes linked and direct tree routes", () => {
    cy.visit("/map");
    cy.get(`${main} a[href="/trees"]`).should("have.text", "Talking Trees").click();
    cy.title().should("eq", title("Talking Trees"));
    cy.get('[data-cy="trees-page"] a[href^="/trees/"]').should("have.length", 4);
    cy.get('[data-cy="tree-link-yellow-birch-1"]').click();
    cy.title().should("eq", title("Yellow birch"));
    language("fr").click();
    cy.get('[data-cy="tree-name"]').should("have.text", "Bouleau jaune");
    cy.title().should("eq", title("Bouleau jaune"));
    cy.visit("/trees/yellow%2Dbirch-1/");
    cy.title().should("eq", title("Bouleau jaune"));
    cy.visit("/trees/missing");
    cy.get('[data-cy="tree-unknown"]').should("be.visible");
    cy.get('[data-cy="tree-back-link"]').click();
    cy.title().should("eq", title("Arbres parlants"));
  });

  it("recovers from an unknown direct URL with a localized heading and links", () => {
    cy.visit("/unknown/trail");
    cy.get('[data-cy="not-found-heading"]').should("have.focus");
    cy.title().should("eq", title("Off the trail"));
    language("fr").click();
    cy.title().should("eq", title("Hors du sentier"));
    cy.get('[data-cy="not-found-map"]').click();
    cy.location("pathname").should("eq", "/map");
  });

  it("offers the skip link on the first Tab and sends focus to the main content", () => {
    cy.visit("/about");
    cy.press(Cypress.Keyboard.Keys.TAB);
    cy.focused().should("have.attr", "data-cy", "skip-link")
      .and("have.css", "outline-width", "3px");
    cy.press(Cypress.Keyboard.Keys.ENTER);
    cy.focused().should("have.attr", "id", "main-content");
  });

  it("uses immediate section navigation when reduced motion is preferred", () => {
    cy.visit("/about", {
      onBeforeLoad(win) {
        const matchMedia = win.matchMedia.bind(win);
        cy.stub(win, "matchMedia").callsFake((query) =>
          query === "(prefers-reduced-motion: reduce)"
            ? { matches: true, addEventListener() {}, removeEventListener() {} }
            : matchMedia(query)
        );
      },
    });
    cy.get("#mission").then(($section) => {
      cy.spy($section[0], "scrollIntoView").as("missionScroll");
    });
    cy.contains("main button", /^Mission$/).click();
    cy.get("@missionScroll").should("have.been.calledWith", { behavior: "auto" });
  });

  it("keeps the mobile menu and language controls usable from the keyboard", () => {
    cy.viewport(320, 800);
    cy.visit("/natural-burial");
    for (let stop = 0; stop < 7; stop++) {
      cy.press(Cypress.Keyboard.Keys.TAB);
    }
    cy.focused().should("have.attr", "data-cy", "menu-button");
    cy.get('[data-cy="menu-button"]').should("have.attr", "aria-expanded", "false")
      .click({ scrollBehavior: "center" });
    cy.get('[data-cy="menu-button"]').should("have.attr", "aria-expanded", "true");
    cy.get('#mobile-navigation a[aria-current="page"]').should("be.visible").focus();
    cy.focused().trigger("keydown", { key: "Escape", eventConstructor: "KeyboardEvent" });
    cy.focused().should("have.attr", "data-cy", "menu-button")
      .and("have.attr", "aria-expanded", "false");
    language("fr").click().should("have.attr", "aria-pressed", "true");
    cy.focused().should("have.attr", "data-cy", "language-option-fr");
    cy.get('[data-cy="menu-button"]').should("have.attr", "aria-label", "Ouvrir le menu de navigation");
    cy.document().its("documentElement").should(($html) => {
      const html = $html[0] ?? $html;
      expect(html.scrollWidth).to.be.at.most(html.clientWidth);
    });
  });
});
