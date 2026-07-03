Feature: Verify login functionality

  Scenario: Verify login functionality using valid credentials
    Given User is in login page
    When User login using "splaywright@gmail.com" and "Gomasa@1988"
    Then User should be in dashboard page
