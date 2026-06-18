import {
  grantBrowserGeolocation,
  stubNavigatorGeolocation,
} from "./geolocation";

Cypress.Commands.add("grantGeolocation", () => {
  cy.window({ log: false }).then((win) => {
    stubNavigatorGeolocation(win);
  });

  cy.wrap(null).then({ timeout: 30000 }, async () => {
    await grantBrowserGeolocation();
  });

  cy.window({ log: false }).then((win) => {
    return new Cypress.Promise((resolve) => {
      win.navigator.geolocation.getCurrentPosition(
        () => resolve(),
        () => resolve()
      );
    });
  });
});

Cypress.Commands.add("selectSupplier", () => { // função para selecionar o fornecedor 
  cy.get(".btn-input-search").first().click();

  cy.get(".modal-content").should("be.visible");

  cy.get(".modal-body input.form-control")
    .filter(":visible")
    .first()
    .clear()
    .type("ibar");

  cy.get(".modal-body .btn-input-search").first().click();

  cy.contains("tr", "IBAR VILELA DE QUEIROZ")
    .find("input[type='radio']")
    .check({ force: true });

  cy.contains(".modal-footer button", "Salvar").click();
});
