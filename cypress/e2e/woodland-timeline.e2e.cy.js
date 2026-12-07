const slider = '[data-cy="simulation-year"]';
const chronicle = '[data-cy="year-chronicle-spotlight"]';
const chapterRail = `${chronicle} [role="tablist"]`;
const quickSelection = '[aria-label="Jump to a simulation year"]';
const boundaries = [
  [1995, 2004],
  [2005, 2014],
  [2015, 2021],
  [2022, 2034],
  [2035, 2054],
  [2055, 2075],
];

function visitTimeline(language, clockMethods = ["Date"]) {
  cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500, body: {} });
  cy.clock(Date.UTC(2026, 11, 6, 12), clockMethods);
  cy.visit("/", {
    onBeforeLoad(win) {
      win.localStorage.setItem("wc_selected_language", language);
    },
  });
}

function setSlider(year) {
  cy.get(slider).then(([input]) => {
    const win = input.ownerDocument.defaultView;
    Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, "value").set.call(input, year);
    input.dispatchEvent(new win.Event("input", { bubbles: true }));
  });
}

function assertSelection(year, start, progress) {
  cy.get(slider).should("have.value", String(year));
  cy.get(chapterRail).first().find('[aria-selected="true"]').should("include.text", start);
  cy.get(`${chronicle} [aria-current="true"]`).should("have.attr", "aria-label", String(year));
  cy.get('[data-cy="chapter-progress"]').should("have.text", progress);
}

function assertMetrics({ canopy, carbon, water, species }) {
  cy.get('[data-cy="model-canopy"]').should("have.text", canopy);
  cy.get('[data-cy="model-carbon"]').should("have.text", `${carbon} t CO₂`);
  cy.get('[data-cy="model-water"]').should("have.text", water);
  cy.get('[data-cy="model-species"]').should("have.text", species);
  cy.get('[data-cy="chronicle-canopy"]').should("include.text", canopy);
  cy.get('[data-cy="chronicle-carbon"]').should("include.text", carbon);
}

