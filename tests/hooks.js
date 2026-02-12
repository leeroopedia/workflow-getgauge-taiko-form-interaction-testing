/**
 * Gauge lifecycle hooks for browser management.
 *
 * Opens the browser before each scenario and closes it afterward.
 * Captures a screenshot on failure for inclusion in Gauge reports.
 */

"use strict";

const {
  openBrowser,
  closeBrowser,
  screenshot,
  setConfig,
} = require("taiko");
const taikoConfig = require("../config/taiko.config");

const headless = process.env.HEADLESS !== "false";

beforeSuite(async () => {
  setConfig({
    navigationTimeout: taikoConfig.navigationTimeout,
    retryInterval: taikoConfig.retryInterval,
    retryTimeout: taikoConfig.retryTimeout,
    waitForNavigation: taikoConfig.waitForNavigation,
  });
});

beforeScenario(async () => {
  const args = ["--disable-gpu", ...taikoConfig.browserArgs];
  if (headless) {
    args.push("--no-sandbox");
  }
  await openBrowser({ headless, args });
});

afterScenario(async () => {
  await closeBrowser();
});

gauge.customScreenshotWriter = async () => {
  const screenshotPath = await screenshot({ encoding: "base64" });
  return screenshotPath;
};
