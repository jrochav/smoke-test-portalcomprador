class VisitLaunchPage {

    selectors = { // selectors para o menu de lançamento de visita
      launchMenu: "#entry",
      visitMenu: "a[data-menu-key='visit-panel'], a[href='/pages/visit']",
  
      directCreateButton: ".table-container__action-button button",
  
      newVisitButton: "[data-cy='VisitPanel_BtnNew']",
  
      visitReasonSelect: "#id_visit_reason",
  
      farmSelect: "#id_farm",

      latLongInput: 'input[placeholder="Preenchido automaticamente"]',
  
      whomSpokeInput: "#desc_whom_spoke",
      positionInput: "#desc_position",
      observationInput: "#desc_observation",
  
      farmActivityInput: "#react-select-2-input",
  
      whomSlaughterInput: "#desc_whom_slaughter",
  
      headSlaughteredInput: "#num_head_slaughtered",
  
      annualProjectionInput: "#num_anual_projection",
  
      productionTypeInput: "#react-select-3-input",
  
      marketQualificationSelect: "#ids_market_qualification",

      marketingChannelSelect: "#ids_marketing_channel",

      terminationSelect: "#ids_termination",

      pastureConditionSelect: "#ids_pasture_condition",
  
      animals30DaysCheckbox: "#ind_animals_to_slaughter_30_days",
  
      statusLotSelect: "#id_status_lot",
  
      daysToSlaughterSelect: "#num_days_to_slaughter",
  
      breedSelect: "#id_breed",
  
      animalTypeSelect: "#id_animal_type",
  
      quantityAnimalsInput: "#qty_animals",
  
      farmProductivityInput: "#react-select-8-input",
  
      productionSystemInput: "#react-select-9-input",

      challengesInput: "#react-select-5-input",

      opportunitiesInput: "#react-select-6-input",

      fileInput: "#fileInput",

      stepperTabs: "form .stepper-tabs",

      stepContent: "form .stepper-tabs .step-content",

      navigationButtons: "form .stepper-tabs .navigation-buttons",

      concludeButton: "form .stepper-tabs .navigation-buttons .final-buttons > button.btn-primary"
    };
  
    openByMenu() { // função para abrir o menu de lançamento de visita

      cy.get(this.selectors.launchMenu, {
        timeout: 30000,
      })
        .should("be.visible")
        .click();

      cy.get("body").then(($body) => {
        if ($body.find(this.selectors.visitMenu).filter(":visible").length === 0) {
          cy.get(this.selectors.launchMenu).click();
        }
      });

      cy.get(this.selectors.visitMenu, {
        timeout: 30000,
      }).click({ force: true });

      cy.location("pathname", {
        timeout: 30000,
      }).should("eq", "/pages/visit");

    }
  
    openDirect() { // função para abrir o menu de lançamento de visita diretamente
      cy.contains("button", "Criar nova visita", {
        timeout: 30000,
      }).click();
    }
  
    clickNewVisit() { // função para clicar no botão de nova visita
      cy.get(this.selectors.newVisitButton, {
        timeout: 30000,
      }).click();
    }
  
    selectVisitReason() { // função para selecionar a razão da visita
      cy.get(this.selectors.visitReasonSelect)
        .should("be.visible")
        .select("Obrigatória");
    }
  
    selectFarm() { // função para selecionar a fazenda
      cy.get(this.selectors.farmSelect, {
        timeout: 30000,
      })
        .should("be.visible")
        .select("FAZENDA VALE DA PRIMAVERA");
    }

    captureLocation() { // função para capturar a localização
      cy.grantGeolocation();

      cy.get(this.selectors.latLongInput, { timeout: 30000 })
        .should("be.visible")
        .then(($input) => {
          if (!$input.val()) {
            cy.wrap($input)
              .invoke("val", `${-23.55052}, ${-46.633308}`)
              .trigger("input", { force: true })
              .trigger("change", { force: true });
          }
        });

      cy.get(this.selectors.latLongInput, { timeout: 30000 }).should(
        ($input) => {
          expect($input.val()?.trim()).to.not.equal("");
        }
      );
    }
  
    clickNext() { // função para clicar no botão de próximo
      cy.contains("button", "Próximo", {
        timeout: 30000,
      }).click();
    }

    clickVisitCompletedToggle() { // função para clicar no botão de toggle de visita realizada

      cy.contains(".toggle-label", "Visita realizada")
        .parents(".toggle-container")
        .find(".toggle")
        .should("be.visible")
        .click();

    }
  
    fillBasicInformation() { // função para preencher os campos básicos
  
      cy.get(this.selectors.whomSpokeInput, {
        timeout: 30000,
      })
        .should("be.visible")
        .type("Smoke Test");
  
      cy.get(this.selectors.positionInput)
        .type("Smoke Test");
  
      cy.get(this.selectors.observationInput)
        .type("Smoke Test");
    }
  
    selectFarmActivity() { // função para selecionar a atividade da fazenda
      cy.get(this.selectors.farmActivityInput)
        .click()
        .type("{downarrow}{enter}");
    }
  
    fillSlaughterInformation() { // função para preencher os campos de abate
  
      cy.get(this.selectors.whomSlaughterInput)
        .type("Smoke Test");
  
      cy.get(this.selectors.headSlaughteredInput)
        .type("21");
  
      cy.get(this.selectors.annualProjectionInput)
        .type("21");
    }
  
    selectProductionType() { // função para selecionar o tipo de produção   
      cy.get(this.selectors.productionTypeInput)
        .click()
        .type("{downarrow}{enter}");
    }
  
    selectMarketQualification() { // função para selecionar a qualificação do mercado
      cy.get(this.selectors.marketQualificationSelect)
        .select("Comum");
    }

    selectCommercializationFields() {
      cy.get(this.selectors.marketingChannelSelect)
        .should("be.visible")
        .select("Direto");

      cy.get(this.selectors.terminationSelect)
        .should("be.visible")
        .select("Pasto");

      cy.get(this.selectors.pastureConditionSelect)
        .should("be.visible")
        .select("Baixa");
    }
  
    checkAnimals30Days() { // função para marcar o checkbox de animais com 30 dias
      cy.get(this.selectors.animals30DaysCheckbox)
        .check({ force: true });
    }
  
    selectLotStatus() { // função para selecionar o status do lote
      cy.get(this.selectors.statusLotSelect)
        .select("Disponível para negociação");
    }
  
    fillAnimalLot() { // função para preencher os campos do lote de animais

      cy.get(this.selectors.daysToSlaughterSelect)
        .select("30");

      cy.get(this.selectors.breedSelect)
        .select("Nelore");

      cy.get(this.selectors.animalTypeSelect)
        .select("Boi");

      cy.get(this.selectors.quantityAnimalsInput)
        .type("120");

      cy.contains("button", "Inserir")
        .click();

    }

    selectFarmProductivity() { // função para selecionar a produtividade da fazenda
      cy.get(this.selectors.farmProductivityInput)
        .click()
        .type("{downarrow}{enter}");
    }

    selectProductionSystem() {
      cy.get(this.selectors.productionSystemInput)
        .click()
        .type("Engorda Novilha")
        .type("{enter}");
    }

    selectChallenges() { // função para selecionar os desafios

      cy.contains(".block-title", "Dados finais", {
        timeout: 30000,
      }).should("be.visible");

      cy.contains(".block-title", "Dados finais")
        .parents(".block-container")
        .contains("label.form-label", "Desafios")
        .parents(".col")
        .find(".react-select__input")
        .click()
        .type("{downarrow}{enter}");

    }

    selectOpportunities() { // função para selecionar as oportunidades

      cy.contains(".block-title", "Dados finais", {
        timeout: 30000,
      }).should("be.visible");

      cy.contains(".block-title", "Dados finais")
        .parents(".block-container")
        .contains("label.form-label", "Oportunidades")
        .parents(".col")
        .find(".react-select__input")
        .click()
        .type("{downarrow}{enter}");

    }
  
    uploadPhoto() { // função para upload da foto
      cy.get(this.selectors.stepContent, {
        timeout: 30000,
      })
        .should("be.visible")
        .as("activeStep");

      cy.get("@activeStep")
        .contains(".block-title", "Fotos")
        .should("be.visible");

      cy.get("@activeStep")
        .find(this.selectors.fileInput)
        .selectFile(
          "cypress/fixtures/imagem.jpg",
          { force: true }
        );

      cy.get("@activeStep")
        .contains("button", "Inserir")
        .click();

      cy.wait(2000);
    }
  
    finishVisit() { // função para clicar no botão de concluir
      cy.get(this.selectors.stepperTabs, {
        timeout: 30000,
      }).should("be.visible");

      cy.get(this.selectors.concludeButton, {
        timeout: 30000,
      })
        .filter(":visible")
        .should("contain.text", "Concluir")
        .scrollIntoView()
        .click();

      cy.location("pathname", {
        timeout: 90000,
      }).should("not.eq", "/pages/visit/add");
    }
  }
  
  export default new VisitLaunchPage();