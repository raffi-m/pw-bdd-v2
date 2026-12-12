Feature: Cart

  @smoke
  Scenario: Add the backpack to the cart
    Given I am on the login page
    When I log in as "standard_user" with password "secret_sauce"
    And I add "Sauce Labs Backpack" to the cart
    Then the cart badge shows 1
    When I open the cart
    Then the cart contains "Sauce Labs Backpack"
