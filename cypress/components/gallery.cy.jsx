import React from "react";
import { mount } from "cypress/react";
import Gallery from "../../src/pages/Gallery.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";

describe("Gallery Page Component", () => {
  it("mounts successfully", () => {
    mount(<LanguageProvider><PrerecordedAudioProvider><Gallery /></PrerecordedAudioProvider></LanguageProvider>);
  });

  it("shows gallery images or section title", () => {
    mount(<LanguageProvider><PrerecordedAudioProvider><Gallery /></PrerecordedAudioProvider></LanguageProvider>);
    cy.contains("Gallery").should("exist");
  });
});
