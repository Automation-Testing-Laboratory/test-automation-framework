@auth
Feature: Authentication

  @smoke @id:AUTH-001
  Scenario: A standard user logs in
    Given the customer is on the login page
    When the customer logs in as a standard user
    Then the customer sees the product inventory
