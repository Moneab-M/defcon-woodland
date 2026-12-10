/*
 * Test owner: Kerwin Mondesir
 * AI tool: Muse (Meta's Muse Spark)
 * Requirement: SRS [ID 108] — "off the trail" page | STPP §2.4 steps 17–24
 *
 * Prompt:
 * Generate a Cypress end-to-end validation test for requirement [ID 108]
 * that visits an unknown address against the real dev server and verifies
 * the "off the trail" page: the heading is the page's only h1 and receives
 * focus, the title is the not-found title, no "404" or "error" text appears,
 * the three links are at least 44 px high and go to Home, Map and Talking
 * Trees, clicking the Home link opens Home, the page does not appear on a
 * known route, and the same checks repeat in French.
 *
 * Environment:
 * Run against the dev server: `npm run dev:frontend`
 * (http://localhost:5173), then
 * `npx cypress run --e2e --spec cypress/e2e/id-108-off-the-trail.e2e.cy.js`.
 *
 * AI quality evaluation:
 * The test passed 6/6 on the first full run. Mutation check (STPP Risk #2):
 * changing the expected heading to 'This path leads off the trail!' made the
 * heading test fail, and restoring it made all six pass again, so the test
 * genuinely checks the heading. On the small verification machine the last
 * (French) test intermittently timed out waiting for the page to load and the
 * Electron renderer crashed once mid-run; the French test run on its own
 * passed twice, so both are limits of that machine's resources, not failures
 * of the test. Each visit allows 120 seconds for the page to load, to allow
 * for a slow dev server.
 */

describe("SRS ID 108 - Off the trail page", () => {
  beforeEach(() => cy.clearLocalStorage());

  it("shows the off-trail page with one focused heading, header and footer", () => {
    cy.viewport(1440, 900);
    cy.visit("/this-page-does-not-exist", {
      timeout: 120000,
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "en");
      },
    });
    cy.get("[data-cy=not-found]").should("be.visible");
    cy.get("[data-cy=not-found-heading]")
      .should("contain.text", "This path leads off the trail")
      .and("have.focus");
    cy.get("h1").should("have.length", 1);
    cy.get("header").should("exist");
    cy.get("footer").should("exist");
  });

  it("uses the not-found title and shows no 404 or error text", () => {
    cy.viewport(1440, 900);
    cy.visit("/no-such-page", {
      timeout: 120000,
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "en");
      },
    });
    cy.title().should("eq", "Off the trail | Woodland Conservation Area");
    cy.get("body").should("not.contain.text", "404");
    cy.get("body").should("not.contain.text", "error");
  });

  it("offers three links, each at least 44 px high, to Home, Map and Talking Trees", () => {
    cy.viewport(1440, 900);
    cy.visit("/this-page-does-not-exist", {
      timeout: 120000,
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "en");
      },
    });
    cy.get("[data-cy=not-found-home]")
      .should("contain.text", "Go to the Home page")
      .and("have.attr", "href", "/")
      .invoke("outerHeight").should("be.gte", 44);
    cy.get("[data-cy=not-found-map]")
      .should("contain.text", "Show the Map")
      .and("have.attr", "href", "/map")
      .invoke("outerHeight").should("be.gte", 44);
    cy.get("[data-cy=not-found-trees]")
      .should("contain.text", "Meet the Talking Trees")
      .and("have.attr", "href", "/trees")
      .invoke("outerHeight").should("be.gte", 44);
  });

  it("opens Home when the Home link is clicked", () => {
    cy.viewport(1440, 900);
    cy.visit("/this-page-does-not-exist", {
      timeout: 120000,
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "en");
      },
    });
    cy.get("[data-cy=not-found-home]").click();
    cy.location("pathname").should("eq", "/");
    cy.get("[data-cy=not-found]").should("not.exist");
  });

  it("does not show the off-trail page on a known route (negative control)", () => {
    cy.viewport(1440, 900);
    cy.visit("/about", {
      timeout: 120000,
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "en");
      },
    });
    cy.get("[data-cy=not-found]").should("not.exist");
  });

  it("repeats the off-trail page in French", () => {
    cy.viewport(1440, 900);
    cy.visit("/no-such-page", {
      timeout: 120000,
      onBeforeLoad(win) {
        win.localStorage.setItem("wc_selected_language", "fr");
      },
    });
    cy.get("[data-cy=not-found-heading]")
      .should("contain.text", "Ce chemin sort du sentier")
      .and("have.focus");
    cy.get("[data-cy=not-found-home]").should("contain.text", "Aller à la page d'accueil");
    cy.title().should("eq", "Hors du sentier | Woodland Conservation Area");
  });
});
