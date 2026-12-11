/**
 * Converts an angle from degrees to radians.
 *
 * @example degreesToRadians(0); // 0
 * @example degreesToRadians(90); // 1.5707963267948966
 * @example degreesToRadians(500); // 8.726646259971648
 *
 * @param {number} d - The angle in degrees.
 * @returns {number} The same angle in radians.
 *
 * @function degreesToRadians
 * @memberof Maths
 */
export function degreesToRadians(d) { return d * (Math.PI / 180); }