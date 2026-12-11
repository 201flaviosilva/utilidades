import { Physics } from "./src/main";
const {
	calcDistanceBetweenTwoPoints,
	calcDistanceBetweenTwoPointObjects,
	calcDistanceBetweenCircles,
	calcDistanceBetweenCirclesByCoordinates,
	calcOverlapBetweenRectangles,
	calcOverlapBetweenRectanglesByCoordinates,
} = Physics;

describe("Physics/calculateDistances.js", () => {
	describe("calcDistanceBetweenTwoPoints", () => {
		it.each([
			[0, 0, 3, 4, 5],
			[3, 4, 0, 0, 5],
			[-1, -1, 2, 3, 5],
			[0, 0, 0, -7, 7],
			[0, 0, 7, 0, 7],
			[5, 5, 5, 5, 0],
		])("from (%i, %i) to (%i, %i) is %i", (x1, y1, x2, y2, expected) => {
			expect(calcDistanceBetweenTwoPoints(x1, y1, x2, y2)).toBe(expected);
		});

		it("returns a non integer distance", () => {
			expect(calcDistanceBetweenTwoPoints(0, 0, 1, 1)).toBeCloseTo(Math.SQRT2, 10);
		});
	});

	describe("calcDistanceBetweenTwoPointObjects", () => {
		it("returns the distance between two {x, y} points", () => {
			expect(calcDistanceBetweenTwoPointObjects({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
			expect(calcDistanceBetweenTwoPointObjects({ x: -3, y: 0 }, { x: 0, y: 4 })).toBe(5);
		});
	});

	describe("calcDistanceBetweenCircles", () => {
		it("returns 0 when the circles touch", () => {
			expect(calcDistanceBetweenCircles({ x: 0, y: 0, radius: 5 }, { x: 10, y: 0, radius: 5 })).toBe(0);
		});

		it("returns the gap between the edges when the circles are apart", () => {
			expect(calcDistanceBetweenCircles({ x: 0, y: 0, radius: 10 }, { x: 20, y: 0, radius: 5 })).toBe(5);
		});

		it("returns a negative value when the circles overlap", () => {
			expect(calcDistanceBetweenCircles({ x: 0, y: 0, radius: 5 }, { x: 3, y: 4, radius: 5 })).toBe(-5);
		});
	});

	describe("calcDistanceBetweenCirclesByCoordinates", () => {
		it.each([
			[0, 0, 5, 10, 0, 5, 0],
			[0, 0, 10, 20, 0, 5, 5],
			[0, 0, 5, 3, 4, 5, -5],
		])("circle (%i, %i, r=%i) to circle (%i, %i, r=%i) is %i", (x1, y1, r1, x2, y2, r2, expected) => {
			expect(calcDistanceBetweenCirclesByCoordinates(x1, y1, r1, x2, y2, r2)).toBe(expected);
		});
	});

	describe("calcOverlapBetweenRectangles", () => {
		const rect = { x: 0, y: 0, width: 10, height: 10 };

		it("returns the overlap area of partially overlapping rectangles", () => {
			const other = { x: 5, y: 5, width: 10, height: 10 };
			expect(calcOverlapBetweenRectangles(rect, other)).toBe(25);
			expect(calcOverlapBetweenRectangles(other, rect)).toBe(25);
		});

		it("returns the area of a rectangle inside the other", () => {
			expect(calcOverlapBetweenRectangles(rect, { x: 2, y: 2, width: 3, height: 3 })).toBe(9);
		});

		it("returns the whole area for identical rectangles", () => {
			expect(calcOverlapBetweenRectangles(rect, { ...rect })).toBe(100);
		});

		it("uses the width on the x axis and the height on the y axis", () => {
			expect(calcOverlapBetweenRectangles({ x: 0, y: 0, width: 10, height: 4 }, { x: 6, y: 1, width: 10, height: 10 })).toBe(12);
		});

		it("returns 0 for rectangles that only touch", () => {
			expect(calcOverlapBetweenRectangles(rect, { x: 10, y: 0, width: 10, height: 10 })).toBe(0);
		});

		it.fails("known bug: returns 0 for rectangles apart on both axes", () => {
			expect(calcOverlapBetweenRectangles(rect, { x: 20, y: 20, width: 10, height: 10 })).toBe(0);
		});

		it.fails("known bug: returns 0 for rectangles apart on one axis", () => {
			expect(calcOverlapBetweenRectangles(rect, { x: 20, y: 0, width: 10, height: 10 })).toBe(0);
		});
	});

	describe("calcOverlapBetweenRectanglesByCoordinates", () => {
		it("returns the overlap area of rectangles with the same size", () => {
			expect(calcOverlapBetweenRectanglesByCoordinates(0, 0, 10, 10, 5, 5, 10, 10)).toBe(25);
		});

		it.fails("known bug: returns the overlap area of rectangles with different sizes", () => {
			expect(calcOverlapBetweenRectanglesByCoordinates(0, 0, 10, 10, 0, 0, 20, 20)).toBe(100);
		});

		it.fails("known bug: returns 0 for rectangles apart on both axes", () => {
			expect(calcOverlapBetweenRectanglesByCoordinates(0, 0, 10, 10, 20, 20, 10, 10)).toBe(0);
		});
	});
});