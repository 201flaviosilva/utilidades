// import pck from "../package.json" assert { type: "json" };
import pck from "../package.json";

/**
 * Returns the version of the library, as written in its `package.json`.
 *
 * @example
 * getVersion(); // "2.0.0"
 *
 * @returns {string} The library version.
 */
export function getVersion() { return pck.version; }