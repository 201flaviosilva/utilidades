/**
 * Reverses the order of the characters of a string.
 *
 * Works on UTF-16 code units, so characters made of two units (such as most emoji) are broken.
 *
 * @example reverseString("beep"); // "peeb"
 * @example reverseString("Beep Boop"); // "pooB peeB"
 * @example reverseString("beep boop 1 20"); // "02 1 poob peeb"
 *
 * @param {string} str - The text to reverse.
 * @returns {string} The reversed text.
 */
export function reverseString(str) { return str.split("").reverse().join(""); }