Feature: Ofertas

  Scenario: Criar nova oferta
    Given que estou logado no Portal do Comprador
    When acesso a tela de ofertas
    And crio uma nova oferta
    Then a oferta deve ser salva com sucesso