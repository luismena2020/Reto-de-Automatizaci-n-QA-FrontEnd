Feature: Carrito de Compras

  Background:
    Given el usuario navega a SauceDemo
    And inicia sesión con usuario "standard_user" y contraseña "secret_sauce"

  Scenario: Agregar producto al carrito
    When agrega el producto "Sauce Labs Backpack" al carrito
    Then el carrito debe contener 1 producto

  Scenario: Visualizar producto en carrito
    When agrega el producto "Sauce Labs Backpack" al carrito
    And abre el carrito de compras
    Then debe visualizar el producto "Sauce Labs Backpack"