/**
 * Step implementations for file upload interactions.
 *
 * Uses Taiko's attach() API to set files on <input type="file"> elements
 * via the Chrome DevTools Protocol, bypassing the OS file dialog.
 */

"use strict";

const path = require("path");
const {
  attach,
  fileField,
  above,
  button,
} = require("taiko");

step(
  'Upload <filepath> to the <label> file field',
  async (filepath, label) => {
    const resolved = path.resolve(process.cwd(), filepath);
    await attach(resolved, fileField(label));
  }
);

step(
  'Upload <filepath> to the file field above the <buttonLabel> button',
  async (filepath, buttonLabel) => {
    const resolved = path.resolve(process.cwd(), filepath);
    await attach(resolved, fileField(above(button(buttonLabel))));
  }
);
