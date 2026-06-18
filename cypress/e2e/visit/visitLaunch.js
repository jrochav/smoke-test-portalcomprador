import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../../pages/LoginPage";
import VisitLaunchPage from "../../pages/VisitLaunchPage";

Given("que estou logado no Portal do Comprador", () => {
  LoginPage.access();

  LoginPage.fullLogin(
    Cypress.env("CYPRESS_USERNAME"),
    Cypress.env("CYPRESS_PASSWORD"),
  );
});

When("acesso a tela de lançamento de visitas", () => {
  cy.wait(2000);
  VisitLaunchPage.openByMenu();
});

When("acesso a criação direta de visitas", () => {
  VisitLaunchPage.openDirect();
});

When("crio uma nova visita", () => {

  // Só clica em "Criar nova visita"
  // quando estiver na tela de listagem
  cy.url().then((url) => {
    if (url.includes("/pages/visit") && !url.includes("/pages/visit/add")) {
      VisitLaunchPage.clickNewVisit();
    }
  });

  cy.location("pathname").should("eq", "/pages/visit/add");

  cy.grantGeolocation();

  VisitLaunchPage.selectVisitReason();

  cy.selectSupplier("IBAR");

  VisitLaunchPage.selectFarm();

  VisitLaunchPage.captureLocation();

  VisitLaunchPage.clickNext();

  cy.get("#desc_whom_spoke", {
    timeout: 30000,
  }).should("be.visible");

  VisitLaunchPage.clickVisitCompletedToggle();

  VisitLaunchPage.fillBasicInformation();

  VisitLaunchPage.selectFarmActivity();

  VisitLaunchPage.fillSlaughterInformation();

  VisitLaunchPage.selectProductionType();

  VisitLaunchPage.selectMarketQualification();

  VisitLaunchPage.selectCommercializationFields();

  VisitLaunchPage.checkAnimals30Days();

  VisitLaunchPage.selectLotStatus();

  VisitLaunchPage.clickNext();

  VisitLaunchPage.fillAnimalLot();

  VisitLaunchPage.clickNext();

  VisitLaunchPage.selectChallenges();

  VisitLaunchPage.selectOpportunities();

  VisitLaunchPage.uploadPhoto();

  VisitLaunchPage.finishVisit();
});

Then("a visita deve ser salva com sucesso", () => {
  cy.location("pathname", {
    timeout: 30000,
  }).should("not.eq", "/pages/visit/add");
});