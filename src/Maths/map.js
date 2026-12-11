/**
 * Re-maps a number from one range to another, keeping its relative position.
 *
 * The result is not clamped: values outside the source range map outside the target range.
 *
 * @example
 * map(-10, 0, 100, 0, 1000); // -100
 * map(0, 0, 100, 0, 1000); // 0
 * map(10, 0, 100, 0, 1000); // 100
 * map(50, 0, 100, 0, 1000); // 500
 * map(1000, 0, 100, 0, 1000); // 10000
 *
 * @param {number} value - The number to re-map.
 * @param {number} start1 - The start of the range the number is currently in.
 * @param {number} end1 - The end of the range the number is currently in.
 * @param {number} start2 - The start of the target range.
 * @param {number} end2 - The end of the target range.
 * @returns {number} The re-mapped number.
 *
 * @function map
 * @memberof Maths
 */
export function map(value, start1, end1, start2, end2) { return (value - start1) * (end2 - start2) / (end1 - start1) + start2; }