/**
 * Returns the object of an array with the biggest value of a numeric property (the first one when several share it).
 *
 * With `returnOnlyValue`, returns that biggest value instead of the object.
 * For an empty array, returns `undefined` (or `-Infinity` with `returnOnlyValue`).
 *
 * @example
 * const myArray = [{a:1, b:100}, {a: 0, b:50}, {a:0, b:200}]
 * findBigObject(myArray, "b"); // {a:0, b:200}
 * findBigObject(myArray, "a"); // {a:1, b:100}
 * findBigObject(myArray, "b", true); // 200
 * findBigObject(myArray, "a", true); // 1
 *
 * @template {Object<string, *>} T
 * @param {Array<T>} array - The array of objects to search.
 * @param {string} prop - The numeric property to compare.
 * @param {boolean} [returnOnlyValue=false] - If `true`, returns only the biggest value of the property.
 * @returns {T | number | undefined} The object with the biggest value, or the value itself when `returnOnlyValue` is `true`.
 *
 * @function findBigObject
 * @memberof Arrays
 */
export function findBigObject(array, prop, returnOnlyValue = false) {
	const biggest = Math.max(...array.map(o => o[prop]));
	return returnOnlyValue ? biggest : array.find((e) => e[prop] === biggest);
}