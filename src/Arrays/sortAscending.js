/**
 * Sorts an array of numbers in ascending order (numeric comparison, not alphabetical).
 *
 * By default returns a sorted copy and keeps the original array unchanged.
 *
 * @example
 * const myArr = [10,4,2,7,1,0,11,4,2,3,5,8,4,3,0,6];
 * const myNewSortedArr = sortAscending(myArr); // [0,0,1,2,2,3,3,4,4,4,5,6,7,8,10,11]
 * sortAscending(myArr, true); // sorts myArr itself and returns it
 *
 * @param {number[]} arr - The array to sort.
 * @param {boolean} [mutateOriginal=false] - If `true`, sorts the original array instead of a copy.
 * @returns {number[]} The sorted array (a new one, or `arr` itself when `mutateOriginal` is `true`).
 *
 * @function sortAscending
 * @memberof Arrays
 */
export function sortAscending(arr, mutateOriginal = false) {
	if (!mutateOriginal) return [...arr].sort((a, b) => a - b);
	return arr.sort((a, b) => a - b);
}