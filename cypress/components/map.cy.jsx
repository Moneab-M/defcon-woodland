import React from "react";
import { mount } from "cypress/react";
import { MemoryRouter } from "react-router-dom";
import MapView from "../../src/pages/MapView.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";

describe("Map Page Component", () => {
  it("mounts successfully", () => {
    mount(
      <MemoryRouter>
        <LanguageProvider>
          <MapView />
        </LanguageProvider>
      </MemoryRouter>
    );
  });

  it("renders map controls or buttons", () => {
    mount(
      <MemoryRouter>
        <LanguageProvider>
          <MapView />
        </LanguageProvider>
      </MemoryRouter>
    );
    cy.contains("button", "YOU ARE HERE").should("be.visible");
  });
});
