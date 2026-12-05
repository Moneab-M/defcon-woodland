import React from "react";
import { mount } from "cypress/react";
import { MemoryRouter } from "react-router-dom";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";
import MapView from "../../src/pages/MapView.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";

describe("Map Page Component", () => {
  it("mounts successfully", () => {
    mount(
      <MemoryRouter>
        <LanguageProvider>
          <PrerecordedAudioProvider><MapView /></PrerecordedAudioProvider>
        </LanguageProvider>
      </MemoryRouter>
    );
  });

  it("renders map controls or buttons", () => {
    mount(
      <MemoryRouter>
        <LanguageProvider>
          <PrerecordedAudioProvider><MapView /></PrerecordedAudioProvider>
        </LanguageProvider>
      </MemoryRouter>
    );
    cy.contains("button", "YOU ARE HERE").should("be.visible");
  });
});
