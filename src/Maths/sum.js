/**
 * Calculates the sum of all the given numbers.
 *
 * Returns `0` when no number is given.
 *
 * @example sum(); // 0
 * @example sum(1, 1); // 2
 * @example sum(1, 2, -5, 2.5, -6.5); // -6
 * @example sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 0); // 45
 * @example sum(-1, 2, 3, 4, 5, 6, 7, 8, -9); // 25
 * @example sum(...[-1, 2, 3, 4, 5, 6, 7, 8, -9]); // 25
 *
 * @param {...number} numbers - The numbers to add.
 * @returns {number} The sum of the numbers.
 *
 * @function sum
 * @memberof Maths
 */
export function sum(...numbers) {
	return numbers.reduce((acc, curr) => acc + curr, 0);
}