import { Physics } from "./src/main";
const {
	calcAngleBetweenTwoPoints,
	calcAngleBetweenTwoPointsVector2,
	calcAngleBetweenTwoPointsDegrees,
	calcAngleBetweenTwoPointsVector2Degrees,
	calcAngleBetweenRectangles,
	calcAngleBetweenRectanglesByCoordinates,
	Vector2,
} = Physics;

describe("Physics/calculateAngles.js", () => {
	describe("calcAngleBetweenTwoPoints", () => {
		it.each([
			[0, 0, 1, 0, 0],
			[0, 0, 1, 1, Math.PI / 4],
			[0, 0, 0, 1, Math.PI / 2],
			[0, 0, -1, 0, Math.PI],
			[0, 0, 0, -1, -Math.PI / 2],
			[1, 0, 0, 0, Math.PI],
			[2, 3, 3, 4, Math.PI / 4],
		])("from (%i, %i) to (%i, %i)", (x1, y1, x2, y2, expected) => {
			expect(calcAngleBetweenTwoPoints(x1, y1, x2, y2)).toBeCloseTo(expected, 10);
		});

		it("returns 0 for the same point", () => {
			expect(calcAngleBetweenTwoPoints(5, 5, 5, 5)).toBe(0);
		});
	});

	describe("calcAngleBetweenTwoPointsVector2", () => {
		it("accepts plain {x, y} objects", () => {
			expect(calcAngleBetweenTwoPointsVector2({ x: 0, y: 0 }, { x: 0, y: 1 })).toBeCloseTo(Math.PI / 2, 10);
		});

		it("accepts Vector2 instances", () => {
			expect(calcAngleBetweenTwoPointsVector2(new Vector2(1, 1), new Vector2(2, 2))).toBeCloseTo(Math.PI / 4, 10);
		});

		it("measures from the first point to the second", () => {
			expect(calcAngleBetweenTwoPointsVector2({ x: 1, y: 0 }, { x: 0, y: 0 })).toBeCloseTo(Math.PI, 10);
		});
	});

	describe("calcAngleBetweenTwoPointsDegrees", () => {
		it.each([
			[0, 0, 1, 0, 0],
			[0, 0, 1, 1, 45],
			[0, 0, 0, 1, 90],
			[0, 0, -1, 0, 180],
			[0, 0, 0, -1, -90],
		])("from (%i, %i) to (%i, %i) is %i degrees", (x1, y1, x2, y2, expected) => {
			expect(calcAngleBetweenTwoPointsDegrees(x1, y1, x2, y2)).toBeCloseTo(expected, 10);
		});
	});

	describe("calcAngleBetweenTwoPointsVector2Degrees", () => {
		it("returns the angle in degrees between two {x, y} points", () => {
			expect(calcAngleBetweenTwoPointsVector2Degrees({ x: 0, y: 0 }, { x: 1, y: 1 })).toBeCloseTo(45, 10);
			expect(calcAngleBetweenTwoPointsVector2Degrees({ x: 0, y: 0 }, { x: 0, y: -1 })).toBeCloseTo(-90, 10);
		});
	});

	describe("calcAngleBetweenRectangles", () => {
		it.fails("known bug: returns the angle between the centres of separated rectangles", () => {
			const rect1 = { x: 0, y: 0, width: 10, height: 10 };
			const rect2 = { x: 20, y: 20, width: 10, height: 10 };
			expect(calcAngleBetweenRectangles(rect1, rect2)).toBeCloseTo(Math.PI / 4, 10);
		});

		it.fails("known bug: returns the angle between the centres of touching rectangles", () => {
			const rect1 = { x: 0, y: 0, width: 2, height: 2 };
			const rect2 = { x: 2, y: 2, width: 2, height: 2 };
			expect(calcAngleBetweenRectangles(rect1, rect2)).toBeCloseTo(Math.PI / 4, 10);
		});

		it.fails("known bug: returns PI/2 for a rectangle straight below the other", () => {
			const rect1 = { x: 0, y: 0, width: 2, height: 2 };
			const rect2 = { x: 0, y: 4, width: 2, height: 2 };
			expect(calcAngleBetweenRectangles(rect1, rect2)).toBeCloseTo(Math.PI / 2, 10);
		});
	});

	describe("calcAngleBetweenRectanglesByCoordinates", () => {
		it.fails("known bug: returns the angle between the centres of separated rectangles", () => {
			// centres (5, 5) and (30, 30)
			expect(calcAngleBetweenRectanglesByCoordinates(0, 0, 10, 10, 20, 20, 20, 20)).toBeCloseTo(Math.PI / 4, 10);
		});

		it.fails("known bug: returns the angle between the centres of touching rectangles", () => {
			// centres (1, 1) and (2, 3)
			expect(calcAngleBetweenRectanglesByCoordinates(0, 0, 2, 2, 1, 2, 2, 2)).toBeCloseTo(Math.atan2(2, 1), 10);
		});
	});
});