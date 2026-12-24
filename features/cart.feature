@cart
Feature: Cart

  @regression @id:CART-001
  Scenario: The cart badge follows the cart
    Given the customer is logged in
    When the customer adds a product to the cart
    Then the cart badge shows "1"
    When the customer removes the product from the cart
    Then the cart has no badge
