/**
 * Talking Trees component interactions, audio coordination and responsive motion.
 * Final release regression updates: Sharwen Ahmed (DEFCON)
 * COTS: Cypress (https://docs.cypress.io/)
 */
import { mount } from "cypress/react";
import { MemoryRouter } from "react-router-dom";
import App from "../../src/App";
import { LanguageProvider } from "../../src/context/LanguageContext";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext";
import { getFoundTrees } from "../../src/talkingTrees/foundTrees";

const character = (species = "yellowBirch") => cy.get(`[data-cy=tree-character-${species}]`);
const topic = (id) => cy.get(`[data-cy=tree-topic-${id}]`);

function mountTree(path = "/trees/yellow-birch-1") {
  mount(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <PrerecordedAudioProvider><App /></PrerecordedAudioProvider>
      </LanguageProvider>
    </MemoryRouter>
  );
}

beforeEach(() => {
  cy.window().then((win) => {
    win.localStorage.clear();
    cy.stub(win.speechSynthesis, "speak").as("speech");
    cy.spy(win.HTMLMediaElement.prototype, "play").as("play");
  });
});

it("welcomes the visitor and reacts to pointer, tap and keyboard input without starting audio", () => {
  cy.viewport(1220, 900);
  cy.clock(0, ["setTimeout", "clearTimeout"]);
  mountTree();
  character().should("have.attr", "data-gesture", "welcome");
  cy.tick(1851);
  character().should("have.attr", "data-gesture", "idle");
  cy.get("[data-cy=tree-knot-wrapper]").trigger("pointerover", { eventConstructor: "PointerEvent", pointerType: "mouse" });
  cy.get("[data-cy=tree-knot-wrapper]").trigger("pointermove", { eventConstructor: "PointerEvent", pointerType: "mouse", clientX: 1, clientY: 1 });
  character().should("have.attr", "data-gesture", "attention");
  cy.get("[data-cy=tree-knot-wrapper]").should(($wrapper) => {
    const x = Number.parseFloat($wrapper[0].style.getPropertyValue("--tree-look-x"));
    expect(x).to.be.within(-2.2, 2.2);
    expect(x).not.to.equal(0);
  });
  cy.get("[data-cy=tree-wave]").focus().should("have.focus").click();
  character().should("have.attr", "data-gesture", "happy");
  cy.tick(1851);
  cy.get("[data-cy=tree-knot-wrapper]").trigger("pointerout", { eventConstructor: "PointerEvent", pointerType: "mouse" });
  cy.get("[data-cy=tree-wave]").focus();
  cy.press(Cypress.Keyboard.Keys.SPACE);
  character().should("have.attr", "data-gesture", "happy");
  cy.get("@play").should("not.have.been.called");
  cy.get("@speech").should("not.have.been.called");
});

it("makes topics and anatomical details independently discoverable and keeps QR discovery separate", () => {
  cy.viewport(390, 900);
  mountTree();
  cy.get("[data-cy=tree-topic-progress]").should("have.text", "0 of 5 topics explored");
  topic("habitat").click().should("have.attr", "aria-pressed", "true");
  cy.get("[data-cy=tree-topic-response]").should("include.text", "cool, moist woods");
  character().should("have.attr", "data-gesture", "topic");
  cy.get("[data-cy=tree-feature-bark]").click().should("have.attr", "aria-pressed", "true");
  character().should("have.attr", "data-highlight", "bark");
  cy.get("[data-cy=tree-feature-text]").should("include.text", "papery curls");
  cy.contains("button", "Clear highlight").click();
  character().should("not.have.attr", "data-highlight");
  cy.get("[data-cy=tree-topic-progress]").should("have.text", "1 of 5 topics explored");

  for (const id of ["meet", "role", "neighbours", "fun-fact"]) topic(id).click();
  cy.get("[data-cy=tree-topic-progress]").should("have.text", "5 of 5 topics explored");
  cy.get("[data-cy=tree-topics-complete]").should("be.visible");
  character().should("have.attr", "data-gesture", "complete");
  cy.then(() => expect(getFoundTrees()).to.deep.equal([]));
  cy.get("@play").should("have.callCount", 5);

  cy.get("[data-cy=language-option-fr]").click();
  cy.get("[data-cy=tree-topic-progress]").should("have.text", "5 sujet(s) exploré(s) sur 5");
  topic("habitat").should("include.text", "Où est-ce que je pousse ?").click();
  cy.get("[data-cy=tree-topic-response]").should("include.text", "boisés frais et humides");
  cy.get("[data-cy=tree-facts] li").should("have.length", 5);
  cy.get("[data-cy=tree-transcript] summary").click();
  cy.get("[data-cy=tree-transcript-line]").should("have.length", 6).and("be.visible");
});

it("keeps the scene, written topics and target sizes when motion is disabled", () => {
  cy.viewport(320, 800);
  cy.window().then((win) => {
    cy.stub(win, "matchMedia").callsFake((query) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      addEventListener() {}, removeEventListener() {},
    }));
  });
  mountTree("/trees/red-spruce-1");
  character("redSpruce").should("have.attr", "data-motion", "off");
  cy.get("[data-cy=tree-scene]").should("have.attr", "data-motion", "off");
  cy.get("[data-cy=tree-motion]").should("be.disabled").and("not.be.checked");
  cy.get("[data-cy=tree-feature-foliage]").should("have.text", "Needles").click();
  cy.get("[data-cy=tree-feature-text]").should("include.text", "four sides");
  cy.get("[data-cy=tree-wave], [data-cy=tree-knot-hole], [data-cy^=tree-topic-] button, button[data-cy^=tree-topic-]").each(($el) => {
    const rect = $el[0].getBoundingClientRect();
    expect(rect.width).to.be.at.least(44);
    expect(rect.height).to.be.at.least(44);
  });
  cy.document().its("documentElement").should((html) => {
    expect(html.scrollWidth).to.be.at.most(html.clientWidth);
  });
  cy.get("[data-cy=settings-button]").click();
  cy.get('#accessibility-panel select[id$="-text-size"]').select("large");
  cy.get("[data-cy=settings-button]").click();
  cy.document().its("documentElement").should((html) => {
    expect(html).to.have.class("text-large");
    const menu = html.querySelector("[data-cy=menu-button]").getBoundingClientRect();
    expect(menu.right, "mobile menu right edge").to.be.at.most(html.clientWidth);
    expect(html.scrollWidth).to.be.at.most(html.clientWidth);
  });

  cy.viewport(420, 800);
  cy.get("[data-cy=settings-button]").click();
  cy.get('#accessibility-panel select[id$="-text-size"]').select("massive");
  cy.get("[data-cy=settings-button]").click();
  cy.document().its("documentElement").should((html) => {
    expect(html).to.have.class("text-massive");
    expect(html.scrollWidth).to.be.at.most(html.clientWidth);
  });
});
