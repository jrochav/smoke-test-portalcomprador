import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/LoginPage";

Given("que acesso a tela de login", () => {
  LoginPage.access();
});

When("informo credenciais válidas", () => {
  LoginPage.fullLogin(
    Cypress.env("CYPRESS_USERNAME"),
    Cypress.env("CYPRESS_PASSWORD")
  );
});

Then("devo acessar a home do Portal do Comprador", () => {
  LoginPage.validateLogin();
});
