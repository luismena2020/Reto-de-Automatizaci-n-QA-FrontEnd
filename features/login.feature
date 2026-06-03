Feature: Login

  Scenario: Login exitoso con usuario estándar
    Given el usuario navega a SauceDemo
    When inicia sesión con usuario "standard_user" y contraseña "secret_sauce"
    Then debe visualizar la página de productos

  Scenario: Login fallido con usuario bloqueado
    Given el usuario navega a SauceDemo
    When inicia sesión con usuario "locked_out_user" y contraseña "secret_sauce"
    Then debe visualizar un mensaje de usuario bloqueado