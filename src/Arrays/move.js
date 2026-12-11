/**
 * Rotates the elements of an array to the left: the first element moves to the end.
 *
 * **Changes the original array** and returns it.
 *
 * @example moveLeft([1,2,3,4,5]); // [2,3,4,5,1]
 * @example moveLeft([1,2,3,4,5], 2); // [3,4,5,1,2]
 * @example moveLeft(["a","b","c","d","e"], 7) // ["c","d","e","a","b"]
 * @example moveLeft(["a","b"], 3) // ["b","a"]
 *
 * @template T
 * @param {Array<T>} [array=[]] - The array to rotate.
 * @param {number} [times=1] - How many positions to rotate.
 * @returns {Array<T>} The same array, rotated.
 *
 * @function moveLeft
 * @memberof Arrays
 */
export function moveLeft(array = [], times = 1) {
	for (let t = 0; t < times; t++) {

		let last = array[array.length - 1];
		for (let i = array.length - 2; i >= 0; i--) {
			const tempValue = array[i];
			array[i] = last;
			last = tempValue;
		}
		array[array.length - 1] = last;
	}

	return array;
}

/**
 * Rotates the elements of an array to the right: the last element moves to the start.
 *
 * **Changes the original array** and returns it.
 *
 * @example moveRight([1,2,3,4,5]); // [5,1,2,3,4]
 * @example moveRight([1,2,3,4,5], 2); // [4,5,1,2,3]
 * @example moveRight(["a","b","c","d","e"], 7) // ["d","e","a","b","c"]
 * @example moveRight(["a","b"], 3) // ["b","a"]
 *
 * @template T
 * @param {Array<T>} [array=[]] - The array to rotate.
 * @param {number} [times=1] - How many positions to rotate.
 * @returns {Array<T>} The same array, rotated.
 *
 * @function moveRight
 * @memberof Arrays
 */
export function moveRight(array = [], times = 1) {
	for (let t = 0; t < times; t++) {

		let last = array[0]; // temp variable to store last changed value
		for (let i = 1; i < array.length; i++) {
			const tempValue = array[i]; // temp variable to store the current value
			array[i] = last; // update the value in the current position
			last = tempValue; // update the last changed value
		}
		array[0] = last; // put the last changed value in the first position
	}

	return array;
}