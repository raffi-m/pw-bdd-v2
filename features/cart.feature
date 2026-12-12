Feature: Cart
  Customers can add products to their cart and remove products they no longer want.

  @smoke
  Scenario: Add the backpack to the cart
    Given I am on the login page
    When I log in as "standard_user" with password "secret_sauce"
    And I add "Sauce Labs Backpack" to the cart
    Then the cart badge shows 1
    When I open the cart
    Then the cart contains "Sauce Labs Backpack"

  @regression
  Scenario: Remove the backpack from the cart
    Given I am on the login page
    When I log in as "standard_user" with password "secret_sauce"
    And I add "Sauce Labs Backpack" to the cart
    And I open the cart
    Then the cart contains "Sauce Labs Backpack"
    When I remove "Sauce Labs Backpack" from the cart
    Then the cart is empty
