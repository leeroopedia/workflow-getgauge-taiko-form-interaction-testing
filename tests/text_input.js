/**
 * Step implementations for text input interactions.
 *
 * Covers typing into text fields by label or placeholder, clearing fields,
 * and typing with a keystroke delay.
 */

"use strict";

const {
  goto,
  write,
  into,
  textBox,
  clear,
  text,
} = require("taiko");

const targetUrl = process.env.TARGET_URL || "http://localhost:3000";

step("Navigate to the form page", async () => {
  await goto(targetUrl, { waitForEvents: ["DOMContentLoaded"] });
});

step("Navigate to <url>", async (url) => {
  const fullUrl = url.startsWith("http") ? url : `${targetUrl}${url}`;
  await goto(fullUrl, { waitForEvents: ["DOMContentLoaded"] });
});

step(
  "Write <content> into the <label> text field",
  async (content, label) => {
    await write(content, into(textBox(label)));
  }
);

step(
  'Write <content> into the text field with placeholder <placeholder>',
  async (content, placeholder) => {
    await write(content, into(textBox({ placeholder })));
  }
);

step("Clear the <label> text field", async (label) => {
  await clear(textBox(label));
});

step(
  'Write <content> into the <label> text field with delay <ms> ms',
  async (content, label, ms) => {
    await write(content, into(textBox(label)), { delay: parseInt(ms, 10) });
  }
);
