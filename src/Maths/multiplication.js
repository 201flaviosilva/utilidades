/**
 * Calculates the product of all the given numbers.
 *
 * Returns `1` when no number is given.
 *
 * @example
 * multiplication(); // 1
 * multiplication(1, 2); // 2
 * multiplication(1, 2, -5, 2.4, -6.5, 0.5); // 78
 * multiplication(1, 2, 3, 4, 5, 6, 7, 8, 9, 0); // 0
 * multiplication(-1, 2, 3, 4, 5, 6, 7, 8, -9); // 362880
 * multiplication(...[-1, 2, 3, 4, 5, 6, 7, 8, -9]); // 362880
 *
 * @param {...number} numbers - The numbers to multiply.
 * @returns {number} The product of the numbers.
 *
 * @function multiplication
 * @memberof Maths
 */
export function multiplication(...numbers) {
	return numbers.reduce((acc, curr) => acc * curr, 1);
}