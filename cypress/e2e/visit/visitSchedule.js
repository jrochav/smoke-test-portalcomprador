import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../../pages/LoginPage";
import VisitSchedule from "../../pages/VisitSchedulePage";

Given("que estou logado no Portal do Comprador", () => {
  LoginPage.access();

  LoginPage.fullLogin(
    Cypress.env("CYPRESS_USERNAME"),
    Cypress.env("CYPRESS_PASSWORD")
  );
});

When("acesso a tela de agendamento de visitas", () => {
  cy.wait(2000);

  VisitSchedule.openVisitsMenu();
});

When("crio um novo agendamento de visita", () => {
  VisitSchedule.clickNewSchedule();

  VisitSchedule.selectBuyer();

  cy.selectSupplier();

  VisitSchedule.selectFarm();

  VisitSchedule.addVisitToList();

  VisitSchedule.saveSchedule();
});

Then("o agendamento deve ser salvo com sucesso", () => {
  cy.contains("Agendamento", {
    timeout: 30000,
  }).should("exist");
});