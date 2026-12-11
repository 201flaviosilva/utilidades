import { radiansToDegrees } from "../Maths/radiansToDegrees.js";

/**
 * Calculates the angle, in radians, of the line from a first point to a second point (`Math.atan2`).
 *
 * The result is in the range `-π` to `π`, measured from the positive x axis.
 *
 * @example calcAngleBetweenTwoPoints(0, 0, 1, 1); // 0.7853981633974483 (≈ 45°)
 * @example calcAngleBetweenTwoPoints(0, 0, 0, 1); // 1.5707963267948966 (≈ 90°)
 *
 * @param {number} x1 - The x coordinate of the first point.
 * @param {number} y1 - The y coordinate of the first point.
 * @param {number} x2 - The x coordinate of the second point.
 * @param {number} y2 - The y coordinate of the second point.
 * @returns {number} The angle, in radians.
 *
 * @function calcAngleBetweenTwoPoints
 * @memberof Physics
 */
export function calcAngleBetweenTwoPoints(x1, y1, x2, y2) { return Math.atan2(y2 - y1, x2 - x1); }

/**
 * Calculates the angle, in radians, of the line from a first point to a second point, given as `{x, y}` objects (for example `Vector2`).
 *
 * @example calcAngleBetweenTwoPointsVector2({ x: 0, y: 0 }, { x: 1, y: 1 }); // 0.7853981633974483 (≈ 45°)
 * @example calcAngleBetweenTwoPointsVector2({ x: 0, y: 0 }, { x: 0, y: 1 }); // 1.5707963267948966 (≈ 90°)
 *
 * @param {{x: number, y: number}} point1 - The first point.
 * @param {{x: number, y: number}} point2 - The second point.
 * @returns {number} The angle, in radians.
 *
 * @function calcAngleBetweenTwoPointsVector2
 * @memberof Physics
 */
export function calcAngleBetweenTwoPointsVector2(point1, point2) {
	return calcAngleBetweenTwoPoints(point1.x, point1.y, point2.x, point2.y);
}

/**
 * Calculates the angle, in degrees, of the line from a first point to a second point.
 *
 * The result is in the range `-180` to `180`, measured from the positive x axis.
 *
 * @example calcAngleBetweenTwoPointsDegrees(0, 0, 1, 1); // 45
 * @example calcAngleBetweenTwoPointsDegrees(0, 0, 0, 1); // 90
 *
 * @param {number} x1 - The x coordinate of the first point.
 * @param {number} y1 - The y coordinate of the first point.
 * @param {number} x2 - The x coordinate of the second point.
 * @param {number} y2 - The y coordinate of the second point.
 * @returns {number} The angle, in degrees.
 *
 * @function calcAngleBetweenTwoPointsDegrees
 * @memberof Physics
 */
export function calcAngleBetweenTwoPointsDegrees(x1, y1, x2, y2) {
	return radiansToDegrees(calcAngleBetweenTwoPoints(x1, y1, x2, y2));
}

/**
 * Calculates the angle, in degrees, of the line from a first point to a second point, given as `{x, y}` objects (for example `Vector2`).
 *
 * @example calcAngleBetweenTwoPointsVector2Degrees({ x: 0, y: 0 }, { x: 1, y: 1 }); // 45
 * @example calcAngleBetweenTwoPointsVector2Degrees({ x: 0, y: 0 }, { x: 0, y: 1 }); // 90
 *
 * @param {{x: number, y: number}} point1 - The first point.
 * @param {{x: number, y: number}} point2 - The second point.
 * @returns {number} The angle, in degrees.
 *
 * @function calcAngleBetweenTwoPointsVector2Degrees
 * @memberof Physics
 */
export function calcAngleBetweenTwoPointsVector2Degrees(point1, point2) {
	return calcAngleBetweenTwoPointsDegrees(point1.x, point1.y, point2.x, point2.y);
}



/**
 * Calculates an angle, in radians, between two rectangles.
 *
 * **Known issue:** it returns `atan2` of the overlap extents (`yOverlap`, `xOverlap`) instead of the offset between the centres, so the result is not the angle between the centres (touching or separated rectangles give `0` or a negative angle).
 *
 * @example
 * const rect1 = { x: 0, y: 0, width: 2, height: 2 };
 * const rect2 = { x: 2, y: 2, width: 2, height: 2 };
 * calcAngleBetweenRectangles(rect1, rect2); // 0 (centre angle would be ≈ 0.785)
 *
 * @example
 * const rect1 = { x: 0, y: 0, width: 2, height: 2 };
 * const rect2 = { x: 1, y: 2, width: 2, height: 2 };
 * calcAngleBetweenRectangles(rect1, rect2); // 0 (centre angle would be ≈ 1.107)
 *
 * @param {{x: number, y: number, width: number, height: number}} rect1 - The first rectangle; `x` and `y` are its top-left corner.
 * @param {{x: number, y: number, width: number, height: number}} rect2 - The second rectangle; `x` and `y` are its top-left corner.
 * @returns {number} The angle, in radians.
 *
 * @function calcAngleBetweenRectangles
 * @memberof Physics
 */
export function calcAngleBetweenRectangles(rect1, rect2) {
	const xOverlap = Math.min(rect1.x + rect1.width, rect2.x + rect2.width) - Math.max(rect1.x, rect2.x);
	const yOverlap = Math.min(rect1.y + rect1.height, rect2.y + rect2.height) - Math.max(rect1.y, rect2.y);
	return Math.atan2(yOverlap, xOverlap);
}

/**
 * Calculates an angle, in radians, between two rectangles given by their coordinates and dimensions.
 *
 * **Known issue:** it inherits the bug of `calcAngleBetweenRectangles` (overlap extents instead of centre offset) and also passes the centres where top-left corners are expected, so the result is not the angle between the centres.
 *
 * @example calcAngleBetweenRectanglesByCoordinates(0, 0, 10, 10, 20, 20, 20, 20); // -2.356194490192345 (centre angle would be ≈ 0.785)
 * @example calcAngleBetweenRectanglesByCoordinates(0, 0, 2, 2, 1, 2, 2, 2); // 0 (centre angle would be ≈ 1.107)
 *
 * @param {number} x1 - The x coordinate of the top-left corner of the first rectangle.
 * @param {number} y1 - The y coordinate of the top-left corner of the first rectangle.
 * @param {number} width1 - The width of the first rectangle.
 * @param {number} height1 - The height of the first rectangle.
 * @param {number} x2 - The x coordinate of the top-left corner of the second rectangle.
 * @param {number} y2 - The y coordinate of the top-left corner of the second rectangle.
 * @param {number} width2 - The width of the second rectangle.
 * @param {number} height2 - The height of the second rectangle.
 * @returns {number} The angle, in radians.
 *
 * @function calcAngleBetweenRectanglesByCoordinates
 * @memberof Physics
 */
export function calcAngleBetweenRectanglesByCoordinates(x1, y1, width1, height1, x2, y2, width2, height2) {
	return calcAngleBetweenRectangles(
		{ x: x1 + width1 / 2, y: y1 + height1 / 2, width: width1, height: height1 },
		{ x: x2 + width2 / 2, y: y2 + height2 / 2, width: width2, height: height2 }
	);
}