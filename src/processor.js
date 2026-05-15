/**
 * Context7 Test - JavaScript Source File
 * Contains unique identifiers for testing source code indexing.
 */

/**
 * Unique class only in source code.
 * Identifier: PHOENIX_RISING_5566_SOURCE_ONLY
 */
class PhoenixRising {
  constructor() {
    this.marker = "PHOENIX_RISING_5566_SOURCE_ONLY";
  }

  /**
   * Ignite the phoenix process.
   * Unique marker: PHOENIX_IGNITE_SRC
   */
  ignite() {
    return { status: "ignited", marker: "PHOENIX_IGNITE_SRC" };
  }
}

/**
 * Unique function only in source code.
 * Identifier: AURORA_BOREALIS_1234_SOURCE
 */
function auroraProcess(input) {
  // Unique marker: AURORA_PROCESS_SRC_ONLY
  return {
    processed: true,
    marker: "AURORA_PROCESS_SRC_ONLY",
    input
  };
}

/**
 * Shared function documented in both docs and source.
 * Marker: SHARED_JS_FUNCTION_BOTH_PLACES_9876
 */
function sharedJavaScriptFunction() {
  // This exists in both documentation and source code
  return "SHARED_JS_FUNCTION_BOTH_PLACES_9876";
}

module.exports = { PhoenixRising, auroraProcess, sharedJavaScriptFunction };