# Text Input Testing

Validates text entry into standard input fields, textareas, and content-editable
elements using Taiko's write, clear, and textBox APIs.

## Scenario: Type into a text field by label

Tags: text-input

* Navigate to the form page
* Write "John" into the "First Name" text field
* Write "Doe" into the "Last Name" text field

## Scenario: Type into a text field by placeholder

Tags: text-input

* Navigate to the form page
* Write "user@example.com" into the text field with placeholder "Enter your email"

## Scenario: Type into a textarea

Tags: text-input

* Navigate to the form page
* Write "This is a detailed message." into the "Comments" text field

## Scenario: Clear an existing field value before typing

Tags: text-input

* Navigate to the form page
* Write "old@example.com" into the "Email" text field
* Clear the "Email" text field
* Write "new@example.com" into the "Email" text field

## Scenario: Type with a keystroke delay

Tags: text-input, slow

* Navigate to the form page
* Write "slow typing" into the "Full Name" text field with delay "50" ms
