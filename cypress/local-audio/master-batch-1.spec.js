const sectionsByPage = {
  home: { path: "/", sections: ["what-we-do", "featured-yellow-birch"] },
  about: { path: "/about", sections: ["intro"] },
  ecosystem: {
    path: "/ecosystem",
    sections: ["intro", "heron", "deer", "coyote", "birch", "wetlands", "artifacts", "flora", "fauna", "fungi"],
  },
  naturalburial: { path: "/naturalburial", sections: ["description", "types", "markers", "locations"] },
  gallery: { path: "/gallery", sections: ["intro"] },
  contact: { path: "/contacts", sections: ["intro"] },
};
const aboutSpecies = ["red-maple", "chickadee", "deer", "fern"];
const faqIds = ["protect-woodlands", "website-purpose", "read-aloud", "mobile"];
const missingEcosystemAudio = ["heron", "coyote", "flora", "fauna", "fungi"];
const unavailable = {
  en: "This section's audio recording is not ready yet.",
  fr: "L'enregistrement audio de cette section n'est pas encore prêt.",
};
const control = (page, id) => cy.get(`[data-cy="section-audio-${page}-${id}"]`);

function visit(path, language) {
  cy.viewport(language === "fr" ? 390 : 1280, 860);
  cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500 });
  cy.intercept("GET", "**/cms-api/v2/images/*", { items: [] });
  cy.visit(path, {
    onBeforeLoad(win) {
      win.localStorage.setItem("wc_selected_language", language);
      win.localStorage.setItem("theme", language === "fr" ? "dark" : "light");
      cy.spy(win.HTMLMediaElement.prototype, "play").as("nativePlay");
      cy.spy(win.speechSynthesis, "speak").as("speak");
    },
  });
}

function released(index) {
  cy.get("@nativePlay").should((spy) => {
    const media = spy.getCall(index).thisValue;
    expect(media.paused).to.be.true;
    expect(media.getAttribute("src")).to.be.null;
  });
}

function play(page, id, language, index) {
  control(page, id).should("not.have.attr", "aria-disabled");
  control(page, id).click({ scrollBehavior: "center" }).should("have.attr", "aria-pressed", "true");
  cy.get("@nativePlay", { timeout: 10000 }).should((spy) => {
    expect(spy.callCount).to.equal(index + 1);
    const media = spy.getCall(index).thisValue;
    expect(new URL(media.currentSrc).pathname).to.equal(`/local-audio/sections/${page}_${id}_${language}.mp3`);
    expect(media.error).to.be.null;
    expect(media.paused).to.be.false;
    expect(media.readyState).to.be.at.least(2);
    expect(media.currentTime).to.be.greaterThan(0.15);
  });
  if (index > 0) released(index - 1);
}

function openDetails(selector) {
  cy.get(selector).click({ scrollBehavior: "center" });
  cy.get("dialog:modal").should("have.length", 1);
}

function closeDetails(index, opener, key = true) {
  if (key) {
    cy.press(Cypress.Keyboard.Keys.ESC);
  } else {
    cy.get("dialog:modal button").first().click();
  }
  cy.get("dialog:modal").should("not.exist");
  cy.get(opener).should("have.focus");
  released(index);
}

describe("Batch 1 recordings through the opt-in local website", () => {
  for (const language of ["en", "fr"]) {
    for (const [page, { path, sections }] of Object.entries(sectionsByPage)) {
      it(`selects and plays every new ${language} ${page} recording`, () => {
        visit(path, language);
        let index = 0;
        for (const id of sections) play(page, id, language, index++);

        if (page === "home") {
          const opener = "[data-cy=detail-open-featured-yellow-birch]";
          openDetails(opener);
          play(page, "featured-yellow-birch-detail", language, index++);
          closeDetails(index - 1, opener);
        }

        if (page === "about") {
          for (const [faqIndex, id] of faqIds.entries()) {
            cy.get(`[aria-controls=about-faq-answer-${faqIndex}]`).as("faq").click({ scrollBehavior: "center" });
            cy.get("@faq").should("have.attr", "aria-expanded", "true");
            play(page, `faq-${id}`, language, index++);
            cy.get("@faq").click({ scrollBehavior: "center" }).should("have.attr", "aria-expanded", "false");
            released(index - 1);
          }
          for (const id of aboutSpecies) {
            const opener = `[data-cy=detail-open-spotlight-${id}]`;
            openDetails(opener);
            if (id === "red-maple") {
              cy.get("dialog:modal img").should(($image) => {
                expect($image[0].naturalWidth).to.be.greaterThan(0);
              });
            }
            play(page, `spotlight-${id}-detail`, language, index++);
            closeDetails(index - 1, opener, id !== "red-maple");
          }
        }

        if (page === "ecosystem") {
          const opener = "[data-cy=detail-open-deer]";
          openDetails(opener);
          play("about", "spotlight-deer-detail", language, index++);
          closeDetails(index - 1, opener);
          for (const id of missingEcosystemAudio) {
            openDetails(`[data-cy=detail-open-${id}]`);
            control(page, `${id}-detail`).should("have.attr", "aria-disabled", "true")
              .parent().find("[role=status]").should("have.text", unavailable[language]);
            cy.press(Cypress.Keyboard.Keys.ESC);
            cy.get("dialog:modal").should("not.exist");
          }
        }

        if (page === "naturalburial") {
          for (const [cardIndex, id] of Object.entries(["types", "markers", "locations"])) {
            const opener = `[data-cy=card-image-button]:eq(${cardIndex})`;
            openDetails(opener);
            play(page, `modal_${id}`, language, index++);
            closeDetails(index - 1, opener, id !== "locations");
          }
        }

        cy.get("@nativePlay").its("callCount").should("equal", index);
        cy.get("@speak").should("not.have.been.called");
      });
    }
  }

  it("stops a migrated recording on language change and releases it on navigation", () => {
    visit("/ecosystem", "en");
    play("ecosystem", "intro", "en", 0);
    cy.get('[data-cy="language-option-fr"]').click();
    released(0);
    play("ecosystem", "intro", "fr", 1);
    control("ecosystem", "intro").click().should("have.attr", "aria-pressed", "false");
    released(1);
    play("ecosystem", "intro", "fr", 2);
    cy.get('header nav ul:visible a[href="/gallery"]').click();
    cy.location("pathname").should("eq", "/gallery");
    released(2);
  });

  it("announces a missing migrated media response without trying browser narration", () => {
    visit("/naturalburial", "en");
    cy.intercept("GET", "/local-audio/sections/naturalburial_description_en.mp3", { statusCode: 404 }).as("missing");
    control("naturalburial", "description").click({ scrollBehavior: "center" });
    cy.wait("@missing").its("response.statusCode").should("eq", 404);
    control("naturalburial", "description").should("have.attr", "aria-pressed", "false")
      .parent().find("[role=status]").should("be.visible").and("have.text", unavailable.en);
    released(0);
    cy.get("@speak").should("not.have.been.called");
  });
});
