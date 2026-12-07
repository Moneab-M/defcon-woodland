/**
 * Verifies production image decoding, accessible alternatives and the Gallery filter.
 * Final release updates: Sharwen Ahmed (DEFCON)
 * COTS: Cypress (https://docs.cypress.io/)
 */
function visitFrench(route) {
  cy.viewport(390, 844);
  cy.intercept("GET", "https://api.open-meteo.com/**", { statusCode: 500, body: {} });
  cy.visit(route, {
    onBeforeLoad(win) {
      win.localStorage.setItem("wc_selected_language", "fr");
    },
  });
}

function expectLoaded(selector, alt) {
  cy.get(selector).scrollIntoView().should(($image) => {
    expect($image[0].naturalWidth).to.be.greaterThan(0);
    expect($image.attr("alt")).to.equal(alt);
  });
}

it("shows inherited woodland images and the bundled Yellow Birch photograph", () => {
  visitFrench("/");
  for (const [file, alt] of [
    ["image2", "Des rochers plats au bord d’une eau calme sous un ciel gris"],
    ["image3", "Des racines traversent un sentier étroit entre les arbres"],
    ["image4", "Des branches de conifères et du bois mort dans un fourré dense"],
  ]) {
    expectLoaded(`img[src*="/${file}-"]:not([alt=""]):not([aria-hidden])`, alt);
  }
  cy.get('img[src*="second-image"], img[src*="third-image"], img[src*="fourth-image"], img[src*="F-Spec-home"]').should("not.exist");
  const barkAlt = "De fines lanières d’écorce s’enroulent en se détachant du tronc d’un bouleau jaune";
  expectLoaded('img[src*="/yellow-birch-bark-"]', barkAlt);
  cy.get("[data-cy=detail-open-featured-yellow-birch]").click({ scrollBehavior: "center" });
  cy.get("[data-cy=featured-dialog]").should("match", "dialog:modal");
  cy.focused().should("have.text", "Bouleau jaune");
  expectLoaded('[data-cy=featured-dialog] img', barkAlt);
  cy.press(Cypress.Keyboard.Keys.ESC);
  cy.get("[data-cy=detail-open-featured-yellow-birch]").should("have.focus");
});

it("shows the three About panels and restored species with French alternatives", () => {
  visitFrench("/about");
  for (const [id, file, alt] of [
    ["about", "image1", "De grands arbres élancés aux feuilles dorées se dressent au-dessus d’un sol couvert de feuilles mortes."],
    ["mission", "image4", "Des branches de conifères occupent le premier plan entre plusieurs troncs."],
    ["vision", "lake", "Un lac calme reflète les nuages blancs et le ciel bleu."],
  ]) {
    cy.get(`article[id=${id}] img[src*="/${file}-"]`).scrollIntoView().should(($image) => {
      expect($image[0].naturalWidth).to.be.greaterThan(0);
      expect($image.attr("alt")).to.include(alt);
    });
    cy.get(`article[id=${id}] button[data-cy^=image-audio-button]`)
      .should("have.length", 1).and("not.have.attr", "aria-disabled");
  }
  expectLoaded('article[id=mission] figure img[src*="/regenerating-woodland-"]',
    "De jeunes arbres et arbustes sur une pente dégagée entre des peuplements de conifères");
  cy.contains("article[id=mission] figcaption", "Loch Fyne").should("be.visible");
  for (const [id, file, alt] of [
    ["chickadee", "black-capped-chickadee", "Une mésange à tête noire perchée sur une branche nue"],
    ["fern", "bracken-fern", "Des frondes vertes et dorées de fougère-aigle sur le sol du boisé"],
  ]) {
    expectLoaded(`img[src*="/${file}-"]`, alt);
    cy.get(`[data-cy=detail-open-spotlight-${id}]`).click({ scrollBehavior: "center" });
    cy.get("[data-cy=about-species-dialog]").should("match", "dialog:modal");
    expectLoaded(`dialog[open] img[src*="/${file}-"]`, alt);
    cy.press(Cypress.Keyboard.Keys.ESC);
    cy.get(`[data-cy=detail-open-spotlight-${id}]`).should("have.focus");
  }
  cy.visit("/ecosystem");
  const fungiAlt = "Des champignons orangés aux lamelles visibles poussent sur un tronc en décomposition";
  expectLoaded('img[src*="/mushrooms-on-dead-log-"]', fungiAlt);
  cy.get("[data-cy=detail-open-fungi]").click({ scrollBehavior: "center" });
  cy.get("[data-cy=ecosystem-detail-dialog]").should("match", "dialog:modal");
  expectLoaded('dialog[open] img[src*="/mushrooms-on-dead-log-"]', fungiAlt);
  cy.press(Cypress.Keyboard.Keys.ESC);
  cy.get("[data-cy=detail-open-fungi]").should("have.focus");
  cy.contains("a", "Crédits photo").should("have.attr", "href", "/photo-credits.txt");
  cy.request("/photo-credits.txt").its("body").should("include", "Sheila Sund").and("include", "CC BY-SA 4.0");
});

it("describes Gallery photos and loads only approved CMS items through portable URLs", () => {
  cy.intercept("GET", "**/cms-api/v2/images/*", {
    items: [
      { id: 1, meta: { tags: ["gallery", "allowed"], download_url: "http://127.0.0.1:8001/red-maple.jpg" } },
      { id: 2, meta: { tags: ["gallery"], download_url: "/private-unapproved.jpg" } },
      { id: 3, tags: ["gallery", "allowed"], meta: { download_url: "/media/batch-2a-missing.jpg" } },
    ],
  });
  cy.intercept("GET", "**/media/batch-2a-missing.jpg", { statusCode: 404 });
  visitFrench("/gallery");
  expectLoaded('img[src*="/image1-"]', "Des troncs élancés, un feuillage doré et un sol couvert de feuilles mortes");
  expectLoaded('img[src$="/red-maple.jpg"]', "Image téléversée 1");
  cy.get('img[src$="/private-unapproved.jpg"]').should("not.exist");
  cy.contains("h2", "Images téléversées").scrollIntoView();
  cy.contains("Cette photo est indisponible.").should("be.visible");
});
