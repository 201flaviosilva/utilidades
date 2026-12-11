/**
 * Checks whether a value is a number other than `NaN`.
 *
 * Numeric strings return `false`; `Infinity` and `-Infinity` return `true`.
 *
 * @example
 * isValidNumber(42); // true
 * isValidNumber(0); // true
 * isValidNumber(-1); // true
 * isValidNumber(3.14); // true
 * isValidNumber(NaN); // false
 * isValidNumber(null); // false
 * isValidNumber(); // false
 * isValidNumber("42"); // false
 *
 * @param {*} [number] - The value to check.
 * @returns {boolean} `true` when the value is of type `number` and is not `NaN`.
 *
 * @function isValidNumber
 * @memberof Maths
 */
export function isValidNumber(number) {
	return typeof number === "number" && !isNaN(number);
}