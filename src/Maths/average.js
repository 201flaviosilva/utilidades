import { sum } from "./sum.js";

/**
 * Calculates the average (arithmetic mean) of all the given numbers.
 *
 * Returns `0` when no number is given.
 *
 * @example average(); // 0
 * @example average(1); // 1
 * @example average(1, 2); // 1.5
 * @example average(5, 4, 3, 6, 7, 3, 1, 8); // 4.625
 * @example average(1, 2, 3, 4, 5, 6, 7, 8, 9); // 5
 * @example average(-1, 2, 3, 4, 5, 6, 7, 8, -9); // 2.7777777777777777
 * @example average(...[1, 2, 3, 4, 5, 6]); // 3.5
 *
 * @param {...number} numbers - The numbers to average.
 * @returns {number} The mean of the numbers, or `0` when none is given.
 *
 * @function average
 * @memberof Maths
 */
export function average(...numbers) {
	if (!numbers.length) return 0;
	return sum(...numbers) / numbers.length;
}