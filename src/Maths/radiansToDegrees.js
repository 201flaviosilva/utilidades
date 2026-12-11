/**
 * Converts an angle from radians to degrees.
 *
 * @example
 * radiansToDegrees(1.58); // 90.52733163067008
 * radiansToDegrees(2.5); // 143.2394487827058
 *
 * @param {number} r - The angle in radians.
 * @returns {number} The same angle in degrees.
 *
 * @function radiansToDegrees
 * @memberof Maths
 */
export function radiansToDegrees(r) { return r * (180 / Math.PI); }