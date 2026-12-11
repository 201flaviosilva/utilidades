/**
 * Returns a random item of an array, every item having the same probability.
 *
 * Returns `undefined` when the array is empty.
 *
 * @see {@link https://www.w3schools.com/python/ref_random_choice.asp}
 *
 * @example choice(["A", "B", "C"]); // e.g. "B"
 * @example choice([10, 5, 123]); // e.g. 10
 * @example choice([]); // undefined
 *
 * @template T
 * @param {Array<T>} array - The array to pick an item from.
 * @returns {T | undefined} A random item of the array.
 *
 * @function choice
 * @memberof Arrays
 */
export function choice(array) {
	return array[Math.floor(Math.random() * array.length)];
}