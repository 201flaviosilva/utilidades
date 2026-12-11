/**
 * Rectangle bounds. Only `width` and `height` are required where position is not used.
 *
 * @typedef {Object} RectangleBounds
 * @property {number} [x] - The x position of the top-left corner.
 * @property {number} [y] - The y position of the top-left corner.
 * @property {number} width - The width of the rectangle.
 * @property {number} height - The height of the rectangle.
 */
/**
 * Calculates the area of a circle (`π * radius²`).
 *
 * @example calcCircleArea(5); // 78.53981633974483
 * @example calcCircleArea(10); // 314.1592653589793
 *
 * @param {number} radius - The radius of the circle.
 * @returns {number} The area of the circle.
 *
 * @function calcCircleArea
 * @memberof Physics
 */
export function calcCircleArea(radius: number): number;
/**
 * Calculates the area of a rectangle (`width * height`).
 *
 * @example calcRectangleArea(5, 10); // 50
 * @example calcRectangleArea(10, 20); // 200
 *
 * @param {number} width - The width of the rectangle.
 * @param {number} height - The height of the rectangle.
 * @returns {number} The area of the rectangle.
 *
 * @function calcRectangleArea
 * @memberof Physics
 */
export function calcRectangleArea(width: number, height: number): number;
/**
 * Calculates the perimeter (circumference) of a circle (`2 * π * radius`).
 *
 * @example calcCirclePerimeter(5); // 31.41592653589793
 * @example calcCirclePerimeter(10); // 62.83185307179586
 *
 * @param {number} radius - The radius of the circle.
 * @returns {number} The perimeter of the circle.
 *
 * @function calcCirclePerimeter
 * @memberof Physics
 */
export function calcCirclePerimeter(radius: number): number;
/**
 * Calculates the perimeter of a rectangle from its width and height (`2 * (width + height)`).
 *
 * @example calcRectanglePerimeterByDimensions(5, 10); // 30
 * @example calcRectanglePerimeterByDimensions(10, 20); // 60
 *
 * @param {number} width - The width of the rectangle.
 * @param {number} height - The height of the rectangle.
 * @returns {number} The perimeter of the rectangle.
 *
 * @function calcRectanglePerimeterByDimensions
 * @memberof Physics
 */
export function calcRectanglePerimeterByDimensions(width: number, height: number): number;
/**
 * Calculates the perimeter of a rectangle given as a bounds object. The position (`x`, `y`) is ignored.
 *
 * @example calcRectanglePerimeter({ x: 0, y: 0, width: 5, height: 10 }); // 30
 * @example calcRectanglePerimeter({ x: 10, y: 20, width: 10, height: 20 }); // 60
 *
 * @param {RectangleBounds} rectangle - The rectangle bounds.
 * @returns {number} The perimeter of the rectangle.
 *
 * @function calcRectanglePerimeter
 * @memberof Physics
 */
export function calcRectanglePerimeter(rectangle: RectangleBounds): number;
/**
 * Calculates the x coordinate of the centre of a rectangle (`x + width / 2`).
 *
 * @example calcRectangleCenterX(10, 20); // 20
 *
 * @param {number} x - The x coordinate of the left edge of the rectangle.
 * @param {number} width - The width of the rectangle.
 * @returns {number} The x coordinate of the centre.
 *
 * @function calcRectangleCenterX
 * @memberof Physics
 */
export function calcRectangleCenterX(x: number, width: number): number;
/**
 * Calculates the y coordinate of the centre of a rectangle (`y + height / 2`).
 *
 * @example calcRectangleCenterY(10, 20); // 20
 *
 * @param {number} y - The y coordinate of the top edge of the rectangle.
 * @param {number} height - The height of the rectangle.
 * @returns {number} The y coordinate of the centre.
 *
 * @function calcRectangleCenterY
 * @memberof Physics
 */
export function calcRectangleCenterY(y: number, height: number): number;
/**
 * Calculates the centre of a rectangle from its top-left corner and dimensions.
 *
 * @example calcRectangleCenter(10, 10, 20, 20); // { x: 20, y: 20 }
 *
 * @param {number} x - The x coordinate of the top-left corner.
 * @param {number} y - The y coordinate of the top-left corner.
 * @param {number} width - The width of the rectangle.
 * @param {number} height - The height of the rectangle.
 * @returns {{x: number, y: number}} The centre of the rectangle.
 *
 * @function calcRectangleCenter
 * @memberof Physics
 */
