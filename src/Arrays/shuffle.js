/**
 * Randomizes the order of the items of an array with the Fisher–Yates algorithm (uniform distribution).
 *
 * By default **the original array is shuffled in place** and returned.
 * Pass `mutateOriginal` as `false` to get a new array instead; the original array is not changed
 * and the new array keeps the same item references (shallow copy).
 *
 * @example shuffle(["A", "B", "C"]); // e.g. ["B","A","C"]
 * @example shuffle([1,2,3,4,5,6,7,8,9]); // e.g. [8,5,1,4,3,6,9,2,7]
 * @example shuffle([{a:1},{b:2},{c:3}], false); // e.g. [{a:1},{c:3},{b:2}] (original untouched)
 *
 * @template T
 * @param {Array<T>} array - The array to shuffle.
 * @param {boolean} [mutateOriginal=true] - Whether to shuffle the given array in place.
 * @returns {Array<T>} The shuffled array (`array` itself, or a new array when `mutateOriginal` is `false`).
 *
 * @function shuffle
 * @memberof Arrays
 */
export function shuffle(array, mutateOriginal = true) {
	const result = mutateOriginal ? array : [...array];

	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}

	return result;
}