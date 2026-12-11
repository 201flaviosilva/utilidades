/**
 * Returns the object of an array with the lowest value of a numeric property (the first one when several share it).
 *
 * With `returnOnlyValue`, returns that lowest value instead of the object.
 * For an empty array, returns `undefined` (or `Infinity` with `returnOnlyValue`).
 *
 * @example
 * const myArray = [{a:1, b:100}, {a:10, b:50}, {a:0, b:200}]
 * findLowObject(myArray, "b"); // {a:10, b:50}
 * findLowObject(myArray, "a"); // {a:0, b:200}
 * findLowObject(myArray, "b", true); // 50
 * findLowObject(myArray, "a", true); // 0
 *
 * @template {Object<string, *>} T
 * @param {Array<T>} array - The array of objects to search.
 * @param {string} prop - The numeric property to compare.
 * @param {boolean} [returnOnlyValue=false] - If `true`, returns only the lowest value of the property.
 * @returns {T | number | undefined} The object with the lowest value, or the value itself when `returnOnlyValue` is `true`.
 *
 * @function findLowObject
 * @memberof Arrays
 */
export function findLowObject(array, prop, returnOnlyValue = false) {
	const lowest = Math.min(...array.map(o => o[prop]));
	return returnOnlyValue ? lowest : array.find((e) => e[prop] === lowest);
}