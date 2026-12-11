/**
 * Checks whether the given object has no own enumerable keys.
 *
 * Arrays and strings also work (an empty one returns `true`). Throws a `TypeError` for `null` or `undefined`.
 *
 * @example
 * isObjectEmpty({}); // true
 * isObjectEmpty({ beep: "beep" }); // false
 * isObjectEmpty([]); // true
 *
 * @param {Object} obj - The object to check.
 * @returns {boolean} `true` if the object has no own enumerable keys.
 * @throws {TypeError} If `obj` is `null` or `undefined`.
 */
export function isObjectEmpty(obj) { return Object.keys(obj).length === 0; }