export function calcRectangleCenter(x: number, y: number, width: number, height: number): {
    x: number;
    y: number;
};
/**
 * Calculates the x coordinate of the centre of a rectangle given as a bounds object.
 *
 * @example calcRectangleCenterXFromBounds({ x: 10, y: 10, width: 20, height: 20 }); // 20
 *
 * @param {{x: number, y: number, width: number, height: number}} rectangle - The rectangle bounds; `x` and `y` are its top-left corner.
 * @returns {number} The x coordinate of the centre.
 *
 * @function calcRectangleCenterXFromBounds
 * @memberof Physics
 */
export function calcRectangleCenterXFromBounds(rectangle: {
    x: number;
    y: number;
    width: number;
    height: number;
}): number;
/**
 * Calculates the y coordinate of the centre of a rectangle given as a bounds object.
 *
 * @example calcRectangleCenterYFromBounds({ x: 10, y: 10, width: 20, height: 20 }); // 20
 * @example calcRectangleCenterYFromBounds({ x: 0, y: 5, width: 10, height: 10 }); // 10
 *
 * @param {{x: number, y: number, width: number, height: number}} rectangle - The rectangle bounds; `x` and `y` are its top-left corner.
 * @returns {number} The y coordinate of the centre.
 *
 * @function calcRectangleCenterYFromBounds
 * @memberof Physics
 */
export function calcRectangleCenterYFromBounds(rectangle: {
    x: number;
    y: number;
    width: number;
    height: number;
}): number;
/**
 * Calculates the centre of a rectangle given as a bounds object.
 *
 * @example calcRectangleCenterFromBounds({ x: 10, y: 10, width: 20, height: 20 }); // { x: 20, y: 20 }
 *
 * @param {{x: number, y: number, width: number, height: number}} rectangle - The rectangle bounds; `x` and `y` are its top-left corner.
 * @returns {{x: number, y: number}} The centre of the rectangle.
 *
 * @function calcRectangleCenterFromBounds
 * @memberof Physics
 */
export function calcRectangleCenterFromBounds(rectangle: {
    x: number;
    y: number;
    width: number;
    height: number;
}): {
    x: number;
    y: number;
};
/**
 * Returns the four corners of a rectangle, clockwise from the top-left corner (y grows downwards).
 *
 * @example calcRectangleVertices(0, 0, 2, 3); // [{x: 0, y: 0}, {x: 2, y: 0}, {x: 2, y: 3}, {x: 0, y: 3}]
 *
 * @param {number} x - The x coordinate of the top-left corner.
 * @param {number} y - The y coordinate of the top-left corner.
 * @param {number} width - The width of the rectangle.
 * @param {number} height - The height of the rectangle.
 * @returns {Array<{x: number, y: number}>} The corners: top-left, top-right, bottom-right, bottom-left.
 *
 * @function calcRectangleVertices
 * @memberof Physics
 */
export function calcRectangleVertices(x: number, y: number, width: number, height: number): Array<{
    x: number;
    y: number;
}>;
/**
 * Returns the four corners of a rectangle given as a bounds object, clockwise from the top-left corner.
 *
 * @example calcVerticesFromRectangleBounds({ x: 0, y: 0, width: 2, height: 3 }); // [{x: 0, y: 0}, {x: 2, y: 0}, {x: 2, y: 3}, {x: 0, y: 3}]
 *
 * @param {{x: number, y: number, width: number, height: number}} rectangle - The rectangle bounds; `x` and `y` are its top-left corner.
 * @returns {Array<{x: number, y: number}>} The corners: top-left, top-right, bottom-right, bottom-left.
 *
 * @function calcVerticesFromRectangleBounds
 * @memberof Physics
 */
export function calcVerticesFromRectangleBounds(rectangle: {
    x: number;
    y: number;
    width: number;
    height: number;
}): Array<{
    x: number;
    y: number;
}>;
/**
 * Rectangle bounds. Only `width` and `height` are required where position is not used.
 */
export type RectangleBounds = {
    /**
     * - The x position of the top-left corner.
     */
    x?: number | undefined;
    /**
     * - The y position of the top-left corner.
     */
    y?: number | undefined;
    /**
     * - The width of the rectangle.
     */
    width: number;
    /**
     * - The height of the rectangle.
     */
    height: number;
};
