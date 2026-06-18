class OfferPage {
    selectors = {
      launchMenu: "#entry",
      offerMenu: "a.dropdown-item[data-menu-key='offer']",

      newOfferButton: "[data-cy='OfferPanel_BtnNew']",

      offerDateInput: "#dt_offer",

      distanceInput: "#val_farm_unit_distance",

      farmSelect: "#id_farm",

      animalTypeSelect: "#id_animal_type",

      breedSelect: "#id_breed",

      quantityInput: "#qty_animals",

      extensionProgramSelect: "#id_extension_program",

      marketQualificationSelect: "#id_market_qualification",

      currencySelect: "#id_currency",

      creditPriceInput: "#val_credit_price",

      cashPriceInput: "#val_cash_price",

      noPurchaseReasonSelect: "#id_no_purchase_reason",

      fileInput: "#fileInput"
    };

    openByMenu() {
      cy.get(this.selectors.launchMenu, {
        timeout: 30000,
      })
        .should("be.visible")
        .click();

      cy.get("body").then(($body) => {
        if ($body.find(this.selectors.offerMenu).filter(":visible").length === 0) {
          cy.get(this.selectors.launchMenu).click();
        }
      });

      cy.get(this.selectors.offerMenu, {
        timeout: 30000,
      }).click({ force: true });

      cy.location("pathname", {
        timeout: 30000,
      }).should("eq", "/pages/offer");
    }

    clickCreateOffer() {
      cy.get(this.selectors.newOfferButton, {
        timeout: 30000,
      })
        .should("be.visible")
        .click();
    }

    fillOfferDate() {
      const today = new Date();

      const formattedDate = today
        .toISOString()
        .split("T")[0];

      cy.get(this.selectors.offerDateInput)
        .should("be.visible")
        .type(formattedDate);
    }

    selectSupplier() {
      cy.selectSupplier();
    }

    selectFarm() {
      cy.get(this.selectors.farmSelect, {
        timeout: 30000
      })
        .should("be.visible")
        .should("not.be.disabled")
        .select("FAZENDA VALE DA PRIMAVERA");
    }

    fillDistance() {
      cy.get(this.selectors.distanceInput)
        .should("be.visible")
        .clear()
        .type("120");
    }

    clickNext() {
      cy.contains("button", "Próximo", {
        timeout: 30000,
      })
        .should("be.visible")
        .should("not.be.disabled")
        .click();
    }

    clickInsertCategory() {
      cy.contains(".block-content", "Nenhuma categoria inserida nesta oferta")
        .contains("button", "Inserir")
        .should("be.visible")
        .click();

      cy.contains(".modal-title", "Adicionar categoria")
        .should("be.visible");
    }

    fillCategoryForm() {
      cy.get(this.selectors.animalTypeSelect)
        .should("be.visible")
        .select("Boi");

      cy.get(this.selectors.breedSelect)
        .select("Nelore");

      cy.get(this.selectors.quantityInput)
        .clear()
        .type("200");

      cy.get(this.selectors.extensionProgramSelect)
        .select("Orgânico");

      cy.get(this.selectors.marketQualificationSelect)
        .select("481");

      cy.get(this.selectors.currencySelect)
        .select("BRL");

      cy.get(this.selectors.creditPriceInput)
        .clear()
        .type("49,99");

      cy.get(this.selectors.cashPriceInput)
        .clear()
        .type("37,99");
    }

    clickCategoryInsert() {
      cy.contains(".modal-title", "Adicionar categoria")
        .closest(".modal-content")
        .contains(".modal-footer button", "Inserir")
        .click();
    }

    fillNoPurchaseReason() {
      cy.get(this.selectors.noPurchaseReasonSelect)
        .should("be.visible")
        .select("Escala cheia");
    }

    fillObservation() {
      cy.contains(".block-title", "Dados finais", {
        timeout: 30000,
      }).should("be.visible");

      cy.contains(".block-title", "Dados finais")
        .parents(".block-container")
        .contains("label", "Observação")
        .parents(".col")
        .find("textarea, input")
        .filter(":visible")
        .first()
        .clear()
        .type("smoke test");
    }

    uploadPhoto() {
      cy.contains(".block-title", "Fotos", {
        timeout: 30000,
      }).should("be.visible");

      cy.contains(".block-title", "Fotos")
        .parents(".block-container")
        .as("photosBlock");

      cy.get("@photosBlock")
        .find(this.selectors.fileInput)
        .selectFile(
          "cypress/fixtures/imagem.jpg",
          { force: true }
        );

      cy.get("@photosBlock")
        .contains("button", "Inserir")
        .click();

      cy.get("@photosBlock")
        .contains("imagem.jpg", {
          timeout: 30000
        })
        .should("exist");

      cy.get("@photosBlock")
        .contains("É necessário inserir pelo menos uma imagem")
        .should("not.exist");

      cy.wait(2000);
    }

    clickConclude() {
      cy.contains("button", "Concluir", {
        timeout: 30000,
      })
        .filter(":visible")
        .last()
        .scrollIntoView()
        .should("be.visible")
        .should("not.be.disabled")
        .click();
    }

    createOffer() {
      this.openByMenu();
      this.clickCreateOffer();
      this.fillOfferDate();
      this.selectSupplier();
      this.selectFarm();
      this.fillDistance();
      this.clickNext();
      this.clickInsertCategory();
      this.fillCategoryForm();
      this.clickCategoryInsert();
      this.clickNext();
      this.fillNoPurchaseReason();
      this.fillObservation();
      this.uploadPhoto();
      this.clickConclude();
    }
  }

  export default new OfferPage();
