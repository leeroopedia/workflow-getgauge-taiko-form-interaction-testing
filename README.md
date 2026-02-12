# Gauge + Taiko Form Interaction Testing

> Automated end-to-end testing of HTML form interactions using Gauge as the test framework and Taiko as the browser automation engine.

## Overview

### What is this?

A ready-to-use test automation project that validates HTML forms through real browser interactions. It covers every common form element type -- text fields, dropdowns, checkboxes, radio buttons, file uploads, date pickers, range sliders, and color pickers -- using human-readable test specifications that non-technical team members can review and understand.

### Why use this?

Manually testing forms across browsers is tedious and error-prone. Forms are among the most bug-prone parts of any web application: dropdowns that don't save selections, checkboxes that lose state on page refresh, file uploads that silently fail. This project gives you a structured approach to form testing that catches these regressions automatically, with test specifications written in plain English rather than code.

### When to use this?

Use this when your application has forms that need reliable, repeatable test coverage -- registration flows, checkout pages, settings panels, data entry screens, or any UI that collects structured user input.

**Example use cases:**
- Regression testing a multi-step registration form across releases
- Validating that a checkout flow correctly handles all payment field types
- Testing file upload functionality with different file types and sizes
- Verifying that form validation rules trigger correctly for invalid input

---

## Quick Start

### Prerequisites

- **Node.js** 16+ (LTS recommended)
- **Gauge** test framework (`npm install -g @getgauge/cli`)
- **Chromium** (automatically downloaded by Taiko on install)

### Installation

```bash
git clone https://github.com/leeroopedia/workflow-getgauge-taiko-form-interaction-testing.git
cd workflow-getgauge-taiko-form-interaction-testing
npm install
```

### Basic Usage

```bash
# Run all form interaction tests
gauge run specs/

# Run a specific spec file
gauge run specs/form_interaction.spec

# Run in headed mode (watch the browser)
HEADLESS=false gauge run specs/

# Run tests matching a tag
gauge run --tags "text-input" specs/
```

---

## Project Structure

```
workflow-getgauge-taiko-form-interaction-testing/
├── README.md
├── package.json
├── manifest.json                # Gauge project manifest
├── env/
│   └── default/
│       └── default.properties   # Environment configuration
├── config/
│   └── taiko.config.js          # Taiko browser and timeout settings
├── specs/
│   ├── form_interaction.spec    # Main form interaction specification
│   ├── text_input.spec          # Text field testing specification
│   ├── selection_controls.spec  # Dropdown, checkbox, radio tests
│   ├── file_upload.spec         # File upload testing specification
│   └── specialized_inputs.spec  # Date, range, color input tests
├── tests/
│   ├── hooks.js                 # Browser lifecycle (before/after)
│   ├── text_input.js            # Text field step implementations
│   ├── selection_controls.js    # Selection control step implementations
│   ├── file_upload.js           # File upload step implementations
│   ├── specialized_inputs.js    # Specialized input step implementations
│   └── form_submission.js       # Submit and verify step implementations
├── fixtures/
│   └── sample_upload.txt        # Sample file for upload tests
├── scripts/
│   └── run_tests.sh             # Convenience test runner script
└── .github/
    └── workflows/
        └── ci.yml               # GitHub Actions CI pipeline
```

**Why this structure?** This follows Gauge project conventions: `specs/` holds human-readable test specifications, `tests/` holds the JavaScript step implementations that map specification steps to Taiko browser actions, `env/` holds environment-specific configuration, and `config/` holds Taiko-specific settings. This separation keeps the "what to test" (specs) cleanly apart from the "how to test" (step implementations).

---

## Configuration

### Environment Properties (`env/default/default.properties`)

| Property | Description | Default |
|----------|-------------|---------|
| `HEADLESS` | Run browser without GUI | `true` |
| `gauge_screenshots_dir` | Directory for failure screenshots | `reports/screenshots` |

### Taiko Settings (`config/taiko.config.js`)

