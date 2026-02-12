/**
 * Step implementations for specialized input types: date/time fields,
 * range sliders, and color pickers.
 *
 * These inputs use dedicated Taiko wrapper APIs that set values
 * programmatically for reliability instead of simulating keyboard input.
 */

"use strict";

const {
  timeField,
  range,
  color,
} = require("taiko");

step(
  'Select <value> from the <label> time field',
  async (value, label) => {
    await timeField(label).select(new Date(value));
  }
);

step(
  'Set the <label> range to <value>',
  async (label, value) => {
    await range(label).select(parseFloat(value));
  }
);

step(
  'Select <value> from the <label> color picker',
  async (value, label) => {
    await color(label).select(value);
  }
);
