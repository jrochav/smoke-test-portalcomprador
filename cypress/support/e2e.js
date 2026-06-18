import "./commands";
import "@badeball/cypress-cucumber-preprocessor";
import { stubNavigatorGeolocation } from "./geolocation";

Cypress.on("window:before:load", (win) => {
  stubNavigatorGeolocation(win);
});
