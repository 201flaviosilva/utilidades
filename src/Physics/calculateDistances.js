/**
 * Calculates the Euclidean distance between two points.
 *
 * @example calcDistanceBetweenTwoPoints(0, 0, 3, 4); // 5
 *
 * @param {number} x1 - The x coordinate of the first point.
 * @param {number} y1 - The y coordinate of the first point.
 * @param {number} x2 - The x coordinate of the second point.
 * @param {number} y2 - The y coordinate of the second point.
 * @returns {number} The distance between the two points.
 *
 * @function calcDistanceBetweenTwoPoints
 * @memberof Physics
 */
export function calcDistanceBetweenTwoPoints(x1, y1, x2, y2) {
	return Math.sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2));
}

/**
 * Calculates the Euclidean distance between two points given as `{x, y}` objects (for example `Vector2`).
 *
 * @example calcDistanceBetweenTwoPointObjects({ x: 0, y: 0 }, { x: 3, y: 4 }); // 5
 *
 * @param {{x: number, y: number}} point1 - The first point.
 * @param {{x: number, y: number}} point2 - The second point.
 * @returns {number} The distance between the two points.
 *
 * @function calcDistanceBetweenTwoPointObjects
 * @memberof Physics
 */
export function calcDistanceBetweenTwoPointObjects(point1, point2) {
	return calcDistanceBetweenTwoPoints(point1.x, point1.y, point2.x, point2.y);
}


/**
 * Calculates the distance between the edges of two circles: the distance between the centres minus both radii.
 *
 * The result is `0` when the circles touch and negative when they overlap.
 *
 * @example
 * const circle1 = { x: 0, y: 0, radius: 5 };
 * const circle2 = { x: 10, y: 0, radius: 5 };
 * calcDistanceBetweenCircles(circle1, circle2); // 0
 *
 * @example
 * const circle1 = { x: 0, y: 0, radius: 10 };
 * const circle2 = { x: 20, y: 0, radius: 5 };
 * calcDistanceBetweenCircles(circle1, circle2); // 5
 *
 * @param {{x: number, y: number, radius: number}} circle1 - The first circle; `x` and `y` are its centre.
 * @param {{x: number, y: number, radius: number}} circle2 - The second circle; `x` and `y` are its centre.
 * @returns {number} The distance between the edges of the two circles.
 *
 * @function calcDistanceBetweenCircles
 * @memberof Physics
 */
export function calcDistanceBetweenCircles(circle1, circle2) {
	return calcDistanceBetweenTwoPoints(circle1.x, circle1.y, circle2.x, circle2.y) - (circle1.radius + circle2.radius);
}

/**
 * Calculates the distance between the edges of two circles given by their centres and radii.
 *
 * The result is `0` when the circles touch and negative when they overlap.
 *
 * @example calcDistanceBetweenCirclesByCoordinates(0, 0, 5, 10, 0, 5); // 0
 * @example calcDistanceBetweenCirclesByCoordinates(0, 0, 10, 20, 0, 5); // 5
 *
 * @param {number} x1 - The x coordinate of the centre of the first circle.
 * @param {number} y1 - The y coordinate of the centre of the first circle.
 * @param {number} radius1 - The radius of the first circle.
 * @param {number} x2 - The x coordinate of the centre of the second circle.
 * @param {number} y2 - The y coordinate of the centre of the second circle.
 * @param {number} radius2 - The radius of the second circle.
 * @returns {number} The distance between the edges of the two circles.
 *
 * @function calcDistanceBetweenCirclesByCoordinates
 * @memberof Physics
 */
export function calcDistanceBetweenCirclesByCoordinates(x1, y1, radius1, x2, y2, radius2) {
	return calcDistanceBetweenCircles(
		{ x: x1, y: y1, radius: radius1 },
		{ x: x2, y: y2, radius: radius2 }
	);
}

/**
 * Calculates the area of overlap between two rectangles.
 *
 * **Known issue:** the overlaps on each axis are not clamped to `0`, so rectangles that are apart on both axes return a positive "area" (negative × negative) and rectangles apart on one axis return a negative one.
 *
 * @example
 * const rect1 = { x: 0, y: 0, width: 10, height: 10 };
 * const rect2 = { x: 5, y: 5, width: 10, height: 10 };
 * calcOverlapBetweenRectangles(rect1, rect2); // 25
 *
 * @example
 * const rect1 = { x: 0, y: 0, width: 10, height: 10 };
 * const rect2 = { x: 20, y: 20, width: 10, height: 10 };
 * calcOverlapBetweenRectangles(rect1, rect2); // 100 (no real overlap; should be 0)
 *
 * @param {{x: number, y: number, width: number, height: number}} rect1 - The first rectangle; `x` and `y` are its top-left corner.
 * @param {{x: number, y: number, width: number, height: number}} rect2 - The second rectangle; `x` and `y` are its top-left corner.
 * @returns {number} The area of overlap between the two rectangles.
 *
 * @function calcOverlapBetweenRectangles
 * @memberof Physics
 */
export function calcOverlapBetweenRectangles(rect1, rect2) {
	const xOverlap = Math.min(rect1.x + rect1.width, rect2.x + rect2.width) - Math.max(rect1.x, rect2.x);
	const yOverlap = Math.min(rect1.y + rect1.height, rect2.y + rect2.height) - Math.max(rect1.y, rect2.y);
	return xOverlap * yOverlap;
}

/**
 * Calculates the area of overlap between two rectangles given by their coordinates and dimensions.
 *
 * **Known issue:** it passes the centres where `calcOverlapBetweenRectangles` expects top-left corners, so the result is only right when both rectangles have the same size (and it inherits the missing clamp to `0`).
 *
 * @example calcOverlapBetweenRectanglesByCoordinates(0, 0, 10, 10, 5, 5, 10, 10); // 25
 * @example calcOverlapBetweenRectanglesByCoordinates(0, 0, 10, 10, 0, 0, 20, 20); // 25 (real overlap is 100)
 *
 * @param {number} x1 - The x coordinate of the top-left corner of the first rectangle.
 * @param {number} y1 - The y coordinate of the top-left corner of the first rectangle.
 * @param {number} width1 - The width of the first rectangle.
 * @param {number} height1 - The height of the first rectangle.
 * @param {number} x2 - The x coordinate of the top-left corner of the second rectangle.
 * @param {number} y2 - The y coordinate of the top-left corner of the second rectangle.
 * @param {number} width2 - The width of the second rectangle.
 * @param {number} height2 - The height of the second rectangle.
 * @returns {number} The area of overlap between the two rectangles.
 *
 * @function calcOverlapBetweenRectanglesByCoordinates
 * @memberof Physics
 */
export function calcOverlapBetweenRectanglesByCoordinates(x1, y1, width1, height1, x2, y2, width2, height2) {
	return calcOverlapBetweenRectangles(
		{ x: x1 + width1 / 2, y: y1 + height1 / 2, width: width1, height: height1 },
		{ x: x2 + width2 / 2, y: y2 + height2 / 2, width: width2, height: height2 }
	);
}