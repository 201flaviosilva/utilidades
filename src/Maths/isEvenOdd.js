/**
 * Checks whether a number is even (an integer divisible by 2).
 *
 * Works for negative numbers; non-integer numbers return `false`.
 *
 * @example
 * isEven(1); // false
 * isEven(2); // true
 * isEven(-4); // true
 * isEven(0); // true
 * isEven(2.5); // false
 *
 * @param {number} number - The number to check.
 * @returns {boolean} `true` when the number is even.
 *
 * @function isEven
 * @memberof Maths
 */
export function isEven(number) { return number % 2 === 0; }

/**
 * Checks whether a number is odd (an integer not divisible by 2).
 *
 * Works for negative numbers; non-integer numbers return `false`.
 *
 * @example
 * isOdd(1); // true
 * isOdd(2); // false
 * isOdd(-3); // true
 * isOdd(2.5); // false
 *
 * @param {number} number - The number to check.
 * @returns {boolean} `true` when the number is odd.
 *
 * @function isOdd
 * @memberof Maths
 */
export function isOdd(number) { return Math.abs(number % 2) === 1; }