describe("Living Forest Twin and Woodland Chronicle", () => {
  it("uses every chapter start and end for slider, chapter, progress and species selection", () => {
    visitTimeline("en");
    cy.get(slider).should("have.attr", "min", "1995").and("have.attr", "max", "2075");
    cy.get(`${quickSelection} button`).then(($buttons) => {
      expect([...$buttons].map((button) => Number(button.textContent)))
        .to.deep.equal([1995, 2005, 2015, 2022, 2026, 2035, 2055, 2075]);
    });
    for (const [index, [start, end]] of boundaries.entries()) {
      const span = end - start + 1;
      setSlider(start);
      assertSelection(start, start, `Year 1 of ${span}`);
      cy.get(`[data-species-year="${start}"]`).should("have.attr", "data-introduced", "true");
      if (index < boundaries.length - 1) {
        cy.get(`[data-species-year="${boundaries[index + 1][0]}"]`).should("have.attr", "data-introduced", "false");
      }
      setSlider(end);
      assertSelection(end, start, `Year ${span} of ${span}`);
      cy.get(chapterRail).first().find('[role="tab"]').eq(index).click();
      assertSelection(start, start, `Year 1 of ${span}`);
      cy.contains(`${quickSelection} button`, String(start)).should("have.attr", "aria-pressed", "true");
    }
    cy.contains(`${quickSelection} button`, "1995").click();
    assertMetrics({ canopy: "18%", carbon: "120", water: "4.2M L", species: "6" });
    cy.contains(`${quickSelection} button`, "2026").click();
    assertSelection(2026, 2022, "Year 5 of 13");
    assertMetrics({ canopy: "53%", carbon: "2,255", water: "26.4M L", species: "20" });
    cy.contains(`${quickSelection} button`, "2075").click();
    assertSelection(2075, 2055, "Year 21 of 21");
    assertMetrics({ canopy: "96%", carbon: "9,400", water: "84.0M L", species: "42" });
    cy.get('[data-cy="woodland-model-note"]').should("contain.text", "hypothetical estimates");
    cy.get('[data-cy="chronicle-model-note"]').should("be.visible").and("contain.text", "official statistics");
  });

  it("aligns marker centers with thumb travel at desktop and mobile widths", () => {
    visitTimeline("en");
    setSlider(2041);
    assertSelection(2041, 2035, "Year 7 of 20");
    assertMetrics({ canopy: "67%", carbon: "4,056", water: "42.0M L", species: "27" });
    for (const width of [1440, 768, 390, 320]) {
      cy.viewport(width, 900);
      cy.get(slider).should(([input]) => {
        const { left, width: inputWidth } = input.getBoundingClientRect();
        const wrapper = input.parentElement;
        const style = input.ownerDocument.defaultView.getComputedStyle(input);
        const thumbWidth = parseFloat(style.getPropertyValue("--woodland-thumb-size"));
        expect(thumbWidth).to.equal(16);
        const yearToX = (year) => left + thumbWidth / 2 + (year - 1995) / 80 * (inputWidth - thumbWidth);
        for (const marker of wrapper.querySelectorAll("[data-milestone-year], [data-calendar-year]")) {
          const year = Number(marker.dataset.milestoneYear || marker.dataset.calendarYear);
          const rect = marker.getBoundingClientRect();
          expect(rect.left + rect.width / 2, `marker at ${year} on a ${width}px viewport`)
            .to.be.closeTo(yearToX(year), 0.1);
        }
        expect(wrapper.querySelector('[data-calendar-year="2026"]')).to.exist;
        expect(input.ownerDocument.getElementById(input.getAttribute("aria-describedby")).textContent)
          .to.equal("Current calendar year · 2026");
        expect(input.value).to.equal("2041");
      });
      cy.document().its("documentElement").should((html) => {
        expect(html.scrollWidth).to.be.at.most(html.clientWidth);
      });
    }
  });

  it("supports the native slider and chapter rail keyboard controls with French labels on mobile", () => {
    cy.viewport(320, 844);
    visitTimeline("fr");
    const keys = Cypress.Keyboard.Keys;
    cy.get(slider).should("have.attr", "aria-label", "ANNÉE DE SIMULATION").focus();
    cy.press(keys.HOME);
    assertSelection(1995, 1995, "Année 1 sur 10");
    cy.press(keys.END);
    assertSelection(2075, 2055, "Année 21 sur 21");
    cy.press(keys.LEFT);
    assertSelection(2074, 2055, "Année 20 sur 21");
    cy.get(chapterRail).first().find('[aria-selected="true"]').focus();
    cy.press(keys.LEFT);
    assertSelection(2035, 2035, "Année 1 sur 20");
    cy.focused().should("have.attr", "aria-selected", "true");
    cy.press(keys.RIGHT);
    assertSelection(2055, 2055, "Année 1 sur 21");
    cy.press(keys.HOME);
    assertSelection(1995, 1995, "Année 1 sur 10");
    setSlider(2041);
    assertSelection(2041, 2035, "Année 7 sur 20");
    assertMetrics({ canopy: "67 %", carbon: "4 056", water: "42,0 M L", species: "27" });
    cy.contains("Année civile en cours · 2026").should("be.visible");
    cy.get('[aria-label="Aller à une année de simulation"]').should("be.visible");
    cy.get('[aria-label="Années de ce chapitre"]').should("be.visible");
    cy.get('[aria-label="Sujets du chapitre"]').should("be.visible");
    cy.get('[data-cy="woodland-model-note"]').should("contain.text", "estimations hypothétiques");
    cy.get('[data-cy="chronicle-model-note"]').should("be.visible").and("contain.text", "statistiques officielles");
  });

  it("advances through chapters, stops at 2075, and allows manual interruption and replay", () => {
    visitTimeline("en", ["Date", "setInterval", "clearInterval"]);
    setSlider(2034);
    cy.contains("button", "Auto-Play 80-Year Story").click();
    cy.tick(260);
    assertSelection(2035, 2035, "Year 1 of 20");
    cy.get('[data-species-year="2035"]').should("have.attr", "data-introduced", "true");
    cy.contains(`${quickSelection} button`, "2026").click();
    cy.tick(520);
    assertSelection(2026, 2022, "Year 5 of 13");
    setSlider(2074);
    cy.contains("button", "Auto-Play 80-Year Story").click();
    cy.tick(260);
    assertSelection(2075, 2055, "Year 21 of 21");
    cy.contains("button", "Auto-Play 80-Year Story").click();
    assertSelection(1995, 1995, "Year 1 of 10");
    cy.contains("button", "Pause Timeline").click();
    cy.tick(520);
    assertSelection(1995, 1995, "Year 1 of 10");
  });
});
