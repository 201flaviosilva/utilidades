/**
 * Subtracts each of the following numbers from the first one, from left to right.
 *
 * Returns `0` when no number is given and the number itself when only one is given.
 *
 * @example subtraction(); // 0
 * @example subtraction(1); // 1
 * @example subtraction(1, 2); // -1
 * @example subtraction(1, 2, 3, 4, 5, 6, 7, 8, 9, 0); // -43
 * @example subtraction(-1, 2, 3, 4, 5, 6, 7, 8, -9); // -27
 * @example subtraction(...[-1, 2, 3, 4, 5, 6, 7, 8, -9]); // -27
 *
 * @param {...number} numbers - The minuend followed by the numbers to subtract.
 * @returns {number} The result of the successive subtractions.
 *
 * @throws {Error} If any number after the first is not of type `number`.
 *
 * @function subtraction
 * @memberof Maths
 */
export function subtraction(...numbers) {
	if (!numbers.length) return 0;
	else if (numbers.length === 1) return numbers[0];

	let result = numbers[0];
	for (let i = 1; i < numbers.length; i++) {
		if (typeof numbers[i] !== "number") {
			throw new Error(`The element at position ${i} is not a number`);
		}
		result -= numbers[i];
	}
	return result;
}