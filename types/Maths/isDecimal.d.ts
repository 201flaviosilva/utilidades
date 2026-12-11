/**
 * Checks whether a number has a fractional part.
 *
 * @example
 * isDecimal(1.5); // true
 * isDecimal(-0.1); // true
 * isDecimal(1); // false
 * isDecimal(NaN); // throws Error
 *
 * @param {number} number - The number to check.
 * @returns {boolean} `true` when the number has a fractional part, `false` otherwise.
 *
 * @throws {Error} If the input is not a finite number (not a number, `NaN` or `±Infinity`).
 *
 * @function isDecimal
 * @memberof Maths
 */
export function isDecimal(number: number): boolean;
