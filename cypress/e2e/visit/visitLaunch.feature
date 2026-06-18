Feature: Lançamento de Visita

  Background:
    Given que estou logado no Portal do Comprador

  Scenario: Criar visita pelo menu Lançamentos
    When acesso a tela de lançamento de visitas
    And crio uma nova visita
    Then a visita deve ser salva com sucesso

  Scenario: Criar visita pelo botão direto
    When acesso a criação direta de visitas
    And crio uma nova visita
    Then a visita deve ser salva com sucesso