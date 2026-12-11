/**
 * Checks if all the elements of an array are equal.
 *
 * Elements are compared by their `JSON.stringify` representation, so arrays and objects are compared by content.
 * Object keys must be in the same order to be considered equal. An empty array returns `true`.
 *
 * @example
 * allEqual([0,0,0,0]) // true
 * allEqual([0,0,0,1]) // false
 * allEqual([0,"a","a"]) // false
 * allEqual([[1,1],[1,1]]) // true
 * allEqual([[1,1],[1,0]]) // false
 * allEqual([{a:"b",c:1},{a:"b"}]) // false
 * allEqual([{a:"b",c:1},{a:"b",c:1}]) // true
 * allEqual([{a:"b",c:1},{a:"b",c:1},{a:"c",c:1}]) // false
 * allEqual([{a:"b",c:1},{a:"b",c:1},{a:"b",c:1}]) // true
 * allEqual([]) // true
 *
 * @param {Array<*>} arr - The array to check.
 * @returns {boolean} `true` if every element is equal to the first one.
 *
 * @function allEqual
 * @memberof Arrays
 */
export function allEqual(arr) { return arr.every(v => JSON.stringify(v) === JSON.stringify(arr[0])); };