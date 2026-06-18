import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../../pages/LoginPage";
import VisitLaunchPage from "../../pages/VisitLaunchPage";
import TaskPage from "../../pages/TaskPage";
import BuyPage from "../../pages/BuyPage";

Given("que estou logado no Portal do Comprador", () => {
  LoginPage.access();

  LoginPage.fullLogin(
    Cypress.env("CYPRESS_USERNAME"),
    Cypress.env("CYPRESS_PASSWORD")
  );
});

When("crio uma nova visita para compra", () => {
  cy.wait(2000);

  VisitLaunchPage.openByMenu();

  cy.url().then((url) => {
    if (url.includes("/pages/visit") && !url.includes("/pages/visit/add")) {
      VisitLaunchPage.clickNewVisit();
    }
  });

  cy.location("pathname").should("eq", "/pages/visit/add");

  cy.grantGeolocation();

  VisitLaunchPage.selectVisitReason();

  cy.selectSupplier();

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

When("vou para a home", () => {
  cy.visit("/pages/home");

  cy.wait(2000);
});

When("edito a tarefa pendente para compra", () => {
  TaskPage.openTasksMenu();

  TaskPage.openAdvancedFilter();

  TaskPage.filterByBuyer("CST_Joao Victor Rocha");

  TaskPage.clickFilter();

  TaskPage.editPendingTaskForPurchase();
});

When("preencho a compra em progresso", () => {
  BuyPage.openByMenu();

  BuyPage.editLatestPurchase();

  BuyPage.fillPurchaseForm();

  BuyPage.savePurchase();
});

Then("a compra deve ser salva com sucesso", () => {
  cy.location("pathname", {
    timeout: 30000
  }).should("eq", "/pages/purchase");
});
