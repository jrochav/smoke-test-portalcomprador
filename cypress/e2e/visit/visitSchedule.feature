Feature: Agendamento de Visitas

  Scenario: Criar novo agendamento de visita
    Given que estou logado no Portal do Comprador
    When acesso a tela de agendamento de visitas
    And crio um novo agendamento de visita
    Then o agendamento deve ser salvo com sucesso