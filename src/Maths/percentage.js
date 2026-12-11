/**
 * Calculates which percentage of `total` the given value represents.
 *
 * A `total` of 0 returns `Infinity`, `-Infinity` or `NaN`.
 *
 * @example
 * percentage(10, 100); // 10
 * percentage(40, 40); // 100
 * percentage(40, 20); // 200
 *
 * @param {number} value - The part.
 * @param {number} total - The whole, which counts as 100%.
 * @returns {number} `value` as a percentage of `total`.
 *
 * @function percentage
 * @memberof Maths
 */
export function percentage(value, total) { return (100 * value) / total; }