# Selection Controls Testing

Validates interaction with dropdown menus, checkboxes, and radio buttons using
Taiko's element-specific selector APIs.

## Scenario: Select an option from a dropdown

Tags: selection

* Navigate to the form page
* Select "Canada" from the "Country" dropdown

## Scenario: Select a dropdown option by index

Tags: selection

* Navigate to the form page
* Select option at index "2" from the "Country" dropdown

## Scenario: Check and uncheck a checkbox

Tags: selection

* Navigate to the form page
* Check the "Agree to terms" checkbox
* Verify the "Agree to terms" checkbox is checked
* Uncheck the "Agree to terms" checkbox
* Verify the "Agree to terms" checkbox is unchecked

## Scenario: Select a radio button

Tags: selection

* Navigate to the form page
* Select the "Express" radio button
* Verify the "Express" radio button is selected
