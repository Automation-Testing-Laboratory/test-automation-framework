@checkout
Feature: Checkout

  @smoke @id:CHECKOUT-001
  Scenario: A customer completes a checkout with correct totals
    Given the customer is logged in
    And the customer starts a checkout with two products
    When the customer submits complete checkout information
    Then the subtotal is the sum of the two product prices
    And the total is the subtotal plus tax
    When the customer finishes the order
    Then the customer sees that the order is completed

  @negative @id:CHECKOUT-002
  Scenario Outline: Checkout is rejected without a <field>
    Given the customer is logged in
    And the customer starts a checkout with two products
    When the customer submits checkout information without a <field>
    Then the checkout is rejected with "<message>"

    Examples:
      | field       | message                        |
      | first name  | Error: First Name is required  |
      | last name   | Error: Last Name is required   |
      | postal code | Error: Postal Code is required |
