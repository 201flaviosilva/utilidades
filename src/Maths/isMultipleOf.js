/**
 * Checks whether a number is a multiple of another (divides by it with no remainder).
 *
 * `0` is a multiple of every non-zero number; any number with a divisor of `0` returns `false`.
 *
 * @example
 * isMultipleOf(1, 2); // false
 * isMultipleOf(1, 1); // true
 * isMultipleOf(10, 2); // true
 * isMultipleOf(0, 2); // true
 * isMultipleOf(0, 0); // false
 * isMultipleOf(7, 21); // false
 * isMultipleOf(100, 21); // false
 * isMultipleOf(15, 5); // true
 * isMultipleOf(14, 5); // false
 *
 * @param {number} dividend - The number to check.
 * @param {number} divisor - The number it should be a multiple of.
 * @returns {boolean} `true` when `dividend` is a multiple of `divisor`.
 *
 * @function isMultipleOf
 * @memberof Maths
 */
export function isMultipleOf(dividend, divisor) { return dividend % divisor == 0 }