/**
 * Returns the value at a given fraction of the way from `min` to `max` (linear interpolation).
 *
 * `value` 0 returns `min` and 1 returns `max`. The result is not clamped,
 * so values outside 0..1 extrapolate beyond the range.
 *
 * @see {@link https://en.wikipedia.org/wiki/Linear_interpolation}
 *
 * @example
 * lerp(0, 0, 100); // 0
 * lerp(0.5, 0, 100); // 50
 * lerp(1, 0, 100); // 100
 * lerp(2, 0, 100); // 200
 *
 * @param {number} value - The fraction of the way between `min` and `max` (usually 0..1).
 * @param {number} min - The value returned for 0.
 * @param {number} max - The value returned for 1.
 * @returns {number} The interpolated value.
 *
 * @function lerp
 * @memberof Maths
 */
export function lerp(value, min, max) { return min + (max - min) * value; }