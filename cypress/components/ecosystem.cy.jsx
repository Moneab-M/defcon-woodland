import React from "react";
import { mount } from "cypress/react";
import Ecosystem from "../../src/pages/Ecosystem.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";

describe("Ecosystem Page Component", () => {
  it("mounts successfully", () => {
    mount(
      <LanguageProvider>
        <PrerecordedAudioProvider>
          <Ecosystem />
        </PrerecordedAudioProvider>
      </LanguageProvider>
    );
  });

  it("has ecosystem content", () => {
    mount(
      <LanguageProvider>
        <PrerecordedAudioProvider>
          <Ecosystem />
        </PrerecordedAudioProvider>
      </LanguageProvider>
    );
    cy.contains("Ecosystem").should("exist");
  });
});
