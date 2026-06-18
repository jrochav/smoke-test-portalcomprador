class LoginPage {
  selectors = {
    usernameInput: "#username",
    passwordInput: "#password",
    loginButton: "button[type='submit']",
    portalCompradorCard: ".card-system2",
    accessButton: "button",
    returnToLoginButton: "Retornar ao login",
  };

  isDuxUrl(url) {
    return url.includes("qa-duxcloud.minervafoods.com");
  }

  access() {
    cy.visit("/");

    this.handleReturnToLoginIfNeeded();

    cy.url().then((url) => {
      if (this.isDuxUrl(url)) {
        this.validateUsernameOnDux();
      } else {
        cy.get(this.selectors.usernameInput, {
          timeout: 30000,
        }).should("be.visible");
      }
    });
  }

  validateUsernameOnDux() {
    cy.origin(
      Cypress.env("CYPRESS_DUX_ORIGIN"),
      { args: { selector: this.selectors.usernameInput } },
      ({ selector }) => {
        cy.get(selector, { timeout: 30000 }).should("be.visible");
      }
    );
  }

  handleReturnToLoginIfNeeded() {
    cy.get("body", {
      timeout: 30000,
    }).should(($body) => {
      const hasReturnButton = $body
        .text()
        .includes(this.selectors.returnToLoginButton);
      const hasLoginField =
        $body.find(this.selectors.usernameInput).length > 0;

      expect(hasReturnButton || hasLoginField).to.be.true;
    });

    cy.get("body").then(($body) => {
      if ($body.text().includes(this.selectors.returnToLoginButton)) {
        cy.contains(this.selectors.returnToLoginButton)
          .should("be.visible")
          .click();
      }
    });
  }

  loginOnDux(username, password) {
    cy.origin(
      Cypress.env("CYPRESS_DUX_ORIGIN"),
      { args: { username, password, selectors: this.selectors } },
      ({ username, password, selectors }) => {
        cy.get(selectors.usernameInput).type(username);
        cy.get(selectors.passwordInput).type(password, { log: false });
        cy.get(selectors.loginButton).click();
      }
    );
  }

  fillUsername(username) {
    cy.get(this.selectors.usernameInput).type(username);
  }

  fillPassword(password) {
    cy.get(this.selectors.passwordInput).type(password, {
      log: false,
    });
  }

  clickLoginButton() {
    cy.get(this.selectors.loginButton).click();
  }

  accessPortal() {
    cy.contains(
      this.selectors.portalCompradorCard,
      "Portal do Comprador"
    )
      .contains(this.selectors.accessButton, "Access")
      .click();
  }

  validateLogin() {
    cy.location("pathname").should("eq", "/pages/home");
  }

  fullLogin(username, password) {
    cy.url().then((url) => {
      if (this.isDuxUrl(url)) {
        this.loginOnDux(username, password);
      } else {
        this.fillUsername(username);
        this.fillPassword(password);
        this.clickLoginButton();
      }
    });
    
    this.validateLogin();
  }
}

export default new LoginPage();
