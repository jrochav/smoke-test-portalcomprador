class TaskPage {
    selectors = {
      createTaskButton: ".table-container__action-button button",
  
      dueDateInput: "[data-cy='TaskMaintenanceModal_DtReturn']",
  
      buyerSelect: "[data-cy='TaskMaintenanceModal_IdBuyer']",

      supplierSearchButton: ".btn-input-search",
  
      objectiveInput: "[data-cy='TaskMaintenanceModal_DescObjective']",
  
      taskSummaryInput: "[data-cy='TaskMaintenanceModal_DescTask']",

      concludeButton: "[data-cy='TaskMaintenanceModal_BtnConclude']",

      negotiationTypeSelect: "[data-cy='TaskMaintenanceModal_IdNegotiationType']",

      taskSummaryAutoInput: "[data-cy='TaskMaintenanceModal_DescTaskAuto']"
    };

    openTasksMenu() {
      cy.visit("/pages/home");

      cy.contains(
        this.selectors.createTaskButton,
        "Criar nova tarefa",
        {
          timeout: 30000
        }
      ).should("be.visible");
    }
  
    clickCreateTask() {
      cy.contains(
        this.selectors.createTaskButton,
        "Criar nova tarefa"
      )
        .should("be.visible")
        .click();
  
      cy.contains(".modal-title", "Nova tarefa")
        .should("be.visible");
    }
  
    fillDueDate() {
      const dueDate = new Date();
  
      dueDate.setDate(dueDate.getDate() + 2);
  
      const formattedDate = dueDate
        .toISOString()
        .split("T")[0];
  
      cy.get(this.selectors.dueDateInput)
        .should("be.visible")
        .type(formattedDate);
    }
  
    selectBuyer() {
      cy.get(this.selectors.buyerSelect)
        .should("be.visible")
        .select("CST_Joao Victor Rocha");
    }
  
    selectSupplier() {
      cy.contains(".modal-title", "Nova tarefa")
        .closest(".modal-content")
        .find(this.selectors.supplierSearchButton)
        .click();

      cy.contains(".modal-title", "Pecuarista", {
        timeout: 30000
      })
        .closest(".modal-content")
        .as("supplierModal")
        .should("be.visible");

      cy.get("@supplierModal")
        .find(".modal-body input.form-control")
        .filter(":visible")
        .first()
        .clear()
        .type("ibar");

      cy.get("@supplierModal")
        .find(".btn-input-search")
        .click();

      cy.get("@supplierModal")
        .find("tbody tr", {
          timeout: 30000
        })
        .first()
        .find("input[type='radio']")
        .check({ force: true });

      cy.get("@supplierModal")
        .contains(".modal-footer button", "Salvar")
        .click();
    }
  
    fillObjective() {
      cy.get(this.selectors.objectiveInput)
        .should("be.visible")
        .clear()
        .type("smoke test");
    }
  
    fillTaskSummary() {
      cy.get(this.selectors.taskSummaryInput)
        .should("be.visible")
        .clear()
        .type("smoke test");
    }
  
    clickConclude() {
      cy.get(this.selectors.concludeButton)
        .should("be.visible")
        .click();
    }

    openAdvancedFilter() {
      cy.contains("button", "Filtro avançado", {
        timeout: 30000,
      })
        .should("be.visible")
        .click();
    }

    filterByBuyer(buyer) {
      cy.contains("label", "Compradores")
        .parents(".custom-multi-select-container")
        .find(".react-select__input")
        .click({ force: true })
        .type(`${buyer}{enter}`, { force: true });
    }

    clickFilter() {
      cy.contains("button", "Filtrar", {
        timeout: 30000,
      })
        .should("be.visible")
        .click();
    }

    editPendingTaskForPurchase() {
      cy.contains("tbody tr", "Pendente", {
        timeout: 30000,
      })
        .first()
        .find("button.far.fa-edit")
        .click({ force: true });

      cy.contains(".modal-title", "Editar tarefa")
        .should("be.visible");

      cy.get(this.selectors.negotiationTypeSelect)
        .select("Compra");

      cy.wait(1000);

      cy.get(this.selectors.taskSummaryAutoInput)
        .clear()
        .type("smoke test");

      cy.contains(".modal-title", "Editar tarefa")
        .closest(".modal-content")
        .contains("button", "Salvar")
        .click();
    }
  
    createTask() {
      this.clickCreateTask();
      this.fillDueDate();
      this.selectBuyer();
      this.selectSupplier();
      this.fillObjective();
      this.fillTaskSummary();
      this.clickConclude();
    }
  }
  
  export default new TaskPage();