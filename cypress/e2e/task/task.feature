Feature: Tarefas

  Scenario: Criar nova tarefa
    Given que estou logado no Portal do Comprador
    When acesso a tela de tarefas
    And crio uma nova tarefa
    Then a tarefa deve ser criada com sucesso