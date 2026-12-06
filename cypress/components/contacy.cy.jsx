import React from "react";
import { mount } from "cypress/react";
import Contact from "../../src/pages/Contact.jsx";
import { LanguageProvider } from "../../src/context/LanguageContext.jsx";
import { PrerecordedAudioProvider } from "../../src/context/PrerecordedAudioContext.jsx";

describe("Contact Page Component", () => {
  it("mounts successfully", () => {
    mount(
      <LanguageProvider>
        <PrerecordedAudioProvider>
          <Contact />
        </PrerecordedAudioProvider>
      </LanguageProvider>
    );
  });

  it("renders the form fields", () => {
    mount(
      <LanguageProvider>
        <PrerecordedAudioProvider>
          <Contact />
        </PrerecordedAudioProvider>
      </LanguageProvider>
    );
    cy.contains("Full Name").should("exist");
    cy.contains("Email Address").should("exist");
  });
});
