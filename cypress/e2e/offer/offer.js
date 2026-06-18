import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../../pages/LoginPage";
import OfferPage from "../../pages/OfferPage";

Given("que estou logado no Portal do Comprador", () => {
  LoginPage.access();

  LoginPage.fullLogin(
    Cypress.env("CYPRESS_USERNAME"),
    Cypress.env("CYPRESS_PASSWORD")
  );
});

When("acesso a tela de ofertas", () => {
  cy.wait(2000);

  OfferPage.openByMenu();
});

When("crio uma nova oferta", () => {
  OfferPage.clickCreateOffer();

  OfferPage.fillOfferDate();

  OfferPage.selectSupplier();

  OfferPage.selectFarm();

  OfferPage.fillDistance();

  OfferPage.clickNext();

  OfferPage.clickInsertCategory();

  OfferPage.fillCategoryForm();

  OfferPage.clickCategoryInsert();

  OfferPage.clickNext();

  OfferPage.fillNoPurchaseReason();

  OfferPage.fillObservation();

  OfferPage.uploadPhoto();

  OfferPage.clickConclude();
});

Then("a oferta deve ser salva com sucesso", () => {
  cy.location("pathname", {
    timeout: 30000
  }).should("eq", "/pages/offer");
});