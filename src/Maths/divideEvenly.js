/**
 * Returns `numberDivisions` evenly spaced numbers from `min` to `max`, both included.
 *
 * With `numberDivisions` set to 1 the step is a division by zero, so the result is `[NaN]`.
 *
 * @example divideEvenly(); // [0, 2.5, 5, 7.5, 10]
 * @example divideEvenly(0, 10, 2); // [0, 10]
 * @example divideEvenly(-45, 45, 3); // [-45, 0, 45]
 *
 * @param {number} [min=0] - The first value of the result.
 * @param {number} [max=10] - The last value of the result.
 * @param {number} [numberDivisions=5] - How many values to return.
 * @returns {number[]} The evenly spaced numbers, in ascending order when `min < max`.
 *
 * @function divideEvenly
 * @memberof Maths
 */
export function divideEvenly(min = 0, max = 10, numberDivisions = 5) {
	const result = [];
	const step = (max - min) / (numberDivisions - 1);
	for (let i = 0; i < numberDivisions; i++) {
		result.push(min + (step * i));
	}
	return result;
}

/**
 * Returns `numberDivisions` evenly spaced numbers from `-spread` to `spread`, both included, centred on 0.
 *
 * Returns `[0]` when `numberDivisions` is 1 or less.
 *
 * @example divideEvenlyWithSpread(); // [-5, 0, 5]
 * @example divideEvenlyWithSpread(5, 10); // [-10, -5, 0, 5, 10]
 * @example divideEvenlyWithSpread(1); // [0]
 *
 * @param {number} [numberDivisions=3] - How many values to return.
 * @param {number} [spread=5] - The distance between 0 and the first and last values.
 * @returns {number[]} The evenly spaced numbers.
 *
 * @function divideEvenlyWithSpread
 * @memberof Maths
 */
export function divideEvenlyWithSpread(numberDivisions = 3, spread = 5) {
	if (numberDivisions <= 1) return [0];

	const result = [];

	for (let i = 0; i < numberDivisions; i++) {
		result.push(-spread + i * (2 * spread) / (numberDivisions - 1));
	}

	return result;
}