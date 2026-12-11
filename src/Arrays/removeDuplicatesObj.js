/**
 * Removes the objects of an array that repeat the value of a given property, keeping the first occurrence.
 *
 * Values are compared like a `Set` does (strict equality, `NaN` equals `NaN`). The original array is not changed.
 *
 * @example
 * const array = [
 * 	{id:1,name:"John"},
 * 	{id:2,name:"Jane"},
 * 	{id:3,name:"John"},
 * 	{id:4,name:"Mike"},
 * 	{id:5,name:"Jane"}
 * ];
 * removeDuplicatesObj(array, "name"); // [{id:1,name:"John"}, {id:2,name:"Jane"}, {id:4,name:"Mike"}]
 *
 * @template {Object<string, *>} T
 * @param {Array<T>} array - The array of objects.
 * @param {string} property - The property used to detect duplicates.
 * @returns {Array<T>} A new array without the duplicated objects.
 *
 * @function removeDuplicatesObj
 * @memberof Arrays
 */
export function removeDuplicatesObj(array, property) {
	const uniqueValues = new Set();
	return array.filter(obj => {
		const value = obj[property];

		if (!uniqueValues.has(value)) {
			uniqueValues.add(value);
			return true;
		}

		return false;
	});
}