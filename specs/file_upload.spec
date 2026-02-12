# File Upload Testing

Validates file attachment to file input fields using Taiko's attach and
fileField APIs.

## Scenario: Upload a single file

Tags: file-upload

* Navigate to the form page
* Upload "fixtures/sample_upload.txt" to the "Attachment" file field
* Click the "Upload" button
* Verify the text "File uploaded" is visible on the page

## Scenario: Upload a file using proximity selector

Tags: file-upload

* Navigate to the form page
* Upload "fixtures/sample_upload.txt" to the file field above the "Upload" button
