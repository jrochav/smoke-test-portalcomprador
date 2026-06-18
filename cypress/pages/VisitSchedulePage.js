class VisitSchedule { // classe para agendamentos de visitas
    selectors = {
      newScheduleButton: "[data-cy='VisitBookingPanel_BtnNew']",
  
      buyerSelect: "#id_buyer",
  
      supplierSearchButton: ".btn-input-search",
  
      farmSelect: "#id_farm",
  
      saveButton: "[data-cy='VisitBookingMaintenance_BtnSave']"
    };
  
    openVisitsMenu() { // abre o menu de agendamentos
      cy.visit("/pages/scheduling");
  
      cy.get(this.selectors.newScheduleButton, {
        timeout: 30000
      }).should("be.visible");
    }
  
    clickNewSchedule() { // clica no botão de novo agendamento
      cy.get(this.selectors.newScheduleButton)
        .click();
    }
  
    selectBuyer() { // seleciona o comprador
      cy.get(this.selectors.buyerSelect)
        .should("be.visible")
        .select("CST_Joao Victor Rocha");
    }
  
    selectSupplier() {
      cy.get(this.selectors.supplierSearchButton)
        .click();
  
      cy.get(".modal-content")
        .should("be.visible");
  
      cy.get(".modal-body input.form-control")
        .filter(":visible")
        .first()
        .clear()
        .type("ibar");
  
      cy.get(".modal-body .btn-input-search")
        .first()
        .click();
  
      cy.contains("tr", "IBAR VILELA DE QUEIROZ", {
        timeout: 30000
      })
        .find("input[type='radio']")
        .check({ force: true });
  
      cy.contains(".modal-footer button", "Salvar")
        .click();
    }
  
    selectFarm() { // seleciona a fazenda
      cy.get(this.selectors.farmSelect)
        .should("be.visible")
        .select("FAZENDA VALE DA PRIMAVERA");
    }
  
    addVisitToList() { // adiciona a visita à lista
      cy.contains("button", "Adicionar visita à lista")
        .should("be.visible")
        .click();
    }
  
    saveSchedule() {
      cy.get(this.selectors.saveButton)
        .should("be.visible")
        .click();
    }
  
    createVisitSchedule() { // cria o agendamento por completo
      this.openVisitsMenu();
      this.clickNewSchedule();
      this.selectBuyer();
      this.selectSupplier();
      this.selectFarm();
      this.addVisitToList();
      this.saveSchedule();
    }
  }
  
  export default new VisitSchedule();