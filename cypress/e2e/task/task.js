import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../../pages/LoginPage";
import TaskPage from "../../pages/TaskPage";

Given("que estou logado no Portal do Comprador", () => {
  LoginPage.access();

  LoginPage.fullLogin(
    Cypress.env("CYPRESS_USERNAME"),
    Cypress.env("CYPRESS_PASSWORD")
  );
});

When("acesso a tela de tarefas", () => {
  cy.wait(2000);

  TaskPage.openTasksMenu();
});

When("crio uma nova tarefa", () => {
  TaskPage.clickCreateTask();

  TaskPage.fillDueDate();

  TaskPage.selectBuyer();

  TaskPage.selectSupplier();

  TaskPage.fillObjective();

  TaskPage.fillTaskSummary();

  TaskPage.clickConclude();
});

Then("a tarefa deve ser criada com sucesso", () => {
  cy.contains("smoke test", {
    timeout: 30000,
  }).should("exist");
});