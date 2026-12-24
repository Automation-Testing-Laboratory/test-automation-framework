@auth
Feature: Authentication

  @smoke @id:AUTH-001
  Scenario: A standard user logs in
    Given the customer is on the login page
    When the customer logs in as a locked-out user
    Then the customer sees the product inventory

  @negative @id:AUTH-002
  Scenario: A locked-out user is rejected
    Given the customer is on the login page
    When the customer logs in as a locked-out user
    Then the login is rejected with "Epic sadface: Sorry, this user has been locked out."
    When the customer opens the product inventory directly
    Then the customer is on the login page again

  @negative @id:AUTH-003
  Scenario: A wrong password is rejected
    Given the customer is on the login page
    When the customer logs in with a wrong password
    Then the login is rejected with "Epic sadface: Username and password do not match any user in this service"
