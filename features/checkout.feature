Feature: Checkout

  Background:
    Given el usuario navega a SauceDemo
    And inicia sesión con usuario "standard_user" y contraseña "secret_sauce"

  Scenario: Completar compra exitosamente
    When agrega el producto "Sauce Labs Backpack" al carrito
    And completa el checkout con:
      | firstName | Juan  |
      | lastName  | Perez |
      | postalCode| 15001 |
    Then debe visualizar el mensaje "Thank you for your order!"