import React from "react";
import { mount } from "cypress/react";
import NaturalBurial from "../../src/pages/NaturalBurial.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";

describe("Natural Burial Page Component", () => {
  it("mounts successfully", () => {
    mount(
      <LanguageProvider>
        <PrerecordedAudioProvider>
          <NaturalBurial />
        </PrerecordedAudioProvider>
      </LanguageProvider>
    );
  });

  it("displays natural burial content", () => {
    mount(
      <LanguageProvider>
        <PrerecordedAudioProvider>
          <NaturalBurial />
        </PrerecordedAudioProvider>
      </LanguageProvider>
    );
    cy.contains("h2", "Description of Natural burial").should("exist");
  });
});
