/**
 * Step implementations for selection controls: dropdowns, checkboxes,
 * and radio buttons.
 *
 * Each control type uses Taiko's element-specific wrapper API, which
 * locates elements by their associated label text.
 */

"use strict";

const {
  dropDown,
  checkBox,
  radioButton,
} = require("taiko");
const assert = require("assert");

// --- Dropdown steps ---

step(
  'Select <value> from the <label> dropdown',
  async (value, label) => {
    await dropDown(label).select(value);
  }
);

step(
  'Select option at index <index> from the <label> dropdown',
  async (index, label) => {
    await dropDown(label).select({ index: [parseInt(index, 10)] });
  }
);

// --- Checkbox steps ---

step('Check the <label> checkbox', async (label) => {
  await checkBox(label).check();
});

step('Uncheck the <label> checkbox', async (label) => {
  await checkBox(label).uncheck();
});

step(
  'Verify the <label> checkbox is checked',
  async (label) => {
    const checked = await checkBox(label).isChecked();
    assert.strictEqual(checked, true, `Expected "${label}" checkbox to be checked`);
  }
);

step(
  'Verify the <label> checkbox is unchecked',
  async (label) => {
    const checked = await checkBox(label).isChecked();
    assert.strictEqual(checked, false, `Expected "${label}" checkbox to be unchecked`);
  }
);

// --- Radio button steps ---

step('Select the <label> radio button', async (label) => {
  await radioButton(label).select();
});

step(
  'Verify the <label> radio button is selected',
  async (label) => {
    const selected = await radioButton(label).isSelected();
    assert.strictEqual(selected, true, `Expected "${label}" radio button to be selected`);
  }
);
