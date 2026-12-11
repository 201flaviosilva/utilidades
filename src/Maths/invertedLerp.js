import { clamp } from "./clamp.js";

/**
 * Returns where a value lies between `start` and `end`, as a number between 0 and 1 (the inverse of `lerp`).
 *
 * The result is clamped: values before `start` return 0 and values after `end` return 1.
 * When `start` equals `end` the result is `NaN`.
 *
 * @see {@link https://docs.unity3d.com/ScriptReference/Mathf.InverseLerp.html}
 *
 * @example
 * invertedLerp(-10, 0, 10); // 0
 * invertedLerp(0, 0, 10); // 0
 * invertedLerp(5, 0, 10); // 0.5
 * invertedLerp(10, 0, 10); // 1
 * invertedLerp(100, 0, 10); // 1
 *
 * @param {number} value - The value to locate within the range.
 * @param {number} start - The start of the range (maps to 0).
 * @param {number} end - The end of the range (maps to 1).
 * @returns {number} The position of `value` in the range, between 0 and 1.
 *
 * @function invertedLerp
 * @memberof Maths
 */
export function invertedLerp(value, start, end) { return clamp((value - start) / (end - start)); }