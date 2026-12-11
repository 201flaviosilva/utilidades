/**
 * Calculates the factorial of a number: the product of all integers from 1 up to the number.
 *
 * Numbers lower than or equal to 1 are returned unchanged, so `factorial(0)` returns `0`
 * (not `1`) and negative numbers return themselves. Non-integer numbers multiply
 * `n * (n - 1) * …` until the factor drops to 1 or below.
 *
 * @see {@link https://en.wikipedia.org/wiki/Factorial}
 *
 * @example factorial(0); // 0
 * @example factorial(1); // 1
 * @example factorial(1.2); // 0.23999999999999994
 * @example factorial(4); // 24
 * @example factorial(6); // 720
 * @example factorial(10); // 3628800
 *
 * @param {number} number - The number to calculate the factorial of.
 * @returns {number} The factorial of the number.
 *
 * @function factorial
 * @memberof Maths
 */
export function factorial(number) {
	if (number <= 1) return number;
	return number * factorial(number - 1);
}