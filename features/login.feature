Feature: Login

  Background:
    Given I am on the login page

  @smoke
  Scenario Outline: Successful login as <user>
    When I log in as "<user>" with password "secret_sauce"
    Then I should see the products page

    Examples:
      | user                    |
      | standard_user           |
      | problem_user            |
      | performance_glitch_user |
      | error_user              |
      | visual_user             |

  @regression
  Scenario Outline: Rejected login: <case>
    When I log in as "<user>" with password "<password>"
    Then I should see the error "<message>"
    And I should be on the login page

    Examples:
      | case             | user            | password     | message                                                                   |
      | locked out user  | locked_out_user | secret_sauce | Epic sadface: Sorry, this user has been locked out.                       |
      | wrong password   | standard_user   | wrong        | Epic sadface: Username and password do not match any user in this service |
      | unknown user     | nobody          | secret_sauce | Epic sadface: Username and password do not match any user in this service |
      | missing username |                 | secret_sauce | Epic sadface: Username is required                                        |
      | missing password | standard_user   |              | Epic sadface: Password is required                                        |

  @regression
  Scenario: Close the error message
    When I log in as "" with password ""
    And I close the error message
    Then I should not see an error message

  @regression
  Scenario: Products page requires login
    When I visit the products page directly
    Then I should see the error "Epic sadface: You can only access '/inventory.html' when you are logged in."

  @smoke
  Scenario: Logout
    When I log in as "standard_user" with password "secret_sauce"
    And I log out
    Then I should be on the login page
