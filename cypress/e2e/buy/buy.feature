Feature: Compra

  Scenario: Criar compra via visita e tarefa
    Given que estou logado no Portal do Comprador
    When crio uma nova visita para compra
    And vou para a home
    And edito a tarefa pendente para compra
    And preencho a compra em progresso
    Then a compra deve ser salva com sucesso
