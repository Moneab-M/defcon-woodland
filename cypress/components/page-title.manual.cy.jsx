/**
 * @file page-title.manual.cy.jsx
 * @description Manual component tests for PageTitle: the edge cases the
 * existing page-title.cy.jsx does not cover — trailing slash, upper-case
 * path, unknown tree id, unknown path, and language switching without a
 * reload. Asserts the exact document.title string each time.
 *
 * Author: Kerwin Mondesir (DEFCON)
 * Jira: SCRUM-14 | STPP 2.4 (KER-M1)
 *
 * Notes:
 * - Both Natural Burial spellings (/NaturalBurial, /naturalburial) are
 *   already covered in page-title.cy.jsx, so they are not repeated here.
 * - An unknown tree id falls back to the Talking Trees title, not the
 *   not-found title (PageTitle.jsx: getTreeById returns null, so the
 *   common.nav.trees key is used).
 */

import React from "react";
import { mount } from "cypress/react";
import { MemoryRouter } from "react-router-dom";
import PageTitle from "../../src/Components/PageTitle.jsx";
import { LanguageProvider, useLanguage } from "../../src/context/LanguageContext.jsx";

// ---------- Global constants ----------
const SITE = "Woodland Conservation Area";

/** Purpose: Small buttons so the test can change language without a reload. */
function FrenchButton() {
  const { setLanguage } = useLanguage();
  return <button data-cy="to-fr" onClick={() => setLanguage("fr")}>fr</button>;
}

function EnglishButton() {
  const { setLanguage } = useLanguage();
  return <button data-cy="to-en" onClick={() => setLanguage("en")}>en</button>;
}

/** Purpose: Mount PageTitle at a route inside the providers it needs. */
function mountAt(path) {
  return mount(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <PageTitle />
        <FrenchButton />
        <EnglishButton />
      </LanguageProvider>
    </MemoryRouter>
  );
}

describe("Page titles — manual edge cases (KER-M1)", () => {
  beforeEach(() => cy.clearLocalStorage());

  it("strips a trailing slash: /about/ titles as About, in both languages", () => {
    mountAt("/about/");
    cy.document().its("title").should("eq", `About | ${SITE}`);
    cy.get("[data-cy=to-fr]").click();
    cy.document().its("title").should("eq", `À propos | ${SITE}`);
    cy.get("[data-cy=to-en]").click();
    cy.document().its("title").should("eq", `About | ${SITE}`);
  });

  it("matches paths case-insensitively: /ABOUT titles as About", () => {
    mountAt("/ABOUT");
    cy.document().its("title").should("eq", `About | ${SITE}`);
    cy.get("[data-cy=to-fr]").click();
    cy.document().its("title").should("eq", `À propos | ${SITE}`);
  });

  it("titles an unknown tree id as Talking Trees, not Off the trail", () => {
    mountAt("/trees/oak-9");
    cy.document().its("title").should("eq", `Talking Trees | ${SITE}`);
    cy.get("[data-cy=to-fr]").click();
    cy.document().its("title").should("eq", `Arbres parlants | ${SITE}`);
  });

  it("uses the not-found title for an unknown path, in both languages", () => {
    mountAt("/no-such-page");
    cy.document().its("title").should("eq", `Off the trail | ${SITE}`);
    cy.get("[data-cy=to-fr]").click();
    cy.document().its("title").should("eq", `Hors du sentier | ${SITE}`);
  });
});
