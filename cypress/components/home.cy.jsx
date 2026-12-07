import React from "react";
import { mount } from "cypress/react";
import Home from "../../src/pages/Home.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";

function mountHome() {
  return mount(
    <LanguageProvider>
      <PrerecordedAudioProvider><Home /></PrerecordedAudioProvider>
    </LanguageProvider>
  );
}

describe("Home Page Component", () => {
  it("mounts successfully", () => {
    mountHome();
  });

  it("displays welcome message", () => {
    mountHome();
    cy.contains("Welcome to the Woodland Conservation Site").should("exist");
  });
});
