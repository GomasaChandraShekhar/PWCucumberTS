Feature: Verify login functionality

  Scenario: Verify login functionality using valid credentials
    Given User is in login page
    When User login using "splaywright@gmail.com" and "Gomasa@1988"
    Then User should be in dashboard page

  Scenario: Verify login functionality using invalid credentials
    Given User is in login page
    When User login using "splaywright@gmail.com" and "Gomasa@198811"
    Then User should see error message

  Scenario Outline: Verify login functionality
    Given User is in login page
    When User login using "<email>" and "<password>"
    Then Verify login status using "<status>"

    Examples:
      | email                   | password      | status  |
      | splaywright@gmail.com   | Gomasa@1988   | valid   |
      | splaywright11@gmail.com | Gomasa@1988   | invalid |
      | splaywright@gmail.com   | Gomasa@198811 | invalid |
      | splaywright11@gmail.com | Gomasa@198811 | invalid |
