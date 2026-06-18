class BuyPage {
    selectors = {
      launchMenu: "#entry",
      purchaseMenu: "a.dropdown-item[data-menu-key='purchase']",

      distanceInput: "#qty_distance",

      purchaseModeSelect: "#id_purchase_mode",

      supplierStatusSelect: "#id_supplier_status",

      purchaseDateInput: "#dt_purchase",

      slaughterDateInput: "#dt_slaughter",

      quantityInput: "#qty_animals",

      animalTypeSelect: "#id_animal_type",

      breedSelect: "#id_breed",

      marketSelect: "#id_market",

      traceabilityTypeSelect: "#id_traceability_type",

      paymentConditionSelect: "#id_payment_condition",

      currencySelect: "#id_currency",

      priceInput: "#val_price",

      longPriceInput: "#val_price_longshort",

      visitReturnTypeSelect: "#id_visit_return_type"
    };

    openByMenu() {
      cy.get(this.selectors.launchMenu, {
        timeout: 30000,
      })
        .should("be.visible")
        .click();

      cy.get("body").then(($body) => {
        if ($body.find(this.selectors.purchaseMenu).filter(":visible").length === 0) {
          cy.get(this.selectors.launchMenu).click();
        }
      });

      cy.get(this.selectors.purchaseMenu, {
        timeout: 30000,
      }).click({ force: true });

      cy.location("pathname", {
        timeout: 30000,
      }).should("eq", "/pages/purchase");
    }

    editLatestPurchase() {
      cy.contains("td.column-name_buyer", "CST_Joao Victor Rocha", {
        timeout: 30000,
      })
        .first()
        .parents("tr")
        .find("button.far.fa-edit")
        .click({ force: true });
    }

    fillDistance() {
      cy.get(this.selectors.distanceInput)
        .should("be.visible")
        .clear()
        .type("150");
    }

    selectPurchaseMode() {
      cy.get(this.selectors.purchaseModeSelect)
        .should("be.visible")
        .select("Termo");
    }

    selectSupplierStatus() {
      cy.get(this.selectors.supplierStatusSelect)
        .should("be.visible")
        .select("Ativo");
    }

    fillCattleData() {
      const today = new Date();

      const slaughterDate = new Date();

      slaughterDate.setDate(slaughterDate.getDate() + 4);

      const formattedToday = today
        .toISOString()
        .split("T")[0];

      const formattedSlaughter = slaughterDate
        .toISOString()
        .split("T")[0];

      cy.contains(".block-title", "Dados do gado", {
        timeout: 30000,
      }).should("be.visible");

      cy.contains(".block-title", "Dados do gado")
        .parents(".block-container")
        .within(() => {
          cy.get(this.selectors.purchaseDateInput)
            .clear()
            .type(formattedToday);

          cy.get(this.selectors.slaughterDateInput)
            .clear()
            .type(formattedSlaughter);

          cy.get(this.selectors.quantityInput)
            .clear()
            .type("56");

          cy.get(this.selectors.animalTypeSelect)
            .select("Boi");

          cy.get(this.selectors.breedSelect)
            .select("Nelore");

          cy.get(this.selectors.marketSelect)
            .select("China");

          cy.get(this.selectors.traceabilityTypeSelect)
            .select("NENHUM");

          cy.get(this.selectors.paymentConditionSelect)
            .select("18 DD");

          cy.get(this.selectors.currencySelect)
            .select("BRL");

          cy.get(this.selectors.priceInput)
            .clear()
            .type("80,00");

          cy.get(this.selectors.longPriceInput)
            .clear()
            .type("180,00");
        });
    }

    selectVisitReturnType() {
      cy.get(this.selectors.visitReturnTypeSelect)
        .should("be.visible")
        .select("Visita");
    }

    savePurchase() {
      cy.contains("button", "Salvar", {
        timeout: 30000,
      })
        .filter(":visible")
        .first()
        .click();
    }

    fillPurchaseForm() {
      this.fillDistance();
      this.selectPurchaseMode();
      this.selectSupplierStatus();
      this.fillCattleData();
      this.selectVisitReturnType();
    }
  }

  export default new BuyPage();
