Feature: Checkout
  Customers can enter delivery information, review an order, and complete a purchase.

  @smoke
  Scenario: Complete an order successfully
    Given I am on the login page
    When I log in as "standard_user" with password "secret_sauce"
    And I add "Sauce Labs Backpack" to the cart
    And I open the cart
    And I start checkout
    And I enter checkout information:
      | First name  | Alex  |
      | Last name   | Smith |
      | Postal code | 10001 |
    And I continue to the order overview
    Then the order overview lists "Sauce Labs Backpack"
    And I finish the order
    Then I should see "Thank you for your order!"

  @regression
  Scenario Outline: Reject checkout: <case>
    Given I am on the login page
    When I log in as "standard_user" with password "secret_sauce"
    And I add "Sauce Labs Backpack" to the cart
    And I open the cart
    And I start checkout
    And I enter checkout information:
      | First name  | <first_name>  |
      | Last name   | <last_name>   |
      | Postal code | <postal_code> |
    And I continue to the order overview
    Then I should see the checkout error "<error>"

    Examples:
      | case               | first_name | last_name | postal_code | error                          |
      | missing first name |            | Smith     | 10001       | Error: First Name is required  |
      | missing last name  | Alex       |           | 10001       | Error: Last Name is required   |
      | missing postal code | Alex       | Smith     |             | Error: Postal Code is required |
