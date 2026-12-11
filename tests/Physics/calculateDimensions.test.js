import { Physics } from "./src/main";
const {
	calcCircleArea,
	calcRectangleArea,
	calcCirclePerimeter,
	calcRectanglePerimeterByDimensions,
	calcRectanglePerimeter,
	calcRectangleCenterX,
	calcRectangleCenterY,
	calcRectangleCenter,
	calcRectangleCenterXFromBounds,
	calcRectangleCenterYFromBounds,
	calcRectangleCenterFromBounds,
	calcRectangleVertices,
	calcVerticesFromRectangleBounds,
} = Physics;

describe("Physics/calculateDimensions.js", () => {
	describe("calcCircleArea", () => {
		it.each([
			[0, 0],
			[1, Math.PI],
			[5, 78.53981633974483],
			[10, 314.1592653589793],
		])("radius %d gives %d", (radius, expected) => {
			expect(calcCircleArea(radius)).toBeCloseTo(expected, 10);
		});
	});

	describe("calcRectangleArea", () => {
		it.each([
			[5, 10, 50],
			[10, 20, 200],
			[0, 5, 0],
			[2.5, 4, 10],
		])("width %d and height %d give %d", (width, height, expected) => {
			expect(calcRectangleArea(width, height)).toBe(expected);
		});
	});

	describe("calcCirclePerimeter", () => {
		it.each([
			[0, 0],
			[1, 2 * Math.PI],
			[5, 31.41592653589793],
			[10, 62.83185307179586],
		])("radius %d gives %d", (radius, expected) => {
			expect(calcCirclePerimeter(radius)).toBeCloseTo(expected, 10);
		});
	});

	describe("calcRectanglePerimeterByDimensions", () => {
		it.each([
			[5, 10, 30],
			[10, 20, 60],
			[1, 2, 6],
			[0, 0, 0],
		])("width %d and height %d give %d", (width, height, expected) => {
			expect(calcRectanglePerimeterByDimensions(width, height)).toBe(expected);
		});
	});

	describe("calcRectanglePerimeter", () => {
		it("returns the perimeter from the rectangle bounds", () => {
			expect(calcRectanglePerimeter({ x: 0, y: 0, width: 5, height: 10 })).toBe(30);
			expect(calcRectanglePerimeter({ x: 10, y: 20, width: 10, height: 20 })).toBe(60);
		});

		it("ignores the rectangle position", () => {
			expect(calcRectanglePerimeter({ x: 100, y: -50, width: 5, height: 10 })).toBe(30);
		});

		it("works without a position", () => {
			expect(calcRectanglePerimeter({ width: 3, height: 4 })).toBe(14);
		});
	});

	describe("calcRectangleCenterX", () => {
		it.each([
			[10, 20, 20],
			[0, 5, 2.5],
			[-10, 4, -8],
		])("x %d and width %d give %d", (x, width, expected) => {
			expect(calcRectangleCenterX(x, width)).toBe(expected);
		});
	});

	describe("calcRectangleCenterY", () => {
		it.each([
			[10, 20, 20],
			[5, 10, 10],
			[-10, 4, -8],
		])("y %d and height %d give %d", (y, height, expected) => {
			expect(calcRectangleCenterY(y, height)).toBe(expected);
		});
	});

	describe("calcRectangleCenter", () => {
		it("returns the centre of a square", () => {
			expect(calcRectangleCenter(10, 10, 20, 20)).toEqual({ x: 20, y: 20 });
		});

		it("uses the width for x and the height for y", () => {
			expect(calcRectangleCenter(0, 0, 4, 10)).toEqual({ x: 2, y: 5 });
		});
	});

	describe("calcRectangleCenterXFromBounds", () => {
		it("uses only x and width", () => {
			expect(calcRectangleCenterXFromBounds({ x: 0, y: 100, width: 4, height: 10 })).toBe(2);
		});
	});

	describe("calcRectangleCenterYFromBounds", () => {
		it("uses only y and height", () => {
			expect(calcRectangleCenterYFromBounds({ x: 100, y: 5, width: 4, height: 10 })).toBe(10);
		});
	});

	describe("calcRectangleCenterFromBounds", () => {
		it("returns the centre of the rectangle bounds", () => {
			expect(calcRectangleCenterFromBounds({ x: 0, y: 0, width: 4, height: 10 })).toEqual({ x: 2, y: 5 });
			expect(calcRectangleCenterFromBounds({ x: 10, y: 10, width: 20, height: 20 })).toEqual({ x: 20, y: 20 });
		});
	});

	describe("calcRectangleVertices", () => {
		it("returns the corners clockwise from the top-left", () => {
			expect(calcRectangleVertices(0, 0, 2, 3)).toEqual([
				{ x: 0, y: 0 },
				{ x: 2, y: 0 },
				{ x: 2, y: 3 },
				{ x: 0, y: 3 },
			]);
		});

		it("offsets the corners by the position", () => {
			expect(calcRectangleVertices(1, 2, 2, 3)).toEqual([
				{ x: 1, y: 2 },
				{ x: 3, y: 2 },
				{ x: 3, y: 5 },
				{ x: 1, y: 5 },
			]);
		});
	});

	describe("calcVerticesFromRectangleBounds", () => {
		it("returns the corners of the rectangle bounds", () => {
			expect(calcVerticesFromRectangleBounds({ x: 1, y: 2, width: 2, height: 3 })).toEqual([
				{ x: 1, y: 2 },
				{ x: 3, y: 2 },
				{ x: 3, y: 5 },
				{ x: 1, y: 5 },
			]);
		});
	});
});