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
export function calcDistanceBetweenTwoPoints(x1: number, y1: number, x2: number, y2: number): number;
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
export function calcDistanceBetweenTwoPointObjects(point1: {
    x: number;
    y: number;
}, point2: {
    x: number;
    y: number;
}): number;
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
export function calcDistanceBetweenCircles(circle1: {
    x: number;
    y: number;
    radius: number;
}, circle2: {
    x: number;
    y: number;
    radius: number;
}): number;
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
export function calcDistanceBetweenCirclesByCoordinates(x1: number, y1: number, radius1: number, x2: number, y2: number, radius2: number): number;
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
export function calcOverlapBetweenRectangles(rect1: {
    x: number;
    y: number;
    width: number;
    height: number;
}, rect2: {
    x: number;
    y: number;
    width: number;
    height: number;
}): number;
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
export function calcOverlapBetweenRectanglesByCoordinates(x1: number, y1: number, width1: number, height1: number, x2: number, y2: number, width2: number, height2: number): number;
