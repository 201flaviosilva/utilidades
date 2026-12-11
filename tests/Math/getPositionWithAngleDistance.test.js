import { Maths } from "./src/main";
const { getPositionWithAngleDistance } = Maths;

const expectPoint = (point, x, y) => {
	expect(point.x).toBeCloseTo(x, 10);
	expect(point.y).toBeCloseTo(y, 10);
};

describe("Maths/getPositionWithAngleDistance.js", () => {
	it("moves along the positive X axis for an angle of 0", () => {
		expectPoint(getPositionWithAngleDistance(0, 10), 10, 0);
	});

	it("moves along the positive Y axis for an angle of PI / 2", () => {
		expectPoint(getPositionWithAngleDistance(Math.PI / 2, 10), 0, 10);
	});

	it("moves backwards along the X axis for an angle of PI", () => {
		expectPoint(getPositionWithAngleDistance(Math.PI, 10), -10, 0);
	});

	it("reads the angle in radians, not degrees", () => {
		expectPoint(getPositionWithAngleDistance(10, 100), -83.90715290764524, -54.40211108893698);
	});

	it("starts from the given origin", () => {
		expectPoint(getPositionWithAngleDistance(0, 10, { x: 5, y: 5 }), 15, 5);
	});

	it("returns the origin for a distance of 0", () => {
		expectPoint(getPositionWithAngleDistance(1.234, 0, { x: 3, y: -4 }), 3, -4);
	});

	it("moves in the opposite direction for a negative distance", () => {
		expectPoint(getPositionWithAngleDistance(0, -10), -10, 0);
	});

	it("does not mutate the origin and returns a new object", () => {
		const origin = { x: 1, y: 2 };
		const result = getPositionWithAngleDistance(0, 10, origin);
		expect(origin).toEqual({ x: 1, y: 2 });
		expect(result).not.toBe(origin);
	});
});