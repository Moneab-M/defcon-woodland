/*
 * Test owner: Kerwin Mondesir
 * AI tool: Muse (Meta's Muse Spark)
 * Requirement: STPP 2.4 cases 13–16 (KER-A1)
 *
 * Prompt:
 * Generate a Cypress component test for the Weather component that stubs
 * the OpenWeatherMap request with cy.intercept: a success stub shows the
 * rounded temperature and the translated icon alt text, the loading text
 * appears first in English and French, and a failed request leaves the
 * loading text on screen with no temperature and no icon. No real request
 * may reach the OpenWeatherMap API.
 *
 * Environment:
 * Component tests run with `npx cypress run --component`. The request is
 * stubbed, so no API key and no network are needed.
 *
 * AI quality evaluation:
 * The test passed 3/3 on the first run: the stubbed success shows 10°C from
 * a 10.4 stub, the loading text appears first in English and then in French,
 * and the 500 stub leaves the loading text with no temperature and no icon.
 * The intercepted request proves no real request reaches OpenWeatherMap.
 * Mutation check (STPP Risk #2): changing the expected temperature to 11°C
 * made the success and loading tests fail, and restoring 10°C made them pass
 * again, so the test genuinely checks the temperature.
 */

import React from "react";
import { mount } from "cypress/react";
import Weather from "../../src/Components/Weather.jsx";
import { LanguageProvider, useLanguage } from "../../src/context/LanguageContext.jsx";

const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather*";
const SUCCESS_BODY = { main: { temp: 10.4 }, weather: [{ icon: "01d" }] };

/** Purpose: Small button so the test can change language without a reload. */
function FrenchButton() {
  const { setLanguage } = useLanguage();
  return <button data-cy="to-fr" onClick={() => setLanguage("fr")}>fr</button>;
}

/** Purpose: Mount Weather inside the provider it needs. */
function mountWeather() {
  return mount(
    <LanguageProvider>
      <Weather lat={44.6} lon={-63.9} />
      <FrenchButton />
    </LanguageProvider>
  );
}

describe("Weather — AI-generated (KER-A1)", () => {
  beforeEach(() => cy.clearLocalStorage());

  it("shows the rounded temperature and the translated icon alt text on success", () => {
    cy.intercept("GET", WEATHER_URL, { statusCode: 200, body: SUCCESS_BODY }).as("weather");
    mountWeather();
    cy.wait("@weather").its("request.url").should("include", "api.openweathermap.org");
    cy.contains("10°C").should("exist");
    cy.get("img").should("have.attr", "alt", "Weather Icon");
    cy.get("img").should("have.attr", "src").and("include", "01d@2x.png");
  });

  it("shows the loading text first, in English and then in French", () => {
    cy.intercept("GET", WEATHER_URL, { statusCode: 200, body: SUCCESS_BODY, delay: 800 }).as("weather");
    mountWeather();
    cy.contains("Loading...").should("exist");
    cy.get("[data-cy=to-fr]").click();
    cy.contains("Chargement...").should("exist");
    cy.contains("10°C").should("exist");
    cy.get("img").should("have.attr", "alt", "Icône météo");
  });

  it("keeps the loading text and shows no temperature or icon when the request fails", () => {
    cy.intercept("GET", WEATHER_URL, { statusCode: 500 }).as("weather");
    mountWeather();
    cy.wait("@weather");
    cy.contains("Loading...").should("exist");
    cy.get("body").should("not.contain.text", "°C");
    cy.get("img").should("not.exist");
  });
});
