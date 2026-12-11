/**
 * Returns a copy of the string with its first character in upper case; the rest is left unchanged.
 *
 * @example
 * capitalize("hello"); // "Hello"
 * capitalize("hello World"); // "Hello World"
 * capitalize(""); // ""
 * capitalize(42); // throws TypeError
 *
 * @param {string} input - The string to capitalize.
 * @returns {string} The string with its first character in upper case.
 *
 * @throws {TypeError} If `input` is not a string.
 *
 * @function capitalize
 * @memberof Strings
 */
export function capitalize(input: string): string;
