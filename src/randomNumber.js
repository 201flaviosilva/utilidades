/**
 * Returns a random number between `min` and `max`, rounded to `precision` decimal places.
 *
 * Because of the rounding, the result can be equal to `max`.
 * Unlike `randomInt`, a single argument does not mean `0..value`: `max` keeps its default (1),
 * so `randomFloat(10)` returns a number between 1 and 10.
 *
 * @example
 * randomFloat(); // e.g. 0.37
 * randomFloat(0, 1); // e.g. 0.82
 * randomFloat(-10, 0, 5); // e.g. -3.14159
 * randomFloat(-550, 444); // e.g. 123.45
 *
 * @param {number} [min=0] - The lower bound.
 * @param {number} [max=1] - The upper bound.
 * @param {number} [precision=2] - The number of decimal places.
 * @returns {number} The random number.
 */
export function randomFloat(min = 0, max = 1, precision = 2) {
	if (max === undefined) {
		max = min;
		min = 0;
	}
	return parseFloat((Math.random() * (max - min) + min).toFixed(precision));
}

/**
 * Returns a random integer between `min` and `max`, both included, with a uniform distribution.
 * When only one value is given, returns an integer between 0 and that value.
 *
 * @example
 * randomInt(10); // 0 to 10
 * randomInt(0, 1); // 0 or 1
 * randomInt(-10, 0); // -10 to 0
 * randomInt(-550, 444); // -550 to 444
 *
 * @param {number} min - The lower bound (included), or the upper bound when `max` is omitted.
 * @param {number} [max] - The upper bound (included).
 * @returns {number} The random integer.
 */
export function randomInt(min, max) {
	if (max === undefined) {
		max = min;
		min = 0;
	}
	return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Returns a random number between `min` and `max`, with 2 decimal places.
 * Shortcut for `randomFloat(min, max)`.
 *
 * @example
 * randomNumber(); // e.g. 0.37
 * randomNumber(0, 1); // e.g. 0.82
 * randomNumber(-550, 444); // e.g. 123.45
 *
 * @param {number} [min=0] - The lower bound.
 * @param {number} [max=1] - The upper bound.
 * @returns {number} The random number.
 */
export function randomNumber(min, max) { return randomFloat(min, max) };