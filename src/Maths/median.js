import { isEven } from "./isEvenOdd.js";
import { sortAscending } from "../Arrays/sortAscending.js";

/**
 * Returns the median (middle value) of the given numbers.
 *
 * The numbers are sorted first, so their order does not matter. With an even count the
 * result is the mean of the two middle values. Returns `0` when no number is given.
 *
 * @example median(); // 0
 * @example median(1); // 1
 * @example median(1, 2); // 1.5
 * @example median(3, 1, 2); // 2
 * @example median(1, 2, 3, 4); // 2.5
 * @example median(1, 2, 3, 4, 5); // 3
 * @example median(...[1, 2, 3, 4]); // 2.5
 *
 * @param {...number} numbers - The numbers to get the median of.
 * @returns {number} The median, or `0` when no number is given.
 *
 * @function median
 * @memberof Maths
 */
export function median(...numbers) {
	const { length } = numbers;
	if (!length) return 0;

	sortAscending(numbers, true);

	if (isEven(length)) return (numbers[length / 2 - 1] + numbers[length / 2]) / 2;
	return numbers[(length - 1) / 2];
}