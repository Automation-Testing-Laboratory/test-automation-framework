@inventory
Feature: Inventory

  @regression @id:INVENTORY-001
  Scenario: Products are sorted by price from low to high
    Given the customer is logged in
    When the customer sorts the products by price from low to high
    Then no product is cheaper than the one before it
