/**
 * Restricts a value to the range between a minimum and a maximum (both included).
 *
 * Returns `min` when the value is lower than it, `max` when the value is greater than it,
 * and the value itself otherwise. Without `min` and `max` the value is clamped between 0 and 1.
 * If `min` is greater than `max`, `max` is returned.
 *
 * @example clamp(-10, 0, 100); // 0
 * @example clamp(0, 0, 100); // 0
 * @example clamp(50, 0, 100); // 50
 * @example clamp(100, 0, 100); // 100
 * @example clamp(200, 0, 100); // 100
 * @example clamp(0.5); // 0.5
 * @example clamp(2); // 1
 *
 * @param {number} value - The value to clamp.
 * @param {number} [min=0] - The lowest allowed value.
 * @param {number} [max=1] - The highest allowed value.
 * @returns {number} The value limited to the range `[min, max]`.
 *
 * @function clamp
 * @memberof Maths
 */
export function clamp(value, min = 0, max = 1) { return Math.min(max, Math.max(min, value)); }