| Parameter | Description | Default |
|-----------|-------------|---------|
| `navigationTimeout` | Max wait for page navigation (ms) | `30000` |
| `retryInterval` | Element search retry interval (ms) | `100` |
| `retryTimeout` | Element search timeout (ms) | `10000` |
| `observeTime` | Delay for observe mode (ms) | `3000` |

Override Taiko settings via environment variables:
```bash
TAIKO_NAVIGATION_TIMEOUT=60000 gauge run specs/
TAIKO_BROWSER_ARGS=--no-sandbox gauge run specs/
```

---

## Detailed Usage

### Step-by-Step Guide

#### 1. Navigate to a Form

Specs use a step like `Navigate to "<url>"` which calls Taiko's `goto()` API. The implicit wait mechanism automatically waits for navigation, XHR requests, and dynamic rendering to complete.

#### 2. Fill Text Fields

```
* Write "John Doe" into textBox "Full Name"
* Clear textBox "Email"
* Write "john@example.com" into textBox "Email"
```

Taiko's `write()` types text character-by-character simulating real keyboard input. Use `clear()` to remove existing content before typing.

#### 3. Interact with Selection Controls

```
* Select "United States" from dropDown "Country"
* Check checkBox "I agree to the terms"
* Select radioButton "Express Shipping"
```

Each control type has a dedicated API (`dropDown`, `checkBox`, `radioButton`) that locates elements by their associated label text.

#### 4. Upload Files

```
* Attach "fixtures/sample_upload.txt" to fileField "Resume"
```

Taiko's `attach()` API sets files on `<input type="file">` elements directly via the Chrome DevTools Protocol, bypassing the OS file dialog.

#### 5. Use Specialized Inputs

```
* Select "2024-06-15" from timeField "Start Date"
* Set range "Volume" to "75"
* Select color "#ff5733" from color picker "Theme Color"
```

Date/time, range, and color inputs have dedicated APIs that set values programmatically for reliability.

#### 6. Submit and Verify

```
* Click button "Submit"
* Assert text "Form submitted successfully" exists
```

After clicking submit, Taiko waits for navigation and then verifies expected text appears on the page.

### Advanced Options

#### Running in Docker

```bash
docker run -v $(pwd):/app -w /app node:18 bash -c \
  "npm install -g @getgauge/cli && npm install && gauge run specs/"
```

Add these Chromium flags for containerized environments:
```
TAIKO_BROWSER_ARGS=--no-sandbox,--disable-gpu,--disable-dev-shm-usage
```

#### Parallel Execution

```bash
gauge run --parallel -n 4 specs/
```

#### Custom Target URL

```bash
TARGET_URL=https://staging.example.com/form gauge run specs/
```

---

## Writing New Tests

### 1. Create a specification in `specs/`

```markdown
# My Form Test

## Scenario: Fill out contact form

* Navigate to "/contact"
* Write "Jane" into textBox "First Name"
* Write "jane@test.com" into textBox "Email"
* Click button "Send"
* Assert text "Message sent" exists
```

### 2. Implement any new steps in `tests/`

```javascript
const { Step } = require("gauge-ts");
const { write, into, textBox } = require("taiko");

module.exports = class ContactSteps {
  @Step("Write <text> into textBox <label>")
  async writeIntoTextBox(text, label) {
    await write(text, into(textBox(label)));
  }
};
```

---

## Development

### Running Tests
```bash
# Full test suite
gauge run specs/

# With verbose output
gauge run --verbose specs/

# Specific tags
gauge run --tags "smoke" specs/
```

### Linting
```bash
npx eslint tests/
```

---

## References

- [Taiko Documentation](https://docs.taiko.dev)
- [Taiko API Reference](https://docs.taiko.dev/api/reference)
- [Gauge Documentation](https://docs.gauge.org)
- [Taiko GitHub Repository](https://github.com/getgauge/taiko)
- [File Upload and Download Guide](https://docs.taiko.dev/file_upload_and_download)

---

## License

MIT
