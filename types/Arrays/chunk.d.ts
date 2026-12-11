/**
 * Splits an array into smaller arrays of a given size.
 *
 * The last chunk holds the remaining elements and can be smaller. The original array is not changed.
 * `size` must be a positive integer.
 *
 * @example chunk(["A", "B", "C", "D", "E", "F", "G"], 2); // [["A", "B"], ["C", "D"], ["E", "F"], ["G"]]
 * @example chunk([1, 2, 3]); // [[1], [2], [3]]
 *
 * @template T
 * @param {Array<T>} array - The array to split.
 * @param {number} [size=1] - The maximum number of elements in each chunk.
 * @returns {Array<Array<T>>} A new array of chunks.
 *
 * @function chunk
 * @memberof Arrays
 */
export function chunk<T>(array: Array<T>, size?: number): Array<Array<T>>;
