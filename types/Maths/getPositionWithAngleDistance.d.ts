/**
 * @typedef {Object} Point
 * @property {number} x - The X coordinate.
 * @property {number} y - The Y coordinate.
 */
/**
 * Calculates the position reached by moving a distance from an origin in the direction of an angle.
 *
 * The angle is in radians, measured from the positive X axis.
 *
 * @example getPositionWithAngleDistance(0, 10); // { x: 10, y: 0 }
 * @example getPositionWithAngleDistance(0, 10, { x: 5, y: 5 }); // { x: 15, y: 5 }
 * @example getPositionWithAngleDistance(10, 100); // { x: -83.90715290764524, y: -54.40211108893698 }
 *
 * @param {number} angle - The direction, in radians.
 * @param {number} distance - The distance to move from the origin.
 * @param {Point} [origin={x: 0, y: 0}] - The starting position.
 * @returns {Point} The new position.
 *
 * @function getPositionWithAngleDistance
 * @memberof Maths
 */
export function getPositionWithAngleDistance(angle: number, distance: number, origin?: Point): Point;
export type Point = {
    /**
     * - The X coordinate.
     */
    x: number;
    /**
     * - The Y coordinate.
     */
    y: number;
};
