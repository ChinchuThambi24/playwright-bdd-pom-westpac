Feature: Login and basic flows on saucedemo

  Background:
    Given I open the saucedemo application

  @validlogin @smoke
  Scenario: Successful login with valid credentials
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the products page

  @invalidlogin
  Scenario: Failed login with invalid credentials
    When I login with username "invalid_user" and password "wrong"
    Then I should see an authentication error
