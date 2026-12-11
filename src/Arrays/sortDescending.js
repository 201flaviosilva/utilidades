/**
 * Sorts an array of numbers in descending order (numeric comparison, not alphabetical).
 *
 * By default returns a sorted copy and keeps the original array unchanged.
 *
 * @example
 * const myArr = [10,4,2,7,1,0,11,4,2,3,5,8,4,3,0,6];
 * const myNewSortedArr = sortDescending(myArr); // [11,10,8,7,6,5,4,4,4,3,3,2,2,1,0,0]
 * sortDescending(myArr, true); // sorts myArr itself and returns it
 *
 * @param {number[]} arr - The array to sort.
 * @param {boolean} [mutateOriginal=false] - If `true`, sorts the original array instead of a copy.
 * @returns {number[]} The sorted array (a new one, or `arr` itself when `mutateOriginal` is `true`).
 *
 * @function sortDescending
 * @memberof Arrays
 */
export function sortDescending(arr, mutateOriginal = false) {
	if (!mutateOriginal) return [...arr].sort((a, b) => b - a);
	return arr.sort((a, b) => b - a);
}