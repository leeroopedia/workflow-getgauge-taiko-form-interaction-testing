/**
 * Taiko configuration settings.
 *
 * These values are applied in the BeforeSuite hook via setConfig().
 * Override individual settings with environment variables:
 *   TAIKO_NAVIGATION_TIMEOUT, TAIKO_RETRY_TIMEOUT, TAIKO_BROWSER_ARGS
 */

module.exports = {
  /** Maximum time to wait for page navigation to complete (ms). */
  navigationTimeout: parseInt(process.env.TAIKO_NAVIGATION_TIMEOUT, 10) || 30000,

  /** Interval between element search retries (ms). */
  retryInterval: parseInt(process.env.TAIKO_RETRY_INTERVAL, 10) || 100,

  /** Maximum time to wait for an element to appear (ms). */
  retryTimeout: parseInt(process.env.TAIKO_RETRY_TIMEOUT, 10) || 10000,

  /** Delay in observe mode for visual debugging (ms). */
  observeTime: parseInt(process.env.TAIKO_OBSERVE_TIME, 10) || 3000,

  /** Whether to wait for navigation after actions like click. */
  waitForNavigation: true,

  /**
   * Extra Chromium launch arguments.
   * For Docker/CI: --no-sandbox,--disable-gpu,--disable-dev-shm-usage
   */
  browserArgs: process.env.TAIKO_BROWSER_ARGS
    ? process.env.TAIKO_BROWSER_ARGS.split(",")
    : [],
};
