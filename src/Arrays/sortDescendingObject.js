/**
 * Sorts an array of objects in descending order by a numeric property.
 *
 * By default returns a sorted copy and keeps the original array unchanged.
 *
 * @example
 * sortDescendingObject([{a:3},{a:1},{a:2}], "a"); // [{a:3},{a:2},{a:1}]
 *
 * @template {Object<string, *>} T
 * @param {Array<T>} arr - The array to sort.
 * @param {string} prop - The property to sort by. Its values must be numbers.
 * @param {boolean} [mutateOriginal=false] - If `true`, sorts the original array instead of a copy.
 * @returns {Array<T>} The sorted array (a new one, or `arr` itself when `mutateOriginal` is `true`).
 *
 * @function sortDescendingObject
 * @memberof Arrays
 */
export function sortDescendingObject(arr, prop, mutateOriginal = false) {
	if (!mutateOriginal) return [...arr].sort((a, b) => b[prop] - a[prop]);
	return arr.sort((a, b) => b[prop] - a[prop]);
}