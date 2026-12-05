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

it("shows decoded woodland images, Yellow Birch bark and French descriptions on Home", () => {
  visitFrench("/");
  for (const [file, alt] of [
    ["image2", "Des rochers plats au bord d’une eau calme sous un ciel gris"],
    ["image3", "Des racines traversent un sentier étroit entre les arbres"],
    ["image4", "Des branches de conifères et du bois mort dans un fourré dense"],
  ]) {
    expectLoaded(`img[src*="/${file}.jpg"]:not([alt=""])`, alt);
  }
  cy.get('img[src*="second-image"], img[src*="third-image"], img[src*="fourth-image"], img[src*="F-Spec-home"]').should("not.exist");
  const alt = "De fines lanières d’écorce s’enroulent en se détachant du tronc d’un bouleau jaune";
  expectLoaded('img[src$="/yellow-birch-bark.jpg"]', alt);
  cy.get("[data-cy=detail-open-featured-yellow-birch]").click({ scrollBehavior: "center" });
  expectLoaded('dialog[open] img[src$="/yellow-birch-bark.jpg"]', alt);
  cy.press(Cypress.Keyboard.Keys.ESC);
  cy.get("[data-cy=detail-open-featured-yellow-birch]").should("have.focus");
});

it("shows the three About panels and restored species with French alternatives", () => {
  visitFrench("/about");
  for (const [id, file, alt] of [
    ["about", "image1.jpg", "Des troncs élancés dans un boisé dont le sol est couvert de feuilles mortes"],
    ["mission", "regenerating-woodland.jpg", "De jeunes arbres et arbustes sur une pente dégagée entre des peuplements de conifères"],
    ["vision", "lake.jpg", "Des collines boisées et des nuages se reflètent dans l’eau calme d’un lac"],
  ]) {
    expectLoaded(`article[id=${id}] img[src$="/${file}"]`, alt);
    cy.get(`article[id=${id}] button[data-cy^=image-audio-button]`).should("have.length", 1);
  }
  for (const [id, file, alt] of [
    ["chickadee", "black-capped-chickadee.jpg", "Une mésange à tête noire perchée sur une branche nue"],
    ["fern", "bracken-fern.jpg", "Des frondes vertes et dorées de fougère-aigle sur le sol du boisé"],
  ]) {
    cy.get(`[data-cy=detail-open-spotlight-${id}]`).click({ scrollBehavior: "center" });
    expectLoaded(`dialog[open] img[src$="/${file}"]`, alt);
    cy.press(Cypress.Keyboard.Keys.ESC);
    cy.get(`[data-cy=detail-open-spotlight-${id}]`).should("have.focus");
  }
  cy.visit("/ecosystem");
  cy.get("[data-cy=detail-open-fungi]").click({ scrollBehavior: "center" });
  expectLoaded('dialog[open] img[src$="/mushrooms-on-dead-log.jpg"]',
    "Des champignons orangés aux lamelles visibles poussent sur un tronc en décomposition");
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
  expectLoaded('img[src*="/image1.jpg"]', "Des troncs élancés, un feuillage doré et un sol couvert de feuilles mortes");
  expectLoaded('img[src$="/red-maple.jpg"]', "Image téléversée 1");
  cy.get('img[src$="/private-unapproved.jpg"]').should("not.exist");
  cy.contains("h2", "Images téléversées").scrollIntoView();
  cy.contains("Cette photo est indisponible.").should("be.visible");
});
