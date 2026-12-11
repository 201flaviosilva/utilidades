/**
 * Checks if at least one item exists in both arrays.
 *
 * Items are compared with `Array.prototype.includes` (strict equality, `NaN` equals `NaN`), so objects only match by reference.
 *
 * @example
 * isItemInCommon([1, 2, 3], [2, 3, 4]); // true
 * isItemInCommon(["A", "B", "C"], ["B", "C", "D"]) // true
 * isItemInCommon([1, 2, 3], [4, 5, 6]); // false
 *
 * @param {Array<*>} arr1 - The first array.
 * @param {Array<*>} arr2 - The second array.
 * @returns {boolean} `true` if any item of `arr1` is also in `arr2`.
 *
 * @function isItemInCommon
 * @memberof Arrays
 */
export function isItemInCommon(arr1, arr2) {
	return arr1.some(item => arr2.includes(item));
}