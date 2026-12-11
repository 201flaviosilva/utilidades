/**
 * Checks if an array is sorted from lowest to highest (ascending, equal neighbours allowed).
 *
 * Elements are compared with the `>` operator, so numbers are compared by value and strings alphabetically.
 * An empty array, or an array with one element, is sorted.
 *
 * @example
 * isSorted([]) // true
 * isSorted([0,0,0,0]) // true
 * isSorted([2,1,4]) // false
 * isSorted([3,2,1]) // false
 * isSorted([1,2,3]) // true
 * isSorted(["B","A","D"]) // false
 * isSorted(["A","B","C"]) // true
 *
 * @param {Array<*>} [arr=[]] - The array to check.
 * @returns {boolean} `true` if the array is sorted in ascending order.
 *
 * @function isSorted
 * @memberof Arrays
 */
export function isSorted(arr = []) {
	for (let i = 0; i < arr.length - 1; i++) {
		if (arr[i] > arr[i + 1]) return false;
	}
	return true;
}