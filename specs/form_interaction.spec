# Form Interaction Testing

An end-to-end workflow for automating HTML form interactions, covering text input,
selection controls, file uploads, specialized inputs, and form submission.

## Scenario: Complete a form with all field types

Tags: smoke, full-form

* Navigate to the form page
* Write "Jane Doe" into the "Full Name" text field
* Write "jane.doe@example.com" into the "Email" text field
* Select "United States" from the "Country" dropdown
* Check the "Subscribe to newsletter" checkbox
* Select the "Female" radio button
* Upload "fixtures/sample_upload.txt" to the "Attachment" file field
* Click the "Submit" button
* Verify the text "Form submitted successfully" is visible on the page

## Scenario: Clear and re-enter text fields

Tags: text-input

* Navigate to the form page
* Write "initial value" into the "Full Name" text field
* Clear the "Full Name" text field
* Write "corrected value" into the "Full Name" text field
