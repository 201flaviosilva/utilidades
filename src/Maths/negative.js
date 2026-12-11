/**
 * Returns the negative of the absolute value of a number.
 *
 * Positive numbers become negative, negative numbers stay negative and `0` (or `-0`) returns `0`.
 *
 * @example
 * negative(10); // -10
 * negative(0); // 0
 * negative(-5); // -5
 *
 * @param {number} number - The number to convert.
 * @returns {number} `-Math.abs(number)`, or `0` for zero.
 *
 * @function negative
 * @memberof Maths
 */
export function negative(number) {
	return number === 0 ? 0 : -Math.abs(number);
};