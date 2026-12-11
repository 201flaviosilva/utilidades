/**
 * Divides the first number by each of the following numbers, from left to right.
 *
 * Returns `0` when no number is given and the number itself when only one is given.
 *
 * @example division(); // 0
 * @example division(1); // 1
 * @example division(1, 2); // 0.5
 * @example division(1000, 10); // 100
 * @example division(20, 10, 5); // 0.4
 * @example division(100, 2, 5); // 10
 *
 * @param {...number} numbers - The dividend followed by the divisors.
 * @returns {number} The result of the successive divisions.
 *
 * @function division
 * @memberof Maths
 */
export function division(...numbers) {
	if (!numbers.length) return 0;
	else if (numbers.length === 1) return numbers[0];

	let result = numbers[0];
	for (let i = 1; i < numbers.length; i++) {
		result /= numbers[i];
	}
	return result;
}