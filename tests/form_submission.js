/**
 * Step implementations for form submission and result verification.
 *
 * Uses Taiko's click() for submission and text().exists() for asserting
 * that expected content appears on the resulting page.
 */

"use strict";

const {
  click,
  button,
  text,
} = require("taiko");
const assert = require("assert");

step('Click the <label> button', async (label) => {
  await click(button(label));
});

step(
  'Verify the text <content> is visible on the page',
  async (content) => {
    const exists = await text(content).exists();
    assert.ok(exists, `Expected text "${content}" to be visible on the page`);
  }
);
