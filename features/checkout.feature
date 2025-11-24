Feature: Add items, sort, checkout end-to-end

  Background:
    Given I open the saucedemo application
    And I login with username "standard_user" and password "secret_sauce"

  @e2e
  Scenario: Add multiple items to cart and complete checkout
    When I add items with names "Sauce Labs Backpack" and "Sauce Labs Bike Light" to cart
    And I go to the cart and proceed to checkout
    And I fill checkout information with firstName "John" lastName "Doe" postalCode "4000"
    Then I should complete the order and see the confirmation
    
  @sortproducts
  Scenario: Sort products by price low to high and verify sort
    When I sort products by "Price (low to high)"
    Then products should be sorted by ascending price